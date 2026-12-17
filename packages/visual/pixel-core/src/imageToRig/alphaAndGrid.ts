import { clamp } from "../palettes.js";
import {
  type BgMode,
  type CroppedSubGrid,
  colorDistSq,
  type PixelGridDetectionOptions,
  type PixelGridDetectionResult,
  type RgbaBuffer,
  type RgbTriple,
} from "./types.js";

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
