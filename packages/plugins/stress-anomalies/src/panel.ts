import type { DeclarativePanelSpec, PluginReadContext } from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { StressAnomaliesState } from "./schema.js";

export function buildStressAnomaliesPanel(
  state: StressAnomaliesState,
  _ctx: PluginReadContext,
): DeclarativePanelSpec {
  return {
    panelId: `${MODULE_ID}-panel`,
    pluginId: MODULE_ID,
    title: state.realmTitle,
    subtitle: "规则怪谈 · Realm 副本",
    order: 120,
    badge: state.cleared ? "已通关" : `污染 ${state.contamination}%`,
    sections: [
      {
        id: "status",
        title: "副本状态",
        widgets: [
          {
            kind: "stat_bar",
            label: "精神污染",
            value: state.contamination,
            max: 100,
            tone: "danger",
          },
          { kind: "key_value", label: "收集线索", value: String(state.cluesFound) },
          {
            kind: "action_row",
            actions: [
              {
                label: "触发禁忌豁免 (D20)",
                actionType: "trigger_taboo",
                params: { taboo: "直视镜中倒影", dc: 13 },
                tone: "warning",
              },
              {
                label: "通关结算回写",
                actionType: "clear_realm",
                params: { rewardGold: 250 },
                tone: "primary",
                disabled: state.cleared,
              },
            ],
          },
        ],
      },
    ],
  };
}
