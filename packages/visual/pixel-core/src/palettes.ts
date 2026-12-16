import type {
  AtmoKey,
  BiomeKey,
  ElemRampKey,
  Hd2dPalette,
  Hd2dPaletteSpec,
  PortraitHairRamp,
  PortraitSkinRamp,
  SafeBox,
  SafeBoxClampResult,
  StageMetrics,
  ToneKey,
  ToneRamp,
} from "./types.js";

export const KERNEL_VER = "10.2.3-shared-atomic-v2";

export const BAYER_4X4: readonly (readonly [number, number, number, number])[] = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export function isRecord(v: unknown): v is Record<string, unknown> {
  return v !== null && typeof v === "object" && !Array.isArray(v);
}

export function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : Math.min(v, hi);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * clamp(t, 0, 1);
}

export function easeInQuad(t: number): number {
  const x = clamp(t, 0, 1);
  return x * x;
}

export function easeOutQuad(t: number): number {
  const x = clamp(t, 0, 1);
  return 1 - (1 - x) * (1 - x);
}

export function easeOutCubic(t: number): number {
  const x = clamp(t, 0, 1);
  return 1 - (1 - x) ** 3;
}

export function easeOutExpo(t: number): number {
  const x = clamp(t, 0, 1);
  return x >= 1 ? 1 : 1 - 2 ** (-10 * x);
}

export function hash32(str: string): number {
  const s = String(str);
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h >>> 0;
}

export function makeRng(seed: number): () => number {
  let x = seed >>> 0 || 0x9e3779b9;
  return () => {
    x ^= (x << 13) >>> 0;
    x ^= x >>> 17;
    x ^= (x << 5) >>> 0;
    return (x >>> 0) / 4294967296;
  };
}

export function mixHex(hexA: string, hexB: string, t: number): string {
  const p = clamp(t, 0, 1);
  const a = String(hexA || "#181425").replace("#", "");
  const b = String(hexB || "#f7f1e1").replace("#", "");
  const parseChannel = (s: string, start: number, fb: number): number => {
    const n = parseInt(s.slice(start, start + 2), 16);
    return Number.isFinite(n) ? n : fb;
  };
  const ar = parseChannel(a, 0, 24);
  const ag = parseChannel(a, 2, 20);
  const ab = parseChannel(a, 4, 37);
  const br = parseChannel(b, 0, 247);
  const bg = parseChannel(b, 2, 241);
  const bb = parseChannel(b, 4, 225);
  const r = clamp(Math.round(ar + (br - ar) * p), 0, 255);
  const g = clamp(Math.round(ag + (bg - ag) * p), 0, 255);
  const bl = clamp(Math.round(ab + (bb - ab) * p), 0, 255);
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${bl.toString(16).padStart(2, "0")}`;
}

export function hexToRgbaString(hex: string, alpha: number): string {
  const s = String(hex || "#181425").replace("#", "");
  const parseChannel = (start: number, fb: number): number => {
    const n = parseInt(s.slice(start, start + 2), 16);
    return Number.isFinite(n) ? n : fb;
  };
  const r = parseChannel(0, 24);
  const g = parseChannel(2, 20);
  const b = parseChannel(4, 37);
  return `rgba(${r},${g},${b},${clamp(alpha, 0, 1).toFixed(3)})`;
}

export function buildHd2dPalette(spec?: Hd2dPaletteSpec): Hd2dPalette {
  const s = spec ?? {};
  return {
    name: s.name || "HD-2D 全彩",
    mode: "hd2d_fullcolor",
    K0: s.K0 || "#181425",
    K1: s.K1 || "#2c2540",
    K2: s.K2 || "#8c83a3",
    K3: s.K3 || "#f7f1e1",
    RED: s.RED || { hi: "#ffd4cc", mid: "#e24a53", dark: "#802336", outline: "#3b1523" },
    GOLD: s.GOLD || { hi: "#fff4c4", mid: "#e6b245", dark: "#8c5a20", outline: "#3f2614" },
    CYAN: s.CYAN || { hi: "#d6f8ff", mid: "#48b8dc", dark: "#1f5a7a", outline: "#152a42" },
    GREEN: s.GREEN || { hi: "#d8ffdf", mid: "#48bd78", dark: "#206244", outline: "#142f26" },
    VIOLET: s.VIOLET || { hi: "#f0d8ff", mid: "#a86ee8", dark: "#542d85", outline: "#271742" },
    OUTLINE: s.OUTLINE || {
      ink: "#1e162b",
      warm: "#36201a",
      cool: "#17223a",
      moss: "#1b2d22",
      stone: "#252436",
    },
    ELEM_RAMPS: s.ELEM_RAMPS || {
      fire: { core: "#fff7d6", hi: "#ffb347", mid: "#e64935", dark: "#7a1f32", outline: "#381220" },
      ice: { core: "#f0fcff", hi: "#9cebff", mid: "#48a4db", dark: "#234a80", outline: "#162344" },
      lightning: {
        core: "#f7fbff",
        hi: "#ffe96b",
        mid: "#569ef2",
        dark: "#30438a",
        outline: "#1a204a",
      },
      poison: {
        core: "#f0ffba",
        hi: "#8be04e",
        mid: "#38995a",
        dark: "#254a42",
        outline: "#172928",
      },
      holy: { core: "#fffdf2", hi: "#ffe57f", mid: "#e0a238", dark: "#8a5223", outline: "#3d2415" },
      void: { core: "#f7deff", hi: "#d678f2", mid: "#8638ba", dark: "#3f1c66", outline: "#1e1036" },
      steel: {
        core: "#f5f8ff",
        hi: "#c9d7e8",
        mid: "#7d8fa8",
        dark: "#414b66",
        outline: "#1f2336",
      },
    },
    STAND_MATS: s.STAND_MATS || {
      hero_walnut: {
        body: "#4a2e23",
        shade: "#2f1c18",
        bevel: "#7a4f38",
        trim: "#c99342",
        trimHi: "#ffe599",
        slot: "#21151c",
        outline: "#241418",
      },
      ally_ivory: {
        body: "#5a5669",
        shade: "#393647",
        bevel: "#8b879e",
        trim: "#b8cde0",
        trimHi: "#eff7ff",
        slot: "#242233",
        outline: "#1e1b2e",
      },
      foe_obsidian: {
        body: "#2e2b3d",
        shade: "#1c1a29",
        bevel: "#4b4761",
        trim: "#787b94",
        trimHi: "#b4bad4",
        slot: "#161421",
        outline: "#151221",
      },
      boss_crimson: {
        body: "#36202c",
        shade: "#20131d",
        bevel: "#5c3142",
        trim: "#b83d4b",
        trimHi: "#ff969e",
        slot: "#1a1019",
        outline: "#1f101a",
      },
    },
    DIORAMA: s.DIORAMA || {
      atmo: {
        day: {
          skyTop: "#3e6d9c",
          skyMid: "#689bc2",
          skyLow: "#b5cfe0",
          skyGlow: "#f2e4c2",
          cloudHi: "#f7f1e3",
          cloudLo: "#b9c9db",
          far1: "#6e87a8",
          far2: "#506788",
          farRim: "#c9dae6",
          haze: "#c4d6e0",
          beam: "rgba(255,244,205,0.13)",
          light: "#ffda78",
          lightCore: "#fff6d1",
          groundTint: "#3e5446",
          vigTint: "#253147",
        },
        dusk: {
          skyTop: "#302b54",
          skyMid: "#6b4768",
          skyLow: "#c2705d",
          skyGlow: "#f0b26c",
          cloudHi: "#f5cfa0",
          cloudLo: "#8c5368",
          far1: "#594263",
          far2: "#3f2e4d",
          farRim: "#d99873",
          haze: "#b8766c",
          beam: "rgba(255,196,120,0.14)",
          light: "#ffbd59",
          lightCore: "#fff0bd",
          groundTint: "#3d333b",
          vigTint: "#24182e",
        },
        night: {
          skyTop: "#121830",
          skyMid: "#1d284a",
          skyLow: "#2d3b61",
          skyGlow: "#43537d",
          cloudHi: "#5b6c94",
          cloudLo: "#222d4d",
          far1: "#263254",
          far2: "#1b2440",
          farRim: "#6276a6",
          haze: "#2f3e66",
          beam: "rgba(154,196,255,0.11)",
          light: "#ffaa44",
          lightCore: "#fff0b8",
          groundTint: "#1f283b",
          vigTint: "#101426",
        },
        war: {
          skyTop: "#241a26",
          skyMid: "#4a262f",
          skyLow: "#8a3936",
          skyGlow: "#d16b43",
          cloudHi: "#b56352",
          cloudLo: "#3d222b",
          far1: "#422630",
          far2: "#2e1b24",
          farRim: "#c46a4d",
          haze: "#6e3636",
          beam: "rgba(255,134,76,0.13)",
          light: "#ff8a3d",
          lightCore: "#ffe29e",
          groundTint: "#2e2226",
          vigTint: "#1d1218",
        },
      },
      biomes: {
        ruins: {
          midDark: "#363b4d",
          midBase: "#565d70",
          midHi: "#8a91a3",
          accent: "#4d7a5c",
          accentHi: "#7da87e",
          groundA: "#4a4d5c",
          groundB: "#3a3d4d",
          groundLine: "#292b3b",
          groundHi: "#6b7082",
        },
        forest: {
          midDark: "#1f3636",
          midBase: "#2f544a",
          midHi: "#537d62",
          accent: "#614334",
          accentHi: "#8f674b",
          groundA: "#3b4f41",
          groundB: "#4d4137",
          groundLine: "#27362e",
          groundHi: "#647858",
        },
        town: {
          midDark: "#3d3442",
          midBase: "#695b66",
          midHi: "#9e8f94",
          accent: "#8f4641",
          accentHi: "#bd6c5e",
          groundA: "#54505e",
          groundB: "#444150",
          groundLine: "#2f2c3b",
          groundHi: "#787385",
        },
        mountain: {
          midDark: "#333d54",
          midBase: "#52617d",
          midHi: "#889bb5",
          accent: "#d2e0eb",
          accentHi: "#f2f7fa",
          groundA: "#556075",
          groundB: "#434d63",
          groundLine: "#2c3447",
          groundHi: "#b8c9db",
        },
        castle: {
          midDark: "#262436",
          midBase: "#3f3d54",
          midHi: "#6c6a85",
          accent: "#8f2c3c",
          accentHi: "#c44b57",
          groundA: "#3d3c4f",
          groundB: "#2f2e40",
          groundLine: "#201f2e",
          groundHi: "#5c5b73",
        },
      },
      toneShift: s.toneShift ?? 0,
    },
  };
}

export const BUILTIN_PALETTES: Readonly<Record<string, Hd2dPalette>> & {
  readonly octopath_hd2d: Hd2dPalette;
} = Object.freeze({
  octopath_hd2d: buildHd2dPalette({ name: "HD-2D 全彩" }),
  octopath_cinematic: buildHd2dPalette({
    name: "HD-2D 深影",
    K0: "#141122",
    K1: "#251f38",
    K2: "#827a9c",
    K3: "#f5ecd9",
    DIORAMA: {
      atmo: {
        day: {
          skyTop: "#315882",
          skyMid: "#5582ab",
          skyLow: "#9bb6cc",
          skyGlow: "#e6d3ad",
          cloudHi: "#ebe2cf",
          cloudLo: "#9eb0c4",
          far1: "#5a7291",
          far2: "#3f5473",
          farRim: "#b0c4d4",
          haze: "#a6bac9",
          beam: "rgba(255,236,184,0.14)",
          light: "#ffd066",
          lightCore: "#fff2c4",
          groundTint: "#33453b",
          vigTint: "#1a2336",
        },
        dusk: {
          skyTop: "#241f42",
          skyMid: "#593757",
          skyLow: "#a85a4c",
          skyGlow: "#e09d58",
          cloudHi: "#e8bd8e",
          cloudLo: "#734154",
          far1: "#483354",
          far2: "#31223d",
          farRim: "#c78361",
          haze: "#9c5f58",
          beam: "rgba(255,184,105,0.15)",
          light: "#ffb347",
          lightCore: "#ffebb3",
          groundTint: "#302730",
          vigTint: "#1a1124",
        },
        night: {
          skyTop: "#0d1226",
          skyMid: "#17203d",
          skyLow: "#253152",
          skyGlow: "#394870",
          cloudHi: "#4d5d85",
          cloudLo: "#1b2440",
          far1: "#1e2847",
          far2: "#151c36",
          farRim: "#546896",
          haze: "#263357",
          beam: "rgba(140,185,255,0.12)",
          light: "#ff9f38",
          lightCore: "#ffebad",
          groundTint: "#181f30",
          vigTint: "#0b0e1c",
        },
        war: {
          skyTop: "#1c141f",
          skyMid: "#3d1e26",
          skyLow: "#782e2c",
          skyGlow: "#bd5a35",
          cloudHi: "#a15343",
          cloudLo: "#301a22",
          far1: "#361e26",
          far2: "#24141c",
          farRim: "#b35b40",
          haze: "#5c2b2b",
          beam: "rgba(255,120,66,0.14)",
          light: "#ff7d30",
          lightCore: "#ffd98c",
          groundTint: "#241a1e",
          vigTint: "#140c12",
        },
      },
      biomes: {
        ruins: {
          midDark: "#2c3040",
          midBase: "#495063",
          midHi: "#7b8294",
          accent: "#40694f",
          accentHi: "#6b946c",
          groundA: "#3e414f",
          groundB: "#303342",
          groundLine: "#212330",
          groundHi: "#5d6275",
        },
        forest: {
          midDark: "#182b2c",
          midBase: "#26453e",
          midHi: "#446b54",
          accent: "#52372a",
          accentHi: "#7d5940",
          groundA: "#304237",
          groundB: "#40362e",
          groundLine: "#1f2b25",
          groundHi: "#54664a",
        },
        town: {
          midDark: "#332b38",
          midBase: "#594d57",
          midHi: "#8c7e84",
          accent: "#7d3b37",
          accentHi: "#ab5e52",
          groundA: "#474352",
          groundB: "#383545",
          groundLine: "#262330",
          groundHi: "#696475",
        },
        mountain: {
          midDark: "#293247",
          midBase: "#45536e",
          midHi: "#788ba6",
          accent: "#c0d0de",
          accentHi: "#e6eff5",
          groundA: "#485266",
          groundB: "#374054",
          groundLine: "#232a3b",
          groundHi: "#a4b7cc",
        },
        castle: {
          midDark: "#1e1c2c",
          midBase: "#343247",
          midHi: "#5c5a75",
          accent: "#7d2433",
          accentHi: "#b3404c",
          groundA: "#323142",
          groundB: "#262536",
          groundLine: "#191826",
          groundHi: "#4e4d63",
        },
      },
      toneShift: -0.08,
    },
  }),
  octopath_dawn: buildHd2dPalette({
    name: "HD-2D 晨光",
    K0: "#1c182c",
    K1: "#352e4a",
    K2: "#9a91b0",
    K3: "#faf5e8",
    DIORAMA: {
      atmo: {
        day: {
          skyTop: "#4c80b0",
          skyMid: "#7cb0d4",
          skyLow: "#c6dfeb",
          skyGlow: "#faf0d2",
          cloudHi: "#fffaf0",
          cloudLo: "#c7d7e6",
          far1: "#7e99b8",
          far2: "#607a9c",
          farRim: "#dbe8f2",
          haze: "#d5e4eb",
          beam: "rgba(255,248,214,0.15)",
          light: "#ffe182",
          lightCore: "#fff9de",
          groundTint: "#4b6352",
          vigTint: "#2f3d54",
        },
        dusk: {
          skyTop: "#3c3666",
          skyMid: "#7d567a",
          skyLow: "#d4846e",
          skyGlow: "#fac282",
          cloudHi: "#fce0b8",
          cloudLo: "#9e6478",
          far1: "#6a5275",
          far2: "#4e3c5e",
          farRim: "#ebac88",
          haze: "#c98b81",
          beam: "rgba(255,210,140,0.15)",
          light: "#ffc86e",
          lightCore: "#fff4c9",
          groundTint: "#4a3f48",
          vigTint: "#2e203b",
        },
        night: {
          skyTop: "#182140",
          skyMid: "#26355e",
          skyLow: "#3a4c78",
          skyGlow: "#526594",
          cloudHi: "#6c7fab",
          cloudLo: "#2d3b61",
          far1: "#324169",
          far2: "#243052",
          farRim: "#758bbf",
          haze: "#3b4e7d",
          beam: "rgba(170,210,255,0.12)",
          light: "#ffb857",
          lightCore: "#fff3c4",
          groundTint: "#27324a",
          vigTint: "#161c33",
        },
        war: {
          skyTop: "#302333",
          skyMid: "#5c323d",
          skyLow: "#9e4744",
          skyGlow: "#e37e54",
          cloudHi: "#c77563",
          cloudLo: "#4d2d38",
          far1: "#52323e",
          far2: "#3b2430",
          farRim: "#d67d60",
          haze: "#804444",
          beam: "rgba(255,148,92,0.14)",
          light: "#ff994d",
          lightCore: "#ffe8ad",
          groundTint: "#3b2d32",
          vigTint: "#261820",
        },
      },
      biomes: {
        ruins: {
          midDark: "#42485c",
          midBase: "#666e82",
          midHi: "#9ba2b5",
          accent: "#5c8c6c",
          accentHi: "#8fba90",
          groundA: "#575b6b",
          groundB: "#464a5c",
          groundLine: "#343747",
          groundHi: "#7c8194",
        },
        forest: {
          midDark: "#284544",
          midBase: "#3b665a",
          midHi: "#649174",
          accent: "#735140",
          accentHi: "#a3785b",
          groundA: "#485e4e",
          groundB: "#5c4e43",
          groundLine: "#32453b",
          groundHi: "#758c68",
        },
        town: {
          midDark: "#4b4152",
          midBase: "#7a6b78",
          midHi: "#b0a0a6",
          accent: "#a3544e",
          accentHi: "#d17e70",
          groundA: "#635f6e",
          groundB: "#524f61",
          groundLine: "#3c394a",
          groundHi: "#8a8599",
        },
        mountain: {
          midDark: "#3f4b66",
          midBase: "#627391",
          midHi: "#9badc7",
          accent: "#e0ecf5",
          accentHi: "#f7fbff",
          groundA: "#647187",
          groundB: "#505c75",
          groundLine: "#384259",
          groundHi: "#c9d9eb",
        },
        castle: {
          midDark: "#312f45",
          midBase: "#4d4b66",
          midHi: "#7c7a96",
          accent: "#a33748",
          accentHi: "#d65a66",
          groundA: "#4b4a5e",
          groundB: "#3b3a4f",
          groundLine: "#2a293b",
          groundHi: "#6c6b85",
        },
      },
      toneShift: 0.08,
    },
  }),
});

export interface PaletteRegistry {
  normalizePaletteId(id?: string): string;
  registerPalette(id: string, pal: Hd2dPalette): boolean;
  getPalette(overrideId?: string): Hd2dPalette;
  listPaletteIds(): string[];
  setDefaultPaletteId(id: string): string;
}

export function createPaletteRegistry(defaultId = "octopath_hd2d"): PaletteRegistry {
  const custom = new Map<string, Hd2dPalette>();
  let activeId = defaultId;

  const normalizePaletteId = (id?: string): string => {
    const key = String(id || "").trim();
    if (key && (custom.has(key) || Object.hasOwn(BUILTIN_PALETTES, key))) {
      return key;
    }
    return "octopath_hd2d";
  };

  return {
    normalizePaletteId,
    registerPalette(id: string, pal: Hd2dPalette): boolean {
      const key = String(id || "").trim();
      if (!key) return false;
      custom.set(key, pal);
      return true;
    },
    getPalette(overrideId?: string): Hd2dPalette {
      const key = normalizePaletteId(overrideId || activeId);
      return custom.get(key) ?? BUILTIN_PALETTES[key] ?? BUILTIN_PALETTES.octopath_hd2d;
    },
    listPaletteIds(): string[] {
      return [...Object.keys(BUILTIN_PALETTES), ...custom.keys()];
    },
    setDefaultPaletteId(id: string): string {
      activeId = normalizePaletteId(id);
      return activeId;
    },
  };
}

export function getTone(pal: Hd2dPalette, key?: string): ToneRamp {
  if (key === "RED" || key === "GOLD" || key === "CYAN" || key === "GREEN" || key === "VIOLET") {
    return pal[key];
  }
  return pal.GOLD;
}

export function resolveDioramaTheme(
  pal: Hd2dPalette,
  biome?: string,
  atmo?: string,
): {
  atmoKey: AtmoKey;
  biomeKey: BiomeKey;
  atmo: Hd2dPalette["DIORAMA"]["atmo"][AtmoKey];
  biome: Hd2dPalette["DIORAMA"]["biomes"][BiomeKey];
} {
  const atmoKey: AtmoKey =
    atmo === "day" || atmo === "dusk" || atmo === "night" || atmo === "war" ? atmo : "night";
  const biomeKey: BiomeKey =
    biome === "ruins" ||
    biome === "forest" ||
    biome === "town" ||
    biome === "mountain" ||
    biome === "castle"
      ? biome
      : "ruins";
  const a = pal.DIORAMA.atmo[atmoKey];
  const b = pal.DIORAMA.biomes[biomeKey];
  const tintW =
    atmoKey === "night" ? 0.46 : atmoKey === "war" ? 0.34 : atmoKey === "dusk" ? 0.24 : 0.08;
  const gW =
    atmoKey === "night" ? 0.48 : atmoKey === "war" ? 0.36 : atmoKey === "dusk" ? 0.24 : 0.12;
  const litAccent = atmoKey === "night" ? 0.26 : atmoKey === "war" ? 0.2 : 0.08;
  return {
    atmoKey,
    biomeKey,
    atmo: a,
    biome: {
      midDark: mixHex(b.midDark, a.far2, tintW),
      midBase: mixHex(b.midBase, a.far1, tintW * 0.85),
      midHi: mixHex(b.midHi, a.farRim, tintW * 0.7),
      accent: mixHex(b.accent, a.light, litAccent),
      accentHi: mixHex(b.accentHi, a.lightCore, litAccent + 0.08),
      groundA: mixHex(b.groundA, a.groundTint, gW),
      groundB: mixHex(b.groundB, a.groundTint, gW),
      groundLine: mixHex(b.groundLine, a.vigTint, gW * 0.9),
      groundHi: mixHex(b.groundHi, a.farRim, tintW * 0.55),
    },
  };
}

export const WEAPON_ICONS_16: Readonly<Record<string, readonly string[]>> = Object.freeze({
  sword: [
    "............KKK.",
    "...........KWWK.",
    "..........KWHWK.",
    ".........KWHWK..",
    "........KWHWK...",
    ".......KWHWK....",
    "......KWHWK.....",
    ".....KWHWK......",
    "....KWHWK.......",
    "..KKWHWK........",
    ".KAAKKK.........",
    "..KKAAK.........",
    "..KAK.KK........",
    ".KAK............",
    "KHK.............",
    "KK..............",
  ],
  axe: [
    "................",
    ".......KKKKKK...",
    "......KWWWWWKK..",
    ".....KWHHAAAAWK.",
    ".....KWHAAAAWWK.",
    "......KKKAAWWWK.",
    "........KAKKKK..",
    ".......KAK......",
    "......KAK.......",
    ".....KAK........",
    "....KAK.........",
    "...KAK..........",
    "..KAK...........",
    ".KAK............",
    "KK..............",
    "................",
  ],
  spear: [
    "............KK..",
    "...........KWWK.",
    "..........KWHWK.",
    ".........KWHWWK.",
    "........KAAWWK..",
    "........KKKAK...",
    ".......KAK......",
    "......KAK.......",
    ".....KAK........",
    "....KAK.........",
    "...KAK..........",
    "..KAK...........",
    ".KAK............",
    "KAK.............",
    "KK..............",
    "................",
  ],
  hammer: [
    "................",
    ".....KKKKKKKK...",
    "....KWWWWWWWWK..",
    "....KGGHHHHGGK..",
    "....KGGAAAAGGK..",
    "....KKKKKKKKKK..",
    ".......KAK......",
    ".......KAK......",
    ".......KAK......",
    ".......KAK......",
    ".......KAK......",
    ".......KAK......",
    ".......KAK......",
    ".......KHK......",
    ".......KK.......",
    "................",
  ],
  bow: [
    ".....KKKK.......",
    "....KAAWK.......",
    "...KAK..WK......",
    "..KAK....WK.....",
    ".KAK.....WWK....",
    ".KAK.....K.WK...",
    "KAK......K..WK..",
    "KAK......K..WHK.",
    "KAK......K..WK..",
    ".KAK.....K.WK...",
    ".KAK.....WWK....",
    "..KAK....WK.....",
    "...KAK..WK......",
    "....KAAWK.......",
    ".....KKKK.......",
    "................",
  ],
  crossbow: [
    "................",
    "......KKKK......",
    ".....KAAWK......",
    "....KAK.K.......",
    "..KKKKKKKKKKKKK.",
    ".KWWWWWWWWWWWHK.",
    "..KKKGGGGKKKKKK.",
    "....KAK.KGGK....",
    ".....KAAWKGK....",
    "......KKKKKK....",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
  ],
  gun: [
    "................",
    "................",
    "................",
    "..KKKKKKKKKKKKK.",
    ".KWWWWWWWWWWWHK.",
    ".KGGGGGGGGGAAAK.",
    ".KKKGGGGKKKKKKK.",
    "...KGGGK.KAK....",
    "..KGGGK..KK.....",
    "..KGGK..........",
    ".KGGK...........",
    ".KAK............",
    ".KK.............",
    "................",
    "................",
    "................",
  ],
  staff: [
    ".........KKKK...",
    "........KHHHHK..",
    ".......KHWAAWHK.",
    ".......KWAWWAWK.",
    "........KHHHHK..",
    "........KKAAKK..",
    ".......KAK..K...",
    "......KAK.......",
    ".....KAK........",
    "....KAK.........",
    "...KAK..........",
    "..KAK...........",
    ".KAK............",
    "KAK.............",
    "KK..............",
    "................",
  ],
  flask: [
    "......KKKK......",
    ".....KWWWWK.....",
    "......KGGK......",
    "......KGGK......",
    ".....KGGGGK.....",
    "....KGWAAWGK....",
    "...KGWAHHAWGK...",
    "..KGWAHHHHWWGK..",
    "..KGAAAAAAAAWK..",
    "..KGAAAAAAAAWK..",
    "..KGAAAHHAAAWK..",
    "...KGAAAAAAWK...",
    "....KGGGGGGK....",
    ".....KKKKKK.....",
    "................",
    "................",
  ],
  grenade: [
    "........KKK.....",
    ".......KHHWK....",
    "......KKAK......",
    "....KKKKKKKK....",
    "...KGGWWWWGGK...",
    "..KGWWAAAAWWGK..",
    "..KGWAHHHHWWGK..",
    "..KGGWAAAAWGGK..",
    "..KGGGGGGGGGGK..",
    "..KGWWAAAAWWGK..",
    "...KGAAAAAAWK...",
    "....KGGGGGGK....",
    ".....KKKKKK.....",
    "................",
    "................",
    "................",
  ],
  trap: [
    "................",
    "................",
    "................",
    "....KKKKKKKK....",
    "...KGGGGGGGGK...",
    "..KGWWKAAKWWGK..",
    "..KGWKAHHAKWGK..",
    ".KGGWKAHHAKWGGK.",
    ".KGGGGKAAKGGGGK.",
    ".KKKKKKKKKKKKKK.",
    "..KWWK....KWWK..",
    "...KK......KK...",
    "................",
    "................",
    "................",
    "................",
  ],
  shield: [
    "................",
    "..KKKKKKKKKKKK..",
    ".KWWWWWWWWWWWWK.",
    ".KWAAAAAAAAAWWK.",
    ".KWAHHHHHHHHWWK.",
    ".KWAHWWWWWWHWWK.",
    ".KWAHWAAAWWHWWK.",
    "..KWAHWWWHWWWK..",
    "..KWAHHHHHWWWK..",
    "...KWAHHHWWWK...",
    "....KWAAAWWK....",
    ".....KWAWWK.....",
    "......KWWK......",
    ".......KK.......",
    "................",
    "................",
  ],
  relic: [
    ".....KKKKKK.....",
    "....KWWWWWWK....",
    "...KWAAAAAAWK...",
    "..KWAHHHHHHAWK..",
    "..KWAHWWWWHAAK..",
    "..KWAHWAAWHAAK..",
    "..KWAHWWWWHAAK..",
    "..KWAHHHHHHAWK..",
    "...KWAAAAAAWK...",
    "....KWWWWWWK....",
    ".....KKAAKK.....",
    "....KAAAAAAK....",
    "...KWWWWWWWWK...",
    "....KKKKKKKK....",
    "................",
    "................",
  ],
});

export function classifyWeaponIcon(name?: string, desc?: string, mode?: string): string {
  const full = `${name || ""} ${desc || ""}`;
  if (mode === "field_deploy") return /地雷|绊雷|陷阱|捕兽/.test(full) ? "trap" : "grenade";
  if (mode === "self_apply") return /盾|甲/.test(full) ? "shield" : "flask";
  if (/弩/.test(full)) return "crossbow";
  if (/弓|箭/.test(full)) return "bow";
  if (/手雷|炸弹|燃烧瓶|烟雾|闪光/.test(full)) return "grenade";
  if (/霰弹|步枪|手枪|左轮|机枪|狙击|火枪|枪管|火器/.test(full)) return "gun";
  if (/法杖|魔杖|权杖|法典|圣徽/.test(full)) return "staff";
  if (/长矛|战矛|长枪|骑枪|长戟|标枪|矛|戟/.test(full)) return "spear";
  if (/战斧|巨斧|斧|镰/.test(full)) return "axe";
  if (/战锤|重锤|锤|槌|棍|棒/.test(full)) return "hammer";
  if (/剑|刀|刃|匕首/.test(full)) return "sword";
  if (/盾/.test(full)) return "shield";
  return "relic";
}

export const PX_GLYPH_5: Readonly<Record<string, readonly string[]>> = Object.freeze({
  "0": ["111", "101", "101", "101", "111"],
  "1": ["010", "110", "010", "010", "111"],
  "2": ["111", "001", "111", "100", "111"],
  "3": ["111", "001", "111", "001", "111"],
  "4": ["101", "101", "111", "001", "001"],
  "5": ["111", "100", "111", "001", "111"],
  "6": ["111", "100", "111", "101", "111"],
  "7": ["111", "001", "001", "010", "010"],
  "8": ["111", "101", "111", "101", "111"],
  "9": ["111", "101", "111", "001", "111"],
  "-": ["000", "000", "111", "000", "000"],
  "+": ["000", "010", "111", "010", "000"],
  X: ["000", "101", "010", "101", "000"],
  "!": ["010", "010", "010", "000", "010"],
  A: ["010", "101", "111", "101", "101"],
  B: ["110", "101", "110", "101", "110"],
  C: ["111", "100", "100", "100", "111"],
  D: ["110", "101", "101", "101", "110"],
  E: ["111", "100", "110", "100", "111"],
  F: ["111", "100", "110", "100", "100"],
  G: ["111", "100", "101", "101", "111"],
  H: ["101", "101", "111", "101", "101"],
  I: ["111", "010", "010", "010", "111"],
  K: ["101", "101", "110", "101", "101"],
  L: ["100", "100", "100", "100", "111"],
  M: ["101", "111", "111", "101", "101"],
  N: ["111", "101", "101", "101", "101"],
  O: ["111", "101", "101", "101", "111"],
  P: ["111", "101", "111", "100", "100"],
  R: ["110", "101", "110", "101", "101"],
  S: ["111", "100", "111", "001", "111"],
  T: ["111", "010", "010", "010", "010"],
  U: ["101", "101", "101", "101", "111"],
  V: ["101", "101", "101", "101", "010"],
  W: ["101", "101", "111", "111", "101"],
  " ": ["00", "00", "00", "00", "00"],
});

export const PX_ICON_5: Readonly<Record<string, readonly string[]>> = Object.freeze({
  crit: ["00100", "01110", "11111", "01110", "00100"],
  heal: ["00100", "00100", "11111", "00100", "00100"],
  shield: ["11111", "11111", "11111", "01110", "00100"],
  true_d: ["00100", "01010", "10101", "01010", "00100"],
  cc: ["11111", "10001", "10101", "10001", "11111"],
  warp: ["10101", "01010", "10101", "01010", "10101"],
  ko: ["10001", "01010", "00100", "01010", "10001"],
});

export function measurePixelText(text: string, scale = 1): number {
  const s = String(text || "").toUpperCase();
  let w = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s.charAt(i);
    const g = PX_GLYPH_5[ch];
    const glyphW = g?.[0] ? g[0].length : 3;
    w += glyphW * scale + scale;
  }
  return Math.max(0, w - scale);
}

export const PORTRAIT_HAIR_RAMPS: readonly PortraitHairRamp[] = Object.freeze([
  { hi: "#f2c97d", mid: "#c48a3b", dark: "#784926", out: "#3b2117" },
  { hi: "#c98863", mid: "#8c4f38", dark: "#542a24", out: "#2e1618" },
  { hi: "#f07b6e", mid: "#c23f48", dark: "#702033", out: "#361321" },
  { hi: "#7fa8e8", mid: "#4266b0", dark: "#26386e", out: "#161e3d" },
  { hi: "#f2f5fa", mid: "#bcc7d9", dark: "#75829e", out: "#32384f" },
  { hi: "#8cd487", mid: "#459460", dark: "#235942", out: "#152e27" },
  { hi: "#d49bf5", mid: "#8d53bd", dark: "#4f2878", out: "#271540" },
  { hi: "#8c94b3", mid: "#505675", dark: "#2d304a", out: "#19192b" },
]);

export const PORTRAIT_SKIN_RAMPS: readonly PortraitSkinRamp[] = Object.freeze([
  { hi: "#fff1e0", mid: "#f5c79e", dark: "#c98867", out: "#78463a", blush: "#f29b9b" },
  { hi: "#fbe4ca", mid: "#e8b387", dark: "#b87654", out: "#6b3c31", blush: "#e88b8b" },
  { hi: "#e6c29c", mid: "#c99368", dark: "#945d42", out: "#573128", blush: "#d67c7c" },
  { hi: "#f5ebec", mid: "#d9ccd4", dark: "#9e8fa3", out: "#574a63", blush: "#cf9cb8" },
]);

export const PORTRAIT_BEAST_RAMPS: readonly PortraitHairRamp[] = Object.freeze([
  { hi: "#d9a473", mid: "#9e643c", dark: "#5e3628", out: "#301a18" },
  { hi: "#c9d1de", mid: "#828da3", dark: "#4b526b", out: "#242738" },
  { hi: "#eb8967", mid: "#b8483c", dark: "#6e2329", out: "#36131c" },
  { hi: "#f2f7fc", mid: "#bcd0e3", dark: "#728ba8", out: "#33415c" },
]);

export function computeStageMetrics(
  w?: number,
  h?: number,
  vw?: number,
  vh?: number,
): StageMetrics {
  const sw = Math.max(1, Number(w) || 320);
  const sh = Math.max(1, Number(h) || 96);
  const vW = Math.max(80, Math.floor(Number(vw) || sw / 2));
  const vH = Math.max(40, Math.floor(Number(vh) || sh / 2));
  const scaleX = clamp(vW / 240, 0.56, 1.0);
  const scaleY = clamp(vH / 72, 0.72, 1.0);
  const scale = Math.min(scaleX, scaleY);
  const pxScale = Math.min(sw / vW, sh / vH);
  const tier: StageMetrics["tier"] = sw < 340 ? "compact" : sw < 460 ? "mobile" : "wide";
  const isNarrow = sw < 430;
  const isCompact = tier === "compact";
  const padX = clamp(Math.round(vW * 0.06), 6, 16);
  const padTop = clamp(Math.round(vH * 0.11), 5, 10);
  const padBot = clamp(Math.round(vH * 0.07), 3, 6);
  const safeBox: SafeBox = {
    x0: padX,
    x1: Math.max(padX + 16, vW - padX),
    y0: padTop,
    y1: Math.max(padTop + 16, vH - padBot),
    w: Math.max(16, vW - padX * 2),
    h: Math.max(16, vH - padTop - padBot),
  };
  return {
    w: sw,
    h: sh,
    vw: vW,
    vh: vH,
    scaleX,
    scaleY,
    scale,
    pxScale,
    tier,
    isNarrow,
    isCompact,
    padX,
    padTop,
    padBot,
    safeBox,
  };
}

export function clampToSafeBox(
  cx: number,
  cy: number,
  halfW: number,
  halfH: number,
  safeBox?: SafeBox | null,
): SafeBoxClampResult {
  if (!safeBox) return { x: cx, y: cy, fitScale: 1, clampedX: false, clampedY: false };
  const hw = Math.max(0, Number(halfW) || 0);
  const hh = Math.max(0, Number(halfH) || 0);
  const fitX = hw * 2 > safeBox.w && hw > 0 ? safeBox.w / (hw * 2) : 1;
  const fitY = hh * 2 > safeBox.h && hh > 0 ? safeBox.h / (hh * 2) : 1;
  const fitScale = Math.min(1, fitX, fitY);
  const effHw = hw * fitScale;
  const effHh = hh * fitScale;
  const minX = safeBox.x0 + effHw;
  const maxX = safeBox.x1 - effHw;
  const minY = safeBox.y0 + effHh;
  const maxY = safeBox.y1 - effHh;
  const x = minX <= maxX ? clamp(cx, minX, maxX) : (safeBox.x0 + safeBox.x1) / 2;
  const y = minY <= maxY ? clamp(cy, minY, maxY) : (safeBox.y0 + safeBox.y1) / 2;
  return { x, y, fitScale, clampedX: Math.abs(x - cx) > 0.01, clampedY: Math.abs(y - cy) > 0.01 };
}

export function getElemRamp(
  pal: Hd2dPalette,
  key: ElemRampKey,
): Hd2dPalette["ELEM_RAMPS"][ElemRampKey] {
  return pal.ELEM_RAMPS[key];
}

export type { ToneKey };
