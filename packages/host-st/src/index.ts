import type {
  BeforeGenerateEvent,
  CustomViewRenderer,
  DeclarativePanelSpec,
  FloorRecord,
  FloorStatus,
  GenerateMode,
  HostMessageSnapshot,
  MvuPluginV2,
  MvuRulepackPreset,
  PluginCircuitState,
  RealmStateSlot,
  SchedulerLike,
  SessionStateEnvelope,
  StageCue,
  StagedDraftState,
  StageRenderer,
  WorldDomainSnapshot
} from "@mvu/protocol";
import {
  DEFAULT_SWIPE_DEBOUNCE_MS,
  EXTENSION_SETTINGS_KEY
} from "@mvu/protocol";
import {
  applySwipeStateUpdate,
  buildPromptContextPlan,
  computeContentFingerprint,
  createConcurrencyTokenManager,
  createDeterministicUid,
  createFullSnapshotCodec,
  createKernelEngine,
  createWalEntry,
  deleteFloorAndMarkDownstreamStale,
  editFloorContent,
  findAncestorCommittedFloor,
  shouldSkipBeforeGenerate
} from "@mvu/kernel";
import type {
  AssembledContext,
  DispatchActionResult,
  ModuleToggleResult,
  WalRecoveryPlan
} from "@mvu/kernel";
import {
  createSubApiDiagnosticsBuffer,
  createSubApiOrchestrator
} from "@mvu/subapi";
import type {
  SubApiDiagnosticEntry,
  SubApiOrchestratorResult,
  SubApiPluginTarget
} from "@mvu/subapi";
import { createCoreStatsRefPlugin } from "@mvu/plugin-core-stats-ref";
import { createMvuBasePlugin } from "@mvu/plugin-mvu-base";
import { createD20CombatPlugin } from "@mvu/plugin-d20-combat";
import { createItemsEconomyPlugin } from "@mvu/plugin-items-economy";
import { createAtlasPlugin } from "@mvu/plugin-atlas";
import { createMemoryCodexPlugin } from "@mvu/plugin-memory-codex";
import {
  MASIC_V810_MAIN_GM_PACK,
  MASIC_V810_SUBAPI_PACK,
  createMasicDslRoutes
} from "@mvu/plugin-masic-prompt-pack";
import { createAtlasCanvasViewRenderer } from "@mvu/view-atlas";
import {
  createBrowserWalStore,
  createCustomViewBridge,
  createCustomViewRegistry,
  createNeutralCardStageRenderer,
  createStageRendererRegistry,
  mountMvuShadowShell
} from "@mvu/ui";
import type {
  BrowserWalStore,
  CustomViewRegistry,
  MountedShadowShell,
  ShellMessage,
  StageRendererRegistry,
  UiModuleToggleItem,
  UiVisualPackStatus
} from "@mvu/ui";
import {
  createNativeAbortControllerAdapter,
  createStPainterFetcher,
  createStSubApiTransport,
  extractWorldDomainFromStContext,
  hydrateFloorsFromStChat,
  listStConnectionProfiles,
  persistFloorToStMessage,
  readHostStSettings,
  resolveActiveCharacterKey,
  writeHostStSettings
} from "./stBridge.js";
import type {
  MvuHostStSettings,
  SillyTavernGlobal,
  StContext,
  StEventSource,
  StRawMessage,
  StRawSwipeInfo
} from "./stBridge.js";
import { createStNativeFloorRenderer } from "./stFloorMount.js";
import type { StNativeFloorRenderer } from "./stFloorMount.js";
import {
  buildBranchWorldbookName,
  convertInitVarToDeltas,
  parseInitVarBlock,
  resolveStWorldbookApiFromGlobal,
  syncAtlasToStBranchWorldbook
} from "./stWorldbookSync.js";
import type {
  AtlasBranchSyncInput,
  AtlasBranchSyncResult,
  StWorldbookApi,
  StWorldbookEntry
} from "./stWorldbookSync.js";

export type {
  MvuHostStSettings,
  SillyTavernGlobal,
  StContext,
  StEventSource,
  StRawMessage,
  StRawSwipeInfo
};
export {
  DEFAULT_HOST_ST_SETTINGS,
  createNativeAbortControllerAdapter,
  createStPainterFetcher,
  extractWorldDomainFromStContext,
  hydrateFloorsFromStChat,
  listStConnectionProfiles,
  persistFloorToStMessage,
  readHostStSettings,
  writeHostStSettings
} from "./stBridge.js";
export { createStNativeFloorRenderer, extractNativeFloorCardSegments } from "./stFloorMount.js";
export type { StNativeFloorRenderer } from "./stFloorMount.js";
export {
  buildBranchWorldbookName,
  convertInitVarToDeltas,
  parseInitVarBlock,
  resolveStWorldbookApiFromGlobal,
  syncAtlasToStBranchWorldbook
} from "./stWorldbookSync.js";
export type {
  AtlasBranchSyncInput,
  AtlasBranchSyncResult,
  StWorldbookApi,
  StWorldbookEntry
} from "./stWorldbookSync.js";

export interface GenerationProbeRecord {
  readonly timestampMs: number;
  readonly rawType: string;
  readonly dryRun: boolean;
  readonly quietReentrancyDepth: number;
  readonly skippedByGuard: boolean;
  readonly argTypes: readonly string[];
}

export interface HostStSyncOutcome {
  readonly turnUid: string;
  readonly swipeUid: string;
  readonly status: FloorStatus;
  readonly summary: string;
  readonly cues: readonly StageCue[];
  readonly budgetWarning: boolean;
  readonly subApiResult: SubApiOrchestratorResult;
}

export interface HostStRuntimeOptions {
  readonly mountTarget?: HTMLElement;
  readonly scheduler?: SchedulerLike;
  readonly debounceMs?: number;
  readonly timeoutMs?: number;
  readonly maxRetries?: number;
  readonly registerDefaultPlugin?: boolean;
  /** When true, mounts the active rulepack preset's full plugin pack & custom views. */
  readonly registerV2DefaultPack?: boolean;
  /** Optional declarative rulepack preset (defaults to built-in Masic v8.1.0 preset). */
  readonly rulepackPreset?: MvuRulepackPreset;
}

export interface LazyStagePackPayload {
  readonly stageRenderer: StageRenderer;
  readonly stageView?: CustomViewRenderer;
}

export interface HostStRuntime {
  readonly promptKey: string;
  readonly walStore: BrowserWalStore;
  readonly stageRendererRegistry: StageRendererRegistry;
  readonly customViewRegistry: CustomViewRegistry;
  readonly registerPlugin: <TState, TDelta>(plugin: MvuPluginV2<TState, TDelta>) => void;
  readonly unregisterPlugin: (pluginId: string) => boolean;
  readonly getRegisteredPluginIds: () => readonly string[];
  readonly registerCustomView: (renderer: CustomViewRenderer) => void;
  readonly registerStageRenderer: (renderer: StageRenderer) => void;
  readonly setActiveStageRenderer: (id: string) => boolean;
  readonly mountLazyStagePack: (loader: () => Promise<LazyStagePackPayload>) => Promise<string>;
  readonly mountLazyCustomView: (loader: () => Promise<CustomViewRenderer>) => Promise<string>;
  readonly loadHd2dStage: () => Promise<string>;
  readonly loadStudioPaint: () => Promise<string>;
  readonly setModuleEnabled: (pluginId: string, enabled: boolean) => ModuleToggleResult;
  readonly getModuleToggleItems: () => readonly UiModuleToggleItem[];
  readonly enterRealm: (realm: RealmStateSlot) => RealmStateSlot;
  readonly createDynamicRealm: (name: string, rulesPrompt?: string) => RealmStateSlot;
  readonly exitRealm: () => void;
  readonly listRealms: () => readonly RealmStateSlot[];
  readonly getActiveRealm: () => RealmStateSlot | null;
  readonly dispatchAction: (
    pluginId: string,
    actionType: string,
    params?: Readonly<Record<string, unknown>>
  ) => DispatchActionResult;
  readonly getStagedDraft: () => StagedDraftState | null;
  readonly discardStagedDraft: () => boolean;
  readonly buildDeclarativePanels: () => readonly DeclarativePanelSpec[];
  readonly assemblePromptContext: (
    mode?: GenerateMode,
    queryText?: string
  ) => AssembledContext | null;
  readonly getFloors: () => readonly FloorRecord[];
  readonly getActiveSummary: () => string;
  readonly getCircuitStates: () => readonly PluginCircuitState[];
  readonly getDiagnostics: () => readonly SubApiDiagnosticEntry[];
  readonly clearDiagnostics: () => void;
  readonly getSettings: () => MvuHostStSettings;
  readonly updateSettings: (patch: Partial<MvuHostStSettings>) => MvuHostStSettings;
  readonly getWorldDomain: () => WorldDomainSnapshot;
  readonly loadWorldDomain: (rawCard?: unknown, rawWorldbook?: unknown) => WorldDomainSnapshot;
  readonly getRecordedGenerations: () => readonly GenerationProbeRecord[];
  readonly setPromptContext: (value: string) => void;
  readonly runWithQuietReentrancyGuard: <T>(task: () => Promise<T>) => Promise<T>;
  readonly syncAssistantFloor: (
    messageIndex: number,
    options?: { readonly debounced?: boolean; readonly overrideHint?: string }
  ) => Promise<HostStSyncOutcome | null>;
  readonly recompileCurrentFloor: (overrideHint?: string) => Promise<HostStSyncOutcome | null>;
  readonly retryFailedFloor: (turnUid: string) => Promise<HostStSyncOutcome | null>;
  readonly recoverChatWal: (
    chatId: string,
    hostMessages: readonly HostMessageSnapshot[]
  ) => Promise<WalRecoveryPlan>;
  readonly dispose: () => void;
}

function normalizeGenerateMode(rawType: string): GenerateMode {
  if (
    rawType === "swipe" ||
    rawType === "regenerate" ||
    rawType === "continue" ||
    rawType === "impersonate"
  ) {
    return rawType;
  }
  return "normal";
}

function resolveEventTypes(ctx: StContext): Readonly<Record<string, string>> {
  return ctx.eventTypes ?? ctx.event_types ?? {};
}

function defaultBrowserScheduler(): SchedulerLike {
  return {
    now: () => Date.now(),
    setTimeout: (cb, ms) => globalThis.setTimeout(cb, ms),
    clearTimeout: handle => {
      if (typeof handle === "number") {
        globalThis.clearTimeout(handle);
      }
    }
  };
}

function parseNumericMessageIndex(arg: unknown): number | null {
  if (typeof arg === "number" && Number.isInteger(arg) && arg >= 0) {
    return arg;
  }
  if (typeof arg === "string" && /^\d+$/.test(arg)) {
    return Number.parseInt(arg, 10);
  }
  return null;
}

function createBuiltInMasicPreset(): MvuRulepackPreset {
  return {
    id: "masic-v810",
    name: "Masic v8.1.0 Rulepack",
    description: "Built-in Masic v8.1.0 RPG rulepack preset (D20 combat, items/economy, atlas, memory codex).",
    registerDefaultPlugins(register) {
      register(createCoreStatsRefPlugin());
    },
    registerPackPlugins(register) {
      register(createMvuBasePlugin());
      register(createD20CombatPlugin());
      register(createItemsEconomyPlugin());
      register(createAtlasPlugin());
      register(createMemoryCodexPlugin());
    },
    createCustomViews: () => [createAtlasCanvasViewRenderer()],
    mainGmPromptPacks: [MASIC_V810_MAIN_GM_PACK],
    subApiPromptPacks: [MASIC_V810_SUBAPI_PACK],
    createDslRoutes: createMasicDslRoutes
  };
}

export function createHostStRuntime(
  ctxOrGetter: StContext | (() => StContext),
  mountTargetOrOptions?: HTMLElement | HostStRuntimeOptions
): HostStRuntime {
  const getFreshContext: () => StContext =
    typeof ctxOrGetter === "function" ? ctxOrGetter : () => ctxOrGetter;

  const opts: HostStRuntimeOptions =
    mountTargetOrOptions &&
    typeof mountTargetOrOptions === "object" &&
    "nodeType" in mountTargetOrOptions
      ? { mountTarget: mountTargetOrOptions }
      : (mountTargetOrOptions ?? {});

  const activePreset = opts.rulepackPreset ?? createBuiltInMasicPreset();
  const activeMainGmPacks = activePreset.mainGmPromptPacks ?? [];
  const activeSubApiPacks = activePreset.subApiPromptPacks ?? [];
  const activeDslRoutes = activePreset.createDslRoutes?.() ?? [];

  const promptKey = EXTENSION_SETTINGS_KEY;
  const scheduler = opts.scheduler ?? defaultBrowserScheduler();
  const codec = createFullSnapshotCodec();
  const initialCtx = getFreshContext();
  let activeWorld: WorldDomainSnapshot = extractWorldDomainFromStContext(initialCtx);

  const tokens = createConcurrencyTokenManager({
    createAbortController: createNativeAbortControllerAdapter
  });
  const kernel = createKernelEngine({
    world: activeWorld,
    codec,
    tokenManager: tokens
  });
  const diagnostics = createSubApiDiagnosticsBuffer();
  const walStore = createBrowserWalStore();
  const stageRendererRegistry = createStageRendererRegistry(createNeutralCardStageRenderer());
  const customViewRegistry = createCustomViewRegistry();

  const pluginTargets = new Map<string, SubApiPluginTarget>();
  const recordedGenerations: GenerationProbeRecord[] = [];
  let quietReentrancyDepth = 0;
  let disposed = false;

  let floors: FloorRecord[] = [];
  let floorToMsgIdx = new Map<string, number>();
  let shellMessages: ShellMessage[] = [];
  let lastCues: readonly StageCue[] = [];
  let lastBudgetWarning = false;
  let syncStatus: FloorStatus = "idle";
  let walNotice: string | null = `WAL 就绪 (${walStore.getBackend()})`;

  const runWithQuietReentrancyGuard = async <T,>(task: () => Promise<T>): Promise<T> => {
    quietReentrancyDepth++;
    try {
      return await task();
    } finally {
      quietReentrancyDepth--;
    }
  };

  const getSettings = (): MvuHostStSettings => readHostStSettings(getFreshContext());

  const updateSettings = (patch: Partial<MvuHostStSettings>): MvuHostStSettings =>
    writeHostStSettings(getFreshContext(), patch);

  const subApiTransport = createStSubApiTransport({
    getFreshContext,
    getSettings,
    runWithQuietReentrancyGuard
  });

  const orchestrator = createSubApiOrchestrator({
    scheduler,
    createAbortController: createNativeAbortControllerAdapter,
    requestSubApi: subApiTransport,
    debounceMs: opts.debounceMs ?? DEFAULT_SWIPE_DEBOUNCE_MS,
    ...(opts.timeoutMs !== undefined ? { timeoutMs: opts.timeoutMs } : {}),
    ...(opts.maxRetries !== undefined ? { maxRetries: opts.maxRetries } : {}),
    diagnostics,
    validateToken: token => tokens.validate(token)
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
    const parts = Object.values(formatted).filter(v => v.length > 0);
    return parts.length > 0 ? parts.join(" | ") : "未挂载规则插件（内核空转就绪）";
  };

  const getLatestCommittedContext = (): {
    readonly envelope: SessionStateEnvelope | null;
    readonly baseTurnUid: string;
    readonly baseSwipeUid: string;
  } => {
    const latest = findAncestorCommittedFloor(floors, "normal", floors.length);
    if (latest.ancestorState) {
      return {
        envelope: latest.ancestorState,
        baseTurnUid: latest.ancestorState.meta.turnUid,
        baseSwipeUid: latest.ancestorState.meta.swipeUid
      };
    }
    return {
      envelope: null,
      baseTurnUid: "turn_0",
      baseSwipeUid: "swipe_turn_0_0"
    };
  };

  const getActiveSummary = (): string => {
    const latest = findAncestorCommittedFloor(floors, "normal", floors.length);
    return formatEnvelopeSummary(latest.ancestorState);
  };

  const getPluginSummariesMap = (): Readonly<Record<string, string>> => {
    const latest = findAncestorCommittedFloor(floors, "normal", floors.length);
    return kernel.formatSummaries(latest.ancestorState);
  };

  const getCircuitStateList = (): readonly PluginCircuitState[] =>
    Object.values(kernel.getCircuitStates());

  const getModuleToggleItems = (): readonly UiModuleToggleItem[] => {
    const rm = kernel.getRealmManager();
    return kernel.listPluginIds().map(pluginId => {
      const manifest = kernel.getPluginManifest(pluginId);
      return {
        pluginId,
        displayName: manifest?.displayName ?? pluginId,
        ...(manifest?.description !== undefined ? { description: manifest.description } : {}),
        scope: manifest?.scope ?? "global",
        criticality: manifest?.criticality ?? "critical",
        extractionMode: manifest?.extractionMode ?? "subapi",
        toggleable: manifest?.toggleable ?? true,
        enabled: rm.isModuleEnabledFlag(pluginId)
      };
    });
  };

  const buildDeclarativePanels = (): readonly DeclarativePanelSpec[] => {
    const latest = getLatestCommittedContext();
    return kernel.buildDeclarativePanels(latest.envelope);
  };

  const dispatchAction = (
    pluginId: string,
    actionType: string,
    params?: Readonly<Record<string, unknown>>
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
      persistToStagedDraft: true
    });
    if (res.ok) {
      refreshShellAndStage();
    }
    return res;
  };

  const createShellCustomViewBridge = (renderer: CustomViewRenderer) =>
    createCustomViewBridge({
      pluginId: renderer.pluginId,
      slot: renderer.slot,
      getSnapshot: () => {
        const draft = kernel.getStagedDraftManager().getDraft();
        if (draft) return draft.draftNamespaces;
        return getLatestCommittedContext().envelope?.namespaces ?? {};
      },
      dispatchAction: (pluginId, actionType, params) => {
        const res = dispatchAction(pluginId, actionType, params);
        return res.ok
          ? { ok: true }
          : { ok: false, reason: res.reason ?? res.failureCode ?? "DISPATCH_FAILED" };
      }
    });

  const assemblePromptContext = (
    mode: GenerateMode = "normal",
    queryText?: string
  ): AssembledContext | null => {
    const plan = buildPromptContextPlan(floors, mode, floors.length);
    const hasDraft = kernel.getStagedDraftManager().getDraft() !== null;
    if ((plan.clearPrompt && !hasDraft) || kernel.getActivePluginIds().length === 0) {
      return null;
    }
    const baseTurnUid = plan.ancestorState?.meta.turnUid ?? "turn_0";
    const baseSwipeUid = plan.ancestorState?.meta.swipeUid ?? "swipe_turn_0_0";
    const recentMessages = floors.slice(-6).map(f => ({
      role: f.role,
      content: f.content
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
      promptPacks: activeMainGmPacks,
      promptOverrides: currentSettings.subApiPromptOverrides
    });
  };

  let shell: MountedShadowShell | null = null;
  const floorRenderer: StNativeFloorRenderer = createStNativeFloorRenderer();
  let hd2dStageStatus: UiVisualPackStatus = "idle";
  let studioPaintStatus: UiVisualPackStatus = "idle";
  let visualNotice: string | null = null;
  let hd2dLoadPromise: Promise<string> | null = null;
  let studioLoadPromise: Promise<string> | null = null;
  let activeStageEnqueueFromText: ((text: string) => unknown) | null = null;
  let lastIngestedStoryFingerprint = "";
  let worldbookStatus: string | null = null;
  let sharedWorldAdapters:
    | ReturnType<typeof import("@mvu/stage-hd2d")["createHd2dStageRenderer"]>["suite"]["worldAdapters"]
    | undefined;

  const getActiveStateSnapshot = (): Readonly<Record<string, unknown>> | null => {
    const draft = kernel.getStagedDraftManager().getDraft();
    if (draft) return draft.draftNamespaces;
    return getLatestCommittedContext().envelope?.namespaces ?? null;
  };

  const syncAtlasWorldbookIfAvailable = (chatId: string, envelope: SessionStateEnvelope): void => {
    const wbApi = resolveStWorldbookApiFromGlobal();
    if (!wbApi) return;
    const rawAtlas = envelope.namespaces.atlas;
    if (typeof rawAtlas !== "object" || rawAtlas === null || Array.isArray(rawAtlas)) return;
    const atlasRec = rawAtlas as Record<string, unknown>;
    const rawNodes = atlasRec.nodes;
    const rawRoster = atlasRec.roster;
    const locations: Array<{ readonly name: string; readonly summary?: string; readonly danger?: string }> = [];
    if (typeof rawNodes === "object" && rawNodes !== null && !Array.isArray(rawNodes)) {
      for (const val of Object.values(rawNodes as Record<string, unknown>)) {
        if (typeof val === "object" && val !== null && typeof (val as Record<string, unknown>).name === "string") {
          const n = val as Record<string, unknown>;
          locations.push({
            name: String(n.name),
            ...(typeof n.summary === "string" ? { summary: n.summary } : {}),
            ...(typeof n.danger === "string" ? { danger: n.danger } : {})
          });
        }
      }
    }
    const characters: Array<{
      readonly name: string;
      readonly dossier: string;
      readonly keywords?: readonly string[];
    }> = [];
    if (typeof rawRoster === "object" && rawRoster !== null && !Array.isArray(rawRoster)) {
      for (const val of Object.values(rawRoster as Record<string, unknown>)) {
        if (typeof val === "object" && val !== null && typeof (val as Record<string, unknown>).name === "string") {
          const c = val as Record<string, unknown>;
          characters.push({
            name: String(c.name),
            dossier: typeof c.dossier === "string" ? c.dossier : "",
            ...(Array.isArray(c.keywords)
              ? { keywords: c.keywords.filter((k): k is string => typeof k === "string") }
              : {})
          });
        }
      }
    }
    if (locations.length === 0 && characters.length === 0) return;

    const charName = activeWorld.characterId || resolveActiveCharacterKey(getFreshContext());
    void syncAtlasToStBranchWorldbook({
      api: wbApi,
      characterName: charName,
      chatId,
      locations,
      characters
    }).then(res => {
      if (res.ok) {
        worldbookStatus = `已同步 ${res.bookName}（+${res.upsertedCount} 条绿灯条目${res.forkedFrom ? ` · 分叉自 ${res.forkedFrom}` : ""}）`;
        shell?.update({ worldbookStatus });
      }
    });
  };

  const feedLatestAssistantStoryToStage = (): void => {
    if (!activeStageEnqueueFromText) return;
    const latestAssistant = [...floors].reverse().find(f => f.role === "assistant" && f.content.trim().length > 0);
    if (!latestAssistant) return;
    const fp = `${latestAssistant.turnUid}:${latestAssistant.activeSwipeUid ?? ""}:${computeContentFingerprint(latestAssistant.content)}`;
    if (fp === lastIngestedStoryFingerprint) return;
    lastIngestedStoryFingerprint = fp;
    activeStageEnqueueFromText(latestAssistant.content);
  };

  const refreshShellAndStage = (): void => {
    const summary = getActiveSummary();
    const currentSettings = getSettings();
    const freshProfiles = listStConnectionProfiles(getFreshContext());
    stageRendererRegistry.dispatchFrame({
      world: activeWorld,
      summary,
      cues: lastCues,
      budgetWarning: lastBudgetWarning,
      walNotice
    });
    feedLatestAssistantStoryToStage();

    const nativeFloorMessages: Array<{ readonly messageIndex: number; readonly content: string }> = [];
    for (const f of floors) {
      if (f.role !== "assistant") continue;
      const msgIdx = floorToMsgIdx.get(f.turnUid);
      if (msgIdx !== undefined) {
        nativeFloorMessages.push({ messageIndex: msgIdx, content: f.content });
      }
    }
    floorRenderer.syncFloors(nativeFloorMessages, currentSettings.theme);

    shell?.update({
      messages: [...shellMessages],
      stageSummary: summary,
      stageCues: lastCues,
      budgetWarning: lastBudgetWarning,
      syncStatus,
      pluginSummaries: getPluginSummariesMap(),
      circuitStates: getCircuitStateList(),
      diagnostics: diagnostics.list(),
      walNotice,
      stateSnapshot: getActiveStateSnapshot(),
      worldbookStatus,
      theme: currentSettings.theme,
      subApiProfiles: freshProfiles,
      subApiProfileId: currentSettings.subApiProfileId,
      paintApiProfileId: currentSettings.paintApiProfileId,
      includePluginGmPrompts: currentSettings.includePluginGmPrompts,
      subApiPromptPacks: activeSubApiPacks,
      subApiPromptOverrides: currentSettings.subApiPromptOverrides,
      subApiCustomPrompts: currentSettings.subApiCustomPrompts,
      subApiExtraNote: currentSettings.subApiExtraNote,
      hd2dStageStatus,
      studioPaintStatus,
      visualNotice,
      enableStructuredCards: true,
      declarativePanels: buildDeclarativePanels(),
      customViews: customViewRegistry.listAll(),
      createCustomViewBridge: createShellCustomViewBridge,
      modules: getModuleToggleItems(),
      realms: kernel.getRealmManager().listRealms(),
      activeRealmId: kernel.getActiveRealm()?.realmId ?? null,
      stagedDraft: kernel.getStagedDraftManager().getDraft()
    });
  };

  const rebuildShellMessagesFromFloors = (): void => {
    shellMessages = floors.map((f, idx) => ({
      id: `${f.turnUid}-${f.activeSwipeUid ?? idx}`,
      role: f.role,
      text: f.content,
      turnUid: f.turnUid,
      ...(f.role === "assistant" ? { status: f.status } : {})
    }));
  };

  const hydrateFromFreshChat = (): {
    readonly chatId: string;
    readonly hostSnapshots: readonly HostMessageSnapshot[];
  } => {
    const freshCtx = getFreshContext();
    const chatId = freshCtx.chatId ?? "default-chat";
    const rawChat = Array.isArray(freshCtx.chat) ? freshCtx.chat : [];
    const hydrated = hydrateFloorsFromStChat(rawChat, codec, chatId);
    floors = [...hydrated.floors];
    floorToMsgIdx = new Map(hydrated.floorIndexToMessageIndex);
    shellMessages = [...hydrated.shellMessages];
    return { chatId, hostSnapshots: hydrated.hostSnapshots };
  };

  const seedInitVarIfNeeded = (): boolean => {
    if (kernel.listPluginIds().length === 0 || floors.length === 0) return false;
    const existing = findAncestorCommittedFloor(floors, "normal", floors.length);
    if (existing.ancestorState !== null) return false;

    const firstAssistantIdx = floors.findIndex(f => f.role === "assistant");
    if (firstAssistantIdx < 0) return false;
    const targetFloor = floors[firstAssistantIdx];
    if (!targetFloor) return false;

    let parsedInit: Readonly<Record<string, unknown>> | null = null;
    for (const entry of activeWorld.loreEntries) {
      parsedInit = parseInitVarBlock(entry);
      if (parsedInit) break;
    }
    if (!parsedInit) {
      parsedInit = parseInitVarBlock(targetFloor.content);
    }
    if (!parsedInit) return false;

    const deltas = convertInitVarToDeltas(parsedInit);
    if (Object.keys(deltas).length === 0) return false;

    const swipeUid = targetFloor.activeSwipeUid ?? `${targetFloor.turnUid}_s0`;
    const seedToken = tokens.issueToken({
      floorTurnUid: targetFloor.turnUid,
      swipeUid
    });
    const commitRes = kernel.commitTurn({
      turnUid: targetFloor.turnUid,
      swipeUid,
      content: targetFloor.content,
      updatedAtMs: scheduler.now(),
      ancestorState: null,
      rawDeltas: deltas,
      token: seedToken
    });
    if (commitRes.status !== "committed" || !commitRes.envelope) return false;

    const seededFloor = applySwipeStateUpdate(targetFloor, swipeUid, "committed", commitRes.envelope);
    floors[firstAssistantIdx] = seededFloor;
    syncStatus = "committed";

    const msgIdx = floorToMsgIdx.get(targetFloor.turnUid);
    if (msgIdx !== undefined) {
      const freshCtx = getFreshContext();
      const freshMsg = Array.isArray(freshCtx.chat) ? freshCtx.chat[msgIdx] : undefined;
      if (freshMsg) {
        persistFloorToStMessage(freshMsg, seededFloor, codec);
      }
    }
    rebuildShellMessagesFromFloors();
    return true;
  };

  const saveStChat = async (): Promise<void> => {
    const freshCtx = getFreshContext();
    if (typeof freshCtx.saveChat === "function") {
      await freshCtx.saveChat();
    } else if (typeof freshCtx.saveChatConditional === "function") {
      await freshCtx.saveChatConditional();
    }
  };

  const registerPlugin = <TState, TDelta>(plugin: MvuPluginV2<TState, TDelta>): void => {
    kernel.registerPlugin(plugin);
    pluginTargets.set(plugin.id, {
      id: plugin.id,
      extractionSpec: plugin.extractionSpec
    });
    refreshShellAndStage();
  };

  const unregisterPlugin = (pluginId: string): boolean => {
    const removed = kernel.unregisterPlugin(pluginId);
    pluginTargets.delete(pluginId);
    if (removed) {
      refreshShellAndStage();
    }
    return removed;
  };

  const registerCustomView = (renderer: CustomViewRenderer): void => {
    customViewRegistry.register(renderer);
    refreshShellAndStage();
  };

  if (opts.registerDefaultPlugin !== false) {
    activePreset.registerDefaultPlugins?.(registerPlugin);
  }
  if (opts.registerV2DefaultPack === true) {
    activePreset.registerPackPlugins(registerPlugin);
    for (const view of activePreset.createCustomViews?.() ?? []) {
      registerCustomView(view);
    }
  }

  const syncAssistantFloor = async (
    messageIndex: number,
    syncOptions: { readonly debounced?: boolean; readonly overrideHint?: string } = {}
  ): Promise<HostStSyncOutcome | null> => {
    if (disposed) return null;

    const freshCtx = getFreshContext();
    const rawChat = Array.isArray(freshCtx.chat) ? freshCtx.chat : [];
    const rawMsg = rawChat[messageIndex];
    if (!rawMsg || rawMsg.is_user || rawMsg.is_system) {
      return null;
    }

    const hydrated = hydrateFromFreshChat();
    const floorIdx = floors.findIndex(f => floorToMsgIdx.get(f.turnUid) === messageIndex);
    if (floorIdx < 0) return null;

    const targetFloor = floors[floorIdx];
    if (!targetFloor || targetFloor.role !== "assistant") return null;

    const swipeUid = targetFloor.activeSwipeUid ?? `${targetFloor.turnUid}_s0`;
    const ancestor = findAncestorCommittedFloor(floors, "regenerate", floorIdx);
    const ancestorSummary = formatEnvelopeSummary(ancestor.ancestorState);

    floors[floorIdx] = applySwipeStateUpdate(targetFloor, swipeUid, "syncing_state", null);
    syncStatus = "syncing_state";
    rebuildShellMessagesFromFloors();
    refreshShellAndStage();

    const token = tokens.issueToken({
      floorTurnUid: targetFloor.turnUid,
      swipeUid
    });

    const extractableIds = new Set(kernel.getSubApiExtractablePluginIds());
    const activeTargets = [...pluginTargets.values()].filter(t => extractableIds.has(t.id));

    const currentSettings = getSettings();
    const trimmedHint = syncOptions.overrideHint?.trim() ?? "";
    const execInput = {
      ancestorSummary,
      latestStory: targetFloor.content,
      plugins: activeTargets,
      token,
      promptPacks: activeSubApiPacks,
      dslRoutes: activeDslRoutes,
      promptOverrides: currentSettings.subApiPromptOverrides,
      customPrompts: currentSettings.subApiCustomPrompts,
      ...(currentSettings.subApiExtraNote.trim().length > 0
        ? { extraNote: currentSettings.subApiExtraNote.trim() }
        : {}),
      ...(trimmedHint.length > 0 ? { overrideHint: trimmedHint } : {})
    };

    const subApiResult = syncOptions.debounced
      ? await orchestrator.scheduleDebounced(execInput)
      : await orchestrator.executeNow(execInput);

    if (disposed || !tokens.validate(token).valid) {
      return {
        turnUid: targetFloor.turnUid,
        swipeUid,
        status: "stale",
        summary: getActiveSummary(),
        cues: lastCues,
        budgetWarning: lastBudgetWarning,
        subApiResult
      };
    }

    if (!subApiResult.ok) {
      const nextStatus: FloorStatus = subApiResult.floorStatusSuggestion;
      const latestFloor = floors[floorIdx];
      if (latestFloor) {
        floors[floorIdx] = applySwipeStateUpdate(latestFloor, swipeUid, nextStatus, null);
      }
      syncStatus = nextStatus;
      rebuildShellMessagesFromFloors();
      refreshShellAndStage();
      return {
        turnUid: targetFloor.turnUid,
        swipeUid,
        status: nextStatus,
        summary: getActiveSummary(),
        cues: lastCues,
        budgetWarning: lastBudgetWarning,
        subApiResult
      };
    }

    const commitRes = kernel.commitTurn({
      turnUid: targetFloor.turnUid,
      swipeUid,
      content: targetFloor.content,
      updatedAtMs: scheduler.now(),
      ancestorState: ancestor.ancestorState,
      rawDeltas: subApiResult.deltas,
      token
    });

    if (commitRes.status !== "committed" || !commitRes.envelope) {
      const failStatus: FloorStatus =
        commitRes.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed";
      const latestFloor = floors[floorIdx];
      if (latestFloor) {
        floors[floorIdx] = applySwipeStateUpdate(latestFloor, swipeUid, failStatus, null);
      }
      syncStatus = failStatus;
      rebuildShellMessagesFromFloors();
      refreshShellAndStage();
      return {
        turnUid: targetFloor.turnUid,
        swipeUid,
        status: failStatus,
        summary: getActiveSummary(),
        cues: lastCues,
        budgetWarning: lastBudgetWarning,
        subApiResult
      };
    }

    const updatedFloor = applySwipeStateUpdate(
      floors[floorIdx] ?? targetFloor,
      swipeUid,
      "committed",
      commitRes.envelope
    );
    floors[floorIdx] = updatedFloor;
    lastCues = commitRes.stageCues;
    lastBudgetWarning = commitRes.budgetWarning;
    syncStatus = "committed";

    // Persist to ST message.extra + swipe_info[i].extra mirror and invoke saveChat()
    const freshAfter = getFreshContext();
    const freshMsg = Array.isArray(freshAfter.chat) ? freshAfter.chat[messageIndex] : undefined;
    if (freshMsg) {
      const persisted = persistFloorToStMessage(freshMsg, updatedFloor, codec);
      if (persisted.ok) {
        await saveStChat();
      }
    }

    // Write lightweight IndexedDB WAL entry anchored on native send_date + content fingerprint
    const walEntry = createWalEntry(
      hydrated.chatId,
      updatedFloor.sendDate ?? new Date(scheduler.now()).toISOString(),
      updatedFloor.content,
      commitRes.envelope,
      scheduler.now()
    );
    await walStore.append(walEntry);
    walNotice = `WAL 已写入 (${walStore.getBackend()})`;
    syncAtlasWorldbookIfAvailable(hydrated.chatId, commitRes.envelope);

    rebuildShellMessagesFromFloors();
    refreshShellAndStage();

    return {
      turnUid: targetFloor.turnUid,
      swipeUid,
      status: "committed",
      summary: getActiveSummary(),
      cues: commitRes.stageCues,
      budgetWarning: commitRes.budgetWarning,
      subApiResult
    };
  };

  const recompileCurrentFloor = async (
    overrideHint?: string
  ): Promise<HostStSyncOutcome | null> => {
    hydrateFromFreshChat();
    const latestAssistant = [...floors].reverse().find(f => f.role === "assistant");
    if (!latestAssistant) return null;
    const msgIdx = floorToMsgIdx.get(latestAssistant.turnUid);
    if (msgIdx === undefined) return null;
    return syncAssistantFloor(msgIdx, {
      debounced: false,
      ...(overrideHint ? { overrideHint } : {})
    });
  };

  const retryFailedFloor = async (turnUid: string): Promise<HostStSyncOutcome | null> => {
    const msgIdx = floorToMsgIdx.get(turnUid);
    if (msgIdx === undefined) return null;
    return syncAssistantFloor(msgIdx, { debounced: false });
  };

  const recoverChatWal = async (
    chatId: string,
    hostMessages: readonly HostMessageSnapshot[]
  ): Promise<WalRecoveryPlan> => {
    const plan = await walStore.recoverForChat(chatId, hostMessages);
    if (plan.recoveries.length > 0) {
      const freshCtx = getFreshContext();
      const rawChat = Array.isArray(freshCtx.chat) ? freshCtx.chat : [];
      let patchedAny = false;
      for (const rec of plan.recoveries) {
        const msg = rawChat[rec.messageIndex];
        if (!msg) continue;
        const recoveredFloor: FloorRecord = {
          turnUid: rec.entry.envelope.meta.turnUid,
          role: "assistant",
          status: "committed",
          content: typeof msg.mes === "string" ? msg.mes : "",
          state: rec.entry.envelope,
          activeSwipeUid: rec.entry.envelope.meta.swipeUid,
          sendDate: rec.entry.sendDate
        };
        const persisted = persistFloorToStMessage(msg, recoveredFloor, codec);
        if (persisted.ok) {
          patchedAny = true;
        }
      }
      if (patchedAny) {
        await saveStChat();
        hydrateFromFreshChat();
      }
      walNotice = `WAL 已补写恢复 ${plan.recoveries.length} 条状态`;
      refreshShellAndStage();
    }
    return plan;
  };

  const onGenerationStarted = (...args: unknown[]): void => {
    const rawType = typeof args[0] === "string" ? args[0] : "normal";
    const dryRun = Boolean(args[2]);
    const mode = normalizeGenerateMode(rawType);
    const event: BeforeGenerateEvent = {
      mode,
      dryRun,
      rawType,
      quietReentrancyDepth
    };
    const skippedByGuard = shouldSkipBeforeGenerate(event);
    recordedGenerations.push({
      timestampMs: Date.now(),
      rawType,
      dryRun,
      quietReentrancyDepth,
      skippedByGuard,
      argTypes: args.map(a => (a === null ? "null" : typeof a))
    });
    if (skippedByGuard) {
      return;
    }

    // 5-mode ancestor lookup & ContextAssembler 3-layer extension prompt injection (clears to "" on zero-state)
    const assembled = assemblePromptContext(mode);
    if (!assembled || assembled.combinedPrompt.trim().length === 0) {
      setPromptContext("");
    } else {
      setPromptContext(assembled.combinedPrompt);
    }

    if (mode !== "impersonate") {
      syncStatus = "streaming";
      refreshShellAndStage();
    }
  };

  const onMessageReceived = (...args: unknown[]): void => {
    const freshCtx = getFreshContext();
    const rawChat = Array.isArray(freshCtx.chat) ? freshCtx.chat : [];
    const msgIdx = parseNumericMessageIndex(args[0]) ?? rawChat.length - 1;
    if (msgIdx < 0 || msgIdx >= rawChat.length) return;
    void syncAssistantFloor(msgIdx, { debounced: false });
  };

  const onMessageSwiped = (...args: unknown[]): void => {
    const freshCtx = getFreshContext();
    const rawChat = Array.isArray(freshCtx.chat) ? freshCtx.chat : [];
    const msgIdx = parseNumericMessageIndex(args[0]) ?? rawChat.length - 1;
    if (msgIdx < 0 || msgIdx >= rawChat.length) return;

    hydrateFromFreshChat();
    const floor = floors.find(f => floorToMsgIdx.get(f.turnUid) === msgIdx);
    if (!floor || floor.role !== "assistant") return;

    if (floor.status === "committed" && floor.state) {
      syncStatus = "committed";
      rebuildShellMessagesFromFloors();
      refreshShellAndStage();
      return;
    }

    void syncAssistantFloor(msgIdx, { debounced: true });
  };

  const onMessageDeleted = (...args: unknown[]): void => {
    const deletedIdx = parseNumericMessageIndex(args[0]);
    if (deletedIdx !== null && deletedIdx < floors.length) {
      const target = floors[deletedIdx];
      if (target) {
        const res = deleteFloorAndMarkDownstreamStale(floors, target.turnUid, scheduler.now());
        floors = [...res.floors];
      }
    }
    hydrateFromFreshChat();
    refreshShellAndStage();
  };

  const onMessageEdited = (...args: unknown[]): void => {
    const editedIdx = parseNumericMessageIndex(args[0]);
    const freshCtx = getFreshContext();
    const rawChat = Array.isArray(freshCtx.chat) ? freshCtx.chat : [];
    if (editedIdx !== null && editedIdx < floors.length && rawChat[editedIdx]) {
      const target = floors[editedIdx];
      const nextText = typeof rawChat[editedIdx]?.mes === "string" ? rawChat[editedIdx].mes : "";
      if (target) {
        const res = editFloorContent(floors, target.turnUid, nextText, scheduler.now());
        floors = [...res.floors];
        syncStatus = "stale";
        rebuildShellMessagesFromFloors();
        refreshShellAndStage();
        return;
      }
    }
    hydrateFromFreshChat();
    refreshShellAndStage();
  };

  const createDynamicRealm = (name: string, rulesPrompt?: string): RealmStateSlot => {
    const trimmed = name.trim() || `动态副本-${kernel.getRealmManager().listRealms().length + 1}`;
    const realmId = createDeterministicUid(
      "realm",
      `${trimmed}|${scheduler.now()}|${kernel.getRealmManager().listRealms().length}`
    );
    const slot: RealmStateSlot = {
      realmId,
      name: trimmed,
      kind: "realm",
      createdAtMs: scheduler.now(),
      ...(rulesPrompt !== undefined ? { rulesPrompt } : {})
    };
    const entered = kernel.enterRealm(slot);
    refreshShellAndStage();
    return entered;
  };

  const onChatChanged = (): void => {
    setPromptContext("");
    tokens.advanceChatEpoch("chat_changed");
    orchestrator.cancelPending();
    kernel.getStagedDraftManager().discard();
    kernel.exitRealm();

    const freshCtx = getFreshContext();
    activeWorld = extractWorldDomainFromStContext(freshCtx);
    stageRendererRegistry.resetActive();
    lastCues = [];
    lastBudgetWarning = false;
    syncStatus = "idle";

    const { chatId, hostSnapshots } = hydrateFromFreshChat();
    seedInitVarIfNeeded();
    walNotice = `切聊已清空注入 (${walStore.getBackend()})`;
    refreshShellAndStage();

    if (hostSnapshots.length > 0) {
      void recoverChatWal(chatId, hostSnapshots);
    }
  };

  const loadHd2dStage = (): Promise<string> => {
    if (hd2dLoadPromise) return hd2dLoadPromise;
    hd2dStageStatus = "loading";
    visualNotice = "正在按需加载 HD-2D 像素剧场…";
    refreshShellAndStage();

    hd2dLoadPromise = (async () => {
      try {
        const mod = await import("@mvu/stage-hd2d");
        const stageRenderer = mod.createHd2dStageRenderer(
          sharedWorldAdapters ? { worldAdapters: sharedWorldAdapters } : {}
        );
        sharedWorldAdapters = stageRenderer.suite.worldAdapters;
        activeStageEnqueueFromText = text => stageRenderer.enqueueFromText(text);
        lastIngestedStoryFingerprint = "";
        const stageView = mod.createHd2dStageCustomView({
          controller: stageRenderer
        });
        stageRendererRegistry.register(stageRenderer);
        stageRendererRegistry.setActive(stageRenderer.id);
        hd2dStageStatus = "ready";
        visualNotice = "HD-2D 像素剧场已按需就绪";
        registerCustomView(stageView);
        return stageRenderer.id;
      } catch (err) {
        hd2dLoadPromise = null;
        hd2dStageStatus = "error";
        visualNotice = `HD-2D 剧场加载失败：${err instanceof Error ? err.message : String(err)}`;
        refreshShellAndStage();
        throw err;
      }
    })();
    return hd2dLoadPromise;
  };

  const loadStudioPaint = (): Promise<string> => {
    if (studioLoadPromise) return studioLoadPromise;
    studioPaintStatus = "loading";
    visualNotice = "正在按需加载 1D 像素工坊…";
    refreshShellAndStage();

    studioLoadPromise = (async () => {
      try {
        const mod = await import("@mvu/studio-paint");
        const painterFetcher = createStPainterFetcher({
          getFreshContext,
          getSettings,
          runWithQuietReentrancyGuard
        });
        const studioView = mod.createStudioPaintCustomView({
          ...(sharedWorldAdapters ? { worldAdapters: sharedWorldAdapters } : {}),
          painterFetcher
        });
        studioPaintStatus = "ready";
        visualNotice = "1D 像素工坊已就绪（请切至「视图」标签页打开）";
        registerCustomView(studioView);
        return studioView.id;
      } catch (err) {
        studioLoadPromise = null;
        studioPaintStatus = "error";
        visualNotice = `1D 像素工坊加载失败：${err instanceof Error ? err.message : String(err)}`;
        refreshShellAndStage();
        throw err;
      }
    })();
    return studioLoadPromise;
  };

  const initialSettings = getSettings();
  const initialCharKey = resolveActiveCharacterKey(initialCtx);
  const initialExpanded = initialSettings.expandedByCharacter[initialCharKey] ?? false;

  if (opts.mountTarget) {
    shell = mountMvuShadowShell(opts.mountTarget, {
      hostLabel: "SillyTavern · MVU Core Studio (V2)",
      initialExpanded,
      messages: shellMessages,
      stageSummary: getActiveSummary(),
      stageCues: lastCues,
      pluginSummaries: getPluginSummariesMap(),
      circuitStates: getCircuitStateList(),
      diagnostics: diagnostics.list(),
      syncStatus,
      walNotice,
      theme: initialSettings.theme,
      onThemeChange: theme => {
        updateSettings({ theme });
        refreshShellAndStage();
      },
      subApiProfiles: listStConnectionProfiles(initialCtx),
      subApiProfileId: initialSettings.subApiProfileId,
      onSelectSubApiProfile: profileId => {
        updateSettings({ subApiProfileId: profileId.trim() });
        refreshShellAndStage();
      },
      paintApiProfileId: initialSettings.paintApiProfileId,
      onSelectPaintApiProfile: profileId => {
        updateSettings({ paintApiProfileId: profileId.trim() });
        refreshShellAndStage();
      },
      includePluginGmPrompts: initialSettings.includePluginGmPrompts,
      onToggleIncludePluginGmPrompts: enabled => {
        updateSettings({ includePluginGmPrompts: enabled });
        refreshShellAndStage();
      },
      subApiPromptPacks: activeSubApiPacks,
      subApiPromptOverrides: initialSettings.subApiPromptOverrides,
      onUpdatePromptOverride: (sectionId, override) => {
        const cur = getSettings();
        updateSettings({
          subApiPromptOverrides: {
            ...cur.subApiPromptOverrides,
            [sectionId]: override
          }
        });
        refreshShellAndStage();
      },
      onResetPromptOverride: sectionId => {
        const cur = getSettings();
        const nextOverrides = { ...cur.subApiPromptOverrides };
        delete nextOverrides[sectionId];
        updateSettings({ subApiPromptOverrides: nextOverrides });
        refreshShellAndStage();
      },
      subApiCustomPrompts: initialSettings.subApiCustomPrompts,
      onChangeSubApiCustomPrompts: entries => {
        updateSettings({ subApiCustomPrompts: entries });
        refreshShellAndStage();
      },
      subApiExtraNote: initialSettings.subApiExtraNote,
      onChangeSubApiExtraNote: note => {
        updateSettings({ subApiExtraNote: note });
        refreshShellAndStage();
      },
      onRecompileCurrentFloor: hint => {
        void recompileCurrentFloor(hint);
      },
      hd2dStageStatus,
      studioPaintStatus,
      visualNotice,
      onLoadHd2dStage: () => {
        void loadHd2dStage();
      },
      onLoadStudioPaint: () => {
        void loadStudioPaint();
      },
      enableStructuredCards: true,
      declarativePanels: buildDeclarativePanels(),
      customViews: customViewRegistry.listAll(),
      createCustomViewBridge: createShellCustomViewBridge,
      modules: getModuleToggleItems(),
      realms: kernel.getRealmManager().listRealms(),
      activeRealmId: kernel.getActiveRealm()?.realmId ?? null,
      stagedDraft: kernel.getStagedDraftManager().getDraft(),
      onSend: text => {
        const freshCtx = getFreshContext();
        const textarea =
          typeof document !== "undefined"
            ? document.getElementById("send_textarea")
            : null;
        if (textarea instanceof HTMLTextAreaElement) {
          textarea.value = text;
          textarea.dispatchEvent(new Event("input", { bubbles: true }));
        }
        const sendBtn =
          typeof document !== "undefined" ? document.getElementById("send_but") : null;
        if (sendBtn instanceof HTMLElement) {
          sendBtn.click();
        } else if (typeof freshCtx.generate === "function") {
          void freshCtx.generate("normal");
        }
      },
      onSwipe: () => {
        const freshCtx = getFreshContext();
        if (typeof freshCtx.swipe?.right === "function") {
          freshCtx.swipe.right();
        } else if (typeof freshCtx.generate === "function") {
          void freshCtx.generate("swipe");
        }
      },
      onRetryFailed: turnUid => {
        if (turnUid) {
          void retryFailedFloor(turnUid);
          return;
        }
        const failed = [...floors]
          .reverse()
          .find(f => f.role === "assistant" && (f.status === "sync_failed" || f.status === "stale"));
        if (failed) {
          void retryFailedFloor(failed.turnUid);
        }
      },
      onResetCircuit: pluginId => {
        kernel.resetPluginCircuit(pluginId);
        refreshShellAndStage();
      },
      onClearDiagnostics: () => {
        diagnostics.clear();
        refreshShellAndStage();
      },
      onDispatchAction: (pluginId, actionType, params) => {
        dispatchAction(pluginId, actionType, params);
      },
      onToggleModule: (pluginId, enabled) => {
        kernel.setModuleEnabled(pluginId, enabled);
        refreshShellAndStage();
      },
      onSwitchRealm: realmId => {
        const target = kernel.getRealmManager().listRealms().find(r => r.realmId === realmId);
        if (target) {
          kernel.enterRealm(target);
        } else {
          kernel.exitRealm();
        }
        refreshShellAndStage();
      },
      onCreateRealm: name => {
        createDynamicRealm(name);
      },
      onDiscardStagedDraft: () => {
        kernel.getStagedDraftManager().discard();
        refreshShellAndStage();
      },
      onExpandChange: expanded => {
        const fresh = getFreshContext();
        const key = resolveActiveCharacterKey(fresh);
        const cur = getSettings();
        updateSettings({
          expandedByCharacter: {
            ...cur.expandedByCharacter,
            [key]: expanded
          }
        });
      }
    });
  }

  const eventTypes = resolveEventTypes(initialCtx);
  const genStartedEvent = eventTypes.GENERATION_STARTED ?? "generation_started";
  const messageReceivedEvent = eventTypes.MESSAGE_RECEIVED ?? "message_received";
  const messageSwipedEvent = eventTypes.MESSAGE_SWIPED ?? "message_swiped";
  const messageDeletedEvent = eventTypes.MESSAGE_DELETED ?? "message_deleted";
  const messageEditedEvent = eventTypes.MESSAGE_EDITED ?? "message_edited";
  const chatChangedEvent = eventTypes.CHAT_CHANGED ?? "chat_id_changed";

  const boundEventSource = initialCtx.eventSource;
  if (boundEventSource) {
    boundEventSource.on(genStartedEvent, onGenerationStarted);
    boundEventSource.on(messageReceivedEvent, onMessageReceived);
    boundEventSource.on(messageSwipedEvent, onMessageSwiped);
    boundEventSource.on(messageDeletedEvent, onMessageDeleted);
    boundEventSource.on(messageEditedEvent, onMessageEdited);
    boundEventSource.on(chatChangedEvent, onChatChanged);
  }

  // Hydrate initial chat state if already loaded
  const initialHydration = hydrateFromFreshChat();
  seedInitVarIfNeeded();
  refreshShellAndStage();
  if (initialHydration.hostSnapshots.length > 0) {
    void recoverChatWal(initialHydration.chatId, initialHydration.hostSnapshots);
  }

  const loadWorldDomain = (rawCard?: unknown, rawWorldbook?: unknown): WorldDomainSnapshot => {
    activeWorld = extractWorldDomainFromStContext(getFreshContext(), rawCard, rawWorldbook);
    refreshShellAndStage();
    return activeWorld;
  };

  const dispose = (): void => {
    if (disposed) return;
    disposed = true;
    setPromptContext("");
    tokens.dispose();
    orchestrator.dispose();
    kernel.dispose();
    if (boundEventSource) {
      const detach = (event: string, listener: (...args: unknown[]) => void) => {
        if (typeof boundEventSource.removeListener === "function") {
          boundEventSource.removeListener(event, listener);
        } else if (typeof boundEventSource.off === "function") {
          boundEventSource.off(event, listener);
        }
      };
      detach(genStartedEvent, onGenerationStarted);
      detach(messageReceivedEvent, onMessageReceived);
      detach(messageSwipedEvent, onMessageSwiped);
      detach(messageDeletedEvent, onMessageDeleted);
      detach(messageEditedEvent, onMessageEdited);
      detach(chatChangedEvent, onChatChanged);
    }
    stageRendererRegistry.disposeAll();
    activeStageEnqueueFromText = null;
    lastIngestedStoryFingerprint = "";
    floorRenderer.dispose();
    walStore.dispose();
    shell?.dispose();
  };

  return {
    promptKey,
    walStore,
    stageRendererRegistry,
    customViewRegistry,
    registerPlugin,
    unregisterPlugin,
    getRegisteredPluginIds: () => [...pluginTargets.keys()],
    registerCustomView,
    registerStageRenderer: renderer => stageRendererRegistry.register(renderer),
    setActiveStageRenderer: id => stageRendererRegistry.setActive(id),
    mountLazyStagePack: async loader => {
      const pack = await loader();
      stageRendererRegistry.register(pack.stageRenderer);
      stageRendererRegistry.setActive(pack.stageRenderer.id);
      if (pack.stageView) {
        registerCustomView(pack.stageView);
      } else {
        refreshShellAndStage();
      }
      return pack.stageRenderer.id;
    },
    mountLazyCustomView: async loader => {
      const view = await loader();
      registerCustomView(view);
      return view.id;
    },
    loadHd2dStage,
    loadStudioPaint,
    setModuleEnabled: (pluginId, enabled) => {
      const res = kernel.setModuleEnabled(pluginId, enabled);
      if (res.ok) refreshShellAndStage();
      return res;
    },
    getModuleToggleItems,
    enterRealm: realm => {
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
    getFloors: () => [...floors],
    getActiveSummary,
    getCircuitStates: getCircuitStateList,
    getDiagnostics: () => diagnostics.list(),
    clearDiagnostics: () => {
      diagnostics.clear();
      refreshShellAndStage();
    },
    getSettings,
    updateSettings,
    getWorldDomain: () => activeWorld,
    loadWorldDomain,
    getRecordedGenerations: () => [...recordedGenerations],
    setPromptContext,
    runWithQuietReentrancyGuard,
    syncAssistantFloor,
    recompileCurrentFloor,
    retryFailedFloor,
    recoverChatWal,
    dispose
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
  activeRuntime = createHostStRuntime(
    () => window.SillyTavern?.getContext?.() ?? {},
    { mountTarget: document.body, registerV2DefaultPack: true }
  );
  return activeRuntime;
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  const start = () => {
    bootHostSt();
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
}
