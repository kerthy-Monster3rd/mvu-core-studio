import type {
  ActionFactInput,
  DomainEvent,
  DomainEventInput,
  PluginExecutionContext,
  PluginMutationOutput,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import {
  computeSellPrice,
  hasCodexPointer,
  parseItemKeyMeta,
  resolveCraftingCheck,
  resolveItemFuzzyKey,
} from "./rules.js";
import type {
  ArtifactCodexEntry,
  ItemQualityTier,
  ItemsEconomyConfig,
  ItemsEconomyDelta,
  ItemsEconomyState,
} from "./schema.js";
import {
  DEFAULT_ARMOR,
  DEFAULT_LEVEL_UP_SKILL_ITEM,
  DEFAULT_LEVEL_UP_STAT_ITEM,
  DEFAULT_WEAPON,
  isItemQualityTier,
  MAX_ARTIFACT_CODEX,
  MAX_INVENTORY_ITEMS,
} from "./schema.js";

const DEFAULT_CONFIG: ItemsEconomyConfig = {
  defaultWeapon: DEFAULT_WEAPON,
  defaultArmor: DEFAULT_ARMOR,
  levelUpSkillItem: DEFAULT_LEVEL_UP_SKILL_ITEM,
  levelUpStatItem: DEFAULT_LEVEL_UP_STAT_ITEM,
};

export function createInitialItemsEconomyState(): ItemsEconomyState {
  return {
    inventory: {},
    artifactCodex: {},
    equippedWeapon: DEFAULT_WEAPON,
    equippedArmor: DEFAULT_ARMOR,
    fallbackWalletGold: 20,
    config: DEFAULT_CONFIG,
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function trimCap<T>(rec: Record<string, T>, cap: number): Record<string, T> {
  const keys = Object.keys(rec);
  if (keys.length <= cap) return rec;
  const out: Record<string, T> = {};
  for (const k of keys.slice(keys.length - cap)) {
    const v = rec[k];
    if (v !== undefined) out[k] = v;
  }
  return out;
}

function readAvailableGold(
  state: ItemsEconomyState,
  ctx?: PluginExecutionContext,
): { readonly hasMvuBase: boolean; readonly gold: number } {
  if (ctx) {
    const baseNs = ctx.readNamespace("mvu-base");
    if (isPlainRecord(baseNs) && typeof baseNs.gold === "number" && Number.isFinite(baseNs.gold)) {
      return { hasMvuBase: true, gold: Math.max(0, Math.round(baseNs.gold)) };
    }
  }
  return { hasMvuBase: false, gold: state.fallbackWalletGold };
}

export function migrateItemsEconomyState(oldState: unknown): ItemsEconomyState {
  const base = createInitialItemsEconomyState();
  if (!isPlainRecord(oldState)) {
    return base;
  }

  const inventory: Record<string, number> = {};
  if (isPlainRecord(oldState.inventory)) {
    for (const [k, v] of Object.entries(oldState.inventory)) {
      if (typeof v === "number" && Number.isFinite(v) && v > 0) {
        inventory[k.slice(0, 100)] = clampInt(v, 1, 99999);
      }
    }
  }

  const artifactCodex: Record<string, ArtifactCodexEntry> = {};
  if (isPlainRecord(oldState.artifactCodex)) {
    for (const [k, v] of Object.entries(oldState.artifactCodex)) {
      if (!isPlainRecord(v)) continue;
      const quality: ItemQualityTier = isItemQualityTier(v.quality) ? v.quality : "普通";
      const maxCharges = typeof v.maxCharges === "number" ? clampInt(v.maxCharges, 0, 999) : 1;
      const charges =
        typeof v.charges === "number" ? clampInt(v.charges, 0, maxCharges) : maxCharges;
      artifactCodex[k.slice(0, 80)] = {
        name: typeof v.name === "string" && v.name.trim().length > 0 ? v.name.slice(0, 80) : k,
        quality,
        charges,
        maxCharges,
        actionCost: typeof v.actionCost === "string" ? v.actionCost.slice(0, 60) : "[附赠]",
        orthogonalTags: Array.isArray(v.orthogonalTags)
          ? v.orthogonalTags.filter((t): t is string => typeof t === "string").slice(0, 6)
          : [],
        effect: typeof v.effect === "string" ? v.effect.slice(0, 200) : "",
      };
    }
  }

  const equippedWeapon =
    typeof oldState.equippedWeapon === "string" && oldState.equippedWeapon.trim().length > 0
      ? oldState.equippedWeapon.slice(0, 120)
      : base.equippedWeapon;
  const equippedArmor =
    typeof oldState.equippedArmor === "string" && oldState.equippedArmor.trim().length > 0
      ? oldState.equippedArmor.slice(0, 120)
      : base.equippedArmor;
  const fallbackWalletGold =
    typeof oldState.fallbackWalletGold === "number" && Number.isFinite(oldState.fallbackWalletGold)
      ? clampInt(oldState.fallbackWalletGold, 0, 100_000_000)
      : base.fallbackWalletGold;

  return {
    inventory: trimCap(inventory, MAX_INVENTORY_ITEMS),
    artifactCodex: trimCap(artifactCodex, MAX_ARTIFACT_CODEX),
    equippedWeapon,
    equippedArmor,
    fallbackWalletGold,
    config: base.config,
  };
}

/**
 * Carrier-depletion rule cleanup (物失规消):
 * Finds every item carrying a `详见` pointer that existed in prevInventory
 * and has zero remaining carriers with the same core name in nextInventory.
 */
function findDepletedPointerCores(
  prevInventory: Readonly<Record<string, number>>,
  nextInventory: Readonly<Record<string, number>>,
): readonly string[] {
  const remainingCores = new Set<string>();
  for (const [k, qty] of Object.entries(nextInventory)) {
    if (qty <= 0) continue;
    if (hasCodexPointer(k)) {
      remainingCores.add(parseItemKeyMeta(k).core);
    }
  }
  const depleted: string[] = [];
  for (const [prevKey, prevQty] of Object.entries(prevInventory)) {
    if (prevQty <= 0) continue;
    if (prevKey in nextInventory && (nextInventory[prevKey] ?? 0) > 0) continue;
    if (!hasCodexPointer(prevKey)) continue;
    const core = parseItemKeyMeta(prevKey).core;
    if (core && !remainingCores.has(core) && !depleted.includes(core)) {
      depleted.push(core);
    }
  }
  return depleted;
}

function finalizeInventoryAndEquipment(
  prev: ItemsEconomyState,
  rawInventory: Record<string, number>,
  rawCodex: Record<string, ArtifactCodexEntry>,
  rawWeapon: string,
  rawArmor: string,
  touchedCodexKeys: ReadonlySet<string>,
): {
  readonly inventory: Readonly<Record<string, number>>;
  readonly artifactCodex: Readonly<Record<string, ArtifactCodexEntry>>;
  readonly equippedWeapon: string;
  readonly equippedArmor: string;
  readonly events: readonly DomainEventInput[];
} {
  const events: DomainEventInput[] = [];
  const nextInventory: Record<string, number> = {};
  for (const [k, qty] of Object.entries(rawInventory)) {
    if (Number.isFinite(qty) && qty > 0) {
      nextInventory[k] = clampInt(qty, 1, 99999);
    }
  }

  const nextCodex: Record<string, ArtifactCodexEntry> = { ...rawCodex };
  const depletedCores = findDepletedPointerCores(prev.inventory, nextInventory);
  for (const coreName of depletedCores) {
    const matched = resolveItemFuzzyKey(nextCodex, coreName, false);
    if (matched && !touchedCodexKeys.has(matched)) {
      delete nextCodex[matched];
    }
    events.push({
      type: "items.carrier.depleted",
      payload: { coreName },
    });
  }

  // Equipment slot auto-resolution & depleted fallback
  let nextWeapon = rawWeapon.trim();
  let nextArmor = rawArmor.trim();
  if (!nextWeapon || nextWeapon === "无") nextWeapon = prev.config.defaultWeapon;
  if (!nextArmor || nextArmor === "无") nextArmor = prev.config.defaultArmor;

  if (!nextWeapon.startsWith("无(")) {
    const resolved = resolveItemFuzzyKey(nextInventory, nextWeapon, false);
    if (resolved) {
      nextWeapon = resolved;
    } else if (resolveItemFuzzyKey(prev.inventory, nextWeapon, false)) {
      const coreName = parseItemKeyMeta(nextWeapon).core;
      nextWeapon = prev.config.defaultWeapon;
      if (coreName && !depletedCores.includes(coreName)) {
        events.push({ type: "items.carrier.depleted", payload: { coreName } });
      }
    }
  }

  if (!nextArmor.startsWith("无(")) {
    const resolved = resolveItemFuzzyKey(nextInventory, nextArmor, false);
    if (resolved) {
      nextArmor = resolved;
    } else if (resolveItemFuzzyKey(prev.inventory, nextArmor, false)) {
      const coreName = parseItemKeyMeta(nextArmor).core;
      nextArmor = prev.config.defaultArmor;
      if (coreName && !depletedCores.includes(coreName)) {
        events.push({ type: "items.carrier.depleted", payload: { coreName } });
      }
    }
  }

  if (nextWeapon !== prev.equippedWeapon) {
    events.push({
      type: "items.equip.changed",
      payload: { slot: "weapon", itemName: nextWeapon },
    });
  }
  if (nextArmor !== prev.equippedArmor) {
    events.push({
      type: "items.equip.changed",
      payload: { slot: "armor", itemName: nextArmor },
    });
  }

  return {
    inventory: trimCap(nextInventory, MAX_INVENTORY_ITEMS),
    artifactCodex: trimCap(nextCodex, MAX_ARTIFACT_CODEX),
    equippedWeapon: nextWeapon,
    equippedArmor: nextArmor,
    events,
  };
}

export function reduceItemsEconomyStateV2(
  prev: ItemsEconomyState,
  delta: ItemsEconomyDelta,
  _ctx?: PluginExecutionContext,
): PluginMutationOutput<ItemsEconomyState> {
  const nextInventory: Record<string, number> = { ...prev.inventory };

  if (delta.inventorySet) {
    for (const [k, v] of Object.entries(delta.inventorySet)) {
      if (v === null || v <= 0) {
        const fuzzy = resolveItemFuzzyKey(nextInventory, k, false);
        if (fuzzy) delete nextInventory[fuzzy];
      } else {
        const fuzzy = resolveItemFuzzyKey(nextInventory, k, true);
        nextInventory[fuzzy ?? k] = clampInt(v, 1, 99999);
      }
    }
  }

  if (delta.inventoryAdd) {
    for (const [k, diff] of Object.entries(delta.inventoryAdd)) {
      if (diff === 0) continue;
      // Strict note on positive add prevents 药水(回血) merging with 药水(回蓝)
      const fuzzy = resolveItemFuzzyKey(nextInventory, k, diff > 0);
      if (diff < 0 && !fuzzy) {
        continue;
      }
      const targetKey = fuzzy ?? k;
      const cur = nextInventory[targetKey] ?? 0;
      const nextVal = cur + diff;
      if (nextVal <= 0) {
        delete nextInventory[targetKey];
      } else {
        nextInventory[targetKey] = clampInt(nextVal, 1, 99999);
      }
    }
  }

  const nextCodex: Record<string, ArtifactCodexEntry> = { ...prev.artifactCodex };
  const touchedCodex = new Set<string>();
  if (delta.artifactCodexSet) {
    for (const [k, v] of Object.entries(delta.artifactCodexSet)) {
      if (v === null) {
        const fuzzy = resolveItemFuzzyKey(nextCodex, k, false);
        if (fuzzy) delete nextCodex[fuzzy];
        continue;
      }
      const key = resolveItemFuzzyKey(nextCodex, k, true) ?? k;
      const existing = nextCodex[key];
      const maxCharges =
        v.maxCharges !== undefined ? clampInt(v.maxCharges, 0, 999) : (existing?.maxCharges ?? 1);
      const charges =
        v.charges !== undefined
          ? clampInt(v.charges, 0, maxCharges)
          : clampInt((existing?.charges ?? maxCharges) + (v.chargesDelta ?? 0), 0, maxCharges);
      nextCodex[key] = {
        name: key,
        quality: v.quality ?? existing?.quality ?? "普通",
        charges,
        maxCharges,
        actionCost: v.actionCost ?? existing?.actionCost ?? "[附赠]",
        orthogonalTags: v.orthogonalTags ?? existing?.orthogonalTags ?? [],
        effect: v.effect ?? existing?.effect ?? "",
      };
      touchedCodex.add(key);
    }
  }

  const finalized = finalizeInventoryAndEquipment(
    prev,
    nextInventory,
    nextCodex,
    delta.equippedWeapon ?? prev.equippedWeapon,
    delta.equippedArmor ?? prev.equippedArmor,
    touchedCodex,
  );

  return {
    nextState: {
      ...prev,
      inventory: finalized.inventory,
      artifactCodex: finalized.artifactCodex,
      equippedWeapon: finalized.equippedWeapon,
      equippedArmor: finalized.equippedArmor,
    },
    ...(finalized.events.length > 0 ? { events: finalized.events } : {}),
  };
}

export function reduceItemsEconomyState(
  prev: ItemsEconomyState,
  delta: ItemsEconomyDelta,
  _world: WorldDomainSnapshot,
): ItemsEconomyState {
  const out = reduceItemsEconomyStateV2(prev, delta);
  if (out.rejected) return prev;
  return out.nextState;
}

export function handleItemsEconomyAction(
  prev: ItemsEconomyState,
  actionType: string,
  params: Readonly<Record<string, unknown>>,
  ctx: PluginExecutionContext,
): PluginMutationOutput<ItemsEconomyState> {
  if (actionType === "buy_item") {
    const itemName = typeof params.itemName === "string" ? params.itemName.trim() : "";
    const unitPrice = params.unitPrice;
    const qty =
      typeof params.qty === "number" && Number.isFinite(params.qty) ? Math.floor(params.qty) : 1;
    if (
      !itemName ||
      typeof unitPrice !== "number" ||
      !Number.isFinite(unitPrice) ||
      unitPrice <= 0 ||
      qty <= 0
    ) {
      return {
        rejected: true,
        reason: "buy_item requires valid itemName, positive unitPrice, and qty",
      };
    }
    const totalCost = Math.round(unitPrice) * qty;
    const wallet = readAvailableGold(prev, ctx);
    if (wallet.gold < totalCost) {
      return {
        rejected: true,
        reason: `Insufficient gold to buy ${itemName}: need ${totalCost}, have ${wallet.gold}`,
      };
    }
    const nextInv: Record<string, number> = { ...prev.inventory };
    const key = resolveItemFuzzyKey(nextInv, itemName, true) ?? itemName;
    nextInv[key] = (nextInv[key] ?? 0) + qty;
    const events: DomainEventInput[] = wallet.hasMvuBase
      ? [
          {
            type: "mvu.gold.delta",
            payload: { delta: -totalCost, reason: `购买 ${itemName}×${qty}` },
          },
        ]
      : [];
    const fact: ActionFactInput = {
      summary: `购入 ${itemName}×${qty}，花费 ${totalCost} 金币`,
      tags: ["economy", "buy"],
    };
    return {
      nextState: {
        ...prev,
        inventory: trimCap(nextInv, MAX_INVENTORY_ITEMS),
        fallbackWalletGold: wallet.hasMvuBase ? prev.fallbackWalletGold : wallet.gold - totalCost,
      },
      ...(events.length > 0 ? { events } : {}),
      actionFacts: [fact],
    };
  }

  if (actionType === "sell_item") {
    const itemName = typeof params.itemName === "string" ? params.itemName.trim() : "";
    const basePrice = params.basePrice;
    const qty =
      typeof params.qty === "number" && Number.isFinite(params.qty) ? Math.floor(params.qty) : 1;
    if (
      !itemName ||
      typeof basePrice !== "number" ||
      !Number.isFinite(basePrice) ||
      basePrice <= 0 ||
      qty <= 0
    ) {
      return {
        rejected: true,
        reason: "sell_item requires valid itemName, positive basePrice, and qty",
      };
    }
    const resolvedKey = resolveItemFuzzyKey(prev.inventory, itemName, false);
    const held = resolvedKey ? (prev.inventory[resolvedKey] ?? 0) : 0;
    if (!resolvedKey || held < qty) {
      return { rejected: true, reason: `Cannot sell ${itemName}×${qty}: only hold ${held}` };
    }
    const refund = computeSellPrice(basePrice) * qty;
    const nextInv: Record<string, number> = { ...prev.inventory };
    if (held - qty <= 0) {
      delete nextInv[resolvedKey];
    } else {
      nextInv[resolvedKey] = held - qty;
    }
    const finalized = finalizeInventoryAndEquipment(
      prev,
      nextInv,
      { ...prev.artifactCodex },
      prev.equippedWeapon,
      prev.equippedArmor,
      new Set(),
    );
    const wallet = readAvailableGold(prev, ctx);
    const events: DomainEventInput[] = [
      ...finalized.events,
      ...(wallet.hasMvuBase
        ? [
            {
              type: "mvu.gold.delta",
              payload: { delta: refund, reason: `出售 ${resolvedKey}×${qty}` },
            },
          ]
        : []),
    ];
    return {
      nextState: {
        ...prev,
        inventory: finalized.inventory,
        artifactCodex: finalized.artifactCodex,
        equippedWeapon: finalized.equippedWeapon,
        equippedArmor: finalized.equippedArmor,
        fallbackWalletGold: wallet.hasMvuBase ? prev.fallbackWalletGold : wallet.gold + refund,
      },
      ...(events.length > 0 ? { events } : {}),
      actionFacts: [
        {
          summary: `半价出售 ${resolvedKey}×${qty}，回收 ${refund} 金币`,
          tags: ["economy", "sell"],
        },
      ],
    };
  }

  if (actionType === "equip_item") {
    const slot = params.slot;
    const itemName = typeof params.itemName === "string" ? params.itemName.trim() : "";
    if ((slot !== "weapon" && slot !== "armor") || !itemName) {
      return { rejected: true, reason: "equip_item requires slot ('weapon'|'armor') and itemName" };
    }
    const resolved = resolveItemFuzzyKey(prev.inventory, itemName, false);
    if (!resolved) {
      return { rejected: true, reason: `Cannot equip unowned item: ${itemName}` };
    }
    const nextWeapon = slot === "weapon" ? resolved : prev.equippedWeapon;
    const nextArmor = slot === "armor" ? resolved : prev.equippedArmor;
    return {
      nextState: { ...prev, equippedWeapon: nextWeapon, equippedArmor: nextArmor },
      events: [{ type: "items.equip.changed", payload: { slot, itemName: resolved } }],
      actionFacts: [
        { summary: `装备${slot === "weapon" ? "武器" : "防具"}：${resolved}`, tags: ["equip"] },
      ],
    };
  }

  if (actionType === "unequip_item") {
    const slot = params.slot;
    if (slot !== "weapon" && slot !== "armor") {
      return { rejected: true, reason: "unequip_item requires slot ('weapon'|'armor')" };
    }
    const defaultItem = slot === "weapon" ? prev.config.defaultWeapon : prev.config.defaultArmor;
    return {
      nextState: {
        ...prev,
        equippedWeapon: slot === "weapon" ? defaultItem : prev.equippedWeapon,
        equippedArmor: slot === "armor" ? defaultItem : prev.equippedArmor,
      },
      events: [{ type: "items.equip.changed", payload: { slot, itemName: defaultItem } }],
      actionFacts: [
        { summary: `卸下${slot === "weapon" ? "武器" : "防具"}，恢复默认`, tags: ["equip"] },
      ],
    };
  }

  if (actionType === "consume_item") {
    const itemName = typeof params.itemName === "string" ? params.itemName.trim() : "";
    const qty =
      typeof params.qty === "number" && Number.isFinite(params.qty) ? Math.floor(params.qty) : 1;
    if (!itemName || qty <= 0) {
      return { rejected: true, reason: "consume_item requires valid itemName and positive qty" };
    }
    const resolved = resolveItemFuzzyKey(prev.inventory, itemName, false);
    const held = resolved ? (prev.inventory[resolved] ?? 0) : 0;
    if (!resolved || held < qty) {
      return {
        rejected: true,
        reason: `Insufficient quantity for ${itemName}: have ${held}, need ${qty}`,
      };
    }
    const out = reduceItemsEconomyStateV2(prev, { inventoryAdd: { [resolved]: -qty } }, ctx);
    if (out.rejected) return out;
    return {
      ...out,
      actionFacts: [{ summary: `消耗道具 ${resolved}×${qty}`, tags: ["consume"] }],
    };
  }

  if (actionType === "use_artifact_charge") {
    const artifactName = typeof params.artifactName === "string" ? params.artifactName.trim() : "";
    const cost =
      typeof params.cost === "number" && Number.isFinite(params.cost) ? Math.floor(params.cost) : 1;
    if (!artifactName || cost <= 0) {
      return {
        rejected: true,
        reason: "use_artifact_charge requires artifactName and positive cost",
      };
    }
    const resolved = resolveItemFuzzyKey(prev.artifactCodex, artifactName, false);
    const entry = resolved ? prev.artifactCodex[resolved] : undefined;
    if (!resolved || !entry) {
      return { rejected: true, reason: `Artifact not found in codex: ${artifactName}` };
    }
    if (entry.charges < cost) {
      return {
        rejected: true,
        reason: `Insufficient charges on ${resolved}: ${entry.charges}/${entry.maxCharges}`,
      };
    }
    const nextEntry: ArtifactCodexEntry = { ...entry, charges: entry.charges - cost };
    return {
      nextState: {
        ...prev,
        artifactCodex: { ...prev.artifactCodex, [resolved]: nextEntry },
      },
      actionFacts: [
        {
          summary: `启动奇物「${resolved}」，充能 ${nextEntry.charges}/${nextEntry.maxCharges}`,
          tags: ["artifact"],
        },
      ],
    };
  }

  if (actionType === "craft_item") {
    const materialKey = typeof params.materialKey === "string" ? params.materialKey.trim() : "";
    const materialQty =
      typeof params.materialQty === "number" && Number.isFinite(params.materialQty)
        ? Math.floor(params.materialQty)
        : 1;
    const outputItemName =
      typeof params.outputItemName === "string" ? params.outputItemName.trim() : "";
    const quality: ItemQualityTier = isItemQualityTier(params.quality) ? params.quality : "普通";
    const modifier =
      typeof params.modifier === "number" && Number.isFinite(params.modifier)
        ? Math.round(params.modifier)
        : 0;
    if (!materialKey || materialQty <= 0 || !outputItemName) {
      return {
        rejected: true,
        reason: "craft_item requires materialKey, positive materialQty, and outputItemName",
      };
    }
    const resolvedMat = resolveItemFuzzyKey(prev.inventory, materialKey, false);
    const held = resolvedMat ? (prev.inventory[resolvedMat] ?? 0) : 0;
    if (!resolvedMat || held < materialQty) {
      return {
        rejected: true,
        reason: `Insufficient material ${materialKey}: have ${held}, need ${materialQty}`,
      };
    }
    const d20 =
      typeof params.explicitRoll === "number" &&
      Number.isFinite(params.explicitRoll) &&
      params.explicitRoll >= 1 &&
      params.explicitRoll <= 20
        ? Math.floor(params.explicitRoll)
        : (ctx.rng.rollDice(1, 20)[0] ?? 10);
    const resolution = resolveCraftingCheck(quality, d20, modifier, materialQty);

    const nextInv: Record<string, number> = { ...prev.inventory };
    const remainMat = held - resolution.materialsConsumed;
    if (remainMat <= 0) delete nextInv[resolvedMat];
    else nextInv[resolvedMat] = remainMat;

    if (resolution.craftedQty > 0) {
      const outKey = resolveItemFuzzyKey(nextInv, outputItemName, true) ?? outputItemName;
      nextInv[outKey] = (nextInv[outKey] ?? 0) + resolution.craftedQty;
    }

    const finalized = finalizeInventoryAndEquipment(
      prev,
      nextInv,
      { ...prev.artifactCodex },
      prev.equippedWeapon,
      prev.equippedArmor,
      new Set(),
    );

    return {
      nextState: {
        ...prev,
        inventory: finalized.inventory,
        artifactCodex: finalized.artifactCodex,
        equippedWeapon: finalized.equippedWeapon,
        equippedArmor: finalized.equippedArmor,
      },
      ...(finalized.events.length > 0 ? { events: finalized.events } : {}),
      actionFacts: [
        {
          summary: `生产检定[${quality} DC${resolution.dc}] d20(${resolution.roll})+${modifier}=${resolution.total} -> ${resolution.outcome} (耗材×${resolution.materialsConsumed}, 产出×${resolution.craftedQty}${resolution.bonusCharge > 0 ? ", 精益求精+1充能" : ""})`,
          tags: ["craft", resolution.outcome],
        },
      ],
    };
  }

  return { rejected: true, reason: `Unsupported items-economy action: ${actionType}` };
}

export function handleItemsEconomyEvent(
  prev: ItemsEconomyState,
  event: DomainEvent,
  _ctx: PluginExecutionContext,
): PluginMutationOutput<ItemsEconomyState> {
  if (event.type === "combat.level_up") {
    const gained =
      typeof event.payload.gained === "number" && Number.isFinite(event.payload.gained)
        ? Math.max(0, Math.floor(event.payload.gained))
        : 0;
    const evenLevels =
      typeof event.payload.evenLevels === "number" && Number.isFinite(event.payload.evenLevels)
        ? Math.max(0, Math.floor(event.payload.evenLevels))
        : 0;
    if (gained <= 0 && evenLevels <= 0) {
      return { nextState: prev };
    }
    const nextInv: Record<string, number> = { ...prev.inventory };
    if (gained > 0 && prev.config.levelUpSkillItem) {
      const k = prev.config.levelUpSkillItem;
      nextInv[k] = (nextInv[k] ?? 0) + gained;
    }
    if (evenLevels > 0 && prev.config.levelUpStatItem) {
      const k = prev.config.levelUpStatItem;
      nextInv[k] = (nextInv[k] ?? 0) + evenLevels;
    }
    return {
      nextState: {
        ...prev,
        inventory: trimCap(nextInv, MAX_INVENTORY_ITEMS),
      },
    };
  }

  return { nextState: prev };
}
