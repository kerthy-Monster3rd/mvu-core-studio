export const MAX_MEMORY_RECORDS = 80 as const;
export const MAX_KEYWORDS_PER_MEMORY = 8 as const;
export const DEFAULT_RECENT_WINDOW = 4 as const;
export const MIN_RECENT_WINDOW = 1 as const;
export const MAX_RECENT_WINDOW = 10 as const;
export const MAX_TITLE_LENGTH = 80 as const;
export const MAX_SUMMARY_LENGTH = 360 as const;

export type MemoryImportance = 1 | 2 | 3;

export interface MemoryRecord {
  readonly id: string;
  readonly turn: number;
  readonly time: string;
  readonly title: string;
  readonly summary: string;
  readonly keywords: readonly string[];
  readonly importance: MemoryImportance;
  readonly pinned: boolean;
  readonly realmId?: string;
}

export interface MemoryCodexState {
  readonly records: readonly MemoryRecord[];
  readonly recentWindow: number;
  readonly nextSeq: number;
}

export interface MemoryEntryDelta {
  readonly id?: string;
  readonly title: string;
  readonly summary: string;
  readonly keywords?: readonly string[] | string;
  readonly importance?: MemoryImportance;
  readonly pinned?: boolean;
  readonly time?: string;
  readonly realmScoped?: boolean;
}

export interface MemoryCodexDelta {
  readonly entries?: readonly MemoryEntryDelta[];
  readonly recentWindow?: number;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isMemoryImportance(value: unknown): value is MemoryImportance {
  return value === 1 || value === 2 || value === 3;
}

export function clampRecentWindow(value: number): number {
  if (!Number.isFinite(value)) return DEFAULT_RECENT_WINDOW;
  return Math.max(
    MIN_RECENT_WINDOW,
    Math.min(MAX_RECENT_WINDOW, Math.floor(value))
  );
}

export function normalizeMemoryKeywords(
  raw: readonly string[] | string | undefined,
  title: string
): readonly string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  const push = (token: string): void => {
    const clean = token.trim();
    if (clean.length < 2 || clean.length > 48) return;
    if (!seen.has(clean)) {
      seen.add(clean);
      out.push(clean);
    }
  };

  const list = Array.isArray(raw)
    ? raw
    : typeof raw === "string"
      ? raw.split(/[,，、/|;；\n]+/)
      : [];
  for (const item of list) {
    push(item);
  }
  if (out.length === 0) {
    push(title);
  }
  return out.slice(0, MAX_KEYWORDS_PER_MEMORY);
}

function isValidMemoryEntryDelta(value: unknown): value is MemoryEntryDelta {
  if (!isPlainRecord(value)) return false;
  if (
    typeof value.title !== "string" ||
    value.title.trim().length === 0 ||
    value.title.length > MAX_TITLE_LENGTH
  ) {
    return false;
  }
  if (
    typeof value.summary !== "string" ||
    value.summary.trim().length === 0 ||
    value.summary.length > MAX_SUMMARY_LENGTH
  ) {
    return false;
  }
  if (
    value.id !== undefined &&
    (typeof value.id !== "string" || value.id.trim().length === 0 || value.id.length > 64)
  ) {
    return false;
  }
  if (value.importance !== undefined && !isMemoryImportance(value.importance)) {
    return false;
  }
  if (value.pinned !== undefined && typeof value.pinned !== "boolean") {
    return false;
  }
  if (
    value.time !== undefined &&
    (typeof value.time !== "string" || value.time.length > 64)
  ) {
    return false;
  }
  if (value.realmScoped !== undefined && typeof value.realmScoped !== "boolean") {
    return false;
  }
  if (value.keywords !== undefined) {
    if (typeof value.keywords === "string") {
      if (value.keywords.length > 240) return false;
    } else if (Array.isArray(value.keywords)) {
      if (value.keywords.length > MAX_KEYWORDS_PER_MEMORY * 2) return false;
      for (const kw of value.keywords) {
        if (typeof kw !== "string" || kw.length > 48) return false;
      }
    } else {
      return false;
    }
  }
  return true;
}

export type MemoryCodexDeltaValidationResult =
  | { readonly ok: true; readonly value: MemoryCodexDelta }
  | { readonly ok: false; readonly reason: string };

export function validateMemoryCodexDelta(
  raw: unknown
): MemoryCodexDeltaValidationResult {
  if (!isPlainRecord(raw)) {
    return { ok: false, reason: "memory-codex delta must be a plain object." };
  }

  let entries: MemoryEntryDelta[] | undefined;
  if (raw.entries !== undefined) {
    if (!Array.isArray(raw.entries) || raw.entries.length > 12) {
      return { ok: false, reason: "memory-codex.entries must be an array of <= 12 items." };
    }
    entries = [];
    for (const item of raw.entries) {
      if (!isValidMemoryEntryDelta(item)) {
        return { ok: false, reason: "memory-codex.entries contains an invalid entry." };
      }
      entries.push(item);
    }
  }

  let recentWindow: number | undefined;
  if (raw.recentWindow !== undefined) {
    if (
      typeof raw.recentWindow !== "number" ||
      !Number.isFinite(raw.recentWindow) ||
      raw.recentWindow < MIN_RECENT_WINDOW ||
      raw.recentWindow > MAX_RECENT_WINDOW
    ) {
      return {
        ok: false,
        reason: `memory-codex.recentWindow must be between ${MIN_RECENT_WINDOW} and ${MAX_RECENT_WINDOW}.`
      };
    }
    recentWindow = Math.floor(raw.recentWindow);
  }

  return {
    ok: true,
    value: {
      ...(entries !== undefined ? { entries } : {}),
      ...(recentWindow !== undefined ? { recentWindow } : {})
    }
  };
}
