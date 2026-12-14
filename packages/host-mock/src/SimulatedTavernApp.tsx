/// <reference path="./css-inline.d.ts" />
import { useState } from "react";
import type {
  FloorRecord,
  PluginCircuitState,
  RealmStateSlot,
  StageCue,
  StagedDraftState,
  WorldDomainSnapshot
} from "@mvu/protocol";
import type { SubApiDiagnosticEntry } from "@mvu/subapi";
import type { UiModuleToggleItem } from "@mvu/ui";
import mockTavernCss from "./mockTavern.css?inline";
import type {
  StandaloneLlmPublicConfig,
  StandaloneLlmSessionUpdate
} from "./llmTransport.js";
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

function statusBadgeClass(status: FloorRecord["status"]): string {
  if (status === "committed") return "mvu-sim-badge mvu-sim-badge-ok";
  if (status === "sync_failed") return "mvu-sim-badge mvu-sim-badge-err";
  if (status === "stale") return "mvu-sim-badge mvu-sim-badge-warn";
  return "mvu-sim-badge";
}

export function SimulatedTavernApp({ state, actions }: SimulatedTavernAppProps) {
  const [draft, setDraft] = useState("");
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

  return (
    <div className="mvu-sim-root" data-testid="simulated-tavern-app">
      <style>{mockTavernCss}</style>

      <header className="mvu-sim-header">
        <div>
          <h1 className="mvu-sim-title">MVU Core Studio · 独立模拟酒馆 & 插件验证台</h1>
          <p className="mvu-sim-subtitle">
            离线模拟 SillyTavern 宿主环境（点击右侧按钮或右下角悬浮球可展开全屏手机 RPG 壳）
          </p>
        </div>
        <div className="mvu-sim-row">
          <button
            type="button"
            className="mvu-sim-btn mvu-sim-btn-primary"
            onClick={actions.onOpenShell}
          >
            展开全屏手机 RPG 壳
          </button>
        </div>
      </header>

      <div className="mvu-sim-grid">
        {/* Left Column: Simulated Tavern Chat & Timeline Controls */}
        <div>
          <section className="mvu-sim-panel">
            <h2 className="mvu-sim-panel-title">
              <span>1. 模拟酒馆会话与主对话回注窥视</span>
              <button type="button" className="mvu-sim-btn" onClick={actions.onCreateChat}>
                + 新建聊天
              </button>
            </h2>
            <div className="mvu-sim-row">
              {state.chats.map(chat => (
                <button
                  key={chat.id}
                  type="button"
                  className={
                    chat.id === state.activeChatId
                      ? "mvu-sim-btn mvu-sim-btn-active"
                      : "mvu-sim-btn"
                  }
                  onClick={() => actions.onSelectChat(chat.id)}
                >
                  {chat.title} ({chat.floorCount})
                </button>
              ))}
            </div>
            <pre className="mvu-sim-codebox">
              {`extension_prompts['mvu_core_studio']:\n${
                state.injectedPrompt.length > 0 ? state.injectedPrompt : "(已清零：空字符串)"
              }`}
            </pre>
          </section>

          <section className="mvu-sim-panel">
            <h2 className="mvu-sim-panel-title">
              <span>2. 模拟聊天楼层（时空回溯操作台）</span>
              <span className="mvu-sim-badge">{state.floors.length} 层</span>
            </h2>

            {state.floors.length === 0 ? (
              <p className="mvu-sim-subtitle">
                当前聊天为空。在下方输入剧情（或点快捷词）发出第一轮对话。
              </p>
            ) : (
              state.floors.map((floor, idx) => {
                const swipes = floor.swipes ?? [];
                const activeIdx = swipes.findIndex(s => s.swipeUid === floor.activeSwipeUid);
                const isEditing = editingTurnUid === floor.turnUid;
                return (
                  <article key={floor.turnUid} className="mvu-sim-floor">
                    <div className="mvu-sim-floor-head">
                      <span>
                        #{idx + 1} · {floor.role} · <code>{floor.turnUid}</code>
                        {swipes.length > 0
                          ? ` · Swipe ${Math.max(0, activeIdx) + 1}/${swipes.length}`
                          : ""}
                      </span>
                      <span className={statusBadgeClass(floor.status)}>{floor.status}</span>
                    </div>

                    {isEditing ? (
                      <div>
                        <textarea
                          className="mvu-sim-textarea"
                          value={editText}
                          onChange={e => setEditText(e.target.value)}
                        />
                        <div className="mvu-sim-row" style={{ marginTop: "6px" }}>
                          <button
                            type="button"
                            className="mvu-sim-btn mvu-sim-btn-primary"
                            onClick={() => {
                              actions.onEditFloor(floor.turnUid, editText);
                              setEditingTurnUid(null);
                            }}
                          >
                            保存改文（标记 stale）
                          </button>
                          <button
                            type="button"
                            className="mvu-sim-btn"
                            onClick={() => setEditingTurnUid(null)}
                          >
                            取消
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="mvu-sim-floor-body">{floor.content}</p>
                    )}

                    {floor.role === "assistant" && !isEditing ? (
                      <div className="mvu-sim-row">
                        {swipes.length > 1 ? (
                          <>
                            <button
                              type="button"
                              className="mvu-sim-btn"
                              onClick={() => {
                                const prev =
                                  swipes[(activeIdx - 1 + swipes.length) % swipes.length];
                                if (prev) actions.onSwitchSwipe(floor.turnUid, prev.swipeUid);
                              }}
                            >
                              ← 上一 Swipe
                            </button>
                            <button
                              type="button"
                              className="mvu-sim-btn"
                              onClick={() => {
                                const next = swipes[(activeIdx + 1) % swipes.length];
                                if (next) actions.onSwitchSwipe(floor.turnUid, next.swipeUid);
                              }}
                            >
                              下一 Swipe →
                            </button>
                          </>
                        ) : null}
                        <button
                          type="button"
                          className="mvu-sim-btn"
                          onClick={() => actions.onSwipeFloor(floor.turnUid)}
                        >
                          新建 Swipe
                        </button>
                        <button
                          type="button"
                          className="mvu-sim-btn"
                          onClick={() => {
                            setEditingTurnUid(floor.turnUid);
                            setEditText(floor.content);
                          }}
                        >
                          编辑正文
                        </button>
                        {floor.status === "sync_failed" || floor.status === "stale" ? (
                          <button
                            type="button"
                            className="mvu-sim-btn mvu-sim-btn-primary"
                            onClick={() => actions.onRetryOrRecompute(floor.turnUid)}
                          >
                            重试 / 重算
                          </button>
                        ) : null}
                        <button
                          type="button"
                          className="mvu-sim-btn mvu-sim-btn-danger"
                          onClick={() => actions.onDeleteFloor(floor.turnUid)}
                        >
                          删楼
                        </button>
                      </div>
                    ) : null}
                  </article>
                );
              })
            )}

            <div className="mvu-sim-row" style={{ marginBottom: "8px" }}>
              <button
                type="button"
                className="mvu-sim-btn"
                onClick={() => actions.onSendTurn("我扛起沉重的铁箱前进 (heavy)")}
              >
                快捷：搬重箱 (heavy)
              </button>
              <button
                type="button"
                className="mvu-sim-btn"
                onClick={() => actions.onSendTurn("在酒馆饮下治疗药水休整 (heal)")}
              >
                快捷：回血 (heal)
              </button>
              <button
                type="button"
                className="mvu-sim-btn"
                onClick={() => actions.onSendTurn("突袭遗迹守卫 [think_noise]")}
              >
                快捷：思考杂音清洗
              </button>
              <button
                type="button"
                className="mvu-sim-btn"
                onClick={() => actions.onSendTurn("遭遇网络异常 [break_json]")}
              >
                快捷：残缺 JSON 失败
              </button>
            </div>

            <div className="mvu-sim-row">
              <input
                type="text"
                className="mvu-sim-input"
                placeholder="输入一轮模拟剧情，测试副 API 状态同步..."
                value={draft}
                onChange={e => setDraft(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing) {
                    handleSend();
                  }
                }}
              />
              <button
                type="button"
                className="mvu-sim-btn mvu-sim-btn-primary"
                onClick={handleSend}
              >
                发送一轮
              </button>
            </div>
          </section>
        </div>

        {/* Right Column: Plugin Hot-Swap, Chaos Controls, Conformance & World Import */}
        <div>
          <section className="mvu-sim-panel">
            <h2 className="mvu-sim-panel-title">
              <span>3. 插件热插拔 & 视觉舞台插座</span>
              <button
                type="button"
                className="mvu-sim-btn mvu-sim-btn-primary"
                onClick={actions.onRunConformance}
              >
                运行插件契约自检
              </button>
            </h2>

            <label className="mvu-sim-toggle">
              <input
                type="checkbox"
                checked={state.enabledPlugins.coreStats}
                onChange={e => actions.onTogglePlugin("coreStats", e.target.checked)}
              />
              <span>1 号插件：@mvu/plugin-core-stats-ref（数值/背包/关系）</span>
            </label>
            <label className="mvu-sim-toggle">
              <input
                type="checkbox"
                checked={state.enabledPlugins.questLog}
                onChange={e => actions.onTogglePlugin("questLog", e.target.checked)}
              />
              <span>2 号测试插件：quest-log-demo（任务进度 · 验证多插件并跑）</span>
            </label>
            <label className="mvu-sim-toggle">
              <input
                type="checkbox"
                checked={state.questPluginFaultEnabled}
                onChange={e => actions.onToggleQuestFault(e.target.checked)}
              />
              <span>故障注入：让 2 号插件抛错（连跑 3 轮验证自动熔断隔离）</span>
            </label>

            <pre className="mvu-sim-codebox">{`当前活跃状态摘要：\n${state.activeSummary}`}</pre>

            <div className="mvu-sim-row" style={{ marginTop: "8px" }}>
              <button
                type="button"
                className={
                  state.activeStageId === "neutral-card-stage"
                    ? "mvu-sim-btn mvu-sim-btn-active"
                    : "mvu-sim-btn"
                }
                onClick={() => actions.onSelectStageRenderer("neutral-card-stage")}
              >
                默认卡片舞台
              </button>
              <button
                type="button"
                className={
                  state.activeStageId === "cue-timeline-stage"
                    ? "mvu-sim-btn mvu-sim-btn-active"
                    : "mvu-sim-btn"
                }
                onClick={() => actions.onSelectStageRenderer("cue-timeline-stage")}
              >
                V1 信号时间轴舞台 ({state.cueTimeline.length})
              </button>
              {actions.onLoadHd2dStage ? (
                <button
                  type="button"
                  className={
                    state.activeStageId === "hd2d-pixel-theater" ||
                    state.visualLazyState?.stageStatus === "ready"
                      ? "mvu-sim-btn mvu-sim-btn-active"
                      : "mvu-sim-btn"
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
                      ? "mvu-sim-btn mvu-sim-btn-active"
                      : "mvu-sim-btn"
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
              <div className="mvu-sim-meta" style={{ marginTop: "6px" }}>
                {state.visualLazyState.notice}
              </div>
            ) : null}

            {state.activeStageId === "cue-timeline-stage" && state.cueTimeline.length > 0 ? (
              <pre className="mvu-sim-codebox">
                {state.cueTimeline
                  .slice(-4)
                  .map(
                    entry =>
                      `#${entry.seq} [${entry.worldId}] cues=${entry.cues
                        .map(c => c.type)
                        .join(",") || "none"}`
                  )
                  .join("\n")}
              </pre>
            ) : null}

            {state.conformanceReports.length > 0 ? (
              <div style={{ marginTop: "10px" }}>
                {state.conformanceReports.map(report => (
                  <div key={report.pluginId} style={{ marginBottom: "8px" }}>
                    <div className="mvu-sim-floor-head">
                      <strong>
                        {report.pluginId} v{report.version}
                      </strong>
                      <span
                        className={
                          report.allPassed
                            ? "mvu-sim-badge mvu-sim-badge-ok"
                            : "mvu-sim-badge mvu-sim-badge-err"
                        }
                      >
                        {report.allPassed ? "全部契约通过" : "存在不合规项"}
                      </span>
                    </div>
                    {report.checks.map(chk => (
                      <div key={chk.id} className="mvu-sim-check-item">
                        <span>
                          {chk.passed ? "✅" : "❌"} {chk.label}
                        </span>
                        <span style={{ color: "#93a4c3" }}>{chk.detail}</span>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ) : null}
          </section>

          <section className="mvu-sim-panel">
            <h2 className="mvu-sim-panel-title">
              <span>4. 副 API 混沌开关 & WAL 杀后台恢复</span>
            </h2>
            <div className="mvu-sim-row" style={{ marginBottom: "8px" }}>
              {(
                [
                  ["normal", "正常响应"],
                  ["think_noise", "注入 <think> 杂音"],
                  ["break_json", "残缺 JSON 报错"],
                  ["slow_500ms", "延迟 500ms"]
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  className={
                    state.chaosMode === mode ? "mvu-sim-btn mvu-sim-btn-active" : "mvu-sim-btn"
                  }
                  onClick={() => actions.onChangeChaosMode(mode)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="mvu-sim-row">
              <button
                type="button"
                className="mvu-sim-btn"
                onClick={actions.onSimulateReloadWal}
              >
                模拟杀后台刷新（触发 WAL 补写恢复）
              </button>
              {state.walNotice ? <span className="mvu-sim-badge">{state.walNotice}</span> : null}
            </div>
          </section>

          <section className="mvu-sim-panel">
            <h2 className="mvu-sim-panel-title">
              <span>5. 角色卡 / 世界书纯数据导入（World Domain）</span>
              <button
                type="button"
                className="mvu-sim-btn"
                onClick={actions.onLoadBuiltinWorld}
              >
                一键载入内置奇幻测试卡
              </button>
            </h2>
            <pre className="mvu-sim-codebox">
              {`worldId: ${state.worldDomain.worldId}\ncharacterId: ${state.worldDomain.characterId}\nloreEntries: ${state.worldDomain.loreEntries.length} 条`}
            </pre>
            {state.importNotice ? (
              <p className="mvu-sim-subtitle" style={{ marginTop: "6px" }}>
                {state.importNotice}
              </p>
            ) : null}
            <div style={{ marginTop: "8px", display: "grid", gap: "6px" }}>
              <textarea
                className="mvu-sim-textarea"
                placeholder="可选：粘贴角色卡 JSON（V1 / V2 / V3）"
                value={cardJson}
                onChange={e => setCardJson(e.target.value)}
              />
              <textarea
                className="mvu-sim-textarea"
                placeholder="可选：粘贴世界书 JSON"
                value={wbJson}
                onChange={e => setWbJson(e.target.value)}
              />
              <button
                type="button"
                className="mvu-sim-btn"
                onClick={() => actions.onImportCustomJson(cardJson, wbJson)}
              >
                解析并隔离导入自定义 JSON
              </button>
            </div>
          </section>

          {state.llmConfig ? (
            <section className="mvu-sim-panel" data-testid="standalone-parity-panel">
              <h2 className="mvu-sim-panel-title">
                <span>6. 独立端平权直连 · 动态副本 · .mvusave.json 便携存档</span>
              </h2>
              <div style={{ display: "grid", gap: "8px" }}>
                <div className="mvu-sim-row">
                  <label className="mvu-sim-subtitle">
                    传输模式：
                    <select
                      className="mvu-sim-select"
                      value={state.llmConfig.mode}
                      onChange={e =>
                        actions.onUpdateLlmConfig?.({
                          mode: e.target.value === "openai_compatible" ? "openai_compatible" : "offline_mock"
                        })
                      }
                    >
                      <option value="offline_mock">离线模拟剧本 (Offline Mock)</option>
                      <option value="openai_compatible">OpenAI 兼容直连 / 本地代理</option>
                    </select>
                  </label>
                  <span className="mvu-sim-badge">
                    {state.llmConfig.hasPrimaryKey ? "内存 Key 已装载（刷新即清）" : "无 Key（本地代理）"}
                  </span>
                </div>

                {state.llmConfig.mode === "openai_compatible" ? (
                  <div style={{ display: "grid", gap: "6px" }}>
                    <input
                      className="mvu-sim-input"
                      placeholder="OpenAI Base URL (如 http://localhost:11434/v1)"
                      value={state.llmConfig.primaryBaseUrl}
                      onChange={e =>
                        actions.onUpdateLlmConfig?.({ primaryBaseUrl: e.target.value })
                      }
                    />
                    <input
                      className="mvu-sim-input"
                      placeholder="模型名 (如 gpt-4o-mini / qwen2.5)"
                      value={state.llmConfig.primaryModel}
                      onChange={e =>
                        actions.onUpdateLlmConfig?.({ primaryModel: e.target.value })
                      }
                    />
                    <div className="mvu-sim-row">
                      <input
                        type="password"
                        className="mvu-sim-input"
                        placeholder="会话 API Key（严格仅存内存，刷新即清，不落盘）"
                        value={sessionApiKeyInput}
                        onChange={e => {
                          setSessionApiKeyInput(e.target.value);
                          actions.onUpdateLlmConfig?.({ primarySessionApiKey: e.target.value });
                        }}
                      />
                      <button
                        type="button"
                        className="mvu-sim-btn"
                        onClick={() => {
                          setSessionApiKeyInput("");
                          actions.onClearLlmKeys?.();
                        }}
                      >
                        清除内存 Key
                      </button>
                    </div>
                  </div>
                ) : null}

                <div className="mvu-sim-row">
                  <input
                    className="mvu-sim-input"
                    placeholder="动态副本名称（如：黑雾怪谈）"
                    value={realmNameInput}
                    onChange={e => setRealmNameInput(e.target.value)}
                  />
                  <button
                    type="button"
                    className="mvu-sim-btn"
                    onClick={() => {
                      const trimmed = realmNameInput.trim() || "AI 原创动态副本";
                      actions.onCreateDynamicRealm?.(trimmed);
                      setRealmNameInput("");
                    }}
                  >
                    + 新建 AI 动态副本
                  </button>
                  {state.activeRealmId ? (
                    <button
                      type="button"
                      className="mvu-sim-btn"
                      onClick={() => actions.onSwitchRealm?.(null)}
                    >
                      返回主世界大本营
                    </button>
                  ) : null}
                </div>

                {state.v2Modules && state.v2Modules.length > 0 ? (
                  <div className="mvu-sim-row" style={{ flexWrap: "wrap" }}>
                    {state.v2Modules.map(mod => (
                      <label key={mod.pluginId} className="mvu-sim-badge">
                        <input
                          type="checkbox"
                          checked={mod.enabled}
                          disabled={!mod.toggleable}
                          onChange={e =>
                            actions.onToggleV2Module?.(mod.pluginId, e.target.checked)
                          }
                        />{" "}
                        {mod.displayName ?? mod.pluginId} ({mod.enabled ? "已启用" : "休眠"})
                      </label>
                    ))}
                  </div>
                ) : null}

                <div className="mvu-sim-row">
                  <button
                    type="button"
                    className="mvu-sim-btn mvu-sim-btn-primary"
                    onClick={() => actions.onExportPortableSave?.()}
                  >
                    导出 .mvusave.json
                  </button>
                  {state.portableSaveNotice ? (
                    <span className="mvu-sim-badge">{state.portableSaveNotice}</span>
                  ) : null}
                </div>

                {state.exportedSaveJson ? (
                  <textarea
                    className="mvu-sim-textarea"
                    readOnly
                    value={state.exportedSaveJson}
                  />
                ) : null}

                <textarea
                  className="mvu-sim-textarea"
                  placeholder="粘贴 .mvusave.json 存档内容后点击导入"
                  value={importSaveJson}
                  onChange={e => setImportSaveJson(e.target.value)}
                />
                <button
                  type="button"
                  className="mvu-sim-btn"
                  onClick={() => actions.onImportPortableSave?.(importSaveJson)}
                >
                  导入 .mvusave.json 便携存档
                </button>
              </div>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
