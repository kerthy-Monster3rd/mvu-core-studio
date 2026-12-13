import type { DeterministicRng } from "@mvu/protocol";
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
  "ESFP"
] as const;

/**
 * Creates a deterministic pure-TS PRNG seeded strictly from immutable
 * turnUid + swipeUid + actionSeq (never collapsible floorIndex/swipeId).
 */
export function createDeterministicRng(
  turnUid: string,
  swipeUid: string,
  actionSeq = 0,
  salt = "mvu-v2-rng"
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
    pick
  };
}

export interface PreRolledDicePoolInput {
  readonly turnUid: string;
  readonly swipeUid: string;
  readonly d20Count?: number;
  readonly d100Count?: number;
  readonly damageCountPerDie?: number;
  readonly mbtiCount?: number;
  readonly salt?: string;
}

export interface PreRolledDicePool {
  readonly seedKey: string;
  readonly d20: readonly number[];
  readonly d100: readonly number[];
  readonly damageDice: Readonly<Record<"d4" | "d6" | "d8" | "d10" | "d12", readonly number[]>>;
  readonly mbtiCandidates: readonly string[];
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
    d12: rng.rollDice(damageCount, 12)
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

  return deepFreeze({
    seedKey: `${input.turnUid}:${input.swipeUid}`,
    d20,
    d100,
    damageDice,
    mbtiCandidates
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
  if (pool.mbtiCandidates.length > 0) {
    lines.push(`mbti: [${pool.mbtiCandidates.join(", ")}]`);
  }
  return lines.join("\n");
}
