/**
 * CombatRendererModule — VFX pipeline (ballistic debris, windup, trajectories, impacts, aftermath, and defense overlays).
 *
 * Thin DI facade composing strictly acyclic submodules under `./vfx/`.
 */
import type { ElemRamp, Hd2dPalette, ToneRamp } from "@mvu/pixel-core";
import type {
  CombatFxCoord,
  CombatNormalizedBeat,
  CombatVfxOverlayItem,
  DebrisCfg,
} from "./types.js";
import { drawDefenseOverlayVfx as drawDefenseOverlayVfxImpl } from "./vfx/defenseOverlay.js";
import {
  renderAftermath as renderAftermathImpl,
  renderImpact as renderImpactImpl,
  renderSingleImpact as renderSingleImpactImpl,
} from "./vfx/impactAndAftermath.js";
import { renderMaterialOverlay } from "./vfx/materialOverlay.js";
import {
  type CombatVfxPipelineDeps,
  evalBallisticDebris as evalBallisticDebrisImpl,
  evalConvergeMotes as evalConvergeMotesImpl,
  resolveElemRamp as resolveElemRampImpl,
  resolveMaterialTone as resolveMaterialToneImpl,
  type TrajectoryContext,
} from "./vfx/primitives.js";
import { renderSupportAndArcTrajectory } from "./vfx/trajectorySupportAndArc.js";
import { renderWeaponTrajectoryPath } from "./vfx/trajectoryWeaponPaths.js";
import { renderWindup as renderWindupImpl } from "./vfx/windup.js";

export type { CombatVfxPipelineDeps };

export function createCombatVfxPipeline(deps: CombatVfxPipelineDeps) {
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
    evalBallisticDebrisImpl(deps, vCtx, ox, oy, groundY, age, count, seed, pal, tone, cfg);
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
    evalConvergeMotesImpl(deps, vCtx, cx, cy, prog, _count, _seed, pal, tone, radius);
  }

  function resolveElemRamp(mat: string, pal: Hd2dPalette, fallbackTone?: ToneRamp): ElemRamp {
    return resolveElemRampImpl(deps, mat, pal, fallbackTone);
  }

  function resolveMaterialTone(mat: string, pal: Hd2dPalette, fallbackTone?: ToneRamp): ElemRamp {
    return resolveMaterialToneImpl(deps, mat, pal, fallbackTone);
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
    renderWindupImpl(deps, vCtx, vw, kind, windP, beat, fx, pal, tone, sc);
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

    const ctx: TrajectoryContext = {
      vw,
      traj,
      mat,
      actP,
      preP,
      beat,
      fx,
      pal,
      tone,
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
    };

    if (renderSupportAndArcTrajectory(deps, vCtx, ctx)) return;
    if (actP < 0 || beat.isDotTick) return;

    renderWeaponTrajectoryPath(deps, vCtx, ctx);
    renderMaterialOverlay(deps, vCtx, ctx);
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
    renderSingleImpactImpl(deps, vCtx, kind, mat, p, beat, fx, pal, tone, sc, isHeavy);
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
    renderImpactImpl(deps, vCtx, kind, mat, actP, beat, fx, pal, tone, sc, isHeavy);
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
    renderAftermathImpl(deps, vCtx, kind, impAge, beat, fx, pal, tone, debrisCnt);
  }

  function drawDefenseOverlayVfx(
    vCtx: CanvasRenderingContext2D,
    beat: CombatNormalizedBeat,
    beatT: number,
    hitCut: number,
    fx: CombatFxCoord,
    pal: Hd2dPalette,
  ): void {
    drawDefenseOverlayVfxImpl(deps, vCtx, beat, beatT, hitCut, fx, pal);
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
