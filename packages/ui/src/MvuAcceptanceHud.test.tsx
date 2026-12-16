import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MvuAcceptanceHud, shouldEnableAcceptanceHud } from "./MvuAcceptanceHud.js";
import { MvuShellView } from "./MvuShadowShell.js";

describe("@mvu/ui MvuAcceptanceHud", () => {
  const originalLocation = globalThis.location;
  const originalDocument = globalThis.document;

  afterEach(() => {
    Object.defineProperty(globalThis, "location", {
      value: originalLocation,
      configurable: true,
      writable: true,
    });
    Object.defineProperty(globalThis, "document", {
      value: originalDocument,
      configurable: true,
      writable: true,
    });
  });

  it("enables HUD when explicit is true regardless of search string", () => {
    expect(shouldEnableAcceptanceHud(true, "")).toBe(true);
    expect(shouldEnableAcceptanceHud(true, "?mvu_hud=0")).toBe(true);
  });

  it("parses mvu_hud=1 accurately from explicit search query strings", () => {
    expect(shouldEnableAcceptanceHud(undefined, "?mvu_hud=1")).toBe(true);
    expect(shouldEnableAcceptanceHud(false, "?foo=bar&mvu_hud=1&baz=2")).toBe(true);
    expect(shouldEnableAcceptanceHud(undefined, "mvu_hud=1")).toBe(true);

    expect(shouldEnableAcceptanceHud(undefined, "")).toBe(false);
    expect(shouldEnableAcceptanceHud(undefined, "?mvu_hud=0")).toBe(false);
    expect(shouldEnableAcceptanceHud(undefined, "?mvu_hud=10")).toBe(false);
    expect(shouldEnableAcceptanceHud(undefined, "?other_mvu_hud=1")).toBe(false);
  });

  it("falls back to globalThis.location.search safely in browser and SSR/node environments", () => {
    Object.defineProperty(globalThis, "location", {
      value: { search: "?debug=1&mvu_hud=1" },
      configurable: true,
      writable: true,
    });
    expect(shouldEnableAcceptanceHud()).toBe(true);

    Object.defineProperty(globalThis, "location", {
      value: { search: "?debug=1" },
      configurable: true,
      writable: true,
    });
    expect(shouldEnableAcceptanceHud()).toBe(false);

    Object.defineProperty(globalThis, "location", {
      value: undefined,
      configurable: true,
      writable: true,
    });
    expect(shouldEnableAcceptanceHud()).toBe(false);
  });

  it("returns null with zero DOM side effects when disabled", () => {
    const querySelectorAll = vi.fn(() => [{}, {}]);
    Object.defineProperty(globalThis, "document", {
      value: { querySelectorAll },
      configurable: true,
      writable: true,
    });

    const html = renderToStaticMarkup(<MvuAcceptanceHud enabled={false} search="" />);

    expect(html).toBe("");
    expect(querySelectorAll).not.toHaveBeenCalled();
  });

  it("renders compact telemetry overlay with px styles when enabled", () => {
    const querySelectorAll = vi.fn(() => [{}, {}, {}]);
    Object.defineProperty(globalThis, "document", {
      value: { querySelectorAll },
      configurable: true,
      writable: true,
    });

    const html = renderToStaticMarkup(<MvuAcceptanceHud enabled={true} errorCount={2} />);

    expect(html).toContain('data-mvu-acceptance-hud="true"');
    expect(html).toContain("pointer-events:none");
    expect(html).toContain("position:fixed");
    expect(html).toContain("FPS");
    expect(html).toContain("Frame (ms)");
    expect(html).toContain("Canvases");
    expect(html).toContain("Errors");
    expect(html).toContain(">3<");
    expect(html).toContain(">2<");
    expect(html).not.toMatch(/\d+rem\b/i);
  });

  it("renders when enabled via search query and integrates cleanly with MvuShellView", () => {
    const hudFromQuery = renderToStaticMarkup(<MvuAcceptanceHud search="?mvu_hud=1" />);
    expect(hudFromQuery).toContain('data-mvu-acceptance-hud="true"');

    const shellWithoutHud = renderToStaticMarkup(
      <MvuShellView
        hostLabel="HUD Off Host"
        initialExpanded={false}
        registerController={() => {}}
      />,
    );
    expect(shellWithoutHud).not.toContain('data-mvu-acceptance-hud="true"');

    const shellWithHud = renderToStaticMarkup(
      <MvuShellView
        hostLabel="HUD On Host"
        initialExpanded={false}
        showAcceptanceHud={true}
        registerController={() => {}}
      />,
    );
    expect(shellWithHud).toContain('data-mvu-fab="true"');
    expect(shellWithHud).toContain('data-mvu-acceptance-hud="true"');
  });
});
