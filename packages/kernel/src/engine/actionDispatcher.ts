import type {
  ActionFact,
  LogicalClockState,
  PluginMutationOutput,
  StageCue,
  StagedDraftState,
} from "@mvu/protocol";
import { CLOCK_TICK_EVENT_TYPE } from "@mvu/protocol";
import type { RealmManager } from "../realm.js";
import { assertJsonSerializable, deepClonePlain, deepFreeze } from "../safety.js";
import type { StagedDraftManager } from "../stagedDraft.js";
import type { CircuitBreakerRegistry } from "./circuitBreaker.js";
import { runEventCascade } from "./eventCascade.js";
import {
  buildActionFacts,
  buildClockTickPayload,
  errorToMessage,
  validateAndFreezeStageCues,
} from "./helpers.js";
import type { StateContextHelper } from "./stateContext.js";
import type {
  DispatchActionInput,
  DispatchActionResult,
  DispatchFailureCode,
  InternalPluginEntry,
  QueuedDomainEvent,
  TickClockInput,
} from "./types.js";

export interface ActionDispatcherDeps {
  readonly plugins: ReadonlyMap<string, InternalPluginEntry>;
  readonly circuitBreaker: CircuitBreakerRegistry;
  readonly realmManager: RealmManager;
  readonly stagedDraftManager: StagedDraftManager;
  readonly stateContext: StateContextHelper;
}

export interface ActionDispatcher {
  readonly dispatchAction: (input: DispatchActionInput) => DispatchActionResult;
  readonly tickClock: (input: TickClockInput) => DispatchActionResult;
}

export function createActionDispatcher(deps: ActionDispatcherDeps): ActionDispatcher {
  const { plugins, circuitBreaker, realmManager, stagedDraftManager, stateContext } = deps;

  const dispatchAction = (input: DispatchActionInput): DispatchActionResult => {
    const effective = stateContext.resolveEffectiveState(
      input.baseEnvelope,
      input.baseTurnUid,
      input.baseSwipeUid,
    );
    const snapshotBefore = deepFreeze(
      deepClonePlain(effective.namespaces) as Readonly<Record<string, unknown>>,
    );
    const clockBefore = deepFreeze({ ...effective.logicalClock });
    const nextActionSeq = (effective.compatibleDraft?.actionSeq ?? 0) + 1;

    const fail = (failureCode: DispatchFailureCode, reason: string): DispatchActionResult => ({
      ok: false,
      failureCode,
      reason,
      draftNamespaces: snapshotBefore,
      logicalClock: clockBefore,
      emittedEvents: [],
      emittedFacts: [],
      stageCues: [],
      stagedDraft: stagedDraftManager.getDraft(),
    });

    const rawParams = input.params ?? {};
    const paramsCheck = assertJsonSerializable(rawParams);
    if (!paramsCheck.ok) {
      return fail(
        "NON_SERIALIZABLE_STATE",
        `Action params not serializable at ${paramsCheck.path}: ${paramsCheck.detail}`,
      );
    }
    const frozenParams = deepFreeze(deepClonePlain(rawParams) as Readonly<Record<string, unknown>>);

    const workingNamespaces: Record<string, unknown> = deepClonePlain(
      effective.namespaces,
    ) as Record<string, unknown>;
    let workingClock: LogicalClockState = { ...effective.logicalClock };
    const initialQueue: QueuedDomainEvent[] = [];
    const rootFacts: ActionFact[] = [];
    const rootCues: StageCue[] = [];

    // Built-in kernel clock.tick action
    if (input.pluginId === "kernel" && input.actionType === CLOCK_TICK_EVENT_TYPE) {
      initialQueue.push({
        sourcePluginId: "kernel",
        hop: 1,
        input: {
          type: CLOCK_TICK_EVENT_TYPE,
          payload: frozenParams,
        },
      });
    } else {
      const target = plugins.get(input.pluginId);
      if (!target) {
        return fail("PLUGIN_NOT_FOUND", `Plugin '${input.pluginId}' is not registered`);
      }
      if (circuitBreaker.isOpen(input.pluginId)) {
        return fail("PLUGIN_CIRCUIT_OPEN", `Plugin '${input.pluginId}' circuit breaker is open`);
      }
      if (!realmManager.isModuleActive(input.pluginId)) {
        return fail("PLUGIN_INACTIVE", `Plugin '${input.pluginId}' is currently inactive`);
      }
      if (!target.handleAction) {
        return fail(
          "ACTION_NOT_SUPPORTED",
          `Plugin '${input.pluginId}' does not implement handleAction`,
        );
      }

      const prevSlice = deepFreeze(deepClonePlain(workingNamespaces[input.pluginId]));
      const execCtx = stateContext.makeExecutionContext(
        workingNamespaces,
        workingClock,
        input.baseTurnUid,
        input.baseSwipeUid,
        nextActionSeq,
      );

      let output: PluginMutationOutput<unknown>;
      try {
        output = target.handleAction(prevSlice, input.actionType, frozenParams, execCtx);
      } catch (err) {
        return fail("PLUGIN_EXCEPTION", errorToMessage(err));
      }

      if (output.rejected === true) {
        return fail("TRANSACTION_REJECTED", output.reason);
      }

      const serialCheck = assertJsonSerializable(output.nextState);
      if (!serialCheck.ok) {
        return fail(
          "NON_SERIALIZABLE_STATE",
          `Non-serializable action state at ${serialCheck.path}: ${serialCheck.detail}`,
        );
      }

      workingNamespaces[input.pluginId] = deepFreeze(deepClonePlain(output.nextState));

      if (output.cues && output.cues.length > 0) {
        const cueCheck = validateAndFreezeStageCues(output.cues);
        if (!cueCheck.ok) {
          return fail("NON_SERIALIZABLE_STATE", cueCheck.message);
        }
        rootCues.push(...cueCheck.cues);
      }

      if (output.actionFacts && output.actionFacts.length > 0) {
        rootFacts.push(
          ...buildActionFacts(
            output.actionFacts,
            input.pluginId,
            input.actionType,
            nextActionSeq,
            input.nowMs,
            input.baseTurnUid,
            input.baseSwipeUid,
            0,
          ),
        );
      }

      if (output.events && output.events.length > 0) {
        for (const evt of output.events) {
          initialQueue.push({
            sourcePluginId: input.pluginId,
            hop: 1,
            input: evt,
          });
        }
      }
    }

    // Run cascading events on the working draft
    const cascade = runEventCascade(
      { plugins, circuitBreaker, realmManager, stateContext },
      {
        initialQueue,
        workingNamespaces,
        initialClock: workingClock,
        turnUid: input.baseTurnUid,
        swipeUid: input.baseSwipeUid,
        actionSeq: nextActionSeq,
        nowMs: input.nowMs,
        factCounterStart: rootFacts.length,
      },
    );

    if (!cascade.ok) {
      return fail(
        cascade.failureCode ?? "TRANSACTION_REJECTED",
        cascade.reason ?? "Event cascade rejected",
      );
    }

    workingClock = cascade.logicalClock;
    const allFacts = deepFreeze([...rootFacts, ...cascade.emittedFacts]);
    const allCues = deepFreeze([...rootCues, ...cascade.stageCues]);
    const finalNamespaces = deepFreeze(
      deepClonePlain(workingNamespaces) as Readonly<Record<string, unknown>>,
    );
    const finalClock = deepFreeze({ ...workingClock });

    let nextDraft: StagedDraftState | null = stagedDraftManager.getDraft();
    if (input.persistToStagedDraft !== false) {
      nextDraft = stagedDraftManager.commitDraftStep({
        baseTurnUid: input.baseTurnUid,
        baseSwipeUid: input.baseSwipeUid,
        updatedAtMs: input.nowMs,
        activeRealmId: realmManager.getActiveRealm()?.realmId ?? null,
        logicalClock: finalClock,
        draftNamespaces: finalNamespaces,
        appendedFacts: allFacts,
      });
    }

    return {
      ok: true,
      draftNamespaces: finalNamespaces,
      logicalClock: finalClock,
      emittedEvents: deepFreeze(cascade.emittedEvents),
      emittedFacts: allFacts,
      stageCues: allCues,
      stagedDraft: nextDraft,
    };
  };

  return {
    dispatchAction,

    tickClock(input: TickClockInput): DispatchActionResult {
      return dispatchAction({
        pluginId: "kernel",
        actionType: CLOCK_TICK_EVENT_TYPE,
        params: buildClockTickPayload(input.payload),
        baseEnvelope: input.baseEnvelope,
        baseTurnUid: input.baseTurnUid,
        baseSwipeUid: input.baseSwipeUid,
        nowMs: input.nowMs,
        ...(input.persistToStagedDraft !== undefined
          ? { persistToStagedDraft: input.persistToStagedDraft }
          : {}),
      });
    },
  };
}
