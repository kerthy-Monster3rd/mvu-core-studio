import type {
  CqRig,
  ParsedRollFormula,
  ToneKey,
  UnitArchetype,
  WorldAdapterRegistry,
} from "@mvu/pixel-core";
import {
  classifyArchetype,
  compileSafeRegex,
  inferBiomeAndAtmo,
  isRecord,
  normalizeWorldDomain,
  parseBuffPool,
  parseQualityTier,
  parseRollFormula,
  safeInt,
  stripItemName,
} from "@mvu/pixel-core";
import type {
  StageDomainProjectionAdapter,
  StageEnvironmentProjection,
  StageMetricPill,
  StageProgressionDelta,
  StageVignetteSignal,
} from "@mvu/protocol";
import type { StageCanvasKernel } from "./types.js";

/* ==================== L2a · MVU_NONCOMBAT_PARSER (v1.0.0-noncombat-atomic · 零DOM纯解析) ==================== */

export const NONCOMBAT_PARSER_VER = "1.0.0-noncombat-atomic";

export interface NoncombatBaseContext {
  readonly floorId: number;
  readonly kind: string;
  readonly seed: number;
  readonly geneSeed: number;
  readonly worldDomain: string;
  readonly loc: string;
  readonly locSummary: string;
  readonly time: string;
  readonly weather: string;
  readonly biome: string;
  readonly indoor: boolean;
  readonly atmo: string;
  readonly round: { readonly num: number; readonly tag: string };
  readonly initiativeSide: "neutral";
}

export interface NoncombatHeroUnit {
  readonly id: string;
  readonly name: string;
  readonly side: "ally";
  readonly isHero: boolean;
  readonly archetype: UnitArchetype;
  readonly roleText?: string;
  readonly weaponText?: string;
  readonly seed: number;
}

export interface CheckCategoryInfo {
  readonly cat: "stealth" | "social" | "arcane" | "craft" | "observe" | "athletic";
  readonly pose: "walk" | "cast" | "idle";
  readonly toneKey: ToneKey;
  readonly badge: string;
}

export interface CheckEvent {
  readonly bIdx: number;
  readonly topic: string;
  readonly formula: string;
  readonly result: string;
  readonly effect: string;
  readonly roll: ParsedRollFormula;
  readonly category: CheckCategoryInfo["cat"];
  readonly catBadge: string;
  readonly actPose: CheckCategoryInfo["pose"];
  readonly endPose: "victory" | "hurt";
  readonly isPass: boolean;
  readonly toneKey: ToneKey;
  readonly stamp: string;
}

export interface CheckStageData {
  readonly context: NoncombatBaseContext;
  readonly roster: {
    readonly allies: readonly NoncombatHeroUnit[];
    readonly foes: readonly never[];
    readonly character: null;
  };
  readonly timeline: {
    readonly events: readonly CheckEvent[];
    readonly beatMs: number;
    readonly durationMs: number;
  };
  readonly delta: {
    readonly isSettlement: false;
    readonly hasTurnDelta: false;
  };
  readonly control: {
    readonly isStudio: boolean;
  };
}

export interface SettlementRow {
  readonly k: string;
  readonly v: string;
}

export interface SettlementDetectResult {
  readonly isSettlement: true;
  readonly topic: string;
  readonly rows: readonly SettlementRow[];
  readonly rawLines: readonly unknown[];
  readonly changes: readonly string[];
  readonly rules: readonly string[];
  readonly settlement: string;
  readonly hasTurnDelta: boolean;
}

export interface NormalizedLevelUp {
  readonly fromLvl: number;
  readonly toLvl: number;
  readonly pb: number;
  readonly hpGain: number;
  readonly mpGain: number;
  readonly grantedItems: readonly unknown[];
}

export interface NormalizedTurnDelta {
  readonly mode: "lvup" | "loot";
  readonly title: string;
  readonly expDelta: number;
  readonly goldDelta: number;
  readonly itemsGained: readonly { readonly name: string; readonly delta: number }[];
  readonly itemsLost: readonly { readonly name: string; readonly delta: number }[];
  readonly levelUp: NormalizedLevelUp | null;
  readonly curExp: number;
  readonly curGold: number;
  readonly lvl: number;
}

export interface LootItemGained {
  readonly name: string;
  readonly rawName: string;
  readonly delta: number;
  readonly qualityTier: number;
  readonly qualityLabel: string;
  readonly iconKey: string;
  readonly customIconId: string | null;
  readonly customIconRig: CqRig | null;
}

export interface LootItemLost {
  readonly name: string;
  readonly delta: number;
}

export interface LootLevelUpInfo {
  readonly fromLvl: number;
  readonly toLvl: number;
  readonly pb: number;
  readonly hpGain: number;
  readonly mpGain: number;
  readonly isMilestone: boolean;
  readonly grantedItems: readonly unknown[];
}

export interface LootStageData {
  readonly context: NoncombatBaseContext;
  readonly roster: {
    readonly allies: readonly NoncombatHeroUnit[];
    readonly foes: readonly never[];
    readonly character: null;
  };
  readonly timeline: {
    readonly events: readonly never[];
    readonly durationMs: number;
  };
  readonly delta: {
    readonly mode: "lvup" | "settlement" | "loot";
    readonly isSettlement: boolean;
    readonly hasTurnDelta: boolean;
    readonly topic: string;
    readonly rows: readonly SettlementRow[];
    readonly expDelta: number;
    readonly goldDelta: number;
    readonly itemsGained: readonly LootItemGained[];
    readonly itemsLost: readonly LootItemLost[];
    readonly levelUp: LootLevelUpInfo | null;
    readonly headlineMetrics?: readonly StageMetricPill[];
  };
  readonly control: {
    readonly isStudio: boolean;
  };
}

export type VignetteType = "crisis" | "rest" | "quest" | "location";

export interface VignetteCrisisDiff {
  readonly base: string;
  readonly cur: number;
  readonly max: number;
  readonly prev: number;
}

export interface VignetteRestDiff {
  readonly hpUp: number;
  readonly mpUp: number;
  readonly clearedDebuff: number;
  readonly allies: readonly string[];
}

export interface VignetteQuestDiff {
  readonly op: "add" | "done" | "fail" | "update";
  readonly title: string;
  readonly sub: string;
  readonly stamp: string;
}

export interface VignetteLocationDiff {
  readonly curLoc: string;
  readonly prevLoc: string;
  readonly locSummary: string;
}

export interface VignetteDiffResult {
  readonly isBaselineLost: boolean;
  readonly hasMainTheater: boolean;
  readonly kind: VignetteType | null;
  readonly crisisDiff: VignetteCrisisDiff | null;
  readonly restDiff: VignetteRestDiff | null;
  readonly questDiff: VignetteQuestDiff | null;
  readonly locDiff: VignetteLocationDiff | null;
}

export interface VignetteStageData {
  readonly context: NoncombatBaseContext;
  readonly roster: {
    readonly allies: readonly NoncombatHeroUnit[];
    readonly foes: readonly never[];
    readonly character: null;
  };
  readonly timeline: {
    readonly events: readonly never[];
    readonly durationMs: number;
  };
  readonly delta: {
    readonly vignetteType: VignetteType;
    readonly title: string;
    readonly subtitle: string;
    readonly stamp: string;
    readonly curVal: number;
    readonly maxVal: number;
    readonly pct: number;
    readonly prevVal: number;
    readonly hpUp: number;
    readonly mpUp: number;
    readonly prevLoc: string;
  };
  readonly control: {
    readonly isStudio: boolean;
  };
}

export interface NoncombatSceneInput {
  readonly loc?: string;
  readonly weather?: string;
  readonly seed?: number;
  readonly geneSeed?: number;
  readonly worldDomain?: string;
  readonly indoor?: boolean;
  readonly atmo?: string;
  readonly propStyle?: string;
  readonly heroName?: string;
  readonly heroRole?: string;
  readonly statData?: Readonly<Record<string, unknown>> | null;
  readonly prevStat?: Readonly<Record<string, unknown>> | null;
  readonly vignetteType?: string;
  readonly vignetteData?: Readonly<Record<string, unknown>> | null;
  readonly meta?: {
    readonly topic?: string;
    readonly isSettlement?: boolean;
    readonly isLvUp?: boolean;
  };
  readonly projectionAdapter?: StageDomainProjectionAdapter;
}

export interface NoncombatFloorCtx {
  readonly floorId?: number;
  readonly loc?: string;
  readonly locSummary?: string;
  readonly time?: string;
  readonly weather?: string;
  readonly isStudio?: boolean;
  readonly isBaselineLost?: boolean;
  readonly hasMainTheater?: boolean;
  readonly statData?: Readonly<Record<string, unknown>> | null;
  readonly rawStat?: Readonly<Record<string, unknown>> | null;
  readonly prevStat?: Readonly<Record<string, unknown>> | null;
  readonly prevStatData?: Readonly<Record<string, unknown>> | null;
  readonly floorVars?: Readonly<Record<string, unknown>> | null;
  readonly projectionAdapter?: StageDomainProjectionAdapter;
}

export interface NoncombatParser {
  readonly PARSER_VER: string;
  normalizeCheckScene(
    kind: string,
    parsed?: Readonly<Record<string, unknown>>,
    scene?: NoncombatSceneInput,
    floorCtx?: NoncombatFloorCtx,
  ): CheckStageData;
  normalizeLootScene(
    kind: string,
    parsed?: Readonly<Record<string, unknown>>,
    scene?: NoncombatSceneInput,
    floorCtx?: NoncombatFloorCtx,
  ): LootStageData;
  normalizeVignetteScene(
    kind: string,
    parsed?: Readonly<Record<string, unknown>>,
    scene?: NoncombatSceneInput,
    floorCtx?: NoncombatFloorCtx,
  ): VignetteStageData;
}

export function detectSettlement(
  parsed: unknown,
  floorVars: Readonly<Record<string, unknown>> | null = null,
): SettlementDetectResult | null {
  const p = isRecord(parsed) ? parsed : {};
  const rawLines = Array.isArray(p.rawLines) ? p.rawLines : [];
  const hasNativeFlag = Boolean(p.isSettlement);
  const hasRawHeader =
    rawLines.length > 0 && /^类型[:：]\s*结算/.test(String(rawLines[0] ?? "").trim());
  if (!hasNativeFlag && !hasRawHeader) return null;

  const rows: SettlementRow[] = [];
  let topic = String(p.topic ?? "").trim();
  for (const line of rawLines) {
    for (const seg of String(line ?? "")
      .split(/[|｜]/)
      .map((s) => s.trim())
      .filter(Boolean)) {
      const idx = seg.search(/[:：]/);
      if (idx <= 0) continue;
      const k = seg.slice(0, idx).trim();
      const v = seg.slice(idx + 1).trim();
      if (k === "类型") continue;
      if (k === "项目" && !topic) {
        topic = v;
        continue;
      }
      rows.push({ k, v });
    }
  }
  const changes = Array.isArray(p.changes)
    ? p.changes.map((x) => String(x ?? "").trim()).filter(Boolean)
    : [];
  const rules = Array.isArray(p.rules)
    ? p.rules.map((x) => String(x ?? "").trim()).filter(Boolean)
    : [];
  const settlement = String(p.settlement ?? "").trim();
  if (rows.length === 0) {
    for (const ch of changes) rows.push({ k: "变动", v: ch });
    for (const rl of rules) rows.push({ k: "规则", v: rl });
    if (p.effect) rows.push({ k: "效果", v: String(p.effect).trim() });
    if (settlement) rows.push({ k: "结算", v: settlement });
  }
  const hasTurnDelta = Boolean(floorVars?.__mvu_turn_delta);
  return {
    isSettlement: true,
    topic: topic || "事件结算",
    rows,
    rawLines,
    changes,
    rules,
    settlement,
    hasTurnDelta,
  };
}

export function normalizeTurnDelta(
  parsed: unknown,
  floorVars: Readonly<Record<string, unknown>> | null = null,
): NormalizedTurnDelta {
  const turnDeltaRaw = floorVars?.__mvu_turn_delta;
  const src: Record<string, unknown> =
    isRecord(parsed) &&
    (parsed.mode !== undefined ||
      parsed.expDelta !== undefined ||
      parsed.goldDelta !== undefined ||
      parsed.levelUp !== undefined ||
      parsed.itemsGained !== undefined)
      ? parsed
      : isRecord(turnDeltaRaw)
        ? turnDeltaRaw
        : {};

  const lvRaw = src.levelUp;
  const levelUp: NormalizedLevelUp | null = isRecord(lvRaw)
    ? {
        fromLvl: safeInt(lvRaw.fromLvl, 1),
        toLvl: safeInt(lvRaw.toLvl, 2),
        pb: safeInt(lvRaw.pb, 2),
        hpGain: safeInt(lvRaw.hpGain, 0),
        mpGain: safeInt(lvRaw.mpGain, 0),
        grantedItems: Array.isArray(lvRaw.grantedItems) ? lvRaw.grantedItems : [],
      }
    : null;
  const mode: "lvup" | "loot" = src.mode === "lvup" || levelUp ? "lvup" : "loot";
  const itemsGained = Array.isArray(src.itemsGained)
    ? src.itemsGained
        .map((it) => ({
          name: String(isRecord(it) ? (it.name ?? "") : (it ?? "")).trim(),
          delta: safeInt(isRecord(it) ? it.delta : 1, 1),
        }))
        .filter((it) => it.name)
    : [];
  const itemsLost = Array.isArray(src.itemsLost)
    ? src.itemsLost
        .map((it) => ({
          name: String(isRecord(it) ? (it.name ?? "") : (it ?? "")).trim(),
          delta: safeInt(isRecord(it) ? it.delta : -1, -1),
        }))
        .filter((it) => it.name)
    : [];
  return {
    mode,
    title: String(src.title || (mode === "lvup" ? "等级提升" : "战利品结算")).trim(),
    expDelta: safeInt(src.expDelta, 0),
    goldDelta: safeInt(src.goldDelta, 0),
    itemsGained,
    itemsLost,
    levelUp,
    curExp: safeInt(src.curExp, 0),
    curGold: safeInt(src.curGold, 0),
    lvl: safeInt(src.lvl, levelUp?.toLvl || 1),
  };
}

function mapVignetteSignalToDiff(
  signal: StageVignetteSignal | null,
  empty: VignetteDiffResult,
): VignetteDiffResult {
  if (!signal) return empty;
  if (signal.kind === "crisis") {
    return {
      ...empty,
      kind: "crisis",
      crisisDiff: {
        base: signal.metricLabel || signal.title,
        cur: signal.current,
        max: signal.max,
        prev: signal.previous,
      },
    };
  }
  if (signal.kind === "rest") {
    return {
      ...empty,
      kind: "rest",
      restDiff: {
        hpUp: signal.hpRecovered,
        mpUp: signal.mpRecovered,
        clearedDebuff: signal.clearedDebuffs,
        allies: [...signal.allies],
      },
    };
  }
  if (signal.kind === "quest") {
    return {
      ...empty,
      kind: "quest",
      questDiff: {
        op: signal.op,
        title: signal.title,
        sub: signal.subtitle,
        stamp: signal.stamp,
      },
    };
  }
  return {
    ...empty,
    kind: "location",
    locDiff: {
      curLoc: signal.currentLocation,
      prevLoc: signal.previousLocation,
      locSummary: signal.locationSummary ?? "",
    },
  };
}

export function detectVignetteDiff(
  curStat: unknown,
  prevStat: unknown,
  opts: {
    readonly isBaselineLost?: boolean;
    readonly hasMainTheater?: boolean;
    readonly projectionAdapter?: StageDomainProjectionAdapter;
  } = {},
): VignetteDiffResult {
  const isBaselineLost = Boolean(opts.isBaselineLost);
  const hasMainTheater = Boolean(opts.hasMainTheater);
  const empty: VignetteDiffResult = {
    isBaselineLost,
    hasMainTheater,
    kind: null,
    crisisDiff: null,
    restDiff: null,
    questDiff: null,
    locDiff: null,
  };
  if (isBaselineLost || !isRecord(curStat) || !isRecord(prevStat)) return empty;

  if (opts.projectionAdapter) {
    const signal = opts.projectionAdapter.detectVignetteSignal(curStat, prevStat, {
      isBaselineLost,
      hasMainTheater,
    });
    return mapVignetteSignalToDiff(signal, empty);
  }

  const curHero = isRecord(curStat.主角) ? curStat.主角 : {};
  const prevHero = isRecord(prevStat.主角) ? prevStat.主角 : {};
  let crisisDiff: VignetteCrisisDiff | null = null;

  // Priority 1: 底线指标或 HP 新跌破 <=30%
  for (const [k, v] of Object.entries(curHero)) {
    if (!/底线/.test(k)) continue;
    const cm = String(v ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
    const pm = String(prevHero[k] ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
    if (!cm) continue;
    const cur = safeInt(cm[1], 0);
    const max = Math.max(1, safeInt(cm[2], 1));
    const prev = pm ? safeInt(pm[1], cur) : max;
    if (cur / max <= 0.3 && prev / max > 0.3) {
      crisisDiff = { base: k.replace(/[（(]底线[）)]/g, "").trim() || k, cur, max, prev };
      break;
    }
  }
  if (!crisisDiff && typeof curHero.生命值 === "number" && typeof prevHero.生命值 === "number") {
    const maxHp = Math.max(1, safeInt(curHero.最大生命值, 20));
    const curHp = safeInt(curHero.生命值, maxHp);
    const prevHp = safeInt(prevHero.生命值, curHp);
    if (curHp / maxHp <= 0.3 && prevHp / maxHp > 0.3) {
      crisisDiff = { base: "生命值", cur: curHp, max: maxHp, prev: prevHp };
    }
  }
  if (crisisDiff) return { ...empty, kind: "crisis", crisisDiff };
  if (hasMainTheater) return empty;

  // Priority 2: 休整恢复（HP/MP 显著回升或清除负面状态）
  const hpUp =
    typeof curHero.生命值 === "number" && typeof prevHero.生命值 === "number"
      ? Math.max(0, safeInt(curHero.生命值) - safeInt(prevHero.生命值))
      : 0;
  const mpUp =
    typeof curHero.魔力值 === "number" && typeof prevHero.魔力值 === "number"
      ? Math.max(0, safeInt(curHero.魔力值) - safeInt(prevHero.魔力值))
      : 0;
  const prevDebuffs = parseBuffPool(prevStat.状态Buff).debuffs.length;
  const curDebuffs = parseBuffPool(curStat.状态Buff).debuffs.length;
  const clearedDebuff = Math.max(0, prevDebuffs - curDebuffs);
  if (hpUp >= 4 || mpUp >= 4 || clearedDebuff > 0) {
    const allies = isRecord(curStat.角色) ? Object.keys(curStat.角色).slice(0, 3) : [];
    return { ...empty, kind: "rest", restDiff: { hpUp, mpUp, clearedDebuff, allies } };
  }

  // Priority 3: 任务里程碑变化
  const curQ = isRecord(curStat.任务) ? curStat.任务 : {};
  const prevQ = isRecord(prevStat.任务) ? prevStat.任务 : {};
  for (const [title, val] of Object.entries(curQ)) {
    const sVal = String(val ?? "").trim();
    const pVal = prevQ[title] !== undefined ? String(prevQ[title] ?? "").trim() : null;
    if (pVal === null) {
      return { ...empty, kind: "quest", questDiff: { op: "add", title, sub: sVal, stamp: "NEW" } };
    }
    if (pVal !== sVal) {
      const done = /完成|达成|结束|已交付/.test(sVal);
      const fail = /失败|放弃|中止/.test(sVal);
      return {
        ...empty,
        kind: "quest",
        questDiff: {
          op: done ? "done" : fail ? "fail" : "update",
          title,
          sub: sVal,
          stamp: done ? "DONE" : fail ? "FAIL" : "STEP",
        },
      };
    }
  }

  // Priority 4: 场景切换
  const curEnv = isRecord(curStat.环境) ? curStat.环境 : {};
  const prevEnv = isRecord(prevStat.环境) ? prevStat.环境 : {};
  const curLoc = String(curEnv.地点 ?? "").trim();
  const prevLoc = String(prevEnv.地点 ?? "").trim();
  if (curLoc && prevLoc && curLoc !== prevLoc) {
    return {
      ...empty,
      kind: "location",
      locDiff: {
        curLoc,
        prevLoc,
        locSummary: String(curEnv.地点简记 || curEnv.场景简记 || "").trim(),
      },
    };
  }
  return empty;
}

export function classifyCheckCategory(text: unknown): CheckCategoryInfo {
  const s = String(text ?? "");
  if (/潜行|匿踪|隐蔽|偷窃|开锁|渗透|暗杀|窃听/.test(s)) {
    return { cat: "stealth", pose: "walk", toneKey: "VIOLET", badge: "STEALTH" };
  }
  if (/交涉|说服|威吓|欺骗|魅惑|谈判|议价|演讲|安抚/.test(s)) {
    return { cat: "social", pose: "cast", toneKey: "GOLD", badge: "SOCIAL" };
  }
  if (/奥术|魔法|仪式|祈祷|解析|符文|感知|灵视|通灵/.test(s)) {
    return { cat: "arcane", pose: "cast", toneKey: "CYAN", badge: "ARCANA" };
  }
  if (/锻造|炼金|修理|拆弹|医疗|包扎|骇入|破解|工程/.test(s)) {
    return { cat: "craft", pose: "cast", toneKey: "GREEN", badge: "CRAFT" };
  }
  if (/察觉|侦查|搜索|追踪|调查|观察|鉴定|聆听/.test(s)) {
    return { cat: "observe", pose: "idle", toneKey: "CYAN", badge: "INVESTIGATE" };
  }
  return { cat: "athletic", pose: "walk", toneKey: "GOLD", badge: "CHECK" };
}

function buildBaseContext(
  kind: string,
  parsed: Readonly<Record<string, unknown>> | undefined,
  scene: NoncombatSceneInput | undefined,
  floorCtx: NoncombatFloorCtx | undefined,
  kernel: StageCanvasKernel,
  worldAdapters: WorldAdapterRegistry,
  projectionAdapter?: StageDomainProjectionAdapter,
): NoncombatBaseContext {
  const stat: Record<string, unknown> = kernel.isObj(floorCtx?.statData)
    ? floorCtx.statData
    : kernel.isObj(floorCtx?.rawStat)
      ? floorCtx.rawStat
      : kernel.isObj(scene?.statData)
        ? scene.statData
        : {};
  const adapter = projectionAdapter ?? scene?.projectionAdapter ?? floorCtx?.projectionAdapter;
  const envProj: StageEnvironmentProjection | null = adapter
    ? adapter.projectEnvironment(stat)
    : null;
  const env = !adapter && kernel.isObj(stat.环境) ? stat.环境 : {};
  const loc = String(envProj?.location || env.地点 || floorCtx?.loc || scene?.loc || "").trim();
  const locSummary = String(
    envProj?.locationSummary || env.地点简记 || env.场景简记 || floorCtx?.locSummary || "",
  ).trim();
  const time = String(envProj?.time || env.时间 || floorCtx?.time || "").trim();
  const inferred = inferBiomeAndAtmo(loc, locSummary, time, scene || {});
  const resolvedBiome =
    envProj?.biome && envProj.biome !== "auto"
      ? envProj.biome
      : inferred.biome === "auto"
        ? "town"
        : inferred.biome;
  const resolvedAtmo = inferred.atmo === "auto" ? "day" : inferred.atmo;
  const rawWeather = String(
    scene?.weather || floorCtx?.weather || envProj?.weather || inferred.weather || "dust",
  ).trim();
  const weather = !rawWeather || rawWeather === "auto" ? "dust" : rawWeather;
  const seed =
    scene?.seed !== undefined && Number.isFinite(Number(scene.seed))
      ? Number(scene.seed) >>> 0
      : kernel.hash32(`${kind}|${loc}|${String(parsed?.topic || parsed?.title || "")}`);
  const defaultDomain = worldAdapters.composeEnvelope().hasFantasy ? "arcane" : "grounded";
  const worldDomain = normalizeWorldDomain(scene?.worldDomain || defaultDomain);
  return {
    floorId:
      floorCtx?.floorId !== undefined && Number.isFinite(Number(floorCtx.floorId))
        ? Number(floorCtx.floorId)
        : -1,
    kind,
    seed,
    geneSeed:
      scene?.geneSeed !== undefined && Number.isFinite(Number(scene.geneSeed))
        ? Number(scene.geneSeed) >>> 0
        : seed,
    worldDomain,
    loc: loc || (adapter ? "Unknown Area" : "未知区域"),
    locSummary,
    time,
    weather,
    biome: resolvedBiome,
    indoor: Boolean(inferred.indoor),
    atmo: resolvedAtmo,
    round: { num: 1, tag: "R01" },
    initiativeSide: "neutral",
  };
}

function extractHeroUnit(
  stat: Readonly<Record<string, unknown>>,
  scene: NoncombatSceneInput | undefined,
  kernel: StageCanvasKernel,
  projectionAdapter?: StageDomainProjectionAdapter,
): NoncombatHeroUnit {
  if (projectionAdapter) {
    const actors = projectionAdapter.projectActors(stat);
    const heroActor =
      actors.find((a) => a.isHero) ?? actors.find((a) => a.side === "ally") ?? actors[0] ?? null;
    const name = String(heroActor?.name || scene?.heroName || "Hero").trim() || "Hero";
    const role = String(heroActor?.roleTitle || scene?.heroRole || "").trim();
    const weapon = String(heroActor?.weaponText || "").trim();
    const archetype = classifyArchetype(`${name} ${role} ${weapon}`, false);
    return {
      id: heroActor?.id || "hero",
      name,
      side: "ally",
      isHero: true,
      archetype,
      roleText: role,
      weaponText: weapon,
      seed: kernel.hash32(`hero|${name}`),
    };
  }
  const hero = kernel.isObj(stat.主角) ? stat.主角 : {};
  const name = String(hero.姓名 || hero.名称 || scene?.heroName || "主角").trim() || "主角";
  const role = String(hero.职业与等级 || hero.职业 || scene?.heroRole || "").trim();
  const weapon = String(hero.当前武器 || "").trim();
  const archetype = classifyArchetype(`${name} ${role} ${weapon}`, false);
  return {
    id: "hero",
    name,
    side: "ally",
    isHero: true,
    archetype,
    roleText: role,
    weaponText: weapon,
    seed: kernel.hash32(`hero|${name}`),
  };
}

export function normalizeCheckScene(
  _kind: string,
  parsed: Readonly<Record<string, unknown>> = {},
  scene: NoncombatSceneInput = {},
  floorCtx: NoncombatFloorCtx = {},
  kernel: StageCanvasKernel,
  worldAdapters: WorldAdapterRegistry,
  projectionAdapter?: StageDomainProjectionAdapter,
): CheckStageData {
  const adapter = projectionAdapter ?? scene?.projectionAdapter ?? floorCtx?.projectionAdapter;
  const context = buildBaseContext(
    "check",
    parsed,
    scene,
    floorCtx,
    kernel,
    worldAdapters,
    adapter,
  );
  const stat: Record<string, unknown> = kernel.isObj(floorCtx?.statData)
    ? floorCtx.statData
    : kernel.isObj(floorCtx?.rawStat)
      ? floorCtx.rawStat
      : kernel.isObj(scene?.statData)
        ? scene.statData
        : {};
  const hero = extractHeroUnit(stat, scene, kernel, adapter);

  const rawChecks: readonly unknown[] =
    Array.isArray(parsed.checks) && parsed.checks.length > 0
      ? parsed.checks
      : [
          {
            topic: parsed.topic || scene.meta?.topic || "行动检定",
            formula: parsed.formula || "",
            result: parsed.result || "",
            effect: parsed.effect || "",
            ...(typeof parsed.catBadge === "string" ? { catBadge: parsed.catBadge } : {}),
          },
        ];

  const events: CheckEvent[] = rawChecks.slice(0, 6).map((ckRaw, idx) => {
    const ck = isRecord(ckRaw) ? ckRaw : {};
    const topic = String(ck.topic || parsed.topic || "行动检定").trim();
    const formula = String(ck.formula || "").trim();
    const result = String(ck.result || "").trim();
    const effect = String(ck.effect || "").trim();
    const roll = parseRollFormula(formula, result);
    const customBadge = typeof ck.catBadge === "string" ? ck.catBadge.trim() : "";
    const catInfo = classifyCheckCategory(`${topic} ${effect}`);
    const isPass = roll.outcome === "crit" || roll.outcome === "hit" || roll.outcome === "auto";
    const toneKey: ToneKey =
      roll.outcome === "crit"
        ? "GOLD"
        : roll.outcome === "fumble"
          ? "RED"
          : isPass
            ? "GREEN"
            : "RED";
    const stamp =
      roll.outcome === "crit"
        ? "CRIT // PASS"
        : roll.outcome === "fumble"
          ? "FUMBLE // FAIL"
          : isPass
            ? "CHECK // PASS"
            : "CHECK // FAIL";
    const endPose: "victory" | "hurt" = roll.outcome === "crit" || isPass ? "victory" : "hurt";
    return {
      bIdx: idx,
      topic,
      formula,
      result,
      effect,
      roll,
      category: catInfo.cat,
      catBadge: customBadge || catInfo.badge,
      actPose: catInfo.pose,
      endPose,
      isPass,
      toneKey,
      stamp,
    };
  });

  const beatMs = 1550;
  return {
    context,
    roster: { allies: [hero], foes: [], character: null },
    timeline: { events, beatMs, durationMs: Math.max(1650, events.length * beatMs + 250) },
    delta: { isSettlement: false, hasTurnDelta: false },
    control: { isStudio: Boolean(floorCtx?.isStudio) },
  };
}

export function normalizeLootScene(
  kind: string,
  parsed: Readonly<Record<string, unknown>> = {},
  scene: NoncombatSceneInput = {},
  floorCtx: NoncombatFloorCtx = {},
  kernel: StageCanvasKernel,
  worldAdapters: WorldAdapterRegistry,
  projectionAdapter?: StageDomainProjectionAdapter,
): LootStageData {
  const adapter = projectionAdapter ?? scene?.projectionAdapter ?? floorCtx?.projectionAdapter;
  const stat: Record<string, unknown> = kernel.isObj(floorCtx?.statData)
    ? floorCtx.statData
    : kernel.isObj(floorCtx?.rawStat)
      ? floorCtx.rawStat
      : kernel.isObj(scene?.statData)
        ? scene.statData
        : {};
  const prevStat: Record<string, unknown> | null = kernel.isObj(floorCtx?.prevStat)
    ? floorCtx.prevStat
    : kernel.isObj(floorCtx?.prevStatData)
      ? floorCtx.prevStatData
      : kernel.isObj(scene?.prevStat)
        ? scene.prevStat
        : null;
  const hero = extractHeroUnit(stat, scene, kernel, adapter);

  const floorVars = floorCtx.floorVars ?? null;
  const settleDetect = detectSettlement(parsed, floorVars);
  const progDelta: StageProgressionDelta | null = adapter?.projectProgressionDelta
    ? adapter.projectProgressionDelta(stat, prevStat)
    : null;

  const hasExplicitParsedDelta =
    parsed.mode !== undefined ||
    parsed.expDelta !== undefined ||
    parsed.goldDelta !== undefined ||
    parsed.levelUp !== undefined ||
    parsed.itemsGained !== undefined;
  const useProgDelta = Boolean(progDelta && !hasExplicitParsedDelta);

  const isSettlement = Boolean(
    parsed.isSettlement ||
      scene.meta?.isSettlement ||
      settleDetect?.isSettlement ||
      (Array.isArray(parsed.changes) &&
        parsed.changes.length > 0 &&
        !parsed.expDelta &&
        !parsed.goldDelta &&
        !parsed.levelUp &&
        !useProgDelta),
  );

  const hasTurnDelta = Boolean(
    floorVars?.__mvu_turn_delta || settleDetect?.hasTurnDelta || useProgDelta,
  );

  const td =
    useProgDelta && progDelta
      ? {
          mode: (progDelta.mode === "level_up" ? "lvup" : "loot") as "lvup" | "loot",
          title: progDelta.title || (progDelta.mode === "level_up" ? "LEVEL UP" : "UPDATE"),
          expDelta: safeInt(progDelta.expDelta, 0),
          goldDelta: safeInt(progDelta.currencyDelta, 0),
          itemsGained: progDelta.itemsGained.map((it) => ({ name: it.name, delta: it.delta })),
          itemsLost: progDelta.itemsLost.map((it) => ({ name: it.name, delta: it.delta })),
          levelUp: progDelta.levelUp
            ? {
                fromLvl: safeInt(progDelta.levelUp.fromLevel, 1),
                toLvl: safeInt(progDelta.levelUp.toLevel, 2),
                pb: 0,
                hpGain: safeInt(progDelta.levelUp.hpGain, 0),
                mpGain: safeInt(progDelta.levelUp.mpGain, 0),
                grantedItems: progDelta.levelUp.notes ? [...progDelta.levelUp.notes] : [],
              }
            : null,
          curExp: safeInt(progDelta.currentExp, 0),
          curGold: safeInt(progDelta.currentCurrency, 0),
          lvl: safeInt(progDelta.level, progDelta.levelUp?.toLevel ?? 1),
        }
      : normalizeTurnDelta(parsed, floorVars);
  const isLvUp = Boolean(kind === "lvup" || td.mode === "lvup" || td.levelUp || scene.meta?.isLvUp);
  const visualMode: "lvup" | "settlement" | "loot" = isLvUp
    ? "lvup"
    : isSettlement
      ? "settlement"
      : "loot";

  const context = buildBaseContext(
    isLvUp ? "lvup" : "loot",
    parsed,
    scene,
    floorCtx,
    kernel,
    worldAdapters,
    adapter,
  );
  const activeWpItems = worldAdapters.getActiveItems() || [];
  const itemsGained: LootItemGained[] = (td.itemsGained || []).map((it) => {
    const name = String(it.name || "").trim();
    const q = parseQualityTier(name);
    const wpHit = activeWpItems.find((w) => {
      if (!w?.rig) return false;
      if (w.matchRegex && compileSafeRegex(w.matchRegex).test(name)) return true;
      if (w.name && name.includes(w.name)) return true;
      if (w.label && name.includes(w.label)) return true;
      return false;
    });
    return {
      name: stripItemName(name) || name,
      rawName: name,
      delta: Number(it.delta || 1),
      qualityTier: q.tier,
      qualityLabel: q.label,
      iconKey: kernel.classifyWeaponIcon(name),
      customIconId: wpHit ? wpHit.id : null,
      customIconRig: wpHit ? wpHit.rig : null,
    };
  });
  const itemsLost: LootItemLost[] = (td.itemsLost || []).map((it) => ({
    name: stripItemName(it.name) || it.name,
    delta: Number(it.delta || -1),
  }));

  const settleRows: SettlementRow[] = [];
  if (isSettlement) {
    if (Array.isArray(parsed.changes)) {
      for (const v of parsed.changes) settleRows.push({ k: "CHANGE", v: String(v) });
    }
    if (Array.isArray(parsed.rules)) {
      for (const v of parsed.rules) settleRows.push({ k: "RULE", v: String(v) });
    }
    if (parsed.settlement) settleRows.push({ k: "SETTLE", v: String(parsed.settlement) });
    if (settleRows.length === 0 && Array.isArray(settleDetect?.rows)) {
      for (const r of settleDetect.rows) {
        settleRows.push({ k: String(r.k || "INFO"), v: String(r.v || "") });
      }
    }
  }

  const levelUp: LootLevelUpInfo | null = td.levelUp
    ? {
        fromLvl: safeInt(td.levelUp.fromLvl, 1),
        toLvl: safeInt(td.levelUp.toLvl, 2),
        pb: safeInt(td.levelUp.pb, 2),
        hpGain: safeInt(td.levelUp.hpGain, 0),
        mpGain: safeInt(td.levelUp.mpGain, 0),
        isMilestone: [5, 9, 13, 17].includes(safeInt(td.levelUp.toLvl, 0)),
        grantedItems: Array.isArray(td.levelUp.grantedItems)
          ? td.levelUp.grantedItems.slice(0, 4)
          : [],
      }
    : null;

  return {
    context,
    roster: { allies: [hero], foes: [], character: null },
    timeline: { events: [], durationMs: isLvUp ? 2200 : isSettlement ? 1500 : 1850 },
    delta: {
      mode: visualMode,
      isSettlement,
      hasTurnDelta,
      topic: String(
        parsed.topic ||
          scene.meta?.topic ||
          td.title ||
          (isLvUp ? "LEVEL UP" : isSettlement ? "SETTLEMENT" : "LOOT"),
      ).trim(),
      rows: settleRows.slice(0, 4),
      expDelta: safeInt(td.expDelta, 0),
      goldDelta: safeInt(td.goldDelta, 0),
      itemsGained: itemsGained.slice(0, 6),
      itemsLost: itemsLost.slice(0, 4),
      levelUp,
      ...(useProgDelta && progDelta?.metricDeltas?.length
        ? { headlineMetrics: progDelta.metricDeltas }
        : {}),
    },
    control: { isStudio: Boolean(floorCtx?.isStudio) },
  };
}

function isVignetteType(val: string): val is VignetteType {
  return val === "crisis" || val === "rest" || val === "quest" || val === "location";
}

export function normalizeVignetteScene(
  _kind: string,
  parsed: Readonly<Record<string, unknown>> = {},
  scene: NoncombatSceneInput = {},
  floorCtx: NoncombatFloorCtx = {},
  kernel: StageCanvasKernel,
  worldAdapters: WorldAdapterRegistry,
  projectionAdapter?: StageDomainProjectionAdapter,
): VignetteStageData {
  const adapter = projectionAdapter ?? scene?.projectionAdapter ?? floorCtx?.projectionAdapter;
  const stat: Record<string, unknown> = kernel.isObj(floorCtx?.statData)
    ? floorCtx.statData
    : kernel.isObj(floorCtx?.rawStat)
      ? floorCtx.rawStat
      : kernel.isObj(scene?.statData)
        ? scene.statData
        : {};
  const prevStat: Record<string, unknown> | null = kernel.isObj(floorCtx?.prevStat)
    ? floorCtx.prevStat
    : kernel.isObj(floorCtx?.prevStatData)
      ? floorCtx.prevStatData
      : kernel.isObj(scene?.prevStat)
        ? scene.prevStat
        : null;
  const hero = extractHeroUnit(stat, scene, kernel, adapter);

  let rawVType = String(parsed.vignetteType || scene.vignetteType || "").trim();
  let vData: Record<string, unknown> | null = isRecord(parsed.vignetteData)
    ? parsed.vignetteData
    : isRecord(scene.vignetteData)
      ? scene.vignetteData
      : null;

  let adapterSignal: StageVignetteSignal | null = null;
  if (!rawVType && stat && prevStat && !floorCtx?.isBaselineLost) {
    if (adapter) {
      adapterSignal = adapter.detectVignetteSignal(stat, prevStat, {
        isBaselineLost: Boolean(floorCtx?.isBaselineLost),
        hasMainTheater: Boolean(floorCtx?.hasMainTheater),
      });
      if (adapterSignal) {
        rawVType = adapterSignal.kind;
        const mapped = mapVignetteSignalToDiff(adapterSignal, {
          isBaselineLost: false,
          hasMainTheater: Boolean(floorCtx?.hasMainTheater),
          kind: null,
          crisisDiff: null,
          restDiff: null,
          questDiff: null,
          locDiff: null,
        });
        const chosen =
          mapped.crisisDiff || mapped.restDiff || mapped.questDiff || mapped.locDiff || null;
        vData = chosen ? { ...chosen } : null;
      }
    } else {
      const diff = detectVignetteDiff(stat, prevStat, {
        isBaselineLost: Boolean(floorCtx?.isBaselineLost),
        hasMainTheater: Boolean(floorCtx?.hasMainTheater),
      });
      if (diff.kind) {
        rawVType = diff.kind;
        const chosen = diff.crisisDiff || diff.restDiff || diff.questDiff || diff.locDiff || null;
        vData = chosen ? { ...chosen } : null;
      }
    }
  }
  const vType: VignetteType = isVignetteType(rawVType) ? rawVType : "location";

  const context = buildBaseContext(
    "vignette",
    parsed,
    scene,
    floorCtx,
    kernel,
    worldAdapters,
    adapter,
  );
  const allies: NoncombatHeroUnit[] = [hero];
  if (vType === "rest" && Array.isArray(vData?.allies)) {
    vData.allies.slice(0, 2).forEach((nm, i) => {
      const clean = String(nm || "").trim();
      if (clean && clean !== hero.name) {
        allies.push({
          id: `ally_${i}`,
          name: clean,
          side: "ally",
          isHero: false,
          archetype: classifyArchetype(clean, false),
          seed: kernel.hash32(`ally|${clean}`),
        });
      }
    });
  }

  const hpUpVal = safeInt(vData?.hpUp, 0);
  const mpUpVal = safeInt(vData?.mpUp, 0);
  const titleMap: Record<VignetteType, string> = {
    crisis: String(adapterSignal?.title || vData?.base || parsed.title || "BASELINE ALERT"),
    rest: String(adapterSignal?.title || parsed.title || "CAMP // REST"),
    quest: String(adapterSignal?.title || vData?.title || parsed.title || "QUEST UPDATE"),
    location: String(
      (adapterSignal?.kind === "location" ? adapterSignal.currentLocation : "") ||
        vData?.curLoc ||
        context.loc ||
        "NEW AREA",
    ),
  };
  const subMap: Record<VignetteType, string> = {
    crisis: String(
      adapterSignal?.kind === "crisis" && adapterSignal.subtitle
        ? adapterSignal.subtitle
        : `${safeInt(vData?.cur, 2)} / ${safeInt(vData?.max, 10)}`,
    ),
    rest:
      (adapterSignal?.kind === "rest" && adapterSignal.subtitle) ||
      [
        hpUpVal > 0 ? `HP+${hpUpVal}` : "",
        mpUpVal > 0 ? `MP+${mpUpVal}` : "",
        vData?.clearedDebuff ? "CLEANSED" : "",
      ]
        .filter(Boolean)
        .join(" · ") ||
      "RECOVERED",
    quest: String(
      (adapterSignal?.kind === "quest" ? adapterSignal.subtitle : "") ||
        vData?.sub ||
        vData?.stamp ||
        "MILESTONE",
    ),
    location: String(
      (adapterSignal?.kind === "location"
        ? adapterSignal.locationSummary || adapterSignal.subtitle
        : "") ||
        vData?.locSummary ||
        context.locSummary ||
        (vData?.prevLoc ? `FROM ${String(vData.prevLoc)}` : ""),
    ),
  };

  const curVal = safeInt(vData?.cur, 2);
  const maxVal = Math.max(1, safeInt(vData?.max, 10));

  return {
    context,
    roster: { allies, foes: [], character: null },
    timeline: { events: [], durationMs: 1650 },
    delta: {
      vignetteType: vType,
      title: titleMap[vType],
      subtitle: subMap[vType],
      stamp: String(
        adapterSignal?.stamp ||
          vData?.stamp ||
          (vType === "crisis"
            ? "WARNING"
            : vType === "quest"
              ? "RECORDED"
              : vType === "rest"
                ? "RESTED"
                : "ARRIVED"),
      ),
      curVal,
      maxVal,
      pct: kernel.clamp(Math.round((curVal / maxVal) * 100), 0, 100),
      prevVal: safeInt(vData?.prev, 0),
      hpUp: hpUpVal,
      mpUp: mpUpVal,
      prevLoc: String(vData?.prevLoc || ""),
    },
    control: { isStudio: Boolean(floorCtx?.isStudio) },
  };
}

export function createNoncombatParser(
  kernel: StageCanvasKernel,
  worldAdapters: WorldAdapterRegistry,
  projectionAdapter?: StageDomainProjectionAdapter,
): NoncombatParser {
  return {
    PARSER_VER: NONCOMBAT_PARSER_VER,
    normalizeCheckScene: (kind, parsed, scene, floorCtx) =>
      normalizeCheckScene(kind, parsed, scene, floorCtx, kernel, worldAdapters, projectionAdapter),
    normalizeLootScene: (kind, parsed, scene, floorCtx) =>
      normalizeLootScene(kind, parsed, scene, floorCtx, kernel, worldAdapters, projectionAdapter),
    normalizeVignetteScene: (kind, parsed, scene, floorCtx) =>
      normalizeVignetteScene(
        kind,
        parsed,
        scene,
        floorCtx,
        kernel,
        worldAdapters,
        projectionAdapter,
      ),
  };
}
