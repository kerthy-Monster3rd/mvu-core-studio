import { describe, it, expect } from "vitest";
import type { FloorRecord, HostMessageSnapshot, SessionStateEnvelope } from "@mvu/protocol";
import { DEFAULT_SWIPE_DEBOUNCE_MS, EXTENSION_SETTINGS_KEY } from "@mvu/protocol";
import {
  M0_GOLDEN_REPLAY_SUITE,
  applySwipeStateUpdate,
  buildPromptContextPlan,
  computeContentFingerprint,
  createAssistantFloorRecord,
  createConcurrencyTokenManager,
  createTurnPrng,
  createWalEntry,
  deleteSwipeByUid,
  findAncestorCommittedFloor,
  matchWalEntryForRecovery,
  registerNewSwipe,
  shouldSkipBeforeGenerate,
  switchActiveSwipe,
} from "./index.js";

function makeFixtureEnvelope(
  turnUid: string,
  swipeUid: string,
  content: string,
  hp: number,
  updatedAtMs: number,
): SessionStateEnvelope {
  return {
    meta: {
      turnUid,
      swipeUid,
      contentFingerprint: computeContentFingerprint(content),
      status: "committed",
      updatedAtMs,
      schemaVersions: { "core-stats-ref": 1 },
    },
    namespaces: { "core-stats-ref": { hp } },
  };
}

describe("M0 Golden Replay Fixtures (CONTRACTS.md §6)", () => {
  it("replays Probe (a): isolated sub-API zero pollution, quiet reentrancy guard, non-blocking overlap, and 600ms debounce", () => {
    const probeA = M0_GOLDEN_REPLAY_SUITE.probeA;

    expect(probeA.isolatedSubChannel.serverMessageCount).toBe(1);
    expect(probeA.isolatedSubChannel.emittedGenStartedCount).toBe(0);
    expect(probeA.isolatedSubChannel.leakedPromptMarker).toBe(false);

    // Quiet fallback emits GENERATION_STARTED(rawType: "quiet") -> must be skipped by guard.
    expect(shouldSkipBeforeGenerate(probeA.quietFallbackChannel.emittedEvent)).toBe(
      probeA.quietFallbackChannel.expectedSkippedByGuard,
    );

    // Non-blocking overlap: main generate starts and finishes strictly within sub-API window.
    expect(probeA.concurrencyOverlap.overlappedClientSide).toBe(true);
    expect(probeA.concurrencyOverlap.mainGenerateStartMs).toBeGreaterThan(
      probeA.concurrencyOverlap.subChannelStartMs,
    );
    expect(probeA.concurrencyOverlap.mainGenerateEndMs).toBeLessThan(
      probeA.concurrencyOverlap.subChannelEndMs,
    );

    // Client aborts logically within ~1ms of trigger while server lacks instant TCP FIN -> 600ms debounce locked.
    expect(
      probeA.abortBehavior.clientObservedAbortMs - probeA.abortBehavior.clientAbortTriggerMs,
    ).toBeLessThanOrEqual(5);
    expect(probeA.abortBehavior.serverAbortedBeforeEnd).toBe(false);
    expect(probeA.abortBehavior.lockedSwipeDebounceMs).toBe(DEFAULT_SWIPE_DEBOUNCE_MS);

    const tokenMgr = createConcurrencyTokenManager();
    expect(tokenMgr.getSwipeDebounceMs()).toBe(probeA.abortBehavior.lockedSwipeDebounceMs);
    tokenMgr.dispose();
  });

  it("replays Probe (b): 7-case GENERATION_STARTED matrix across 5 modes, dryRun, and quiet", () => {
    const probeB = M0_GOLDEN_REPLAY_SUITE.probeB;
    const floors: FloorRecord[] = [
      { turnUid: "u1", role: "user", status: "committed", content: "hello", state: null },
      {
        turnUid: "a1",
        role: "assistant",
        status: "committed",
        content: "first reply",
        state: makeFixtureEnvelope("a1", "s0", "first reply", 90, 1000),
      },
      { turnUid: "u2", role: "user", status: "committed", content: "next", state: null },
      {
        turnUid: "a2",
        role: "assistant",
        status: "committed",
        content: "second reply",
        state: makeFixtureEnvelope("a2", "s0", "second reply", 80, 2000),
      },
    ];

    expect(probeB.matrix).toHaveLength(7);
    for (const row of probeB.matrix) {
      const skipped = shouldSkipBeforeGenerate({
        mode: row.mode,
        dryRun: row.dryRun,
        rawType: row.rawType,
        quietReentrancyDepth: row.quietReentrancyDepth,
      });
      expect(skipped, row.label).toBe(row.expectedSkippedByGuard);

      if (!skipped) {
        const lookup = findAncestorCommittedFloor(floors, row.mode, 3);
        expect(lookup.shouldWriteBack, row.label).toBe(row.expectedShouldWriteBack);
        if (row.mode === "normal" || row.mode === "impersonate") {
          expect(lookup.ancestorFloor?.turnUid, row.label).toBe("a2");
        } else {
          expect(lookup.ancestorFloor?.turnUid, row.label).toBe("a1");
        }
      }
    }
  });

  it("replays Probe (c): Seraphina Swipe 0 -> shallow-copy Swipe 1 -> 1->0->1->0 -> Swipe 2 -> delete middle -> reload WAL", () => {
    const probeC = M0_GOLDEN_REPLAY_SUITE.probeC;

    // 1. Initialize Swipe 0.
    const env0 = makeFixtureEnvelope(
      probeC.turnUid,
      probeC.initialSwipe0.swipeUid,
      probeC.initialSwipe0.content,
      95,
      1000,
    );
    let floor = createAssistantFloorRecord({
      turnUid: probeC.turnUid,
      initialSwipeUid: probeC.initialSwipe0.swipeUid,
      content: probeC.initialSwipe0.content,
      sendDate: probeC.initialSwipe0.sendDate,
      status: "committed",
      state: env0,
    });

    // 2. Create Swipe 1 with ST's shallow-copied extra ("swipe-uid-0") -> kernel rejects leak and issues new UID.
    const reg1 = registerNewSwipe(floor, {
      content: probeC.newlyGeneratedSwipe1.content,
      sendDate: probeC.newlyGeneratedSwipe1.sendDate,
      inheritedSwipeUid: probeC.newlyGeneratedSwipe1.shallowCopiedSwipeUid,
    });
    expect(reg1.detectedShallowCopyLeak).toBe(true);
    expect(reg1.createdSwipe.swipeUid).not.toBe(probeC.initialSwipe0.swipeUid);
    expect(reg1.createdSwipe.status).toBe("syncing_state");
    expect(reg1.createdSwipe.state).toBeNull();

    const swipe1Uid = reg1.createdSwipe.swipeUid;
    floor = applySwipeStateUpdate(
      reg1.floor,
      swipe1Uid,
      "committed",
      makeFixtureEnvelope(probeC.turnUid, swipe1Uid, probeC.newlyGeneratedSwipe1.content, 82, 2000),
    );

    // 3. Replay 1 -> 0 -> 1 -> 0 round-trip switches.
    const uidBySlot = [probeC.initialSwipe0.swipeUid, swipe1Uid] as const;
    for (const targetIdx of probeC.roundTripSwitchSequence) {
      const targetUid = uidBySlot[targetIdx];
      floor = switchActiveSwipe(floor, targetUid);
      expect(floor.activeSwipeUid).toBe(targetUid);
      expect(floor.swipes?.every((s) => s.mirroredTurnUid === probeC.turnUid)).toBe(true);
    }

    // 4. Create Swipe 2 and commit.
    const reg2 = registerNewSwipe(floor, {
      content: probeC.newlyGeneratedSwipe2.content,
      sendDate: probeC.newlyGeneratedSwipe2.sendDate,
      nextSwipeUid: probeC.newlyGeneratedSwipe2.swipeUid,
    });
    const env2 = makeFixtureEnvelope(
      probeC.turnUid,
      probeC.newlyGeneratedSwipe2.swipeUid,
      probeC.newlyGeneratedSwipe2.content,
      70,
      3000,
    );
    floor = applySwipeStateUpdate(
      reg2.floor,
      probeC.newlyGeneratedSwipe2.swipeUid,
      "committed",
      env2,
    );

    // 5. Delete middle Swipe 1 (swipe_id collapses 2 -> 1).
    const deleted = deleteSwipeByUid(floor, swipe1Uid);
    expect(deleted.survivingSwipeUids).toEqual(probeC.postReloadPersisted.survivingSwipeUids);
    expect(deleted.floor.swipes).toHaveLength(probeC.postReloadPersisted.survivingSwipeCount);

    // Verify deterministic PRNG keyed on immutable UIDs is unaffected by numeric index collapse.
    const prngBeforeReload = createTurnPrng(probeC.turnUid, probeC.newlyGeneratedSwipe2.swipeUid);
    const prngAfterReload = createTurnPrng(probeC.turnUid, deleted.floor.activeSwipeUid ?? "");
    expect([prngBeforeReload(), prngBeforeReload()]).toEqual([
      prngAfterReload(),
      prngAfterReload(),
    ]);

    // 6. Replay page.reload() WAL recovery using native persisted chatId + send_date + swipes[].
    const walEntry = createWalEntry(
      probeC.chatId,
      probeC.postReloadPersisted.sendDate,
      probeC.newlyGeneratedSwipe2.content,
      env2,
      3000,
    );
    const reloadedHostMessages: HostMessageSnapshot[] = [
      {
        messageIndex: probeC.assistantMessageIndex,
        role: "assistant",
        sendDate: probeC.postReloadPersisted.sendDate,
        content: probeC.newlyGeneratedSwipe2.content,
        activeSwipeIndex: probeC.postReloadPersisted.activeSwipeIndex,
        existingEnvelope: null,
        swipes: [
          {
            content: probeC.initialSwipe0.content,
            sendDate: probeC.initialSwipe0.sendDate,
            existingEnvelope: env0,
          },
          {
            content: probeC.newlyGeneratedSwipe2.content,
            sendDate: probeC.newlyGeneratedSwipe2.sendDate,
            existingEnvelope: null,
          },
        ],
      },
    ];

    const walDecision = matchWalEntryForRecovery(walEntry, probeC.chatId, reloadedHostMessages);
    expect(walDecision.action).toBe("recover");
    if (walDecision.action === "recover") {
      expect(walDecision.messageIndex).toBe(probeC.assistantMessageIndex);
      expect(walDecision.matchedSwipeIndex).toBe(probeC.postReloadPersisted.activeSwipeIndex);
      expect(walDecision.matchedVia).toBe("active");
    }
  });

  it("replays Probes (d), (e), and (f): bundle whitelist, chat-reset prompt clearing, and linear st-release invariants", () => {
    const { probeD, probeE, probeF } = M0_GOLDEN_REPLAY_SUITE;

    expect(probeD.allowedDistFiles).toEqual(["index.js", "manifest.json"]);
    expect(probeD.runtimeProcessEnvRefs).toBe(0);
    expect(probeD.consoleErrorCount).toBe(0);
    expect(probeD.pageErrorCount).toBe(0);

    expect(probeE.overlayScrollWidthPx).toBe(probeE.overlayClientWidthPx);
    expect(probeE.hasRemInShadowCss).toBe(false);
    expect(probeE.docKeydownLeakedCount).toBe(0);
    expect(probeE.promptStoreKey).toBe(EXTENSION_SETTINGS_KEY);
    expect(probeE.promptValueAfterChatSwitch).toBe("");
    expect(probeE.samePromptContainerRefAfterClearChat).toBe(false);

    // Chat switch resets floors to empty -> kernel prompt plan mandates clearing extension prompt to "".
    const postSwitchPlan = buildPromptContextPlan([], "normal");
    expect(postSwitchPlan.clearPrompt).toBe(true);

    expect(probeF.releaseBranch).toBe("st-release");
    expect(probeF.v002Files).toEqual(["index.js", "manifest.json"]);
    expect(probeF.removedLegacyFiles).toEqual(["legacy-v1.txt"]);
    expect(probeF.ffOnlyPullExitCode).toBe(0);
    expect(probeF.forcePushUsed).toBe(false);
  });
});
