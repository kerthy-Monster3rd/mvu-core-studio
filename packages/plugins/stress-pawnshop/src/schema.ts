export const MAX_PAWN_STOCK_ITEMS = 24 as const;

export interface PawnStockItem {
  readonly name: string;
  readonly qty: number;
  readonly unitValue: number;
  readonly tier: string;
}

export interface StressPawnshopState {
  readonly stock: Readonly<Record<string, PawnStockItem>>;
  readonly totalRevenue: number;
  readonly transactionsCount: number;
  readonly reputation: number;
  readonly lastDeal: string;
}

export interface StressPawnshopDelta {
  readonly reputationDelta?: number;
  readonly note?: string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function validateStressPawnshopDelta(
  raw: unknown,
):
  | { readonly ok: true; readonly value: StressPawnshopDelta }
  | { readonly ok: false; readonly reason: string } {
  if (!isRecord(raw)) {
    return { ok: false, reason: "Delta must be a plain object" };
  }
  const rep = raw.reputationDelta;
  if (
    rep !== undefined &&
    (typeof rep !== "number" || !Number.isFinite(rep) || rep < -50 || rep > 50)
  ) {
    return { ok: false, reason: "reputationDelta must be finite within -50..50" };
  }
  const note = raw.note;
  if (note !== undefined && (typeof note !== "string" || note.length > 120)) {
    return { ok: false, reason: "note must be a string with length <= 120" };
  }
  return {
    ok: true,
    value: {
      ...(rep !== undefined ? { reputationDelta: rep } : {}),
      ...(note !== undefined ? { note } : {}),
    },
  };
}
