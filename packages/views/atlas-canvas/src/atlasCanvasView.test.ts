import type { CustomViewBridge } from "@mvu/protocol";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createAtlasCanvasViewRenderer, releaseCanvasMemory } from "./atlasCanvasView.js";
import { ATLAS_GRID_STEP_X, ATLAS_GRID_STEP_Y, projectAtlasPoint } from "./viewData.js";

interface MockDrawLog {
  fillRect: Array<[number, number, number, number]>;
  moveTo: Array<[number, number]>;
  lineTo: Array<[number, number]>;
  arc: Array<[number, number, number]>;
  fillText: Array<[string, number, number]>;
  strokeCount: number;
  fillCount: number;
  setTransformCount: number;
}

interface MockCanvasContext {
  fillStyle: string;
  strokeStyle: string;
  lineWidth: number;
  globalAlpha: number;
  font: string;
  textAlign: string;
  setTransform: (...args: number[]) => void;
  fillRect: (x: number, y: number, w: number, h: number) => void;
  save: () => void;
  restore: () => void;
  beginPath: () => void;
  moveTo: (x: number, y: number) => void;
  lineTo: (x: number, y: number) => void;
  arc: (x: number, y: number, r: number, start: number, end: number) => void;
  stroke: () => void;
  fill: () => void;
  fillText: (text: string, x: number, y: number) => void;
}

type EventHandler = (event: Record<string, unknown>) => void;

interface MockWindowEnv {
  devicePixelRatio: number;
  getComputedStyle?: (el: unknown) => { getPropertyValue: (key: string) => string };
  requestAnimationFrame?: (cb: () => void) => number;
  cancelAnimationFrame?: (id: number) => void;
  setTimeout: (cb: () => void, ms: number) => number;
  clearTimeout: (id: number) => void;
  ResizeObserver?: new (
    cb: () => void,
  ) => {
    observe: (target: unknown) => void;
    disconnect: () => void;
  };
}

interface MockDocumentEnv {
  defaultView: MockWindowEnv | null;
  createElement: (tag: string) => MockElement;
}

class MockElement {
  readonly tagName: string;
  readonly ownerDocument: MockDocumentEnv;
  readonly style: { cssText: string; display: string; color: string } = {
    cssText: "",
    display: "",
    color: "",
  };
  readonly children: MockElement[] = [];
  readonly attributes = new Map<string, string>();
  readonly listeners = new Map<string, EventHandler[]>();
  private _textContent = "";
  get textContent(): string {
    if (this.children.length === 0) return this._textContent;
    return this._textContent + this.children.map((c) => c.textContent).join("");
  }
  set textContent(v: string) {
    this._textContent = v;
    this.children.length = 0;
  }
  type = "";
  disabled = false;
  isConnected = true;
  width = 0;
  height = 0;
  readonly drawLog: MockDrawLog = {
    fillRect: [],
    moveTo: [],
    lineTo: [],
    arc: [],
    fillText: [],
    strokeCount: 0,
    fillCount: 0,
    setTransformCount: 0,
  };
  private readonly ctx2d: MockCanvasContext;
  rect = { left: 0, top: 0, width: 320, height: 240, right: 320, bottom: 240 };

  constructor(tagName: string, ownerDocument: MockDocumentEnv) {
    this.tagName = tagName.toLowerCase();
    this.ownerDocument = ownerDocument;
    this.ctx2d = {
      fillStyle: "",
      strokeStyle: "",
      lineWidth: 1,
      globalAlpha: 1,
      font: "",
      textAlign: "left",
      setTransform: () => {
        this.drawLog.setTransformCount += 1;
      },
      fillRect: (x, y, w, h) => {
        this.drawLog.fillRect.push([x, y, w, h]);
      },
      save: () => {},
      restore: () => {},
      beginPath: () => {},
      moveTo: (x, y) => {
        this.drawLog.moveTo.push([x, y]);
      },
      lineTo: (x, y) => {
        this.drawLog.lineTo.push([x, y]);
      },
      arc: (x, y, r) => {
        this.drawLog.arc.push([x, y, r]);
      },
      stroke: () => {
        this.drawLog.strokeCount += 1;
      },
      fill: () => {
        this.drawLog.fillCount += 1;
      },
      fillText: (text, x, y) => {
        this.drawLog.fillText.push([text, x, y]);
      },
    };
  }

  setAttribute(name: string, value: string): void {
    this.attributes.set(name, value);
  }

  getAttribute(name: string): string | null {
    return this.attributes.get(name) ?? null;
  }

  append(...nodes: MockElement[]): void {
    for (const node of nodes) {
      this.children.push(node);
    }
  }

  appendChild(node: MockElement): MockElement {
    this.children.push(node);
    return node;
  }

  replaceChildren(...nodes: MockElement[]): void {
    this.children.length = 0;
    this.append(...nodes);
  }

  addEventListener(type: string, handler: EventHandler): void {
    const list = this.listeners.get(type) ?? [];
    list.push(handler);
    this.listeners.set(type, list);
  }

  dispatch(type: string, event: Record<string, unknown> = {}): void {
    const handlers = this.listeners.get(type) ?? [];
    for (const h of handlers) {
      h({ type, ...event });
    }
  }

  click(): void {
    if (this.disabled) return;
    this.dispatch("click");
  }

  getBoundingClientRect(): typeof this.rect {
    return this.rect;
  }

  getContext(type: string): MockCanvasContext | null {
    return type === "2d" ? this.ctx2d : null;
  }

  setPointerCapture(_pointerId: number): void {}

  releasePointerCapture(_pointerId: number): void {}

  querySelectorAll(selector: string): MockElement[] {
    const out: MockElement[] = [];
    const visit = (el: MockElement): void => {
      for (const child of el.children) {
        if (matchesSelector(child, selector)) {
          out.push(child);
        }
        visit(child);
      }
    };
    visit(this);
    return out;
  }

  querySelector(selector: string): MockElement | null {
    return this.querySelectorAll(selector)[0] ?? null;
  }
}

function matchesSelector(el: MockElement, selector: string): boolean {
  const attrEq = selector.match(/^\[([^=\]]+)="([^"]*)"\]$/);
  if (attrEq?.[1] !== undefined && attrEq[2] !== undefined) {
    return el.getAttribute(attrEq[1]) === attrEq[2];
  }
  const attrExists = selector.match(/^\[([^\]]+)\]$/);
  if (attrExists?.[1]) {
    return el.attributes.has(attrExists[1]);
  }
  return el.tagName === selector.toLowerCase();
}

interface MockDomHarness {
  container: MockElement;
  flushRaf: () => void;
  flushTimers: () => void;
  triggerResize: () => void;
  pendingRafCount: () => number;
  pendingTimerCount: () => number;
  resizeDisconnected: () => boolean;
}

function createMockDomHarness(opts?: {
  withRaf?: boolean;
  withComputedStyle?: boolean;
}): MockDomHarness {
  const withRaf = opts?.withRaf !== false;
  const withComputedStyle = opts?.withComputedStyle !== false;
  let nextRafId = 1;
  let nextTimerId = 1;
  const rafQueue = new Map<number, () => void>();
  const timerQueue = new Map<number, () => void>();
  let resizeCb: (() => void) | null = null;
  let disconnected = false;

  class MockResizeObserver {
    constructor(cb: () => void) {
      resizeCb = cb;
      disconnected = false;
    }
    observe(): void {}
    disconnect(): void {
      disconnected = true;
    }
  }

  const win: MockWindowEnv = {
    devicePixelRatio: 2,
    ...(withComputedStyle
      ? {
          getComputedStyle: () => ({
            getPropertyValue: (key: string) => (key === "--mvu-bg" ? " #041008 " : ""),
          }),
        }
      : {}),
    ...(withRaf
      ? {
          requestAnimationFrame: (cb: () => void): number => {
            const id = nextRafId++;
            rafQueue.set(id, cb);
            return id;
          },
          cancelAnimationFrame: (id: number): void => {
            rafQueue.delete(id);
          },
        }
      : {}),
    setTimeout: (cb: () => void): number => {
      const id = nextTimerId++;
      timerQueue.set(id, cb);
      return id;
    },
    clearTimeout: (id: number): void => {
      timerQueue.delete(id);
    },
    ResizeObserver: MockResizeObserver,
  };

  const doc: MockDocumentEnv = {
    defaultView: win,
    createElement: (tag: string) => new MockElement(tag, doc),
  };

  const container = new MockElement("div", doc);

  return {
    container,
    flushRaf: () => {
      const pending = [...rafQueue.entries()];
      rafQueue.clear();
      for (const [, cb] of pending) cb();
    },
    flushTimers: () => {
      const pending = [...timerQueue.entries()];
      timerQueue.clear();
      for (const [, cb] of pending) cb();
    },
    triggerResize: () => {
      resizeCb?.();
    },
    pendingRafCount: () => rafQueue.size,
    pendingTimerCount: () => timerQueue.size,
    resizeDisconnected: () => disconnected,
  };
}

function makeSamplePluginState(): Record<string, unknown> {
  return {
    currentLocation: "灰烬港·酒馆",
    nodes: {
      灰烬港·酒馆: {
        name: "灰烬港·酒馆",
        x: 0,
        y: 0,
        biome: "port",
        danger: "normal",
        summary: "海风咸涩的起点",
        firstTime: "Day 1",
        lastTime: "Day 1",
        locked: false,
      },
      白银城·高塔: {
        name: "白银城·高塔",
        x: 1,
        y: 0,
        biome: "castle",
        danger: "danger",
        summary: "曾爆发激战",
        firstTime: "Day 2",
        lastTime: "Day 2",
        locked: false,
      },
      远方遗迹: {
        name: "远方遗迹",
        x: 20,
        y: 20,
        biome: "ruin",
        danger: "normal",
        summary: "",
        firstTime: "Day 3",
        lastTime: "Day 3",
        locked: true,
      },
    },
    edges: [
      { from: "灰烬港·酒馆", to: "白银城·高塔" },
      { from: "灰烬港·酒馆", to: "不存在的节点" },
    ],
    roster: {
      林雪薇: {
        name: "林雪薇",
        keywords: ["林雪薇", "药师"],
        dossier: "冷静的苍蓝药师",
        chronicle: [{ time: "Day 1", text: "赠予解毒剂" }],
        locked: false,
      },
      黑羽骑士: {
        name: "黑羽骑士",
        keywords: ["黑羽"],
        dossier: "",
        chronicle: [],
        locked: true,
      },
    },
    pendingLore: {
      神秘船长: [{ time: "Day 1", text: "留下密信" }],
    },
  };
}

interface TestBridgeHarness {
  bridge: CustomViewBridge;
  actions: Array<{ type: string; payload: unknown }>;
  setState: (next: Record<string, unknown>) => void;
  notify: () => void;
  unsubscribed: () => boolean;
}

function createTestBridge(initialState: Record<string, unknown>): TestBridgeHarness {
  let state = initialState;
  const actions: Array<{ type: string; payload: unknown }> = [];
  const listeners = new Set<() => void>();
  let didUnsub = false;

  const bridge: CustomViewBridge = {
    pluginId: "atlas",
    slot: "drawer_tab",
    getSnapshot: () => ({}),
    getPluginState: () => state,
    dispatchAction: (type, payload) => {
      actions.push({ type, payload });
      return { ok: true };
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        didUnsub = true;
        listeners.delete(listener);
      };
    },
  };

  return {
    bridge,
    actions,
    setState: (next) => {
      state = next;
    },
    notify: () => {
      for (const l of listeners) l();
    },
    unsubscribed: () => didUnsub,
  };
}

function findButtonByText(root: MockElement, needle: string): MockElement {
  const btn = root.querySelectorAll("button").find((b) => b.textContent.includes(needle));
  if (!btn) {
    throw new Error(`Button containing "${needle}" not found`);
  }
  return btn;
}

describe("atlasCanvasView DOM & Canvas interactions", () => {
  const originalHtmlElement = (globalThis as Record<string, unknown>).HTMLElement;

  beforeEach(() => {
    (globalThis as Record<string, unknown>).HTMLElement = MockElement;
  });

  afterEach(() => {
    if (originalHtmlElement === undefined) {
      delete (globalThis as Record<string, unknown>).HTMLElement;
    } else {
      (globalThis as Record<string, unknown>).HTMLElement = originalHtmlElement;
    }
  });

  it("mounts, renders nodes and edges onto Canvas 2D, and supports sync fallback", () => {
    const dom = createMockDomHarness({ withRaf: true, withComputedStyle: true });
    const { bridge } = createTestBridge(makeSamplePluginState());
    const renderer = createAtlasCanvasViewRenderer();

    const cleanup = renderer.mount(dom.container, bridge);
    expect(dom.pendingRafCount()).toBe(1);
    dom.flushRaf();

    const canvas = dom.container.querySelector("[data-atlas-canvas]");
    expect(canvas).not.toBeNull();
    expect(canvas?.width).toBe(640); // 320 * dpr(2)
    expect(canvas?.height).toBe(480); // 240 * dpr(2)
    expect(canvas?.drawLog.fillRect).toEqual([[0, 0, 320, 240]]);
    // Edge drawn between 灰烬港·酒馆 and 白银城·高塔
    expect(canvas?.drawLog.moveTo.length).toBe(1);
    expect(canvas?.drawLog.lineTo.length).toBe(1);
    // Visible nodes drawn (灰烬港·酒馆 + 白银城·高塔; 远方遗迹 is culled offscreen)
    expect(canvas?.drawLog.arc.length).toBeGreaterThanOrEqual(3); // selected ring + 2 nodes
    expect(canvas?.drawLog.fillText.some(([txt]) => txt.includes("灰烬港"))).toBe(true);
    expect(canvas?.drawLog.fillText.some(([txt]) => txt.includes("白银城"))).toBe(true);

    // Tab counts reflect parsed snapshot
    const mapTab = dom.container.querySelector('[data-atlas-tab="map"]');
    const rosterTab = dom.container.querySelector('[data-atlas-tab="roster"]');
    expect(mapTab?.textContent).toContain("3");
    expect(rosterTab?.textContent).toContain("2");

    if (typeof cleanup === "function") cleanup();

    // Also verify fallback path without requestAnimationFrame or getComputedStyle
    const syncDom = createMockDomHarness({ withRaf: false, withComputedStyle: false });
    const cleanupSync = renderer.mount(syncDom.container, bridge);
    const syncCanvas = syncDom.container.querySelector("[data-atlas-canvas]");
    expect(syncCanvas?.drawLog.fillRect.length).toBe(1);
    if (typeof cleanupSync === "function") cleanupSync();
  });

  it("handles zoom buttons, wheel zoom, center-on-current, pointer pan, pinch, and click hit-test", () => {
    const dom = createMockDomHarness();
    const { bridge } = createTestBridge(makeSamplePluginState());
    const renderer = createAtlasCanvasViewRenderer();
    const cleanup = renderer.mount(dom.container, bridge);
    dom.flushRaf();

    const zoomBadge = dom.container.querySelector("[data-atlas-zoom]");
    const canvas = dom.container.querySelector("[data-atlas-canvas]");
    const detail = dom.container.querySelector("[data-atlas-detail]");
    expect(zoomBadge?.textContent).toBe("100%");
    expect(canvas).not.toBeNull();
    if (!canvas) throw new Error("Expected canvas element");

    // Zoom in / out buttons
    findButtonByText(dom.container, "放大").click();
    expect(zoomBadge?.textContent).toBe("120%");
    dom.flushRaf();

    findButtonByText(dom.container, "缩小").click();
    expect(zoomBadge?.textContent).toBe("100%");
    dom.flushRaf();

    // Wheel zoom in & out
    const preventDefault = vi.fn();
    canvas.dispatch("wheel", { deltaY: -100, preventDefault });
    expect(preventDefault).toHaveBeenCalledTimes(1);
    expect(zoomBadge?.textContent).toBe("110%");
    dom.flushRaf();

    canvas.dispatch("wheel", { deltaY: 100, preventDefault });
    expect(zoomBadge?.textContent).toBe("99%");
    dom.flushRaf();

    // Reset to 100% via center button
    findButtonByText(dom.container, "回到当前").click();
    expect(zoomBadge?.textContent).toBe("100%");
    dom.flushRaf();

    // Click hit-test on second node: 白银城·高塔 at (x=1, y=0)
    const [tx, ty] = projectAtlasPoint(1, 0, { camX: 0, camY: 0, zoom: 1 }, 320, 240);
    canvas.dispatch("pointerdown", { pointerId: 1, clientX: tx, clientY: ty });
    canvas.dispatch("pointerup", { pointerId: 1, clientX: tx, clientY: ty });
    dom.flushRaf();
    expect(detail?.textContent).toContain("白银城·高塔");
    expect(detail?.textContent).toContain("曾发生交锋");

    // Single-pointer drag pan (> 6px threshold)
    canvas.dispatch("pointerdown", { pointerId: 2, clientX: 100, clientY: 100 });
    canvas.dispatch("pointermove", { pointerId: 2, clientX: 102, clientY: 101 }); // below threshold
    canvas.dispatch("pointermove", { pointerId: 2, clientX: 150, clientY: 130 }); // pans camera
    canvas.dispatch("pointerup", { pointerId: 2, clientX: 150, clientY: 130 });
    dom.flushRaf();

    // Two-pointer pinch zoom
    canvas.dispatch("pointerdown", { pointerId: 10, clientX: 100, clientY: 100 });
    canvas.dispatch("pointerdown", { pointerId: 11, clientX: 150, clientY: 100 });
    canvas.dispatch("pointermove", { pointerId: 11, clientX: 200, clientY: 100 });
    expect(Number.parseInt(zoomBadge?.textContent ?? "0", 10)).toBeGreaterThan(100);
    canvas.dispatch("pointerup", { pointerId: 11, clientX: 200, clientY: 100 });
    canvas.dispatch("pointercancel", { pointerId: 10, clientX: 100, clientY: 100 });
    dom.flushRaf();

    // Verify grid step constants match projection sanity
    expect(ATLAS_GRID_STEP_X).toBeGreaterThan(0);
    expect(ATLAS_GRID_STEP_Y).toBeGreaterThan(0);

    if (typeof cleanup === "function") cleanup();
  });

  it("dispatches location lock and two-step armed delete with timeout reset", () => {
    const dom = createMockDomHarness();
    const { bridge, actions } = createTestBridge(makeSamplePluginState());
    const renderer = createAtlasCanvasViewRenderer();
    const cleanup = renderer.mount(dom.container, bridge);
    dom.flushRaf();

    // Lock location
    findButtonByText(dom.container, "锁定地标").click();
    expect(actions).toContainEqual({
      type: "toggle_location_lock",
      payload: { location: "灰烬港·酒馆" },
    });

    // First click arms delete, timeout resets it
    const delBtn = findButtonByText(dom.container, "移除此地标");
    delBtn.click();
    expect(delBtn.textContent).toContain("再点确认移除");
    expect(dom.pendingTimerCount()).toBe(1);

    dom.flushTimers();
    expect(delBtn.textContent).toContain("移除此地标");

    // Two consecutive clicks dispatch remove_location
    delBtn.click();
    delBtn.click();
    expect(actions).toContainEqual({
      type: "remove_location",
      payload: { location: "灰烬港·酒馆" },
    });

    if (typeof cleanup === "function") cleanup();
  });

  it("switches to roster tab, renders characters & pending lore, and handles character actions", () => {
    const dom = createMockDomHarness();
    const harness = createTestBridge(makeSamplePluginState());
    const renderer = createAtlasCanvasViewRenderer();
    const cleanup = renderer.mount(dom.container, harness.bridge);
    dom.flushRaf();

    const rosterTab = dom.container.querySelector('[data-atlas-tab="roster"]');
    const mapTab = dom.container.querySelector('[data-atlas-tab="map"]');
    rosterTab?.click();

    const charCards = dom.container.querySelectorAll("[data-atlas-char]");
    expect(charCards).toHaveLength(2);
    const pendingCard = dom.container.querySelector("[data-atlas-pending-lore]");
    expect(pendingCard?.textContent).toContain("神秘船长");

    // Character lock button
    findButtonByText(dom.container, "永久保留").click();
    expect(harness.actions).toContainEqual({
      type: "toggle_character_lock",
      payload: { name: "林雪薇" },
    });

    // Character two-step delete: arm -> timeout reset -> arm + confirm
    const delBtn = findButtonByText(dom.container, "移除");
    delBtn.click();
    expect(delBtn.textContent).toContain("确认移除");
    dom.flushTimers();
    const delBtnAfterReset = findButtonByText(dom.container, "移除");
    delBtnAfterReset.click();
    delBtnAfterReset.click();
    expect(harness.actions).toContainEqual({
      type: "remove_character",
      payload: { name: "林雪薇" },
    });

    // Empty roster & empty map state update via bridge.subscribe
    harness.setState({ currentLocation: "", nodes: {}, edges: [], roster: {}, pendingLore: {} });
    harness.notify();
    expect(dom.container.querySelectorAll("[data-atlas-char]")).toHaveLength(0);

    // Switch back to map tab with empty nodes
    mapTab?.click();
    const detail = dom.container.querySelector("[data-atlas-detail]");
    expect(detail?.textContent).toContain("点选地图节点查看地标详情");

    if (typeof cleanup === "function") cleanup();
  });

  it("handles ResizeObserver redraws, remount cleanup, and unmount resource disposal", () => {
    const dom = createMockDomHarness();
    const harness = createTestBridge(makeSamplePluginState());
    const renderer = createAtlasCanvasViewRenderer();

    renderer.mount(dom.container, harness.bridge);
    dom.flushRaf();

    // ResizeObserver triggers a scheduled redraw
    dom.triggerResize();
    expect(dom.pendingRafCount()).toBe(1);

    // Arm a timer before unmount so we verify clearTimeout runs
    findButtonByText(dom.container, "移除此地标").click();
    expect(dom.pendingTimerCount()).toBe(1);

    // Remounting automatically cleans up the previous mount
    renderer.mount(dom.container, harness.bridge);
    expect(harness.unsubscribed()).toBe(true);
    dom.flushRaf();

    const canvasBeforeUnmount = dom.container.querySelector("[data-atlas-canvas]");
    expect(canvasBeforeUnmount?.width).toBe(640);

    // Unmount releases canvas memory, disconnects ResizeObserver, clears container
    renderer.unmount?.();
    expect(dom.resizeDisconnected()).toBe(true);
    expect(canvasBeforeUnmount?.width).toBe(0);
    expect(canvasBeforeUnmount?.height).toBe(0);
    expect(dom.container.children).toHaveLength(0);

    // Idempotent second unmount & releaseCanvasMemory helper check
    renderer.unmount?.();
    expect(releaseCanvasMemory(dom.container)).toBe(0);
  });
});
