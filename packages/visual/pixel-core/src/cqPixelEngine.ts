export {
  BUILTIN_CLIPS,
  createSpringState,
  evalEase,
  sampleAnimation,
  sampleEffectTracks,
  samplePose,
  stepSpringPose,
} from "./engine/animation.js";

export type {
  DeriveRampOptions,
  PaletteSemanticEntry,
} from "./engine/gridAndColor.js";
export {
  buildColorLUT,
  CQ_ENGINE_VERSION,
  classifyPaletteSemantics,
  cloneData,
  cloneGrid,
  deriveCQRamp,
  getGridDims,
  hexToRGBA,
  hslToRgb,
  isDirectHexToken,
  isEmptyToken,
  readGridCell,
  rgbaToHex,
  rgbToHsl,
  VALID_BONE_ROLES,
  VALID_OUTLINES,
} from "./engine/gridAndColor.js";
export type {
  OutlineOptions,
  OutlineScratch,
  RasterizeLayerOptions,
} from "./engine/rasterizer.js";
export {
  applyInternalSelout,
  applyOutline,
  rasterizeLayer,
} from "./engine/rasterizer.js";
export type {
  ConnectedComponentResult,
  CqPixelRenderer,
  RenderBufferOptions,
  TrimGridResult,
} from "./engine/rendererAndTools.js";

export {
  autoFitRigStage,
  computeFrameCacheKey,
  computeRigBounds,
  convertLayerGridToMatrix,
  createRenderer,
  drawEllipse,
  drawLine,
  drawRect,
  extractConnectedComponent,
  extractMaskToLayer,
  floodFill,
  hitTest,
  mapToCell,
  renderToBuffer,
  setPixel,
  splitByComponents,
  trimGrid,
} from "./engine/rendererAndTools.js";
export {
  getOrderedLayers,
  normalizeRig,
  resolveBoneRole,
  resolveLayerGrid,
  resolveWorldTransforms,
  restoreBaseGrid,
  synthesizeFrames,
  validateRig,
} from "./engine/rigNormalize.js";

export {
  cleanupVectorGrid,
  rasterizePrimitivesToGrid,
} from "./engine/vectorRasterizer.js";
