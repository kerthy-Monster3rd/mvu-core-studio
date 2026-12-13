import type {
  ImportedCharacterCardData,
  ImportedWorldbookData,
  ImportedWorldbookEntry,
  WorldDomainSnapshot,
  WorldImportResult
} from "@mvu/protocol";
import { fnv1aHex } from "./hash.js";
import { deepFreeze, isPlainObject } from "./safety.js";

export const MAX_WORLDBOOK_ENTRIES = 200;
export const MAX_LORE_ENTRY_CHARS = 2000;
export const MAX_CARD_FIELD_CHARS = 4000;

function readBoundedString(
  obj: Readonly<Record<string, unknown>>,
  key: string,
  maxChars: number = MAX_CARD_FIELD_CHARS
): string {
  const val = obj[key];
  if (typeof val !== "string") return "";
  const trimmed = val.trim();
  return trimmed.length <= maxChars ? trimmed : trimmed.slice(0, maxChars);
}

function readStringArray(raw: unknown, maxItems: number, maxChars: number): readonly string[] {
  if (!Array.isArray(raw)) return [];
  const out: string[] = [];
  for (const item of raw) {
    if (out.length >= maxItems) break;
    if (typeof item === "string") {
      const trimmed = item.trim();
      if (trimmed.length > 0) {
        out.push(trimmed.length <= maxChars ? trimmed : trimmed.slice(0, maxChars));
      }
    }
  }
  return out;
}

function parseJsonOrObject(
  raw: unknown
): { readonly ok: true; readonly value: unknown } | { readonly ok: false; readonly reason: string } {
  if (typeof raw === "string") {
    const trimmed = raw.trim();
    if (!trimmed) {
      return { ok: false, reason: "Empty JSON input" };
    }
    try {
      return { ok: true, value: JSON.parse(trimmed) };
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Invalid JSON";
      return { ok: false, reason: `JSON parse failed: ${msg}` };
    }
  }
  if (typeof raw === "object" && raw !== null) {
    return { ok: true, value: raw };
  }
  return { ok: false, reason: "Input must be a JSON string or object" };
}

function parseWorldbookEntryList(
  rawEntries: unknown,
  warnings: string[]
): readonly ImportedWorldbookEntry[] {
  let rawList: unknown[] = [];
  if (Array.isArray(rawEntries)) {
    rawList = rawEntries;
  } else if (isPlainObject(rawEntries)) {
    rawList = Object.values(rawEntries);
  } else {
    return [];
  }

  const parsed: ImportedWorldbookEntry[] = [];
  for (let i = 0; i < rawList.length; i++) {
    if (parsed.length >= MAX_WORLDBOOK_ENTRIES) {
      warnings.push(`Worldbook entries capped at ${MAX_WORLDBOOK_ENTRIES}`);
      break;
    }
    const item = rawList[i];
    if (!isPlainObject(item)) continue;

    const content = readBoundedString(item, "content", MAX_LORE_ENTRY_CHARS);
    if (!content) continue;

    const keys =
      Array.isArray(item.keys)
        ? readStringArray(item.keys, 32, 64)
        : readStringArray(item.key, 32, 64);
    const comment =
      readBoundedString(item, "comment", 128) ||
      readBoundedString(item, "name", 128) ||
      `entry_${i}`;
    const rawUid = item.uid ?? item.id;
    const uid =
      typeof rawUid === "string" || typeof rawUid === "number"
        ? String(rawUid)
        : `wb_${fnv1aHex(`${comment}:${content}`).slice(0, 8)}`;

    const enabled =
      typeof item.enabled === "boolean"
        ? item.enabled
        : typeof item.disable === "boolean"
          ? !item.disable
          : true;
    const constant = Boolean(item.constant);
    const rawOrder = item.order ?? item.insertion_order;
    const order =
      typeof rawOrder === "number" && Number.isFinite(rawOrder) ? Math.floor(rawOrder) : i;

    parsed.push({
      uid,
      keys,
      comment,
      content,
      enabled,
      constant,
      order
    });
  }

  parsed.sort((a, b) => a.order - b.order);
  return parsed;
}

/**
 * Pure-data SillyTavern Character Card (V2 / V3 / Legacy V1) importer.
 * Zero code execution; extracts only sanitized static world/character data.
 */
export function importCharacterCardJson(
  raw: unknown
): WorldImportResult<ImportedCharacterCardData> {
  const parsed = parseJsonOrObject(raw);
  if (!parsed.ok) return parsed;
  if (!isPlainObject(parsed.value)) {
    return { ok: false, reason: "Character card root must be a plain object" };
  }

  const root = parsed.value;
  const warnings: string[] = [];

  let spec: ImportedCharacterCardData["spec"] = "legacy_v1";
  let payload: Readonly<Record<string, unknown>> = root;

  if (root.spec === "chara_card_v3" && isPlainObject(root.data)) {
    spec = "chara_card_v3";
    payload = root.data;
  } else if (root.spec === "chara_card_v2" && isPlainObject(root.data)) {
    spec = "chara_card_v2";
    payload = root.data;
  } else if (isPlainObject(root.data) && typeof root.data.name === "string") {
    spec = "chara_card_v2";
    payload = root.data;
  }

  const name = readBoundedString(payload, "name", 128);
  if (!name) {
    return { ok: false, reason: "Character card missing required non-empty 'name'" };
  }

  const description = readBoundedString(payload, "description");
  const personality = readBoundedString(payload, "personality");
  const scenario = readBoundedString(payload, "scenario");
  const firstMessage = readBoundedString(payload, "first_mes");
  const tags = readStringArray(payload.tags, 32, 48);

  let embeddedLoreEntries: readonly ImportedWorldbookEntry[] = [];
  if (isPlainObject(payload.character_book)) {
    embeddedLoreEntries = parseWorldbookEntryList(payload.character_book.entries, warnings);
  }

  const characterId = `char_${fnv1aHex(`${spec}:${name}:${description.slice(0, 128)}`)}`;

  return {
    ok: true,
    data: deepFreeze({
      spec,
      characterId,
      name,
      description,
      personality,
      scenario,
      firstMessage,
      tags,
      embeddedLoreEntries
    }),
    warnings
  };
}

/**
 * Pure-data SillyTavern Worldbook (Lorebook) JSON importer.
 * Supports keyed-object `entries` (`{ "0": {...} }`), array `entries`, or raw entry arrays.
 */
export function importWorldbookJson(
  raw: unknown
): WorldImportResult<ImportedWorldbookData> {
  const parsed = parseJsonOrObject(raw);
  if (!parsed.ok) return parsed;

  const warnings: string[] = [];
  let name = "Imported Worldbook";
  let rawEntries: unknown = null;

  if (Array.isArray(parsed.value)) {
    rawEntries = parsed.value;
  } else if (isPlainObject(parsed.value)) {
    const rootName = readBoundedString(parsed.value, "name", 128);
    if (rootName) name = rootName;
    rawEntries = parsed.value.entries;
  } else {
    return { ok: false, reason: "Worldbook root must be an object or entry array" };
  }

  const entries = parseWorldbookEntryList(rawEntries, warnings);
  if (entries.length === 0) {
    return { ok: false, reason: "Worldbook contains no valid entries with content" };
  }

  const fingerprintSeed = entries.map(e => `${e.uid}:${e.content.slice(0, 64)}`).join("|");
  const worldId = `world_${fnv1aHex(`${name}:${fingerprintSeed}`)}`;

  return {
    ok: true,
    data: deepFreeze({
      worldId,
      name,
      entries
    }),
    warnings
  };
}

export interface BuildIsolatedWorldDomainInput {
  readonly card?: ImportedCharacterCardData;
  readonly worldbook?: ImportedWorldbookData;
  readonly worldIdOverride?: string;
  readonly characterIdOverride?: string;
}

/**
 * Builds a strictly isolated, deeply frozen Layer 1 `WorldDomainSnapshot`
 * from pure-data imported Character Card and/or Worldbook.
 * Layer 1 is read-only and completely isolated from Layer 2 session state.
 */
export function buildIsolatedWorldDomain(
  input: BuildIsolatedWorldDomainInput
): WorldDomainSnapshot {
  const combinedEntries: ImportedWorldbookEntry[] = [];
  const seenUids = new Set<string>();

  const pushEntries = (list: readonly ImportedWorldbookEntry[] | undefined) => {
    if (!list) return;
    for (const entry of list) {
      if (!entry.enabled) continue;
      if (seenUids.has(entry.uid)) continue;
      seenUids.add(entry.uid);
      combinedEntries.push(entry);
    }
  };

  pushEntries(input.worldbook?.entries);
  pushEntries(input.card?.embeddedLoreEntries);
  combinedEntries.sort((a, b) => a.order - b.order);

  const loreEntries = combinedEntries
    .slice(0, MAX_WORLDBOOK_ENTRIES)
    .map(entry => {
      const keyTag = entry.keys.length > 0 ? `[${entry.keys.join(", ")}] ` : "";
      return `${keyTag}${entry.comment}: ${entry.content}`;
    });

  const worldId =
    input.worldIdOverride ??
    input.worldbook?.worldId ??
    (input.card ? `world_from_${input.card.characterId}` : "world_default");
  const characterId = input.characterIdOverride ?? input.card?.characterId ?? "char_default";

  const metadata: Record<string, unknown> = {
    sourceSpec: input.card?.spec ?? "worldbook_only",
    characterName: input.card?.name ?? "",
    worldbookName: input.worldbook?.name ?? "",
    scenario: input.card?.scenario ?? "",
    tags: input.card ? [...input.card.tags] : [],
    activeLoreCount: loreEntries.length
  };

  return deepFreeze({
    worldId,
    characterId,
    loreEntries,
    metadata
  });
}
