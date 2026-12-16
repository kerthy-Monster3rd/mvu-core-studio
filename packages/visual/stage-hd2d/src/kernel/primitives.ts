import {
  BAYER_4X4,
  PX_GLYPH_5,
  PX_ICON_5,
  WEAPON_ICONS_16,
  clamp,
  easeOutCubic,
  easeOutExpo,
  hexToRgbaString,
  makeRng,
  measurePixelText,
} from "@mvu/pixel-core";
import type { Hd2dPalette, ToneRamp } from "@mvu/pixel-core";

export function drawSoftEllipseGlow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  hex: string,
  maxAlpha: number,
): void {
  if (rx < 2 || ry < 2 || maxAlpha <= 0) return;
  const layers: readonly (readonly [number, number])[] = [
    [1.0, maxAlpha * 0.28],
    [0.72, maxAlpha * 0.48],
    [0.44, maxAlpha * 0.78],
  ];
  ctx.save();
  for (const [scale, al] of layers) {
    const arx = Math.max(2, Math.round(rx * scale));
    const ary = Math.max(1, Math.round(ry * scale));
    ctx.fillStyle = hexToRgbaString(hex, al);
    for (let dy = -ary; dy <= ary; dy++) {
      const ny = dy / Math.max(1, ary);
      const span = Math.round(arx * Math.sqrt(Math.max(0, 1 - ny * ny)));
      if (span > 0) {
        ctx.fillRect(Math.round(cx) - span, Math.round(cy) + dy, span * 2, 1);
      }
    }
  }
  ctx.restore();
}

export function drawPxLine(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  colorHex: string,
  size = 1,
): void {
  let ix0 = Math.round(x0);
  let iy0 = Math.round(y0);
  const ix1 = Math.round(x1);
  const iy1 = Math.round(y1);
  const dx = Math.abs(ix1 - ix0);
  const dy = Math.abs(iy1 - iy0);
  const sx = ix0 < ix1 ? 1 : -1;
  const sy = iy0 < iy1 ? 1 : -1;
  let err = dx - dy;
  ctx.fillStyle = colorHex;
  while (true) {
    ctx.fillRect(ix0, iy0, size, size);
    if (ix0 === ix1 && iy0 === iy1) break;
    const e2 = 2 * err;
    if (e2 > -dy) {
      err -= dy;
      ix0 += sx;
    }
    if (e2 < dx) {
      err += dx;
      iy0 += sy;
    }
  }
}

export function drawCenteredPxLine(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  colorHex: string,
  size = 1,
): void {
  let ix0 = Math.round(x0);
  let iy0 = Math.round(y0);
  const ix1 = Math.round(x1);
  const iy1 = Math.round(y1);
  const dx = Math.abs(ix1 - ix0);
  const dy = Math.abs(iy1 - iy0);
  const sx = ix0 < ix1 ? 1 : -1;
  const sy = iy0 < iy1 ? 1 : -1;
  const off = Math.floor(size / 2);
  let err = dx - dy;
  ctx.fillStyle = colorHex;
  while (true) {
    ctx.fillRect(ix0 - off, iy0 - off, size, size);
    if (ix0 === ix1 && iy0 === iy1) break;
    const e2 = 2 * err;
    if (e2 > -dy) {
      err -= dy;
      ix0 += sx;
    }
    if (e2 < dx) {
      err += dx;
      iy0 += sy;
    }
  }
}

export function drawJaggedLine(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  segments: number,
  jitter: number,
  seed: number,
  colorHex: string,
  size = 1,
): void {
  const rng = makeRng(seed);
  let px = x0;
  let py = y0;
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  for (let i = 1; i <= segments; i++) {
    const t = i / segments;
    const off = i === segments ? 0 : (rng() - 0.5) * 2 * jitter;
    const tx = Math.round(x0 + dx * t + nx * off);
    const ty = Math.round(y0 + dy * t + ny * off);
    drawPxLine(ctx, px, py, tx, ty, colorHex, size);
    px = tx;
    py = ty;
  }
}

export function drawPixelSpark(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  col: string,
  inkHex: string | null = null,
): void {
  const x = Math.round(cx);
  const y = Math.round(cy);
  const rad = Math.max(1, Math.round(r));
  if (inkHex) {
    ctx.fillStyle = inkHex;
    ctx.fillRect(x - rad - 1, y - 1, rad * 2 + 3, 3);
    ctx.fillRect(x - 1, y - rad - 1, 3, rad * 2 + 3);
  }
  ctx.fillStyle = col;
  ctx.fillRect(x - rad, y, rad * 2 + 1, 1);
  ctx.fillRect(x, y - rad, 1, rad * 2 + 1);
  if (rad >= 3) ctx.fillRect(x - 1, y - 1, 3, 3);
}

export function drawSolidDiamond(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  pal: Hd2dPalette,
  hiCol: string,
  midCol: string,
  coreCol: string | null = null,
): void {
  const ix = Math.round(cx);
  const iy = Math.round(cy);
  const rad = Math.max(1, Math.round(r));
  for (let dy = -rad; dy <= rad; dy++) {
    const sp = rad - Math.abs(dy);
    ctx.fillStyle = pal.K0;
    ctx.fillRect(ix - sp - 1, iy + dy, sp * 2 + 3, 1);
    ctx.fillStyle =
      coreCol && Math.abs(dy) < rad * 0.5 ? coreCol : dy <= 0 ? hiCol : midCol || hiCol;
    ctx.fillRect(ix - sp, iy + dy, sp * 2 + 1, 1);
  }
}

export function drawDitheredCloud(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  density: number,
  colHi: string,
  colMid: string,
): void {
  const r = Math.max(2, Math.round(radius));
  const r2 = r * r;
  const icx = Math.round(cx);
  const icy = Math.round(cy);
  const keepLv = clamp(Math.round(density * 15), 0, 15);
  if (keepLv <= 1) return;
  const hiLv = keepLv * 0.45;
  for (let dy = -r; dy <= r; dy++) {
    const py = icy + dy;
    const dy2 = dy * dy;
    const bRow = BAYER_4X4[((py % 4) + 4) % 4];
    if (!bRow) continue;
    let runCol: string | null = null;
    let runStart = 0;
    let runLen = 0;
    const flush = (): void => {
      if (runCol && runLen > 0) {
        ctx.fillStyle = runCol;
        ctx.fillRect(runStart, py, runLen, 1);
      }
      runCol = null;
      runLen = 0;
    };
    for (let dx = -r; dx <= r; dx++) {
      let col: string | null = null;
      if (dx * dx + dy2 <= r2) {
        const bv = bRow[(((icx + dx) % 4) + 4) % 4] ?? 16;
        if (bv < keepLv) col = dy < 0 && bv < hiLv ? colHi : colMid;
      }
      if (col === runCol) {
        if (col) runLen++;
      } else {
        flush();
        if (col) {
          runCol = col;
          runStart = icx + dx;
          runLen = 1;
        }
      }
    }
    flush();
  }
}

export function drawShockRing(
  vCtx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  maxRx: number,
  maxRy: number,
  prog: number,
  pal: Hd2dPalette,
  tone: ToneRamp,
): void {
  if (prog <= 0 || prog >= 1) return;
  const p = easeOutExpo(prog);
  const fade = 1 - prog;
  const rx = Math.max(4, Math.round(maxRx * (0.25 + 0.75 * p)));
  const ry = Math.max(2, Math.round(maxRy * (0.25 + 0.75 * p)));
  const icx = Math.round(cx);
  const icy = Math.round(cy);
  const steps = Math.max(20, Math.round((rx + ry) * 2.2));
  const bKeep = Math.round(fade * 16);
  for (let i = 0; i < steps; i++) {
    const ang = (i / steps) * Math.PI * 2;
    const px = Math.round(icx + Math.cos(ang) * rx);
    const py = Math.round(icy + Math.sin(ang) * ry);
    const bRow = BAYER_4X4[((py % 4) + 4) % 4];
    if (bRow && (bRow[((px % 4) + 4) % 4] ?? 0) >= bKeep) continue;
    const isFront = Math.sin(ang) > 0;
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(px, py + 1, 2, 1);
    vCtx.fillStyle = isFront && prog < 0.55 ? pal.K3 : isFront ? tone.hi : tone.mid;
    vCtx.fillRect(px, py, isFront ? 2 : 1, 1);
  }
}

export function drawMatrix16(
  ctx: CanvasRenderingContext2D,
  iconKey: string,
  x: number,
  y: number,
  pal: Hd2dPalette,
  tone: ToneRamp,
  scale = 1,
): void {
  const mat = WEAPON_ICONS_16[iconKey] || WEAPON_ICONS_16.relic;
  if (!mat) return;
  const cmap: Readonly<Record<string, string>> = {
    K: pal.K0,
    W: pal.K3,
    G: pal.K2,
    A: tone.mid,
    H: tone.hi,
  };
  const s = Math.max(1, Math.round(scale));
  const ix = Math.round(x);
  const iy = Math.round(y);
  for (let r = 0; r < mat.length; r++) {
    const row = mat[r];
    if (!row) continue;
    for (let c = 0; c < row.length; c++) {
      const ch = row[c];
      const col = ch ? cmap[ch] : undefined;
      if (col) {
        ctx.fillStyle = col;
        ctx.fillRect(ix + c * s, iy + r * s, s, s);
      }
    }
  }
}

export function drawComicText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  fillCol: string,
  outlineCol: string,
  align: CanvasTextAlign = "center",
  font = '800 10px "JetBrains Mono","PingFang SC",monospace',
  strokePx = 2.6,
  maxW: number | null = null,
): void {
  if (!text) return;
  ctx.save();
  ctx.font = font;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.lineJoin = "round";
  ctx.strokeStyle = outlineCol;
  ctx.lineWidth = strokePx;
  if (maxW) {
    ctx.strokeText(text, x, y, maxW);
    ctx.fillStyle = fillCol;
    ctx.fillText(text, x, y, maxW);
  } else {
    ctx.strokeText(text, x, y);
    ctx.fillStyle = fillCol;
    ctx.fillText(text, x, y);
  }
  ctx.restore();
}

export function drawCornerBadge(
  ctx: CanvasRenderingContext2D,
  text: string,
  pal: Hd2dPalette,
  tone: ToneRamp | null = null,
  maxW: number | null = null,
): void {
  if (!text) return;
  ctx.save();
  ctx.font = '800 8.5px "JetBrains Mono",monospace';
  let displayTxt = String(text);
  const hasCap = typeof maxW === "number" && Number.isFinite(maxW) && maxW >= 24;
  const maxTextW = hasCap ? Math.max(12, Math.floor(maxW - 8)) : null;
  let measuredW = Math.ceil(ctx.measureText(displayTxt).width);
  if (maxTextW !== null && measuredW > maxTextW) {
    let lo = 1;
    let hi = displayTxt.length;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (ctx.measureText(`${displayTxt.slice(0, mid)}…`).width <= maxTextW) lo = mid;
      else hi = mid - 1;
    }
    displayTxt = `${displayTxt.slice(0, Math.max(1, lo))}…`;
    measuredW = Math.min(maxTextW, Math.ceil(ctx.measureText(displayTxt).width));
  }
  const tw = hasCap && maxW !== null ? Math.min(Math.floor(maxW), measuredW + 8) : measuredW + 8;
  ctx.fillStyle = pal.K0;
  ctx.fillRect(4, 4, tw, 12);
  ctx.strokeStyle = tone ? tone.mid : pal.K2;
  ctx.lineWidth = 1;
  ctx.strokeRect(4.5, 4.5, tw - 1, 11);
  ctx.fillStyle = tone ? tone.hi : pal.K3;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  if (maxTextW !== null) ctx.fillText(displayTxt, 8, 10.5, maxTextW);
  else ctx.fillText(displayTxt, 8, 10.5);
  ctx.restore();
}

export function drawPixelIcon5(
  vCtx: CanvasRenderingContext2D,
  iconKey: string,
  x: number,
  y: number,
  hiCol: string,
  midCol: string,
  inkCol: string,
): void {
  const mat = PX_ICON_5[iconKey];
  if (!mat) return;
  const ix = Math.round(x);
  const iy = Math.round(y);
  for (let r = 0; r < 5; r++) {
    const row = mat[r];
    if (!row) continue;
    for (let c = 0; c < 5; c++) {
      if (row[c] === "1") {
        vCtx.fillStyle = inkCol;
        vCtx.fillRect(ix + c - 1, iy + r, 3, 1);
        vCtx.fillRect(ix + c, iy + r - 1, 1, 3);
      }
    }
  }
  for (let r = 0; r < 5; r++) {
    const row = mat[r];
    if (!row) continue;
    for (let c = 0; c < 5; c++) {
      if (row[c] === "1") {
        vCtx.fillStyle = r <= 1 ? hiCol : midCol;
        vCtx.fillRect(ix + c, iy + r, 1, 1);
      }
    }
  }
}

export function drawPixelText(
  vCtx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  hiCol: string,
  midCol: string,
  inkCol: string,
  scale = 1,
  align: "left" | "center" | "right" = "center",
): void {
  const s = String(text || "").toUpperCase();
  const sc = Math.max(1, Math.round(scale));
  const totalW = measurePixelText(s, sc);
  const curX =
    align === "left"
      ? Math.round(cx)
      : align === "right"
        ? Math.round(cx - totalW)
        : Math.round(cx - totalW / 2);
  const topY = Math.round(cy - (5 * sc) / 2);

  vCtx.fillStyle = inkCol;
  let ox = curX;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i] ?? "";
    const g = PX_GLYPH_5[ch];
    if (!g) {
      ox += 4 * sc;
      continue;
    }
    for (let r = 0; r < 5; r++) {
      const row = g[r];
      if (!row) continue;
      for (let c = 0; c < row.length; c++) {
        if (row[c] === "1") {
          const px = ox + c * sc;
          const py = topY + r * sc;
          vCtx.fillRect(px - 1, py, sc + 2, sc);
          vCtx.fillRect(px, py - 1, sc, sc + 2);
          vCtx.fillRect(px + 1, py + 1, sc, sc);
        }
      }
    }
    ox += ((g[0]?.length ?? 3) + 1) * sc;
  }

  ox = curX;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i] ?? "";
    const g = PX_GLYPH_5[ch];
    if (!g) {
      ox += 4 * sc;
      continue;
    }
    for (let r = 0; r < 5; r++) {
      const row = g[r];
      if (!row) continue;
      for (let c = 0; c < row.length; c++) {
        if (row[c] === "1") {
          vCtx.fillStyle = r <= 1 ? hiCol : midCol;
          vCtx.fillRect(ox + c * sc, topY + r * sc, sc, sc);
        }
      }
    }
    ox += ((g[0]?.length ?? 3) + 1) * sc;
  }
}

export function drawPixelSeal(
  vCtx: CanvasRenderingContext2D,
  label: string,
  cx: number,
  cy: number,
  prog: number,
  pal: Hd2dPalette,
  tone: ToneRamp,
): void {
  if (prog <= 0) return;
  const p = clamp(prog, 0, 1);
  const tw = measurePixelText(label, 1) + 10;
  const th = 11;
  const bx = Math.round(cx - tw / 2);
  const by = Math.round(cy - th / 2 - (1 - easeOutCubic(Math.min(1, p * 2.5))) * 4);
  vCtx.fillStyle = pal.K0;
  vCtx.fillRect(bx - 1, by - 1, tw + 2, th + 2);
  vCtx.fillStyle = pal.K1;
  vCtx.fillRect(bx, by, tw, th);
  vCtx.fillStyle = tone.mid;
  vCtx.fillRect(bx, by, tw, 1);
  vCtx.fillRect(bx, by + th - 1, tw, 1);
  vCtx.fillRect(bx, by, 2, th);
  vCtx.fillRect(bx + tw - 2, by, 2, th);
  vCtx.fillStyle = pal.K0;
  vCtx.fillRect(bx + 2, by + 1, tw - 4, th - 2);
  drawPixelText(vCtx, label, cx, by + 5.5, pal.K3, tone.hi, pal.K0, 1, "center");
}
