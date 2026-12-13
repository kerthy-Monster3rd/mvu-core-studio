/**
 * Pure TS deterministic 32-bit FNV-1a hash (zero DOM / crypto dependency).
 */
export function fnv1a32(input: string, seed = 0x811c9dc5): number {
  let hash = seed >>> 0;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

export function fnv1aHex(input: string, seed = 0x811c9dc5): string {
  return fnv1a32(input, seed).toString(16).padStart(8, "0");
}

/**
 * Normalizes message text prior to fingerprinting so CRLF/LF and outer
 * whitespace differences do not break WAL matching or dirty checks.
 */
export function normalizeContentForFingerprint(content: string): string {
  return content.replace(/\r\n?/g, "\n").trim();
}

/**
 * Computes a deterministic 64-bit-width (16 hex chars) fingerprint using two
 * independent FNV-1a passes over normalized content.
 */
export function computeContentFingerprint(content: string): string {
  const normalized = normalizeContentForFingerprint(content);
  const hi = fnv1aHex(normalized, 0x811c9dc5);
  const lo = fnv1aHex(`\u001f${normalized.length}\u001f${normalized}`, 0x9e3779b9);
  return `${hi}${lo}`;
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
 * Derives a deterministic PRNG strictly from immutable turnUid + swipeUid
 * (never from collapsible floorIndex or numeric swipeId).
 */
export function createTurnPrng(
  turnUid: string,
  swipeUid: string,
  salt = "mvu-turn-prng-v1"
): () => number {
  const seed = fnv1a32(`${salt}\u001f${turnUid}\u001f${swipeUid}`);
  return createMulberry32(seed);
}

/**
 * Pure TS deterministic UID helper for zero-DOM kernel and replay tests.
 */
export function createDeterministicUid(
  prefix: string,
  seedInput: string,
  counter = 0
): string {
  const safePrefix = prefix.replace(/[^a-zA-Z0-9_-]/g, "") || "uid";
  const digest = computeContentFingerprint(`${safePrefix}:${counter}:${seedInput}`);
  return `${safePrefix}-${digest}`;
}
