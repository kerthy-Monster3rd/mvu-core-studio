import { STAGE_RENDERER_SOCKET_VERSION } from "@mvu/protocol";
import type {
  StageCue,
  StageRenderer,
  StageRendererCapabilities,
  StageRendererFrame,
  WorldDomainSnapshot,
} from "@mvu/protocol";

export const NEUTRAL_CARD_STAGE_RENDERER_ID = "neutral-card-stage-v1";

export interface StageCueDirectorEntry {
  readonly seq: number;
  readonly worldId: string;
  readonly cue: StageCue;
  readonly headline: string;
}

export interface NeutralCardStageRendererHandle extends StageRenderer {
  readonly socketVersion: typeof STAGE_RENDERER_SOCKET_VERSION;
  readonly capabilities: StageRendererCapabilities;
  readonly getLatestFrame: () => StageRendererFrame | null;
  readonly getCueLog: () => readonly StageCueDirectorEntry[];
}

function formatCueHeadline(cue: StageCue): string {
  const tagText = cue.tags && cue.tags.length > 0 ? `[${cue.tags.join("/")}]` : `[${cue.type}]`;
  const actorText = cue.actors.length > 0 ? cue.actors.join(",") : "scene";
  const deltaPairs = Object.entries(cue.deltas)
    .map(([k, v]) => `${k}=${String(v)}`)
    .join(" ");
  return `${tagText} ${actorText}${deltaPairs ? ` (${deltaPairs})` : ""}`;
}

/**
 * Default V1 StageRenderer implementation powering NeutralCardStage and
 * demonstrating read-only `postCommit` StageCue -> StageRenderer linkage.
 */
export function createNeutralCardStageRenderer(
  maxCueLog: number = 12,
): NeutralCardStageRendererHandle {
  const cap = Math.max(1, maxCueLog);
  let latestFrame: StageRendererFrame | null = null;
  const cueLog: StageCueDirectorEntry[] = [];
  let seq = 0;

  return {
    id: NEUTRAL_CARD_STAGE_RENDERER_ID,
    name: "Neutral Card Stage (V1)",
    socketVersion: STAGE_RENDERER_SOCKET_VERSION,
    capabilities: {
      supportsCues: true,
      supportsThemes: false,
      supportsAnimatedTransitions: false,
    },
    onFrame(frame: StageRendererFrame): void {
      latestFrame = frame;
    },
    onCues(cues: readonly StageCue[], world: WorldDomainSnapshot): void {
      for (const cue of cues) {
        seq++;
        cueLog.push({
          seq,
          worldId: world.worldId,
          cue,
          headline: formatCueHeadline(cue),
        });
      }
      if (cueLog.length > cap) {
        cueLog.splice(0, cueLog.length - cap);
      }
    },
    reset(): void {
      latestFrame = null;
      cueLog.length = 0;
    },
    dispose(): void {
      latestFrame = null;
      cueLog.length = 0;
    },
    getLatestFrame: () => latestFrame,
    getCueLog: () => [...cueLog],
  };
}

export interface StageRendererRegistry {
  readonly register: (renderer: StageRenderer) => void;
  readonly setActive: (rendererId: string) => boolean;
  readonly getActive: () => StageRenderer;
  readonly listIds: () => readonly string[];
  readonly dispatchFrame: (frame: StageRendererFrame) => void;
  readonly dispatchCues: (cues: readonly StageCue[], world: WorldDomainSnapshot) => void;
  readonly resetActive: () => void;
  readonly disposeAll: () => void;
}

/**
 * Runtime registry for V1 StageRenderers. Isolates renderer exceptions so a
 * custom visual renderer (e.g. future pixel theater) can never break kernel execution.
 */
export function createStageRendererRegistry(
  defaultRenderer: StageRenderer = createNeutralCardStageRenderer(),
): StageRendererRegistry {
  const renderers = new Map<string, StageRenderer>();
  renderers.set(defaultRenderer.id, defaultRenderer);
  let activeId = defaultRenderer.id;

  const getActive = (): StageRenderer => renderers.get(activeId) ?? defaultRenderer;

  return {
    register(renderer: StageRenderer): void {
      renderers.set(renderer.id, renderer);
    },
    setActive(rendererId: string): boolean {
      if (!renderers.has(rendererId)) return false;
      activeId = rendererId;
      return true;
    },
    getActive,
    listIds(): readonly string[] {
      return [...renderers.keys()];
    },
    dispatchFrame(frame: StageRendererFrame): void {
      try {
        getActive().onFrame?.(frame);
      } catch {
        // Isolate StageRenderer visual errors from kernel/UI stability
      }
    },
    dispatchCues(cues: readonly StageCue[], world: WorldDomainSnapshot): void {
      if (cues.length === 0) return;
      try {
        getActive().onCues?.(cues, world);
      } catch {
        // Isolate StageRenderer visual errors from kernel/UI stability
      }
    },
    resetActive(): void {
      try {
        getActive().reset?.();
      } catch {
        // Ignore reset error
      }
    },
    disposeAll(): void {
      for (const renderer of renderers.values()) {
        try {
          renderer.dispose?.();
        } catch {
          // Ignore dispose error
        }
      }
      renderers.clear();
    },
  };
}
