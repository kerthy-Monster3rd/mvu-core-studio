import { describe, it, expect } from "vitest";
import {
  utf8ByteLength,
  createLogicalAbortController,
  SNAPSHOT_WARN_BYTES,
  SNAPSHOT_MAX_BYTES,
  DEFAULT_PLUGIN_CIRCUIT_BREAKER_THRESHOLD,
  DEFAULT_SWIPE_DEBOUNCE_MS,
  DEFAULT_WAL_MAX_ENTRIES_PER_CHAT,
  DEFAULT_WAL_LOCALSTORAGE_LRU_CAP
} from "./index.js";

describe("@mvu/protocol", () => {
  it("computes accurate UTF-8 byte lengths across ASCII, 2-byte, CJK, emoji, and unpaired surrogates", () => {
    expect(utf8ByteLength("")).toBe(0);
    expect(utf8ByteLength("hello")).toBe(5);
    expect(utf8ByteLength("éü")).toBe(new TextEncoder().encode("éü").length);
    expect(utf8ByteLength("你好世界")).toBe(12);
    expect(utf8ByteLength("🎲⚔️")).toBe(new TextEncoder().encode("🎲⚔️").length);
    expect(utf8ByteLength("HP: 100 / 角色名 🐉")).toBe(
      new TextEncoder().encode("HP: 100 / 角色名 🐉").length
    );

    const loneHigh = String.fromCharCode(0xd800);
    const loneLow = String.fromCharCode(0xdc00);
    expect(utf8ByteLength(loneHigh)).toBe(3);
    expect(utf8ByteLength(loneLow)).toBe(3);
    expect(utf8ByteLength(`${loneHigh}A${loneLow}`)).toBe(7);
  });

  it("handles logical abort controller transitions, listener removal, and late subscribers", () => {
    const controller = createLogicalAbortController();
    let calls = 0;
    let removedCalls = 0;
    const onAbort = () => {
      calls++;
    };
    const onRemoved = () => {
      removedCalls++;
    };
    controller.signal.addEventListener("abort", onAbort);
    controller.signal.addEventListener("abort", onRemoved);
    controller.signal.removeEventListener("abort", onRemoved);
    expect(controller.signal.aborted).toBe(false);

    controller.abort("superseded");
    controller.abort("duplicate");
    expect(controller.signal.aborted).toBe(true);
    expect(controller.signal.reason).toBe("superseded");
    expect(calls).toBe(1);
    expect(removedCalls).toBe(0);

    let lateCalls = 0;
    controller.signal.addEventListener("abort", () => {
      lateCalls++;
    });
    expect(lateCalls).toBe(1);
  });

  it("exports V1 byte budget and M1 runtime default thresholds", () => {
    expect(SNAPSHOT_WARN_BYTES).toBe(8192);
    expect(SNAPSHOT_MAX_BYTES).toBe(16384);
    expect(DEFAULT_PLUGIN_CIRCUIT_BREAKER_THRESHOLD).toBe(3);
    expect(DEFAULT_SWIPE_DEBOUNCE_MS).toBe(600);
    expect(DEFAULT_WAL_MAX_ENTRIES_PER_CHAT).toBe(3);
    expect(DEFAULT_WAL_LOCALSTORAGE_LRU_CAP).toBe(6);
  });
});
