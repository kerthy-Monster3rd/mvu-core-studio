import type { BlendMode, CqLayer, CqPaletteEntry, CqPrimitive, CqRig } from "../types.js";

export type AnchorAlignX = "left" | "center" | "right";
export type AnchorAlignY = "top" | "center" | "bottom";

export interface SemanticAnchorDef {
  readonly x: number;
  readonly y: number;
  readonly alignX: AnchorAlignX;
  readonly alignY: AnchorAlignY;
  readonly desc: string;
}

// v3.1 纯几何方位锚点表（零具象物品绑定，仅定义人体相对方位，可配合 alignX/alignY 与 dx/dy 自由调节）

export interface SemanticAlphabet {
  empty: string;
  highlight: string;
  eyeWhite: string;
  ivory: string;
  ink: string;
  hair: string[];
  garb: string[];
  trim: string[];
  metal: string[];
  accent: string[];
  skin: string[];
  blush: string[];
  lip: string[];
  eye: string[];
}

export interface SemanticSlotConfig {
  label: string;
  socket: string;
  zIndex: number;
  mode: string;
  maxW: number;
  maxH: number;
  ox: number;
  oy: number;
  defaultAnchor: string;
}

export interface SemanticRuleProfile {
  schema: string;
  id: string;
  label: string;
  facing: string;
  alphabet: SemanticAlphabet;
  slots: Record<string, SemanticSlotConfig>;
  aesthetics: string[];
}

export interface SemanticRuleProfileOverrides {
  id?: string;
  label?: string;
  facing?: string;
  alphabet?: Partial<SemanticAlphabet>;
  slots?: Record<string, Partial<SemanticSlotConfig>>;
  aesthetics?: readonly string[];
}

export interface SemanticCustomColors {
  hair?: string;
  eye?: string;
  skin?: string;
  blush?: string;
  garb?: string;
  garbMain?: string;
  trim?: string;
  garbTrim?: string;
  accent?: string;
  metal?: string;
}

export interface SemanticRigLibDeps {
  buildProceduralPalettes?: (
    arg0: null,
    arg1: null,
    theme: string,
    flag: boolean,
    customColors: SemanticCustomColors,
  ) => { cqPalette: Record<string, CqPaletteEntry>; mvuPalette?: Record<string, string> | null };
  buildHumanRig?: (
    slotSpec: {
      headBase: string;
      faceSlot: string;
      garbSlot: string;
      hairSlot: string;
      headSlot: string;
      backSlot: string;
      handSlot: string;
      poseState: string;
      blushMode: string;
    },
    arg1: null,
    arg2: null,
    theme: string,
    opts: {
      fallbackSilhouette: boolean;
      customColors: SemanticCustomColors;
    },
  ) => CqRig;
}

export interface SemanticPrimitiveSpec extends CqPrimitive {
  token?: string;
}

export interface SemanticSlotSpec {
  id?: string;
  name?: string;
  anchor?: string;
  alignX?: AnchorAlignX;
  alignY?: AnchorAlignY;
  ox?: number;
  oy?: number;
  x?: number;
  y?: number;
  dx?: number;
  dy?: number;
  w?: number;
  h?: number;
  yDx?: number;
  yDy?: number;
  zIndex?: number;
  angle?: number;
  socket?: string;
  coordSpace?: string;
  coverFace?: boolean;
  eyeSafe?: boolean;
  autoShade?: boolean | "auto" | "force";
  rimStyle?: string;
  autoRim?: boolean | string;
  blendMode?: BlendMode;
  skipOutline?: boolean;
  flipX?: boolean;
  flipY?: boolean;
  mirrorX?: boolean;
  cleanup?: boolean;
  primitives?: SemanticPrimitiveSpec[];
  subShapes?: SemanticSlotSpec[];
  yRows?: string[] | string;
  rows?: string[] | string;
  lines?: string[] | string;
  grid?: string[] | string;
  pixels?: string[] | string;
  colors?: SemanticCustomColors;
  colorsOverride?: SemanticCustomColors;
}

export interface AnchorOriginResult {
  oxVal: number;
  oyVal: number;
  anchorUsed: string | null;
}

export interface ColorStatEntry {
  hex: string;
  key: string;
  r: number;
  g: number;
  b: number;
  h: number;
  s: number;
  l: number;
  lum: number;
  total: number;
  headCnt: number;
  torsoCnt: number;
  backCnt: number;
  nearFaceCnt: number;
  inFaceCnt: number;
  crownCnt: number;
  coords: Array<[number, number]>;
}

export interface AssignedColorInfo extends ColorStatEntry {
  channel: string;
  step: number;
}

export interface FaceBoxBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  cx: number;
  cy: number;
}

export interface SpatialSemanticsResult {
  assigned: Map<string, AssignedColorInfo>;
  byChannel: Record<string, AssignedColorInfo[]>;
  colors: {
    hair: string;
    eye: string;
    skin: string;
    garb: string;
    trim: string;
    accent: string;
    metal: string;
  };
  faceBox: FaceBoxBounds | null;
  layerEntries: Array<{ layer: CqLayer; slot: string; tx: number; ty: number }>;
}

export interface IsolatedPartEntry {
  slot: string;
  id: string;
  name?: string;
  desc?: string;
  parentId: string | null;
  attachSocket: string | null;
  x: number;
  y: number;
  pivot: [number, number];
  zIndex: number;
  width: number;
  height?: number;
  opaquePixels?: number;
  usedTokens?: string[];
  recommendPrimitives?: boolean;
  flipX?: boolean;
  flipY?: boolean;
  yRows?: string[];
  grid: string[];
}

export interface IsolatedRefBundle {
  schema: "MVU_ISOLATED_REF_V1";
  ruleId: string;
  name: string;
  stageW: number;
  stageH: number;
  colors: Record<string, string>;
  parts: IsolatedPartEntry[];
  stats?: { partCount: number; totalOpaque: number };
}

export interface TranslateRigResult {
  bundle: IsolatedRefBundle;
  isolatedText: string;
  stats: { partCount: number; totalOpaque: number };
}

export interface DecompileResult {
  rig: CqRig;
  schema: "MVU_ISOLATED_REF_V1" | "MVU_CHAR_BLUEPRINT_V6_HYBRID";
  warnings: string[];
  stats: { layerCount: number; stageW: number; stageH: number };
}

export interface LintCqRigResult {
  ok: boolean;
  score: number;
  errors: string[];
  warnings: string[];
  fixes: string[];
  failedSlots?: string[];
  summary: string;
}

export interface AsciiViewportLayerStat {
  id: string;
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
  cx: number;
  pxCnt: number;
}

export interface AsciiViewportResult {
  text: string;
  width: number;
  height: number;
  layerStats: AsciiViewportLayerStat[];
}

export interface ShadeChannelDef {
  readonly hi: string;
  readonly mid: string;
  readonly dark: string;
  readonly rim: string;
}

export interface DecompileOptions {
  rigLib?: SemanticRigLibDeps;
  autoFit?: boolean;
}
