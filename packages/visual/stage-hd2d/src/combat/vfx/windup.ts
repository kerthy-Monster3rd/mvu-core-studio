/**
 * CombatRendererModule — Axis 1 windup VFX renderer.
 */
import type { Hd2dPalette, ToneRamp } from "@mvu/pixel-core";
import type { CombatFxCoord, CombatNormalizedBeat } from "../types.js";
import type { CombatVfxPipelineDeps } from "./primitives.js";

// 轴 1：前摇
export function renderWindup(
  deps: CombatVfxPipelineDeps,
  vCtx: CanvasRenderingContext2D,
  vw: number,
  kind: string,
  windP: number,
  beat: CombatNormalizedBeat,
  fx: CombatFxCoord,
  pal: Hd2dPalette,
  tone: ToneRamp,
  sc: number,
): void {
  const { kernel: K, vfxExt: V } = deps;
  if (windP <= 0.03 || windP >= 1) return;
  const anchorX = beat.isSelf ? fx.fromX : fx.targetX;
  const anchorY = beat.isSelf ? fx.fromY : fx.targetY;
  const atkMidY = fx.fromY - 22;
  const tgtMidY = anchorY - 22;
  if (kind === "converge") {
    const r = Math.round(K.lerp(22, 5, K.easeOutCubic(windP)) * sc);
    const ang0 = windP * Math.PI * 0.85;
    for (let k = 0; k < 6; k++) {
      const a = ang0 + k * (Math.PI / 3);
      const ox = Math.round(fx.fromX + Math.cos(a) * r);
      const oy = Math.round(atkMidY + Math.sin(a) * r * 0.78);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(ox - 2, oy - 1, 5, 3);
      vCtx.fillRect(ox - 1, oy - 2, 3, 5);
      vCtx.fillStyle = k % 2 === 0 ? tone.hi : tone.mid;
      vCtx.fillRect(ox - 1, oy - 1, 3, 3);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(ox, oy, 1, 1);
    }
    K.drawSolidDiamond(
      vCtx,
      fx.fromX,
      atkMidY,
      Math.max(1, Math.round(1 + windP * 3.2)),
      pal,
      tone.hi,
      tone.mid,
      pal.K3,
    );
  } else if (kind === "sky_rift") {
    const tearW = Math.round((9 + windP * 20) * sc);
    K.fillBayer(vCtx, anchorX - tearW, 0, tearW * 2, 6, Math.round(4 + windP * 9), tone.dark);
    K.drawJaggedLine(
      vCtx,
      anchorX - tearW,
      2,
      anchorX + tearW,
      2,
      6,
      2,
      beat.beatSeed + Math.floor(windP * 16),
      tone.hi,
      1,
    );
    const br = Math.round(K.lerp(14, 6, K.easeOutCubic(windP)));
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(anchorX - br - 1, anchorY - 3, br * 2 + 3, 3);
    vCtx.fillStyle = windP > 0.65 ? pal.K3 : tone.hi;
    vCtx.fillRect(anchorX - br, anchorY - 2, 4, 1);
    vCtx.fillRect(anchorX + br - 3, anchorY - 2, 4, 1);
    vCtx.fillStyle = tone.mid;
    vCtx.fillRect(anchorX - 1, anchorY - 3, 3, 3);
  } else if (kind === "reticle_lock") {
    const r = Math.round(K.lerp(18, 8, K.easeOutCubic(windP)));
    const col = windP > 0.72 ? pal.K3 : tone.hi;
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(anchorX - r - 1, tgtMidY - r - 1, 6, 3);
    vCtx.fillRect(anchorX - r - 1, tgtMidY - r - 1, 3, 6);
    vCtx.fillRect(anchorX + r - 4, tgtMidY - r - 1, 6, 3);
    vCtx.fillRect(anchorX + r - 1, tgtMidY - r - 1, 3, 6);
    vCtx.fillRect(anchorX - r - 1, tgtMidY + r - 1, 6, 3);
    vCtx.fillRect(anchorX - r - 1, tgtMidY + r - 4, 3, 6);
    vCtx.fillRect(anchorX + r - 4, tgtMidY + r - 1, 6, 3);
    vCtx.fillRect(anchorX + r - 1, tgtMidY + r - 4, 3, 6);
    vCtx.fillStyle = col;
    vCtx.fillRect(anchorX - r, tgtMidY - r, 4, 1);
    vCtx.fillRect(anchorX - r, tgtMidY - r, 1, 4);
    vCtx.fillRect(anchorX + r - 3, tgtMidY - r, 4, 1);
    vCtx.fillRect(anchorX + r, tgtMidY - r, 1, 4);
    vCtx.fillRect(anchorX - r, tgtMidY + r, 4, 1);
    vCtx.fillRect(anchorX - r, tgtMidY + r - 3, 1, 4);
    vCtx.fillRect(anchorX + r - 3, tgtMidY + r, 4, 1);
    vCtx.fillRect(anchorX + r, tgtMidY + r - 3, 1, 4);
  } else if (kind === "stance_brace") {
    const dir = beat.side === "ally" ? 1 : -1;
    const bw = Math.round(K.lerp(16, 11, K.easeOutCubic(windP)));
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(fx.fromX - bw - 1, fx.fromY - 3, bw * 2 + 3, 4);
    vCtx.fillStyle = tone.dark;
    vCtx.fillRect(fx.fromX - bw, fx.fromY - 2, bw * 2 + 1, 2);
    vCtx.fillStyle = windP > 0.65 ? pal.K3 : tone.hi;
    vCtx.fillRect(fx.fromX - bw + 2, fx.fromY - 2, Math.max(2, bw * 2 - 3), 1);
    const gx = Math.round(fx.fromX + dir * 11);
    const gy = atkMidY - 1;
    const shrink = K.easeOutCubic(windP);
    const rx = Math.max(2, Math.round(K.lerp(9, 2, shrink)));
    const ry = Math.max(3, Math.round(K.lerp(15, 3, shrink)));
    const pts: readonly (readonly [number, number])[] = [
      [gx, gy - ry],
      [gx + rx, gy],
      [gx, gy + ry],
      [gx - rx, gy],
    ];
    for (let i = 0; i < 4; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % 4];
      if (!a || !b) continue;
      K.drawCenteredPxLine(vCtx, a[0], a[1], b[0], b[1], pal.K0, 3);
    }
    const ringCol = windP > 0.72 ? pal.K3 : tone.hi;
    for (let i = 0; i < 4; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % 4];
      if (!a || !b) continue;
      K.drawPxLine(vCtx, a[0], a[1], b[0], b[1], i < 2 ? ringCol : tone.mid, 1);
    }
    if (windP > 0.76) K.drawPixelSpark(vCtx, gx, gy, 3, pal.K3, pal.K0);
  } else if (kind === "pulse_charge") {
    const dir = beat.side === "ally" ? 1 : -1;
    const rawBx = Math.round(fx.fromX - dir * 19);
    const bx =
      rawBx < 6 || rawBx > vw - 6 ? K.clamp(Math.round(fx.fromX + dir * 17), 6, vw - 6) : rawBx;
    const botY = Math.round(fx.fromY - 7);
    const barH = 24;
    const topY = botY - barH;
    const fillH = Math.max(2, Math.round(barH * K.easeOutCubic(windP)));
    const isFull = windP > 0.78;
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(bx - 3, topY - 2, 7, barH + 4);
    vCtx.fillRect(bx - 1, topY - 3, 3, barH + 6);
    vCtx.fillStyle = pal.K1;
    vCtx.fillRect(bx - 2, topY - 1, 5, barH + 2);
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(bx - 1, topY, 3, barH);
    vCtx.fillStyle = tone.dark;
    vCtx.fillRect(bx - 1, botY - fillH, 3, fillH);
    vCtx.fillStyle = isFull ? tone.hi : tone.mid;
    vCtx.fillRect(bx - 1, botY - fillH, 2, fillH);
    vCtx.fillStyle = pal.K3;
    vCtx.fillRect(bx - 1, botY - fillH, 3, 2);
    for (const frac of [0.33, 0.66]) {
      const ty = Math.round(botY - barH * frac);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(bx - 2, ty, 5, 1);
    }
    if (isFull) K.drawPixelSpark(vCtx, bx, topY - 2, 3, pal.K3, pal.K0);
  } else if (kind === "aura_ring") {
    const icx = Math.round(fx.fromX);
    const icy = Math.round(fx.fromY - 1);
    const rx = Math.round(K.lerp(20, 16, K.easeOutCubic(windP)));
    const ry = 4;
    const steps = 28;
    for (let i = 0; i < steps; i++) {
      const ang = (i / steps) * Math.PI * 2;
      const px = Math.round(icx + Math.cos(ang) * rx);
      const py = Math.round(icy + Math.sin(ang) * ry);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(px - 1, py - 1, 3, 3);
    }
    for (let i = 0; i < steps; i++) {
      const ang = (i / steps) * Math.PI * 2;
      const px = Math.round(icx + Math.cos(ang) * rx);
      const py = Math.round(icy + Math.sin(ang) * ry);
      const isFront = Math.sin(ang) > 0;
      vCtx.fillStyle = isFront ? (windP > 0.65 ? pal.K3 : tone.hi) : tone.mid;
      vCtx.fillRect(px, py, isFront ? 2 : 1, 1);
    }
    const rot = windP * Math.PI * 0.75;
    for (let k = 0; k < 4; k++) {
      const a = rot + k * (Math.PI * 0.5);
      const dx = Math.round(icx + Math.cos(a) * rx);
      const dy = Math.round(icy + Math.sin(a) * ry);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(dx - 2, dy - 1, 5, 3);
      vCtx.fillStyle = k % 2 === 0 ? pal.K3 : tone.hi;
      vCtx.fillRect(dx - 1, dy, 3, 1);
    }
  }

  const dir = fx.targetX >= fx.fromX ? 1 : -1;
  const tr = beat.recipe.trajectory;
  const wvId = beat.recipe.weaponVariant || beat.weaponVariant || "";
  if (tr === "arrow_shot" || tr === "arrow_volley") {
    K.drawWith1pxRim(vCtx, pal.K3, (wCtx) =>
      V.drawMaterializedBow(wCtx, fx.fromX, fx.fromY - 20, dir, windP, 0, pal, tone, wvId),
    );
  } else if (tr === "crossbow_bolt") {
    K.drawWith1pxRim(vCtx, pal.K3, (wCtx) =>
      V.drawMaterializedCrossbow(wCtx, fx.fromX, fx.fromY - 19, dir, true, 0, pal, tone, wvId),
    );
  } else if (tr === "ballistic_scatter") {
    K.drawWith1pxRim(vCtx, pal.K3, (wCtx) =>
      V.drawMaterializedFirearm(wCtx, fx.fromX, fx.fromY - 18, dir, 0, pal, tone, wvId),
    );
  } else if (tr === "arcane_bolt" || tr === "multi_beam") {
    K.drawWith1pxRim(vCtx, tone.hi, (wCtx) =>
      V.drawMaterializedStaff(wCtx, fx.fromX, fx.fromY - 18, dir, windP, pal, tone, wvId),
    );
  }
}
