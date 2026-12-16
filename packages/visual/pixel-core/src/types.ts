export type ToneKey = "RED" | "GOLD" | "CYAN" | "GREEN" | "VIOLET";
export type ColorThemeKey = "NEUTRAL" | ToneKey;
export type ElemRampKey = "fire" | "ice" | "lightning" | "poison" | "holy" | "void" | "steel";
export type StandMatKey = "hero_walnut" | "ally_ivory" | "foe_obsidian" | "boss_crimson";
export type AtmoKey = "day" | "dusk" | "night" | "war";
export type BiomeKey = "ruins" | "forest" | "town" | "mountain" | "castle";
export type OutlineMode = "none" | "cq02" | "px1" | "selout" | "rim";
export type BlendMode = "normal" | "add" | "screen";
export type BoneRole =
  | "head"
  | "body"
  | "wing_l"
  | "wing_r"
  | "arm"
  | "weapon"
  | "leg"
  | "prop"
  | "cape"
  | "hair"
  | "accessory"
  | "static";
export type AutoAnimPreset =
  "sheen_sweep" | "flicker" | "pulse_expand" | "jitter_arc" | "spin_slash" | "";
export type EaseName =
  | "linear"
  | "easeInQuad"
  | "easeOutQuad"
  | "easeInOutQuad"
  | "easeOutCubic"
  | "easeOutExpo"
  | "sinPulse";

export interface ToneRamp {
  readonly hi: string;
  readonly mid: string;
  readonly dark: string;
  readonly outline?: string;
}

export interface ElemRamp {
  readonly core: string;
  readonly hi: string;
  readonly mid: string;
  readonly dark: string;
  readonly outline: string;
}

export interface StandMaterial {
  readonly body: string;
  readonly shade: string;
  readonly bevel: string;
  readonly trim: string;
  readonly trimHi: string;
  readonly slot: string;
  readonly outline: string;
}

export interface DioramaAtmoSpec {
  readonly skyTop: string;
  readonly skyMid: string;
  readonly skyLow: string;
  readonly skyGlow: string;
  readonly cloudHi: string;
  readonly cloudLo: string;
  readonly far1: string;
  readonly far2: string;
  readonly farRim: string;
  readonly haze: string;
  readonly beam: string;
  readonly light: string;
  readonly lightCore: string;
  readonly groundTint: string;
  readonly vigTint: string;
}

export interface DioramaBiomeSpec {
  readonly midDark: string;
  readonly midBase: string;
  readonly midHi: string;
  readonly accent: string;
  readonly accentHi: string;
  readonly groundA: string;
  readonly groundB: string;
  readonly groundLine: string;
  readonly groundHi: string;
}

export interface DioramaSpec {
  readonly atmo: Record<AtmoKey, DioramaAtmoSpec>;
  readonly biomes: Record<BiomeKey, DioramaBiomeSpec>;
  readonly toneShift: number;
}

export interface OutlineSet {
  readonly ink: string;
  readonly warm: string;
  readonly cool: string;
  readonly moss: string;
  readonly stone: string;
}

export interface Hd2dPalette {
  readonly name: string;
  readonly mode: "hd2d_fullcolor";
  readonly K0: string;
  readonly K1: string;
  readonly K2: string;
  readonly K3: string;
  readonly RED: ToneRamp;
  readonly GOLD: ToneRamp;
  readonly CYAN: ToneRamp;
  readonly GREEN: ToneRamp;
  readonly VIOLET: ToneRamp;
  readonly OUTLINE: OutlineSet;
  readonly ELEM_RAMPS: Record<ElemRampKey, ElemRamp>;
  readonly STAND_MATS: Record<StandMatKey, StandMaterial>;
  readonly DIORAMA: DioramaSpec;
}

export interface Hd2dPaletteSpec {
  readonly name?: string;
  readonly K0?: string;
  readonly K1?: string;
  readonly K2?: string;
  readonly K3?: string;
  readonly RED?: ToneRamp;
  readonly GOLD?: ToneRamp;
  readonly CYAN?: ToneRamp;
  readonly GREEN?: ToneRamp;
  readonly VIOLET?: ToneRamp;
  readonly OUTLINE?: OutlineSet;
  readonly ELEM_RAMPS?: Record<ElemRampKey, ElemRamp>;
  readonly STAND_MATS?: Record<StandMatKey, StandMaterial>;
  readonly DIORAMA?: DioramaSpec;
  readonly toneShift?: number;
}

export interface SafeBox {
  readonly x0: number;
  readonly x1: number;
  readonly y0: number;
  readonly y1: number;
  readonly w: number;
  readonly h: number;
}

export interface StageMetrics {
  readonly w: number;
  readonly h: number;
  readonly vw: number;
  readonly vh: number;
  readonly scaleX: number;
  readonly scaleY: number;
  readonly scale: number;
  readonly pxScale: number;
  readonly tier: "compact" | "mobile" | "wide";
  readonly isNarrow: boolean;
  readonly isCompact: boolean;
  readonly padX: number;
  readonly padTop: number;
  readonly padBot: number;
  readonly safeBox: SafeBox;
}

export interface SafeBoxClampResult {
  readonly x: number;
  readonly y: number;
  readonly fitScale: number;
  readonly clampedX: boolean;
  readonly clampedY: boolean;
}

export interface PortraitHairRamp {
  readonly hi: string;
  readonly mid: string;
  readonly dark: string;
  readonly out: string;
}

export interface PortraitSkinRamp extends PortraitHairRamp {
  readonly blush: string;
}

export type PixelGrid = string[] | string[][];
export type RgbaTuple = [number, number, number, number];
export type AffineMatrix = [number, number, number, number, number, number];

export interface SocketCoord {
  x: number;
  y: number;
}

export interface SpringConfig {
  stiffness?: number;
  damping?: number;
  maxAngle?: number;
  maxOffset?: number;
  gainAngle?: number;
  gainOffset?: number;
}

export interface RigAnimConfig {
  bobY?: number;
  bobFreq?: number;
  bobX?: number;
  bobXFreq?: number;
  swayAngle?: number;
  swayFreq?: number;
  scalePulse?: number;
  pulseFreq?: number;
  phase?: number;
}

export interface EffectTrackAnim {
  ease?: EaseName;
  dx?: number;
  dy?: number;
  angleFrom?: number;
  angleTo?: number;
  scaleFrom?: number;
  scaleTo?: number;
  alphaFrom?: number;
  alphaTo?: number;
  fadeOutAfter?: number;
}

export interface CqPaletteEntry {
  hex: string;
  name?: string;
  group?: string;
}

export type CqPaletteMap = Record<string, string | CqPaletteEntry>;

export interface CqLayer {
  id: string;
  name: string;
  parentId: string | null;
  x: number;
  y: number;
  angle: number;
  scaleX: number;
  scaleY: number;
  pivotX: number;
  pivotY: number;
  flipX: boolean;
  flipY: boolean;
  opacity: number;
  visible: boolean;
  locked: boolean;
  blendMode: BlendMode;
  skipOutline: boolean;
  grid: PixelGrid;
  zIndex?: number;
  boneRole?: BoneRole;
  attachSocket?: string;
  sockets?: Record<string, SocketCoord>;
  spring?: boolean | SpringConfig;
  rigAnim?: RigAnimConfig;
  autoAnim?: AutoAnimPreset;
  frames?: PixelGrid[];
  fps?: number;
  loop?: boolean;
  baseGrid?: PixelGrid;
  anim?: EffectTrackAnim;
  paletteOverride?: Record<string, string | CqPaletteEntry>;
  coverFace?: boolean;
  rimStyle?: string;
}

export interface ClipKeyframe {
  t: number;
  dx?: number;
  dy?: number;
  dAngle?: number;
  scaleX?: number;
  scaleY?: number;
  opacity?: number;
  zIndex?: number;
  ease?: EaseName;
}

export interface CqClip {
  duration: number;
  loop?: boolean;
  tracks: Record<string, readonly ClipKeyframe[]>;
}

export interface CqRig {
  id: string;
  name: string;
  stageW: number;
  stageH: number;
  outlineMode: OutlineMode;
  outlineRatio: number;
  palette: Record<string, CqPaletteEntry>;
  mvuPalette?: Record<string, string>;
  anim?: EffectTrackAnim;
  clips?: Record<string, CqClip>;
  layers: CqLayer[];
}

export interface CqPrimitive {
  op: string;
  color?: string;
  c?: string;
  erase?: boolean;
  mirrorX?: boolean;
  filled?: boolean;
  thickness?: number;
  width?: number;
  x?: number;
  y?: number;
  x0?: number;
  y0?: number;
  x1?: number;
  y1?: number;
  x2?: number;
  y2?: number;
  x3?: number;
  y3?: number;
  w?: number;
  h?: number;
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  r?: number;
  angle?: number;
  deg?: number;
  startAngle?: number;
  endAngle?: number;
  points?: ReadonlyArray<readonly [number, number] | { readonly x: number; readonly y: number }>;
  pts?: ReadonlyArray<readonly [number, number] | { readonly x: number; readonly y: number }>;
}

export interface CqColorRamp {
  readonly hi: string;
  readonly mid: string;
  readonly dark: string;
  readonly deep: string;
  readonly selout: string;
}

export interface RenderBBox {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  empty: boolean;
}

export interface RenderBufferResult {
  width: number;
  height: number;
  data: Uint8ClampedArray;
  bbox: RenderBBox;
  cacheHit: boolean;
}

export interface WorldTransformEntry {
  mat: AffineMatrix;
  inv: AffineMatrix | null;
  opacity: number;
}

export interface SpringLayerState {
  prevX: number;
  prevY: number;
  ang: number;
  angVel: number;
  offX: number;
  offY: number;
  velX: number;
  velY: number;
}

export type SpringState = Map<string, SpringLayerState>;

export interface RigValidationResult {
  ok: boolean;
  errors: string[];
  warnings: string[];
}

export interface ChatPromptMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export type PartSlot = "head" | "torso" | "legs" | "hand" | "back";

export interface PartRecord {
  schema: "MVU_RIG_PART_V2";
  id: string;
  slot: PartSlot;
  name: string;
  hash: string;
  grid: string[][];
  originGroup: string;
  origWorldX: number;
  origWorldY: number;
  origStageW: number;
  origStageH: number;
  origZIndex: number;
  sockets: Record<string, SocketCoord> | null;
  pivotX: number;
  pivotY: number;
  attachOffsetX: number;
  attachOffsetY: number;
  hasIntegratedLegs: boolean;
  blendMode: BlendMode;
  skipOutline: boolean;
  createdAt: number;
}

export interface PartStorageAdapter {
  read(key: string): string | null;
  write(key: string, value: string): void;
}
