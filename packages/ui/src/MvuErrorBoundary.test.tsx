import { isValidElement } from "react";
import type { ReactElement, ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { MvuErrorBoundary } from "./MvuErrorBoundary.js";
import type { MvuErrorBoundaryProps } from "./MvuErrorBoundary.js";

interface ButtonLikeProps {
  readonly "data-mvu-error-retry"?: string;
  readonly onClick?: () => void;
  readonly children?: ReactNode;
}

function findRetryOnClick(node: ReactNode): (() => void) | undefined {
  if (!isValidElement<ButtonLikeProps>(node)) {
    return undefined;
  }
  if (node.props["data-mvu-error-retry"] === "true" && typeof node.props.onClick === "function") {
    return node.props.onClick;
  }
  const children = node.props.children;
  if (Array.isArray(children)) {
    for (const child of children) {
      const found = findRetryOnClick(child);
      if (found) return found;
    }
    return undefined;
  }
  return findRetryOnClick(children);
}

function createStatefulBoundary(initialProps: MvuErrorBoundaryProps): {
  readonly boundary: MvuErrorBoundary;
  setProps: (nextProps: MvuErrorBoundaryProps) => void;
} {
  const boundary = new MvuErrorBoundary(initialProps);
  boundary.setState = ((
    updater:
      | Parameters<MvuErrorBoundary["setState"]>[0]
      | ((prev: MvuErrorBoundary["state"]) => MvuErrorBoundary["state"]),
  ) => {
    const partial =
      typeof updater === "function" ? updater(boundary.state, boundary.props) : updater;
    if (partial) {
      boundary.state = { ...boundary.state, ...partial };
    }
  }) as MvuErrorBoundary["setState"];

  return {
    boundary,
    setProps(nextProps: MvuErrorBoundaryProps) {
      Object.defineProperty(boundary, "props", {
        value: nextProps,
        configurable: true,
        writable: true,
      });
    },
  };
}

describe("@mvu/ui MvuErrorBoundary", () => {
  it("renders children normally when no error has been caught", () => {
    const html = renderToStaticMarkup(
      <MvuErrorBoundary fallbackTitle="Custom Fallback">
        <div data-test-child="ok">Healthy content</div>
      </MvuErrorBoundary>,
    );

    expect(html).toContain('data-test-child="ok"');
    expect(html).toContain("Healthy content");
    expect(html).not.toContain('data-mvu-error-boundary="true"');
  });

  it("catches errors, invokes onError callback, and renders fallback card", () => {
    const onError = vi.fn<(error: Error, componentStack: string) => void>();
    const { boundary } = createStatefulBoundary({
      fallbackTitle: "Panel Crashed",
      onError,
      children: <div>Recovered child</div>,
    });

    const boom = new Error("Widget render exploded");
    boundary.state = MvuErrorBoundary.getDerivedStateFromError(boom);
    boundary.componentDidCatch(boom, { componentStack: "\n    at BrokenWidget" });

    expect(onError).toHaveBeenCalledTimes(1);
    expect(onError).toHaveBeenCalledWith(boom, "\n    at BrokenWidget");

    const rendered = boundary.render();
    const html = renderToStaticMarkup(rendered as ReactElement);

    expect(html).toContain('role="alert"');
    expect(html).toContain('data-mvu-error-boundary="true"');
    expect(html).toContain("Panel Crashed");
    expect(html).toContain("Widget render exploded");
    expect(html).toContain('data-mvu-error-retry="true"');
    expect(html).toContain(">Retry<");
    expect(html).not.toMatch(/\d+rem\b/i);
  });

  it("uses default fallback title and message when omitted", () => {
    const { boundary } = createStatefulBoundary({
      children: <div>Child</div>,
    });

    const emptyErr = new Error("");
    boundary.state = MvuErrorBoundary.getDerivedStateFromError(emptyErr);
    const html = renderToStaticMarkup(boundary.render() as ReactElement);

    expect(html).toContain("UI Render Error");
    expect(html).toContain("An unexpected rendering error occurred.");
  });

  it("recovers and re-renders children when Retry button is clicked", () => {
    const { boundary } = createStatefulBoundary({
      fallbackTitle: "Recoverable Failure",
      children: <span data-recovered="yes">Back online</span>,
    });

    boundary.state = MvuErrorBoundary.getDerivedStateFromError(new Error("Transient fault"));
    const fallbackTree = boundary.render();
    const onRetry = findRetryOnClick(fallbackTree);

    expect(onRetry).toBeDefined();
    onRetry?.();

    expect(boundary.state.hasError).toBe(false);
    expect(boundary.state.error).toBeNull();

    const recoveredHtml = renderToStaticMarkup(boundary.render() as ReactElement);
    expect(recoveredHtml).toContain('data-recovered="yes"');
    expect(recoveredHtml).toContain("Back online");
    expect(recoveredHtml).not.toContain('data-mvu-error-boundary="true"');
  });

  it("auto-resets error state only when resetKey changes", () => {
    const initialProps: MvuErrorBoundaryProps = {
      resetKey: "turn-1",
      children: <div data-reset-child="true">Fresh turn</div>,
    };
    const { boundary, setProps } = createStatefulBoundary(initialProps);

    boundary.state = MvuErrorBoundary.getDerivedStateFromError(new Error("Turn 1 error"));

    // Same resetKey does not clear error state
    boundary.componentDidUpdate(initialProps);
    expect(boundary.state.hasError).toBe(true);

    // Changing resetKey clears error state automatically
    const nextProps: MvuErrorBoundaryProps = {
      ...initialProps,
      resetKey: "turn-2",
    };
    setProps(nextProps);
    boundary.componentDidUpdate(initialProps);

    expect(boundary.state.hasError).toBe(false);
    expect(boundary.state.error).toBeNull();

    const html = renderToStaticMarkup(boundary.render() as ReactElement);
    expect(html).toContain('data-reset-child="true"');
    expect(html).toContain("Fresh turn");
  });
});
