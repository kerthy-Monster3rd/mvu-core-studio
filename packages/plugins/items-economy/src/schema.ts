type ValidationResult<T> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly reason: string };

export const MAX_INVENTORY_ITEMS = 64;
export const MAX_ARTIFACT_CODEX = 24;

export const DEFAULT_WEAPON = "无(徒手1d4钝击|力或敏)" as const;
export const DEFAULT_ARMOR = "无(基础AC10+敏调)" as const;
export const DEFAULT_LEVEL_UP_SKILL_ITEM =
  "【精良】技能领悟卷轴(领悟或强化1技能)" as const;
export const DEFAULT_LEVEL_UP_STAT_ITEM =
  "【稀有】属性潜能结晶(任意属性+1)" as const;

export type ItemQualityTier = "普通" | "精良" | "稀有" | "史诗" | "传说" | "唯一";

const VALID_QUALITIES: ReadonlySet<string> = new Set([
  "普通",
  "精良",
  "稀有",
  "史诗",
  "传说",
  "唯一"
]);

const FORBIDDEN_KEYS: ReadonlySet<string> = new Set([
  "__proto__",
  "prototype",
  "constructor"
]);

export interface ArtifactCodexEntry {
  readonly name: string;
  readonly quality: ItemQualityTier;
  readonly charges: number;
  readonly maxCharges: number;
  readonly actionCost: string;
  readonly orthogonalTags: readonly string[];
  readonly effect: string;
}

export interface ItemsEconomyConfig {
  readonly defaultWeapon: string;
  readonly defaultArmor: string;
  readonly levelUpSkillItem: string;
  readonly levelUpStatItem: string;
}

export interface ItemsEconomyState {
  readonly inventory: Readonly<Record<string, number>>;
  readonly artifactCodex: Readonly<Record<string, ArtifactCodexEntry>>;
  readonly equippedWeapon: string;
  readonly equippedArmor: string;
  readonly fallbackWalletGold: number;
  readonly config: ItemsEconomyConfig;
}

export interface ArtifactCodexDelta {
  readonly quality?: ItemQualityTier;
  readonly charges?: number;
  readonly chargesDelta?: number;
  readonly maxCharges?: number;
  readonly actionCost?: string;
  readonly orthogonalTags?: readonly string[];
  readonly effect?: string;
}

export interface ItemsEconomyDelta {
  readonly inventoryAdd?: Readonly<Record<string, number>>;
  readonly inventorySet?: Readonly<Record<string, number | null>>;
  readonly artifactCodexSet?: Readonly<Record<string, ArtifactCodexDelta | null>>;
  readonly equippedWeapon?: string;
  readonly equippedArmor?: string;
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

export function isItemQualityTier(value: unknown): value is ItemQualityTier {
  return typeof value === "string" && VALID_QUALITIES.has(value);
}

export function validateItemsEconomyDelta(
  raw: unknown
): ValidationResult<ItemsEconomyDelta> {
  if (!isPlainRecord(raw)) {
    return { ok: false, reason: "items-economy delta must be a plain object" };
  }

  let inventoryAdd: Record<string, number> | undefined;
  if (raw.inventoryAdd !== undefined) {
    if (!isPlainRecord(raw.inventoryAdd)) {
      return { ok: false, reason: "inventoryAdd must be a plain object" };
    }
    const keys = Object.keys(raw.inventoryAdd);
    if (keys.length > MAX_INVENTORY_ITEMS) {
      return { ok: false, reason: `inventoryAdd exceeds cap (${MAX_INVENTORY_ITEMS})` };
    }
    inventoryAdd = {};
    for (const key of keys) {
      if (FORBIDDEN_KEYS.has(key) || key.trim().length === 0 || key.length > 100) {
        return { ok: false, reason: `inventoryAdd has invalid key '${key}'` };
      }
      const r = readInt(raw.inventoryAdd[key], -9999, 9999, `inventoryAdd.${key}`);
      if (!r.ok) return r;
      inventoryAdd[key] = r.value;
    }
  }

  let inventorySet: Record<string, number | null> | undefined;
  if (raw.inventorySet !== undefined) {
    if (!isPlainRecord(raw.inventorySet)) {
      return { ok: false, reason: "inventorySet must be a plain object" };
    }
    const keys = Object.keys(raw.inventorySet);
    if (keys.length > MAX_INVENTORY_ITEMS) {
      return { ok: false, reason: `inventorySet exceeds cap (${MAX_INVENTORY_ITEMS})` };
    }
    inventorySet = {};
    for (const key of keys) {
      if (FORBIDDEN_KEYS.has(key) || key.trim().length === 0 || key.length > 100) {
        return { ok: false, reason: `inventorySet has invalid key '${key}'` };
      }
      const v = raw.inventorySet[key];
      if (v === null) {
        inventorySet[key] = null;
      } else {
        const r = readInt(v, 0, 99999, `inventorySet.${key}`);
        if (!r.ok) return r;
        inventorySet[key] = r.value;
      }
    }
  }

  let artifactCodexSet: Record<string, ArtifactCodexDelta | null> | undefined;
  if (raw.artifactCodexSet !== undefined) {
    if (!isPlainRecord(raw.artifactCodexSet)) {
      return { ok: false, reason: "artifactCodexSet must be a plain object" };
    }
    const keys = Object.keys(raw.artifactCodexSet);
    if (keys.length > MAX_ARTIFACT_CODEX) {
      return { ok: false, reason: `artifactCodexSet exceeds cap (${MAX_ARTIFACT_CODEX})` };
    }
    artifactCodexSet = {};
    for (const key of keys) {
      if (FORBIDDEN_KEYS.has(key) || key.trim().length === 0 || key.length > 80) {
        return { ok: false, reason: `artifactCodexSet has invalid key '${key}'` };
      }
      const v = raw.artifactCodexSet[key];
      if (v === null) {
        artifactCodexSet[key] = null;
        continue;
      }
      if (!isPlainRecord(v)) {
        return { ok: false, reason: `artifactCodexSet.${key} must be an object or null` };
      }
      const entry: {
        quality?: ItemQualityTier;
        charges?: number;
        chargesDelta?: number;
        maxCharges?: number;
        actionCost?: string;
        orthogonalTags?: readonly string[];
        effect?: string;
      } = {};
      if (v.quality !== undefined) {
        if (!isItemQualityTier(v.quality)) {
          return { ok: false, reason: `artifactCodexSet.${key}.quality is invalid` };
        }
        entry.quality = v.quality;
      }
      if (v.charges !== undefined) {
        const r = readInt(v.charges, 0, 999, `artifactCodexSet.${key}.charges`);
        if (!r.ok) return r;
        entry.charges = r.value;
      }
      if (v.chargesDelta !== undefined) {
        const r = readInt(v.chargesDelta, -999, 999, `artifactCodexSet.${key}.chargesDelta`);
        if (!r.ok) return r;
        entry.chargesDelta = r.value;
      }
      if (v.maxCharges !== undefined) {
        const r = readInt(v.maxCharges, 0, 999, `artifactCodexSet.${key}.maxCharges`);
        if (!r.ok) return r;
        entry.maxCharges = r.value;
      }
      if (v.actionCost !== undefined) {
        const r = readString(v.actionCost, 60, `artifactCodexSet.${key}.actionCost`);
        if (!r.ok) return r;
        entry.actionCost = r.value;
      }
      if (v.orthogonalTags !== undefined) {
        if (
          !Array.isArray(v.orthogonalTags) ||
          v.orthogonalTags.length > 6 ||
          !v.orthogonalTags.every(t => typeof t === "string" && t.length <= 20)
        ) {
          return { ok: false, reason: `artifactCodexSet.${key}.orthogonalTags is invalid` };
        }
        entry.orthogonalTags = [...v.orthogonalTags];
      }
      if (v.effect !== undefined) {
        const r = readString(v.effect, 200, `artifactCodexSet.${key}.effect`);
        if (!r.ok) return r;
        entry.effect = r.value;
      }
      artifactCodexSet[key] = entry;
    }
  }

  let equippedWeapon: string | undefined;
  if (raw.equippedWeapon !== undefined) {
    const r = readString(raw.equippedWeapon, 120, "equippedWeapon");
    if (!r.ok) return r;
    equippedWeapon = r.value;
  }

  let equippedArmor: string | undefined;
  if (raw.equippedArmor !== undefined) {
    const r = readString(raw.equippedArmor, 120, "equippedArmor");
    if (!r.ok) return r;
    equippedArmor = r.value;
  }

  return {
    ok: true,
    value: {
      ...(inventoryAdd !== undefined ? { inventoryAdd } : {}),
      ...(inventorySet !== undefined ? { inventorySet } : {}),
      ...(artifactCodexSet !== undefined ? { artifactCodexSet } : {}),
      ...(equippedWeapon !== undefined ? { equippedWeapon } : {}),
      ...(equippedArmor !== undefined ? { equippedArmor } : {})
    }
  };
}
