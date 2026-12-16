import { describe, expect, it } from "vitest";
import type {
  DeterministicRng,
  PluginExecutionContext,
  PluginReadContext,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import {
  cleanCharKeywords,
  createAtlasPlugin,
  extractLocationKeywords,
  findFreeCoord,
  inferBiome,
  MAX_ATLAS_EDGES,
  MAX_ATLAS_NODES,
  MAX_CHRONICLE_PER_CHAR,
  MAX_PENDING_LORE_KEYS,
  MAX_ROSTER_CHARS,
  parseCharacterCardText,
  validateAtlasDelta,
} from "./index.js";

const TEST_WORLD: WorldDomainSnapshot = {
  worldId: "w-test",
  characterId: "char-test",
  loreEntries: [],
};

function makeReadCtx(): PluginReadContext {
  return {
    world: TEST_WORLD,
    activeRealm: null,
    logicalClock: { turn: 1, elapsedHours: 0, elapsedMinutes: 0 },
    readNamespace: () => undefined,
  };
}

function makeExecCtx(turn = 1): PluginExecutionContext {
  const rng: DeterministicRng = {
    nextFloat: () => 0.5,
    nextInt: (min: number) => min,
    rollDice: (count: number) => Array.from({ length: count }, () => 1),
    pick: <T>(items: readonly T[]): T => items[0] as T,
  };
  return {
    ...makeReadCtx(),
    logicalClock: { turn, elapsedHours: 0, elapsedMinutes: 0 },
    turnUid: `turn_${turn}`,
    swipeUid: `swipe_${turn}`,
    actionSeq: turn,
    rng,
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
          inCombat: i === 5,
        },
        TEST_WORLD,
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
    expect(state.nodes.苍穹域·哨所5?.danger).toBe("danger");
    expect(state.nodes.苍穹域·哨所4?.danger).toBe("normal");
    expect(state.currentLocation).toBe("苍穹域·哨所19");

    // findFreeCoord directly respects occupied origin
    const free = findFreeCoord({ x: 0, y: 0 }, "测试点", {
      a: { x: 0, y: 0 },
    });
    expect(`${free.x},${free.y}`).not.toBe("0,0");
  });

  it("filters generic location and character keywords and skips generic-only codex entries", () => {
    expect(extractLocationKeywords("大厅")).toEqual([]);
    expect(extractLocationKeywords("森林")).toEqual([]);
    expect(extractLocationKeywords("灰烬港·锈锚酒馆")).toEqual(["灰烬港·锈锚酒馆", "锈锚酒馆"]);

    expect(cleanCharKeywords(["守卫", "神秘人", "银月剑圣", "艾琳"], "【精英】艾琳(游侠)")).toEqual(
      ["艾琳", "银月剑圣"],
    );

    const plugin = createAtlasPlugin();
    let state = plugin.initialState();
    state = plugin.reduce(state, { location: "大厅" }, TEST_WORLD);
    state = plugin.reduce(
      state,
      {
        location: "灰烬港·锈锚酒馆",
        locationSummary: "海盗与情报贩聚集的昏暗酒馆",
        inCombat: true,
      },
      TEST_WORLD,
    );

    const codex = plugin.buildCodexEntries?.(state, makeReadCtx()) ?? [];
    expect(codex.some((e) => e.id === "atlas:loc:大厅")).toBe(false);
    const tavernEntry = codex.find((e) => e.id === "atlas:loc:灰烬港·锈锚酒馆");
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
      "- 特征：银发、左眼戴单边棱镜",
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
        loreEvents: [{ name: "雪薇", text: "在码头暗中递出解毒剂", time: "Day 1 20:00" }],
      },
      TEST_WORLD,
    );
    expect(state.pendingLore.雪薇).toHaveLength(1);
    expect(Object.keys(state.roster)).toHaveLength(0);

    // Register character via rawCard -> absorbs pendingLore via unique substring match
    state = plugin.reduce(
      state,
      {
        characters: [{ rawCard }],
      },
      TEST_WORLD,
    );
    expect(state.pendingLore.雪薇).toBeUndefined();
    const char = state.roster.林雪薇;
    expect(char).toBeDefined();
    expect(char?.chronicle).toHaveLength(1);
    expect(char?.chronicle[0]?.text).toBe("在码头暗中递出解毒剂");

    // Append more lore beyond cap -> capped at MAX_CHRONICLE_PER_CHAR (6)
    const extraLore = Array.from({ length: 8 }, (_, idx) => ({
      name: "林雪薇",
      text: `后续事件 ${idx + 1}`,
      time: `Day 2 0${idx}:00`,
    }));
    state = plugin.reduce(state, { loreEvents: extraLore }, TEST_WORLD);
    expect(state.roster.林雪薇?.chronicle).toHaveLength(MAX_CHRONICLE_PER_CHAR);
    expect(state.roster.林雪薇?.chronicle[MAX_CHRONICLE_PER_CHAR - 1]?.text).toBe("后续事件 8");

    // Codex entry includes dossier and recent chronicle
    const codex = plugin.buildCodexEntries?.(state, makeReadCtx()) ?? [];
    const charEntry = codex.find((e) => e.id === "atlas:char:林雪薇");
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
      ctx,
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
        payload: {},
      },
      ctx,
    );
    expect(rCombat && !rCombat.rejected).toBe(true);
    if (!rCombat || rCombat.rejected) return;
    const s2 = rCombat.nextState;
    expect(s2.nodes.白银城·南门?.danger).toBe("danger");
    // Immutable check: s1 is untouched (native rollback requires zero pruneGhost)
    expect(s1.nodes.白银城·南门?.danger).toBe("normal");

    // Lock prevents removal
    const rLock = plugin.handleAction?.(
      s2,
      "toggle_location_lock",
      { location: "白银城·南门" },
      ctx,
    );
    expect(rLock && !rLock.rejected).toBe(true);
    if (!rLock || rLock.rejected) return;
    const rDelLocked = plugin.handleAction?.(
      rLock.nextState,
      "remove_location",
      { location: "白银城·南门" },
      ctx,
    );
    expect(rDelLocked?.rejected).toBe(true);

    // Panel renders overview + locations
    const panel = plugin.buildDeclarativePanel?.(rLock.nextState, makeReadCtx());
    expect(panel?.pluginId).toBe("atlas");
    expect(panel?.sections.length).toBeGreaterThanOrEqual(2);
  });

  it("enforces node, edge, roster, and pendingLore caps and handles revisit/danger updates", () => {
    const plugin = createAtlasPlugin();
    let state = plugin.initialState();

    // Ignored locations ("", "无", "未知") do not create nodes
    state = plugin.reduce(state, { location: "无" }, TEST_WORLD);
    state = plugin.reduce(state, { location: "未知" }, TEST_WORLD);
    expect(Object.keys(state.nodes)).toHaveLength(0);

    // Fill up to MAX_ATLAS_NODES
    for (let i = 0; i < MAX_ATLAS_NODES; i++) {
      state = plugin.reduce(
        state,
        { location: `节点${i}`, locationSummary: `摘要${i}`, time: `T${i}` },
        TEST_WORLD,
      );
    }
    expect(Object.keys(state.nodes)).toHaveLength(MAX_ATLAS_NODES);

    // Exceeding MAX_ATLAS_NODES is ignored
    const overflowState = plugin.reduce(state, { location: "超限节点" }, TEST_WORLD);
    expect(Object.keys(overflowState.nodes)).toHaveLength(MAX_ATLAS_NODES);
    expect(overflowState.nodes.超限节点).toBeUndefined();

    // Revisiting an existing node increments visitCount and updates summary/time/danger
    const revisited = plugin.reduce(
      state,
      { location: "节点0", locationSummary: "新摘要0", time: "T999", danger: "danger" },
      TEST_WORLD,
    );
    expect(revisited.nodes.节点0?.visitCount).toBe(2);
    expect(revisited.nodes.节点0?.summary).toBe("新摘要0");
    expect(revisited.nodes.节点0?.lastTime).toBe("T999");
    expect(revisited.nodes.节点0?.danger).toBe("danger");

    // Combat flag without location upgrades currentLocation danger
    const dangerUpgraded = plugin.reduce(state, { inCombat: true }, TEST_WORLD);
    expect(dangerUpgraded.nodes[state.currentLocation]?.danger).toBe("danger");

    // Edge cap enforcement via connectedFrom transitions across existing nodes
    let edgeState = state;
    for (let a = 0; a < 20 && edgeState.edges.length < MAX_ATLAS_EDGES + 5; a++) {
      for (let b = a + 2; b < 20 && edgeState.edges.length < MAX_ATLAS_EDGES + 5; b++) {
        edgeState = plugin.reduce(
          edgeState,
          { location: `节点${b}`, connectedFrom: `节点${a}` },
          TEST_WORLD,
        );
      }
    }
    expect(edgeState.edges.length).toBeLessThanOrEqual(MAX_ATLAS_EDGES);
    expect(edgeState.edges.length).toBe(MAX_ATLAS_EDGES);

    // Roster cap enforcement
    let rosterState = plugin.initialState();
    for (let i = 0; i < MAX_ROSTER_CHARS; i++) {
      rosterState = plugin.reduce(
        rosterState,
        { characters: [{ name: `角色${i}`, dossier: `档案${i}` }] },
        TEST_WORLD,
      );
    }
    expect(Object.keys(rosterState.roster)).toHaveLength(MAX_ROSTER_CHARS);
    const rosterOverflow = plugin.reduce(
      rosterState,
      { characters: [{ name: "超限角色" }] },
      TEST_WORLD,
    );
    expect(Object.keys(rosterOverflow.roster)).toHaveLength(MAX_ROSTER_CHARS);
    expect(rosterOverflow.roster.超限角色).toBeUndefined();

    // Pending lore cap enforcement + empty name/text ignored
    let loreState = plugin.initialState();
    loreState = plugin.reduce(loreState, { loreEvents: [{ name: " ", text: "x" }] }, TEST_WORLD);
    expect(Object.keys(loreState.pendingLore)).toHaveLength(0);
    for (let i = 0; i < MAX_PENDING_LORE_KEYS + 3; i++) {
      loreState = plugin.reduce(
        loreState,
        { loreEvents: [{ name: `路人${i}`, text: `目击事件${i}` }] },
        TEST_WORLD,
      );
    }
    expect(Object.keys(loreState.pendingLore)).toHaveLength(MAX_PENDING_LORE_KEYS);
  });

  it("handles full action lifecycle (travel, unlock/remove, roster upsert/lock/remove, lore, unknown) and events", () => {
    const plugin = createAtlasPlugin();
    const ctx = makeExecCtx(2);
    let state = plugin.initialState();

    // travel_to rejection on empty location
    expect(plugin.handleAction?.(state, "travel_to", { location: " " }, ctx)?.rejected).toBe(true);

    // reduceV2 emits atlas.location.changed only when location changes
    const v2First = plugin.reduceV2?.(state, { location: "晨光广场", time: "Day 1" }, ctx);
    expect(v2First && "nextState" in v2First && !v2First.rejected).toBe(true);
    if (!v2First || !("nextState" in v2First) || v2First.rejected) return;
    expect(v2First.events?.some((e) => e.type === "atlas.location.changed")).toBe(true);
    state = v2First.nextState;

    const v2Same = plugin.reduceV2?.(state, { location: "晨光广场" }, ctx);
    expect(v2Same && "nextState" in v2Same && !v2Same.rejected).toBe(true);
    if (!v2Same || !("nextState" in v2Same) || v2Same.rejected) return;
    expect(v2Same.events).toBeUndefined();
    state = v2Same.nextState;

    // Add second node via select_location and remove first after unlock
    const rTravel2 = plugin.handleAction?.(
      state,
      "select_location",
      { location: "旧书塔", connectedFrom: "晨光广场", danger: "normal" },
      ctx,
    );
    expect(rTravel2 && !rTravel2.rejected).toBe(true);
    if (!rTravel2 || rTravel2.rejected) return;
    state = rTravel2.nextState;
    expect(state.edges).toHaveLength(1);

    // Nonexistent location actions reject cleanly
    expect(
      plugin.handleAction?.(state, "remove_location", { location: "不存在" }, ctx)?.rejected,
    ).toBe(true);
    expect(
      plugin.handleAction?.(state, "toggle_location_lock", { location: "不存在" }, ctx)?.rejected,
    ).toBe(true);

    // Remove current location -> falls back to remaining location and cleans incident edges
    const rRem = plugin.handleAction?.(state, "remove_location", { location: "旧书塔" }, ctx);
    expect(rRem && !rRem.rejected).toBe(true);
    if (!rRem || rRem.rejected) return;
    state = rRem.nextState;
    expect(state.nodes.旧书塔).toBeUndefined();
    expect(state.edges).toHaveLength(0);
    expect(state.currentLocation).toBe("晨光广场");

    // Roster actions: upsert_character (reject missing name, succeed with keywords), append_lore, lock, remove
    expect(plugin.handleAction?.(state, "upsert_character", {}, ctx)?.rejected).toBe(true);
    const rChar = plugin.handleAction?.(
      state,
      "upsert_character",
      { name: "凯恩", keywords: ["工程师", "机械师"], dossier: "星港技师", locked: true },
      ctx,
    );
    expect(rChar && !rChar.rejected).toBe(true);
    if (!rChar || rChar.rejected) return;
    state = rChar.nextState;
    expect(state.roster.凯恩?.locked).toBe(true);

    // append_lore reject & accept
    expect(
      plugin.handleAction?.(state, "append_lore", { name: "凯恩", text: "" }, ctx)?.rejected,
    ).toBe(true);
    const rLore = plugin.handleAction?.(
      state,
      "append_lore",
      { name: "凯恩", text: "修好了主引擎", time: "Day 2" },
      ctx,
    );
    expect(rLore && !rLore.rejected).toBe(true);
    if (!rLore || rLore.rejected) return;
    state = rLore.nextState;
    expect(state.roster.凯恩?.chronicle).toHaveLength(1);

    // Locked character cannot be removed; unlock then remove succeeds
    expect(plugin.handleAction?.(state, "remove_character", { name: "凯恩" }, ctx)?.rejected).toBe(
      true,
    );
    expect(
      plugin.handleAction?.(state, "toggle_character_lock", { name: "不存在" }, ctx)?.rejected,
    ).toBe(true);
    expect(
      plugin.handleAction?.(state, "remove_character", { name: "不存在" }, ctx)?.rejected,
    ).toBe(true);

    const rUnlockChar = plugin.handleAction?.(
      state,
      "toggle_character_lock",
      { name: "凯恩" },
      ctx,
    );
    expect(rUnlockChar && !rUnlockChar.rejected).toBe(true);
    if (!rUnlockChar || rUnlockChar.rejected) return;
    state = rUnlockChar.nextState;
    expect(state.roster.凯恩?.locked).toBe(false);

    const rRemChar = plugin.handleAction?.(state, "remove_character", { name: "凯恩" }, ctx);
    expect(rRemChar && !rRemChar.rejected).toBe(true);
    if (!rRemChar || rRemChar.rejected) return;
    state = rRemChar.nextState;
    expect(state.roster.凯恩).toBeUndefined();

    // Unknown action rejects
    expect(plugin.handleAction?.(state, "unknown_action", {}, ctx)?.rejected).toBe(true);

    // Domain events: mvu.location.changed, mvu.lore.emitted, ignored/unknown events
    const evLoc = plugin.handleEvent?.(
      state,
      {
        eventId: "ev_loc",
        sourcePluginId: "mvu-base",
        hop: 0,
        type: "mvu.location.changed",
        payload: { to: "星港船坞", summary: "停泊区", time: "Day 3", inCombat: true },
      },
      ctx,
    );
    expect(evLoc && !evLoc.rejected).toBe(true);
    if (!evLoc || evLoc.rejected) return;
    state = evLoc.nextState;
    expect(state.currentLocation).toBe("星港船坞");
    expect(state.nodes.星港船坞?.danger).toBe("danger");

    const evLocIgnored = plugin.handleEvent?.(
      state,
      {
        eventId: "ev_loc_ign",
        sourcePluginId: "mvu-base",
        hop: 0,
        type: "atlas.record_location",
        payload: { location: "未知" },
      },
      ctx,
    );
    expect(evLocIgnored && !evLocIgnored.rejected && evLocIgnored.nextState).toBe(state);

    const evLore = plugin.handleEvent?.(
      state,
      {
        eventId: "ev_lore",
        sourcePluginId: "mvu-base",
        hop: 0,
        type: "mvu.lore.emitted",
        payload: { name: "船长", text: "签发通行证", time: "Day 3" },
      },
      ctx,
    );
    expect(evLore && !evLore.rejected).toBe(true);
    if (!evLore || evLore.rejected) return;
    expect(evLore.nextState.pendingLore.船长).toHaveLength(1);

    const evLoreEmpty = plugin.handleEvent?.(
      state,
      {
        eventId: "ev_lore_empty",
        sourcePluginId: "mvu-base",
        hop: 0,
        type: "atlas.append_lore",
        payload: { name: " ", text: " " },
      },
      ctx,
    );
    expect(evLoreEmpty && !evLoreEmpty.rejected && evLoreEmpty.nextState).toBe(state);

    const evUnknown = plugin.handleEvent?.(
      state,
      {
        eventId: "ev_other",
        sourcePluginId: "other",
        hop: 0,
        type: "unrelated.event",
        payload: {},
      },
      ctx,
    );
    expect(evUnknown && !evUnknown.rejected && evUnknown.nextState).toBe(state);
  });

  it("migrates legacy/malformed atlas snapshots safely with fallback location and edge/roster pruning", () => {
    const plugin = createAtlasPlugin();
    expect(plugin.migrate(null, 0)).toEqual(plugin.initialState());

    const migrated = plugin.migrate(
      {
        currentLocation: "不存在的地点",
        nodes: {
          " ": { name: "" },
          badNode: "not-a-record",
          节点A: { x: 1.6, y: Number.NaN, biome: "invalid", danger: "bad", visitCount: 2 },
          节点B: {
            name: "节点B",
            x: 3,
            y: 4,
            biome: "port",
            danger: "danger",
            visitCount: 5,
            locked: true,
          },
        },
        edges: [
          "bad-edge",
          { from: "节点A", to: "节点A" },
          { from: "节点A", to: "不存在" },
          { from: "节点A", to: "节点B" },
          { from: "节点B", to: "节点A" },
        ],
        roster: {
          badChar: 123,
          艾琳: {
            keywords: ["艾琳", 42, "游侠"],
            dossier: "斥候",
            chronicle: [{ time: "D1", text: "登场" }, { text: "  " }, "bad"],
            locked: true,
          },
        },
        pendingLore: {
          badList: "not-array",
          神秘人: [{ text: "留下密信" }, { text: "" }],
        },
      },
      0,
    );

    expect(migrated.currentLocation).toBe("节点B");
    expect(migrated.nodes.节点A?.x).toBe(2);
    expect(migrated.nodes.节点A?.y).toBe(0);
    expect(migrated.nodes.节点B?.locked).toBe(true);
    expect(migrated.edges).toEqual([{ from: "节点A", to: "节点B" }]);
    expect(migrated.roster.艾琳?.chronicle).toHaveLength(1);
    expect(migrated.pendingLore.神秘人).toHaveLength(1);
    expect(plugin.formatSummary(migrated)).toContain("节点B(交锋区)");
  });

  it("validates delta strictly and rejects malformed inputs", () => {
    expect(validateAtlasDelta(null).ok).toBe(false);
    expect(validateAtlasDelta({ danger: "extreme" }).ok).toBe(false);
    expect(validateAtlasDelta({ characters: [{ name: "" }] }).ok).toBe(false);
    expect(
      validateAtlasDelta({
        location: "星港·维修坞",
        inCombat: false,
        loreEvents: [{ name: "凯恩", text: "修复了引擎核心" }],
      }).ok,
    ).toBe(true);
  });
});
