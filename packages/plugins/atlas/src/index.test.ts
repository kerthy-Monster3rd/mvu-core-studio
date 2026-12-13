import { describe, expect, it } from "vitest";
import type {
  DeterministicRng,
  PluginExecutionContext,
  PluginReadContext,
  WorldDomainSnapshot
} from "@mvu/protocol";
import {
  cleanCharKeywords,
  createAtlasPlugin,
  extractLocationKeywords,
  findFreeCoord,
  inferBiome,
  MAX_CHRONICLE_PER_CHAR,
  parseCharacterCardText,
  validateAtlasDelta
} from "./index.js";

const TEST_WORLD: WorldDomainSnapshot = {
  worldId: "w-test",
  characterId: "char-test",
  loreEntries: []
};

function makeReadCtx(): PluginReadContext {
  return {
    world: TEST_WORLD,
    activeRealm: null,
    logicalClock: { turn: 1, elapsedHours: 0, elapsedMinutes: 0 },
    readNamespace: () => undefined
  };
}

function makeExecCtx(turn = 1): PluginExecutionContext {
  const rng: DeterministicRng = {
    nextFloat: () => 0.5,
    nextInt: (min: number) => min,
    rollDice: (count: number) => Array.from({ length: count }, () => 1),
    pick: <T,>(items: readonly T[]): T => items[0] as T
  };
  return {
    ...makeReadCtx(),
    logicalClock: { turn, elapsedHours: 0, elapsedMinutes: 0 },
    turnUid: `turn_${turn}`,
    swipeUid: `swipe_${turn}`,
    actionSeq: turn,
    rng
  };
}

describe("@mvu/plugin-atlas", () => {
  it("infers all 8 biomes and allocates non-overlapping deterministic coordinates", () => {
    expect(inferBiome("旧城区·地下隧道")).toBe("metro");
    expect(inferBiome("白银王宫·北哨塔")).toBe("castle");
    expect(inferBiome("迷雾森林·古树林")).toBe("forest");
    expect(inferBiome("灰烬港·锈锚码头")).toBe("port");
    expect(inferBiome("星陨神殿·古代祭坛")).toBe("ruin");
    expect(inferBiome("霜脊雪山·鹰嘴悬崖")).toBe("mountain");
    expect(inferBiome("晨曦镇·集市广场")).toBe("town");
    expect(inferBiome("无名碑石")).toBe("landmark");

    const plugin = createAtlasPlugin();
    let state = plugin.initialState();
    const coords = new Set<string>();
    for (let i = 0; i < 20; i++) {
      state = plugin.reduce(
        state,
        {
          location: `苍穹域·哨所${i}`,
          time: `Day 1 ${String(i).padStart(2, "0")}:00`,
          locationSummary: `第 ${i} 号探索点`,
          inCombat: i === 5
        },
        TEST_WORLD
      );
    }

    const nodes = Object.values(state.nodes);
    expect(nodes).toHaveLength(20);
    for (const n of nodes) {
      const key = `${n.x},${n.y}`;
      expect(coords.has(key)).toBe(false);
      coords.add(key);
    }
    expect(state.edges).toHaveLength(19);
    expect(state.nodes["苍穹域·哨所5"]?.danger).toBe("danger");
    expect(state.nodes["苍穹域·哨所4"]?.danger).toBe("normal");
    expect(state.currentLocation).toBe("苍穹域·哨所19");

    // findFreeCoord directly respects occupied origin
    const free = findFreeCoord({ x: 0, y: 0 }, "测试点", {
      a: { x: 0, y: 0 }
    });
    expect(`${free.x},${free.y}`).not.toBe("0,0");
  });

  it("filters generic location and character keywords and skips generic-only codex entries", () => {
    expect(extractLocationKeywords("大厅")).toEqual([]);
    expect(extractLocationKeywords("森林")).toEqual([]);
    expect(extractLocationKeywords("灰烬港·锈锚酒馆")).toEqual([
      "灰烬港·锈锚酒馆",
      "锈锚酒馆"
    ]);

    expect(
      cleanCharKeywords(["守卫", "神秘人", "银月剑圣", "艾琳"], "【精英】艾琳(游侠)")
    ).toEqual(["艾琳", "银月剑圣"]);

    const plugin = createAtlasPlugin();
    let state = plugin.initialState();
    state = plugin.reduce(state, { location: "大厅" }, TEST_WORLD);
    state = plugin.reduce(
      state,
      {
        location: "灰烬港·锈锚酒馆",
        locationSummary: "海盗与情报贩聚集的昏暗酒馆",
        inCombat: true
      },
      TEST_WORLD
    );

    const codex = plugin.buildCodexEntries?.(state, makeReadCtx()) ?? [];
    expect(codex.some(e => e.id === "atlas:loc:大厅")).toBe(false);
    const tavernEntry = codex.find(e => e.id === "atlas:loc:灰烬港·锈锚酒馆");
    expect(tavernEntry).toBeDefined();
    expect(tavernEntry?.content).toContain("[LOC_DOSSIER // 灰烬港·锈锚酒馆]");
    expect(tavernEntry?.content).toContain("[曾发生交锋]");
    expect(tavernEntry?.keys).toContain("锈锚酒馆");
  });

  it("parses <character> micro-carving cards, absorbs pendingLore, and caps chronicle", () => {
    const rawCard = [
      "- **目标**：【友方】林雪薇（炼金师）",
      "- **触发词**：雪薇, 守卫, 苍蓝药师",
      "- 阵营：灰烬港商会",
      "- 特征：银发、左眼戴单边棱镜"
    ].join("\n");
    const parsed = parseCharacterCardText(rawCard);
    expect(parsed.name).toBe("林雪薇");
    expect(parsed.keywords).toEqual(["林雪薇", "雪薇", "苍蓝药师"]);

    const plugin = createAtlasPlugin();
    let state = plugin.initialState();

    // Append lore BEFORE character is registered -> queues into pendingLore
    state = plugin.reduce(
      state,
      {
        loreEvents: [
          { name: "雪薇", text: "在码头暗中递出解毒剂", time: "Day 1 20:00" }
        ]
      },
      TEST_WORLD
    );
    expect(state.pendingLore["雪薇"]).toHaveLength(1);
    expect(Object.keys(state.roster)).toHaveLength(0);

    // Register character via rawCard -> absorbs pendingLore via unique substring match
    state = plugin.reduce(
      state,
      {
        characters: [{ rawCard }]
      },
      TEST_WORLD
    );
    expect(state.pendingLore["雪薇"]).toBeUndefined();
    const char = state.roster["林雪薇"];
    expect(char).toBeDefined();
    expect(char?.chronicle).toHaveLength(1);
    expect(char?.chronicle[0]?.text).toBe("在码头暗中递出解毒剂");

    // Append more lore beyond cap -> capped at MAX_CHRONICLE_PER_CHAR (6)
    const extraLore = Array.from({ length: 8 }, (_, idx) => ({
      name: "林雪薇",
      text: `后续事件 ${idx + 1}`,
      time: `Day 2 0${idx}:00`
    }));
    state = plugin.reduce(state, { loreEvents: extraLore }, TEST_WORLD);
    expect(state.roster["林雪薇"]?.chronicle).toHaveLength(MAX_CHRONICLE_PER_CHAR);
    expect(state.roster["林雪薇"]?.chronicle[MAX_CHRONICLE_PER_CHAR - 1]?.text).toBe(
      "后续事件 8"
    );

    // Codex entry includes dossier and recent chronicle
    const codex = plugin.buildCodexEntries?.(state, makeReadCtx()) ?? [];
    const charEntry = codex.find(e => e.id === "atlas:char:林雪薇");
    expect(charEntry).toBeDefined();
    expect(charEntry?.content).toContain("[CHAR_DOSSIER // 林雪薇]");
    expect(charEntry?.content).toContain("【近期经历】");
    expect(charEntry?.keys).toContain("苍蓝药师");
  });

  it("supports 0-token actions, lock protection, domain events, and native immutable rollback", () => {
    const plugin = createAtlasPlugin();
    const ctx = makeExecCtx(1);
    const s0 = plugin.initialState();

    const r1 = plugin.handleAction?.(
      s0,
      "travel_to",
      { location: "白银城·南门", summary: "守备森严的石门", time: "Day 1 08:00" },
      ctx
    );
    expect(r1 && !r1.rejected).toBe(true);
    if (!r1 || r1.rejected) return;
    const s1 = r1.nextState;

    // Combat event upgrades current location danger
    const rCombat = plugin.handleEvent?.(
      s1,
      {
        eventId: "ev_1",
        sourcePluginId: "d20-combat",
        hop: 0,
        type: "combat.closed",
        payload: {}
      },
      ctx
    );
    expect(rCombat && !rCombat.rejected).toBe(true);
    if (!rCombat || rCombat.rejected) return;
    const s2 = rCombat.nextState;
    expect(s2.nodes["白银城·南门"]?.danger).toBe("danger");
    // Immutable check: s1 is untouched (native rollback requires zero pruneGhost)
    expect(s1.nodes["白银城·南门"]?.danger).toBe("normal");

    // Lock prevents removal
    const rLock = plugin.handleAction?.(
      s2,
      "toggle_location_lock",
      { location: "白银城·南门" },
      ctx
    );
    expect(rLock && !rLock.rejected).toBe(true);
    if (!rLock || rLock.rejected) return;
    const rDelLocked = plugin.handleAction?.(
      rLock.nextState,
      "remove_location",
      { location: "白银城·南门" },
      ctx
    );
    expect(rDelLocked?.rejected).toBe(true);

    // Panel renders overview + locations
    const panel = plugin.buildDeclarativePanel?.(rLock.nextState, makeReadCtx());
    expect(panel?.pluginId).toBe("atlas");
    expect(panel?.sections.length).toBeGreaterThanOrEqual(2);
  });

  it("validates delta strictly and rejects malformed inputs", () => {
    expect(validateAtlasDelta(null).ok).toBe(false);
    expect(validateAtlasDelta({ danger: "extreme" }).ok).toBe(false);
    expect(validateAtlasDelta({ characters: [{ name: "" }] }).ok).toBe(false);
    expect(
      validateAtlasDelta({
        location: "星港·维修坞",
        inCombat: false,
        loreEvents: [{ name: "凯恩", text: "修复了引擎核心" }]
      }).ok
    ).toBe(true);
  });
});
