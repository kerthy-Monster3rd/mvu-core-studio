import type {
  CqPixelRenderer,
  CqRig,
  FaceSlot,
  Hd2dPalette,
  HeadBaseSlot,
  NormalizedWorldPackV2,
  OutlineMode,
  PainterConfig,
  PainterCreationMode,
  PainterSubMode,
  PartLib,
  PoseSlot,
  ReservedSlotsStore,
  ToneKey,
  WorldAdapterRegistry,
} from "@mvu/pixel-core";
import type {
  FreeDrawStudioController,
  FreeDrawStudioOptions,
  StudioDialogApi,
  StudioSpriteBankAdapter,
  StudioWorldPackStoreAdapter,
  WorkshopShellController,
  WorkshopShellOptions,
  WorkshopTabId,
} from "./types.js";

export const WORKSHOP_SHELL_VER = "2.0.0-studio-paint-ts";

export const ALL_TABS: readonly { readonly id: WorkshopTabId; readonly label: string }[] =
  Object.freeze([
    { id: "char", label: "角色与1D" },
    { id: "part", label: "部件库" },
    { id: "worldpack", label: "秘宝包" },
    { id: "freedraw", label: "像素画板" },
    { id: "img2rig", label: "参考图转Rig" },
    { id: "subapi", label: "AI画师" },
    { id: "stage", label: "舞台预览" },
  ]);

export const OUTLINE_MODES: readonly OutlineMode[] = Object.freeze([
  "none",
  "cq02",
  "px1",
  "selout",
  "rim",
]);

export const TONE_KEYS: readonly ToneKey[] = Object.freeze([
  "GOLD",
  "RED",
  "CYAN",
  "GREEN",
  "VIOLET",
]);

export const FALLBACK_DRAW_PALETTE: Readonly<Record<string, string>> = Object.freeze({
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

export type WorkshopStatusTone = "info" | "ok" | "warn" | "err";

export interface WorkshopShellState {
  disposed: boolean;
  activeTab: WorkshopTabId;
  currentRig: CqRig;
  activeRigName: string;
  activeLayerIndex: number;
  lastSemantic1D: string;
  lastStatusMessage: string;
  stageAnimPreset: "idle" | "float" | "none";
  stagePlaying: boolean;
  stageTheaterText: string;
  pendingImgRig: CqRig | null;
  pendingSubRig: CqRig | null;
  bpHeadBase: HeadBaseSlot;
  bpFaceSlot: FaceSlot;
  bpPoseState: PoseSlot;
  bpToneKey: ToneKey;
  subCreationMode: PainterCreationMode;
  subSubMode: PainterSubMode;
  subPromptText: string;
  readonly subExtraPrompt: string;
  subBusy: boolean;
  activeWorldPackId: string | null;
  rafId: number;
  rafStartMs: number;
}

export interface WorkshopShellDomRefs {
  statusBarEl: HTMLElement | null;
  charPreviewCanvas: HTMLCanvasElement | null;
  stagePreviewCanvas: HTMLCanvasElement | null;
  semanticTextarea: HTMLTextAreaElement | null;
  charInfoEl: HTMLElement | null;
  spriteListHost: HTMLElement | null;
  partListHost: HTMLElement | null;
  worldPackHost: HTMLElement | null;
  freeDrawLayerSel: HTMLSelectElement | null;
  imgPreviewCanvas: HTMLCanvasElement | null;
  imgStatsEl: HTMLElement | null;
  subPreviewCanvas: HTMLCanvasElement | null;
  subStatsEl: HTMLElement | null;
  subPromptPreviewEl: HTMLElement | null;
}

export interface WorkshopTabContext {
  readonly options: WorkshopShellOptions;
  readonly activePalette: Hd2dPalette;
  readonly worldAdapters: WorldAdapterRegistry;
  readonly spriteBank: StudioSpriteBankAdapter;
  readonly worldPackStore: StudioWorldPackStoreAdapter;
  readonly partLib: PartLib;
  readonly renderer: CqPixelRenderer;
  readonly reservedSlots: ReservedSlotsStore;
  readonly painterConfig: PainterConfig;
  readonly freeDraw: FreeDrawStudioController;
  readonly state: WorkshopShellState;
  readonly dom: WorkshopShellDomRefs;
  readonly domCleanups: Array<() => void>;
  readonly managedCanvases: Set<HTMLCanvasElement>;
  readonly getDialogApi: () => StudioDialogApi;
  readonly getController: () => WorkshopShellController;
  readonly setStatus: (message: string, tone?: WorkshopStatusTone) => void;
  readonly syncFreeDrawFromActiveLayer: () => void;
  readonly commitFreeDrawToActiveLayer: () => void;
  readonly syncWorldPackToRegistry: (pack: NormalizedWorldPackV2) => void;
  readonly renderStagePreview: (elapsedMs: number) => void;
  readonly stopAnimLoop: () => void;
  readonly startAnimLoopIfNeeded: () => void;
  readonly refreshPartLibUI: () => void;
  readonly refreshWorldPackUI: () => void;
  readonly refreshAllViews: () => void;
}
