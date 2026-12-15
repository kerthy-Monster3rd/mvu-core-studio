import { computeContentFingerprint } from "@mvu/kernel";

export interface StWorldbookEntry {
  readonly uid?: number | string;
  readonly name?: string;
  readonly comment?: string;
  readonly keys?: readonly string[];
  readonly key?: readonly string[];
  readonly content: string;
  readonly enabled?: boolean;
  readonly disable?: boolean;
  readonly constant?: boolean;
  readonly strategy?: {
    readonly type?: "constant" | "selective" | "vectorized";
    readonly keys?: readonly string[];
  };
  readonly order?: number;
}

export interface StWorldbookApi {
  readonly getWorldbook?: (name: string) => Promise<readonly StWorldbookEntry[]> | readonly StWorldbookEntry[];
  readonly createWorldbook?: (
    name: string,
    entries?: readonly StWorldbookEntry[]
  ) => Promise<unknown> | unknown;
  readonly replaceWorldbook?: (
    name: string,
    entries: readonly StWorldbookEntry[]
  ) => Promise<unknown> | unknown;
  readonly updateWorldbookWith?: (
    name: string,
    updater: (entries: StWorldbookEntry[]) => StWorldbookEntry[]
  ) => Promise<unknown> | unknown;
  readonly getChatWorldbookName?: () => string | null | undefined;
  readonly rebindChatWorldbook?: (name: string) => Promise<unknown> | unknown;
}

export interface AtlasLocationSnapshot {
  readonly name: string;
  readonly summary?: string;
  readonly danger?: string;
}

export interface AtlasCharacterSnapshot {
  readonly name: string;
  readonly dossier: string;
  readonly keywords?: readonly string[];
  readonly chronicle?: readonly { readonly time?: string; readonly text: string }[];
}

export interface AtlasBranchSyncInput {
  readonly api: StWorldbookApi;
  readonly characterName: string;
  readonly chatId: string;
  readonly locations: readonly AtlasLocationSnapshot[];
  readonly characters: readonly AtlasCharacterSnapshot[];
}

export interface AtlasBranchSyncResult {
  readonly ok: boolean;
  readonly bookName: string;
  readonly forkedFrom: string | null;
  readonly upsertedCount: number;
  readonly reason?: string;
}

export function buildBranchWorldbookName(characterName: string, chatId: string): string {
  const safeChar = (characterName || "Char")
    .trim()
    .replace(/[^\p{L}\p{N}_-]+/gu, "_")
    .slice(0, 24) || "Char";
  const branchTag = computeContentFingerprint(chatId || "default-chat").slice(0, 8);
  return `MVU_${safeChar}_${branchTag}`;
}

export function resolveStWorldbookApiFromGlobal(): StWorldbookApi | null {
  if (typeof globalThis === "undefined") return null;
  const g = globalThis as Record<string, unknown>;
  const getWorldbook = typeof g.getWorldbook === "function" ? (g.getWorldbook as StWorldbookApi["getWorldbook"]) : undefined;
  const createWorldbook = typeof g.createWorldbook === "function" ? (g.createWorldbook as StWorldbookApi["createWorldbook"]) : undefined;
  const replaceWorldbook = typeof g.replaceWorldbook === "function" ? (g.replaceWorldbook as StWorldbookApi["replaceWorldbook"]) : undefined;
  const updateWorldbookWith =
    typeof g.updateWorldbookWith === "function"
      ? (g.updateWorldbookWith as StWorldbookApi["updateWorldbookWith"])
      : undefined;
  const getChatWorldbookName =
    typeof g.getChatWorldbookName === "function"
      ? (g.getChatWorldbookName as StWorldbookApi["getChatWorldbookName"])
      : undefined;
  const rebindChatWorldbook =
    typeof g.rebindChatWorldbook === "function"
      ? (g.rebindChatWorldbook as StWorldbookApi["rebindChatWorldbook"])
      : undefined;

  if (!getWorldbook && !updateWorldbookWith && !replaceWorldbook) {
    return null;
  }
  return {
    ...(getWorldbook ? { getWorldbook } : {}),
    ...(createWorldbook ? { createWorldbook } : {}),
    ...(replaceWorldbook ? { replaceWorldbook } : {}),
    ...(updateWorldbookWith ? { updateWorldbookWith } : {}),
    ...(getChatWorldbookName ? { getChatWorldbookName } : {}),
    ...(rebindChatWorldbook ? { rebindChatWorldbook } : {})
  };
}

function buildGeneratedEntries(
  locations: readonly AtlasLocationSnapshot[],
  characters: readonly AtlasCharacterSnapshot[]
): StWorldbookEntry[] {
  const entries: StWorldbookEntry[] = [];
  for (const loc of locations) {
    const name = loc.name.trim();
    if (!name) continue;
    const tag = `[LOC_DOSSIER // ${name}]`;
    const body = `${tag}\n${loc.summary?.trim() || "已探索地标"}${loc.danger === "danger" ? " [曾发生交锋]" : ""}`;
    entries.push({
      name: tag,
      comment: tag,
      keys: [name],
      key: [name],
      content: body,
      enabled: true,
      disable: false,
      constant: false,
      strategy: { type: "selective", keys: [name] },
      order: 50
    });
  }

  for (const ch of characters) {
    const name = ch.name.trim();
    if (!name) continue;
    const tag = `[CHAR_DOSSIER // ${name}]`;
    const keys = [
      name,
      ...(ch.keywords ?? []).map(k => k.trim()).filter(k => k.length > 0 && k !== name)
    ];
    const chronicle =
      ch.chronicle && ch.chronicle.length > 0
        ? `\n【近期经历】\n${ch.chronicle.map(ev => `- [${ev.time || "近期"}] ${ev.text}`).join("\n")}`
        : "";
    entries.push({
      name: tag,
      comment: tag,
      keys,
      key: keys,
      content: `${tag}\n${ch.dossier.trim()}${chronicle}`,
      enabled: true,
      disable: false,
      constant: false,
      strategy: { type: "selective", keys },
      order: 52
    });
  }
  return entries;
}

function entryIdentity(entry: StWorldbookEntry): string {
  return (entry.name ?? entry.comment ?? "").trim();
}

function mergeGeneratedEntries(
  existing: readonly StWorldbookEntry[],
  generated: readonly StWorldbookEntry[]
): StWorldbookEntry[] {
  const next = [...existing];
  for (const gen of generated) {
    const id = entryIdentity(gen);
    const idx = next.findIndex(e => entryIdentity(e) === id);
    if (idx >= 0) {
      next[idx] = { ...next[idx], ...gen };
    } else {
      next.push(gen);
    }
  }
  return next;
}

/**
 * Migrated from MVU-Project-Masic atlas/02-atlas-engine-and-worldbook.js:
 * Synchronizes Atlas locations & character micro-dossiers into a per-chat/branch
 * SillyTavern native worldbook with green-light selective keywords, forking entries
 * from parent chat worldbook on branch change while preserving user-authored entries.
 */
export async function syncAtlasToStBranchWorldbook(
  input: AtlasBranchSyncInput
): Promise<AtlasBranchSyncResult> {
  const { api } = input;
  const expectedBook = buildBranchWorldbookName(input.characterName, input.chatId);
  const generated = buildGeneratedEntries(input.locations, input.characters);
  if (generated.length === 0) {
    return { ok: true, bookName: expectedBook, forkedFrom: null, upsertedCount: 0 };
  }

  let forkedFrom: string | null = null;
  const currentBook = api.getChatWorldbookName?.()?.trim() || "";
  if (currentBook && currentBook !== expectedBook) {
    let inherited: readonly StWorldbookEntry[] = [];
    if (api.getWorldbook) {
      try {
        inherited = await Promise.resolve(api.getWorldbook(currentBook));
      } catch {
        inherited = [];
      }
    }
    if (api.createWorldbook) {
      try {
        await Promise.resolve(api.createWorldbook(expectedBook, inherited));
        forkedFrom = currentBook;
      } catch {
        // Worldbook may already exist on revisit
      }
    }
    if (api.rebindChatWorldbook) {
      await Promise.resolve(api.rebindChatWorldbook(expectedBook));
    }
  } else if (!currentBook && api.createWorldbook) {
    try {
      await Promise.resolve(api.createWorldbook(expectedBook, []));
    } catch {
      // Ignore if already exists
    }
    if (api.rebindChatWorldbook) {
      await Promise.resolve(api.rebindChatWorldbook(expectedBook));
    }
  }

  if (api.updateWorldbookWith) {
    await Promise.resolve(
      api.updateWorldbookWith(expectedBook, cur => mergeGeneratedEntries(cur, generated))
    );
    return { ok: true, bookName: expectedBook, forkedFrom, upsertedCount: generated.length };
  }

  if (api.getWorldbook && api.replaceWorldbook) {
    let cur: readonly StWorldbookEntry[] = [];
    try {
      cur = await Promise.resolve(api.getWorldbook(expectedBook));
    } catch {
      cur = [];
    }
    const merged = mergeGeneratedEntries(cur, generated);
    await Promise.resolve(api.replaceWorldbook(expectedBook, merged));
    return { ok: true, bookName: expectedBook, forkedFrom, upsertedCount: generated.length };
  }

  return {
    ok: false,
    bookName: expectedBook,
    forkedFrom,
    upsertedCount: 0,
    reason: "No SillyTavern worldbook write API available"
  };
}

const INIT_VAR_BLOCK_RE = /\[InitVar\]([\s\S]*?)(?:\[\/InitVar\]|$)/i;

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Extracts legacy `[InitVar]` JSON initialization block from a chat floor or
 * worldbook text safely without eval.
 */
export function parseInitVarBlock(text: string): Readonly<Record<string, unknown>> | null {
  if (!text) return null;
  const match = INIT_VAR_BLOCK_RE.exec(text);
  if (!match || !match[1]) return null;
  const raw = match[1].trim();
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  if (start < 0 || end <= start) return null;
  try {
    const parsed: unknown = JSON.parse(raw.slice(start, end + 1));
    if (isPlainRecord(parsed)) {
      return parsed;
    }
  } catch {
    return null;
  }
  return null;
}
