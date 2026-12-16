import type { DeclarativeListItem, DeclarativePanelSpec, PluginReadContext } from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { AtlasPluginState } from "./schema.js";
import { BIOME_META } from "./schema.js";

export function buildAtlasPanel(
  state: AtlasPluginState,
  _ctx: PluginReadContext,
): DeclarativePanelSpec {
  const nodeList = Object.values(state.nodes);
  const charList = Object.values(state.roster);
  const pendingCount = Object.keys(state.pendingLore).length;
  const curNode = state.currentLocation ? state.nodes[state.currentLocation] : undefined;
  const curBiome = curNode ? BIOME_META[curNode.biome].label : "未记录";

  const locationItems: DeclarativeListItem[] = nodeList.slice(0, 12).map((nd) => ({
    id: nd.name,
    label: `${nd.name === state.currentLocation ? "★ " : ""}${nd.name}`,
    detail: `${BIOME_META[nd.biome].label}${nd.danger === "danger" ? " · ⚠曾交锋" : ""}${nd.summary ? ` · ${nd.summary.slice(0, 32)}` : ""}`,
    action: {
      label: nd.name === state.currentLocation ? "当前" : "前往",
      actionType: "travel_to",
      params: { location: nd.name },
      disabled: nd.name === state.currentLocation,
      tone: nd.name === state.currentLocation ? "default" : "primary",
    },
  }));

  const charItems: DeclarativeListItem[] = charList.slice(0, 12).map((ch) => ({
    id: ch.name,
    label: `${ch.locked ? "📌 " : ""}${ch.name}`,
    detail:
      ch.keywords.length > 0
        ? `触发词: ${ch.keywords.join(", ")} · 经历 ${ch.chronicle.length} 条`
        : `经历 ${ch.chronicle.length} 条`,
    action: {
      label: ch.locked ? "取消保留" : "永久保留",
      actionType: "toggle_character_lock",
      params: { name: ch.name },
      tone: ch.locked ? "warning" : "default",
    },
  }));

  return {
    panelId: "atlas-summary",
    pluginId: MODULE_ID,
    title: "🗺️ 地图与角色志",
    subtitle: state.currentLocation
      ? `当前位置：${state.currentLocation}（${curBiome}）`
      : "尚未记录已探索地标",
    order: 40,
    badge: `${nodeList.length} 地标 · ${charList.length} 角色`,
    sections: [
      {
        id: "overview",
        title: "探索概况",
        widgets: [
          {
            kind: "key_value",
            label: "当前位置",
            value: state.currentLocation || "尚未记录",
          },
          {
            kind: "key_value",
            label: "已探索地标 / 连线",
            value: `${nodeList.length} 节点 / ${state.edges.length} 路径`,
          },
          {
            kind: "key_value",
            label: "角色志 / 待合并经历",
            value: `${charList.length} 角色 / ${pendingCount} 暂存队列`,
          },
        ],
      },
      ...(locationItems.length > 0
        ? [
            {
              id: "locations",
              title: "已探索地标",
              widgets: [{ kind: "item_list" as const, items: locationItems }],
            },
          ]
        : []),
      ...(charItems.length > 0
        ? [
            {
              id: "roster",
              title: "角色微雕志",
              widgets: [{ kind: "item_list" as const, items: charItems }],
            },
          ]
        : []),
    ],
  };
}
