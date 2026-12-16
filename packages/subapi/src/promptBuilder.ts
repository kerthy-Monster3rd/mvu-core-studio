import { DEFAULT_MODULE_ORDER, resolvePromptSection, utf8ByteLength } from "@mvu/protocol";
import type { MvuPromptOverrideMap, MvuPromptPack } from "@mvu/protocol";
import type {
  BuiltSubApiPrompt,
  SubApiContextBudgetInput,
  SubApiCustomPromptEntry,
  SubApiCustomPromptSlot,
  SubApiPluginTarget,
} from "./types.js";

export const DEFAULT_MAX_ANCESTOR_SUMMARY_CHARS = 2000;
export const DEFAULT_MAX_STORY_CHARS = 4000;

export interface FilteredSubApiPlugins {
  readonly extractable: readonly SubApiPluginTarget[];
  readonly skippedIds: readonly string[];
}

/**
 * Filters out hot-disabled plugins and deterministic-only plugins (extractionMode === "none"),
 * and sorts extractable plugins canonically by (manifest.order ASC, id ASC) for Prompt Caching.
 */
export function filterExtractableSubApiPlugins(
  plugins: readonly SubApiPluginTarget[],
): FilteredSubApiPlugins {
  const extractable: SubApiPluginTarget[] = [];
  const skippedIds: string[] = [];

  for (const plugin of plugins) {
    const isEnabled =
      plugin.enabled !== false && plugin.manifest?.defaultEnabled !== false
        ? true
        : plugin.enabled === true;
    const isNoneMode = plugin.manifest?.extractionMode === "none";
    if (!isEnabled || isNoneMode) {
      skippedIds.push(plugin.id);
      continue;
    }
    extractable.push(plugin);
  }

  extractable.sort((a, b) => {
    const orderA =
      typeof a.manifest?.order === "number" && Number.isFinite(a.manifest.order)
        ? Math.floor(a.manifest.order)
        : DEFAULT_MODULE_ORDER;
    const orderB =
      typeof b.manifest?.order === "number" && Number.isFinite(b.manifest.order)
        ? Math.floor(b.manifest.order)
        : DEFAULT_MODULE_ORDER;
    if (orderA !== orderB) {
      return orderA - orderB;
    }
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });

  return { extractable, skippedIds };
}

function trimToBudget(
  text: string,
  maxChars: number,
  keepTail: boolean,
): { readonly value: string; readonly truncated: boolean } {
  const normalized = text.trim();
  if (normalized.length <= maxChars) {
    return { value: normalized, truncated: false };
  }
  const marker = "...[truncated]...";
  const budget = Math.max(0, maxChars - marker.length);
  if (budget === 0) {
    return { value: normalized.slice(0, maxChars), truncated: true };
  }
  if (keepTail) {
    return {
      value: `${marker}${normalized.slice(normalized.length - budget)}`,
      truncated: true,
    };
  }
  return {
    value: `${normalized.slice(0, budget)}${marker}`,
    truncated: true,
  };
}

function collectSlotTexts(
  entries: readonly SubApiCustomPromptEntry[] | undefined,
  slot: SubApiCustomPromptSlot,
): readonly string[] {
  if (!entries || entries.length === 0) {
    return [];
  }
  const out: string[] = [];
  for (const entry of entries) {
    if (entry.enabled && entry.slot === slot) {
      const trimmed = entry.content.trim();
      if (trimmed.length > 0) {
        out.push(trimmed);
      }
    }
  }
  return out;
}

function collectPackSlotTexts(
  packs: readonly MvuPromptPack[] | undefined,
  overrides: MvuPromptOverrideMap | undefined,
  activePluginIds: ReadonlySet<string>,
  slot: SubApiCustomPromptSlot,
): { readonly texts: readonly string[]; readonly hasCharter: boolean } {
  if (!packs || packs.length === 0) {
    return { texts: [], hasCharter: false };
  }
  const matched: Array<{
    readonly order: number;
    readonly id: string;
    readonly content: string;
    readonly isCharter: boolean;
  }> = [];
  for (const pack of packs) {
    for (const section of pack.sections) {
      if (section.target !== "sub_api") continue;
      const sectionSlot: SubApiCustomPromptSlot = section.slot ?? "slot1_head";
      if (sectionSlot !== slot) continue;
      if (section.linkedPluginId && !activePluginIds.has(section.linkedPluginId)) {
        continue;
      }
      const resolved = resolvePromptSection(section, overrides);
      if (!resolved.enabled) continue;
      const trimmed = resolved.content.trim();
      if (!trimmed) continue;
      matched.push({
        order: section.order,
        id: section.id,
        content: trimmed,
        isCharter: section.role === "charter",
      });
    }
  }
  matched.sort((a, b) => {
    if (a.order !== b.order) return a.order - b.order;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  });
  return {
    texts: matched.map((m) => m.content),
    hasCharter: matched.some((m) => m.isCharter),
  };
}

/**
 * V2/V3 5-slot Prompt-Cache-friendly context-budget builder:
 * - System Prompt (Static Cache Prefix):
 *     Slot 1 (slot1_head custom + pack charter/DSL or explicit charterPrompt + active plugin specs) ->
 *     Slot 2 (anomalyPatchPrompt + pack slot2 + extraNote + slot2_after_dsl custom)
 * - User Prompt (Dynamic Frame + Depth-0 Tail):
 *     Slot 3 (pack slot3 + slot3_before_scene custom) -> [ANCESTOR_STATE_SUMMARY] ->
 *     optional [USER_INPUT] -> [LATEST_STORY_FLOOR] -> optional <override_hint priority="HIGHEST"> ->
 *     Slot 4 (pack slot4 + tailLockPrompt + slot4_tail custom) -> optional <syntax_repair_feedback>
 */
export function buildSubApiPrompt(input: SubApiContextBudgetInput): BuiltSubApiPrompt {
  const maxSummary = Math.max(
    128,
    input.maxAncestorSummaryChars ?? DEFAULT_MAX_ANCESTOR_SUMMARY_CHARS,
  );
  const maxStory = Math.max(256, input.maxStoryChars ?? DEFAULT_MAX_STORY_CHARS);

  const summary = trimToBudget(input.ancestorSummary, maxSummary, false);
  const story = trimToBudget(input.latestStory, maxStory, true);

  const { extractable, skippedIds } = filterExtractableSubApiPlugins(input.plugins);
  const activePluginIds = extractable.map((p) => p.id);
  const activePluginIdSet = new Set(activePluginIds);

  const specLines = extractable.map((plugin) => {
    const caps = Object.entries(plugin.extractionSpec.collectionCaps)
      .map(([k, cap]) => `${k}<=${cap}`)
      .join(", ");
    const capSuffix = caps.length > 0 ? ` [caps: ${caps}]` : "";
    const critTag = plugin.manifest?.criticality === "optional" ? " (optional)" : "";
    return `- "${plugin.id}"${critTag}: ${plugin.extractionSpec.promptHint}${capSuffix}`;
  });

  const packSlot1 = collectPackSlotTexts(
    input.promptPacks,
    input.promptOverrides,
    activePluginIdSet,
    "slot1_head",
  );
  const packSlot2 = collectPackSlotTexts(
    input.promptPacks,
    input.promptOverrides,
    activePluginIdSet,
    "slot2_after_dsl",
  );
  const packSlot3 = collectPackSlotTexts(
    input.promptPacks,
    input.promptOverrides,
    activePluginIdSet,
    "slot3_before_scene",
  );
  const packSlot4 = collectPackSlotTexts(
    input.promptPacks,
    input.promptOverrides,
    activePluginIdSet,
    "slot4_tail",
  );

  // --- System Prompt (Static Cache Prefix: Slot 1 + Charter + Plugin Specs + Slot 2) ---
  const systemSections: string[] = [];
  systemSections.push(...collectSlotTexts(input.customPrompts, "slot1_head"));
  const explicitCharter = input.charterPrompt?.trim() ?? "";
  if (explicitCharter.length > 0) {
    systemSections.push(explicitCharter);
  }
  systemSections.push(...packSlot1.texts);

  if (explicitCharter.length === 0 && !packSlot1.hasCharter) {
    systemSections.push(
      [
        "You are a deterministic RPG state extractor.",
        'Output ONLY a single valid JSON object matching: {"deltas": { "<pluginId>": { ... } }}.',
        "Do not include prose, explanations, or markdown outside the JSON object.",
        "Only emit finite numbers within declared bounds and respect collection caps.",
        "Active plugin extraction specs:",
        ...specLines,
      ].join("\n"),
    );
  } else if (specLines.length > 0) {
    systemSections.push(["Active plugin extraction specs:", ...specLines].join("\n"));
  }

  const explicitAnomalyPatch = input.anomalyPatchPrompt?.trim() ?? "";
  if (explicitAnomalyPatch.length > 0) {
    systemSections.push(explicitAnomalyPatch);
  }
  systemSections.push(...packSlot2.texts);

  const extraNote = input.extraNote?.trim() ?? "";
  if (extraNote.length > 0) {
    systemSections.push(`<user_custom_compiler_note>\n${extraNote}\n</user_custom_compiler_note>`);
  }
  systemSections.push(...collectSlotTexts(input.customPrompts, "slot2_after_dsl"));
  const systemPrompt = systemSections.join("\n\n");

  // --- User Prompt (Dynamic Frame: Slot 3 + State/Story + OverrideHint + Slot 4 + RepairFeedback) ---
  const userSections: string[] = [];
  userSections.push(...packSlot3.texts);
  userSections.push(...collectSlotTexts(input.customPrompts, "slot3_before_scene"));

  const frameLines: string[] = ["[ANCESTOR_STATE_SUMMARY]", summary.value || "(initial state)"];

  const userInput = input.userInput?.trim() ?? "";
  if (userInput.length > 0) {
    frameLines.push("", "[USER_INPUT]", userInput);
  }

  frameLines.push("", "[LATEST_STORY_FLOOR]", story.value || "(empty story)");
  userSections.push(frameLines.join("\n"));

  const overrideHint = input.overrideHint?.trim() ?? "";
  if (overrideHint.length > 0) {
    userSections.push(
      `<override_hint priority="HIGHEST">\n用户已明确指定本轮人工纠偏指令，必须优先执行并覆盖正文模糊处：\n${overrideHint}\n</override_hint>`,
    );
  }

  userSections.push(...packSlot4.texts);
  const tailLock = input.tailLockPrompt?.trim() ?? "";
  if (tailLock.length > 0) {
    userSections.push(tailLock);
  }
  userSections.push(...collectSlotTexts(input.customPrompts, "slot4_tail"));

  const repairFeedback = input.repairFeedback?.trim() ?? "";
  if (repairFeedback.length > 0) {
    userSections.push(
      `<syntax_repair_feedback>\n你上一次的输出未通过结构与 Schema 校验，失败原因：${repairFeedback}。\n请勿解释，不要道歉，严格修正语法与字段范围后仅重新输出单个合法 JSON 对象：{"deltas": {...}} 或合法 <UpdateVariable> 指令。\n</syntax_repair_feedback>`,
    );
  }

  const userPrompt = userSections.join("\n\n");
  const estimatedBytes = utf8ByteLength(systemPrompt) + utf8ByteLength(userPrompt);

  return {
    systemPrompt,
    userPrompt,
    estimatedBytes,
    activePluginIds,
    skippedPluginIds: skippedIds,
    storyTruncated: story.truncated,
    summaryTruncated: summary.truncated,
    hasOverrideHint: overrideHint.length > 0,
    hasRepairFeedback: repairFeedback.length > 0,
  };
}
