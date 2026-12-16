import { describe, expect, it } from "vitest";
import { CUSTOM_VIEW_SOCKET_VERSION } from "@mvu/protocol";
import type { CustomViewBridge } from "@mvu/protocol";
import {
  STUDIO_PAINT_PLUGIN_ID,
  STUDIO_PAINT_VIEW_ID,
  WORKSHOP_CSS_TEXT,
  WORKSHOP_TABS,
  createFreeDrawStudio,
  createStudioDialog,
  createStudioPaintCustomView,
  createStudioPaintWorkshop,
  createWorkshopLayout,
  loadStudioPaintWorkshop,
} from "./index.js";

function makeStub<T extends object>(props: Partial<T>): T {
  const target: T = Object.create(null);
  return Object.assign(target, props);
}

function createMockDomEnv(): {
  doc: Document;
  hostEl: HTMLElement;
  canvases: HTMLCanvasElement[];
} {
  const canvases: HTMLCanvasElement[] = [];

  const makeMockElement = (tag: string, ownerDoc: Document): HTMLElement => {
    const childrenList: Node[] = [];
    const attrs = new Map<string, string>();
    const listeners = new Map<string, Set<() => void>>();
    const styleStub = makeStub<CSSStyleDeclaration>({});
    const childrenStub = makeStub<HTMLCollection>({});
    Object.defineProperty(childrenStub, "length", {
      get: (): number => childrenList.length,
    });
    const classSet = new Set<string>();
    const classListStub = makeStub<DOMTokenList>({
      add: (...tokens: string[]): void => {
        for (const t of tokens) classSet.add(t);
      },
      remove: (...tokens: string[]): void => {
        for (const t of tokens) classSet.delete(t);
      },
      toggle: (token: string, force?: boolean): boolean => {
        const next = force !== undefined ? force : !classSet.has(token);
        if (next) classSet.add(token);
        else classSet.delete(token);
        return next;
      },
      contains: (token: string): boolean => classSet.has(token),
    });

    const el = makeStub<HTMLElement>({
      tagName: tag.toUpperCase(),
      id: "",
      className: "",
      classList: classListStub,
      textContent: "",
      style: styleStub,
      ownerDocument: ownerDoc,
      children: childrenStub,
      setAttribute: (k: string, v: string): void => {
        attrs.set(k, v);
      },
      getAttribute: (k: string): string | null => attrs.get(k) ?? null,
      removeAttribute: (k: string): void => {
        attrs.delete(k);
      },
      appendChild: <T extends Node>(child: T): T => {
        childrenList.push(child);
        Object.assign(child, { parentNode: el, parentElement: el });
        return child;
      },
      removeChild: <T extends Node>(child: T): T => {
        const idx = childrenList.indexOf(child);
        if (idx >= 0) childrenList.splice(idx, 1);
        return child;
      },
      remove: (): void => {
        // Detach no-op in mock DOM
      },
      replaceChildren: (...nodes: (Node | string)[]): void => {
        childrenList.length = 0;
        for (const n of nodes) {
          if (typeof n !== "string") {
            childrenList.push(n);
            Object.assign(n, { parentNode: el, parentElement: el });
          }
        }
      },
      addEventListener: (ev: string, fn: EventListenerOrEventListenerObject): void => {
        if (typeof fn !== "function") return;
        let set = listeners.get(ev);
        if (!set) {
          set = new Set<() => void>();
          listeners.set(ev, set);
        }
        set.add(() => fn(makeStub<Event>({ type: ev, preventDefault: () => {} })));
      },
      removeEventListener: (ev: string): void => {
        listeners.delete(ev);
      },
      click: (): void => {
        const set = listeners.get("click");
        if (set) {
          for (const fn of set) fn();
        }
      },
      focus: (): void => {},
      getBoundingClientRect: (): DOMRect =>
        makeStub<DOMRect>({ left: 0, top: 0, width: 256, height: 256, right: 256, bottom: 256 }),
    });

    if (tag.toLowerCase() === "canvas") {
      const ctxObj = makeStub<CanvasRenderingContext2D>({
        fillStyle: "#000000",
        strokeStyle: "#000000",
        lineWidth: 1,
        globalAlpha: 1,
        imageSmoothingEnabled: false,
        save: (): void => {},
        restore: (): void => {},
        clearRect: (): void => {},
        fillRect: (): void => {},
        strokeRect: (): void => {},
        beginPath: (): void => {},
        moveTo: (): void => {},
        lineTo: (): void => {},
        stroke: (): void => {},
        drawImage: (): void => {},
        createImageData: (w: number | ImageData, h?: number): ImageData => {
          const iw = Math.max(1, Math.round(typeof w === "number" ? w : w.width));
          const ih = Math.max(1, Math.round(typeof w === "number" ? (h ?? w) : w.height));
          return makeStub<ImageData>({
            width: iw,
            height: ih,
            data: new Uint8ClampedArray(iw * ih * 4),
          });
        },
        putImageData: (): void => {},
      });
      Object.assign(el, {
        width: 128,
        height: 128,
        getContext: (): CanvasRenderingContext2D => ctxObj,
      });
      canvases.push(el as HTMLCanvasElement);
    }

    if (
      tag.toLowerCase() === "input" ||
      tag.toLowerCase() === "textarea" ||
      tag.toLowerCase() === "select"
    ) {
      Object.assign(el, { value: "", checked: false, disabled: false, options: [] });
    }

    return el;
  };

  const docObj = makeStub<Document>({
    defaultView: null,
  });
  const bodyEl = makeMockElement("body", docObj);
  Object.assign(docObj, {
    body: bodyEl,
    createElement: (tag: string): HTMLElement => makeMockElement(tag, docObj),
  });

  const hostEl = makeMockElement("div", docObj);
  return { doc: docObj, hostEl, canvases };
}

describe("@mvu/studio-paint", () => {
  it("builds Shadow-DOM-safe workshop layout with zero rem units and working dialog/toast", () => {
    expect(WORKSHOP_CSS_TEXT).not.toMatch(/\drem\b/i);
    expect(WORKSHOP_TABS.map((t) => t.id)).toEqual([
      "char",
      "part",
      "worldpack",
      "freedraw",
      "img2rig",
      "subapi",
      "stage",
    ]);

    const { doc, hostEl } = createMockDomEnv();
    const layout = createWorkshopLayout(doc, { title: "测试工坊", embedded: true });
    expect(layout.styleEl.textContent).toBe(WORKSHOP_CSS_TEXT);
    expect(layout.tabButtons.size).toBe(7);

    layout.setActiveTab("freedraw");
    layout.setStatus("就绪", "ok");

    const dialog = createStudioDialog(doc, hostEl);
    dialog.toast("保存成功", "ok");
    dialog.destroy();
    layout.destroy();
    expect(layout.previewCanvas.width).toBe(0);
    expect(layout.previewCanvas.height).toBe(0);
  });

  it("supports full freehand pixel studio tools: pen, mirror, line, rect, floodFill, undo/redo, resize", () => {
    const { doc, hostEl } = createMockDomEnv();
    const changes: number[] = [];
    const studio = createFreeDrawStudio({
      doc,
      width: 8,
      height: 8,
      onChange: (grid) => changes.push(grid.length),
    });

    studio.mount(hostEl);
    studio.setActiveKey("k");
    studio.setMirror(true, false);
    studio.applyPoint(1, 1);

    const g1 = studio.getGrid();
    expect(g1[1]?.[1]).toBe("k");
    expect(g1[1]?.[6]).toBe("k");

    studio.setMirror(false, false);
    studio.setActiveKey("a");
    studio.applyLine(0, 0, 3, 0);
    expect(studio.getGrid()[0]?.slice(0, 4)).toBe("aaaa");

    studio.setActiveKey("w");
    studio.applyRect(2, 2, 4, 4, false);
    expect(studio.getGrid()[2]?.slice(2, 5)).toBe("www");

    const filled = studio.floodFill(3, 3, "g");
    expect(filled).toBe(1);
    expect(studio.getGrid()[3]?.[3]).toBe("g");

    expect(studio.getSnapshot().canUndo).toBe(true);
    expect(studio.undo()).toBe(true);
    expect(studio.getGrid()[3]?.[3]).toBe(".");
    expect(studio.redo()).toBe(true);
    expect(studio.getGrid()[3]?.[3]).toBe("g");

    studio.resize(12, 10);
    expect(studio.getSnapshot().width).toBe(12);
    expect(studio.getSnapshot().height).toBe(10);
    expect(changes.length).toBeGreaterThan(0);

    studio.destroy();
  });

  it("runs unified workshop shell: 1D semantic roundtrip, sprite bank save, mock AI painter, and tab switching", async () => {
    const { doc, hostEl } = createMockDomEnv();
    const workshop = await loadStudioPaintWorkshop({ doc, initialTab: "char" });

    const unmount = workshop.mount(hostEl);
    const summary0 = workshop.getStateSummary();
    expect(summary0.activeTab).toBe("char");
    expect(summary0.layerCount).toBeGreaterThan(0);

    const code = workshop.exportSemantic1D();
    expect(code.length).toBeGreaterThan(20);
    const reimport = workshop.importSemantic1D(code);
    expect(reimport.ok).toBe(true);

    const saved = workshop.saveCurrentToSpriteBank("苍蓝剑士");
    expect(saved.name).toBe("苍蓝剑士");
    expect(workshop.getStateSummary().spriteTokenCount).toBe(1);

    const paintRes = workshop.runMockAiPaint("红发女骑士，手持圣光长剑");
    expect(paintRes.ok).toBe(true);
    expect(paintRes.rig).toBeDefined();

    workshop.setActiveTab("freedraw");
    expect(workshop.getStateSummary().activeTab).toBe("freedraw");

    unmount();
    workshop.dispose();
  });

  it("implements CustomViewRenderer V2 contract for lazy Shadow DOM mounting and clean teardown", () => {
    const { doc, hostEl } = createMockDomEnv();
    const view = createStudioPaintCustomView({ doc });

    expect(view.id).toBe(STUDIO_PAINT_VIEW_ID);
    expect(view.pluginId).toBe(STUDIO_PAINT_PLUGIN_ID);
    expect(view.slot).toBe("drawer_tab");
    expect(view.socketVersion).toBe(CUSTOM_VIEW_SOCKET_VERSION);

    const bridge: CustomViewBridge = {
      pluginId: STUDIO_PAINT_PLUGIN_ID,
      slot: "drawer_tab",
      getSnapshot: () => ({}),
      getPluginState: () => ({}),
      dispatchAction: () => ({ ok: true }),
      subscribe: () => () => {},
    };

    const cleanup = view.mount(hostEl, bridge);
    expect(hostEl.children.length).toBeGreaterThan(0);

    if (typeof cleanup === "function") cleanup();
    view.unmount?.();
  });
});
