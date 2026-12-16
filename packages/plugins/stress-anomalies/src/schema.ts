export const MAX_ANOMALY_RULES = 12 as const;

export interface TabooSaveRoll {
  readonly taboo: string;
  readonly d20: number;
  readonly modifier: number;
  readonly total: number;
  readonly dc: number;
  readonly passed: boolean;
}

export interface StressAnomaliesState {
  readonly realmTitle: string;
  readonly rules: readonly string[];
  readonly contamination: number;
  readonly cluesFound: number;
  readonly cleared: boolean;
  readonly lastSaveRoll: TabooSaveRoll | null;
}

export interface StressAnomaliesDelta {
  readonly contaminationDelta?: number;
  readonly cluesDelta?: number;
  readonly addRule?: string;
  readonly cleared?: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateStressAnomaliesDelta(
  raw: unknown,
):
  | { readonly ok: true; readonly value: StressAnomaliesDelta }
  | { readonly ok: false; readonly reason: string } {
  if (!isRecord(raw)) {
    return { ok: false, reason: "Delta must be a plain object" };
  }
  const contaminationDelta = raw.contaminationDelta;
  if (
    contaminationDelta !== undefined &&
    (typeof contaminationDelta !== "number" ||
      !Number.isFinite(contaminationDelta) ||
      contaminationDelta < -50 ||
      contaminationDelta > 50)
  ) {
    return { ok: false, reason: "contaminationDelta must be finite within -50..50" };
  }
  const cluesDelta = raw.cluesDelta;
  if (
    cluesDelta !== undefined &&
    (typeof cluesDelta !== "number" ||
      !Number.isFinite(cluesDelta) ||
      cluesDelta < -5 ||
      cluesDelta > 5)
  ) {
    return { ok: false, reason: "cluesDelta must be finite within -5..5" };
  }
  const addRule = raw.addRule;
  if (addRule !== undefined && (typeof addRule !== "string" || addRule.length > 100)) {
    return { ok: false, reason: "addRule must be a string with length <= 100" };
  }
  const cleared = raw.cleared;
  if (cleared !== undefined && typeof cleared !== "boolean") {
    return { ok: false, reason: "cleared must be a boolean" };
  }
  return {
    ok: true,
    value: {
      ...(contaminationDelta !== undefined ? { contaminationDelta } : {}),
      ...(cluesDelta !== undefined ? { cluesDelta } : {}),
      ...(addRule !== undefined ? { addRule } : {}),
      ...(cleared !== undefined ? { cleared } : {}),
    },
  };
}
