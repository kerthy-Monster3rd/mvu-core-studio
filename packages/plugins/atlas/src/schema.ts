export const MAX_ATLAS_NODES = 64 as const;
export const MAX_ATLAS_EDGES = 128 as const;
export const MAX_ROSTER_CHARS = 48 as const;
export const MAX_CHRONICLE_PER_CHAR = 6 as const;
export const MAX_PENDING_LORE_KEYS = 32 as const;
export const MAX_KEYWORDS_PER_CHAR = 8 as const;
export const MAX_TEXT_LENGTH = 1200 as const;
export const MAX_SHORT_TEXT_LENGTH = 240 as const;

export const ATLAS_BIOMES = [
  "metro",
  "castle",
  "forest",
  "port",
  "ruin",
  "mountain",
  "town",
  "landmark"
] as const;

export type AtlasBiome = (typeof ATLAS_BIOMES)[number];
export type AtlasDangerLevel = "normal" | "danger";

export interface AtlasBiomeMeta {
  readonly label: string;
  readonly stroke: string;
  readonly fill: string;
  readonly sym: string;
}

export const BIOME_META: Readonly<Record<AtlasBiome, AtlasBiomeMeta>> = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};

export interface AtlasNode {
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly biome: AtlasBiome;
  readonly danger: AtlasDangerLevel;
  readonly summary: string;
  readonly firstTime: string;
  readonly lastTime: string;
  readonly visitCount: number;
  readonly locked: boolean;
}

export interface AtlasEdge {
  readonly from: string;
  readonly to: string;
}

export interface ChronicleEntry {
  readonly time: string;
  readonly text: string;
}

export interface RosterCharacter {
  readonly name: string;
  readonly keywords: readonly string[];
  readonly dossier: string;
  readonly chronicle: readonly ChronicleEntry[];
  readonly locked: boolean;
}

export interface AtlasPluginState {
  readonly currentLocation: string;
  readonly nodes: Readonly<Record<string, AtlasNode>>;
  readonly edges: readonly AtlasEdge[];
  readonly roster: Readonly<Record<string, RosterCharacter>>;
  readonly pendingLore: Readonly<Record<string, readonly ChronicleEntry[]>>;
}

export interface AtlasCharacterDelta {
  readonly name?: string;
  readonly keywords?: readonly string[] | string;
  readonly dossier?: string;
  readonly rawCard?: string;
  readonly locked?: boolean;
}

export interface AtlasLoreDelta {
  readonly name: string;
  readonly text: string;
  readonly time?: string;
}

export interface AtlasDelta {
  readonly location?: string;
  readonly locationSummary?: string;
  readonly time?: string;
  readonly inCombat?: boolean;
  readonly danger?: AtlasDangerLevel;
  readonly connectedFrom?: string;
  readonly characters?: readonly AtlasCharacterDelta[];
  readonly loreEvents?: readonly AtlasLoreDelta[];
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isBoundedString(value: unknown, maxLen: number): value is string {
  return typeof value === "string" && value.length <= maxLen;
}

export function isAtlasBiome(value: unknown): value is AtlasBiome {
  return (
    typeof value === "string" &&
    (ATLAS_BIOMES as readonly string[]).includes(value)
  );
}

export function isAtlasDangerLevel(value: unknown): value is AtlasDangerLevel {
  return value === "normal" || value === "danger";
}

function isValidCharacterDelta(value: unknown): value is AtlasCharacterDelta {
  if (!isPlainRecord(value)) {
    return false;
  }
  if (value.name !== undefined && !isBoundedString(value.name, MAX_SHORT_TEXT_LENGTH)) {
    return false;
  }
  if (value.dossier !== undefined && !isBoundedString(value.dossier, MAX_TEXT_LENGTH)) {
    return false;
  }
  if (value.rawCard !== undefined && !isBoundedString(value.rawCard, MAX_TEXT_LENGTH)) {
    return false;
  }
  if (value.locked !== undefined && typeof value.locked !== "boolean") {
    return false;
  }
  if (value.keywords !== undefined) {
    if (typeof value.keywords === "string") {
      if (value.keywords.length > MAX_SHORT_TEXT_LENGTH) {
        return false;
      }
    } else if (Array.isArray(value.keywords)) {
      if (value.keywords.length > MAX_KEYWORDS_PER_CHAR * 2) {
        return false;
      }
      for (const item of value.keywords) {
        if (!isBoundedString(item, 64)) {
          return false;
        }
      }
    } else {
      return false;
    }
  }
  return (
    (typeof value.name === "string" && value.name.trim().length > 0) ||
    (typeof value.rawCard === "string" && value.rawCard.trim().length > 0)
  );
}

function isValidLoreDelta(value: unknown): value is AtlasLoreDelta {
  if (!isPlainRecord(value)) {
    return false;
  }
  if (!isBoundedString(value.name, MAX_SHORT_TEXT_LENGTH) || value.name.trim().length === 0) {
    return false;
  }
  if (!isBoundedString(value.text, MAX_SHORT_TEXT_LENGTH) || value.text.trim().length === 0) {
    return false;
  }
  if (value.time !== undefined && !isBoundedString(value.time, 64)) {
    return false;
  }
  return true;
}

export type AtlasDeltaValidationResult =
  | { readonly ok: true; readonly value: AtlasDelta }
  | { readonly ok: false; readonly reason: string };

export function validateAtlasDelta(raw: unknown): AtlasDeltaValidationResult {
  if (!isPlainRecord(raw)) {
    return { ok: false, reason: "atlas delta must be a plain object." };
  }
  if (raw.location !== undefined && !isBoundedString(raw.location, MAX_SHORT_TEXT_LENGTH)) {
    return { ok: false, reason: "atlas.location must be a bounded string." };
  }
  if (
    raw.locationSummary !== undefined &&
    !isBoundedString(raw.locationSummary, MAX_SHORT_TEXT_LENGTH)
  ) {
    return { ok: false, reason: "atlas.locationSummary exceeds max length." };
  }
  if (raw.time !== undefined && !isBoundedString(raw.time, 64)) {
    return { ok: false, reason: "atlas.time must be a bounded string." };
  }
  if (raw.inCombat !== undefined && typeof raw.inCombat !== "boolean") {
    return { ok: false, reason: "atlas.inCombat must be boolean." };
  }
  if (raw.danger !== undefined && !isAtlasDangerLevel(raw.danger)) {
    return { ok: false, reason: "atlas.danger must be 'normal' or 'danger'." };
  }
  if (
    raw.connectedFrom !== undefined &&
    !isBoundedString(raw.connectedFrom, MAX_SHORT_TEXT_LENGTH)
  ) {
    return { ok: false, reason: "atlas.connectedFrom must be a bounded string." };
  }

  let characters: AtlasCharacterDelta[] | undefined;
  if (raw.characters !== undefined) {
    if (!Array.isArray(raw.characters) || raw.characters.length > 16) {
      return { ok: false, reason: "atlas.characters must be an array of <= 16 items." };
    }
    characters = [];
    for (const item of raw.characters) {
      if (!isValidCharacterDelta(item)) {
        return { ok: false, reason: "atlas.characters contains an invalid character entry." };
      }
      characters.push(item);
    }
  }

  let loreEvents: AtlasLoreDelta[] | undefined;
  if (raw.loreEvents !== undefined) {
    if (!Array.isArray(raw.loreEvents) || raw.loreEvents.length > 16) {
      return { ok: false, reason: "atlas.loreEvents must be an array of <= 16 items." };
    }
    loreEvents = [];
    for (const item of raw.loreEvents) {
      if (!isValidLoreDelta(item)) {
        return { ok: false, reason: "atlas.loreEvents contains an invalid lore entry." };
      }
      loreEvents.push(item);
    }
  }

  return {
    ok: true,
    value: {
      ...(raw.location !== undefined ? { location: raw.location } : {}),
      ...(raw.locationSummary !== undefined ? { locationSummary: raw.locationSummary } : {}),
      ...(raw.time !== undefined ? { time: raw.time } : {}),
      ...(raw.inCombat !== undefined ? { inCombat: raw.inCombat } : {}),
      ...(raw.danger !== undefined ? { danger: raw.danger } : {}),
      ...(raw.connectedFrom !== undefined ? { connectedFrom: raw.connectedFrom } : {}),
      ...(characters !== undefined ? { characters } : {}),
      ...(loreEvents !== undefined ? { loreEvents } : {})
    }
  };
}
