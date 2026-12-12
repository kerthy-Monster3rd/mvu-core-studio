import { describe, it, expect } from "vitest";
import * as v from "valibot";
import {
  stripThinkingTags,
  validateSubApiEnvelope,
  createBoundedNumberSchema
} from "./index.js";

describe("@mvu/subapi", () => {
  it("strips paired, orphan closing, and unclosed <think> tags in order", () => {
    expect(stripThinkingTags("<THINK>plan</think>{\"deltas\":{}}")).toBe("{\"deltas\":{}}");
    expect(stripThinkingTags("leftover</think>{\"deltas\":{}}")).toBe("{\"deltas\":{}}");
    expect(stripThinkingTags("{\"deltas\":{}}<think>truncated")).toBe("{\"deltas\":{}}");
  });

  it("validates envelopes and bounded finite numbers with valibot", () => {
    const valid = validateSubApiEnvelope({ deltas: { "core-stats-ref": { hpDelta: -5 } } });
    expect(valid.ok).toBe(true);

    const invalid = validateSubApiEnvelope({ wrong: true });
    expect(invalid.ok).toBe(false);

    const hpSchema = createBoundedNumberSchema(0, 999);
    expect(v.safeParse(hpSchema, 50).success).toBe(true);
    expect(v.safeParse(hpSchema, Number.NaN).success).toBe(false);
    expect(v.safeParse(hpSchema, 1500).success).toBe(false);
  });
});
