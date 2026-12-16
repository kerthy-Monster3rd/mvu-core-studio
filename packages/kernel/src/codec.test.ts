import { describe, it, expect } from "vitest";
import type { SessionStateEnvelope } from "@mvu/protocol";
import { SNAPSHOT_MAX_BYTES, SNAPSHOT_WARN_BYTES, utf8ByteLength } from "@mvu/protocol";
import {
  FULL_SNAPSHOT_CODEC_ID,
  computeContentFingerprint,
  createFullSnapshotCodec,
} from "./index.js";

function makeEnvelopeWithBlob(blob: string): SessionStateEnvelope {
  return {
    meta: {
      turnUid: "turn-codec-1",
      swipeUid: "swipe-codec-0",
      contentFingerprint: computeContentFingerprint("story content"),
      status: "committed",
      updatedAtMs: 1700000000000,
      schemaVersions: { "core-stats-ref": 1 },
    },
    namespaces: {
      "core-stats-ref": {
        hp: 88,
        note: blob,
      },
    },
  };
}

describe("@mvu/kernel SnapshotStorageCodec (V1 full snapshot)", () => {
  const codec = createFullSnapshotCodec();

  it("round-trips valid snapshots cleanly and returns deep-frozen decoded envelopes", () => {
    expect(codec.id).toBe(FULL_SNAPSHOT_CODEC_ID);
    const envelope = makeEnvelopeWithBlob("携带火把与铁剑 🐉");
    const encoded = codec.encode(envelope);

    expect(encoded.ok).toBe(true);
    expect(encoded.warning).toBe(false);
    expect(encoded.exceededHardLimit).toBe(false);
    expect(encoded.byteLength).toBe(utf8ByteLength(encoded.payload));
    expect(encoded.byteLength).toBe(new TextEncoder().encode(encoded.payload).length);

    const decoded = codec.decode(encoded.payload);
    expect(decoded).toEqual(envelope);
    expect(decoded).not.toBeNull();
    expect(Object.isFrozen(decoded)).toBe(true);
    expect(Object.isFrozen(decoded?.meta)).toBe(true);
    expect(Object.isFrozen(decoded?.namespaces)).toBe(true);
  });

  it("emits warning above 8 KB while allowing encode up to 16 KB exact boundary", () => {
    const emptyBaseBytes = codec.encode(makeEnvelopeWithBlob("")).byteLength;

    const exactWarnLen = SNAPSHOT_WARN_BYTES - emptyBaseBytes;
    const atWarn = codec.encode(makeEnvelopeWithBlob("a".repeat(exactWarnLen)));
    expect(atWarn.ok).toBe(true);
    expect(atWarn.byteLength).toBe(SNAPSHOT_WARN_BYTES);
    expect(atWarn.warning).toBe(false);
    expect(atWarn.exceededHardLimit).toBe(false);

    const overWarn = codec.encode(makeEnvelopeWithBlob("a".repeat(exactWarnLen + 1)));
    expect(overWarn.ok).toBe(true);
    expect(overWarn.byteLength).toBe(SNAPSHOT_WARN_BYTES + 1);
    expect(overWarn.warning).toBe(true);
    expect(overWarn.exceededHardLimit).toBe(false);

    const exactMaxLen = SNAPSHOT_MAX_BYTES - emptyBaseBytes;
    const atMax = codec.encode(makeEnvelopeWithBlob("a".repeat(exactMaxLen)));
    expect(atMax.ok).toBe(true);
    expect(atMax.byteLength).toBe(SNAPSHOT_MAX_BYTES);
    expect(atMax.warning).toBe(true);
    expect(atMax.exceededHardLimit).toBe(false);
  });

  it("circuit-breaks and blocks persistence when UTF-8 byte length exceeds 16 KB", () => {
    const emptyBaseBytes = codec.encode(makeEnvelopeWithBlob("")).byteLength;
    const overMaxLen = SNAPSHOT_MAX_BYTES - emptyBaseBytes + 1;
    const overMax = codec.encode(makeEnvelopeWithBlob("a".repeat(overMaxLen)));

    expect(overMax.ok).toBe(false);
    expect(overMax.payload).toBe("");
    expect(overMax.byteLength).toBe(SNAPSHOT_MAX_BYTES + 1);
    expect(overMax.warning).toBe(true);
    expect(overMax.exceededHardLimit).toBe(true);
    expect(overMax.reason).toBe("EXCEEDED_HARD_LIMIT");

    // Multi-byte CJK string shorter than 16384 chars still triggers UTF-8 byte cap.
    const cjkOver = codec.encode(makeEnvelopeWithBlob("龙".repeat(6000)));
    expect(cjkOver.ok).toBe(false);
    expect(cjkOver.byteLength).toBeGreaterThan(SNAPSHOT_MAX_BYTES);
    expect(cjkOver.exceededHardLimit).toBe(true);
  });

  it("rejects non-serializable payloads on encode and malformed payloads on decode", () => {
    const badEnvelope: SessionStateEnvelope = {
      meta: {
        turnUid: "t1",
        swipeUid: "s1",
        contentFingerprint: "abcd1234",
        status: "committed",
        updatedAtMs: 100,
        schemaVersions: { p: 1 },
      },
      namespaces: { p: { hp: Number.NaN } },
    };
    const encoded = codec.encode(badEnvelope);
    expect(encoded.ok).toBe(false);
    expect(encoded.reason).toBe("NON_SERIALIZABLE");

    expect(codec.decode("")).toBeNull();
    expect(codec.decode("{not-json")).toBeNull();
    expect(codec.decode({ meta: { turnUid: "" }, namespaces: {} })).toBeNull();
    expect(
      codec.decode({
        meta: {
          turnUid: "t1",
          swipeUid: "s1",
          contentFingerprint: "abc",
          status: "unknown_status",
          updatedAtMs: 100,
          schemaVersions: { p: 1 },
        },
        namespaces: {},
      }),
    ).toBeNull();
  });
});
