import type { DynamicCodexEntry, PluginReadContext } from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { StressAnomaliesState } from "./schema.js";

export function buildStressAnomaliesCodexEntries(
  state: StressAnomaliesState,
  ctx: PluginReadContext,
): readonly DynamicCodexEntry[] {
  return [
    {
      id: `${MODULE_ID}:rules`,
      pluginId: MODULE_ID,
      scope: "realm",
      ...(ctx.activeRealm ? { realmId: ctx.activeRealm.realmId } : {}),
      keys: ["守则", "禁忌", "怪谈", "镜子", "低语", state.realmTitle],
      priority: 85,
      content: `[怪谈守则 · ${state.realmTitle}] 污染 ${state.contamination}% | 线索 ${state.cluesFound} | ${state.rules.join("；")}`,
      tags: ["realm", "anomaly"],
    },
  ];
}
