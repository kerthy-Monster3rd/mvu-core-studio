import type {
  ActionFactInput,
  DomainEvent,
  DomainEventInput,
  PluginExecutionContext,
  PluginMutationOutput,
  StageCue,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import type {
  BaselineMeter,
  EnvState,
  LoreLogEntry,
  MvuBaseDelta,
  MvuBaseState,
  RoleCamp,
  RoleRecord,
  TaskClockRecord,
} from "./schema.js";
import {
  MAX_BASELINES,
  MAX_BUFFS,
  MAX_LORE_LOG,
  MAX_ROLES,
  MAX_SKILLS,
  MAX_TASKS,
} from "./schema.js";
import {
  isBuffDepletedOrEmpty,
  isForbiddenKey,
  isLongRestClearBuff,
  isOuterShieldBuff,
  isPermBuff,
  isVehicleBuff,
  isWarClearBuff,
  parseKeyMeta,
  parseShieldPoints,
  replaceShieldPoints,
  resolveFuzzyKey,
  sanitizeLocation,
  stripBaselineSuffix,
  TIME_PLACEHOLDER_SET,
} from "./tags.js";

const RE_DOWNED_STATUS = /倒地|濒死/;
const RE_RECOVERABLE_STATUS = /倒地|濒死|战后负伤/;

export function createInitialMvuBaseState(): MvuBaseState {
  return {
    env: {
      time: "第1天 08:00",
      location: "起始区域·初始据点",
      currentGoal: "探索当前区域",
      locationNote: "整装待发的起点",
    },
    protagonistName: "主角",
    gold: 20,
    baselineMeters: {},
    buffs: {},
    tasks: {},
    roles: {},
    skills: {},
    loreLog: [],
    config: {
      autoBaselineCollapse: true,
    },
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function trimRecordCap<T>(record: Record<string, T>, cap: number): Record<string, T> {
  const keys = Object.keys(record);
  if (keys.length <= cap) {
    return record;
  }
  const out: Record<string, T> = {};
  for (const k of keys.slice(keys.length - cap)) {
    const val = record[k];
    if (val !== undefined) {
      out[k] = val;
    }
  }
  return out;
}

export function migrateMvuBaseState(oldState: unknown): MvuBaseState {
  const base = createInitialMvuBaseState();
  if (!isPlainRecord(oldState)) {
    return base;
  }

  let env: EnvState = base.env;
  if (isPlainRecord(oldState.env)) {
    env = {
      time:
        typeof oldState.env.time === "string" && oldState.env.time.trim().length > 0
          ? oldState.env.time.slice(0, 160)
          : base.env.time,
      location:
        typeof oldState.env.location === "string" && oldState.env.location.trim().length > 0
          ? sanitizeLocation(oldState.env.location.slice(0, 160))
          : base.env.location,
      currentGoal:
        typeof oldState.env.currentGoal === "string"
          ? oldState.env.currentGoal.slice(0, 160)
          : base.env.currentGoal,
      locationNote:
        typeof oldState.env.locationNote === "string"
          ? oldState.env.locationNote.slice(0, 160)
          : base.env.locationNote,
    };
  }

  const protagonistName =
    typeof oldState.protagonistName === "string" && oldState.protagonistName.trim().length > 0
      ? oldState.protagonistName.trim().slice(0, 60)
      : base.protagonistName;

  const gold =
    typeof oldState.gold === "number" && Number.isFinite(oldState.gold)
      ? clampInt(oldState.gold, 0, 100_000_000)
      : base.gold;

  const baselineMeters: Record<string, BaselineMeter> = {};
  if (isPlainRecord(oldState.baselineMeters)) {
    for (const [k, v] of Object.entries(oldState.baselineMeters)) {
      if (isForbiddenKey(k) || !isPlainRecord(v)) continue;
      const max =
        typeof v.max === "number" && Number.isFinite(v.max) ? clampInt(v.max, 1, 10_000) : 10;
      const current =
        typeof v.current === "number" && Number.isFinite(v.current)
          ? clampInt(v.current, 0, max)
          : max;
      baselineMeters[k] = {
        key: k,
        displayName:
          typeof v.displayName === "string" && v.displayName.trim().length > 0
            ? v.displayName.trim()
            : stripBaselineSuffix(k),
        current,
        max,
      };
    }
  }

  const buffs: Record<string, string> = {};
  if (isPlainRecord(oldState.buffs)) {
    for (const [k, v] of Object.entries(oldState.buffs)) {
      if (isForbiddenKey(k) || typeof v !== "string" || isBuffDepletedOrEmpty(v)) continue;
      buffs[k] = v.slice(0, 180);
    }
  }

  const tasks: Record<string, TaskClockRecord> = {};
  if (isPlainRecord(oldState.tasks)) {
    for (const [k, v] of Object.entries(oldState.tasks)) {
      if (isForbiddenKey(k) || !isPlainRecord(v)) continue;
      const maxProgress = typeof v.maxProgress === "number" ? clampInt(v.maxProgress, 1, 100) : 3;
      const maxRisk = typeof v.maxRisk === "number" ? clampInt(v.maxRisk, 1, 100) : 3;
      tasks[k] = {
        progress: typeof v.progress === "number" ? clampInt(v.progress, 0, maxProgress) : 0,
        maxProgress,
        risk: typeof v.risk === "number" ? clampInt(v.risk, 0, maxRisk) : 0,
        maxRisk,
        note: typeof v.note === "string" ? v.note.slice(0, 160) : "",
      };
    }
  }

  const roles: Record<string, RoleRecord> = {};
  if (isPlainRecord(oldState.roles)) {
    for (const [k, v] of Object.entries(oldState.roles)) {
      if (isForbiddenKey(k) || !isPlainRecord(v)) continue;
      const camp: RoleCamp =
        v.camp === "友方" || v.camp === "敌方" || v.camp === "中立" ? v.camp : "中立";
      const hpMax =
        typeof v.hpMax === "number" && Number.isFinite(v.hpMax)
          ? clampInt(v.hpMax, 1, 100_000)
          : undefined;
      const hpCurrent =
        typeof v.hpCurrent === "number" && Number.isFinite(v.hpCurrent)
          ? clampInt(v.hpCurrent, 0, hpMax ?? 100_000)
          : undefined;
      roles[k] = {
        camp,
        panel: typeof v.panel === "string" ? v.panel.slice(0, 80) : "平民",
        ...(hpCurrent !== undefined ? { hpCurrent } : {}),
        ...(hpMax !== undefined ? { hpMax } : {}),
        affinity: typeof v.affinity === "number" ? clampInt(v.affinity, -100, 100) : 0,
        status: typeof v.status === "string" ? v.status.slice(0, 120) : "在场",
      };
    }
  }

  const skills: Record<string, string> = {};
  if (isPlainRecord(oldState.skills)) {
    for (const [k, v] of Object.entries(oldState.skills)) {
      if (isForbiddenKey(k) || typeof v !== "string" || v.trim().length === 0) continue;
      skills[k] = v.slice(0, 180);
    }
  }

  const loreLog: LoreLogEntry[] = [];
  if (Array.isArray(oldState.loreLog)) {
    for (const item of oldState.loreLog.slice(-MAX_LORE_LOG)) {
      if (!isPlainRecord(item)) continue;
      if (typeof item.name === "string" && typeof item.text === "string") {
        loreLog.push({
          name: item.name.slice(0, 60),
          text: item.text.slice(0, 120),
          time: typeof item.time === "string" ? item.time.slice(0, 60) : "",
        });
      }
    }
  }

  const autoBaselineCollapse =
    isPlainRecord(oldState.config) && typeof oldState.config.autoBaselineCollapse === "boolean"
      ? oldState.config.autoBaselineCollapse
      : base.config.autoBaselineCollapse;

  return {
    env,
    protagonistName,
    gold,
    baselineMeters: trimRecordCap(baselineMeters, MAX_BASELINES),
    buffs: trimRecordCap(buffs, MAX_BUFFS),
    tasks: trimRecordCap(tasks, MAX_TASKS),
    roles: trimRecordCap(roles, MAX_ROLES),
    skills: trimRecordCap(skills, MAX_SKILLS),
    loreLog,
    config: { autoBaselineCollapse },
  };
}

function resolveBaselineAliasKey(
  meters: Readonly<Record<string, BaselineMeter>>,
  targetKey: string,
): string {
  if (Object.prototype.hasOwnProperty.call(meters, targetKey)) {
    return targetKey;
  }
  const reqBase = stripBaselineSuffix(targetKey);
  const matches = Object.keys(meters).filter((k) => stripBaselineSuffix(k) === reqBase);
  return matches.length === 1 && matches[0] !== undefined ? matches[0] : targetKey;
}

function reconcileBaselines(
  prevMeters: Readonly<Record<string, BaselineMeter>>,
  nextMeters: Readonly<Record<string, BaselineMeter>>,
  buffs: Record<string, string>,
  autoBaselineCollapse: boolean,
): {
  readonly events: readonly DomainEventInput[];
  readonly cues: readonly StageCue[];
} {
  if (!autoBaselineCollapse) {
    return { events: [], cues: [] };
  }
  const events: DomainEventInput[] = [];
  const cues: StageCue[] = [];
  for (const meter of Object.values(nextMeters)) {
    const crashKey = `${meter.displayName}归零`;
    if (meter.current <= 0) {
      const prevMeter = prevMeters[meter.key];
      const justCrashed = !prevMeter || prevMeter.current > 0;
      if (!(crashKey in buffs)) {
        buffs[crashKey] = "核心底线崩溃·强制失控/退场(负面)";
      }
      if (justCrashed) {
        events.push({
          type: "mvu.baseline.collapsed",
          payload: {
            key: meter.key,
            displayName: meter.displayName,
          },
        });
        cues.push({
          type: "baseline_collapse",
          actors: [meter.displayName],
          deltas: { [meter.key]: 0 },
          tone: "critical",
        });
      }
    } else if (crashKey in buffs) {
      delete buffs[crashKey];
    }
  }
  return { events, cues };
}

function sanitizeBuffMap(rawBuffs: Record<string, string>): Record<string, string> {
  const cleaned: Record<string, string> = {};
  for (const [k, v] of Object.entries(rawBuffs)) {
    if (isForbiddenKey(k)) continue;
    if (isBuffDepletedOrEmpty(v)) continue;
    cleaned[k] = v;
  }
  return trimRecordCap(cleaned, MAX_BUFFS);
}

function isProtagonistAlias(name: string, protagonistName: string): boolean {
  const trimmed = name.trim();
  if (trimmed === "主角") return true;
  const core = parseKeyMeta(trimmed).core;
  const protagCore = parseKeyMeta(protagonistName).core;
  return Boolean(protagCore && (trimmed === protagonistName || core === protagCore));
}

export function reduceMvuBaseStateV2(
  prev: MvuBaseState,
  delta: MvuBaseDelta,
  _ctx?: PluginExecutionContext,
): PluginMutationOutput<MvuBaseState> {
  const nextEnv: EnvState = {
    time:
      delta.env?.time !== undefined && !TIME_PLACEHOLDER_SET.has(delta.env.time.trim())
        ? delta.env.time.trim()
        : prev.env.time,
    location:
      delta.env?.location !== undefined && !TIME_PLACEHOLDER_SET.has(delta.env.location.trim())
        ? sanitizeLocation(delta.env.location)
        : sanitizeLocation(prev.env.location),
    currentGoal:
      delta.env?.currentGoal !== undefined ? delta.env.currentGoal.trim() : prev.env.currentGoal,
    locationNote:
      delta.env?.locationNote !== undefined ? delta.env.locationNote.trim() : prev.env.locationNote,
  };

  const nextProtagonistName =
    delta.protagonistName !== undefined && delta.protagonistName.trim().length > 0
      ? delta.protagonistName.trim()
      : prev.protagonistName;

  let nextGold = prev.gold;
  if (delta.goldSet !== undefined) {
    nextGold = clampInt(delta.goldSet, 0, 100_000_000);
  } else if (delta.goldDelta !== undefined) {
    nextGold = clampInt(prev.gold + delta.goldDelta, 0, 100_000_000);
  }

  const nextBaselines: Record<string, BaselineMeter> = { ...prev.baselineMeters };
  if (delta.baselineMeters) {
    for (const [rawKey, mDelta] of Object.entries(delta.baselineMeters)) {
      if (isForbiddenKey(rawKey)) continue;
      const key = resolveBaselineAliasKey(nextBaselines, rawKey);
      const existing = nextBaselines[key];
      const max =
        mDelta.max !== undefined ? clampInt(mDelta.max, 1, 10_000) : (existing?.max ?? 10);
      let current = existing?.current ?? max;
      if (mDelta.current !== undefined) {
        current = clampInt(mDelta.current, 0, max);
      } else if (mDelta.delta !== undefined) {
        current = clampInt(current + mDelta.delta, 0, max);
      } else {
        current = clampInt(current, 0, max);
      }
      nextBaselines[key] = {
        key,
        displayName: existing?.displayName ?? stripBaselineSuffix(key),
        current,
        max,
      };
    }
  }

  const nextBuffs: Record<string, string> = { ...prev.buffs };
  if (delta.buffsSet) {
    for (const [k, v] of Object.entries(delta.buffsSet)) {
      if (isForbiddenKey(k)) continue;
      if (v === null) {
        const fuzzy = resolveFuzzyKey(nextBuffs, k, false);
        if (fuzzy) delete nextBuffs[fuzzy];
      } else {
        const fuzzy = resolveFuzzyKey(nextBuffs, k, true);
        nextBuffs[fuzzy ?? k] = v;
      }
    }
  }

  const baselineOutcome = reconcileBaselines(
    prev.baselineMeters,
    nextBaselines,
    nextBuffs,
    prev.config.autoBaselineCollapse,
  );

  const nextTasks: Record<string, TaskClockRecord> = { ...prev.tasks };
  if (delta.tasksSet) {
    for (const [k, v] of Object.entries(delta.tasksSet)) {
      if (isForbiddenKey(k)) continue;
      if (v === null) {
        const fuzzy = resolveFuzzyKey(nextTasks, k, false);
        if (fuzzy) delete nextTasks[fuzzy];
        continue;
      }
      const key = resolveFuzzyKey(nextTasks, k, true) ?? k;
      const existing = nextTasks[key];
      const maxProgress =
        v.maxProgress !== undefined
          ? clampInt(v.maxProgress, 1, 100)
          : (existing?.maxProgress ?? 3);
      const maxRisk =
        v.maxRisk !== undefined ? clampInt(v.maxRisk, 1, 100) : (existing?.maxRisk ?? 3);
      const progress =
        v.progress !== undefined
          ? clampInt(v.progress, 0, maxProgress)
          : clampInt((existing?.progress ?? 0) + (v.progressDelta ?? 0), 0, maxProgress);
      const risk =
        v.risk !== undefined
          ? clampInt(v.risk, 0, maxRisk)
          : clampInt((existing?.risk ?? 0) + (v.riskDelta ?? 0), 0, maxRisk);
      nextTasks[key] = {
        progress,
        maxProgress,
        risk,
        maxRisk,
        note: v.note !== undefined ? v.note : (existing?.note ?? ""),
      };
    }
  }

  const nextRoles: Record<string, RoleRecord> = { ...prev.roles };
  if (delta.rolesSet) {
    for (const [k, v] of Object.entries(delta.rolesSet)) {
      if (isForbiddenKey(k)) continue;
      // Guard: protagonist permanently resides in root, never in roles
      if (isProtagonistAlias(k, nextProtagonistName)) continue;
      if (v === null) {
        const fuzzy = resolveFuzzyKey(nextRoles, k, false);
        if (fuzzy) delete nextRoles[fuzzy];
        continue;
      }
      const key = resolveFuzzyKey(nextRoles, k, true) ?? k;
      const existing = nextRoles[key];
      const hpMax = v.hpMax !== undefined ? clampInt(v.hpMax, 1, 100_000) : existing?.hpMax;
      const hpCurrent =
        v.hpCurrent !== undefined
          ? clampInt(v.hpCurrent, 0, hpMax ?? 100_000)
          : existing?.hpCurrent !== undefined && hpMax !== undefined
            ? clampInt(existing.hpCurrent, 0, hpMax)
            : existing?.hpCurrent;
      const affinity =
        v.affinity !== undefined
          ? clampInt(v.affinity, -100, 100)
          : clampInt((existing?.affinity ?? 0) + (v.affinityDelta ?? 0), -100, 100);
      nextRoles[key] = {
        camp: v.camp ?? existing?.camp ?? "中立",
        panel: v.panel ?? existing?.panel ?? "平民",
        ...(hpCurrent !== undefined ? { hpCurrent } : {}),
        ...(hpMax !== undefined ? { hpMax } : {}),
        affinity,
        status: v.status ?? existing?.status ?? "在场",
      };
    }
  }

  const nextSkills: Record<string, string> = { ...prev.skills };
  if (delta.skillsSet) {
    for (const [k, v] of Object.entries(delta.skillsSet)) {
      if (isForbiddenKey(k)) continue;
      if (v === null || v.trim().length === 0) {
        const fuzzy = resolveFuzzyKey(nextSkills, k, false);
        if (fuzzy) delete nextSkills[fuzzy];
      } else {
        const fuzzy = resolveFuzzyKey(nextSkills, k, true);
        nextSkills[fuzzy ?? k] = v;
      }
    }
  }

  const nextLoreLog: LoreLogEntry[] = [...prev.loreLog];
  if (delta.loreAdd && delta.loreAdd.length > 0) {
    for (const entry of delta.loreAdd) {
      nextLoreLog.push({
        name: entry.name,
        text: entry.text,
        time: nextEnv.time,
      });
    }
  }

  const nextState: MvuBaseState = {
    env: nextEnv,
    protagonistName: nextProtagonistName,
    gold: nextGold,
    baselineMeters: trimRecordCap(nextBaselines, MAX_BASELINES),
    buffs: sanitizeBuffMap(nextBuffs),
    tasks: trimRecordCap(nextTasks, MAX_TASKS),
    roles: trimRecordCap(nextRoles, MAX_ROLES),
    skills: trimRecordCap(nextSkills, MAX_SKILLS),
    loreLog: nextLoreLog.slice(-MAX_LORE_LOG),
    config: prev.config,
  };

  return {
    nextState,
    ...(baselineOutcome.events.length > 0 ? { events: baselineOutcome.events } : {}),
    ...(baselineOutcome.cues.length > 0 ? { cues: baselineOutcome.cues } : {}),
  };
}

export function reduceMvuBaseState(
  prev: MvuBaseState,
  delta: MvuBaseDelta,
  _world: WorldDomainSnapshot,
): MvuBaseState {
  const out = reduceMvuBaseStateV2(prev, delta);
  if (out.rejected) {
    return prev;
  }
  return out.nextState;
}

export function handleMvuBaseAction(
  prev: MvuBaseState,
  actionType: string,
  params: Readonly<Record<string, unknown>>,
  _ctx: PluginExecutionContext,
): PluginMutationOutput<MvuBaseState> {
  if (actionType === "adjust_gold") {
    const delta = params.delta;
    if (typeof delta !== "number" || !Number.isFinite(delta)) {
      return { rejected: true, reason: "adjust_gold requires a finite numeric delta" };
    }
    const nextGold = Math.round(prev.gold + delta);
    if (nextGold < 0) {
      return {
        rejected: true,
        reason: `Insufficient gold: have ${prev.gold}, need ${Math.abs(Math.round(delta))}`,
      };
    }
    const reason = typeof params.reason === "string" ? params.reason.trim() : "";
    const fact: ActionFactInput = {
      summary: `Gold ${delta >= 0 ? "+" : ""}${String(Math.round(delta))} -> ${String(nextGold)}${reason ? ` (${reason})` : ""}`,
      tags: ["gold"],
    };
    return {
      nextState: { ...prev, gold: clampInt(nextGold, 0, 100_000_000) },
      actionFacts: [fact],
    };
  }

  if (actionType === "advance_task_clock") {
    const taskId = typeof params.taskId === "string" ? params.taskId.trim() : "";
    if (!taskId || isForbiddenKey(taskId)) {
      return { rejected: true, reason: "advance_task_clock requires a valid taskId" };
    }
    const existing = prev.tasks[taskId];
    if (!existing) {
      return { rejected: true, reason: `Task clock not found: ${taskId}` };
    }
    const progressDelta =
      typeof params.progressDelta === "number" && Number.isFinite(params.progressDelta)
        ? Math.round(params.progressDelta)
        : 0;
    const riskDelta =
      typeof params.riskDelta === "number" && Number.isFinite(params.riskDelta)
        ? Math.round(params.riskDelta)
        : 0;
    const nextTask: TaskClockRecord = {
      ...existing,
      progress: clampInt(existing.progress + progressDelta, 0, existing.maxProgress),
      risk: clampInt(existing.risk + riskDelta, 0, existing.maxRisk),
      note: typeof params.note === "string" ? params.note.slice(0, 160) : existing.note,
    };
    return {
      nextState: {
        ...prev,
        tasks: { ...prev.tasks, [taskId]: nextTask },
      },
      actionFacts: [
        {
          summary: `Task '${taskId}' clock -> 进度:${nextTask.progress}/${nextTask.maxProgress} | 风险:${nextTask.risk}/${nextTask.maxRisk}`,
          tags: ["task_clock"],
        },
      ],
    };
  }

  if (actionType === "adjust_baseline") {
    const rawKey = typeof params.key === "string" ? params.key.trim() : "";
    const delta = params.delta;
    if (!rawKey || isForbiddenKey(rawKey) || typeof delta !== "number" || !Number.isFinite(delta)) {
      return { rejected: true, reason: "adjust_baseline requires valid key and finite delta" };
    }
    const key = resolveBaselineAliasKey(prev.baselineMeters, rawKey);
    const existing = prev.baselineMeters[key];
    if (!existing) {
      return { rejected: true, reason: `Baseline meter not found: ${rawKey}` };
    }
    const nextCurrent = clampInt(existing.current + delta, 0, existing.max);
    const nextBaselines: Record<string, BaselineMeter> = {
      ...prev.baselineMeters,
      [key]: { ...existing, current: nextCurrent },
    };
    const nextBuffs: Record<string, string> = { ...prev.buffs };
    const outcome = reconcileBaselines(
      prev.baselineMeters,
      nextBaselines,
      nextBuffs,
      prev.config.autoBaselineCollapse,
    );
    return {
      nextState: {
        ...prev,
        baselineMeters: nextBaselines,
        buffs: sanitizeBuffMap(nextBuffs),
      },
      ...(outcome.events.length > 0 ? { events: outcome.events } : {}),
      ...(outcome.cues.length > 0 ? { cues: outcome.cues } : {}),
      actionFacts: [
        {
          summary: `Baseline '${existing.displayName}' -> ${nextCurrent}/${existing.max}`,
          tags: ["baseline"],
        },
      ],
    };
  }

  if (actionType === "add_lore") {
    const name = typeof params.name === "string" ? params.name.trim().slice(0, 60) : "";
    const text = typeof params.text === "string" ? params.text.trim().slice(0, 120) : "";
    if (!name || !text) {
      return { rejected: true, reason: "add_lore requires non-empty name and text" };
    }
    const nextLore = [...prev.loreLog, { name, text, time: prev.env.time }].slice(-MAX_LORE_LOG);
    return {
      nextState: { ...prev, loreLog: nextLore },
      actionFacts: [{ summary: `Lore(${name}): ${text}`, tags: ["lore"] }],
    };
  }

  return { rejected: true, reason: `Unsupported mvu-base action: ${actionType}` };
}

export function handleMvuBaseEvent(
  prev: MvuBaseState,
  event: DomainEvent,
  _ctx: PluginExecutionContext,
): PluginMutationOutput<MvuBaseState> {
  if (event.type === "mvu.gold.delta") {
    const delta = event.payload.delta;
    if (typeof delta !== "number" || !Number.isFinite(delta)) {
      return { rejected: true, reason: "mvu.gold.delta requires finite numeric delta" };
    }
    const nextGold = Math.round(prev.gold + delta);
    if (nextGold < 0) {
      return {
        rejected: true,
        reason: `Insufficient gold for transaction: have ${prev.gold}, delta ${Math.round(delta)}`,
      };
    }
    return {
      nextState: { ...prev, gold: clampInt(nextGold, 0, 100_000_000) },
    };
  }

  if (event.type === "mvu.buffs.absorb_damage") {
    const amount = event.payload.amount;
    if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
      return { nextState: prev };
    }
    let remain = Math.round(amount);
    const nextBuffs: Record<string, string> = { ...prev.buffs };
    const brokenVehicles: string[] = [];

    const consumeLayer = (matcher: (v: string) => boolean, isVehicle: boolean): void => {
      for (const [bk, bv] of Object.entries(nextBuffs)) {
        if (remain <= 0) break;
        if (!matcher(bv)) continue;
        const parsed = parseShieldPoints(bv);
        if (!parsed || !Number.isFinite(parsed.value) || parsed.value <= 0) continue;
        if (parsed.value > remain) {
          nextBuffs[bk] = replaceShieldPoints(bv, parsed, parsed.value - remain);
          remain = 0;
        } else {
          remain -= parsed.value;
          delete nextBuffs[bk];
          if (isVehicle) brokenVehicles.push(bk);
        }
      }
    };

    consumeLayer(isOuterShieldBuff, false);
    if (remain > 0) {
      consumeLayer(isVehicleBuff, true);
    }

    const events: DomainEventInput[] =
      brokenVehicles.length > 0
        ? [
            {
              type: "mvu.vehicle.broken",
              payload: { brokenVehicles },
            },
          ]
        : [];

    return {
      nextState: { ...prev, buffs: sanitizeBuffMap(nextBuffs) },
      ...(events.length > 0 ? { events } : {}),
    };
  }

  if (event.type === "combat.closed") {
    const nextBuffs: Record<string, string> = {};
    for (const [bk, bv] of Object.entries(prev.buffs)) {
      if (isWarClearBuff(bv)) continue;
      nextBuffs[bk] = bv;
    }
    const nextRoles: Record<string, RoleRecord> = { ...prev.roles };
    const alliesPayload = event.payload.allies;
    if (isPlainRecord(alliesPayload)) {
      for (const [allyName, allyRaw] of Object.entries(alliesPayload)) {
        if (!isPlainRecord(allyRaw)) continue;
        const roleKey = resolveFuzzyKey(nextRoles, allyName, false);
        if (!roleKey) continue;
        const existing = nextRoles[roleKey];
        if (!existing) continue;
        const curHp =
          typeof allyRaw.hp === "number" && Number.isFinite(allyRaw.hp)
            ? Math.max(0, Math.round(allyRaw.hp))
            : undefined;
        const maxHp =
          typeof allyRaw.maxHp === "number" && Number.isFinite(allyRaw.maxHp)
            ? Math.max(1, Math.round(allyRaw.maxHp))
            : existing.hpMax;
        if (curHp === undefined) continue;
        let nextStatus = existing.status;
        if (curHp <= 0 && !RE_DOWNED_STATUS.test(nextStatus)) {
          nextStatus = "倒地濒死";
        } else if (curHp > 0 && RE_DOWNED_STATUS.test(nextStatus)) {
          nextStatus = "战后负伤";
        }
        nextRoles[roleKey] = {
          ...existing,
          hpCurrent: curHp,
          ...(maxHp !== undefined ? { hpMax: maxHp } : {}),
          status: nextStatus,
        };
      }
    }
    return {
      nextState: {
        ...prev,
        buffs: sanitizeBuffMap(nextBuffs),
        roles: nextRoles,
      },
    };
  }

  if (event.type === "combat.downed") {
    if ("重伤虚弱" in prev.buffs) {
      return { nextState: prev };
    }
    return {
      nextState: {
        ...prev,
        buffs: sanitizeBuffMap({ ...prev.buffs, 重伤虚弱: "全检定-3(负面)" }),
      },
    };
  }

  if (event.type === "combat.rest.long") {
    const nextBuffs: Record<string, string> = {};
    for (const [bk, bv] of Object.entries(prev.buffs)) {
      if (isLongRestClearBuff(bv)) continue;
      nextBuffs[bk] = bv;
    }
    const nextRoles: Record<string, RoleRecord> = { ...prev.roles };
    for (const [rk, rv] of Object.entries(nextRoles)) {
      if (rv.camp !== "友方" || rv.hpMax === undefined) continue;
      const nextStatus = RE_RECOVERABLE_STATUS.test(rv.status) ? "休整完毕" : rv.status;
      nextRoles[rk] = {
        ...rv,
        hpCurrent: rv.hpMax,
        status: nextStatus,
      };
    }
    return {
      nextState: {
        ...prev,
        buffs: sanitizeBuffMap(nextBuffs),
        roles: nextRoles,
      },
    };
  }

  if (event.type === "items.carrier.depleted") {
    const coreName =
      typeof event.payload.coreName === "string" ? event.payload.coreName.trim() : "";
    if (!coreName) {
      return { nextState: prev };
    }
    const nextSkills: Record<string, string> = { ...prev.skills };
    const matchedSkill = resolveFuzzyKey(nextSkills, coreName, false);
    if (matchedSkill) {
      delete nextSkills[matchedSkill];
    }
    const nextBuffs: Record<string, string> = { ...prev.buffs };
    const matchedBuff = resolveFuzzyKey(nextBuffs, coreName, false);
    if (matchedBuff && nextBuffs[matchedBuff] !== undefined && isPermBuff(nextBuffs[matchedBuff])) {
      delete nextBuffs[matchedBuff];
    }
    return {
      nextState: {
        ...prev,
        skills: nextSkills,
        buffs: sanitizeBuffMap(nextBuffs),
      },
    };
  }

  return { nextState: prev };
}
