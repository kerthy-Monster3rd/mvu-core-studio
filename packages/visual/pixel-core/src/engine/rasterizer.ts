import { clamp } from "../palettes.js";
import type {
  BlendMode,
  CqLayer,
  CqPaletteMap,
  OutlineMode,
  PixelGrid,
  RenderBBox,
  RgbaTuple,
  WorldTransformEntry,
} from "../types.js";
import {
  finiteNum,
  getGridDims,
  getMatrixCell,
  hexToRGBA,
  hslToRgb,
  isDirectHexToken,
  isEmptyToken,
  normalizeSingleGrid,
  readGridCell,
  rgbaToHex,
  rgbToHsl,
  setMatrixCell,
  shiftHueToward,
} from "./gridAndColor.js";
import { resolveLayerGrid } from "./rigNormalize.js";

function blendPixel(
  buf: Uint8ClampedArray,
  idx: number,
  sr: number,
  sg: number,
  sb: number,
  sa: number,
  blendMode: BlendMode,
): void {
  if (sa <= 0) return;
  const a = sa / 255;
  const dr = buf[idx] ?? 0;
  const dg = buf[idx + 1] ?? 0;
  const db = buf[idx + 2] ?? 0;
  const da = (buf[idx + 3] ?? 0) / 255;

  if (blendMode === "add") {
    buf[idx] = clamp(Math.round(dr + sr * a), 0, 255);
    buf[idx + 1] = clamp(Math.round(dg + sg * a), 0, 255);
    buf[idx + 2] = clamp(Math.round(db + sb * a), 0, 255);
    buf[idx + 3] = clamp(Math.round((da + a * (1 - da)) * 255), 0, 255);
    return;
  }
  if (blendMode === "screen") {
    const tr = 255 - ((255 - dr) * (255 - sr)) / 255;
    const tg = 255 - ((255 - dg) * (255 - sg)) / 255;
    const tb = 255 - ((255 - db) * (255 - sb)) / 255;
    buf[idx] = clamp(Math.round(dr + (tr - dr) * a), 0, 255);
    buf[idx + 1] = clamp(Math.round(dg + (tg - dg) * a), 0, 255);
    buf[idx + 2] = clamp(Math.round(db + (tb - db) * a), 0, 255);
    buf[idx + 3] = clamp(Math.round((da + a * (1 - da)) * 255), 0, 255);
    return;
  }
  // Porter-Duff source-over
  if (a >= 0.999) {
    buf[idx] = sr;
    buf[idx + 1] = sg;
    buf[idx + 2] = sb;
    buf[idx + 3] = 255;
    return;
  }
  const outA = a + da * (1 - a);
  if (outA <= 1e-6) return;
  buf[idx] = Math.round((sr * a + dr * da * (1 - a)) / outA);
  buf[idx + 1] = Math.round((sg * a + dg * da * (1 - a)) / outA);
  buf[idx + 2] = Math.round((sb * a + db * da * (1 - a)) / outA);
  buf[idx + 3] = Math.round(outA * 255);
}

function lookupColor(
  tok: string,
  lut: Map<string, RgbaTuple>,
  directCache: Map<string, RgbaTuple>,
): RgbaTuple | null {
  if (isEmptyToken(tok)) return null;
  const hit = lut.get(tok);
  if (hit) return hit;
  if (isDirectHexToken(tok)) {
    const lowerHit = lut.get(tok.toLowerCase());
    if (lowerHit) return lowerHit;
    let c = directCache.get(tok);
    if (!c) {
      c = hexToRGBA(tok);
      directCache.set(tok, c);
    }
    return c;
  }
  return null;
}

export interface RasterizeLayerOptions {
  pixelScale: number;
  padPx: number;
  rotQuality?: "nearest" | "smooth2x";
  frameIndex?: number;
  progress?: number;
  timeSec?: number;
}

export function rasterizeLayer(
  buf: Uint8ClampedArray,
  cw: number,
  ch: number,
  layer: CqLayer,
  entry: WorldTransformEntry,
  lut: Map<string, RgbaTuple>,
  bbox: RenderBBox,
  opts: RasterizeLayerOptions,
): void {
  if (!layer.visible || entry.opacity <= 0.001) return;
  const grid = resolveLayerGrid(layer, opts);
  const { gw, gh } = getGridDims(grid);
  if (gw === 0 || gh === 0) return;

  const P = opts.pixelScale;
  const padPx = opts.padPx;
  const mat = entry.mat;
  const directCache = new Map<string, RgbaTuple>();
  const opMul = entry.opacity;

  const isPureTranslate =
    Math.abs(mat[0] - 1) < 1e-5 &&
    Math.abs(mat[1]) < 1e-5 &&
    Math.abs(mat[2]) < 1e-5 &&
    Math.abs(mat[3] - 1) < 1e-5;

  if (isPureTranslate) {
    const txPx = padPx + mat[4] * P;
    const tyPx = padPx + mat[5] * P;
    for (let r = 0; r < gh; r++) {
      const sr = layer.flipY ? gh - 1 - r : r;
      const y0 = Math.max(0, Math.ceil(tyPx + r * P - 0.5));
      const y1 = Math.min(ch, Math.ceil(tyPx + (r + 1) * P - 0.5));
      if (y0 >= y1) continue;
      for (let c = 0; c < gw; c++) {
        const sc = layer.flipX ? gw - 1 - c : c;
        const rgba = lookupColor(readGridCell(grid, sr, sc), lut, directCache);
        if (!rgba || rgba[3] === 0) continue;
        const x0 = Math.max(0, Math.ceil(txPx + c * P - 0.5));
        const x1 = Math.min(cw, Math.ceil(txPx + (c + 1) * P - 0.5));
        if (x0 >= x1) continue;
        const effA = Math.round(rgba[3] * opMul);
        if (effA <= 0) continue;
        if (x0 < bbox.minX) bbox.minX = x0;
        if (x1 - 1 > bbox.maxX) bbox.maxX = x1 - 1;
        if (y0 < bbox.minY) bbox.minY = y0;
        if (y1 - 1 > bbox.maxY) bbox.maxY = y1 - 1;
        bbox.empty = false;
        for (let py = y0; py < y1; py++) {
          let idx = (py * cw + x0) * 4;
          for (let px = x0; px < x1; px++) {
            blendPixel(buf, idx, rgba[0], rgba[1], rgba[2], effA, layer.blendMode);
            idx += 4;
          }
        }
      }
    }
    return;
  }

  const inv = entry.inv;
  if (!inv) return;

  // Clip AABB from 4 transformed corners
  const corners: readonly [number, number][] = [
    [0, 0],
    [gw, 0],
    [0, gh],
    [gw, gh],
  ];
  let minPx = cw;
  let maxPx = -1;
  let minPy = ch;
  let maxPy = -1;
  for (const [cx, cy] of corners) {
    const wx = mat[0] * cx + mat[2] * cy + mat[4];
    const wy = mat[1] * cx + mat[3] * cy + mat[5];
    const sx = padPx + wx * P;
    const sy = padPx + wy * P;
    if (sx < minPx) minPx = sx;
    if (sx > maxPx) maxPx = sx;
    if (sy < minPy) minPy = sy;
    if (sy > maxPy) maxPy = sy;
  }
  const x0 = clamp(Math.floor(minPx) - 1, 0, cw - 1);
  const x1 = clamp(Math.ceil(maxPx) + 1, 0, cw - 1);
  const y0 = clamp(Math.floor(minPy) - 1, 0, ch - 1);
  const y1 = clamp(Math.ceil(maxPy) + 1, 0, ch - 1);
  if (x0 > x1 || y0 > y1) return;

  const sampleAt = (px: number, py: number): string => {
    const wx = (px - padPx) / P;
    const wy = (py - padPx) / P;
    const lx = inv[0] * wx + inv[2] * wy + inv[4];
    const ly = inv[1] * wx + inv[3] * wy + inv[5];
    if (lx < 0 || lx >= gw || ly < 0 || ly >= gh) return ".";
    const c = layer.flipX ? gw - 1 - Math.floor(lx) : Math.floor(lx);
    const r = layer.flipY ? gh - 1 - Math.floor(ly) : Math.floor(ly);
    return readGridCell(grid, r, c);
  };

  const smooth2x = opts.rotQuality === "smooth2x";
  for (let py = y0; py <= y1; py++) {
    for (let px = x0; px <= x1; px++) {
      let chosenTok = ".";
      if (smooth2x) {
        const s0 = sampleAt(px + 0.25, py + 0.25);
        const s1 = sampleAt(px + 0.75, py + 0.25);
        const s2 = sampleAt(px + 0.25, py + 0.75);
        const s3 = sampleAt(px + 0.75, py + 0.75);
        const samples = [s0, s1, s2, s3];
        let hits = 0;
        let bestCount = 0;
        for (let i = 0; i < samples.length; i++) {
          const st = samples[i];
          if (!st || isEmptyToken(st)) continue;
          hits++;
          let cnt = 1;
          for (let j = i + 1; j < 4; j++) {
            if (samples[j] === st) cnt++;
          }
          if (cnt > bestCount) {
            bestCount = cnt;
            chosenTok = st;
          }
        }
        if (hits < 2) chosenTok = ".";
      } else {
        chosenTok = sampleAt(px + 0.5, py + 0.5);
      }

      const rgba = lookupColor(chosenTok, lut, directCache);
      if (!rgba || rgba[3] === 0) continue;
      const effA = Math.round(rgba[3] * opMul);
      if (effA <= 0) continue;
      if (px < bbox.minX) bbox.minX = px;
      if (px > bbox.maxX) bbox.maxX = px;
      if (py < bbox.minY) bbox.minY = py;
      if (py > bbox.maxY) bbox.maxY = py;
      bbox.empty = false;
      blendPixel(buf, (py * cw + px) * 4, rgba[0], rgba[1], rgba[2], effA, layer.blendMode);
    }
  }
}

export interface OutlineOptions {
  mode: OutlineMode;
  ratio?: number;
  outlineColor?: RgbaTuple | string;
  seloutHueShift?: number;
  bbox?: RenderBBox;
}

export interface OutlineScratch {
  alpha: Uint8Array;
  tmp: Uint8Array;
  dil: Uint8Array;
}

function computeOutlineRadius(P: number, mode: OutlineMode, ratio = 0.2): number {
  if (mode === "none") return 0;
  const r = clamp(finiteNum(ratio, 0.2), 0.02, 1.0);
  if (mode === "cq02" || mode === "selout") return Math.max(1, Math.round(P * r));
  if (mode === "px1") return Math.max(1, Math.round(P));
  if (mode === "rim") return Math.max(1, Math.round(P * 0.35));
  return 1;
}

export function applyOutline(
  buf: Uint8ClampedArray,
  cw: number,
  ch: number,
  P: number,
  opts: OutlineOptions,
  scratch?: OutlineScratch,
): void {
  if (opts.mode === "none") return;
  const radius = computeOutlineRadius(P, opts.mode, opts.ratio ?? 0.2);
  if (radius <= 0) return;

  const bbox = opts.bbox;
  if (bbox && (bbox.empty || bbox.minX > bbox.maxX)) return;

  const total = cw * ch;
  const alpha = scratch && scratch.alpha.length >= total ? scratch.alpha : new Uint8Array(total);
  const tmp = scratch && scratch.tmp.length >= total ? scratch.tmp : new Uint8Array(total);
  const dil = scratch && scratch.dil.length >= total ? scratch.dil : new Uint8Array(total);

  const x0 = bbox ? Math.max(0, bbox.minX - radius) : 0;
  const x1 = bbox ? Math.min(cw - 1, bbox.maxX + radius) : cw - 1;
  const y0 = bbox ? Math.max(0, bbox.minY - radius) : 0;
  const y1 = bbox ? Math.min(ch - 1, bbox.maxY + radius) : ch - 1;

  const ax0 = Math.max(0, x0 - radius);
  const ax1 = Math.min(cw - 1, x1 + radius);
  const ay0 = Math.max(0, y0 - radius);
  const ay1 = Math.min(ch - 1, y1 + radius);

  for (let y = ay0; y <= ay1; y++) {
    const rowOff = y * cw;
    for (let x = ax0; x <= ax1; x++) {
      const p = rowOff + x;
      alpha[p] = (buf[p * 4 + 3] ?? 0) > 128 ? 1 : 0;
      tmp[p] = 0;
      dil[p] = 0;
    }
  }

  // Horizontal sliding window dilation
  for (let y = y0; y <= y1; y++) {
    const rowOff = y * cw;
    let count = 0;
    const startScan = Math.max(0, x0 - radius);
    const endInit = Math.min(cw - 1, x0 + radius);
    for (let x = startScan; x <= endInit; x++) count += alpha[rowOff + x] ?? 0;
    for (let x = x0; x <= x1; x++) {
      tmp[rowOff + x] = count > 0 ? 1 : 0;
      const addX = x + radius + 1;
      const remX = x - radius;
      if (addX < cw) count += alpha[rowOff + addX] ?? 0;
      if (remX >= 0) count -= alpha[rowOff + remX] ?? 0;
    }
  }

  // Vertical sliding window dilation
  for (let x = x0; x <= x1; x++) {
    let count = 0;
    const startScan = Math.max(0, y0 - radius);
    const endInit = Math.min(ch - 1, y0 + radius);
    for (let y = startScan; y <= endInit; y++) count += tmp[y * cw + x] ?? 0;
    for (let y = y0; y <= y1; y++) {
      dil[y * cw + x] = count > 0 ? 1 : 0;
      const addY = y + radius + 1;
      const remY = y - radius;
      if (addY < ch) count += tmp[addY * cw + x] ?? 0;
      if (remY >= 0) count -= tmp[remY * cw + x] ?? 0;
    }
  }

  const solidCol: RgbaTuple =
    typeof opts.outlineColor === "string"
      ? hexToRGBA(opts.outlineColor)
      : (opts.outlineColor ?? (opts.mode === "rim" ? [236, 239, 233, 255] : [10, 10, 14, 255]));

  let outMinX = cw;
  let outMaxX = -1;
  let outMinY = ch;
  let outMaxY = -1;

  if (opts.mode === "selout") {
    const hueShift = clamp(finiteNum(opts.seloutHueShift, 0), 0, 1);
    const rMul = 0.42 - hueShift * 0.1;
    const gMul = 0.42 - hueShift * 0.05;
    const bMul = 0.45 + hueShift * 0.14;
    const bLift = Math.round(hueShift * 14);
    const dirs: readonly [number, number][] = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1],
    ];
    for (let y = y0; y <= y1; y++) {
      const rowOff = y * cw;
      for (let x = x0; x <= x1; x++) {
        const p = rowOff + x;
        if (!dil[p] || alpha[p]) continue;
        let sr = 0;
        let sg = 0;
        let sb = 0;
        let found = 0;
        for (const [dx, dy] of dirs) {
          const nx = x + dx * radius;
          const ny = y + dy * radius;
          if (nx >= 0 && nx < cw && ny >= 0 && ny < ch) {
            const np = ny * cw + nx;
            if (alpha[np]) {
              sr += buf[np * 4] ?? 0;
              sg += buf[np * 4 + 1] ?? 0;
              sb += buf[np * 4 + 2] ?? 0;
              found++;
            }
          }
        }
        if (found === 0) {
          const halfR = Math.max(1, radius >> 1);
          for (const [dx, dy] of dirs) {
            const nx = x + dx * halfR;
            const ny = y + dy * halfR;
            if (nx >= 0 && nx < cw && ny >= 0 && ny < ch) {
              const np = ny * cw + nx;
              if (alpha[np]) {
                sr += buf[np * 4] ?? 0;
                sg += buf[np * 4 + 1] ?? 0;
                sb += buf[np * 4 + 2] ?? 0;
                found++;
              }
            }
          }
        }
        const idx = p * 4;
        if (found > 0) {
          buf[idx] = clamp(Math.round((sr / found) * rMul), 0, 255);
          buf[idx + 1] = clamp(Math.round((sg / found) * gMul), 0, 255);
          buf[idx + 2] = clamp(Math.round((sb / found) * bMul) + bLift, 0, 255);
          buf[idx + 3] = 255;
        } else {
          buf[idx] = 16;
          buf[idx + 1] = 16;
          buf[idx + 2] = 22;
          buf[idx + 3] = 255;
        }
        if (x < outMinX) outMinX = x;
        if (x > outMaxX) outMaxX = x;
        if (y < outMinY) outMinY = y;
        if (y > outMaxY) outMaxY = y;
      }
    }
  } else {
    for (let y = y0; y <= y1; y++) {
      const rowOff = y * cw;
      for (let x = x0; x <= x1; x++) {
        const p = rowOff + x;
        if (dil[p] && !alpha[p]) {
          const idx = p * 4;
          buf[idx] = solidCol[0];
          buf[idx + 1] = solidCol[1];
          buf[idx + 2] = solidCol[2];
          buf[idx + 3] = solidCol[3];
          if (x < outMinX) outMinX = x;
          if (x > outMaxX) outMaxX = x;
          if (y < outMinY) outMinY = y;
          if (y > outMaxY) outMaxY = y;
        }
      }
    }
  }

  if (bbox && outMinX <= outMaxX) {
    if (outMinX < bbox.minX) bbox.minX = outMinX;
    if (outMaxX > bbox.maxX) bbox.maxX = outMaxX;
    if (outMinY < bbox.minY) bbox.minY = outMinY;
    if (outMaxY > bbox.maxY) bbox.maxY = outMaxY;
    bbox.empty = false;
  }
}

export function applyInternalSelout(
  rawGrid: PixelGrid,
  opts?: { palette?: CqPaletteMap; pad?: boolean; hueShift?: number; darken?: number },
): string[][] {
  const grid = normalizeSingleGrid(rawGrid);
  const { gw, gh } = getGridDims(grid);
  if (gw === 0 || gh === 0) return [];
  const pad = opts?.pad !== false ? 1 : 0;
  const outW = gw + pad * 2;
  const outH = gh + pad * 2;
  const out: string[][] = Array.from({ length: outH }, () => new Array<string>(outW).fill("."));
  const pal = opts?.palette ?? {};
  const resolveHex = (tok: string): string | null => {
    if (!tok || tok === ".") return null;
    if (tok.startsWith("#")) return tok;
    const e = pal[tok];
    return typeof e === "string" ? e : e && typeof e.hex === "string" ? e.hex : null;
  };
  for (let r = 0; r < gh; r++) {
    for (let c = 0; c < gw; c++) {
      const tok = readGridCell(grid, r, c);
      if (tok !== ".") setMatrixCell(out, r + pad, c + pad, resolveHex(tok) ?? tok);
    }
  }
  const dirs: readonly [number, number][] = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  const hueShift = clamp(finiteNum(opts?.hueShift, 0.35), 0, 1);
  const darken = clamp(finiteNum(opts?.darken, 0.4), 0.15, 0.72);
  const borderCells: Array<[number, number, string]> = [];
  for (let r = 0; r < outH; r++) {
    for (let c = 0; c < outW; c++) {
      if (getMatrixCell(out, r, c) !== ".") continue;
      let sr = 0;
      let sg = 0;
      let sb = 0;
      let cnt = 0;
      for (const [dc, dr] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        const nbr = getMatrixCell(out, nr, nc);
        if (nr >= 0 && nr < outH && nc >= 0 && nc < outW && nbr !== ".") {
          const hx = resolveHex(nbr);
          if (hx) {
            const rgba = hexToRGBA(hx);
            sr += rgba[0];
            sg += rgba[1];
            sb += rgba[2];
            cnt++;
          }
        }
      }
      if (cnt > 0) {
        const [h, s, l] = rgbToHsl(sr / cnt, sg / cnt, sb / cnt);
        const nh = s > 0.06 ? shiftHueToward(h, 265, 22 * hueShift) : 252;
        const ns = clamp(s * 0.72 + 0.1, 0.08, 0.52);
        const nl = clamp(l * darken, 0.11, 0.28);
        const [rr, gg, bb] = hslToRgb(nh, ns, nl);
        borderCells.push([r, c, rgbaToHex(rr, gg, bb, 255)]);
      }
    }
  }
  for (const [br, bc, bhex] of borderCells) {
    setMatrixCell(out, br, bc, bhex);
  }
  return out;
}
