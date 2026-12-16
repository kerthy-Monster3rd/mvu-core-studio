import type { ConcurrencyTokenManager, KernelEngine } from "@mvu/kernel";
import { applySwipeStateUpdate } from "@mvu/kernel";
import type {
  CustomViewRenderer,
  DslRouteHandler,
  MvuPluginV2,
  MvuPromptPack,
  MvuRulepackPreset,
  StageDomainProjectionAdapter,
  StageRenderer,
} from "@mvu/protocol";
import type { SubApiOrchestrator, SubApiPluginTarget } from "@mvu/subapi";
import type { CustomViewRegistry, StageRendererRegistry } from "@mvu/ui";
import type { HostStMutableState, RulepackPresetSummary } from "./types.js";

interface ProjectionAdapterAwareStageRenderer extends StageRenderer {
  readonly setProjectionAdapter?: (adapter?: StageDomainProjectionAdapter) => void;
}

export interface PresetRegistryDeps {
  readonly initialPreset: MvuRulepackPreset;
  readonly state: HostStMutableState;
  readonly tokens: ConcurrencyTokenManager;
  readonly orchestrator: SubApiOrchestrator;
  readonly kernel: KernelEngine;
  readonly pluginTargets: Map<string, SubApiPluginTarget>;
  readonly customViewRegistry: CustomViewRegistry;
  readonly stageRendererRegistry?: StageRendererRegistry;
  readonly setPromptContext: (value: string) => void;
  readonly refreshShellAndStage: () => void;
}

export interface PresetRegistryController {
  readonly getActivePreset: () => MvuRulepackPreset;
  readonly getActiveMainGmPacks: () => readonly MvuPromptPack[];
  readonly getActiveSubApiPacks: () => readonly MvuPromptPack[];
  readonly getActiveDslRoutes: () => readonly DslRouteHandler[];
  readonly getMountedPluginIds: () => readonly string[];
  readonly getMountedCustomViewIds: () => readonly string[];
  readonly mountInitialPreset: (options: {
    readonly includeDefault: boolean;
    readonly includePack: boolean;
  }) => void;
  readonly registerRulepackPreset: (preset: MvuRulepackPreset) => void;
  readonly listRulepackPresets: () => readonly RulepackPresetSummary[];
  readonly switchRulepackPreset: (presetId: string) => boolean;
  readonly mountLazyRulepackPreset: (loader: () => Promise<MvuRulepackPreset>) => Promise<string>;
  readonly untrackMountedPlugin: (pluginId: string) => void;
  readonly unloadActivePreset: () => void;
}

export function createPresetRegistry(deps: PresetRegistryDeps): PresetRegistryController {
  const {
    initialPreset,
    state,
    tokens,
    orchestrator,
    kernel,
    pluginTargets,
    customViewRegistry,
    stageRendererRegistry,
    setPromptContext,
    refreshShellAndStage,
  } = deps;

  const registeredPresets = new Map<string, MvuRulepackPreset>([[initialPreset.id, initialPreset]]);
  let activePreset: MvuRulepackPreset = initialPreset;
  let activeMainGmPacks: readonly MvuPromptPack[] = initialPreset.mainGmPromptPacks ?? [];
  let activeSubApiPacks: readonly MvuPromptPack[] = initialPreset.subApiPromptPacks ?? [];
  let activeDslRoutes: readonly DslRouteHandler[] = initialPreset.createDslRoutes?.() ?? [];

  const mountedPluginIds = new Set<string>();
  const mountedCustomViewIds = new Set<string>();
  let presetSwapSeq = 0;

  const registerPresetPluginSilent = <TState, TDelta>(
    plugin: MvuPluginV2<TState, TDelta>,
  ): void => {
    if (pluginTargets.has(plugin.id)) {
      return;
    }
    kernel.registerPlugin(plugin);
    pluginTargets.set(plugin.id, {
      id: plugin.id,
      extractionSpec: plugin.extractionSpec,
    });
    mountedPluginIds.add(plugin.id);
  };

  const registerPresetCustomViewSilent = (view: CustomViewRenderer): void => {
    if (customViewRegistry.getById(view.id)) {
      return;
    }
    customViewRegistry.register(view);
    mountedCustomViewIds.add(view.id);
  };

  const untrackMountedPlugin = (pluginId: string): void => {
    mountedPluginIds.delete(pluginId);
  };

  const unloadActivePreset = (): void => {
    orchestrator.cancelPending("preset_switched");
    tokens.advanceChatEpoch("preset_switched");

    if (state.syncStatus === "syncing_state") {
      state.syncStatus = "idle";
    }
    let floorsReset = false;
    state.floors = state.floors.map((floor) => {
      if (floor.status !== "syncing_state") {
        return floor;
      }
      floorsReset = true;
      const swipeUid = floor.activeSwipeUid ?? `${floor.turnUid}_s0`;
      const hasMatchingSwipe =
        !floor.swipes ||
        floor.swipes.length === 0 ||
        floor.swipes.some((slot) => slot.swipeUid === swipeUid);
      if (hasMatchingSwipe) {
        return applySwipeStateUpdate(floor, swipeUid, "idle", null);
      }
      return { ...floor, status: "idle", state: null };
    });
    if (floorsReset) {
      state.shellMessages = state.floors.map((f, idx) => ({
        id: `${f.turnUid}-${f.activeSwipeUid ?? idx}`,
        role: f.role,
        text: f.content,
        turnUid: f.turnUid,
        ...(f.role === "assistant" ? { status: f.status } : {}),
      }));
    }

    for (const pluginId of mountedPluginIds) {
      if (typeof kernel.unregisterPlugin === "function") {
        kernel.unregisterPlugin(pluginId);
      }
      pluginTargets.delete(pluginId);
    }
    mountedPluginIds.clear();

    for (const viewId of mountedCustomViewIds) {
      customViewRegistry.unregister(viewId);
    }
    mountedCustomViewIds.clear();

    activeDslRoutes = [];
    activeMainGmPacks = [];
    activeSubApiPacks = [];
    state.lastCues = [];
    state.lastBudgetWarning = false;
    kernel.getStagedDraftManager().discard();
    kernel.exitRealm();
    setPromptContext("");
  };

  const mountPresetInternal = (
    preset: MvuRulepackPreset,
    options: { readonly includeDefault: boolean; readonly includePack: boolean },
  ): void => {
    registeredPresets.set(preset.id, preset);
    activePreset = preset;
    activeMainGmPacks = preset.mainGmPromptPacks ?? [];
    activeSubApiPacks = preset.subApiPromptPacks ?? [];
    activeDslRoutes = preset.createDslRoutes?.() ?? [];

    if (options.includeDefault) {
      preset.registerDefaultPlugins?.(registerPresetPluginSilent);
    }
    if (options.includePack) {
      preset.registerPackPlugins(registerPresetPluginSilent);
      for (const view of preset.createCustomViews?.() ?? []) {
        registerPresetCustomViewSilent(view);
      }
    }
  };

  const mountInitialPreset = (options: {
    readonly includeDefault: boolean;
    readonly includePack: boolean;
  }): void => {
    mountPresetInternal(initialPreset, options);
  };

  const hotSwapToPreset = (preset: MvuRulepackPreset): string => {
    presetSwapSeq += 1;
    unloadActivePreset();
    mountPresetInternal(preset, { includeDefault: true, includePack: true });
    if (stageRendererRegistry) {
      const nextAdapter = preset.createStageProjectionAdapter?.();
      const stageRenderer: ProjectionAdapterAwareStageRenderer = stageRendererRegistry.getActive();
      stageRenderer.setProjectionAdapter?.(nextAdapter);
    }
    refreshShellAndStage();
    return preset.id;
  };

  const registerRulepackPreset = (preset: MvuRulepackPreset): void => {
    registeredPresets.set(preset.id, preset);
  };

  const listRulepackPresets = (): readonly RulepackPresetSummary[] =>
    [...registeredPresets.values()].map((preset) => ({
      id: preset.id,
      name: preset.name,
      ...(preset.description !== undefined ? { description: preset.description } : {}),
      active: preset.id === activePreset.id,
    }));

  const switchRulepackPreset = (presetId: string): boolean => {
    const target = registeredPresets.get(presetId);
    if (!target) {
      return false;
    }
    hotSwapToPreset(target);
    return true;
  };

  const mountLazyRulepackPreset = async (
    loader: () => Promise<MvuRulepackPreset>,
  ): Promise<string> => {
    const loadSeq = ++presetSwapSeq;
    const preset = await loader();
    if (state.disposed || loadSeq !== presetSwapSeq) {
      return activePreset.id;
    }
    return hotSwapToPreset(preset);
  };

  return {
    getActivePreset: () => activePreset,
    getActiveMainGmPacks: () => activeMainGmPacks,
    getActiveSubApiPacks: () => activeSubApiPacks,
    getActiveDslRoutes: () => activeDslRoutes,
    getMountedPluginIds: () => [...mountedPluginIds],
    getMountedCustomViewIds: () => [...mountedCustomViewIds],
    mountInitialPreset,
    registerRulepackPreset,
    listRulepackPresets,
    switchRulepackPreset,
    mountLazyRulepackPreset,
    untrackMountedPlugin,
    unloadActivePreset,
  };
}
