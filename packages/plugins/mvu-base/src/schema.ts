type ValidationResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly reason: string };
import { isForbiddenKey } from "./tags.js";

export const MAX_BUFFS = 32;
export const MAX_TASKS = 20;
export const MAX_ROLES = 24;
export const MAX_SKILLS = 32;
export const MAX_BASELINES = 8;
export const MAX_LORE_LOG = 20;

export const THREE_AXIS_FORMS = [
  "斩击",
  "穿刺",
  "钝击",
  "射击",
  "弹幕",
  "护盾",
  "治疗",
  "召唤",
  "控制",
  "异变"
] as const;

export const THREE_AXIS_ELEMENTS = [
  "火",
  "冰",
  "雷",
  "毒",
  "光",
  "暗",
  "精神"
] as const;

export const THREE_AXIS_MECHANICS = [
  "AOE",
  "连击",
  "DOT",
  "穿盾真伤"
] as const;

export type RoleCamp = "友方" | "敌方" | "中立";

export interface EnvState {
  readonly time: string;
  readonly location: string;
  readonly currentGoal: string;
  readonly locationNote: string;
}

export interface BaselineMeter {
  readonly key: string;
  readonly displayName: string;
  readonly current: number;
  readonly max: number;
}

export interface TaskClockRecord {
  readonly progress: number;
  readonly maxProgress: number;
  readonly risk: number;
  readonly maxRisk: number;
  readonly note: string;
}

export interface RoleRecord {
  readonly camp: RoleCamp;
  readonly panel: string;
  readonly hpCurrent?: number;
  readonly hpMax?: number;
  readonly affinity: number;
  readonly status: string;
}

export interface LoreLogEntry {
  readonly name: string;
  readonly text: string;
  readonly time: string;
}

export interface MvuBaseConfig {
  readonly autoBaselineCollapse: boolean;
}

export interface MvuBaseState {
  readonly env: EnvState;
  readonly protagonistName: string;
  readonly gold: number;
  readonly baselineMeters: Readonly<Record<string, BaselineMeter>>;
  readonly buffs: Readonly<Record<string, string>>;
  readonly tasks: Readonly<Record<string, TaskClockRecord>>;
  readonly roles: Readonly<Record<string, RoleRecord>>;
  readonly skills: Readonly<Record<string, string>>;
  readonly loreLog: readonly LoreLogEntry[];
  readonly config: MvuBaseConfig;
}

export interface EnvDelta {
  readonly time?: string;
  readonly location?: string;
  readonly currentGoal?: string;
  readonly locationNote?: string;
}

export interface BaselineMeterDelta {
  readonly current?: number;
  readonly delta?: number;
  readonly max?: number;
}

export interface TaskClockDelta {
  readonly progress?: number;
  readonly progressDelta?: number;
  readonly maxProgress?: number;
  readonly risk?: number;
  readonly riskDelta?: number;
  readonly maxRisk?: number;
  readonly note?: string;
}

export interface RoleDelta {
  readonly camp?: RoleCamp;
  readonly panel?: string;
  readonly hpCurrent?: number;
  readonly hpMax?: number;
  readonly affinity?: number;
  readonly affinityDelta?: number;
  readonly status?: string;
}

export interface LoreDeltaItem {
  readonly name: string;
  readonly text: string;
}

export interface MvuBaseDelta {
  readonly env?: EnvDelta;
  readonly protagonistName?: string;
  readonly goldDelta?: number;
  readonly goldSet?: number;
  readonly baselineMeters?: Readonly<Record<string, BaselineMeterDelta>>;
  readonly buffsSet?: Readonly<Record<string, string | null>>;
  readonly tasksSet?: Readonly<Record<string, TaskClockDelta | null>>;
  readonly rolesSet?: Readonly<Record<string, RoleDelta | null>>;
  readonly skillsSet?: Readonly<Record<string, string | null>>;
  readonly loreAdd?: readonly LoreDeltaItem[];
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readBoundedInt(
  value: unknown,
  min: number,
  max: number,
  field: string
): ValidationResult<number> {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return { ok: false, reason: `${field} must be a finite number` };
  }
  const rounded = Math.round(value);
  if (rounded < min || rounded > max) {
    return { ok: false, reason: `${field} out of range [${min}, ${max}]` };
  }
  return { ok: true, value: rounded };
}

function readBoundedString(
  value: unknown,
  maxLen: number,
  field: string
): ValidationResult<string> {
  if (typeof value !== "string") {
    return { ok: false, reason: `${field} must be a string` };
  }
  if (value.length > maxLen) {
    return { ok: false, reason: `${field} exceeds max length ${maxLen}` };
  }
  return { ok: true, value };
}

function validateSafeKeys(
  rec: Record<string, unknown>,
  maxEntries: number,
  field: string
): string | null {
  const keys = Object.keys(rec);
  if (keys.length > maxEntries) {
    return `${field} exceeds max entries (${maxEntries})`;
  }
  for (const key of keys) {
    if (isForbiddenKey(key) || key.trim().length === 0 || key.length > 80) {
      return `${field} contains invalid or forbidden key '${key}'`;
    }
  }
  return null;
}

export function validateMvuBaseDelta(raw: unknown): ValidationResult<MvuBaseDelta> {
  if (!isPlainRecord(raw)) {
    return { ok: false, reason: "mvu-base delta must be a plain object" };
  }

  let env: EnvDelta | undefined;
  if (raw.env !== undefined) {
    if (!isPlainRecord(raw.env)) {
      return { ok: false, reason: "env must be a plain object" };
    }
    const nextEnv: {
      time?: string;
      location?: string;
      currentGoal?: string;
      locationNote?: string;
    } = {};
    for (const k of ["time", "location", "currentGoal", "locationNote"] as const) {
      if (raw.env[k] !== undefined) {
        const res = readBoundedString(raw.env[k], 160, `env.${k}`);
        if (!res.ok) return res;
        nextEnv[k] = res.value;
      }
    }
    env = nextEnv;
  }

  let protagonistName: string | undefined;
  if (raw.protagonistName !== undefined) {
    const res = readBoundedString(raw.protagonistName, 60, "protagonistName");
    if (!res.ok) return res;
    protagonistName = res.value;
  }

  let goldDelta: number | undefined;
  if (raw.goldDelta !== undefined) {
    const res = readBoundedInt(raw.goldDelta, -1_000_000, 1_000_000, "goldDelta");
    if (!res.ok) return res;
    goldDelta = res.value;
  }

  let goldSet: number | undefined;
  if (raw.goldSet !== undefined) {
    const res = readBoundedInt(raw.goldSet, 0, 100_000_000, "goldSet");
    if (!res.ok) return res;
    goldSet = res.value;
  }

  let baselineMeters: Record<string, BaselineMeterDelta> | undefined;
  if (raw.baselineMeters !== undefined) {
    if (!isPlainRecord(raw.baselineMeters)) {
      return { ok: false, reason: "baselineMeters must be a plain object" };
    }
    const keyErr = validateSafeKeys(raw.baselineMeters, MAX_BASELINES, "baselineMeters");
    if (keyErr) return { ok: false, reason: keyErr };
    baselineMeters = {};
    for (const [k, v] of Object.entries(raw.baselineMeters)) {
      if (!isPlainRecord(v)) {
        return { ok: false, reason: `baselineMeters.${k} must be an object` };
      }
      const entry: { current?: number; delta?: number; max?: number } = {};
      if (v.current !== undefined) {
        const r = readBoundedInt(v.current, 0, 10_000, `baselineMeters.${k}.current`);
        if (!r.ok) return r;
        entry.current = r.value;
      }
      if (v.delta !== undefined) {
        const r = readBoundedInt(v.delta, -10_000, 10_000, `baselineMeters.${k}.delta`);
        if (!r.ok) return r;
        entry.delta = r.value;
      }
      if (v.max !== undefined) {
        const r = readBoundedInt(v.max, 1, 10_000, `baselineMeters.${k}.max`);
        if (!r.ok) return r;
        entry.max = r.value;
      }
      baselineMeters[k] = entry;
    }
  }

  let buffsSet: Record<string, string | null> | undefined;
  if (raw.buffsSet !== undefined) {
    if (!isPlainRecord(raw.buffsSet)) {
      return { ok: false, reason: "buffsSet must be a plain object" };
    }
    const keyErr = validateSafeKeys(raw.buffsSet, MAX_BUFFS, "buffsSet");
    if (keyErr) return { ok: false, reason: keyErr };
    buffsSet = {};
    for (const [k, v] of Object.entries(raw.buffsSet)) {
      if (v === null) {
        buffsSet[k] = null;
      } else {
        const r = readBoundedString(v, 180, `buffsSet.${k}`);
        if (!r.ok) return r;
        buffsSet[k] = r.value;
      }
    }
  }

  let tasksSet: Record<string, TaskClockDelta | null> | undefined;
  if (raw.tasksSet !== undefined) {
    if (!isPlainRecord(raw.tasksSet)) {
      return { ok: false, reason: "tasksSet must be a plain object" };
    }
    const keyErr = validateSafeKeys(raw.tasksSet, MAX_TASKS, "tasksSet");
    if (keyErr) return { ok: false, reason: keyErr };
    tasksSet = {};
    for (const [k, v] of Object.entries(raw.tasksSet)) {
      if (v === null) {
        tasksSet[k] = null;
        continue;
      }
      if (!isPlainRecord(v)) {
        return { ok: false, reason: `tasksSet.${k} must be an object or null` };
      }
      const entry: {
        progress?: number;
        progressDelta?: number;
        maxProgress?: number;
        risk?: number;
        riskDelta?: number;
        maxRisk?: number;
        note?: string;
      } = {};
      if (v.progress !== undefined) {
        const r = readBoundedInt(v.progress, 0, 100, `tasksSet.${k}.progress`);
        if (!r.ok) return r;
        entry.progress = r.value;
      }
      if (v.progressDelta !== undefined) {
        const r = readBoundedInt(v.progressDelta, -100, 100, `tasksSet.${k}.progressDelta`);
        if (!r.ok) return r;
        entry.progressDelta = r.value;
      }
      if (v.maxProgress !== undefined) {
        const r = readBoundedInt(v.maxProgress, 1, 100, `tasksSet.${k}.maxProgress`);
        if (!r.ok) return r;
        entry.maxProgress = r.value;
      }
      if (v.risk !== undefined) {
        const r = readBoundedInt(v.risk, 0, 100, `tasksSet.${k}.risk`);
        if (!r.ok) return r;
        entry.risk = r.value;
      }
      if (v.riskDelta !== undefined) {
        const r = readBoundedInt(v.riskDelta, -100, 100, `tasksSet.${k}.riskDelta`);
        if (!r.ok) return r;
        entry.riskDelta = r.value;
      }
      if (v.maxRisk !== undefined) {
        const r = readBoundedInt(v.maxRisk, 1, 100, `tasksSet.${k}.maxRisk`);
        if (!r.ok) return r;
        entry.maxRisk = r.value;
      }
      if (v.note !== undefined) {
        const r = readBoundedString(v.note, 160, `tasksSet.${k}.note`);
        if (!r.ok) return r;
        entry.note = r.value;
      }
      tasksSet[k] = entry;
    }
  }

  let rolesSet: Record<string, RoleDelta | null> | undefined;
  if (raw.rolesSet !== undefined) {
    if (!isPlainRecord(raw.rolesSet)) {
      return { ok: false, reason: "rolesSet must be a plain object" };
    }
    const keyErr = validateSafeKeys(raw.rolesSet, MAX_ROLES, "rolesSet");
    if (keyErr) return { ok: false, reason: keyErr };
    rolesSet = {};
    for (const [k, v] of Object.entries(raw.rolesSet)) {
      if (v === null) {
        rolesSet[k] = null;
        continue;
      }
      if (!isPlainRecord(v)) {
        return { ok: false, reason: `rolesSet.${k} must be an object or null` };
      }
      const entry: {
        camp?: RoleCamp;
        panel?: string;
        hpCurrent?: number;
        hpMax?: number;
        affinity?: number;
        affinityDelta?: number;
        status?: string;
      } = {};
      if (v.camp !== undefined) {
        if (v.camp !== "友方" && v.camp !== "敌方" && v.camp !== "中立") {
          return { ok: false, reason: `rolesSet.${k}.camp must be 友方|敌方|中立` };
        }
        entry.camp = v.camp;
      }
      if (v.panel !== undefined) {
        const r = readBoundedString(v.panel, 80, `rolesSet.${k}.panel`);
        if (!r.ok) return r;
        entry.panel = r.value;
      }
      if (v.hpCurrent !== undefined) {
        const r = readBoundedInt(v.hpCurrent, 0, 100_000, `rolesSet.${k}.hpCurrent`);
        if (!r.ok) return r;
        entry.hpCurrent = r.value;
      }
      if (v.hpMax !== undefined) {
        const r = readBoundedInt(v.hpMax, 1, 100_000, `rolesSet.${k}.hpMax`);
        if (!r.ok) return r;
        entry.hpMax = r.value;
      }
      if (v.affinity !== undefined) {
        const r = readBoundedInt(v.affinity, -100, 100, `rolesSet.${k}.affinity`);
        if (!r.ok) return r;
        entry.affinity = r.value;
      }
      if (v.affinityDelta !== undefined) {
        const r = readBoundedInt(v.affinityDelta, -100, 100, `rolesSet.${k}.affinityDelta`);
        if (!r.ok) return r;
        entry.affinityDelta = r.value;
      }
      if (v.status !== undefined) {
        const r = readBoundedString(v.status, 120, `rolesSet.${k}.status`);
        if (!r.ok) return r;
        entry.status = r.value;
      }
      rolesSet[k] = entry;
    }
  }

  let skillsSet: Record<string, string | null> | undefined;
  if (raw.skillsSet !== undefined) {
    if (!isPlainRecord(raw.skillsSet)) {
      return { ok: false, reason: "skillsSet must be a plain object" };
    }
    const keyErr = validateSafeKeys(raw.skillsSet, MAX_SKILLS, "skillsSet");
    if (keyErr) return { ok: false, reason: keyErr };
    skillsSet = {};
    for (const [k, v] of Object.entries(raw.skillsSet)) {
      if (v === null) {
        skillsSet[k] = null;
      } else {
        const r = readBoundedString(v, 180, `skillsSet.${k}`);
        if (!r.ok) return r;
        skillsSet[k] = r.value;
      }
    }
  }

  let loreAdd: LoreDeltaItem[] | undefined;
  if (raw.loreAdd !== undefined) {
    if (!Array.isArray(raw.loreAdd) || raw.loreAdd.length > 8) {
      return { ok: false, reason: "loreAdd must be an array of at most 8 entries" };
    }
    loreAdd = [];
    for (let i = 0; i < raw.loreAdd.length; i++) {
      const item = raw.loreAdd[i];
      if (!isPlainRecord(item)) {
        return { ok: false, reason: `loreAdd[${i}] must be an object` };
      }
      const nameRes = readBoundedString(item.name, 60, `loreAdd[${i}].name`);
      if (!nameRes.ok || nameRes.value.trim().length === 0) {
        return { ok: false, reason: `loreAdd[${i}].name must be a non-empty string` };
      }
      const textRes = readBoundedString(item.text, 120, `loreAdd[${i}].text`);
      if (!textRes.ok || textRes.value.trim().length === 0) {
        return { ok: false, reason: `loreAdd[${i}].text must be a non-empty string` };
      }
      loreAdd.push({ name: nameRes.value.trim(), text: textRes.value.trim() });
    }
  }

  return {
    ok: true,
    value: {
      ...(env !== undefined ? { env } : {}),
      ...(protagonistName !== undefined ? { protagonistName } : {}),
      ...(goldDelta !== undefined ? { goldDelta } : {}),
      ...(goldSet !== undefined ? { goldSet } : {}),
      ...(baselineMeters !== undefined ? { baselineMeters } : {}),
      ...(buffsSet !== undefined ? { buffsSet } : {}),
      ...(tasksSet !== undefined ? { tasksSet } : {}),
      ...(rolesSet !== undefined ? { rolesSet } : {}),
      ...(skillsSet !== undefined ? { skillsSet } : {}),
      ...(loreAdd !== undefined ? { loreAdd } : {})
    }
  };
}
