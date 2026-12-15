import type {
  ImportedCharacterCardData,
  ImportedWorldbookData,
  ImportedWorldbookEntry,
  WorldDomainSnapshot
} from "@mvu/protocol";
import { deepFreeze } from "./safety.js";

export const MAX_WORLDBOOK_ENTRIES = 200;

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
