export type RollOutcome = "crit" | "hit" | "miss" | "fumble";
export type TimeAtmosphere = "day" | "dusk" | "night";
export type FightCardMode = "combat" | "check" | "settlement";

export interface FightActionEntry {
  readonly side: "ally" | "foe";
  readonly isCompanion: boolean;
  readonly move: string;
  readonly roll: string;
  readonly result: string;
  readonly dmg: string;
  readonly outcome: RollOutcome;
}

export interface FightStatusEntry {
  readonly side: "ally" | "foe";
  readonly name: string;
  readonly actorName: string;
  readonly hp: number | null;
  readonly maxHp: number | null;
  readonly tag: string;
}

export interface FightCheckEntry {
  readonly topic: string;
  readonly formula: string;
  readonly result: string;
  readonly effect: string;
  readonly outcome: RollOutcome;
}

export interface ParsedFightData {
  readonly mode: FightCardMode;
  readonly isCheck: boolean;
  readonly isSettlement: boolean;
  readonly round: string;
  readonly init: string;
  readonly topic: string;
  readonly actions: readonly FightActionEntry[];
  readonly statuses: readonly FightStatusEntry[];
  readonly checks: readonly FightCheckEntry[];
  readonly changes: readonly string[];
  readonly rules: readonly string[];
  readonly baseline: string;
  readonly settlement: string;
  readonly formula: string;
  readonly result: string;
  readonly effect: string;
  readonly rawLines: readonly string[];
}

export interface CharacterDetailEntry {
  readonly key: string;
  readonly value: string;
}

export interface ParsedCharacterData {
  readonly target: string;
  readonly coreName: string;
  readonly camp: string;
  readonly isEnemy: boolean;
  readonly role: string;
  readonly panel: string;
  readonly keywords: readonly string[];
  readonly details: readonly CharacterDetailEntry[];
}

export interface ParsedTimeData {
  readonly raw: string;
  readonly time: string;
  readonly location: string;
  readonly extras: readonly string[];
  readonly atmosphere: TimeAtmosphere;
}

export interface ParsedDirectorNotesData {
  readonly raw: string;
  readonly lines: readonly string[];
  readonly summary: string;
}

export type StructuredMessageSegment =
  | { readonly kind: "markdown"; readonly text: string }
  | {
      readonly kind: "fight";
      readonly raw: string;
      readonly parsed: ParsedFightData;
      readonly unclosed: boolean;
    }
  | {
      readonly kind: "character";
      readonly raw: string;
      readonly parsed: ParsedCharacterData;
      readonly unclosed: boolean;
    }
  | {
      readonly kind: "time";
      readonly raw: string;
      readonly parsed: ParsedTimeData;
      readonly unclosed: boolean;
    }
  | {
      readonly kind: "director_notes";
      readonly raw: string;
      readonly parsed: ParsedDirectorNotesData;
      readonly unclosed: boolean;
    }
  | {
      readonly kind: "custom";
      readonly tagName: string;
      readonly raw: string;
      readonly unclosed: boolean;
    };

const RE_ACTION_LINE =
  /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]/;
const RE_STATUS_LINE = /^(?:我方状态|己方状态|友方状态|队友状态|主角状态|敌方状态)[:：]/;

// R-5: Shield/vehicle/MP/SP/AC/DC auxiliary bars never split into phantom combat units
const RE_RESOURCE_SEG =
  /^(?:(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力)|MP|SP|AC|DC)(?:[:：\s\d/（([]|$)/i;
const RE_INLINE_RESOURCE =
  /(?:剩余|当前)?(?:能量护盾|护盾|载具|屏障|精力或法力|精力|法力|理智|耐力|MP|SP|AC|DC)\s*[:：]?\s*-?\d+(?:\s*\/\s*\d+)?/gi;

export function stripMdKeyPrefix(input: string): string {
  return input
    .replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "")
    .replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3")
    .replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3")
    .replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2")
    .trim();
}

export function stripWrapBold(input: string): string {
  return input
    .trim()
    .replace(/^(\*\*|__|`)([\s\S]+?)\1$/, "$2")
    .trim();
}

export function stripBrackets(input: string): string {
  return input.replace(/\s*[[【（(][^\]】）)]*[\]】）)]\s*/g, "").trim();
}

/**
 * Splits a line by `|` or `｜` while ignoring separators nested inside (), （）, [], 【】.
 */
export function parsePipeSegments(line: string): readonly string[] {
  const out: string[] = [];
  let buf = "";
  let depth = 0;

  for (let i = 0; i < line.length; i++) {
    const ch = line.charAt(i);
    if (ch === "(" || ch === "（" || ch === "[" || ch === "【") {
      depth++;
      buf += ch;
    } else if (ch === ")" || ch === "）" || ch === "]" || ch === "】") {
      depth = Math.max(0, depth - 1);
      buf += ch;
    } else if ((ch === "|" || ch === "｜") && depth === 0) {
      const seg = stripMdKeyPrefix(buf.trim());
      if (seg) out.push(seg);
      buf = "";
    } else {
      buf += ch;
    }
  }
  const tail = stripMdKeyPrefix(buf.trim());
  if (tail) out.push(tail);
  return out;
}

export interface ClassifyRollOutcomeOptions {
  readonly customClassifier?: (text: string, rollStr: string) => RollOutcome | null | undefined;
}

export function classifyRollOutcome(
  text: string,
  rollStr = "",
  options?: ClassifyRollOutcomeOptions,
): RollOutcome {
  if (options?.customClassifier) {
    const custom = options.customClassifier(text, rollStr);
    if (custom) return custom;
  }
  const combined = `${text} ${rollStr}`;
  if (/大成功|暴击|CRITICAL|CRIT\b/i.test(combined)) return "crit";
  if (/大失败|CRITICAL\s*FAIL|FUMBLE/i.test(combined)) return "fumble";
  if (/失败|未通过|闪避|未命中|未破防|格挡|MISS|FAIL/i.test(combined)) return "miss";
  return "hit";
}

export function detectAtmosphereFromTime(timeStr: string): TimeAtmosphere {
  const t = timeStr.trim();
  if (!t) return "day";
  const hm = t.match(/(\d{1,2})\s*[:：]\s*\d{2}/);
  const hour = hm ? Number(hm[1]) : -1;
  if (/夜|凌晨|午夜|深夜|子时|亥时|丑时/.test(t) || hour >= 20 || (hour >= 0 && hour < 5)) {
    return "night";
  }
  if (/黄昏|傍晚|夕阳|日落|暮|酉时/.test(t) || (hour >= 17 && hour < 20)) {
    return "dusk";
  }
  return "day";
}

interface MutableCheckEntry {
  topic: string;
  formula: string;
  result: string;
  effect: string;
}

/**
 * Parses `<fight>` content into one of three states: combat, check, or settlement.
 * Preserves structured fight/check/settlement parsing semantics & R-5 resource grouping.
 */
export function parseFightTag(raw: string, options?: ClassifyRollOutcomeOptions): ParsedFightData {
  const lines = raw
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((s) => stripMdKeyPrefix(s.trim()))
    .filter(Boolean);

  let isCheck = false;
  let isSettlement = false;
  let round = "";
  let init = "";
  let topic = "";
  let baseline = "";
  let settlement = "";
  let formula = "";
  let result = "";
  let effect = "";

  const actions: FightActionEntry[] = [];
  const statuses: FightStatusEntry[] = [];
  const rawChecks: MutableCheckEntry[] = [];
  const changes: string[] = [];
  const rules: string[] = [];

  const getCurrentCheck = (): MutableCheckEntry | null =>
    rawChecks.length > 0 ? (rawChecks[rawChecks.length - 1] ?? null) : null;
  const ensureCheck = (startNew = false): MutableCheckEntry => {
    const existing = getCurrentCheck();
    if (!existing || startNew) {
      const next: MutableCheckEntry = { topic: "", formula: "", result: "", effect: "" };
      rawChecks.push(next);
      return next;
    }
    return existing;
  };

  for (const line of lines) {
    if (/^类型[:：]/.test(line)) {
      let lineIsCheck = false;
      let lineIsSettlement = false;
      let lineTopic = "";
      for (const sg of parsePipeSegments(line)) {
        let m: RegExpMatchArray | null;
        if ((m = sg.match(/^类型[:：]\s*(.+)$/))) {
          const tVal = stripWrapBold(m[1] ?? "");
          if (/结算/.test(tVal)) {
            isSettlement = true;
            lineIsSettlement = true;
          } else if (/检定|探索|事件|非战/.test(tVal)) {
            isCheck = true;
            lineIsCheck = true;
          }
        } else if ((m = sg.match(/^回合[:：]\s*(.+)$/))) {
          round = stripWrapBold(m[1] ?? "");
        } else if ((m = sg.match(/^先攻[:：]\s*(.+)$/))) {
          init = stripWrapBold(m[1] ?? "");
        } else if ((m = sg.match(/^项目[:：]\s*(.+)$/))) {
          lineTopic = stripWrapBold(m[1] ?? "");
          if (!topic) topic = lineTopic;
        }
      }
      if (lineIsCheck || (lineTopic && !lineIsSettlement && !isSettlement)) {
        const prevCk = getCurrentCheck();
        const ck = ensureCheck(
          Boolean(prevCk && (prevCk.formula || prevCk.result || prevCk.effect || prevCk.topic)),
        );
        if (lineTopic) ck.topic = lineTopic;
      }
    } else if (/^项目[:：]/.test(line)) {
      const t = stripWrapBold(line.replace(/^项目[:：]\s*/, ""));
      if (!topic) topic = t;
      if (!isSettlement) {
        isCheck = true;
        const prevCk = getCurrentCheck();
        const ck = ensureCheck(
          Boolean(prevCk && (prevCk.formula || prevCk.result || prevCk.effect || prevCk.topic)),
        );
        ck.topic = t;
      }
    } else if (/^变动[:：]/.test(line)) {
      const val = stripWrapBold(line.replace(/^变动[:：]\s*/, ""));
      if (val) changes.push(val);
      if (!isCheck && actions.length === 0 && !round) isSettlement = true;
    } else if (/^规则[:：]/.test(line)) {
      const val = stripWrapBold(line.replace(/^规则[:：]\s*/, ""));
      if (val) rules.push(val);
    } else if (/^基线[:：]/.test(line)) {
      const val = stripWrapBold(line.replace(/^基线[:：]\s*/, ""));
      if (val) baseline = baseline ? `${baseline}；${val}` : val;
    } else if (/^结算[:：]/.test(line)) {
      const val = stripWrapBold(line.replace(/^结算[:：]\s*/, ""));
      if (val) settlement = settlement ? `${settlement} | ${val}` : val;
    } else if (RE_ACTION_LINE.test(line)) {
      const isFoe = /^敌方/.test(line);
      const isAllyCompanion = /^(?:友方|队友)/.test(line);
      let move = "";
      let roll = "";
      let actResult = "";
      let dmg = "";
      for (const sg of parsePipeSegments(line)) {
        let m: RegExpMatchArray | null;
        if (
          (m = sg.match(
            /^(?:我方动作|我方行动|己方动作|己方行动|友方动作|友方行动|队友动作|队友行动|主角动作|主角行动|敌方反击|敌方动作|敌方行动)[:：]\s*(.+)$/,
          ))
        ) {
          move = stripWrapBold(m[1] ?? "");
        } else if ((m = sg.match(/^检定[:：]\s*(.+)$/))) {
          roll = stripWrapBold(m[1] ?? "");
        } else if ((m = sg.match(/^结果[:：]\s*(.+)$/))) {
          actResult = stripWrapBold(m[1] ?? "");
        } else if ((m = sg.match(/^伤害[:：]\s*(.+)$/))) {
          dmg = stripWrapBold(m[1] ?? "");
        }
      }
      if (move || roll || actResult || dmg) {
        actions.push({
          side: isFoe ? "foe" : "ally",
          isCompanion: isAllyCompanion,
          move,
          roll,
          result: actResult,
          dmg,
          outcome: classifyRollOutcome(actResult, roll, options),
        });
      }
    } else if (RE_STATUS_LINE.test(line)) {
      const side: "ally" | "foe" = /^敌方/.test(line) ? "foe" : "ally";
      const body = line.replace(RE_STATUS_LINE, "").trim();
      const segs = parsePipeSegments(body);

      const isUnitSeg = (s: string): boolean => {
        const c = s.replace(/\*\*|__|`/g, "").trim();
        if (!c || RE_RESOURCE_SEG.test(c)) return false;
        return /HP[:：]?\s*-?\d+\s*\/\s*\d+/i.test(c) || /[^\s|｜[\]]+\s*\[[^\]]+\]/.test(c);
      };

      const grouped: string[] = [];
      for (const sg of segs) {
        if (grouped.length > 0 && !isUnitSeg(sg)) {
          grouped[grouped.length - 1] = `${grouped[grouped.length - 1]} | ${sg}`;
        } else {
          grouped.push(sg);
        }
      }

      const chunks = grouped.length > 1 && grouped.every(isUnitSeg) ? grouped : [body];
      for (const chunk of chunks) {
        const cleanChunk = chunk.replace(/\*\*|__|`/g, "").trim();
        const hpM = cleanChunk.match(/HP[:：]?\s*(-?\d+)\s*\/\s*(\d+)/i);
        const tagM = cleanChunk.match(/\[([^\]]+)\]/);
        const nameParts = cleanChunk
          .replace(/HP[:：]?\s*-?\d+\s*\/\s*\d+/i, "")
          .replace(/\[[^\]]+\]/g, "")
          .split(/[|｜]+/)
          .map((s) => s.replace(/\s+/g, " ").trim())
          .filter(Boolean);
        const name = nameParts.join(" · ") || (side === "foe" ? "敌方" : "主角");
        const rawActorName =
          nameParts.find((pt) => !RE_RESOURCE_SEG.test(pt)) ?? nameParts[0] ?? "";
        const actorName =
          rawActorName.replace(RE_INLINE_RESOURCE, "").replace(/\s+/g, " ").trim() ||
          (side === "foe" ? "敌方" : "主角");
        statuses.push({
          side,
          name,
          actorName,
          hp: hpM ? Number(hpM[1]) : null,
          maxHp: hpM ? Number(hpM[2]) : null,
          tag: tagM?.[1] ? tagM[1].trim() : "",
        });
      }
    } else if (/^公式[:：]/.test(line)) {
      isCheck = true;
      const prevCk = getCurrentCheck();
      const ck = ensureCheck(Boolean(prevCk && (prevCk.formula || prevCk.result)));
      for (const sg of parsePipeSegments(line)) {
        let m: RegExpMatchArray | null;
        if ((m = sg.match(/^公式[:：]\s*(.+)$/))) {
          ck.formula = stripWrapBold(m[1] ?? "");
          formula = ck.formula;
        } else if ((m = sg.match(/^结果[:：]\s*(.+)$/))) {
          ck.result = stripWrapBold(m[1] ?? "");
          result = ck.result;
        } else if ((m = sg.match(/^项目[:：]\s*(.+)$/))) {
          ck.topic = stripWrapBold(m[1] ?? "");
          if (!topic) topic = ck.topic;
        }
      }
    } else if (/^效果[:：]/.test(line)) {
      const eff = stripWrapBold(line.replace(/^效果[:：]\s*/, ""));
      effect = eff;
      if (isCheck || getCurrentCheck()) {
        const ck = ensureCheck(false);
        ck.effect = ck.effect ? `${ck.effect}；${eff}` : eff;
      }
    }
  }

  const checks: FightCheckEntry[] = rawChecks
    .filter((c) => c.formula || c.result || c.effect)
    .map((c) => ({
      topic: c.topic,
      formula: c.formula,
      result: c.result,
      effect: c.effect,
      outcome: classifyRollOutcome(c.result, c.formula, options),
    }));

  const mode: FightCardMode =
    isSettlement && !isCheck && actions.length === 0
      ? "settlement"
      : isCheck && actions.length === 0
        ? "check"
        : "combat";

  return {
    mode,
    isCheck,
    isSettlement,
    round,
    init,
    topic,
    actions,
    statuses,
    checks,
    changes,
    rules,
    baseline,
    settlement,
    formula,
    result,
    effect,
    rawLines: lines,
  };
}

/**
 * Parses `<character>` content into structured profile fields.
 */
export function parseCharacterTag(raw: string): ParsedCharacterData {
  const lines = raw
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((s) => stripMdKeyPrefix(s.trim()))
    .filter(Boolean);

  let target = "未知角色";
  let coreName = "未知角色";
  let camp = "中立";
  let role = "";
  let panel = "";
  let keywords: string[] = [];
  const details: CharacterDetailEntry[] = [];

  for (const line of lines) {
    let m: RegExpMatchArray | null;
    if ((m = line.match(/^目标[:：]\s*(.+)$/))) {
      target = (m[1] ?? "").replace(/\*\*|__|`/g, "").trim() || "未知角色";
      const brackets = [...target.matchAll(/[[【（(]([^\]】）)]+)[\]】）)]/g)]
        .map((x) => (x[1] ?? "").trim())
        .filter(Boolean);
      const stripped = stripBrackets(target);
      if (stripped) {
        coreName = stripped;
      } else {
        const nonCamp = brackets.filter((t) => !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(t));
        coreName = nonCamp[0] ?? (target.replace(/[[【（(\]】）)]/g, "").trim() || target);
      }
      const campTag =
        brackets.find((t) => /友方|敌方|敌对|中立|首领|反派|BOSS/i.test(t)) ??
        (brackets.length > 0 ? (brackets[brackets.length - 1] ?? "") : "");
      if (campTag) camp = campTag;
    } else if ((m = line.match(/^职业[:：]\s*(.+)$/))) {
      role = stripWrapBold(m[1] ?? "");
    } else if ((m = line.match(/^面板[:：]\s*(.+)$/))) {
      panel = stripWrapBold(m[1] ?? "");
    } else if ((m = line.match(/^触发词[:：]\s*(.+)$/))) {
      keywords = (m[1] ?? "")
        .replace(/\*\*|__|`/g, "")
        .split(/[,，、/|;；]+/)
        .map((s) => s.trim())
        .filter(Boolean);
    } else if ((m = line.match(/^([^:：]{2,8})[:：]\s*(.+)$/))) {
      details.push({
        key: (m[1] ?? "").trim(),
        value: stripWrapBold(m[2] ?? ""),
      });
    } else {
      details.push({ key: "档案", value: line });
    }
  }

  return {
    target,
    coreName,
    camp,
    isEnemy: /敌方|敌对|首领|反派|BOSS/i.test(camp),
    role,
    panel,
    keywords,
    details,
  };
}

/**
 * Parses `<time>` single-line slate into time, location, extra segments, and atmosphere.
 */
export function parseTimeTag(raw: string): ParsedTimeData {
  const cleaned = raw
    .replace(/\r?\n/g, " ")
    .replace(/^\s*⏱\s*/, "")
    .trim();
  const segs = parsePipeSegments(cleaned);
  const time = segs[0] ?? cleaned;
  const location = segs[1] ?? "";
  const extras = segs.slice(2);
  return {
    raw: cleaned,
    time,
    location,
    extras,
    atmosphere: detectAtmosphereFromTime(time || cleaned),
  };
}

/**
 * Parses `<director_notes>` into collapsible lines + 1-line summary.
 */
export function parseDirectorNotesTag(raw: string): ParsedDirectorNotesData {
  const lines = raw
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const first = lines[0] ?? "";
  const summary = first.length > 42 ? `${first.slice(0, 42)}…` : first;
  return {
    raw: raw.trim(),
    lines,
    summary,
  };
}

interface CodeFenceRange {
  readonly start: number;
  readonly end: number;
}

function findFencedCodeRanges(source: string): readonly CodeFenceRange[] {
  const ranges: CodeFenceRange[] = [];
  const re = /(?:^|\n)```[^\n]*\n[\s\S]*?(?:\n```(?=\s*(?:\n|$))|$)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(source)) !== null) {
    ranges.push({ start: m.index, end: m.index + m[0].length });
  }
  return ranges;
}

function isInsideRanges(pos: number, ranges: readonly CodeFenceRange[]): boolean {
  for (const r of ranges) {
    if (pos >= r.start && pos < r.end) return true;
  }
  return false;
}

const BUILTIN_TAG_NAMES = new Set<string>(["fight", "character", "time", "director_notes"]);
const SAFE_CUSTOM_TAG_RE = /^[a-z][a-z0-9_-]{0,31}$/i;

export function normalizeCustomTagNames(extraTagNames?: readonly string[]): readonly string[] {
  if (!extraTagNames || extraTagNames.length === 0) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of extraTagNames) {
    const trimmed = raw.trim().toLowerCase();
    if (!trimmed || BUILTIN_TAG_NAMES.has(trimmed) || !SAFE_CUSTOM_TAG_RE.test(trimmed)) {
      continue;
    }
    if (!seen.has(trimmed)) {
      seen.add(trimmed);
      out.push(trimmed);
    }
  }
  return out;
}

function findUnclosedTagEnd(source: string, bodyStart: number, tagName: string): number {
  const rest = source.slice(bodyStart);
  if (tagName === "time") {
    const nl = rest.search(/\r?\n/);
    return nl === -1 ? source.length : bodyStart + nl;
  }
  // Stop at double newline or next XML-like tag on a new line (anti-body-swallow)
  const boundary = rest.search(/\r?\n\s*\r?\n|\r?\n<\/?[a-zA-Z][\w-]*\b/);
  return boundary === -1 ? source.length : bodyStart + boundary;
}

const RE_OPEN_STRUCTURED_TAG = /<(fight|character|time|director_notes)(?:\s[^>]*)?>/gi;

/**
 * Splits a message string into ordered markdown and structured tag segments.
 * - Ignores tags inside fenced ``` code blocks.
 * - Safely handles unclosed tags without swallowing subsequent story paragraphs.
 */
export interface SegmentStructuredMessageOptions {
  readonly includeBuiltins?: boolean;
}

function normalizeAllSafeTagNames(extraTagNames?: readonly string[]): readonly string[] {
  if (!extraTagNames || extraTagNames.length === 0) return [];
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of extraTagNames) {
    const trimmed = raw.trim().toLowerCase();
    if (!trimmed || !SAFE_CUSTOM_TAG_RE.test(trimmed)) continue;
    if (!seen.has(trimmed)) {
      seen.add(trimmed);
      out.push(trimmed);
    }
  }
  return out;
}

export function segmentStructuredMessage(
  source: string,
  extraTagNames?: readonly string[],
  options?: SegmentStructuredMessageOptions,
): readonly StructuredMessageSegment[] {
  const normalized = source.replace(/\r\n?/g, "\n");
  if (!normalized) return [];

  const includeBuiltins = options?.includeBuiltins !== false;
  const customTags = includeBuiltins
    ? normalizeCustomTagNames(extraTagNames)
    : normalizeAllSafeTagNames(extraTagNames);
  const customTagSet = new Set<string>(customTags);

  if (!includeBuiltins && customTags.length === 0) {
    return normalized.trim().length > 0 ? [{ kind: "markdown", text: normalized }] : [];
  }

  const openRe = !includeBuiltins
    ? new RegExp(`<((?:${customTags.join("|")}))(?:\\s[^>]*)?>`, "gi")
    : customTags.length > 0
      ? new RegExp(
          `<((?:fight|character|time|director_notes|${customTags.join("|")}))(?:\\s[^>]*)?>`,
          "gi",
        )
      : RE_OPEN_STRUCTURED_TAG;

  const fenceRanges = findFencedCodeRanges(normalized);
  const segments: StructuredMessageSegment[] = [];
  let cursor = 0;

  openRe.lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = openRe.exec(normalized)) !== null) {
    const openStart = match.index;
    if (openStart < cursor || isInsideRanges(openStart, fenceRanges)) {
      continue;
    }

    const rawTag = (match[1] ?? "").toLowerCase();
    const isBuiltin = includeBuiltins && BUILTIN_TAG_NAMES.has(rawTag);
    const isCustom = !isBuiltin && customTagSet.has(rawTag);
    if (!isBuiltin && !isCustom) {
      continue;
    }
    const tagName = rawTag;
    const bodyStart = openStart + match[0].length;

    const closeRe = new RegExp(`</${tagName}\\s*>`, "gi");
    const nextOpenRe = new RegExp(`<${tagName}(?:\\s[^>]*)?>`, "gi");
    closeRe.lastIndex = bodyStart;
    nextOpenRe.lastIndex = bodyStart;

    const closeMatch = closeRe.exec(normalized);
    const nextOpenMatch = nextOpenRe.exec(normalized);

    let bodyText: string;
    let nextCursor: number;
    let unclosed = false;

    if (closeMatch && (!nextOpenMatch || closeMatch.index < nextOpenMatch.index)) {
      bodyText = normalized.slice(bodyStart, closeMatch.index).trim();
      nextCursor = closeMatch.index + closeMatch[0].length;
    } else {
      const endPos = findUnclosedTagEnd(normalized, bodyStart, tagName);
      bodyText = normalized.slice(bodyStart, endPos).trim();
      nextCursor = endPos;
      unclosed = true;
    }

    const beforeText = normalized.slice(cursor, openStart);
    if (beforeText.trim().length > 0) {
      segments.push({ kind: "markdown", text: beforeText });
    }

    if (includeBuiltins && tagName === "fight") {
      segments.push({
        kind: "fight",
        raw: bodyText,
        parsed: parseFightTag(bodyText),
        unclosed,
      });
    } else if (includeBuiltins && tagName === "character") {
      segments.push({
        kind: "character",
        raw: bodyText,
        parsed: parseCharacterTag(bodyText),
        unclosed,
      });
    } else if (includeBuiltins && tagName === "time") {
      segments.push({
        kind: "time",
        raw: bodyText,
        parsed: parseTimeTag(bodyText),
        unclosed,
      });
    } else if (includeBuiltins && tagName === "director_notes") {
      segments.push({
        kind: "director_notes",
        raw: bodyText,
        parsed: parseDirectorNotesTag(bodyText),
        unclosed,
      });
    } else {
      segments.push({
        kind: "custom",
        tagName,
        raw: bodyText,
        unclosed,
      });
    }

    cursor = nextCursor;
    openRe.lastIndex = cursor;
  }

  const tailText = normalized.slice(cursor);
  if (tailText.trim().length > 0) {
    segments.push({ kind: "markdown", text: tailText });
  }

  return segments;
}
