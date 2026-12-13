import { utf8ByteLength } from "@mvu/protocol";
import type { BuiltSubApiPrompt, SubApiContextBudgetInput } from "./types.js";

export const DEFAULT_MAX_ANCESTOR_SUMMARY_CHARS = 2000;
export const DEFAULT_MAX_STORY_CHARS = 4000;

function trimToBudget(
  text: string,
  maxChars: number,
  keepTail: boolean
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
      truncated: true
    };
  }
  return {
    value: `${normalized.slice(0, budget)}${marker}`,
    truncated: true
  };
}

/**
 * Context-budget prompt builder:
 * Strictly feeds ONLY:
 * 1. Compressed ancestor state summary
 * 2. Target floor latest story text
 * 3. Active plugins' extractionSpec hints and collectionCaps
 * Never feeds full chat history.
 */
export function buildSubApiPrompt(input: SubApiContextBudgetInput): BuiltSubApiPrompt {
  const maxSummary = Math.max(128, input.maxAncestorSummaryChars ?? DEFAULT_MAX_ANCESTOR_SUMMARY_CHARS);
  const maxStory = Math.max(256, input.maxStoryChars ?? DEFAULT_MAX_STORY_CHARS);

  const summary = trimToBudget(input.ancestorSummary, maxSummary, false);
  const story = trimToBudget(input.latestStory, maxStory, true);

  const activePluginIds = input.plugins.map(p => p.id);
  const specLines = input.plugins.map(plugin => {
    const caps = Object.entries(plugin.extractionSpec.collectionCaps)
      .map(([k, cap]) => `${k}<=${cap}`)
      .join(", ");
    const capSuffix = caps.length > 0 ? ` [caps: ${caps}]` : "";
    return `- "${plugin.id}": ${plugin.extractionSpec.promptHint}${capSuffix}`;
  });

  const systemPrompt = [
    "You are a deterministic RPG state extractor.",
    "Output ONLY a single valid JSON object matching: {\"deltas\": { \"<pluginId>\": { ... } }}.",
    "Do not include prose, explanations, or markdown outside the JSON object.",
    "Only emit finite numbers within declared bounds and respect collection caps.",
    "Active plugin extraction specs:",
    ...specLines
  ].join("\n");

  const userPrompt = [
    "[ANCESTOR_STATE_SUMMARY]",
    summary.value || "(initial state)",
    "",
    "[LATEST_STORY_FLOOR]",
    story.value || "(empty story)"
  ].join("\n");

  const estimatedBytes = utf8ByteLength(systemPrompt) + utf8ByteLength(userPrompt);

  return {
    systemPrompt,
    userPrompt,
    estimatedBytes,
    activePluginIds,
    storyTruncated: story.truncated,
    summaryTruncated: summary.truncated
  };
}
