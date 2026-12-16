import type {
  AbortControllerLike,
  ConcurrencyToken,
  FloorStatus,
  TokenValidationResult,
} from "@mvu/protocol";
import { DEFAULT_SWIPE_DEBOUNCE_MS, createLogicalAbortController } from "@mvu/protocol";

const ALLOWED_STATUS_TRANSITIONS: Readonly<Record<FloorStatus, ReadonlySet<FloorStatus>>> = {
  idle: new Set<FloorStatus>(["streaming", "syncing_state"]),
  streaming: new Set<FloorStatus>(["syncing_state", "sync_failed", "stale"]),
  syncing_state: new Set<FloorStatus>(["committed", "sync_failed", "stale"]),
  committed: new Set<FloorStatus>(["stale", "syncing_state"]),
  sync_failed: new Set<FloorStatus>(["syncing_state", "stale"]),
  stale: new Set<FloorStatus>(["syncing_state"]),
};

export function canTransitionFloorStatus(from: FloorStatus, to: FloorStatus): boolean {
  if (from === to) {
    return true;
  }
  return ALLOWED_STATUS_TRANSITIONS[from].has(to);
}

export function assertFloorStatusTransition(from: FloorStatus, to: FloorStatus): void {
  if (!canTransitionFloorStatus(from, to)) {
    throw new Error(`Invalid floor status transition: '${from}' -> '${to}'`);
  }
}

export interface IssueTokenInput {
  readonly floorTurnUid: string;
  readonly swipeUid: string;
  /**
   * When true (default), issuing a new token supersedes and aborts all prior
   * active requests in the same chat epoch.
   */
  readonly supersedePrior?: boolean;
}

export interface ConcurrencyTokenManagerOptions {
  readonly createAbortController?: () => AbortControllerLike;
  readonly swipeDebounceMs?: number;
}

export interface ConcurrencyTokenManager {
  readonly getChatEpoch: () => number;
  readonly getLatestGenerationToken: () => number;
  readonly getSwipeDebounceMs: () => number;
  readonly issueToken: (input: IssueTokenInput) => ConcurrencyToken;
  readonly validate: (token: ConcurrencyToken) => TokenValidationResult;
  readonly invalidateFloor: (floorTurnUid: string, reason?: string) => number;
  readonly advanceChatEpoch: (reason?: string) => number;
  readonly completeToken: (token: ConcurrencyToken) => void;
  readonly dispose: () => void;
}

interface ActiveRequestEntry {
  readonly token: ConcurrencyToken;
  readonly controller: AbortControllerLike;
}

/**
 * Three-tier invalidation token state machine per CONTRACTS.md §4:
 * chatEpoch (incremented on CHAT_CHANGED) + generationToken (monotonic per chat)
 * + AbortControllerLike (bridged to native AbortController in host-st).
 */
export function createConcurrencyTokenManager(
  options?: ConcurrencyTokenManagerOptions,
): ConcurrencyTokenManager {
  const abortFactory = options?.createAbortController ?? createLogicalAbortController;
  const swipeDebounceMs = options?.swipeDebounceMs ?? DEFAULT_SWIPE_DEBOUNCE_MS;

  let chatEpoch = 1;
  let generationToken = 0;
  const latestGenByFloor = new Map<string, number>();
  const activeRequests = new Map<number, ActiveRequestEntry>();

  const abortAllActive = (reason: string): void => {
    const entries = [...activeRequests.values()];
    activeRequests.clear();
    for (const entry of entries) {
      entry.controller.abort(reason);
    }
  };

  return {
    getChatEpoch(): number {
      return chatEpoch;
    },

    getLatestGenerationToken(): number {
      return generationToken;
    },

    getSwipeDebounceMs(): number {
      return swipeDebounceMs;
    },

    issueToken(input: IssueTokenInput): ConcurrencyToken {
      const supersedePrior = input.supersedePrior ?? true;
      if (supersedePrior) {
        abortAllActive("generation_superseded");
      } else {
        for (const [gen, entry] of activeRequests.entries()) {
          if (entry.token.floorTurnUid === input.floorTurnUid) {
            activeRequests.delete(gen);
            entry.controller.abort("floor_superseded");
          }
        }
      }

      generationToken += 1;
      latestGenByFloor.set(input.floorTurnUid, generationToken);
      const controller = abortFactory();
      const token: ConcurrencyToken = {
        chatEpoch,
        generationToken,
        floorTurnUid: input.floorTurnUid,
        swipeUid: input.swipeUid,
        signal: controller.signal,
      };
      activeRequests.set(generationToken, { token, controller });
      return token;
    },

    validate(token: ConcurrencyToken): TokenValidationResult {
      if (token.chatEpoch !== chatEpoch) {
        return { valid: false, reason: "CHAT_EPOCH_MISMATCH" };
      }
      const latestForFloor = latestGenByFloor.get(token.floorTurnUid);
      if (latestForFloor === undefined || token.generationToken !== latestForFloor) {
        return { valid: false, reason: "GENERATION_SUPERSEDED" };
      }
      if (token.signal.aborted) {
        return { valid: false, reason: "SIGNAL_ABORTED" };
      }
      return { valid: true };
    },

    invalidateFloor(floorTurnUid: string, reason = "floor_invalidated"): number {
      latestGenByFloor.delete(floorTurnUid);
      let abortedCount = 0;
      for (const [gen, entry] of activeRequests.entries()) {
        if (entry.token.floorTurnUid === floorTurnUid) {
          activeRequests.delete(gen);
          entry.controller.abort(reason);
          abortedCount++;
        }
      }
      return abortedCount;
    },

    advanceChatEpoch(reason = "chat_changed"): number {
      chatEpoch += 1;
      generationToken = 0;
      latestGenByFloor.clear();
      abortAllActive(reason);
      return chatEpoch;
    },

    completeToken(token: ConcurrencyToken): void {
      const entry = activeRequests.get(token.generationToken);
      if (entry && entry.token.chatEpoch === token.chatEpoch) {
        activeRequests.delete(token.generationToken);
      }
    },

    dispose(): void {
      latestGenByFloor.clear();
      abortAllActive("disposed");
    },
  };
}
