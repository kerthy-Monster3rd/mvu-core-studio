import { describe, it, expect } from "vitest";
import {
  utf8ByteLength,
  createLogicalAbortController,
  SNAPSHOT_WARN_BYTES,
  SNAPSHOT_MAX_BYTES
} from "./index.js";

describe("@mvu/protocol", () => {
  it("computes accurate UTF-8 byte lengths across ASCII, CJK, and emoji", () => {
    expect(utf8ByteLength("")).toBe(0);
    expect(utf8ByteLength("hello")).toBe(5);
    expect(utf8ByteLength("你好世界")).toBe(12);
    expect(utf8ByteLength("🎲⚔️")).toBe(new TextEncoder().encode("🎲⚔️").length);
    expect(utf8ByteLength("HP: 100 / 角色名 🐉")).toBe(
      new TextEncoder().encode("HP: 100 / 角色名 🐉").length
    );
  });

  it("handles logical abort controller transitions idempotently", () => {
    const controller = createLogicalAbortController();
    let calls = 0;
    const onAbort = () => {
      calls++;
    };
    controller.signal.addEventListener("abort", onAbort);
    expect(controller.signal.aborted).toBe(false);

    controller.abort("superseded");
    controller.abort("duplicate");
    expect(controller.signal.aborted).toBe(true);
    expect(controller.signal.reason).toBe("superseded");
    expect(calls).toBe(1);
  });

  it("exports V1 byte budget thresholds", () => {
    expect(SNAPSHOT_WARN_BYTES).toBe(8192);
    expect(SNAPSHOT_MAX_BYTES).toBe(16384);
  });
});
