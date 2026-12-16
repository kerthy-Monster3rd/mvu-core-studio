import { describe, it, expect } from "vitest";
import type { DslRouteHandler } from "@mvu/protocol";
import { compileUpdateVariableDslToDeltas, parseUpdateVariableCalls } from "./dslBridge.js";
import { cleanAndValidateSubApiReply } from "./cleaner.js";
import { createSubApiOrchestrator } from "./orchestrator.js";
import type { SubApiPluginTarget } from "./types.js";

describe("Phase 2/5 · Pluggable DSL Router (dslBridge + cleaner + orchestrator)", () => {
  it("parses custom zero-eval DSL verbs alongside standard verbs", () => {
    const raw = `
<UpdateVariable>
_.san(-4, '目睹深潜者')
_.set('理智.临时疯狂', '偏执(3轮)')
_.add('wallet.gold', -10)
</UpdateVariable>
`;
    const parsed = parseUpdateVariableCalls(raw);
    expect(parsed.found).toBe(true);
    expect(parsed.calls).toHaveLength(3);
    expect(parsed.calls[0]).toEqual({
      method: "custom",
      customMethod: "san",
      args: [-4, "目睹深潜者"],
    });
  });

  it("routes custom verbs, path prefixes, and batch routes purely via registered DslRouteHandler[]", () => {
    const cocSanityRoute: DslRouteHandler = {
      pluginId: "coc-sanity",
      methods: ["san"],
      pathPrefixes: ["理智."],
      translate: (call) => {
        if (call.method === "san" && typeof call.args[0] === "number") {
          return {
            sanityDelta: call.args[0],
            ...(typeof call.args[1] === "string" ? { reason: call.args[1] } : {}),
          };
        }
        if (
          call.method === "set" &&
          call.path === "理智.临时疯狂" &&
          typeof call.args[0] === "string"
        ) {
          return { madness: call.args[0] };
        }
        return null;
      },
    };

    const xiuxianRoute: DslRouteHandler = {
      pluginId: "xiuxian-realm",
      methods: ["breakthrough"],
      pathPrefixes: ["境界."],
      translate: (call) => {
        if (call.method === "breakthrough" && typeof call.args[0] === "string") {
          return { targetRealm: call.args[0] };
        }
        if (
          call.method === "add" &&
          call.path === "境界.灵力" &&
          typeof call.args[0] === "number"
        ) {
          return { qiDelta: call.args[0] };
        }
        return null;
      },
    };

    const walletBatchRoute: DslRouteHandler = {
      pluginId: "wallet",
      translate: () => null,
      compileBatch: (calls) => {
        let goldDelta = 0;
        for (const c of calls) {
          if (c.method === "add" && c.path === "wallet.gold" && typeof c.args[0] === "number") {
            goldDelta += c.args[0];
          }
        }
        return goldDelta !== 0 ? { goldDelta } : null;
      },
    };

    const raw = `
<UpdateVariable>
_.san(-5, '古神低语')
_.set('理智.临时疯狂', '幻听(2轮)')
_.breakthrough('筑基初期')
_.add('境界.灵力', 120)
_.add('wallet.gold', 30)
_.add('wallet.gold', 20)
</UpdateVariable>
`;
    const compiled = compileUpdateVariableDslToDeltas(raw, [
      cocSanityRoute,
      xiuxianRoute,
      walletBatchRoute,
    ]);
    expect(compiled.found).toBe(true);
    expect(compiled.deltas["coc-sanity"]).toEqual({
      sanityDelta: -5,
      reason: "古神低语",
      madness: "幻听(2轮)",
    });
    expect(compiled.deltas["xiuxian-realm"]).toEqual({
      targetRealm: "筑基初期",
      qiDelta: 120,
    });
    expect(compiled.deltas["wallet"]).toEqual({
      goldDelta: 50,
    });
  });

  it("threads plugin.dslRoute and input.dslRoutes end-to-end through SubApiOrchestrator and cleaner", async () => {
    const cocPlugin: SubApiPluginTarget = {
      id: "coc-sanity",
      manifest: {
        scope: "realm",
        criticality: "optional",
        extractionMode: "subapi",
        toggleable: true,
        defaultEnabled: true,
        order: 10,
        customViewSlots: [],
      },
      extractionSpec: {
        promptHint: "coc-sanity",
        collectionCaps: {},
        validate: (raw) => ({ ok: true, value: raw }),
      },
      dslRoute: {
        pluginId: "coc-sanity",
        methods: ["san"],
        translate: (call) =>
          call.method === "san" && typeof call.args[0] === "number"
            ? { sanityDelta: call.args[0] }
            : null,
      },
    };

    const rawReply = "<UpdateVariable>\n_.san(-3)\n</UpdateVariable>";
    const cleaned = cleanAndValidateSubApiReply(rawReply, [cocPlugin]);
    expect(cleaned.ok).toBe(true);
    if (cleaned.ok) {
      expect(cleaned.stage).toBe("update_variable_dsl");
      expect(cleaned.deltas["coc-sanity"]).toEqual({ sanityDelta: -3 });
    }

    const orchestrator = createSubApiOrchestrator({
      scheduler: {
        now: () => 1000,
        setTimeout: (fn, ms) => setTimeout(fn, ms),
        clearTimeout: (handle) => clearTimeout(handle as ReturnType<typeof setTimeout>),
      },
      requestSubApi: async () => ({ rawText: rawReply, channel: "mock" as const }),
    });
    const res = await orchestrator.executeNow({
      ancestorSummary: "summary",
      latestStory: "story",
      plugins: [cocPlugin],
    });
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.stage).toBe("update_variable_dsl");
      expect(res.deltas["coc-sanity"]).toEqual({ sanityDelta: -3 });
    }
    orchestrator.dispose();
  });
});
