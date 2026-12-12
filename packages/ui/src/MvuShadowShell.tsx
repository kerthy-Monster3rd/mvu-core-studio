import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { createRoot } from "react-dom/client";
import type { Root } from "react-dom/client";
import shellCss from "./shell.css?inline";
import { detectCoarsePointer, shouldSubmitOnEnter } from "./inputPolicy.js";

export interface ShellMessage {
  readonly id: string;
  readonly role: "user" | "assistant" | "system";
  readonly text: string;
}

export interface MvuShadowShellProps {
  readonly hostLabel: string;
  readonly initialExpanded?: boolean;
  readonly initialMessages?: readonly ShellMessage[];
  readonly stageSummary?: string;
  readonly onSend?: (text: string) => void;
  readonly onExpandChange?: (expanded: boolean) => void;
}

export interface MountedShadowShell {
  readonly hostElement: HTMLDivElement;
  readonly shadowRoot: ShadowRoot;
  setExpanded(expanded: boolean): void;
  dispose(): void;
}

interface InternalShellViewProps extends MvuShadowShellProps {
  readonly externalExpanded?: boolean;
  readonly registerController: (ctrl: { setExpanded: (open: boolean) => void }) => void;
}

function MvuShellView(props: InternalShellViewProps) {
  const [expanded, setExpanded] = useState<boolean>(props.initialExpanded ?? false);
  const [draft, setDraft] = useState<string>("");
  const [messages, setMessages] = useState<readonly ShellMessage[]>(
    props.initialMessages ?? [
      {
        id: "m0-boot",
        role: "system",
        text: "MVU Core Studio M0 Shadow DOM Shell ready."
      }
    ]
  );
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    props.registerController({
      setExpanded: (next: boolean) => {
        setExpanded(next);
        props.onExpandChange?.(next);
      }
    });
  }, [props.registerController, props.onExpandChange]);

  // visualViewport takeover with rAF throttle (never subtract from 100dvh)
  useEffect(() => {
    if (!expanded) return;
    const vv = window.visualViewport;
    if (!vv) return;

    let rafId = 0;
    const applyViewport = () => {
      rafId = 0;
      const el = overlayRef.current;
      if (!el) return;
      el.style.height = `${Math.round(vv.height)}px`;
      el.style.top = `${Math.round(vv.offsetTop)}px`;
    };
    const schedule = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(applyViewport);
    };

    applyViewport();
    vv.addEventListener("resize", schedule);
    vv.addEventListener("scroll", schedule);

    return () => {
      vv.removeEventListener("resize", schedule);
      vv.removeEventListener("scroll", schedule);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [expanded]);

  const toggleExpanded = (next: boolean) => {
    setExpanded(next);
    props.onExpandChange?.(next);
  };

  const submitDraft = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setMessages(prev => [
      ...prev,
      { id: `msg-${Date.now()}-${prev.length}`, role: "user", text: trimmed }
    ]);
    setDraft("");
    props.onSend?.(trimmed);
  };

  const handleTextareaKeyDown = (event: ReactKeyboardEvent<HTMLTextAreaElement>) => {
    const shouldSubmit = shouldSubmitOnEnter({
      key: event.key,
      shiftKey: event.shiftKey,
      isComposing: event.nativeEvent.isComposing,
      keyCode: event.keyCode,
      isCoarsePointer: detectCoarsePointer(),
      externalKeyboardEnterSend: false
    });
    if (shouldSubmit) {
      event.preventDefault();
      submitDraft();
    }
  };

  if (!expanded) {
    return (
      <button
        type="button"
        className="mvu-fab"
        data-mvu-fab="true"
        aria-label="Open MVU Core Studio"
        onClick={() => toggleExpanded(true)}
      >
        MVU
      </button>
    );
  }

  return (
    <div ref={overlayRef} className="mvu-overlay" data-mvu-overlay="true">
      <header className="mvu-header">
        <div className="mvu-title-group">
          <h1 className="mvu-title">MVU Core Studio</h1>
          <p className="mvu-subtitle">{props.hostLabel}</p>
        </div>
        <button
          type="button"
          className="mvu-btn"
          data-mvu-collapse="true"
          onClick={() => toggleExpanded(false)}
        >
          返回酒馆
        </button>
      </header>

      <section className="mvu-stage" data-mvu-stage="true">
        {props.stageSummary ?? "NeutralCardStage · M0 Probe Ready"}
      </section>

      <main className="mvu-feed" data-mvu-feed="true">
        {messages.map(msg => (
          <article key={msg.id} className="mvu-card">
            <div className="mvu-card-meta">{msg.role}</div>
            <div>{msg.text}</div>
          </article>
        ))}
      </main>

      <footer className="mvu-composer">
        <textarea
          className="mvu-textarea"
          data-mvu-input="true"
          rows={2}
          value={draft}
          placeholder="输入行动指令…"
          onChange={e => setDraft(e.target.value)}
          onKeyDown={handleTextareaKeyDown}
        />
        <button
          type="button"
          className="mvu-btn mvu-btn-primary"
          data-mvu-send="true"
          onClick={submitDraft}
        >
          发送
        </button>
      </footer>
    </div>
  );
}

export function mountMvuShadowShell(
  parent: HTMLElement,
  props: MvuShadowShellProps
): MountedShadowShell {
  const hostElement = document.createElement("div");
  hostElement.id = "mvu-core-studio-shadow-host";
  hostElement.setAttribute("data-mvu-shadow-host", "true");
  parent.appendChild(hostElement);

  const shadowRoot = hostElement.attachShadow({ mode: "open" });

  // Inject styles into ShadowRoot only (never document.head)
  const styleEl = document.createElement("style");
  styleEl.textContent = shellCss;
  shadowRoot.appendChild(styleEl);

  const mountPoint = document.createElement("div");
  mountPoint.setAttribute("data-mvu-root", "true");
  shadowRoot.appendChild(mountPoint);

  // Bubble-phase keyboard isolation: ONLY stopPropagation(), never indiscriminate preventDefault()
  const stopKeyBubble = (event: Event) => {
    event.stopPropagation();
  };
  hostElement.addEventListener("keydown", stopKeyBubble, false);
  hostElement.addEventListener("keyup", stopKeyBubble, false);
  hostElement.addEventListener("keypress", stopKeyBubble, false);

  let controller: { setExpanded: (open: boolean) => void } = {
    setExpanded: () => {}
  };

  const root: Root = createRoot(mountPoint);
  root.render(
    <MvuShellView
      {...props}
      registerController={nextCtrl => {
        controller = nextCtrl;
      }}
    />
  );

  let disposed = false;

  return {
    hostElement,
    shadowRoot,
    setExpanded(expanded: boolean) {
      if (!disposed) {
        controller.setExpanded(expanded);
      }
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      hostElement.removeEventListener("keydown", stopKeyBubble, false);
      hostElement.removeEventListener("keyup", stopKeyBubble, false);
      hostElement.removeEventListener("keypress", stopKeyBubble, false);
      root.unmount();
      hostElement.remove();
    }
  };
}
