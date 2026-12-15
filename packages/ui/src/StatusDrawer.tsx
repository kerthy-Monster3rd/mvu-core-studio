import { useState } from "react";
import type {
  CustomViewBridge,
  CustomViewRenderer,
  DeclarativePanelSpec,
  ModuleCriticality,
  ModuleExtractionMode,
  ModuleScope,
  PluginCircuitState,
  RealmStateSlot
} from "@mvu/protocol";
import type { SubApiDiagnosticEntry } from "@mvu/subapi";
import { CustomViewHost } from "./CustomViewHost.js";
import { DeclarativePanelList } from "./DeclarativePanelRenderer.js";
import type { DeclarativeActionDispatcher } from "./DeclarativePanelRenderer.js";
import { MVU_UI_THEME_LIST } from "./themes.js";
import type { MvuUiThemeId } from "./themes.js";

export interface UiModuleToggleItem {
  readonly pluginId: string;
  readonly displayName?: string;
  readonly description?: string;
  readonly enabled: boolean;
  readonly toggleable: boolean;
  readonly scope: ModuleScope;
  readonly criticality: ModuleCriticality;
  readonly extractionMode: ModuleExtractionMode;
}

export type StatusDrawerTabId = "panels" | "modules" | "views" | "diagnostics";

export interface UiSubApiProfileOption {
  readonly id: string;
  readonly label: string;
}

export type UiVisualPackStatus = "idle" | "loading" | "ready" | "error";

export interface StatusDrawerProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly inline?: boolean;
  readonly initialTab?: StatusDrawerTabId;
  readonly pluginSummaries?: Readonly<Record<string, string>>;
  readonly circuitStates?: readonly PluginCircuitState[];
  readonly onResetCircuit?: (pluginId: string) => void;
  readonly diagnostics?: readonly SubApiDiagnosticEntry[];
  readonly onClearDiagnostics?: () => void;
  readonly walNotice?: string | null;
  readonly externalKeyboardEnterSend: boolean;
  readonly onToggleExternalKeyboardEnterSend: (enabled: boolean) => void;
  // STEP-04 V2 extensions (all optional for 100% V1 backwards compatibility)
  readonly declarativePanels?: readonly DeclarativePanelSpec[];
  readonly onDispatchAction?: DeclarativeActionDispatcher;
  readonly modules?: readonly UiModuleToggleItem[];
  readonly onToggleModule?: (pluginId: string, enabled: boolean) => void;
  readonly realms?: readonly RealmStateSlot[];
  readonly activeRealmId?: string | null;
  readonly onSwitchRealm?: (realmId: string) => void;
  readonly onCreateRealm?: (name: string) => void;
  readonly theme?: MvuUiThemeId;
  readonly onThemeChange?: (theme: MvuUiThemeId) => void;
  readonly drawerCustomViews?: readonly CustomViewRenderer[];
  readonly createCustomViewBridge?: (renderer: CustomViewRenderer) => CustomViewBridge;
  // Host settings & lazy visual pack controls (optional)
  readonly subApiProfiles?: readonly UiSubApiProfileOption[];
  readonly subApiProfileId?: string;
  readonly onSelectSubApiProfile?: (profileId: string) => void;
  readonly hd2dStageStatus?: UiVisualPackStatus;
  readonly studioPaintStatus?: UiVisualPackStatus;
  readonly visualNotice?: string | null;
  readonly onLoadHd2dStage?: () => void;
  readonly onLoadStudioPaint?: () => void;
  readonly stateSnapshot?: Readonly<Record<string, unknown>> | null;
  readonly worldbookStatus?: string | null;
}

function formatScopeLabel(scope: ModuleScope): string {
  switch (scope) {
    case "hub":
      return "主世界";
    case "realm":
      return "副本域";
    case "global":
      return "全局";
  }
}

function formatExtractionLabel(mode: ModuleExtractionMode): string {
  switch (mode) {
    case "subapi":
      return "副API抽取";
    case "hybrid":
      return "混合";
    case "none":
      return "0-Token纯程序";
  }
}

export function StatusDrawer(props: StatusDrawerProps) {
  const hasV2Panels = (props.declarativePanels?.length ?? 0) > 0;
  const hasV2Modules = (props.modules?.length ?? 0) > 0 || (props.realms?.length ?? 0) > 0;
  const drawerViews = (props.drawerCustomViews ?? []).filter(v => v.slot === "drawer_tab");
  const hasDrawerViews = drawerViews.length > 0;

  const defaultTab: StatusDrawerTabId =
    props.initialTab ?? (hasV2Panels ? "panels" : hasV2Modules ? "modules" : "diagnostics");

  const [activeTab, setActiveTab] = useState<StatusDrawerTabId>(defaultTab);
  const [activeViewId, setActiveViewId] = useState<string | null>(drawerViews[0]?.id ?? null);
  const [newRealmName, setNewRealmName] = useState<string>("");

  if (!props.open) return null;

  const summaries = Object.entries(props.pluginSummaries ?? {});
  const circuits = props.circuitStates ?? [];
  const diagnostics = props.diagnostics ?? [];
  const modules = props.modules ?? [];
  const realms = props.realms ?? [];
  const selectedView = drawerViews.find(v => v.id === activeViewId) ?? drawerViews[0] ?? null;

  const handleCreateRealm = () => {
    const trimmed = newRealmName.trim();
    if (!trimmed || !props.onCreateRealm) return;
    props.onCreateRealm(trimmed);
    setNewRealmName("");
  };

  const inner = (
    <>
      {!props.inline ? (
        <div className="mvu-drawer-header">
          <h2 className="mvu-drawer-title">控制台与抽屉</h2>
          <button
            type="button"
            className="mvu-btn mvu-touch-btn"
            data-mvu-drawer-close="true"
            onClick={props.onClose}
          >
            关闭
          </button>
        </div>
      ) : null}

      <nav className="mvu-drawer-tabs" role="tablist" aria-label="控制台功能页签">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "panels"}
            className={`mvu-drawer-tab${activeTab === "panels" ? " mvu-drawer-tab-active" : ""}`}
            data-mvu-drawer-tab="panels"
            onClick={() => setActiveTab("panels")}
          >
            操作面板
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "modules"}
            className={`mvu-drawer-tab${activeTab === "modules" ? " mvu-drawer-tab-active" : ""}`}
            data-mvu-drawer-tab="modules"
            onClick={() => setActiveTab("modules")}
          >
            模块/副本
          </button>
          {hasDrawerViews ? (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "views"}
              className={`mvu-drawer-tab${activeTab === "views" ? " mvu-drawer-tab-active" : ""}`}
              data-mvu-drawer-tab="views"
              onClick={() => setActiveTab("views")}
            >
              扩展视图
            </button>
          ) : null}
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "diagnostics"}
            className={`mvu-drawer-tab${activeTab === "diagnostics" ? " mvu-drawer-tab-active" : ""}`}
            data-mvu-drawer-tab="diagnostics"
            onClick={() => setActiveTab("diagnostics")}
          >
            诊断/设置
          </button>
        </nav>

        <div className="mvu-drawer-body">
          {activeTab === "panels" ? (
            <section className="mvu-drawer-section" data-mvu-drawer-pane="panels">
              <h3 className="mvu-drawer-heading">声明式操作面板（0-Token 确定性操作）</h3>
              <DeclarativePanelList
                panels={props.declarativePanels ?? []}
                {...(props.onDispatchAction ? { onDispatchAction: props.onDispatchAction } : {})}
              />
              {props.worldbookStatus ? (
                <p className="mvu-drawer-item-body" data-mvu-worldbook-status="true">
                  世界书联动：{props.worldbookStatus}
                </p>
              ) : null}
              {props.stateSnapshot ? (
                <details className="mvu-drawer-item" data-mvu-state-inspector="true">
                  <summary className="mvu-drawer-item-title">
                    实时状态变量树 / JSON 检视器（{Object.keys(props.stateSnapshot).length} 个命名空间）
                  </summary>
                  <pre className="mvu-drawer-item-text">
                    {JSON.stringify(props.stateSnapshot, null, 2)}
                  </pre>
                </details>
              ) : null}
            </section>
          ) : null}

          {activeTab === "modules" ? (
            <>
              <section className="mvu-drawer-section" data-mvu-drawer-pane="modules">
                <h3 className="mvu-drawer-heading">模块热开关（关闭即 0 Token）</h3>
                {modules.length === 0 ? (
                  <p className="mvu-drawer-empty">当前未注册可管理模块</p>
                ) : (
                  modules.map(mod => (
                    <div
                      key={mod.pluginId}
                      className="mvu-drawer-item"
                      data-mvu-module-item={mod.pluginId}
                    >
                      <div className="mvu-drawer-row">
                        <div className="mvu-dpanel-titles">
                          <span className="mvu-drawer-item-title">
                            {mod.displayName || mod.pluginId}
                          </span>
                          <span className="mvu-drawer-meta">{mod.pluginId}</span>
                        </div>
                        <label className="mvu-switch-label">
                          <input
                            type="checkbox"
                            checked={mod.enabled}
                            disabled={!mod.toggleable || !props.onToggleModule}
                            data-mvu-module-toggle={mod.pluginId}
                            onChange={e => props.onToggleModule?.(mod.pluginId, e.target.checked)}
                          />
                          <span>
                            {mod.enabled ? "已开启" : "已休眠"}
                            {!mod.toggleable ? " · 锁定" : ""}
                          </span>
                        </label>
                      </div>
                      {mod.description ? (
                        <div className="mvu-drawer-item-text">{mod.description}</div>
                      ) : null}
                      <div className="mvu-stage-chips">
                        <span className="mvu-pill mvu-pill-neutral">
                          {formatScopeLabel(mod.scope)}
                        </span>
                        <span
                          className={`mvu-pill ${
                            mod.criticality === "critical" ? "mvu-pill-warning" : "mvu-pill-info"
                          }`}
                        >
                          {mod.criticality === "critical" ? "核心" : "可选"}
                        </span>
                        <span className="mvu-pill mvu-pill-positive">
                          {formatExtractionLabel(mod.extractionMode)}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </section>

              <section className="mvu-drawer-section" data-mvu-drawer-pane="realms">
                <h3 className="mvu-drawer-heading">动态副本 / 作用域切换</h3>
                {realms.length === 0 ? (
                  <p className="mvu-drawer-empty">当前仅处于默认主世界</p>
                ) : (
                  <div className="mvu-realm-list">
                    {realms.map(realm => {
                      const isActive = realm.realmId === props.activeRealmId;
                      return (
                        <button
                          key={realm.realmId}
                          type="button"
                          className={`mvu-btn mvu-touch-btn mvu-realm-btn${
                            isActive ? " mvu-btn-primary" : ""
                          }`}
                          data-mvu-realm-select={realm.realmId}
                          onClick={() => props.onSwitchRealm?.(realm.realmId)}
                        >
                          <span>{realm.name}</span>
                          <span className="mvu-pill">
                            {realm.kind === "hub" ? "主世界" : "副本"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {props.onCreateRealm ? (
                  <div className="mvu-realm-create">
                    <input
                      type="text"
                      className="mvu-text-input"
                      data-mvu-realm-input="true"
                      value={newRealmName}
                      placeholder="新建动态副本名称…"
                      onChange={e => setNewRealmName(e.target.value)}
                    />
                    <button
                      type="button"
                      className="mvu-btn mvu-touch-btn mvu-btn-primary"
                      data-mvu-realm-create="true"
                      disabled={!newRealmName.trim()}
                      onClick={handleCreateRealm}
                    >
                      创建
                    </button>
                  </div>
                ) : null}
              </section>

              {props.onThemeChange ? (
                <section className="mvu-drawer-section" data-mvu-drawer-pane="themes">
                  <h3 className="mvu-drawer-heading">界面主题皮肤</h3>
                  <div className="mvu-theme-grid">
                    {MVU_UI_THEME_LIST.map(t => {
                      const selected = (props.theme ?? "default") === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          className={`mvu-btn mvu-touch-btn mvu-theme-btn${
                            selected ? " mvu-btn-primary" : ""
                          }`}
                          data-mvu-theme-pick={t.id}
                          onClick={() => props.onThemeChange?.(t.id)}
                        >
                          <span
                            className="mvu-theme-swatch"
                            style={{ background: t.palette.accent, borderColor: t.palette.gold }}
                          />
                          <span>{t.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ) : null}

              {props.onLoadHd2dStage || props.onLoadStudioPaint ? (
                <section className="mvu-drawer-section" data-mvu-drawer-pane="visual-packs">
                  <h3 className="mvu-drawer-heading">视觉拓展包（按需加载）</h3>
                  <div className="mvu-theme-grid">
                    {props.onLoadHd2dStage ? (
                      <button
                        type="button"
                        className={`mvu-btn mvu-touch-btn${
                          props.hd2dStageStatus === "ready" ? " mvu-btn-primary" : ""
                        }`}
                        data-mvu-load-hd2d="true"
                        disabled={props.hd2dStageStatus === "loading"}
                        onClick={props.onLoadHd2dStage}
                      >
                        {props.hd2dStageStatus === "loading"
                          ? "HD-2D 剧场加载中…"
                          : props.hd2dStageStatus === "ready"
                            ? "HD-2D 剧场已就绪"
                            : "启用 HD-2D 剧场"}
                      </button>
                    ) : null}
                    {props.onLoadStudioPaint ? (
                      <button
                        type="button"
                        className={`mvu-btn mvu-touch-btn${
                          props.studioPaintStatus === "ready" ? " mvu-btn-primary" : ""
                        }`}
                        data-mvu-load-studio="true"
                        disabled={props.studioPaintStatus === "loading"}
                        onClick={props.onLoadStudioPaint}
                      >
                        {props.studioPaintStatus === "loading"
                          ? "像素工坊加载中…"
                          : props.studioPaintStatus === "ready"
                            ? "1D 像素工坊已就绪"
                            : "打开 1D 像素工坊"}
                      </button>
                    ) : null}
                  </div>
                  {props.visualNotice ? (
                    <p className="mvu-drawer-item-body" data-mvu-visual-notice="true">
                      {props.visualNotice}
                    </p>
                  ) : null}
                </section>
              ) : null}

              {props.onSelectSubApiProfile ? (
                <section className="mvu-drawer-section" data-mvu-drawer-pane="subapi-profile">
                  <h3 className="mvu-drawer-heading">副 API 连接配置（Connection Profile）</h3>
                  <select
                    className="mvu-text-input"
                    data-mvu-subapi-profile-select="true"
                    aria-label="选择副 API 连接配置"
                    value={props.subApiProfileId ?? ""}
                    onChange={e => props.onSelectSubApiProfile?.(e.target.value)}
                  >
                    <option value="">自动降级（酒馆默认静默通道）</option>
                    {(props.subApiProfiles ?? []).map(p => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                  <p className="mvu-drawer-item-body">
                    推荐选择独立的 ConnectionManager Profile 以避免主对话上下文污染。
                  </p>
                </section>
              ) : null}
            </>
          ) : null}

          {activeTab === "views" && hasDrawerViews ? (
            <section className="mvu-drawer-section" data-mvu-drawer-pane="views">
              <div className="mvu-stage-chips">
                {drawerViews.map(view => (
                  <button
                    key={view.id}
                    type="button"
                    className={`mvu-btn mvu-touch-btn mvu-btn-compact${
                      selectedView?.id === view.id ? " mvu-btn-primary" : ""
                    }`}
                    data-mvu-cview-pick={view.id}
                    onClick={() => setActiveViewId(view.id)}
                  >
                    {view.title}
                  </button>
                ))}
              </div>
              {selectedView && props.createCustomViewBridge ? (
                <CustomViewHost
                  renderer={selectedView}
                  bridge={props.createCustomViewBridge(selectedView)}
                />
              ) : (
                <p className="mvu-drawer-empty">当前宿主未接入自定义视图桥接器</p>
              )}
            </section>
          ) : null}

          {activeTab === "diagnostics" ? (
            <>
              <section className="mvu-drawer-section">
                <h3 className="mvu-drawer-heading">插件状态摘要</h3>
                {summaries.length === 0 ? (
                  <p className="mvu-drawer-empty">当前无激活插件（内核空转）</p>
                ) : (
                  summaries.map(([pluginId, summary]) => (
                    <div key={pluginId} className="mvu-drawer-item">
                      <div className="mvu-drawer-item-title">{pluginId}</div>
                      <div className="mvu-drawer-item-text">{summary}</div>
                    </div>
                  ))
                )}
              </section>

              <section className="mvu-drawer-section">
                <h3 className="mvu-drawer-heading">插件熔断状态</h3>
                {circuits.length === 0 ? (
                  <p className="mvu-drawer-empty">全部插件运行正常</p>
                ) : (
                  circuits.map(c => (
                    <div key={c.pluginId} className="mvu-drawer-item" data-mvu-circuit={c.pluginId}>
                      <div className="mvu-drawer-row">
                        <span className="mvu-drawer-item-title">{c.pluginId}</span>
                        <span
                          className={`mvu-pill ${
                            c.status === "circuit_open"
                              ? "mvu-pill-critical"
                              : c.status === "degraded"
                                ? "mvu-pill-warning"
                                : "mvu-pill-positive"
                          }`}
                        >
                          {c.status} ({c.consecutiveFailures}/{c.threshold})
                        </span>
                      </div>
                      {c.lastError ? (
                        <div className="mvu-drawer-item-text">{c.lastError}</div>
                      ) : null}
                      {c.status === "circuit_open" && props.onResetCircuit ? (
                        <button
                          type="button"
                          className="mvu-btn mvu-touch-btn mvu-btn-compact"
                          onClick={() => props.onResetCircuit?.(c.pluginId)}
                        >
                          恢复插件
                        </button>
                      ) : null}
                    </div>
                  ))
                )}
              </section>

              <section className="mvu-drawer-section">
                <div className="mvu-drawer-row">
                  <h3 className="mvu-drawer-heading">副 API 内存诊断（刷新即清）</h3>
                  {diagnostics.length > 0 && props.onClearDiagnostics ? (
                    <button
                      type="button"
                      className="mvu-btn mvu-touch-btn mvu-btn-compact"
                      data-mvu-clear-diag="true"
                      onClick={props.onClearDiagnostics}
                    >
                      清空
                    </button>
                  ) : null}
                </div>
                {diagnostics.length === 0 ? (
                  <p className="mvu-drawer-empty">暂无异常诊断记录</p>
                ) : (
                  diagnostics
                    .slice()
                    .reverse()
                    .map(entry => (
                      <div key={entry.id} className="mvu-drawer-item" data-mvu-diag-item="true">
                        <div className="mvu-drawer-row">
                          <span className="mvu-pill mvu-pill-critical">{entry.failureKind}</span>
                          <span className="mvu-drawer-meta">
                            尝试 {entry.attempts} 次 · {entry.elapsedMs}ms
                          </span>
                        </div>
                        <div className="mvu-drawer-item-text">{entry.reason}</div>
                        {entry.rawReplyPreview ? (
                          <pre className="mvu-diag-pre">{entry.rawReplyPreview}</pre>
                        ) : null}
                      </div>
                    ))
                )}
              </section>

              {props.walNotice ? (
                <section className="mvu-drawer-section">
                  <h3 className="mvu-drawer-heading">本地 WAL 防丢档</h3>
                  <p className="mvu-drawer-item-text">{props.walNotice}</p>
                </section>
              ) : null}

              <section className="mvu-drawer-section">
                <h3 className="mvu-drawer-heading">输入设置</h3>
                <label className="mvu-toggle-row">
                  <input
                    type="checkbox"
                    checked={props.externalKeyboardEnterSend}
                    onChange={e => props.onToggleExternalKeyboardEnterSend(e.target.checked)}
                  />
                  <span>触屏外接键盘回车发送（默认回车换行）</span>
                </label>
              </section>
            </>
          ) : null}
        </div>
    </>
  );

  if (props.inline) {
    return (
      <div className="mvu-drawer mvu-drawer-inline" data-mvu-drawer="true" aria-label="MVU 集合控制台">
        {inner}
      </div>
    );
  }

  return (
    <div className="mvu-drawer-backdrop" data-mvu-drawer="true" onClick={props.onClose}>
      <aside
        className="mvu-drawer"
        aria-label="状态与控制抽屉"
        onClick={e => e.stopPropagation()}
      >
        {inner}
      </aside>
    </div>
  );
}
