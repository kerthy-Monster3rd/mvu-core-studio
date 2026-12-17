/**
 * MVU_IMAGE_TO_RIG v2.6.0-semantic-6slot — Pure RGBA buffer quantization, pixel-grid detection,
 * semantic 6-slot & skeletal 3-layer rig splitting.
 * Zero DOM / Zero Node / Zero ST globals (browser FileReader/Image/Canvas wrappers deferred to STEP-08c).
 */
import { normalizeRig } from "./cqPixelEngine.js";
import { computeAlphaMask, cropSubGrid, detectPixelGridScale } from "./imageToRig/alphaAndGrid.js";

import { buildMvuPaletteFromColors, quantizeColors } from "./imageToRig/quantizeAndPalette.js";
import { splitSemanticCqSlots } from "./imageToRig/semanticSlots.js";
import { splitSkeletal3Layers } from "./imageToRig/skeletalFallback.js";
import {
  type BgMode,
  colorDistSq,
  KEY_POOL,
  type QuantizeAndSplitOptions,
  type QuantizeAndSplitResult,
  type RgbaBuffer,
  type RgbTriple,
  rgbToHex,
  type SplitMode,
} from "./imageToRig/types.js";
import { clamp } from "./palettes.js";
import type { CqLayer, CqPaletteEntry, OutlineMode } from "./types.js";

export {
  computeAlphaMask,
  cropSubGrid,
  detectPixelGridScale,
} from "./imageToRig/alphaAndGrid.js";
export {
  buildMvuPaletteFromColors,
  quantizeColors,
} from "./imageToRig/quantizeAndPalette.js";
export { splitSemanticCqSlots } from "./imageToRig/semanticSlots.js";
export {
  type BgMode,
  CONVERTER_VER,
  type CroppedSubGrid,
  type ImageToRigSemanticCodec,
  type ImageToRigStats,
  KEY_POOL,
  type PixelGridDetectionOptions,
  type PixelGridDetectionResult,
  type QuantizeAndSplitOptions,
  type QuantizeAndSplitResult,
  type RgbaBuffer,
  type RgbTriple,
  type SemanticAssignedColor,
  type SpatialSemanticsResult,
  type SplitMode,
} from "./imageToRig/types.js";

/**
 * Core pure entrypoint: quantize RGBA buffer and split into a normalized CQ 2.1 Rig.
 */
export function quantizeAndSplitRgba(
  rgba: RgbaBuffer,
  srcW: number,
  srcH: number,
  opts: QuantizeAndSplitOptions = {},
): QuantizeAndSplitResult {
  if (!rgba || srcW <= 0 || srcH <= 0) throw new Error("无效的图像像素数据");
  const isAutoGrid =
    opts.gridSize === "auto" || opts.gridSize === undefined || opts.gridSize === null;
  const isAutoColors =
    opts.maxColors === "auto" || opts.maxColors === undefined || opts.maxColors === null;
  const requestedGrid = isAutoGrid ? 32 : clamp(Math.round(Number(opts.gridSize) || 32), 16, 96);
  const requestedColors = isAutoColors
    ? 48
    : clamp(Math.round(Number(opts.maxColors) || 16), 4, KEY_POOL.length);
  const bgMode: BgMode = opts.bgMode || "auto";
  const bgTolerance = clamp(Math.round(opts.bgTolerance || 34), 8, 80);
  const splitMode: SplitMode = opts.splitMode || "semantic_cq";
  const outlineMode: OutlineMode = opts.outlineMode || "none";
  const name = String(opts.name || "手机转图角色").trim();
  const nowFn = opts.now ?? (() => Date.now());

  const mask = computeAlphaMask(rgba, srcW, srcH, bgMode, bgTolerance);

  let minX = srcW;
  let maxX = -1;
  let minY = srcH;
  let maxY = -1;
  for (let y = 0; y < srcH; y++) {
    const rowOff = y * srcW;
    for (let x = 0; x < srcW; x++) {
      if (mask[rowOff + x]) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) {
    throw new Error("去背后主体为空，请调低去背容差或切换为「保留底色」");
  }

  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  const detectedGrid =
    opts.pixelSnap !== false
      ? detectPixelGridScale(rgba, mask, srcW, srcH, minX, maxX, minY, maxY)
      : null;

  let gridSize: number;
  let dstW: number;
  let dstH: number;
  let offX: number;
  let offY: number;
  let samplingMode: string;
  let cellRgb: Array<RgbTriple | null>;
  let activePixels: RgbTriple[];

  if (detectedGrid && isAutoGrid) {
    samplingMode = `integer_${detectedGrid.scale}x_mode`;
    const k = detectedGrid.scale;
    const originX = minX - detectedGrid.phaseX;
    const originY = minY - detectedGrid.phaseY;
    dstW = detectedGrid.logicalW;
    dstH = detectedGrid.logicalH;
    gridSize = Math.max(32, Math.min(96, Math.max(dstW + 4, dstH + 3)));
    offX = Math.floor((gridSize - dstW) / 2);
    offY = Math.max(1, gridSize - dstH - 1);
    cellRgb = new Array<RgbTriple | null>(gridSize * gridSize).fill(null);
    activePixels = [];

    for (let dy = 0; dy < dstH; dy++) {
      const sy0 = originY + dy * k;
      for (let dx = 0; dx < dstW; dx++) {
        const sx0 = originX + dx * k;
        const counts = new Map<number, number>();
        let opaqueCnt = 0;
        let totalCnt = 0;
        let bestCnt = 0;
        let bestRgb: RgbTriple | null = null;
        for (let ry = 0; ry < k; ry++) {
          const sy = sy0 + ry;
          if (sy < 0 || sy >= srcH) continue;
          const rOff = sy * srcW;
          for (let rx = 0; rx < k; rx++) {
            const sx = sx0 + rx;
            if (sx < 0 || sx >= srcW) continue;
            totalCnt++;
            if (!mask[rOff + sx]) continue;
            opaqueCnt++;
            const pIdx = (rOff + sx) * 4;
            const r = rgba[pIdx] ?? 0;
            const g = rgba[pIdx + 1] ?? 0;
            const b = rgba[pIdx + 2] ?? 0;
            const cKey = (r << 16) | (g << 8) | b;
            const nextCnt = (counts.get(cKey) ?? 0) + 1;
            counts.set(cKey, nextCnt);
            if (nextCnt > bestCnt) {
              bestCnt = nextCnt;
              bestRgb = [r, g, b];
            }
          }
        }
        if (opaqueCnt > 0 && opaqueCnt >= totalCnt * 0.5 && bestRgb) {
          cellRgb[(offY + dy) * gridSize + (offX + dx)] = bestRgb;
          activePixels.push(bestRgb);
        }
      }
    }
  } else {
    samplingMode = "area_average";
    gridSize = requestedGrid;
    const pad = 2;
    const avail = gridSize - pad * 2;
    const scale = Math.min(avail / cropW, avail / cropH);
    dstW = Math.max(4, Math.round(cropW * scale));
    dstH = Math.max(4, Math.round(cropH * scale));
    offX = Math.floor((gridSize - dstW) / 2);
    offY = Math.max(1, gridSize - dstH - 1);
    cellRgb = new Array<RgbTriple | null>(gridSize * gridSize).fill(null);
    activePixels = [];
    for (let dy = 0; dy < dstH; dy++) {
      const sy0 = minY + Math.floor((dy * cropH) / dstH);
      const sy1 = Math.max(sy0 + 1, minY + Math.floor(((dy + 1) * cropH) / dstH));
      for (let dx = 0; dx < dstW; dx++) {
        const sx0 = minX + Math.floor((dx * cropW) / dstW);
        const sx1 = Math.max(sx0 + 1, minX + Math.floor(((dx + 1) * cropW) / dstW));
        let sr = 0;
        let sg = 0;
        let sb = 0;
        let cnt = 0;
        let total = 0;
        for (let sy = sy0; sy < sy1 && sy <= maxY; sy++) {
          const rOff = sy * srcW;
          for (let sx = sx0; sx < sx1 && sx <= maxX; sx++) {
            total++;
            if (mask[rOff + sx]) {
              const pIdx = (rOff + sx) * 4;
              sr += rgba[pIdx] ?? 0;
              sg += rgba[pIdx + 1] ?? 0;
              sb += rgba[pIdx + 2] ?? 0;
              cnt++;
            }
          }
        }
        if (cnt > 0 && cnt >= total * 0.35) {
          const rgb: RgbTriple = [Math.round(sr / cnt), Math.round(sg / cnt), Math.round(sb / cnt)];
          cellRgb[(offY + dy) * gridSize + (offX + dx)] = rgb;
          activePixels.push(rgb);
        }
      }
    }
  }

  if (!activePixels.length) throw new Error("下采样后未检测到有效像素");

  const exactColorMap = new Map<number, RgbTriple>();
  for (let i = 0; i < activePixels.length; i++) {
    const p = activePixels[i];
    if (!p) continue;
    const ck = (p[0] << 16) | (p[1] << 8) | p[2];
    if (!exactColorMap.has(ck)) exactColorMap.set(ck, p);
  }
  const exactPalettePreserved = Boolean(
    detectedGrid && isAutoColors && exactColorMap.size <= KEY_POOL.length,
  );
  const centers: RgbTriple[] = exactPalettePreserved
    ? Array.from(exactColorMap.values())
    : quantizeColors(activePixels, requestedColors);

  const palette: Record<string, CqPaletteEntry> = {};
  for (let i = 0; i < centers.length; i++) {
    const key = KEY_POOL[i];
    const ctr = centers[i];
    if (!key || !ctr) continue;
    const hex = rgbToHex(ctr[0], ctr[1], ctr[2]);
    palette[key] = { hex, name: `量化色 ${hex}`, group: "手机转图色阶" };
  }

  const fullRows: string[] = [];
  for (let y = 0; y < gridSize; y++) {
    let rowStr = "";
    for (let x = 0; x < gridSize; x++) {
      const rgb = cellRgb[y * gridSize + x];
      if (!rgb) {
        rowStr += ".";
        continue;
      }
      let bestC = 0;
      let minD = Infinity;
      for (let c = 0; c < centers.length; c++) {
        const ctr = centers[c];
        if (!ctr) continue;
        const d = colorDistSq(rgb[0], rgb[1], rgb[2], ctr[0], ctr[1], ctr[2]);
        if (d < minD) {
          minD = d;
          bestC = c;
        }
      }
      rowStr += KEY_POOL[bestC] ?? ".";
    }
    fullRows.push(rowStr);
  }

  const layers: Array<Partial<CqLayer>> = [];
  if (splitMode === "semantic_cq" && dstH >= 14) {
    const semLayers = splitSemanticCqSlots(fullRows, palette, gridSize, offY, dstH, opts.codec);
    if (semLayers && semLayers.length >= 2) {
      for (const sl of semLayers) layers.push(sl);
    }
  }

  if (!layers.length && (splitMode === "skeletal_3" || splitMode === "semantic_cq") && dstH >= 12) {
    const skelLayers = splitSkeletal3Layers(fullRows, gridSize, offY, dstH);
    for (const sl of skelLayers) layers.push(sl);
  }

  if (!layers.length) {
    const fullCrop = cropSubGrid(fullRows, 0, gridSize);
    layers.push({
      id: "full_sprite",
      name: "整图·像素层",
      parentId: null,
      x: fullCrop ? fullCrop.worldX : 0,
      y: fullCrop ? fullCrop.worldY : 0,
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
      grid: fullCrop ? fullCrop.grid : fullRows,
    });
  }

  const rig = normalizeRig({
    id: `img2rig_${nowFn()}`,
    name,
    stageW: gridSize,
    stageH: gridSize,
    outlineMode,
    outlineRatio: 0.2,
    palette,
    layers,
  });
  rig.mvuPalette = buildMvuPaletteFromColors(rig.palette);

  const resolvedSplitMode: SplitMode = rig.layers.some((l) => l.id === "head_base")
    ? "semantic_cq"
    : rig.layers.length >= 3
      ? "skeletal_3"
      : "single";

  return {
    rig,
    stats: {
      srcW,
      srcH,
      gridSize,
      logicalW: dstW,
      logicalH: dstH,
      detectedScale: detectedGrid ? detectedGrid.scale : 1,
      gridScore: detectedGrid ? detectedGrid.score : 0,
      samplingMode,
      exactPalettePreserved,
      colorCount: Object.keys(rig.palette).length,
      layerCount: rig.layers.length,
      splitMode: resolvedSplitMode,
    },
  };
}
