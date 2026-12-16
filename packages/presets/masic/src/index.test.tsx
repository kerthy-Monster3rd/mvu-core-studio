import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { RichMessageContent, createStructuredTagRegistry } from "@mvu/ui";
import {
  classifyMasicD20RollOutcome,
  createMasicDefaultTagRenderers,
  createMasicRulepackPreset,
} from "./index.js";

describe("@mvu/preset-masic tag renderers & D20 classifier", () => {
  it("classifies D20 natural 20 / natural 1 rolls via classifyMasicD20RollOutcome", () => {
    expect(classifyMasicD20RollOutcome("", "d20(20)+5")).toBe("crit");
    expect(classifyMasicD20RollOutcome("自然20", "")).toBe("crit");
    expect(classifyMasicD20RollOutcome("", "d20(1)+3")).toBe("fumble");
    expect(classifyMasicD20RollOutcome("自然1", "")).toBe("fumble");
    expect(classifyMasicD20RollOutcome("普通命中", "d20(12)+3")).toBeNull();
  });

  it("exposes createMasicDefaultTagRenderers for composition via StructuredTagRegistry", () => {
    const registry = createStructuredTagRegistry(createMasicDefaultTagRenderers());
    expect(registry.list().map((r) => r.tagName)).toEqual([
      "fight",
      "character",
      "time",
      "director_notes",
    ]);

    const msg = [
      "<time>Day 3 Dusk | Misty Harbor</time>",
      "<fight>类型：检定 | 项目：敏捷检定\n公式：d20(20)+4=24 | 结果：通过</fight>",
    ].join("\n");

    const html = renderToStaticMarkup(
      <RichMessageContent
        text={msg}
        disableBuiltinTags={true}
        customTagRenderers={registry.list()}
      />,
    );
    expect(html).toContain('data-mvu-custom-renderer="masic:time"');
    expect(html).toContain('data-mvu-card="time"');
    expect(html).toContain('data-mvu-custom-renderer="masic:fight"');
    expect(html).toContain("mvu-tag-pill-gold");
  });

  it("creates the Masic rulepack preset metadata", () => {
    const preset = createMasicRulepackPreset();
    expect(preset.id).toBe("masic-v810");
  });
});
