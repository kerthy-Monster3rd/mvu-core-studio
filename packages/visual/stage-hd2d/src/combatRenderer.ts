/**
 * L2b · CombatRendererModule — HD-2D 7-layer combat theater rendering pipeline.
 * Pure TypeScript port of MVU-Project-Masic 03-l2b-combat-renderer.js.
 * Pure DI module: zero host globals, zero global probing, zero unsafe casts.
 *
 * Thin aggregation facade composing strictly acyclic submodules under `./combat/`.
 */
import { COMBAT_BIOME_KEYS, COMBAT_CADENCE_PROFILES, COMBAT_LABELS } from "./combat/constants.js";
import { createCombatDeckHelper } from "./combat/deck.js";
import { createCombatHudAndLayout } from "./combat/hudAndLayout.js";
import { createCombatNormalizeHelper } from "./combat/normalize.js";
import { createCombatTokenPainter } from "./combat/tokenPainter.js";
import type { CombatRendererDeps, CombatRendererModule } from "./combat/types.js";
import { createCombatVfxPipeline } from "./combat/vfxPipeline.js";

export type {
  CombatAtmoFocus,
  CombatAtomicBeat,
  CombatAtomicContext,
  CombatAtomicControl,
  CombatAtomicScene,
  CombatAtomicUnit,
  CombatBeatArtifact,
  CombatBeatIntensity,
  CombatBeatOrthoTags,
  CombatBeatRoll,
  CombatBeatSnapshot,
  CombatCadenceProfile,
  CombatDeckMeta,
  CombatDeckSummary,
  CombatFieldHazard,
  CombatFloorCtxInput,
  CombatFxCoord,
  CombatFxState,
  CombatImpactVignetteConfig,
  CombatLightningOpts,
  CombatNonRepeatingDeck,
  CombatNormalizeInput,
  CombatNormalizedBeat,
  CombatNormalizedContext,
  CombatNormalizedControl,
  CombatNormalizedData,
  CombatParserLike,
  CombatRecipe,
  CombatRecipeLabels,
  CombatRecipeLock,
  CombatRenderFrameResult,
  CombatRenderRect,
  CombatRendererDeps,
  CombatRendererModule,
  CombatRoundInfo,
  CombatSceneInput,
  CombatSpriteBankLike,
  CombatSpriteDrawAnimState,
  CombatSpriteDrawOpts,
  CombatSpriteTokenEntry,
  CombatStageHooks,
  CombatTrigger,
  CombatUnitStatus,
  CombatVfxExtLike,
  CombatVisualFrame,
  CombatVisualUnit,
  CombatWeaponArchetype,
  CombatWeaponVariantDef,
  CombatWeaponVariantOwner,
  CombatWrapShieldOpts,
} from "./combat/types.js";

export { COMBAT_BIOME_KEYS, COMBAT_CADENCE_PROFILES, COMBAT_LABELS };

export function createCombatRendererModule(deps: CombatRendererDeps): CombatRendererModule {
  const {
    kernel: K,
    vfxExt: V,
    parser: P,
    worldAdapters: WA,
    spriteBank = null,
    stageHooks = null,
  } = deps;

  const deckHelper = createCombatDeckHelper({
    kernel: K,
    parser: P,
    worldAdapters: WA,
  });

  const normalizeHelper = createCombatNormalizeHelper({
    kernel: K,
    parser: P,
    createNonRepeatingDeck: deckHelper.createNonRepeatingDeck,
  });

  const tokenPainter = createCombatTokenPainter({
    kernel: K,
    worldAdapters: WA,
    spriteBank,
  });

  const vfxPipeline = createCombatVfxPipeline({
    kernel: K,
    vfxExt: V,
    worldAdapters: WA,
  });

  const hudAndLayout = createCombatHudAndLayout({
    kernel: K,
    vfxExt: V,
    worldAdapters: WA,
    stageHooks,
    tokenPainter,
    vfxPipeline,
  });

  const clearCache = (): void => {
    K.clearBackdropCache();
    tokenPainter.clearCqCache();
  };

  return {
    BIOME_KEYS: COMBAT_BIOME_KEYS,
    LABELS: COMBAT_LABELS,
    CADENCE_PROFILES: COMBAT_CADENCE_PROFILES,
    createNonRepeatingDeck: deckHelper.createNonRepeatingDeck,
    normalizeData: normalizeHelper.normalizeData,
    parse: normalizeHelper.normalizeData,
    getDurationMs: normalizeHelper.getDurationMs,
    getPreviewMs: normalizeHelper.getPreviewMs,
    getTriggers: normalizeHelper.getTriggers,
    renderFrame: hudAndLayout.renderFrame,
    render: hudAndLayout.renderFrame,
    clearCache,
    dispose: clearCache,
  };
}
