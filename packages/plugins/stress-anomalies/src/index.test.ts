import { describe, it, expect } from "vitest";
import type { PluginExecutionContext, WorldDomainSnapshot } from "@mvu/protocol";
import { createStressAnomaliesPlugin } from "./index.js";

const WORLD: WorldDomainSnapshot = {
  worldId: "stress_world",
  characterId: "investigator",
  loreEntries: ["Anomaly realm test"]
};

function makeCtx(rollValue: number): PluginExecutionContext {
  return {
    world: WORLD,
    activeRealm: {
      realmId: "realm_mirror",
      name: "午夜镜廊",
      kind: "realm",
      createdAtMs: 1_700_000_000_000
    },
    logicalClock: { turn: 1, elapsedHours: 0, elapsedMinutes: 0 },
    readNamespace: pluginId =>
      pluginId === "d20-combat"
        ? { pb: 2, attributes: { wis: 14 } }
        : undefined,
    turnUid: "turn_anom_1",
    swipeUid: "swipe_anom_1",
    actionSeq: 1,
    rng: {
      nextFloat: () => 0.5,
      nextInt: (min, max) => Math.floor((min + max) / 2),
      rollDice: () => [rollValue],
      pick: items => {
        const first = items[0];
        if (first === undefined) throw new Error("empty");
        return first;
      }
    }
  };
}

describe("@mvu/plugin-stress-anomalies", () => {
  it("resolves deterministic D20 taboo saves with d20-combat wisdom modifier and realm clear rewards", () => {
    const plugin = createStressAnomaliesPlugin();
    const initial = plugin.initialState();

    // WIS 14 (+2) + PB 2 = +4; roll 10 -> total 14 >= DC 13 (pass)
    const passed = plugin.handleAction?.(
      initial,
      "trigger_taboo",
      { taboo: "直视镜中倒影", dc: 13 },
      makeCtx(10)
    );
    expect(passed && !passed.rejected).toBe(true);
    if (!passed || passed.rejected) return;
    expect(passed.nextState.lastSaveRoll?.passed).toBe(true);
    expect(passed.nextState.lastSaveRoll?.modifier).toBe(4);
    expect(passed.nextState.cluesFound).toBe(1);

    // Roll 3 -> total 7 < DC 13 (fail)
    const failed = plugin.handleAction?.(
      passed.nextState,
      "trigger_taboo",
      { taboo: "回头应答低语", dc: 13 },
      makeCtx(3)
    );
    expect(failed && !failed.rejected).toBe(true);
    if (!failed || failed.rejected) return;
    expect(failed.nextState.lastSaveRoll?.passed).toBe(false);
    expect(failed.nextState.contamination).toBe(25);

    // Clear realm writes reward gold back to main world
    const cleared = plugin.handleAction?.(
      failed.nextState,
      "clear_realm",
      { rewardGold: 300 },
      makeCtx(15)
    );
    expect(cleared && !cleared.rejected).toBe(true);
    if (!cleared || cleared.rejected) return;
    expect(cleared.nextState.cleared).toBe(true);
    expect(cleared.events?.[0]?.type).toBe("mvu.gold.delta");
    expect(cleared.events?.[0]?.payload.delta).toBe(300);
  });
});
