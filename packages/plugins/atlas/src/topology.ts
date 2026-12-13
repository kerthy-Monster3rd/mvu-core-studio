import type {
  AtlasBiome,
  AtlasNode,
  ChronicleEntry,
  RosterCharacter
} from "./schema.js";
import { MAX_CHRONICLE_PER_CHAR, MAX_KEYWORDS_PER_CHAR } from "./schema.js";

export const GENERIC_CHAR_BLACKLIST: ReadonlySet<string> = new Set([
  "守卫",
  "护卫",
  "队长",
  "老板",
  "少年",
  "少女",
  "男子",
  "女子",
  "男人",
  "女人",
  "老人",
  "小孩",
  "黑衣",
  "黑衣人",
  "神秘",
  "神秘人",
  "路人",
  "士兵",
  "商人",
  "店主",
  "冒险者",
  "佣兵",
  "刺客",
  "法师",
  "战士",
  "骑士",
  "卫兵",
  "首领",
  "头目",
  "反派",
  "友方",
  "敌方",
  "中立",
  "平民",
  "未知",
  "同伴",
  "队友",
  "敌人",
  "怪物",
  "目标"
]);

export const GENERIC_LOC_BLACKLIST: ReadonlySet<string> = new Set([
  "森林",
  "树林",
  "大厅",
  "大堂",
  "走廊",
  "通道",
  "广场",
  "房间",
  "卧室",
  "客厅",
  "街道",
  "小巷",
  "地下",
  "地上",
  "入口",
  "出口",
  "大门",
  "据点",
  "营地",
  "废墟",
  "酒馆",
  "旅馆",
  "客栈",
  "港口",
  "码头",
  "山洞",
  "洞穴",
  "基地",
  "站台",
  "车站",
  "二楼",
  "一楼",
  "三楼",
  "屋顶",
  "天台",
  "花园",
  "庭院",
  "荒野",
  "山区",
  "海边",
  "河边",
  "村庄",
  "城镇",
  "城市",
  "遗迹",
  "神殿",
  "教堂",
  "商店",
  "集市",
  "市场",
  "未知",
  "区域",
  "地点",
  "附近",
  "深处",
  "内部",
  "外部",
  "中心",
  "边缘",
  "北侧",
  "南侧",
  "东侧",
  "西侧"
]);

export interface KeyMeta {
  readonly raw: string;
  readonly quality: string;
  readonly core: string;
}

export interface GridCoord {
  readonly x: number;
  readonly y: number;
}

export interface ParsedCharacterCard {
  readonly name: string;
  readonly keywords: readonly string[];
  readonly dossier: string;
}

/**
 * Deterministic 6-char base36 FNV-1a hash (pure TS, zero Node/Web Crypto).
 */
export function shortHash(str: string): string {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36).padStart(6, "0").slice(0, 6);
}

export function parseKeyMeta(key: string): KeyMeta {
  const raw = key.trim();
  const qualMatch = raw.match(/^(?:【([^】]+)】|\[([^\]]+)\])\s*/);
  const quality = qualMatch ? (qualMatch[1] ?? qualMatch[2] ?? "").trim() : "";
  const withoutQual = qualMatch ? raw.slice(qualMatch[0].length) : raw;
  const core = withoutQual
    .replace(/(?:\s*(?:[（(][^）)]*[）)]|[\[【][^\]】]*[\]】]))+\s*$/g, "")
    .trim();
  return { raw, quality, core: core || withoutQual.trim() };
}

export function stripMdKeyPrefix(line: string): string {
  return line
    .replace(/^(?:[-*+]\s+|[•▪▸▶]\s*)+/, "")
    .replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*\1\s*([:：])/, "$2$3")
    .replace(/^(\*\*|__|[*_`])\s*([^:*：`|\n]{1,12}?)\s*([:：])\s*\1/, "$2$3")
    .replace(/^([^\s:*：`|\n]{1,12})\s+([:：])/, "$1$2")
    .trim();
}

export function inferBiome(locName: string): AtlasBiome {
  const s = locName.trim();
  if (/地铁|地下|隧道|轨道|下水道|矿洞|地牢|密道|地窟/.test(s)) return "metro";
  if (/城堡|要塞|堡垒|王宫|皇宫|高塔|哨塔|城墙|关隘|军营/.test(s)) return "castle";
  if (/森林|树林|密林|荒野|草原|山谷|沼泽|丛林|原野|林地/.test(s)) return "forest";
  if (/港口|码头|海湾|海岸|船|渡口|河畔|湖畔|群岛|大桥/.test(s)) return "port";
  if (/遗迹|神殿|废墟|古庙|祭坛|墓地|圣所|教堂|古代/.test(s)) return "ruin";
  if (/雪山|山脉|山峰|悬崖|高原|火山|冰原|峡谷/.test(s)) return "mountain";
  if (/据点|营地|集市|酒馆|旅馆|城镇|村|街|商业|广场|驿站|基地|学院/.test(s)) return "town";
  return "landmark";
}

const BASE_DIRS: readonly (readonly [number, number])[] = [
  [1, 0],
  [0, -1],
  [-1, 0],
  [0, 1],
  [1, -1],
  [-1, -1],
  [1, 1],
  [-1, 1]
];

/**
 * Deterministic 8-direction + concentric ring free coordinate allocator.
 * Guarantees zero overlap up to 64+ rings without relying on mutable floor indices.
 */
export function findFreeCoord(
  origin: GridCoord | null,
  locName: string,
  nodesMap: Readonly<Record<string, Pick<AtlasNode, "x" | "y">>>
): GridCoord {
  const ox = origin ? Math.round(origin.x) : 0;
  const oy = origin ? Math.round(origin.y) : 0;
  const occ = new Set(
    Object.values(nodesMap).map(n => `${Math.round(n.x)},${Math.round(n.y)}`)
  );
  if (!origin && !occ.has("0,0")) {
    return { x: 0, y: 0 };
  }

  const dirOffset = locName
    ? parseInt(shortHash(locName), 36) % BASE_DIRS.length
    : 0;
  const dirs =
    dirOffset > 0
      ? [...BASE_DIRS.slice(dirOffset), ...BASE_DIRS.slice(0, dirOffset)]
      : BASE_DIRS;

  for (const [dx, dy] of dirs) {
    const cx = ox + dx;
    const cy = oy + dy;
    if (!occ.has(`${cx},${cy}`)) {
      return { x: cx, y: cy };
    }
  }

  for (let r = 2; r <= 64; r++) {
    for (const [dx, dy] of dirs) {
      const cx = ox + dx * r;
      const cy = oy + dy * r;
      if (!occ.has(`${cx},${cy}`)) {
        return { x: cx, y: cy };
      }
    }
    for (let d = -r + 1; d <= r - 1; d++) {
      if (d === 0) continue;
      const ringPts: readonly (readonly [number, number])[] = [
        [ox + r, oy + d],
        [ox - r, oy + d],
        [ox + d, oy - r],
        [ox + d, oy + r]
      ];
      for (const [cx, cy] of ringPts) {
        if (!occ.has(`${cx},${cy}`)) {
          return { x: cx, y: cy };
        }
      }
    }
  }

  return { x: ox + 65, y: oy };
}

export function extractLocationKeywords(locName: string): readonly string[] {
  const raw = locName.trim();
  if (!raw) return [];
  const set = new Set<string>();
  const tierParts = raw
    .split(/[·•]+/)
    .map(s => s.trim())
    .filter(Boolean);
  const targetScope = tierParts.length >= 2 ? tierParts.slice(1).join("·") : raw;

  if (tierParts.length >= 2 || (raw.length >= 2 && !GENERIC_LOC_BLACKLIST.has(raw))) {
    set.add(raw);
  }
  for (const pt of targetScope
    .split(/[·•\-/\\|\s、，,：:]+/)
    .map(s => s.trim())
    .filter(Boolean)) {
    if (pt.length >= 2 && !GENERIC_LOC_BLACKLIST.has(pt)) {
      set.add(pt);
    }
  }
  if (set.size === 0 && (raw.length >= 3 || tierParts.length >= 2)) {
    set.add(raw);
  }
  return [...set];
}

export function cleanCharKeywords(
  rawList: readonly string[] | string | undefined,
  charName: string
): readonly string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  const core = parseKeyMeta(charName).core;

  const push = (t: string, force = false): void => {
    const c = t
      .replace(/\*\*|__/g, "")
      .replace(/[「」『』"'`]/g, "")
      .trim();
    if (!c) return;
    if (!force && (c.length < 2 || GENERIC_CHAR_BLACKLIST.has(c))) return;
    if (!seen.has(c)) {
      seen.add(c);
      out.push(c);
    }
  };

  if (core.length >= 2) {
    push(core, true);
  }
  const arr = Array.isArray(rawList)
    ? rawList
    : typeof rawList === "string"
      ? rawList.split(/[,，、/|;；\n]+/)
      : [];
  for (const it of arr) {
    push(it, false);
  }
  if (out.length === 0 && core.length > 0) {
    push(core, true);
  }
  return out.slice(0, MAX_KEYWORDS_PER_CHAR);
}

export function parseCharacterCardText(
  rawText: string,
  fallbackName = ""
): ParsedCharacterCard {
  const lines = rawText
    .split(/\r?\n/)
    .map(s => stripMdKeyPrefix(s.trim()))
    .filter(Boolean);

  let name = "";
  let rawKeywords = "";
  for (const line of lines) {
    if (!name) {
      const m = line.match(/^目标[:：]\s*(.+)$/);
      if (m && m[1]) {
        const rawTarget = m[1].replace(/\*\*|__|`/g, "").trim();
        const stripped = rawTarget
          .replace(/\s*[\[【（(][^\]】）)]*[\]】）)]\s*/g, "")
          .trim();
        if (stripped) {
          name = stripped;
        } else {
          const innerParts = [
            ...rawTarget.matchAll(/[\[【（(]([^\]】）)]+)[\]】）)]/g)
          ]
            .map(x => (x[1] ?? "").trim())
            .filter(
              t =>
                t.length > 0 &&
                !/^(?:友方|敌方|敌对|中立|阵营|NPC|平民)$/i.test(t)
            );
          name =
            innerParts[0] ??
            rawTarget.replace(/[\[【（(\]】）)]/g, "").trim();
        }
        continue;
      }
    }
    const km = line.match(/^触发词[:：]\s*(.+)$/);
    if (km && km[1]) {
      rawKeywords = km[1].replace(/\*\*|__|`/g, "").trim();
    }
  }

  const resolvedName =
    parseKeyMeta(name || fallbackName).core ||
    name ||
    fallbackName ||
    `角色_${shortHash(rawText)}`;

  return {
    name: resolvedName,
    keywords: cleanCharKeywords(rawKeywords, resolvedName),
    dossier: lines.join("\n")
  };
}

export function mergeChronicleEntries(
  existingList: readonly ChronicleEntry[] | undefined,
  incomingList: readonly ChronicleEntry[] | undefined,
  maxKeep: number = MAX_CHRONICLE_PER_CHAR
): readonly ChronicleEntry[] {
  const merged: ChronicleEntry[] = existingList ? [...existingList] : [];
  for (const ev of incomingList ?? []) {
    const cleanText = ev.text.trim();
    if (!cleanText) continue;
    const cleanTime = ev.time.trim() || "近期";
    if (!merged.some(x => x.time === cleanTime && x.text === cleanText)) {
      merged.push({ time: cleanTime, text: cleanText });
    }
  }
  return merged.length > maxKeep ? merged.slice(-maxKeep) : merged;
}

export function findRosterCharKey(
  roster: Readonly<Record<string, RosterCharacter>>,
  charName: string,
  allowSubstr = true
): string | null {
  const raw = charName.trim();
  const reqCore = parseKeyMeta(raw).core;
  if (!reqCore) return null;
  if (Object.prototype.hasOwnProperty.call(roster, raw)) return raw;
  const keys = Object.keys(roster);
  const exact = keys.find(k => parseKeyMeta(k).core === reqCore);
  if (exact) return exact;
  if (allowSubstr && reqCore.length >= 2) {
    const fuzzy = keys.filter(k => {
      const kc = parseKeyMeta(k).core;
      return kc.length >= 2 && (kc.includes(reqCore) || reqCore.includes(kc));
    });
    if (fuzzy.length === 1 && fuzzy[0] !== undefined) {
      return fuzzy[0];
    }
  }
  return null;
}
