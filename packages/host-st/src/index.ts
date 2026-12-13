import type {
  BeforeGenerateEvent,
  FloorRecord,
  FloorStatus,
  GenerateMode,
  HostMessageSnapshot,
  MvuPlugin,
  PluginCircuitState,
  SchedulerLike,
  SessionStateEnvelope,
  StageCue,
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
  createConcurrencyTokenManager,
  createFullSnapshotCodec,
  createKernelEngine,
  createWalEntry,
  deleteFloorAndMarkDownstreamStale,
  editFloorContent,
  findAncestorCommittedFloor,
  shouldSkipBeforeGenerate
} from "@mvu/kernel";
import type { WalRecoveryPlan } from "@mvu/kernel";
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
import {
  createBrowserWalStore,
  createNeutralCardStageRenderer,
  createStageRendererRegistry,
  mountMvuShadowShell
} from "@mvu/ui";
import type {
  BrowserWalStore,
  MountedShadowShell,
  ShellMessage,
  StageRendererRegistry
} from "@mvu/ui";
import {
  createNativeAbortControllerAdapter,
  createStSubApiTransport,
  extractWorldDomainFromStContext,
  hydrateFloorsFromStChat,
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
  extractWorldDomainFromStContext,
  hydrateFloorsFromStChat,
  persistFloorToStMessage,
  readHostStSettings,
  writeHostStSettings
} from "./stBridge.js";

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
}

export interface HostStRuntime {
  readonly promptKey: string;
  readonly walStore: BrowserWalStore;
  readonly stageRendererRegistry: StageRendererRegistry;
  readonly registerPlugin: <TState, TDelta>(plugin: MvuPlugin<TState, TDelta>) => void;
  readonly unregisterPlugin: (pluginId: string) => boolean;
  readonly getRegisteredPluginIds: () => readonly string[];
  readonly registerStageRenderer: (renderer: StageRenderer) => void;
  readonly setActiveStageRenderer: (id: string) => boolean;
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
    options?: { readonly debounced?: boolean }
  ) => Promise<HostStSyncOutcome | null>;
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

  let shell: MountedShadowShell | null = null;

  const refreshShellAndStage = (): void => {
    const summary = getActiveSummary();
    stageRendererRegistry.dispatchFrame({
      world: activeWorld,
      summary,
      cues: lastCues,
      budgetWarning: lastBudgetWarning,
      walNotice
    });
    shell?.update({
      messages: [...shellMessages],
      stageSummary: summary,
      stageCues: lastCues,
      budgetWarning: lastBudgetWarning,
      syncStatus,
      pluginSummaries: getPluginSummariesMap(),
      circuitStates: getCircuitStateList(),
      diagnostics: diagnostics.list(),
      walNotice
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

  const saveStChat = async (): Promise<void> => {
    const freshCtx = getFreshContext();
    if (typeof freshCtx.saveChat === "function") {
      await freshCtx.saveChat();
    } else if (typeof freshCtx.saveChatConditional === "function") {
      await freshCtx.saveChatConditional();
    }
  };

  const registerPlugin = <TState, TDelta>(plugin: MvuPlugin<TState, TDelta>): void => {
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

  if (opts.registerDefaultPlugin !== false) {
    registerPlugin(createCoreStatsRefPlugin());
  }

  const syncAssistantFloor = async (
    messageIndex: number,
    syncOptions: { readonly debounced?: boolean } = {}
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

    const execInput = {
      ancestorSummary,
      latestStory: targetFloor.content,
      plugins: [...pluginTargets.values()],
      token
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

    // 5-mode ancestor lookup & extension prompt injection (clears to "" on zero-state)
    const plan = buildPromptContextPlan(floors, mode, floors.length);
    if (plan.clearPrompt || kernel.listPluginIds().length === 0) {
      setPromptContext("");
    } else {
      const formatted = kernel.formatSummaries(plan.ancestorState);
      const lines = Object.entries(formatted).map(([id, text]) => `[${id}] ${text}`);
      setPromptContext(lines.join("\n"));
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

  const onChatChanged = (): void => {
    setPromptContext("");
    tokens.advanceChatEpoch("chat_changed");
    orchestrator.cancelPending();

    const freshCtx = getFreshContext();
    activeWorld = extractWorldDomainFromStContext(freshCtx);
    stageRendererRegistry.resetActive();
    lastCues = [];
    lastBudgetWarning = false;
    syncStatus = "idle";

    const { chatId, hostSnapshots } = hydrateFromFreshChat();
    walNotice = `切聊已清空注入 (${walStore.getBackend()})`;
    refreshShellAndStage();

    if (hostSnapshots.length > 0) {
      void recoverChatWal(chatId, hostSnapshots);
    }
  };

  const initialSettings = getSettings();
  const initialCharKey = resolveActiveCharacterKey(initialCtx);
  const initialExpanded = initialSettings.expandedByCharacter[initialCharKey] ?? false;

  if (opts.mountTarget) {
    shell = mountMvuShadowShell(opts.mountTarget, {
      hostLabel: "SillyTavern · MVU Core Studio (V1)",
      initialExpanded,
      messages: shellMessages,
      stageSummary: getActiveSummary(),
      stageCues: lastCues,
      pluginSummaries: getPluginSummariesMap(),
      circuitStates: getCircuitStateList(),
      diagnostics: diagnostics.list(),
      syncStatus,
      walNotice,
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
    walStore.dispose();
    shell?.dispose();
  };

  return {
    promptKey,
    walStore,
    stageRendererRegistry,
    registerPlugin,
    unregisterPlugin,
    getRegisteredPluginIds: () => [...pluginTargets.keys()],
    registerStageRenderer: renderer => stageRendererRegistry.register(renderer),
    setActiveStageRenderer: id => stageRendererRegistry.setActive(id),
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
    { mountTarget: document.body }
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
