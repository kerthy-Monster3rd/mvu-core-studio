import { isRecord } from "./palettes.js";
import type { ToneKey } from "./types.js";

export function safeInt(v: unknown, fb = 0): number {
  const n = Number(v);
  return Number.isFinite(n) ? Math.round(n) : fb;
}

export function safeNullableInt(v: unknown): number | null {
  if (v === null || v === undefined || v === "") return null;
  const n = Number(v);
  return Number.isFinite(n) ? Math.round(n) : null;
}

export function stripItemName(raw: unknown): string {
  return String(raw ?? "")
    .replace(/【[^】]*】/g, "")
    .replace(/[（(][^）)]*[）)]/g, "")
    .trim();
}

export interface QualityRule {
  readonly tier: number;
  readonly label: string;
  readonly re: RegExp;
}

export const QUALITY_RULES: readonly QualityRule[] = Object.freeze([
  { tier: 4, label: "传说", re: /传说|至臻|绝世|神话|LEGENDARY/i },
  { tier: 3, label: "史诗", re: /史诗|特装|军规|圣遗|EPIC/i },
  { tier: 2, label: "稀有", re: /稀有|唯一|特制|定制|军用|精铸|RARE|UNIQUE/i },
  { tier: 1, label: "精良", re: /精良|优秀|强化|改良|战术|UNCOMMON|FINE/i },
  { tier: 0, label: "普通", re: /普通|制式|破损|劣质|COMMON/i },
]);

export function parseQualityTier(text: unknown): { tier: number; label: string } {
  const s = String(text ?? "");
  for (const q of QUALITY_RULES) {
    if (q.re.test(s)) return { tier: q.tier, label: q.label };
  }
  return { tier: 0, label: "普通" };
}

export function classifyWeaponWeight(text: unknown): "heavy" | "light" | "std" {
  const s = String(text ?? "");
  if (/[重巨阔大]|双手|重型|巨型/.test(s)) return "heavy";
  if (/[轻短细匕]|双持|速|疾|迅/.test(s)) return "light";
  return "std";
}

export const ORTHO_AXES = Object.freeze({
  form: ["斩击", "穿刺", "钝击", "射击", "弹幕", "护盾", "治疗", "召唤", "控制", "异变"] as const,
  elem: ["无", "火", "冰", "雷", "毒", "光", "暗", "精神"] as const,
  mech: ["单体", "AOE", "连击", "DOT", "穿盾真伤"] as const,
});

const ORTHO_FORM_SYNONYM: Readonly<Record<string, string>> = {
  斩击: "斩击",
  劈砍: "斩击",
  挥砍: "斩击",
  剑气: "斩击",
  穿刺: "穿刺",
  突刺: "穿刺",
  贯通: "穿刺",
  钝击: "钝击",
  重砸: "钝击",
  震击: "钝击",
  格斗: "钝击",
  射击: "射击",
  箭射: "射击",
  弩射: "射击",
  枪击: "射击",
  狙击: "射击",
  霰弹: "射击",
  弹幕: "弹幕",
  齐射: "弹幕",
  扫射: "弹幕",
  箭雨: "弹幕",
  投掷: "弹幕",
  召唤: "召唤",
  唤灵: "召唤",
  招唤: "召唤",
  护盾: "护盾",
  护罩: "护盾",
  屏障: "护盾",
  结界: "护盾",
  治疗: "治疗",
  治愈: "治疗",
  回血: "治疗",
  急救: "治疗",
  控制: "控制",
  定身: "控制",
  束缚: "控制",
  压制: "控制",
  禁锢: "控制",
  眩晕: "控制",
  异变: "异变",
  弹反: "异变",
  诅咒: "异变",
  改写: "异变",
};

const ORTHO_ELEM_SYNONYM: Readonly<Record<string, string>> = {
  无: "无",
  物理: "无",
  火: "火",
  焰: "火",
  炎: "火",
  爆燃: "火",
  冰: "冰",
  霜: "冰",
  寒: "冰",
  雷: "雷",
  电: "雷",
  雷霆: "雷",
  毒: "毒",
  酸: "毒",
  蚀: "毒",
  腐蚀: "毒",
  光: "光",
  圣: "光",
  圣光: "光",
  圣辉: "光",
  暗: "暗",
  暗影: "暗",
  幽影: "暗",
  亡灵: "暗",
  精神: "精神",
  心灵: "精神",
  恐惧: "精神",
};

const ORTHO_MECH_SYNONYM: Readonly<Record<string, string>> = {
  单体: "单体",
  AOE: "AOE",
  aoe: "AOE",
  群体: "AOE",
  范围: "AOE",
  连击: "连击",
  多段: "连击",
  连射: "连击",
  DOT: "DOT",
  dot: "DOT",
  持续: "DOT",
  灼烧: "DOT",
  中毒: "DOT",
  流血: "DOT",
  穿盾真伤: "穿盾真伤",
  真伤: "穿盾真伤",
  无视护盾: "穿盾真伤",
};

export interface OrthoTagsResult {
  form: string | null;
  elem: string | null;
  mech: string | null;
  explicit: boolean;
  rawTag: string;
}

export function extractOrthoTags(text: unknown): OrthoTagsResult {
  const s = String(text ?? "");
  let form: string | null = null;
  let elem: string | null = null;
  let mech: string | null = null;
  const rawTags: string[] = [];
  const bracketRe = /[\[【]([^\]】]{1,36})[\]】]/g;
  let m: RegExpExecArray | null;
  while ((m = bracketRe.exec(s)) !== null) {
    const inner = (m[1] ?? "").trim();
    if (!inner) continue;
    const tokens = inner
      .split(/[\/|,，、\s+]+/)
      .map((t) => t.trim())
      .filter(Boolean);
    let matchedAny = false;
    for (const tok of tokens) {
      const fHit = ORTHO_FORM_SYNONYM[tok];
      const eHit = ORTHO_ELEM_SYNONYM[tok];
      const mHit = ORTHO_MECH_SYNONYM[tok];
      if (!form && fHit) {
        form = fHit;
        matchedAny = true;
      } else if (!elem && eHit) {
        elem = eHit;
        matchedAny = true;
      } else if (!mech && mHit) {
        mech = mHit;
        matchedAny = true;
      }
    }
    if (matchedAny) rawTags.push(`[${inner}]`);
  }
  return { form, elem, mech, explicit: Boolean(form || elem || mech), rawTag: rawTags.join(" ") };
}

export interface ParsedRollFormula {
  raw: string;
  system: "d20" | "d100" | "2d6" | "pool";
  isAuto: boolean;
  dieSides: number;
  naturalRoll: number | null;
  isNat20: boolean;
  isNat1: boolean;
  advantageDelta: number;
  total: number | null;
  rollTotal: number | null;
  vsType: "NONE" | "AC" | "DC" | "CONTEST" | "SKILL" | "PBTA";
  targetVal: number | null;
  margin: number | null;
  outcome: "auto" | "fumble" | "crit" | "miss" | "hit";
}

export function parseRollFormula(formulaStr: unknown, resultStr?: unknown): ParsedRollFormula {
  const f = String(formulaStr ?? "").trim();
  const r = String(resultStr ?? "").trim();
  const combined = `${f} ${r}`;
  const isAuto =
    /免掷骰|自动生效|自动命中|必中|持续结算|部署生效|DOT|触发/.test(combined) &&
    !/\d*d\d+|成功/i.test(f);

  let system: ParsedRollFormula["system"] = "d20";
  let dieSides = 20;
  let naturalRoll: number | null = null;
  let isNat20 = false;
  let isNat1 = false;
  let total: number | null = null;
  let vsType: ParsedRollFormula["vsType"] = "NONE";
  let targetVal: number | null = null;
  let margin: number | null = null;

  const d100M = f.match(/d100\s*[（(]\s*(\d+)\s*[）)]/i);
  const d6PairM = f.match(/2d6\s*[（(]\s*(\d+)\s*[,，+]\s*(\d+)\s*[）)]/i);
  const poolM = f.match(/(\d+)\s*成功\s*(?:vs\s*(\d+))?/i);
  const dieM = f.match(/(\d*)d(\d+)\s*[（(]\s*(\d+)\s*[）)]/i);

  if (d100M) {
    system = "d100";
    dieSides = 100;
    naturalRoll = safeNullableInt(d100M[1]);
    total = naturalRoll;
    const leM = f.match(/(?:<=|≤|vs)\s*(\d+)/i);
    if (leM) {
      vsType = "SKILL";
      targetVal = safeNullableInt(leM[1]);
      if (targetVal !== null && naturalRoll !== null) margin = targetVal - naturalRoll;
    }
    isNat20 = (naturalRoll !== null && naturalRoll <= 5) || /大成功|极难|暴击/i.test(combined);
    isNat1 = (naturalRoll !== null && naturalRoll >= 96) || /大失败|失手/i.test(combined);
  } else if (d6PairM) {
    system = "2d6";
    dieSides = 6;
    naturalRoll = safeInt(d6PairM[1], 0) + safeInt(d6PairM[2], 0);
    const eqM = f.match(/=\s*(-?\d+)/);
    total = eqM ? safeInt(eqM[1], naturalRoll) : naturalRoll;
    vsType = "PBTA";
    targetVal = 7;
    margin = total - 7;
    isNat20 = total >= 10 || /完全成功|大成功|暴击/i.test(combined);
    isNat1 = total <= 6 || /失手|大失败/i.test(combined);
  } else if (poolM) {
    system = "pool";
    dieSides = 10;
    total = safeInt(poolM[1], 0);
    if (poolM[2]) {
      vsType = "CONTEST";
      targetVal = safeInt(poolM[2], 0);
      margin = total - targetVal;
    }
    isNat20 = (margin !== null && margin >= 3) || /大成功|暴击/i.test(combined);
    isNat1 = total === 0 && /大失败|失手/i.test(combined);
  } else {
    if (dieM) {
      dieSides = safeInt(dieM[2], 20);
      naturalRoll = safeNullableInt(dieM[3]);
    }
    isNat20 =
      (dieSides === 20 && naturalRoll === 20) || /自然\s*20|大成功|暴击|NAT\s*20/i.test(combined);
    isNat1 =
      (dieSides === 20 && naturalRoll === 1) ||
      /自然\s*1|大失败|失手|NAT\s*1|FUMBLE/i.test(combined);
    const eqM = f.match(/=\s*(-?\d+)/);
    total = eqM ? safeNullableInt(eqM[1]) : null;
    const vsAcM = f.match(/vs\s*(?:护甲(?:等级)?|AC)\s*[:：]?\s*(\d+)/i);
    const vsDcM = f.match(/vs\s*(?:异常\s*)?DC\s*[:：]?\s*(\d+)/i);
    const vsContestM = f.match(/vs\s*(?:对抗|敌方|目标)?\s*(\d+)/i);
    if (vsAcM) {
      vsType = "AC";
      targetVal = safeNullableInt(vsAcM[1]);
    } else if (vsDcM) {
      vsType = "DC";
      targetVal = safeNullableInt(vsDcM[1]);
    } else if (vsContestM) {
      vsType = "CONTEST";
      targetVal = safeNullableInt(vsContestM[1]);
    }
    if (total !== null && targetVal !== null) margin = total - targetVal;
  }

  let outcome: ParsedRollFormula["outcome"] = "hit";
  if (isAuto) outcome = "auto";
  else if (isNat1) outcome = "fumble";
  else if (isNat20) outcome = "crit";
  else if (/闪避|未命中|落空|失败|格挡|抵挡|弹开|招架|偏斜|免疫|MISS|DODGE|BLOCK/i.test(r))
    outcome = "miss";
  else if (/命中|成功|生效|击中|击破|击杀|部署|恢复|施加|触发|弹反|HIT/i.test(r)) outcome = "hit";
  else if (margin !== null) outcome = margin >= 0 ? "hit" : "miss";

  const advNumM = combined.match(/(?:\+\s*优(?:势)?\s*(\d+)|优(?:势)?\s*\+\s*(\d+))/);
  const disNumM = combined.match(/(?:-\s*劣(?:势)?\s*(\d+)|劣(?:势)?\s*-\s*(\d+))/);
  const advantageDelta = advNumM
    ? Math.max(1, safeInt(advNumM[1] || advNumM[2], 1))
    : disNumM
      ? -Math.max(1, safeInt(disNumM[1] || disNumM[2], 1))
      : /优势|双骰取高|\bADV\b/i.test(combined)
        ? 1
        : /劣势|双骰取低|\bDIS\b/i.test(combined)
          ? -1
          : 0;

  return {
    raw: f,
    system,
    isAuto,
    dieSides,
    naturalRoll,
    isNat20,
    isNat1,
    advantageDelta,
    total,
    rollTotal: total,
    vsType,
    targetVal,
    margin,
    outcome,
  };
}

export interface DamageBreakdown {
  total: number;
  isPlusSign: boolean;
  isSelfReflect: boolean;
  parts: Array<{ val: number; tag: string }>;
}

export function parseDamageBreakdown(dmgRaw: unknown): DamageBreakdown {
  const s = String(dmgRaw ?? "").trim();
  const isPlusSign = /^\s*\+/.test(s);
  const isSelfReflect = /敌自伤|反伤|自伤/.test(s);
  const matches = [...s.matchAll(/([+-])?\s*(\d+)\s*([一-龥A-Za-z]{0,4})/g)];
  if (!matches.length) return { total: 0, isPlusSign, isSelfReflect, parts: [] };
  let sum = 0;
  const parts: Array<{ val: number; tag: string }> = [];
  for (const m of matches) {
    const v = safeInt(m[2], 0);
    if (v > 0) {
      sum += v;
      parts.push({ val: v, tag: (m[3] || "").trim() });
    }
  }
  return { total: sum, isPlusSign, isSelfReflect, parts };
}

export interface BuffPoolSummary {
  shieldPoints: number;
  vehiclePoints: number;
  acBonus: number;
  dcBonus: number;
  debuffs: Array<{ name: string; dotPerTurn: number }>;
}

export function parseBuffPool(buffObj: unknown): BuffPoolSummary {
  const out: BuffPoolSummary = {
    shieldPoints: 0,
    vehiclePoints: 0,
    acBonus: 0,
    dcBonus: 0,
    debuffs: [],
  };
  if (!isRecord(buffObj)) return out;
  for (const [k, rawV] of Object.entries(buffObj)) {
    if (rawV === null || rawV === undefined || rawV === "") continue;
    const v = String(rawV).trim();
    const full = `${k} ${v}`;
    if (/[（(]\s*护盾\s*[）)]/.test(full)) {
      const m = v.match(/(\d+)/);
      if (m) out.shieldPoints += safeInt(m[1], 0);
    }
    if (/[（(]\s*载具\s*[）)]/.test(full)) {
      const m = v.match(/(\d+)/);
      if (m) out.vehiclePoints += safeInt(m[1], 0);
    }
    const acM = v.match(/AC\s*([+-]\s*\d+)/i);
    if (acM && acM[1]) out.acBonus += safeInt(acM[1].replace(/\s+/g, ""), 0);
    const dcM = v.match(/DC\s*([+-]\s*\d+)/i);
    if (dcM && dcM[1]) out.dcBonus += safeInt(dcM[1].replace(/\s+/g, ""), 0);
    if (/[（(]\s*负面\s*[）)]/.test(full)) {
      const dotM = v.match(/(-?\d+)\s*(?:HP|生命)\s*\/\s*(?:轮|回合)/i);
      out.debuffs.push({ name: k, dotPerTurn: dotM ? Math.abs(safeInt(dotM[1], 0)) : 0 });
    }
  }
  return out;
}

export interface UnitStatusTag {
  raw: string;
  kind: "dot" | "cc" | "buff" | "debuff" | "stance";
  dotDmg: number;
  element: string;
  toneKey: ToneKey;
}

export function parseUnitStatusString(statusText: unknown): {
  swarmState: "none" | "siege" | "collapsed";
  tags: UnitStatusTag[];
} {
  const raw = String(statusText ?? "").trim();
  if (!raw) return { swarmState: "none", tags: [] };
  let swarmState: "none" | "siege" | "collapsed" = "none";
  if (/围攻|列阵|齐射阵/.test(raw)) swarmState = "siege";
  else if (/崩溃|溃散|溃退/.test(raw)) swarmState = "collapsed";
  const parts = raw
    .split(/[·•,，、;；]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const tags: UnitStatusTag[] = parts.map((p) => {
    const dotM = p.match(/(-?\d+)\s*(?:HP|生命)?\s*\/\s*(?:轮|回合)/i);
    let kind: UnitStatusTag["kind"] = "stance";
    if (dotM || /灼烧|燃烧|流血|中毒|剧毒|酸蚀|腐蚀|侵蚀/.test(p)) kind = "dot";
    else if (/眩晕|麻痹|冻结|定身|束缚|倒地|濒死|昏迷|恐惧|混乱|缴械/.test(p)) kind = "cc";
    else if (/围攻|列阵|强化|狂暴|充能|隐身|蓄力|护盾|援护|铁壁|专注|增益/.test(p)) kind = "buff";
    else if (/崩溃|溃散|虚弱|破甲|易伤|减速|重伤/.test(p)) kind = "debuff";
    const element = /毒|酸/.test(p)
      ? "毒"
      : /冰|冻/.test(p)
        ? "冰"
        : /雷|电/.test(p)
          ? "雷"
          : /暗|诅咒|恐/.test(p)
            ? "暗"
            : /火|灼|燃/.test(p)
              ? "火"
              : "无";
    const toneKey: ToneKey =
      element === "毒"
        ? "GREEN"
        : element === "冰" || element === "雷"
          ? "CYAN"
          : element === "暗"
            ? "VIOLET"
            : "RED";
    return { raw: p, kind, dotDmg: dotM ? Math.abs(safeInt(dotM[1], 0)) : 0, element, toneKey };
  });
  return { swarmState, tags };
}

export type UnitArchetype =
  "slime" | "spirit" | "mech" | "boss" | "beast" | "armored" | "agile" | "human";

export function classifyArchetype(text: unknown, hasVehicle = false): UnitArchetype {
  const full = String(text ?? "");
  if (/史莱姆|软泥|黏液|胶质/.test(full)) return "slime";
  if (/幽灵|亡灵|怨灵|死灵|巫妖|幽影|恶魔/.test(full)) return "spirit";
  if (hasVehicle || /装甲车|载具|炮台|魔像|构造|蒸汽|发条|齿轮|机关/.test(full)) return "mech";
  if (/首领|BOSS|头目|统帅|巨龙|巨兽|霸主|魔王|领主/i.test(full)) return "boss";
  if (/狼|虎|熊|犬|狮|虫|蛛|蛇|野兽|猎犬|鹰|禽|兽|哥布林|兽人/.test(full)) return "beast";
  if (/重甲|板甲|铠甲|骑士|圣骑|铁壁|防爆|铁卫|重装|盾卫/.test(full)) return "armored";
  if (/法|术|牧|祭司|巫|学者|弓手|游侠|斥候|刺客/.test(full)) return "agile";
  return "human";
}

export function inferBiomeAndAtmo(
  loc?: string,
  locSummary?: string,
  time?: string,
  scene?: { indoor?: boolean; atmo?: string; propStyle?: string; weather?: string },
): { indoor: boolean; atmo: string; biome: string; weather: string; propStyle: string } {
  const sc = scene ?? {};
  const locProbe = `${loc || ""} ${locSummary || ""}`.trim();
  const indoor =
    typeof sc.indoor === "boolean"
      ? sc.indoor
      : /(?:Site|Area|Sector|Zone|Lab|Wing|Facility)[-\s]?\w+|地牢|密室|大厅|酒馆|矿洞|教堂|营帐|室内|洞窟|遗迹深处|宫殿|长廊|房间|仓库|地下|塔内|堡内|收容|实验室|机房/i.test(
          locProbe,
        );
  let atmo = sc.atmo || "";
  if (!atmo && time) {
    if (/夜|亥|子|丑|深夜|午夜|凌晨/i.test(time)) atmo = "night";
    else if (/黄昏|傍晚|暮|夕阳|酉/i.test(time)) atmo = "dusk";
    else if (/白昼|正午|清晨|上午|午后|巳|午/i.test(time)) atmo = "day";
  }
  const cleanProp =
    sc.propStyle === "ruin" ? "ruins" : sc.propStyle === "metro" ? "town" : sc.propStyle || "";
  let biome = cleanProp;
  if (!biome && locProbe) {
    if (/堡|城墙|王座|要塞|圣殿|教堂|宫殿|地牢|黑曜|塔/.test(locProbe)) biome = "castle";
    else if (/林|森|树|荒野|丛林|沼泽|哨卡|营地/.test(locProbe)) biome = "forest";
    else if (/山|雪|峰|峡谷|岩|崖|矿洞|洞窟|石阶|冰/.test(locProbe)) biome = "mountain";
    else if (
      /(?:Site|Area|Sector|Lab|Wing|Facility)|镇|街|巷|酒馆|市集|关卡|广场|码|桥|村|城|收容/i.test(
        locProbe,
      )
    )
      biome = "town";
    else if (/遗迹|废墟|祭坛|古墓|神庙|残垣|石碑/.test(locProbe)) biome = "ruins";
  }
  const weather = sc.weather === "glitch" ? "dust" : sc.weather || "";
  return {
    indoor,
    atmo: atmo || "auto",
    biome: biome || "auto",
    weather: weather || "auto",
    propStyle: cleanProp,
  };
}

export function parseTimebarText(text: unknown): {
  time: string;
  loc: string;
  weatherHint: string;
  raw: string;
} {
  const raw = String(text ?? "").trim();
  if (!raw) return { time: "", loc: "", weatherHint: "", raw: "" };
  const segs = raw
    .split(/[|｜]/)
    .map((s) => s.trim())
    .filter(Boolean);
  return { time: segs[0] || "", loc: segs[1] || "", weatherHint: segs[2] || "", raw };
}

const CAMP_SUFFIX_RE =
  /\s*[（(]\s*(?:友方|敌方|我方|中立|同伴|队友|主角方|敌军|敌人|怪物|首领|npc|ally|allies|foe|enemy|neutral|companion|player|boss)\s*[）)]\s*$/i;

export function stripCampSuffix(name: unknown): string {
  return String(name ?? "")
    .replace(CAMP_SUFFIX_RE, "")
    .trim();
}

export function normalizeWorldDomain(
  raw: unknown,
  target: "canonical" | "pack" | "character" = "canonical",
): string {
  const s = String(raw ?? "")
    .trim()
    .toLowerCase();
  let canonical = "arcane";
  if (s === "scifi" || s === "sci-fi" || s === "cyber") canonical = "scifi";
  else if (s === "realistic" || s === "grounded" || s === "low_magic") canonical = "grounded";
  else if (s === "mythic" || s === "legendary") canonical = "mythic";
  else if (s === "fantasy" || s === "arcane" || s === "magic") canonical = "arcane";
  if (target === "pack")
    return canonical === "grounded" || canonical === "scifi" ? "realistic" : "fantasy";
  if (target === "character")
    return canonical === "grounded" || canonical === "scifi" ? "grounded" : "arcane";
  return canonical;
}

export interface NormalizedCharacterProfile {
  target: string;
  coreName: string;
  camp: string;
  role: string;
  panel: string;
  keywords: string[];
  details: Array<{ k: string; v: string }>;
  isEnemy: boolean;
  variant: "boss" | "shadow" | "cyber" | "occult" | "noir" | "heroic";
}

export function normalizeCharacterProfile(
  parsed: unknown,
  scene?: { meta?: { name?: string; camp?: string; role?: string; isEnemy?: boolean } },
): NormalizedCharacterProfile {
  const p = isRecord(parsed) ? parsed : {};
  const meta = scene?.meta ?? {};
  const target = String(p.target || meta.name || "未知角色").trim();
  const baseCore = String(p.coreName || target.split(/[·•(（]/)[0] || target);
  const coreName = stripCampSuffix(baseCore) || target;
  const camp = String(p.camp || meta.camp || "").trim();
  const role = String(p.role || meta.role || "").trim();
  const panel = String(p.panel || "").trim();
  const keywords = Array.isArray(p.keywords)
    ? p.keywords.map((x) => String(x ?? "").trim()).filter(Boolean)
    : [];
  const details: Array<{ k: string; v: string }> = [];
  if (Array.isArray(p.details)) {
    for (const d of p.details) {
      if (isRecord(d)) {
        const k = String(d.k ?? "").trim();
        const v = String(d.v ?? "").trim();
        if (k) details.push({ k, v });
      }
    }
  }
  const isEnemy = Boolean(meta.isEnemy || /敌|反派|首领|魔王|仇敌|威胁/.test(`${camp} ${role}`));
  const probe = `${target} ${camp} ${role} ${panel} ${keywords.join(" ")} ${details.map((d) => d.v).join(" ")}`;
  let variant: NormalizedCharacterProfile["variant"] = "heroic";
  if (/首领|BOSS|魔王|领主|霸主|统帅/i.test(probe)) variant = "boss";
  else if (/暗影|刺客|盗贼|黑市|谍报|潜行|幽影/.test(probe)) variant = "shadow";
  else if (/赛博|义体|机甲|收容|Site-|科技|黑客/i.test(probe)) variant = "cyber";
  else if (/诡秘|邪神|巫妖|亡灵|诅咒|秘教|深渊|占卜/.test(probe)) variant = "occult";
  else if (/侦探|警长|佣兵|酒馆|荒野|灰衣|冷峻/.test(probe)) variant = "noir";
  return { target, coreName, camp, role, panel, keywords, details, isEnemy, variant };
}

const REDOS_RISK_RE = /\([^)]*[+*][^)]*\)[+*?{]|[+*]{2,}|(?:\.\*){3,}|\{\s*\d{3,}/;

export function compileSafeRegex(pattern: unknown): RegExp {
  const raw = String(pattern ?? "")
    .trim()
    .slice(0, 160);
  if (!raw) return /(?!)/;
  if (!REDOS_RISK_RE.test(raw)) {
    try {
      return new RegExp(raw, "i");
    } catch {
      // Fallback to literal alternation below
    }
  }
  const branches = raw
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 24)
    .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (!branches.length) return /(?!)/;
  return new RegExp(branches.join("|"), "i");
}
