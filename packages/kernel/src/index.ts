import type {
  BeforeGenerateEvent,
  FloorRecord,
  GenerateMode,
  SessionStateEnvelope
} from "@mvu/protocol";

/**
 * Pure TS deterministic 32-bit FNV-1a hash (zero DOM / crypto dependency).
 */
export function fnv1a32(input: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function fnv1aHex(input: string): string {
  return fnv1a32(input).toString(16).padStart(8, "0");
}

/**
 * Pure TS deterministic Mulberry32 PRNG.
 */
export function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Guard required on the first line of host onBeforeGenerate handlers.
 */
export function shouldSkipBeforeGenerate(event: BeforeGenerateEvent): boolean {
  return (
    event.dryRun ||
    event.rawType === "quiet" ||
    event.quietReentrancyDepth > 0
  );
}

export interface AncestorLookupResult {
  readonly mode: GenerateMode;
  readonly ancestorFloor: FloorRecord | null;
  readonly ancestorState: SessionStateEnvelope | null;
  readonly shouldWriteBack: boolean;
}

/**
 * 5-mode ancestor AI snapshot lookup per CONTRACTS.md §3.2.
 * Prevents future-state leakage across swipe/regenerate/continue and skips failed/user floors.
 */
export function findAncestorCommittedFloor(
  floors: readonly FloorRecord[],
  mode: GenerateMode,
  targetFloorIndex?: number
): AncestorLookupResult {
  let scanEnd = floors.length - 1;
  if (mode === "swipe" || mode === "regenerate" || mode === "continue") {
    if (typeof targetFloorIndex === "number") {
      scanEnd = Math.min(targetFloorIndex - 1, floors.length - 1);
    } else {
      let lastAssistantIdx = -1;
      for (let i = floors.length - 1; i >= 0; i--) {
        if (floors[i]?.role === "assistant") {
          lastAssistantIdx = i;
          break;
        }
      }
      scanEnd = lastAssistantIdx >= 0 ? lastAssistantIdx - 1 : floors.length - 1;
    }
  }

  let ancestorFloor: FloorRecord | null = null;
  for (let i = scanEnd; i >= 0; i--) {
    const floor = floors[i];
    if (floor && floor.role === "assistant" && floor.status === "committed" && floor.state !== null) {
      ancestorFloor = floor;
      break;
    }
  }

  return {
    mode,
    ancestorFloor,
    ancestorState: ancestorFloor ? ancestorFloor.state : null,
    shouldWriteBack: mode !== "impersonate"
  };
}
