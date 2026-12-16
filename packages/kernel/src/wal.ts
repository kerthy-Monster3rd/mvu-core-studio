import type {
  HostMessageSnapshot,
  SessionStateEnvelope,
  SnapshotStorageCodec,
  WalEntry,
  WalRecoveryDecision,
} from "@mvu/protocol";
import { DEFAULT_WAL_LOCALSTORAGE_LRU_CAP, DEFAULT_WAL_MAX_ENTRIES_PER_CHAT } from "@mvu/protocol";
import { createFullSnapshotCodec } from "./codec.js";
import { computeContentFingerprint } from "./hash.js";

/**
 * Creates a normalized WAL entry anchored strictly to host-persisted native fields
 * (chatId, sendDate, normalizedContentFingerprint) rather than unpersisted UIDs.
 */
export function createWalEntry(
  chatId: string,
  sendDate: string,
  content: string,
  envelope: SessionStateEnvelope,
  savedAtMs: number,
): WalEntry {
  return {
    chatId,
    sendDate,
    normalizedContentFingerprint: computeContentFingerprint(content),
    envelope,
    savedAtMs,
  };
}

/**
 * Retains up to `maxPerChat` (default 3) most recent WAL entries per chatId,
 * preserving entries belonging to other chats.
 */
export function appendWalEntry(
  entries: readonly WalEntry[],
  nextEntry: WalEntry,
  maxPerChat = DEFAULT_WAL_MAX_ENTRIES_PER_CHAT,
): readonly WalEntry[] {
  const cap = Math.max(1, Math.floor(maxPerChat));
  const otherChats = entries.filter((item) => item.chatId !== nextEntry.chatId);
  const sameChat = entries
    .filter((item) => item.chatId === nextEntry.chatId)
    .concat(nextEntry)
    .sort((a, b) => a.savedAtMs - b.savedAtMs);

  const boundedSameChat = sameChat.slice(-cap);
  return [...otherChats, ...boundedSameChat];
}

/**
 * Retains up to `maxGlobalCap` (default 6) most recent WAL entries globally
 * (LRU cap for localStorage fallback per GEMINI.md §5).
 */
export function appendWalEntryWithGlobalLruCap(
  entries: readonly WalEntry[],
  nextEntry: WalEntry,
  maxGlobalCap = DEFAULT_WAL_LOCALSTORAGE_LRU_CAP,
  maxPerChat = DEFAULT_WAL_MAX_ENTRIES_PER_CHAT,
): readonly WalEntry[] {
  const perChatBounded = appendWalEntry(entries, nextEntry, maxPerChat);
  const globalCap = Math.max(1, Math.floor(maxGlobalCap));
  const sorted = [...perChatBounded].sort((a, b) => a.savedAtMs - b.savedAtMs);
  return sorted.slice(-globalCap);
}

function isEnvelopeStrictlyOlder(
  existing: SessionStateEnvelope | null,
  candidate: SessionStateEnvelope,
): boolean {
  if (existing === null) {
    return true;
  }
  return existing.meta.updatedAtMs < candidate.meta.updatedAtMs;
}

/**
 * Matches a single WAL entry against host-persisted chat messages on reopen
 * per CONTRACTS.md §4:
 * 1. Same chatId;
 * 2. Valid committed envelope;
 * 3. Existing non-user (assistant) floor whose native send_date AND normalized
 *    content fingerprint match (checking active swipe first, then scanning
 *    swipes[] with per-swipe sendDate per M0 Probe (c));
 * 4. Target slot is empty or strictly older (updatedAtMs < entry.envelope.meta.updatedAtMs).
 *
 * NEVER relies on unpersisted extension-generated turnUid/swipeUid, and discards
 * orphaned WAL entries when the floor has been deleted (preventing zombie resurrection).
 */
export function matchWalEntryForRecovery(
  entry: WalEntry,
  activeChatId: string,
  messages: readonly HostMessageSnapshot[],
  codec?: SnapshotStorageCodec,
): WalRecoveryDecision {
  if (entry.chatId !== activeChatId) {
    return {
      action: "discard",
      reason: "CHAT_ID_MISMATCH",
      entry,
    };
  }

  const activeCodec = codec ?? createFullSnapshotCodec();
  const decoded = activeCodec.decode(entry.envelope);
  if (decoded === null || decoded.meta.status !== "committed") {
    return {
      action: "discard",
      reason: "INVALID_ENVELOPE",
      entry,
    };
  }

  let matchedMessageIndex = -1;
  let matchedSwipeIndex = -1;
  let matchedVia: "active" | "swipe_scan" = "active";
  let targetExisting: SessionStateEnvelope | null = null;

  for (const msg of messages) {
    // Only non-user assistant floors can hold Layer 2 state envelopes.
    if (msg.role !== "assistant") {
      continue;
    }

    // Step A: Prefer active swipe comparison first.
    const activeSwipe =
      msg.swipes && msg.activeSwipeIndex >= 0 && msg.activeSwipeIndex < msg.swipes.length
        ? msg.swipes[msg.activeSwipeIndex]
        : undefined;
    const activeSendDate = activeSwipe?.sendDate ?? msg.sendDate;
    const activeContent = activeSwipe?.content ?? msg.content;
    const activeFingerprint = computeContentFingerprint(activeContent);

    if (
      activeSendDate === entry.sendDate &&
      activeFingerprint === entry.normalizedContentFingerprint
    ) {
      matchedMessageIndex = msg.messageIndex;
      matchedSwipeIndex = msg.activeSwipeIndex;
      matchedVia = "active";
      targetExisting = activeSwipe ? activeSwipe.existingEnvelope : msg.existingEnvelope;
      break;
    }

    // Step B: Fallback to scanning all swipes[] with independent send_date per Probe (c).
    if (msg.swipes && msg.swipes.length > 0) {
      for (let i = 0; i < msg.swipes.length; i++) {
        if (i === msg.activeSwipeIndex) {
          continue;
        }
        const swipe = msg.swipes[i];
        if (!swipe) {
          continue;
        }
        const swipeSendDate = swipe.sendDate ?? msg.sendDate;
        const swipeFingerprint = computeContentFingerprint(swipe.content);
        if (
          swipeSendDate === entry.sendDate &&
          swipeFingerprint === entry.normalizedContentFingerprint
        ) {
          matchedMessageIndex = msg.messageIndex;
          matchedSwipeIndex = i;
          matchedVia = "swipe_scan";
          targetExisting = swipe.existingEnvelope;
          break;
        }
      }
      if (matchedMessageIndex >= 0) {
        break;
      }
    }
  }

  if (matchedMessageIndex < 0) {
    return {
      action: "discard",
      reason: "NO_MATCHING_ASSISTANT_FLOOR",
      entry,
    };
  }

  if (!isEnvelopeStrictlyOlder(targetExisting, decoded)) {
    return {
      action: "discard",
      reason: "EXISTING_STATE_NEWER_OR_EQUAL",
      entry,
    };
  }

  return {
    action: "recover",
    messageIndex: matchedMessageIndex,
    matchedSwipeIndex,
    matchedVia,
    entry,
  };
}

export interface WalRecoveryPlan {
  readonly recoveries: readonly Extract<WalRecoveryDecision, { readonly action: "recover" }>[];
  readonly discards: readonly Extract<WalRecoveryDecision, { readonly action: "discard" }>[];
}

/**
 * Evaluates a batch of WAL entries and deduplicates multiple candidates targeting
 * the same (messageIndex, matchedSwipeIndex) slot by keeping only the newest one.
 */
export function planWalRecovery(
  entries: readonly WalEntry[],
  activeChatId: string,
  messages: readonly HostMessageSnapshot[],
  codec?: SnapshotStorageCodec,
): WalRecoveryPlan {
  const activeCodec = codec ?? createFullSnapshotCodec();
  const discards: Extract<WalRecoveryDecision, { readonly action: "discard" }>[] = [];
  const winners = new Map<string, Extract<WalRecoveryDecision, { readonly action: "recover" }>>();

  for (const entry of entries) {
    const decision = matchWalEntryForRecovery(entry, activeChatId, messages, activeCodec);
    if (decision.action === "discard") {
      discards.push(decision);
      continue;
    }

    const slotKey = `${decision.messageIndex}:${decision.matchedSwipeIndex}`;
    const existingWinner = winners.get(slotKey);
    if (!existingWinner) {
      winners.set(slotKey, decision);
    } else if (
      decision.entry.envelope.meta.updatedAtMs > existingWinner.entry.envelope.meta.updatedAtMs
    ) {
      discards.push({
        action: "discard",
        reason: "EXISTING_STATE_NEWER_OR_EQUAL",
        entry: existingWinner.entry,
      });
      winners.set(slotKey, decision);
    } else {
      discards.push({
        action: "discard",
        reason: "EXISTING_STATE_NEWER_OR_EQUAL",
        entry: decision.entry,
      });
    }
  }

  return {
    recoveries: [...winners.values()],
    discards,
  };
}
