import { createElement } from "react";
import { createRoot } from "react-dom/client";
import type { Root } from "react-dom/client";
import {
  FightTagCard,
  CharacterTagCard,
  TimeTagCard,
  CustomTagCardFallback,
  segmentStructuredMessage,
  resolveUiThemeId,
} from "@mvu/ui";
import type { MvuUiThemeId, StructuredMessageSegment, StructuredTagRegistry } from "@mvu/ui";
import { computeContentFingerprint } from "@mvu/kernel";

const FLOOR_CARD_CSS = `
:host { display: block; margin-top: 8px; font-family: system-ui, -apple-system, sans-serif; }
.mvu-floor-cards { display: flex; flex-direction: column; gap: 8px; }
.mvu-fight-card, .mvu-char-card, .mvu-time-card {
  border: 1px solid rgba(124, 92, 255, 0.35);
  border-radius: 10px;
  background: rgba(18, 22, 34, 0.92);
  color: #e8ecf5;
  padding: 10px 12px;
  font-size: 13px;
  line-height: 18px;
}
.mvu-fight-header, .mvu-char-header, .mvu-time-header {
  display: flex; flex-wrap: wrap; gap: 6px; align-items: center; font-weight: 700; margin-bottom: 6px;
}
.mvu-pill {
  display: inline-flex; align-items: center; padding: 2px 7px; border-radius: 999px;
  font-size: 11px; background: rgba(124, 92, 255, 0.22); color: #dcd4ff;
}
`;

export interface MountedFloorSlot {
  readonly hostEl: HTMLDivElement;
  readonly root: Root;
  fingerprint: string;
}

export interface StNativeFloorRenderer {
  readonly syncFloors: (
    messages: readonly { readonly messageIndex: number; readonly content: string }[],
    theme?: MvuUiThemeId,
  ) => number;
  readonly dispose: () => void;
}

/**
 * Extracts only MVU protocol structured segments (<fight>/<character>/<time>).
 * Preset-owned tags such as <director_notes> are intentionally excluded so
 * SillyTavern's native preset/regex pipeline retains sole ownership.
 */
export function extractNativeFloorCardSegments(
  text: string,
  tagRegistry?: StructuredTagRegistry,
): readonly StructuredMessageSegment[] {
  const extraTagNames = tagRegistry?.list().map((r) => r.tagName);
  return segmentStructuredMessage(text, extraTagNames).filter(
    (seg) =>
      seg.kind === "fight" ||
      seg.kind === "character" ||
      seg.kind === "time" ||
      seg.kind === "custom",
  );
}

function FloorCardsView(props: {
  readonly segments: readonly StructuredMessageSegment[];
  readonly theme: MvuUiThemeId;
  readonly tagRegistry?: StructuredTagRegistry;
}) {
  return createElement(
    "div",
    { className: "mvu-floor-cards", "data-mvu-theme": props.theme },
    props.segments.map((seg, idx) => {
      if (seg.kind === "fight") {
        return createElement(FightTagCard, { key: `f-${idx}`, data: seg.parsed });
      }
      if (seg.kind === "character") {
        return createElement(CharacterTagCard, { key: `c-${idx}`, data: seg.parsed, raw: seg.raw });
      }
      if (seg.kind === "time") {
        return createElement(TimeTagCard, { key: `t-${idx}`, data: seg.parsed });
      }
      if (seg.kind === "custom") {
        const renderer = props.tagRegistry?.get(seg.tagName);
        if (renderer) {
          return createElement(
            "div",
            { key: `x-${idx}` },
            renderer.render(seg.raw, {
              tagName: seg.tagName,
              unclosed: seg.unclosed,
            }),
          );
        }
        return createElement(CustomTagCardFallback, {
          key: `x-${idx}`,
          tagName: seg.tagName,
          raw: seg.raw,
        });
      }
      return null;
    }),
  );
}

/**
 * Mounts Shadow DOM MVU protocol cards (<fight>/<character>/<time>)
 * directly beneath native SillyTavern `.mes[mesid]` nodes without mutating `.mes_text`.
 */
export function createStNativeFloorRenderer(
  getChatContainer: () => ParentNode | null = () =>
    typeof document !== "undefined" ? document.getElementById("chat") : null,
  tagRegistry?: StructuredTagRegistry,
): StNativeFloorRenderer {
  const slots = new Map<number, MountedFloorSlot>();

  const unmountIndex = (idx: number): void => {
    const existing = slots.get(idx);
    if (!existing) return;
    existing.root.unmount();
    existing.hostEl.remove();
    slots.delete(idx);
  };

  const syncFloors = (
    messages: readonly { readonly messageIndex: number; readonly content: string }[],
    theme: MvuUiThemeId = "default",
  ): number => {
    const container = getChatContainer();
    if (!container) return 0;

    const activeIndices = new Set<number>();
    let mountedCount = 0;
    const resolvedTheme = resolveUiThemeId(theme);

    for (const msg of messages) {
      const segments = extractNativeFloorCardSegments(msg.content, tagRegistry);
      if (segments.length === 0) {
        unmountIndex(msg.messageIndex);
        continue;
      }

      const mesEl = container.querySelector(`.mes[mesid="${msg.messageIndex}"]`);
      if (!mesEl) {
        continue;
      }

      activeIndices.add(msg.messageIndex);
      const fp = `${resolvedTheme}:${computeContentFingerprint(msg.content)}`;
      const existing = slots.get(msg.messageIndex);
      if (existing && existing.fingerprint === fp && existing.hostEl.isConnected) {
        mountedCount++;
        continue;
      }

      if (existing) {
        unmountIndex(msg.messageIndex);
      }

      const hostEl = document.createElement("div");
      hostEl.setAttribute("data-mvu-floor-card-host", String(msg.messageIndex));
      const shadow = hostEl.attachShadow({ mode: "open" });
      const styleEl = document.createElement("style");
      styleEl.textContent = FLOOR_CARD_CSS;
      shadow.appendChild(styleEl);
      const mountPoint = document.createElement("div");
      shadow.appendChild(mountPoint);

      const mesTextEl = mesEl.querySelector(".mes_text");
      if (mesTextEl && mesTextEl.parentNode) {
        mesTextEl.parentNode.insertBefore(hostEl, mesTextEl.nextSibling);
      } else {
        mesEl.appendChild(hostEl);
      }

      const root = createRoot(mountPoint);
      root.render(
        createElement(FloorCardsView, {
          segments,
          theme: resolvedTheme,
          ...(tagRegistry ? { tagRegistry } : {}),
        }),
      );
      slots.set(msg.messageIndex, { hostEl, root, fingerprint: fp });
      mountedCount++;
    }

    for (const idx of [...slots.keys()]) {
      if (!activeIndices.has(idx)) {
        unmountIndex(idx);
      }
    }
    return mountedCount;
  };

  const dispose = (): void => {
    for (const idx of [...slots.keys()]) {
      unmountIndex(idx);
    }
  };

  return { syncFloors, dispose };
}
