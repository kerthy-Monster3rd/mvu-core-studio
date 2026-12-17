import type { CqRig, NormalizedCharacterProfile } from "@mvu/pixel-core";
import { createWorldAdapterRegistry, normalizeCharacterProfile } from "@mvu/pixel-core";
import type { StageDomainProjectionAdapter } from "@mvu/protocol";
import { describe, expect, it } from "vitest";
import { createStageCanvasKernel } from "./canvasKernel.js";
import {
  CHARACTER_PARSER_VER,
  type CharacterChangeKind,
  computeCharacterDiff,
  createCharacterParser,
  decodeSpriteDna,
  extractTraits,
  normalizeCharacterScene,
  parsePanelMetrics,
} from "./characterParser.js";
import { createHd2dTheaterSuite } from "./hd2dStageRenderer.js";
import {
  classifyCheckCategory,
  createNoncombatParser,
  detectSettlement,
  detectVignetteDiff,
  NONCOMBAT_PARSER_VER,
  normalizeCheckScene,
  normalizeLootScene,
  normalizeTurnDelta,
  normalizeVignetteScene,
} from "./noncombatParser.js";

function createTestDeps(packs?: readonly string[]) {
  const kernel = createStageCanvasKernel({ paletteId: "octopath_hd2d" }, null);
  const worldAdapters = createWorldAdapterRegistry();
  if (packs) {
    worldAdapters.setEnabledPacks(packs);
  }
  return { kernel, worldAdapters };
}

function makeDummyRig(id: string): CqRig {
  return {
    id,
    name: id,
    stageW: 16,
    stageH: 16,
    outlineMode: "none",
    outlineRatio: 0.2,
    palette: { A: { hex: "#ffaa00", name: "accent" } },
    layers: [],
  };
}

describe("noncombatParser (zero-DOM pure parser)", () => {
  describe("detectSettlement", () => {
    it("returns null for non-settlement or invalid payloads", () => {
      expect(detectSettlement(null)).toBeNull();
      expect(detectSettlement(undefined)).toBeNull();
      expect(detectSettlement("invalid")).toBeNull();
      expect(detectSettlement({})).toBeNull();
      expect(detectSettlement({ rawLines: ["类型：检定｜结果：成功"] })).toBeNull();
    });

    it("parses rawLines header with full-width and ASCII delimiters", () => {
      const res = detectSettlement(
        {
          rawLines: [
            "类型：结算｜项目：夜袭清算｜声望：+15 | 消耗: 药水x1 | 无冒号片段 | :空键",
            "备注：全员存活",
          ],
        },
        { __mvu_turn_delta: { expDelta: 30 } },
      );

      expect(res).not.toBeNull();
      expect(res?.isSettlement).toBe(true);
      expect(res?.topic).toBe("夜袭清算");
      expect(res?.hasTurnDelta).toBe(true);
      expect(res?.rows).toEqual([
        { k: "声望", v: "+15" },
        { k: "消耗", v: "药水x1" },
        { k: "备注", v: "全员存活" },
      ]);
    });

    it("falls back to changes, rules, effect, and settlement when rawLines yields no rows", () => {
      const res = detectSettlement({
        isSettlement: true,
        changes: ["金币 +20", "  "],
        rules: ["黑市税率 10%"],
        effect: "解锁秘密通道",
        settlement: "委托完成",
      });

      expect(res).not.toBeNull();
      expect(res?.topic).toBe("事件结算");
      expect(res?.hasTurnDelta).toBe(false);
      expect(res?.rows).toEqual([
        { k: "变动", v: "金币 +20" },
        { k: "规则", v: "黑市税率 10%" },
        { k: "效果", v: "解锁秘密通道" },
        { k: "结算", v: "委托完成" },
      ]);
    });

    it("keeps explicit topic over rawLines 项目 field", () => {
      const res = detectSettlement({
        topic: "主线结算",
        rawLines: ["类型: 结算 | 项目: 副标题 | 奖励: 徽章"],
      });
      expect(res?.topic).toBe("主线结算");
      expect(res?.rows).toEqual([
        { k: "项目", v: "副标题" },
        { k: "奖励", v: "徽章" },
      ]);
    });
  });

  describe("normalizeTurnDelta", () => {
    it("falls back to floorVars.__mvu_turn_delta and defaults safely on invalid inputs", () => {
      const empty = normalizeTurnDelta(null, null);
      expect(empty).toEqual({
        mode: "loot",
        title: "战利品结算",
        expDelta: 0,
        goldDelta: 0,
        itemsGained: [],
        itemsLost: [],
        levelUp: null,
        curExp: 0,
        curGold: 0,
        lvl: 1,
      });

      const fromFloor = normalizeTurnDelta(
        { unrelated: true },
        {
          __mvu_turn_delta: {
            expDelta: 120,
            goldDelta: 45,
            itemsGained: [{ name: "秘银短剑", delta: 1 }, "治疗药水", { name: "   " }],
            itemsLost: [{ name: "铁钥匙", delta: -1 }, "干粮"],
            curExp: 320,
            curGold: 180,
            lvl: 3,
          },
        },
      );
      expect(fromFloor.mode).toBe("loot");
      expect(fromFloor.expDelta).toBe(120);
      expect(fromFloor.goldDelta).toBe(45);
      expect(fromFloor.itemsGained).toEqual([
        { name: "秘银短剑", delta: 1 },
        { name: "治疗药水", delta: 1 },
      ]);
      expect(fromFloor.itemsLost).toEqual([
        { name: "铁钥匙", delta: -1 },
        { name: "干粮", delta: -1 },
      ]);
      expect(fromFloor.lvl).toBe(3);
    });

    it("normalizes levelUp payload and switches mode to lvup", () => {
      const res = normalizeTurnDelta({
        levelUp: {
          fromLvl: 4,
          toLvl: 5,
          pb: 3,
          hpGain: 8,
          mpGain: 4,
          grantedItems: ["职业徽章"],
        },
      });
      expect(res.mode).toBe("lvup");
      expect(res.title).toBe("等级提升");
      expect(res.lvl).toBe(5);
      expect(res.levelUp).toEqual({
        fromLvl: 4,
        toLvl: 5,
        pb: 3,
        hpGain: 8,
        mpGain: 4,
        grantedItems: ["职业徽章"],
      });
    });
  });

  describe("detectVignetteDiff", () => {
    it("returns empty diff when baseline is lost or stats are non-records", () => {
      expect(detectVignetteDiff(null, {}).kind).toBeNull();
      expect(detectVignetteDiff({}, null).kind).toBeNull();
      expect(
        detectVignetteDiff(
          { 主角: { 生命值: 2, 最大生命值: 20 } },
          { 主角: { 生命值: 18, 最大生命值: 20 } },
          { isBaselineLost: true },
        ).kind,
      ).toBeNull();
    });

    it("detects Priority 1 crisis via 底线 metric crossing <=30% even when hasMainTheater is true", () => {
      const res = detectVignetteDiff(
        { 主角: { "无效（底线）": "未知", "理智（底线）": "3 / 10" } },
        { 主角: { "理智（底线）": "7 / 10" } },
        { hasMainTheater: true },
      );
      expect(res.kind).toBe("crisis");
      expect(res.crisisDiff).toEqual({ base: "理智", cur: 3, max: 10, prev: 7 });
    });

    it("does not re-trigger crisis when 底线 was already <=30%, and defaults missing prev to max", () => {
      const alreadyLow = detectVignetteDiff(
        { 主角: { "理智(底线)": "2/10" } },
        { 主角: { "理智(底线)": "3/10" } },
      );
      expect(alreadyLow.kind).toBeNull();

      const missingPrev = detectVignetteDiff({ 主角: { "理智(底线)": "2/10" } }, { 主角: {} });
      expect(missingPrev.kind).toBe("crisis");
      expect(missingPrev.crisisDiff).toEqual({ base: "理智", cur: 2, max: 10, prev: 10 });
    });

    it("detects Priority 1 crisis via HP dropping to <=30%", () => {
      const res = detectVignetteDiff(
        { 主角: { 生命值: 6, 最大生命值: 20 } },
        { 主角: { 生命值: 14, 最大生命值: 20 } },
      );
      expect(res.kind).toBe("crisis");
      expect(res.crisisDiff).toEqual({ base: "生命值", cur: 6, max: 20, prev: 14 });
    });

    it("suppresses Priority 2/3/4 when hasMainTheater is true", () => {
      const res = detectVignetteDiff(
        {
          主角: { 生命值: 20, 最大生命值: 20 },
          任务: { 寻找圣杯: "已完成" },
          环境: { 地点: "圣殿" },
        },
        {
          主角: { 生命值: 10, 最大生命值: 20 },
          任务: { 寻找圣杯: "进行中" },
          环境: { 地点: "酒馆" },
        },
        { hasMainTheater: true },
      );
      expect(res.kind).toBeNull();
    });

    it("detects Priority 2 rest via HP/MP recovery or cleared debuffs", () => {
      const hpRest = detectVignetteDiff(
        {
          主角: { 生命值: 18, 魔力值: 10 },
          角色: { 艾琳: "友方", 雷欧: "友方", 露娜: "友方", 凯撒: "友方" },
        },
        { 主角: { 生命值: 12, 魔力值: 10 } },
      );
      expect(hpRest.kind).toBe("rest");
      expect(hpRest.restDiff).toEqual({
        hpUp: 6,
        mpUp: 0,
        clearedDebuff: 0,
        allies: ["艾琳", "雷欧", "露娜"],
      });

      const debuffRest = detectVignetteDiff(
        { 主角: { 生命值: 10, 魔力值: 10 }, 状态Buff: {} },
        {
          主角: { 生命值: 10, 魔力值: 10 },
          状态Buff: { 中毒: "持续2回合（负面）", 灼烧: "每回合-2（负面）" },
        },
      );
      expect(debuffRest.kind).toBe("rest");
      expect(debuffRest.restDiff?.clearedDebuff).toBeGreaterThan(0);

      const minorGain = detectVignetteDiff(
        { 主角: { 生命值: 12, 魔力值: 12 } },
        { 主角: { 生命值: 10, 魔力值: 10 } },
      );
      expect(minorGain.kind).toBeNull();
    });

    it.each([
      {
        label: "add new quest",
        curQ: { 调查钟楼: "前往顶层" },
        prevQ: {},
        expected: { op: "add", title: "调查钟楼", sub: "前往顶层", stamp: "NEW" },
      },
      {
        label: "complete quest",
        curQ: { 调查钟楼: "已完成交付" },
        prevQ: { 调查钟楼: "前往顶层" },
        expected: { op: "done", title: "调查钟楼", sub: "已完成交付", stamp: "DONE" },
      },
      {
        label: "fail quest",
        curQ: { 调查钟楼: "任务失败" },
        prevQ: { 调查钟楼: "前往顶层" },
        expected: { op: "fail", title: "调查钟楼", sub: "任务失败", stamp: "FAIL" },
      },
      {
        label: "update quest step",
        curQ: { 调查钟楼: "找到齿轮钥匙" },
        prevQ: { 调查钟楼: "前往顶层" },
        expected: { op: "update", title: "调查钟楼", sub: "找到齿轮钥匙", stamp: "STEP" },
      },
    ])("detects Priority 3 quest diff: $label", ({ curQ, prevQ, expected }) => {
      const res = detectVignetteDiff({ 任务: curQ }, { 任务: prevQ });
      expect(res.kind).toBe("quest");
      expect(res.questDiff).toEqual(expected);
    });

    it("detects Priority 4 location switch and ignores unchanged/empty locations", () => {
      const moved = detectVignetteDiff(
        { 环境: { 地点: "灰烬港", 场景简记: "海雾弥漫的码头" } },
        { 环境: { 地点: "白银城" } },
      );
      expect(moved.kind).toBe("location");
      expect(moved.locDiff).toEqual({
        curLoc: "灰烬港",
        prevLoc: "白银城",
        locSummary: "海雾弥漫的码头",
      });

      expect(
        detectVignetteDiff({ 环境: { 地点: "灰烬港" } }, { 环境: { 地点: "灰烬港" } }).kind,
      ).toBeNull();
      expect(detectVignetteDiff({ 环境: { 地点: "灰烬港" } }, { 环境: {} }).kind).toBeNull();
    });
  });

  describe("classifyCheckCategory", () => {
    it.each([
      { text: "潜行绕过守卫", cat: "stealth", pose: "walk", toneKey: "VIOLET", badge: "STEALTH" },
      { text: "说服商会会长议价", cat: "social", pose: "cast", toneKey: "GOLD", badge: "SOCIAL" },
      { text: "解析古代奥术符文", cat: "arcane", pose: "cast", toneKey: "CYAN", badge: "ARCANA" },
      { text: "骇入终端并拆弹", cat: "craft", pose: "cast", toneKey: "GREEN", badge: "CRAFT" },
      {
        text: "察觉暗门追踪足迹",
        cat: "observe",
        pose: "idle",
        toneKey: "CYAN",
        badge: "INVESTIGATE",
      },
      { text: "徒手攀爬悬崖", cat: "athletic", pose: "walk", toneKey: "GOLD", badge: "CHECK" },
      { text: null, cat: "athletic", pose: "walk", toneKey: "GOLD", badge: "CHECK" },
    ])("classifies $text -> $cat", ({ text, cat, pose, toneKey, badge }) => {
      expect(classifyCheckCategory(text)).toEqual({ cat, pose, toneKey, badge });
    });
  });

  describe("normalizeCheckScene / normalizeLootScene / normalizeVignetteScene", () => {
    it("normalizes check scenes with multiple outcomes and caps events at 6", () => {
      const { kernel, worldAdapters } = createTestDeps(["realistic"]);
      const parser = createNoncombatParser(kernel, worldAdapters);
      expect(parser.PARSER_VER).toBe(NONCOMBAT_PARSER_VER);

      const data = parser.normalizeCheckScene(
        "check",
        {
          checks: [
            {
              topic: "潜行开锁",
              formula: "1d20(20)+5=25 vs DC15",
              result: "大成功",
              effect: "无声开启",
            },
            {
              topic: "说服卫兵",
              formula: "1d20(1)+2=3 vs DC15",
              result: "大失败",
              effect: "引起警觉",
            },
            {
              topic: "察觉陷阱",
              formula: "1d20(14)+4=18 vs DC15",
              result: "成功",
              effect: "发现机关",
            },
            { topic: "攀爬城墙", formula: "1d20(4)+1=5 vs DC15", result: "失败", effect: "滑落" },
            {
              topic: "炼金调配",
              formula: "1d20(12)+3=15 vs DC15",
              result: "成功",
              effect: "制成药剂",
            },
            {
              topic: "奥术解析",
              formula: "1d20(15)+2=17 vs DC14",
              result: "成功",
              effect: "破译铭文",
            },
            {
              topic: "超出上限项",
              formula: "1d20(10)=10 vs DC10",
              result: "成功",
              effect: "应被截断",
            },
          ],
        },
        { seed: 777, geneSeed: 888, heroName: "林枫", heroRole: "游侠" },
        { floorId: 12, isStudio: true, statData: { 环境: { 地点: "旧钟楼", 时间: "深夜" } } },
      );

      expect(data.context.floorId).toBe(12);
      expect(data.context.seed).toBe(777);
      expect(data.context.geneSeed).toBe(888);
      expect(data.context.worldDomain).toBe("grounded");
      expect(data.roster.allies[0]?.name).toBe("林枫");
      expect(data.control.isStudio).toBe(true);
      expect(data.timeline.events).toHaveLength(6);

      const [critEv, fumbleEv, passEv, failEv] = data.timeline.events;
      expect(critEv?.toneKey).toBe("GOLD");
      expect(critEv?.stamp).toBe("CRIT // PASS");
      expect(critEv?.endPose).toBe("victory");

      expect(fumbleEv?.toneKey).toBe("RED");
      expect(fumbleEv?.stamp).toBe("FUMBLE // FAIL");
      expect(fumbleEv?.endPose).toBe("hurt");

      expect(passEv?.toneKey).toBe("GREEN");
      expect(passEv?.stamp).toBe("CHECK // PASS");

      expect(failEv?.toneKey).toBe("RED");
      expect(failEv?.stamp).toBe("CHECK // FAIL");
    });

    it("falls back to single check event when parsed.checks is absent", () => {
      const { kernel, worldAdapters } = createTestDeps();
      const data = normalizeCheckScene(
        "check",
        { topic: "基础检定", formula: "1d20(16)+2=18 vs DC12", result: "成功" },
        {},
        {},
        kernel,
        worldAdapters,
      );
      expect(data.timeline.events).toHaveLength(1);
      expect(data.timeline.events[0]?.topic).toBe("基础检定");
      expect(data.context.loc).toBe("未知区域");
    });

    it("normalizes loot, milestone lvup, and settlement scenes with custom item matching", () => {
      const { kernel, worldAdapters } = createTestDeps();
      const customRig = makeDummyRig("custom_relic");
      worldAdapters.register("relic_pack", {
        label: "遗物扩展包",
        items: [
          {
            id: "relic_regex",
            name: "星辰碎片",
            label: "星尘",
            matchRegex: "星辰",
            toneKey: "GOLD",
            rig: customRig,
          },
          {
            id: "relic_name",
            name: "赤铁密钥",
            label: "密钥",
            matchRegex: "",
            toneKey: "CYAN",
            rig: customRig,
          },
          {
            id: "relic_label",
            name: "未知物",
            label: "秘药",
            matchRegex: "",
            toneKey: "GREEN",
            rig: customRig,
          },
        ],
      });
      worldAdapters.enablePack("relic_pack");

      const loot = normalizeLootScene(
        "loot",
        {
          expDelta: 80,
          goldDelta: 150,
          itemsGained: [
            { name: "【史诗】星辰碎片", delta: 2 },
            { name: "赤铁密钥", delta: 1 },
            { name: "恢复秘药", delta: 3 },
          ],
          itemsLost: [{ name: "破损匕首", delta: -1 }],
        },
        {},
        {},
        kernel,
        worldAdapters,
      );
      expect(loot.delta.mode).toBe("loot");
      expect(loot.timeline.durationMs).toBe(1850);
      expect(loot.delta.itemsGained.map((i) => i.customIconId)).toEqual([
        "relic_regex",
        "relic_name",
        "relic_label",
      ]);
      expect(loot.delta.itemsLost).toHaveLength(1);

      const lvup = normalizeLootScene(
        "lvup",
        {
          levelUp: {
            fromLvl: 4,
            toLvl: 5,
            pb: 3,
            hpGain: 10,
            mpGain: 6,
            grantedItems: ["技能A", "技能B", "技能C", "技能D", "技能E"],
          },
        },
        {},
        {},
        kernel,
        worldAdapters,
      );
      expect(lvup.delta.mode).toBe("lvup");
      expect(lvup.timeline.durationMs).toBe(2200);
      expect(lvup.delta.levelUp?.isMilestone).toBe(true);
      expect(lvup.delta.levelUp?.grantedItems).toHaveLength(4);

      const settlement = normalizeLootScene(
        "loot",
        {
          rawLines: ["类型：结算｜项目：营地整备｜士气：+10"],
        },
        {},
        {},
        kernel,
        worldAdapters,
      );
      expect(settlement.delta.mode).toBe("settlement");
      expect(settlement.delta.isSettlement).toBe(true);
      expect(settlement.timeline.durationMs).toBe(1500);
      expect(settlement.delta.rows).toEqual([{ k: "士气", v: "+10" }]);
    });

    it("normalizes vignette scenes from auto-diff and explicit overrides", () => {
      const { kernel, worldAdapters } = createTestDeps();

      // Auto-detect rest with allies dedup (excluding hero name) & subtitle assembly
      const restScene = normalizeVignetteScene(
        "vignette",
        {},
        {},
        {
          statData: {
            主角: { 姓名: "林枫", 生命值: 20, 魔力值: 15 },
            角色: { 林枫: "主角", 艾琳: "友方", 雷欧: "友方" },
            状态Buff: {},
            环境: { 地点: "林间营地" },
          },
          prevStat: {
            主角: { 姓名: "林枫", 生命值: 10, 魔力值: 8 },
            状态Buff: { 中毒: "每回合-2（负面）" },
            环境: { 地点: "林间营地" },
          },
        },
        kernel,
        worldAdapters,
      );
      expect(restScene.delta.vignetteType).toBe("rest");
      expect(restScene.delta.subtitle).toBe("HP+10 · MP+7 · CLEANSED");
      expect(restScene.delta.stamp).toBe("RESTED");
      expect(restScene.roster.allies.map((a) => a.name)).toEqual(["林枫", "艾琳"]);

      // Explicit crisis override with pct clamping
      const crisisScene = normalizeVignetteScene(
        "vignette",
        { vignetteType: "crisis", vignetteData: { base: "理智", cur: 2, max: 10, prev: 6 } },
        {},
        {},
        kernel,
        worldAdapters,
      );
      expect(crisisScene.delta.vignetteType).toBe("crisis");
      expect(crisisScene.delta.title).toBe("理智");
      expect(crisisScene.delta.subtitle).toBe("2 / 10");
      expect(crisisScene.delta.pct).toBe(20);
      expect(crisisScene.delta.stamp).toBe("WARNING");

      // Invalid vignetteType falls back to location and uses FROM prevLoc
      const locFallback = normalizeVignetteScene(
        "vignette",
        {
          vignetteType: "unknown_kind",
          vignetteData: { curLoc: "钟楼", prevLoc: "广场" },
        },
        {},
        {},
        kernel,
        worldAdapters,
      );
      expect(locFallback.delta.vignetteType).toBe("location");
      expect(locFallback.delta.title).toBe("钟楼");
      expect(locFallback.delta.subtitle).toBe("FROM 广场");
      expect(locFallback.delta.stamp).toBe("ARRIVED");
    });
  });
});

describe("characterParser (zero-DOM pure parser)", () => {
  describe("parsePanelMetrics", () => {
    it.each([
      {
        label: "standard combat panel",
        input: "HP: 45 | AC：14 | DC=13",
        expected: {
          hp: 45,
          ac: 14,
          dc: 13,
          isCivilian: false,
          threat: 64,
          statPills: ["HP 45", "AC 14", "DC 13"],
        },
      },
      {
        label: "boss HP >= 80 floor",
        input: "生命值 90 / 护甲 12",
        expected: {
          hp: 90,
          ac: 12,
          dc: 0,
          isCivilian: false,
          threat: 88,
          statPills: ["HP 90", "AC 12"],
        },
      },
      {
        label: "explicit civilian",
        input: "平民，无武装",
        expected: {
          hp: 0,
          ac: 0,
          dc: 0,
          isCivilian: true,
          threat: 18,
          statPills: [],
        },
      },
      {
        label: "null / malformed input",
        input: null,
        expected: {
          hp: 0,
          ac: 0,
          dc: 0,
          isCivilian: true,
          threat: 18,
          statPills: [],
        },
      },
    ])("parses $label", ({ input, expected }) => {
      expect(parsePanelMetrics(input)).toEqual(expected);
    });
  });

  describe("extractTraits", () => {
    it("extracts all trait buckets, concatenates appearance entries, and ignores blanks", () => {
      const traits = extractTraits([
        { k: "性格底色", v: "沉稳冷静" },
        { k: "语言风格", v: "言简意赅" },
        { k: "典型台词", v: "别挡路。" },
        { k: "外观", v: "银发" },
        { k: "武装特征", v: "黑铁长枪" },
        { k: "关系态度", v: "警惕中带信任" },
        { k: "当前状态", v: "轻伤" },
        { k: " ", v: "ignored" },
        { k: "无值", v: "" },
      ]);
      expect(traits).toEqual({
        personality: "沉稳冷静",
        speechStyle: "言简意赅",
        quote: "别挡路。",
        appearance: "银发 黑铁长枪",
        relation: "警惕中带信任",
        status: "轻伤",
      });

      expect(extractTraits(undefined)).toEqual({
        personality: "",
        speechStyle: "",
        quote: "",
        appearance: "",
        relation: "",
        status: "",
      });
    });
  });

  describe("decodeSpriteDna", () => {
    it.each([
      {
        label: "male cyber visor floating",
        parsed: { target: "少年骇客", camp: "中立", role: "赛博目镜浮空体", panel: "HP 30" },
        headBase: "male",
        blushMode: "none",
        faceSlot: "visor_scan",
        poseState: "float",
      },
      {
        label: "universal scholar scarred downed",
        parsed: { target: "未知学者", camp: "中立", role: "战损独眼", panel: "重伤昏迷" },
        headBase: "universal",
        blushMode: "auto",
        faceSlot: "scarred",
        poseState: "downed",
      },
      {
        label: "female awakened glow",
        parsed: { target: "艾琳", camp: "友方", role: "觉醒圣女", panel: "HP 50" },
        headBase: "female",
        blushMode: "auto",
        faceSlot: "glow",
        poseState: "stand",
      },
      {
        label: "female cold expression",
        parsed: { target: "霜刃", camp: "敌方", role: "冷峻刺客", panel: "HP 40" },
        headBase: "female",
        blushMode: "auto",
        faceSlot: "cold",
        poseState: "stand",
      },
      {
        label: "default female smile",
        parsed: { target: "小梅", camp: "友方", role: "旅店侍者", panel: "平民" },
        headBase: "female",
        blushMode: "auto",
        faceSlot: "smile",
        poseState: "stand",
      },
    ])("decodes DNA for $label", ({ parsed, headBase, blushMode, faceSlot, poseState }) => {
      const { kernel } = createTestDeps();
      const profile = normalizeCharacterProfile(parsed, {});
      const metrics = parsePanelMetrics(profile.panel);
      const traits = extractTraits(profile.details);
      const dna = decodeSpriteDna(profile, metrics, traits, null, 1, kernel);

      expect(dna.headBase).toBe(headBase);
      expect(dna.blushMode).toBe(blushMode);
      expect(dna.faceSlot).toBe(faceSlot);
      expect(dna.poseState).toBe(poseState);
    });
  });

  describe("computeCharacterDiff", () => {
    const buildProfile = (raw: Record<string, unknown>): NormalizedCharacterProfile =>
      normalizeCharacterProfile(raw, {});

    it("returns debut when baseline is lost, modeOverride is debut, or no previous data exists", () => {
      const { kernel } = createTestDeps();
      const cur = buildProfile({ target: "凯恩", camp: "友方", role: "骑士", panel: "HP 40" });
      const metrics = parsePanelMetrics(cur.panel);
      const traits = extractTraits(cur.details);

      expect(
        computeCharacterDiff(cur, metrics, traits, { isBaselineLost: true }, kernel).mode,
      ).toBe("debut");
      expect(
        computeCharacterDiff(
          cur,
          metrics,
          traits,
          { prevParsed: { target: "凯恩", camp: "敌方" }, modeOverride: "debut" },
          kernel,
        ).mode,
      ).toBe("debut");
      expect(computeCharacterDiff(cur, metrics, traits, {}, kernel).mode).toBe("debut");
    });

    it("detects camp_flip, role_evolve, panel_upgrade, relation_shift, and status_shift with priority", () => {
      const { kernel } = createTestDeps();
      const cur = buildProfile({
        target: "莫德雷德",
        camp: "敌方",
        role: "深渊骑士",
        panel: "HP 10 AC 16",
        details: [
          { k: "关系", v: "决裂" },
          { k: "状态", v: "重伤濒死" },
        ],
      });
      const metrics = parsePanelMetrics(cur.panel);
      const traits = extractTraits(cur.details);

      const diff = computeCharacterDiff(
        cur,
        metrics,
        traits,
        {
          prevParsed: {
            target: "莫德雷德",
            camp: "友方",
            role: "见习骑士",
            panel: "HP 60 AC 14",
            details: [
              { k: "关系", v: "同伴" },
              { k: "状态", v: "正常" },
            ],
          },
        },
        kernel,
      );

      expect(diff.mode).toBe("change");
      expect(diff.primaryKind).toBe("camp_flip");
      expect(diff.isRecovery).toBe(false);
      expect(diff.changeKinds).toEqual(
        expect.arrayContaining<CharacterChangeKind>([
          "camp_flip",
          "role_evolve",
          "status_shift",
          "relation_shift",
        ]),
      );
      expect(diff.changes).toHaveLength(3);
    });

    it("parses snapshot from prevStat['角色'] and detects recovery status_shift", () => {
      const { kernel } = createTestDeps();
      const cur = buildProfile({
        target: "艾琳",
        camp: "友方",
        role: "白袍药师",
        panel: "HP 42 AC 12",
        details: [{ k: "状态", v: "已痊愈振作" }],
      });
      const metrics = parsePanelMetrics(cur.panel);
      const traits = extractTraits(cur.details);

      const diff = computeCharacterDiff(
        cur,
        metrics,
        traits,
        {
          prevStat: {
            角色: {
              艾琳: "见习药师｜友方｜HP 30 AC 11",
            },
          },
        },
        kernel,
      );
      expect(diff.mode).toBe("change");
      expect(diff.primaryKind).toBe("role_evolve");
      expect(diff.isRecovery).toBe(true);
      expect(diff.changeKinds).toContain("panel_upgrade");
      expect(diff.changeKinds).toContain("status_shift");
    });

    it("supports forceChangeKind and modeOverride='change' even with identical profiles", () => {
      const { kernel } = createTestDeps();
      const cur = buildProfile({ target: "琳", camp: "中立", role: "商人", panel: "平民" });
      const metrics = parsePanelMetrics(cur.panel);
      const traits = extractTraits(cur.details);

      const forced = computeCharacterDiff(
        cur,
        metrics,
        traits,
        {
          prevParsed: { target: "琳", camp: "中立", role: "商人", panel: "平民" },
          forceChangeKind: "relation_shift",
        },
        kernel,
      );
      expect(forced.mode).toBe("change");
      expect(forced.primaryKind).toBe("relation_shift");
      expect(forced.changes).toEqual([
        { field: "状态", prev: "旧态", cur: "新态", toneKey: "GOLD" },
      ]);

      const modeOnly = computeCharacterDiff(
        cur,
        metrics,
        traits,
        {
          prevParsed: { target: "琳", camp: "中立", role: "商人", panel: "平民" },
          modeOverride: "change",
        },
        kernel,
      );
      expect(modeOnly.mode).toBe("change");
      expect(modeOnly.primaryKind).toBe("role_evolve");
    });
  });

  describe("normalizeCharacterScene", () => {
    it("resolves boss enemy, fantasy shadow enemy, ally sub-tones, and civilian debut variants", () => {
      const { kernel, worldAdapters } = createTestDeps(["realistic", "fantasy"]);
      const parser = createCharacterParser(kernel, worldAdapters);
      expect(parser.PARSER_VER).toBe(CHARACTER_PARSER_VER);

      const boss = parser.normalizeCharacterScene({
        parsed: { target: "灾厄魔王", camp: "敌方", role: "统帅", panel: "HP 120 AC 18 DC 16" },
      });
      expect(boss.roster.character.toneKey).toBe("RED");
      expect(boss.roster.character.stageVariant).toBe("boss_rift");
      expect(boss.roster.character.waveform).toBe("MANIC_SPIKE");
      expect(boss.roster.character.sealText).toBe("BOSS");
      expect(boss.roster.character.badgeText).toBe("CHAR // MENACE");
      expect(boss.context.atmo).toBe("war");
      expect(boss.context.weather).toBe("embers");

      const shadowEnemy = parser.normalizeCharacterScene({
        parsed: { target: "幽影刺客", camp: "敌方", role: "暗影潜伏者", panel: "HP 40 AC 14" },
      });
      expect(shadowEnemy.roster.character.toneKey).toBe("VIOLET");
      expect(shadowEnemy.roster.character.stageVariant).toBe("heroic_cut");
      expect(shadowEnemy.roster.character.sealText).toBe("HOSTILE");

      const allyKnight = parser.normalizeCharacterScene({
        parsed: { target: "阿瑟", camp: "友方", role: "白银骑士", panel: "HP 50 AC 16" },
      });
      expect(allyKnight.roster.character.toneKey).toBe("CYAN");
      expect(allyKnight.roster.character.stageVariant).toBe("heroic_cut");
      expect(allyKnight.roster.character.waveform).toBe("SQUARE_DATA");
      expect(allyKnight.roster.character.sealText).toBe("ALLY");

      const allyHealer = parser.normalizeCharacterScene({
        parsed: { target: "莉娜", camp: "盟友", role: "森林药师", panel: "HP 28 AC 11" },
      });
      expect(allyHealer.roster.character.toneKey).toBe("GREEN");

      const civilian = parser.normalizeCharacterScene({
        parsed: { target: "老周", camp: "中立", role: "酒馆掌柜", panel: "平民" },
      });
      expect(civilian.roster.character.stageVariant).toBe("dossier");
      expect(civilian.roster.character.waveform).toBe("HEARTBEAT");
      expect(civilian.roster.character.sealText).toBe("RECORD");
      expect(civilian.roster.character.badgeText).toBe("CHAR // ENTRY");
    });

    it("resolves change-mode tone, waveform, seal, prevSpriteDna, and controlOverrides", () => {
      const { kernel, worldAdapters } = createTestDeps(["realistic"]);

      const campFlip = normalizeCharacterScene(
        {
          parsed: { target: "维克多", camp: "敌方", role: "叛逃剑士", panel: "HP 65 AC 15" },
          prevParsed: { target: "维克多", camp: "友方", role: "守卫剑士", panel: "HP 65 AC 15" },
          scene: { seed: 42 },
          floorCtx: { floorId: 5, timebarText: "第3天 21:00｜黑铁堡垒" },
          controlOverrides: {
            geneSeed: 99,
            dnaLock: { headBase: "male", poseState: "float", faceSlot: "auto" },
            outlineRatio: 0.9,
            playbackSpeed: 1.5,
            enableFrameBreak: false,
            plaquePreview: true,
          },
        },
        kernel,
        worldAdapters,
      );

      expect(campFlip.timeline.mode).toBe("change");
      expect(campFlip.timeline.durationMs).toBe(1850);
      expect(campFlip.delta.characterDiff.primaryKind).toBe("camp_flip");
      expect(campFlip.delta.characterDiff.prevSpriteDna).not.toBeNull();
      expect(campFlip.delta.characterDiff.prevToneKey).toBe("CYAN");
      expect(campFlip.roster.character.sealText).toBe("BETRAY");
      expect(campFlip.roster.character.stageVariant).toBe("boss_rift");
      expect(campFlip.roster.character.waveform).toBe("MANIC_SPIKE");
      expect(campFlip.roster.character.spriteDna.headBase).toBe("male");
      expect(campFlip.roster.character.spriteDna.poseState).toBe("float");
      expect(campFlip.control.outlineRatio).toBe(0.4);
      expect(campFlip.control.playbackSpeed).toBe(1.5);
      expect(campFlip.control.enableFrameBreak).toBe(false);
      expect(campFlip.control.plaquePreview).toBe(true);
      expect(campFlip.context.worldDomain).toBe("grounded");
      expect(campFlip.context.floorId).toBe(5);
    });

    it("resolves grounded role_evolve, status_shift (downed & recover), and malformed empty input", () => {
      const { kernel, worldAdapters } = createTestDeps(["realistic"]);

      const evolved = normalizeCharacterScene(
        {
          parsed: { target: "阿历克斯", camp: "中立", role: "首席特工", panel: "HP 45" },
          prevParsed: { target: "阿历克斯", camp: "中立", role: "外勤侦探", panel: "HP 45" },
        },
        kernel,
        worldAdapters,
      );
      expect(evolved.roster.character.toneKey).toBe("CYAN");
      expect(evolved.roster.character.sealText).toBe("EVOLVE");
      expect(evolved.roster.character.waveform).toBe("RESONANT_SINE");

      const downed = normalizeCharacterScene(
        {
          parsed: {
            target: "护卫",
            camp: "友方",
            role: "重伤倒地守卫",
            panel: "HP 4",
            details: [{ k: "状态", v: "濒死倒地" }],
          },
          prevParsed: {
            target: "护卫",
            camp: "友方",
            role: "重伤倒地守卫",
            panel: "HP 40",
            details: [{ k: "状态", v: "正常" }],
          },
        },
        kernel,
        worldAdapters,
      );
      expect(downed.roster.character.sealText).toBe("DOWN");
      expect(downed.roster.character.stageVariant).toBe("crisis_shift");
      expect(downed.roster.character.waveform).toBe("GLITCH_NOISE");

      const empty = normalizeCharacterScene(undefined, kernel, worldAdapters);
      expect(empty.context.kind).toBe("character");
      expect(empty.context.floorId).toBe(-1);
      expect(empty.timeline.mode).toBe("debut");
    });
  });
});

describe("StageDomainProjectionAdapter (domain-neutral English CoC SAN projector)", () => {
  function createMockCocSanAdapter(): StageDomainProjectionAdapter {
    const readEnv = (ns: Readonly<Record<string, unknown>>) => {
      const world =
        typeof ns.world === "object" && ns.world !== null
          ? (ns.world as Record<string, unknown>)
          : {};
      return {
        location: typeof world.location === "string" ? world.location : "Arkham",
        summary: typeof world.summary === "string" ? world.summary : "",
        time: typeof world.time === "string" ? world.time : "23:45",
        biome: typeof world.biome === "string" ? world.biome : "town",
        weather: typeof world.weather === "string" ? world.weather : "fog",
      };
    };

    const readInvestigator = (ns: Readonly<Record<string, unknown>>) => {
      const inv =
        typeof ns.investigator === "object" && ns.investigator !== null
          ? (ns.investigator as Record<string, unknown>)
          : {};
      const san = typeof inv.san === "number" ? inv.san : 60;
      const maxSan = typeof inv.maxSan === "number" ? inv.maxSan : 80;
      const mythos = typeof inv.mythos === "number" ? inv.mythos : 5;
      const hp = typeof inv.hp === "number" ? inv.hp : 11;
      const maxHp = typeof inv.maxHp === "number" ? inv.maxHp : 12;
      const name = typeof inv.name === "string" ? inv.name : "Dr. Henry Armitage";
      const role = typeof inv.role === "string" ? inv.role : "Occult Librarian";
      const status = typeof inv.status === "string" ? inv.status : "Focused";
      return { name, role, hp, maxHp, san, maxSan, mythos, status };
    };

    return {
      adapterId: "mock-coc-en",
      projectEnvironment(namespaces) {
        const env = readEnv(namespaces);
        const inv = readInvestigator(namespaces);
        return {
          location: env.location,
          locationSummary: env.summary,
          time: env.time,
          biome: env.biome,
          weather: env.weather,
          dangerLevel: inv.san <= inv.maxSan * 0.3 ? "danger" : "normal",
          metrics: [
            {
              id: "san",
              label: "SAN",
              value: inv.san,
              max: inv.maxSan,
              displayText: `${inv.san}/${inv.maxSan}`,
              tone: inv.san <= inv.maxSan * 0.3 ? "danger" : "primary",
            },
          ],
        };
      },
      projectActors(namespaces) {
        const inv = readInvestigator(namespaces);
        return [
          {
            id: "investigator",
            name: inv.name,
            side: "ally",
            isHero: true,
            roleTitle: inv.role,
            weaponText: "Silver Key",
            hp: inv.hp,
            maxHp: inv.maxHp,
            statuses: [inv.status],
            metrics: [
              {
                id: "san",
                label: "SAN",
                value: inv.san,
                max: inv.maxSan,
                displayText: `${inv.san}/${inv.maxSan}`,
                tone: inv.san <= inv.maxSan * 0.3 ? "danger" : "primary",
              },
              {
                id: "mythos",
                label: "Mythos",
                value: inv.mythos,
                unit: "%",
                displayText: `${inv.mythos}%`,
                tone: "accent",
              },
            ],
          },
        ];
      },
      detectVignetteSignal(currentNamespaces, previousNamespaces, options) {
        if (options?.isBaselineLost || !previousNamespaces) return null;
        const curInv = readInvestigator(currentNamespaces);
        const prevInv = readInvestigator(previousNamespaces);
        if (curInv.san / curInv.maxSan <= 0.3 && prevInv.san / prevInv.maxSan > 0.3) {
          return {
            kind: "crisis",
            title: "Sanity Crisis",
            subtitle: `SAN ${curInv.san}/${curInv.maxSan}`,
            stamp: "CRISIS",
            metricLabel: "SAN",
            current: curInv.san,
            max: curInv.maxSan,
            previous: prevInv.san,
            pct: Math.round((curInv.san / curInv.maxSan) * 100),
          };
        }
        if (options?.hasMainTheater) return null;
        const curEnv = readEnv(currentNamespaces);
        const prevEnv = readEnv(previousNamespaces);
        if (curEnv.location !== prevEnv.location) {
          return {
            kind: "location",
            title: curEnv.location,
            subtitle: curEnv.summary || `FROM ${prevEnv.location}`,
            stamp: "ARRIVED",
            currentLocation: curEnv.location,
            previousLocation: prevEnv.location,
            locationSummary: curEnv.summary,
          };
        }
        return null;
      },
      projectProgressionDelta(currentNamespaces, previousNamespaces) {
        if (!previousNamespaces) return null;
        const curInv = readInvestigator(currentNamespaces);
        const prevInv = readInvestigator(previousNamespaces);
        const sanDelta = curInv.san - prevInv.san;
        const mythosDelta = curInv.mythos - prevInv.mythos;
        if (sanDelta === 0 && mythosDelta === 0) return null;
        return {
          mode: "resource",
          title: "Sanity & Mythos Update",
          itemsGained: [],
          itemsLost: [],
          metricDeltas: [
            ...(sanDelta !== 0
              ? [
                  {
                    id: "san-delta",
                    label: "SAN",
                    value: sanDelta,
                    displayText: `${sanDelta > 0 ? "+" : ""}${sanDelta}`,
                    tone: (sanDelta < 0 ? "danger" : "success") as "danger" | "success",
                  },
                ]
              : []),
            ...(mythosDelta !== 0
              ? [
                  {
                    id: "mythos-delta",
                    label: "Mythos",
                    value: mythosDelta,
                    unit: "%",
                    displayText: `${mythosDelta > 0 ? "+" : ""}${mythosDelta}%`,
                    tone: "accent" as const,
                  },
                ]
              : []),
          ],
        };
      },
    };
  }

  it("projects English environment, hero, crisis, location, and generic metric pills via noncombatParser", () => {
    const { kernel, worldAdapters } = createTestDeps(["realistic"]);
    const adapter = createMockCocSanAdapter();
    const parser = createNoncombatParser(kernel, worldAdapters, adapter);

    const prevNs = {
      world: {
        location: "Miskatonic Library",
        summary: "Quiet restricted archive",
        time: "22:10",
        biome: "indoor",
        weather: "dust",
      },
      investigator: {
        name: "Dr. Henry Armitage",
        role: "Occult Librarian",
        hp: 11,
        maxHp: 12,
        san: 45,
        maxSan: 80,
        mythos: 8,
        status: "Focused",
      },
    };

    const crisisNs = {
      world: {
        location: "Innsmouth Pier",
        summary: "Salt mist over rotting planks",
        time: "23:55",
        biome: "coast",
        weather: "rain",
      },
      investigator: {
        name: "Dr. Henry Armitage",
        role: "Occult Librarian",
        hp: 11,
        maxHp: 12,
        san: 20,
        maxSan: 80,
        mythos: 12,
        status: "Shaken",
      },
    };

    // 1. Check scene projects English location & hero without Chinese keys
    const checkScene = parser.normalizeCheckScene(
      "check",
      { topic: "Sanity Check", formula: "1d100<=45", result: "42", catBadge: "SAN" },
      { statData: prevNs },
    );
    expect(checkScene.context.loc).toBe("Miskatonic Library");
    expect(checkScene.context.biome).toBe("indoor");
    expect(checkScene.roster.allies[0]?.name).toBe("Dr. Henry Armitage");
    expect(checkScene.roster.allies[0]?.roleText).toBe("Occult Librarian");
    expect(checkScene.timeline.events[0]?.catBadge).toBe("SAN");

    // 2. Crisis vignette via detectVignetteDiff and normalizeVignetteScene
    const crisisDiff = detectVignetteDiff(crisisNs, prevNs, { projectionAdapter: adapter });
    expect(crisisDiff.kind).toBe("crisis");
    expect(crisisDiff.crisisDiff).toEqual({ base: "SAN", cur: 20, max: 80, prev: 45 });

    const crisisScene = parser.normalizeVignetteScene(
      "vignette",
      {},
      { statData: crisisNs, prevStat: prevNs },
    );
    expect(crisisScene.delta.vignetteType).toBe("crisis");
    expect(crisisScene.delta.title).toBe("Sanity Crisis");
    expect(crisisScene.delta.subtitle).toBe("SAN 20/80");
    expect(crisisScene.delta.stamp).toBe("CRISIS");
    expect(crisisScene.context.loc).toBe("Innsmouth Pier");

    // 3. Location vignette when SAN stays above crisis threshold
    const movedNs = {
      ...prevNs,
      world: {
        location: "Arkham Train Station",
        summary: "Steam hisses under gaslight",
        time: "22:40",
        biome: "town",
        weather: "fog",
      },
    };
    const locScene = parser.normalizeVignetteScene(
      "vignette",
      {},
      { statData: movedNs, prevStat: prevNs },
    );
    expect(locScene.delta.vignetteType).toBe("location");
    expect(locScene.delta.title).toBe("Arkham Train Station");
    expect(locScene.delta.prevLoc).toBe("Miskatonic Library");
    expect(locScene.delta.stamp).toBe("ARRIVED");

    // 4. Loot/progression delta projects generic headlineMetrics capsules
    const lootScene = parser.normalizeLootScene(
      "loot",
      {},
      { statData: crisisNs, prevStat: prevNs },
    );
    expect(lootScene.delta.hasTurnDelta).toBe(true);
    expect(lootScene.delta.topic).toBe("Sanity & Mythos Update");
    expect(lootScene.delta.headlineMetrics).toEqual([
      { id: "san-delta", label: "SAN", value: -25, displayText: "-25", tone: "danger" },
      {
        id: "mythos-delta",
        label: "Mythos",
        value: 4,
        unit: "%",
        displayText: "+4%",
        tone: "accent",
      },
    ]);
  });

  it("projects English hero/roster, location, metric pills, and diffs via characterParser & Hd2dStageOptions", () => {
    const { kernel, worldAdapters } = createTestDeps(["realistic"]);
    const adapter = createMockCocSanAdapter();
    const charParser = createCharacterParser(kernel, worldAdapters, adapter);

    const prevNs = {
      world: {
        location: "Miskatonic Library",
        summary: "Restricted archive",
        time: "22:10",
        biome: "indoor",
        weather: "dust",
      },
      investigator: {
        name: "Dr. Henry Armitage",
        role: "Occult Librarian",
        hp: 11,
        maxHp: 12,
        san: 45,
        maxSan: 80,
        mythos: 8,
        status: "Focused",
      },
    };
    const curNs = {
      world: {
        location: "Innsmouth Pier",
        summary: "Dark tide rising",
        time: "23:55",
        biome: "coast",
        weather: "rain",
      },
      investigator: {
        name: "Dr. Henry Armitage",
        role: "Occult Librarian",
        hp: 11,
        maxHp: 12,
        san: 20,
        maxSan: 80,
        mythos: 12,
        status: "Bout of Madness",
      },
    };

    const charScene = charParser.normalizeCharacterScene({
      statData: curNs,
      prevStat: prevNs,
    });

    expect(charScene.context.loc).toBe("Innsmouth Pier");
    expect(charScene.context.biome).toBe("coast");
    expect(charScene.context.atmo).toBe("war");
    expect(charScene.roster.character.target).toBe("Dr. Henry Armitage");
    expect(charScene.roster.character.camp).toBe("ally");
    expect(charScene.roster.character.metrics.statPills).toContain("SAN 20/80");
    expect(charScene.roster.character.metrics.statPills).toContain("Mythos 12%");
    expect(charScene.roster.character.metrics.metricPills).toHaveLength(2);
    expect(charScene.roster.character.traits.status).toBe("Bout of Madness");
    expect(charScene.timeline.mode).toBe("change");
    expect(charScene.delta.characterDiff.primaryKind).toBe("status_shift");

    // Verify Hd2dStageOptions forwards projectionAdapter into suite
    const suite = createHd2dTheaterSuite({
      worldAdapters,
      projectionAdapter: adapter,
    });
    expect(suite.projectionAdapter).toBe(adapter);
    const suiteChar = suite.characterParser.normalizeCharacterScene({ statData: prevNs });
    expect(suiteChar.roster.character.target).toBe("Dr. Henry Armitage");
    expect(suiteChar.roster.character.sealText).toBe("ALLY");
    suite.dispose();
  });

  it("detects metricPills-only changes as change mode and recognizes English recovery transitions", () => {
    const { kernel, worldAdapters } = createTestDeps(["realistic"]);
    const adapter = createMockCocSanAdapter();
    const charParser = createCharacterParser(kernel, worldAdapters, adapter);

    // 1. metricPills-only change (SAN 70 -> 40, while HP/AC/DC/status stay identical)
    const prevSanNs = {
      world: { location: "Miskatonic Library", time: "21:00", biome: "indoor", weather: "dust" },
      investigator: {
        name: "Dr. Henry Armitage",
        role: "Occult Librarian",
        hp: 12,
        maxHp: 12,
        san: 70,
        maxSan: 80,
        mythos: 8,
        status: "Focused",
      },
    };
    const curSanNs = {
      ...prevSanNs,
      investigator: {
        ...prevSanNs.investigator,
        san: 40,
      },
    };
    const metricOnlyScene = charParser.normalizeCharacterScene({
      statData: curSanNs,
      prevStat: prevSanNs,
    });
    expect(metricOnlyScene.timeline.mode).toBe("change");
    expect(metricOnlyScene.delta.characterDiff.mode).toBe("change");
    expect(metricOnlyScene.delta.characterDiff.changes.length).toBeGreaterThan(0);
    expect(metricOnlyScene.delta.characterDiff.changes[0]?.toneKey).toBe("RED");

    // 2. English recovery transition (e.g. Shaken -> Lucid and Recovered)
    const prevShakenNs = {
      ...prevSanNs,
      investigator: {
        ...prevSanNs.investigator,
        san: 40,
        status: "Shaken",
      },
    };
    const curRecoveredNs = {
      ...prevSanNs,
      investigator: {
        ...prevSanNs.investigator,
        san: 40,
        status: "Lucid and Recovered",
      },
    };
    const recoveryScene = charParser.normalizeCharacterScene({
      statData: curRecoveredNs,
      prevStat: prevShakenNs,
    });
    expect(recoveryScene.timeline.mode).toBe("change");
    expect(recoveryScene.delta.characterDiff.primaryKind).toBe("status_shift");
    expect(recoveryScene.delta.characterDiff.isRecovery).toBe(true);
    expect(recoveryScene.delta.characterDiff.changes[0]?.toneKey).toBe("GREEN");
  });

  it("uses Unknown Area fallback with projectionAdapter, preserves 未知区域 without adapter, and skips progDelta headlineMetrics when explicit parsed deltas exist", () => {
    const { kernel, worldAdapters } = createTestDeps(["realistic"]);
    const adapter = createMockCocSanAdapter();
    const adaptedParser = createNoncombatParser(kernel, worldAdapters, adapter);
    const legacyParser = createNoncombatParser(kernel, worldAdapters);

    const emptyLocSceneWithAdapter = adaptedParser.normalizeCheckScene(
      "check",
      { topic: "Spot Hidden", formula: "1d100<=50", result: "32" },
      { statData: { world: { location: "" } } },
    );
    expect(emptyLocSceneWithAdapter.context.loc).toBe("Unknown Area");

    const emptyLocSceneLegacy = legacyParser.normalizeCheckScene(
      "check",
      { topic: "察觉检定", formula: "1d20+2=15" },
      { statData: {} },
    );
    expect(emptyLocSceneLegacy.context.loc).toBe("未知区域");

    // Explicit parsed deltas suppress progDelta.metricDeltas duplication
    const prevNs = {
      world: { location: "Arkham", time: "22:00", biome: "town", weather: "fog" },
      investigator: {
        name: "Dr. Armitage",
        role: "Librarian",
        hp: 12,
        maxHp: 12,
        san: 60,
        maxSan: 80,
        mythos: 8,
      },
    };
    const curNs = {
      ...prevNs,
      investigator: { ...prevNs.investigator, san: 40, mythos: 10 },
    };
    const explicitLoot = adaptedParser.normalizeLootScene(
      "loot",
      { goldDelta: 25, topic: "Found Coin Purse" },
      { statData: curNs, prevStat: prevNs },
    );
    expect(explicitLoot.delta.goldDelta).toBe(25);
    expect(explicitLoot.delta.headlineMetrics).toBeUndefined();
  });

  it("preserves legacy O-05 fallback for adapterless callers while prioritizing explicit projectionAdapter", () => {
    const { kernel, worldAdapters } = createTestDeps(["fantasy"]);
    const adapter = createMockCocSanAdapter();

    const adaptedChar = createCharacterParser(kernel, worldAdapters, adapter);
    const legacyChar = createCharacterParser(kernel, worldAdapters);

    const charWithAdapter = adaptedChar.normalizeCharacterScene({
      parsed: { target: "Dr. Henry Armitage" },
      statData: { world: { location: "" } },
    });
    expect(charWithAdapter.context.loc).toBe("Unknown Area");

    const charLegacy = legacyChar.normalizeCharacterScene({
      parsed: { target: "林雪薇" },
      statData: {},
    });
    expect(charLegacy.context.loc).toBe("旧城区石街");

    const legacyNoncombat = createNoncombatParser(kernel, worldAdapters);
    const legacyVignette = legacyNoncombat.normalizeVignetteScene("vignette", {}, { statData: {} });
    expect(legacyVignette.context.loc).toBe("未知区域");
    expect(legacyVignette.roster.allies[0]?.name).toBe("主角");

    const adaptedNoncombat = createNoncombatParser(kernel, worldAdapters, adapter);
    const adaptedVignette = adaptedNoncombat.normalizeVignetteScene(
      "vignette",
      {},
      { statData: { world: { location: "" } } },
    );
    expect(adaptedVignette.context.loc).toBe("Unknown Area");
  });
});
