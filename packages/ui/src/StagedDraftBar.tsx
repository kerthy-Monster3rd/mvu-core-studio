import { useState } from "react";
import type { StagedDraftState } from "@mvu/protocol";

export interface StagedDraftBarProps {
  readonly stagedDraft: StagedDraftState | null;
  readonly onDiscard?: () => void;
}

/**
 * Displays pending pre-turn StagedDraft operations above the composer,
 * with expandable fact preview and one-tap undo/discard.
 */
export function StagedDraftBar(props: StagedDraftBarProps) {
  const [expanded, setExpanded] = useState<boolean>(false);
  const draft = props.stagedDraft;

  if (!draft || draft.pendingFacts.length === 0) {
    return null;
  }

  const factCount = draft.pendingFacts.length;

  return (
    <section
      className="mvu-staged-bar"
      data-mvu-staged-draft="true"
      aria-label="待提交本地操作暂存条"
    >
      <div className="mvu-staged-row">
        <button
          type="button"
          className="mvu-staged-summary-btn"
          data-mvu-staged-toggle="true"
          onClick={() => setExpanded((prev) => !prev)}
        >
          <span className="mvu-pill mvu-pill-warning">暂存 {factCount}</span>
          <span className="mvu-staged-summary-text">
            {draft.pendingFacts[factCount - 1]?.summary ?? "待随下回合提交的确定性操作"}
          </span>
          <span className="mvu-drawer-meta">{expanded ? "收起 ▴" : "详情 ▾"}</span>
        </button>

        {props.onDiscard ? (
          <button
            type="button"
            className="mvu-btn mvu-touch-btn mvu-btn-danger mvu-btn-compact"
            data-mvu-staged-discard="true"
            onClick={props.onDiscard}
          >
            撤销暂存
          </button>
        ) : null}
      </div>

      {expanded ? (
        <ul className="mvu-staged-list" data-mvu-staged-list="true">
          {draft.pendingFacts.map((fact) => (
            <li key={fact.factId} className="mvu-staged-item">
              <span className="mvu-pill mvu-pill-neutral">{fact.pluginId}</span>
              <span className="mvu-staged-item-text">{fact.summary}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}
