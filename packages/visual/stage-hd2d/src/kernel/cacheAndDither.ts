import { BAYER_4X4, clamp, mixHex } from "@mvu/pixel-core";
import type { Hd2dPalette } from "@mvu/pixel-core";
import type { RenderGridRleOpts } from "../types.js";

export interface KernelCacheAndDither {
  readonly createOffscreen: (w: number, h: number) => HTMLCanvasElement | null;
  readonly releaseCanvas: (c: HTMLCanvasElement | null | undefined) => void;
  readonly clearPatternCache: () => void;
  readonly clearGridPool: () => void;
  readonly fillBayer: (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    level: number,
    colorHex: string,
  ) => void;
  readonly fillBayerBand: (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    lvTop: number,
    lvBot: number,
    colorHex: string,
    bands?: number,
  ) => void;
  readonly fillHatch: (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    step: number,
    colorHex: string,
    reverse?: boolean,
  ) => void;
  readonly acquireGrid: (w: number, h: number) => Uint8Array;
  readonly renderGridRLE: (
    vCtx: CanvasRenderingContext2D,
    buf: Uint8Array,
    gw: number,
    gh: number,
    ox: number,
    oy: number,
    flipX: boolean,
    lut: readonly (string | null)[],
    pal: Hd2dPalette,
    opts?: RenderGridRleOpts,
  ) => void;
  readonly drawWith1pxRim: (
    vCtx: CanvasRenderingContext2D,
    rimCol: string,
    drawFn: (ctx: CanvasRenderingContext2D) => void,
  ) => void;
}

export function createCacheAndDither(doc: Document | null): KernelCacheAndDither {
  const patCvCache = new Map<string, HTMLCanvasElement>();
  let ctxPatCache = new WeakMap<CanvasRenderingContext2D, Map<string, CanvasPattern>>();
  const gridPool = new Map<string, Uint8Array>();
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

  function clearGridPool(): void {
    gridPool.clear();
  }

  function getPattern(
    ctx: CanvasRenderingContext2D,
    key: string,
    buildCv: () => HTMLCanvasElement | null,
  ): CanvasPattern | null {
    let ctxMap = ctxPatCache.get(ctx);
    if (ctxMap?.has(key)) {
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
    colorHex: string,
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
    bands = 5,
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
    reverse = false,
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
    opts: RenderGridRleOpts = {},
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

  function drawWith1pxRim(
    vCtx: CanvasRenderingContext2D,
    rimCol: string,
    drawFn: (ctx: CanvasRenderingContext2D) => void,
  ): void {
    const cv = vCtx.canvas;
    if (!cv?.width || !cv.height || !doc) {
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

  return {
    createOffscreen,
    releaseCanvas,
    clearPatternCache,
    clearGridPool,
    fillBayer,
    fillBayerBand,
    fillHatch,
    acquireGrid,
    renderGridRLE,
    drawWith1pxRim,
  };
}
