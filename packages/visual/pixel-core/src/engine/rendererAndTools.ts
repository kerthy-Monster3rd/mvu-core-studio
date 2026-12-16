import { clamp } from "../palettes.js";
import type {
  AffineMatrix,
  BlendMode,
  BoneRole,
  CqLayer,
  CqPaletteMap,
  CqRig,
  OutlineMode,
  PixelGrid,
  RenderBBox,
  RenderBufferResult,
  RgbaTuple,
  SpringConfig,
  WorldTransformEntry,
} from "../types.js";
import {
  buildColorLUT,
  cloneData,
  finiteNum,
  getGridDims,
  getLayerFrameGrid,
  isEmptyToken,
  normalizeSingleGrid,
  readGridCell,
  VALID_BONE_ROLE_SET,
} from "./gridAndColor.js";
import { applyOutline, rasterizeLayer } from "./rasterizer.js";
import { getOrderedLayers, resolveLayerGrid, resolveWorldTransforms } from "./rigNormalize.js";

export interface RenderBufferOptions {
  pixelScale?: number;
  padPx?: number;
  outlineMode?: OutlineMode;
  outlineRatio?: number;
  outlineColor?: RgbaTuple | string;
  seloutHueShift?: number;
  paletteOverride?: CqPaletteMap | null;
  rotQuality?: "nearest" | "smooth2x";
  snapToPixelGrid?: boolean;
  frameIndex?: number;
  progress?: number;
  timeSec?: number;
  cacheKey?: string;
  isolatedLayerId?: string;
}

export interface CqPixelRenderer {
  renderToBuffer(rig: CqRig, opts?: RenderBufferOptions): RenderBufferResult;
  clearCache(): void;
  dispose(): void;
}

function paletteFingerprint(pal: CqPaletteMap, ov?: CqPaletteMap | null): string {
  const parts: string[] = [];
  for (const [k, v] of Object.entries(pal)) {
    parts.push(`${k}:${typeof v === "string" ? v : v.hex}`);
  }
  if (ov) {
    parts.push("|");
    for (const [k, v] of Object.entries(ov)) {
      parts.push(`${k}:${typeof v === "string" ? v : v.hex}`);
    }
  }
  return parts.join(",");
}

export function computeFrameCacheKey(rig: CqRig, opts?: RenderBufferOptions): string {
  const o = opts ?? {};
  const P = Math.max(1, Math.round(finiteNum(o.pixelScale, 4)));
  const om = o.outlineMode ?? rig.outlineMode ?? "none";
  const orat = Number(finiteNum(o.outlineRatio ?? rig.outlineRatio, 0.2)).toFixed(2);
  const fKey =
    o.frameIndex !== undefined
      ? `fi:${Math.floor(o.frameIndex)}`
      : o.progress !== undefined
        ? `p:${Math.round(clamp(o.progress, 0, 1) * 16)}`
        : o.timeSec !== undefined
          ? `t:${Math.floor(o.timeSec * 12)}`
          : "s";
  const palFp = o.paletteOverride ? paletteFingerprint({}, o.paletteOverride) : "";
  let poseFp = "";
  for (const L of rig.layers) {
    if (!L || L.visible === false) continue;
    poseFp += `${L.id}:${Math.round(finiteNum(L.x, 0) * 4)},${Math.round(finiteNum(L.y, 0) * 4)},${Math.round(finiteNum(L.angle, 0) * 2)};`;
  }
  return `${rig.id || "rig"}|${P}|${om}|${orat}|${fKey}|${palFp}|${poseFp}`;
}

export function createRenderer(rendererOpts?: {
  lutCacheSize?: number;
  frameCacheSize?: number;
}): CqPixelRenderer {
  const maxLut = rendererOpts?.lutCacheSize ?? 32;
  const maxFrame = rendererOpts?.frameCacheSize ?? 24;
  const lutCache = new Map<string, Map<string, RgbaTuple>>();
  const frameCache = new Map<string, RenderBufferResult>();

  let bufPool = new Uint8ClampedArray(0);
  let alphaPool = new Uint8Array(0);
  let tmpPool = new Uint8Array(0);
  let dilPool = new Uint8Array(0);

  const getLut = (pal: CqPaletteMap, ov?: CqPaletteMap | null): Map<string, RgbaTuple> => {
    const key = paletteFingerprint(pal, ov);
    const hit = lutCache.get(key);
    if (hit) {
      lutCache.delete(key);
      lutCache.set(key, hit);
      return hit;
    }
    const lut = buildColorLUT(pal, ov);
    lutCache.set(key, lut);
    if (lutCache.size > maxLut) {
      const oldest = lutCache.keys().next().value;
      if (oldest !== undefined) lutCache.delete(oldest);
    }
    return lut;
  };

  return {
    renderToBuffer(rig, opts) {
      const o = opts ?? {};
      if (o.cacheKey) {
        const cached = frameCache.get(o.cacheKey);
        if (cached) {
          frameCache.delete(o.cacheKey);
          frameCache.set(o.cacheKey, cached);
          return { ...cached, cacheHit: true };
        }
      }

      const P = Math.max(1, Number(o.pixelScale) || 30);
      const padPx = Math.max(0, Math.round(Number(o.padPx) || 0));
      const outlineMode = o.outlineMode ?? rig.outlineMode;
      const outlineRatio = o.outlineRatio ?? rig.outlineRatio;
      const effSnap =
        o.snapToPixelGrid !== undefined ? Boolean(o.snapToPixelGrid) : outlineMode === "none";

      let cw: number;
      let ch: number;
      let targetLayers: CqLayer[];
      let transforms: Map<string, WorldTransformEntry>;

      if (o.isolatedLayerId) {
        const iso = rig.layers.find((l) => l.id === o.isolatedLayerId);
        const grid = iso ? resolveLayerGrid(iso, o) : [];
        const { gw, gh } = getGridDims(grid);
        cw = Math.max(1, (gw + 2) * P + padPx * 2);
        ch = Math.max(1, (gh + 2) * P + padPx * 2);
        targetLayers = iso ? [iso] : [];
        transforms = new Map();
        if (iso) {
          const mat: AffineMatrix = [1, 0, 0, 1, 1, 1];
          transforms.set(iso.id, {
            mat,
            inv: [1, 0, 0, 1, -1, -1],
            opacity: clamp(iso.opacity, 0, 1),
          });
        }
      } else {
        cw = Math.max(1, Math.round(rig.stageW * P) + padPx * 2);
        ch = Math.max(1, Math.round(rig.stageH * P) + padPx * 2);
        targetLayers = getOrderedLayers(rig.layers);
        transforms = resolveWorldTransforms(rig, {
          ...(o.frameIndex !== undefined ? { frameIndex: o.frameIndex } : {}),
          ...(o.progress !== undefined ? { progress: o.progress } : {}),
          ...(o.timeSec !== undefined ? { timeSec: o.timeSec } : {}),
          snapToPixelGrid: effSnap,
        });
      }

      const byteLen = cw * ch * 4;
      const pxLen = cw * ch;
      if (bufPool.length < byteLen) bufPool = new Uint8ClampedArray(byteLen);
      if (alphaPool.length < pxLen) alphaPool = new Uint8Array(pxLen);
      if (tmpPool.length < pxLen) tmpPool = new Uint8Array(pxLen);
      if (dilPool.length < pxLen) dilPool = new Uint8Array(pxLen);

      const view = bufPool.subarray(0, byteLen);
      view.fill(0);

      const bbox: RenderBBox = { minX: cw, minY: ch, maxX: -1, maxY: -1, empty: true };
      const deferred: CqLayer[] = [];

      const drawLayer = (l: CqLayer): void => {
        const entry = transforms.get(l.id);
        if (!entry) return;
        const mergedOv =
          l.paletteOverride || o.paletteOverride
            ? { ...(l.paletteOverride ?? {}), ...(o.paletteOverride ?? {}) }
            : null;
        const lut = getLut(rig.palette, mergedOv);
        rasterizeLayer(view, cw, ch, l, entry, lut, bbox, {
          pixelScale: P,
          padPx,
          rotQuality: o.rotQuality ?? "nearest",
          ...(o.frameIndex !== undefined ? { frameIndex: o.frameIndex } : {}),
          ...(o.progress !== undefined ? { progress: o.progress } : {}),
          ...(o.timeSec !== undefined ? { timeSec: o.timeSec } : {}),
        });
      };

      for (const l of targetLayers) {
        if (l.skipOutline) deferred.push(l);
        else drawLayer(l);
      }

      if (outlineMode !== "none" && !bbox.empty) {
        applyOutline(
          view,
          cw,
          ch,
          P,
          {
            mode: outlineMode,
            ratio: outlineRatio,
            ...(o.outlineColor ? { outlineColor: o.outlineColor } : {}),
            ...(o.seloutHueShift !== undefined ? { seloutHueShift: o.seloutHueShift } : {}),
            bbox,
          },
          { alpha: alphaPool, tmp: tmpPool, dil: dilPool },
        );
      }

      for (const l of deferred) drawLayer(l);

      const out: RenderBufferResult = {
        width: cw,
        height: ch,
        data: o.cacheKey ? new Uint8ClampedArray(view) : view,
        bbox,
        cacheHit: false,
      };
      if (o.cacheKey) {
        frameCache.set(o.cacheKey, out);
        if (frameCache.size > maxFrame) {
          const oldest = frameCache.keys().next().value;
          if (oldest !== undefined) frameCache.delete(oldest);
        }
      }
      return out;
    },

    clearCache() {
      lutCache.clear();
      frameCache.clear();
    },

    dispose() {
      lutCache.clear();
      frameCache.clear();
      bufPool = new Uint8ClampedArray(0);
      alphaPool = new Uint8Array(0);
      tmpPool = new Uint8Array(0);
      dilPool = new Uint8Array(0);
    },
  };
}

let defaultRenderer: CqPixelRenderer | null = null;

export function renderToBuffer(rig: CqRig, opts?: RenderBufferOptions): RenderBufferResult {
  if (!defaultRenderer) defaultRenderer = createRenderer();
  const res = defaultRenderer.renderToBuffer(rig, opts);
  return { ...res, data: new Uint8ClampedArray(res.data) };
}

export function mapToCell(
  rig: CqRig,
  layerId: string,
  canvasX: number,
  canvasY: number,
  opts?: { pixelScale?: number; padPx?: number; snapToPixelGrid?: boolean },
): { col: number; row: number; inside: boolean } | null {
  const layer = rig.layers.find((l) => l.id === layerId);
  if (!layer) return null;
  const P = Math.max(1, Number(opts?.pixelScale) || 30);
  const padPx = Math.max(0, Math.round(Number(opts?.padPx) || 0));
  const snap =
    opts?.snapToPixelGrid !== undefined
      ? Boolean(opts.snapToPixelGrid)
      : rig.outlineMode === "none";
  const entry = resolveWorldTransforms(rig, { snapToPixelGrid: snap }).get(layerId);
  if (!entry?.inv) return null;
  const { gw, gh } = getGridDims(layer.grid);
  const wx = (canvasX - padPx) / P;
  const wy = (canvasY - padPx) / P;
  const lx = entry.inv[0] * wx + entry.inv[2] * wy + entry.inv[4];
  const ly = entry.inv[1] * wx + entry.inv[3] * wy + entry.inv[5];
  let col = Math.floor(lx);
  let row = Math.floor(ly);
  if (layer.flipX) col = gw - 1 - col;
  if (layer.flipY) row = gh - 1 - row;
  return { col, row, inside: col >= 0 && col < gw && row >= 0 && row < gh };
}

export function hitTest(
  rig: CqRig,
  canvasX: number,
  canvasY: number,
  opts?: { pixelScale?: number; padPx?: number; snapToPixelGrid?: boolean },
): { layerId: string; col: number; row: number; token: string } | null {
  const ordered = getOrderedLayers(rig.layers);
  for (let i = ordered.length - 1; i >= 0; i--) {
    const l = ordered[i];
    if (!l?.visible) continue;
    const hit = mapToCell(rig, l.id, canvasX, canvasY, opts);
    if (!hit?.inside) continue;
    const tok = readGridCell(l.grid, hit.row, hit.col);
    if (!isEmptyToken(tok)) return { layerId: l.id, col: hit.col, row: hit.row, token: tok };
  }
  return null;
}

export function convertLayerGridToMatrix(layer: CqLayer): CqLayer {
  const toMat = (g: PixelGrid): string[][] =>
    g.map((row) => (typeof row === "string" ? row.split("") : [...row]));
  layer.grid = toMat(layer.grid);
  if (Array.isArray(layer.frames)) {
    layer.frames = layer.frames.map((f) => toMat(f));
  }
  return layer;
}

export function setPixel(
  layer: CqLayer,
  c: number,
  r: number,
  token: string,
  frameIndex?: number,
  opts?: { autoUpgrade?: boolean },
): boolean {
  const target = getLayerFrameGrid(layer, frameIndex);
  const { gw, gh } = getGridDims(target);
  if (r < 0 || r >= gh || c < 0 || c >= gw) return false;
  const tok = isEmptyToken(token) ? "." : token;
  if (tok.length > 1 && typeof target[0] === "string" && opts?.autoUpgrade !== false) {
    convertLayerGridToMatrix(layer);
    return setPixel(layer, c, r, tok, frameIndex, { autoUpgrade: false });
  }
  const row = target[r];
  if (typeof row === "string") {
    const padded = row.length < gw ? row.padEnd(gw, ".") : row;
    (target as string[])[r] = padded.slice(0, c) + tok.charAt(0) + padded.slice(c + 1);
  } else if (Array.isArray(row)) {
    while (row.length < gw) row.push(".");
    row[c] = tok;
  }
  if (frameIndex === 0 && Array.isArray(layer.frames) && layer.frames[0]) {
    layer.grid = layer.frames[0];
  }
  return true;
}

export function drawLine(
  layer: CqLayer,
  c0: number,
  r0: number,
  c1: number,
  r1: number,
  token: string,
  frameIndex?: number,
): void {
  let x0 = Math.round(c0);
  let y0 = Math.round(r0);
  const x1 = Math.round(c1);
  const y1 = Math.round(r1);
  const dx = Math.abs(x1 - x0);
  const dy = Math.abs(y1 - y0);
  const sx = x0 < x1 ? 1 : -1;
  const sy = y0 < y1 ? 1 : -1;
  let err = dx - dy;
  for (let steps = 0; steps < 4096; steps++) {
    setPixel(layer, x0, y0, token, frameIndex);
    if (x0 === x1 && y0 === y1) break;
    const e2 = err * 2;
    if (e2 > -dy) {
      err -= dy;
      x0 += sx;
    }
    if (e2 < dx) {
      err += dx;
      y0 += sy;
    }
  }
}

export function drawRect(
  layer: CqLayer,
  c0: number,
  r0: number,
  c1: number,
  r1: number,
  token: string,
  opts?: { filled?: boolean; frameIndex?: number },
): void {
  const x0 = Math.min(Math.round(c0), Math.round(c1));
  const x1 = Math.max(Math.round(c0), Math.round(c1));
  const y0 = Math.min(Math.round(r0), Math.round(r1));
  const y1 = Math.max(Math.round(r0), Math.round(r1));
  const filled = opts?.filled !== false;
  for (let y = y0; y <= y1; y++) {
    for (let x = x0; x <= x1; x++) {
      if (filled || x === x0 || x === x1 || y === y0 || y === y1) {
        setPixel(layer, x, y, token, opts?.frameIndex);
      }
    }
  }
}

export function drawEllipse(
  layer: CqLayer,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  token: string,
  opts?: { filled?: boolean; frameIndex?: number; autoUpgrade?: boolean },
): void {
  const frameIndex = opts?.frameIndex;
  const grid = getLayerFrameGrid(layer, frameIndex);
  const { gw, gh } = getGridDims(grid);
  if (gw === 0 || gh === 0) return;
  const filled = opts?.filled !== false;
  const maxDim = Math.max(gw, gh) * 2;
  const arx = clamp(Math.abs(finiteNum(rx, 1)), 0.5, maxDim);
  const ary = clamp(Math.abs(finiteNum(ry, 1)), 0.5, maxDim);
  const minC = Math.max(0, Math.floor(cx - arx));
  const maxC = Math.min(gw - 1, Math.ceil(cx + arx));
  const minR = Math.max(0, Math.floor(cy - ary));
  const maxR = Math.min(gh - 1, Math.ceil(cy + ary));
  if (minC > maxC || minR > maxR) return;
  const invRx2 = 1 / (arx * arx);
  const invRy2 = 1 / (ary * ary);
  const innerRx = Math.max(0, arx - 1);
  const innerRy = Math.max(0, ary - 1);
  const invIRx2 = innerRx > 0 ? 1 / (innerRx * innerRx) : 0;
  const invIRy2 = innerRy > 0 ? 1 / (innerRy * innerRy) : 0;
  for (let r = minR; r <= maxR; r++) {
    const dy = r - cy;
    for (let c = minC; c <= maxC; c++) {
      const dx = c - cx;
      const dOut = dx * dx * invRx2 + dy * dy * invRy2;
      if (dOut > 1.0 + 1e-6) continue;
      if (!filled && innerRx > 0 && innerRy > 0) {
        const dIn = dx * dx * invIRx2 + dy * dy * invIRy2;
        if (dIn < 1.0 - 1e-6) continue;
      }
      setPixel(layer, c, r, token, frameIndex, opts);
    }
  }
}

export function floodFill(
  layer: CqLayer,
  sc: number,
  sr: number,
  newToken: string,
  frameIndex?: number,
): number {
  const target = getLayerFrameGrid(layer, frameIndex);
  const { gw, gh } = getGridDims(target);
  if (sr < 0 || sr >= gh || sc < 0 || sc >= gw) return 0;
  const oldTok = readGridCell(target, sr, sc);
  const repTok = isEmptyToken(newToken) ? "." : newToken;
  if (oldTok === repTok) return 0;
  const stack: Array<[number, number]> = [[sc, sr]];
  const seen = new Uint8Array(gw * gh);
  let filled = 0;
  while (stack.length > 0) {
    const pair = stack.pop();
    if (!pair) break;
    const c = pair[0];
    const r = pair[1];
    if (c < 0 || c >= gw || r < 0 || r >= gh) continue;
    const idx = r * gw + c;
    if (seen[idx]) continue;
    if (readGridCell(target, r, c) !== oldTok) continue;
    seen[idx] = 1;
    setPixel(layer, c, r, repTok, frameIndex);
    filled++;
    stack.push([c + 1, r], [c - 1, r], [c, r + 1], [c, r - 1]);
  }
  return filled;
}

export interface TrimGridResult {
  grid: PixelGrid;
  offsetX: number;
  offsetY: number;
  width: number;
  height: number;
  empty: boolean;
}

export function trimGrid(rawGrid: PixelGrid, opts?: { pad?: number }): TrimGridResult {
  const pad = Math.max(0, Math.round(finiteNum(opts?.pad, 0)));
  const grid = normalizeSingleGrid(rawGrid);
  const { gw, gh } = getGridDims(grid);
  const isMat = Array.isArray(grid[0]);
  let minX = gw;
  let minY = gh;
  let maxX = -1;
  let maxY = -1;
  for (let r = 0; r < gh; r++) {
    for (let c = 0; c < gw; c++) {
      if (!isEmptyToken(readGridCell(grid, r, c))) {
        if (c < minX) minX = c;
        if (c > maxX) maxX = c;
        if (r < minY) minY = r;
        if (r > maxY) maxY = r;
      }
    }
  }
  if (maxX < minX || maxY < minY) {
    return {
      grid: isMat ? [["."]] : ["."],
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1,
      empty: true,
    };
  }
  const outW = maxX - minX + 1 + pad * 2;
  const outH = maxY - minY + 1 + pad * 2;
  if (isMat) {
    const out: string[][] = [];
    for (let r = 0; r < outH; r++) {
      const sr = minY + (r - pad);
      const row = new Array<string>(outW);
      for (let c = 0; c < outW; c++) {
        const sc = minX + (c - pad);
        row[c] =
          sr >= minY && sr <= maxY && sc >= minX && sc <= maxX ? readGridCell(grid, sr, sc) : ".";
      }
      out.push(row);
    }
    return {
      grid: out,
      offsetX: minX - pad,
      offsetY: minY - pad,
      width: outW,
      height: outH,
      empty: false,
    };
  }
  const out: string[] = [];
  for (let r = 0; r < outH; r++) {
    const sr = minY + (r - pad);
    let row = "";
    for (let c = 0; c < outW; c++) {
      const sc = minX + (c - pad);
      row +=
        sr >= minY && sr <= maxY && sc >= minX && sc <= maxX
          ? readGridCell(grid, sr, sc).charAt(0) || "."
          : ".";
    }
    out.push(row);
  }
  return {
    grid: out,
    offsetX: minX - pad,
    offsetY: minY - pad,
    width: outW,
    height: outH,
    empty: false,
  };
}

export interface ConnectedComponentResult {
  coords: Array<[number, number]>;
  mask: Uint8Array;
  width: number;
  height: number;
  bounds: { minX: number; minY: number; maxX: number; maxY: number };
}

export function extractConnectedComponent(
  layer: Pick<CqLayer, "grid" | "frames">,
  startC: number,
  startR: number,
  opts?: { mode?: "nonEmpty" | "sameToken"; connectivity?: 4 | 8; frameIndex?: number },
): ConnectedComponentResult {
  const grid = getLayerFrameGrid(layer, opts?.frameIndex);
  const { gw, gh } = getGridDims(grid);
  const mask = new Uint8Array(gw * gh);
  const coords: Array<[number, number]> = [];
  const bounds = { minX: gw, minY: gh, maxX: -1, maxY: -1 };
  if (startC < 0 || startC >= gw || startR < 0 || startR >= gh) {
    return { coords, mask, width: gw, height: gh, bounds };
  }
  const startTok = readGridCell(grid, startR, startC);
  if (isEmptyToken(startTok)) return { coords, mask, width: gw, height: gh, bounds };

  const mode = opts?.mode ?? "nonEmpty";
  const dirs: readonly [number, number][] =
    opts?.connectivity === 8
      ? [
          [-1, 0],
          [1, 0],
          [0, -1],
          [0, 1],
          [-1, -1],
          [1, -1],
          [-1, 1],
          [1, 1],
        ]
      : [
          [-1, 0],
          [1, 0],
          [0, -1],
          [0, 1],
        ];

  const stack: Array<[number, number]> = [[startC, startR]];
  while (stack.length > 0) {
    const pair = stack.pop();
    if (!pair) break;
    const c = pair[0];
    const r = pair[1];
    if (c < 0 || c >= gw || r < 0 || r >= gh) continue;
    const idx = r * gw + c;
    if (mask[idx]) continue;
    const tok = readGridCell(grid, r, c);
    if (isEmptyToken(tok)) continue;
    if (mode === "sameToken" && tok !== startTok) continue;
    mask[idx] = 1;
    coords.push([c, r]);
    if (c < bounds.minX) bounds.minX = c;
    if (c > bounds.maxX) bounds.maxX = c;
    if (r < bounds.minY) bounds.minY = r;
    if (r > bounds.maxY) bounds.maxY = r;
    for (const [dc, dr] of dirs) stack.push([c + dc, r + dr]);
  }
  return { coords, mask, width: gw, height: gh, bounds };
}

export function extractMaskToLayer(
  layer: CqLayer,
  maskOrCoords: Uint8Array | readonly [number, number][],
  opts?: {
    id?: string;
    name?: string;
    parentId?: string | null;
    pivotX?: number;
    pivotY?: number;
    boneRole?: BoneRole;
    spring?: boolean | SpringConfig;
    blendMode?: BlendMode;
    skipOutline?: boolean;
    eraseFromSource?: boolean;
    frameIndex?: number;
  },
): CqLayer | null {
  const srcGrid = getLayerFrameGrid(layer, opts?.frameIndex);
  const grid = normalizeSingleGrid(srcGrid);
  const { gw, gh } = getGridDims(grid);
  if (gw === 0 || gh === 0) return null;
  const isMat = Array.isArray(grid[0]);
  const sel = new Uint8Array(gw * gh);
  if (maskOrCoords instanceof Uint8Array) {
    const len = Math.min(sel.length, maskOrCoords.length);
    for (let i = 0; i < len; i++) sel[i] = maskOrCoords[i] ? 1 : 0;
  } else {
    for (const pt of maskOrCoords) {
      const c = pt[0];
      const r = pt[1];
      if (c >= 0 && c < gw && r >= 0 && r < gh) sel[r * gw + c] = 1;
    }
  }

  let minX = gw;
  let maxX = -1;
  let minY = gh;
  let maxY = -1;
  for (let r = 0; r < gh; r++) {
    for (let c = 0; c < gw; c++) {
      if (sel[r * gw + c] && readGridCell(grid, r, c) !== ".") {
        if (c < minX) minX = c;
        if (c > maxX) maxX = c;
        if (r < minY) minY = r;
        if (r > maxY) maxY = r;
      }
    }
  }
  if (maxX < minX || maxY < minY) return null;

  const outW = maxX - minX + 1;
  const outH = maxY - minY + 1;
  const eraseFromSource = opts?.eraseFromSource === true;
  if (eraseFromSource) {
    for (let r = 0; r < gh; r++) {
      for (let c = 0; c < gw; c++) {
        if (sel[r * gw + c]) setPixel(layer, c, r, ".", opts?.frameIndex);
      }
    }
  }

  let extGrid: PixelGrid;
  if (isMat) {
    const mat: string[][] = [];
    for (let r = minY; r <= maxY; r++) {
      const row = new Array<string>(outW);
      for (let c = minX; c <= maxX; c++) {
        row[c - minX] = sel[r * gw + c] ? readGridCell(grid, r, c) : ".";
      }
      mat.push(row);
    }
    extGrid = mat;
  } else {
    const rows: string[] = [];
    for (let r = minY; r <= maxY; r++) {
      let row = "";
      for (let c = minX; c <= maxX; c++) {
        row += sel[r * gw + c] ? readGridCell(grid, r, c).charAt(0) || "." : ".";
      }
      rows.push(row);
    }
    extGrid = rows;
  }

  const parentId = opts?.parentId !== undefined ? opts.parentId : layer.id || null;
  const isChildOfSource = Boolean(parentId && parentId === layer.id);
  const effX = layer.flipX ? gw - minX - outW : minX;
  const effY = layer.flipY ? gh - minY - outH : minY;

  return {
    id: opts?.id || `${layer.id || "layer"}_part`,
    name: opts?.name || "提取部件",
    parentId: parentId || null,
    x: isChildOfSource ? effX : finiteNum(layer.x, 0) + effX,
    y: isChildOfSource ? effY : finiteNum(layer.y, 0) + effY,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: clamp(finiteNum(opts?.pivotX, 0.5), 0, 1),
    pivotY: clamp(finiteNum(opts?.pivotY, 0.5), 0, 1),
    flipX: layer.flipX,
    flipY: layer.flipY,
    opacity: 1,
    visible: true,
    locked: false,
    blendMode: opts?.blendMode ?? layer.blendMode ?? "normal",
    skipOutline: opts?.skipOutline !== undefined ? Boolean(opts.skipOutline) : false,
    grid: extGrid,
    ...(opts?.boneRole && VALID_BONE_ROLE_SET.has(opts.boneRole)
      ? { boneRole: opts.boneRole }
      : {}),
    ...(opts?.spring !== undefined ? { spring: opts.spring } : {}),
  };
}

export function splitByComponents(
  layer: CqLayer,
  opts?: {
    connectivity?: 4 | 8;
    minPixels?: number;
    parentId?: string | null;
    frameIndex?: number;
  },
): CqLayer[] {
  const srcGrid = getLayerFrameGrid(layer, opts?.frameIndex);
  const grid = normalizeSingleGrid(srcGrid);
  const { gw, gh } = getGridDims(grid);
  if (gw === 0 || gh === 0) return [];
  const minPixels = Math.max(1, Math.round(finiteNum(opts?.minPixels, 1)));
  const conn: 4 | 8 = opts?.connectivity ?? 4;
  const visited = new Uint8Array(gw * gh);
  const parts: CqLayer[] = [];
  let idxCounter = 0;

  for (let r = 0; r < gh; r++) {
    for (let c = 0; c < gw; c++) {
      const idx = r * gw + c;
      if (visited[idx] || readGridCell(grid, r, c) === ".") continue;
      const comp = extractConnectedComponent({ grid }, c, r, {
        mode: "nonEmpty",
        connectivity: conn,
      });
      for (const [cx, cy] of comp.coords) visited[cy * gw + cx] = 1;
      if (comp.coords.length < minPixels) continue;
      const partId = `${layer.id || "part"}_${idxCounter++}`;
      const partName = `${layer.name || layer.id || "部件"} #${idxCounter}`;
      const extracted = extractMaskToLayer(layer, comp.coords, {
        id: partId,
        name: partName,
        parentId: opts?.parentId !== undefined ? opts.parentId : (layer.parentId ?? null),
        eraseFromSource: false,
        ...(opts?.frameIndex !== undefined ? { frameIndex: opts.frameIndex } : {}),
      });
      if (extracted) parts.push(extracted);
    }
  }
  return parts;
}

export function computeRigBounds(
  rig: CqRig,
  opts?: { frameIndex?: number; progress?: number; timeSec?: number; includeTransparent?: boolean },
): {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  width: number;
  height: number;
  empty: boolean;
} {
  const transforms = resolveWorldTransforms(rig, opts);
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const L of rig.layers) {
    if (!L || L.visible === false) continue;
    const grid = resolveLayerGrid(L, opts);
    const { gw, gh } = getGridDims(grid);
    if (gw === 0 || gh === 0) continue;
    const entry = transforms.get(L.id);
    if (!entry) continue;

    let c0 = 0;
    let c1 = gw - 1;
    let r0 = 0;
    let r1 = gh - 1;
    if (!opts?.includeTransparent) {
      c0 = gw;
      c1 = -1;
      r0 = gh;
      r1 = -1;
      for (let r = 0; r < gh; r++) {
        for (let c = 0; c < gw; c++) {
          if (!isEmptyToken(readGridCell(grid, r, c))) {
            const rc = L.flipX ? gw - 1 - c : c;
            const rr = L.flipY ? gh - 1 - r : r;
            if (rc < c0) c0 = rc;
            if (rc > c1) c1 = rc;
            if (rr < r0) r0 = rr;
            if (rr > r1) r1 = rr;
          }
        }
      }
      if (c1 < c0 || r1 < r0) continue;
    }

    const m = entry.mat;
    const corners: readonly [number, number][] = [
      [c0, r0],
      [c1 + 1, r0],
      [c0, r1 + 1],
      [c1 + 1, r1 + 1],
    ];
    for (const [cx, cy] of corners) {
      const wx = m[0] * cx + m[2] * cy + m[4];
      const wy = m[1] * cx + m[3] * cy + m[5];
      if (wx < minX) minX = wx;
      if (wx > maxX) maxX = wx;
      if (wy < minY) minY = wy;
      if (wy > maxY) maxY = wy;
    }
  }
  if (!Number.isFinite(minX) || !Number.isFinite(maxX)) {
    return { minX: 0, minY: 0, maxX: 0, maxY: 0, width: 0, height: 0, empty: true };
  }
  return { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY, empty: false };
}

export function autoFitRigStage(
  rig: CqRig,
  opts?: {
    minW?: number;
    minH?: number;
    padX?: number;
    padTop?: number;
    padBottom?: number;
    alignY?: "bottom" | "center";
    mutate?: boolean;
  },
): CqRig {
  const out = opts?.mutate ? rig : cloneData(rig);
  const bounds = computeRigBounds(out);
  if (bounds.empty) return out;
  const minW = Math.max(1, Math.round(finiteNum(opts?.minW, 32)));
  const minH = Math.max(1, Math.round(finiteNum(opts?.minH, 32)));
  const padX = Math.max(0, Math.round(finiteNum(opts?.padX, 2)));
  const padTop = Math.max(0, Math.round(finiteNum(opts?.padTop, 2)));
  const padBottom = Math.max(0, Math.round(finiteNum(opts?.padBottom, 2)));

  out.stageW = Math.max(minW, Math.ceil(bounds.width) + padX * 2);
  out.stageH = Math.max(minH, Math.ceil(bounds.height) + padTop + padBottom);

  const alignY = opts?.alignY ?? "bottom";
  const shiftX = Math.round((out.stageW - bounds.width) * 0.5 - bounds.minX);
  const shiftY =
    alignY === "center"
      ? Math.round((out.stageH - bounds.height) * 0.5 - bounds.minY)
      : Math.round(out.stageH - padBottom - bounds.maxY);

  for (const L of out.layers) {
    if (L && !L.parentId) {
      L.x = Number((finiteNum(L.x, 0) + shiftX).toFixed(3));
      L.y = Number((finiteNum(L.y, 0) + shiftY).toFixed(3));
    }
  }
  return out;
}
