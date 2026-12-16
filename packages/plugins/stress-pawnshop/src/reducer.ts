import type {
  DomainEvent,
  DomainEventInput,
  PluginExecutionContext,
  PluginMutationOutput,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import {
  MAX_PAWN_STOCK_ITEMS,
  type PawnStockItem,
  type StressPawnshopDelta,
  type StressPawnshopState,
} from "./schema.js";

function clampInt(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, Math.round(value)));
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function createInitialStressPawnshopState(): StressPawnshopState {
  return {
    stock: {
      旧铜怀表: { name: "旧铜怀表", qty: 1, unitValue: 45, tier: "普通" },
      微光护符: { name: "微光护符", qty: 1, unitValue: 80, tier: "精良" },
    },
    totalRevenue: 0,
    transactionsCount: 0,
    reputation: 15,
    lastDeal: "",
  };
}

export function migrateStressPawnshopState(oldState: unknown): StressPawnshopState {
  const base = createInitialStressPawnshopState();
  if (!isRecord(oldState)) return base;

  const stock: Record<string, PawnStockItem> = {};
  if (isRecord(oldState.stock)) {
    let count = 0;
    for (const [key, rawItem] of Object.entries(oldState.stock)) {
      if (count >= MAX_PAWN_STOCK_ITEMS) break;
      if (!isRecord(rawItem)) continue;
      const name =
        typeof rawItem.name === "string" && rawItem.name.trim()
          ? rawItem.name.trim().slice(0, 48)
          : key.slice(0, 48);
      const qty = typeof rawItem.qty === "number" ? clampInt(rawItem.qty, 1, 999) : 1;
      const unitValue =
        typeof rawItem.unitValue === "number" ? clampInt(rawItem.unitValue, 1, 100000) : 10;
      const tier =
        typeof rawItem.tier === "string" && rawItem.tier.trim()
          ? rawItem.tier.trim().slice(0, 16)
          : "普通";
      stock[name] = { name, qty, unitValue, tier };
      count += 1;
    }
  }

  return {
    stock: Object.keys(stock).length > 0 || isRecord(oldState.stock) ? stock : base.stock,
    totalRevenue:
      typeof oldState.totalRevenue === "number"
        ? clampInt(oldState.totalRevenue, 0, 10_000_000)
        : base.totalRevenue,
    transactionsCount:
      typeof oldState.transactionsCount === "number"
        ? clampInt(oldState.transactionsCount, 0, 100_000)
        : base.transactionsCount,
    reputation:
      typeof oldState.reputation === "number"
        ? clampInt(oldState.reputation, 0, 100)
        : base.reputation,
    lastDeal:
      typeof oldState.lastDeal === "string" ? oldState.lastDeal.slice(0, 120) : base.lastDeal,
  };
}

export function reduceStressPawnshopState(
  prev: StressPawnshopState,
  delta: StressPawnshopDelta,
  _world: WorldDomainSnapshot,
): StressPawnshopState {
  return {
    ...prev,
    reputation: clampInt(prev.reputation + (delta.reputationDelta ?? 0), 0, 100),
    lastDeal: delta.note !== undefined ? delta.note.slice(0, 120) : prev.lastDeal,
  };
}

export function handleStressPawnshopAction(
  prev: StressPawnshopState,
  actionType: string,
  params: Readonly<Record<string, unknown>>,
  ctx: PluginExecutionContext,
): PluginMutationOutput<StressPawnshopState> {
  if (actionType === "pawn_intake") {
    const rawName = typeof params.itemName === "string" ? params.itemName.trim() : "";
    if (!rawName) return { rejected: true, reason: "pawn_intake requires non-empty itemName" };
    const name = rawName.slice(0, 48);
    const qty = typeof params.qty === "number" ? clampInt(params.qty, 1, 99) : 1;
    const unitValue =
      typeof params.unitValue === "number" ? clampInt(params.unitValue, 1, 100000) : 0;
    if (unitValue <= 0)
      return { rejected: true, reason: "pawn_intake requires positive unitValue" };
    const tier =
      typeof params.tier === "string" && params.tier.trim()
        ? params.tier.trim().slice(0, 16)
        : "普通";

    const existing = prev.stock[name];
    if (!existing && Object.keys(prev.stock).length >= MAX_PAWN_STOCK_ITEMS) {
      return { rejected: true, reason: "Pawnshop stock capacity reached" };
    }

    const buyCost = Math.max(1, Math.round(unitValue * qty * 0.6));
    const nextStock: Record<string, PawnStockItem> = {
      ...prev.stock,
      [name]: {
        name,
        qty: (existing?.qty ?? 0) + qty,
        unitValue,
        tier,
      },
    };
    const dealText = `收当 ${name}×${qty}（支出 ${buyCost}G）`;
    const events: DomainEventInput[] = [
      { type: "mvu.gold.delta", payload: { delta: -buyCost, reason: dealText } },
    ];
    return {
      nextState: {
        ...prev,
        stock: nextStock,
        transactionsCount: prev.transactionsCount + 1,
        lastDeal: dealText,
      },
      events,
      actionFacts: [{ summary: dealText, tags: ["pawnshop", "intake"] }],
    };
  }

  if (actionType === "sell_stock") {
    const rawName = typeof params.itemName === "string" ? params.itemName.trim() : "";
    const existing = rawName ? prev.stock[rawName] : undefined;
    if (!existing) return { rejected: true, reason: `Stock item '${rawName}' not found` };
    const qty = typeof params.qty === "number" ? clampInt(params.qty, 1, existing.qty) : 1;
    if (qty > existing.qty) return { rejected: true, reason: "Insufficient stock quantity" };
    const markupPct =
      typeof params.markupPct === "number" ? clampInt(params.markupPct, 80, 200) : 120;
    const revenue = Math.max(1, Math.round((existing.unitValue * qty * markupPct) / 100));

    const nextStock: Record<string, PawnStockItem> = { ...prev.stock };
    if (existing.qty <= qty) {
      delete nextStock[existing.name];
    } else {
      nextStock[existing.name] = { ...existing, qty: existing.qty - qty };
    }

    const dealText = `售出 ${existing.name}×${qty}（收入 +${revenue}G）`;
    const events: DomainEventInput[] = [
      { type: "mvu.gold.delta", payload: { delta: revenue, reason: dealText } },
    ];
    return {
      nextState: {
        ...prev,
        stock: nextStock,
        totalRevenue: prev.totalRevenue + revenue,
        transactionsCount: prev.transactionsCount + 1,
        reputation: clampInt(prev.reputation + 2, 0, 100),
        lastDeal: dealText,
      },
      events,
      actionFacts: [{ summary: dealText, tags: ["pawnshop", "sell"] }],
    };
  }

  if (actionType === "appraise_stock") {
    const rawName = typeof params.itemName === "string" ? params.itemName.trim() : "";
    const existing = rawName ? prev.stock[rawName] : undefined;
    if (!existing) return { rejected: true, reason: `Stock item '${rawName}' not found` };
    const factor = ctx.rng.nextInt(95, 130);
    const appraised = Math.max(1, Math.round((existing.unitValue * factor) / 100));
    const dealText = `估价 ${existing.name} -> ${appraised}G (${factor}%)`;
    return {
      nextState: {
        ...prev,
        stock: {
          ...prev.stock,
          [existing.name]: { ...existing, unitValue: appraised },
        },
        lastDeal: dealText,
      },
      actionFacts: [{ summary: dealText, tags: ["pawnshop", "appraise"] }],
    };
  }

  return { rejected: true, reason: `Unsupported stress-pawnshop action: ${actionType}` };
}

export function handleStressPawnshopEvent(
  prev: StressPawnshopState,
  event: DomainEvent,
  _ctx: PluginExecutionContext,
): PluginMutationOutput<StressPawnshopState> {
  if (event.type === "stress.crafting.forged") {
    const listForSale = event.payload.listForSale === true;
    const itemName =
      typeof event.payload.itemName === "string" ? event.payload.itemName.trim() : "";
    const unitValue =
      typeof event.payload.unitValue === "number"
        ? clampInt(event.payload.unitValue, 1, 100000)
        : 60;
    const tier = typeof event.payload.tier === "string" ? event.payload.tier.slice(0, 16) : "精良";
    if (!listForSale || !itemName) return { nextState: prev };
    const existing = prev.stock[itemName];
    if (!existing && Object.keys(prev.stock).length >= MAX_PAWN_STOCK_ITEMS) {
      return { nextState: prev };
    }
    return {
      nextState: {
        ...prev,
        stock: {
          ...prev.stock,
          [itemName]: {
            name: itemName,
            qty: (existing?.qty ?? 0) + 1,
            unitValue,
            tier,
          },
        },
        lastDeal: `工坊寄售入库：${itemName}`,
      },
    };
  }
  return { nextState: prev };
}
