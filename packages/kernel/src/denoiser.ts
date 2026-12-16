import type { HistoryDenoiseRule } from "@mvu/protocol";
import { deepFreeze } from "./safety.js";

export type { HistoryDenoiseRule };

export const DEFAULT_HISTORY_DENOISE_RULES: readonly HistoryDenoiseRule[] = deepFreeze([
  { tagName: "think", minDepth: 0, mode: "strip" },
]);

export interface DenoisableMessage {
  readonly role: "user" | "assistant" | "system";
  readonly content: string;
}

export function mergeHistoryDenoiseRules(
  baseRules: readonly HistoryDenoiseRule[],
  extraRules: readonly HistoryDenoiseRule[],
): readonly HistoryDenoiseRule[] {
  const byTag = new Map<string, HistoryDenoiseRule>();
  for (const rule of baseRules) {
    const key = rule.tagName.trim().toLowerCase();
    if (key) byTag.set(key, rule);
  }
  for (const rule of extraRules) {
    const key = rule.tagName.trim().toLowerCase();
    if (key) byTag.set(key, rule);
  }
  return deepFreeze([...byTag.values()]);
}

function escapeRegExp(literal: string): string {
  return literal.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function applySingleRule(content: string, rule: HistoryDenoiseRule): string {
  const safeTag = escapeRegExp(rule.tagName.trim());
  if (!safeTag) {
    return content;
  }
  const pairedRe = new RegExp(`<${safeTag}(?:\\s[^>]*)?>[\\s\\S]*?<\\/${safeTag}>`, "gi");
  const replacement = rule.mode === "collapse" ? (rule.placeholder ?? "") : "";
  return content.replace(pairedRe, replacement);
}

/**
 * Pure-TS HistoryDenoiser replacing host regex scripts.
 * Strips or collapses verbose performance tags from older messages based on
 * their distance from the tail (depthFromTail).
 */
export function denoiseHistoryMessage(
  content: string,
  depthFromTail: number,
  rules: readonly HistoryDenoiseRule[] = DEFAULT_HISTORY_DENOISE_RULES,
): string {
  let result = content;
  for (const rule of rules) {
    if (depthFromTail >= rule.minDepth) {
      result = applySingleRule(result, rule);
    }
  }
  return result.replace(/\n{3,}/g, "\n\n").trim();
}

/**
 * Applies HistoryDenoiser across an ordered array of recent messages
 * (oldest at index 0, newest at index length - 1).
 */
export function denoiseHistoryMessages(
  messages: readonly DenoisableMessage[],
  rules: readonly HistoryDenoiseRule[] = DEFAULT_HISTORY_DENOISE_RULES,
): readonly DenoisableMessage[] {
  const total = messages.length;
  return deepFreeze(
    messages.map((msg, idx) => {
      const depthFromTail = total - 1 - idx;
      return {
        role: msg.role,
        content: denoiseHistoryMessage(msg.content, depthFromTail, rules),
      };
    }),
  );
}
