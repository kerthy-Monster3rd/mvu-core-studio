const hn = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5]
];
function E(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function I(e, t, n) {
  return e < t ? t : Math.min(e, n);
}
function mn(e, t, n) {
  return e + (t - e) * I(n, 0, 1);
}
function gn(e) {
  const t = I(e, 0, 1);
  return t * t;
}
function pn(e) {
  const t = I(e, 0, 1);
  return 1 - (1 - t) * (1 - t);
}
function bn(e) {
  return 1 - (1 - I(e, 0, 1)) ** 3;
}
function yn(e) {
  const t = I(e, 0, 1);
  return t >= 1 ? 1 : 1 - 2 ** (-10 * t);
}
function rt(e) {
  const t = String(e);
  let n = 2166136261;
  for (let a = 0; a < t.length; a++)
    n ^= t.charCodeAt(a), n = Math.imul(n, 16777619) >>> 0;
  return n >>> 0;
}
function Kn(e) {
  let t = e >>> 0 || 2654435769;
  return () => (t ^= t << 13 >>> 0, t ^= t >>> 17, t ^= t << 5 >>> 0, (t >>> 0) / 4294967296);
}
function j(e, t, n) {
  const a = I(n, 0, 1), r = String(e || "#181425").replace("#", ""), s = String(t || "#f7f1e1").replace("#", ""), o = (y, x, _) => {
    const u = parseInt(y.slice(x, x + 2), 16);
    return Number.isFinite(u) ? u : _;
  }, i = o(r, 0, 24), f = o(r, 2, 20), c = o(r, 4, 37), l = o(s, 0, 247), g = o(s, 2, 241), h = o(s, 4, 225), d = I(Math.round(i + (l - i) * a), 0, 255), m = I(Math.round(f + (g - f) * a), 0, 255), p = I(Math.round(c + (h - c) * a), 0, 255);
  return `#${d.toString(16).padStart(2, "0")}${m.toString(16).padStart(2, "0")}${p.toString(16).padStart(2, "0")}`;
}
function An(e, t) {
  const n = String(e || "#181425").replace("#", ""), a = (i, f) => {
    const c = parseInt(n.slice(i, i + 2), 16);
    return Number.isFinite(c) ? c : f;
  }, r = a(0, 24), s = a(2, 20), o = a(4, 37);
  return `rgba(${r},${s},${o},${I(t, 0, 1).toFixed(3)})`;
}
function ke(e) {
  const t = e ?? {};
  return {
    name: t.name || "HD-2D 全彩",
    mode: "hd2d_fullcolor",
    K0: t.K0 || "#181425",
    K1: t.K1 || "#2c2540",
    K2: t.K2 || "#8c83a3",
    K3: t.K3 || "#f7f1e1",
    RED: t.RED || { hi: "#ffd4cc", mid: "#e24a53", dark: "#802336", outline: "#3b1523" },
    GOLD: t.GOLD || { hi: "#fff4c4", mid: "#e6b245", dark: "#8c5a20", outline: "#3f2614" },
    CYAN: t.CYAN || { hi: "#d6f8ff", mid: "#48b8dc", dark: "#1f5a7a", outline: "#152a42" },
    GREEN: t.GREEN || { hi: "#d8ffdf", mid: "#48bd78", dark: "#206244", outline: "#142f26" },
    VIOLET: t.VIOLET || { hi: "#f0d8ff", mid: "#a86ee8", dark: "#542d85", outline: "#271742" },
    OUTLINE: t.OUTLINE || {
      ink: "#1e162b",
      warm: "#36201a",
      cool: "#17223a",
      moss: "#1b2d22",
      stone: "#252436"
    },
    ELEM_RAMPS: t.ELEM_RAMPS || {
      fire: { core: "#fff7d6", hi: "#ffb347", mid: "#e64935", dark: "#7a1f32", outline: "#381220" },
      ice: { core: "#f0fcff", hi: "#9cebff", mid: "#48a4db", dark: "#234a80", outline: "#162344" },
      lightning: {
        core: "#f7fbff",
        hi: "#ffe96b",
        mid: "#569ef2",
        dark: "#30438a",
        outline: "#1a204a"
      },
      poison: {
        core: "#f0ffba",
        hi: "#8be04e",
        mid: "#38995a",
        dark: "#254a42",
        outline: "#172928"
      },
      holy: { core: "#fffdf2", hi: "#ffe57f", mid: "#e0a238", dark: "#8a5223", outline: "#3d2415" },
      void: { core: "#f7deff", hi: "#d678f2", mid: "#8638ba", dark: "#3f1c66", outline: "#1e1036" },
      steel: {
        core: "#f5f8ff",
        hi: "#c9d7e8",
        mid: "#7d8fa8",
        dark: "#414b66",
        outline: "#1f2336"
      }
    },
    STAND_MATS: t.STAND_MATS || {
      hero_walnut: {
        body: "#4a2e23",
        shade: "#2f1c18",
        bevel: "#7a4f38",
        trim: "#c99342",
        trimHi: "#ffe599",
        slot: "#21151c",
        outline: "#241418"
      },
      ally_ivory: {
        body: "#5a5669",
        shade: "#393647",
        bevel: "#8b879e",
        trim: "#b8cde0",
        trimHi: "#eff7ff",
        slot: "#242233",
        outline: "#1e1b2e"
      },
      foe_obsidian: {
        body: "#2e2b3d",
        shade: "#1c1a29",
        bevel: "#4b4761",
        trim: "#787b94",
        trimHi: "#b4bad4",
        slot: "#161421",
        outline: "#151221"
      },
      boss_crimson: {
        body: "#36202c",
        shade: "#20131d",
        bevel: "#5c3142",
        trim: "#b83d4b",
        trimHi: "#ff969e",
        slot: "#1a1019",
        outline: "#1f101a"
      }
    },
    DIORAMA: t.DIORAMA || {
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
          vigTint: "#253147"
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
          vigTint: "#24182e"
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
          vigTint: "#101426"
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
          vigTint: "#1d1218"
        }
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
          groundHi: "#6b7082"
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
          groundHi: "#647858"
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
          groundHi: "#787385"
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
          groundHi: "#b8c9db"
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
          groundHi: "#5c5b73"
        }
      },
      toneShift: t.toneShift ?? 0
    }
  };
}
const le = Object.freeze({
  octopath_hd2d: ke({ name: "HD-2D 全彩" }),
  octopath_cinematic: ke({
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
          vigTint: "#1a2336"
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
          vigTint: "#1a1124"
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
          vigTint: "#0b0e1c"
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
          vigTint: "#140c12"
        }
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
          groundHi: "#5d6275"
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
          groundHi: "#54664a"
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
          groundHi: "#696475"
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
          groundHi: "#a4b7cc"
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
          groundHi: "#4e4d63"
        }
      },
      toneShift: -0.08
    }
  }),
  octopath_dawn: ke({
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
          vigTint: "#2f3d54"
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
          vigTint: "#2e203b"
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
          vigTint: "#161c33"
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
          vigTint: "#261820"
        }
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
          groundHi: "#7c8194"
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
          groundHi: "#758c68"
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
          groundHi: "#8a8599"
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
          groundHi: "#c9d9eb"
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
          groundHi: "#6c6b85"
        }
      },
      toneShift: 0.08
    }
  })
});
function xn(e = "octopath_hd2d") {
  const t = /* @__PURE__ */ new Map();
  let n = e;
  const a = (r) => {
    const s = String(r || "").trim();
    return s && (t.has(s) || Object.hasOwn(le, s)) ? s : "octopath_hd2d";
  };
  return {
    normalizePaletteId: a,
    registerPalette(r, s) {
      const o = String(r || "").trim();
      return o ? (t.set(o, s), !0) : !1;
    },
    getPalette(r) {
      const s = a(r || n);
      return t.get(s) ?? le[s] ?? le.octopath_hd2d;
    },
    listPaletteIds() {
      return [...Object.keys(le), ...t.keys()];
    },
    setDefaultPaletteId(r) {
      return n = a(r), n;
    }
  };
}
function Mn(e, t) {
  return t === "RED" || t === "GOLD" || t === "CYAN" || t === "GREEN" || t === "VIOLET" ? e[t] : e.GOLD;
}
function kn(e, t, n) {
  const a = n === "day" || n === "dusk" || n === "night" || n === "war" ? n : "night", r = t === "ruins" || t === "forest" || t === "town" || t === "mountain" || t === "castle" ? t : "ruins", s = e.DIORAMA.atmo[a], o = e.DIORAMA.biomes[r], i = a === "night" ? 0.46 : a === "war" ? 0.34 : a === "dusk" ? 0.24 : 0.08, f = a === "night" ? 0.48 : a === "war" ? 0.36 : a === "dusk" ? 0.24 : 0.12, c = a === "night" ? 0.26 : a === "war" ? 0.2 : 0.08;
  return {
    atmoKey: a,
    biomeKey: r,
    atmo: s,
    biome: {
      midDark: j(o.midDark, s.far2, i),
      midBase: j(o.midBase, s.far1, i * 0.85),
      midHi: j(o.midHi, s.farRim, i * 0.7),
      accent: j(o.accent, s.light, c),
      accentHi: j(o.accentHi, s.lightCore, c + 0.08),
      groundA: j(o.groundA, s.groundTint, f),
      groundB: j(o.groundB, s.groundTint, f),
      groundLine: j(o.groundLine, s.vigTint, f * 0.9),
      groundHi: j(o.groundHi, s.farRim, i * 0.55)
    }
  };
}
const Sn = Object.freeze({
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
    "KK.............."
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
    "................"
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
    "................"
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
    "................"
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
    "................"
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
    "................"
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
    "................"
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
    "................"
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
    "................"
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
    "................"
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
    "................"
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
    "................"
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
    "................"
  ]
});
function _n(e, t, n) {
  const a = `${e || ""} ${t || ""}`;
  return n === "field_deploy" ? /地雷|绊雷|陷阱|捕兽/.test(a) ? "trap" : "grenade" : n === "self_apply" ? /盾|甲/.test(a) ? "shield" : "flask" : /弩/.test(a) ? "crossbow" : /弓|箭/.test(a) ? "bow" : /手雷|炸弹|燃烧瓶|烟雾|闪光/.test(a) ? "grenade" : /霰弹|步枪|手枪|左轮|机枪|狙击|火枪|枪管|火器/.test(a) ? "gun" : /法杖|魔杖|权杖|法典|圣徽/.test(a) ? "staff" : /长矛|战矛|长枪|骑枪|长戟|标枪|矛|戟/.test(a) ? "spear" : /战斧|巨斧|斧|镰/.test(a) ? "axe" : /战锤|重锤|锤|槌|棍|棒/.test(a) ? "hammer" : /剑|刀|刃|匕首/.test(a) ? "sword" : /盾/.test(a) ? "shield" : "relic";
}
const ot = Object.freeze({
  0: ["111", "101", "101", "101", "111"],
  1: ["010", "110", "010", "010", "111"],
  2: ["111", "001", "111", "100", "111"],
  3: ["111", "001", "111", "001", "111"],
  4: ["101", "101", "111", "001", "001"],
  5: ["111", "100", "111", "001", "111"],
  6: ["111", "100", "111", "101", "111"],
  7: ["111", "001", "001", "010", "010"],
  8: ["111", "101", "111", "101", "111"],
  9: ["111", "101", "111", "001", "111"],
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
  " ": ["00", "00", "00", "00", "00"]
}), wn = Object.freeze({
  crit: ["00100", "01110", "11111", "01110", "00100"],
  heal: ["00100", "00100", "11111", "00100", "00100"],
  shield: ["11111", "11111", "11111", "01110", "00100"],
  true_d: ["00100", "01010", "10101", "01010", "00100"],
  cc: ["11111", "10001", "10101", "10001", "11111"],
  warp: ["10101", "01010", "10101", "01010", "10101"],
  ko: ["10001", "01010", "00100", "01010", "10001"]
});
function Wn(e, t = 1) {
  const n = String(e || "").toUpperCase();
  let a = 0;
  for (let r = 0; r < n.length; r++) {
    const s = n.charAt(r), o = ot[s], i = o != null && o[0] ? o[0].length : 3;
    a += i * t + t;
  }
  return Math.max(0, a - t);
}
const vn = Object.freeze([
  { hi: "#f2c97d", mid: "#c48a3b", dark: "#784926", out: "#3b2117" },
  { hi: "#c98863", mid: "#8c4f38", dark: "#542a24", out: "#2e1618" },
  { hi: "#f07b6e", mid: "#c23f48", dark: "#702033", out: "#361321" },
  { hi: "#7fa8e8", mid: "#4266b0", dark: "#26386e", out: "#161e3d" },
  { hi: "#f2f5fa", mid: "#bcc7d9", dark: "#75829e", out: "#32384f" },
  { hi: "#8cd487", mid: "#459460", dark: "#235942", out: "#152e27" },
  { hi: "#d49bf5", mid: "#8d53bd", dark: "#4f2878", out: "#271540" },
  { hi: "#8c94b3", mid: "#505675", dark: "#2d304a", out: "#19192b" }
]), Hn = Object.freeze([
  { hi: "#fff1e0", mid: "#f5c79e", dark: "#c98867", out: "#78463a", blush: "#f29b9b" },
  { hi: "#fbe4ca", mid: "#e8b387", dark: "#b87654", out: "#6b3c31", blush: "#e88b8b" },
  { hi: "#e6c29c", mid: "#c99368", dark: "#945d42", out: "#573128", blush: "#d67c7c" },
  { hi: "#f5ebec", mid: "#d9ccd4", dark: "#9e8fa3", out: "#574a63", blush: "#cf9cb8" }
]), Rn = Object.freeze([
  { hi: "#d9a473", mid: "#9e643c", dark: "#5e3628", out: "#301a18" },
  { hi: "#c9d1de", mid: "#828da3", dark: "#4b526b", out: "#242738" },
  { hi: "#eb8967", mid: "#b8483c", dark: "#6e2329", out: "#36131c" },
  { hi: "#f2f7fc", mid: "#bcd0e3", dark: "#728ba8", out: "#33415c" }
]);
function On(e, t, n, a) {
  const r = Math.max(1, Number(e) || 320), s = Math.max(1, Number(t) || 96), o = Math.max(80, Math.floor(Number(n) || r / 2)), i = Math.max(40, Math.floor(Number(a) || s / 2)), f = I(o / 240, 0.56, 1), c = I(i / 72, 0.72, 1), l = Math.min(f, c), g = Math.min(r / o, s / i), h = r < 340 ? "compact" : r < 460 ? "mobile" : "wide", d = r < 430, m = h === "compact", p = I(Math.round(o * 0.06), 6, 16), y = I(Math.round(i * 0.11), 5, 10), x = I(Math.round(i * 0.07), 3, 6), _ = {
    x0: p,
    x1: Math.max(p + 16, o - p),
    y0: y,
    y1: Math.max(y + 16, i - x),
    w: Math.max(16, o - p * 2),
    h: Math.max(16, i - y - x)
  };
  return {
    w: r,
    h: s,
    vw: o,
    vh: i,
    scaleX: f,
    scaleY: c,
    scale: l,
    pxScale: g,
    tier: h,
    isNarrow: d,
    isCompact: m,
    padX: p,
    padTop: y,
    padBot: x,
    safeBox: _
  };
}
function Gn(e, t, n, a, r) {
  if (!r) return { x: e, y: t, fitScale: 1, clampedX: !1, clampedY: !1 };
  const s = Math.max(0, Number(n) || 0), o = Math.max(0, Number(a) || 0), i = s * 2 > r.w && s > 0 ? r.w / (s * 2) : 1, f = o * 2 > r.h && o > 0 ? r.h / (o * 2) : 1, c = Math.min(1, i, f), l = s * c, g = o * c, h = r.x0 + l, d = r.x1 - l, m = r.y0 + g, p = r.y1 - g, y = h <= d ? I(e, h, d) : (r.x0 + r.x1) / 2, x = m <= p ? I(t, m, p) : (r.y0 + r.y1) / 2;
  return { x: y, y: x, fitScale: c, clampedX: Math.abs(y - e) > 0.01, clampedY: Math.abs(x - t) > 0.01 };
}
const it = /* @__PURE__ */ new Set([
  "thermal_flame",
  "cryo_shard",
  "voltaic_arc",
  "holy_light",
  "shadow_void"
]), at = Object.freeze([
  {
    id: "realistic",
    label: "纯写实",
    allowedWindups: ["stance_brace", "reticle_lock", "converge", "pulse_charge", "aura_ring"],
    allowedTrajectories: [
      "close_slash",
      "cross_slash",
      "linear_thrust",
      "rapier_thrust",
      "point_burst",
      "hammer_smash",
      "arrow_shot",
      "crossbow_bolt",
      "ballistic_scatter",
      "arrow_volley",
      "arc_lob",
      "sky_drop",
      "tether_lash",
      "wrap_shield",
      "support_beam",
      "status_seal"
    ],
    allowedMaterials: ["steel", "kinetic_shock", "thermal_smoke", "caustic_mist"],
    allowedImpacts: ["cross_star", "shock_ring", "flame_spire", "toxic_bloom", "none"],
    allowedAftermaths: ["sparks_chips", "dust_debris", "embers_smoke", "shock_motes", "acid_drip"],
    semanticRules: [],
    palettePatch: null
  },
  {
    id: "fantasy",
    label: "原生西幻",
    allowedWindups: ["converge", "sky_rift", "pulse_charge", "aura_ring", "stance_brace"],
    allowedTrajectories: [
      "arcane_bolt",
      "multi_beam",
      "chain_zigzag",
      "shadow_rend",
      "close_slash",
      "linear_thrust",
      "hammer_smash",
      "arrow_shot",
      "wrap_shield",
      "support_beam",
      "status_seal"
    ],
    allowedMaterials: [
      "steel",
      "thermal_flame",
      "cryo_shard",
      "voltaic_arc",
      "caustic_mist",
      "holy_light",
      "shadow_void"
    ],
    allowedImpacts: [
      "cross_star",
      "shock_ring",
      "flame_spire",
      "prism_shatter",
      "arc_web",
      "toxic_bloom",
      "shadow_rift",
      "none"
    ],
    allowedAftermaths: [
      "sparks_chips",
      "dust_debris",
      "embers_smoke",
      "crystal_shards",
      "acid_drip",
      "shock_motes"
    ],
    semanticRules: [],
    palettePatch: null
  },
  {
    id: "alchemy_ext",
    label: "炼金火器",
    allowedWindups: ["reticle_lock", "converge", "pulse_charge"],
    allowedTrajectories: [
      "arc_lob",
      "ballistic_scatter",
      "tether_lash",
      "hammer_smash",
      "wrap_shield"
    ],
    allowedMaterials: ["steel", "thermal_smoke", "caustic_mist", "thermal_flame"],
    allowedImpacts: ["flame_spire", "toxic_bloom", "shock_ring"],
    allowedAftermaths: ["embers_smoke", "acid_drip", "sparks_chips"],
    semanticRules: [
      {
        id: "ext_alch_bomb",
        re: /炼金弹|炼金瓶|炼金炸弹|火药瓶/,
        form: "弹幕",
        weaponKey: "barrage_thrown",
        trajectory: "arc_lob",
        material: "caustic_mist",
        cadence: "delayed_burst",
        toneKey: "GREEN",
        topology: "attack"
      },
      {
        id: "ext_flail",
        re: /链锤|流星锤|铁链重锤/,
        form: "控制",
        weaponKey: "ctrl_tether",
        trajectory: "tether_lash",
        material: "steel",
        cadence: "standard",
        toneKey: "GOLD",
        topology: "attack"
      }
    ],
    palettePatch: null
  }
]);
function In() {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Set(["realistic", "fantasy"]), n = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), r = (o) => {
    for (const [i, f] of n.entries())
      f.ownerPackId === o && n.delete(i);
    for (const [i, f] of a.entries())
      f.ownerPackId === o && a.delete(i);
  };
  for (const o of at)
    e.set(o.id, o);
  const s = (o) => {
    const i = o != null && o.length ? o : [...t], f = [];
    for (const c of i) {
      const l = e.get(c);
      l && f.push(l);
    }
    if (!f.length) {
      const c = e.get("realistic");
      c && f.push(c);
    }
    return f;
  };
  return {
    register(o, i) {
      var l;
      const f = String(o || i.id || "").trim();
      if (!f) return !1;
      const c = e.get(f);
      return c && ((l = c.onUnload) == null || l.call(c), r(f)), e.set(f, {
        ...i,
        id: f,
        label: i.label || f,
        items: i.items ? [...i.items] : [],
        weaponVariants: i.weaponVariants ? [...i.weaponVariants] : [],
        vfx: i.vfx ? [...i.vfx] : []
      }), !0;
    },
    unregister(o) {
      var c;
      const i = String(o || "").trim();
      if (!i || i === "realistic") return !1;
      const f = e.get(i);
      return f ? ((c = f.onUnload) == null || c.call(f), r(i), e.delete(i), t.delete(i), t.size === 0 && t.add("realistic"), !0) : !1;
    },
    setEnabledPacks(o) {
      const i = /* @__PURE__ */ new Set();
      for (const f of o)
        e.has(f) && i.add(f);
      i.size === 0 && i.add("realistic"), t.clear();
      for (const f of i) t.add(f);
      return [...t];
    },
    enablePack(o) {
      return e.has(o) ? (t.add(o), !0) : !1;
    },
    disablePack(o) {
      return !t.has(o) || t.size <= 1 ? !1 : (t.delete(o), !0);
    },
    togglePack(o) {
      return e.has(o) ? t.has(o) ? (t.size <= 1 || t.delete(o), !1) : (t.add(o), !0) : !1;
    },
    getEnabledPackIds() {
      return [...t];
    },
    getEnabledPacks: s,
    composeEnvelope(o) {
      const i = s(o), f = (g) => {
        const h = /* @__PURE__ */ new Set();
        for (const d of i) {
          const m = g(d);
          if (m) for (const p of m) h.add(p);
        }
        return h.size ? [...h] : null;
      }, c = [];
      let l = !1;
      for (const g of i)
        if (g.semanticRules && c.push(...g.semanticRules), g.id === "fantasy" && (l = !0), g.allowedMaterials)
          for (const h of g.allowedMaterials)
            it.has(h) && (l = !0);
      return {
        allowedWindups: f((g) => g.allowedWindups),
        allowedTrajectories: f((g) => g.allowedTrajectories),
        allowedMaterials: f((g) => g.allowedMaterials),
        allowedImpacts: f((g) => g.allowedImpacts),
        allowedAftermaths: f((g) => g.allowedAftermaths),
        semanticRules: c,
        hasFantasy: l
      };
    },
    list() {
      return [...e.values()];
    },
    getEffectivePalette(o, i) {
      let f = o;
      for (const c of s(i))
        c.palettePatch && (f = { ...f, ...c.palettePatch }), c.paletteOverride && (f = c.paletteOverride(f));
      return f;
    },
    registerTrajectory(o, i, f, c = "") {
      return o ? (n.set(o, { id: o, label: i || o, draw: f, ownerPackId: c }), !0) : !1;
    },
    unregisterTrajectory(o) {
      return n.delete(o);
    },
    registerMaterial(o, i, f, c, l = "") {
      return o ? (a.set(o, { id: o, label: i || o, toneKey: f, overlay: c, ownerPackId: l }), !0) : !1;
    },
    unregisterMaterial(o) {
      return a.delete(o);
    },
    getCustomTrajectory(o) {
      return n.get(o);
    },
    getCustomMaterial(o) {
      return a.get(o);
    },
    listCustomTrajectories() {
      return [...n.values()];
    },
    listCustomMaterials() {
      return [...a.values()];
    },
    getActiveWeaponVariants(o, i) {
      const f = [];
      for (const c of s(i))
        for (const l of c.weaponVariants ?? [])
          (!o || l.parentWeaponKey === o) && f.push(l);
      return f;
    },
    findActiveWeaponVariant(o, i) {
      for (const f of s(i))
        for (const c of f.weaponVariants ?? [])
          if (c.id === o) return c;
      return null;
    },
    getActiveItems(o) {
      const i = [];
      for (const f of s(o))
        f.items && i.push(...f.items);
      return i;
    },
    getActiveVfx(o, i) {
      const f = [];
      for (const c of s(i))
        for (const l of c.vfx ?? [])
          (!o || l.role === o) && f.push(l);
      return f;
    },
    findActiveVfx(o, i) {
      for (const f of s(i))
        for (const c of f.vfx ?? [])
          if (c.id === o) return c;
      return null;
    }
  };
}
function Le(e, t) {
  const n = typeof e.id == "string" && e.id.trim() ? e.id.trim() : t;
  if (!n || !E(e.rig)) return null;
  const a = String(e.toneKey ?? "GOLD").toUpperCase(), r = a === "RED" || a === "GOLD" || a === "CYAN" || a === "GREEN" || a === "VIOLET" ? a : "GOLD", s = String(e.label ?? e.name ?? n).trim(), o = String(e.matchRegex ?? s).trim(), i = e.rig, f = {
    id: typeof i.id == "string" ? i.id : n,
    name: typeof i.name == "string" ? i.name : s,
    stageW: typeof i.stageW == "number" ? i.stageW : 24,
    stageH: typeof i.stageH == "number" ? i.stageH : 24,
    outlineMode: i.outlineMode === "none" || i.outlineMode === "cq02" || i.outlineMode === "px1" || i.outlineMode === "selout" || i.outlineMode === "rim" ? i.outlineMode : "cq02",
    outlineRatio: typeof i.outlineRatio == "number" ? i.outlineRatio : 0.2,
    palette: E(i.palette) ? i.palette : {},
    layers: Array.isArray(i.layers) ? i.layers : []
  }, c = e.mode === "self_apply" || e.mode === "field_deploy" || e.mode === "thrown_attack" ? e.mode : void 0, l = e.role === "trajectory" || e.role === "impact" || e.role === "material_overlay" ? e.role : void 0, g = e.anchor === "attacker" || e.anchor === "target" || e.anchor === "projectile" || e.anchor === "fullscreen" ? e.anchor : void 0;
  return {
    id: n,
    label: s,
    name: typeof e.name == "string" ? e.name : s,
    matchRegex: o,
    toneKey: r,
    rig: f,
    ...c ? { mode: c } : {},
    ...typeof e.parentWeaponKey == "string" ? { parentWeaponKey: e.parentWeaponKey } : {},
    ...typeof e.motionPreset == "string" ? { motionPreset: e.motionPreset } : {},
    ...typeof e.autoRoute == "boolean" ? { autoRoute: e.autoRoute } : {},
    ...l ? { role: l } : {},
    ...g ? { anchor: g } : {},
    ...typeof e.form == "string" ? { form: e.form } : {},
    ...typeof e.elem == "string" ? { elem: e.elem } : {}
  };
}
function Nn(e) {
  const t = E(e) ? e : {}, n = String(t.packId || t.id || "pack_custom").trim().replace(/[^a-zA-Z0-9_-]/g, "_"), a = (r) => {
    const s = {};
    if (Array.isArray(r)) {
      for (const o of r)
        if (E(o) && typeof o.id == "string" && o.id) {
          const i = Le(o, o.id);
          i && (s[i.id] = i);
        }
    } else if (E(r)) {
      for (const [o, i] of Object.entries(r))
        if (E(i)) {
          const f = Le(i, o);
          f && (s[f.id] = f);
        }
    }
    return s;
  };
  return {
    schema: "MVU_WORLD_PACK_V2",
    packId: n,
    label: String(t.label || n).trim(),
    description: String(t.description || "").trim(),
    enabled: t.enabled !== !1,
    updatedAt: typeof t.updatedAt == "number" && Number.isFinite(t.updatedAt) ? t.updatedAt : 0,
    items: a(t.items),
    weaponVariants: a(t.weaponVariants),
    vfx: a(t.vfx)
  };
}
const Tn = "2.8.1", st = ["none", "cq02", "px1", "selout", "rim"], ct = [
  "head",
  "body",
  "wing_l",
  "wing_r",
  "arm",
  "weapon",
  "leg",
  "prop",
  "cape",
  "hair",
  "accessory",
  "static"
], Ke = new Set(ct), lt = new Set(st), ft = /* @__PURE__ */ new Set([
  "sheen_sweep",
  "flicker",
  "pulse_expand",
  "jitter_arc",
  "spin_slash"
]), dt = /* @__PURE__ */ new Set(["normal", "add", "screen"]);
function S(e, t) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
function Ue(e) {
  return JSON.parse(JSON.stringify(e));
}
function J(e) {
  return e == null || e === "" || e === ".";
}
function ut(e) {
  return e.length >= 4 && e.charCodeAt(0) === 35;
}
function q(e) {
  if (!Array.isArray(e) || e.length === 0) return { gw: 0, gh: 0 };
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const a = e[n];
    (typeof a == "string" || Array.isArray(a)) && a.length > t && (t = a.length);
  }
  return { gw: t, gh: e.length };
}
function V(e, t, n) {
  const a = e[t];
  return typeof a == "string" ? n >= 0 && n < a.length ? a.charAt(n) : "." : Array.isArray(a) && n >= 0 && n < a.length ? a[n] ?? "." : ".";
}
function ee(e, t, n) {
  const a = e[t];
  return !a || n < 0 || n >= a.length ? "." : a[n] ?? ".";
}
function Z(e, t, n, a) {
  const r = e[t];
  r && n >= 0 && n < r.length && (r[n] = a);
}
function Ae(e, t) {
  if (t !== void 0 && Array.isArray(e.frames)) {
    const n = e.frames[t];
    if (n) return n;
  }
  return e.grid;
}
function fe(e) {
  return Array.isArray(e) ? e.length === 0 ? [] : Array.isArray(e[0]) ? e.map((t) => Array.isArray(t) ? [...t] : []) : [...e] : [];
}
function me(e) {
  if (!Array.isArray(e) || e.length === 0) return [];
  const { gw: t, gh: n } = q(e);
  if (Array.isArray(e[0])) {
    const s = [];
    for (let o = 0; o < n; o++) {
      const i = e[o], f = new Array(t);
      for (let c = 0; c < t; c++) {
        const l = Array.isArray(i) ? i[c] : ".";
        f[c] = J(l) ? "." : String(l);
      }
      s.push(f);
    }
    return s;
  }
  const r = [];
  for (let s = 0; s < n; s++) {
    const o = e[s], i = typeof o == "string" ? o : "";
    r.push(i.length >= t ? i.slice(0, t) : i + ".".repeat(t - i.length));
  }
  return r;
}
function te(e) {
  if (typeof e != "string") return [0, 0, 0, 255];
  const t = e.trim().replace(/^#/, "");
  if (t.length === 3 || t.length === 4) {
    const n = parseInt(t.charAt(0) + t.charAt(0), 16), a = parseInt(t.charAt(1) + t.charAt(1), 16), r = parseInt(t.charAt(2) + t.charAt(2), 16), s = t.length === 4 ? parseInt(t.charAt(3) + t.charAt(3), 16) : 255;
    return [
      Number.isFinite(n) ? n : 0,
      Number.isFinite(a) ? a : 0,
      Number.isFinite(r) ? r : 0,
      Number.isFinite(s) ? s : 255
    ];
  }
  if (t.length === 6 || t.length === 8) {
    const n = parseInt(t.slice(0, 2), 16), a = parseInt(t.slice(2, 4), 16), r = parseInt(t.slice(4, 6), 16), s = t.length === 8 ? parseInt(t.slice(6, 8), 16) : 255;
    return [
      Number.isFinite(n) ? n : 0,
      Number.isFinite(a) ? a : 0,
      Number.isFinite(r) ? r : 0,
      Number.isFinite(s) ? s : 255
    ];
  }
  return [0, 0, 0, 255];
}
function Fe(e, t, n, a) {
  const r = (o) => I(Math.round(o), 0, 255).toString(16).padStart(2, "0"), s = a === void 0 ? 255 : I(Math.round(a), 0, 255);
  return s >= 255 ? `#${r(e)}${r(t)}${r(n)}` : `#${r(e)}${r(t)}${r(n)}${r(s)}`;
}
function ht(e, t, n) {
  const a = I(e, 0, 255) / 255, r = I(t, 0, 255) / 255, s = I(n, 0, 255) / 255, o = Math.max(a, r, s), i = Math.min(a, r, s), f = (o + i) * 0.5;
  let c = 0, l = 0;
  if (o !== i) {
    const g = o - i;
    l = f > 0.5 ? g / (2 - o - i) : g / (o + i), o === a ? c = (r - s) / g + (r < s ? 6 : 0) : o === r ? c = (s - a) / g + 2 : c = (a - r) / g + 4, c *= 60;
  }
  return [c, l, f];
}
function mt(e, t, n) {
  const a = (e % 360 + 360) % 360 / 360, r = I(t, 0, 1), s = I(n, 0, 1);
  if (r <= 1e-6) {
    const c = Math.round(s * 255);
    return [c, c, c];
  }
  const o = s < 0.5 ? s * (1 + r) : s + r - s * r, i = 2 * s - o, f = (c) => {
    let l = c;
    return l < 0 && (l += 1), l > 1 && (l -= 1), l < 1 / 6 ? i + (o - i) * 6 * l : l < 1 / 2 ? o : l < 2 / 3 ? i + (o - i) * (2 / 3 - l) * 6 : i;
  };
  return [
    Math.round(f(a + 1 / 3) * 255),
    Math.round(f(a) * 255),
    Math.round(f(a - 1 / 3) * 255)
  ];
}
function Se(e, t, n) {
  const a = (t - e + 540) % 360 - 180, r = I(a, -n, n);
  return (e + r + 360) % 360;
}
function ie(e, t) {
  const [n, a, r, s] = te(e || "#888888"), [o, i, f] = ht(n, a, r), c = S(t == null ? void 0 : t.hueShiftHi, 14), l = S(t == null ? void 0 : t.hueShiftLo, 18), g = S(t == null ? void 0 : t.warmHue, 52), h = S(t == null ? void 0 : t.coolHue, 265), d = (v, K, A) => {
    const [G, N, H] = mt(v, I(K, 0, 1), I(A, 0.05, 0.97));
    return Fe(G, N, H, s);
  }, m = f >= 0.72 && i <= 0.32, p = i > 0.06 ? Se(o, g, c) : o, y = m ? 238 : i > 0.06 ? Se(o, h, l) : 246, x = m ? 245 : i > 0.06 ? Se(o, h, l * 1.4) : 252, _ = d(
    p,
    m ? i * 0.55 : i * 0.88,
    Math.min(0.96, f + 0.15 + (1 - f) * 0.14)
  ), u = Fe(n, a, r, s), M = d(
    y,
    m ? I(i * 0.45 + 0.07, 0.07, 0.22) : I(i * 1.02, 0, Math.min(0.85, i + 0.06)),
    m ? I(f - 0.16, 0.46, 0.78) : Math.max(0.15, f - 0.14)
  ), b = d(
    x,
    m ? I(i * 0.48 + 0.09, 0.09, 0.26) : I(i * 0.92, 0, Math.min(0.75, i + 0.04)),
    m ? I(f - 0.3, 0.3, 0.62) : Math.max(0.09, f - 0.26)
  ), k = d(
    x,
    m ? I(i * 0.42 + 0.1, 0.1, 0.24) : I(i * 0.55 + 0.08, 0.08, 0.4),
    m ? I(f * 0.42, 0.24, 0.36) : I(f * 0.34, 0.09, 0.22)
  );
  return { hi: _, mid: u, dark: M, deep: b, selout: k };
}
function gt(e, t) {
  const n = /* @__PURE__ */ new Map();
  if (e && typeof e == "object")
    for (const [a, r] of Object.entries(e)) {
      if (J(a)) continue;
      const s = typeof r == "string" ? r : r && typeof r.hex == "string" ? r.hex : null;
      if (!s) continue;
      const o = t == null ? void 0 : t[a], i = typeof o == "string" ? o : o && typeof o.hex == "string" ? o.hex : null;
      n.set(a, te(i ?? s));
    }
  if (t && typeof t == "object")
    for (const [a, r] of Object.entries(t)) {
      if (J(a) || n.has(a)) continue;
      const s = typeof r == "string" ? r : r && typeof r.hex == "string" ? r.hex : null;
      if (!s) continue;
      const o = te(s);
      n.set(a, o), a.charCodeAt(0) === 35 && n.set(a.toLowerCase(), o);
    }
  return n;
}
function xe(e, t) {
  const n = e.frames;
  if (!Array.isArray(n) || n.length === 0) return e.grid;
  const a = n.length, r = e.loop !== !1;
  let s = 0;
  if (t && typeof t.frameIndex == "number" && Number.isFinite(t.frameIndex)) {
    const o = Math.floor(t.frameIndex);
    s = r ? (o % a + a) % a : I(o, 0, a - 1);
  } else if (t && typeof t.progress == "number" && Number.isFinite(t.progress)) {
    const o = I(t.progress, 0, 0.999999);
    s = Math.floor(o * a);
  } else if (t && typeof t.timeSec == "number" && Number.isFinite(t.timeSec)) {
    const o = I(Number(e.fps) || 8, 1, 60), i = Math.floor(t.timeSec * o);
    s = r ? (i % a + a) % a : I(i, 0, a - 1);
  }
  return n[s] ?? e.grid;
}
function pt(e) {
  if (e.boneRole && Ke.has(e.boneRole)) return e.boneRole;
  const t = String(e.id || "").toLowerCase();
  return t.includes("head") ? "head" : t.includes("left_wing") || t.includes("wing_l") ? "wing_l" : t.includes("right_wing") || t.includes("wing_r") ? "wing_r" : t.includes("weapon") || t.includes("blade") || t.includes("staff") ? "weapon" : t.includes("arm") ? "arm" : t.includes("leg") || t.includes("thigh") ? "leg" : t.includes("cape") || t.includes("cloak") ? "cape" : t.includes("hair") || t.includes("ponytail") ? "hair" : t.includes("acc") || t.includes("hat") || t.includes("crown") || t.includes("ornament") ? "accessory" : "body";
}
function bt(e, t = "flicker", n) {
  if (!e || !Array.isArray(e.grid) || e.grid.length === 0) return [];
  const a = me(e.baseGrid ?? e.grid), { gw: r, gh: s } = q(a);
  if (r === 0 || s === 0) return [];
  const o = Array.isArray(a[0]), i = I(Math.round(S(n == null ? void 0 : n.frameCount, 4)), 2, 8);
  let f = (n == null ? void 0 : n.highlightKey) || null;
  if (!f && (n != null && n.palette)) {
    let d = -1;
    for (const [m, p] of Object.entries(n.palette)) {
      const y = typeof p == "string" ? p : p && typeof p.hex == "string" ? p.hex : null;
      if (!y) continue;
      const [x, _, u] = te(y), M = 0.299 * x + 0.587 * _ + 0.114 * u;
      M > d && (d = M, f = m);
    }
  }
  !f && o && (f = "#ffffff");
  const c = () => Array.from({ length: s }, () => new Array(r).fill(".")), l = (d) => o ? d : d.map((m) => m.join("")), g = (d, m) => d >= 0 && d < s && m >= 0 && m < r ? V(a, d, m) : ".", h = [];
  for (let d = 0; d < i; d++) {
    if (d === 0) {
      h.push(fe(a));
      continue;
    }
    const m = c();
    if (t === "sheen_sweep") {
      const p = r + s, y = Math.round((d - 1) / Math.max(1, i - 2) * (p - 1));
      for (let x = 0; x < s; x++)
        for (let _ = 0; _ < r; _++) {
          const u = g(x, _);
          if (u === ".") continue;
          const M = _ + (s - 1 - x) - y;
          Z(m, x, _, f && Math.abs(M) <= 1 ? f : u);
        }
    } else if (t === "flicker")
      for (let p = 0; p < s; p++)
        for (let y = 0; y < r; y++) {
          const x = g(p, y);
          if (x === ".") continue;
          const _ = p < Math.ceil(s * 0.55), u = Math.round(Math.sin(y * 1.45 + d * 1.85)), M = _ && u > 0 ? 1 : 0, b = I(p - M, 0, s - 1);
          Z(
            m,
            b,
            y,
            d % 2 === 1 && _ && f && (y + d) % 4 === 0 ? f : x
          );
        }
    else if (t === "pulse_expand") {
      const y = (i === 4 ? [1, 1.08, 1.15, 1.05] : Array.from(
        { length: i },
        (u, M) => 1 + 0.16 * Math.sin(M / Math.max(1, i - 1) * Math.PI)
      ))[d] ?? 1, x = (r - 1) * 0.5, _ = (s - 1) * 0.5;
      for (let u = 0; u < s; u++)
        for (let M = 0; M < r; M++) {
          const b = Math.round(_ + (u - _) / y), k = Math.round(x + (M - x) / y), v = g(b, k);
          v !== "." && Z(
            m,
            u,
            M,
            d === 2 && f && Math.abs(u - _) <= 1 && Math.abs(M - x) <= 1 ? f : v
          );
        }
    } else if (t === "jitter_arc")
      for (let p = 0; p < s; p++) {
        const y = (p + d) % 3 === 0 ? d % 2 === 0 ? 1 : -1 : 0;
        for (let x = 0; x < r; x++) {
          const _ = g(p, x);
          if (_ === ".") continue;
          const u = I(x + y, 0, r - 1);
          Z(m, p, u, d === 2 && f && (p + x) % 4 === 0 ? f : _);
        }
      }
    else if (t === "spin_slash") {
      const p = d / i * Math.PI * 2, y = Math.cos(p), x = Math.sin(p), _ = (r - 1) * 0.5, u = (s - 1) * 0.5;
      for (let M = 0; M < s; M++)
        for (let b = 0; b < r; b++) {
          const k = b - _, v = M - u, K = Math.round(_ + k * y + v * x), A = Math.round(u - k * x + v * y), G = g(A, K);
          G !== "." && Z(m, M, b, G);
        }
    } else
      for (let p = 0; p < s; p++)
        for (let y = 0; y < r; y++)
          Z(m, p, y, g(p, y));
    h.push(l(m));
  }
  return h;
}
function Ve(e) {
  const t = [], n = [];
  if (!E(e))
    return { ok: !1, errors: ["rig must be a non-null object"], warnings: n };
  if ((!Number.isFinite(Number(e.stageW)) || Number(e.stageW) <= 0) && t.push("stageW must be a positive number"), (!Number.isFinite(Number(e.stageH)) || Number(e.stageH) <= 0) && t.push("stageH must be a positive number"), !Array.isArray(e.layers))
    t.push("layers must be an array");
  else {
    const a = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
    for (let s = 0; s < e.layers.length; s++) {
      const o = e.layers[s];
      if (!E(o)) {
        t.push(`layers[${s}] must be an object`);
        continue;
      }
      const i = typeof o.id == "string" && o.id ? o.id : "";
      i ? a.has(i) ? n.push(`duplicate layer id: ${i}`) : (a.add(i), r.set(i, o)) : n.push(`layers[${s}] missing id`);
      const f = Array.isArray(o.grid), c = Array.isArray(o.frames) && o.frames.length > 0;
      if (!f && !c)
        t.push(`layers[${s}] (${i || s}) missing grid or frames array`);
      else {
        if (f && Array.isArray(o.grid) && o.grid.length > 0) {
          const l = o.grid[0], g = typeof l == "string" || Array.isArray(l) ? l.length : 0;
          for (let h = 1; h < o.grid.length; h++) {
            const d = o.grid[h];
            if ((typeof d == "string" || Array.isArray(d) ? d.length : -1) !== g) {
              n.push(`layers[${s}] (${i || s}) has jagged row length at row ${h}`);
              break;
            }
          }
        }
        if (c && Array.isArray(o.frames)) {
          for (let l = 0; l < o.frames.length; l++)
            if (!Array.isArray(o.frames[l])) {
              t.push(`layers[${s}] (${i || s}) frames[${l}] must be a grid array`);
              break;
            }
        }
      }
      typeof o.blendMode == "string" && o.blendMode && !dt.has(o.blendMode) && n.push(`layers[${s}] (${i || s}) has unknown blendMode: ${o.blendMode}`), typeof o.boneRole == "string" && o.boneRole && !Ke.has(o.boneRole) && n.push(`layers[${s}] (${i || s}) has unknown boneRole: ${o.boneRole}`);
    }
    for (const s of e.layers) {
      if (!E(s) || typeof s.parentId != "string" || !s.parentId) continue;
      const o = typeof s.id == "string" ? s.id : "", i = r.get(s.parentId);
      if (!i) {
        n.push(`layer ${o} references missing parentId: ${s.parentId}`);
        continue;
      }
      typeof s.attachSocket == "string" && s.attachSocket && (!E(i.sockets) || !i.sockets[s.attachSocket]) && n.push(
        `layer ${o} references missing socket "${s.attachSocket}" on parent ${s.parentId}`
      );
      const f = /* @__PURE__ */ new Set([o]);
      let c = i;
      for (; c && typeof c.parentId == "string" && c.parentId; ) {
        const l = typeof c.id == "string" ? c.id : "";
        if (f.has(l)) {
          t.push(`cyclic parentId chain detected involving ${o}`);
          break;
        }
        f.add(l), c = r.get(c.parentId);
      }
    }
  }
  return { ok: t.length === 0, errors: t, warnings: n };
}
function de(e) {
  const t = E(e) ? e : {}, n = I(S(t.stageW, 32), 1, 256), a = I(S(t.stageH, 32), 1, 256), r = String(t.outlineMode ?? "none"), s = lt.has(r) ? r : "none", o = I(S(t.outlineRatio, 0.2), 0.02, 1), i = {};
  if (E(t.palette))
    for (const [h, d] of Object.entries(t.palette))
      J(h) || (typeof d == "string" ? i[h] = { hex: d, name: h } : E(d) && typeof d.hex == "string" && (i[h] = {
        hex: d.hex,
        ...typeof d.name == "string" ? { name: d.name } : {},
        ...typeof d.group == "string" ? { group: d.group } : {}
      }));
  const f = Array.isArray(t.layers) ? t.layers : [], c = [], l = /* @__PURE__ */ new Set();
  for (let h = 0; h < f.length; h++) {
    const d = f[h];
    if (!E(d)) continue;
    let m = String(d.id || `layer_${h}`).trim();
    l.has(m) && (m = `${m}_${h}`), l.add(m);
    const p = String(d.blendMode ?? "normal"), y = p === "add" || p === "screen" ? p : "normal", x = d.skipOutline !== void 0 ? !!d.skipOutline : y === "add";
    let _ = [];
    Array.isArray(d.grid) ? _ = fe(d.grid) : Array.isArray(d.frames) && d.frames.length > 0 && Array.isArray(d.frames[0]) && (_ = fe(d.frames[0]));
    const u = String(d.autoAnim ?? ""), M = ft.has(u) ? u : "", b = E(d.sockets) ? Object.fromEntries(
      Object.entries(d.sockets).map(([v, K]) => Array.isArray(K) && K.length >= 2 ? [v, { x: Number(K[0]) || 0, y: Number(K[1]) || 0 }] : E(K) ? [v, { x: Number(K.x) || 0, y: Number(K.y) || 0 }] : null).filter((v) => v !== null)
    ) : void 0, k = {
      id: m,
      name: String(d.name || m),
      parentId: typeof d.parentId == "string" && d.parentId.trim() ? d.parentId.trim() : null,
      x: Number.isFinite(Number(d.x)) ? Number(d.x) : 0,
      y: Number.isFinite(Number(d.y)) ? Number(d.y) : 0,
      angle: Number.isFinite(Number(d.angle)) ? Number(d.angle) : 0,
      scaleX: Number.isFinite(Number(d.scaleX)) && Number(d.scaleX) !== 0 ? Number(d.scaleX) : 1,
      scaleY: Number.isFinite(Number(d.scaleY)) && Number(d.scaleY) !== 0 ? Number(d.scaleY) : 1,
      pivotX: I(Number(d.pivotX ?? 0.5), 0, 1),
      pivotY: I(Number(d.pivotY ?? 0.5), 0, 1),
      flipX: !!d.flipX,
      flipY: !!d.flipY,
      opacity: I(Number(d.opacity ?? 1), 0, 1),
      visible: d.visible !== !1,
      locked: !!d.locked,
      blendMode: y,
      skipOutline: x,
      grid: _,
      ...typeof d.zIndex == "number" && Number.isFinite(d.zIndex) ? { zIndex: d.zIndex } : {},
      ...typeof d.boneRole == "string" && Ke.has(d.boneRole) ? { boneRole: d.boneRole } : {},
      ...typeof d.attachSocket == "string" && d.attachSocket ? { attachSocket: d.attachSocket } : {},
      ...b ? { sockets: b } : {},
      ...d.spring === !0 || E(d.spring) ? { spring: d.spring } : {},
      ...E(d.rigAnim) ? { rigAnim: d.rigAnim } : {},
      ...M ? { autoAnim: M } : {},
      ...typeof d.fps == "number" && Number.isFinite(d.fps) ? { fps: I(d.fps, 1, 60) } : {},
      ...typeof d.loop == "boolean" ? { loop: d.loop } : {},
      ...E(d.anim) ? { anim: d.anim } : {},
      ...E(d.paletteOverride) ? { paletteOverride: d.paletteOverride } : {},
      ...typeof d.coverFace == "boolean" ? { coverFace: d.coverFace } : {},
      ...typeof d.rimStyle == "string" ? { rimStyle: d.rimStyle } : {}
    };
    Array.isArray(d.frames) && d.frames.length > 0 ? k.frames = d.frames.map((v) => fe(v)) : M && (k.baseGrid = fe(_), k.frames = bt(k, M, { palette: i })), c.push(k);
  }
  const g = new Map(c.map((h) => [h.id, h]));
  for (const h of c) {
    if (!h.parentId || !g.has(h.parentId) || h.parentId === h.id) {
      h.parentId = null;
      continue;
    }
    const d = /* @__PURE__ */ new Set([h.id]);
    let m = g.get(h.parentId);
    for (; m != null && m.parentId; ) {
      if (d.has(m.id)) {
        h.parentId = null;
        break;
      }
      d.add(m.id), m = g.get(m.parentId);
    }
  }
  return {
    id: String(t.id || "rig_unnamed"),
    name: String(t.name || t.id || "未命名"),
    stageW: n,
    stageH: a,
    outlineMode: s,
    outlineRatio: o,
    palette: i,
    ...E(t.mvuPalette) ? { mvuPalette: { ...t.mvuPalette } } : {},
    ...E(t.anim) ? { anim: t.anim } : {},
    ...E(t.clips) ? { clips: t.clips } : {},
    layers: c
  };
}
function yt(e, t) {
  return [
    e[0] * t[0] + e[2] * t[1],
    e[1] * t[0] + e[3] * t[1],
    e[0] * t[2] + e[2] * t[3],
    e[1] * t[2] + e[3] * t[3],
    e[0] * t[4] + e[2] * t[5] + e[4],
    e[1] * t[4] + e[3] * t[5] + e[5]
  ];
}
function Kt(e) {
  const t = e[0] * e[3] - e[1] * e[2];
  if (Math.abs(t) < 1e-10) return null;
  const n = 1 / t;
  return [
    e[3] * n,
    -e[1] * n,
    -e[2] * n,
    e[0] * n,
    (e[2] * e[5] - e[3] * e[4]) * n,
    (e[1] * e[4] - e[0] * e[5]) * n
  ];
}
function Ee(e, t, n) {
  const { gw: a, gh: r } = q(t ?? e.grid), s = a * e.pivotX, o = r * e.pivotY, i = n ? n.x + e.x : e.x + s, f = n ? n.y + e.y : e.y + o, c = e.angle * Math.PI / 180, l = Math.cos(c), g = Math.sin(c), h = l * e.scaleX, d = g * e.scaleX, m = -g * e.scaleY, p = l * e.scaleY;
  return [h, d, m, p, i - (h * s + m * o), f - (d * s + p * o)];
}
function Ie(e, t) {
  const n = new Map(e.layers.map((i) => [i.id, i])), a = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), s = !!(t != null && t.snapToPixelGrid), o = (i) => {
    const f = a.get(i.id);
    if (f) return f;
    if (r.has(i.id)) {
      const m = [1, 0, 0, 1, 0, 0];
      return { mat: m, inv: m, opacity: I(i.opacity, 0, 1) };
    }
    r.add(i.id);
    const c = xe(i, t);
    let l, g = I(i.opacity, 0, 1);
    const h = i.parentId ? n.get(i.parentId) : void 0;
    if (h) {
      const m = o(h), p = i.attachSocket && h.sockets ? h.sockets[i.attachSocket] ?? null : null, y = Ee(i, c, p);
      l = yt(m.mat, y), g *= m.opacity;
    } else
      l = Ee(i, c, null);
    s && (l = [l[0], l[1], l[2], l[3], Math.round(l[4]), Math.round(l[5])]);
    const d = { mat: l, inv: Kt(l), opacity: g };
    return r.delete(i.id), a.set(i.id, d), d;
  };
  for (const i of e.layers) o(i);
  return a;
}
function At(e, t) {
  const n = t !== void 0 ? e.slice(0, t) : [...e];
  let a = !1;
  for (const r of n)
    if (typeof r.zIndex == "number" && Number.isFinite(r.zIndex)) {
      a = !0;
      break;
    }
  return a ? n.map((r, s) => ({
    l: r,
    idx: s,
    z: typeof r.zIndex == "number" && Number.isFinite(r.zIndex) ? r.zIndex : s
  })).sort((r, s) => r.z !== s.z ? r.z - s.z : r.idx - s.idx).map((r) => r.l) : n;
}
function Ce(e, t, n, a, r, s, o) {
  if (s <= 0) return;
  const i = s / 255, f = e[t] ?? 0, c = e[t + 1] ?? 0, l = e[t + 2] ?? 0, g = (e[t + 3] ?? 0) / 255;
  if (o === "add") {
    e[t] = I(Math.round(f + n * i), 0, 255), e[t + 1] = I(Math.round(c + a * i), 0, 255), e[t + 2] = I(Math.round(l + r * i), 0, 255), e[t + 3] = I(Math.round((g + i * (1 - g)) * 255), 0, 255);
    return;
  }
  if (o === "screen") {
    const d = 255 - (255 - f) * (255 - n) / 255, m = 255 - (255 - c) * (255 - a) / 255, p = 255 - (255 - l) * (255 - r) / 255;
    e[t] = I(Math.round(f + (d - f) * i), 0, 255), e[t + 1] = I(Math.round(c + (m - c) * i), 0, 255), e[t + 2] = I(Math.round(l + (p - l) * i), 0, 255), e[t + 3] = I(Math.round((g + i * (1 - g)) * 255), 0, 255);
    return;
  }
  if (i >= 0.999) {
    e[t] = n, e[t + 1] = a, e[t + 2] = r, e[t + 3] = 255;
    return;
  }
  const h = i + g * (1 - i);
  h <= 1e-6 || (e[t] = Math.round((n * i + f * g * (1 - i)) / h), e[t + 1] = Math.round((a * i + c * g * (1 - i)) / h), e[t + 2] = Math.round((r * i + l * g * (1 - i)) / h), e[t + 3] = Math.round(h * 255));
}
function Pe(e, t, n) {
  if (J(e)) return null;
  const a = t.get(e);
  if (a) return a;
  if (ut(e)) {
    const r = t.get(e.toLowerCase());
    if (r) return r;
    let s = n.get(e);
    return s || (s = te(e), n.set(e, s)), s;
  }
  return null;
}
function xt(e, t, n, a, r, s, o, i) {
  if (!a.visible || r.opacity <= 1e-3) return;
  const f = xe(a, i), { gw: c, gh: l } = q(f);
  if (c === 0 || l === 0) return;
  const g = i.pixelScale, h = i.padPx, d = r.mat, m = /* @__PURE__ */ new Map(), p = r.opacity;
  if (Math.abs(d[0] - 1) < 1e-5 && Math.abs(d[1]) < 1e-5 && Math.abs(d[2]) < 1e-5 && Math.abs(d[3] - 1) < 1e-5) {
    const w = h + d[4] * g, R = h + d[5] * g;
    for (let O = 0; O < l; O++) {
      const T = a.flipY ? l - 1 - O : O, W = Math.max(0, Math.ceil(R + O * g - 0.5)), Y = Math.min(n, Math.ceil(R + (O + 1) * g - 0.5));
      if (!(W >= Y))
        for (let F = 0; F < c; F++) {
          const X = a.flipX ? c - 1 - F : F, L = Pe(V(f, T, X), s, m);
          if (!L || L[3] === 0) continue;
          const P = Math.max(0, Math.ceil(w + F * g - 0.5)), B = Math.min(t, Math.ceil(w + (F + 1) * g - 0.5));
          if (P >= B) continue;
          const z = Math.round(L[3] * p);
          if (!(z <= 0)) {
            P < o.minX && (o.minX = P), B - 1 > o.maxX && (o.maxX = B - 1), W < o.minY && (o.minY = W), Y - 1 > o.maxY && (o.maxY = Y - 1), o.empty = !1;
            for (let C = W; C < Y; C++) {
              let D = (C * t + P) * 4;
              for (let $ = P; $ < B; $++)
                Ce(e, D, L[0], L[1], L[2], z, a.blendMode), D += 4;
            }
          }
        }
    }
    return;
  }
  const x = r.inv;
  if (!x) return;
  const _ = [
    [0, 0],
    [c, 0],
    [0, l],
    [c, l]
  ];
  let u = t, M = -1, b = n, k = -1;
  for (const [w, R] of _) {
    const O = d[0] * w + d[2] * R + d[4], T = d[1] * w + d[3] * R + d[5], W = h + O * g, Y = h + T * g;
    W < u && (u = W), W > M && (M = W), Y < b && (b = Y), Y > k && (k = Y);
  }
  const v = I(Math.floor(u) - 1, 0, t - 1), K = I(Math.ceil(M) + 1, 0, t - 1), A = I(Math.floor(b) - 1, 0, n - 1), G = I(Math.ceil(k) + 1, 0, n - 1);
  if (v > K || A > G) return;
  const N = (w, R) => {
    const O = (w - h) / g, T = (R - h) / g, W = x[0] * O + x[2] * T + x[4], Y = x[1] * O + x[3] * T + x[5];
    if (W < 0 || W >= c || Y < 0 || Y >= l) return ".";
    const F = a.flipX ? c - 1 - Math.floor(W) : Math.floor(W), X = a.flipY ? l - 1 - Math.floor(Y) : Math.floor(Y);
    return V(f, X, F);
  }, H = i.rotQuality === "smooth2x";
  for (let w = A; w <= G; w++)
    for (let R = v; R <= K; R++) {
      let O = ".";
      if (H) {
        const Y = N(R + 0.25, w + 0.25), F = N(R + 0.75, w + 0.25), X = N(R + 0.25, w + 0.75), L = N(R + 0.75, w + 0.75), P = [Y, F, X, L];
        let B = 0, z = 0;
        for (let C = 0; C < P.length; C++) {
          const D = P[C];
          if (!D || J(D)) continue;
          B++;
          let $ = 1;
          for (let U = C + 1; U < 4; U++)
            P[U] === D && $++;
          $ > z && (z = $, O = D);
        }
        B < 2 && (O = ".");
      } else
        O = N(R + 0.5, w + 0.5);
      const T = Pe(O, s, m);
      if (!T || T[3] === 0) continue;
      const W = Math.round(T[3] * p);
      W <= 0 || (R < o.minX && (o.minX = R), R > o.maxX && (o.maxX = R), w < o.minY && (o.minY = w), w > o.maxY && (o.maxY = w), o.empty = !1, Ce(e, (w * t + R) * 4, T[0], T[1], T[2], W, a.blendMode));
    }
}
function Mt(e, t, n = 0.2) {
  if (t === "none") return 0;
  const a = I(S(n, 0.2), 0.02, 1);
  return t === "cq02" || t === "selout" ? Math.max(1, Math.round(e * a)) : t === "px1" ? Math.max(1, Math.round(e)) : t === "rim" ? Math.max(1, Math.round(e * 0.35)) : 1;
}
function kt(e, t, n, a, r, s) {
  if (r.mode === "none") return;
  const o = Mt(a, r.mode, r.ratio ?? 0.2);
  if (o <= 0) return;
  const i = r.bbox;
  if (i && (i.empty || i.minX > i.maxX)) return;
  const f = t * n, c = s && s.alpha.length >= f ? s.alpha : new Uint8Array(f), l = s && s.tmp.length >= f ? s.tmp : new Uint8Array(f), g = s && s.dil.length >= f ? s.dil : new Uint8Array(f), h = i ? Math.max(0, i.minX - o) : 0, d = i ? Math.min(t - 1, i.maxX + o) : t - 1, m = i ? Math.max(0, i.minY - o) : 0, p = i ? Math.min(n - 1, i.maxY + o) : n - 1, y = Math.max(0, h - o), x = Math.min(t - 1, d + o), _ = Math.max(0, m - o), u = Math.min(n - 1, p + o);
  for (let A = _; A <= u; A++) {
    const G = A * t;
    for (let N = y; N <= x; N++) {
      const H = G + N;
      c[H] = (e[H * 4 + 3] ?? 0) > 128 ? 1 : 0, l[H] = 0, g[H] = 0;
    }
  }
  for (let A = m; A <= p; A++) {
    const G = A * t;
    let N = 0;
    const H = Math.max(0, h - o), w = Math.min(t - 1, h + o);
    for (let R = H; R <= w; R++) N += c[G + R] ?? 0;
    for (let R = h; R <= d; R++) {
      l[G + R] = N > 0 ? 1 : 0;
      const O = R + o + 1, T = R - o;
      O < t && (N += c[G + O] ?? 0), T >= 0 && (N -= c[G + T] ?? 0);
    }
  }
  for (let A = h; A <= d; A++) {
    let G = 0;
    const N = Math.max(0, m - o), H = Math.min(n - 1, m + o);
    for (let w = N; w <= H; w++) G += l[w * t + A] ?? 0;
    for (let w = m; w <= p; w++) {
      g[w * t + A] = G > 0 ? 1 : 0;
      const R = w + o + 1, O = w - o;
      R < n && (G += l[R * t + A] ?? 0), O >= 0 && (G -= l[O * t + A] ?? 0);
    }
  }
  const M = typeof r.outlineColor == "string" ? te(r.outlineColor) : r.outlineColor ?? (r.mode === "rim" ? [236, 239, 233, 255] : [10, 10, 14, 255]);
  let b = t, k = -1, v = n, K = -1;
  if (r.mode === "selout") {
    const A = I(S(r.seloutHueShift, 0), 0, 1), G = 0.42 - A * 0.1, N = 0.42 - A * 0.05, H = 0.45 + A * 0.14, w = Math.round(A * 14), R = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1]
    ];
    for (let O = m; O <= p; O++) {
      const T = O * t;
      for (let W = h; W <= d; W++) {
        const Y = T + W;
        if (!g[Y] || c[Y]) continue;
        let F = 0, X = 0, L = 0, P = 0;
        for (const [z, C] of R) {
          const D = W + z * o, $ = O + C * o;
          if (D >= 0 && D < t && $ >= 0 && $ < n) {
            const U = $ * t + D;
            c[U] && (F += e[U * 4] ?? 0, X += e[U * 4 + 1] ?? 0, L += e[U * 4 + 2] ?? 0, P++);
          }
        }
        if (P === 0) {
          const z = Math.max(1, o >> 1);
          for (const [C, D] of R) {
            const $ = W + C * z, U = O + D * z;
            if ($ >= 0 && $ < t && U >= 0 && U < n) {
              const Q = U * t + $;
              c[Q] && (F += e[Q * 4] ?? 0, X += e[Q * 4 + 1] ?? 0, L += e[Q * 4 + 2] ?? 0, P++);
            }
          }
        }
        const B = Y * 4;
        P > 0 ? (e[B] = I(Math.round(F / P * G), 0, 255), e[B + 1] = I(Math.round(X / P * N), 0, 255), e[B + 2] = I(Math.round(L / P * H) + w, 0, 255), e[B + 3] = 255) : (e[B] = 16, e[B + 1] = 16, e[B + 2] = 22, e[B + 3] = 255), W < b && (b = W), W > k && (k = W), O < v && (v = O), O > K && (K = O);
      }
    }
  } else
    for (let A = m; A <= p; A++) {
      const G = A * t;
      for (let N = h; N <= d; N++) {
        const H = G + N;
        if (g[H] && !c[H]) {
          const w = H * 4;
          e[w] = M[0], e[w + 1] = M[1], e[w + 2] = M[2], e[w + 3] = M[3], N < b && (b = N), N > k && (k = N), A < v && (v = A), A > K && (K = A);
        }
      }
    }
  i && b <= k && (b < i.minX && (i.minX = b), k > i.maxX && (i.maxX = k), v < i.minY && (i.minY = v), K > i.maxY && (i.maxY = K), i.empty = !1);
}
function St(e, t) {
  const n = I(e, 0, 1);
  switch (t) {
    case "easeInQuad":
      return n * n;
    case "easeOutQuad":
      return 1 - (1 - n) * (1 - n);
    case "easeInOutQuad":
      return n < 0.5 ? 2 * n * n : 1 - (-2 * n + 2) ** 2 / 2;
    case "easeOutCubic":
      return 1 - (1 - n) ** 3;
    case "easeOutExpo":
      return n >= 1 ? 1 : 1 - 2 ** (-10 * n);
    case "sinPulse":
      return Math.sin(n * Math.PI);
    default:
      return n;
  }
}
function Yn(e, t, n = "idle") {
  if (!n || n === "none") return e;
  const a = Number.isFinite(t) ? t : 0, r = Math.sin(a * 3.4), s = Math.sin(a * 1.7), o = e.layers.map((i) => {
    const f = { ...i };
    if (i.rigAnim && typeof i.rigAnim == "object") {
      const l = i.rigAnim, g = S(l.phase, 0);
      if (l.bobY && (f.y = S(i.y, 0) + Math.sin(a * S(l.bobFreq, 3.4) + g) * S(l.bobY, 0)), l.bobX && (f.x = S(i.x, 0) + Math.sin(a * S(l.bobXFreq, 1.7) + g) * S(l.bobX, 0)), l.swayAngle && (f.angle = S(i.angle, 0) + Math.sin(a * S(l.swayFreq, 1.7) + g) * S(l.swayAngle, 0)), l.scalePulse) {
        const h = 1 + Math.sin(a * S(l.pulseFreq, 3.4) + g) * S(l.scalePulse, 0);
        f.scaleX = S(i.scaleX, 1) * h, f.scaleY = S(i.scaleY, 1) * h;
      }
      return f;
    }
    const c = pt(i);
    return c === "static" || (n === "idle" ? c === "head" ? (f.y = S(i.y, 0) + r * 0.14, f.angle = S(i.angle, 0) + s * 1.6) : c === "wing_l" ? (f.angle = S(i.angle, 0) + r * 2.4, f.y = S(i.y, 0) + r * 0.1) : c === "wing_r" ? (f.angle = S(i.angle, 0) - r * 2.4, f.y = S(i.y, 0) + r * 0.1) : c === "arm" || c === "weapon" ? (f.y = S(i.y, 0) + r * 0.12, f.angle = S(i.angle, 0) + s * 2.2) : c === "cape" || c === "hair" || c === "accessory" ? (f.angle = S(i.angle, 0) + Math.sin(a * 2.4 - 0.6) * 2.8, f.y = S(i.y, 0) + r * 0.1) : c === "prop" ? f.y = S(i.y, 0) + r * 0.16 : c !== "leg" && (f.y = S(i.y, 0) + r * 0.08) : n === "float" && (f.y = S(i.y, 0) + r * 0.45, c === "head" ? f.angle = S(i.angle, 0) + s * 2 : (c === "cape" || c === "hair") && (f.angle = S(i.angle, 0) + Math.sin(a * 3.4 - 0.8) * 4))), f;
  });
  return { ...e, layers: o };
}
function Xn(e, t) {
  const n = I(S(t, 0), 0, 1), a = e.layers.map((r) => {
    const s = r.anim ?? (r.parentId ? void 0 : e.anim);
    if (!s) return r;
    const o = St(n, s.ease ?? "easeOutCubic"), i = { ...r };
    if (s.dx !== void 0 && (i.x = S(r.x, 0) + S(s.dx, 0) * o), s.dy !== void 0 && (i.y = S(r.y, 0) + S(s.dy, 0) * o), s.angleFrom !== void 0 || s.angleTo !== void 0) {
      const c = S(s.angleFrom, S(r.angle, 0)), l = S(s.angleTo, c);
      i.angle = c + (l - c) * o;
    }
    if (s.scaleFrom !== void 0 || s.scaleTo !== void 0) {
      const c = S(s.scaleFrom, 1), l = S(s.scaleTo, c), g = c + (l - c) * o;
      i.scaleX = S(r.scaleX, 1) * g, i.scaleY = S(r.scaleY, 1) * g;
    }
    let f = S(r.opacity, 1);
    if (s.alphaFrom !== void 0 || s.alphaTo !== void 0) {
      const c = S(s.alphaFrom, 1), l = S(s.alphaTo, c);
      f *= c + (l - c) * o;
    }
    return s.fadeOutAfter !== void 0 && n > s.fadeOutAfter && s.fadeOutAfter < 1 && (f *= I(1 - (n - s.fadeOutAfter) / (1 - s.fadeOutAfter), 0, 1)), i.opacity = I(f, 0, 1), i;
  });
  return { ...e, layers: a };
}
function _t(e, t) {
  const n = [];
  for (const [a, r] of Object.entries(e))
    n.push(`${a}:${typeof r == "string" ? r : r.hex}`);
  if (t) {
    n.push("|");
    for (const [a, r] of Object.entries(t))
      n.push(`${a}:${typeof r == "string" ? r : r.hex}`);
  }
  return n.join(",");
}
function Ln(e) {
  const t = (e == null ? void 0 : e.lutCacheSize) ?? 32, n = (e == null ? void 0 : e.frameCacheSize) ?? 24, a = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  let s = new Uint8ClampedArray(0), o = new Uint8Array(0), i = new Uint8Array(0), f = new Uint8Array(0);
  const c = (l, g) => {
    const h = _t(l, g), d = a.get(h);
    if (d)
      return a.delete(h), a.set(h, d), d;
    const m = gt(l, g);
    if (a.set(h, m), a.size > t) {
      const p = a.keys().next().value;
      p !== void 0 && a.delete(p);
    }
    return m;
  };
  return {
    renderToBuffer(l, g) {
      const h = g ?? {};
      if (h.cacheKey) {
        const w = r.get(h.cacheKey);
        if (w)
          return r.delete(h.cacheKey), r.set(h.cacheKey, w), { ...w, cacheHit: !0 };
      }
      const d = Math.max(1, Number(h.pixelScale) || 30), m = Math.max(0, Math.round(Number(h.padPx) || 0)), p = h.outlineMode ?? l.outlineMode, y = h.outlineRatio ?? l.outlineRatio, x = h.snapToPixelGrid !== void 0 ? !!h.snapToPixelGrid : p === "none";
      let _, u, M, b;
      if (h.isolatedLayerId) {
        const w = l.layers.find((W) => W.id === h.isolatedLayerId), R = w ? xe(w, h) : [], { gw: O, gh: T } = q(R);
        if (_ = Math.max(1, (O + 2) * d + m * 2), u = Math.max(1, (T + 2) * d + m * 2), M = w ? [w] : [], b = /* @__PURE__ */ new Map(), w) {
          const W = [1, 0, 0, 1, 1, 1];
          b.set(w.id, {
            mat: W,
            inv: [1, 0, 0, 1, -1, -1],
            opacity: I(w.opacity, 0, 1)
          });
        }
      } else
        _ = Math.max(1, Math.round(l.stageW * d) + m * 2), u = Math.max(1, Math.round(l.stageH * d) + m * 2), M = At(l.layers), b = Ie(l, {
          ...h.frameIndex !== void 0 ? { frameIndex: h.frameIndex } : {},
          ...h.progress !== void 0 ? { progress: h.progress } : {},
          ...h.timeSec !== void 0 ? { timeSec: h.timeSec } : {},
          snapToPixelGrid: x
        });
      const k = _ * u * 4, v = _ * u;
      s.length < k && (s = new Uint8ClampedArray(k)), o.length < v && (o = new Uint8Array(v)), i.length < v && (i = new Uint8Array(v)), f.length < v && (f = new Uint8Array(v));
      const K = s.subarray(0, k);
      K.fill(0);
      const A = { minX: _, minY: u, maxX: -1, maxY: -1, empty: !0 }, G = [], N = (w) => {
        const R = b.get(w.id);
        if (!R) return;
        const O = w.paletteOverride || h.paletteOverride ? { ...w.paletteOverride ?? {}, ...h.paletteOverride ?? {} } : null, T = c(l.palette, O);
        xt(K, _, u, w, R, T, A, {
          pixelScale: d,
          padPx: m,
          rotQuality: h.rotQuality ?? "nearest",
          ...h.frameIndex !== void 0 ? { frameIndex: h.frameIndex } : {},
          ...h.progress !== void 0 ? { progress: h.progress } : {},
          ...h.timeSec !== void 0 ? { timeSec: h.timeSec } : {}
        });
      };
      for (const w of M)
        w.skipOutline ? G.push(w) : N(w);
      p !== "none" && !A.empty && kt(
        K,
        _,
        u,
        d,
        {
          mode: p,
          ratio: y,
          ...h.outlineColor ? { outlineColor: h.outlineColor } : {},
          ...h.seloutHueShift !== void 0 ? { seloutHueShift: h.seloutHueShift } : {},
          bbox: A
        },
        { alpha: o, tmp: i, dil: f }
      );
      for (const w of G) N(w);
      const H = {
        width: _,
        height: u,
        data: h.cacheKey ? new Uint8ClampedArray(K) : K,
        bbox: A,
        cacheHit: !1
      };
      if (h.cacheKey && (r.set(h.cacheKey, H), r.size > n)) {
        const w = r.keys().next().value;
        w !== void 0 && r.delete(w);
      }
      return H;
    },
    clearCache() {
      a.clear(), r.clear();
    },
    dispose() {
      a.clear(), r.clear(), s = new Uint8ClampedArray(0), o = new Uint8Array(0), i = new Uint8Array(0), f = new Uint8Array(0);
    }
  };
}
function wt(e) {
  const t = (n) => n.map((a) => typeof a == "string" ? a.split("") : [...a]);
  return e.grid = t(e.grid), Array.isArray(e.frames) && (e.frames = e.frames.map((n) => t(n))), e;
}
function Je(e, t, n, a, r, s) {
  const o = Ae(e, r), { gw: i, gh: f } = q(o);
  if (n < 0 || n >= f || t < 0 || t >= i) return !1;
  const c = J(a) ? "." : a;
  if (c.length > 1 && typeof o[0] == "string" && (s == null ? void 0 : s.autoUpgrade) !== !1)
    return wt(e), Je(e, t, n, c, r, { autoUpgrade: !1 });
  const l = o[n];
  if (typeof l == "string") {
    const g = l.length < i ? l.padEnd(i, ".") : l;
    o[n] = g.slice(0, t) + c.charAt(0) + g.slice(t + 1);
  } else if (Array.isArray(l)) {
    for (; l.length < i; ) l.push(".");
    l[t] = c;
  }
  return r === 0 && Array.isArray(e.frames) && e.frames[0] && (e.grid = e.frames[0]), !0;
}
function Wt(e, t) {
  const n = Math.max(0, Math.round(S(t == null ? void 0 : t.pad, 0))), a = me(e), { gw: r, gh: s } = q(a), o = Array.isArray(a[0]);
  let i = r, f = s, c = -1, l = -1;
  for (let m = 0; m < s; m++)
    for (let p = 0; p < r; p++)
      J(V(a, m, p)) || (p < i && (i = p), p > c && (c = p), m < f && (f = m), m > l && (l = m));
  if (c < i || l < f)
    return {
      grid: o ? [["."]] : ["."],
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1,
      empty: !0
    };
  const g = c - i + 1 + n * 2, h = l - f + 1 + n * 2;
  if (o) {
    const m = [];
    for (let p = 0; p < h; p++) {
      const y = f + (p - n), x = new Array(g);
      for (let _ = 0; _ < g; _++) {
        const u = i + (_ - n);
        x[_] = y >= f && y <= l && u >= i && u <= c ? V(a, y, u) : ".";
      }
      m.push(x);
    }
    return {
      grid: m,
      offsetX: i - n,
      offsetY: f - n,
      width: g,
      height: h,
      empty: !1
    };
  }
  const d = [];
  for (let m = 0; m < h; m++) {
    const p = f + (m - n);
    let y = "";
    for (let x = 0; x < g; x++) {
      const _ = i + (x - n);
      y += p >= f && p <= l && _ >= i && _ <= c && V(a, p, _).charAt(0) || ".";
    }
    d.push(y);
  }
  return {
    grid: d,
    offsetX: i - n,
    offsetY: f - n,
    width: g,
    height: h,
    empty: !1
  };
}
function vt(e, t, n, a) {
  const r = Ae(e, a == null ? void 0 : a.frameIndex), { gw: s, gh: o } = q(r), i = new Uint8Array(s * o), f = [], c = { minX: s, minY: o, maxX: -1, maxY: -1 };
  if (t < 0 || t >= s || n < 0 || n >= o)
    return { coords: f, mask: i, width: s, height: o, bounds: c };
  const l = V(r, n, t);
  if (J(l)) return { coords: f, mask: i, width: s, height: o, bounds: c };
  const g = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1]
  ], h = [[t, n]];
  for (; h.length > 0; ) {
    const d = h.pop();
    if (!d) break;
    const m = d[0], p = d[1];
    if (m < 0 || m >= s || p < 0 || p >= o) continue;
    const y = p * s + m;
    if (i[y]) continue;
    const x = V(r, p, m);
    if (!J(x)) {
      i[y] = 1, f.push([m, p]), m < c.minX && (c.minX = m), m > c.maxX && (c.maxX = m), p < c.minY && (c.minY = p), p > c.maxY && (c.maxY = p);
      for (const [_, u] of g) h.push([m + _, p + u]);
    }
  }
  return { coords: f, mask: i, width: s, height: o, bounds: c };
}
function Ht(e, t, n) {
  const a = Ae(e, n == null ? void 0 : n.frameIndex), r = me(a), { gw: s, gh: o } = q(r);
  if (s === 0 || o === 0) return null;
  const i = Array.isArray(r[0]), f = new Uint8Array(s * o);
  if (t instanceof Uint8Array) {
    const b = Math.min(f.length, t.length);
    for (let k = 0; k < b; k++) f[k] = t[k] ? 1 : 0;
  } else
    for (const b of t) {
      const k = b[0], v = b[1];
      k >= 0 && k < s && v >= 0 && v < o && (f[v * s + k] = 1);
    }
  let c = s, l = -1, g = o, h = -1;
  for (let b = 0; b < o; b++)
    for (let k = 0; k < s; k++)
      f[b * s + k] && V(r, b, k) !== "." && (k < c && (c = k), k > l && (l = k), b < g && (g = b), b > h && (h = b));
  if (l < c || h < g) return null;
  const d = l - c + 1, m = h - g + 1;
  if ((n == null ? void 0 : n.eraseFromSource) === !0)
    for (let b = 0; b < o; b++)
      for (let k = 0; k < s; k++)
        f[b * s + k] && Je(e, k, b, ".", n == null ? void 0 : n.frameIndex);
  let y;
  if (i) {
    const b = [];
    for (let k = g; k <= h; k++) {
      const v = new Array(d);
      for (let K = c; K <= l; K++)
        v[K - c] = f[k * s + K] ? V(r, k, K) : ".";
      b.push(v);
    }
    y = b;
  } else {
    const b = [];
    for (let k = g; k <= h; k++) {
      let v = "";
      for (let K = c; K <= l; K++)
        v += f[k * s + K] && V(r, k, K).charAt(0) || ".";
      b.push(v);
    }
    y = b;
  }
  const x = (n == null ? void 0 : n.parentId) !== void 0 ? n.parentId : e.id || null, _ = !!(x && x === e.id), u = e.flipX ? s - c - d : c, M = e.flipY ? o - g - m : g;
  return {
    id: (n == null ? void 0 : n.id) || `${e.id || "layer"}_part`,
    name: (n == null ? void 0 : n.name) || "提取部件",
    parentId: x || null,
    x: _ ? u : S(e.x, 0) + u,
    y: _ ? M : S(e.y, 0) + M,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: I(S(n == null ? void 0 : n.pivotX, 0.5), 0, 1),
    pivotY: I(S(n == null ? void 0 : n.pivotY, 0.5), 0, 1),
    flipX: e.flipX,
    flipY: e.flipY,
    opacity: 1,
    visible: !0,
    locked: !1,
    blendMode: (n == null ? void 0 : n.blendMode) ?? e.blendMode ?? "normal",
    skipOutline: (n == null ? void 0 : n.skipOutline) !== void 0 ? !!n.skipOutline : !1,
    grid: y,
    ...n != null && n.boneRole && Ke.has(n.boneRole) ? { boneRole: n.boneRole } : {},
    ...(n == null ? void 0 : n.spring) !== void 0 ? { spring: n.spring } : {}
  };
}
function Fn(e, t) {
  const n = Ae(e, t == null ? void 0 : t.frameIndex), a = me(n), { gw: r, gh: s } = q(a);
  if (r === 0 || s === 0) return [];
  const o = Math.max(1, Math.round(S(t == null ? void 0 : t.minPixels, 1))), i = new Uint8Array(r * s), f = [];
  let c = 0;
  for (let l = 0; l < s; l++)
    for (let g = 0; g < r; g++) {
      const h = l * r + g;
      if (i[h] || V(a, l, g) === ".") continue;
      const d = vt({ grid: a }, g, l, {});
      for (const [x, _] of d.coords) i[_ * r + x] = 1;
      if (d.coords.length < o) continue;
      const m = `${e.id || "part"}_${c++}`, p = `${e.name || e.id || "部件"} #${c}`, y = Ht(e, d.coords, {
        id: m,
        name: p,
        parentId: (t == null ? void 0 : t.parentId) !== void 0 ? t.parentId : e.parentId ?? null,
        eraseFromSource: !1,
        ...(t == null ? void 0 : t.frameIndex) !== void 0 ? { frameIndex: t.frameIndex } : {}
      });
      y && f.push(y);
    }
  return f;
}
function Rt(e, t) {
  const n = Ie(e, t);
  let a = 1 / 0, r = 1 / 0, s = -1 / 0, o = -1 / 0;
  for (const i of e.layers) {
    if (!i || i.visible === !1) continue;
    const f = xe(i, t), { gw: c, gh: l } = q(f);
    if (c === 0 || l === 0) continue;
    const g = n.get(i.id);
    if (!g) continue;
    let h = 0, d = c - 1, m = 0, p = l - 1;
    {
      h = c, d = -1, m = l, p = -1;
      for (let _ = 0; _ < l; _++)
        for (let u = 0; u < c; u++)
          if (!J(V(f, _, u))) {
            const M = i.flipX ? c - 1 - u : u, b = i.flipY ? l - 1 - _ : _;
            M < h && (h = M), M > d && (d = M), b < m && (m = b), b > p && (p = b);
          }
      if (d < h || p < m) continue;
    }
    const y = g.mat, x = [
      [h, m],
      [d + 1, m],
      [h, p + 1],
      [d + 1, p + 1]
    ];
    for (const [_, u] of x) {
      const M = y[0] * _ + y[2] * u + y[4], b = y[1] * _ + y[3] * u + y[5];
      M < a && (a = M), M > s && (s = M), b < r && (r = b), b > o && (o = b);
    }
  }
  return !Number.isFinite(a) || !Number.isFinite(s) ? { minX: 0, minY: 0, maxX: 0, maxY: 0, width: 0, height: 0, empty: !0 } : { minX: a, minY: r, maxX: s, maxY: o, width: s - a, height: o - r, empty: !1 };
}
function Ot(e, t) {
  const n = t != null && t.mutate ? e : Ue(e), a = Rt(n);
  if (a.empty) return n;
  const r = Math.max(1, Math.round(S(t == null ? void 0 : t.minW, 32))), s = Math.max(1, Math.round(S(t == null ? void 0 : t.minH, 32))), o = Math.max(0, Math.round(S(t == null ? void 0 : t.padX, 2))), i = Math.max(0, Math.round(S(t == null ? void 0 : t.padTop, 2))), f = Math.max(0, Math.round(S(t == null ? void 0 : t.padBottom, 2)));
  n.stageW = Math.max(r, Math.ceil(a.width) + o * 2), n.stageH = Math.max(s, Math.ceil(a.height) + i + f);
  const c = (t == null ? void 0 : t.alignY) ?? "bottom", l = Math.round((n.stageW - a.width) * 0.5 - a.minX), g = Math.round(c === "center" ? (n.stageH - a.height) * 0.5 - a.minY : n.stageH - f - a.maxY);
  for (const h of n.layers)
    h && !h.parentId && (h.x = Number((S(h.x, 0) + l).toFixed(3)), h.y = Number((S(h.y, 0) + g).toFixed(3)));
  return n;
}
function Gt(e, t, n, a) {
  const r = I(Math.round(S(e, 16)), 1, 128), s = I(Math.round(S(t, 16)), 1, 128), o = !!(a != null && a.mirrorX), i = !!(a != null && a.matrix), f = Array.from({ length: s }, () => new Array(r).fill(".")), c = (u, M, b) => {
    M < 0 || M >= s || u < 0 || u >= r || Z(f, M, u, J(b) ? "." : b);
  }, l = (u, M, b, k) => {
    const v = Math.round(u), K = Math.round(M);
    c(v, K, b), k && c(r - 1 - v, K, b);
  }, g = (u, M, b, k, v) => {
    const K = I(Math.round(S(b, 1)), 1, 6);
    if (K <= 1) {
      l(u, M, k, v);
      return;
    }
    const A = Math.round(u), G = Math.round(M), N = -Math.floor((K - 1) / 2), H = Math.ceil((K - 1) / 2), w = Math.max(Math.abs(N), Math.abs(H));
    for (let R = N; R <= H; R++)
      for (let O = N; O <= H; O++)
        K >= 3 && Math.abs(O) === w && Math.abs(R) === w || l(A + O, G + R, k, v);
  }, h = (u, M, b, k, v) => {
    let K = Math.round(u), A = Math.round(M);
    const G = Math.round(b), N = Math.round(k), H = Math.abs(G - K), w = K < G ? 1 : -1, R = -Math.abs(N - A), O = A < N ? 1 : -1;
    let T = H + R, W = 0;
    for (; W++ < 4096 && (c(K, A, v), !(K === G && A === N)); ) {
      const Y = 2 * T;
      Y >= R && (T += R, K += w), Y <= H && (T += H, A += O);
    }
  }, d = (u, M, b, k, v, K, A) => {
    const G = I(Math.round(S(v, 1)), 1, 6);
    if (G <= 1) {
      h(u, M, b, k, K), A && h(r - 1 - u, M, r - 1 - b, k, K);
      return;
    }
    const N = I(Math.ceil(Math.hypot(b - u, k - M) * 1.5), 1, 256);
    for (let H = 0; H <= N; H++) {
      const w = H / N;
      g(u + (b - u) * w, M + (k - M) * w, G, K, A);
    }
  }, m = (u, M, b, k, v, K) => {
    const A = Math.round(Math.min(u, b)), G = Math.round(Math.max(u, b)), N = Math.round(Math.min(M, k)), H = Math.round(Math.max(M, k)), w = Math.max(0, A), R = Math.min(r - 1, G), O = Math.max(0, N), T = Math.min(s - 1, H);
    if (!(w > R || O > T))
      for (let W = O; W <= T; W++)
        for (let Y = w; Y <= R; Y++)
          !K && W > N && W < H && Y > A && Y < G || c(Y, W, v);
  }, p = (u, M, b, k, v, K) => {
    const A = Math.max(r, s) * 2, G = I(Math.abs(S(b, 1)), 0.5, A), N = I(Math.abs(S(k, 1)), 0.5, A), H = Math.max(0, Math.floor(u - G)), w = Math.min(r - 1, Math.ceil(u + G)), R = Math.max(0, Math.floor(M - N)), O = Math.min(s - 1, Math.ceil(M + N));
    if (H > w || R > O) return;
    const T = 1 / (G * G), W = 1 / (N * N), Y = Math.max(0, G - 1), F = Math.max(0, N - 1), X = Y > 0 ? 1 / (Y * Y) : 0, L = F > 0 ? 1 / (F * F) : 0;
    for (let P = R; P <= O; P++) {
      const B = P - M;
      for (let z = H; z <= w; z++) {
        const C = z - u;
        C * C * T + B * B * W > 1 + 1e-6 || !K && Y > 0 && F > 0 && C * C * X + B * B * L < 1 - 1e-6 || c(z, P, v);
      }
    }
  }, y = (u) => {
    if (!Array.isArray(u)) return [];
    const M = [], b = Math.min(u.length, 64);
    for (let k = 0; k < b; k++) {
      const v = u[k];
      v && ("x" in v ? M.push([S(v.x, 0), S(v.y, 0)]) : M.push([S(v[0], 0), S(v[1], 0)]));
    }
    return M;
  }, x = (u, M, b, k) => {
    if (u.length < 2) return;
    let v = 0;
    if (M && u.length >= 3) {
      let K = s, A = -1;
      for (const [, H] of u)
        H < K && (K = H), H > A && (A = H);
      const G = Math.max(0, Math.floor(K)), N = Math.min(s - 1, Math.ceil(A));
      for (let H = G; H <= N; H++) {
        const w = H + 0.5, R = [];
        for (let O = 0, T = u.length - 1; O < u.length; T = O++) {
          const W = u[O], Y = u[T];
          if (!W || !Y) continue;
          const [F, X] = W, [L, P] = Y;
          X > w != P > w && R.push(F + (w - X) * (L - F) / (P - X));
        }
        R.sort((O, T) => O - T);
        for (let O = 0; O + 1 < R.length; O += 2) {
          const T = R[O], W = R[O + 1];
          if (T === void 0 || W === void 0) continue;
          const Y = Math.max(0, Math.ceil(T - 0.5)), F = Math.min(r - 1, Math.floor(W - 0.5));
          for (let X = Y; X <= F; X++)
            l(X, H, b, k), v++;
        }
      }
    }
    if (!M || u.length < 3 || v === 0)
      for (let K = 0; K < u.length; K++) {
        const A = u[K], G = u[(K + 1) % u.length];
        if (!(!A || !G)) {
          if (!M && K === u.length - 1 && u.length === 2) break;
          d(A[0], A[1], G[0], G[1], 1, b, k);
        }
      }
  }, _ = Array.isArray(n) ? n.slice(0, 128) : [];
  for (const u of _) {
    if (!u || typeof u != "object") continue;
    let M = String(u.op || "").toLowerCase().trim(), b = u.color !== void 0 ? String(u.color) : u.c !== void 0 ? String(u.c) : "A";
    (u.erase === !0 || b === "erase" || M === "cut" || M === "carve") && (b = ".", (M === "cut" || M === "carve") && (Array.isArray(u.pts) || Array.isArray(u.points) ? M = "poly" : (u.angle !== void 0 || u.deg !== void 0) && (u.rx !== void 0 || u.ry !== void 0 || u.r !== void 0) ? M = "rotellipse" : u.rx !== void 0 || u.ry !== void 0 || u.r !== void 0 ? M = "ellipse" : u.x1 !== void 0 || u.x2 !== void 0 ? M = "line" : M = "rect")), !i && b.length > 1 && (b = b.trim().charAt(0) || ".");
    const k = u.mirrorX !== void 0 ? !!u.mirrorX : o, v = u.thickness !== void 0 ? u.thickness : u.width !== void 0 ? u.width : M === "thickline" ? 2 : 1;
    if (M === "pixel" || M === "dot")
      l(S(u.x, 0), S(u.y, 0), b, k);
    else if (M === "line" || M === "thickline") {
      const K = u.x2 !== void 0 || u.y2 !== void 0, A = S(K ? u.x1 : u.x0 ?? u.x, 0), G = S(K ? u.y1 : u.y0 ?? u.y, 0), N = S(K ? u.x2 : u.x1, 0), H = S(K ? u.y2 : u.y1, 0);
      d(A, G, N, H, v, b, k);
    } else if (M === "rect") {
      const K = S(u.x ?? u.x0, 0), A = S(u.y ?? u.y0, 0), G = I(S(u.w, 1), 1, r * 2), N = I(S(u.h, 1), 1, s * 2), H = u.filled !== !1;
      m(K, A, K + G - 1, A + N - 1, b, H), k && m(r - (K + G), A, r - 1 - K, A + N - 1, b, H);
    } else if (M === "ellipse" || M === "circle") {
      const K = S(u.cx ?? u.x, r * 0.5), A = S(u.cy ?? u.y, s * 0.5), G = S(u.rx ?? u.r, 2), N = S(u.ry ?? u.r, 2), H = u.filled !== !1;
      p(K, A, G, N, b, H), k && p(r - 1 - K, A, G, N, b, H);
    } else if (M === "rotellipse" || M === "rotated_ellipse") {
      const K = S(u.cx ?? u.x, r * 0.5), A = S(u.cy ?? u.y, s * 0.5), G = Math.max(0.5, Math.abs(S(u.rx ?? u.r, 2))), N = Math.max(0.5, Math.abs(S(u.ry ?? u.r, 2))), H = -S(u.angle ?? u.deg, 0) * Math.PI / 180, w = Math.cos(H), R = Math.sin(H), O = u.filled !== !1, T = Math.ceil(Math.max(G, N)) + 1, W = Math.max(0, Math.floor(A - T)), Y = Math.min(s - 1, Math.ceil(A + T)), F = Math.max(0, Math.floor(K - T)), X = Math.min(r - 1, Math.ceil(K + T)), L = 1 / (G * G), P = 1 / (N * N), B = Math.max(0, G - 1), z = Math.max(0, N - 1), C = B > 0 ? 1 / (B * B) : 0, D = z > 0 ? 1 / (z * z) : 0;
      for (let $ = W; $ <= Y; $++)
        for (let U = F; U <= X; U++) {
          const Q = U - K, ce = $ - A, re = Q * w - ce * R, oe = Q * R + ce * w;
          re * re * L + oe * oe * P > 1 + 1e-6 || !O && B > 0 && z > 0 && re * re * C + oe * oe * D < 1 - 1e-6 || l(U, $, b, k);
        }
    } else if (M === "poly" || M === "polygon") {
      const K = y(u.pts ?? u.points);
      x(K, u.filled !== !1, b, k);
    } else if (M === "curve" || M === "bezier") {
      const K = y(u.pts ?? u.points), A = [], [G, N, H, w] = K;
      if (G && N && H && w) {
        const R = G, O = N, T = H, W = w, Y = I(
          Math.ceil(
            (Math.hypot(O[0] - R[0], O[1] - R[1]) + Math.hypot(T[0] - O[0], T[1] - O[1]) + Math.hypot(W[0] - T[0], W[1] - T[1])) * 2
          ),
          12,
          256
        );
        for (let F = 0; F <= Y; F++) {
          const X = F / Y, L = 1 - X;
          A.push([
            L * L * L * R[0] + 3 * L * L * X * O[0] + 3 * L * X * X * T[0] + X * X * X * W[0],
            L * L * L * R[1] + 3 * L * L * X * O[1] + 3 * L * X * X * T[1] + X * X * X * W[1]
          ]);
        }
      } else if (K.length === 0 && u.x3 !== void 0 && u.y3 !== void 0) {
        const R = [S(u.x0, 0), S(u.y0, 0)], O = [S(u.x1, 0), S(u.y1, 0)], T = [S(u.x2, 0), S(u.y2, 0)], W = [S(u.x3, 0), S(u.y3, 0)], Y = I(
          Math.ceil(
            (Math.hypot(O[0] - R[0], O[1] - R[1]) + Math.hypot(T[0] - O[0], T[1] - O[1]) + Math.hypot(W[0] - T[0], W[1] - T[1])) * 2
          ),
          12,
          256
        );
        for (let F = 0; F <= Y; F++) {
          const X = F / Y, L = 1 - X;
          A.push([
            L * L * L * R[0] + 3 * L * L * X * O[0] + 3 * L * X * X * T[0] + X * X * X * W[0],
            L * L * L * R[1] + 3 * L * L * X * O[1] + 3 * L * X * X * T[1] + X * X * X * W[1]
          ]);
        }
      } else {
        const [R, O, T] = K, W = R !== void 0 && O !== void 0 && T !== void 0, Y = W ? R[0] : S(u.x0, 0), F = W ? R[1] : S(u.y0, 0), X = W ? O[0] : u.cx !== void 0 ? S(u.cx, 0) : u.x2 !== void 0 ? S(u.x1, 0) : (Y + S(u.x1, r - 1)) * 0.5, L = W ? O[1] : u.cy !== void 0 ? S(u.cy, 0) : u.y2 !== void 0 ? S(u.y1, 0) : (F + S(u.y1, s - 1)) * 0.5, P = W ? T[0] : S(u.x2 ?? u.x1, r - 1), B = W ? T[1] : S(u.y2 ?? u.y1, s - 1), z = I(
          Math.ceil((Math.hypot(X - Y, L - F) + Math.hypot(P - X, B - L)) * 2),
          10,
          256
        );
        for (let C = 0; C <= z; C++) {
          const D = C / z, $ = 1 - D;
          A.push([
            $ * $ * Y + 2 * $ * D * X + D * D * P,
            $ * $ * F + 2 * $ * D * L + D * D * B
          ]);
        }
      }
      if (u.filled === !0 && A.length >= 3)
        x(A, !0, b, k);
      else
        for (let R = 0; R + 1 < A.length; R++) {
          const O = A[R], T = A[R + 1];
          !O || !T || d(O[0], O[1], T[0], T[1], v, b, k);
        }
    } else if (M === "diamond") {
      const K = Math.round(S(u.cx ?? u.x, r * 0.5)), A = Math.round(S(u.cy ?? u.y, s * 0.5)), G = I(Math.round(S(u.r, 2)), 1, 64), N = u.filled !== !1;
      for (let H = -G; H <= G; H++) {
        const w = G - Math.abs(H);
        if (N)
          for (let R = -w; R <= w; R++) l(K + R, A + H, b, k);
        else
          l(K - w, A + H, b, k), l(K + w, A + H, b, k);
      }
    } else if (M === "arc") {
      const K = S(u.cx ?? u.x, r * 0.5), A = S(u.cy ?? u.y, s * 0.5), G = Math.max(1, S(u.rx ?? u.r, 3)), N = Math.max(1, S(u.ry ?? u.r, 3)), H = S(u.startAngle, 0) * Math.PI / 180, w = S(u.endAngle, 180) * Math.PI / 180, R = I(Math.ceil(Math.max(G, N) * Math.abs(w - H) * 2.5), 8, 256);
      for (let O = 0; O <= R; O++) {
        const T = H + (w - H) * (O / R);
        g(K + Math.cos(T) * G, A + Math.sin(T) * N, v, b, k);
      }
    }
  }
  return i ? f : f.map((u) => u.map((M) => M.charAt(0) || ".").join(""));
}
function En(e, t) {
  const n = me(e), { gw: a, gh: r } = q(n);
  if (a < 3 || r < 3) return n;
  const s = Array.isArray(n[0]), o = Array.from(
    { length: r },
    (f, c) => Array.from({ length: a }, (l, g) => V(n, c, g))
  ), i = (f, c) => f >= 0 && f < r && c >= 0 && c < a && ee(o, f, c) !== ".";
  if ((t == null ? void 0 : t.fillPinholes) !== !1) {
    const f = [];
    for (let c = 1; c < r - 1; c++)
      for (let l = 1; l < a - 1; l++) {
        if (ee(o, c, l) !== ".") continue;
        const g = ee(o, c - 1, l), h = ee(o, c + 1, l), d = ee(o, c, l - 1), m = ee(o, c, l + 1);
        g !== "." && g === h && g === d && g === m && f.push([c, l, g]);
      }
    for (const [c, l, g] of f) Z(o, c, l, g);
  }
  if ((t == null ? void 0 : t.pruneSpurs) === !0) {
    const f = [];
    for (let c = 0; c < r; c++)
      for (let l = 0; l < a; l++) {
        if (ee(o, c, l) === ".") continue;
        const g = i(c - 1, l), h = i(c + 1, l), d = i(c, l - 1), m = i(c, l + 1);
        if ((g ? 1 : 0) + (h ? 1 : 0) + (d ? 1 : 0) + (m ? 1 : 0) === 1) {
          if (h && !i(c - 1, l - 1) && !i(c - 1, l + 1) && i(c + 1, l - 1) && i(c + 1, l + 1)) {
            let y = 0;
            for (let x = -2; x <= 2; x++) i(c + 1, l + x) && y++;
            y >= 5 && f.push([c, l]);
          } else if (g && !i(c + 1, l - 1) && !i(c + 1, l + 1) && i(c - 1, l - 1) && i(c - 1, l + 1)) {
            let y = 0;
            for (let x = -2; x <= 2; x++) i(c - 1, l + x) && y++;
            y >= 5 && f.push([c, l]);
          } else if (m && !i(c - 1, l - 1) && !i(c + 1, l - 1) && i(c - 1, l + 1) && i(c + 1, l + 1)) {
            let y = 0;
            for (let x = -2; x <= 2; x++) i(c + x, l + 1) && y++;
            y >= 5 && f.push([c, l]);
          } else if (d && !i(c - 1, l + 1) && !i(c + 1, l + 1) && i(c - 1, l - 1) && i(c + 1, l - 1)) {
            let y = 0;
            for (let x = -2; x <= 2; x++) i(c + x, l - 1) && y++;
            y >= 5 && f.push([c, l]);
          }
        }
      }
    if (f.length > 0 && f.length <= 8)
      for (const [c, l] of f) Z(o, c, l, ".");
  }
  if ((t == null ? void 0 : t.removeOrphans) !== !1) {
    const f = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1]
    ], c = [];
    for (let l = 0; l < r; l++)
      for (let g = 0; g < a; g++) {
        if (ee(o, l, g) === ".") continue;
        let h = !1;
        for (const [d, m] of f)
          if (i(l + m, g + d)) {
            h = !0;
            break;
          }
        h || c.push([l, g]);
      }
    if (c.length > 0 && c.length <= 6)
      for (const [l, g] of c) Z(o, l, g, ".");
  }
  return s ? o : o.map((f) => f.join(""));
}
const It = "2.1.0-socket-contract", _e = "MVU_CUSTOM_PROC_PARTS_V2", we = "MVU_CUSTOM_PROC_DISABLE_BUILTIN_V2", Nt = Object.freeze([
  "head",
  "torso",
  "legs",
  "hand",
  "back"
]), be = Object.freeze({
  head: "头部/头饰",
  torso: "躯干/服饰",
  legs: "下肢/战靴",
  hand: "主手武器",
  back: "披风/背饰"
});
function ne(e) {
  return e < 0 ? 0 : Math.min(e, 1);
}
function qe(e) {
  return e === "head" || e === "torso" || e === "legs" || e === "hand" || e === "back";
}
function Qe(e) {
  return e === "normal" || e === "add" || e === "screen";
}
function he(e, t) {
  return typeof e == "string" ? t >= 0 && t < e.length ? e.charAt(t) : "" : Array.isArray(e) && t >= 0 && t < e.length ? String(e[t] ?? "") : "";
}
function Tt(e) {
  const t = [];
  for (let n = 0; n < e.length; n++) {
    const a = e[n];
    typeof a == "string" ? t.push(a.split("")) : Array.isArray(a) && t.push(a.map((r) => String(r ?? ".")));
  }
  return t;
}
function Re(e) {
  if (!Array.isArray(e)) return 0;
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const a = e[n];
    if (a)
      for (let r = 0; r < a.length; r++) {
        const s = he(a, r);
        s && s !== "." && s !== " " && t++;
      }
  }
  return t;
}
function ye(e, t) {
  let n = 2166136261;
  const a = (r) => {
    for (let s = 0; s < r.length; s++)
      n ^= r.charCodeAt(s), n = Math.imul(n, 16777619) >>> 0;
  };
  if (a(`${String(e || "head")}|`), Array.isArray(t))
    for (let r = 0; r < t.length; r++) {
      const s = t[r];
      a(Array.isArray(s) ? s.join(",") : String(s || "")), a(";");
    }
  return `${String(e || "head")}_${n.toString(36)}`;
}
function Ze(e) {
  const t = `${String((e == null ? void 0 : e.id) || "")} ${String((e == null ? void 0 : e.name) || "")}`.toLowerCase();
  return /back|cloak|wing|tail|cape|scarf|banner|披风|后摆|翼|背|旗|披巾/.test(t) ? "back" : /torso|body|outfit|躯干|服饰|礼服|甲|袍|衣/.test(t) ? "torso" : /leg|boot|thigh|下肢|腿|靴/.test(t) ? "legs" : /weapon|blade|sword|staff|gun|bow|axe|spear|gauntlet|arm|gear_|武器|主手|剑|刀|杖|弓|拳套/.test(
    t
  ) ? "hand" : "head";
}
function De(e) {
  if (!Array.isArray(e) || !e.length) return [];
  let t = e.length, n = -1, a = 1 / 0, r = -1;
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    if (i)
      for (let f = 0; f < i.length; f++) {
        const c = he(i, f);
        c && c !== "." && c !== " " && (o < t && (t = o), o > n && (n = o), f < a && (a = f), f > r && (r = f));
      }
  }
  if (n < t || r < a) return [];
  const s = [];
  for (let o = t; o <= n; o++) {
    const i = e[o], f = new Array(r - a + 1);
    for (let c = a; c <= r; c++) {
      const l = he(i, c);
      f[c - a] = l && l !== " " ? l : ".";
    }
    s.push(f);
  }
  return s;
}
function et(e, t) {
  const n = Array.isArray(e.baseGrid) && e.baseGrid.length > 0 ? e.baseGrid : e.grid || [], a = t || {}, r = [];
  for (let o = 0; o < n.length; o++) {
    const i = n[o], f = i ? i.length : 0, c = new Array(f);
    for (let l = 0; l < f; l++) {
      const g = he(i, l);
      if (!g || g === ".") {
        c[l] = ".";
        continue;
      }
      if (g.startsWith("#")) {
        c[l] = g;
        continue;
      }
      const h = a[g], d = typeof h == "string" ? h : h != null && h.hex ? h.hex : null;
      c[l] = d || ".";
    }
    r.push(c);
  }
  const s = Wt(r);
  return s.empty ? { grid: [], offsetX: 0, offsetY: 0 } : { grid: Tt(s.grid), offsetX: s.offsetX, offsetY: s.offsetY };
}
function pe(e) {
  if (!e) return { l: -1, r: -1, w: 0 };
  let t = -1, n = -1, a = -1;
  for (let r = 0; r < e.length; r++) {
    const s = he(e, r);
    s && s !== "." && s !== " " ? (a < 0 && (a = r), r - a > n - t && (t = a, n = r)) : a = -1;
  }
  return { l: t, r: n, w: t >= 0 ? n - t + 1 : 0 };
}
function se(e, t, n, a) {
  const r = Math.max(1, n), s = Math.max(1, a), o = ne(e / r), i = ne(t / s);
  return {
    pivotX: Number(o.toFixed(4)),
    pivotY: Number(i.toFixed(4)),
    attachOffsetX: Number((r * o - e).toFixed(3)),
    attachOffsetY: Number((s * i - t).toFixed(3))
  };
}
function Oe(e, t) {
  const n = Math.max(1, Array.isArray(t) ? t.length : 1), a = Array.isArray(t) ? t[0] : void 0, r = Math.max(1, a ? a.length : 1);
  if (e === "torso") {
    const s = pe(a), o = s.w > 0 ? (s.l + s.r + 1) * 0.5 : r * 0.5;
    return {
      sockets: {
        neck: { x: o, y: 0 },
        back: { x: o, y: n * 0.42 },
        hand: { x: Math.min(r - 1, Math.round(o + 4)), y: n * 0.52 }
      },
      pivotX: 0.5,
      pivotY: 0.9,
      attachOffsetX: 0,
      attachOffsetY: 0,
      hasIntegratedLegs: n >= 9
    };
  }
  if (e === "legs") {
    const s = pe(a);
    return {
      sockets: { waist: { x: s.w > 0 ? (s.l + s.r + 1) * 0.5 : r * 0.5, y: 0 } },
      pivotX: 0.5,
      pivotY: 0.9,
      attachOffsetX: 0,
      attachOffsetY: 0,
      hasIntegratedLegs: !1
    };
  }
  if (e === "head") {
    const s = Array.isArray(t) ? t[n - 1] : void 0, o = pe(s), i = o.w > 0 ? (o.l + o.r + 1) * 0.5 : r * 0.5;
    return { sockets: null, ...se(i, n, r, n), hasIntegratedLegs: !1 };
  }
  return e === "hand" ? {
    sockets: null,
    pivotX: 0.16,
    pivotY: 0.8,
    attachOffsetX: 0,
    attachOffsetY: 0,
    hasIntegratedLegs: !1
  } : {
    sockets: null,
    pivotX: 0.72,
    pivotY: 0.4,
    attachOffsetX: 0,
    attachOffsetY: 0,
    hasIntegratedLegs: !1
  };
}
function tt(e) {
  var h, d;
  const t = e.find((m) => m.slot === "torso") ?? null, n = e.find((m) => m.slot === "head") ?? null, a = e.find((m) => m.slot === "legs") ?? null;
  let r = 0, s = 0, o = 0, i = 0;
  if (t) {
    const m = t.baked, p = m.length, y = ((h = m[0]) == null ? void 0 : h.length) ?? 1;
    r = t.origWorldY, s = t.origWorldY + p - 1;
    let x = { l: 0, r: y - 1, w: 0 };
    for (let _ = 0; _ < Math.min(3, p); _++) {
      const u = pe(m[_]);
      u.w > x.w && (x = u);
    }
    o = t.origWorldX + (x.w > 0 ? x.l : 0), i = t.origWorldX + (x.w > 0 ? x.r : y - 1);
  } else n && (r = n.origWorldY + n.baked.length, s = r + 8, o = n.origWorldX, i = n.origWorldX + (((d = n.baked[0]) == null ? void 0 : d.length) ?? 1) - 1);
  const f = Math.round((o + i + 1) * 0.5 * 2) / 2, c = r, l = Math.max(4, s - r + 1), g = Math.min(
    i,
    Math.round(f + Math.min(4.5, Math.max(3, (i - o) * 0.34)))
  );
  return {
    neckX: f,
    neckY: c,
    waistX: f,
    waistY: a ? a.origWorldY : s,
    backX: f,
    backY: Number((r + l * 0.42).toFixed(2)),
    handX: g,
    handY: Number((r + l * 0.52).toFixed(2)),
    hasLegsLayer: !!a
  };
}
function Yt(e, t = "", n) {
  var g, h;
  if (!e || !Array.isArray(e.layers) || !e.layers.length)
    return {
      splittable: !1,
      code: "empty",
      reason: "当前角色没有可拆分的图层。",
      validCount: 0,
      newLayers: [],
      duplicateLayers: [],
      isSingleLayer: !1
    };
  const a = [], r = [], s = [], o = /* @__PURE__ */ new Set(), i = Ie(e), f = String(e.id || t || `rig_${Date.now().toString(36)}`), c = Number(e.stageW) || 32, l = Number(e.stageH) || 32;
  for (let d = 0; d < e.layers.length; d++) {
    const m = e.layers[d];
    if (!((g = m == null ? void 0 : m.grid) != null && g.length) || String(m.name || "").startsWith("空锚点")) continue;
    const p = et(m, e.palette);
    if (Re(p.grid) < 2) continue;
    const y = Ze(m), x = ye(y, p.grid), _ = (t ? `${t.slice(0, 6)}·` : "") + (m.name || be[y]), u = i.get(m.id), M = Number(((u ? u.mat[4] : Number(m.x) || 0) + p.offsetX).toFixed(3)), b = Number(((u ? u.mat[5] : Number(m.y) || 0) + p.offsetY).toFixed(3));
    a.push({
      layer: m,
      slot: y,
      hash: x,
      baked: p.grid,
      label: _,
      originGroup: f,
      origWorldX: M,
      origWorldY: b,
      origStageW: c,
      origStageH: l,
      origZIndex: d,
      sockets: null,
      pivotX: 0.5,
      pivotY: 0.5,
      attachOffsetX: 0,
      attachOffsetY: 0,
      hasIntegratedLegs: !1
    });
  }
  if (a.length > 0) {
    const d = tt(a);
    for (const m of a) {
      const p = m.baked.length, y = ((h = m.baked[0]) == null ? void 0 : h.length) ?? 1, x = m.origWorldX, _ = m.origWorldY;
      if (m.slot === "torso") {
        m.sockets = {
          neck: {
            x: Number((d.neckX - x).toFixed(3)),
            y: Number((d.neckY - _).toFixed(3))
          },
          back: {
            x: Number((d.backX - x).toFixed(3)),
            y: Number((d.backY - _).toFixed(3))
          },
          hand: {
            x: Number((d.handX - x).toFixed(3)),
            y: Number((d.handY - _).toFixed(3))
          }
        }, m.hasIntegratedLegs = !d.hasLegsLayer;
        const u = d.hasLegsLayer ? se(d.waistX - x, d.waistY - _, y, p) : {
          pivotX: ne((d.neckX - x) / y),
          pivotY: 0.9,
          attachOffsetX: 0,
          attachOffsetY: 0
        };
        m.pivotX = u.pivotX, m.pivotY = u.pivotY, m.attachOffsetX = u.attachOffsetX, m.attachOffsetY = u.attachOffsetY;
      } else if (m.slot === "legs")
        m.sockets = {
          waist: {
            x: Number((d.waistX - x).toFixed(3)),
            y: Number((d.waistY - _).toFixed(3))
          }
        }, m.pivotX = ne((d.waistX - x) / y), m.pivotY = 0.9, m.attachOffsetX = 0, m.attachOffsetY = 0, m.hasIntegratedLegs = !1;
      else if (m.slot === "head") {
        const u = se(d.neckX - x, d.neckY - _, y, p);
        m.pivotX = u.pivotX, m.pivotY = u.pivotY, m.attachOffsetX = u.attachOffsetX, m.attachOffsetY = u.attachOffsetY, m.sockets = null, m.hasIntegratedLegs = !1;
      } else if (m.slot === "back") {
        const u = Math.min(y, Math.max(y * 0.72, d.backX - x)), M = Math.min(p * 0.75, Math.max(p * 0.3, d.backY - _)), b = se(u, M, y, p);
        m.pivotX = b.pivotX, m.pivotY = b.pivotY, m.attachOffsetX = Number((x + u - d.backX + b.attachOffsetX).toFixed(3)), m.attachOffsetY = Number((_ + M - d.backY + b.attachOffsetY).toFixed(3)), m.sockets = null, m.hasIntegratedLegs = !1;
      } else {
        const u = se(d.handX - x, d.handY - _, y, p);
        m.pivotX = u.pivotX, m.pivotY = u.pivotY, m.attachOffsetX = u.attachOffsetX, m.attachOffsetY = u.attachOffsetY, m.sockets = null, m.hasIntegratedLegs = !1;
      }
    }
  }
  for (const d of a)
    n != null && n(d.slot, d.hash) || o.has(d.hash) ? s.push(d) : (o.add(d.hash), r.push(d));
  return a.length ? r.length ? {
    splittable: !0,
    code: "ok",
    reason: "",
    validCount: a.length,
    newLayers: r,
    duplicateLayers: s,
    isSingleLayer: a.length === 1
  } : {
    splittable: !1,
    code: "all_duplicate",
    reason: "该角色的图层已全部存在于骨骼部件库中。",
    validCount: a.length,
    newLayers: [],
    duplicateLayers: s,
    isSingleLayer: a.length === 1
  } : {
    splittable: !1,
    code: "empty",
    reason: "当前角色不包含有效像素图层。",
    validCount: 0,
    newLayers: [],
    duplicateLayers: [],
    isSingleLayer: !1
  };
}
function Xt(e) {
  if (!E(e)) return null;
  const t = {};
  for (const [n, a] of Object.entries(e))
    E(a) && typeof a.x == "number" && typeof a.y == "number" && (t[n] = { x: a.x, y: a.y });
  return Object.keys(t).length > 0 ? t : null;
}
function Lt(e) {
  if (!E(e) || typeof e.id != "string" || !e.id || !Array.isArray(e.grid)) return null;
  const t = [];
  for (const s of e.grid)
    Array.isArray(s) ? t.push(s.map((o) => String(o ?? "."))) : typeof s == "string" && t.push(s.split(""));
  const n = qe(e.slot) ? e.slot : "head", a = Oe(n, t), r = Qe(e.blendMode) ? e.blendMode : "normal";
  return {
    schema: "MVU_RIG_PART_V2",
    id: e.id,
    slot: n,
    name: typeof e.name == "string" ? e.name : `自定${be[n]}`,
    hash: typeof e.hash == "string" ? e.hash : ye(n, t),
    grid: t,
    originGroup: typeof e.originGroup == "string" ? e.originGroup : "",
    origWorldX: typeof e.origWorldX == "number" && Number.isFinite(e.origWorldX) ? e.origWorldX : 0,
    origWorldY: typeof e.origWorldY == "number" && Number.isFinite(e.origWorldY) ? e.origWorldY : 0,
    origStageW: typeof e.origStageW == "number" && Number.isFinite(e.origStageW) ? e.origStageW : 32,
    origStageH: typeof e.origStageH == "number" && Number.isFinite(e.origStageH) ? e.origStageH : 32,
    origZIndex: typeof e.origZIndex == "number" && Number.isFinite(e.origZIndex) ? e.origZIndex : 0,
    sockets: Xt(e.sockets) ?? a.sockets,
    pivotX: typeof e.pivotX == "number" && Number.isFinite(e.pivotX) ? ne(e.pivotX) : a.pivotX,
    pivotY: typeof e.pivotY == "number" && Number.isFinite(e.pivotY) ? ne(e.pivotY) : a.pivotY,
    attachOffsetX: typeof e.attachOffsetX == "number" && Number.isFinite(e.attachOffsetX) ? e.attachOffsetX : a.attachOffsetX,
    attachOffsetY: typeof e.attachOffsetY == "number" && Number.isFinite(e.attachOffsetY) ? e.attachOffsetY : a.attachOffsetY,
    hasIntegratedLegs: typeof e.hasIntegratedLegs == "boolean" ? e.hasIntegratedLegs : a.hasIntegratedLegs,
    blendMode: r,
    skipOutline: !!e.skipOutline,
    createdAt: typeof e.createdAt == "number" && Number.isFinite(e.createdAt) ? e.createdAt : Date.now()
  };
}
function Cn(e) {
  const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  let a = !1, r = e ?? null;
  function s(b) {
    r = b && typeof b.read == "function" && typeof b.write == "function" ? b : null;
  }
  function o(b) {
    if (r)
      try {
        return r.read(b);
      } catch {
        return null;
      }
    return n.has(b) ? n.get(b) ?? null : null;
  }
  function i(b, k) {
    const v = String(k);
    if (n.set(b, v), r)
      try {
        r.write(b, v);
      } catch {
      }
  }
  function f() {
    try {
      i(_e, JSON.stringify(Array.from(t.values()))), i(we, a ? "1" : "0");
    } catch {
    }
  }
  function c() {
    return a;
  }
  function l(b) {
    return a = !!b, f(), a;
  }
  function g(b, k) {
    for (const v of t.values())
      if (v.slot === b && v.hash === k) return v;
    return null;
  }
  function h(b) {
    const {
      id: k,
      slot: v,
      name: K,
      layer: A,
      palette: G,
      grid: N,
      originGroup: H,
      origWorldX: w,
      origWorldY: R,
      origStageW: O,
      origStageH: T,
      origZIndex: W,
      sockets: Y,
      pivotX: F,
      pivotY: X,
      attachOffsetX: L,
      attachOffsetY: P,
      hasIntegratedLegs: B,
      allowDuplicate: z = !1
    } = b, C = qe(v) ? v : "head", D = Array.isArray(N) ? De(N) : A ? et(A, G).grid : [];
    if (!D.length || Re(D) < 2) return null;
    const $ = ye(C, D);
    if (!z) {
      const Xe = g(C, $);
      if (Xe) return { duplicate: !0, existing: Xe };
    }
    const U = Oe(C, D), Q = String(
      k || `cpart_${C}_${Date.now().toString(36)}_${Math.floor(Math.random() * 999)}`
    ).replace(/^cpart:/, ""), ce = Number(w), re = Number(R), oe = Number(O), Me = Number(T), Te = Number(W), Ye = {
      schema: "MVU_RIG_PART_V2",
      id: Q,
      slot: C,
      name: String(K || (A == null ? void 0 : A.name) || `自定${be[C]}`).trim().slice(0, 14),
      hash: $,
      grid: D,
      originGroup: H ? String(H) : "",
      origWorldX: w != null && Number.isFinite(ce) ? ce : 0,
      origWorldY: R != null && Number.isFinite(re) ? re : 0,
      origStageW: O != null && Number.isFinite(oe) ? oe : 32,
      origStageH: T != null && Number.isFinite(Me) ? Me : 32,
      origZIndex: W != null && Number.isFinite(Te) ? Te : 0,
      sockets: Y || U.sockets,
      pivotX: typeof F == "number" && Number.isFinite(F) ? ne(F) : U.pivotX,
      pivotY: typeof X == "number" && Number.isFinite(X) ? ne(X) : U.pivotY,
      attachOffsetX: typeof L == "number" && Number.isFinite(L) ? L : U.attachOffsetX,
      attachOffsetY: typeof P == "number" && Number.isFinite(P) ? P : U.attachOffsetY,
      hasIntegratedLegs: typeof B == "boolean" ? B : U.hasIntegratedLegs,
      blendMode: A && Qe(A.blendMode) ? A.blendMode : "normal",
      skipOutline: !!(A != null && A.skipOutline),
      createdAt: Date.now()
    };
    return t.set(Q, Ye), f(), Ye;
  }
  function d(b, k = "") {
    return Yt(b, k, (v, K) => g(v, K) !== null);
  }
  function m(b, k = "") {
    const v = d(b, k);
    if (!v.splittable) return [];
    const K = [];
    for (const A of v.newLayers) {
      const G = h({
        slot: A.slot,
        name: A.label,
        layer: A.layer,
        grid: A.baked,
        originGroup: A.originGroup,
        origWorldX: A.origWorldX,
        origWorldY: A.origWorldY,
        origStageW: A.origStageW,
        origStageH: A.origStageH,
        origZIndex: A.origZIndex,
        sockets: A.sockets,
        pivotX: A.pivotX,
        pivotY: A.pivotY,
        attachOffsetX: A.attachOffsetX,
        attachOffsetY: A.attachOffsetY,
        hasIntegratedLegs: A.hasIntegratedLegs
      });
      G && !("duplicate" in G) && K.push(G);
    }
    return K;
  }
  function p(b) {
    const k = t.delete(String(b || "").replace(/^cpart:/, ""));
    return k && f(), k;
  }
  function y() {
    return t.clear(), a = !1, f(), !0;
  }
  function x(b) {
    return t.get(String(b || "").replace(/^cpart:/, "")) ?? null;
  }
  function _(b = null) {
    const k = Array.from(t.values());
    return b ? k.filter((v) => v.slot === b) : k;
  }
  function u() {
    try {
      a = o(we) === "1";
      const b = o(_e) || "[]", k = JSON.parse(b);
      if (t.clear(), Array.isArray(k))
        for (const v of k) {
          const K = Lt(v);
          K && t.set(K.id, K);
        }
    } catch {
    }
    return t.size;
  }
  function M() {
  }
  return u(), {
    LIB_VER: It,
    STORAGE_KEY: _e,
    DISABLE_BUILTIN_KEY: we,
    VALID_SLOTS: Nt,
    SLOT_LABELS: be,
    setStorage: s,
    isBuiltinDisabled: c,
    setBuiltinDisabled: l,
    countOpaquePixels: Re,
    computeGridHash: ye,
    inferSlotForLayer: Ze,
    encodeChildAnchor: se,
    buildDefaultPartAnchors: Oe,
    analyzeRigAnatomy: tt,
    trimPartGrid: De,
    inspectSplittableRig: d,
    addPart: h,
    importRigLayersAsParts: m,
    removePart: p,
    resetToDefault: y,
    getPart: x,
    listParts: _,
    hydrate: u,
    destroy: M
  };
}
const Ne = Object.freeze({
  hair: "#94a3b8",
  eye: "#5c7cfa",
  skin: "#f8d8ba",
  garb: "#6c757d",
  trim: "#cbd5e1",
  accent: "#4dabf7",
  metal: "#adb5bd"
}), ae = Object.freeze({
  NEUTRAL: Ne,
  GOLD: Object.freeze({
    hair: "#d8b46a",
    eye: "#4f7de8",
    skin: "#f7d8b8",
    garb: "#4b5568",
    trim: "#d9a441",
    accent: "#f3cf7a",
    metal: "#d2d8e0"
  }),
  RED: Object.freeze({
    hair: "#4a3a42",
    eye: "#d94854",
    skin: "#f4d3b8",
    garb: "#5b3038",
    trim: "#c94c54",
    accent: "#f28b82",
    metal: "#b8bec8"
  }),
  CYAN: Object.freeze({
    hair: "#8fb4c9",
    eye: "#3ab4d6",
    skin: "#f8dcc4",
    garb: "#394f63",
    trim: "#5ec3dc",
    accent: "#9ae6f5",
    metal: "#cbd5e1"
  }),
  GREEN: Object.freeze({
    hair: "#6b8568",
    eye: "#3fb378",
    skin: "#f5d6b6",
    garb: "#375447",
    trim: "#6bc48e",
    accent: "#b7f0c8",
    metal: "#c2cac4"
  }),
  VIOLET: Object.freeze({
    hair: "#7c6b9c",
    eye: "#a67ae8",
    skin: "#f2d5c4",
    garb: "#42365c",
    trim: "#9b74d6",
    accent: "#d8b8ff",
    metal: "#c4bed4"
  })
}), Be = Object.freeze([
  "#474252",
  "#7c624c",
  "#a89682",
  "#52627a",
  "#8c5652",
  "#647568",
  "#c8b68e",
  "#6f5c82"
]), $e = Object.freeze([
  "#f8d8ba",
  "#f3cfa8",
  "#fae0c8",
  "#e8be96"
]);
Object.freeze({
  NEUTRAL: Ne,
  GOLD: ae.GOLD,
  RED: ae.RED,
  CYAN: ae.CYAN,
  GREEN: ae.GREEN,
  VIOLET: ae.VIOLET
});
function Ge(e) {
  return e === "NEUTRAL" || e === "GOLD" || e === "RED" || e === "CYAN" || e === "GREEN" || e === "VIOLET";
}
function nt() {
  return le.octopath_hd2d;
}
function ue(e, t) {
  const n = Array.from({ length: t }, () => new Array(e).fill(".")), a = (o, i, f) => {
    const c = Math.round(o), l = Math.round(i);
    if (c >= 0 && c < e && l >= 0 && l < t) {
      const g = n[l];
      g && (g[c] = f);
    }
  };
  return { put: a, fill: (o, i, f, c, l) => {
    for (let g = 0; g < c; g++)
      for (let h = 0; h < f; h++) a(o + h, i + g, l);
  }, stamp: (o, i, f) => {
    for (let c = 0; c < f.length; c++) {
      const l = f[c];
      if (l)
        for (let g = 0; g < l.length; g++) {
          const h = l.charAt(g);
          h !== "." && h !== " " && a(o + g, i + c, h);
        }
    }
  }, toStrings: () => n.map((o) => o.join("")), rows: n };
}
function Ft(e, t, n, a = !1, r = null, s = 0) {
  const o = e || nt(), i = t || o.GOLD || { hi: "#fff3c4", mid: "#d9a441", dark: "#734c18" }, f = String(n || "NEUTRAL").toUpperCase(), c = Ge(f) ? ae[f] : Ne, l = r || {}, g = (Number(s) || 0) >>> 0, h = g > 0, d = (F) => a ? j(F, "#18141c", 0.45) : F, m = h ? Be[g % Be.length] ?? c.hair : c.hair, p = h ? $e[(g >>> 4) % $e.length] ?? c.skin : c.skin, y = f !== "NEUTRAL" && i.mid ? j(c.trim, i.mid, 0.45) : c.trim, x = f !== "NEUTRAL" && i.hi ? j(c.accent, i.hi, 0.35) : c.accent, _ = f !== "NEUTRAL" && i.dark ? j(c.garb, i.dark, 0.32) : c.garb, u = ie(
    l.hair || (f === "NEUTRAL" && !h ? c.hair : j(c.hair, m, h ? 0.55 : 0)),
    { hueShiftHi: 12, hueShiftLo: 16 }
  ), M = ie(l.garbMain || _, { hueShiftHi: 10, hueShiftLo: 14 }), b = ie(l.garbTrim || y, { hueShiftHi: 8, hueShiftLo: 14 }), k = ie(l.accent || x, { hueShiftHi: 10, hueShiftLo: 16 }), v = ie(l.metal || c.metal, { hueShiftHi: 6, hueShiftLo: 12 }), K = ie(l.eye || c.eye, { hueShiftHi: 8, hueShiftLo: 14 }), A = l.skin || p || c.skin || "#f8d8ba", G = j(A, "#ff9955", 0.4), N = j(A, "#cc5555", 0.48), H = j(A, "#4c3244", 0.7), w = l.blush === "none" || l.blush === "off", R = w ? A : l.blush && l.blush !== "auto" ? l.blush : "#ff8899", O = w ? "#c25c58" : "#ee4444", T = {
    K: { hex: "#332233", name: "暖深墨", group: "结构" },
    W: { hex: d("#f6fbf8"), name: "极亮高光", group: "高光" },
    Y: { hex: d("#ccccbb"), name: "上眼白柔灰", group: "面容" },
    I: { hex: d("#f8f6ee"), name: "象牙亮白", group: "服饰" },
    S: { hex: d(v.hi), name: "亮金属", group: "金属" },
    M: { hex: d(v.mid), name: "中调金属", group: "金属" },
    D: { hex: d(v.dark), name: "暗金属", group: "金属" },
    O: { hex: d(v.selout), name: "金属柔边", group: "金属" },
    F: { hex: d(A), name: "亮肤", group: "面容" },
    f: { hex: d(G), name: "暖肤影", group: "面容" },
    s: { hex: d(N), name: "柔颌影", group: "面容" },
    k: { hex: d(H), name: "深颌影", group: "面容" },
    P: { hex: d(R), name: "腮红", group: "面容" },
    L: { hex: d(O), name: "嘴唇主色", group: "面容" },
    l: { hex: d("#aa3355"), name: "口角", group: "面容" },
    E: { hex: "#554444", name: "暖棕眼线", group: "面容" },
    e: { hex: d(K.mid), name: "眼瞳亮色", group: "面容" },
    q: { hex: d(K.dark), name: "眼瞳深色", group: "面容" },
    H: { hex: d(u.hi), name: "发丝高光", group: "发饰" },
    h: { hex: d(u.mid), name: "发丝主色", group: "发饰" },
    d: { hex: d(u.dark), name: "发丝阴影", group: "发饰" },
    u: { hex: d(u.selout), name: "发丝柔边", group: "发饰" },
    G: { hex: d(M.hi), name: "主材质亮部", group: "服饰" },
    g: { hex: d(M.mid), name: "主材质主色", group: "服饰" },
    c: { hex: d(M.dark), name: "主材质暗面", group: "服饰" },
    b: { hex: d(M.selout), name: "主材质柔边", group: "服饰" },
    T: { hex: d(b.hi), name: "滚边亮部", group: "点缀" },
    t: { hex: d(b.mid), name: "滚边主色", group: "点缀" },
    r: { hex: d(b.dark), name: "滚边暗面", group: "点缀" },
    x: { hex: d(b.selout), name: "滚边柔边", group: "点缀" },
    A: { hex: d(k.hi), name: "点缀亮部", group: "特效" },
    a: { hex: d(k.mid), name: "点缀主色", group: "特效" },
    v: { hex: d(k.dark), name: "点缀暗部", group: "特效" },
    z: { hex: d(k.selout), name: "点缀柔边", group: "特效" }
  }, W = (F) => a ? j(F, o.K0, 0.45) : F, Y = {
    K: o.K0,
    W: W(o.K3),
    Y: W(j(o.K2, o.K3, 0.65)),
    I: W(o.K3),
    S: W(j(o.K2, o.K3, 0.72)),
    M: W(o.K2),
    D: W(o.K1),
    O: o.K0,
    F: W(o.K3),
    f: W(j(o.K2, o.K3, 0.52)),
    s: W(o.K2),
    k: W(o.K1),
    P: W(w ? o.K3 : i.mid),
    L: W(i.mid),
    l: W(i.dark),
    E: o.K0,
    e: W(i.mid),
    q: W(i.dark),
    H: W(j(o.K2, o.K3, 0.68)),
    h: W(o.K2),
    d: W(j(o.K1, o.K2, 0.45)),
    u: o.K0,
    G: W(j(o.K2, o.K3, 0.52)),
    g: W(o.K2),
    c: W(o.K1),
    b: o.K0,
    T: W(i.hi),
    t: W(i.mid),
    r: W(i.dark),
    x: o.K0,
    A: W(i.hi),
    a: W(i.mid),
    v: W(i.dark),
    z: o.K0
  };
  return { cqPalette: T, mvuPalette: Y };
}
function Et(e = "female", t = "smile", n = !1, a = 0) {
  const r = ue(12, 8);
  return r.stamp(0, 0, [
    ".fFFFFFFFFf.",
    ".fFFFFFFFFf.",
    ".fFFFFFFFFf.",
    ".fFFFFFFFFf.",
    ".fFFFFFFFFf.",
    ".fFFFFFFFFf.",
    "..fFFFFFFs..",
    "..ssffffsk.."
  ]), e === "female" ? (r.put(1, 5, "P"), r.put(2, 5, "P"), r.put(9, 5, "P"), r.put(10, 5, "P")) : e === "universal" && (r.put(2, 5, "P"), r.put(9, 5, "P")), t === "cold" || t === "scarred" ? (r.put(5, 6, "s"), r.put(6, 6, "l"), r.put(7, 6, "s")) : e === "male" && t !== "smile" ? (r.put(5, 6, "l"), r.put(6, 6, "l"), r.put(7, 6, "F")) : (r.put(5, 6, "l"), r.put(6, 6, "L"), r.put(7, 6, "L")), n ? (r.put(1, 3, "E"), r.put(2, 3, "E"), r.put(3, 3, "E"), r.put(9, 3, "E"), r.put(10, 3, "E")) : t === "visor_scan" ? (r.fill(1, 2, 10, 3, "K"), r.fill(2, 3, 8, 1, "a"), r.put(2 + Math.abs(a | 0) % 7, 3, "W")) : t === "glow" ? (r.put(1, 2, "E"), r.put(2, 2, "E"), r.put(3, 2, "E"), r.put(1, 3, "E"), r.put(2, 3, "a"), r.put(3, 3, "W"), r.put(1, 4, "f"), r.put(2, 4, "W"), r.put(3, 4, "A"), r.put(9, 2, "E"), r.put(10, 2, "E"), r.put(9, 3, "W"), r.put(10, 3, "f"), r.put(9, 4, "A"), r.put(10, 4, "f")) : t === "cold" ? (r.put(1, 2, "E"), r.put(2, 2, "E"), r.put(3, 2, "E"), r.put(1, 3, "E"), r.put(2, 3, "E"), r.put(3, 3, "q"), r.put(1, 4, "f"), r.put(2, 4, "Y"), r.put(3, 4, "e"), r.put(9, 2, "E"), r.put(10, 2, "E"), r.put(9, 3, "E"), r.put(10, 3, "f"), r.put(9, 4, "e"), r.put(10, 4, "f")) : t === "scarred" ? (r.fill(1, 2, 3, 3, "K"), r.put(2, 3, "D"), r.put(9, 2, "E"), r.put(10, 2, "E"), r.put(9, 3, "q"), r.put(10, 3, "f"), r.put(9, 4, "e"), r.put(10, 4, "f")) : (r.put(1, 2, "E"), r.put(2, 2, "E"), r.put(3, 2, "E"), r.put(1, 3, "E"), r.put(2, 3, "Y"), r.put(3, 3, "q"), r.put(1, 4, "f"), r.put(2, 4, "W"), r.put(3, 4, "e"), r.put(9, 2, "E"), r.put(10, 2, "E"), r.put(9, 3, "q"), r.put(10, 3, "f"), r.put(9, 4, "e"), r.put(10, 4, "f")), r.toStrings();
}
function Ct(e = !1, t = -1) {
  const n = ue(14, 11), a = Number(t);
  return a === 0 ? n.stamp(1, 0, [
    "..bGIWWIGb..",
    ".bGGgIIgGGb.",
    ".bGggTTggGb.",
    ".bggcAAcggb.",
    ".bgccSSccgb.",
    ".bGgccccgGb.",
    "..bGcTTcGb..",
    "..bccccccb..",
    "...fF..fF...",
    "...KK..KK...",
    "...KK..KK..."
  ]) : a === 1 ? n.stamp(1, 0, [
    ".xtTIWWITtx.",
    "xtTTtAAtTTtx",
    "xrttGGGGttrx",
    ".xbGggggGbx.",
    ".bGggccggGb.",
    ".bggccccggb.",
    "..bGcTTcGb..",
    "..bccccccb..",
    "...fF..fF...",
    "...KK..KK...",
    "...KK..KK..."
  ]) : a === 2 ? n.stamp(1, 0, [
    "bSSGIWWIGSSb",
    "bMMggTTggMMb",
    ".bGGgTTgGGb.",
    ".bggcAAcggb.",
    ".bgccTTccgb.",
    ".bGgcMMcgGb.",
    "..bccccccb..",
    "..bGc..cGb..",
    "...fF..fF...",
    "...KK..KK...",
    "...KK..KK..."
  ]) : a === 3 ? n.stamp(1, 0, [
    "..bTIWWITb..",
    ".bTGgAAgGTb.",
    ".bGggTTggGb.",
    ".bggcTTcggb.",
    ".bgccTTccgb.",
    ".bGgcTTcgGb.",
    "bGGccTTccGGb",
    "bGcccTTcccGb",
    "..bfF..fFb..",
    "...KK..KK...",
    "...KK..KK..."
  ]) : n.stamp(2, 0, [
    ".bGIIWIGb.",
    "bGGgIIgGGb",
    "bGggTTggGb",
    "bggcTTcggb",
    "bgccTTccgb",
    "bGgccccgGb",
    "bGccccccGb",
    ".bccccccb.",
    "..fF..fF..",
    "..KK..KK..",
    "..KK..KK.."
  ]), e && (n.fill(0, 9, 14, 2, "."), n.stamp(3, 8, ["KKK..KKK", "KKK..KKK"])), { ox: 31, oy: 42, grid: n.toStrings() };
}
function Pt(e = "female", t = 0, n = "human") {
  const a = (Number(t) || 1) >>> 0, r = e === "male" ? [0, 3, 0, 1] : e === "universal" ? [0, 1, 2, 3] : [1, 2, 3, 1], s = r[a % r.length] ?? 0, o = n === "armored" || n === "boss" ? 2 : n === "agile" ? 1 : (a >>> 3) % 4, i = n === "boss" || n === "armored" || n === "agile" || (a >>> 6) % 3 === 0, f = ue(15, 11);
  s === 0 ? f.stamp(0, 0, [
    "....uHHHHHu....",
    "..uHHhhhhhHHu..",
    ".uhhHhhhhhhHhu.",
    ".uhhhdhhhhdhhu.",
    ".uhh..hhhh..du.",
    ".uhd........du.",
    ".udd.........u.",
    "..u............",
    "...............",
    "...............",
    "..............."
  ]) : s === 1 ? f.stamp(0, 0, [
    "...uHHHHHHu....",
    ".uHHhhhhhhHHu..",
    "uhhHhhhhhhhHhu.",
    "uhhhdhhhhhdhhu.",
    "uhh...hhhh..hu.",
    "uhh.........du.",
    "uhd..........u.",
    "uhd............",
    ".ud............",
    "...............",
    "..............."
  ]) : s === 2 ? f.stamp(0, 0, [
    "...uHHHHHHu....",
    ".uHHhhhhhhHHu..",
    "uhhHhhhhhhhHhu.",
    "uhhdhhhhhhdhhu.",
    "uhh..hhhhh..hu.",
    "uhh.........du.",
    "uhd..........u.",
    "uhd............",
    "udd............",
    ".ud............",
    "..............."
  ]) : f.stamp(0, 0, [
    ".....uHHHu.....",
    "...uHHhhhHHu...",
    ".uHHhhhhhhhHHu.",
    ".uhhHhhhhhhHhu.",
    ".uhhd..hhhh.du.",
    ".uhd........du.",
    ".udd.........u.",
    "..ud...........",
    "...............",
    "...............",
    "..............."
  ]);
  const c = ue(16, 15);
  s === 0 ? c.stamp(0, 0, [
    "....uddddddu....",
    "..udhhhhhhhhdu..",
    ".udhhhhhhhhhhdu.",
    ".udhhhhhhhhhhdu.",
    ".uddhhhhhhhhddu.",
    ".udddhhhhhhdddu.",
    "..uddddddddddu..",
    "...uudddddduu...",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................"
  ]) : s === 1 ? c.stamp(0, 0, [
    "...uddddddddu...",
    ".udhhhhhhhhhhdu.",
    "udhhhhhhhhhhhhdu",
    "udhhhhhhhhhhhhdu",
    "uddhhhhhhhhhhddu",
    "udddhhhhhhhhdddu",
    "uddddhhhhhhddddu",
    ".udddhhhhhhdddu.",
    "..udddhhhhdddu..",
    "...uudddddduu...",
    "................",
    "................",
    "................",
    "................",
    "................"
  ]) : s === 2 ? c.stamp(0, 0, [
    "...uddddddddu...",
    ".udhhhhhhhhhhdu.",
    "udhhhhhhhhhhhhdu",
    "udhhhhhhhhhhhhdu",
    "uddhhhhhhhhhhddu",
    "udddhhhhhhhhdddu",
    "udddhhhhhhhhdddu",
    "udddhhhhhhhddddu",
    "udddhhhhhhdddddu",
    "uddddhhhhddddddu",
    ".udddhhhhdddddu.",
    "..uddddddddddu..",
    "...uudddddduu...",
    "................",
    "................"
  ]) : c.stamp(0, 0, [
    "....uddddddu....",
    "..udhhhhhhhhdu..",
    ".udhhhhhhhhhhdu.",
    "uudhhhhhhhhhhdu.",
    "udddhhhhhhhhddu.",
    "udddhhhhhhhdddu.",
    "uddd.uddddddu...",
    "udd.............",
    ".ud.............",
    "................",
    "................",
    "................",
    "................",
    "................",
    "................"
  ]);
  let l = null;
  if (i) {
    const g = ue(10, 9);
    g.stamp(0, 0, [
      "....xTTtx.",
      "...xtTTtrx",
      "..xttTtrrx",
      ".xtttrrrrx",
      "xtttrrrrx.",
      "xtrrrrrx..",
      ".xrrrrx...",
      "..xxxx....",
      ".........."
    ]), l = g.toStrings();
  }
  return {
    variantTag: `sil_h${s}_b${o}${i ? "_m" : ""}`,
    bodyVariant: o,
    hairFront: { ox: 30, oy: 30, grid: f.toStrings() },
    hairBack: { ox: 28, oy: 31, grid: c.toStrings() },
    mantleBack: l ? { ox: 26, oy: 42, grid: l } : null
  };
}
function Dt(e, t, n, a, r = {}) {
  var z;
  const s = e || {}, o = s.headBase || (s.blushMode === "none" ? "male" : "female"), i = s.faceSlot || "smile", f = s.garbSlot || "neutral", c = s.headSlot || "none", l = s.backSlot || "none", h = (s.poseState || "stand") === "downed", d = Number(s.seed || r.seed || 0) >>> 0, m = String(s.arch || s.archetype || "human"), p = a ? String(a).toUpperCase() : "", y = s.colorTheme ? String(s.colorTheme).toUpperCase() : "", x = Ge(p) ? p : Ge(y) ? y : "NEUTRAL", _ = Object.assign({}, r.customColors || {});
  (o === "male" || s.blushMode === "none") && (_.blush = "none");
  const { cqPalette: u, mvuPalette: M } = Ft(
    t,
    n,
    x,
    h,
    _,
    d
  ), b = r.partLib ?? null, k = b == null ? void 0 : b.isBuiltinDisabled(), v = (C, D) => {
    if (!b) return null;
    if (D && String(D).startsWith("cpart:")) return b.getPart(D);
    if (k && D !== "none") {
      const $ = b.listParts(C);
      if ($.length > 0) return $[0] ?? null;
    }
    return null;
  }, K = v("torso", f), A = v("head", c), G = v("back", l), H = r.fallbackSilhouette !== !1 && !k ? Pt(
    o,
    d || rt(`${o}|${i}|${x}|${m}`),
    m
  ) : null, w = !k && !K ? Ct(h, H ? H.bodyVariant : -1) : null, R = w ? w.ox : 31, O = w ? w.oy : 42, T = K ? K.grid : w ? w.grid : [["."]], W = [], Y = ((z = T[0]) == null ? void 0 : z.length) || 12, F = T.length || 10, X = K != null && K.sockets ? {
    origin70: {
      x: (K.sockets.neck ? K.sockets.neck.x : Y * 0.5) - 38,
      y: (K.sockets.neck ? K.sockets.neck.y : 0) - 42
    },
    neck: K.sockets.neck || { x: Y * 0.5, y: 0 },
    back: K.sockets.back || { x: Y * 0.5, y: F * 0.42 }
  } : {
    origin70: { x: -R, y: -O },
    neck: { x: 38 - R, y: 42 - O },
    back: { x: 38 - R, y: 46 - O }
  };
  if (W.push({
    id: "torso",
    name: K ? K.name || "躯干·自定" : H ? "中性程序剪影躯干" : "中性素体躯干",
    boneRole: "body",
    parentId: null,
    zIndex: 20,
    x: 0,
    y: 0,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: K ? K.pivotX ?? 0.5 : 0,
    pivotY: K ? K.pivotY ?? 0.9 : 0,
    sockets: X,
    blendMode: (K == null ? void 0 : K.blendMode) || "normal",
    skipOutline: !!(K != null && K.skipOutline),
    flipX: !1,
    flipY: !1,
    opacity: 1,
    visible: !0,
    locked: !1,
    grid: T
  }), G ? W.push({
    id: "acc_back",
    name: G.name || "背饰·自定",
    boneRole: "cape",
    parentId: "torso",
    attachSocket: "back",
    zIndex: 10,
    x: Number(G.attachOffsetX) || 0,
    y: Number(G.attachOffsetY) || 0,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: G.pivotX ?? 0.72,
    pivotY: G.pivotY ?? 0.4,
    blendMode: G.blendMode || "normal",
    skipOutline: !!G.skipOutline,
    flipX: !1,
    flipY: !1,
    opacity: 1,
    visible: !0,
    locked: !1,
    grid: G.grid
  }) : H != null && H.mantleBack && W.push({
    id: "acc_back",
    name: "程序剪影·披肩",
    boneRole: "cape",
    parentId: "torso",
    attachSocket: "origin70",
    zIndex: 12,
    x: H.mantleBack.ox,
    y: H.mantleBack.oy,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: 0,
    pivotY: 0,
    blendMode: "normal",
    skipOutline: !1,
    flipX: !1,
    flipY: !1,
    opacity: 1,
    visible: !0,
    locked: !1,
    grid: H.mantleBack.grid
  }), A)
    W.push({
      id: "head",
      name: A.name || "头部·自定",
      boneRole: "head",
      parentId: "torso",
      attachSocket: "neck",
      zIndex: 30,
      x: Number(A.attachOffsetX) || 0,
      y: Number(A.attachOffsetY) || 0,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: A.pivotX ?? 0.5,
      pivotY: A.pivotY ?? 1,
      blendMode: A.blendMode || "normal",
      skipOutline: !!A.skipOutline,
      flipX: !1,
      flipY: !1,
      opacity: 1,
      visible: !0,
      locked: !1,
      grid: A.grid
    });
  else if (!k) {
    const C = Et(
      o,
      i,
      !!r.blinking,
      r.scanStep || 0
    );
    W.push({
      id: "head_base",
      name: `中性裸脸底模·${o}`,
      boneRole: "head",
      parentId: "torso",
      attachSocket: "origin70",
      zIndex: 30,
      x: 32,
      y: 34,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0,
      pivotY: 0,
      sockets: { origin70: { x: -32, y: -34 } },
      blendMode: "normal",
      skipOutline: !1,
      flipX: !1,
      flipY: !1,
      opacity: 1,
      visible: !0,
      locked: !1,
      grid: C
    }), H && (W.push({
      id: "hair_back",
      name: "程序剪影·后发",
      boneRole: "hair",
      parentId: "head_base",
      attachSocket: "origin70",
      zIndex: 15,
      x: H.hairBack.ox,
      y: H.hairBack.oy,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0,
      pivotY: 0,
      blendMode: "normal",
      skipOutline: !1,
      flipX: !1,
      flipY: !1,
      opacity: 1,
      visible: !0,
      locked: !1,
      grid: H.hairBack.grid
    }), W.push({
      id: "hair_front",
      name: "程序剪影·前发",
      boneRole: "hair",
      parentId: "head_base",
      attachSocket: "origin70",
      zIndex: 35,
      x: H.hairFront.ox,
      y: H.hairFront.oy,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0,
      pivotY: 0,
      blendMode: "normal",
      skipOutline: !1,
      flipX: !1,
      flipY: !1,
      opacity: 1,
      visible: !0,
      locked: !1,
      grid: H.hairFront.grid
    }));
  }
  W.sort((C, D) => (C.zIndex || 0) - (D.zIndex || 0));
  const L = {
    id: `${H ? `sil_chassis_${H.variantTag}_` : "neutral_chassis_"}${o}_${i}`,
    name: H ? "程序化中性剪影" : "中性通用素体",
    stageW: 32,
    stageH: 32,
    outlineMode: H ? "cq02" : "none",
    outlineRatio: 0.2,
    palette: u,
    mvuPalette: M,
    layers: W
  }, P = Ot(L, { minW: 32, minH: 32, padX: 2, padTop: 2, padBottom: 2 });
  for (const C of P.layers)
    C.x = Math.round(Number(C.x) || 0), C.y = Math.round(Number(C.y) || 0);
  const B = de(P);
  return H && (B.meta = Object.assign({}, B.meta || {}, {
    isProceduralFallback: !0,
    silhouetteVariant: H.variantTag,
    toneKey: x
  })), B;
}
function Bt(e, t, n, a = !1) {
  if (!e || typeof e != "object") return null;
  const r = n || t.GOLD, s = {};
  for (const [o, i] of Object.entries(e)) {
    const f = typeof i == "string" ? i : i != null && i.hex ? i.hex : "#888888", [c, l, g] = te(f), h = Math.max(c, l, g), d = Math.min(c, l, g), m = h > 0 ? (h - d) / h : 0, p = (0.299 * c + 0.587 * l + 0.114 * g) / 255;
    let y;
    m > 0.28 ? c > l + 45 && c > g + 45 ? y = p > 0.42 ? t.RED.mid : t.RED.dark : g > c + 35 && l > c + 25 ? y = p > 0.55 ? t.CYAN.hi : t.CYAN.mid : y = p > 0.62 ? r.hi : p > 0.34 ? r.mid : r.dark : p > 0.82 ? y = t.K3 : p > 0.55 ? y = j(t.K2, t.K3, (p - 0.55) / 0.27) : p > 0.25 ? y = j(t.K1, t.K2, (p - 0.25) / 0.3) : y = j(t.K0, t.K1, p / 0.25), s[o] = a ? j(y, t.K0, 0.45) : y;
  }
  return s;
}
function Pn(e, t, n, a, r = {}) {
  var c;
  const s = t || nt(), o = (e == null ? void 0 : e.poseState) === "downed", i = r.cqColorMode || "cq_orig";
  if (r.customRig && Array.isArray(r.customRig.layers) && r.customRig.layers.length > 0) {
    const l = r.customRig;
    let g = null;
    return i === "mvu" ? g = Bt(l.mvuPalette || l.palette, s, n, o) : o && (g = Object.fromEntries(
      Object.entries(l.palette || {}).map(([h, d]) => [
        h,
        j(typeof d == "string" ? d : d.hex, "#14161c", 0.45)
      ])
    )), { rig: l, paletteOverride: g, source: "custom", isProceduralFallback: !1 };
  }
  const f = Dt(e || {}, s, n, a || "NEUTRAL", r);
  return {
    rig: f,
    paletteOverride: i === "mvu" ? f.mvuPalette ?? null : null,
    source: "procedural",
    isProceduralFallback: !!((c = f == null ? void 0 : f.meta) != null && c.isProceduralFallback)
  };
}
function Dn(e, t = {}, n = {}) {
  if (!e || !Array.isArray(e.layers)) return e;
  const a = t || {}, r = a.tSec || 0, s = (n == null ? void 0 : n.poseState) || "stand", o = a.animPreset || "theater";
  if (o === "none") return e;
  const i = Math.sin(r * 3.8) > 0.55 ? 1 : 0, c = s === "float" || o === "float" ? Math.round(Math.sin(r * 3.2) * 1.2) - 1 : 0, l = (a.landSquash || 0) > 0.35 ? 1 : 0, g = (a.strikeKick || 0) > 0.45 ? -1 : 0, h = (a.strikeKick || 0) > 0.55 ? 1 : 0, d = e.layers.map((m) => {
    const p = Object.assign({}, m), y = String(m.id || "").toLowerCase(), x = Number(m.x) || 0, _ = Number(m.y) || 0;
    return p.angle = 0, m.parentId ? y === "head_base" || y === "head" ? p.y = _ + i + g : y === "hair_back" || y === "hair_front" || y === "headwear" ? p.y = _ : (y === "acc_back" || y === "prop_front" || y === "companion") && (p.y = _ + i + g) : (p.x = x + h, p.y = _ + c + l), p;
  });
  return Object.assign({}, e, { layers: d });
}
const ge = (() => {
  const e = new Int16Array(128).fill(-1), t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  for (let n = 0; n < t.length; n++)
    e[t.charCodeAt(n)] = n;
  return e[45] = 62, e[95] = 63, e;
})();
function $t(e) {
  const t = e.replace(/[\s=]+/g, ""), n = t.length;
  if (n === 0) return new Uint8Array(0);
  const a = Math.floor(n * 3 / 4), r = new Uint8Array(a);
  let s = 0, o = 0;
  for (; o < n; ) {
    const i = t.charCodeAt(o++), f = o < n ? t.charCodeAt(o++) : -1, c = o < n ? t.charCodeAt(o++) : -1, l = o < n ? t.charCodeAt(o++) : -1, g = i >= 0 && i < 128 ? ge[i] ?? -1 : -1, h = f >= 0 && f < 128 ? ge[f] ?? -1 : -1, d = c >= 0 && c < 128 ? ge[c] ?? -1 : -1, m = l >= 0 && l < 128 ? ge[l] ?? -1 : -1;
    if (g < 0 || h < 0) break;
    r[s++] = (g << 2 | h >> 4) & 255, d >= 0 && s < a && (r[s++] = ((h & 15) << 4 | d >> 2) & 255), m >= 0 && s < a && (r[s++] = ((d & 3) << 6 | m) & 255);
  }
  return s === a ? r : r.subarray(0, s);
}
function jt(e) {
  const t = e.length;
  if (t === 0) return "";
  let n = 0;
  t >= 3 && e[0] === 239 && e[1] === 187 && e[2] === 191 && (n = 3);
  const a = [];
  let r = "";
  const s = (o) => {
    r += o, r.length >= 4096 && (a.push(r), r = "");
  };
  for (; n < t; ) {
    const o = e[n++] ?? 0;
    if (o < 128)
      s(String.fromCharCode(o));
    else if (o >= 194 && o <= 223) {
      if (n >= t) {
        s("�");
        break;
      }
      const i = e[n] ?? 0;
      if ((i & 192) !== 128) {
        s("�");
        continue;
      }
      n++;
      const f = (o & 31) << 6 | i & 63;
      s(String.fromCharCode(f));
    } else if (o >= 224 && o <= 239) {
      if (n + 1 >= t) {
        s("�");
        break;
      }
      const i = e[n] ?? 0, f = e[n + 1] ?? 0;
      if ((i & 192) !== 128 || (f & 192) !== 128 || o === 224 && i < 160 || o === 237 && i >= 160) {
        s("�");
        continue;
      }
      n += 2;
      const c = (o & 15) << 12 | (i & 63) << 6 | f & 63;
      s(String.fromCharCode(c));
    } else if (o >= 240 && o <= 244) {
      if (n + 2 >= t) {
        s("�");
        break;
      }
      const i = e[n] ?? 0, f = e[n + 1] ?? 0, c = e[n + 2] ?? 0;
      if ((i & 192) !== 128 || (f & 192) !== 128 || (c & 192) !== 128 || o === 240 && i < 144 || o === 244 && i >= 144) {
        s("�");
        continue;
      }
      n += 3;
      const l = (o & 7) << 18 | (i & 63) << 12 | (f & 63) << 6 | c & 63;
      s(String.fromCodePoint(l));
    } else
      s("�");
  }
  return r.length > 0 && a.push(r), a.join("");
}
function zt(e) {
  const t = $t(e);
  return jt(t);
}
function We(e, t, n) {
  let a = "";
  for (let r = t; r < n; r++)
    a += String.fromCharCode(e[r] ?? 0);
  return a;
}
function Ut(e) {
  if (!(e instanceof Uint8Array) || e.length < 33 || e[0] !== 137 || e[1] !== 80 || e[2] !== 78 || e[3] !== 71) return null;
  let t = 8;
  for (; t + 12 <= e.length; ) {
    const n = e[t] ?? 0, a = e[t + 1] ?? 0, r = e[t + 2] ?? 0, s = e[t + 3] ?? 0, o = (n << 24 | a << 16 | r << 8 | s) >>> 0, i = We(e, t + 4, t + 8), f = t + 8, c = f + o;
    if (c > e.length) break;
    if (i === "tEXt" || i === "iTXt") {
      let l = f;
      for (; l < c && e[l] !== 0; ) l++;
      const g = We(e, f, l).toLowerCase();
      if (g === "chara" || g === "ccv3") {
        let h = l + 1;
        if (i === "iTXt") {
          for (h += 2; h < c && e[h] !== 0; ) h++;
          for (h++; h < c && e[h] !== 0; ) h++;
          h++;
        }
        if (h <= c) {
          const d = We(e, h, c), m = zt(d);
          if (m)
            try {
              const p = JSON.parse(m);
              if (E(p)) return p;
            } catch {
            }
        }
      }
    }
    if (t = c + 4, i === "IEND") break;
  }
  return null;
}
function Vt(e) {
  const t = String(e || "").replace(/<\/?character>/gi, "").trim();
  if (!t) return null;
  const n = t.split(/\r?\n/).map((l) => l.trim()).filter(Boolean), a = {}, r = [];
  for (const l of n)
    for (const g of l.split(/[|｜]/).map((h) => h.trim()).filter(Boolean)) {
      const h = g.search(/[:：]/);
      if (h <= 0) continue;
      const d = g.slice(0, h).trim(), m = g.slice(h + 1).trim();
      !d || !m || (a[d] = m, /^(?:名称|角色|名字|目标|阵营|职阶|职业|身份|面板|关键词|标签|地点|场景)$/.test(d) || r.push({ k: d, v: m }));
    }
  const s = a.名称 || a.角色 || a.名字 || a.目标 || "";
  if (!s && !r.length) return null;
  const o = a.关键词 || a.标签 || "", i = o ? o.split(/[,，、/\s]+/).filter(Boolean).slice(0, 6) : [], f = s || "导入角色", c = (f.split(/[·•(（]/)[0] ?? f).trim();
  return {
    importKind: "character_card",
    sourceFormat: "mvu_character_text",
    loc: a.地点 || a.场景 || "旧城区石街",
    parsed: {
      target: f,
      coreName: c,
      camp: a.阵营 || (/敌|反派|魔王|首领/.test(t) ? "敌方" : /友|同伴|骑士|盟友/.test(t) ? "友方" : "中立"),
      role: a.职阶 || a.职业 || a.身份 || "冒险者",
      panel: a.面板 || "HP:48 | AC:15 | DC:13",
      keywords: i,
      details: r.length ? r : [{ k: "外观武装", v: t.slice(0, 140) }]
    },
    customRig: null
  };
}
function je(e) {
  if (!E(e)) return null;
  const t = E(e.data), n = t && E(e.data) ? e.data : e;
  if (!n.name && !n.description && !n.personality) return null;
  const a = String(n.name || "未命名角色").trim(), r = (a.split(/[·•(（\s]/)[0] ?? "").trim() || a, s = String(n.description || "").trim(), o = String(n.personality || "").trim(), i = String(n.scenario || "").trim(), f = String(n.first_mes || "").trim(), c = Array.isArray(n.tags) ? n.tags.map((v) => String(v).trim()).filter(Boolean) : [], l = `${a} ${s} ${o} ${c.join(" ")}`;
  let g = "中立";
  /enemy|villain|boss|demon|敌方|反派|魔王|邪恶|首领|敌人/i.test(l) ? g = "敌方" : /ally|companion|hero|knight|paladin|friend|友方|同伴|盟友|骑士|勇者|伙伴|守护/i.test(l) && (g = "友方");
  let h = c[0] || "";
  h || (/knight|paladin|骑士|圣骑/i.test(l) ? h = "圣殿骑士" : /mage|witch|wizard|sorcerer|法师|魔女|术士/i.test(l) ? h = "秘法术士" : /assassin|rogue|thief|刺客|盗贼|影/i.test(l) ? h = "暗影行者" : /detective|investigator|侦探|调查员/i.test(l) ? h = "调查员" : /mech|cyborg|android|机甲|义体|构造/i.test(l) ? h = "机甲构装" : /demon|lord|boss|魔王|领主/i.test(l) ? h = "深渊领主" : /archer|ranger|hunter|弓|游侠|猎手/i.test(l) ? h = "荒野游侠" : h = "导入角色");
  const d = l.match(/(?:HP|生命)\s*[:：=]?\s*(\d+)/i), m = l.match(/(?:AC|护甲)\s*[:：=]?\s*(\d+)/i), p = l.match(/(?:DC|难度)\s*[:：=]?\s*(\d+)/i);
  let y = "";
  if (d || m || p) {
    const v = [];
    d != null && d[1] && v.push(`HP:${d[1]}`), m != null && m[1] && v.push(`AC:${m[1]}`), p != null && p[1] && v.push(`DC:${p[1]}`), y = v.join(" | ");
  } else /civilian|student|merchant|平民|学者|店主|日常/i.test(l) && !/sword|gun|magic|剑|枪|魔|战/i.test(l) ? y = "平民" : y = g === "敌方" ? "HP:88 | AC:17 | DC:15" : "HP:56 | AC:16 | DC:14";
  let x = "";
  const _ = f.match(/[“"「『]([^”"」』]{4,40})[”"」』]/);
  _ != null && _[1] ? x = _[1].trim() : f && (x = f.replace(/\*[^*]*\*/g, "").trim().slice(0, 34));
  const u = [];
  /wing|angel|羽翼|翅膀/i.test(l) && u.push("羽翼"), /horn|demon|角/i.test(l) && u.push("双角"), /crown|princess|queen|king|皇冠|王冠/i.test(l) && u.push("皇冠"), /hood|cloak|兜帽|斗篷/i.test(l) && u.push("兜帽 披风"), /hat|fedora|帽/i.test(l) && u.push("宽檐帽"), /helmet|armor|plate|重盔|板甲/i.test(l) && u.push("重盔 重装板甲"), /visor|goggle|cyber|目镜|赛博/i.test(l) && u.push("战术目镜"), /long hair|silver hair|white hair|长发|白发/i.test(l) && u.push("长发"), /ponytail|马尾/i.test(l) && u.push("高马尾"), /sword|blade|katana|剑|刀/i.test(l) && u.push("长剑"), /staff|wand|法杖|魔杖/i.test(l) && u.push("法杖"), /gun|rifle|pistol|枪/i.test(l) && u.push("步枪"), /bow|arrow|弓|箭/i.test(l) && u.push("长弓"), /dagger|knife|匕首/i.test(l) && u.push("双匕首"), /shield|盾/i.test(l) && u.push("大盾"), /robe|法袍|长袍/i.test(l) && u.push("法袍"), /coat|suit|风衣|大衣/i.test(l) && u.push("风衣");
  const M = [
    { k: "外观武装", v: `${s.slice(0, 160)} ${u.join(" ")}`.trim() }
  ];
  return o && M.push({ k: "性格底色", v: o.slice(0, 60) }), x && M.push({ k: "典型台词", v: x }), {
    importKind: "character_card",
    sourceFormat: (typeof e.spec == "string" ? e.spec : "") === "chara_card_v3" ? "sillytavern_v3_json" : t ? "sillytavern_v2_json" : "sillytavern_v1_json",
    loc: i ? i.slice(0, 16) : "异界回廊",
    parsed: {
      target: a,
      coreName: r,
      camp: g,
      role: h,
      panel: y,
      keywords: (c.length ? c : u).slice(0, 5),
      details: M
    },
    customRig: null
  };
}
function Jt(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e)
    E(n) && typeof n.k == "string" && typeof n.v == "string" && t.push({ k: n.k, v: n.v });
  return t;
}
function Bn(e) {
  if (e instanceof Uint8Array) {
    const a = Ut(e);
    if (!a) throw new Error("PNG 文件中未检测到 SillyTavern 角色卡 (chara) 元数据");
    const r = je(a);
    if (!r) throw new Error("PNG 角色卡元数据格式不完整");
    return r.sourceFormat = "sillytavern_png_card", r;
  }
  let t = null;
  if (typeof e == "string") {
    const a = e.trim();
    if (!a) throw new Error("导入内容为空");
    if (a.startsWith("{"))
      try {
        const r = JSON.parse(a);
        if (!E(r)) throw new Error("JSON 根节点不是对象");
        t = r;
      } catch (r) {
        const s = r instanceof Error ? r.message : String(r);
        throw new Error("JSON 语法错误: " + s);
      }
    else {
      const r = Vt(a);
      if (r) return r;
      throw new Error("未能识别的文本格式，请粘贴角色卡 JSON、2.1 绘图 Rig JSON 或键值对角色描述");
    }
  } else if (E(e))
    t = e;
  else
    throw new Error("不支持的导入类型");
  if (Array.isArray(t.layers) && t.stageW && t.stageH) {
    const a = Ve(t);
    if (!a.ok) throw new Error("2.1 Rig 校验失败: " + a.errors.join("; "));
    const r = de(t), s = String(r.name || r.id || "导入像素绘图").trim(), o = (s.split(/[·•(（\s]/)[0] ?? "").trim() || s;
    return {
      importKind: "pixel_rig",
      sourceFormat: "cq21_rig_json",
      loc: "版画工坊舞台",
      parsed: {
        target: s,
        coreName: o,
        camp: "友方",
        role: `2.1自定义绘图 (${r.layers.length}层)`,
        panel: "HP:64 | AC:16 | DC:14",
        keywords: ["自定义Rig", `${r.stageW}x${r.stageH}`],
        details: [
          {
            k: "外观武装",
            v: `来自 CQPixelEngine v2.1 工坊导入，共 ${r.layers.length} 个骨骼部件层`
          },
          { k: "典型台词", v: "已自动适配 02_character 剧场骨骼管线。" }
        ]
      },
      customRig: r
    };
  }
  const n = je(t);
  if (n) return n;
  if (t.target || t.coreName) {
    const a = String(t.target || t.coreName), r = String(t.coreName || t.target);
    return {
      importKind: "character_card",
      sourceFormat: "mvu_parsed_json",
      loc: typeof t.loc == "string" && t.loc ? t.loc : "旧城区石街",
      parsed: {
        target: a,
        coreName: r,
        camp: String(t.camp || "中立"),
        role: String(t.role || "冒险者"),
        panel: String(t.panel || "HP:50 | AC:15"),
        keywords: Array.isArray(t.keywords) ? t.keywords.map((s) => String(s)) : [],
        details: Jt(t.details)
      },
      customRig: null
    };
  }
  throw new Error("JSON 既不是 CQPixelEngine 2.1 绘图 Rig，也不是 SillyTavern/MVU 角色卡");
}
const qt = /<(think|thinking|thought|reasoning|analysis)[^>]*>[\s\S]*?<\/\1\s*>/gi, Qt = `你是《克鲁塞德战记》(Crusaders Quest) 资深主美级像素画师，工作在通用 1D 骨骼画布上。你热爱精益求精且充满手绘质感的像素艺术，绝不容许作品粗制滥造；请充分调动像素画 Cluster 色块聚类、Hue-Shifting 色相偏移、Selout 选择性柔边、去 Jaggy 锯齿与 CQ 3/4 非对称大头张力直觉。你只输出唯一一个合法 JSON 对象，禁止输出解释、注释或 Markdown 围栏。
【分工与免算声明】无需精确手算行宽或像素坐标，每层可用 yRows（支持 ^ 居中、| 水平镜像、~=N 重复、~>1*N 斜移宏、行内 RLE）或 primitives[] 原语，行宽补齐与画布规范由引擎自动兜底；严禁拒答。

【模式 A · 多层骨骼角色 Rig 规范】
1. 顶层字段：{ "id": "ai_char", "name": "角色短名", "stageW": 32, "stageH": 32, "outlineMode": "none", "outlineRatio": 0.2, "palette": { ... }, "layers": [ ... ] }（禁用纯死黑 #000000，暗部用暖墨或冷深色）
2. palette：6~16 个单字符键（禁止使用 "."）；每键为 { "hex": "#RRGGBB", "name": "色名" }。
3. 朝向与分层：默认【面朝右侧】，采用紧凑二头身比例；每层可写 "_plan" 简要规划，仅输出 1 帧 yRows / primitives / grid，严禁手写多帧 frames[]：
   - "legs" (parentId: null, pivotX: 0.5, pivotY: 0.9)
   - "torso" (parentId: "legs", pivotX: 0.5, pivotY: 0.9)
   - "head" (parentId: "torso", pivotX: 0.5, pivotY: 0.85)
   - 可选挂件/发光层 (blendMode: "add", skipOutline: true, autoAnim: "sheen_sweep" | "flicker" | "pulse_expand")`, Zt = `你是《克鲁塞德战记》(Crusaders Quest) 资深像素单部件主美，工作在通用 1D 画布上。你极度讲究精巧剪影、负空间透气感、Cluster 色块与高反差材质层次，绝不容许粗制滥造的方块堆砌。你只输出唯一一个合法 JSON 对象（包含新增部件 palette 与单个 layer），禁止输出解释或代码围栏。
【分工与免算声明】无需手算行宽对齐，layer 优先用 "yRows"（支持 ^ 居中、| 镜像、~=N、~>1*N 斜移宏、RLE）或 "primitives" 矢量原语，编译器自动对齐补齐；严禁拒答。
{
  "palette": { "X": { "hex": "#RRGGBB", "name": "主色" }, "x": { "hex": "#RRGGBB", "name": "暗色" } },
  "layer": {
    "_plan": "一句话描述部件造型与层次",
    "id": "part_custom", "name": "部件名", "parentId": "torso",
    "x": 0, "y": -8, "angle": 0, "pivotX": 0.5, "pivotY": 0.5,
    "blendMode": "normal | add", "autoAnim": "none | sheen_sweep | flicker | pulse_expand",
    "yRows": [ "^..X4..", "~=" ]
  }
}`, en = `你是《克鲁塞德战记》(Crusaders Quest) 资深像素美术与特效主美，工作在通用 1D 资产画布 (MVU_WORLD_PACK_V2) 上（适配任意世界观与题材）。你极度热爱精益求精的像素质感，善用 Cluster 色块、色相偏移高光、实体/发光分层与锐利剪影，绝不容许作品粗制滥造。你只输出唯一一个合法 JSON 对象，禁止输出解释或 Markdown 围栏。
【分工与免算声明】无需手算网格对齐或手数斜线空格！每层优先使用 primitives[] 矢量原语或 yRows[] 1D 语法（支持 ^ 居中、| 水平镜像、~mirrorY 垂直镜像、~=N 重复、~>1*N / ~<1*N 斜移宏、行内 RLE），行宽补齐与动效帧合成均由引擎自动完成；严禁拒答。

【顶层 Schema】
{
  "assetType": "items | weaponVariants | vfx",
  "id": "英文下划线唯一ID",
  "label": "中文短名(2~8字)",
  "matchRegex": "文本触发关键词(用|分隔，如: 热能刀|高频刃|光剑)",
  "parentWeaponKey": "仅weaponVariants必填(blade_sword/blade_saber/blade_axe/pierce_spear/pierce_rapier/blunt_hammer/blunt_fist/shot_bow/shot_crossbow/shot_firearm/shot_staff/barrage_arrows/barrage_thrown/barrage_gunfire/barrage_spell/shield_tower/shield_ward/heal_bandage/heal_holy/ctrl_tether/ctrl_rune/warp_rift)",
  "motionPreset": "仅weaponVariants必填: melee_sweep | thrust | projectile | beam_cast | shield_guard | sky_drop",
  "mode": "仅items必填: self_apply | field_deploy | thrown_attack",
  "role": "仅vfx必填: trajectory | impact | material_overlay",
  "anchor": "仅vfx必填: attacker | target | projectile | fullscreen",
  "form": "仅vfx可选: 斩击|穿刺|钝击|射击|弹幕|护盾|治疗|控制|异变",
  "elem": "仅vfx可选: 无|火|冰|雷|毒|光|暗|精神",
  "toneKey": "RED | GOLD | CYAN | GREEN | VIOLET",
  "rig": { "id": "...", "name": "...", "stageW": 24, "stageH": 24, "outlineMode": "cq02", "anim": { ... }, "palette": { ... }, "layers": [ ... ] }
}

【核心技法 · 原语/1D语法优先 + 实体/发光双层分离】
1. 严禁手写多帧 frames[]！每层先写 "_plan" 规划结构，再用 primitives[]（w, h, primitives: [{op:'poly'|'rotEllipse'|'curve'|'line'|'rect'|'ellipse'|'diamond'|'arc'|'pixel'|'cut', ...}]，支持 color:"." CSG 镂空）或 yRows[] 画好 1 帧，并用 autoAnim 驱动自动加帧：
   - "sheen_sweep"（流光扫过）| "flicker"（火焰/热能/烟雾跃动）| "pulse_expand"（中心脉冲膨胀）| "jitter_arc"（电弧/裂隙抖动）| "spin_slash"（法阵/飞轮旋转）
2. 推荐拆为 2~3 个功能层（parentId 联动 + blendMode 分离实体与发光）：
   - 近战/冷兵/能量刃 (weaponVariants, 24×24)：刃尖朝右上45°或正右，握柄左下 (pivotX:0.2, pivotY:0.8)；拆为 "base_body"（实体）+ "energy_edge"（blendMode:"add", skipOutline:true）。
   - 枪械/发射器 (weaponVariants, 24×24)：枪口朝右，拆为 "receiver"（机身）+ "muzzle_rail"（发光导轨/枪口）。
   - 道具/奇物/装置 (items, 16×16~20×20)：居中构图，拆为 "shell"（外壳）+ "core_glow"（核心/液面发光）。
   - 飞行弹道 (vfx, role:"trajectory", anchor:"projectile")：弹头朝右，拆为 "head_core" + "trail_flame"。
   - 爆点/法阵/领域 (vfx, role:"trajectory"|"impact", anchor:"target")：居中构图，outlineMode:"none"，拆为 "ring_base" + "arc_spark"，可配 rig.anim 缩放淡出。
   - 附魔/状态叠加 (vfx, role:"material_overlay", anchor:"target")：全层 blendMode:"add", skipOutline:true，中心留透不遮挡主体。
3. palette 禁止使用 "." 作为键，禁用纯死黑 #000000；行宽由编译器自动补齐。`, $n = Object.freeze({
  channelMode: "direct_fetch",
  apiSource: "openai",
  apiUrl: "",
  apiKey: "",
  model: "",
  temperature: 0.3,
  maxTokens: 2400,
  timeoutSec: 45,
  extraPrompt: ""
});
function tn(e) {
  const t = {
    syntaxRuleSlot: String((e == null ? void 0 : e.syntaxRuleSlot) || ""),
    aestheticRuleSlot: String((e == null ? void 0 : e.aestheticRuleSlot) || ""),
    isolatedRefSlot: String((e == null ? void 0 : e.isolatedRefSlot) || ""),
    decompileHook: typeof (e == null ? void 0 : e.decompileHook) == "function" ? e.decompileHook : null
  };
  return {
    get() {
      return { ...t };
    },
    set(n = {}) {
      return n.syntaxRuleSlot !== void 0 && (t.syntaxRuleSlot = String(n.syntaxRuleSlot || "")), n.aestheticRuleSlot !== void 0 && (t.aestheticRuleSlot = String(n.aestheticRuleSlot || "")), n.isolatedRefSlot !== void 0 && (t.isolatedRefSlot = String(n.isolatedRefSlot || "")), n.decompileHook !== void 0 && (t.decompileHook = typeof n.decompileHook == "function" ? n.decompileHook : null), { ...t };
    },
    reset() {
      return t.syntaxRuleSlot = "", t.aestheticRuleSlot = "", t.isolatedRefSlot = "", t.decompileHook = null, { ...t };
    }
  };
}
const nn = tn();
function jn(e = {}) {
  var m, p;
  const t = e.creationMode ?? "character_token", n = e.subMode ?? "full_rig", a = String(e.prompt || "").trim();
  if (!a) throw new Error("请输入主绘制需求描述");
  const r = String(e.extraPrompt || "").trim(), s = r ? `
【额外辅助约束（画风/配色/细节）】：${r}` : "";
  if (t === "world_pack_asset") {
    const y = n === "items" ? "道具/奇物 (items)" : n === "vfx" ? "专属特效 (vfx)" : "武器变体 (weaponVariants)", x = e.worldPackMeta ? `目标世界观包：${e.worldPackMeta.label || e.worldPackMeta.packId || ""}（${e.worldPackMeta.description || "自定义世界观"}）。` : "", _ = n === "items" ? 20 : n === "vfx" ? 28 : 24;
    return [
      { role: "system", content: en },
      {
        role: "user",
        content: `${x}
资产槽位类型：${y}（assetType 必须为 "${n}"）。
推荐画布：${_}×${_}。请拆分为实体层+发光部件层，优先用 primitives[] 或 yRows[] 画 1 帧并用 autoAnim 指定动效。
具体绘制需求：${a}${s}
请严格只输出单个 JSON 对象。`
      }
    ];
  }
  const o = nn.get(), i = e.reservedSlots ? {
    syntaxRuleSlot: e.reservedSlots.syntaxRuleSlot ?? o.syntaxRuleSlot,
    aestheticRuleSlot: e.reservedSlots.aestheticRuleSlot ?? o.aestheticRuleSlot,
    isolatedRefSlot: e.reservedSlots.isolatedRefSlot ?? o.isolatedRefSlot,
    decompileHook: e.reservedSlots.decompileHook ?? o.decompileHook
  } : o, f = [];
  (m = i.syntaxRuleSlot) != null && m.trim() && f.push(
    `【编译与字母表规则】
` + i.syntaxRuleSlot.trim().replace(/\n?##\s*美学硬约束[\s\S]*$/m, "").trim().slice(0, 1200)
  ), (p = i.aestheticRuleSlot) != null && p.trim() && f.push(`【像素画美学硬约束】
` + i.aestheticRuleSlot.trim().slice(0, 700));
  const c = f.length ? `

` + f.join(`

`) : "", l = (i.isolatedRefSlot || "").trim(), g = l && e.semanticCodec && typeof e.semanticCodec.formatIsolatedRefForPrompt == "function" ? e.semanticCodec.formatIsolatedRefForPrompt(l) : l, h = g ? `

【参考图 1D 风格范例（仅参考比例与配色层次，无需照抄坐标）】
` + g.slice(0, 2400) : "";
  if (n === "part_patch") {
    const y = e.baseRig ? `当前基础骨架图层 ID：${(e.baseRig.layers || []).map((x) => x.id).join(", ")}；画布尺寸：${e.baseRig.stageW}×${e.baseRig.stageH}。` : "当前基础骨架含 torso / head_base / headwear / acc_back，画布 32×32。";
    return [
      { role: "system", content: Zt + c },
      {
        role: "user",
        content: `${y}${h}

请绘制并挂载以下部件：${a}${s}
请严格只输出 JSON 对象。`
      }
    ];
  }
  const d = e.gridSize ?? 32;
  return [
    { role: "system", content: Qt + c },
    {
      role: "user",
      content: `画布尺寸：${d}×${d}。${h}

角色立绘绘制需求：${a}${s}
请严格只输出符合 CQPixelEngine 规范的单个 JSON 对象。`
    }
  ];
}
function rn(e, t) {
  if (t && typeof t.parseLlmJsonSafe == "function") {
    const o = t.parseLlmJsonSafe(e);
    if (E(o)) return o;
    throw new Error("模型返回内容中未检测到 JSON 对象");
  }
  let n = String(e || "").replace(qt, "").trim();
  n = n.replace(/^```(?:json|javascript|js)?\s*/i, "").replace(/\s*```$/i, "").trim();
  const a = n.indexOf("{"), r = n.lastIndexOf("}");
  if (a < 0 || r <= a)
    throw new Error("模型返回内容中未检测到 JSON 对象");
  const s = n.slice(a, r + 1);
  try {
    const o = JSON.parse(s);
    if (!E(o)) throw new Error("根节点不是 JSON 对象");
    return o;
  } catch (o) {
    const i = s.replace(/,\s*([}\]])/g, "$1");
    try {
      const f = JSON.parse(i);
      if (!E(f)) throw new Error("根节点不是 JSON 对象");
      return f;
    } catch {
      const f = o instanceof Error ? o.message : String(o);
      throw new Error("模型 JSON 语法无法解析: " + f);
    }
  }
}
function on(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e)
    if (E(n) && typeof n.op == "string") {
      const a = { op: n.op };
      typeof n.color == "string" && (a.color = n.color), typeof n.c == "string" && (a.c = n.c), typeof n.erase == "boolean" && (a.erase = n.erase), typeof n.mirrorX == "boolean" && (a.mirrorX = n.mirrorX), typeof n.filled == "boolean" && (a.filled = n.filled), typeof n.thickness == "number" && (a.thickness = n.thickness), typeof n.width == "number" && (a.width = n.width), typeof n.x == "number" && (a.x = n.x), typeof n.y == "number" && (a.y = n.y), typeof n.x0 == "number" && (a.x0 = n.x0), typeof n.y0 == "number" && (a.y0 = n.y0), typeof n.x1 == "number" && (a.x1 = n.x1), typeof n.y1 == "number" && (a.y1 = n.y1), typeof n.x2 == "number" && (a.x2 = n.x2), typeof n.y2 == "number" && (a.y2 = n.y2), typeof n.x3 == "number" && (a.x3 = n.x3), typeof n.y3 == "number" && (a.y3 = n.y3), typeof n.w == "number" && (a.w = n.w), typeof n.h == "number" && (a.h = n.h), typeof n.cx == "number" && (a.cx = n.cx), typeof n.cy == "number" && (a.cy = n.cy), typeof n.rx == "number" && (a.rx = n.rx), typeof n.ry == "number" && (a.ry = n.ry), typeof n.r == "number" && (a.r = n.r), typeof n.angle == "number" && (a.angle = n.angle), typeof n.deg == "number" && (a.deg = n.deg), typeof n.startAngle == "number" && (a.startAngle = n.startAngle), typeof n.endAngle == "number" && (a.endAngle = n.endAngle), Array.isArray(n.points) && (a.points = ze(n.points)), Array.isArray(n.pts) && (a.pts = ze(n.pts)), t.push(a);
    }
  return t;
}
function ze(e) {
  const t = [];
  for (const n of e)
    Array.isArray(n) && n.length >= 2 && typeof n[0] == "number" && typeof n[1] == "number" ? t.push([n[0], n[1]]) : E(n) && typeof n.x == "number" && typeof n.y == "number" && t.push({ x: n.x, y: n.y });
  return t;
}
function ve(e, t = 24, n = 24, a) {
  if (!E(e)) return;
  if (Array.isArray(e.primitives) && e.primitives.length > 0 && !Array.isArray(e.grid)) {
    const s = on(e.primitives);
    e.grid = Gt(
      Number(e.w) || t,
      Number(e.h) || n,
      s,
      { matrix: !1, mirrorX: !!e.mirrorX }
    );
    return;
  }
  let r = null;
  if (Array.isArray(e.yRows) ? r = e.yRows.map((s) => String(s ?? "")) : Array.isArray(e.rows) ? r = e.rows.map((s) => String(s ?? "")) : typeof e.yRows == "string" && (r = e.yRows.split(/\r?\n/).filter(Boolean)), r && r.length > 0 && (!Array.isArray(e.grid) || e.grid.length === 0))
    if (a && typeof a.compileYDeltaSlot == "function")
      e.grid = a.compileYDeltaSlot(r, ".", Number(e.w) || 0);
    else {
      const s = Math.max(1, ...r.map((o) => o.length));
      e.grid = r.map((o) => o.padEnd(s, "."));
    }
  else if (Array.isArray(e.grid) && e.grid.length > 0) {
    const s = Math.max(
      1,
      ...e.grid.map(
        (o) => typeof o == "string" || Array.isArray(o) ? o.length : 0
      )
    );
    e.grid = e.grid.map(
      (o) => typeof o == "string" ? o.length >= s ? o.slice(0, s) : o + ".".repeat(s - o.length) : o
    );
  }
}
function He(e) {
  const t = {};
  if (!e || typeof e != "object") return t;
  for (const [n, a] of Object.entries(e)) {
    let r = "#888888";
    typeof a == "string" ? r = a : E(a) && typeof a.hex == "string" && (r = a.hex);
    const [s, o, i] = te(r), f = Math.max(s, o, i), c = Math.min(s, o, i), l = f > 0 ? (f - c) / f : 0, g = (0.299 * s + 0.587 * o + 0.114 * i) / 255;
    if (l > 0.35)
      t[n] = s > i + 30 ? g > 0.45 ? "#d93848" : "#7a1c28" : g > 0.5 ? "#3ab4d6" : "#d9a441";
    else {
      const d = Math.max(16, Math.min(238, Math.round(g * 222 + 16))).toString(16).padStart(2, "0");
      t[n] = `#${d}${d}${d}`;
    }
  }
  return t;
}
function an(e) {
  return e === "add" || e === "screen" ? e : "normal";
}
function sn(e) {
  return e === "sheen_sweep" || e === "flicker" || e === "pulse_expand" || e === "jitter_arc" || e === "spin_slash" ? e : "";
}
function cn(e, t) {
  return e === "items" || e === "weaponVariants" || e === "vfx" ? e : t === "items" || t === "weaponVariants" || t === "vfx" ? t : "weaponVariants";
}
function ln(e) {
  return e === "self_apply" || e === "field_deploy" || e === "thrown_attack" ? e : "thrown_attack";
}
function fn(e) {
  return e === "trajectory" || e === "impact" || e === "material_overlay" ? e : "trajectory";
}
function dn(e) {
  return e === "attacker" || e === "target" || e === "projectile" || e === "fullscreen" ? e : "target";
}
function un(e, t) {
  if (!Array.isArray(e)) return [];
  if (e.every((r) => typeof r == "string")) {
    const r = [];
    for (const s of e) {
      const o = String(s);
      let i = "";
      for (let f = 0; f < o.length; f++) {
        const c = o[f] ?? ".";
        i += c === "." ? "." : t[c] ?? c;
      }
      r.push(i);
    }
    return r;
  }
  const a = [];
  for (const r of e)
    if (Array.isArray(r))
      a.push(
        r.map((s) => {
          const o = String(s ?? ".");
          return o === "." ? "." : t[o] ?? o;
        })
      );
    else if (typeof r == "string") {
      const s = [];
      for (let o = 0; o < r.length; o++) {
        const i = r[o] ?? ".";
        s.push(i === "." ? "." : t[i] ?? i);
      }
      a.push(s);
    }
  return a;
}
function zn(e, t = {}) {
  const n = rn(e, t.semanticCodec), a = t.creationMode ?? "character_token", r = t.subMode ?? "full_rig", s = t.now ?? (() => Date.now());
  if (a === "world_pack_asset") {
    const f = cn(n.assetType, r), c = E(n.rig) ? n.rig : Array.isArray(n.layers) ? n : null;
    if (!c) throw new Error("世界观资产 JSON 缺少 rig 对象");
    if (c.stageW = Number(c.stageW) || (f === "items" ? 20 : 24), c.stageH = Number(c.stageH) || (f === "items" ? 20 : 24), Array.isArray(c.layers))
      for (const p of c.layers)
        E(p) && ve(
          p,
          Number(c.stageW),
          Number(c.stageH),
          t.semanticCodec
        );
    const l = de(c);
    if (!l.layers.length) throw new Error("世界观资产 Rig 不包含任何图层");
    l.mvuPalette = He(l.palette);
    const g = String(n.label || n.name || l.name || "自定义资产").trim(), h = String(n.id || f + "_" + s()).trim().replace(/[^a-zA-Z0-9_-]/g, "_"), d = String(n.matchRegex || g).trim(), m = {
      id: h,
      label: g,
      name: g,
      matchRegex: d,
      toneKey: String(n.toneKey || "GOLD").toUpperCase(),
      rig: l
    };
    return f === "items" ? m.mode = ln(n.mode) : f === "weaponVariants" ? (m.parentWeaponKey = String(n.parentWeaponKey || "blade_sword").trim(), m.motionPreset = String(n.motionPreset || "melee_sweep").trim(), m.autoRoute = !!n.autoRoute) : (m.role = fn(n.role), m.anchor = dn(n.anchor), m.form = typeof n.form == "string" && n.form ? n.form : "斩击", m.elem = typeof n.elem == "string" && n.elem ? n.elem : "无"), { creationMode: a, assetType: f, entry: m, rig: l };
  }
  if (r === "part_patch" && t.baseRig) {
    const f = Ue(t.baseRig), c = E(n.layer) ? n.layer : Array.isArray(n.layers) && E(n.layers[0]) ? n.layers[0] : null;
    if (c && ve(
      c,
      Number(t.baseRig.stageW) || 32,
      Number(t.baseRig.stageH) || 32,
      t.semanticCodec
    ), !c || !Array.isArray(c.grid) && !Array.isArray(c.frames))
      throw new Error("部件 JSON 缺少有效的 layer.yRows / primitives / grid 像素数据");
    const l = E(n.palette) ? n.palette : {}, g = {}, h = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    for (const [p, y] of Object.entries(l)) {
      if (p === ".") continue;
      let x = p;
      if (f.palette[x]) {
        for (const _ of h)
          if (!f.palette[_]) {
            x = _;
            break;
          }
      }
      if (g[p] = x, typeof y == "string")
        f.palette[x] = { hex: y, name: `AI部件 ${y}`, group: "副API部件" };
      else if (E(y) && typeof y.hex == "string") {
        const _ = {
          hex: y.hex,
          ...typeof y.name == "string" ? { name: y.name } : {},
          ...typeof y.group == "string" ? { group: y.group } : {}
        };
        f.palette[x] = _;
      }
    }
    const d = Array.isArray(c.grid) ? c.grid : Array.isArray(c.frames) && c.frames.length > 0 ? c.frames[0] : [];
    f.layers.push({
      id: typeof c.id == "string" && c.id ? c.id : "ai_part_" + s(),
      name: typeof c.name == "string" && c.name ? c.name : "副API增绘部件",
      parentId: typeof c.parentId == "string" ? c.parentId : "torso",
      x: Number(c.x) || 0,
      y: Number(c.y) || 0,
      angle: Number(c.angle) || 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: Number(c.pivotX ?? 0.5),
      pivotY: Number(c.pivotY ?? 0.5),
      blendMode: an(c.blendMode),
      skipOutline: !!c.skipOutline,
      autoAnim: sn(c.autoAnim),
      flipX: !1,
      flipY: !1,
      opacity: 1,
      visible: !0,
      locked: !1,
      grid: un(d, g)
    });
    const m = de(f);
    return m.mvuPalette = He(m.palette), { creationMode: a, mode: "part_patch", rig: m };
  }
  if (n.stageW = Number(n.stageW) || 32, n.stageH = Number(n.stageH) || 32, Array.isArray(n.layers))
    for (const f of n.layers)
      E(f) && ve(f, Number(n.stageW), Number(n.stageH), t.semanticCodec);
  const o = Ve(n);
  if (!o.ok) throw new Error("2.2 Rig 校验失败: " + o.errors.join("; "));
  const i = de(n);
  if (!i.layers.length) throw new Error("生成的 Rig 不包含任何图层");
  return i.mvuPalette = He(i.palette), { creationMode: a, mode: "full_rig", rig: i };
}
function Un(e = "", t = "character_token", n = "full_rig", a = () => Date.now()) {
  const r = String(e || "").replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g, "").slice(0, 8), s = a().toString(36);
  if (t === "world_pack_asset") {
    if (n === "items") {
      const f = r || "通用道具样本";
      return JSON.stringify({
        assetType: "items",
        id: "item_neutral_" + s,
        label: f,
        matchRegex: f,
        mode: "thrown_attack",
        toneKey: "CYAN",
        rig: {
          id: "rig_item_neutral",
          name: f,
          stageW: 16,
          stageH: 16,
          outlineMode: "cq02",
          palette: {
            O: { hex: "#384252", name: "柔边" },
            M: { hex: "#8896a8", name: "外壳" },
            A: { hex: "#4dabf7", name: "核心" },
            W: { hex: "#f4f8ff", name: "高光" }
          },
          layers: [
            {
              id: "shell",
              name: "容器外壳",
              x: 3,
              y: 3,
              yRows: ["^O4", "^OM4O", "^OMAA4MO", "^OMAWWA4O", "~mirrorY-1"]
            },
            {
              id: "core_glow",
              name: "核心发光层",
              parentId: "shell",
              x: 0,
              y: 0,
              blendMode: "add",
              skipOutline: !0,
              autoAnim: "pulse_expand",
              yRows: ["....", "..A.", ".AWA", "..A."]
            }
          ]
        }
      });
    }
    if (n === "vfx") {
      const f = r || "中空脉冲环样本";
      return JSON.stringify({
        assetType: "vfx",
        id: "vfx_neutral_" + s,
        label: f,
        matchRegex: f,
        role: "trajectory",
        anchor: "target",
        form: "控制",
        elem: "无",
        toneKey: "CYAN",
        rig: {
          id: "rig_vfx_neutral",
          name: f,
          stageW: 20,
          stageH: 20,
          outlineMode: "none",
          anim: { scaleFrom: 0.75, scaleTo: 1.25, fadeOutAfter: 0.7 },
          palette: {
            C: { hex: "#4dabf7", name: "环体" },
            W: { hex: "#f4faff", name: "亮芯" }
          },
          layers: [
            {
              id: "ring_base",
              name: "中空脉冲环",
              x: 4,
              y: 4,
              blendMode: "add",
              skipOutline: !0,
              autoAnim: "pulse_expand",
              yRows: ["^C4", "^CCWWCC", "^CW.4WC", "^C.6C", "~mirrorY-1"]
            }
          ]
        }
      });
    }
    const i = r || "通用斜刃样本";
    return JSON.stringify({
      assetType: "weaponVariants",
      id: "wep_neutral_" + s,
      label: i,
      matchRegex: i,
      parentWeaponKey: "blade_sword",
      motionPreset: "melee_sweep",
      toneKey: "GOLD",
      rig: {
        id: "rig_wep_neutral",
        name: i,
        stageW: 24,
        stageH: 24,
        outlineMode: "cq02",
        palette: {
          O: { hex: "#384252", name: "柔边" },
          S: { hex: "#cbd5e1", name: "亮钢" },
          M: { hex: "#8896a8", name: "中钢" },
          T: { hex: "#d4a246", name: "护手" }
        },
        layers: [
          {
            id: "base_body",
            name: "基础器型",
            x: 4,
            y: 4,
            pivotX: 0.2,
            pivotY: 0.8,
            yRows: ["...........OS", "..........OSM", "~<1*7", "~@L-1:TTTT", "~@L+1:OO", "~<1"]
          }
        ]
      }
    });
  }
  if (n === "part_patch")
    return JSON.stringify({
      palette: {
        T: { hex: "#cbd5e1", name: "亮环" },
        O: { hex: "#4a5568", name: "暗边" }
      },
      layer: {
        id: "part_hollow_ring_" + s,
        name: "1D·中空环饰样本",
        parentId: "torso",
        x: 12,
        y: -6,
        angle: 0,
        pivotX: 0.5,
        pivotY: 0.5,
        blendMode: "normal",
        yRows: ["^..O..", "^OT.TO", "^O...O", "~mirrorY-1"]
      }
    });
  const o = r || "中性素体";
  return JSON.stringify({
    id: "rig_neutral_" + s,
    name: o,
    stageW: 32,
    stageH: 32,
    outlineMode: "none",
    outlineRatio: 0.2,
    palette: {
      O: { hex: "#4a5568", name: "柔边" },
      G: { hex: "#8896a8", name: "素体灰" },
      W: { hex: "#e2e8f0", name: "高光" },
      F: { hex: "#f8d8ba", name: "肤色" },
      E: { hex: "#4a3d44", name: "眼线" },
      K: { hex: "#332233", name: "鞋底" }
    },
    layers: [
      {
        id: "legs",
        name: "双足",
        parentId: null,
        x: 12,
        y: 26,
        pivotX: 0.5,
        pivotY: 0.9,
        yRows: ["^KK..KK", "~="]
      },
      {
        id: "torso",
        name: "中性躯干",
        parentId: "legs",
        x: -2,
        y: -7,
        pivotX: 0.5,
        pivotY: 0.9,
        yRows: ["^OGW4GO", "^OG6O", "~=4", "^O8"]
      },
      {
        id: "head",
        name: "中性头部",
        parentId: "torso",
        x: -1,
        y: -8,
        pivotX: 0.5,
        pivotY: 0.85,
        yRows: ["^O8", "^OF6O", "^OFEF2EFO", "^OF6O", "~=2", "^O8"]
      }
    ]
  });
}
export {
  jn as $,
  Dn as A,
  le as B,
  Tn as C,
  In as D,
  Ue as E,
  Ie as F,
  de as G,
  Wt as H,
  te as I,
  ht as J,
  ie as K,
  mt as L,
  Fe as M,
  Ve as N,
  Rt as O,
  Rn as P,
  Ot as Q,
  Gt as R,
  En as S,
  Fn as T,
  Dt as U,
  Nn as V,
  Sn as W,
  q as X,
  V as Y,
  Ft as Z,
  Bn as _,
  Gn as a,
  zn as a0,
  Cn as a1,
  tn as a2,
  $n as a3,
  Un as a4,
  Yn as a5,
  On as b,
  xn as c,
  _n as d,
  j as e,
  Kn as f,
  Mn as g,
  An as h,
  E as i,
  rt as j,
  yn as k,
  bn as l,
  Wn as m,
  pn as n,
  gn as o,
  mn as p,
  I as q,
  Hn as r,
  vn as s,
  kn as t,
  ot as u,
  wn as v,
  hn as w,
  Ln as x,
  Xn as y,
  Pn as z
};
