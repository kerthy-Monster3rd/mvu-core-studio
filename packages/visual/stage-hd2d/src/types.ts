import type {
  AtmoKey,
  BiomeKey,
  CqRig,
  Hd2dPalette,
  SafeBox,
  SafeBoxClampResult,
  StageMetrics,
  ToneKey,
  ToneRamp,
  WorldAdapterRegistry,
} from "@mvu/pixel-core";

export type Hd2dTheaterKind = "fight" | "character" | "check" | "loot" | "vignette";

export type PerfTier = "high" | "std" | "eco";

export interface StageKernelPrefs {
  paletteId: string;
  perfTier: PerfTier;
  theaterAutoPlay: boolean;
  reduceMotion: boolean;
  highContrast: boolean;
}

export interface PortraitGenes {
  readonly shoulder: number;
  readonly head: number;
  readonly glint: number;
  readonly prop: number;
}

export interface PortraitDrawOpts {
  readonly ditherLv?: number;
  readonly hitFlash?: boolean;
  readonly breath?: boolean;
  readonly glintPulse?: boolean;
  readonly isFoe?: boolean;
}

export interface BeveledCardOpts {
  readonly bevel?: boolean;
  readonly bgHex?: string;
  readonly hatch?: boolean;
  readonly reverseHatch?: boolean;
  readonly active?: boolean;
}

export interface SegmentedBarOpts {
  readonly segs?: number;
  readonly hiCol?: string;
  readonly midCol?: string;
}

export interface PixelDieOpts {
  readonly radius?: number;
  readonly isCrit?: boolean;
  readonly isFumble?: boolean;
}

export interface RenderGridRleOpts {
  readonly ditherLv?: number;
  readonly hitFlash?: boolean;
  readonly outline?: boolean;
  readonly outlineHex?: string;
  readonly flashHex?: string;
}

export interface SpriteTokenEntry {
  readonly id?: string;
  readonly name?: string;
  readonly aliases?: readonly string[];
  readonly rig?: CqRig;
  readonly basePal?: Readonly<Record<string, string>>;
  readonly toneKey?: ToneKey;
  readonly updatedAt?: number;
}

export interface SpriteBankAdapter {
  readonly listSpriteTokens: () => readonly SpriteTokenEntry[];
  readonly getSpriteToken?: (nameOrKey: string) => SpriteTokenEntry | null;
  readonly saveSpriteToken?: (key: string, entry: SpriteTokenEntry) => void;
  readonly removeSpriteToken?: (key: string) => void;
}

export interface StageCanvasKernel {
  readonly prefs: StageKernelPrefs;
  readonly doc: Document | null;
  readonly clamp: (v: number, lo: number, hi: number) => number;
  readonly lerp: (a: number, b: number, t: number) => number;
  readonly easeInQuad: (t: number) => number;
  readonly easeOutQuad: (t: number) => number;
  readonly easeOutCubic: (t: number) => number;
  readonly easeOutExpo: (t: number) => number;
  readonly hash32: (str: string) => number;
  readonly makeRng: (seed: number) => () => number;
  readonly isObj: (v: unknown) => v is Record<string, unknown>;
  readonly mixHex: (hexA: string, hexB: string, t: number) => string;
  readonly hexToRgbaString: (hex: string, alpha: number) => string;
  readonly getPal: (overrideId?: string) => Hd2dPalette;
  readonly registerPalette: (id: string, pal: Hd2dPalette) => boolean;
  readonly getTone: (pal: Hd2dPalette, key?: string) => ToneRamp;
  readonly classifyWeaponIcon: (name?: string, desc?: string, mode?: string) => string;
  readonly computeStageMetrics: (w?: number, h?: number, vw?: number, vh?: number) => StageMetrics;
  readonly clampToSafeBox: (
    x: number,
    y: number,
    w: number,
    h: number,
    box: SafeBox | null | undefined,
    pad?: number,
  ) => SafeBoxClampResult;
  readonly createOffscreen: (w: number, h: number) => HTMLCanvasElement | null;
  readonly releaseCanvas: (c: HTMLCanvasElement | null | undefined) => void;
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
  readonly drawPxLine: (
    ctx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    colorHex: string,
    size?: number,
  ) => void;
  readonly drawCenteredPxLine: (
    ctx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    colorHex: string,
    size?: number,
  ) => void;
  readonly drawJaggedLine: (
    ctx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    segments: number,
    jitter: number,
    seed: number,
    colorHex: string,
    size?: number,
  ) => void;
  readonly drawPixelSpark: (
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    col: string,
    inkHex?: string | null,
  ) => void;
  readonly drawSolidDiamond: (
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    pal: Hd2dPalette,
    hiCol: string,
    midCol: string,
    coreCol?: string | null,
  ) => void;
  readonly drawDitheredCloud: (
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    radius: number,
    density: number,
    colHi: string,
    colMid: string,
  ) => void;
  readonly drawWith1pxRim: (
    vCtx: CanvasRenderingContext2D,
    rimCol: string,
    drawFn: (ctx: CanvasRenderingContext2D) => void,
  ) => void;
  readonly drawShockRing: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    maxRx: number,
    maxRy: number,
    prog: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
  ) => void;
  readonly drawMatrix16: (
    ctx: CanvasRenderingContext2D,
    iconKey: string,
    x: number,
    y: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    scale?: number,
  ) => void;
  readonly drawComicText: (
    ctx: CanvasRenderingContext2D,
    text: string,
    x: number,
    y: number,
    fillCol: string,
    outlineCol: string,
    align?: CanvasTextAlign,
    font?: string,
    strokePx?: number,
    maxW?: number | null,
  ) => void;
  readonly drawCornerBadge: (
    ctx: CanvasRenderingContext2D,
    text: string,
    pal: Hd2dPalette,
    tone?: ToneRamp | null,
    maxW?: number | null,
  ) => void;
  readonly drawPixelIcon5: (
    vCtx: CanvasRenderingContext2D,
    iconKey: string,
    x: number,
    y: number,
    hiCol: string,
    midCol: string,
    inkCol: string,
  ) => void;
  readonly measurePixelText: (text: string, scale?: number) => number;
  readonly drawPixelText: (
    vCtx: CanvasRenderingContext2D,
    text: string,
    cx: number,
    cy: number,
    hiCol: string,
    midCol: string,
    inkCol: string,
    scale?: number,
    align?: "left" | "center" | "right",
  ) => void;
  readonly drawPixelSeal: (
    vCtx: CanvasRenderingContext2D,
    label: string,
    cx: number,
    cy: number,
    prog: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
  ) => void;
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
  readonly clearPatternCache: () => void;
  readonly clearBackdropCache: () => void;
  readonly destroy: () => void;
}

export interface TheaterRenderContext {
  readonly kernel: StageCanvasKernel;
  readonly worldAdapters: WorldAdapterRegistry;
  readonly spriteBank?: SpriteBankAdapter | null;
}

export interface TheaterRenderFrameArgs {
  readonly vCtx: CanvasRenderingContext2D;
  readonly hCtx?: CanvasRenderingContext2D | null;
  readonly vw: number;
  readonly vh: number;
  readonly outW?: number;
  readonly outH?: number;
  readonly tSec: number;
  readonly dtSec?: number;
  readonly reduced?: boolean;
  readonly pal?: Hd2dPalette;
}

export interface Hd2dTheaterScene {
  readonly kind: Hd2dTheaterKind;
  readonly title: string;
  readonly rawText?: string;
  readonly payload?: Readonly<Record<string, unknown>>;
  readonly durationSec?: number;
}
