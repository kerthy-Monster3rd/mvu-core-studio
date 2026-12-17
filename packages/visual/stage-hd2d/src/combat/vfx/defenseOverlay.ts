/**
 * CombatRendererModule — Defense overlay VFX (deflect, resist, absorb, break, true damage).
 */
import type { Hd2dPalette } from "@mvu/pixel-core";
import type { CombatFxCoord, CombatNormalizedBeat } from "../types.js";
import {
  type CombatVfxPipelineDeps,
  evalBallisticDebris,
  resolveMaterialTone,
} from "./primitives.js";

export function drawDefenseOverlayVfx(
  deps: CombatVfxPipelineDeps,
  vCtx: CanvasRenderingContext2D,
  beat: CombatNormalizedBeat,
  beatT: number,
  hitCut: number,
  fx: CombatFxCoord,
  pal: Hd2dPalette,
): void {
  const { kernel: K, vfxExt: V } = deps;
  if (beatT < hitCut - 0.02 || beatT > hitCut + 0.5) return;
  const p = K.clamp((beatT - hitCut) / 0.44, 0, 1);
  const defFaceDir = beat.targetSide === "foe" ? -1 : 1;
  const edgeX = fx.targetX + defFaceDir * 15;
  const midY = fx.targetY - 22;
  if (beat.outcome === "miss" && beat.missKind === "deflect") {
    const arcP = K.clamp(p / 0.78, 0, 1);
    if (arcP < 1) {
      V.drawWrapShield(
        vCtx,
        "bulwark",
        fx.targetX,
        fx.targetY,
        defFaceDir,
        0.35 + arcP * 0.65,
        arcP,
        pal,
        pal.GOLD,
        {
          fade: arcP > 0.72 ? 1 - (arcP - 0.72) / 0.28 : 1,
        },
      );
      const clashX = edgeX + defFaceDir * 5;
      const clashY = midY - 1;
      if (arcP < 0.4) {
        K.drawPixelSpark(
          vCtx,
          clashX,
          clashY,
          Math.round(5 * (1 - arcP / 0.4) + 2),
          pal.K3,
          pal.K0,
        );
      }
      const sparks: readonly (readonly [number, number])[] = [
        [-0.95, 14],
        [0.85, 12],
        [-0.35, 16],
        [0.32, 13],
        [-0.65, 10],
      ];
      for (let i = 0; i < sparks.length; i++) {
        const spark = sparks[i];
        if (!spark) continue;
        const [ang, len] = spark;
        const dist = Math.round(len * K.easeOutCubic(arcP));
        const px = clashX + Math.round(Math.cos(ang) * dist * defFaceDir);
        const py = clashY + Math.round(Math.sin(ang) * dist + arcP * arcP * 7);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(px - 1, py - 1, 4, 4);
        vCtx.fillStyle = i % 2 === 0 ? pal.K3 : pal.GOLD.hi;
        vCtx.fillRect(px, py, 2, 2);
      }
    }
    return;
  }
  if (beat.outcome === "miss" && beat.missKind === "resist") {
    K.drawShockRing(vCtx, fx.targetX, fx.targetY - 2, 18, 5, p, pal, pal.CYAN);
    if (p < 0.55) {
      K.drawPixelSpark(
        vCtx,
        fx.targetX,
        midY,
        Math.max(2, Math.round(5 * (1 - p / 0.55))),
        pal.CYAN.hi,
        pal.K0,
      );
    }
    return;
  }
  if (beat.fullAbsorb) {
    V.drawWrapShield(
      vCtx,
      beat.recipe.shieldStyle,
      fx.targetX,
      fx.targetY,
      defFaceDir,
      0.36 + p * 0.64,
      p,
      pal,
      beat.defenseEvent === "vehicle_absorb" ? pal.GOLD : pal.CYAN,
      { fade: p > 0.68 ? 1 - (p - 0.68) / 0.32 : 1 },
    );
    return;
  }
  if (beat.shieldBroken || beat.vehicleBroken) {
    const brkTone = beat.vehicleBroken ? pal.GOLD : pal.CYAN;
    if (p < 0.36) {
      V.drawWrapShield(
        vCtx,
        "bulwark",
        fx.targetX,
        fx.targetY,
        defFaceDir,
        0.5,
        p * 2,
        pal,
        brkTone,
        {
          fade: 1 - p / 0.36,
          cracking: true,
        },
      );
    }
    evalBallisticDebris(
      deps,
      vCtx,
      edgeX,
      midY,
      fx.targetY,
      p * 0.68,
      9,
      beat.beatSeed ^ (beat.vehicleBroken ? 0xa709 : 0xb7ea),
      pal,
      brkTone,
      { speed: 95, biasY: -36, gravity: 145 },
    );
  }
  if (beat.trueDmg && beat.outcome !== "miss" && p < 0.86) {
    const tp = K.clamp(p / 0.86, 0, 1);
    const atkDir = -defFaceDir;
    const icx = Math.round(fx.targetX);
    const icy = Math.round(midY);
    const matTone = resolveMaterialTone(deps, beat.recipe.material, pal, pal.VIOLET);
    const coreHi = ["steel", "kinetic_shock"].includes(beat.recipe.material)
      ? pal.VIOLET.hi
      : matTone.hi;

    if (tp < 0.62) {
      const shFade = 1 - tp / 0.62;
      const sx = edgeX;
      const shLv = Math.max(3, Math.round(shFade * 9));
      for (let row = -8; row <= 8; row++) {
        const hw = row > 3 ? Math.max(1, 4 - (row - 3)) : 4;
        K.fillBayer(vCtx, sx - hw, icy + row, hw * 2 + 1, 1, shLv, pal.CYAN.dark);
        vCtx.fillStyle = pal.CYAN.hi;
        vCtx.fillRect(sx - hw, icy + row, 1, 1);
        vCtx.fillRect(sx + hw, icy + row, 1, 1);
      }
      vCtx.fillStyle = pal.CYAN.hi;
      vCtx.fillRect(sx - 4, icy - 9, 9, 1);
    }

    const drawVertPhaseRing = (
      rxCenter: number,
      ryCenter: number,
      rx: number,
      ry: number,
      ringFade: number,
      hiCol: string,
      midCol: string,
    ): void => {
      if (ringFade <= 0.12) return;
      const steps = 22;
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const px = Math.round(rxCenter + Math.cos(a) * rx);
        const py = Math.round(ryCenter + Math.sin(a) * ry);
        if (ringFade < 0.5 && (i & 1) === 1) continue;
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(px - 1, py - 1, 3, 3);
      }
      for (let i = 0; i < steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const px = Math.round(rxCenter + Math.cos(a) * rx);
        const py = Math.round(ryCenter + Math.sin(a) * ry);
        if (ringFade < 0.5 && (i & 1) === 1) continue;
        vCtx.fillStyle = Math.cos(a) * atkDir > 0 ? hiCol : midCol;
        vCtx.fillRect(px, py, 1, 1);
      }
    };

    if (tp < 0.58) {
      const p1 = K.easeOutExpo(Math.min(1, tp / 0.3));
      drawVertPhaseRing(
        edgeX,
        icy,
        Math.round(2 + p1 * 2),
        Math.round(5 + p1 * 7),
        1 - tp / 0.58,
        pal.K3,
        pal.VIOLET.hi,
      );
    }
    if (tp >= 0.08 && tp < 0.84) {
      const p2 = K.clamp((tp - 0.08) / 0.76, 0, 1);
      const rExp = K.easeOutExpo(Math.min(1, p2 * 1.9));
      const ringX = Math.round(
        K.lerp(edgeX + atkDir * 4, icx + atkDir * 4, K.easeOutCubic(Math.min(1, p2 * 2.2))),
      );
      drawVertPhaseRing(
        ringX,
        icy,
        Math.round(3 + rExp * 4),
        Math.round(7 + rExp * 9),
        1 - p2,
        coreHi,
        pal.VIOLET.mid,
      );
    }

    if (tp < 0.76) {
      const snap = K.easeOutExpo(Math.min(1, tp * 3.4));
      const dist = Math.round(K.lerp(13, 4, snap));
      const cFade = tp > 0.52 ? 1 - (tp - 0.52) / 0.24 : 1;
      if (cFade > 0.15) {
        const corners: readonly (readonly [number, number])[] = [
          [-1, -1],
          [1, -1],
          [-1, 1],
          [1, 1],
        ];
        for (const [sx, sy] of corners) {
          const bx = icx + sx * dist;
          const by = icy + sy * dist;
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(bx - (sx > 0 ? 4 : 1), by - 1, 6, 3);
          vCtx.fillRect(bx - 1, by - (sy > 0 ? 4 : 1), 3, 6);
          vCtx.fillStyle = tp < 0.28 ? pal.K3 : coreHi;
          vCtx.fillRect(bx - (sx > 0 ? 3 : 0), by, 4, 1);
          vCtx.fillRect(bx, by - (sy > 0 ? 3 : 0), 1, 4);
        }
        if (tp < 0.4) {
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx - 3, icy - 3, 7, 7);
          vCtx.fillStyle = pal.VIOLET.mid;
          vCtx.fillRect(icx - 2, icy - 2, 5, 5);
          K.drawPixelSpark(vCtx, icx, icy, 4, pal.K3, pal.K0);
        }
      }
    }
  }
}
