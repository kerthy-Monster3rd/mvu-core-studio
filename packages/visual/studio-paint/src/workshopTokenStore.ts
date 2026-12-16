import {
  BUILTIN_PALETTES,
  buildHumanRig,
  buildProceduralPalettes,
  cloneData,
  getGridDims,
  normalizeRig,
  normalizeWorldPack,
  readGridCell,
  type CqPixelRenderer,
  type CqRig,
  type Hd2dPalette,
  type NormalizedWorldPackV2,
  type OutlineMode,
  type PixelGrid,
  type SemanticRigLibDeps,
  type ToneKey,
} from "@mvu/pixel-core";
import type {
  StudioDialogApi,
  StudioSpriteBankAdapter,
  StudioSpriteToken,
  StudioWorldPackStoreAdapter,
} from "./types.js";
import { FALLBACK_DRAW_PALETTE, type WorkshopStatusTone } from "./workshopTypes.js";

export function getDefaultPalette(): Hd2dPalette {
  const pal = BUILTIN_PALETTES.octopath_hd2d;
  if (pal) return pal;
  const first = Object.values(BUILTIN_PALETTES)[0];
  if (!first) {
    throw new Error("BUILTIN_PALETTES is empty");
  }
  return first;
}

export function createSemanticRigLibDeps(palette: Hd2dPalette): SemanticRigLibDeps {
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
    if (!tk?.id) continue;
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
      if (!token?.id) return;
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

export function normalizeGridToStrings(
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

export function extractFlatPalette(rig: CqRig): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, entry] of Object.entries(rig.palette)) {
    if (entry && typeof entry.hex === "string" && entry.hex.startsWith("#")) {
      out[key] = entry.hex;
    }
  }
  return Object.keys(out).length > 0 ? out : { ...FALLBACK_DRAW_PALETTE };
}

export function renderRigToCanvas2D(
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

export function createFallbackDialog(
  onStatus: (msg: string, tone: WorkshopStatusTone) => void,
): StudioDialogApi {
  return {
    toast(message: string, tone: WorkshopStatusTone = "info"): void {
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

export function createSampleTestRgba(size = 24): {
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

export function makeButton(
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

export function clearElement(el: HTMLElement): void {
  while (el.firstChild) {
    el.removeChild(el.firstChild);
  }
}
