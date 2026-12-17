import { splitByComponents } from "../cqPixelEngine.js";
import { clamp } from "../palettes.js";
import type { CqLayer } from "../types.js";
import { cropSubGrid } from "./alphaAndGrid.js";
import type { CroppedSubGrid } from "./types.js";

/**
 * Fallback skeletal 3-layer (legs / torso / head) + detached accessory island splitter.
 */
export function splitSkeletal3Layers(
  fullRows: readonly string[],
  gridSize: number,
  offY: number,
  dstH: number,
): Array<Partial<CqLayer>> {
  const rootLayer: CqLayer = {
    id: "root",
    name: "root",
    parentId: null,
    x: 0,
    y: 0,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: 0.5,
    pivotY: 0.5,
    flipX: false,
    flipY: false,
    opacity: 1,
    visible: true,
    locked: false,
    blendMode: "normal",
    skipOutline: false,
    grid: [...fullRows],
  };
  const rawIslands = splitByComponents(rootLayer, { connectivity: 8, minPixels: 2 });
  let mainRows: readonly string[] = fullRows;
  const detachedAcc: Array<{ x: number; y: number; grid: string[] }> = [];

  if (rawIslands.length > 1) {
    const toStringRows = (g: string[] | string[][]): string[] =>
      g.map((r) => (typeof r === "string" ? r : r.map((c) => (c && c !== "." ? c : ".")).join("")));
    const mainIsland = rawIslands[0];
    if (mainIsland) {
      const blank: string[][] = Array.from({ length: gridSize }, () =>
        new Array<string>(gridSize).fill("."),
      );
      const mRows = toStringRows(mainIsland.grid);
      for (let ly = 0; ly < mRows.length; ly++) {
        const row = mRows[ly] ?? "";
        const gy = Math.round(mainIsland.y) + ly;
        const bRow = blank[gy];
        if (!bRow) continue;
        for (let lx = 0; lx < row.length; lx++) {
          const ch = row[lx];
          const gx = Math.round(mainIsland.x) + lx;
          if (ch && ch !== "." && gx >= 0 && gx < gridSize) bRow[gx] = ch;
        }
      }
      mainRows = blank.map((r) => r.join(""));
    }
    for (let i = 1; i < rawIslands.length; i++) {
      const isl = rawIslands[i];
      if (!isl) continue;
      detachedAcc.push({
        x: Math.round(isl.x),
        y: Math.round(isl.y),
        grid: toStringRows(isl.grid),
      });
    }
  }

  let sumX = 0;
  let cntX = 0;
  const midStart = offY + Math.round(dstH * 0.4);
  const midEnd = Math.min(gridSize - 1, offY + Math.round(dstH * 0.88));
  for (let y = midStart; y <= midEnd; y++) {
    const row = mainRows[y] ?? "";
    for (let x = 0; x < gridSize; x++) {
      if (row[x] && row[x] !== ".") {
        sumX += x;
        cntX++;
      }
    }
  }
  const centerX = cntX > 0 ? Math.round(sumX / cntX) : Math.floor(gridSize / 2);

  let neckY = offY + Math.round(dstH * 0.48);
  let minCoreSpan = Infinity;
  const nStart = offY + Math.round(dstH * 0.34);
  const nEnd = offY + Math.round(dstH * 0.62);
  for (let y = nStart; y <= nEnd && y < gridSize; y++) {
    const row = mainRows[y] ?? "";
    let seed = -1;
    for (let d = 0; d <= 2; d++) {
      if (centerX + d < gridSize && row[centerX + d] !== ".") {
        seed = centerX + d;
        break;
      }
      if (centerX - d >= 0 && row[centerX - d] !== ".") {
        seed = centerX - d;
        break;
      }
    }
    if (seed < 0) continue;
    let l = seed;
    let r = seed;
    while (l > 0 && row[l - 1] !== ".") l--;
    while (r < gridSize - 1 && row[r + 1] !== ".") r++;
    const coreSpan = r - l + 1;
    if (coreSpan < minCoreSpan) {
      minCoreSpan = coreSpan;
      neckY = y;
    }
  }
  const legY = clamp(offY + Math.round(dstH * 0.78), neckY + 3, offY + dstH - 2);

  const cropWithCoreOverlap = (
    rows: readonly string[],
    yStart: number,
    yEnd: number,
    overlapY: number,
    coreHalfW: number,
  ): CroppedSubGrid | null => {
    const base = cropSubGrid(rows, yStart, yEnd);
    if (!base) return null;
    const firstRow = base.grid[0];
    if (overlapY >= 0 && overlapY < gridSize && coreHalfW > 0 && firstRow) {
      const ovRow = rows[overlapY] ?? "";
      const extra: string[] = [];
      let hasAny = false;
      for (let x = base.worldX; x < base.worldX + firstRow.length; x++) {
        const rawCh = ovRow[x] ?? ".";
        const ch = Math.abs(x - centerX) <= coreHalfW && rawCh !== "." ? rawCh : ".";
        if (ch !== ".") hasAny = true;
        extra.push(ch);
      }
      if (hasAny) base.grid.push(extra.join(""));
    }
    return base;
  };

  const neckCoreHalf = clamp(
    Math.ceil((Number.isFinite(minCoreSpan) ? minCoreSpan : 4) * 0.45),
    1,
    3,
  );
  const legsCrop = cropSubGrid(mainRows, legY, gridSize);
  const torsoCrop = cropWithCoreOverlap(mainRows, neckY, legY, legY, neckCoreHalf + 1);
  const headCrop = cropWithCoreOverlap(mainRows, 0, neckY, neckY, neckCoreHalf);

  const layers: Array<Partial<CqLayer>> = [];
  if (legsCrop && torsoCrop && headCrop) {
    layers.push({
      id: "legs",
      name: "下肢·自动拆分",
      boneRole: "leg",
      parentId: null,
      x: legsCrop.worldX,
      y: legsCrop.worldY,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0.5,
      pivotY: 0.9,
      flipX: false,
      flipY: false,
      opacity: 1,
      visible: true,
      locked: false,
      grid: legsCrop.grid,
    });
    layers.push({
      id: "torso",
      name: "躯干·自动拆分",
      boneRole: "body",
      parentId: "legs",
      x: torsoCrop.worldX - legsCrop.worldX,
      y: torsoCrop.worldY - legsCrop.worldY,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0.5,
      pivotY: 0.9,
      flipX: false,
      flipY: false,
      opacity: 1,
      visible: true,
      locked: false,
      grid: torsoCrop.grid,
    });
    layers.push({
      id: "head",
      name: "头部·自动拆分",
      boneRole: "head",
      parentId: "torso",
      x: headCrop.worldX - torsoCrop.worldX,
      y: headCrop.worldY - torsoCrop.worldY,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0.5,
      pivotY: 0.85,
      flipX: false,
      flipY: false,
      opacity: 1,
      visible: true,
      locked: false,
      grid: headCrop.grid,
    });
    detachedAcc.forEach((acc, idx) => {
      const accMidY = acc.y + acc.grid.length * 0.5;
      const attachToHead = accMidY < neckY;
      const pCrop = attachToHead ? headCrop : torsoCrop;
      layers.push({
        id: `acc_${idx + 1}`,
        name: `挂件 #${idx + 1}·自动拆离`,
        boneRole: "accessory",
        parentId: attachToHead ? "head" : "torso",
        x: acc.x - pCrop.worldX,
        y: acc.y - pCrop.worldY,
        angle: 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: 0.5,
        pivotY: 0.5,
        flipX: false,
        flipY: false,
        opacity: 1,
        visible: true,
        locked: false,
        grid: acc.grid,
      });
    });
  }
  return layers;
}
