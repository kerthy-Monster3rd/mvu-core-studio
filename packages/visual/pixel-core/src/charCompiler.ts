/**
 * MVU_CHAR_COMPILER v3.0.0 — Pure neutral chassis + 1D/custom-part blueprint compiler.
 * Zero DOM / Zero Node / Zero ST globals.
 */
import { cloneData } from "./cqPixelEngine.js";
import { BUILTIN_PALETTES, isRecord } from "./palettes.js";
import type { ChatPromptMessage, ColorThemeKey, CqRig, Hd2dPalette, ToneRamp } from "./types.js";

export const COMPILER_VER = "3.0.0-pure-chassis-compiler";

export const VALID_HEAD_BASES = ["female", "universal", "male"] as const;
export const VALID_FACES = [
  "smile",
  "determined",
  "cold",
  "glow",
  "scarred",
  "visor_scan",
] as const;
export const VALID_GARBS = ["neutral"] as const;
export const VALID_HAIRS = ["none"] as const;
export const VALID_HEADWEARS = ["none"] as const;
export const VALID_HEADS = ["none"] as const;
export const VALID_BACKS = ["none"] as const;
export const VALID_HANDS = ["none"] as const;
export const VALID_POSES = ["stand", "float", "downed"] as const;

export type HeadBaseSlot = (typeof VALID_HEAD_BASES)[number];
export type FaceSlot = (typeof VALID_FACES)[number];
export type PoseSlot = (typeof VALID_POSES)[number];

export interface CharBlueprintSlots {
  headBase: string;
  face: string;
  body: string;
  garb: string;
  hair: string;
  headwear: string;
  head: string;
  back: string;
  hand: string;
  pose: PoseSlot;
}

export interface CharBlueprintColors {
  hair: string | null;
  eye: string | null;
  skin: string | null;
  blush: string | null;
  garbMain: string | null;
  garbTrim: string | null;
  accent: string | null;
  metal: string | null;
}

export interface CharBlueprint {
  schema: "MVU_CHAR_BLUEPRINT_V7_PURE";
  name: string;
  archetype: string;
  slots: CharBlueprintSlots;
  colors: CharBlueprintColors;
  customParts: Record<string, unknown> | null;
}

export interface StoryCharMeta {
  role?: string;
  camp?: string;
  keywords?: readonly string[];
}

export interface BuildBlueprintPromptOptions {
  systemPromptOverride?: string;
  injectBible?: boolean;
  aestheticBibleText?: string;
}

export interface HumanRigBuildSpec {
  headBase: string;
  hairSlot: string;
  headSlot: string;
  faceSlot: string;
  garbSlot: string;
  handSlot: string;
  backSlot: string;
  poseState: PoseSlot;
  blushMode: "none" | "auto";
}

export interface CharRigLibAdapter {
  buildHumanRig(
    spec: HumanRigBuildSpec,
    pal: Hd2dPalette,
    tone: ToneRamp,
    theme: ColorThemeKey,
    opts?: { customColors?: CharBlueprintColors },
  ): CqRig;
}

export interface CharSemanticCodecAdapter {
  decompileIsolatedTextToRig?(
    bp: CharBlueprint,
    ruleProfile: unknown,
    opts?: { rigLib?: CharRigLibAdapter | null },
  ): { rig: CqRig };
}

export interface CompileBlueprintOptions {
  roleContext?: string;
  rigLib?: CharRigLibAdapter | null;
  semanticCodec?: CharSemanticCodecAdapter | null;
  palette?: Hd2dPalette;
}

export interface CompileBlueprintResult {
  rig: CqRig;
  blueprint: CharBlueprint;
  signature: string;
  recolorStats: { customParts?: number; procedural?: number };
}

function fnv1a(str: string): string {
  let h = 2166136261 >>> 0;
  const s = String(str || "");
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h.toString(36);
}

function readOptString(val: unknown): string | null {
  if (typeof val === "string" && val.length > 0) return val;
  return null;
}

function pickValid(val: unknown, list: readonly string[], fallback: string): string {
  if (typeof val === "string" && (list.includes(val) || val.startsWith("cpart:"))) {
    return val;
  }
  return fallback;
}

function pickPose(val: unknown): PoseSlot {
  if (val === "stand" || val === "float" || val === "downed") return val;
  return "stand";
}

export function extractStoryAppearance(
  _charName: string,
  storyText?: string,
  charMeta?: StoryCharMeta | null,
): string {
  const meta = charMeta && typeof charMeta === "object" ? charMeta : {};
  const chunks: string[] = [];
  if (meta.role) chunks.push("职阶:" + meta.role);
  if (meta.camp) chunks.push("阵营:" + meta.camp);
  if (Array.isArray(meta.keywords) && meta.keywords.length) {
    chunks.push("关键词:" + meta.keywords.slice(0, 5).join("/"));
  }
  const raw = String(storyText || "")
    .replace(/\r\n/g, "\n")
    .trim();
  if (raw) chunks.push("描述:" + raw.slice(0, 220));
  return chunks.join(" | ").slice(0, 320);
}

export function validateBlueprintSemantics(bp: CharBlueprint, roleContext = ""): CharBlueprint {
  const out = cloneData(bp);
  const probe = String(out.name + " " + roleContext + " " + (out.archetype || "")).toLowerCase();
  const isGrim = /反派|魔王|暗夜|刺客|硬汉|冷峻|冷酷|villain|boss/.test(probe);
  const isMale = /男|少年|大叔|铁拳|male/.test(probe);
  out.slots.hand = "none";
  if (isMale && !bp.slots.headBase) out.slots.headBase = "male";
  if ((isGrim || out.slots.headBase === "male") && out.colors && !out.colors.blush) {
    out.colors.blush = "none";
  }
  return out;
}

export function formatBibleAppendText(bibleText?: string): string {
  const trimmed = String(bibleText || "").trim();
  if (!trimmed) return "";
  return "\n\n【用户美学规范附加约束】\n" + trimmed.slice(0, 1200);
}

export function getDefaultSubSystemPrompt(): string {
  return `你是《克鲁塞德战记》(Crusaders Quest) 资深像素角色配色与造型主美（无固定题材或预设服装限制）。
你热爱精益求精、明快且富有层次感的像素色彩搭配，绝不容许发色与服装糊成一团或使用死黑 #000000。
请调动你对经典像素画色相偏移（Hue-Shifting）与 CQ 角色高反差配色的专业直觉，根据角色描述输出唯一一个合法 JSON：
{
  "name": "角色短名(2-6字)",
  "slots": {
    "headBase": "female | universal | male",
    "face": "smile | determined | cold | glow | scarred | visor_scan",
    "pose": "stand | float | downed"
  },
  "colors": {
    "hair": "#RRGGBB", "eye": "#RRGGBB", "skin": "#f8d8ba", "blush": "auto 或 none",
    "garbMain": "#RRGGBB", "garbTrim": "#RRGGBB", "accent": "#RRGGBB", "metal": "#RRGGBB"
  }
}`;
}

export function buildSubApiBlueprintPrompt(
  charName: string,
  storyContext?: string,
  _manifest?: unknown,
  usedSignatures?: readonly string[],
  opts: BuildBlueprintPromptOptions = {},
): ChatPromptMessage[] {
  const customSys =
    typeof opts.systemPromptOverride === "string" && opts.systemPromptOverride.trim()
      ? opts.systemPromptOverride.trim()
      : getDefaultSubSystemPrompt();
  const bibleBlock =
    opts.injectBible !== false ? formatBibleAppendText(opts.aestheticBibleText) : "";
  const sys = customSys + bibleBlock;
  const avoidNote =
    Array.isArray(usedSignatures) && usedSignatures.length
      ? "\n已占用组合指纹：" + usedSignatures.slice(-6).join(", ")
      : "";
  const usr =
    "角色：" +
    (charName || "新角色") +
    "\n描述：" +
    (storyContext || "自定义角色") +
    avoidNote +
    "\n请严格只输出一个合法 JSON 对象。";
  return [
    { role: "system", content: sys },
    { role: "user", content: usr },
  ];
}

export function normalizeBlueprint(raw: unknown): CharBlueprint {
  const src: Record<string, unknown> = isRecord(raw) ? raw : {};
  const sl: Record<string, unknown> = isRecord(src.slots)
    ? src.slots
    : isRecord(src.parts)
      ? src.parts
      : {};
  const colors: Record<string, unknown> = isRecord(src.colors) ? src.colors : {};
  const rawHw = sl.headwear !== undefined ? sl.headwear : sl.head;
  const rawBody = sl.body || sl.garb || sl.torso;

  return {
    schema: "MVU_CHAR_BLUEPRINT_V7_PURE",
    name: String(src.name || "未命名角色").trim(),
    archetype: String(src.archetype || "").trim(),
    slots: {
      headBase: pickValid(sl.headBase, VALID_HEAD_BASES, "female"),
      face: pickValid(sl.face, VALID_FACES, "smile"),
      body: pickValid(rawBody, VALID_GARBS, "neutral"),
      garb: pickValid(rawBody, VALID_GARBS, "neutral"),
      hair: pickValid(sl.hair, VALID_HAIRS, "none"),
      headwear: pickValid(rawHw, VALID_HEADWEARS, "none"),
      head: pickValid(rawHw, VALID_HEADWEARS, "none"),
      back: pickValid(sl.back, VALID_BACKS, "none"),
      hand: "none",
      pose: pickPose(sl.pose),
    },
    colors: {
      hair: readOptString(colors.hair),
      eye: readOptString(colors.eye),
      skin: readOptString(colors.skin),
      blush: readOptString(colors.blush),
      garbMain: readOptString(colors.garbMain) || readOptString(colors.garb),
      garbTrim: readOptString(colors.garbTrim) || readOptString(colors.trim),
      accent: readOptString(colors.accent),
      metal: readOptString(colors.metal),
    },
    customParts: isRecord(src.customParts) ? src.customParts : null,
  };
}

export function computeBlueprintSignature(bp: unknown): string {
  const n = normalizeBlueprint(bp);
  return (
    "bp_" +
    fnv1a(
      [
        n.slots.headBase,
        n.slots.face,
        n.slots.body,
        n.slots.headwear,
        n.slots.back,
        n.colors.hair || "",
        n.colors.garbMain || "",
      ].join("|"),
    )
  );
}

export function compileBlueprint(
  rawBlueprint: unknown,
  _unused?: unknown,
  opts: CompileBlueprintOptions = {},
): CompileBlueprintResult {
  const bp = validateBlueprintSemantics(normalizeBlueprint(rawBlueprint), opts.roleContext || "");
  const lib = opts.rigLib ?? null;
  if (
    bp.customParts &&
    Object.keys(bp.customParts).length > 0 &&
    opts.semanticCodec &&
    typeof opts.semanticCodec.decompileIsolatedTextToRig === "function"
  ) {
    const dec = opts.semanticCodec.decompileIsolatedTextToRig(bp, null, { rigLib: lib });
    return {
      rig: dec.rig,
      blueprint: bp,
      signature: computeBlueprintSignature(bp),
      recolorStats: { customParts: Object.keys(bp.customParts).length },
    };
  }
  if (!lib || typeof lib.buildHumanRig !== "function") {
    throw new Error("MVU_CHAR_COMPILER requires an injected rigLib with buildHumanRig");
  }
  const pal = opts.palette ?? BUILTIN_PALETTES.octopath_hd2d;
  if (!pal) {
    throw new Error("MVU_CHAR_COMPILER requires a valid Hd2dPalette");
  }
  const rig = lib.buildHumanRig(
    {
      headBase: bp.slots.headBase,
      hairSlot: "none",
      headSlot: bp.slots.headwear,
      faceSlot: bp.slots.face,
      garbSlot: bp.slots.body,
      handSlot: "none",
      backSlot: bp.slots.back,
      poseState: bp.slots.pose,
      blushMode: bp.colors.blush === "none" ? "none" : "auto",
    },
    pal,
    pal.GOLD,
    "NEUTRAL",
    { customColors: bp.colors },
  );
  rig.name = bp.name;
  rig.id = "bp_" + fnv1a(bp.name + "_" + computeBlueprintSignature(bp));
  const colorCount = Object.values(bp.colors).filter((v) => v !== null && v.length > 0).length;
  return {
    rig,
    blueprint: bp,
    signature: computeBlueprintSignature(bp),
    recolorStats: { procedural: colorCount },
  };
}
