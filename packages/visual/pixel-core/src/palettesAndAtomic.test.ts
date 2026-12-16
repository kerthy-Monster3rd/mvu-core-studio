import { describe, it, expect } from "vitest";
import {
  BUILTIN_PALETTES,
  createPaletteRegistry,
  hash32,
  makeRng,
  hexToRgbaString,
  computeStageMetrics,
  clampToSafeBox,
  extractOrthoTags,
  parseRollFormula,
  parseDamageBreakdown,
  parseQualityTier,
  classifyArchetype,
  compileSafeRegex,
  BUILTIN_WORLD_PACKS,
  createWorldAdapterRegistry,
} from "./index.js";

describe("palettes & deterministic primitives", () => {
  it("provides 3 HD-2D presets with zero pure-black #000000 pixels", () => {
    const keys = Object.keys(BUILTIN_PALETTES);
    expect(keys.length).toBeGreaterThanOrEqual(3);
    for (const pal of Object.values(BUILTIN_PALETTES)) {
      const serialized = JSON.stringify(pal).toLowerCase();
      expect(serialized).not.toContain("#000000");
      expect(pal.mode).toBe("hd2d_fullcolor");
    }
  });

  it("hash32 and makeRng are strictly deterministic", () => {
    const h1 = hash32("mvu-pixel-core-seed");
    const h2 = hash32("mvu-pixel-core-seed");
    expect(h1).toBe(h2);
    expect(h1).not.toBe(hash32("mvu-pixel-core-seed-2"));

    const r1 = makeRng(h1);
    const r2 = makeRng(h2);
    const seq1 = [r1(), r1(), r1(), r1(), r1()];
    const seq2 = [r2(), r2(), r2(), r2(), r2()];
    expect(seq1).toEqual(seq2);
    for (const v of seq1) {
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });

  it("hexToRgbaString preserves zero channels accurately", () => {
    expect(hexToRgbaString("#000000", 0.5)).toBe("rgba(0,0,0,0.500)");
    expect(hexToRgbaString("#ff0080", 1)).toBe("rgba(255,0,128,1.000)");
  });

  it("palette registry resolves builtin & custom palettes and computes stage metrics", () => {
    const reg = createPaletteRegistry();
    expect(reg.listPaletteIds().length).toBeGreaterThanOrEqual(3);
    const metrics = computeStageMetrics(320, 220);
    expect(metrics.tier).toBe("compact");
    const clamped = clampToSafeBox(10, 10, 40, 40, metrics.safeBox);
    expect(clamped.clampedX || clamped.clampedY).toBe(true);
  });
});

describe("atomicUtils & worldAdapters", () => {
  it("extracts orthogonal tags across form, element, and mechanic axes", () => {
    const res = extractOrthoTags("烈焰旋风斩 [斩击/火/AOE]");
    expect(res.explicit).toBe(true);
    expect(res.form).toBe("斩击");
    expect(res.elem).toBe("火");
    expect(res.mech).toBe("AOE");
  });

  it("parses roll formulas across d20, 2d6, d100, and dice pool notations", () => {
    const d20 = parseRollFormula("1d20(20)+5 vs AC 15", "大成功");
    expect(d20.system).toBe("d20");
    expect(d20.dieSides).toBe(20);
    expect(d20.isNat20).toBe(true);

    const twoD6 = parseRollFormula("2d6(5,5)+2 = 12", "完全成功");
    expect(twoD6.system).toBe("2d6");
    expect(twoD6.dieSides).toBe(6);

    const d100 = parseRollFormula("1d100(12) <= 45", "成功");
    expect(d100.system).toBe("d100");
    expect(d100.dieSides).toBe(100);

    const pool = parseRollFormula("5d6 骰池 3成功", "成功");
    expect(pool.system).toBe("pool");
  });

  it("parses damage breakdown, quality tier, and archetype", () => {
    const dmg = parseDamageBreakdown("45 (火焰) + 12 (破甲)");
    expect(dmg.total).toBeGreaterThanOrEqual(45);
    expect(dmg.parts.length).toBeGreaterThanOrEqual(1);
    expect(parseQualityTier("传说级巨剑").tier).toBeGreaterThanOrEqual(4);
    expect(classifyArchetype("史莱姆王")).toBe("slime");
  });

  it("compileSafeRegex neutralizes ReDoS patterns via literal fallback", () => {
    const evil = "(a+)+$";
    const re = compileSafeRegex(evil);
    const t0 = Date.now();
    const matched = re.test(`${"a".repeat(40)}!`);
    expect(Date.now() - t0).toBeLessThan(100);
    expect(matched).toBe(false);

    const longPat = "a".repeat(300);
    const reLong = compileSafeRegex(longPat);
    expect(reLong).toBeInstanceOf(RegExp);
  });

  it("worldAdapterRegistry enforces >=1 enabled pack invariant", () => {
    expect(Object.keys(BUILTIN_WORLD_PACKS).length).toBeGreaterThanOrEqual(2);
    const reg = createWorldAdapterRegistry();
    expect(reg.getEnabledPackIds().length).toBeGreaterThanOrEqual(1);

    // Attempting to disable all packs must keep at least one enabled
    for (const p of reg.list()) {
      reg.disablePack(p.id);
    }
    expect(reg.getEnabledPackIds().length).toBeGreaterThanOrEqual(1);
  });
});
