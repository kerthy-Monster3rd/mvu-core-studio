import type { MvuPluginV2 } from "@mvu/protocol";
import { buildAtlasCodexEntries } from "./codex.js";
import { MODULE_ID, MODULE_MANIFEST, MODULE_SCHEMA_VERSION, MODULE_VERSION } from "./manifest.js";
import { buildAtlasPanel } from "./panel.js";
import { MODULE_EXTRACTION_HINT, MODULE_GM_PROMPT } from "./prompts.js";
import {
  createInitialAtlasState,
  handleAtlasAction,
  handleAtlasEvent,
  migrateAtlasState,
  reduceAtlasState,
  reduceAtlasStateV2,
} from "./reducer.js";
import type { AtlasDelta, AtlasPluginState } from "./schema.js";
import {
  ATLAS_BIOMES,
  BIOME_META,
  MAX_ATLAS_EDGES,
  MAX_ATLAS_NODES,
  MAX_CHRONICLE_PER_CHAR,
  MAX_KEYWORDS_PER_CHAR,
  MAX_PENDING_LORE_KEYS,
  MAX_ROSTER_CHARS,
  validateAtlasDelta,
} from "./schema.js";

export type {
  AtlasBiome,
  AtlasBiomeMeta,
  AtlasCharacterDelta,
  AtlasDangerLevel,
  AtlasDelta,
  AtlasEdge,
  AtlasLoreDelta,
  AtlasNode,
  AtlasPluginState,
  ChronicleEntry,
  RosterCharacter,
} from "./schema.js";
export {
  ATLAS_BIOMES,
  BIOME_META,
  isAtlasBiome,
  isAtlasDangerLevel,
  MAX_ATLAS_EDGES,
  MAX_ATLAS_NODES,
  MAX_CHRONICLE_PER_CHAR,
  MAX_KEYWORDS_PER_CHAR,
  MAX_PENDING_LORE_KEYS,
  MAX_ROSTER_CHARS,
  validateAtlasDelta,
} from "./schema.js";
export {
  MODULE_ID,
  MODULE_MANIFEST,
  MODULE_SCHEMA_VERSION,
  MODULE_VERSION,
} from "./manifest.js";
export type { GridCoord, KeyMeta, ParsedCharacterCard } from "./topology.js";
export {
  cleanCharKeywords,
  extractLocationKeywords,
  findFreeCoord,
  findRosterCharKey,
  GENERIC_CHAR_BLACKLIST,
  GENERIC_LOC_BLACKLIST,
  inferBiome,
  mergeChronicleEntries,
  parseCharacterCardText,
  parseKeyMeta,
  shortHash,
  stripMdKeyPrefix,
} from "./topology.js";

export function formatAtlasSummary(state: AtlasPluginState): string {
  const nodeCount = Object.keys(state.nodes).length;
  const charCount = Object.keys(state.roster).length;
  const cur = state.currentLocation || "未记录";
  const curNode = state.currentLocation ? state.nodes[state.currentLocation] : undefined;
  const dangerFlag = curNode?.danger === "danger" ? "(交锋区)" : "";
  return `位置:${cur}${dangerFlag} | 已探:${nodeCount}点/${state.edges.length}路 | 角色志:${charCount}人`;
}

export function createAtlasPlugin(): MvuPluginV2<AtlasPluginState, AtlasDelta> {
  return {
    id: MODULE_ID,
    version: MODULE_VERSION,
    schemaVersion: MODULE_SCHEMA_VERSION,
    manifest: MODULE_MANIFEST,
    gmPrompt: MODULE_GM_PROMPT,
    initialState: createInitialAtlasState,
    migrate: (oldState) => migrateAtlasState(oldState),
    extractionSpec: {
      promptHint: MODULE_EXTRACTION_HINT,
      collectionCaps: {
        nodes: MAX_ATLAS_NODES,
        edges: MAX_ATLAS_EDGES,
        roster: MAX_ROSTER_CHARS,
        pendingLore: MAX_PENDING_LORE_KEYS,
      },
      validate: validateAtlasDelta,
    },
    reduce: reduceAtlasState,
    reduceV2: reduceAtlasStateV2,
    handleAction: handleAtlasAction,
    handleEvent: handleAtlasEvent,
    buildCodexEntries: buildAtlasCodexEntries,
    buildDeclarativePanel: buildAtlasPanel,
    formatSummary: formatAtlasSummary,
  };
}
