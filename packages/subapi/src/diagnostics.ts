import type { SubApiDiagnosticEntry, SubApiDiagnosticsBuffer } from "./types.js";

export const DEFAULT_DIAGNOSTICS_MAX_ENTRIES = 20;
export const DEFAULT_RAW_REPLY_PREVIEW_CHARS = 600;

export function truncateRawReply(
  raw: string,
  maxChars: number = DEFAULT_RAW_REPLY_PREVIEW_CHARS,
): string {
  if (raw.length <= maxChars) {
    return raw;
  }
  return `${raw.slice(0, maxChars)}...(truncated ${raw.length - maxChars} chars)`;
}

/**
 * In-memory-only diagnostics ring buffer.
 * Cleared on page refresh / dispose; never persisted to chat body.
 */
export function createSubApiDiagnosticsBuffer(
  maxEntries: number = DEFAULT_DIAGNOSTICS_MAX_ENTRIES,
): SubApiDiagnosticsBuffer {
  const limit = Math.max(1, maxEntries);
  const entries: SubApiDiagnosticEntry[] = [];
  let seq = 0;

  return {
    record(entry: Omit<SubApiDiagnosticEntry, "id">): SubApiDiagnosticEntry {
      seq++;
      const full: SubApiDiagnosticEntry = {
        ...entry,
        id: `diag_${seq}`,
        rawReplyPreview: truncateRawReply(entry.rawReplyPreview),
      };
      entries.push(full);
      if (entries.length > limit) {
        entries.splice(0, entries.length - limit);
      }
      return full;
    },
    list(): readonly SubApiDiagnosticEntry[] {
      return [...entries];
    },
    latest(): SubApiDiagnosticEntry | null {
      return entries.length > 0 ? (entries[entries.length - 1] ?? null) : null;
    },
    clear(): void {
      entries.length = 0;
    },
  };
}
