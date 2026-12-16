import { BUILTIN_PALETTES } from "@mvu/pixel-core";
import type { ElemRamp, Hd2dPalette } from "@mvu/pixel-core";
import { describe, expect, it } from "vitest";
import { createStageCanvasKernel } from "./canvasKernel.js";
import { createCombatVfxExt } from "./combatVfxExt.js";
import { resolveAtmoKey, vfxHexToRgba } from "./vfx/types.js";

interface MockCtxStats {
  fillRect: number;
  strokeRect: number;
  fill: number;
  stroke: number;
  save: number;
  restore: number;
  gradients: number;
  totalOps: () => number;
}

function makeStub<T extends object>(props: Partial<T>): T {
  const target: T = Object.create(null);
  return Object.assign(target, props);
}

function createMockCtx(
  width = 360,
  height = 152,
): {
  ctx: CanvasRenderingContext2D;
  stats: MockCtxStats;
} {
  const stats: MockCtxStats = {
    fillRect: 0,
    strokeRect: 0,
    fill: 0,
    stroke: 0,
    save: 0,
    restore: 0,
    gradients: 0,
    totalOps: () => stats.fillRect + stats.strokeRect + stats.fill + stats.stroke,
  };

  const canvas = makeStub<HTMLCanvasElement>({ width, height });
  const makeGradient = (): CanvasGradient => {
    stats.gradients += 1;
    return makeStub<CanvasGradient>({
      addColorStop: (): void => {},
    });
  };

  const ctx = makeStub<CanvasRenderingContext2D>({
    canvas,
    fillStyle: "#000000",
    strokeStyle: "#000000",
    lineWidth: 1,
    lineCap: "butt",
    lineJoin: "miter",
    globalAlpha: 1,
    globalCompositeOperation: "source-over",
    imageSmoothingEnabled: false,
    save: (): void => {
      stats.save += 1;
    },
    restore: (): void => {
      stats.restore += 1;
    },
    scale: (): void => {},
    translate: (): void => {},
    rotate: (): void => {},
    setTransform: (): void => {},
    clearRect: (): void => {},
    fillRect: (): void => {
      stats.fillRect += 1;
    },
    strokeRect: (): void => {
      stats.strokeRect += 1;
    },
    beginPath: (): void => {},
    closePath: (): void => {},
    moveTo: (): void => {},
    lineTo: (): void => {},
    quadraticCurveTo: (): void => {},
    bezierCurveTo: (): void => {},
    arc: (): void => {},
    ellipse: (): void => {},
    rect: (): void => {},
    clip: (): void => {},
    fill: (): void => {
      stats.fill += 1;
    },
    stroke: (): void => {
      stats.stroke += 1;
    },
    createLinearGradient: (): CanvasGradient => makeGradient(),
    createRadialGradient: (): CanvasGradient => makeGradient(),
  });

  return { ctx, stats };
}

function getTestPalette(): Hd2dPalette {
  const pal = BUILTIN_PALETTES.octopath_hd2d ?? Object.values(BUILTIN_PALETTES)[0];
  if (!pal) throw new Error("BUILTIN_PALETTES is empty");
  return pal;
}

const TEST_ELEM_RAMP: ElemRamp = {
  core: "#fff7d6",
  hi: "#ffd26a",
  mid: "#e67e22",
  dark: "#7d2914",
  outline: "#2b0d06",
};

describe("combatVfxExt modular VFX suite", () => {
  const kernel = createStageCanvasKernel();
  const vfx = createCombatVfxExt(kernel);
  const pal = getTestPalette();

  it("exposes all 28 combat VFX methods and helper utilities", () => {
    expect(Object.keys(vfx)).toHaveLength(28);
    expect(resolveAtmoKey("day")).toBe("day");
    expect(resolveAtmoKey("dusk")).toBe("dusk");
    expect(resolveAtmoKey("night")).toBe("night");
    expect(resolveAtmoKey("war")).toBe("war");
    expect(resolveAtmoKey("unknown")).toBe("night");
    expect(resolveAtmoKey(undefined)).toBe("night");

    expect(vfxHexToRgba("#ff8040", 0.5)).toBe("rgba(255,128,64,0.500)");
    expect(vfxHexToRgba("#000000", 2)).toBe("rgba(24,20,37,1.000)");
    expect(vfxHexToRgba("#102030", -1)).toBe("rgba(16,32,48,0.000)");
    expect(vfxHexToRgba("#abc", 0.25)).toBe("rgba(171,12,37,0.250)");
    expect(vfxHexToRgba("", 0.25)).toBe("rgba(24,20,37,0.250)");
  });

  it("renders materialized ranged weapons and ranged projectiles across variants", () => {
    const { ctx, stats } = createMockCtx();

    for (const variantId of ["bow_recurve", "bow_short", "bow_compound"]) {
      for (const dir of [1, -1]) {
        vfx.drawMaterializedBow(ctx, 80, 90, dir, 0.75, 0.2, pal, pal.GOLD, variantId);
      }
    }

    for (const variantId of ["xbow_heavy", "xbow_hand", "xbow_repeater"]) {
      vfx.drawMaterializedCrossbow(ctx, 85, 90, 1, true, 0.1, pal, pal.CYAN, variantId);
      vfx.drawMaterializedCrossbow(ctx, 85, 90, -1, false, 0.6, pal, pal.CYAN, variantId);
    }

    for (const variantId of ["gun_pistol", "gun_rifle", "gun_shotgun"]) {
      vfx.drawMaterializedFirearm(ctx, 90, 90, 1, 0.3, pal, pal.RED, variantId);
      vfx.drawMaterializedFirearm(ctx, 90, 90, -1, 0.7, pal, pal.RED, variantId);
    }

    for (const variantId of ["staff_arcane", "staff_scepter", "staff_tome"]) {
      vfx.drawMaterializedStaff(ctx, 95, 90, 1, 0.85, pal, pal.VIOLET, variantId);
      vfx.drawMaterializedStaff(ctx, 95, 90, -1, 0.25, pal, pal.VIOLET, variantId);
    }

    for (const prog of [0.1, 0.45, 0.85]) {
      for (const variantId of ["bow_recurve", "volley_fire", "volley_pierce"]) {
        vfx.drawArrowProjectile(
          ctx,
          70,
          95,
          250,
          92,
          1,
          prog,
          1.1,
          pal,
          pal.GOLD,
          -4,
          10,
          true,
          variantId,
        );
      }
      vfx.drawArrowProjectile(ctx, 250, 95, 70, 92, -1, prog, 1, pal, pal.GOLD, 0, 0, false);

      for (const variantId of ["xbow_heavy", "xbow_hand", "xbow_repeater"]) {
        vfx.drawCrossbowBolt(ctx, 70, 95, 250, 92, 1, prog, 1, pal, pal.CYAN, 0, variantId);
      }

      for (const variantId of ["gun_pistol", "gunfire_buckshot", "gunfire_mg", "gunfire_smg"]) {
        vfx.drawMuzzleScatter(ctx, 70, 95, 250, 92, 1, prog, 1, 42, pal, pal.RED, 5, variantId);
      }

      for (const variantId of ["thrown_dagger", "thrown_flask", "thrown_molotov"]) {
        vfx.drawArcLobProjectile(ctx, 70, 95, 250, 92, 1, prog, pal, pal.GREEN, variantId);
      }
    }

    expect(stats.totalOps()).toBeGreaterThan(200);
    expect(stats.save).toBe(stats.restore);
  });

  it("renders melee sweeps, thrusts, kinetic bursts, crescent smears, and hammers across variants", () => {
    const { ctx, stats } = createMockCtx();

    for (const prog of [0.12, 0.48, 0.86]) {
      for (const [isLight, variantId] of [
        [true, "rapier_dagger"],
        [true, "rapier_estoc"],
        [false, "spear_halberd"],
        [false, "spear_lance"],
        [false, ""],
      ] as const) {
        vfx.drawThrustCone(ctx, 80, 95, 240, 95, prog, 1, 1.1, pal, pal.CYAN, isLight, variantId);
      }

      for (const variantId of ["fist_default", "fist_claw", "fist_monk"]) {
        vfx.drawKineticBurst(ctx, 220, 95, 1, prog, 1.1, pal, pal.GOLD, variantId);
      }

      vfx.drawCrescentSmear(
        ctx,
        220,
        95,
        28,
        22,
        1,
        prog,
        pal,
        { ...pal.RED, core: "#ffffff" },
        true,
      );
      vfx.drawCrescentSmear(ctx, 120, 95, 24, 18, -1, prog, pal, pal.CYAN, false);

      for (const [weaponKey, variantId, isHeavy] of [
        ["blade_sword", "sword_broadsword", false],
        ["blade_sword", "sword_greatsword", true],
        ["blade_saber", "saber_katana", false],
        ["blade_saber", "saber_tangdao", true],
        ["blade_axe", "axe_double", true],
        ["blade_axe", "axe_scythe", false],
      ] as const) {
        vfx.drawMeleeWeaponSweep(
          ctx,
          210,
          95,
          1,
          prog,
          1.15,
          weaponKey,
          pal,
          pal.GOLD,
          isHeavy,
          variantId,
        );
      }

      for (const [variantId, tier, highDrop, lowSweep] of [
        ["hammer_war", 1, false, false],
        ["hammer_holy", 2, true, false],
        ["hammer_mace", 3, false, true],
      ] as const) {
        vfx.drawHammerWeapon(
          ctx,
          215,
          102,
          1,
          prog,
          1.1,
          pal,
          pal.GOLD,
          tier,
          highDrop,
          lowSweep,
          variantId,
        );
      }
    }

    expect(stats.totalOps()).toBeGreaterThan(300);
    expect(stats.save).toBe(stats.restore);
  });

  it("renders elemental spells, lightning, flames, smoke, frost, and magic circles", () => {
    const { ctx, stats } = createMockCtx();

    vfx.drawCqMagicCircle(ctx, 90, 95, 1, 0.5, pal, pal.VIOLET);
    vfx.drawCqBubble(ctx, 140, 88, 6, pal, pal.CYAN);
    vfx.drawCqToxicSplash(ctx, 220, 120, 0.55, 1.1, 77, pal);

    for (const prog of [0.15, 0.55, 0.9]) {
      for (const mat of [
        "arcane",
        "caustic_mist",
        "cryo_shard",
        "holy_light",
        "shadow_void",
        "thermal_flame",
      ]) {
        vfx.drawArcaneBolt(ctx, 75, 95, 255, 92, 1, prog, 1.1, 19, pal, pal.VIOLET, mat);
      }

      vfx.drawSmokeBlast(ctx, 220, 120, 18, prog, 31, pal);
      vfx.drawFlamePillar(ctx, 220, 120, 56, 16, prog, 33, pal, pal.RED, pal.GOLD);
      vfx.drawFlamePillar(ctx, 220, 120, 48, 14, prog, 34, pal, pal.RED, null);

      vfx.drawAngularLightning(ctx, 80, 90, 250, 95, 51, pal, pal.CYAN, true, prog, {
        segs: 6,
        amp: 12,
        branches: 2,
        noEndSpark: false,
      });
      vfx.drawAngularLightning(ctx, 250, 90, 80, 95, 52, pal, pal.GOLD, false, prog, {
        noEndSpark: true,
      });

      for (const [mat, variantId] of [
        ["cryo_shard", "spell_icicle"],
        ["holy_light", "spell_star"],
        ["caustic_mist", ""],
        ["shadow_void", ""],
      ] as const) {
        vfx.drawSpellBarrage(
          ctx,
          80,
          92,
          245,
          98,
          1,
          prog,
          1.1,
          mat,
          61,
          pal,
          pal.CYAN,
          4,
          variantId,
        );
      }
    }

    vfx.drawFrostSpike(ctx, 210, 122, 34, 8, 3, pal, pal.CYAN);
    vfx.drawFrostSpike(ctx, 225, 122, 28, 7, -2, pal, pal.CYAN);

    expect(stats.totalOps()).toBeGreaterThan(300);
    expect(stats.save).toBe(stats.restore);
  });

  it("renders shields, tethers, sky drops, atmosphere, shatter shards, and impact vignettes", () => {
    const { ctx, stats } = createMockCtx(360, 152);

    for (const prog of [0.15, 0.55, 0.88]) {
      for (const [style, variantId, cracking] of [
        ["dome", "ward_hex", false],
        ["dome", "ward_rhombus", true],
        ["dome", "ward_wings", false],
        ["tower", "shield_buckler", false],
        ["tower", "shield_tower_rect", true],
        ["ward", "", false],
      ] as const) {
        vfx.drawWrapShield(ctx, style, 110, 120, 1, prog, 0.4, pal, pal.CYAN, {
          fade: 0.9,
          variantId,
          cracking,
        });
      }

      for (const variantId of ["tether_whip", "tether_kusarigama", "tether_net"]) {
        vfx.drawTetherLash(ctx, 85, 95, 245, 95, 1, prog, pal, pal.VIOLET, variantId);
      }

      for (const mat of [
        "caustic_mist",
        "cryo_shard",
        "holy_light",
        "shadow_void",
        "thermal_flame",
        "thermal_smoke",
        "voltaic_arc",
        "physical",
      ]) {
        vfx.drawSkyDropWeapon(ctx, 225, 115, 1, prog, 1.15, mat, 91, pal, pal.GOLD, true);
      }

      vfx.drawElementalShatterShards(
        ctx,
        360,
        152,
        220,
        95,
        1,
        prog,
        101,
        1.2,
        TEST_ELEM_RAMP,
        true,
      );
      vfx.drawElementalShatterShards(ctx, 360, 152, 140, 95, -1, prog, 102, 1.0, null, false);
    }

    for (const atmo of ["day", "dusk", "night", "war", undefined] as const) {
      vfx.drawHd2dAtmosphere(ctx, 360, 152, 64, { atmo }, 1.25, pal, null);
    }
    for (const mode of ["windup", "support", "impact"]) {
      vfx.drawHd2dAtmosphere(ctx, 360, 152, 64, { atmo: "war" }, 2.5, pal, {
        active: true,
        focusX: 180,
        focusY: 90,
        ramp: TEST_ELEM_RAMP,
        tone: pal.GOLD,
        intensity: 0.85,
        mode,
        windP: 0.6,
      });
    }

    // Impact vignette: null/near-zero should be a no-op, active should draw gradient + letterbox
    const beforeNoop = stats.totalOps();
    vfx.drawHd2dImpactVignette(ctx, 360, 152, 200, 90, null, pal);
    vfx.drawHd2dImpactVignette(ctx, 360, 152, 200, 90, { vigAlpha: 0.005, letterboxAmt: 0 }, pal);
    expect(stats.totalOps()).toBe(beforeNoop);

    vfx.drawHd2dImpactVignette(
      ctx,
      360,
      152,
      200,
      90,
      { vigAlpha: 0.45, letterboxAmt: 0.8, ramp: TEST_ELEM_RAMP },
      pal,
    );
    vfx.drawHd2dImpactVignette(ctx, 640, 320, 300, 180, { vigAlpha: 0.35, letterboxAmt: 0.5 }, pal);

    expect(stats.gradients).toBeGreaterThanOrEqual(2);
    expect(stats.totalOps()).toBeGreaterThan(400);
    expect(stats.save).toBe(stats.restore);
  });
});
