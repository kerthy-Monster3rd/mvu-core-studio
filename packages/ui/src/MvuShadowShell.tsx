/// <reference path="./css-inline.d.ts" />
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import type { Root } from "react-dom/client";
import type {
  CustomViewBridge,
  CustomViewRenderer,
  DeclarativePanelSpec,
  FloorStatus,
  MvuPromptOverrideMap,
  MvuPromptPack,
  MvuPromptSectionOverride,
  PluginCircuitState,
  RealmStateSlot,
  StageCue,
  StagedDraftState,
} from "@mvu/protocol";
import type { SubApiCustomPromptEntry, SubApiDiagnosticEntry } from "@mvu/subapi";
import shellCss from "./shell.css?inline";
import { CustomViewHost } from "./CustomViewHost.js";
import type { DeclarativeActionDispatcher } from "./DeclarativePanelRenderer.js";
import { MvuAcceptanceHud } from "./MvuAcceptanceHud.js";
import { MvuErrorBoundary } from "./MvuErrorBoundary.js";
import { NeutralCardStage } from "./NeutralCardStage.js";
import { StagedDraftBar } from "./StagedDraftBar.js";
import { StatusDrawer } from "./StatusDrawer.js";
import type {
  UiModuleToggleItem,
  UiSubApiProfileOption,
  UiVisualPackStatus,
} from "./StatusDrawer.js";
import type { ParsedCharacterData } from "./structuredTags.js";
import { resolveUiThemeId } from "./themes.js";
import type { MvuUiThemeId } from "./themes.js";

export const DEFAULT_VISIBLE_MESSAGE_WINDOW = 24;

export interface ShellMessage {
  readonly id: string;
  readonly role: "user" | "assistant" | "system";
  readonly text: string;
  readonly turnUid?: string;
  readonly status?: FloorStatus;
}

export interface MvuShadowShellProps {
  readonly hostLabel: string;
  readonly initialExpanded?: boolean;
  readonly initialMessages?: readonly ShellMessage[];
  readonly messages?: readonly ShellMessage[];
  readonly visibleWindowSize?: number;
  readonly stageSummary?: string;
  readonly stageCues?: readonly StageCue[];
  readonly budgetWarning?: boolean;
  readonly syncStatus?: FloorStatus;
  readonly pluginSummaries?: Readonly<Record<string, string>>;
  readonly circuitStates?: readonly PluginCircuitState[];
  readonly diagnostics?: readonly SubApiDiagnosticEntry[];
  readonly walNotice?: string | null;
  readonly onSend?: (text: string) => void;
  readonly onSwipe?: () => void;
  readonly onRetryFailed?: (turnUid?: string) => void;
  readonly onResetCircuit?: (pluginId: string) => void;
  readonly onClearDiagnostics?: () => void;
  readonly onExpandChange?: (expanded: boolean) => void;
  // STEP-04 V2 extensions (all optional for 100% V1 backwards compatibility)
  readonly theme?: MvuUiThemeId;
  readonly onThemeChange?: (theme: MvuUiThemeId) => void;
  readonly enableStructuredCards?: boolean;
  readonly declarativePanels?: readonly DeclarativePanelSpec[];
  readonly onDispatchAction?: DeclarativeActionDispatcher;
  readonly customViews?: readonly CustomViewRenderer[];
  readonly createCustomViewBridge?: (renderer: CustomViewRenderer) => CustomViewBridge;
  readonly modules?: readonly UiModuleToggleItem[];
  readonly onToggleModule?: (pluginId: string, enabled: boolean) => void;
  readonly realms?: readonly RealmStateSlot[];
  readonly activeRealmId?: string | null;
  readonly onSwitchRealm?: (realmId: string) => void;
  readonly onCreateRealm?: (name: string) => void;
  readonly stagedDraft?: StagedDraftState | null;
  readonly onDiscardStagedDraft?: () => void;
  readonly onSaveCharacter?: (raw: string, parsed: ParsedCharacterData) => void;
  // Host settings & lazy visual pack controls (optional)
  readonly subApiProfiles?: readonly UiSubApiProfileOption[];
  readonly subApiProfileId?: string;
  readonly onSelectSubApiProfile?: (profileId: string) => void;
  readonly paintApiProfileId?: string;
  readonly onSelectPaintApiProfile?: (profileId: string) => void;
  readonly includePluginGmPrompts?: boolean;
  readonly onToggleIncludePluginGmPrompts?: (enabled: boolean) => void;
  readonly subApiPromptPacks?: readonly MvuPromptPack[];
  readonly subApiPromptOverrides?: MvuPromptOverrideMap;
  readonly onUpdatePromptOverride?: (sectionId: string, override: MvuPromptSectionOverride) => void;
  readonly onResetPromptOverride?: (sectionId: string) => void;
  readonly subApiCustomPrompts?: readonly SubApiCustomPromptEntry[];
  readonly onChangeSubApiCustomPrompts?: (entries: readonly SubApiCustomPromptEntry[]) => void;
  readonly subApiExtraNote?: string;
  readonly onChangeSubApiExtraNote?: (note: string) => void;
  readonly onRecompileCurrentFloor?: (overrideHint: string) => void;
  readonly hd2dStageStatus?: UiVisualPackStatus;
  readonly studioPaintStatus?: UiVisualPackStatus;
  readonly visualNotice?: string | null;
  readonly onLoadHd2dStage?: () => void;
  readonly onLoadStudioPaint?: () => void;
  readonly stateSnapshot?: Readonly<Record<string, unknown>> | null;
  readonly worldbookStatus?: string | null;
  readonly credentialNotice?: string;
  // UI resilience & opt-in acceptance HUD (optional)
  readonly showAcceptanceHud?: boolean;
  readonly onRenderError?: (error: Error, componentStack: string) => void;
}

export interface MountedShadowShell {
  readonly hostElement: HTMLDivElement;
  readonly shadowRoot: ShadowRoot;
  setExpanded(expanded: boolean): void;
  update(nextProps: Partial<MvuShadowShellProps>): void;
  dispose(): void;
}

interface InternalShellViewProps extends MvuShadowShellProps {
  readonly registerController: (ctrl: {
    setExpanded: (open: boolean) => void;
    clearMarkdownCache: () => void;
  }) => void;
}

export function formatSyncBadge(status: FloorStatus): {
  readonly label: string;
  readonly tone: "neutral" | "positive" | "warning" | "critical";
} {
  switch (status) {
    case "committed":
      return { label: "已同步", tone: "positive" };
    case "syncing_state":
      return { label: "同步中…", tone: "neutral" };
    case "streaming":
      return { label: "生成中…", tone: "neutral" };
    case "sync_failed":
      return { label: "同步失败", tone: "critical" };
    case "stale":
      return { label: "待重算", tone: "warning" };
    case "idle":
      return { label: "就绪", tone: "neutral" };
  }
}

export function MvuShellView(props: InternalShellViewProps) {
  const [expanded, setExpanded] = useState<boolean>(props.initialExpanded ?? false);
  const [externalKeyboardEnterSend, setExternalKeyboardEnterSend] = useState<boolean>(false);
  const [localTheme, setLocalTheme] = useState<MvuUiThemeId>(resolveUiThemeId(props.theme));
  const [renderErrorCount, setRenderErrorCount] = useState<number>(0);

  const overlayRef = useRef<HTMLDivElement | null>(null);

  const activeTheme: MvuUiThemeId = props.theme ? resolveUiThemeId(props.theme) : localTheme;
  const handleThemeChange = (nextTheme: MvuUiThemeId) => {
    setLocalTheme(nextTheme);
    props.onThemeChange?.(nextTheme);
  };

  const handleRenderError = (error: Error, componentStack: string) => {
    setRenderErrorCount((count) => count + 1);
    props.onRenderError?.(error, componentStack);
  };

  const activeMessages = props.messages ?? props.initialMessages ?? [];

  const stageCustomViews = (props.customViews ?? []).filter((v) => v.slot === "stage");
  const drawerCustomViews = (props.customViews ?? []).filter((v) => v.slot === "drawer_tab");
  const createBridge = props.createCustomViewBridge;

  const syncStatus: FloorStatus = props.syncStatus ?? "idle";
  const syncBadge = formatSyncBadge(syncStatus);
  const hasFailedFloor =
    syncStatus === "sync_failed" ||
    activeMessages.some((m) => m.role === "assistant" && m.status === "sync_failed");
  const lastFailedTurnUid = [...activeMessages]
    .reverse()
    .find((m) => m.role === "assistant" && m.status === "sync_failed")?.turnUid;

  useEffect(() => {
    props.registerController({
      setExpanded: (next: boolean) => {
        setExpanded(next);
        props.onExpandChange?.(next);
      },
      clearMarkdownCache: () => {},
    });
  }, [props.registerController, props.onExpandChange]);

  // visualViewport takeover with rAF throttle (never subtract from 100dvh)
  useEffect(() => {
    if (!expanded) return;
    const vv = window.visualViewport;
    if (!vv) return;

    let rafId = 0;
    const applyViewport = () => {
      rafId = 0;
      const el = overlayRef.current;
      if (!el) return;
      el.style.height = `${Math.round(vv.height)}px`;
      el.style.top = `${Math.round(vv.offsetTop)}px`;
    };
    const schedule = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(applyViewport);
    };

    applyViewport();
    vv.addEventListener("resize", schedule);
    vv.addEventListener("scroll", schedule);

    return () => {
      vv.removeEventListener("resize", schedule);
      vv.removeEventListener("scroll", schedule);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [expanded]);

  const toggleExpanded = (next: boolean) => {
    setExpanded(next);
    props.onExpandChange?.(next);
  };

  const dotClass =
    syncStatus === "sync_failed"
      ? "mvu-fab-dot mvu-fab-dot-err"
      : syncStatus === "stale" || syncStatus === "syncing_state"
        ? "mvu-fab-dot mvu-fab-dot-warn"
        : "mvu-fab-dot";

  const shellContent = !expanded ? (
    <button
      type="button"
      className="mvu-fab"
      data-mvu-fab="true"
      data-mvu-theme={activeTheme}
      aria-label="Open MVU Core Studio"
      onClick={() => toggleExpanded(true)}
    >
      <span className={dotClass} />
      <span>MVU</span>
    </button>
  ) : (
    <div
      ref={overlayRef}
      className="mvu-overlay"
      data-mvu-overlay="true"
      data-mvu-theme={activeTheme}
    >
      <header className="mvu-header">
        <div className="mvu-title-group">
          <div className="mvu-title-row">
            <h1 className="mvu-title">MVU Core Studio · 集合控制台</h1>
            <span
              className={`mvu-pill mvu-pill-${syncBadge.tone}`}
              data-mvu-sync-badge={syncStatus}
            >
              {syncBadge.label}
            </span>
          </div>
          <p className="mvu-subtitle">{props.hostLabel}</p>
        </div>

        <div className="mvu-header-actions">
          {hasFailedFloor && props.onRetryFailed ? (
            <button
              type="button"
              className="mvu-btn mvu-btn-sm mvu-btn-danger"
              data-mvu-retry-badge="true"
              onClick={() => props.onRetryFailed?.(lastFailedTurnUid)}
            >
              重试
            </button>
          ) : null}
          <button
            type="button"
            className="mvu-btn mvu-btn-sm"
            data-mvu-collapse="true"
            onClick={() => toggleExpanded(false)}
          >
            收起控制台
          </button>
        </div>
      </header>

      <NeutralCardStage
        summary={props.stageSummary ?? "等待状态初始化…"}
        {...(props.stageCues ? { cues: props.stageCues } : {})}
        {...(props.budgetWarning !== undefined ? { budgetWarning: props.budgetWarning } : {})}
        {...(props.walNotice !== undefined ? { walNotice: props.walNotice } : {})}
      />

      {stageCustomViews.length > 0 && createBridge ? (
        <div className="mvu-stage-cviews" data-mvu-stage-custom-views="true">
          {stageCustomViews.map((view) => (
            <CustomViewHost key={view.id} renderer={view} bridge={createBridge(view)} />
          ))}
        </div>
      ) : null}

      {props.stagedDraft ? (
        <StagedDraftBar
          stagedDraft={props.stagedDraft}
          {...(props.onDiscardStagedDraft ? { onDiscard: props.onDiscardStagedDraft } : {})}
        />
      ) : null}

      <div className="mvu-console-body" data-mvu-console-body="true">
        <StatusDrawer
          open={true}
          inline={true}
          onClose={() => toggleExpanded(false)}
          {...(props.pluginSummaries ? { pluginSummaries: props.pluginSummaries } : {})}
          {...(props.circuitStates ? { circuitStates: props.circuitStates } : {})}
          {...(props.onResetCircuit ? { onResetCircuit: props.onResetCircuit } : {})}
          {...(props.diagnostics ? { diagnostics: props.diagnostics } : {})}
          {...(props.onClearDiagnostics ? { onClearDiagnostics: props.onClearDiagnostics } : {})}
          {...(props.walNotice !== undefined ? { walNotice: props.walNotice } : {})}
          externalKeyboardEnterSend={externalKeyboardEnterSend}
          onToggleExternalKeyboardEnterSend={setExternalKeyboardEnterSend}
          {...(props.declarativePanels ? { declarativePanels: props.declarativePanels } : {})}
          {...(props.onDispatchAction ? { onDispatchAction: props.onDispatchAction } : {})}
          {...(props.modules ? { modules: props.modules } : {})}
          {...(props.onToggleModule ? { onToggleModule: props.onToggleModule } : {})}
          {...(props.realms ? { realms: props.realms } : {})}
          {...(props.activeRealmId !== undefined ? { activeRealmId: props.activeRealmId } : {})}
          {...(props.onSwitchRealm ? { onSwitchRealm: props.onSwitchRealm } : {})}
          {...(props.onCreateRealm ? { onCreateRealm: props.onCreateRealm } : {})}
          theme={activeTheme}
          onThemeChange={handleThemeChange}
          {...(drawerCustomViews.length > 0 ? { drawerCustomViews } : {})}
          {...(props.createCustomViewBridge
            ? { createCustomViewBridge: props.createCustomViewBridge }
            : {})}
          {...(props.subApiProfiles ? { subApiProfiles: props.subApiProfiles } : {})}
          {...(props.subApiProfileId !== undefined
            ? { subApiProfileId: props.subApiProfileId }
            : {})}
          {...(props.onSelectSubApiProfile
            ? { onSelectSubApiProfile: props.onSelectSubApiProfile }
            : {})}
          {...(props.paintApiProfileId !== undefined
            ? { paintApiProfileId: props.paintApiProfileId }
            : {})}
          {...(props.onSelectPaintApiProfile
            ? { onSelectPaintApiProfile: props.onSelectPaintApiProfile }
            : {})}
          {...(props.includePluginGmPrompts !== undefined
            ? { includePluginGmPrompts: props.includePluginGmPrompts }
            : {})}
          {...(props.onToggleIncludePluginGmPrompts
            ? { onToggleIncludePluginGmPrompts: props.onToggleIncludePluginGmPrompts }
            : {})}
          {...(props.subApiPromptPacks ? { subApiPromptPacks: props.subApiPromptPacks } : {})}
          {...(props.subApiPromptOverrides
            ? { subApiPromptOverrides: props.subApiPromptOverrides }
            : {})}
          {...(props.onUpdatePromptOverride
            ? { onUpdatePromptOverride: props.onUpdatePromptOverride }
            : {})}
          {...(props.onResetPromptOverride
            ? { onResetPromptOverride: props.onResetPromptOverride }
            : {})}
          {...(props.subApiCustomPrompts ? { subApiCustomPrompts: props.subApiCustomPrompts } : {})}
          {...(props.onChangeSubApiCustomPrompts
            ? { onChangeSubApiCustomPrompts: props.onChangeSubApiCustomPrompts }
            : {})}
          {...(props.subApiExtraNote !== undefined
            ? { subApiExtraNote: props.subApiExtraNote }
            : {})}
          {...(props.onChangeSubApiExtraNote
            ? { onChangeSubApiExtraNote: props.onChangeSubApiExtraNote }
            : {})}
          {...(props.onRecompileCurrentFloor
            ? { onRecompileCurrentFloor: props.onRecompileCurrentFloor }
            : {})}
          {...(props.hd2dStageStatus ? { hd2dStageStatus: props.hd2dStageStatus } : {})}
          {...(props.studioPaintStatus ? { studioPaintStatus: props.studioPaintStatus } : {})}
          {...(props.visualNotice !== undefined ? { visualNotice: props.visualNotice } : {})}
          {...(props.onLoadHd2dStage ? { onLoadHd2dStage: props.onLoadHd2dStage } : {})}
          {...(props.onLoadStudioPaint ? { onLoadStudioPaint: props.onLoadStudioPaint } : {})}
          {...(props.stateSnapshot !== undefined ? { stateSnapshot: props.stateSnapshot } : {})}
          {...(props.worldbookStatus !== undefined
            ? { worldbookStatus: props.worldbookStatus }
            : {})}
          {...(props.credentialNotice !== undefined
            ? { credentialNotice: props.credentialNotice }
            : {})}
        />
      </div>
    </div>
  );

  return (
    <>
      <MvuErrorBoundary fallbackTitle="MVU Core Studio Render Error" onError={handleRenderError}>
        {shellContent}
      </MvuErrorBoundary>
      <MvuAcceptanceHud
        {...(props.showAcceptanceHud !== undefined ? { enabled: props.showAcceptanceHud } : {})}
        errorCount={renderErrorCount}
      />
    </>
  );
}

export function mountMvuShadowShell(
  parent: HTMLElement,
  props: MvuShadowShellProps,
): MountedShadowShell {
  const hostElement = document.createElement("div");
  hostElement.id = "mvu-core-studio-shadow-host";
  hostElement.setAttribute("data-mvu-shadow-host", "true");
  parent.appendChild(hostElement);

  const shadowRoot = hostElement.attachShadow({ mode: "open" });

  // Inject styles into ShadowRoot only (never document.head)
  const styleEl = document.createElement("style");
  styleEl.textContent = shellCss;
  shadowRoot.appendChild(styleEl);

  const mountPoint = document.createElement("div");
  mountPoint.setAttribute("data-mvu-root", "true");
  shadowRoot.appendChild(mountPoint);

  // Bubble-phase keyboard isolation: ONLY stopPropagation(), never indiscriminate preventDefault()
  const stopKeyBubble = (event: Event) => {
    event.stopPropagation();
  };
  hostElement.addEventListener("keydown", stopKeyBubble, false);
  hostElement.addEventListener("keyup", stopKeyBubble, false);
  hostElement.addEventListener("keypress", stopKeyBubble, false);

  let controller: {
    setExpanded: (open: boolean) => void;
    clearMarkdownCache: () => void;
  } = {
    setExpanded: () => {},
    clearMarkdownCache: () => {},
  };

  let currentProps: MvuShadowShellProps = { ...props };
  const root: Root = createRoot(mountPoint);

  const renderCurrent = () => {
    root.render(
      <MvuShellView
        {...currentProps}
        registerController={(nextCtrl) => {
          controller = nextCtrl;
        }}
      />,
    );
  };

  renderCurrent();

  let disposed = false;

  return {
    hostElement,
    shadowRoot,
    setExpanded(expanded: boolean) {
      if (!disposed) {
        controller.setExpanded(expanded);
      }
    },
    update(nextProps: Partial<MvuShadowShellProps>) {
      if (disposed) return;
      currentProps = { ...currentProps, ...nextProps };
      renderCurrent();
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      controller.clearMarkdownCache();
      hostElement.removeEventListener("keydown", stopKeyBubble, false);
      hostElement.removeEventListener("keyup", stopKeyBubble, false);
      hostElement.removeEventListener("keypress", stopKeyBubble, false);
      root.unmount();
      hostElement.remove();
    },
  };
}
