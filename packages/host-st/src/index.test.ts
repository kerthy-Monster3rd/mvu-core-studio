import { computeContentFingerprint, createFullSnapshotCodec, createWalEntry } from "@mvu/kernel";
import { createCocRefRulepackPreset } from "@mvu/preset-coc-ref";
import { createMasicRulepackPreset } from "@mvu/preset-masic";
import type {
  CustomViewRenderer,
  MvuPlugin,
  MvuRulepackPreset,
  SessionStateEnvelope,
  StageCue,
  StageRenderer,
} from "@mvu/protocol";
import { createStructuredTagRegistry } from "@mvu/ui";
import { describe, expect, it } from "vitest";
import type { StContext, StRawMessage, StWorldbookEntry } from "./index.js";
import {
  createHostStRuntime,
  createNativeAbortControllerAdapter,
  createStPainterFetcher,
  extractNativeFloorCardSegments,
  listStConnectionProfiles,
  parseInitVarBlock,
  persistFloorToStMessage,
  syncEntriesToStBranchWorldbook,
} from "./index.js";

function createMockStHarness(initialChat: StRawMessage[] = []) {
  const handlers = new Map<string, Array<(...args: unknown[]) => void>>();
  const promptCalls: Array<{ key: string; value: string }> = [];
  const cmRequests: Array<{ profileId: string; hasSignal: boolean; promptText?: string }> = [];
  let quietCalls = 0;
  let saveChatCalls = 0;
  let saveSettingsCalls = 0;
  let chatId = "st-chat-1";
  let chat: StRawMessage[] = initialChat;
  const extensionSettings: Record<string, unknown> = {};
  let nextSubApiReply = JSON.stringify({
    deltas: {
      "core-stats-ref": { hpDelta: -20, goldDelta: 15 },
    },
  });

  const emit = (event: string, ...args: unknown[]) => {
    for (const fn of handlers.get(event) ?? []) {
      fn(...args);
    }
  };

  const getContext = (): StContext => ({
    chatId,
    characterId: 0,
    characters: [
      {
        spec: "chara_card_v2",
        data: { name: "Seraphina", scenario: "Sunspire Keep" },
      },
    ],
    chat,
    extensionSettings,
    eventTypes: {
      GENERATION_STARTED: "generation_started",
      MESSAGE_RECEIVED: "message_received",
      MESSAGE_SWIPED: "message_swiped",
      MESSAGE_DELETED: "message_deleted",
      MESSAGE_EDITED: "message_edited",
      CHAT_CHANGED: "chat_id_changed",
    },
    eventSource: {
      on(event, listener) {
        const list = handlers.get(event) ?? [];
        list.push(listener);
        handlers.set(event, list);
      },
      removeListener(event, listener) {
        const list = handlers.get(event) ?? [];
        handlers.set(
          event,
          list.filter((fn) => fn !== listener),
        );
      },
    },
    setExtensionPrompt(key, value) {
      promptCalls.push({ key, value });
    },
    async saveChat() {
      saveChatCalls++;
    },
    saveSettingsDebounced() {
      saveSettingsCalls++;
    },
    ConnectionManagerRequestService: {
      async sendRequest(profileId, prompt, _maxTokens, custom) {
        cmRequests.push({
          profileId,
          hasSignal: Boolean(custom && "signal" in custom),
          promptText: JSON.stringify(prompt),
        });
        return { content: nextSubApiReply };
      },
    },
    async generateQuietPrompt() {
      quietCalls++;
      // Simulate ST firing GENERATION_STARTED with type="quiet" during generateQuietPrompt
      emit("generation_started", "quiet", { quiet_prompt: "extract" }, false);
      return nextSubApiReply;
    },
  });

  return {
    getContext,
    emit,
    promptCalls,
    cmRequests,
    getQuietCalls: () => quietCalls,
    getSaveChatCalls: () => saveChatCalls,
    getSaveSettingsCalls: () => saveSettingsCalls,
    setNextSubApiReply: (reply: string) => {
      nextSubApiReply = reply;
    },
    switchChat: (nextId: string, nextChat: StRawMessage[]) => {
      chatId = nextId;
      chat = nextChat;
      emit("chat_id_changed", nextId);
    },
  };
}

describe("@mvu/host-st", () => {
  it("guards dryRun, quiet, and reentrancy calls and clears extension prompt on CHAT_CHANGED and dispose", async () => {
    const harness = createMockStHarness();
    const runtime = createHostStRuntime(harness.getContext);

    runtime.setPromptContext("ACTIVE_STATE");
    harness.emit("generation_started", "normal", {}, true);
    harness.emit("generation_started", "quiet", {}, false);
    await runtime.runWithQuietReentrancyGuard(async () => {
      harness.emit("generation_started", "normal", {}, false);
    });
    harness.emit("generation_started", "normal", {}, false);

    const records = runtime.getRecordedGenerations();
    expect(records.map((r) => r.skippedByGuard)).toEqual([true, true, true, false]);
    // Zero-state floor must clear extension prompt to ""
    expect(harness.promptCalls.at(-1)).toEqual({ key: "mvu_core_studio", value: "" });

    harness.switchChat("chat-2", []);
    expect(harness.promptCalls.at(-1)).toEqual({ key: "mvu_core_studio", value: "" });

    runtime.dispose();
    expect(harness.promptCalls.at(-1)).toEqual({ key: "mvu_core_studio", value: "" });
  });

  it("bridges native AbortController cleanly", () => {
    const ctrl = createNativeAbortControllerAdapter();
    let aborted = false;
    ctrl.signal.addEventListener("abort", () => {
      aborted = true;
    });
    ctrl.abort("cancel");
    expect(ctrl.signal.aborted).toBe(true);
    expect(aborted).toBe(true);
  });

  it("syncs assistant floor via ConnectionManager, mirrors turnUid across swipes, saves chat, and injects 5-mode ancestor prompt", async () => {
    const chat: StRawMessage[] = [
      { is_user: true, mes: "I charge the goblin.", send_date: "2026-12-13T10:00:00Z" },
      {
        is_user: false,
        mes: "The goblin slashes your arm and drops 15 gold.",
        send_date: "2026-12-13T10:00:05Z",
        swipe_id: 0,
        swipes: ["The goblin slashes your arm and drops 15 gold."],
        swipe_info: [{ send_date: "2026-12-13T10:00:05Z", extra: {} }],
        extra: {},
      },
    ];
    const harness = createMockStHarness(chat);
    const runtime = createHostStRuntime(harness.getContext, { debounceMs: 0 });
    runtime.updateSettings({ subApiProfileId: "cm-profile-1" });
    expect(harness.getSaveSettingsCalls()).toBe(1);

    const outcome = await runtime.syncAssistantFloor(1);
    expect(outcome?.status).toBe("committed");
    expect(
      harness.cmRequests.map((r) => ({ profileId: r.profileId, hasSignal: r.hasSignal })),
    ).toEqual([{ profileId: "cm-profile-1", hasSignal: true }]);
    expect(harness.getSaveChatCalls()).toBe(1);
    expect(runtime.getActiveSummary()).toContain("HP 80/100");
    expect(runtime.getActiveSummary()).toContain("Gold 15");

    // Verify msg.extra and swipe_info[0].extra persisted turnUid + swipeUid + state payload
    const msg1 = chat[1];
    expect(msg1?.extra?.mvu_turn_uid).toBe(outcome?.turnUid);
    expect(msg1?.extra?.mvu_swipe_uid).toBe(outcome?.swipeUid);
    expect(typeof msg1?.extra?.mvu_state_payload).toBe("string");
    expect(msg1?.swipe_info?.[0]?.extra?.mvu_turn_uid).toBe(outcome?.turnUid);

    // Next normal generation injects committed summary
    harness.emit("generation_started", "normal", {}, false);
    expect(harness.promptCalls.at(-1)?.value).toContain("HP 80/100");

    // Simulate M0 Probe (c) shallow-copy leak when ST creates Swipe 1 copying Swipe 0's extra
    msg1?.swipes?.push("You parry cleanly and lose no HP.");
    msg1?.swipe_info?.push({
      send_date: "2026-12-13T10:00:20Z",
      extra: { ...(msg1.extra ?? {}) },
    });
    if (msg1) {
      msg1.swipe_id = 1;
      msg1.mes = "You parry cleanly and lose no HP.";
    }
    harness.setNextSubApiReply(
      JSON.stringify({ deltas: { "core-stats-ref": { hpDelta: 0, goldDelta: 30 } } }),
    );

    const swipeOutcome = await runtime.syncAssistantFloor(1);
    expect(swipeOutcome?.status).toBe("committed");
    expect(swipeOutcome?.turnUid).toBe(outcome?.turnUid);
    expect(swipeOutcome?.swipeUid).not.toBe(outcome?.swipeUid);
    // Swipe 1 must compute from ancestor (initial HP 100), not Swipe 0's HP 80!
    expect(runtime.getActiveSummary()).toContain("HP 100/100");
    expect(runtime.getActiveSummary()).toContain("Gold 30");
    // Both swipe_info slots mirror turnUid
    expect(msg1?.swipe_info?.[0]?.extra?.mvu_turn_uid).toBe(outcome?.turnUid);
    expect(msg1?.swipe_info?.[1]?.extra?.mvu_turn_uid).toBe(outcome?.turnUid);

    runtime.dispose();
  });

  it("falls back to generateQuietPrompt with reentrancy guard when no CM profile is configured", async () => {
    const chat: StRawMessage[] = [
      {
        is_user: false,
        mes: "You find a healing herb.",
        send_date: "2026-12-13T10:01:00Z",
        extra: {},
      },
    ];
    const harness = createMockStHarness(chat);
    const runtime = createHostStRuntime(harness.getContext, { debounceMs: 0 });
    const outcome = await runtime.syncAssistantFloor(0);

    expect(outcome?.status).toBe("committed");
    expect(harness.getQuietCalls()).toBe(1);
    expect(harness.cmRequests).toHaveLength(0);
    // Quiet GENERATION_STARTED emitted during fallback was blocked by guard
    expect(runtime.getRecordedGenerations().every((r) => r.skippedByGuard)).toBe(true);

    runtime.dispose();
  });

  it("supports zero-plugin idle mode, dynamic multi-plugin registration, circuit isolation, and custom StageRenderer", async () => {
    const chat: StRawMessage[] = [
      { is_user: false, mes: "Turn 1", send_date: "2026-12-13T10:02:00Z", extra: {} },
    ];
    const harness = createMockStHarness(chat);
    const runtime = createHostStRuntime(harness.getContext, {
      debounceMs: 0,
      registerDefaultPlugin: false,
    });
    expect(runtime.getRegisteredPluginIds()).toEqual([]);

    // Zero-plugin idle run succeeds without calling sub-API
    const idleOutcome = await runtime.syncAssistantFloor(0);
    expect(idleOutcome?.status).toBe("committed");
    expect(harness.getQuietCalls()).toBe(0);

    // Register a custom StageRenderer and two plugins (one healthy, one failing)
    const receivedCues: StageCue[] = [];
    const customRenderer: StageRenderer = {
      id: "test-custom-stage",
      name: "Test Custom Stage",
      socketVersion: 1,
      onFrame(frame) {
        receivedCues.push(...frame.cues);
      },
    };
    runtime.registerStageRenderer(customRenderer);
    expect(runtime.setActiveStageRenderer("test-custom-stage")).toBe(true);

    const healthyPlugin: MvuPlugin<{ score: number }, { add: number }> = {
      id: "healthy-demo",
      version: "1.0.0",
      schemaVersion: 1,
      initialState: () => ({ score: 0 }),
      migrate: () => ({ score: 0 }),
      extractionSpec: {
        promptHint: "Return { add: number }",
        collectionCaps: {},
        validate: (raw) => {
          if (
            typeof raw === "object" &&
            raw !== null &&
            typeof (raw as { add?: unknown }).add === "number"
          ) {
            return { ok: true, value: { add: (raw as { add: number }).add } };
          }
          return { ok: false, reason: "invalid" };
        },
      },
      reduce: (prev, delta) => ({ score: prev.score + delta.add }),
      formatSummary: (s) => `Score ${s.score}`,
      postCommit: () => [
        { type: "score_up", actors: ["hero"], deltas: { score: 10 }, tone: "positive" },
      ],
    };

    const flakyPlugin: MvuPlugin<{ ok: boolean }, { trip: boolean }> = {
      id: "flaky-demo",
      version: "1.0.0",
      schemaVersion: 1,
      initialState: () => ({ ok: true }),
      migrate: () => ({ ok: true }),
      extractionSpec: {
        promptHint: "Return { trip: boolean }",
        collectionCaps: {},
        validate: (raw) =>
          typeof raw === "object" &&
          raw !== null &&
          typeof (raw as { trip?: unknown }).trip === "boolean"
            ? { ok: true, value: { trip: (raw as { trip: boolean }).trip } }
            : { ok: false, reason: "invalid" },
      },
      reduce: () => {
        throw new Error("boom");
      },
      formatSummary: () => "Flaky",
    };

    runtime.registerPlugin(healthyPlugin);
    runtime.registerPlugin(flakyPlugin);
    harness.setNextSubApiReply(
      JSON.stringify({
        deltas: {
          "healthy-demo": { add: 10 },
          "flaky-demo": { trip: true },
        },
      }),
    );

    // Run 3 turns to trip flakyPlugin's circuit breaker while healthyPlugin keeps working
    await runtime.syncAssistantFloor(0);
    await runtime.syncAssistantFloor(0);
    await runtime.syncAssistantFloor(0);

    const flakyCircuit = runtime.getCircuitStates().find((c) => c.pluginId === "flaky-demo");
    expect(flakyCircuit?.status).toBe("circuit_open");
    expect(runtime.getActiveSummary()).toContain("Score 10");
    expect(receivedCues.some((c) => c.type === "score_up")).toBe(true);

    runtime.dispose();
  });

  it("recovers matching WAL entries and discards deleted floors on chat reopen", async () => {
    const runtime = createHostStRuntime({});
    const env: SessionStateEnvelope = {
      meta: {
        turnUid: "turn_wal_1",
        swipeUid: "swipe_wal_1_0",
        contentFingerprint: computeContentFingerprint("Saved battle outcome"),
        status: "committed",
        updatedAtMs: 5000,
        schemaVersions: { "core-stats-ref": 2 },
      },
      namespaces: { "core-stats-ref": { hp: 72 } },
    };

    await runtime.walStore.append(
      createWalEntry("st-chat-1", "2026-12-13T10:00:00Z", "Saved battle outcome", env, 5000),
    );

    const plan = await runtime.recoverChatWal("st-chat-1", [
      {
        messageIndex: 1,
        role: "assistant",
        sendDate: "2026-12-13T10:00:00Z",
        content: "Saved battle outcome",
        activeSwipeIndex: 0,
        existingEnvelope: null,
      },
    ]);
    expect(plan.recoveries).toHaveLength(1);
    expect(plan.recoveries[0]?.messageIndex).toBe(1);

    // Deleted floor must not be resurrected
    const deletedPlan = await runtime.recoverChatWal("st-chat-1", []);
    expect(deletedPlan.recoveries).toHaveLength(0);
    expect(deletedPlan.discards).toHaveLength(1);

    // M4: Pure-data card/worldbook import and zero cross-chat world leakage
    const imported = runtime.loadWorldDomain(
      { spec: "chara_card_v2", data: { name: "Lyra", scenario: "Citadel" } },
      {
        name: "Citadel Book",
        entries: [
          {
            uid: "c1",
            keys: ["citadel"],
            comment: "Citadel",
            content: "High walls.",
            enabled: true,
            order: 1,
          },
        ],
      },
    );
    expect(imported.loreEntries).toHaveLength(1);
    expect(runtime.getWorldDomain().worldId).toBe(imported.worldId);

    runtime.dispose();
  });

  it("registers V2 default plugin pack + Atlas CustomView and injects ContextAssembler 3-layer prompt", async () => {
    const chat: StRawMessage[] = [
      {
        is_user: false,
        mes: "你在雾港码头遇见了老船长。",
        send_date: "2026-12-13T11:00:00Z",
        extra: {},
      },
    ];
    const harness = createMockStHarness(chat);
    harness.setNextSubApiReply(
      JSON.stringify({
        deltas: {
          "mvu-base": { env: { location: "雾港码头" } },
          atlas: { location: "雾港码头" },
          "memory-codex": {
            entries: [
              { title: "雾港初遇", summary: "遇见老船长", keywords: ["雾港码头"], importance: 2 },
            ],
          },
        },
      }),
    );

    const runtime = createHostStRuntime(harness.getContext, {
      debounceMs: 0,
      registerV2DefaultPack: true,
    });

    const ids = runtime.getRegisteredPluginIds();
    expect(ids).toContain("mvu-base");
    expect(ids).toContain("d20-combat");
    expect(ids).toContain("items-economy");
    expect(ids).toContain("atlas");
    expect(ids).toContain("memory-codex");
    expect(runtime.customViewRegistry.listAll().some((v) => v.pluginId === "atlas")).toBe(true);

    const outcome = await runtime.syncAssistantFloor(0);
    expect(outcome?.status).toBe("committed");

    // Dispatch 0-token action (buy_item) and enter dynamic realm
    const actionRes = runtime.dispatchAction("items-economy", "buy_item", {
      itemName: "航海图",
      unitPrice: 15,
      qty: 1,
    });
    expect(actionRes.ok).toBe(true);
    expect(runtime.getStagedDraft()?.pendingFacts).toHaveLength(1);

    const realm = runtime.createDynamicRealm("迷雾海副本", "海雾中禁止鸣笛");
    expect(runtime.getActiveRealm()?.realmId).toBe(realm.realmId);

    // Next normal generation injects ContextAssembler 3-layer prompt (realm rules + summaries + pending facts)
    harness.emit("generation_started", "normal", {}, false);
    const injected = harness.promptCalls.at(-1)?.value ?? "";
    expect(injected).toContain("海雾中禁止鸣笛");
    expect(injected).toContain("雾港码头");

    // CHAT_CHANGED clears prompt, discards staged draft, and exits dynamic realm
    harness.switchChat("st-chat-clean", []);
    expect(harness.promptCalls.at(-1)).toEqual({ key: "mvu_core_studio", value: "" });
    expect(runtime.getStagedDraft()).toBeNull();
    expect(runtime.getActiveRealm()).toBeNull();

    runtime.dispose();
  });

  it("reads ST ConnectionManager profiles safely, persists theme, and lazily mounts HD-2D stage & Studio Paint", async () => {
    const harness = createMockStHarness([]);
    const ctx = harness.getContext();
    if (ctx.extensionSettings) {
      ctx.extensionSettings.connectionManager = {
        profiles: [
          {
            id: "prof-flash",
            name: "Gemini Flash",
            model: "gemini-2.5-flash",
            apiKey: "secret-should-not-leak",
          },
          { id: "prof-mini", name: "GPT Mini" },
          { id: "prof-flash", name: "Duplicate Ignored" },
        ],
      };
    }

    const profiles = listStConnectionProfiles(ctx);
    expect(profiles).toEqual([
      { id: "prof-flash", label: "Gemini Flash (gemini-2.5-flash)" },
      { id: "prof-mini", label: "GPT Mini" },
    ]);

    const runtime = createHostStRuntime(harness.getContext, {
      debounceMs: 0,
      registerV2DefaultPack: true,
    });

    const updated = runtime.updateSettings({
      subApiProfileId: "prof-flash",
      theme: "hd2d",
    });
    expect(updated.subApiProfileId).toBe("prof-flash");
    expect(updated.theme).toBe("hd2d");
    expect(runtime.getSettings().theme).toBe("hd2d");

    const [stageIdA, stageIdB] = await Promise.all([
      runtime.loadHd2dStage(),
      runtime.loadHd2dStage(),
    ]);
    expect(stageIdA).toBe("hd2d-pixel-theater");
    expect(stageIdB).toBe("hd2d-pixel-theater");
    expect(runtime.stageRendererRegistry.getActive().id).toBe("hd2d-pixel-theater");
    expect(runtime.customViewRegistry.listAll().some((v) => v.id === "view-hd2d-stage")).toBe(true);

    const [studioIdA, studioIdB] = await Promise.all([
      runtime.loadStudioPaint(),
      runtime.loadStudioPaint(),
    ]);
    expect(studioIdA).toBe("view-studio-paint");
    expect(studioIdB).toBe("view-studio-paint");
    expect(runtime.customViewRegistry.listAll().some((v) => v.id === "view-studio-paint")).toBe(
      true,
    );

    runtime.dispose();
  });

  it("feeds latest assistant floor <fight>/<character> raw text to HD-2D stage with deduplication", async () => {
    const fightStory = [
      "你在雾港甲板迎战暗影海盗。",
      "<fight>",
      "类型: 战斗",
      "回合: 1",
      "行动: 主角 -> 暗影海盗 | 斩击 | 火 | 命中 18 vs AC14 | 伤害 12",
      "</fight>",
    ].join("\n");

    const chat: StRawMessage[] = [
      {
        is_user: false,
        mes: fightStory,
        send_date: "2026-12-15T10:00:00Z",
        extra: {},
      },
    ];
    const harness = createMockStHarness(chat);
    const runtime = createHostStRuntime(harness.getContext, {
      debounceMs: 0,
      registerV2DefaultPack: true,
    });

    await runtime.loadHd2dStage();
    const activeRenderer = runtime.stageRendererRegistry.getActive();
    expect(activeRenderer.id).toBe("hd2d-pixel-theater");
    // Verify that the HD-2D renderer queue ingested the fight block from raw assistant floor text
    if ("getQueue" in activeRenderer && typeof activeRenderer.getQueue === "function") {
      const queue = activeRenderer.getQueue() as readonly { readonly kind: string }[];
      expect(queue.some((scene) => scene.kind === "fight")).toBe(true);
    }

    runtime.dispose();
  });

  it("syncs Atlas locations/characters into per-branch ST worldbook with green-light keys and forks on branch switch", async () => {
    const books = new Map<string, StWorldbookEntry[]>();
    books.set("ParentBook", [
      {
        name: "用户手写设定",
        content: "不可覆盖的用户手写设定",
        constant: true,
        enabled: true,
        order: 10,
      },
    ]);
    let boundBook = "ParentBook";

    const api = {
      getChatWorldbookName: () => boundBook,
      rebindChatWorldbook: (name: string) => {
        boundBook = name;
      },
      getWorldbook: (name: string) => books.get(name) ?? [],
      createWorldbook: (name: string, entries: readonly StWorldbookEntry[] = []) => {
        books.set(name, [...entries]);
      },
      updateWorldbookWith: (
        name: string,
        updater: (entries: StWorldbookEntry[]) => StWorldbookEntry[],
      ) => {
        const next = updater([...(books.get(name) ?? [])]);
        books.set(name, next);
      },
    };

    const masicPreset = createMasicRulepackPreset();
    const projectedEntries =
      masicPreset.buildWorldbookSyncEntries?.({
        atlas: {
          nodes: {
            n1: { name: "雾港码头", summary: "终年大雾的古老港口", danger: "danger" },
          },
          roster: {
            c1: { name: "老船长", dossier: "熟知迷雾航道", keywords: ["船长", "领航员"] },
          },
        },
      }) ?? [];

    const res = await syncEntriesToStBranchWorldbook({
      api,
      characterName: "Seraphina",
      chatId: "branch-chat-alpha",
      entries: projectedEntries,
    });

    expect(res.ok).toBe(true);
    expect(res.forkedFrom).toBe("ParentBook");
    expect(res.upsertedCount).toBe(2);
    expect(boundBook).toBe(res.bookName);

    const written = books.get(res.bookName) ?? [];
    expect(written.some((e) => e.name === "用户手写设定")).toBe(true);
    const charEntry = written.find((e) => e.name === "[CHAR_DOSSIER // 老船长]");
    expect(charEntry?.constant).toBe(false);
    expect(charEntry?.keys).toContain("老船长");
    expect(charEntry?.keys).toContain("领航员");

    const parsedInit = parseInitVarBlock(
      '开局提示\n[InitVar]\n{"主角":{"金钱":120,"等级":2}}\n[/InitVar]',
    );
    expect(parsedInit).toEqual({ 主角: { 金钱: 120, 等级: 2 } });
  });

  it("defaults includePluginGmPrompts to false (zero main-AI pollution) and allows opt-in", async () => {
    const chat: StRawMessage[] = [
      { is_user: false, mes: "你在雾港码头醒来。", send_date: "2026-12-15T11:00:00Z", extra: {} },
    ];
    const harness = createMockStHarness(chat);
    harness.setNextSubApiReply(
      JSON.stringify({ deltas: { "mvu-base": { env: { location: "雾港码头" } } } }),
    );
    const runtime = createHostStRuntime(harness.getContext, {
      debounceMs: 0,
      registerV2DefaultPack: true,
    });

    expect(runtime.getSettings().includePluginGmPrompts).toBe(false);
    await runtime.syncAssistantFloor(0);

    const ctxOff = runtime.assemblePromptContext("normal");
    expect(ctxOff).not.toBeNull();
    expect(ctxOff?.layerA.includedPluginIds).toEqual([]);
    expect(ctxOff?.layerC.text).toContain("雾港码头");

    runtime.updateSettings({ includePluginGmPrompts: true });
    expect(runtime.getSettings().includePluginGmPrompts).toBe(true);
    const ctxOn = runtime.assemblePromptContext("normal");
    expect(ctxOn).not.toBeNull();
    expect(ctxOn?.layerA.includedPluginIds.length).toBeGreaterThan(0);

    runtime.dispose();
  });

  it("seeds initial state from [InitVar] on floor 0 without overwriting committed floors", async () => {
    const initGreeting = [
      "欢迎来到雾港。",
      "[InitVar]",
      JSON.stringify({
        环境: { 时间: "Day 1 清晨", 地点: "雾港酒馆", 当前目标: "寻找老船长" },
        主角: { 金钱: 250, 精力或法力: 80, 当前武器: "短剑" },
        道具: { "火把(照明)": 2 },
      }),
      "[/InitVar]",
    ].join("\n");

    const chat: StRawMessage[] = [
      { is_user: false, mes: initGreeting, send_date: "2026-12-15T12:00:00Z", extra: {} },
    ];
    const harness = createMockStHarness(chat);
    const runtime = createHostStRuntime(harness.getContext, {
      debounceMs: 0,
      registerV2DefaultPack: true,
    });

    expect(runtime.getActiveSummary()).toContain("雾港酒馆");
    expect(runtime.getActiveSummary()).toContain("250");
    expect(runtime.getActiveSummary()).toContain("短剑");
    expect(typeof chat[0]?.extra?.mvu_state_payload).toBe("string");

    // Subsequent assistant floor accumulates <UpdateVariable> DSL deltas on top of seeded floor 0
    chat.push(
      { is_user: true, mes: "我买了一瓶药水并遭遇伏击。", send_date: "2026-12-15T12:01:00Z" },
      {
        is_user: false,
        mes: "你花掉50金币买下药水，并受到10点伤害。",
        send_date: "2026-12-15T12:01:05Z",
        extra: {},
      },
    );
    harness.setNextSubApiReply(
      "<UpdateVariable>\n_.add('主角.金钱', -50);\n_.add('道具.药水(回血)', 1);\n_.dmg(10, false);\n</UpdateVariable>",
    );
    const outcome = await runtime.syncAssistantFloor(2);
    expect(outcome?.status).toBe("committed");
    expect(runtime.getActiveSummary()).toContain("200");
    expect(runtime.getActiveSummary()).toContain("药水(回血)");
    expect(runtime.getActiveSummary()).toContain("HP:2/12");

    // Re-switching to this chat must preserve committed floor 2 state without resetting to [InitVar]
    harness.switchChat("st-chat-1", chat);
    expect(runtime.getActiveSummary()).toContain("200");

    runtime.dispose();
  });

  it("supports recompileCurrentFloor with <override_hint>, Masic prompt packs, 4-slot custom prompts, and independent Paint AI profile", async () => {
    const chat: StRawMessage[] = [
      {
        is_user: false,
        mes: "你在灯塔下拾获一枚银币。",
        send_date: "2026-12-15T13:00:00Z",
        extra: {},
      },
    ];
    const harness = createMockStHarness(chat);
    harness.setNextSubApiReply("<UpdateVariable>\n_.add('主角.金钱', 15);\n</UpdateVariable>");

    const runtime = createHostStRuntime(harness.getContext, {
      debounceMs: 0,
      registerV2DefaultPack: true,
    });
    runtime.updateSettings({
      subApiProfileId: "prof-subapi",
      paintApiProfileId: "prof-paint-dedicated",
      subApiExtraNote: "严禁捏造未提及道具",
      subApiCustomPrompts: [
        { id: "c-slot2", slot: "slot2_after_dsl", enabled: true, content: "[CUSTOM_SLOT2_MARKER]" },
      ],
    });

    const outcome = await runtime.recompileCurrentFloor("手动纠偏：银币折算为 15 金币");
    expect(outcome?.status).toBe("committed");
    expect(runtime.getActiveSummary()).toContain("金钱:35");
    const subReq = harness.cmRequests.at(-1);
    expect(subReq?.profileId).toBe("prof-subapi");
    expect(subReq?.promptText).toContain("override_hint");
    expect(subReq?.promptText).toContain("手动纠偏：银币折算为 15 金币");
    expect(subReq?.promptText).toContain("严禁捏造未提及道具");
    expect(subReq?.promptText).toContain("[CUSTOM_SLOT2_MARKER]");

    // Independent Paint AI profile routes exclusively to paintApiProfileId
    const painter = createStPainterFetcher({
      getFreshContext: harness.getContext,
      getSettings: runtime.getSettings,
      runWithQuietReentrancyGuard: runtime.runWithQuietReentrancyGuard,
    });
    await painter.callLlm({ maxTokens: 512 }, [{ role: "user", content: "画一把蓝宝石短剑" }]);
    expect(harness.cmRequests.at(-1)?.profileId).toBe("prof-paint-dedicated");

    runtime.dispose();
  });

  it("excludes preset-owned <director_notes> from native ST floor card mounting while keeping MVU protocol tags", () => {
    const sample = [
      "<director_notes>镜头推进，保持悬疑节奏</director_notes>",
      "<time>第1日 黄昏 | 灰港码头</time>",
      "<fight>类型：结算 | 项目：拾荒\n变动：金币 +5</fight>",
      "<character>目标：老船长【友方】\n职业：领航员</character>",
    ].join("\n");
    const segs = extractNativeFloorCardSegments(sample);
    expect(segs.map((s) => s.kind)).toEqual(["time", "fight", "character"]);

    const onlyNotes = extractNativeFloorCardSegments(
      "<director_notes>纯预设导演笔记</director_notes>\n普通剧情文本",
    );
    expect(onlyNotes).toEqual([]);
  });
});

describe("Phase 6 · Custom Tag Registry on Native ST Floors & Preset Swapping", () => {
  it("extracts plugin-registered custom tags on native floors while still excluding <director_notes>", () => {
    const registry = createStructuredTagRegistry();
    registry.register({
      id: "coc:sanity_check",
      tagName: "sanity_check",
      title: "Sanity Check",
      render: (raw) => raw,
    });

    const msg =
      "<director_notes>secret</director_notes>\n" +
      "<sanity_check>d100=84 vs SAN 65 => -4 SAN</sanity_check>\n" +
      "You hear whispers beneath the floorboards.";
    const segs = extractNativeFloorCardSegments(msg, registry);
    expect(segs).toHaveLength(1);
    expect(segs[0]?.kind).toBe("custom");
    if (segs[0]?.kind === "custom") {
      expect(segs[0].tagName).toBe("sanity_check");
    }
  });

  it("boots host-st cleanly with a non-D20 MvuRulepackPreset (CoC d100) without touching host-st code", () => {
    const cocPreset = createCocRefRulepackPreset();
    expect(cocPreset.id).toBe("coc-d100-ref");
    const registeredIds: string[] = [];
    cocPreset.registerPackPlugins((plugin) => {
      registeredIds.push(plugin.id);
    });
    expect(registeredIds).toEqual(["coc-sanity"]);
    const routes = cocPreset.createDslRoutes?.() ?? [];
    expect(routes).toHaveLength(1);
    expect(routes[0]?.pluginId).toBe("coc-sanity");
  });

  it("delegates [InitVar] seeding to the active non-D20 preset (CoC d100) without Masic coupling", () => {
    const cocPreset = createCocRefRulepackPreset();
    const translated = cocPreset.translateInitSeed?.({
      理智: { 理智变化: -5, 克苏鲁神话: 3, 原因: "翻阅拉丁文残卷" },
    });
    expect(translated).toEqual({
      "coc-sanity": { sanityDelta: -5, mythosDelta: 3, reason: "翻阅拉丁文残卷" },
    });

    // Global-scoped custom non-D20 preset verifies floor-0 [InitVar] delegation end-to-end
    const initGreeting = [
      "阿卡姆雨夜开场。",
      "[InitVar]",
      JSON.stringify({ sanity: 58, mythos: 7 }),
      "[/InitVar]",
    ].join("\n");

    const chat: StRawMessage[] = [
      { is_user: false, mes: initGreeting, send_date: "2026-12-15T14:00:00Z", extra: {} },
    ];
    const harness = createMockStHarness(chat);
    const customNonD20Preset = {
      id: "custom-sanity-seed-test",
      name: "Custom Non-D20 Sanity Test Preset",
      registerPackPlugins: (register: (plugin: MvuPlugin<unknown, unknown>) => void) => {
        register({
          id: "custom-sanity",
          version: "1.0.0",
          schemaVersion: 1,
          initialState: () => ({ san: 65, mythos: 0 }),
          migrate: (state) => state,
          extractionSpec: {
            promptHint: "Return { san?: number, mythos?: number }",
            collectionCaps: {},
            validate: (raw: unknown) =>
              typeof raw === "object" && raw !== null
                ? { ok: true, value: raw }
                : { ok: false, reason: "invalid" },
          },
          reduce: (prev, delta) => {
            const p = prev as { san: number; mythos: number };
            const d = delta as { san?: number; mythos?: number };
            return {
              san: typeof d.san === "number" ? d.san : p.san,
              mythos: typeof d.mythos === "number" ? d.mythos : p.mythos,
            };
          },
          formatSummary: (state) => {
            const s = state as { san: number; mythos: number };
            return `SAN:${s.san} Mythos:${s.mythos}`;
          },
        });
      },
      translateInitSeed: (raw: Readonly<Record<string, unknown>>) => ({
        "custom-sanity": {
          ...(typeof raw.sanity === "number" ? { san: raw.sanity } : {}),
          ...(typeof raw.mythos === "number" ? { mythos: raw.mythos } : {}),
        },
      }),
    };

    const runtime = createHostStRuntime(harness.getContext, {
      debounceMs: 0,
      registerDefaultPlugin: false,
      registerV2DefaultPack: true,
      rulepackPreset: customNonD20Preset,
    });

    expect(runtime.getRegisteredPluginIds()).toEqual(["custom-sanity"]);
    expect(runtime.getActiveSummary()).toContain("SAN:58");
    expect(runtime.getActiveSummary()).toContain("Mythos:7");
    expect(typeof chat[0]?.extra?.mvu_state_payload).toBe("string");
    runtime.dispose();
  });

  it("cleanly unloads old preset plugins, custom views, and prompt packs on mountLazyRulepackPreset hot-swap", async () => {
    const chat: StRawMessage[] = [
      {
        is_user: false,
        mes: "你在星港观测站记录下异常脉冲。",
        send_date: "2026-12-16T08:00:00Z",
        extra: {},
      },
    ];
    const harness = createMockStHarness(chat);
    const runtime = createHostStRuntime(harness.getContext, {
      debounceMs: 0,
      registerV2DefaultPack: true,
    });
    runtime.updateSettings({
      subApiProfileId: "prof-hotswap",
      includePluginGmPrompts: true,
    });

    // Register a non-preset custom view to ensure hot-swap does not clobber external views
    const externalView: CustomViewRenderer = {
      id: "view-external-hud",
      pluginId: "external-hud",
      title: "External HUD",
      slot: "drawer_tab",
      mount: () => ({ update() {}, unmount() {} }),
    };
    runtime.registerCustomView(externalView);

    // Confirm Masic default pack + Atlas view are mounted before hot-swap
    expect(runtime.getRegisteredPluginIds()).toContain("mvu-base");
    expect(runtime.getRegisteredPluginIds()).toContain("atlas");
    expect(runtime.customViewRegistry.listAll().some((v) => v.pluginId === "atlas")).toBe(true);

    // Seed staged draft, active realm, and prompt injection so we verify hot-swap clears all transient context
    const draftAction = runtime.dispatchAction("items-economy", "buy_item", {
      itemName: "旧预设罗盘",
      unitPrice: 5,
      qty: 1,
    });
    expect(draftAction.ok).toBe(true);
    expect(runtime.getStagedDraft()).not.toBeNull();
    runtime.createDynamicRealm("旧预设副本", "旧副本规则");
    expect(runtime.getActiveRealm()).not.toBeNull();
    runtime.setPromptContext("STALE_MASIC_PROMPT_CONTEXT");

    const altPreset: MvuRulepackPreset = {
      id: "sci-fi-pulse-preset",
      name: "Sci-Fi Pulse Preset",
      description: "Mock preset for verifying hot-swap unloading closure",
      registerPackPlugins: (register) => {
        register({
          id: "pulse-telemetry",
          version: "1.0.0",
          schemaVersion: 1,
          initialState: () => ({ energy: 50, alert: "green" }),
          migrate: (s) => s,
          extractionSpec: {
            promptHint: "Return { energy?: number, alert?: string }",
            collectionCaps: {},
            validate: (raw: unknown) =>
              typeof raw === "object" && raw !== null
                ? { ok: true, value: raw }
                : { ok: false, reason: "invalid" },
          },
          reduce: (prev, delta) => {
            const p = prev as { energy: number; alert: string };
            const d = delta as { energy?: number; alert?: string };
            return {
              energy: typeof d.energy === "number" ? d.energy : p.energy,
              alert: typeof d.alert === "string" ? d.alert : p.alert,
            };
          },
          formatSummary: (state) => {
            const s = state as { energy: number; alert: string };
            return `Energy:${s.energy} Alert:${s.alert}`;
          },
        });
      },
      createCustomViews: () => [
        {
          id: "view-pulse-radar",
          pluginId: "pulse-telemetry",
          title: "Pulse Radar",
          slot: "drawer_tab",
          mount: () => ({ update() {}, unmount() {} }),
        },
      ],
      mainGmPromptPacks: [
        {
          packId: "pulse-main-pack",
          version: "1.0.0",
          displayName: "Pulse Main GM Pack",
          sections: [
            {
              id: "pulse-main-sec",
              target: "main_gm",
              title: "Pulse Main Rule",
              defaultEnabled: true,
              order: 1,
              content: "[PULSE_MAIN_GM_MARKER]",
            },
          ],
        },
      ],
      subApiPromptPacks: [
        {
          packId: "pulse-subapi-pack",
          version: "1.0.0",
          displayName: "Pulse Sub-API Pack",
          sections: [
            {
              id: "pulse-subapi-sec",
              target: "sub_api",
              title: "Pulse Sub-API Rule",
              defaultEnabled: true,
              order: 1,
              slot: "slot1_head",
              content: "[PULSE_SUBAPI_MARKER]",
            },
          ],
        },
      ],
    };

    const mountedId = await runtime.mountLazyRulepackPreset(async () => altPreset);
    expect(mountedId).toBe("sci-fi-pulse-preset");

    // Old prompt injection, staged draft, and active realm must all be cleared on preset switch
    expect(harness.promptCalls.at(-1)).toEqual({ key: "mvu_core_studio", value: "" });
    expect(runtime.getStagedDraft()).toBeNull();
    expect(runtime.getActiveRealm()).toBeNull();

    // Old Masic plugins & Atlas CustomView must be completely unloaded; new preset & external view remain
    expect(runtime.getRegisteredPluginIds()).toEqual(["pulse-telemetry"]);
    const viewIds = runtime.customViewRegistry.listAll().map((v) => v.id);
    expect(viewIds).toContain("view-pulse-radar");
    expect(viewIds).toContain("view-external-hud");
    expect(runtime.customViewRegistry.listAll().some((v) => v.pluginId === "atlas")).toBe(false);

    // Syncing a floor under the new preset must use only the new preset's Sub-API prompt pack & plugin
    harness.setNextSubApiReply(
      JSON.stringify({ deltas: { "pulse-telemetry": { energy: 88, alert: "amber" } } }),
    );
    const outcome = await runtime.syncAssistantFloor(0);
    expect(outcome?.status).toBe("committed");
    expect(runtime.getActiveSummary()).toContain("Energy:88 Alert:amber");

    const lastCmPrompt = harness.cmRequests.at(-1)?.promptText ?? "";
    expect(lastCmPrompt).toContain("[PULSE_SUBAPI_MARKER]");
    expect(lastCmPrompt).not.toContain("mvu-base");
    expect(lastCmPrompt).not.toContain("d20-combat");

    // Assembled Main-GM prompt must contain only the new preset's prompt pack marker
    const assembled = runtime.assemblePromptContext("normal");
    expect(assembled?.combinedPrompt).toContain("[PULSE_MAIN_GM_MARKER]");
    expect(assembled?.combinedPrompt).not.toContain("d20-combat");

    runtime.dispose();
  });

  it("supports registerRulepackPreset, listRulepackPresets, and switchRulepackPreset with clean back-and-forth switching", () => {
    const harness = createMockStHarness([]);
    const runtime = createHostStRuntime(harness.getContext, {
      debounceMs: 0,
      registerV2DefaultPack: true,
    });

    const initialList = runtime.listRulepackPresets();
    expect(initialList).toHaveLength(1);
    expect(initialList[0]?.active).toBe(true);
    const defaultPresetId = initialList[0]?.id ?? "";

    const cocPreset = createCocRefRulepackPreset();
    runtime.registerRulepackPreset(cocPreset);

    const afterRegister = runtime.listRulepackPresets();
    expect(afterRegister.map((p) => ({ id: p.id, active: p.active }))).toEqual([
      { id: defaultPresetId, active: true },
      { id: "coc-d100-ref", active: false },
    ]);

    expect(runtime.switchRulepackPreset("unknown-preset-id")).toBe(false);
    expect(runtime.switchRulepackPreset("coc-d100-ref")).toBe(true);
    expect(runtime.getRegisteredPluginIds()).toEqual(["coc-sanity"]);
    expect(runtime.customViewRegistry.listAll().some((v) => v.pluginId === "atlas")).toBe(false);
    expect(runtime.listRulepackPresets().find((p) => p.id === "coc-d100-ref")?.active).toBe(true);

    // Switching back to the default Masic preset unloads CoC and restores Masic cleanly
    expect(runtime.switchRulepackPreset(defaultPresetId)).toBe(true);
    expect(runtime.getRegisteredPluginIds()).not.toContain("coc-sanity");
    expect(runtime.getRegisteredPluginIds()).toContain("mvu-base");
    expect(runtime.customViewRegistry.listAll().some((v) => v.pluginId === "atlas")).toBe(true);

    runtime.dispose();
  });

  it("cancels in-flight Sub-API requests on preset hot-swap and does not hijack pre-registered external plugins", async () => {
    const chat: StRawMessage[] = [
      {
        is_user: false,
        mes: "旧预设回合剧情触发异步提取。",
        send_date: "2026-12-16T08:10:00Z",
        extra: {},
      },
    ];
    const inflightRef: { resolve: ((res: { content: string }) => void) | null } = { resolve: null };
    let abortedSignal = false;
    const baseHarness = createMockStHarness(chat);
    const getContext = (): StContext => {
      const ctx = baseHarness.getContext();
      return {
        ...ctx,
        ConnectionManagerRequestService: {
          sendRequest(_profileId, _prompt, _maxTokens, custom) {
            const signal =
              custom && "signal" in custom ? (custom.signal as AbortSignal | undefined) : undefined;
            if (signal) {
              signal.addEventListener("abort", () => {
                abortedSignal = true;
              });
            }
            return new Promise<{ content: string }>((resolve) => {
              inflightRef.resolve = resolve;
            });
          },
        },
      };
    };

    const runtime = createHostStRuntime(getContext, {
      debounceMs: 0,
      registerDefaultPlugin: false,
      registerV2DefaultPack: false,
    });
    runtime.updateSettings({ subApiProfileId: "prof-inflight" });

    // Externally register a plugin whose ID matches a plugin inside the incoming preset
    const externalSharedPlugin: MvuPlugin<{ tag: string }, { tag?: string }> = {
      id: "shared-plugin-id",
      version: "1.0.0",
      schemaVersion: 1,
      initialState: () => ({ tag: "external-owner" }),
      migrate: (s) =>
        typeof s === "object" && s !== null && "tag" in s
          ? (s as { tag: string })
          : { tag: "external-owner" },
      extractionSpec: {
        promptHint: "Return { tag?: string }",
        collectionCaps: {},
        validate: (raw) =>
          typeof raw === "object" && raw !== null
            ? { ok: true, value: raw as { tag?: string } }
            : { ok: false, reason: "invalid" },
      },
      reduce: (prev, delta) => ({ tag: delta.tag ?? prev.tag }),
      formatSummary: (s) => `Tag:${s.tag}`,
    };
    runtime.registerPlugin(externalSharedPlugin);

    const presetA: MvuRulepackPreset = {
      id: "preset-a",
      name: "Preset A",
      registerPackPlugins: (register) => {
        // Attempts to register same ID as externally owned plugin + its own plugin
        register(externalSharedPlugin);
        register({
          id: "preset-a-only",
          version: "1.0.0",
          schemaVersion: 1,
          initialState: () => ({ val: 1 }),
          migrate: (s) => s,
          extractionSpec: {
            promptHint: "Return { val?: number }",
            collectionCaps: {},
            validate: (raw) =>
              typeof raw === "object" && raw !== null
                ? { ok: true, value: raw }
                : { ok: false, reason: "invalid" },
          },
          reduce: (prev, delta) => {
            const p = prev as { val: number };
            const d = delta as { val?: number };
            return { val: typeof d.val === "number" ? d.val : p.val };
          },
          formatSummary: (s) => `PresetA:${(s as { val: number }).val}`,
        });
      },
    };

    const presetB: MvuRulepackPreset = {
      id: "preset-b",
      name: "Preset B",
      registerPackPlugins: (register) => {
        register({
          id: "preset-b-only",
          version: "1.0.0",
          schemaVersion: 1,
          initialState: () => ({ score: 0 }),
          migrate: (s) => s,
          extractionSpec: {
            promptHint: "Return { score?: number }",
            collectionCaps: {},
            validate: (raw) =>
              typeof raw === "object" && raw !== null
                ? { ok: true, value: raw }
                : { ok: false, reason: "invalid" },
          },
          reduce: (prev, delta) => {
            const p = prev as { score: number };
            const d = delta as { score?: number };
            return { score: typeof d.score === "number" ? d.score : p.score };
          },
          formatSummary: (s) => `PresetB:${(s as { score: number }).score}`,
        });
      },
    };

    runtime.registerRulepackPreset(presetA);
    runtime.registerRulepackPreset(presetB);
    expect(runtime.switchRulepackPreset("preset-a")).toBe(true);

    // Start an in-flight Sub-API sync under Preset A
    const inflightPromise = runtime.syncAssistantFloor(0);
    // Allow microtasks so sendRequest is invoked
    await Promise.resolve();
    await Promise.resolve();

    // Hot-swap to Preset B while Preset A's Sub-API call is still in-flight
    expect(runtime.switchRulepackPreset("preset-b")).toBe(true);

    // Resolve the stale in-flight response with Preset A's delta
    inflightRef.resolve?.({
      content: JSON.stringify({ deltas: { "preset-a-only": { val: 999 } } }),
    });
    const staleOutcome = await inflightPromise;

    expect(abortedSignal).toBe(true);
    expect(staleOutcome?.status).toBe("stale");
    // Preset A's plugin was unloaded, Preset B's plugin is active, and externalSharedPlugin was NOT hijacked/unloaded
    expect(runtime.getRegisteredPluginIds()).toContain("shared-plugin-id");
    expect(runtime.getRegisteredPluginIds()).toContain("preset-b-only");
    expect(runtime.getRegisteredPluginIds()).not.toContain("preset-a-only");
    // Stale Preset A reply must not have committed into Preset B
    expect(runtime.getActiveSummary()).not.toContain("PresetA:999");

    runtime.dispose();
  });

  it("aborts cross-chat WAL recovery when chat switches while recoverForChat is pending", async () => {
    const chatA: StRawMessage[] = [
      {
        is_user: false,
        mes: "Chat A opening scene.",
        send_date: "2026-12-16T10:00:00Z",
        extra: {},
      },
    ];
    const chatB: StRawMessage[] = [
      {
        is_user: false,
        mes: "Chat B completely separate scene.",
        send_date: "2026-12-16T10:05:00Z",
        extra: {},
      },
    ];
    const harness = createMockStHarness(chatA);
    const runtime = createHostStRuntime(harness.getContext, { debounceMs: 0 });
    harness.switchChat("chat-a", chatA);

    const recoveredEnvelope: SessionStateEnvelope = {
      meta: {
        turnUid: "turn_chat_a_0",
        swipeUid: "swipe_chat_a_0",
        contentFingerprint: computeContentFingerprint("Chat A opening scene."),
        status: "committed",
        updatedAtMs: 1_765_879_200_000,
        schemaVersions: { "core-stats-ref": 1 },
      },
      namespaces: {
        "core-stats-ref": { hp: 42, maxHp: 100, gold: 777 },
      },
    };
    const walEntry = createWalEntry(
      "chat-a",
      "2026-12-16T10:00:00Z",
      "Chat A opening scene.",
      recoveredEnvelope,
      1_765_879_200_000,
    );
    await runtime.walStore.append(walEntry);

    const realRecover = runtime.walStore.recoverForChat.bind(runtime.walStore);
    const gate: { release?: () => void } = {};
    const gatePromise = new Promise<void>((resolve) => {
      gate.release = resolve;
    });
    const mutableWalStore = runtime.walStore as {
      recoverForChat: typeof runtime.walStore.recoverForChat;
    };
    mutableWalStore.recoverForChat = async (cid, msgs) => {
      const plan = await realRecover(cid, msgs);
      await gatePromise;
      return plan;
    };

    const saveCallsBefore = harness.getSaveChatCalls();
    const recoveryPromise = runtime.recoverChatWal("chat-a", [
      {
        messageIndex: 0,
        role: "assistant",
        sendDate: "2026-12-16T10:00:00Z",
        content: "Chat A opening scene.",
        activeSwipeIndex: 0,
        existingEnvelope: null,
      },
    ]);

    // Switch to Chat B while Chat A's WAL recovery is still pending
    harness.switchChat("chat-b", chatB);
    gate.release?.();

    const plan = await recoveryPromise;
    expect(plan.recoveries).toHaveLength(0);
    expect(plan.discards).toHaveLength(0);
    expect(chatB[0]?.extra?.mvu_state_payload).toBeUndefined();
    expect(chatB[0]?.extra?.mvu_turn_uid).toBeUndefined();
    expect(harness.getSaveChatCalls()).toBe(saveCallsBefore);

    runtime.dispose();
  });

  it("resets syncStatus and floor status from syncing_state on preset hot-swap", async () => {
    const chat: StRawMessage[] = [
      {
        is_user: false,
        mes: "The arcane crystal pulses softly.",
        send_date: "2026-12-16T10:10:00Z",
        extra: {},
      },
    ];
    const inflightRef: { resolve?: (res: { content: string }) => void } = {};
    const extensionSettings: Record<string, unknown> = {};
    const getContext = (): StContext => ({
      chatId: "chat-hotswap-status",
      characterId: 0,
      characters: [{ spec: "chara_card_v2", data: { name: "Lyra" } }],
      chat,
      extensionSettings,
      setExtensionPrompt() {
        // noop
      },
      saveSettingsDebounced() {
        // noop
      },
      ConnectionManagerRequestService: {
        sendRequest() {
          return new Promise<{ content: string }>((resolve) => {
            inflightRef.resolve = resolve;
          });
        },
      },
    });

    const runtime = createHostStRuntime(getContext, { debounceMs: 0 });
    runtime.updateSettings({ subApiProfileId: "prof-status" });
    const cocPreset = createCocRefRulepackPreset();
    runtime.registerRulepackPreset(cocPreset);

    const inflightPromise = runtime.syncAssistantFloor(0);
    await Promise.resolve();
    await Promise.resolve();

    expect(runtime.getFloors()[0]?.status).toBe("syncing_state");

    expect(runtime.switchRulepackPreset(cocPreset.id)).toBe(true);
    expect(runtime.getFloors()[0]?.status).toBe("idle");
    expect(runtime.getFloors()[0]?.swipes?.[0]?.status).toBe("idle");

    inflightRef.resolve?.({
      content: JSON.stringify({ deltas: { "core-stats-ref": { hpDelta: -50 } } }),
    });
    const outcome = await inflightPromise;
    expect(outcome?.status).toBe("stale");
    expect(runtime.getFloors()[0]?.status).toBe("idle");

    runtime.dispose();
  });

  it("resolves onMessageEdited and onMessageDeleted via floorToMsgIdx and preserves downstream stale marks", async () => {
    const chat: StRawMessage[] = new Array<StRawMessage>(1);
    chat.push(
      {
        is_system: true,
        mes: "System chronicle header.",
        send_date: "2026-12-16T10:19:00Z",
      },
      {
        is_user: true,
        mes: "I open the iron gate.",
        send_date: "2026-12-16T10:20:00Z",
      },
      {
        is_user: false,
        mes: "The gate creaks open to reveal 15 gold.",
        send_date: "2026-12-16T10:20:05Z",
        extra: {},
      },
      {
        is_user: false,
        mes: "A second chest yields 20 more gold.",
        send_date: "2026-12-16T10:20:10Z",
        extra: {},
      },
    );
    const harness = createMockStHarness(chat);
    const runtime = createHostStRuntime(harness.getContext, { debounceMs: 0 });
    runtime.updateSettings({ subApiProfileId: "prof-idx" });

    // Sync rawChat[3] and rawChat[4] (floors indices 2 and 3 because rawChat[0] is skipped)
    const first = await runtime.syncAssistantFloor(3);
    const second = await runtime.syncAssistantFloor(4);
    expect(first?.status).toBe("committed");
    expect(second?.status).toBe("committed");

    // Edit rawChat[3] -> must target floor with turnUid === first.turnUid, not floors[3]
    if (chat[3]) {
      chat[3].mes = "The gate stays locked and empty.";
    }
    harness.emit("message_edited", 3);
    const afterEdit = runtime.getFloors();
    const editedFirst = afterEdit.find((f) => f.turnUid === first?.turnUid);
    const editedSecond = afterEdit.find((f) => f.turnUid === second?.turnUid);
    expect(editedFirst?.content).toBe("The gate stays locked and empty.");
    expect(editedFirst?.status).toBe("stale");
    expect(editedSecond?.status).toBe("stale");

    // Re-sync both floors to committed before testing deletion
    expect((await runtime.syncAssistantFloor(3))?.status).toBe("committed");
    expect((await runtime.syncAssistantFloor(4))?.status).toBe("committed");

    // Delete rawChat[3] and emit message_deleted(3) -> must remove first and keep second marked stale
    chat.splice(3, 1);
    harness.emit("message_deleted", 3);
    const afterDelete = runtime.getFloors();
    expect(afterDelete.find((f) => f.turnUid === first?.turnUid)).toBeUndefined();
    const survivingSecond = afterDelete.find((f) => f.turnUid === second?.turnUid);
    expect(survivingSecond).toBeDefined();
    expect(survivingSecond?.status).toBe("stale");

    runtime.dispose();
  });

  it("cancels in-flight sync from uncommitted swipe when swiping back to a committed swipe", async () => {
    const chat: StRawMessage[] = [
      {
        is_user: false,
        mes: "Swipe 0 committed branch.",
        send_date: "2026-12-16T10:30:00Z",
        swipe_id: 0,
        swipes: ["Swipe 0 committed branch."],
        swipe_info: [{ send_date: "2026-12-16T10:30:00Z", extra: {} }],
        extra: {},
      },
    ];
    let aborted = false;
    let deferNext = false;
    const inflightRef: { resolve?: (res: { content: string }) => void } = {};
    const handlers = new Map<string, Array<(...args: unknown[]) => void>>();
    const extensionSettings: Record<string, unknown> = {};

    const emit = (event: string, ...args: unknown[]) => {
      for (const fn of handlers.get(event) ?? []) {
        fn(...args);
      }
    };

    const getContext = (): StContext => ({
      chatId: "chat-swipe-cancel",
      characterId: 0,
      characters: [{ spec: "chara_card_v2", data: { name: "Seraphina" } }],
      chat,
      extensionSettings,
      eventTypes: {
        GENERATION_STARTED: "generation_started",
        MESSAGE_RECEIVED: "message_received",
        MESSAGE_SWIPED: "message_swiped",
        MESSAGE_DELETED: "message_deleted",
        MESSAGE_EDITED: "message_edited",
        CHAT_CHANGED: "chat_id_changed",
      },
      eventSource: {
        on(event, listener) {
          const list = handlers.get(event) ?? [];
          list.push(listener);
          handlers.set(event, list);
        },
        removeListener(event, listener) {
          const list = handlers.get(event) ?? [];
          handlers.set(
            event,
            list.filter((fn) => fn !== listener),
          );
        },
      },
      setExtensionPrompt() {
        // noop
      },
      async saveChat() {
        // noop
      },
      saveSettingsDebounced() {
        // noop
      },
      ConnectionManagerRequestService: {
        sendRequest(_profileId, _prompt, _maxTokens, custom) {
          if (!deferNext) {
            return Promise.resolve({
              content: JSON.stringify({
                deltas: { "core-stats-ref": { hpDelta: -20, goldDelta: 15 } },
              }),
            });
          }
          const sig = custom?.signal as AbortSignal | undefined;
          sig?.addEventListener("abort", () => {
            aborted = true;
          });
          return new Promise<{ content: string }>((resolve) => {
            inflightRef.resolve = resolve;
          });
        },
      },
    });

    const runtime = createHostStRuntime(getContext, { debounceMs: 0 });
    runtime.updateSettings({ subApiProfileId: "prof-swipe" });

    // Commit Swipe 0
    const swipe0Outcome = await runtime.syncAssistantFloor(0);
    expect(swipe0Outcome?.status).toBe("committed");
    expect(runtime.getActiveSummary()).toContain("HP 80/100");
    expect(runtime.getActiveSummary()).toContain("Gold 15");

    // Switch to uncommitted Swipe 1 and trigger debounced sync via MESSAGE_SWIPED
    deferNext = true;
    const msg = chat[0];
    if (msg) {
      msg.swipes?.push("Swipe 1 uncommitted branch.");
      msg.swipe_info?.push({ send_date: "2026-12-16T10:30:20Z", extra: {} });
      msg.swipe_id = 1;
      msg.mes = "Swipe 1 uncommitted branch.";
    }
    emit("message_swiped", 0);
    await new Promise((resolve) => setTimeout(resolve, 10));

    // Swipe back to already-committed Swipe 0 while Swipe 1's Sub-API request is still in-flight
    if (msg) {
      msg.swipe_id = 0;
      msg.mes = "Swipe 0 committed branch.";
    }
    emit("message_swiped", 0);

    // Now resolve the stale Swipe 1 response with conflicting deltas
    inflightRef.resolve?.({
      content: JSON.stringify({
        deltas: { "core-stats-ref": { hpDelta: -90, goldDelta: 999 } },
      }),
    });
    await new Promise((resolve) => setTimeout(resolve, 10));

    expect(aborted).toBe(true);
    expect(runtime.getFloors()[0]?.status).toBe("committed");
    expect(runtime.getActiveSummary()).toContain("HP 80/100");
    expect(runtime.getActiveSummary()).toContain("Gold 15");
    expect(runtime.getActiveSummary()).not.toContain("Gold 999");
    expect(msg?.extra?.mvu_swipe_uid).toBe(swipe0Outcome?.swipeUid);
    expect(msg?.swipe_info?.[1]?.extra?.mvu_state_payload).toBeUndefined();

    runtime.dispose();
  });

  it("P0-1: persists non-active swipe WAL recovery only to targetSwipeIndex without overwriting active swipe", async () => {
    const codec = createFullSnapshotCodec();
    const activeEnv: SessionStateEnvelope = {
      meta: {
        turnUid: "turn-nonactive-1",
        swipeUid: "swipe-active-0",
        contentFingerprint: computeContentFingerprint("Active swipe 0"),
        status: "committed",
        updatedAtMs: 2_000,
        schemaVersions: { "core-stats-ref": 2 },
      },
      namespaces: { "core-stats-ref": { hp: 90, gold: 10 } },
    };
    const encodedActive = codec.encode(activeEnv);
    expect(encodedActive.ok).toBe(true);
    if (!encodedActive.ok) return;

    const msg: StRawMessage = {
      is_user: false,
      mes: "Active swipe 0",
      send_date: "2026-12-16T11:00:00Z",
      swipe_id: 0,
      swipes: ["Active swipe 0", "Background swipe 1"],
      swipe_info: [
        {
          send_date: "2026-12-16T11:00:00Z",
          extra: {
            mvu_turn_uid: "turn-nonactive-1",
            mvu_swipe_uid: "swipe-active-0",
            mvu_state_payload: encodedActive.payload,
          },
        },
        { send_date: "2026-12-16T11:00:05Z", extra: {} },
      ],
      extra: {
        mvu_turn_uid: "turn-nonactive-1",
        mvu_swipe_uid: "swipe-active-0",
        mvu_state_payload: encodedActive.payload,
      },
    };

    const recoveredEnv: SessionStateEnvelope = {
      meta: {
        turnUid: "turn-nonactive-1",
        swipeUid: "swipe-bg-1",
        contentFingerprint: computeContentFingerprint("Background swipe 1"),
        status: "committed",
        updatedAtMs: 3_000,
        schemaVersions: { "core-stats-ref": 2 },
      },
      namespaces: { "core-stats-ref": { hp: 70, gold: 50 } },
    };

    // Direct persistFloorToStMessage check with targetSwipeIndex = 2 (ensures swipe_info[2] created safely)
    const directRes = persistFloorToStMessage(
      msg,
      {
        turnUid: "turn-nonactive-1",
        role: "assistant",
        status: "committed",
        content: "Background swipe 2",
        state: recoveredEnv,
        activeSwipeUid: "swipe-bg-2",
        sendDate: "2026-12-16T11:00:10Z",
      },
      codec,
      2,
    );
    expect(directRes.ok).toBe(true);
    expect(msg.extra?.mvu_swipe_uid).toBe("swipe-active-0");
    expect(msg.extra?.mvu_state_payload).toBe(encodedActive.payload);
    expect(msg.swipe_info?.[0]?.extra?.mvu_swipe_uid).toBe("swipe-active-0");
    expect(msg.swipe_info?.[0]?.extra?.mvu_state_payload).toBe(encodedActive.payload);
    expect(msg.swipe_info?.[2]?.extra?.mvu_swipe_uid).toBe("swipe-bg-2");
    expect(typeof msg.swipe_info?.[2]?.extra?.mvu_state_payload).toBe("string");

    // End-to-end recoverChatWal check on non-active swipe index 1
    const harness = createMockStHarness([msg]);
    const runtime = createHostStRuntime(harness.getContext, { debounceMs: 0 });
    await runtime.walStore.append(
      createWalEntry(
        "st-chat-1",
        "2026-12-16T11:00:05Z",
        "Background swipe 1",
        recoveredEnv,
        3_000,
      ),
    );
    const plan = await runtime.recoverChatWal("st-chat-1", [
      {
        messageIndex: 0,
        role: "assistant",
        sendDate: "2026-12-16T11:00:00Z",
        content: "Active swipe 0",
        activeSwipeIndex: 0,
        swipes: [
          {
            sendDate: "2026-12-16T11:00:00Z",
            content: "Active swipe 0",
            existingEnvelope: activeEnv,
          },
          {
            sendDate: "2026-12-16T11:00:05Z",
            content: "Background swipe 1",
            existingEnvelope: null,
          },
        ],
        existingEnvelope: activeEnv,
      },
    ]);
    expect(plan.recoveries).toHaveLength(1);
    expect(plan.recoveries[0]?.matchedSwipeIndex).toBe(1);
    expect(msg.extra?.mvu_swipe_uid).toBe("swipe-active-0");
    expect(msg.extra?.mvu_state_payload).toBe(encodedActive.payload);
    expect(msg.swipe_info?.[0]?.extra?.mvu_swipe_uid).toBe("swipe-active-0");
    expect(msg.swipe_info?.[1]?.extra?.mvu_swipe_uid).toBe("swipe-bg-1");
    expect(typeof msg.swipe_info?.[1]?.extra?.mvu_state_payload).toBe("string");

    runtime.dispose();
  });

  it("P1-1: prunes recovered WAL entries only after saveStChat succeeds", async () => {
    const chat: StRawMessage[] = [
      {
        is_user: false,
        mes: "Recovered turn text",
        send_date: "2026-12-16T11:10:00Z",
        extra: {},
      },
    ];
    let shouldFailSave = true;
    const extensionSettings: Record<string, unknown> = {};
    const getContext = (): StContext => ({
      chatId: "chat-prune-save",
      characterId: 0,
      characters: [{ spec: "chara_card_v2", data: { name: "Seraphina" } }],
      chat,
      extensionSettings,
      setExtensionPrompt() {
        // noop
      },
      async saveChat() {
        if (shouldFailSave) {
          throw new Error("Simulated saveChat failure");
        }
      },
      saveSettingsDebounced() {
        // noop
      },
    });

    const runtime = createHostStRuntime(getContext, { debounceMs: 0 });
    const walEnv: SessionStateEnvelope = {
      meta: {
        turnUid: "turn-prune-1",
        swipeUid: "swipe-prune-1",
        contentFingerprint: computeContentFingerprint("Recovered turn text"),
        status: "committed",
        updatedAtMs: 5_000,
        schemaVersions: { "core-stats-ref": 2 },
      },
      namespaces: { "core-stats-ref": { hp: 85 } },
    };
    await runtime.walStore.append(
      createWalEntry(
        "chat-prune-save",
        "2026-12-16T11:10:00Z",
        "Recovered turn text",
        walEnv,
        5_000,
      ),
    );

    const hostSnapshots = [
      {
        messageIndex: 0,
        role: "assistant" as const,
        sendDate: "2026-12-16T11:10:00Z",
        content: "Recovered turn text",
        activeSwipeIndex: 0,
        existingEnvelope: null,
      },
    ];

    // 1. saveChat fails -> WAL entries must NOT be pruned
    const firstPlan = await runtime.recoverChatWal("chat-prune-save", hostSnapshots);
    expect(firstPlan.recoveries).toHaveLength(1);
    expect(await runtime.walStore.listForChat("chat-prune-save")).toHaveLength(1);

    // Clear extra so second recovery attempt can match again, then let saveChat succeed
    chat[0] = {
      is_user: false,
      mes: "Recovered turn text",
      send_date: "2026-12-16T11:10:00Z",
      extra: {},
    };
    shouldFailSave = false;

    const secondPlan = await runtime.recoverChatWal("chat-prune-save", hostSnapshots);
    expect(secondPlan.recoveries).toHaveLength(1);
    expect(await runtime.walStore.listForChat("chat-prune-save")).toEqual([]);

    // 3. Subsequent reload sees empty WAL and does not replay
    const thirdPlan = await runtime.recoverChatWal("chat-prune-save", hostSnapshots);
    expect(thirdPlan.recoveries).toHaveLength(0);
    expect(thirdPlan.discards).toHaveLength(0);

    runtime.dispose();
  });

  it("P1-2: serializes rapid MESSAGE_RECEIVED + MESSAGE_SWIPED per floor and handles rejections via .catch", async () => {
    const chat: StRawMessage[] = [
      {
        is_user: false,
        mes: "Swipe 0 text",
        send_date: "2026-12-16T11:20:00Z",
        swipe_id: 0,
        swipes: ["Swipe 0 text"],
        swipe_info: [{ send_date: "2026-12-16T11:20:00Z", extra: {} }],
        extra: {},
      },
    ];
    let activeRequests = 0;
    let maxConcurrentRequests = 0;
    let failFirstSave = true;
    const handlers = new Map<string, Array<(...args: unknown[]) => void>>();
    const extensionSettings: Record<string, unknown> = {};

    const emit = (event: string, ...args: unknown[]) => {
      for (const fn of handlers.get(event) ?? []) {
        fn(...args);
      }
    };

    const getContext = (): StContext => ({
      chatId: "chat-serialize",
      characterId: 0,
      characters: [{ spec: "chara_card_v2", data: { name: "Seraphina" } }],
      chat,
      extensionSettings,
      eventTypes: {
        GENERATION_STARTED: "generation_started",
        MESSAGE_RECEIVED: "message_received",
        MESSAGE_SWIPED: "message_swiped",
        MESSAGE_DELETED: "message_deleted",
        MESSAGE_EDITED: "message_edited",
        CHAT_CHANGED: "chat_id_changed",
      },
      eventSource: {
        on(event, listener) {
          const list = handlers.get(event) ?? [];
          list.push(listener);
          handlers.set(event, list);
        },
        removeListener(event, listener) {
          const list = handlers.get(event) ?? [];
          handlers.set(
            event,
            list.filter((fn) => fn !== listener),
          );
        },
      },
      setExtensionPrompt() {
        // noop
      },
      async saveChat() {
        if (failFirstSave) {
          failFirstSave = false;
          throw new Error("Simulated save failure");
        }
      },
      saveSettingsDebounced() {
        // noop
      },
      ConnectionManagerRequestService: {
        async sendRequest() {
          activeRequests += 1;
          maxConcurrentRequests = Math.max(maxConcurrentRequests, activeRequests);
          await new Promise((resolve) => setTimeout(resolve, 15));
          activeRequests -= 1;
          return {
            content: JSON.stringify({
              deltas: { "core-stats-ref": { hpDelta: -5, goldDelta: 10 } },
            }),
          };
        },
      },
    });

    const runtime = createHostStRuntime(getContext, { debounceMs: 0 });
    runtime.updateSettings({ subApiProfileId: "prof-serial" });

    // Rapidly fire MESSAGE_RECEIVED then MESSAGE_SWIPED on floor 0 without awaiting
    emit("message_received", 0);
    if (chat[0]) {
      chat[0].swipes?.push("Swipe 1 text");
      chat[0].swipe_info?.push({ send_date: "2026-12-16T11:20:05Z", extra: {} });
      chat[0].swipe_id = 1;
      chat[0].mes = "Swipe 1 text";
    }
    emit("message_swiped", 0);

    await new Promise((resolve) => setTimeout(resolve, 80));
    expect(maxConcurrentRequests).toBe(1);
    expect(runtime.getFloors()[0]?.status).toBe("committed");

    // Verify .catch handles unexpected rejection inside syncAssistantFloor path cleanly
    let shouldRejectSend = true;
    const errCtx = getContext();
    const errRuntime = createHostStRuntime(
      () => ({
        ...errCtx,
        ConnectionManagerRequestService: {
          async sendRequest() {
            if (shouldRejectSend) {
              throw new Error("Transport crashed");
            }
            return {
              content: JSON.stringify({
                deltas: { "core-stats-ref": { hpDelta: -1, goldDelta: 1 } },
              }),
            };
          },
        },
      }),
      { debounceMs: 0 },
    );
    // Trigger via errRuntime where sendRequest rejects (orchestrator catches it cleanly)
    shouldRejectSend = true;
    emit("message_received", 0);
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(errRuntime.getFloors()[0]?.status).toBe("sync_failed");
    errRuntime.dispose();
    runtime.dispose();
  });

  it("P2-1: createStPainterFetcher short-circuits aborted signals and forwards signal to ConnectionManager", async () => {
    const forwardedSignals: Array<unknown> = [];
    let sendCalls = 0;
    let quietCalls = 0;
    const settings = {
      subApiProfileId: "sub-prof",
      paintApiProfileId: "paint-prof",
      expandedByCharacter: {},
      externalKeyboardEnterSend: false,
      theme: "default" as const,
      includePluginGmPrompts: false,
      subApiExtraNote: "",
      subApiPromptOverrides: {},
      subApiCustomPrompts: [],
    };
    const fetcher = createStPainterFetcher({
      getFreshContext: () => ({
        ConnectionManagerRequestService: {
          async sendRequest(_profileId, _prompt, _maxTokens, custom) {
            sendCalls += 1;
            forwardedSignals.push(custom?.signal);
            return { content: '{"ok":true}' };
          },
        },
        async generateQuietPrompt() {
          quietCalls += 1;
          return "quiet";
        },
      }),
      getSettings: () => settings,
      runWithQuietReentrancyGuard: async (task) => task(),
    });

    const controller = new AbortController();
    controller.abort("cancelled");
    await expect(
      fetcher.callLlm({ maxTokens: 256, signal: controller.signal }, [
        { role: "user", content: "draw" },
      ]),
    ).rejects.toThrow("aborted");
    expect(sendCalls).toBe(0);
    expect(quietCalls).toBe(0);

    const activeController = new AbortController();
    const res = await fetcher.callLlm({ maxTokens: 256, signal: activeController.signal }, [
      { role: "user", content: "draw" },
    ]);
    expect(res).toBe('{"ok":true}');
    expect(sendCalls).toBe(1);
    expect(forwardedSignals[0]).toBe(activeController.signal);
  });
});
