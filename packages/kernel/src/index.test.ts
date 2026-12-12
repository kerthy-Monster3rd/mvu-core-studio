import { describe, it, expect } from "vitest";
import type { FloorRecord, SessionStateEnvelope } from "@mvu/protocol";
import {
  fnv1aHex,
  createMulberry32,
  findAncestorCommittedFloor,
  shouldSkipBeforeGenerate
} from "./index.js";

function makeEnvelope(turnUid: string, hp: number): SessionStateEnvelope {
  return {
    meta: {
      turnUid,
      swipeUid: `${turnUid}-s0`,
      contentFingerprint: fnv1aHex(turnUid),
      status: "committed",
      updatedAtMs: 1000,
      schemaVersions: { "core-stats-ref": 1 }
    },
    namespaces: { "core-stats-ref": { hp } }
  };
}

describe("@mvu/kernel", () => {
  it("produces deterministic FNV-1a hashes and Mulberry32 sequences", () => {
    expect(fnv1aHex("turn-1")).toBe(fnv1aHex("turn-1"));
    expect(fnv1aHex("turn-1")).not.toBe(fnv1aHex("turn-2"));

    const a = createMulberry32(42);
    const b = createMulberry32(42);
    expect([a(), a(), a()]).toEqual([b(), b(), b()]);
  });

  it("enforces 5-mode ancestor AI snapshot lookup without future-state leakage", () => {
    const floors: FloorRecord[] = [
      { turnUid: "u1", role: "user", status: "committed", content: "hi", state: null },
      { turnUid: "a1", role: "assistant", status: "committed", content: "ok", state: makeEnvelope("a1", 90) },
      { turnUid: "u2", role: "user", status: "committed", content: "fight", state: null },
      { turnUid: "a2", role: "assistant", status: "committed", content: "hit", state: makeEnvelope("a2", 75) },
      { turnUid: "a3", role: "assistant", status: "sync_failed", content: "err", state: null }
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
      shouldSkipBeforeGenerate({ mode: "normal", dryRun: true, rawType: "normal", quietReentrancyDepth: 0 })
    ).toBe(true);
    expect(
      shouldSkipBeforeGenerate({ mode: "normal", dryRun: false, rawType: "quiet", quietReentrancyDepth: 0 })
    ).toBe(true);
    expect(
      shouldSkipBeforeGenerate({ mode: "normal", dryRun: false, rawType: "normal", quietReentrancyDepth: 1 })
    ).toBe(true);
    expect(
      shouldSkipBeforeGenerate({ mode: "normal", dryRun: false, rawType: "normal", quietReentrancyDepth: 0 })
    ).toBe(false);
  });
});
