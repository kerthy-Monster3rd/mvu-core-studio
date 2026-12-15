import { describe, it, expect } from "vitest";
import type { DslRouteHandler } from "@mvu/protocol";
import { compileUpdateVariableDslToDeltas, parseUpdateVariableCalls } from "./dslBridge.js";

describe("Phase 2 · Pluggable DSL Router (dslBridge)", () => {
  it("parses custom zero-eval DSL verbs alongside standard Masic verbs", () => {
    const raw = `
<UpdateVariable>
_.san(-4, '目睹深潜者')
_.set('理智.临时疯狂', '偏执(3轮)')
_.add('主角.金钱', -10)
</UpdateVariable>
`;
    const parsed = parseUpdateVariableCalls(raw);
    expect(parsed.found).toBe(true);
    expect(parsed.calls).toHaveLength(3);
    expect(parsed.calls[0]).toEqual({
      method: "custom",
      customMethod: "san",
      args: [-4, "目睹深潜者"]
    });
  });

  it("routes custom verbs and custom path prefixes to non-D20 plugins without touching Masic routes", () => {
    const cocSanityRoute: DslRouteHandler = {
      pluginId: "coc-sanity",
      methods: ["san"],
      pathPrefixes: ["理智."],
      translate: call => {
        if (call.method === "san" && typeof call.args[0] === "number") {
          return {
            sanityDelta: call.args[0],
            ...(typeof call.args[1] === "string" ? { reason: call.args[1] } : {})
          };
        }
        if (call.method === "set" && call.path === "理智.临时疯狂" && typeof call.args[0] === "string") {
          return { madness: call.args[0] };
        }
        return null;
      }
    };

    const xiuxianRoute: DslRouteHandler = {
      pluginId: "xiuxian-realm",
      methods: ["breakthrough"],
      pathPrefixes: ["境界."],
      translate: call => {
        if (call.method === "breakthrough" && typeof call.args[0] === "string") {
          return { targetRealm: call.args[0] };
        }
        if (call.method === "add" && call.path === "境界.灵力" && typeof call.args[0] === "number") {
          return { qiDelta: call.args[0] };
        }
        return null;
      }
    };

    const raw = `
<UpdateVariable>
_.san(-5, '古神低语')
_.set('理智.临时疯狂', '幻听(2轮)')
_.breakthrough('筑基初期')
_.add('境界.灵力', 120)
_.add('主角.金钱', 50)
</UpdateVariable>
`;
    const compiled = compileUpdateVariableDslToDeltas(raw, [cocSanityRoute, xiuxianRoute]);
    expect(compiled.found).toBe(true);
    expect(compiled.deltas["coc-sanity"]).toEqual({
      sanityDelta: -5,
      reason: "古神低语",
      madness: "幻听(2轮)"
    });
    expect(compiled.deltas["xiuxian-realm"]).toEqual({
      targetRealm: "筑基初期",
      qiDelta: 120
    });
    expect(compiled.deltas["mvu-base"]).toEqual({
      goldDelta: 50
    });
  });
});
