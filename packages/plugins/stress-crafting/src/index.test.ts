import { describe, it, expect } from "vitest";
import type { ColdBlobRef, PluginExecutionContext, WorldDomainSnapshot } from "@mvu/protocol";
import { createStressCraftingPlugin } from "./index.js";

const WORLD: WorldDomainSnapshot = {
  worldId: "stress_world",
  characterId: "builder",
  loreEntries: ["Hub crafting test"],
};

function makeCtx(): PluginExecutionContext {
  return {
    world: WORLD,
    activeRealm: null,
    logicalClock: { turn: 1, elapsedHours: 0, elapsedMinutes: 0 },
    readNamespace: () => undefined,
    turnUid: "turn_craft_1",
    swipeUid: "swipe_craft_1",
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

describe("@mvu/plugin-stress-crafting", () => {
  it("forges weapons with equip/forged events and attaches ColdBlobRef grids", () => {
    const plugin = createStressCraftingPlugin();
    const initial = plugin.initialState();
    const ctx = makeCtx();

    const forged = plugin.handleAction?.(
      initial,
      "craft_weapon",
      { recipeId: "starlight_blade", equip: true },
      ctx,
    );
    expect(forged && !forged.rejected).toBe(true);
    if (!forged || forged.rejected) return;
    expect(forged.nextState.craftedItems).toContain("星辉长剑(+2)");
    expect(forged.nextState.materials["星铁矿"]).toBe(4);
    expect(forged.events?.some((e) => e.type === "items.equip.changed")).toBe(true);

    const ref: ColdBlobRef = {
      __coldBlob: true,
      hash: "deadbeef12345678",
      byteLength: 24576,
      mimeType: "application/json",
      fallbackSummary: "64x64 营地防御网格",
    };
    const attached = plugin.handleAction?.(
      forged.nextState,
      "attach_grid_blob",
      { blobRef: ref },
      ctx,
    );
    expect(attached && !attached.rejected).toBe(true);
    if (!attached || attached.rejected) return;
    expect(attached.nextState.baseGridRef?.hash).toBe("deadbeef12345678");
    expect(attached.nextState.gridRevision).toBe(1);
  });

  it("rejects invalid ColdBlobRef and unknown recipes", () => {
    const plugin = createStressCraftingPlugin();
    const ctx = makeCtx();
    const badRecipe = plugin.handleAction?.(
      plugin.initialState(),
      "craft_weapon",
      { recipeId: "nope" },
      ctx,
    );
    expect(badRecipe?.rejected).toBe(true);
    const badRef = plugin.handleAction?.(
      plugin.initialState(),
      "attach_grid_blob",
      { blobRef: { bad: true } },
      ctx,
    );
    expect(badRef?.rejected).toBe(true);
  });
});
