import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CUSTOM_VIEW_SOCKET_VERSION } from "@mvu/protocol";
import type {
  CustomViewRenderer,
  DeclarativePanelSpec,
  RealmStateSlot,
  StagedDraftState,
} from "@mvu/protocol";
import {
  MVU_UI_THEMES,
  MVU_UI_THEME_LIST,
  resolveUiThemeId,
  parsePipeSegments,
  classifyRollOutcome,
  detectAtmosphereFromTime,
  parseFightTag,
  parseCharacterTag,
  parseTimeTag,
  parseDirectorNotesTag,
  segmentStructuredMessage,
  FightTagCard,
  CharacterTagCard,
  TimeTagCard,
  DirectorNotesCard,
  RichMessageContent,
  DeclarativePanelRenderer,
  DeclarativePanelList,
  sortDeclarativePanels,
  createCustomViewRegistry,
  createCustomViewBridge,
  CustomViewHost,
  StagedDraftBar,
  StatusDrawer,
} from "./index.js";

describe("@mvu/ui STEP-04 themes", () => {
  it("exposes default + 3 migrated legacy themes (hd2d, cyber, parchment)", () => {
    expect(MVU_UI_THEME_LIST.map((t) => t.id)).toEqual(["default", "hd2d", "cyber", "parchment"]);
    expect(MVU_UI_THEMES.hd2d.name).toContain("HD-2D");
    expect(MVU_UI_THEMES.cyber.palette.accent).toBe("#38f2ff");
    expect(MVU_UI_THEMES.parchment.palette.gold).toBe("#eab308");
    expect(resolveUiThemeId("cyber")).toBe("cyber");
    expect(resolveUiThemeId("unknown")).toBe("default");
    expect(resolveUiThemeId(undefined)).toBe("default");
  });
});

describe("@mvu/ui STEP-04 structured tag parsers", () => {
  it("splits pipe segments while respecting nested brackets/parentheses", () => {
    const segs = parsePipeSegments(
      "我方动作：炽焰斩 (火|斩) | 检定：d20(18)+5=23 vs AC 16 | 结果：**命中** | 伤害：14",
    );
    expect(segs).toEqual([
      "我方动作：炽焰斩 (火|斩)",
      "检定：d20(18)+5=23 vs AC 16",
      "结果：**命中**",
      "伤害：14",
    ]);
  });

  it("parses <fight> combat mode and preserves R-5 resource-segment grouping", () => {
    const raw = [
      "类型：战斗 | 回合：第2轮 | 先攻：主角优先",
      "- **我方动作**：重剑劈斩 | 检定：d20(20)+6=26 | 结果：大成功 | 伤害：24",
      "敌方反击：暗影爪击 | 检定：d20(4)+3=7 | 结果：未命中",
      "我方状态：主角 HP 42/60 [专注] | 能量护盾 12/15 | MP 20/30 | 友方骑士 HP 50/50 [援护]",
      "敌方状态：影狼首领 HP 18/80 [流血]",
      "结算：影狼首领陷入流血",
    ].join("\n");

    const parsed = parseFightTag(raw);
    expect(parsed.mode).toBe("combat");
    expect(parsed.round).toBe("第2轮");
    expect(parsed.init).toBe("主角优先");
    expect(parsed.actions).toHaveLength(2);
    expect(parsed.actions[0]?.outcome).toBe("crit");
    expect(parsed.actions[1]?.side).toBe("foe");
    expect(parsed.actions[1]?.outcome).toBe("miss");

    // R-5: shield & MP stay attached to 主角 rather than becoming phantom units
    const allyStatuses = parsed.statuses.filter((s) => s.side === "ally");
    expect(allyStatuses).toHaveLength(2);
    expect(allyStatuses[0]?.actorName).toBe("主角");
    expect(allyStatuses[0]?.hp).toBe(42);
    expect(allyStatuses[0]?.maxHp).toBe(60);
    expect(allyStatuses[0]?.tag).toBe("专注");
    expect(allyStatuses[1]?.actorName).toBe("友方骑士");
  });

  it("parses <fight> check mode with multiple checks and outcome classification", () => {
    const raw = [
      "类型：检定 | 项目：潜行侦查",
      "公式：d20(1)+4=5 vs DC 14 | 结果：大失败",
      "效果：踩碎枯枝惊动守卫",
      "项目：紧急察觉",
      "公式：d20(19)+3=22 vs DC 15 | 结果：成功",
      "效果：提前看清暗门位置",
    ].join("\n");

    const parsed = parseFightTag(raw);
    expect(parsed.mode).toBe("check");
    expect(parsed.checks).toHaveLength(2);
    expect(parsed.checks[0]?.outcome).toBe("fumble");
    expect(parsed.checks[1]?.outcome).toBe("hit");
    expect(classifyRollOutcome("暴击", "d20(20)")).toBe("crit");
    // Ruleset-agnostic: d20(20) alone is not hardcoded in @mvu/ui without a custom classifier hook
    expect(classifyRollOutcome("通过", "d20(20)")).toBe("hit");
    expect(
      classifyRollOutcome("通过", "d20(20)", {
        customClassifier: (_text, rollStr) => (/d20\(20\)/i.test(rollStr) ? "crit" : null),
      }),
    ).toBe("crit");
  });

  it("parses <fight> settlement mode and falls back gracefully on malformed content", () => {
    const settlement = parseFightTag(
      [
        "类型：结算 | 项目：营地交易",
        "变动：金币 +120",
        "规则：交易守恒校验通过",
        "结算：获得精铁长剑",
      ].join("\n"),
    );
    expect(settlement.mode).toBe("settlement");
    expect(settlement.changes).toEqual(["金币 +120"]);
    expect(settlement.rules).toEqual(["交易守恒校验通过"]);

    const malformed = parseFightTag("这是一段未按格式书写的自由战报文本");
    expect(malformed.rawLines).toEqual(["这是一段未按格式书写的自由战报文本"]);
  });

  it("parses <character> tag with camp, enemy detection, keywords, and details", () => {
    const raw = [
      "目标：赤潮猎手·卡伦【敌对首领】",
      "职业：LV.6 畸变猎手",
      "面板：HP 120/120 | AC 16",
      "触发词：卡伦、赤潮猎手, 猎手",
      "外貌：披着焦黑雨衣的独眼猎人",
      "弱点：畏惧圣光与高频音爆",
    ].join("\n");

    const parsed = parseCharacterTag(raw);
    expect(parsed.coreName).toBe("赤潮猎手·卡伦");
    expect(parsed.camp).toBe("敌对首领");
    expect(parsed.isEnemy).toBe(true);
    expect(parsed.role).toBe("LV.6 畸变猎手");
    expect(parsed.keywords).toEqual(["卡伦", "赤潮猎手", "猎手"]);
    expect(parsed.details).toHaveLength(2);
  });

  it("parses <time> slate and detects day/dusk/night atmosphere", () => {
    expect(detectAtmosphereFromTime("第3日 22:15")).toBe("night");
    expect(detectAtmosphereFromTime("黄昏 18:30")).toBe("dusk");
    expect(detectAtmosphereFromTime("清晨 08:00")).toBe("day");

    const parsed = parseTimeTag("⏱ 第4日 深夜 23:10 | 沉没图书馆 | 暴雨");
    expect(parsed.time).toBe("第4日 深夜 23:10");
    expect(parsed.location).toBe("沉没图书馆");
    expect(parsed.extras).toEqual(["暴雨"]);
    expect(parsed.atmosphere).toBe("night");
  });

  it("segments mixed narrative, ignores tags inside code fences, and protects against unclosed tags", () => {
    const msg = [
      "<time>第1日 黄昏 18:10 | 灰港码头</time>",
      "<director_notes>",
      "镜头推进至码头灯塔",
      "埋下旧船长失踪伏笔",
      "</director_notes>",
      "雾气从海面漫了上来。",
      "```xml",
      "<fight>类型：战斗</fight>",
      "```",
      "<fight>",
      "类型：检定 | 项目：聆听雾笛",
      "公式：d20(15)+2=17 vs DC 12 | 结果：成功",
      "",
      "紧接着，一道黑影从船舷跃下。",
    ].join("\n");

    const segs = segmentStructuredMessage(msg);
    expect(segs.map((s) => s.kind)).toEqual([
      "time",
      "director_notes",
      "markdown",
      "fight",
      "markdown",
    ]);
    const fightSeg = segs[3];
    expect(fightSeg?.kind).toBe("fight");
    if (fightSeg && fightSeg.kind === "fight") {
      expect(fightSeg.unclosed).toBe(true);
      expect(fightSeg.parsed.mode).toBe("check");
    }
    const tailSeg = segs[4];
    expect(tailSeg?.kind === "markdown" ? tailSeg.text : "").toContain("一道黑影从船舷跃下");
  });

  it("parses <director_notes> summary cleanly", () => {
    const dn = parseDirectorNotesTag("第一行镜头调度说明\n第二行情绪节奏");
    expect(dn.lines).toHaveLength(2);
    expect(dn.summary).toBe("第一行镜头调度说明");
  });
});

describe("@mvu/ui STEP-04 DeclarativePanelRenderer, CustomViewRegistry & pure-React cards", () => {
  it("sorts declarative panels and renders all 7 widget kinds without innerHTML or rem", () => {
    const panelB: DeclarativePanelSpec = {
      panelId: "panel-b",
      pluginId: "demo-plugin-b",
      title: "战备操作台",
      order: 20,
      badge: "0-Token",
      sections: [
        {
          id: "sec-1",
          title: "核心数值",
          widgets: [
            { kind: "stat_bar", label: "生命值", value: 45, max: 60, unit: "HP" },
            { kind: "key_value", label: "护甲等级", value: "AC 16" },
            { kind: "tag_list", label: "词条", tags: ["锋利", "火属性"] },
            { kind: "text", content: "点击下方按钮执行确定性操作" },
            { kind: "divider" },
            {
              kind: "action_row",
              actions: [
                { label: "长休恢复", actionType: "combat.rest", tone: "primary" },
                {
                  label: "销毁道具",
                  actionType: "items.destroy",
                  tone: "danger",
                  confirmText: "确认销毁",
                },
              ],
            },
            {
              kind: "item_list",
              title: "行囊物品",
              items: [
                {
                  id: "sword-1",
                  label: "精铁长剑",
                  detail: "1d8 挥砍",
                  action: {
                    label: "装备",
                    actionType: "items.equip",
                    params: { itemId: "sword-1" },
                  },
                },
              ],
            },
          ],
        },
      ],
    };

    const panelA: DeclarativePanelSpec = {
      panelId: "panel-a",
      pluginId: "demo-plugin-a",
      title: "基础面板",
      order: 10,
      sections: [],
    };

    const sorted = sortDeclarativePanels([panelB, panelA]);
    expect(sorted.map((p) => p.panelId)).toEqual(["panel-a", "panel-b"]);

    const html = renderToStaticMarkup(<DeclarativePanelList panels={[panelB, panelA]} />);
    expect(html).toContain("战备操作台");
    expect(html).toContain("45/60 HP");
    expect(html).toContain("精铁长剑");
    expect(html).toContain('data-mvu-panel-action="demo-plugin-b:combat.rest"');

    const singleHtml = renderToStaticMarkup(<DeclarativePanelRenderer spec={panelB} />);
    expect(singleHtml).toContain("mvu-touch-btn");
  });

  it("manages CustomViewRenderer registry by slot and bridges dispatchAction safely", () => {
    const stageView: CustomViewRenderer = {
      id: "view-stage-1",
      pluginId: "atlas-demo",
      slot: "stage",
      title: "拓扑缩略图",
      socketVersion: CUSTOM_VIEW_SOCKET_VERSION,
      mount() {
        return () => {};
      },
    };
    const drawerView: CustomViewRenderer = {
      id: "view-drawer-1",
      pluginId: "atlas-demo",
      slot: "drawer_tab",
      title: "拓扑大图",
      socketVersion: CUSTOM_VIEW_SOCKET_VERSION,
      mount() {
        return () => {};
      },
    };

    const registry = createCustomViewRegistry([stageView]);
    const unreg = registry.register(drawerView);
    expect(registry.listBySlot("stage")).toHaveLength(1);
    expect(registry.listBySlot("drawer_tab")).toHaveLength(1);
    expect(registry.getById("view-drawer-1")?.title).toBe("拓扑大图");

    const dispatched: Array<{ pluginId: string; actionType: string }> = [];
    const bridge = createCustomViewBridge({
      pluginId: "atlas-demo",
      slot: "drawer_tab",
      getSnapshot: () => ({ "atlas-demo": { nodes: 3 } }),
      dispatchAction(pluginId, actionType) {
        dispatched.push({ pluginId, actionType });
        return { ok: true };
      },
    });

    expect(bridge.getPluginState()).toEqual({ nodes: 3 });
    expect(bridge.dispatchAction("atlas.focus", { nodeId: "n1" })).toEqual({ ok: true });
    expect(dispatched).toEqual([{ pluginId: "atlas-demo", actionType: "atlas.focus" }]);

    const hostHtml = renderToStaticMarkup(<CustomViewHost renderer={drawerView} bridge={bridge} />);
    expect(hostHtml).toContain('data-mvu-custom-view="view-drawer-1"');
    expect(hostHtml).toContain('data-mvu-custom-view-slot="drawer_tab"');

    unreg();
    expect(registry.listBySlot("drawer_tab")).toHaveLength(0);
  });

  it("renders structured cards, StagedDraftBar, and StatusDrawer module/realm tabs safely", () => {
    const fightData = parseFightTag("类型：结算 | 项目：战利品\n变动：经验 +50");
    const charData = parseCharacterTag("目标：林夜【友方】\n职业：见习术士");
    const timeData = parseTimeTag("第2日 09:00 | 晨曦广场");
    const notesData = parseDirectorNotesTag("保持悬疑氛围");

    const cardsHtml = renderToStaticMarkup(
      <div>
        <FightTagCard data={fightData} />
        <CharacterTagCard data={charData} raw="目标：林夜【友方】" />
        <TimeTagCard data={timeData} />
        <DirectorNotesCard data={notesData} />
        <RichMessageContent text="<time>第1日 10:00 | 酒馆</time>\n**欢迎来到灰港**" />
      </div>,
    );
    expect(cardsHtml).toContain('data-mvu-card="fight"');
    expect(cardsHtml).toContain('data-mvu-fight-mode="settlement"');
    expect(cardsHtml).toContain('data-mvu-card="character"');
    expect(cardsHtml).toContain('data-mvu-card="time"');
    expect(cardsHtml).toContain('data-mvu-card="director_notes"');
    expect(cardsHtml).toContain("<strong>欢迎来到灰港</strong>");

    const staged: StagedDraftState = {
      baseTurnUid: "turn-1",
      baseSwipeUid: "swipe-1",
      actionSeq: 2,
      updatedAtMs: 123456,
      activeRealmId: "hub",
      logicalClock: { turn: 1, elapsedHours: 0, elapsedMinutes: 0 },
      draftNamespaces: {},
      pendingFacts: [
        {
          factId: "f-1",
          seq: 1,
          pluginId: "items-economy",
          actionType: "items.equip",
          summary: "装备了精铁长剑",
          createdAtMs: 123456,
        },
      ],
    };

    const draftHtml = renderToStaticMarkup(
      <StagedDraftBar stagedDraft={staged} onDiscard={() => {}} />,
    );
    expect(draftHtml).toContain("暂存 1");
    expect(draftHtml).toContain("装备了精铁长剑");
    expect(draftHtml).toContain("撤销暂存");

    const realms: RealmStateSlot[] = [
      { realmId: "hub", name: "主世界·灰港", kind: "hub", createdAtMs: 1 },
      { realmId: "realm-1", name: "怪谈副本·午夜站台", kind: "realm", createdAtMs: 2 },
    ];

    const drawerHtml = renderToStaticMarkup(
      <StatusDrawer
        open={true}
        initialTab="modules"
        onClose={() => {}}
        externalKeyboardEnterSend={false}
        onToggleExternalKeyboardEnterSend={() => {}}
        modules={[
          {
            pluginId: "mvu-base",
            displayName: "基础规则内核",
            enabled: true,
            toggleable: false,
            scope: "global",
            criticality: "critical",
            extractionMode: "subapi",
          },
          {
            pluginId: "d20-combat",
            displayName: "D20 战斗模块",
            enabled: false,
            toggleable: true,
            scope: "realm",
            criticality: "optional",
            extractionMode: "hybrid",
          },
        ]}
        onToggleModule={() => {}}
        realms={realms}
        activeRealmId="hub"
        onSwitchRealm={() => {}}
        onCreateRealm={() => {}}
        theme="hd2d"
        onThemeChange={() => {}}
      />,
    );
    expect(drawerHtml).toContain("基础规则内核");
    expect(drawerHtml).toContain("D20 战斗模块");
    expect(drawerHtml).toContain("怪谈副本·午夜站台");
    expect(drawerHtml).toContain("HD-2D 翡翠金");
  });

  it("renders 5-tab console with Visual Sub-API Console, independent Paint AI Profile, and zero-pollution toggle", () => {
    const subApiHtml = renderToStaticMarkup(
      <StatusDrawer
        open={true}
        inline={true}
        initialTab="subapi"
        onClose={() => {}}
        externalKeyboardEnterSend={false}
        onToggleExternalKeyboardEnterSend={() => {}}
        subApiProfiles={[
          { id: "prof-sub", label: "Gemini Flash (Sub)" },
          { id: "prof-paint", label: "Gemini Pro (Paint)" },
        ]}
        subApiProfileId="prof-sub"
        onSelectSubApiProfile={() => {}}
        paintApiProfileId="prof-paint"
        onSelectPaintApiProfile={() => {}}
        subApiPromptPacks={[
          {
            packId: "demo-pack",
            version: "1.0.0",
            displayName: "Demo Pack",
            sections: [
              {
                id: "demo:charter",
                target: "sub_api",
                role: "charter",
                slot: "slot1_head",
                title: "原生核心宪章",
                defaultEnabled: true,
                order: 10,
                content: "CHARTER_VERBATIM",
              },
            ],
          },
        ]}
        subApiPromptOverrides={{}}
        onUpdatePromptOverride={() => {}}
        onResetPromptOverride={() => {}}
        subApiCustomPrompts={[
          { id: "slot-1", slot: "slot2_after_dsl", enabled: true, content: "保持整数变化" },
        ]}
        onChangeSubApiCustomPrompts={() => {}}
        subApiExtraNote="优先结算状态异常"
        onChangeSubApiExtraNote={() => {}}
        onRecompileCurrentFloor={() => {}}
      />,
    );

    expect(subApiHtml).toContain("状态面板");
    expect(subApiHtml).toContain("地图与微雕");
    expect(subApiHtml).toContain("副 API 控制台");
    expect(subApiHtml).toContain("剧场与工坊");
    expect(subApiHtml).toContain("模块与系统");
    expect(subApiHtml).toContain('data-mvu-subapi-profile-select="true"');
    expect(subApiHtml).toContain('data-mvu-paint-profile-select="true"');
    expect(subApiHtml).toContain('data-mvu-override-hint-input="true"');
    expect(subApiHtml).toContain("原生核心宪章");
    expect(subApiHtml).toContain("保持整数变化");
    expect(subApiHtml).toContain("优先结算状态异常");

    const modulesHtml = renderToStaticMarkup(
      <StatusDrawer
        open={true}
        inline={true}
        initialTab="modules"
        onClose={() => {}}
        externalKeyboardEnterSend={false}
        onToggleExternalKeyboardEnterSend={() => {}}
        includePluginGmPrompts={false}
        onToggleIncludePluginGmPrompts={() => {}}
      />,
    );
    expect(modulesHtml).toContain('data-mvu-include-gm-prompts="true"');
    expect(modulesHtml).toContain("零污染护栏");
  });
});
