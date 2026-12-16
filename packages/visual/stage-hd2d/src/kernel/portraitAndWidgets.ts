import {
  PORTRAIT_BEAST_RAMPS,
  PORTRAIT_HAIR_RAMPS,
  PORTRAIT_SKIN_RAMPS,
  clamp,
} from "@mvu/pixel-core";
import type { Hd2dPalette, ToneRamp } from "@mvu/pixel-core";
import type {
  BeveledCardOpts,
  PixelDieOpts,
  PortraitDrawOpts,
  PortraitGenes,
  SegmentedBarOpts,
} from "../types.js";
import type { KernelCacheAndDither } from "./cacheAndDither.js";
import { drawPixelText } from "./primitives.js";

export interface PortraitAndWidgetsDeps {
  readonly cache: Pick<KernelCacheAndDither, "acquireGrid" | "renderGridRLE" | "fillHatch">;
}

export interface KernelPortraitAndWidgets {
  readonly drawPortrait20: (
    vCtx: CanvasRenderingContext2D,
    pGenes: PortraitGenes | null | undefined,
    ox: number,
    oy: number,
    flipX: boolean,
    pal: Hd2dPalette,
    tone: ToneRamp | null | undefined,
    opts?: PortraitDrawOpts,
    archetype?: string,
  ) => void;
  readonly drawBeveledCard: (
    vCtx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    pal: Hd2dPalette,
    tone: ToneRamp | null | undefined,
    opts?: BeveledCardOpts,
  ) => void;
  readonly drawSegmentedBar: (
    vCtx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    pct: number,
    pal: Hd2dPalette,
    opts?: SegmentedBarOpts,
  ) => void;
  readonly drawPixelDie: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    sides: number,
    value: number | string | null | undefined,
    pal: Hd2dPalette,
    tone: ToneRamp | null | undefined,
    opts?: PixelDieOpts,
  ) => void;
}

export function createPortraitAndWidgets(deps: PortraitAndWidgetsDeps): KernelPortraitAndWidgets {
  const { acquireGrid, renderGridRLE, fillHatch } = deps.cache;

  function drawPortrait20(
    vCtx: CanvasRenderingContext2D,
    pGenes: PortraitGenes | null | undefined,
    ox: number,
    oy: number,
    flipX: boolean,
    pal: Hd2dPalette,
    tone: ToneRamp | null | undefined,
    opts?: PortraitDrawOpts,
    archetype = "human",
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
      const slimeRamp = gHash % 3 === 0 ? ramps.poison : gHash % 3 === 1 ? ramps.ice : ramps.void;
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
      const fur =
        PORTRAIT_BEAST_RAMPS[gHash % PORTRAIT_BEAST_RAMPS.length] ?? PORTRAIT_BEAST_RAMPS[0];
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
      PORTRAIT_HAIR_RAMPS[(gHash + hd * 3) % PORTRAIT_HAIR_RAMPS.length] ?? PORTRAIT_HAIR_RAMPS[0];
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
    opts: BeveledCardOpts = {},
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
    opts: SegmentedBarOpts = {},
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
    opts: PixelDieOpts = {},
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
      "center",
    );
  }

  return {
    drawPortrait20,
    drawBeveledCard,
    drawSegmentedBar,
    drawPixelDie,
  };
}
