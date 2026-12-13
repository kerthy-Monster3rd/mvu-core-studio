import { describe, it, expect } from "vitest";
import type { SessionStateEnvelope } from "@mvu/protocol";
import { createFullSnapshotCodec, createWalEntry, computeContentFingerprint } from "@mvu/kernel";
import {
  SAFE_MARKDOWN_LRU_CAP,
  shouldSubmitOnEnter,
  isSafeExternalUrl,
  parseSafeMarkdown,
  createSafeMarkdownCache,
  createBrowserWalStore
} from "./index.js";

describe("@mvu/ui inputPolicy", () => {
  it("prevents accidental Enter submission on touch (pointer: coarse) devices unless externalKeyboardEnterSend is enabled", () => {
    expect(
      shouldSubmitOnEnter({
        key: "Enter",
        shiftKey: false,
        isComposing: false,
        keyCode: 13,
        isCoarsePointer: true,
        externalKeyboardEnterSend: false
      })
    ).toBe(false);

    expect(
      shouldSubmitOnEnter({
        key: "Enter",
        shiftKey: false,
        isComposing: false,
        keyCode: 13,
        isCoarsePointer: true,
        externalKeyboardEnterSend: true
      })
    ).toBe(true);
  });

  it("submits on desktop Enter only when IME is not composing", () => {
    expect(
      shouldSubmitOnEnter({
        key: "Enter",
        shiftKey: false,
        isComposing: false,
        keyCode: 13,
        isCoarsePointer: false,
        externalKeyboardEnterSend: false
      })
    ).toBe(true);

    expect(
      shouldSubmitOnEnter({
        key: "Enter",
        shiftKey: false,
        isComposing: true,
        keyCode: 13,
        isCoarsePointer: false,
        externalKeyboardEnterSend: false
      })
    ).toBe(false);

    expect(
      shouldSubmitOnEnter({
        key: "Enter",
        shiftKey: false,
        isComposing: false,
        keyCode: 229,
        isCoarsePointer: false,
        externalKeyboardEnterSend: false
      })
    ).toBe(false);
  });
});

describe("@mvu/ui safeMarkdown", () => {
  it("validates external URLs strictly with single-arg new URL and allows only http/https", () => {
    expect(isSafeExternalUrl("https://example.com/path?a=1")).toBe("https://example.com/path?a=1");
    expect(isSafeExternalUrl("http://example.com")).toBe("http://example.com/");
    expect(isSafeExternalUrl("javascript:alert(1)")).toBeNull();
    expect(isSafeExternalUrl("data:text/html,<script>alert(1)</script>")).toBeNull();
    expect(isSafeExternalUrl("/relative/path")).toBeNull();
    expect(isSafeExternalUrl("not a url")).toBeNull();
  });

  it("parses restricted Markdown safely and downgrades unsafe links to plain text", () => {
    const md = [
      "# Chapter 1",
      "> A **bold** *whisper* with `code`.",
      "- [Safe](https://example.com) and [Evil](javascript:alert(1))",
      "```json",
      "{\"ok\":true}",
      "```"
    ].join("\n");

    const blocks = parseSafeMarkdown(md);
    expect(blocks.map(b => b.kind)).toEqual(["heading", "blockquote", "list", "code_block"]);

    const listBlock = blocks[2];
    expect(listBlock?.kind).toBe("list");
    if (listBlock && listBlock.kind === "list") {
      const item0 = listBlock.items[0] ?? [];
      const links = item0.filter(n => n.kind === "link");
      expect(links).toHaveLength(1);
      expect(links[0]?.kind === "link" ? links[0].href : "").toBe("https://example.com/");
    }
  });

  it("enforces bounded LRU-60 cache eviction and handles 300-turn stress smoothly", () => {
    const cache = createSafeMarkdownCache(SAFE_MARKDOWN_LRU_CAP);
    const codec = createFullSnapshotCodec();

    for (let i = 0; i < 300; i++) {
      cache.parse(`## Turn ${i}\nHero strikes for **${i}** damage with \`blade\`.`);
      const env: SessionStateEnvelope = {
        meta: {
          turnUid: `turn_${i}`,
          swipeUid: `swipe_${i}_0`,
          contentFingerprint: computeContentFingerprint(`Turn ${i}`),
          status: "committed",
          updatedAtMs: 1_000 + i,
          schemaVersions: { "core-stats-ref": 2 }
        },
        namespaces: {
          "core-stats-ref": {
            hp: Math.max(1, 100 - (i % 50)),
            maxHp: 100,
            gold: i * 10
          }
        }
      };
      const encoded = codec.encode(env);
      expect(encoded.ok).toBe(true);
    }

    expect(cache.size()).toBe(SAFE_MARKDOWN_LRU_CAP);
    cache.clear();
    expect(cache.size()).toBe(0);
  });
});

describe("@mvu/ui walStore", () => {
  it("persists latest 3 entries per chat, recovers matching floor, and discards deleted floors", async () => {
    const store = createBrowserWalStore({ forceLocalStorageFallback: true });
    const makeEnvelope = (turnUid: string, updatedAtMs: number): SessionStateEnvelope => ({
      meta: {
        turnUid,
        swipeUid: `swipe_${turnUid}_0`,
        contentFingerprint: computeContentFingerprint(`story ${turnUid}`),
        status: "committed",
        updatedAtMs,
        schemaVersions: { "core-stats-ref": 2 }
      },
      namespaces: { "core-stats-ref": { hp: 80 } }
    });

    for (let i = 1; i <= 4; i++) {
      const entry = createWalEntry(
        "chat-m3",
        `2026-12-13T00:00:0${i}Z`,
        `story turn_${i}`,
        makeEnvelope(`turn_${i}`, 1000 * i),
        1000 * i
      );
      await store.append(entry);
    }

    const stored = await store.listForChat("chat-m3");
    expect(stored).toHaveLength(3);

    // Recover turn_4 (present in host messages) while turn_2 & turn_3 were deleted
    const plan = await store.recoverForChat("chat-m3", [
      {
        messageIndex: 0,
        role: "assistant",
        sendDate: "2026-12-13T00:00:04Z",
        content: "story turn_4",
        activeSwipeIndex: 0,
        existingEnvelope: null
      }
    ]);

    expect(plan.recoveries).toHaveLength(1);
    expect(plan.recoveries[0]?.entry.envelope.meta.turnUid).toBe("turn_4");
    expect(plan.discards).toHaveLength(2);
    store.dispose();
  });
});
