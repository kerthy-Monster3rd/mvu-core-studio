/**
 * CombatRendererModule — Early-return support, status seal, and arc-lob trajectories.
 */
import type { CombatVfxPipelineDeps, TrajectoryContext } from "./primitives.js";

export function renderSupportAndArcTrajectory(
  deps: CombatVfxPipelineDeps,
  vCtx: CanvasRenderingContext2D,
  ctx: TrajectoryContext,
): boolean {
  const { kernel: K, vfxExt: V } = deps;
  const { traj, mat, actP, preP, beat, fx, pal, mTone, sc, baseDir } = ctx;

  if (traj === "wrap_shield") {
    if (actP >= 0) {
      V.drawWrapShield(
        vCtx,
        beat.recipe.shieldStyle,
        fx.targetX,
        fx.targetY,
        beat.targetSide === "ally" ? 1 : -1,
        actP,
        actP,
        pal,
        pal.CYAN,
        { variantId: beat.recipe.weaponVariant || beat.weaponVariant || "" },
      );
    }
    return true;
  }

  if (traj === "support_beam") {
    if (actP >= 0) {
      const hVar =
        beat.recipe.weaponVariant ||
        beat.weaponVariant ||
        (mat === "holy_light" ? "holy_cross" : "heal_pack");
      const hTone = mat === "holy_light" || hVar.startsWith("holy_") ? pal.GOLD : pal.GREEN;
      const icx = Math.round(fx.targetX);
      const gy = Math.round(fx.targetY - 2);
      const rise = K.easeOutCubic(actP);
      const fade = actP > 0.78 ? 1 - (actP - 0.78) / 0.22 : 1;
      const rx = Math.round(K.lerp(11, 20, rise));
      const ry = 4;
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const px = Math.round(icx + Math.cos(a) * rx);
        const py = Math.round(gy + Math.sin(a) * ry);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(px - 1, py - 1, 3, 3);
      }
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const px = Math.round(icx + Math.cos(a) * rx);
        const py = Math.round(gy + Math.sin(a) * ry);
        vCtx.fillStyle = Math.sin(a) > 0 ? (actP < 0.45 ? pal.K3 : hTone.hi) : hTone.mid;
        vCtx.fillRect(px, py, 2, 1);
      }
      if (fade > 0.15) {
        const cy = Math.round(fx.targetY - 17 - rise * 14);
        if (hVar === "heal_potion") {
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx - 4, cy - 2, 9, 8);
          vCtx.fillRect(icx - 3, cy - 3, 7, 10);
          vCtx.fillRect(icx - 2, cy - 7, 5, 5);
          vCtx.fillStyle = pal.GREEN.dark;
          vCtx.fillRect(icx - 3, cy - 1, 7, 6);
          vCtx.fillStyle = pal.GREEN.mid;
          vCtx.fillRect(icx - 2, cy, 5, 5);
          vCtx.fillStyle = pal.GREEN.hi;
          vCtx.fillRect(icx - 2, cy - 1, 2, 4);
          vCtx.fillStyle = pal.GOLD.mid;
          vCtx.fillRect(icx - 1, cy - 6, 3, 2);
          vCtx.fillStyle = pal.K3;
          vCtx.fillRect(icx - 2, cy - 2, 1, 2);
        } else if (hVar === "heal_syringe") {
          K.drawCenteredPxLine(vCtx, icx - 6, cy + 5, icx + 5, cy - 6, pal.K0, 5);
          K.drawCenteredPxLine(vCtx, icx - 5, cy + 4, icx + 3, cy - 4, pal.K2, 3);
          K.drawCenteredPxLine(vCtx, icx - 3, cy + 2, icx + 2, cy - 3, pal.GREEN.hi, 2);
          K.drawCenteredPxLine(vCtx, icx + 4, cy - 5, icx + 8, cy - 9, pal.K3, 1);
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx - 9, cy + 5, 5, 4);
          vCtx.fillStyle = pal.K3;
          vCtx.fillRect(icx - 8, cy + 6, 3, 2);
        } else if (hVar === "holy_chalice") {
          const chY = Math.round(fx.targetY - 28 - rise * 6);
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx - 5, chY - 4, 11, 6);
          vCtx.fillRect(icx - 2, chY + 2, 5, 4);
          vCtx.fillRect(icx - 4, chY + 5, 9, 3);
          vCtx.fillStyle = pal.GOLD.mid;
          vCtx.fillRect(icx - 4, chY - 3, 9, 4);
          vCtx.fillRect(icx - 1, chY + 1, 3, 5);
          vCtx.fillRect(icx - 3, chY + 6, 7, 1);
          vCtx.fillStyle = pal.K3;
          vCtx.fillRect(icx - 3, chY - 3, 7, 1);
          const drops: readonly (readonly [number, number])[] = [
            [-4, 9],
            [0, 12],
            [4, 10],
          ];
          for (const [ox, dy0] of drops) {
            K.drawSolidDiamond(
              vCtx,
              icx + ox,
              chY + dy0 + Math.round(rise * 4),
              1,
              pal,
              pal.K3,
              pal.GOLD.hi,
            );
          }
        } else if (hVar === "holy_hymn") {
          const rings: readonly (readonly [number, number])[] = [
            [0, 13],
            [-7, 9],
          ];
          for (const [ryOff, rSpan] of rings) {
            const hy = cy + ryOff;
            for (let i = 0; i < 16; i++) {
              const a = (i / 16) * Math.PI * 2;
              const px = Math.round(icx + Math.cos(a) * rSpan);
              const py = Math.round(hy + Math.sin(a) * 3);
              vCtx.fillStyle = pal.K0;
              vCtx.fillRect(px - 1, py - 1, 3, 3);
              vCtx.fillStyle = Math.sin(a) > 0 ? pal.K3 : pal.GOLD.hi;
              vCtx.fillRect(px, py, 1, 1);
            }
          }
          const stars: readonly (readonly [number, number])[] = [
            [-12, -2],
            [12, -4],
            [0, -10],
          ];
          for (const [ox, oy] of stars) {
            K.drawSolidDiamond(vCtx, icx + ox, cy + oy, 2, pal, pal.GOLD.hi, pal.GOLD.mid, pal.K3);
          }
        } else {
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx - 5, cy - 2, 11, 5);
          vCtx.fillRect(icx - 2, cy - 5, 5, 11);
          vCtx.fillStyle = hTone.dark;
          vCtx.fillRect(icx - 4, cy - 1, 9, 3);
          vCtx.fillRect(icx - 1, cy - 4, 3, 9);
          vCtx.fillStyle = hTone.mid;
          vCtx.fillRect(icx - 4, cy - 1, 8, 2);
          vCtx.fillRect(icx - 1, cy - 4, 2, 8);
          vCtx.fillStyle = hTone.hi;
          vCtx.fillRect(icx - 4, cy - 1, 8, 1);
          vCtx.fillRect(icx - 1, cy - 4, 1, 8);
          vCtx.fillStyle = pal.K3;
          vCtx.fillRect(icx - 1, cy - 1, 3, 3);
          const sides: readonly (readonly [number, number])[] = [
            [-11, 4],
            [11, -2],
          ];
          for (const [ox, dy0] of sides) {
            const sy = Math.round(cy + dy0 - rise * 6);
            K.drawSolidDiamond(vCtx, icx + ox, sy, 2, pal, hTone.hi, hTone.mid, pal.K3);
          }
        }
      }
    }
    return true;
  }

  if (traj === "status_seal") {
    if (actP >= 0) {
      const cVar = beat.recipe.weaponVariant || beat.weaponVariant || "rune_lock";
      const snapP = K.easeOutExpo(Math.min(1, actP * 2.6));
      const fade = actP > 0.78 ? 1 - (actP - 0.78) / 0.22 : 1;
      if (fade <= 0.12) return true;
      const icx = Math.round(fx.targetX);
      const icy = Math.round(fx.targetY - 21);
      if (cVar === "rune_ice_cage") {
        const off = Math.round(K.lerp(18, 9, snapP));
        const h = Math.round(22 * snapP);
        V.drawFrostSpike(vCtx, icx - off, fx.targetY, h, 3, 4, pal, pal.CYAN);
        V.drawFrostSpike(vCtx, icx + off, fx.targetY, h, 3, -4, pal, pal.CYAN);
        if (snapP > 0.55) {
          K.drawSolidDiamond(vCtx, icx, icy - 2, 4, pal, pal.CYAN.hi, pal.CYAN.mid, pal.K3);
        }
      } else if (cVar === "rune_vines") {
        const halfW = Math.round(14 * snapP);
        const rows: readonly (readonly [number, number])[] = [
          [-8, 0],
          [0, 2],
          [8, 4],
        ];
        for (const [byOff, ph] of rows) {
          const by = icy + byOff;
          for (let dx = -halfW; dx <= halfW; dx += 2) {
            const wy = by + Math.round(Math.sin(dx * 0.45 + ph) * 1.5);
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(icx + dx - 1, wy - 2, 4, 5);
            vCtx.fillStyle = pal.GREEN.dark;
            vCtx.fillRect(icx + dx, wy - 1, 2, 3);
            vCtx.fillStyle = pal.GREEN.mid;
            vCtx.fillRect(icx + dx, wy - 1, 2, 1);
            if ((dx & 3) === 0) {
              vCtx.fillStyle = pal.RED.hi;
              vCtx.fillRect(icx + dx, wy - 2, 1, 1);
            }
          }
        }
        if (actP < 0.42) K.drawPixelSpark(vCtx, icx, icy, 3, pal.GREEN.hi, pal.K0);
      } else {
        const gap = Math.round(K.lerp(13, 0, snapP));
        const drawClampBand = (by: number, halfW: number): void => {
          const lx0 = icx - halfW - gap;
          const rx0 = icx + gap;
          for (const x0 of [lx0, rx0]) {
            vCtx.fillStyle = pal.K0;
            vCtx.fillRect(x0 - 1, by - 2, halfW + 2, 6);
            vCtx.fillStyle = mTone.dark;
            vCtx.fillRect(x0, by - 1, halfW, 4);
            vCtx.fillStyle = mTone.mid;
            vCtx.fillRect(x0, by - 1, halfW, 3);
            vCtx.fillStyle = mTone.hi;
            vCtx.fillRect(x0, by - 1, halfW, 1);
            vCtx.fillStyle = pal.K3;
            vCtx.fillRect(x0 + 2, by, 1, 1);
            vCtx.fillRect(x0 + halfW - 3, by, 1, 1);
          }
        };
        drawClampBand(icy - 7, 13);
        drawClampBand(icy + 6, 13);
        if (snapP > 0.48) {
          const lp = K.easeOutExpo((snapP - 0.48) / 0.52);
          const ly = Math.round(icy - (1 - lp) * 6);
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx - 4, ly - 8, 9, 4);
          vCtx.fillStyle = pal.K2;
          vCtx.fillRect(icx - 3, ly - 7, 7, 3);
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx - 1, ly - 6, 3, 2);
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx - 6, ly - 4, 13, 9);
          vCtx.fillRect(icx - 5, ly - 5, 11, 11);
          vCtx.fillStyle = mTone.dark;
          vCtx.fillRect(icx - 5, ly - 3, 11, 7);
          vCtx.fillRect(icx - 4, ly - 4, 9, 9);
          vCtx.fillStyle = mTone.mid;
          vCtx.fillRect(icx - 4, ly - 3, 9, 6);
          vCtx.fillStyle = mTone.hi;
          vCtx.fillRect(icx - 4, ly - 4, 9, 2);
          vCtx.fillStyle = pal.K3;
          vCtx.fillRect(icx - 3, ly - 4, 5, 1);
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx - 1, ly - 1, 3, 2);
          vCtx.fillRect(icx, ly + 1, 1, 2);
          if (actP < 0.42) K.drawPixelSpark(vCtx, icx, ly, 4, pal.K3, pal.K0);
        }
      }
    }
    return true;
  }

  if (traj === "arc_lob") {
    if (preP > 0 && preP < 1) {
      V.drawArcLobProjectile(
        vCtx,
        fx.fromX,
        fx.fromY,
        fx.targetX,
        fx.targetY,
        baseDir,
        preP,
        pal,
        mTone,
        beat.recipe.weaponVariant || beat.weaponVariant || "",
      );
    }
    if (actP >= 0) {
      if (mat === "thermal_smoke") {
        V.drawSmokeBlast(
          vCtx,
          fx.targetX,
          fx.targetY,
          Math.round(10 * sc),
          actP,
          beat.beatSeed,
          pal,
        );
      } else if (mat === "thermal_flame") {
        V.drawFlamePillar(
          vCtx,
          fx.targetX,
          fx.targetY,
          Math.round(32 * sc),
          Math.round(9 * sc),
          actP,
          beat.beatSeed,
          pal,
          mTone,
          pal.GOLD,
        );
      } else if (mat === "caustic_mist") {
        V.drawCqToxicSplash(
          vCtx,
          fx.targetX,
          fx.targetY,
          actP,
          sc * 1.05,
          beat.beatSeed ^ 0x8a1,
          pal,
        );
      } else {
        K.drawShockRing(vCtx, fx.targetX, fx.targetY - 2, Math.round(22 * sc), 6, actP, pal, mTone);
      }
    }
    return true;
  }

  return false;
}
