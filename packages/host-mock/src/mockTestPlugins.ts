import type { MvuPlugin, StageCue, StageRenderer, StageRendererFrame } from "@mvu/protocol";
import { STAGE_RENDERER_SOCKET_VERSION } from "@mvu/protocol";

export interface QuestLogDemoState {
  readonly activeQuest: string;
  readonly progress: number;
  readonly completedCount: number;
  readonly recentEvents: readonly string[];
}

export interface QuestLogDemoDelta {
  readonly questTitle?: string;
  readonly progressDelta?: number;
  readonly eventNote?: string;
}

export const QUEST_LOG_DEMO_PLUGIN_ID = "quest-log-demo" as const;

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Lightweight 2nd demo plugin used exclusively in host-mock to verify
 * multi-plugin coexistence, Barrier ordering independence, and 3-strike
 * circuit-breaker isolation without polluting host-st production bundles.
 */
export function createQuestLogDemoPlugin(options?: {
  readonly shouldThrow?: () => boolean;
}): MvuPlugin<QuestLogDemoState, QuestLogDemoDelta> {
  const initial = (): QuestLogDemoState => ({
    activeQuest: "探索晨曦遗迹",
    progress: 0,
    completedCount: 0,
    recentEvents: []
  });

  return {
    id: QUEST_LOG_DEMO_PLUGIN_ID,
    version: "1.0.0",
    schemaVersion: 1,
    initialState: initial,
    migrate(oldState: unknown): QuestLogDemoState {
      if (!isPlainRecord(oldState)) return initial();
      const activeQuest =
        typeof oldState.activeQuest === "string" && oldState.activeQuest.trim().length > 0
          ? oldState.activeQuest.trim().slice(0, 60)
          : "探索晨曦遗迹";
      const progress =
        typeof oldState.progress === "number" && Number.isFinite(oldState.progress)
          ? Math.max(0, Math.min(100, Math.round(oldState.progress)))
          : 0;
      const completedCount =
        typeof oldState.completedCount === "number" && Number.isFinite(oldState.completedCount)
          ? Math.max(0, Math.round(oldState.completedCount))
          : 0;
      const recentEvents = Array.isArray(oldState.recentEvents)
        ? oldState.recentEvents
            .filter((x): x is string => typeof x === "string")
            .slice(-6)
        : [];
      return { activeQuest, progress, completedCount, recentEvents };
    },
    extractionSpec: {
      promptHint:
        "Return optional { questTitle?: string, progressDelta?: number (-50..50), eventNote?: string }.",
      collectionCaps: { recentEvents: 6 },
      validate(raw: unknown) {
        if (!isPlainRecord(raw)) {
          return { ok: false, reason: "Expected plain object for quest-log-demo delta" };
        }
        const delta: {
          questTitle?: string;
          progressDelta?: number;
          eventNote?: string;
        } = {};

        if (raw.questTitle !== undefined) {
          if (typeof raw.questTitle !== "string" || raw.questTitle.length > 60) {
            return { ok: false, reason: "questTitle must be string <= 60 chars" };
          }
          delta.questTitle = raw.questTitle.trim();
        }
        if (raw.progressDelta !== undefined) {
          if (
            typeof raw.progressDelta !== "number" ||
            !Number.isFinite(raw.progressDelta) ||
            raw.progressDelta < -50 ||
            raw.progressDelta > 50
          ) {
            return { ok: false, reason: "progressDelta must be finite number in [-50, 50]" };
          }
          delta.progressDelta = Math.round(raw.progressDelta);
        }
        if (raw.eventNote !== undefined) {
          if (typeof raw.eventNote !== "string" || raw.eventNote.length > 80) {
            return { ok: false, reason: "eventNote must be string <= 80 chars" };
          }
          delta.eventNote = raw.eventNote.trim();
        }

        return { ok: true, value: delta };
      }
    },
    reduce(prev: QuestLogDemoState, delta: QuestLogDemoDelta): QuestLogDemoState {
      if (options?.shouldThrow?.()) {
        throw new Error("Simulated quest-log-demo plugin fault (circuit breaker drill)");
      }
      const nextTitle =
        delta.questTitle && delta.questTitle.length > 0 ? delta.questTitle : prev.activeQuest;
      const rawProgress = prev.progress + (delta.progressDelta ?? 0);
      const completed = rawProgress >= 100;
      const nextProgress = completed ? rawProgress - 100 : Math.max(0, rawProgress);
      const nextCompleted = completed ? prev.completedCount + 1 : prev.completedCount;
      const nextEvents =
        delta.eventNote && delta.eventNote.length > 0
          ? [...prev.recentEvents, delta.eventNote].slice(-6)
          : prev.recentEvents;

      return {
        activeQuest: nextTitle,
        progress: nextProgress,
        completedCount: nextCompleted,
        recentEvents: nextEvents
      };
    },
    formatSummary(state: QuestLogDemoState): string {
      return `任务「${state.activeQuest}」${state.progress}% (已完成 ${state.completedCount})`;
    },
    postCommit(committedState): readonly StageCue[] {
      const own = committedState[QUEST_LOG_DEMO_PLUGIN_ID];
      if (!isPlainRecord(own)) return [];
      const progress = typeof own.progress === "number" ? own.progress : 0;
      const activeQuest = typeof own.activeQuest === "string" ? own.activeQuest : "未知任务";
      return [
        {
          type: "quest_progress",
          actors: ["party"],
          deltas: { quest: activeQuest, progress },
          tone: progress >= 80 ? "positive" : "neutral"
        }
      ];
    }
  };
}

export interface CueTimelineEntry {
  readonly seq: number;
  readonly worldId: string;
  readonly summary: string;
  readonly cues: readonly StageCue[];
}

export const CUE_TIMELINE_STAGE_RENDERER_ID = "cue-timeline-stage" as const;

/**
 * 2nd demo StageRenderer implementing the frozen V1 StageRenderer socket,
 * proving custom visual stages (pixel theater / HD2D atlas) can swap cleanly.
 */
export function createCueTimelineStageRenderer(
  onTimelineChange?: (entries: readonly CueTimelineEntry[]) => void
): StageRenderer & { readonly getEntries: () => readonly CueTimelineEntry[] } {
  let seq = 0;
  let entries: CueTimelineEntry[] = [];

  return {
    id: CUE_TIMELINE_STAGE_RENDERER_ID,
    name: "剧场信号时间轴灯板 (V1 插座演示)",
    socketVersion: STAGE_RENDERER_SOCKET_VERSION,
    capabilities: {
      supportsCues: true,
      supportsThemes: false,
      supportsAnimatedTransitions: false
    },
    onFrame(frame: StageRendererFrame): void {
      seq++;
      entries = [
        ...entries,
        {
          seq,
          worldId: frame.world.worldId,
          summary: frame.summary,
          cues: frame.cues
        }
      ].slice(-12);
      onTimelineChange?.(entries);
    },
    reset(): void {
      entries = [];
      onTimelineChange?.(entries);
    },
    dispose(): void {
      entries = [];
    },
    getEntries: () => [...entries]
  };
}

export const BUILTIN_SAMPLE_CARD_JSON = {
  spec: "chara_card_v2",
  data: {
    name: "莉拉 · 晨曦守望者",
    description: "身披蓝银斗篷的边境游侠，擅长追踪与草药调配。",
    personality: "冷静、克制、重诺。",
    scenario: "微光酒馆二楼，暴风雪即将封锁北境山口。",
    first_mes: "「火炉快熄了。在出发去遗迹之前，先把补给清点清楚。」",
    tags: ["fantasy", "ranger", "mvu-v1"]
  }
} as const;

export const BUILTIN_SAMPLE_WORLDBOOK_JSON = {
  name: "晨曦遗迹设定集",
  entries: [
    {
      uid: "wb-ruin-1",
      keys: ["晨曦遗迹", "遗迹"],
      comment: "遗迹核心规则",
      content: "遗迹内魔力浓度高，重伤时体力恢复减半，但符文宝箱产出翻倍。",
      enabled: true,
      constant: true,
      order: 10
    },
    {
      uid: "wb-tavern-2",
      keys: ["微光酒馆", "酒馆"],
      comment: "安全休整点",
      content: "在微光酒馆休整可完全恢复生命与体力，并刷新旅商补给。",
      enabled: true,
      constant: false,
      order: 20
    }
  ]
} as const;
