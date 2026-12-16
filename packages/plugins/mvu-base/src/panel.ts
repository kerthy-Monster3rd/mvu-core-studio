import type {
  DeclarativeListItem,
  DeclarativePanelSection,
  DeclarativePanelSpec,
  DeclarativePanelWidget,
  PluginReadContext,
} from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { MvuBaseState } from "./schema.js";
import { isDebuffAlert } from "./tags.js";

export function buildMvuBasePanel(
  state: MvuBaseState,
  _ctx: PluginReadContext,
): DeclarativePanelSpec {
  const envWidgets: DeclarativePanelWidget[] = [
    { kind: "key_value", label: "时间", value: state.env.time },
    { kind: "key_value", label: "地点", value: state.env.location },
    { kind: "key_value", label: "当前目标", value: state.env.currentGoal },
    { kind: "key_value", label: "金钱", value: String(state.gold) },
  ];

  for (const meter of Object.values(state.baselineMeters)) {
    envWidgets.push({
      kind: "stat_bar",
      label: `${meter.displayName}(底线)`,
      value: meter.current,
      max: meter.max,
      tone:
        meter.current <= 0 ? "danger" : meter.current <= meter.max * 0.3 ? "warning" : "primary",
    });
  }

  const sections: DeclarativePanelSection[] = [
    {
      id: "core_env",
      title: `${state.protagonistName} · 环境与资产`,
      widgets: envWidgets,
    },
  ];

  const buffEntries = Object.entries(state.buffs);
  if (buffEntries.length > 0) {
    sections.push({
      id: "buffs",
      title: "状态 Buff",
      widgets: [
        {
          kind: "tag_list",
          tags: buffEntries.map(([k, v]) => `${isDebuffAlert(v) ? "⚠ " : ""}${k}: ${v}`),
        },
      ],
    });
  }

  const taskItems: DeclarativeListItem[] = Object.entries(state.tasks).map(([id, task]) => ({
    id,
    label: id,
    detail: `进度:${task.progress}/${task.maxProgress} | 风险:${task.risk}/${task.maxRisk}${task.note ? ` | ${task.note}` : ""}`,
    action: {
      label: "进度+1",
      actionType: "advance_task_clock",
      params: { taskId: id, progressDelta: 1 },
      tone: "primary",
      disabled: task.progress >= task.maxProgress,
    },
  }));
  if (taskItems.length > 0) {
    sections.push({
      id: "tasks",
      title: "双轨任务钟",
      widgets: [{ kind: "item_list", items: taskItems }],
    });
  }

  return {
    panelId: `${MODULE_ID}-panel`,
    pluginId: MODULE_ID,
    title: "基础档案与环境",
    subtitle: state.env.location,
    order: 10,
    badge: `💰${state.gold}`,
    sections,
  };
}
