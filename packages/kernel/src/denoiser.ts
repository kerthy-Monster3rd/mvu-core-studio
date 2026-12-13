import { deepFreeze } from "./safety.js";

export interface HistoryDenoiseRule {
  readonly tagName: string;
  /**
   * Minimum distance from the latest message (0 = latest message itself,
   * 2 = strip/collapse once at least 2 messages old, 4 = at least 4 messages old).
   */
  readonly minDepth: number;
  readonly mode: "strip" | "collapse";
  readonly placeholder?: string;
}

export const DEFAULT_HISTORY_DENOISE_RULES: readonly HistoryDenoiseRule[] = deepFreeze([
  { tagName: "think", minDepth: 0, mode: "strip" },
  { tagName: "director_notes", minDepth: 2, mode: "strip" },
  { tagName: "fight", minDepth: 4, mode: "collapse", placeholder: "[战斗演出已折叠]" },
  { tagName: "character", minDepth: 4, mode: "collapse", placeholder: "[角色卡已折叠]" },
  { tagName: "time", minDepth: 4, mode: "strip" }
]);

export interface DenoisableMessage {
  readonly role: "user" | "assistant" | "system";
  readonly content: string;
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
 * Pure-TS HistoryDenoiser replacing legacy ST regex scripts.
 * Strips or collapses verbose performance tags from older messages based on
 * their distance from the tail (depthFromTail).
 */
export function denoiseHistoryMessage(
  content: string,
  depthFromTail: number,
  rules: readonly HistoryDenoiseRule[] = DEFAULT_HISTORY_DENOISE_RULES
): string {
  if (!content) {
    return "";
  }
  let current = content;
  for (const rule of rules) {
    if (depthFromTail >= rule.minDepth) {
      current = applySingleRule(current, rule);
    }
  }
  return current.replace(/\n{3,}/g, "\n\n").trim();
}

/**
 * Denoises a list of historical chat messages from oldest (index 0) to newest (index length - 1).
 * depthFromTail = (messages.length - 1) - index.
 */
export function denoiseHistoryMessages(
  messages: readonly DenoisableMessage[],
  rules: readonly HistoryDenoiseRule[] = DEFAULT_HISTORY_DENOISE_RULES
): readonly DenoisableMessage[] {
  const lastIdx = messages.length - 1;
  return messages.map((msg, idx) => {
    const depth = lastIdx - idx;
    const denoised = denoiseHistoryMessage(msg.content, depth, rules);
    if (denoised === msg.content) {
      return msg;
    }
    return {
      role: msg.role,
      content: denoised
    };
  });
}
