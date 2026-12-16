import type {
  DeclarativePanelSpec,
  FloorRecord,
  GenerateMode,
  HostAdapter,
  MvuPluginV2,
  RealmStateSlot,
  SessionStateEnvelope,
  StageCue,
  StagedDraftState,
  SubApiRequest,
  SubApiResponse,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import { EXTENSION_SETTINGS_KEY } from "@mvu/protocol";
import {
  applySwipeStateUpdate,
  buildPromptContextPlan,
  createAssistantFloorRecord,
  createConcurrencyTokenManager,
  createDeterministicUid,
  createKernelEngine,
  deleteFloorAndMarkDownstreamStale,
  editFloorContent,
  findAncestorCommittedFloor,
  registerNewSwipe,
  switchActiveSwipe,
} from "@mvu/kernel";
import type {
  AssembledContext,
  DispatchActionResult,
  KernelEngine,
  ModuleToggleResult,
} from "@mvu/kernel";
import { createSubApiDiagnosticsBuffer, createSubApiOrchestrator } from "@mvu/subapi";
import type {
  SubApiDiagnosticEntry,
  SubApiOrchestratorResult,
  SubApiPluginTarget,
  SubApiProvider,
} from "@mvu/subapi";
import { createNeutralCardStageRenderer, createStageRendererRegistry } from "@mvu/ui";
import type { PortableSavePackage, StageRendererRegistry, UiModuleToggleItem } from "@mvu/ui";
import type { OpenAiChatMessage, PrimaryLlmRequest, PrimaryLlmResponse } from "./llmTransport.js";

export interface MockTurnOutcome {
  readonly turnUid: string;
  readonly swipeUid: string;
  readonly status: FloorRecord["status"];
  readonly summary: string;
  readonly cues: readonly StageCue[];
  readonly subApiResult: SubApiOrchestratorResult;
}

export interface PrimaryTurnOutcome {
  readonly assistantText: string;
  readonly assembledPrompt: string;
  readonly outcome: MockTurnOutcome;
}

export interface MockScenarioControllerOptions {
  readonly host: HostAdapter;
  readonly world?: WorldDomainSnapshot;
  readonly provider?: SubApiProvider;
  readonly debounceMs?: number;
  readonly timeoutMs?: number;
  readonly maxRetries?: number;
  readonly stageRendererRegistry?: StageRendererRegistry;
}

export interface MockScenarioController {
  readonly stageRendererRegistry: StageRendererRegistry;
  getKernelEngine(): KernelEngine;
  getWorldDomain(): WorldDomainSnapshot;
  registerPlugin<TState, TDelta>(plugin: MvuPluginV2<TState, TDelta>): void;
  unregisterPlugin(pluginId: string): boolean;
  getFloors(): readonly FloorRecord[];
  getLatestCommittedEnvelope(): SessionStateEnvelope | null;
  getActiveSummary(): string;
  getPluginSummaries(): Readonly<Record<string, string>>;
  getModuleToggleItems(): readonly UiModuleToggleItem[];
  getModuleToggles(): Readonly<Record<string, boolean>>;
  setModuleEnabled(pluginId: string, enabled: boolean): ModuleToggleResult;
  createDynamicRealm(
    name: string,
    options?: {
      readonly rulesPrompt?: string;
      readonly enabledModuleIds?: readonly string[];
      readonly disabledModuleIds?: readonly string[];
    },
  ): RealmStateSlot;
  enterRealm(realm: RealmStateSlot): RealmStateSlot;
  exitRealm(): void;
  listRealms(): readonly RealmStateSlot[];
  getActiveRealm(): RealmStateSlot | null;
  dispatchAction(
    pluginId: string,
    actionType: string,
    params?: Readonly<Record<string, unknown>>,
  ): DispatchActionResult;
  getStagedDraft(): StagedDraftState | null;
  discardStagedDraft(): boolean;
  serializeStagedDraft(): string | null;
  restoreStagedDraft(raw: unknown): StagedDraftState | null;
  buildDeclarativePanels(): readonly DeclarativePanelSpec[];
  assemblePromptContext(queryText?: string): AssembledContext;
  getDiagnostics(): readonly SubApiDiagnosticEntry[];
  clearDiagnostics(): void;
  preparePromptContext(mode: GenerateMode, targetFloorIndex?: number): string;
  submitAssistantTurn(
    storyText: string,
    options?: {
      readonly turnUid?: string;
      readonly sendDate?: string;
      readonly debounced?: boolean;
    },
  ): Promise<MockTurnOutcome>;
  submitPrimaryUserTurn(
    userText: string,
    primaryTransport: (req: PrimaryLlmRequest) => Promise<PrimaryLlmResponse>,
    options?: {
      readonly recentMessages?: readonly OpenAiChatMessage[];
      readonly sendDate?: string;
      readonly debounced?: boolean;
    },
  ): Promise<PrimaryTurnOutcome>;
  swipeAssistantFloor(
    turnUid: string,
    newStoryText: string,
    options?: { readonly sendDate?: string; readonly debounced?: boolean },
  ): Promise<MockTurnOutcome>;
  switchFloorSwipe(turnUid: string, targetSwipeUid: string): FloorRecord | null;
  editFloor(turnUid: string, nextContent: string): void;
  recomputeFloor(turnUid: string): Promise<MockTurnOutcome>;
  deleteFloor(turnUid: string): void;
  retryFailedFloor(turnUid: string): Promise<MockTurnOutcome>;
  restoreFromPortableSave(save: PortableSavePackage): void;
  dispose(): void;
}

/**
 * Default deterministic offline responder for GitHub Pages preview & scripted scenarios.
 * Recognizes story keywords so offline users can interactively test normal updates,
 * <think> noise cleaning, brace-in-string extraction, and atomic sync_failed recovery.
 */
export function createScriptedMockResponder(): (req: SubApiRequest) => Promise<SubApiResponse> {
  return async (req: SubApiRequest): Promise<SubApiResponse> => {
    if (req.signal.aborted) {
      throw new Error("Mock sub-API request aborted");
    }
    const lower = req.userPrompt.toLowerCase();

    if (lower.includes("[break_json]")) {
      return {
        rawText: "<think>broken output</think> not valid json at all {{{",
        channel: "mock",
      };
    }

    if (lower.includes("[think_noise]")) {
      return {
        rawText:
          "<THINK>analyzing damage {fake} inside think</think>Summary text before json. " +
          JSON.stringify({
            deltas: {
              "core-stats-ref": {
                hpDelta: -25,
                staminaDelta: -15,
                inventoryAdd: [{ id: "relic_brace", name: "Rune {Alpha}", qty: 1, weight: 5 }],
              },
            },
          }) +
          "<think>unclosed tail thought",
        channel: "mock",
      };
    }

    if (lower.includes("heavy") || lower.includes("负重") || lower.includes("超重")) {
      return {
        rawText: JSON.stringify({
          deltas: {
            "core-stats-ref": {
              loadDelta: 55,
              staminaDelta: -20,
              inventoryAdd: [{ id: "iron_crate", name: "Iron Crate", qty: 1, weight: 55 }],
            },
          },
        }),
        channel: "mock",
      };
    }

    if (lower.includes("heal") || lower.includes("治疗") || lower.includes("休息")) {
      return {
        rawText: JSON.stringify({
          deltas: {
            "core-stats-ref": {
              hpDelta: 20,
              staminaDelta: 25,
            },
          },
        }),
        channel: "mock",
      };
    }

    return {
      rawText: JSON.stringify({
        deltas: {
          "core-stats-ref": {
            hpDelta: -5,
            goldDelta: 10,
            relationshipDeltas: [{ actorId: "guide", name: "Aria", affinityDelta: 5 }],
          },
        },
      }),
      channel: "mock",
    };
  };
}

export function createMockScenarioController(
  options: MockScenarioControllerOptions,
): MockScenarioController {
  const { host } = options;
  const world: WorldDomainSnapshot = options.world ?? {
    worldId: "mock-world",
    characterId: "mock-hero",
    loreEntries: ["Offline M2 scripted RPG preview"],
  };
  const provider: SubApiProvider = options.provider ?? "custom";

  const tokenManager = createConcurrencyTokenManager({
    createAbortController: () => host.createAbortController(),
  });
  const engine = createKernelEngine({
    world,
    tokenManager,
  });
  const stageRendererRegistry =
    options.stageRendererRegistry ?? createStageRendererRegistry(createNeutralCardStageRenderer());
  const pluginTargets = new Map<string, SubApiPluginTarget>();
  const diagnostics = createSubApiDiagnosticsBuffer();
  const orchestrator = createSubApiOrchestrator({
    scheduler: host.scheduler,
    createAbortController: () => host.createAbortController(),
    requestSubApi: (req) => host.requestSubApi(req),
    diagnostics,
    validateToken: (token) => tokenManager.validate(token),
    ...(options.debounceMs !== undefined ? { debounceMs: options.debounceMs } : {}),
    ...(options.timeoutMs !== undefined ? { timeoutMs: options.timeoutMs } : {}),
    ...(options.maxRetries !== undefined ? { maxRetries: options.maxRetries } : {}),
  });

  let floors: FloorRecord[] = [];
  let turnSeq = 0;

  function formatEnvelopeSummary(envelope: SessionStateEnvelope | null): string {
    if (engine.listPluginIds().length === 0) {
      return "No active plugins (kernel idle)";
    }
    const summaries = engine.formatSummaries(envelope);
    return Object.values(summaries).join(" || ");
  }

  function findFloorIndex(turnUid: string): number {
    return floors.findIndex((f) => f.turnUid === turnUid);
  }

  function preparePromptContext(mode: GenerateMode, targetFloorIndex?: number): string {
    const idx = targetFloorIndex ?? floors.length;
    const plan = buildPromptContextPlan(floors, mode, idx);
    if (plan.clearPrompt || engine.listPluginIds().length === 0) {
      host.setPromptContext(EXTENSION_SETTINGS_KEY, "");
      return "";
    }
    const promptText = formatEnvelopeSummary(plan.ancestorState);
    host.setPromptContext(EXTENSION_SETTINGS_KEY, promptText);
    return promptText;
  }

  async function syncFloorAtIndex(
    floorIndex: number,
    useDebounce: boolean,
  ): Promise<MockTurnOutcome> {
    const floor = floors[floorIndex];
    if (!floor || floor.role !== "assistant") {
      throw new Error(`Assistant floor not found at index ${floorIndex}`);
    }
    const swipeUid = floor.activeSwipeUid ?? `swipe_${floor.turnUid}_0`;
    const ancestor = findAncestorCommittedFloor(floors, "regenerate", floorIndex);
    const ancestorSummary = formatEnvelopeSummary(ancestor.ancestorState);

    const token = tokenManager.issueToken({
      floorTurnUid: floor.turnUid,
      swipeUid,
    });

    floors[floorIndex] = applySwipeStateUpdate(floor, swipeUid, "syncing_state", floor.state);

    const extractableIds = new Set(engine.getSubApiExtractablePluginIds());
    const activeSubApiTargets = [...pluginTargets.values()].filter((t) => extractableIds.has(t.id));

    const execInput = {
      ancestorSummary,
      latestStory: floor.content,
      plugins: activeSubApiTargets,
      token,
      provider,
    };

    const subApiResult = useDebounce
      ? await orchestrator.scheduleDebounced(execInput)
      : await orchestrator.executeNow(execInput);

    const latestIdx = findFloorIndex(floor.turnUid);
    if (latestIdx < 0) {
      return {
        turnUid: floor.turnUid,
        swipeUid,
        status: "stale",
        summary: ancestorSummary,
        cues: [],
        subApiResult,
      };
    }
    const currentFloor = floors[latestIdx];
    if (!currentFloor) {
      throw new Error("Floor disappeared unexpectedly");
    }

    if (!subApiResult.ok) {
      const nextStatus = subApiResult.floorStatusSuggestion;
      floors[latestIdx] = applySwipeStateUpdate(
        currentFloor,
        swipeUid,
        nextStatus,
        currentFloor.state,
      );
      return {
        turnUid: currentFloor.turnUid,
        swipeUid,
        status: nextStatus,
        summary: ancestorSummary,
        cues: [],
        subApiResult,
      };
    }

    const commitResult = engine.commitTurn({
      turnUid: currentFloor.turnUid,
      swipeUid,
      content: currentFloor.content,
      updatedAtMs: host.scheduler.now(),
      ancestorState: ancestor.ancestorState,
      rawDeltas: subApiResult.deltas,
      token,
    });

    if (commitResult.status !== "committed" || !commitResult.envelope) {
      const failStatus =
        commitResult.failureReason === "TOKEN_INVALIDATED" ? "stale" : "sync_failed";
      floors[latestIdx] = applySwipeStateUpdate(
        currentFloor,
        swipeUid,
        failStatus,
        currentFloor.state,
      );
      return {
        turnUid: currentFloor.turnUid,
        swipeUid,
        status: failStatus,
        summary: ancestorSummary,
        cues: [],
        subApiResult,
      };
    }

    floors[latestIdx] = applySwipeStateUpdate(
      currentFloor,
      swipeUid,
      "committed",
      commitResult.envelope,
    );
    await host.saveChat();

    const summary = formatEnvelopeSummary(commitResult.envelope);
    host.setPromptContext(EXTENSION_SETTINGS_KEY, summary);

    stageRendererRegistry.dispatchFrame({
      world: engine.getWorldDomain(),
      summary,
      cues: commitResult.stageCues,
      budgetWarning: commitResult.budgetWarning,
    });
    stageRendererRegistry.dispatchCues(commitResult.stageCues, engine.getWorldDomain());

    return {
      turnUid: currentFloor.turnUid,
      swipeUid,
      status: "committed",
      summary,
      cues: commitResult.stageCues,
      subApiResult,
    };
  }

  function getLatestCommittedContext(): {
    readonly envelope: SessionStateEnvelope | null;
    readonly baseTurnUid: string;
    readonly baseSwipeUid: string;
  } {
    const latestCommitted = findAncestorCommittedFloor(floors, "normal", floors.length);
    if (latestCommitted.ancestorState) {
      return {
        envelope: latestCommitted.ancestorState,
        baseTurnUid: latestCommitted.ancestorState.meta.turnUid,
        baseSwipeUid: latestCommitted.ancestorState.meta.swipeUid,
      };
    }
    return {
      envelope: null,
      baseTurnUid: "turn_0",
      baseSwipeUid: "swipe_turn_0_0",
    };
  }

  function assemblePromptContext(queryText?: string): AssembledContext {
    const latest = getLatestCommittedContext();
    const recentMessages = floors.slice(-6).map((f) => ({
      role: f.role,
      content: f.content,
    }));
    return engine.assembleContext({
      baseEnvelope: latest.envelope,
      turnUid: latest.baseTurnUid,
      swipeUid: latest.baseSwipeUid,
      recentMessages,
      ...(queryText !== undefined ? { queryText } : {}),
      includeDicePool: true,
    });
  }

  async function submitAssistantTurnInternal(
    storyText: string,
    opts?: { readonly turnUid?: string; readonly sendDate?: string; readonly debounced?: boolean },
  ): Promise<MockTurnOutcome> {
    turnSeq++;
    const turnUid = opts?.turnUid ?? `turn_${turnSeq}`;
    const initialSwipeUid = `swipe_${turnUid}_0`;
    const sendDate = opts?.sendDate ?? `2026-12-13T00:00:${String(turnSeq).padStart(2, "0")}Z`;
    const record = createAssistantFloorRecord({
      turnUid,
      initialSwipeUid,
      sendDate,
      content: storyText,
    });
    floors = [...floors, record];
    return syncFloorAtIndex(floors.length - 1, opts?.debounced ?? false);
  }

  return {
    stageRendererRegistry,

    getKernelEngine(): KernelEngine {
      return engine;
    },

    getWorldDomain(): WorldDomainSnapshot {
      return engine.getWorldDomain();
    },

    registerPlugin<TState, TDelta>(plugin: MvuPluginV2<TState, TDelta>): void {
      engine.registerPlugin(plugin);
      pluginTargets.set(plugin.id, {
        id: plugin.id,
        extractionSpec: plugin.extractionSpec,
      });
    },

    unregisterPlugin(pluginId: string): boolean {
      pluginTargets.delete(pluginId);
      return engine.unregisterPlugin(pluginId);
    },

    getFloors(): readonly FloorRecord[] {
      return [...floors];
    },

    getLatestCommittedEnvelope(): SessionStateEnvelope | null {
      return getLatestCommittedContext().envelope;
    },

    getActiveSummary(): string {
      const latestCommitted = findAncestorCommittedFloor(floors, "normal", floors.length);
      return formatEnvelopeSummary(latestCommitted.ancestorState);
    },

    getPluginSummaries(): Readonly<Record<string, string>> {
      const latestCommitted = findAncestorCommittedFloor(floors, "normal", floors.length);
      return engine.formatSummaries(latestCommitted.ancestorState);
    },

    getModuleToggleItems(): readonly UiModuleToggleItem[] {
      const rm = engine.getRealmManager();
      return engine.listPluginIds().map((pluginId) => {
        const manifest = engine.getPluginManifest(pluginId);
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
    },

    getModuleToggles(): Readonly<Record<string, boolean>> {
      return engine.getRealmManager().getToggleSnapshot();
    },

    setModuleEnabled(pluginId: string, enabled: boolean): ModuleToggleResult {
      return engine.setModuleEnabled(pluginId, enabled);
    },

    createDynamicRealm(name, opts): RealmStateSlot {
      const trimmed = name.trim() || `动态副本-${engine.getRealmManager().listRealms().length + 1}`;
      const realmId = createDeterministicUid(
        "realm",
        `${trimmed}|${host.scheduler.now()}|${engine.getRealmManager().listRealms().length}`,
      );
      const slot: RealmStateSlot = {
        realmId,
        name: trimmed,
        kind: "realm",
        createdAtMs: host.scheduler.now(),
        ...(opts?.rulesPrompt !== undefined ? { rulesPrompt: opts.rulesPrompt } : {}),
        ...(opts?.enabledModuleIds !== undefined
          ? { enabledModuleIds: [...opts.enabledModuleIds] }
          : {}),
        ...(opts?.disabledModuleIds !== undefined
          ? { disabledModuleIds: [...opts.disabledModuleIds] }
          : {}),
      };
      return engine.enterRealm(slot);
    },

    enterRealm(realm: RealmStateSlot): RealmStateSlot {
      return engine.enterRealm(realm);
    },

    exitRealm(): void {
      engine.exitRealm();
    },

    listRealms(): readonly RealmStateSlot[] {
      return engine.getRealmManager().listRealms();
    },

    getActiveRealm(): RealmStateSlot | null {
      return engine.getActiveRealm();
    },

    dispatchAction(pluginId, actionType, params): DispatchActionResult {
      const latest = getLatestCommittedContext();
      return engine.dispatchAction({
        pluginId,
        actionType,
        ...(params !== undefined ? { params } : {}),
        baseEnvelope: latest.envelope,
        baseTurnUid: latest.baseTurnUid,
        baseSwipeUid: latest.baseSwipeUid,
        nowMs: host.scheduler.now(),
        persistToStagedDraft: true,
      });
    },

    getStagedDraft(): StagedDraftState | null {
      return engine.getStagedDraftManager().getDraft();
    },

    discardStagedDraft(): boolean {
      return engine.getStagedDraftManager().discard();
    },

    serializeStagedDraft(): string | null {
      return engine.getStagedDraftManager().serialize();
    },

    restoreStagedDraft(raw: unknown): StagedDraftState | null {
      return engine.getStagedDraftManager().restore(raw);
    },

    buildDeclarativePanels(): readonly DeclarativePanelSpec[] {
      const latest = getLatestCommittedContext();
      return engine.buildDeclarativePanels(latest.envelope);
    },

    assemblePromptContext,

    getDiagnostics(): readonly SubApiDiagnosticEntry[] {
      return orchestrator.getDiagnostics();
    },

    clearDiagnostics(): void {
      orchestrator.clearDiagnostics();
    },

    preparePromptContext,

    submitAssistantTurn: submitAssistantTurnInternal,

    async submitPrimaryUserTurn(userText, primaryTransport, opts): Promise<PrimaryTurnOutcome> {
      const assembled = assemblePromptContext(userText);
      const history: OpenAiChatMessage[] = opts?.recentMessages
        ? [...opts.recentMessages]
        : floors.slice(-8).map((f) => ({
            role: f.role,
            content: f.content,
          }));
      const messages: OpenAiChatMessage[] = [...history, { role: "user", content: userText }];
      host.setPromptContext(EXTENSION_SETTINGS_KEY, assembled.combinedPrompt);
      const primaryRes = await primaryTransport({
        systemPrompt: assembled.combinedPrompt,
        messages,
      });
      const outcome = await submitAssistantTurnInternal(primaryRes.content, {
        ...(opts?.sendDate !== undefined ? { sendDate: opts.sendDate } : {}),
        ...(opts?.debounced !== undefined ? { debounced: opts.debounced } : {}),
      });
      return {
        assistantText: primaryRes.content,
        assembledPrompt: assembled.combinedPrompt,
        outcome,
      };
    },

    async swipeAssistantFloor(turnUid, newStoryText, opts) {
      const idx = findFloorIndex(turnUid);
      if (idx < 0) {
        throw new Error(`Floor ${turnUid} not found`);
      }
      const floor = floors[idx];
      if (!floor) {
        throw new Error(`Floor ${turnUid} not found`);
      }
      const swipeCount = floor.swipes?.length ?? 1;
      const nextSwipeUid = `swipe_${turnUid}_${swipeCount}`;
      const sendDate = opts?.sendDate ?? `2026-12-13T00:01:${String(swipeCount).padStart(2, "0")}Z`;
      const { floor: updated } = registerNewSwipe(floor, {
        nextSwipeUid,
        sendDate,
        content: newStoryText,
      });
      floors[idx] = updated;
      return syncFloorAtIndex(idx, opts?.debounced ?? true);
    },

    switchFloorSwipe(turnUid, targetSwipeUid): FloorRecord | null {
      const idx = findFloorIndex(turnUid);
      if (idx < 0) return null;
      const floor = floors[idx];
      if (!floor) return null;
      const switched = switchActiveSwipe(floor, targetSwipeUid);
      floors[idx] = switched;
      preparePromptContext("normal", floors.length);
      return switched;
    },

    editFloor(turnUid, nextContent): void {
      const res = editFloorContent(floors, turnUid, nextContent, host.scheduler.now());
      floors = [...res.floors];
    },

    async recomputeFloor(turnUid): Promise<MockTurnOutcome> {
      const idx = findFloorIndex(turnUid);
      if (idx < 0) {
        throw new Error(`Floor ${turnUid} not found`);
      }
      return syncFloorAtIndex(idx, false);
    },

    deleteFloor(turnUid): void {
      const res = deleteFloorAndMarkDownstreamStale(floors, turnUid, host.scheduler.now());
      floors = [...res.floors];
      preparePromptContext("normal", floors.length);
    },

    async retryFailedFloor(turnUid): Promise<MockTurnOutcome> {
      const idx = findFloorIndex(turnUid);
      if (idx < 0) {
        throw new Error(`Floor ${turnUid} not found`);
      }
      return syncFloorAtIndex(idx, false);
    },

    restoreFromPortableSave(save: PortableSavePackage): void {
      floors = [...save.floors];
      turnSeq = Math.max(turnSeq, save.floors.length);
      engine.getRealmManager().restoreToggles(save.moduleToggles);
      engine.exitRealm();
      for (const realm of save.realms) {
        engine.enterRealm(realm);
      }
      if (save.activeRealmId === null) {
        engine.exitRealm();
      } else {
        const target = save.realms.find((r) => r.realmId === save.activeRealmId);
        if (target) {
          engine.enterRealm(target);
        } else {
          engine.exitRealm();
        }
      }
      if (save.stagedDraft) {
        engine.getStagedDraftManager().restore(save.stagedDraft);
      } else {
        engine.getStagedDraftManager().discard();
      }
      preparePromptContext("normal", floors.length);
    },

    dispose(): void {
      orchestrator.dispose();
      stageRendererRegistry.disposeAll();
      engine.dispose();
      host.setPromptContext(EXTENSION_SETTINGS_KEY, "");
    },
  };
}
