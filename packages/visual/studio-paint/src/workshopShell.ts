import {
  BUILTIN_PALETTES,
  DEFAULT_PAINTER_CFG,
  VALID_FACES,
  VALID_HEAD_BASES,
  VALID_POSES,
  buildHumanRig,
  buildHybridDecompilePrompt,
  buildMockHybridResponse,
  buildMockLlmResponse,
  buildPaintMessages,
  buildProceduralPalettes,
  cloneData,
  compileBlueprint,
  createPartLib,
  createRenderer,
  createReservedSlotsStore,
  createWorldAdapterRegistry,
  decompileIsolatedTextToRig,
  exportVisibleRulesText,
  getGridDims,
  lintCqRig,
  normalizeRig,
  normalizeWorldPack,
  parseAndRepairLlmOutput,
  parseImportedPayload,
  quantizeAndSplitRgba,
  readGridCell,
  samplePose,
  translateRigToIsolatedText,
  validateRig,
  type CqLayer,
  type CqPaletteEntry,
  type CqPixelRenderer,
  type CqRig,
  type FaceSlot,
  type Hd2dPalette,
  type HeadBaseSlot,
  type NormalizedWorldPackV2,
  type OutlineMode,
  type PainterConfig,
  type PainterCreationMode,
  type PainterSubMode,
  type PartLib,
  type PartSlot,
  type PixelGrid,
  type PoseSlot,
  type SemanticRigLibDeps,
  type SplitMode,
  type ToneKey,
  type WorldAdapterRegistry,
  type WorldPackAssetEntry,
  type WorldPackAssetType,
} from "@mvu/pixel-core";
import type {
  FreeDrawCanvasSnapshot,
  FreeDrawStudioController,
  FreeDrawStudioOptions,
  FreeDrawTool,
  StudioDialogApi,
  StudioSpriteBankAdapter,
  StudioSpriteToken,
  StudioWorldPackStoreAdapter,
  WorkshopShellController,
  WorkshopShellOptions,
  WorkshopStateSummary,
  WorkshopTabId,
} from "./types.js";

export const WORKSHOP_SHELL_VER = "2.0.0-studio-paint-ts";

const ALL_TABS: readonly { readonly id: WorkshopTabId; readonly label: string }[] = Object.freeze([
  { id: "char", label: "角色与1D" },
  { id: "part", label: "部件库" },
  { id: "worldpack", label: "秘宝包" },
  { id: "freedraw", label: "像素画板" },
  { id: "img2rig", label: "参考图转Rig" },
  { id: "subapi", label: "AI画师" },
  { id: "stage", label: "舞台预览" },
]);

const OUTLINE_MODES: readonly OutlineMode[] = Object.freeze([
  "none",
  "cq02",
  "px1",
  "selout",
  "rim",
]);

const TONE_KEYS: readonly ToneKey[] = Object.freeze(["GOLD", "RED", "CYAN", "GREEN", "VIOLET"]);

const FALLBACK_DRAW_PALETTE: Readonly<Record<string, string>> = Object.freeze({
  k: "#1d1a27",
  s: "#f3c7a4",
  h: "#4e62a8",
  g: "#b84550",
  t: "#d8a84a",
  a: "#58b6d4",
  w: "#f6f2e8",
});

export interface WorkshopLayoutMountResult {
  readonly root: HTMLElement;
  readonly tabsHost?: HTMLElement;
  readonly bodyHost?: HTMLElement;
  readonly statusEl?: HTMLElement;
  readonly destroy?: () => void;
}

export interface WorkshopShellDeps {
  readonly createLayout?: (
    doc: Document,
    opts?: {
      readonly title?: string;
      readonly onClose?: () => void;
    },
  ) => WorkshopLayoutMountResult;
  readonly createDialog?: (doc: Document, host?: HTMLElement | null) => StudioDialogApi;
  readonly createFreeDraw?: (options?: FreeDrawStudioOptions) => FreeDrawStudioController;
}

function getDefaultPalette(): Hd2dPalette {
  const pal = BUILTIN_PALETTES.octopath_hd2d;
  if (pal) return pal;
  const first = Object.values(BUILTIN_PALETTES)[0];
  if (!first) {
    throw new Error("BUILTIN_PALETTES is empty");
  }
  return first;
}

function createSemanticRigLibDeps(palette: Hd2dPalette): SemanticRigLibDeps {
  return {
    buildProceduralPalettes: (_arg0, _arg1, theme, flag, customColors) => {
      const res = buildProceduralPalettes(palette, palette.GOLD, theme, flag, customColors);
      return {
        cqPalette: res.cqPalette,
        mvuPalette: res.mvuPalette,
      };
    },
    buildHumanRig: (slotSpec, pal, tone, toneKey, opts) => {
      const resolvedPal = pal ?? palette;
      const resolvedTone = tone ?? resolvedPal.GOLD;
      const resolvedToneKey: ToneKey =
        toneKey === "RED" ||
        toneKey === "GOLD" ||
        toneKey === "CYAN" ||
        toneKey === "GREEN" ||
        toneKey === "VIOLET"
          ? toneKey
          : "GOLD";
      return buildHumanRig(slotSpec, resolvedPal, resolvedTone, resolvedToneKey, opts);
    },
  };
}

export function createInMemorySpriteBank(
  initialTokens: readonly StudioSpriteToken[] = [],
): StudioSpriteBankAdapter {
  const store = new Map<string, StudioSpriteToken>();
  for (const tk of initialTokens) {
    if (!tk || !tk.id) continue;
    store.set(tk.id, {
      id: tk.id,
      name: tk.name,
      rig: cloneData(tk.rig),
      toneKey: tk.toneKey,
      updatedAt: tk.updatedAt,
    });
  }
  return {
    listTokens(): readonly StudioSpriteToken[] {
      return Array.from(store.values())
        .sort((a, b) => b.updatedAt - a.updatedAt)
        .map((tk) => ({
          id: tk.id,
          name: tk.name,
          rig: cloneData(tk.rig),
          toneKey: tk.toneKey,
          updatedAt: tk.updatedAt,
        }));
    },
    saveToken(token: StudioSpriteToken): void {
      if (!token || !token.id) return;
      store.set(token.id, {
        id: token.id,
        name: token.name || token.id,
        rig: cloneData(token.rig),
        toneKey: token.toneKey,
        updatedAt: Number.isFinite(token.updatedAt) ? token.updatedAt : Date.now(),
      });
    },
    removeToken(id: string): boolean {
      return store.delete(id);
    },
  };
}

export function createInMemoryWorldPackStore(
  initialPacks: readonly NormalizedWorldPackV2[] = [],
): StudioWorldPackStoreAdapter {
  const store = new Map<string, NormalizedWorldPackV2>();
  for (const pk of initialPacks) {
    const norm = normalizeWorldPack(pk);
    store.set(norm.packId, norm);
  }
  return {
    listPacks(): readonly NormalizedWorldPackV2[] {
      return Array.from(store.values())
        .sort((a, b) => b.updatedAt - a.updatedAt)
        .map((pk) => cloneData(pk));
    },
    savePack(pack: NormalizedWorldPackV2): void {
      const norm = normalizeWorldPack(pack);
      store.set(norm.packId, norm);
    },
    removePack(packId: string): boolean {
      return store.delete(packId);
    },
  };
}

export function createDefaultWorkshopRig(name = "中性素体"): CqRig {
  const pal = getDefaultPalette();
  try {
    const rig = buildHumanRig(
      {
        headBase: "universal",
        headSlot: "none",
        faceSlot: "smile",
        garbSlot: "neutral",
        backSlot: "none",
        poseState: "stand",
        colorTheme: "NEUTRAL",
      },
      pal,
      pal.GOLD,
      "GOLD",
    );
    rig.name = name;
    return normalizeRig(rig);
  } catch {
    return normalizeRig({
      id: "workshop_default_rig",
      name,
      stageW: 32,
      stageH: 32,
      outlineMode: "cq02",
      outlineRatio: 0.2,
      palette: {
        s: { hex: "#f3c7a4", name: "skin" },
        h: { hex: "#4e62a8", name: "hair" },
        g: { hex: "#b84550", name: "garb" },
      },
      layers: [
        {
          id: "torso",
          name: "躯干",
          parentId: null,
          x: 10,
          y: 12,
          angle: 0,
          scaleX: 1,
          scaleY: 1,
          pivotX: 0.5,
          pivotY: 0.5,
          flipX: false,
          flipY: false,
          opacity: 1,
          visible: true,
          locked: false,
          blendMode: "normal",
          skipOutline: false,
          grid: ["..ssss..", ".ssssss.", ".gggggg.", ".gggggg.", "..gggg..", "..h..h.."],
        },
      ],
    });
  }
}

function normalizeGridToStrings(
  grid: PixelGrid | undefined | null,
  fallbackW = 16,
  fallbackH = 16,
): string[] {
  const dims = getGridDims(grid);
  const w = dims.gw > 0 ? dims.gw : fallbackW;
  const h = dims.gh > 0 ? dims.gh : fallbackH;
  const rows: string[] = [];
  for (let r = 0; r < h; r++) {
    let rowStr = "";
    for (let c = 0; c < w; c++) {
      const cell = grid ? readGridCell(grid, r, c) : ".";
      rowStr += cell && cell.length === 1 ? cell : ".";
    }
    rows.push(rowStr);
  }
  return rows;
}

function extractFlatPalette(rig: CqRig): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, entry] of Object.entries(rig.palette)) {
    if (entry && typeof entry.hex === "string" && entry.hex.startsWith("#")) {
      out[key] = entry.hex;
    }
  }
  return Object.keys(out).length > 0 ? out : { ...FALLBACK_DRAW_PALETTE };
}

function renderRigToCanvas2D(
  renderer: CqPixelRenderer,
  rig: CqRig,
  canvas: HTMLCanvasElement,
  opts: {
    readonly pixelScale?: number;
    readonly outlineMode?: OutlineMode;
    readonly outlineRatio?: number;
    readonly timeSec?: number;
    readonly isolatedLayerId?: string;
  } = {},
): void {
  const buf = renderer.renderToBuffer(rig, {
    pixelScale: opts.pixelScale ?? 3,
    outlineMode: opts.outlineMode ?? rig.outlineMode,
    outlineRatio: opts.outlineRatio ?? rig.outlineRatio,
    timeSec: opts.timeSec,
    isolatedLayerId: opts.isolatedLayerId,
  });
  if (canvas.width !== buf.width) canvas.width = buf.width;
  if (canvas.height !== buf.height) canvas.height = buf.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.clearRect(0, 0, buf.width, buf.height);
  if (typeof ctx.createImageData === "function" && typeof ctx.putImageData === "function") {
    const imgData = ctx.createImageData(buf.width, buf.height);
    imgData.data.set(buf.data);
    ctx.putImageData(imgData, 0, 0);
    return;
  }
  for (let y = 0; y < buf.height; y++) {
    for (let x = 0; x < buf.width; x++) {
      const idx = (y * buf.width + x) * 4;
      const a = buf.data[idx + 3] ?? 0;
      if (a === 0) continue;
      const r = buf.data[idx] ?? 0;
      const g = buf.data[idx + 1] ?? 0;
      const b = buf.data[idx + 2] ?? 0;
      ctx.fillStyle = `rgba(${r},${g},${b},${(a / 255).toFixed(3)})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
}

function createFallbackDialog(
  onStatus: (msg: string, tone: "info" | "ok" | "warn" | "err") => void,
): StudioDialogApi {
  return {
    toast(message: string, tone: "info" | "ok" | "warn" | "err" = "info"): void {
      onStatus(message, tone);
    },
    async alert(title: string, message: string): Promise<void> {
      onStatus(`${title}: ${message}`, "info");
    },
    async confirm(_title: string, _message: string): Promise<boolean> {
      return true;
    },
    async prompt(_title: string, defaultValue = ""): Promise<string | null> {
      return defaultValue;
    },
    destroy(): void {
      // no-op for headless fallback dialog
    },
  };
}

function createFallbackFreeDrawController(
  options: FreeDrawStudioOptions = {},
): FreeDrawStudioController {
  let width = Math.max(4, Math.min(64, Math.round(options.width ?? 16)));
  let height = Math.max(4, Math.min(64, Math.round(options.height ?? 16)));
  let palette: Record<string, string> = { ...(options.palette ?? FALLBACK_DRAW_PALETTE) };
  let activeKey = Object.keys(palette)[0] ?? "k";
  let tool: FreeDrawTool = "pen";
  let mirrorX = false;
  let mirrorY = false;
  let showGrid = true;
  let grid: string[] = options.initialGrid
    ? normalizeGridToStrings([...options.initialGrid], width, height)
    : Array.from({ length: height }, () => ".".repeat(width));

  const undoStack: string[][] = [];
  const redoStack: string[][] = [];
  let mountedHost: HTMLElement | null = null;
  let canvasEl: HTMLCanvasElement | null = null;
  let statusEl: HTMLElement | null = null;
  const hostCleanups: Array<() => void> = [];

  function pushUndo(): void {
    undoStack.push([...grid]);
    if (undoStack.length > 40) undoStack.shift();
    redoStack.length = 0;
  }

  function notifyChange(): void {
    if (options.onChange) {
      options.onChange([...grid]);
    }
  }

  function writeCellRaw(x: number, y: number, key: string): void {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const row = grid[y];
    if (row === undefined) return;
    const ch = key.length > 0 ? key.charAt(0) : ".";
    grid[y] = row.slice(0, x) + ch + row.slice(x + 1);
  }

  function applyCellWithMirror(x: number, y: number, key: string): void {
    writeCellRaw(x, y, key);
    if (mirrorX) writeCellRaw(width - 1 - x, y, key);
    if (mirrorY) writeCellRaw(x, height - 1 - y, key);
    if (mirrorX && mirrorY) writeCellRaw(width - 1 - x, height - 1 - y, key);
  }

  function render(): void {
    if (!canvasEl) return;
    const scale = Math.max(4, Math.floor(224 / Math.max(width, height, 1)));
    const cw = width * scale;
    const ch = height * scale;
    if (canvasEl.width !== cw) canvasEl.width = cw;
    if (canvasEl.height !== ch) canvasEl.height = ch;
    const ctx = canvasEl.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = "#14111d";
    ctx.fillRect(0, 0, cw, ch);
    for (let y = 0; y < height; y++) {
      const row = grid[y] ?? "";
      for (let x = 0; x < width; x++) {
        const tok = row.charAt(x);
        if (tok && tok !== ".") {
          ctx.fillStyle = palette[tok] ?? "#e6b245";
          ctx.fillRect(x * scale, y * scale, scale, scale);
        } else if (showGrid) {
          ctx.fillStyle = (x + y) % 2 === 0 ? "#1b1727" : "#221d30";
          ctx.fillRect(x * scale, y * scale, scale, scale);
        }
      }
    }
    if (statusEl) {
      statusEl.textContent = `${width}×${height} · 工具:${tool} · 色键:${activeKey}`;
    }
  }

  function unmountHost(): void {
    while (hostCleanups.length > 0) {
      const fn = hostCleanups.pop();
      if (fn) fn();
    }
    if (canvasEl) {
      canvasEl.width = 0;
      canvasEl.height = 0;
      canvasEl = null;
    }
    statusEl = null;
    if (mountedHost) {
      while (mountedHost.firstChild) mountedHost.removeChild(mountedHost.firstChild);
      mountedHost = null;
    }
  }

  return {
    mount(container: HTMLElement): void {
      unmountHost();
      mountedHost = container;
      const doc = options.doc ?? container.ownerDocument;
      if (!doc) return;
      const wrap = doc.createElement("div");
      wrap.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:flex-start;";

      const canvas = doc.createElement("canvas");
      canvas.style.cssText =
        "border:1px solid #4a4063;image-rendering:pixelated;background:#14111d;cursor:crosshair;";
      const onClick = (ev: MouseEvent): void => {
        const rect = canvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const px = Math.floor(((ev.clientX - rect.left) / rect.width) * width);
        const py = Math.floor(((ev.clientY - rect.top) / rect.height) * height);
        this.applyPoint(px, py);
      };
      canvas.addEventListener("click", onClick);
      hostCleanups.push(() => canvas.removeEventListener("click", onClick));

      const info = doc.createElement("div");
      info.style.cssText = "font-size:12px;color:#b8b0cc;";
      wrap.appendChild(canvas);
      wrap.appendChild(info);
      container.appendChild(wrap);
      canvasEl = canvas;
      statusEl = info;
      render();
    },
    getSnapshot(): FreeDrawCanvasSnapshot {
      return {
        width,
        height,
        grid: [...grid],
        palette: { ...palette },
        activeKey,
        tool,
        mirrorX,
        mirrorY,
        showGrid,
        canUndo: undoStack.length > 0,
        canRedo: redoStack.length > 0,
      };
    },
    getGrid(): readonly string[] {
      return [...grid];
    },
    setGrid(nextGrid: readonly string[], nextPalette?: Readonly<Record<string, string>>): void {
      pushUndo();
      const h = Math.max(1, nextGrid.length);
      const w = Math.max(1, ...nextGrid.map((r) => r.length));
      width = w;
      height = h;
      grid = normalizeGridToStrings([...nextGrid], w, h);
      if (nextPalette && Object.keys(nextPalette).length > 0) {
        palette = { ...nextPalette };
        if (!palette[activeKey]) {
          activeKey = Object.keys(palette)[0] ?? "k";
        }
      }
      render();
      notifyChange();
    },
    setTool(nextTool: FreeDrawTool): void {
      tool = nextTool;
      render();
    },
    setActiveKey(key: string): void {
      if (key.length > 0) {
        activeKey = key.charAt(0);
      }
      render();
    },
    setMirror(mx: boolean, my?: boolean): void {
      mirrorX = mx;
      if (typeof my === "boolean") mirrorY = my;
    },
    setShowGrid(show: boolean): void {
      showGrid = show;
      render();
    },
    applyPoint(x: number, y: number): void {
      if (x < 0 || x >= width || y < 0 || y >= height) return;
      if (tool === "eyedropper") {
        const picked = grid[y]?.charAt(x) ?? ".";
        if (picked && picked !== ".") activeKey = picked;
        render();
        return;
      }
      if (tool === "fill") {
        this.floodFill(x, y, activeKey);
        return;
      }
      pushUndo();
      const drawKey = tool === "eraser" ? "." : activeKey;
      applyCellWithMirror(x, y, drawKey);
      render();
      notifyChange();
    },
    applyLine(x0: number, y0: number, x1: number, y1: number): void {
      pushUndo();
      const drawKey = tool === "eraser" ? "." : activeKey;
      let cx = Math.round(x0);
      let cy = Math.round(y0);
      const tx = Math.round(x1);
      const ty = Math.round(y1);
      const dx = Math.abs(tx - cx);
      const dy = Math.abs(ty - cy);
      const sx = cx < tx ? 1 : -1;
      const sy = cy < ty ? 1 : -1;
      let err = dx - dy;
      for (let guard = 0; guard < 1024; guard++) {
        applyCellWithMirror(cx, cy, drawKey);
        if (cx === tx && cy === ty) break;
        const e2 = 2 * err;
        if (e2 > -dy) {
          err -= dy;
          cx += sx;
        }
        if (e2 < dx) {
          err += dx;
          cy += sy;
        }
      }
      render();
      notifyChange();
    },
    applyRect(x0: number, y0: number, x1: number, y1: number, filled = false): void {
      pushUndo();
      const drawKey = tool === "eraser" ? "." : activeKey;
      const minX = Math.max(0, Math.min(Math.round(x0), Math.round(x1)));
      const maxX = Math.min(width - 1, Math.max(Math.round(x0), Math.round(x1)));
      const minY = Math.max(0, Math.min(Math.round(y0), Math.round(y1)));
      const maxY = Math.min(height - 1, Math.max(Math.round(y0), Math.round(y1)));
      for (let y = minY; y <= maxY; y++) {
        for (let x = minX; x <= maxX; x++) {
          if (filled || x === minX || x === maxX || y === minY || y === maxY) {
            applyCellWithMirror(x, y, drawKey);
          }
        }
      }
      render();
      notifyChange();
    },
    floodFill(x: number, y: number, targetKey?: string): number {
      if (x < 0 || x >= width || y < 0 || y >= height) return 0;
      const replacement = (targetKey ?? activeKey).charAt(0) || ".";
      const origin = grid[y]?.charAt(x) ?? ".";
      if (origin === replacement) return 0;
      pushUndo();
      const stack: Array<[number, number]> = [[x, y]];
      const visited = new Set<number>();
      let count = 0;
      while (stack.length > 0) {
        const pair = stack.pop();
        if (!pair) break;
        const [cx, cy] = pair;
        if (cx < 0 || cx >= width || cy < 0 || cy >= height) continue;
        const idx = cy * width + cx;
        if (visited.has(idx)) continue;
        if ((grid[cy]?.charAt(cx) ?? ".") !== origin) continue;
        visited.add(idx);
        writeCellRaw(cx, cy, replacement);
        count++;
        stack.push([cx + 1, cy], [cx - 1, cy], [cx, cy + 1], [cx, cy - 1]);
      }
      render();
      notifyChange();
      return count;
    },
    clear(): void {
      pushUndo();
      grid = Array.from({ length: height }, () => ".".repeat(width));
      render();
      notifyChange();
    },
    resize(newW: number, newH: number): void {
      const nextW = Math.max(4, Math.min(64, Math.round(newW)));
      const nextH = Math.max(4, Math.min(64, Math.round(newH)));
      pushUndo();
      const nextRows: string[] = [];
      for (let y = 0; y < nextH; y++) {
        const prev = grid[y] ?? "";
        let row = "";
        for (let x = 0; x < nextW; x++) {
          row += x < prev.length ? prev.charAt(x) : ".";
        }
        nextRows.push(row);
      }
      width = nextW;
      height = nextH;
      grid = nextRows;
      render();
      notifyChange();
    },
    undo(): boolean {
      const prev = undoStack.pop();
      if (!prev) return false;
      redoStack.push([...grid]);
      grid = prev;
      height = grid.length;
      width = grid[0]?.length ?? width;
      render();
      notifyChange();
      return true;
    },
    redo(): boolean {
      const next = redoStack.pop();
      if (!next) return false;
      undoStack.push([...grid]);
      grid = next;
      height = grid.length;
      width = grid[0]?.length ?? width;
      render();
      notifyChange();
      return true;
    },
    render,
    destroy(): void {
      unmountHost();
      undoStack.length = 0;
      redoStack.length = 0;
    },
  };
}

function createSampleTestRgba(size = 24): {
  readonly data: Uint8ClampedArray;
  readonly width: number;
  readonly height: number;
} {
  const data = new Uint8ClampedArray(size * size * 4);
  const put = (x: number, y: number, r: number, g: number, b: number, a = 255): void => {
    if (x < 0 || x >= size || y < 0 || y >= size) return;
    const i = (y * size + x) * 4;
    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
    data[i + 3] = a;
  };
  for (let y = 3; y <= 10; y++) {
    for (let x = 8; x <= 15; x++) {
      put(x, y, 243, 199, 164);
    }
  }
  for (let y = 2; y <= 5; y++) {
    for (let x = 7; x <= 16; x++) {
      put(x, y, 78, 98, 168);
    }
  }
  for (let y = 11; y <= 17; y++) {
    for (let x = 8; x <= 15; x++) {
      put(x, y, 184, 69, 80);
    }
  }
  for (let y = 18; y <= 21; y++) {
    for (let x = 9; x <= 11; x++) put(x, y, 60, 52, 74);
    for (let x = 13; x <= 15; x++) put(x, y, 60, 52, 74);
  }
  return { data, width: size, height: size };
}

function makeButton(
  doc: Document,
  label: string,
  onClick: () => void,
  variant: "default" | "primary" | "danger" = "default",
  cleanups: Array<() => void>,
): HTMLButtonElement {
  const btn = doc.createElement("button");
  btn.type = "button";
  btn.textContent = label;
  const bg = variant === "primary" ? "#4e3e72" : variant === "danger" ? "#5e2432" : "#28223a";
  const border = variant === "primary" ? "#e6b245" : variant === "danger" ? "#e24a53" : "#493f63";
  btn.style.cssText = `padding:5px 10px;border-radius:4px;border:1px solid ${border};background:${bg};color:#f7f1e1;font-size:12px;cursor:pointer;line-height:1.2;`;
  btn.addEventListener("click", onClick);
  cleanups.push(() => btn.removeEventListener("click", onClick));
  return btn;
}

function clearElement(el: HTMLElement): void {
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
}

export function createWorkshopShell(
  options: WorkshopShellOptions = {},
  deps: WorkshopShellDeps = {},
): WorkshopShellController {
  let disposed = false;
  let activeTab: WorkshopTabId = options.initialTab ?? "char";
  let activePalette: Hd2dPalette = options.palette ?? getDefaultPalette();
  let currentRig: CqRig = createDefaultWorkshopRig();
  let activeRigName = currentRig.name || "中性素体";
  let activeLayerIndex = 0;

  const worldAdapters: WorldAdapterRegistry = options.worldAdapters ?? createWorldAdapterRegistry();
  const spriteBank: StudioSpriteBankAdapter = options.spriteBank ?? createInMemorySpriteBank();
  const worldPackStore: StudioWorldPackStoreAdapter =
    options.worldPackStore ?? createInMemoryWorldPackStore();
  const partLib: PartLib = createPartLib(options.partStorage);
  const renderer: CqPixelRenderer = createRenderer({ lutCacheSize: 32, frameCacheSize: 96 });
  const reservedSlots = createReservedSlotsStore({
    syntaxRuleSlot: exportVisibleRulesText(null, { includeAesthetics: false }),
    aestheticRuleSlot:
      "1. CQ二头身3/4朝右非对称张力；2. 色块聚类去锯齿；3. 按材质切换rimStyle；4. 4阶明暗零死黑。",
    isolatedRefSlot: "",
  });

  // In-memory only painter configuration — NEVER persisted to localStorage or extension_settings
  const painterConfig: PainterConfig = { ...DEFAULT_PAINTER_CFG };

  let lastSemantic1D = "";
  let lastStatusMessage = "工坊已就绪";
  let stageAnimPreset: "idle" | "float" | "none" = "idle";
  let stagePlaying = true;
  let stageTheaterText = "";
  let pendingImgRig: CqRig | null = null;
  let pendingSubRig: CqRig | null = null;

  // Blueprint compiler state
  let bpHeadBase: HeadBaseSlot = VALID_HEAD_BASES[1];
  let bpFaceSlot: FaceSlot = VALID_FACES[0];
  let bpPoseState: PoseSlot = VALID_POSES[0];
  let bpToneKey: ToneKey = "GOLD";

  // Sub-API UI state
  let subCreationMode: PainterCreationMode = "character_token";
  let subSubMode: PainterSubMode = "full_rig";
  let subPromptText = "";
  let subExtraPrompt = "";
  let subBusy = false;

  // WorldPack UI state
  let activeWorldPackId: string | null = worldPackStore.listPacks()[0]?.packId ?? null;

  // DOM & lifecycle handles
  let mountedContainer: HTMLElement | null = null;
  let layoutResult: WorkshopLayoutMountResult | null = null;
  let dialogApi: StudioDialogApi = createFallbackDialog((msg) => {
    lastStatusMessage = msg;
  });
  let domCleanups: Array<() => void> = [];
  const managedCanvases = new Set<HTMLCanvasElement>();
  let rafId = 0;
  let rafStartMs = 0;

  let tabButtons = new Map<WorkshopTabId, HTMLButtonElement>();
  let tabPanels = new Map<WorkshopTabId, HTMLElement>();
  let statusBarEl: HTMLElement | null = null;
  let charPreviewCanvas: HTMLCanvasElement | null = null;
  let stagePreviewCanvas: HTMLCanvasElement | null = null;
  let semanticTextarea: HTMLTextAreaElement | null = null;
  let charInfoEl: HTMLElement | null = null;
  let spriteListHost: HTMLElement | null = null;
  let partListHost: HTMLElement | null = null;
  let worldPackHost: HTMLElement | null = null;
  let freeDrawHost: HTMLElement | null = null;
  let freeDrawLayerSel: HTMLSelectElement | null = null;
  let imgPreviewCanvas: HTMLCanvasElement | null = null;
  let imgStatsEl: HTMLElement | null = null;
  let subPreviewCanvas: HTMLCanvasElement | null = null;
  let subStatsEl: HTMLElement | null = null;
  let subPromptPreviewEl: HTMLElement | null = null;

  const freeDrawFactory = deps.createFreeDraw ?? createFallbackFreeDrawController;
  const freeDraw: FreeDrawStudioController = freeDrawFactory({
    doc: options.doc,
    width: 16,
    height: 16,
    palette: extractFlatPalette(currentRig),
    initialGrid: normalizeGridToStrings(currentRig.layers[0]?.grid, 16, 16),
  });

  function setStatus(message: string, tone: "info" | "ok" | "warn" | "err" = "info"): void {
    lastStatusMessage = message;
    if (statusBarEl) {
      statusBarEl.textContent = message;
      statusBarEl.style.color =
        tone === "err"
          ? "#ff9b9b"
          : tone === "warn"
            ? "#ffd97d"
            : tone === "ok"
              ? "#98f0b8"
              : "#d6cee8";
    }
  }

  function exportSemantic1DInternal(): string {
    try {
      const tr = translateRigToIsolatedText(currentRig);
      lastSemantic1D = tr.isolatedText;
      return lastSemantic1D;
    } catch {
      return lastSemantic1D;
    }
  }

  function syncFreeDrawFromActiveLayer(): void {
    const layer = currentRig.layers[activeLayerIndex] ?? currentRig.layers[0];
    if (!layer) return;
    const gridRows = normalizeGridToStrings(layer.grid, 16, 16);
    freeDraw.setGrid(gridRows, extractFlatPalette(currentRig));
  }

  function commitFreeDrawToActiveLayer(): void {
    const layer = currentRig.layers[activeLayerIndex];
    if (!layer) return;
    const nextGrid = [...freeDraw.getGrid()];
    const nextLayers: CqLayer[] = currentRig.layers.map((l, idx) =>
      idx === activeLayerIndex ? { ...l, grid: nextGrid } : l,
    );
    currentRig = normalizeRig({ ...currentRig, layers: nextLayers });
    renderer.clearCache();
    refreshAllViews();
    setStatus(`已将画板像素写回图层「${layer.name || layer.id}」`, "ok");
  }

  function syncWorldPackToRegistry(pack: NormalizedWorldPackV2): void {
    worldAdapters.unregister(pack.packId);
    if (!pack.enabled) return;
    worldAdapters.register(pack.packId, {
      label: pack.label,
      items: Object.values(pack.items),
      weaponVariants: Object.values(pack.weaponVariants),
      vfx: Object.values(pack.vfx),
    });
    worldAdapters.enablePack(pack.packId);
  }

  function renderCharPreview(timeSec = 0): void {
    if (!charPreviewCanvas || disposed) return;
    const posed =
      stageAnimPreset === "none" ? currentRig : samplePose(currentRig, timeSec, stageAnimPreset);
    renderRigToCanvas2D(renderer, posed, charPreviewCanvas, {
      pixelScale: 4,
      outlineMode: currentRig.outlineMode,
      outlineRatio: currentRig.outlineRatio,
      timeSec,
    });
  }

  function renderStagePreview(elapsedMs: number): void {
    if (!stagePreviewCanvas || disposed) return;
    const sp = options.stagePreview;
    if (stageTheaterText.trim().length > 0 && sp?.previewTheaterText) {
      if (sp.previewTheaterText(stagePreviewCanvas, stageTheaterText, elapsedMs)) {
        return;
      }
    }
    if (sp?.previewRig && sp.previewRig(stagePreviewCanvas, currentRig, elapsedMs)) {
      return;
    }
    const timeSec = elapsedMs / 1000;
    const posed =
      stageAnimPreset === "none" ? currentRig : samplePose(currentRig, timeSec, stageAnimPreset);
    renderRigToCanvas2D(renderer, posed, stagePreviewCanvas, {
      pixelScale: 5,
      outlineMode: currentRig.outlineMode,
      outlineRatio: currentRig.outlineRatio,
      timeSec,
    });
  }

  function stopAnimLoop(): void {
    if (rafId !== 0) {
      if (typeof cancelAnimationFrame === "function") {
        cancelAnimationFrame(rafId);
      }
      rafId = 0;
    }
  }

  function startAnimLoopIfNeeded(): void {
    stopAnimLoop();
    if (disposed || !mountedContainer || !stagePlaying) return;
    if (activeTab !== "stage" && activeTab !== "char") return;
    if (typeof requestAnimationFrame !== "function") {
      renderCharPreview(0);
      renderStagePreview(0);
      return;
    }
    rafStartMs = Date.now();
    const tick = (): void => {
      if (disposed || !mountedContainer || !stagePlaying) {
        rafId = 0;
        return;
      }
      const elapsed = Date.now() - rafStartMs;
      if (activeTab === "char") {
        renderCharPreview(elapsed / 1000);
      } else if (activeTab === "stage") {
        renderStagePreview(elapsed);
      } else {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  function refreshSpriteListUI(): void {
    if (!spriteListHost || !mountedContainer) return;
    const doc = options.doc ?? mountedContainer.ownerDocument;
    if (!doc) return;
    clearElement(spriteListHost);
    const tokens = spriteBank.listTokens();
    if (tokens.length === 0) {
      const empty = doc.createElement("div");
      empty.textContent = "立绘库暂无记录，可点击上方按钮保存当前角色。";
      empty.style.cssText = "font-size:12px;color:#8c83a3;";
      spriteListHost.appendChild(empty);
      return;
    }
    for (const tk of tokens) {
      const row = doc.createElement("div");
      row.style.cssText =
        "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;";
      const title = doc.createElement("span");
      title.textContent = `${tk.name} (${tk.rig.layers.length}层 · ${tk.rig.stageW}×${tk.rig.stageH})`;
      title.style.cssText = "font-size:12px;color:#f7f1e1;";
      const actions = doc.createElement("div");
      actions.style.cssText = "display:flex;gap:6px;";
      actions.appendChild(
        makeButton(
          doc,
          "载入",
          () => {
            controller.setCurrentRig(tk.rig, tk.name);
            setStatus(`已载入立绘「${tk.name}」`, "ok");
          },
          "primary",
          domCleanups,
        ),
      );
      actions.appendChild(
        makeButton(
          doc,
          "删除",
          () => {
            spriteBank.removeToken(tk.id);
            refreshSpriteListUI();
            setStatus(`已移除立绘「${tk.name}」`, "info");
          },
          "danger",
          domCleanups,
        ),
      );
      row.appendChild(title);
      row.appendChild(actions);
      spriteListHost.appendChild(row);
    }
  }

  function refreshPartLibUI(): void {
    if (!partListHost || !mountedContainer) return;
    const doc = options.doc ?? mountedContainer.ownerDocument;
    if (!doc) return;
    clearElement(partListHost);
    const parts = partLib.listParts();
    if (parts.length === 0) {
      const empty = doc.createElement("div");
      empty.textContent = "部件库为空，可点击「拆入当前角色图层」收集可复用部件。";
      empty.style.cssText = "font-size:12px;color:#8c83a3;";
      partListHost.appendChild(empty);
      return;
    }
    for (const p of parts) {
      const row = doc.createElement("div");
      row.style.cssText =
        "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;";
      const dims = getGridDims(p.grid);
      const label = doc.createElement("span");
      label.textContent = `[${partLib.SLOT_LABELS[p.slot]}] ${p.name} (${dims.gw}×${dims.gh})`;
      label.style.cssText = "font-size:12px;color:#f7f1e1;";
      const rmBtn = makeButton(
        doc,
        "删除",
        () => {
          partLib.removePart(p.id);
          refreshPartLibUI();
          setStatus(`已删除部件「${p.name}」`, "info");
        },
        "danger",
        domCleanups,
      );
      row.appendChild(label);
      row.appendChild(rmBtn);
      partListHost.appendChild(row);
    }
  }

  function refreshWorldPackUI(): void {
    if (!worldPackHost || !mountedContainer) return;
    const doc = options.doc ?? mountedContainer.ownerDocument;
    if (!doc) return;
    clearElement(worldPackHost);

    const adaptersHeader = doc.createElement("div");
    adaptersHeader.textContent = `已启用世界观适配器 · 道具:${worldAdapters.getActiveItems().length} · 武器:${worldAdapters.getActiveWeaponVariants().length} · 特效:${worldAdapters.getActiveVfx().length}`;
    adaptersHeader.style.cssText = "font-size:12px;color:#e6b245;margin-bottom:6px;";
    worldPackHost.appendChild(adaptersHeader);

    const adapterRow = doc.createElement("div");
    adapterRow.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;";
    const enabledSet = new Set(worldAdapters.getEnabledPackIds());
    for (const adapter of worldAdapters.list()) {
      const active = enabledSet.has(adapter.id);
      adapterRow.appendChild(
        makeButton(
          doc,
          `${active ? "✓ " : ""}${adapter.label}`,
          () => {
            worldAdapters.togglePack(adapter.id);
            refreshWorldPackUI();
          },
          active ? "primary" : "default",
          domCleanups,
        ),
      );
    }
    worldPackHost.appendChild(adapterRow);

    const packs = worldPackStore.listPacks();
    if (!activeWorldPackId && packs[0]) {
      activeWorldPackId = packs[0].packId;
    }
    if (packs.length === 0) {
      const empty = doc.createElement("div");
      empty.textContent = "暂无自定义秘宝包，可点击「+ 新建秘宝包」。";
      empty.style.cssText = "font-size:12px;color:#8c83a3;";
      worldPackHost.appendChild(empty);
      return;
    }

    for (const pack of packs) {
      const card = doc.createElement("div");
      card.style.cssText =
        "display:flex;flex-direction:column;gap:6px;padding:8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;margin-bottom:6px;";
      const top = doc.createElement("div");
      top.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;";
      const info = doc.createElement("span");
      const itemCnt = Object.keys(pack.items).length;
      const wepCnt = Object.keys(pack.weaponVariants).length;
      const vfxCnt = Object.keys(pack.vfx).length;
      info.textContent = `${pack.label} · 道具${itemCnt} / 武器${wepCnt} / 特效${vfxCnt}`;
      info.style.cssText = "font-size:12px;color:#f7f1e1;font-weight:600;";
      const btns = doc.createElement("div");
      btns.style.cssText = "display:flex;gap:6px;";
      btns.appendChild(
        makeButton(
          doc,
          pack.enabled ? "已启用" : "已停用",
          () => {
            const updated: NormalizedWorldPackV2 = {
              ...pack,
              enabled: !pack.enabled,
              updatedAt: Date.now(),
            };
            worldPackStore.savePack(updated);
            syncWorldPackToRegistry(updated);
            refreshWorldPackUI();
          },
          pack.enabled ? "primary" : "default",
          domCleanups,
        ),
      );
      btns.appendChild(
        makeButton(
          doc,
          "存入当前Rig为武器",
          () => {
            const entryId = `wep_${Date.now().toString(36)}`;
            const entry: WorldPackAssetEntry = {
              id: entryId,
              label: activeRigName,
              name: activeRigName,
              matchRegex: activeRigName,
              toneKey: bpToneKey,
              rig: cloneData(currentRig),
              parentWeaponKey: "blade_sword",
              motionPreset: "melee_sweep",
              autoRoute: true,
            };
            const updated: NormalizedWorldPackV2 = {
              ...pack,
              updatedAt: Date.now(),
              weaponVariants: {
                ...pack.weaponVariants,
                [entryId]: entry,
              },
            };
            worldPackStore.savePack(updated);
            syncWorldPackToRegistry(updated);
            refreshWorldPackUI();
            setStatus(`已将「${activeRigName}」存入秘宝包「${pack.label}」`, "ok");
          },
          "default",
          domCleanups,
        ),
      );
      btns.appendChild(
        makeButton(
          doc,
          "删除",
          () => {
            worldPackStore.removePack(pack.packId);
            worldAdapters.unregister(pack.packId);
            if (activeWorldPackId === pack.packId) activeWorldPackId = null;
            refreshWorldPackUI();
            setStatus(`已删除秘宝包「${pack.label}」`, "info");
          },
          "danger",
          domCleanups,
        ),
      );
      top.appendChild(info);
      top.appendChild(btns);
      card.appendChild(top);
      worldPackHost.appendChild(card);
    }
  }

  function refreshFreeDrawLayerSelector(): void {
    if (!freeDrawLayerSel || !mountedContainer) return;
    const doc = options.doc ?? mountedContainer.ownerDocument;
    if (!doc) return;
    clearElement(freeDrawLayerSel);
    currentRig.layers.forEach((layer, idx) => {
      const opt = doc.createElement("option");
      opt.value = String(idx);
      const dims = getGridDims(layer.grid);
      opt.textContent = `${idx + 1}. ${layer.name || layer.id} (${dims.gw}×${dims.gh})`;
      if (idx === activeLayerIndex) opt.selected = true;
      freeDrawLayerSel?.appendChild(opt);
    });
  }

  function refreshAllViews(): void {
    if (activeLayerIndex >= currentRig.layers.length) {
      activeLayerIndex = Math.max(0, currentRig.layers.length - 1);
    }
    const sem1D = exportSemantic1DInternal();
    if (semanticTextarea) {
      semanticTextarea.value = sem1D;
    }
    if (charInfoEl) {
      charInfoEl.textContent = `${activeRigName} · ${currentRig.stageW}×${currentRig.stageH} · ${currentRig.layers.length} 图层 · 描边:${currentRig.outlineMode}`;
    }
    renderCharPreview(0);
    renderStagePreview(0);
    refreshSpriteListUI();
    refreshPartLibUI();
    refreshWorldPackUI();
    refreshFreeDrawLayerSelector();
  }

  function syncTabVisibility(): void {
    for (const [id, btn] of tabButtons.entries()) {
      const isAct = id === activeTab;
      btn.style.background = isAct ? "#4e3e72" : "#221c33";
      btn.style.borderColor = isAct ? "#e6b245" : "#3f3659";
      btn.style.color = isAct ? "#fff4c4" : "#c7bedb";
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
    }
    for (const [id, panel] of tabPanels.entries()) {
      panel.style.display = id === activeTab ? "flex" : "none";
    }
    if (activeTab === "freedraw") {
      syncFreeDrawFromActiveLayer();
      freeDraw.render();
    } else if (activeTab === "part") {
      refreshPartLibUI();
    } else if (activeTab === "worldpack") {
      refreshWorldPackUI();
    }
    startAnimLoopIfNeeded();
  }

  function buildCharPanel(doc: Document): HTMLElement {
    const panel = doc.createElement("div");
    panel.style.cssText = "display:flex;flex-direction:column;gap:10px;";

    const topRow = doc.createElement("div");
    topRow.style.cssText = "display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;";

    const canvas = doc.createElement("canvas");
    canvas.style.cssText =
      "width:128px;height:128px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;";
    managedCanvases.add(canvas);
    charPreviewCanvas = canvas;

    const metaCol = doc.createElement("div");
    metaCol.style.cssText = "display:flex;flex-direction:column;gap:6px;flex:1;min-width:200px;";

    const infoEl = doc.createElement("div");
    infoEl.style.cssText = "font-size:12px;color:#e6b245;font-weight:600;";
    charInfoEl = infoEl;
    metaCol.appendChild(infoEl);

    // Blueprint compiler controls
    const bpRow = doc.createElement("div");
    bpRow.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";

    const makeSelect = <T extends string>(
      items: readonly T[],
      current: T,
      onChange: (val: T) => void,
    ): HTMLSelectElement => {
      const sel = doc.createElement("select");
      sel.style.cssText =
        "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
      for (const item of items) {
        const opt = doc.createElement("option");
        opt.value = item;
        opt.textContent = item;
        if (item === current) opt.selected = true;
        sel.appendChild(opt);
      }
      const handler = (): void => {
        const found = items.find((x) => x === sel.value);
        if (found) onChange(found);
      };
      sel.addEventListener("change", handler);
      domCleanups.push(() => sel.removeEventListener("change", handler));
      return sel;
    };

    bpRow.appendChild(
      makeSelect(VALID_HEAD_BASES, bpHeadBase, (v) => {
        bpHeadBase = v;
      }),
    );
    bpRow.appendChild(
      makeSelect(VALID_FACES, bpFaceSlot, (v) => {
        bpFaceSlot = v;
      }),
    );
    bpRow.appendChild(
      makeSelect(VALID_POSES, bpPoseState, (v) => {
        bpPoseState = v;
      }),
    );
    bpRow.appendChild(
      makeSelect(TONE_KEYS, bpToneKey, (v) => {
        bpToneKey = v;
      }),
    );
    bpRow.appendChild(
      makeButton(
        doc,
        "编译角色素体",
        () => {
          try {
            const rigDeps = createSemanticRigLibDeps(activePalette);
            const compiled = compileBlueprint(
              {
                name: activeRigName,
                slots: {
                  headBase: bpHeadBase,
                  faceSlot: bpFaceSlot,
                  poseState: bpPoseState,
                  garbSlot: "neutral",
                  hairSlot: "none",
                  headSlot: "none",
                  backSlot: "none",
                  handSlot: "none",
                  colorTheme: bpToneKey,
                },
              },
              null,
              {
                palette: activePalette,
                rigLib: {
                  buildHumanRig: (spec, pal, tone, tk) => buildHumanRig(spec, pal, tone, tk),
                },
                semanticCodec: {
                  decompileIsolatedTextToRig: (raw) =>
                    decompileIsolatedTextToRig({ ...raw }, null, { rigLib: rigDeps }),
                },
              },
            );
            controller.setCurrentRig(compiled.rig, compiled.blueprint.name || activeRigName);
            setStatus(`已编译角色蓝图 (${bpHeadBase}/${bpFaceSlot}/${bpPoseState})`, "ok");
          } catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            setStatus(`蓝图编译失败: ${msg}`, "err");
          }
        },
        "primary",
        domCleanups,
      ),
    );
    metaCol.appendChild(bpRow);

    // Outline & actions row
    const actRow = doc.createElement("div");
    actRow.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
    actRow.appendChild(
      makeSelect(OUTLINE_MODES, currentRig.outlineMode, (mode) => {
        currentRig = normalizeRig({ ...currentRig, outlineMode: mode });
        renderer.clearCache();
        refreshAllViews();
      }),
    );
    actRow.appendChild(
      makeButton(
        doc,
        "存入立绘库",
        () => {
          const tk = controller.saveCurrentToSpriteBank(activeRigName);
          setStatus(`已保存「${tk.name}」到立绘库`, "ok");
        },
        "primary",
        domCleanups,
      ),
    );
    actRow.appendChild(
      makeButton(
        doc,
        "重置素体",
        () => {
          controller.setCurrentRig(createDefaultWorkshopRig("中性素体"), "中性素体");
          setStatus("已重置为默认中性素体", "info");
        },
        "default",
        domCleanups,
      ),
    );
    metaCol.appendChild(actRow);

    topRow.appendChild(canvas);
    topRow.appendChild(metaCol);
    panel.appendChild(topRow);

    // 1D Semantic Codec live editor
    const codecLabel = doc.createElement("div");
    codecLabel.textContent = "1D 语义编解码编辑器（支持导出、手动编辑、导入卡片/Rig 文本）";
    codecLabel.style.cssText = "font-size:12px;color:#b8b0cc;";
    panel.appendChild(codecLabel);

    const ta = doc.createElement("textarea");
    ta.rows = 6;
    ta.style.cssText =
      "width:100%;box-sizing:border-box;padding:6px;border-radius:4px;border:1px solid #493f63;background:#14111d;color:#f7f1e1;font-family:monospace;font-size:12px;resize:vertical;";
    semanticTextarea = ta;
    panel.appendChild(ta);

    const codecBtns = doc.createElement("div");
    codecBtns.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
    codecBtns.appendChild(
      makeButton(
        doc,
        "刷新导出 1D",
        () => {
          ta.value = controller.exportSemantic1D();
          setStatus(`已导出 1D 语义文本 (${ta.value.length} 字符)`, "ok");
        },
        "default",
        domCleanups,
      ),
    );
    codecBtns.appendChild(
      makeButton(
        doc,
        "应用导入 1D",
        () => {
          const res = controller.importSemantic1D(ta.value);
          if (res.ok) {
            setStatus("已成功反编译并应用 1D 语义数据", "ok");
          } else {
            setStatus(`导入失败: ${res.error ?? "格式错误"}`, "err");
          }
        },
        "primary",
        domCleanups,
      ),
    );
    codecBtns.appendChild(
      makeButton(
        doc,
        "解析角色卡/JSON",
        () => {
          try {
            const imported = parseImportedPayload(ta.value);
            if (imported.customRig) {
              controller.setCurrentRig(imported.customRig, imported.parsed.coreName);
              setStatus(`已导入角色「${imported.parsed.coreName}」`, "ok");
            } else {
              activeRigName = imported.parsed.coreName || activeRigName;
              refreshAllViews();
              setStatus(`已解析角色名「${activeRigName}」`, "ok");
            }
          } catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            setStatus(`解析失败: ${msg}`, "err");
          }
        },
        "default",
        domCleanups,
      ),
    );
    panel.appendChild(codecBtns);

    // Sprite bank list
    const bankTitle = doc.createElement("div");
    bankTitle.textContent = "已封存立绘库";
    bankTitle.style.cssText = "font-size:12px;color:#e6b245;font-weight:600;margin-top:4px;";
    panel.appendChild(bankTitle);

    const bankHost = doc.createElement("div");
    bankHost.style.cssText = "display:flex;flex-direction:column;gap:6px;";
    spriteListHost = bankHost;
    panel.appendChild(bankHost);

    return panel;
  }

  function buildPartPanel(doc: Document): HTMLElement {
    const panel = doc.createElement("div");
    panel.style.cssText = "display:flex;flex-direction:column;gap:8px;";

    const bar = doc.createElement("div");
    bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
    bar.appendChild(
      makeButton(
        doc,
        "拆入当前角色图层",
        () => {
          const report = partLib.inspectSplittableRig(currentRig, activeRigName);
          if (!report.splittable) {
            setStatus(`无法拆分: ${report.reason}`, "warn");
            return;
          }
          const added = partLib.importRigLayersAsParts(currentRig, activeRigName);
          refreshPartLibUI();
          setStatus(`已拆入 ${added.length} 个部件到部件库`, "ok");
        },
        "primary",
        domCleanups,
      ),
    );
    bar.appendChild(
      makeButton(
        doc,
        "切换仅用自定义部件",
        () => {
          const next = !partLib.isBuiltinDisabled();
          partLib.setBuiltinDisabled(next);
          setStatus(next ? "已开启：仅使用自定义部件" : "已恢复：包含内置基础部件", "info");
        },
        "default",
        domCleanups,
      ),
    );
    bar.appendChild(
      makeButton(
        doc,
        "清空部件库",
        () => {
          partLib.resetToDefault();
          refreshPartLibUI();
          setStatus("已清空自定义部件库", "info");
        },
        "danger",
        domCleanups,
      ),
    );
    panel.appendChild(bar);

    const listHost = doc.createElement("div");
    listHost.style.cssText = "display:flex;flex-direction:column;gap:6px;";
    partListHost = listHost;
    panel.appendChild(listHost);
    return panel;
  }

  function buildWorldPackPanel(doc: Document): HTMLElement {
    const panel = doc.createElement("div");
    panel.style.cssText = "display:flex;flex-direction:column;gap:8px;";

    const bar = doc.createElement("div");
    bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
    bar.appendChild(
      makeButton(
        doc,
        "+ 新建秘宝包",
        async () => {
          const name = await dialogApi.prompt("新建世界观秘宝包", "自定义世界观秘宝包");
          const label = (name ?? "").trim() || `秘宝包_${Date.now().toString(36).slice(-4)}`;
          const pack = normalizeWorldPack({
            schema: "MVU_WORLD_PACK_V2",
            packId: `pack_${Date.now().toString(36)}`,
            label,
            description: "工坊创建的自定义秘宝包",
            enabled: true,
            updatedAt: Date.now(),
            items: {},
            weaponVariants: {},
            vfx: {},
          });
          worldPackStore.savePack(pack);
          syncWorldPackToRegistry(pack);
          activeWorldPackId = pack.packId;
          refreshWorldPackUI();
          setStatus(`已新建秘宝包「${pack.label}」`, "ok");
        },
        "primary",
        domCleanups,
      ),
    );
    panel.appendChild(bar);

    const host = doc.createElement("div");
    host.style.cssText = "display:flex;flex-direction:column;gap:6px;";
    worldPackHost = host;
    panel.appendChild(host);
    return panel;
  }

  function buildFreeDrawPanel(doc: Document): HTMLElement {
    const panel = doc.createElement("div");
    panel.style.cssText = "display:flex;flex-direction:column;gap:8px;";

    const bar = doc.createElement("div");
    bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";

    const layerSel = doc.createElement("select");
    layerSel.style.cssText =
      "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    const onLayerChange = (): void => {
      const idx = Number(layerSel.value);
      if (Number.isInteger(idx) && idx >= 0 && idx < currentRig.layers.length) {
        activeLayerIndex = idx;
        syncFreeDrawFromActiveLayer();
      }
    };
    layerSel.addEventListener("change", onLayerChange);
    domCleanups.push(() => layerSel.removeEventListener("change", onLayerChange));
    freeDrawLayerSel = layerSel;

    bar.appendChild(layerSel);
    bar.appendChild(
      makeButton(doc, "载入当前图层", () => syncFreeDrawFromActiveLayer(), "default", domCleanups),
    );
    bar.appendChild(
      makeButton(doc, "写回当前图层", () => commitFreeDrawToActiveLayer(), "primary", domCleanups),
    );
    bar.appendChild(
      makeButton(
        doc,
        "撤销",
        () => {
          freeDraw.undo();
        },
        "default",
        domCleanups,
      ),
    );
    bar.appendChild(
      makeButton(
        doc,
        "重做",
        () => {
          freeDraw.redo();
        },
        "default",
        domCleanups,
      ),
    );
    panel.appendChild(bar);

    const host = doc.createElement("div");
    host.style.cssText =
      "padding:8px;border:1px solid #3c3354;border-radius:4px;background:#161222;";
    freeDrawHost = host;
    panel.appendChild(host);
    freeDraw.mount(host);
    return panel;
  }

  function buildImg2RigPanel(doc: Document): HTMLElement {
    const panel = doc.createElement("div");
    panel.style.cssText = "display:flex;flex-direction:column;gap:8px;";

    let gridSizeOpt: "auto" | number = "auto";
    let maxColorsOpt: "auto" | number = "auto";
    let splitModeOpt: SplitMode = "semantic_cq";

    const controls = doc.createElement("div");
    controls.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";

    const fileInput = doc.createElement("input");
    fileInput.type = "file";
    fileInput.accept = "image/*";
    fileInput.style.cssText = "font-size:12px;color:#f7f1e1;";

    const runQuantize = (rgba: Uint8ClampedArray, w: number, h: number, label: string): void => {
      const res = quantizeAndSplitRgba(rgba, w, h, {
        gridSize: gridSizeOpt,
        maxColors: maxColorsOpt,
        splitMode: splitModeOpt,
        name: label,
      });
      pendingImgRig = res.rig;
      if (imgPreviewCanvas) {
        renderRigToCanvas2D(renderer, res.rig, imgPreviewCanvas, { pixelScale: 3 });
      }
      if (imgStatsEl) {
        imgStatsEl.textContent = `${res.stats.logicalW}×${res.stats.logicalH} · ${res.stats.colorCount}色 · ${res.stats.layerCount}图层 (${res.stats.splitMode})`;
      }
      setStatus(`已完成图像量化拆分 (${res.stats.layerCount} 层)`, "ok");
    };

    const onFileChange = (): void => {
      const file = fileInput.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (): void => {
        const img = doc.createElement("img");
        img.onload = (): void => {
          const off = doc.createElement("canvas");
          const w = Math.max(1, img.naturalWidth || img.width || 32);
          const h = Math.max(1, img.naturalHeight || img.height || 32);
          off.width = w;
          off.height = h;
          const ctx = off.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, w, h);
            const data = ctx.getImageData(0, 0, w, h).data;
            runQuantize(data, w, h, file.name.replace(/\.[^.]+$/, "") || "参考图");
          }
          off.width = 0;
          off.height = 0;
        };
        img.src = String(reader.result ?? "");
      };
      reader.readAsDataURL(file);
    };
    fileInput.addEventListener("change", onFileChange);
    domCleanups.push(() => fileInput.removeEventListener("change", onFileChange));

    const splitSel = doc.createElement("select");
    splitSel.style.cssText =
      "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    const splitOptions: readonly SplitMode[] = ["semantic_cq", "skeletal_3", "single"];
    for (const sm of splitOptions) {
      const opt = doc.createElement("option");
      opt.value = sm;
      opt.textContent = sm;
      splitSel.appendChild(opt);
    }
    const onSplitChange = (): void => {
      const found = splitOptions.find((x) => x === splitSel.value);
      if (found) splitModeOpt = found;
    };
    splitSel.addEventListener("change", onSplitChange);
    domCleanups.push(() => splitSel.removeEventListener("change", onSplitChange));

    controls.appendChild(fileInput);
    controls.appendChild(splitSel);
    controls.appendChild(
      makeButton(
        doc,
        "样例像素图测试",
        () => {
          const sample = createSampleTestRgba(24);
          runQuantize(sample.data, sample.width, sample.height, "样例参考图");
        },
        "default",
        domCleanups,
      ),
    );
    controls.appendChild(
      makeButton(
        doc,
        "应用到舞台",
        () => {
          if (!pendingImgRig) {
            setStatus("请先上传参考图或运行样例测试", "warn");
            return;
          }
          controller.setCurrentRig(pendingImgRig, pendingImgRig.name);
          setStatus(`已将「${pendingImgRig.name}」设为当前角色`, "ok");
        },
        "primary",
        domCleanups,
      ),
    );
    panel.appendChild(controls);

    const preview = doc.createElement("canvas");
    preview.style.cssText =
      "width:120px;height:120px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;";
    managedCanvases.add(preview);
    imgPreviewCanvas = preview;
    panel.appendChild(preview);

    const stats = doc.createElement("div");
    stats.textContent = "等待上传参考图或运行样例像素图量化。";
    stats.style.cssText = "font-size:12px;color:#b8b0cc;";
    imgStatsEl = stats;
    panel.appendChild(stats);

    // Keep grid/color variables referenced for future UI selectors
    void gridSizeOpt;
    void maxColorsOpt;

    return panel;
  }

  function buildSubApiPanel(doc: Document): HTMLElement {
    const panel = doc.createElement("div");
    panel.style.cssText = "display:flex;flex-direction:column;gap:8px;";

    const modeRow = doc.createElement("div");
    modeRow.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";

    const creationSel = doc.createElement("select");
    creationSel.style.cssText =
      "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    const creationModes: readonly PainterCreationMode[] = ["character_token", "world_pack_asset"];
    for (const cm of creationModes) {
      const opt = doc.createElement("option");
      opt.value = cm;
      opt.textContent = cm === "character_token" ? "角色立绘" : "世界观秘宝资产";
      creationSel.appendChild(opt);
    }
    const onCreationChange = (): void => {
      const found = creationModes.find((x) => x === creationSel.value);
      if (found) subCreationMode = found;
    };
    creationSel.addEventListener("change", onCreationChange);
    domCleanups.push(() => creationSel.removeEventListener("change", onCreationChange));

    const subModeSel = doc.createElement("select");
    subModeSel.style.cssText =
      "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    const subModes: readonly PainterSubMode[] = [
      "full_rig",
      "part_patch",
      "weaponVariants",
      "items",
      "vfx",
    ];
    for (const sm of subModes) {
      const opt = doc.createElement("option");
      opt.value = sm;
      opt.textContent = sm;
      subModeSel.appendChild(opt);
    }
    const onSubModeChange = (): void => {
      const found = subModes.find((x) => x === subModeSel.value);
      if (found) subSubMode = found;
    };
    subModeSel.addEventListener("change", onSubModeChange);
    domCleanups.push(() => subModeSel.removeEventListener("change", onSubModeChange));

    modeRow.appendChild(creationSel);
    modeRow.appendChild(subModeSel);
    panel.appendChild(modeRow);

    const promptInput = doc.createElement("textarea");
    promptInput.rows = 3;
    promptInput.placeholder = "描述要绘制的角色或道具外观（例如：银发披风女骑士）";
    promptInput.style.cssText =
      "width:100%;box-sizing:border-box;padding:6px;border-radius:4px;border:1px solid #493f63;background:#14111d;color:#f7f1e1;font-size:12px;";
    const onPromptInput = (): void => {
      subPromptText = promptInput.value;
    };
    promptInput.addEventListener("input", onPromptInput);
    domCleanups.push(() => promptInput.removeEventListener("input", onPromptInput));
    panel.appendChild(promptInput);

    const btnRow = doc.createElement("div");
    btnRow.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";

    btnRow.appendChild(
      makeButton(
        doc,
        "离线 Mock 验算",
        () => {
          const res = controller.runMockAiPaint(subPromptText || "旅人素体");
          if (res.ok && res.rig) {
            pendingSubRig = res.rig;
            if (subPreviewCanvas) {
              renderRigToCanvas2D(renderer, res.rig, subPreviewCanvas, { pixelScale: 3 });
            }
            if (subStatsEl) subStatsEl.textContent = res.message;
            setStatus(res.message, "ok");
          } else {
            if (subStatsEl) subStatsEl.textContent = res.message;
            setStatus(res.message, "err");
          }
        },
        "primary",
        domCleanups,
      ),
    );

    btnRow.appendChild(
      makeButton(
        doc,
        "调用 AI 画师",
        async () => {
          if (subBusy) return;
          if (!options.painterFetcher) {
            setStatus(
              "未注入 painterFetcher，请使用「离线 Mock 验算」或在宿主层配置副通道",
              "warn",
            );
            return;
          }
          subBusy = true;
          setStatus("正在请求 AI 画师生成像素结构...", "info");
          try {
            const messages = buildPaintMessages({
              creationMode: subCreationMode,
              subMode: subSubMode,
              prompt: subPromptText || "像素角色",
              extraPrompt: subExtraPrompt,
              baseRig: subSubMode === "part_patch" ? currentRig : null,
              reservedSlots: reservedSlots.get(),
            });
            const rawText = await options.painterFetcher.callLlm(painterConfig, messages);
            const parsed = parseAndRepairLlmOutput(rawText, {
              creationMode: subCreationMode,
              subMode: subSubMode,
              baseRig: subSubMode === "part_patch" ? currentRig : null,
            });
            pendingSubRig = parsed.rig;
            if (subPreviewCanvas) {
              renderRigToCanvas2D(renderer, parsed.rig, subPreviewCanvas, { pixelScale: 3 });
            }
            const summary = `AI 生成完成: ${parsed.rig.name} (${parsed.rig.layers.length}层)`;
            if (subStatsEl) subStatsEl.textContent = summary;
            setStatus(summary, "ok");
          } catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            if (subStatsEl) subStatsEl.textContent = `AI 调用失败: ${msg}`;
            setStatus(`AI 调用失败: ${msg}`, "err");
          } finally {
            subBusy = false;
          }
        },
        "default",
        domCleanups,
      ),
    );

    btnRow.appendChild(
      makeButton(
        doc,
        "预览 Prompt",
        () => {
          if (!subPromptPreviewEl) return;
          const isOpen = subPromptPreviewEl.style.display !== "none";
          if (isOpen) {
            subPromptPreviewEl.style.display = "none";
            return;
          }
          const slots = reservedSlots.get();
          const msgs =
            subCreationMode === "character_token" && subSubMode === "full_rig"
              ? buildHybridDecompilePrompt(subPromptText || "创作像素角色", {
                  aestheticRuleText: slots.aestheticRuleSlot,
                  isolatedRefText: slots.isolatedRefSlot,
                  extraPrompt: subExtraPrompt,
                })
              : buildPaintMessages({
                  creationMode: subCreationMode,
                  subMode: subSubMode,
                  prompt: subPromptText || "像素资产",
                  extraPrompt: subExtraPrompt,
                  baseRig: subSubMode === "part_patch" ? currentRig : null,
                  reservedSlots: slots,
                });
          subPromptPreviewEl.textContent = msgs
            .map((m) => `[${m.role}]\n${m.content}`)
            .join("\n\n");
          subPromptPreviewEl.style.display = "block";
        },
        "default",
        domCleanups,
      ),
    );

    btnRow.appendChild(
      makeButton(
        doc,
        "应用为当前角色",
        () => {
          if (!pendingSubRig) {
            setStatus("请先执行一次 Mock 或 AI 生成", "warn");
            return;
          }
          controller.setCurrentRig(pendingSubRig, pendingSubRig.name);
          setStatus(`已应用「${pendingSubRig.name}」为当前角色`, "ok");
        },
        "primary",
        domCleanups,
      ),
    );
    panel.appendChild(btnRow);

    const preview = doc.createElement("canvas");
    preview.style.cssText =
      "width:120px;height:120px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;";
    managedCanvases.add(preview);
    subPreviewCanvas = preview;
    panel.appendChild(preview);

    const stats = doc.createElement("div");
    stats.textContent = "等待生成预览（配置仅保留在内存中，不落盘任何密钥）。";
    stats.style.cssText = "font-size:12px;color:#b8b0cc;";
    subStatsEl = stats;
    panel.appendChild(stats);

    const promptBox = doc.createElement("pre");
    promptBox.style.cssText =
      "display:none;max-height:180px;overflow:auto;padding:8px;border:1px solid #3c3354;background:#120f1a;color:#c7bedb;font-size:11px;white-space:pre-wrap;margin:0;";
    subPromptPreviewEl = promptBox;
    panel.appendChild(promptBox);

    return panel;
  }

  function buildStagePanel(doc: Document): HTMLElement {
    const panel = doc.createElement("div");
    panel.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:flex-start;";

    const stageCanvas = doc.createElement("canvas");
    stageCanvas.style.cssText =
      "width:220px;height:220px;image-rendering:pixelated;border:1px solid #e6b245;background:#14111d;border-radius:4px;";
    managedCanvases.add(stageCanvas);
    stagePreviewCanvas = stageCanvas;
    panel.appendChild(stageCanvas);

    const bar = doc.createElement("div");
    bar.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";

    const animOptions: readonly ("idle" | "float" | "none")[] = ["idle", "float", "none"];
    const animSel = doc.createElement("select");
    animSel.style.cssText =
      "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    for (const a of animOptions) {
      const opt = doc.createElement("option");
      opt.value = a;
      opt.textContent = `姿态:${a}`;
      if (a === stageAnimPreset) opt.selected = true;
      animSel.appendChild(opt);
    }
    const onAnimChange = (): void => {
      const found = animOptions.find((x) => x === animSel.value);
      if (found) {
        stageAnimPreset = found;
        renderStagePreview(0);
      }
    };
    animSel.addEventListener("change", onAnimChange);
    domCleanups.push(() => animSel.removeEventListener("change", onAnimChange));

    bar.appendChild(animSel);
    bar.appendChild(
      makeButton(
        doc,
        "播放/暂停",
        () => {
          stagePlaying = !stagePlaying;
          if (stagePlaying) startAnimLoopIfNeeded();
          else stopAnimLoop();
          setStatus(stagePlaying ? "舞台动画播放中" : "舞台动画已暂停", "info");
        },
        "primary",
        domCleanups,
      ),
    );
    bar.appendChild(
      makeButton(
        doc,
        "重播",
        () => {
          rafStartMs = Date.now();
          stagePlaying = true;
          startAnimLoopIfNeeded();
        },
        "default",
        domCleanups,
      ),
    );
    panel.appendChild(bar);

    const theaterInput = doc.createElement("input");
    theaterInput.type = "text";
    theaterInput.placeholder = "可选：输入演出文本供宿主 stagePreview.previewTheaterText 预览";
    theaterInput.style.cssText =
      "width:100%;max-width:420px;box-sizing:border-box;padding:5px 8px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    const onTheaterInput = (): void => {
      stageTheaterText = theaterInput.value;
      renderStagePreview(0);
    };
    theaterInput.addEventListener("input", onTheaterInput);
    domCleanups.push(() => theaterInput.removeEventListener("input", onTheaterInput));
    panel.appendChild(theaterInput);

    return panel;
  }

  function unmountDom(): void {
    stopAnimLoop();
    while (domCleanups.length > 0) {
      const fn = domCleanups.pop();
      if (fn) fn();
    }
    freeDraw.destroy();
    dialogApi.destroy();
    for (const c of managedCanvases) {
      c.width = 0;
      c.height = 0;
    }
    managedCanvases.clear();
    if (layoutResult) {
      if (layoutResult.destroy) layoutResult.destroy();
      if (layoutResult.root.parentNode) {
        layoutResult.root.parentNode.removeChild(layoutResult.root);
      }
      layoutResult = null;
    }
    tabButtons.clear();
    tabPanels.clear();
    statusBarEl = null;
    charPreviewCanvas = null;
    stagePreviewCanvas = null;
    semanticTextarea = null;
    charInfoEl = null;
    spriteListHost = null;
    partListHost = null;
    worldPackHost = null;
    freeDrawHost = null;
    freeDrawLayerSel = null;
    imgPreviewCanvas = null;
    imgStatsEl = null;
    subPreviewCanvas = null;
    subStatsEl = null;
    subPromptPreviewEl = null;
    mountedContainer = null;
  }

  // Ensure initial custom packs are registered into worldAdapters
  for (const pack of worldPackStore.listPacks()) {
    syncWorldPackToRegistry(pack);
  }
  exportSemantic1DInternal();

  const controller: WorkshopShellController = {
    mount(container: HTMLElement): () => void {
      if (disposed) {
        throw new Error("WorkshopShellController has been disposed");
      }
      unmountDom();
      const doc = options.doc ?? container.ownerDocument;
      if (!doc) {
        throw new Error("WorkshopShell requires a valid DOM Document");
      }
      mountedContainer = container;

      if (deps.createLayout) {
        layoutResult = deps.createLayout(doc, {
          title: "MVU 像素工坊",
          onClose: options.onClose,
        });
      } else {
        const root = doc.createElement("div");
        root.style.cssText =
          "display:flex;flex-direction:column;gap:8px;padding:12px;background:#181425;color:#f7f1e1;font-family:sans-serif;border:1px solid #3c3354;border-radius:6px;";
        const header = doc.createElement("div");
        header.style.cssText =
          "display:flex;justify-content:space-between;align-items:center;gap:8px;";
        const titleEl = doc.createElement("div");
        titleEl.textContent = "MVU 像素工坊";
        titleEl.style.cssText = "font-size:14px;font-weight:700;color:#e6b245;";
        header.appendChild(titleEl);
        if (options.onClose) {
          header.appendChild(
            makeButton(doc, "关闭", () => options.onClose?.(), "default", domCleanups),
          );
        }
        const tabsHost = doc.createElement("div");
        tabsHost.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
        const bodyHost = doc.createElement("div");
        bodyHost.style.cssText = "display:flex;flex-direction:column;gap:10px;";
        const status = doc.createElement("div");
        status.style.cssText =
          "font-size:12px;color:#b8b0cc;padding-top:4px;border-top:1px solid #2c2540;";
        status.textContent = lastStatusMessage;
        root.appendChild(header);
        root.appendChild(tabsHost);
        root.appendChild(bodyHost);
        root.appendChild(status);
        layoutResult = { root, tabsHost, bodyHost, statusEl: status };
      }

      container.appendChild(layoutResult.root);
      statusBarEl = layoutResult.statusEl ?? null;
      dialogApi = deps.createDialog
        ? deps.createDialog(doc, layoutResult.root)
        : createFallbackDialog(setStatus);

      const tabsHost = layoutResult.tabsHost ?? layoutResult.root;
      const bodyHost = layoutResult.bodyHost ?? layoutResult.root;

      for (const tab of ALL_TABS) {
        const btn = makeButton(
          doc,
          tab.label,
          () => controller.setActiveTab(tab.id),
          "default",
          domCleanups,
        );
        btn.setAttribute("data-workshop-tab", tab.id);
        tabButtons.set(tab.id, btn);
        tabsHost.appendChild(btn);
      }

      const panels: Record<WorkshopTabId, HTMLElement> = {
        char: buildCharPanel(doc),
        part: buildPartPanel(doc),
        worldpack: buildWorldPackPanel(doc),
        freedraw: buildFreeDrawPanel(doc),
        img2rig: buildImg2RigPanel(doc),
        subapi: buildSubApiPanel(doc),
        stage: buildStagePanel(doc),
      };

      for (const tab of ALL_TABS) {
        const el = panels[tab.id];
        el.setAttribute("data-workshop-panel", tab.id);
        tabPanels.set(tab.id, el);
        bodyHost.appendChild(el);
      }

      refreshAllViews();
      syncTabVisibility();

      return () => {
        unmountDom();
      };
    },

    getStateSummary(): WorkshopStateSummary {
      return {
        activeTab,
        activeRigName,
        activeLayerIndex,
        layerCount: currentRig.layers.length,
        spriteTokenCount: spriteBank.listTokens().length,
        worldPackCount: worldPackStore.listPacks().length,
        semantic1DLength: lastSemantic1D.length,
      };
    },

    setActiveTab(tab: WorkshopTabId): void {
      activeTab = tab;
      syncTabVisibility();
    },

    getCurrentRig(): CqRig {
      return cloneData(currentRig);
    },

    setCurrentRig(rig: CqRig, name?: string): void {
      const normalized = normalizeRig(cloneData(rig));
      if (typeof name === "string" && name.trim().length > 0) {
        normalized.name = name.trim();
      }
      currentRig = normalized;
      activeRigName = currentRig.name || activeRigName;
      activeLayerIndex = 0;
      renderer.clearCache();
      refreshAllViews();
      if (activeTab === "freedraw") {
        syncFreeDrawFromActiveLayer();
      }
    },

    exportSemantic1D(): string {
      return exportSemantic1DInternal();
    },

    importSemantic1D(code: string): { readonly ok: boolean; readonly error?: string } {
      const trimmed = String(code || "").trim();
      if (!trimmed) {
        return { ok: false, error: "1D 语义文本为空" };
      }
      try {
        const rigDeps = createSemanticRigLibDeps(activePalette);
        const dec = decompileIsolatedTextToRig(trimmed, null, { rigLib: rigDeps });
        lintCqRig(dec.rig, { autoFix: true });
        const check = validateRig(dec.rig);
        if (!check.ok) {
          return { ok: false, error: check.errors.join("; ") || "Rig 校验失败" };
        }
        controller.setCurrentRig(dec.rig, dec.rig.name);
        return { ok: true };
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        return { ok: false, error: msg };
      }
    },

    saveCurrentToSpriteBank(name?: string): StudioSpriteToken {
      const resolvedName = (name ?? activeRigName).trim() || "未命名角色";
      const id = `sprite_${resolvedName}_${Date.now().toString(36)}`;
      const token: StudioSpriteToken = {
        id,
        name: resolvedName,
        rig: cloneData(currentRig),
        toneKey: bpToneKey,
        updatedAt: Date.now(),
      };
      spriteBank.saveToken(token);
      refreshSpriteListUI();
      return token;
    },

    runMockAiPaint(prompt: string): {
      readonly ok: boolean;
      readonly rig?: CqRig;
      readonly message: string;
    } {
      const cleanPrompt = String(prompt || "").trim() || "像素旅人";
      try {
        if (subCreationMode === "character_token" && subSubMode === "full_rig") {
          const mockRaw = buildMockHybridResponse(cleanPrompt, reservedSlots.get().isolatedRefSlot);
          const rigDeps = createSemanticRigLibDeps(activePalette);
          const dec = decompileIsolatedTextToRig(mockRaw, null, { rigLib: rigDeps });
          const lint = lintCqRig(dec.rig, { autoFix: true });
          pendingSubRig = dec.rig;
          return {
            ok: true,
            rig: cloneData(dec.rig),
            message: `离线 Mock 验算成功: ${dec.rig.name} (${dec.rig.layers.length}层 · ${lint.summary})`,
          };
        }
        const mockRaw = buildMockLlmResponse(cleanPrompt, subCreationMode, subSubMode);
        const parsed = parseAndRepairLlmOutput(mockRaw, {
          creationMode: subCreationMode,
          subMode: subSubMode,
          baseRig: subSubMode === "part_patch" ? currentRig : null,
        });
        pendingSubRig = parsed.rig;
        if ("assetType" in parsed && "entry" in parsed) {
          const assetType: WorldPackAssetType = parsed.assetType;
          return {
            ok: true,
            rig: cloneData(parsed.rig),
            message: `离线 Mock 秘宝资产验算成功 (${assetType}): ${parsed.entry.label}`,
          };
        }
        return {
          ok: true,
          rig: cloneData(parsed.rig),
          message: `离线 Mock 验算成功: ${parsed.rig.name} (${parsed.rig.layers.length}层)`,
        };
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        return { ok: false, message: `离线 Mock 验算失败: ${msg}` };
      }
    },

    getFreeDraw(): FreeDrawStudioController {
      return freeDraw;
    },

    dispose(): void {
      if (disposed) return;
      disposed = true;
      unmountDom();
      renderer.dispose();
      partLib.destroy();
    },
  };

  return controller;
}
