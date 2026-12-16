import {
  BUILTIN_PALETTES,
  hexToRgbaString,
  lerp,
  makeRng,
  mixHex,
  resolveDioramaTheme,
} from "@mvu/pixel-core";
import type { AtmoKey, BiomeKey, Hd2dPalette } from "@mvu/pixel-core";
import type { PerfTier, StageKernelPrefs } from "../types.js";
import type { KernelCacheAndDither } from "./cacheAndDither.js";
import { drawPxLine, drawSoftEllipseGlow } from "./primitives.js";

const MAX_BG_CACHE = 8;

export interface BackdropAndWeatherDeps {
  readonly prefs: StageKernelPrefs;
  readonly normalizePaletteId: (id?: string) => string;
  readonly cache: Pick<
    KernelCacheAndDither,
    "createOffscreen" | "releaseCanvas" | "fillBayer" | "fillBayerBand"
  >;
}

export interface KernelBackdropAndWeather {
  readonly getBakedBg: (
    vw: number,
    vh: number,
    biome: BiomeKey | string,
    atmo: AtmoKey | string,
    indoor: boolean,
    seed: number,
    pal: Hd2dPalette,
    paletteId?: string,
  ) => HTMLCanvasElement | null;
  readonly drawWeather: (
    vCtx: CanvasRenderingContext2D,
    vw: number,
    vh: number,
    weather: string,
    tSec: number,
    seed: number,
    pal: Hd2dPalette,
    perfTier?: PerfTier,
  ) => void;
  readonly clearBackdropCache: () => void;
}

export function createBackdropAndWeather(deps: BackdropAndWeatherDeps): KernelBackdropAndWeather {
  const { prefs, normalizePaletteId, cache } = deps;
  const { createOffscreen, releaseCanvas, fillBayer, fillBayerBand } = cache;
  const bgCache = new Map<string, HTMLCanvasElement>();

  function clearBackdropCache(): void {
    for (const cv of bgCache.values()) releaseCanvas(cv);
    bgCache.clear();
  }

  function getBakedBg(
    vw: number,
    vh: number,
    biome: BiomeKey | string,
    atmo: AtmoKey | string,
    indoor: boolean,
    seed: number,
    pal: Hd2dPalette,
    paletteId?: string,
  ): HTMLCanvasElement | null {
    const normPalId = normalizePaletteId(paletteId || prefs.paletteId);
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
        atmoKey === "day" ? 0.14 : tintWeight * 0.85,
      ),
      accent: mixHex(b.accent, tintTarget, litAccent),
      accentHi: mixHex(b.accentHi, a.skyGlow, atmoKey === "night" ? 0.16 : 0.22),
      groundA: mixHex(b.groundA, gTintTarget, gWeight),
      groundB: mixHex(b.groundB, gTintTarget, gWeight),
      groundLine: mixHex(b.groundLine, a.vigTint || pal.K0, atmoKey === "night" ? 0.55 : 0.35),
      groundHi: mixHex(
        b.groundHi,
        atmoKey === "day" ? a.skyGlow : tintTarget,
        atmoKey === "day" ? 0.22 : gWeight * 0.7,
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
      fillBayerBand(
        ctx,
        0,
        Math.max(0, band1 - 4),
        vw,
        Math.max(6, band2 - band1 + 6),
        2,
        15,
        a.skyMid,
        6,
      );
      ctx.fillStyle = a.skyMid;
      ctx.fillRect(0, band2, vw, Math.max(1, horizonY - band2));
      fillBayerBand(
        ctx,
        0,
        Math.max(2, band2 - 5),
        vw,
        Math.max(6, horizonY - band2 + 5),
        2,
        15,
        a.skyLow,
        6,
      );
      fillBayerBand(
        ctx,
        0,
        Math.max(4, horizonY - Math.round(horizonY * 0.34)),
        vw,
        Math.max(4, Math.round(horizonY * 0.34)),
        1,
        10,
        a.skyGlow,
        5,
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
          ((i + 0.5) / propCnt) * vw + (rng() - 0.5) * (biomeKey === "forest" ? 7 : 10),
        );
        const ph = Math.max(
          10,
          Math.round(horizonY * (biomeKey === "forest" ? 0.44 + rng() * 0.38 : 0.34 + rng() * 0.4)),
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
      5,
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
            ctx.fillRect(bx + 2, ly + 1, Math.min(brickW - 3, vw - bx - 2), Math.max(1, bandH - 1));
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
        wl.alpha * 0.85,
      );
    }

    if (!indoor && a.beam) {
      ctx.save();
      const beamHex = atmoKey === "night" ? a.farRim : atmoKey === "war" ? a.light : a.skyGlow;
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
    perfTier?: PerfTier,
  ): void {
    if (prefs.perfTier === "eco" || perfTier === "eco") return;
    const defaultPal = BUILTIN_PALETTES.octopath_hd2d;
    const ramps = pal.ELEM_RAMPS || defaultPal?.ELEM_RAMPS;
    if (!ramps) return;
    if (weather === "rain") {
      for (let i = 0; i < 16; i++) {
        const rx =
          ((((i * 23 + (seed % 37) - Math.floor(tSec * 48)) % (vw + 12)) + (vw + 12)) % (vw + 12)) -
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
          (i * 37 + (seed % 19) + Math.sin(tSec * 1.4 + i) * 4 + tSec * 5) % vw,
        );
        const my = Math.round(vh - 5 - ((i * 13 + tSec * 7) % Math.max(8, vh - 8)));
        vCtx.fillStyle = i % 3 === 0 ? ramps.holy.hi : pal.K3;
        vCtx.fillRect(mx < 0 ? mx + vw : mx, my, 1, 1);
      }
    }
  }

  return {
    getBakedBg,
    drawWeather,
    clearBackdropCache,
  };
}
