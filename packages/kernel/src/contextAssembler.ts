import type {
  ActionFact,
  DynamicCodexEntry,
  ImportedWorldbookEntry,
  LogicalClockState,
  MvuPromptOverrideMap,
  MvuPromptPack,
  RealmStateSlot,
} from "@mvu/protocol";
import { resolvePromptSection, utf8ByteLength } from "@mvu/protocol";
import type { DenoisableMessage, HistoryDenoiseRule } from "./denoiser.js";
import {
  DEFAULT_HISTORY_DENOISE_RULES,
  denoiseHistoryMessages,
  mergeHistoryDenoiseRules,
} from "./denoiser.js";
import type { PreRolledDicePool } from "./rng.js";
import { formatPreRolledDicePool } from "./rng.js";
import { deepFreeze } from "./safety.js";

export const DEFAULT_MAX_CODEX_BYTES = 4096 as const;

export interface LayerAModulePrompt {
  readonly pluginId: string;
  readonly order: number;
  readonly gmPrompt: string;
  readonly denoiseRules?: readonly HistoryDenoiseRule[];
}

export interface ContextAssemblerInput {
  /** Active module GM prompts (will be sorted canonically by order ASC, pluginId ASC). */
  readonly activeModulePrompts: readonly LayerAModulePrompt[];
  /** Optional universal Prompt Packs whose main_gm sections supersede plugin built-in gmPrompts. */
  readonly promptPacks?: readonly MvuPromptPack[];
  /** Optional per-section enable/content overrides for promptPacks. */
  readonly promptOverrides?: MvuPromptOverrideMap;
  /** When false, suppresses all built-in module & promptPack main_gm injection (0 bytes) for external ST worldbook control. */
  readonly includePluginGmPrompts?: boolean;
  /** When false, omits internal dynamicCodexEntries (e.g. when synced to native ST worldbooks). */
  readonly includeDynamicCodex?: boolean;
  /** Active dynamic realm slot, if any. */
  readonly activeRealm?: RealmStateSlot | null;
  /** Recent conversation messages (oldest -> newest) for denoising and Codex keyword matching. */
  readonly recentMessages?: readonly DenoisableMessage[];
  /** Optional extra query text (e.g., current user input or active location tag) for Codex matching. */
  readonly queryText?: string;
  /** Dynamic Codex entries emitted by active plugins. */
  readonly dynamicCodexEntries?: readonly DynamicCodexEntry[];
  /** Optional static imported worldbook entries to participate in keyword recall. */
  readonly staticWorldbookEntries?: readonly ImportedWorldbookEntry[];
  /** Active module state summaries keyed by pluginId. */
  readonly activeSummaries?: Readonly<Record<string, string>>;
  /** Pending deterministic ActionFacts from StagedDraft. */
  readonly pendingFacts?: readonly ActionFact[];
  /** Optional logical clock to render in Layer C. */
  readonly logicalClock?: LogicalClockState | null;
  /** Optional pre-rolled deterministic dice pool for Layer C. */
  readonly dicePool?: PreRolledDicePool | null;
  /** Custom HistoryDenoiser rules (defaults to DEFAULT_HISTORY_DENOISE_RULES). */
  readonly denoiseRules?: readonly HistoryDenoiseRule[];
  /** Max UTF-8 byte budget for recalled Codex entries in Layer B (default 4096). */
  readonly maxCodexBytes?: number;
  /** How many trailing messages to scan for Codex keywords (default 4). */
  readonly codexScanWindow?: number;
}

export interface AssembledLayerA {
  readonly text: string;
  readonly byteLength: number;
  readonly includedPluginIds: readonly string[];
}

export interface AssembledLayerB {
  readonly text: string;
  readonly byteLength: number;
  readonly denoisedMessages: readonly DenoisableMessage[];
  readonly recalledCodexIds: readonly string[];
}

export interface AssembledLayerC {
  readonly text: string;
  readonly byteLength: number;
  readonly pendingFactCount: number;
  readonly dicePool: PreRolledDicePool | null;
}

export interface AssembledContext {
  readonly layerA: AssembledLayerA;
  readonly layerB: AssembledLayerB;
  readonly layerC: AssembledLayerC;
  readonly combinedPrompt: string;
  readonly totalBytes: number;
}

interface NormalizedCodexCandidate {
  readonly id: string;
  readonly keys: readonly string[];
  readonly alwaysOn: boolean;
  readonly priority: number;
  readonly content: string;
}

function normalizeStaticEntry(entry: ImportedWorldbookEntry): NormalizedCodexCandidate | null {
  if (!entry.enabled) {
    return null;
  }
  const content = entry.content.trim();
  if (!content) {
    return null;
  }
  return {
    id: `wb:${entry.uid}`,
    keys: entry.keys,
    alwaysOn: entry.constant,
    priority: entry.order,
    content,
  };
}

function isDynamicEntryInScope(
  entry: DynamicCodexEntry,
  activeRealm: RealmStateSlot | null,
): boolean {
  if (entry.scope === "global") {
    return true;
  }
  if (entry.scope === "hub") {
    return activeRealm === null;
  }
  // realm scope
  if (activeRealm === null) {
    return false;
  }
  if (entry.realmId !== undefined && entry.realmId !== activeRealm.realmId) {
    return false;
  }
  return true;
}

function matchesAnyKeyword(haystackLower: string, keys: readonly string[]): boolean {
  for (const rawKey of keys) {
    const key = rawKey.trim().toLowerCase();
    if (key.length > 0 && haystackLower.includes(key)) {
      return true;
    }
  }
  return false;
}

/**
 * Deterministic 3-layer prompt ContextAssembler (shared by Standalone & ST hosts):
 * - Layer A: Prompt-cache-friendly static prefix (active promptPacks / gmPrompts sorted by order + id)
 * - Layer B: HistoryDenoiser + on-demand Dynamic Codex & Worldbook keyword recall within byte budget
 * - Layer C: Depth-0 live tail anchor (active summaries + StagedDraft ActionFacts + deterministic dice pool)
 */
export function assembleContext(input: ContextAssemblerInput): AssembledContext {
  const activeRealm = input.activeRealm ?? null;
  const includeGmPrompts = input.includePluginGmPrompts !== false;
  const includeDynamicCodex = input.includeDynamicCodex !== false;

  // --- Layer A: Static Cache Prefix ---
  const layerASections: string[] = [];
  const includedPluginIds: string[] = [];

  if (includeGmPrompts) {
    const activePluginIdSet = new Set(input.activeModulePrompts.map((item) => item.pluginId));
    const supersededPluginIds = new Set<string>();
    const packCandidates: Array<{
      readonly order: number;
      readonly id: string;
      readonly content: string;
    }> = [];

    for (const pack of input.promptPacks ?? []) {
      for (const section of pack.sections) {
        if (section.target !== "main_gm") continue;
        if (section.linkedPluginId) {
          supersededPluginIds.add(section.linkedPluginId);
          if (!activePluginIdSet.has(section.linkedPluginId)) {
            continue;
          }
        }
        const resolved = resolvePromptSection(section, input.promptOverrides);
        if (!resolved.enabled) continue;
        const trimmed = resolved.content.trim();
        if (!trimmed) continue;
        packCandidates.push({
          order: section.order,
          id: section.linkedPluginId ?? section.id,
          content: trimmed,
        });
      }
    }

    const combinedLayerA: Array<{
      readonly order: number;
      readonly id: string;
      readonly content: string;
      readonly raw: boolean;
    }> = [
      ...packCandidates.map((c) => ({ ...c, raw: true })),
      ...input.activeModulePrompts
        .filter(
          (item) => !supersededPluginIds.has(item.pluginId) && item.gmPrompt.trim().length > 0,
        )
        .map((item) => ({
          order: item.order,
          id: item.pluginId,
          content: item.gmPrompt.trim(),
          raw: false,
        })),
    ].sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    });

    for (const item of combinedLayerA) {
      includedPluginIds.push(item.id);
      layerASections.push(item.raw ? item.content : `[MODULE:${item.id}]\n${item.content}`);
    }
  }

  if (activeRealm?.rulesPrompt && activeRealm.rulesPrompt.trim().length > 0) {
    layerASections.push(`[REALM:${activeRealm.realmId}]\n${activeRealm.rulesPrompt.trim()}`);
  }
  const layerAText = layerASections.join("\n\n");
  const layerABytes = utf8ByteLength(layerAText);

  // --- Layer B: HistoryDenoiser + Dynamic Codex Recall ---
  const rawMessages = input.recentMessages ?? [];
  const pluginDenoiseRules: HistoryDenoiseRule[] = [];
  for (const item of input.activeModulePrompts) {
    if (item.denoiseRules) {
      pluginDenoiseRules.push(...item.denoiseRules);
    }
  }
  const effectiveDenoiseRules = input.denoiseRules
    ? input.denoiseRules
    : mergeHistoryDenoiseRules(DEFAULT_HISTORY_DENOISE_RULES, pluginDenoiseRules);
  const denoisedMessages = denoiseHistoryMessages(rawMessages, effectiveDenoiseRules);

  const scanWindow = Math.max(1, Math.floor(input.codexScanWindow ?? 4));
  const recentSlice = denoisedMessages.slice(-scanWindow);
  const haystackParts = recentSlice.map((m) => m.content);
  if (input.queryText && input.queryText.trim().length > 0) {
    haystackParts.push(input.queryText);
  }
  if (activeRealm) {
    haystackParts.push(activeRealm.name, activeRealm.realmId);
  }
  const haystackLower = haystackParts.join("\n").toLowerCase();

  const candidates: NormalizedCodexCandidate[] = [];
  if (includeDynamicCodex) {
    for (const entry of input.dynamicCodexEntries ?? []) {
      if (!isDynamicEntryInScope(entry, activeRealm)) {
        continue;
      }
      const content = entry.content.trim();
      if (!content) {
        continue;
      }
      candidates.push({
        id: entry.id,
        keys: entry.keys,
        alwaysOn: Boolean(entry.alwaysOn),
        priority: entry.priority,
        content,
      });
    }
  }
  for (const wbEntry of input.staticWorldbookEntries ?? []) {
    const normalized = normalizeStaticEntry(wbEntry);
    if (normalized !== null) {
      candidates.push(normalized);
    }
  }

  // Deterministic ordering: priority DESC, then id ASC
  candidates.sort((a, b) => {
    if (a.priority !== b.priority) {
      return b.priority - a.priority;
    }
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });

  const maxCodexBytes = Math.max(0, Math.floor(input.maxCodexBytes ?? DEFAULT_MAX_CODEX_BYTES));
  const recalledCodexIds: string[] = [];
  const recalledBlocks: string[] = [];
  let usedCodexBytes = 0;

  for (const candidate of candidates) {
    const hit = candidate.alwaysOn || matchesAnyKeyword(haystackLower, candidate.keys);
    if (!hit) {
      continue;
    }
    const block = `[CODEX:${candidate.id}]\n${candidate.content}`;
    const sepBytes = recalledBlocks.length > 0 ? 2 : 0; // "\n\n"
    const blockBytes = utf8ByteLength(block);
    if (usedCodexBytes + sepBytes + blockBytes > maxCodexBytes) {
      continue;
    }
    recalledBlocks.push(block);
    recalledCodexIds.push(candidate.id);
    usedCodexBytes += sepBytes + blockBytes;
  }

  const layerBText = recalledBlocks.join("\n\n");
  const layerBBytes = utf8ByteLength(layerBText);

  // --- Layer C: Depth-0 Live Tail Anchor ---
  const layerCSections: string[] = [];

  if (input.logicalClock) {
    layerCSections.push(
      `[LOGICAL_CLOCK] Turn ${input.logicalClock.turn} | +${input.logicalClock.elapsedHours}h ${input.logicalClock.elapsedMinutes}m`,
    );
  }

  const summaryEntries = Object.entries(input.activeSummaries ?? {})
    .filter(([, summary]) => summary.trim().length > 0)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0));
  if (summaryEntries.length > 0) {
    const summaryLines = summaryEntries.map(([id, summary]) => `- ${id}: ${summary.trim()}`);
    layerCSections.push(`[LIVE_STATE]\n${summaryLines.join("\n")}`);
  }

  const pendingFacts = input.pendingFacts ?? [];
  if (pendingFacts.length > 0) {
    const factLines = pendingFacts.map(
      (fact) => `- (#${fact.seq} ${fact.pluginId}.${fact.actionType}) ${fact.summary}`,
    );
    layerCSections.push(`[EXECUTED_ACTIONS]\n${factLines.join("\n")}`);
  }

  const dicePool = input.dicePool ?? null;
  if (dicePool !== null) {
    layerCSections.push(formatPreRolledDicePool(dicePool));
  }

  const layerCText = layerCSections.join("\n\n");
  const layerCBytes = utf8ByteLength(layerCText);

  const combinedParts = [layerAText, layerBText, layerCText].filter((part) => part.length > 0);
  const combinedPrompt = combinedParts.join("\n\n");

  return deepFreeze({
    layerA: {
      text: layerAText,
      byteLength: layerABytes,
      includedPluginIds,
    },
    layerB: {
      text: layerBText,
      byteLength: layerBBytes,
      denoisedMessages,
      recalledCodexIds,
    },
    layerC: {
      text: layerCText,
      byteLength: layerCBytes,
      pendingFactCount: pendingFacts.length,
      dicePool,
    },
    combinedPrompt,
    totalBytes: utf8ByteLength(combinedPrompt),
  });
}
