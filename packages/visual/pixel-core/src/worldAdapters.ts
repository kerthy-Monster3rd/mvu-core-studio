import { isRecord } from "./palettes.js";
import type { CqRig, Hd2dPalette, ToneKey } from "./types.js";

export interface WorldSemanticRule {
  readonly id: string;
  readonly re: RegExp;
  readonly form?: string;
  readonly weaponKey?: string;
  readonly trajectory?: string;
  readonly material?: string;
  readonly cadence?: string;
  readonly toneKey?: ToneKey;
  readonly topology?: string;
}

export interface WorldPackAssetEntry {
  readonly id: string;
  readonly label: string;
  readonly name?: string;
  readonly matchRegex: string;
  readonly toneKey: ToneKey;
  readonly rig: CqRig;
  readonly mode?: "self_apply" | "field_deploy" | "thrown_attack";
  readonly parentWeaponKey?: string;
  readonly motionPreset?: string;
  readonly autoRoute?: boolean;
  readonly role?: "trajectory" | "impact" | "material_overlay";
  readonly anchor?: "attacker" | "target" | "projectile" | "fullscreen";
  readonly form?: string;
  readonly elem?: string;
}

export interface WorldAdapterPack {
  readonly id: string;
  readonly label: string;
  readonly allowedWindups?: readonly string[];
  readonly allowedTrajectories?: readonly string[];
  readonly allowedMaterials?: readonly string[];
  readonly allowedImpacts?: readonly string[];
  readonly allowedAftermaths?: readonly string[];
  readonly semanticRules?: readonly WorldSemanticRule[];
  readonly palettePatch?: Partial<Hd2dPalette> | null;
  readonly paletteOverride?: (pal: Hd2dPalette) => Hd2dPalette;
  readonly items?: readonly WorldPackAssetEntry[];
  readonly weaponVariants?: readonly WorldPackAssetEntry[];
  readonly vfx?: readonly WorldPackAssetEntry[];
  readonly onUnload?: () => void;
}

export interface WorldEnvelope {
  readonly allowedWindups: readonly string[] | null;
  readonly allowedTrajectories: readonly string[] | null;
  readonly allowedMaterials: readonly string[] | null;
  readonly allowedImpacts: readonly string[] | null;
  readonly allowedAftermaths: readonly string[] | null;
  readonly semanticRules: readonly WorldSemanticRule[];
  readonly hasFantasy: boolean;
}

export interface CustomTrajectoryHook {
  readonly id: string;
  readonly label: string;
  readonly draw: (...args: readonly unknown[]) => unknown;
  readonly ownerPackId: string;
}

export interface CustomMaterialHook {
  readonly id: string;
  readonly label: string;
  readonly toneKey: ToneKey;
  readonly overlay: (...args: readonly unknown[]) => unknown;
  readonly ownerPackId: string;
}

export interface NormalizedWorldPackV2 {
  readonly schema: "MVU_WORLD_PACK_V2";
  readonly packId: string;
  readonly label: string;
  readonly description: string;
  readonly enabled: boolean;
  readonly updatedAt: number;
  readonly items: Record<string, WorldPackAssetEntry>;
  readonly weaponVariants: Record<string, WorldPackAssetEntry>;
  readonly vfx: Record<string, WorldPackAssetEntry>;
}

const FANTASY_MATERIALS = new Set([
  "thermal_flame",
  "cryo_shard",
  "voltaic_arc",
  "holy_light",
  "shadow_void",
]);

export const BUILTIN_WORLD_PACKS: readonly WorldAdapterPack[] = Object.freeze([
  {
    id: "realistic",
    label: "纯写实",
    allowedWindups: ["stance_brace", "reticle_lock", "converge", "pulse_charge", "aura_ring"],
    allowedTrajectories: [
      "close_slash",
      "cross_slash",
      "linear_thrust",
      "rapier_thrust",
      "point_burst",
      "hammer_smash",
      "arrow_shot",
      "crossbow_bolt",
      "ballistic_scatter",
      "arrow_volley",
      "arc_lob",
      "sky_drop",
      "tether_lash",
      "wrap_shield",
      "support_beam",
      "status_seal",
    ],
    allowedMaterials: ["steel", "kinetic_shock", "thermal_smoke", "caustic_mist"],
    allowedImpacts: ["cross_star", "shock_ring", "flame_spire", "toxic_bloom", "none"],
    allowedAftermaths: ["sparks_chips", "dust_debris", "embers_smoke", "shock_motes", "acid_drip"],
    semanticRules: [],
    palettePatch: null,
  },
  {
    id: "fantasy",
    label: "原生西幻",
    allowedWindups: ["converge", "sky_rift", "pulse_charge", "aura_ring", "stance_brace"],
    allowedTrajectories: [
      "arcane_bolt",
      "multi_beam",
      "chain_zigzag",
      "shadow_rend",
      "close_slash",
      "linear_thrust",
      "hammer_smash",
      "arrow_shot",
      "wrap_shield",
      "support_beam",
      "status_seal",
    ],
    allowedMaterials: [
      "steel",
      "thermal_flame",
      "cryo_shard",
      "voltaic_arc",
      "caustic_mist",
      "holy_light",
      "shadow_void",
    ],
    allowedImpacts: [
      "cross_star",
      "shock_ring",
      "flame_spire",
      "prism_shatter",
      "arc_web",
      "toxic_bloom",
      "shadow_rift",
      "none",
    ],
    allowedAftermaths: [
      "sparks_chips",
      "dust_debris",
      "embers_smoke",
      "crystal_shards",
      "acid_drip",
      "shock_motes",
    ],
    semanticRules: [],
    palettePatch: null,
  },
  {
    id: "alchemy_ext",
    label: "炼金火器",
    allowedWindups: ["reticle_lock", "converge", "pulse_charge"],
    allowedTrajectories: [
      "arc_lob",
      "ballistic_scatter",
      "tether_lash",
      "hammer_smash",
      "wrap_shield",
    ],
    allowedMaterials: ["steel", "thermal_smoke", "caustic_mist", "thermal_flame"],
    allowedImpacts: ["flame_spire", "toxic_bloom", "shock_ring"],
    allowedAftermaths: ["embers_smoke", "acid_drip", "sparks_chips"],
    semanticRules: [
      {
        id: "ext_alch_bomb",
        re: /炼金弹|炼金瓶|炼金炸弹|火药瓶/,
        form: "弹幕",
        weaponKey: "barrage_thrown",
        trajectory: "arc_lob",
        material: "caustic_mist",
        cadence: "delayed_burst",
        toneKey: "GREEN",
        topology: "attack",
      },
      {
        id: "ext_flail",
        re: /链锤|流星锤|铁链重锤/,
        form: "控制",
        weaponKey: "ctrl_tether",
        trajectory: "tether_lash",
        material: "steel",
        cadence: "standard",
        toneKey: "GOLD",
        topology: "attack",
      },
    ],
    palettePatch: null,
  },
]);

export interface WorldAdapterRegistry {
  register(id: string, pack: Omit<WorldAdapterPack, "id"> & { id?: string }): boolean;
  unregister(id: string): boolean;
  setEnabledPacks(ids: readonly string[]): string[];
  enablePack(id: string): boolean;
  disablePack(id: string): boolean;
  togglePack(id: string): boolean;
  getEnabledPackIds(): string[];
  getEnabledPacks(overrideIds?: readonly string[]): WorldAdapterPack[];
  composeEnvelope(overrideIds?: readonly string[]): WorldEnvelope;
  list(): WorldAdapterPack[];
  getEffectivePalette(basePal: Hd2dPalette, overrideIds?: readonly string[]): Hd2dPalette;
  registerTrajectory(
    id: string,
    label: string,
    draw: CustomTrajectoryHook["draw"],
    ownerPackId?: string,
  ): boolean;
  unregisterTrajectory(id: string): boolean;
  registerMaterial(
    id: string,
    label: string,
    toneKey: ToneKey,
    overlay: CustomMaterialHook["overlay"],
    ownerPackId?: string,
  ): boolean;
  unregisterMaterial(id: string): boolean;
  getCustomTrajectory(id: string): CustomTrajectoryHook | undefined;
  getCustomMaterial(id: string): CustomMaterialHook | undefined;
  listCustomTrajectories(): CustomTrajectoryHook[];
  listCustomMaterials(): CustomMaterialHook[];
  getActiveWeaponVariants(
    parentWeaponKey?: string,
    overrideIds?: readonly string[],
  ): WorldPackAssetEntry[];
  findActiveWeaponVariant(
    variantId: string,
    overrideIds?: readonly string[],
  ): WorldPackAssetEntry | null;
  getActiveItems(overrideIds?: readonly string[]): WorldPackAssetEntry[];
  getActiveVfx(role?: string, overrideIds?: readonly string[]): WorldPackAssetEntry[];
  findActiveVfx(vfxId: string, overrideIds?: readonly string[]): WorldPackAssetEntry | null;
}

export function createWorldAdapterRegistry(): WorldAdapterRegistry {
  const registry = new Map<string, WorldAdapterPack>();
  const enabledPacks = new Set<string>(["realistic", "fantasy"]);
  const customTrajectories = new Map<string, CustomTrajectoryHook>();
  const customMaterials = new Map<string, CustomMaterialHook>();

  const purgeOwnedHooks = (ownerPackId: string): void => {
    for (const [k, v] of customTrajectories.entries()) {
      if (v.ownerPackId === ownerPackId) customTrajectories.delete(k);
    }
    for (const [k, v] of customMaterials.entries()) {
      if (v.ownerPackId === ownerPackId) customMaterials.delete(k);
    }
  };

  for (const bp of BUILTIN_WORLD_PACKS) {
    registry.set(bp.id, bp);
  }

  const getEnabledPacks = (overrideIds?: readonly string[]): WorldAdapterPack[] => {
    const ids = overrideIds && overrideIds.length ? overrideIds : [...enabledPacks];
    const out: WorldAdapterPack[] = [];
    for (const id of ids) {
      const p = registry.get(id);
      if (p) out.push(p);
    }
    if (!out.length) {
      const fb = registry.get("realistic");
      if (fb) out.push(fb);
    }
    return out;
  };

  return {
    register(id, pack) {
      const key = String(id || pack.id || "").trim();
      if (!key) return false;
      const prev = registry.get(key);
      if (prev) {
        prev.onUnload?.();
        purgeOwnedHooks(key);
      }
      registry.set(key, {
        ...pack,
        id: key,
        label: pack.label || key,
        items: pack.items ? [...pack.items] : [],
        weaponVariants: pack.weaponVariants ? [...pack.weaponVariants] : [],
        vfx: pack.vfx ? [...pack.vfx] : [],
      });
      return true;
    },

    unregister(id) {
      const key = String(id || "").trim();
      if (!key || key === "realistic") return false;
      const prev = registry.get(key);
      if (!prev) return false;
      prev.onUnload?.();
      purgeOwnedHooks(key);
      registry.delete(key);
      enabledPacks.delete(key);
      if (enabledPacks.size === 0) enabledPacks.add("realistic");
      return true;
    },

    setEnabledPacks(ids) {
      const next = new Set<string>();
      for (const id of ids) {
        if (registry.has(id)) next.add(id);
      }
      if (next.size === 0) next.add("realistic");
      enabledPacks.clear();
      for (const id of next) enabledPacks.add(id);
      return [...enabledPacks];
    },

    enablePack(id) {
      if (!registry.has(id)) return false;
      enabledPacks.add(id);
      return true;
    },

    disablePack(id) {
      if (!enabledPacks.has(id) || enabledPacks.size <= 1) return false;
      enabledPacks.delete(id);
      return true;
    },

    togglePack(id) {
      if (!registry.has(id)) return false;
      if (enabledPacks.has(id)) {
        if (enabledPacks.size <= 1) return false;
        enabledPacks.delete(id);
        return false;
      }
      enabledPacks.add(id);
      return true;
    },

    getEnabledPackIds() {
      return [...enabledPacks];
    },

    getEnabledPacks,

    composeEnvelope(overrideIds) {
      const packs = getEnabledPacks(overrideIds);
      const union = (
        getter: (p: WorldAdapterPack) => readonly string[] | undefined,
      ): string[] | null => {
        const s = new Set<string>();
        for (const p of packs) {
          const list = getter(p);
          if (list) for (const item of list) s.add(item);
        }
        return s.size ? [...s] : null;
      };
      const semanticRules: WorldSemanticRule[] = [];
      let hasFantasy = false;
      for (const p of packs) {
        if (p.semanticRules) semanticRules.push(...p.semanticRules);
        if (p.id === "fantasy") hasFantasy = true;
        if (p.allowedMaterials) {
          for (const m of p.allowedMaterials) {
            if (FANTASY_MATERIALS.has(m)) hasFantasy = true;
          }
        }
      }
      return {
        allowedWindups: union((p) => p.allowedWindups),
        allowedTrajectories: union((p) => p.allowedTrajectories),
        allowedMaterials: union((p) => p.allowedMaterials),
        allowedImpacts: union((p) => p.allowedImpacts),
        allowedAftermaths: union((p) => p.allowedAftermaths),
        semanticRules,
        hasFantasy,
      };
    },

    list() {
      return [...registry.values()];
    },

    getEffectivePalette(basePal, overrideIds) {
      let cur = basePal;
      for (const p of getEnabledPacks(overrideIds)) {
        if (p.palettePatch) cur = { ...cur, ...p.palettePatch };
        if (p.paletteOverride) cur = p.paletteOverride(cur);
      }
      return cur;
    },

    registerTrajectory(id, label, draw, ownerPackId = "") {
      if (!id) return false;
      customTrajectories.set(id, { id, label: label || id, draw, ownerPackId });
      return true;
    },

    unregisterTrajectory(id) {
      return customTrajectories.delete(id);
    },

    registerMaterial(id, label, toneKey, overlay, ownerPackId = "") {
      if (!id) return false;
      customMaterials.set(id, { id, label: label || id, toneKey, overlay, ownerPackId });
      return true;
    },

    unregisterMaterial(id) {
      return customMaterials.delete(id);
    },

    getCustomTrajectory(id) {
      return customTrajectories.get(id);
    },

    getCustomMaterial(id) {
      return customMaterials.get(id);
    },

    listCustomTrajectories() {
      return [...customTrajectories.values()];
    },

    listCustomMaterials() {
      return [...customMaterials.values()];
    },

    getActiveWeaponVariants(parentWeaponKey, overrideIds) {
      const out: WorldPackAssetEntry[] = [];
      for (const p of getEnabledPacks(overrideIds)) {
        for (const w of p.weaponVariants ?? []) {
          if (!parentWeaponKey || w.parentWeaponKey === parentWeaponKey) out.push(w);
        }
      }
      return out;
    },

    findActiveWeaponVariant(variantId, overrideIds) {
      for (const p of getEnabledPacks(overrideIds)) {
        for (const w of p.weaponVariants ?? []) {
          if (w.id === variantId) return w;
        }
      }
      return null;
    },

    getActiveItems(overrideIds) {
      const out: WorldPackAssetEntry[] = [];
      for (const p of getEnabledPacks(overrideIds)) {
        if (p.items) out.push(...p.items);
      }
      return out;
    },

    getActiveVfx(role, overrideIds) {
      const out: WorldPackAssetEntry[] = [];
      for (const p of getEnabledPacks(overrideIds)) {
        for (const v of p.vfx ?? []) {
          if (!role || v.role === role) out.push(v);
        }
      }
      return out;
    },

    findActiveVfx(vfxId, overrideIds) {
      for (const p of getEnabledPacks(overrideIds)) {
        for (const v of p.vfx ?? []) {
          if (v.id === vfxId) return v;
        }
      }
      return null;
    },
  };
}

function parseAssetEntry(
  v: Record<string, unknown>,
  fallbackId: string,
): WorldPackAssetEntry | null {
  const id = typeof v.id === "string" && v.id.trim() ? v.id.trim() : fallbackId;
  if (!id || !isRecord(v.rig)) return null;
  const rawTone = String(v.toneKey ?? "GOLD").toUpperCase();
  const toneKey: ToneKey =
    rawTone === "RED" ||
    rawTone === "GOLD" ||
    rawTone === "CYAN" ||
    rawTone === "GREEN" ||
    rawTone === "VIOLET"
      ? rawTone
      : "GOLD";
  const label = String(v.label ?? v.name ?? id).trim();
  const matchRegex = String(v.matchRegex ?? label).trim();
  const rawRig = v.rig;
  const rig: CqRig = {
    id: typeof rawRig.id === "string" ? rawRig.id : id,
    name: typeof rawRig.name === "string" ? rawRig.name : label,
    stageW: typeof rawRig.stageW === "number" ? rawRig.stageW : 24,
    stageH: typeof rawRig.stageH === "number" ? rawRig.stageH : 24,
    outlineMode:
      rawRig.outlineMode === "none" ||
      rawRig.outlineMode === "cq02" ||
      rawRig.outlineMode === "px1" ||
      rawRig.outlineMode === "selout" ||
      rawRig.outlineMode === "rim"
        ? rawRig.outlineMode
        : "cq02",
    outlineRatio: typeof rawRig.outlineRatio === "number" ? rawRig.outlineRatio : 0.2,
    palette: isRecord(rawRig.palette) ? (rawRig.palette as CqRig["palette"]) : {},
    layers: Array.isArray(rawRig.layers) ? (rawRig.layers as CqRig["layers"]) : [],
  };
  const mode =
    v.mode === "self_apply" || v.mode === "field_deploy" || v.mode === "thrown_attack"
      ? v.mode
      : undefined;
  const role =
    v.role === "trajectory" || v.role === "impact" || v.role === "material_overlay"
      ? v.role
      : undefined;
  const anchor =
    v.anchor === "attacker" ||
    v.anchor === "target" ||
    v.anchor === "projectile" ||
    v.anchor === "fullscreen"
      ? v.anchor
      : undefined;
  return {
    id,
    label,
    name: typeof v.name === "string" ? v.name : label,
    matchRegex,
    toneKey,
    rig,
    ...(mode ? { mode } : {}),
    ...(typeof v.parentWeaponKey === "string" ? { parentWeaponKey: v.parentWeaponKey } : {}),
    ...(typeof v.motionPreset === "string" ? { motionPreset: v.motionPreset } : {}),
    ...(typeof v.autoRoute === "boolean" ? { autoRoute: v.autoRoute } : {}),
    ...(role ? { role } : {}),
    ...(anchor ? { anchor } : {}),
    ...(typeof v.form === "string" ? { form: v.form } : {}),
    ...(typeof v.elem === "string" ? { elem: v.elem } : {}),
  };
}

export function normalizeWorldPack(raw: unknown): NormalizedWorldPackV2 {
  const src = isRecord(raw) ? raw : {};
  const packId = String(src.packId || src.id || "pack_custom")
    .trim()
    .replace(/[^a-zA-Z0-9_-]/g, "_");
  const normDict = (slotRaw: unknown): Record<string, WorldPackAssetEntry> => {
    const out: Record<string, WorldPackAssetEntry> = {};
    if (Array.isArray(slotRaw)) {
      for (const entry of slotRaw) {
        if (isRecord(entry) && typeof entry.id === "string" && entry.id) {
          const parsed = parseAssetEntry(entry, entry.id);
          if (parsed) out[parsed.id] = parsed;
        }
      }
    } else if (isRecord(slotRaw)) {
      for (const [k, v] of Object.entries(slotRaw)) {
        if (isRecord(v)) {
          const parsed = parseAssetEntry(v, k);
          if (parsed) out[parsed.id] = parsed;
        }
      }
    }
    return out;
  };
  return {
    schema: "MVU_WORLD_PACK_V2",
    packId,
    label: String(src.label || packId).trim(),
    description: String(src.description || "").trim(),
    enabled: src.enabled !== false,
    updatedAt:
      typeof src.updatedAt === "number" && Number.isFinite(src.updatedAt) ? src.updatedAt : 0,
    items: normDict(src.items),
    weaponVariants: normDict(src.weaponVariants),
    vfx: normDict(src.vfx),
  };
}
