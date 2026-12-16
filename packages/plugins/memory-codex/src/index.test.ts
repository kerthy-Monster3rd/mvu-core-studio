import { describe, expect, it } from "vitest";
import type {
  DeterministicRng,
  PluginExecutionContext,
  PluginReadContext,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import { createMemoryCodexPlugin, MAX_MEMORY_RECORDS, validateMemoryCodexDelta } from "./index.js";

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

  it("evicts oldest non-pinned lowest-importance records when exceeding cap", () => {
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
  });

  it("supports 0-token actions, realm isolation, and cross-plugin event precipitation", () => {
    const plugin = createMemoryCodexPlugin();
    const s0 = plugin.initialState();

    const added = plugin.handleAction?.(
      s0,
      "add_memory",
      {
        title: "副本密约",
        summary: "仅在赛博副本内有效的协议",
        keywords: ["密约"],
        realmScoped: true,
      },
      makeExecCtx(2, "realm_cyber"),
    );
    expect(added && !added.rejected).toBe(true);
    if (!added || added.rejected) return;

    // Not visible in hub (null realm), visible in realm_cyber
    const hubCodex = plugin.buildCodexEntries?.(added.nextState, makeReadCtx()) ?? [];
    expect(hubCodex).toHaveLength(0);
    const realmCodex =
      plugin.buildCodexEntries?.(added.nextState, makeReadCtx("realm_cyber")) ?? [];
    expect(realmCodex.length).toBeGreaterThanOrEqual(1);

    // Cross-plugin event precipitation
    const evOut = plugin.handleEvent?.(
      added.nextState,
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

    // Panel renders cleanly
    const panel = plugin.buildDeclarativePanel?.(evOut.nextState, makeReadCtx());
    expect(panel?.pluginId).toBe("memory-codex");
  });

  it("validates delta strictly", () => {
    expect(validateMemoryCodexDelta(null).ok).toBe(false);
    expect(validateMemoryCodexDelta({ recentWindow: 99 }).ok).toBe(false);
    expect(validateMemoryCodexDelta({ entries: [{ title: "", summary: "x" }] }).ok).toBe(false);
    expect(
      validateMemoryCodexDelta({
        recentWindow: 5,
        entries: [{ title: "标题", summary: "摘要", importance: 3 }],
      }).ok,
    ).toBe(true);
  });
});
