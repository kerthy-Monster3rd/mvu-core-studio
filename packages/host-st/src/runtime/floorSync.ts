import type { ConcurrencyTokenManager, KernelEngine, WalRecoveryPlan } from "@mvu/kernel";
import { applySwipeStateUpdate, createWalEntry, findAncestorCommittedFloor } from "@mvu/kernel";
import type {
  FloorRecord,
  FloorStatus,
  HostMessageSnapshot,
  SchedulerLike,
  SessionStateEnvelope,
  SnapshotStorageCodec,
} from "@mvu/protocol";
import type { SubApiOrchestrator } from "@mvu/subapi";
import type { BrowserWalStore } from "@mvu/ui";
import type { MvuHostStSettings, StContext } from "../stBridge.js";
import {
  hydrateFloorsFromStChat,
  persistFloorToStMessage,
  resolveActiveCharacterKey,
} from "../stBridge.js";
import {
  parseInitVarBlock,
  resolveStWorldbookApiFromGlobal,
  syncEntriesToStBranchWorldbook,
} from "../stWorldbookSync.js";
import type { PresetRegistryController } from "./presetRegistry.js";
import type { HostStMutableState, HostStSyncOutcome } from "./types.js";

export interface FloorSyncDeps {
  readonly state: HostStMutableState;
  readonly getFreshContext: () => StContext;
  readonly getSettings: () => MvuHostStSettings;
  readonly scheduler: SchedulerLike;
  readonly codec: SnapshotStorageCodec;
  readonly tokens: ConcurrencyTokenManager;
  readonly kernel: KernelEngine;
  readonly orchestrator: SubApiOrchestrator;
  readonly walStore: BrowserWalStore;
  readonly presetRegistry: PresetRegistryController;
  readonly formatEnvelopeSummary: (envelope: SessionStateEnvelope | null) => string;
  readonly getActiveSummary: () => string;
  readonly refreshShellAndStage: () => void;
}

export interface FloorSyncController {
  readonly rebuildShellMessagesFromFloors: () => void;
  readonly hydrateFromFreshChat: () => {
    readonly chatId: string;
    readonly hostSnapshots: readonly HostMessageSnapshot[];
  };
  readonly seedInitVarIfNeeded: () => boolean;
  readonly syncAssistantFloor: (
    messageIndex: number,
    syncOptions?: { readonly debounced?: boolean; readonly overrideHint?: string },
  ) => Promise<HostStSyncOutcome | null>;
  readonly recompileCurrentFloor: (overrideHint?: string) => Promise<HostStSyncOutcome | null>;
  readonly retryFailedFloor: (turnUid: string) => Promise<HostStSyncOutcome | null>;
  readonly recoverChatWal: (
    chatId: string,
    hostMessages: readonly HostMessageSnapshot[],
  ) => Promise<WalRecoveryPlan>;
}

export function createFloorSyncController(deps: FloorSyncDeps): FloorSyncController {
  const {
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
  } = deps;

  const rebuildShellMessagesFromFloors = (): void => {
    state.shellMessages = state.floors.map((f, idx) => ({
      id: `${f.turnUid}-${f.activeSwipeUid ?? idx}`,
      role: f.role,
      text: f.content,
      turnUid: f.turnUid,
      ...(f.role === "assistant" ? { status: f.status } : {}),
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
    state.floors = [...hydrated.floors];
    state.floorToMsgIdx = new Map(hydrated.floorIndexToMessageIndex);
    state.shellMessages = [...hydrated.shellMessages];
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

  const syncPresetWorldbookIfAvailable = (chatId: string, envelope: SessionStateEnvelope): void => {
    const activePreset = presetRegistry.getActivePreset();
    if (!activePreset.buildWorldbookSyncEntries) return;
    const wbApi = resolveStWorldbookApiFromGlobal();
    if (!wbApi) return;
    const entries = activePreset.buildWorldbookSyncEntries(envelope.namespaces);
    if (entries.length === 0) return;

    const capturedEpoch = tokens.getChatEpoch();
    const initialChatId = getFreshContext().chatId;
    const charName = state.activeWorld.characterId || resolveActiveCharacterKey(getFreshContext());
    void syncEntriesToStBranchWorldbook({
      api: wbApi,
      characterName: charName,
      chatId,
      entries,
    })
      .then((res) => {
        const freshChatId = getFreshContext().chatId;
        if (
          state.disposed ||
          tokens.getChatEpoch() !== capturedEpoch ||
          freshChatId !== initialChatId ||
          (freshChatId !== undefined && freshChatId !== chatId)
        ) {
          return;
        }
        if (res.ok) {
          state.worldbookStatus = `已同步 ${res.bookName}（+${res.upsertedCount} 条绿灯条目${res.forkedFrom ? ` · 分叉自 ${res.forkedFrom}` : ""}）`;
          state.shell?.update({ worldbookStatus: state.worldbookStatus });
        }
      })
      .catch((err) => {
        const freshChatId = getFreshContext().chatId;
        if (
          state.disposed ||
          tokens.getChatEpoch() !== capturedEpoch ||
          freshChatId !== initialChatId ||
          (freshChatId !== undefined && freshChatId !== chatId)
        ) {
          return;
        }
        state.worldbookStatus = `世界书同步降级：${err instanceof Error ? err.message : String(err)}`;
      });
  };

  const seedInitVarIfNeeded = (): boolean => {
    if (kernel.listPluginIds().length === 0 || state.floors.length === 0) return false;
    const existing = findAncestorCommittedFloor(state.floors, "normal", state.floors.length);
    if (existing.ancestorState !== null) return false;

    const firstAssistantIdx = state.floors.findIndex((f) => f.role === "assistant");
    if (firstAssistantIdx < 0) return false;
    const targetFloor = state.floors[firstAssistantIdx];
    if (!targetFloor) return false;

    let parsedInit: Readonly<Record<string, unknown>> | null = null;
    for (const entry of state.activeWorld.loreEntries) {
      parsedInit = parseInitVarBlock(entry);
      if (parsedInit) break;
    }
    if (!parsedInit) {
      parsedInit = parseInitVarBlock(targetFloor.content);
    }
    if (!parsedInit) return false;

    const activePreset = presetRegistry.getActivePreset();
    if (!activePreset.translateInitSeed) return false;
    const deltas = activePreset.translateInitSeed(parsedInit);
    if (Object.keys(deltas).length === 0) return false;

    const swipeUid = targetFloor.activeSwipeUid ?? `${targetFloor.turnUid}_s0`;
    const seedToken = tokens.issueToken({
      floorTurnUid: targetFloor.turnUid,
      swipeUid,
    });
    const commitRes = kernel.commitTurn({
      turnUid: targetFloor.turnUid,
      swipeUid,
      content: targetFloor.content,
      updatedAtMs: scheduler.now(),
      ancestorState: null,
      rawDeltas: deltas,
      token: seedToken,
    });
    if (commitRes.status !== "committed" || !commitRes.envelope) return false;

    const seededFloor = applySwipeStateUpdate(
      targetFloor,
      swipeUid,
      "committed",
      commitRes.envelope,
    );
    state.floors[firstAssistantIdx] = seededFloor;
    state.syncStatus = "committed";

    const msgIdx = state.floorToMsgIdx.get(targetFloor.turnUid);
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

  const syncAssistantFloor = async (
    messageIndex: number,
    syncOptions: { readonly debounced?: boolean; readonly overrideHint?: string } = {},
  ): Promise<HostStSyncOutcome | null> => {
    if (state.disposed) return null;

    const freshCtx = getFreshContext();
    const rawChat = Array.isArray(freshCtx.chat) ? freshCtx.chat : [];
    const rawMsg = rawChat[messageIndex];
    if (!rawMsg || rawMsg.is_user || rawMsg.is_system) {
      return null;
    }

    const hydrated = hydrateFromFreshChat();
    const floorIdx = state.floors.findIndex(
      (f) => state.floorToMsgIdx.get(f.turnUid) === messageIndex,
    );
    if (floorIdx < 0) return null;

    const targetFloor = state.floors[floorIdx];
    if (targetFloor?.role !== "assistant") return null;

    const swipeUid = targetFloor.activeSwipeUid ?? `${targetFloor.turnUid}_s0`;
    const ancestor = findAncestorCommittedFloor(state.floors, "regenerate", floorIdx);
    const ancestorSummary = formatEnvelopeSummary(ancestor.ancestorState);

    state.floors[floorIdx] = applySwipeStateUpdate(targetFloor, swipeUid, "syncing_state", null);
    state.syncStatus = "syncing_state";
    rebuildShellMessagesFromFloors();
    refreshShellAndStage();

    const token = tokens.issueToken({
      floorTurnUid: targetFloor.turnUid,
      swipeUid,
    });

    const extractableIds = new Set(kernel.getSubApiExtractablePluginIds());
    const activeTargets = [...state.pluginTargets.values()].filter((t) => extractableIds.has(t.id));

    const currentSettings = getSettings();
    const trimmedHint = syncOptions.overrideHint?.trim() ?? "";
    const execInput = {
      ancestorSummary,
      latestStory: targetFloor.content,
      plugins: activeTargets,
      token,
      promptPacks: presetRegistry.getActiveSubApiPacks(),
      dslRoutes: presetRegistry.getActiveDslRoutes(),
      promptOverrides: currentSettings.subApiPromptOverrides,
      customPrompts: currentSettings.subApiCustomPrompts,
      ...(currentSettings.subApiExtraNote.trim().length > 0
        ? { extraNote: currentSettings.subApiExtraNote.trim() }
        : {}),
      ...(trimmedHint.length > 0 ? { overrideHint: trimmedHint } : {}),
    };

    const subApiResult = syncOptions.debounced
      ? await orchestrator.scheduleDebounced(execInput)
      : await orchestrator.executeNow(execInput);

    if (state.disposed || !tokens.validate(token).valid) {
      return {
        turnUid: targetFloor.turnUid,
        swipeUid,
        status: "stale",
        summary: getActiveSummary(),
        cues: state.lastCues,
        budgetWarning: state.lastBudgetWarning,
        subApiResult,
      };
    }

    const resolveCurrentFloorIdx = (): number =>
      state.floors.findIndex((f) => f.turnUid === targetFloor.turnUid);

    if (!subApiResult.ok) {
      const nextStatus: FloorStatus = subApiResult.floorStatusSuggestion;
      const currentIdx = resolveCurrentFloorIdx();
      const latestFloor = currentIdx >= 0 ? state.floors[currentIdx] : undefined;
      if (latestFloor) {
        state.floors[currentIdx] = applySwipeStateUpdate(latestFloor, swipeUid, nextStatus, null);
      }
      state.syncStatus = nextStatus;
      rebuildShellMessagesFromFloors();
      refreshShellAndStage();
      return {
        turnUid: targetFloor.turnUid,
        swipeUid,
        status: nextStatus,
        summary: getActiveSummary(),
        cues: state.lastCues,
        budgetWarning: state.lastBudgetWarning,
        subApiResult,
      };
    }

    const commitRes = kernel.commitTurn({
      turnUid: targetFloor.turnUid,
      swipeUid,
      content: targetFloor.content,
      updatedAtMs: scheduler.now(),
      ancestorState: ancestor.ancestorState,
      rawDeltas: subApiResult.deltas,
      token,
    });

    if (commitRes.status !== "committed" || !commitRes.envelope) {
      const failStatus: FloorStatus =
        commitRes.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed";
      const currentIdx = resolveCurrentFloorIdx();
      const latestFloor = currentIdx >= 0 ? state.floors[currentIdx] : undefined;
      if (latestFloor) {
        state.floors[currentIdx] = applySwipeStateUpdate(latestFloor, swipeUid, failStatus, null);
      }
      state.syncStatus = failStatus;
      rebuildShellMessagesFromFloors();
      refreshShellAndStage();
      return {
        turnUid: targetFloor.turnUid,
        swipeUid,
        status: failStatus,
        summary: getActiveSummary(),
        cues: state.lastCues,
        budgetWarning: state.lastBudgetWarning,
        subApiResult,
      };
    }

    const commitFloorIdx = resolveCurrentFloorIdx();
    if (commitFloorIdx < 0) {
      return {
        turnUid: targetFloor.turnUid,
        swipeUid,
        status: "stale",
        summary: getActiveSummary(),
        cues: state.lastCues,
        budgetWarning: state.lastBudgetWarning,
        subApiResult,
      };
    }

    const updatedFloor = applySwipeStateUpdate(
      state.floors[commitFloorIdx] ?? targetFloor,
      swipeUid,
      "committed",
      commitRes.envelope,
    );
    state.floors[commitFloorIdx] = updatedFloor;
    state.lastCues = commitRes.stageCues;
    state.lastBudgetWarning = commitRes.budgetWarning;
    state.syncStatus = "committed";

    // Persist to ST message.extra + swipe_info[i].extra mirror and invoke saveChat()
    const freshAfter = getFreshContext();
    const freshMsgIdx = state.floorToMsgIdx.get(targetFloor.turnUid) ?? messageIndex;
    const freshMsg = Array.isArray(freshAfter.chat) ? freshAfter.chat[freshMsgIdx] : undefined;
    let saveError: string | null = null;
    if (freshMsg) {
      const persisted = persistFloorToStMessage(freshMsg, updatedFloor, codec);
      if (persisted.ok) {
        try {
          await saveStChat();
        } catch (err) {
          saveError = err instanceof Error ? err.message : String(err);
        }
        if (state.disposed || !tokens.validate(token).valid) {
          return {
            turnUid: targetFloor.turnUid,
            swipeUid,
            status: "stale",
            summary: getActiveSummary(),
            cues: state.lastCues,
            budgetWarning: state.lastBudgetWarning,
            subApiResult,
          };
        }
      }
    }

    // Write lightweight IndexedDB WAL entry anchored on native send_date + content fingerprint
    const walEntry = createWalEntry(
      hydrated.chatId,
      updatedFloor.sendDate ?? new Date(scheduler.now()).toISOString(),
      updatedFloor.content,
      commitRes.envelope,
      scheduler.now(),
    );
    let walError: string | null = null;
    try {
      await walStore.append(walEntry);
    } catch (err) {
      walError = err instanceof Error ? err.message : String(err);
    }
    if (state.disposed || !tokens.validate(token).valid) {
      return {
        turnUid: targetFloor.turnUid,
        swipeUid,
        status: "stale",
        summary: getActiveSummary(),
        cues: state.lastCues,
        budgetWarning: state.lastBudgetWarning,
        subApiResult,
      };
    }
    if (walError) {
      state.walNotice = `WAL 写入异常 (${walError})`;
    } else if (saveError) {
      state.walNotice = `WAL 已写入 (${walStore.getBackend()}) · 存档异常：${saveError}`;
    } else {
      state.walNotice = `WAL 已写入 (${walStore.getBackend()})`;
    }
    syncPresetWorldbookIfAvailable(hydrated.chatId, commitRes.envelope);

    rebuildShellMessagesFromFloors();
    refreshShellAndStage();

    return {
      turnUid: targetFloor.turnUid,
      swipeUid,
      status: "committed",
      summary: getActiveSummary(),
      cues: commitRes.stageCues,
      budgetWarning: commitRes.budgetWarning,
      subApiResult,
    };
  };

  const recompileCurrentFloor = async (
    overrideHint?: string,
  ): Promise<HostStSyncOutcome | null> => {
    hydrateFromFreshChat();
    const latestAssistant = [...state.floors].reverse().find((f) => f.role === "assistant");
    if (!latestAssistant) return null;
    const msgIdx = state.floorToMsgIdx.get(latestAssistant.turnUid);
    if (msgIdx === undefined) return null;
    return syncAssistantFloor(msgIdx, {
      debounced: false,
      ...(overrideHint ? { overrideHint } : {}),
    });
  };

  const retryFailedFloor = async (turnUid: string): Promise<HostStSyncOutcome | null> => {
    const msgIdx = state.floorToMsgIdx.get(turnUid);
    if (msgIdx === undefined) return null;
    return syncAssistantFloor(msgIdx, { debounced: false });
  };

  const recoverChatWal = async (
    chatId: string,
    hostMessages: readonly HostMessageSnapshot[],
  ): Promise<WalRecoveryPlan> => {
    if (state.disposed) {
      return { recoveries: [], discards: [] };
    }
    const capturedEpoch = tokens.getChatEpoch();
    const initialChatId = getFreshContext().chatId;
    const plan = await walStore.recoverForChat(chatId, hostMessages);
    const freshCtx = getFreshContext();
    if (
      state.disposed ||
      tokens.getChatEpoch() !== capturedEpoch ||
      freshCtx.chatId !== initialChatId ||
      (freshCtx.chatId !== undefined && freshCtx.chatId !== chatId)
    ) {
      return { recoveries: [], discards: [] };
    }
    if (plan.recoveries.length > 0) {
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
          sendDate: rec.entry.sendDate,
        };
        const persisted = persistFloorToStMessage(
          msg,
          recoveredFloor,
          codec,
          rec.matchedSwipeIndex,
        );
        if (persisted.ok) {
          patchedAny = true;
        }
      }
      let recoverSaveError: string | null = null;
      if (patchedAny) {
        try {
          await saveStChat();
        } catch (err) {
          recoverSaveError = err instanceof Error ? err.message : String(err);
        }
        const postSaveCtx = getFreshContext();
        if (
          state.disposed ||
          tokens.getChatEpoch() !== capturedEpoch ||
          postSaveCtx.chatId !== initialChatId ||
          (postSaveCtx.chatId !== undefined && postSaveCtx.chatId !== chatId)
        ) {
          return { recoveries: [], discards: [] };
        }
        if (recoverSaveError === null) {
          const processedEntries = [
            ...plan.recoveries.map((r) => r.entry),
            ...plan.discards.map((d) => d.entry),
          ];
          if (processedEntries.length > 0) {
            if (typeof walStore.pruneEntries === "function") {
              await walStore.pruneEntries(chatId, processedEntries);
            } else {
              await walStore.clearChat(chatId);
            }
          }
        }
        hydrateFromFreshChat();
      }
      state.walNotice = recoverSaveError
        ? `WAL 已补写恢复 ${plan.recoveries.length} 条状态 · 存档异常：${recoverSaveError}`
        : `WAL 已补写恢复 ${plan.recoveries.length} 条状态`;
      refreshShellAndStage();
    }
    return plan;
  };

  return {
    rebuildShellMessagesFromFloors,
    hydrateFromFreshChat,
    seedInitVarIfNeeded,
    syncAssistantFloor,
    recompileCurrentFloor,
    retryFailedFloor,
    recoverChatWal,
  };
}
