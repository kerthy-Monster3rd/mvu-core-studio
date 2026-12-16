import type { DynamicCodexEntry, PluginReadContext } from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { MvuBaseState } from "./schema.js";

export function buildMvuBaseCodexEntries(
  state: MvuBaseState,
  _ctx: PluginReadContext,
): readonly DynamicCodexEntry[] {
  const entries: DynamicCodexEntry[] = [];

  for (const [name, role] of Object.entries(state.roles)) {
    const hpPart =
      role.hpCurrent !== undefined && role.hpMax !== undefined
        ? ` | HP:${role.hpCurrent}/${role.hpMax}`
        : "";
    const recentLore = state.loreLog
      .filter((item) => item.name === name)
      .slice(-3)
      .map((item) => `[${item.time}] ${item.text}`)
      .join("；");
    const content = [
      `角色 ${name}：${role.camp} | ${role.panel}${hpPart} | 好感:${role.affinity} | 状态:${role.status}`,
      ...(recentLore ? [`近期履历：${recentLore}`] : []),
    ].join("\n");

    entries.push({
      id: `${MODULE_ID}:role:${name}`,
      pluginId: MODULE_ID,
      scope: "global",
      keys: [name],
      priority: 40,
      content,
      tags: ["role", role.camp],
    });
  }

  return entries;
}
