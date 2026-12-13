/**
 * Masic v8.1.0 hard tail-tags, shield/vehicle point parsers, fuzzy key resolution,
 * and container safety guards (zero-DOM pure TypeScript).
 */

export const FORBIDDEN_OBJECT_KEYS: ReadonlySet<string> = new Set([
  "__proto__",
  "prototype",
  "constructor"
]);

export const EMPTY_MARKER_SET: ReadonlySet<string> = new Set([
  "",
  "无",
  "none",
  "null",
  "已解除",
  "已清除",
  "已失效",
  "已过期",
  "已耗尽"
]);

export const TIME_PLACEHOLDER_SET: ReadonlySet<string> = new Set([
  "",
  "纪年与时间",
  "地点",
  "当前地点",
  "环境氛围",
  "无",
  "未知",
  "待定"
]);

// 5 hard tail-tags for buffs + 1 baseline key tag
export const RE_TAG_SHIELD = /[（(]\s*护盾\s*[）)]/;
export const RE_TAG_VEHICLE = /[（(]\s*载具\s*[）)]/;
export const RE_TAG_WAR = /[（(]\s*战时\s*[）)]/;
export const RE_TAG_DEBUFF = /[（(]\s*负面\s*[）)]/;
export const RE_TAG_PERM = /[（(]\s*永久\s*[）)]/;
export const RE_TAG_BASELINE = /[（(]\s*底线\s*[）)]/;

export const RE_DEPLETED_BUFF =
  /(?:^|[^\d])(?:剩余\s*0\s*(?:点|层|回合)|0\s*(?:点护盾|层)|已破碎|已破损|已到期)/;

const RE_SHIELD_VAL_NAMED =
  /((?:剩余|护盾值?|吸收|点数|耐久度?)\s*[:：]?\s*)(\d+)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次))/;
const RE_SHIELD_VAL_LEAD =
  /^(\s*)(\d+)(?![\d.]|\s*(?:回合|轮|分钟|小时|天|秒|%|倍|次))/;
const RE_SHIELD_VAL_UNIT =
  /()(\d+)(?=\s*(?:点|HP|耐久)(?![\d.]|\s*(?:%|倍|回合|轮|分钟|小时|天|秒|次)))/i;

export interface ParsedShieldPoints {
  readonly value: number;
  readonly kind: "named" | "lead" | "unit";
}

export function isForbiddenKey(key: string): boolean {
  return FORBIDDEN_OBJECT_KEYS.has(key);
}

export function isPermBuff(value: string): boolean {
  return RE_TAG_PERM.test(value);
}

export function isOuterShieldBuff(value: string): boolean {
  return RE_TAG_SHIELD.test(value);
}

export function isVehicleBuff(value: string): boolean {
  return RE_TAG_VEHICLE.test(value);
}

export function isWarClearBuff(value: string): boolean {
  return !isPermBuff(value) && (RE_TAG_SHIELD.test(value) || RE_TAG_WAR.test(value));
}

export function isLongRestClearBuff(value: string): boolean {
  return !isPermBuff(value) && (RE_TAG_DEBUFF.test(value) || RE_TAG_WAR.test(value));
}

export function isDebuffAlert(value: string): boolean {
  return RE_TAG_DEBUFF.test(value);
}

export function isBaselineKey(key: string): boolean {
  return RE_TAG_BASELINE.test(key);
}

export function stripBaselineSuffix(key: string): string {
  const stripped = key.replace(RE_TAG_BASELINE, "").trim();
  return stripped.length > 0 ? stripped : key.trim();
}

export function sanitizeLocation(raw: string): string {
  return raw.replace(/\s*[（(][^）)]*[）)]\s*$/g, "").trim();
}

export function parseShieldPoints(raw: string): ParsedShieldPoints | null {
  const mNamed = raw.match(RE_SHIELD_VAL_NAMED);
  if (mNamed && mNamed[2] !== undefined) {
    return { value: Number(mNamed[2]), kind: "named" };
  }
  const mLead = raw.match(RE_SHIELD_VAL_LEAD);
  if (mLead && mLead[2] !== undefined) {
    return { value: Number(mLead[2]), kind: "lead" };
  }
  const mUnit = raw.match(RE_SHIELD_VAL_UNIT);
  if (mUnit && mUnit[2] !== undefined) {
    return { value: Number(mUnit[2]), kind: "unit" };
  }
  return null;
}

export function replaceShieldPoints(
  raw: string,
  parsed: ParsedShieldPoints,
  nextVal: number
): string {
  const safeVal = Math.max(0, Math.floor(nextVal));
  const re =
    parsed.kind === "named"
      ? RE_SHIELD_VAL_NAMED
      : parsed.kind === "lead"
        ? RE_SHIELD_VAL_LEAD
        : RE_SHIELD_VAL_UNIT;
  return raw.replace(re, (_m, p1: string) => `${p1}${String(safeVal)}`);
}

export interface KeyMeta {
  readonly raw: string;
  readonly quality: string;
  readonly core: string;
  readonly note: string;
}

export function parseKeyMeta(key: string): KeyMeta {
  const raw = key.trim();
  const qualMatch = raw.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/);
  const quality = qualMatch ? (qualMatch[1] ?? qualMatch[2] ?? "").trim() : "";
  const withoutQual = qualMatch ? raw.slice(qualMatch[0].length) : raw;
  const suffixMatch = withoutQual.match(
    /(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/
  );
  const coreRaw = suffixMatch
    ? withoutQual.slice(0, suffixMatch.index).trim()
    : withoutQual.trim();
  const core = coreRaw || withoutQual.trim();
  const note =
    coreRaw && suffixMatch
      ? suffixMatch[0].replace(/[（(【\[\]】）)\s]+/g, "").toLowerCase()
      : "";
  return { raw, quality, core, note };
}

export function resolveFuzzyKey(
  record: Readonly<Record<string, unknown>>,
  targetKey: string,
  strictNote = false
): string | null {
  if (!targetKey) {
    return null;
  }
  if (Object.prototype.hasOwnProperty.call(record, targetKey)) {
    return targetKey;
  }
  const req = parseKeyMeta(targetKey);
  if (!req.core) {
    return null;
  }
  const matches: string[] = [];
  for (const key of Object.keys(record)) {
    const cand = parseKeyMeta(key);
    if (cand.core !== req.core) {
      continue;
    }
    if (req.quality && cand.quality && req.quality !== cand.quality) {
      continue;
    }
    if (strictNote && req.note && cand.note && req.note !== cand.note) {
      continue;
    }
    matches.push(key);
  }
  return matches.length === 1 ? (matches[0] ?? null) : null;
}

export function isBuffDepletedOrEmpty(value: string): boolean {
  const trimmed = value.trim();
  if (EMPTY_MARKER_SET.has(trimmed.toLowerCase())) {
    return true;
  }
  if (RE_DEPLETED_BUFF.test(trimmed)) {
    return true;
  }
  if (isOuterShieldBuff(trimmed) || isVehicleBuff(trimmed)) {
    const parsed = parseShieldPoints(trimmed);
    if (!parsed || !Number.isFinite(parsed.value) || parsed.value <= 0) {
      return true;
    }
  }
  return false;
}
