import type {
  FreeDrawCanvasSnapshot,
  FreeDrawStudioController,
  FreeDrawStudioOptions,
  FreeDrawTool,
} from "./types.js";
import { normalizeGridToStrings } from "./workshopTokenStore.js";
import { FALLBACK_DRAW_PALETTE } from "./workshopTypes.js";

export function createFallbackFreeDrawController(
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
