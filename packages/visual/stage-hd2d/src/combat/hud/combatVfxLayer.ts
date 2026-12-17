/**
 * CombatRendererModule — Layer 5: Windup, converge motes, weapon/skill trajectories, impacts, aftermath, and defense overlays.
 */
import type { ElemRamp, Hd2dPalette, ToneRamp } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../../types.js";
import type {
  CombatFxCoord,
  CombatNormalizedBeat,
  CombatNormalizedData,
  CombatStageHooks,
  CombatVfxOverlayItem,
  UnitPosition,
} from "../types.js";
import type { CombatVfxPipeline } from "../vfxPipeline.js";

export interface CombatVfxLayerDeps {
  readonly kernel: StageCanvasKernel;
  readonly stageHooks: CombatStageHooks | null;
  readonly evalConvergeMotes: CombatVfxPipeline["evalConvergeMotes"];
  readonly renderWindup: CombatVfxPipeline["renderWindup"];
  readonly renderTrajectoryWithMaterial: CombatVfxPipeline["renderTrajectoryWithMaterial"];
  readonly renderImpact: CombatVfxPipeline["renderImpact"];
  readonly renderAftermath: CombatVfxPipeline["renderAftermath"];
  readonly drawDefenseOverlayVfx: CombatVfxPipeline["drawDefenseOverlayVfx"];
}

export interface CombatVfxLayerTargetPos extends UnitPosition {
  readonly ti?: number;
  readonly delay: number;
}

export interface CombatVfxLayerParams {
  readonly vCtx: CanvasRenderingContext2D;
  readonly vw: number;
  readonly vh: number;
  readonly tSec: number;
  readonly beatT: number;
  readonly inActive: boolean;
  readonly hitCut: number;
  readonly isNoHit: boolean;
  readonly moveScale: number;
  readonly data: CombatNormalizedData;
  readonly beat: CombatNormalizedBeat;
  readonly atkPos: UnitPosition;
  readonly defPos: UnitPosition;
  readonly targetPositions: readonly CombatVfxLayerTargetPos[];
  readonly pal: Hd2dPalette;
  readonly tone: ToneRamp;
  readonly matElemRamp: ElemRamp;
  readonly vfxOverlays: CombatVfxOverlayItem[];
}

export function renderCombatVfxLayer(
  deps: CombatVfxLayerDeps,
  params: CombatVfxLayerParams,
): boolean {
  const {
    kernel: K,
    stageHooks,
    evalConvergeMotes,
    renderWindup,
    renderTrajectoryWithMaterial,
    renderImpact,
    renderAftermath,
    drawDefenseOverlayVfx,
  } = deps;
  const {
    vCtx,
    vw,
    vh,
    tSec,
    beatT,
    inActive,
    hitCut,
    isNoHit,
    moveScale,
    data,
    beat,
    atkPos,
    defPos,
    targetPositions,
    pal,
    tone,
    matElemRamp,
    vfxOverlays,
  } = params;

  if (!inActive) return false;

  const ctx5 = data.context;
  const rec = beat.recipe;
  const cad = rec.cadence;
  const I = beat.intensity;

  const fxCoord: CombatFxCoord = {
    fromX: atkPos.x,
    fromY: atkPos.y,
    targetX: defPos.x,
    targetY: defPos.y,
  };
  const customHandled =
    stageHooks?.drawCustomFx?.(vCtx, {
      vw,
      vh,
      beat,
      beatT,
      fx: fxCoord,
      pal,
      tone,
      tSec,
      K,
    }) === true;
  if (customHandled) return true;

  const wMul =
    beat.artifact?.weaponWeight === "heavy"
      ? 1.12
      : beat.artifact?.weaponWeight === "light"
        ? 0.9
        : 1.0;
  const stageFxScale = K.clamp(0.72 + 0.28 * moveScale, 0.72, 1.0);
  const sc = (isNoHit || beat.fullAbsorb ? 0.8 : I.scale) * wMul * stageFxScale;
  const isHeavy = !isNoHit && !beat.fullAbsorb && I.tier >= 2;
  const windP = beatT < cad.windEnd ? K.clamp(beatT / Math.max(0.05, cad.windEnd), 0, 1) : -1;
  const preP = beatT < hitCut ? K.clamp((beatT - 0.08) / Math.max(0.08, hitCut - 0.08), 0, 1) : 1;

  renderWindup(vCtx, vw, rec.windup, windP, beat, fxCoord, pal, tone, sc);
  if (beat.isActiveSkill && windP > 0.05 && windP < 1) {
    evalConvergeMotes(
      vCtx,
      fxCoord.fromX,
      fxCoord.fromY - 22,
      windP,
      10,
      beat.beatSeed ^ 0x51a,
      pal,
      ctx5.worldDomain === "fantasy" ? matElemRamp : pal.GOLD,
      Math.round(14 * sc),
    );
  }

  if (beat.isMultiHit && !isNoHit && !beat.fullAbsorb && !beat.isSelf && !beat.isAssist) {
    const marks = [hitCut - 0.08, hitCut + 0.08, hitCut + 0.24].map((v) => K.clamp(v, 0.16, 0.78));
    marks.forEach((m, k) => {
      const mp = beatT >= m && beatT <= m + 0.24 ? K.clamp((beatT - m) / 0.24, 0, 1) : -1;
      if (mp >= 0) {
        const subFx: CombatFxCoord = {
          fromX: fxCoord.fromX,
          fromY: fxCoord.fromY,
          targetX: fxCoord.targetX + (k - 1) * 5,
          targetY: fxCoord.targetY + (k % 2 === 0 ? -3 : 4),
        };
        renderTrajectoryWithMaterial(
          vCtx,
          vw,
          rec.trajectory,
          rec.material,
          mp,
          1,
          beat,
          subFx,
          pal,
          matElemRamp,
          sc * (k === marks.length - 1 ? 1.04 : 0.78),
          k === marks.length - 1 && isHeavy,
          false,
          vfxOverlays,
        );
        renderImpact(
          vCtx,
          rec.impact,
          rec.material,
          mp,
          beat,
          subFx,
          pal,
          matElemRamp,
          sc * (k === marks.length - 1 ? 0.96 : 0.78),
          k === marks.length - 1 && isHeavy,
        );
      }
    });
    renderAftermath(
      vCtx,
      rec.aftermath,
      beatT >= hitCut ? (beatT - hitCut) * 1.05 : -1,
      beat,
      fxCoord,
      pal,
      matElemRamp,
      I.debris,
    );
  } else {
    const targets =
      beat.isAoe && targetPositions.length > 1
        ? targetPositions
        : [{ x: fxCoord.targetX, y: fxCoord.targetY, delay: 0 }];
    targets.forEach((tp, idx) => {
      const tShift = beatT - (tp.delay || 0);
      const actP =
        tShift >= hitCut - 0.02 && tShift <= hitCut + cad.actDur
          ? K.clamp((tShift - (hitCut - 0.02)) / cad.actDur, 0, 1)
          : -1;
      const impAge = tShift >= hitCut ? (tShift - hitCut) * 1.05 : -1;
      const subFx: CombatFxCoord = {
        fromX: fxCoord.fromX,
        fromY: fxCoord.fromY,
        targetX: tp.x,
        targetY: tp.y,
      };
      renderTrajectoryWithMaterial(
        vCtx,
        vw,
        rec.trajectory,
        rec.material,
        actP,
        preP,
        beat,
        subFx,
        pal,
        matElemRamp,
        targets.length > 1 ? sc * 0.88 : sc,
        isHeavy,
        isNoHit,
        vfxOverlays,
      );
      if (!isNoHit && !beat.fullAbsorb && !beat.isSelf && !beat.isAssist) {
        renderImpact(
          vCtx,
          rec.impact,
          rec.material,
          actP,
          beat,
          subFx,
          pal,
          matElemRamp,
          targets.length > 1 ? sc * 0.88 : sc,
          isHeavy && idx === 0,
        );
      }
      renderAftermath(
        vCtx,
        rec.aftermath,
        impAge,
        beat,
        subFx,
        pal,
        matElemRamp,
        isNoHit || beat.fullAbsorb || beat.isSelf || beat.isAssist || beat.isControl
          ? 0
          : Math.floor(I.debris / targets.length),
      );
    });
  }
  drawDefenseOverlayVfx(vCtx, beat, beatT, hitCut, fxCoord, pal);

  return false;
}
