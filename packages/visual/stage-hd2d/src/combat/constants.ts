/**
 * CombatRendererModule — Static constants, label dictionaries, cadence profiles, and key guards.
 */
import type { AtmoKey, BiomeKey } from "@mvu/pixel-core";
import type { CombatCadenceProfile } from "./types.js";

export const BIOME_META: Readonly<
  Record<BiomeKey, { readonly label: string; readonly weather: string }>
> = {
  ruins: { label: "古遗迹", weather: "dust" },
  forest: { label: "迷雾林", weather: "rain" },
  town: { label: "石砌镇", weather: "dust" },
  mountain: { label: "雪山脊", weather: "snow" },
  castle: { label: "黑曜堡", weather: "embers" },
};

export const COMBAT_BIOME_KEYS: readonly BiomeKey[] = [
  "ruins",
  "forest",
  "town",
  "mountain",
  "castle",
];

export const WEATHER_LABEL: Readonly<Record<string, string>> = {
  rain: "细雨",
  snow: "飞雪",
  embers: "余烬",
  fog: "薄雾",
  dust: "浮尘",
};

export const ATMO_META: Readonly<Record<AtmoKey, string>> = {
  day: "昼",
  dusk: "暮",
  night: "夜",
  war: "烽",
};

export const ATMO_KEYS: readonly AtmoKey[] = ["day", "dusk", "night", "war"];

export const COMBAT_LABELS = {
  windup: {
    converge: "蓄势凝力",
    sky_rift: "高空压制",
    reticle_lock: "准星锁定",
    stance_brace: "沉身蓄架",
    pulse_charge: "弦力/魔压",
    aura_ring: "踏盘护势",
  } as Readonly<Record<string, string>>,
  trajectory: {
    close_slash: "剑/斧弧斩",
    cross_slash: "刀·交叉快斩",
    linear_thrust: "长矛直刺",
    rapier_thrust: "细剑迅刺",
    point_burst: "拳·近身气爆",
    arrow_shot: "弓·羽箭射击",
    crossbow_bolt: "弩·重矢穿射",
    ballistic_scatter: "枪·实弹散射",
    arcane_bolt: "杖·元素魔弹",
    arrow_volley: "箭雨齐射",
    multi_beam: "法术齐射",
    arc_lob: "抛物投射",
    hammer_smash: "重锤弧砸",
    sky_drop: "高空俯砸",
    chain_zigzag: "折线电弧",
    tether_lash: "链锤·弧甩",
    shadow_rend: "暗影裂爪",
    wrap_shield: "立体护盾",
    support_beam: "治愈光环",
    status_seal: "控场锁定",
  } as Readonly<Record<string, string>>,
  material: {
    steel: "冷铁锐光",
    kinetic_shock: "纯动能气浪",
    thermal_smoke: "火药爆破黑烟",
    thermal_flame: "西幻烈焰火舌",
    cryo_shard: "西幻冰霜晶刺",
    voltaic_arc: "西幻雷霆电弧",
    caustic_mist: "剧毒蚀雾",
    holy_light: "西幻圣辉",
    shadow_void: "西幻暗影",
  } as Readonly<Record<string, string>>,
  cadence: {
    snap: "瞬发(0.22)",
    standard: "标准(0.40)",
    heavy_charge: "蓄力(0.58)",
    delayed_burst: "延迟(0.52)",
  } as Readonly<Record<string, string>>,
  impact: {
    cross_star: "十字爆点",
    shock_ring: "震荡冲击环",
    flame_spire: "热能爆燃",
    prism_shatter: "棱面碎裂",
    arc_web: "电弧火花",
    toxic_bloom: "翻涌毒雾",
    shadow_rift: "暗影裂口",
    none: "无爆点",
  } as Readonly<Record<string, string>>,
  aftermath: {
    sparks_chips: "火星碎甲",
    dust_debris: "扬尘碎石",
    embers_smoke: "余烬浓烟",
    crystal_shards: "飞散晶屑",
    acid_drip: "腐蚀滴落",
    shock_motes: "气浪微尘",
  } as Readonly<Record<string, string>>,
  modifier: {
    std: "标准正击",
    double_echo: "二段余震",
    low_sweep: "贴地掠击",
    high_drop: "压迫俯冲",
  } as Readonly<Record<string, string>>,
} as const;

export const COMBAT_CADENCE_PROFILES: Readonly<Record<string, CombatCadenceProfile>> = {
  snap: { key: "snap", windEnd: 0.2, hitCut: 0.22, actDur: 0.36, label: "瞬发" },
  standard: { key: "standard", windEnd: 0.3, hitCut: 0.34, actDur: 0.42, label: "标准" },
  heavy_charge: { key: "heavy_charge", windEnd: 0.44, hitCut: 0.48, actDur: 0.36, label: "蓄力" },
  delayed_burst: { key: "delayed_burst", windEnd: 0.34, hitCut: 0.5, actDur: 0.38, label: "延迟" },
};

export const DEFAULT_CADENCE: CombatCadenceProfile = {
  key: "standard",
  windEnd: 0.3,
  hitCut: 0.34,
  actDur: 0.42,
  label: "标准",
};

export const TRAJ_FAMILY: Readonly<Record<string, readonly string[]>> = {
  close_slash: ["close_slash"],
  cross_slash: ["cross_slash"],
  linear_thrust: ["linear_thrust"],
  rapier_thrust: ["rapier_thrust"],
  point_burst: ["point_burst"],
  hammer_smash: ["hammer_smash"],
  arrow_shot: ["arrow_shot"],
  crossbow_bolt: ["crossbow_bolt"],
  ballistic_scatter: ["ballistic_scatter"],
  arcane_bolt: ["arcane_bolt"],
  arrow_volley: ["arrow_volley"],
  multi_beam: ["multi_beam"],
  arc_lob: ["arc_lob"],
  sky_drop: ["sky_drop"],
  chain_zigzag: ["chain_zigzag"],
  tether_lash: ["tether_lash"],
  shadow_rend: ["shadow_rend"],
};

export const OFFENSE_TRAJ: readonly string[] = Object.keys(COMBAT_LABELS.trajectory).filter(
  (k) => !["wrap_shield", "support_beam", "status_seal"].includes(k),
);
export const ALL_MAT: readonly string[] = Object.keys(COMBAT_LABELS.material);
export const ALL_WINDUP: readonly string[] = Object.keys(COMBAT_LABELS.windup);
export const ALL_IMPACT: readonly string[] = Object.keys(COMBAT_LABELS.impact).filter(
  (k) => k !== "none",
);
export const ALL_AFTERMATH: readonly string[] = Object.keys(COMBAT_LABELS.aftermath);
export const ALL_MOD: readonly string[] = Object.keys(COMBAT_LABELS.modifier);
export const ALL_CADENCE: readonly string[] = Object.keys(COMBAT_CADENCE_PROFILES);

export function isBiomeKey(v: string | undefined): v is BiomeKey {
  return v === "ruins" || v === "forest" || v === "town" || v === "mountain" || v === "castle";
}

export function isAtmoKey(v: string | undefined): v is AtmoKey {
  return v === "day" || v === "dusk" || v === "night" || v === "war";
}

export function filterAllowed(
  list: readonly string[],
  allowed: readonly string[] | null | undefined,
  fallback: readonly string[],
): string[] {
  if (!allowed || allowed.length === 0) return [...list];
  const kept = list.filter((x) => allowed.includes(x));
  return kept.length > 0 ? kept : [...fallback];
}
