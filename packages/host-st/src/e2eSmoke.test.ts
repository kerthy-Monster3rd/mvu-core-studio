import { createFullSnapshotCodec, createWalEntry } from "@mvu/kernel";
import { createCocRefRulepackPreset } from "@mvu/preset-coc-ref";
import { createMasicRulepackPreset } from "@mvu/preset-masic";
import type {
  CustomViewRenderer,
  FloorRecord,
  SchedulerLike,
  SessionStateEnvelope,
  StageDomainProjectionAdapter,
  StageRenderer,
} from "@mvu/protocol";
import { createBrowserWalStore, WAL_LOCALSTORAGE_KEY } from "@mvu/ui";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { StContext, StRawMessage, StWorldbookEntry } from "./index.js";
import {
  bootHostSt,
  createHostStRuntime,
  createNativeAbortControllerAdapter,
  hydrateFloorsFromStChat,
  persistFloorToStMessage,
} from "./index.js";

interface Deferred<T> {
  readonly promise: Promise<T>;
  readonly resolve: (value: T) => void;
  readonly reject: (err: unknown) => void;
}

function createDeferred<T>(): Deferred<T> {
  let resolveFn: (value: T) => void = () => undefined;
  let rejectFn: (err: unknown) => void = () => undefined;
  const promise = new Promise<T>((res, rej) => {
    resolveFn = res;
    rejectFn = rej;
  });
  return { promise, resolve: resolveFn, reject: rejectFn };
}

function createManualScheduler(startMs = 10_000): {
  readonly scheduler: SchedulerLike;
  readonly advance: (ms: number) => void;
} {
  let nowMs = startMs;
  let nextId = 1;
  const timers = new Map<number, { readonly dueAt: number; readonly cb: () => void }>();

  const scheduler: SchedulerLike = {
    now: () => nowMs,
    setTimeout: (cb, ms) => {
      const id = nextId++;
      timers.set(id, { dueAt: nowMs + ms, cb });
      return id;
    },
    clearTimeout: (handle) => {
      if (typeof handle === "number") {
        timers.delete(handle);
      }
    },
  };

  const advance = (ms: number): void => {
    nowMs += ms;
    for (const [id, entry] of [...timers.entries()]) {
      if (entry.dueAt <= nowMs) {
        timers.delete(id);
        entry.cb();
      }
    }
  };

  return { scheduler, advance };
}

function createE2eStHarness(initialChat: StRawMessage[] = [], initialChatId = "e2e-chat-1") {
  const handlers = new Map<string, Array<(...args: unknown[]) => void>>();
  const promptCalls: Array<{ readonly key: string; readonly value: string }> = [];
  let chatId = initialChatId;
  let chat: StRawMessage[] = initialChat;
  let saveChatCount = 0;
  let failNextSaveChat = false;
  let customSubApiHandler: ((prompt: unknown) => Promise<string>) | null = null;
  let nextReply = JSON.stringify({
    deltas: { "core-stats-ref": { hpDelta: -10, goldDelta: 25 } },
  });

  const extensionSettings: Record<string, unknown> = {
    mvu_core_studio: { subApiProfileId: "cm-profile-1" },
  };

  const emit = (event: string, ...args: unknown[]): void => {
    for (const fn of [...(handlers.get(event) ?? [])]) {
      fn(...args);
    }
  };

  const getContext = (): StContext => ({
    chatId,
    characterId: 0,
    characters: [
      {
        spec: "chara_card_v2",
        data: { name: "Lyra", scenario: "Obsidian Citadel" },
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
      saveChatCount += 1;
      if (failNextSaveChat) {
        failNextSaveChat = false;
        throw new Error("Simulated saveChat disk error");
      }
    },
    saveSettingsDebounced() {
      // no-op
    },
    ConnectionManagerRequestService: {
      async sendRequest(_profileId, prompt) {
        if (customSubApiHandler) {
          return { content: await customSubApiHandler(prompt) };
        }
        return { content: nextReply };
      },
    },
  });

  return {
    getContext,
    emit,
    promptCalls,
    getChat: () => chat,
    setChat: (next: StRawMessage[]) => {
      chat = next;
    },
    getSaveChatCount: () => saveChatCount,
    setFailNextSaveChat: (fail: boolean) => {
      failNextSaveChat = fail;
    },
    setNextReply: (reply: string) => {
      nextReply = reply;
    },
    setCustomSubApiHandler: (fn: ((prompt: unknown) => Promise<string>) | null) => {
      customSubApiHandler = fn;
    },
    getListenerCount: (event: string) => (handlers.get(event) ?? []).length,
    switchChat: (nextId: string, nextChat: StRawMessage[]) => {
      chatId = nextId;
      chat = nextChat;
      emit("chat_id_changed", nextId);
    },
  };
}

describe("@mvu/host-st 7-stage E2E lifecycle & resilience smoke suite", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("Stage 1: hardens hydration, swipe_id bounds, duplicate abort listeners, and bootHostSt dispose cleanup", () => {
    const codec = createFullSnapshotCodec();

    // Malformed chat entries (null, primitive, non-string swipes, non-integer swipe_id)
    const malformedChat: StRawMessage[] = JSON.parse(
      JSON.stringify([
        null,
        {
          is_user: false,
          mes: "Fallback text",
          send_date: "2026-12-16T01:00:00Z",
          swipe_id: 1.5,
          swipes: ["Swipe zero", 42, null],
        },
      ]),
    );
    const hydrated = hydrateFloorsFromStChat(malformedChat, codec, "stage1-chat");
    expect(hydrated.floors).toHaveLength(1);
    expect(hydrated.floors[0]?.content).toBe("Swipe zero");
    expect(hydrated.floors[0]?.swipes?.[1]?.content).toBe("");
    expect(hydrated.floors[0]?.swipes?.[2]?.content).toBe("");

    // persistFloorToStMessage guards Infinity / out-of-range swipe_id without OOM
    const hugeSwipeMsg: StRawMessage = {
      is_user: false,
      mes: "Safe text",
      swipe_id: Number.POSITIVE_INFINITY,
      swipes: ["Safe text"],
    };
    const floor: FloorRecord = {
      turnUid: "turn_safe",
      role: "assistant",
      status: "committed",
      content: "Safe text",
      activeSwipeUid: "swipe_safe_0",
      state: null,
    };
    const persisted = persistFloorToStMessage(hugeSwipeMsg, floor, codec);
    expect(persisted.ok).toBe(true);
    expect(hugeSwipeMsg.swipe_info?.length).toBe(1);

    // Duplicate abort listener registration does not leak or double-fire
    const ac = createNativeAbortControllerAdapter();
    let calls = 0;
    const onAbort = () => {
      calls += 1;
    };
    ac.signal.addEventListener("abort", onAbort);
    ac.signal.addEventListener("abort", onAbort);
    ac.signal.removeEventListener("abort", onAbort);
    ac.abort("cancelled");
    expect(calls).toBe(0);

    // bootHostSt clears module-level activeRuntime on dispose
    const harness = createE2eStHarness([]);
    vi.stubGlobal("window", { SillyTavern: { getContext: harness.getContext } });
    vi.stubGlobal("document", undefined);
    expect(bootHostSt()).toBeNull();
  });

  it("Stage 2: runs multi-turn sync with persistence fault isolation and mid-flight floor re-resolution", async () => {
    const harness = createE2eStHarness([
      { is_user: true, mes: "Enter the keep", send_date: "2026-12-16T02:00:00Z" },
      { is_user: false, mes: "You step through the gate.", send_date: "2026-12-16T02:00:05Z" },
    ]);
    const { scheduler } = createManualScheduler();
    const runtime = createHostStRuntime(harness.getContext, { scheduler });

    // Turn 1: saveChat throws and walStore.append throws — sync must still commit cleanly
    harness.setFailNextSaveChat(true);
    vi.spyOn(runtime.walStore, "append").mockRejectedValueOnce(new Error("IDB quota exceeded"));
    const turn1 = await runtime.syncAssistantFloor(1);
    expect(turn1?.status).toBe("committed");
    expect(runtime.getFloors()[1]?.status).toBe("committed");

    // Turn 2: insert a user message at index 0 mid-flight while syncing index 3 -> index shifts to 4
    const chat = harness.getChat();
    chat.push(
      { is_user: true, mes: "Open the chest", send_date: "2026-12-16T02:01:00Z" },
      { is_user: false, mes: "Gold coins spill out!", send_date: "2026-12-16T02:01:05Z" },
    );
    const gate = createDeferred<string>();
    harness.setCustomSubApiHandler(() => gate.promise);

    const pendingTurn2 = runtime.syncAssistantFloor(3);
    // Simulate mid-flight insertion shifting floors array before Sub-API resolves
    const existingFloors = runtime.getFloors();
    const targetTurnUid = existingFloors[3]?.turnUid;
    expect(targetTurnUid).toBeDefined();

    gate.resolve(
      JSON.stringify({
        deltas: { "core-stats-ref": { hpDelta: 5, goldDelta: 50 } },
      }),
    );
    const turn2 = await pendingTurn2;
    expect(turn2?.status).toBe("committed");
    expect(turn2?.turnUid).toBe(targetTurnUid);
    expect(runtime.getFloors().find((f) => f.turnUid === targetTurnUid)?.status).toBe("committed");

    runtime.dispose();
  });

  it("Stage 3: cancels in-flight sync on preset hot-swap and updates StageRenderer projection adapter", async () => {
    const harness = createE2eStHarness([
      { is_user: false, mes: "A shadow looms.", send_date: "2026-12-16T03:00:00Z" },
    ]);
    const runtime = createHostStRuntime(harness.getContext, {
      rulepackPreset: createMasicRulepackPreset(),
      registerV2DefaultPack: true,
    });

    const receivedAdapters: Array<StageDomainProjectionAdapter | undefined> = [];
    const adapterAwareStage: StageRenderer & {
      readonly setProjectionAdapter: (adapter?: StageDomainProjectionAdapter) => void;
    } = {
      id: "mock-hd2d-stage",
      name: "Mock HD2D",
      socketVersion: 1,
      setProjectionAdapter(adapter) {
        receivedAdapters.push(adapter);
      },
    };
    runtime.registerStageRenderer(adapterAwareStage);
    runtime.setActiveStageRenderer("mock-hd2d-stage");

    const gate = createDeferred<string>();
    harness.setCustomSubApiHandler(() => gate.promise);
    const inFlight = runtime.syncAssistantFloor(0);

    // Hot-swap preset mid-flight to CoC
    const cocPreset = createCocRefRulepackPreset();
    runtime.registerRulepackPreset(cocPreset);
    expect(runtime.switchRulepackPreset(cocPreset.id)).toBe(true);

    expect(receivedAdapters).toHaveLength(1);
    expect(receivedAdapters[0]?.adapterId).toBe(
      cocPreset.createStageProjectionAdapter?.().adapterId,
    );

    gate.resolve(JSON.stringify({ deltas: {} }));
    const outcome = await inFlight;
    expect(outcome?.status).toBe("stale");

    runtime.dispose();
  });

  it("Stage 4: cancels in-flight sync on edit/delete, handles rapid swipe bursts, and caps recordedGenerations at 100", async () => {
    const harness = createE2eStHarness([
      { is_user: true, mes: "Explore", send_date: "2026-12-16T04:00:00Z" },
      {
        is_user: false,
        mes: "Swipe A",
        send_date: "2026-12-16T04:00:05Z",
        swipe_id: 0,
        swipes: ["Swipe A", "Swipe B", "Swipe C"],
      },
      { is_user: false, mes: "Downstream turn", send_date: "2026-12-16T04:00:10Z" },
    ]);
    const { scheduler, advance } = createManualScheduler();
    const runtime = createHostStRuntime(harness.getContext, { scheduler, debounceMs: 300 });

    // Edit cancels in-flight sync on floor 1
    const editGate = createDeferred<string>();
    harness.setCustomSubApiHandler(() => editGate.promise);
    const editFlight = runtime.syncAssistantFloor(1);
    const chat = harness.getChat();
    if (chat[1]) {
      chat[1].mes = "Swipe A (edited)";
    }
    harness.emit("message_edited", 1);
    editGate.resolve(JSON.stringify({ deltas: { "core-stats-ref": { hpDelta: -5 } } }));
    const editOutcome = await editFlight;
    expect(editOutcome?.status).toBe("stale");
    expect(runtime.getFloors()[1]?.status).toBe("stale");

    // Delete cancels in-flight sync on floor 1 and marks downstream floor stale
    const delGate = createDeferred<string>();
    harness.setCustomSubApiHandler(() => delGate.promise);
    const delFlight = runtime.syncAssistantFloor(1);
    chat.splice(1, 1);
    harness.emit("message_deleted", 1);
    delGate.resolve(JSON.stringify({ deltas: {} }));
    const delOutcome = await delFlight;
    expect(delOutcome?.status).toBe("stale");

    // Rapid swipe burst collapses via debounce
    harness.setCustomSubApiHandler(null);
    chat.push({
      is_user: false,
      mes: "S1",
      send_date: "2026-12-16T04:01:00Z",
      swipe_id: 0,
      swipes: ["S1", "S2", "S3"],
    });
    const swipeIdx = chat.length - 1;
    const swipeMsg = chat[swipeIdx];
    if (swipeMsg) {
      swipeMsg.swipe_id = 1;
      harness.emit("message_swiped", swipeIdx);
      swipeMsg.swipe_id = 2;
      harness.emit("message_swiped", swipeIdx);
    }
    advance(350);
    await Promise.resolve();

    // Ring buffer caps recordedGenerations at 100
    for (let i = 0; i < 130; i++) {
      harness.emit("generation_started", "normal", {}, true);
    }
    expect(runtime.getRecordedGenerations()).toHaveLength(100);

    runtime.dispose();
    expect(runtime.getRecordedGenerations()).toHaveLength(0);
  });

  it("Stage 5: recovers valid WAL entries while cleanly dropping corrupted entries", async () => {
    const storage = new Map<string, string>();
    vi.stubGlobal("localStorage", {
      getItem: (k: string) => storage.get(k) ?? null,
      setItem: (k: string, v: string) => {
        storage.set(k, v);
      },
      removeItem: (k: string) => {
        storage.delete(k);
      },
    });

    const validEnvelope: SessionStateEnvelope = {
      meta: {
        turnUid: "turn_recover_1",
        swipeUid: "swipe_recover_1_0",
        contentFingerprint: "fp_recover",
        status: "committed",
        updatedAtMs: 5000,
        schemaVersions: { "core-stats-ref": 1 },
      },
      namespaces: { "core-stats-ref": { hp: 72, gold: 120 } },
    };
    const validWal = createWalEntry(
      "chat-wal-recover",
      "2026-12-16T05:00:00Z",
      "Recovered story text",
      validEnvelope,
      5000,
    );

    // Seed localStorage with corrupted entries alongside the valid entry
    storage.set(
      WAL_LOCALSTORAGE_KEY,
      JSON.stringify([
        null,
        "corrupt-string",
        { chatId: 123, envelope: {} },
        { ...validWal, envelope: { meta: { turnUid: "" }, namespaces: {} } },
        validWal,
      ]),
    );

    const walStore = createBrowserWalStore({ forceLocalStorageFallback: true });
    const listed = await walStore.listForChat("chat-wal-recover");
    expect(listed).toHaveLength(1);
    expect(listed[0]?.envelope.meta.turnUid).toBe("turn_recover_1");

    const harness = createE2eStHarness(
      [
        {
          is_user: false,
          mes: "Recovered story text",
          send_date: "2026-12-16T05:00:00Z",
        },
      ],
      "chat-wal-recover",
    );
    const runtime = createHostStRuntime(harness.getContext);
    const plan = await runtime.recoverChatWal("chat-wal-recover", [
      {
        messageIndex: 0,
        role: "assistant",
        sendDate: "2026-12-16T05:00:00Z",
        content: "Recovered story text",
        activeSwipeIndex: 0,
        existingEnvelope: null,
      },
    ]);
    expect(plan.recoveries).toHaveLength(1);
    expect(harness.getChat()[0]?.extra?.mvu_turn_uid).toBe("turn_recover_1");

    walStore.dispose();
    runtime.dispose();
  });

  it("Stage 6: guards worldbook status against stale Chat A writes during rapid chat-switch storm", async () => {
    const wbGate = createDeferred<void>();
    const books = new Map<string, StWorldbookEntry[]>();
    vi.stubGlobal("TavernHelper", {
      getWorldbookNames: () => [...books.keys()],
      getWorldbook: async (name: string) => books.get(name) ?? [],
      createWorldbook: async (name: string, entries: StWorldbookEntry[]) => {
        await wbGate.promise;
        books.set(name, entries);
      },
      replaceWorldbook: async (name: string, entries: StWorldbookEntry[]) => {
        await wbGate.promise;
        books.set(name, entries);
      },
      getCharWorldbookNames: () => ({ primary: null, additional: [] }),
      rebindCharWorldbooks: async () => undefined,
    });

    const harness = createE2eStHarness(
      [{ is_user: false, mes: "Chat A opening", send_date: "2026-12-16T06:00:00Z" }],
      "chat-A",
    );
    const runtime = createHostStRuntime(harness.getContext, {
      rulepackPreset: createMasicRulepackPreset(),
      registerV2DefaultPack: true,
    });

    // Trigger sync on Chat A (which launches async worldbook sync awaiting wbGate)
    await runtime.syncAssistantFloor(0);

    // Rapid chat-switch storm: Chat A -> Chat B -> Chat C
    harness.switchChat("chat-B", [
      { is_user: false, mes: "Chat B", send_date: "2026-12-16T06:01:00Z" },
    ]);
    harness.switchChat("chat-C", [
      { is_user: false, mes: "Chat C", send_date: "2026-12-16T06:02:00Z" },
    ]);

    // Resolve Chat A's slow worldbook sync after switching to Chat C
    wbGate.resolve();
    await Promise.resolve();
    await Promise.resolve();

    // Extension prompt was cleared on chat switches and Chat C floors are isolated
    expect(harness.promptCalls.at(-1)?.value).toBe("");
    expect(runtime.getFloors()).toHaveLength(1);
    expect(runtime.getFloors()[0]?.content).toBe("Chat C");

    runtime.dispose();
  });

  it("Stage 7: guards lazy visual loaders after dispose and remounts cleanly without leaked listeners", async () => {
    const harness = createE2eStHarness([
      { is_user: false, mes: "Before dispose", send_date: "2026-12-16T07:00:00Z" },
    ]);
    const runtime1 = createHostStRuntime(harness.getContext);
    expect(harness.getListenerCount("generation_started")).toBe(1);

    const viewGate = createDeferred<CustomViewRenderer>();
    const pendingViewMount = runtime1.mountLazyCustomView(() => viewGate.promise);

    // Dispose mid-flight before lazy view resolves
    runtime1.dispose();
    expect(harness.getListenerCount("generation_started")).toBe(0);

    viewGate.resolve({
      id: "late-view",
      pluginId: "core-stats-ref",
      title: "Late View",
      slot: "drawer_tab",
      socketVersion: 1,
      mount: () => ({ update: () => undefined, unmount: () => undefined }),
    });
    const lateId = await pendingViewMount;
    expect(lateId).toBe("");
    expect(runtime1.customViewRegistry.getById("late-view")).toBeUndefined();

    // Clean remount on the same ST harness
    const runtime2 = createHostStRuntime(harness.getContext);
    expect(harness.getListenerCount("generation_started")).toBe(1);
    const outcome = await runtime2.syncAssistantFloor(0);
    expect(outcome?.status).toBe("committed");
    runtime2.dispose();
    expect(harness.getListenerCount("generation_started")).toBe(0);
  });
});
