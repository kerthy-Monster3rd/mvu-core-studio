import type { MvuPlugin, StageCue, WorldDomainSnapshot } from "@mvu/protocol";

export const CORE_STATS_INVENTORY_CAP = 40;
export const CORE_STATS_RELATIONSHIPS_CAP = 20;
export const CORE_STATS_SCHEMA_VERSION = 2;

export type RelationshipTier = "hostile" | "neutral" | "friendly" | "bonded";

export interface InventoryItem {
  readonly id: string;
  readonly name: string;
  readonly qty: number;
  readonly weight?: number;
}

export interface RelationshipEntry {
  readonly actorId: string;
  readonly name: string;
  readonly affinity: number;
  readonly tier: RelationshipTier;
}

export interface CoreStatsState {
  readonly hp: number;
  readonly maxHp: number;
  readonly mp: number;
  readonly maxMp: number;
  readonly stamina: number;
  readonly maxStamina: number;
  readonly gold: number;
  readonly load: number;
  readonly maxLoad: number;
  readonly encumbered: boolean;
  readonly criticalHp: boolean;
  readonly exhausted: boolean;
  readonly derivedTags: readonly string[];
  readonly inventory: readonly InventoryItem[];
  readonly relationships: readonly RelationshipEntry[];
}

export interface InventoryAddOp {
  readonly id: string;
  readonly name: string;
  readonly qty: number;
  readonly weight?: number;
}

export interface InventoryRemoveOp {
  readonly id: string;
  readonly qty: number;
}

export interface RelationshipDeltaOp {
  readonly actorId: string;
  readonly name?: string;
  readonly affinityDelta: number;
}

export interface CoreStatsDelta {
  readonly hpDelta?: number;
  readonly mpDelta?: number;
  readonly staminaDelta?: number;
  readonly goldDelta?: number;
  readonly loadDelta?: number;
  readonly inventoryAdd?: readonly InventoryAddOp[];
  readonly inventoryRemove?: readonly InventoryRemoveOp[];
  readonly relationshipDeltas?: readonly RelationshipDeltaOp[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isFiniteInRange(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;
}

function isBoundedString(value: unknown, minLen: number, maxLen: number): value is string {
  return typeof value === "string" && value.length >= minLen && value.length <= maxLen;
}

export function computeRelationshipTier(affinity: number): RelationshipTier {
  if (affinity <= -25) return "hostile";
  if (affinity >= 70) return "bonded";
  if (affinity >= 25) return "friendly";
  return "neutral";
}

function computeDerivedFlags(
  hp: number,
  maxHp: number,
  stamina: number,
  load: number,
  maxLoad: number,
): {
  readonly encumbered: boolean;
  readonly criticalHp: boolean;
  readonly exhausted: boolean;
  readonly derivedTags: readonly string[];
} {
  const encumbered = load > maxLoad;
  const criticalHp = hp <= Math.floor(maxHp * 0.2);
  const exhausted = stamina <= 0;
  const tags: string[] = [];
  if (encumbered) tags.push("ENCUMBERED");
  if (criticalHp) tags.push("CRITICAL_HP");
  if (exhausted) tags.push("EXHAUSTED");
  return { encumbered, criticalHp, exhausted, derivedTags: tags };
}

function sanitizeInventory(raw: unknown): readonly InventoryItem[] {
  if (!Array.isArray(raw)) return [];
  const items: InventoryItem[] = [];
  for (const entry of raw) {
    if (items.length >= CORE_STATS_INVENTORY_CAP) break;
    if (!isRecord(entry)) continue;
    if (
      !isBoundedString(entry.id, 1, 64) ||
      !isBoundedString(entry.name, 1, 64) ||
      !isFiniteInRange(entry.qty, 1, 9999)
    ) {
      continue;
    }
    const weight =
      entry.weight !== undefined && isFiniteInRange(entry.weight, 0, 500)
        ? entry.weight
        : undefined;
    items.push({
      id: entry.id,
      name: entry.name,
      qty: Math.floor(entry.qty),
      ...(weight !== undefined ? { weight } : {}),
    });
  }
  return items;
}

function sanitizeRelationships(raw: unknown): readonly RelationshipEntry[] {
  if (!Array.isArray(raw)) return [];
  const entries: RelationshipEntry[] = [];
  for (const entry of raw) {
    if (entries.length >= CORE_STATS_RELATIONSHIPS_CAP) break;
    if (!isRecord(entry)) continue;
    if (
      !isBoundedString(entry.actorId, 1, 64) ||
      !isBoundedString(entry.name, 1, 64) ||
      !isFiniteInRange(entry.affinity, -100, 100)
    ) {
      continue;
    }
    const affinity = Math.round(entry.affinity);
    entries.push({
      actorId: entry.actorId,
      name: entry.name,
      affinity,
      tier: computeRelationshipTier(affinity),
    });
  }
  return entries;
}

function validateInventoryAdd(
  raw: unknown,
):
  | { readonly ok: true; readonly value: readonly InventoryAddOp[] }
  | { readonly ok: false; readonly reason: string } {
  if (!Array.isArray(raw)) {
    return { ok: false, reason: "inventoryAdd must be an array" };
  }
  if (raw.length > 10) {
    return { ok: false, reason: "inventoryAdd exceeds max 10 items per turn" };
  }
  const parsed: InventoryAddOp[] = [];
  for (const item of raw) {
    if (!isRecord(item)) {
      return { ok: false, reason: "inventoryAdd item must be an object" };
    }
    if (!isBoundedString(item.id, 1, 64) || !isBoundedString(item.name, 1, 64)) {
      return { ok: false, reason: "inventoryAdd id/name must be 1..64 chars" };
    }
    if (!isFiniteInRange(item.qty, 1, 999)) {
      return { ok: false, reason: "inventoryAdd qty out of bounds (1..999)" };
    }
    if (item.weight !== undefined && !isFiniteInRange(item.weight, 0, 500)) {
      return { ok: false, reason: "inventoryAdd weight out of bounds (0..500)" };
    }
    parsed.push({
      id: item.id,
      name: item.name,
      qty: Math.floor(item.qty),
      ...(item.weight !== undefined ? { weight: item.weight } : {}),
    });
  }
  return { ok: true, value: parsed };
}

function validateInventoryRemove(
  raw: unknown,
):
  | { readonly ok: true; readonly value: readonly InventoryRemoveOp[] }
  | { readonly ok: false; readonly reason: string } {
  if (!Array.isArray(raw)) {
    return { ok: false, reason: "inventoryRemove must be an array" };
  }
  if (raw.length > 10) {
    return { ok: false, reason: "inventoryRemove exceeds max 10 items per turn" };
  }
  const parsed: InventoryRemoveOp[] = [];
  for (const item of raw) {
    if (!isRecord(item)) {
      return { ok: false, reason: "inventoryRemove item must be an object" };
    }
    if (!isBoundedString(item.id, 1, 64)) {
      return { ok: false, reason: "inventoryRemove id must be 1..64 chars" };
    }
    if (!isFiniteInRange(item.qty, 1, 999)) {
      return { ok: false, reason: "inventoryRemove qty out of bounds (1..999)" };
    }
    parsed.push({ id: item.id, qty: Math.floor(item.qty) });
  }
  return { ok: true, value: parsed };
}

function validateRelationshipDeltas(
  raw: unknown,
):
  | { readonly ok: true; readonly value: readonly RelationshipDeltaOp[] }
  | { readonly ok: false; readonly reason: string } {
  if (!Array.isArray(raw)) {
    return { ok: false, reason: "relationshipDeltas must be an array" };
  }
  if (raw.length > 10) {
    return { ok: false, reason: "relationshipDeltas exceeds max 10 entries per turn" };
  }
  const parsed: RelationshipDeltaOp[] = [];
  for (const item of raw) {
    if (!isRecord(item)) {
      return { ok: false, reason: "relationshipDeltas item must be an object" };
    }
    if (!isBoundedString(item.actorId, 1, 64)) {
      return { ok: false, reason: "relationshipDeltas actorId must be 1..64 chars" };
    }
    if (item.name !== undefined && !isBoundedString(item.name, 1, 64)) {
      return { ok: false, reason: "relationshipDeltas name must be 1..64 chars" };
    }
    if (!isFiniteInRange(item.affinityDelta, -50, 50)) {
      return { ok: false, reason: "relationshipDeltas affinityDelta out of bounds (-50..50)" };
    }
    parsed.push({
      actorId: item.actorId,
      ...(item.name !== undefined ? { name: item.name } : {}),
      affinityDelta: item.affinityDelta,
    });
  }
  return { ok: true, value: parsed };
}

function isCoreStatsState(value: unknown): value is CoreStatsState {
  return (
    isRecord(value) &&
    typeof value.hp === "number" &&
    typeof value.maxHp === "number" &&
    typeof value.encumbered === "boolean" &&
    typeof value.criticalHp === "boolean" &&
    typeof value.exhausted === "boolean"
  );
}

export function createCoreStatsRefPlugin(): MvuPlugin<CoreStatsState, CoreStatsDelta> {
  return {
    id: "core-stats-ref",
    version: "0.2.0",
    schemaVersion: CORE_STATS_SCHEMA_VERSION,
    initialState: (): CoreStatsState => ({
      hp: 100,
      maxHp: 100,
      mp: 50,
      maxMp: 50,
      stamina: 100,
      maxStamina: 100,
      gold: 0,
      load: 0,
      maxLoad: 50,
      encumbered: false,
      criticalHp: false,
      exhausted: false,
      derivedTags: [],
      inventory: [],
      relationships: [],
    }),
    migrate(oldState: unknown, _fromVersion: number): CoreStatsState {
      const base = this.initialState();
      if (!isRecord(oldState)) {
        return base;
      }
      if (
        !isFiniteInRange(oldState.hp, 0, 9999) ||
        !isFiniteInRange(oldState.maxHp, 1, 9999) ||
        !isFiniteInRange(oldState.load, 0, 9999) ||
        !isFiniteInRange(oldState.maxLoad, 1, 9999)
      ) {
        return base;
      }

      const hp = Math.min(oldState.hp, oldState.maxHp);
      const maxHp = oldState.maxHp;
      const maxMp = isFiniteInRange(oldState.maxMp, 1, 9999) ? oldState.maxMp : base.maxMp;
      const mp = isFiniteInRange(oldState.mp, 0, maxMp) ? oldState.mp : Math.min(base.mp, maxMp);
      const maxStamina = isFiniteInRange(oldState.maxStamina, 1, 9999)
        ? oldState.maxStamina
        : base.maxStamina;
      const stamina = isFiniteInRange(oldState.stamina, 0, maxStamina)
        ? oldState.stamina
        : Math.min(base.stamina, maxStamina);
      const gold = isFiniteInRange(oldState.gold, 0, 9_999_999)
        ? Math.floor(oldState.gold)
        : base.gold;
      const load = oldState.load;
      const maxLoad = oldState.maxLoad;
      const derived = computeDerivedFlags(hp, maxHp, stamina, load, maxLoad);

      return {
        hp,
        maxHp,
        mp,
        maxMp,
        stamina,
        maxStamina,
        gold,
        load,
        maxLoad,
        ...derived,
        inventory: sanitizeInventory(oldState.inventory),
        relationships: sanitizeRelationships(oldState.relationships),
      };
    },
    extractionSpec: {
      promptHint:
        "Extract optional deltas: hpDelta (-500..500), mpDelta (-500..500), staminaDelta (-500..500), goldDelta (-100000..100000), loadDelta (-200..200), inventoryAdd ([{id,name,qty,weight?}]), inventoryRemove ([{id,qty}]), relationshipDeltas ([{actorId,name?,affinityDelta:-50..50}]).",
      collectionCaps: {
        inventory: CORE_STATS_INVENTORY_CAP,
        relationships: CORE_STATS_RELATIONSHIPS_CAP,
      },
      validate(raw: unknown) {
        if (!isRecord(raw)) {
          return { ok: false, reason: "Delta must be an object" };
        }
        const hpDelta = raw.hpDelta;
        const mpDelta = raw.mpDelta;
        const staminaDelta = raw.staminaDelta;
        const goldDelta = raw.goldDelta;
        const loadDelta = raw.loadDelta;

        if (hpDelta !== undefined && !isFiniteInRange(hpDelta, -500, 500)) {
          return { ok: false, reason: "hpDelta out of bounds" };
        }
        if (mpDelta !== undefined && !isFiniteInRange(mpDelta, -500, 500)) {
          return { ok: false, reason: "mpDelta out of bounds" };
        }
        if (staminaDelta !== undefined && !isFiniteInRange(staminaDelta, -500, 500)) {
          return { ok: false, reason: "staminaDelta out of bounds" };
        }
        if (goldDelta !== undefined && !isFiniteInRange(goldDelta, -100_000, 100_000)) {
          return { ok: false, reason: "goldDelta out of bounds" };
        }
        if (loadDelta !== undefined && !isFiniteInRange(loadDelta, -200, 200)) {
          return { ok: false, reason: "loadDelta out of bounds" };
        }

        let inventoryAdd: readonly InventoryAddOp[] | undefined;
        if (raw.inventoryAdd !== undefined) {
          const checked = validateInventoryAdd(raw.inventoryAdd);
          if (!checked.ok) return checked;
          inventoryAdd = checked.value;
        }

        let inventoryRemove: readonly InventoryRemoveOp[] | undefined;
        if (raw.inventoryRemove !== undefined) {
          const checked = validateInventoryRemove(raw.inventoryRemove);
          if (!checked.ok) return checked;
          inventoryRemove = checked.value;
        }

        let relationshipDeltas: readonly RelationshipDeltaOp[] | undefined;
        if (raw.relationshipDeltas !== undefined) {
          const checked = validateRelationshipDeltas(raw.relationshipDeltas);
          if (!checked.ok) return checked;
          relationshipDeltas = checked.value;
        }

        return {
          ok: true,
          value: {
            ...(hpDelta !== undefined ? { hpDelta } : {}),
            ...(mpDelta !== undefined ? { mpDelta } : {}),
            ...(staminaDelta !== undefined ? { staminaDelta } : {}),
            ...(goldDelta !== undefined ? { goldDelta } : {}),
            ...(loadDelta !== undefined ? { loadDelta } : {}),
            ...(inventoryAdd !== undefined ? { inventoryAdd } : {}),
            ...(inventoryRemove !== undefined ? { inventoryRemove } : {}),
            ...(relationshipDeltas !== undefined ? { relationshipDeltas } : {}),
          },
        };
      },
    },
    reduce(
      prev: CoreStatsState,
      delta: CoreStatsDelta,
      _world: WorldDomainSnapshot,
    ): CoreStatsState {
      const nextHp = Math.max(0, Math.min(prev.maxHp, prev.hp + (delta.hpDelta ?? 0)));
      const nextMp = Math.max(0, Math.min(prev.maxMp, prev.mp + (delta.mpDelta ?? 0)));
      const nextStamina = Math.max(
        0,
        Math.min(prev.maxStamina, prev.stamina + (delta.staminaDelta ?? 0)),
      );
      const nextGold = Math.max(0, Math.floor(prev.gold + (delta.goldDelta ?? 0)));
      const nextLoad = Math.max(0, prev.load + (delta.loadDelta ?? 0));

      // Inventory update (capped at CORE_STATS_INVENTORY_CAP)
      const invMap = new Map<string, InventoryItem>();
      for (const item of prev.inventory) {
        invMap.set(item.id, item);
      }
      if (delta.inventoryAdd) {
        for (const op of delta.inventoryAdd) {
          const existing = invMap.get(op.id);
          if (existing) {
            invMap.set(op.id, {
              ...existing,
              name: op.name,
              qty: Math.min(9999, existing.qty + op.qty),
              ...(op.weight !== undefined ? { weight: op.weight } : {}),
            });
          } else if (invMap.size < CORE_STATS_INVENTORY_CAP) {
            invMap.set(op.id, {
              id: op.id,
              name: op.name,
              qty: op.qty,
              ...(op.weight !== undefined ? { weight: op.weight } : {}),
            });
          }
        }
      }
      if (delta.inventoryRemove) {
        for (const op of delta.inventoryRemove) {
          const existing = invMap.get(op.id);
          if (!existing) continue;
          const remaining = existing.qty - op.qty;
          if (remaining <= 0) {
            invMap.delete(op.id);
          } else {
            invMap.set(op.id, { ...existing, qty: remaining });
          }
        }
      }
      const nextInventory = [...invMap.values()];

      // Relationships update (capped at CORE_STATS_RELATIONSHIPS_CAP)
      const relMap = new Map<string, RelationshipEntry>();
      for (const rel of prev.relationships) {
        relMap.set(rel.actorId, rel);
      }
      if (delta.relationshipDeltas) {
        for (const op of delta.relationshipDeltas) {
          const existing = relMap.get(op.actorId);
          if (existing) {
            const affinity = Math.max(
              -100,
              Math.min(100, Math.round(existing.affinity + op.affinityDelta)),
            );
            relMap.set(op.actorId, {
              actorId: existing.actorId,
              name: op.name ?? existing.name,
              affinity,
              tier: computeRelationshipTier(affinity),
            });
          } else if (relMap.size < CORE_STATS_RELATIONSHIPS_CAP) {
            const affinity = Math.max(-100, Math.min(100, Math.round(op.affinityDelta)));
            relMap.set(op.actorId, {
              actorId: op.actorId,
              name: op.name ?? op.actorId,
              affinity,
              tier: computeRelationshipTier(affinity),
            });
          }
        }
      }
      const nextRelationships = [...relMap.values()];

      const derived = computeDerivedFlags(nextHp, prev.maxHp, nextStamina, nextLoad, prev.maxLoad);

      return {
        ...prev,
        hp: nextHp,
        mp: nextMp,
        stamina: nextStamina,
        gold: nextGold,
        load: nextLoad,
        ...derived,
        inventory: nextInventory,
        relationships: nextRelationships,
      };
    },
    formatSummary(state: CoreStatsState): string {
      const tags = state.derivedTags.map((t) => `[${t}]`).join(" ");
      const tagPart = tags.length > 0 ? ` ${tags}` : "";
      const bagPart =
        state.inventory.length > 0
          ? ` | Bag ${state.inventory.length}/${CORE_STATS_INVENTORY_CAP}`
          : "";
      const relPart =
        state.relationships.length > 0
          ? ` | Rel ${state.relationships.map((r) => `${r.name}:${r.affinity}(${r.tier})`).join(",")}`
          : "";
      return `HP ${state.hp}/${state.maxHp} | MP ${state.mp}/${state.maxMp} | STA ${state.stamina}/${state.maxStamina} | Gold ${state.gold} | Load ${state.load}/${state.maxLoad}${bagPart}${relPart}${tagPart}`;
    },
    postCommit(
      committedState: Readonly<Record<string, unknown>>,
      _world: WorldDomainSnapshot,
    ): readonly StageCue[] {
      const own = committedState["core-stats-ref"];
      if (!isCoreStatsState(own)) {
        return [];
      }
      const cues: StageCue[] = [];
      if (own.criticalHp) {
        cues.push({
          type: "status_alert",
          actors: ["player"],
          deltas: { hp: own.hp, maxHp: own.maxHp },
          tone: "critical",
          tags: ["CRITICAL_HP"],
        });
      }
      if (own.encumbered) {
        cues.push({
          type: "status_alert",
          actors: ["player"],
          deltas: { load: own.load, maxLoad: own.maxLoad },
          tone: "warning",
          tags: ["ENCUMBERED"],
        });
      }
      if (own.exhausted) {
        cues.push({
          type: "status_alert",
          actors: ["player"],
          deltas: { stamina: own.stamina },
          tone: "warning",
          tags: ["EXHAUSTED"],
        });
      }
      return cues;
    },
  };
}
export * from "./cocSanity.js";
