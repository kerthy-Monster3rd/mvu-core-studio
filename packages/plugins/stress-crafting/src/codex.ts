import type { DynamicCodexEntry, PluginReadContext } from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { StressCraftingState } from "./schema.js";

export function buildStressCraftingCodexEntries(
  state: StressCraftingState,
  _ctx: PluginReadContext,
): readonly DynamicCodexEntry[] {
  const mats = Object.entries(state.materials)
    .filter(([, qty]) => qty > 0)
    .map(([k, qty]) => `${k}×${qty}`)
    .join("、");
  return [
    {
      id: `${MODULE_ID}:workshop`,
      pluginId: MODULE_ID,
      scope: "hub",
      keys: ["工坊", "合成", "锻造", "营地", "蓝图"],
      priority: 38,
      content: `[生存工坊] 营地蓝图 rev.${state.gridRevision}（${state.baseGridSummary}）| 库存材料：${mats || "空"}`,
      tags: ["hub", "crafting"],
    },
  ];
}
