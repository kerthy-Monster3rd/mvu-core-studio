import type { StageCue } from "@mvu/protocol";

export interface NeutralCardStageProps {
  readonly summary: string;
  readonly cues?: readonly StageCue[];
  readonly budgetWarning?: boolean;
  readonly walNotice?: string | null;
}

export function NeutralCardStage(props: NeutralCardStageProps) {
  const cues = props.cues ?? [];
  const summaryParts = props.summary
    .split("|")
    .map((part) => part.trim())
    .filter((part) => part.length > 0);

  return (
    <section className="mvu-stage" data-mvu-stage="true" aria-label="Neutral Card Stage">
      <div className="mvu-stage-row">
        <span className="mvu-stage-label">NeutralCardStage</span>
        {props.budgetWarning ? (
          <span className="mvu-pill mvu-pill-warning" data-mvu-budget-warn="true">
            快照体积预警 (&gt;8KB)
          </span>
        ) : null}
        {props.walNotice ? (
          <span className="mvu-pill mvu-pill-info" data-mvu-wal-notice="true">
            {props.walNotice}
          </span>
        ) : null}
      </div>

      <div className="mvu-stage-chips">
        {summaryParts.length > 0 ? (
          summaryParts.map((part, idx) => (
            <span key={`chip-${idx}`} className="mvu-chip">
              {part}
            </span>
          ))
        ) : (
          <span className="mvu-chip">{props.summary || "等待状态同步…"}</span>
        )}
      </div>

      {cues.length > 0 ? (
        <div className="mvu-cue-row" data-mvu-cues="true">
          {cues.slice(0, 4).map((cue, idx) => (
            <span key={`cue-${idx}`} className={`mvu-pill mvu-pill-${cue.tone}`}>
              {cue.tags && cue.tags.length > 0 ? cue.tags.join("/") : cue.type}
            </span>
          ))}
        </div>
      ) : null}
    </section>
  );
}
