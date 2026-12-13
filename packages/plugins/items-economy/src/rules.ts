import type { ItemQualityTier } from "./schema.js";

export interface QualityTierSpec {
  readonly tier: ItemQualityTier;
  readonly dc: number;
  readonly minPrice: number;
  readonly maxPrice: number;
  readonly maxPermanentBonus: number;
}

/**
 * Masic v8.1.0 five-tier quality scale + unique tier.
 */
export const QUALITY_TIER_SPECS: Readonly<Record<ItemQualityTier, QualityTierSpec>> = {
  普通: { tier: "普通", dc: 10, minPrice: 20, maxPrice: 50, maxPermanentBonus: 0 },
  精良: { tier: "精良", dc: 13, minPrice: 100, maxPrice: 250, maxPermanentBonus: 1 },
  稀有: { tier: "稀有", dc: 16, minPrice: 500, maxPrice: 1500, maxPermanentBonus: 2 },
  史诗: { tier: "史诗", dc: 20, minPrice: 3000, maxPrice: 10000, maxPermanentBonus: 3 },
  传说: { tier: "传说", dc: 25, minPrice: 15000, maxPrice: 100000, maxPermanentBonus: 3 },
  唯一: { tier: "唯一", dc: 16, minPrice: 0, maxPrice: 100000, maxPermanentBonus: 2 }
};

/**
 * Half-price recovery rule (trade conservation, prevents buy/sell arbitrage).
 */
export function computeSellPrice(basePrice: number): number {
  if (!Number.isFinite(basePrice) || basePrice <= 0) {
    return 0;
  }
  return Math.max(1, Math.floor(basePrice * 0.5));
}

export interface ItemKeyMeta {
  readonly raw: string;
  readonly quality: string;
  readonly core: string;
  readonly note: string;
}

export function parseItemKeyMeta(key: string): ItemKeyMeta {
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

export function hasCodexPointer(key: string): boolean {
  const meta = parseItemKeyMeta(key);
  return meta.core.length > 0 && /详见/.test(meta.note);
}

export function resolveItemFuzzyKey(
  record: Readonly<Record<string, unknown>>,
  targetKey: string,
  strictNote = true
): string | null {
  if (!targetKey) return null;
  if (Object.prototype.hasOwnProperty.call(record, targetKey)) {
    return targetKey;
  }
  const req = parseItemKeyMeta(targetKey);
  if (!req.core) return null;
  const matches: string[] = [];
  for (const key of Object.keys(record)) {
    const cand = parseItemKeyMeta(key);
    if (cand.core !== req.core) continue;
    if (req.quality && cand.quality && req.quality !== cand.quality) continue;
    if (strictNote && req.note && cand.note && req.note !== cand.note) continue;
    matches.push(key);
  }
  return matches.length === 1 ? (matches[0] ?? null) : null;
}

export type CraftOutcomeKind = "nat1_loss" | "fail_half_loss" | "success" | "masterwork";

export interface CraftResolution {
  readonly outcome: CraftOutcomeKind;
  readonly roll: number;
  readonly total: number;
  readonly dc: number;
  readonly materialsConsumed: number;
  readonly craftedQty: number;
  readonly bonusCharge: number;
}

export function resolveCraftingCheck(
  quality: ItemQualityTier,
  d20Roll: number,
  modifier: number,
  materialQty: number
): CraftResolution {
  const dc = QUALITY_TIER_SPECS[quality].dc;
  const safeMat = Math.max(1, Math.floor(materialQty));
  const total = d20Roll + modifier;
  if (d20Roll <= 1) {
    return {
      outcome: "nat1_loss",
      roll: d20Roll,
      total,
      dc,
      materialsConsumed: safeMat,
      craftedQty: 0,
      bonusCharge: 0
    };
  }
  if (total < dc) {
    return {
      outcome: "fail_half_loss",
      roll: d20Roll,
      total,
      dc,
      materialsConsumed: Math.max(1, Math.floor(safeMat * 0.5)),
      craftedQty: 0,
      bonusCharge: 0
    };
  }
  if (d20Roll >= 20 || total >= dc + 5) {
    return {
      outcome: "masterwork",
      roll: d20Roll,
      total,
      dc,
      materialsConsumed: safeMat,
      craftedQty: 1,
      bonusCharge: 1
    };
  }
  return {
    outcome: "success",
    roll: d20Roll,
    total,
    dc,
    materialsConsumed: safeMat,
    craftedQty: 1,
    bonusCharge: 0
  };
}
