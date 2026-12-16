import {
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
} from "@mvu/pixel-core";
import type { Hd2dPalette } from "@mvu/pixel-core";
import { createBackdropAndWeather } from "./kernel/backdropAndWeather.js";
import { createCacheAndDither } from "./kernel/cacheAndDither.js";
import { createPortraitAndWidgets } from "./kernel/portraitAndWidgets.js";
import {
  drawCenteredPxLine,
  drawComicText,
  drawCornerBadge,
  drawDitheredCloud,
  drawJaggedLine,
  drawMatrix16,
  drawPixelIcon5,
  drawPixelSeal,
  drawPixelSpark,
  drawPixelText,
  drawPxLine,
  drawShockRing,
  drawSolidDiamond,
} from "./kernel/primitives.js";
import type { StageCanvasKernel, StageKernelPrefs } from "./types.js";

export function createStageCanvasKernel(
  initialPrefs?: Partial<StageKernelPrefs>,
  hostDoc?: Document | null,
): StageCanvasKernel {
  const doc: Document | null =
    hostDoc !== undefined ? hostDoc : typeof document !== "undefined" ? document : null;

  const prefs: StageKernelPrefs = {
    paletteId: initialPrefs?.paletteId ?? "octopath_hd2d",
    perfTier: initialPrefs?.perfTier ?? "high",
    theaterAutoPlay: initialPrefs?.theaterAutoPlay ?? true,
    reduceMotion: initialPrefs?.reduceMotion ?? false,
    highContrast: initialPrefs?.highContrast ?? false,
  };

  const paletteRegistry = createPaletteRegistry(prefs.paletteId);
  const cacheAndDither = createCacheAndDither(doc);
  const backdropAndWeather = createBackdropAndWeather({
    prefs,
    normalizePaletteId: (id?: string) => paletteRegistry.normalizePaletteId(id),
    cache: cacheAndDither,
  });
  const portraitAndWidgets = createPortraitAndWidgets({
    cache: cacheAndDither,
  });

  function destroy(): void {
    cacheAndDither.clearPatternCache();
    backdropAndWeather.clearBackdropCache();
    cacheAndDither.clearGridPool();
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
    createOffscreen: cacheAndDither.createOffscreen,
    releaseCanvas: cacheAndDither.releaseCanvas,
    fillBayer: cacheAndDither.fillBayer,
    fillBayerBand: cacheAndDither.fillBayerBand,
    fillHatch: cacheAndDither.fillHatch,
    drawPxLine,
    drawCenteredPxLine,
    drawJaggedLine,
    drawPixelSpark,
    drawSolidDiamond,
    drawDitheredCloud,
    drawWith1pxRim: cacheAndDither.drawWith1pxRim,
    drawShockRing,
    drawMatrix16,
    drawComicText,
    drawCornerBadge,
    drawPixelIcon5,
    measurePixelText,
    drawPixelText,
    drawPixelSeal,
    getBakedBg: backdropAndWeather.getBakedBg,
    drawWeather: backdropAndWeather.drawWeather,
    drawPortrait20: portraitAndWidgets.drawPortrait20,
    drawBeveledCard: portraitAndWidgets.drawBeveledCard,
    drawSegmentedBar: portraitAndWidgets.drawSegmentedBar,
    drawPixelDie: portraitAndWidgets.drawPixelDie,
    clearPatternCache: cacheAndDither.clearPatternCache,
    clearBackdropCache: backdropAndWeather.clearBackdropCache,
    destroy,
  };
}
