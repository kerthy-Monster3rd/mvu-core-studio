import { describe, expect, it } from "vitest";
import { createMasicRulepackPreset } from "./index.js";
import {
  createMasicStageProjectionAdapter,
  MASIC_STAGE_PROJECTION_ADAPTER_ID,
} from "./stageProjection.js";

describe("createMasicStageProjectionAdapter", () => {
  it("mounts on createMasicRulepackPreset and exposes stable adapterId", () => {
    const preset = createMasicRulepackPreset();
    expect(preset.createStageProjectionAdapter).toBeTypeOf("function");
    const adapter = preset.createStageProjectionAdapter?.();
    expect(adapter?.adapterId).toBe(MASIC_STAGE_PROJECTION_ADAPTER_ID);
  });

  it("handles empty, missing, and malformed namespaces gracefully", () => {
    const adapter = createMasicStageProjectionAdapter();

    expect(adapter.projectEnvironment({})).toEqual({
      location: "未知区域",
      dangerLevel: "normal",
      inCombat: false,
    });
    expect(
      adapter.projectEnvironment({
        "mvu-base": null,
        "d20-combat": "bad",
        "items-economy": [],
        atlas: 123,
      }),
    ).toEqual({
      location: "未知区域",
      dangerLevel: "normal",
      inCombat: false,
    });

    expect(adapter.projectActors({})).toEqual([]);
    expect(adapter.projectActors({ "mvu-base": null, "d20-combat": [] })).toEqual([]);
    expect(adapter.detectVignetteSignal({}, null)).toBeNull();
    expect(adapter.detectVignetteSignal({}, {})).toBeNull();
    expect(adapter.projectProgressionDelta?.({}, null)).toBeNull();
    expect(adapter.projectProgressionDelta?.({}, {})).toBeNull();
  });

  it("projects environment from mvu-base, atlas, d20-combat, and items-economy", () => {
    const adapter = createMasicStageProjectionAdapter();
    const env = adapter.projectEnvironment({
      "mvu-base": {
        env: {
          time: "第3日 暮色",
          location: "雾港码头",
          currentGoal: "查明钟楼异响",
          locationNote: "潮湿的木栈道弥漫海雾",
        },
        gold: 240,
      },
      atlas: {
        currentLocation: "雾港码头",
        nodes: {
          雾港码头: {
            name: "雾港码头",
            biome: "port",
            danger: "danger",
            summary: "旧港区节点",
          },
        },
      },
      "d20-combat": {
        encounter: {
          active: true,
          round: 3,
        },
      },
    });

    expect(env).toEqual({
      location: "雾港码头",
      locationSummary: "潮湿的木栈道弥漫海雾",
      time: "第3日 暮色",
      currentGoal: "查明钟楼异响",
      biome: "port",
      dangerLevel: "danger",
      inCombat: true,
      combatRound: 3,
      metrics: [{ id: "gold", label: "金钱", value: 240, displayText: "240G", tone: "accent" }],
    });
  });

  it("falls back to atlas location/summary and items-economy fallbackWalletGold when mvu-base fields are absent", () => {
    const adapter = createMasicStageProjectionAdapter();
    const env = adapter.projectEnvironment({
      atlas: {
        currentLocation: "废弃钟楼",
        nodes: {
          tower: {
            name: "废弃钟楼",
            biome: "ruin",
            danger: "normal",
            summary: "风化的高塔遗址",
          },
        },
      },
      "items-economy": {
        fallbackWalletGold: 85,
      },
    });

    expect(env).toEqual({
      location: "废弃钟楼",
      locationSummary: "风化的高塔遗址",
      biome: "ruin",
      dangerLevel: "normal",
      inCombat: false,
      metrics: [{ id: "gold", label: "金钱", value: 85, displayText: "85G", tone: "accent" }],
    });
  });

  it("projects hero, combat units, and deduplicated roles with metrics and debuff partitioning", () => {
    const adapter = createMasicStageProjectionAdapter();
    const actors = adapter.projectActors({
      "mvu-base": {
        protagonistName: "艾伦",
        baselineMeters: {
          sanity: { key: "sanity", displayName: "理智", current: 2, max: 10 },
        },
        buffs: {
          圣光护盾: "剩余12点(护盾)",
          深渊低语: "意志检定劣势(负面)",
        },
        roles: {
          维拉: {
            camp: "友方",
            panel: "调查官",
            hpCurrent: 18,
            hpMax: 24,
            affinity: 65,
            status: "戒备",
          },
          老铁匠: { camp: "中立", panel: "工匠", affinity: 10, status: "打铁" },
        },
      },
      "d20-combat": {
        roleTitle: "秘术游侠",
        level: 4,
        hp: 14,
        maxHp: 30,
        mp: 8,
        maxMp: 12,
        ac: 16,
        weapon: "旧短剑",
        armor: "布甲",
        encounter: {
          active: true,
          round: 2,
          allies: {
            vera: { name: "维拉", hp: 18, maxHp: 24, ac: 15, status: "举盾" },
          },
          enemies: {
            stalker: { name: "雾影猎手", hp: 9, maxHp: 32, ac: 14, status: "潜伏" },
          },
        },
      },
      "items-economy": {
        equippedWeapon: "银辉长弓",
        equippedArmor: "影织皮甲",
      },
    });

    expect(actors).toHaveLength(4);
    expect(actors[0]).toMatchObject({
      id: "hero",
      name: "艾伦",
      side: "ally",
      isHero: true,
      roleTitle: "秘术游侠",
      weaponText: "银辉长弓",
      armorText: "影织皮甲",
      hp: 14,
      maxHp: 30,
      statuses: ["圣光护盾: 剩余12点(护盾)"],
      debuffs: ["深渊低语: 意志检定劣势(负面)"],
    });
    expect(actors[0]?.metrics).toEqual([
      { id: "hp", label: "HP", value: 14, max: 30, displayText: "14/30", tone: "warning" },
      { id: "mp", label: "MP", value: 8, max: 12, displayText: "8/12", tone: "primary" },
      { id: "ac", label: "AC", value: 16, displayText: "AC 16", tone: "default" },
      { id: "level", label: "LV", value: 4, displayText: "LV.4", tone: "accent" },
      {
        id: "baseline:sanity",
        label: "理智",
        value: 2,
        max: 10,
        displayText: "2/10",
        tone: "danger",
      },
    ]);

    expect(actors[1]).toMatchObject({
      id: "ally:vera",
      name: "维拉",
      side: "ally",
      hp: 18,
      maxHp: 24,
    });
    expect(actors[2]).toMatchObject({
      id: "enemy:stalker",
      name: "雾影猎手",
      side: "enemy",
      hp: 9,
      maxHp: 32,
    });
    expect(actors[3]).toMatchObject({
      id: "role:老铁匠",
      name: "老铁匠",
      side: "neutral",
      roleTitle: "工匠",
    });
  });

  it("detects baseline crisis and low-HP crisis only on fresh <=30% threshold breach", () => {
    const adapter = createMasicStageProjectionAdapter();

    const baselineCrisis = adapter.detectVignetteSignal(
      {
        "mvu-base": {
          baselineMeters: { sanity: { key: "sanity", displayName: "理智", current: 3, max: 10 } },
        },
      },
      {
        "mvu-base": {
          baselineMeters: { sanity: { key: "sanity", displayName: "理智", current: 5, max: 10 } },
        },
      },
      { hasMainTheater: true },
    );
    expect(baselineCrisis).toMatchObject({
      kind: "crisis",
      metricLabel: "理智",
      current: 3,
      max: 10,
      previous: 5,
      stamp: "CRISIS",
    });

    // Already low: should not re-trigger
    expect(
      adapter.detectVignetteSignal(
        {
          "mvu-base": {
            baselineMeters: { sanity: { key: "sanity", displayName: "理智", current: 2, max: 10 } },
          },
        },
        {
          "mvu-base": {
            baselineMeters: { sanity: { key: "sanity", displayName: "理智", current: 3, max: 10 } },
          },
        },
      ),
    ).toBeNull();

    // HP crisis
    const hpCrisis = adapter.detectVignetteSignal(
      { "d20-combat": { hp: 6, maxHp: 20 } },
      { "d20-combat": { hp: 12, maxHp: 20 } },
    );
    expect(hpCrisis).toMatchObject({
      kind: "crisis",
      metricLabel: "生命值",
      current: 6,
      max: 20,
      previous: 12,
    });

    // Suppressed when isBaselineLost is true
    expect(
      adapter.detectVignetteSignal(
        { "d20-combat": { hp: 4, maxHp: 20 } },
        { "d20-combat": { hp: 15, maxHp: 20 } },
        { isBaselineLost: true },
      ),
    ).toBeNull();
  });

  it("detects rest vignette on significant HP/MP recovery or debuff removal", () => {
    const adapter = createMasicStageProjectionAdapter();

    const hpRest = adapter.detectVignetteSignal(
      {
        "d20-combat": { hp: 20, maxHp: 24, mp: 8, maxMp: 10 },
        "mvu-base": {
          roles: {
            维拉: { camp: "友方" },
            盗贼: { camp: "敌方" },
          },
        },
      },
      {
        "d20-combat": { hp: 14, maxHp: 24, mp: 8, maxMp: 10 },
        "mvu-base": {},
      },
    );
    expect(hpRest).toMatchObject({
      kind: "rest",
      hpRecovered: 6,
      mpRecovered: 0,
      clearedDebuffs: 0,
      allies: ["维拉"],
    });

    const debuffRest = adapter.detectVignetteSignal(
      { "mvu-base": { buffs: {} } },
      { "mvu-base": { buffs: { 剧毒: "每回合扣血(负面)" } } },
    );
    expect(debuffRest).toMatchObject({
      kind: "rest",
      clearedDebuffs: 1,
    });

    // Minor recovery below threshold does not trigger
    expect(
      adapter.detectVignetteSignal(
        { "d20-combat": { hp: 17, maxHp: 24, mp: 6, maxMp: 10 } },
        { "d20-combat": { hp: 15, maxHp: 24, mp: 5, maxMp: 10 } },
      ),
    ).toBeNull();

    // Suppressed when hasMainTheater is true
    expect(
      adapter.detectVignetteSignal(
        { "d20-combat": { hp: 20, maxHp: 24 } },
        { "d20-combat": { hp: 10, maxHp: 24 } },
        { hasMainTheater: true },
      ),
    ).toBeNull();
  });

  it("detects quest add, update, done, and fail transitions", () => {
    const adapter = createMasicStageProjectionAdapter();

    expect(
      adapter.detectVignetteSignal(
        {
          "mvu-base": {
            tasks: {
              追查密信: { progress: 0, maxProgress: 4, risk: 0, maxRisk: 4, note: "前往码头" },
            },
          },
        },
        { "mvu-base": { tasks: {} } },
      ),
    ).toMatchObject({ kind: "quest", op: "add", title: "追查密信", stamp: "NEW" });

    expect(
      adapter.detectVignetteSignal(
        {
          "mvu-base": {
            tasks: {
              追查密信: { progress: 2, maxProgress: 4, risk: 1, maxRisk: 4, note: "找到线索" },
            },
          },
        },
        {
          "mvu-base": {
            tasks: {
              追查密信: { progress: 1, maxProgress: 4, risk: 0, maxRisk: 4, note: "前往码头" },
            },
          },
        },
      ),
    ).toMatchObject({ kind: "quest", op: "update", title: "追查密信", stamp: "STEP" });

    expect(
      adapter.detectVignetteSignal(
        {
          "mvu-base": {
            tasks: {
              追查密信: { progress: 4, maxProgress: 4, risk: 1, maxRisk: 4, note: "已交付" },
            },
          },
        },
        {
          "mvu-base": {
            tasks: {
              追查密信: { progress: 3, maxProgress: 4, risk: 1, maxRisk: 4, note: "逼近真相" },
            },
          },
        },
      ),
    ).toMatchObject({ kind: "quest", op: "done", title: "追查密信", stamp: "DONE" });

    expect(
      adapter.detectVignetteSignal(
        {
          "mvu-base": {
            tasks: {
              追查密信: { progress: 1, maxProgress: 4, risk: 4, maxRisk: 4, note: "线索中断" },
            },
          },
        },
        {
          "mvu-base": {
            tasks: {
              追查密信: { progress: 1, maxProgress: 4, risk: 3, maxRisk: 4, note: "风声紧" },
            },
          },
        },
      ),
    ).toMatchObject({ kind: "quest", op: "fail", title: "追查密信", stamp: "FAIL" });
  });

  it("detects location transitions and ignores unchanged or missing previous location", () => {
    const adapter = createMasicStageProjectionAdapter();

    expect(
      adapter.detectVignetteSignal(
        {
          "mvu-base": { env: { location: "白塔广场", locationNote: "石柱林立" } },
        },
        {
          "mvu-base": { env: { location: "雾港码头" } },
        },
      ),
    ).toEqual({
      kind: "location",
      title: "白塔广场",
      subtitle: "石柱林立",
      stamp: "ARRIVAL",
      currentLocation: "白塔广场",
      previousLocation: "雾港码头",
      locationSummary: "石柱林立",
    });

    expect(
      adapter.detectVignetteSignal(
        { "mvu-base": { env: { location: "白塔广场" } } },
        { "mvu-base": { env: { location: "白塔广场" } } },
      ),
    ).toBeNull();

    expect(
      adapter.detectVignetteSignal(
        { "mvu-base": { env: { location: "白塔广场" } } },
        { "mvu-base": { env: {} } },
      ),
    ).toBeNull();
  });

  it("projects progression delta for level-up, exp, currency, and inventory changes", () => {
    const adapter = createMasicStageProjectionAdapter();

    const delta = adapter.projectProgressionDelta?.(
      {
        "mvu-base": { gold: 320 },
        "d20-combat": { level: 3, exp: 950, maxHp: 28, maxMp: 14 },
        "items-economy": {
          inventory: { 治疗药水: 3, 钥匙: 1 },
        },
      },
      {
        "mvu-base": { gold: 200 },
        "d20-combat": { level: 2, exp: 700, maxHp: 22, maxMp: 10 },
        "items-economy": {
          inventory: { 治疗药水: 1, 火把: 2 },
        },
      },
    );

    expect(delta).toEqual({
      mode: "level_up",
      title: "等级提升",
      expDelta: 250,
      currencyDelta: 120,
      currentExp: 950,
      currentCurrency: 320,
      level: 3,
      itemsGained: [
        { name: "治疗药水", delta: 2 },
        { name: "钥匙", delta: 1 },
      ],
      itemsLost: [{ name: "火把", delta: -2 }],
      levelUp: {
        fromLevel: 2,
        toLevel: 3,
        hpGain: 6,
        mpGain: 4,
      },
    });
  });
});
