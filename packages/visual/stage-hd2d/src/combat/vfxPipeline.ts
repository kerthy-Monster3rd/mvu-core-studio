/**
 * CombatRendererModule — VFX pipeline (ballistic debris, windup, trajectories, impacts, aftermath, and defense overlays).
 */
import type { ElemRamp, Hd2dPalette, ToneRamp, WorldAdapterRegistry } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../types.js";
import type {
  CombatFxCoord,
  CombatNormalizedBeat,
  CombatVfxExtLike,
  CombatVfxOverlayItem,
  DebrisCfg,
} from "./types.js";

export interface CombatVfxPipelineDeps {
  readonly kernel: StageCanvasKernel;
  readonly vfxExt: CombatVfxExtLike;
  readonly worldAdapters: WorldAdapterRegistry;
}

export function createCombatVfxPipeline(deps: CombatVfxPipelineDeps) {
  const { kernel: K, vfxExt: V, worldAdapters: WA } = deps;

  function evalBallisticDebris(
    vCtx: CanvasRenderingContext2D,
    ox: number,
    oy: number,
    groundY: number,
    age: number,
    count: number,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    cfg: DebrisCfg = {},
  ): void {
    if (age <= 0 || count <= 0) return;
    const cap = Math.min(16, count);
    const rng = K.makeRng(seed);
    const dir = cfg.dir ?? 1;
    const speed = cfg.speed ?? 74;
    const g = cfg.gravity ?? 175;
    for (let i = 0; i < cap; i++) {
      const maxLife = 0.32 + rng() * 0.22;
      if (age > maxLife) continue;
      const prog = age / maxLife;
      const ang = cfg.cone ? (dir > 0 ? 0 : Math.PI) + (rng() - 0.5) * 1.1 : rng() * Math.PI * 2;
      const spd = (0.32 + rng() * 0.82) * speed;
      const dt = age * (1 - 0.28 * prog);
      const px = Math.round(ox + (rng() - 0.5) * 8 + (Math.cos(ang) * spd + (cfg.biasX ?? 0)) * dt);
      let pyRaw =
        oy +
        (rng() - 0.5) * 10 +
        (Math.sin(ang) * spd + (cfg.biasY ?? -22)) * dt +
        0.5 * g * age * age;
      if (pyRaw > groundY) pyRaw = groundY - (pyRaw - groundY) * 0.35;
      const py = Math.round(pyRaw);
      const w = prog < 0.62 && i % 2 === 0 ? 3 : 2;
      const h = 2;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(px - 1, py - 1, w + 2, h + 2);
      vCtx.fillStyle = i % 3 === 0 ? tone.mid : pal.K2;
      vCtx.fillRect(px, py, w, h);
      vCtx.fillStyle = i % 2 === 0 ? pal.K3 : tone.hi;
      vCtx.fillRect(px, py, Math.max(1, w - 1), 1);
    }
  }

  function evalConvergeMotes(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    prog: number,
    _count: number,
    _seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    radius = 16,
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const p = K.easeInQuad(prog);
    const r = Math.round(radius * (1 - p));
    for (let i = 0; i < 2; i++) {
      const ang = prog * Math.PI * 2.2 + i * Math.PI;
      const px = Math.round(cx + Math.cos(ang) * r);
      const py = Math.round(cy + Math.sin(ang) * r * 0.72);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(px - 2, py - 2, 5, 5);
      vCtx.fillStyle = tone.hi;
      vCtx.fillRect(px - 1, py - 1, 3, 3);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(px, py, 1, 1);
    }
  }

  function resolveElemRamp(mat: string, pal: Hd2dPalette, fallbackTone?: ToneRamp): ElemRamp {
    const ramps = pal.ELEM_RAMPS;
    const cm = WA.getCustomMaterial(mat);
    if (cm) {
      const ct = K.getTone(pal, cm.toneKey);
      return {
        core: pal.K3,
        hi: ct.hi,
        mid: ct.mid,
        dark: ct.dark,
        outline: ct.outline || pal.OUTLINE.ink || pal.K0,
      };
    }
    if (mat === "thermal_smoke" || mat === "thermal_flame") return ramps.fire;
    if (mat === "cryo_shard") return ramps.ice;
    if (mat === "voltaic_arc") return ramps.lightning;
    if (mat === "caustic_mist") return ramps.poison;
    if (mat === "holy_light") return ramps.holy;
    if (mat === "shadow_void") return ramps.void;
    if (mat === "steel" || mat === "kinetic_shock") return ramps.steel;
    const fb = fallbackTone ?? pal.GOLD;
    return {
      core: pal.K3,
      hi: fb.hi,
      mid: fb.mid,
      dark: fb.dark,
      outline: fb.outline || pal.OUTLINE.ink || pal.K0,
    };
  }

  function resolveMaterialTone(mat: string, pal: Hd2dPalette, fallbackTone?: ToneRamp): ElemRamp {
    return resolveElemRamp(mat, pal, fallbackTone);
  }

  // 轴 1：前摇
  function renderWindup(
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

  // 轴 2 × 轴 3 × 轴 6：标志武器空间轨迹 × 材质着色 × 全局姿态
  function renderTrajectoryWithMaterial(
    vCtx: CanvasRenderingContext2D,
    vw: number,
    traj: string,
    mat: string,
    actP: number,
    preP: number,
    beat: CombatNormalizedBeat,
    fx: CombatFxCoord,
    pal: Hd2dPalette,
    tone: ToneRamp,
    sc: number,
    isHeavy: boolean,
    isMiss: boolean,
    vfxOverlays: CombatVfxOverlayItem[],
  ): void {
    const baseDir = fx.targetX >= fx.fromX ? 1 : -1;
    const mod = beat.recipe.modifier || "std";
    const isLowSweep = mod === "low_sweep";
    const isHighDrop = mod === "high_drop";
    const atkMidY = fx.fromY - (isHighDrop ? 31 : isLowSweep ? 9 : 18);
    const tgtMidY = fx.targetY - (isHighDrop ? 24 : isLowSweep ? 10 : 20);
    const mTone = resolveMaterialTone(mat, pal, tone);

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
      return;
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
              K.drawSolidDiamond(
                vCtx,
                icx + ox,
                cy + oy,
                2,
                pal,
                pal.GOLD.hi,
                pal.GOLD.mid,
                pal.K3,
              );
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
      return;
    }

    if (traj === "status_seal") {
      if (actP >= 0) {
        const cVar = beat.recipe.weaponVariant || beat.weaponVariant || "rune_lock";
        const snapP = K.easeOutExpo(Math.min(1, actP * 2.6));
        const fade = actP > 0.78 ? 1 - (actP - 0.78) / 0.22 : 1;
        if (fade <= 0.12) return;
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
      return;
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
          K.drawShockRing(
            vCtx,
            fx.targetX,
            fx.targetY - 2,
            Math.round(22 * sc),
            6,
            actP,
            pal,
            mTone,
          );
        }
      }
      return;
    }

    if (actP < 0 || beat.isDotTick) return;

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
          const span = Math.max(
            0,
            Math.round(rh * Math.cos((dx / Math.max(1, rw)) * Math.PI * 0.5)),
          );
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
    } else if (
      mat === "caustic_mist" &&
      traj !== "arc_lob" &&
      beat.recipe.impact !== "toxic_bloom"
    ) {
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

  // 轴 5：爆点
  function renderSingleImpact(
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
    if (kind === "none" || p <= 0 || p >= 0.92) return;
    const tgtMidY = fx.targetY - 22;
    const mTone = resolveMaterialTone(mat, pal, tone);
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

  function renderImpact(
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
    renderSingleImpact(vCtx, kind, mat, actP, beat, fx, pal, tone, sc, isHeavy);
    if (beat.recipe.modifier === "double_echo" && actP > 0.16) {
      renderSingleImpact(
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

  function renderAftermath(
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

  function drawDefenseOverlayVfx(
    vCtx: CanvasRenderingContext2D,
    beat: CombatNormalizedBeat,
    beatT: number,
    hitCut: number,
    fx: CombatFxCoord,
    pal: Hd2dPalette,
  ): void {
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
      const matTone = resolveMaterialTone(beat.recipe.material, pal, pal.VIOLET);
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

  return {
    evalBallisticDebris,
    evalConvergeMotes,
    resolveElemRamp,
    resolveMaterialTone,
    renderWindup,
    renderTrajectoryWithMaterial,
    renderSingleImpact,
    renderImpact,
    renderAftermath,
    drawDefenseOverlayVfx,
  };
}

export type CombatVfxPipeline = ReturnType<typeof createCombatVfxPipeline>;
