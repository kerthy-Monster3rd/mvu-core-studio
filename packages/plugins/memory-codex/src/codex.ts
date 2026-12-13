import type { DynamicCodexEntry, PluginReadContext } from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { MemoryCodexState, MemoryRecord } from "./schema.js";

function isRecordVisibleInRealm(
  rec: MemoryRecord,
  activeRealmId: string | null
): boolean {
  if (!rec.realmId) return true;
  return activeRealmId !== null && rec.realmId === activeRealmId;
}

/**
 * Dual-channel memory recall:
 * 1. Rolling recent window digest (alwaysOn: true) for short-term continuity.
 * 2. Individual selective keyword / pinned records for long-term recall.
 */
export function buildMemoryCodexEntries(
  state: MemoryCodexState,
  ctx: PluginReadContext
): readonly DynamicCodexEntry[] {
  const activeRealmId = ctx.activeRealm?.realmId ?? null;
  const visible = state.records.filter(r =>
    isRecordVisibleInRealm(r, activeRealmId)
  );
  if (visible.length === 0) {
    return [];
  }

  const entries: DynamicCodexEntry[] = [];
  const recentSlice = visible.slice(-state.recentWindow);
  const recentIds = new Set(recentSlice.map(r => r.id));

  if (recentSlice.length > 0) {
    const lines = recentSlice.map(
      r => `- [${r.time}] ${r.title}：${r.summary}`
    );
    entries.push({
      id: `${MODULE_ID}:recent-window`,
      pluginId: MODULE_ID,
      scope: "global",
      keys: [],
      alwaysOn: true,
      priority: 35,
      content: `[RECENT_MEMORY // 最近 ${recentSlice.length} 条]\n${lines.join("\n")}`,
      tags: ["memory", "recent"]
    });
  }

  for (const rec of visible) {
    // Records already in the always-on recent digest only need a separate entry if pinned or older
    if (recentIds.has(rec.id) && !rec.pinned) {
      continue;
    }
    entries.push({
      id: `${MODULE_ID}:rec:${rec.id}`,
      pluginId: MODULE_ID,
      scope: rec.realmId ? "realm" : "global",
      ...(rec.realmId ? { realmId: rec.realmId } : {}),
      keys: rec.keywords,
      alwaysOn: rec.pinned,
      priority: 60 + rec.importance * 5,
      content: `[MEMORY // ${rec.title} (${rec.time})] ${rec.summary}`,
      tags: ["memory", `imp:${rec.importance}`, ...(rec.pinned ? ["pinned"] : [])]
    });
  }

  return entries;
}
