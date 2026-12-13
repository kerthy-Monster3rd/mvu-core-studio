import type { ColdBlobRef } from "@mvu/protocol";

export const MAX_CRAFT_MATERIALS = 16 as const;
export const MAX_CRAFTED_HISTORY = 20 as const;

export interface CraftRecipe {
  readonly id: string;
  readonly itemName: string;
  readonly slot: "weapon" | "armor" | "utility";
  readonly unitValue: number;
  readonly tier: string;
  readonly costs: Readonly<Record<string, number>>;
}

export const CRAFT_RECIPES: Readonly<Record<string, CraftRecipe>> = {
  starlight_blade: {
    id: "starlight_blade",
    itemName: "星辉长剑(+2)",
    slot: "weapon",
    unitValue: 180,
    tier: "稀有",
    costs: { "星铁矿": 2, "硬木": 1 }
  },
  iron_bastion: {
    id: "iron_bastion",
    itemName: "铁壁重甲(AC16)",
    slot: "armor",
    unitValue: 200,
    tier: "稀有",
    costs: { "星铁矿": 3 }
  },
  ward_lantern: {
    id: "ward_lantern",
    itemName: "镇魂提灯",
    slot: "utility",
    unitValue: 110,
    tier: "精良",
    costs: { "硬木": 1, "灵晶": 1 }
  }
};

export interface StressCraftingState {
  readonly materials: Readonly<Record<string, number>>;
  readonly craftedItems: readonly string[];
  readonly baseGridRef: ColdBlobRef | null;
  readonly baseGridSummary: string;
  readonly gridRevision: number;
}

export interface StressCraftingDelta {
  readonly materialGain?: Readonly<Record<string, number>>;
  readonly summaryNote?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateStressCraftingDelta(
  raw: unknown
):
  | { readonly ok: true; readonly value: StressCraftingDelta }
  | { readonly ok: false; readonly reason: string } {
  if (!isRecord(raw)) {
    return { ok: false, reason: "Delta must be a plain object" };
  }
  const summaryNote = raw.summaryNote;
  if (summaryNote !== undefined && (typeof summaryNote !== "string" || summaryNote.length > 120)) {
    return { ok: false, reason: "summaryNote must be a string with length <= 120" };
  }
  let materialGain: Record<string, number> | undefined;
  if (raw.materialGain !== undefined) {
    if (!isRecord(raw.materialGain)) {
      return { ok: false, reason: "materialGain must be a plain object" };
    }
    materialGain = {};
    for (const [k, v] of Object.entries(raw.materialGain)) {
      if (typeof v !== "number" || !Number.isFinite(v) || v < -99 || v > 99) {
        return { ok: false, reason: `Invalid materialGain delta for '${k}'` };
      }
      materialGain[k.slice(0, 24)] = Math.round(v);
    }
  }
  return {
    ok: true,
    value: {
      ...(materialGain ? { materialGain } : {}),
      ...(summaryNote !== undefined ? { summaryNote } : {})
    }
  };
}
