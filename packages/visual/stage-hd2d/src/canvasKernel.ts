import {
  BAYER_4X4,
  BUILTIN_PALETTES,
  PORTRAIT_BEAST_RAMPS,
  PORTRAIT_HAIR_RAMPS,
  PORTRAIT_SKIN_RAMPS,
  PX_GLYPH_5,
  PX_ICON_5,
  WEAPON_ICONS_16,
  clamp,
  clampToSafeBox,
  classifyWeaponIcon,
  computeStageMetrics,
  createPaletteRegistry,
  easeInQuad,
  easeOutCubic,
  easeOutExpo,
  easeOutQuad,
  getTone,
  hash32,
  hexToRgbaString,
  isRecord,
  lerp,
  makeRng,
  measurePixelText,
  mixHex,
  resolveDioramaTheme,
} from "@mvu/pixel-core";
import type {
  AtmoKey,
  BiomeKey,
  Hd2dPalette,
  ToneRamp,
} from "@mvu/pixel-core";
import type {
  BeveledCardOpts,
  PerfTier,
  PixelDieOpts,
  PortraitDrawOpts,
  PortraitGenes,
  RenderGridRleOpts,
  SegmentedBarOpts,
  StageCanvasKernel,
  StageKernelPrefs,
} from "./types.js";

const MAX_BG_CACHE = 8;

function drawSoftEllipseGlow(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  hex: string,
  maxAlpha: number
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

export function createStageCanvasKernel(
  initialPrefs?: Partial<StageKernelPrefs>,
  hostDoc?: Document | null
): StageCanvasKernel {
  const doc: Document | null =
    hostDoc !== undefined
      ? hostDoc
      : typeof document !== "undefined"
        ? document
        : null;

  const prefs: StageKernelPrefs = {
    paletteId: initialPrefs?.paletteId ?? "octopath_hd2d",
    perfTier: initialPrefs?.perfTier ?? "high",
    theaterAutoPlay: initialPrefs?.theaterAutoPlay ?? true,
    reduceMotion: initialPrefs?.reduceMotion ?? false,
    highContrast: initialPrefs?.highContrast ?? false,
  };

  const paletteRegistry = createPaletteRegistry(prefs.paletteId);

  const patCvCache = new Map<string, HTMLCanvasElement>();
  let ctxPatCache = new WeakMap<CanvasRenderingContext2D, Map<string, CanvasPattern>>();
  const gridPool = new Map<string, Uint8Array>();
  const bgCache = new Map<string, HTMLCanvasElement>();
  let rimBufA: HTMLCanvasElement | null = null;
  let rimBufB: HTMLCanvasElement | null = null;

  function createOffscreen(w: number, h: number): HTMLCanvasElement | null {
    if (!doc) return null;
    const c = doc.createElement("canvas");
    c.width = Math.max(1, Math.round(w));
    c.height = Math.max(1, Math.round(h));
    return c;
  }

  function releaseCanvas(c: HTMLCanvasElement | null | undefined): void {
    if (!c) return;
    try {
      c.width = 0;
      c.height = 0;
    } catch {
      // Ignore detached canvas cleanup errors
    }
  }

  function clearPatternCache(): void {
    for (const cv of patCvCache.values()) releaseCanvas(cv);
    patCvCache.clear();
    ctxPatCache = new WeakMap<CanvasRenderingContext2D, Map<string, CanvasPattern>>();
    releaseCanvas(rimBufA);
    releaseCanvas(rimBufB);
    rimBufA = null;
    rimBufB = null;
  }

  function clearBackdropCache(): void {
    for (const cv of bgCache.values()) releaseCanvas(cv);
    bgCache.clear();
  }

  function getPattern(
    ctx: CanvasRenderingContext2D,
    key: string,
    buildCv: () => HTMLCanvasElement | null
  ): CanvasPattern | null {
    let ctxMap = ctxPatCache.get(ctx);
    if (ctxMap && ctxMap.has(key)) {
      return ctxMap.get(key) ?? null;
    }
    let cv = patCvCache.get(key) ?? null;
    if (!cv) {
      if (patCvCache.size > 180) clearPatternCache();
      cv = buildCv();
      if (!cv) return null;
      patCvCache.set(key, cv);
    }
    if (!ctxMap) {
      ctxMap = new Map<string, CanvasPattern>();
      ctxPatCache.set(ctx, ctxMap);
    }
    const pat = ctx.createPattern(cv, "repeat");
    if (pat) ctxMap.set(key, pat);
    return pat;
  }

  function fillBayer(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    level: number,
    colorHex: string
  ): void {
    const iw = Math.round(w);
    const ih = Math.round(h);
    if (iw <= 0 || ih <= 0 || level <= 0) return;
    if (level >= 16) {
      ctx.fillStyle = colorHex;
      ctx.fillRect(Math.round(x), Math.round(y), iw, ih);
      return;
    }
    const lv = clamp(Math.round(level), 1, 15);
    const pat = getPattern(ctx, `b|${lv}|${colorHex}`, () => {
      const cv = createOffscreen(4, 4);
      if (!cv) return null;
      const p = cv.getContext("2d");
      if (!p) return null;
      p.fillStyle = colorHex;
      for (let py = 0; py < 4; py++) {
        const row = BAYER_4X4[py];
        if (!row) continue;
        for (let px = 0; px < 4; px++) {
          if ((row[px] ?? 16) < lv) p.fillRect(px, py, 1, 1);
        }
      }
      return cv;
    });
    if (pat) {
      ctx.fillStyle = pat;
      ctx.fillRect(Math.round(x), Math.round(y), iw, ih);
    }
  }

  function fillBayerBand(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    lvTop: number,
    lvBot: number,
    colorHex: string,
    bands = 5
  ): void {
    const ix = Math.round(x);
    const iy = Math.round(y);
    const iw = Math.round(w);
    const ih = Math.round(h);
    if (iw <= 0 || ih <= 0) return;
    const cnt = Math.max(2, bands);
    for (let i = 0; i < cnt; i++) {
      const lv = Math.round(lvTop + (lvBot - lvTop) * (i / (cnt - 1)));
      if (lv <= 0) continue;
      const y0 = iy + Math.floor((i * ih) / cnt);
      const y1 = iy + Math.floor(((i + 1) * ih) / cnt);
      fillBayer(ctx, ix, y0, iw, Math.max(1, y1 - y0), lv, colorHex);
    }
  }

  function fillHatch(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    step: number,
    colorHex: string,
    reverse = false
  ): void {
    const iw = Math.round(w);
    const ih = Math.round(h);
    if (iw <= 0 || ih <= 0) return;
    const st = clamp(Math.round(step), 2, 8);
    const pat = getPattern(ctx, `h|${st}|${reverse ? 1 : 0}|${colorHex}`, () => {
      const cv = createOffscreen(st, st);
      if (!cv) return null;
      const p = cv.getContext("2d");
      if (!p) return null;
      p.fillStyle = colorHex;
      for (let i = 0; i < st; i++) {
        p.fillRect(reverse ? i : st - 1 - i, i, 1, 1);
      }
      return cv;
    });
    if (pat) {
      ctx.fillStyle = pat;
      ctx.fillRect(Math.round(x), Math.round(y), iw, ih);
    }
  }

  function acquireGrid(w: number, h: number): Uint8Array {
    const key = `${w}x${h}`;
    let buf = gridPool.get(key);
    if (!buf) {
      buf = new Uint8Array(w * h);
      gridPool.set(key, buf);
    } else {
      buf.fill(0);
    }
    return buf;
  }

  function renderGridRLE(
    vCtx: CanvasRenderingContext2D,
    buf: Uint8Array,
    gw: number,
    gh: number,
    ox: number,
    oy: number,
    flipX: boolean,
    lut: readonly (string | null)[],
    pal: Hd2dPalette,
    opts: RenderGridRleOpts = {}
  ): void {
    const rx = Math.round(ox);
    const ry = Math.round(oy);
    const ditherLv = typeof opts.ditherLv === "number" ? opts.ditherLv : 16;
    const hitFlash = Boolean(opts.hitFlash);
    const outline = opts.outline !== false;
    const outlineCol = opts.outlineHex || pal.OUTLINE.ink || pal.K0;

    if (outline && ditherLv >= 16 && !hitFlash) {
      vCtx.fillStyle = outlineCol;
      for (let y = 0; y < gh; y++) {
        const rowOff = y * gw;
        let runStart = -1;
        let runLen = 0;
        for (let sx = 0; sx < gw; sx++) {
          const x = flipX ? gw - 1 - sx : sx;
          let near = false;
          if (buf[rowOff + x] === 0) {
            near =
              (y > 0 && (buf[rowOff - gw + x] ?? 0) > 0) ||
              (y + 1 < gh && (buf[rowOff + gw + x] ?? 0) > 0) ||
              (x > 0 && (buf[rowOff + x - 1] ?? 0) > 0) ||
              (x + 1 < gw && (buf[rowOff + x + 1] ?? 0) > 0);
          }
          if (near) {
            if (runLen === 0) runStart = sx;
            runLen++;
          } else if (runLen > 0) {
            vCtx.fillRect(rx + runStart, ry + y, runLen, 1);
            runLen = 0;
          }
        }
        if (runLen > 0) vCtx.fillRect(rx + runStart, ry + y, runLen, 1);
      }
    }

    for (let y = 0; y < gh; y++) {
      const py = ry + y;
      const rowOff = y * gw;
      const bRow = ditherLv < 16 ? BAYER_4X4[((py % 4) + 4) % 4] : null;
      let runCol: string | null = null;
      let runStart = 0;
      let runLen = 0;
      const flush = (): void => {
        if (runCol && runLen > 0) {
          vCtx.fillStyle = runCol;
          vCtx.fillRect(rx + runStart, py, runLen, 1);
        }
        runCol = null;
        runLen = 0;
      };
      for (let sx = 0; sx < gw; sx++) {
        const x = flipX ? gw - 1 - sx : sx;
        const v = buf[rowOff + x] ?? 0;
        let col: string | null = null;
        if (v !== 0) {
          if (ditherLv < 16 && bRow) {
            if ((bRow[(((rx + sx) % 4) + 4) % 4] ?? 16) < ditherLv) {
              const baseCol = lut[v] || pal.K2;
              col = ditherLv > 7 ? baseCol : mixHex(baseCol, pal.K1, 0.48);
            }
          } else {
            col = hitFlash ? opts.flashHex || pal.K3 : lut[v] || pal.K3;
          }
        }
        if (col === runCol) {
          if (col) runLen++;
        } else {
          flush();
          if (col) {
            runCol = col;
            runStart = sx;
            runLen = 1;
          }
        }
      }
      flush();
    }
  }

  function drawPxLine(
    ctx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    colorHex: string,
    size = 1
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

  function drawCenteredPxLine(
    ctx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    colorHex: string,
    size = 1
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

  function drawJaggedLine(
    ctx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    segments: number,
    jitter: number,
    seed: number,
    colorHex: string,
    size = 1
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

  function drawPixelSpark(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    col: string,
    inkHex: string | null = null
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

  function drawSolidDiamond(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    pal: Hd2dPalette,
    hiCol: string,
    midCol: string,
    coreCol: string | null = null
  ): void {
    const ix = Math.round(cx);
    const iy = Math.round(cy);
    const rad = Math.max(1, Math.round(r));
    for (let dy = -rad; dy <= rad; dy++) {
      const sp = rad - Math.abs(dy);
      ctx.fillStyle = pal.K0;
      ctx.fillRect(ix - sp - 1, iy + dy, sp * 2 + 3, 1);
      ctx.fillStyle =
        coreCol && Math.abs(dy) < rad * 0.5
          ? coreCol
          : dy <= 0
            ? hiCol
            : midCol || hiCol;
      ctx.fillRect(ix - sp, iy + dy, sp * 2 + 1, 1);
    }
  }

  function drawDitheredCloud(
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    radius: number,
    density: number,
    colHi: string,
    colMid: string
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

  function drawWith1pxRim(
    vCtx: CanvasRenderingContext2D,
    rimCol: string,
    drawFn: (ctx: CanvasRenderingContext2D) => void
  ): void {
    const cv = vCtx.canvas;
    if (!cv || !cv.width || !cv.height || !doc) {
      drawFn(vCtx);
      return;
    }
    const w = cv.width;
    const h = cv.height;
    if (!rimBufA || rimBufA.width !== w || rimBufA.height !== h) {
      releaseCanvas(rimBufA);
      releaseCanvas(rimBufB);
      rimBufA = createOffscreen(w, h);
      rimBufB = createOffscreen(w, h);
    }
    if (!rimBufA || !rimBufB) {
      drawFn(vCtx);
      return;
    }
    const ctxA = rimBufA.getContext("2d");
    const ctxB = rimBufB.getContext("2d");
    if (!ctxA || !ctxB) {
      drawFn(vCtx);
      return;
    }
    ctxA.clearRect(0, 0, w, h);
    ctxA.imageSmoothingEnabled = false;
    drawFn(ctxA);

    ctxB.globalCompositeOperation = "source-over";
    ctxB.clearRect(0, 0, w, h);
    ctxB.imageSmoothingEnabled = false;
    ctxB.drawImage(rimBufA, 0, 0);
    ctxB.globalCompositeOperation = "source-in";
    ctxB.fillStyle = rimCol;
    ctxB.fillRect(0, 0, w, h);
    ctxB.globalCompositeOperation = "source-over";

    vCtx.drawImage(rimBufB, -1, 0);
    vCtx.drawImage(rimBufB, 1, 0);
    vCtx.drawImage(rimBufB, 0, -1);
    vCtx.drawImage(rimBufB, 0, 1);
    vCtx.drawImage(rimBufA, 0, 0);
  }

  function drawShockRing(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    maxRx: number,
    maxRy: number,
    prog: number,
    pal: Hd2dPalette,
    tone: ToneRamp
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

  function drawMatrix16(
    ctx: CanvasRenderingContext2D,
    iconKey: string,
    x: number,
    y: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    scale = 1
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

  function drawComicText(
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    fillCol: string,
    outlineCol: string,
    align: CanvasTextAlign = "center",
    font = '800 10px "JetBrains Mono","PingFang SC",monospace',
    strokePx = 2.6,
    maxW: number | null = null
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

  function drawCornerBadge(
    ctx: CanvasRenderingContext2D,
    text: string,
    pal: Hd2dPalette,
    tone: ToneRamp | null = null,
    maxW: number | null = null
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

  function drawPixelIcon5(
    vCtx: CanvasRenderingContext2D,
    iconKey: string,
    x: number,
    y: number,
    hiCol: string,
    midCol: string,
    inkCol: string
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

  function drawPixelText(
    vCtx: CanvasRenderingContext2D,
    text: string,
    cx: number,
    cy: number,
    hiCol: string,
    midCol: string,
    inkCol: string,
    scale = 1,
    align: "left" | "center" | "right" = "center"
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

  function drawPixelSeal(
    vCtx: CanvasRenderingContext2D,
    label: string,
    cx: number,
    cy: number,
    prog: number,
    pal: Hd2dPalette,
    tone: ToneRamp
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

  function getBakedBg(
    vw: number,
    vh: number,
    biome: BiomeKey | string,
    atmo: AtmoKey | string,
    indoor: boolean,
    seed: number,
    pal: Hd2dPalette,
    paletteId?: string
  ): HTMLCanvasElement | null {
    const normPalId = paletteRegistry.normalizePaletteId(paletteId || prefs.paletteId);
    const key = `${normPalId}|${biome}|${atmo}|${indoor ? "in" : "out"}|${seed & 255}|${vw}x${vh}`;
    const cached = bgCache.get(key);
    if (cached) {
      bgCache.delete(key);
      bgCache.set(key, cached);
      return cached;
    }
    const cv = createOffscreen(vw, vh);
    if (!cv) return null;
    const ctx = cv.getContext("2d", { alpha: false });
    if (!ctx) return null;
    ctx.imageSmoothingEnabled = false;

    const rng = makeRng(seed ^ 0x4b1d99);
    const resolved = resolveDioramaTheme(pal, biome, atmo);
    const { atmoKey, biomeKey, atmo: a, biome: b } = resolved;
    const tintWeight =
      atmoKey === "night" ? 0.46 : atmoKey === "war" ? 0.34 : atmoKey === "dusk" ? 0.24 : 0.08;
    const tintTarget =
      atmoKey === "night"
        ? a.skyMid
        : atmoKey === "war"
          ? a.skyMid
          : atmoKey === "dusk"
            ? a.skyLow
            : a.skyGlow;
    const gTintTarget = a.groundTint || a.skyMid;
    const gWeight =
      atmoKey === "night" ? 0.48 : atmoKey === "war" ? 0.36 : atmoKey === "dusk" ? 0.24 : 0.12;
    const litAccent = atmoKey === "night" ? 0.26 : atmoKey === "war" ? 0.2 : 0.08;
    const theme = {
      midDark: mixHex(b.midDark, tintTarget, tintWeight),
      midBase: mixHex(b.midBase, tintTarget, tintWeight),
      midHi: mixHex(
        b.midHi,
        atmoKey === "day" ? a.skyGlow : tintTarget,
        atmoKey === "day" ? 0.14 : tintWeight * 0.85
      ),
      accent: mixHex(b.accent, tintTarget, litAccent),
      accentHi: mixHex(b.accentHi, a.skyGlow, atmoKey === "night" ? 0.16 : 0.22),
      groundA: mixHex(b.groundA, gTintTarget, gWeight),
      groundB: mixHex(b.groundB, gTintTarget, gWeight),
      groundLine: mixHex(b.groundLine, a.vigTint || pal.K0, atmoKey === "night" ? 0.55 : 0.35),
      groundHi: mixHex(
        b.groundHi,
        atmoKey === "day" ? a.skyGlow : tintTarget,
        atmoKey === "day" ? 0.22 : gWeight * 0.7
      ),
    };
    const horizonY = Math.round(vh * 0.44);
    const inkCol = pal.OUTLINE.ink || pal.K0;
    const warmLights: Array<{ x: number; rx: number; ry: number; alpha: number }> = [];
    const isWarmLitAtmo = atmoKey === "night" || atmoKey === "dusk" || atmoKey === "war";
    let moonX = Math.round(vw * 0.74);

    if (indoor) {
      const wallTop = mixHex(theme.midDark, a.vigTint || inkCol, 0.48);
      const wallBot = mixHex(theme.midBase, a.vigTint || inkCol, 0.36);
      ctx.fillStyle = wallTop;
      ctx.fillRect(0, 0, vw, horizonY);
      fillBayerBand(ctx, 0, 4, vw, horizonY - 4, 2, 12, wallBot, 5);
      ctx.fillStyle = inkCol;
      ctx.fillRect(0, 0, vw, 5);
      ctx.fillStyle = theme.midBase;
      ctx.fillRect(0, 1, vw, 3);
      ctx.fillStyle = theme.midHi;
      ctx.fillRect(0, 4, vw, 1);
      const colStep = Math.max(30, Math.round(vw / Math.max(4, Math.round(vw / 40))));
      for (let cx = Math.round(colStep * 0.45); cx < vw; cx += colStep) {
        const midX = cx + (colStep >> 1);
        if (midX < vw - 8) {
          const winH = Math.max(10, Math.round(horizonY * 0.56));
          const winY = Math.max(7, horizonY - winH - 3);
          ctx.fillStyle = inkCol;
          ctx.fillRect(midX - 6, winY - 1, 12, winH + 2);
          ctx.fillStyle = mixHex(a.skyMid, a.skyGlow, 0.35);
          ctx.fillRect(midX - 5, winY + 1, 10, winH - 1);
          ctx.fillStyle = a.skyGlow;
          ctx.fillRect(midX - 4, winY + 2, 8, Math.max(2, Math.round(winH * 0.35)));
          ctx.fillStyle = theme.midDark;
          ctx.fillRect(midX, winY, 1, winH);
          ctx.fillRect(midX - 5, winY + Math.round(winH * 0.48), 10, 1);
          const ty = Math.min(horizonY - 6, winY + winH - 3);
          drawSoftEllipseGlow(ctx, midX, ty, 10, 7, a.light, 0.24);
          ctx.fillStyle = inkCol;
          ctx.fillRect(midX - 1, ty + 2, 3, 4);
          ctx.fillStyle = a.light;
          ctx.fillRect(midX - 2, ty - 1, 5, 3);
          ctx.fillStyle = a.lightCore;
          ctx.fillRect(midX - 1, ty - 2, 3, 2);
          warmLights.push({ x: midX, rx: 15, ry: 6, alpha: 0.22 });
        }
        ctx.fillStyle = inkCol;
        ctx.fillRect(cx - 5, 4, 10, horizonY - 4);
        ctx.fillStyle = theme.midDark;
        ctx.fillRect(cx - 4, 5, 8, horizonY - 5);
        ctx.fillStyle = theme.midBase;
        ctx.fillRect(cx - 3, 5, 5, horizonY - 5);
        ctx.fillStyle = theme.midHi;
        ctx.fillRect(cx - 3, 5, 2, horizonY - 5);
        ctx.fillStyle = theme.midHi;
        ctx.fillRect(cx - 5, 6, 10, 2);
        ctx.fillStyle = theme.midBase;
        ctx.fillRect(cx - 5, horizonY - 4, 10, 3);
      }
    } else {
      const band1 = Math.max(4, Math.round(horizonY * 0.36));
      const band2 = Math.max(4, Math.round(horizonY * 0.72));
      ctx.fillStyle = a.skyTop;
      ctx.fillRect(0, 0, vw, horizonY);
      fillBayerBand(ctx, 0, Math.max(0, band1 - 4), vw, Math.max(6, band2 - band1 + 6), 2, 15, a.skyMid, 6);
      ctx.fillStyle = a.skyMid;
      ctx.fillRect(0, band2, vw, Math.max(1, horizonY - band2));
      fillBayerBand(ctx, 0, Math.max(2, band2 - 5), vw, Math.max(6, horizonY - band2 + 5), 2, 15, a.skyLow, 6);
      fillBayerBand(
        ctx,
        0,
        Math.max(4, horizonY - Math.round(horizonY * 0.34)),
        vw,
        Math.max(4, Math.round(horizonY * 0.34)),
        1,
        10,
        a.skyGlow,
        5
      );

      if (atmoKey === "night") {
        const starCount = Math.max(14, Math.round(vw * 0.09));
        for (let s = 0; s < starCount; s++) {
          const sx = (s * 41 + (seed % 53) * 3) % vw;
          const sy = 2 + ((s * 17 + (seed % 19) * 5) % Math.max(4, horizonY - 10));
          ctx.fillStyle = s % 5 === 0 ? a.lightCore : s % 2 === 0 ? a.farRim : a.cloudHi;
          ctx.fillRect(sx, sy, 1, 1);
        }
        moonX = Math.round(vw * (0.74 + ((seed % 11) - 5) * 0.015));
        const my = Math.max(6, Math.round(horizonY * 0.28));
        drawSoftEllipseGlow(ctx, moonX, my, 12, 9, a.farRim, 0.22);
        ctx.fillStyle = a.lightCore;
        ctx.fillRect(moonX - 2, my - 3, 5, 6);
        ctx.fillRect(moonX - 3, my - 2, 7, 4);
        ctx.fillStyle = a.skyTop;
        ctx.fillRect(moonX, my - 3, 4, 5);
        ctx.fillRect(moonX + 1, my - 2, 3, 3);
      } else if (atmoKey === "day" || atmoKey === "dusk") {
        const cloudCnt = Math.max(3, Math.round(vw / 68));
        for (let c = 0; c < cloudCnt; c++) {
          const cx = Math.round(((c + 0.35 + rng() * 0.3) / cloudCnt) * vw);
          const cy = Math.max(4, Math.round(horizonY * (0.2 + rng() * 0.34)));
          const cw = 16 + Math.floor(rng() * 16);
          const ch = 4 + Math.floor(rng() * 3);
          ctx.fillStyle = a.cloudLo;
          ctx.fillRect(cx - (cw >> 1), cy + 1, cw, ch);
          ctx.fillStyle = a.cloudHi;
          ctx.fillRect(cx - (cw >> 1) + 2, cy, cw - 4, Math.max(2, ch - 1));
          ctx.fillRect(cx - (cw >> 2), cy - 2, Math.max(6, cw >> 1), 3);
        }
        if (atmoKey === "dusk") {
          const sx = Math.round(vw * 0.72);
          const sy = Math.max(8, horizonY - 8);
          drawSoftEllipseGlow(ctx, sx, sy, 18, 9, a.skyGlow, 0.26);
          ctx.fillStyle = a.lightCore;
          ctx.fillRect(sx - 4, sy - 3, 8, 5);
        }
      } else if (atmoKey === "war") {
        for (let c = 0; c < 4; c++) {
          const cx = Math.round(((c + 0.25) / 4) * vw + (rng() - 0.5) * 14);
          const cy = Math.max(5, Math.round(horizonY * (0.24 + rng() * 0.34)));
          const cw = 20 + Math.floor(rng() * 14);
          drawSoftEllipseGlow(ctx, cx, cy + 3, cw >> 1, 5, a.cloudLo, 0.42);
          drawSoftEllipseGlow(ctx, cx + 2, cy + 5, (cw >> 1) - 3, 3, a.cloudHi, 0.25);
        }
      }

      const p1 = (seed % 17) * 0.37;
      const p2 = (seed % 23) * 0.29;
      const far1Max = Math.max(7, Math.round(horizonY * 0.48));
      const far2Max = Math.max(5, Math.round(horizonY * 0.32));
      for (let x = 0; x < vw; x++) {
        const nx = x / Math.max(1, vw);
        const ridge1 =
          Math.sin(nx * 6.2 + p1) * 0.45 +
          Math.sin(nx * 14.5 + p1 * 1.7) * 0.32 +
          Math.cos(nx * 23.0 + p2) * 0.16;
        const h1 = Math.max(3, Math.round((0.48 + ridge1 * 0.42) * far1Max));
        const y1 = horizonY - h1;
        ctx.fillStyle = a.far1;
        ctx.fillRect(x, y1, 1, h1);
        if ((x & 1) === 0 && h1 > 5) {
          ctx.fillStyle = a.farRim;
          ctx.fillRect(x, y1, 1, 1);
        }
        const ridge2 = Math.sin(nx * 8.4 + p2 + 1.2) * 0.45 + Math.cos(nx * 19.0 + p1) * 0.35;
        const h2 = Math.max(2, Math.round((0.44 + ridge2 * 0.44) * far2Max));
        const y2 = horizonY - h2;
        ctx.fillStyle = a.far2;
        ctx.fillRect(x, y2, 1, h2);
      }
      ctx.fillStyle = hexToRgbaString(a.haze, 0.14);
      ctx.fillRect(0, Math.max(0, horizonY - 8), vw, 8);
      ctx.fillStyle = hexToRgbaString(a.haze, 0.2);
      ctx.fillRect(0, Math.max(0, horizonY - 4), vw, 4);

      const propCnt =
        biomeKey === "forest"
          ? Math.max(9, Math.min(16, Math.round(vw / 18)))
          : Math.max(5, Math.min(10, Math.round(vw / 28)));
      if (biomeKey === "forest") {
        for (let x = 0; x < vw; x += 4) {
          const bh = 4 + ((x * 7 + seed) % 5);
          ctx.fillStyle = theme.midDark;
          ctx.fillRect(x, horizonY - bh, 5, bh);
          ctx.fillStyle = theme.midBase;
          ctx.fillRect(x, horizonY - bh, 3, Math.max(2, bh - 2));
        }
      }
      for (let i = 0; i < propCnt; i++) {
        const px = Math.round(
          ((i + 0.5) / propCnt) * vw + (rng() - 0.5) * (biomeKey === "forest" ? 7 : 10)
        );
        const ph = Math.max(
          10,
          Math.round(
            horizonY * (biomeKey === "forest" ? 0.44 + rng() * 0.38 : 0.34 + rng() * 0.4)
          )
        );
        if (biomeKey === "town") {
          const bw = 13 + Math.floor(rng() * 8);
          const x0 = px - (bw >> 1);
          const y0 = horizonY - ph;
          ctx.fillStyle = theme.midDark;
          ctx.fillRect(x0 - 1, y0, bw + 2, ph);
          ctx.fillStyle = theme.midBase;
          ctx.fillRect(x0, y0, bw, ph);
          ctx.fillStyle = theme.midHi;
          ctx.fillRect(x0, y0, Math.max(2, Math.round(bw * 0.35)), ph);
          ctx.fillStyle = theme.midDark;
          ctx.fillRect(x0, y0 + Math.round(ph * 0.48), bw, 1);
          ctx.fillRect(x0 + (bw >> 1), y0, 1, ph);
          const roofH = Math.min(7, Math.max(4, Math.round(bw * 0.38)));
          for (let r = 0; r < roofH; r++) {
            const rw = Math.max(2, bw + 2 - r * 2);
            ctx.fillStyle = r < roofH - 1 ? theme.accent : theme.accentHi;
            ctx.fillRect(px - (rw >> 1), y0 - r, rw, 1);
            if (rw > 4) {
              ctx.fillStyle = theme.accentHi;
              ctx.fillRect(px - (rw >> 1), y0 - r, Math.max(2, rw >> 2), 1);
            }
          }
          for (let wy = y0 + 3; wy < horizonY - 3; wy += 5) {
            for (const wxOff of [-3, 2]) {
              const wx = px + wxOff;
              if (wx <= x0 || wx + 2 >= x0 + bw) continue;
              const lit = isWarmLitAtmo && ((i + wy) & 1) === 0;
              ctx.fillStyle = theme.midDark;
              ctx.fillRect(wx - 1, wy - 1, 4, 4);
              ctx.fillStyle = lit ? a.light : a.far2;
              ctx.fillRect(wx, wy, 2, 2);
              if (lit) {
                ctx.fillStyle = a.lightCore;
                ctx.fillRect(wx, wy, 1, 1);
              }
            }
          }
          if (i % 2 === 0) {
            const lx = x0 + bw + 2;
            if (lx < vw - 4) {
              ctx.fillStyle = inkCol;
              ctx.fillRect(lx, horizonY - 10, 1, 10);
              ctx.fillStyle = theme.midHi;
              ctx.fillRect(lx, horizonY - 10, 2, 1);
              if (isWarmLitAtmo) {
                drawSoftEllipseGlow(ctx, lx + 1, horizonY - 8, 9, 6, a.light, 0.25);
                ctx.fillStyle = a.light;
                ctx.fillRect(lx, horizonY - 9, 2, 2);
                ctx.fillStyle = a.lightCore;
                ctx.fillRect(lx, horizonY - 9, 1, 1);
                warmLights.push({ x: lx + 1, rx: 14, ry: 6, alpha: 0.22 });
              } else {
                ctx.fillStyle = a.light;
                ctx.fillRect(lx, horizonY - 9, 2, 2);
              }
            }
          }
        } else if (biomeKey === "forest") {
          const trunkH = Math.max(5, Math.round(ph * 0.28));
          const tiers = ph > 20 ? 5 : 4;
          ctx.fillStyle = theme.accent;
          ctx.fillRect(px - 1, horizonY - trunkH, 3, trunkH);
          ctx.fillStyle = theme.accentHi;
          ctx.fillRect(px - 1, horizonY - trunkH, 1, trunkH);
          for (let t = 0; t < tiers; t++) {
            const tw = Math.max(4, Math.round(18 - t * 3.1) + (i % 2) * 2);
            const ty = horizonY - trunkH - t * 4;
            const x0 = px - (tw >> 1);
            ctx.fillStyle = theme.midDark;
            ctx.fillRect(x0, ty - 3, tw, 4);
            ctx.fillStyle = theme.midBase;
            ctx.fillRect(x0 + 1, ty - 4, Math.max(2, tw - 2), 3);
            ctx.fillStyle = theme.midHi;
            ctx.fillRect(x0 + 1, ty - 4, Math.max(2, Math.round(tw * 0.44)), 2);
          }
          if (isWarmLitAtmo && (i === 2 || i === propCnt - 3)) {
            const fx = px + 4;
            if (fx > 10 && fx < vw - 10) {
              drawSoftEllipseGlow(ctx, fx, horizonY - 3, 13, 8, a.light, 0.28);
              ctx.fillStyle = theme.accent;
              ctx.fillRect(fx - 2, horizonY - 1, 5, 2);
              ctx.fillStyle = a.light;
              ctx.fillRect(fx - 2, horizonY - 4, 4, 3);
              ctx.fillStyle = a.lightCore;
              ctx.fillRect(fx - 1, horizonY - 5, 2, 3);
              warmLights.push({ x: fx, rx: 18, ry: 7, alpha: 0.26 });
            }
          }
        } else if (biomeKey === "mountain") {
          const halfBase = 10 + Math.floor(rng() * 8);
          for (let r = 0; r < ph; r++) {
            const frac = r / Math.max(1, ph);
            const rw = Math.max(2, Math.round(frac * halfBase * 2));
            const x0 = px - (rw >> 1);
            ctx.fillStyle = theme.midDark;
            ctx.fillRect(x0, horizonY - ph + r, rw, 1);
            const litW = Math.max(1, Math.round(rw * 0.48));
            ctx.fillStyle = frac < 0.38 ? theme.accentHi : theme.midBase;
            ctx.fillRect(x0, horizonY - ph + r, litW, 1);
            if (frac < 0.32 && rw > 3) {
              ctx.fillStyle = theme.accent;
              ctx.fillRect(x0 + litW, horizonY - ph + r, Math.max(1, Math.round(rw * 0.22)), 1);
            }
          }
          if (i % 2 === 1) {
            ctx.fillStyle = theme.midDark;
            ctx.fillRect(px - 5, horizonY - 4, 1, 4);
            ctx.fillRect(px + 4, horizonY - 4, 1, 4);
            ctx.fillStyle = theme.midHi;
            ctx.fillRect(px - 6, horizonY - 3, 12, 1);
          }
          if (isWarmLitAtmo && i === Math.floor(propCnt / 2)) {
            drawSoftEllipseGlow(ctx, px, horizonY - 3, 11, 7, a.light, 0.24);
            ctx.fillStyle = a.light;
            ctx.fillRect(px - 1, horizonY - 3, 3, 2);
            ctx.fillStyle = a.lightCore;
            ctx.fillRect(px, horizonY - 4, 1, 2);
            warmLights.push({ x: px, rx: 15, ry: 6, alpha: 0.22 });
          }
        } else if (biomeKey === "castle") {
          const bw = 16 + (i % 2) * 4;
          const x0 = px - (bw >> 1);
          const y0 = horizonY - ph;
          ctx.fillStyle = theme.midDark;
          ctx.fillRect(x0 - 1, y0, bw + 2, ph);
          ctx.fillStyle = theme.midBase;
          ctx.fillRect(x0, y0, bw, ph);
          ctx.fillStyle = theme.midHi;
          ctx.fillRect(x0, y0, 3, ph);
          ctx.fillRect(x0, y0, bw, 1);
          ctx.fillStyle = theme.midDark;
          for (let by = y0 + 4; by < horizonY - 1; by += 4) ctx.fillRect(x0, by, bw, 1);
          for (let mx = x0; mx < x0 + bw - 2; mx += 5) {
            ctx.fillStyle = theme.midBase;
            ctx.fillRect(mx, y0 - 3, 3, 3);
            ctx.fillStyle = theme.midHi;
            ctx.fillRect(mx, y0 - 3, 3, 1);
          }
          if (i % 2 === 0) {
            ctx.fillStyle = theme.accent;
            ctx.fillRect(px - 2, y0 + 3, 5, Math.min(9, ph - 4));
            ctx.fillStyle = theme.accentHi;
            ctx.fillRect(px - 1, y0 + 3, 2, Math.min(7, ph - 6));
          } else {
            const by = y0 - 3;
            ctx.fillStyle = inkCol;
            ctx.fillRect(px - 2, by, 5, 3);
            drawSoftEllipseGlow(ctx, px, by - 2, 11, 7, a.light, isWarmLitAtmo ? 0.28 : 0.14);
            ctx.fillStyle = a.light;
            ctx.fillRect(px - 1, by - 2, 3, 2);
            ctx.fillStyle = a.lightCore;
            ctx.fillRect(px, by - 3, 1, 2);
            warmLights.push({ x: px, rx: 16, ry: 6, alpha: isWarmLitAtmo ? 0.24 : 0.1 });
          }
        } else {
          const bw = 7 + (i % 3) * 2;
          const x0 = px - (bw >> 1);
          const y0 = horizonY - ph;
          ctx.fillStyle = theme.midDark;
          ctx.fillRect(x0 - 1, y0, bw + 2, ph);
          ctx.fillStyle = theme.midBase;
          ctx.fillRect(x0, y0, bw, ph);
          ctx.fillStyle = theme.midHi;
          ctx.fillRect(x0, y0, 2, ph);
          ctx.fillStyle = a.skyLow;
          ctx.fillRect(x0 + bw - 2, y0, 3, 2);
          ctx.fillStyle = theme.accent;
          ctx.fillRect(x0, y0 + 1, bw - 1, 2);
          ctx.fillRect(x0 + 1, y0 + 3, 2, Math.min(7, ph - 4));
          ctx.fillStyle = theme.accentHi;
          ctx.fillRect(x0, y0 + 1, Math.max(2, bw - 3), 1);
          ctx.fillStyle = theme.midHi;
          ctx.fillRect(x0 - 1, horizonY - 2, bw + 2, 2);
          if (isWarmLitAtmo && i % 3 === 1) {
            drawSoftEllipseGlow(ctx, px, horizonY - 4, 10, 6, a.light, 0.24);
            ctx.fillStyle = a.light;
            ctx.fillRect(px - 1, horizonY - 4, 2, 2);
            ctx.fillStyle = a.lightCore;
            ctx.fillRect(px, horizonY - 4, 1, 1);
            warmLights.push({ x: px, rx: 14, ry: 5, alpha: 0.2 });
          }
        }
      }
    }

    const floorH = vh - horizonY;
    ctx.fillStyle = theme.groundA;
    ctx.fillRect(0, horizonY, vw, floorH);
    fillBayerBand(
      ctx,
      0,
      horizonY + Math.round(floorH * 0.48),
      vw,
      Math.max(4, Math.round(floorH * 0.52)),
      2,
      10,
      theme.groundB,
      5
    );

    if (biomeKey === "forest" && !indoor) {
      const pathTopW = Math.round(vw * 0.42);
      const pathBotW = Math.round(vw * 0.72);
      const dirtCol = mixHex(theme.groundB, theme.accent, 0.22);
      const dirtEdge = mixHex(theme.groundA, theme.groundLine, 0.35);
      for (let dy = 1; dy < floorH - 2; dy++) {
        const t = dy / Math.max(1, floorH);
        const halfW = Math.round(lerp(pathTopW, pathBotW, t) * 0.5);
        const sway = Math.round(Math.sin(t * 2.8 + (seed & 7)) * 3);
        const px0 = Math.round(vw * 0.5 + sway - halfW);
        ctx.fillStyle = dirtEdge;
        ctx.fillRect(px0 - 1, horizonY + dy, halfW * 2 + 2, 1);
        ctx.fillStyle = dirtCol;
        ctx.fillRect(px0, horizonY + dy, halfW * 2, 1);
        if (dy % 4 === 0) {
          ctx.fillStyle = theme.groundHi;
          const gxL = Math.max(2, px0 - 8 - (dy % 7));
          const gxR = Math.min(vw - 6, px0 + halfW * 2 + 3 + (dy % 6));
          ctx.fillRect(gxL, horizonY + dy, 3, 1);
          ctx.fillRect(gxL + 1, horizonY + dy - 1, 1, 1);
          ctx.fillRect(gxR, horizonY + dy, 3, 1);
          ctx.fillRect(gxR + 1, horizonY + dy - 1, 1, 1);
        }
        if (dy % 6 === 2) {
          ctx.fillStyle = theme.groundLine;
          const rx = Math.round(px0 + ((dy * 19 + seed) % Math.max(8, halfW * 2 - 4)));
          ctx.fillRect(rx, horizonY + dy, 2, 1);
        }
      }
    } else if (biomeKey === "mountain" && !indoor) {
      for (let row = 0, ly = horizonY + 4; ly < vh - 3; row++, ly += 4 + row * 2) {
        ctx.fillStyle = theme.groundLine;
        ctx.fillRect(0, ly, vw, 1);
        for (let sx = (row * 13 + (seed % 11)) % 24; sx < vw; sx += 26) {
          ctx.fillStyle = hexToRgbaString(theme.groundHi, 0.36);
          ctx.fillRect(sx, ly + 1, 11, Math.min(2, vh - ly - 3));
          ctx.fillStyle = hexToRgbaString(theme.groundHi, 0.52);
          ctx.fillRect(sx + 2, ly + 1, 6, 1);
        }
      }
    } else {
      let step = 4;
      let rowIdx = 0;
      for (let ly = horizonY + 4; ly < vh - 3; ly += step) {
        const nextStep = Math.min(11, step + (rowIdx < 3 ? 2 : 1));
        ctx.fillStyle = theme.groundLine;
        ctx.fillRect(0, ly, vw, 1);
        if (ly + 1 < vh - 3) {
          ctx.fillStyle = hexToRgbaString(theme.groundHi, 0.24);
          ctx.fillRect(0, ly + 1, vw, 1);
        }
        const brickW = 14 + rowIdx * 5;
        const offset = rowIdx & 1 ? brickW >> 1 : 0;
        const bandH = Math.min(nextStep - 1, vh - 3 - ly);
        for (let bx = offset; bx < vw; bx += brickW) {
          ctx.fillStyle = theme.groundLine;
          ctx.fillRect(bx, ly + 1, 1, Math.max(1, bandH));
          if ((bx + rowIdx * 7 + seed) % 5 === 0 && bandH > 1) {
            ctx.fillStyle = hexToRgbaString(theme.groundHi, 0.16);
            ctx.fillRect(
              bx + 2,
              ly + 1,
              Math.min(brickW - 3, vw - bx - 2),
              Math.max(1, bandH - 1)
            );
          }
        }
        step = nextStep;
        rowIdx++;
      }
    }

    ctx.fillStyle = hexToRgbaString(a.haze, 0.22);
    ctx.fillRect(0, horizonY, vw, 2);
    ctx.fillStyle = hexToRgbaString(a.haze, 0.11);
    ctx.fillRect(0, horizonY + 2, vw, 3);

    for (const wl of warmLights) {
      drawSoftEllipseGlow(ctx, wl.x, horizonY + 5, wl.rx, wl.ry, a.light, wl.alpha);
      drawSoftEllipseGlow(
        ctx,
        wl.x,
        horizonY + 4,
        Math.max(4, Math.round(wl.rx * 0.45)),
        Math.max(2, Math.round(wl.ry * 0.45)),
        a.lightCore,
        wl.alpha * 0.85
      );
    }

    if (!indoor && a.beam) {
      ctx.save();
      const beamHex =
        atmoKey === "night" ? a.farRim : atmoKey === "war" ? a.light : a.skyGlow;
      const beamTopA = atmoKey === "day" ? 0.11 : atmoKey === "dusk" ? 0.11 : 0.08;
      const beamSpecs =
        atmoKey === "night"
          ? [{ x: moonX - 6, w: Math.max(12, Math.round(vw * 0.09)) }]
          : atmoKey === "day"
            ? [
                { x: Math.round(vw * 0.26), w: Math.max(11, Math.round(vw * 0.085)) },
                { x: Math.round(vw * 0.64), w: Math.max(12, Math.round(vw * 0.095)) },
              ]
            : [{ x: Math.round(vw * 0.62), w: Math.max(12, Math.round(vw * 0.1)) }];
      for (const bs of beamSpecs) {
        const grad = ctx.createLinearGradient(0, 0, 0, vh - 4);
        grad.addColorStop(0, hexToRgbaString(beamHex, beamTopA * 0.65));
        grad.addColorStop(0.45, hexToRgbaString(beamHex, beamTopA));
        grad.addColorStop(1, hexToRgbaString(beamHex, 0));
        const slant = Math.round(vh * 0.34);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(bs.x - 3, 0);
        ctx.lineTo(bs.x + bs.w + 3, 0);
        ctx.lineTo(bs.x + bs.w + 3 - slant, vh - 4);
        ctx.lineTo(bs.x - 3 - slant, vh - 4);
        ctx.closePath();
        ctx.fill();

        const gradCore = ctx.createLinearGradient(0, 0, 0, vh - 6);
        gradCore.addColorStop(0, hexToRgbaString(beamHex, beamTopA * 0.55));
        gradCore.addColorStop(0.4, hexToRgbaString(beamHex, beamTopA * 0.75));
        gradCore.addColorStop(1, hexToRgbaString(beamHex, 0));
        ctx.fillStyle = gradCore;
        ctx.beginPath();
        ctx.moveTo(bs.x + 2, 0);
        ctx.lineTo(bs.x + bs.w - 2, 0);
        ctx.lineTo(bs.x + bs.w - 2 - slant, vh - 6);
        ctx.lineTo(bs.x + 2 - slant, vh - 6);
        ctx.closePath();
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.fillStyle = theme.groundLine;
    ctx.fillRect(0, vh - 3, vw, 3);
    ctx.fillStyle = mixHex(theme.groundHi, theme.groundA, 0.5);
    ctx.fillRect(0, vh - 3, vw, 1);

    if (bgCache.size >= MAX_BG_CACHE) {
      const oldestKey = bgCache.keys().next().value;
      if (oldestKey !== undefined) {
        releaseCanvas(bgCache.get(oldestKey));
        bgCache.delete(oldestKey);
      }
    }
    bgCache.set(key, cv);
    return cv;
  }

  function drawWeather(
    vCtx: CanvasRenderingContext2D,
    vw: number,
    vh: number,
    weather: string,
    tSec: number,
    seed: number,
    pal: Hd2dPalette,
    perfTier?: PerfTier
  ): void {
    if (prefs.perfTier === "eco" || perfTier === "eco") return;
    const defaultPal = BUILTIN_PALETTES.octopath_hd2d;
    const ramps = pal.ELEM_RAMPS || defaultPal?.ELEM_RAMPS;
    if (!ramps) return;
    if (weather === "rain") {
      for (let i = 0; i < 16; i++) {
        const rx =
          (((i * 23 + (seed % 37) - Math.floor(tSec * 48)) % (vw + 12)) + (vw + 12)) %
            (vw + 12) -
          6;
        const ry = (i * 11 + Math.floor(tSec * 92)) % Math.max(1, vh - 6);
        drawPxLine(vCtx, rx, ry, rx - 3, ry + 5, i % 3 === 0 ? ramps.ice.hi : ramps.ice.mid, 1);
      }
    } else if (weather === "snow") {
      for (let i = 0; i < 16; i++) {
        const sx = Math.round((i * 29 + (seed % 31) + Math.sin(tSec * 3.0 + i) * 5) % vw);
        const sy = Math.round((i * 9 + tSec * 14) % Math.max(1, vh - 4));
        vCtx.fillStyle = i % 3 === 0 ? ramps.ice.core : ramps.ice.hi;
        vCtx.fillRect(sx < 0 ? sx + vw : sx, sy, 1, 1);
      }
    } else if (weather === "embers") {
      for (let i = 0; i < 14; i++) {
        const ex = Math.round((i * 31 + (seed % 29) + Math.sin(tSec * 3.8 + i) * 5) % vw);
        const ey = Math.round(vh - 3 - ((i * 11 + tSec * 20) % Math.max(1, vh - 4)));
        const rx = ex < 0 ? ex + vw : ex;
        vCtx.fillStyle =
          i % 3 === 0 ? ramps.fire.core : i % 2 === 0 ? ramps.fire.hi : ramps.fire.mid;
        vCtx.fillRect(rx, ey, 1, 1);
      }
    } else if (weather === "fog") {
      fillBayer(vCtx, 0, Math.round(vh * 0.42) - 4, vw, 10, 3, pal.K2);
      fillBayer(vCtx, 0, vh - 16, vw, 13, 3, pal.K2);
    } else {
      for (let i = 0; i < 10; i++) {
        const mx = Math.round(
          (i * 37 + (seed % 19) + Math.sin(tSec * 1.4 + i) * 4 + tSec * 5) % vw
        );
        const my = Math.round(vh - 5 - ((i * 13 + tSec * 7) % Math.max(8, vh - 8)));
        vCtx.fillStyle = i % 3 === 0 ? ramps.holy.hi : pal.K3;
        vCtx.fillRect(mx < 0 ? mx + vw : mx, my, 1, 1);
      }
    }
  }

  function drawPortrait20(
    vCtx: CanvasRenderingContext2D,
    pGenes: PortraitGenes | null | undefined,
    ox: number,
    oy: number,
    flipX: boolean,
    pal: Hd2dPalette,
    tone: ToneRamp | null | undefined,
    opts?: PortraitDrawOpts,
    archetype = "human"
  ): void {
    const g = acquireGrid(20, 20);
    const put = (x: number, y: number, v: number): void => {
      const ix = Math.round(x);
      const iy = Math.round(y);
      if (ix >= 1 && ix <= 18 && iy >= 1 && iy <= 18) g[iy * 20 + ix] = v;
    };
    const fill = (x: number, y: number, w: number, h: number, v: number): void => {
      for (let dy = 0; dy < h; dy++) {
        for (let dx = 0; dx < w; dx++) put(x + dx, y + dy, v);
      }
    };
    const genes: PortraitGenes = pGenes || { shoulder: 0, head: 0, glint: 0, prop: 0 };
    const o: PortraitDrawOpts = opts || {};
    const t = tone || pal.GOLD;
    const ramps = pal.ELEM_RAMPS;
    const outSet = pal.OUTLINE;
    const eyeInk = "#251a36";
    const glintHi = o.glintPulse ? "#fffdf5" : t.hi || pal.K3;
    const gHash =
      ((genes.shoulder || 0) * 13 +
        (genes.head || 0) * 7 +
        (genes.glint || 0) * 5 +
        (genes.prop || 0) * 3) >>>
      0;

    if (archetype === "slime") {
      const sq = o.breath ? 1 : 0;
      const slimeRamp =
        gHash % 3 === 0 ? ramps.poison : gHash % 3 === 1 ? ramps.ice : ramps.void;
      const lut = [
        null,
        slimeRamp.hi,
        slimeRamp.mid,
        slimeRamp.dark,
        slimeRamp.outline,
        slimeRamp.core,
        t.mid,
        t.hi,
        eyeInk,
      ];
      fill(3, 14 + sq, 14, 4 - sq, 3);
      fill(4, 10 + sq, 12, 7 - sq, 2);
      fill(5, 7 + sq, 10, 8 - sq, 2);
      fill(7, 5 + sq, 6, 3, 1);
      fill(5, 8 + sq, 9, 4, 1);
      fill(4, 15 + sq, 12, 2 - Math.min(1, sq), 3);
      fill(4, 12 + sq, 3, 4 - sq, 3);
      fill(6, 7 + sq, 2, 2, 5);
      put(8, 6 + sq, 5);
      fill(9, 10 + sq, 4, 4, 6);
      fill(10, 11 + sq, 2, 2, 7);
      fill(13, 10 + sq, 1, 2, 8);
      put(13, 10 + sq, 5);
      fill(15, 10 + sq, 1, 2, 8);
      renderGridRLE(vCtx, g, 20, 20, ox, oy, flipX, lut, pal, {
        ditherLv: o.ditherLv,
        hitFlash: o.hitFlash,
        outline: true,
        outlineHex: slimeRamp.outline || outSet.moss,
      });
      return;
    }

    if (archetype === "spirit") {
      const fl = o.breath ? -1 : 0;
      const spRamp = gHash % 3 === 0 ? ramps.void : gHash % 3 === 1 ? ramps.ice : ramps.holy;
      const lut = [null, spRamp.hi, spRamp.mid, spRamp.dark, eyeInk, spRamp.core, t.hi, t.mid];
      fill(6, 4 + fl, 8, 9, 3);
      fill(7, 3 + fl, 6, 3, 1);
      fill(6, 5 + fl, 8, 6, 2);
      fill(10, 4 + fl, 4, 5, 1);
      fill(5, 11 + fl, 10, 5, 3);
      fill(7, 11 + fl, 7, 4, 2);
      fill(10, 12 + fl, 4, 2, 1);
      fill(5, 15, 2, 3, 2);
      fill(9, 15, 2, 4, 1);
      fill(13, 15, 2, 3, 2);
      fill(7, 7 + fl, 6, 4, 4);
      put(8, 8 + fl, 5);
      put(9, 8 + fl, 6);
      put(11, 8 + fl, 5);
      put(12, 8 + fl, 6);
      put(10, 6 + fl, 7);
      renderGridRLE(vCtx, g, 20, 20, ox, oy, flipX, lut, pal, {
        ditherLv: o.ditherLv,
        hitFlash: o.hitFlash,
        outline: true,
        outlineHex: spRamp.outline || outSet.ink,
      });
      return;
    }

    if (archetype === "beast") {
      const ear = (genes.head || 0) % 4;
      const snout = (genes.shoulder || 0) % 4;
      const crest = (genes.prop || 0) % 4;
      const eye = (genes.glint || 0) % 4;
      const fur = PORTRAIT_BEAST_RAMPS[gHash % PORTRAIT_BEAST_RAMPS.length] ?? PORTRAIT_BEAST_RAMPS[0];
      if (!fur) return;
      const lut = [null, fur.hi, fur.mid, fur.dark, eyeInk, t.mid, glintHi, "#fff5e4", "#e07a68"];
      fill(3, 12, 12, 6, 3);
      fill(5, 12, 9, 5, 2);
      fill(4, 6, 10, 8, 2);
      fill(8, 6, 7, 6, 1);
      fill(4, 9, 3, 5, 3);
      if (ear === 0) {
        fill(4, 2, 3, 4, 1);
        put(5, 3, 8);
        fill(11, 3, 3, 3, 1);
      } else if (ear === 1) {
        fill(3, 1, 2, 5, 5);
        put(2, 1, 7);
        fill(12, 2, 2, 4, 5);
        put(12, 2, 7);
      } else if (ear === 2) {
        fill(3, 5, 3, 2, 1);
        fill(12, 5, 3, 2, 1);
      } else {
        fill(5, 2, 2, 4, 2);
        fill(9, 1, 2, 5, 1);
        fill(13, 2, 2, 4, 2);
      }
      if (snout === 0) {
        fill(13, 8, 5, 5, 1);
        fill(12, 11, 6, 1, 4);
        put(14, 12, 7);
        put(16, 12, 7);
      } else if (snout === 1) {
        fill(13, 7, 5, 4, 2);
        fill(14, 10, 4, 2, 5);
        put(17, 11, 7);
      } else if (snout === 2) {
        fill(12, 9, 6, 4, 1);
        fill(13, 11, 5, 1, 4);
        put(15, 10, 6);
        put(17, 12, 7);
      } else {
        fill(13, 8, 4, 5, 2);
        fill(16, 9, 2, 3, 5);
      }
      if (crest === 0) {
        put(3, 8, 1);
        put(2, 10, 2);
        put(3, 12, 1);
      } else if (crest === 1) {
        fill(2, 7, 3, 6, 3);
        put(2, 8, 5);
        put(2, 11, 5);
      } else if (crest === 2) {
        for (let y = 7; y <= 13; y += 2) {
          put(3, y, 1);
          put(4, y, 5);
        }
      } else {
        fill(3, 10, 4, 4, 2);
      }
      fill(10, 8, 3, 2, 4);
      if (eye === 0) {
        put(11, 8, 5);
        put(12, 8, 6);
      } else if (eye === 1) {
        put(10, 8, 6);
        put(12, 8, 6);
      } else if (eye === 2) {
        fill(10, 8, 3, 1, 5);
        put(12, 8, 6);
      } else {
        put(11, 8, 6);
        put(11, 9, 5);
      }
      renderGridRLE(vCtx, g, 20, 20, ox, oy, flipX, lut, pal, {
        ditherLv: o.ditherLv,
        hitFlash: o.hitFlash,
        outline: true,
        outlineHex: fur.out || outSet.warm,
      });
      return;
    }

    if (archetype === "mech") {
      const chassis = (genes.shoulder || 0) % 4;
      const visor = (genes.glint || 0) % 4;
      const ant = (genes.head || 0) % 4;
      const core = (genes.prop || 0) % 4;
      const st = ramps.steel;
      const lut = [null, st.hi, st.mid, st.dark, eyeInk, t.mid, glintHi, st.core];
      fill(3, 12, 14, 6, 3);
      fill(4, 12, 12, 4, 2);
      fill(5, 12, 9, 1, 1);
      if (chassis === 0) {
        fill(5, 4, 10, 8, 2);
        fill(8, 4, 7, 6, 1);
        fill(10, 4, 4, 2, 7);
      } else if (chassis === 1) {
        fill(4, 5, 12, 7, 2);
        fill(2, 10, 3, 6, 1);
        fill(15, 10, 3, 6, 1);
        fill(7, 5, 7, 2, 7);
      } else if (chassis === 2) {
        fill(6, 3, 8, 9, 2);
        fill(4, 8, 12, 4, 1);
        fill(8, 3, 4, 2, 7);
      } else {
        fill(4, 4, 12, 8, 3);
        fill(6, 4, 9, 6, 2);
        fill(9, 4, 5, 2, 1);
      }
      if (ant === 0) {
        fill(6, 1, 1, 3, 1);
        put(6, 1, 6);
      } else if (ant === 1) {
        fill(5, 1, 1, 3, 1);
        fill(14, 1, 1, 3, 1);
        put(14, 1, 6);
      } else if (ant === 2) {
        fill(8, 1, 4, 3, 2);
        put(10, 1, 5);
      } else {
        fill(13, 2, 4, 2, 1);
        put(16, 2, 6);
      }
      fill(6, 6, 9, 3, 4);
      if (visor === 0) {
        fill(8, 7, 6, 1, 5);
        put(11, 7, 6);
      } else if (visor === 1) {
        put(8, 7, 6);
        put(12, 7, 6);
      } else if (visor === 2) {
        fill(7, 7, 7, 1, 6);
      } else {
        fill(9, 6, 3, 3, 5);
        put(10, 7, 6);
      }
      if (core === 0) {
        fill(9, 14, 3, 3, 4);
        put(10, 15, 6);
      } else if (core === 1) {
        fill(7, 14, 6, 2, 5);
        put(10, 14, 6);
      } else if (core === 2) {
        put(8, 15, 6);
        put(11, 15, 6);
      } else {
        fill(8, 13, 4, 4, 4);
        fill(9, 14, 2, 2, 5);
        put(10, 14, 6);
      }
      renderGridRLE(vCtx, g, 20, 20, ox, oy, flipX, lut, pal, {
        ditherLv: o.ditherLv,
        hitFlash: o.hitFlash,
        outline: true,
        outlineHex: st.outline || outSet.cool,
      });
      return;
    }

    const sh = genes.shoulder || 0;
    const hd = genes.head || 0;
    const gl = genes.glint || 0;
    const pr = genes.prop || 0;
    const skin =
      PORTRAIT_SKIN_RAMPS[o.isFoe && gHash % 4 === 3 ? 3 : gHash % 3] ?? PORTRAIT_SKIN_RAMPS[0];
    const hair =
      PORTRAIT_HAIR_RAMPS[(gHash + hd * 3) % PORTRAIT_HAIR_RAMPS.length] ??
      PORTRAIT_HAIR_RAMPS[0];
    if (!skin || !hair) return;
    const garbHi = t.hi || pal.GOLD.hi;
    const garbMid = t.mid || pal.GOLD.mid;
    const garbDark = t.dark || pal.GOLD.dark;
    const metalHi = ramps.steel.core;
    const metalMid = ramps.steel.hi;
    const lut = [
      null,
      skin.hi,
      skin.mid,
      skin.dark,
      skin.out,
      hair.hi,
      hair.mid,
      hair.dark,
      hair.out,
      garbHi,
      garbMid,
      garbDark,
      metalHi,
      glintHi,
      skin.blush,
      eyeInk,
      metalMid,
    ];

    fill(3, 13, 14, 6, 11);
    fill(5, 13, 10, 5, 10);
    fill(10, 13, 5, 3, 9);
    fill(8, 11, 4, 3, 2);
    if (sh === 0) {
      fill(1, 12, 5, 6, 10);
      fill(2, 12, 3, 2, 16);
      fill(14, 12, 5, 6, 10);
      fill(15, 12, 3, 2, 12);
      put(10, 14, 13);
    } else if (sh === 1) {
      fill(5, 10, 2, 5, 9);
      fill(13, 10, 2, 5, 9);
      fill(9, 14, 2, 5, 13);
    } else if (sh === 2) {
      fill(3, 12, 14, 7, 11);
      fill(6, 12, 8, 7, 10);
      fill(9, 13, 2, 6, 9);
      put(10, 14, 13);
    } else if (sh === 3) {
      fill(4, 13, 12, 2, 12);
      put(9, 15, 13);
    } else if (sh === 4) {
      fill(2, 13, 16, 5, 10);
      fill(3, 13, 14, 1, 9);
      fill(9, 14, 2, 2, 13);
    } else if (sh === 5) {
      fill(2, 11, 16, 7, 11);
      for (let bx = 2; bx <= 16; bx += 3) fill(bx, 11, 2, 3, 16);
    } else if (sh === 6) {
      fill(5, 13, 10, 3, 11);
      fill(10, 16, 3, 3, 9);
    } else {
      fill(6, 13, 8, 6, 10);
      fill(7, 15, 6, 1, 15);
    }

    fill(6, 4, 8, 8, 2);
    fill(10, 4, 4, 7, 1);
    fill(6, 4, 2, 8, 3);
    fill(7, 11, 6, 1, 4);
    put(7, 9, 14);
    put(13, 9, 14);

    if (hd === 0) {
      fill(5, 4, 10, 8, 11);
      fill(6, 4, 8, 2, 16);
      fill(6, 6, 8, 4, 15);
      fill(3, 3, 3, 2, 12);
      fill(14, 3, 3, 2, 12);
    } else if (hd === 1) {
      fill(2, 5, 16, 2, 8);
      fill(5, 2, 10, 3, 7);
      fill(7, 2, 6, 1, 5);
      fill(5, 4, 10, 1, 10);
    } else if (hd === 2) {
      fill(4, 2, 12, 10, 11);
      fill(5, 2, 10, 2, 10);
      fill(6, 5, 8, 6, 15);
    } else if (hd === 3) {
      fill(5, 3, 10, 9, 16);
      fill(8, 3, 6, 3, 12);
      fill(6, 7, 9, 2, 15);
      fill(9, 2, 2, 3, 10);
    } else if (hd === 4) {
      fill(5, 3, 10, 4, 16);
      fill(8, 3, 5, 2, 12);
      fill(5, 7, 10, 2, 10);
      fill(8, 7, 6, 1, 13);
    } else if (hd === 5) {
      fill(5, 3, 10, 2, 6);
      fill(7, 3, 6, 1, 5);
      fill(6, 2, 8, 1, 10);
      put(10, 1, 13);
    } else if (hd === 6) {
      fill(5, 3, 10, 3, 6);
      fill(8, 3, 6, 1, 5);
      fill(1, 5, 4, 5, 7);
      fill(2, 5, 2, 2, 6);
    } else if (hd === 7) {
      fill(4, 3, 3, 11, 7);
      fill(13, 3, 3, 10, 6);
      fill(5, 2, 10, 3, 6);
      fill(8, 2, 6, 2, 5);
    } else if (hd === 8) {
      fill(5, 3, 10, 3, 6);
      fill(7, 3, 6, 1, 5);
      put(9, 1, 5);
      put(10, 2, 5);
    } else if (hd === 9) {
      fill(4, 2, 2, 3, 12);
      fill(14, 2, 2, 3, 12);
      fill(4, 5, 12, 2, 6);
      fill(6, 5, 8, 1, 5);
    } else if (hd === 10) {
      fill(6, 1, 8, 1, 13);
      fill(4, 3, 12, 3, 7);
      fill(6, 3, 8, 2, 6);
      fill(4, 5, 2, 6, 7);
      fill(14, 5, 2, 6, 6);
    } else {
      fill(5, 3, 10, 9, 16);
      fill(8, 3, 6, 3, 12);
      fill(7, 6, 7, 3, 15);
      fill(9, 7, 3, 1, 13);
    }

    const isDarkMask = hd === 0 || hd === 2 || hd === 3;
    if (hd !== 4 && hd !== 11) {
      if (isDarkMask) {
        put(8, 7, 10);
        put(8, 8, 13);
        put(12, 7, 13);
        put(12, 8, 10);
      } else if (gl === 0) {
        put(8, 7, 15);
        put(8, 8, 10);
        put(12, 7, 15);
        put(12, 8, 13);
      } else if (gl === 1) {
        put(8, 7, 15);
        fill(11, 7, 2, 1, 15);
        put(12, 7, 13);
      } else if (gl === 2) {
        fill(7, 7, 3, 2, 15);
        fill(11, 7, 3, 2, 15);
        put(8, 7, 13);
        put(12, 7, 13);
      } else if (gl === 3) {
        put(8, 7, 15);
        fill(11, 6, 3, 3, 15);
        put(12, 7, 13);
      } else if (gl === 4) {
        fill(7, 7, 7, 1, 10);
        put(10 + (o.glintPulse ? 2 : 0), 7, 13);
      } else if (gl === 5) {
        put(8, 7, 15);
        put(12, 7, 15);
        put(10, 5, 13);
      } else {
        fill(7, 7, 2, 2, 15);
        put(8, 7, 13);
        fill(11, 7, 2, 2, 15);
        put(12, 7, 13);
      }
    }

    if (pr === 0) {
      put(16, 11, 16);
      put(17, 9, 12);
      put(18, 7, 13);
    } else if (pr === 1) {
      fill(15, 11, 4, 2, 16);
      put(18, 11, 13);
    } else if (pr === 2) {
      fill(16, 9, 1, 6, 7);
      fill(15, 7, 3, 3, 10);
      put(16, 8, 13);
    } else if (pr === 3) {
      fill(15, 12, 3, 4, 11);
      fill(16, 13, 1, 2, 13);
    } else if (pr === 4) {
      fill(16, 11, 3, 6, 16);
      fill(17, 12, 1, 4, 10);
      put(17, 11, 12);
    } else {
      put(16, 8, 13);
      fill(17, 10, 2, 1, 10);
    }

    renderGridRLE(vCtx, g, 20, 20, ox, oy, flipX, lut, pal, {
      ditherLv: o.ditherLv,
      hitFlash: o.hitFlash,
      outline: true,
      outlineHex: outSet.ink,
    });
  }

  function drawBeveledCard(
    vCtx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    pal: Hd2dPalette,
    tone: ToneRamp | null | undefined,
    opts: BeveledCardOpts = {}
  ): void {
    const ix = Math.round(x);
    const iy = Math.round(y);
    const iw = Math.max(8, Math.round(w));
    const ih = Math.max(8, Math.round(h));
    const t = tone || pal.GOLD;
    const bevel = opts.bevel !== false;
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(ix - 1, iy - 1, iw + 2, ih + 2);
    vCtx.fillStyle = opts.bgHex || pal.K1;
    vCtx.fillRect(ix, iy, iw, ih);
    if (opts.hatch !== false) {
      fillHatch(vCtx, ix + 1, iy + 1, iw - 2, ih - 2, 4, pal.K0, Boolean(opts.reverseHatch));
    }
    vCtx.fillStyle = opts.active ? t.hi : pal.K3;
    vCtx.fillRect(ix, iy, iw, 1);
    vCtx.fillRect(ix, iy, 1, ih);
    vCtx.fillStyle = opts.active ? t.mid : pal.K2;
    vCtx.fillRect(ix + iw - 1, iy, 1, ih);
    vCtx.fillRect(ix, iy + ih - 1, iw, 1);
    if (bevel) {
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(ix, iy, 1, 1);
      vCtx.fillRect(ix + iw - 1, iy, 1, 1);
      vCtx.fillRect(ix, iy + ih - 1, 1, 1);
      vCtx.fillRect(ix + iw - 1, iy + ih - 1, 1, 1);
    }
  }

  function drawSegmentedBar(
    vCtx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    pct: number,
    pal: Hd2dPalette,
    opts: SegmentedBarOpts = {}
  ): void {
    const ix = Math.round(x);
    const iy = Math.round(y);
    const iw = Math.max(8, Math.round(w));
    const ih = Math.max(4, Math.round(h));
    const segs = Math.max(2, Math.min(12, opts.segs || Math.floor((iw - 2) / 4)));
    const lit = Math.ceil(clamp(pct, 0, 1) * segs);
    const segW = Math.max(2, Math.floor((iw - 2 - (segs - 1)) / segs));
    const hiCol = opts.hiCol || pal.K3;
    const midCol = opts.midCol || pal.K2;
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(ix, iy, iw, ih);
    for (let s = 0; s < segs; s++) {
      const sx = ix + 1 + s * (segW + 1);
      if (sx + segW > ix + iw - 1) break;
      vCtx.fillStyle = s < lit ? hiCol : pal.K1;
      vCtx.fillRect(sx, iy + 1, segW, 1);
      vCtx.fillStyle = s < lit ? midCol : pal.K1;
      vCtx.fillRect(sx, iy + 2, segW, Math.max(1, ih - 3));
    }
  }

  function drawPixelDie(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    sides: number,
    value: number | string | null | undefined,
    pal: Hd2dPalette,
    tone: ToneRamp | null | undefined,
    opts: PixelDieOpts = {}
  ): void {
    const ix = Math.round(cx);
    const iy = Math.round(cy);
    const r = Math.max(7, Math.round(opts.radius || 10));
    const t = tone || pal.GOLD;
    for (let dy = -r; dy <= r; dy++) {
      const cut = sides === 6 ? (Math.abs(dy) >= r - 1 ? 1 : 0) : Math.floor(Math.abs(dy) * 0.62);
      const hw = Math.max(2, r - cut);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(ix - hw - 1, iy + dy, hw * 2 + 3, 1);
      vCtx.fillStyle = dy < 0 ? pal.K2 : pal.K1;
      vCtx.fillRect(ix - hw, iy + dy, hw * 2 + 1, 1);
      if (dy === -r || dy === r) {
        vCtx.fillStyle = t.hi;
        vCtx.fillRect(ix - hw, iy + dy, hw * 2 + 1, 1);
      } else {
        vCtx.fillStyle = t.mid;
        vCtx.fillRect(ix - hw, iy + dy, 1, 1);
        vCtx.fillRect(ix + hw, iy + dy, 1, 1);
      }
    }
    const label = value !== null && value !== undefined ? String(value) : `D${sides || 20}`;
    drawPixelText(
      vCtx,
      label,
      ix,
      iy,
      pal.K3,
      opts.isCrit ? pal.GOLD.hi : opts.isFumble ? pal.RED.hi : t.hi,
      pal.K0,
      1,
      "center"
    );
  }

  function destroy(): void {
    clearPatternCache();
    clearBackdropCache();
    gridPool.clear();
  }

  return {
    prefs,
    doc,
    clamp,
    lerp,
    easeInQuad,
    easeOutQuad,
    easeOutCubic,
    easeOutExpo,
    hash32,
    makeRng,
    isObj: isRecord,
    mixHex,
    hexToRgbaString,
    getPal: (overrideId?: string) => paletteRegistry.getPalette(overrideId || prefs.paletteId),
    registerPalette: (id: string, pal: Hd2dPalette) => paletteRegistry.registerPalette(id, pal),
    getTone,
    classifyWeaponIcon,
    computeStageMetrics,
    clampToSafeBox,
    createOffscreen,
    releaseCanvas,
    fillBayer,
    fillBayerBand,
    fillHatch,
    drawPxLine,
    drawCenteredPxLine,
    drawJaggedLine,
    drawPixelSpark,
    drawSolidDiamond,
    drawDitheredCloud,
    drawWith1pxRim,
    drawShockRing,
    drawMatrix16,
    drawComicText,
    drawCornerBadge,
    drawPixelIcon5,
    measurePixelText,
    drawPixelText,
    drawPixelSeal,
    getBakedBg,
    drawWeather,
    drawPortrait20,
    drawBeveledCard,
    drawSegmentedBar,
    drawPixelDie,
    clearPatternCache,
    clearBackdropCache,
    destroy,
  };
}
