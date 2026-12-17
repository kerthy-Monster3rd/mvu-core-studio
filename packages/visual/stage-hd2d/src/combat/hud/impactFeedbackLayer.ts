/**
 * CombatRendererModule — Layer 6a: Impact feedback, shatter shards, weather, swarm XN tags, and pixel popups.
 */
import type { ElemRamp, Hd2dPalette, SafeBox, ToneRamp } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../../types.js";
import type {
  CombatImpactVignetteConfig,
  CombatNormalizedBeat,
  CombatNormalizedData,
  CombatVfxExtLike,
  CombatVisualUnit,
  UnitPose,
  UnitPosition,
} from "../types.js";
import type { CombatVfxPipeline } from "../vfxPipeline.js";

export interface ImpactDrawQueueItem {
  readonly u: CombatVisualUnit;
  readonly pos: UnitPosition;
  readonly hp: number;
  readonly pose: UnitPose;
}

export interface ImpactFeedbackLayerDeps {
  readonly kernel: StageCanvasKernel;
  readonly vfxExt: CombatVfxExtLike;
  readonly resolveElemRamp: CombatVfxPipeline["resolveElemRamp"];
  readonly getUnitHalfWidth: (unit: CombatVisualUnit | undefined, narrow: boolean) => number;
}

export interface ImpactFeedbackLayerParams {
  readonly vCtx: CanvasRenderingContext2D;
  readonly vw: number;
  readonly vh: number;
  readonly tSec: number;
  readonly beatT: number;
  readonly inActive: boolean;
  readonly customHandled: boolean;
  readonly hitCut: number;
  readonly isNoHit: boolean;
  readonly isMiss: boolean;
  readonly isCrit: boolean;
  readonly moveScale: number;
  readonly isCompactStage: boolean;
  readonly safeBox: SafeBox;
  readonly data: CombatNormalizedData;
  readonly beat: CombatNormalizedBeat;
  readonly atkPos: UnitPosition;
  readonly defPos: UnitPosition;
  readonly drawQueue: readonly ImpactDrawQueueItem[];
  readonly pal: Hd2dPalette;
  readonly tone: ToneRamp;
  readonly matElemRamp: ElemRamp;
}

export function renderImpactFeedbackLayer(
  deps: ImpactFeedbackLayerDeps,
  params: ImpactFeedbackLayerParams,
): CombatImpactVignetteConfig | null {
  const { kernel: K, vfxExt: V, resolveElemRamp, getUnitHalfWidth } = deps;
  const {
    vCtx,
    vw,
    vh,
    tSec,
    beatT,
    inActive,
    customHandled,
    hitCut,
    isNoHit,
    isMiss,
    isCrit,
    moveScale,
    isCompactStage,
    safeBox,
    data,
    beat,
    atkPos,
    defPos,
    drawQueue,
    pal,
    tone,
    matElemRamp,
  } = params;

  const ctx5 = data.context;
  const ctl5 = data.control;
  const I = beat.intensity;
  const clampUnitX = (rawX: number, halfW: number): number => {
    return Math.round(K.clampToSafeBox(rawX, safeBox.y1, halfW, 0, safeBox).x);
  };

  // === Layer 6a · 八方旅人式冲击反馈 ===
  let impactVignetteCfg: CombatImpactVignetteConfig | null = null;
  if (inActive && !customHandled) {
    const isExecuteEmph = beat.killed || I.tier >= 3;
    const isBreakEmph = Boolean(beat.shieldBroken || beat.vehicleBroken);
    const isClimax = isExecuteEmph || isBreakEmph || isCrit;
    const isHeavyEmph = I.tier >= 2 || beat.isAoe || beat.trueDmg;
    const isStdEmph = I.tier >= 1;
    const enableFrameBreak = ctl5.enableFrameBreak;
    if (
      enableFrameBreak &&
      !isNoHit &&
      !beat.fullAbsorb &&
      !beat.isSelf &&
      !beat.isAssist &&
      (isClimax || isHeavyEmph || isStdEmph)
    ) {
      const emphDur = isExecuteEmph ? 0.42 : isClimax ? 0.34 : isHeavyEmph ? 0.28 : 0.2;
      if (beatT >= hitCut && beatT < hitCut + emphDur) {
        const ep = K.clamp((beatT - hitCut) / emphDur, 0, 1);
        const fadeOut = ep > 0.6 ? 1 - (ep - 0.6) / 0.4 : 1;
        const ramp = beat.vehicleBroken
          ? resolveElemRamp("holy_light", pal, pal.GOLD)
          : beat.shieldBroken
            ? resolveElemRamp("cryo_shard", pal, pal.CYAN)
            : beat.trueDmg
              ? resolveElemRamp("shadow_void", pal, pal.VIOLET)
              : matElemRamp;
        const vigMax = isExecuteEmph
          ? 0.45
          : isCrit || isBreakEmph
            ? 0.36
            : isHeavyEmph
              ? 0.24
              : 0.12;
        const letterboxAmt =
          isExecuteEmph || isBreakEmph || isCrit
            ? K.easeOutCubic(Math.min(1, ep * 3.5)) * fadeOut
            : 0;
        impactVignetteCfg = {
          vigAlpha: vigMax * fadeOut,
          letterboxAmt,
          focusVx: defPos.x,
          focusVy: defPos.y - 20,
          ramp,
        };
        if (isClimax) {
          const snapDir = defPos.x >= atkPos.x ? 1 : -1;
          const epicClamp = K.clampToSafeBox(defPos.x, defPos.y - 20, 10, 10, safeBox);
          V.drawElementalShatterShards(
            vCtx,
            vw,
            vh,
            Math.round(epicClamp.x),
            Math.round(epicClamp.y),
            snapDir,
            ep,
            beat.beatSeed,
            moveScale,
            ramp,
            isExecuteEmph,
          );
        }
      }
    }
  }

  K.drawWeather(vCtx, vw, vh, ctx5.weather, tSec, ctl5.seed, pal, ctl5.perfTier);

  // 原生像素层 HUD（集群 XN 角标 + 像素点阵数值/5x5徽记 + 像素封缄印）
  for (const item of drawQueue) {
    if (!item.u.isSwarm || item.hp <= 0) continue;
    const liveCnt = Math.max(
      1,
      Math.ceil((item.hp / Math.max(1, item.u.maxHp)) * Math.max(3, item.u.countMax)),
    );
    const isCol = item.u.swarmState === "collapsed" || item.hp / Math.max(1, item.u.maxHp) <= 0.35;
    const tag = `X${liveCnt}`;
    const tw = K.measurePixelText(tag, 1) + 4;
    const uHalfW = item.pos.halfW || getUnitHalfWidth(item.u, isCompactStage);
    const drawX = clampUnitX(item.pos.x + item.pose.dx, uHalfW);
    const bx = K.clamp(Math.round(drawX + (item.u.side === "foe" ? 6 : -14)), 2, vw - tw - 2);
    const by = Math.max(6, Math.round(item.pos.y - (isCompactStage ? 42 : 47) + item.pose.liftY));
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(bx - 1, by - 1, tw + 2, 9);
    vCtx.fillStyle = isCol ? pal.RED.mid : pal.GOLD.mid;
    vCtx.fillRect(bx, by, tw, 1);
    vCtx.fillRect(bx, by + 6, tw, 1);
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(bx, by + 1, tw, 5);
    K.drawPixelText(
      vCtx,
      tag,
      bx + tw / 2,
      by + 3.5,
      isCol ? pal.RED.hi : pal.GOLD.hi,
      isCol ? pal.RED.mid : pal.K3,
      pal.K0,
      1,
      "center",
    );
  }

  if (inActive && beatT >= hitCut && beatT <= 0.94) {
    const popT = K.clamp((beatT - hitCut) / 0.48, 0, 1);
    const lift = Math.round(
      popT < 0.24 ? K.easeOutExpo(popT / 0.24) * 10 : 10 - K.easeInQuad((popT - 0.24) / 0.76) * 3,
    );
    const px = K.clamp(Math.round(defPos.x), Math.min(22, safeBox.x0 + 12), Math.max(22, vw - 22));
    const py = K.clamp(Math.round(defPos.y - (isCompactStage ? 38 : 44) - lift), 12, vh - 14);

    if (
      beat.isMultiHit &&
      !isNoHit &&
      !beat.fullAbsorb &&
      !beat.isSelf &&
      !beat.isAssist &&
      beat.multiParts.length > 1
    ) {
      const marks = [hitCut - 0.08, hitCut + 0.08, hitCut + 0.24].map((v) =>
        K.clamp(v, 0.16, 0.78),
      );
      marks.forEach((mk, k) => {
        if (beatT < mk || beatT > mk + 0.34) return;
        const pt = K.clamp((beatT - mk) / 0.34, 0, 1);
        const mx = K.clamp(
          Math.round(defPos.x + (k - 1) * Math.round(10 * moveScale)),
          16,
          vw - 16,
        );
        const my = K.clamp(
          Math.round(defPos.y - 36 - k * 4 - Math.sin(pt * Math.PI) * 5),
          12,
          vh - 12,
        );
        const partVal = beat.multiParts[k] ?? 1;
        K.drawPixelText(
          vCtx,
          `-${partVal}`,
          mx,
          my,
          pal.K3,
          k === marks.length - 1 ? tone.hi : tone.mid,
          pal.K0,
          1,
          "center",
        );
      });
    } else if (beat.spawnedHazard && beat.dmg === 0) {
      K.drawPixelSeal(vCtx, "FIELD", px, py, popT, pal, pal.GOLD);
    } else if (beat.isControl) {
      K.drawPixelIcon5(vCtx, "cc", px - 13, py - 2, pal.K3, pal.GOLD.hi, pal.K0);
      K.drawPixelText(vCtx, "LOCK", px + 4, py, pal.K3, pal.GOLD.hi, pal.K0, 1, "center");
    } else if (beat.defenseEvent === "warp_apply") {
      K.drawPixelIcon5(vCtx, "warp", px - 13, py - 2, pal.K3, pal.VIOLET.hi, pal.K0);
      K.drawPixelText(vCtx, "WARP", px + 4, py, pal.K3, pal.VIOLET.hi, pal.K0, 1, "center");
    } else if (beat.defenseEvent === "support_shield") {
      K.drawPixelIcon5(vCtx, "shield", px - 13, py - 2, pal.K3, pal.CYAN.hi, pal.K0);
      K.drawPixelText(vCtx, `+${beat.dmg}`, px + 4, py, pal.K3, pal.CYAN.hi, pal.K0, 1, "center");
    } else if (beat.defenseEvent === "support_heal") {
      K.drawPixelIcon5(vCtx, "heal", px - 13, py - 2, pal.K3, pal.GREEN.hi, pal.K0);
      K.drawPixelText(vCtx, `+${beat.dmg}`, px + 4, py, pal.K3, pal.GREEN.hi, pal.K0, 1, "center");
    } else if (isMiss) {
      const mLbl =
        beat.missKind === "deflect" ? "GUARD" : beat.missKind === "resist" ? "RESIST" : "MISS";
      const mCol =
        beat.missKind === "deflect"
          ? pal.GOLD.hi
          : beat.missKind === "resist"
            ? pal.CYAN.hi
            : pal.K2;
      K.drawPixelText(vCtx, mLbl, px, py, pal.K3, mCol, pal.K0, 1, "center");
    } else if (beat.outcome === "fumble") {
      K.drawPixelText(vCtx, "FAIL", px, py, pal.K3, pal.RED.mid, pal.K0, 1, "center");
    } else if (beat.fullAbsorb) {
      K.drawPixelIcon5(vCtx, "shield", px - 13, py - 2, pal.K3, pal.CYAN.hi, pal.K0);
      K.drawPixelText(
        vCtx,
        `-${beat.shieldAbsorb || beat.vehicleAbsorb || 0}`,
        px + 4,
        py,
        pal.CYAN.hi,
        pal.CYAN.mid,
        pal.K0,
        1,
        "center",
      );
    } else if (beat.dmg > 0) {
      const numStr = `-${beat.dmg}`;
      const bigScale = !isCompactStage && (isCrit || I.tier >= 3) ? 2 : 1;
      const numW = K.measurePixelText(numStr, bigScale);
      const halfW = Math.ceil(numW / 2);
      const leftExt = halfW + (beat.trueDmg || isCrit ? 9 : 2);
      const rightExt = halfW + 2;
      const halfH = Math.ceil((5 * bigScale) / 2) + 2;
      const minNumX = safeBox.x0 + leftExt;
      const maxNumX = safeBox.x1 - rightExt;
      const numPx =
        minNumX <= maxNumX
          ? K.clamp(Math.round(defPos.x), minNumX, maxNumX)
          : Math.round((safeBox.x0 + safeBox.x1) * 0.5);
      const numPy = K.clamp(py, Math.max(12, safeBox.y0 + halfH), Math.max(12, safeBox.y1 - halfH));
      if (isCrit && popT < 0.45) {
        K.drawPixelSpark(
          vCtx,
          numPx,
          numPy,
          Math.round(9 * moveScale * (1 - popT)),
          pal.GOLD.hi,
          pal.K0,
        );
      }
      if (beat.trueDmg)
        K.drawPixelIcon5(
          vCtx,
          "true_d",
          numPx - halfW - 8,
          numPy - 2,
          pal.K3,
          pal.VIOLET.hi,
          pal.K0,
        );
      else if (isCrit)
        K.drawPixelIcon5(vCtx, "crit", numPx - halfW - 8, numPy - 2, pal.K3, tone.hi, pal.K0);
      K.drawPixelText(
        vCtx,
        numStr,
        numPx,
        numPy,
        pal.K3,
        beat.trueDmg ? pal.VIOLET.hi : isCrit || I.tier >= 2 ? tone.hi : tone.mid,
        pal.K0,
        bigScale,
        "center",
      );
    } else {
      K.drawPixelText(vCtx, "FX", px, py, pal.K3, tone.hi, pal.K0, 1, "center");
    }

    if (beatT >= hitCut + 0.16) {
      const sp = K.clamp((beatT - (hitCut + 0.16)) / 0.24, 0, 1);
      const sealY = Math.round(vh * 0.5);
      if (beat.killed) {
        K.drawPixelSeal(
          vCtx,
          beat.zeroHpBehavior === "downed" ? "DOWN" : "KO",
          vw * 0.5,
          sealY,
          sp,
          pal,
          tone,
        );
      } else if (beat.vehicleBroken) {
        K.drawPixelSeal(vCtx, "ARMOR", vw * 0.5, sealY, sp, pal, pal.GOLD);
      } else if (beat.shieldBroken) {
        K.drawPixelSeal(vCtx, "BREAK", vw * 0.5, sealY, sp, pal, pal.CYAN);
      } else if (beat.trueDmg) {
        K.drawPixelSeal(vCtx, isCrit ? "TRUE CRIT" : "TRUE", vw * 0.5, sealY, sp, pal, pal.VIOLET);
      } else if (isCrit) {
        K.drawPixelSeal(vCtx, "CRIT", vw * 0.5, sealY, sp, pal, tone);
      }
    }
  }

  return impactVignetteCfg;
}
