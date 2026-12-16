import type { WorldPackAssetEntry } from "@mvu/pixel-core";
import type {
  CombatDomainSubTone,
  CombatWorldDomain,
  DomainSignalRule,
  ElemMaterialMapEntry,
  IntensityProfile,
  ItemMode,
  StackStyle,
  UniversalSemanticRule,
  WeaponArchetypeSpec,
  WeaponVariantOwner,
  WeaponVariantSpec,
} from "./types.js";

export const PARSER_VER = "8.1.0-atomic-aligned";

export const ITEM_MODE_LABELS: Readonly<Record<ItemMode, string>> = Object.freeze({
  self_apply: "自用补给",
  field_deploy: "场地部署",
  thrown_attack: "投掷辅助",
});

export const STACK_STYLE_LABELS: Readonly<Record<StackStyle, string>> = Object.freeze({
  ordered: "整齐队列",
  scattered: "散乱群聚",
});

export const DOMAIN_LABELS: Readonly<Record<CombatWorldDomain, string>> = Object.freeze({
  realistic: "纯写实",
  fantasy: "原生西幻",
});

export const SUBTONE_LABELS: Readonly<Record<Exclude<CombatDomainSubTone, "multi_pack">, string>> =
  Object.freeze({
    cold_steel: "冷兵写实",
    modern_tactical: "现代战术",
    wilderness: "荒野搏杀",
    high_fantasy: "剑与魔法",
    dark_fantasy: "暗黑西幻",
  });

export const FANTASY_SIGNALS: readonly DomainSignalRule[] = [
  {
    w: 3,
    sub: "high_fantasy",
    tag: "魔法体系",
    re: /魔法|法术|奥术|魔力|秘术|咏唱|魔导|法杖|魔杖|法球|魔晶|符文|结界/i,
  },
  {
    w: 3,
    sub: "high_fantasy",
    tag: "圣光神术",
    re: /圣光|圣辉|神术|圣骑士|牧师|圣愈|审判之光|神圣|圣殿/i,
  },
  {
    w: 3,
    sub: "high_fantasy",
    tag: "西幻生灵",
    re: /哥布林|史莱姆|兽人|巨龙|飞龙|狮鹫|精灵|矮人|食人魔|魔像|魔物|魔王|地牢/i,
  },
  {
    w: 3,
    sub: "dark_fantasy",
    tag: "暗黑亡灵",
    re: /亡灵|骷髅|死灵|幽影|幽灵|巫妖|吸血鬼|恶魔|诅咒|暗影|深渊/i,
  },
  {
    w: 2,
    sub: "high_fantasy",
    tag: "元素法术",
    re: /火球|烈焰术|冰霜|寒冰箭|冰锥|雷电术|天雷|连锁闪电|冰封/i,
  },
  {
    w: 2,
    sub: "dark_fantasy",
    tag: "正交奇幻素",
    re: /\[(?:[^\]/]*\/)*(?:冰|雷|光|暗|精神|异变)(?:\/[^\]]*)*\]/,
  },
];

export const REALISTIC_SIGNALS: readonly DomainSignalRule[] = [
  {
    w: 3,
    sub: "modern_tactical",
    tag: "现代枪械",
    re: /霰弹枪|步枪|手枪|左轮|冲锋枪|狙击枪|机枪|实弹|子弹|弹匣|口径|防爆盾|战术/i,
  },
  {
    w: 3,
    sub: "modern_tactical",
    tag: "写实爆破",
    re: /手雷|烟雾弹|闪光弹|绊雷|地雷|燃烧瓶|急救包|绷带|医护兵|警卫/i,
  },
  {
    w: 2,
    sub: "cold_steel",
    tag: "冷兵战阵",
    re: /民兵|佣兵|匪首|强盗|暴徒|骑兵|长矛|重弩|战斧|铁剑|钢刀|盾牌|锁甲|板甲/i,
  },
  {
    w: 2,
    sub: "wilderness",
    tag: "写实野兽",
    re: /野狼|灰狼|棕熊|猎犬|野猪|猛虎|荒原|林间|山道|营地/i,
  },
];

export const DEFAULT_BLADE_SWORD: WeaponArchetypeSpec = {
  label: "剑·弧斩",
  form: "斩击",
  trajectory: "close_slash",
  material: "steel",
  cadence: "standard",
  toneKey: "RED",
  iconKey: "sword",
};

export const WEAPON_ARCHETYPES: Readonly<Record<string, WeaponArchetypeSpec>> = Object.freeze({
  blade_sword: DEFAULT_BLADE_SWORD,
  blade_saber: {
    label: "刀·快斩",
    form: "斩击",
    trajectory: "cross_slash",
    material: "steel",
    cadence: "snap",
    toneKey: "RED",
    iconKey: "sword",
  },
  blade_axe: {
    label: "斧·重劈",
    form: "斩击",
    trajectory: "close_slash",
    material: "steel",
    cadence: "heavy_charge",
    toneKey: "RED",
    iconKey: "axe",
  },
  pierce_spear: {
    label: "矛·直刺",
    form: "穿刺",
    trajectory: "linear_thrust",
    material: "steel",
    cadence: "snap",
    toneKey: "GOLD",
    iconKey: "spear",
  },
  pierce_rapier: {
    label: "细剑·迅刺",
    form: "穿刺",
    trajectory: "rapier_thrust",
    material: "steel",
    cadence: "snap",
    toneKey: "GOLD",
    iconKey: "sword",
  },
  blunt_hammer: {
    label: "锤·重砸",
    form: "钝击",
    trajectory: "hammer_smash",
    material: "kinetic_shock",
    cadence: "heavy_charge",
    toneKey: "GOLD",
    iconKey: "hammer",
  },
  blunt_fist: {
    label: "拳·气爆",
    form: "钝击",
    trajectory: "point_burst",
    material: "kinetic_shock",
    cadence: "snap",
    toneKey: "RED",
    iconKey: "relic",
  },
  shot_bow: {
    label: "弓·羽箭",
    form: "射击",
    trajectory: "arrow_shot",
    material: "steel",
    cadence: "standard",
    toneKey: "GOLD",
    iconKey: "bow",
  },
  shot_crossbow: {
    label: "弩·重矢",
    form: "射击",
    trajectory: "crossbow_bolt",
    material: "steel",
    cadence: "snap",
    toneKey: "GOLD",
    iconKey: "crossbow",
  },
  shot_firearm: {
    label: "枪·实弹",
    form: "射击",
    trajectory: "ballistic_scatter",
    material: "steel",
    cadence: "snap",
    toneKey: "GOLD",
    iconKey: "gun",
  },
  shot_staff: {
    label: "杖·魔弹",
    form: "射击",
    trajectory: "arcane_bolt",
    material: "thermal_flame",
    cadence: "standard",
    toneKey: "RED",
    iconKey: "staff",
  },
  barrage_arrows: {
    label: "箭雨齐射",
    form: "弹幕",
    trajectory: "arrow_volley",
    material: "steel",
    cadence: "standard",
    toneKey: "GOLD",
    iconKey: "bow",
  },
  barrage_thrown: {
    label: "投掷抛射",
    form: "弹幕",
    trajectory: "arc_lob",
    material: "thermal_smoke",
    cadence: "delayed_burst",
    toneKey: "RED",
    iconKey: "grenade",
  },
  barrage_gunfire: {
    label: "枪火扫射",
    form: "弹幕",
    trajectory: "ballistic_scatter",
    material: "steel",
    cadence: "snap",
    toneKey: "GOLD",
    iconKey: "gun",
  },
  barrage_spell: {
    label: "法术齐射",
    form: "弹幕",
    trajectory: "multi_beam",
    material: "holy_light",
    cadence: "standard",
    toneKey: "GOLD",
    iconKey: "staff",
  },
  shield_tower: {
    label: "盾·铁壁",
    form: "护盾",
    trajectory: "wrap_shield",
    material: "steel",
    cadence: "snap",
    toneKey: "CYAN",
    iconKey: "shield",
  },
  shield_ward: {
    label: "法·穹盾",
    form: "护盾",
    trajectory: "wrap_shield",
    material: "holy_light",
    cadence: "snap",
    toneKey: "CYAN",
    iconKey: "staff",
  },
  heal_bandage: {
    label: "药·急救",
    form: "治疗",
    trajectory: "support_beam",
    material: "kinetic_shock",
    cadence: "standard",
    toneKey: "GREEN",
    iconKey: "flask",
  },
  heal_holy: {
    label: "光·圣愈",
    form: "治疗",
    trajectory: "support_beam",
    material: "holy_light",
    cadence: "standard",
    toneKey: "GREEN",
    iconKey: "staff",
  },
  ctrl_tether: {
    label: "链锤·弧甩",
    form: "控制",
    trajectory: "tether_lash",
    material: "kinetic_shock",
    cadence: "snap",
    toneKey: "GOLD",
    iconKey: "trap",
  },
  ctrl_rune: {
    label: "印·定格",
    form: "控制",
    trajectory: "status_seal",
    material: "cryo_shard",
    cadence: "snap",
    toneKey: "CYAN",
    iconKey: "staff",
  },
  warp_rift: {
    label: "暗·异变",
    form: "异变",
    trajectory: "shadow_rend",
    material: "shadow_void",
    cadence: "snap",
    toneKey: "VIOLET",
    iconKey: "relic",
  },
});

// 22 大类 × 3 变体 = 66 变体注册表
export const WEAPON_VARIANTS: Readonly<Record<string, readonly WeaponVariantSpec[]>> =
  Object.freeze({
    blade_sword: [
      { id: "sword_knight", label: "骑士长剑", isDefault: true, re: /骑士剑|长剑|直剑|银剑|圣剑/ },
      {
        id: "sword_greatsword",
        label: "双手巨剑",
        isDefault: false,
        re: /巨剑|双手剑|大剑|重剑|斩龙剑|阔大剑/,
      },
      {
        id: "sword_broadsword",
        label: "宽刃阔剑",
        isDefault: false,
        re: /阔剑|宽剑|斩铁剑|短重剑|军刀剑/,
      },
    ],
    blade_saber: [
      {
        id: "saber_scimitar",
        label: "弯刀·雁翎",
        isDefault: true,
        re: /弯刀|马刀|雁翎刀|大刀|斩马刀|柳叶刀|环首刀/,
      },
      {
        id: "saber_katana",
        label: "武士刀·太刀",
        isDefault: false,
        re: /武士刀|太刀|打刀|野太刀|居合|浪人刀|忍刀|胁差/,
      },
      {
        id: "saber_tangdao",
        label: "唐刀·直刀",
        isDefault: false,
        re: /唐刀|横刀|陌刀|直刀|仪刀|障刀|苗刀/,
      },
    ],
    blade_axe: [
      { id: "axe_crescent", label: "新月战斧", isDefault: true, re: /战斧|手斧|板斧|钩斧|单刃斧/ },
      {
        id: "axe_double",
        label: "双刃巨斧",
        isDefault: false,
        re: /双刃斧|双头斧|巨斧|狂战斧|双面斧|重斧/,
      },
      {
        id: "axe_scythe",
        label: "长柄战镰",
        isDefault: false,
        re: /战镰|死神镰|巨镰|镰刀|钩镰|长镰|镰/,
      },
    ],
    pierce_spear: [
      {
        id: "spear_willow",
        label: "柳叶红缨枪",
        isDefault: true,
        re: /红缨枪|长矛|战矛|短枪|铁枪|银枪|标枪/,
      },
      {
        id: "spear_lance",
        label: "骑士骑枪",
        isDefault: false,
        re: /骑枪|长骑枪|冲锋枪|马枪|重枪|龙枪|长枪/,
      },
      {
        id: "spear_halberd",
        label: "方天长戟",
        isDefault: false,
        re: /长戟|方天画戟|画戟|战戟|钩戟|重戟|戟/,
      },
    ],
    pierce_rapier: [
      { id: "rapier_cup", label: "碗手细剑", isDefault: true, re: /细剑|刺剑|西洋剑|决斗剑/ },
      {
        id: "rapier_dagger",
        label: "双持匕首",
        isDefault: false,
        re: /匕首|短刃|双匕|苦无|袖剑|暗刃|短刺/,
      },
      {
        id: "rapier_estoc",
        label: "三棱破甲刺",
        isDefault: false,
        re: /破甲刺|三棱刺|重刺剑|穿甲剑|锥剑/,
      },
    ],
    blunt_hammer: [
      { id: "hammer_maul", label: "八角重钢锤", isDefault: true, re: /重锤|战锤|大锤|铁锤|攻城锤/ },
      {
        id: "hammer_mace",
        label: "钉头狼牙棒",
        isDefault: false,
        re: /狼牙棒|钉头锤|晨星锤|骨朵|铁棒|重棍|长棍/,
      },
      {
        id: "hammer_holy",
        label: "雕纹圣锤",
        isDefault: false,
        re: /圣锤|战槌|审判锤|金锤|骑士锤|神锤|裁决锤/,
      },
    ],
    blunt_fist: [
      {
        id: "fist_gauntlet",
        label: "重钢拳套",
        isDefault: true,
        re: /铁拳|拳套|重拳|直拳|勾拳|钢拳/,
      },
      {
        id: "fist_claw",
        label: "利爪拳刃",
        isDefault: false,
        re: /拳刃|指虎|爪套|钢爪|利爪|猫爪|狼爪|钩爪/,
      },
      {
        id: "fist_monk",
        label: "缠布武僧拳",
        isDefault: false,
        re: /武僧|绷带|缠布|掌风|铁掌|八卦掌|劈掌|气功|寸劲/,
      },
    ],
    shot_bow: [
      {
        id: "bow_recurve",
        label: "反曲长弓",
        isDefault: true,
        re: /反曲弓|长弓|木弓|精灵弓|弓箭/,
      },
      { id: "bow_short", label: "猎人短弓", isDefault: false, re: /短弓|猎弓|游侠弓|轻弓|角弓/ },
      {
        id: "bow_compound",
        label: "重型复合大弓",
        isDefault: false,
        re: /复合弓|大弓|重弓|战弓|滑轮弓|铁胎弓/,
      },
    ],
    shot_crossbow: [
      {
        id: "xbow_heavy",
        label: "重钢机械弩",
        isDefault: true,
        re: /重弩|机械弩|攻城弩|钢弩|破甲弩/,
      },
      {
        id: "xbow_hand",
        label: "单手袖弩",
        isDefault: false,
        re: /袖弩|手弩|轻弩|短弩|暗弩|腕弩/,
      },
      {
        id: "xbow_repeater",
        label: "连发诸葛弩",
        isDefault: false,
        re: /连弩|诸葛弩|连发弩|盒弩|机关弩/,
      },
    ],
    shot_firearm: [
      { id: "gun_revolver", label: "战术左轮", isDefault: true, re: /左轮|手枪|火铳|转轮/ },
      {
        id: "gun_rifle",
        label: "长管步枪",
        isDefault: false,
        re: /步枪|狙击枪|栓动|卡宾枪|火绳枪|滑膛枪|燧发枪/,
      },
      {
        id: "gun_shotgun",
        label: "锯短霰弹枪",
        isDefault: false,
        re: /霰弹枪|散弹枪|双管枪|喷子|短管枪/,
      },
    ],
    shot_staff: [
      {
        id: "staff_crescent",
        label: "弯月法杖",
        isDefault: true,
        re: /法杖|弯月杖|长杖|橡木杖|星纹杖/,
      },
      {
        id: "staff_tome",
        label: "悬浮法典",
        isDefault: false,
        re: /法典|魔导书|法书|魔法书|圣典|典籍|卷轴/,
      },
      {
        id: "staff_scepter",
        label: "棱晶权杖",
        isDefault: false,
        re: /权杖|魔杖|短杖|圣杖|宝石杖|水晶杖/,
      },
    ],
    barrage_arrows: [
      {
        id: "volley_feathered",
        label: "羽箭齐射",
        isDefault: true,
        re: /羽箭|箭雨|箭矢齐射|万箭/,
      },
      {
        id: "volley_fire",
        label: "火箭齐射",
        isDefault: false,
        re: /火箭|火矢|燃箭|焰箭|流火箭雨/,
      },
      {
        id: "volley_pierce",
        label: "穿甲钢矢雨",
        isDefault: false,
        re: /钢矢|破甲箭|重箭雨|铁箭|穿甲矢/,
      },
    ],
    barrage_thrown: [
      {
        id: "thrown_grenade",
        label: "黑火药手雷",
        isDefault: true,
        re: /手雷|炸弹|爆弹|震爆弹|手榴弹|炮弹/,
      },
      {
        id: "thrown_molotov",
        label: "燃烧油瓶",
        isDefault: false,
        re: /燃烧瓶|燃烧油瓶|火油瓶|油瓶|火焰瓶|燃瓶|火酒瓶/,
      },
      {
        id: "thrown_flask",
        label: "炼金毒瓶",
        isDefault: false,
        re: /毒瓶|酸液瓶|炼金瓶|炼金弹|腐蚀瓶|毒气弹/,
      },
    ],
    barrage_gunfire: [
      {
        id: "gunfire_smg",
        label: "冲锋枪点射",
        isDefault: true,
        re: /冲锋枪|点射|连射|速射|自动步枪/,
      },
      {
        id: "gunfire_mg",
        label: "重机枪压制",
        isDefault: false,
        re: /重机枪|机枪|加特林|火力压制|压制扫射/,
      },
      {
        id: "gunfire_buckshot",
        label: "霰弹扇面",
        isDefault: false,
        re: /霰弹扇面|霰弹扫射|散弹轰击|鹿弹|霰弹齐射/,
      },
    ],
    barrage_spell: [
      {
        id: "spell_crescent",
        label: "月牙光波",
        isDefault: true,
        re: /月牙|光波|能量波|法术齐射|魔导齐射/,
      },
      {
        id: "spell_star",
        label: "追踪星弹",
        isDefault: false,
        re: /星弹|星辰|星芒|奥术飞弹|魔法飞弹|光弹/,
      },
      {
        id: "spell_icicle",
        label: "棱面冰刃雨",
        isDefault: false,
        re: /冰刃|冰锥雨|晶刃|冰风暴|霜刃|光剑雨/,
      },
    ],
    shield_tower: [
      {
        id: "shield_kite",
        label: "纹章鸢盾",
        isDefault: true,
        re: /鸢盾|骑士盾|纹章盾|铁壁|架盾|盾牌/,
      },
      {
        id: "shield_tower_rect",
        label: "巨型方塔盾",
        isDefault: false,
        re: /塔盾|方盾|重盾|防爆盾|壁垒盾|巨盾/,
      },
      {
        id: "shield_buckler",
        label: "铆钉圆盾",
        isDefault: false,
        re: /圆盾|小圆盾|手盾|木圆盾|维京盾|圆铁盾/,
      },
    ],
    shield_ward: [
      {
        id: "ward_rhombus",
        label: "秘银菱盾",
        isDefault: true,
        re: /秘银盾|菱盾|穹盾|法盾|护罩|结界/,
      },
      {
        id: "ward_hex",
        label: "六角奥术盾",
        isDefault: false,
        re: /奥术盾|六角盾|符文盾|魔导屏障|法阵盾|魔力屏障/,
      },
      {
        id: "ward_wings",
        label: "圣光翼盾",
        isDefault: false,
        re: /圣光盾|翼盾|圣盾|天使盾|神圣屏障|羽翼盾/,
      },
    ],
    heal_bandage: [
      {
        id: "heal_pack",
        label: "战地绷带",
        isDefault: true,
        re: /绷带|包扎|急救|止血|医疗包|战地救护/,
      },
      {
        id: "heal_potion",
        label: "急救药剂瓶",
        isDefault: false,
        re: /药剂|药水|生命药|红药|治疗药|饮用/,
      },
      {
        id: "heal_syringe",
        label: "肾上腺注射器",
        isDefault: false,
        re: /注射|针剂|强心针|肾上腺|兴奋剂|血清/,
      },
    ],
    heal_holy: [
      {
        id: "holy_cross",
        label: "圣光大十字",
        isDefault: true,
        re: /圣愈|圣光愈合|圣疗|治疗术|圣光治疗|愈合/,
      },
      {
        id: "holy_chalice",
        label: "圣水洗礼杯",
        isDefault: false,
        re: /圣水|圣杯|洗礼|甘露|祝福之杯/,
      },
      {
        id: "holy_hymn",
        label: "颂歌光环",
        isDefault: false,
        re: /颂歌|赞美诗|圣歌|神恩|光环治疗|福音/,
      },
    ],
    ctrl_tether: [
      {
        id: "tether_flail",
        label: "尖刺流星锤",
        isDefault: true,
        re: /流星锤|链锤|铁链重锤|链球|锁链锤/,
      },
      {
        id: "tether_kusarigama",
        label: "倒钩锁镰",
        isDefault: false,
        re: /锁镰|钩链|链镰|飞镰|钩索|锁钩/,
      },
      {
        id: "tether_net",
        label: "捕兽铁网索",
        isDefault: false,
        re: /捕网|铁网|渔网|束缚网|绳网|套索|网索/,
      },
    ],
    ctrl_rune: [
      {
        id: "rune_lock",
        label: "八角铁锁扣",
        isDefault: true,
        re: /锁扣|定格|封锁|禁锢|封印|符文定身/,
      },
      {
        id: "rune_ice_cage",
        label: "极冰晶牢",
        isDefault: false,
        re: /冰封|冰牢|冻结|寒冰定身|冰晶牢|霜冻/,
      },
      {
        id: "rune_vines",
        label: "荆棘藤蔓缚",
        isDefault: false,
        re: /藤蔓|荆棘|缠绕|根须|树藤|自然束缚|木缚/,
      },
    ],
    warp_rift: [
      {
        id: "warp_claws",
        label: "虚空三裂爪",
        isDefault: true,
        re: /裂爪|幽影爪|暗影爪|虚空爪|撕裂/,
      },
      {
        id: "warp_eye",
        label: "猩红魔眼裂隙",
        isDefault: false,
        re: /魔眼|邪眼|诅咒|深渊凝视|暗影弹反|因果|凝视/,
      },
      {
        id: "warp_fracture",
        label: "空间错位斩",
        isDefault: false,
        re: /空间斩|错位|次元斩|裂隙斩|改写|虚空斩/,
      },
    ],
  });

export const VARIANT_INDEX = new Map<string, WeaponVariantOwner>();
for (const [wKey, list] of Object.entries(WEAPON_VARIANTS)) {
  for (const item of list) {
    VARIANT_INDEX.set(item.id, { weaponKey: wKey, ...item });
  }
}

export const RE_POLEARM_GUN = /(?:长|战|标|骑|铁|钢|短|投|刺|银|红缨|龙|马|重)枪/;
export const RE_FIREARM_CTX =
  /霰弹|步枪|手枪|左轮|冲锋枪|机枪|狙击|火枪|枪管|枪械|弹匣|弹药|口径|实弹|点射|扫射|连射|枪击|火器|火铳/;

export const UNIVERSAL_SEMANTIC_RULES: readonly UniversalSemanticRule[] = [
  {
    id: "heal",
    form: "治疗",
    elem: "无",
    topology: "support",
    re: /治疗|治愈|愈合|回血|止血|急救|包扎|绷带|药剂|药水|注射|解毒|恢复|再生|圣愈/i,
  },
  {
    id: "shield",
    form: "护盾",
    elem: "无",
    topology: "support",
    re: /护盾|护罩|屏障|结界|铁壁|格挡姿态|架盾|防爆盾|防御姿态|援护|塔盾/i,
  },
  {
    id: "control",
    form: "控制",
    elem: "无",
    topology: "status_control",
    re: /眩晕|束缚|缴械|嘲讽|震慑|威慑|压制射击|破甲标记|驱散|定身|禁锢|封锁|冰封/i,
  },
  {
    id: "warp",
    form: "异变",
    elem: "暗",
    topology: "attack",
    re: /弹反|因果|改写|诅咒|暗影侵蚀|裂隙/i,
  },
  {
    id: "shot",
    form: "射击",
    elem: "无",
    topology: "attack",
    re: /霰弹|散射|枪火|点射|扫射|连射|左轮|步枪|手枪|机枪|火枪|子弹|射击|枪击|狙击|拉弓|射箭|箭射|弩射|重弩|连弩|手弩|长弓|短弓|火球|寒冰箭/i,
  },
  {
    id: "barrage",
    form: "弹幕",
    elem: "无",
    topology: "attack",
    re: /箭雨|齐射|弹幕|飞刀|飞斧|投掷|标枪|手雷|炸弹|燃烧瓶|烟雾弹|毒气弹|爆破|炮击/i,
  },
  {
    id: "pierce",
    form: "穿刺",
    elem: "无",
    topology: "attack",
    re: /突刺|穿刺|贯通|刺击|枪刺|矛刺|剑刺|刺刀|穿心|戳/i,
  },
  {
    id: "blunt",
    form: "钝击",
    elem: "无",
    topology: "attack",
    re: /直拳|勾拳|肘击|膝撞|扫堂腿|拳压|掌风|铁拳|盾击|猛击|搏击|摔投|裂地|震击|重砸|猛砸|粉碎|碾压|重锤|战锤|撞击|践踏|钝击|俯冲/i,
  },
  {
    id: "slash",
    form: "斩击",
    elem: "无",
    topology: "attack",
    re: /重斩|劈砍|挥砍|斩击|横扫|拔刀|居合|连斩|裂爪|撕咬|猛扑|利爪|匕首|战斧|巨斧|镰|斩/i,
  },
];

export const ELEM_LEXEMES: readonly { readonly elem: string; readonly re: RegExp }[] = [
  { elem: "火", re: /烈焰|炽炎|火焰|火球|爆燃|焚烧|灼烧|燃爆|燃烧瓶|火药|手雷|炸弹|爆破/i },
  { elem: "冰", re: /寒冰|冰霜|冰刺|冰锥|冻结|极寒|冰封|霜冻/i },
  { elem: "雷", re: /雷霆|天雷|落雷|电弧|闪电|雷电|高压电|雷击/i },
  { elem: "毒", re: /剧毒|毒液|毒雾|毒气|腐蚀|酸液|毒针|毒镖|瘟疫|瘴气/i },
  { elem: "光", re: /圣光|圣辉|审判|神圣|耀斑|净世|圣愈/i },
  { elem: "暗", re: /暗影|幽影|死灵|亡灵|诅咒|虚空|深渊|噬魂/i },
  { elem: "精神", re: /精神|心灵|恐惧|噩梦|震慑|威慑|理智/i },
];

export const DEFAULT_ELEM_MATERIAL: ElemMaterialMapEntry = {
  realistic: "steel",
  fantasy: "steel",
  toneKey: null,
};

export const ELEM_TO_MATERIAL: Readonly<Record<string, ElemMaterialMapEntry>> = Object.freeze({
  无: DEFAULT_ELEM_MATERIAL,
  火: { realistic: "thermal_smoke", fantasy: "thermal_flame", toneKey: "RED" },
  冰: { realistic: "steel", fantasy: "cryo_shard", toneKey: "CYAN" },
  雷: { realistic: "kinetic_shock", fantasy: "voltaic_arc", toneKey: "CYAN" },
  毒: { realistic: "caustic_mist", fantasy: "caustic_mist", toneKey: "GREEN" },
  光: { realistic: "steel", fantasy: "holy_light", toneKey: "GOLD" },
  暗: { realistic: "kinetic_shock", fantasy: "shadow_void", toneKey: "VIOLET" },
  精神: { realistic: "kinetic_shock", fantasy: "shadow_void", toneKey: "VIOLET" },
});

export const INTENSITY_PROFILES: readonly IntensityProfile[] = Object.freeze([
  {
    tier: 0,
    key: "graze",
    label: "刮擦",
    scale: 0.7,
    debris: 4,
    knock: 3,
    lift: 0,
    shake: 0,
    stopMs: 0,
    invMs: 0,
    scar: false,
    speedLines: false,
  },
  {
    tier: 1,
    key: "normal",
    label: "常规",
    scale: 0.96,
    debris: 7,
    knock: 7,
    lift: 1,
    shake: 2,
    stopMs: 38,
    invMs: 0,
    scar: false,
    speedLines: false,
  },
  {
    tier: 2,
    key: "heavy",
    label: "重创",
    scale: 1.18,
    debris: 11,
    knock: 11,
    lift: 2,
    shake: 4,
    stopMs: 68,
    invMs: 0,
    scar: true,
    speedLines: true,
  },
  {
    tier: 3,
    key: "devastate",
    label: "斩杀",
    scale: 1.3,
    debris: 15,
    knock: 14,
    lift: 3,
    shake: 5,
    stopMs: 92,
    invMs: 65,
    scar: true,
    speedLines: true,
  },
]);

export const DEFAULT_INTENSITY_PROFILE: IntensityProfile = INTENSITY_PROFILES[1] ?? {
  tier: 1,
  key: "normal",
  label: "常规",
  scale: 0.96,
  debris: 7,
  knock: 7,
  lift: 1,
  shake: 2,
  stopMs: 38,
  invMs: 0,
  scar: false,
  speedLines: false,
};

export function testAssetMatch(entry: WorldPackAssetEntry, text: string): boolean {
  const pattern = String(entry.matchRegex || "").trim();
  if (!pattern) return false;
  try {
    return new RegExp(pattern, "i").test(text);
  } catch {
    return text.includes(pattern);
  }
}
