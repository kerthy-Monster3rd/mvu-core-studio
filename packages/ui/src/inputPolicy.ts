export interface EnterKeyPolicyInput {
  readonly key: string;
  readonly shiftKey: boolean;
  readonly isComposing: boolean;
  readonly keyCode: number;
  readonly isCoarsePointer: boolean;
  readonly externalKeyboardEnterSend: boolean;
}

/**
 * Touch devices (pointer: coarse) insert a newline on Enter unless external-keyboard send is enabled.
 * Desktop submits on Enter only when Shift is not held and IME composition is inactive.
 */
export function shouldSubmitOnEnter(input: EnterKeyPolicyInput): boolean {
  if (input.key !== "Enter" || input.shiftKey) {
    return false;
  }
  if (input.isComposing || input.keyCode === 229) {
    return false;
  }
  if (input.isCoarsePointer && !input.externalKeyboardEnterSend) {
    return false;
  }
  return true;
}

export function detectCoarsePointer(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(pointer: coarse)").matches;
}
