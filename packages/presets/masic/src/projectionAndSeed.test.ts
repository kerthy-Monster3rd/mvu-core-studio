import { describe, expect, it } from "vitest";
import { translateMasicInitSeed } from "./initSeed.js";
import { buildMasicWorldbookSyncEntries } from "./worldbookProjection.js";

describe("buildMasicWorldbookSyncEntries", () => {
  it("returns empty array when atlas namespace is missing, null, primitive, or an array", () => {
    expect(buildMasicWorldbookSyncEntries({})).toEqual([]);
    expect(buildMasicWorldbookSyncEntries({ atlas: null })).toEqual([]);
    expect(buildMasicWorldbookSyncEntries({ atlas: "invalid" })).toEqual([]);
    expect(buildMasicWorldbookSyncEntries({ atlas: [] })).toEqual([]);
    expect(buildMasicWorldbookSyncEntries({ atlas: {} })).toEqual([]);
  });

  it("ignores non-record nodes/roster containers and invalid or blank entries", () => {
    expect(
      buildMasicWorldbookSyncEntries({
        atlas: {
          nodes: ["not-a-record"],
          roster: null,
        },
      }),
    ).toEqual([]);

    expect(
      buildMasicWorldbookSyncEntries({
        atlas: {
          nodes: {
            n1: null,
            n2: "bad",
            n3: [],
            n4: { name: 123, summary: "numeric name" },
            n5: { name: "   ", summary: "blank name" },
          },
          roster: {
            r1: null,
            r2: 42,
            r3: [],
            r4: { name: undefined, dossier: "missing name" },
            r5: { name: "\t\n", dossier: "whitespace name" },
          },
        },
      }),
    ).toEqual([]);
  });

  it("projects multiple location nodes with summary fallback and danger marker handling", () => {
    const entries = buildMasicWorldbookSyncEntries({
      atlas: {
        nodes: {
          harbor: {
            name: "  雾港码头  ",
            summary: "  终年弥漫海雾的旧港区  ",
            danger: "danger",
          },
          tavern: {
            name: "琥珀酒馆",
            summary: "   ",
            danger: "safe",
          },
          ruins: {
            name: "废弃钟楼",
            summary: 999,
            danger: 123,
          },
        },
      },
    });

    expect(entries).toEqual([
      {
        keyTag: "[LOC_DOSSIER // 雾港码头]",
        keys: ["雾港码头"],
        content: "[LOC_DOSSIER // 雾港码头]\n终年弥漫海雾的旧港区 [曾发生交锋]",
        order: 50,
      },
      {
        keyTag: "[LOC_DOSSIER // 琥珀酒馆]",
        keys: ["琥珀酒馆"],
        content: "[LOC_DOSSIER // 琥珀酒馆]\n已探索地标",
        order: 50,
      },
      {
        keyTag: "[LOC_DOSSIER // 废弃钟楼]",
        keys: ["废弃钟楼"],
        content: "[LOC_DOSSIER // 废弃钟楼]\n已探索地标",
        order: 50,
      },
    ]);
  });

  it("projects multi-character roster with keyword deduplication, dossier fallback, and chronicle filtering", () => {
    const entries = buildMasicWorldbookSyncEntries({
      atlas: {
        roster: {
          c1: {
            name: "  维拉  ",
            dossier: "  白塔调查官  ",
            keywords: ["  维拉 ", "调查官", "", "  ", 42, null, "白塔"],
            chronicle: [
              { time: " 第2日 ", text: "  在码头截获密信  " },
              { time: "   ", text: "与主角结盟" },
              { time: 100, text: "发现暗门" },
              { time: "第3日", text: "   " },
              { time: "第4日", text: 123 },
              null,
              "invalid-event",
            ],
          },
          c2: {
            name: "无名铁匠",
            dossier: 123,
            keywords: "not-an-array",
            chronicle: [{ text: "   " }, null],
          },
          c3: {
            name: "守夜人",
            dossier: "沉默的哨兵",
            chronicle: [],
          },
        },
      },
    });

    expect(entries).toEqual([
      {
        keyTag: "[CHAR_DOSSIER // 维拉]",
        keys: ["维拉", "调查官", "白塔"],
        content: [
          "[CHAR_DOSSIER // 维拉]",
          "白塔调查官",
          "【近期经历】",
          "- [第2日] 在码头截获密信",
          "- [近期] 与主角结盟",
          "- [近期] 发现暗门",
        ].join("\n"),
        order: 52,
      },
      {
        keyTag: "[CHAR_DOSSIER // 无名铁匠]",
        keys: ["无名铁匠"],
        content: "[CHAR_DOSSIER // 无名铁匠]\n",
        order: 52,
      },
      {
        keyTag: "[CHAR_DOSSIER // 守夜人]",
        keys: ["守夜人"],
        content: "[CHAR_DOSSIER // 守夜人]\n沉默的哨兵",
        order: 52,
      },
    ]);
  });

  it("projects nodes before roster entries in combined atlas state", () => {
    const entries = buildMasicWorldbookSyncEntries({
      atlas: {
        nodes: { n1: { name: "北门", summary: "城防要道" } },
        roster: { r1: { name: "队长", dossier: "北门守卫" } },
      },
    });

    expect(entries.map((e) => [e.keyTag, e.order])).toEqual([
      ["[LOC_DOSSIER // 北门]", 50],
      ["[CHAR_DOSSIER // 队长]", 52],
    ]);
  });
});

describe("translateMasicInitSeed", () => {
  it("returns empty deltas for empty or structurally invalid InitVar inputs", () => {
    expect(translateMasicInitSeed({})).toEqual({});
    expect(
      translateMasicInitSeed({
        环境: null,
        主角: [],
        道具: "invalid",
        状态Buff: 123,
        技能: false,
      }),
    ).toEqual({});

    expect(
      translateMasicInitSeed({
        环境: { 时间: "  ", 地点: 12, 当前目标: "", 地点简记: null },
        主角: {
          金钱: Number.NaN,
          精力或法力: Number.POSITIVE_INFINITY,
          当前武器: " ",
          当前防具: 42,
          "理智(底线)": Number.NaN,
          普通字段: 10,
        },
        道具: { 零号药水: 0, 负号箭矢: -3, 坏数据: Number.NaN, 字符串: "2" },
        状态Buff: { 空状态: "  ", 数字状态: 99 },
        技能: { 空技能: "\n", 对象技能: {} },
      }),
    ).toEqual({});
  });

  it("translates full InitVar payload into mvu-base, d20-combat, items-economy, and atlas deltas", () => {
    const deltas = translateMasicInitSeed({
      环境: {
        时间: "  第1日 黄昏  ",
        地点: "  雾港广场  ",
        当前目标: "  调查失踪船员  ",
        地点简记: "  潮湿石板路与旧灯塔  ",
      },
      主角: {
        金钱: 128.9,
        精力或法力: 45.7,
        精力: 99,
        法力: 88,
        当前武器: "  短剑  ",
        当前防具: "  皮甲  ",
        "理智(底线)": 74.6,
        "腐化(底线)": -12,
        "意志(底线)": 0,
        "非法(底线)": "80",
      },
      道具: {
        治疗药水: 3.9,
        火把: 2,
        损坏道具: 0,
        负债凭证: -1,
      },
      状态Buff: {
        海雾庇护: "  隐匿+1  ",
        无效Buff: "   ",
      },
      技能: {
        潜行: "  熟练  ",
        无效技能: 123,
      },
    });

    expect(deltas).toEqual({
      "mvu-base": {
        goldSet: 128,
        env: {
          time: "第1日 黄昏",
          location: "雾港广场",
          currentGoal: "调查失踪船员",
          locationNote: "潮湿石板路与旧灯塔",
        },
        baselineMeters: {
          "理智(底线)": { current: 75 },
          "腐化(底线)": { current: 0 },
          "意志(底线)": { current: 0 },
        },
        buffsSet: {
          海雾庇护: "隐匿+1",
        },
        skillsSet: {
          潜行: "熟练",
        },
      },
      "d20-combat": {
        mpSet: 45,
        weapon: "短剑",
        armor: "皮甲",
      },
      "items-economy": {
        equippedWeapon: "短剑",
        equippedArmor: "皮甲",
        inventorySet: {
          治疗药水: 3,
          火把: 2,
        },
      },
      atlas: {
        time: "第1日 黄昏",
        location: "雾港广场",
        locationSummary: "潮湿石板路与旧灯塔",
      },
    });
  });

  it("handles MP alias fallback precedence (精力或法力 ?? 精力 ?? 法力) and numeric boundary clamping", () => {
    expect(
      translateMasicInitSeed({
        主角: { 金钱: -50, 精力或法力: 0, 精力: 30, 法力: 40 },
      }),
    ).toEqual({
      "mvu-base": { goldSet: 0 },
      "d20-combat": { mpSet: 0 },
    });

    expect(
      translateMasicInitSeed({
        主角: { 精力: 22.8, 法力: 50 },
      }),
    ).toEqual({
      "d20-combat": { mpSet: 22 },
    });

    expect(
      translateMasicInitSeed({
        主角: { 法力: -15.4 },
      }),
    ).toEqual({
      "d20-combat": { mpSet: 0 },
    });
  });

  it("only emits namespaces that actually receive valid translated fields", () => {
    expect(
      translateMasicInitSeed({
        环境: { 当前目标: "仅更新目标" },
      }),
    ).toEqual({
      "mvu-base": {
        env: { currentGoal: "仅更新目标" },
      },
    });

    expect(
      translateMasicInitSeed({
        道具: { 碎片: 0.7 },
      }),
    ).toEqual({
      "items-economy": {
        inventorySet: { 碎片: 0 },
      },
    });
  });
});
