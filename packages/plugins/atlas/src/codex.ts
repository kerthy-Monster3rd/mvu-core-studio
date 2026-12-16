import type { DynamicCodexEntry, PluginReadContext } from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { AtlasPluginState } from "./schema.js";
import { cleanCharKeywords, extractLocationKeywords } from "./topology.js";

/**
 * Emits selective DynamicCodexEntry items for explored locations ([LOC_*])
 * and character micro-dossiers ([CHAR_*]). Generic-only location names with
 * zero non-blacklisted keywords are skipped to prevent noisy recall.
 */
export function buildAtlasCodexEntries(
  state: AtlasPluginState,
  _ctx: PluginReadContext,
): readonly DynamicCodexEntry[] {
  const entries: DynamicCodexEntry[] = [];

  for (const node of Object.values(state.nodes)) {
    const keys = extractLocationKeywords(node.name);
    if (keys.length === 0) {
      continue;
    }
    const desc = node.summary ? ` ${node.summary}` : " 已探索地标";
    const dangerTag = node.danger === "danger" ? " [曾发生交锋]" : "";
    entries.push({
      id: `${MODULE_ID}:loc:${node.name}`,
      pluginId: MODULE_ID,
      scope: "global",
      keys,
      priority: 50,
      content: `[LOC_DOSSIER // ${node.name}]${desc}${dangerTag}`,
      tags: ["atlas", "location", node.biome, node.danger],
    });
  }

  for (const ch of Object.values(state.roster)) {
    const keys = cleanCharKeywords(ch.keywords, ch.name);
    if (keys.length === 0) {
      continue;
    }
    const chronicleLines =
      ch.chronicle.length > 0
        ? `\n【近期经历】\n${ch.chronicle.map((ev) => `- [${ev.time || "近期"}] ${ev.text}`).join("\n")}`
        : "";
    entries.push({
      id: `${MODULE_ID}:char:${ch.name}`,
      pluginId: MODULE_ID,
      scope: "global",
      keys,
      priority: 52,
      content: `[CHAR_DOSSIER // ${ch.name}]\n${ch.dossier}${chronicleLines}`,
      tags: ["atlas", "character"],
    });
  }

  return entries;
}
