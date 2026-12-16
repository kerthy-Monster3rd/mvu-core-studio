import type { CombatUnit, D20Attributes, ExpCurveRow } from "./schema.js";
import { DEFAULT_ARMOR } from "./schema.js";

/**
 * Exact 20-level Masic v8.1.0 / D20 progression table (lvl 1..20, pb 2..6).
 */
export const DEFAULT_EXP_CURVE: readonly ExpCurveRow[] = [
  { lvl: 1, exp: 0, pb: 2 },
  { lvl: 2, exp: 300, pb: 2 },
  { lvl: 3, exp: 900, pb: 2 },
  { lvl: 4, exp: 2700, pb: 2 },
  { lvl: 5, exp: 6500, pb: 3 },
  { lvl: 6, exp: 14000, pb: 3 },
  { lvl: 7, exp: 23000, pb: 3 },
  { lvl: 8, exp: 34000, pb: 3 },
  { lvl: 9, exp: 48000, pb: 4 },
  { lvl: 10, exp: 64000, pb: 4 },
  { lvl: 11, exp: 85000, pb: 4 },
  { lvl: 12, exp: 100000, pb: 4 },
  { lvl: 13, exp: 120000, pb: 5 },
  { lvl: 14, exp: 140000, pb: 5 },
  { lvl: 15, exp: 165000, pb: 5 },
  { lvl: 16, exp: 195000, pb: 5 },
  { lvl: 17, exp: 225000, pb: 6 },
  { lvl: 18, exp: 265000, pb: 6 },
  { lvl: 19, exp: 305000, pb: 6 },
  { lvl: 20, exp: 355000, pb: 6 },
];

export function attrMod(score: number): number {
  return Math.floor((score - 10) / 2);
}

export function computeAnomalyDC(pb: number, wis: number, con: number): number {
  return Math.max(0, 8 + Math.max(0, pb) + Math.max(attrMod(wis), attrMod(con)));
}

export function resolveExpRow(
  exp: number,
  curve: readonly ExpCurveRow[] = DEFAULT_EXP_CURVE,
): ExpCurveRow {
  let target = curve[0] ?? { lvl: 1, exp: 0, pb: 2 };
  for (const row of curve) {
    if (exp >= row.exp) {
      target = row;
    }
  }
  return target;
}

const RE_ENEMY_CLAUSE =
  /敌方|敌人|敌军|对手|怪物|首领|BOSS|敌护甲|敌破甲|目标\s*(?:AC|护甲|防)|免疫\s*(?:破甲|减甲|降甲|AC降低)|削弱敌|降敌/i;

/**
 * Lossless port of Masic v8.1.0 computeArmorAC:
 * supports unarmored/light/medium(dex cap 2)/heavy(dex cap 0)/explicit caps,
 * secondary stat modifiers, and Buff AC±N with enemy-name penalty protection.
 */
export function computeArmorAC(
  armorStr: string,
  attrs: D20Attributes,
  buffs: Readonly<Record<string, string>> | null = null,
  enemyCores: readonly string[] | null = null,
): number | null {
  const armor = armorStr.trim();
  if (!armor) {
    return null;
  }
  const baseMatch = armor.match(/(?:基础|固定)?\s*AC\s*(\d+)/i);
  if (!baseMatch || baseMatch[1] === undefined) {
    return null;
  }
  const baseAC = Number(baseMatch[1]);
  if (!Number.isFinite(baseAC)) {
    return null;
  }

  const dexMod = attrMod(attrs.dex);
  const dexCapMatch = armor.match(
    /(?:敏调|敏捷调整值|敏捷|DEX)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i,
  );
  const anyStatCapMatch = armor.match(
    /(?:力调|体调|智调|感调|魅调|属性调|调整值|STR|CON|INT|WIS|CHA)\s*[（(,，:：|｜/]?\s*(?:上限|至多|max)\s*[:：]?\s*\+?\s*(\d+)/i,
  );
  const explicitDexCap =
    dexCapMatch && dexCapMatch[1] !== undefined ? Number(dexCapMatch[1]) : null;
  const explicitOtherCap =
    anyStatCapMatch && anyStatCapMatch[1] !== undefined ? Number(anyStatCapMatch[1]) : null;
  const isMedArmor = /中甲|中护/.test(armor);
  const isHeavyArmor = /重甲|重护/.test(armor);
  const dexCap =
    explicitDexCap !== null
      ? explicitDexCap
      : isHeavyArmor
        ? 0
        : isMedArmor
          ? 2
          : Number.POSITIVE_INFINITY;

  let statBonus = 0;
  let dexMatched = false;
  let otherStatMatched = false;

  if (
    /\+\s*(?:敏调|敏捷调整值|敏捷|DEX)/i.test(armor) &&
    (!isHeavyArmor || explicitDexCap !== null)
  ) {
    statBonus += Math.min(dexMod, dexCap);
    dexMatched = true;
  }

  const otherRules: readonly { readonly re: RegExp; readonly mod: number }[] = [
    { re: /\+\s*(?:力调|力量调整值|力量|STR)/i, mod: attrMod(attrs.str) },
    { re: /\+\s*(?:体调|体质调整值|体质|CON)/i, mod: attrMod(attrs.con) },
    { re: /\+\s*(?:智调|智力调整值|智力|INT)/i, mod: attrMod(attrs.int) },
    { re: /\+\s*(?:感调|感知调整值|感知|WIS)/i, mod: attrMod(attrs.wis) },
    { re: /\+\s*(?:魅调|魅力调整值|魅力|CHA)/i, mod: attrMod(attrs.cha) },
  ];
  for (const rule of otherRules) {
    if (rule.re.test(armor)) {
      statBonus += rule.mod;
      otherStatMatched = true;
    }
  }
  if (!dexMatched && otherStatMatched && explicitOtherCap !== null) {
    statBonus = Math.min(statBonus, explicitOtherCap);
  }

  let extraBonus = 0;
  if (buffs) {
    const hasEnemyName = (txt: string): boolean => {
      if (!txt || !enemyCores || enemyCores.length === 0) return false;
      for (const ec of enemyCores) {
        if (ec.length >= 2 && txt.includes(ec)) return true;
      }
      return false;
    };
    for (const [bk, bv] of Object.entries(buffs)) {
      if (RE_ENEMY_CLAUSE.test(bk)) continue;
      if (!bv.trim()) continue;
      const keyHitsEnemy = hasEnemyName(bk);
      for (const clause of bv.split(/[|｜,，;；\n]+/)) {
        if (!clause || RE_ENEMY_CLAUSE.test(clause)) continue;
        const clauseHitsEnemy = keyHitsEnemy || hasEnemyName(clause);
        for (const bm of clause.matchAll(/AC\s*([+-])\s*(\d+)/gi)) {
          const isPenalty = bm[1] === "-";
          if (isPenalty && clauseHitsEnemy) continue;
          const delta = Number(bm[2]) || 0;
          extraBonus += isPenalty ? -delta : delta;
        }
      }
    }
  }

  return Math.max(0, baseAC + statBonus + extraBonus);
}

export function computeEffectiveArmorAC(
  armorStr: string,
  attrs: D20Attributes,
  buffs: Readonly<Record<string, string>> | null,
  enemyCores: readonly string[] | null,
  defaultArmor: string = DEFAULT_ARMOR,
): number {
  const explicit = computeArmorAC(armorStr, attrs, buffs, enemyCores);
  if (explicit !== null) {
    return explicit;
  }
  return (
    computeArmorAC(defaultArmor, attrs, buffs, enemyCores) ??
    computeArmorAC(DEFAULT_ARMOR, attrs, buffs, enemyCores) ??
    Math.max(0, 10 + attrMod(attrs.dex))
  );
}

const RE_TAG_SHIELD = /[（(]\s*护盾\s*[）)]/;
const RE_TAG_VEHICLE = /[（(]\s*载具\s*[）)]/;
const RE_SHIELD_VAL_NAMED =
  /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/;
const RE_SHIELD_VAL_LEAD = /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/;
const RE_SHIELD_VAL_UNIT =
  /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;

function extractShieldPoints(raw: string): number {
  const mNamed = raw.match(RE_SHIELD_VAL_NAMED);
  if (mNamed && mNamed[2] !== undefined) return Number(mNamed[2]);
  const mLead = raw.match(RE_SHIELD_VAL_LEAD);
  if (mLead && mLead[2] !== undefined) return Number(mLead[2]);
  const mUnit = raw.match(RE_SHIELD_VAL_UNIT);
  if (mUnit && mUnit[2] !== undefined) return Number(mUnit[2]);
  return 0;
}

export interface AbsorptionPreview {
  readonly absorbedByShield: number;
  readonly absorbedByVehicle: number;
  readonly overflowToHp: number;
}

/**
 * Pure read-only simulation of Shield -> Vehicle -> HP absorption order,
 * mirroring mvu-base's handleEvent("mvu.buffs.absorb_damage").
 */
export function simulateShieldVehicleAbsorption(
  amount: number,
  buffs: Readonly<Record<string, string>> | null,
): AbsorptionPreview {
  const safeAmount = Math.max(0, Math.round(amount));
  if (safeAmount <= 0 || !buffs) {
    return {
      absorbedByShield: 0,
      absorbedByVehicle: 0,
      overflowToHp: safeAmount,
    };
  }
  let remain = safeAmount;
  let absorbedByShield = 0;
  let absorbedByVehicle = 0;

  for (const bv of Object.values(buffs)) {
    if (remain <= 0) break;
    if (!RE_TAG_SHIELD.test(bv)) continue;
    const pts = extractShieldPoints(bv);
    if (pts <= 0) continue;
    const take = Math.min(pts, remain);
    absorbedByShield += take;
    remain -= take;
  }

  for (const bv of Object.values(buffs)) {
    if (remain <= 0) break;
    if (!RE_TAG_VEHICLE.test(bv)) continue;
    const pts = extractShieldPoints(bv);
    if (pts <= 0) continue;
    const take = Math.min(pts, remain);
    absorbedByVehicle += take;
    remain -= take;
  }

  return {
    absorbedByShield,
    absorbedByVehicle,
    overflowToHp: remain,
  };
}

/**
 * Symmetric swarm state flip: HP > 50% -> 围攻, HP <= 50% -> 崩溃.
 */
export function applySwarmStateFlip(unit: CombatUnit, autoSwarmState: boolean): CombatUnit {
  if (!autoSwarmState || unit.maxHp <= 0 || unit.hp <= 0) {
    return unit;
  }
  const isCollapsed = unit.hp <= unit.maxHp * 0.5;
  if (isCollapsed && unit.status.includes("围攻")) {
    return { ...unit, status: unit.status.replace("围攻", "崩溃") };
  }
  if (!isCollapsed && unit.status.includes("崩溃")) {
    return { ...unit, status: unit.status.replace("崩溃", "围攻") };
  }
  return unit;
}
