/**
 * CombatRendererModule — Standard and custom weapon trajectory paths.
 */
import type { CombatVfxPipelineDeps, TrajectoryContext } from "./primitives.js";

export function renderWeaponTrajectoryPath(
  deps: CombatVfxPipelineDeps,
  vCtx: CanvasRenderingContext2D,
  ctx: TrajectoryContext,
): void {
  const { kernel: K, vfxExt: V, worldAdapters: WA } = deps;
  const {
    vw,
    traj,
    mat,
    actP,
    preP,
    beat,
    fx,
    pal,
    mTone,
    sc,
    isHeavy,
    isMiss,
    baseDir,
    isLowSweep,
    isHighDrop,
    atkMidY,
    tgtMidY,
    vfxOverlays,
  } = ctx;

  const customTraj = WA.getCustomTrajectory(traj);
  if (customTraj) {
    try {
      customTraj.draw(vCtx, {
        vw,
        fx,
        actP,
        preP,
        beat,
        pal,
        tone: mTone,
        sc,
        isHeavy,
        isMiss,
        K,
        vfxOverlays,
      });
    } catch {
      // Ignore custom trajectory errors
    }
  } else if (beat.customWeaponVariant?.rig) {
    V.drawCrescentSmear(
      vCtx,
      fx.targetX - baseDir * 2,
      tgtMidY,
      Math.round(16 * sc),
      Math.round(17 * sc),
      baseDir,
      actP,
      pal,
      mTone,
      isHeavy,
    );
    vfxOverlays.push({
      kind: "weapon",
      customWeaponVariant: beat.customWeaponVariant,
      fxCoord: fx,
      actP,
      dir: baseDir,
      sc,
      beat,
    });
  } else if (traj === "close_slash") {
    const wKey = beat.recipe.weaponKeyOverride || beat.weaponKey || "blade_sword";
    const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
    V.drawCrescentSmear(
      vCtx,
      fx.targetX - baseDir * 3,
      tgtMidY,
      Math.round((18 + actP * 4) * sc),
      Math.round((20 + actP * 4) * sc),
      baseDir,
      actP,
      pal,
      mTone,
      isHeavy,
    );
    K.drawWith1pxRim(vCtx, mTone.hi, (wCtx) =>
      V.drawMeleeWeaponSweep(
        wCtx,
        fx.targetX - baseDir * 2,
        tgtMidY,
        baseDir,
        actP,
        sc,
        wKey,
        pal,
        mTone,
        isHeavy,
        vId,
      ),
    );
  } else if (traj === "cross_slash") {
    const wKey = beat.recipe.weaponKeyOverride || beat.weaponKey || "blade_saber";
    const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
    V.drawCrescentSmear(
      vCtx,
      fx.targetX - baseDir * 2,
      tgtMidY - 2,
      Math.round(16 * sc),
      Math.round(17 * sc),
      baseDir,
      actP,
      pal,
      mTone,
      isHeavy,
    );
    K.drawWith1pxRim(vCtx, mTone.hi, (wCtx) => {
      V.drawMeleeWeaponSweep(
        wCtx,
        fx.targetX - baseDir * 2,
        tgtMidY - 2,
        baseDir,
        actP,
        sc * 0.92,
        wKey,
        pal,
        mTone,
        isHeavy,
        vId,
      );
      if (actP > 0.14) {
        V.drawMeleeWeaponSweep(
          wCtx,
          fx.targetX + baseDir * 2,
          tgtMidY + 3,
          -baseDir,
          K.clamp((actP - 0.14) / 0.86, 0, 1),
          sc * 0.85,
          wKey,
          pal,
          mTone,
          false,
          vId,
        );
      }
    });
    if (actP > 0.14) {
      V.drawCrescentSmear(
        vCtx,
        fx.targetX + baseDir * 2,
        tgtMidY + 3,
        Math.round(14 * sc),
        Math.round(15 * sc),
        -baseDir,
        K.clamp((actP - 0.14) / 0.86, 0, 1),
        pal,
        mTone,
        false,
      );
    }
  } else if (traj === "linear_thrust") {
    const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
    K.drawWith1pxRim(vCtx, mTone.hi, (wCtx) =>
      V.drawThrustCone(
        wCtx,
        fx.fromX,
        atkMidY,
        fx.targetX,
        tgtMidY,
        actP,
        baseDir,
        sc,
        pal,
        mTone,
        false,
        vId,
      ),
    );
  } else if (traj === "rapier_thrust") {
    const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
    K.drawWith1pxRim(vCtx, mTone.hi, (wCtx) =>
      V.drawThrustCone(
        wCtx,
        fx.fromX,
        atkMidY - 1,
        fx.targetX,
        tgtMidY - 1,
        actP,
        baseDir,
        sc * 0.94,
        pal,
        mTone,
        true,
        vId,
      ),
    );
  } else if (traj === "point_burst") {
    const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
    K.drawWith1pxRim(vCtx, mTone.hi, (wCtx) =>
      V.drawKineticBurst(wCtx, fx.targetX, tgtMidY, baseDir, actP, sc, pal, mTone, vId),
    );
  } else if (traj === "arrow_shot") {
    const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
    K.drawWith1pxRim(vCtx, pal.K3, (wCtx) =>
      V.drawArrowProjectile(
        wCtx,
        fx.fromX,
        atkMidY,
        fx.targetX,
        tgtMidY,
        baseDir,
        actP,
        sc,
        pal,
        mTone,
        0,
        6,
        true,
        vId,
      ),
    );
  } else if (traj === "crossbow_bolt") {
    const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
    K.drawWith1pxRim(vCtx, pal.K3, (wCtx) =>
      V.drawCrossbowBolt(
        wCtx,
        fx.fromX,
        atkMidY,
        fx.targetX,
        tgtMidY,
        baseDir,
        actP,
        sc,
        pal,
        mTone,
        0,
        vId,
      ),
    );
  } else if (traj === "ballistic_scatter") {
    const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
    V.drawMuzzleScatter(
      vCtx,
      fx.fromX,
      atkMidY,
      fx.targetX,
      tgtMidY,
      baseDir,
      actP,
      sc,
      beat.beatSeed,
      pal,
      mTone,
      2 + beat.intensityTier,
      vId,
    );
  } else if (traj === "arcane_bolt") {
    const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
    K.drawWith1pxRim(vCtx, pal.K3, (wCtx) => {
      if (actP < 0.6)
        V.drawMaterializedStaff(wCtx, fx.fromX, atkMidY, baseDir, 1 - actP, pal, mTone, vId);
      V.drawArcaneBolt(
        wCtx,
        fx.fromX,
        atkMidY,
        fx.targetX,
        tgtMidY,
        baseDir,
        actP,
        sc,
        beat.beatSeed,
        pal,
        mTone,
        mat,
      );
    });
  } else if (traj === "arrow_volley") {
    const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
    const arrs = [
      { dy: -6, d: 0.0, arc: 10 },
      { dy: 0, d: 0.1, arc: 6 },
      { dy: 5, d: 0.2, arc: 8 },
    ];
    K.drawWith1pxRim(vCtx, pal.K3, (wCtx) => {
      if (actP < 0.65) {
        V.drawMaterializedBow(
          wCtx,
          fx.fromX,
          atkMidY - 2,
          baseDir,
          0,
          actP < 0.24 ? 1 - actP / 0.24 : 0,
          pal,
          mTone,
          vId,
        );
      }
      for (const a of arrs) {
        const sp = K.clamp((actP - a.d) / 0.72, 0, 1);
        if (sp > 0 && sp < 1) {
          V.drawArrowProjectile(
            wCtx,
            fx.fromX,
            atkMidY,
            fx.targetX,
            tgtMidY,
            baseDir,
            sp,
            sc * 0.9,
            pal,
            mTone,
            a.dy,
            a.arc,
            false,
            vId,
          );
        }
      }
    });
  } else if (traj === "multi_beam") {
    const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
    K.drawWith1pxRim(vCtx, pal.K3, (wCtx) => {
      if (actP < 0.62)
        V.drawMaterializedStaff(wCtx, fx.fromX, atkMidY, baseDir, 1 - actP, pal, mTone, vId);
      V.drawSpellBarrage(
        wCtx,
        fx.fromX,
        atkMidY,
        fx.targetX,
        tgtMidY,
        baseDir,
        actP,
        sc,
        mat,
        beat.beatSeed,
        pal,
        mTone,
        Math.max(3, beat.intensityTier + 1),
        vId,
      );
    });
  } else if (traj === "hammer_smash") {
    const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
    V.drawHammerWeapon(
      vCtx,
      fx.targetX,
      fx.targetY,
      baseDir,
      actP,
      sc,
      pal,
      mTone,
      beat.intensityTier,
      isHighDrop,
      isLowSweep,
      vId,
    );
  } else if (traj === "sky_drop") {
    K.drawWith1pxRim(vCtx, pal.K3, (wCtx) =>
      V.drawSkyDropWeapon(
        wCtx,
        fx.targetX,
        fx.targetY,
        baseDir,
        actP,
        sc,
        mat,
        beat.beatSeed,
        pal,
        mTone,
        isHeavy,
      ),
    );
  } else if (traj === "chain_zigzag") {
    const stepIdx = Math.floor(actP * 10);
    const jSeed = (beat.beatSeed + stepIdx * 29) >>> 0;
    const sx = fx.fromX + baseDir * 8;
    const sy = atkMidY - 2;
    if (actP < 0.42) {
      K.drawPixelSpark(vCtx, sx, sy, actP < 0.2 ? 4 : 2, pal.K3, pal.K0);
    }
    V.drawAngularLightning(vCtx, sx, sy, fx.targetX, tgtMidY, jSeed, pal, mTone, isHeavy, actP, {
      branches: isHeavy ? 3 : 2,
    });
    if (actP > 0.08 && actP < 0.78) {
      const subP = K.clamp((actP - 0.08) / 0.7, 0, 1);
      V.drawAngularLightning(
        vCtx,
        sx,
        sy + (isHeavy ? -5 : 4),
        fx.targetX,
        tgtMidY + (isHeavy ? 6 : -4),
        jSeed ^ 0x42,
        pal,
        pal.CYAN,
        false,
        subP,
        { branches: 1, amp: 6, noEndSpark: true },
      );
    }
    if (actP >= 0.18 && actP < 0.8) {
      const groundP = K.clamp((actP - 0.18) / 0.62, 0, 1);
      if (groundP < 0.55) {
        K.drawShockRing(
          vCtx,
          fx.targetX,
          fx.targetY - 2,
          Math.round(14 * sc),
          4,
          groundP / 0.55,
          pal,
          pal.CYAN,
        );
      }
    }
  } else if (traj === "tether_lash") {
    const vId = beat.recipe.weaponVariant || beat.weaponVariant || "";
    K.drawWith1pxRim(vCtx, mTone.hi, (wCtx) =>
      V.drawTetherLash(
        wCtx,
        fx.fromX,
        fx.fromY,
        fx.targetX,
        fx.targetY,
        baseDir,
        actP,
        pal,
        mTone,
        vId,
      ),
    );
  } else if (traj === "shadow_rend") {
    const wVar = beat.recipe.weaponVariant || beat.weaponVariant || "warp_claws";
    if (wVar === "warp_eye") {
      const openP = Math.sin(K.clamp(actP, 0, 1) * Math.PI);
      const icx = Math.round(fx.targetX);
      const icy = Math.round(tgtMidY);
      const rw = Math.max(3, Math.round(13 * sc * openP));
      const rh = Math.max(2, Math.round(7 * sc * openP));
      for (let dx = -rw; dx <= rw; dx++) {
        const span = Math.max(0, Math.round(rh * Math.cos((dx / Math.max(1, rw)) * Math.PI * 0.5)));
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(icx + dx, icy - span - 2, 1, span * 2 + 5);
        vCtx.fillStyle = pal.VIOLET.mid;
        vCtx.fillRect(icx + dx, icy - span - 1, 1, span * 2 + 3);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(icx + dx, icy - span, 1, span * 2 + 1);
      }
      if (openP > 0.35) {
        vCtx.fillStyle = pal.RED.mid;
        vCtx.fillRect(icx - 3, icy - 3, 7, 7);
        vCtx.fillStyle = pal.RED.hi;
        vCtx.fillRect(icx - 2, icy - 2, 5, 5);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(icx, icy - 3, 1, 7);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(icx - 1, icy - 1, 1, 2);
      }
    } else if (wVar === "warp_fracture") {
      const icx = Math.round(fx.targetX);
      const icy = Math.round(tgtMidY);
      const fade = actP > 0.65 ? 1 - (actP - 0.65) / 0.35 : 1;
      if (fade > 0.15) {
        const bands = [
          { dy: -8, sh: 5 * baseDir, w: 18 },
          { dy: 0, sh: -6 * baseDir, w: 22 },
          { dy: 8, sh: 4 * baseDir, w: 16 },
        ];
        for (const bd of bands) {
          const len = Math.round(bd.w * sc * K.easeOutExpo(Math.min(1, actP * 2.5)));
          const bx = icx + Math.round(bd.sh * fade);
          const by = icy + bd.dy;
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(bx - len, by - 2, len * 2, 5);
          vCtx.fillStyle = pal.VIOLET.dark;
          vCtx.fillRect(bx - len + 1, by - 1, len * 2 - 2, 3);
          vCtx.fillStyle = pal.K3;
          vCtx.fillRect(bx - len + 2, by, len * 2 - 4, 1);
        }
        if (actP < 0.4) K.drawPixelSpark(vCtx, icx, icy, 5, pal.K3, pal.K0);
      }
    } else {
      const claws = [
        { off: -8, delay: 0.0, tilt: 0.92, thick: 2.2 },
        { off: 0, delay: 0.07, tilt: 1.04, thick: 2.7 },
        { off: 8, delay: 0.14, tilt: 0.95, thick: 2.2 },
      ];
      for (const cl of claws) {
        const cp = K.clamp((actP - cl.delay) / (1 - cl.delay), 0, 1);
        if (cp <= 0.02) continue;
        const openP = K.easeOutExpo(Math.min(1, cp * 2.4));
        const fadeP = cp > 0.62 ? 1 - (cp - 0.62) / 0.38 : 1;
        const steps = Math.max(6, Math.round(21 * openP * sc));
        for (let s = 0; s <= steps; s++) {
          const u = (s / steps) * 2 - 1;
          const curve = (1 - u * u) * 3.2 * baseDir;
          const px = Math.round(
            fx.targetX + u * 11.5 * sc * baseDir * cl.tilt + curve + cl.off * 0.55,
          );
          const py = Math.round(tgtMidY + u * 13.5 * sc + cl.off * 0.4);
          const wt = Math.max(1, Math.round((1 - u * u) * cl.thick * fadeP));
          vCtx.fillStyle = s % 2 === 0 ? mTone.hi : mTone.mid;
          vCtx.fillRect(px - wt - 1, py, wt * 2 + 2, 1);
          if (wt >= 2) {
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(px - wt + 1, py, wt * 2 - 1, 1);
          }
        }
      }
    }
  }
}
