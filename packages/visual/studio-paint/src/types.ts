import type {
  CqRig,
  Hd2dPalette,
  NormalizedWorldPackV2,
  PainterConfig,
  PartStorageAdapter,
  ToneKey,
  WorldAdapterRegistry,
  WorldPackAssetEntry,
} from "@mvu/pixel-core";

export type WorkshopTabId =
  | "char"
  | "part"
  | "worldpack"
  | "freedraw"
  | "img2rig"
  | "subapi"
  | "stage";

export type FreeDrawTool = "pen" | "eraser" | "fill" | "eyedropper" | "line" | "rect";

export interface StudioDialogApi {
  readonly toast: (message: string, tone?: "info" | "ok" | "warn" | "err") => void;
  readonly alert: (title: string, message: string) => Promise<void>;
  readonly confirm: (title: string, message: string) => Promise<boolean>;
  readonly prompt: (title: string, defaultValue?: string) => Promise<string | null>;
  readonly destroy: () => void;
}

export interface StudioSpriteToken {
  readonly id: string;
  readonly name: string;
  readonly rig: CqRig;
  readonly toneKey?: ToneKey;
  readonly updatedAt: number;
}

export interface StudioSpriteBankAdapter {
  readonly listTokens: () => readonly StudioSpriteToken[];
  readonly saveToken: (token: StudioSpriteToken) => void;
  readonly removeToken: (id: string) => boolean;
}

export interface StudioWorldPackStoreAdapter {
  readonly listPacks: () => readonly NormalizedWorldPackV2[];
  readonly savePack: (pack: NormalizedWorldPackV2) => void;
  readonly removePack: (packId: string) => boolean;
}

export interface StudioStagePreviewAdapter {
  readonly previewRig?: (canvas: HTMLCanvasElement, rig: CqRig, elapsedMs: number) => boolean;
  readonly previewWorldAsset?: (
    canvas: HTMLCanvasElement,
    asset: WorldPackAssetEntry,
    elapsedMs: number
  ) => boolean;
  readonly previewTheaterText?: (
    canvas: HTMLCanvasElement,
    rawText: string,
    elapsedMs: number
  ) => boolean;
}

export interface StudioPainterFetcher {
  readonly callLlm: (
    cfg: PainterConfig,
    messages: readonly { readonly role: string; readonly content: string }[]
  ) => Promise<string>;
}

export interface FreeDrawCanvasSnapshot {
  readonly width: number;
  readonly height: number;
  readonly grid: readonly string[];
  readonly palette: Readonly<Record<string, string>>;
  readonly activeKey: string;
  readonly tool: FreeDrawTool;
  readonly mirrorX: boolean;
  readonly mirrorY: boolean;
  readonly showGrid: boolean;
  readonly canUndo: boolean;
  readonly canRedo: boolean;
}

export interface FreeDrawStudioOptions {
  readonly doc?: Document | null;
  readonly width?: number;
  readonly height?: number;
  readonly initialGrid?: readonly string[];
  readonly palette?: Readonly<Record<string, string>>;
  readonly onChange?: (grid: readonly string[]) => void;
}

export interface FreeDrawStudioController {
  readonly mount: (container: HTMLElement) => void;
  readonly getSnapshot: () => FreeDrawCanvasSnapshot;
  readonly getGrid: () => readonly string[];
  readonly setGrid: (grid: readonly string[], palette?: Readonly<Record<string, string>>) => void;
  readonly setTool: (tool: FreeDrawTool) => void;
  readonly setActiveKey: (key: string) => void;
  readonly setMirror: (mirrorX: boolean, mirrorY?: boolean) => void;
  readonly setShowGrid: (show: boolean) => void;
  readonly applyPoint: (x: number, y: number) => void;
  readonly applyLine: (x0: number, y0: number, x1: number, y1: number) => void;
  readonly applyRect: (x0: number, y0: number, x1: number, y1: number, filled?: boolean) => void;
  readonly floodFill: (x: number, y: number, targetKey?: string) => number;
  readonly clear: () => void;
  readonly resize: (newW: number, newH: number) => void;
  readonly undo: () => boolean;
  readonly redo: () => boolean;
  readonly render: () => void;
  readonly destroy: () => void;
}

export interface WorkshopShellOptions {
  readonly doc?: Document | null;
  readonly worldAdapters?: WorldAdapterRegistry;
  readonly palette?: Hd2dPalette;
  readonly partStorage?: PartStorageAdapter;
  readonly spriteBank?: StudioSpriteBankAdapter;
  readonly worldPackStore?: StudioWorldPackStoreAdapter;
  readonly stagePreview?: StudioStagePreviewAdapter;
  readonly painterFetcher?: StudioPainterFetcher;
  readonly initialTab?: WorkshopTabId;
  readonly onClose?: () => void;
}

export interface WorkshopStateSummary {
  readonly activeTab: WorkshopTabId;
  readonly activeRigName: string;
  readonly activeLayerIndex: number;
  readonly layerCount: number;
  readonly spriteTokenCount: number;
  readonly worldPackCount: number;
  readonly semantic1DLength: number;
}

export interface WorkshopShellController {
  readonly mount: (container: HTMLElement) => () => void;
  readonly getStateSummary: () => WorkshopStateSummary;
  readonly setActiveTab: (tab: WorkshopTabId) => void;
  readonly getCurrentRig: () => CqRig;
  readonly setCurrentRig: (rig: CqRig, name?: string) => void;
  readonly exportSemantic1D: () => string;
  readonly importSemantic1D: (code: string) => { readonly ok: boolean; readonly error?: string };
  readonly saveCurrentToSpriteBank: (name?: string) => StudioSpriteToken;
  readonly runMockAiPaint: (prompt: string) => {
    readonly ok: boolean;
    readonly rig?: CqRig;
    readonly message: string;
  };
  readonly getFreeDraw: () => FreeDrawStudioController;
  readonly dispose: () => void;
}
