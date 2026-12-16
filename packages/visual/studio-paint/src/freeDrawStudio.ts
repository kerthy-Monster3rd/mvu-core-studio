import type {
  FreeDrawCanvasSnapshot,
  FreeDrawStudioController,
  FreeDrawStudioOptions,
  FreeDrawTool,
} from "./types.js";

export const FREE_DRAW_VER = "2.0.0";

export const DEFAULT_FREEDRAW_PALETTE: Readonly<Record<string, string>> = Object.freeze({
  W: "#fff8e6",
  L: "#d9cbb4",
  G: "#86735c",
  K: "#281f1a",
  F: "#ffe4c4",
  R: "#d44448",
  O: "#e69b3a",
  Y: "#f5d466",
  V: "#44a86e",
  C: "#44a8c4",
  P: "#986cd6",
});

const MAX_HISTORY_ENTRIES = 50;
const MIN_GRID_DIM = 1;
const MAX_GRID_DIM = 128;
const DEFAULT_GRID_DIM = 24;
const SAFE_HEX_RE = /^#[0-9a-fA-F]{3,8}$/;

interface HistoryEntry {
  readonly width: number;
  readonly height: number;
  readonly grid: readonly string[];
}

interface GridPoint {
  readonly x: number;
  readonly y: number;
}

const TOOL_LABELS: readonly { readonly id: FreeDrawTool; readonly label: string }[] = [
  { id: "pen", label: "画笔" },
  { id: "eraser", label: "橡皮" },
  { id: "fill", label: "填充" },
  { id: "eyedropper", label: "吸管" },
  { id: "line", label: "直线" },
  { id: "rect", label: "矩形" },
];

function clampDim(value: number | undefined, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  return Math.max(MIN_GRID_DIM, Math.min(MAX_GRID_DIM, Math.floor(value)));
}

function safeCssHex(raw: string | undefined, fallback = "#888888"): string {
  const s = (raw ?? "").trim();
  return SAFE_HEX_RE.test(s) ? s : fallback;
}

function normalizeChar(key: string): string {
  if (!key || key.length === 0) return ".";
  return key[0] ?? ".";
}

function normalizeGridRows(
  rows: readonly string[] | undefined,
  width: number,
  height: number,
): string[] {
  const result: string[] = [];
  for (let y = 0; y < height; y++) {
    const raw = rows?.[y] ?? "";
    if (raw.length === width) {
      result.push(raw);
    } else if (raw.length > width) {
      result.push(raw.slice(0, width));
    } else {
      result.push(raw + ".".repeat(width - raw.length));
    }
  }
  return result;
}

function clonePalette(input: Readonly<Record<string, string>> | undefined): Record<string, string> {
  const src = input && Object.keys(input).length > 0 ? input : DEFAULT_FREEDRAW_PALETTE;
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(src)) {
    const ch = normalizeChar(k);
    if (ch !== ".") {
      out[ch] = safeCssHex(v);
    }
  }
  if (Object.keys(out).length === 0) {
    return { ...DEFAULT_FREEDRAW_PALETTE };
  }
  return out;
}

function bresenhamLine(x0: number, y0: number, x1: number, y1: number): GridPoint[] {
  const pts: GridPoint[] = [];
  let cx = Math.floor(x0);
  let cy = Math.floor(y0);
  const tx = Math.floor(x1);
  const ty = Math.floor(y1);
  const dx = Math.abs(tx - cx);
  const dy = Math.abs(ty - cy);
  const sx = cx < tx ? 1 : -1;
  const sy = cy < ty ? 1 : -1;
  let err = dx - dy;

  for (let guard = 0; guard < 2048; guard++) {
    pts.push({ x: cx, y: cy });
    if (cx === tx && cy === ty) break;
    const e2 = err * 2;
    if (e2 > -dy) {
      err -= dy;
      cx += sx;
    }
    if (e2 < dx) {
      err += dx;
      cy += sy;
    }
  }
  return pts;
}

function rectPoints(x0: number, y0: number, x1: number, y1: number, filled: boolean): GridPoint[] {
  const minX = Math.min(Math.floor(x0), Math.floor(x1));
  const maxX = Math.max(Math.floor(x0), Math.floor(x1));
  const minY = Math.min(Math.floor(y0), Math.floor(y1));
  const maxY = Math.max(Math.floor(y0), Math.floor(y1));
  const pts: GridPoint[] = [];

  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      if (filled || x === minX || x === maxX || y === minY || y === maxY) {
        pts.push({ x, y });
      }
    }
  }
  return pts;
}

function setRowChar(row: string, x: number, ch: string): string {
  return row.slice(0, x) + ch + row.slice(x + 1);
}

export function createFreeDrawStudio(
  options: FreeDrawStudioOptions = {},
): FreeDrawStudioController {
  const inferredH =
    options.initialGrid && options.initialGrid.length > 0
      ? options.initialGrid.length
      : DEFAULT_GRID_DIM;
  const inferredW =
    options.initialGrid && options.initialGrid.length > 0
      ? Math.max(1, ...options.initialGrid.map((row) => row.length))
      : DEFAULT_GRID_DIM;

  let width = clampDim(options.width, inferredW);
  let height = clampDim(options.height, inferredH);
  let grid: string[] = normalizeGridRows(options.initialGrid, width, height);
  let palette: Record<string, string> = clonePalette(options.palette);
  let activeKey: string = Object.keys(palette)[0] ?? "W";
  let tool: FreeDrawTool = "pen";
  let mirrorX = false;
  let mirrorY = false;
  let showGrid = true;

  const undoStack: HistoryEntry[] = [];
  const redoStack: HistoryEntry[] = [];

  // Mounted DOM state
  let mountedDoc: Document | null = options.doc ?? null;
  let rootEl: HTMLDivElement | null = null;
  let canvasEl: HTMLCanvasElement | null = null;
  let ctx: CanvasRenderingContext2D | null = null;
  let paletteEl: HTMLDivElement | null = null;
  let probeEl: HTMLDivElement | null = null;
  let mirrorXBtn: HTMLButtonElement | null = null;
  let mirrorYBtn: HTMLButtonElement | null = null;
  let gridBtn: HTMLButtonElement | null = null;
  let undoBtn: HTMLButtonElement | null = null;
  let redoBtn: HTMLButtonElement | null = null;
  const toolButtons = new Map<FreeDrawTool, HTMLButtonElement>();
  const domCleanups: (() => void)[] = [];

  // Pointer interaction state
  let isPointerDown = false;
  let strokePushed = false;
  let lastPointerCell: GridPoint | null = null;
  let shapeStartCell: GridPoint | null = null;
  let shapeHoverCell: GridPoint | null = null;
  let cellScale = 10;

  const notifyChange = (): void => {
    options.onChange?.(grid.slice());
  };

  const pushHistory = (): void => {
    undoStack.push({
      width,
      height,
      grid: grid.slice(),
    });
    if (undoStack.length > MAX_HISTORY_ENTRIES) {
      undoStack.shift();
    }
    redoStack.length = 0;
  };

  const expandSymmetricPoints = (x: number, y: number): GridPoint[] => {
    const pts: GridPoint[] = [{ x, y }];
    const mx = width - 1 - x;
    const my = height - 1 - y;
    if (mirrorX) {
      pts.push({ x: mx, y });
    }
    if (mirrorY) {
      pts.push({ x, y: my });
    }
    if (mirrorX && mirrorY) {
      pts.push({ x: mx, y: my });
    }
    return pts;
  };

  const writePointsRaw = (pts: readonly GridPoint[], key: string): boolean => {
    const ch = normalizeChar(key);
    let changed = false;
    for (const pt of pts) {
      const expanded = expandSymmetricPoints(Math.floor(pt.x), Math.floor(pt.y));
      for (const p of expanded) {
        if (p.x < 0 || p.x >= width || p.y < 0 || p.y >= height) continue;
        const row = grid[p.y];
        if (row !== undefined && row[p.x] !== ch) {
          grid[p.y] = setRowChar(row, p.x, ch);
          changed = true;
        }
      }
    }
    return changed;
  };

  const wouldPointsChange = (pts: readonly GridPoint[], key: string): boolean => {
    const ch = normalizeChar(key);
    for (const pt of pts) {
      const expanded = expandSymmetricPoints(Math.floor(pt.x), Math.floor(pt.y));
      for (const p of expanded) {
        if (p.x < 0 || p.x >= width || p.y < 0 || p.y >= height) continue;
        const row = grid[p.y];
        if (row !== undefined && row[p.x] !== ch) {
          return true;
        }
      }
    }
    return false;
  };

  const getPaintKey = (): string => (tool === "eraser" ? "." : activeKey);

  const syncToolbarUi = (): void => {
    for (const [id, btn] of toolButtons) {
      btn.classList.toggle("active", id === tool);
    }
    if (mirrorXBtn) {
      mirrorXBtn.classList.toggle("active", mirrorX);
      mirrorXBtn.textContent = mirrorX ? "镜像X:开" : "镜像X:关";
    }
    if (mirrorYBtn) {
      mirrorYBtn.classList.toggle("active", mirrorY);
      mirrorYBtn.textContent = mirrorY ? "镜像Y:开" : "镜像Y:关";
    }
    if (gridBtn) {
      gridBtn.classList.toggle("active", showGrid);
    }
    if (undoBtn) {
      undoBtn.disabled = undoStack.length === 0;
    }
    if (redoBtn) {
      redoBtn.disabled = redoStack.length === 0;
    }
  };

  const syncPaletteUi = (): void => {
    if (!paletteEl || !mountedDoc) return;
    paletteEl.replaceChildren();
    for (const [k, hex] of Object.entries(palette)) {
      const btn = mountedDoc.createElement("button");
      btn.type = "button";
      btn.className = k === activeKey ? "mvu-fd-swatch active" : "mvu-fd-swatch";
      btn.title = `${k}: ${hex}`;

      const dot = mountedDoc.createElement("span");
      dot.className = "mvu-fd-swatch-dot";
      dot.style.backgroundColor = safeCssHex(hex);

      const label = mountedDoc.createElement("span");
      label.textContent = k;

      btn.appendChild(dot);
      btn.appendChild(label);

      btn.addEventListener("click", () => {
        setActiveKey(k);
        if (tool === "eraser") {
          setTool("pen");
        }
      });

      paletteEl.appendChild(btn);
    }
  };

  const updateProbeText = (cell: GridPoint | null): void => {
    if (!probeEl) return;
    const coord = cell ? `(${cell.x}, ${cell.y})` : "(-, -)";
    probeEl.textContent = `画布 ${width}×${height} · 工具:${tool} · 色阶:${activeKey} · 坐标:${coord}`;
  };

  const render = (): void => {
    if (!canvasEl || !ctx) return;
    const maxDim = Math.max(width, height, 1);
    cellScale = Math.max(4, Math.min(20, Math.floor(320 / maxDim)));
    const cw = width * cellScale;
    const ch = height * cellScale;
    if (canvasEl.width !== cw || canvasEl.height !== ch) {
      canvasEl.width = cw;
      canvasEl.height = ch;
    }

    ctx.clearRect(0, 0, cw, ch);
    ctx.imageSmoothingEnabled = false;

    for (let y = 0; y < height; y++) {
      const row = grid[y] ?? "";
      for (let x = 0; x < width; x++) {
        const key = row[x] ?? ".";
        if (key === ".") continue;
        const hex = palette[key];
        if (!hex) continue;
        ctx.fillStyle = hex;
        ctx.fillRect(x * cellScale, y * cellScale, cellScale, cellScale);
      }
    }

    // Live shape preview for line / rect drag
    if (isPointerDown && shapeStartCell && shapeHoverCell && (tool === "line" || tool === "rect")) {
      const previewPts =
        tool === "line"
          ? bresenhamLine(shapeStartCell.x, shapeStartCell.y, shapeHoverCell.x, shapeHoverCell.y)
          : rectPoints(
              shapeStartCell.x,
              shapeStartCell.y,
              shapeHoverCell.x,
              shapeHoverCell.y,
              false,
            );
      const previewHex = palette[activeKey] ?? "#f5d466";
      ctx.save();
      ctx.globalAlpha = 0.6;
      ctx.fillStyle = previewHex;
      for (const pt of previewPts) {
        for (const p of expandSymmetricPoints(pt.x, pt.y)) {
          if (p.x < 0 || p.x >= width || p.y < 0 || p.y >= height) continue;
          ctx.fillRect(p.x * cellScale, p.y * cellScale, cellScale, cellScale);
        }
      }
      ctx.restore();
    }

    if (showGrid && cellScale >= 6) {
      ctx.save();
      ctx.strokeStyle = "rgba(255, 240, 200, 0.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= cw; x += cellScale) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, ch);
      }
      for (let y = 0; y <= ch; y += cellScale) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(cw, y + 0.5);
      }
      ctx.stroke();
      ctx.restore();
    }
  };

  const getSnapshot = (): FreeDrawCanvasSnapshot => ({
    width,
    height,
    grid: grid.slice(),
    palette: { ...palette },
    activeKey,
    tool,
    mirrorX,
    mirrorY,
    showGrid,
    canUndo: undoStack.length > 0,
    canRedo: redoStack.length > 0,
  });

  const getGrid = (): readonly string[] => grid.slice();

  const setGrid = (
    nextGrid: readonly string[],
    nextPalette?: Readonly<Record<string, string>>,
  ): void => {
    const nextH = nextGrid.length > 0 ? clampDim(nextGrid.length, height) : height;
    const nextW =
      nextGrid.length > 0 ? clampDim(Math.max(1, ...nextGrid.map((r) => r.length)), width) : width;
    width = nextW;
    height = nextH;
    grid = normalizeGridRows(nextGrid, width, height);
    if (nextPalette) {
      palette = clonePalette(nextPalette);
      if (!palette[activeKey]) {
        activeKey = Object.keys(palette)[0] ?? "W";
      }
    }
    undoStack.length = 0;
    redoStack.length = 0;
    syncToolbarUi();
    syncPaletteUi();
    updateProbeText(null);
    render();
  };

  const setTool = (nextTool: FreeDrawTool): void => {
    tool = nextTool;
    syncToolbarUi();
    updateProbeText(null);
  };

  const setActiveKey = (key: string): void => {
    const ch = normalizeChar(key);
    if (ch !== ".") {
      activeKey = ch;
    }
    syncPaletteUi();
    updateProbeText(null);
  };

  const setMirror = (nextMirrorX: boolean, nextMirrorY?: boolean): void => {
    mirrorX = Boolean(nextMirrorX);
    if (nextMirrorY !== undefined) {
      mirrorY = Boolean(nextMirrorY);
    }
    syncToolbarUi();
  };

  const setShowGrid = (show: boolean): void => {
    showGrid = Boolean(show);
    syncToolbarUi();
    render();
  };

  const floodFill = (x: number, y: number, targetKey?: string): number => {
    const sx = Math.floor(x);
    const sy = Math.floor(y);
    if (sx < 0 || sx >= width || sy < 0 || sy >= height) return 0;

    const fillChar = targetKey !== undefined ? normalizeChar(targetKey) : getPaintKey();
    const originChar = grid[sy]?.[sx] ?? ".";
    if (originChar === fillChar) return 0;

    pushHistory();

    const seeds = expandSymmetricPoints(sx, sy);
    const stack: GridPoint[] = [];
    const visited = new Uint8Array(width * height);
    let filledCount = 0;

    for (const seed of seeds) {
      if (seed.x < 0 || seed.x >= width || seed.y < 0 || seed.y >= height) continue;
      if ((grid[seed.y]?.[seed.x] ?? ".") !== originChar) continue;
      const idx = seed.y * width + seed.x;
      if (visited[idx] === 1) continue;
      visited[idx] = 1;
      stack.push(seed);
    }

    while (stack.length > 0) {
      const pt = stack.pop();
      if (!pt) break;
      const row = grid[pt.y];
      if (row === undefined || row[pt.x] !== originChar) continue;
      grid[pt.y] = setRowChar(row, pt.x, fillChar);
      filledCount++;

      const neighbors: readonly GridPoint[] = [
        { x: pt.x - 1, y: pt.y },
        { x: pt.x + 1, y: pt.y },
        { x: pt.x, y: pt.y - 1 },
        { x: pt.x, y: pt.y + 1 },
      ];
      for (const nb of neighbors) {
        if (nb.x < 0 || nb.x >= width || nb.y < 0 || nb.y >= height) continue;
        const nIdx = nb.y * width + nb.x;
        if (visited[nIdx] === 1) continue;
        if ((grid[nb.y]?.[nb.x] ?? ".") === originChar) {
          visited[nIdx] = 1;
          stack.push(nb);
        }
      }
    }

    if (filledCount > 0) {
      notifyChange();
      syncToolbarUi();
      render();
    }
    return filledCount;
  };

  const applyPoint = (x: number, y: number): void => {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    if (ix < 0 || ix >= width || iy < 0 || iy >= height) return;

    if (tool === "eyedropper") {
      const picked = grid[iy]?.[ix] ?? ".";
      if (picked !== ".") {
        setActiveKey(picked);
      }
      return;
    }

    if (tool === "fill") {
      floodFill(ix, iy);
      return;
    }

    const paintKey = getPaintKey();
    const pt: readonly GridPoint[] = [{ x: ix, y: iy }];
    if (!wouldPointsChange(pt, paintKey)) return;
    pushHistory();
    if (writePointsRaw(pt, paintKey)) {
      notifyChange();
      syncToolbarUi();
      render();
    }
  };

  const applyLine = (x0: number, y0: number, x1: number, y1: number): void => {
    const pts = bresenhamLine(x0, y0, x1, y1);
    const paintKey = getPaintKey();
    if (!wouldPointsChange(pts, paintKey)) return;
    pushHistory();
    if (writePointsRaw(pts, paintKey)) {
      notifyChange();
      syncToolbarUi();
      render();
    }
  };

  const applyRect = (x0: number, y0: number, x1: number, y1: number, filled = false): void => {
    const pts = rectPoints(x0, y0, x1, y1, filled);
    const paintKey = getPaintKey();
    if (!wouldPointsChange(pts, paintKey)) return;
    pushHistory();
    if (writePointsRaw(pts, paintKey)) {
      notifyChange();
      syncToolbarUi();
      render();
    }
  };

  const clear = (): void => {
    const emptyRow = ".".repeat(width);
    const alreadyClear = grid.every((row) => row === emptyRow);
    if (alreadyClear) return;
    pushHistory();
    grid = Array.from({ length: height }, () => emptyRow);
    notifyChange();
    syncToolbarUi();
    render();
  };

  const resize = (newW: number, newH: number): void => {
    const nextW = clampDim(newW, width);
    const nextH = clampDim(newH, height);
    if (nextW === width && nextH === height) return;
    pushHistory();
    width = nextW;
    height = nextH;
    grid = normalizeGridRows(grid, width, height);
    notifyChange();
    syncToolbarUi();
    updateProbeText(null);
    render();
  };

  const undo = (): boolean => {
    const prev = undoStack.pop();
    if (!prev) return false;
    redoStack.push({
      width,
      height,
      grid: grid.slice(),
    });
    if (redoStack.length > MAX_HISTORY_ENTRIES) {
      redoStack.shift();
    }
    width = prev.width;
    height = prev.height;
    grid = prev.grid.slice();
    notifyChange();
    syncToolbarUi();
    updateProbeText(null);
    render();
    return true;
  };

  const redo = (): boolean => {
    const next = redoStack.pop();
    if (!next) return false;
    undoStack.push({
      width,
      height,
      grid: grid.slice(),
    });
    if (undoStack.length > MAX_HISTORY_ENTRIES) {
      undoStack.shift();
    }
    width = next.width;
    height = next.height;
    grid = next.grid.slice();
    notifyChange();
    syncToolbarUi();
    updateProbeText(null);
    render();
    return true;
  };

  const clientToCell = (clientX: number, clientY: number): GridPoint | null => {
    if (!canvasEl) return null;
    const rect = canvasEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const cx = Math.floor(((clientX - rect.left) / rect.width) * width);
    const cy = Math.floor(((clientY - rect.top) / rect.height) * height);
    if (cx < 0 || cx >= width || cy < 0 || cy >= height) return null;
    return { x: cx, y: cy };
  };

  const unmountDom = (): void => {
    for (const fn of domCleanups) {
      fn();
    }
    domCleanups.length = 0;
    toolButtons.clear();

    if (canvasEl) {
      canvasEl.width = 0;
      canvasEl.height = 0;
    }
    if (rootEl && rootEl.parentNode) {
      rootEl.parentNode.removeChild(rootEl);
    }

    rootEl = null;
    canvasEl = null;
    ctx = null;
    paletteEl = null;
    probeEl = null;
    mirrorXBtn = null;
    mirrorYBtn = null;
    gridBtn = null;
    undoBtn = null;
    redoBtn = null;
    isPointerDown = false;
    strokePushed = false;
    lastPointerCell = null;
    shapeStartCell = null;
    shapeHoverCell = null;
  };

  const mount = (container: HTMLElement): void => {
    unmountDom();
    const doc = options.doc ?? container.ownerDocument;
    mountedDoc = doc;

    const root = doc.createElement("div");
    root.className = "mvu-fd-root";
    rootEl = root;

    const toolbar = doc.createElement("div");
    toolbar.className = "mvu-fd-toolbar";

    for (const item of TOOL_LABELS) {
      const btn = doc.createElement("button");
      btn.type = "button";
      btn.className = "mvu-ws-btn";
      btn.setAttribute("data-fd-tool", item.id);
      btn.textContent = item.label;
      const onClick = (): void => {
        setTool(item.id);
      };
      btn.addEventListener("click", onClick);
      domCleanups.push(() => btn.removeEventListener("click", onClick));
      toolButtons.set(item.id, btn);
      toolbar.appendChild(btn);
    }

    mirrorXBtn = doc.createElement("button");
    mirrorXBtn.type = "button";
    mirrorXBtn.className = "mvu-ws-btn";
    const onMirrorX = (): void => setMirror(!mirrorX, mirrorY);
    mirrorXBtn.addEventListener("click", onMirrorX);
    domCleanups.push(() => mirrorXBtn?.removeEventListener("click", onMirrorX));
    toolbar.appendChild(mirrorXBtn);

    mirrorYBtn = doc.createElement("button");
    mirrorYBtn.type = "button";
    mirrorYBtn.className = "mvu-ws-btn";
    const onMirrorY = (): void => setMirror(mirrorX, !mirrorY);
    mirrorYBtn.addEventListener("click", onMirrorY);
    domCleanups.push(() => mirrorYBtn?.removeEventListener("click", onMirrorY));
    toolbar.appendChild(mirrorYBtn);

    gridBtn = doc.createElement("button");
    gridBtn.type = "button";
    gridBtn.className = "mvu-ws-btn";
    gridBtn.textContent = "网格";
    const onToggleGrid = (): void => setShowGrid(!showGrid);
    gridBtn.addEventListener("click", onToggleGrid);
    domCleanups.push(() => gridBtn?.removeEventListener("click", onToggleGrid));
    toolbar.appendChild(gridBtn);

    undoBtn = doc.createElement("button");
    undoBtn.type = "button";
    undoBtn.className = "mvu-ws-btn";
    undoBtn.textContent = "撤销";
    const onUndo = (): void => {
      undo();
    };
    undoBtn.addEventListener("click", onUndo);
    domCleanups.push(() => undoBtn?.removeEventListener("click", onUndo));
    toolbar.appendChild(undoBtn);

    redoBtn = doc.createElement("button");
    redoBtn.type = "button";
    redoBtn.className = "mvu-ws-btn";
    redoBtn.textContent = "重做";
    const onRedo = (): void => {
      redo();
    };
    redoBtn.addEventListener("click", onRedo);
    domCleanups.push(() => redoBtn?.removeEventListener("click", onRedo));
    toolbar.appendChild(redoBtn);

    const clearBtn = doc.createElement("button");
    clearBtn.type = "button";
    clearBtn.className = "mvu-ws-btn danger";
    clearBtn.textContent = "清空";
    const onClear = (): void => clear();
    clearBtn.addEventListener("click", onClear);
    domCleanups.push(() => clearBtn.removeEventListener("click", onClear));
    toolbar.appendChild(clearBtn);

    const boardWrap = doc.createElement("div");
    boardWrap.className = "mvu-fd-board";

    const canvas = doc.createElement("canvas");
    canvas.className = "mvu-fd-canvas";
    canvasEl = canvas;
    ctx = canvas.getContext("2d");
    boardWrap.appendChild(canvas);

    probeEl = doc.createElement("div");
    probeEl.className = "mvu-fd-probe";

    paletteEl = doc.createElement("div");
    paletteEl.className = "mvu-fd-palette";

    const onPointerDown = (ev: PointerEvent): void => {
      const cell = clientToCell(ev.clientX, ev.clientY);
      if (!cell) return;
      if (typeof canvas.setPointerCapture === "function") {
        try {
          canvas.setPointerCapture(ev.pointerId);
        } catch {
          // Pointer capture may not be supported for synthetic events
        }
      }
      isPointerDown = true;
      strokePushed = false;
      lastPointerCell = cell;
      updateProbeText(cell);

      if (tool === "eyedropper") {
        applyPoint(cell.x, cell.y);
      } else if (tool === "fill") {
        floodFill(cell.x, cell.y);
      } else if (tool === "line" || tool === "rect") {
        shapeStartCell = cell;
        shapeHoverCell = cell;
        render();
      } else {
        const paintKey = getPaintKey();
        const pt: readonly GridPoint[] = [cell];
        if (wouldPointsChange(pt, paintKey)) {
          pushHistory();
          strokePushed = true;
          if (writePointsRaw(pt, paintKey)) {
            notifyChange();
            syncToolbarUi();
            render();
          }
        }
      }
    };

    const onPointerMove = (ev: PointerEvent): void => {
      const cell = clientToCell(ev.clientX, ev.clientY);
      updateProbeText(cell);
      if (!isPointerDown || !cell) return;

      if (tool === "line" || tool === "rect") {
        shapeHoverCell = cell;
        render();
        return;
      }

      if (tool === "pen" || tool === "eraser") {
        const from = lastPointerCell ?? cell;
        const pts = bresenhamLine(from.x, from.y, cell.x, cell.y);
        lastPointerCell = cell;
        const paintKey = getPaintKey();
        if (!wouldPointsChange(pts, paintKey)) return;
        if (!strokePushed) {
          pushHistory();
          strokePushed = true;
        }
        if (writePointsRaw(pts, paintKey)) {
          notifyChange();
          syncToolbarUi();
          render();
        }
      }
    };

    const onPointerUp = (ev: PointerEvent): void => {
      if (!isPointerDown) return;
      if ((tool === "line" || tool === "rect") && shapeStartCell) {
        const endCell = clientToCell(ev.clientX, ev.clientY) ?? shapeHoverCell ?? shapeStartCell;
        if (tool === "line") {
          applyLine(shapeStartCell.x, shapeStartCell.y, endCell.x, endCell.y);
        } else {
          applyRect(shapeStartCell.x, shapeStartCell.y, endCell.x, endCell.y, false);
        }
      }
      isPointerDown = false;
      strokePushed = false;
      lastPointerCell = null;
      shapeStartCell = null;
      shapeHoverCell = null;
      render();
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    domCleanups.push(() => {
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
    });

    const view = doc.defaultView;
    if (view) {
      view.addEventListener("pointerup", onPointerUp);
      domCleanups.push(() => view.removeEventListener("pointerup", onPointerUp));
    }

    root.appendChild(toolbar);
    root.appendChild(boardWrap);
    root.appendChild(probeEl);
    root.appendChild(paletteEl);
    container.appendChild(root);

    syncToolbarUi();
    syncPaletteUi();
    updateProbeText(null);
    render();
  };

  const destroy = (): void => {
    unmountDom();
    undoStack.length = 0;
    redoStack.length = 0;
    mountedDoc = null;
  };

  return {
    mount,
    getSnapshot,
    getGrid,
    setGrid,
    setTool,
    setActiveKey,
    setMirror,
    setShowGrid,
    applyPoint,
    applyLine,
    applyRect,
    floodFill,
    clear,
    resize,
    undo,
    redo,
    render,
    destroy,
  };
}
