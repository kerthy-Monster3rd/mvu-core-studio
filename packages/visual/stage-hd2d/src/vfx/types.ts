import type { AtmoKey, ElemRamp, Hd2dPalette, ToneRamp } from "@mvu/pixel-core";

export type VfxToneLike = ToneRamp & {
  readonly core?: string;
};

export interface WrapShieldOpts {
  readonly fade?: number;
  readonly variantId?: string;
  readonly cracking?: boolean;
}

export interface AngularLightningOpts {
  readonly segs?: number;
  readonly amp?: number;
  readonly branches?: number;
  readonly noEndSpark?: boolean;
}

export interface Hd2dAtmosphereContext {
  readonly atmo?: AtmoKey | string;
}

export interface Hd2dAtmosphereFocusConfig {
  readonly active?: boolean;
  readonly focusX?: number;
  readonly focusY?: number;
  readonly ramp?: Partial<ElemRamp> | null;
  readonly tone?: Partial<ToneRamp> | null;
  readonly intensity?: number;
  readonly mode?: string;
  readonly windP?: number;
}

export interface Hd2dImpactVignetteConfig {
  readonly vigAlpha: number;
  readonly letterboxAmt: number;
  readonly ramp?: Partial<ElemRamp> | null;
}

export interface CombatVfxExtApi {
  readonly drawMaterializedBow: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    drawAmt: number,
    recoil: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId?: string,
  ) => void;
  readonly drawMaterializedCrossbow: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    loaded: boolean,
    recoil: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId?: string,
  ) => void;
  readonly drawMaterializedFirearm: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    recoil: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId?: string,
  ) => void;
  readonly drawMaterializedStaff: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    charge: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId?: string,
  ) => void;
  readonly drawArrowProjectile: (
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    sc: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    yOff?: number,
    arcLift?: number,
    showWeapon?: boolean,
    variantId?: string,
  ) => void;
  readonly drawCrossbowBolt: (
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    sc: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    yOff?: number,
    variantId?: string,
  ) => void;
  readonly drawArcaneBolt: (
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    sc: number,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    mat?: string,
  ) => void;
  readonly drawThrustCone: (
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    prog: number,
    dir: number,
    sc: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    isLightRapier?: boolean,
    variantId?: string,
  ) => void;
  readonly drawKineticBurst: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    prog: number,
    sc: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId?: string,
  ) => void;
  readonly drawMuzzleScatter: (
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    sc: number,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    pellets?: number,
    variantId?: string,
  ) => void;
  readonly drawSmokeBlast: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    groundY: number,
    baseHalfW: number,
    prog: number,
    seed: number,
    pal: Hd2dPalette,
  ) => void;
  readonly drawFlamePillar: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    groundY: number,
    maxH: number,
    baseHalfW: number,
    prog: number,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    coreTone?: ToneRamp | null,
  ) => void;
  readonly drawWrapShield: (
    vCtx: CanvasRenderingContext2D,
    style: string,
    cx: number,
    groundY: number,
    dir: number,
    prog: number,
    rippleP: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    opts?: WrapShieldOpts,
  ) => void;
  readonly drawCrescentSmear: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    dir: number,
    prog: number,
    pal: Hd2dPalette,
    tone: VfxToneLike,
    isCrit?: boolean,
  ) => void;
  readonly drawAngularLightning: (
    vCtx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    isHeavy?: boolean,
    prog?: number,
    opts?: AngularLightningOpts,
  ) => void;
  readonly drawTetherLash: (
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId?: string,
  ) => void;
  readonly drawArcLobProjectile: (
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId?: string,
  ) => void;
  readonly drawCqMagicCircle: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    prog: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
  ) => void;
  readonly drawCqBubble: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
  ) => void;
  readonly drawCqToxicSplash: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    groundY: number,
    prog: number,
    sc: number,
    seed: number,
    pal: Hd2dPalette,
  ) => void;
  readonly drawMeleeWeaponSweep: (
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    prog: number,
    sc: number,
    weaponKey: string,
    pal: Hd2dPalette,
    tone: ToneRamp,
    isHeavy?: boolean,
    variantId?: string,
  ) => void;
  readonly drawHammerWeapon: (
    vCtx: CanvasRenderingContext2D,
    targetX: number,
    targetY: number,
    dir: number,
    actP: number,
    sc: number,
    pal: Hd2dPalette,
    mTone: ToneRamp,
    intensityTier?: number,
    isHighDrop?: boolean,
    isLowSweep?: boolean,
    variantId?: string,
  ) => void;
  readonly drawSkyDropWeapon: (
    vCtx: CanvasRenderingContext2D,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    sc: number,
    mat: string,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    isHeavy?: boolean,
  ) => void;
  readonly drawSpellBarrage: (
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    sc: number,
    mat: string,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    count?: number,
    variantId?: string,
  ) => void;
  readonly drawFrostSpike: (
    vCtx: CanvasRenderingContext2D,
    baseX: number,
    groundY: number,
    h: number,
    halfW: number,
    tilt: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
  ) => void;
  readonly drawHd2dAtmosphere: (
    vCtx: CanvasRenderingContext2D,
    vw: number,
    vh: number,
    horizonY: number,
    ctx5: Hd2dAtmosphereContext | null | undefined,
    tSec: number,
    pal: Hd2dPalette,
    focusCfg?: Hd2dAtmosphereFocusConfig | null,
  ) => void;
  readonly drawElementalShatterShards: (
    vCtx: CanvasRenderingContext2D,
    vw: number,
    vh: number,
    epicX: number,
    epicY: number,
    dir: number,
    ep: number,
    seed: number,
    moveScale: number,
    ramp?: Partial<ElemRamp> | null,
    isExecute?: boolean,
  ) => void;
  readonly drawHd2dImpactVignette: (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    focusX: number,
    focusY: number,
    cfg: Hd2dImpactVignetteConfig | null | undefined,
    pal: Hd2dPalette,
  ) => void;
}

export interface Point2D {
  readonly x: number;
  readonly y: number;
}

export function resolveAtmoKey(raw: string | undefined): AtmoKey {
  if (raw === "day" || raw === "dusk" || raw === "night" || raw === "war") return raw;
  return "night";
}

export function vfxHexToRgba(hex: string, alpha: number): string {
  const s = String(hex || "#181425").replace("#", "");
  const r = parseInt(s.slice(0, 2), 16) || 24;
  const g = parseInt(s.slice(2, 4), 16) || 20;
  const b = parseInt(s.slice(4, 6), 16) || 37;
  return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, alpha)).toFixed(3)})`;
}

// Layer 3 · HD-2D 自然氛围光与地平过渡光（含蓄力/施法局部光环，彻底替代旧示波器）
