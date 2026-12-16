import { useState } from "react";
import type { ReactNode } from "react";
import { SafeMarkdown } from "./safeMarkdown.js";
import type { SafeMarkdownCache } from "./safeMarkdown.js";
import {
  parseCharacterTag,
  parseDirectorNotesTag,
  parseFightTag,
  parseTimeTag,
  segmentStructuredMessage,
} from "./structuredTags.js";
import type {
  ParsedCharacterData,
  ParsedDirectorNotesData,
  ParsedFightData,
  ParsedTimeData,
  RollOutcome,
  TimeAtmosphere,
} from "./structuredTags.js";

function clampPct(cur: number, max: number): number {
  if (!Number.isFinite(cur) || !Number.isFinite(max) || max <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((cur / max) * 100)));
}

function outcomePillClass(outcome: RollOutcome): string {
  switch (outcome) {
    case "crit":
      return "mvu-tag-pill mvu-tag-pill-gold";
    case "miss":
    case "fumble":
      return "mvu-tag-pill mvu-tag-pill-crimson";
    case "hit":
      return "mvu-tag-pill mvu-tag-pill-accent";
  }
}

function atmosphereIcon(atmo: TimeAtmosphere): string {
  switch (atmo) {
    case "night":
      return "🌙";
    case "dusk":
      return "🌇";
    case "day":
      return "☀";
  }
}

export interface FightTagCardProps {
  readonly data: ParsedFightData;
  readonly defaultFolded?: boolean;
}

export function FightTagCard(props: FightTagCardProps) {
  const [expanded, setExpanded] = useState<boolean>(!props.defaultFolded);
  const d = props.data;

  const shortTitle =
    d.mode === "settlement"
      ? `结算 · ${d.topic || "重要变动"}`
      : d.mode === "check"
        ? `检定 · ${d.topic || "技能判定"}`
        : `战斗 · ${d.round || "交锋"}`;

  if (!expanded) {
    return (
      <button
        type="button"
        className="mvu-tag-folded"
        data-mvu-card="fight"
        data-mvu-fight-mode={d.mode}
        onClick={() => setExpanded(true)}
      >
        <span>
          ▸ {d.mode === "settlement" ? "✦" : "⚔"} {shortTitle}（点击展开）
        </span>
        <span className="mvu-tag-pill mvu-tag-pill-gold">展开</span>
      </button>
    );
  }

  const headBadgeText =
    d.mode === "settlement"
      ? "SETTLEMENT"
      : d.init
        ? d.init
        : d.mode === "check"
          ? "CHECK"
          : "COMBAT";

  const headBadgeCls =
    d.mode === "settlement" || Boolean(d.init)
      ? "mvu-tag-pill mvu-tag-pill-gold"
      : d.mode === "check"
        ? "mvu-tag-pill mvu-tag-pill-accent"
        : "mvu-tag-pill mvu-tag-pill-crimson";

  const hasStructuredRows =
    d.mode === "settlement"
      ? d.changes.length > 0 || d.rules.length > 0 || Boolean(d.effect) || Boolean(d.settlement)
      : d.mode === "check"
        ? d.checks.length > 0 ||
          d.rules.length > 0 ||
          Boolean(d.formula) ||
          Boolean(d.result) ||
          Boolean(d.effect)
        : d.actions.length > 0 ||
          d.statuses.length > 0 ||
          Boolean(d.effect) ||
          Boolean(d.settlement) ||
          Boolean(d.baseline);

  const checkList =
    d.checks.length > 0
      ? d.checks
      : d.formula || d.result || d.effect
        ? [
            {
              topic: d.topic,
              formula: d.formula,
              result: d.result,
              effect: d.effect,
              outcome: "hit" as const,
            },
          ]
        : [];

  return (
    <div
      className={`mvu-tag-frame${d.mode === "combat" ? " mvu-tag-frame-war" : ""}`}
      data-mvu-card="fight"
      data-mvu-fight-mode={d.mode}
    >
      <div className="mvu-tag-shell">
        <div className="mvu-tag-head">
          <span className="mvu-tag-title">
            <span className="mvu-tag-gem" />
            <span>{shortTitle}</span>
          </span>
          <span className={headBadgeCls}>{headBadgeText}</span>
        </div>

        <div className="mvu-tag-body">
          {d.mode === "settlement" ? (
            <>
              {d.changes.map((ch, idx) => (
                <div key={`ch-${idx}`} className="mvu-tag-row mvu-tag-row-gold">
                  <div className="mvu-tag-row-top">
                    <span>▸ 变动</span>
                  </div>
                  <div className="mvu-tag-sub">{ch}</div>
                </div>
              ))}
              {d.rules.map((rl, idx) => (
                <div key={`rl-${idx}`} className="mvu-tag-row">
                  <div className="mvu-tag-row-top">
                    <span>▸ 规则</span>
                  </div>
                  <div className="mvu-tag-sub">{rl}</div>
                </div>
              ))}
              {d.effect ? (
                <div className="mvu-tag-row mvu-tag-row-gold">
                  <div className="mvu-tag-sub">{d.effect}</div>
                </div>
              ) : null}
              {d.settlement ? (
                <div className="mvu-tag-row mvu-tag-row-gold">
                  <div className="mvu-tag-row-top">
                    <span>▸ 结算</span>
                  </div>
                  <div className="mvu-tag-sub">{d.settlement}</div>
                </div>
              ) : null}
            </>
          ) : d.mode === "check" ? (
            <>
              {checkList.map((ck, idx) => (
                <div key={`ck-${idx}`} className="mvu-tag-check-group">
                  {ck.formula || ck.result ? (
                    <div className="mvu-tag-row">
                      <div className="mvu-tag-row-top">
                        <span>
                          {ck.topic ||
                            (checkList.length > 1 ? `检定 #${idx + 1}` : d.topic || "检定算式")}
                        </span>
                        <span className={outcomePillClass(ck.outcome)}>{ck.result || "结算"}</span>
                      </div>
                      {ck.formula ? <div className="mvu-tag-sub">{ck.formula}</div> : null}
                    </div>
                  ) : null}
                  {ck.effect ? (
                    <div className="mvu-tag-row mvu-tag-row-gold">
                      <div className="mvu-tag-sub">{ck.effect}</div>
                    </div>
                  ) : null}
                </div>
              ))}
              {d.rules.map((rl, idx) => (
                <div key={`crl-${idx}`} className="mvu-tag-row">
                  <div className="mvu-tag-row-top">
                    <span>▸ 规则</span>
                  </div>
                  <div className="mvu-tag-sub">{rl}</div>
                </div>
              ))}
            </>
          ) : (
            <>
              {d.actions.map((a, idx) => (
                <div
                  key={`act-${idx}`}
                  className={`mvu-tag-row${a.side === "foe" ? " mvu-tag-row-foe" : ""}`}
                >
                  <div className="mvu-tag-row-top">
                    <span>
                      {a.side === "foe" ? "▪ 敌: " : a.isCompanion ? "▸ 友: " : "▸ 我: "}
                      {a.move || "行动"}
                    </span>
                    {a.result || a.dmg ? (
                      <span
                        className={
                          a.side === "foe"
                            ? "mvu-tag-pill mvu-tag-pill-crimson"
                            : outcomePillClass(a.outcome)
                        }
                      >
                        {`${a.result}${a.dmg ? ` ${a.dmg}` : ""}`.trim()}
                      </span>
                    ) : null}
                  </div>
                  {a.roll ? <div className="mvu-tag-sub">{a.roll}</div> : null}
                </div>
              ))}

              {d.statuses.map((st, idx) => {
                const hpPct = st.hp !== null && st.maxHp !== null ? clampPct(st.hp, st.maxHp) : 100;
                const fillCls =
                  st.side === "foe"
                    ? "mvu-tag-fill mvu-tag-fill-foe"
                    : hpPct <= 30
                      ? "mvu-tag-fill mvu-tag-fill-foe"
                      : hpPct <= 60
                        ? "mvu-tag-fill mvu-tag-fill-mid"
                        : "mvu-tag-fill";
                const pillText =
                  `${st.hp !== null && st.maxHp !== null ? `HP ${st.hp}/${st.maxHp}` : ""}${
                    st.tag ? ` [${st.tag}]` : ""
                  }`.trim() || "状态";
                return (
                  <div
                    key={`st-${idx}`}
                    className={`mvu-tag-row${st.side === "foe" ? " mvu-tag-row-foe" : ""}`}
                  >
                    <div className="mvu-tag-row-top">
                      <span>{st.name}</span>
                      <span
                        className={`mvu-tag-pill ${
                          st.side === "foe" ? "mvu-tag-pill-crimson" : "mvu-tag-pill-accent"
                        }`}
                      >
                        {pillText}
                      </span>
                    </div>
                    {st.hp !== null && st.maxHp !== null ? (
                      <div className="mvu-tag-track">
                        <div className={fillCls} style={{ width: `${hpPct}%` }} />
                      </div>
                    ) : null}
                  </div>
                );
              })}

              {d.effect ? (
                <div className="mvu-tag-row mvu-tag-row-gold">
                  <div className="mvu-tag-sub">{d.effect}</div>
                </div>
              ) : null}
              {d.settlement ? (
                <div className="mvu-tag-row mvu-tag-row-gold">
                  <div className="mvu-tag-row-top">
                    <span>▸ 结算</span>
                  </div>
                  <div className="mvu-tag-sub">{d.settlement}</div>
                </div>
              ) : null}
              {d.baseline ? (
                <div className="mvu-tag-row mvu-tag-row-muted">
                  <div className="mvu-tag-row-top">
                    <span>▸ 基线</span>
                  </div>
                  <div className="mvu-tag-sub">{d.baseline}</div>
                </div>
              ) : null}
            </>
          )}

          {!hasStructuredRows && d.rawLines.length > 0
            ? d.rawLines.map((line, idx) => (
                <div key={`raw-${idx}`} className="mvu-tag-row">
                  <div className="mvu-tag-sub">{line}</div>
                </div>
              ))
            : null}
        </div>
      </div>
    </div>
  );
}

export interface CharacterTagCardProps {
  readonly data: ParsedCharacterData;
  readonly raw: string;
  readonly onSaveCharacter?: (raw: string, parsed: ParsedCharacterData) => void;
}

export function CharacterTagCard(props: CharacterTagCardProps) {
  const d = props.data;
  return (
    <div
      className={`mvu-tag-frame${d.isEnemy ? " mvu-tag-frame-war" : ""}`}
      data-mvu-card="character"
      data-mvu-char-camp={d.camp}
    >
      <div className="mvu-tag-shell">
        <div className="mvu-tag-head">
          <span className="mvu-tag-title">
            <span className="mvu-tag-gem" />
            <span>◈ {d.target}</span>
          </span>
          <div className="mvu-tag-pills">
            <span
              className={`mvu-tag-pill ${
                d.isEnemy ? "mvu-tag-pill-crimson" : "mvu-tag-pill-accent"
              }`}
            >
              {d.camp}
            </span>
            {props.onSaveCharacter ? (
              <button
                type="button"
                className="mvu-btn mvu-touch-btn mvu-btn-compact"
                data-mvu-char-save="true"
                onClick={() => props.onSaveCharacter?.(props.raw, d)}
              >
                入档
              </button>
            ) : null}
          </div>
        </div>

        <div className="mvu-tag-body">
          {d.role || d.panel ? (
            <div className="mvu-tag-pills">
              {d.role ? <span className="mvu-tag-pill mvu-tag-pill-gold">{d.role}</span> : null}
              {d.panel ? <span className="mvu-tag-pill mvu-tag-pill-cyan">{d.panel}</span> : null}
            </div>
          ) : null}

          {d.keywords.length > 0 ? (
            <div className="mvu-tag-pills">
              {d.keywords.map((kw, idx) => (
                <span key={`kw-${idx}`} className="mvu-tag-pill">
                  #{kw}
                </span>
              ))}
            </div>
          ) : null}

          {d.details.map((item, idx) => (
            <div key={`det-${idx}`} className="mvu-tag-row">
              <div className="mvu-tag-row-top">
                <span>▸ {item.key}</span>
              </div>
              <div className="mvu-tag-sub">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export interface TimeTagCardProps {
  readonly data: ParsedTimeData;
}

export function TimeTagCard(props: TimeTagCardProps) {
  const d = props.data;
  return (
    <div
      className={`mvu-time-slate mvu-time-atmo-${d.atmosphere}`}
      data-mvu-card="time"
      data-mvu-atmo={d.atmosphere}
    >
      <span className="mvu-time-icon" aria-hidden="true">
        {atmosphereIcon(d.atmosphere)}
      </span>
      <span className="mvu-time-main">{d.time || d.raw}</span>
      {d.location ? (
        <>
          <span className="mvu-time-sep">|</span>
          <span className="mvu-time-loc">{d.location}</span>
        </>
      ) : null}
      {d.extras.map((ex, idx) => (
        <span key={`ex-${idx}`} className="mvu-tag-pill">
          {ex}
        </span>
      ))}
    </div>
  );
}

export interface DirectorNotesCardProps {
  readonly data: ParsedDirectorNotesData;
  readonly defaultExpanded?: boolean;
}

export function DirectorNotesCard(props: DirectorNotesCardProps) {
  const [expanded, setExpanded] = useState<boolean>(Boolean(props.defaultExpanded));
  const d = props.data;

  return (
    <div className="mvu-director-card" data-mvu-card="director_notes">
      <button
        type="button"
        className="mvu-director-toggle"
        data-mvu-director-toggle="true"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
      >
        <span className="mvu-director-title">
          <span>🎬 导演手记</span>
          {!expanded && d.summary ? (
            <span className="mvu-director-preview">{d.summary}</span>
          ) : null}
        </span>
        <span className="mvu-tag-pill">{expanded ? "收起 ▴" : "展开 ▾"}</span>
      </button>

      {expanded ? (
        <div className="mvu-director-body" data-mvu-director-body="true">
          {d.lines.length === 0 ? (
            <div className="mvu-tag-sub">（空手记）</div>
          ) : (
            d.lines.map((line, idx) => (
              <p key={`dn-${idx}`} className="mvu-director-line">
                {line}
              </p>
            ))
          )}
        </div>
      ) : null}
    </div>
  );
}

export interface StructuredTagRenderContext {
  readonly tagName: string;
  readonly unclosed: boolean;
}

export interface StructuredTagRenderer {
  readonly id: string;
  readonly tagName: string;
  readonly title?: string;
  readonly render: (raw: string, context: StructuredTagRenderContext) => ReactNode;
}

export interface StructuredTagRegistry {
  register(renderer: StructuredTagRenderer): void;
  unregister(tagName: string): boolean;
  get(tagName: string): StructuredTagRenderer | null;
  list(): readonly StructuredTagRenderer[];
}

export function createStructuredTagRegistry(
  initial?: readonly StructuredTagRenderer[],
): StructuredTagRegistry {
  const byTag = new Map<string, StructuredTagRenderer>();
  const register = (renderer: StructuredTagRenderer): void => {
    const normalized = renderer.tagName.trim().toLowerCase();
    if (!normalized) return;
    byTag.set(normalized, { ...renderer, tagName: normalized });
  };
  if (initial) {
    for (const r of initial) {
      register(r);
    }
  }
  return {
    register,
    unregister(tagName: string): boolean {
      return byTag.delete(tagName.trim().toLowerCase());
    },
    get(tagName: string): StructuredTagRenderer | null {
      return byTag.get(tagName.trim().toLowerCase()) ?? null;
    },
    list(): readonly StructuredTagRenderer[] {
      return [...byTag.values()];
    },
  };
}

export interface CustomTagCardFallbackProps {
  readonly tagName: string;
  readonly raw: string;
  readonly title?: string;
  readonly errorReason?: string;
}

export function CustomTagCardFallback(props: CustomTagCardFallbackProps) {
  return (
    <div className="mvu-tag-frame" data-mvu-card="custom" data-mvu-custom-tag={props.tagName}>
      <div className="mvu-tag-shell">
        <div className="mvu-tag-head">
          <span className="mvu-tag-title">
            <span className="mvu-tag-gem" />
            <span>{props.title ?? props.tagName}</span>
          </span>
          <span className="mvu-tag-pill">
            {props.errorReason ? "FALLBACK" : props.tagName.toUpperCase()}
          </span>
        </div>
        <div className="mvu-tag-body">
          <div className="mvu-tag-row">
            <div className="mvu-tag-sub">{props.raw}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export interface CreateMasicDefaultTagRenderersOptions {
  readonly onSaveCharacter?: (raw: string, parsed: ParsedCharacterData) => void;
}

/**
 * Returns the default Masic structured tag renderers (`fight`, `character`,
 * `time`, `director_notes`) as pluggable `StructuredTagRenderer[]` entries so
 * hosts/presets can compose, override, or omit them cleanly.
 */
export function createMasicDefaultTagRenderers(
  options: CreateMasicDefaultTagRenderersOptions = {},
): readonly StructuredTagRenderer[] {
  return [
    {
      id: "masic:fight",
      tagName: "fight",
      title: "战斗 / 检定 / 结算",
      render: (raw) => <FightTagCard data={parseFightTag(raw)} />,
    },
    {
      id: "masic:character",
      tagName: "character",
      title: "角色档案",
      render: (raw) => (
        <CharacterTagCard
          data={parseCharacterTag(raw)}
          raw={raw}
          {...(options.onSaveCharacter ? { onSaveCharacter: options.onSaveCharacter } : {})}
        />
      ),
    },
    {
      id: "masic:time",
      tagName: "time",
      title: "时间 / 地点",
      render: (raw) => <TimeTagCard data={parseTimeTag(raw)} />,
    },
    {
      id: "masic:director_notes",
      tagName: "director_notes",
      title: "导演笔记",
      render: (raw) => <DirectorNotesCard data={parseDirectorNotesTag(raw)} />,
    },
  ];
}

export interface RichMessageContentProps {
  readonly text: string;
  readonly cache?: SafeMarkdownCache;
  readonly enableStructuredCards?: boolean;
  /** When true, disables hardcoded built-in tag parsing so only `customTagRenderers` are active. */
  readonly disableBuiltinTags?: boolean;
  readonly onSaveCharacter?: (raw: string, parsed: ParsedCharacterData) => void;
  readonly customTagRenderers?: readonly StructuredTagRenderer[];
}

/**
 * Renders message text with safe Markdown + read-only structured tag cards
 * (`<fight>`, `<character>`, `<time>`, `<director_notes>`, plus plugin-registered custom tags).
 * Zero innerHTML.
 */
export function RichMessageContent(props: RichMessageContentProps) {
  if (props.enableStructuredCards === false) {
    return <SafeMarkdown text={props.text} {...(props.cache ? { cache: props.cache } : {})} />;
  }

  const customRenderers = props.customTagRenderers ?? [];
  const customMap = new Map<string, StructuredTagRenderer>();
  const extraTagNames: string[] = [];
  for (const r of customRenderers) {
    const normalized = r.tagName.trim().toLowerCase();
    if (!normalized) continue;
    customMap.set(normalized, r);
    extraTagNames.push(normalized);
  }

  const segments = segmentStructuredMessage(
    props.text,
    extraTagNames.length > 0 ? extraTagNames : undefined,
    { includeBuiltins: props.disableBuiltinTags !== true },
  );
  if (segments.length === 0) {
    return <SafeMarkdown text={props.text} {...(props.cache ? { cache: props.cache } : {})} />;
  }

  const renderCustomNode = (
    renderer: StructuredTagRenderer,
    tagName: string,
    raw: string,
    unclosed: boolean,
    key: string,
  ): ReactNode => {
    try {
      const rendered = renderer.render(raw, { tagName, unclosed });
      return (
        <div
          key={key}
          data-mvu-card="custom"
          data-mvu-custom-tag={tagName}
          data-mvu-custom-renderer={renderer.id}
        >
          {rendered}
        </div>
      );
    } catch (err) {
      return (
        <CustomTagCardFallback
          key={key}
          tagName={tagName}
          raw={raw}
          {...(renderer.title ? { title: renderer.title } : {})}
          errorReason={err instanceof Error ? err.message : String(err)}
        />
      );
    }
  };

  return (
    <div className="mvu-rich-msg">
      {segments.map((seg, idx) => {
        switch (seg.kind) {
          case "markdown":
            return (
              <SafeMarkdown
                key={`md-${idx}`}
                text={seg.text}
                {...(props.cache ? { cache: props.cache } : {})}
              />
            );
          case "fight": {
            const override = customMap.get("fight");
            if (override) {
              return renderCustomNode(override, "fight", seg.raw, seg.unclosed, `fight-${idx}`);
            }
            return <FightTagCard key={`fight-${idx}`} data={seg.parsed} />;
          }
          case "character": {
            const override = customMap.get("character");
            if (override) {
              return renderCustomNode(override, "character", seg.raw, seg.unclosed, `char-${idx}`);
            }
            return (
              <CharacterTagCard
                key={`char-${idx}`}
                data={seg.parsed}
                raw={seg.raw}
                {...(props.onSaveCharacter ? { onSaveCharacter: props.onSaveCharacter } : {})}
              />
            );
          }
          case "time": {
            const override = customMap.get("time");
            if (override) {
              return renderCustomNode(override, "time", seg.raw, seg.unclosed, `time-${idx}`);
            }
            return <TimeTagCard key={`time-${idx}`} data={seg.parsed} />;
          }
          case "director_notes": {
            const override = customMap.get("director_notes");
            if (override) {
              return renderCustomNode(
                override,
                "director_notes",
                seg.raw,
                seg.unclosed,
                `dn-${idx}`,
              );
            }
            return <DirectorNotesCard key={`dn-${idx}`} data={seg.parsed} />;
          }
          case "custom": {
            const renderer = customMap.get(seg.tagName);
            if (!renderer) {
              return (
                <CustomTagCardFallback key={`custom-${idx}`} tagName={seg.tagName} raw={seg.raw} />
              );
            }
            return renderCustomNode(renderer, seg.tagName, seg.raw, seg.unclosed, `custom-${idx}`);
          }
        }
      })}
    </div>
  );
}
