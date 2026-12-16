/**
 * MVU_IMAGE_TO_RIG v2.6.0-semantic-6slot — Pure RGBA buffer quantization, pixel-grid detection,
 * semantic 6-slot & skeletal 3-layer rig splitting.
 * Zero DOM / Zero Node / Zero ST globals (browser FileReader/Image/Canvas wrappers deferred to STEP-08c).
 */
import { hexToRGBA, normalizeRig, rgbToHsl, splitByComponents } from "./cqPixelEngine.js";
import { clamp } from "./palettes.js";
import type { CqLayer, CqPaletteEntry, CqRig, OutlineMode } from "./types.js";

export const CONVERTER_VER = "2.6.0-semantic-6slot";
export const KEY_POOL = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

export type RgbaBuffer = Uint8Array | Uint8ClampedArray;
export type RgbTriple = [number, number, number];
export type BgMode = "auto" | "alpha" | "none";
export type SplitMode = "semantic_cq" | "skeletal_3" | "single";

export interface PixelGridDetectionOptions {
  scales?: readonly number[];
  minScore?: number;
}

export interface PixelGridDetectionResult {
  scale: number;
  phaseX: number;
  phaseY: number;
  score: number;
  logicalW: number;
  logicalH: number;
}

export interface CroppedSubGrid {
  grid: string[];
  worldX: number;
  worldY: number;
}

export interface SemanticAssignedColor {
  channel: string;
  h: number;
  s: number;
  l: number;
}

export interface SpatialSemanticsResult {
  faceBox?: { minX: number; maxX: number; minY: number; maxY: number } | null;
  assigned: Map<string, SemanticAssignedColor>;
  colors?: { hair?: string | null };
}

export interface ImageToRigSemanticCodec {
  analyzeRigSpatialSemantics(rig: CqRig): SpatialSemanticsResult | null;
}

export interface QuantizeAndSplitOptions {
  gridSize?: number | "auto" | null;
  maxColors?: number | "auto" | null;
  bgMode?: BgMode;
  bgTolerance?: number;
  splitMode?: SplitMode;
  outlineMode?: OutlineMode;
  name?: string;
  pixelSnap?: boolean;
  codec?: ImageToRigSemanticCodec | null;
  now?: () => number;
}

export interface ImageToRigStats {
  srcW: number;
  srcH: number;
  gridSize: number;
  logicalW: number;
  logicalH: number;
  detectedScale: number;
  gridScore: number;
  samplingMode: string;
  exactPalettePreserved: boolean;
  colorCount: number;
  layerCount: number;
  splitMode: SplitMode;
}

export interface QuantizeAndSplitResult {
  rig: CqRig;
  stats: ImageToRigStats;
}

function rgbToHex(r: number, g: number, b: number): string {
  const h = (n: number): string => clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
  return `#${h(r)}${h(g)}${h(b)}`;
}

function colorDistSq(
  r1: number,
  g1: number,
  b1: number,
  r2: number,
  g2: number,
  b2: number,
): number {
  const dr = r1 - r2;
  const dg = g1 - g2;
  const db = b1 - b2;
  return 0.3 * dr * dr + 0.59 * dg * dg + 0.11 * db * db;
}

/**
 * 1) Edge flood-fill background removal (removes only exterior connected background).
 */
export function computeAlphaMask(
  rgba: RgbaBuffer,
  w: number,
  h: number,
  bgMode: BgMode = "auto",
  tolerance = 34,
): Uint8Array {
  const n = w * h;
  const mask = new Uint8Array(n);
  let transparentCount = 0;
  for (let i = 0; i < n; i++) {
    if ((rgba[i * 4 + 3] ?? 0) >= 128) mask[i] = 1;
    else transparentCount++;
  }
  if (bgMode === "none") {
    mask.fill(1);
    return mask;
  }
  if (bgMode === "alpha" || (bgMode === "auto" && transparentCount > n * 0.05)) {
    return mask;
  }

  // Sample 4 corners as background reference seeds
  const corners = [0, w - 1, (h - 1) * w, (h - 1) * w + (w - 1)];
  const seeds: RgbTriple[] = corners.map((idx) => [
    rgba[idx * 4] ?? 0,
    rgba[idx * 4 + 1] ?? 0,
    rgba[idx * 4 + 2] ?? 0,
  ]);
  const tolSq = tolerance * tolerance * 0.9;
  const visited = new Uint8Array(n);
  const queue = new Int32Array(n);
  let head = 0;
  let tail = 0;

  const matchBg = (idx: number): boolean => {
    const r = rgba[idx * 4] ?? 0;
    const g = rgba[idx * 4 + 1] ?? 0;
    const b = rgba[idx * 4 + 2] ?? 0;
    for (let s = 0; s < seeds.length; s++) {
      const seed = seeds[s];
      if (seed && colorDistSq(r, g, b, seed[0], seed[1], seed[2]) <= tolSq) return true;
    }
    return false;
  };

  const tryEnqueue = (x: number, y: number): void => {
    const idx = y * w + x;
    if (visited[idx] || !mask[idx]) return;
    if (matchBg(idx)) {
      visited[idx] = 1;
      mask[idx] = 0;
      queue[tail++] = idx;
    }
  };

  for (let x = 0; x < w; x++) {
    tryEnqueue(x, 0);
    tryEnqueue(x, h - 1);
  }
  for (let y = 1; y < h - 1; y++) {
    tryEnqueue(0, y);
    tryEnqueue(w - 1, y);
  }

  while (head < tail) {
    const cur = queue[head++] ?? 0;
    const cx = cur % w;
    const cy = (cur - cx) / w;
    if (cx > 0) tryEnqueue(cx - 1, cy);
    if (cx + 1 < w) tryEnqueue(cx + 1, cy);
    if (cy > 0) tryEnqueue(cx, cy - 1);
    if (cy + 1 < h) tryEnqueue(cx, cy + 1);
  }
  return mask;
}

/**
 * 2) Deterministic color quantization (5-bit histogram bucketing + farthest-point K-Means++ + 6 weighted iterations).
 */
export function quantizeColors(pixels: readonly RgbTriple[], maxColors = 16): RgbTriple[] {
  if (!pixels.length) return [];
  const kMax = clamp(Math.round(maxColors || 16), 4, KEY_POOL.length);

  const buckets = new Map<number, { r: number; g: number; b: number; count: number }>();
  for (let i = 0; i < pixels.length; i++) {
    const p = pixels[i];
    if (!p) continue;
    const key = ((p[0] >> 3) << 10) | ((p[1] >> 3) << 5) | (p[2] >> 3);
    let entry = buckets.get(key);
    if (!entry) {
      entry = { r: 0, g: 0, b: 0, count: 0 };
      buckets.set(key, entry);
    }
    entry.r += p[0];
    entry.g += p[1];
    entry.b += p[2];
    entry.count++;
  }

  const samples: Array<[number, number, number, number]> = Array.from(buckets.values()).map((e) => [
    e.r / e.count,
    e.g / e.count,
    e.b / e.count,
    e.count,
  ]);
  samples.sort((a, b) => b[3] - a[3]);

  if (samples.length <= kMax) {
    return samples.map((s) => [Math.round(s[0]), Math.round(s[1]), Math.round(s[2])]);
  }

  const firstSample = samples[0];
  if (!firstSample) return [];
  const centers: Array<[number, number, number]> = [
    [firstSample[0], firstSample[1], firstSample[2]],
  ];
  while (centers.length < kMax) {
    let bestIdx = -1;
    let bestScore = -1;
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      if (!s) continue;
      let minD = Infinity;
      for (let c = 0; c < centers.length; c++) {
        const ctr = centers[c];
        if (!ctr) continue;
        const d = colorDistSq(s[0], s[1], s[2], ctr[0], ctr[1], ctr[2]);
        if (d < minD) minD = d;
      }
      const score = minD * Math.sqrt(s[3]);
      if (score > bestScore) {
        bestScore = score;
        bestIdx = i;
      }
    }
    if (bestIdx < 0) break;
    const chosen = samples[bestIdx];
    if (!chosen) break;
    centers.push([chosen[0], chosen[1], chosen[2]]);
  }

  for (let iter = 0; iter < 6; iter++) {
    const sums: Array<[number, number, number, number]> = centers.map(() => [0, 0, 0, 0]);
    for (let i = 0; i < samples.length; i++) {
      const s = samples[i];
      if (!s) continue;
      let bestC = 0;
      let minD = Infinity;
      for (let c = 0; c < centers.length; c++) {
        const ctr = centers[c];
        if (!ctr) continue;
        const d = colorDistSq(s[0], s[1], s[2], ctr[0], ctr[1], ctr[2]);
        if (d < minD) {
          minD = d;
          bestC = c;
        }
      }
      const acc = sums[bestC];
      if (acc) {
        acc[0] += s[0] * s[3];
        acc[1] += s[1] * s[3];
        acc[2] += s[2] * s[3];
        acc[3] += s[3];
      }
    }
    for (let c = 0; c < centers.length; c++) {
      const acc = sums[c];
      const ctr = centers[c];
      if (acc && ctr && acc[3] > 0) {
        ctr[0] = acc[0] / acc[3];
        ctr[1] = acc[1] / acc[3];
        ctr[2] = acc[2] / acc[3];
      }
    }
  }

  return centers.map((c) => [Math.round(c[0]), Math.round(c[1]), Math.round(c[2])]);
}

/**
 * Derive matching MVU print-style palette from RGB palette entries.
 */
export function buildMvuPaletteFromColors(
  palette: Record<string, CqPaletteEntry>,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, info] of Object.entries(palette)) {
    const [r, g, b] = hexToRGBA(info.hex);
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    const sat = maxC > 0 ? (maxC - minC) / maxC : 0;
    const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    if (sat > 0.36) {
      if (r > g + 40 && r > b + 40) out[k] = lum > 0.45 ? "#d93848" : "#7a1c28";
      else if (b > r + 35) out[k] = lum > 0.5 ? "#3ab4d6" : "#174e66";
      else out[k] = lum > 0.55 ? "#e0aa45" : "#734c18";
    } else {
      const v = clamp(Math.round(lum * 225 + 16), 16, 238);
      out[k] = rgbToHex(v, v, clamp(v + 4, 0, 245));
    }
  }
  return out;
}

/**
 * Crop a horizontal band [yStart, yEnd) to its tight non-empty bounding box.
 */
export function cropSubGrid(
  fullRows: readonly string[],
  yStart: number,
  yEnd: number,
): CroppedSubGrid | null {
  let minX = Infinity;
  let maxX = -1;
  let minY = Infinity;
  let maxY = -1;
  for (let y = yStart; y < yEnd; y++) {
    const row = fullRows[y];
    if (!row) continue;
    for (let x = 0; x < row.length; x++) {
      if (row[x] !== ".") {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < minX || maxY < minY) return null;
  const sub: string[] = [];
  for (let y = minY; y <= maxY; y++) {
    const row = fullRows[y] ?? "";
    sub.push(row.slice(minX, maxX + 1));
  }
  return { grid: sub, worldX: minX, worldY: minY };
}

/**
 * 2.5) Auto-detect integer pixel grid scale (2x/3x/4x/5x/6x/8x).
 */
export function detectPixelGridScale(
  rgba: RgbaBuffer,
  mask: Uint8Array,
  srcW: number,
  srcH: number,
  minX: number,
  maxX: number,
  minY: number,
  maxY: number,
  opts: PixelGridDetectionOptions = {},
): PixelGridDetectionResult | null {
  const cropW = maxX - minX + 1;
  const cropH = maxY - minY + 1;
  const candidates =
    Array.isArray(opts.scales) && opts.scales.length ? opts.scales : [2, 3, 4, 5, 6, 8];
  const minScore = typeof opts.minScore === "number" ? opts.minScore : 0.93;
  const tolSq = 18 * 18;
  let best: PixelGridDetectionResult | null = null;

  for (let ci = 0; ci < candidates.length; ci++) {
    const k = candidates[ci] ?? 0;
    if (k < 2 || cropW < k * 8 || cropH < k * 8) continue;
    const logW = Math.ceil(cropW / k);
    const logH = Math.ceil(cropH / k);
    if (logW > 96 || logH > 96) continue;

    let bestPhase = { px: 0, py: 0, score: -1 };
    for (let py = 0; py < k; py++) {
      for (let px = 0; px < k; px++) {
        let totalPx = 0;
        let matchedPx = 0;
        const startY = minY - py;
        const startX = minX - px;
        for (let by = startY; by <= maxY; by += k) {
          for (let bx = startX; bx <= maxX; bx += k) {
            let hasOpaque = false;
            for (let dy = 0; dy < k && !hasOpaque; dy++) {
              const sy = by + dy;
              if (sy < minY || sy > maxY) continue;
              const rOff = sy * srcW;
              for (let dx = 0; dx < k; dx++) {
                const sx = bx + dx;
                if (sx >= minX && sx <= maxX && mask[rOff + sx]) {
                  hasOpaque = true;
                  break;
                }
              }
            }
            if (!hasOpaque) continue;

            const cy = clamp(by + (k >> 1), minY, maxY);
            const cx = clamp(bx + (k >> 1), minX, maxX);
            const cIdx = cy * srcW + cx;
            const cOp = mask[cIdx] ? 1 : 0;
            const cr = rgba[cIdx * 4] ?? 0;
            const cg = rgba[cIdx * 4 + 1] ?? 0;
            const cb = rgba[cIdx * 4 + 2] ?? 0;
            for (let dy = 0; dy < k; dy++) {
              const sy = by + dy;
              if (sy < 0 || sy >= srcH) continue;
              const rOff = sy * srcW;
              for (let dx = 0; dx < k; dx++) {
                const sx = bx + dx;
                if (sx < 0 || sx >= srcW) continue;
                totalPx++;
                const idx = rOff + sx;
                const op = mask[idx] ? 1 : 0;
                if (op !== cOp) continue;
                if (
                  !cOp ||
                  colorDistSq(
                    rgba[idx * 4] ?? 0,
                    rgba[idx * 4 + 1] ?? 0,
                    rgba[idx * 4 + 2] ?? 0,
                    cr,
                    cg,
                    cb,
                  ) <= tolSq
                ) {
                  matchedPx++;
                }
              }
            }
          }
        }
        const score = totalPx > 0 ? matchedPx / totalPx : 0;
        if (score > bestPhase.score) bestPhase = { px, py, score };
      }
    }

    if (bestPhase.score >= minScore) {
      if (!best || k > best.scale) {
        best = {
          scale: k,
          phaseX: bestPhase.px,
          phaseY: bestPhase.py,
          score: Number(bestPhase.score.toFixed(4)),
          logicalW: Math.ceil((cropW + bestPhase.px) / k),
          logicalH: Math.ceil((cropH + bestPhase.py) / k),
        };
      }
    }
  }
  return best;
}

/**
 * 3) Semantic 6-slot auto-splitting (head_base / hair_back / hair_front / headwear / torso / acc_back).
 */
export function splitSemanticCqSlots(
  rows: readonly string[],
  palObj: Record<string, CqPaletteEntry>,
  gSize: number,
  offY: number,
  dstH: number,
  codec?: ImageToRigSemanticCodec | null,
): Array<Partial<CqLayer>> | null {
  if (!codec || typeof codec.analyzeRigSpatialSemantics !== "function") return null;

  const tempRig = normalizeRig({
    id: "tmp_sem",
    stageW: gSize,
    stageH: gSize,
    palette: palObj,
    layers: [
      {
        id: "full",
        name: "full",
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
        grid: [...rows],
      },
    ],
  });
  const sem = codec.analyzeRigSpatialSemantics(tempRig);
  if (!sem || !sem.faceBox) return null;

  const anchorPts: Array<[number, number]> = [];
  for (let y = 0; y < gSize; y++) {
    const row = rows[y] ?? "";
    for (let x = 0; x < gSize; x++) {
      const ch = row[x];
      if (!ch || ch === ".") continue;
      const hx = palObj[ch]?.hex;
      if (!hx) continue;
      const info = sem.assigned.get(hx.toLowerCase());
      if (!info) continue;
      if (info.channel === "blush" || info.channel === "lip" || info.channel === "eye") {
        anchorPts.push([x, y]);
      }
    }
  }

  let fMinX = sem.faceBox.minX;
  let fMaxX = sem.faceBox.maxX;
  let fMinY = sem.faceBox.minY;
  let fMaxY = sem.faceBox.maxY;
  if (anchorPts.length >= 2) {
    const ax = anchorPts.map((p) => p[0]).sort((a, b) => a - b);
    const ay = anchorPts.map((p) => p[1]).sort((a, b) => a - b);
    const cx = ax[Math.floor(ax.length * 0.5)] ?? fMinX;
    const cy = ay[Math.floor(ay.length * 0.5)] ?? fMinY;
    fMinX = Math.max(fMinX, cx - 5);
    fMaxX = Math.min(fMaxX, cx + 5);
    fMinY = Math.max(fMinY, cy - 4);
    fMaxY = Math.min(fMaxY, cy + 3);
  }
  if (fMaxY - fMinY > 9) fMinY = fMaxY - 8;
  const faceW = Math.max(6, fMaxX - fMinX + 1);
  const faceH = Math.max(5, fMaxY - fMinY + 1);
  const neckY = clamp(Math.round(fMaxY) + 1, offY + 6, offY + dstH - 3);
  const bodyL = Math.round(fMinX) - 2;
  const bodyR = Math.round(fMaxX) + 2;

  const slotGrid: string[][] = Array.from({ length: gSize }, () =>
    new Array<string>(gSize).fill(""),
  );
  const nonCoreMask: Uint8Array[] = Array.from({ length: gSize }, () => new Uint8Array(gSize));

  const getInfo = (x: number, y: number): SemanticAssignedColor | null => {
    const tok = rows[y]?.[x];
    if (!tok || tok === ".") return null;
    const hx = palObj[tok]?.hex;
    return hx ? (sem.assigned.get(hx.toLowerCase()) ?? null) : null;
  };

  const dirs4: ReadonlyArray<readonly [number, number]> = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  const dirs8: ReadonlyArray<readonly [number, number]> = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1],
  ];
  const hueDistLocal = (h1: number, h2: number): number => {
    const d = Math.abs(h1 - h2) % 360;
    return d > 180 ? 360 - d : d;
  };
  const hairBaseHex = sem.colors && sem.colors.hair ? sem.colors.hair : "#774444";
  const [hbr, hbg, hbb] = hexToRGBA(hairBaseHex);
  const [hairRefH, hairRefS] = rgbToHsl(hbr, hbg, hbb);

  // 1a) Lock head_base
  for (let y = 0; y < gSize; y++) {
    const sgRow = slotGrid[y];
    if (!sgRow) continue;
    for (let x = 0; x < gSize; x++) {
      const info = getInfo(x, y);
      if (!info) continue;
      const ch = info.channel;
      const inFace = x >= fMinX - 1 && x <= fMaxX + 1 && y >= fMinY - 1 && y <= fMaxY;
      if (inFace && (ch === "skin" || ch === "blush" || ch === "lip" || ch === "eye")) {
        sgRow[x] = "head_base";
      }
    }
  }
  for (
    let y = Math.max(0, Math.floor(fMinY) - 1);
    y <= Math.min(gSize - 1, Math.ceil(fMaxY));
    y++
  ) {
    const sgRow = slotGrid[y];
    if (!sgRow) continue;
    for (
      let x = Math.max(0, Math.floor(fMinX) - 1);
      x <= Math.min(gSize - 1, Math.ceil(fMaxX) + 1);
      x++
    ) {
      if (sgRow[x]) continue;
      const info = getInfo(x, y);
      if (!info) continue;
      if (
        (info.channel === "highlight" || (info.channel === "metal" && info.l >= 0.72)) &&
        y >= fMinY &&
        y <= fMaxY - 1
      ) {
        let touchFace = 0;
        for (const [dx, dy] of dirs4) {
          const nx = x + dx;
          const ny = y + dy;
          if (
            nx >= 0 &&
            nx < gSize &&
            ny >= 0 &&
            ny < gSize &&
            slotGrid[ny]?.[nx] === "head_base"
          ) {
            touchFace++;
          }
        }
        if (touchFace >= 1) sgRow[x] = "head_base";
      }
    }
  }

  // 1b) 4-connected hair growth around face perimeter
  const hairVis: Uint8Array[] = Array.from({ length: gSize }, () => new Uint8Array(gSize));
  const hairQueue: Array<[number, number]> = [];
  const isHairCandidate = (x: number, y: number): boolean => {
    if (x < 0 || x >= gSize || y < 0 || y >= gSize || slotGrid[y]?.[x]) return false;
    const info = getInfo(x, y);
    if (!info) return false;
    if (info.channel === "hair") return true;
    if (
      (info.channel === "trim" || info.channel === "accent") &&
      info.s >= 0.16 &&
      info.l >= 0.2 &&
      info.l <= 0.9
    ) {
      const inHairZone = x >= fMinX - 5 && x <= fMaxX + 5 && y >= fMinY - 7 && y <= neckY + 9;
      if (inHairZone && hairRefS >= 0.12 && hueDistLocal(info.h, hairRefH) <= 34) return true;
    }
    return false;
  };
  for (
    let y = Math.max(0, Math.floor(fMinY) - 3);
    y <= Math.min(gSize - 1, Math.ceil(fMaxY) + 2);
    y++
  ) {
    const hvRow = hairVis[y];
    if (!hvRow) continue;
    for (
      let x = Math.max(0, Math.floor(fMinX) - 3);
      x <= Math.min(gSize - 1, Math.ceil(fMaxX) + 3);
      x++
    ) {
      if (!hvRow[x] && isHairCandidate(x, y)) {
        hvRow[x] = 1;
        hairQueue.push([x, y]);
      }
    }
  }
  while (hairQueue.length > 0) {
    const item = hairQueue.pop();
    if (!item) break;
    const [cx, cy] = item;
    const sgRow = slotGrid[cy];
    if (sgRow) sgRow[cx] = cy <= fMaxY + 1 ? "hair_front" : "hair_back";
    for (const [dx, dy] of dirs4) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (nx < 0 || nx >= gSize || ny < 0 || ny >= gSize || hairVis[ny]?.[nx]) continue;
      if (nx < fMinX - 8 || nx > fMaxX + 8 || ny < fMinY - 8) continue;
      if (isHairCandidate(nx, ny)) {
        const nhv = hairVis[ny];
        if (nhv) nhv[nx] = 1;
        hairQueue.push([nx, ny]);
      }
    }
  }

  // 1c) Assign torso, __outline__, and nonCore candidates
  for (let y = 0; y < gSize; y++) {
    const sgRow = slotGrid[y];
    const ncRow = nonCoreMask[y];
    if (!sgRow || !ncRow) continue;
    for (let x = 0; x < gSize; x++) {
      if (sgRow[x]) continue;
      const info = getInfo(x, y);
      if (!info) continue;
      const ch = info.channel;
      if (ch === "outline") {
        sgRow[x] = "__outline__";
      } else if (y >= neckY && x >= bodyL && x <= bodyR) {
        sgRow[x] = "torso";
      } else {
        ncRow[x] = 1;
      }
    }
  }

  // Pass 2: 8-connected clustering of non-core into headwear vs acc_back
  const vis: Uint8Array[] = Array.from({ length: gSize }, () => new Uint8Array(gSize));
  for (let y = 0; y < gSize; y++) {
    for (let x = 0; x < gSize; x++) {
      if (!nonCoreMask[y]?.[x] || vis[y]?.[x]) continue;
      const comp: Array<[number, number]> = [];
      const q: Array<[number, number]> = [[x, y]];
      const vRow = vis[y];
      if (vRow) vRow[x] = 1;
      let cMinX = x;
      let cMaxX = x;
      let cMinY = y;
      let cMaxY = y;
      let belowNeckCnt = 0;
      let farOutCnt = 0;
      while (q.length > 0) {
        const cur = q.pop();
        if (!cur) break;
        const [cx, cy] = cur;
        comp.push([cx, cy]);
        if (cx < cMinX) cMinX = cx;
        if (cx > cMaxX) cMaxX = cx;
        if (cy < cMinY) cMinY = cy;
        if (cy > cMaxY) cMaxY = cy;
        if (cy >= neckY + 2) belowNeckCnt++;
        if (cx < fMinX - 8 || cx > fMaxX + 8) farOutCnt++;
        for (const [dx, dy] of dirs8) {
          const nx = cx + dx;
          const ny = cy + dy;
          if (
            nx >= 0 &&
            nx < gSize &&
            ny >= 0 &&
            ny < gSize &&
            nonCoreMask[ny]?.[nx] &&
            !vis[ny]?.[nx]
          ) {
            const nvRow = vis[ny];
            if (nvRow) nvRow[nx] = 1;
            q.push([nx, ny]);
          }
        }
      }
      const cw = cMaxX - cMinX + 1;
      const chH = cMaxY - cMinY + 1;
      const staysAboveNeck = cMaxY <= neckY + 1 && chH <= faceH * 2.2;
      const isHugeOrBanner =
        (!staysAboveNeck && (cw > faceW * 2.1 || farOutCnt >= 6)) ||
        chH > faceH * 2.3 ||
        (belowNeckCnt >= 4 && cMinY >= neckY - 2);
      const isBackOnly = cMinY >= neckY && (cMaxX < bodyL || cMinX > bodyR);
      const targetSlot = isHugeOrBanner || isBackOnly ? "acc_back" : "headwear";
      for (const [cx, cy] of comp) {
        const sgRow = slotGrid[cy];
        if (sgRow) sgRow[cx] = targetSlot;
      }
    }
  }

  // Pass 2.5: Absorb isolated tiny specks (<= 4px) surrounded by another slot
  {
    const speckVis: Uint8Array[] = Array.from({ length: gSize }, () => new Uint8Array(gSize));
    for (let y = 0; y < gSize; y++) {
      for (let x = 0; x < gSize; x++) {
        const curS = slotGrid[y]?.[x] ?? "";
        if (!curS || curS === "__outline__" || curS === "head_base" || speckVis[y]?.[x]) continue;
        const comp: Array<[number, number]> = [];
        const q: Array<[number, number]> = [[x, y]];
        const svRow = speckVis[y];
        if (svRow) svRow[x] = 1;
        while (q.length > 0) {
          const cur = q.pop();
          if (!cur) break;
          const [cx, cy] = cur;
          comp.push([cx, cy]);
          for (const [dx, dy] of dirs8) {
            const nx = cx + dx;
            const ny = cy + dy;
            if (
              nx >= 0 &&
              nx < gSize &&
              ny >= 0 &&
              ny < gSize &&
              slotGrid[ny]?.[nx] === curS &&
              !speckVis[ny]?.[nx]
            ) {
              const nsvRow = speckVis[ny];
              if (nsvRow) nsvRow[nx] = 1;
              q.push([nx, ny]);
            }
          }
        }
        if (comp.length <= 4) {
          const nbrVotes: Record<string, number> = {};
          let bestN = "";
          let bestC = 0;
          for (const [cx, cy] of comp) {
            for (const [dx, dy] of dirs4) {
              const nx = cx + dx;
              const ny = cy + dy;
              if (nx < 0 || nx >= gSize || ny < 0 || ny >= gSize) continue;
              const ns = slotGrid[ny]?.[nx] ?? "";
              if (ns && ns !== curS && ns !== "__outline__") {
                const nextV = (nbrVotes[ns] ?? 0) + 1;
                nbrVotes[ns] = nextV;
                if (nextV > bestC) {
                  bestC = nextV;
                  bestN = ns;
                }
              }
            }
          }
          if (bestN && bestC >= 2) {
            for (const [cx, cy] of comp) {
              const sgRow = slotGrid[cy];
              if (sgRow) sgRow[cx] = bestN;
            }
          }
        }
      }
    }
  }

  // Pass 3: 4-neighbor majority vote absorption of __outline__ pixels
  for (let pass = 0; pass < 4; pass++) {
    let changed = 0;
    const updates: Array<[number, number, string]> = [];
    for (let y = 0; y < gSize; y++) {
      for (let x = 0; x < gSize; x++) {
        if (slotGrid[y]?.[x] !== "__outline__") continue;
        const inBootZone = y >= neckY + 4 && x >= bodyL && x <= bodyR;
        const votes: Record<string, number> = {};
        let bestSlot = "";
        let bestCnt = 0;
        for (const [dx, dy] of dirs4) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || nx >= gSize || ny < 0 || ny >= gSize) continue;
          const ns = slotGrid[ny]?.[nx] ?? "";
          if (!ns || ns === "__outline__") continue;
          const w = inBootZone && ns === "torso" ? 3 : 1;
          const nextV = (votes[ns] ?? 0) + w;
          votes[ns] = nextV;
          if (nextV > bestCnt) {
            bestCnt = nextV;
            bestSlot = ns;
          }
        }
        if (bestSlot) {
          updates.push([x, y, bestSlot]);
          changed++;
        }
      }
    }
    for (const [x, y, s] of updates) {
      const sgRow = slotGrid[y];
      if (sgRow) sgRow[x] = s;
    }
    if (!changed) break;
  }

  // Fallback for any remaining isolated outline pixels
  for (let y = 0; y < gSize; y++) {
    const sgRow = slotGrid[y];
    if (!sgRow) continue;
    for (let x = 0; x < gSize; x++) {
      if (sgRow[x] === "__outline__") {
        sgRow[x] = y >= neckY ? (x >= bodyL && x <= bodyR ? "torso" : "acc_back") : "headwear";
      }
    }
  }

  const extractSlot = (slotName: string): CroppedSubGrid | null => {
    let minX = gSize;
    let maxX = -1;
    let minY = gSize;
    let maxY = -1;
    for (let y = 0; y < gSize; y++) {
      for (let x = 0; x < gSize; x++) {
        if (slotGrid[y]?.[x] === slotName) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < minX || maxY < minY) return null;
    const grid: string[] = [];
    for (let y = minY; y <= maxY; y++) {
      let line = "";
      const row = rows[y] ?? "";
      for (let x = minX; x <= maxX; x++) {
        line += slotGrid[y]?.[x] === slotName ? (row[x] ?? ".") : ".";
      }
      grid.push(line);
    }
    return { grid, worldX: minX, worldY: minY };
  };

  const sTorso = extractSlot("torso");
  const sHead = extractSlot("head_base");
  const sHairB = extractSlot("hair_back");
  const sHairF = extractSlot("hair_front");
  const sHw = extractSlot("headwear");
  const sBack = extractSlot("acc_back");
  if (!sTorso || !sHead) return null;

  const out: Array<Partial<CqLayer>> = [];
  out.push({
    id: "torso",
    name: "躯干服饰·语义拆层",
    boneRole: "body",
    parentId: null,
    zIndex: 20,
    x: sTorso.worldX,
    y: sTorso.worldY,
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
    grid: sTorso.grid,
  });
  if (sBack) {
    out.push({
      id: "acc_back",
      name: "大破形背饰·语义拆层",
      boneRole: "cape",
      parentId: "torso",
      zIndex: 10,
      x: sBack.worldX - sTorso.worldX,
      y: sBack.worldY - sTorso.worldY,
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
      grid: sBack.grid,
    });
  }
  out.push({
    id: "head_base",
    name: "裸脸素体·语义拆层",
    boneRole: "head",
    parentId: "torso",
    zIndex: 30,
    x: sHead.worldX - sTorso.worldX,
    y: sHead.worldY - sTorso.worldY,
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
    grid: sHead.grid,
  });
  if (sHairB) {
    out.push({
      id: "hair_back",
      name: "独立后发·语义拆层",
      boneRole: "hair",
      parentId: "head_base",
      zIndex: 15,
      x: sHairB.worldX - sHead.worldX,
      y: sHairB.worldY - sHead.worldY,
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
      grid: sHairB.grid,
    });
  }
  if (sHairF) {
    out.push({
      id: "hair_front",
      name: "独立前发·语义拆层",
      boneRole: "hair",
      parentId: "head_base",
      zIndex: 40,
      x: sHairF.worldX - sHead.worldX,
      y: sHairF.worldY - sHead.worldY,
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
      grid: sHairF.grid,
    });
  }
  if (sHw) {
    out.push({
      id: "headwear",
      name: "独立发饰·语义拆层",
      boneRole: "accessory",
      parentId: "head_base",
      zIndex: 45,
      x: sHw.worldX - sHead.worldX,
      y: sHw.worldY - sHead.worldY,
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
      grid: sHw.grid,
    });
  }
  out.sort((a, b) => (a.zIndex ?? 0) - (b.zIndex ?? 0));
  return out;
}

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
      grid: fullRows,
    };
    const rawIslands = splitByComponents(rootLayer, { connectivity: 8, minPixels: 2 });
    let mainRows = fullRows;
    const detachedAcc: Array<{ x: number; y: number; grid: string[] }> = [];

    if (rawIslands.length > 1) {
      const toStringRows = (g: string[] | string[][]): string[] =>
        g.map((r) =>
          typeof r === "string" ? r : r.map((c) => (c && c !== "." ? c : ".")).join(""),
        );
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
    id: "img2rig_" + nowFn(),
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
