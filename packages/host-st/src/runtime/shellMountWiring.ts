import type { DispatchActionResult, KernelEngine } from "@mvu/kernel";
import type {
  CustomViewRenderer,
  DeclarativePanelSpec,
  PluginCircuitState,
  RealmStateSlot,
} from "@mvu/protocol";
import type { SubApiDiagnosticsBuffer } from "@mvu/subapi";
import type {
  CustomViewRegistry,
  MountedShadowShell,
  StageRendererRegistry,
  UiModuleToggleItem,
} from "@mvu/ui";
import { createCustomViewBridge, mountMvuShadowShell } from "@mvu/ui";
import type { MvuHostStSettings, StContext } from "../stBridge.js";
import { listStConnectionProfiles, resolveActiveCharacterKey } from "../stBridge.js";
import type { StNativeFloorRenderer } from "../stFloorMount.js";
import type { LazyVisualLoaders } from "./lazyVisualLoaders.js";
import type { PresetRegistryController } from "./presetRegistry.js";
import type { HostStMutableState, HostStSyncOutcome, LatestCommittedContext } from "./types.js";

export interface ShellMountWiringDeps {
  readonly state: HostStMutableState;
  readonly getFreshContext: () => StContext;
  readonly getSettings: () => MvuHostStSettings;
  readonly updateSettings: (patch: Partial<MvuHostStSettings>) => MvuHostStSettings;
  readonly kernel: KernelEngine;
  readonly diagnostics: SubApiDiagnosticsBuffer;
  readonly stageRendererRegistry: StageRendererRegistry;
  readonly customViewRegistry: CustomViewRegistry;
  readonly floorRenderer: StNativeFloorRenderer;
  readonly getPresetRegistry: () => PresetRegistryController;
  readonly getLazyVisualLoaders: () => LazyVisualLoaders;
  readonly getLatestCommittedContext: () => LatestCommittedContext;
  readonly getActiveSummary: () => string;
  readonly getPluginSummariesMap: () => Readonly<Record<string, string>>;
  readonly getCircuitStateList: () => readonly PluginCircuitState[];
  readonly getModuleToggleItems: () => readonly UiModuleToggleItem[];
  readonly buildDeclarativePanels: () => readonly DeclarativePanelSpec[];
  readonly dispatchAction: (
    pluginId: string,
    actionType: string,
    params?: Readonly<Record<string, unknown>>,
  ) => DispatchActionResult;
  readonly createDynamicRealm: (name: string, rulesPrompt?: string) => RealmStateSlot;
  readonly recompileCurrentFloor: (overrideHint?: string) => Promise<HostStSyncOutcome | null>;
  readonly retryFailedFloor: (turnUid: string) => Promise<HostStSyncOutcome | null>;
}

export interface ShellMountWiring {
  readonly refreshShellAndStage: () => void;
  readonly mountShell: (mountTarget: HTMLElement, initialCtx: StContext) => MountedShadowShell;
}

export function createShellMountWiring(deps: ShellMountWiringDeps): ShellMountWiring {
  const {
    state,
    getFreshContext,
    getSettings,
    updateSettings,
    kernel,
    diagnostics,
    stageRendererRegistry,
    customViewRegistry,
    floorRenderer,
    getPresetRegistry,
    getLazyVisualLoaders,
    getLatestCommittedContext,
    getActiveSummary,
    getPluginSummariesMap,
    getCircuitStateList,
    getModuleToggleItems,
    buildDeclarativePanels,
    dispatchAction,
    createDynamicRealm,
    recompileCurrentFloor,
    retryFailedFloor,
  } = deps;

  const getActiveStateSnapshot = (): Readonly<Record<string, unknown>> | null => {
    const draft = kernel.getStagedDraftManager().getDraft();
    if (draft) return draft.draftNamespaces;
    return getLatestCommittedContext().envelope?.namespaces ?? null;
  };

  const createShellCustomViewBridge = (renderer: CustomViewRenderer) =>
    createCustomViewBridge({
      pluginId: renderer.pluginId,
      slot: renderer.slot,
      getSnapshot: () => {
        const draft = kernel.getStagedDraftManager().getDraft();
        if (draft) return draft.draftNamespaces;
        return getLatestCommittedContext().envelope?.namespaces ?? {};
      },
      dispatchAction: (pluginId, actionType, params) => {
        const res = dispatchAction(pluginId, actionType, params);
        return res.ok
          ? { ok: true }
          : { ok: false, reason: res.reason ?? res.failureCode ?? "DISPATCH_FAILED" };
      },
    });

  const refreshShellAndStage = (): void => {
    const summary = getActiveSummary();
    const currentSettings = getSettings();
    const freshProfiles = listStConnectionProfiles(getFreshContext());
    const visualLoaders = getLazyVisualLoaders();
    const visualState = visualLoaders.getVisualState();

    stageRendererRegistry.dispatchFrame({
      world: state.activeWorld,
      summary,
      cues: state.lastCues,
      budgetWarning: state.lastBudgetWarning,
      walNotice: state.walNotice,
    });
    visualLoaders.feedLatestAssistantStoryToStage(state.floors);

    const nativeFloorMessages: Array<{ readonly messageIndex: number; readonly content: string }> =
      [];
    for (const f of state.floors) {
      if (f.role !== "assistant") continue;
      const msgIdx = state.floorToMsgIdx.get(f.turnUid);
      if (msgIdx !== undefined) {
        nativeFloorMessages.push({ messageIndex: msgIdx, content: f.content });
      }
    }
    floorRenderer.syncFloors(nativeFloorMessages, currentSettings.theme);

    state.shell?.update({
      messages: [...state.shellMessages],
      stageSummary: summary,
      stageCues: state.lastCues,
      budgetWarning: state.lastBudgetWarning,
      syncStatus: state.syncStatus,
      pluginSummaries: getPluginSummariesMap(),
      circuitStates: getCircuitStateList(),
      diagnostics: diagnostics.list(),
      walNotice: state.walNotice,
      stateSnapshot: getActiveStateSnapshot(),
      worldbookStatus: state.worldbookStatus,
      theme: currentSettings.theme,
      subApiProfiles: freshProfiles,
      subApiProfileId: currentSettings.subApiProfileId,
      paintApiProfileId: currentSettings.paintApiProfileId,
      includePluginGmPrompts: currentSettings.includePluginGmPrompts,
      subApiPromptPacks: getPresetRegistry().getActiveSubApiPacks(),
      subApiPromptOverrides: currentSettings.subApiPromptOverrides,
      subApiCustomPrompts: currentSettings.subApiCustomPrompts,
      subApiExtraNote: currentSettings.subApiExtraNote,
      hd2dStageStatus: visualState.hd2dStageStatus,
      studioPaintStatus: visualState.studioPaintStatus,
      visualNotice: visualState.visualNotice,
      enableStructuredCards: true,
      declarativePanels: buildDeclarativePanels(),
      customViews: customViewRegistry.listAll(),
      createCustomViewBridge: createShellCustomViewBridge,
      modules: getModuleToggleItems(),
      realms: kernel.getRealmManager().listRealms(),
      activeRealmId: kernel.getActiveRealm()?.realmId ?? null,
      stagedDraft: kernel.getStagedDraftManager().getDraft(),
    });
  };

  const mountShell = (mountTarget: HTMLElement, initialCtx: StContext): MountedShadowShell => {
    const initialSettings = getSettings();
    const initialCharKey = resolveActiveCharacterKey(initialCtx);
    const initialExpanded = initialSettings.expandedByCharacter[initialCharKey] ?? false;
    const visualLoaders = getLazyVisualLoaders();
    const visualState = visualLoaders.getVisualState();

    return mountMvuShadowShell(mountTarget, {
      hostLabel: "SillyTavern · MVU Core Studio (V2)",
      credentialNotice:
        "所有凭据均由 SillyTavern ConnectionManager 原生托管，本扩展绝不落地明文 API Key。",
      initialExpanded,
      messages: state.shellMessages,
      stageSummary: getActiveSummary(),
      stageCues: state.lastCues,
      pluginSummaries: getPluginSummariesMap(),
      circuitStates: getCircuitStateList(),
      diagnostics: diagnostics.list(),
      syncStatus: state.syncStatus,
      walNotice: state.walNotice,
      theme: initialSettings.theme,
      onThemeChange: (theme) => {
        updateSettings({ theme });
        refreshShellAndStage();
      },
      subApiProfiles: listStConnectionProfiles(initialCtx),
      subApiProfileId: initialSettings.subApiProfileId,
      onSelectSubApiProfile: (profileId) => {
        updateSettings({ subApiProfileId: profileId.trim() });
        refreshShellAndStage();
      },
      paintApiProfileId: initialSettings.paintApiProfileId,
      onSelectPaintApiProfile: (profileId) => {
        updateSettings({ paintApiProfileId: profileId.trim() });
        refreshShellAndStage();
      },
      includePluginGmPrompts: initialSettings.includePluginGmPrompts,
      onToggleIncludePluginGmPrompts: (enabled) => {
        updateSettings({ includePluginGmPrompts: enabled });
        refreshShellAndStage();
      },
      subApiPromptPacks: getPresetRegistry().getActiveSubApiPacks(),
      subApiPromptOverrides: initialSettings.subApiPromptOverrides,
      onUpdatePromptOverride: (sectionId, override) => {
        const cur = getSettings();
        updateSettings({
          subApiPromptOverrides: {
            ...cur.subApiPromptOverrides,
            [sectionId]: override,
          },
        });
        refreshShellAndStage();
      },
      onResetPromptOverride: (sectionId) => {
        const cur = getSettings();
        const nextOverrides = { ...cur.subApiPromptOverrides };
        delete nextOverrides[sectionId];
        updateSettings({ subApiPromptOverrides: nextOverrides });
        refreshShellAndStage();
      },
      subApiCustomPrompts: initialSettings.subApiCustomPrompts,
      onChangeSubApiCustomPrompts: (entries) => {
        updateSettings({ subApiCustomPrompts: entries });
        refreshShellAndStage();
      },
      subApiExtraNote: initialSettings.subApiExtraNote,
      onChangeSubApiExtraNote: (note) => {
        updateSettings({ subApiExtraNote: note });
        refreshShellAndStage();
      },
      onRecompileCurrentFloor: (hint) => {
        void recompileCurrentFloor(hint);
      },
      hd2dStageStatus: visualState.hd2dStageStatus,
      studioPaintStatus: visualState.studioPaintStatus,
      visualNotice: visualState.visualNotice,
      onLoadHd2dStage: () => {
        void visualLoaders.loadHd2dStage().catch(() => {
          // handled by loader state
        });
      },
      onLoadStudioPaint: () => {
        void visualLoaders.loadStudioPaint().catch(() => {
          // handled by loader state
        });
      },
      enableStructuredCards: true,
      declarativePanels: buildDeclarativePanels(),
      customViews: customViewRegistry.listAll(),
      createCustomViewBridge: createShellCustomViewBridge,
      modules: getModuleToggleItems(),
      realms: kernel.getRealmManager().listRealms(),
      activeRealmId: kernel.getActiveRealm()?.realmId ?? null,
      stagedDraft: kernel.getStagedDraftManager().getDraft(),
      onSend: (text) => {
        const freshCtx = getFreshContext();
        const textarea =
          typeof document !== "undefined" ? document.getElementById("send_textarea") : null;
        if (textarea instanceof HTMLTextAreaElement) {
          textarea.value = text;
          textarea.dispatchEvent(new Event("input", { bubbles: true }));
        }
        const sendBtn =
          typeof document !== "undefined" ? document.getElementById("send_but") : null;
        if (sendBtn instanceof HTMLElement) {
          sendBtn.click();
        } else if (typeof freshCtx.generate === "function") {
          void freshCtx.generate("normal");
        }
      },
      onSwipe: () => {
        const freshCtx = getFreshContext();
        if (typeof freshCtx.swipe?.right === "function") {
          freshCtx.swipe.right();
        } else if (typeof freshCtx.generate === "function") {
          void freshCtx.generate("swipe");
        }
      },
      onRetryFailed: (turnUid) => {
        if (turnUid) {
          void retryFailedFloor(turnUid);
          return;
        }
        const failed = [...state.floors]
          .reverse()
          .find(
            (f) => f.role === "assistant" && (f.status === "sync_failed" || f.status === "stale"),
          );
        if (failed) {
          void retryFailedFloor(failed.turnUid);
        }
      },
      onResetCircuit: (pluginId) => {
        kernel.resetPluginCircuit(pluginId);
        refreshShellAndStage();
      },
      onClearDiagnostics: () => {
        diagnostics.clear();
        refreshShellAndStage();
      },
      onDispatchAction: (pluginId, actionType, params) => {
        dispatchAction(pluginId, actionType, params);
      },
      onToggleModule: (pluginId, enabled) => {
        kernel.setModuleEnabled(pluginId, enabled);
        refreshShellAndStage();
      },
      onSwitchRealm: (realmId) => {
        const target = kernel
          .getRealmManager()
          .listRealms()
          .find((r) => r.realmId === realmId);
        if (target) {
          kernel.enterRealm(target);
        } else {
          kernel.exitRealm();
        }
        refreshShellAndStage();
      },
      onCreateRealm: (name) => {
        createDynamicRealm(name);
      },
      onDiscardStagedDraft: () => {
        kernel.getStagedDraftManager().discard();
        refreshShellAndStage();
      },
      onExpandChange: (expanded) => {
        const fresh = getFreshContext();
        const key = resolveActiveCharacterKey(fresh);
        const cur = getSettings();
        updateSettings({
          expandedByCharacter: {
            ...cur.expandedByCharacter,
            [key]: expanded,
          },
        });
      },
    });
  };

  return { refreshShellAndStage, mountShell };
}
