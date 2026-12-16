import type { CustomDieSpec, DeterministicRng, DicePoolSpec } from "@mvu/protocol";
import { createMulberry32, fnv1a32 } from "./hash.js";
import { deepFreeze } from "./safety.js";

const MBTI_TYPES = [
  "INTJ",
  "INTP",
  "ENTJ",
  "ENTP",
  "INFJ",
  "INFP",
  "ENFJ",
  "ENFP",
  "ISTJ",
  "ISFJ",
  "ESTJ",
  "ESFJ",
  "ISTP",
  "ISFP",
  "ESTP",
  "ESFP",
] as const;

/**
 * Creates a deterministic pure-TS PRNG seeded strictly from immutable
 * turnUid + swipeUid + actionSeq (never collapsible floorIndex/swipeId).
 */
export function createDeterministicRng(
  turnUid: string,
  swipeUid: string,
  actionSeq = 0,
  salt = "mvu-v2-rng",
): DeterministicRng {
  const safeSeq = Number.isInteger(actionSeq) && actionSeq >= 0 ? actionSeq : 0;
  const seed = fnv1a32(`${salt}\u001f${turnUid}\u001f${swipeUid}\u001f${safeSeq}`);
  const nextRaw = createMulberry32(seed);

  const nextFloat = (): number => nextRaw();

  const nextInt = (min: number, max: number): number => {
    const lo = Math.ceil(Math.min(min, max));
    const hi = Math.floor(Math.max(min, max));
    if (hi <= lo) {
      return lo;
    }
    const span = hi - lo + 1;
    return lo + Math.floor(nextRaw() * span);
  };

  const rollDice = (count: number, sides: number): readonly number[] => {
    const safeCount = Math.max(0, Math.min(64, Math.floor(count)));
    const safeSides = Math.max(2, Math.min(1000, Math.floor(sides)));
    const rolls: number[] = [];
    for (let i = 0; i < safeCount; i++) {
      rolls.push(nextInt(1, safeSides));
    }
    return rolls;
  };

  const pick = <T>(items: readonly T[]): T => {
    if (items.length === 0) {
      throw new RangeError("Cannot pick from an empty array");
    }
    const idx = nextInt(0, items.length - 1);
    return items[idx] as T;
  };

  return {
    nextFloat,
    nextInt,
    rollDice,
    pick,
  };
}

export interface PreRolledDicePoolInput {
  readonly turnUid: string;
  readonly swipeUid: string;
  readonly d20Count?: number;
  readonly d100Count?: number;
  readonly damageCountPerDie?: number;
  readonly mbtiCount?: number;
  readonly customDice?: readonly CustomDieSpec[];
  readonly salt?: string;
}

export interface PreRolledCustomDiceEntry {
  readonly label: string;
  readonly sides: number;
  readonly rolls: readonly number[];
}

export interface PreRolledDicePool {
  readonly seedKey: string;
  /** Generic die-label -> pre-rolled results map across all active DicePoolSpecs. */
  readonly pools: Readonly<Record<string, readonly number[]>>;
  /** @deprecated Prefer `pools["d20"]` for ruleset-agnostic consumers. */
  readonly d20: readonly number[];
  /** @deprecated Prefer `pools["d100"]` for ruleset-agnostic consumers. */
  readonly d100: readonly number[];
  /** @deprecated Prefer `pools["d4"]`..`pools["d12"]` for ruleset-agnostic consumers. */
  readonly damageDice: Readonly<Record<"d4" | "d6" | "d8" | "d10" | "d12", readonly number[]>>;
  readonly customDice?: readonly PreRolledCustomDiceEntry[];
  /** @deprecated Ruleset-specific trait candidates; will move to plugin-owned pools. */
  readonly mbtiCandidates: readonly string[];
}

/**
 * Aggregates DicePoolSpec declarations from active plugins.
 * When at least one plugin supplies a DicePoolSpec, unset counts default to 0
 * so non-D20 systems (e.g. COC d100, WOD d10, pure narrative) do not emit
 * unnecessary D20/damage dice into Layer C.
 */
export function mergeDicePoolSpecs(
  specs: readonly (DicePoolSpec | undefined)[],
  fallbackToDefaults = true,
): Omit<PreRolledDicePoolInput, "turnUid" | "swipeUid"> {
  const active = specs.filter((spec): spec is DicePoolSpec => spec !== undefined);
  if (active.length === 0) {
    if (fallbackToDefaults) {
      return {};
    }
    return { d20Count: 0, d100Count: 0, damageCountPerDie: 0, mbtiCount: 0 };
  }

  let d20Count = 0;
  let d100Count = 0;
  let damageCountPerDie = 0;
  let mbtiCount = 0;
  const customMap = new Map<string, { sides: number; count: number; label: string }>();

  for (const spec of active) {
    if (spec.d20Count !== undefined)
      d20Count = Math.max(d20Count, Math.max(0, Math.floor(spec.d20Count)));
    if (spec.d100Count !== undefined)
      d100Count = Math.max(d100Count, Math.max(0, Math.floor(spec.d100Count)));
    if (spec.damageCountPerDie !== undefined) {
      damageCountPerDie = Math.max(
        damageCountPerDie,
        Math.max(0, Math.floor(spec.damageCountPerDie)),
      );
    }
    if (spec.mbtiCount !== undefined)
      mbtiCount = Math.max(mbtiCount, Math.max(0, Math.floor(spec.mbtiCount)));
    if (spec.customDice) {
      for (const cd of spec.customDice) {
        const sides = Math.max(2, Math.min(1000, Math.floor(cd.sides)));
        const count = Math.max(0, Math.min(20, Math.floor(cd.count)));
        if (count === 0) continue;
        const label = cd.label?.trim() || `d${sides}`;
        const key = `${label}::${sides}`;
        const prev = customMap.get(key);
        if (prev) {
          prev.count = Math.max(prev.count, count);
        } else {
          customMap.set(key, { sides, count, label });
        }
      }
    }
  }

  const customDice = [...customMap.values()];
  return {
    d20Count,
    d100Count,
    damageCountPerDie,
    mbtiCount,
    ...(customDice.length > 0 ? { customDice } : {}),
  };
}

/**
 * Generates a deterministic Depth-0 pre-rolled dice pool & unique MBTI candidates
 * (replaces ST {{roll}} macros with 100% deterministic, Swipe-safe pure TS PRNG).
 */
export function generatePreRolledDicePool(input: PreRolledDicePoolInput): PreRolledDicePool {
  const salt = input.salt ?? "mvu-v2-dice-pool";
  const d20Count = Math.max(0, Math.min(20, Math.floor(input.d20Count ?? 6)));
  const d100Count = Math.max(0, Math.min(20, Math.floor(input.d100Count ?? 3)));
  const damageCount = Math.max(0, Math.min(12, Math.floor(input.damageCountPerDie ?? 4)));
  const mbtiCount = Math.max(0, Math.min(MBTI_TYPES.length, Math.floor(input.mbtiCount ?? 3)));

  const rng = createDeterministicRng(input.turnUid, input.swipeUid, 0, salt);
  const d20 = rng.rollDice(d20Count, 20);
  const d100 = rng.rollDice(d100Count, 100);
  const damageDice = {
    d4: rng.rollDice(damageCount, 4),
    d6: rng.rollDice(damageCount, 6),
    d8: rng.rollDice(damageCount, 8),
    d10: rng.rollDice(damageCount, 10),
    d12: rng.rollDice(damageCount, 12),
  };

  // Fisher-Yates deterministic partial shuffle for unique MBTI candidates
  const pool = [...MBTI_TYPES];
  const mbtiCandidates: string[] = [];
  for (let i = 0; i < mbtiCount && pool.length > 0; i++) {
    const idx = rng.nextInt(0, pool.length - 1);
    const picked = pool[idx];
    if (picked !== undefined) {
      mbtiCandidates.push(picked);
      pool.splice(idx, 1);
    }
  }

  const customDiceEntries: PreRolledCustomDiceEntry[] = [];
  if (input.customDice && input.customDice.length > 0) {
    for (const spec of input.customDice) {
      const sides = Math.max(2, Math.min(1000, Math.floor(spec.sides)));
      const count = Math.max(0, Math.min(20, Math.floor(spec.count)));
      if (count === 0) continue;
      const label = spec.label?.trim() || `d${sides}`;
      customDiceEntries.push({
        label,
        sides,
        rolls: rng.rollDice(count, sides),
      });
    }
  }

  const pools: Record<string, readonly number[]> = {};
  if (d20.length > 0) pools.d20 = d20;
  if (d100.length > 0) pools.d100 = d100;
  for (const [dieKey, rolls] of Object.entries(damageDice)) {
    if (rolls.length > 0) pools[dieKey] = rolls;
  }
  for (const entry of customDiceEntries) {
    pools[entry.label] = entry.rolls;
  }

  return deepFreeze({
    seedKey: `${input.turnUid}:${input.swipeUid}`,
    pools,
    d20,
    d100,
    damageDice,
    ...(customDiceEntries.length > 0 ? { customDice: customDiceEntries } : {}),
    mbtiCandidates,
  });
}

export function formatPreRolledDicePool(pool: PreRolledDicePool): string {
  const lines: string[] = ["[DETERMINISTIC_DICE_POOL]"];
  if (pool.d20.length > 0) {
    lines.push(`d20: [${pool.d20.join(", ")}]`);
  }
  if (pool.d100.length > 0) {
    lines.push(`d100: [${pool.d100.join(", ")}]`);
  }
  const dmgParts: string[] = [];
  const dieKeys = ["d4", "d6", "d8", "d10", "d12"] as const;
  for (const key of dieKeys) {
    const arr = pool.damageDice[key];
    if (arr.length > 0) {
      dmgParts.push(`${key}=[${arr.join(",")}]`);
    }
  }
  if (dmgParts.length > 0) {
    lines.push(`damage: ${dmgParts.join(" ")}`);
  }
  if (pool.customDice && pool.customDice.length > 0) {
    const customParts = pool.customDice
      .filter((entry) => entry.rolls.length > 0)
      .map((entry) => `${entry.label}=[${entry.rolls.join(",")}]`);
    if (customParts.length > 0) {
      lines.push(`custom: ${customParts.join(" ")}`);
    }
  }
  if (pool.mbtiCandidates.length > 0) {
    lines.push(`mbti: [${pool.mbtiCandidates.join(", ")}]`);
  }
  return lines.join("\n");
}
