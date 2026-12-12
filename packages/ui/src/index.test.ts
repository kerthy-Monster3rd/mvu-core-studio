import { describe, it, expect } from "vitest";
import { shouldSubmitOnEnter } from "./inputPolicy.js";

describe("@mvu/ui inputPolicy", () => {
  it("prevents accidental Enter submission on touch (pointer: coarse) devices", () => {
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
