import { describe, it, expect } from "vitest";
import type { FloorRecord, SessionStateEnvelope } from "@mvu/protocol";
import {
  applySwipeStateUpdate,
  buildPromptContextPlan,
  computeContentFingerprint,
  createAssistantFloorRecord,
  deleteFloorAndMarkDownstreamStale,
  deleteSwipeByUid,
  editFloorContent,
  findAncestorCommittedFloor,
  markDownstreamStale,
  registerNewSwipe,
  switchActiveSwipe,
} from "./index.js";

function makeCommittedEnvelope(
  turnUid: string,
  swipeUid: string,
  content: string,
  hp: number,
  updatedAtMs = 1000,
): SessionStateEnvelope {
  return {
    meta: {
      turnUid,
      swipeUid,
      contentFingerprint: computeContentFingerprint(content),
      status: "committed",
      updatedAtMs,
      schemaVersions: { stats: 1 },
    },
    namespaces: { stats: { hp } },
  };
}

describe("@mvu/kernel timeline, identity, and 5-mode ancestor lookup", () => {
  it("covers all 5 generate modes, zero-state prompt clearing, and retry hints", () => {
    const emptyPlan = buildPromptContextPlan([], "normal");
    expect(emptyPlan.ancestorFloor).toBeNull();
    expect(emptyPlan.clearPrompt).toBe(true);
    expect(emptyPlan.shouldWriteBack).toBe(true);

    const a1Env = makeCommittedEnvelope("turn-a1", "swipe-a1-0", "reply 1", 95, 1000);
    const a2Env = makeCommittedEnvelope("turn-a2", "swipe-a2-0", "reply 2", 80, 2000);
    const floors: FloorRecord[] = [
      { turnUid: "u1", role: "user", status: "committed", content: "hi", state: null },
      {
        turnUid: "turn-a1",
        role: "assistant",
        status: "committed",
        content: "reply 1",
        state: a1Env,
      },
      { turnUid: "u2", role: "user", status: "committed", content: "attack", state: null },
      {
        turnUid: "turn-a2",
        role: "assistant",
        status: "committed",
        content: "reply 2",
        state: a2Env,
      },
      { turnUid: "u3", role: "user", status: "committed", content: "continue", state: null },
      {
        turnUid: "turn-a3",
        role: "assistant",
        status: "sync_failed",
        content: "reply 3",
        state: null,
      },
    ];

    // Normal falls back past sync_failed tail to a2 and sets pending retry hint.
    const normalPlan = buildPromptContextPlan(floors, "normal");
    expect(normalPlan.ancestorFloor?.turnUid).toBe("turn-a2");
    expect(normalPlan.clearPrompt).toBe(false);
    expect(normalPlan.hasPendingRetryHint).toBe(true);
    expect(normalPlan.shouldWriteBack).toBe(true);

    // Swipe/regenerate/continue targeting the last assistant floor (index omitted) resolves a2.
    expect(findAncestorCommittedFloor(floors, "swipe").ancestorFloor?.turnUid).toBe("turn-a2");
    expect(findAncestorCommittedFloor(floors, "regenerate").ancestorFloor?.turnUid).toBe("turn-a2");
    expect(findAncestorCommittedFloor(floors, "continue").ancestorFloor?.turnUid).toBe("turn-a2");

    // Swipe/regenerate/continue targeting floor index 1 (first assistant) has no earlier committed AI floor -> clearPrompt!
    const firstAiSwipePlan = buildPromptContextPlan(floors, "swipe", 1);
    expect(firstAiSwipePlan.ancestorFloor).toBeNull();
    expect(firstAiSwipePlan.clearPrompt).toBe(true);

    // Impersonate reads latest committed snapshot without writing back.
    const impPlan = buildPromptContextPlan(floors, "impersonate");
    expect(impPlan.ancestorFloor?.turnUid).toBe("turn-a2");
    expect(impPlan.shouldWriteBack).toBe(false);
    expect(impPlan.hasPendingRetryHint).toBe(true);
  });

  it("defeats ST shallow-copy Swipe 1 extra trap and preserves immutable UIDs when deleting middle swipe", () => {
    const swipe0Env = makeCommittedEnvelope("turn-c1", "swipe-uid-0", "Swipe zero text", 90, 1000);
    let floor = createAssistantFloorRecord({
      turnUid: "turn-c1",
      initialSwipeUid: "swipe-uid-0",
      content: "Swipe zero text",
      sendDate: "2026-12-12T05:16:08.100Z",
      status: "committed",
      state: swipe0Env,
    });

    // ST shallow-copies Swipe 0's extra onto newly created Swipe 1.
    const reg1 = registerNewSwipe(floor, {
      content: "Swipe one text",
      sendDate: "2026-12-12T05:16:10.250Z",
      inheritedSwipeUid: "swipe-uid-0",
    });
    expect(reg1.detectedShallowCopyLeak).toBe(true);
    expect(reg1.createdSwipe.swipeUid).not.toBe("swipe-uid-0");
    expect(reg1.createdSwipe.mirroredTurnUid).toBe("turn-c1");
    expect(reg1.createdSwipe.status).toBe("syncing_state");
    expect(reg1.createdSwipe.state).toBeNull();
    expect(reg1.mirror.mvu_turn_uid).toBe("turn-c1");
    expect(reg1.mirror.mvu_swipe_uid).toBe(reg1.createdSwipe.swipeUid);

    const swipe1Uid = reg1.createdSwipe.swipeUid;
    floor = applySwipeStateUpdate(
      reg1.floor,
      swipe1Uid,
      "committed",
      makeCommittedEnvelope("turn-c1", swipe1Uid, "Swipe one text", 75, 2000),
    );

    // Round-trip switch 1 -> 0 -> 1 -> 0 preserves mirrored turnUid and separate state.
    floor = switchActiveSwipe(floor, "swipe-uid-0");
    expect(floor.state?.namespaces.stats).toEqual({ hp: 90 });
    floor = switchActiveSwipe(floor, swipe1Uid);
    expect(floor.state?.namespaces.stats).toEqual({ hp: 75 });
    floor = switchActiveSwipe(floor, "swipe-uid-0");
    expect(floor.activeSwipeUid).toBe("swipe-uid-0");

    // Create Swipe 2 and commit its state.
    const reg2 = registerNewSwipe(floor, {
      content: "Swipe two text",
      sendDate: "2026-12-12T05:16:12.468Z",
      nextSwipeUid: "swipe-uid-2",
    });
    floor = applySwipeStateUpdate(
      reg2.floor,
      "swipe-uid-2",
      "committed",
      makeCommittedEnvelope("turn-c1", "swipe-uid-2", "Swipe two text", 60, 3000),
    );

    // Delete middle Swipe 1: array collapses 3 -> 2 (Swipe 2 moves from index 2 to 1),
    // but immutable swipeUid & mirrored turnUid remain intact.
    const del = deleteSwipeByUid(floor, swipe1Uid);
    expect(del.removedSwipe?.swipeUid).toBe(swipe1Uid);
    expect(del.survivingSwipeUids).toEqual(["swipe-uid-0", "swipe-uid-2"]);
    expect(del.floor.activeSwipeUid).toBe("swipe-uid-2");
    expect(del.floor.swipes?.map((s) => s.mirroredTurnUid)).toEqual(["turn-c1", "turn-c1"]);
    expect(del.floor.state?.namespaces.stats).toEqual({ hp: 60 });
  });

  it("marks downstream assistant floors stale on history edit and floor deletion without shifting UIDs", () => {
    const a1 = createAssistantFloorRecord({
      turnUid: "a1",
      initialSwipeUid: "a1-s0",
      content: "Scene one",
      sendDate: "2026-12-12T05:01:00.000Z",
      status: "committed",
      state: makeCommittedEnvelope("a1", "a1-s0", "Scene one", 100, 1000),
    });
    const a2 = createAssistantFloorRecord({
      turnUid: "a2",
      initialSwipeUid: "a2-s0",
      content: "Scene two",
      sendDate: "2026-12-12T05:02:00.000Z",
      status: "committed",
      state: makeCommittedEnvelope("a2", "a2-s0", "Scene two", 85, 2000),
    });
    const a3 = createAssistantFloorRecord({
      turnUid: "a3",
      initialSwipeUid: "a3-s0",
      content: "Scene three",
      sendDate: "2026-12-12T05:03:00.000Z",
      status: "committed",
      state: makeCommittedEnvelope("a3", "a3-s0", "Scene three", 70, 3000),
    });
    const floors: FloorRecord[] = [
      { turnUid: "u1", role: "user", status: "committed", content: "Go north", state: null },
      a1,
      { turnUid: "u2", role: "user", status: "committed", content: "Open chest", state: null },
      a2,
      { turnUid: "u3", role: "user", status: "committed", content: "Leave room", state: null },
      a3,
    ];

    // Whitespace-only edit with identical normalized fingerprint does not trigger stale.
    const noopEdit = editFloorContent(floors, "a1", "  Scene one\r\n", 4000);
    expect(noopEdit.changed).toBe(false);
    expect(noopEdit.staleTurnUids).toEqual([]);

    // Meaningful edit on a1 marks a1, a2, and a3 stale while keeping a1's turnUid intact.
    const edited = editFloorContent(floors, "a1", "Scene one (rewritten)", 4500);
    expect(edited.changed).toBe(true);
    expect(edited.staleTurnUids).toEqual(["a1", "a2", "a3"]);
    expect(edited.floors.find((f) => f.turnUid === "a1")?.status).toBe("stale");
    expect(edited.floors.find((f) => f.turnUid === "a2")?.status).toBe("stale");
    expect(edited.floors.find((f) => f.turnUid === "a3")?.status).toBe("stale");
    expect(edited.floors.find((f) => f.turnUid === "a2")?.state?.meta.status).toBe("stale");

    // Deleting middle floor u2 leaves a1 committed and marks downstream a2 & a3 stale.
    const deleted = deleteFloorAndMarkDownstreamStale(floors, "u2", 5000);
    expect(deleted.changed).toBe(true);
    expect(deleted.floors.map((f) => f.turnUid)).toEqual(["u1", "a1", "a2", "u3", "a3"]);
    expect(deleted.floors.find((f) => f.turnUid === "a1")?.status).toBe("committed");
    expect(deleted.staleTurnUids).toEqual(["a2", "a3"]);
    expect(findAncestorCommittedFloor(deleted.floors, "normal").ancestorFloor?.turnUid).toBe("a1");

    // Direct downstream stale marker starting after a1.
    const marked = markDownstreamStale(floors, "a1", 6000);
    expect(marked.staleTurnUids).toEqual(["a2", "a3"]);
  });
});
