import type { StageCanvasKernel } from "./types.js";
import { createElementalVfx } from "./vfx/elementalVfx.js";
import { createMeleeVfx } from "./vfx/meleeVfx.js";
import { createRangedVfx } from "./vfx/rangedVfx.js";
import { createStatusVfx } from "./vfx/statusVfx.js";
import type {
  AngularLightningOpts,
  CombatVfxExtApi,
  Hd2dAtmosphereContext,
  Hd2dAtmosphereFocusConfig,
  Hd2dImpactVignetteConfig,
  VfxToneLike,
  WrapShieldOpts,
} from "./vfx/types.js";

export type {
  AngularLightningOpts,
  CombatVfxExtApi,
  Hd2dAtmosphereContext,
  Hd2dAtmosphereFocusConfig,
  Hd2dImpactVignetteConfig,
  VfxToneLike,
  WrapShieldOpts,
};

export function createCombatVfxExt(kernel: StageCanvasKernel): CombatVfxExtApi {
  const ranged = createRangedVfx(kernel);
  const melee = createMeleeVfx(kernel);
  const elemental = createElementalVfx(kernel);
  const status = createStatusVfx(kernel, {
    drawCqToxicSplash: elemental.drawCqToxicSplash,
    drawAngularLightning: elemental.drawAngularLightning,
  });

  return {
    ...ranged,
    ...melee,
    ...elemental,
    ...status,
  };
}
