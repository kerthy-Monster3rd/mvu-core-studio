import { describe, it, expect } from "vitest";
import type { HostMessageSnapshot, SessionStateEnvelope, WalEntry } from "@mvu/protocol";
import {
  appendWalEntry,
  appendWalEntryWithGlobalLruCap,
  computeContentFingerprint,
  createWalEntry,
  matchWalEntryForRecovery,
  planWalRecovery,
} from "./index.js";

function makeCommittedEnvelope(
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
    namespaces: {
      "core-stats-ref": { hp },
    },
  };
}

describe("@mvu/kernel lightweight WAL queue and native-anchor recovery matcher", () => {
  const chatId = "Seraphina - 2026-12-12@05h16m06s913ms";

  it("bounds WAL to 3 entries per chat and <= 6 entries globally under localStorage LRU fallback", () => {
    let entries: readonly WalEntry[] = [];
    for (let i = 1; i <= 5; i++) {
      const content = `Turn ${i}`;
      const env = makeCommittedEnvelope(`t${i}`, `s${i}`, content, 100 - i, i * 1000);
      entries = appendWalEntry(
        entries,
        createWalEntry(chatId, `2026-12-12T05:00:0${i}.000Z`, content, env, i * 1000),
      );
    }
    expect(entries).toHaveLength(3);
    expect(entries.map((e) => e.savedAtMs)).toEqual([3000, 4000, 5000]);

    let globalEntries: readonly WalEntry[] = [];
    for (let c = 1; c <= 4; c++) {
      for (let k = 1; k <= 2; k++) {
        const ts = c * 1000 + k * 100;
        const content = `Chat ${c} turn ${k}`;
        const env = makeCommittedEnvelope(`c${c}-t${k}`, `s0`, content, 80, ts);
        globalEntries = appendWalEntryWithGlobalLruCap(
          globalEntries,
          createWalEntry(`chat-${c}`, `2026-12-12T05:0${c}:0${k}.000Z`, content, env, ts),
        );
      }
    }
    expect(globalEntries).toHaveLength(6);
    expect(globalEntries[0]?.savedAtMs).toBe(2100);
    expect(globalEntries[5]?.savedAtMs).toBe(4200);
  });

  it("recovers matching assistant floor via active swipe or swipes[] scan without relying on unpersisted UIDs", () => {
    const contentActive = "Seraphina raises her staff, igniting a pale blue ward.\r\n";
    const sendDateActive = "2026-12-12T05:16:12.468Z";
    // Note: turnUid/swipeUid in WAL are intentionally unpersisted/different from host floor metadata.
    const walActive = createWalEntry(
      chatId,
      sendDateActive,
      contentActive,
      makeCommittedEnvelope("ephemeral-turn-uid", "ephemeral-swipe-uid", contentActive, 72, 5000),
      5000,
    );

    const contentInactive = "Seraphina draws her lantern as mist rolls over the cobbles.";
    const sendDateInactive = "2026-12-12T05:16:08.100Z";
    const walInactive = createWalEntry(
      chatId,
      sendDateInactive,
      contentInactive,
      makeCommittedEnvelope("ephemeral-turn-0", "ephemeral-swipe-0", contentInactive, 90, 4000),
      4000,
    );

    const hostMessages: HostMessageSnapshot[] = [
      {
        messageIndex: 0,
        role: "user",
        sendDate: sendDateActive,
        content: contentActive,
        activeSwipeIndex: 0,
        existingEnvelope: null,
      },
      {
        messageIndex: 2,
        role: "assistant",
        sendDate: sendDateActive,
        content: "Seraphina raises her staff, igniting a pale blue ward.",
        activeSwipeIndex: 1,
        existingEnvelope: null,
        swipes: [
          {
            content: contentInactive,
            sendDate: sendDateInactive,
            existingEnvelope: null,
          },
          {
            content: "Seraphina raises her staff, igniting a pale blue ward.",
            sendDate: sendDateActive,
            existingEnvelope: null,
          },
        ],
      },
    ];

    const resActive = matchWalEntryForRecovery(walActive, chatId, hostMessages);
    expect(resActive.action).toBe("recover");
    if (resActive.action === "recover") {
      expect(resActive.messageIndex).toBe(2);
      expect(resActive.matchedSwipeIndex).toBe(1);
      expect(resActive.matchedVia).toBe("active");
    }

    const resSwipeScan = matchWalEntryForRecovery(walInactive, chatId, hostMessages);
    expect(resSwipeScan.action).toBe("recover");
    if (resSwipeScan.action === "recover") {
      expect(resSwipeScan.messageIndex).toBe(2);
      expect(resSwipeScan.matchedSwipeIndex).toBe(0);
      expect(resSwipeScan.matchedVia).toBe("swipe_scan");
    }
  });

  it("discards WAL when floor was deleted (no zombie resurrection), chatId differs, or persisted state is newer/equal", () => {
    const deletedContent = "Deleted assistant reply";
    const deletedDate = "2026-12-12T05:18:00.000Z";
    const walForDeleted = createWalEntry(
      chatId,
      deletedDate,
      deletedContent,
      makeCommittedEnvelope("t-del", "s-del", deletedContent, 66, 6000),
      6000,
    );

    // Only a user floor with identical text/date remains — assistant floor was deleted!
    const afterDeleteMessages: HostMessageSnapshot[] = [
      {
        messageIndex: 0,
        role: "user",
        sendDate: deletedDate,
        content: deletedContent,
        activeSwipeIndex: 0,
        existingEnvelope: null,
      },
    ];

    const deletedDecision = matchWalEntryForRecovery(walForDeleted, chatId, afterDeleteMessages);
    expect(deletedDecision.action).toBe("discard");
    if (deletedDecision.action === "discard") {
      expect(deletedDecision.reason).toBe("NO_MATCHING_ASSISTANT_FLOOR");
    }

    // Wrong chatId -> discard.
    const wrongChatDecision = matchWalEntryForRecovery(
      walForDeleted,
      "OtherChar - 2026",
      afterDeleteMessages,
    );
    expect(wrongChatDecision.action).toBe("discard");
    if (wrongChatDecision.action === "discard") {
      expect(wrongChatDecision.reason).toBe("CHAT_ID_MISMATCH");
    }

    // Existing slot has newer or equal updatedAtMs -> discard; strictly older -> recover.
    const existingSame = makeCommittedEnvelope("t-live", "s-live", deletedContent, 70, 6000);
    const existingOlder = makeCommittedEnvelope("t-live", "s-live", deletedContent, 70, 5999);

    const sameTimestampMsgs: HostMessageSnapshot[] = [
      {
        messageIndex: 2,
        role: "assistant",
        sendDate: deletedDate,
        content: deletedContent,
        activeSwipeIndex: 0,
        existingEnvelope: existingSame,
      },
    ];
    const sameDecision = matchWalEntryForRecovery(walForDeleted, chatId, sameTimestampMsgs);
    expect(sameDecision.action).toBe("discard");
    if (sameDecision.action === "discard") {
      expect(sameDecision.reason).toBe("EXISTING_STATE_NEWER_OR_EQUAL");
    }

    const olderTimestampMsgs: HostMessageSnapshot[] = [
      {
        messageIndex: 2,
        role: "assistant",
        sendDate: deletedDate,
        content: deletedContent,
        activeSwipeIndex: 0,
        existingEnvelope: existingOlder,
      },
    ];
    const batchPlan = planWalRecovery(
      [
        createWalEntry(
          chatId,
          deletedDate,
          deletedContent,
          makeCommittedEnvelope("t", "s", deletedContent, 65, 6000),
          6000,
        ),
        createWalEntry(
          chatId,
          deletedDate,
          deletedContent,
          makeCommittedEnvelope("t", "s", deletedContent, 64, 6500),
          6500,
        ),
      ],
      chatId,
      olderTimestampMsgs,
    );
    expect(batchPlan.recoveries).toHaveLength(1);
    expect(batchPlan.recoveries[0]?.entry.envelope.meta.updatedAtMs).toBe(6500);
    expect(batchPlan.discards).toHaveLength(1);
  });
});
