import type {
  LogicalClockState,
  SessionStateEnvelope,
  SnapshotStorageCodec,
  StageCue,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import { CLOCK_TICK_EVENT_TYPE } from "@mvu/protocol";
import { computeContentFingerprint } from "../hash.js";
import type { RealmManager } from "../realm.js";
import { assertJsonSerializable, deepClonePlain, deepFreeze } from "../safety.js";
import type { StagedDraftManager } from "../stagedDraft.js";
import { DEFAULT_LOGICAL_CLOCK } from "../stagedDraft.js";
import type { ConcurrencyTokenManager } from "../token.js";
import type { CircuitBreakerRegistry } from "./circuitBreaker.js";
import { runEventCascade } from "./eventCascade.js";
import {
  buildClockTickPayload,
  errorToMessage,
  isMutationOutputObject,
  isNonZeroClock,
  validateAndFreezeStageCues,
} from "./helpers.js";
import type { StateContextHelper } from "./stateContext.js";
import type {
  CommitTurnInput,
  CommitTurnResult,
  InternalPluginEntry,
  PluginExecutionError,
  QueuedDomainEvent,
} from "./types.js";

export interface TurnCommitterDeps {
  readonly frozenWorld: WorldDomainSnapshot;
  readonly codec: SnapshotStorageCodec;
  readonly tokenManager: ConcurrencyTokenManager;
  readonly realmManager: RealmManager;
  readonly stagedDraftManager: StagedDraftManager;
  readonly plugins: ReadonlyMap<string, InternalPluginEntry>;
  readonly circuitBreaker: CircuitBreakerRegistry;
  readonly stateContext: StateContextHelper;
}

export interface TurnCommitter {
  readonly commitTurn: (input: CommitTurnInput) => CommitTurnResult;
}

interface BarrierSlot {
  readonly entry: InternalPluginEntry;
  readonly frozenBaseState: unknown;
  readonly validatedDelta: unknown;
  readonly skipReduce: boolean;
}

export function createTurnCommitter(deps: TurnCommitterDeps): TurnCommitter {
  const {
    frozenWorld,
    codec,
    tokenManager,
    realmManager,
    stagedDraftManager,
    plugins,
    circuitBreaker,
    stateContext,
  } = deps;

  return {
    commitTurn(input: CommitTurnInput): CommitTurnResult {
      if (input.token !== undefined) {
        const validation = tokenManager.validate(input.token);
        if (!validation.valid) {
          return {
            status: "sync_failed",
            failureReason: "TOKEN_INVALIDATED",
            tokenInvalidationReason: validation.reason,
            envelope: null,
            encodeResult: null,
            budgetWarning: false,
            stageCues: [],
            pluginErrors: [],
            skippedCircuitOpenPlugins: [],
            circuitStates: circuitBreaker.snapshot(),
          };
        }
      }

      const frozenAncestor: SessionStateEnvelope | null = input.ancestorState
        ? deepFreeze({
            meta: {
              ...input.ancestorState.meta,
              schemaVersions: { ...input.ancestorState.meta.schemaVersions },
            },
            namespaces: deepClonePlain(input.ancestorState.namespaces) as Readonly<
              Record<string, unknown>
            >,
          })
        : null;

      // Peek compatible StagedDraft (consumed only if commitTurn succeeds)
      const ancestorTurnUid = frozenAncestor?.meta.turnUid ?? "";
      const ancestorSwipeUid = frozenAncestor?.meta.swipeUid ?? "";
      const compatibleDraft = stagedDraftManager.isCompatibleWith(ancestorTurnUid, ancestorSwipeUid)
        ? stagedDraftManager.getDraft()
        : null;

      let workingClock: LogicalClockState = compatibleDraft
        ? { ...compatibleDraft.logicalClock }
        : frozenAncestor?.meta.logicalClock
          ? { ...frozenAncestor.meta.logicalClock }
          : { ...DEFAULT_LOGICAL_CLOCK };

      const pluginErrors: PluginExecutionError[] = [];
      const skippedCircuitOpenPlugins: string[] = [];
      const rawDeltas = input.rawDeltas ?? {};

      const barrierSlots: BarrierSlot[] = [];
      const nextNamespaces: Record<string, unknown> = {};
      const nextSchemaVersions: Record<string, number> = {};

      const orderedEntries = [...plugins.values()];

      // Barrier preparation: freeze every plugin's read-locked base state from the
      // SAME ancestor (+ compatible StagedDraft) and validate external deltas before any plugin reduces.
      for (const entry of orderedEntries) {
        const isOptional = entry.manifest.criticality === "optional";

        if (circuitBreaker.isOpen(entry.id)) {
          skippedCircuitOpenPlugins.push(entry.id);
          if (compatibleDraft && Object.hasOwn(compatibleDraft.draftNamespaces, entry.id)) {
            nextNamespaces[entry.id] = deepClonePlain(compatibleDraft.draftNamespaces[entry.id]);
            nextSchemaVersions[entry.id] = entry.schemaVersion;
          } else if (frozenAncestor && Object.hasOwn(frozenAncestor.namespaces, entry.id)) {
            nextNamespaces[entry.id] = deepClonePlain(frozenAncestor.namespaces[entry.id]);
            nextSchemaVersions[entry.id] =
              frozenAncestor.meta.schemaVersions[entry.id] ?? entry.schemaVersion;
          }
          continue;
        }

        // Inactive module (toggled off or sleeping due to Hub/Realm scope):
        // preserve existing namespace untouched with 0 validation / 0 reduce.
        if (!realmManager.isModuleActive(entry.id)) {
          if (compatibleDraft && Object.hasOwn(compatibleDraft.draftNamespaces, entry.id)) {
            nextNamespaces[entry.id] = deepClonePlain(compatibleDraft.draftNamespaces[entry.id]);
            nextSchemaVersions[entry.id] = entry.schemaVersion;
          } else if (frozenAncestor && Object.hasOwn(frozenAncestor.namespaces, entry.id)) {
            nextNamespaces[entry.id] = deepClonePlain(frozenAncestor.namespaces[entry.id]);
            nextSchemaVersions[entry.id] =
              frozenAncestor.meta.schemaVersions[entry.id] ?? entry.schemaVersion;
          }
          continue;
        }

        const baseRes = entry.resolveBaseState(frozenAncestor, compatibleDraft?.draftNamespaces);
        if (!baseRes.ok) {
          pluginErrors.push({
            pluginId: entry.id,
            phase: baseRes.phase,
            message: baseRes.message,
          });
          circuitBreaker.recordFailure(entry.id, baseRes.message, input.updatedAtMs);
          if (frozenAncestor && Object.hasOwn(frozenAncestor.namespaces, entry.id)) {
            nextNamespaces[entry.id] = deepClonePlain(frozenAncestor.namespaces[entry.id]);
            nextSchemaVersions[entry.id] =
              frozenAncestor.meta.schemaVersions[entry.id] ?? entry.schemaVersion;
          }
          continue;
        }

        const baseSerialCheck = assertJsonSerializable(baseRes.state);
        if (!baseSerialCheck.ok) {
          const msg = `Non-serializable base state at ${baseSerialCheck.path}: ${baseSerialCheck.detail}`;
          pluginErrors.push({
            pluginId: entry.id,
            phase: "serialize",
            message: msg,
          });
          circuitBreaker.recordFailure(entry.id, msg, input.updatedAtMs);
          continue;
        }

        const frozenBaseState = deepFreeze(deepClonePlain(baseRes.state));
        const hasRawDelta = Object.hasOwn(rawDeltas, entry.id);

        // Deterministic-only module (extractionMode === "none") with no external delta:
        // carry forward its base/staged state without invoking sub-API validation.
        if (entry.manifest.extractionMode === "none" && !hasRawDelta) {
          nextNamespaces[entry.id] = frozenBaseState;
          nextSchemaVersions[entry.id] = entry.schemaVersion;
          barrierSlots.push({
            entry,
            frozenBaseState,
            validatedDelta: undefined,
            skipReduce: true,
          });
          continue;
        }

        // External delta validation (bad LLM payload -> atomic floor sync_failed for critical plugins;
        // degraded fallback preserving frozenBaseState for optional plugins).
        const candidateRawDelta = hasRawDelta ? rawDeltas[entry.id] : {};
        let validatedDelta: unknown;
        try {
          const deltaRes = entry.validateDelta(candidateRawDelta);
          if (!deltaRes.ok) {
            pluginErrors.push({
              pluginId: entry.id,
              phase: "validate",
              message: deltaRes.message,
            });
            if (isOptional) {
              circuitBreaker.recordFailure(entry.id, deltaRes.message, input.updatedAtMs);
              nextNamespaces[entry.id] = frozenBaseState;
              nextSchemaVersions[entry.id] = entry.schemaVersion;
              continue;
            }
            return {
              status: "sync_failed",
              failureReason: "DELTA_VALIDATION_FAILED",
              envelope: null,
              encodeResult: null,
              budgetWarning: false,
              stageCues: [],
              pluginErrors,
              skippedCircuitOpenPlugins,
              circuitStates: circuitBreaker.snapshot(),
            };
          }
          validatedDelta = deltaRes.value;
        } catch (err) {
          const msg = errorToMessage(err);
          pluginErrors.push({
            pluginId: entry.id,
            phase: "validate",
            message: msg,
          });
          circuitBreaker.recordFailure(entry.id, msg, input.updatedAtMs);
          nextNamespaces[entry.id] = frozenBaseState;
          nextSchemaVersions[entry.id] = entry.schemaVersion;
          continue;
        }

        const deltaCheck = assertJsonSerializable(validatedDelta);
        if (!deltaCheck.ok) {
          const msg = `Non-serializable validated delta at ${deltaCheck.path}: ${deltaCheck.detail}`;
          pluginErrors.push({
            pluginId: entry.id,
            phase: "validate",
            message: msg,
          });
          if (isOptional) {
            circuitBreaker.recordFailure(entry.id, msg, input.updatedAtMs);
            nextNamespaces[entry.id] = frozenBaseState;
            nextSchemaVersions[entry.id] = entry.schemaVersion;
            continue;
          }
          return {
            status: "sync_failed",
            failureReason: "DELTA_VALIDATION_FAILED",
            envelope: null,
            encodeResult: null,
            budgetWarning: false,
            stageCues: [],
            pluginErrors,
            skippedCircuitOpenPlugins,
            circuitStates: circuitBreaker.snapshot(),
          };
        }

        barrierSlots.push({
          entry,
          frozenBaseState,
          validatedDelta: deepFreeze(deepClonePlain(validatedDelta)),
          skipReduce: false,
        });
      }

      // Phase 1: Barrier read-locked reduction.
      const reducedSucceededIds = new Set<string>();
      const postReduceEventQueue: QueuedDomainEvent[] = [];
      const collectedCues: StageCue[] = [];

      const barrierReadNamespaces: Record<string, unknown> = {};
      for (const slot of barrierSlots) {
        barrierReadNamespaces[slot.entry.id] = slot.frozenBaseState;
      }

      for (const slot of barrierSlots) {
        if (slot.skipReduce) {
          reducedSucceededIds.add(slot.entry.id);
          continue;
        }
        const isOptional = slot.entry.manifest.criticality === "optional";
        try {
          let candidateNext: unknown;
          if (slot.entry.reduceV2) {
            const execCtx = stateContext.makeExecutionContext(
              barrierReadNamespaces,
              workingClock,
              input.turnUid,
              input.swipeUid,
              0,
            );
            const rawOut = slot.entry.reduceV2(slot.frozenBaseState, slot.validatedDelta, execCtx);
            if (isMutationOutputObject(rawOut)) {
              if (rawOut.rejected === true) {
                pluginErrors.push({
                  pluginId: slot.entry.id,
                  phase: "reduce",
                  message: rawOut.reason,
                });
                if (isOptional) {
                  circuitBreaker.recordFailure(slot.entry.id, rawOut.reason, input.updatedAtMs);
                  nextNamespaces[slot.entry.id] = slot.frozenBaseState;
                  nextSchemaVersions[slot.entry.id] = slot.entry.schemaVersion;
                  continue;
                }
                return {
                  status: "sync_failed",
                  failureReason: "TRANSACTION_REJECTED",
                  envelope: null,
                  encodeResult: null,
                  budgetWarning: false,
                  stageCues: [],
                  pluginErrors,
                  skippedCircuitOpenPlugins,
                  circuitStates: circuitBreaker.snapshot(),
                };
              }
              candidateNext = rawOut.nextState;
              if (rawOut.cues && rawOut.cues.length > 0) {
                const cueCheck = validateAndFreezeStageCues(rawOut.cues);
                if (cueCheck.ok) {
                  collectedCues.push(...cueCheck.cues);
                }
              }
              if (rawOut.events && rawOut.events.length > 0) {
                for (const evt of rawOut.events) {
                  postReduceEventQueue.push({
                    sourcePluginId: slot.entry.id,
                    hop: 1,
                    input: evt,
                  });
                }
              }
            } else {
              candidateNext = rawOut;
            }
          } else {
            candidateNext = slot.entry.reduce(
              slot.frozenBaseState,
              slot.validatedDelta,
              frozenWorld,
            );
          }

          const serialCheck = assertJsonSerializable(candidateNext);
          if (!serialCheck.ok) {
            const msg = `Non-serializable reduced state at ${serialCheck.path}: ${serialCheck.detail}`;
            pluginErrors.push({
              pluginId: slot.entry.id,
              phase: "serialize",
              message: msg,
            });
            circuitBreaker.recordFailure(slot.entry.id, msg, input.updatedAtMs);
            nextNamespaces[slot.entry.id] = slot.frozenBaseState;
            nextSchemaVersions[slot.entry.id] = slot.entry.schemaVersion;
            continue;
          }

          nextNamespaces[slot.entry.id] = deepFreeze(deepClonePlain(candidateNext));
          nextSchemaVersions[slot.entry.id] = slot.entry.schemaVersion;
          reducedSucceededIds.add(slot.entry.id);
        } catch (err) {
          const msg = errorToMessage(err);
          pluginErrors.push({
            pluginId: slot.entry.id,
            phase: "reduce",
            message: msg,
          });
          circuitBreaker.recordFailure(slot.entry.id, msg, input.updatedAtMs);
          nextNamespaces[slot.entry.id] = slot.frozenBaseState;
          nextSchemaVersions[slot.entry.id] = slot.entry.schemaVersion;
        }
      }

      // Optional turn-level clock tick event
      if (input.clockTick) {
        postReduceEventQueue.push({
          sourcePluginId: "kernel",
          hop: 1,
          input: {
            type: CLOCK_TICK_EVENT_TYPE,
            payload: buildClockTickPayload(input.clockTick),
          },
        });
      }

      // Phase 1.5: Cascading DomainEvents (up to MAX_DOMAIN_EVENT_HOPS = 8)
      if (postReduceEventQueue.length > 0) {
        const cascade = runEventCascade(
          { plugins, circuitBreaker, realmManager, stateContext },
          {
            initialQueue: postReduceEventQueue,
            workingNamespaces: nextNamespaces,
            initialClock: workingClock,
            turnUid: input.turnUid,
            swipeUid: input.swipeUid,
            actionSeq: 0,
            nowMs: input.updatedAtMs,
            factCounterStart: 0,
          },
        );
        if (!cascade.ok) {
          pluginErrors.push({
            pluginId: "kernel",
            phase: "handleEvent",
            message: cascade.reason ?? "DomainEvent cascade failed",
          });
          return {
            status: "sync_failed",
            failureReason:
              cascade.failureCode === "MAX_EVENT_HOPS_EXCEEDED"
                ? "MAX_EVENT_HOPS_EXCEEDED"
                : "TRANSACTION_REJECTED",
            envelope: null,
            encodeResult: null,
            budgetWarning: false,
            stageCues: [],
            pluginErrors,
            skippedCircuitOpenPlugins,
            circuitStates: circuitBreaker.snapshot(),
          };
        }
        workingClock = cascade.logicalClock;
        collectedCues.push(...cascade.stageCues);
      }

      // Canonical key ordering for deterministic serialization independent of registration order.
      const sortedPluginIds = Object.keys(nextNamespaces).sort();
      const canonicalNamespaces: Record<string, unknown> = {};
      const canonicalSchemaVersions: Record<string, number> = {};
      for (const pluginId of sortedPluginIds) {
        canonicalNamespaces[pluginId] = nextNamespaces[pluginId];
        const ver = nextSchemaVersions[pluginId];
        if (ver !== undefined) {
          canonicalSchemaVersions[pluginId] = ver;
        }
      }

      const activeRealm = realmManager.getActiveRealm();
      const hasAnyDisabledOrScoped = [...plugins.keys()].some(
        (id) => !realmManager.isModuleActive(id),
      );
      const activeIdsCanonical = realmManager.getOrderedActiveModuleIds(
        circuitBreaker.getOpenSet(),
      );
      const includeClock =
        isNonZeroClock(workingClock) || frozenAncestor?.meta.logicalClock !== undefined;

      const candidateEnvelope: SessionStateEnvelope = deepFreeze({
        meta: {
          turnUid: input.turnUid,
          swipeUid: input.swipeUid,
          contentFingerprint: computeContentFingerprint(input.content),
          status: "committed",
          updatedAtMs: input.updatedAtMs,
          schemaVersions: canonicalSchemaVersions,
          ...(activeRealm !== null ? { activeRealmId: activeRealm.realmId } : {}),
          ...(hasAnyDisabledOrScoped || activeRealm !== null
            ? { enabledModuleIds: activeIdsCanonical }
            : {}),
          ...(includeClock ? { logicalClock: workingClock } : {}),
        },
        namespaces: canonicalNamespaces,
      });

      const encodeResult = codec.encode(candidateEnvelope);
      if (!encodeResult.ok) {
        return {
          status: "sync_failed",
          failureReason: "CODEC_REJECTED",
          envelope: null,
          encodeResult,
          budgetWarning: encodeResult.warning,
          stageCues: [],
          pluginErrors,
          skippedCircuitOpenPlugins,
          circuitStates: circuitBreaker.snapshot(),
        };
      }

      // Commit succeeded: consume compatible StagedDraft so Floor N+1 owns the merged state.
      if (compatibleDraft !== null) {
        stagedDraftManager.consumeIfCompatible(ancestorTurnUid, ancestorSwipeUid);
      }

      // Phase 2: postCommit read-only observation.
      for (const slot of barrierSlots) {
        const pluginId = slot.entry.id;
        if (!reducedSucceededIds.has(pluginId)) {
          continue;
        }

        if (!slot.entry.postCommit) {
          circuitBreaker.recordSuccess(pluginId);
          continue;
        }

        try {
          const emitted = slot.entry.postCommit(candidateEnvelope.namespaces, frozenWorld);
          const cueValidation = validateAndFreezeStageCues(emitted);
          if (!cueValidation.ok) {
            pluginErrors.push({
              pluginId,
              phase: "postCommit",
              message: cueValidation.message,
            });
            circuitBreaker.recordFailure(pluginId, cueValidation.message, input.updatedAtMs);
            continue;
          }
          collectedCues.push(...cueValidation.cues);
          circuitBreaker.recordSuccess(pluginId);
        } catch (err) {
          const msg = errorToMessage(err);
          pluginErrors.push({
            pluginId,
            phase: "postCommit",
            message: msg,
          });
          circuitBreaker.recordFailure(pluginId, msg, input.updatedAtMs);
        }
      }

      if (input.token !== undefined) {
        tokenManager.completeToken(input.token);
      }

      return {
        status: "committed",
        envelope: candidateEnvelope,
        encodeResult,
        budgetWarning: encodeResult.warning,
        stageCues: deepFreeze(collectedCues),
        pluginErrors,
        skippedCircuitOpenPlugins,
        circuitStates: circuitBreaker.snapshot(),
      };
    },
  };
}
