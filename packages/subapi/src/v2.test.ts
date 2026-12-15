import { describe, it, expect } from "vitest";
import type { SchedulerLike } from "@mvu/protocol";
import {
  SUBAPI_RECOMMENDED_REPAIR_ATTEMPTS,
  buildSubApiPrompt,
  cleanAndValidateSubApiReply,
  createSubApiOrchestrator,
  filterExtractableSubApiPlugins
} from "./index.js";
import type { SubApiPluginTarget } from "./index.js";

function createInstantScheduler(): SchedulerLike {
  let now = 1000;
  return {
    now: () => now,
    setTimeout(cb: () => void, ms: number): unknown {
      now += ms;
      return { cb };
    },
    clearTimeout(): void {
      // noop
    }
  };
}

function makeNumericPlugin(
  id: string,
  opts?: {
    readonly criticality?: "critical" | "optional";
    readonly extractionMode?: "subapi" | "hybrid" | "none";
    readonly order?: number;
    readonly enabled?: boolean;
  }
): SubApiPluginTarget {
  return {
    id,
    ...(opts?.enabled !== undefined ? { enabled: opts.enabled } : {}),
    manifest: {
      ...(opts?.criticality ? { criticality: opts.criticality } : {}),
      ...(opts?.extractionMode ? { extractionMode: opts.extractionMode } : {}),
      ...(opts?.order !== undefined ? { order: opts.order } : {})
    },
    extractionSpec: {
      promptHint: `Extract numeric delta (-100..100) for ${id}.`,
      collectionCaps: {},
      validate(raw: unknown) {
        if (typeof raw !== "object" || raw === null || Array.isArray(raw)) {
          return { ok: false, reason: "must be object" };
        }
        const delta = (raw as Record<string, unknown>).delta;
        if (typeof delta !== "number" || !Number.isFinite(delta) || delta < -100 || delta > 100) {
          return { ok: false, reason: "delta must be finite in -100..100" };
        }
        return { ok: true, value: { delta } };
      }
    }
  };
}

describe("@mvu/subapi V2 (STEP-02)", () => {
  it("filters disabled and extractionMode:'none' plugins and sorts canonically for Prompt Cache stability", () => {
    const pZ = makeNumericPlugin("z-combat", { order: 20 });
    const pA = makeNumericPlugin("a-base", { order: 10 });
    const pNone = makeNumericPlugin("craft-local", { extractionMode: "none", order: 5 });
    const pDisabled = makeNumericPlugin("disabled-mod", { enabled: false, order: 1 });

    const filtered = filterExtractableSubApiPlugins([pZ, pNone, pDisabled, pA]);
    expect(filtered.extractable.map(p => p.id)).toEqual(["a-base", "z-combat"]);
    expect(filtered.skippedIds).toEqual(["craft-local", "disabled-mod"]);

    const prompt1 = buildSubApiPrompt({
      ancestorSummary: "HP 100",
      latestStory: "Swung sword.",
      plugins: [pZ, pNone, pDisabled, pA],
      extraNote: "Keep values integer.",
      overrideHint: "Player lost 12 HP from trap.",
      tailLockPrompt: "Output strict JSON only.",
      customPrompts: [
        { id: "c1", slot: "slot1_head", enabled: true, content: "[SLOT1_HEAD]" },
        { id: "c2", slot: "slot2_after_dsl", enabled: true, content: "[SLOT2_AFTER_DSL]" },
        { id: "c3", slot: "slot3_before_scene", enabled: true, content: "[SLOT3_BEFORE_SCENE]" },
        { id: "c4", slot: "slot4_tail", enabled: true, content: "[SLOT4_TAIL]" },
        { id: "c5", slot: "slot1_head", enabled: false, content: "[DISABLED_SLOT]" }
      ]
    });

    const prompt2 = buildSubApiPrompt({
      ancestorSummary: "HP 100",
      latestStory: "Swung sword.",
      plugins: [pA, pZ],
      extraNote: "Keep values integer.",
      overrideHint: "Player lost 12 HP from trap.",
      tailLockPrompt: "Output strict JSON only.",
      customPrompts: [
        { id: "c1", slot: "slot1_head", enabled: true, content: "[SLOT1_HEAD]" },
        { id: "c2", slot: "slot2_after_dsl", enabled: true, content: "[SLOT2_AFTER_DSL]" },
        { id: "c3", slot: "slot3_before_scene", enabled: true, content: "[SLOT3_BEFORE_SCENE]" },
        { id: "c4", slot: "slot4_tail", enabled: true, content: "[SLOT4_TAIL]" }
      ]
    });

    // Byte-identical systemPrompt regardless of plugin registration order
    expect(prompt1.systemPrompt).toBe(prompt2.systemPrompt);
    expect(prompt1.activePluginIds).toEqual(["a-base", "z-combat"]);
    expect(prompt1.skippedPluginIds).toEqual(["craft-local", "disabled-mod"]);
    expect(prompt1.systemPrompt).toContain("[SLOT1_HEAD]");
    expect(prompt1.systemPrompt).toContain("<user_custom_compiler_note>");
    expect(prompt1.systemPrompt).toContain("[SLOT2_AFTER_DSL]");
    expect(prompt1.systemPrompt).not.toContain("[DISABLED_SLOT]");
    expect(prompt1.systemPrompt).not.toContain("craft-local");
    expect(prompt1.userPrompt).toContain("[SLOT3_BEFORE_SCENE]");
    expect(prompt1.userPrompt).toContain('<override_hint priority="HIGHEST">');
    expect(prompt1.userPrompt).toContain("Player lost 12 HP from trap.");
    expect(prompt1.userPrompt).toContain("Output strict JSON only.");
    expect(prompt1.userPrompt).toContain("[SLOT4_TAIL]");
    expect(prompt1.hasOverrideHint).toBe(true);
    expect(prompt1.hasRepairFeedback).toBe(false);
  });

  it("skips transport completely (0 token noop) when all plugins are disabled or extractionMode:'none'", async () => {
    let called = 0;
    const orch = createSubApiOrchestrator({
      scheduler: createInstantScheduler(),
      requestSubApi: async () => {
        called++;
        return { rawText: "{}", channel: "mock" };
      }
    });

    const res = await orch.executeNow({
      ancestorSummary: "Idle",
      latestStory: "Crafted 3 arrows locally.",
      plugins: [
        makeNumericPlugin("local-craft", { extractionMode: "none" }),
        makeNumericPlugin("off-combat", { enabled: false })
      ]
    });

    expect(called).toBe(0);
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.stage).toBe("noop");
      expect(res.skippedNoPlugins).toBe(true);
      expect(res.deltas).toEqual({});
    }
  });

  it("isolates optional plugin schema errors without blocking critical plugin extraction", () => {
    const criticalPlugin = makeNumericPlugin("combat-core", { criticality: "critical" });
    const optionalPlugin = makeNumericPlugin("flavor-mood", { criticality: "optional" });

    // Optional plugin returns out-of-bounds value -> critical plugin still succeeds!
    const res = cleanAndValidateSubApiReply(
      JSON.stringify({
        deltas: {
          "combat-core": { delta: -25 },
          "flavor-mood": { delta: 9999 }
        }
      }),
      [criticalPlugin, optionalPlugin]
    );

    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.deltas).toEqual({ "combat-core": { delta: -25 } });
      expect(res.optionalPluginErrors).toHaveLength(1);
      expect(res.optionalPluginErrors[0]?.pluginId).toBe("flavor-mood");
    }

    // Critical plugin returns out-of-bounds value -> atomic rejection!
    const critFail = cleanAndValidateSubApiReply(
      JSON.stringify({
        deltas: {
          "combat-core": { delta: 9999 },
          "flavor-mood": { delta: 5 }
        }
      }),
      [criticalPlugin, optionalPlugin]
    );
    expect(critFail.ok).toBe(false);
    if (!critFail.ok) {
      expect(critFail.code).toBe("PLUGIN_SCHEMA_INVALID");
    }
  });

  it("performs bounded <syntax_repair_feedback> self-repair and succeeds on first repair hit", async () => {
    const observedUserPrompts: string[] = [];
    let callCount = 0;

    const orch = createSubApiOrchestrator({
      scheduler: createInstantScheduler(),
      maxRepairAttempts: SUBAPI_RECOMMENDED_REPAIR_ATTEMPTS,
      requestSubApi: async req => {
        callCount++;
        observedUserPrompts.push(req.userPrompt);
        if (callCount === 1) {
          return {
            rawText: "{\"deltas\":{\"combat-core\":{\"delta\":9999}}}",
            channel: "mock"
          };
        }
        return {
          rawText: "{\"deltas\":{\"combat-core\":{\"delta\":-18}}}",
          channel: "mock"
        };
      }
    });

    const res = await orch.executeNow({
      ancestorSummary: "HP 100",
      latestStory: "Goblin slashed player for 18 damage.",
      plugins: [makeNumericPlugin("combat-core", { criticality: "critical" })]
    });

    expect(callCount).toBe(2);
    expect(observedUserPrompts[0]).not.toContain("<syntax_repair_feedback>");
    expect(observedUserPrompts[1]).toContain("<syntax_repair_feedback>");
    expect(observedUserPrompts[1]).toContain("delta must be finite in -100..100");
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.attempts).toBe(2);
      expect(res.repairAttemptsUsed).toBe(1);
      expect(res.deltas).toEqual({ "combat-core": { delta: -18 } });
    }
  });

  it("injects MvuPromptPack sub_api sections into Slots 1-4 and respects overrides", () => {
    const built = buildSubApiPrompt({
      ancestorSummary: "HP 100",
      latestStory: "Player entered Fog Harbor.",
      plugins: [makeNumericPlugin("mvu-base", { criticality: "critical" })],
      promptPacks: [
        {
          packId: "test-pack",
          version: "1.0.0",
          displayName: "Test Pack",
          sections: [
            {
              id: "pack:charter",
              target: "sub_api",
              role: "charter",
              slot: "slot1_head",
              title: "Charter",
              defaultEnabled: true,
              order: 10,
              content: "<custom_verbatim_charter>CHARTER_BODY</custom_verbatim_charter>"
            },
            {
              id: "pack:dsl",
              target: "sub_api",
              role: "dsl_rule",
              slot: "slot1_head",
              title: "DSL",
              defaultEnabled: true,
              order: 20,
              linkedPluginId: "mvu-base",
              content: "<mvu_dsl_core>DSL_BODY</mvu_dsl_core>"
            },
            {
              id: "pack:tail",
              target: "sub_api",
              role: "tail_lock",
              slot: "slot4_tail",
              title: "Tail",
              defaultEnabled: true,
              order: 400,
              content: "<compiler_tail_lock>TAIL_BODY</compiler_tail_lock>"
            }
          ]
        }
      ],
      promptOverrides: {
        "pack:dsl": { content: "<mvu_dsl_core>EDITED_DSL</mvu_dsl_core>" }
      }
    });

    expect(built.systemPrompt).toContain("<custom_verbatim_charter>CHARTER_BODY</custom_verbatim_charter>");
    expect(built.systemPrompt).not.toContain("You are a deterministic RPG state extractor.");
    expect(built.systemPrompt).toContain("<mvu_dsl_core>EDITED_DSL</mvu_dsl_core>");
    expect(built.userPrompt).toContain("<compiler_tail_lock>TAIL_BODY</compiler_tail_lock>");
  });

  it("compiles native <UpdateVariable> DSL replies into validated V2 plugin deltas across all Masic v8.1.0 paths", () => {
    const passThroughPlugin = (id: string): SubApiPluginTarget => ({
      id,
      manifest: {
        scope: "global",
        criticality: id === "mvu-base" ? "critical" : "optional",
        extractionMode: "subapi",
        toggleable: true,
        defaultEnabled: true,
        order: 10,
        customViewSlots: []
      },
      extractionSpec: {
        promptHint: id,
        collectionCaps: {},
        validate: raw => ({ ok: true, value: raw })
      }
    });

    const dslReply = [
      "<think>internal reasoning</think>",
      "<UpdateVariable>",
      "_.set('环境.地点', '雾港码头');",
      "_.set('环境.地点简记', '终年大雾的古老港口');",
      "_.add('主角.金钱', -20);",
      "_.add('主角.精力或法力', -15);",
      "_.add('主角.经验值', 45);",
      "_.add('主角.理智(底线)', -8);",
      "_.set('主角.当前武器', '海妖弯刀');",
      "_.set('主角.当前防具', '防水皮甲');",
      "_.dmg(12, true);",
      "_.rest('short', 6);",
      "_.add('道具.药水(回血)', 1);",
      "_.set('器物志.海妖弯刀', '稀有 | [动作][连击/水] 潮汐斩击 | 充能:3/3');",
      "_.set('任务.调查雾港', '进度:2/4 | 风险:1/3 | 寻找失踪船员');",
      "_.set('角色.老船长', '友方 | 好感:25 | 状态:正在检修罗盘 | Lv.4 HP 40/40');",
      "_.set('技能.潮汐步', '敏捷闪避并在水雾中隐匿');",
      "_.set('战斗', { '回合': 'R2 敌方先手', '敌方': { '暗影海盗': '数量:2/2 | HP:18/24 | AC:14 | 动作:劈砍' } });",
      "_.unset('状态Buff.潮湿');",
      "_.lore('老船长', '指引了迷雾航道');",
      "</UpdateVariable>"
    ].join("\n");

    const cleaned = cleanAndValidateSubApiReply(dslReply, [
      passThroughPlugin("mvu-base"),
      passThroughPlugin("d20-combat"),
      passThroughPlugin("items-economy"),
      passThroughPlugin("atlas")
    ]);

    expect(cleaned.ok).toBe(true);
    if (cleaned.ok) {
      expect(cleaned.stage).toBe("update_variable_dsl");
      expect(cleaned.deltas["mvu-base"]).toEqual({
        env: { location: "雾港码头", locationNote: "终年大雾的古老港口" },
        goldDelta: -20,
        baselineMeters: { "理智(底线)": { delta: -8 } },
        buffsSet: { 潮湿: null },
        tasksSet: {
          调查雾港: { progress: 2, maxProgress: 4, risk: 1, maxRisk: 3, note: "寻找失踪船员" }
        },
        rolesSet: {
          老船长: {
            camp: "友方",
            affinity: 25,
            status: "正在检修罗盘",
            hpCurrent: 40,
            hpMax: 40,
            panel: "Lv.4 HP 40/40"
          }
        },
        skillsSet: { 潮汐步: "敏捷闪避并在水雾中隐匿" },
        loreAdd: [{ name: "老船长", text: "指引了迷雾航道" }]
      });
      expect(cleaned.deltas["d20-combat"]).toEqual({
        damage: 12,
        bypassShield: true,
        mpDelta: -15,
        expDelta: 45,
        weapon: "海妖弯刀",
        armor: "防水皮甲",
        rest: { mode: "short", explicitRoll: 6 },
        encounter: {
          active: true,
          round: 2,
          initiativeOwner: "enemy",
          enemiesSet: {
            暗影海盗: { count: 2, maxCount: 2, hp: 18, maxHp: 24, ac: 14, action: "劈砍" }
          }
        }
      });
      expect(cleaned.deltas["items-economy"]).toEqual({
        equippedWeapon: "海妖弯刀",
        equippedArmor: "防水皮甲",
        inventoryAdd: { "药水(回血)": 1 },
        artifactCodexSet: {
          海妖弯刀: {
            quality: "稀有",
            charges: 3,
            maxCharges: 3,
            actionCost: "动作",
            orthogonalTags: ["连击", "水"],
            effect: "潮汐斩击"
          }
        }
      });
      expect(cleaned.deltas["atlas"]).toEqual({
        location: "雾港码头",
        locationSummary: "终年大雾的古老港口"
      });
    }

    const emptyCleaned = cleanAndValidateSubApiReply("<UpdateVariable></UpdateVariable>", [
      passThroughPlugin("mvu-base")
    ]);
    expect(emptyCleaned.ok).toBe(true);
    if (emptyCleaned.ok) {
      expect(emptyCleaned.stage).toBe("update_variable_dsl");
      expect(emptyCleaned.deltas).toEqual({});
    }
  });
});
