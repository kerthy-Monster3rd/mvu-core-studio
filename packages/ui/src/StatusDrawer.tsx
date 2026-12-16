import { useState } from "react";
import type {
  CustomViewBridge,
  CustomViewRenderer,
  DeclarativePanelSpec,
  ModuleCriticality,
  ModuleExtractionMode,
  ModuleScope,
  MvuPromptOverrideMap,
  MvuPromptPack,
  MvuPromptSectionOverride,
  PluginCircuitState,
  RealmStateSlot,
} from "@mvu/protocol";
import { resolvePromptSection } from "@mvu/protocol";
import type {
  SubApiCustomPromptEntry,
  SubApiCustomPromptSlot,
  SubApiDiagnosticEntry,
} from "@mvu/subapi";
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

export type StatusDrawerTabId =
  "panels" | "atlas" | "subapi" | "theater" | "modules" | "views" | "diagnostics";

type NormalizedConsoleTabId = "panels" | "atlas" | "subapi" | "theater" | "modules";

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
  readonly paintApiProfileId?: string;
  readonly onSelectPaintApiProfile?: (profileId: string) => void;
  readonly includePluginGmPrompts?: boolean;
  readonly onToggleIncludePluginGmPrompts?: (enabled: boolean) => void;
  // Visual Sub-API Console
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
}

const CUSTOM_SLOT_LABELS: Readonly<Record<SubApiCustomPromptSlot, string>> = {
  slot1_head: "槽位1 · 宪章前导",
  slot2_after_dsl: "槽位2 · 法典后置",
  slot3_before_scene: "槽位3 · 剧情前导",
  slot4_tail: "槽位4 · 尾部强锁",
};

function normalizeConsoleTab(tab?: StatusDrawerTabId): NormalizedConsoleTabId | undefined {
  if (!tab) return undefined;
  if (tab === "views") return "theater";
  if (tab === "diagnostics") return "subapi";
  return tab;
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

function isAtlasCustomView(view: CustomViewRenderer): boolean {
  return view.pluginId === "atlas" || view.id.toLowerCase().includes("atlas");
}

export function StatusDrawer(props: StatusDrawerProps) {
  const hasV2Panels = (props.declarativePanels?.length ?? 0) > 0;
  const hasV2Modules = (props.modules?.length ?? 0) > 0 || (props.realms?.length ?? 0) > 0;
  const drawerViews = (props.drawerCustomViews ?? []).filter((v) => v.slot === "drawer_tab");
  const atlasViews = drawerViews.filter(isAtlasCustomView);
  const theaterViews = drawerViews.filter((v) => !isAtlasCustomView(v));

  const defaultTab: NormalizedConsoleTabId =
    normalizeConsoleTab(props.initialTab) ??
    (hasV2Panels ? "panels" : hasV2Modules ? "modules" : "subapi");

  const [activeTab, setActiveTab] = useState<NormalizedConsoleTabId>(defaultTab);
  const [activeTheaterViewId, setActiveTheaterViewId] = useState<string | null>(
    theaterViews[0]?.id ?? null,
  );
  const [newRealmName, setNewRealmName] = useState<string>("");
  const [overrideHint, setOverrideHint] = useState<string>("");
  const [newSlot, setNewSlot] = useState<SubApiCustomPromptSlot>("slot2_after_dsl");
  const [newSlotContent, setNewSlotContent] = useState<string>("");

  if (!props.open) return null;

  const summaries = Object.entries(props.pluginSummaries ?? {});
  const circuits = props.circuitStates ?? [];
  const diagnostics = props.diagnostics ?? [];
  const modules = props.modules ?? [];
  const realms = props.realms ?? [];
  const customPrompts = props.subApiCustomPrompts ?? [];
  const promptSections = (props.subApiPromptPacks ?? []).flatMap((pack) =>
    pack.sections.filter((s) => s.target === "sub_api"),
  );
  const selectedAtlasView = atlasViews[0] ?? null;
  const selectedTheaterView =
    theaterViews.find((v) => v.id === activeTheaterViewId) ?? theaterViews[0] ?? null;

  const handleCreateRealm = () => {
    const trimmed = newRealmName.trim();
    if (!trimmed || !props.onCreateRealm) return;
    props.onCreateRealm(trimmed);
    setNewRealmName("");
  };

  const handleAddCustomPrompt = () => {
    const trimmed = newSlotContent.trim();
    if (!trimmed || !props.onChangeSubApiCustomPrompts) return;
    const next: SubApiCustomPromptEntry = {
      id: `custom-${Date.now()}-${customPrompts.length + 1}`,
      slot: newSlot,
      enabled: true,
      content: trimmed,
    };
    props.onChangeSubApiCustomPrompts([...customPrompts, next]);
    setNewSlotContent("");
  };

  const handleToggleCustomPrompt = (id: string, enabled: boolean) => {
    if (!props.onChangeSubApiCustomPrompts) return;
    props.onChangeSubApiCustomPrompts(
      customPrompts.map((item) => (item.id === id ? { ...item, enabled } : item)),
    );
  };

  const handleDeleteCustomPrompt = (id: string) => {
    if (!props.onChangeSubApiCustomPrompts) return;
    props.onChangeSubApiCustomPrompts(customPrompts.filter((item) => item.id !== id));
  };

  const inner = (
    <>
      {!props.inline ? (
        <div className="mvu-drawer-header">
          <h2 className="mvu-drawer-title">MVU 集合控制台</h2>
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
          状态面板
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "atlas"}
          className={`mvu-drawer-tab${activeTab === "atlas" ? " mvu-drawer-tab-active" : ""}`}
          data-mvu-drawer-tab="atlas"
          onClick={() => setActiveTab("atlas")}
        >
          地图与微雕
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "subapi"}
          className={`mvu-drawer-tab${activeTab === "subapi" ? " mvu-drawer-tab-active" : ""}`}
          data-mvu-drawer-tab="subapi"
          onClick={() => setActiveTab("subapi")}
        >
          副 API 控制台
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "theater"}
          className={`mvu-drawer-tab${activeTab === "theater" ? " mvu-drawer-tab-active" : ""}`}
          data-mvu-drawer-tab="theater"
          onClick={() => setActiveTab("theater")}
        >
          剧场与工坊
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "modules"}
          className={`mvu-drawer-tab${activeTab === "modules" ? " mvu-drawer-tab-active" : ""}`}
          data-mvu-drawer-tab="modules"
          onClick={() => setActiveTab("modules")}
        >
          模块与系统
        </button>
      </nav>

      <div className="mvu-drawer-body">
        {activeTab === "panels" ? (
          <section className="mvu-drawer-section" data-mvu-drawer-pane="panels">
            <h3 className="mvu-drawer-heading">声明式状态与操作面板（0-Token 确定性操作）</h3>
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
                  实时状态变量树 / JSON 检视器（{Object.keys(props.stateSnapshot).length}{" "}
                  个命名空间）
                </summary>
                <pre className="mvu-drawer-item-text">
                  {JSON.stringify(props.stateSnapshot, null, 2)}
                </pre>
              </details>
            ) : null}
          </section>
        ) : null}

        {activeTab === "atlas" ? (
          <section className="mvu-drawer-section" data-mvu-drawer-pane="atlas">
            <h3 className="mvu-drawer-heading">区域拓扑地图与角色微雕</h3>
            {props.worldbookStatus ? (
              <p className="mvu-drawer-item-body" data-mvu-atlas-wb-status="true">
                分支世界书状态：{props.worldbookStatus}
              </p>
            ) : (
              <p className="mvu-drawer-item-body">
                探索地点与角色档案将自动以绿灯关键词写入当前聊天分支专属酒馆世界书（绝不覆盖手写条目）。
              </p>
            )}
            {selectedAtlasView && props.createCustomViewBridge ? (
              <CustomViewHost
                renderer={selectedAtlasView}
                bridge={props.createCustomViewBridge(selectedAtlasView)}
              />
            ) : (
              <p className="mvu-drawer-empty">当前宿主尚未挂载地图拓扑视图</p>
            )}
          </section>
        ) : null}

        {activeTab === "subapi" ? (
          <>
            {props.onSelectSubApiProfile || props.onSelectPaintApiProfile ? (
              <section className="mvu-drawer-section" data-mvu-drawer-pane="subapi-profile">
                <h3 className="mvu-drawer-heading">
                  独立模型通道配置（ConnectionManager Profile）
                </h3>
                {props.onSelectSubApiProfile ? (
                  <div className="mvu-drawer-item">
                    <div className="mvu-drawer-item-title">副 API 数值编译通道</div>
                    <select
                      className="mvu-text-input"
                      data-mvu-subapi-profile-select="true"
                      aria-label="选择副 API 连接配置"
                      value={props.subApiProfileId ?? ""}
                      onChange={(e) => props.onSelectSubApiProfile?.(e.target.value)}
                    >
                      <option value="">自动降级（酒馆默认静默通道）</option>
                      {(props.subApiProfiles ?? []).map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}
                {props.onSelectPaintApiProfile ? (
                  <div className="mvu-drawer-item">
                    <div className="mvu-drawer-item-title">绘画 AI 独立通道（1D 像素工坊专用）</div>
                    <select
                      className="mvu-text-input"
                      data-mvu-paint-profile-select="true"
                      aria-label="选择绘画 AI 连接配置"
                      value={props.paintApiProfileId ?? ""}
                      onChange={(e) => props.onSelectPaintApiProfile?.(e.target.value)}
                    >
                      <option value="">复用副 API 通道 / 酒馆静默通道</option>
                      {(props.subApiProfiles ?? []).map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.label}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}
                <p className="mvu-drawer-item-body" data-mvu-credential-notice="true">
                  {props.credentialNotice ??
                    "所有凭据均由宿主连接管理器原生托管，本扩展绝不落地明文 API Key。"}
                </p>
              </section>
            ) : null}

            {props.onRecompileCurrentFloor ? (
              <section className="mvu-drawer-section" data-mvu-drawer-pane="subapi-recompile">
                <h3 className="mvu-drawer-heading">
                  人工强制重编译（带 &lt;override_hint&gt; 纠偏）
                </h3>
                <div className="mvu-realm-create">
                  <input
                    type="text"
                    className="mvu-text-input"
                    data-mvu-override-hint-input="true"
                    value={overrideHint}
                    placeholder="可选纠偏指令，例如：本回合主角额外损失 15 金币…"
                    onChange={(e) => setOverrideHint(e.target.value)}
                  />
                  <button
                    type="button"
                    className="mvu-btn mvu-touch-btn mvu-btn-primary"
                    data-mvu-recompile-btn="true"
                    onClick={() => props.onRecompileCurrentFloor?.(overrideHint.trim())}
                  >
                    重编译当前楼层
                  </button>
                </div>
              </section>
            ) : null}

            {promptSections.length > 0 ? (
              <section className="mvu-drawer-section" data-mvu-drawer-pane="subapi-charters">
                <h3 className="mvu-drawer-heading">原生宪章与编译法典（支持热编辑与一键还原）</h3>
                {promptSections.map((section) => {
                  const resolved = resolvePromptSection(section, props.subApiPromptOverrides);
                  return (
                    <details
                      key={section.id}
                      className="mvu-drawer-item"
                      data-mvu-prompt-section={section.id}
                    >
                      <summary className="mvu-drawer-row">
                        <span className="mvu-drawer-item-title">
                          {section.title}
                          {resolved.isCustomized ? "（已自定义）" : ""}
                        </span>
                        <span className="mvu-pill mvu-pill-neutral">
                          {resolved.enabled ? "启用" : "停用"}
                        </span>
                      </summary>
                      {section.description ? (
                        <p className="mvu-drawer-item-body">{section.description}</p>
                      ) : null}
                      <div className="mvu-drawer-row">
                        <label className="mvu-switch-label">
                          <input
                            type="checkbox"
                            checked={resolved.enabled}
                            data-mvu-prompt-toggle={section.id}
                            disabled={!props.onUpdatePromptOverride}
                            onChange={(e) =>
                              props.onUpdatePromptOverride?.(section.id, {
                                ...props.subApiPromptOverrides?.[section.id],
                                enabled: e.target.checked,
                              })
                            }
                          />
                          <span>{resolved.enabled ? "已启用" : "已停用"}</span>
                        </label>
                        {resolved.isCustomized && props.onResetPromptOverride ? (
                          <button
                            type="button"
                            className="mvu-btn mvu-touch-btn mvu-btn-compact"
                            data-mvu-prompt-reset={section.id}
                            onClick={() => props.onResetPromptOverride?.(section.id)}
                          >
                            还原默认
                          </button>
                        ) : null}
                      </div>
                      <textarea
                        className="mvu-text-input"
                        rows={4}
                        data-mvu-prompt-editor={section.id}
                        value={resolved.content}
                        readOnly={!props.onUpdatePromptOverride}
                        onChange={(e) =>
                          props.onUpdatePromptOverride?.(section.id, {
                            ...props.subApiPromptOverrides?.[section.id],
                            content: e.target.value,
                          })
                        }
                      />
                    </details>
                  );
                })}
              </section>
            ) : null}

            {props.onChangeSubApiCustomPrompts || props.onChangeSubApiExtraNote ? (
              <section className="mvu-drawer-section" data-mvu-drawer-pane="subapi-slots">
                <h3 className="mvu-drawer-heading">4 槽位自定义追加提示词与常驻补充</h3>
                {props.onChangeSubApiExtraNote ? (
                  <div className="mvu-drawer-item">
                    <div className="mvu-drawer-item-title">常驻附加说明（extraNote）</div>
                    <textarea
                      className="mvu-text-input"
                      rows={2}
                      data-mvu-extranote-input="true"
                      value={props.subApiExtraNote ?? ""}
                      placeholder="常驻注入副 API 系统前缀的自定义规则…"
                      onChange={(e) => props.onChangeSubApiExtraNote?.(e.target.value)}
                    />
                  </div>
                ) : null}
                {props.onChangeSubApiCustomPrompts ? (
                  <>
                    {customPrompts.map((item) => (
                      <div
                        key={item.id}
                        className="mvu-drawer-item"
                        data-mvu-custom-slot-item={item.id}
                      >
                        <div className="mvu-drawer-row">
                          <span className="mvu-pill mvu-pill-info">
                            {CUSTOM_SLOT_LABELS[item.slot]}
                          </span>
                          <div className="mvu-stage-chips">
                            <label className="mvu-switch-label">
                              <input
                                type="checkbox"
                                checked={item.enabled}
                                onChange={(e) =>
                                  handleToggleCustomPrompt(item.id, e.target.checked)
                                }
                              />
                              <span>{item.enabled ? "启用" : "停用"}</span>
                            </label>
                            <button
                              type="button"
                              className="mvu-btn mvu-touch-btn mvu-btn-compact"
                              onClick={() => handleDeleteCustomPrompt(item.id)}
                            >
                              删除
                            </button>
                          </div>
                        </div>
                        <div className="mvu-drawer-item-text">{item.content}</div>
                      </div>
                    ))}
                    <div className="mvu-drawer-item">
                      <select
                        className="mvu-text-input"
                        aria-label="选择注入槽位"
                        value={newSlot}
                        onChange={(e) => setNewSlot(e.target.value as SubApiCustomPromptSlot)}
                      >
                        {(Object.keys(CUSTOM_SLOT_LABELS) as SubApiCustomPromptSlot[]).map(
                          (slotKey) => (
                            <option key={slotKey} value={slotKey}>
                              {CUSTOM_SLOT_LABELS[slotKey]}
                            </option>
                          ),
                        )}
                      </select>
                      <div className="mvu-realm-create">
                        <input
                          type="text"
                          className="mvu-text-input"
                          data-mvu-new-slot-input="true"
                          value={newSlotContent}
                          placeholder="输入槽位追加提示词…"
                          onChange={(e) => setNewSlotContent(e.target.value)}
                        />
                        <button
                          type="button"
                          className="mvu-btn mvu-touch-btn mvu-btn-primary"
                          data-mvu-add-slot-btn="true"
                          disabled={!newSlotContent.trim()}
                          onClick={handleAddCustomPrompt}
                        >
                          添加
                        </button>
                      </div>
                    </div>
                  </>
                ) : null}
              </section>
            ) : null}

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
                  .map((entry) => (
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

            <section className="mvu-drawer-section">
              <h3 className="mvu-drawer-heading">插件熔断状态</h3>
              {circuits.length === 0 ? (
                <p className="mvu-drawer-empty">全部插件运行正常</p>
              ) : (
                circuits.map((c) => (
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
                    {c.lastError ? <div className="mvu-drawer-item-text">{c.lastError}</div> : null}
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
          </>
        ) : null}

        {activeTab === "theater" ? (
          <section className="mvu-drawer-section" data-mvu-drawer-pane="theater">
            <h3 className="mvu-drawer-heading">HD-2D 像素剧场与 1D 像素工坊（共享资产库）</h3>
            {props.onLoadHd2dStage || props.onLoadStudioPaint ? (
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
            ) : null}
            {props.visualNotice ? (
              <p className="mvu-drawer-item-body" data-mvu-visual-notice="true">
                {props.visualNotice}
              </p>
            ) : null}

            {theaterViews.length > 0 ? (
              <>
                <div className="mvu-stage-chips">
                  {theaterViews.map((view) => (
                    <button
                      key={view.id}
                      type="button"
                      className={`mvu-btn mvu-touch-btn mvu-btn-compact${
                        selectedTheaterView?.id === view.id ? " mvu-btn-primary" : ""
                      }`}
                      data-mvu-cview-pick={view.id}
                      onClick={() => setActiveTheaterViewId(view.id)}
                    >
                      {view.title}
                    </button>
                  ))}
                </div>
                {selectedTheaterView && props.createCustomViewBridge ? (
                  <CustomViewHost
                    renderer={selectedTheaterView}
                    bridge={props.createCustomViewBridge(selectedTheaterView)}
                  />
                ) : (
                  <p className="mvu-drawer-empty">当前宿主未接入自定义视图桥接器</p>
                )}
              </>
            ) : (
              <p className="mvu-drawer-empty">
                点击上方按钮按需挂载 HD-2D 像素剧场或 1D 像素工坊（零首屏体积负担）。
              </p>
            )}
          </section>
        ) : null}

        {activeTab === "modules" ? (
          <>
            <section className="mvu-drawer-section" data-mvu-drawer-pane="modules">
              <h3 className="mvu-drawer-heading">模块热开关（关闭即 0 Token）</h3>
              {modules.length === 0 ? (
                <p className="mvu-drawer-empty">当前未注册可管理模块</p>
              ) : (
                modules.map((mod) => (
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
                          onChange={(e) => props.onToggleModule?.(mod.pluginId, e.target.checked)}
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

            {props.onToggleIncludePluginGmPrompts ? (
              <section className="mvu-drawer-section" data-mvu-drawer-pane="main-ai-policy">
                <h3 className="mvu-drawer-heading">主 AI 规则注入策略（零污染护栏）</h3>
                <label className="mvu-toggle-row">
                  <input
                    type="checkbox"
                    data-mvu-include-gm-prompts="true"
                    checked={props.includePluginGmPrompts === true}
                    onChange={(e) => props.onToggleIncludePluginGmPrompts?.(e.target.checked)}
                  />
                  <span>向主 AI 注入内置 GM 规则包（默认关闭，保留你的原版世界书与预设）</span>
                </label>
              </section>
            ) : null}

            <section className="mvu-drawer-section" data-mvu-drawer-pane="realms">
              <h3 className="mvu-drawer-heading">动态副本 / 作用域切换</h3>
              {realms.length === 0 ? (
                <p className="mvu-drawer-empty">当前仅处于默认主世界</p>
              ) : (
                <div className="mvu-realm-list">
                  {realms.map((realm) => {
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
                        <span className="mvu-pill">{realm.kind === "hub" ? "主世界" : "副本"}</span>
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
                    onChange={(e) => setNewRealmName(e.target.value)}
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
                  {MVU_UI_THEME_LIST.map((t) => {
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
                  onChange={(e) => props.onToggleExternalKeyboardEnterSend(e.target.checked)}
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
      <div
        className="mvu-drawer mvu-drawer-inline"
        data-mvu-drawer="true"
        aria-label="MVU 集合控制台"
      >
        {inner}
      </div>
    );
  }

  return (
    <div className="mvu-drawer-backdrop" data-mvu-drawer="true" onClick={props.onClose}>
      <aside
        className="mvu-drawer"
        aria-label="状态与控制抽屉"
        onClick={(e) => e.stopPropagation()}
      >
        {inner}
      </aside>
    </div>
  );
}
