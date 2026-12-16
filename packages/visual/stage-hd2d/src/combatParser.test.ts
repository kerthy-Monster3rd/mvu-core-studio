import { createWorldAdapterRegistry } from "@mvu/pixel-core";
import type { CqRig, WorldAdapterPack } from "@mvu/pixel-core";
import { describe, expect, it } from "vitest";
import { createStageCanvasKernel } from "./canvasKernel.js";
import { createCombatDeckHelper } from "./combat/deck.js";
import { createCombatNormalizeHelper } from "./combat/normalize.js";
import type {
  CombatAtomicUnit,
  CombatNormalizedBeat,
  CombatNormalizedData,
} from "./combat/types.js";
import {
  type CombatParserHooks,
  type CombatWorldDomain,
  type CombatWorldEnvelope,
  type ItemProfile,
  createCombatParser,
} from "./combatParser.js";
import {
  classifySizeAndAltitude,
  classifyStackStyle,
  parseCombatUnitPipe,
  parseRoundHeader,
} from "./combatParser/rawTextParser.js";

function createTestParser(packs?: readonly string[], hooks?: CombatParserHooks) {
  const kernel = createStageCanvasKernel({ paletteId: "octopath_hd2d" }, null);
  const worldAdapters = createWorldAdapterRegistry();
  if (packs) {
    worldAdapters.setEnabledPacks(packs);
  }
  const parser = createCombatParser(kernel, worldAdapters, hooks);
  return { kernel, worldAdapters, parser };
}

function makeDummyRig(id: string): CqRig {
  return {
    id,
    name: id,
    stageW: 16,
    stageH: 16,
    outlineMode: "none",
    outlineRatio: 0.2,
    palette: { A: { hex: "#44cc88", name: "accent" } },
    layers: [],
  };
}

function makeCustomAlchemyPack(): WorldAdapterPack {
  return {
    id: "alchemy_custom_pack",
    label: "炼金工坊",
    allowedMaterials: ["caustic_mist", "thermal_flame", "steel"],
    semanticRules: [
      {
        id: "alchemy_transmute",
        re: /贤者之石|炼金洪流/i,
        form: "弹幕",
        topology: "attack",
        weaponKey: "barrage_thrown",
        trajectory: "arc_lob",
        material: "caustic_mist",
        cadence: "delayed_burst",
        toneKey: "GREEN",
      },
    ],
    weaponVariants: [
      {
        id: "custom_alch_censer",
        label: "炼金熏炉",
        parentWeaponKey: "barrage_thrown",
        matchRegex: "炼金熏炉|炼金炉",
        toneKey: "GREEN",
        rig: makeDummyRig("custom_alch_censer"),
      },
      {
        id: "custom_bad_regex_blade",
        label: "畸变残刃",
        parentWeaponKey: "blade_sword",
        matchRegex: "[invalid_regex_token",
        toneKey: "VIOLET",
        rig: makeDummyRig("custom_bad_regex_blade"),
      },
    ],
    items: [
      {
        id: "item_elixir",
        name: "贤者秘药",
        label: "贤者秘药",
        matchRegex: "贤者秘药",
        toneKey: "GREEN",
        rig: makeDummyRig("item_elixir"),
      },
    ],
  };
}

describe("combatParser (zero-DOM pure parser)", () => {
  describe("facade constants and static tables", () => {
    it("exposes expected version, labels, and 22x3 weapon registries", () => {
      const { parser } = createTestParser();
      expect(parser.PARSER_VER).toBe("8.1.0-atomic-aligned");
      expect(parser.DOMAIN_LABELS.realistic).toBe("纯写实");
      expect(parser.DOMAIN_LABELS.fantasy).toBe("原生西幻");
      expect(parser.SUBTONE_LABELS.dark_fantasy).toBe("暗黑西幻");
      expect(parser.ITEM_MODE_LABELS.field_deploy).toBe("场地部署");
      expect(parser.STACK_STYLE_LABELS.ordered).toBe("整齐队列");
      expect(Object.keys(parser.WEAPON_ARCHETYPES)).toHaveLength(22);
      expect(Object.keys(parser.WEAPON_VARIANTS)).toHaveLength(22);
      expect(parser.INTENSITY_PROFILES).toHaveLength(4);
    });
  });

  describe("detectWorldDomain (realistic / fantasy / alchemy / overrides)", () => {
    const cases: readonly {
      readonly name: string;
      readonly probe: unknown;
      readonly explicit?: string;
      readonly expectedDomain: CombatWorldDomain;
      readonly expectedSubTone: string;
    }[] = [
      {
        name: "detects high_fantasy from magic and holy signals",
        probe: "大法师咏唱奥术法杖施放火球术，圣骑士展开圣光结界对抗巨龙",
        expectedDomain: "fantasy",
        expectedSubTone: "high_fantasy",
      },
      {
        name: "detects dark_fantasy from undead and dark ortho tag",
        probe: "巫妖与亡灵骷髅从深渊施放诅咒 [异变/暗/单体]",
        expectedDomain: "fantasy",
        expectedSubTone: "dark_fantasy",
      },
      {
        name: "detects modern_tactical from firearms and explosives",
        probe: "警卫手持霰弹枪与防爆盾，投掷手雷与烟雾弹掩护医护兵",
        expectedDomain: "realistic",
        expectedSubTone: "modern_tactical",
      },
      {
        name: "detects cold_steel from medieval melee signals",
        probe: "佣兵手持铁剑与盾牌列阵，对抗手持战斧与重弩的强盗匪首",
        expectedDomain: "realistic",
        expectedSubTone: "cold_steel",
      },
      {
        name: "detects wilderness from realistic beast signals",
        probe: "荒原林间营地遭遇野狼与棕熊伏击",
        expectedDomain: "realistic",
        expectedSubTone: "wilderness",
      },
      {
        name: "resolves mixed alchemy/fantasy vs realistic by score",
        probe: "炼金术士使用魔晶法杖与冰霜符文对抗哥布林，现场有铁剑",
        expectedDomain: "fantasy",
        expectedSubTone: "high_fantasy",
      },
      {
        name: "honors explicit realistic override even with fantasy signals",
        probe: "奥术法杖咏唱火球术对抗巨龙与骷髅",
        explicit: "realistic",
        expectedDomain: "realistic",
        expectedSubTone: "cold_steel",
      },
      {
        name: "honors explicit fantasy override even with realistic signals",
        probe: "步枪实弹射击手雷爆破",
        explicit: "fantasy",
        expectedDomain: "fantasy",
        expectedSubTone: "high_fantasy",
      },
      {
        name: "defaults safely on empty or invalid probe inputs",
        probe: null,
        expectedDomain: "realistic",
        expectedSubTone: "cold_steel",
      },
    ];

    it.each(cases)("$name", ({ probe, explicit, expectedDomain, expectedSubTone }) => {
      const { parser } = createTestParser();
      const info = parser.detectWorldDomain(probe, explicit);
      expect(info.worldDomain).toBe(expectedDomain);
      expect(info.domainSubTone).toBe(expectedSubTone);
      expect(info.confidence).toBeGreaterThanOrEqual(0.5);
      expect(info.confidence).toBeLessThanOrEqual(1);
    });
  });

  describe("resolveWeaponArchetype (all forms & root inference)", () => {
    const cases: readonly {
      readonly form: string | null | undefined;
      readonly probe: string;
      readonly domain: CombatWorldDomain;
      readonly expected: string | null;
    }[] = [
      // 射击
      { form: "射击", probe: "重弩齐发", domain: "realistic", expected: "shot_crossbow" },
      { form: "射击", probe: "法杖奥术弹", domain: "fantasy", expected: "shot_staff" },
      { form: "射击", probe: "精灵长弓射箭", domain: "fantasy", expected: "shot_bow" },
      { form: "射击", probe: "左轮手枪实弹", domain: "realistic", expected: "shot_firearm" },
      { form: "射击", probe: "未命名远程", domain: "fantasy", expected: "shot_bow" },
      { form: "射击", probe: "未命名远程", domain: "realistic", expected: "shot_firearm" },
      // 弹幕
      { form: "弹幕", probe: "羽箭箭雨", domain: "realistic", expected: "barrage_arrows" },
      { form: "弹幕", probe: "投掷燃烧瓶", domain: "realistic", expected: "barrage_thrown" },
      { form: "弹幕", probe: "冲锋枪扫射", domain: "realistic", expected: "barrage_gunfire" },
      { form: "弹幕", probe: "奥术星弹齐射", domain: "fantasy", expected: "barrage_spell" },
      { form: "弹幕", probe: "无词根齐射", domain: "realistic", expected: "barrage_arrows" },
      // 斩击
      { form: "斩击", probe: "双刃巨斧重劈", domain: "realistic", expected: "blade_axe" },
      { form: "斩击", probe: "武士太刀居合", domain: "realistic", expected: "blade_saber" },
      { form: "斩击", probe: "骑士长剑挥砍", domain: "realistic", expected: "blade_sword" },
      // 穿刺
      { form: "穿刺", probe: "西洋细剑迅刺", domain: "realistic", expected: "pierce_rapier" },
      { form: "穿刺", probe: "红缨长枪突刺", domain: "realistic", expected: "pierce_spear" },
      // 钝击
      { form: "钝击", probe: "流星链锤横甩", domain: "realistic", expected: "ctrl_tether" },
      { form: "钝击", probe: "武僧铁拳气爆", domain: "realistic", expected: "blunt_fist" },
      { form: "钝击", probe: "八角重锤猛砸", domain: "realistic", expected: "blunt_hammer" },
      // 护盾
      { form: "护盾", probe: "奥术结界护罩", domain: "fantasy", expected: "shield_ward" },
      { form: "护盾", probe: "架起防爆塔盾", domain: "fantasy", expected: "shield_tower" },
      { form: "护盾", probe: "架盾铁壁", domain: "realistic", expected: "shield_tower" },
      // 治疗
      { form: "治疗", probe: "圣光圣愈术", domain: "fantasy", expected: "heal_holy" },
      { form: "治疗", probe: "战地急救绷带", domain: "fantasy", expected: "heal_bandage" },
      { form: "治疗", probe: "快速恢复", domain: "realistic", expected: "heal_bandage" },
      // 召唤 / 控制 / 异变
      { form: "召唤", probe: "召唤魔偶", domain: "fantasy", expected: "barrage_spell" },
      { form: "召唤", probe: "呼唤援军", domain: "realistic", expected: "barrage_arrows" },
      { form: "控制", probe: "捕兽铁网索", domain: "fantasy", expected: "ctrl_tether" },
      { form: "控制", probe: "极冰晶牢冰封", domain: "realistic", expected: "ctrl_rune" },
      { form: "控制", probe: "震慑压制", domain: "realistic", expected: "ctrl_tether" },
      { form: "异变", probe: "暗影裂隙", domain: "fantasy", expected: "warp_rift" },
      { form: "异变", probe: "暗影反击", domain: "realistic", expected: "pierce_rapier" },
      // 无 form 直推
      { form: null, probe: "连发诸葛弩", domain: "realistic", expected: "shot_crossbow" },
      { form: null, probe: "猎人短弓", domain: "realistic", expected: "shot_bow" },
      { form: null, probe: "狙击步枪", domain: "realistic", expected: "shot_firearm" },
      { form: null, probe: "炼金毒瓶", domain: "realistic", expected: "barrage_thrown" },
      { form: null, probe: "星纹法杖", domain: "fantasy", expected: "shot_staff" },
      { form: null, probe: "倒钩锁镰", domain: "realistic", expected: "ctrl_tether" },
      { form: null, probe: "方天画戟", domain: "realistic", expected: "pierce_spear" },
      { form: null, probe: "死神巨镰", domain: "realistic", expected: "blade_axe" },
      { form: null, probe: "环首弯刀", domain: "realistic", expected: "blade_saber" },
      { form: null, probe: "双手重剑", domain: "realistic", expected: "blade_sword" },
      { form: null, probe: "钉头狼牙棒", domain: "realistic", expected: "blunt_hammer" },
      { form: null, probe: "八卦掌寸劲", domain: "realistic", expected: "blunt_fist" },
      { form: undefined, probe: "毫无武器词根的动作", domain: "realistic", expected: null },
    ];

    it.each(cases)(
      "form=$form probe=$probe ($domain) -> $expected",
      ({ form, probe, domain, expected }) => {
        const { parser } = createTestParser();
        expect(parser.resolveWeaponArchetype(form, probe, domain)).toBe(expected);
      },
    );
  });

  describe("resolveWeaponVariant & findWeaponVariantOwner", () => {
    it("matches non-default, default, fantasy holy hammer, and fallback variants", () => {
      const { parser } = createTestParser();

      const nonDef = parser.resolveWeaponVariant("blade_sword", "双手巨剑重斩", "realistic");
      expect(nonDef).toMatchObject({ id: "sword_greatsword", label: "双手巨剑", explicit: true });

      const defExplicit = parser.resolveWeaponVariant("blade_sword", "骑士长剑挥砍", "realistic");
      expect(defExplicit).toMatchObject({ id: "sword_knight", label: "骑士长剑", explicit: true });

      const defFallback = parser.resolveWeaponVariant("blade_sword", "普通挥击", "realistic");
      expect(defFallback).toMatchObject({ id: "sword_knight", label: "骑士长剑", explicit: false });

      const holyHammer = parser.resolveWeaponVariant("blunt_hammer", "圣光骑士重砸", "fantasy");
      expect(holyHammer).toMatchObject({ id: "hammer_holy", label: "雕纹圣锤", explicit: true });

      const unknown = parser.resolveWeaponVariant("nonexistent_weapon", "测试", "realistic");
      expect(unknown).toEqual({ id: "", label: "", explicit: false });
    });

    it("resolves custom world pack variants including invalid regex fallback", () => {
      const { parser, worldAdapters } = createTestParser();
      const pack = makeCustomAlchemyPack();
      worldAdapters.register(pack.id, pack);
      worldAdapters.setEnabledPacks([pack.id]);

      const customHit = parser.resolveWeaponVariant("barrage_thrown", "投掷炼金熏炉", "fantasy");
      expect(customHit).toMatchObject({
        id: "custom_alch_censer",
        label: "炼金熏炉",
        explicit: true,
        isCustom: true,
      });

      const badRegexFallback = parser.resolveWeaponVariant(
        "blade_sword",
        "使用 [invalid_regex_token 攻击",
        "fantasy",
      );
      expect(badRegexFallback.id).toBe("custom_bad_regex_blade");

      const customOwner = parser.findWeaponVariantOwner("custom_alch_censer");
      expect(customOwner).toMatchObject({
        weaponKey: "barrage_thrown",
        id: "custom_alch_censer",
        isCustom: true,
      });

      const builtinOwner = parser.findWeaponVariantOwner("thrown_flask");
      expect(builtinOwner).toMatchObject({
        weaponKey: "barrage_thrown",
        id: "thrown_flask",
      });

      expect(parser.findWeaponVariantOwner("missing_id")).toBeNull();
      expect(parser.findWeaponVariantOwner(null)).toBeNull();
    });
  });

  describe("parseItemProfile (codex, bag, skills, hazards, sub-entities, hooks)", () => {
    it("resolves hero codex item with split move, bag stock, channels, charges, and subEntities", () => {
      const { parser } = createTestParser();
      const statData = {
        器物志: {
          "【史诗】赤霄剑匣": "飞剑剑阵 | 烈焰灼烧 | 护盾反震 | 治愈回血 | 充能: 3/5",
        },
        道具: {
          "【史诗】赤霄剑匣（火属性奇物）": 4,
        },
        状态Buff: {
          赤霄剑匣: "剑意共鸣",
        },
      };

      const item = parser.parseItemProfile({}, statData, "赤霄剑匣·万剑归宗", true);
      expect(item).not.toBeNull();
      expect(item?.name).toBe("赤霄剑匣");
      expect(item?.stockQty).toBe(4);
      expect(item?.charges).toBe("3/5");
      expect(item?.subEntities).toEqual({ count: 3, form: "flying_sword" });
      expect(item?.channels.length).toBeGreaterThanOrEqual(3);
      expect(item?.channels.some((c) => c.effectKind === "shield")).toBe(true);
      expect(item?.channels.some((c) => c.effectKind === "heal")).toBe(true);
    });

    it("falls back through skills, bag, hero weapon, move regex, and world pack items", () => {
      const { parser, worldAdapters } = createTestParser();
      const pack = makeCustomAlchemyPack();
      worldAdapters.register(pack.id, pack);
      worldAdapters.setEnabledPacks([pack.id]);

      // 技能命中
      const fromSkill = parser.parseItemProfile(
        null,
        { 技能: { 浮游炮齐射: "浮游炮 | 雷电冲击" } },
        "浮游炮齐射",
        true,
      );
      expect(fromSkill?.subEntities).toEqual({ count: 3, form: "funnel" });

      // 主角当前武器兜底（跳过"无"）
      const noWeapon = parser.parseItemProfile({ 当前武器: "无(空手)" }, {}, "普通拳击", true);
      expect(noWeapon).toBeNull();

      const fromWeapon = parser.parseItemProfile(
        { 当前武器: "触手魔杖" },
        { 道具: { "触手魔杖（暗影触须）": 1 }, 器物志: { 触手魔杖: "暗影诅咒" } },
        "挥舞攻击",
        true,
      );
      expect(fromWeapon?.name).toBe("触手魔杖");
      expect(fromWeapon?.subEntities).toEqual({ count: 3, form: "tentacle" });

      // 场地部署四类 hazard
      const smoke = parser.parseItemProfile(null, {}, "投掷烟雾弹", false);
      expect(smoke?.mode).toBe("field_deploy");
      expect(smoke?.fieldHazard?.kind).toBe("smoke");
      expect(smoke?.charges).toBe("消耗x1");

      const trap = parser.parseItemProfile(null, {}, "布设绊雷陷阱", false);
      expect(trap?.fieldHazard?.kind).toBe("trap");

      const toxic = parser.parseItemProfile(null, {}, "投掷毒气弹", false);
      expect(toxic?.fieldHazard?.kind).toBe("toxic_zone");

      const fire = parser.parseItemProfile(null, {}, "投掷燃烧瓶", false);
      expect(fire?.fieldHazard?.kind).toBe("fire_zone");

      // 自用消耗品与库存扣减
      const potion = parser.parseItemProfile(null, { 道具: { 生命药水: 3 } }, "饮用生命药水", true);
      expect(potion?.mode).toBe("self_apply");
      expect(potion?.charges).toBe("-1 (余2)");

      // 世界包扩展道具命中
      const packItem = parser.parseItemProfile(null, {}, "启动贤者秘药", false);
      expect(packItem?.name).toBe("贤者秘药");

      // 浮游球 subEntities
      const orbItem = parser.parseItemProfile(null, {}, "【稀有】星核浮游球", false);
      expect(orbItem?.subEntities).toEqual({ count: 3, form: "orb" });
    });

    it("applies hooks.resolveItemAction patch when provided", () => {
      const { parser } = createTestParser(undefined, {
        resolveItemAction: (_profile: ItemProfile) => ({ mode: "self_apply", modeLabel: "自定义" }),
      });
      const item = parser.parseItemProfile(null, {}, "投掷手雷", false);
      expect(item?.mode).toBe("self_apply");
      expect(item?.modeLabel).toBe("自定义");
    });
  });

  describe("resolveSemantics (T0 / T0.5 / T1 / T2 / T3 & domain material gating)", () => {
    it("routes T0 adapter rule and gates material in realistic domain", () => {
      const { parser } = createTestParser();
      const envOverride: CombatWorldEnvelope = {
        allowedWindups: null,
        allowedTrajectories: null,
        allowedImpacts: null,
        allowedAftermaths: null,
        hasFantasy: false,
        allowedMaterials: ["steel", "thermal_smoke"],
        material: ["steel", "thermal_smoke"],
        labelText: "测试扩展",
        semanticRules: [
          {
            id: "r_flame",
            re: /陨火重斩/,
            form: "斩击",
            topology: "attack",
            weaponKey: "blade_sword",
            trajectory: "close_slash",
            material: "thermal_flame",
            cadence: "heavy_charge",
            toneKey: "RED",
          },
        ],
      };

      const sem = parser.resolveSemantics(
        "陨火重斩",
        "命中",
        "k1",
        "realistic",
        null,
        "",
        envOverride,
      );
      expect(sem.routeTier).toBe("T0·测试扩展");
      expect(sem.material).toBe("thermal_smoke");
    });

    it("routes T0.5 ortho tags, gates fantasy elements in realistic domain, and handles special trajectories", () => {
      const { parser } = createTestParser(["fantasy"]);

      // T0.5 正交标签 + 西幻雷电 chain_zigzag
      const lightning = parser.resolveSemantics(
        "连锁闪电 [射击/雷/AOE]",
        "命中",
        "k2",
        "fantasy",
        null,
        "法杖",
      );
      expect(lightning.explicitOrtho).toBe(true);
      expect(lightning.elem).toBe("雷");
      expect(lightning.trajectory).toBe("chain_zigzag");
      expect(lightning.material).toBe("voltaic_arc");

      // 西幻火系法术弹幕 -> sky_drop
      const meteor = parser.resolveSemantics(
        "烈焰火雨 [弹幕/火/AOE]",
        "命中",
        "k3",
        "fantasy",
        null,
        "魔导书",
      );
      expect(meteor.trajectory).toBe("sky_drop");

      // 高空俯砸 -> sky_drop
      const skyDrop = parser.resolveSemantics("高空俯砸重锤", "", "k4", "realistic", null, "");
      expect(skyDrop.trajectory).toBe("sky_drop");

      // 纯写实域门控：冰/雷/光/暗/精神材质和色调全部回归写实
      const realisticIce = parser.resolveSemantics(
        "寒冰穿刺 [穿刺/冰/单体]",
        "",
        "k5",
        "realistic",
        null,
        "",
      );
      expect(realisticIce.material).toBe("steel");
      expect(realisticIce.toneKey).toBe("GOLD");

      // T1 自用补给
      const shieldArtifact = parser.parseItemProfile(null, {}, "【精良】护盾药剂", false);
      const supportSem = parser.resolveSemantics(
        "启动装置",
        "",
        "k6",
        "realistic",
        shieldArtifact,
        "",
      );
      expect(supportSem.form).toBe("护盾");
      expect(supportSem.topology).toBe("support");
      expect(supportSem.routeTier).toBe("T1·自用补给");

      // T2 武器词根兜底
      const t2 = parser.resolveSemantics("举起长矛", "", "k7", "realistic", null, "");
      expect(t2.routeTier).toContain("T2·武器");
      expect(t2.weaponKey).toBe("pierce_spear");

      // T3 域确定性兜底
      const t3Fan = parser.resolveSemantics("神秘动作", "", "seedA", "fantasy", null, "");
      const t3Real = parser.resolveSemantics("神秘动作", "", "seedA", "realistic", null, "");
      expect(t3Fan.routeTier).toBe("T3·域兜底");
      expect(t3Real.routeTier).toBe("T3·域兜底");
    });
  });

  describe("rawTextParser (round header, fight block, unit pipe, swarm count)", () => {
    it("parses round headers and initiative sides", () => {
      expect(parseRoundHeader("R04", "我方先攻")).toMatchObject({
        roundNum: 4,
        roundTag: "R04",
        initiativeSide: "ally",
        initiativeLabel: "我方先攻",
      });
      expect(parseRoundHeader("第2回合", "敌方先攻")).toMatchObject({
        roundNum: 2,
        roundTag: "R02",
        initiativeSide: "foe",
        initiativeLabel: "敌方先攻",
      });
      expect(parseRoundHeader("", "")).toMatchObject({
        roundNum: 1,
        roundTag: "R01",
        initiativeSide: "neutral",
        initiativeLabel: "",
      });
    });

    it("parses raw <fight> blocks with full-width and ASCII delimiters, DOT ticks, and statuses", () => {
      const { parser } = createTestParser();
      const raw = `
        <fight>
        类型：战斗｜回合：R03｜先攻：主角先攻
        主角动作：双手巨剑重斩｜检定：1d20+6=24 vs AC 15｜结果：暴击命中｜伤害：18
        友方动作：艾琳·圣光治疗｜结果：成功｜恢复：+10
        敌方反击：哥布林首领·战斧劈砍｜检定：1d20+3=8 vs AC 16｜结果：格挡｜伤害：0
        持续结算：灼烧结算｜伤害：4
        我方状态：主角 HP 22/30 [灼烧]｜艾琳 HP 18/20 (专注)
        敌方状态：哥布林首领 HP 12/40 【流血】
        </fight>
      `;
      const block = parser.parseRawFightBlock(raw);
      expect(block.type).toBe("combat");
      expect(block.round).toBe("R03");
      expect(block.init).toBe("主角先攻");
      expect(block.actions).toHaveLength(4);
      expect(block.actions[1]?.isCompanion).toBe(true);
      expect(block.actions[2]?.side).toBe("foe");
      expect(block.actions[3]?.isDotTick).toBe(true);
      expect(block.actions[3]?.roll).toBe("持续结算");
      expect(block.statuses).toHaveLength(3);
      expect(block.statuses[2]).toMatchObject({
        side: "foe",
        actorName: "哥布林首领",
        hp: 12,
        maxHp: 40,
        tag: "流血",
      });

      const checkBlock = parser.parseRawFightBlock("类型: 检定 | 回合: R02");
      expect(checkBlock.type).toBe("check");

      const emptyBlock = parser.parseRawFightBlock(null);
      expect(emptyBlock.actions).toEqual([]);
      expect(emptyBlock.statuses).toEqual([]);
    });

    it("parses unit pipes with size, altitude, stack style, swarm count, and visual hook", () => {
      const { kernel, parser } = createTestParser();
      const hookSpy: CombatParserHooks = {
        resolveUnitVisual: () => ({ qualityTier: 4 }),
      };

      const boss = parseCombatUnitPipe(
        kernel,
        hookSpy,
        "古龙飞龙霸主",
        "HP: 80/120 | AC: 18 | 异常DC: 15 | 护盾: 12 | 外甲: 20 | 状态: 灼烧 | 动作: 俯冲吐息",
        "foe",
      );
      expect(boss.sizeClass).toBe("colossal");
      expect(boss.altitude).toBe("airborne");
      expect(boss.shield).toBe(12);
      expect(boss.vehicle).toBe(20);
      expect(boss.ac).toBe(18);
      expect(boss.dc).toBe(15);
      expect(boss.actionPipe).toBe("俯冲吐息");
      expect(boss.qualityTier).toBe(4);
      expect(boss.zeroHpBehavior).toBe("disintegrate");

      const squad = parseCombatUnitPipe(
        kernel,
        undefined,
        "城卫军小队",
        "数量: 4/5 | HP: 25/50 | 状态: 正常",
        "ally",
      );
      expect(squad.isSwarm).toBe(true);
      expect(squad.stackStyle).toBe("ordered");
      expect(squad.isSentient).toBe(true);
      expect(squad.zeroHpBehavior).toBe("downed");
      expect(parser.calcLiveSwarmCount(squad, 25)).toBe(3);
      expect(parser.calcLiveSwarmCount(squad, 0)).toBe(0);
      expect(parser.calcLiveSwarmCount(boss, 10)).toBe(1);
      expect(parser.calcLiveSwarmCount(boss, 0)).toBe(0);
      expect(parser.calcLiveSwarmCount(null, 5)).toBe(1);

      expect(classifySizeAndAltitude("human", "小型侦察犬")).toEqual({
        sizeClass: "compact",
        altitude: "ground",
      });
      expect(classifyStackStyle("beast", false, "荒原狼群")).toBe("scattered");
      expect(classifyStackStyle("human", true, "杂项", "ordered")).toBe("ordered");
    });
  });

  describe("normalizeCombatScene (end-to-end scenarios & fault tolerance)", () => {
    it("normalizes a multi-beat rawFightText with backtracking, crit, heal, DOT, AOE, and defense events", () => {
      const { parser } = createTestParser(["fantasy"]);
      const rawFightText = [
        "类型：战斗｜回合：R02｜先攻：我方先攻",
        "主角动作：双手巨剑横扫全体｜检定：1d20+7=27 vs AC 14｜结果：暴击｜伤害：14",
        "友方动作：艾琳·圣光治疗主角｜结果：成功｜恢复：+8",
        "敌方动作：哥布林萨满·毒雾持续结算｜伤害：5",
        "敌方反击：哥布林斥候·匕首突刺｜检定：1d20+2=9 vs AC 16｜结果：格挡｜伤害：0",
        "主角动作：暗影弹反｜检定：1d20+5=18 vs AC 13｜结果：命中｜伤害：敌自伤 6",
        "我方状态：主角 HP 24/30｜艾琳 HP 20/20",
        "敌方状态：哥布林萨满 HP 10/30｜哥布林斥候 HP 8/20",
      ].join("\n");

      const scene = parser.normalizeCombatScene({
        floorId: 3,
        rawFightText,
        statData: {
          环境: { 地点: "幽暗地牢", 地点简记: "潮湿石廊", 时间: "深夜" },
          主角: {
            姓名: "主角",
            生命值: 24,
            最大生命值: 30,
            护甲等级AC: 15,
            异常DC: 13,
            当前武器: "【精良】骑士长剑",
            理智底线: "2/10",
          },
          状态Buff: { "圣光护盾(护盾)": "6", "灼烧(负面)": "-2HP/轮" },
          技能: { 横扫: "斩击范围技能" },
          战斗: {
            回合: "R02 我方先攻",
            友方: { 艾琳: "HP: 20/20 | AC: 14" },
            敌方: {
              哥布林萨满: "HP: 10/30 | AC: 14",
              哥布林斥候: "HP: 8/20 | AC: 13",
            },
          },
        },
      });

      expect(scene.context.floorId).toBe(3);
      expect(scene.context.worldDomain).toBe("fantasy");
      expect(scene.context.initiativeSide).toBe("ally");
      expect(scene.roster.allies).toHaveLength(2);
      expect(scene.roster.allies[0]?.baselineLow).toBe(true);
      expect(scene.roster.foes).toHaveLength(2);
      expect(scene.timeline.events).toHaveLength(5);

      const [aoeBeat, healBeat, dotBeat, deflectBeat, reflectBeat] = scene.timeline.events;
      expect(aoeBeat?.actionTopology).toBe("foe_aoe");
      expect(aoeBeat?.targetIdxs).toEqual([0, 1]);
      expect(healBeat?.actionTopology).toBe("ally_assist");
      expect(healBeat?.defenseEvent).toBe("support_heal");
      expect(dotBeat?.isDotTick).toBe(true);
      expect(dotBeat?.defenseEvent).toBe("dot_tick");
      expect(deflectBeat?.missKind).toBe("deflect");
      expect(reflectBeat?.targetSide).toBe("foe");
    });

    it("handles shield absorb/break, vehicle absorb/break, true_dmg, control, warp, multi-hit, hazards, and lethal kills", () => {
      const { parser, worldAdapters } = createTestParser();
      const pack = makeCustomAlchemyPack();
      worldAdapters.register(pack.id, pack);

      const scene = parser.normalizeCombatScene({
        scene: {
          activeWorldPacks: ["realistic", pack.id],
          allowUnboundedBeats: true,
          seed: 42,
          loc: "废弃工厂",
          actors: [
            { id: "hero", name: "主角", side: "ally", hp: 30, maxHp: 30, shield: 0 },
            {
              id: "f0",
              name: "机甲卫兵",
              side: "foe",
              hp: 40,
              maxHp: 40,
              shield: 10,
              vehicle: 12,
              ac: 16,
            },
            {
              id: "f1",
              name: "暴徒群",
              side: "foe",
              isSwarm: true,
              countMax: 4,
              hp: 20,
              maxHp: 20,
              ac: 12,
            },
          ],
          beats: [
            // 1. 护盾部分吸收 (shield_absorb)
            { side: "ally", move: "轻击", defIdx: 0, dmgNum: 4 },
            // 2. 破盾 (shield_break)
            { side: "ally", move: "重斩", defIdx: 0, dmgNum: 8 },
            // 3. 外甲吸收 (vehicle_absorb)
            { side: "ally", move: "点射", defIdx: 0, dmgNum: 6 },
            // 4. 爆甲 (vehicle_break)
            { side: "ally", move: "穿甲破击", defIdx: 0, dmgNum: 10 },
            // 5. 穿盾真伤 (true_dmg)
            { side: "ally", move: "穿盾真伤刺击 MP-5", defIdx: 0, dmgNum: 10, trueDmg: true },
            // 6. 控制技能 (status_apply)
            {
              side: "ally",
              move: "眩晕震慑",
              defIdx: 0,
              dmgNum: 0,
              actionTopology: "status_control",
            },
            // 7. 异变零伤 (warp_apply)
            { side: "ally", move: "暗影裂隙", defIdx: 0, dmgNum: 0 },
            // 8. 场地部署 (field_deploy -> spawnedHazard)
            { side: "ally", move: "投掷烟雾弹", defIdx: 1, dmgNum: 0 },
            // 9. 多段连击击杀群体单位 (isMultiHit + lethal + swarmLoss)
            {
              side: "ally",
              move: "三连斩",
              defIdx: 1,
              dmgNum: 20,
              isMultiHit: true,
              hitCount: 3,
              lethal: true,
              weaponVariant: "saber_katana",
            },
            // 10. 自用护盾 (support_shield)
            { side: "ally", move: "架盾铁壁", dmgNum: 8 },
            // 11. 失手大失败 (fumble) & 12. 闪避 (dodge)
            { side: "foe", move: "挥砍", outcome: "fumble", dmgNum: 0 },
            { side: "foe", move: "直刺", outcome: "miss", missKind: "dodge", dmgNum: 0 },
          ],
        },
      });

      expect(scene.context.domainSubTone).toBe("multi_pack");
      expect(scene.context.domainSubToneLabel).toBe("多世界拼装");
      expect(scene.timeline.events).toHaveLength(12);

      const ev = scene.timeline.events;
      expect(ev[0]?.defenseEvent).toBe("shield_absorb");
      expect(ev[0]?.fullAbsorb).toBe(true);
      expect(ev[1]?.defenseEvent).toBe("shield_break");
      expect(ev[1]?.shieldBroken).toBe(true);
      expect(ev[2]?.defenseEvent).toBe("vehicle_absorb");
      expect(ev[3]?.defenseEvent).toBe("vehicle_break");
      expect(ev[3]?.vehicleBroken).toBe(true);
      expect(ev[4]?.defenseEvent).toBe("true_dmg");
      expect(ev[4]?.mpCost).toBe(5);
      expect(ev[4]?.isActiveSkill).toBe(true);
      expect(ev[5]?.defenseEvent).toBe("status_apply");
      expect(ev[5]?.controlLabel).toBe("眩晕");
      expect(ev[6]?.defenseEvent).toBe("warp_apply");
      expect(ev[7]?.actionTopology).toBe("field_deploy");
      expect(ev[7]?.spawnedHazard?.kind).toBe("smoke");
      expect(ev[8]?.isMultiHit).toBe(true);
      expect(ev[8]?.multiParts).toEqual([6, 6, 8]);
      expect(ev[8]?.killed).toBe(true);
      expect(ev[8]?.swarmLoss).toBeGreaterThan(0);
      expect(ev[8]?.weaponVariant).toBe("saber_katana");
      expect(ev[9]?.defenseEvent).toBe("support_shield");
      expect(ev[10]?.defenseEvent).toBe("fumble");
      expect(ev[11]?.defenseEvent).toBe("dodge");

      expect(scene.delta.kills).toHaveLength(1);
      expect(scene.delta.breaks.length).toBeGreaterThanOrEqual(2);
      expect(scene.delta.hazardsDeployed).toHaveLength(1);
    });

    it("uses prevStat snapshots when rawFightText is absent and caps default beats at 6", () => {
      const { parser } = createTestParser();
      const scene = parser.normalizeCombatScene({
        statData: {
          主角: { 姓名: "主角", 生命值: 18, 最大生命值: 30 },
          战斗: {
            友方: { 搭档: "HP: 15/20" },
            敌方: { 匪徒: "HP: 10/25" },
          },
        },
        prevStat: {
          主角: { 生命值: 28 },
          状态Buff: { "铁壁护盾(护盾)": "5" },
          战斗: {
            友方: { 搭档: "HP: 20/20" },
            敌方: { 匪徒: "HP: 25/25" },
          },
        },
        scene: {
          beats: Array.from({ length: 8 }, (_, idx) => ({
            side: "ally" as const,
            move: `攻击${idx + 1}`,
            dmgNum: 2,
          })),
        },
      });

      expect(scene.timeline.events).toHaveLength(6);
      expect(scene.timeline.events[0]?.pre.allyHp[0]).toBe(28);
      expect(scene.timeline.events[0]?.pre.allySh[0]).toBe(5);
      expect(scene.timeline.events[0]?.pre.foeHp[0]).toBe(25);
    });

    it("handles DC resist, low-AC dodge, and completely empty/malformed inputs safely", () => {
      const { parser } = createTestParser();

      const empty = parser.normalizeCombatScene();
      expect(empty.roster.allies).toHaveLength(1);
      expect(empty.roster.foes).toHaveLength(1);
      expect(empty.timeline.events).toHaveLength(1);

      const malformed = parser.normalizeCombatScene({
        parsed: "not_an_object",
        statData: 12345,
        prevStat: "bad",
      });
      expect(malformed.context.kind).toBe("combat");
      expect(malformed.delta.beatCount).toBe(1);

      const missKinds = parser.normalizeCombatScene({
        rawFightText: [
          "类型：战斗｜回合：R01",
          "主角动作：冰封咒｜检定：1d20+2=8 vs DC 14｜结果：未命中｜伤害：0",
          "主角动作：轻刺｜检定：1d20+1=5 vs AC 12｜结果：未命中｜伤害：0",
          "敌方状态：史莱姆 HP 20/20",
        ].join("\n"),
      });
      expect(missKinds.timeline.events[0]?.missKind).toBe("resist");
      expect(missKinds.timeline.events[1]?.missKind).toBe("dodge");
    });
  });
});

describe("combat/normalize.ts (enrichVisualGenes, normalizeData, getPreviewMs, getTriggers)", () => {
  function makeNormalizeHelper() {
    const kernel = createStageCanvasKernel();
    const worldAdapters = createWorldAdapterRegistry();
    const parser = createCombatParser(kernel, worldAdapters);
    const deckHelper = createCombatDeckHelper({ kernel, parser, worldAdapters });
    const helper = createCombatNormalizeHelper({
      kernel,
      parser,
      createNonRepeatingDeck: deckHelper.createNonRepeatingDeck,
    });
    return { kernel, worldAdapters, parser, helper };
  }

  function makeAtomicUnit(overrides: Partial<CombatAtomicUnit> = {}): CombatAtomicUnit {
    return {
      name: "Unit",
      side: "ally",
      isHero: false,
      hp: 20,
      maxHp: 20,
      shield: 0,
      vehicle: 0,
      archetype: "human",
      sizeClass: "medium",
      altitude: "ground",
      qualityTier: 0,
      isSwarm: false,
      countMax: 1,
      hasDebuff: false,
      baselineLow: false,
      seed: 101,
      ...overrides,
    };
  }

  it("enrichVisualGenes covers all archetypes, crown tiers, and ally/foe tone keys", () => {
    const { helper } = makeNormalizeHelper();
    const mech = helper.enrichVisualGenes(
      makeAtomicUnit({ archetype: "mech", side: "ally", shield: 5, seed: 7 }),
    );
    expect(mech.frame.chamfer).toBe(4);
    expect(mech.frame.hatch).toBe(4);
    expect(mech.frame.crown).toBe(1);
    expect(mech.toneKey).toBe("CYAN");

    const boss = helper.enrichVisualGenes(
      makeAtomicUnit({ archetype: "boss", side: "foe", sizeClass: "colossal", seed: 4 }),
    );
    expect(boss.frame.chamfer).toBe(1);
    expect(boss.frame.crown).toBe(2);
    expect(boss.toneKey).toBe("GOLD");

    const armored = helper.enrichVisualGenes(
      makeAtomicUnit({ archetype: "armored", side: "foe", vehicle: 10, seed: 5 }),
    );
    expect(armored.frame.chamfer).toBe(1);
    expect(armored.frame.crown).toBe(1);
    expect(armored.toneKey).toBe("RED");

    const spirit = helper.enrichVisualGenes(
      makeAtomicUnit({ archetype: "spirit", side: "foe", qualityTier: 3, seed: 9 }),
    );
    expect(spirit.frame.chamfer).toBe(2);
    expect(spirit.frame.crown).toBe(2);
    expect(spirit.toneKey).toBe("VIOLET");

    const slime = helper.enrichVisualGenes(
      makeAtomicUnit({ archetype: "slime", side: "foe", qualityTier: 2, seed: 11 }),
    );
    expect(slime.frame.crown).toBe(1);
    expect(slime.toneKey).toBe("GREEN");

    const beast = helper.enrichVisualGenes(
      makeAtomicUnit({ archetype: "beast", side: "ally", seed: 1 << 24 }),
    );
    expect(beast.frame.crown).toBe(0);
    expect(["CYAN", "GOLD", "GREEN"]).toContain(beast.toneKey);
  });

  it("normalizes indoor weather overrides (rain/snow -> dust), biome fallbacks, and deckHistory", () => {
    const { helper } = makeNormalizeHelper();
    const deckHistory = new Set<string>(["close_slash|steel"]);

    const rainIndoor = helper.normalizeData(
      "fight",
      {
        actions: [{ side: "ally", actorName: "主角", move: "挥剑斩击", result: "命中", dmg: "8" }],
      },
      { loc: "地下密室", indoor: true, weather: "rain", deckHistory },
    );
    expect(rainIndoor.context.indoor).toBe(true);
    expect(rainIndoor.context.weather).toBe("dust");
    expect(rainIndoor.context.weatherLabel).toBe("浮尘");

    const snowIndoor = helper.normalizeData(
      "fight",
      {
        actions: [{ side: "ally", actorName: "主角", move: "挥剑斩击", result: "命中", dmg: "8" }],
      },
      { loc: "古堡大殿", indoor: true, weather: "snow", propStyle: "ruins" },
    );
    expect(snowIndoor.context.weather).toBe("dust");
    expect(snowIndoor.context.biome).toBe("ruins");
    expect(helper.getDurationMs(snowIndoor)).toBe(
      snowIndoor.timeline.events.length * snowIndoor.timeline.beatMs + 340,
    );
  });

  it("computes getPreviewMs for highlight beats and fallback index 0", () => {
    const { helper } = makeNormalizeHelper();
    const base = helper.normalizeData("fight", {
      actions: [
        { side: "ally", actorName: "主角", move: "轻击", result: "命中", dmg: "4" },
        { side: "ally", actorName: "主角", move: "终结重斩", result: "暴击", dmg: "20" },
      ],
    });
    const durMs = helper.getDurationMs(base);
    const beat0 = base.timeline.events[0];
    const beat1 = base.timeline.events[1];
    if (!beat0 || !beat1) throw new Error("expected 2 beats");

    const plainData: CombatNormalizedData = {
      ...base,
      timeline: {
        ...base.timeline,
        events: [
          { ...beat0, intensityTier: 0, killed: false, shieldBroken: false, isAssist: false },
          { ...beat1, intensityTier: 0, killed: false, shieldBroken: false, isAssist: false },
        ],
      },
    };
    const fallbackPreview = helper.getPreviewMs(plainData, durMs);
    expect(fallbackPreview).toBeGreaterThan(0);
    expect(fallbackPreview).toBeLessThan(base.timeline.beatMs);

    const highlightData: CombatNormalizedData = {
      ...base,
      timeline: {
        ...base.timeline,
        events: [
          { ...beat0, intensityTier: 0, killed: false, shieldBroken: false, isAssist: false },
          { ...beat1, intensityTier: 2, killed: true },
        ],
      },
    };
    const highlightPreview = helper.getPreviewMs(highlightData, durMs);
    expect(highlightPreview).toBeGreaterThanOrEqual(base.timeline.beatMs);
  });

  it("emits getTriggers across multi-hit, miss/deflect, fumble, fullAbsorb, skipped, and all hitStop tiers", () => {
    const { helper } = makeNormalizeHelper();
    const base = helper.normalizeData("fight", {
      actions: [{ side: "ally", actorName: "主角", move: "斩击", result: "命中", dmg: "8" }],
    });
    const tpl = base.timeline.events[0];
    if (!tpl) throw new Error("expected template beat");

    const mkBeat = (ov: Partial<CombatNormalizedBeat>): CombatNormalizedBeat => ({
      ...tpl,
      isSelf: false,
      isAssist: false,
      isDotTick: false,
      isMultiHit: false,
      fullAbsorb: false,
      killed: false,
      shieldBroken: false,
      vehicleBroken: false,
      trueDmg: false,
      isAoe: false,
      isActiveSkill: false,
      outcome: "hit",
      missKind: undefined,
      intensity: { ...tpl.intensity, tier: 0 },
      intensityTier: 0,
      artifact: null,
      ...ov,
    });

    const syntheticData: CombatNormalizedData = {
      ...base,
      timeline: {
        ...base.timeline,
        events: [
          mkBeat({ isSelf: true }),
          mkBeat({ isAssist: true }),
          mkBeat({ isDotTick: true }),
          mkBeat({ isMultiHit: true, outcome: "hit" }),
          mkBeat({ isMultiHit: true, outcome: "crit" }),
          mkBeat({ isMultiHit: true, killed: true }),
          mkBeat({ outcome: "miss", missKind: "deflect" }),
          mkBeat({ outcome: "miss", missKind: "dodge" }),
          mkBeat({ outcome: "fumble" }),
          mkBeat({ fullAbsorb: true }),
          mkBeat({ killed: true }),
          mkBeat({ outcome: "crit" }),
          mkBeat({ trueDmg: true }),
          mkBeat({ isActiveSkill: true }),
          mkBeat({}),
        ],
      },
    };

    const triggers = helper.getTriggers(syntheticData, true);
    expect(triggers.every((t) => t.source === "studio")).toBe(true);

    const mh3 = triggers.filter((t) => t.id.startsWith("mh_3_"));
    expect(mh3).toHaveLength(3);
    expect(mh3[2]?.stopMs).toBe(90);

    const mh4 = triggers.filter((t) => t.id.startsWith("mh_4_"));
    expect(mh4[2]?.stopMs).toBe(110);
    expect(mh4[2]?.evType).toBe("crit");

    const mh5 = triggers.filter((t) => t.id.startsWith("mh_5_"));
    expect(mh5[2]?.stopMs).toBe(145);

    expect(triggers.find((t) => t.id === "def_6")?.stopMs).toBe(20);
    expect(triggers.find((t) => t.id === "def_7")?.stopMs).toBe(0);

    expect(triggers.find((t) => t.id === "fmb_8")?.stopMs).toBe(55);
    expect(triggers.find((t) => t.id === "fmb_8")?.evType).toBe("fumble");
    expect(triggers.find((t) => t.id === "abs_9")?.stopMs).toBe(25);

    expect(triggers.find((t) => t.id === "hit_10")?.stopMs).toBe(145);
    expect(triggers.find((t) => t.id === "hit_11")?.stopMs).toBe(110);
    expect(triggers.find((t) => t.id === "hit_12")?.stopMs).toBe(80);
    expect(triggers.find((t) => t.id === "hit_13")?.stopMs).toBe(45);
    expect(triggers.find((t) => t.id === "hit_14")?.stopMs).toBe(18);
  });
});
