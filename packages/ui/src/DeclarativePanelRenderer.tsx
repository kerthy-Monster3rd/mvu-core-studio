import { useState } from "react";
import type {
  CustomViewDispatchResult,
  DeclarativeActionBinding,
  DeclarativeActionTone,
  DeclarativePanelSpec,
  DeclarativePanelWidget,
} from "@mvu/protocol";

export type DeclarativeActionDispatcher =
  | ((
      pluginId: string,
      actionType: string,
      params?: Readonly<Record<string, unknown>>,
    ) => CustomViewDispatchResult | undefined)
  | ((pluginId: string, actionType: string, params?: Readonly<Record<string, unknown>>) => void);

export interface DeclarativePanelRendererProps {
  readonly spec: DeclarativePanelSpec;
  readonly onDispatchAction?: DeclarativeActionDispatcher;
}

export interface DeclarativePanelListProps {
  readonly panels: readonly DeclarativePanelSpec[];
  readonly onDispatchAction?: DeclarativeActionDispatcher;
  readonly emptyText?: string;
}

function clampPercent(value: number, max: number): number {
  if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((value / max) * 100)));
}

function resolveToneClass(tone: DeclarativeActionTone | undefined): string {
  switch (tone) {
    case "primary":
      return "mvu-btn-primary";
    case "warning":
      return "mvu-btn-warn";
    case "danger":
      return "mvu-btn-danger";
    default:
      return "";
  }
}

function resolveBarFillClass(tone: DeclarativeActionTone | undefined, pct: number): string {
  if (tone === "danger") return "mvu-dpanel-fill mvu-dpanel-fill-danger";
  if (tone === "warning") return "mvu-dpanel-fill mvu-dpanel-fill-warn";
  if (tone === "primary") return "mvu-dpanel-fill mvu-dpanel-fill-primary";
  if (pct <= 25) return "mvu-dpanel-fill mvu-dpanel-fill-danger";
  if (pct <= 55) return "mvu-dpanel-fill mvu-dpanel-fill-warn";
  return "mvu-dpanel-fill";
}

interface ActionButtonProps {
  readonly pluginId: string;
  readonly action: DeclarativeActionBinding;
  readonly actionKey: string;
  readonly pendingConfirmKey: string | null;
  readonly onRequestConfirm: (key: string | null) => void;
  readonly onExecute: (action: DeclarativeActionBinding) => void;
  readonly compact?: boolean;
}

function DeclarativeActionButton(props: ActionButtonProps) {
  const isConfirming = props.pendingConfirmKey === props.actionKey;
  const toneCls = resolveToneClass(props.action.tone);
  const sizeCls = props.compact ? "mvu-btn mvu-touch-btn mvu-btn-compact" : "mvu-btn mvu-touch-btn";

  const handleClick = () => {
    if (props.action.disabled) return;
    if (props.action.confirmText && !isConfirming) {
      props.onRequestConfirm(props.actionKey);
      return;
    }
    props.onRequestConfirm(null);
    props.onExecute(props.action);
  };

  return (
    <span className="mvu-dpanel-action-wrap">
      <button
        type="button"
        className={`${sizeCls}${toneCls ? ` ${toneCls}` : ""}`}
        disabled={Boolean(props.action.disabled)}
        data-mvu-panel-action={`${props.pluginId}:${props.action.actionType}`}
        onClick={handleClick}
      >
        {isConfirming ? `确认：${props.action.confirmText}` : props.action.label}
      </button>
      {isConfirming ? (
        <button
          type="button"
          className="mvu-btn mvu-touch-btn mvu-btn-compact"
          data-mvu-panel-action-cancel="true"
          onClick={() => props.onRequestConfirm(null)}
        >
          取消
        </button>
      ) : null}
    </span>
  );
}

/**
 * Generic zero-hardcoding renderer for L0 DeclarativePanelSpec.
 * All buttons enforce touch-friendly >= 44px hit targets and zero `rem` units.
 */
export function DeclarativePanelRenderer(props: DeclarativePanelRendererProps) {
  const [pendingConfirmKey, setPendingConfirmKey] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ readonly ok: boolean; readonly text: string } | null>(
    null,
  );

  const executeAction = (action: DeclarativeActionBinding) => {
    if (!props.onDispatchAction) {
      setFeedback({ ok: false, text: "当前宿主未接入动作派发通道" });
      return;
    }
    try {
      const res = props.onDispatchAction(props.spec.pluginId, action.actionType, action.params);
      if (res && !res.ok) {
        setFeedback({ ok: false, text: res.reason || "操作被规则拒绝" });
      } else {
        setFeedback(null);
      }
    } catch (err) {
      setFeedback({
        ok: false,
        text: err instanceof Error ? err.message : "操作执行异常",
      });
    }
  };

  const renderWidget = (widget: DeclarativePanelWidget, sectionId: string, idx: number) => {
    const key = `${sectionId}-w-${idx}`;
    switch (widget.kind) {
      case "stat_bar": {
        const pct = clampPercent(widget.value, widget.max);
        const unit = widget.unit ? ` ${widget.unit}` : "";
        return (
          <div key={key} className="mvu-dpanel-stat" data-mvu-widget="stat_bar">
            <div className="mvu-dpanel-row">
              <span className="mvu-dpanel-label">{widget.label}</span>
              <span className="mvu-dpanel-value">
                {widget.value}/{widget.max}
                {unit}
              </span>
            </div>
            <div className="mvu-dpanel-track">
              <div className={resolveBarFillClass(widget.tone, pct)} style={{ width: `${pct}%` }} />
            </div>
          </div>
        );
      }
      case "key_value":
        return (
          <div key={key} className="mvu-dpanel-kv" data-mvu-widget="key_value">
            <span className="mvu-dpanel-label">{widget.label}</span>
            <span className="mvu-dpanel-value">{widget.value}</span>
          </div>
        );
      case "tag_list":
        return (
          <div key={key} className="mvu-dpanel-tags" data-mvu-widget="tag_list">
            {widget.label ? <div className="mvu-dpanel-label">{widget.label}</div> : null}
            <div className="mvu-dpanel-tag-row">
              {widget.tags.length === 0 ? (
                <span className="mvu-drawer-meta">（无）</span>
              ) : (
                widget.tags.map((tag, tIdx) => (
                  <span key={`${key}-t-${tIdx}`} className="mvu-chip">
                    {tag}
                  </span>
                ))
              )}
            </div>
          </div>
        );
      case "text":
        return (
          <p key={key} className="mvu-dpanel-text" data-mvu-widget="text">
            {widget.content}
          </p>
        );
      case "action_row":
        return (
          <div key={key} className="mvu-dpanel-actions" data-mvu-widget="action_row">
            {widget.actions.map((action, aIdx) => (
              <DeclarativeActionButton
                key={`${key}-a-${aIdx}`}
                pluginId={props.spec.pluginId}
                action={action}
                actionKey={`${key}-a-${aIdx}`}
                pendingConfirmKey={pendingConfirmKey}
                onRequestConfirm={setPendingConfirmKey}
                onExecute={executeAction}
              />
            ))}
          </div>
        );
      case "item_list":
        return (
          <div key={key} className="mvu-dpanel-list" data-mvu-widget="item_list">
            {widget.title ? <div className="mvu-dpanel-label">{widget.title}</div> : null}
            {widget.items.length === 0 ? (
              <div className="mvu-drawer-meta">（暂无条目）</div>
            ) : (
              widget.items.map((item) => (
                <div key={item.id} className="mvu-dpanel-list-item">
                  <div className="mvu-dpanel-list-info">
                    <span className="mvu-dpanel-item-name">{item.label}</span>
                    {item.detail ? (
                      <span className="mvu-dpanel-item-detail">{item.detail}</span>
                    ) : null}
                  </div>
                  {item.action ? (
                    <DeclarativeActionButton
                      pluginId={props.spec.pluginId}
                      action={item.action}
                      actionKey={`${key}-item-${item.id}`}
                      pendingConfirmKey={pendingConfirmKey}
                      onRequestConfirm={setPendingConfirmKey}
                      onExecute={executeAction}
                      compact
                    />
                  ) : null}
                </div>
              ))
            )}
          </div>
        );
      case "divider":
        return <hr key={key} className="mvu-dpanel-divider" data-mvu-widget="divider" />;
    }
  };

  return (
    <section
      className="mvu-dpanel"
      data-mvu-panel={props.spec.panelId}
      data-mvu-panel-plugin={props.spec.pluginId}
    >
      <header className="mvu-dpanel-head">
        <div className="mvu-dpanel-titles">
          <h4 className="mvu-dpanel-title">{props.spec.title}</h4>
          {props.spec.subtitle ? (
            <p className="mvu-dpanel-subtitle">{props.spec.subtitle}</p>
          ) : null}
        </div>
        {props.spec.badge ? (
          <span className="mvu-pill mvu-pill-info">{props.spec.badge}</span>
        ) : null}
      </header>

      {feedback ? (
        <div
          className={`mvu-dpanel-feedback ${feedback.ok ? "mvu-pill-positive" : "mvu-pill-critical"}`}
          data-mvu-panel-feedback="true"
        >
          {feedback.text}
        </div>
      ) : null}

      <div className="mvu-dpanel-body">
        {props.spec.sections.map((sec) => (
          <div key={sec.id} className="mvu-dpanel-section" data-mvu-panel-section={sec.id}>
            {sec.title ? <div className="mvu-dpanel-sec-title">{sec.title}</div> : null}
            {sec.widgets.map((w, idx) => renderWidget(w, sec.id, idx))}
          </div>
        ))}
      </div>
    </section>
  );
}

export function sortDeclarativePanels(
  panels: readonly DeclarativePanelSpec[],
): readonly DeclarativePanelSpec[] {
  return [...panels].sort(
    (a, b) => (a.order ?? 100) - (b.order ?? 100) || a.panelId.localeCompare(b.panelId),
  );
}

export function DeclarativePanelList(props: DeclarativePanelListProps) {
  const sorted = sortDeclarativePanels(props.panels);
  if (sorted.length === 0) {
    return <p className="mvu-drawer-empty">{props.emptyText ?? "当前无可用声明式操作面板"}</p>;
  }
  return (
    <div className="mvu-dpanel-stack">
      {sorted.map((spec) => (
        <DeclarativePanelRenderer
          key={`${spec.pluginId}:${spec.panelId}`}
          spec={spec}
          {...(props.onDispatchAction ? { onDispatchAction: props.onDispatchAction } : {})}
        />
      ))}
    </div>
  );
}
