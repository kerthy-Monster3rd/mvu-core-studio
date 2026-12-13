/// <reference path="./css-inline.d.ts" />
import { useState } from "react";
import type {
  FloorRecord,
  PluginCircuitState,
  StageCue,
  WorldDomainSnapshot
} from "@mvu/protocol";
import type { SubApiDiagnosticEntry } from "@mvu/subapi";
import mockTavernCss from "./mockTavern.css?inline";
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
            </div>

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
        </div>
      </div>
    </div>
  );
}
