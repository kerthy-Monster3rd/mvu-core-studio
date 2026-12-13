import type { MvuPluginV2 } from "@mvu/protocol";
import { buildStressPawnshopCodexEntries } from "./codex.js";
import {
  MODULE_ID,
  MODULE_MANIFEST,
  MODULE_SCHEMA_VERSION,
  MODULE_VERSION
} from "./manifest.js";
import { buildStressPawnshopPanel } from "./panel.js";
import { MODULE_EXTRACTION_HINT, MODULE_GM_PROMPT } from "./prompts.js";
import {
  createInitialStressPawnshopState,
  handleStressPawnshopAction,
  handleStressPawnshopEvent,
  migrateStressPawnshopState,
  reduceStressPawnshopState
} from "./reducer.js";
import type { PawnStockItem, StressPawnshopDelta, StressPawnshopState } from "./schema.js";
import { MAX_PAWN_STOCK_ITEMS, validateStressPawnshopDelta } from "./schema.js";

export type { PawnStockItem, StressPawnshopDelta, StressPawnshopState };
export {
  MAX_PAWN_STOCK_ITEMS,
  MODULE_ID,
  MODULE_MANIFEST,
  MODULE_SCHEMA_VERSION,
  MODULE_VERSION
};

export function createStressPawnshopPlugin(): MvuPluginV2<StressPawnshopState, StressPawnshopDelta> {
  return {
    id: MODULE_ID,
    version: MODULE_VERSION,
    schemaVersion: MODULE_SCHEMA_VERSION,
    manifest: MODULE_MANIFEST,
    gmPrompt: MODULE_GM_PROMPT,
    initialState: createInitialStressPawnshopState,
    migrate: oldState => migrateStressPawnshopState(oldState),
    extractionSpec: {
      promptHint: MODULE_EXTRACTION_HINT,
      collectionCaps: { stock: MAX_PAWN_STOCK_ITEMS },
      validate: validateStressPawnshopDelta
    },
    reduce: reduceStressPawnshopState,
    handleAction: handleStressPawnshopAction,
    handleEvent: handleStressPawnshopEvent,
    buildCodexEntries: buildStressPawnshopCodexEntries,
    buildDeclarativePanel: buildStressPawnshopPanel,
    formatSummary: state =>
      `货架${Object.keys(state.stock).length}件 | 营收${state.totalRevenue}G | 声望${state.reputation}`
  };
}
