import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import {
  RichMessageContent,
  TimeTagCard,
  createStructuredTagRegistry,
  normalizeCustomTagNames,
  parseTimeTag,
  segmentStructuredMessage,
  shouldSubmitOnEnter,
} from "./index.js";
import type { StructuredTagRenderer } from "./index.js";

describe("Phase 3 · Pluggable StructuredTagRenderer Socket", () => {
  it("normalizes custom tag names while rejecting built-ins and unsafe characters", () => {
    expect(
      normalizeCustomTagNames([
        "Sanity_Check",
        "fight",
        "TIME",
        "breakthrough",
        "bad<tag>",
        "sanity_check",
      ]),
    ).toEqual(["sanity_check", "breakthrough"]);
  });

  it("segments and renders custom non-D20 tags alongside built-in tags without innerHTML", () => {
    const registry = createStructuredTagRegistry([
      {
        id: "coc-sanity-card",
        tagName: "Sanity_Check",
        title: "理智检定",
        render: (raw, ctx) => (
          <div
            className="mvu-tag-frame"
            data-test-sanity="true"
            data-unclosed={String(ctx.unclosed)}
          >
            <span>理智检定：{raw}</span>
          </div>
        ),
      },
    ]);

    const msg = [
      "<time>1926年秋 23:10 | 阿卡姆图书馆</time>",
      "你在禁书区翻开了泛黄的手稿。",
      "<sanity_check>d100(88) > SAN 62 | 失败 | 损失 1d4=3</sanity_check>",
      "```",
      "<sanity_check>代码围栏内的标签不应被解析</sanity_check>",
      "```",
    ].join("\n");

    const segs = segmentStructuredMessage(msg, ["sanity_check"]);
    expect(segs.some((s) => s.kind === "time")).toBe(true);
    expect(segs.some((s) => s.kind === "custom" && s.tagName === "sanity_check")).toBe(true);
    expect(segs.filter((s) => s.kind === "custom")).toHaveLength(1);

    const html = renderToStaticMarkup(
      <RichMessageContent text={msg} customTagRenderers={registry.list()} />,
    );
    expect(html).toContain('data-mvu-card="time"');
    expect(html).toContain('data-mvu-custom-tag="sanity_check"');
    expect(html).toContain('data-mvu-custom-renderer="coc-sanity-card"');
    expect(html).toContain("理智检定：d100(88) &gt; SAN 62 | 失败 | 损失 1d4=3");
    expect(html).toContain("代码围栏内的标签不应被解析");
  });

  it("handles unclosed custom tags without swallowing subsequent paragraphs and isolates throwing renderers", () => {
    const throwingRenderer: StructuredTagRenderer = {
      id: "broken-plugin-tag",
      tagName: "breakthrough",
      title: "境界突破",
      render: () => {
        throw new Error("simulated plugin render crash");
      },
    };

    const msg = [
      "<breakthrough>筑基初期 -> 筑基中期 | 雷劫成功率 85%",
      "",
      "雷云散去，洞府重归平静。",
    ].join("\n");

    const segs = segmentStructuredMessage(msg, ["breakthrough"]);
    expect(segs).toHaveLength(2);
    expect(segs[0]?.kind).toBe("custom");
    if (segs[0]?.kind === "custom") {
      expect(segs[0].unclosed).toBe(true);
    }
    expect(segs[1]?.kind).toBe("markdown");

    const html = renderToStaticMarkup(
      <RichMessageContent text={msg} customTagRenderers={[throwingRenderer]} />,
    );
    expect(html).toContain("FALLBACK");
    expect(html).toContain("境界突破");
    expect(html).toContain("雷云散去，洞府重归平静。");
  });

  it("supports registry lookup, replacement, and unregistration", () => {
    const registry = createStructuredTagRegistry();
    registry.register({
      id: "v1",
      tagName: "Realm_Cue",
      render: (raw) => <span>{raw}</span>,
    });
    expect(registry.get("realm_cue")?.id).toBe("v1");
    expect(registry.unregister("REALM_CUE")).toBe(true);
    expect(registry.get("realm_cue")).toBeNull();
  });

  it("preserves touch-safe Enter submission behavior on mobile viewports", () => {
    expect(
      shouldSubmitOnEnter({
        key: "Enter",
        shiftKey: false,
        isComposing: false,
        keyCode: 13,
        isCoarsePointer: true,
        externalKeyboardEnterSend: false,
      }),
    ).toBe(false);
  });

  it("allows custom StructuredTagRenderer to override built-in <fight> cards with error isolation", () => {
    const customFight: StructuredTagRenderer = {
      id: "scifi:combat-card",
      tagName: "fight",
      title: "Tactical Engagement",
      render: (raw) => <section data-scifi-fight="true">ENGAGEMENT: {raw}</section>,
    };
    const msg = "<fight>Laser rifle burst: 2d6=11 HIT</fight>";
    const html = renderToStaticMarkup(
      <RichMessageContent text={msg} customTagRenderers={[customFight]} />,
    );
    expect(html).toContain('data-mvu-custom-renderer="scifi:combat-card"');
    expect(html).toContain('data-scifi-fight="true"');
    expect(html).toContain("ENGAGEMENT: Laser rifle burst: 2d6=11 HIT");
    expect(html).not.toContain('data-mvu-fight-mode="combat"');
  });

  it("supports disableBuiltinTags mode so non-Masic genres parse only explicitly registered tags", () => {
    const msg = [
      "<fight>Raw text not parsed as Chinese D20 card</fight>",
      "<sanity_check>d100=91 vs SAN 55</sanity_check>",
    ].join("\n");
    const segs = segmentStructuredMessage(msg, ["sanity_check"], { includeBuiltins: false });
    expect(segs.some((s) => s.kind === "fight")).toBe(false);
    expect(segs.some((s) => s.kind === "custom" && s.tagName === "sanity_check")).toBe(true);

    const html = renderToStaticMarkup(
      <RichMessageContent
        text={msg}
        disableBuiltinTags={true}
        customTagRenderers={[
          {
            id: "coc:san",
            tagName: "sanity_check",
            render: (raw) => <div data-coc-only="true">{raw}</div>,
          },
        ]}
      />,
    );
    expect(html).toContain('data-coc-only="true"');
    expect(html).not.toContain('data-mvu-card="fight"');
  });

  it("supports explicit composition of tag primitives via StructuredTagRegistry", () => {
    const registry = createStructuredTagRegistry([
      {
        id: "preset:time",
        tagName: "time",
        title: "时间 / 地点",
        render: (raw) => <TimeTagCard data={parseTimeTag(raw)} />,
      },
    ]);
    expect(registry.list().map((r) => r.tagName)).toEqual(["time"]);
    const msg = "<time>Day 3 Dusk | Misty Harbor</time>";
    const html = renderToStaticMarkup(
      <RichMessageContent
        text={msg}
        disableBuiltinTags={true}
        customTagRenderers={registry.list()}
      />,
    );
    expect(html).toContain('data-mvu-custom-renderer="preset:time"');
    expect(html).toContain('data-mvu-card="time"');
  });
});
