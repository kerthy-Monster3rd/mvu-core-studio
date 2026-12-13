import type { MvuPluginV2 } from "@mvu/protocol";
import { buildMemoryCodexEntries } from "./codex.js";
import {
  MODULE_ID,
  MODULE_MANIFEST,
  MODULE_SCHEMA_VERSION,
  MODULE_VERSION
} from "./manifest.js";
import { buildMemoryCodexPanel } from "./panel.js";
import { MODULE_EXTRACTION_HINT, MODULE_GM_PROMPT } from "./prompts.js";
import {
  createInitialMemoryCodexState,
  handleMemoryCodexAction,
  handleMemoryCodexEvent,
  migrateMemoryCodexState,
  reduceMemoryCodexState,
  reduceMemoryCodexStateV2
} from "./reducer.js";
import type { MemoryCodexDelta, MemoryCodexState } from "./schema.js";
import {
  clampRecentWindow,
  DEFAULT_RECENT_WINDOW,
  isMemoryImportance,
  MAX_KEYWORDS_PER_MEMORY,
  MAX_MEMORY_RECORDS,
  MAX_RECENT_WINDOW,
  MIN_RECENT_WINDOW,
  normalizeMemoryKeywords,
  validateMemoryCodexDelta
} from "./schema.js";

export type {
  MemoryCodexDelta,
  MemoryCodexState,
  MemoryEntryDelta,
  MemoryImportance,
  MemoryRecord
} from "./schema.js";
export {
  clampRecentWindow,
  DEFAULT_RECENT_WINDOW,
  isMemoryImportance,
  MAX_KEYWORDS_PER_MEMORY,
  MAX_MEMORY_RECORDS,
  MAX_RECENT_WINDOW,
  MIN_RECENT_WINDOW,
  normalizeMemoryKeywords,
  validateMemoryCodexDelta
} from "./schema.js";
export {
  MODULE_ID,
  MODULE_MANIFEST,
  MODULE_SCHEMA_VERSION,
  MODULE_VERSION
} from "./manifest.js";

export function formatMemoryCodexSummary(state: MemoryCodexState): string {
  const pinned = state.records.filter(r => r.pinned).length;
  const latest = state.records[state.records.length - 1];
  const latestPart = latest ? ` | 最新:${latest.title}` : "";
  return `记忆:${state.records.length}/${MAX_MEMORY_RECORDS}(置顶${pinned}|窗口${state.recentWindow})${latestPart}`;
}

export function createMemoryCodexPlugin(): MvuPluginV2<
  MemoryCodexState,
  MemoryCodexDelta
> {
  return {
    id: MODULE_ID,
    version: MODULE_VERSION,
    schemaVersion: MODULE_SCHEMA_VERSION,
    manifest: MODULE_MANIFEST,
    gmPrompt: MODULE_GM_PROMPT,
    initialState: createInitialMemoryCodexState,
    migrate: oldState => migrateMemoryCodexState(oldState),
    extractionSpec: {
      promptHint: MODULE_EXTRACTION_HINT,
      collectionCaps: {
        records: MAX_MEMORY_RECORDS
      },
      validate: validateMemoryCodexDelta
    },
    reduce: reduceMemoryCodexState,
    reduceV2: reduceMemoryCodexStateV2,
    handleAction: handleMemoryCodexAction,
    handleEvent: handleMemoryCodexEvent,
    buildCodexEntries: buildMemoryCodexEntries,
    buildDeclarativePanel: buildMemoryCodexPanel,
    formatSummary: formatMemoryCodexSummary
  };
}
