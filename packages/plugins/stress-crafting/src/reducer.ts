import type {
  DomainEventInput,
  PluginExecutionContext,
  PluginMutationOutput,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import { isColdBlobRef } from "@mvu/protocol";
import {
  CRAFT_RECIPES,
  MAX_CRAFT_MATERIALS,
  MAX_CRAFTED_HISTORY,
  type StressCraftingDelta,
  type StressCraftingState,
} from "./schema.js";

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function createInitialStressCraftingState(): StressCraftingState {
  return {
    materials: {
      星铁矿: 6,
      硬木: 4,
      灵晶: 3,
    },
    craftedItems: [],
    baseGridRef: null,
    baseGridSummary: "未建立营地蓝图",
    gridRevision: 0,
  };
}

export function migrateStressCraftingState(oldState: unknown): StressCraftingState {
  const base = createInitialStressCraftingState();
  if (!isRecord(oldState)) return base;

  const materials: Record<string, number> = {};
  if (isRecord(oldState.materials)) {
    let count = 0;
    for (const [k, v] of Object.entries(oldState.materials)) {
      if (count >= MAX_CRAFT_MATERIALS) break;
      if (typeof v === "number" && Number.isFinite(v) && v >= 0) {
        materials[k.slice(0, 24)] = clampInt(v, 0, 9999);
        count += 1;
      }
    }
  }

  const craftedItems: string[] = [];
  if (Array.isArray(oldState.craftedItems)) {
    for (const entry of oldState.craftedItems) {
      if (craftedItems.length >= MAX_CRAFTED_HISTORY) break;
      if (typeof entry === "string" && entry.trim()) {
        craftedItems.push(entry.trim().slice(0, 48));
      }
    }
  }

  const baseGridRef = isColdBlobRef(oldState.baseGridRef) ? oldState.baseGridRef : null;
  const baseGridSummary =
    typeof oldState.baseGridSummary === "string"
      ? oldState.baseGridSummary.slice(0, 120)
      : base.baseGridSummary;
  const gridRevision =
    typeof oldState.gridRevision === "number" ? clampInt(oldState.gridRevision, 0, 100_000) : 0;

  return {
    materials:
      Object.keys(materials).length > 0 || isRecord(oldState.materials)
        ? materials
        : base.materials,
    craftedItems,
    baseGridRef,
    baseGridSummary,
    gridRevision,
  };
}

export function reduceStressCraftingState(
  prev: StressCraftingState,
  delta: StressCraftingDelta,
  _world: WorldDomainSnapshot,
): StressCraftingState {
  const nextMaterials: Record<string, number> = { ...prev.materials };
  if (delta.materialGain) {
    for (const [k, v] of Object.entries(delta.materialGain)) {
      if (!(k in nextMaterials) && Object.keys(nextMaterials).length >= MAX_CRAFT_MATERIALS) {
        continue;
      }
      nextMaterials[k] = clampInt((nextMaterials[k] ?? 0) + v, 0, 9999);
    }
  }
  return {
    ...prev,
    materials: nextMaterials,
    baseGridSummary:
      delta.summaryNote !== undefined ? delta.summaryNote.slice(0, 120) : prev.baseGridSummary,
  };
}

export function handleStressCraftingAction(
  prev: StressCraftingState,
  actionType: string,
  params: Readonly<Record<string, unknown>>,
  _ctx: PluginExecutionContext,
): PluginMutationOutput<StressCraftingState> {
  if (actionType === "gather_materials") {
    const rawName = typeof params.material === "string" ? params.material.trim() : "";
    const qty = typeof params.qty === "number" ? clampInt(params.qty, 1, 99) : 0;
    if (!rawName || qty <= 0) {
      return { rejected: true, reason: "gather_materials requires material and positive qty" };
    }
    const key = rawName.slice(0, 24);
    if (!(key in prev.materials) && Object.keys(prev.materials).length >= MAX_CRAFT_MATERIALS) {
      return { rejected: true, reason: "Material inventory capacity reached" };
    }
    const nextQty = clampInt((prev.materials[key] ?? 0) + qty, 0, 9999);
    return {
      nextState: {
        ...prev,
        materials: { ...prev.materials, [key]: nextQty },
      },
      actionFacts: [
        { summary: `采集材料 ${key}+${qty}（现存 ${nextQty}）`, tags: ["crafting", "gather"] },
      ],
    };
  }

  if (actionType === "craft_weapon") {
    const recipeId = typeof params.recipeId === "string" ? params.recipeId.trim() : "";
    const recipe = CRAFT_RECIPES[recipeId];
    if (!recipe) {
      return { rejected: true, reason: `Unknown craft recipe '${recipeId}'` };
    }

    const nextMaterials: Record<string, number> = { ...prev.materials };
    for (const [mat, cost] of Object.entries(recipe.costs)) {
      const owned = nextMaterials[mat] ?? 0;
      if (owned < cost) {
        return {
          rejected: true,
          reason: `Insufficient material '${mat}': need ${cost}, have ${owned}`,
        };
      }
      nextMaterials[mat] = owned - cost;
    }

    const equip = params.equip === true;
    const listForSale = params.listForSale === true;
    const events: DomainEventInput[] = [
      {
        type: "stress.crafting.forged",
        payload: {
          recipeId: recipe.id,
          itemName: recipe.itemName,
          slot: recipe.slot,
          unitValue: recipe.unitValue,
          tier: recipe.tier,
          listForSale,
        },
      },
    ];
    if (equip && (recipe.slot === "weapon" || recipe.slot === "armor")) {
      events.push({
        type: "items.equip.changed",
        payload: { slot: recipe.slot, itemName: recipe.itemName },
      });
    }

    const nextCrafted = [...prev.craftedItems, recipe.itemName].slice(-MAX_CRAFTED_HISTORY);
    return {
      nextState: {
        ...prev,
        materials: nextMaterials,
        craftedItems: nextCrafted,
      },
      events,
      actionFacts: [
        {
          summary: `工坊锻造 ${recipe.itemName}${equip ? "（已装备）" : ""}${listForSale ? "（寄售当铺）" : ""}`,
          tags: ["crafting", "forge"],
        },
      ],
    };
  }

  if (actionType === "attach_grid_blob") {
    if (!isColdBlobRef(params.blobRef)) {
      return { rejected: true, reason: "attach_grid_blob requires a valid ColdBlobRef" };
    }
    const summary =
      typeof params.summary === "string" && params.summary.trim()
        ? params.summary.trim().slice(0, 120)
        : (params.blobRef.fallbackSummary ?? `营地蓝图 rev.${prev.gridRevision + 1}`);
    const nextRevision = prev.gridRevision + 1;
    return {
      nextState: {
        ...prev,
        baseGridRef: params.blobRef,
        baseGridSummary: summary,
        gridRevision: nextRevision,
      },
      actionFacts: [
        {
          summary: `更新营地大网格蓝图 rev.${nextRevision}（冷指针 ${params.blobRef.hash.slice(0, 8)}，${params.blobRef.byteLength}B）`,
          tags: ["crafting", "grid", "cold_blob"],
        },
      ],
    };
  }

  return { rejected: true, reason: `Unsupported stress-crafting action: ${actionType}` };
}
