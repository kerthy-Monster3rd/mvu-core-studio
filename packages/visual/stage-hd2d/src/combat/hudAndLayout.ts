/**
 * CombatRendererModule — Artifact cut-in, upper popout skill slot, unit layout computation, and 7-layer frame orchestrator.
 */
import type { Hd2dPalette, StageMetrics, ToneRamp, WorldAdapterRegistry } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../types.js";
import { renderCombatVfxLayer } from "./hud/combatVfxLayer.js";
import { renderHudOverlayLayer } from "./hud/hudOverlayLayer.js";
import {
  drawArtifactCutIn as drawArtifactCutInWidget,
  drawUpperPopoutSkillSlot as drawUpperPopoutSkillSlotWidget,
} from "./hud/hudWidgets.js";
import { renderImpactFeedbackLayer } from "./hud/impactFeedbackLayer.js";
import { computePositions as computeLayoutPositions, getUnitHalfWidth } from "./hud/layout.js";
import { renderStageBackdropAndAtmo } from "./hud/stageBackdropAndAtmo.js";
import { renderUnitStageLayer } from "./hud/unitStageLayer.js";
import type { CombatTokenPainter } from "./tokenPainter.js";
import type {
  BankOverlayItem,
  CombatFxState,
  CombatNormalizedBeat,
  CombatNormalizedData,
  CombatRenderFrameResult,
  CombatRenderRect,
  CombatStageHooks,
  CombatVfxExtLike,
  CombatVfxOverlayItem,
  CombatVisualUnit,
  UnitPosition,
} from "./types.js";
import type { CombatVfxPipeline } from "./vfxPipeline.js";

export interface CombatHudAndLayoutDeps {
  readonly kernel: StageCanvasKernel;
  readonly vfxExt: CombatVfxExtLike;
  readonly worldAdapters: WorldAdapterRegistry;
  readonly stageHooks: CombatStageHooks | null;
  readonly tokenPainter: CombatTokenPainter;
  readonly vfxPipeline: CombatVfxPipeline;
}

export function createCombatHudAndLayout(deps: CombatHudAndLayoutDeps) {
  const { kernel: K, vfxExt: V, worldAdapters: WA, stageHooks } = deps;
  const {
    drawCqRigAssetOnMain,
    drawCustomWeaponOverlay,
    drawCustomVfxOverlay,
    drawHeavyCarvedToken,
    drawGroundScars,
    drawFieldHazards,
  } = deps.tokenPainter;
  const {
    evalConvergeMotes,
    resolveElemRamp,
    renderWindup,
    renderTrajectoryWithMaterial,
    renderImpact,
    renderAftermath,
    drawDefenseOverlayVfx,
  } = deps.vfxPipeline;

  function drawArtifactCutIn(
    ctx: CanvasRenderingContext2D,
    beat: CombatNormalizedBeat,
    beatT: number,
    atkScreenX: number,
    atkScreenY: number,
    w: number,
    pal: Hd2dPalette,
    minTopY = 18,
    h = 112,
  ): void {
    drawArtifactCutInWidget(
      { kernel: K, drawCqRigAssetOnMain },
      ctx,
      beat,
      beatT,
      atkScreenX,
      atkScreenY,
      w,
      pal,
      minTopY,
      h,
    );
  }

  function drawUpperPopoutSkillSlot(
    ctx: CanvasRenderingContext2D,
    w: number,
    beat: CombatNormalizedBeat,
    beatIdx: number,
    totalBeats: number,
    beatT: number,
    inActive: boolean,
    pal: Hd2dPalette,
    tone: ToneRamp,
    actorShort: string,
    moveShort: string,
    pillTxt: string,
  ): void {
    drawUpperPopoutSkillSlotWidget(
      K,
      ctx,
      w,
      beat,
      beatIdx,
      totalBeats,
      beatT,
      inActive,
      pal,
      tone,
      actorShort,
      moveShort,
      pillTxt,
    );
  }

  function computePositions(
    vw: number,
    vh: number,
    allies: readonly CombatVisualUnit[],
    foes: readonly CombatVisualUnit[],
    metrics: StageMetrics,
  ): {
    readonly horizonY: number;
    readonly allyPos: UnitPosition[];
    readonly foePos: UnitPosition[];
  } {
    return computeLayoutPositions(K, vw, vh, allies, foes, metrics);
  }

  function renderFrame(
    ctx: CanvasRenderingContext2D,
    vCanvas: HTMLCanvasElement,
    rect: CombatRenderRect,
    simMs: number,
    _durMs: number,
    data: CombatNormalizedData,
    fxState?: CombatFxState | null,
  ): CombatRenderFrameResult | null {
    const pal = WA.getEffectivePalette(fxState?.pal ?? K.getPal());
    const vw = vCanvas.width;
    const vh = vCanvas.height;
    const vCtx = vCanvas.getContext("2d", { alpha: false });
    if (!vCtx) return null;
    vCtx.imageSmoothingEnabled = false;

    const metrics = fxState?.metrics ?? K.computeStageMetrics(rect.w, rect.h, vw, vh);
    const safeBox = metrics.safeBox;
    const isCompactStage = metrics.isCompact || vw < 170;
    const moveScale = metrics.scale;

    const ros5 = data.roster;
    const tl5 = data.timeline;
    const bankOverlays: BankOverlayItem[] = [];
    const vfxOverlays: CombatVfxOverlayItem[] = [];
    const tSec = simMs * 0.001;
    const totalBeats = tl5.events.length;
    if (totalBeats === 0) return null;

    const rawIdx = Math.floor(simMs / tl5.beatMs);
    const inActive = rawIdx < totalBeats;
    const beatIdx = Math.min(totalBeats - 1, Math.max(0, rawIdx));
    const beat = tl5.events[beatIdx];
    if (!beat) return null;

    const beatT = inActive ? K.clamp((simMs - rawIdx * tl5.beatMs) / tl5.beatMs, 0, 1) : 1;
    const tone = K.getTone(pal, beat.toneKey);
    const rec = beat.recipe;
    const cad = rec.cadence;
    const hitCut = cad.hitCut;
    const postImpact = !inActive || beatT >= hitCut;
    const snap = postImpact ? beat.post : beat.pre;
    const activeHazards = postImpact ? beat.hazardsAfter : beat.hazardsBefore;
    const I = beat.intensity;

    const { horizonY, allyPos, foePos } = computePositions(vw, vh, ros5.allies, ros5.foes, metrics);
    const isFumble = beat.outcome === "fumble";
    const isMiss = beat.outcome === "miss";
    const isNoHit = isMiss || isFumble;
    const isCrit = beat.outcome === "crit";
    const fallbackPos: UnitPosition = { x: Math.round(vw * 0.5), y: Math.round(vh - 8), halfW: 16 };
    const atkPos =
      (beat.side === "ally" ? allyPos[beat.atkIdx] : foePos[beat.atkIdx]) ??
      (beat.side === "ally" ? allyPos[0] : foePos[0]) ??
      fallbackPos;
    const defPosList = beat.targetSide === "foe" ? foePos : allyPos;
    const defPos = defPosList[beat.defIdx] ?? defPosList[0] ?? fallbackPos;
    const targetPositions = beat.targetIdxs.map((ti, k) => ({
      ...(defPosList[ti] ?? defPos),
      ti,
      delay: k * 0.055,
    }));

    // 镜头震屏上限（手机窄屏 1~4px，桌面宽屏 2~6px）
    let shakeX = 0;
    let shakeY = 0;
    if (
      inActive &&
      !beat.isSelf &&
      !beat.isAssist &&
      !beat.isDotTick &&
      beatT >= hitCut &&
      beatT <= hitCut + 0.24
    ) {
      const dec = 1 - (beatT - hitCut) / 0.24;
      let amp = I.shake;
      if (isNoHit) amp = isMiss && beat.missKind === "deflect" ? 1 : 0;
      else if (beat.fullAbsorb) amp = 1;
      if (beat.killed) amp = Math.max(amp, 4);
      else if (isCrit || beat.shieldBroken || beat.vehicleBroken) amp = Math.max(amp, 3);
      if (amp > 0) {
        const isNarrowView = Boolean(metrics.isNarrow || isCompactStage);
        const maxShakeX = isNarrowView
          ? beat.killed
            ? 4
            : isCrit || beat.shieldBroken
              ? 3
              : 2
          : beat.killed
            ? 6
            : isCrit || beat.shieldBroken
              ? 5
              : 4;
        const maxShakeY = isNarrowView ? 1 : 2;
        shakeX = K.clamp(
          Math.round(Math.sin(simMs * 0.46) * amp * moveScale * dec),
          -maxShakeX,
          maxShakeX,
        );
        shakeY =
          amp >= 3
            ? K.clamp(Math.round(-Math.min(2, amp * 0.5) * moveScale * dec), -maxShakeY, maxShakeY)
            : 0;
      }
    }

    const matElemRamp = resolveElemRamp(rec.material, pal, tone);

    renderStageBackdropAndAtmo(
      { kernel: K, vfxExt: V, drawGroundScars, drawFieldHazards, resolveElemRamp },
      {
        vCtx,
        vw,
        vh,
        horizonY,
        tSec,
        rawIdx,
        beatT,
        inActive,
        isNoHit,
        hitCut,
        data,
        beat,
        activeHazards,
        allyPos,
        foePos,
        atkPos,
        defPos,
        pal,
        tone,
        matElemRamp,
        fxState,
      },
    );

    const drawQueue = renderUnitStageLayer(
      {
        kernel: K,
        stageHooks,
        drawHeavyCarvedToken,
        drawFieldHazards,
        getUnitHalfWidth,
      },
      {
        vCtx,
        vw,
        vh,
        horizonY,
        tSec,
        beatT,
        inActive,
        hitCut,
        isNoHit,
        isFumble,
        isCrit,
        moveScale,
        isCompactStage,
        safeBox,
        data,
        beat,
        activeHazards,
        allyPos,
        foePos,
        fallbackPos,
        pal,
        tone,
        bankOverlays,
        fxState,
      },
    );

    const customHandled = renderCombatVfxLayer(
      {
        kernel: K,
        stageHooks,
        evalConvergeMotes,
        renderWindup,
        renderTrajectoryWithMaterial,
        renderImpact,
        renderAftermath,
        drawDefenseOverlayVfx,
      },
      {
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
      },
    );

    const impactVignetteCfg = renderImpactFeedbackLayer(
      {
        kernel: K,
        vfxExt: V,
        resolveElemRamp,
        getUnitHalfWidth,
      },
      {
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
      },
    );

    return renderHudOverlayLayer(
      {
        kernel: K,
        vfxExt: V,
        drawCqRigAssetOnMain,
        drawCustomWeaponOverlay,
        drawCustomVfxOverlay,
      },
      {
        ctx,
        vCanvas,
        rect,
        vw,
        vh,
        tSec,
        shakeX,
        shakeY,
        isCompactStage,
        beatIdx,
        totalBeats,
        inActive,
        postImpact,
        beatT,
        data,
        beat,
        snap,
        activeHazards,
        atkPos,
        pal,
        tone,
        bankOverlays,
        vfxOverlays,
        impactVignetteCfg,
        fxState,
      },
    );
  }

  return {
    drawArtifactCutIn,
    drawUpperPopoutSkillSlot,
    getUnitHalfWidth,
    computePositions,
    renderFrame,
  };
}

export type CombatHudAndLayout = ReturnType<typeof createCombatHudAndLayout>;
