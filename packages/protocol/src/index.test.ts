import { describe, it, expect } from "vitest";
import {
  utf8ByteLength,
  createLogicalAbortController,
  SNAPSHOT_WARN_BYTES,
  SNAPSHOT_MAX_BYTES,
  DEFAULT_PLUGIN_CIRCUIT_BREAKER_THRESHOLD,
  DEFAULT_SWIPE_DEBOUNCE_MS,
  DEFAULT_WAL_MAX_ENTRIES_PER_CHAT,
  DEFAULT_WAL_LOCALSTORAGE_LRU_CAP,
  MAX_DOMAIN_EVENT_HOPS,
  CLOCK_TICK_EVENT_TYPE,
  DEFAULT_MODULE_ORDER,
  CUSTOM_VIEW_SOCKET_VERSION,
  isColdBlobRef,
} from "./index.js";

describe("@mvu/protocol", () => {
  it("computes accurate UTF-8 byte lengths across ASCII, 2-byte, CJK, emoji, and unpaired surrogates", () => {
    expect(utf8ByteLength("")).toBe(0);
    expect(utf8ByteLength("hello")).toBe(5);
    expect(utf8ByteLength("éü")).toBe(new TextEncoder().encode("éü").length);
    expect(utf8ByteLength("你好世界")).toBe(12);
    expect(utf8ByteLength("🎲⚔️")).toBe(new TextEncoder().encode("🎲⚔️").length);
    expect(utf8ByteLength("HP: 100 / 角色名 🐉")).toBe(
      new TextEncoder().encode("HP: 100 / 角色名 🐉").length,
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

  it("exports V2 protocol constants and validates ColdBlobRef objects strictly", () => {
    expect(MAX_DOMAIN_EVENT_HOPS).toBe(8);
    expect(CLOCK_TICK_EVENT_TYPE).toBe("clock.tick");
    expect(DEFAULT_MODULE_ORDER).toBe(100);
    expect(CUSTOM_VIEW_SOCKET_VERSION).toBe(1);

    expect(
      isColdBlobRef({
        __coldBlob: true,
        hash: "sha256:abcdef012345",
        byteLength: 4096,
        mimeType: "application/json",
        label: "world-grid",
      }),
    ).toBe(true);

    expect(isColdBlobRef(null)).toBe(false);
    expect(isColdBlobRef([])).toBe(false);
    expect(
      isColdBlobRef({ __coldBlob: false, hash: "abc", byteLength: 10, mimeType: "text/plain" }),
    ).toBe(false);
    expect(
      isColdBlobRef({ __coldBlob: true, hash: "", byteLength: 10, mimeType: "text/plain" }),
    ).toBe(false);
    expect(
      isColdBlobRef({ __coldBlob: true, hash: "abc", byteLength: -1, mimeType: "text/plain" }),
    ).toBe(false);
    expect(
      isColdBlobRef({ __coldBlob: true, hash: "abc", byteLength: 1.5, mimeType: "text/plain" }),
    ).toBe(false);
    expect(isColdBlobRef({ __coldBlob: true, hash: "abc", byteLength: 10, mimeType: " " })).toBe(
      false,
    );
    expect(
      isColdBlobRef({
        __coldBlob: true,
        hash: "abc",
        byteLength: 10,
        mimeType: "text/plain",
        label: 123,
      }),
    ).toBe(false);
  });
});
