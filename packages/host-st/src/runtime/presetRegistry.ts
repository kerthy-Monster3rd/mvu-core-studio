import type { ConcurrencyTokenManager, KernelEngine } from "@mvu/kernel";
import type {
  CustomViewRenderer,
  DslRouteHandler,
  MvuPluginV2,
  MvuPromptPack,
  MvuRulepackPreset,
} from "@mvu/protocol";
import type { SubApiOrchestrator, SubApiPluginTarget } from "@mvu/subapi";
import type { CustomViewRegistry } from "@mvu/ui";
import type { HostStMutableState, RulepackPresetSummary } from "./types.js";

export interface PresetRegistryDeps {
  readonly initialPreset: MvuRulepackPreset;
  readonly state: HostStMutableState;
  readonly tokens: ConcurrencyTokenManager;
  readonly orchestrator: SubApiOrchestrator;
  readonly kernel: KernelEngine;
  readonly pluginTargets: Map<string, SubApiPluginTarget>;
  readonly customViewRegistry: CustomViewRegistry;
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
    customViewRegistry.register(view);
    mountedCustomViewIds.add(view.id);
  };

  const unloadActivePreset = (): void => {
    orchestrator.cancelPending("preset_switched");
    tokens.advanceChatEpoch("preset_switched");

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
    unloadActivePreset();
    mountPresetInternal(preset, { includeDefault: true, includePack: true });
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
    const preset = await loader();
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
    unloadActivePreset,
  };
}
