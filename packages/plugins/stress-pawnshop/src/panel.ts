import type { DeclarativePanelSpec, PluginReadContext } from "@mvu/protocol";
import { MODULE_ID } from "./manifest.js";
import type { StressPawnshopState } from "./schema.js";

export function buildStressPawnshopPanel(
  state: StressPawnshopState,
  _ctx: PluginReadContext,
): DeclarativePanelSpec {
  const items = Object.values(state.stock);
  return {
    panelId: `${MODULE_ID}-panel`,
    pluginId: MODULE_ID,
    title: "大本营当铺",
    subtitle: "0-Token 本地经营",
    order: 110,
    badge: `${items.length} 件在架`,
    sections: [
      {
        id: "overview",
        title: "经营概览",
        widgets: [
          {
            kind: "stat_bar",
            label: "当铺声望",
            value: state.reputation,
            max: 100,
            tone: "primary",
          },
          { kind: "key_value", label: "累计营收", value: `${state.totalRevenue} G` },
          { kind: "key_value", label: "成交笔数", value: String(state.transactionsCount) },
          ...(state.lastDeal
            ? [{ kind: "text" as const, content: `最近交易：${state.lastDeal}` }]
            : []),
        ],
      },
      {
        id: "stock",
        title: "货架库存",
        widgets: [
          {
            kind: "item_list",
            items: items.map((item) => ({
              id: item.name,
              label: `${item.name} ×${item.qty}`,
              detail: `${item.tier} · 估值 ${item.unitValue}G`,
              action: {
                label: "售出 1 件",
                actionType: "sell_stock",
                params: { itemName: item.name, qty: 1 },
                tone: "primary",
              },
            })),
          },
        ],
      },
    ],
  };
}
