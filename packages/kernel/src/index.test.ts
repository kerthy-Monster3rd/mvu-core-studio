import { describe, it, expect } from "vitest";
import type { FloorRecord, SessionStateEnvelope } from "@mvu/protocol";
import {
  fnv1a32,
  fnv1aHex,
  normalizeContentForFingerprint,
  computeContentFingerprint,
  createMulberry32,
  createTurnPrng,
  createDeterministicUid,
  assertJsonSerializable,
  deepFreeze,
  deepClonePlain,
  findAncestorCommittedFloor,
  shouldSkipBeforeGenerate,
} from "./index.js";

function makeEnvelope(turnUid: string, hp: number): SessionStateEnvelope {
  return {
    meta: {
      turnUid,
      swipeUid: `${turnUid}-s0`,
      contentFingerprint: fnv1aHex(turnUid),
      status: "committed",
      updatedAtMs: 1000,
      schemaVersions: { "core-stats-ref": 1 },
    },
    namespaces: { "core-stats-ref": { hp } },
  };
}

describe("@mvu/kernel core hashing, PRNG, and safety primitives", () => {
  it("produces deterministic FNV-1a hashes, normalized fingerprints, and Mulberry32 sequences", () => {
    expect(fnv1a32("turn-1")).toBe(fnv1a32("turn-1"));
    expect(fnv1aHex("turn-1")).toBe(fnv1aHex("turn-1"));
    expect(fnv1aHex("turn-1")).not.toBe(fnv1aHex("turn-2"));

    expect(normalizeContentForFingerprint("  hello\r\nworld\r  ")).toBe("hello\nworld");
    expect(computeContentFingerprint("  hello\r\nworld  ")).toBe(
      computeContentFingerprint("hello\nworld"),
    );
    expect(computeContentFingerprint("hello\nworld")).not.toBe(
      computeContentFingerprint("hello\nworld!"),
    );

    const a = createMulberry32(42);
    const b = createMulberry32(42);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);

    const prng1 = createTurnPrng("turn-abc", "swipe-0");
    const prng2 = createTurnPrng("turn-abc", "swipe-0");
    const prngOtherSwipe = createTurnPrng("turn-abc", "swipe-1");
    expect([prng1(), prng1(), prng1()]).toEqual([prng2(), prng2(), prng2()]);
    expect(prng1()).not.toBe(prngOtherSwipe());

    const uidA = createDeterministicUid("turn", "seed-1", 0);
    const uidB = createDeterministicUid("turn", "seed-1", 0);
    const uidC = createDeterministicUid("turn", "seed-1", 1);
    expect(uidA).toBe(uidB);
    expect(uidA).not.toBe(uidC);
  });

  it("rejects non-serializable values (NaN, Infinity, BigInt, circular refs, non-plain objects)", () => {
    expect(assertJsonSerializable({ hp: 100, tags: ["a", "b"], ok: true, empty: null }).ok).toBe(
      true,
    );

    const nanCheck = assertJsonSerializable({ hp: Number.NaN });
    expect(nanCheck.ok).toBe(false);
    if (!nanCheck.ok) {
      expect(nanCheck.reason).toBe("NON_FINITE_NUMBER");
      expect(nanCheck.path).toBe("$.hp");
    }

    const infCheck = assertJsonSerializable({ mana: Number.POSITIVE_INFINITY });
    expect(infCheck.ok).toBe(false);
    if (!infCheck.ok) {
      expect(infCheck.reason).toBe("NON_FINITE_NUMBER");
    }

    const negInfCheck = assertJsonSerializable({ mana: Number.NEGATIVE_INFINITY });
    expect(negInfCheck.ok).toBe(false);

    const bigIntCheck = assertJsonSerializable({ gold: 42n });
    expect(bigIntCheck.ok).toBe(false);
    if (!bigIntCheck.ok) {
      expect(bigIntCheck.reason).toBe("BIGINT");
    }

    const circular: Record<string, unknown> = { name: "loop" };
    circular.self = circular;
    const circularCheck = assertJsonSerializable(circular);
    expect(circularCheck.ok).toBe(false);
    if (!circularCheck.ok) {
      expect(circularCheck.reason).toBe("CIRCULAR_REFERENCE");
    }

    const sharedLeaf = { x: 1 };
    expect(assertJsonSerializable({ left: sharedLeaf, right: sharedLeaf }).ok).toBe(true);

    const mapCheck = assertJsonSerializable({ items: new Map<string, number>() });
    expect(mapCheck.ok).toBe(false);
    if (!mapCheck.ok) {
      expect(mapCheck.reason).toBe("UNSUPPORTED_OBJECT");
    }

    const undefCheck = assertJsonSerializable({ arr: [1, undefined] });
    expect(undefCheck.ok).toBe(false);
    if (!undefCheck.ok) {
      expect(undefCheck.reason).toBe("UNDEFINED_VALUE");
    }
  });

  it("blocks in-place mutation via deepFreeze and isolates references via deepClonePlain", () => {
    const source = { stats: { hp: 100 }, items: ["lantern"] };
    const cloned = deepClonePlain(source) as { stats: { hp: number }; items: string[] };
    cloned.stats.hp = 50;
    expect(source.stats.hp).toBe(100);

    const frozen = deepFreeze({ stats: { hp: 100 }, items: ["lantern"] });
    expect(() => {
      (frozen.stats as { hp: number }).hp = 1;
    }).toThrow(TypeError);
    expect(() => {
      (frozen.items as string[]).push("sword");
    }).toThrow(TypeError);
  });

  it("enforces 5-mode ancestor AI snapshot lookup without future-state leakage", () => {
    const floors: FloorRecord[] = [
      { turnUid: "u1", role: "user", status: "committed", content: "hi", state: null },
      {
        turnUid: "a1",
        role: "assistant",
        status: "committed",
        content: "ok",
        state: makeEnvelope("a1", 90),
      },
      { turnUid: "u2", role: "user", status: "committed", content: "fight", state: null },
      {
        turnUid: "a2",
        role: "assistant",
        status: "committed",
        content: "hit",
        state: makeEnvelope("a2", 75),
      },
      { turnUid: "a3", role: "assistant", status: "sync_failed", content: "err", state: null },
    ];

    expect(findAncestorCommittedFloor(floors, "normal").ancestorFloor?.turnUid).toBe("a2");
    expect(findAncestorCommittedFloor(floors, "swipe", 3).ancestorFloor?.turnUid).toBe("a1");
    expect(findAncestorCommittedFloor(floors, "regenerate", 3).ancestorFloor?.turnUid).toBe("a1");
    expect(findAncestorCommittedFloor(floors, "continue", 3).ancestorFloor?.turnUid).toBe("a1");

    const imp = findAncestorCommittedFloor(floors, "impersonate");
    expect(imp.ancestorFloor?.turnUid).toBe("a2");
    expect(imp.shouldWriteBack).toBe(false);
  });

  it("guards dryRun, quiet, and reentrancy depth in onBeforeGenerate", () => {
    expect(
      shouldSkipBeforeGenerate({
        mode: "normal",
        dryRun: true,
        rawType: "normal",
        quietReentrancyDepth: 0,
      }),
    ).toBe(true);
    expect(
      shouldSkipBeforeGenerate({
        mode: "normal",
        dryRun: false,
        rawType: "quiet",
        quietReentrancyDepth: 0,
      }),
    ).toBe(true);
    expect(
      shouldSkipBeforeGenerate({
        mode: "normal",
        dryRun: false,
        rawType: "normal",
        quietReentrancyDepth: 1,
      }),
    ).toBe(true);
    expect(
      shouldSkipBeforeGenerate({
        mode: "normal",
        dryRun: false,
        rawType: "normal",
        quietReentrancyDepth: 0,
      }),
    ).toBe(false);
  });
});
