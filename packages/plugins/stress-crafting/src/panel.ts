import type { DeclarativePanelSpec, PluginReadContext } from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { StressCraftingState } from "./schema.js";

export function buildStressCraftingPanel(
  state: StressCraftingState,
  _ctx: PluginReadContext,
): DeclarativePanelSpec {
  return {
    panelId: `${MODULE_ID}-panel`,
    pluginId: MODULE_ID,
    title: "生存合成工坊",
    subtitle: "0-Token 锻造 + ColdBlob 网格",
    order: 115,
    badge: `rev.${state.gridRevision}`,
    sections: [
      {
        id: "blueprint",
        title: "营地蓝图",
        widgets: [
          { kind: "key_value", label: "当前蓝图", value: state.baseGridSummary },
          {
            kind: "key_value",
            label: "冷存储指针",
            value: state.baseGridRef
              ? `${state.baseGridRef.hash.slice(0, 8)} (${state.baseGridRef.byteLength}B)`
              : "未挂载",
          },
        ],
      },
      {
        id: "actions",
        title: "快速合成",
        widgets: [
          {
            kind: "action_row",
            actions: [
              {
                label: "锻造并装备星辉长剑",
                actionType: "craft_weapon",
                params: { recipeId: "starlight_blade", equip: true },
                tone: "primary",
              },
              {
                label: "锻造镇魂提灯",
                actionType: "craft_weapon",
                params: { recipeId: "ward_lantern", listForSale: true },
                tone: "default",
              },
            ],
          },
        ],
      },
    ],
  };
}
