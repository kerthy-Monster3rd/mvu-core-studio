import { describe, expect, it } from "vitest";
import type { Hd2dPalette } from "@mvu/pixel-core";
import { CUSTOM_VIEW_SOCKET_VERSION } from "@mvu/protocol";
import type { CustomViewBridge } from "@mvu/protocol";
import {
  STUDIO_PAINT_PLUGIN_ID,
  STUDIO_PAINT_VIEW_ID,
  WORKSHOP_CSS_TEXT,
  WORKSHOP_TABS,
  createDefaultWorkshopRig,
  createFreeDrawStudio,
  createStudioDialog,
  createStudioPaintCustomView,
  createWorkshopLayout,
  createWorkshopShell,
  loadStudioPaintWorkshop,
} from "./index.js";
import { createFallbackFreeDrawController } from "./workshopFallbackFreeDraw.js";

function makeStub<T extends object>(props: Partial<T>): T {
  const target: T = Object.create(null);
  return Object.assign(target, props);
}

interface MockDomEnv {
  doc: Document;
  hostEl: HTMLElement;
  canvases: HTMLCanvasElement[];
  dispatch: (el: HTMLElement, evType: string, extra?: Partial<MouseEvent>) => void;
  findAll: (root: HTMLElement, pred: (el: HTMLElement) => boolean) => HTMLElement[];
  findButtonByText: (root: HTMLElement, text: string) => HTMLElement | undefined;
}

function createMockDomEnv(): MockDomEnv {
  const canvases: HTMLCanvasElement[] = [];
  const childrenMap = new WeakMap<Node, Node[]>();
  const nodeToElement = new WeakMap<Node, HTMLElement>();
  const listenersMap = new WeakMap<Node, Map<string, Set<(ev: Event) => void>>>();

  const makeMockElement = (tag: string, ownerDoc: Document): HTMLElement => {
    const childrenList: Node[] = [];
    const attrs = new Map<string, string>();
    const listeners = new Map<string, Set<(ev: Event) => void>>();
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
        Object.assign(child, { parentNode: null, parentElement: null });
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
          set = new Set<(ev: Event) => void>();
          listeners.set(ev, set);
        }
        set.add(fn);
      },
      removeEventListener: (ev: string, fn?: EventListenerOrEventListenerObject): void => {
        const set = listeners.get(ev);
        if (!set) return;
        if (typeof fn === "function") set.delete(fn);
        else listeners.delete(ev);
      },
      click: (): void => {
        const set = listeners.get("click");
        if (set) {
          const evObj = makeStub<Event>({ type: "click", preventDefault: () => {} });
          for (const fn of Array.from(set)) fn(evObj);
        }
      },
      focus: (): void => {},
      getBoundingClientRect: (): DOMRect =>
        makeStub<DOMRect>({ left: 0, top: 0, width: 256, height: 256, right: 256, bottom: 256 }),
    });

    Object.defineProperty(el, "firstChild", {
      get: (): ChildNode | null => {
        const first = childrenList[0];
        return first ? (nodeToElement.get(first) ?? null) : null;
      },
    });

    childrenMap.set(el, childrenList);
    nodeToElement.set(el, el);
    listenersMap.set(el, listeners);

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

  const dispatch = (el: HTMLElement, evType: string, extra?: Partial<MouseEvent>): void => {
    const map = listenersMap.get(el);
    const set = map?.get(evType);
    if (!set) return;
    const evObj = makeStub<MouseEvent>({
      type: evType,
      preventDefault: () => {},
      ...extra,
    });
    for (const fn of Array.from(set)) fn(evObj);
  };

  const findAll = (root: HTMLElement, pred: (el: HTMLElement) => boolean): HTMLElement[] => {
    const out: HTMLElement[] = [];
    const walk = (node: HTMLElement): void => {
      if (pred(node)) out.push(node);
      const kids = childrenMap.get(node);
      if (!kids) return;
      for (const k of kids) {
        const kidEl = nodeToElement.get(k);
        if (kidEl) walk(kidEl);
      }
    };
    walk(root);
    return out;
  };

  const findButtonByText = (root: HTMLElement, text: string): HTMLElement | undefined =>
    findAll(root, (el) => el.tagName === "BUTTON" && el.textContent === text)[0];

  return { doc: docObj, hostEl, canvases, dispatch, findAll, findButtonByText };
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

  it("covers createFallbackFreeDrawController tools, mirroring, shapes, floodFill, history cap, resize, and DOM mount", () => {
    const env = createMockDomEnv();
    const changes: string[][] = [];
    const ctrl = createFallbackFreeDrawController({
      doc: env.doc,
      width: 8,
      height: 8,
      palette: { k: "#332233", a: "#ff5566", g: "#44aa88" },
      initialGrid: Array.from({ length: 8 }, () => "........"),
      onChange: (g) => changes.push([...g]),
    });

    // Empty history undo/redo return false
    expect(ctrl.undo()).toBe(false);
    expect(ctrl.redo()).toBe(false);

    // Mount & canvas click coordinate mapping
    ctrl.mount(env.hostEl);
    const canvas = env.findAll(env.hostEl, (el) => el.tagName === "CANVAS")[0];
    expect(canvas).toBeDefined();
    if (canvas) {
      // rect is 256x256, grid is 8x8 -> clientX=40, clientY=70 maps to (1, 2)
      env.dispatch(canvas, "click", { clientX: 40, clientY: 70 });
      expect(ctrl.getGrid()[2]?.[1]).toBe("k");
    }

    // 4-way mirroring (mirrorX + mirrorY)
    ctrl.setActiveKey("ab"); // takes first char 'a'
    ctrl.setActiveKey(""); // empty string ignored
    expect(ctrl.getSnapshot().activeKey).toBe("a");
    ctrl.setMirror(true, true);
    ctrl.applyPoint(1, 1);
    const mirrored = ctrl.getGrid();
    expect(mirrored[1]?.[1]).toBe("a");
    expect(mirrored[1]?.[6]).toBe("a");
    expect(mirrored[6]?.[1]).toBe("a");
    expect(mirrored[6]?.[6]).toBe("a");

    // Out-of-bounds applyPoint is a no-op
    const beforeOob = ctrl.getGrid();
    ctrl.applyPoint(-1, 0);
    ctrl.applyPoint(99, 99);
    expect(ctrl.getGrid()).toEqual(beforeOob);

    // Eyedropper picks non-empty cell and ignores '.'
    ctrl.setTool("eyedropper");
    ctrl.applyPoint(1, 1);
    expect(ctrl.getSnapshot().activeKey).toBe("a");
    ctrl.applyPoint(0, 0); // '.' should not overwrite activeKey
    expect(ctrl.getSnapshot().activeKey).toBe("a");

    // Eraser tool
    ctrl.setMirror(false, false);
    ctrl.setTool("eraser");
    ctrl.applyPoint(1, 1);
    expect(ctrl.getGrid()[1]?.[1]).toBe(".");

    // Bresenham line (both pen and eraser, diagonal + reverse)
    ctrl.setTool("pen");
    ctrl.setActiveKey("g");
    ctrl.applyLine(0, 0, 4, 3);
    expect(ctrl.getGrid()[0]?.[0]).toBe("g");
    expect(ctrl.getGrid()[3]?.[4]).toBe("g");
    ctrl.setTool("eraser");
    ctrl.applyLine(4, 3, 0, 0);
    expect(ctrl.getGrid()[0]?.[0]).toBe(".");
    expect(ctrl.getGrid()[3]?.[4]).toBe(".");

    // applyRect hollow & filled
    ctrl.setTool("pen");
    ctrl.setActiveKey("k");
    ctrl.clear();
    ctrl.applyRect(1, 1, 5, 5, false);
    expect(ctrl.getGrid()[1]?.slice(1, 6)).toBe("kkkkk");
    expect(ctrl.getGrid()[3]?.[3]).toBe(".");

    // floodFill: OOB -> 0, same-color -> 0, enclosed region -> 9 cells, tool='fill'
    expect(ctrl.floodFill(-1, 0, "a")).toBe(0);
    expect(ctrl.floodFill(1, 1, "k")).toBe(0);
    expect(ctrl.floodFill(3, 3, "a")).toBe(9);
    expect(ctrl.getGrid()[3]?.[3]).toBe("a");
    ctrl.setTool("fill");
    ctrl.setActiveKey("g");
    ctrl.applyPoint(3, 3);
    expect(ctrl.getGrid()[3]?.[3]).toBe("g");

    // Filled rect
    ctrl.setTool("pen");
    ctrl.setActiveKey("a");
    ctrl.applyRect(4, 4, 2, 2, true);
    expect(ctrl.getGrid()[3]?.[3]).toBe("a");

    // setShowGrid toggles render path
    ctrl.setShowGrid(false);
    expect(ctrl.getSnapshot().showGrid).toBe(false);
    ctrl.setShowGrid(true);

    // setGrid with palette replacement resets activeKey when missing
    ctrl.setGrid(["xxxx", "xxxx", "xxxx", "xxxx"], { x: "#123456" });
    expect(ctrl.getSnapshot().width).toBe(4);
    expect(ctrl.getSnapshot().height).toBe(4);
    expect(ctrl.getSnapshot().activeKey).toBe("x");

    // resize clamping: <4 -> 4, >64 -> 64
    ctrl.resize(2, 1);
    expect(ctrl.getSnapshot().width).toBe(4);
    expect(ctrl.getSnapshot().height).toBe(4);
    ctrl.resize(100, 80);
    expect(ctrl.getSnapshot().width).toBe(64);
    expect(ctrl.getSnapshot().height).toBe(64);

    // Undo / redo restore previous dimensions & grid
    expect(ctrl.undo()).toBe(true);
    expect(ctrl.getSnapshot().width).toBe(4);
    expect(ctrl.redo()).toBe(true);
    expect(ctrl.getSnapshot().width).toBe(64);

    // >40 undo history cap
    ctrl.resize(6, 6);
    for (let i = 0; i < 45; i++) {
      ctrl.applyPoint(i % 6, Math.floor(i / 6) % 6);
    }
    let undoCount = 0;
    while (ctrl.undo()) {
      undoCount++;
    }
    expect(undoCount).toBe(40);
    expect(ctrl.getSnapshot().canUndo).toBe(false);
    expect(changes.length).toBeGreaterThan(45);

    // Destroy clears DOM and stacks
    ctrl.destroy();
    expect(ctrl.getSnapshot().canUndo).toBe(false);
    expect(ctrl.getSnapshot().canRedo).toBe(false);
    expect(env.hostEl.children.length).toBe(0);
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

  it("covers workshopShell uncovered paths: freedraw sync/commit, import errors, mock AI modes, stagePreview, worldpack UI, and dispose guard", async () => {
    const env = createMockDomEnv();
    let closedCount = 0;
    let theaterCalls = 0;
    let rigPreviewCalls = 0;
    let rigPreviewReturn = true;

    const workshop = createWorkshopShell(
      {
        doc: env.doc,
        initialTab: "char",
        onClose: () => {
          closedCount++;
        },
        stagePreview: {
          previewTheaterText: (_canvas, text) => {
            theaterCalls++;
            return text.includes("FORCE_HANDLED");
          },
          previewRig: () => {
            rigPreviewCalls++;
            return rigPreviewReturn;
          },
        },
      },
      {
        createDialog: () => ({
          toast: () => {},
          alert: async () => {},
          confirm: async () => true,
          prompt: async () => "星界秘宝包",
          destroy: () => {},
        }),
      },
    );

    const unmount = workshop.mount(env.hostEl);

    // Header close button callback
    const closeBtn = env.findButtonByText(env.hostEl, "关闭");
    expect(closeBtn).toBeDefined();
    closeBtn?.click();
    expect(closedCount).toBe(1);

    // importSemantic1D: empty, invalid JSON, malformed
    expect(workshop.importSemantic1D("   ")).toEqual({ ok: false, error: "1D 语义文本为空" });
    const badRes = workshop.importSemantic1D("{malformed json");
    expect(badRes.ok).toBe(false);
    expect(badRes.error).toBeTruthy();

    // Sprite bank UI: save, load, delete buttons
    workshop.saveCurrentToSpriteBank("测试立绘A");
    expect(workshop.getStateSummary().spriteTokenCount).toBe(1);
    const loadSpriteBtn = env.findButtonByText(env.hostEl, "载入");
    expect(loadSpriteBtn).toBeDefined();
    loadSpriteBtn?.click();
    const deleteSpriteBtn = env.findButtonByText(env.hostEl, "删除");
    expect(deleteSpriteBtn).toBeDefined();
    deleteSpriteBtn?.click();
    expect(workshop.getStateSummary().spriteTokenCount).toBe(0);

    // Part tab UI: import rig layers as parts and remove a part
    workshop.setActiveTab("part");
    const splitBtn = env.findButtonByText(env.hostEl, "拆入当前角色图层");
    splitBtn?.click();
    const partPanel = env.findAll(
      env.hostEl,
      (el) => el.getAttribute("data-workshop-panel") === "part",
    )[0];
    if (partPanel) {
      const partDeleteBtn = env.findButtonByText(partPanel, "删除");
      partDeleteBtn?.click();
    }

    // FreeDraw tab: syncFreeDrawFromActiveLayer, draw, commitFreeDrawToActiveLayer, and setCurrentRig on freedraw tab
    workshop.setActiveTab("freedraw");
    const freeDraw = workshop.getFreeDraw();
    freeDraw.setActiveKey("k");
    freeDraw.applyPoint(0, 0);
    const commitBtn = env.findButtonByText(env.hostEl, "写回当前图层");
    expect(commitBtn).toBeDefined();
    commitBtn?.click();
    expect(workshop.getCurrentRig().layers[0]?.grid[0]?.[0]).toBe("k");

    const loadLayerBtn = env.findButtonByText(env.hostEl, "载入当前图层");
    loadLayerBtn?.click();

    const freshRig = createDefaultWorkshopRig("替换角色");
    workshop.setCurrentRig(freshRig, "替换角色");
    expect(workshop.getStateSummary().activeRigName).toBe("替换角色");

    // WorldPack tab UI: toggle adapter, create pack, toggle enabled, save weapon, delete pack
    workshop.setActiveTab("worldpack");
    const wpPanel = env.findAll(
      env.hostEl,
      (el) => el.getAttribute("data-workshop-panel") === "worldpack",
    )[0];
    expect(wpPanel).toBeDefined();
    if (wpPanel) {
      const newPackBtn = env.findButtonByText(wpPanel, "+ 新建秘宝包");
      expect(newPackBtn).toBeDefined();
      newPackBtn?.click();
      // Wait for async dialog.prompt() resolution
      await Promise.resolve();
      await Promise.resolve();
      expect(workshop.getStateSummary().worldPackCount).toBe(1);

      const togglePackBtn = env.findButtonByText(wpPanel, "已启用");
      expect(togglePackBtn).toBeDefined();
      togglePackBtn?.click();
      const reEnableBtn = env.findButtonByText(wpPanel, "已停用");
      expect(reEnableBtn).toBeDefined();
      reEnableBtn?.click();

      const saveWeaponBtn = env.findButtonByText(wpPanel, "存入当前Rig为武器");
      expect(saveWeaponBtn).toBeDefined();
      saveWeaponBtn?.click();

      const deletePackBtn = env.findButtonByText(wpPanel, "删除");
      expect(deletePackBtn).toBeDefined();
      deletePackBtn?.click();
      expect(workshop.getStateSummary().worldPackCount).toBe(0);
    }

    // SubApi tab: switch to part_patch and world_pack_asset modes and runMockAiPaint
    workshop.setActiveTab("subapi");
    const subPanel = env.findAll(
      env.hostEl,
      (el) => el.getAttribute("data-workshop-panel") === "subapi",
    )[0];
    expect(subPanel).toBeDefined();
    if (subPanel) {
      const selects = env.findAll(subPanel, (el) => el.tagName === "SELECT");
      const creationSel = selects[0] as HTMLSelectElement | undefined;
      const subModeSel = selects[1] as HTMLSelectElement | undefined;
      expect(creationSel).toBeDefined();
      expect(subModeSel).toBeDefined();

      if (creationSel && subModeSel) {
        // part_patch mode
        creationSel.value = "character_token";
        env.dispatch(creationSel, "change");
        subModeSel.value = "part_patch";
        env.dispatch(subModeSel, "change");
        const patchRes = workshop.runMockAiPaint("金边护肩");
        expect(patchRes.ok).toBe(true);
        expect(patchRes.rig).toBeDefined();

        // world_pack_asset -> weaponVariants, items, vfx
        creationSel.value = "world_pack_asset";
        env.dispatch(creationSel, "change");
        for (const mode of ["weaponVariants", "items", "vfx"] as const) {
          subModeSel.value = mode;
          env.dispatch(subModeSel, "change");
          const assetRes = workshop.runMockAiPaint("秘宝样本");
          expect(assetRes.ok).toBe(true);
          expect(assetRes.message).toContain(mode);
        }
      }
    }

    // Stage tab: exercise stagePreview.previewTheaterText & previewRig (true and false fallback)
    workshop.setActiveTab("stage");
    const stagePanel = env.findAll(
      env.hostEl,
      (el) => el.getAttribute("data-workshop-panel") === "stage",
    )[0];
    expect(stagePanel).toBeDefined();
    if (stagePanel) {
      const theaterInput = env.findAll(stagePanel, (el) => el.tagName === "INPUT")[0] as
        | HTMLInputElement
        | undefined;
      expect(theaterInput).toBeDefined();
      if (theaterInput) {
        theaterInput.value = "FORCE_HANDLED 演出";
        env.dispatch(theaterInput, "input");
        expect(theaterCalls).toBeGreaterThan(0);

        // Now let theaterText return false and previewRig return false to exercise default canvas render
        rigPreviewReturn = false;
        theaterInput.value = "FALLTHROUGH";
        env.dispatch(theaterInput, "input");
        expect(rigPreviewCalls).toBeGreaterThan(0);
      }

      const animSel = env.findAll(stagePanel, (el) => el.tagName === "SELECT")[0] as
        | HTMLSelectElement
        | undefined;
      if (animSel) {
        animSel.value = "none";
        env.dispatch(animSel, "change");
      }
    }

    // Unmount, dispose, idempotent second dispose, and mount-after-dispose throw
    unmount();
    workshop.dispose();
    workshop.dispose();
    expect(() => workshop.mount(env.hostEl)).toThrow("WorkshopShellController has been disposed");
  });

  it("handles runMockAiPaint error catch cleanly when palette dependency throws", () => {
    const env = createMockDomEnv();
    const brokenPalette = makeStub<Hd2dPalette>({});
    Object.defineProperty(brokenPalette, "GOLD", {
      get: (): never => {
        throw new Error("simulated palette failure");
      },
    });
    const workshop = createWorkshopShell({
      doc: env.doc,
      palette: brokenPalette,
    });

    const res = workshop.runMockAiPaint("测试报错");
    expect(res.ok).toBe(false);
    expect(res.message).toContain("离线 Mock 验算失败");
    expect(res.message).toContain("simulated palette failure");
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
