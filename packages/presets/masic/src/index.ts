import { createAtlasPlugin } from "@mvu/plugin-atlas";
import { createCoreStatsRefPlugin } from "@mvu/plugin-core-stats-ref";
import { createD20CombatPlugin } from "@mvu/plugin-d20-combat";
import { createItemsEconomyPlugin } from "@mvu/plugin-items-economy";
import {
  createMasicDslRoutes,
  MASIC_V810_MAIN_GM_PACK,
  MASIC_V810_SUBAPI_PACK,
} from "@mvu/plugin-masic-prompt-pack";
import { createMemoryCodexPlugin } from "@mvu/plugin-memory-codex";
import { createMvuBasePlugin } from "@mvu/plugin-mvu-base";
import type { MvuRulepackPreset } from "@mvu/protocol";
import { createAtlasCanvasViewRenderer } from "@mvu/view-atlas";
import { translateMasicInitSeed } from "./initSeed.js";
import { createMasicStageProjectionAdapter } from "./stageProjection.js";
import { buildMasicWorldbookSyncEntries } from "./worldbookProjection.js";

export { translateMasicInitSeed } from "./initSeed.js";
export {
  createMasicStageProjectionAdapter,
  MASIC_STAGE_PROJECTION_ADAPTER_ID,
} from "./stageProjection.js";
export type { CreateMasicDefaultTagRenderersOptions } from "./tagRenderers.js";
export { classifyMasicD20RollOutcome, createMasicDefaultTagRenderers } from "./tagRenderers.js";
export { buildMasicWorldbookSyncEntries } from "./worldbookProjection.js";

export const MASIC_RULEPACK_PRESET_ID = "masic-v810" as const;

export function createMasicRulepackPreset(): MvuRulepackPreset {
  return {
    id: MASIC_RULEPACK_PRESET_ID,
    name: "Masic v8.1.0 D20 RPG Preset",
    description:
      "Complete Masic v8.1.0 ruleset bundle: mvu-base, d20-combat, items-economy, atlas, memory-codex, Atlas Canvas view, verbatim prompt packs, and DSL routes.",
    registerDefaultPlugins: (register) => {
      register(createCoreStatsRefPlugin());
    },
    registerPackPlugins: (register) => {
      register(createMvuBasePlugin());
      register(createD20CombatPlugin());
      register(createItemsEconomyPlugin());
      register(createAtlasPlugin());
      register(createMemoryCodexPlugin());
    },
    createCustomViews: () => [createAtlasCanvasViewRenderer()],
    mainGmPromptPacks: [MASIC_V810_MAIN_GM_PACK],
    subApiPromptPacks: [MASIC_V810_SUBAPI_PACK],
    createDslRoutes: () => createMasicDslRoutes(),
    translateInitSeed: translateMasicInitSeed,
    buildWorldbookSyncEntries: buildMasicWorldbookSyncEntries,
    createStageProjectionAdapter: createMasicStageProjectionAdapter,
  };
}
