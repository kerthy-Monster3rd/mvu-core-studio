import type {
  AssembledContext,
  ConcurrencyTokenManager,
  KernelEngine,
  WalRecoveryPlan,
} from "@mvu/kernel";
import {
  deleteFloorAndMarkDownstreamStale,
  editFloorContent,
  shouldSkipBeforeGenerate,
} from "@mvu/kernel";
import type {
  BeforeGenerateEvent,
  FloorRecord,
  GenerateMode,
  HostMessageSnapshot,
  SchedulerLike,
} from "@mvu/protocol";
import type { SubApiOrchestrator } from "@mvu/subapi";
import type { BrowserWalStore, StageRendererRegistry } from "@mvu/ui";
import type { StContext, StEventSource } from "../stBridge.js";
import { extractWorldDomainFromStContext } from "../stBridge.js";
import type { HostStMutableState, HostStSyncOutcome } from "./types.js";

export function normalizeGenerateMode(rawType: string): GenerateMode {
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

export function resolveEventTypes(ctx: StContext): Readonly<Record<string, string>> {
  return ctx.eventTypes ?? ctx.event_types ?? {};
}

export function parseNumericMessageIndex(arg: unknown): number | null {
  if (typeof arg === "number" && Number.isInteger(arg) && arg >= 0) {
    return arg;
  }
  if (typeof arg === "string" && /^\d+$/.test(arg)) {
    return Number.parseInt(arg, 10);
  }
  return null;
}

export interface StEventHandlersDeps {
  readonly state: HostStMutableState;
  readonly getFreshContext: () => StContext;
  readonly scheduler: SchedulerLike;
  readonly tokens: ConcurrencyTokenManager;
  readonly orchestrator: SubApiOrchestrator;
  readonly kernel: KernelEngine;
  readonly walStore: BrowserWalStore;
  readonly stageRendererRegistry: StageRendererRegistry;
  readonly setPromptContext: (value: string) => void;
  readonly assemblePromptContext: (
    mode?: GenerateMode,
    queryText?: string,
  ) => AssembledContext | null;
  readonly hydrateFromFreshChat: () => {
    readonly chatId: string;
    readonly hostSnapshots: readonly HostMessageSnapshot[];
  };
  readonly seedInitVarIfNeeded: () => boolean;
  readonly rebuildShellMessagesFromFloors: () => void;
  readonly refreshShellAndStage: () => void;
  readonly syncAssistantFloor: (
    messageIndex: number,
    options?: { readonly debounced?: boolean; readonly overrideHint?: string },
  ) => Promise<HostStSyncOutcome | null>;
  readonly recoverChatWal: (
    chatId: string,
    hostMessages: readonly HostMessageSnapshot[],
  ) => Promise<WalRecoveryPlan>;
}

export interface StEventBindings {
  readonly attach: (initialCtx: StContext) => void;
  readonly detach: () => void;
}

export function createStEventHandlers(deps: StEventHandlersDeps): StEventBindings {
  const {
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
    hydrateFromFreshChat,
    seedInitVarIfNeeded,
    rebuildShellMessagesFromFloors,
    refreshShellAndStage,
    syncAssistantFloor,
    recoverChatWal,
  } = deps;

  const onGenerationStarted = (...args: unknown[]): void => {
    const rawType = typeof args[0] === "string" ? args[0] : "normal";
    const dryRun = Boolean(args[2]);
    const mode = normalizeGenerateMode(rawType);
    const event: BeforeGenerateEvent = {
      mode,
      dryRun,
      rawType,
      quietReentrancyDepth: state.quietReentrancyDepth,
    };
    const skippedByGuard = shouldSkipBeforeGenerate(event);
    const MAX_RECORDED_GENERATIONS = 100;
    state.recordedGenerations.push({
      timestampMs: Date.now(),
      rawType,
      dryRun,
      quietReentrancyDepth: state.quietReentrancyDepth,
      skippedByGuard,
      argTypes: args.map((a) => (a === null ? "null" : typeof a)),
    });
    if (state.recordedGenerations.length > MAX_RECORDED_GENERATIONS) {
      state.recordedGenerations.splice(
        0,
        state.recordedGenerations.length - MAX_RECORDED_GENERATIONS,
      );
    }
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
      state.syncStatus = "streaming";
      refreshShellAndStage();
    }
  };

  const floorSyncQueues = new Map<number, Promise<void>>();

  const enqueueFloorSync = (
    msgIdx: number,
    syncOptions: { readonly debounced?: boolean; readonly overrideHint?: string },
  ): void => {
    const capturedEpoch = tokens.getChatEpoch();
    const prev = floorSyncQueues.get(msgIdx) ?? Promise.resolve();
    const next = prev
      .then(async () => {
        if (state.disposed || tokens.getChatEpoch() !== capturedEpoch) {
          return;
        }
        await syncAssistantFloor(msgIdx, syncOptions);
      })
      .catch((err) => {
        if (state.disposed || tokens.getChatEpoch() !== capturedEpoch) {
          return;
        }
        state.syncStatus = "sync_failed";
        state.walNotice = `状态同步异常：${err instanceof Error ? err.message : String(err)}`;
        refreshShellAndStage();
      })
      .finally(() => {
        if (floorSyncQueues.get(msgIdx) === next) {
          floorSyncQueues.delete(msgIdx);
        }
      });
    floorSyncQueues.set(msgIdx, next);
  };

  const onMessageReceived = (...args: unknown[]): void => {
    const freshCtx = getFreshContext();
    const rawChat = Array.isArray(freshCtx.chat) ? freshCtx.chat : [];
    const msgIdx = parseNumericMessageIndex(args[0]) ?? rawChat.length - 1;
    if (msgIdx < 0 || msgIdx >= rawChat.length) return;
    enqueueFloorSync(msgIdx, { debounced: false });
  };

  const onMessageSwiped = (...args: unknown[]): void => {
    const freshCtx = getFreshContext();
    const rawChat = Array.isArray(freshCtx.chat) ? freshCtx.chat : [];
    const msgIdx = parseNumericMessageIndex(args[0]) ?? rawChat.length - 1;
    if (msgIdx < 0 || msgIdx >= rawChat.length) return;

    hydrateFromFreshChat();
    const floor = state.floors.find((f) => state.floorToMsgIdx.get(f.turnUid) === msgIdx);
    if (floor?.role !== "assistant") return;

    if (floor.status === "committed" && floor.state) {
      orchestrator.cancelPending("swipe_to_committed");
      tokens.invalidateFloor(floor.turnUid, "swipe_to_committed");
      state.syncStatus = "committed";
      rebuildShellMessagesFromFloors();
      refreshShellAndStage();
      return;
    }

    enqueueFloorSync(msgIdx, { debounced: true });
  };

  const onMessageDeleted = (...args: unknown[]): void => {
    const deletedIdx = parseNumericMessageIndex(args[0]);
    const staleFloorsByTurnUid = new Map<string, FloorRecord>();
    let markedNewStale = false;
    if (deletedIdx !== null) {
      const target = state.floors.find((f) => state.floorToMsgIdx.get(f.turnUid) === deletedIdx);
      if (target) {
        tokens.invalidateFloor(target.turnUid, "message_deleted");
        orchestrator.cancelPending("message_deleted");
        const res = deleteFloorAndMarkDownstreamStale(
          state.floors,
          target.turnUid,
          scheduler.now(),
        );
        for (const staleUid of res.staleTurnUids) {
          tokens.invalidateFloor(staleUid, "message_deleted_downstream");
        }
        const newlyStale = new Set(res.staleTurnUids);
        markedNewStale = newlyStale.size > 0;
        for (const floor of res.floors) {
          if (newlyStale.has(floor.turnUid) || floor.status === "stale") {
            staleFloorsByTurnUid.set(floor.turnUid, floor);
          }
        }
      }
    }
    hydrateFromFreshChat();
    if (staleFloorsByTurnUid.size > 0) {
      state.floors = state.floors.map((floor) => staleFloorsByTurnUid.get(floor.turnUid) ?? floor);
      if (markedNewStale) {
        state.syncStatus = "stale";
      }
      rebuildShellMessagesFromFloors();
    }
    refreshShellAndStage();
  };

  const onMessageEdited = (...args: unknown[]): void => {
    const editedIdx = parseNumericMessageIndex(args[0]);
    const freshCtx = getFreshContext();
    const rawChat = Array.isArray(freshCtx.chat) ? freshCtx.chat : [];
    if (editedIdx !== null && rawChat[editedIdx]) {
      const target = state.floors.find((f) => state.floorToMsgIdx.get(f.turnUid) === editedIdx);
      const nextText = typeof rawChat[editedIdx]?.mes === "string" ? rawChat[editedIdx].mes : "";
      if (target) {
        tokens.invalidateFloor(target.turnUid, "message_edited");
        orchestrator.cancelPending("message_edited");
        const res = editFloorContent(state.floors, target.turnUid, nextText, scheduler.now());
        state.floors = [...res.floors];
        state.syncStatus = "stale";
        rebuildShellMessagesFromFloors();
        refreshShellAndStage();
        return;
      }
    }
    hydrateFromFreshChat();
    refreshShellAndStage();
  };

  const onChatChanged = (): void => {
    floorSyncQueues.clear();
    setPromptContext("");
    tokens.advanceChatEpoch("chat_changed");
    orchestrator.cancelPending();
    kernel.getStagedDraftManager().discard();
    kernel.exitRealm();

    const freshCtx = getFreshContext();
    state.activeWorld = extractWorldDomainFromStContext(freshCtx);
    stageRendererRegistry.resetActive();
    state.lastCues = [];
    state.lastBudgetWarning = false;
    state.syncStatus = "idle";

    const { chatId, hostSnapshots } = hydrateFromFreshChat();
    seedInitVarIfNeeded();
    state.walNotice = `切聊已清空注入 (${walStore.getBackend()})`;
    refreshShellAndStage();

    if (hostSnapshots.length > 0) {
      void recoverChatWal(chatId, hostSnapshots).catch((err) => {
        if (state.disposed) return;
        state.walNotice = `WAL 恢复异常：${err instanceof Error ? err.message : String(err)}`;
      });
    }
  };

  let boundEventSource: StEventSource | undefined;
  let boundEventNames:
    | {
        readonly genStartedEvent: string;
        readonly messageReceivedEvent: string;
        readonly messageSwipedEvent: string;
        readonly messageDeletedEvent: string;
        readonly messageEditedEvent: string;
        readonly chatChangedEvent: string;
      }
    | undefined;

  const attach = (initialCtx: StContext): void => {
    const eventTypes = resolveEventTypes(initialCtx);
    boundEventNames = {
      genStartedEvent: eventTypes.GENERATION_STARTED ?? "generation_started",
      messageReceivedEvent: eventTypes.MESSAGE_RECEIVED ?? "message_received",
      messageSwipedEvent: eventTypes.MESSAGE_SWIPED ?? "message_swiped",
      messageDeletedEvent: eventTypes.MESSAGE_DELETED ?? "message_deleted",
      messageEditedEvent: eventTypes.MESSAGE_EDITED ?? "message_edited",
      chatChangedEvent: eventTypes.CHAT_CHANGED ?? "chat_id_changed",
    };
    boundEventSource = initialCtx.eventSource;
    if (!boundEventSource) return;
    boundEventSource.on(boundEventNames.genStartedEvent, onGenerationStarted);
    boundEventSource.on(boundEventNames.messageReceivedEvent, onMessageReceived);
    boundEventSource.on(boundEventNames.messageSwipedEvent, onMessageSwiped);
    boundEventSource.on(boundEventNames.messageDeletedEvent, onMessageDeleted);
    boundEventSource.on(boundEventNames.messageEditedEvent, onMessageEdited);
    boundEventSource.on(boundEventNames.chatChangedEvent, onChatChanged);
  };

  const detach = (): void => {
    if (!boundEventSource || !boundEventNames) return;
    const remove = (event: string, listener: (...args: unknown[]) => void) => {
      if (typeof boundEventSource?.removeListener === "function") {
        boundEventSource.removeListener(event, listener);
      } else if (typeof boundEventSource?.off === "function") {
        boundEventSource.off(event, listener);
      }
    };
    remove(boundEventNames.genStartedEvent, onGenerationStarted);
    remove(boundEventNames.messageReceivedEvent, onMessageReceived);
    remove(boundEventNames.messageSwipedEvent, onMessageSwiped);
    remove(boundEventNames.messageDeletedEvent, onMessageDeleted);
    remove(boundEventNames.messageEditedEvent, onMessageEdited);
    remove(boundEventNames.chatChangedEvent, onChatChanged);
    boundEventSource = undefined;
    boundEventNames = undefined;
    floorSyncQueues.clear();
  };

  return { attach, detach };
}
