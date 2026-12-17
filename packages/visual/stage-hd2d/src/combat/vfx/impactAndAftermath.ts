/**
 * CombatRendererModule — Axis 5 impact and aftermath VFX renderers.
 */
import type { Hd2dPalette, ToneRamp } from "@mvu/pixel-core";
import type { CombatFxCoord, CombatNormalizedBeat } from "../types.js";
import {
  type CombatVfxPipelineDeps,
  evalBallisticDebris,
  resolveMaterialTone,
} from "./primitives.js";

// 轴 5：爆点
export function renderSingleImpact(
  deps: CombatVfxPipelineDeps,
  vCtx: CanvasRenderingContext2D,
  kind: string,
  mat: string,
  p: number,
  beat: CombatNormalizedBeat,
  fx: CombatFxCoord,
  pal: Hd2dPalette,
  tone: ToneRamp,
  sc: number,
  isHeavy: boolean,
): void {
  const { kernel: K, vfxExt: V } = deps;
  if (kind === "none" || p <= 0 || p >= 0.92) return;
  const tgtMidY = fx.targetY - 22;
  const mTone = resolveMaterialTone(deps, mat, pal, tone);
  if (kind === "flame_spire") {
    if (mat === "thermal_flame") {
      V.drawFlamePillar(
        vCtx,
        fx.targetX,
        fx.targetY,
        Math.round(28 * sc),
        Math.round(7 * sc),
        p,
        beat.beatSeed ^ 0x411,
        pal,
        mTone,
        pal.GOLD,
      );
    } else {
      V.drawSmokeBlast(
        vCtx,
        fx.targetX,
        fx.targetY,
        Math.round(8 * sc),
        p,
        beat.beatSeed ^ 0x411,
        pal,
      );
    }
  } else if (kind === "shock_ring") {
    K.drawShockRing(
      vCtx,
      fx.targetX,
      fx.targetY - 2,
      Math.round((22 + beat.intensityTier * 5) * sc),
      Math.round(6 * sc),
      p,
      pal,
      mTone,
    );
  } else if (kind === "cross_star") {
    if (p < 0.74) {
      const hp = K.clamp(p / 0.74, 0, 1);
      const icx = Math.round(fx.targetX);
      const icy = Math.round(tgtMidY);
      if (hp < 0.42) {
        const dp = K.easeOutExpo(hp / 0.42);
        const dr = Math.max(3, Math.round((isHeavy ? 8 : 6) * sc * (1 - hp * 0.55)));
        for (let dy = -dr; dy <= dr; dy++) {
          const sp = Math.max(0, dr - Math.abs(dy));
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx - sp - 1, icy + dy, sp * 2 + 3, 1);
          vCtx.fillStyle = Math.abs(dy) < dr * 0.45 ? pal.K3 : mTone.hi;
          vCtx.fillRect(icx - sp, icy + dy, sp * 2 + 1, 1);
        }
        if (dp > 0.3) K.drawPixelSpark(vCtx, icx, icy, dr + 2, pal.K3, pal.K0);
      }
      const r = Math.round((5 + K.easeOutCubic(hp) * (isHeavy ? 14 : 11)) * sc);
      const fade = 1 - hp;
      for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2 + (beat.beatSeed & 7) * 0.25;
        const px = Math.round(icx + Math.cos(ang) * r);
        const py = Math.round(icy + Math.sin(ang) * r * 0.85);
        const sz = fade > 0.45 && k % 2 === 0 ? 2 : 1;
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(px - 1, py - 1, sz + 2, sz + 2);
        vCtx.fillStyle = k % 2 === 0 ? pal.K3 : mTone.hi;
        vCtx.fillRect(px, py, sz, sz);
      }
    }
  } else if (kind === "prism_shatter") {
    if (p < 0.76) {
      const hp = K.clamp(p / 0.76, 0, 1);
      const icx = Math.round(fx.targetX);
      const icy = Math.round(tgtMidY);
      if (hp < 0.34) K.drawPixelSpark(vCtx, icx, icy, Math.round(6 * sc), pal.K3, pal.K0);
      const r = Math.round((5 + K.easeOutCubic(hp) * 16) * sc);
      for (let k = 0; k < 6; k++) {
        const ang = (k / 6) * Math.PI * 2 + 0.35 + hp * 0.4;
        const px = Math.round(icx + Math.cos(ang) * r);
        const py = Math.round(icy + Math.sin(ang) * r * 0.82);
        const dr = hp < 0.65 && k % 2 === 0 ? 2 : 1;
        K.drawSolidDiamond(vCtx, px, py, dr, pal, mTone.hi, mTone.mid);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(px, py - Math.min(1, dr), 1, 1);
      }
    }
  } else if (kind === "arc_web") {
    if (p < 0.78) {
      const wp = K.clamp(p / 0.78, 0, 1);
      const j = (beat.beatSeed + Math.floor(wp * 9) * 17) >>> 0;
      if (wp < 0.36) K.drawPixelSpark(vCtx, fx.targetX, tgtMidY, isHeavy ? 6 : 4, pal.K3, pal.K0);
      V.drawAngularLightning(
        vCtx,
        fx.targetX - 15,
        tgtMidY - 12,
        fx.targetX + 15,
        tgtMidY + 12,
        j,
        pal,
        mTone,
        isHeavy,
        wp,
        {
          segs: 5,
          amp: 4.5,
          branches: 2,
          noEndSpark: true,
        },
      );
      V.drawAngularLightning(
        vCtx,
        fx.targetX + 14,
        tgtMidY - 11,
        fx.targetX - 14,
        tgtMidY + 11,
        j ^ 0x3b,
        pal,
        pal.CYAN,
        false,
        wp,
        { segs: 4, amp: 4.0, branches: 1, noEndSpark: true },
      );
    }
  } else if (kind === "toxic_bloom") {
    V.drawCqToxicSplash(vCtx, fx.targetX, fx.targetY, p, sc, beat.beatSeed ^ 0x7b1, pal);
  } else if (kind === "shadow_rift") {
    if (p < 0.82) {
      const env = Math.sin(K.clamp(p / 0.82, 0, 1) * Math.PI);
      const halfH = Math.max(5, Math.round((12 + beat.intensityTier * 2.5) * sc * env));
      const maxW = Math.max(2, Math.round(halfH * 0.42));
      const icx = Math.round(fx.targetX);
      const icy = Math.round(tgtMidY);
      for (let dy = -halfH; dy <= halfH; dy++) {
        const t = 1 - Math.abs(dy) / halfH;
        const w = Math.max(0, Math.round(maxW * t * t));
        const py = icy + dy;
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(icx - w - 3, py, w * 2 + 7, 1);
        vCtx.fillStyle = pal.VIOLET.dark;
        vCtx.fillRect(icx - w - 2, py, w * 2 + 5, 1);
        vCtx.fillStyle = Math.abs(dy) < halfH * 0.45 ? pal.RED.mid : pal.VIOLET.hi;
        vCtx.fillRect(icx - w - 1, py, w * 2 + 3, 1);
        if (w >= 1) {
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(icx - w + 1, py, Math.max(1, w * 2 - 1), 1);
        }
      }
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(
        icx,
        icy - Math.max(1, Math.round(halfH * 0.38)),
        1,
        Math.max(3, Math.round(halfH * 0.76)),
      );
      const sep = Math.round(halfH + 2 + p * 4);
      for (const sy of [-sep, sep]) {
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(icx - 2, icy + sy - 1, 5, 3);
        vCtx.fillStyle = pal.VIOLET.hi;
        vCtx.fillRect(icx - 1, icy + sy, 3, 1);
      }
    }
  }
}

export function renderImpact(
  deps: CombatVfxPipelineDeps,
  vCtx: CanvasRenderingContext2D,
  kind: string,
  mat: string,
  actP: number,
  beat: CombatNormalizedBeat,
  fx: CombatFxCoord,
  pal: Hd2dPalette,
  tone: ToneRamp,
  sc: number,
  isHeavy: boolean,
): void {
  renderSingleImpact(deps, vCtx, kind, mat, actP, beat, fx, pal, tone, sc, isHeavy);
  if (beat.recipe.modifier === "double_echo" && actP > 0.16) {
    renderSingleImpact(
      deps,
      vCtx,
      kind,
      mat,
      (actP - 0.16) / 0.84,
      beat,
      { ...fx, targetX: fx.targetX + 3, targetY: fx.targetY - 2 },
      pal,
      pal.GOLD,
      sc * 0.78,
      false,
    );
  }
}

export function renderAftermath(
  deps: CombatVfxPipelineDeps,
  vCtx: CanvasRenderingContext2D,
  kind: string,
  impAge: number,
  beat: CombatNormalizedBeat,
  fx: CombatFxCoord,
  pal: Hd2dPalette,
  tone: ToneRamp,
  debrisCnt: number,
): void {
  if (impAge <= 0 || debrisCnt <= 0) return;
  const dir = fx.targetX >= fx.fromX ? 1 : -1;
  const anchorX = beat.isSelf ? fx.fromX : fx.targetX;
  const anchorY = beat.isSelf ? fx.fromY : fx.targetY;
  if (kind === "embers_smoke") {
    evalBallisticDebris(
      deps,
      vCtx,
      anchorX,
      anchorY - 20,
      anchorY,
      impAge,
      debrisCnt,
      beat.beatSeed ^ 0x303,
      pal,
      pal.GOLD,
      {
        speed: 65,
        biasY: -40,
        gravity: 110,
        withSmoke: true,
      },
    );
  } else if (kind === "sparks_chips") {
    evalBallisticDebris(
      deps,
      vCtx,
      anchorX,
      anchorY - 20,
      anchorY,
      impAge,
      debrisCnt,
      beat.beatSeed ^ 0x301,
      pal,
      tone,
      {
        speed: 75,
        biasX: dir * 12,
        gravity: 175,
      },
    );
  } else if (kind === "crystal_shards") {
    evalBallisticDebris(
      deps,
      vCtx,
      anchorX,
      anchorY - 20,
      anchorY,
      impAge,
      Math.min(26, debrisCnt),
      beat.beatSeed ^ 0x304,
      pal,
      tone,
      { speed: 54, biasY: -32, gravity: 65 },
    );
  } else if (kind === "acid_drip") {
    evalBallisticDebris(
      deps,
      vCtx,
      anchorX,
      anchorY - 16,
      anchorY,
      impAge,
      debrisCnt,
      beat.beatSeed ^ 0x306,
      pal,
      pal.GREEN,
      {
        speed: 38,
        biasY: 14,
        gravity: 160,
      },
    );
  } else {
    evalBallisticDebris(
      deps,
      vCtx,
      anchorX,
      anchorY - 6,
      anchorY,
      impAge,
      debrisCnt,
      beat.beatSeed ^ 0x308,
      pal,
      tone,
      {
        speed: 68,
        biasY: -44,
        gravity: 210,
        withSmoke: beat.intensityTier >= 2,
      },
    );
  }
}
