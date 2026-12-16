import { describe, it, expect } from "vitest";
import type { DomainEvent, PluginExecutionContext, WorldDomainSnapshot } from "@mvu/protocol";
import {
  computeAnomalyDC,
  computeArmorAC,
  createD20CombatPlugin,
  DEFAULT_EXP_CURVE,
  simulateShieldVehicleAbsorption,
} from "./index.js";

const TEST_WORLD: WorldDomainSnapshot = {
  worldId: "test_world",
  characterId: "test_char",
  loreEntries: [],
};

function makeCtx(
  mvuBaseNamespace?: Readonly<Record<string, unknown>>,
  diceVal = 4,
): PluginExecutionContext {
  return {
    world: TEST_WORLD,
    activeRealm: null,
    logicalClock: { turn: 1, elapsedHours: 0, elapsedMinutes: 0 },
    readNamespace: (id: string) => (id === "mvu-base" ? mvuBaseNamespace : undefined),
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

describe("@mvu/plugin-d20-combat", () => {
  it("computes armor AC accurately across light/medium/heavy/buffs and protects against enemy-name AC- penalties", () => {
    const attrs = { str: 10, dex: 16, con: 14, int: 10, wis: 12, cha: 10 }; // dexMod=+3
    expect(computeArmorAC("无(基础AC10+敏调)", attrs)).toBe(13);
    expect(computeArmorAC("【精良】链甲衫(中甲AC13+敏调)", attrs)).toBe(15); // dex capped at +2
    expect(computeArmorAC("【稀有】重甲AC17", attrs)).toBe(17); // heavy ignores dex
    expect(computeArmorAC("【精良】轻甲(AC12+敏调上限1)", attrs)).toBe(13);

    // Enemy-name AC penalty protection: enemy debuff ignored, protagonist talisman AC+ allowed
    const buffs = {
      哥布林破甲: "AC-3(战时)",
      哥布林护符: "AC+2(永久)",
      敌方护甲削弱: "AC-4(战时)",
      自身铁壁: "AC+1(战时)",
    };
    expect(computeArmorAC("无(基础AC10+敏调)", attrs, buffs, ["哥布林"])).toBe(16); // 13 + 2 + 1
  });

  it("computes anomaly DC, CON-linked MaxHP, and 20-level EXP progression without healing when downed", () => {
    expect(DEFAULT_EXP_CURVE.length).toBe(20);
    expect(computeAnomalyDC(2, 14, 12)).toBe(12); // 8 + 2 + max(+2, +1)

    const plugin = createD20CombatPlugin();
    const ctx = makeCtx();
    const s0 = plugin.initialState();

    // CON 10 -> 14 (+2 mod at lv1) => maxHp 12 -> 14, hp 12 -> 14
    const s1 = plugin.reduce(s0, { attributes: { con: 14, dex: 12, wis: 12 } }, TEST_WORLD);
    expect(s1.maxHp).toBe(14);
    expect(s1.hp).toBe(14);
    expect(s1.ac).toBe(11);
    expect(s1.dc).toBe(12); // 8 + 2 + max(+1, +2)

    const reduceV2 = plugin.reduceV2;
    if (!reduceV2) throw new Error("expected reduceV2");
    // Level up 1 -> 2 (exp +300): conMod=+2 -> hpGain = (5+2)*1=7, mpGain=4, emits combat.level_up
    const lvOut = reduceV2(s1, { expDelta: 300 }, ctx);
    expect("rejected" in lvOut && lvOut.rejected).toBeFalsy();
    if (!("rejected" in lvOut && lvOut.rejected) && "nextState" in lvOut) {
      expect(lvOut.nextState.level).toBe(2);
      expect(lvOut.nextState.maxHp).toBe(21);
      expect(lvOut.nextState.hp).toBe(21);
      expect(lvOut.nextState.maxMp).toBe(14);
      const lvEv = lvOut.events?.find((e) => e.type === "combat.level_up");
      expect(lvEv?.payload.evenLevels).toBe(1);
    }

    // Downed on same turn as level-up must NOT full-heal HP/MP
    const downedLvOut = reduceV2(s1, { damage: 50, expDelta: 300 }, ctx);
    if (!("rejected" in downedLvOut && downedLvOut.rejected) && "nextState" in downedLvOut) {
      expect(downedLvOut.nextState.level).toBe(2);
      expect(downedLvOut.nextState.hp).toBe(0);
      expect(downedLvOut.events?.some((e) => e.type === "combat.downed")).toBe(true);
    }
  });

  it("routes damage through Shield -> Vehicle -> HP, honors bypassShield true damage, and clamps heal", () => {
    const buffs = {
      圣光护盾: "剩余6点(护盾)",
      蒸汽机甲: "剩余8点(载具)",
    };
    const preview = simulateShieldVehicleAbsorption(16, buffs);
    expect(preview).toEqual({
      absorbedByShield: 6,
      absorbedByVehicle: 8,
      overflowToHp: 2,
    });

    const plugin = createD20CombatPlugin();
    const ctxWithBuffs = makeCtx({ buffs });
    const s0 = plugin.initialState();

    const reduceV2 = plugin.reduceV2;
    if (!reduceV2) throw new Error("expected reduceV2");
    // Regular damage: 16 -> 14 absorbed by shield+vehicle, only 2 hits HP (12 -> 10)
    const outNormal = reduceV2(s0, { damage: 16 }, ctxWithBuffs);
    if (!("rejected" in outNormal && outNormal.rejected) && "nextState" in outNormal) {
      expect(outNormal.nextState.hp).toBe(10);
      expect(outNormal.events?.some((e) => e.type === "mvu.buffs.absorb_damage")).toBe(true);
    }

    // True damage bypasses shield & vehicle completely: 5 hits HP directly (12 -> 7)
    const outTrue = reduceV2(s0, { damage: 5, bypassShield: true }, ctxWithBuffs);
    if (!("rejected" in outTrue && outTrue.rejected) && "nextState" in outTrue) {
      expect(outTrue.nextState.hp).toBe(7);
      expect(outTrue.events?.some((e) => e.type === "mvu.buffs.absorb_damage")).toBeFalsy();

      // Heal clamps at maxHp
      const healed = plugin.reduce(outTrue.nextState, { heal: 999 }, TEST_WORLD);
      expect(healed.hp).toBe(healed.maxHp);
    }
  });

  it("flips swarm 围攻⇄崩溃 symmetrically, prunes 0HP enemies & constructs, downs registered allies, and auto-closes combat", () => {
    const plugin = createD20CombatPlugin();
    const ctx = makeCtx({ roles: { 艾琳娜: { camp: "友方", status: "在场" } } });

    const s0 = plugin.reduce(
      plugin.initialState(),
      {
        encounter: {
          active: true,
          round: 1,
          initiativeOwner: "player",
          enemiesSet: {
            敌集群: { hp: 30, maxHp: 30, ac: 12, dc: 10, status: "围攻", count: 4, maxCount: 4 },
          },
          alliesSet: {
            艾琳娜: { hp: 20, maxHp: 20, ac: 14, dc: 11, status: "在场" },
            蒸汽骑士: { hp: 10, maxHp: 10, ac: 15, dc: 11, status: "造物", isConstruct: true },
          },
        },
      },
      TEST_WORLD,
    );

    const reduceV2 = plugin.reduceV2;
    if (!reduceV2) throw new Error("expected reduceV2");
    // Drop enemy swarm to 50% -> flips 围攻 -> 崩溃; drop construct & ally to 0HP
    const outMid = reduceV2(
      s0,
      {
        encounter: {
          enemiesSet: { 敌集群: { hp: 15 } },
          alliesSet: { 艾琳娜: { hp: 0 }, 蒸汽骑士: { hp: 0 } },
        },
      },
      ctx,
    );
    if (!("rejected" in outMid && outMid.rejected) && "nextState" in outMid) {
      expect(outMid.nextState.encounter.enemies["敌集群"]?.status).toBe("崩溃");
      expect("蒸汽骑士" in outMid.nextState.encounter.allies).toBe(false);
      expect(outMid.nextState.encounter.allies["艾琳娜"]?.status).toBe("倒地濒死");

      // Wipe enemy -> auto-closes combat & emits combat.closed with ally snapshot
      const outWipe = reduceV2(
        outMid.nextState,
        { encounter: { enemiesSet: { 敌集群: { hp: 0 } } } },
        ctx,
      );
      if (!("rejected" in outWipe && outWipe.rejected) && "nextState" in outWipe) {
        expect(outWipe.nextState.encounter.active).toBe(false);
        expect(Object.keys(outWipe.nextState.encounter.enemies).length).toBe(0);
        expect(outWipe.events?.some((e) => e.type === "combat.closed")).toBe(true);
      }
    }
  });

  it("handles short_rest, long_rest, baseline collapse event, and depleted equipment fallback", () => {
    const plugin = createD20CombatPlugin();
    const ctx = makeCtx(undefined, 5);
    const s0 = plugin.reduce(
      plugin.initialState(),
      {
        attributes: { con: 12 }, // conMod=+1, maxHp=13, hp=13
        weapon: "【精良】短剑(1d6|穿刺)",
        armor: "【精良】皮甲(AC12+敏调)",
        damage: 8,
        mpDelta: -6,
      },
      TEST_WORLD,
    );

    const handleAction = plugin.handleAction;
    const handleEvent = plugin.handleEvent;
    if (!handleAction || !handleEvent) throw new Error("expected handleAction and handleEvent");
    // Short rest with d6=5 + conMod(+1) = +6 HP, +5 MP (50% of 10)
    const shortRes = handleAction(s0, "short_rest", { explicitRoll: 5 }, ctx);
    expect(shortRes.rejected).toBeFalsy();
    if (!shortRes.rejected) {
      expect(shortRes.nextState.hp).toBe(11);
      expect(shortRes.nextState.mp).toBe(9);
    }

    // Long rest restores full HP/MP and emits combat.rest.long
    const longRes = handleAction(s0, "long_rest", {}, ctx);
    expect(longRes.rejected).toBeFalsy();
    if (!longRes.rejected) {
      expect(longRes.nextState.hp).toBe(13);
      expect(longRes.nextState.mp).toBe(10);
      expect(longRes.events?.some((e) => e.type === "combat.rest.long")).toBe(true);
    }

    // items.carrier.depleted resets depleted equipped weapon to default
    const depOut = handleEvent(s0, makeEvent("items.carrier.depleted", { coreName: "短剑" }), ctx);
    expect(depOut.rejected).toBeFalsy();
    if (!depOut.rejected) {
      expect(depOut.nextState.weapon).toBe(s0.config.defaultWeapon);
    }
  });
});
