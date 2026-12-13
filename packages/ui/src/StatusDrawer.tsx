import type { PluginCircuitState } from "@mvu/protocol";
import type { SubApiDiagnosticEntry } from "@mvu/subapi";

export interface StatusDrawerProps {
  readonly open: boolean;
  readonly onClose: () => void;
  readonly pluginSummaries?: Readonly<Record<string, string>>;
  readonly circuitStates?: readonly PluginCircuitState[];
  readonly onResetCircuit?: (pluginId: string) => void;
  readonly diagnostics?: readonly SubApiDiagnosticEntry[];
  readonly onClearDiagnostics?: () => void;
  readonly walNotice?: string | null;
  readonly externalKeyboardEnterSend: boolean;
  readonly onToggleExternalKeyboardEnterSend: (enabled: boolean) => void;
}

export function StatusDrawer(props: StatusDrawerProps) {
  if (!props.open) return null;

  const summaries = Object.entries(props.pluginSummaries ?? {});
  const circuits = props.circuitStates ?? [];
  const diagnostics = props.diagnostics ?? [];

  return (
    <div className="mvu-drawer-backdrop" data-mvu-drawer="true" onClick={props.onClose}>
      <aside
        className="mvu-drawer"
        aria-label="状态与诊断抽屉"
        onClick={e => e.stopPropagation()}
      >
        <div className="mvu-drawer-header">
          <h2 className="mvu-drawer-title">状态与诊断</h2>
          <button
            type="button"
            className="mvu-btn"
            data-mvu-drawer-close="true"
            onClick={props.onClose}
          >
            关闭
          </button>
        </div>

        <div className="mvu-drawer-body">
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
                  {c.lastError ? <div className="mvu-drawer-item-text">{c.lastError}</div> : null}
                  {c.status === "circuit_open" && props.onResetCircuit ? (
                    <button
                      type="button"
                      className="mvu-btn mvu-btn-sm"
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
                  className="mvu-btn mvu-btn-sm"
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
        </div>
      </aside>
    </div>
  );
}
