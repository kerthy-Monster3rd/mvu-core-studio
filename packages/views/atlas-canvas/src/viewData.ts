export const ATLAS_GRID_STEP_X = 145 as const;
export const ATLAS_GRID_STEP_Y = 86 as const;
export const ATLAS_MIN_ZOOM = 0.45 as const;
export const ATLAS_MAX_ZOOM = 2.4 as const;
export const ATLAS_HIT_RADIUS_PX = 30 as const;

export interface AtlasViewBiomeVisual {
  readonly label: string;
  readonly stroke: string;
  readonly fill: string;
  readonly sym: string;
}

export const ATLAS_BIOME_VISUALS: Readonly<Record<string, AtlasViewBiomeVisual>> = {
  metro: { label: "地下/轨道", stroke: "#38f2ff", fill: "#081b24", sym: "地" },
  castle: { label: "要塞/城邦", stroke: "#f59e0b", fill: "#211608", sym: "城" },
  forest: { label: "林野/荒原", stroke: "#22c55e", fill: "#0b2113", sym: "林" },
  port: { label: "港湾/水岸", stroke: "#60a5fa", fill: "#0a1829", sym: "港" },
  ruin: { label: "遗迹/神殿", stroke: "#c084fc", fill: "#1b1026", sym: "遗" },
  mountain: { label: "山岳/高地", stroke: "#94a3b8", fill: "#141a21", sym: "山" },
  town: { label: "聚落/街区", stroke: "#00ff66", fill: "#0c1d13", sym: "镇" },
  landmark: { label: "地标", stroke: "#34d399", fill: "#0c1d13", sym: "◈" }
};

export interface AtlasViewNode {
  readonly name: string;
  readonly x: number;
  readonly y: number;
  readonly biome: string;
  readonly danger: "normal" | "danger";
  readonly summary: string;
  readonly firstTime: string;
  readonly lastTime: string;
  readonly locked: boolean;
}

export interface AtlasViewEdge {
  readonly from: string;
  readonly to: string;
}

export interface AtlasViewChronicleEntry {
  readonly time: string;
  readonly text: string;
}

export interface AtlasViewCharacter {
  readonly name: string;
  readonly keywords: readonly string[];
  readonly dossier: string;
  readonly chronicle: readonly AtlasViewChronicleEntry[];
  readonly locked: boolean;
}

export interface AtlasViewSnapshot {
  readonly currentLocation: string;
  readonly nodes: Readonly<Record<string, AtlasViewNode>>;
  readonly edges: readonly AtlasViewEdge[];
  readonly roster: Readonly<Record<string, AtlasViewCharacter>>;
  readonly pendingLoreKeys: readonly string[];
}

export interface AtlasCameraState {
  camX: number;
  camY: number;
  zoom: number;
  selectedLoc: string;
  hasUserPanned: boolean;
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Duck-typed runtime parser so @mvu/view-atlas (L3) never imports @mvu/plugin-atlas (L2).
 */
export function parseAtlasViewData(raw: unknown): AtlasViewSnapshot {
  if (!isPlainRecord(raw)) {
    return {
      currentLocation: "",
      nodes: {},
      edges: [],
      roster: {},
      pendingLoreKeys: []
    };
  }

  const nodes: Record<string, AtlasViewNode> = {};
  if (isPlainRecord(raw.nodes)) {
    for (const [k, item] of Object.entries(raw.nodes)) {
      if (!isPlainRecord(item)) continue;
      const name =
        typeof item.name === "string" && item.name.trim().length > 0
          ? item.name.trim()
          : k.trim();
      if (!name) continue;
      const x =
        typeof item.x === "number" && Number.isFinite(item.x) ? item.x : 0;
      const y =
        typeof item.y === "number" && Number.isFinite(item.y) ? item.y : 0;
      nodes[name] = {
        name,
        x,
        y,
        biome: typeof item.biome === "string" ? item.biome : "landmark",
        danger: item.danger === "danger" ? "danger" : "normal",
        summary: typeof item.summary === "string" ? item.summary : "",
        firstTime: typeof item.firstTime === "string" ? item.firstTime : "未知",
        lastTime: typeof item.lastTime === "string" ? item.lastTime : "未知",
        locked: item.locked === true
      };
    }
  }

  const edges: AtlasViewEdge[] = [];
  if (Array.isArray(raw.edges)) {
    for (const item of raw.edges) {
      if (!isPlainRecord(item)) continue;
      const from = typeof item.from === "string" ? item.from : "";
      const to = typeof item.to === "string" ? item.to : "";
      if (from && to && nodes[from] && nodes[to]) {
        edges.push({ from, to });
      }
    }
  }

  const roster: Record<string, AtlasViewCharacter> = {};
  if (isPlainRecord(raw.roster)) {
    for (const [k, item] of Object.entries(raw.roster)) {
      if (!isPlainRecord(item)) continue;
      const name =
        typeof item.name === "string" && item.name.trim().length > 0
          ? item.name.trim()
          : k.trim();
      if (!name) continue;
      const keywords = Array.isArray(item.keywords)
        ? item.keywords.filter((x): x is string => typeof x === "string")
        : [];
      const chronicle: AtlasViewChronicleEntry[] = Array.isArray(item.chronicle)
        ? item.chronicle
            .filter(isPlainRecord)
            .map(ev => ({
              time: typeof ev.time === "string" ? ev.time : "近期",
              text: typeof ev.text === "string" ? ev.text : ""
            }))
            .filter(ev => ev.text.trim().length > 0)
        : [];
      roster[name] = {
        name,
        keywords,
        dossier: typeof item.dossier === "string" ? item.dossier : "",
        chronicle,
        locked: item.locked === true
      };
    }
  }

  const pendingLoreKeys = isPlainRecord(raw.pendingLore)
    ? Object.keys(raw.pendingLore).filter(k => {
        const list = raw.pendingLore && isPlainRecord(raw.pendingLore) ? raw.pendingLore[k] : null;
        return Array.isArray(list) && list.length > 0;
      })
    : [];

  const currentLocation =
    typeof raw.currentLocation === "string" ? raw.currentLocation.trim() : "";

  return {
    currentLocation,
    nodes,
    edges,
    roster,
    pendingLoreKeys
  };
}

export function formatMapNodeLabel(rawName: string, maxLen = 10): string {
  const s = rawName.trim();
  if (s.length <= maxLen) return s;
  const parts = s
    .split(/[·•]+/)
    .map(p => p.trim())
    .filter(Boolean);
  if (parts.length >= 2) {
    let picked = parts[parts.length - 1] ?? s;
    for (let i = parts.length - 2; i >= 1; i--) {
      const seg = parts[i];
      if (!seg) continue;
      const cand = `${seg}·${picked}`;
      if (cand.length <= maxLen) {
        picked = cand;
      } else {
        break;
      }
    }
    return picked.length > maxLen ? `${picked.slice(0, maxLen - 1)}…` : picked;
  }
  return `${s.slice(0, maxLen - 1)}…`;
}

export function buildMapNodeLabels(
  nodeList: readonly AtlasViewNode[]
): ReadonlyMap<string, string> {
  const labelMap = new Map<string, string>();
  const counts = new Map<string, number>();

  for (const n of nodeList) {
    const base = formatMapNodeLabel(n.name, 10);
    labelMap.set(n.name, base);
    counts.set(base, (counts.get(base) ?? 0) + 1);
  }

  for (const n of nodeList) {
    const base = labelMap.get(n.name) ?? n.name;
    if ((counts.get(base) ?? 0) <= 1) continue;
    const parts = n.name
      .trim()
      .split(/[·•]+/)
      .map(p => p.trim())
      .filter(Boolean);
    const firstPart = parts[0];
    if (parts.length >= 2 && firstPart) {
      const prefix = firstPart.slice(0, 2);
      const combined = `${prefix}·${base}`;
      labelMap.set(
        n.name,
        combined.length > 10 ? `${combined.slice(0, 9)}…` : combined
      );
    }
  }

  return labelMap;
}

export function clampAtlasZoom(zoom: number): number {
  if (!Number.isFinite(zoom)) return 1.0;
  return Math.min(
    ATLAS_MAX_ZOOM,
    Math.max(ATLAS_MIN_ZOOM, Number(zoom.toFixed(2)))
  );
}

export function projectAtlasPoint(
  gx: number,
  gy: number,
  camera: Pick<AtlasCameraState, "camX" | "camY" | "zoom">,
  viewportWidth: number,
  viewportHeight: number
): readonly [number, number] {
  const cx = viewportWidth / 2;
  const cy = viewportHeight / 2;
  return [
    cx + (gx * ATLAS_GRID_STEP_X - camera.camX) * camera.zoom,
    cy + (gy * ATLAS_GRID_STEP_Y - camera.camY) * camera.zoom
  ];
}

export function hitTestAtlasNode(
  px: number,
  py: number,
  nodes: readonly AtlasViewNode[],
  camera: Pick<AtlasCameraState, "camX" | "camY" | "zoom">,
  viewportWidth: number,
  viewportHeight: number,
  hitRadiusPx: number = ATLAS_HIT_RADIUS_PX
): AtlasViewNode | null {
  let best: AtlasViewNode | null = null;
  let bestDist = hitRadiusPx;
  for (const n of nodes) {
    const [nx, ny] = projectAtlasPoint(
      n.x,
      n.y,
      camera,
      viewportWidth,
      viewportHeight
    );
    const dist = Math.hypot(px - nx, py - ny);
    if (dist < bestDist) {
      bestDist = dist;
      best = n;
    }
  }
  return best;
}
