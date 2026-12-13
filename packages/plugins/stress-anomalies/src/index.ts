import type { MvuPluginV2 } from "@mvu/protocol";
import { buildStressAnomaliesCodexEntries } from "./codex.js";
import {
  MODULE_ID,
  MODULE_MANIFEST,
  MODULE_SCHEMA_VERSION,
  MODULE_VERSION
} from "./manifest.js";
import { buildStressAnomaliesPanel } from "./panel.js";
import { MODULE_EXTRACTION_HINT, MODULE_GM_PROMPT } from "./prompts.js";
import {
  createInitialStressAnomaliesState,
  handleStressAnomaliesAction,
  migrateStressAnomaliesState,
  reduceStressAnomaliesState
} from "./reducer.js";
import type { StressAnomaliesDelta, StressAnomaliesState, TabooSaveRoll } from "./schema.js";
import { MAX_ANOMALY_RULES, validateStressAnomaliesDelta } from "./schema.js";

export type { StressAnomaliesDelta, StressAnomaliesState, TabooSaveRoll };
export {
  MAX_ANOMALY_RULES,
  MODULE_ID,
  MODULE_MANIFEST,
  MODULE_SCHEMA_VERSION,
  MODULE_VERSION
};

export function createStressAnomaliesPlugin(): MvuPluginV2<StressAnomaliesState, StressAnomaliesDelta> {
  return {
    id: MODULE_ID,
    version: MODULE_VERSION,
    schemaVersion: MODULE_SCHEMA_VERSION,
    manifest: MODULE_MANIFEST,
    gmPrompt: MODULE_GM_PROMPT,
    initialState: createInitialStressAnomaliesState,
    migrate: oldState => migrateStressAnomaliesState(oldState),
    extractionSpec: {
      promptHint: MODULE_EXTRACTION_HINT,
      collectionCaps: { rules: MAX_ANOMALY_RULES },
      validate: validateStressAnomaliesDelta
    },
    reduce: reduceStressAnomaliesState,
    handleAction: handleStressAnomaliesAction,
    buildCodexEntries: buildStressAnomaliesCodexEntries,
    buildDeclarativePanel: buildStressAnomaliesPanel,
    formatSummary: state =>
      `${state.realmTitle} | 污染${state.contamination}% | 线索${state.cluesFound}${state.cleared ? " | 已通关" : ""}`
  };
}
