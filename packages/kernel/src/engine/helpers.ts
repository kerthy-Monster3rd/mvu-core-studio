import type {
  ActionFact,
  ActionFactInput,
  ClockTickPayload,
  LogicalClockState,
  PluginMutationOutput,
  StageCue,
  WorldDomainSnapshot,
} from "@mvu/protocol";
import { createDeterministicUid } from "../hash.js";
import { assertJsonSerializable, deepClonePlain, deepFreeze, isPlainObject } from "../safety.js";

export function errorToMessage(err: unknown): string {
  if (err instanceof Error) {
    return err.message || err.name;
  }
  return String(err);
}

export function advanceLogicalClock(
  clock: LogicalClockState,
  payload: Readonly<Record<string, unknown>>,
): LogicalClockState {
  const turnsDelta =
    typeof payload.turnsDelta === "number" && Number.isFinite(payload.turnsDelta)
      ? Math.max(0, Math.floor(payload.turnsDelta))
      : 0;
  const hoursDelta =
    typeof payload.hoursDelta === "number" && Number.isFinite(payload.hoursDelta)
      ? Math.max(0, Math.floor(payload.hoursDelta))
      : 0;
  const minutesDelta =
    typeof payload.minutesDelta === "number" && Number.isFinite(payload.minutesDelta)
      ? Math.max(0, Math.floor(payload.minutesDelta))
      : 0;

  const totalMinutes = clock.elapsedMinutes + minutesDelta;
  const extraHours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;

  return {
    turn: clock.turn + turnsDelta,
    elapsedHours: clock.elapsedHours + hoursDelta + extraHours,
    elapsedMinutes: remainingMinutes,
  };
}

export function isNonZeroClock(clock: LogicalClockState): boolean {
  return clock.turn > 0 || clock.elapsedHours > 0 || clock.elapsedMinutes > 0;
}

export function buildClockTickPayload(payload: ClockTickPayload): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  if (payload.turnsDelta !== undefined) out.turnsDelta = payload.turnsDelta;
  if (payload.hoursDelta !== undefined) out.hoursDelta = payload.hoursDelta;
  if (payload.minutesDelta !== undefined) out.minutesDelta = payload.minutesDelta;
  if (payload.reason !== undefined) out.reason = payload.reason;
  return out;
}

export function isMutationOutputObject(value: unknown): value is PluginMutationOutput<unknown> {
  if (!isPlainObject(value)) {
    return false;
  }
  if (value.rejected === true && typeof value.reason === "string") {
    return true;
  }
  if (Object.hasOwn(value, "nextState")) {
    return true;
  }
  return false;
}

export function freezeWorldDomain(world: WorldDomainSnapshot): WorldDomainSnapshot {
  const check = assertJsonSerializable(world);
  if (!check.ok) {
    throw new TypeError(
      `WorldDomainSnapshot is not JSON-serializable at ${check.path}: ${check.detail}`,
    );
  }
  const clonedMeta =
    world.metadata !== undefined
      ? (deepClonePlain(world.metadata) as Readonly<Record<string, unknown>>)
      : undefined;
  const frozenWorld: WorldDomainSnapshot = {
    worldId: world.worldId,
    characterId: world.characterId,
    loreEntries: [...world.loreEntries],
    ...(clonedMeta !== undefined ? { metadata: clonedMeta } : {}),
  };
  return deepFreeze(frozenWorld);
}

function isValidCueTone(value: unknown): value is StageCue["tone"] {
  return value === "neutral" || value === "positive" || value === "warning" || value === "critical";
}

export function validateAndFreezeStageCues(rawCues: unknown):
  | {
      readonly ok: true;
      readonly cues: readonly StageCue[];
    }
  | {
      readonly ok: false;
      readonly message: string;
    } {
  if (!Array.isArray(rawCues)) {
    return { ok: false, message: "Stage cues must be an array of StageCue objects" };
  }

  const out: StageCue[] = [];
  for (let i = 0; i < rawCues.length; i++) {
    const candidate = rawCues[i];
    if (!isPlainObject(candidate)) {
      return { ok: false, message: `StageCue[${i}] must be a plain object` };
    }
    if (typeof candidate.type !== "string" || candidate.type.trim().length === 0) {
      return { ok: false, message: `StageCue[${i}].type must be a non-empty string` };
    }
    if (
      !Array.isArray(candidate.actors) ||
      !candidate.actors.every((actor) => typeof actor === "string")
    ) {
      return { ok: false, message: `StageCue[${i}].actors must be a string array` };
    }
    if (!isValidCueTone(candidate.tone)) {
      return { ok: false, message: `StageCue[${i}].tone is invalid` };
    }
    if (!isPlainObject(candidate.deltas)) {
      return { ok: false, message: `StageCue[${i}].deltas must be a plain object` };
    }

    const deltas: Record<string, number | string | boolean> = {};
    for (const key of Object.keys(candidate.deltas)) {
      const val = candidate.deltas[key];
      if (typeof val === "number") {
        if (!Number.isFinite(val)) {
          return { ok: false, message: `StageCue[${i}].deltas.${key} must be finite` };
        }
        deltas[key] = val;
      } else if (typeof val === "string" || typeof val === "boolean") {
        deltas[key] = val;
      } else {
        return {
          ok: false,
          message: `StageCue[${i}].deltas.${key} must be finite number, string, or boolean`,
        };
      }
    }

    let tags: string[] | undefined;
    if (candidate.tags !== undefined) {
      if (
        !Array.isArray(candidate.tags) ||
        !candidate.tags.every((tag) => typeof tag === "string")
      ) {
        return { ok: false, message: `StageCue[${i}].tags must be a string array` };
      }
      tags = [...candidate.tags];
    }

    let payload: Readonly<Record<string, unknown>> | undefined;
    if (candidate.payload !== undefined) {
      if (!isPlainObject(candidate.payload)) {
        return { ok: false, message: `StageCue[${i}].payload must be a plain object` };
      }
      const payloadCheck = assertJsonSerializable(candidate.payload);
      if (!payloadCheck.ok) {
        return {
          ok: false,
          message: `StageCue[${i}].payload is not serializable at ${payloadCheck.path}: ${payloadCheck.detail}`,
        };
      }
      const clonedPayload = deepClonePlain(candidate.payload);
      if (!isPlainObject(clonedPayload)) {
        return { ok: false, message: `StageCue[${i}].payload failed clone validation` };
      }
      payload = clonedPayload;
    }

    const cue: StageCue = {
      type: candidate.type,
      actors: [...candidate.actors],
      deltas,
      tone: candidate.tone,
      ...(tags !== undefined ? { tags } : {}),
      ...(payload !== undefined ? { payload } : {}),
    };
    out.push(deepFreeze(cue));
  }

  return { ok: true, cues: deepFreeze(out) };
}

export function buildActionFacts(
  inputs: readonly ActionFactInput[] | undefined,
  pluginId: string,
  actionType: string,
  actionSeq: number,
  nowMs: number,
  turnUid: string,
  swipeUid: string,
  startCounter: number,
): readonly ActionFact[] {
  if (!inputs || inputs.length === 0) {
    return [];
  }
  const out: ActionFact[] = [];
  for (let i = 0; i < inputs.length; i++) {
    const item = inputs[i];
    if (!item || typeof item.summary !== "string") {
      continue;
    }
    let clonedPayload: Readonly<Record<string, unknown>> | undefined;
    if (item.payload !== undefined) {
      const check = assertJsonSerializable(item.payload);
      if (check.ok) {
        const cloned = deepClonePlain(item.payload);
        if (isPlainObject(cloned)) {
          clonedPayload = cloned;
        }
      }
    }
    const fact: ActionFact = {
      factId: createDeterministicUid(
        "fact",
        `${turnUid}:${swipeUid}:${actionSeq}:${pluginId}:${actionType}:${item.summary}`,
        startCounter + i,
      ),
      seq: actionSeq,
      pluginId,
      actionType,
      summary: item.summary,
      ...(item.tags ? { tags: [...item.tags] } : {}),
      ...(clonedPayload !== undefined ? { payload: clonedPayload } : {}),
      createdAtMs: nowMs,
    };
    out.push(deepFreeze(fact));
  }
  return out;
}
