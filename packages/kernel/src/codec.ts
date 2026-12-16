import type {
  FloorStatus,
  SessionStateEnvelope,
  SnapshotEncodeResult,
  SnapshotStorageCodec,
  TurnMeta,
} from "@mvu/protocol";
import { SNAPSHOT_MAX_BYTES, SNAPSHOT_WARN_BYTES, utf8ByteLength } from "@mvu/protocol";
import { assertJsonSerializable, deepClonePlain, deepFreeze, isPlainObject } from "./safety.js";

export const FULL_SNAPSHOT_CODEC_ID = "mvu-full-snapshot-v1" as const;

function isFloorStatus(value: unknown): value is FloorStatus {
  return (
    value === "idle" ||
    value === "streaming" ||
    value === "syncing_state" ||
    value === "committed" ||
    value === "sync_failed" ||
    value === "stale"
  );
}

function parseSchemaVersions(raw: unknown): Record<string, number> | null {
  if (!isPlainObject(raw)) {
    return null;
  }
  const result: Record<string, number> = {};
  for (const key of Object.keys(raw)) {
    if (key.length === 0) {
      return null;
    }
    const ver = raw[key];
    if (typeof ver !== "number" || !Number.isInteger(ver) || ver < 1) {
      return null;
    }
    result[key] = ver;
  }
  return result;
}

function parseLogicalClock(raw: unknown): TurnMeta["logicalClock"] | null {
  if (!isPlainObject(raw)) {
    return null;
  }
  const turn = raw.turn;
  const elapsedHours = raw.elapsedHours;
  const elapsedMinutes = raw.elapsedMinutes;
  if (
    typeof turn !== "number" ||
    !Number.isInteger(turn) ||
    turn < 0 ||
    typeof elapsedHours !== "number" ||
    !Number.isFinite(elapsedHours) ||
    elapsedHours < 0 ||
    typeof elapsedMinutes !== "number" ||
    !Number.isFinite(elapsedMinutes) ||
    elapsedMinutes < 0
  ) {
    return null;
  }
  return { turn, elapsedHours, elapsedMinutes };
}

function parseTurnMeta(raw: unknown): TurnMeta | null {
  if (!isPlainObject(raw)) {
    return null;
  }
  const turnUid = raw.turnUid;
  const swipeUid = raw.swipeUid;
  const contentFingerprint = raw.contentFingerprint;
  const status = raw.status;
  const updatedAtMs = raw.updatedAtMs;
  const schemaVersions = parseSchemaVersions(raw.schemaVersions);

  if (
    typeof turnUid !== "string" ||
    turnUid.length === 0 ||
    typeof swipeUid !== "string" ||
    swipeUid.length === 0 ||
    typeof contentFingerprint !== "string" ||
    contentFingerprint.length === 0 ||
    !isFloorStatus(status) ||
    typeof updatedAtMs !== "number" ||
    !Number.isFinite(updatedAtMs) ||
    updatedAtMs < 0 ||
    schemaVersions === null
  ) {
    return null;
  }

  let activeRealmId: string | undefined;
  if (raw.activeRealmId !== undefined) {
    if (typeof raw.activeRealmId !== "string" || raw.activeRealmId.trim().length === 0) {
      return null;
    }
    activeRealmId = raw.activeRealmId;
  }

  let enabledModuleIds: readonly string[] | undefined;
  if (raw.enabledModuleIds !== undefined) {
    if (
      !Array.isArray(raw.enabledModuleIds) ||
      !raw.enabledModuleIds.every((id) => typeof id === "string" && id.trim().length > 0)
    ) {
      return null;
    }
    enabledModuleIds = [...raw.enabledModuleIds];
  }

  let logicalClock: TurnMeta["logicalClock"] | undefined;
  if (raw.logicalClock !== undefined) {
    const parsedClock = parseLogicalClock(raw.logicalClock);
    if (parsedClock === null) {
      return null;
    }
    logicalClock = parsedClock;
  }

  return {
    turnUid,
    swipeUid,
    contentFingerprint,
    status,
    updatedAtMs,
    schemaVersions,
    ...(activeRealmId !== undefined ? { activeRealmId } : {}),
    ...(enabledModuleIds !== undefined ? { enabledModuleIds } : {}),
    ...(logicalClock !== undefined ? { logicalClock } : {}),
  };
}

function parseEnvelopeObject(raw: unknown): SessionStateEnvelope | null {
  if (!isPlainObject(raw)) {
    return null;
  }
  const meta = parseTurnMeta(raw.meta);
  if (meta === null) {
    return null;
  }
  const rawNamespaces = raw.namespaces;
  if (!isPlainObject(rawNamespaces)) {
    return null;
  }
  const serialCheck = assertJsonSerializable(rawNamespaces);
  if (!serialCheck.ok) {
    return null;
  }
  const clonedNamespaces: Record<string, unknown> = {};
  for (const pluginId of Object.keys(rawNamespaces)) {
    clonedNamespaces[pluginId] = deepClonePlain(rawNamespaces[pluginId]);
  }
  return deepFreeze({
    meta,
    namespaces: clonedNamespaces,
  });
}

export interface FullSnapshotCodecOptions {
  readonly warnBytes?: number;
  readonly maxBytes?: number;
}

/**
 * V1 default SnapshotStorageCodec:
 * Full per-assistant-floor snapshot with pure-TS utf8ByteLength() dual-threshold
 * budget enforcement (default 8 KB warn / 16 KB single-slot hard circuit break).
 */
export function createFullSnapshotCodec(options?: FullSnapshotCodecOptions): SnapshotStorageCodec {
  const warnBytes = options?.warnBytes ?? SNAPSHOT_WARN_BYTES;
  const maxBytes = options?.maxBytes ?? SNAPSHOT_MAX_BYTES;

  if (
    !Number.isFinite(warnBytes) ||
    warnBytes <= 0 ||
    !Number.isFinite(maxBytes) ||
    maxBytes < warnBytes
  ) {
    throw new RangeError("Invalid snapshot codec byte thresholds");
  }

  return {
    id: FULL_SNAPSHOT_CODEC_ID,

    encode(envelope: SessionStateEnvelope): SnapshotEncodeResult {
      const serialCheck = assertJsonSerializable(envelope);
      if (!serialCheck.ok) {
        return {
          ok: false,
          payload: "",
          byteLength: 0,
          warning: false,
          exceededHardLimit: false,
          reason: "NON_SERIALIZABLE",
          detail: `${serialCheck.path}: ${serialCheck.detail}`,
        };
      }

      const validated = parseEnvelopeObject(envelope);
      if (validated === null) {
        return {
          ok: false,
          payload: "",
          byteLength: 0,
          warning: false,
          exceededHardLimit: false,
          reason: "INVALID_ENVELOPE",
          detail: "Envelope failed structural validation",
        };
      }

      const payload = JSON.stringify(validated);
      const byteLength = utf8ByteLength(payload);

      if (byteLength > maxBytes) {
        return {
          ok: false,
          payload: "",
          byteLength,
          warning: true,
          exceededHardLimit: true,
          reason: "EXCEEDED_HARD_LIMIT",
          detail: `Snapshot size ${byteLength} bytes exceeds hard limit ${maxBytes} bytes`,
        };
      }

      return {
        ok: true,
        payload,
        byteLength,
        warning: byteLength > warnBytes,
        exceededHardLimit: false,
      };
    },

    decode(raw: unknown): SessionStateEnvelope | null {
      if (typeof raw === "string") {
        if (raw.trim().length === 0) {
          return null;
        }
        try {
          const parsed: unknown = JSON.parse(raw);
          return parseEnvelopeObject(parsed);
        } catch {
          return null;
        }
      }
      return parseEnvelopeObject(raw);
    },
  };
}
