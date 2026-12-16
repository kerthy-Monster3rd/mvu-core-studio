import { computeContentFingerprint } from "@mvu/kernel";
import type { CustomViewRenderer, FloorRecord, MvuRulepackPreset } from "@mvu/protocol";
import type { StageRendererRegistry, UiVisualPackStatus } from "@mvu/ui";
import type { MvuHostStSettings, StContext } from "../stBridge.js";
import { createStPainterFetcher } from "../stBridge.js";
import type { HostStMutableState, LazyStagePackPayload } from "./types.js";

export interface LazyVisualLoadersDeps {
  readonly state: HostStMutableState;
  readonly getActivePreset: () => MvuRulepackPreset;
  readonly getFreshContext: () => StContext;
  readonly getSettings: () => MvuHostStSettings;
  readonly runWithQuietReentrancyGuard: <T>(task: () => Promise<T>) => Promise<T>;
  readonly stageRendererRegistry: StageRendererRegistry;
  readonly registerCustomView: (renderer: CustomViewRenderer) => void;
  readonly refreshShellAndStage: () => void;
}

export interface LazyVisualState {
  readonly hd2dStageStatus: UiVisualPackStatus;
  readonly studioPaintStatus: UiVisualPackStatus;
  readonly visualNotice: string | null;
}

export interface LazyVisualLoaders {
  readonly getVisualState: () => LazyVisualState;
  readonly loadHd2dStage: () => Promise<string>;
  readonly loadStudioPaint: () => Promise<string>;
  readonly mountLazyStagePack: (loader: () => Promise<LazyStagePackPayload>) => Promise<string>;
  readonly mountLazyCustomView: (loader: () => Promise<CustomViewRenderer>) => Promise<string>;
  readonly feedLatestAssistantStoryToStage: (floors: readonly FloorRecord[]) => void;
  readonly dispose: () => void;
}

export function createLazyVisualLoaders(deps: LazyVisualLoadersDeps): LazyVisualLoaders {
  const {
    state,
    getActivePreset,
    getFreshContext,
    getSettings,
    runWithQuietReentrancyGuard,
    stageRendererRegistry,
    registerCustomView,
    refreshShellAndStage,
  } = deps;

  let hd2dStageStatus: UiVisualPackStatus = "idle";
  let studioPaintStatus: UiVisualPackStatus = "idle";
  let visualNotice: string | null = null;
  let hd2dLoadPromise: Promise<string> | null = null;
  let studioLoadPromise: Promise<string> | null = null;
  let activeStageEnqueueFromText: ((text: string) => unknown) | null = null;
  let lastIngestedStoryFingerprint = "";
  let sharedWorldAdapters:
    | ReturnType<
        typeof import("@mvu/stage-hd2d")["createHd2dStageRenderer"]
      >["suite"]["worldAdapters"]
    | undefined;

  const feedLatestAssistantStoryToStage = (floors: readonly FloorRecord[]): void => {
    if (!activeStageEnqueueFromText) return;
    const latestAssistant = [...floors]
      .reverse()
      .find((f) => f.role === "assistant" && f.content.trim().length > 0);
    if (!latestAssistant) return;
    const fp = `${latestAssistant.turnUid}:${latestAssistant.activeSwipeUid ?? ""}:${computeContentFingerprint(latestAssistant.content)}`;
    if (fp === lastIngestedStoryFingerprint) return;
    lastIngestedStoryFingerprint = fp;
    activeStageEnqueueFromText(latestAssistant.content);
  };

  const loadHd2dStage = (): Promise<string> => {
    if (state.disposed) return Promise.resolve("");
    if (hd2dLoadPromise) return hd2dLoadPromise;
    hd2dStageStatus = "loading";
    visualNotice = "正在按需加载 HD-2D 像素剧场…";
    refreshShellAndStage();

    hd2dLoadPromise = (async () => {
      try {
        const mod = await import("@mvu/stage-hd2d");
        if (state.disposed) {
          hd2dLoadPromise = null;
          return "";
        }
        const projectionAdapter = getActivePreset().createStageProjectionAdapter?.();
        const stageRenderer = mod.createHd2dStageRenderer({
          ...(sharedWorldAdapters ? { worldAdapters: sharedWorldAdapters } : {}),
          ...(projectionAdapter ? { projectionAdapter } : {}),
        });
        sharedWorldAdapters = stageRenderer.suite.worldAdapters;
        activeStageEnqueueFromText = (text) => stageRenderer.enqueueFromText(text);
        lastIngestedStoryFingerprint = "";
        const stageView = mod.createHd2dStageCustomView({
          controller: stageRenderer,
        });
        stageRendererRegistry.register(stageRenderer);
        stageRendererRegistry.setActive(stageRenderer.id);
        hd2dStageStatus = "ready";
        visualNotice = "HD-2D 像素剧场已按需就绪";
        registerCustomView(stageView);
        return stageRenderer.id;
      } catch (err) {
        hd2dLoadPromise = null;
        if (!state.disposed) {
          hd2dStageStatus = "error";
          visualNotice = `HD-2D 剧场加载失败：${err instanceof Error ? err.message : String(err)}`;
          refreshShellAndStage();
        }
        throw err;
      }
    })();
    return hd2dLoadPromise;
  };

  const loadStudioPaint = (): Promise<string> => {
    if (state.disposed) return Promise.resolve("");
    if (studioLoadPromise) return studioLoadPromise;
    studioPaintStatus = "loading";
    visualNotice = "正在按需加载 1D 像素工坊…";
    refreshShellAndStage();

    studioLoadPromise = (async () => {
      try {
        const mod = await import("@mvu/studio-paint");
        if (state.disposed) {
          studioLoadPromise = null;
          return "";
        }
        const painterFetcher = createStPainterFetcher({
          getFreshContext,
          getSettings,
          runWithQuietReentrancyGuard,
        });
        const studioView = mod.createStudioPaintCustomView({
          ...(sharedWorldAdapters ? { worldAdapters: sharedWorldAdapters } : {}),
          painterFetcher,
        });
        studioPaintStatus = "ready";
        visualNotice = "1D 像素工坊已就绪（请切至「视图」标签页打开）";
        registerCustomView(studioView);
        return studioView.id;
      } catch (err) {
        studioLoadPromise = null;
        if (!state.disposed) {
          studioPaintStatus = "error";
          visualNotice = `1D 像素工坊加载失败：${err instanceof Error ? err.message : String(err)}`;
          refreshShellAndStage();
        }
        throw err;
      }
    })();
    return studioLoadPromise;
  };

  const mountLazyStagePack = async (
    loader: () => Promise<LazyStagePackPayload>,
  ): Promise<string> => {
    if (state.disposed) return "";
    const pack = await loader();
    if (state.disposed) return "";
    stageRendererRegistry.register(pack.stageRenderer);
    stageRendererRegistry.setActive(pack.stageRenderer.id);
    if (pack.stageView) {
      registerCustomView(pack.stageView);
    } else {
      refreshShellAndStage();
    }
    return pack.stageRenderer.id;
  };

  const mountLazyCustomView = async (
    loader: () => Promise<CustomViewRenderer>,
  ): Promise<string> => {
    if (state.disposed) return "";
    const view = await loader();
    if (state.disposed) return "";
    registerCustomView(view);
    return view.id;
  };

  const dispose = (): void => {
    hd2dLoadPromise = null;
    studioLoadPromise = null;
    sharedWorldAdapters = undefined;
    activeStageEnqueueFromText = null;
    lastIngestedStoryFingerprint = "";
  };

  return {
    getVisualState: () => ({
      hd2dStageStatus,
      studioPaintStatus,
      visualNotice,
    }),
    loadHd2dStage,
    loadStudioPaint,
    mountLazyStagePack,
    mountLazyCustomView,
    feedLatestAssistantStoryToStage,
    dispose,
  };
}
