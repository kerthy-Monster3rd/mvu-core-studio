import type {
  BeforeGenerateEvent,
  FloorRecord,
  GenerateMode,
  SessionStateEnvelope,
} from "@mvu/protocol";
import { computeContentFingerprint } from "./hash.js";

/**
 * Guard required on the first line of host onBeforeGenerate handlers
 * per CONTRACTS.md §3.1.
 */
export function shouldSkipBeforeGenerate(event: BeforeGenerateEvent): boolean {
  return event.dryRun || event.rawType === "quiet" || event.quietReentrancyDepth > 0;
}

export interface AncestorLookupResult {
  readonly mode: GenerateMode;
  readonly ancestorFloor: FloorRecord | null;
  readonly ancestorState: SessionStateEnvelope | null;
  readonly shouldWriteBack: boolean;
}

/**
 * 5-mode ancestor AI snapshot lookup per CONTRACTS.md §3.2.
 * Prevents future-state leakage across swipe/regenerate/continue and skips
 * user floors as well as uncommitted/sync_failed/stale floors.
 */
export function findAncestorCommittedFloor(
  floors: readonly FloorRecord[],
  mode: GenerateMode,
  targetFloorIndex?: number,
): AncestorLookupResult {
  let scanEnd = floors.length - 1;
  if (mode === "swipe" || mode === "regenerate" || mode === "continue") {
    if (typeof targetFloorIndex === "number") {
      scanEnd = Math.min(targetFloorIndex - 1, floors.length - 1);
    } else {
      let lastAssistantIdx = -1;
      for (let i = floors.length - 1; i >= 0; i--) {
        if (floors[i]?.role === "assistant") {
          lastAssistantIdx = i;
          break;
        }
      }
      scanEnd = lastAssistantIdx >= 0 ? lastAssistantIdx - 1 : floors.length - 1;
    }
  }

  let ancestorFloor: FloorRecord | null = null;
  for (let i = scanEnd; i >= 0; i--) {
    const floor = floors[i];
    if (
      floor &&
      floor.role === "assistant" &&
      floor.status === "committed" &&
      floor.state !== null
    ) {
      ancestorFloor = floor;
      break;
    }
  }

  return {
    mode,
    ancestorFloor,
    ancestorState: ancestorFloor ? ancestorFloor.state : null,
    shouldWriteBack: mode !== "impersonate",
  };
}

export interface PromptContextPlan {
  readonly mode: GenerateMode;
  readonly ancestorFloor: FloorRecord | null;
  readonly ancestorState: SessionStateEnvelope | null;
  readonly shouldWriteBack: boolean;
  /**
   * True whenever no committed ancestor exists; host MUST explicitly call
   * setPromptContext(KEY, '') to prevent stale prompt carryover.
   */
  readonly clearPrompt: boolean;
  /**
   * True when the latest assistant floor failed sync and normal/impersonate
   * fell back to an earlier committed ancestor (drives non-blocking retry badge).
   */
  readonly hasPendingRetryHint: boolean;
}

export function buildPromptContextPlan(
  floors: readonly FloorRecord[],
  mode: GenerateMode,
  targetFloorIndex?: number,
): PromptContextPlan {
  const lookup = findAncestorCommittedFloor(floors, mode, targetFloorIndex);

  let latestAssistant: FloorRecord | null = null;
  for (let i = floors.length - 1; i >= 0; i--) {
    const candidate = floors[i];
    if (candidate && candidate.role === "assistant") {
      latestAssistant = candidate;
      break;
    }
  }

  const hasPendingRetryHint =
    (mode === "normal" || mode === "impersonate") &&
    latestAssistant !== null &&
    latestAssistant.status === "sync_failed";

  return {
    mode,
    ancestorFloor: lookup.ancestorFloor,
    ancestorState: lookup.ancestorState,
    shouldWriteBack: lookup.shouldWriteBack,
    clearPrompt: lookup.ancestorFloor === null,
    hasPendingRetryHint,
  };
}

function markSingleAssistantFloorStale(floor: FloorRecord, updatedAtMs: number): FloorRecord {
  if (floor.role !== "assistant") {
    return floor;
  }
  if (floor.status === "idle") {
    return floor;
  }

  const nextState: SessionStateEnvelope | null = floor.state
    ? {
        meta: {
          ...floor.state.meta,
          status: "stale",
          updatedAtMs,
        },
        namespaces: floor.state.namespaces,
      }
    : null;

  const activeSwipeUid = floor.activeSwipeUid;
  const nextSwipes = floor.swipes?.map((slot) => {
    if (activeSwipeUid !== undefined && slot.swipeUid !== activeSwipeUid) {
      return slot;
    }
    const nextSlotState: SessionStateEnvelope | null = slot.state
      ? {
          meta: {
            ...slot.state.meta,
            status: "stale",
            updatedAtMs,
          },
          namespaces: slot.state.namespaces,
        }
      : null;
    return {
      ...slot,
      status: "stale" as const,
      state: nextSlotState,
    };
  });

  return {
    ...floor,
    status: "stale",
    state: nextState,
    ...(nextSwipes ? { swipes: nextSwipes } : {}),
  };
}

export interface TimelineMutationResult {
  readonly floors: readonly FloorRecord[];
  readonly staleTurnUids: readonly string[];
  readonly changed: boolean;
}

/**
 * Marks downstream assistant floors after an anchor floor as stale.
 * Optionally marks the anchor itself if it is an assistant floor.
 */
export function markDownstreamStale(
  floors: readonly FloorRecord[],
  anchorTurnUid: string,
  updatedAtMs: number,
  options?: { readonly includeAnchor?: boolean },
): TimelineMutationResult {
  const anchorIdx = floors.findIndex((floor) => floor.turnUid === anchorTurnUid);
  if (anchorIdx < 0) {
    return {
      floors: [...floors],
      staleTurnUids: [],
      changed: false,
    };
  }

  const includeAnchor = options?.includeAnchor ?? false;
  const startIdx = includeAnchor ? anchorIdx : anchorIdx + 1;
  const staleTurnUids: string[] = [];

  const nextFloors = floors.map((floor, idx) => {
    if (idx < startIdx || floor.role !== "assistant" || floor.status === "idle") {
      return floor;
    }
    staleTurnUids.push(floor.turnUid);
    return markSingleAssistantFloorStale(floor, updatedAtMs);
  });

  return {
    floors: nextFloors,
    staleTurnUids,
    changed: staleTurnUids.length > 0,
  };
}

/**
 * Applies a historical content edit to a floor by immutable turnUid.
 * If normalized content fingerprint changes, marks the edited assistant floor
 * (if assistant) and all downstream assistant floors as stale.
 */
export function editFloorContent(
  floors: readonly FloorRecord[],
  targetTurnUid: string,
  newContent: string,
  updatedAtMs: number,
): TimelineMutationResult {
  const targetIdx = floors.findIndex((floor) => floor.turnUid === targetTurnUid);
  if (targetIdx < 0) {
    return {
      floors: [...floors],
      staleTurnUids: [],
      changed: false,
    };
  }

  const targetFloor = floors[targetIdx];
  if (!targetFloor) {
    return {
      floors: [...floors],
      staleTurnUids: [],
      changed: false,
    };
  }

  const prevFingerprint = computeContentFingerprint(targetFloor.content);
  const nextFingerprint = computeContentFingerprint(newContent);
  if (prevFingerprint === nextFingerprint) {
    return {
      floors: [...floors],
      staleTurnUids: [],
      changed: false,
    };
  }

  const staleTurnUids: string[] = [];
  const nextFloors = floors.map((floor, idx) => {
    if (idx < targetIdx) {
      return floor;
    }

    if (idx === targetIdx) {
      const updatedSwipes = floor.swipes?.map((slot) => {
        if (floor.activeSwipeUid !== undefined && slot.swipeUid !== floor.activeSwipeUid) {
          return slot;
        }
        const nextSlotState: SessionStateEnvelope | null = slot.state
          ? {
              meta: {
                ...slot.state.meta,
                contentFingerprint: nextFingerprint,
                status: floor.role === "assistant" ? "stale" : slot.state.meta.status,
                updatedAtMs,
              },
              namespaces: slot.state.namespaces,
            }
          : null;
        return {
          ...slot,
          content: newContent,
          contentFingerprint: nextFingerprint,
          status: floor.role === "assistant" ? ("stale" as const) : slot.status,
          state: nextSlotState,
        };
      });

      if (floor.role === "assistant") {
        staleTurnUids.push(floor.turnUid);
        const nextState: SessionStateEnvelope | null = floor.state
          ? {
              meta: {
                ...floor.state.meta,
                contentFingerprint: nextFingerprint,
                status: "stale",
                updatedAtMs,
              },
              namespaces: floor.state.namespaces,
            }
          : null;
        return {
          ...floor,
          content: newContent,
          status: "stale" as const,
          state: nextState,
          ...(updatedSwipes ? { swipes: updatedSwipes } : {}),
        };
      }

      return {
        ...floor,
        content: newContent,
        ...(updatedSwipes ? { swipes: updatedSwipes } : {}),
      };
    }

    if (floor.role === "assistant" && floor.status !== "idle") {
      staleTurnUids.push(floor.turnUid);
      return markSingleAssistantFloorStale(floor, updatedAtMs);
    }

    return floor;
  });

  return {
    floors: nextFloors,
    staleTurnUids,
    changed: true,
  };
}

/**
 * Deletes a floor strictly by immutable turnUid and marks all downstream
 * assistant floors as stale without shifting any surviving floor's UIDs.
 */
export function deleteFloorAndMarkDownstreamStale(
  floors: readonly FloorRecord[],
  deletedTurnUid: string,
  updatedAtMs: number,
): TimelineMutationResult {
  const deleteIdx = floors.findIndex((floor) => floor.turnUid === deletedTurnUid);
  if (deleteIdx < 0) {
    return {
      floors: [...floors],
      staleTurnUids: [],
      changed: false,
    };
  }

  const staleTurnUids: string[] = [];
  const nextFloors: FloorRecord[] = [];

  for (let i = 0; i < floors.length; i++) {
    const floor = floors[i];
    if (!floor || i === deleteIdx) {
      continue;
    }
    if (i > deleteIdx && floor.role === "assistant" && floor.status !== "idle") {
      staleTurnUids.push(floor.turnUid);
      nextFloors.push(markSingleAssistantFloorStale(floor, updatedAtMs));
    } else {
      nextFloors.push(floor);
    }
  }

  return {
    floors: nextFloors,
    staleTurnUids,
    changed: true,
  };
}
