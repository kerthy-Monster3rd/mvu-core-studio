import type {
  DeclarativeListItem,
  DeclarativePanelSection,
  DeclarativePanelSpec,
  PluginReadContext,
} from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { ItemsEconomyState } from "./schema.js";

export function buildItemsEconomyPanel(
  state: ItemsEconomyState,
  _ctx: PluginReadContext,
): DeclarativePanelSpec {
  const invItems: DeclarativeListItem[] = Object.entries(state.inventory).map(([name, qty]) => ({
    id: name,
    label: `${name} ×${qty}`,
    action: {
      label: "使用-1",
      actionType: "consume_item",
      params: { itemName: name, qty: 1 },
      tone: "default",
    },
  }));

  const artifactItems: DeclarativeListItem[] = Object.entries(state.artifactCodex).map(
    ([name, art]) => ({
      id: name,
      label: `【${art.quality}】${name} (${art.charges}/${art.maxCharges})`,
      detail: `${art.actionCost} ${art.effect}`,
      action: {
        label: "启灵",
        actionType: "use_artifact_charge",
        params: { artifactName: name, cost: 1 },
        tone: "primary",
        disabled: art.charges <= 0,
      },
    }),
  );

  const sections: DeclarativePanelSection[] = [
    {
      id: "equipped",
      title: "当前装备",
      widgets: [
        { kind: "key_value", label: "武器", value: state.equippedWeapon },
        { kind: "key_value", label: "防具", value: state.equippedArmor },
        {
          kind: "action_row",
          actions: [
            {
              label: "卸下武器",
              actionType: "unequip_item",
              params: { slot: "weapon" },
              tone: "default",
            },
            {
              label: "卸下防具",
              actionType: "unequip_item",
              params: { slot: "armor" },
              tone: "default",
            },
          ],
        },
      ],
    },
    {
      id: "inventory",
      title: `背包 (${invItems.length})`,
      widgets:
        invItems.length > 0
          ? [{ kind: "item_list", items: invItems }]
          : [{ kind: "text", content: "背包为空" }],
    },
  ];

  if (artifactItems.length > 0) {
    sections.push({
      id: "artifact_codex",
      title: `器物志 (${artifactItems.length})`,
      widgets: [{ kind: "item_list", items: artifactItems }],
    });
  }

  return {
    panelId: `${MODULE_ID}-panel`,
    pluginId: MODULE_ID,
    title: "背包与器物志",
    subtitle: `${invItems.length} 件道具 / ${artifactItems.length} 件奇物`,
    order: 30,
    badge: `🎒${invItems.length}`,
    sections,
  };
}
