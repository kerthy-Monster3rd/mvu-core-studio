import type { MvuPluginV2 } from "@mvu/protocol";
import { buildItemsEconomyCodexEntries } from "./codex.js";
import {
  MODULE_ID,
  MODULE_MANIFEST,
  MODULE_SCHEMA_VERSION,
  MODULE_VERSION
} from "./manifest.js";
import { buildItemsEconomyPanel } from "./panel.js";
import { MODULE_EXTRACTION_HINT, MODULE_GM_PROMPT } from "./prompts.js";
import {
  createInitialItemsEconomyState,
  handleItemsEconomyAction,
  handleItemsEconomyEvent,
  migrateItemsEconomyState,
  reduceItemsEconomyState,
  reduceItemsEconomyStateV2
} from "./reducer.js";
import {
  computeSellPrice,
  hasCodexPointer,
  parseItemKeyMeta,
  QUALITY_TIER_SPECS,
  resolveCraftingCheck,
  resolveItemFuzzyKey
} from "./rules.js";
import type { ItemsEconomyDelta, ItemsEconomyState } from "./schema.js";
import {
  DEFAULT_ARMOR,
  DEFAULT_LEVEL_UP_SKILL_ITEM,
  DEFAULT_LEVEL_UP_STAT_ITEM,
  DEFAULT_WEAPON,
  MAX_ARTIFACT_CODEX,
  MAX_INVENTORY_ITEMS,
  validateItemsEconomyDelta
} from "./schema.js";

export type {
  ArtifactCodexDelta,
  ArtifactCodexEntry,
  ItemQualityTier,
  ItemsEconomyConfig,
  ItemsEconomyDelta,
  ItemsEconomyState
} from "./schema.js";
export type {
  CraftOutcomeKind,
  CraftResolution,
  ItemKeyMeta,
  QualityTierSpec
} from "./rules.js";
export {
  DEFAULT_ARMOR,
  DEFAULT_LEVEL_UP_SKILL_ITEM,
  DEFAULT_LEVEL_UP_STAT_ITEM,
  DEFAULT_WEAPON,
  MAX_ARTIFACT_CODEX,
  MAX_INVENTORY_ITEMS,
  validateItemsEconomyDelta
} from "./schema.js";
export {
  MODULE_ID,
  MODULE_MANIFEST,
  MODULE_SCHEMA_VERSION,
  MODULE_VERSION
} from "./manifest.js";
export {
  computeSellPrice,
  hasCodexPointer,
  parseItemKeyMeta,
  QUALITY_TIER_SPECS,
  resolveCraftingCheck,
  resolveItemFuzzyKey
} from "./rules.js";

export function formatItemsEconomySummary(state: ItemsEconomyState): string {
  const invKeys = Object.entries(state.inventory)
    .slice(0, 6)
    .map(([k, v]) => `${k}×${v}`)
    .join(",");
  const artKeys = Object.entries(state.artifactCodex)
    .slice(0, 4)
    .map(([k, a]) => `${k}(${a.charges}/${a.maxCharges})`)
    .join(",");
  return [
    `武器:${state.equippedWeapon}`,
    `防具:${state.equippedArmor}`,
    ...(invKeys ? [`道具:${invKeys}`] : ["道具:空"]),
    ...(artKeys ? [`器物志:${artKeys}`] : [])
  ].join(" | ");
}

export function createItemsEconomyPlugin(): MvuPluginV2<
  ItemsEconomyState,
  ItemsEconomyDelta
> {
  return {
    id: MODULE_ID,
    version: MODULE_VERSION,
    schemaVersion: MODULE_SCHEMA_VERSION,
    manifest: MODULE_MANIFEST,
    gmPrompt: MODULE_GM_PROMPT,
    initialState: createInitialItemsEconomyState,
    migrate: oldState => migrateItemsEconomyState(oldState),
    extractionSpec: {
      promptHint: MODULE_EXTRACTION_HINT,
      collectionCaps: {
        inventory: MAX_INVENTORY_ITEMS,
        artifactCodex: MAX_ARTIFACT_CODEX
      },
      validate: validateItemsEconomyDelta
    },
    reduce: reduceItemsEconomyState,
    reduceV2: reduceItemsEconomyStateV2,
    handleAction: handleItemsEconomyAction,
    handleEvent: handleItemsEconomyEvent,
    buildCodexEntries: buildItemsEconomyCodexEntries,
    buildDeclarativePanel: buildItemsEconomyPanel,
    formatSummary: formatItemsEconomySummary
  };
}
