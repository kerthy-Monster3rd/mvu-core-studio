import { afterEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import type { ReactNode } from "react";
import type {
  CustomViewRenderer,
  DeclarativePanelSpec,
  FloorStatus,
  RealmStateSlot,
  StagedDraftState,
} from "@mvu/protocol";
import { createCustomViewBridge } from "./CustomViewHost.js";
import {
  DEFAULT_VISIBLE_MESSAGE_WINDOW,
  MvuShellView,
  formatSyncBadge,
  mountMvuShadowShell,
} from "./MvuShadowShell.js";
import type { MvuShadowShellProps } from "./MvuShadowShell.js";

const mockRender = vi.fn<(node: ReactNode) => void>();
const mockUnmount = vi.fn<() => void>();

vi.mock("react-dom/client", () => ({
  createRoot: vi.fn(() => ({
    render: mockRender,
    unmount: mockUnmount,
  })),
}));

interface MockNode {
  readonly tagName: string;
  id: string;
  textContent: string | null;
  readonly attributes: Map<string, string>;
  readonly children: MockNode[];
  readonly listeners: Map<string, Set<(event: Event) => void>>;
  removed: boolean;
  shadowRoot: MockShadowRoot | null;
  setAttribute(name: string, value: string): void;
  getAttribute(name: string): string | null;
  appendChild<T extends MockNode>(child: T): T;
  attachShadow(init: ShadowRootInit): MockShadowRoot;
  addEventListener(type: string, listener: (event: Event) => void, capture?: boolean): void;
  removeEventListener(type: string, listener: (event: Event) => void, capture?: boolean): void;
  remove(): void;
}

interface MockShadowRoot {
  readonly mode: ShadowRootMode;
  readonly children: MockNode[];
  appendChild<T extends MockNode>(child: T): T;
}

function createMockElement(tagName: string): MockNode {
  const attributes = new Map<string, string>();
  const children: MockNode[] = [];
  const listeners = new Map<string, Set<(event: Event) => void>>();
  const node: MockNode = {
    tagName: tagName.toUpperCase(),
    id: "",
    textContent: null,
    attributes,
    children,
    listeners,
    removed: false,
    shadowRoot: null,
    setAttribute(name: string, value: string) {
      attributes.set(name, value);
    },
    getAttribute(name: string) {
      return attributes.get(name) ?? null;
    },
    appendChild<T extends MockNode>(child: T): T {
      children.push(child);
      return child;
    },
    attachShadow(init: ShadowRootInit): MockShadowRoot {
      const srChildren: MockNode[] = [];
      const sr: MockShadowRoot = {
        mode: init.mode,
        children: srChildren,
        appendChild<T extends MockNode>(child: T): T {
          srChildren.push(child);
          return child;
        },
      };
      node.shadowRoot = sr;
      return sr;
    },
    addEventListener(type: string, listener: (event: Event) => void) {
      const set = listeners.get(type) ?? new Set<(event: Event) => void>();
      set.add(listener);
      listeners.set(type, set);
    },
    removeEventListener(type: string, listener: (event: Event) => void) {
      listeners.get(type)?.delete(listener);
    },
    remove() {
      node.removed = true;
    },
  };
  return node;
}

describe("@mvu/ui MvuShadowShell", () => {
  const originalDocument = globalThis.document;

  afterEach(() => {
    mockRender.mockReset();
    mockUnmount.mockReset();
    Object.defineProperty(globalThis, "document", {
      value: originalDocument,
      configurable: true,
      writable: true,
    });
  });

  it("formats sync badges for all floor statuses", () => {
    const expected: Readonly<
      Record<FloorStatus, { readonly label: string; readonly tone: string }>
    > = {
      committed: { label: "已同步", tone: "positive" },
      syncing_state: { label: "同步中…", tone: "neutral" },
      streaming: { label: "生成中…", tone: "neutral" },
      sync_failed: { label: "同步失败", tone: "critical" },
      stale: { label: "待重算", tone: "warning" },
      idle: { label: "就绪", tone: "neutral" },
    };

    for (const [status, exp] of Object.entries(expected)) {
      expect(formatSyncBadge(status as FloorStatus)).toEqual(exp);
    }
    expect(DEFAULT_VISIBLE_MESSAGE_WINDOW).toBe(24);
  });

  it("renders collapsed FAB with status-colored indicator dot and theme attribute", () => {
    const htmlIdle = renderToStaticMarkup(
      <MvuShellView
        hostLabel="Test Host"
        initialExpanded={false}
        syncStatus="idle"
        theme="hd2d"
        registerController={() => {}}
      />,
    );
    expect(htmlIdle).toContain('data-mvu-fab="true"');
    expect(htmlIdle).toContain('data-mvu-theme="hd2d"');
    expect(htmlIdle).toContain('class="mvu-fab-dot"');

    const htmlWarn = renderToStaticMarkup(
      <MvuShellView
        hostLabel="Test Host"
        initialExpanded={false}
        syncStatus="stale"
        registerController={() => {}}
      />,
    );
    expect(htmlWarn).toContain("mvu-fab-dot-warn");

    const htmlErr = renderToStaticMarkup(
      <MvuShellView
        hostLabel="Test Host"
        initialExpanded={false}
        syncStatus="sync_failed"
        registerController={() => {}}
      />,
    );
    expect(htmlErr).toContain("mvu-fab-dot-err");
  });

  it("renders expanded overlay with header, retry badge, stage, custom views, staged draft, and inline drawer", () => {
    const stageView: CustomViewRenderer = {
      id: "stage-test-view",
      pluginId: "test-plugin",
      slot: "stage",
      title: "Stage Widget",
      mount() {},
    };
    const drawerView: CustomViewRenderer = {
      id: "drawer-test-view",
      pluginId: "test-plugin",
      slot: "drawer_tab",
      title: "Drawer Widget",
      mount() {},
    };
    const panel: DeclarativePanelSpec = {
      pluginId: "test-plugin",
      panelId: "main-panel",
      title: "核心状态",
      sections: [
        {
          id: "sec-1",
          widgets: [{ kind: "key_value", label: "金币", value: "120" }],
        },
      ],
    };
    const realm: RealmStateSlot = {
      realmId: "realm-1",
      name: "雾港副本",
      kind: "realm",
      createdAtMs: 1000,
    };
    const stagedDraft: StagedDraftState = {
      baseTurnUid: "turn_1",
      baseSwipeUid: "swipe_1",
      actionSeq: 1,
      updatedAtMs: 2000,
      activeRealmId: "realm-1",
      logicalClock: { turn: 1, elapsedHours: 0, elapsedMinutes: 0 },
      draftNamespaces: { "test-plugin": { gold: 120 } },
      pendingFacts: [
        {
          factId: "f-1",
          seq: 1,
          pluginId: "test-plugin",
          actionType: "buy",
          summary: "购入火把 (-10G)",
          createdAtMs: 2000,
        },
      ],
    };

    const html = renderToStaticMarkup(
      <MvuShellView
        hostLabel="Mock Host · Studio"
        initialExpanded={true}
        theme="cyber"
        syncStatus="committed"
        messages={[
          {
            id: "m-1",
            role: "assistant",
            text: "failed turn",
            turnUid: "turn_2",
            status: "sync_failed",
          },
        ]}
        stageSummary="HP 40/60 | 金币 120"
        stageCues={[{ type: "combat", tone: "warning", actors: ["Hero"], deltas: {} }]}
        budgetWarning={true}
        walNotice="WAL 就绪 (memory)"
        declarativePanels={[panel]}
        customViews={[stageView, drawerView]}
        createCustomViewBridge={(r) =>
          createCustomViewBridge({
            pluginId: r.pluginId,
            slot: r.slot,
            getSnapshot: () => ({}),
          })
        }
        stagedDraft={stagedDraft}
        onDiscardStagedDraft={() => {}}
        onRetryFailed={() => {}}
        onResetCircuit={() => {}}
        onClearDiagnostics={() => {}}
        onDispatchAction={() => {}}
        modules={[
          {
            pluginId: "test-plugin",
            displayName: "测试模块",
            enabled: true,
            toggleable: true,
            scope: "global",
            criticality: "critical",
            extractionMode: "subapi",
          },
        ]}
        onToggleModule={() => {}}
        realms={[realm]}
        activeRealmId="realm-1"
        onSwitchRealm={() => {}}
        onCreateRealm={() => {}}
        pluginSummaries={{ "test-plugin": "HP 40/60" }}
        circuitStates={[]}
        diagnostics={[]}
        subApiProfiles={[{ id: "p1", label: "Fast Model" }]}
        subApiProfileId="p1"
        onSelectSubApiProfile={() => {}}
        paintApiProfileId=""
        onSelectPaintApiProfile={() => {}}
        includePluginGmPrompts={false}
        onToggleIncludePluginGmPrompts={() => {}}
        subApiPromptPacks={[]}
        subApiPromptOverrides={{}}
        onUpdatePromptOverride={() => {}}
        onResetPromptOverride={() => {}}
        subApiCustomPrompts={[]}
        onChangeSubApiCustomPrompts={() => {}}
        subApiExtraNote="note"
        onChangeSubApiExtraNote={() => {}}
        onRecompileCurrentFloor={() => {}}
        hd2dStageStatus="idle"
        studioPaintStatus="ready"
        visualNotice="工坊已就绪"
        onLoadHd2dStage={() => {}}
        onLoadStudioPaint={() => {}}
        stateSnapshot={{ "test-plugin": { gold: 120 } }}
        worldbookStatus="已同步"
        credentialNotice="自定义凭据托管说明"
        registerController={() => {}}
      />,
    );

    expect(html).toContain('data-mvu-overlay="true"');
    expect(html).toContain('data-mvu-theme="cyber"');
    expect(html).toContain("Mock Host · Studio");
    expect(html).toContain('data-mvu-sync-badge="committed"');
    expect(html).toContain('data-mvu-retry-badge="true"');
    expect(html).toContain('data-mvu-collapse="true"');
    expect(html).toContain('data-mvu-stage-custom-views="true"');
    expect(html).toContain('data-mvu-custom-view="stage-test-view"');
    expect(html).toContain('data-mvu-staged-draft="true"');
    expect(html).toContain("购入火把 (-10G)");
    expect(html).toContain('data-mvu-console-body="true"');
    expect(html).toContain('data-mvu-drawer="true"');
  });

  it("mounts Shadow DOM shell, isolates keyboard bubbling, updates props, and cleans up on dispose", () => {
    const parent = createMockElement("div");
    Object.defineProperty(globalThis, "document", {
      value: {
        createElement: (tag: string) => createMockElement(tag),
      },
      configurable: true,
      writable: true,
    });

    const initialProps: MvuShadowShellProps = {
      hostLabel: "Lifecycle Host",
      initialExpanded: false,
      syncStatus: "idle",
    };

    const parentEl: HTMLElement = Object.assign(Object.create(null), parent);
    const mounted = mountMvuShadowShell(parentEl, initialProps);

    expect(parent.children).toHaveLength(1);
    const hostNode = parent.children[0];
    expect(hostNode?.id).toBe("mvu-core-studio-shadow-host");
    expect(hostNode?.getAttribute("data-mvu-shadow-host")).toBe("true");
    expect(hostNode?.shadowRoot?.mode).toBe("open");
    // Style element + mount root element inside shadowRoot
    expect(hostNode?.shadowRoot?.children).toHaveLength(2);
    expect(hostNode?.shadowRoot?.children[0]?.tagName).toBe("STYLE");
    expect(hostNode?.shadowRoot?.children[1]?.getAttribute("data-mvu-root")).toBe("true");
    expect(mockRender).toHaveBeenCalledTimes(1);

    // Bubble-phase keyboard isolation calls stopPropagation() only, never preventDefault()
    for (const evType of ["keydown", "keyup", "keypress"]) {
      const set = hostNode?.listeners.get(evType);
      expect(set?.size).toBe(1);
      const fakeEvent = new Event(evType, { bubbles: true, cancelable: true });
      const stopSpy = vi.spyOn(fakeEvent, "stopPropagation");
      const preventSpy = vi.spyOn(fakeEvent, "preventDefault");
      for (const listener of set ?? []) {
        listener(fakeEvent);
      }
      expect(stopSpy).toHaveBeenCalledTimes(1);
      expect(preventSpy).not.toHaveBeenCalled();
    }

    // update() re-renders with merged props
    mounted.update({ syncStatus: "committed", stageSummary: "Updated" });
    expect(mockRender).toHaveBeenCalledTimes(2);

    // setExpanded() delegates cleanly before dispose
    mounted.setExpanded(true);

    // dispose() cleans up listeners, unmounts React root, removes host element, and guards re-entry
    mounted.dispose();
    expect(mockUnmount).toHaveBeenCalledTimes(1);
    expect(hostNode?.removed).toBe(true);
    expect(hostNode?.listeners.get("keydown")?.size).toBe(0);
    expect(hostNode?.listeners.get("keyup")?.size).toBe(0);
    expect(hostNode?.listeners.get("keypress")?.size).toBe(0);

    // Subsequent update/setExpanded/dispose calls after dispose are no-ops
    mounted.update({ syncStatus: "stale" });
    mounted.setExpanded(false);
    mounted.dispose();
    expect(mockRender).toHaveBeenCalledTimes(2);
    expect(mockUnmount).toHaveBeenCalledTimes(1);
  });
});
