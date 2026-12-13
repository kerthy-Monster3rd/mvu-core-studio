import type {
  ConcurrencyToken,
  MvuPlugin,
  PluginCircuitState,
  SessionStateEnvelope,
  SnapshotEncodeResult,
  SnapshotStorageCodec,
  StageCue,
  TokenInvalidationReason,
  WorldDomainSnapshot
} from "@mvu/protocol";
import { DEFAULT_PLUGIN_CIRCUIT_BREAKER_THRESHOLD } from "@mvu/protocol";
import { createFullSnapshotCodec } from "./codec.js";
import { computeContentFingerprint } from "./hash.js";
import {
  assertJsonSerializable,
  deepClonePlain,
  deepFreeze,
  isPlainObject
} from "./safety.js";
import type { ConcurrencyTokenManager } from "./token.js";
import { createConcurrencyTokenManager } from "./token.js";

export type PluginErrorPhase =
  | "initialState"
  | "migrate"
  | "validate"
  | "reduce"
  | "serialize"
  | "postCommit"
  | "formatSummary";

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
}

export type CommitFailureReason =
  | "TOKEN_INVALIDATED"
  | "DELTA_VALIDATION_FAILED"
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

export interface KernelEngineOptions {
  readonly world: WorldDomainSnapshot;
  readonly codec?: SnapshotStorageCodec;
  readonly circuitBreakerThreshold?: number;
  readonly tokenManager?: ConcurrencyTokenManager;
}

export interface KernelEngine {
  readonly getWorldDomain: () => WorldDomainSnapshot;
  readonly getTokenManager: () => ConcurrencyTokenManager;
  readonly getCodec: () => SnapshotStorageCodec;
  readonly registerPlugin: <TState, TDelta>(plugin: MvuPlugin<TState, TDelta>) => void;
  readonly unregisterPlugin: (pluginId: string) => boolean;
  readonly listPluginIds: () => readonly string[];
  readonly getCircuitStates: () => Readonly<Record<string, PluginCircuitState>>;
  readonly resetPluginCircuit: (pluginId: string) => boolean;
  readonly formatSummaries: (envelope: SessionStateEnvelope | null) => Readonly<Record<string, string>>;
  readonly commitTurn: (input: CommitTurnInput) => CommitTurnResult;
  readonly dispose: () => void;
}

interface InternalPluginEntry {
  readonly id: string;
  readonly version: string;
  readonly schemaVersion: number;
  readonly resolveBaseState: (
    ancestor: SessionStateEnvelope | null
  ) => { readonly ok: true; readonly state: unknown } | { readonly ok: false; readonly phase: "initialState" | "migrate"; readonly message: string };
  readonly validateDelta: (
    raw: unknown
  ) => { readonly ok: true; readonly value: unknown } | { readonly ok: false; readonly message: string };
  readonly reduce: (prevState: unknown, delta: unknown, world: WorldDomainSnapshot) => unknown;
  readonly formatSummary: (state: unknown) => string;
  readonly postCommit?: (
    committedState: Readonly<Record<string, unknown>>,
    world: WorldDomainSnapshot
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

function freezeWorldDomain(world: WorldDomainSnapshot): WorldDomainSnapshot {
  const check = assertJsonSerializable(world);
  if (!check.ok) {
    throw new TypeError(`WorldDomainSnapshot is not JSON-serializable at ${check.path}: ${check.detail}`);
  }
  const clonedMeta =
    world.metadata !== undefined
      ? (deepClonePlain(world.metadata) as Readonly<Record<string, unknown>>)
      : undefined;
  const frozenWorld: WorldDomainSnapshot = {
    worldId: world.worldId,
    characterId: world.characterId,
    loreEntries: [...world.loreEntries],
    ...(clonedMeta !== undefined ? { metadata: clonedMeta } : {})
  };
  return deepFreeze(frozenWorld);
}

function isValidCueTone(value: unknown): value is StageCue["tone"] {
  return (
    value === "neutral" ||
    value === "positive" ||
    value === "warning" ||
    value === "critical"
  );
}

function validateAndFreezeStageCues(rawCues: unknown): {
  readonly ok: true;
  readonly cues: readonly StageCue[];
} | {
  readonly ok: false;
  readonly message: string;
} {
  if (!Array.isArray(rawCues)) {
    return { ok: false, message: "postCommit must return an array of StageCue objects" };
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
      !candidate.actors.every(actor => typeof actor === "string")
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
          message: `StageCue[${i}].deltas.${key} must be finite number, string, or boolean`
        };
      }
    }

    let tags: string[] | undefined;
    if (candidate.tags !== undefined) {
      if (
        !Array.isArray(candidate.tags) ||
        !candidate.tags.every(tag => typeof tag === "string")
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
          message: `StageCue[${i}].payload is not serializable at ${payloadCheck.path}: ${payloadCheck.detail}`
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
      ...(payload !== undefined ? { payload } : {})
    };
    out.push(deepFreeze(cue));
  }

  return { ok: true, cues: deepFreeze(out) };
}

function adaptPlugin<TState, TDelta>(
  plugin: MvuPlugin<TState, TDelta>
): InternalPluginEntry {
  return {
    id: plugin.id,
    version: plugin.version,
    schemaVersion: plugin.schemaVersion,
    resolveBaseState(ancestor: SessionStateEnvelope | null) {
      const hasNamespace =
        ancestor !== null &&
        Object.prototype.hasOwnProperty.call(ancestor.namespaces, plugin.id);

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

    formatSummary(state: unknown): string {
      const typedState = state as TState;
      return plugin.formatSummary(typedState);
    },

    ...(plugin.postCommit ? { postCommit: plugin.postCommit } : {})
  };
}

/**
 * Pure TypeScript MVU micro-kernel engine:
 * - 2-layer state domain (frozen WorldDomainSnapshot + per-AI-floor namespaced SessionStateEnvelope)
 * - Automatic schemaVersion migration
 * - Phase 1 Barrier read-locked reduction (order-independent across plugins)
 * - Strict JSON serializability check + recursive deepFreeze
 * - Per-plugin consecutive failure circuit breaker (default threshold = 3)
 * - V1 SnapshotStorageCodec integration (8 KB warn / 16 KB hard circuit break)
 * - Phase 2 read-only postCommit observation emitting validated frozen StageCues
 */
export function createKernelEngine(options: KernelEngineOptions): KernelEngine {
  const frozenWorld = freezeWorldDomain(options.world);
  const codec = options.codec ?? createFullSnapshotCodec();
  const threshold =
    options.circuitBreakerThreshold ?? DEFAULT_PLUGIN_CIRCUIT_BREAKER_THRESHOLD;
  if (!Number.isInteger(threshold) || threshold < 1) {
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  }
  const tokenManager = options.tokenManager ?? createConcurrencyTokenManager();

  const plugins = new Map<string, InternalPluginEntry>();
  const circuits = new Map<string, MutableCircuitTracker>();

  const snapshotCircuits = (): Readonly<Record<string, PluginCircuitState>> => {
    const out: Record<string, PluginCircuitState> = {};
    for (const [pluginId, tracker] of circuits.entries()) {
      out[pluginId] = deepFreeze({
        pluginId,
        consecutiveFailures: tracker.consecutiveFailures,
        threshold,
        status: tracker.status,
        ...(tracker.lastError !== undefined ? { lastError: tracker.lastError } : {}),
        ...(tracker.trippedAtMs !== undefined ? { trippedAtMs: tracker.trippedAtMs } : {})
      });
    }
    return deepFreeze(out);
  };

  const recordPluginFailure = (
    pluginId: string,
    message: string,
    nowMs: number
  ): void => {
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

    registerPlugin<TState, TDelta>(plugin: MvuPlugin<TState, TDelta>): void {
      if (!plugin.id || plugin.id.trim().length === 0) {
        throw new Error("Plugin id must be a non-empty string");
      }
      if (!Number.isInteger(plugin.schemaVersion) || plugin.schemaVersion < 1) {
        throw new Error(`Plugin '${plugin.id}' schemaVersion must be a positive integer`);
      }
      if (plugins.has(plugin.id)) {
        throw new Error(`Plugin '${plugin.id}' is already registered`);
      }
      plugins.set(plugin.id, adaptPlugin(plugin));
      circuits.set(plugin.id, {
        consecutiveFailures: 0,
        status: "healthy"
      });
    },

    unregisterPlugin(pluginId: string): boolean {
      circuits.delete(pluginId);
      return plugins.delete(pluginId);
    },

    listPluginIds(): readonly string[] {
      return [...plugins.keys()];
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
            circuitStates: snapshotCircuits()
          };
        }
      }

      const frozenAncestor: SessionStateEnvelope | null = input.ancestorState
        ? deepFreeze({
            meta: {
              ...input.ancestorState.meta,
              schemaVersions: { ...input.ancestorState.meta.schemaVersions }
            },
            namespaces: deepClonePlain(input.ancestorState.namespaces) as Readonly<
              Record<string, unknown>
            >
          })
        : null;

      const pluginErrors: PluginExecutionError[] = [];
      const skippedCircuitOpenPlugins: string[] = [];
      const rawDeltas = input.rawDeltas ?? {};

      interface BarrierSlot {
        readonly entry: InternalPluginEntry;
        readonly frozenBaseState: unknown;
        readonly validatedDelta: unknown;
      }

      const barrierSlots: BarrierSlot[] = [];
      const nextNamespaces: Record<string, unknown> = {};
      const nextSchemaVersions: Record<string, number> = {};

      // Preserve namespaces of unregistered plugins only if ancestor existed? No:
      // active plugins own their namespaces; circuit-open plugins retain their last safe snapshot.
      const orderedEntries = [...plugins.values()];

      // Barrier preparation: freeze every plugin's read-locked base state from the
      // SAME ancestor snapshot and validate external deltas before any plugin reduces.
      for (const entry of orderedEntries) {
        const tracker = circuits.get(entry.id);
        if (tracker?.status === "circuit_open") {
          skippedCircuitOpenPlugins.push(entry.id);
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

        const baseRes = entry.resolveBaseState(frozenAncestor);
        if (!baseRes.ok) {
          pluginErrors.push({
            pluginId: entry.id,
            phase: baseRes.phase,
            message: baseRes.message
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
            message: msg
          });
          recordPluginFailure(entry.id, msg, input.updatedAtMs);
          continue;
        }

        const frozenBaseState = deepFreeze(deepClonePlain(baseRes.state));

        // External delta validation (bad LLM payload -> atomic floor sync_failed).
        const hasRawDelta = Object.prototype.hasOwnProperty.call(rawDeltas, entry.id);
        const candidateRawDelta = hasRawDelta ? rawDeltas[entry.id] : {};
        let validatedDelta: unknown;
        try {
          const deltaRes = entry.validateDelta(candidateRawDelta);
          if (!deltaRes.ok) {
            pluginErrors.push({
              pluginId: entry.id,
              phase: "validate",
              message: deltaRes.message
            });
            return {
              status: "sync_failed",
              failureReason: "DELTA_VALIDATION_FAILED",
              envelope: null,
              encodeResult: null,
              budgetWarning: false,
              stageCues: [],
              pluginErrors,
              skippedCircuitOpenPlugins,
              circuitStates: snapshotCircuits()
            };
          }
          validatedDelta = deltaRes.value;
        } catch (err) {
          const msg = errorToMessage(err);
          pluginErrors.push({
            pluginId: entry.id,
            phase: "validate",
            message: msg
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
            message: msg
          });
          return {
            status: "sync_failed",
            failureReason: "DELTA_VALIDATION_FAILED",
            envelope: null,
            encodeResult: null,
            budgetWarning: false,
            stageCues: [],
            pluginErrors,
            skippedCircuitOpenPlugins,
            circuitStates: snapshotCircuits()
          };
        }

        barrierSlots.push({
          entry,
          frozenBaseState,
          validatedDelta: deepFreeze(deepClonePlain(validatedDelta))
        });
      }

      // Phase 1: Barrier read-locked reduction.
      // Every plugin receives only its own frozen ancestor slice + frozen world,
      // guaranteeing complete independence from plugin registration order.
      const reducedSucceededIds = new Set<string>();
      for (const slot of barrierSlots) {
        try {
          const candidateNext = slot.entry.reduce(
            slot.frozenBaseState,
            slot.validatedDelta,
            frozenWorld
          );
          const serialCheck = assertJsonSerializable(candidateNext);
          if (!serialCheck.ok) {
            const msg = `Non-serializable reduced state at ${serialCheck.path}: ${serialCheck.detail}`;
            pluginErrors.push({
              pluginId: slot.entry.id,
              phase: "serialize",
              message: msg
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
            message: msg
          });
          recordPluginFailure(slot.entry.id, msg, input.updatedAtMs);
          nextNamespaces[slot.entry.id] = slot.frozenBaseState;
          nextSchemaVersions[slot.entry.id] = slot.entry.schemaVersion;
        }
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

      const candidateEnvelope: SessionStateEnvelope = deepFreeze({
        meta: {
          turnUid: input.turnUid,
          swipeUid: input.swipeUid,
          contentFingerprint: computeContentFingerprint(input.content),
          status: "committed",
          updatedAtMs: input.updatedAtMs,
          schemaVersions: canonicalSchemaVersions
        },
        namespaces: canonicalNamespaces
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
          circuitStates: snapshotCircuits()
        };
      }

      // Phase 2: postCommit read-only observation.
      // Committed envelope is already deep-frozen; any write attempt inside postCommit
      // throws TypeError and is isolated without altering the committed snapshot.
      const collectedCues: StageCue[] = [];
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
          const emitted = slot.entry.postCommit(
            candidateEnvelope.namespaces,
            frozenWorld
          );
          const cueValidation = validateAndFreezeStageCues(emitted);
          if (!cueValidation.ok) {
            pluginErrors.push({
              pluginId,
              phase: "postCommit",
              message: cueValidation.message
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
            message: msg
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
        circuitStates: snapshotCircuits()
      };
    },

    dispose(): void {
      tokenManager.dispose();
    }
  };
}
