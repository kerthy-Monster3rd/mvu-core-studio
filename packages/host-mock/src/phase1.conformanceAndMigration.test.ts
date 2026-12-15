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
  loreEntries: ["旧港钟楼与迷雾酒馆之间存在古老的传送阵。"]
};

describe("Phase 1 · Full-Matrix Plugin Conformance Gate (All 8 V2 Plugins)", () => {
  it("passes all 9 conformance gates for all 5 core business plugins", () => {
    const mvuBaseReport = runModuleConformanceSuite(createMvuBasePlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: {
        goldDelta: 25,
        env: { location: "旧港·钟楼广场" }
      }
    });
    expect(mvuBaseReport.allPassed, JSON.stringify(mvuBaseReport.checks, null, 2)).toBe(true);

    const d20CombatReport = runModuleConformanceSuite(createD20CombatPlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: {
        expDelta: 60,
        mpDelta: -2
      },
      sampleAction: {
        actionType: "apply_damage",
        params: { amount: 3, bypassShield: false }
      }
    });
    expect(d20CombatReport.allPassed, JSON.stringify(d20CombatReport.checks, null, 2)).toBe(true);

    const itemsEconomyReport = runModuleConformanceSuite(createItemsEconomyPlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: {
        inventoryAdd: { "治疗药水(恢复1d8HP)": 1 }
      }
    });
    expect(
      itemsEconomyReport.allPassed,
      JSON.stringify(itemsEconomyReport.checks, null, 2)
    ).toBe(true);

    const atlasReport = runModuleConformanceSuite(createAtlasPlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: {
        location: "旧港·钟楼广场"
      }
    });
    expect(atlasReport.allPassed, JSON.stringify(atlasReport.checks, null, 2)).toBe(true);

    const memoryCodexReport = runModuleConformanceSuite(createMemoryCodexPlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: {
        entries: [
          {
            title: "初入旧港",
            summary: "在钟楼广场击败哥布林侦察兵",
            keywords: ["旧港", "哥布林"]
          }
        ]
      }
    });
    expect(
      memoryCodexReport.allPassed,
      JSON.stringify(memoryCodexReport.checks, null, 2)
    ).toBe(true);
  });

  it("passes all 9 conformance gates for all 3 stress-bench plugins", () => {
    const pawnReport = runModuleConformanceSuite(createStressPawnshopPlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: { reputationDelta: 5, note: "成交" },
      sampleAction: { actionType: "sell_stock", params: { itemName: "旧铜怀表", qty: 1 } }
    });
    expect(pawnReport.allPassed, JSON.stringify(pawnReport.checks, null, 2)).toBe(true);

    const craftReport = runModuleConformanceSuite(createStressCraftingPlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: { materialGain: { "星铁矿": 2 }, summaryNote: "补给完成" },
      sampleAction: { actionType: "craft_weapon", params: { recipeId: "starlight_blade", equip: true } }
    });
    expect(craftReport.allPassed, JSON.stringify(craftReport.checks, null, 2)).toBe(true);

    const anomReport = runModuleConformanceSuite(createStressAnomaliesPlugin(), {
      world: PHASE1_WORLD,
      sampleDelta: { contaminationDelta: 10, cluesDelta: 1, addRule: "守则1：勿在雾中回头" }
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
    { unknownLegacyField: true, hp: Number.NaN, gold: Number.POSITIVE_INFINITY }
  ];

  it("safely migrates malformed, empty, and partial legacy snapshots without throwing", () => {
    const plugins = [
      createMvuBasePlugin(),
      createD20CombatPlugin(),
      createItemsEconomyPlugin(),
      createAtlasPlugin(),
      createMemoryCodexPlugin()
    ] as const;

    for (const plugin of plugins) {
      expect(typeof plugin.migrate).toBe("function");
      for (const input of malformedInputs) {
        const migrated = plugin.migrate!(input, 0);
        expect(migrated).toBeTruthy();
        expect(typeof migrated).toBe("object");
        expect(assertJsonSerializable(migrated).ok).toBe(true);
      }
    }
  });

  it("preserves valid legacy fields while clamping or recalculating derived values", () => {
    const basePlugin = createMvuBasePlugin();
    const migratedBase = basePlugin.migrate!(
      {
        gold: 188,
        env: { location: "迷雾林·古塔", time: "第2日 黄昏" },
        buffs: { "微光护符": "照明(永久)" }
      },
      0
    );
    expect(migratedBase.gold).toBe(188);
    expect(migratedBase.env.location).toBe("迷雾林·古塔");
    expect(migratedBase.buffs["微光护符"]).toBe("照明(永久)");

    const combatPlugin = createD20CombatPlugin();
    const migratedCombat = combatPlugin.migrate!(
      {
        level: 3,
        exp: 420,
        hp: 18,
        maxHp: 24,
        attributes: { str: 14, dex: 16, con: 12, int: 10, wis: 12, cha: 10 },
        armor: "轻甲(AC12+敏调)"
      },
      0
    );
    expect(migratedCombat.level).toBe(3);
    expect(migratedCombat.exp).toBe(420);
    expect(migratedCombat.hp).toBe(18);
    expect(migratedCombat.ac).toBe(15); // AC12 + dexMod(+3)

    const itemsPlugin = createItemsEconomyPlugin();
    const migratedItems = itemsPlugin.migrate!(
      {
        equippedWeapon: "【精良】钢剑(1d8|斩击)",
        inventory: { "【精良】钢剑(1d8|斩击)": 1, "治疗药水": 2 }
      },
      0
    );
    expect(migratedItems.equippedWeapon).toBe("【精良】钢剑(1d8|斩击)");
    expect(migratedItems.inventory["治疗药水"]).toBe(2);

    const atlasPlugin = createAtlasPlugin();
    const migratedAtlas = atlasPlugin.migrate!(
      {
        currentLocation: "石砌镇·广场",
        nodes: {
          "石砌镇·广场": { name: "石砌镇·广场", x: 1, y: 2, biome: "town", danger: "safe" }
        }
      },
      0
    );
    expect(migratedAtlas.currentLocation).toBe("石砌镇·广场");
    expect(migratedAtlas.nodes["石砌镇·广场"]?.biome).toBe("town");
    // Dangling location without a matching node is safely cleared
    const migratedDanglingAtlas = atlasPlugin.migrate!({ currentLocation: "悬空未登记地点" }, 0);
    expect(migratedDanglingAtlas.currentLocation).toBe("");

    const memoryPlugin = createMemoryCodexPlugin();
    const migratedMemory = memoryPlugin.migrate!(
      {
        recentWindow: 6,
        records: [
          {
            id: "mem_1",
            title: "旧档记忆",
            summary: "与林默在旧书店达成协议",
            keywords: ["林默", "旧书店"],
            importance: 3,
            pinned: true
          }
        ]
      },
      0
    );
    expect(migratedMemory.recentWindow).toBe(6);
    expect(migratedMemory.records.length).toBe(1);
    expect(migratedMemory.records[0]?.title).toBe("旧档记忆");
  });
});
