import type {
  DeclarativeListItem,
  DeclarativePanelSection,
  DeclarativePanelSpec,
  PluginReadContext,
} from "@mvu/protocol";
import { attrMod } from "./formulas.js";
import { MODULE_ID } from "./manifest.js";
import type { D20CombatState } from "./schema.js";

function fmtAttr(label: string, val: number): string {
  const m = attrMod(val);
  return `${label} ${val}(${m >= 0 ? "+" : ""}${m})`;
}

export function buildD20CombatPanel(
  state: D20CombatState,
  _ctx: PluginReadContext,
): DeclarativePanelSpec {
  const sections: DeclarativePanelSection[] = [
    {
      id: "vitals",
      title: `${state.level}级 ${state.roleTitle} (PB+${state.pb})`,
      widgets: [
        {
          kind: "stat_bar",
          label: "生命值 HP",
          value: state.hp,
          max: state.maxHp,
          tone: state.hp <= state.maxHp * 0.25 ? "danger" : "primary",
        },
        {
          kind: "stat_bar",
          label: "精力/法力 MP",
          value: state.mp,
          max: state.maxMp,
          tone: "default",
        },
        { kind: "key_value", label: "护甲 AC / 异常 DC", value: `AC ${state.ac} / DC ${state.dc}` },
        { kind: "key_value", label: "经验值 EXP", value: String(state.exp) },
        { kind: "key_value", label: "当前武器", value: state.weapon },
        { kind: "key_value", label: "当前防具", value: state.armor },
        {
          kind: "tag_list",
          label: "六维属性",
          tags: [
            fmtAttr("力", state.attributes.str),
            fmtAttr("敏", state.attributes.dex),
            fmtAttr("体", state.attributes.con),
            fmtAttr("智", state.attributes.int),
            fmtAttr("感", state.attributes.wis),
            fmtAttr("魅", state.attributes.cha),
          ],
        },
        {
          kind: "action_row",
          actions: [
            { label: "短休(1h+)", actionType: "short_rest", tone: "default" },
            {
              label: "长休(6h+)",
              actionType: "long_rest",
              tone: "primary",
              disabled: state.encounter.active,
            },
          ],
        },
      ],
    },
  ];

  if (state.encounter.active) {
    const enemyItems: DeclarativeListItem[] = Object.values(state.encounter.enemies).map((e) => ({
      id: e.name,
      label: `${e.name} (HP ${e.hp}/${e.maxHp})`,
      detail: `AC:${e.ac} | DC:${e.dc} | ${e.status}`,
    }));
    sections.push({
      id: "encounter",
      title: `战场 R${String(state.encounter.round).padStart(2, "0")}`,
      widgets: [
        { kind: "item_list", title: "敌方单位", items: enemyItems },
        {
          kind: "action_row",
          actions: [
            { label: "掷先攻", actionType: "roll_initiative", tone: "primary" },
            { label: "撤离脱战", actionType: "close_combat", tone: "warning" },
          ],
        },
      ],
    });
  }

  return {
    panelId: `${MODULE_ID}-panel`,
    pluginId: MODULE_ID,
    title: "D20 战斗与成长",
    subtitle: state.encounter.active ? `战中 R${state.encounter.round}` : "非战态",
    order: 20,
    badge: `LV.${state.level} AC${state.ac}`,
    sections,
  };
}
