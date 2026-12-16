import type { DynamicCodexEntry, PluginReadContext } from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { ItemsEconomyState } from "./schema.js";

export function buildItemsEconomyCodexEntries(
  state: ItemsEconomyState,
  _ctx: PluginReadContext,
): readonly DynamicCodexEntry[] {
  const entries: DynamicCodexEntry[] = [];
  for (const [name, artifact] of Object.entries(state.artifactCodex)) {
    const tagsStr =
      artifact.orthogonalTags.length > 0 ? `[${artifact.orthogonalTags.join("/")}]` : "";
    const content = `器物志「${name}」：${artifact.quality} | 充能:${artifact.charges}/${artifact.maxCharges} | ${artifact.actionCost}${tagsStr} ${artifact.effect}`;
    entries.push({
      id: `${MODULE_ID}:artifact:${name}`,
      pluginId: MODULE_ID,
      scope: "global",
      keys: [name],
      priority: 60,
      content,
      tags: ["artifact", artifact.quality],
    });
  }
  return entries;
}
