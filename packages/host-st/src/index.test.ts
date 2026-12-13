import { describe, it, expect } from "vitest";
import type { SessionStateEnvelope } from "@mvu/protocol";
import { computeContentFingerprint, createWalEntry } from "@mvu/kernel";
import { createHostStRuntime, createNativeAbortControllerAdapter } from "./index.js";
import type { StContext } from "./index.js";

describe("@mvu/host-st", () => {
  it("guards dryRun, quiet, and reentrancy calls and clears extension prompt on CHAT_CHANGED and dispose", async () => {
    const handlers = new Map<string, Array<(...args: unknown[]) => void>>();
    const promptCalls: Array<{ key: string; value: string }> = [];

    const ctx: StContext = {
      eventTypes: {
        GENERATION_STARTED: "generation_started",
        CHAT_CHANGED: "chat_id_changed"
      },
      eventSource: {
        on(event, listener) {
          const list = handlers.get(event) ?? [];
          list.push(listener);
          handlers.set(event, list);
        },
        removeListener(event, listener) {
          const list = handlers.get(event) ?? [];
          handlers.set(
            event,
            list.filter(fn => fn !== listener)
          );
        }
      },
      setExtensionPrompt(key, value) {
        promptCalls.push({ key, value });
      }
    };

    const emit = (event: string, ...args: unknown[]) => {
      for (const fn of handlers.get(event) ?? []) {
        fn(...args);
      }
    };

    const runtime = createHostStRuntime(ctx);
    runtime.setPromptContext("ACTIVE_STATE");
    emit("generation_started", "normal", {}, true);
    emit("generation_started", "quiet", {}, false);
    await runtime.runWithQuietReentrancyGuard(async () => {
      emit("generation_started", "normal", {}, false);
    });
    emit("generation_started", "normal", {}, false);

    const records = runtime.getRecordedGenerations();
    expect(records.map(r => r.skippedByGuard)).toEqual([true, true, true, false]);

    emit("chat_id_changed", "chat-2");
    expect(promptCalls.at(-1)).toEqual({ key: "mvu_core_studio", value: "" });

    runtime.dispose();
    expect(promptCalls.at(-1)).toEqual({ key: "mvu_core_studio", value: "" });
  });

  it("bridges native AbortController cleanly", () => {
    const ctrl = createNativeAbortControllerAdapter();
    let aborted = false;
    ctrl.signal.addEventListener("abort", () => {
      aborted = true;
    });
    ctrl.abort("cancel");
    expect(ctrl.signal.aborted).toBe(true);
    expect(aborted).toBe(true);
  });

  it("recovers matching WAL entries and discards deleted floors on chat reopen", async () => {
    const runtime = createHostStRuntime({});
    const env: SessionStateEnvelope = {
      meta: {
        turnUid: "turn_wal_1",
        swipeUid: "swipe_wal_1_0",
        contentFingerprint: computeContentFingerprint("Saved battle outcome"),
        status: "committed",
        updatedAtMs: 5000,
        schemaVersions: { "core-stats-ref": 2 }
      },
      namespaces: { "core-stats-ref": { hp: 72 } }
    };

    await runtime.walStore.append(
      createWalEntry(
        "st-chat-1",
        "2026-12-13T10:00:00Z",
        "Saved battle outcome",
        env,
        5000
      )
    );

    const plan = await runtime.recoverChatWal("st-chat-1", [
      {
        messageIndex: 1,
        role: "assistant",
        sendDate: "2026-12-13T10:00:00Z",
        content: "Saved battle outcome",
        activeSwipeIndex: 0,
        existingEnvelope: null
      }
    ]);
    expect(plan.recoveries).toHaveLength(1);
    expect(plan.recoveries[0]?.messageIndex).toBe(1);

    // Deleted floor must not be resurrected
    const deletedPlan = await runtime.recoverChatWal("st-chat-1", []);
    expect(deletedPlan.recoveries).toHaveLength(0);
    expect(deletedPlan.discards).toHaveLength(1);

    // M4: Pure-data card/worldbook import and zero cross-chat world leakage
    const imported = runtime.loadWorldDomain(
      { spec: "chara_card_v2", data: { name: "Lyra", scenario: "Citadel" } },
      { name: "Citadel Book", entries: [{ uid: "c1", keys: ["citadel"], comment: "Citadel", content: "High walls.", enabled: true, order: 1 }] }
    );
    expect(imported.loreEntries).toHaveLength(1);
    expect(runtime.getWorldDomain().worldId).toBe(imported.worldId);

    runtime.dispose();
  });
});
