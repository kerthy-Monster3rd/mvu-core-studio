import type { DynamicCodexEntry, PluginReadContext } from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { StressPawnshopState } from "./schema.js";

export function buildStressPawnshopCodexEntries(
  state: StressPawnshopState,
  _ctx: PluginReadContext,
): readonly DynamicCodexEntry[] {
  const items = Object.values(state.stock);
  if (items.length === 0) return [];
  const summary = items
    .slice(0, 6)
    .map((item) => `${item.name}×${item.qty}(${item.unitValue}G)`)
    .join("、");
  return [
    {
      id: `${MODULE_ID}:counter`,
      pluginId: MODULE_ID,
      scope: "hub",
      keys: ["当铺", "典当", "货架", ...items.slice(0, 4).map((i) => i.name)],
      priority: 40,
      content: `[当铺货架] 声望 ${state.reputation}/100 | 累计营收 ${state.totalRevenue}G | 在架：${summary}`,
      tags: ["hub", "pawnshop"],
    },
  ];
}
