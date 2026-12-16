import { describe, it, expect } from "vitest";
import type { DomainEvent, PluginExecutionContext, WorldDomainSnapshot } from "@mvu/protocol";
import {
  computeSellPrice,
  createItemsEconomyPlugin,
  DEFAULT_LEVEL_UP_SKILL_ITEM,
  DEFAULT_LEVEL_UP_STAT_ITEM,
  QUALITY_TIER_SPECS,
  resolveCraftingCheck,
} from "./index.js";

const TEST_WORLD: WorldDomainSnapshot = {
  worldId: "test_world",
  characterId: "test_char",
  loreEntries: [],
};

function makeCtx(mvuBaseGold?: number, diceVal = 12): PluginExecutionContext {
  return {
    world: TEST_WORLD,
    activeRealm: null,
    logicalClock: { turn: 1, elapsedHours: 0, elapsedMinutes: 0 },
    readNamespace: (id: string) =>
      id === "mvu-base" && mvuBaseGold !== undefined ? { gold: mvuBaseGold } : undefined,
    turnUid: "turn_1",
    swipeUid: "swipe_1",
    actionSeq: 1,
    rng: {
      nextFloat: () => 0.5,
      nextInt: (min: number) => min,
      rollDice: (count: number) => Array.from({ length: count }, () => diceVal),
      pick: <T>(items: readonly T[]) => items[0] as T,
    },
  };
}

function makeEvent(type: string, payload: Readonly<Record<string, unknown>>): DomainEvent {
  return {
    eventId: "ev_1",
    sourcePluginId: "test",
    hop: 1,
    type,
    payload,
  };
}

describe("@mvu/plugin-items-economy", () => {
  it("enforces five-tier quality DC/caps, half-price trade conservation, and atomic rejection on insufficient gold", () => {
    expect(QUALITY_TIER_SPECS["普通"].dc).toBe(10);
    expect(QUALITY_TIER_SPECS["精良"].dc).toBe(13);
    expect(QUALITY_TIER_SPECS["稀有"].dc).toBe(16);
    expect(QUALITY_TIER_SPECS["史诗"].dc).toBe(20);
    expect(QUALITY_TIER_SPECS["传说"].dc).toBe(25);
    expect(QUALITY_TIER_SPECS["精良"].maxPermanentBonus).toBe(1);
    expect(QUALITY_TIER_SPECS["稀有"].maxPermanentBonus).toBe(2);
    expect(QUALITY_TIER_SPECS["史诗"].maxPermanentBonus).toBe(3);
    expect(computeSellPrice(100)).toBe(50);
    expect(computeSellPrice(25)).toBe(12);

    const plugin = createItemsEconomyPlugin();
    const s0 = plugin.initialState();

    const handleAction = plugin.handleAction;
    if (!handleAction) throw new Error("expected handleAction");
    // Buy fails atomically when mvu-base gold is insufficient
    const failBuy = handleAction(
      s0,
      "buy_item",
      { itemName: "【精良】霜语(1d8|斩击/冰)", unitPrice: 120, qty: 1 },
      makeCtx(50),
    );
    expect(failBuy.rejected).toBe(true);

    // Buy succeeds when gold sufficient and emits mvu.gold.delta(-120)
    const okBuy = handleAction(
      s0,
      "buy_item",
      { itemName: "【精良】霜语(1d8|斩击/冰)", unitPrice: 120, qty: 1 },
      makeCtx(200),
    );
    expect(okBuy.rejected).toBeFalsy();
    if (!okBuy.rejected) {
      expect(okBuy.nextState.inventory["【精良】霜语(1d8|斩击/冰)"]).toBe(1);
      expect(
        okBuy.events?.some((e) => e.type === "mvu.gold.delta" && e.payload.delta === -120),
      ).toBe(true);

      // Sell returns half-price (+60) -> net -60 (zero arbitrage)
      const sellRes = handleAction(
        okBuy.nextState,
        "sell_item",
        { itemName: "霜语", basePrice: 120, qty: 1 },
        makeCtx(80),
      );
      expect(sellRes.rejected).toBeFalsy();
      if (!sellRes.rejected) {
        expect(Object.keys(sellRes.nextState.inventory).length).toBe(0);
        expect(
          sellRes.events?.some((e) => e.type === "mvu.gold.delta" && e.payload.delta === 60),
        ).toBe(true);
      }
    }
  });

  it("prevents fuzzy mismerge across distinct notes and executes 物失规消 when last pointer carrier depletes", () => {
    const plugin = createItemsEconomyPlugin();
    const ctx = makeCtx(100);

    // 药水(回血) and 药水(回蓝) must remain separate keys
    const s1 = plugin.reduce(
      plugin.initialState(),
      {
        inventoryAdd: {
          "药水(回血)": 2,
          "药水(回蓝)": 1,
          "【普通】失重尖叫鸡(详见器物志)": 1,
        },
        artifactCodexSet: {
          失重尖叫鸡: {
            quality: "普通",
            charges: 2,
            maxCharges: 2,
            actionCost: "[附赠]",
            orthogonalTags: ["控制", "AOE"],
            effect: "3米重力倒转3秒",
          },
        },
      },
      TEST_WORLD,
    );

    expect(s1.inventory["药水(回血)"]).toBe(2);
    expect(s1.inventory["药水(回蓝)"]).toBe(1);
    expect(s1.artifactCodex["失重尖叫鸡"]?.charges).toBe(2);

    const handleAction = plugin.handleAction;
    const reduceV2 = plugin.reduceV2;
    if (!handleAction || !reduceV2) throw new Error("expected handleAction and reduceV2");
    // Use 1 charge
    const used = handleAction(
      s1,
      "use_artifact_charge",
      { artifactName: "失重尖叫鸡", cost: 1 },
      ctx,
    );
    expect(used.rejected).toBeFalsy();
    if (!used.rejected) {
      expect(used.nextState.artifactCodex["失重尖叫鸡"]?.charges).toBe(1);

      // Depleting last carrier triggers 物失规消: deletes artifactCodex entry & emits items.carrier.depleted
      const depleted = reduceV2(
        used.nextState,
        { inventoryAdd: { "【普通】失重尖叫鸡(详见器物志)": -1 } },
        ctx,
      );
      if (!("rejected" in depleted && depleted.rejected) && "nextState" in depleted) {
        expect("【普通】失重尖叫鸡(详见器物志)" in depleted.nextState.inventory).toBe(false);
        expect("失重尖叫鸡" in depleted.nextState.artifactCodex).toBe(false);
        expect(
          depleted.events?.some(
            (e) => e.type === "items.carrier.depleted" && e.payload.coreName === "失重尖叫鸡",
          ),
        ).toBe(true);
      }
    }
  });

  it("resolves crafting checks across all 4 tiers (nat1, fail-half, success, masterwork) and grants level-up rewards", () => {
    expect(resolveCraftingCheck("精良", 1, 5, 4).outcome).toBe("nat1_loss");
    expect(resolveCraftingCheck("精良", 1, 5, 4).materialsConsumed).toBe(4);
    expect(resolveCraftingCheck("精良", 8, 2, 4).outcome).toBe("fail_half_loss");
    expect(resolveCraftingCheck("精良", 8, 2, 4).materialsConsumed).toBe(2);
    expect(resolveCraftingCheck("精良", 12, 2, 4).outcome).toBe("success");
    expect(resolveCraftingCheck("精良", 20, 0, 4).outcome).toBe("masterwork");
    expect(resolveCraftingCheck("精良", 20, 0, 4).bonusCharge).toBe(1);

    const plugin = createItemsEconomyPlugin();
    const ctx = makeCtx(100, 18);
    const s0 = plugin.reduce(plugin.initialState(), { inventoryAdd: { 精铁锭: 4 } }, TEST_WORLD);

    const handleAction = plugin.handleAction;
    const handleEvent = plugin.handleEvent;
    if (!handleAction || !handleEvent) throw new Error("expected handleAction and handleEvent");
    const craftRes = handleAction(
      s0,
      "craft_item",
      {
        materialKey: "精铁锭",
        materialQty: 2,
        outputItemName: "【精良】长剑(1d8+1|斩击)",
        quality: "精良",
        modifier: 2,
        explicitRoll: 18,
      },
      ctx,
    );
    expect(craftRes.rejected).toBeFalsy();
    if (!craftRes.rejected) {
      expect(craftRes.nextState.inventory["精铁锭"]).toBe(2);
      expect(craftRes.nextState.inventory["【精良】长剑(1d8+1|斩击)"]).toBe(1);
    }

    // combat.level_up grants scroll * gained + crystal * evenLevels
    const lvOut = handleEvent(
      s0,
      makeEvent("combat.level_up", { fromLvl: 1, toLvl: 3, gained: 2, evenLevels: 1 }),
      ctx,
    );
    expect(lvOut.rejected).toBeFalsy();
    if (!lvOut.rejected) {
      expect(lvOut.nextState.inventory[DEFAULT_LEVEL_UP_SKILL_ITEM]).toBe(2);
      expect(lvOut.nextState.inventory[DEFAULT_LEVEL_UP_STAT_ITEM]).toBe(1);
    }
  });
});
