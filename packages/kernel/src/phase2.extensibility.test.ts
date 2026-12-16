import { describe, it, expect } from "vitest";
import { CORE_DOMAIN_EVENTS } from "@mvu/protocol";
import type { DicePoolSpec } from "@mvu/protocol";
import {
  formatPreRolledDicePool,
  generatePreRolledDicePool,
  mergeDicePoolSpecs,
  resolveModuleManifest,
  validatePluginEventGraph,
} from "./index.js";

describe("Phase 2 · DicePoolSpec & Custom Dice Aggregation", () => {
  it("generates zero D20 dice when only a non-D20 (e.g. COC d100 + custom d10) spec is active", () => {
    const cocSpec: DicePoolSpec = {
      d100Count: 4,
      customDice: [
        { sides: 10, count: 3, label: "bonus_d10" },
        { sides: 3, count: 2, label: "san_d3" },
      ],
    };
    const merged = mergeDicePoolSpecs([cocSpec]);
    expect(merged.d20Count).toBe(0);
    expect(merged.d100Count).toBe(4);
    expect(merged.damageCountPerDie).toBe(0);

    const pool = generatePreRolledDicePool({
      turnUid: "turn_coc_01",
      swipeUid: "swipe_coc_01",
      ...merged,
    });
    expect(pool.d20).toHaveLength(0);
    expect(pool.d100).toHaveLength(4);
    expect(pool.damageDice.d6).toHaveLength(0);
    expect(pool.customDice).toHaveLength(2);
    expect(pool.customDice?.[0]?.label).toBe("bonus_d10");
    expect(pool.customDice?.[0]?.rolls).toHaveLength(3);

    const formatted = formatPreRolledDicePool(pool);
    expect(formatted).not.toContain("d20:");
    expect(formatted).toContain("d100:");
    expect(formatted).toContain("custom: bonus_d10=[");
    expect(formatted).toContain("san_d3=[");
  });

  it("merges multiple active plugins by taking max dice counts deterministically", () => {
    const merged = mergeDicePoolSpecs([
      { d20Count: 2, customDice: [{ sides: 6, count: 3, label: "wod_d6" }] },
      { d20Count: 6, d100Count: 2, customDice: [{ sides: 6, count: 5, label: "wod_d6" }] },
    ]);
    expect(merged.d20Count).toBe(6);
    expect(merged.d100Count).toBe(2);
    expect(merged.customDice?.[0]?.count).toBe(5);
  });

  it("falls back to legacy defaults when no plugin specifies a DicePoolSpec", () => {
    const mergedDefault = mergeDicePoolSpecs([undefined, undefined], true);
    expect(mergedDefault).toEqual({});

    const mergedSilent = mergeDicePoolSpecs([undefined], false);
    expect(mergedSilent.d20Count).toBe(0);
    expect(mergedSilent.d100Count).toBe(0);
  });
});

describe("Phase 2 · Core Domain Events & Static Event Graph Validation", () => {
  it("preserves emits, listens, and dicePoolSpec in resolveModuleManifest", () => {
    const resolved = resolveModuleManifest({
      scope: "realm",
      emits: [CORE_DOMAIN_EVENTS.ABSORB_DAMAGE],
      listens: [CORE_DOMAIN_EVENTS.CLOCK_TICK],
      dicePoolSpec: { d100Count: 3 },
    });
    expect(resolved.emits).toEqual([CORE_DOMAIN_EVENTS.ABSORB_DAMAGE]);
    expect(resolved.listens).toEqual([CORE_DOMAIN_EVENTS.CLOCK_TICK]);
    expect(resolved.dicePoolSpec?.d100Count).toBe(3);
  });

  it("passes valid DAG event graphs and detects orphan events and cycles", () => {
    const valid = validatePluginEventGraph([
      { id: "combat", manifest: { emits: [CORE_DOMAIN_EVENTS.ABSORB_DAMAGE] } },
      { id: "base", manifest: { listens: [CORE_DOMAIN_EVENTS.ABSORB_DAMAGE] } },
    ]);
    expect(valid.ok).toBe(true);
    expect(valid.orphanEvents).toHaveLength(0);
    expect(valid.cycles).toHaveLength(0);

    const orphan = validatePluginEventGraph([
      { id: "combat", manifest: { emits: ["custom.unhandled.event"] } },
    ]);
    expect(orphan.ok).toBe(false);
    expect(orphan.orphanEvents).toEqual([
      { pluginId: "combat", eventType: "custom.unhandled.event" },
    ]);

    const cyclic = validatePluginEventGraph([
      { id: "plugin-a", manifest: { emits: ["ev.ab"], listens: ["ev.ba"] } },
      { id: "plugin-b", manifest: { emits: ["ev.ba"], listens: ["ev.ab"] } },
    ]);
    expect(cyclic.ok).toBe(false);
    expect(cyclic.cycles.length).toBeGreaterThanOrEqual(1);
  });
});
