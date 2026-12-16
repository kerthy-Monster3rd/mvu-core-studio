import { describe, expect, it } from "vitest";
import type {
  DeterministicRng,
  PluginExecutionContext,
  PluginReadContext,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import {
  createMemoryCodexPlugin,
  MAX_MEMORY_RECORDS,
  MAX_RECENT_WINDOW,
  MIN_RECENT_WINDOW,
  validateMemoryCodexDelta,
} from "./index.js";

const TEST_WORLD: WorldDomainSnapshot = {
  worldId: "w-mem",
  characterId: "char-mem",
  loreEntries: [],
};

function makeReadCtx(realmId?: string): PluginReadContext {
  return {
    world: TEST_WORLD,
    activeRealm: realmId
      ? { realmId, name: `Realm ${realmId}`, kind: "realm", createdAtMs: 0 }
      : null,
    logicalClock: { turn: 5, elapsedHours: 1, elapsedMinutes: 0 },
    readNamespace: () => undefined,
  };
}

function makeExecCtx(turn = 1, realmId?: string): PluginExecutionContext {
  const rng: DeterministicRng = {
    nextFloat: () => 0.25,
    nextInt: (min: number) => min,
    rollDice: (count: number) => Array.from({ length: count }, () => 1),
    pick: <T>(items: readonly T[]): T => items[0] as T,
  };
  return {
    ...makeReadCtx(realmId),
    logicalClock: { turn, elapsedHours: 0, elapsedMinutes: 0 },
    turnUid: `turn_${turn}`,
    swipeUid: `swipe_${turn}`,
    actionSeq: turn,
    rng,
  };
}

describe("@mvu/plugin-memory-codex", () => {
  it("precipitates turn summaries and emits recent-window + keyword/pinned codex entries", () => {
    const plugin = createMemoryCodexPlugin();
    let state = plugin.initialState();

    // Add 6 memories (default recentWindow = 4)
    for (let i = 1; i <= 6; i++) {
      const out = plugin.reduceV2?.(
        state,
        {
          entries: [
            {
              title: `事件${i}`,
              summary: `第 ${i} 回合的关键剧情摘要`,
              keywords: [`线索${i}`, "灰烬港"],
              importance: i === 1 ? 3 : 2,
              pinned: i === 2,
            },
          ],
        },
        makeExecCtx(i),
      );
      if (out && "nextState" in out && !out.rejected) {
        state = out.nextState;
      }
    }

    expect(state.records).toHaveLength(6);
    const codex = plugin.buildCodexEntries?.(state, makeReadCtx()) ?? [];

    // Recent digest alwaysOn with latest 4 entries (事件3..事件6)
    const recentEntry = codex.find((e) => e.id === "memory-codex:recent-window");
    expect(recentEntry?.alwaysOn).toBe(true);
    expect(recentEntry?.content).toContain("事件6");
    expect(recentEntry?.content).toContain("事件3");
    expect(recentEntry?.content).not.toContain("事件1");

    // Older entry 事件1 is emitted as selective keyword entry
    const oldEntry = codex.find((e) => e.content.includes("事件1"));
    expect(oldEntry).toBeDefined();
    expect(oldEntry?.alwaysOn).toBe(false);
    expect(oldEntry?.keys).toContain("线索1");

    // Pinned entry 事件2 is alwaysOn
    const pinnedEntry = codex.find((e) => e.content.includes("事件2"));
    expect(pinnedEntry?.alwaysOn).toBe(true);
  });

  it("evicts oldest non-pinned lowest-importance records and falls back to oldest when all pinned", () => {
    const plugin = createMemoryCodexPlugin();
    let state = plugin.initialState();

    // Insert a pinned important record first
    state = plugin.reduce(
      state,
      {
        entries: [
          {
            id: "core_oath",
            title: "核心誓约",
            summary: "绝不可遗忘的主线誓言",
            importance: 3,
            pinned: true,
          },
        ],
      },
      TEST_WORLD,
    );

    // Fill beyond MAX_MEMORY_RECORDS with importance 1 entries
    for (let i = 0; i < MAX_MEMORY_RECORDS + 5; i++) {
      state = plugin.reduce(
        state,
        {
          entries: [
            {
              title: `日常${i}`,
              summary: `琐碎记录 ${i}`,
              importance: 1,
            },
          ],
        },
        TEST_WORLD,
      );
    }

    expect(state.records).toHaveLength(MAX_MEMORY_RECORDS);
    expect(state.records.some((r) => r.id === "core_oath")).toBe(true);
    // Earliest low-importance record 日常0 was evicted
    expect(state.records.some((r) => r.title === "日常0")).toBe(false);

    // When ALL records are pinned, eviction falls back to dropping the oldest record (index 0)
    let allPinnedState = plugin.initialState();
    for (let i = 0; i < MAX_MEMORY_RECORDS + 2; i++) {
      allPinnedState = plugin.reduce(
        allPinnedState,
        {
          entries: [
            {
              id: `pin_${i}`,
              title: `置顶${i}`,
              summary: `置顶摘要${i}`,
              importance: 3,
              pinned: true,
            },
          ],
        },
        TEST_WORLD,
      );
    }
    expect(allPinnedState.records).toHaveLength(MAX_MEMORY_RECORDS);
    expect(allPinnedState.records.some((r) => r.id === "pin_0")).toBe(false);
    expect(allPinnedState.records.some((r) => r.id === "pin_1")).toBe(false);
    expect(allPinnedState.records.some((r) => r.id === `pin_${MAX_MEMORY_RECORDS + 1}`)).toBe(true);
  });

  it("upserts entries by explicit id or identical title+summary and clamps recentWindow", () => {
    const plugin = createMemoryCodexPlugin();
    let state = plugin.initialState();

    // Blank title or summary is ignored
    state = plugin.reduce(state, { entries: [{ title: "  ", summary: "x" }] }, TEST_WORLD);
    expect(state.records).toHaveLength(0);

    // Insert initial entry + update recentWindow via reduce and reduceV2
    state = plugin.reduce(
      state,
      {
        recentWindow: 99,
        entries: [
          {
            id: "mem_custom",
            title: "密室线索",
            summary: "发现暗格钥匙",
            keywords: ["暗格"],
            importance: 2,
            pinned: false,
          },
        ],
      },
      TEST_WORLD,
    );
    expect(state.recentWindow).toBe(MAX_RECENT_WINDOW);
    expect(state.records).toHaveLength(1);

    // Upsert by same explicit id updates metadata in place without growing count
    const upsertedById = plugin.reduceV2?.(
      state,
      {
        recentWindow: 0,
        entries: [
          {
            id: "mem_custom",
            title: "密室线索",
            summary: "发现暗格钥匙",
            time: "Day 2",
            keywords: ["暗格", "钥匙"],
            importance: 3,
            pinned: true,
          },
        ],
      },
      makeExecCtx(4),
    );
    expect(upsertedById && "nextState" in upsertedById && !upsertedById.rejected).toBe(true);
    if (!upsertedById || !("nextState" in upsertedById) || upsertedById.rejected) return;
    state = upsertedById.nextState;
    expect(state.recentWindow).toBe(MIN_RECENT_WINDOW);
    expect(state.records).toHaveLength(1);
    expect(state.records[0]?.importance).toBe(3);
    expect(state.records[0]?.pinned).toBe(true);
    expect(state.records[0]?.time).toBe("Day 2");
    expect(state.records[0]?.keywords).toContain("钥匙");

    // Upsert by matching (title + summary) without id keeps existing keywords/pinned when omitted
    state = plugin.reduce(
      state,
      {
        entries: [{ title: "密室线索", summary: "发现暗格钥匙", time: "Day 3" }],
      },
      TEST_WORLD,
    );
    expect(state.records).toHaveLength(1);
    expect(state.records[0]?.time).toBe("Day 3");
    expect(state.records[0]?.pinned).toBe(true);
    expect(plugin.formatSummary(state)).toContain("密室线索");
  });

  it("supports 0-token actions, pin/remove guards, realm isolation, and cross-plugin event precipitation", () => {
    const plugin = createMemoryCodexPlugin();
    const ctx = makeExecCtx(2, "realm_cyber");
    const s0 = plugin.initialState();

    // Reject empty add_memory
    expect(
      plugin.handleAction?.(s0, "add_memory", { title: "", summary: "x" }, ctx)?.rejected,
    ).toBe(true);

    const added = plugin.handleAction?.(
      s0,
      "add_memory",
      {
        title: "副本密约",
        summary: "仅在赛博副本内有效的协议",
        keywords: ["密约"],
        realmScoped: true,
      },
      ctx,
    );
    expect(added && !added.rejected).toBe(true);
    if (!added || added.rejected) return;
    let state = added.nextState;
    const addedId = state.records[0]?.id ?? "";

    // Not visible in hub (null realm), visible in realm_cyber
    const hubCodex = plugin.buildCodexEntries?.(state, makeReadCtx()) ?? [];
    expect(hubCodex).toHaveLength(0);
    const realmCodex = plugin.buildCodexEntries?.(state, makeReadCtx("realm_cyber")) ?? [];
    expect(realmCodex.length).toBeGreaterThanOrEqual(1);

    // toggle_pin + remove_memory guards
    expect(plugin.handleAction?.(state, "toggle_pin", { id: "missing" }, ctx)?.rejected).toBe(true);
    expect(plugin.handleAction?.(state, "remove_memory", { id: "missing" }, ctx)?.rejected).toBe(
      true,
    );

    const pinnedOut = plugin.handleAction?.(state, "toggle_pin", { id: addedId }, ctx);
    expect(pinnedOut && !pinnedOut.rejected).toBe(true);
    if (!pinnedOut || pinnedOut.rejected) return;
    state = pinnedOut.nextState;
    expect(state.records[0]?.pinned).toBe(true);

    // Pinned record cannot be removed
    expect(plugin.handleAction?.(state, "remove_memory", { id: addedId }, ctx)?.rejected).toBe(
      true,
    );

    // Unpin then remove succeeds
    const unpinnedOut = plugin.handleAction?.(state, "toggle_pin", { id: addedId }, ctx);
    expect(unpinnedOut && !unpinnedOut.rejected).toBe(true);
    if (!unpinnedOut || unpinnedOut.rejected) return;
    const removedOut = plugin.handleAction?.(
      unpinnedOut.nextState,
      "remove_memory",
      { id: addedId },
      ctx,
    );
    expect(removedOut && !removedOut.rejected).toBe(true);
    if (!removedOut || removedOut.rejected) return;
    expect(removedOut.nextState.records).toHaveLength(0);

    // set_recent_window validation & clamping
    expect(
      plugin.handleAction?.(state, "set_recent_window", { recentWindow: Number.NaN }, ctx)
        ?.rejected,
    ).toBe(true);
    const winOut = plugin.handleAction?.(state, "set_recent_window", { recentWindow: 7 }, ctx);
    expect(winOut && !winOut.rejected).toBe(true);
    if (winOut && !winOut.rejected) {
      expect(winOut.nextState.recentWindow).toBe(7);
    }

    // Unknown action rejects
    expect(plugin.handleAction?.(state, "unknown_action", {}, ctx)?.rejected).toBe(true);

    // Cross-plugin event precipitation: memory.record + mvu.baseline.collapsed + ignored/unknown
    const recEv = plugin.handleEvent?.(
      state,
      {
        eventId: "ev_rec",
        sourcePluginId: "atlas",
        hop: 0,
        type: "memory.record",
        payload: {
          title: "港湾伏击",
          summary: "遭遇黑帆海盗埋伏",
          keywords: "海盗, 伏击",
          importance: 3,
          pinned: true,
        },
      },
      makeExecCtx(3),
    );
    expect(recEv && !recEv.rejected).toBe(true);
    if (!recEv || recEv.rejected) return;
    state = recEv.nextState;
    expect(state.records.some((r) => r.title === "港湾伏击")).toBe(true);

    const recEvBlank = plugin.handleEvent?.(
      state,
      {
        eventId: "ev_rec_blank",
        sourcePluginId: "atlas",
        hop: 0,
        type: "memory.record",
        payload: { title: " ", summary: "" },
      },
      makeExecCtx(3),
    );
    expect(recEvBlank && !recEvBlank.rejected && recEvBlank.nextState).toBe(state);

    const evOut = plugin.handleEvent?.(
      state,
      {
        eventId: "ev_b1",
        sourcePluginId: "mvu-base",
        hop: 0,
        type: "mvu.baseline.collapsed",
        payload: { displayName: "理智" },
      },
      makeExecCtx(3),
    );
    expect(evOut && !evOut.rejected).toBe(true);
    if (!evOut || evOut.rejected) return;
    expect(evOut.nextState.records.some((r) => r.title.includes("理智"))).toBe(true);

    const evFallbackKey = plugin.handleEvent?.(
      evOut.nextState,
      {
        eventId: "ev_b2",
        sourcePluginId: "mvu-base",
        hop: 0,
        type: "mvu.baseline.collapsed",
        payload: { key: "sanity" },
      },
      makeExecCtx(4),
    );
    expect(evFallbackKey && !evFallbackKey.rejected).toBe(true);
    if (evFallbackKey && !evFallbackKey.rejected) {
      expect(evFallbackKey.nextState.records.some((r) => r.title.includes("sanity"))).toBe(true);
    }

    const evUnknown = plugin.handleEvent?.(
      evOut.nextState,
      {
        eventId: "ev_other",
        sourcePluginId: "other",
        hop: 0,
        type: "unrelated.event",
        payload: {},
      },
      makeExecCtx(4),
    );
    expect(evUnknown && !evUnknown.rejected && evUnknown.nextState).toBe(evOut.nextState);

    // Panel renders cleanly
    const panel = plugin.buildDeclarativePanel?.(evOut.nextState, makeReadCtx());
    expect(panel?.pluginId).toBe("memory-codex");
  });

  it("migrates legacy/malformed memory snapshots safely", () => {
    const plugin = createMemoryCodexPlugin();
    expect(plugin.migrate(null, 0)).toEqual(plugin.initialState());

    const migrated = plugin.migrate(
      {
        recentWindow: 100,
        nextSeq: 50,
        records: [
          "bad-item",
          { title: "", summary: "missing title" },
          {
            title: "旧档记忆",
            summary: "来自旧版本存档",
            turn: -5,
            keywords: ["旧档", 123],
            importance: 99,
            pinned: true,
            realmId: "realm_alpha",
          },
        ],
      },
      0,
    );

    expect(migrated.recentWindow).toBe(MAX_RECENT_WINDOW);
    expect(migrated.nextSeq).toBe(50);
    expect(migrated.records).toHaveLength(1);
    expect(migrated.records[0]?.id).toBe("mem_1");
    expect(migrated.records[0]?.turn).toBe(0);
    expect(migrated.records[0]?.importance).toBe(2);
    expect(migrated.records[0]?.pinned).toBe(true);
    expect(migrated.records[0]?.realmId).toBe("realm_alpha");
  });

  it("validates delta strictly", () => {
    expect(validateMemoryCodexDelta(null).ok).toBe(false);
    expect(validateMemoryCodexDelta({ recentWindow: 99 }).ok).toBe(false);
    expect(validateMemoryCodexDelta({ entries: [{ title: "", summary: "x" }] }).ok).toBe(false);
    expect(validateMemoryCodexDelta({ entries: "not-array" }).ok).toBe(false);
    expect(
      validateMemoryCodexDelta({ entries: [{ title: "a", summary: "b", importance: 9 }] }).ok,
    ).toBe(false);
    expect(
      validateMemoryCodexDelta({
        recentWindow: 5,
        entries: [{ title: "标题", summary: "摘要", importance: 3 }],
      }).ok,
    ).toBe(true);
  });
});
