/**
 * CombatRendererModule — Post-trajectory material overlay pass.
 */
import type { CombatVfxPipelineDeps, TrajectoryContext } from "./primitives.js";

export function renderMaterialOverlay(
  deps: CombatVfxPipelineDeps,
  vCtx: CanvasRenderingContext2D,
  ctx: TrajectoryContext,
): void {
  const { kernel: K, vfxExt: V, worldAdapters: WA } = deps;
  const { traj, mat, actP, beat, fx, pal, mTone, sc, tgtMidY, vfxOverlays } = ctx;

  // 材质叠加层
  if (mat === "voltaic_arc" && actP < 0.76) {
    const vp = K.clamp(actP / 0.76, 0, 1);
    const vSeed = (beat.beatSeed + Math.floor(vp * 8) * 19) >>> 0;
    V.drawAngularLightning(
      vCtx,
      fx.targetX - 13,
      tgtMidY - 11,
      fx.targetX + 13,
      tgtMidY + 11,
      vSeed,
      pal,
      pal.CYAN,
      false,
      vp,
      {
        segs: 4,
        amp: 4.5,
        branches: 1,
        noEndSpark: true,
      },
    );
    if (vp > 0.14 && vp < 0.82) {
      V.drawAngularLightning(
        vCtx,
        fx.targetX + 11,
        tgtMidY - 9,
        fx.targetX - 11,
        tgtMidY + 9,
        vSeed ^ 0x55,
        pal,
        pal.GOLD,
        false,
        K.clamp((vp - 0.14) / 0.68, 0, 1),
        { segs: 4, amp: 3.5, branches: 0, noEndSpark: true },
      );
    }
  } else if (mat === "cryo_shard" && actP < 0.7) {
    V.drawFrostSpike(
      vCtx,
      fx.targetX,
      fx.targetY,
      Math.round(18 * sc * Math.sin(actP * Math.PI)),
      3,
      2,
      pal,
      pal.CYAN,
    );
  } else if (mat === "caustic_mist" && traj !== "arc_lob" && beat.recipe.impact !== "toxic_bloom") {
    V.drawCqToxicSplash(vCtx, fx.targetX, fx.targetY, actP, sc * 0.9, beat.beatSeed ^ 0xc51, pal);
  } else if (mat === "holy_light" && actP < 0.74) {
    const env = Math.sin(K.clamp(actP / 0.74, 0, 1) * Math.PI);
    const arm = Math.max(4, Math.round(15 * sc * env));
    const diag = Math.max(2, Math.round(arm * 0.48));
    const icx = Math.round(fx.targetX);
    const icy = Math.round(tgtMidY);
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(icx - 2, icy - arm - 1, 5, arm * 2 + 3);
    vCtx.fillRect(icx - arm - 1, icy - 2, arm * 2 + 3, 5);
    vCtx.fillStyle = pal.GOLD.mid;
    vCtx.fillRect(icx - 1, icy - arm, 3, arm * 2 + 1);
    vCtx.fillRect(icx - arm, icy - 1, arm * 2 + 1, 3);
    const diags: readonly (readonly [number, number])[] = [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1],
    ];
    for (const [dx, dy] of diags) {
      K.drawPxLine(
        vCtx,
        icx + dx * 2,
        icy + dy * 2,
        icx + dx * diag,
        icy + dy * diag,
        pal.GOLD.hi,
        1,
      );
    }
    vCtx.fillStyle = pal.K3;
    vCtx.fillRect(icx, icy - arm, 1, arm * 2 + 1);
    vCtx.fillRect(icx - arm, icy, arm * 2 + 1, 1);
    vCtx.fillRect(icx - 1, icy - 1, 3, 3);
  } else if (mat === "thermal_flame" && traj !== "arc_lob" && actP < 0.65) {
    V.drawFlamePillar(
      vCtx,
      fx.targetX,
      fx.targetY,
      Math.round(22 * sc),
      Math.round(6 * sc),
      actP / 0.65,
      beat.beatSeed ^ 0x99,
      pal,
      pal.RED,
      pal.GOLD,
    );
  } else if (mat === "thermal_smoke" && traj !== "arc_lob" && actP < 0.65) {
    K.drawDitheredCloud(
      vCtx,
      fx.targetX,
      tgtMidY - 4,
      Math.round(8 * sc),
      (1 - actP) * 0.85,
      pal.K2,
      pal.K0,
    );
  }
  const cmOv = WA.getCustomMaterial(mat);
  if (cmOv?.overlay) {
    try {
      cmOv.overlay(vCtx, { fx, actP, beat, pal, tone: mTone, sc, K, vfxOverlays });
    } catch {
      // Ignore custom material overlay errors
    }
  }
}
