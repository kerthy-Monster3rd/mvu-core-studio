import type { MvuPluginV2 } from "@mvu/protocol";
import { buildStressCraftingCodexEntries } from "./codex.js";
import { MODULE_ID, MODULE_MANIFEST, MODULE_SCHEMA_VERSION, MODULE_VERSION } from "./manifest.js";
import { buildStressCraftingPanel } from "./panel.js";
import { MODULE_EXTRACTION_HINT, MODULE_GM_PROMPT } from "./prompts.js";
import {
  createInitialStressCraftingState,
  handleStressCraftingAction,
  migrateStressCraftingState,
  reduceStressCraftingState,
} from "./reducer.js";
import type { CraftRecipe, StressCraftingDelta, StressCraftingState } from "./schema.js";
import {
  CRAFT_RECIPES,
  MAX_CRAFTED_HISTORY,
  MAX_CRAFT_MATERIALS,
  validateStressCraftingDelta,
} from "./schema.js";

export type { CraftRecipe, StressCraftingDelta, StressCraftingState };
export {
  CRAFT_RECIPES,
  MAX_CRAFTED_HISTORY,
  MAX_CRAFT_MATERIALS,
  MODULE_ID,
  MODULE_MANIFEST,
  MODULE_SCHEMA_VERSION,
  MODULE_VERSION,
};

export function createStressCraftingPlugin(): MvuPluginV2<
  StressCraftingState,
  StressCraftingDelta
> {
  return {
    id: MODULE_ID,
    version: MODULE_VERSION,
    schemaVersion: MODULE_SCHEMA_VERSION,
    manifest: MODULE_MANIFEST,
    gmPrompt: MODULE_GM_PROMPT,
    initialState: createInitialStressCraftingState,
    migrate: (oldState) => migrateStressCraftingState(oldState),
    extractionSpec: {
      promptHint: MODULE_EXTRACTION_HINT,
      collectionCaps: {
        materials: MAX_CRAFT_MATERIALS,
        craftedItems: MAX_CRAFTED_HISTORY,
      },
      validate: validateStressCraftingDelta,
    },
    reduce: reduceStressCraftingState,
    handleAction: handleStressCraftingAction,
    buildCodexEntries: buildStressCraftingCodexEntries,
    buildDeclarativePanel: buildStressCraftingPanel,
    formatSummary: (state) =>
      `已锻造${state.craftedItems.length}件 | 营地蓝图rev.${state.gridRevision}`,
  };
}
