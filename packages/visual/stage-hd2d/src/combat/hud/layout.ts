/**
 * CombatRendererModule — Unit half-width calculation and stage position layout.
 */
import type { StageMetrics } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../../types.js";
import type { CombatVisualUnit, UnitPosition } from "../types.js";

export function getUnitHalfWidth(unit: CombatVisualUnit | undefined, narrow: boolean): number {
  const isColossal = !unit?.isSwarm && unit?.sizeClass === "colossal";
  const isCompact = !unit?.isSwarm && unit?.sizeClass === "compact";
  const tw = narrow
    ? isColossal
      ? 30
      : isCompact
        ? 24
        : 26
    : isColossal
      ? 36
      : isCompact
        ? 26
        : 30;
  const sideThick = narrow ? 2 : isColossal ? 4 : 3;
  const swarmExtra = unit?.isSwarm ? (narrow ? 6 : 10) : 0;
  return Math.ceil(tw * 0.5) + sideThick + swarmExtra;
}

export function computePositions(
  kernel: StageCanvasKernel,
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
  const narrow = Boolean(metrics.isCompact) || vw < 170;
  const safeBox = metrics.safeBox;
  const horizonY = Math.round(vh * 0.44);
  const frontY = Math.min(vh - (narrow ? 6 : 8), safeBox.y1);
  const backHighY = Math.max(horizonY + 6, frontY - (narrow ? 6 : 7));
  const backMidY = Math.round((frontY + backHighY) * 0.5);
  const mapSide = (list: readonly CombatVisualUnit[], isFoe: boolean): UnitPosition[] => {
    const count = list.length;
    const outerMargin = Math.max(15, ...list.map((u) => getUnitHalfWidth(u, narrow)));
    const outerEdge = isFoe
      ? Math.max(Math.round(vw * 0.58), safeBox.x1 - outerMargin)
      : Math.min(Math.round(vw * 0.42), safeBox.x0 + outerMargin);
    const innerEdge = isFoe
      ? Math.round(vw * (narrow ? 0.62 : 0.65))
      : Math.round(vw * (narrow ? 0.38 : 0.35));
    return list.map((u, i) => {
      const halfW = getUnitHalfWidth(u, narrow);
      let x: number;
      let y = frontY;
      if (count <= 1) {
        const rx = narrow ? 0.27 : 0.28;
        x = isFoe ? Math.round(vw * (1 - rx)) : Math.round(vw * rx);
      } else if (count === 2) {
        x = i === 0 ? innerEdge : outerEdge;
        y = i === 0 ? frontY : backHighY;
      } else {
        const t = i / Math.max(1, count - 1);
        x = Math.round(kernel.lerp(innerEdge, outerEdge, t));
        y = i === 0 ? frontY : i === 1 ? backHighY : backMidY;
      }
      const lo = Math.min(safeBox.x0 + halfW, Math.round(vw * 0.44));
      const hi = Math.max(safeBox.x1 - halfW, Math.round(vw * 0.56));
      return {
        x: kernel.clamp(x, isFoe ? Math.round(vw * 0.54) : lo, isFoe ? hi : Math.round(vw * 0.46)),
        y,
        halfW,
      };
    });
  };
  return { horizonY, allyPos: mapSide(allies, false), foePos: mapSide(foes, true) };
}
