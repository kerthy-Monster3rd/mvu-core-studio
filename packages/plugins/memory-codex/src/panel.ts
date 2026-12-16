import type { DeclarativeListItem, DeclarativePanelSpec, PluginReadContext } from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { MemoryCodexState } from "./schema.js";
import { MAX_MEMORY_RECORDS, MAX_RECENT_WINDOW, MIN_RECENT_WINDOW } from "./schema.js";

export function buildMemoryCodexPanel(
  state: MemoryCodexState,
  _ctx: PluginReadContext,
): DeclarativePanelSpec {
  const pinnedCount = state.records.filter((r) => r.pinned).length;
  const recentItems: DeclarativeListItem[] = [...state.records]
    .reverse()
    .slice(0, 12)
    .map((rec) => ({
      id: rec.id,
      label: `${rec.pinned ? "📌 " : ""}[${rec.time}] ${rec.title}`,
      detail: `${rec.summary.slice(0, 64)}${rec.keywords.length > 0 ? ` · 词:${rec.keywords.slice(0, 3).join(",")}` : ""}`,
      action: {
        label: rec.pinned ? "取消置顶" : "置顶",
        actionType: "toggle_pin",
        params: { id: rec.id },
        tone: rec.pinned ? "warning" : "default",
      },
    }));

  return {
    panelId: "memory-codex-panel",
    pluginId: MODULE_ID,
    title: "🧠 剧情记忆库",
    subtitle: `已沉淀 ${state.records.length}/${MAX_MEMORY_RECORDS} 条 · 置顶 ${pinnedCount} 条`,
    order: 50,
    badge: `窗口 ${state.recentWindow}`,
    sections: [
      {
        id: "stats",
        title: "记忆概览",
        widgets: [
          {
            kind: "stat_bar",
            label: "记忆容量",
            value: state.records.length,
            max: MAX_MEMORY_RECORDS,
            unit: "条",
          },
          {
            kind: "key_value",
            label: "最近常驻窗口 / 置顶数",
            value: `${state.recentWindow} 条 / ${pinnedCount} 置顶`,
          },
          {
            kind: "action_row",
            actions: [
              {
                label: "窗口 -1",
                actionType: "set_recent_window",
                params: { recentWindow: Math.max(MIN_RECENT_WINDOW, state.recentWindow - 1) },
                disabled: state.recentWindow <= MIN_RECENT_WINDOW,
              },
              {
                label: "窗口 +1",
                actionType: "set_recent_window",
                params: { recentWindow: Math.min(MAX_RECENT_WINDOW, state.recentWindow + 1) },
                disabled: state.recentWindow >= MAX_RECENT_WINDOW,
                tone: "primary",
              },
            ],
          },
        ],
      },
      ...(recentItems.length > 0
        ? [
            {
              id: "entries",
              title: "近期沉淀记录",
              widgets: [{ kind: "item_list" as const, items: recentItems }],
            },
          ]
        : [
            {
              id: "empty",
              widgets: [
                {
                  kind: "text" as const,
                  content: "暂无剧情记忆记录；每轮关键进展将自动沉淀并按窗口/关键词召回。",
                },
              ],
            },
          ]),
    ],
  };
}
