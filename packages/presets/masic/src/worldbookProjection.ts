import type { WorldbookSyncEntry } from "@mvu/protocol";

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Projects Masic `atlas` namespace nodes and character roster into
 * domain-agnostic `WorldbookSyncEntry[]` for native branch worldbook sync.
 */
export function buildMasicWorldbookSyncEntries(
  namespaces: Readonly<Record<string, unknown>>,
): readonly WorldbookSyncEntry[] {
  const rawAtlas = namespaces.atlas;
  if (!isPlainRecord(rawAtlas)) return [];

  const entries: WorldbookSyncEntry[] = [];

  const rawNodes = rawAtlas.nodes;
  if (isPlainRecord(rawNodes)) {
    for (const val of Object.values(rawNodes)) {
      if (!isPlainRecord(val) || typeof val.name !== "string") continue;
      const name = val.name.trim();
      if (!name) continue;
      const summary = typeof val.summary === "string" ? val.summary.trim() : "";
      const danger = typeof val.danger === "string" ? val.danger : "";
      const tag = `[LOC_DOSSIER // ${name}]`;
      const body = `${tag}\n${summary || "已探索地标"}${danger === "danger" ? " [曾发生交锋]" : ""}`;
      entries.push({
        keyTag: tag,
        keys: [name],
        content: body,
        order: 50,
      });
    }
  }

  const rawRoster = rawAtlas.roster;
  if (isPlainRecord(rawRoster)) {
    for (const val of Object.values(rawRoster)) {
      if (!isPlainRecord(val) || typeof val.name !== "string") continue;
      const name = val.name.trim();
      if (!name) continue;
      const dossier = typeof val.dossier === "string" ? val.dossier.trim() : "";
      const rawKeywords = Array.isArray(val.keywords)
        ? val.keywords.filter((k): k is string => typeof k === "string")
        : [];
      const keys = [
        name,
        ...rawKeywords.map((k) => k.trim()).filter((k) => k.length > 0 && k !== name),
      ];
      let chronicle = "";
      if (Array.isArray(val.chronicle) && val.chronicle.length > 0) {
        const lines: string[] = [];
        for (const ev of val.chronicle) {
          if (isPlainRecord(ev) && typeof ev.text === "string" && ev.text.trim()) {
            const t = typeof ev.time === "string" && ev.time.trim() ? ev.time.trim() : "近期";
            lines.push(`- [${t}] ${ev.text.trim()}`);
          }
        }
        if (lines.length > 0) {
          chronicle = `\n【近期经历】\n${lines.join("\n")}`;
        }
      }
      const tag = `[CHAR_DOSSIER // ${name}]`;
      entries.push({
        keyTag: tag,
        keys,
        content: `${tag}\n${dossier}${chronicle}`,
        order: 52,
      });
    }
  }

  return entries;
}
