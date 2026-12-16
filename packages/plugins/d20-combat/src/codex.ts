import type { DynamicCodexEntry, PluginReadContext } from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { D20CombatState } from "./schema.js";

export function buildD20CombatCodexEntries(
  state: D20CombatState,
  _ctx: PluginReadContext,
): readonly DynamicCodexEntry[] {
  if (!state.encounter.active) {
    return [];
  }
  const enemyLines = Object.values(state.encounter.enemies).map(
    (e) => `${e.name}: HP${e.hp}/${e.maxHp} | AC:${e.ac}/DC:${e.dc} | ${e.action} | ${e.status}`,
  );
  const allyLines = Object.values(state.encounter.allies).map(
    (a) => `${a.name}: HP${a.hp}/${a.maxHp} | AC:${a.ac}/DC:${a.dc} | ${a.action} | ${a.status}`,
  );
  const content = [
    `当前战场 R${String(state.encounter.round).padStart(2, "0")} (${state.encounter.initiativeOwner === "player" ? "我方先攻" : state.encounter.initiativeOwner === "enemy" ? "敌方先攻" : "未定先攻"})`,
    ...(allyLines.length > 0 ? [`友方：${allyLines.join("；")}`] : []),
    ...(enemyLines.length > 0 ? [`敌方：${enemyLines.join("；")}`] : []),
  ].join("\n");

  return [
    {
      id: `${MODULE_ID}:active_encounter`,
      pluginId: MODULE_ID,
      scope: "global",
      keys: ["战斗", ...Object.keys(state.encounter.enemies)],
      alwaysOn: true,
      priority: 90,
      content,
      tags: ["combat"],
    },
  ];
}
