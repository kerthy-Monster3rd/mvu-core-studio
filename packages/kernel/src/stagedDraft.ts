import type {
  ActionFact,
  LogicalClockState,
  StagedDraftState
} from "@mvu/protocol";
import {
  assertJsonSerializable,
  deepClonePlain,
  deepFreeze,
  isPlainObject
} from "./safety.js";

export const DEFAULT_LOGICAL_CLOCK: LogicalClockState = deepFreeze({
  turn: 0,
  elapsedHours: 0,
  elapsedMinutes: 0
});

export interface CommitDraftStepInput {
  readonly baseTurnUid: string;
  readonly baseSwipeUid: string;
  readonly updatedAtMs: number;
  readonly activeRealmId: string | null;
  readonly logicalClock: LogicalClockState;
  readonly draftNamespaces: Readonly<Record<string, unknown>>;
  readonly appendedFacts: readonly ActionFact[];
}

export interface StagedDraftManager {
  getDraft(): StagedDraftState | null;
  isCompatibleWith(baseTurnUid: string, baseSwipeUid: string): boolean;
  commitDraftStep(input: CommitDraftStepInput): StagedDraftState;
  consumeIfCompatible(baseTurnUid: string, baseSwipeUid: string): StagedDraftState | null;
  discard(): boolean;
  serialize(): string | null;
  restore(raw: unknown): StagedDraftState | null;
}

function isValidLogicalClock(raw: unknown): raw is LogicalClockState {
  if (!isPlainObject(raw)) {
    return false;
  }
  return (
    typeof raw.turn === "number" &&
    Number.isInteger(raw.turn) &&
    raw.turn >= 0 &&
    typeof raw.elapsedHours === "number" &&
    Number.isFinite(raw.elapsedHours) &&
    raw.elapsedHours >= 0 &&
    typeof raw.elapsedMinutes === "number" &&
    Number.isFinite(raw.elapsedMinutes) &&
    raw.elapsedMinutes >= 0
  );
}

function isValidActionFact(raw: unknown): raw is ActionFact {
  if (!isPlainObject(raw)) {
    return false;
  }
  if (
    typeof raw.factId !== "string" ||
    raw.factId.length === 0 ||
    typeof raw.seq !== "number" ||
    !Number.isInteger(raw.seq) ||
    raw.seq < 1 ||
    typeof raw.pluginId !== "string" ||
    raw.pluginId.length === 0 ||
    typeof raw.actionType !== "string" ||
    raw.actionType.length === 0 ||
    typeof raw.summary !== "string" ||
    typeof raw.createdAtMs !== "number" ||
    !Number.isFinite(raw.createdAtMs) ||
    raw.createdAtMs < 0
  ) {
    return false;
  }
  if (
    raw.tags !== undefined &&
    (!Array.isArray(raw.tags) || !raw.tags.every(t => typeof t === "string"))
  ) {
    return false;
  }
  if (raw.payload !== undefined && !isPlainObject(raw.payload)) {
    return false;
  }
  return true;
}

function parseStagedDraft(raw: unknown): StagedDraftState | null {
  if (!isPlainObject(raw)) {
    return null;
  }
  if (
    typeof raw.baseTurnUid !== "string" ||
    typeof raw.baseSwipeUid !== "string" ||
    typeof raw.actionSeq !== "number" ||
    !Number.isInteger(raw.actionSeq) ||
    raw.actionSeq < 0 ||
    typeof raw.updatedAtMs !== "number" ||
    !Number.isFinite(raw.updatedAtMs) ||
    raw.updatedAtMs < 0 ||
    (raw.activeRealmId !== null && typeof raw.activeRealmId !== "string") ||
    !isValidLogicalClock(raw.logicalClock) ||
    !isPlainObject(raw.draftNamespaces) ||
    !Array.isArray(raw.pendingFacts) ||
    !raw.pendingFacts.every(isValidActionFact)
  ) {
    return null;
  }

  const serialCheck = assertJsonSerializable(raw);
  if (!serialCheck.ok) {
    return null;
  }

  const cloned = deepClonePlain(raw) as StagedDraftState;
  return deepFreeze(cloned);
}

/**
 * Manages the pre-turn Staged Draft layer:
 * - Committed Floor N snapshots remain 100% immutable.
 * - Local 0-token actions before sending the next message accumulate here.
 * - On Floor N+1 commitTurn, compatible drafts merge cleanly and are consumed.
 * - On undo, Swipe, or floor deletion, discard() wipes the draft without touching Floor N.
 */
export function createStagedDraftManager(): StagedDraftManager {
  let currentDraft: StagedDraftState | null = null;

  const isCompatibleWith = (baseTurnUid: string, baseSwipeUid: string): boolean => {
    return (
      currentDraft !== null &&
      currentDraft.baseTurnUid === baseTurnUid &&
      currentDraft.baseSwipeUid === baseSwipeUid
    );
  };

  return {
    getDraft(): StagedDraftState | null {
      return currentDraft;
    },

    isCompatibleWith,

    commitDraftStep(input: CommitDraftStepInput): StagedDraftState {
      const serialCheck = assertJsonSerializable(input.draftNamespaces);
      if (!serialCheck.ok) {
        throw new TypeError(
          `StagedDraft namespaces not serializable at ${serialCheck.path}: ${serialCheck.detail}`
        );
      }

      const prevCompatible = isCompatibleWith(input.baseTurnUid, input.baseSwipeUid)
        ? currentDraft
        : null;
      const nextSeq = (prevCompatible?.actionSeq ?? 0) + 1;
      const mergedFacts: ActionFact[] = [
        ...(prevCompatible?.pendingFacts ?? []),
        ...input.appendedFacts
      ];

      const nextDraft: StagedDraftState = deepFreeze({
        baseTurnUid: input.baseTurnUid,
        baseSwipeUid: input.baseSwipeUid,
        actionSeq: nextSeq,
        updatedAtMs: input.updatedAtMs,
        activeRealmId: input.activeRealmId,
        logicalClock: {
          turn: input.logicalClock.turn,
          elapsedHours: input.logicalClock.elapsedHours,
          elapsedMinutes: input.logicalClock.elapsedMinutes
        },
        draftNamespaces: deepClonePlain(input.draftNamespaces) as Readonly<Record<string, unknown>>,
        pendingFacts: deepClonePlain(mergedFacts) as readonly ActionFact[]
      });

      currentDraft = nextDraft;
      return nextDraft;
    },

    consumeIfCompatible(baseTurnUid: string, baseSwipeUid: string): StagedDraftState | null {
      if (!isCompatibleWith(baseTurnUid, baseSwipeUid)) {
        currentDraft = null;
        return null;
      }
      const consumed = currentDraft;
      currentDraft = null;
      return consumed;
    },

    discard(): boolean {
      if (currentDraft === null) {
        return false;
      }
      currentDraft = null;
      return true;
    },

    serialize(): string | null {
      if (currentDraft === null) {
        return null;
      }
      return JSON.stringify(currentDraft);
    },

    restore(raw: unknown): StagedDraftState | null {
      let candidate: unknown = raw;
      if (typeof raw === "string") {
        if (raw.trim().length === 0) {
          currentDraft = null;
          return null;
        }
        try {
          candidate = JSON.parse(raw);
        } catch {
          return null;
        }
      }
      const parsed = parseStagedDraft(candidate);
      if (parsed === null) {
        return null;
      }
      currentDraft = parsed;
      return parsed;
    }
  };
}
