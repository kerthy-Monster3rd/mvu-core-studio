const fn = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5]
];
function X(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function G(e, t, n) {
  return e < t ? t : e > n ? n : e;
}
function dn(e, t, n) {
  return e + (t - e) * G(n, 0, 1);
}
function un(e) {
  const t = G(e, 0, 1);
  return t * t;
}
function hn(e) {
  const t = G(e, 0, 1);
  return 1 - (1 - t) * (1 - t);
}
function mn(e) {
  const t = G(e, 0, 1);
  return 1 - Math.pow(1 - t, 3);
}
function gn(e) {
  const t = G(e, 0, 1);
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}
function et(e) {
  const t = String(e);
  let n = 2166136261;
  for (let a = 0; a < t.length; a++)
    n ^= t.charCodeAt(a), n = Math.imul(n, 16777619) >>> 0;
  return n >>> 0;
}
function pn(e) {
  let t = e >>> 0 || 2654435769;
  return () => (t ^= t << 13 >>> 0, t ^= t >>> 17, t ^= t << 5 >>> 0, (t >>> 0) / 4294967296);
}
function P(e, t, n) {
  const a = G(n, 0, 1), r = String(e || "#181425").replace("#", ""), s = String(t || "#f7f1e1").replace("#", ""), o = (K, k, W) => {
    const h = parseInt(K.slice(k, k + 2), 16);
    return Number.isFinite(h) ? h : W;
  }, i = o(r, 0, 24), f = o(r, 2, 20), c = o(r, 4, 37), l = o(s, 0, 247), m = o(s, 2, 241), u = o(s, 4, 225), d = G(Math.round(i + (l - i) * a), 0, 255), g = G(Math.round(f + (m - f) * a), 0, 255), p = G(Math.round(c + (u - c) * a), 0, 255);
  return `#${d.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${p.toString(16).padStart(2, "0")}`;
}
function bn(e, t) {
  const n = String(e || "#181425").replace("#", ""), a = (i, f) => {
    const c = parseInt(n.slice(i, i + 2), 16);
    return Number.isFinite(c) ? c : f;
  }, r = a(0, 24), s = a(2, 20), o = a(4, 37);
  return `rgba(${r},${s},${o},${G(t, 0, 1).toFixed(3)})`;
}
function Ae(e) {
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
const se = Object.freeze({
  octopath_hd2d: Ae({ name: "HD-2D 全彩" }),
  octopath_cinematic: Ae({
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
  octopath_dawn: Ae({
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
function yn(e = "octopath_hd2d") {
  const t = /* @__PURE__ */ new Map();
  let n = e;
  const a = (r) => {
    const s = String(r || "").trim();
    return s && (t.has(s) || Object.prototype.hasOwnProperty.call(se, s)) ? s : "octopath_hd2d";
  };
  return {
    normalizePaletteId: a,
    registerPalette(r, s) {
      const o = String(r || "").trim();
      return o ? (t.set(o, s), !0) : !1;
    },
    getPalette(r) {
      const s = a(r || n);
      return t.get(s) ?? se[s] ?? se.octopath_hd2d;
    },
    listPaletteIds() {
      return [...Object.keys(se), ...t.keys()];
    },
    setDefaultPaletteId(r) {
      return n = a(r), n;
    }
  };
}
function Kn(e, t) {
  return t === "RED" || t === "GOLD" || t === "CYAN" || t === "GREEN" || t === "VIOLET" ? e[t] : e.GOLD;
}
function An(e, t, n) {
  const a = n === "day" || n === "dusk" || n === "night" || n === "war" ? n : "night", r = t === "ruins" || t === "forest" || t === "town" || t === "mountain" || t === "castle" ? t : "ruins", s = e.DIORAMA.atmo[a], o = e.DIORAMA.biomes[r], i = a === "night" ? 0.46 : a === "war" ? 0.34 : a === "dusk" ? 0.24 : 0.08, f = a === "night" ? 0.48 : a === "war" ? 0.36 : a === "dusk" ? 0.24 : 0.12, c = a === "night" ? 0.26 : a === "war" ? 0.2 : 0.08;
  return {
    atmoKey: a,
    biomeKey: r,
    atmo: s,
    biome: {
      midDark: P(o.midDark, s.far2, i),
      midBase: P(o.midBase, s.far1, i * 0.85),
      midHi: P(o.midHi, s.farRim, i * 0.7),
      accent: P(o.accent, s.light, c),
      accentHi: P(o.accentHi, s.lightCore, c + 0.08),
      groundA: P(o.groundA, s.groundTint, f),
      groundB: P(o.groundB, s.groundTint, f),
      groundLine: P(o.groundLine, s.vigTint, f * 0.9),
      groundHi: P(o.groundHi, s.farRim, i * 0.55)
    }
  };
}
const xn = Object.freeze({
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
function Mn(e, t, n) {
  const a = `${e || ""} ${t || ""}`;
  return n === "field_deploy" ? /地雷|绊雷|陷阱|捕兽/.test(a) ? "trap" : "grenade" : n === "self_apply" ? /盾|甲/.test(a) ? "shield" : "flask" : /弩/.test(a) ? "crossbow" : /弓|箭/.test(a) ? "bow" : /手雷|炸弹|燃烧瓶|烟雾|闪光/.test(a) ? "grenade" : /霰弹|步枪|手枪|左轮|机枪|狙击|火枪|枪管|火器/.test(a) ? "gun" : /法杖|魔杖|权杖|法典|圣徽/.test(a) ? "staff" : /长矛|战矛|长枪|骑枪|长戟|标枪|矛|戟/.test(a) ? "spear" : /战斧|巨斧|斧|镰/.test(a) ? "axe" : /战锤|重锤|锤|槌|棍|棒/.test(a) ? "hammer" : /剑|刀|刃|匕首/.test(a) ? "sword" : /盾/.test(a) ? "shield" : "relic";
}
const tt = Object.freeze({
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
}), kn = Object.freeze({
  crit: ["00100", "01110", "11111", "01110", "00100"],
  heal: ["00100", "00100", "11111", "00100", "00100"],
  shield: ["11111", "11111", "11111", "01110", "00100"],
  true_d: ["00100", "01010", "10101", "01010", "00100"],
  cc: ["11111", "10001", "10101", "10001", "11111"],
  warp: ["10101", "01010", "10101", "01010", "10101"],
  ko: ["10001", "01010", "00100", "01010", "10001"]
});
function Sn(e, t = 1) {
  const n = String(e || "").toUpperCase();
  let a = 0;
  for (let r = 0; r < n.length; r++) {
    const s = n.charAt(r), o = tt[s], i = o && o[0] ? o[0].length : 3;
    a += i * t + t;
  }
  return Math.max(0, a - t);
}
const _n = Object.freeze([
  { hi: "#f2c97d", mid: "#c48a3b", dark: "#784926", out: "#3b2117" },
  { hi: "#c98863", mid: "#8c4f38", dark: "#542a24", out: "#2e1618" },
  { hi: "#f07b6e", mid: "#c23f48", dark: "#702033", out: "#361321" },
  { hi: "#7fa8e8", mid: "#4266b0", dark: "#26386e", out: "#161e3d" },
  { hi: "#f2f5fa", mid: "#bcc7d9", dark: "#75829e", out: "#32384f" },
  { hi: "#8cd487", mid: "#459460", dark: "#235942", out: "#152e27" },
  { hi: "#d49bf5", mid: "#8d53bd", dark: "#4f2878", out: "#271540" },
  { hi: "#8c94b3", mid: "#505675", dark: "#2d304a", out: "#19192b" }
]), wn = Object.freeze([
  { hi: "#fff1e0", mid: "#f5c79e", dark: "#c98867", out: "#78463a", blush: "#f29b9b" },
  { hi: "#fbe4ca", mid: "#e8b387", dark: "#b87654", out: "#6b3c31", blush: "#e88b8b" },
  { hi: "#e6c29c", mid: "#c99368", dark: "#945d42", out: "#573128", blush: "#d67c7c" },
  { hi: "#f5ebec", mid: "#d9ccd4", dark: "#9e8fa3", out: "#574a63", blush: "#cf9cb8" }
]), Wn = Object.freeze([
  { hi: "#d9a473", mid: "#9e643c", dark: "#5e3628", out: "#301a18" },
  { hi: "#c9d1de", mid: "#828da3", dark: "#4b526b", out: "#242738" },
  { hi: "#eb8967", mid: "#b8483c", dark: "#6e2329", out: "#36131c" },
  { hi: "#f2f7fc", mid: "#bcd0e3", dark: "#728ba8", out: "#33415c" }
]);
function vn(e, t, n, a) {
  const r = Math.max(1, Number(e) || 320), s = Math.max(1, Number(t) || 96), o = Math.max(80, Math.floor(Number(n) || r / 2)), i = Math.max(40, Math.floor(Number(a) || s / 2)), f = G(o / 240, 0.56, 1), c = G(i / 72, 0.72, 1), l = Math.min(f, c), m = Math.min(r / o, s / i), u = r < 340 ? "compact" : r < 460 ? "mobile" : "wide", d = r < 430, g = u === "compact", p = G(Math.round(o * 0.06), 6, 16), K = G(Math.round(i * 0.11), 5, 10), k = G(Math.round(i * 0.07), 3, 6), W = {
    x0: p,
    x1: Math.max(p + 16, o - p),
    y0: K,
    y1: Math.max(K + 16, i - k),
    w: Math.max(16, o - p * 2),
    h: Math.max(16, i - K - k)
  };
  return {
    w: r,
    h: s,
    vw: o,
    vh: i,
    scaleX: f,
    scaleY: c,
    scale: l,
    pxScale: m,
    tier: u,
    isNarrow: d,
    isCompact: g,
    padX: p,
    padTop: K,
    padBot: k,
    safeBox: W
  };
}
function Hn(e, t, n, a, r) {
  if (!r) return { x: e, y: t, fitScale: 1, clampedX: !1, clampedY: !1 };
  const s = Math.max(0, Number(n) || 0), o = Math.max(0, Number(a) || 0), i = s * 2 > r.w && s > 0 ? r.w / (s * 2) : 1, f = o * 2 > r.h && o > 0 ? r.h / (o * 2) : 1, c = Math.min(1, i, f), l = s * c, m = o * c, u = r.x0 + l, d = r.x1 - l, g = r.y0 + m, p = r.y1 - m, K = u <= d ? G(e, u, d) : (r.x0 + r.x1) / 2, k = g <= p ? G(t, g, p) : (r.y0 + r.y1) / 2;
  return { x: K, y: k, fitScale: c, clampedX: Math.abs(K - e) > 0.01, clampedY: Math.abs(k - t) > 0.01 };
}
const nt = /* @__PURE__ */ new Set([
  "thermal_flame",
  "cryo_shard",
  "voltaic_arc",
  "holy_light",
  "shadow_void"
]), rt = Object.freeze([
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
function Rn() {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Set(["realistic", "fantasy"]), n = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), r = (o) => {
    for (const [i, f] of n.entries())
      f.ownerPackId === o && n.delete(i);
    for (const [i, f] of a.entries())
      f.ownerPackId === o && a.delete(i);
  };
  for (const o of rt)
    e.set(o.id, o);
  const s = (o) => {
    const i = o && o.length ? o : [...t], f = [];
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
      const i = s(o), f = (m) => {
        const u = /* @__PURE__ */ new Set();
        for (const d of i) {
          const g = m(d);
          if (g) for (const p of g) u.add(p);
        }
        return u.size ? [...u] : null;
      }, c = [];
      let l = !1;
      for (const m of i)
        if (m.semanticRules && c.push(...m.semanticRules), m.id === "fantasy" && (l = !0), m.allowedMaterials)
          for (const u of m.allowedMaterials)
            nt.has(u) && (l = !0);
      return {
        allowedWindups: f((m) => m.allowedWindups),
        allowedTrajectories: f((m) => m.allowedTrajectories),
        allowedMaterials: f((m) => m.allowedMaterials),
        allowedImpacts: f((m) => m.allowedImpacts),
        allowedAftermaths: f((m) => m.allowedAftermaths),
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
function Ne(e, t) {
  const n = typeof e.id == "string" && e.id.trim() ? e.id.trim() : t;
  if (!n || !X(e.rig)) return null;
  const a = String(e.toneKey ?? "GOLD").toUpperCase(), r = a === "RED" || a === "GOLD" || a === "CYAN" || a === "GREEN" || a === "VIOLET" ? a : "GOLD", s = String(e.label ?? e.name ?? n).trim(), o = String(e.matchRegex ?? s).trim(), i = e.rig, f = {
    id: typeof i.id == "string" ? i.id : n,
    name: typeof i.name == "string" ? i.name : s,
    stageW: typeof i.stageW == "number" ? i.stageW : 24,
    stageH: typeof i.stageH == "number" ? i.stageH : 24,
    outlineMode: i.outlineMode === "none" || i.outlineMode === "cq02" || i.outlineMode === "px1" || i.outlineMode === "selout" || i.outlineMode === "rim" ? i.outlineMode : "cq02",
    outlineRatio: typeof i.outlineRatio == "number" ? i.outlineRatio : 0.2,
    palette: X(i.palette) ? i.palette : {},
    layers: Array.isArray(i.layers) ? i.layers : []
  }, c = e.mode === "self_apply" || e.mode === "field_deploy" || e.mode === "thrown_attack" ? e.mode : void 0, l = e.role === "trajectory" || e.role === "impact" || e.role === "material_overlay" ? e.role : void 0, m = e.anchor === "attacker" || e.anchor === "target" || e.anchor === "projectile" || e.anchor === "fullscreen" ? e.anchor : void 0;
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
    ...m ? { anchor: m } : {},
    ...typeof e.form == "string" ? { form: e.form } : {},
    ...typeof e.elem == "string" ? { elem: e.elem } : {}
  };
}
function On(e) {
  const t = X(e) ? e : {}, n = String(t.packId || t.id || "pack_custom").trim().replace(/[^a-zA-Z0-9_-]/g, "_"), a = (r) => {
    const s = {};
    if (Array.isArray(r)) {
      for (const o of r)
        if (X(o) && typeof o.id == "string" && o.id) {
          const i = Ne(o, o.id);
          i && (s[i.id] = i);
        }
    } else if (X(r)) {
      for (const [o, i] of Object.entries(r))
        if (X(i)) {
          const f = Ne(i, o);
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
const In = "2.8.1", ot = ["none", "cq02", "px1", "selout", "rim"], it = [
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
], be = new Set(it), at = new Set(ot), st = /* @__PURE__ */ new Set([
  "sheen_sweep",
  "flicker",
  "pulse_expand",
  "jitter_arc",
  "spin_slash"
]), ct = /* @__PURE__ */ new Set(["normal", "add", "screen"]);
function _(e, t) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
function $e(e) {
  return JSON.parse(JSON.stringify(e));
}
function J(e) {
  return e == null || e === "" || e === ".";
}
function lt(e) {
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
function ce(e) {
  return Array.isArray(e) ? e.length === 0 ? [] : Array.isArray(e[0]) ? e.map((t) => Array.isArray(t) ? [...t] : []) : [...e] : [];
}
function ue(e) {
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
function Z(e) {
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
function Ye(e, t, n, a) {
  const r = (o) => G(Math.round(o), 0, 255).toString(16).padStart(2, "0"), s = a === void 0 ? 255 : G(Math.round(a), 0, 255);
  return s >= 255 ? `#${r(e)}${r(t)}${r(n)}` : `#${r(e)}${r(t)}${r(n)}${r(s)}`;
}
function ft(e, t, n) {
  const a = G(e, 0, 255) / 255, r = G(t, 0, 255) / 255, s = G(n, 0, 255) / 255, o = Math.max(a, r, s), i = Math.min(a, r, s), f = (o + i) * 0.5;
  let c = 0, l = 0;
  if (o !== i) {
    const m = o - i;
    l = f > 0.5 ? m / (2 - o - i) : m / (o + i), o === a ? c = (r - s) / m + (r < s ? 6 : 0) : o === r ? c = (s - a) / m + 2 : c = (a - r) / m + 4, c *= 60;
  }
  return [c, l, f];
}
function dt(e, t, n) {
  const a = (e % 360 + 360) % 360 / 360, r = G(t, 0, 1), s = G(n, 0, 1);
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
function xe(e, t, n) {
  const a = (t - e + 540) % 360 - 180, r = G(a, -n, n);
  return (e + r + 360) % 360;
}
function re(e, t) {
  const [n, a, r, s] = Z(e || "#888888"), [o, i, f] = ft(n, a, r), c = _(t == null ? void 0 : t.hueShiftHi, 14), l = _(t == null ? void 0 : t.hueShiftLo, 18), m = _(t == null ? void 0 : t.warmHue, 52), u = _(t == null ? void 0 : t.coolHue, 265), d = (R, y, A) => {
    const [H, O, v] = dt(R, G(y, 0, 1), G(A, 0.05, 0.97));
    return Ye(H, O, v, s);
  }, g = f >= 0.72 && i <= 0.32, p = i > 0.06 ? xe(o, m, c) : o, K = g ? 238 : i > 0.06 ? xe(o, u, l) : 246, k = g ? 245 : i > 0.06 ? xe(o, u, l * 1.4) : 252, W = d(
    p,
    g ? i * 0.55 : i * 0.88,
    Math.min(0.96, f + 0.15 + (1 - f) * 0.14)
  ), h = Ye(n, a, r, s), x = d(
    K,
    g ? G(i * 0.45 + 0.07, 0.07, 0.22) : G(i * 1.02, 0, Math.min(0.85, i + 0.06)),
    g ? G(f - 0.16, 0.46, 0.78) : Math.max(0.15, f - 0.14)
  ), b = d(
    k,
    g ? G(i * 0.48 + 0.09, 0.09, 0.26) : G(i * 0.92, 0, Math.min(0.75, i + 0.04)),
    g ? G(f - 0.3, 0.3, 0.62) : Math.max(0.09, f - 0.26)
  ), M = d(
    k,
    g ? G(i * 0.42 + 0.1, 0.1, 0.24) : G(i * 0.55 + 0.08, 0.08, 0.4),
    g ? G(f * 0.42, 0.24, 0.36) : G(f * 0.34, 0.09, 0.22)
  );
  return { hi: W, mid: h, dark: x, deep: b, selout: M };
}
function ut(e, t) {
  const n = /* @__PURE__ */ new Map();
  if (e && typeof e == "object")
    for (const [a, r] of Object.entries(e)) {
      if (J(a)) continue;
      const s = typeof r == "string" ? r : r && typeof r.hex == "string" ? r.hex : null;
      if (!s) continue;
      const o = t == null ? void 0 : t[a], i = typeof o == "string" ? o : o && typeof o.hex == "string" ? o.hex : null;
      n.set(a, Z(i ?? s));
    }
  if (t && typeof t == "object")
    for (const [a, r] of Object.entries(t)) {
      if (J(a) || n.has(a)) continue;
      const s = typeof r == "string" ? r : r && typeof r.hex == "string" ? r.hex : null;
      if (!s) continue;
      const o = Z(s);
      n.set(a, o), a.charCodeAt(0) === 35 && n.set(a.toLowerCase(), o);
    }
  return n;
}
function ye(e, t) {
  const n = e.frames;
  if (!Array.isArray(n) || n.length === 0) return e.grid;
  const a = n.length, r = e.loop !== !1;
  let s = 0;
  if (t && typeof t.frameIndex == "number" && Number.isFinite(t.frameIndex)) {
    const o = Math.floor(t.frameIndex);
    s = r ? (o % a + a) % a : G(o, 0, a - 1);
  } else if (t && typeof t.progress == "number" && Number.isFinite(t.progress)) {
    const o = G(t.progress, 0, 0.999999);
    s = Math.floor(o * a);
  } else if (t && typeof t.timeSec == "number" && Number.isFinite(t.timeSec)) {
    const o = G(Number(e.fps) || 8, 1, 60), i = Math.floor(t.timeSec * o);
    s = r ? (i % a + a) % a : G(i, 0, a - 1);
  }
  return n[s] ?? e.grid;
}
function ht(e) {
  if (e.boneRole && be.has(e.boneRole)) return e.boneRole;
  const t = String(e.id || "").toLowerCase();
  return t.includes("head") ? "head" : t.includes("left_wing") || t.includes("wing_l") ? "wing_l" : t.includes("right_wing") || t.includes("wing_r") ? "wing_r" : t.includes("weapon") || t.includes("blade") || t.includes("staff") ? "weapon" : t.includes("arm") ? "arm" : t.includes("leg") || t.includes("thigh") ? "leg" : t.includes("cape") || t.includes("cloak") ? "cape" : t.includes("hair") || t.includes("ponytail") ? "hair" : t.includes("acc") || t.includes("hat") || t.includes("crown") || t.includes("ornament") ? "accessory" : "body";
}
function mt(e, t = "flicker", n) {
  if (!e || !Array.isArray(e.grid) || e.grid.length === 0) return [];
  const a = ue(e.baseGrid ?? e.grid), { gw: r, gh: s } = q(a);
  if (r === 0 || s === 0) return [];
  const o = Array.isArray(a[0]), i = G(Math.round(_(n == null ? void 0 : n.frameCount, 4)), 2, 8);
  let f = (n == null ? void 0 : n.highlightKey) || null;
  if (!f && (n != null && n.palette)) {
    let d = -1;
    for (const [g, p] of Object.entries(n.palette)) {
      const K = typeof p == "string" ? p : p && typeof p.hex == "string" ? p.hex : null;
      if (!K) continue;
      const [k, W, h] = Z(K), x = 0.299 * k + 0.587 * W + 0.114 * h;
      x > d && (d = x, f = g);
    }
  }
  !f && o && (f = "#ffffff");
  const c = () => Array.from({ length: s }, () => new Array(r).fill(".")), l = (d) => o ? d : d.map((g) => g.join("")), m = (d, g) => d >= 0 && d < s && g >= 0 && g < r ? V(a, d, g) : ".", u = [];
  for (let d = 0; d < i; d++) {
    if (d === 0) {
      u.push(ce(a));
      continue;
    }
    const g = c();
    if (t === "sheen_sweep") {
      const p = r + s, K = Math.round((d - 1) / Math.max(1, i - 2) * (p - 1));
      for (let k = 0; k < s; k++)
        for (let W = 0; W < r; W++) {
          const h = m(k, W);
          if (h === ".") continue;
          const x = W + (s - 1 - k) - K;
          g[k][W] = f && Math.abs(x) <= 1 ? f : h;
        }
    } else if (t === "flicker")
      for (let p = 0; p < s; p++)
        for (let K = 0; K < r; K++) {
          const k = m(p, K);
          if (k === ".") continue;
          const W = p < Math.ceil(s * 0.55), h = Math.round(Math.sin(K * 1.45 + d * 1.85)), x = W && h > 0 ? 1 : 0, b = G(p - x, 0, s - 1);
          g[b][K] = d % 2 === 1 && W && f && (K + d) % 4 === 0 ? f : k;
        }
    else if (t === "pulse_expand") {
      const K = (i === 4 ? [1, 1.08, 1.15, 1.05] : Array.from(
        { length: i },
        (h, x) => 1 + 0.16 * Math.sin(x / Math.max(1, i - 1) * Math.PI)
      ))[d] ?? 1, k = (r - 1) * 0.5, W = (s - 1) * 0.5;
      for (let h = 0; h < s; h++)
        for (let x = 0; x < r; x++) {
          const b = Math.round(W + (h - W) / K), M = Math.round(k + (x - k) / K), R = m(b, M);
          R !== "." && (g[h][x] = d === 2 && f && Math.abs(h - W) <= 1 && Math.abs(x - k) <= 1 ? f : R);
        }
    } else if (t === "jitter_arc")
      for (let p = 0; p < s; p++) {
        const K = (p + d) % 3 === 0 ? d % 2 === 0 ? 1 : -1 : 0;
        for (let k = 0; k < r; k++) {
          const W = m(p, k);
          if (W === ".") continue;
          const h = G(k + K, 0, r - 1);
          g[p][h] = d === 2 && f && (p + k) % 4 === 0 ? f : W;
        }
      }
    else if (t === "spin_slash") {
      const p = d / i * Math.PI * 2, K = Math.cos(p), k = Math.sin(p), W = (r - 1) * 0.5, h = (s - 1) * 0.5;
      for (let x = 0; x < s; x++)
        for (let b = 0; b < r; b++) {
          const M = b - W, R = x - h, y = Math.round(W + M * K + R * k), A = Math.round(h - M * k + R * K), H = m(A, y);
          H !== "." && (g[x][b] = H);
        }
    } else
      for (let p = 0; p < s; p++)
        for (let K = 0; K < r; K++)
          g[p][K] = m(p, K);
    u.push(l(g));
  }
  return u;
}
function je(e) {
  const t = [], n = [];
  if (!X(e))
    return { ok: !1, errors: ["rig must be a non-null object"], warnings: n };
  if ((!Number.isFinite(Number(e.stageW)) || Number(e.stageW) <= 0) && t.push("stageW must be a positive number"), (!Number.isFinite(Number(e.stageH)) || Number(e.stageH) <= 0) && t.push("stageH must be a positive number"), !Array.isArray(e.layers))
    t.push("layers must be an array");
  else {
    const a = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
    for (let s = 0; s < e.layers.length; s++) {
      const o = e.layers[s];
      if (!X(o)) {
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
          const l = o.grid[0], m = typeof l == "string" || Array.isArray(l) ? l.length : 0;
          for (let u = 1; u < o.grid.length; u++) {
            const d = o.grid[u];
            if ((typeof d == "string" || Array.isArray(d) ? d.length : -1) !== m) {
              n.push(`layers[${s}] (${i || s}) has jagged row length at row ${u}`);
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
      typeof o.blendMode == "string" && o.blendMode && !ct.has(o.blendMode) && n.push(`layers[${s}] (${i || s}) has unknown blendMode: ${o.blendMode}`), typeof o.boneRole == "string" && o.boneRole && !be.has(o.boneRole) && n.push(`layers[${s}] (${i || s}) has unknown boneRole: ${o.boneRole}`);
    }
    for (const s of e.layers) {
      if (!X(s) || typeof s.parentId != "string" || !s.parentId) continue;
      const o = typeof s.id == "string" ? s.id : "";
      if (!r.has(s.parentId)) {
        n.push(`layer ${o} references missing parentId: ${s.parentId}`);
        continue;
      }
      const i = r.get(s.parentId);
      typeof s.attachSocket == "string" && s.attachSocket && (!X(i.sockets) || !i.sockets[s.attachSocket]) && n.push(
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
function le(e) {
  const t = X(e) ? e : {}, n = G(_(t.stageW, 32), 1, 256), a = G(_(t.stageH, 32), 1, 256), r = String(t.outlineMode ?? "none"), s = at.has(r) ? r : "none", o = G(_(t.outlineRatio, 0.2), 0.02, 1), i = {};
  if (X(t.palette))
    for (const [u, d] of Object.entries(t.palette))
      J(u) || (typeof d == "string" ? i[u] = { hex: d, name: u } : X(d) && typeof d.hex == "string" && (i[u] = {
        hex: d.hex,
        ...typeof d.name == "string" ? { name: d.name } : {},
        ...typeof d.group == "string" ? { group: d.group } : {}
      }));
  const f = Array.isArray(t.layers) ? t.layers : [], c = [], l = /* @__PURE__ */ new Set();
  for (let u = 0; u < f.length; u++) {
    const d = f[u];
    if (!X(d)) continue;
    let g = String(d.id || `layer_${u}`).trim();
    l.has(g) && (g = `${g}_${u}`), l.add(g);
    const p = String(d.blendMode ?? "normal"), K = p === "add" || p === "screen" ? p : "normal", k = d.skipOutline !== void 0 ? !!d.skipOutline : K === "add";
    let W = [];
    Array.isArray(d.grid) ? W = ce(d.grid) : Array.isArray(d.frames) && d.frames.length > 0 && Array.isArray(d.frames[0]) && (W = ce(d.frames[0]));
    const h = String(d.autoAnim ?? ""), x = st.has(h) ? h : "", b = X(d.sockets) ? Object.fromEntries(
      Object.entries(d.sockets).map(([R, y]) => Array.isArray(y) && y.length >= 2 ? [R, { x: Number(y[0]) || 0, y: Number(y[1]) || 0 }] : X(y) ? [R, { x: Number(y.x) || 0, y: Number(y.y) || 0 }] : null).filter((R) => R !== null)
    ) : void 0, M = {
      id: g,
      name: String(d.name || g),
      parentId: typeof d.parentId == "string" && d.parentId.trim() ? d.parentId.trim() : null,
      x: Number.isFinite(Number(d.x)) ? Number(d.x) : 0,
      y: Number.isFinite(Number(d.y)) ? Number(d.y) : 0,
      angle: Number.isFinite(Number(d.angle)) ? Number(d.angle) : 0,
      scaleX: Number.isFinite(Number(d.scaleX)) && Number(d.scaleX) !== 0 ? Number(d.scaleX) : 1,
      scaleY: Number.isFinite(Number(d.scaleY)) && Number(d.scaleY) !== 0 ? Number(d.scaleY) : 1,
      pivotX: G(Number(d.pivotX ?? 0.5), 0, 1),
      pivotY: G(Number(d.pivotY ?? 0.5), 0, 1),
      flipX: !!d.flipX,
      flipY: !!d.flipY,
      opacity: G(Number(d.opacity ?? 1), 0, 1),
      visible: d.visible !== !1,
      locked: !!d.locked,
      blendMode: K,
      skipOutline: k,
      grid: W,
      ...typeof d.zIndex == "number" && Number.isFinite(d.zIndex) ? { zIndex: d.zIndex } : {},
      ...typeof d.boneRole == "string" && be.has(d.boneRole) ? { boneRole: d.boneRole } : {},
      ...typeof d.attachSocket == "string" && d.attachSocket ? { attachSocket: d.attachSocket } : {},
      ...b ? { sockets: b } : {},
      ...d.spring === !0 || X(d.spring) ? { spring: d.spring } : {},
      ...X(d.rigAnim) ? { rigAnim: d.rigAnim } : {},
      ...x ? { autoAnim: x } : {},
      ...typeof d.fps == "number" && Number.isFinite(d.fps) ? { fps: G(d.fps, 1, 60) } : {},
      ...typeof d.loop == "boolean" ? { loop: d.loop } : {},
      ...X(d.anim) ? { anim: d.anim } : {},
      ...X(d.paletteOverride) ? { paletteOverride: d.paletteOverride } : {},
      ...typeof d.coverFace == "boolean" ? { coverFace: d.coverFace } : {},
      ...typeof d.rimStyle == "string" ? { rimStyle: d.rimStyle } : {}
    };
    Array.isArray(d.frames) && d.frames.length > 0 ? M.frames = d.frames.map((R) => ce(R)) : x && (M.baseGrid = ce(W), M.frames = mt(M, x, { palette: i })), c.push(M);
  }
  const m = new Map(c.map((u) => [u.id, u]));
  for (const u of c) {
    if (!u.parentId || !m.has(u.parentId) || u.parentId === u.id) {
      u.parentId = null;
      continue;
    }
    const d = /* @__PURE__ */ new Set([u.id]);
    let g = m.get(u.parentId);
    for (; g && g.parentId; ) {
      if (d.has(g.id)) {
        u.parentId = null;
        break;
      }
      d.add(g.id), g = m.get(g.parentId);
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
    ...X(t.mvuPalette) ? { mvuPalette: { ...t.mvuPalette } } : {},
    ...X(t.anim) ? { anim: t.anim } : {},
    ...X(t.clips) ? { clips: t.clips } : {},
    layers: c
  };
}
function gt(e, t) {
  return [
    e[0] * t[0] + e[2] * t[1],
    e[1] * t[0] + e[3] * t[1],
    e[0] * t[2] + e[2] * t[3],
    e[1] * t[2] + e[3] * t[3],
    e[0] * t[4] + e[2] * t[5] + e[4],
    e[1] * t[4] + e[3] * t[5] + e[5]
  ];
}
function pt(e) {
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
function Xe(e, t, n) {
  const { gw: a, gh: r } = q(t ?? e.grid), s = a * e.pivotX, o = r * e.pivotY, i = n ? n.x + e.x : e.x + s, f = n ? n.y + e.y : e.y + o, c = e.angle * Math.PI / 180, l = Math.cos(c), m = Math.sin(c), u = l * e.scaleX, d = m * e.scaleX, g = -m * e.scaleY, p = l * e.scaleY;
  return [u, d, g, p, i - (u * s + g * o), f - (d * s + p * o)];
}
function Re(e, t) {
  const n = new Map(e.layers.map((i) => [i.id, i])), a = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), s = !!(t != null && t.snapToPixelGrid), o = (i) => {
    const f = a.get(i.id);
    if (f) return f;
    if (r.has(i.id)) {
      const g = [1, 0, 0, 1, 0, 0];
      return { mat: g, inv: g, opacity: G(i.opacity, 0, 1) };
    }
    r.add(i.id);
    const c = ye(i, t);
    let l, m = G(i.opacity, 0, 1);
    const u = i.parentId ? n.get(i.parentId) : void 0;
    if (u) {
      const g = o(u), p = i.attachSocket && u.sockets ? u.sockets[i.attachSocket] ?? null : null, K = Xe(i, c, p);
      l = gt(g.mat, K), m *= g.opacity;
    } else
      l = Xe(i, c, null);
    s && (l = [l[0], l[1], l[2], l[3], Math.round(l[4]), Math.round(l[5])]);
    const d = { mat: l, inv: pt(l), opacity: m };
    return r.delete(i.id), a.set(i.id, d), d;
  };
  for (const i of e.layers) o(i);
  return a;
}
function bt(e, t) {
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
function Le(e, t, n, a, r, s, o) {
  if (s <= 0) return;
  const i = s / 255, f = e[t] ?? 0, c = e[t + 1] ?? 0, l = e[t + 2] ?? 0, m = (e[t + 3] ?? 0) / 255;
  if (o === "add") {
    e[t] = G(Math.round(f + n * i), 0, 255), e[t + 1] = G(Math.round(c + a * i), 0, 255), e[t + 2] = G(Math.round(l + r * i), 0, 255), e[t + 3] = G(Math.round((m + i * (1 - m)) * 255), 0, 255);
    return;
  }
  if (o === "screen") {
    const d = 255 - (255 - f) * (255 - n) / 255, g = 255 - (255 - c) * (255 - a) / 255, p = 255 - (255 - l) * (255 - r) / 255;
    e[t] = G(Math.round(f + (d - f) * i), 0, 255), e[t + 1] = G(Math.round(c + (g - c) * i), 0, 255), e[t + 2] = G(Math.round(l + (p - l) * i), 0, 255), e[t + 3] = G(Math.round((m + i * (1 - m)) * 255), 0, 255);
    return;
  }
  if (i >= 0.999) {
    e[t] = n, e[t + 1] = a, e[t + 2] = r, e[t + 3] = 255;
    return;
  }
  const u = i + m * (1 - i);
  u <= 1e-6 || (e[t] = Math.round((n * i + f * m * (1 - i)) / u), e[t + 1] = Math.round((a * i + c * m * (1 - i)) / u), e[t + 2] = Math.round((r * i + l * m * (1 - i)) / u), e[t + 3] = Math.round(u * 255));
}
function Fe(e, t, n) {
  if (J(e)) return null;
  const a = t.get(e);
  if (a) return a;
  if (lt(e)) {
    const r = t.get(e.toLowerCase());
    if (r) return r;
    let s = n.get(e);
    return s || (s = Z(e), n.set(e, s)), s;
  }
  return null;
}
function yt(e, t, n, a, r, s, o, i) {
  if (!a.visible || r.opacity <= 1e-3) return;
  const f = ye(a, i), { gw: c, gh: l } = q(f);
  if (c === 0 || l === 0) return;
  const m = i.pixelScale, u = i.padPx, d = r.mat, g = /* @__PURE__ */ new Map(), p = r.opacity;
  if (Math.abs(d[0] - 1) < 1e-5 && Math.abs(d[1]) < 1e-5 && Math.abs(d[2]) < 1e-5 && Math.abs(d[3] - 1) < 1e-5) {
    const S = u + d[4] * m, I = u + d[5] * m;
    for (let T = 0; T < l; T++) {
      const N = a.flipY ? l - 1 - T : T, w = Math.max(0, Math.ceil(I + T * m - 0.5)), Y = Math.min(n, Math.ceil(I + (T + 1) * m - 0.5));
      if (!(w >= Y))
        for (let L = 0; L < c; L++) {
          const z = a.flipX ? c - 1 - L : L, U = Fe(V(f, N, z), s, g);
          if (!U || U[3] === 0) continue;
          const C = Math.max(0, Math.ceil(S + L * m - 0.5)), E = Math.min(t, Math.ceil(S + (L + 1) * m - 0.5));
          if (C >= E) continue;
          const $ = Math.round(U[3] * p);
          if (!($ <= 0)) {
            C < o.minX && (o.minX = C), E - 1 > o.maxX && (o.maxX = E - 1), w < o.minY && (o.minY = w), Y - 1 > o.maxY && (o.maxY = Y - 1), o.empty = !1;
            for (let F = w; F < Y; F++) {
              let D = (F * t + C) * 4;
              for (let B = C; B < E; B++)
                Le(e, D, U[0], U[1], U[2], $, a.blendMode), D += 4;
            }
          }
        }
    }
    return;
  }
  const k = r.inv;
  if (!k) return;
  const W = [
    [0, 0],
    [c, 0],
    [0, l],
    [c, l]
  ];
  let h = t, x = -1, b = n, M = -1;
  for (const [S, I] of W) {
    const T = d[0] * S + d[2] * I + d[4], N = d[1] * S + d[3] * I + d[5], w = u + T * m, Y = u + N * m;
    w < h && (h = w), w > x && (x = w), Y < b && (b = Y), Y > M && (M = Y);
  }
  const R = G(Math.floor(h) - 1, 0, t - 1), y = G(Math.ceil(x) + 1, 0, t - 1), A = G(Math.floor(b) - 1, 0, n - 1), H = G(Math.ceil(M) + 1, 0, n - 1);
  if (R > y || A > H) return;
  const O = (S, I) => {
    const T = (S - u) / m, N = (I - u) / m, w = k[0] * T + k[2] * N + k[4], Y = k[1] * T + k[3] * N + k[5];
    if (w < 0 || w >= c || Y < 0 || Y >= l) return ".";
    const L = a.flipX ? c - 1 - Math.floor(w) : Math.floor(w), z = a.flipY ? l - 1 - Math.floor(Y) : Math.floor(Y);
    return V(f, z, L);
  }, v = i.rotQuality === "smooth2x";
  for (let S = A; S <= H; S++)
    for (let I = R; I <= y; I++) {
      let T = ".";
      if (v) {
        const Y = O(I + 0.25, S + 0.25), L = O(I + 0.75, S + 0.25), z = O(I + 0.25, S + 0.75), U = O(I + 0.75, S + 0.75), C = [Y, L, z, U];
        let E = 0, $ = 0;
        for (let F = 0; F < 4; F++) {
          const D = C[F];
          if (J(D)) continue;
          E++;
          let B = 1;
          for (let j = F + 1; j < 4; j++)
            C[j] === D && B++;
          B > $ && ($ = B, T = D);
        }
        E < 2 && (T = ".");
      } else
        T = O(I + 0.5, S + 0.5);
      const N = Fe(T, s, g);
      if (!N || N[3] === 0) continue;
      const w = Math.round(N[3] * p);
      w <= 0 || (I < o.minX && (o.minX = I), I > o.maxX && (o.maxX = I), S < o.minY && (o.minY = S), S > o.maxY && (o.maxY = S), o.empty = !1, Le(e, (S * t + I) * 4, N[0], N[1], N[2], w, a.blendMode));
    }
}
function Kt(e, t, n = 0.2) {
  if (t === "none") return 0;
  const a = G(_(n, 0.2), 0.02, 1);
  return t === "cq02" || t === "selout" ? Math.max(1, Math.round(e * a)) : t === "px1" ? Math.max(1, Math.round(e)) : t === "rim" ? Math.max(1, Math.round(e * 0.35)) : 1;
}
function At(e, t, n, a, r, s) {
  if (r.mode === "none") return;
  const o = Kt(a, r.mode, r.ratio ?? 0.2);
  if (o <= 0) return;
  const i = r.bbox;
  if (i && (i.empty || i.minX > i.maxX)) return;
  const f = t * n, c = s && s.alpha.length >= f ? s.alpha : new Uint8Array(f), l = s && s.tmp.length >= f ? s.tmp : new Uint8Array(f), m = s && s.dil.length >= f ? s.dil : new Uint8Array(f), u = i ? Math.max(0, i.minX - o) : 0, d = i ? Math.min(t - 1, i.maxX + o) : t - 1, g = i ? Math.max(0, i.minY - o) : 0, p = i ? Math.min(n - 1, i.maxY + o) : n - 1, K = Math.max(0, u - o), k = Math.min(t - 1, d + o), W = Math.max(0, g - o), h = Math.min(n - 1, p + o);
  for (let A = W; A <= h; A++) {
    const H = A * t;
    for (let O = K; O <= k; O++) {
      const v = H + O;
      c[v] = (e[v * 4 + 3] ?? 0) > 128 ? 1 : 0, l[v] = 0, m[v] = 0;
    }
  }
  for (let A = g; A <= p; A++) {
    const H = A * t;
    let O = 0;
    const v = Math.max(0, u - o), S = Math.min(t - 1, u + o);
    for (let I = v; I <= S; I++) O += c[H + I] ?? 0;
    for (let I = u; I <= d; I++) {
      l[H + I] = O > 0 ? 1 : 0;
      const T = I + o + 1, N = I - o;
      T < t && (O += c[H + T] ?? 0), N >= 0 && (O -= c[H + N] ?? 0);
    }
  }
  for (let A = u; A <= d; A++) {
    let H = 0;
    const O = Math.max(0, g - o), v = Math.min(n - 1, g + o);
    for (let S = O; S <= v; S++) H += l[S * t + A] ?? 0;
    for (let S = g; S <= p; S++) {
      m[S * t + A] = H > 0 ? 1 : 0;
      const I = S + o + 1, T = S - o;
      I < n && (H += l[I * t + A] ?? 0), T >= 0 && (H -= l[T * t + A] ?? 0);
    }
  }
  const x = typeof r.outlineColor == "string" ? Z(r.outlineColor) : r.outlineColor ?? (r.mode === "rim" ? [236, 239, 233, 255] : [10, 10, 14, 255]);
  let b = t, M = -1, R = n, y = -1;
  if (r.mode === "selout") {
    const A = G(_(r.seloutHueShift, 0), 0, 1), H = 0.42 - A * 0.1, O = 0.42 - A * 0.05, v = 0.45 + A * 0.14, S = Math.round(A * 14), I = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1]
    ];
    for (let T = g; T <= p; T++) {
      const N = T * t;
      for (let w = u; w <= d; w++) {
        const Y = N + w;
        if (!m[Y] || c[Y]) continue;
        let L = 0, z = 0, U = 0, C = 0;
        for (const [$, F] of I) {
          const D = w + $ * o, B = T + F * o;
          if (D >= 0 && D < t && B >= 0 && B < n) {
            const j = B * t + D;
            c[j] && (L += e[j * 4] ?? 0, z += e[j * 4 + 1] ?? 0, U += e[j * 4 + 2] ?? 0, C++);
          }
        }
        if (C === 0) {
          const $ = Math.max(1, o >> 1);
          for (const [F, D] of I) {
            const B = w + F * $, j = T + D * $;
            if (B >= 0 && B < t && j >= 0 && j < n) {
              const Q = j * t + B;
              c[Q] && (L += e[Q * 4] ?? 0, z += e[Q * 4 + 1] ?? 0, U += e[Q * 4 + 2] ?? 0, C++);
            }
          }
        }
        const E = Y * 4;
        C > 0 ? (e[E] = G(Math.round(L / C * H), 0, 255), e[E + 1] = G(Math.round(z / C * O), 0, 255), e[E + 2] = G(Math.round(U / C * v) + S, 0, 255), e[E + 3] = 255) : (e[E] = 16, e[E + 1] = 16, e[E + 2] = 22, e[E + 3] = 255), w < b && (b = w), w > M && (M = w), T < R && (R = T), T > y && (y = T);
      }
    }
  } else
    for (let A = g; A <= p; A++) {
      const H = A * t;
      for (let O = u; O <= d; O++) {
        const v = H + O;
        if (m[v] && !c[v]) {
          const S = v * 4;
          e[S] = x[0], e[S + 1] = x[1], e[S + 2] = x[2], e[S + 3] = x[3], O < b && (b = O), O > M && (M = O), A < R && (R = A), A > y && (y = A);
        }
      }
    }
  i && b <= M && (b < i.minX && (i.minX = b), M > i.maxX && (i.maxX = M), R < i.minY && (i.minY = R), y > i.maxY && (i.maxY = y), i.empty = !1);
}
function xt(e, t) {
  const n = G(e, 0, 1);
  switch (t) {
    case "easeInQuad":
      return n * n;
    case "easeOutQuad":
      return 1 - (1 - n) * (1 - n);
    case "easeInOutQuad":
      return n < 0.5 ? 2 * n * n : 1 - Math.pow(-2 * n + 2, 2) / 2;
    case "easeOutCubic":
      return 1 - Math.pow(1 - n, 3);
    case "easeOutExpo":
      return n >= 1 ? 1 : 1 - Math.pow(2, -10 * n);
    case "sinPulse":
      return Math.sin(n * Math.PI);
    default:
      return n;
  }
}
function Gn(e, t, n = "idle") {
  if (!n || n === "none") return e;
  const a = Number.isFinite(t) ? t : 0, r = Math.sin(a * 3.4), s = Math.sin(a * 1.7), o = e.layers.map((i) => {
    const f = { ...i };
    if (i.rigAnim && typeof i.rigAnim == "object") {
      const l = i.rigAnim, m = _(l.phase, 0);
      if (l.bobY && (f.y = _(i.y, 0) + Math.sin(a * _(l.bobFreq, 3.4) + m) * _(l.bobY, 0)), l.bobX && (f.x = _(i.x, 0) + Math.sin(a * _(l.bobXFreq, 1.7) + m) * _(l.bobX, 0)), l.swayAngle && (f.angle = _(i.angle, 0) + Math.sin(a * _(l.swayFreq, 1.7) + m) * _(l.swayAngle, 0)), l.scalePulse) {
        const u = 1 + Math.sin(a * _(l.pulseFreq, 3.4) + m) * _(l.scalePulse, 0);
        f.scaleX = _(i.scaleX, 1) * u, f.scaleY = _(i.scaleY, 1) * u;
      }
      return f;
    }
    const c = ht(i);
    return c === "static" || (n === "idle" ? c === "head" ? (f.y = _(i.y, 0) + r * 0.14, f.angle = _(i.angle, 0) + s * 1.6) : c === "wing_l" ? (f.angle = _(i.angle, 0) + r * 2.4, f.y = _(i.y, 0) + r * 0.1) : c === "wing_r" ? (f.angle = _(i.angle, 0) - r * 2.4, f.y = _(i.y, 0) + r * 0.1) : c === "arm" || c === "weapon" ? (f.y = _(i.y, 0) + r * 0.12, f.angle = _(i.angle, 0) + s * 2.2) : c === "cape" || c === "hair" || c === "accessory" ? (f.angle = _(i.angle, 0) + Math.sin(a * 2.4 - 0.6) * 2.8, f.y = _(i.y, 0) + r * 0.1) : c === "prop" ? f.y = _(i.y, 0) + r * 0.16 : c !== "leg" && (f.y = _(i.y, 0) + r * 0.08) : n === "float" && (f.y = _(i.y, 0) + r * 0.45, c === "head" ? f.angle = _(i.angle, 0) + s * 2 : (c === "cape" || c === "hair") && (f.angle = _(i.angle, 0) + Math.sin(a * 3.4 - 0.8) * 4))), f;
  });
  return { ...e, layers: o };
}
function Tn(e, t) {
  const n = G(_(t, 0), 0, 1), a = e.layers.map((r) => {
    const s = r.anim ?? (r.parentId ? void 0 : e.anim);
    if (!s) return r;
    const o = xt(n, s.ease ?? "easeOutCubic"), i = { ...r };
    if (s.dx !== void 0 && (i.x = _(r.x, 0) + _(s.dx, 0) * o), s.dy !== void 0 && (i.y = _(r.y, 0) + _(s.dy, 0) * o), s.angleFrom !== void 0 || s.angleTo !== void 0) {
      const c = _(s.angleFrom, _(r.angle, 0)), l = _(s.angleTo, c);
      i.angle = c + (l - c) * o;
    }
    if (s.scaleFrom !== void 0 || s.scaleTo !== void 0) {
      const c = _(s.scaleFrom, 1), l = _(s.scaleTo, c), m = c + (l - c) * o;
      i.scaleX = _(r.scaleX, 1) * m, i.scaleY = _(r.scaleY, 1) * m;
    }
    let f = _(r.opacity, 1);
    if (s.alphaFrom !== void 0 || s.alphaTo !== void 0) {
      const c = _(s.alphaFrom, 1), l = _(s.alphaTo, c);
      f *= c + (l - c) * o;
    }
    return s.fadeOutAfter !== void 0 && n > s.fadeOutAfter && s.fadeOutAfter < 1 && (f *= G(1 - (n - s.fadeOutAfter) / (1 - s.fadeOutAfter), 0, 1)), i.opacity = G(f, 0, 1), i;
  });
  return { ...e, layers: a };
}
function Mt(e, t) {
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
function Nn(e) {
  const t = (e == null ? void 0 : e.lutCacheSize) ?? 32, n = (e == null ? void 0 : e.frameCacheSize) ?? 24, a = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  let s = new Uint8ClampedArray(0), o = new Uint8Array(0), i = new Uint8Array(0), f = new Uint8Array(0);
  const c = (l, m) => {
    const u = Mt(l, m), d = a.get(u);
    if (d)
      return a.delete(u), a.set(u, d), d;
    const g = ut(l, m);
    if (a.set(u, g), a.size > t) {
      const p = a.keys().next().value;
      p !== void 0 && a.delete(p);
    }
    return g;
  };
  return {
    renderToBuffer(l, m) {
      const u = m ?? {};
      if (u.cacheKey) {
        const S = r.get(u.cacheKey);
        if (S)
          return r.delete(u.cacheKey), r.set(u.cacheKey, S), { ...S, cacheHit: !0 };
      }
      const d = Math.max(1, Number(u.pixelScale) || 30), g = Math.max(0, Math.round(Number(u.padPx) || 0)), p = u.outlineMode ?? l.outlineMode, K = u.outlineRatio ?? l.outlineRatio, k = u.snapToPixelGrid !== void 0 ? !!u.snapToPixelGrid : p === "none";
      let W, h, x, b;
      if (u.isolatedLayerId) {
        const S = l.layers.find((w) => w.id === u.isolatedLayerId), I = S ? ye(S, u) : [], { gw: T, gh: N } = q(I);
        if (W = Math.max(1, (T + 2) * d + g * 2), h = Math.max(1, (N + 2) * d + g * 2), x = S ? [S] : [], b = /* @__PURE__ */ new Map(), S) {
          const w = [1, 0, 0, 1, 1, 1];
          b.set(S.id, {
            mat: w,
            inv: [1, 0, 0, 1, -1, -1],
            opacity: G(S.opacity, 0, 1)
          });
        }
      } else
        W = Math.max(1, Math.round(l.stageW * d) + g * 2), h = Math.max(1, Math.round(l.stageH * d) + g * 2), x = bt(l.layers), b = Re(l, {
          ...u.frameIndex !== void 0 ? { frameIndex: u.frameIndex } : {},
          ...u.progress !== void 0 ? { progress: u.progress } : {},
          ...u.timeSec !== void 0 ? { timeSec: u.timeSec } : {},
          snapToPixelGrid: k
        });
      const M = W * h * 4, R = W * h;
      s.length < M && (s = new Uint8ClampedArray(M)), o.length < R && (o = new Uint8Array(R)), i.length < R && (i = new Uint8Array(R)), f.length < R && (f = new Uint8Array(R));
      const y = s.subarray(0, M);
      y.fill(0);
      const A = { minX: W, minY: h, maxX: -1, maxY: -1, empty: !0 }, H = [], O = (S) => {
        const I = b.get(S.id);
        if (!I) return;
        const T = S.paletteOverride || u.paletteOverride ? { ...S.paletteOverride ?? {}, ...u.paletteOverride ?? {} } : null, N = c(l.palette, T);
        yt(y, W, h, S, I, N, A, {
          pixelScale: d,
          padPx: g,
          rotQuality: u.rotQuality ?? "nearest",
          ...u.frameIndex !== void 0 ? { frameIndex: u.frameIndex } : {},
          ...u.progress !== void 0 ? { progress: u.progress } : {},
          ...u.timeSec !== void 0 ? { timeSec: u.timeSec } : {}
        });
      };
      for (const S of x)
        S.skipOutline ? H.push(S) : O(S);
      p !== "none" && !A.empty && At(
        y,
        W,
        h,
        d,
        {
          mode: p,
          ratio: K,
          ...u.outlineColor ? { outlineColor: u.outlineColor } : {},
          ...u.seloutHueShift !== void 0 ? { seloutHueShift: u.seloutHueShift } : {},
          bbox: A
        },
        { alpha: o, tmp: i, dil: f }
      );
      for (const S of H) O(S);
      const v = {
        width: W,
        height: h,
        data: u.cacheKey ? new Uint8ClampedArray(y) : y,
        bbox: A,
        cacheHit: !1
      };
      if (u.cacheKey && (r.set(u.cacheKey, v), r.size > n)) {
        const S = r.keys().next().value;
        S !== void 0 && r.delete(S);
      }
      return v;
    },
    clearCache() {
      a.clear(), r.clear();
    },
    dispose() {
      a.clear(), r.clear(), s = new Uint8ClampedArray(0), o = new Uint8Array(0), i = new Uint8Array(0), f = new Uint8Array(0);
    }
  };
}
function kt(e) {
  const t = (n) => n.map((a) => typeof a == "string" ? a.split("") : [...a]);
  return e.grid = t(e.grid), Array.isArray(e.frames) && (e.frames = e.frames.map((n) => t(n))), e;
}
function ze(e, t, n, a, r, s) {
  const o = r !== void 0 && Array.isArray(e.frames) && e.frames[r] ? e.frames[r] : e.grid, { gw: i, gh: f } = q(o);
  if (n < 0 || n >= f || t < 0 || t >= i) return !1;
  const c = J(a) ? "." : a;
  if (c.length > 1 && typeof o[0] == "string" && (s == null ? void 0 : s.autoUpgrade) !== !1)
    return kt(e), ze(e, t, n, c, r, { autoUpgrade: !1 });
  const l = o[n];
  if (typeof l == "string") {
    const m = l.length < i ? l.padEnd(i, ".") : l;
    o[n] = m.slice(0, t) + c.charAt(0) + m.slice(t + 1);
  } else if (Array.isArray(l)) {
    for (; l.length < i; ) l.push(".");
    l[t] = c;
  }
  return r === 0 && Array.isArray(e.frames) && e.frames[0] && (e.grid = e.frames[0]), !0;
}
function St(e, t) {
  const n = Math.max(0, Math.round(_(t == null ? void 0 : t.pad, 0))), a = ue(e), { gw: r, gh: s } = q(a), o = Array.isArray(a[0]);
  let i = r, f = s, c = -1, l = -1;
  for (let g = 0; g < s; g++)
    for (let p = 0; p < r; p++)
      J(V(a, g, p)) || (p < i && (i = p), p > c && (c = p), g < f && (f = g), g > l && (l = g));
  if (c < i || l < f)
    return {
      grid: o ? [["."]] : ["."],
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1,
      empty: !0
    };
  const m = c - i + 1 + n * 2, u = l - f + 1 + n * 2;
  if (o) {
    const g = [];
    for (let p = 0; p < u; p++) {
      const K = f + (p - n), k = new Array(m);
      for (let W = 0; W < m; W++) {
        const h = i + (W - n);
        k[W] = K >= f && K <= l && h >= i && h <= c ? V(a, K, h) : ".";
      }
      g.push(k);
    }
    return {
      grid: g,
      offsetX: i - n,
      offsetY: f - n,
      width: m,
      height: u,
      empty: !1
    };
  }
  const d = [];
  for (let g = 0; g < u; g++) {
    const p = f + (g - n);
    let K = "";
    for (let k = 0; k < m; k++) {
      const W = i + (k - n);
      K += p >= f && p <= l && W >= i && W <= c && V(a, p, W).charAt(0) || ".";
    }
    d.push(K);
  }
  return {
    grid: d,
    offsetX: i - n,
    offsetY: f - n,
    width: m,
    height: u,
    empty: !1
  };
}
function _t(e, t, n, a) {
  const r = (a == null ? void 0 : a.frameIndex) !== void 0 && Array.isArray(e.frames) && e.frames[a.frameIndex] ? e.frames[a.frameIndex] : e.grid, { gw: s, gh: o } = q(r), i = new Uint8Array(s * o), f = [], c = { minX: s, minY: o, maxX: -1, maxY: -1 };
  if (t < 0 || t >= s || n < 0 || n >= o)
    return { coords: f, mask: i, width: s, height: o, bounds: c };
  const l = V(r, n, t);
  if (J(l)) return { coords: f, mask: i, width: s, height: o, bounds: c };
  const m = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1]
  ], u = [[t, n]];
  for (; u.length > 0; ) {
    const d = u.pop(), g = d[0], p = d[1];
    if (g < 0 || g >= s || p < 0 || p >= o) continue;
    const K = p * s + g;
    if (i[K]) continue;
    const k = V(r, p, g);
    if (!J(k)) {
      i[K] = 1, f.push([g, p]), g < c.minX && (c.minX = g), g > c.maxX && (c.maxX = g), p < c.minY && (c.minY = p), p > c.maxY && (c.maxY = p);
      for (const [W, h] of m) u.push([g + W, p + h]);
    }
  }
  return { coords: f, mask: i, width: s, height: o, bounds: c };
}
function wt(e, t, n) {
  const a = (n == null ? void 0 : n.frameIndex) !== void 0 && Array.isArray(e.frames) && e.frames[n.frameIndex] ? e.frames[n.frameIndex] : e.grid, r = ue(a), { gw: s, gh: o } = q(r);
  if (s === 0 || o === 0) return null;
  const i = Array.isArray(r[0]), f = new Uint8Array(s * o);
  if (t instanceof Uint8Array) {
    const b = Math.min(f.length, t.length);
    for (let M = 0; M < b; M++) f[M] = t[M] ? 1 : 0;
  } else
    for (const b of t) {
      const M = b[0], R = b[1];
      M >= 0 && M < s && R >= 0 && R < o && (f[R * s + M] = 1);
    }
  let c = s, l = -1, m = o, u = -1;
  for (let b = 0; b < o; b++)
    for (let M = 0; M < s; M++)
      f[b * s + M] && V(r, b, M) !== "." && (M < c && (c = M), M > l && (l = M), b < m && (m = b), b > u && (u = b));
  if (l < c || u < m) return null;
  const d = l - c + 1, g = u - m + 1;
  if ((n == null ? void 0 : n.eraseFromSource) === !0)
    for (let b = 0; b < o; b++)
      for (let M = 0; M < s; M++)
        f[b * s + M] && ze(e, M, b, ".", n == null ? void 0 : n.frameIndex);
  let K;
  if (i) {
    const b = [];
    for (let M = m; M <= u; M++) {
      const R = new Array(d);
      for (let y = c; y <= l; y++)
        R[y - c] = f[M * s + y] ? V(r, M, y) : ".";
      b.push(R);
    }
    K = b;
  } else {
    const b = [];
    for (let M = m; M <= u; M++) {
      let R = "";
      for (let y = c; y <= l; y++)
        R += f[M * s + y] && V(r, M, y).charAt(0) || ".";
      b.push(R);
    }
    K = b;
  }
  const k = (n == null ? void 0 : n.parentId) !== void 0 ? n.parentId : e.id || null, W = !!(k && k === e.id), h = e.flipX ? s - c - d : c, x = e.flipY ? o - m - g : m;
  return {
    id: (n == null ? void 0 : n.id) || `${e.id || "layer"}_part`,
    name: (n == null ? void 0 : n.name) || "提取部件",
    parentId: k || null,
    x: W ? h : _(e.x, 0) + h,
    y: W ? x : _(e.y, 0) + x,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: G(_(n == null ? void 0 : n.pivotX, 0.5), 0, 1),
    pivotY: G(_(n == null ? void 0 : n.pivotY, 0.5), 0, 1),
    flipX: e.flipX,
    flipY: e.flipY,
    opacity: 1,
    visible: !0,
    locked: !1,
    blendMode: (n == null ? void 0 : n.blendMode) ?? e.blendMode ?? "normal",
    skipOutline: (n == null ? void 0 : n.skipOutline) !== void 0 ? !!n.skipOutline : !1,
    grid: K,
    ...n != null && n.boneRole && be.has(n.boneRole) ? { boneRole: n.boneRole } : {},
    ...(n == null ? void 0 : n.spring) !== void 0 ? { spring: n.spring } : {}
  };
}
function Yn(e, t) {
  const n = (t == null ? void 0 : t.frameIndex) !== void 0 && Array.isArray(e.frames) && e.frames[t.frameIndex] ? e.frames[t.frameIndex] : e.grid, a = ue(n), { gw: r, gh: s } = q(a);
  if (r === 0 || s === 0) return [];
  const o = Math.max(1, Math.round(_(t == null ? void 0 : t.minPixels, 1))), i = new Uint8Array(r * s), f = [];
  let c = 0;
  for (let l = 0; l < s; l++)
    for (let m = 0; m < r; m++) {
      const u = l * r + m;
      if (i[u] || V(a, l, m) === ".") continue;
      const d = _t({ grid: a }, m, l, {});
      for (const [k, W] of d.coords) i[W * r + k] = 1;
      if (d.coords.length < o) continue;
      const g = `${e.id || "part"}_${c++}`, p = `${e.name || e.id || "部件"} #${c}`, K = wt(e, d.coords, {
        id: g,
        name: p,
        parentId: (t == null ? void 0 : t.parentId) !== void 0 ? t.parentId : e.parentId ?? null,
        eraseFromSource: !1,
        ...(t == null ? void 0 : t.frameIndex) !== void 0 ? { frameIndex: t.frameIndex } : {}
      });
      K && f.push(K);
    }
  return f;
}
function Wt(e, t) {
  const n = Re(e, t);
  let a = 1 / 0, r = 1 / 0, s = -1 / 0, o = -1 / 0;
  for (const i of e.layers) {
    if (!i || i.visible === !1) continue;
    const f = ye(i, t), { gw: c, gh: l } = q(f);
    if (c === 0 || l === 0) continue;
    const m = n.get(i.id);
    if (!m) continue;
    let u = 0, d = c - 1, g = 0, p = l - 1;
    {
      u = c, d = -1, g = l, p = -1;
      for (let W = 0; W < l; W++)
        for (let h = 0; h < c; h++)
          if (!J(V(f, W, h))) {
            const x = i.flipX ? c - 1 - h : h, b = i.flipY ? l - 1 - W : W;
            x < u && (u = x), x > d && (d = x), b < g && (g = b), b > p && (p = b);
          }
      if (d < u || p < g) continue;
    }
    const K = m.mat, k = [
      [u, g],
      [d + 1, g],
      [u, p + 1],
      [d + 1, p + 1]
    ];
    for (const [W, h] of k) {
      const x = K[0] * W + K[2] * h + K[4], b = K[1] * W + K[3] * h + K[5];
      x < a && (a = x), x > s && (s = x), b < r && (r = b), b > o && (o = b);
    }
  }
  return !Number.isFinite(a) || !Number.isFinite(s) ? { minX: 0, minY: 0, maxX: 0, maxY: 0, width: 0, height: 0, empty: !0 } : { minX: a, minY: r, maxX: s, maxY: o, width: s - a, height: o - r, empty: !1 };
}
function vt(e, t) {
  const n = t != null && t.mutate ? e : $e(e), a = Wt(n);
  if (a.empty) return n;
  const r = Math.max(1, Math.round(_(t == null ? void 0 : t.minW, 32))), s = Math.max(1, Math.round(_(t == null ? void 0 : t.minH, 32))), o = Math.max(0, Math.round(_(t == null ? void 0 : t.padX, 2))), i = Math.max(0, Math.round(_(t == null ? void 0 : t.padTop, 2))), f = Math.max(0, Math.round(_(t == null ? void 0 : t.padBottom, 2)));
  n.stageW = Math.max(r, Math.ceil(a.width) + o * 2), n.stageH = Math.max(s, Math.ceil(a.height) + i + f);
  const c = (t == null ? void 0 : t.alignY) ?? "bottom", l = Math.round((n.stageW - a.width) * 0.5 - a.minX), m = Math.round(c === "center" ? (n.stageH - a.height) * 0.5 - a.minY : n.stageH - f - a.maxY);
  for (const u of n.layers)
    u && !u.parentId && (u.x = Number((_(u.x, 0) + l).toFixed(3)), u.y = Number((_(u.y, 0) + m).toFixed(3)));
  return n;
}
function Ht(e, t, n, a) {
  const r = G(Math.round(_(e, 16)), 1, 128), s = G(Math.round(_(t, 16)), 1, 128), o = !!(a != null && a.mirrorX), i = !!(a != null && a.matrix), f = Array.from({ length: s }, () => new Array(r).fill(".")), c = (h, x, b) => {
    x < 0 || x >= s || h < 0 || h >= r || (f[x][h] = J(b) ? "." : b);
  }, l = (h, x, b, M) => {
    const R = Math.round(h), y = Math.round(x);
    c(R, y, b), M && c(r - 1 - R, y, b);
  }, m = (h, x, b, M, R) => {
    const y = G(Math.round(_(b, 1)), 1, 6);
    if (y <= 1) {
      l(h, x, M, R);
      return;
    }
    const A = Math.round(h), H = Math.round(x), O = -Math.floor((y - 1) / 2), v = Math.ceil((y - 1) / 2), S = Math.max(Math.abs(O), Math.abs(v));
    for (let I = O; I <= v; I++)
      for (let T = O; T <= v; T++)
        y >= 3 && Math.abs(T) === S && Math.abs(I) === S || l(A + T, H + I, M, R);
  }, u = (h, x, b, M, R) => {
    let y = Math.round(h), A = Math.round(x);
    const H = Math.round(b), O = Math.round(M), v = Math.abs(H - y), S = y < H ? 1 : -1, I = -Math.abs(O - A), T = A < O ? 1 : -1;
    let N = v + I, w = 0;
    for (; w++ < 4096 && (c(y, A, R), !(y === H && A === O)); ) {
      const Y = 2 * N;
      Y >= I && (N += I, y += S), Y <= v && (N += v, A += T);
    }
  }, d = (h, x, b, M, R, y, A) => {
    const H = G(Math.round(_(R, 1)), 1, 6);
    if (H <= 1) {
      u(h, x, b, M, y), A && u(r - 1 - h, x, r - 1 - b, M, y);
      return;
    }
    const O = G(Math.ceil(Math.hypot(b - h, M - x) * 1.5), 1, 256);
    for (let v = 0; v <= O; v++) {
      const S = v / O;
      m(h + (b - h) * S, x + (M - x) * S, H, y, A);
    }
  }, g = (h, x, b, M, R, y) => {
    const A = Math.round(Math.min(h, b)), H = Math.round(Math.max(h, b)), O = Math.round(Math.min(x, M)), v = Math.round(Math.max(x, M)), S = Math.max(0, A), I = Math.min(r - 1, H), T = Math.max(0, O), N = Math.min(s - 1, v);
    if (!(S > I || T > N))
      for (let w = T; w <= N; w++)
        for (let Y = S; Y <= I; Y++)
          !y && w > O && w < v && Y > A && Y < H || c(Y, w, R);
  }, p = (h, x, b, M, R, y) => {
    const A = Math.max(r, s) * 2, H = G(Math.abs(_(b, 1)), 0.5, A), O = G(Math.abs(_(M, 1)), 0.5, A), v = Math.max(0, Math.floor(h - H)), S = Math.min(r - 1, Math.ceil(h + H)), I = Math.max(0, Math.floor(x - O)), T = Math.min(s - 1, Math.ceil(x + O));
    if (v > S || I > T) return;
    const N = 1 / (H * H), w = 1 / (O * O), Y = Math.max(0, H - 1), L = Math.max(0, O - 1), z = Y > 0 ? 1 / (Y * Y) : 0, U = L > 0 ? 1 / (L * L) : 0;
    for (let C = I; C <= T; C++) {
      const E = C - x;
      for (let $ = v; $ <= S; $++) {
        const F = $ - h;
        F * F * N + E * E * w > 1 + 1e-6 || !y && Y > 0 && L > 0 && F * F * z + E * E * U < 1 - 1e-6 || c($, C, R);
      }
    }
  }, K = (h) => {
    if (!Array.isArray(h)) return [];
    const x = [], b = Math.min(h.length, 64);
    for (let M = 0; M < b; M++) {
      const R = h[M];
      R && ("x" in R ? x.push([_(R.x, 0), _(R.y, 0)]) : x.push([_(R[0], 0), _(R[1], 0)]));
    }
    return x;
  }, k = (h, x, b, M) => {
    if (h.length < 2) return;
    let R = 0;
    if (x && h.length >= 3) {
      let y = s, A = -1;
      for (const [, v] of h)
        v < y && (y = v), v > A && (A = v);
      const H = Math.max(0, Math.floor(y)), O = Math.min(s - 1, Math.ceil(A));
      for (let v = H; v <= O; v++) {
        const S = v + 0.5, I = [];
        for (let T = 0, N = h.length - 1; T < h.length; N = T++) {
          const w = h[T][0], Y = h[T][1], L = h[N][0], z = h[N][1];
          Y > S != z > S && I.push(w + (S - Y) * (L - w) / (z - Y));
        }
        I.sort((T, N) => T - N);
        for (let T = 0; T + 1 < I.length; T += 2) {
          const N = Math.max(0, Math.ceil(I[T] - 0.5)), w = Math.min(r - 1, Math.floor(I[T + 1] - 0.5));
          for (let Y = N; Y <= w; Y++)
            l(Y, v, b, M), R++;
        }
      }
    }
    if (!x || h.length < 3 || R === 0)
      for (let y = 0; y < h.length; y++) {
        const A = h[y], H = h[(y + 1) % h.length];
        if (!x && y === h.length - 1 && h.length === 2) break;
        d(A[0], A[1], H[0], H[1], 1, b, M);
      }
  }, W = Array.isArray(n) ? n.slice(0, 128) : [];
  for (const h of W) {
    if (!h || typeof h != "object") continue;
    let x = String(h.op || "").toLowerCase().trim(), b = h.color !== void 0 ? String(h.color) : h.c !== void 0 ? String(h.c) : "A";
    (h.erase === !0 || b === "erase" || x === "cut" || x === "carve") && (b = ".", (x === "cut" || x === "carve") && (Array.isArray(h.pts) || Array.isArray(h.points) ? x = "poly" : (h.angle !== void 0 || h.deg !== void 0) && (h.rx !== void 0 || h.ry !== void 0 || h.r !== void 0) ? x = "rotellipse" : h.rx !== void 0 || h.ry !== void 0 || h.r !== void 0 ? x = "ellipse" : h.x1 !== void 0 || h.x2 !== void 0 ? x = "line" : x = "rect")), !i && b.length > 1 && (b = b.trim().charAt(0) || ".");
    const M = h.mirrorX !== void 0 ? !!h.mirrorX : o, R = h.thickness !== void 0 ? h.thickness : h.width !== void 0 ? h.width : x === "thickline" ? 2 : 1;
    if (x === "pixel" || x === "dot")
      l(_(h.x, 0), _(h.y, 0), b, M);
    else if (x === "line" || x === "thickline") {
      const y = h.x2 !== void 0 || h.y2 !== void 0, A = _(y ? h.x1 : h.x0 ?? h.x, 0), H = _(y ? h.y1 : h.y0 ?? h.y, 0), O = _(y ? h.x2 : h.x1, 0), v = _(y ? h.y2 : h.y1, 0);
      d(A, H, O, v, R, b, M);
    } else if (x === "rect") {
      const y = _(h.x ?? h.x0, 0), A = _(h.y ?? h.y0, 0), H = G(_(h.w, 1), 1, r * 2), O = G(_(h.h, 1), 1, s * 2), v = h.filled !== !1;
      g(y, A, y + H - 1, A + O - 1, b, v), M && g(r - (y + H), A, r - 1 - y, A + O - 1, b, v);
    } else if (x === "ellipse" || x === "circle") {
      const y = _(h.cx ?? h.x, r * 0.5), A = _(h.cy ?? h.y, s * 0.5), H = _(h.rx ?? h.r, 2), O = _(h.ry ?? h.r, 2), v = h.filled !== !1;
      p(y, A, H, O, b, v), M && p(r - 1 - y, A, H, O, b, v);
    } else if (x === "rotellipse" || x === "rotated_ellipse") {
      const y = _(h.cx ?? h.x, r * 0.5), A = _(h.cy ?? h.y, s * 0.5), H = Math.max(0.5, Math.abs(_(h.rx ?? h.r, 2))), O = Math.max(0.5, Math.abs(_(h.ry ?? h.r, 2))), v = -_(h.angle ?? h.deg, 0) * Math.PI / 180, S = Math.cos(v), I = Math.sin(v), T = h.filled !== !1, N = Math.ceil(Math.max(H, O)) + 1, w = Math.max(0, Math.floor(A - N)), Y = Math.min(s - 1, Math.ceil(A + N)), L = Math.max(0, Math.floor(y - N)), z = Math.min(r - 1, Math.ceil(y + N)), U = 1 / (H * H), C = 1 / (O * O), E = Math.max(0, H - 1), $ = Math.max(0, O - 1), F = E > 0 ? 1 / (E * E) : 0, D = $ > 0 ? 1 / ($ * $) : 0;
      for (let B = w; B <= Y; B++)
        for (let j = L; j <= z; j++) {
          const Q = j - y, ae = B - A, te = Q * S - ae * I, ne = Q * I + ae * S;
          te * te * U + ne * ne * C > 1 + 1e-6 || !T && E > 0 && $ > 0 && te * te * F + ne * ne * D < 1 - 1e-6 || l(j, B, b, M);
        }
    } else if (x === "poly" || x === "polygon") {
      const y = K(h.pts ?? h.points);
      k(y, h.filled !== !1, b, M);
    } else if (x === "curve" || x === "bezier") {
      const y = K(h.pts ?? h.points), A = [];
      if (y.length >= 4) {
        const H = y[0], O = y[1], v = y[2], S = y[3], I = G(
          Math.ceil(
            (Math.hypot(O[0] - H[0], O[1] - H[1]) + Math.hypot(v[0] - O[0], v[1] - O[1]) + Math.hypot(S[0] - v[0], S[1] - v[1])) * 2
          ),
          12,
          256
        );
        for (let T = 0; T <= I; T++) {
          const N = T / I, w = 1 - N;
          A.push([
            w * w * w * H[0] + 3 * w * w * N * O[0] + 3 * w * N * N * v[0] + N * N * N * S[0],
            w * w * w * H[1] + 3 * w * w * N * O[1] + 3 * w * N * N * v[1] + N * N * N * S[1]
          ]);
        }
      } else if (y.length === 0 && h.x3 !== void 0 && h.y3 !== void 0) {
        const H = [_(h.x0, 0), _(h.y0, 0)], O = [_(h.x1, 0), _(h.y1, 0)], v = [_(h.x2, 0), _(h.y2, 0)], S = [_(h.x3, 0), _(h.y3, 0)], I = G(
          Math.ceil(
            (Math.hypot(O[0] - H[0], O[1] - H[1]) + Math.hypot(v[0] - O[0], v[1] - O[1]) + Math.hypot(S[0] - v[0], S[1] - v[1])) * 2
          ),
          12,
          256
        );
        for (let T = 0; T <= I; T++) {
          const N = T / I, w = 1 - N;
          A.push([
            w * w * w * H[0] + 3 * w * w * N * O[0] + 3 * w * N * N * v[0] + N * N * N * S[0],
            w * w * w * H[1] + 3 * w * w * N * O[1] + 3 * w * N * N * v[1] + N * N * N * S[1]
          ]);
        }
      } else {
        const H = y.length >= 3 ? y[0][0] : _(h.x0, 0), O = y.length >= 3 ? y[0][1] : _(h.y0, 0), v = y.length >= 3 ? y[1][0] : h.cx !== void 0 ? _(h.cx, 0) : h.x2 !== void 0 ? _(h.x1, 0) : (H + _(h.x1, r - 1)) * 0.5, S = y.length >= 3 ? y[1][1] : h.cy !== void 0 ? _(h.cy, 0) : h.y2 !== void 0 ? _(h.y1, 0) : (O + _(h.y1, s - 1)) * 0.5, I = y.length >= 3 ? y[2][0] : _(h.x2 ?? h.x1, r - 1), T = y.length >= 3 ? y[2][1] : _(h.y2 ?? h.y1, s - 1), N = G(
          Math.ceil((Math.hypot(v - H, S - O) + Math.hypot(I - v, T - S)) * 2),
          10,
          256
        );
        for (let w = 0; w <= N; w++) {
          const Y = w / N, L = 1 - Y;
          A.push([
            L * L * H + 2 * L * Y * v + Y * Y * I,
            L * L * O + 2 * L * Y * S + Y * Y * T
          ]);
        }
      }
      if (h.filled === !0 && A.length >= 3)
        k(A, !0, b, M);
      else
        for (let H = 0; H + 1 < A.length; H++)
          d(
            A[H][0],
            A[H][1],
            A[H + 1][0],
            A[H + 1][1],
            R,
            b,
            M
          );
    } else if (x === "diamond") {
      const y = Math.round(_(h.cx ?? h.x, r * 0.5)), A = Math.round(_(h.cy ?? h.y, s * 0.5)), H = G(Math.round(_(h.r, 2)), 1, 64), O = h.filled !== !1;
      for (let v = -H; v <= H; v++) {
        const S = H - Math.abs(v);
        if (O)
          for (let I = -S; I <= S; I++) l(y + I, A + v, b, M);
        else
          l(y - S, A + v, b, M), l(y + S, A + v, b, M);
      }
    } else if (x === "arc") {
      const y = _(h.cx ?? h.x, r * 0.5), A = _(h.cy ?? h.y, s * 0.5), H = Math.max(1, _(h.rx ?? h.r, 3)), O = Math.max(1, _(h.ry ?? h.r, 3)), v = _(h.startAngle, 0) * Math.PI / 180, S = _(h.endAngle, 180) * Math.PI / 180, I = G(Math.ceil(Math.max(H, O) * Math.abs(S - v) * 2.5), 8, 256);
      for (let T = 0; T <= I; T++) {
        const N = v + (S - v) * (T / I);
        m(y + Math.cos(N) * H, A + Math.sin(N) * O, R, b, M);
      }
    }
  }
  return i ? f : f.map((h) => h.map((x) => x.charAt(0) || ".").join(""));
}
function Xn(e, t) {
  const n = ue(e), { gw: a, gh: r } = q(n);
  if (a < 3 || r < 3) return n;
  const s = Array.isArray(n[0]), o = Array.from(
    { length: r },
    (f, c) => Array.from({ length: a }, (l, m) => V(n, c, m))
  ), i = (f, c) => f >= 0 && f < r && c >= 0 && c < a && o[f][c] !== ".";
  if ((t == null ? void 0 : t.fillPinholes) !== !1) {
    const f = [];
    for (let c = 1; c < r - 1; c++)
      for (let l = 1; l < a - 1; l++) {
        if (o[c][l] !== ".") continue;
        const m = o[c - 1][l], u = o[c + 1][l], d = o[c][l - 1], g = o[c][l + 1];
        m !== "." && m === u && m === d && m === g && f.push([c, l, m]);
      }
    for (const [c, l, m] of f) o[c][l] = m;
  }
  if ((t == null ? void 0 : t.pruneSpurs) === !0) {
    const f = [];
    for (let c = 0; c < r; c++)
      for (let l = 0; l < a; l++) {
        if (o[c][l] === ".") continue;
        const m = i(c - 1, l), u = i(c + 1, l), d = i(c, l - 1), g = i(c, l + 1);
        if ((m ? 1 : 0) + (u ? 1 : 0) + (d ? 1 : 0) + (g ? 1 : 0) === 1) {
          if (u && !i(c - 1, l - 1) && !i(c - 1, l + 1) && i(c + 1, l - 1) && i(c + 1, l + 1)) {
            let K = 0;
            for (let k = -2; k <= 2; k++) i(c + 1, l + k) && K++;
            K >= 5 && f.push([c, l]);
          } else if (m && !i(c + 1, l - 1) && !i(c + 1, l + 1) && i(c - 1, l - 1) && i(c - 1, l + 1)) {
            let K = 0;
            for (let k = -2; k <= 2; k++) i(c - 1, l + k) && K++;
            K >= 5 && f.push([c, l]);
          } else if (g && !i(c - 1, l - 1) && !i(c + 1, l - 1) && i(c - 1, l + 1) && i(c + 1, l + 1)) {
            let K = 0;
            for (let k = -2; k <= 2; k++) i(c + k, l + 1) && K++;
            K >= 5 && f.push([c, l]);
          } else if (d && !i(c - 1, l + 1) && !i(c + 1, l + 1) && i(c - 1, l - 1) && i(c + 1, l - 1)) {
            let K = 0;
            for (let k = -2; k <= 2; k++) i(c + k, l - 1) && K++;
            K >= 5 && f.push([c, l]);
          }
        }
      }
    if (f.length > 0 && f.length <= 8)
      for (const [c, l] of f) o[c][l] = ".";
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
      for (let m = 0; m < a; m++) {
        if (o[l][m] === ".") continue;
        let u = !1;
        for (const [d, g] of f)
          if (i(l + g, m + d)) {
            u = !0;
            break;
          }
        u || c.push([l, m]);
      }
    if (c.length > 0 && c.length <= 6)
      for (const [l, m] of c) o[l][m] = ".";
  }
  return s ? o : o.map((f) => f.join(""));
}
const Rt = "2.1.0-socket-contract", Me = "MVU_CUSTOM_PROC_PARTS_V2", ke = "MVU_CUSTOM_PROC_DISABLE_BUILTIN_V2", Ot = Object.freeze([
  "head",
  "torso",
  "legs",
  "hand",
  "back"
]), ge = Object.freeze({
  head: "头部/头饰",
  torso: "躯干/服饰",
  legs: "下肢/战靴",
  hand: "主手武器",
  back: "披风/背饰"
});
function ee(e) {
  return e < 0 ? 0 : e > 1 ? 1 : e;
}
function Ue(e) {
  return e === "head" || e === "torso" || e === "legs" || e === "hand" || e === "back";
}
function Ve(e) {
  return e === "normal" || e === "add" || e === "screen";
}
function de(e, t) {
  return typeof e == "string" ? t >= 0 && t < e.length ? e.charAt(t) : "" : Array.isArray(e) && t >= 0 && t < e.length ? String(e[t] ?? "") : "";
}
function It(e) {
  const t = [];
  for (let n = 0; n < e.length; n++) {
    const a = e[n];
    typeof a == "string" ? t.push(a.split("")) : Array.isArray(a) && t.push(a.map((r) => String(r ?? ".")));
  }
  return t;
}
function We(e) {
  if (!Array.isArray(e)) return 0;
  let t = 0;
  for (let n = 0; n < e.length; n++) {
    const a = e[n];
    if (a)
      for (let r = 0; r < a.length; r++) {
        const s = de(a, r);
        s && s !== "." && s !== " " && t++;
      }
  }
  return t;
}
function pe(e, t) {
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
function Je(e) {
  const t = `${String(e && e.id || "")} ${String(e && e.name || "")}`.toLowerCase();
  return /back|cloak|wing|tail|cape|scarf|banner|披风|后摆|翼|背|旗|披巾/.test(t) ? "back" : /torso|body|outfit|躯干|服饰|礼服|甲|袍|衣/.test(t) ? "torso" : /leg|boot|thigh|下肢|腿|靴/.test(t) ? "legs" : /weapon|blade|sword|staff|gun|bow|axe|spear|gauntlet|arm|gear_|武器|主手|剑|刀|杖|弓|拳套/.test(
    t
  ) ? "hand" : "head";
}
function Ee(e) {
  if (!Array.isArray(e) || !e.length) return [];
  let t = e.length, n = -1, a = 1 / 0, r = -1;
  for (let o = 0; o < e.length; o++) {
    const i = e[o];
    if (i)
      for (let f = 0; f < i.length; f++) {
        const c = de(i, f);
        c && c !== "." && c !== " " && (o < t && (t = o), o > n && (n = o), f < a && (a = f), f > r && (r = f));
      }
  }
  if (n < t || r < a) return [];
  const s = [];
  for (let o = t; o <= n; o++) {
    const i = e[o], f = new Array(r - a + 1);
    for (let c = a; c <= r; c++) {
      const l = de(i, c);
      f[c - a] = l && l !== " " ? l : ".";
    }
    s.push(f);
  }
  return s;
}
function qe(e, t) {
  const n = Array.isArray(e.baseGrid) && e.baseGrid.length > 0 ? e.baseGrid : e.grid || [], a = t || {}, r = [];
  for (let o = 0; o < n.length; o++) {
    const i = n[o], f = i ? i.length : 0, c = new Array(f);
    for (let l = 0; l < f; l++) {
      const m = de(i, l);
      if (!m || m === ".") {
        c[l] = ".";
        continue;
      }
      if (m.startsWith("#")) {
        c[l] = m;
        continue;
      }
      const u = a[m], d = typeof u == "string" ? u : u && u.hex ? u.hex : null;
      c[l] = d || ".";
    }
    r.push(c);
  }
  const s = St(r);
  return s.empty ? { grid: [], offsetX: 0, offsetY: 0 } : { grid: It(s.grid), offsetX: s.offsetX, offsetY: s.offsetY };
}
function me(e) {
  if (!e) return { l: -1, r: -1, w: 0 };
  let t = -1, n = -1, a = -1;
  for (let r = 0; r < e.length; r++) {
    const s = de(e, r);
    s && s !== "." && s !== " " ? (a < 0 && (a = r), r - a > n - t && (t = a, n = r)) : a = -1;
  }
  return { l: t, r: n, w: t >= 0 ? n - t + 1 : 0 };
}
function ie(e, t, n, a) {
  const r = Math.max(1, n), s = Math.max(1, a), o = ee(e / r), i = ee(t / s);
  return {
    pivotX: Number(o.toFixed(4)),
    pivotY: Number(i.toFixed(4)),
    attachOffsetX: Number((r * o - e).toFixed(3)),
    attachOffsetY: Number((s * i - t).toFixed(3))
  };
}
function ve(e, t) {
  const n = Math.max(1, Array.isArray(t) ? t.length : 1), a = Array.isArray(t) ? t[0] : void 0, r = Math.max(1, a ? a.length : 1);
  if (e === "torso") {
    const s = me(a), o = s.w > 0 ? (s.l + s.r + 1) * 0.5 : r * 0.5;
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
    const s = me(a);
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
    const s = Array.isArray(t) ? t[n - 1] : void 0, o = me(s), i = o.w > 0 ? (o.l + o.r + 1) * 0.5 : r * 0.5;
    return { sockets: null, ...ie(i, n, r, n), hasIntegratedLegs: !1 };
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
function Qe(e) {
  var u, d;
  const t = e.find((g) => g.slot === "torso") ?? null, n = e.find((g) => g.slot === "head") ?? null, a = e.find((g) => g.slot === "legs") ?? null;
  let r = 0, s = 0, o = 0, i = 0;
  if (t) {
    const g = t.baked, p = g.length, K = ((u = g[0]) == null ? void 0 : u.length) ?? 1;
    r = t.origWorldY, s = t.origWorldY + p - 1;
    let k = { l: 0, r: K - 1, w: 0 };
    for (let W = 0; W < Math.min(3, p); W++) {
      const h = me(g[W]);
      h.w > k.w && (k = h);
    }
    o = t.origWorldX + (k.w > 0 ? k.l : 0), i = t.origWorldX + (k.w > 0 ? k.r : K - 1);
  } else n && (r = n.origWorldY + n.baked.length, s = r + 8, o = n.origWorldX, i = n.origWorldX + (((d = n.baked[0]) == null ? void 0 : d.length) ?? 1) - 1);
  const f = Math.round((o + i + 1) * 0.5 * 2) / 2, c = r, l = Math.max(4, s - r + 1), m = Math.min(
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
    handX: m,
    handY: Number((r + l * 0.52).toFixed(2)),
    hasLegsLayer: !!a
  };
}
function Gt(e, t = "", n) {
  var m;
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
  const a = [], r = [], s = [], o = /* @__PURE__ */ new Set(), i = Re(e), f = String(e.id || t || `rig_${Date.now().toString(36)}`), c = Number(e.stageW) || 32, l = Number(e.stageH) || 32;
  for (let u = 0; u < e.layers.length; u++) {
    const d = e.layers[u];
    if (!d || !d.grid || !d.grid.length || String(d.name || "").startsWith("空锚点")) continue;
    const g = qe(d, e.palette);
    if (We(g.grid) < 2) continue;
    const p = Je(d), K = pe(p, g.grid), k = (t ? `${t.slice(0, 6)}·` : "") + (d.name || ge[p]), W = i.get(d.id), h = Number(((W ? W.mat[4] : Number(d.x) || 0) + g.offsetX).toFixed(3)), x = Number(((W ? W.mat[5] : Number(d.y) || 0) + g.offsetY).toFixed(3));
    a.push({
      layer: d,
      slot: p,
      hash: K,
      baked: g.grid,
      label: k,
      originGroup: f,
      origWorldX: h,
      origWorldY: x,
      origStageW: c,
      origStageH: l,
      origZIndex: u,
      sockets: null,
      pivotX: 0.5,
      pivotY: 0.5,
      attachOffsetX: 0,
      attachOffsetY: 0,
      hasIntegratedLegs: !1
    });
  }
  if (a.length > 0) {
    const u = Qe(a);
    for (const d of a) {
      const g = d.baked.length, p = ((m = d.baked[0]) == null ? void 0 : m.length) ?? 1, K = d.origWorldX, k = d.origWorldY;
      if (d.slot === "torso") {
        d.sockets = {
          neck: {
            x: Number((u.neckX - K).toFixed(3)),
            y: Number((u.neckY - k).toFixed(3))
          },
          back: {
            x: Number((u.backX - K).toFixed(3)),
            y: Number((u.backY - k).toFixed(3))
          },
          hand: {
            x: Number((u.handX - K).toFixed(3)),
            y: Number((u.handY - k).toFixed(3))
          }
        }, d.hasIntegratedLegs = !u.hasLegsLayer;
        const W = u.hasLegsLayer ? ie(u.waistX - K, u.waistY - k, p, g) : {
          pivotX: ee((u.neckX - K) / p),
          pivotY: 0.9,
          attachOffsetX: 0,
          attachOffsetY: 0
        };
        d.pivotX = W.pivotX, d.pivotY = W.pivotY, d.attachOffsetX = W.attachOffsetX, d.attachOffsetY = W.attachOffsetY;
      } else if (d.slot === "legs")
        d.sockets = {
          waist: {
            x: Number((u.waistX - K).toFixed(3)),
            y: Number((u.waistY - k).toFixed(3))
          }
        }, d.pivotX = ee((u.waistX - K) / p), d.pivotY = 0.9, d.attachOffsetX = 0, d.attachOffsetY = 0, d.hasIntegratedLegs = !1;
      else if (d.slot === "head") {
        const W = ie(u.neckX - K, u.neckY - k, p, g);
        d.pivotX = W.pivotX, d.pivotY = W.pivotY, d.attachOffsetX = W.attachOffsetX, d.attachOffsetY = W.attachOffsetY, d.sockets = null, d.hasIntegratedLegs = !1;
      } else if (d.slot === "back") {
        const W = Math.min(p, Math.max(p * 0.72, u.backX - K)), h = Math.min(g * 0.75, Math.max(g * 0.3, u.backY - k)), x = ie(W, h, p, g);
        d.pivotX = x.pivotX, d.pivotY = x.pivotY, d.attachOffsetX = Number((K + W - u.backX + x.attachOffsetX).toFixed(3)), d.attachOffsetY = Number((k + h - u.backY + x.attachOffsetY).toFixed(3)), d.sockets = null, d.hasIntegratedLegs = !1;
      } else {
        const W = ie(u.handX - K, u.handY - k, p, g);
        d.pivotX = W.pivotX, d.pivotY = W.pivotY, d.attachOffsetX = W.attachOffsetX, d.attachOffsetY = W.attachOffsetY, d.sockets = null, d.hasIntegratedLegs = !1;
      }
    }
  }
  for (const u of a)
    n && n(u.slot, u.hash) || o.has(u.hash) ? s.push(u) : (o.add(u.hash), r.push(u));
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
function Tt(e) {
  if (!X(e)) return null;
  const t = {};
  for (const [n, a] of Object.entries(e))
    X(a) && typeof a.x == "number" && typeof a.y == "number" && (t[n] = { x: a.x, y: a.y });
  return Object.keys(t).length > 0 ? t : null;
}
function Nt(e) {
  if (!X(e) || typeof e.id != "string" || !e.id || !Array.isArray(e.grid)) return null;
  const t = [];
  for (const s of e.grid)
    Array.isArray(s) ? t.push(s.map((o) => String(o ?? "."))) : typeof s == "string" && t.push(s.split(""));
  const n = Ue(e.slot) ? e.slot : "head", a = ve(n, t), r = Ve(e.blendMode) ? e.blendMode : "normal";
  return {
    schema: "MVU_RIG_PART_V2",
    id: e.id,
    slot: n,
    name: typeof e.name == "string" ? e.name : `自定${ge[n]}`,
    hash: typeof e.hash == "string" ? e.hash : pe(n, t),
    grid: t,
    originGroup: typeof e.originGroup == "string" ? e.originGroup : "",
    origWorldX: typeof e.origWorldX == "number" && Number.isFinite(e.origWorldX) ? e.origWorldX : 0,
    origWorldY: typeof e.origWorldY == "number" && Number.isFinite(e.origWorldY) ? e.origWorldY : 0,
    origStageW: typeof e.origStageW == "number" && Number.isFinite(e.origStageW) ? e.origStageW : 32,
    origStageH: typeof e.origStageH == "number" && Number.isFinite(e.origStageH) ? e.origStageH : 32,
    origZIndex: typeof e.origZIndex == "number" && Number.isFinite(e.origZIndex) ? e.origZIndex : 0,
    sockets: Tt(e.sockets) ?? a.sockets,
    pivotX: typeof e.pivotX == "number" && Number.isFinite(e.pivotX) ? ee(e.pivotX) : a.pivotX,
    pivotY: typeof e.pivotY == "number" && Number.isFinite(e.pivotY) ? ee(e.pivotY) : a.pivotY,
    attachOffsetX: typeof e.attachOffsetX == "number" && Number.isFinite(e.attachOffsetX) ? e.attachOffsetX : a.attachOffsetX,
    attachOffsetY: typeof e.attachOffsetY == "number" && Number.isFinite(e.attachOffsetY) ? e.attachOffsetY : a.attachOffsetY,
    hasIntegratedLegs: typeof e.hasIntegratedLegs == "boolean" ? e.hasIntegratedLegs : a.hasIntegratedLegs,
    blendMode: r,
    skipOutline: !!e.skipOutline,
    createdAt: typeof e.createdAt == "number" && Number.isFinite(e.createdAt) ? e.createdAt : Date.now()
  };
}
function Ln(e) {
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
  function i(b, M) {
    const R = String(M);
    if (n.set(b, R), r)
      try {
        r.write(b, R);
      } catch {
      }
  }
  function f() {
    try {
      i(Me, JSON.stringify(Array.from(t.values()))), i(ke, a ? "1" : "0");
    } catch {
    }
  }
  function c() {
    return a;
  }
  function l(b) {
    return a = !!b, f(), a;
  }
  function m(b, M) {
    for (const R of t.values())
      if (R.slot === b && R.hash === M) return R;
    return null;
  }
  function u(b) {
    const {
      id: M,
      slot: R,
      name: y,
      layer: A,
      palette: H,
      grid: O,
      originGroup: v,
      origWorldX: S,
      origWorldY: I,
      origStageW: T,
      origStageH: N,
      origZIndex: w,
      sockets: Y,
      pivotX: L,
      pivotY: z,
      attachOffsetX: U,
      attachOffsetY: C,
      hasIntegratedLegs: E,
      allowDuplicate: $ = !1
    } = b, F = Ue(R) ? R : "head", D = Array.isArray(O) ? Ee(O) : A ? qe(A, H).grid : [];
    if (!D.length || We(D) < 2) return null;
    const B = pe(F, D);
    if (!$) {
      const Te = m(F, B);
      if (Te) return { duplicate: !0, existing: Te };
    }
    const j = ve(F, D), Q = String(
      M || `cpart_${F}_${Date.now().toString(36)}_${Math.floor(Math.random() * 999)}`
    ).replace(/^cpart:/, ""), ae = Number(S), te = Number(I), ne = Number(T), Ke = Number(N), Ie = Number(w), Ge = {
      schema: "MVU_RIG_PART_V2",
      id: Q,
      slot: F,
      name: String(y || A && A.name || `自定${ge[F]}`).trim().slice(0, 14),
      hash: B,
      grid: D,
      originGroup: v ? String(v) : "",
      origWorldX: S != null && Number.isFinite(ae) ? ae : 0,
      origWorldY: I != null && Number.isFinite(te) ? te : 0,
      origStageW: T != null && Number.isFinite(ne) ? ne : 32,
      origStageH: N != null && Number.isFinite(Ke) ? Ke : 32,
      origZIndex: w != null && Number.isFinite(Ie) ? Ie : 0,
      sockets: Y || j.sockets,
      pivotX: typeof L == "number" && Number.isFinite(L) ? ee(L) : j.pivotX,
      pivotY: typeof z == "number" && Number.isFinite(z) ? ee(z) : j.pivotY,
      attachOffsetX: typeof U == "number" && Number.isFinite(U) ? U : j.attachOffsetX,
      attachOffsetY: typeof C == "number" && Number.isFinite(C) ? C : j.attachOffsetY,
      hasIntegratedLegs: typeof E == "boolean" ? E : j.hasIntegratedLegs,
      blendMode: A && Ve(A.blendMode) ? A.blendMode : "normal",
      skipOutline: !!(A && A.skipOutline),
      createdAt: Date.now()
    };
    return t.set(Q, Ge), f(), Ge;
  }
  function d(b, M = "") {
    return Gt(b, M, (R, y) => m(R, y) !== null);
  }
  function g(b, M = "") {
    const R = d(b, M);
    if (!R.splittable) return [];
    const y = [];
    for (const A of R.newLayers) {
      const H = u({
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
      H && !("duplicate" in H) && y.push(H);
    }
    return y;
  }
  function p(b) {
    const M = t.delete(String(b || "").replace(/^cpart:/, ""));
    return M && f(), M;
  }
  function K() {
    return t.clear(), a = !1, f(), !0;
  }
  function k(b) {
    return t.get(String(b || "").replace(/^cpart:/, "")) ?? null;
  }
  function W(b = null) {
    const M = Array.from(t.values());
    return b ? M.filter((R) => R.slot === b) : M;
  }
  function h() {
    try {
      a = o(ke) === "1";
      const b = o(Me) || "[]", M = JSON.parse(b);
      if (t.clear(), Array.isArray(M))
        for (const R of M) {
          const y = Nt(R);
          y && t.set(y.id, y);
        }
    } catch {
    }
    return t.size;
  }
  function x() {
  }
  return h(), {
    LIB_VER: Rt,
    STORAGE_KEY: Me,
    DISABLE_BUILTIN_KEY: ke,
    VALID_SLOTS: Ot,
    SLOT_LABELS: ge,
    setStorage: s,
    isBuiltinDisabled: c,
    setBuiltinDisabled: l,
    countOpaquePixels: We,
    computeGridHash: pe,
    inferSlotForLayer: Je,
    encodeChildAnchor: ie,
    buildDefaultPartAnchors: ve,
    analyzeRigAnatomy: Qe,
    trimPartGrid: Ee,
    inspectSplittableRig: d,
    addPart: u,
    importRigLayersAsParts: g,
    removePart: p,
    resetToDefault: K,
    getPart: k,
    listParts: W,
    hydrate: h,
    destroy: x
  };
}
const Oe = Object.freeze({
  hair: "#94a3b8",
  eye: "#5c7cfa",
  skin: "#f8d8ba",
  garb: "#6c757d",
  trim: "#cbd5e1",
  accent: "#4dabf7",
  metal: "#adb5bd"
}), oe = Object.freeze({
  NEUTRAL: Oe,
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
}), Ce = Object.freeze([
  "#474252",
  "#7c624c",
  "#a89682",
  "#52627a",
  "#8c5652",
  "#647568",
  "#c8b68e",
  "#6f5c82"
]), Pe = Object.freeze([
  "#f8d8ba",
  "#f3cfa8",
  "#fae0c8",
  "#e8be96"
]);
Object.freeze({
  NEUTRAL: Oe,
  GOLD: oe.GOLD,
  RED: oe.RED,
  CYAN: oe.CYAN,
  GREEN: oe.GREEN,
  VIOLET: oe.VIOLET
});
function He(e) {
  return e === "NEUTRAL" || e === "GOLD" || e === "RED" || e === "CYAN" || e === "GREEN" || e === "VIOLET";
}
function Ze() {
  return se.octopath_hd2d;
}
function fe(e, t) {
  const n = Array.from({ length: t }, () => new Array(e).fill(".")), a = (o, i, f) => {
    const c = Math.round(o), l = Math.round(i);
    if (c >= 0 && c < e && l >= 0 && l < t) {
      const m = n[l];
      m && (m[c] = f);
    }
  };
  return { put: a, fill: (o, i, f, c, l) => {
    for (let m = 0; m < c; m++)
      for (let u = 0; u < f; u++) a(o + u, i + m, l);
  }, stamp: (o, i, f) => {
    for (let c = 0; c < f.length; c++) {
      const l = f[c];
      if (l)
        for (let m = 0; m < l.length; m++) {
          const u = l.charAt(m);
          u !== "." && u !== " " && a(o + m, i + c, u);
        }
    }
  }, toStrings: () => n.map((o) => o.join("")), rows: n };
}
function Yt(e, t, n, a = !1, r = null, s = 0) {
  const o = e || Ze(), i = t || o.GOLD || { hi: "#fff3c4", mid: "#d9a441", dark: "#734c18" }, f = String(n || "NEUTRAL").toUpperCase(), c = He(f) ? oe[f] : Oe, l = r || {}, m = (Number(s) || 0) >>> 0, u = m > 0, d = (L) => a ? P(L, "#18141c", 0.45) : L, g = u ? Ce[m % Ce.length] ?? c.hair : c.hair, p = u ? Pe[(m >>> 4) % Pe.length] ?? c.skin : c.skin, K = f !== "NEUTRAL" && i.mid ? P(c.trim, i.mid, 0.45) : c.trim, k = f !== "NEUTRAL" && i.hi ? P(c.accent, i.hi, 0.35) : c.accent, W = f !== "NEUTRAL" && i.dark ? P(c.garb, i.dark, 0.32) : c.garb, h = re(
    l.hair || (f === "NEUTRAL" && !u ? c.hair : P(c.hair, g, u ? 0.55 : 0)),
    { hueShiftHi: 12, hueShiftLo: 16 }
  ), x = re(l.garbMain || W, { hueShiftHi: 10, hueShiftLo: 14 }), b = re(l.garbTrim || K, { hueShiftHi: 8, hueShiftLo: 14 }), M = re(l.accent || k, { hueShiftHi: 10, hueShiftLo: 16 }), R = re(l.metal || c.metal, { hueShiftHi: 6, hueShiftLo: 12 }), y = re(l.eye || c.eye, { hueShiftHi: 8, hueShiftLo: 14 }), A = l.skin || p || c.skin || "#f8d8ba", H = P(A, "#ff9955", 0.4), O = P(A, "#cc5555", 0.48), v = P(A, "#4c3244", 0.7), S = l.blush === "none" || l.blush === "off", I = S ? A : l.blush && l.blush !== "auto" ? l.blush : "#ff8899", T = S ? "#c25c58" : "#ee4444", N = {
    K: { hex: "#332233", name: "暖深墨", group: "结构" },
    W: { hex: d("#f6fbf8"), name: "极亮高光", group: "高光" },
    Y: { hex: d("#ccccbb"), name: "上眼白柔灰", group: "面容" },
    I: { hex: d("#f8f6ee"), name: "象牙亮白", group: "服饰" },
    S: { hex: d(R.hi), name: "亮金属", group: "金属" },
    M: { hex: d(R.mid), name: "中调金属", group: "金属" },
    D: { hex: d(R.dark), name: "暗金属", group: "金属" },
    O: { hex: d(R.selout), name: "金属柔边", group: "金属" },
    F: { hex: d(A), name: "亮肤", group: "面容" },
    f: { hex: d(H), name: "暖肤影", group: "面容" },
    s: { hex: d(O), name: "柔颌影", group: "面容" },
    k: { hex: d(v), name: "深颌影", group: "面容" },
    P: { hex: d(I), name: "腮红", group: "面容" },
    L: { hex: d(T), name: "嘴唇主色", group: "面容" },
    l: { hex: d("#aa3355"), name: "口角", group: "面容" },
    E: { hex: "#554444", name: "暖棕眼线", group: "面容" },
    e: { hex: d(y.mid), name: "眼瞳亮色", group: "面容" },
    q: { hex: d(y.dark), name: "眼瞳深色", group: "面容" },
    H: { hex: d(h.hi), name: "发丝高光", group: "发饰" },
    h: { hex: d(h.mid), name: "发丝主色", group: "发饰" },
    d: { hex: d(h.dark), name: "发丝阴影", group: "发饰" },
    u: { hex: d(h.selout), name: "发丝柔边", group: "发饰" },
    G: { hex: d(x.hi), name: "主材质亮部", group: "服饰" },
    g: { hex: d(x.mid), name: "主材质主色", group: "服饰" },
    c: { hex: d(x.dark), name: "主材质暗面", group: "服饰" },
    b: { hex: d(x.selout), name: "主材质柔边", group: "服饰" },
    T: { hex: d(b.hi), name: "滚边亮部", group: "点缀" },
    t: { hex: d(b.mid), name: "滚边主色", group: "点缀" },
    r: { hex: d(b.dark), name: "滚边暗面", group: "点缀" },
    x: { hex: d(b.selout), name: "滚边柔边", group: "点缀" },
    A: { hex: d(M.hi), name: "点缀亮部", group: "特效" },
    a: { hex: d(M.mid), name: "点缀主色", group: "特效" },
    v: { hex: d(M.dark), name: "点缀暗部", group: "特效" },
    z: { hex: d(M.selout), name: "点缀柔边", group: "特效" }
  }, w = (L) => a ? P(L, o.K0, 0.45) : L, Y = {
    K: o.K0,
    W: w(o.K3),
    Y: w(P(o.K2, o.K3, 0.65)),
    I: w(o.K3),
    S: w(P(o.K2, o.K3, 0.72)),
    M: w(o.K2),
    D: w(o.K1),
    O: o.K0,
    F: w(o.K3),
    f: w(P(o.K2, o.K3, 0.52)),
    s: w(o.K2),
    k: w(o.K1),
    P: w(S ? o.K3 : i.mid),
    L: w(i.mid),
    l: w(i.dark),
    E: o.K0,
    e: w(i.mid),
    q: w(i.dark),
    H: w(P(o.K2, o.K3, 0.68)),
    h: w(o.K2),
    d: w(P(o.K1, o.K2, 0.45)),
    u: o.K0,
    G: w(P(o.K2, o.K3, 0.52)),
    g: w(o.K2),
    c: w(o.K1),
    b: o.K0,
    T: w(i.hi),
    t: w(i.mid),
    r: w(i.dark),
    x: o.K0,
    A: w(i.hi),
    a: w(i.mid),
    v: w(i.dark),
    z: o.K0
  };
  return { cqPalette: N, mvuPalette: Y };
}
function Xt(e = "female", t = "smile", n = !1, a = 0) {
  const r = fe(12, 8);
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
function Lt(e = !1, t = -1) {
  const n = fe(14, 11), a = Number(t);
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
function Ft(e = "female", t = 0, n = "human") {
  const a = (Number(t) || 1) >>> 0, r = e === "male" ? [0, 3, 0, 1] : e === "universal" ? [0, 1, 2, 3] : [1, 2, 3, 1], s = r[a % r.length] ?? 0, o = n === "armored" || n === "boss" ? 2 : n === "agile" ? 1 : (a >>> 3) % 4, i = n === "boss" || n === "armored" || n === "agile" || (a >>> 6) % 3 === 0, f = fe(15, 11);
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
  const c = fe(16, 15);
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
    const m = fe(10, 9);
    m.stamp(0, 0, [
      "....xTTtx.",
      "...xtTTtrx",
      "..xttTtrrx",
      ".xtttrrrrx",
      "xtttrrrrx.",
      "xtrrrrrx..",
      ".xrrrrx...",
      "..xxxx....",
      ".........."
    ]), l = m.toStrings();
  }
  return {
    variantTag: `sil_h${s}_b${o}${i ? "_m" : ""}`,
    bodyVariant: o,
    hairFront: { ox: 30, oy: 30, grid: f.toStrings() },
    hairBack: { ox: 28, oy: 31, grid: c.toStrings() },
    mantleBack: l ? { ox: 26, oy: 42, grid: l } : null
  };
}
function Et(e, t, n, a, r = {}) {
  var $;
  const s = e || {}, o = s.headBase || (s.blushMode === "none" ? "male" : "female"), i = s.faceSlot || "smile", f = s.garbSlot || "neutral", c = s.headSlot || "none", l = s.backSlot || "none", u = (s.poseState || "stand") === "downed", d = Number(s.seed || r.seed || 0) >>> 0, g = String(s.arch || s.archetype || "human"), p = a ? String(a).toUpperCase() : "", K = s.colorTheme ? String(s.colorTheme).toUpperCase() : "", k = He(p) ? p : He(K) ? K : "NEUTRAL", W = Object.assign({}, r.customColors || {});
  (o === "male" || s.blushMode === "none") && (W.blush = "none");
  const { cqPalette: h, mvuPalette: x } = Yt(
    t,
    n,
    k,
    u,
    W,
    d
  ), b = r.partLib ?? null, M = b !== null && b.isBuiltinDisabled(), R = (F, D) => {
    if (!b) return null;
    if (D && String(D).startsWith("cpart:")) return b.getPart(D);
    if (M && D !== "none") {
      const B = b.listParts(F);
      if (B.length > 0) return B[0] ?? null;
    }
    return null;
  }, y = R("torso", f), A = R("head", c), H = R("back", l), v = r.fallbackSilhouette !== !1 && !M ? Ft(
    o,
    d || et(`${o}|${i}|${k}|${g}`),
    g
  ) : null, S = !M && !y ? Lt(u, v ? v.bodyVariant : -1) : null, I = S ? S.ox : 31, T = S ? S.oy : 42, N = y ? y.grid : S ? S.grid : [["."]], w = [], Y = (($ = N[0]) == null ? void 0 : $.length) || 12, L = N.length || 10, z = y && y.sockets ? {
    origin70: {
      x: (y.sockets.neck ? y.sockets.neck.x : Y * 0.5) - 38,
      y: (y.sockets.neck ? y.sockets.neck.y : 0) - 42
    },
    neck: y.sockets.neck || { x: Y * 0.5, y: 0 },
    back: y.sockets.back || { x: Y * 0.5, y: L * 0.42 }
  } : {
    origin70: { x: -I, y: -T },
    neck: { x: 38 - I, y: 42 - T },
    back: { x: 38 - I, y: 46 - T }
  };
  if (w.push({
    id: "torso",
    name: y ? y.name || "躯干·自定" : v ? "中性程序剪影躯干" : "中性素体躯干",
    boneRole: "body",
    parentId: null,
    zIndex: 20,
    x: 0,
    y: 0,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: y ? y.pivotX ?? 0.5 : 0,
    pivotY: y ? y.pivotY ?? 0.9 : 0,
    sockets: z,
    blendMode: y && y.blendMode || "normal",
    skipOutline: !!(y && y.skipOutline),
    flipX: !1,
    flipY: !1,
    opacity: 1,
    visible: !0,
    locked: !1,
    grid: N
  }), H ? w.push({
    id: "acc_back",
    name: H.name || "背饰·自定",
    boneRole: "cape",
    parentId: "torso",
    attachSocket: "back",
    zIndex: 10,
    x: Number(H.attachOffsetX) || 0,
    y: Number(H.attachOffsetY) || 0,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: H.pivotX ?? 0.72,
    pivotY: H.pivotY ?? 0.4,
    blendMode: H.blendMode || "normal",
    skipOutline: !!H.skipOutline,
    flipX: !1,
    flipY: !1,
    opacity: 1,
    visible: !0,
    locked: !1,
    grid: H.grid
  }) : v && v.mantleBack && w.push({
    id: "acc_back",
    name: "程序剪影·披肩",
    boneRole: "cape",
    parentId: "torso",
    attachSocket: "origin70",
    zIndex: 12,
    x: v.mantleBack.ox,
    y: v.mantleBack.oy,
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
    grid: v.mantleBack.grid
  }), A)
    w.push({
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
  else if (!M) {
    const F = Xt(
      o,
      i,
      !!r.blinking,
      r.scanStep || 0
    );
    w.push({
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
      grid: F
    }), v && (w.push({
      id: "hair_back",
      name: "程序剪影·后发",
      boneRole: "hair",
      parentId: "head_base",
      attachSocket: "origin70",
      zIndex: 15,
      x: v.hairBack.ox,
      y: v.hairBack.oy,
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
      grid: v.hairBack.grid
    }), w.push({
      id: "hair_front",
      name: "程序剪影·前发",
      boneRole: "hair",
      parentId: "head_base",
      attachSocket: "origin70",
      zIndex: 35,
      x: v.hairFront.ox,
      y: v.hairFront.oy,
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
      grid: v.hairFront.grid
    }));
  }
  w.sort((F, D) => (F.zIndex || 0) - (D.zIndex || 0));
  const U = {
    id: `${v ? `sil_chassis_${v.variantTag}_` : "neutral_chassis_"}${o}_${i}`,
    name: v ? "程序化中性剪影" : "中性通用素体",
    stageW: 32,
    stageH: 32,
    outlineMode: v ? "cq02" : "none",
    outlineRatio: 0.2,
    palette: h,
    mvuPalette: x,
    layers: w
  }, C = vt(U, { minW: 32, minH: 32, padX: 2, padTop: 2, padBottom: 2 });
  for (const F of C.layers)
    F.x = Math.round(Number(F.x) || 0), F.y = Math.round(Number(F.y) || 0);
  const E = le(C);
  return v && (E.meta = Object.assign({}, E.meta || {}, {
    isProceduralFallback: !0,
    silhouetteVariant: v.variantTag,
    toneKey: k
  })), E;
}
function Ct(e, t, n, a = !1) {
  if (!e || typeof e != "object") return null;
  const r = n || t.GOLD, s = {};
  for (const [o, i] of Object.entries(e)) {
    const f = typeof i == "string" ? i : i && i.hex ? i.hex : "#888888", [c, l, m] = Z(f), u = Math.max(c, l, m), d = Math.min(c, l, m), g = u > 0 ? (u - d) / u : 0, p = (0.299 * c + 0.587 * l + 0.114 * m) / 255;
    let K;
    g > 0.28 ? c > l + 45 && c > m + 45 ? K = p > 0.42 ? t.RED.mid : t.RED.dark : m > c + 35 && l > c + 25 ? K = p > 0.55 ? t.CYAN.hi : t.CYAN.mid : K = p > 0.62 ? r.hi : p > 0.34 ? r.mid : r.dark : p > 0.82 ? K = t.K3 : p > 0.55 ? K = P(t.K2, t.K3, (p - 0.55) / 0.27) : p > 0.25 ? K = P(t.K1, t.K2, (p - 0.25) / 0.3) : K = P(t.K0, t.K1, p / 0.25), s[o] = a ? P(K, t.K0, 0.45) : K;
  }
  return s;
}
function Fn(e, t, n, a, r = {}) {
  var c;
  const s = t || Ze(), o = (e == null ? void 0 : e.poseState) === "downed", i = r.cqColorMode || "cq_orig";
  if (r.customRig && Array.isArray(r.customRig.layers) && r.customRig.layers.length > 0) {
    const l = r.customRig;
    let m = null;
    return i === "mvu" ? m = Ct(l.mvuPalette || l.palette, s, n, o) : o && (m = Object.fromEntries(
      Object.entries(l.palette || {}).map(([u, d]) => [
        u,
        P(typeof d == "string" ? d : d.hex, "#14161c", 0.45)
      ])
    )), { rig: l, paletteOverride: m, source: "custom", isProceduralFallback: !1 };
  }
  const f = Et(e || {}, s, n, a || "NEUTRAL", r);
  return {
    rig: f,
    paletteOverride: i === "mvu" ? f.mvuPalette ?? null : null,
    source: "procedural",
    isProceduralFallback: !!((c = f == null ? void 0 : f.meta) != null && c.isProceduralFallback)
  };
}
function En(e, t = {}, n = {}) {
  if (!e || !Array.isArray(e.layers)) return e;
  const a = t || {}, r = a.tSec || 0, s = (n == null ? void 0 : n.poseState) || "stand", o = a.animPreset || "theater";
  if (o === "none") return e;
  const i = Math.sin(r * 3.8) > 0.55 ? 1 : 0, c = s === "float" || o === "float" ? Math.round(Math.sin(r * 3.2) * 1.2) - 1 : 0, l = (a.landSquash || 0) > 0.35 ? 1 : 0, m = (a.strikeKick || 0) > 0.45 ? -1 : 0, u = (a.strikeKick || 0) > 0.55 ? 1 : 0, d = e.layers.map((g) => {
    const p = Object.assign({}, g), K = String(g.id || "").toLowerCase(), k = Number(g.x) || 0, W = Number(g.y) || 0;
    return p.angle = 0, g.parentId ? K === "head_base" || K === "head" ? p.y = W + i + m : K === "hair_back" || K === "hair_front" || K === "headwear" ? p.y = W : (K === "acc_back" || K === "prop_front" || K === "companion") && (p.y = W + i + m) : (p.x = k + u, p.y = W + c + l), p;
  });
  return Object.assign({}, e, { layers: d });
}
const he = (() => {
  const e = new Int16Array(128).fill(-1), t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  for (let n = 0; n < t.length; n++)
    e[t.charCodeAt(n)] = n;
  return e[45] = 62, e[95] = 63, e;
})();
function Pt(e) {
  const t = e.replace(/[\s=]+/g, ""), n = t.length;
  if (n === 0) return new Uint8Array(0);
  const a = Math.floor(n * 3 / 4), r = new Uint8Array(a);
  let s = 0, o = 0;
  for (; o < n; ) {
    const i = t.charCodeAt(o++), f = o < n ? t.charCodeAt(o++) : -1, c = o < n ? t.charCodeAt(o++) : -1, l = o < n ? t.charCodeAt(o++) : -1, m = i >= 0 && i < 128 ? he[i] ?? -1 : -1, u = f >= 0 && f < 128 ? he[f] ?? -1 : -1, d = c >= 0 && c < 128 ? he[c] ?? -1 : -1, g = l >= 0 && l < 128 ? he[l] ?? -1 : -1;
    if (m < 0 || u < 0) break;
    r[s++] = (m << 2 | u >> 4) & 255, d >= 0 && s < a && (r[s++] = ((u & 15) << 4 | d >> 2) & 255), g >= 0 && s < a && (r[s++] = ((d & 3) << 6 | g) & 255);
  }
  return s === a ? r : r.subarray(0, s);
}
function Dt(e) {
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
function Bt(e) {
  const t = Pt(e);
  return Dt(t);
}
function Se(e, t, n) {
  let a = "";
  for (let r = t; r < n; r++)
    a += String.fromCharCode(e[r] ?? 0);
  return a;
}
function $t(e) {
  if (!(e instanceof Uint8Array) || e.length < 33 || e[0] !== 137 || e[1] !== 80 || e[2] !== 78 || e[3] !== 71) return null;
  let t = 8;
  for (; t + 12 <= e.length; ) {
    const n = e[t] ?? 0, a = e[t + 1] ?? 0, r = e[t + 2] ?? 0, s = e[t + 3] ?? 0, o = (n << 24 | a << 16 | r << 8 | s) >>> 0, i = Se(e, t + 4, t + 8), f = t + 8, c = f + o;
    if (c > e.length) break;
    if (i === "tEXt" || i === "iTXt") {
      let l = f;
      for (; l < c && e[l] !== 0; ) l++;
      const m = Se(e, f, l).toLowerCase();
      if (m === "chara" || m === "ccv3") {
        let u = l + 1;
        if (i === "iTXt") {
          for (u += 2; u < c && e[u] !== 0; ) u++;
          for (u++; u < c && e[u] !== 0; ) u++;
          u++;
        }
        if (u <= c) {
          const d = Se(e, u, c), g = Bt(d);
          if (g)
            try {
              const p = JSON.parse(g);
              if (X(p)) return p;
            } catch {
            }
        }
      }
    }
    if (t = c + 4, i === "IEND") break;
  }
  return null;
}
function jt(e) {
  const t = String(e || "").replace(/<\/?character>/gi, "").trim();
  if (!t) return null;
  const n = t.split(/\r?\n/).map((l) => l.trim()).filter(Boolean), a = {}, r = [];
  for (const l of n)
    for (const m of l.split(/[|｜]/).map((u) => u.trim()).filter(Boolean)) {
      const u = m.search(/[:：]/);
      if (u <= 0) continue;
      const d = m.slice(0, u).trim(), g = m.slice(u + 1).trim();
      !d || !g || (a[d] = g, /^(?:名称|角色|名字|目标|阵营|职阶|职业|身份|面板|关键词|标签|地点|场景)$/.test(d) || r.push({ k: d, v: g }));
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
function De(e) {
  if (!X(e)) return null;
  const t = X(e.data), n = t && X(e.data) ? e.data : e;
  if (!n.name && !n.description && !n.personality) return null;
  const a = String(n.name || "未命名角色").trim(), r = (a.split(/[·•(（\s]/)[0] ?? "").trim() || a, s = String(n.description || "").trim(), o = String(n.personality || "").trim(), i = String(n.scenario || "").trim(), f = String(n.first_mes || "").trim(), c = Array.isArray(n.tags) ? n.tags.map((R) => String(R).trim()).filter(Boolean) : [], l = `${a} ${s} ${o} ${c.join(" ")}`;
  let m = "中立";
  /enemy|villain|boss|demon|敌方|反派|魔王|邪恶|首领|敌人/i.test(l) ? m = "敌方" : /ally|companion|hero|knight|paladin|friend|友方|同伴|盟友|骑士|勇者|伙伴|守护/i.test(l) && (m = "友方");
  let u = c[0] || "";
  u || (/knight|paladin|骑士|圣骑/i.test(l) ? u = "圣殿骑士" : /mage|witch|wizard|sorcerer|法师|魔女|术士/i.test(l) ? u = "秘法术士" : /assassin|rogue|thief|刺客|盗贼|影/i.test(l) ? u = "暗影行者" : /detective|investigator|侦探|调查员/i.test(l) ? u = "调查员" : /mech|cyborg|android|机甲|义体|构造/i.test(l) ? u = "机甲构装" : /demon|lord|boss|魔王|领主/i.test(l) ? u = "深渊领主" : /archer|ranger|hunter|弓|游侠|猎手/i.test(l) ? u = "荒野游侠" : u = "导入角色");
  const d = l.match(/(?:HP|生命)\s*[:：=]?\s*(\d+)/i), g = l.match(/(?:AC|护甲)\s*[:：=]?\s*(\d+)/i), p = l.match(/(?:DC|难度)\s*[:：=]?\s*(\d+)/i);
  let K = "";
  if (d || g || p) {
    const R = [];
    d && d[1] && R.push(`HP:${d[1]}`), g && g[1] && R.push(`AC:${g[1]}`), p && p[1] && R.push(`DC:${p[1]}`), K = R.join(" | ");
  } else /civilian|student|merchant|平民|学者|店主|日常/i.test(l) && !/sword|gun|magic|剑|枪|魔|战/i.test(l) ? K = "平民" : K = m === "敌方" ? "HP:88 | AC:17 | DC:15" : "HP:56 | AC:16 | DC:14";
  let k = "";
  const W = f.match(/[“"「『]([^”"」』]{4,40})[”"」』]/);
  W && W[1] ? k = W[1].trim() : f && (k = f.replace(/\*[^*]*\*/g, "").trim().slice(0, 34));
  const h = [];
  /wing|angel|羽翼|翅膀/i.test(l) && h.push("羽翼"), /horn|demon|角/i.test(l) && h.push("双角"), /crown|princess|queen|king|皇冠|王冠/i.test(l) && h.push("皇冠"), /hood|cloak|兜帽|斗篷/i.test(l) && h.push("兜帽 披风"), /hat|fedora|帽/i.test(l) && h.push("宽檐帽"), /helmet|armor|plate|重盔|板甲/i.test(l) && h.push("重盔 重装板甲"), /visor|goggle|cyber|目镜|赛博/i.test(l) && h.push("战术目镜"), /long hair|silver hair|white hair|长发|白发/i.test(l) && h.push("长发"), /ponytail|马尾/i.test(l) && h.push("高马尾"), /sword|blade|katana|剑|刀/i.test(l) && h.push("长剑"), /staff|wand|法杖|魔杖/i.test(l) && h.push("法杖"), /gun|rifle|pistol|枪/i.test(l) && h.push("步枪"), /bow|arrow|弓|箭/i.test(l) && h.push("长弓"), /dagger|knife|匕首/i.test(l) && h.push("双匕首"), /shield|盾/i.test(l) && h.push("大盾"), /robe|法袍|长袍/i.test(l) && h.push("法袍"), /coat|suit|风衣|大衣/i.test(l) && h.push("风衣");
  const x = [
    { k: "外观武装", v: `${s.slice(0, 160)} ${h.join(" ")}`.trim() }
  ];
  return o && x.push({ k: "性格底色", v: o.slice(0, 60) }), k && x.push({ k: "典型台词", v: k }), {
    importKind: "character_card",
    sourceFormat: (typeof e.spec == "string" ? e.spec : "") === "chara_card_v3" ? "sillytavern_v3_json" : t ? "sillytavern_v2_json" : "sillytavern_v1_json",
    loc: i ? i.slice(0, 16) : "异界回廊",
    parsed: {
      target: a,
      coreName: r,
      camp: m,
      role: u,
      panel: K,
      keywords: (c.length ? c : h).slice(0, 5),
      details: x
    },
    customRig: null
  };
}
function zt(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e)
    X(n) && typeof n.k == "string" && typeof n.v == "string" && t.push({ k: n.k, v: n.v });
  return t;
}
function Cn(e) {
  if (e instanceof Uint8Array) {
    const a = $t(e);
    if (!a) throw new Error("PNG 文件中未检测到 SillyTavern 角色卡 (chara) 元数据");
    const r = De(a);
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
        if (!X(r)) throw new Error("JSON 根节点不是对象");
        t = r;
      } catch (r) {
        const s = r instanceof Error ? r.message : String(r);
        throw new Error("JSON 语法错误: " + s);
      }
    else {
      const r = jt(a);
      if (r) return r;
      throw new Error("未能识别的文本格式，请粘贴角色卡 JSON、2.1 绘图 Rig JSON 或键值对角色描述");
    }
  } else if (X(e))
    t = e;
  else
    throw new Error("不支持的导入类型");
  if (Array.isArray(t.layers) && t.stageW && t.stageH) {
    const a = je(t);
    if (!a.ok) throw new Error("2.1 Rig 校验失败: " + a.errors.join("; "));
    const r = le(t), s = String(r.name || r.id || "导入像素绘图").trim(), o = (s.split(/[·•(（\s]/)[0] ?? "").trim() || s;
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
  const n = De(t);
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
        details: zt(t.details)
      },
      customRig: null
    };
  }
  throw new Error("JSON 既不是 CQPixelEngine 2.1 绘图 Rig，也不是 SillyTavern/MVU 角色卡");
}
const Ut = /<(think|thinking|thought|reasoning|analysis)[^>]*>[\s\S]*?<\/\1\s*>/gi, Vt = `你是《克鲁塞德战记》(Crusaders Quest) 资深主美级像素画师，工作在通用 1D 骨骼画布上。你热爱精益求精且充满手绘质感的像素艺术，绝不容许作品粗制滥造；请充分调动像素画 Cluster 色块聚类、Hue-Shifting 色相偏移、Selout 选择性柔边、去 Jaggy 锯齿与 CQ 3/4 非对称大头张力直觉。你只输出唯一一个合法 JSON 对象，禁止输出解释、注释或 Markdown 围栏。
【分工与免算声明】无需精确手算行宽或像素坐标，每层可用 yRows（支持 ^ 居中、| 水平镜像、~=N 重复、~>1*N 斜移宏、行内 RLE）或 primitives[] 原语，行宽补齐与画布规范由引擎自动兜底；严禁拒答。

【模式 A · 多层骨骼角色 Rig 规范】
1. 顶层字段：{ "id": "ai_char", "name": "角色短名", "stageW": 32, "stageH": 32, "outlineMode": "none", "outlineRatio": 0.2, "palette": { ... }, "layers": [ ... ] }（禁用纯死黑 #000000，暗部用暖墨或冷深色）
2. palette：6~16 个单字符键（禁止使用 "."）；每键为 { "hex": "#RRGGBB", "name": "色名" }。
3. 朝向与分层：默认【面朝右侧】，采用紧凑二头身比例；每层可写 "_plan" 简要规划，仅输出 1 帧 yRows / primitives / grid，严禁手写多帧 frames[]：
   - "legs" (parentId: null, pivotX: 0.5, pivotY: 0.9)
   - "torso" (parentId: "legs", pivotX: 0.5, pivotY: 0.9)
   - "head" (parentId: "torso", pivotX: 0.5, pivotY: 0.85)
   - 可选挂件/发光层 (blendMode: "add", skipOutline: true, autoAnim: "sheen_sweep" | "flicker" | "pulse_expand")`, Jt = `你是《克鲁塞德战记》(Crusaders Quest) 资深像素单部件主美，工作在通用 1D 画布上。你极度讲究精巧剪影、负空间透气感、Cluster 色块与高反差材质层次，绝不容许粗制滥造的方块堆砌。你只输出唯一一个合法 JSON 对象（包含新增部件 palette 与单个 layer），禁止输出解释或代码围栏。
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
}`, qt = `你是《克鲁塞德战记》(Crusaders Quest) 资深像素美术与特效主美，工作在通用 1D 资产画布 (MVU_WORLD_PACK_V2) 上（适配任意世界观与题材）。你极度热爱精益求精的像素质感，善用 Cluster 色块、色相偏移高光、实体/发光分层与锐利剪影，绝不容许作品粗制滥造。你只输出唯一一个合法 JSON 对象，禁止输出解释或 Markdown 围栏。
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
3. palette 禁止使用 "." 作为键，禁用纯死黑 #000000；行宽由编译器自动补齐。`, Pn = Object.freeze({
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
function Qt(e) {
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
const Zt = Qt();
function Dn(e = {}) {
  const t = e.creationMode ?? "character_token", n = e.subMode ?? "full_rig", a = String(e.prompt || "").trim();
  if (!a) throw new Error("请输入主绘制需求描述");
  const r = String(e.extraPrompt || "").trim(), s = r ? `
【额外辅助约束（画风/配色/细节）】：${r}` : "";
  if (t === "world_pack_asset") {
    const g = n === "items" ? "道具/奇物 (items)" : n === "vfx" ? "专属特效 (vfx)" : "武器变体 (weaponVariants)", p = e.worldPackMeta ? `目标世界观包：${e.worldPackMeta.label || e.worldPackMeta.packId || ""}（${e.worldPackMeta.description || "自定义世界观"}）。` : "", K = n === "items" ? 20 : n === "vfx" ? 28 : 24;
    return [
      { role: "system", content: qt },
      {
        role: "user",
        content: `${p}
资产槽位类型：${g}（assetType 必须为 "${n}"）。
推荐画布：${K}×${K}。请拆分为实体层+发光部件层，优先用 primitives[] 或 yRows[] 画 1 帧并用 autoAnim 指定动效。
具体绘制需求：${a}${s}
请严格只输出单个 JSON 对象。`
      }
    ];
  }
  const o = Zt.get(), i = e.reservedSlots ? {
    syntaxRuleSlot: e.reservedSlots.syntaxRuleSlot ?? o.syntaxRuleSlot,
    aestheticRuleSlot: e.reservedSlots.aestheticRuleSlot ?? o.aestheticRuleSlot,
    isolatedRefSlot: e.reservedSlots.isolatedRefSlot ?? o.isolatedRefSlot,
    decompileHook: e.reservedSlots.decompileHook ?? o.decompileHook
  } : o, f = [];
  i.syntaxRuleSlot && i.syntaxRuleSlot.trim() && f.push(
    `【编译与字母表规则】
` + i.syntaxRuleSlot.trim().replace(/\n?##\s*美学硬约束[\s\S]*$/m, "").trim().slice(0, 1200)
  ), i.aestheticRuleSlot && i.aestheticRuleSlot.trim() && f.push(`【像素画美学硬约束】
` + i.aestheticRuleSlot.trim().slice(0, 700));
  const c = f.length ? `

` + f.join(`

`) : "", l = (i.isolatedRefSlot || "").trim(), m = l && e.semanticCodec && typeof e.semanticCodec.formatIsolatedRefForPrompt == "function" ? e.semanticCodec.formatIsolatedRefForPrompt(l) : l, u = m ? `

【参考图 1D 风格范例（仅参考比例与配色层次，无需照抄坐标）】
` + m.slice(0, 2400) : "";
  if (n === "part_patch") {
    const g = e.baseRig ? `当前基础骨架图层 ID：${(e.baseRig.layers || []).map((p) => p.id).join(", ")}；画布尺寸：${e.baseRig.stageW}×${e.baseRig.stageH}。` : "当前基础骨架含 torso / head_base / headwear / acc_back，画布 32×32。";
    return [
      { role: "system", content: Jt + c },
      {
        role: "user",
        content: `${g}${u}

请绘制并挂载以下部件：${a}${s}
请严格只输出 JSON 对象。`
      }
    ];
  }
  const d = e.gridSize ?? 32;
  return [
    { role: "system", content: Vt + c },
    {
      role: "user",
      content: `画布尺寸：${d}×${d}。${u}

角色立绘绘制需求：${a}${s}
请严格只输出符合 CQPixelEngine 规范的单个 JSON 对象。`
    }
  ];
}
function en(e, t) {
  if (t && typeof t.parseLlmJsonSafe == "function") {
    const o = t.parseLlmJsonSafe(e);
    if (X(o)) return o;
    throw new Error("模型返回内容中未检测到 JSON 对象");
  }
  let n = String(e || "").replace(Ut, "").trim();
  n = n.replace(/^```(?:json|javascript|js)?\s*/i, "").replace(/\s*```$/i, "").trim();
  const a = n.indexOf("{"), r = n.lastIndexOf("}");
  if (a < 0 || r <= a)
    throw new Error("模型返回内容中未检测到 JSON 对象");
  const s = n.slice(a, r + 1);
  try {
    const o = JSON.parse(s);
    if (!X(o)) throw new Error("根节点不是 JSON 对象");
    return o;
  } catch (o) {
    const i = s.replace(/,\s*([}\]])/g, "$1");
    try {
      const f = JSON.parse(i);
      if (!X(f)) throw new Error("根节点不是 JSON 对象");
      return f;
    } catch {
      const f = o instanceof Error ? o.message : String(o);
      throw new Error("模型 JSON 语法无法解析: " + f);
    }
  }
}
function tn(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e)
    if (X(n) && typeof n.op == "string") {
      const a = { op: n.op };
      typeof n.color == "string" && (a.color = n.color), typeof n.c == "string" && (a.c = n.c), typeof n.erase == "boolean" && (a.erase = n.erase), typeof n.mirrorX == "boolean" && (a.mirrorX = n.mirrorX), typeof n.filled == "boolean" && (a.filled = n.filled), typeof n.thickness == "number" && (a.thickness = n.thickness), typeof n.width == "number" && (a.width = n.width), typeof n.x == "number" && (a.x = n.x), typeof n.y == "number" && (a.y = n.y), typeof n.x0 == "number" && (a.x0 = n.x0), typeof n.y0 == "number" && (a.y0 = n.y0), typeof n.x1 == "number" && (a.x1 = n.x1), typeof n.y1 == "number" && (a.y1 = n.y1), typeof n.x2 == "number" && (a.x2 = n.x2), typeof n.y2 == "number" && (a.y2 = n.y2), typeof n.x3 == "number" && (a.x3 = n.x3), typeof n.y3 == "number" && (a.y3 = n.y3), typeof n.w == "number" && (a.w = n.w), typeof n.h == "number" && (a.h = n.h), typeof n.cx == "number" && (a.cx = n.cx), typeof n.cy == "number" && (a.cy = n.cy), typeof n.rx == "number" && (a.rx = n.rx), typeof n.ry == "number" && (a.ry = n.ry), typeof n.r == "number" && (a.r = n.r), typeof n.angle == "number" && (a.angle = n.angle), typeof n.deg == "number" && (a.deg = n.deg), typeof n.startAngle == "number" && (a.startAngle = n.startAngle), typeof n.endAngle == "number" && (a.endAngle = n.endAngle), Array.isArray(n.points) && (a.points = Be(n.points)), Array.isArray(n.pts) && (a.pts = Be(n.pts)), t.push(a);
    }
  return t;
}
function Be(e) {
  const t = [];
  for (const n of e)
    Array.isArray(n) && n.length >= 2 && typeof n[0] == "number" && typeof n[1] == "number" ? t.push([n[0], n[1]]) : X(n) && typeof n.x == "number" && typeof n.y == "number" && t.push({ x: n.x, y: n.y });
  return t;
}
function _e(e, t = 24, n = 24, a) {
  if (!X(e)) return;
  if (Array.isArray(e.primitives) && e.primitives.length > 0 && !Array.isArray(e.grid)) {
    const s = tn(e.primitives);
    e.grid = Ht(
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
function we(e) {
  const t = {};
  if (!e || typeof e != "object") return t;
  for (const [n, a] of Object.entries(e)) {
    let r = "#888888";
    typeof a == "string" ? r = a : X(a) && typeof a.hex == "string" && (r = a.hex);
    const [s, o, i] = Z(r), f = Math.max(s, o, i), c = Math.min(s, o, i), l = f > 0 ? (f - c) / f : 0, m = (0.299 * s + 0.587 * o + 0.114 * i) / 255;
    if (l > 0.35)
      t[n] = s > i + 30 ? m > 0.45 ? "#d93848" : "#7a1c28" : m > 0.5 ? "#3ab4d6" : "#d9a441";
    else {
      const d = Math.max(16, Math.min(238, Math.round(m * 222 + 16))).toString(16).padStart(2, "0");
      t[n] = `#${d}${d}${d}`;
    }
  }
  return t;
}
function nn(e) {
  return e === "add" || e === "screen" ? e : "normal";
}
function rn(e) {
  return e === "sheen_sweep" || e === "flicker" || e === "pulse_expand" || e === "jitter_arc" || e === "spin_slash" ? e : "";
}
function on(e, t) {
  return e === "items" || e === "weaponVariants" || e === "vfx" ? e : t === "items" || t === "weaponVariants" || t === "vfx" ? t : "weaponVariants";
}
function an(e) {
  return e === "self_apply" || e === "field_deploy" || e === "thrown_attack" ? e : "thrown_attack";
}
function sn(e) {
  return e === "trajectory" || e === "impact" || e === "material_overlay" ? e : "trajectory";
}
function cn(e) {
  return e === "attacker" || e === "target" || e === "projectile" || e === "fullscreen" ? e : "target";
}
function ln(e, t) {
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
function Bn(e, t = {}) {
  const n = en(e, t.semanticCodec), a = t.creationMode ?? "character_token", r = t.subMode ?? "full_rig", s = t.now ?? (() => Date.now());
  if (a === "world_pack_asset") {
    const f = on(n.assetType, r), c = X(n.rig) ? n.rig : Array.isArray(n.layers) ? n : null;
    if (!c) throw new Error("世界观资产 JSON 缺少 rig 对象");
    if (c.stageW = Number(c.stageW) || (f === "items" ? 20 : 24), c.stageH = Number(c.stageH) || (f === "items" ? 20 : 24), Array.isArray(c.layers))
      for (const p of c.layers)
        X(p) && _e(
          p,
          Number(c.stageW),
          Number(c.stageH),
          t.semanticCodec
        );
    const l = le(c);
    if (!l.layers.length) throw new Error("世界观资产 Rig 不包含任何图层");
    l.mvuPalette = we(l.palette);
    const m = String(n.label || n.name || l.name || "自定义资产").trim(), u = String(n.id || f + "_" + s()).trim().replace(/[^a-zA-Z0-9_-]/g, "_"), d = String(n.matchRegex || m).trim(), g = {
      id: u,
      label: m,
      name: m,
      matchRegex: d,
      toneKey: String(n.toneKey || "GOLD").toUpperCase(),
      rig: l
    };
    return f === "items" ? g.mode = an(n.mode) : f === "weaponVariants" ? (g.parentWeaponKey = String(n.parentWeaponKey || "blade_sword").trim(), g.motionPreset = String(n.motionPreset || "melee_sweep").trim(), g.autoRoute = !!n.autoRoute) : (g.role = sn(n.role), g.anchor = cn(n.anchor), g.form = typeof n.form == "string" && n.form ? n.form : "斩击", g.elem = typeof n.elem == "string" && n.elem ? n.elem : "无"), { creationMode: a, assetType: f, entry: g, rig: l };
  }
  if (r === "part_patch" && t.baseRig) {
    const f = $e(t.baseRig), c = X(n.layer) ? n.layer : Array.isArray(n.layers) && X(n.layers[0]) ? n.layers[0] : null;
    if (c && _e(
      c,
      Number(t.baseRig.stageW) || 32,
      Number(t.baseRig.stageH) || 32,
      t.semanticCodec
    ), !c || !Array.isArray(c.grid) && !Array.isArray(c.frames))
      throw new Error("部件 JSON 缺少有效的 layer.yRows / primitives / grid 像素数据");
    const l = X(n.palette) ? n.palette : {}, m = {}, u = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    for (const [p, K] of Object.entries(l)) {
      if (p === ".") continue;
      let k = p;
      if (f.palette[k]) {
        for (const W of u)
          if (!f.palette[W]) {
            k = W;
            break;
          }
      }
      if (m[p] = k, typeof K == "string")
        f.palette[k] = { hex: K, name: `AI部件 ${K}`, group: "副API部件" };
      else if (X(K) && typeof K.hex == "string") {
        const W = {
          hex: K.hex,
          ...typeof K.name == "string" ? { name: K.name } : {},
          ...typeof K.group == "string" ? { group: K.group } : {}
        };
        f.palette[k] = W;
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
      blendMode: nn(c.blendMode),
      skipOutline: !!c.skipOutline,
      autoAnim: rn(c.autoAnim),
      flipX: !1,
      flipY: !1,
      opacity: 1,
      visible: !0,
      locked: !1,
      grid: ln(d, m)
    });
    const g = le(f);
    return g.mvuPalette = we(g.palette), { creationMode: a, mode: "part_patch", rig: g };
  }
  if (n.stageW = Number(n.stageW) || 32, n.stageH = Number(n.stageH) || 32, Array.isArray(n.layers))
    for (const f of n.layers)
      X(f) && _e(f, Number(n.stageW), Number(n.stageH), t.semanticCodec);
  const o = je(n);
  if (!o.ok) throw new Error("2.2 Rig 校验失败: " + o.errors.join("; "));
  const i = le(n);
  if (!i.layers.length) throw new Error("生成的 Rig 不包含任何图层");
  return i.mvuPalette = we(i.palette), { creationMode: a, mode: "full_rig", rig: i };
}
function $n(e = "", t = "character_token", n = "full_rig", a = () => Date.now()) {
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
  V as $,
  En as A,
  se as B,
  In as C,
  Rn as D,
  $e as E,
  le as F,
  St as G,
  Re as H,
  Wt as I,
  vt as J,
  re as K,
  Z as L,
  dt as M,
  Ye as N,
  je as O,
  Wn as P,
  ft as Q,
  Ht as R,
  Xn as S,
  Yn as T,
  Et as U,
  On as V,
  xn as W,
  Ln as X,
  Qt as Y,
  Pn as Z,
  q as _,
  Hn as a,
  $n as a0,
  Bn as a1,
  Yt as a2,
  Dn as a3,
  Cn as a4,
  Gn as a5,
  vn as b,
  yn as c,
  Mn as d,
  P as e,
  pn as f,
  Kn as g,
  bn as h,
  X as i,
  et as j,
  gn as k,
  mn as l,
  Sn as m,
  hn as n,
  un as o,
  dn as p,
  G as q,
  wn as r,
  _n as s,
  An as t,
  tt as u,
  kn as v,
  fn as w,
  Nn as x,
  Tn as y,
  Fn as z
};
