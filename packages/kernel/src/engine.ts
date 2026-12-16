import type {
  MvuPluginV2,
  PluginCircuitState,
  RealmStateSlot,
  ResolvedModuleManifest,
  SnapshotStorageCodec,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import { DEFAULT_PLUGIN_CIRCUIT_BREAKER_THRESHOLD } from "@mvu/protocol";
import { createFullSnapshotCodec } from "./codec.js";
import { createActionDispatcher } from "./engine/actionDispatcher.js";
import { createCircuitBreakerRegistry } from "./engine/circuitBreaker.js";
import { freezeWorldDomain } from "./engine/helpers.js";
import { adaptPlugin } from "./engine/pluginAdapter.js";
import { createStateContextHelper } from "./engine/stateContext.js";
import { createTurnCommitter } from "./engine/turnCommitter.js";
import type { InternalPluginEntry, KernelEngine, KernelEngineOptions } from "./engine/types.js";
import type { ModuleToggleResult, RealmManager } from "./realm.js";
import { createRealmManager } from "./realm.js";
import type { StagedDraftManager } from "./stagedDraft.js";
import { createStagedDraftManager } from "./stagedDraft.js";
import type { ConcurrencyTokenManager } from "./token.js";
import { createConcurrencyTokenManager } from "./token.js";

export type {
  CommitFailureReason,
  CommitTurnInput,
  CommitTurnResult,
  DispatchActionInput,
  DispatchActionResult,
  DispatchFailureCode,
  EngineAssembleContextInput,
  KernelEngine,
  KernelEngineOptions,
  PluginErrorPhase,
  PluginExecutionError,
  TickClockInput,
} from "./engine/types.js";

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
  const circuitBreaker = createCircuitBreakerRegistry(threshold);
  const tokenManager = options.tokenManager ?? createConcurrencyTokenManager();
  const realmManager = options.realmManager ?? createRealmManager();
  const stagedDraftManager = options.stagedDraftManager ?? createStagedDraftManager();

  const plugins = new Map<string, InternalPluginEntry>();

  const stateContext = createStateContextHelper({
    frozenWorld,
    plugins,
    circuitBreaker,
    realmManager,
    stagedDraftManager,
  });

  const actionDispatcher = createActionDispatcher({
    plugins,
    circuitBreaker,
    realmManager,
    stagedDraftManager,
    stateContext,
  });

  const turnCommitter = createTurnCommitter({
    frozenWorld,
    codec,
    tokenManager,
    realmManager,
    stagedDraftManager,
    plugins,
    circuitBreaker,
    stateContext,
  });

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
      circuitBreaker.register(plugin.id);
    },

    unregisterPlugin(pluginId: string): boolean {
      circuitBreaker.unregister(pluginId);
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
      return realmManager.getOrderedActiveModuleIds(circuitBreaker.getOpenSet());
    },

    getSubApiExtractablePluginIds(): readonly string[] {
      return realmManager.getSubApiExtractableModuleIds(circuitBreaker.getOpenSet());
    },

    getCircuitStates(): Readonly<Record<string, PluginCircuitState>> {
      return circuitBreaker.snapshot();
    },

    resetPluginCircuit(pluginId: string): boolean {
      return circuitBreaker.reset(pluginId);
    },

    formatSummaries: stateContext.formatSummaries,
    dispatchAction: actionDispatcher.dispatchAction,
    tickClock: actionDispatcher.tickClock,
    assembleContext: stateContext.assembleEngineContext,
    buildDeclarativePanels: stateContext.buildDeclarativePanels,
    commitTurn: turnCommitter.commitTurn,

    dispose(): void {
      stagedDraftManager.discard();
      tokenManager.dispose();
    },
  };
}
