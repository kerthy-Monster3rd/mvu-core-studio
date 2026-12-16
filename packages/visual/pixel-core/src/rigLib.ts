export type {
  CqColorTheme,
  ProceduralPalettesResult,
  RigCustomColors,
} from "./rig/colorThemes.js";
export {
  adaptMvuPalette,
  buildProceduralPalettes,
  CQ_COLOR_THEMES,
  NEUTRAL_THEME,
  SEED_HAIR_SWATCHES,
  SEED_SKIN_SWATCHES,
  TONE_PALETTE_PROFILES,
} from "./rig/colorThemes.js";
export type {
  BuildHumanRigOptions,
  CharacterRig,
  CharacterRigMeta,
  GridPlacement,
  HumanRigDna,
  ProceduralFallbackParts,
  ResolvedRigAndPalette,
  ResolveRigOptions,
  TheaterFrameState,
} from "./rig/humanRigBuilder.js";
export {
  assemblePartsToRig,
  buildHumanRig,
  buildNeutralMannequinBody,
  buildProceduralFallbackParts,
  buildUniversalCQHeadBase,
  RIG_LIB_VER,
  resolveRigAndPalette,
  sampleTheaterRigPose,
} from "./rig/humanRigBuilder.js";
export type {
  BakedLayerResult,
  ChildAnchorResult,
  ContiguousSpan,
  DefaultPartAnchors,
  RigAnatomyItem,
  RigAnatomyResult,
  SplitLayerItem,
  SplitRigReport,
} from "./rig/partAnatomy.js";
export {
  analyzeRigAnatomy,
  bakeLayerToDirectHexWithOffset,
  buildDefaultPartAnchors,
  computeGridHash,
  countOpaquePixels,
  encodeChildAnchor,
  inferSlotForLayer,
  inspectSplittableRig,
  PART_SLOT_LABELS,
  trimPartGrid,
  VALID_PART_SLOTS,
  widestContiguousSpan,
} from "./rig/partAnatomy.js";
export type {
  AddPartInput,
  AddPartResult,
  DuplicatePartResult,
  PartLib,
} from "./rig/partLibStore.js";
export {
  createPartLib,
  PART_DISABLE_BUILTIN_KEY,
  PART_LIB_VER,
  PART_STORAGE_KEY,
} from "./rig/partLibStore.js";
