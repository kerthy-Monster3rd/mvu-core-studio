import { useEffect, useState } from "react";
import type { CSSProperties } from "react";

export interface MvuAcceptanceHudProps {
  readonly enabled?: boolean;
  readonly search?: string;
  readonly errorCount?: number;
}

interface HudTelemetryState {
  readonly fps: number;
  readonly frameMs: number;
  readonly canvases: number;
  readonly runtimeErrors: number;
}

const HUD_CONTAINER_STYLE: CSSProperties = {
  position: "fixed",
  bottom: "10px",
  left: "10px",
  zIndex: 2147483647,
  pointerEvents: "none",
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: "8px",
  padding: "6px 10px",
  borderRadius: "6px",
  border: "1px solid rgba(148, 163, 184, 0.35)",
  backgroundColor: "rgba(15, 23, 42, 0.88)",
  color: "#e2e8f0",
  fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
  fontSize: "11px",
  lineHeight: "14px",
  boxShadow: "0 2px 8px rgba(0, 0, 0, 0.35)",
};

const METRIC_ITEM_STYLE: CSSProperties = {
  display: "inline-flex",
  alignItems: "baseline",
  gap: "4px",
  whiteSpace: "nowrap",
};

const METRIC_LABEL_STYLE: CSSProperties = {
  color: "#94a3b8",
  fontSize: "10px",
  lineHeight: "14px",
};

const METRIC_VALUE_STYLE: CSSProperties = {
  color: "#f8fafc",
  fontWeight: 600,
  fontSize: "11px",
  lineHeight: "14px",
};

function countDocumentCanvases(): number {
  if (typeof document === "undefined" || typeof document.querySelectorAll !== "function") {
    return 0;
  }
  return document.querySelectorAll("canvas").length;
}

export function shouldEnableAcceptanceHud(explicit?: boolean, search?: string): boolean {
  if (explicit === true) {
    return true;
  }
  const rawSearch =
    search !== undefined
      ? search
      : typeof globalThis.location?.search === "string"
        ? globalThis.location.search
        : "";
  if (rawSearch.length === 0) {
    return false;
  }
  const normalized = rawSearch.startsWith("?") ? rawSearch : `?${rawSearch}`;
  const params = new URLSearchParams(normalized);
  return params.get("mvu_hud") === "1";
}

export function MvuAcceptanceHud(props: MvuAcceptanceHudProps) {
  const active = shouldEnableAcceptanceHud(props.enabled, props.search);

  const [telemetry, setTelemetry] = useState<HudTelemetryState>(() => ({
    fps: 0,
    frameMs: 0,
    canvases: active ? countDocumentCanvases() : 0,
    runtimeErrors: 0,
  }));

  useEffect(() => {
    if (!active) {
      return;
    }

    let disposed = false;
    let rafId = 0;
    let lastTimestamp = 0;
    let frameAccumulatorMs = 0;
    let frameSamples = 0;

    const handleRuntimeError = () => {
      if (disposed) return;
      setTelemetry((prev) => ({
        ...prev,
        runtimeErrors: prev.runtimeErrors + 1,
      }));
    };

    const hasWindow = typeof window !== "undefined";
    if (hasWindow && typeof window.addEventListener === "function") {
      window.addEventListener("error", handleRuntimeError);
      window.addEventListener("unhandledrejection", handleRuntimeError);
    }

    const requestFrame =
      hasWindow && typeof window.requestAnimationFrame === "function"
        ? window.requestAnimationFrame.bind(window)
        : typeof globalThis.requestAnimationFrame === "function"
          ? globalThis.requestAnimationFrame.bind(globalThis)
          : null;

    const cancelFrame =
      hasWindow && typeof window.cancelAnimationFrame === "function"
        ? window.cancelAnimationFrame.bind(window)
        : typeof globalThis.cancelAnimationFrame === "function"
          ? globalThis.cancelAnimationFrame.bind(globalThis)
          : null;

    const tick = (now: number) => {
      if (disposed) return;
      if (lastTimestamp > 0) {
        const deltaMs = Math.max(0, now - lastTimestamp);
        frameAccumulatorMs += deltaMs;
        frameSamples += 1;

        if (frameAccumulatorMs >= 250 || frameSamples === 1) {
          const avgFrameMs = frameSamples > 0 ? frameAccumulatorMs / frameSamples : 0;
          const fps = avgFrameMs > 0 ? Math.round(1000 / avgFrameMs) : 0;
          const canvases = countDocumentCanvases();
          setTelemetry((prev) => ({
            ...prev,
            fps,
            frameMs: Number(avgFrameMs.toFixed(1)),
            canvases,
          }));
          if (frameAccumulatorMs >= 250) {
            frameAccumulatorMs = 0;
            frameSamples = 0;
          }
        }
      }
      lastTimestamp = now;
      if (requestFrame) {
        rafId = requestFrame(tick);
      }
    };

    if (requestFrame) {
      rafId = requestFrame(tick);
    } else {
      setTelemetry((prev) => ({
        ...prev,
        canvases: countDocumentCanvases(),
      }));
    }

    return () => {
      disposed = true;
      if (rafId !== 0 && cancelFrame) {
        cancelFrame(rafId);
      }
      if (hasWindow && typeof window.removeEventListener === "function") {
        window.removeEventListener("error", handleRuntimeError);
        window.removeEventListener("unhandledrejection", handleRuntimeError);
      }
    };
  }, [active]);

  if (!active) {
    return null;
  }

  const totalErrors = (props.errorCount ?? 0) + telemetry.runtimeErrors;

  return (
    <div data-mvu-acceptance-hud="true" aria-label="MVU Acceptance HUD" style={HUD_CONTAINER_STYLE}>
      <span style={METRIC_ITEM_STYLE} data-mvu-hud-metric="fps">
        <span style={METRIC_LABEL_STYLE}>FPS</span>
        <span style={METRIC_VALUE_STYLE}>{telemetry.fps}</span>
      </span>
      <span style={METRIC_ITEM_STYLE} data-mvu-hud-metric="frame-ms">
        <span style={METRIC_LABEL_STYLE}>Frame (ms)</span>
        <span style={METRIC_VALUE_STYLE}>{telemetry.frameMs.toFixed(1)}</span>
      </span>
      <span style={METRIC_ITEM_STYLE} data-mvu-hud-metric="canvases">
        <span style={METRIC_LABEL_STYLE}>Canvases</span>
        <span style={METRIC_VALUE_STYLE}>{telemetry.canvases}</span>
      </span>
      <span style={METRIC_ITEM_STYLE} data-mvu-hud-metric="errors">
        <span style={METRIC_LABEL_STYLE}>Errors</span>
        <span style={METRIC_VALUE_STYLE}>{totalErrors}</span>
      </span>
    </div>
  );
}
