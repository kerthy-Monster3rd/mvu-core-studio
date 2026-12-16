import { describe, expect, it } from "vitest";
import {
  DEFAULT_ARMOR,
  DEFAULT_WEAPON,
  MAX_COMBAT_ALLIES,
  MAX_COMBAT_ENEMIES,
  validateD20CombatDelta,
} from "./schema.js";

function makeRecordWithProto(value: unknown): Record<string, unknown> {
  const obj: Record<string, unknown> = {};
  Object.defineProperty(obj, "__proto__", {
    value,
    enumerable: true,
    configurable: true,
    writable: true,
  });
  return obj;
}

function makeUnitMap(count: number): Record<string, { hp: number }> {
  const map: Record<string, { hp: number }> = {};
  for (let i = 0; i < count; i++) {
    map[`unit_${i}`] = { hp: 10 + i };
  }
  return map;
}

describe("d20-combat schema: validateD20CombatDelta", () => {
  it("exposes expected constants", () => {
    expect(MAX_COMBAT_ALLIES).toBe(2);
    expect(MAX_COMBAT_ENEMIES).toBe(12);
    expect(DEFAULT_WEAPON).toContain("1d4");
    expect(DEFAULT_ARMOR).toContain("AC10");
  });

  it.each<{ readonly label: string; readonly input: unknown }>([
    { label: "null", input: null },
    { label: "undefined", input: undefined },
    { label: "primitive string", input: "damage: 10" },
    { label: "primitive number", input: 42 },
    { label: "boolean", input: true },
    { label: "array", input: [] },
  ])("rejects non-plain-object root: $label", ({ input }) => {
    const res = validateD20CombatDelta(input);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.reason).toContain("plain object");
    }
  });

  it("accepts an empty delta object and preserves omitted fields as undefined", () => {
    const res = validateD20CombatDelta({});
    expect(res).toEqual({ ok: true, value: {} });
  });

  it("accepts a full valid payload and rounds finite float integers", () => {
    const res = validateD20CombatDelta({
      damage: 12.6,
      bypassShield: true,
      heal: 8.4,
      hpDelta: -5.5,
      mpDelta: 3.2,
      mpSet: 19.7,
      expDelta: 250.4,
      pbSet: 4.1,
      roleTitle: "银刃骑士",
      weapon: "精钢长剑 (1d8+3)",
      armor: "锁子甲 (AC16)",
      attributes: {
        str: 18.2,
        dex: 14.6,
        con: 16,
        int: 10,
        wis: 12,
        cha: 8.4,
      },
      rest: {
        mode: "short",
        explicitRoll: 4.6,
      },
      encounter: {
        active: true,
        round: 3.2,
        initiativeOwner: "player",
        alliesSet: {
          "护卫-A": {
            hp: 24.4,
            hpDelta: -3.6,
            maxHp: 30,
            ac: 15,
            dc: 12,
            action: "举盾掩护",
            status: "正常",
            count: 1,
            maxCount: 1,
            isConstruct: false,
          },
          离队同伴: null,
        },
        enemiesSet: {
          哥布林群: {
            hp: 18,
            maxHp: 20,
            ac: 13,
            dc: 11,
            action: "齐射短弓",
            status: "警惕",
            count: 3,
            maxCount: 4,
            isConstruct: true,
          },
          已倒下敌人: null,
        },
        clear: false,
      },
    });

    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.value).toEqual({
      damage: 13,
      bypassShield: true,
      heal: 8,
      hpDelta: -5,
      mpDelta: 3,
      mpSet: 20,
      expDelta: 250,
      pbSet: 4,
      roleTitle: "银刃骑士",
      weapon: "精钢长剑 (1d8+3)",
      armor: "锁子甲 (AC16)",
      attributes: {
        str: 18,
        dex: 15,
        con: 16,
        int: 10,
        wis: 12,
        cha: 8,
      },
      rest: {
        mode: "short",
        explicitRoll: 5,
      },
      encounter: {
        active: true,
        round: 3,
        initiativeOwner: "player",
        alliesSet: {
          "护卫-A": {
            hp: 24,
            hpDelta: -4,
            maxHp: 30,
            ac: 15,
            dc: 12,
            action: "举盾掩护",
            status: "正常",
            count: 1,
            maxCount: 1,
            isConstruct: false,
          },
          离队同伴: null,
        },
        enemiesSet: {
          哥布林群: {
            hp: 18,
            maxHp: 20,
            ac: 13,
            dc: 11,
            action: "齐射短弓",
            status: "警惕",
            count: 3,
            maxCount: 4,
            isConstruct: true,
          },
          已倒下敌人: null,
        },
        clear: false,
      },
    });
  });

  describe("top-level numeric bounds and invalid types", () => {
    it.each<{
      readonly label: string;
      readonly payload: Record<string, unknown>;
      readonly ok: boolean;
      readonly expectedReason?: string;
    }>([
      { label: "damage min 0", payload: { damage: 0 }, ok: true },
      { label: "damage max 100000", payload: { damage: 100_000 }, ok: true },
      { label: "damage < 0", payload: { damage: -1 }, ok: false, expectedReason: "damage" },
      {
        label: "damage > 100000",
        payload: { damage: 100_001 },
        ok: false,
        expectedReason: "damage",
      },
      { label: "damage NaN", payload: { damage: Number.NaN }, ok: false, expectedReason: "finite" },
      {
        label: "damage Infinity",
        payload: { damage: Number.POSITIVE_INFINITY },
        ok: false,
        expectedReason: "finite",
      },
      { label: "damage string", payload: { damage: "10" }, ok: false, expectedReason: "finite" },
      { label: "heal min 0", payload: { heal: 0 }, ok: true },
      { label: "heal max 100000", payload: { heal: 100_000 }, ok: true },
      { label: "heal < 0", payload: { heal: -1 }, ok: false, expectedReason: "heal" },
      { label: "heal > 100000", payload: { heal: 100_001 }, ok: false, expectedReason: "heal" },
      { label: "hpDelta min -100000", payload: { hpDelta: -100_000 }, ok: true },
      { label: "hpDelta max 100000", payload: { hpDelta: 100_000 }, ok: true },
      {
        label: "hpDelta < -100000",
        payload: { hpDelta: -100_001 },
        ok: false,
        expectedReason: "hpDelta",
      },
      {
        label: "hpDelta > 100000",
        payload: { hpDelta: 100_001 },
        ok: false,
        expectedReason: "hpDelta",
      },
      { label: "mpDelta min -10000", payload: { mpDelta: -10_000 }, ok: true },
      { label: "mpDelta max 10000", payload: { mpDelta: 10_000 }, ok: true },
      {
        label: "mpDelta < -10000",
        payload: { mpDelta: -10_001 },
        ok: false,
        expectedReason: "mpDelta",
      },
      {
        label: "mpDelta -Infinity",
        payload: { mpDelta: Number.NEGATIVE_INFINITY },
        ok: false,
        expectedReason: "mpDelta",
      },
      { label: "mpSet min 0", payload: { mpSet: 0 }, ok: true },
      { label: "mpSet max 10000", payload: { mpSet: 10_000 }, ok: true },
      { label: "mpSet < 0", payload: { mpSet: -1 }, ok: false, expectedReason: "mpSet" },
      { label: "mpSet > 10000", payload: { mpSet: 10_001 }, ok: false, expectedReason: "mpSet" },
      { label: "expDelta min 0", payload: { expDelta: 0 }, ok: true },
      { label: "expDelta max 500000", payload: { expDelta: 500_000 }, ok: true },
      { label: "expDelta < 0", payload: { expDelta: -1 }, ok: false, expectedReason: "expDelta" },
      {
        label: "expDelta > 500000",
        payload: { expDelta: 500_001 },
        ok: false,
        expectedReason: "expDelta",
      },
      { label: "pbSet min 0", payload: { pbSet: 0 }, ok: true },
      { label: "pbSet max 20", payload: { pbSet: 20 }, ok: true },
      { label: "pbSet < 0", payload: { pbSet: -1 }, ok: false, expectedReason: "pbSet" },
      { label: "pbSet > 20", payload: { pbSet: 21 }, ok: false, expectedReason: "pbSet" },
    ])("$label -> ok=$ok", ({ payload, ok, expectedReason }) => {
      const res = validateD20CombatDelta(payload);
      expect(res.ok).toBe(ok);
      if (!res.ok && expectedReason) {
        expect(res.reason).toContain(expectedReason);
      }
    });
  });

  describe("top-level boolean and string fields", () => {
    it.each<{
      readonly label: string;
      readonly payload: Record<string, unknown>;
      readonly ok: boolean;
      readonly expectedReason?: string;
    }>([
      { label: "bypassShield false", payload: { bypassShield: false }, ok: true },
      {
        label: "bypassShield string",
        payload: { bypassShield: "true" },
        ok: false,
        expectedReason: "bypassShield",
      },
      { label: "roleTitle max 60", payload: { roleTitle: "a".repeat(60) }, ok: true },
      {
        label: "roleTitle > 60",
        payload: { roleTitle: "a".repeat(61) },
        ok: false,
        expectedReason: "roleTitle",
      },
      {
        label: "roleTitle non-string",
        payload: { roleTitle: 123 },
        ok: false,
        expectedReason: "roleTitle",
      },
      { label: "weapon max 120", payload: { weapon: "w".repeat(120) }, ok: true },
      {
        label: "weapon > 120",
        payload: { weapon: "w".repeat(121) },
        ok: false,
        expectedReason: "weapon",
      },
      {
        label: "weapon non-string",
        payload: { weapon: null },
        ok: false,
        expectedReason: "weapon",
      },
      { label: "armor max 120", payload: { armor: "r".repeat(120) }, ok: true },
      {
        label: "armor > 120",
        payload: { armor: "r".repeat(121) },
        ok: false,
        expectedReason: "armor",
      },
      {
        label: "armor non-string",
        payload: { armor: false },
        ok: false,
        expectedReason: "armor",
      },
    ])("$label -> ok=$ok", ({ payload, ok, expectedReason }) => {
      const res = validateD20CombatDelta(payload);
      expect(res.ok).toBe(ok);
      if (!res.ok && expectedReason) {
        expect(res.reason).toContain(expectedReason);
      }
    });
  });

  describe("attributes validation", () => {
    it.each<{
      readonly label: string;
      readonly attributes: unknown;
      readonly ok: boolean;
      readonly expectedReason?: string;
    }>([
      { label: "empty attributes object", attributes: {}, ok: true },
      { label: "min boundary 1", attributes: { str: 1, cha: 1 }, ok: true },
      { label: "max boundary 30", attributes: { dex: 30, wis: 30 }, ok: true },
      { label: "non-plain null", attributes: null, ok: false, expectedReason: "attributes" },
      { label: "non-plain array", attributes: [10], ok: false, expectedReason: "attributes" },
      { label: "str < 1", attributes: { str: 0 }, ok: false, expectedReason: "attributes.str" },
      { label: "con > 30", attributes: { con: 31 }, ok: false, expectedReason: "attributes.con" },
      {
        label: "int NaN",
        attributes: { int: Number.NaN },
        ok: false,
        expectedReason: "attributes.int",
      },
      {
        label: "wis non-number",
        attributes: { wis: "12" },
        ok: false,
        expectedReason: "attributes.wis",
      },
    ])("$label -> ok=$ok", ({ attributes, ok, expectedReason }) => {
      const res = validateD20CombatDelta({ attributes });
      expect(res.ok).toBe(ok);
      if (!res.ok && expectedReason) {
        expect(res.reason).toContain(expectedReason);
      }
    });
  });

  describe("rest validation", () => {
    it.each<{
      readonly label: string;
      readonly rest: unknown;
      readonly ok: boolean;
      readonly expectedReason?: string;
    }>([
      { label: "short without explicitRoll", rest: { mode: "short" }, ok: true },
      { label: "long without explicitRoll", rest: { mode: "long" }, ok: true },
      { label: "short with explicitRoll 1", rest: { mode: "short", explicitRoll: 1 }, ok: true },
      { label: "long with explicitRoll 6", rest: { mode: "long", explicitRoll: 6 }, ok: true },
      { label: "rest null", rest: null, ok: false, expectedReason: "rest" },
      { label: "rest array", rest: ["short"], ok: false, expectedReason: "rest" },
      { label: "invalid mode", rest: { mode: "full" }, ok: false, expectedReason: "rest.mode" },
      { label: "missing mode", rest: {}, ok: false, expectedReason: "rest.mode" },
      {
        label: "explicitRoll < 1",
        rest: { mode: "short", explicitRoll: 0 },
        ok: false,
        expectedReason: "explicitRoll",
      },
      {
        label: "explicitRoll > 6",
        rest: { mode: "short", explicitRoll: 7 },
        ok: false,
        expectedReason: "explicitRoll",
      },
      {
        label: "explicitRoll NaN",
        rest: { mode: "short", explicitRoll: Number.NaN },
        ok: false,
        expectedReason: "explicitRoll",
      },
    ])("$label -> ok=$ok", ({ rest, ok, expectedReason }) => {
      const res = validateD20CombatDelta({ rest });
      expect(res.ok).toBe(ok);
      if (!res.ok && expectedReason) {
        expect(res.reason).toContain(expectedReason);
      }
    });
  });

  describe("encounter and unit map validation", () => {
    it.each<{
      readonly label: string;
      readonly encounter: unknown;
      readonly ok: boolean;
      readonly expectedReason?: string;
    }>([
      { label: "non-plain null", encounter: null, ok: false, expectedReason: "encounter" },
      { label: "non-plain array", encounter: [], ok: false, expectedReason: "encounter" },
      {
        label: "active non-boolean",
        encounter: { active: 1 },
        ok: false,
        expectedReason: "active",
      },
      { label: "round min 0", encounter: { round: 0 }, ok: true },
      { label: "round max 999", encounter: { round: 999 }, ok: true },
      { label: "round < 0", encounter: { round: -1 }, ok: false, expectedReason: "round" },
      { label: "round > 999", encounter: { round: 1000 }, ok: false, expectedReason: "round" },
      { label: "initiativeOwner player", encounter: { initiativeOwner: "player" }, ok: true },
      { label: "initiativeOwner enemy", encounter: { initiativeOwner: "enemy" }, ok: true },
      { label: "initiativeOwner none", encounter: { initiativeOwner: "none" }, ok: true },
      {
        label: "initiativeOwner invalid",
        encounter: { initiativeOwner: "ally" },
        ok: false,
        expectedReason: "initiativeOwner",
      },
      { label: "clear true", encounter: { clear: true }, ok: true },
      {
        label: "clear non-boolean",
        encounter: { clear: "yes" },
        ok: false,
        expectedReason: "clear",
      },
      {
        label: "alliesSet at cap (2)",
        encounter: { alliesSet: makeUnitMap(MAX_COMBAT_ALLIES) },
        ok: true,
      },
      {
        label: "alliesSet exceeds cap (3)",
        encounter: { alliesSet: makeUnitMap(MAX_COMBAT_ALLIES + 1) },
        ok: false,
        expectedReason: "exceeds cap",
      },
      {
        label: "enemiesSet at cap (12)",
        encounter: { enemiesSet: makeUnitMap(MAX_COMBAT_ENEMIES) },
        ok: true,
      },
      {
        label: "enemiesSet exceeds cap (13)",
        encounter: { enemiesSet: makeUnitMap(MAX_COMBAT_ENEMIES + 1) },
        ok: false,
        expectedReason: "exceeds cap",
      },
      {
        label: "alliesSet non-plain",
        encounter: { alliesSet: [] },
        ok: false,
        expectedReason: "plain object",
      },
      {
        label: "enemiesSet non-plain",
        encounter: { enemiesSet: "goblin" },
        ok: false,
        expectedReason: "plain object",
      },
      {
        label: "unit key forbidden prototype",
        encounter: { alliesSet: { prototype: { hp: 10 } } },
        ok: false,
        expectedReason: "invalid key",
      },
      {
        label: "unit key forbidden constructor",
        encounter: { alliesSet: { constructor: { hp: 10 } } },
        ok: false,
        expectedReason: "invalid key",
      },
      {
        label: "unit key forbidden __proto__",
        encounter: { alliesSet: makeRecordWithProto({ hp: 10 }) },
        ok: false,
        expectedReason: "invalid key",
      },
      {
        label: "unit key whitespace",
        encounter: { alliesSet: { "   ": { hp: 10 } } },
        ok: false,
        expectedReason: "invalid key",
      },
      {
        label: "unit key exact 60 chars",
        encounter: { alliesSet: { ["k".repeat(60)]: { hp: 10 } } },
        ok: true,
      },
      {
        label: "unit key > 60 chars",
        encounter: { alliesSet: { ["k".repeat(61)]: { hp: 10 } } },
        ok: false,
        expectedReason: "invalid key",
      },
      {
        label: "unit value non-plain",
        encounter: { enemiesSet: { orc: "dead" } },
        ok: false,
        expectedReason: "object or null",
      },
      {
        label: "unit hp < 0",
        encounter: { enemiesSet: { orc: { hp: -1 } } },
        ok: false,
        expectedReason: ".hp",
      },
      {
        label: "unit hpDelta > 100000",
        encounter: { enemiesSet: { orc: { hpDelta: 100_001 } } },
        ok: false,
        expectedReason: ".hpDelta",
      },
      {
        label: "unit maxHp < 1",
        encounter: { enemiesSet: { orc: { maxHp: 0 } } },
        ok: false,
        expectedReason: ".maxHp",
      },
      {
        label: "unit ac > 60",
        encounter: { enemiesSet: { orc: { ac: 61 } } },
        ok: false,
        expectedReason: ".ac",
      },
      {
        label: "unit dc < 0",
        encounter: { enemiesSet: { orc: { dc: -1 } } },
        ok: false,
        expectedReason: ".dc",
      },
      {
        label: "unit action > 140 chars",
        encounter: { enemiesSet: { orc: { action: "x".repeat(141) } } },
        ok: false,
        expectedReason: ".action",
      },
      {
        label: "unit status > 100 chars",
        encounter: { enemiesSet: { orc: { status: "s".repeat(101) } } },
        ok: false,
        expectedReason: ".status",
      },
      {
        label: "unit count > 999",
        encounter: { enemiesSet: { orc: { count: 1000 } } },
        ok: false,
        expectedReason: ".count",
      },
      {
        label: "unit maxCount < 1",
        encounter: { enemiesSet: { orc: { maxCount: 0 } } },
        ok: false,
        expectedReason: ".maxCount",
      },
      {
        label: "unit isConstruct non-boolean",
        encounter: { enemiesSet: { orc: { isConstruct: 1 } } },
        ok: false,
        expectedReason: ".isConstruct",
      },
    ])("$label -> ok=$ok", ({ encounter, ok, expectedReason }) => {
      const res = validateD20CombatDelta({ encounter });
      expect(res.ok).toBe(ok);
      if (!res.ok && expectedReason) {
        expect(res.reason).toContain(expectedReason);
      }
    });
  });
});
