import { cleanAndValidateSubApiReply } from "@mvu/subapi";
import type { SubApiPluginTarget } from "@mvu/subapi";
import { createMasicDslRoutes } from "@mvu/plugin-masic-prompt-pack";
import { describe, it, expect } from "vitest";
import type { WorldDomainSnapshot } from "@mvu/protocol";
import { assertJsonSerializable } from "@mvu/kernel";
import { createMvuBasePlugin } from "@mvu/plugin-mvu-base";
import { createD20CombatPlugin } from "@mvu/plugin-d20-combat";
import { createItemsEconomyPlugin } from "@mvu/plugin-items-economy";
import { createAtlasPlugin } from "@mvu/plugin-atlas";
import { createMemoryCodexPlugin } from "@mvu/plugin-memory-codex";
import { createStressAnomaliesPlugin } from "@mvu/plugin-stress-anomalies";
import { createStressCraftingPlugin } from "@mvu/plugin-stress-crafting";
import { createStressPawnshopPlugin } from "@mvu/plugin-stress-pawnshop";
import { runModuleConformanceSuite } from "./pluginConformance.js";

const PHASE1_WORLD: WorldDomainSnapshot = {
  worldId: "world_phase1_conformance",
  characterId: "char_hero_phase1",
  loreEntries: ["旧港钟楼与迷雾酒馆之间存在古老的传送阵。"],
};

describe("Phase 1 · Full-Matrix Plugin Conformance Gate (All 8 V2 Plugins)", () => {
  it("passes all 9 conformance gates for all 5 core business plugins", () => {
    const mvuBaseReport = runModuleConformanceSuite(createMvuBasePlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: {
        goldDelta: 25,
        env: { location: "旧港·钟楼广场" },
      },
    });
    expect(mvuBaseReport.allPassed, JSON.stringify(mvuBaseReport.checks, null, 2)).toBe(true);

    const d20CombatReport = runModuleConformanceSuite(createD20CombatPlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: {
        expDelta: 60,
        mpDelta: -2,
      },
      sampleAction: {
        actionType: "apply_damage",
        params: { amount: 3, bypassShield: false },
      },
    });
    expect(d20CombatReport.allPassed, JSON.stringify(d20CombatReport.checks, null, 2)).toBe(true);

    const itemsEconomyReport = runModuleConformanceSuite(createItemsEconomyPlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: {
        inventoryAdd: { "治疗药水(恢复1d8HP)": 1 },
      },
    });
    expect(itemsEconomyReport.allPassed, JSON.stringify(itemsEconomyReport.checks, null, 2)).toBe(
      true,
    );

    const atlasReport = runModuleConformanceSuite(createAtlasPlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: {
        location: "旧港·钟楼广场",
      },
    });
    expect(atlasReport.allPassed, JSON.stringify(atlasReport.checks, null, 2)).toBe(true);

    const memoryCodexReport = runModuleConformanceSuite(createMemoryCodexPlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: {
        entries: [
          {
            title: "初入旧港",
            summary: "在钟楼广场击败哥布林侦察兵",
            keywords: ["旧港", "哥布林"],
          },
        ],
      },
    });
    expect(memoryCodexReport.allPassed, JSON.stringify(memoryCodexReport.checks, null, 2)).toBe(
      true,
    );
  });

  it("passes all 9 conformance gates for all 3 stress-bench plugins", () => {
    const pawnReport = runModuleConformanceSuite(createStressPawnshopPlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: { reputationDelta: 5, note: "成交" },
      sampleAction: { actionType: "sell_stock", params: { itemName: "旧铜怀表", qty: 1 } },
    });
    expect(pawnReport.allPassed, JSON.stringify(pawnReport.checks, null, 2)).toBe(true);

    const craftReport = runModuleConformanceSuite(createStressCraftingPlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: { materialGain: { 星铁矿: 2 }, summaryNote: "补给完成" },
      sampleAction: {
        actionType: "craft_weapon",
        params: { recipeId: "starlight_blade", equip: true },
      },
    });
    expect(craftReport.allPassed, JSON.stringify(craftReport.checks, null, 2)).toBe(true);

    const anomReport = runModuleConformanceSuite(createStressAnomaliesPlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: { contaminationDelta: 10, cluesDelta: 1, addRule: "守则1：勿在雾中回头" },
    });
    expect(anomReport.allPassed, JSON.stringify(anomReport.checks, null, 2)).toBe(true);
  });
});

describe("Phase 1 · Legacy State Migration Baseline (All 5 Core Plugins)", () => {
  const malformedInputs: readonly unknown[] = [
    null,
    undefined,
    {},
    "legacy-corrupted-string",
    42,
    { unknownLegacyField: true, hp: Number.NaN, gold: Number.POSITIVE_INFINITY },
  ];

  it("safely migrates malformed, empty, and partial legacy snapshots without throwing", () => {
    const plugins = [
      createMvuBasePlugin(),
      createD20CombatPlugin(),
      createItemsEconomyPlugin(),
      createAtlasPlugin(),
      createMemoryCodexPlugin(),
    ] as const;

    for (const plugin of plugins) {
      expect(typeof plugin.migrate).toBe("function");
      const migrateFn = plugin.migrate;
      if (!migrateFn) throw new Error("expected migrate function");
      for (const input of malformedInputs) {
        const migrated = migrateFn(input, 0);
        expect(migrated).toBeTruthy();
        expect(typeof migrated).toBe("object");
        expect(assertJsonSerializable(migrated).ok).toBe(true);
      }
    }
  });

  it("preserves valid legacy fields while clamping or recalculating derived values", () => {
    const basePlugin = createMvuBasePlugin();
    if (!basePlugin.migrate) throw new Error("expected basePlugin.migrate");
    const migratedBase = basePlugin.migrate(
      {
        gold: 188,
        env: { location: "迷雾林·古塔", time: "第2日 黄昏" },
        buffs: { 微光护符: "照明(永久)" },
      },
      0,
    );
    expect(migratedBase.gold).toBe(188);
    expect(migratedBase.env.location).toBe("迷雾林·古塔");
    expect(migratedBase.buffs["微光护符"]).toBe("照明(永久)");

    const combatPlugin = createD20CombatPlugin();
    if (!combatPlugin.migrate) throw new Error("expected combatPlugin.migrate");
    const migratedCombat = combatPlugin.migrate(
      {
        level: 3,
        exp: 420,
        hp: 18,
        maxHp: 24,
        attributes: { str: 14, dex: 16, con: 12, int: 10, wis: 12, cha: 10 },
        armor: "轻甲(AC12+敏调)",
      },
      0,
    );
    expect(migratedCombat.level).toBe(3);
    expect(migratedCombat.exp).toBe(420);
    expect(migratedCombat.hp).toBe(18);
    expect(migratedCombat.ac).toBe(15); // AC12 + dexMod(+3)

    const itemsPlugin = createItemsEconomyPlugin();
    if (!itemsPlugin.migrate) throw new Error("expected itemsPlugin.migrate");
    const migratedItems = itemsPlugin.migrate(
      {
        equippedWeapon: "【精良】钢剑(1d8|斩击)",
        inventory: { "【精良】钢剑(1d8|斩击)": 1, 治疗药水: 2 },
      },
      0,
    );
    expect(migratedItems.equippedWeapon).toBe("【精良】钢剑(1d8|斩击)");
    expect(migratedItems.inventory["治疗药水"]).toBe(2);

    const atlasPlugin = createAtlasPlugin();
    if (!atlasPlugin.migrate) throw new Error("expected atlasPlugin.migrate");
    const migratedAtlas = atlasPlugin.migrate(
      {
        currentLocation: "石砌镇·广场",
        nodes: {
          石砌镇·广场: { name: "石砌镇·广场", x: 1, y: 2, biome: "town", danger: "safe" },
        },
      },
      0,
    );
    expect(migratedAtlas.currentLocation).toBe("石砌镇·广场");
    expect(migratedAtlas.nodes["石砌镇·广场"]?.biome).toBe("town");
    // Dangling location without a matching node is safely cleared
    const migratedDanglingAtlas = atlasPlugin.migrate({ currentLocation: "悬空未登记地点" }, 0);
    expect(migratedDanglingAtlas.currentLocation).toBe("");

    const memoryPlugin = createMemoryCodexPlugin();
    if (!memoryPlugin.migrate) throw new Error("expected memoryPlugin.migrate");
    const migratedMemory = memoryPlugin.migrate(
      {
        recentWindow: 6,
        records: [
          {
            id: "mem_1",
            title: "旧档记忆",
            summary: "与林默在旧书店达成协议",
            keywords: ["林默", "旧书店"],
            importance: 3,
            pinned: true,
          },
        ],
      },
      0,
    );
    expect(migratedMemory.recentWindow).toBe(6);
    expect(migratedMemory.records.length).toBe(1);
    expect(migratedMemory.records[0]?.title).toBe("旧档记忆");
  });
});

describe("Phase 5 · Masic v8.1.0 Extracted DSL Route Pack Parity", () => {
  it("compiles all Masic v8.1.0 <UpdateVariable> paths via createMasicDslRoutes()", () => {
    const passThroughPlugin = (id: string): SubApiPluginTarget => ({
      id,
      manifest: {
        scope: "global",
        criticality: id === "mvu-base" ? "critical" : "optional",
        extractionMode: "subapi",
        toggleable: true,
        defaultEnabled: true,
        order: 10,
        customViewSlots: [],
      },
      extractionSpec: {
        promptHint: id,
        collectionCaps: {},
        validate: (raw) => ({ ok: true, value: raw }),
      },
    });

    const dslReply = [
      "<think>internal reasoning</think>",
      "<UpdateVariable>",
      "_.set('环境.地点', '雾港码头');",
      "_.set('环境.地点简记', '终年大雾的古老港口');",
      "_.add('主角.金钱', -20);",
      "_.add('主角.精力或法力', -15);",
      "_.add('主角.经验值', 45);",
      "_.add('主角.理智(底线)', -8);",
      "_.set('主角.当前武器', '海妖弯刀');",
      "_.set('主角.当前防具', '防水皮甲');",
      "_.dmg(12, true);",
      "_.rest('short', 6);",
      "_.add('道具.药水(回血)', 1);",
      "_.set('器物志.海妖弯刀', '稀有 | [动作][连击/水] 潮汐斩击 | 充能:3/3');",
      "_.set('任务.调查雾港', '进度:2/4 | 风险:1/3 | 寻找失踪船员');",
      "_.set('角色.老船长', '友方 | 好感:25 | 状态:正在检修罗盘 | Lv.4 HP 40/40');",
      "_.set('技能.潮汐步', '敏捷闪避并在水雾中隐匿');",
      "_.set('战斗', { '回合': 'R2 敌方先手', '敌方': { '暗影海盗': '数量:2/2 | HP:18/24 | AC:14 | 动作:劈砍' } });",
      "_.unset('状态Buff.潮湿');",
      "_.lore('老船长', '指引了迷雾航道');",
      "</UpdateVariable>",
    ].join("\n");

    const cleaned = cleanAndValidateSubApiReply(
      dslReply,
      [
        passThroughPlugin("mvu-base"),
        passThroughPlugin("d20-combat"),
        passThroughPlugin("items-economy"),
        passThroughPlugin("atlas"),
      ],
      createMasicDslRoutes(),
    );

    expect(cleaned.ok).toBe(true);
    if (cleaned.ok) {
      expect(cleaned.stage).toBe("update_variable_dsl");
      expect(cleaned.deltas["mvu-base"]).toEqual({
        env: { location: "雾港码头", locationNote: "终年大雾的古老港口" },
        goldDelta: -20,
        baselineMeters: { "理智(底线)": { delta: -8 } },
        buffsSet: { 潮湿: null },
        tasksSet: {
          调查雾港: { progress: 2, maxProgress: 4, risk: 1, maxRisk: 3, note: "寻找失踪船员" },
        },
        rolesSet: {
          老船长: {
            camp: "友方",
            affinity: 25,
            status: "正在检修罗盘",
            hpCurrent: 40,
            hpMax: 40,
            panel: "Lv.4 HP 40/40",
          },
        },
        skillsSet: { 潮汐步: "敏捷闪避并在水雾中隐匿" },
        loreAdd: [{ name: "老船长", text: "指引了迷雾航道" }],
      });
      expect(cleaned.deltas["d20-combat"]).toEqual({
        damage: 12,
        bypassShield: true,
        mpDelta: -15,
        expDelta: 45,
        weapon: "海妖弯刀",
        armor: "防水皮甲",
        rest: { mode: "short", explicitRoll: 6 },
        encounter: {
          active: true,
          round: 2,
          initiativeOwner: "enemy",
          enemiesSet: {
            暗影海盗: { count: 2, maxCount: 2, hp: 18, maxHp: 24, ac: 14, action: "劈砍" },
          },
        },
      });
      expect(cleaned.deltas["items-economy"]).toEqual({
        equippedWeapon: "海妖弯刀",
        equippedArmor: "防水皮甲",
        inventoryAdd: { "药水(回血)": 1 },
        artifactCodexSet: {
          海妖弯刀: {
            quality: "稀有",
            charges: 3,
            maxCharges: 3,
            actionCost: "动作",
            orthogonalTags: ["连击", "水"],
            effect: "潮汐斩击",
          },
        },
      });
      expect(cleaned.deltas["atlas"]).toEqual({
        location: "雾港码头",
        locationSummary: "终年大雾的古老港口",
      });
    }
  });
});
