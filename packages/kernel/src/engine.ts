import type {
  ActionFact,
  ActionFactInput,
  ClockTickPayload,
  ConcurrencyToken,
  DeclarativePanelSpec,
  DomainEvent,
  DomainEventInput,
  DynamicCodexEntry,
  ImportedWorldbookEntry,
  LogicalClockState,
  MvuPluginV2,
  MvuPromptOverrideMap,
  MvuPromptPack,
  PluginCircuitState,
  PluginExecutionContext,
  PluginMutationOutput,
  PluginReadContext,
  RealmStateSlot,
  ResolvedModuleManifest,
  SessionStateEnvelope,
  SnapshotEncodeResult,
  SnapshotStorageCodec,
  StagedDraftState,
  StageCue,
  TokenInvalidationReason,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import {
  CLOCK_TICK_EVENT_TYPE,
  DEFAULT_PLUGIN_CIRCUIT_BREAKER_THRESHOLD,
  MAX_DOMAIN_EVENT_HOPS,
} from "@mvu/protocol";
import { createFullSnapshotCodec } from "./codec.js";
import type { AssembledContext, LayerAModulePrompt } from "./contextAssembler.js";
import { assembleContext } from "./contextAssembler.js";
import type { DenoisableMessage, HistoryDenoiseRule } from "./denoiser.js";
import { computeContentFingerprint, createDeterministicUid } from "./hash.js";
import type { ModuleToggleResult, RealmManager } from "./realm.js";
import { createRealmManager } from "./realm.js";
import type { PreRolledDicePool } from "./rng.js";
import { createDeterministicRng, generatePreRolledDicePool } from "./rng.js";
import { assertJsonSerializable, deepClonePlain, deepFreeze, isPlainObject } from "./safety.js";
import type { StagedDraftManager } from "./stagedDraft.js";
import { createStagedDraftManager, DEFAULT_LOGICAL_CLOCK } from "./stagedDraft.js";
import type { ConcurrencyTokenManager } from "./token.js";
import { createConcurrencyTokenManager } from "./token.js";

export type PluginErrorPhase =
  | "initialState"
  | "migrate"
  | "validate"
  | "reduce"
  | "handleAction"
  | "handleEvent"
  | "serialize"
  | "postCommit"
  | "formatSummary"
  | "buildCodexEntries"
  | "buildDeclarativePanel";

export interface PluginExecutionError {
  readonly pluginId: string;
  readonly phase: PluginErrorPhase;
  readonly message: string;
}

export interface CommitTurnInput {
  readonly turnUid: string;
  readonly swipeUid: string;
  readonly content: string;
  readonly updatedAtMs: number;
  readonly ancestorState: SessionStateEnvelope | null;
  readonly rawDeltas?: Readonly<Record<string, unknown>>;
  readonly token?: ConcurrencyToken;
  /** Optional clock tick applied atomically during turn commit. */
  readonly clockTick?: ClockTickPayload;
}

export type CommitFailureReason =
  | "TOKEN_INVALIDATED"
  | "DELTA_VALIDATION_FAILED"
  | "TRANSACTION_REJECTED"
  | "MAX_EVENT_HOPS_EXCEEDED"
  | "CODEC_REJECTED";

export interface CommitTurnResult {
  readonly status: "committed" | "sync_failed";
  readonly failureReason?: CommitFailureReason;
  readonly tokenInvalidationReason?: TokenInvalidationReason;
  readonly envelope: SessionStateEnvelope | null;
  readonly encodeResult: SnapshotEncodeResult | null;
  readonly budgetWarning: boolean;
  readonly stageCues: readonly StageCue[];
  readonly pluginErrors: readonly PluginExecutionError[];
  readonly skippedCircuitOpenPlugins: readonly string[];
  readonly circuitStates: Readonly<Record<string, PluginCircuitState>>;
}

export type DispatchFailureCode =
  | "PLUGIN_NOT_FOUND"
  | "PLUGIN_INACTIVE"
  | "PLUGIN_CIRCUIT_OPEN"
  | "ACTION_NOT_SUPPORTED"
  | "TRANSACTION_REJECTED"
  | "MAX_EVENT_HOPS_EXCEEDED"
  | "NON_SERIALIZABLE_STATE"
  | "PLUGIN_EXCEPTION";

export interface DispatchActionInput {
  readonly pluginId: string;
  readonly actionType: string;
  readonly params?: Readonly<Record<string, unknown>>;
  readonly baseEnvelope: SessionStateEnvelope | null;
  readonly baseTurnUid: string;
  readonly baseSwipeUid: string;
  readonly nowMs: number;
  /** When true (default), persists successful draft into StagedDraftManager. */
  readonly persistToStagedDraft?: boolean;
}

export interface DispatchActionResult {
  readonly ok: boolean;
  readonly failureCode?: DispatchFailureCode;
  readonly reason?: string;
  readonly draftNamespaces: Readonly<Record<string, unknown>>;
  readonly logicalClock: LogicalClockState;
  readonly emittedEvents: readonly DomainEvent[];
  readonly emittedFacts: readonly ActionFact[];
  readonly stageCues: readonly StageCue[];
  readonly stagedDraft: StagedDraftState | null;
}

export interface TickClockInput {
  readonly payload: ClockTickPayload;
  readonly baseEnvelope: SessionStateEnvelope | null;
  readonly baseTurnUid: string;
  readonly baseSwipeUid: string;
  readonly nowMs: number;
  readonly persistToStagedDraft?: boolean;
}

export interface EngineAssembleContextInput {
  readonly baseEnvelope: SessionStateEnvelope | null;
  readonly turnUid: string;
  readonly swipeUid: string;
  readonly recentMessages?: readonly DenoisableMessage[];
  readonly queryText?: string;
  readonly staticWorldbookEntries?: readonly ImportedWorldbookEntry[];
  readonly denoiseRules?: readonly HistoryDenoiseRule[];
  readonly maxCodexBytes?: number;
  readonly codexScanWindow?: number;
  readonly includeDicePool?: boolean;
  readonly promptPacks?: readonly MvuPromptPack[];
  readonly promptOverrides?: MvuPromptOverrideMap;
  readonly includePluginGmPrompts?: boolean;
  readonly includeDynamicCodex?: boolean;
}

export interface KernelEngineOptions {
  readonly world: WorldDomainSnapshot;
  readonly codec?: SnapshotStorageCodec;
  readonly circuitBreakerThreshold?: number;
  readonly tokenManager?: ConcurrencyTokenManager;
  readonly realmManager?: RealmManager;
  readonly stagedDraftManager?: StagedDraftManager;
}

export interface KernelEngine {
  readonly getWorldDomain: () => WorldDomainSnapshot;
  readonly getTokenManager: () => ConcurrencyTokenManager;
  readonly getCodec: () => SnapshotStorageCodec;
  readonly getRealmManager: () => RealmManager;
  readonly getStagedDraftManager: () => StagedDraftManager;
  readonly registerPlugin: <TState, TDelta>(plugin: MvuPluginV2<TState, TDelta>) => void;
  readonly unregisterPlugin: (pluginId: string) => boolean;
  readonly listPluginIds: () => readonly string[];
  readonly getPluginManifest: (pluginId: string) => ResolvedModuleManifest | null;
  readonly setModuleEnabled: (pluginId: string, enabled: boolean) => ModuleToggleResult;
  readonly enterRealm: (realm: RealmStateSlot) => RealmStateSlot;
  readonly exitRealm: () => void;
  readonly getActiveRealm: () => RealmStateSlot | null;
  readonly getActivePluginIds: () => readonly string[];
  readonly getSubApiExtractablePluginIds: () => readonly string[];
  readonly getCircuitStates: () => Readonly<Record<string, PluginCircuitState>>;
  readonly resetPluginCircuit: (pluginId: string) => boolean;
  readonly formatSummaries: (
    envelope: SessionStateEnvelope | null,
  ) => Readonly<Record<string, string>>;
  readonly dispatchAction: (input: DispatchActionInput) => DispatchActionResult;
  readonly tickClock: (input: TickClockInput) => DispatchActionResult;
  readonly assembleContext: (input: EngineAssembleContextInput) => AssembledContext;
  readonly buildDeclarativePanels: (
    baseEnvelope: SessionStateEnvelope | null,
  ) => readonly DeclarativePanelSpec[];
  readonly commitTurn: (input: CommitTurnInput) => CommitTurnResult;
  readonly dispose: () => void;
}

interface InternalPluginEntry {
  readonly id: string;
  readonly version: string;
  readonly schemaVersion: number;
  readonly manifest: ResolvedModuleManifest;
  readonly gmPrompt?: string;
  readonly resolveBaseState: (
    ancestor: SessionStateEnvelope | null,
    overrideNamespaces?: Readonly<Record<string, unknown>>,
  ) =>
    | { readonly ok: true; readonly state: unknown }
    | { readonly ok: false; readonly phase: "initialState" | "migrate"; readonly message: string };
  readonly validateDelta: (
    raw: unknown,
  ) =>
    | { readonly ok: true; readonly value: unknown }
    | { readonly ok: false; readonly message: string };
  readonly reduce: (prevState: unknown, delta: unknown, world: WorldDomainSnapshot) => unknown;
  readonly reduceV2?: (
    prevState: unknown,
    delta: unknown,
    ctx: PluginExecutionContext,
  ) => unknown | PluginMutationOutput<unknown>;
  readonly handleAction?: (
    prevState: unknown,
    actionType: string,
    params: Readonly<Record<string, unknown>>,
    ctx: PluginExecutionContext,
  ) => PluginMutationOutput<unknown>;
  readonly handleEvent?: (
    prevState: unknown,
    event: DomainEvent,
    ctx: PluginExecutionContext,
  ) => PluginMutationOutput<unknown>;
  readonly buildCodexEntries?: (
    state: unknown,
    ctx: PluginReadContext,
  ) => readonly DynamicCodexEntry[];
  readonly buildDeclarativePanel?: (
    state: unknown,
    ctx: PluginReadContext,
  ) => DeclarativePanelSpec | null;
  readonly formatSummary: (state: unknown) => string;
  readonly postCommit?: (
    committedState: Readonly<Record<string, unknown>>,
    world: WorldDomainSnapshot,
  ) => readonly StageCue[];
}

interface MutableCircuitTracker {
  consecutiveFailures: number;
  status: "healthy" | "degraded" | "circuit_open";
  lastError?: string;
  trippedAtMs?: number;
}

function errorToMessage(err: unknown): string {
  if (err instanceof Error) {
    return err.message || err.name;
  }
  return String(err);
}

function advanceLogicalClock(
  clock: LogicalClockState,
  payload: Readonly<Record<string, unknown>>,
): LogicalClockState {
  const turnsDelta =
    typeof payload.turnsDelta === "number" && Number.isFinite(payload.turnsDelta)
      ? Math.max(0, Math.floor(payload.turnsDelta))
      : 0;
  const hoursDelta =
    typeof payload.hoursDelta === "number" && Number.isFinite(payload.hoursDelta)
      ? Math.max(0, Math.floor(payload.hoursDelta))
      : 0;
  const minutesDelta =
    typeof payload.minutesDelta === "number" && Number.isFinite(payload.minutesDelta)
      ? Math.max(0, Math.floor(payload.minutesDelta))
      : 0;

  const totalMinutes = clock.elapsedMinutes + minutesDelta;
  const extraHours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;

  return {
    turn: clock.turn + turnsDelta,
    elapsedHours: clock.elapsedHours + hoursDelta + extraHours,
    elapsedMinutes: remainingMinutes,
  };
}

function isNonZeroClock(clock: LogicalClockState): boolean {
  return clock.turn > 0 || clock.elapsedHours > 0 || clock.elapsedMinutes > 0;
}

function isMutationOutputObject(value: unknown): value is PluginMutationOutput<unknown> {
  if (!isPlainObject(value)) {
    return false;
  }
  if (value.rejected === true && typeof value.reason === "string") {
    return true;
  }
  if (Object.prototype.hasOwnProperty.call(value, "nextState")) {
    return true;
  }
  return false;
}

function freezeWorldDomain(world: WorldDomainSnapshot): WorldDomainSnapshot {
  const check = assertJsonSerializable(world);
  if (!check.ok) {
    throw new TypeError(
      `WorldDomainSnapshot is not JSON-serializable at ${check.path}: ${check.detail}`,
    );
  }
  const clonedMeta =
    world.metadata !== undefined
      ? (deepClonePlain(world.metadata) as Readonly<Record<string, unknown>>)
      : undefined;
  const frozenWorld: WorldDomainSnapshot = {
    worldId: world.worldId,
    characterId: world.characterId,
    loreEntries: [...world.loreEntries],
    ...(clonedMeta !== undefined ? { metadata: clonedMeta } : {}),
  };
  return deepFreeze(frozenWorld);
}

function isValidCueTone(value: unknown): value is StageCue["tone"] {
  return value === "neutral" || value === "positive" || value === "warning" || value === "critical";
}

function validateAndFreezeStageCues(rawCues: unknown):
  | {
      readonly ok: true;
      readonly cues: readonly StageCue[];
    }
  | {
      readonly ok: false;
      readonly message: string;
    } {
  if (!Array.isArray(rawCues)) {
    return { ok: false, message: "Stage cues must be an array of StageCue objects" };
  }

  const out: StageCue[] = [];
  for (let i = 0; i < rawCues.length; i++) {
    const candidate = rawCues[i];
    if (!isPlainObject(candidate)) {
      return { ok: false, message: `StageCue[${i}] must be a plain object` };
    }
    if (typeof candidate.type !== "string" || candidate.type.trim().length === 0) {
      return { ok: false, message: `StageCue[${i}].type must be a non-empty string` };
    }
    if (
      !Array.isArray(candidate.actors) ||
      !candidate.actors.every((actor) => typeof actor === "string")
    ) {
      return { ok: false, message: `StageCue[${i}].actors must be a string array` };
    }
    if (!isValidCueTone(candidate.tone)) {
      return { ok: false, message: `StageCue[${i}].tone is invalid` };
    }
    if (!isPlainObject(candidate.deltas)) {
      return { ok: false, message: `StageCue[${i}].deltas must be a plain object` };
    }

    const deltas: Record<string, number | string | boolean> = {};
    for (const key of Object.keys(candidate.deltas)) {
      const val = candidate.deltas[key];
      if (typeof val === "number") {
        if (!Number.isFinite(val)) {
          return { ok: false, message: `StageCue[${i}].deltas.${key} must be finite` };
        }
        deltas[key] = val;
      } else if (typeof val === "string" || typeof val === "boolean") {
        deltas[key] = val;
      } else {
        return {
          ok: false,
          message: `StageCue[${i}].deltas.${key} must be finite number, string, or boolean`,
        };
      }
    }

    let tags: string[] | undefined;
    if (candidate.tags !== undefined) {
      if (
        !Array.isArray(candidate.tags) ||
        !candidate.tags.every((tag) => typeof tag === "string")
      ) {
        return { ok: false, message: `StageCue[${i}].tags must be a string array` };
      }
      tags = [...candidate.tags];
    }

    let payload: Readonly<Record<string, unknown>> | undefined;
    if (candidate.payload !== undefined) {
      if (!isPlainObject(candidate.payload)) {
        return { ok: false, message: `StageCue[${i}].payload must be a plain object` };
      }
      const payloadCheck = assertJsonSerializable(candidate.payload);
      if (!payloadCheck.ok) {
        return {
          ok: false,
          message: `StageCue[${i}].payload is not serializable at ${payloadCheck.path}: ${payloadCheck.detail}`,
        };
      }
      const clonedPayload = deepClonePlain(candidate.payload);
      if (!isPlainObject(clonedPayload)) {
        return { ok: false, message: `StageCue[${i}].payload failed clone validation` };
      }
      payload = clonedPayload;
    }

    const cue: StageCue = {
      type: candidate.type,
      actors: [...candidate.actors],
      deltas,
      tone: candidate.tone,
      ...(tags !== undefined ? { tags } : {}),
      ...(payload !== undefined ? { payload } : {}),
    };
    out.push(deepFreeze(cue));
  }

  return { ok: true, cues: deepFreeze(out) };
}

function buildActionFacts(
  inputs: readonly ActionFactInput[] | undefined,
  pluginId: string,
  actionType: string,
  actionSeq: number,
  nowMs: number,
  turnUid: string,
  swipeUid: string,
  startCounter: number,
): readonly ActionFact[] {
  if (!inputs || inputs.length === 0) {
    return [];
  }
  const out: ActionFact[] = [];
  for (let i = 0; i < inputs.length; i++) {
    const item = inputs[i];
    if (!item || typeof item.summary !== "string") {
      continue;
    }
    let clonedPayload: Readonly<Record<string, unknown>> | undefined;
    if (item.payload !== undefined) {
      const check = assertJsonSerializable(item.payload);
      if (check.ok) {
        const cloned = deepClonePlain(item.payload);
        if (isPlainObject(cloned)) {
          clonedPayload = cloned;
        }
      }
    }
    const fact: ActionFact = {
      factId: createDeterministicUid(
        "fact",
        `${turnUid}:${swipeUid}:${actionSeq}:${pluginId}:${actionType}:${item.summary}`,
        startCounter + i,
      ),
      seq: actionSeq,
      pluginId,
      actionType,
      summary: item.summary,
      ...(item.tags ? { tags: [...item.tags] } : {}),
      ...(clonedPayload !== undefined ? { payload: clonedPayload } : {}),
      createdAtMs: nowMs,
    };
    out.push(deepFreeze(fact));
  }
  return out;
}

function adaptPlugin<TState, TDelta>(
  plugin: MvuPluginV2<TState, TDelta>,
  manifest: ResolvedModuleManifest,
): InternalPluginEntry {
  return {
    id: plugin.id,
    version: plugin.version,
    schemaVersion: plugin.schemaVersion,
    manifest,
    ...(plugin.gmPrompt !== undefined ? { gmPrompt: plugin.gmPrompt } : {}),
    resolveBaseState(
      ancestor: SessionStateEnvelope | null,
      overrideNamespaces?: Readonly<Record<string, unknown>>,
    ) {
      if (
        overrideNamespaces !== undefined &&
        Object.prototype.hasOwnProperty.call(overrideNamespaces, plugin.id)
      ) {
        return { ok: true, state: overrideNamespaces[plugin.id] };
      }

      const hasNamespace =
        ancestor !== null && Object.prototype.hasOwnProperty.call(ancestor.namespaces, plugin.id);

      if (!hasNamespace) {
        try {
          return { ok: true, state: plugin.initialState() };
        } catch (err) {
          return { ok: false, phase: "initialState", message: errorToMessage(err) };
        }
      }

      const rawPrev = ancestor.namespaces[plugin.id];
      const storedVersion = ancestor.meta.schemaVersions[plugin.id];
      if (storedVersion !== plugin.schemaVersion) {
        try {
          const fromVersion = typeof storedVersion === "number" ? storedVersion : 0;
          return { ok: true, state: plugin.migrate(rawPrev, fromVersion) };
        } catch (err) {
          return { ok: false, phase: "migrate", message: errorToMessage(err) };
        }
      }

      return { ok: true, state: rawPrev };
    },

    validateDelta(raw: unknown) {
      const res = plugin.extractionSpec.validate(raw);
      if (res.ok) {
        return { ok: true, value: res.value };
      }
      return { ok: false, message: res.reason };
    },

    reduce(prevState: unknown, delta: unknown, world: WorldDomainSnapshot): unknown {
      const typedPrev = prevState as TState;
      const typedDelta = delta as TDelta;
      return plugin.reduce(typedPrev, typedDelta, world);
    },

    ...(plugin.reduceV2
      ? {
          reduceV2(prevState: unknown, delta: unknown, ctx: PluginExecutionContext) {
            const typedPrev = prevState as TState;
            const typedDelta = delta as TDelta;
            return plugin.reduceV2!(typedPrev, typedDelta, ctx);
          },
        }
      : {}),

    ...(plugin.handleAction
      ? {
          handleAction(
            prevState: unknown,
            actionType: string,
            params: Readonly<Record<string, unknown>>,
            ctx: PluginExecutionContext,
          ) {
            const typedPrev = prevState as TState;
            return plugin.handleAction!(typedPrev, actionType, params, ctx);
          },
        }
      : {}),

    ...(plugin.handleEvent
      ? {
          handleEvent(prevState: unknown, event: DomainEvent, ctx: PluginExecutionContext) {
            const typedPrev = prevState as TState;
            return plugin.handleEvent!(typedPrev, event, ctx);
          },
        }
      : {}),

    ...(plugin.buildCodexEntries
      ? {
          buildCodexEntries(state: unknown, ctx: PluginReadContext) {
            const typedState = state as TState;
            return plugin.buildCodexEntries!(typedState, ctx);
          },
        }
      : {}),

    ...(plugin.buildDeclarativePanel
      ? {
          buildDeclarativePanel(state: unknown, ctx: PluginReadContext) {
            const typedState = state as TState;
            return plugin.buildDeclarativePanel!(typedState, ctx);
          },
        }
      : {}),

    formatSummary(state: unknown): string {
      const typedState = state as TState;
      return plugin.formatSummary(typedState);
    },

    ...(plugin.postCommit ? { postCommit: plugin.postCommit } : {}),
  };
}

/**
 * Pure TypeScript MVU micro-kernel engine (V1 + V2):
 * - 100% backwards compatible with V1 MvuPlugin (e.g. @mvu/plugin-core-stats-ref)
 * - Atomic draft transactions (dispatchAction + up to 8-hop cascading DomainEvents)
 * - Pre-turn StagedDraft isolation (immutable committed floors)
 * - Hub / Dynamic Realm scopes & hot module toggling (0-token inactive modules)
 * - 3-layer ContextAssembler + HistoryDenoiser + Dynamic Codex + Depth-0 PRNG Dice Pool
 * - Critical vs Optional plugin fault isolation + per-plugin circuit breaker
 */
export function createKernelEngine(options: KernelEngineOptions): KernelEngine {
  const frozenWorld = freezeWorldDomain(options.world);
  const codec = options.codec ?? createFullSnapshotCodec();
  const threshold = options.circuitBreakerThreshold ?? DEFAULT_PLUGIN_CIRCUIT_BREAKER_THRESHOLD;
  if (!Number.isInteger(threshold) || threshold < 1) {
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  }
  const tokenManager = options.tokenManager ?? createConcurrencyTokenManager();
  const realmManager = options.realmManager ?? createRealmManager();
  const stagedDraftManager = options.stagedDraftManager ?? createStagedDraftManager();

  const plugins = new Map<string, InternalPluginEntry>();
  const circuits = new Map<string, MutableCircuitTracker>();

  const getCircuitOpenSet = (): ReadonlySet<string> => {
    const open = new Set<string>();
    for (const [id, tracker] of circuits.entries()) {
      if (tracker.status === "circuit_open") {
        open.add(id);
      }
    }
    return open;
  };

  const snapshotCircuits = (): Readonly<Record<string, PluginCircuitState>> => {
    const out: Record<string, PluginCircuitState> = {};
    for (const [pluginId, tracker] of circuits.entries()) {
      out[pluginId] = deepFreeze({
        pluginId,
        consecutiveFailures: tracker.consecutiveFailures,
        threshold,
        status: tracker.status,
        ...(tracker.lastError !== undefined ? { lastError: tracker.lastError } : {}),
        ...(tracker.trippedAtMs !== undefined ? { trippedAtMs: tracker.trippedAtMs } : {}),
      });
    }
    return deepFreeze(out);
  };

  const recordPluginFailure = (pluginId: string, message: string, nowMs: number): void => {
    const tracker = circuits.get(pluginId);
    if (!tracker) {
      return;
    }
    tracker.consecutiveFailures += 1;
    tracker.lastError = message;
    if (tracker.consecutiveFailures >= threshold) {
      tracker.status = "circuit_open";
      tracker.trippedAtMs = nowMs;
    } else {
      tracker.status = "degraded";
    }
  };

  const recordPluginSuccess = (pluginId: string): void => {
    const tracker = circuits.get(pluginId);
    if (!tracker) {
      return;
    }
    tracker.consecutiveFailures = 0;
    tracker.status = "healthy";
    delete tracker.lastError;
    delete tracker.trippedAtMs;
  };

  const makeReadContext = (
    namespaces: Readonly<Record<string, unknown>>,
    logicalClock: LogicalClockState,
  ): PluginReadContext => ({
    world: frozenWorld,
    activeRealm: realmManager.getActiveRealm(),
    logicalClock: deepFreeze({ ...logicalClock }),
    readNamespace(pluginId: string): unknown {
      if (!Object.prototype.hasOwnProperty.call(namespaces, pluginId)) {
        return undefined;
      }
      return namespaces[pluginId];
    },
  });

  const makeExecutionContext = (
    namespaces: Readonly<Record<string, unknown>>,
    logicalClock: LogicalClockState,
    turnUid: string,
    swipeUid: string,
    actionSeq: number,
  ): PluginExecutionContext => ({
    ...makeReadContext(namespaces, logicalClock),
    turnUid,
    swipeUid,
    actionSeq,
    rng: createDeterministicRng(turnUid, swipeUid, actionSeq),
  });

  interface EventCascadeOutcome {
    readonly ok: boolean;
    readonly failureCode?: DispatchFailureCode;
    readonly reason?: string;
    readonly logicalClock: LogicalClockState;
    readonly emittedEvents: readonly DomainEvent[];
    readonly emittedFacts: readonly ActionFact[];
    readonly stageCues: readonly StageCue[];
  }

  /**
   * Executes cascading DomainEvents in FIFO order on a mutable working draft map.
   * Any rejection, exception, non-serializable output, or hop > MAX_DOMAIN_EVENT_HOPS
   * immediately halts the cascade so the caller can discard the working draft atomically.
   */
  const runEventCascade = (
    initialQueue: readonly {
      readonly sourcePluginId: string;
      readonly hop: number;
      readonly input: DomainEventInput;
    }[],
    workingNamespaces: Record<string, unknown>,
    initialClock: LogicalClockState,
    turnUid: string,
    swipeUid: string,
    actionSeq: number,
    nowMs: number,
    factCounterStart: number,
  ): EventCascadeOutcome => {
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
        const tracker = circuits.get(event.targetPluginId);
        if (
          target &&
          target.handleEvent &&
          tracker?.status !== "circuit_open" &&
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
          const tracker = circuits.get(id);
          if (
            candidate &&
            candidate.handleEvent &&
            tracker?.status !== "circuit_open" &&
            realmManager.isModuleActive(id)
          ) {
            recipientIds.push(id);
          }
        }
      }

      for (const recipientId of recipientIds) {
        const recipient = plugins.get(recipientId);
        if (!recipient || !recipient.handleEvent) {
          continue;
        }
        const prevSlice = Object.prototype.hasOwnProperty.call(workingNamespaces, recipientId)
          ? deepFreeze(deepClonePlain(workingNamespaces[recipientId]))
          : deepFreeze(
              deepClonePlain(
                recipient.resolveBaseState(null).ok
                  ? (
                      recipient.resolveBaseState(null) as {
                        readonly ok: true;
                        readonly state: unknown;
                      }
                    ).state
                  : {},
              ),
            );

        const execCtx = makeExecutionContext(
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
  };

  const resolveEffectiveState = (
    baseEnvelope: SessionStateEnvelope | null,
    baseTurnUid?: string,
    baseSwipeUid?: string,
  ): {
    readonly namespaces: Record<string, unknown>;
    readonly logicalClock: LogicalClockState;
    readonly compatibleDraft: StagedDraftState | null;
  } => {
    const anchorTurn = baseTurnUid ?? baseEnvelope?.meta.turnUid ?? "";
    const anchorSwipe = baseSwipeUid ?? baseEnvelope?.meta.swipeUid ?? "";
    const compatibleDraft = stagedDraftManager.isCompatibleWith(anchorTurn, anchorSwipe)
      ? stagedDraftManager.getDraft()
      : null;

    const namespaces: Record<string, unknown> = {};
    if (baseEnvelope) {
      for (const key of Object.keys(baseEnvelope.namespaces)) {
        namespaces[key] = deepClonePlain(baseEnvelope.namespaces[key]);
      }
    }
    if (compatibleDraft) {
      for (const key of Object.keys(compatibleDraft.draftNamespaces)) {
        namespaces[key] = deepClonePlain(compatibleDraft.draftNamespaces[key]);
      }
    }

    // Ensure all registered active plugins have initialized state in the working map
    for (const [id, entry] of plugins.entries()) {
      if (!Object.prototype.hasOwnProperty.call(namespaces, id)) {
        const res = entry.resolveBaseState(baseEnvelope);
        if (res.ok) {
          const check = assertJsonSerializable(res.state);
          if (check.ok) {
            namespaces[id] = deepClonePlain(res.state);
          }
        }
      }
    }

    const logicalClock: LogicalClockState = compatibleDraft
      ? { ...compatibleDraft.logicalClock }
      : baseEnvelope?.meta.logicalClock
        ? { ...baseEnvelope.meta.logicalClock }
        : { ...DEFAULT_LOGICAL_CLOCK };

    return { namespaces, logicalClock, compatibleDraft };
  };

  const dispatchActionImpl = (input: DispatchActionInput): DispatchActionResult => {
    const effective = resolveEffectiveState(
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
    const initialQueue: {
      readonly sourcePluginId: string;
      readonly hop: number;
      readonly input: DomainEventInput;
    }[] = [];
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
      const tracker = circuits.get(input.pluginId);
      if (tracker?.status === "circuit_open") {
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
      const execCtx = makeExecutionContext(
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
      initialQueue,
      workingNamespaces,
      workingClock,
      input.baseTurnUid,
      input.baseSwipeUid,
      nextActionSeq,
      input.nowMs,
      rootFacts.length,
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
    getWorldDomain(): WorldDomainSnapshot {
      return frozenWorld;
    },

    getTokenManager(): ConcurrencyTokenManager {
      return tokenManager;
    },

    getCodec(): SnapshotStorageCodec {
      return codec;
    },

    getRealmManager(): RealmManager {
      return realmManager;
    },

    getStagedDraftManager(): StagedDraftManager {
      return stagedDraftManager;
    },

    registerPlugin<TState, TDelta>(plugin: MvuPluginV2<TState, TDelta>): void {
      if (!plugin.id || plugin.id.trim().length === 0) {
        throw new Error("Plugin id must be a non-empty string");
      }
      if (!Number.isInteger(plugin.schemaVersion) || plugin.schemaVersion < 1) {
        throw new Error(`Plugin '${plugin.id}' schemaVersion must be a positive integer`);
      }
      if (plugins.has(plugin.id)) {
        throw new Error(`Plugin '${plugin.id}' is already registered`);
      }
      const resolvedManifest = realmManager.registerModule(plugin.id, plugin.manifest);
      plugins.set(plugin.id, adaptPlugin(plugin, resolvedManifest));
      circuits.set(plugin.id, {
        consecutiveFailures: 0,
        status: "healthy",
      });
    },

    unregisterPlugin(pluginId: string): boolean {
      circuits.delete(pluginId);
      realmManager.unregisterModule(pluginId);
      return plugins.delete(pluginId);
    },

    listPluginIds(): readonly string[] {
      return [...plugins.keys()];
    },

    getPluginManifest(pluginId: string): ResolvedModuleManifest | null {
      return realmManager.getManifest(pluginId);
    },

    setModuleEnabled(pluginId: string, enabled: boolean): ModuleToggleResult {
      return realmManager.setModuleEnabled(pluginId, enabled);
    },

    enterRealm(realm: RealmStateSlot): RealmStateSlot {
      return realmManager.enterRealm(realm);
    },

    exitRealm(): void {
      realmManager.exitRealm();
    },

    getActiveRealm(): RealmStateSlot | null {
      return realmManager.getActiveRealm();
    },

    getActivePluginIds(): readonly string[] {
      return realmManager.getOrderedActiveModuleIds(getCircuitOpenSet());
    },

    getSubApiExtractablePluginIds(): readonly string[] {
      return realmManager.getSubApiExtractableModuleIds(getCircuitOpenSet());
    },

    getCircuitStates(): Readonly<Record<string, PluginCircuitState>> {
      return snapshotCircuits();
    },

    resetPluginCircuit(pluginId: string): boolean {
      const tracker = circuits.get(pluginId);
      if (!tracker) {
        return false;
      }
      tracker.consecutiveFailures = 0;
      tracker.status = "healthy";
      delete tracker.lastError;
      delete tracker.trippedAtMs;
      return true;
    },

    formatSummaries(envelope: SessionStateEnvelope | null): Readonly<Record<string, string>> {
      const out: Record<string, string> = {};
      if (!envelope) {
        return out;
      }
      for (const [pluginId, plugin] of plugins.entries()) {
        const tracker = circuits.get(pluginId);
        if (tracker?.status === "circuit_open") {
          continue;
        }
        if (!realmManager.isModuleActive(pluginId)) {
          continue;
        }
        if (!Object.prototype.hasOwnProperty.call(envelope.namespaces, pluginId)) {
          continue;
        }
        try {
          out[pluginId] = plugin.formatSummary(envelope.namespaces[pluginId]);
        } catch {
          // Summary formatting errors are isolated from other plugins.
        }
      }
      return out;
    },

    dispatchAction: dispatchActionImpl,

    tickClock(input: TickClockInput): DispatchActionResult {
      const payload: Record<string, unknown> = {};
      if (input.payload.turnsDelta !== undefined) payload.turnsDelta = input.payload.turnsDelta;
      if (input.payload.hoursDelta !== undefined) payload.hoursDelta = input.payload.hoursDelta;
      if (input.payload.minutesDelta !== undefined)
        payload.minutesDelta = input.payload.minutesDelta;
      if (input.payload.reason !== undefined) payload.reason = input.payload.reason;

      return dispatchActionImpl({
        pluginId: "kernel",
        actionType: CLOCK_TICK_EVENT_TYPE,
        params: payload,
        baseEnvelope: input.baseEnvelope,
        baseTurnUid: input.baseTurnUid,
        baseSwipeUid: input.baseSwipeUid,
        nowMs: input.nowMs,
        ...(input.persistToStagedDraft !== undefined
          ? { persistToStagedDraft: input.persistToStagedDraft }
          : {}),
      });
    },

    assembleContext(input: EngineAssembleContextInput): AssembledContext {
      const effective = resolveEffectiveState(
        input.baseEnvelope,
        input.baseEnvelope?.meta.turnUid ?? "",
        input.baseEnvelope?.meta.swipeUid ?? "",
      );
      const activeIds = realmManager.getOrderedActiveModuleIds(getCircuitOpenSet());
      const readCtx = makeReadContext(effective.namespaces, effective.logicalClock);

      const activeModulePrompts: LayerAModulePrompt[] = [];
      const dynamicCodexEntries: DynamicCodexEntry[] = [];
      const activeSummaries: Record<string, string> = {};

      for (const pluginId of activeIds) {
        const entry = plugins.get(pluginId);
        if (!entry) {
          continue;
        }
        if (entry.gmPrompt && entry.gmPrompt.trim().length > 0) {
          activeModulePrompts.push({
            pluginId,
            order: entry.manifest.order,
            gmPrompt: entry.gmPrompt,
          });
        }
        if (Object.prototype.hasOwnProperty.call(effective.namespaces, pluginId)) {
          const slice = deepFreeze(deepClonePlain(effective.namespaces[pluginId]));
          try {
            const summary = entry.formatSummary(slice);
            if (summary.trim().length > 0) {
              activeSummaries[pluginId] = summary;
            }
          } catch {
            // Isolate summary formatting errors.
          }
          if (entry.buildCodexEntries) {
            try {
              const entries = entry.buildCodexEntries(slice, readCtx);
              if (Array.isArray(entries)) {
                dynamicCodexEntries.push(...entries);
              }
            } catch {
              // Isolate codex builder errors.
            }
          }
        }
      }

      const dicePool: PreRolledDicePool | null = input.includeDicePool
        ? generatePreRolledDicePool({
            turnUid: input.turnUid,
            swipeUid: input.swipeUid,
          })
        : null;

      return assembleContext({
        activeModulePrompts,
        activeRealm: realmManager.getActiveRealm(),
        ...(input.recentMessages ? { recentMessages: input.recentMessages } : {}),
        ...(input.queryText !== undefined ? { queryText: input.queryText } : {}),
        dynamicCodexEntries,
        ...(input.staticWorldbookEntries
          ? { staticWorldbookEntries: input.staticWorldbookEntries }
          : {}),
        activeSummaries,
        pendingFacts: effective.compatibleDraft?.pendingFacts ?? [],
        logicalClock: isNonZeroClock(effective.logicalClock) ? effective.logicalClock : null,
        dicePool,
        ...(input.denoiseRules ? { denoiseRules: input.denoiseRules } : {}),
        ...(input.maxCodexBytes !== undefined ? { maxCodexBytes: input.maxCodexBytes } : {}),
        ...(input.codexScanWindow !== undefined ? { codexScanWindow: input.codexScanWindow } : {}),
        ...(input.promptPacks ? { promptPacks: input.promptPacks } : {}),
        ...(input.promptOverrides ? { promptOverrides: input.promptOverrides } : {}),
        ...(input.includePluginGmPrompts !== undefined
          ? { includePluginGmPrompts: input.includePluginGmPrompts }
          : {}),
        ...(input.includeDynamicCodex !== undefined
          ? { includeDynamicCodex: input.includeDynamicCodex }
          : {}),
      });
    },

    buildDeclarativePanels(
      baseEnvelope: SessionStateEnvelope | null,
    ): readonly DeclarativePanelSpec[] {
      const effective = resolveEffectiveState(
        baseEnvelope,
        baseEnvelope?.meta.turnUid ?? "",
        baseEnvelope?.meta.swipeUid ?? "",
      );
      const activeIds = realmManager.getOrderedActiveModuleIds(getCircuitOpenSet());
      const readCtx = makeReadContext(effective.namespaces, effective.logicalClock);
      const panels: { readonly spec: DeclarativePanelSpec; readonly order: number }[] = [];

      for (const pluginId of activeIds) {
        const entry = plugins.get(pluginId);
        if (!entry || !entry.buildDeclarativePanel) {
          continue;
        }
        if (!Object.prototype.hasOwnProperty.call(effective.namespaces, pluginId)) {
          continue;
        }
        try {
          const slice = deepFreeze(deepClonePlain(effective.namespaces[pluginId]));
          const panel = entry.buildDeclarativePanel(slice, readCtx);
          if (panel !== null) {
            const check = assertJsonSerializable(panel);
            if (check.ok) {
              const cloned = deepFreeze(deepClonePlain(panel) as DeclarativePanelSpec);
              panels.push({
                spec: cloned,
                order: panel.order ?? entry.manifest.order,
              });
            }
          }
        } catch {
          // Isolate panel builder errors.
        }
      }

      panels.sort((a, b) => {
        if (a.order !== b.order) {
          return a.order - b.order;
        }
        return a.spec.pluginId < b.spec.pluginId ? -1 : a.spec.pluginId > b.spec.pluginId ? 1 : 0;
      });

      return deepFreeze(panels.map((p) => p.spec));
    },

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
            circuitStates: snapshotCircuits(),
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

      interface BarrierSlot {
        readonly entry: InternalPluginEntry;
        readonly frozenBaseState: unknown;
        readonly validatedDelta: unknown;
        readonly skipReduce: boolean;
      }

      const barrierSlots: BarrierSlot[] = [];
      const nextNamespaces: Record<string, unknown> = {};
      const nextSchemaVersions: Record<string, number> = {};

      const orderedEntries = [...plugins.values()];

      // Barrier preparation: freeze every plugin's read-locked base state from the
      // SAME ancestor (+ compatible StagedDraft) and validate external deltas before any plugin reduces.
      for (const entry of orderedEntries) {
        const tracker = circuits.get(entry.id);
        const isOptional = entry.manifest.criticality === "optional";

        if (tracker?.status === "circuit_open") {
          skippedCircuitOpenPlugins.push(entry.id);
          if (
            compatibleDraft &&
            Object.prototype.hasOwnProperty.call(compatibleDraft.draftNamespaces, entry.id)
          ) {
            nextNamespaces[entry.id] = deepClonePlain(compatibleDraft.draftNamespaces[entry.id]);
            nextSchemaVersions[entry.id] = entry.schemaVersion;
          } else if (
            frozenAncestor &&
            Object.prototype.hasOwnProperty.call(frozenAncestor.namespaces, entry.id)
          ) {
            nextNamespaces[entry.id] = deepClonePlain(frozenAncestor.namespaces[entry.id]);
            nextSchemaVersions[entry.id] =
              frozenAncestor.meta.schemaVersions[entry.id] ?? entry.schemaVersion;
          }
          continue;
        }

        // Inactive module (toggled off or sleeping due to Hub/Realm scope):
        // preserve existing namespace untouched with 0 validation / 0 reduce.
        if (!realmManager.isModuleActive(entry.id)) {
          if (
            compatibleDraft &&
            Object.prototype.hasOwnProperty.call(compatibleDraft.draftNamespaces, entry.id)
          ) {
            nextNamespaces[entry.id] = deepClonePlain(compatibleDraft.draftNamespaces[entry.id]);
            nextSchemaVersions[entry.id] = entry.schemaVersion;
          } else if (
            frozenAncestor &&
            Object.prototype.hasOwnProperty.call(frozenAncestor.namespaces, entry.id)
          ) {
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
          recordPluginFailure(entry.id, baseRes.message, input.updatedAtMs);
          if (
            frozenAncestor &&
            Object.prototype.hasOwnProperty.call(frozenAncestor.namespaces, entry.id)
          ) {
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
          recordPluginFailure(entry.id, msg, input.updatedAtMs);
          continue;
        }

        const frozenBaseState = deepFreeze(deepClonePlain(baseRes.state));
        const hasRawDelta = Object.prototype.hasOwnProperty.call(rawDeltas, entry.id);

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
              recordPluginFailure(entry.id, deltaRes.message, input.updatedAtMs);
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
              circuitStates: snapshotCircuits(),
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
          recordPluginFailure(entry.id, msg, input.updatedAtMs);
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
            recordPluginFailure(entry.id, msg, input.updatedAtMs);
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
            circuitStates: snapshotCircuits(),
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
      const postReduceEventQueue: {
        readonly sourcePluginId: string;
        readonly hop: number;
        readonly input: DomainEventInput;
      }[] = [];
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
            const execCtx = makeExecutionContext(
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
                  recordPluginFailure(slot.entry.id, rawOut.reason, input.updatedAtMs);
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
                  circuitStates: snapshotCircuits(),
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
            recordPluginFailure(slot.entry.id, msg, input.updatedAtMs);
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
          recordPluginFailure(slot.entry.id, msg, input.updatedAtMs);
          nextNamespaces[slot.entry.id] = slot.frozenBaseState;
          nextSchemaVersions[slot.entry.id] = slot.entry.schemaVersion;
        }
      }

      // Optional turn-level clock tick event
      if (input.clockTick) {
        const tickPayload: Record<string, unknown> = {};
        if (input.clockTick.turnsDelta !== undefined)
          tickPayload.turnsDelta = input.clockTick.turnsDelta;
        if (input.clockTick.hoursDelta !== undefined)
          tickPayload.hoursDelta = input.clockTick.hoursDelta;
        if (input.clockTick.minutesDelta !== undefined)
          tickPayload.minutesDelta = input.clockTick.minutesDelta;
        if (input.clockTick.reason !== undefined) tickPayload.reason = input.clockTick.reason;
        postReduceEventQueue.push({
          sourcePluginId: "kernel",
          hop: 1,
          input: {
            type: CLOCK_TICK_EVENT_TYPE,
            payload: tickPayload,
          },
        });
      }

      // Phase 1.5: Cascading DomainEvents (up to MAX_DOMAIN_EVENT_HOPS = 8)
      if (postReduceEventQueue.length > 0) {
        const cascade = runEventCascade(
          postReduceEventQueue,
          nextNamespaces,
          workingClock,
          input.turnUid,
          input.swipeUid,
          0,
          input.updatedAtMs,
          0,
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
            circuitStates: snapshotCircuits(),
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
      const activeIdsCanonical = realmManager.getOrderedActiveModuleIds(getCircuitOpenSet());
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
          circuitStates: snapshotCircuits(),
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
          recordPluginSuccess(pluginId);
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
            recordPluginFailure(pluginId, cueValidation.message, input.updatedAtMs);
            continue;
          }
          collectedCues.push(...cueValidation.cues);
          recordPluginSuccess(pluginId);
        } catch (err) {
          const msg = errorToMessage(err);
          pluginErrors.push({
            pluginId,
            phase: "postCommit",
            message: msg,
          });
          recordPluginFailure(pluginId, msg, input.updatedAtMs);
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
        circuitStates: snapshotCircuits(),
      };
    },

    dispose(): void {
      stagedDraftManager.discard();
      tokenManager.dispose();
    },
  };
}
