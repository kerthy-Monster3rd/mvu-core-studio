import { describe, it, expect } from "vitest";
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
});
