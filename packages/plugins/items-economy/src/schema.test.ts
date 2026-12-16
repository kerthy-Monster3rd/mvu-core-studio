import { describe, expect, it } from "vitest";
import {
  DEFAULT_ARMOR,
  DEFAULT_LEVEL_UP_SKILL_ITEM,
  DEFAULT_LEVEL_UP_STAT_ITEM,
  DEFAULT_WEAPON,
  isItemQualityTier,
  MAX_ARTIFACT_CODEX,
  MAX_INVENTORY_ITEMS,
  validateItemsEconomyDelta,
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

function makeIntMap(count: number, val = 1): Record<string, number> {
  const out: Record<string, number> = {};
  for (let i = 0; i < count; i++) {
    out[`item_${i}`] = val;
  }
  return out;
}

function makeCodexMap(count: number): Record<string, { quality: string }> {
  const out: Record<string, { quality: string }> = {};
  for (let i = 0; i < count; i++) {
    out[`relic_${i}`] = { quality: "稀有" };
  }
  return out;
}

describe("items-economy schema", () => {
  it("exposes expected constants", () => {
    expect(MAX_INVENTORY_ITEMS).toBe(64);
    expect(MAX_ARTIFACT_CODEX).toBe(24);
    expect(DEFAULT_WEAPON).toContain("1d4");
    expect(DEFAULT_ARMOR).toContain("AC10");
    expect(DEFAULT_LEVEL_UP_SKILL_ITEM).toContain("技能");
    expect(DEFAULT_LEVEL_UP_STAT_ITEM).toContain("属性");
  });

  describe("isItemQualityTier", () => {
    it.each<{ readonly value: unknown; readonly expected: boolean }>([
      { value: "普通", expected: true },
      { value: "精良", expected: true },
      { value: "稀有", expected: true },
      { value: "史诗", expected: true },
      { value: "传说", expected: true },
      { value: "唯一", expected: true },
      { value: "神话", expected: false },
      { value: "", expected: false },
      { value: 1, expected: false },
      { value: null, expected: false },
      { value: undefined, expected: false },
    ])("returns $expected for $value", ({ value, expected }) => {
      expect(isItemQualityTier(value)).toBe(expected);
    });
  });

  describe("validateItemsEconomyDelta", () => {
    it.each<{ readonly label: string; readonly input: unknown }>([
      { label: "null", input: null },
      { label: "undefined", input: undefined },
      { label: "string", input: "items" },
      { label: "number", input: 7 },
      { label: "boolean", input: true },
      { label: "array", input: [] },
    ])("rejects non-plain-object root: $label", ({ input }) => {
      const res = validateItemsEconomyDelta(input);
      expect(res.ok).toBe(false);
      if (!res.ok) {
        expect(res.reason).toContain("plain object");
      }
    });

    it("accepts empty delta object", () => {
      expect(validateItemsEconomyDelta({})).toEqual({ ok: true, value: {} });
    });

    it("accepts a full valid payload, rounds numbers, and clones orthogonalTags", () => {
      const sourceTags = ["斩击", "火", "AOE"];
      const res = validateItemsEconomyDelta({
        inventoryAdd: {
          治疗药水: 2.4,
          箭矢: -5.6,
        },
        inventorySet: {
          火把: 10.2,
          空瓶: null,
        },
        artifactCodexSet: {
          阳炎圣剑: {
            quality: "传说",
            charges: 2.6,
            chargesDelta: -1.4,
            maxCharges: 5.2,
            actionCost: "1主动作",
            orthogonalTags: sourceTags,
            effect: "挥出炽热弧光",
          },
          遗失圣物: null,
        },
        equippedWeapon: "阳炎圣剑 (1d10+4)",
        equippedArmor: "圣殿板甲 (AC18)",
      });

      expect(res.ok).toBe(true);
      if (!res.ok) return;
      sourceTags.push("篡改");
      expect(res.value).toEqual({
        inventoryAdd: {
          治疗药水: 2,
          箭矢: -6,
        },
        inventorySet: {
          火把: 10,
          空瓶: null,
        },
        artifactCodexSet: {
          阳炎圣剑: {
            quality: "传说",
            charges: 3,
            chargesDelta: -1,
            maxCharges: 5,
            actionCost: "1主动作",
            orthogonalTags: ["斩击", "火", "AOE"],
            effect: "挥出炽热弧光",
          },
          遗失圣物: null,
        },
        equippedWeapon: "阳炎圣剑 (1d10+4)",
        equippedArmor: "圣殿板甲 (AC18)",
      });
    });

    describe("inventoryAdd and inventorySet validation", () => {
      it.each<{
        readonly label: string;
        readonly payload: Record<string, unknown>;
        readonly ok: boolean;
        readonly expectedReason?: string;
      }>([
        {
          label: "inventoryAdd non-plain",
          payload: { inventoryAdd: [] },
          ok: false,
          expectedReason: "inventoryAdd",
        },
        {
          label: "inventoryAdd at cap (64)",
          payload: { inventoryAdd: makeIntMap(MAX_INVENTORY_ITEMS) },
          ok: true,
        },
        {
          label: "inventoryAdd exceeds cap (65)",
          payload: { inventoryAdd: makeIntMap(MAX_INVENTORY_ITEMS + 1) },
          ok: false,
          expectedReason: "exceeds cap",
        },
        {
          label: "inventoryAdd forbidden prototype",
          payload: { inventoryAdd: { prototype: 1 } },
          ok: false,
          expectedReason: "invalid key",
        },
        {
          label: "inventoryAdd forbidden __proto__",
          payload: { inventoryAdd: makeRecordWithProto(1) },
          ok: false,
          expectedReason: "invalid key",
        },
        {
          label: "inventoryAdd blank key",
          payload: { inventoryAdd: { "   ": 1 } },
          ok: false,
          expectedReason: "invalid key",
        },
        {
          label: "inventoryAdd key exact 100 chars",
          payload: { inventoryAdd: { ["i".repeat(100)]: 1 } },
          ok: true,
        },
        {
          label: "inventoryAdd key > 100 chars",
          payload: { inventoryAdd: { ["i".repeat(101)]: 1 } },
          ok: false,
          expectedReason: "invalid key",
        },
        {
          label: "inventoryAdd min -9999",
          payload: { inventoryAdd: { coin: -9999 } },
          ok: true,
        },
        {
          label: "inventoryAdd max 9999",
          payload: { inventoryAdd: { coin: 9999 } },
          ok: true,
        },
        {
          label: "inventoryAdd < -9999",
          payload: { inventoryAdd: { coin: -10_000 } },
          ok: false,
          expectedReason: "inventoryAdd.coin",
        },
        {
          label: "inventoryAdd > 9999",
          payload: { inventoryAdd: { coin: 10_000 } },
          ok: false,
          expectedReason: "inventoryAdd.coin",
        },
        {
          label: "inventoryAdd NaN",
          payload: { inventoryAdd: { coin: Number.NaN } },
          ok: false,
          expectedReason: "finite",
        },
        {
          label: "inventoryAdd Infinity",
          payload: { inventoryAdd: { coin: Number.POSITIVE_INFINITY } },
          ok: false,
          expectedReason: "finite",
        },
        {
          label: "inventorySet non-plain",
          payload: { inventorySet: "bad" },
          ok: false,
          expectedReason: "inventorySet",
        },
        {
          label: "inventorySet at cap (64)",
          payload: { inventorySet: makeIntMap(MAX_INVENTORY_ITEMS) },
          ok: true,
        },
        {
          label: "inventorySet exceeds cap (65)",
          payload: { inventorySet: makeIntMap(MAX_INVENTORY_ITEMS + 1) },
          ok: false,
          expectedReason: "exceeds cap",
        },
        {
          label: "inventorySet forbidden constructor",
          payload: { inventorySet: { constructor: 1 } },
          ok: false,
          expectedReason: "invalid key",
        },
        {
          label: "inventorySet blank key",
          payload: { inventorySet: { "": 1 } },
          ok: false,
          expectedReason: "invalid key",
        },
        {
          label: "inventorySet key > 100 chars",
          payload: { inventorySet: { ["s".repeat(101)]: 1 } },
          ok: false,
          expectedReason: "invalid key",
        },
        {
          label: "inventorySet min 0",
          payload: { inventorySet: { rope: 0 } },
          ok: true,
        },
        {
          label: "inventorySet max 99999",
          payload: { inventorySet: { rope: 99_999 } },
          ok: true,
        },
        {
          label: "inventorySet < 0",
          payload: { inventorySet: { rope: -1 } },
          ok: false,
          expectedReason: "inventorySet.rope",
        },
        {
          label: "inventorySet > 99999",
          payload: { inventorySet: { rope: 100_000 } },
          ok: false,
          expectedReason: "inventorySet.rope",
        },
        {
          label: "inventorySet non-number",
          payload: { inventorySet: { rope: "5" } },
          ok: false,
          expectedReason: "finite",
        },
      ])("$label -> ok=$ok", ({ payload, ok, expectedReason }) => {
        const res = validateItemsEconomyDelta(payload);
        expect(res.ok).toBe(ok);
        if (!res.ok && expectedReason) {
          expect(res.reason).toContain(expectedReason);
        }
      });
    });

    describe("artifactCodexSet validation", () => {
      it.each<{
        readonly label: string;
        readonly artifactCodexSet: unknown;
        readonly ok: boolean;
        readonly expectedReason?: string;
      }>([
        { label: "non-plain", artifactCodexSet: null, ok: false, expectedReason: "plain object" },
        {
          label: "at cap (24)",
          artifactCodexSet: makeCodexMap(MAX_ARTIFACT_CODEX),
          ok: true,
        },
        {
          label: "exceeds cap (25)",
          artifactCodexSet: makeCodexMap(MAX_ARTIFACT_CODEX + 1),
          ok: false,
          expectedReason: "exceeds cap",
        },
        {
          label: "forbidden __proto__ key",
          artifactCodexSet: makeRecordWithProto({ quality: "唯一" }),
          ok: false,
          expectedReason: "invalid key",
        },
        {
          label: "blank key",
          artifactCodexSet: { "  ": { quality: "普通" } },
          ok: false,
          expectedReason: "invalid key",
        },
        {
          label: "key exact 80 chars",
          artifactCodexSet: { ["a".repeat(80)]: { quality: "普通" } },
          ok: true,
        },
        {
          label: "key > 80 chars",
          artifactCodexSet: { ["a".repeat(81)]: { quality: "普通" } },
          ok: false,
          expectedReason: "invalid key",
        },
        {
          label: "entry non-object",
          artifactCodexSet: { orb: "broken" },
          ok: false,
          expectedReason: "object or null",
        },
        {
          label: "invalid quality",
          artifactCodexSet: { orb: { quality: "神级" } },
          ok: false,
          expectedReason: ".quality",
        },
        {
          label: "charges < 0",
          artifactCodexSet: { orb: { charges: -1 } },
          ok: false,
          expectedReason: ".charges",
        },
        {
          label: "charges > 999",
          artifactCodexSet: { orb: { charges: 1000 } },
          ok: false,
          expectedReason: ".charges",
        },
        {
          label: "chargesDelta < -999",
          artifactCodexSet: { orb: { chargesDelta: -1000 } },
          ok: false,
          expectedReason: ".chargesDelta",
        },
        {
          label: "chargesDelta > 999",
          artifactCodexSet: { orb: { chargesDelta: 1000 } },
          ok: false,
          expectedReason: ".chargesDelta",
        },
        {
          label: "maxCharges < 0",
          artifactCodexSet: { orb: { maxCharges: -1 } },
          ok: false,
          expectedReason: ".maxCharges",
        },
        {
          label: "maxCharges > 999",
          artifactCodexSet: { orb: { maxCharges: 1000 } },
          ok: false,
          expectedReason: ".maxCharges",
        },
        {
          label: "actionCost > 60",
          artifactCodexSet: { orb: { actionCost: "c".repeat(61) } },
          ok: false,
          expectedReason: ".actionCost",
        },
        {
          label: "actionCost non-string",
          artifactCodexSet: { orb: { actionCost: 1 } },
          ok: false,
          expectedReason: ".actionCost",
        },
        {
          label: "orthogonalTags exact 6 tags of length 20",
          artifactCodexSet: {
            orb: { orthogonalTags: Array.from({ length: 6 }, () => "t".repeat(20)) },
          },
          ok: true,
        },
        {
          label: "orthogonalTags non-array",
          artifactCodexSet: { orb: { orthogonalTags: "火" } },
          ok: false,
          expectedReason: ".orthogonalTags",
        },
        {
          label: "orthogonalTags > 6 items",
          artifactCodexSet: {
            orb: { orthogonalTags: ["1", "2", "3", "4", "5", "6", "7"] },
          },
          ok: false,
          expectedReason: ".orthogonalTags",
        },
        {
          label: "orthogonalTags non-string element",
          artifactCodexSet: { orb: { orthogonalTags: ["火", 2] } },
          ok: false,
          expectedReason: ".orthogonalTags",
        },
        {
          label: "orthogonalTags element > 20 chars",
          artifactCodexSet: { orb: { orthogonalTags: ["x".repeat(21)] } },
          ok: false,
          expectedReason: ".orthogonalTags",
        },
        {
          label: "effect > 200 chars",
          artifactCodexSet: { orb: { effect: "e".repeat(201) } },
          ok: false,
          expectedReason: ".effect",
        },
        {
          label: "effect non-string",
          artifactCodexSet: { orb: { effect: false } },
          ok: false,
          expectedReason: ".effect",
        },
      ])("$label -> ok=$ok", ({ artifactCodexSet, ok, expectedReason }) => {
        const res = validateItemsEconomyDelta({ artifactCodexSet });
        expect(res.ok).toBe(ok);
        if (!res.ok && expectedReason) {
          expect(res.reason).toContain(expectedReason);
        }
      });
    });

    describe("equippedWeapon and equippedArmor validation", () => {
      it.each<{
        readonly label: string;
        readonly payload: Record<string, unknown>;
        readonly ok: boolean;
        readonly expectedReason?: string;
      }>([
        { label: "equippedWeapon max 120", payload: { equippedWeapon: "w".repeat(120) }, ok: true },
        {
          label: "equippedWeapon > 120",
          payload: { equippedWeapon: "w".repeat(121) },
          ok: false,
          expectedReason: "equippedWeapon",
        },
        {
          label: "equippedWeapon non-string",
          payload: { equippedWeapon: 42 },
          ok: false,
          expectedReason: "equippedWeapon",
        },
        { label: "equippedArmor max 120", payload: { equippedArmor: "a".repeat(120) }, ok: true },
        {
          label: "equippedArmor > 120",
          payload: { equippedArmor: "a".repeat(121) },
          ok: false,
          expectedReason: "equippedArmor",
        },
        {
          label: "equippedArmor non-string",
          payload: { equippedArmor: null },
          ok: false,
          expectedReason: "equippedArmor",
        },
      ])("$label -> ok=$ok", ({ payload, ok, expectedReason }) => {
        const res = validateItemsEconomyDelta(payload);
        expect(res.ok).toBe(ok);
        if (!res.ok && expectedReason) {
          expect(res.reason).toContain(expectedReason);
        }
      });
    });
  });
});
