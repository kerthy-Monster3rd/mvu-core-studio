import { clamp } from "../palettes.js";
import type { CqPrimitive, PixelGrid } from "../types.js";
import {
  finiteNum,
  getGridDims,
  getMatrixCell,
  isEmptyToken,
  normalizeSingleGrid,
  readGridCell,
  setMatrixCell,
} from "./gridAndColor.js";

export function rasterizePrimitivesToGrid(
  w: number,
  h: number,
  primitives: readonly CqPrimitive[],
  opts?: { matrix?: boolean; mirrorX?: boolean },
): PixelGrid {
  const gw = clamp(Math.round(finiteNum(w, 16)), 1, 128);
  const gh = clamp(Math.round(finiteNum(h, 16)), 1, 128);
  const mirrorX = Boolean(opts?.mirrorX);
  const useMatrix = Boolean(opts?.matrix);
  const mat: string[][] = Array.from({ length: gh }, () => new Array<string>(gw).fill("."));

  const setCell = (c: number, r: number, tok: string): void => {
    if (r < 0 || r >= gh || c < 0 || c >= gw) return;
    setMatrixCell(mat, r, c, isEmptyToken(tok) ? "." : tok);
  };

  const putOne = (x: number, y: number, tok: string, useMir: boolean): void => {
    const ix = Math.round(x);
    const iy = Math.round(y);
    setCell(ix, iy, tok);
    if (useMir) setCell(gw - 1 - ix, iy, tok);
  };

  const stampBrush = (
    x: number,
    y: number,
    thickness: number,
    tok: string,
    useMir: boolean,
  ): void => {
    const th = clamp(Math.round(finiteNum(thickness, 1)), 1, 6);
    if (th <= 1) {
      putOne(x, y, tok, useMir);
      return;
    }
    const ix = Math.round(x);
    const iy = Math.round(y);
    const r0 = -Math.floor((th - 1) / 2);
    const r1 = Math.ceil((th - 1) / 2);
    const maxAbs = Math.max(Math.abs(r0), Math.abs(r1));
    for (let dy = r0; dy <= r1; dy++) {
      for (let dx = r0; dx <= r1; dx++) {
        if (th >= 3 && Math.abs(dx) === maxAbs && Math.abs(dy) === maxAbs) continue;
        putOne(ix + dx, iy + dy, tok, useMir);
      }
    }
  };

  const bresenhamLine = (c0: number, r0: number, c1: number, r1: number, tok: string): void => {
    let x0 = Math.round(c0);
    let y0 = Math.round(r0);
    const x1 = Math.round(c1);
    const y1 = Math.round(r1);
    const dx = Math.abs(x1 - x0);
    const sx = x0 < x1 ? 1 : -1;
    const dy = -Math.abs(y1 - y0);
    const sy = y0 < y1 ? 1 : -1;
    let err = dx + dy;
    let guard = 0;
    while (guard++ < 4096) {
      setCell(x0, y0, tok);
      if (x0 === x1 && y0 === y1) break;
      const e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        x0 += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y0 += sy;
      }
    }
  };

  const drawStrokeLine = (
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    thickness: number,
    tok: string,
    useMir: boolean,
  ): void => {
    const th = clamp(Math.round(finiteNum(thickness, 1)), 1, 6);
    if (th <= 1) {
      bresenhamLine(x0, y0, x1, y1, tok);
      if (useMir) bresenhamLine(gw - 1 - x0, y0, gw - 1 - x1, y1, tok);
      return;
    }
    const steps = clamp(Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5), 1, 256);
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      stampBrush(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, th, tok, useMir);
    }
  };

  const rasterRect = (
    c0: number,
    r0: number,
    c1: number,
    r1: number,
    tok: string,
    filled: boolean,
  ): void => {
    const rawMinC = Math.round(Math.min(c0, c1));
    const rawMaxC = Math.round(Math.max(c0, c1));
    const rawMinR = Math.round(Math.min(r0, r1));
    const rawMaxR = Math.round(Math.max(r0, r1));
    const minC = Math.max(0, rawMinC);
    const maxC = Math.min(gw - 1, rawMaxC);
    const minR = Math.max(0, rawMinR);
    const maxR = Math.min(gh - 1, rawMaxR);
    if (minC > maxC || minR > maxR) return;
    for (let r = minR; r <= maxR; r++) {
      for (let c = minC; c <= maxC; c++) {
        if (!filled && r > rawMinR && r < rawMaxR && c > rawMinC && c < rawMaxC) continue;
        setCell(c, r, tok);
      }
    }
  };

  const rasterEllipse = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    tok: string,
    filled: boolean,
  ): void => {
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
        setCell(c, r, tok);
      }
    }
  };

  const parsePts = (
    rawPts:
      | ReadonlyArray<readonly [number, number] | { readonly x: number; readonly y: number }>
      | undefined,
  ): Array<[number, number]> => {
    if (!Array.isArray(rawPts)) return [];
    const out: Array<[number, number]> = [];
    const cap = Math.min(rawPts.length, 64);
    for (let i = 0; i < cap; i++) {
      const pt = rawPts[i];
      if (!pt) continue;
      if ("x" in pt) {
        out.push([finiteNum(pt.x, 0), finiteNum(pt.y, 0)]);
      } else {
        out.push([finiteNum(pt[0], 0), finiteNum(pt[1], 0)]);
      }
    }
    return out;
  };

  const rasterPoly = (
    pts: ReadonlyArray<[number, number]>,
    filled: boolean,
    tok: string,
    useMir: boolean,
  ): void => {
    if (pts.length < 2) return;
    let filledCnt = 0;
    if (filled && pts.length >= 3) {
      let minY = gh;
      let maxY = -1;
      for (const [, y] of pts) {
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
      const y0 = Math.max(0, Math.floor(minY));
      const y1 = Math.min(gh - 1, Math.ceil(maxY));
      for (let r = y0; r <= y1; r++) {
        const sy = r + 0.5;
        const xs: number[] = [];
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
          const pi = pts[i];
          const pj = pts[j];
          if (!pi || !pj) continue;
          const [xi, yi] = pi;
          const [xj, yj] = pj;
          if (yi > sy !== yj > sy) {
            xs.push(xi + ((sy - yi) * (xj - xi)) / (yj - yi));
          }
        }
        xs.sort((a, b) => a - b);
        for (let k = 0; k + 1 < xs.length; k += 2) {
          const xLeft = xs[k];
          const xRight = xs[k + 1];
          if (xLeft === undefined || xRight === undefined) continue;
          const c0 = Math.max(0, Math.ceil(xLeft - 0.5));
          const c1 = Math.min(gw - 1, Math.floor(xRight - 0.5));
          for (let c = c0; c <= c1; c++) {
            putOne(c, r, tok, useMir);
            filledCnt++;
          }
        }
      }
    }
    if (!filled || pts.length < 3 || filledCnt === 0) {
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        const b = pts[(i + 1) % pts.length];
        if (!a || !b) continue;
        if (!filled && i === pts.length - 1 && pts.length === 2) break;
        drawStrokeLine(a[0], a[1], b[0], b[1], 1, tok, useMir);
      }
    }
  };

  const list = Array.isArray(primitives) ? primitives.slice(0, 128) : [];
  for (const p of list) {
    if (!p || typeof p !== "object") continue;
    let op = String(p.op || "")
      .toLowerCase()
      .trim();
    let tok = p.color !== undefined ? String(p.color) : p.c !== undefined ? String(p.c) : "A";
    if (p.erase === true || tok === "erase" || op === "cut" || op === "carve") {
      tok = ".";
      if (op === "cut" || op === "carve") {
        if (Array.isArray(p.pts) || Array.isArray(p.points)) op = "poly";
        else if (
          (p.angle !== undefined || p.deg !== undefined) &&
          (p.rx !== undefined || p.ry !== undefined || p.r !== undefined)
        )
          op = "rotellipse";
        else if (p.rx !== undefined || p.ry !== undefined || p.r !== undefined) op = "ellipse";
        else if (p.x1 !== undefined || p.x2 !== undefined) op = "line";
        else op = "rect";
      }
    }
    if (!useMatrix && tok.length > 1) tok = tok.trim().charAt(0) || ".";
    const localMirror = p.mirrorX !== undefined ? Boolean(p.mirrorX) : mirrorX;
    const strokeW =
      p.thickness !== undefined
        ? p.thickness
        : p.width !== undefined
          ? p.width
          : op === "thickline"
            ? 2
            : 1;

    if (op === "pixel" || op === "dot") {
      putOne(finiteNum(p.x, 0), finiteNum(p.y, 0), tok, localMirror);
    } else if (op === "line" || op === "thickline") {
      const hasX2 = p.x2 !== undefined || p.y2 !== undefined;
      const x0 = finiteNum(hasX2 ? p.x1 : (p.x0 ?? p.x), 0);
      const y0 = finiteNum(hasX2 ? p.y1 : (p.y0 ?? p.y), 0);
      const x1 = finiteNum(hasX2 ? p.x2 : p.x1, 0);
      const y1 = finiteNum(hasX2 ? p.y2 : p.y1, 0);
      drawStrokeLine(x0, y0, x1, y1, strokeW, tok, localMirror);
    } else if (op === "rect") {
      const x = finiteNum(p.x ?? p.x0, 0);
      const y = finiteNum(p.y ?? p.y0, 0);
      const rw = clamp(finiteNum(p.w, 1), 1, gw * 2);
      const rh = clamp(finiteNum(p.h, 1), 1, gh * 2);
      const filled = p.filled !== false;
      rasterRect(x, y, x + rw - 1, y + rh - 1, tok, filled);
      if (localMirror) rasterRect(gw - (x + rw), y, gw - 1 - x, y + rh - 1, tok, filled);
    } else if (op === "ellipse" || op === "circle") {
      const cx = finiteNum(p.cx ?? p.x, gw * 0.5);
      const cy = finiteNum(p.cy ?? p.y, gh * 0.5);
      const rx = finiteNum(p.rx ?? p.r, 2);
      const ry = finiteNum(p.ry ?? p.r, 2);
      const filled = p.filled !== false;
      rasterEllipse(cx, cy, rx, ry, tok, filled);
      if (localMirror) rasterEllipse(gw - 1 - cx, cy, rx, ry, tok, filled);
    } else if (op === "rotellipse" || op === "rotated_ellipse") {
      const cx = finiteNum(p.cx ?? p.x, gw * 0.5);
      const cy = finiteNum(p.cy ?? p.y, gh * 0.5);
      const rx = Math.max(0.5, Math.abs(finiteNum(p.rx ?? p.r, 2)));
      const ry = Math.max(0.5, Math.abs(finiteNum(p.ry ?? p.r, 2)));
      const rad = (-finiteNum(p.angle ?? p.deg, 0) * Math.PI) / 180;
      const cosA = Math.cos(rad);
      const sinA = Math.sin(rad);
      const filled = p.filled !== false;
      const maxR = Math.ceil(Math.max(rx, ry)) + 1;
      const rMin = Math.max(0, Math.floor(cy - maxR));
      const rMax = Math.min(gh - 1, Math.ceil(cy + maxR));
      const cMin = Math.max(0, Math.floor(cx - maxR));
      const cMax = Math.min(gw - 1, Math.ceil(cx + maxR));
      const invRx2 = 1 / (rx * rx);
      const invRy2 = 1 / (ry * ry);
      const iRx = Math.max(0, rx - 1);
      const iRy = Math.max(0, ry - 1);
      const invIRx2 = iRx > 0 ? 1 / (iRx * iRx) : 0;
      const invIRy2 = iRy > 0 ? 1 / (iRy * iRy) : 0;
      for (let r = rMin; r <= rMax; r++) {
        for (let c = cMin; c <= cMax; c++) {
          const dx = c - cx;
          const dy = r - cy;
          const u = dx * cosA - dy * sinA;
          const v = dx * sinA + dy * cosA;
          const dOut = u * u * invRx2 + v * v * invRy2;
          if (dOut > 1.0 + 1e-6) continue;
          if (!filled && iRx > 0 && iRy > 0 && u * u * invIRx2 + v * v * invIRy2 < 1.0 - 1e-6)
            continue;
          putOne(c, r, tok, localMirror);
        }
      }
    } else if (op === "poly" || op === "polygon") {
      const pts = parsePts(p.pts ?? p.points);
      rasterPoly(pts, p.filled !== false, tok, localMirror);
    } else if (op === "curve" || op === "bezier") {
      const pts = parsePts(p.pts ?? p.points);
      const sampled: Array<[number, number]> = [];
      const [cp0, cp1, cp2, cp3] = pts;
      if (cp0 && cp1 && cp2 && cp3) {
        const p0 = cp0;
        const p1 = cp1;
        const p2 = cp2;
        const p3 = cp3;
        const steps = clamp(
          Math.ceil(
            (Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) +
              Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) +
              Math.hypot(p3[0] - p2[0], p3[1] - p2[1])) *
              2,
          ),
          12,
          256,
        );
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const mt = 1 - t;
          sampled.push([
            mt * mt * mt * p0[0] +
              3 * mt * mt * t * p1[0] +
              3 * mt * t * t * p2[0] +
              t * t * t * p3[0],
            mt * mt * mt * p0[1] +
              3 * mt * mt * t * p1[1] +
              3 * mt * t * t * p2[1] +
              t * t * t * p3[1],
          ]);
        }
      } else if (pts.length === 0 && p.x3 !== undefined && p.y3 !== undefined) {
        const p0: [number, number] = [finiteNum(p.x0, 0), finiteNum(p.y0, 0)];
        const p1: [number, number] = [finiteNum(p.x1, 0), finiteNum(p.y1, 0)];
        const p2: [number, number] = [finiteNum(p.x2, 0), finiteNum(p.y2, 0)];
        const p3: [number, number] = [finiteNum(p.x3, 0), finiteNum(p.y3, 0)];
        const steps = clamp(
          Math.ceil(
            (Math.hypot(p1[0] - p0[0], p1[1] - p0[1]) +
              Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) +
              Math.hypot(p3[0] - p2[0], p3[1] - p2[1])) *
              2,
          ),
          12,
          256,
        );
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const mt = 1 - t;
          sampled.push([
            mt * mt * mt * p0[0] +
              3 * mt * mt * t * p1[0] +
              3 * mt * t * t * p2[0] +
              t * t * t * p3[0],
            mt * mt * mt * p0[1] +
              3 * mt * mt * t * p1[1] +
              3 * mt * t * t * p2[1] +
              t * t * t * p3[1],
          ]);
        }
      } else {
        const [q0, q1, q2] = pts;
        const hasQuad = q0 !== undefined && q1 !== undefined && q2 !== undefined;
        const x0 = hasQuad ? q0[0] : finiteNum(p.x0, 0);
        const y0 = hasQuad ? q0[1] : finiteNum(p.y0, 0);
        const cx = hasQuad
          ? q1[0]
          : p.cx !== undefined
            ? finiteNum(p.cx, 0)
            : p.x2 !== undefined
              ? finiteNum(p.x1, 0)
              : (x0 + finiteNum(p.x1, gw - 1)) * 0.5;
        const cy = hasQuad
          ? q1[1]
          : p.cy !== undefined
            ? finiteNum(p.cy, 0)
            : p.y2 !== undefined
              ? finiteNum(p.y1, 0)
              : (y0 + finiteNum(p.y1, gh - 1)) * 0.5;
        const x1 = hasQuad ? q2[0] : finiteNum(p.x2 ?? p.x1, gw - 1);
        const y1 = hasQuad ? q2[1] : finiteNum(p.y2 ?? p.y1, gh - 1);
        const steps = clamp(
          Math.ceil((Math.hypot(cx - x0, cy - y0) + Math.hypot(x1 - cx, y1 - cy)) * 2),
          10,
          256,
        );
        for (let s = 0; s <= steps; s++) {
          const t = s / steps;
          const mt = 1 - t;
          sampled.push([
            mt * mt * x0 + 2 * mt * t * cx + t * t * x1,
            mt * mt * y0 + 2 * mt * t * cy + t * t * y1,
          ]);
        }
      }
      if (p.filled === true && sampled.length >= 3) {
        rasterPoly(sampled, true, tok, localMirror);
      } else {
        for (let s = 0; s + 1 < sampled.length; s++) {
          const a = sampled[s];
          const b = sampled[s + 1];
          if (!a || !b) continue;
          drawStrokeLine(a[0], a[1], b[0], b[1], strokeW, tok, localMirror);
        }
      }
    } else if (op === "diamond") {
      const cx = Math.round(finiteNum(p.cx ?? p.x, gw * 0.5));
      const cy = Math.round(finiteNum(p.cy ?? p.y, gh * 0.5));
      const r = clamp(Math.round(finiteNum(p.r, 2)), 1, 64);
      const filled = p.filled !== false;
      for (let dy = -r; dy <= r; dy++) {
        const sp = r - Math.abs(dy);
        if (filled) {
          for (let dx = -sp; dx <= sp; dx++) putOne(cx + dx, cy + dy, tok, localMirror);
        } else {
          putOne(cx - sp, cy + dy, tok, localMirror);
          putOne(cx + sp, cy + dy, tok, localMirror);
        }
      }
    } else if (op === "arc") {
      const cx = finiteNum(p.cx ?? p.x, gw * 0.5);
      const cy = finiteNum(p.cy ?? p.y, gh * 0.5);
      const rx = Math.max(1, finiteNum(p.rx ?? p.r, 3));
      const ry = Math.max(1, finiteNum(p.ry ?? p.r, 3));
      const a0 = (finiteNum(p.startAngle, 0) * Math.PI) / 180;
      const a1 = (finiteNum(p.endAngle, 180) * Math.PI) / 180;
      const steps = clamp(Math.ceil(Math.max(rx, ry) * Math.abs(a1 - a0) * 2.5), 8, 256);
      for (let s = 0; s <= steps; s++) {
        const a = a0 + (a1 - a0) * (s / steps);
        stampBrush(cx + Math.cos(a) * rx, cy + Math.sin(a) * ry, strokeW, tok, localMirror);
      }
    }
  }

  return useMatrix ? mat : mat.map((row) => row.map((c) => c.charAt(0) || ".").join(""));
}

export function cleanupVectorGrid(
  rawGrid: PixelGrid,
  opts?: { fillPinholes?: boolean; pruneSpurs?: boolean; removeOrphans?: boolean },
): PixelGrid {
  const grid = normalizeSingleGrid(rawGrid);
  const { gw, gh } = getGridDims(grid);
  if (gw < 3 || gh < 3) return grid;
  const matrixMode = Array.isArray(grid[0]);
  const mat: string[][] = Array.from({ length: gh }, (_, r) =>
    Array.from({ length: gw }, (_, c) => readGridCell(grid, r, c)),
  );
  const isSolid = (r: number, c: number): boolean =>
    r >= 0 && r < gh && c >= 0 && c < gw && getMatrixCell(mat, r, c) !== ".";

  if (opts?.fillPinholes !== false) {
    const fills: Array<[number, number, string]> = [];
    for (let r = 1; r < gh - 1; r++) {
      for (let c = 1; c < gw - 1; c++) {
        if (getMatrixCell(mat, r, c) !== ".") continue;
        const u = getMatrixCell(mat, r - 1, c);
        const d = getMatrixCell(mat, r + 1, c);
        const l = getMatrixCell(mat, r, c - 1);
        const ri = getMatrixCell(mat, r, c + 1);
        if (u !== "." && u === d && u === l && u === ri) fills.push([r, c, u]);
      }
    }
    for (const [fr, fc, ftok] of fills) setMatrixCell(mat, fr, fc, ftok);
  }

  if (opts?.pruneSpurs === true) {
    const spurClears: Array<[number, number]> = [];
    for (let r = 0; r < gh; r++) {
      for (let c = 0; c < gw; c++) {
        if (getMatrixCell(mat, r, c) === ".") continue;
        const u = isSolid(r - 1, c);
        const d = isSolid(r + 1, c);
        const l = isSolid(r, c - 1);
        const ri = isSolid(r, c + 1);
        const orth = (u ? 1 : 0) + (d ? 1 : 0) + (l ? 1 : 0) + (ri ? 1 : 0);
        if (orth !== 1) continue;
        if (
          d &&
          !isSolid(r - 1, c - 1) &&
          !isSolid(r - 1, c + 1) &&
          isSolid(r + 1, c - 1) &&
          isSolid(r + 1, c + 1)
        ) {
          let run = 0;
          for (let dc = -2; dc <= 2; dc++) if (isSolid(r + 1, c + dc)) run++;
          if (run >= 5) spurClears.push([r, c]);
        } else if (
          u &&
          !isSolid(r + 1, c - 1) &&
          !isSolid(r + 1, c + 1) &&
          isSolid(r - 1, c - 1) &&
          isSolid(r - 1, c + 1)
        ) {
          let run = 0;
          for (let dc = -2; dc <= 2; dc++) if (isSolid(r - 1, c + dc)) run++;
          if (run >= 5) spurClears.push([r, c]);
        } else if (
          ri &&
          !isSolid(r - 1, c - 1) &&
          !isSolid(r + 1, c - 1) &&
          isSolid(r - 1, c + 1) &&
          isSolid(r + 1, c + 1)
        ) {
          let run = 0;
          for (let dr = -2; dr <= 2; dr++) if (isSolid(r + dr, c + 1)) run++;
          if (run >= 5) spurClears.push([r, c]);
        } else if (
          l &&
          !isSolid(r - 1, c + 1) &&
          !isSolid(r + 1, c + 1) &&
          isSolid(r - 1, c - 1) &&
          isSolid(r + 1, c - 1)
        ) {
          let run = 0;
          for (let dr = -2; dr <= 2; dr++) if (isSolid(r + dr, c - 1)) run++;
          if (run >= 5) spurClears.push([r, c]);
        }
      }
    }
    if (spurClears.length > 0 && spurClears.length <= 8) {
      for (const [sr, sc] of spurClears) setMatrixCell(mat, sr, sc, ".");
    }
  }

  if (opts?.removeOrphans !== false) {
    const dirs8: readonly [number, number][] = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1],
    ];
    const clears: Array<[number, number]> = [];
    for (let r = 0; r < gh; r++) {
      for (let c = 0; c < gw; c++) {
        if (getMatrixCell(mat, r, c) === ".") continue;
        let hasNbr = false;
        for (const [dc, dr] of dirs8) {
          if (isSolid(r + dr, c + dc)) {
            hasNbr = true;
            break;
          }
        }
        if (!hasNbr) clears.push([r, c]);
      }
    }
    if (clears.length > 0 && clears.length <= 6) {
      for (const [cr, cc] of clears) setMatrixCell(mat, cr, cc, ".");
    }
  }

  return matrixMode ? mat : mat.map((row) => row.join(""));
}
