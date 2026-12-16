import { describe, it, expect } from "vitest";
import type { PluginExecutionContext, WorldDomainSnapshot } from "@mvu/protocol";
import { createStressPawnshopPlugin } from "./index.js";

const WORLD: WorldDomainSnapshot = {
  worldId: "stress_world",
  characterId: "keeper",
  loreEntries: ["Hub pawnshop test"],
};

function makeCtx(): PluginExecutionContext {
  return {
    world: WORLD,
    activeRealm: null,
    logicalClock: { turn: 1, elapsedHours: 0, elapsedMinutes: 0 },
    readNamespace: () => undefined,
    turnUid: "turn_pawn_1",
    swipeUid: "swipe_pawn_1",
    actionSeq: 1,
    rng: {
      nextFloat: () => 0.5,
      nextInt: (min, max) => Math.floor((min + max) / 2),
      rollDice: (count, sides) => Array.from({ length: count }, () => Math.ceil(sides / 2)),
      pick: (items) => {
        const first = items[0];
        if (first === undefined) throw new Error("empty");
        return first;
      },
    },
  };
}

describe("@mvu/plugin-stress-pawnshop", () => {
  it("handles 0-Token intake, appraisal, and sale with mvu.gold.delta events", () => {
    const plugin = createStressPawnshopPlugin();
    const initial = plugin.initialState();
    const ctx = makeCtx();

    const intake = plugin.handleAction?.(
      initial,
      "pawn_intake",
      { itemName: "秘银匕首", qty: 1, unitValue: 100, tier: "稀有" },
      ctx,
    );
    expect(intake && !intake.rejected).toBe(true);
    if (!intake || intake.rejected) return;
    expect(intake.nextState.stock["秘银匕首"]?.qty).toBe(1);
    expect(intake.events?.[0]?.type).toBe("mvu.gold.delta");
    expect(intake.events?.[0]?.payload.delta).toBe(-60);

    const sold = plugin.handleAction?.(
      intake.nextState,
      "sell_stock",
      { itemName: "秘银匕首", qty: 1, markupPct: 120 },
      ctx,
    );
    expect(sold && !sold.rejected).toBe(true);
    if (!sold || sold.rejected) return;
    expect(sold.nextState.stock["秘银匕首"]).toBeUndefined();
    expect(sold.nextState.totalRevenue).toBe(120);
    expect(sold.events?.[0]?.payload.delta).toBe(120);
  });

  it("rejects invalid actions and validates delta strictly", () => {
    const plugin = createStressPawnshopPlugin();
    expect(plugin.extractionSpec.validate({ reputationDelta: Number.NaN }).ok).toBe(false);
    const bad = plugin.handleAction?.(
      plugin.initialState(),
      "sell_stock",
      { itemName: "不存在" },
      makeCtx(),
    );
    expect(bad?.rejected).toBe(true);
  });
});
