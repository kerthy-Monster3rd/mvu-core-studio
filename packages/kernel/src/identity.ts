import type {
  FloorRecord,
  FloorStatus,
  SessionStateEnvelope,
  SwipeSlotRecord,
} from "@mvu/protocol";
import { computeContentFingerprint, createDeterministicUid } from "./hash.js";

/**
 * Neutral mirror payload stored inside each swipe's host extra metadata so
 * switching swipes or deleting intermediate swipes never loses turnUid or swipeUid.
 */
export interface SwipeExtraMirror {
  readonly mvu_turn_uid: string;
  readonly mvu_swipe_uid: string;
  readonly mvu_state_payload?: string;
}

export function createSwipeExtraMirror(
  turnUid: string,
  swipeUid: string,
  encodedPayload?: string,
): SwipeExtraMirror {
  return encodedPayload !== undefined
    ? {
        mvu_turn_uid: turnUid,
        mvu_swipe_uid: swipeUid,
        mvu_state_payload: encodedPayload,
      }
    : {
        mvu_turn_uid: turnUid,
        mvu_swipe_uid: swipeUid,
      };
}

export interface CreateAssistantFloorInput {
  readonly turnUid: string;
  readonly initialSwipeUid: string;
  readonly content: string;
  readonly sendDate: string;
  readonly status?: FloorStatus;
  readonly state?: SessionStateEnvelope | null;
}

/**
 * Creates a new assistant FloorRecord with immutable turnUid mirrored into
 * its initial Swipe 0 slot.
 */
export function createAssistantFloorRecord(input: CreateAssistantFloorInput): FloorRecord {
  const status = input.status ?? "syncing_state";
  const state = input.state ?? null;
  const contentFingerprint = computeContentFingerprint(input.content);
  const swipe0: SwipeSlotRecord = {
    swipeUid: input.initialSwipeUid,
    mirroredTurnUid: input.turnUid,
    sendDate: input.sendDate,
    content: input.content,
    contentFingerprint,
    status,
    state,
  };

  return {
    turnUid: input.turnUid,
    role: "assistant",
    status,
    content: input.content,
    state,
    activeSwipeUid: swipe0.swipeUid,
    sendDate: input.sendDate,
    swipes: [swipe0],
  };
}

export interface RegisterNewSwipeInput {
  readonly content: string;
  readonly sendDate: string;
  /**
   * Optional swipeUid found in the host's newly created swipe extra.
   * Per M0 Probe (c), ST shallow-copies Swipe 0's extra onto Swipe 1,
   * so any inherited swipeUid colliding with an existing slot MUST be rejected.
   */
  readonly inheritedSwipeUid?: string;
  readonly nextSwipeUid?: string;
}

export interface RegisterNewSwipeResult {
  readonly floor: FloorRecord;
  readonly createdSwipe: SwipeSlotRecord;
  readonly detectedShallowCopyLeak: boolean;
  readonly mirror: SwipeExtraMirror;
}

/**
 * Registers a newly generated swipe on an assistant floor.
 * Enforces M0 Probe (c) invariant:
 * - Always assigns a brand-new unique swipeUid (never trusts shallow-copied extra);
 * - Always mirrors the floor's immutable turnUid into the new swipe slot;
 * - Always resets status to "syncing_state" and clears state to null.
 */
export function registerNewSwipe(
  floor: FloorRecord,
  input: RegisterNewSwipeInput,
): RegisterNewSwipeResult {
  if (floor.role !== "assistant") {
    throw new Error(`Swipes are only valid on assistant floors (got role='${floor.role}')`);
  }

  const existingSwipes = getNormalizedSwipes(floor);
  const existingUids = new Set(existingSwipes.map((slot) => slot.swipeUid));
  const detectedShallowCopyLeak =
    typeof input.inheritedSwipeUid === "string" &&
    input.inheritedSwipeUid.length > 0 &&
    existingUids.has(input.inheritedSwipeUid);

  let candidateSwipeUid = input.nextSwipeUid?.trim() ?? "";
  let attempt = existingSwipes.length;
  while (
    candidateSwipeUid.length === 0 ||
    existingUids.has(candidateSwipeUid) ||
    (input.inheritedSwipeUid !== undefined && candidateSwipeUid === input.inheritedSwipeUid)
  ) {
    candidateSwipeUid = createDeterministicUid(
      "swipe",
      `${floor.turnUid}:${input.sendDate}:${input.content}`,
      attempt,
    );
    attempt++;
  }

  const createdSwipe: SwipeSlotRecord = {
    swipeUid: candidateSwipeUid,
    mirroredTurnUid: floor.turnUid,
    sendDate: input.sendDate,
    content: input.content,
    contentFingerprint: computeContentFingerprint(input.content),
    status: "syncing_state",
    state: null,
  };

  const nextSwipes = [...existingSwipes, createdSwipe];
  const nextFloor: FloorRecord = {
    ...floor,
    status: createdSwipe.status,
    content: createdSwipe.content,
    state: null,
    activeSwipeUid: createdSwipe.swipeUid,
    sendDate: createdSwipe.sendDate,
    swipes: nextSwipes,
  };

  return {
    floor: nextFloor,
    createdSwipe,
    detectedShallowCopyLeak,
    mirror: createSwipeExtraMirror(floor.turnUid, createdSwipe.swipeUid),
  };
}

/**
 * Updates the active swipe slot's committed/failed/stale state and keeps the
 * floor-level projection in lockstep.
 */
export function applySwipeStateUpdate(
  floor: FloorRecord,
  swipeUid: string,
  status: FloorStatus,
  state: SessionStateEnvelope | null,
): FloorRecord {
  const existingSwipes = getNormalizedSwipes(floor);
  let found = false;
  const updatedSwipes = existingSwipes.map((slot) => {
    if (slot.swipeUid !== swipeUid) {
      return slot;
    }
    found = true;
    return {
      ...slot,
      mirroredTurnUid: floor.turnUid,
      status,
      state,
    };
  });

  if (!found) {
    throw new Error(`Swipe '${swipeUid}' does not exist on floor '${floor.turnUid}'`);
  }

  const activeUid = floor.activeSwipeUid ?? updatedSwipes[0]?.swipeUid;
  if (activeUid === swipeUid) {
    return {
      ...floor,
      status,
      state,
      swipes: updatedSwipes,
    };
  }

  return {
    ...floor,
    swipes: updatedSwipes,
  };
}

/**
 * Switches active swipe strictly by immutable swipeUid (never numeric index)
 * and verifies turnUid mirror integrity.
 */
export function switchActiveSwipe(floor: FloorRecord, targetSwipeUid: string): FloorRecord {
  const swipes = getNormalizedSwipes(floor);
  const target = swipes.find((slot) => slot.swipeUid === targetSwipeUid);
  if (!target) {
    throw new Error(
      `Cannot switch to unknown swipeUid '${targetSwipeUid}' on floor '${floor.turnUid}'`,
    );
  }
  if (target.mirroredTurnUid !== floor.turnUid) {
    throw new Error(
      `Mirrored turnUid mismatch on swipe '${targetSwipeUid}': expected '${floor.turnUid}', got '${target.mirroredTurnUid}'`,
    );
  }
  return {
    ...floor,
    activeSwipeUid: target.swipeUid,
    sendDate: target.sendDate,
    content: target.content,
    status: target.status,
    state: target.state,
    swipes,
  };
}

export interface DeleteSwipeResult {
  readonly floor: FloorRecord;
  readonly removedSwipe: SwipeSlotRecord | null;
  readonly survivingSwipeUids: readonly string[];
}

/**
 * Deletes a swipe by immutable swipeUid (mirroring M0 Probe (c) where deleting
 * middle Swipe 1 collapses numeric swipe_id 2 -> 1 while preserving immutable
 * swipeUids and mirrored turnUids across all surviving swipes).
 */
export function deleteSwipeByUid(floor: FloorRecord, targetSwipeUid: string): DeleteSwipeResult {
  const swipes = getNormalizedSwipes(floor);
  const targetIdx = swipes.findIndex((slot) => slot.swipeUid === targetSwipeUid);
  if (targetIdx < 0) {
    return {
      floor,
      removedSwipe: null,
      survivingSwipeUids: swipes.map((slot) => slot.swipeUid),
    };
  }
  if (swipes.length <= 1) {
    throw new Error(`Cannot delete the last remaining swipe on floor '${floor.turnUid}'`);
  }

  const removedSwipe = swipes[targetIdx] ?? null;
  const remaining = swipes.filter((_, idx) => idx !== targetIdx);

  let nextActive: SwipeSlotRecord | undefined;
  if (floor.activeSwipeUid === targetSwipeUid) {
    const fallbackIdx = Math.min(targetIdx, remaining.length - 1);
    nextActive = remaining[fallbackIdx];
  } else {
    nextActive = remaining.find((slot) => slot.swipeUid === floor.activeSwipeUid) ?? remaining[0];
  }

  const activeSlot = nextActive ?? remaining[0];
  if (!activeSlot) {
    throw new Error("Unexpected empty swipe list after deletion");
  }

  const nextFloor: FloorRecord = {
    ...floor,
    activeSwipeUid: activeSlot.swipeUid,
    sendDate: activeSlot.sendDate,
    content: activeSlot.content,
    status: activeSlot.status,
    state: activeSlot.state,
    swipes: remaining,
  };

  return {
    floor: nextFloor,
    removedSwipe,
    survivingSwipeUids: remaining.map((slot) => slot.swipeUid),
  };
}

function getNormalizedSwipes(floor: FloorRecord): readonly SwipeSlotRecord[] {
  if (floor.swipes && floor.swipes.length > 0) {
    return floor.swipes;
  }
  const fallbackSwipeUid =
    floor.activeSwipeUid ?? floor.state?.meta.swipeUid ?? `${floor.turnUid}-s0`;
  return [
    {
      swipeUid: fallbackSwipeUid,
      mirroredTurnUid: floor.turnUid,
      sendDate: floor.sendDate ?? "",
      content: floor.content,
      contentFingerprint:
        floor.state?.meta.contentFingerprint ?? computeContentFingerprint(floor.content),
      status: floor.status,
      state: floor.state,
    },
  ];
}
