import { importCharacterCardJson, importWorldbookJson } from "@mvu/importer-st";
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import type { Root } from "react-dom/client";
import type {
  AbortControllerLike,
  CustomViewRenderer,
  FloorStatus,
  HostAdapter,
  HostMessageSnapshot,
  SchedulerLike,
  StageCue,
  SubApiRequest,
  SubApiResponse,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import { EXTENSION_SETTINGS_KEY, createLogicalAbortController } from "@mvu/protocol";
import { buildIsolatedWorldDomain, createWalEntry, isPlainObject } from "@mvu/kernel";
import { createCoreStatsRefPlugin } from "@mvu/plugin-core-stats-ref";
import { createMvuBasePlugin } from "@mvu/plugin-mvu-base";
import { createD20CombatPlugin } from "@mvu/plugin-d20-combat";
import { createItemsEconomyPlugin } from "@mvu/plugin-items-economy";
import { createAtlasPlugin } from "@mvu/plugin-atlas";
import { createMemoryCodexPlugin } from "@mvu/plugin-memory-codex";
import { createAtlasCanvasViewRenderer } from "@mvu/view-atlas";
import {
  NEUTRAL_CARD_STAGE_RENDERER_ID,
  createBrowserColdBlobStore,
  createBrowserWalStore,
  createCustomViewBridge,
  createCustomViewRegistry,
  createNeutralCardStageRenderer,
  createStageRendererRegistry,
  exportPortableSave,
  importPortableSave,
  mountMvuShadowShell,
} from "@mvu/ui";
import type { ShellMessage } from "@mvu/ui";
import {
  createMemoryLlmSessionStore,
  createOpenAiCompatiblePrimaryTransport,
  createOpenAiCompatibleSubApiTransport,
  validateLlmEndpointUrl,
} from "./llmTransport.js";
import type {
  FetchLike,
  MemoryLlmSessionStore,
  OpenAiChatMessage,
  OpenAiEndpointConfig,
  PrimaryLlmRequest,
  PrimaryLlmResponse,
  StandaloneLlmMode,
  StandaloneLlmPublicConfig,
  StandaloneLlmSessionUpdate,
  ValidateLlmUrlResult,
} from "./llmTransport.js";
import {
  STAGED_DRAFT_STORAGE_PREFIX,
  createStagedDraftPersistenceStore,
} from "./stagedDraftStorage.js";
import type { StagedDraftPersistenceStore } from "./stagedDraftStorage.js";
import { createMockScenarioController, createScriptedMockResponder } from "./scenario.js";
import type {
  MockScenarioController,
  MockScenarioControllerOptions,
  MockTurnOutcome,
  PrimaryTurnOutcome,
} from "./scenario.js";
import { runPluginConformanceSuite } from "./pluginConformance.js";
import type {
  PluginConformanceCheckItem,
  PluginConformanceOptions,
  PluginConformanceReport,
} from "./pluginConformance.js";
import {
  BUILTIN_SAMPLE_CARD_JSON,
  BUILTIN_SAMPLE_WORLDBOOK_JSON,
  CUE_TIMELINE_STAGE_RENDERER_ID,
  QUEST_LOG_DEMO_PLUGIN_ID,
  createCueTimelineStageRenderer,
  createQuestLogDemoPlugin,
} from "./mockTestPlugins.js";
import type { CueTimelineEntry, QuestLogDemoDelta, QuestLogDemoState } from "./mockTestPlugins.js";
import { SimulatedTavernApp } from "./SimulatedTavernApp.js";
import type {
  MockChaosMode,
  SimulatedChatMeta,
  SimulatedTavernActions,
  SimulatedTavernViewState,
} from "./SimulatedTavernApp.js";

export type {
  FetchLike,
  MemoryLlmSessionStore,
  OpenAiChatMessage,
  OpenAiEndpointConfig,
  PrimaryLlmRequest,
  PrimaryLlmResponse,
  StandaloneLlmMode,
  StandaloneLlmPublicConfig,
  StandaloneLlmSessionUpdate,
  ValidateLlmUrlResult,
};
export {
  validateLlmEndpointUrl,
  createOpenAiCompatiblePrimaryTransport,
  createOpenAiCompatibleSubApiTransport,
  createMemoryLlmSessionStore,
};
export type { StagedDraftPersistenceStore };
export { STAGED_DRAFT_STORAGE_PREFIX, createStagedDraftPersistenceStore };
export type {
  MockTurnOutcome,
  PrimaryTurnOutcome,
  MockScenarioControllerOptions,
  MockScenarioController,
};
export {
  createScriptedMockResponder,
  createMockScenarioController,
} from "./scenario.js";
export type {
  PluginConformanceCheckItem,
  PluginConformanceOptions,
  PluginConformanceReport,
} from "./pluginConformance.js";
export { runPluginConformanceSuite } from "./pluginConformance.js";
export type {
  CueTimelineEntry,
  QuestLogDemoDelta,
  QuestLogDemoState,
} from "./mockTestPlugins.js";
export {
  BUILTIN_SAMPLE_CARD_JSON,
  BUILTIN_SAMPLE_WORLDBOOK_JSON,
  CUE_TIMELINE_STAGE_RENDERER_ID,
  QUEST_LOG_DEMO_PLUGIN_ID,
  createCueTimelineStageRenderer,
  createQuestLogDemoPlugin,
} from "./mockTestPlugins.js";
export type {
  MockChaosMode,
  SimulatedChatMeta,
  SimulatedTavernActions,
  SimulatedTavernViewState,
} from "./SimulatedTavernApp.js";
export type {
  LazyVisualPackStatus,
  LoadedHd2dStagePack,
  LoadedStudioPaintPack,
  VisualLazyManager,
  VisualLazyState,
} from "./visualLazyLoader.js";
export {
  createVisualLazyManager,
  loadHd2dStagePack,
  loadStudioPaintPack,
} from "./visualLazyLoader.js";
import { createVisualLazyManager } from "./visualLazyLoader.js";

export interface MockHostState {
  readonly promptContexts: ReadonlyMap<string, string>;
  readonly saveCount: number;
}

export interface CreateMockHostAdapterOptions {
  readonly responder?: (req: SubApiRequest) => Promise<SubApiResponse>;
  readonly scheduler?: SchedulerLike;
}

export function createMockHostAdapter(
  options: CreateMockHostAdapterOptions = {},
): HostAdapter & { getSnapshot(): MockHostState } {
  const promptContexts = new Map<string, string>();
  let saveCount = 0;

  const scheduler: SchedulerLike = options.scheduler ?? {
    now: () => Date.now(),
    setTimeout: (cb, ms) => globalThis.setTimeout(cb, ms),
    clearTimeout: (handle) => {
      if (typeof handle === "number") {
        globalThis.clearTimeout(handle);
      }
    },
  };

  const responder = options.responder ?? createScriptedMockResponder();

  return {
    hostId: "host-mock",
    scheduler,
    setPromptContext(key: string, value: string): void {
      if (value === "") {
        promptContexts.delete(key);
      } else {
        promptContexts.set(key, value);
      }
    },
    async requestSubApi(req: SubApiRequest): Promise<SubApiResponse> {
      return responder(req);
    },
    async saveChat(): Promise<void> {
      saveCount++;
    },
    createAbortController(): AbortControllerLike {
      return createLogicalAbortController();
    },
    dispose(): void {
      promptContexts.clear();
    },
    getSnapshot(): MockHostState {
      return {
        promptContexts: new Map(promptContexts),
        saveCount,
      };
    },
  };
}

interface SimulatedChatSession {
  readonly id: string;
  readonly title: string;
  readonly adapter: HostAdapter & { getSnapshot(): MockHostState };
  readonly scenario: MockScenarioController;
  uiMessages: ShellMessage[];
  lastCues: readonly StageCue[];
  syncStatus: FloorStatus;
}

export function bootHostMock(): (() => void) | null {
  if (typeof document === "undefined" || !document.body) {
    return null;
  }

  let chaosMode: MockChaosMode = "normal";
  let questFaultEnabled = false;
  const enabledPlugins = {
    coreStats: true,
    questLog: true,
  };
  let activeWorld: WorldDomainSnapshot = buildIsolatedWorldDomain({});
  let importNotice: string | null = null;
  let conformanceReports: readonly PluginConformanceReport[] = [];
  let cueTimeline: readonly CueTimelineEntry[] = [];
  let activeStageId: string = NEUTRAL_CARD_STAGE_RENDERER_ID;

  const llmSessionStore = createMemoryLlmSessionStore();
  const openAiPrimaryTransport = createOpenAiCompatiblePrimaryTransport(() =>
    llmSessionStore.getPrimaryEndpoint(),
  );
  const openAiSubApiTransport = createOpenAiCompatibleSubApiTransport(() =>
    llmSessionStore.getSubApiEndpoint(),
  );
  const coldBlobStore = createBrowserColdBlobStore();
  const stagedDraftStore = createStagedDraftPersistenceStore();
  const customViewRegistry = createCustomViewRegistry();
  customViewRegistry.register(createAtlasCanvasViewRenderer());

  let portableSaveNotice: string | null = `ColdBlob 就绪 (${coldBlobStore.getBackend()})`;
  let exportedSaveJson = "";

  const baseResponder = createScriptedMockResponder();
  const chaosResponder = async (req: SubApiRequest): Promise<SubApiResponse> => {
    if (llmSessionStore.getPublicConfig().mode === "openai_compatible") {
      return openAiSubApiTransport(req);
    }
    if (chaosMode === "slow_500ms") {
      await new Promise<void>((resolve) => {
        globalThis.setTimeout(resolve, 500);
      });
    }
    if (req.signal.aborted) {
      throw new Error("Mock sub-API request aborted");
    }
    if (chaosMode === "break_json") {
      return {
        rawText: "<think>chaos broken json</think> {{{ invalid",
        channel: "mock",
      };
    }
    if (chaosMode === "think_noise") {
      return {
        rawText:
          "<THINK>chaos think noise {ignored}</think>" +
          JSON.stringify({
            deltas: {
              "core-stats-ref": { hpDelta: -15, goldDelta: 10 },
              [QUEST_LOG_DEMO_PLUGIN_ID]: { progressDelta: 25, eventNote: "遗迹线索 +25%" },
            },
          }) +
          "<think>unclosed tail",
        channel: "mock",
      };
    }
    const baseRes = await baseResponder(req);
    try {
      const parsed: unknown = JSON.parse(baseRes.rawText);
      if (isPlainObject(parsed) && isPlainObject(parsed.deltas)) {
        const nextDeltas: Record<string, unknown> = { ...parsed.deltas };
        if (enabledPlugins.questLog && !(QUEST_LOG_DEMO_PLUGIN_ID in nextDeltas)) {
          nextDeltas[QUEST_LOG_DEMO_PLUGIN_ID] = {
            progressDelta: 20,
            eventNote: "剧情推进",
          };
        }
        return { rawText: JSON.stringify({ deltas: nextDeltas }), channel: baseRes.channel };
      }
    } catch {
      // Keep non-JSON raw replies (e.g. [break_json] / [think_noise] keywords) untouched
    }
    return baseRes;
  };

  const walStore = createBrowserWalStore();
  let walNotice: string | null = `WAL 就绪 (${walStore.getBackend()})`;

  const coreStatsPlugin = createCoreStatsRefPlugin();
  const questDemoPlugin = createQuestLogDemoPlugin({
    shouldThrow: () => questFaultEnabled,
  });
  const mvuBasePlugin = createMvuBasePlugin();
  const d20CombatPlugin = createD20CombatPlugin();
  const itemsEconomyPlugin = createItemsEconomyPlugin();
  const atlasPlugin = createAtlasPlugin();
  const memoryCodexPlugin = createMemoryCodexPlugin();

  const stageRegistry = createStageRendererRegistry(createNeutralCardStageRenderer());
  const cueTimelineRenderer = createCueTimelineStageRenderer((entries) => {
    cueTimeline = entries;
  });
  stageRegistry.register(cueTimelineRenderer);
  const visualLazy = createVisualLazyManager(() => syncAllViews());

  const sessions = new Map<string, SimulatedChatSession>();
  let chatCounter = 0;

  const createSession = (title: string): SimulatedChatSession => {
    chatCounter++;
    const id = `mock-chat-${chatCounter}`;
    const adapter = createMockHostAdapter({ responder: chaosResponder });
    const scenario = createMockScenarioController({
      host: adapter,
      world: activeWorld,
      stageRendererRegistry: stageRegistry,
    });
    if (enabledPlugins.coreStats) scenario.registerPlugin(coreStatsPlugin);
    if (enabledPlugins.questLog) scenario.registerPlugin(questDemoPlugin);
    scenario.registerPlugin(mvuBasePlugin);
    scenario.registerPlugin(d20CombatPlugin);
    scenario.registerPlugin(itemsEconomyPlugin);
    scenario.registerPlugin(atlasPlugin);
    scenario.registerPlugin(memoryCodexPlugin);

    // Attempt StagedDraft refresh recovery for this chatId
    stagedDraftStore.restoreIntoManager(
      id,
      scenario.getKernelEngine().getStagedDraftManager(),
      "turn_0",
      "swipe_turn_0_0",
    );

    const session: SimulatedChatSession = {
      id,
      title,
      adapter,
      scenario,
      uiMessages: [
        {
          id: `${id}-welcome`,
          role: "system",
          text: `**${title}** 已就绪。可直接输入剧情，或点左上角「返回酒馆」体验多聊切换、OpenAI 兼容直连、动态副本、拓扑地图与 .mvusave.json 便携存档。`,
        },
      ],
      lastCues: [],
      syncStatus: "idle",
    };
    sessions.set(id, session);
    return session;
  };

  const initialA = createSession("聊天 A · 晨曦遗迹");
  createSession("聊天 B · 酒馆日常");
  let activeChatId = initialA.id;

  const getActiveSession = (): SimulatedChatSession => {
    const found = sessions.get(activeChatId);
    if (found) return found;
    const first = sessions.values().next().value;
    if (first) {
      activeChatId = first.id;
      return first;
    }
    const created = createSession("聊天 1");
    activeChatId = created.id;
    return created;
  };

  const appHost = document.createElement("div");
  appHost.setAttribute("data-mvu-mock-tavern", "true");
  document.body.appendChild(appHost);
  const appRoot: Root = createRoot(appHost);

  const persistLatestWal = async (session: SimulatedChatSession) => {
    const floors = session.scenario.getFloors();
    const last = floors[floors.length - 1];
    if (last && last.role === "assistant" && last.status === "committed" && last.state) {
      const entry = createWalEntry(
        session.id,
        last.sendDate ?? new Date().toISOString(),
        last.content,
        last.state,
        session.adapter.scheduler.now(),
      );
      await walStore.append(entry);
      walNotice = `WAL 已写入 (${walStore.getBackend()})`;
    }
  };

  const createShellCustomViewBridge = (renderer: CustomViewRenderer) =>
    createCustomViewBridge({
      pluginId: renderer.pluginId,
      slot: renderer.slot,
      getSnapshot: () => {
        const session = getActiveSession();
        const draft = session.scenario.getStagedDraft();
        if (draft) return draft.draftNamespaces;
        return session.scenario.getLatestCommittedEnvelope()?.namespaces ?? {};
      },
      dispatchAction: (pluginId, actionType, params) => {
        const session = getActiveSession();
        const res = session.scenario.dispatchAction(pluginId, actionType, params);
        stagedDraftStore.save(session.id, session.scenario.serializeStagedDraft());
        syncAllViews();
        return res.ok
          ? { ok: true }
          : { ok: false, reason: res.reason ?? res.failureCode ?? "DISPATCH_FAILED" };
      },
    });

  const syncAllViews = () => {
    const session = getActiveSession();
    const summary = session.scenario.getActiveSummary();
    const injectedPrompt =
      session.adapter.getSnapshot().promptContexts.get(EXTENSION_SETTINGS_KEY) ?? "";
    const chats: SimulatedChatMeta[] = [...sessions.values()].map((s) => ({
      id: s.id,
      title: s.title,
      floorCount: s.scenario.getFloors().length,
    }));

    const pluginSummaries = session.scenario.getPluginSummaries();
    const declarativePanels = session.scenario.buildDeclarativePanels();
    const v2Modules = session.scenario.getModuleToggleItems();
    const realms = session.scenario.listRealms();
    const activeRealmId = session.scenario.getActiveRealm()?.realmId ?? null;
    const stagedDraft = session.scenario.getStagedDraft();

    const visualState = visualLazy.getState();
    shell.update({
      messages: [...session.uiMessages],
      stageSummary: summary,
      stageCues: session.lastCues,
      syncStatus: session.syncStatus,
      pluginSummaries,
      diagnostics: session.scenario.getDiagnostics(),
      walNotice,
      hd2dStageStatus: visualState.stageStatus,
      studioPaintStatus: visualState.studioStatus,
      visualNotice: visualState.notice,
      enableStructuredCards: true,
      declarativePanels,
      customViews: customViewRegistry.listAll(),
      createCustomViewBridge: createShellCustomViewBridge,
      modules: v2Modules,
      realms,
      activeRealmId,
      stagedDraft,
    });

    const viewState: SimulatedTavernViewState = {
      activeChatId: session.id,
      chats,
      floors: session.scenario.getFloors(),
      injectedPrompt,
      activeSummary: summary,
      worldDomain: activeWorld,
      chaosMode,
      enabledPlugins: { ...enabledPlugins },
      questPluginFaultEnabled: questFaultEnabled,
      circuitStates: Object.values(session.scenario.getKernelEngine().getCircuitStates()),
      activeStageId,
      cueTimeline,
      lastCues: session.lastCues,
      diagnostics: session.scenario.getDiagnostics(),
      walNotice,
      conformanceReports,
      importNotice,
      llmConfig: llmSessionStore.getPublicConfig(),
      v2Modules,
      realms,
      activeRealmId,
      stagedDraft,
      portableSaveNotice,
      exportedSaveJson,
      visualLazyState: visualLazy.getState(),
    };

    appRoot.render(createElement(SimulatedTavernApp, { state: viewState, actions }));
  };

  const handleSendTurn = (text: string) => {
    const session = getActiveSession();
    session.uiMessages = [
      ...session.uiMessages,
      { id: `u-${Date.now()}-${session.uiMessages.length}`, role: "user", text },
    ];
    session.syncStatus = "syncing_state";
    syncAllViews();

    const llmMode = llmSessionStore.getPublicConfig().mode;
    if (llmMode === "openai_compatible") {
      const recentMessages: OpenAiChatMessage[] = session.uiMessages
        .slice(-8)
        .filter((m) => m.role === "user" || m.role === "assistant")
        .map((m) => ({
          role: m.role === "user" ? "user" : "assistant",
          content: m.text,
        }));

      void session.scenario
        .submitPrimaryUserTurn(text, openAiPrimaryTransport, { recentMessages })
        .then(async ({ assistantText, outcome }) => {
          session.syncStatus = outcome.status;
          session.lastCues = outcome.cues;
          session.uiMessages = [
            ...session.uiMessages,
            {
              id: `a-${outcome.turnUid}-${outcome.swipeUid}`,
              role: "assistant",
              turnUid: outcome.turnUid,
              status: outcome.status,
              text: assistantText,
            },
          ];
          if (outcome.status === "committed") {
            stagedDraftStore.clear(session.id);
            await persistLatestWal(session);
          }
          syncAllViews();
        })
        .catch((err) => {
          session.syncStatus = "sync_failed";
          session.uiMessages = [
            ...session.uiMessages,
            {
              id: `err-${Date.now()}`,
              role: "system",
              text: `**直连 LLM 请求失败**：${err instanceof Error ? err.message : String(err)}`,
            },
          ];
          syncAllViews();
        });
      return;
    }

    void session.scenario.submitAssistantTurn(text).then(async (outcome) => {
      session.syncStatus = outcome.status;
      session.lastCues = outcome.cues;
      const replyBody =
        outcome.status === "committed"
          ? `**剧情推演完成**：${text}\n\n> 当前状态：${outcome.summary}`
          : `**状态同步失败**（已保留最近已提交快照作为回注基线，可点击「重试 / 重算」）`;
      session.uiMessages = [
        ...session.uiMessages,
        {
          id: `a-${outcome.turnUid}-${outcome.swipeUid}`,
          role: "assistant",
          turnUid: outcome.turnUid,
          status: outcome.status,
          text: replyBody,
        },
      ];
      if (outcome.status === "committed") {
        stagedDraftStore.clear(session.id);
        await persistLatestWal(session);
      }
      syncAllViews();
    });
  };

  const handleSwipeFloor = (turnUid: string) => {
    const session = getActiveSession();
    const target = session.scenario.getFloors().find((f) => f.turnUid === turnUid);
    if (!target) return;
    session.syncStatus = "syncing_state";
    syncAllViews();

    void session.scenario
      .swipeAssistantFloor(turnUid, `重刷分支 · ${target.content}`, { debounced: false })
      .then(async (outcome) => {
        session.syncStatus = outcome.status;
        session.lastCues = outcome.cues;
        session.uiMessages = [
          ...session.uiMessages,
          {
            id: `swipe-${outcome.turnUid}-${outcome.swipeUid}`,
            role: "assistant",
            turnUid: outcome.turnUid,
            status: outcome.status,
            text: `**重刷完成** (${outcome.swipeUid})：${outcome.summary}`,
          },
        ];
        if (outcome.status === "committed") {
          await persistLatestWal(session);
        }
        syncAllViews();
      });
  };

  const handleRetryOrRecompute = (turnUid: string) => {
    const session = getActiveSession();
    session.syncStatus = "syncing_state";
    syncAllViews();

    void session.scenario.retryFailedFloor(turnUid).then(async (outcome) => {
      session.syncStatus = outcome.status;
      session.lastCues = outcome.cues;
      session.uiMessages = session.uiMessages.map((m) =>
        m.turnUid === turnUid
          ? {
              ...m,
              status: outcome.status,
              text: outcome.status === "committed" ? `**重算成功**：${outcome.summary}` : m.text,
            }
          : m,
      );
      if (outcome.status === "committed") {
        await persistLatestWal(session);
      }
      syncAllViews();
    });
  };

  const shell = mountMvuShadowShell(document.body, {
    hostLabel: "Mock Tavern · MVU 集合控制台",
    initialExpanded: false,
    messages: initialA.uiMessages,
    stageSummary: initialA.scenario.getActiveSummary(),
    syncStatus: initialA.syncStatus,
    diagnostics: [],
    walNotice,
    enableStructuredCards: true,
    customViews: customViewRegistry.listAll(),
    createCustomViewBridge: createShellCustomViewBridge,
    onSend: handleSendTurn,
    onSwipe: () => {
      const session = getActiveSession();
      const floors = session.scenario.getFloors();
      const last = floors[floors.length - 1];
      if (last) handleSwipeFloor(last.turnUid);
    },
    onRetryFailed: (turnUid) => {
      if (turnUid) {
        handleRetryOrRecompute(turnUid);
      }
    },
    onClearDiagnostics: () => {
      getActiveSession().scenario.clearDiagnostics();
      syncAllViews();
    },
    onDispatchAction: (pluginId, actionType, params) => {
      const session = getActiveSession();
      session.scenario.dispatchAction(pluginId, actionType, params);
      stagedDraftStore.save(session.id, session.scenario.serializeStagedDraft());
      syncAllViews();
    },
    onToggleModule: (pluginId, enabled) => {
      getActiveSession().scenario.setModuleEnabled(pluginId, enabled);
      syncAllViews();
    },
    onSwitchRealm: (realmId) => {
      const session = getActiveSession();
      const target = session.scenario.listRealms().find((r) => r.realmId === realmId);
      if (target) {
        session.scenario.enterRealm(target);
      } else {
        session.scenario.exitRealm();
      }
      syncAllViews();
    },
    onCreateRealm: (name) => {
      getActiveSession().scenario.createDynamicRealm(name);
      syncAllViews();
    },
    onDiscardStagedDraft: () => {
      const session = getActiveSession();
      session.scenario.discardStagedDraft();
      stagedDraftStore.clear(session.id);
      syncAllViews();
    },
    onLoadHd2dStage: () => {
      void visualLazy.ensureHd2dStage().then((pack) => {
        stageRegistry.register(pack.stageRenderer);
        stageRegistry.setActive(pack.stageRenderer.id);
        activeStageId = pack.stageRenderer.id;
        customViewRegistry.register(pack.stageView);
        syncAllViews();
      });
    },
    onLoadStudioPaint: () => {
      void visualLazy.ensureStudioPaint().then((pack) => {
        customViewRegistry.register(pack.studioView);
        syncAllViews();
      });
    },
  });

  const actions: SimulatedTavernActions = {
    onOpenShell: () => {
      shell.setExpanded(true);
    },
    onSelectChat: (nextId) => {
      if (!sessions.has(nextId) || nextId === activeChatId) return;
      getActiveSession().adapter.setPromptContext(EXTENSION_SETTINGS_KEY, "");
      activeChatId = nextId;
      stageRegistry.resetActive();
      getActiveSession().scenario.preparePromptContext("normal");
      syncAllViews();
    },
    onCreateChat: () => {
      getActiveSession().adapter.setPromptContext(EXTENSION_SETTINGS_KEY, "");
      const created = createSession(`聊天 ${chatCounter + 1}`);
      activeChatId = created.id;
      stageRegistry.resetActive();
      syncAllViews();
    },
    onSendTurn: handleSendTurn,
    onSwipeFloor: handleSwipeFloor,
    onSwitchSwipe: (turnUid, swipeUid) => {
      getActiveSession().scenario.switchFloorSwipe(turnUid, swipeUid);
      syncAllViews();
    },
    onEditFloor: (turnUid, nextContent) => {
      const session = getActiveSession();
      session.scenario.editFloor(turnUid, nextContent);
      session.syncStatus = "stale";
      syncAllViews();
    },
    onDeleteFloor: (turnUid) => {
      const session = getActiveSession();
      session.scenario.deleteFloor(turnUid);
      session.uiMessages = session.uiMessages.filter((m) => m.turnUid !== turnUid);
      syncAllViews();
    },
    onRetryOrRecompute: handleRetryOrRecompute,
    onChangeChaosMode: (mode) => {
      chaosMode = mode;
      syncAllViews();
    },
    onTogglePlugin: (pluginKey, enabled) => {
      enabledPlugins[pluginKey] = enabled;
      for (const s of sessions.values()) {
        if (pluginKey === "coreStats") {
          if (enabled) s.scenario.registerPlugin(coreStatsPlugin);
          else s.scenario.unregisterPlugin(coreStatsPlugin.id);
        } else {
          if (enabled) s.scenario.registerPlugin(questDemoPlugin);
          else s.scenario.unregisterPlugin(questDemoPlugin.id);
        }
      }
      syncAllViews();
    },
    onToggleQuestFault: (enabled) => {
      questFaultEnabled = enabled;
      syncAllViews();
    },
    onSelectStageRenderer: (stageId) => {
      if (stageRegistry.setActive(stageId)) {
        activeStageId = stageId;
        syncAllViews();
      }
    },
    onLoadHd2dStage: () => {
      void visualLazy.ensureHd2dStage().then((pack) => {
        stageRegistry.register(pack.stageRenderer);
        stageRegistry.setActive(pack.stageRenderer.id);
        activeStageId = pack.stageRenderer.id;
        customViewRegistry.register(pack.stageView);
        syncAllViews();
      });
    },
    onLoadStudioPaint: () => {
      void visualLazy.ensureStudioPaint().then((pack) => {
        customViewRegistry.register(pack.studioView);
        syncAllViews();
      });
    },
    onRunConformance: () => {
      const reports: PluginConformanceReport[] = [];
      if (enabledPlugins.coreStats) {
        reports.push(
          runPluginConformanceSuite(coreStatsPlugin, {
            sampleDelta: { hpDelta: -10, goldDelta: 25 },
            world: activeWorld,
          }),
        );
      }
      if (enabledPlugins.questLog) {
        const prevFault = questFaultEnabled;
        questFaultEnabled = false;
        reports.push(
          runPluginConformanceSuite(questDemoPlugin, {
            sampleDelta: { progressDelta: 30, eventNote: "自检样本推进" },
            world: activeWorld,
          }),
        );
        questFaultEnabled = prevFault;
      }
      conformanceReports = reports;
      syncAllViews();
    },
    onLoadBuiltinWorld: () => {
      const cardRes = importCharacterCardJson(BUILTIN_SAMPLE_CARD_JSON);
      const wbRes = importWorldbookJson(BUILTIN_SAMPLE_WORLDBOOK_JSON);
      activeWorld = buildIsolatedWorldDomain({
        ...(cardRes.ok ? { card: cardRes.data } : {}),
        ...(wbRes.ok ? { worldbook: wbRes.data } : {}),
      });
      importNotice = "已载入内置奇幻角色卡（莉拉）与 2 条世界书规则。";
      syncAllViews();
    },
    onImportCustomJson: (rawCardJson, rawWorldbookJson) => {
      try {
        const cardParsed = rawCardJson.trim().length > 0 ? JSON.parse(rawCardJson) : undefined;
        const wbParsed =
          rawWorldbookJson.trim().length > 0 ? JSON.parse(rawWorldbookJson) : undefined;
        const cardRes = cardParsed !== undefined ? importCharacterCardJson(cardParsed) : null;
        const wbRes = wbParsed !== undefined ? importWorldbookJson(wbParsed) : null;
        activeWorld = buildIsolatedWorldDomain({
          ...(cardRes && cardRes.ok ? { card: cardRes.data } : {}),
          ...(wbRes && wbRes.ok ? { worldbook: wbRes.data } : {}),
        });
        importNotice = `自定义导入完成：loreEntries=${activeWorld.loreEntries.length}`;
      } catch (err) {
        importNotice = `JSON 解析失败：${err instanceof Error ? err.message : String(err)}`;
      }
      syncAllViews();
    },
    onSimulateReloadWal: () => {
      const session = getActiveSession();
      const floors = session.scenario.getFloors();
      const hostSnapshots: HostMessageSnapshot[] = floors
        .filter((f) => f.role === "assistant")
        .map((f, idx) => ({
          messageIndex: idx,
          role: "assistant",
          sendDate: f.sendDate ?? "",
          content: f.content,
          activeSwipeIndex: 0,
          existingEnvelope: null,
        }));
      void walStore.recoverForChat(session.id, hostSnapshots).then((plan) => {
        walNotice = `模拟杀后台刷新：补写恢复 ${plan.recoveries.length} 条，安全丢弃 ${plan.discards.length} 条`;
        syncAllViews();
      });
    },
    onUpdateLlmConfig: (patch) => {
      llmSessionStore.update(patch);
      syncAllViews();
    },
    onClearLlmKeys: () => {
      llmSessionStore.clearSessionKeys();
      syncAllViews();
    },
    onToggleV2Module: (pluginId, enabled) => {
      getActiveSession().scenario.setModuleEnabled(pluginId, enabled);
      syncAllViews();
    },
    onCreateDynamicRealm: (name, rulesPrompt) => {
      getActiveSession().scenario.createDynamicRealm(
        name,
        rulesPrompt !== undefined ? { rulesPrompt } : undefined,
      );
      syncAllViews();
    },
    onSwitchRealm: (realmId) => {
      const session = getActiveSession();
      if (realmId === null) {
        session.scenario.exitRealm();
      } else {
        const target = session.scenario.listRealms().find((r) => r.realmId === realmId);
        if (target) {
          session.scenario.enterRealm(target);
        }
      }
      syncAllViews();
    },
    onExportPortableSave: () => {
      const session = getActiveSession();
      void exportPortableSave(
        {
          chatId: session.id,
          title: session.title,
          worldDomain: activeWorld,
          floors: session.scenario.getFloors(),
          messages: session.uiMessages,
          moduleToggles: session.scenario.getModuleToggles(),
          realms: session.scenario.listRealms(),
          activeRealmId: session.scenario.getActiveRealm()?.realmId ?? null,
          stagedDraft: session.scenario.getStagedDraft(),
        },
        coldBlobStore,
      ).then((res) => {
        exportedSaveJson = res.json;
        portableSaveNotice = `已导出 .mvusave.json (${(res.byteLength / 1024).toFixed(1)} KB, 冷分片=${res.embeddedBlobCount}, 缺失=${res.missingBlobHashes.length})`;
        syncAllViews();
      });
    },
    onImportPortableSave: (rawJson) => {
      void importPortableSave(rawJson, coldBlobStore).then((res) => {
        if (!res.ok) {
          portableSaveNotice = `导入失败 (${res.reason}): ${res.detail}`;
          syncAllViews();
          return;
        }
        const session = getActiveSession();
        activeWorld = res.data.worldDomain;
        session.scenario.restoreFromPortableSave(res.data);
        session.uiMessages = res.data.messages.map((m) => ({ ...m }));
        stagedDraftStore.save(session.id, session.scenario.serializeStagedDraft());
        portableSaveNotice =
          `导入成功：恢复 ${res.data.floors.length} 楼 + ${res.restoredBlobCount} 冷分片` +
          (res.warnings.length > 0 ? `（降级警告 ${res.warnings.length} 条）` : "");
        syncAllViews();
      });
    },
  };

  syncAllViews();

  return () => {
    llmSessionStore.clearSessionKeys();
    for (const s of sessions.values()) {
      s.scenario.dispose();
      s.adapter.dispose();
    }
    sessions.clear();
    coldBlobStore.dispose();
    walStore.dispose();
    shell.dispose();
    appRoot.unmount();
    appHost.remove();
  };
}

if (typeof window !== "undefined" && typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      bootHostMock();
    });
  } else {
    bootHostMock();
  }
}
