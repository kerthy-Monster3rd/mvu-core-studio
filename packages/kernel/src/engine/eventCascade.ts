import type {
  ActionFact,
  DomainEvent,
  LogicalClockState,
  PluginMutationOutput,
  StageCue,
} from "@mvu/protocol";
import { CLOCK_TICK_EVENT_TYPE, MAX_DOMAIN_EVENT_HOPS } from "@mvu/protocol";
import { createDeterministicUid } from "../hash.js";
import type { RealmManager } from "../realm.js";
import { assertJsonSerializable, deepClonePlain, deepFreeze, isPlainObject } from "../safety.js";
import type { CircuitBreakerRegistry } from "./circuitBreaker.js";
import {
  advanceLogicalClock,
  buildActionFacts,
  errorToMessage,
  validateAndFreezeStageCues,
} from "./helpers.js";
import type { StateContextHelper } from "./stateContext.js";
import type { EventCascadeOutcome, InternalPluginEntry, QueuedDomainEvent } from "./types.js";

export interface EventCascadeDeps {
  readonly plugins: ReadonlyMap<string, InternalPluginEntry>;
  readonly circuitBreaker: CircuitBreakerRegistry;
  readonly realmManager: RealmManager;
  readonly stateContext: StateContextHelper;
}

export interface RunEventCascadeParams {
  readonly initialQueue: readonly QueuedDomainEvent[];
  readonly workingNamespaces: Record<string, unknown>;
  readonly initialClock: LogicalClockState;
  readonly turnUid: string;
  readonly swipeUid: string;
  readonly actionSeq: number;
  readonly nowMs: number;
  readonly factCounterStart: number;
}

/**
 * Executes cascading DomainEvents in FIFO order on a mutable working draft map.
 * Any rejection, exception, non-serializable output, or hop > MAX_DOMAIN_EVENT_HOPS
 * immediately halts the cascade so the caller can discard the working draft atomically.
 */
export function runEventCascade(
  deps: EventCascadeDeps,
  params: RunEventCascadeParams,
): EventCascadeOutcome {
  const { plugins, circuitBreaker, realmManager, stateContext } = deps;
  const {
    initialQueue,
    workingNamespaces,
    initialClock,
    turnUid,
    swipeUid,
    actionSeq,
    nowMs,
    factCounterStart,
  } = params;

  const queue = [...initialQueue];
  let workingClock = initialClock;
  const emittedEvents: DomainEvent[] = [];
  const emittedFacts: ActionFact[] = [];
  const stageCues: StageCue[] = [];
  let eventCounter = 0;
  let factCounter = factCounterStart;

  while (queue.length > 0) {
    const queued = queue.shift();
    if (!queued) {
      break;
    }

    if (queued.hop > MAX_DOMAIN_EVENT_HOPS) {
      return {
        ok: false,
        failureCode: "MAX_EVENT_HOPS_EXCEEDED",
        reason: `DomainEvent '${queued.input.type}' exceeded max hop limit (${MAX_DOMAIN_EVENT_HOPS})`,
        logicalClock: workingClock,
        emittedEvents,
        emittedFacts,
        stageCues,
      };
    }

    const payloadCheck = assertJsonSerializable(queued.input.payload);
    if (!payloadCheck.ok) {
      return {
        ok: false,
        failureCode: "NON_SERIALIZABLE_STATE",
        reason: `DomainEvent '${queued.input.type}' payload not serializable at ${payloadCheck.path}: ${payloadCheck.detail}`,
        logicalClock: workingClock,
        emittedEvents,
        emittedFacts,
        stageCues,
      };
    }

    const clonedPayload = deepClonePlain(queued.input.payload);
    if (!isPlainObject(clonedPayload)) {
      return {
        ok: false,
        failureCode: "NON_SERIALIZABLE_STATE",
        reason: `DomainEvent '${queued.input.type}' payload must be a plain object`,
        logicalClock: workingClock,
        emittedEvents,
        emittedFacts,
        stageCues,
      };
    }

    const event: DomainEvent = deepFreeze({
      eventId: createDeterministicUid(
        "evt",
        `${turnUid}:${swipeUid}:${actionSeq}:${queued.sourcePluginId}:${queued.input.type}:${queued.hop}`,
        eventCounter++,
      ),
      sourcePluginId: queued.sourcePluginId,
      hop: queued.hop,
      type: queued.input.type,
      ...(queued.input.targetPluginId !== undefined
        ? { targetPluginId: queued.input.targetPluginId }
        : {}),
      payload: clonedPayload,
    });

    emittedEvents.push(event);

    if (event.type === CLOCK_TICK_EVENT_TYPE) {
      workingClock = advanceLogicalClock(workingClock, event.payload);
    }

    // Determine deterministic recipients sorted by pluginId ASC
    const recipientIds: string[] = [];
    if (event.targetPluginId !== undefined) {
      const target = plugins.get(event.targetPluginId);
      if (
        target?.handleEvent &&
        !circuitBreaker.isOpen(event.targetPluginId) &&
        realmManager.isModuleActive(target.id)
      ) {
        recipientIds.push(target.id);
      }
    } else {
      const sortedIds = [...plugins.keys()].sort();
      for (const id of sortedIds) {
        if (id === event.sourcePluginId) {
          continue;
        }
        const candidate = plugins.get(id);
        if (
          candidate?.handleEvent &&
          !circuitBreaker.isOpen(id) &&
          realmManager.isModuleActive(id)
        ) {
          recipientIds.push(id);
        }
      }
    }

    for (const recipientId of recipientIds) {
      const recipient = plugins.get(recipientId);
      if (!recipient?.handleEvent) {
        continue;
      }

      let rawSlice: unknown;
      if (Object.hasOwn(workingNamespaces, recipientId)) {
        rawSlice = workingNamespaces[recipientId];
      } else {
        const baseRes = recipient.resolveBaseState(null);
        rawSlice = baseRes.ok ? baseRes.state : {};
      }
      const prevSlice = deepFreeze(deepClonePlain(rawSlice));

      const execCtx = stateContext.makeExecutionContext(
        workingNamespaces,
        workingClock,
        turnUid,
        swipeUid,
        actionSeq,
      );

      let output: PluginMutationOutput<unknown>;
      try {
        output = recipient.handleEvent(prevSlice, event, execCtx);
      } catch (err) {
        return {
          ok: false,
          failureCode: "PLUGIN_EXCEPTION",
          reason: `Plugin '${recipientId}' threw in handleEvent('${event.type}'): ${errorToMessage(err)}`,
          logicalClock: workingClock,
          emittedEvents,
          emittedFacts,
          stageCues,
        };
      }

      if (output.rejected === true) {
        return {
          ok: false,
          failureCode: "TRANSACTION_REJECTED",
          reason: output.reason,
          logicalClock: workingClock,
          emittedEvents,
          emittedFacts,
          stageCues,
        };
      }

      const serialCheck = assertJsonSerializable(output.nextState);
      if (!serialCheck.ok) {
        return {
          ok: false,
          failureCode: "NON_SERIALIZABLE_STATE",
          reason: `Plugin '${recipientId}' produced non-serializable state at ${serialCheck.path}: ${serialCheck.detail}`,
          logicalClock: workingClock,
          emittedEvents,
          emittedFacts,
          stageCues,
        };
      }

      workingNamespaces[recipientId] = deepFreeze(deepClonePlain(output.nextState));

      if (output.cues && output.cues.length > 0) {
        const cueCheck = validateAndFreezeStageCues(output.cues);
        if (!cueCheck.ok) {
          return {
            ok: false,
            failureCode: "NON_SERIALIZABLE_STATE",
            reason: `Plugin '${recipientId}' emitted invalid StageCue: ${cueCheck.message}`,
            logicalClock: workingClock,
            emittedEvents,
            emittedFacts,
            stageCues,
          };
        }
        stageCues.push(...cueCheck.cues);
      }

      if (output.actionFacts && output.actionFacts.length > 0) {
        const builtFacts = buildActionFacts(
          output.actionFacts,
          recipientId,
          `event:${event.type}`,
          actionSeq,
          nowMs,
          turnUid,
          swipeUid,
          factCounter,
        );
        factCounter += builtFacts.length;
        emittedFacts.push(...builtFacts);
      }

      if (output.events && output.events.length > 0) {
        for (const nextEvt of output.events) {
          queue.push({
            sourcePluginId: recipientId,
            hop: event.hop + 1,
            input: nextEvt,
          });
        }
      }
    }
  }

  return {
    ok: true,
    logicalClock: workingClock,
    emittedEvents,
    emittedFacts,
    stageCues,
  };
}
