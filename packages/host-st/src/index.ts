import type { AssembledContext, DispatchActionResult } from "@mvu/kernel";
import {
  buildPromptContextPlan,
  createConcurrencyTokenManager,
  createDeterministicUid,
  createFullSnapshotCodec,
  createKernelEngine,
  findAncestorCommittedFloor,
} from "@mvu/kernel";
import { createMasicRulepackPreset } from "@mvu/preset-masic";
import type {
  CustomViewRenderer,
  DeclarativePanelSpec,
  GenerateMode,
  MvuPluginV2,
  PluginCircuitState,
  RealmStateSlot,
  SessionStateEnvelope,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import { DEFAULT_SWIPE_DEBOUNCE_MS, EXTENSION_SETTINGS_KEY } from "@mvu/protocol";
import { createSubApiDiagnosticsBuffer, createSubApiOrchestrator } from "@mvu/subapi";
import type { UiModuleToggleItem } from "@mvu/ui";
import {
  createBrowserWalStore,
  createCustomViewRegistry,
  createNeutralCardStageRenderer,
  createStageRendererRegistry,
} from "@mvu/ui";
import { createFloorSyncController } from "./runtime/floorSync.js";
import { createLazyVisualLoaders } from "./runtime/lazyVisualLoaders.js";
import { createPresetRegistry } from "./runtime/presetRegistry.js";
import { createShellMountWiring } from "./runtime/shellMountWiring.js";
import { createStEventHandlers } from "./runtime/stEventHandlers.js";
import type {
  GenerationProbeRecord,
  HostStMutableState,
  HostStRuntime,
  HostStRuntimeOptions,
  HostStSyncOutcome,
  LatestCommittedContext,
  LazyStagePackPayload,
  RulepackPresetSummary,
} from "./runtime/types.js";
import { defaultBrowserScheduler } from "./runtime/types.js";
import type {
  MvuHostStSettings,
  SillyTavernGlobal,
  StContext,
  StEventSource,
  StRawMessage,
  StRawSwipeInfo,
} from "./stBridge.js";
import {
  createNativeAbortControllerAdapter,
  createStSubApiTransport,
  extractWorldDomainFromStContext,
  readHostStSettings,
  writeHostStSettings,
} from "./stBridge.js";
import type { StNativeFloorRenderer } from "./stFloorMount.js";
import { createStNativeFloorRenderer } from "./stFloorMount.js";
import { resolveStWorldbookApiFromGlobal } from "./stWorldbookSync.js";

export {
  createNativeAbortControllerAdapter,
  createStPainterFetcher,
  DEFAULT_HOST_ST_SETTINGS,
  extractWorldDomainFromStContext,
  hydrateFloorsFromStChat,
  listStConnectionProfiles,
  persistFloorToStMessage,
  readHostStSettings,
  writeHostStSettings,
} from "./stBridge.js";
export type { StNativeFloorRenderer } from "./stFloorMount.js";
export { createStNativeFloorRenderer, extractNativeFloorCardSegments } from "./stFloorMount.js";
export type {
  BranchWorldbookSyncInput,
  BranchWorldbookSyncResult,
  StWorldbookApi,
  StWorldbookEntry,
} from "./stWorldbookSync.js";
export {
  buildBranchWorldbookName,
  parseInitVarBlock,
  resolveStWorldbookApiFromGlobal,
  syncEntriesToStBranchWorldbook,
} from "./stWorldbookSync.js";
export type {
  GenerationProbeRecord,
  HostStRuntime,
  HostStRuntimeOptions,
  HostStSyncOutcome,
  LazyStagePackPayload,
  MvuHostStSettings,
  RulepackPresetSummary,
  SillyTavernGlobal,
  StContext,
  StEventSource,
  StRawMessage,
  StRawSwipeInfo,
};

export function createHostStRuntime(
  ctxOrGetter: StContext | (() => StContext),
  mountTargetOrOptions?: HTMLElement | HostStRuntimeOptions,
): HostStRuntime {
  const getFreshContext: () => StContext =
    typeof ctxOrGetter === "function" ? ctxOrGetter : () => ctxOrGetter;

  const opts: HostStRuntimeOptions =
    mountTargetOrOptions &&
    typeof mountTargetOrOptions === "object" &&
    "nodeType" in mountTargetOrOptions
      ? { mountTarget: mountTargetOrOptions }
      : (mountTargetOrOptions ?? {});

  const promptKey = EXTENSION_SETTINGS_KEY;
  const scheduler = opts.scheduler ?? defaultBrowserScheduler();
  const codec = createFullSnapshotCodec();
  const initialCtx = getFreshContext();

  const tokens = createConcurrencyTokenManager({
    createAbortController: createNativeAbortControllerAdapter,
  });
  const initialWorld = extractWorldDomainFromStContext(initialCtx);
  const kernel = createKernelEngine({
    world: initialWorld,
    codec,
    tokenManager: tokens,
  });
  const diagnostics = createSubApiDiagnosticsBuffer();
  const walStore = createBrowserWalStore();
  const stageRendererRegistry = createStageRendererRegistry(createNeutralCardStageRenderer());
  const customViewRegistry = createCustomViewRegistry();
  const floorRenderer: StNativeFloorRenderer = createStNativeFloorRenderer();

  const state: HostStMutableState = {
    activeWorld: initialWorld,
    floors: [],
    floorToMsgIdx: new Map(),
    shellMessages: [],
    lastCues: [],
    lastBudgetWarning: false,
    syncStatus: "idle",
    walNotice: `WAL 就绪 (${walStore.getBackend()})`,
    worldbookStatus: null,
    quietReentrancyDepth: 0,
    disposed: false,
    recordedGenerations: [],
    pluginTargets: new Map(),
    shell: null,
  };

  const runWithQuietReentrancyGuard = async <T>(task: () => Promise<T>): Promise<T> => {
    state.quietReentrancyDepth++;
    try {
      return await task();
    } finally {
      state.quietReentrancyDepth--;
    }
  };

  const getSettings = (): MvuHostStSettings => readHostStSettings(getFreshContext());

  const updateSettings = (patch: Partial<MvuHostStSettings>): MvuHostStSettings =>
    writeHostStSettings(getFreshContext(), patch);

  const subApiTransport = createStSubApiTransport({
    getFreshContext,
    getSettings,
    runWithQuietReentrancyGuard,
  });

  const orchestrator = createSubApiOrchestrator({
    scheduler,
    createAbortController: createNativeAbortControllerAdapter,
    requestSubApi: subApiTransport,
    debounceMs: opts.debounceMs ?? DEFAULT_SWIPE_DEBOUNCE_MS,
    ...(opts.timeoutMs !== undefined ? { timeoutMs: opts.timeoutMs } : {}),
    ...(opts.maxRetries !== undefined ? { maxRetries: opts.maxRetries } : {}),
    diagnostics,
    validateToken: (token) => tokens.validate(token),
  });

  const setPromptContext = (value: string): void => {
    const freshCtx = getFreshContext();
    if (typeof freshCtx.setExtensionPrompt === "function") {
      freshCtx.setExtensionPrompt(promptKey, value, 1, 0);
    }
  };

  const formatEnvelopeSummary = (envelope: SessionStateEnvelope | null): string => {
    if (kernel.listPluginIds().length === 0) {
      return "未挂载规则插件（内核空转就绪）";
    }
    const formatted = kernel.formatSummaries(envelope);
    const parts = Object.values(formatted).filter((v) => v.length > 0);
    return parts.length > 0 ? parts.join(" | ") : "未挂载规则插件（内核空转就绪）";
  };

  const getLatestCommittedContext = (): LatestCommittedContext => {
    const latest = findAncestorCommittedFloor(state.floors, "normal", state.floors.length);
    if (latest.ancestorState) {
      return {
        envelope: latest.ancestorState,
        baseTurnUid: latest.ancestorState.meta.turnUid,
        baseSwipeUid: latest.ancestorState.meta.swipeUid,
      };
    }
    return {
      envelope: null,
      baseTurnUid: "turn_0",
      baseSwipeUid: "swipe_turn_0_0",
    };
  };

  const getActiveSummary = (): string => {
    const latest = findAncestorCommittedFloor(state.floors, "normal", state.floors.length);
    return formatEnvelopeSummary(latest.ancestorState);
  };

  const getPluginSummariesMap = (): Readonly<Record<string, string>> => {
    const latest = findAncestorCommittedFloor(state.floors, "normal", state.floors.length);
    return kernel.formatSummaries(latest.ancestorState);
  };

  const getCircuitStateList = (): readonly PluginCircuitState[] =>
    Object.values(kernel.getCircuitStates());

  const getModuleToggleItems = (): readonly UiModuleToggleItem[] => {
    const rm = kernel.getRealmManager();
    return kernel.listPluginIds().map((pluginId) => {
      const manifest = kernel.getPluginManifest(pluginId);
      return {
        pluginId,
        displayName: manifest?.displayName ?? pluginId,
        ...(manifest?.description !== undefined ? { description: manifest.description } : {}),
        scope: manifest?.scope ?? "global",
        criticality: manifest?.criticality ?? "critical",
        extractionMode: manifest?.extractionMode ?? "subapi",
        toggleable: manifest?.toggleable ?? true,
        enabled: rm.isModuleEnabledFlag(pluginId),
      };
    });
  };

  const buildDeclarativePanels = (): readonly DeclarativePanelSpec[] => {
    const latest = getLatestCommittedContext();
    return kernel.buildDeclarativePanels(latest.envelope);
  };

  const refreshShellAndStage = (): void => {
    shellWiring.refreshShellAndStage();
  };

  const dispatchAction = (
    pluginId: string,
    actionType: string,
    params?: Readonly<Record<string, unknown>>,
  ): DispatchActionResult => {
    const latest = getLatestCommittedContext();
    const res = kernel.dispatchAction({
      pluginId,
      actionType,
      ...(params !== undefined ? { params } : {}),
      baseEnvelope: latest.envelope,
      baseTurnUid: latest.baseTurnUid,
      baseSwipeUid: latest.baseSwipeUid,
      nowMs: scheduler.now(),
      persistToStagedDraft: true,
    });
    if (res.ok) {
      refreshShellAndStage();
    }
    return res;
  };

  const createDynamicRealm = (name: string, rulesPrompt?: string): RealmStateSlot => {
    const trimmed = name.trim() || `动态副本-${kernel.getRealmManager().listRealms().length + 1}`;
    const realmId = createDeterministicUid(
      "realm",
      `${trimmed}|${scheduler.now()}|${kernel.getRealmManager().listRealms().length}`,
    );
    const slot: RealmStateSlot = {
      realmId,
      name: trimmed,
      kind: "realm",
      createdAtMs: scheduler.now(),
      ...(rulesPrompt !== undefined ? { rulesPrompt } : {}),
    };
    const entered = kernel.enterRealm(slot);
    refreshShellAndStage();
    return entered;
  };

  const registerPlugin = <TState, TDelta>(plugin: MvuPluginV2<TState, TDelta>): void => {
    kernel.registerPlugin(plugin);
    state.pluginTargets.set(plugin.id, {
      id: plugin.id,
      extractionSpec: plugin.extractionSpec,
    });
    refreshShellAndStage();
  };

  const unregisterPlugin = (pluginId: string): boolean => {
    const removed = kernel.unregisterPlugin(pluginId);
    state.pluginTargets.delete(pluginId);
    presetRegistry.untrackMountedPlugin(pluginId);
    if (removed) {
      refreshShellAndStage();
    }
    return removed;
  };

  const registerCustomView = (renderer: CustomViewRenderer): void => {
    customViewRegistry.register(renderer);
    refreshShellAndStage();
  };

  const presetRegistry = createPresetRegistry({
    initialPreset: opts.rulepackPreset ?? createMasicRulepackPreset(),
    state,
    tokens,
    orchestrator,
    kernel,
    pluginTargets: state.pluginTargets,
    customViewRegistry,
    stageRendererRegistry,
    setPromptContext,
    refreshShellAndStage,
  });

  const lazyVisualLoaders = createLazyVisualLoaders({
    state,
    getActivePreset: presetRegistry.getActivePreset,
    getFreshContext,
    getSettings,
    runWithQuietReentrancyGuard,
    stageRendererRegistry,
    registerCustomView,
    refreshShellAndStage,
  });

  const floorSync = createFloorSyncController({
    state,
    getFreshContext,
    getSettings,
    scheduler,
    codec,
    tokens,
    kernel,
    orchestrator,
    walStore,
    presetRegistry,
    formatEnvelopeSummary,
    getActiveSummary,
    refreshShellAndStage,
  });

  const shellWiring = createShellMountWiring({
    state,
    getFreshContext,
    getSettings,
    updateSettings,
    kernel,
    diagnostics,
    stageRendererRegistry,
    customViewRegistry,
    floorRenderer,
    getPresetRegistry: () => presetRegistry,
    getLazyVisualLoaders: () => lazyVisualLoaders,
    getLatestCommittedContext,
    getActiveSummary,
    getPluginSummariesMap,
    getCircuitStateList,
    getModuleToggleItems,
    buildDeclarativePanels,
    dispatchAction,
    createDynamicRealm,
    recompileCurrentFloor: (hint) => floorSync.recompileCurrentFloor(hint),
    retryFailedFloor: (turnUid) => floorSync.retryFailedFloor(turnUid),
  });

  const assemblePromptContext = (
    mode: GenerateMode = "normal",
    queryText?: string,
  ): AssembledContext | null => {
    const plan = buildPromptContextPlan(state.floors, mode, state.floors.length);
    const hasDraft = kernel.getStagedDraftManager().getDraft() !== null;
    if ((plan.clearPrompt && !hasDraft) || kernel.getActivePluginIds().length === 0) {
      return null;
    }
    const baseTurnUid = plan.ancestorState?.meta.turnUid ?? "turn_0";
    const baseSwipeUid = plan.ancestorState?.meta.swipeUid ?? "swipe_turn_0_0";
    const recentMessages = state.floors.slice(-6).map((f) => ({
      role: f.role,
      content: f.content,
    }));
    const currentSettings = getSettings();
    const hasNativeStWorldbook = resolveStWorldbookApiFromGlobal() !== null;
    return kernel.assembleContext({
      baseEnvelope: plan.ancestorState,
      turnUid: baseTurnUid,
      swipeUid: baseSwipeUid,
      recentMessages,
      ...(queryText !== undefined ? { queryText } : {}),
      includeDicePool: true,
      includePluginGmPrompts: currentSettings.includePluginGmPrompts,
      includeDynamicCodex: !hasNativeStWorldbook,
      promptPacks: presetRegistry.getActiveMainGmPacks(),
      promptOverrides: currentSettings.subApiPromptOverrides,
    });
  };

  presetRegistry.mountInitialPreset({
    includeDefault: opts.registerDefaultPlugin !== false,
    includePack: opts.registerV2DefaultPack === true,
  });

  if (opts.mountTarget) {
    state.shell = shellWiring.mountShell(opts.mountTarget, initialCtx);
  }

  const eventHandlers = createStEventHandlers({
    state,
    getFreshContext,
    scheduler,
    tokens,
    orchestrator,
    kernel,
    walStore,
    stageRendererRegistry,
    setPromptContext,
    assemblePromptContext,
    hydrateFromFreshChat: floorSync.hydrateFromFreshChat,
    seedInitVarIfNeeded: floorSync.seedInitVarIfNeeded,
    rebuildShellMessagesFromFloors: floorSync.rebuildShellMessagesFromFloors,
    refreshShellAndStage,
    syncAssistantFloor: floorSync.syncAssistantFloor,
    recoverChatWal: floorSync.recoverChatWal,
  });
  eventHandlers.attach(initialCtx);

  // Hydrate initial chat state if already loaded
  const initialHydration = floorSync.hydrateFromFreshChat();
  floorSync.seedInitVarIfNeeded();
  refreshShellAndStage();
  if (initialHydration.hostSnapshots.length > 0) {
    void floorSync
      .recoverChatWal(initialHydration.chatId, initialHydration.hostSnapshots)
      .catch((err) => {
        if (state.disposed) return;
        state.walNotice = `WAL 恢复异常：${err instanceof Error ? err.message : String(err)}`;
      });
  }

  const loadWorldDomain = (rawCard?: unknown, rawWorldbook?: unknown): WorldDomainSnapshot => {
    state.activeWorld = extractWorldDomainFromStContext(getFreshContext(), rawCard, rawWorldbook);
    refreshShellAndStage();
    return state.activeWorld;
  };

  const dispose = (): void => {
    if (state.disposed) return;
    state.disposed = true;
    state.recordedGenerations.length = 0;
    setPromptContext("");
    tokens.dispose();
    orchestrator.dispose();
    kernel.dispose();
    eventHandlers.detach();
    stageRendererRegistry.disposeAll();
    lazyVisualLoaders.dispose();
    floorRenderer.dispose();
    walStore.dispose();
    state.shell?.dispose();
  };

  return {
    promptKey,
    walStore,
    stageRendererRegistry,
    customViewRegistry,
    registerPlugin,
    unregisterPlugin,
    getRegisteredPluginIds: () => [...state.pluginTargets.keys()],
    registerCustomView,
    registerStageRenderer: (renderer) => stageRendererRegistry.register(renderer),
    setActiveStageRenderer: (id) => stageRendererRegistry.setActive(id),
    mountLazyStagePack: lazyVisualLoaders.mountLazyStagePack,
    mountLazyCustomView: lazyVisualLoaders.mountLazyCustomView,
    mountLazyRulepackPreset: presetRegistry.mountLazyRulepackPreset,
    registerRulepackPreset: presetRegistry.registerRulepackPreset,
    switchRulepackPreset: presetRegistry.switchRulepackPreset,
    listRulepackPresets: presetRegistry.listRulepackPresets,
    loadHd2dStage: lazyVisualLoaders.loadHd2dStage,
    loadStudioPaint: lazyVisualLoaders.loadStudioPaint,
    setModuleEnabled: (pluginId, enabled) => {
      const res = kernel.setModuleEnabled(pluginId, enabled);
      if (res.ok) refreshShellAndStage();
      return res;
    },
    getModuleToggleItems,
    enterRealm: (realm) => {
      const entered = kernel.enterRealm(realm);
      refreshShellAndStage();
      return entered;
    },
    createDynamicRealm,
    exitRealm: () => {
      kernel.exitRealm();
      refreshShellAndStage();
    },
    listRealms: () => kernel.getRealmManager().listRealms(),
    getActiveRealm: () => kernel.getActiveRealm(),
    dispatchAction,
    getStagedDraft: () => kernel.getStagedDraftManager().getDraft(),
    discardStagedDraft: () => {
      const discarded = kernel.getStagedDraftManager().discard();
      if (discarded) refreshShellAndStage();
      return discarded;
    },
    buildDeclarativePanels,
    assemblePromptContext,
    getFloors: () => [...state.floors],
    getActiveSummary,
    getCircuitStates: getCircuitStateList,
    getDiagnostics: () => diagnostics.list(),
    clearDiagnostics: () => {
      diagnostics.clear();
      refreshShellAndStage();
    },
    getSettings,
    updateSettings,
    getWorldDomain: () => state.activeWorld,
    loadWorldDomain,
    getRecordedGenerations: () => [...state.recordedGenerations],
    setPromptContext,
    runWithQuietReentrancyGuard,
    syncAssistantFloor: floorSync.syncAssistantFloor,
    recompileCurrentFloor: floorSync.recompileCurrentFloor,
    retryFailedFloor: floorSync.retryFailedFloor,
    recoverChatWal: floorSync.recoverChatWal,
    dispose,
  };
}

let activeRuntime: HostStRuntime | null = null;

export function bootHostSt(): HostStRuntime | null {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return null;
  }
  const st = window.SillyTavern;
  if (!st || typeof st.getContext !== "function") {
    return null;
  }
  if (activeRuntime) {
    activeRuntime.dispose();
  }
  const runtime = createHostStRuntime(() => window.SillyTavern?.getContext?.() ?? {}, {
    mountTarget: document.body,
    registerV2DefaultPack: true,
  });
  const originalDispose = runtime.dispose;
  const wrappedRuntime: HostStRuntime = {
    ...runtime,
    dispose: () => {
      if (activeRuntime === wrappedRuntime) {
        activeRuntime = null;
      }
      originalDispose();
    },
  };
  activeRuntime = wrappedRuntime;
  return wrappedRuntime;
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  const start = () => {
    bootHostSt();
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start, { once: true });
  } else {
    start();
  }
}
