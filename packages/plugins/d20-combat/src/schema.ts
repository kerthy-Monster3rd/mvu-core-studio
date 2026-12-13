type ValidationResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly reason: string };

export const MAX_COMBAT_ALLIES = 2;
export const MAX_COMBAT_ENEMIES = 12;

export const DEFAULT_WEAPON = "无(徒手1d4钝击|力或敏)" as const;
export const DEFAULT_ARMOR = "无(基础AC10+敏调)" as const;

const FORBIDDEN_KEYS: ReadonlySet<string> = new Set([
  "__proto__",
  "prototype",
  "constructor"
]);

export interface D20Attributes {
  readonly str: number;
  readonly dex: number;
  readonly con: number;
  readonly int: number;
  readonly wis: number;
  readonly cha: number;
}

export interface CombatUnit {
  readonly name: string;
  readonly hp: number;
  readonly maxHp: number;
  readonly ac: number;
  readonly dc: number;
  readonly action: string;
  readonly status: string;
  readonly count?: number;
  readonly maxCount?: number;
  readonly isConstruct?: boolean;
}

export type InitiativeOwner = "player" | "enemy" | "none";

export interface CombatEncounter {
  readonly active: boolean;
  readonly round: number;
  readonly initiativeOwner: InitiativeOwner;
  readonly allies: Readonly<Record<string, CombatUnit>>;
  readonly enemies: Readonly<Record<string, CombatUnit>>;
}

export interface ExpCurveRow {
  readonly lvl: number;
  readonly exp: number;
  readonly pb: number;
}

export interface D20CombatConfig {
  readonly autoCalcAC: boolean;
  readonly autoCalcDC: boolean;
  readonly autoCalcConHp: boolean;
  readonly autoLevelUp: boolean;
  readonly autoCombatClose: boolean;
  readonly autoSwarmState: boolean;
  readonly autoSyncPB: boolean;
  readonly autoDefaultEquipFill: boolean;
  readonly autoEnemyZeroPrune: boolean;
  readonly autoProtagonistZeroDown: boolean;
  readonly autoRestFormula: boolean;
  readonly protagonistMinHP: number;
  readonly defaultWeapon: string;
  readonly defaultArmor: string;
  readonly defaultRoleTitle: string;
}

export interface D20CombatState {
  readonly roleTitle: string;
  readonly level: number;
  readonly pb: number;
  readonly exp: number;
  readonly hp: number;
  readonly maxHp: number;
  readonly mp: number;
  readonly maxMp: number;
  readonly ac: number;
  readonly dc: number;
  readonly weapon: string;
  readonly armor: string;
  readonly attributes: D20Attributes;
  readonly encounter: CombatEncounter;
  readonly config: D20CombatConfig;
}

export interface CombatUnitDelta {
  readonly hp?: number;
  readonly hpDelta?: number;
  readonly maxHp?: number;
  readonly ac?: number;
  readonly dc?: number;
  readonly action?: string;
  readonly status?: string;
  readonly count?: number;
  readonly maxCount?: number;
  readonly isConstruct?: boolean;
}

export interface D20CombatDelta {
  readonly damage?: number;
  readonly bypassShield?: boolean;
  readonly heal?: number;
  readonly hpDelta?: number;
  readonly mpDelta?: number;
  readonly mpSet?: number;
  readonly expDelta?: number;
  readonly pbSet?: number;
  readonly roleTitle?: string;
  readonly weapon?: string;
  readonly armor?: string;
  readonly attributes?: Partial<D20Attributes>;
  readonly rest?: {
    readonly mode: "short" | "long";
    readonly explicitRoll?: number;
  };
  readonly encounter?: {
    readonly active?: boolean;
    readonly round?: number;
    readonly initiativeOwner?: InitiativeOwner;
    readonly alliesSet?: Readonly<Record<string, CombatUnitDelta | null>>;
    readonly enemiesSet?: Readonly<Record<string, CombatUnitDelta | null>>;
    readonly clear?: boolean;
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readInt(
  value: unknown,
  min: number,
  max: number,
  field: string
): ValidationResult<number> {
  if (typeof value !== "number" || !Number.isFinite(value)) {
    return { ok: false, reason: `${field} must be a finite number` };
  }
  const n = Math.round(value);
  if (n < min || n > max) {
    return { ok: false, reason: `${field} out of range [${min}, ${max}]` };
  }
  return { ok: true, value: n };
}

function readString(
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

function validateUnitMap(
  raw: unknown,
  cap: number,
  field: string
): ValidationResult<Readonly<Record<string, CombatUnitDelta | null>>> {
  if (!isPlainRecord(raw)) {
    return { ok: false, reason: `${field} must be a plain object` };
  }
  const keys = Object.keys(raw);
  if (keys.length > cap) {
    return { ok: false, reason: `${field} exceeds cap (${cap})` };
  }
  const out: Record<string, CombatUnitDelta | null> = {};
  for (const key of keys) {
    if (FORBIDDEN_KEYS.has(key) || key.trim().length === 0 || key.length > 60) {
      return { ok: false, reason: `${field} has invalid key '${key}'` };
    }
    const v = raw[key];
    if (v === null) {
      out[key] = null;
      continue;
    }
    if (!isPlainRecord(v)) {
      return { ok: false, reason: `${field}.${key} must be an object or null` };
    }
    const entry: {
      hp?: number;
      hpDelta?: number;
      maxHp?: number;
      ac?: number;
      dc?: number;
      action?: string;
      status?: string;
      count?: number;
      maxCount?: number;
      isConstruct?: boolean;
    } = {};
    if (v.hp !== undefined) {
      const r = readInt(v.hp, 0, 100_000, `${field}.${key}.hp`);
      if (!r.ok) return r;
      entry.hp = r.value;
    }
    if (v.hpDelta !== undefined) {
      const r = readInt(v.hpDelta, -100_000, 100_000, `${field}.${key}.hpDelta`);
      if (!r.ok) return r;
      entry.hpDelta = r.value;
    }
    if (v.maxHp !== undefined) {
      const r = readInt(v.maxHp, 1, 100_000, `${field}.${key}.maxHp`);
      if (!r.ok) return r;
      entry.maxHp = r.value;
    }
    if (v.ac !== undefined) {
      const r = readInt(v.ac, 0, 60, `${field}.${key}.ac`);
      if (!r.ok) return r;
      entry.ac = r.value;
    }
    if (v.dc !== undefined) {
      const r = readInt(v.dc, 0, 60, `${field}.${key}.dc`);
      if (!r.ok) return r;
      entry.dc = r.value;
    }
    if (v.action !== undefined) {
      const r = readString(v.action, 140, `${field}.${key}.action`);
      if (!r.ok) return r;
      entry.action = r.value;
    }
    if (v.status !== undefined) {
      const r = readString(v.status, 100, `${field}.${key}.status`);
      if (!r.ok) return r;
      entry.status = r.value;
    }
    if (v.count !== undefined) {
      const r = readInt(v.count, 0, 999, `${field}.${key}.count`);
      if (!r.ok) return r;
      entry.count = r.value;
    }
    if (v.maxCount !== undefined) {
      const r = readInt(v.maxCount, 1, 999, `${field}.${key}.maxCount`);
      if (!r.ok) return r;
      entry.maxCount = r.value;
    }
    if (v.isConstruct !== undefined) {
      if (typeof v.isConstruct !== "boolean") {
        return { ok: false, reason: `${field}.${key}.isConstruct must be boolean` };
      }
      entry.isConstruct = v.isConstruct;
    }
    out[key] = entry;
  }
  return { ok: true, value: out };
}

export function validateD20CombatDelta(raw: unknown): ValidationResult<D20CombatDelta> {
  if (!isPlainRecord(raw)) {
    return { ok: false, reason: "d20-combat delta must be a plain object" };
  }

  let damage: number | undefined;
  if (raw.damage !== undefined) {
    const r = readInt(raw.damage, 0, 100_000, "damage");
    if (!r.ok) return r;
    damage = r.value;
  }

  let bypassShield: boolean | undefined;
  if (raw.bypassShield !== undefined) {
    if (typeof raw.bypassShield !== "boolean") {
      return { ok: false, reason: "bypassShield must be a boolean" };
    }
    bypassShield = raw.bypassShield;
  }

  let heal: number | undefined;
  if (raw.heal !== undefined) {
    const r = readInt(raw.heal, 0, 100_000, "heal");
    if (!r.ok) return r;
    heal = r.value;
  }

  let hpDelta: number | undefined;
  if (raw.hpDelta !== undefined) {
    const r = readInt(raw.hpDelta, -100_000, 100_000, "hpDelta");
    if (!r.ok) return r;
    hpDelta = r.value;
  }

  let mpDelta: number | undefined;
  if (raw.mpDelta !== undefined) {
    const r = readInt(raw.mpDelta, -10_000, 10_000, "mpDelta");
    if (!r.ok) return r;
    mpDelta = r.value;
  }

  let mpSet: number | undefined;
  if (raw.mpSet !== undefined) {
    const r = readInt(raw.mpSet, 0, 10_000, "mpSet");
    if (!r.ok) return r;
    mpSet = r.value;
  }

  let expDelta: number | undefined;
  if (raw.expDelta !== undefined) {
    const r = readInt(raw.expDelta, 0, 500_000, "expDelta");
    if (!r.ok) return r;
    expDelta = r.value;
  }

  let pbSet: number | undefined;
  if (raw.pbSet !== undefined) {
    const r = readInt(raw.pbSet, 0, 20, "pbSet");
    if (!r.ok) return r;
    pbSet = r.value;
  }

  let roleTitle: string | undefined;
  if (raw.roleTitle !== undefined) {
    const r = readString(raw.roleTitle, 60, "roleTitle");
    if (!r.ok) return r;
    roleTitle = r.value;
  }

  let weapon: string | undefined;
  if (raw.weapon !== undefined) {
    const r = readString(raw.weapon, 120, "weapon");
    if (!r.ok) return r;
    weapon = r.value;
  }

  let armor: string | undefined;
  if (raw.armor !== undefined) {
    const r = readString(raw.armor, 120, "armor");
    if (!r.ok) return r;
    armor = r.value;
  }

  let attributes: Partial<D20Attributes> | undefined;
  if (raw.attributes !== undefined) {
    if (!isPlainRecord(raw.attributes)) {
      return { ok: false, reason: "attributes must be a plain object" };
    }
    const nextAttr: {
      str?: number;
      dex?: number;
      con?: number;
      int?: number;
      wis?: number;
      cha?: number;
    } = {};
    for (const k of ["str", "dex", "con", "int", "wis", "cha"] as const) {
      if (raw.attributes[k] !== undefined) {
        const r = readInt(raw.attributes[k], 1, 30, `attributes.${k}`);
        if (!r.ok) return r;
        nextAttr[k] = r.value;
      }
    }
    attributes = nextAttr;
  }

  let rest: { readonly mode: "short" | "long"; readonly explicitRoll?: number } | undefined;
  if (raw.rest !== undefined) {
    if (!isPlainRecord(raw.rest)) {
      return { ok: false, reason: "rest must be an object" };
    }
    if (raw.rest.mode !== "short" && raw.rest.mode !== "long") {
      return { ok: false, reason: "rest.mode must be 'short' or 'long'" };
    }
    let explicitRoll: number | undefined;
    if (raw.rest.explicitRoll !== undefined) {
      const r = readInt(raw.rest.explicitRoll, 1, 6, "rest.explicitRoll");
      if (!r.ok) return r;
      explicitRoll = r.value;
    }
    rest = {
      mode: raw.rest.mode,
      ...(explicitRoll !== undefined ? { explicitRoll } : {})
    };
  }

  let encounter: D20CombatDelta["encounter"];
  if (raw.encounter !== undefined) {
    if (!isPlainRecord(raw.encounter)) {
      return { ok: false, reason: "encounter must be an object" };
    }
    const nextEnc: {
      active?: boolean;
      round?: number;
      initiativeOwner?: InitiativeOwner;
      alliesSet?: Readonly<Record<string, CombatUnitDelta | null>>;
      enemiesSet?: Readonly<Record<string, CombatUnitDelta | null>>;
      clear?: boolean;
    } = {};
    if (raw.encounter.active !== undefined) {
      if (typeof raw.encounter.active !== "boolean") {
        return { ok: false, reason: "encounter.active must be boolean" };
      }
      nextEnc.active = raw.encounter.active;
    }
    if (raw.encounter.round !== undefined) {
      const r = readInt(raw.encounter.round, 0, 999, "encounter.round");
      if (!r.ok) return r;
      nextEnc.round = r.value;
    }
    if (raw.encounter.initiativeOwner !== undefined) {
      const io = raw.encounter.initiativeOwner;
      if (io !== "player" && io !== "enemy" && io !== "none") {
        return { ok: false, reason: "encounter.initiativeOwner must be player|enemy|none" };
      }
      nextEnc.initiativeOwner = io;
    }
    if (raw.encounter.alliesSet !== undefined) {
      const r = validateUnitMap(raw.encounter.alliesSet, MAX_COMBAT_ALLIES, "encounter.alliesSet");
      if (!r.ok) return r;
      nextEnc.alliesSet = r.value;
    }
    if (raw.encounter.enemiesSet !== undefined) {
      const r = validateUnitMap(
        raw.encounter.enemiesSet,
        MAX_COMBAT_ENEMIES,
        "encounter.enemiesSet"
      );
      if (!r.ok) return r;
      nextEnc.enemiesSet = r.value;
    }
    if (raw.encounter.clear !== undefined) {
      if (typeof raw.encounter.clear !== "boolean") {
        return { ok: false, reason: "encounter.clear must be boolean" };
      }
      nextEnc.clear = raw.encounter.clear;
    }
    encounter = nextEnc;
  }

  return {
    ok: true,
    value: {
      ...(damage !== undefined ? { damage } : {}),
      ...(bypassShield !== undefined ? { bypassShield } : {}),
      ...(heal !== undefined ? { heal } : {}),
      ...(hpDelta !== undefined ? { hpDelta } : {}),
      ...(mpDelta !== undefined ? { mpDelta } : {}),
      ...(mpSet !== undefined ? { mpSet } : {}),
      ...(expDelta !== undefined ? { expDelta } : {}),
      ...(pbSet !== undefined ? { pbSet } : {}),
      ...(roleTitle !== undefined ? { roleTitle } : {}),
      ...(weapon !== undefined ? { weapon } : {}),
      ...(armor !== undefined ? { armor } : {}),
      ...(attributes !== undefined ? { attributes } : {}),
      ...(rest !== undefined ? { rest } : {}),
      ...(encounter !== undefined ? { encounter } : {})
    }
  };
}
