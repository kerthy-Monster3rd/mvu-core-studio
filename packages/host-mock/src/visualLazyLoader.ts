import type {
  CustomViewRenderer,
  StageDomainProjectionAdapter,
  StageRenderer,
} from "@mvu/protocol";

export type LazyVisualPackStatus = "idle" | "loading" | "ready" | "error";

export interface LoadHd2dStagePackOptions {
  readonly projectionAdapter?: StageDomainProjectionAdapter;
}

export interface LoadedHd2dStagePack {
  readonly stageRenderer: StageRenderer;
  readonly stageView: CustomViewRenderer;
}

export interface LoadedStudioPaintPack {
  readonly studioView: CustomViewRenderer;
}

export interface VisualLazyState {
  readonly stageStatus: LazyVisualPackStatus;
  readonly studioStatus: LazyVisualPackStatus;
  readonly notice: string | null;
}

/**
 * Dynamically imports @mvu/stage-hd2d in a separate Vite code-split chunk
 * and instantiates both the frozen V1 StageRenderer and V2 CustomViewRenderer.
 */
export async function loadHd2dStagePack(
  options?: LoadHd2dStagePackOptions,
): Promise<LoadedHd2dStagePack> {
  const mod = await import("@mvu/stage-hd2d");
  const stageRenderer = mod.createHd2dStageRenderer(
    options?.projectionAdapter ? { projectionAdapter: options.projectionAdapter } : undefined,
  );
  const stageView = mod.createHd2dStageCustomView({
    controller: stageRenderer,
  });
  return { stageRenderer, stageView };
}

/**
 * Dynamically imports @mvu/studio-paint in a separate Vite code-split chunk
 * and instantiates the V2 CustomViewRenderer (drawer_tab slot).
 */
export async function loadStudioPaintPack(): Promise<LoadedStudioPaintPack> {
  const mod = await import("@mvu/studio-paint");
  const studioView = mod.createStudioPaintCustomView();
  return { studioView };
}

export interface VisualLazyManager {
  readonly getState: () => VisualLazyState;
  readonly ensureHd2dStage: (options?: LoadHd2dStagePackOptions) => Promise<LoadedHd2dStagePack>;
  readonly ensureStudioPaint: () => Promise<LoadedStudioPaintPack>;
}

export function createVisualLazyManager(
  onStateChange?: (state: VisualLazyState) => void,
  defaultOptions?: LoadHd2dStagePackOptions,
): VisualLazyManager {
  let stageStatus: LazyVisualPackStatus = "idle";
  let studioStatus: LazyVisualPackStatus = "idle";
  let notice: string | null = null;
  let stagePromise: Promise<LoadedHd2dStagePack> | null = null;
  let studioPromise: Promise<LoadedStudioPaintPack> | null = null;

  const getState = (): VisualLazyState => ({
    stageStatus,
    studioStatus,
    notice,
  });

  const emit = (): void => {
    onStateChange?.(getState());
  };

  const ensureHd2dStage = (options?: LoadHd2dStagePackOptions): Promise<LoadedHd2dStagePack> => {
    if (stagePromise) return stagePromise;
    stageStatus = "loading";
    notice = "正在按需加载 @mvu/stage-hd2d…";
    emit();
    stagePromise = loadHd2dStagePack(options ?? defaultOptions)
      .then((pack) => {
        stageStatus = "ready";
        notice = `HD-2D 像素剧场已挂载 (${pack.stageRenderer.id})`;
        emit();
        return pack;
      })
      .catch((err: unknown) => {
        stagePromise = null;
        stageStatus = "error";
        notice = `HD-2D 剧场加载失败：${err instanceof Error ? err.message : String(err)}`;
        emit();
        throw err;
      });
    return stagePromise;
  };

  const ensureStudioPaint = (): Promise<LoadedStudioPaintPack> => {
    if (studioPromise) return studioPromise;
    studioStatus = "loading";
    notice = "正在按需加载 @mvu/studio-paint…";
    emit();
    studioPromise = loadStudioPaintPack()
      .then((pack) => {
        studioStatus = "ready";
        notice = `1D 像素工坊已挂载 (${pack.studioView.id})`;
        emit();
        return pack;
      })
      .catch((err: unknown) => {
        studioPromise = null;
        studioStatus = "error";
        notice = `1D 像素工坊加载失败：${err instanceof Error ? err.message : String(err)}`;
        emit();
        throw err;
      });
    return studioPromise;
  };

  return {
    getState,
    ensureHd2dStage,
    ensureStudioPaint,
  };
}
