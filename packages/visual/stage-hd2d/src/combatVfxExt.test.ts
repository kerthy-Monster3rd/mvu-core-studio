import { BUILTIN_PALETTES, createWorldAdapterRegistry } from "@mvu/pixel-core";
import type { ElemRamp, Hd2dPalette } from "@mvu/pixel-core";
import { describe, expect, it } from "vitest";
import { createStageCanvasKernel } from "./canvasKernel.js";
import { createCombatVfxExt } from "./combatVfxExt.js";
import { createCombatVfxPipeline } from "./combat/vfxPipeline.js";
import type { CombatFxCoord, CombatNormalizedBeat, CombatVfxOverlayItem } from "./combat/types.js";
import { createCombatParser } from "./combatParser.js";
import { createCombatDeckHelper } from "./combat/deck.js";
import { createCombatNormalizeHelper } from "./combat/normalize.js";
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

describe("combat/vfxPipeline.ts full material, trajectory, impact, aftermath, and defense sweep", () => {
  const kernel = createStageCanvasKernel();
  const vfxExt = createCombatVfxExt(kernel);
  const worldAdapters = createWorldAdapterRegistry();
  const pal = getTestPalette();
  const pipeline = createCombatVfxPipeline({ kernel, vfxExt, worldAdapters });
  const parser = createCombatParser(kernel, worldAdapters);
  const deckHelper = createCombatDeckHelper({ kernel, parser, worldAdapters });
  const normHelper = createCombatNormalizeHelper({
    kernel,
    parser,
    createNonRepeatingDeck: deckHelper.createNonRepeatingDeck,
  });

  function makeBaseBeat(overrides: Partial<CombatNormalizedBeat> = {}): CombatNormalizedBeat {
    const normalized = normHelper.normalizeData("fight", {
      actions: [{ side: "ally", actorName: "主角", move: "斩击", result: "命中", dmg: "12" }],
    });
    const first = normalized.timeline.events[0];
    if (!first) throw new Error("expected normalized beat");
    return {
      ...first,
      ...overrides,
      recipe: {
        ...first.recipe,
        ...(overrides.recipe ?? {}),
      },
    };
  }

  const baseFx: CombatFxCoord = {
    fromX: 82,
    fromY: 112,
    targetX: 256,
    targetY: 112,
  };

  it("resolves element ramps & material tones across all material families and exercises debris/motes", () => {
    const { ctx, stats } = createMockCtx(360, 152);
    const materials = [
      "thermal_flame",
      "thermal_smoke",
      "cryo_shard",
      "voltaic_arc",
      "caustic_mist",
      "shadow_void",
      "holy_light",
      "steel",
      "kinetic_shock",
      "physical",
      "fire",
      "ice",
      "lightning",
      "poison",
      "void",
      "holy",
    ] as const;

    for (const mat of materials) {
      const ramp = pipeline.resolveElemRamp(mat, pal, pal.GOLD);
      const tone = pipeline.resolveMaterialTone(mat, pal, pal.CYAN);
      expect(ramp.hi).toBeTruthy();
      expect(tone.mid).toBeTruthy();
    }

    // Exercise ballistic debris (cone + smoke + bounce + early return) and converge motes
    pipeline.evalBallisticDebris(ctx, 180, 96, 118, 0, 8, 11, pal, pal.GOLD);
    pipeline.evalBallisticDebris(ctx, 180, 96, 118, 0.18, 12, 13, pal, pal.RED, {
      cone: true,
      dir: 1,
      withSmoke: true,
      speed: 80,
      gravity: 170,
    });
    pipeline.evalBallisticDebris(ctx, 180, 96, 118, 0.25, 10, 17, pal, pal.CYAN, {
      cone: false,
      dir: -1,
      withSmoke: false,
      biasX: -8,
      biasY: -30,
    });
    pipeline.evalConvergeMotes(ctx, 180, 92, 0.01, 8, 21, pal, pal.VIOLET);
    pipeline.evalConvergeMotes(ctx, 180, 92, 0.45, 10, 23, pal, pal.VIOLET);
    pipeline.evalConvergeMotes(ctx, 180, 92, 0.85, 10, 29, pal, pal.GOLD);

    expect(stats.totalOps()).toBeGreaterThan(50);
  });

  it("renders all windup kinds and materialized ranged/staff windups", () => {
    const { ctx, stats } = createMockCtx(360, 152);
    const windupKinds = [
      "converge",
      "sky_rift",
      "reticle_lock",
      "stance_brace",
      "pulse_charge",
      "aura_ring",
    ] as const;
    const rangedTrajs = [
      "arrow_shot",
      "arrow_volley",
      "crossbow_bolt",
      "ballistic_scatter",
      "arcane_bolt",
      "multi_beam",
    ] as const;

    const baseBeat = makeBaseBeat();
    // Boundary no-ops
    pipeline.renderWindup(ctx, 360, "converge", 0.01, baseBeat, baseFx, pal, pal.GOLD, 1);
    pipeline.renderWindup(ctx, 360, "converge", 1.0, baseBeat, baseFx, pal, pal.GOLD, 1);

    for (const kind of windupKinds) {
      for (const windP of [0.22, 0.65, 0.88]) {
        pipeline.renderWindup(ctx, 360, kind, windP, baseBeat, baseFx, pal, pal.CYAN, 1.1);
      }
    }

    for (const trajectory of rangedTrajs) {
      const rangedBeat = makeBaseBeat({
        recipe: { ...baseBeat.recipe, trajectory },
      });
      pipeline.renderWindup(ctx, 360, "stance_brace", 0.55, rangedBeat, baseFx, pal, pal.GOLD, 1.0);
    }

    expect(stats.totalOps()).toBeGreaterThan(200);
    expect(stats.save).toBe(stats.restore);
  });

  it("sweeps renderTrajectoryWithMaterial across trajectories, material families, and modifiers", () => {
    const { ctx, stats } = createMockCtx(360, 152);
    const baseBeat = makeBaseBeat();
    const trajectories = [
      "wrap_shield",
      "support_beam",
      "status_seal",
      "arc_lob",
      "close_slash",
      "cross_slash",
      "linear_thrust",
      "rapier_thrust",
      "point_burst",
      "arrow_shot",
      "crossbow_bolt",
      "ballistic_scatter",
      "arcane_bolt",
      "arrow_volley",
      "multi_beam",
      "hammer_smash",
      "sky_drop",
      "chain_zigzag",
      "tether_lash",
      "shadow_rend",
    ] as const;

    const materialSweep = [
      "thermal_flame",
      "thermal_smoke",
      "cryo_shard",
      "voltaic_arc",
      "caustic_mist",
      "shadow_void",
      "holy_light",
      "steel",
      "kinetic_shock",
      "physical",
    ] as const;

    const modifiers = ["std", "high_drop", "low_sweep", "double_echo"] as const;
    const overlays: CombatVfxOverlayItem[] = [];

    for (let i = 0; i < trajectories.length; i++) {
      const traj = trajectories[i];
      if (!traj) continue;
      const mat = materialSweep[i % materialSweep.length] ?? "steel";
      const modifier = modifiers[i % modifiers.length] ?? "std";
      const beat = makeBaseBeat({
        isSelf: traj === "wrap_shield" || traj === "support_beam",
        isAoe: traj === "arrow_volley" || traj === "multi_beam",
        intensityTier: i % 3 === 0 ? 3 : 1,
        weaponKey:
          traj === "close_slash" || traj === "cross_slash"
            ? "blade_sword"
            : traj === "hammer_smash"
              ? "blunt_hammer"
              : traj === "linear_thrust"
                ? "pierce_spear"
                : baseBeat.weaponKey,
        recipe: {
          ...baseBeat.recipe,
          trajectory: traj,
          material: mat,
          modifier,
        },
      });

      for (const actP of [0.18, 0.52, 0.84]) {
        pipeline.renderTrajectoryWithMaterial(
          ctx,
          360,
          traj,
          mat,
          actP,
          0.6,
          beat,
          baseFx,
          pal,
          pal.GOLD,
          1.05,
          i % 2 === 0,
          false,
          overlays,
        );
      }
      // Also exercise miss branch on representative trajectories
      pipeline.renderTrajectoryWithMaterial(
        ctx,
        360,
        traj,
        mat,
        0.55,
        0.4,
        beat,
        baseFx,
        pal,
        pal.RED,
        1.0,
        false,
        true,
        overlays,
      );
    }

    // Explicitly sweep all material overlay branches on close_slash
    for (const mat of materialSweep) {
      pipeline.renderTrajectoryWithMaterial(
        ctx,
        360,
        "close_slash",
        mat,
        0.5,
        0.5,
        baseBeat,
        baseFx,
        pal,
        pal.CYAN,
        1.0,
        true,
        false,
        overlays,
      );
    }

    expect(stats.totalOps()).toBeGreaterThan(1000);
    expect(stats.save).toBe(stats.restore);
  });

  it("sweeps renderImpact, renderAftermath, and drawDefenseOverlayVfx across all kinds and defense states", () => {
    const { ctx, stats } = createMockCtx(360, 152);
    const baseBeat = makeBaseBeat();

    const impactKinds = [
      "none",
      "flame_spire",
      "shock_ring",
      "cross_star",
      "prism_shatter",
      "arc_web",
      "toxic_bloom",
      "shadow_rift",
    ] as const;

    const impactMaterials = [
      "thermal_flame",
      "cryo_shard",
      "voltaic_arc",
      "caustic_mist",
      "shadow_void",
      "holy_light",
      "steel",
      "physical",
    ] as const;

    for (let i = 0; i < impactKinds.length; i++) {
      const kind = impactKinds[i];
      if (!kind) continue;
      const mat = impactMaterials[i % impactMaterials.length] ?? "steel";
      const echoBeat = makeBaseBeat({
        recipe: { ...baseBeat.recipe, impact: kind, material: mat, modifier: "double_echo" },
      });
      for (const actP of [0.12, 0.45, 0.78]) {
        pipeline.renderImpact(ctx, kind, mat, actP, echoBeat, baseFx, pal, pal.GOLD, 1.1, true);
      }
      if (kind === "flame_spire") {
        // Also cover flame_spire with non-thermal_flame material
        pipeline.renderImpact(
          ctx,
          kind,
          "holy_light",
          0.45,
          echoBeat,
          baseFx,
          pal,
          pal.GOLD,
          1.0,
          false,
        );
      }
    }

    const aftermathKinds = [
      "embers_smoke",
      "sparks_chips",
      "crystal_shards",
      "acid_drip",
      "default_debris",
    ] as const;
    for (const kind of aftermathKinds) {
      pipeline.renderAftermath(ctx, kind, 0.22, baseBeat, baseFx, pal, pal.CYAN, 10);
    }
    // No-op when impAge <= 0 or debrisCnt <= 0
    pipeline.renderAftermath(ctx, "embers_smoke", 0, baseBeat, baseFx, pal, pal.GOLD, 10);

    // Defense overlays: deflect, resist, fullAbsorb (shield & vehicle), shieldBroken, vehicleBroken, trueDmg
    const defenseCases: readonly Partial<CombatNormalizedBeat>[] = [
      { outcome: "miss", missKind: "deflect", targetSide: "foe" },
      { outcome: "miss", missKind: "resist", targetSide: "ally" },
      { fullAbsorb: true, defenseEvent: "shield_absorb", targetSide: "foe" },
      { fullAbsorb: true, defenseEvent: "vehicle_absorb", targetSide: "ally" },
      { shieldBroken: true, targetSide: "foe" },
      { vehicleBroken: true, targetSide: "ally" },
      {
        trueDmg: true,
        outcome: "hit",
        targetSide: "foe",
        recipe: { ...baseBeat.recipe, material: "steel" },
      },
      {
        trueDmg: true,
        outcome: "hit",
        targetSide: "ally",
        recipe: { ...baseBeat.recipe, material: "shadow_void" },
      },
    ];

    for (const ov of defenseCases) {
      const defBeat = makeBaseBeat(ov);
      for (const beatT of [0.42, 0.56, 0.72]) {
        pipeline.drawDefenseOverlayVfx(ctx, defBeat, beatT, 0.4, baseFx, pal);
      }
    }
    // Out-of-window no-op
    pipeline.drawDefenseOverlayVfx(ctx, baseBeat, 0.1, 0.4, baseFx, pal);

    expect(stats.totalOps()).toBeGreaterThan(600);
    expect(stats.save).toBe(stats.restore);
  });
});
