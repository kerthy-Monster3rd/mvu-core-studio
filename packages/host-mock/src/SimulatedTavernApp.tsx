/// <reference path="./css-inline.d.ts" />
import { useState } from "react";
import type {
  FloorRecord,
  PluginCircuitState,
  RealmStateSlot,
  StageCue,
  StagedDraftState,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import type { SubApiDiagnosticEntry } from "@mvu/subapi";
import type { UiModuleToggleItem } from "@mvu/ui";
import mockTavernCss from "./mockTavern.css?inline";
import type { StandaloneLlmPublicConfig, StandaloneLlmSessionUpdate } from "./llmTransport.js";
import type { PluginConformanceReport } from "./pluginConformance.js";
import type { CueTimelineEntry } from "./mockTestPlugins.js";

export type MockChaosMode = "normal" | "think_noise" | "break_json" | "slow_500ms";

export interface SimulatedChatMeta {
  readonly id: string;
  readonly title: string;
  readonly floorCount: number;
}

export interface SimulatedTavernViewState {
  readonly activeChatId: string;
  readonly chats: readonly SimulatedChatMeta[];
  readonly floors: readonly FloorRecord[];
  readonly injectedPrompt: string;
  readonly activeSummary: string;
  readonly worldDomain: WorldDomainSnapshot;
  readonly chaosMode: MockChaosMode;
  readonly enabledPlugins: Readonly<{
    readonly coreStats: boolean;
    readonly questLog: boolean;
  }>;
  readonly questPluginFaultEnabled: boolean;
  readonly circuitStates: readonly PluginCircuitState[];
  readonly activeStageId: string;
  readonly cueTimeline: readonly CueTimelineEntry[];
  readonly lastCues: readonly StageCue[];
  readonly diagnostics: readonly SubApiDiagnosticEntry[];
  readonly walNotice: string | null;
  readonly conformanceReports: readonly PluginConformanceReport[];
  readonly importNotice: string | null;
  // STEP-06 standalone parity fields
  readonly llmConfig?: StandaloneLlmPublicConfig;
  readonly v2Modules?: readonly UiModuleToggleItem[];
  readonly realms?: readonly RealmStateSlot[];
  readonly activeRealmId?: string | null;
  readonly stagedDraft?: StagedDraftState | null;
  readonly portableSaveNotice?: string | null;
  readonly exportedSaveJson?: string;
  readonly visualLazyState?: import("./visualLazyLoader.js").VisualLazyState;
}

export interface SimulatedTavernActions {
  readonly onOpenShell: () => void;
  readonly onSelectChat: (chatId: string) => void;
  readonly onCreateChat: () => void;
  readonly onSendTurn: (text: string) => void;
  readonly onSwipeFloor: (turnUid: string) => void;
  readonly onSwitchSwipe: (turnUid: string, swipeUid: string) => void;
  readonly onEditFloor: (turnUid: string, nextContent: string) => void;
  readonly onDeleteFloor: (turnUid: string) => void;
  readonly onRetryOrRecompute: (turnUid: string) => void;
  readonly onChangeChaosMode: (mode: MockChaosMode) => void;
  readonly onTogglePlugin: (pluginKey: "coreStats" | "questLog", enabled: boolean) => void;
  readonly onToggleQuestFault: (enabled: boolean) => void;
  readonly onSelectStageRenderer: (stageId: string) => void;
  readonly onRunConformance: () => void;
  readonly onLoadBuiltinWorld: () => void;
  readonly onImportCustomJson: (rawCardJson: string, rawWorldbookJson: string) => void;
  readonly onSimulateReloadWal: () => void;
  // STEP-06 standalone parity actions
  readonly onUpdateLlmConfig?: (patch: StandaloneLlmSessionUpdate) => void;
  readonly onClearLlmKeys?: () => void;
  readonly onToggleV2Module?: (pluginId: string, enabled: boolean) => void;
  readonly onCreateDynamicRealm?: (name: string, rulesPrompt?: string) => void;
  readonly onSwitchRealm?: (realmId: string | null) => void;
  readonly onExportPortableSave?: () => void;
  readonly onImportPortableSave?: (rawJson: string) => void;
  // STEP-08d lazy visual pack actions
  readonly onLoadHd2dStage?: () => void;
  readonly onLoadStudioPaint?: () => void;
}

export interface SimulatedTavernAppProps {
  readonly state: SimulatedTavernViewState;
  readonly actions: SimulatedTavernActions;
}

type InspectorTabId = "plugins" | "chaos" | "world" | "llm";

const INSPECTOR_TABS: ReadonlyArray<{ readonly id: InspectorTabId; readonly label: string }> = [
  { id: "plugins", label: "插件与舞台" },
  { id: "chaos", label: "混沌与 WAL" },
  { id: "world", label: "世界与存档" },
  { id: "llm", label: "独立 LLM" },
];

const CHAOS_OPTIONS: ReadonlyArray<{ readonly mode: MockChaosMode; readonly label: string }> = [
  { mode: "normal", label: "正常响应" },
  { mode: "think_noise", label: "注入 <think> 杂音" },
  { mode: "break_json", label: "残缺 JSON 报错" },
  { mode: "slow_500ms", label: "延迟 500ms" },
];

function statusBadgeClass(status: FloorRecord["status"]): string {
  if (status === "committed") return "mvu-badge mvu-badge-ok";
  if (status === "sync_failed") return "mvu-badge mvu-badge-err";
  if (status === "stale") return "mvu-badge mvu-badge-warn";
  return "mvu-badge mvu-badge-accent";
}

function statusLabel(status: FloorRecord["status"]): string {
  if (status === "committed") return "已同步";
  if (status === "sync_failed") return "同步失败";
  if (status === "stale") return "需重算";
  if (status === "syncing_state") return "同步中";
  return status;
}

function roleDisplayName(role: FloorRecord["role"]): string {
  if (role === "assistant") return "叙事引擎";
  if (role === "user") return "玩家输入";
  return "系统";
}

export function SimulatedTavernApp({ state, actions }: SimulatedTavernAppProps) {
  const [draft, setDraft] = useState("");
  const [isInspectorOpen, setIsInspectorOpen] = useState(false);
  const [inspectorTab, setInspectorTab] = useState<InspectorTabId>("plugins");
  const [editingTurnUid, setEditingTurnUid] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [cardJson, setCardJson] = useState("");
  const [wbJson, setWbJson] = useState("");
  const [realmNameInput, setRealmNameInput] = useState("");
  const [sessionApiKeyInput, setSessionApiKeyInput] = useState("");
  const [importSaveJson, setImportSaveJson] = useState("");

  const handleSend = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    actions.onSendTurn(trimmed);
    setDraft("");
  };

  const activeRealm = state.realms?.find((r) => r.realmId === state.activeRealmId) ?? null;

  return (
    <div className="mvu-sim-root" data-testid="simulated-tavern-app">
      <style>{mockTavernCss}</style>

      {/* Top Studio Bar */}
      <header className="mvu-studio-topbar">
        <div className="mvu-studio-topbar-inner">
          <div className="mvu-studio-brand-group">
            <div className="mvu-studio-brand">
              <span className="mvu-studio-logo" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <title>MVU Core Studio</title>
                  <path
                    d="M3 12V4L8 7.5L13 4V12"
                    stroke="#FFFFFF"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <h1 className="mvu-studio-brand-title">MVU Core Studio</h1>
              <span className="mvu-studio-brand-badge">Workbench</span>
            </div>

            <span className="mvu-studio-divider" aria-hidden="true" />

            <div className="mvu-studio-session-bar">
              <select
                aria-label="切换会话"
                className="mvu-studio-session-select"
                value={state.activeChatId}
                onChange={(e) => actions.onSelectChat(e.target.value)}
              >
                {state.chats.map((chat) => (
                  <option key={chat.id} value={chat.id}>
                    {chat.title} ({chat.floorCount})
                  </option>
                ))}
              </select>
              <button type="button" className="mvu-btn mvu-btn-sm" onClick={actions.onCreateChat}>
                + 新建会话
              </button>
            </div>
          </div>

          <div className="mvu-studio-topbar-actions">
            <button
              type="button"
              className="mvu-btn mvu-btn-primary"
              data-mvu-open-shell="true"
              onClick={actions.onOpenShell}
            >
              打开 MVU 控制台
            </button>
            <button
              type="button"
              className={isInspectorOpen ? "mvu-btn mvu-btn-active" : "mvu-btn"}
              data-mvu-toggle-inspector="true"
              aria-expanded={isInspectorOpen}
              onClick={() => setIsInspectorOpen((prev) => !prev)}
            >
              调试面板
            </button>
          </div>
        </div>
      </header>

      {/* Main Centered Narrative Stage */}
      <main className="mvu-studio-main">
        <div className="mvu-studio-stage">
          {state.floors.length === 0 ? (
            <section className="mvu-empty-card" aria-label="欢迎工作台">
              <div className="mvu-empty-icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <title>MVU Studio</title>
                  <path
                    d="M12 3L14.6 8.6L20.5 9.4L16.2 13.6L17.2 19.5L12 16.7L6.8 19.5L7.8 13.6L3.5 9.4L9.4 8.6L12 3Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h2 className="mvu-empty-title">开启你的 MVU 互动叙事</h2>
              <p className="mvu-empty-desc">
                选择下方快捷场景即刻体验确定性状态推演、时间轴回溯与视觉舞台联动，或在底部输入任意剧情开始。
              </p>
              <div className="mvu-starter-pills">
                <button
                  type="button"
                  className="mvu-starter-pill"
                  onClick={actions.onLoadBuiltinWorld}
                >
                  载入奇幻世界
                </button>
                <button
                  type="button"
                  className="mvu-starter-pill mvu-starter-pill-primary"
                  onClick={() =>
                    actions.onSendTurn(
                      "我推开微光酒馆的橡木门，打量着炉火旁的守望者，清点出发前的补给。",
                    )
                  }
                >
                  发送首轮剧情
                </button>
                <button type="button" className="mvu-starter-pill" onClick={actions.onOpenShell}>
                  打开 MVU 控制台
                </button>
              </div>
              {state.importNotice ? (
                <div className="mvu-empty-notice">{state.importNotice}</div>
              ) : null}
            </section>
          ) : (
            <>
              <div className="mvu-stage-meta-strip">
                <div className="mvu-stage-meta-group">
                  <span className="mvu-badge">{state.worldDomain.worldId}</span>
                  {activeRealm ? (
                    <span className="mvu-badge mvu-badge-accent">副本：{activeRealm.name}</span>
                  ) : null}
                  {state.chaosMode !== "normal" ? (
                    <span className="mvu-badge mvu-badge-warn">混沌：{state.chaosMode}</span>
                  ) : null}
                </div>
                <span className="mvu-badge">{state.floors.length} 轮记录</span>
              </div>

              <div className="mvu-timeline">
                {state.floors.map((floor, idx) => {
                  const swipes = floor.swipes ?? [];
                  const activeIdx = swipes.findIndex((s) => s.swipeUid === floor.activeSwipeUid);
                  const isEditing = editingTurnUid === floor.turnUid;
                  const cardClass =
                    floor.role === "assistant"
                      ? "mvu-floor-card mvu-floor-card-assistant"
                      : "mvu-floor-card";

                  return (
                    <article key={floor.turnUid} className={cardClass}>
                      <div className="mvu-floor-header">
                        <div className="mvu-floor-meta">
                          <span className="mvu-floor-role">{roleDisplayName(floor.role)}</span>
                          <span className="mvu-floor-index">#{idx + 1}</span>
                          {swipes.length > 0 ? (
                            <span className="mvu-floor-swipe-tag">
                              Swipe {Math.max(0, activeIdx) + 1}/{swipes.length}
                            </span>
                          ) : null}
                        </div>
                        <span className={statusBadgeClass(floor.status)}>
                          {statusLabel(floor.status)}
                        </span>
                      </div>

                      {isEditing ? (
                        <div className="mvu-floor-edit-box">
                          <textarea
                            className="mvu-textarea"
                            aria-label="编辑楼层内容"
                            value={editText}
                            onChange={(e) => setEditText(e.target.value)}
                          />
                          <div className="mvu-row">
                            <button
                              type="button"
                              className="mvu-btn mvu-btn-sm mvu-btn-primary"
                              onClick={() => {
                                actions.onEditFloor(floor.turnUid, editText);
                                setEditingTurnUid(null);
                              }}
                            >
                              保存修改
                            </button>
                            <button
                              type="button"
                              className="mvu-btn mvu-btn-sm mvu-btn-ghost"
                              onClick={() => setEditingTurnUid(null)}
                            >
                              取消
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="mvu-floor-body">{floor.content}</p>
                      )}

                      {floor.role === "assistant" && !isEditing ? (
                        <div className="mvu-floor-footer">
                          <div className="mvu-floor-actions">
                            {swipes.length > 1 ? (
                              <>
                                <button
                                  type="button"
                                  className="mvu-btn mvu-btn-xs mvu-btn-ghost"
                                  onClick={() => {
                                    const prev =
                                      swipes[(activeIdx - 1 + swipes.length) % swipes.length];
                                    if (prev) actions.onSwitchSwipe(floor.turnUid, prev.swipeUid);
                                  }}
                                >
                                  ← 上一版
                                </button>
                                <button
                                  type="button"
                                  className="mvu-btn mvu-btn-xs mvu-btn-ghost"
                                  onClick={() => {
                                    const next = swipes[(activeIdx + 1) % swipes.length];
                                    if (next) actions.onSwitchSwipe(floor.turnUid, next.swipeUid);
                                  }}
                                >
                                  下一版 →
                                </button>
                              </>
                            ) : null}
                            <button
                              type="button"
                              className="mvu-btn mvu-btn-xs mvu-btn-ghost"
                              onClick={() => actions.onSwipeFloor(floor.turnUid)}
                            >
                              新建 Swipe
                            </button>
                            <button
                              type="button"
                              className="mvu-btn mvu-btn-xs mvu-btn-ghost"
                              onClick={() => {
                                setEditingTurnUid(floor.turnUid);
                                setEditText(floor.content);
                              }}
                            >
                              编辑
                            </button>
                            {floor.status === "sync_failed" || floor.status === "stale" ? (
                              <button
                                type="button"
                                className="mvu-btn mvu-btn-xs mvu-btn-active"
                                onClick={() => actions.onRetryOrRecompute(floor.turnUid)}
                              >
                                重试 / 重算
                              </button>
                            ) : null}
                          </div>

                          <button
                            type="button"
                            className="mvu-btn mvu-btn-xs mvu-btn-danger"
                            onClick={() => actions.onDeleteFloor(floor.turnUid)}
                          >
                            删除
                          </button>
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </main>

      {/* Docked Bottom Composer */}
      <footer className="mvu-composer-dock">
        <div className="mvu-composer-inner">
          <div className="mvu-composer-input-row">
            <input
              type="text"
              className="mvu-composer-input"
              placeholder="输入剧情指令，与 MVU 状态引擎实时交互…"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                  handleSend();
                }
              }}
            />
            <button
              type="button"
              className="mvu-btn mvu-btn-primary"
              disabled={draft.trim().length === 0}
              onClick={handleSend}
            >
              发送
            </button>
          </div>
          <div className="mvu-composer-chips">
            <span className="mvu-chip-label">快捷测试：</span>
            <button
              type="button"
              className="mvu-chip"
              onClick={() => actions.onSendTurn("我扛起沉重的铁箱前进，不慎拉伤了肩膀 (heavy)")}
            >
              受伤
            </button>
            <button
              type="button"
              className="mvu-chip"
              onClick={() => actions.onSendTurn("在微光酒馆饮下治疗药水休整 (heal)")}
            >
              回血
            </button>
            <button
              type="button"
              className="mvu-chip"
              onClick={() => actions.onSendTurn("突袭遗迹守卫 [think_noise]")}
            >
              混沌清洗
            </button>
          </div>
        </div>
      </footer>

      {/* Collapsible Dev Inspector Drawer */}
      {isInspectorOpen ? (
        <div
          className="mvu-drawer-backdrop"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsInspectorOpen(false);
            }
          }}
        >
          <aside className="mvu-drawer" aria-label="调试面板">
            <div className="mvu-drawer-head">
              <h2 className="mvu-drawer-title">
                <span>调试面板</span>
                <span className="mvu-badge">Inspector</span>
              </h2>
              <button
                type="button"
                className="mvu-btn mvu-btn-sm mvu-btn-ghost"
                aria-label="关闭调试面板"
                onClick={() => setIsInspectorOpen(false)}
              >
                关闭
              </button>
            </div>

            <div className="mvu-drawer-tabs" role="tablist" aria-label="调试面板分页">
              {INSPECTOR_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={inspectorTab === tab.id}
                  className={
                    inspectorTab === tab.id
                      ? "mvu-drawer-tab mvu-drawer-tab-active"
                      : "mvu-drawer-tab"
                  }
                  onClick={() => setInspectorTab(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="mvu-drawer-body">
              {inspectorTab === "plugins" ? (
                <>
                  <section className="mvu-inspector-card">
                    <div className="mvu-inspector-card-head">
                      <h3 className="mvu-inspector-card-title">插件热插拔</h3>
                      <button
                        type="button"
                        className="mvu-btn mvu-btn-xs mvu-btn-primary"
                        onClick={actions.onRunConformance}
                      >
                        运行契约自检
                      </button>
                    </div>

                    <div className="mvu-stack">
                      <label className="mvu-toggle-item">
                        <input
                          type="checkbox"
                          checked={state.enabledPlugins.coreStats}
                          onChange={(e) => actions.onTogglePlugin("coreStats", e.target.checked)}
                        />
                        <span>@mvu/plugin-core-stats-ref（数值 / 背包 / 关系）</span>
                      </label>
                      <label className="mvu-toggle-item">
                        <input
                          type="checkbox"
                          checked={state.enabledPlugins.questLog}
                          onChange={(e) => actions.onTogglePlugin("questLog", e.target.checked)}
                        />
                        <span>quest-log-demo（任务进度 · 多插件并跑）</span>
                      </label>
                      <label className="mvu-toggle-item">
                        <input
                          type="checkbox"
                          checked={state.questPluginFaultEnabled}
                          onChange={(e) => actions.onToggleQuestFault(e.target.checked)}
                        />
                        <span>故障注入：让 quest-log-demo 抛错（验证自动熔断隔离）</span>
                      </label>
                    </div>

                    {state.v2Modules && state.v2Modules.length > 0 ? (
                      <div className="mvu-row">
                        {state.v2Modules.map((mod) => (
                          <label key={mod.pluginId} className="mvu-badge">
                            <input
                              type="checkbox"
                              checked={mod.enabled}
                              disabled={!mod.toggleable}
                              onChange={(e) =>
                                actions.onToggleV2Module?.(mod.pluginId, e.target.checked)
                              }
                            />
                            <span>
                              {mod.displayName ?? mod.pluginId} ({mod.enabled ? "启用" : "休眠"})
                            </span>
                          </label>
                        ))}
                      </div>
                    ) : null}

                    {state.circuitStates.length > 0 ? (
                      <div className="mvu-row">
                        {state.circuitStates.map((circuit) => (
                          <span
                            key={circuit.pluginId}
                            className={
                              circuit.status === "circuit_open"
                                ? "mvu-badge mvu-badge-err"
                                : circuit.status === "degraded"
                                  ? "mvu-badge mvu-badge-warn"
                                  : "mvu-badge mvu-badge-ok"
                            }
                          >
                            {circuit.pluginId}: {circuit.status}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </section>

                  <section className="mvu-inspector-card">
                    <h3 className="mvu-inspector-card-title">视觉舞台与按需扩展</h3>
                    <div className="mvu-row">
                      <button
                        type="button"
                        className={
                          state.activeStageId === "neutral-card-stage"
                            ? "mvu-btn mvu-btn-sm mvu-btn-active"
                            : "mvu-btn mvu-btn-sm"
                        }
                        onClick={() => actions.onSelectStageRenderer("neutral-card-stage")}
                      >
                        默认卡片舞台
                      </button>
                      <button
                        type="button"
                        className={
                          state.activeStageId === "cue-timeline-stage"
                            ? "mvu-btn mvu-btn-sm mvu-btn-active"
                            : "mvu-btn mvu-btn-sm"
                        }
                        onClick={() => actions.onSelectStageRenderer("cue-timeline-stage")}
                      >
                        信号时间轴 ({state.cueTimeline.length})
                      </button>
                      {actions.onLoadHd2dStage ? (
                        <button
                          type="button"
                          className={
                            state.activeStageId === "hd2d-pixel-theater" ||
                            state.visualLazyState?.stageStatus === "ready"
                              ? "mvu-btn mvu-btn-sm mvu-btn-active"
                              : "mvu-btn mvu-btn-sm"
                          }
                          disabled={state.visualLazyState?.stageStatus === "loading"}
                          onClick={() => actions.onLoadHd2dStage?.()}
                        >
                          {state.visualLazyState?.stageStatus === "loading"
                            ? "加载 HD-2D 剧场…"
                            : state.visualLazyState?.stageStatus === "ready"
                              ? "HD-2D 剧场已挂载"
                              : "懒加载 HD-2D 剧场"}
                        </button>
                      ) : null}
                      {actions.onLoadStudioPaint ? (
                        <button
                          type="button"
                          className={
                            state.visualLazyState?.studioStatus === "ready"
                              ? "mvu-btn mvu-btn-sm mvu-btn-active"
                              : "mvu-btn mvu-btn-sm"
                          }
                          disabled={state.visualLazyState?.studioStatus === "loading"}
                          onClick={() => actions.onLoadStudioPaint?.()}
                        >
                          {state.visualLazyState?.studioStatus === "loading"
                            ? "加载 1D 工坊…"
                            : state.visualLazyState?.studioStatus === "ready"
                              ? "1D 像素工坊已挂载"
                              : "懒加载 1D 像素工坊"}
                        </button>
                      ) : null}
                    </div>

                    {state.visualLazyState?.notice ? (
                      <p className="mvu-inspector-desc">{state.visualLazyState.notice}</p>
                    ) : null}

                    {state.activeStageId === "cue-timeline-stage" &&
                    state.cueTimeline.length > 0 ? (
                      <pre className="mvu-codebox">
                        {state.cueTimeline
                          .slice(-4)
                          .map(
                            (entry) =>
                              `#${entry.seq} [${entry.worldId}] cues=${
                                entry.cues.map((c) => c.type).join(",") || "none"
                              }`,
                          )
                          .join("\n")}
                      </pre>
                    ) : null}
                  </section>

                  <section className="mvu-inspector-card">
                    <h3 className="mvu-inspector-card-title">状态摘要与上下文回注</h3>
                    <pre className="mvu-codebox">{`活跃状态摘要：\n${state.activeSummary}`}</pre>
                    <pre className="mvu-codebox">
                      {`extension_prompts['mvu_core_studio']:\n${
                        state.injectedPrompt.length > 0 ? state.injectedPrompt : "(空字符串)"
                      }`}
                    </pre>
                  </section>

                  {state.conformanceReports.length > 0 ? (
                    <section className="mvu-inspector-card">
                      <h3 className="mvu-inspector-card-title">契约自检报告</h3>
                      <div className="mvu-stack">
                        {state.conformanceReports.map((report) => (
                          <div key={report.pluginId} className="mvu-stack">
                            <div className="mvu-inspector-card-head">
                              <strong>
                                {report.pluginId} v{report.version}
                              </strong>
                              <span
                                className={
                                  report.allPassed
                                    ? "mvu-badge mvu-badge-ok"
                                    : "mvu-badge mvu-badge-err"
                                }
                              >
                                {report.allPassed ? "全部通过" : "存在不合规"}
                              </span>
                            </div>
                            {report.checks.map((chk) => (
                              <div key={chk.id} className="mvu-check-item">
                                <span>
                                  {chk.passed ? "✓" : "✕"} {chk.label}
                                </span>
                                <span className="mvu-check-detail">{chk.detail}</span>
                              </div>
                            ))}
                          </div>
                        ))}
                      </div>
                    </section>
                  ) : null}
                </>
              ) : null}

              {inspectorTab === "chaos" ? (
                <>
                  <section className="mvu-inspector-card">
                    <h3 className="mvu-inspector-card-title">副 API 混沌模式</h3>
                    <p className="mvu-inspector-desc">
                      模拟异常网络、思考标签污染或损坏 JSON，验证 MVU 清洗管线与失败隔离。
                    </p>
                    <div className="mvu-row">
                      {CHAOS_OPTIONS.map((opt) => (
                        <button
                          key={opt.mode}
                          type="button"
                          className={
                            state.chaosMode === opt.mode
                              ? "mvu-btn mvu-btn-sm mvu-btn-active"
                              : "mvu-btn mvu-btn-sm"
                          }
                          onClick={() => actions.onChangeChaosMode(opt.mode)}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                    <div className="mvu-row">
                      <button
                        type="button"
                        className="mvu-btn mvu-btn-sm mvu-btn-danger"
                        onClick={() => actions.onSendTurn("遭遇网络异常 [break_json]")}
                      >
                        触发单轮残缺 JSON 故障
                      </button>
                    </div>
                  </section>

                  <section className="mvu-inspector-card">
                    <div className="mvu-inspector-card-head">
                      <h3 className="mvu-inspector-card-title">WAL 崩溃恢复</h3>
                      {state.walNotice ? (
                        <span className="mvu-badge">{state.walNotice}</span>
                      ) : null}
                    </div>
                    <p className="mvu-inspector-desc">
                      模拟页面意外关闭或杀后台，检验 IndexedDB / WAL 日志补写恢复链路。
                    </p>
                    <div className="mvu-row">
                      <button
                        type="button"
                        className="mvu-btn mvu-btn-sm"
                        onClick={actions.onSimulateReloadWal}
                      >
                        模拟杀后台刷新（触发 WAL 补写恢复）
                      </button>
                    </div>
                  </section>

                  <section className="mvu-inspector-card">
                    <div className="mvu-inspector-card-head">
                      <h3 className="mvu-inspector-card-title">副 API 诊断日志</h3>
                      <span className="mvu-badge">{state.diagnostics.length} 条</span>
                    </div>
                    {state.diagnostics.length === 0 ? (
                      <p className="mvu-inspector-desc">暂无异常诊断记录。</p>
                    ) : (
                      <pre className="mvu-codebox">
                        {state.diagnostics
                          .slice(-6)
                          .map((d) => `[${d.failureKind}] ${d.reason} (${d.elapsedMs}ms)`)
                          .join("\n")}
                      </pre>
                    )}
                  </section>
                </>
              ) : null}

              {inspectorTab === "world" ? (
                <>
                  <section className="mvu-inspector-card">
                    <div className="mvu-inspector-card-head">
                      <h3 className="mvu-inspector-card-title">World Domain 设定集</h3>
                      <button
                        type="button"
                        className="mvu-btn mvu-btn-xs mvu-btn-primary"
                        onClick={actions.onLoadBuiltinWorld}
                      >
                        载入内置奇幻世界
                      </button>
                    </div>
                    <pre className="mvu-codebox">
                      {`worldId: ${state.worldDomain.worldId}\ncharacterId: ${state.worldDomain.characterId}\nloreEntries: ${state.worldDomain.loreEntries.length} 条`}
                    </pre>
                    {state.importNotice ? (
                      <p className="mvu-inspector-desc">{state.importNotice}</p>
                    ) : null}

                    <div className="mvu-stack">
                      <textarea
                        className="mvu-textarea"
                        placeholder="可选：粘贴角色卡 JSON（V1 / V2 / V3）"
                        value={cardJson}
                        onChange={(e) => setCardJson(e.target.value)}
                      />
                      <textarea
                        className="mvu-textarea"
                        placeholder="可选：粘贴世界书 JSON"
                        value={wbJson}
                        onChange={(e) => setWbJson(e.target.value)}
                      />
                      <button
                        type="button"
                        className="mvu-btn mvu-btn-sm"
                        onClick={() => actions.onImportCustomJson(cardJson, wbJson)}
                      >
                        解析并隔离导入自定义 JSON
                      </button>
                    </div>
                  </section>

                  <section className="mvu-inspector-card">
                    <h3 className="mvu-inspector-card-title">动态副本（Dynamic Realms）</h3>
                    <div className="mvu-row">
                      <input
                        type="text"
                        className="mvu-input"
                        placeholder="动态副本名称（如：黑雾怪谈）"
                        value={realmNameInput}
                        onChange={(e) => setRealmNameInput(e.target.value)}
                      />
                      <button
                        type="button"
                        className="mvu-btn mvu-btn-sm"
                        onClick={() => {
                          const trimmed = realmNameInput.trim() || "AI 原创动态副本";
                          actions.onCreateDynamicRealm?.(trimmed);
                          setRealmNameInput("");
                        }}
                      >
                        + 新建副本
                      </button>
                      {state.activeRealmId ? (
                        <button
                          type="button"
                          className="mvu-btn mvu-btn-sm mvu-btn-active"
                          onClick={() => actions.onSwitchRealm?.(null)}
                        >
                          返回主世界
                        </button>
                      ) : null}
                    </div>
                    {state.realms && state.realms.length > 0 ? (
                      <div className="mvu-row">
                        {state.realms.map((realm) => (
                          <button
                            key={realm.realmId}
                            type="button"
                            className={
                              realm.realmId === state.activeRealmId
                                ? "mvu-btn mvu-btn-xs mvu-btn-active"
                                : "mvu-btn mvu-btn-xs"
                            }
                            onClick={() => actions.onSwitchRealm?.(realm.realmId)}
                          >
                            {realm.name}
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </section>

                  <section className="mvu-inspector-card">
                    <div className="mvu-inspector-card-head">
                      <h3 className="mvu-inspector-card-title">.mvusave.json 便携存档</h3>
                      {state.portableSaveNotice ? (
                        <span className="mvu-badge">{state.portableSaveNotice}</span>
                      ) : null}
                    </div>
                    <div className="mvu-row">
                      <button
                        type="button"
                        className="mvu-btn mvu-btn-sm mvu-btn-primary"
                        onClick={() => actions.onExportPortableSave?.()}
                      >
                        导出 .mvusave.json
                      </button>
                    </div>
                    {state.exportedSaveJson ? (
                      <textarea
                        className="mvu-textarea"
                        aria-label="导出的便携存档 JSON"
                        readOnly
                        value={state.exportedSaveJson}
                      />
                    ) : null}
                    <textarea
                      className="mvu-textarea"
                      placeholder="粘贴 .mvusave.json 存档内容后点击导入"
                      value={importSaveJson}
                      onChange={(e) => setImportSaveJson(e.target.value)}
                    />
                    <button
                      type="button"
                      className="mvu-btn mvu-btn-sm"
                      onClick={() => actions.onImportPortableSave?.(importSaveJson)}
                    >
                      导入 .mvusave.json 便携存档
                    </button>
                  </section>
                </>
              ) : null}

              {inspectorTab === "llm" ? (
                state.llmConfig ? (
                  <section className="mvu-inspector-card" data-testid="standalone-parity-panel">
                    <div className="mvu-inspector-card-head">
                      <h3 className="mvu-inspector-card-title">独立端 LLM 直连配置</h3>
                      <span className="mvu-badge">
                        {state.llmConfig.hasPrimaryKey
                          ? "内存 Key 已装载（刷新即清）"
                          : "无 Key（本地代理）"}
                      </span>
                    </div>

                    <div className="mvu-stack">
                      <label className="mvu-stack">
                        <span className="mvu-inspector-desc">传输模式</span>
                        <select
                          className="mvu-select"
                          value={state.llmConfig.mode}
                          onChange={(e) =>
                            actions.onUpdateLlmConfig?.({
                              mode:
                                e.target.value === "openai_compatible"
                                  ? "openai_compatible"
                                  : "offline_mock",
                            })
                          }
                        >
                          <option value="offline_mock">离线模拟剧本 (Offline Mock)</option>
                          <option value="openai_compatible">OpenAI 兼容直连 / 本地代理</option>
                        </select>
                      </label>

                      {state.llmConfig.mode === "openai_compatible" ? (
                        <div className="mvu-stack">
                          <input
                            type="text"
                            className="mvu-input"
                            placeholder="OpenAI Base URL (如 http://localhost:11434/v1)"
                            value={state.llmConfig.primaryBaseUrl}
                            onChange={(e) =>
                              actions.onUpdateLlmConfig?.({ primaryBaseUrl: e.target.value })
                            }
                          />
                          <input
                            type="text"
                            className="mvu-input"
                            placeholder="模型名 (如 gpt-4o-mini / qwen2.5)"
                            value={state.llmConfig.primaryModel}
                            onChange={(e) =>
                              actions.onUpdateLlmConfig?.({ primaryModel: e.target.value })
                            }
                          />
                          <div className="mvu-row">
                            <input
                              type="password"
                              className="mvu-input"
                              placeholder="会话 API Key（仅存内存，刷新即清）"
                              value={sessionApiKeyInput}
                              onChange={(e) => {
                                setSessionApiKeyInput(e.target.value);
                                actions.onUpdateLlmConfig?.({
                                  primarySessionApiKey: e.target.value,
                                });
                              }}
                            />
                            <button
                              type="button"
                              className="mvu-btn mvu-btn-sm"
                              onClick={() => {
                                setSessionApiKeyInput("");
                                actions.onClearLlmKeys?.();
                              }}
                            >
                              清除内存 Key
                            </button>
                          </div>
                        </div>
                      ) : (
                        <p className="mvu-inspector-desc">
                          当前处于离线剧本模式，无需配置外部 API
                          Key，所有对话与状态推演均在本地完成。
                        </p>
                      )}
                    </div>
                  </section>
                ) : (
                  <section className="mvu-inspector-card">
                    <h3 className="mvu-inspector-card-title">独立端 LLM 直连配置</h3>
                    <p className="mvu-inspector-desc">当前宿主环境未启用独立端直连配置项。</p>
                  </section>
                )
              ) : null}
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
