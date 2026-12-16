const Yt = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5]
];
function Y(e) {
  return e !== null && typeof e == "object" && !Array.isArray(e);
}
function G(e, t, n) {
  return e < t ? t : Math.min(e, n);
}
function Lt(e, t, n) {
  return e + (t - e) * G(n, 0, 1);
}
function Xt(e) {
  const t = G(e, 0, 1);
  return t * t;
}
function Dt(e) {
  const t = G(e, 0, 1);
  return 1 - (1 - t) * (1 - t);
}
function $t(e) {
  return 1 - (1 - G(e, 0, 1)) ** 3;
}
function jt(e) {
  const t = G(e, 0, 1);
  return t >= 1 ? 1 : 1 - 2 ** (-10 * t);
}
function Ce(e) {
  const t = String(e);
  let n = 2166136261;
  for (let a = 0; a < t.length; a++)
    n ^= t.charCodeAt(a), n = Math.imul(n, 16777619) >>> 0;
  return n >>> 0;
}
function Bt(e) {
  let t = e >>> 0 || 2654435769;
  return () => (t ^= t << 13 >>> 0, t ^= t >>> 17, t ^= t << 5 >>> 0, (t >>> 0) / 4294967296);
}
function B(e, t, n) {
  const a = G(n, 0, 1), r = String(e || "#181425").replace("#", ""), s = String(t || "#f7f1e1").replace("#", ""), o = (y, M, v) => {
    const u = parseInt(y.slice(M, M + 2), 16);
    return Number.isFinite(u) ? u : v;
  }, i = o(r, 0, 24), f = o(r, 2, 20), c = o(r, 4, 37), l = o(s, 0, 247), m = o(s, 2, 241), h = o(s, 4, 225), d = G(Math.round(i + (l - i) * a), 0, 255), g = G(Math.round(f + (m - f) * a), 0, 255), p = G(Math.round(c + (h - c) * a), 0, 255);
  return `#${d.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${p.toString(16).padStart(2, "0")}`;
}
function zt(e, t) {
  const n = String(e || "#181425").replace("#", ""), a = (i, f) => {
    const c = parseInt(n.slice(i, i + 2), 16);
    return Number.isFinite(c) ? c : f;
  }, r = a(0, 24), s = a(2, 20), o = a(4, 37);
  return `rgba(${r},${s},${o},${G(t, 0, 1).toFixed(3)})`;
}
function ge(e) {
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
const oe = Object.freeze({
  octopath_hd2d: ge({ name: "HD-2D 全彩" }),
  octopath_cinematic: ge({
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
  octopath_dawn: ge({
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
function Ut(e = "octopath_hd2d") {
  const t = /* @__PURE__ */ new Map();
  let n = e;
  const a = (r) => {
    const s = String(r || "").trim();
    return s && (t.has(s) || Object.hasOwn(oe, s)) ? s : "octopath_hd2d";
  };
  return {
    normalizePaletteId: a,
    registerPalette(r, s) {
      const o = String(r || "").trim();
      return o ? (t.set(o, s), !0) : !1;
    },
    getPalette(r) {
      const s = a(r || n);
      return t.get(s) ?? oe[s] ?? oe.octopath_hd2d;
    },
    listPaletteIds() {
      return [...Object.keys(oe), ...t.keys()];
    },
    setDefaultPaletteId(r) {
      return n = a(r), n;
    }
  };
}
function Vt(e, t) {
  return t === "RED" || t === "GOLD" || t === "CYAN" || t === "GREEN" || t === "VIOLET" ? e[t] : e.GOLD;
}
function Jt(e, t, n) {
  const a = n === "day" || n === "dusk" || n === "night" || n === "war" ? n : "night", r = t === "ruins" || t === "forest" || t === "town" || t === "mountain" || t === "castle" ? t : "ruins", s = e.DIORAMA.atmo[a], o = e.DIORAMA.biomes[r], i = a === "night" ? 0.46 : a === "war" ? 0.34 : a === "dusk" ? 0.24 : 0.08, f = a === "night" ? 0.48 : a === "war" ? 0.36 : a === "dusk" ? 0.24 : 0.12, c = a === "night" ? 0.26 : a === "war" ? 0.2 : 0.08;
  return {
    atmoKey: a,
    biomeKey: r,
    atmo: s,
    biome: {
      midDark: B(o.midDark, s.far2, i),
      midBase: B(o.midBase, s.far1, i * 0.85),
      midHi: B(o.midHi, s.farRim, i * 0.7),
      accent: B(o.accent, s.light, c),
      accentHi: B(o.accentHi, s.lightCore, c + 0.08),
      groundA: B(o.groundA, s.groundTint, f),
      groundB: B(o.groundB, s.groundTint, f),
      groundLine: B(o.groundLine, s.vigTint, f * 0.9),
      groundHi: B(o.groundHi, s.farRim, i * 0.55)
    }
  };
}
const qt = Object.freeze({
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
function Qt(e, t, n) {
  const a = `${e || ""} ${t || ""}`;
  return n === "field_deploy" ? /地雷|绊雷|陷阱|捕兽/.test(a) ? "trap" : "grenade" : n === "self_apply" ? /盾|甲/.test(a) ? "shield" : "flask" : /弩/.test(a) ? "crossbow" : /弓|箭/.test(a) ? "bow" : /手雷|炸弹|燃烧瓶|烟雾|闪光/.test(a) ? "grenade" : /霰弹|步枪|手枪|左轮|机枪|狙击|火枪|枪管|火器/.test(a) ? "gun" : /法杖|魔杖|权杖|法典|圣徽/.test(a) ? "staff" : /长矛|战矛|长枪|骑枪|长戟|标枪|矛|戟/.test(a) ? "spear" : /战斧|巨斧|斧|镰/.test(a) ? "axe" : /战锤|重锤|锤|槌|棍|棒/.test(a) ? "hammer" : /剑|刀|刃|匕首/.test(a) ? "sword" : /盾/.test(a) ? "shield" : "relic";
}
const Fe = Object.freeze({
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
}), Zt = Object.freeze({
  crit: ["00100", "01110", "11111", "01110", "00100"],
  heal: ["00100", "00100", "11111", "00100", "00100"],
  shield: ["11111", "11111", "11111", "01110", "00100"],
  true_d: ["00100", "01010", "10101", "01010", "00100"],
  cc: ["11111", "10001", "10101", "10001", "11111"],
  warp: ["10101", "01010", "10101", "01010", "10101"],
  ko: ["10001", "01010", "00100", "01010", "10001"]
});
function en(e, t = 1) {
  const n = String(e || "").toUpperCase();
  let a = 0;
  for (let r = 0; r < n.length; r++) {
    const s = n.charAt(r), o = Fe[s], i = o != null && o[0] ? o[0].length : 3;
    a += i * t + t;
  }
  return Math.max(0, a - t);
}
const tn = Object.freeze([
  { hi: "#f2c97d", mid: "#c48a3b", dark: "#784926", out: "#3b2117" },
  { hi: "#c98863", mid: "#8c4f38", dark: "#542a24", out: "#2e1618" },
  { hi: "#f07b6e", mid: "#c23f48", dark: "#702033", out: "#361321" },
  { hi: "#7fa8e8", mid: "#4266b0", dark: "#26386e", out: "#161e3d" },
  { hi: "#f2f5fa", mid: "#bcc7d9", dark: "#75829e", out: "#32384f" },
  { hi: "#8cd487", mid: "#459460", dark: "#235942", out: "#152e27" },
  { hi: "#d49bf5", mid: "#8d53bd", dark: "#4f2878", out: "#271540" },
  { hi: "#8c94b3", mid: "#505675", dark: "#2d304a", out: "#19192b" }
]), nn = Object.freeze([
  { hi: "#fff1e0", mid: "#f5c79e", dark: "#c98867", out: "#78463a", blush: "#f29b9b" },
  { hi: "#fbe4ca", mid: "#e8b387", dark: "#b87654", out: "#6b3c31", blush: "#e88b8b" },
  { hi: "#e6c29c", mid: "#c99368", dark: "#945d42", out: "#573128", blush: "#d67c7c" },
  { hi: "#f5ebec", mid: "#d9ccd4", dark: "#9e8fa3", out: "#574a63", blush: "#cf9cb8" }
]), rn = Object.freeze([
  { hi: "#d9a473", mid: "#9e643c", dark: "#5e3628", out: "#301a18" },
  { hi: "#c9d1de", mid: "#828da3", dark: "#4b526b", out: "#242738" },
  { hi: "#eb8967", mid: "#b8483c", dark: "#6e2329", out: "#36131c" },
  { hi: "#f2f7fc", mid: "#bcd0e3", dark: "#728ba8", out: "#33415c" }
]);
function on(e, t, n, a) {
  const r = Math.max(1, Number(e) || 320), s = Math.max(1, Number(t) || 96), o = Math.max(80, Math.floor(Number(n) || r / 2)), i = Math.max(40, Math.floor(Number(a) || s / 2)), f = G(o / 240, 0.56, 1), c = G(i / 72, 0.72, 1), l = Math.min(f, c), m = Math.min(r / o, s / i), h = r < 340 ? "compact" : r < 460 ? "mobile" : "wide", d = r < 430, g = h === "compact", p = G(Math.round(o * 0.06), 6, 16), y = G(Math.round(i * 0.11), 5, 10), M = G(Math.round(i * 0.07), 3, 6), v = {
    x0: p,
    x1: Math.max(p + 16, o - p),
    y0: y,
    y1: Math.max(y + 16, i - M),
    w: Math.max(16, o - p * 2),
    h: Math.max(16, i - y - M)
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
    tier: h,
    isNarrow: d,
    isCompact: g,
    padX: p,
    padTop: y,
    padBot: M,
    safeBox: v
  };
}
function an(e, t, n, a, r) {
  if (!r) return { x: e, y: t, fitScale: 1, clampedX: !1, clampedY: !1 };
  const s = Math.max(0, Number(n) || 0), o = Math.max(0, Number(a) || 0), i = s * 2 > r.w && s > 0 ? r.w / (s * 2) : 1, f = o * 2 > r.h && o > 0 ? r.h / (o * 2) : 1, c = Math.min(1, i, f), l = s * c, m = o * c, h = r.x0 + l, d = r.x1 - l, g = r.y0 + m, p = r.y1 - m, y = h <= d ? G(e, h, d) : (r.x0 + r.x1) / 2, M = g <= p ? G(t, g, p) : (r.y0 + r.y1) / 2;
  return { x: y, y: M, fitScale: c, clampedX: Math.abs(y - e) > 0.01, clampedY: Math.abs(M - t) > 0.01 };
}
const Pe = /* @__PURE__ */ new Set([
  "thermal_flame",
  "cryo_shard",
  "voltaic_arc",
  "holy_light",
  "shadow_void"
]), Ye = Object.freeze([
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
function sn() {
  const e = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Set(["realistic", "fantasy"]), n = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), r = (o) => {
    for (const [i, f] of n.entries())
      f.ownerPackId === o && n.delete(i);
    for (const [i, f] of a.entries())
      f.ownerPackId === o && a.delete(i);
  };
  for (const o of Ye)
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
      const i = s(o), f = (m) => {
        const h = /* @__PURE__ */ new Set();
        for (const d of i) {
          const g = m(d);
          if (g) for (const p of g) h.add(p);
        }
        return h.size ? [...h] : null;
      }, c = [];
      let l = !1;
      for (const m of i)
        if (m.semanticRules && c.push(...m.semanticRules), m.id === "fantasy" && (l = !0), m.allowedMaterials)
          for (const h of m.allowedMaterials)
            Pe.has(h) && (l = !0);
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
function ke(e, t) {
  const n = typeof e.id == "string" && e.id.trim() ? e.id.trim() : t;
  if (!n || !Y(e.rig)) return null;
  const a = String(e.toneKey ?? "GOLD").toUpperCase(), r = a === "RED" || a === "GOLD" || a === "CYAN" || a === "GREEN" || a === "VIOLET" ? a : "GOLD", s = String(e.label ?? e.name ?? n).trim(), o = String(e.matchRegex ?? s).trim(), i = e.rig, f = {
    id: typeof i.id == "string" ? i.id : n,
    name: typeof i.name == "string" ? i.name : s,
    stageW: typeof i.stageW == "number" ? i.stageW : 24,
    stageH: typeof i.stageH == "number" ? i.stageH : 24,
    outlineMode: i.outlineMode === "none" || i.outlineMode === "cq02" || i.outlineMode === "px1" || i.outlineMode === "selout" || i.outlineMode === "rim" ? i.outlineMode : "cq02",
    outlineRatio: typeof i.outlineRatio == "number" ? i.outlineRatio : 0.2,
    palette: Y(i.palette) ? i.palette : {},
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
function cn(e) {
  const t = Y(e) ? e : {}, n = String(t.packId || t.id || "pack_custom").trim().replace(/[^a-zA-Z0-9_-]/g, "_"), a = (r) => {
    const s = {};
    if (Array.isArray(r)) {
      for (const o of r)
        if (Y(o) && typeof o.id == "string" && o.id) {
          const i = ke(o, o.id);
          i && (s[i.id] = i);
        }
    } else if (Y(r)) {
      for (const [o, i] of Object.entries(r))
        if (Y(i)) {
          const f = ke(i, o);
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
const ln = "2.8.1", Le = ["none", "cq02", "px1", "selout", "rim"], Xe = [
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
], ue = new Set(Xe), De = new Set(Le), $e = /* @__PURE__ */ new Set([
  "sheen_sweep",
  "flicker",
  "pulse_expand",
  "jitter_arc",
  "spin_slash"
]), je = /* @__PURE__ */ new Set(["normal", "add", "screen"]);
function x(e, t) {
  const n = Number(e);
  return Number.isFinite(n) ? n : t;
}
function Te(e) {
  return JSON.parse(JSON.stringify(e));
}
function J(e) {
  return e == null || e === "" || e === ".";
}
function Be(e) {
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
function Z(e, t, n) {
  const a = e[t];
  return !a || n < 0 || n >= a.length ? "." : a[n] ?? ".";
}
function Q(e, t, n, a) {
  const r = e[t];
  r && n >= 0 && n < r.length && (r[n] = a);
}
function he(e, t) {
  if (t !== void 0 && Array.isArray(e.frames)) {
    const n = e.frames[t];
    if (n) return n;
  }
  return e.grid;
}
function ie(e) {
  return Array.isArray(e) ? e.length === 0 ? [] : Array.isArray(e[0]) ? e.map((t) => Array.isArray(t) ? [...t] : []) : [...e] : [];
}
function ce(e) {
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
function ee(e) {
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
function we(e, t, n, a) {
  const r = (o) => G(Math.round(o), 0, 255).toString(16).padStart(2, "0"), s = a === void 0 ? 255 : G(Math.round(a), 0, 255);
  return s >= 255 ? `#${r(e)}${r(t)}${r(n)}` : `#${r(e)}${r(t)}${r(n)}${r(s)}`;
}
function ze(e, t, n) {
  const a = G(e, 0, 255) / 255, r = G(t, 0, 255) / 255, s = G(n, 0, 255) / 255, o = Math.max(a, r, s), i = Math.min(a, r, s), f = (o + i) * 0.5;
  let c = 0, l = 0;
  if (o !== i) {
    const m = o - i;
    l = f > 0.5 ? m / (2 - o - i) : m / (o + i), o === a ? c = (r - s) / m + (r < s ? 6 : 0) : o === r ? c = (s - a) / m + 2 : c = (a - r) / m + 4, c *= 60;
  }
  return [c, l, f];
}
function Ue(e, t, n) {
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
function pe(e, t, n) {
  const a = (t - e + 540) % 360 - 180, r = G(a, -n, n);
  return (e + r + 360) % 360;
}
function ne(e, t) {
  const [n, a, r, s] = ee(e || "#888888"), [o, i, f] = ze(n, a, r), c = x(t == null ? void 0 : t.hueShiftHi, 14), l = x(t == null ? void 0 : t.hueShiftLo, 18), m = x(t == null ? void 0 : t.warmHue, 52), h = x(t == null ? void 0 : t.coolHue, 265), d = (T, b, w) => {
    const [O, I, W] = Ue(T, G(b, 0, 1), G(w, 0.05, 0.97));
    return we(O, I, W, s);
  }, g = f >= 0.72 && i <= 0.32, p = i > 0.06 ? pe(o, m, c) : o, y = g ? 238 : i > 0.06 ? pe(o, h, l) : 246, M = g ? 245 : i > 0.06 ? pe(o, h, l * 1.4) : 252, v = d(
    p,
    g ? i * 0.55 : i * 0.88,
    Math.min(0.96, f + 0.15 + (1 - f) * 0.14)
  ), u = we(n, a, r, s), K = d(
    y,
    g ? G(i * 0.45 + 0.07, 0.07, 0.22) : G(i * 1.02, 0, Math.min(0.85, i + 0.06)),
    g ? G(f - 0.16, 0.46, 0.78) : Math.max(0.15, f - 0.14)
  ), A = d(
    M,
    g ? G(i * 0.48 + 0.09, 0.09, 0.26) : G(i * 0.92, 0, Math.min(0.75, i + 0.04)),
    g ? G(f - 0.3, 0.3, 0.62) : Math.max(0.09, f - 0.26)
  ), k = d(
    M,
    g ? G(i * 0.42 + 0.1, 0.1, 0.24) : G(i * 0.55 + 0.08, 0.08, 0.4),
    g ? G(f * 0.42, 0.24, 0.36) : G(f * 0.34, 0.09, 0.22)
  );
  return { hi: v, mid: u, dark: K, deep: A, selout: k };
}
function Ve(e, t) {
  const n = /* @__PURE__ */ new Map();
  if (e && typeof e == "object")
    for (const [a, r] of Object.entries(e)) {
      if (J(a)) continue;
      const s = typeof r == "string" ? r : r && typeof r.hex == "string" ? r.hex : null;
      if (!s) continue;
      const o = t == null ? void 0 : t[a], i = typeof o == "string" ? o : o && typeof o.hex == "string" ? o.hex : null;
      n.set(a, ee(i ?? s));
    }
  if (t && typeof t == "object")
    for (const [a, r] of Object.entries(t)) {
      if (J(a) || n.has(a)) continue;
      const s = typeof r == "string" ? r : r && typeof r.hex == "string" ? r.hex : null;
      if (!s) continue;
      const o = ee(s);
      n.set(a, o), a.charCodeAt(0) === 35 && n.set(a.toLowerCase(), o);
    }
  return n;
}
function me(e, t) {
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
function Je(e) {
  if (e.boneRole && ue.has(e.boneRole)) return e.boneRole;
  const t = String(e.id || "").toLowerCase();
  return t.includes("head") ? "head" : t.includes("left_wing") || t.includes("wing_l") ? "wing_l" : t.includes("right_wing") || t.includes("wing_r") ? "wing_r" : t.includes("weapon") || t.includes("blade") || t.includes("staff") ? "weapon" : t.includes("arm") ? "arm" : t.includes("leg") || t.includes("thigh") ? "leg" : t.includes("cape") || t.includes("cloak") ? "cape" : t.includes("hair") || t.includes("ponytail") ? "hair" : t.includes("acc") || t.includes("hat") || t.includes("crown") || t.includes("ornament") ? "accessory" : "body";
}
function qe(e, t = "flicker", n) {
  if (!e || !Array.isArray(e.grid) || e.grid.length === 0) return [];
  const a = ce(e.baseGrid ?? e.grid), { gw: r, gh: s } = q(a);
  if (r === 0 || s === 0) return [];
  const o = Array.isArray(a[0]), i = G(Math.round(x(n == null ? void 0 : n.frameCount, 4)), 2, 8);
  let f = (n == null ? void 0 : n.highlightKey) || null;
  if (!f && (n != null && n.palette)) {
    let d = -1;
    for (const [g, p] of Object.entries(n.palette)) {
      const y = typeof p == "string" ? p : p && typeof p.hex == "string" ? p.hex : null;
      if (!y) continue;
      const [M, v, u] = ee(y), K = 0.299 * M + 0.587 * v + 0.114 * u;
      K > d && (d = K, f = g);
    }
  }
  !f && o && (f = "#ffffff");
  const c = () => Array.from({ length: s }, () => new Array(r).fill(".")), l = (d) => o ? d : d.map((g) => g.join("")), m = (d, g) => d >= 0 && d < s && g >= 0 && g < r ? V(a, d, g) : ".", h = [];
  for (let d = 0; d < i; d++) {
    if (d === 0) {
      h.push(ie(a));
      continue;
    }
    const g = c();
    if (t === "sheen_sweep") {
      const p = r + s, y = Math.round((d - 1) / Math.max(1, i - 2) * (p - 1));
      for (let M = 0; M < s; M++)
        for (let v = 0; v < r; v++) {
          const u = m(M, v);
          if (u === ".") continue;
          const K = v + (s - 1 - M) - y;
          Q(g, M, v, f && Math.abs(K) <= 1 ? f : u);
        }
    } else if (t === "flicker")
      for (let p = 0; p < s; p++)
        for (let y = 0; y < r; y++) {
          const M = m(p, y);
          if (M === ".") continue;
          const v = p < Math.ceil(s * 0.55), u = Math.round(Math.sin(y * 1.45 + d * 1.85)), K = v && u > 0 ? 1 : 0, A = G(p - K, 0, s - 1);
          Q(
            g,
            A,
            y,
            d % 2 === 1 && v && f && (y + d) % 4 === 0 ? f : M
          );
        }
    else if (t === "pulse_expand") {
      const y = (i === 4 ? [1, 1.08, 1.15, 1.05] : Array.from(
        { length: i },
        (u, K) => 1 + 0.16 * Math.sin(K / Math.max(1, i - 1) * Math.PI)
      ))[d] ?? 1, M = (r - 1) * 0.5, v = (s - 1) * 0.5;
      for (let u = 0; u < s; u++)
        for (let K = 0; K < r; K++) {
          const A = Math.round(v + (u - v) / y), k = Math.round(M + (K - M) / y), T = m(A, k);
          T !== "." && Q(
            g,
            u,
            K,
            d === 2 && f && Math.abs(u - v) <= 1 && Math.abs(K - M) <= 1 ? f : T
          );
        }
    } else if (t === "jitter_arc")
      for (let p = 0; p < s; p++) {
        const y = (p + d) % 3 === 0 ? d % 2 === 0 ? 1 : -1 : 0;
        for (let M = 0; M < r; M++) {
          const v = m(p, M);
          if (v === ".") continue;
          const u = G(M + y, 0, r - 1);
          Q(g, p, u, d === 2 && f && (p + M) % 4 === 0 ? f : v);
        }
      }
    else if (t === "spin_slash") {
      const p = d / i * Math.PI * 2, y = Math.cos(p), M = Math.sin(p), v = (r - 1) * 0.5, u = (s - 1) * 0.5;
      for (let K = 0; K < s; K++)
        for (let A = 0; A < r; A++) {
          const k = A - v, T = K - u, b = Math.round(v + k * y + T * M), w = Math.round(u - k * M + T * y), O = m(w, b);
          O !== "." && Q(g, K, A, O);
        }
    } else
      for (let p = 0; p < s; p++)
        for (let y = 0; y < r; y++)
          Q(g, p, y, m(p, y));
    h.push(l(g));
  }
  return h;
}
function Oe(e) {
  const t = [], n = [];
  if (!Y(e))
    return { ok: !1, errors: ["rig must be a non-null object"], warnings: n };
  if ((!Number.isFinite(Number(e.stageW)) || Number(e.stageW) <= 0) && t.push("stageW must be a positive number"), (!Number.isFinite(Number(e.stageH)) || Number(e.stageH) <= 0) && t.push("stageH must be a positive number"), !Array.isArray(e.layers))
    t.push("layers must be an array");
  else {
    const a = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
    for (let s = 0; s < e.layers.length; s++) {
      const o = e.layers[s];
      if (!Y(o)) {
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
          for (let h = 1; h < o.grid.length; h++) {
            const d = o.grid[h];
            if ((typeof d == "string" || Array.isArray(d) ? d.length : -1) !== m) {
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
      typeof o.blendMode == "string" && o.blendMode && !je.has(o.blendMode) && n.push(`layers[${s}] (${i || s}) has unknown blendMode: ${o.blendMode}`), typeof o.boneRole == "string" && o.boneRole && !ue.has(o.boneRole) && n.push(`layers[${s}] (${i || s}) has unknown boneRole: ${o.boneRole}`);
    }
    for (const s of e.layers) {
      if (!Y(s) || typeof s.parentId != "string" || !s.parentId) continue;
      const o = typeof s.id == "string" ? s.id : "", i = r.get(s.parentId);
      if (!i) {
        n.push(`layer ${o} references missing parentId: ${s.parentId}`);
        continue;
      }
      typeof s.attachSocket == "string" && s.attachSocket && (!Y(i.sockets) || !i.sockets[s.attachSocket]) && n.push(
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
function ae(e) {
  const t = Y(e) ? e : {}, n = G(x(t.stageW, 32), 1, 256), a = G(x(t.stageH, 32), 1, 256), r = String(t.outlineMode ?? "none"), s = De.has(r) ? r : "none", o = G(x(t.outlineRatio, 0.2), 0.02, 1), i = {};
  if (Y(t.palette))
    for (const [h, d] of Object.entries(t.palette))
      J(h) || (typeof d == "string" ? i[h] = { hex: d, name: h } : Y(d) && typeof d.hex == "string" && (i[h] = {
        hex: d.hex,
        ...typeof d.name == "string" ? { name: d.name } : {},
        ...typeof d.group == "string" ? { group: d.group } : {}
      }));
  const f = Array.isArray(t.layers) ? t.layers : [], c = [], l = /* @__PURE__ */ new Set();
  for (let h = 0; h < f.length; h++) {
    const d = f[h];
    if (!Y(d)) continue;
    let g = String(d.id || `layer_${h}`).trim();
    l.has(g) && (g = `${g}_${h}`), l.add(g);
    const p = String(d.blendMode ?? "normal"), y = p === "add" || p === "screen" ? p : "normal", M = d.skipOutline !== void 0 ? !!d.skipOutline : y === "add";
    let v = [];
    Array.isArray(d.grid) ? v = ie(d.grid) : Array.isArray(d.frames) && d.frames.length > 0 && Array.isArray(d.frames[0]) && (v = ie(d.frames[0]));
    const u = String(d.autoAnim ?? ""), K = $e.has(u) ? u : "", A = Y(d.sockets) ? Object.fromEntries(
      Object.entries(d.sockets).map(([T, b]) => Array.isArray(b) && b.length >= 2 ? [T, { x: Number(b[0]) || 0, y: Number(b[1]) || 0 }] : Y(b) ? [T, { x: Number(b.x) || 0, y: Number(b.y) || 0 }] : null).filter((T) => T !== null)
    ) : void 0, k = {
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
      blendMode: y,
      skipOutline: M,
      grid: v,
      ...typeof d.zIndex == "number" && Number.isFinite(d.zIndex) ? { zIndex: d.zIndex } : {},
      ...typeof d.boneRole == "string" && ue.has(d.boneRole) ? { boneRole: d.boneRole } : {},
      ...typeof d.attachSocket == "string" && d.attachSocket ? { attachSocket: d.attachSocket } : {},
      ...A ? { sockets: A } : {},
      ...d.spring === !0 || Y(d.spring) ? { spring: d.spring } : {},
      ...Y(d.rigAnim) ? { rigAnim: d.rigAnim } : {},
      ...K ? { autoAnim: K } : {},
      ...typeof d.fps == "number" && Number.isFinite(d.fps) ? { fps: G(d.fps, 1, 60) } : {},
      ...typeof d.loop == "boolean" ? { loop: d.loop } : {},
      ...Y(d.anim) ? { anim: d.anim } : {},
      ...Y(d.paletteOverride) ? { paletteOverride: d.paletteOverride } : {},
      ...typeof d.coverFace == "boolean" ? { coverFace: d.coverFace } : {},
      ...typeof d.rimStyle == "string" ? { rimStyle: d.rimStyle } : {}
    };
    Array.isArray(d.frames) && d.frames.length > 0 ? k.frames = d.frames.map((T) => ie(T)) : K && (k.baseGrid = ie(v), k.frames = qe(k, K, { palette: i })), c.push(k);
  }
  const m = new Map(c.map((h) => [h.id, h]));
  for (const h of c) {
    if (!h.parentId || !m.has(h.parentId) || h.parentId === h.id) {
      h.parentId = null;
      continue;
    }
    const d = /* @__PURE__ */ new Set([h.id]);
    let g = m.get(h.parentId);
    for (; g != null && g.parentId; ) {
      if (d.has(g.id)) {
        h.parentId = null;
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
    ...Y(t.mvuPalette) ? { mvuPalette: { ...t.mvuPalette } } : {},
    ...Y(t.anim) ? { anim: t.anim } : {},
    ...Y(t.clips) ? { clips: t.clips } : {},
    layers: c
  };
}
function Qe(e, t) {
  return [
    e[0] * t[0] + e[2] * t[1],
    e[1] * t[0] + e[3] * t[1],
    e[0] * t[2] + e[2] * t[3],
    e[1] * t[2] + e[3] * t[3],
    e[0] * t[4] + e[2] * t[5] + e[4],
    e[1] * t[4] + e[3] * t[5] + e[5]
  ];
}
function Ze(e) {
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
function _e(e, t, n) {
  const { gw: a, gh: r } = q(t ?? e.grid), s = a * e.pivotX, o = r * e.pivotY, i = n ? n.x + e.x : e.x + s, f = n ? n.y + e.y : e.y + o, c = e.angle * Math.PI / 180, l = Math.cos(c), m = Math.sin(c), h = l * e.scaleX, d = m * e.scaleX, g = -m * e.scaleY, p = l * e.scaleY;
  return [h, d, g, p, i - (h * s + g * o), f - (d * s + p * o)];
}
function Ie(e, t) {
  const n = new Map(e.layers.map((i) => [i.id, i])), a = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), s = !!(t != null && t.snapToPixelGrid), o = (i) => {
    const f = a.get(i.id);
    if (f) return f;
    if (r.has(i.id)) {
      const g = [1, 0, 0, 1, 0, 0];
      return { mat: g, inv: g, opacity: G(i.opacity, 0, 1) };
    }
    r.add(i.id);
    const c = me(i, t);
    let l, m = G(i.opacity, 0, 1);
    const h = i.parentId ? n.get(i.parentId) : void 0;
    if (h) {
      const g = o(h), p = i.attachSocket && h.sockets ? h.sockets[i.attachSocket] ?? null : null, y = _e(i, c, p);
      l = Qe(g.mat, y), m *= g.opacity;
    } else
      l = _e(i, c, null);
    s && (l = [l[0], l[1], l[2], l[3], Math.round(l[4]), Math.round(l[5])]);
    const d = { mat: l, inv: Ze(l), opacity: m };
    return r.delete(i.id), a.set(i.id, d), d;
  };
  for (const i of e.layers) o(i);
  return a;
}
function et(e, t) {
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
function tt(e, t) {
  const n = G(e, 0, 1);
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
function fn(e, t, n = "idle") {
  if (!n || n === "none") return e;
  const a = Number.isFinite(t) ? t : 0, r = Math.sin(a * 3.4), s = Math.sin(a * 1.7), o = e.layers.map((i) => {
    const f = { ...i };
    if (i.rigAnim && typeof i.rigAnim == "object") {
      const l = i.rigAnim, m = x(l.phase, 0);
      if (l.bobY && (f.y = x(i.y, 0) + Math.sin(a * x(l.bobFreq, 3.4) + m) * x(l.bobY, 0)), l.bobX && (f.x = x(i.x, 0) + Math.sin(a * x(l.bobXFreq, 1.7) + m) * x(l.bobX, 0)), l.swayAngle && (f.angle = x(i.angle, 0) + Math.sin(a * x(l.swayFreq, 1.7) + m) * x(l.swayAngle, 0)), l.scalePulse) {
        const h = 1 + Math.sin(a * x(l.pulseFreq, 3.4) + m) * x(l.scalePulse, 0);
        f.scaleX = x(i.scaleX, 1) * h, f.scaleY = x(i.scaleY, 1) * h;
      }
      return f;
    }
    const c = Je(i);
    return c === "static" || (n === "idle" ? c === "head" ? (f.y = x(i.y, 0) + r * 0.14, f.angle = x(i.angle, 0) + s * 1.6) : c === "wing_l" ? (f.angle = x(i.angle, 0) + r * 2.4, f.y = x(i.y, 0) + r * 0.1) : c === "wing_r" ? (f.angle = x(i.angle, 0) - r * 2.4, f.y = x(i.y, 0) + r * 0.1) : c === "arm" || c === "weapon" ? (f.y = x(i.y, 0) + r * 0.12, f.angle = x(i.angle, 0) + s * 2.2) : c === "cape" || c === "hair" || c === "accessory" ? (f.angle = x(i.angle, 0) + Math.sin(a * 2.4 - 0.6) * 2.8, f.y = x(i.y, 0) + r * 0.1) : c === "prop" ? f.y = x(i.y, 0) + r * 0.16 : c !== "leg" && (f.y = x(i.y, 0) + r * 0.08) : n === "float" && (f.y = x(i.y, 0) + r * 0.45, c === "head" ? f.angle = x(i.angle, 0) + s * 2 : (c === "cape" || c === "hair") && (f.angle = x(i.angle, 0) + Math.sin(a * 3.4 - 0.8) * 4))), f;
  });
  return { ...e, layers: o };
}
function dn(e, t) {
  const n = G(x(t, 0), 0, 1), a = e.layers.map((r) => {
    const s = r.anim ?? (r.parentId ? void 0 : e.anim);
    if (!s) return r;
    const o = tt(n, s.ease ?? "easeOutCubic"), i = { ...r };
    if (s.dx !== void 0 && (i.x = x(r.x, 0) + x(s.dx, 0) * o), s.dy !== void 0 && (i.y = x(r.y, 0) + x(s.dy, 0) * o), s.angleFrom !== void 0 || s.angleTo !== void 0) {
      const c = x(s.angleFrom, x(r.angle, 0)), l = x(s.angleTo, c);
      i.angle = c + (l - c) * o;
    }
    if (s.scaleFrom !== void 0 || s.scaleTo !== void 0) {
      const c = x(s.scaleFrom, 1), l = x(s.scaleTo, c), m = c + (l - c) * o;
      i.scaleX = x(r.scaleX, 1) * m, i.scaleY = x(r.scaleY, 1) * m;
    }
    let f = x(r.opacity, 1);
    if (s.alphaFrom !== void 0 || s.alphaTo !== void 0) {
      const c = x(s.alphaFrom, 1), l = x(s.alphaTo, c);
      f *= c + (l - c) * o;
    }
    return s.fadeOutAfter !== void 0 && n > s.fadeOutAfter && s.fadeOutAfter < 1 && (f *= G(1 - (n - s.fadeOutAfter) / (1 - s.fadeOutAfter), 0, 1)), i.opacity = G(f, 0, 1), i;
  });
  return { ...e, layers: a };
}
function Se(e, t, n, a, r, s, o) {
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
  const h = i + m * (1 - i);
  h <= 1e-6 || (e[t] = Math.round((n * i + f * m * (1 - i)) / h), e[t + 1] = Math.round((a * i + c * m * (1 - i)) / h), e[t + 2] = Math.round((r * i + l * m * (1 - i)) / h), e[t + 3] = Math.round(h * 255));
}
function We(e, t, n) {
  if (J(e)) return null;
  const a = t.get(e);
  if (a) return a;
  if (Be(e)) {
    const r = t.get(e.toLowerCase());
    if (r) return r;
    let s = n.get(e);
    return s || (s = ee(e), n.set(e, s)), s;
  }
  return null;
}
function nt(e, t, n, a, r, s, o, i) {
  if (!a.visible || r.opacity <= 1e-3) return;
  const f = me(a, i), { gw: c, gh: l } = q(f);
  if (c === 0 || l === 0) return;
  const m = i.pixelScale, h = i.padPx, d = r.mat, g = /* @__PURE__ */ new Map(), p = r.opacity;
  if (Math.abs(d[0] - 1) < 1e-5 && Math.abs(d[1]) < 1e-5 && Math.abs(d[2]) < 1e-5 && Math.abs(d[3] - 1) < 1e-5) {
    const _ = h + d[4] * m, H = h + d[5] * m;
    for (let R = 0; R < l; R++) {
      const N = a.flipY ? l - 1 - R : R, S = Math.max(0, Math.ceil(H + R * m - 0.5)), E = Math.min(n, Math.ceil(H + (R + 1) * m - 0.5));
      if (!(S >= E))
        for (let P = 0; P < c; P++) {
          const C = a.flipX ? c - 1 - P : P, F = We(V(f, N, C), s, g);
          if (!F || F[3] === 0) continue;
          const X = Math.max(0, Math.ceil(_ + P * m - 0.5)), D = Math.min(t, Math.ceil(_ + (P + 1) * m - 0.5));
          if (X >= D) continue;
          const z = Math.round(F[3] * p);
          if (!(z <= 0)) {
            X < o.minX && (o.minX = X), D - 1 > o.maxX && (o.maxX = D - 1), S < o.minY && (o.minY = S), E - 1 > o.maxY && (o.maxY = E - 1), o.empty = !1;
            for (let L = S; L < E; L++) {
              let $ = (L * t + X) * 4;
              for (let j = X; j < D; j++)
                Se(e, $, F[0], F[1], F[2], z, a.blendMode), $ += 4;
            }
          }
        }
    }
    return;
  }
  const M = r.inv;
  if (!M) return;
  const v = [
    [0, 0],
    [c, 0],
    [0, l],
    [c, l]
  ];
  let u = t, K = -1, A = n, k = -1;
  for (const [_, H] of v) {
    const R = d[0] * _ + d[2] * H + d[4], N = d[1] * _ + d[3] * H + d[5], S = h + R * m, E = h + N * m;
    S < u && (u = S), S > K && (K = S), E < A && (A = E), E > k && (k = E);
  }
  const T = G(Math.floor(u) - 1, 0, t - 1), b = G(Math.ceil(K) + 1, 0, t - 1), w = G(Math.floor(A) - 1, 0, n - 1), O = G(Math.ceil(k) + 1, 0, n - 1);
  if (T > b || w > O) return;
  const I = (_, H) => {
    const R = (_ - h) / m, N = (H - h) / m, S = M[0] * R + M[2] * N + M[4], E = M[1] * R + M[3] * N + M[5];
    if (S < 0 || S >= c || E < 0 || E >= l) return ".";
    const P = a.flipX ? c - 1 - Math.floor(S) : Math.floor(S), C = a.flipY ? l - 1 - Math.floor(E) : Math.floor(E);
    return V(f, C, P);
  }, W = i.rotQuality === "smooth2x";
  for (let _ = w; _ <= O; _++)
    for (let H = T; H <= b; H++) {
      let R = ".";
      if (W) {
        const E = I(H + 0.25, _ + 0.25), P = I(H + 0.75, _ + 0.25), C = I(H + 0.25, _ + 0.75), F = I(H + 0.75, _ + 0.75), X = [E, P, C, F];
        let D = 0, z = 0;
        for (let L = 0; L < X.length; L++) {
          const $ = X[L];
          if (!$ || J($)) continue;
          D++;
          let j = 1;
          for (let U = L + 1; U < 4; U++)
            X[U] === $ && j++;
          j > z && (z = j, R = $);
        }
        D < 2 && (R = ".");
      } else
        R = I(H + 0.5, _ + 0.5);
      const N = We(R, s, g);
      if (!N || N[3] === 0) continue;
      const S = Math.round(N[3] * p);
      S <= 0 || (H < o.minX && (o.minX = H), H > o.maxX && (o.maxX = H), _ < o.minY && (o.minY = _), _ > o.maxY && (o.maxY = _), o.empty = !1, Se(e, (_ * t + H) * 4, N[0], N[1], N[2], S, a.blendMode));
    }
}
function rt(e, t, n = 0.2) {
  if (t === "none") return 0;
  const a = G(x(n, 0.2), 0.02, 1);
  return t === "cq02" || t === "selout" ? Math.max(1, Math.round(e * a)) : t === "px1" ? Math.max(1, Math.round(e)) : t === "rim" ? Math.max(1, Math.round(e * 0.35)) : 1;
}
function ot(e, t, n, a, r, s) {
  if (r.mode === "none") return;
  const o = rt(a, r.mode, r.ratio ?? 0.2);
  if (o <= 0) return;
  const i = r.bbox;
  if (i && (i.empty || i.minX > i.maxX)) return;
  const f = t * n, c = s && s.alpha.length >= f ? s.alpha : new Uint8Array(f), l = s && s.tmp.length >= f ? s.tmp : new Uint8Array(f), m = s && s.dil.length >= f ? s.dil : new Uint8Array(f), h = i ? Math.max(0, i.minX - o) : 0, d = i ? Math.min(t - 1, i.maxX + o) : t - 1, g = i ? Math.max(0, i.minY - o) : 0, p = i ? Math.min(n - 1, i.maxY + o) : n - 1, y = Math.max(0, h - o), M = Math.min(t - 1, d + o), v = Math.max(0, g - o), u = Math.min(n - 1, p + o);
  for (let w = v; w <= u; w++) {
    const O = w * t;
    for (let I = y; I <= M; I++) {
      const W = O + I;
      c[W] = (e[W * 4 + 3] ?? 0) > 128 ? 1 : 0, l[W] = 0, m[W] = 0;
    }
  }
  for (let w = g; w <= p; w++) {
    const O = w * t;
    let I = 0;
    const W = Math.max(0, h - o), _ = Math.min(t - 1, h + o);
    for (let H = W; H <= _; H++) I += c[O + H] ?? 0;
    for (let H = h; H <= d; H++) {
      l[O + H] = I > 0 ? 1 : 0;
      const R = H + o + 1, N = H - o;
      R < t && (I += c[O + R] ?? 0), N >= 0 && (I -= c[O + N] ?? 0);
    }
  }
  for (let w = h; w <= d; w++) {
    let O = 0;
    const I = Math.max(0, g - o), W = Math.min(n - 1, g + o);
    for (let _ = I; _ <= W; _++) O += l[_ * t + w] ?? 0;
    for (let _ = g; _ <= p; _++) {
      m[_ * t + w] = O > 0 ? 1 : 0;
      const H = _ + o + 1, R = _ - o;
      H < n && (O += l[H * t + w] ?? 0), R >= 0 && (O -= l[R * t + w] ?? 0);
    }
  }
  const K = typeof r.outlineColor == "string" ? ee(r.outlineColor) : r.outlineColor ?? (r.mode === "rim" ? [236, 239, 233, 255] : [10, 10, 14, 255]);
  let A = t, k = -1, T = n, b = -1;
  if (r.mode === "selout") {
    const w = G(x(r.seloutHueShift, 0), 0, 1), O = 0.42 - w * 0.1, I = 0.42 - w * 0.05, W = 0.45 + w * 0.14, _ = Math.round(w * 14), H = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
      [1, 1],
      [-1, 1],
      [1, -1],
      [-1, -1]
    ];
    for (let R = g; R <= p; R++) {
      const N = R * t;
      for (let S = h; S <= d; S++) {
        const E = N + S;
        if (!m[E] || c[E]) continue;
        let P = 0, C = 0, F = 0, X = 0;
        for (const [z, L] of H) {
          const $ = S + z * o, j = R + L * o;
          if ($ >= 0 && $ < t && j >= 0 && j < n) {
            const U = j * t + $;
            c[U] && (P += e[U * 4] ?? 0, C += e[U * 4 + 1] ?? 0, F += e[U * 4 + 2] ?? 0, X++);
          }
        }
        if (X === 0) {
          const z = Math.max(1, o >> 1);
          for (const [L, $] of H) {
            const j = S + L * z, U = R + $ * z;
            if (j >= 0 && j < t && U >= 0 && U < n) {
              const te = U * t + j;
              c[te] && (P += e[te * 4] ?? 0, C += e[te * 4 + 1] ?? 0, F += e[te * 4 + 2] ?? 0, X++);
            }
          }
        }
        const D = E * 4;
        X > 0 ? (e[D] = G(Math.round(P / X * O), 0, 255), e[D + 1] = G(Math.round(C / X * I), 0, 255), e[D + 2] = G(Math.round(F / X * W) + _, 0, 255), e[D + 3] = 255) : (e[D] = 16, e[D + 1] = 16, e[D + 2] = 22, e[D + 3] = 255), S < A && (A = S), S > k && (k = S), R < T && (T = R), R > b && (b = R);
      }
    }
  } else
    for (let w = g; w <= p; w++) {
      const O = w * t;
      for (let I = h; I <= d; I++) {
        const W = O + I;
        if (m[W] && !c[W]) {
          const _ = W * 4;
          e[_] = K[0], e[_ + 1] = K[1], e[_ + 2] = K[2], e[_ + 3] = K[3], I < A && (A = I), I > k && (k = I), w < T && (T = w), w > b && (b = w);
        }
      }
    }
  i && A <= k && (A < i.minX && (i.minX = A), k > i.maxX && (i.maxX = k), T < i.minY && (i.minY = T), b > i.maxY && (i.maxY = b), i.empty = !1);
}
function it(e, t) {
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
function un(e) {
  const t = (e == null ? void 0 : e.lutCacheSize) ?? 32, n = (e == null ? void 0 : e.frameCacheSize) ?? 24, a = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  let s = new Uint8ClampedArray(0), o = new Uint8Array(0), i = new Uint8Array(0), f = new Uint8Array(0);
  const c = (l, m) => {
    const h = it(l, m), d = a.get(h);
    if (d)
      return a.delete(h), a.set(h, d), d;
    const g = Ve(l, m);
    if (a.set(h, g), a.size > t) {
      const p = a.keys().next().value;
      p !== void 0 && a.delete(p);
    }
    return g;
  };
  return {
    renderToBuffer(l, m) {
      const h = m ?? {};
      if (h.cacheKey) {
        const _ = r.get(h.cacheKey);
        if (_)
          return r.delete(h.cacheKey), r.set(h.cacheKey, _), { ..._, cacheHit: !0 };
      }
      const d = Math.max(1, Number(h.pixelScale) || 30), g = Math.max(0, Math.round(Number(h.padPx) || 0)), p = h.outlineMode ?? l.outlineMode, y = h.outlineRatio ?? l.outlineRatio, M = h.snapToPixelGrid !== void 0 ? !!h.snapToPixelGrid : p === "none";
      let v, u, K, A;
      if (h.isolatedLayerId) {
        const _ = l.layers.find((S) => S.id === h.isolatedLayerId), H = _ ? me(_, h) : [], { gw: R, gh: N } = q(H);
        if (v = Math.max(1, (R + 2) * d + g * 2), u = Math.max(1, (N + 2) * d + g * 2), K = _ ? [_] : [], A = /* @__PURE__ */ new Map(), _) {
          const S = [1, 0, 0, 1, 1, 1];
          A.set(_.id, {
            mat: S,
            inv: [1, 0, 0, 1, -1, -1],
            opacity: G(_.opacity, 0, 1)
          });
        }
      } else
        v = Math.max(1, Math.round(l.stageW * d) + g * 2), u = Math.max(1, Math.round(l.stageH * d) + g * 2), K = et(l.layers), A = Ie(l, {
          ...h.frameIndex !== void 0 ? { frameIndex: h.frameIndex } : {},
          ...h.progress !== void 0 ? { progress: h.progress } : {},
          ...h.timeSec !== void 0 ? { timeSec: h.timeSec } : {},
          snapToPixelGrid: M
        });
      const k = v * u * 4, T = v * u;
      s.length < k && (s = new Uint8ClampedArray(k)), o.length < T && (o = new Uint8Array(T)), i.length < T && (i = new Uint8Array(T)), f.length < T && (f = new Uint8Array(T));
      const b = s.subarray(0, k);
      b.fill(0);
      const w = { minX: v, minY: u, maxX: -1, maxY: -1, empty: !0 }, O = [], I = (_) => {
        const H = A.get(_.id);
        if (!H) return;
        const R = _.paletteOverride || h.paletteOverride ? { ..._.paletteOverride ?? {}, ...h.paletteOverride ?? {} } : null, N = c(l.palette, R);
        nt(b, v, u, _, H, N, w, {
          pixelScale: d,
          padPx: g,
          rotQuality: h.rotQuality ?? "nearest",
          ...h.frameIndex !== void 0 ? { frameIndex: h.frameIndex } : {},
          ...h.progress !== void 0 ? { progress: h.progress } : {},
          ...h.timeSec !== void 0 ? { timeSec: h.timeSec } : {}
        });
      };
      for (const _ of K)
        _.skipOutline ? O.push(_) : I(_);
      p !== "none" && !w.empty && ot(
        b,
        v,
        u,
        d,
        {
          mode: p,
          ratio: y,
          ...h.outlineColor ? { outlineColor: h.outlineColor } : {},
          ...h.seloutHueShift !== void 0 ? { seloutHueShift: h.seloutHueShift } : {},
          bbox: w
        },
        { alpha: o, tmp: i, dil: f }
      );
      for (const _ of O) I(_);
      const W = {
        width: v,
        height: u,
        data: h.cacheKey ? new Uint8ClampedArray(b) : b,
        bbox: w,
        cacheHit: !1
      };
      if (h.cacheKey && (r.set(h.cacheKey, W), r.size > n)) {
        const _ = r.keys().next().value;
        _ !== void 0 && r.delete(_);
      }
      return W;
    },
    clearCache() {
      a.clear(), r.clear();
    },
    dispose() {
      a.clear(), r.clear(), s = new Uint8ClampedArray(0), o = new Uint8Array(0), i = new Uint8Array(0), f = new Uint8Array(0);
    }
  };
}
function at(e) {
  const t = (n) => n.map((a) => typeof a == "string" ? a.split("") : [...a]);
  return e.grid = t(e.grid), Array.isArray(e.frames) && (e.frames = e.frames.map((n) => t(n))), e;
}
function Ne(e, t, n, a, r, s) {
  const o = he(e, r), { gw: i, gh: f } = q(o);
  if (n < 0 || n >= f || t < 0 || t >= i) return !1;
  const c = J(a) ? "." : a;
  if (c.length > 1 && typeof o[0] == "string" && (s == null ? void 0 : s.autoUpgrade) !== !1)
    return at(e), Ne(e, t, n, c, r, { autoUpgrade: !1 });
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
function hn(e, t) {
  const n = Math.max(0, Math.round(x(t == null ? void 0 : t.pad, 0))), a = ce(e), { gw: r, gh: s } = q(a), o = Array.isArray(a[0]);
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
  const m = c - i + 1 + n * 2, h = l - f + 1 + n * 2;
  if (o) {
    const g = [];
    for (let p = 0; p < h; p++) {
      const y = f + (p - n), M = new Array(m);
      for (let v = 0; v < m; v++) {
        const u = i + (v - n);
        M[v] = y >= f && y <= l && u >= i && u <= c ? V(a, y, u) : ".";
      }
      g.push(M);
    }
    return {
      grid: g,
      offsetX: i - n,
      offsetY: f - n,
      width: m,
      height: h,
      empty: !1
    };
  }
  const d = [];
  for (let g = 0; g < h; g++) {
    const p = f + (g - n);
    let y = "";
    for (let M = 0; M < m; M++) {
      const v = i + (M - n);
      y += p >= f && p <= l && v >= i && v <= c && V(a, p, v).charAt(0) || ".";
    }
    d.push(y);
  }
  return {
    grid: d,
    offsetX: i - n,
    offsetY: f - n,
    width: m,
    height: h,
    empty: !1
  };
}
function st(e, t, n, a) {
  const r = he(e, a == null ? void 0 : a.frameIndex), { gw: s, gh: o } = q(r), i = new Uint8Array(s * o), f = [], c = { minX: s, minY: o, maxX: -1, maxY: -1 };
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
  ], h = [[t, n]];
  for (; h.length > 0; ) {
    const d = h.pop();
    if (!d) break;
    const g = d[0], p = d[1];
    if (g < 0 || g >= s || p < 0 || p >= o) continue;
    const y = p * s + g;
    if (i[y]) continue;
    const M = V(r, p, g);
    if (!J(M)) {
      i[y] = 1, f.push([g, p]), g < c.minX && (c.minX = g), g > c.maxX && (c.maxX = g), p < c.minY && (c.minY = p), p > c.maxY && (c.maxY = p);
      for (const [v, u] of m) h.push([g + v, p + u]);
    }
  }
  return { coords: f, mask: i, width: s, height: o, bounds: c };
}
function ct(e, t, n) {
  const a = he(e, n == null ? void 0 : n.frameIndex), r = ce(a), { gw: s, gh: o } = q(r);
  if (s === 0 || o === 0) return null;
  const i = Array.isArray(r[0]), f = new Uint8Array(s * o);
  if (t instanceof Uint8Array) {
    const A = Math.min(f.length, t.length);
    for (let k = 0; k < A; k++) f[k] = t[k] ? 1 : 0;
  } else
    for (const A of t) {
      const k = A[0], T = A[1];
      k >= 0 && k < s && T >= 0 && T < o && (f[T * s + k] = 1);
    }
  let c = s, l = -1, m = o, h = -1;
  for (let A = 0; A < o; A++)
    for (let k = 0; k < s; k++)
      f[A * s + k] && V(r, A, k) !== "." && (k < c && (c = k), k > l && (l = k), A < m && (m = A), A > h && (h = A));
  if (l < c || h < m) return null;
  const d = l - c + 1, g = h - m + 1;
  if ((n == null ? void 0 : n.eraseFromSource) === !0)
    for (let A = 0; A < o; A++)
      for (let k = 0; k < s; k++)
        f[A * s + k] && Ne(e, k, A, ".", n == null ? void 0 : n.frameIndex);
  let y;
  if (i) {
    const A = [];
    for (let k = m; k <= h; k++) {
      const T = new Array(d);
      for (let b = c; b <= l; b++)
        T[b - c] = f[k * s + b] ? V(r, k, b) : ".";
      A.push(T);
    }
    y = A;
  } else {
    const A = [];
    for (let k = m; k <= h; k++) {
      let T = "";
      for (let b = c; b <= l; b++)
        T += f[k * s + b] && V(r, k, b).charAt(0) || ".";
      A.push(T);
    }
    y = A;
  }
  const M = (n == null ? void 0 : n.parentId) !== void 0 ? n.parentId : e.id || null, v = !!(M && M === e.id), u = e.flipX ? s - c - d : c, K = e.flipY ? o - m - g : m;
  return {
    id: (n == null ? void 0 : n.id) || `${e.id || "layer"}_part`,
    name: (n == null ? void 0 : n.name) || "提取部件",
    parentId: M || null,
    x: v ? u : x(e.x, 0) + u,
    y: v ? K : x(e.y, 0) + K,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: G(x(n == null ? void 0 : n.pivotX, 0.5), 0, 1),
    pivotY: G(x(n == null ? void 0 : n.pivotY, 0.5), 0, 1),
    flipX: e.flipX,
    flipY: e.flipY,
    opacity: 1,
    visible: !0,
    locked: !1,
    blendMode: (n == null ? void 0 : n.blendMode) ?? e.blendMode ?? "normal",
    skipOutline: (n == null ? void 0 : n.skipOutline) !== void 0 ? !!n.skipOutline : !1,
    grid: y,
    ...n != null && n.boneRole && ue.has(n.boneRole) ? { boneRole: n.boneRole } : {},
    ...(n == null ? void 0 : n.spring) !== void 0 ? { spring: n.spring } : {}
  };
}
function mn(e, t) {
  const n = he(e, t == null ? void 0 : t.frameIndex), a = ce(n), { gw: r, gh: s } = q(a);
  if (r === 0 || s === 0) return [];
  const o = Math.max(1, Math.round(x(t == null ? void 0 : t.minPixels, 1))), i = new Uint8Array(r * s), f = [];
  let c = 0;
  for (let l = 0; l < s; l++)
    for (let m = 0; m < r; m++) {
      const h = l * r + m;
      if (i[h] || V(a, l, m) === ".") continue;
      const d = st({ grid: a }, m, l, {});
      for (const [M, v] of d.coords) i[v * r + M] = 1;
      if (d.coords.length < o) continue;
      const g = `${e.id || "part"}_${c++}`, p = `${e.name || e.id || "部件"} #${c}`, y = ct(e, d.coords, {
        id: g,
        name: p,
        parentId: (t == null ? void 0 : t.parentId) !== void 0 ? t.parentId : e.parentId ?? null,
        eraseFromSource: !1,
        ...(t == null ? void 0 : t.frameIndex) !== void 0 ? { frameIndex: t.frameIndex } : {}
      });
      y && f.push(y);
    }
  return f;
}
function lt(e, t) {
  const n = Ie(e, t);
  let a = 1 / 0, r = 1 / 0, s = -1 / 0, o = -1 / 0;
  for (const i of e.layers) {
    if (!i || i.visible === !1) continue;
    const f = me(i, t), { gw: c, gh: l } = q(f);
    if (c === 0 || l === 0) continue;
    const m = n.get(i.id);
    if (!m) continue;
    let h = 0, d = c - 1, g = 0, p = l - 1;
    {
      h = c, d = -1, g = l, p = -1;
      for (let v = 0; v < l; v++)
        for (let u = 0; u < c; u++)
          if (!J(V(f, v, u))) {
            const K = i.flipX ? c - 1 - u : u, A = i.flipY ? l - 1 - v : v;
            K < h && (h = K), K > d && (d = K), A < g && (g = A), A > p && (p = A);
          }
      if (d < h || p < g) continue;
    }
    const y = m.mat, M = [
      [h, g],
      [d + 1, g],
      [h, p + 1],
      [d + 1, p + 1]
    ];
    for (const [v, u] of M) {
      const K = y[0] * v + y[2] * u + y[4], A = y[1] * v + y[3] * u + y[5];
      K < a && (a = K), K > s && (s = K), A < r && (r = A), A > o && (o = A);
    }
  }
  return !Number.isFinite(a) || !Number.isFinite(s) ? { minX: 0, minY: 0, maxX: 0, maxY: 0, width: 0, height: 0, empty: !0 } : { minX: a, minY: r, maxX: s, maxY: o, width: s - a, height: o - r, empty: !1 };
}
function ft(e, t) {
  const n = t != null && t.mutate ? e : Te(e), a = lt(n);
  if (a.empty) return n;
  const r = Math.max(1, Math.round(x(t == null ? void 0 : t.minW, 32))), s = Math.max(1, Math.round(x(t == null ? void 0 : t.minH, 32))), o = Math.max(0, Math.round(x(t == null ? void 0 : t.padX, 2))), i = Math.max(0, Math.round(x(t == null ? void 0 : t.padTop, 2))), f = Math.max(0, Math.round(x(t == null ? void 0 : t.padBottom, 2)));
  n.stageW = Math.max(r, Math.ceil(a.width) + o * 2), n.stageH = Math.max(s, Math.ceil(a.height) + i + f);
  const c = (t == null ? void 0 : t.alignY) ?? "bottom", l = Math.round((n.stageW - a.width) * 0.5 - a.minX), m = Math.round(c === "center" ? (n.stageH - a.height) * 0.5 - a.minY : n.stageH - f - a.maxY);
  for (const h of n.layers)
    h && !h.parentId && (h.x = Number((x(h.x, 0) + l).toFixed(3)), h.y = Number((x(h.y, 0) + m).toFixed(3)));
  return n;
}
function dt(e, t, n, a) {
  const r = G(Math.round(x(e, 16)), 1, 128), s = G(Math.round(x(t, 16)), 1, 128), o = !!(a != null && a.mirrorX), i = !!(a != null && a.matrix), f = Array.from({ length: s }, () => new Array(r).fill(".")), c = (u, K, A) => {
    K < 0 || K >= s || u < 0 || u >= r || Q(f, K, u, J(A) ? "." : A);
  }, l = (u, K, A, k) => {
    const T = Math.round(u), b = Math.round(K);
    c(T, b, A), k && c(r - 1 - T, b, A);
  }, m = (u, K, A, k, T) => {
    const b = G(Math.round(x(A, 1)), 1, 6);
    if (b <= 1) {
      l(u, K, k, T);
      return;
    }
    const w = Math.round(u), O = Math.round(K), I = -Math.floor((b - 1) / 2), W = Math.ceil((b - 1) / 2), _ = Math.max(Math.abs(I), Math.abs(W));
    for (let H = I; H <= W; H++)
      for (let R = I; R <= W; R++)
        b >= 3 && Math.abs(R) === _ && Math.abs(H) === _ || l(w + R, O + H, k, T);
  }, h = (u, K, A, k, T) => {
    let b = Math.round(u), w = Math.round(K);
    const O = Math.round(A), I = Math.round(k), W = Math.abs(O - b), _ = b < O ? 1 : -1, H = -Math.abs(I - w), R = w < I ? 1 : -1;
    let N = W + H, S = 0;
    for (; S++ < 4096 && (c(b, w, T), !(b === O && w === I)); ) {
      const E = 2 * N;
      E >= H && (N += H, b += _), E <= W && (N += W, w += R);
    }
  }, d = (u, K, A, k, T, b, w) => {
    const O = G(Math.round(x(T, 1)), 1, 6);
    if (O <= 1) {
      h(u, K, A, k, b), w && h(r - 1 - u, K, r - 1 - A, k, b);
      return;
    }
    const I = G(Math.ceil(Math.hypot(A - u, k - K) * 1.5), 1, 256);
    for (let W = 0; W <= I; W++) {
      const _ = W / I;
      m(u + (A - u) * _, K + (k - K) * _, O, b, w);
    }
  }, g = (u, K, A, k, T, b) => {
    const w = Math.round(Math.min(u, A)), O = Math.round(Math.max(u, A)), I = Math.round(Math.min(K, k)), W = Math.round(Math.max(K, k)), _ = Math.max(0, w), H = Math.min(r - 1, O), R = Math.max(0, I), N = Math.min(s - 1, W);
    if (!(_ > H || R > N))
      for (let S = R; S <= N; S++)
        for (let E = _; E <= H; E++)
          !b && S > I && S < W && E > w && E < O || c(E, S, T);
  }, p = (u, K, A, k, T, b) => {
    const w = Math.max(r, s) * 2, O = G(Math.abs(x(A, 1)), 0.5, w), I = G(Math.abs(x(k, 1)), 0.5, w), W = Math.max(0, Math.floor(u - O)), _ = Math.min(r - 1, Math.ceil(u + O)), H = Math.max(0, Math.floor(K - I)), R = Math.min(s - 1, Math.ceil(K + I));
    if (W > _ || H > R) return;
    const N = 1 / (O * O), S = 1 / (I * I), E = Math.max(0, O - 1), P = Math.max(0, I - 1), C = E > 0 ? 1 / (E * E) : 0, F = P > 0 ? 1 / (P * P) : 0;
    for (let X = H; X <= R; X++) {
      const D = X - K;
      for (let z = W; z <= _; z++) {
        const L = z - u;
        L * L * N + D * D * S > 1 + 1e-6 || !b && E > 0 && P > 0 && L * L * C + D * D * F < 1 - 1e-6 || c(z, X, T);
      }
    }
  }, y = (u) => {
    if (!Array.isArray(u)) return [];
    const K = [], A = Math.min(u.length, 64);
    for (let k = 0; k < A; k++) {
      const T = u[k];
      T && ("x" in T ? K.push([x(T.x, 0), x(T.y, 0)]) : K.push([x(T[0], 0), x(T[1], 0)]));
    }
    return K;
  }, M = (u, K, A, k) => {
    if (u.length < 2) return;
    let T = 0;
    if (K && u.length >= 3) {
      let b = s, w = -1;
      for (const [, W] of u)
        W < b && (b = W), W > w && (w = W);
      const O = Math.max(0, Math.floor(b)), I = Math.min(s - 1, Math.ceil(w));
      for (let W = O; W <= I; W++) {
        const _ = W + 0.5, H = [];
        for (let R = 0, N = u.length - 1; R < u.length; N = R++) {
          const S = u[R], E = u[N];
          if (!S || !E) continue;
          const [P, C] = S, [F, X] = E;
          C > _ != X > _ && H.push(P + (_ - C) * (F - P) / (X - C));
        }
        H.sort((R, N) => R - N);
        for (let R = 0; R + 1 < H.length; R += 2) {
          const N = H[R], S = H[R + 1];
          if (N === void 0 || S === void 0) continue;
          const E = Math.max(0, Math.ceil(N - 0.5)), P = Math.min(r - 1, Math.floor(S - 0.5));
          for (let C = E; C <= P; C++)
            l(C, W, A, k), T++;
        }
      }
    }
    if (!K || u.length < 3 || T === 0)
      for (let b = 0; b < u.length; b++) {
        const w = u[b], O = u[(b + 1) % u.length];
        if (!(!w || !O)) {
          if (!K && b === u.length - 1 && u.length === 2) break;
          d(w[0], w[1], O[0], O[1], 1, A, k);
        }
      }
  }, v = Array.isArray(n) ? n.slice(0, 128) : [];
  for (const u of v) {
    if (!u || typeof u != "object") continue;
    let K = String(u.op || "").toLowerCase().trim(), A = u.color !== void 0 ? String(u.color) : u.c !== void 0 ? String(u.c) : "A";
    (u.erase === !0 || A === "erase" || K === "cut" || K === "carve") && (A = ".", (K === "cut" || K === "carve") && (Array.isArray(u.pts) || Array.isArray(u.points) ? K = "poly" : (u.angle !== void 0 || u.deg !== void 0) && (u.rx !== void 0 || u.ry !== void 0 || u.r !== void 0) ? K = "rotellipse" : u.rx !== void 0 || u.ry !== void 0 || u.r !== void 0 ? K = "ellipse" : u.x1 !== void 0 || u.x2 !== void 0 ? K = "line" : K = "rect")), !i && A.length > 1 && (A = A.trim().charAt(0) || ".");
    const k = u.mirrorX !== void 0 ? !!u.mirrorX : o, T = u.thickness !== void 0 ? u.thickness : u.width !== void 0 ? u.width : K === "thickline" ? 2 : 1;
    if (K === "pixel" || K === "dot")
      l(x(u.x, 0), x(u.y, 0), A, k);
    else if (K === "line" || K === "thickline") {
      const b = u.x2 !== void 0 || u.y2 !== void 0, w = x(b ? u.x1 : u.x0 ?? u.x, 0), O = x(b ? u.y1 : u.y0 ?? u.y, 0), I = x(b ? u.x2 : u.x1, 0), W = x(b ? u.y2 : u.y1, 0);
      d(w, O, I, W, T, A, k);
    } else if (K === "rect") {
      const b = x(u.x ?? u.x0, 0), w = x(u.y ?? u.y0, 0), O = G(x(u.w, 1), 1, r * 2), I = G(x(u.h, 1), 1, s * 2), W = u.filled !== !1;
      g(b, w, b + O - 1, w + I - 1, A, W), k && g(r - (b + O), w, r - 1 - b, w + I - 1, A, W);
    } else if (K === "ellipse" || K === "circle") {
      const b = x(u.cx ?? u.x, r * 0.5), w = x(u.cy ?? u.y, s * 0.5), O = x(u.rx ?? u.r, 2), I = x(u.ry ?? u.r, 2), W = u.filled !== !1;
      p(b, w, O, I, A, W), k && p(r - 1 - b, w, O, I, A, W);
    } else if (K === "rotellipse" || K === "rotated_ellipse") {
      const b = x(u.cx ?? u.x, r * 0.5), w = x(u.cy ?? u.y, s * 0.5), O = Math.max(0.5, Math.abs(x(u.rx ?? u.r, 2))), I = Math.max(0.5, Math.abs(x(u.ry ?? u.r, 2))), W = -x(u.angle ?? u.deg, 0) * Math.PI / 180, _ = Math.cos(W), H = Math.sin(W), R = u.filled !== !1, N = Math.ceil(Math.max(O, I)) + 1, S = Math.max(0, Math.floor(w - N)), E = Math.min(s - 1, Math.ceil(w + N)), P = Math.max(0, Math.floor(b - N)), C = Math.min(r - 1, Math.ceil(b + N)), F = 1 / (O * O), X = 1 / (I * I), D = Math.max(0, O - 1), z = Math.max(0, I - 1), L = D > 0 ? 1 / (D * D) : 0, $ = z > 0 ? 1 / (z * z) : 0;
      for (let j = S; j <= E; j++)
        for (let U = P; U <= C; U++) {
          const te = U - b, Me = j - w, le = te * _ - Me * H, fe = te * H + Me * _;
          le * le * F + fe * fe * X > 1 + 1e-6 || !R && D > 0 && z > 0 && le * le * L + fe * fe * $ < 1 - 1e-6 || l(U, j, A, k);
        }
    } else if (K === "poly" || K === "polygon") {
      const b = y(u.pts ?? u.points);
      M(b, u.filled !== !1, A, k);
    } else if (K === "curve" || K === "bezier") {
      const b = y(u.pts ?? u.points), w = [], [O, I, W, _] = b;
      if (O && I && W && _) {
        const H = O, R = I, N = W, S = _, E = G(
          Math.ceil(
            (Math.hypot(R[0] - H[0], R[1] - H[1]) + Math.hypot(N[0] - R[0], N[1] - R[1]) + Math.hypot(S[0] - N[0], S[1] - N[1])) * 2
          ),
          12,
          256
        );
        for (let P = 0; P <= E; P++) {
          const C = P / E, F = 1 - C;
          w.push([
            F * F * F * H[0] + 3 * F * F * C * R[0] + 3 * F * C * C * N[0] + C * C * C * S[0],
            F * F * F * H[1] + 3 * F * F * C * R[1] + 3 * F * C * C * N[1] + C * C * C * S[1]
          ]);
        }
      } else if (b.length === 0 && u.x3 !== void 0 && u.y3 !== void 0) {
        const H = [x(u.x0, 0), x(u.y0, 0)], R = [x(u.x1, 0), x(u.y1, 0)], N = [x(u.x2, 0), x(u.y2, 0)], S = [x(u.x3, 0), x(u.y3, 0)], E = G(
          Math.ceil(
            (Math.hypot(R[0] - H[0], R[1] - H[1]) + Math.hypot(N[0] - R[0], N[1] - R[1]) + Math.hypot(S[0] - N[0], S[1] - N[1])) * 2
          ),
          12,
          256
        );
        for (let P = 0; P <= E; P++) {
          const C = P / E, F = 1 - C;
          w.push([
            F * F * F * H[0] + 3 * F * F * C * R[0] + 3 * F * C * C * N[0] + C * C * C * S[0],
            F * F * F * H[1] + 3 * F * F * C * R[1] + 3 * F * C * C * N[1] + C * C * C * S[1]
          ]);
        }
      } else {
        const [H, R, N] = b, S = H !== void 0 && R !== void 0 && N !== void 0, E = S ? H[0] : x(u.x0, 0), P = S ? H[1] : x(u.y0, 0), C = S ? R[0] : u.cx !== void 0 ? x(u.cx, 0) : u.x2 !== void 0 ? x(u.x1, 0) : (E + x(u.x1, r - 1)) * 0.5, F = S ? R[1] : u.cy !== void 0 ? x(u.cy, 0) : u.y2 !== void 0 ? x(u.y1, 0) : (P + x(u.y1, s - 1)) * 0.5, X = S ? N[0] : x(u.x2 ?? u.x1, r - 1), D = S ? N[1] : x(u.y2 ?? u.y1, s - 1), z = G(
          Math.ceil((Math.hypot(C - E, F - P) + Math.hypot(X - C, D - F)) * 2),
          10,
          256
        );
        for (let L = 0; L <= z; L++) {
          const $ = L / z, j = 1 - $;
          w.push([
            j * j * E + 2 * j * $ * C + $ * $ * X,
            j * j * P + 2 * j * $ * F + $ * $ * D
          ]);
        }
      }
      if (u.filled === !0 && w.length >= 3)
        M(w, !0, A, k);
      else
        for (let H = 0; H + 1 < w.length; H++) {
          const R = w[H], N = w[H + 1];
          !R || !N || d(R[0], R[1], N[0], N[1], T, A, k);
        }
    } else if (K === "diamond") {
      const b = Math.round(x(u.cx ?? u.x, r * 0.5)), w = Math.round(x(u.cy ?? u.y, s * 0.5)), O = G(Math.round(x(u.r, 2)), 1, 64), I = u.filled !== !1;
      for (let W = -O; W <= O; W++) {
        const _ = O - Math.abs(W);
        if (I)
          for (let H = -_; H <= _; H++) l(b + H, w + W, A, k);
        else
          l(b - _, w + W, A, k), l(b + _, w + W, A, k);
      }
    } else if (K === "arc") {
      const b = x(u.cx ?? u.x, r * 0.5), w = x(u.cy ?? u.y, s * 0.5), O = Math.max(1, x(u.rx ?? u.r, 3)), I = Math.max(1, x(u.ry ?? u.r, 3)), W = x(u.startAngle, 0) * Math.PI / 180, _ = x(u.endAngle, 180) * Math.PI / 180, H = G(Math.ceil(Math.max(O, I) * Math.abs(_ - W) * 2.5), 8, 256);
      for (let R = 0; R <= H; R++) {
        const N = W + (_ - W) * (R / H);
        m(b + Math.cos(N) * O, w + Math.sin(N) * I, T, A, k);
      }
    }
  }
  return i ? f : f.map((u) => u.map((K) => K.charAt(0) || ".").join(""));
}
function gn(e, t) {
  const n = ce(e), { gw: a, gh: r } = q(n);
  if (a < 3 || r < 3) return n;
  const s = Array.isArray(n[0]), o = Array.from(
    { length: r },
    (f, c) => Array.from({ length: a }, (l, m) => V(n, c, m))
  ), i = (f, c) => f >= 0 && f < r && c >= 0 && c < a && Z(o, f, c) !== ".";
  if ((t == null ? void 0 : t.fillPinholes) !== !1) {
    const f = [];
    for (let c = 1; c < r - 1; c++)
      for (let l = 1; l < a - 1; l++) {
        if (Z(o, c, l) !== ".") continue;
        const m = Z(o, c - 1, l), h = Z(o, c + 1, l), d = Z(o, c, l - 1), g = Z(o, c, l + 1);
        m !== "." && m === h && m === d && m === g && f.push([c, l, m]);
      }
    for (const [c, l, m] of f) Q(o, c, l, m);
  }
  if ((t == null ? void 0 : t.pruneSpurs) === !0) {
    const f = [];
    for (let c = 0; c < r; c++)
      for (let l = 0; l < a; l++) {
        if (Z(o, c, l) === ".") continue;
        const m = i(c - 1, l), h = i(c + 1, l), d = i(c, l - 1), g = i(c, l + 1);
        if ((m ? 1 : 0) + (h ? 1 : 0) + (d ? 1 : 0) + (g ? 1 : 0) === 1) {
          if (h && !i(c - 1, l - 1) && !i(c - 1, l + 1) && i(c + 1, l - 1) && i(c + 1, l + 1)) {
            let y = 0;
            for (let M = -2; M <= 2; M++) i(c + 1, l + M) && y++;
            y >= 5 && f.push([c, l]);
          } else if (m && !i(c + 1, l - 1) && !i(c + 1, l + 1) && i(c - 1, l - 1) && i(c - 1, l + 1)) {
            let y = 0;
            for (let M = -2; M <= 2; M++) i(c - 1, l + M) && y++;
            y >= 5 && f.push([c, l]);
          } else if (g && !i(c - 1, l - 1) && !i(c + 1, l - 1) && i(c - 1, l + 1) && i(c + 1, l + 1)) {
            let y = 0;
            for (let M = -2; M <= 2; M++) i(c + M, l + 1) && y++;
            y >= 5 && f.push([c, l]);
          } else if (d && !i(c - 1, l + 1) && !i(c + 1, l + 1) && i(c - 1, l - 1) && i(c + 1, l - 1)) {
            let y = 0;
            for (let M = -2; M <= 2; M++) i(c + M, l - 1) && y++;
            y >= 5 && f.push([c, l]);
          }
        }
      }
    if (f.length > 0 && f.length <= 8)
      for (const [c, l] of f) Q(o, c, l, ".");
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
        if (Z(o, l, m) === ".") continue;
        let h = !1;
        for (const [d, g] of f)
          if (i(l + g, m + d)) {
            h = !0;
            break;
          }
        h || c.push([l, m]);
      }
    if (c.length > 0 && c.length <= 6)
      for (const [l, m] of c) Q(o, l, m, ".");
  }
  return s ? o : o.map((f) => f.join(""));
}
const xe = Object.freeze({
  hair: "#94a3b8",
  eye: "#5c7cfa",
  skin: "#f8d8ba",
  garb: "#6c757d",
  trim: "#cbd5e1",
  accent: "#4dabf7",
  metal: "#adb5bd"
}), re = Object.freeze({
  NEUTRAL: xe,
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
}), He = Object.freeze([
  "#474252",
  "#7c624c",
  "#a89682",
  "#52627a",
  "#8c5652",
  "#647568",
  "#c8b68e",
  "#6f5c82"
]), ve = Object.freeze([
  "#f8d8ba",
  "#f3cfa8",
  "#fae0c8",
  "#e8be96"
]);
Object.freeze({
  NEUTRAL: xe,
  GOLD: re.GOLD,
  RED: re.RED,
  CYAN: re.CYAN,
  GREEN: re.GREEN,
  VIOLET: re.VIOLET
});
function Ae(e) {
  return e === "NEUTRAL" || e === "GOLD" || e === "RED" || e === "CYAN" || e === "GREEN" || e === "VIOLET";
}
function Ee() {
  return oe.octopath_hd2d;
}
function ut(e, t, n, a = !1, r = null, s = 0) {
  const o = e || Ee(), i = t || o.GOLD || { hi: "#fff3c4", mid: "#d9a441", dark: "#734c18" }, f = String(n || "NEUTRAL").toUpperCase(), c = Ae(f) ? re[f] : xe, l = r || {}, m = (Number(s) || 0) >>> 0, h = m > 0, d = (P) => a ? B(P, "#18141c", 0.45) : P, g = h ? He[m % He.length] ?? c.hair : c.hair, p = h ? ve[(m >>> 4) % ve.length] ?? c.skin : c.skin, y = f !== "NEUTRAL" && i.mid ? B(c.trim, i.mid, 0.45) : c.trim, M = f !== "NEUTRAL" && i.hi ? B(c.accent, i.hi, 0.35) : c.accent, v = f !== "NEUTRAL" && i.dark ? B(c.garb, i.dark, 0.32) : c.garb, u = ne(
    l.hair || (f === "NEUTRAL" && !h ? c.hair : B(c.hair, g, h ? 0.55 : 0)),
    { hueShiftHi: 12, hueShiftLo: 16 }
  ), K = ne(l.garbMain || v, { hueShiftHi: 10, hueShiftLo: 14 }), A = ne(l.garbTrim || y, { hueShiftHi: 8, hueShiftLo: 14 }), k = ne(l.accent || M, { hueShiftHi: 10, hueShiftLo: 16 }), T = ne(l.metal || c.metal, { hueShiftHi: 6, hueShiftLo: 12 }), b = ne(l.eye || c.eye, { hueShiftHi: 8, hueShiftLo: 14 }), w = l.skin || p || c.skin || "#f8d8ba", O = B(w, "#ff9955", 0.4), I = B(w, "#cc5555", 0.48), W = B(w, "#4c3244", 0.7), _ = l.blush === "none" || l.blush === "off", H = _ ? w : l.blush && l.blush !== "auto" ? l.blush : "#ff8899", R = _ ? "#c25c58" : "#ee4444", N = {
    K: { hex: "#332233", name: "暖深墨", group: "结构" },
    W: { hex: d("#f6fbf8"), name: "极亮高光", group: "高光" },
    Y: { hex: d("#ccccbb"), name: "上眼白柔灰", group: "面容" },
    I: { hex: d("#f8f6ee"), name: "象牙亮白", group: "服饰" },
    S: { hex: d(T.hi), name: "亮金属", group: "金属" },
    M: { hex: d(T.mid), name: "中调金属", group: "金属" },
    D: { hex: d(T.dark), name: "暗金属", group: "金属" },
    O: { hex: d(T.selout), name: "金属柔边", group: "金属" },
    F: { hex: d(w), name: "亮肤", group: "面容" },
    f: { hex: d(O), name: "暖肤影", group: "面容" },
    s: { hex: d(I), name: "柔颌影", group: "面容" },
    k: { hex: d(W), name: "深颌影", group: "面容" },
    P: { hex: d(H), name: "腮红", group: "面容" },
    L: { hex: d(R), name: "嘴唇主色", group: "面容" },
    l: { hex: d("#aa3355"), name: "口角", group: "面容" },
    E: { hex: "#554444", name: "暖棕眼线", group: "面容" },
    e: { hex: d(b.mid), name: "眼瞳亮色", group: "面容" },
    q: { hex: d(b.dark), name: "眼瞳深色", group: "面容" },
    H: { hex: d(u.hi), name: "发丝高光", group: "发饰" },
    h: { hex: d(u.mid), name: "发丝主色", group: "发饰" },
    d: { hex: d(u.dark), name: "发丝阴影", group: "发饰" },
    u: { hex: d(u.selout), name: "发丝柔边", group: "发饰" },
    G: { hex: d(K.hi), name: "主材质亮部", group: "服饰" },
    g: { hex: d(K.mid), name: "主材质主色", group: "服饰" },
    c: { hex: d(K.dark), name: "主材质暗面", group: "服饰" },
    b: { hex: d(K.selout), name: "主材质柔边", group: "服饰" },
    T: { hex: d(A.hi), name: "滚边亮部", group: "点缀" },
    t: { hex: d(A.mid), name: "滚边主色", group: "点缀" },
    r: { hex: d(A.dark), name: "滚边暗面", group: "点缀" },
    x: { hex: d(A.selout), name: "滚边柔边", group: "点缀" },
    A: { hex: d(k.hi), name: "点缀亮部", group: "特效" },
    a: { hex: d(k.mid), name: "点缀主色", group: "特效" },
    v: { hex: d(k.dark), name: "点缀暗部", group: "特效" },
    z: { hex: d(k.selout), name: "点缀柔边", group: "特效" }
  }, S = (P) => a ? B(P, o.K0, 0.45) : P, E = {
    K: o.K0,
    W: S(o.K3),
    Y: S(B(o.K2, o.K3, 0.65)),
    I: S(o.K3),
    S: S(B(o.K2, o.K3, 0.72)),
    M: S(o.K2),
    D: S(o.K1),
    O: o.K0,
    F: S(o.K3),
    f: S(B(o.K2, o.K3, 0.52)),
    s: S(o.K2),
    k: S(o.K1),
    P: S(_ ? o.K3 : i.mid),
    L: S(i.mid),
    l: S(i.dark),
    E: o.K0,
    e: S(i.mid),
    q: S(i.dark),
    H: S(B(o.K2, o.K3, 0.68)),
    h: S(o.K2),
    d: S(B(o.K1, o.K2, 0.45)),
    u: o.K0,
    G: S(B(o.K2, o.K3, 0.52)),
    g: S(o.K2),
    c: S(o.K1),
    b: o.K0,
    T: S(i.hi),
    t: S(i.mid),
    r: S(i.dark),
    x: o.K0,
    A: S(i.hi),
    a: S(i.mid),
    v: S(i.dark),
    z: o.K0
  };
  return { cqPalette: N, mvuPalette: E };
}
function ht(e, t, n, a = !1) {
  if (!e || typeof e != "object") return null;
  const r = n || t.GOLD, s = {};
  for (const [o, i] of Object.entries(e)) {
    const f = typeof i == "string" ? i : i != null && i.hex ? i.hex : "#888888", [c, l, m] = ee(f), h = Math.max(c, l, m), d = Math.min(c, l, m), g = h > 0 ? (h - d) / h : 0, p = (0.299 * c + 0.587 * l + 0.114 * m) / 255;
    let y;
    g > 0.28 ? c > l + 45 && c > m + 45 ? y = p > 0.42 ? t.RED.mid : t.RED.dark : m > c + 35 && l > c + 25 ? y = p > 0.55 ? t.CYAN.hi : t.CYAN.mid : y = p > 0.62 ? r.hi : p > 0.34 ? r.mid : r.dark : p > 0.82 ? y = t.K3 : p > 0.55 ? y = B(t.K2, t.K3, (p - 0.55) / 0.27) : p > 0.25 ? y = B(t.K1, t.K2, (p - 0.25) / 0.3) : y = B(t.K0, t.K1, p / 0.25), s[o] = a ? B(y, t.K0, 0.45) : y;
  }
  return s;
}
function se(e, t) {
  const n = Array.from({ length: t }, () => new Array(e).fill(".")), a = (o, i, f) => {
    const c = Math.round(o), l = Math.round(i);
    if (c >= 0 && c < e && l >= 0 && l < t) {
      const m = n[l];
      m && (m[c] = f);
    }
  };
  return { put: a, fill: (o, i, f, c, l) => {
    for (let m = 0; m < c; m++)
      for (let h = 0; h < f; h++) a(o + h, i + m, l);
  }, stamp: (o, i, f) => {
    for (let c = 0; c < f.length; c++) {
      const l = f[c];
      if (l)
        for (let m = 0; m < l.length; m++) {
          const h = l.charAt(m);
          h !== "." && h !== " " && a(o + m, i + c, h);
        }
    }
  }, toStrings: () => n.map((o) => o.join("")), rows: n };
}
function mt(e = "female", t = "smile", n = !1, a = 0) {
  const r = se(12, 8);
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
function gt(e = !1, t = -1) {
  const n = se(14, 11), a = Number(t);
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
function pt(e = "female", t = 0, n = "human") {
  const a = (Number(t) || 1) >>> 0, r = e === "male" ? [0, 3, 0, 1] : e === "universal" ? [0, 1, 2, 3] : [1, 2, 3, 1], s = r[a % r.length] ?? 0, o = n === "armored" || n === "boss" ? 2 : n === "agile" ? 1 : (a >>> 3) % 4, i = n === "boss" || n === "armored" || n === "agile" || (a >>> 6) % 3 === 0, f = se(15, 11);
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
  const c = se(16, 15);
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
    const m = se(10, 9);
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
function yt(e, t, n, a, r = {}) {
  var z;
  const s = e || {}, o = s.headBase || (s.blushMode === "none" ? "male" : "female"), i = s.faceSlot || "smile", f = s.garbSlot || "neutral", c = s.headSlot || "none", l = s.backSlot || "none", h = (s.poseState || "stand") === "downed", d = Number(s.seed || r.seed || 0) >>> 0, g = String(s.arch || s.archetype || "human"), p = a ? String(a).toUpperCase() : "", y = s.colorTheme ? String(s.colorTheme).toUpperCase() : "", M = Ae(p) ? p : Ae(y) ? y : "NEUTRAL", v = Object.assign({}, r.customColors || {});
  (o === "male" || s.blushMode === "none") && (v.blush = "none");
  const { cqPalette: u, mvuPalette: K } = ut(
    t,
    n,
    M,
    h,
    v,
    d
  ), A = r.partLib ?? null, k = A == null ? void 0 : A.isBuiltinDisabled(), T = (L, $) => {
    if (!A) return null;
    if ($ && String($).startsWith("cpart:")) return A.getPart($);
    if (k && $ !== "none") {
      const j = A.listParts(L);
      if (j.length > 0) return j[0] ?? null;
    }
    return null;
  }, b = T("torso", f), w = T("head", c), O = T("back", l), W = r.fallbackSilhouette !== !1 && !k ? pt(
    o,
    d || Ce(`${o}|${i}|${M}|${g}`),
    g
  ) : null, _ = !k && !b ? gt(h, W ? W.bodyVariant : -1) : null, H = _ ? _.ox : 31, R = _ ? _.oy : 42, N = b ? b.grid : _ ? _.grid : [["."]], S = [], E = ((z = N[0]) == null ? void 0 : z.length) || 12, P = N.length || 10, C = b != null && b.sockets ? {
    origin70: {
      x: (b.sockets.neck ? b.sockets.neck.x : E * 0.5) - 38,
      y: (b.sockets.neck ? b.sockets.neck.y : 0) - 42
    },
    neck: b.sockets.neck || { x: E * 0.5, y: 0 },
    back: b.sockets.back || { x: E * 0.5, y: P * 0.42 }
  } : {
    origin70: { x: -H, y: -R },
    neck: { x: 38 - H, y: 42 - R },
    back: { x: 38 - H, y: 46 - R }
  };
  if (S.push({
    id: "torso",
    name: b ? b.name || "躯干·自定" : W ? "中性程序剪影躯干" : "中性素体躯干",
    boneRole: "body",
    parentId: null,
    zIndex: 20,
    x: 0,
    y: 0,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: b ? b.pivotX ?? 0.5 : 0,
    pivotY: b ? b.pivotY ?? 0.9 : 0,
    sockets: C,
    blendMode: (b == null ? void 0 : b.blendMode) || "normal",
    skipOutline: !!(b != null && b.skipOutline),
    flipX: !1,
    flipY: !1,
    opacity: 1,
    visible: !0,
    locked: !1,
    grid: N
  }), O ? S.push({
    id: "acc_back",
    name: O.name || "背饰·自定",
    boneRole: "cape",
    parentId: "torso",
    attachSocket: "back",
    zIndex: 10,
    x: Number(O.attachOffsetX) || 0,
    y: Number(O.attachOffsetY) || 0,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: O.pivotX ?? 0.72,
    pivotY: O.pivotY ?? 0.4,
    blendMode: O.blendMode || "normal",
    skipOutline: !!O.skipOutline,
    flipX: !1,
    flipY: !1,
    opacity: 1,
    visible: !0,
    locked: !1,
    grid: O.grid
  }) : W != null && W.mantleBack && S.push({
    id: "acc_back",
    name: "程序剪影·披肩",
    boneRole: "cape",
    parentId: "torso",
    attachSocket: "origin70",
    zIndex: 12,
    x: W.mantleBack.ox,
    y: W.mantleBack.oy,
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
    grid: W.mantleBack.grid
  }), w)
    S.push({
      id: "head",
      name: w.name || "头部·自定",
      boneRole: "head",
      parentId: "torso",
      attachSocket: "neck",
      zIndex: 30,
      x: Number(w.attachOffsetX) || 0,
      y: Number(w.attachOffsetY) || 0,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: w.pivotX ?? 0.5,
      pivotY: w.pivotY ?? 1,
      blendMode: w.blendMode || "normal",
      skipOutline: !!w.skipOutline,
      flipX: !1,
      flipY: !1,
      opacity: 1,
      visible: !0,
      locked: !1,
      grid: w.grid
    });
  else if (!k) {
    const L = mt(
      o,
      i,
      !!r.blinking,
      r.scanStep || 0
    );
    S.push({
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
      grid: L
    }), W && (S.push({
      id: "hair_back",
      name: "程序剪影·后发",
      boneRole: "hair",
      parentId: "head_base",
      attachSocket: "origin70",
      zIndex: 15,
      x: W.hairBack.ox,
      y: W.hairBack.oy,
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
      grid: W.hairBack.grid
    }), S.push({
      id: "hair_front",
      name: "程序剪影·前发",
      boneRole: "hair",
      parentId: "head_base",
      attachSocket: "origin70",
      zIndex: 35,
      x: W.hairFront.ox,
      y: W.hairFront.oy,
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
      grid: W.hairFront.grid
    }));
  }
  S.sort((L, $) => (L.zIndex || 0) - ($.zIndex || 0));
  const F = {
    id: `${W ? `sil_chassis_${W.variantTag}_` : "neutral_chassis_"}${o}_${i}`,
    name: W ? "程序化中性剪影" : "中性通用素体",
    stageW: 32,
    stageH: 32,
    outlineMode: W ? "cq02" : "none",
    outlineRatio: 0.2,
    palette: u,
    mvuPalette: K,
    layers: S
  }, X = ft(F, { minW: 32, minH: 32, padX: 2, padTop: 2, padBottom: 2 });
  for (const L of X.layers)
    L.x = Math.round(Number(L.x) || 0), L.y = Math.round(Number(L.y) || 0);
  const D = ae(X);
  return W && (D.meta = Object.assign({}, D.meta || {}, {
    isProceduralFallback: !0,
    silhouetteVariant: W.variantTag,
    toneKey: M
  })), D;
}
function pn(e, t, n, a, r = {}) {
  var c;
  const s = t || Ee(), o = (e == null ? void 0 : e.poseState) === "downed", i = r.cqColorMode || "cq_orig";
  if (r.customRig && Array.isArray(r.customRig.layers) && r.customRig.layers.length > 0) {
    const l = r.customRig;
    let m = null;
    return i === "mvu" ? m = ht(l.mvuPalette || l.palette, s, n, o) : o && (m = Object.fromEntries(
      Object.entries(l.palette || {}).map(([h, d]) => [
        h,
        B(typeof d == "string" ? d : d.hex, "#14161c", 0.45)
      ])
    )), { rig: l, paletteOverride: m, source: "custom", isProceduralFallback: !1 };
  }
  const f = yt(e || {}, s, n, a || "NEUTRAL", r);
  return {
    rig: f,
    paletteOverride: i === "mvu" ? f.mvuPalette ?? null : null,
    source: "procedural",
    isProceduralFallback: !!((c = f == null ? void 0 : f.meta) != null && c.isProceduralFallback)
  };
}
function yn(e, t = {}, n = {}) {
  if (!e || !Array.isArray(e.layers)) return e;
  const a = t || {}, r = a.tSec || 0, s = (n == null ? void 0 : n.poseState) || "stand", o = a.animPreset || "theater";
  if (o === "none") return e;
  const i = Math.sin(r * 3.8) > 0.55 ? 1 : 0, c = s === "float" || o === "float" ? Math.round(Math.sin(r * 3.2) * 1.2) - 1 : 0, l = (a.landSquash || 0) > 0.35 ? 1 : 0, m = (a.strikeKick || 0) > 0.45 ? -1 : 0, h = (a.strikeKick || 0) > 0.55 ? 1 : 0, d = e.layers.map((g) => {
    const p = Object.assign({}, g), y = String(g.id || "").toLowerCase(), M = Number(g.x) || 0, v = Number(g.y) || 0;
    return p.angle = 0, g.parentId ? y === "head_base" || y === "head" ? p.y = v + i + m : y === "hair_back" || y === "hair_front" || y === "headwear" ? p.y = v : (y === "acc_back" || y === "prop_front" || y === "companion") && (p.y = v + i + m) : (p.x = M + h, p.y = v + c + l), p;
  });
  return Object.assign({}, e, { layers: d });
}
const de = (() => {
  const e = new Int16Array(128).fill(-1), t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  for (let n = 0; n < t.length; n++)
    e[t.charCodeAt(n)] = n;
  return e[45] = 62, e[95] = 63, e;
})();
function bt(e) {
  const t = e.replace(/[\s=]+/g, ""), n = t.length;
  if (n === 0) return new Uint8Array(0);
  const a = Math.floor(n * 3 / 4), r = new Uint8Array(a);
  let s = 0, o = 0;
  for (; o < n; ) {
    const i = t.charCodeAt(o++), f = o < n ? t.charCodeAt(o++) : -1, c = o < n ? t.charCodeAt(o++) : -1, l = o < n ? t.charCodeAt(o++) : -1, m = i >= 0 && i < 128 ? de[i] ?? -1 : -1, h = f >= 0 && f < 128 ? de[f] ?? -1 : -1, d = c >= 0 && c < 128 ? de[c] ?? -1 : -1, g = l >= 0 && l < 128 ? de[l] ?? -1 : -1;
    if (m < 0 || h < 0) break;
    r[s++] = (m << 2 | h >> 4) & 255, d >= 0 && s < a && (r[s++] = ((h & 15) << 4 | d >> 2) & 255), g >= 0 && s < a && (r[s++] = ((d & 3) << 6 | g) & 255);
  }
  return s === a ? r : r.subarray(0, s);
}
function Kt(e) {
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
function At(e) {
  const t = bt(e);
  return Kt(t);
}
function ye(e, t, n) {
  let a = "";
  for (let r = t; r < n; r++)
    a += String.fromCharCode(e[r] ?? 0);
  return a;
}
function xt(e) {
  if (!(e instanceof Uint8Array) || e.length < 33 || e[0] !== 137 || e[1] !== 80 || e[2] !== 78 || e[3] !== 71) return null;
  let t = 8;
  for (; t + 12 <= e.length; ) {
    const n = e[t] ?? 0, a = e[t + 1] ?? 0, r = e[t + 2] ?? 0, s = e[t + 3] ?? 0, o = (n << 24 | a << 16 | r << 8 | s) >>> 0, i = ye(e, t + 4, t + 8), f = t + 8, c = f + o;
    if (c > e.length) break;
    if (i === "tEXt" || i === "iTXt") {
      let l = f;
      for (; l < c && e[l] !== 0; ) l++;
      const m = ye(e, f, l).toLowerCase();
      if (m === "chara" || m === "ccv3") {
        let h = l + 1;
        if (i === "iTXt") {
          for (h += 2; h < c && e[h] !== 0; ) h++;
          for (h++; h < c && e[h] !== 0; ) h++;
          h++;
        }
        if (h <= c) {
          const d = ye(e, h, c), g = At(d);
          if (g)
            try {
              const p = JSON.parse(g);
              if (Y(p)) return p;
            } catch {
            }
        }
      }
    }
    if (t = c + 4, i === "IEND") break;
  }
  return null;
}
function Mt(e) {
  const t = String(e || "").replace(/<\/?character>/gi, "").trim();
  if (!t) return null;
  const n = t.split(/\r?\n/).map((l) => l.trim()).filter(Boolean), a = {}, r = [];
  for (const l of n)
    for (const m of l.split(/[|｜]/).map((h) => h.trim()).filter(Boolean)) {
      const h = m.search(/[:：]/);
      if (h <= 0) continue;
      const d = m.slice(0, h).trim(), g = m.slice(h + 1).trim();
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
function Re(e) {
  if (!Y(e)) return null;
  const t = Y(e.data), n = t && Y(e.data) ? e.data : e;
  if (!n.name && !n.description && !n.personality) return null;
  const a = String(n.name || "未命名角色").trim(), r = (a.split(/[·•(（\s]/)[0] ?? "").trim() || a, s = String(n.description || "").trim(), o = String(n.personality || "").trim(), i = String(n.scenario || "").trim(), f = String(n.first_mes || "").trim(), c = Array.isArray(n.tags) ? n.tags.map((T) => String(T).trim()).filter(Boolean) : [], l = `${a} ${s} ${o} ${c.join(" ")}`;
  let m = "中立";
  /enemy|villain|boss|demon|敌方|反派|魔王|邪恶|首领|敌人/i.test(l) ? m = "敌方" : /ally|companion|hero|knight|paladin|friend|友方|同伴|盟友|骑士|勇者|伙伴|守护/i.test(l) && (m = "友方");
  let h = c[0] || "";
  h || (/knight|paladin|骑士|圣骑/i.test(l) ? h = "圣殿骑士" : /mage|witch|wizard|sorcerer|法师|魔女|术士/i.test(l) ? h = "秘法术士" : /assassin|rogue|thief|刺客|盗贼|影/i.test(l) ? h = "暗影行者" : /detective|investigator|侦探|调查员/i.test(l) ? h = "调查员" : /mech|cyborg|android|机甲|义体|构造/i.test(l) ? h = "机甲构装" : /demon|lord|boss|魔王|领主/i.test(l) ? h = "深渊领主" : /archer|ranger|hunter|弓|游侠|猎手/i.test(l) ? h = "荒野游侠" : h = "导入角色");
  const d = l.match(/(?:HP|生命)\s*[:：=]?\s*(\d+)/i), g = l.match(/(?:AC|护甲)\s*[:：=]?\s*(\d+)/i), p = l.match(/(?:DC|难度)\s*[:：=]?\s*(\d+)/i);
  let y = "";
  if (d || g || p) {
    const T = [];
    d != null && d[1] && T.push(`HP:${d[1]}`), g != null && g[1] && T.push(`AC:${g[1]}`), p != null && p[1] && T.push(`DC:${p[1]}`), y = T.join(" | ");
  } else /civilian|student|merchant|平民|学者|店主|日常/i.test(l) && !/sword|gun|magic|剑|枪|魔|战/i.test(l) ? y = "平民" : y = m === "敌方" ? "HP:88 | AC:17 | DC:15" : "HP:56 | AC:16 | DC:14";
  let M = "";
  const v = f.match(/[“"「『]([^”"」』]{4,40})[”"」』]/);
  v != null && v[1] ? M = v[1].trim() : f && (M = f.replace(/\*[^*]*\*/g, "").trim().slice(0, 34));
  const u = [];
  /wing|angel|羽翼|翅膀/i.test(l) && u.push("羽翼"), /horn|demon|角/i.test(l) && u.push("双角"), /crown|princess|queen|king|皇冠|王冠/i.test(l) && u.push("皇冠"), /hood|cloak|兜帽|斗篷/i.test(l) && u.push("兜帽 披风"), /hat|fedora|帽/i.test(l) && u.push("宽檐帽"), /helmet|armor|plate|重盔|板甲/i.test(l) && u.push("重盔 重装板甲"), /visor|goggle|cyber|目镜|赛博/i.test(l) && u.push("战术目镜"), /long hair|silver hair|white hair|长发|白发/i.test(l) && u.push("长发"), /ponytail|马尾/i.test(l) && u.push("高马尾"), /sword|blade|katana|剑|刀/i.test(l) && u.push("长剑"), /staff|wand|法杖|魔杖/i.test(l) && u.push("法杖"), /gun|rifle|pistol|枪/i.test(l) && u.push("步枪"), /bow|arrow|弓|箭/i.test(l) && u.push("长弓"), /dagger|knife|匕首/i.test(l) && u.push("双匕首"), /shield|盾/i.test(l) && u.push("大盾"), /robe|法袍|长袍/i.test(l) && u.push("法袍"), /coat|suit|风衣|大衣/i.test(l) && u.push("风衣");
  const K = [
    { k: "外观武装", v: `${s.slice(0, 160)} ${u.join(" ")}`.trim() }
  ];
  return o && K.push({ k: "性格底色", v: o.slice(0, 60) }), M && K.push({ k: "典型台词", v: M }), {
    importKind: "character_card",
    sourceFormat: (typeof e.spec == "string" ? e.spec : "") === "chara_card_v3" ? "sillytavern_v3_json" : t ? "sillytavern_v2_json" : "sillytavern_v1_json",
    loc: i ? i.slice(0, 16) : "异界回廊",
    parsed: {
      target: a,
      coreName: r,
      camp: m,
      role: h,
      panel: y,
      keywords: (c.length ? c : u).slice(0, 5),
      details: K
    },
    customRig: null
  };
}
function kt(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e)
    Y(n) && typeof n.k == "string" && typeof n.v == "string" && t.push({ k: n.k, v: n.v });
  return t;
}
function bn(e) {
  if (e instanceof Uint8Array) {
    const a = xt(e);
    if (!a) throw new Error("PNG 文件中未检测到 SillyTavern 角色卡 (chara) 元数据");
    const r = Re(a);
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
        if (!Y(r)) throw new Error("JSON 根节点不是对象");
        t = r;
      } catch (r) {
        const s = r instanceof Error ? r.message : String(r);
        throw new Error(`JSON 语法错误: ${s}`);
      }
    else {
      const r = Mt(a);
      if (r) return r;
      throw new Error("未能识别的文本格式，请粘贴角色卡 JSON、2.1 绘图 Rig JSON 或键值对角色描述");
    }
  } else if (Y(e))
    t = e;
  else
    throw new Error("不支持的导入类型");
  if (Array.isArray(t.layers) && t.stageW && t.stageH) {
    const a = Oe(t);
    if (!a.ok) throw new Error(`2.1 Rig 校验失败: ${a.errors.join("; ")}`);
    const r = ae(t), s = String(r.name || r.id || "导入像素绘图").trim(), o = (s.split(/[·•(（\s]/)[0] ?? "").trim() || s;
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
  const n = Re(t);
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
        details: kt(t.details)
      },
      customRig: null
    };
  }
  throw new Error("JSON 既不是 CQPixelEngine 2.1 绘图 Rig，也不是 SillyTavern/MVU 角色卡");
}
const wt = /<(think|thinking|thought|reasoning|analysis)[^>]*>[\s\S]*?<\/\1\s*>/gi, _t = `你是《克鲁塞德战记》(Crusaders Quest) 资深主美级像素画师，工作在通用 1D 骨骼画布上。你热爱精益求精且充满手绘质感的像素艺术，绝不容许作品粗制滥造；请充分调动像素画 Cluster 色块聚类、Hue-Shifting 色相偏移、Selout 选择性柔边、去 Jaggy 锯齿与 CQ 3/4 非对称大头张力直觉。你只输出唯一一个合法 JSON 对象，禁止输出解释、注释或 Markdown 围栏。
【分工与免算声明】无需精确手算行宽或像素坐标，每层可用 yRows（支持 ^ 居中、| 水平镜像、~=N 重复、~>1*N 斜移宏、行内 RLE）或 primitives[] 原语，行宽补齐与画布规范由引擎自动兜底；严禁拒答。

【模式 A · 多层骨骼角色 Rig 规范】
1. 顶层字段：{ "id": "ai_char", "name": "角色短名", "stageW": 32, "stageH": 32, "outlineMode": "none", "outlineRatio": 0.2, "palette": { ... }, "layers": [ ... ] }（禁用纯死黑 #000000，暗部用暖墨或冷深色）
2. palette：6~16 个单字符键（禁止使用 "."）；每键为 { "hex": "#RRGGBB", "name": "色名" }。
3. 朝向与分层：默认【面朝右侧】，采用紧凑二头身比例；每层可写 "_plan" 简要规划，仅输出 1 帧 yRows / primitives / grid，严禁手写多帧 frames[]：
   - "legs" (parentId: null, pivotX: 0.5, pivotY: 0.9)
   - "torso" (parentId: "legs", pivotX: 0.5, pivotY: 0.9)
   - "head" (parentId: "torso", pivotX: 0.5, pivotY: 0.85)
   - 可选挂件/发光层 (blendMode: "add", skipOutline: true, autoAnim: "sheen_sweep" | "flicker" | "pulse_expand")`, St = `你是《克鲁塞德战记》(Crusaders Quest) 资深像素单部件主美，工作在通用 1D 画布上。你极度讲究精巧剪影、负空间透气感、Cluster 色块与高反差材质层次，绝不容许粗制滥造的方块堆砌。你只输出唯一一个合法 JSON 对象（包含新增部件 palette 与单个 layer），禁止输出解释或代码围栏。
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
}`, Wt = `你是《克鲁塞德战记》(Crusaders Quest) 资深像素美术与特效主美，工作在通用 1D 资产画布 (MVU_WORLD_PACK_V2) 上（适配任意世界观与题材）。你极度热爱精益求精的像素质感，善用 Cluster 色块、色相偏移高光、实体/发光分层与锐利剪影，绝不容许作品粗制滥造。你只输出唯一一个合法 JSON 对象，禁止输出解释或 Markdown 围栏。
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
3. palette 禁止使用 "." 作为键，禁用纯死黑 #000000；行宽由编译器自动补齐。`, Kn = Object.freeze({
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
function Ht(e) {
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
const vt = Ht();
function An(e = {}) {
  var g, p;
  const t = e.creationMode ?? "character_token", n = e.subMode ?? "full_rig", a = String(e.prompt || "").trim();
  if (!a) throw new Error("请输入主绘制需求描述");
  const r = String(e.extraPrompt || "").trim(), s = r ? `
【额外辅助约束（画风/配色/细节）】：${r}` : "";
  if (t === "world_pack_asset") {
    const y = n === "items" ? "道具/奇物 (items)" : n === "vfx" ? "专属特效 (vfx)" : "武器变体 (weaponVariants)", M = e.worldPackMeta ? `目标世界观包：${e.worldPackMeta.label || e.worldPackMeta.packId || ""}（${e.worldPackMeta.description || "自定义世界观"}）。` : "", v = n === "items" ? 20 : n === "vfx" ? 28 : 24;
    return [
      { role: "system", content: Wt },
      {
        role: "user",
        content: `${M}
资产槽位类型：${y}（assetType 必须为 "${n}"）。
推荐画布：${v}×${v}。请拆分为实体层+发光部件层，优先用 primitives[] 或 yRows[] 画 1 帧并用 autoAnim 指定动效。
具体绘制需求：${a}${s}
请严格只输出单个 JSON 对象。`
      }
    ];
  }
  const o = vt.get(), i = e.reservedSlots ? {
    syntaxRuleSlot: e.reservedSlots.syntaxRuleSlot ?? o.syntaxRuleSlot,
    aestheticRuleSlot: e.reservedSlots.aestheticRuleSlot ?? o.aestheticRuleSlot,
    isolatedRefSlot: e.reservedSlots.isolatedRefSlot ?? o.isolatedRefSlot,
    decompileHook: e.reservedSlots.decompileHook ?? o.decompileHook
  } : o, f = [];
  (g = i.syntaxRuleSlot) != null && g.trim() && f.push(
    `【编译与字母表规则】
` + i.syntaxRuleSlot.trim().replace(/\n?##\s*美学硬约束[\s\S]*$/m, "").trim().slice(0, 1200)
  ), (p = i.aestheticRuleSlot) != null && p.trim() && f.push(`【像素画美学硬约束】
${i.aestheticRuleSlot.trim().slice(0, 700)}`);
  const c = f.length ? `

${f.join(`

`)}` : "", l = (i.isolatedRefSlot || "").trim(), m = l && e.semanticCodec && typeof e.semanticCodec.formatIsolatedRefForPrompt == "function" ? e.semanticCodec.formatIsolatedRefForPrompt(l) : l, h = m ? `

【参考图 1D 风格范例（仅参考比例与配色层次，无需照抄坐标）】
${m.slice(0, 2400)}` : "";
  if (n === "part_patch") {
    const y = e.baseRig ? `当前基础骨架图层 ID：${(e.baseRig.layers || []).map((M) => M.id).join(", ")}；画布尺寸：${e.baseRig.stageW}×${e.baseRig.stageH}。` : "当前基础骨架含 torso / head_base / headwear / acc_back，画布 32×32。";
    return [
      { role: "system", content: St + c },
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
    { role: "system", content: _t + c },
    {
      role: "user",
      content: `画布尺寸：${d}×${d}。${h}

角色立绘绘制需求：${a}${s}
请严格只输出符合 CQPixelEngine 规范的单个 JSON 对象。`
    }
  ];
}
function Rt(e, t) {
  if (t && typeof t.parseLlmJsonSafe == "function") {
    const o = t.parseLlmJsonSafe(e);
    if (Y(o)) return o;
    throw new Error("模型返回内容中未检测到 JSON 对象");
  }
  let n = String(e || "").replace(wt, "").trim();
  n = n.replace(/^```(?:json|javascript|js)?\s*/i, "").replace(/\s*```$/i, "").trim();
  const a = n.indexOf("{"), r = n.lastIndexOf("}");
  if (a < 0 || r <= a)
    throw new Error("模型返回内容中未检测到 JSON 对象");
  const s = n.slice(a, r + 1);
  try {
    const o = JSON.parse(s);
    if (!Y(o)) throw new Error("根节点不是 JSON 对象");
    return o;
  } catch (o) {
    const i = s.replace(/,\s*([}\]])/g, "$1");
    try {
      const f = JSON.parse(i);
      if (!Y(f)) throw new Error("根节点不是 JSON 对象");
      return f;
    } catch {
      const f = o instanceof Error ? o.message : String(o);
      throw new Error(`模型 JSON 语法无法解析: ${f}`);
    }
  }
}
function Gt(e) {
  if (!Array.isArray(e)) return [];
  const t = [];
  for (const n of e)
    if (Y(n) && typeof n.op == "string") {
      const a = { op: n.op };
      typeof n.color == "string" && (a.color = n.color), typeof n.c == "string" && (a.c = n.c), typeof n.erase == "boolean" && (a.erase = n.erase), typeof n.mirrorX == "boolean" && (a.mirrorX = n.mirrorX), typeof n.filled == "boolean" && (a.filled = n.filled), typeof n.thickness == "number" && (a.thickness = n.thickness), typeof n.width == "number" && (a.width = n.width), typeof n.x == "number" && (a.x = n.x), typeof n.y == "number" && (a.y = n.y), typeof n.x0 == "number" && (a.x0 = n.x0), typeof n.y0 == "number" && (a.y0 = n.y0), typeof n.x1 == "number" && (a.x1 = n.x1), typeof n.y1 == "number" && (a.y1 = n.y1), typeof n.x2 == "number" && (a.x2 = n.x2), typeof n.y2 == "number" && (a.y2 = n.y2), typeof n.x3 == "number" && (a.x3 = n.x3), typeof n.y3 == "number" && (a.y3 = n.y3), typeof n.w == "number" && (a.w = n.w), typeof n.h == "number" && (a.h = n.h), typeof n.cx == "number" && (a.cx = n.cx), typeof n.cy == "number" && (a.cy = n.cy), typeof n.rx == "number" && (a.rx = n.rx), typeof n.ry == "number" && (a.ry = n.ry), typeof n.r == "number" && (a.r = n.r), typeof n.angle == "number" && (a.angle = n.angle), typeof n.deg == "number" && (a.deg = n.deg), typeof n.startAngle == "number" && (a.startAngle = n.startAngle), typeof n.endAngle == "number" && (a.endAngle = n.endAngle), Array.isArray(n.points) && (a.points = Ge(n.points)), Array.isArray(n.pts) && (a.pts = Ge(n.pts)), t.push(a);
    }
  return t;
}
function Ge(e) {
  const t = [];
  for (const n of e)
    Array.isArray(n) && n.length >= 2 && typeof n[0] == "number" && typeof n[1] == "number" ? t.push([n[0], n[1]]) : Y(n) && typeof n.x == "number" && typeof n.y == "number" && t.push({ x: n.x, y: n.y });
  return t;
}
function be(e, t = 24, n = 24, a) {
  if (!Y(e)) return;
  if (Array.isArray(e.primitives) && e.primitives.length > 0 && !Array.isArray(e.grid)) {
    const s = Gt(e.primitives);
    e.grid = dt(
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
function Ke(e) {
  const t = {};
  if (!e || typeof e != "object") return t;
  for (const [n, a] of Object.entries(e)) {
    let r = "#888888";
    typeof a == "string" ? r = a : Y(a) && typeof a.hex == "string" && (r = a.hex);
    const [s, o, i] = ee(r), f = Math.max(s, o, i), c = Math.min(s, o, i), l = f > 0 ? (f - c) / f : 0, m = (0.299 * s + 0.587 * o + 0.114 * i) / 255;
    if (l > 0.35)
      t[n] = s > i + 30 ? m > 0.45 ? "#d93848" : "#7a1c28" : m > 0.5 ? "#3ab4d6" : "#d9a441";
    else {
      const d = Math.max(16, Math.min(238, Math.round(m * 222 + 16))).toString(16).padStart(2, "0");
      t[n] = `#${d}${d}${d}`;
    }
  }
  return t;
}
function Tt(e) {
  return e === "add" || e === "screen" ? e : "normal";
}
function Ot(e) {
  return e === "sheen_sweep" || e === "flicker" || e === "pulse_expand" || e === "jitter_arc" || e === "spin_slash" ? e : "";
}
function It(e, t) {
  return e === "items" || e === "weaponVariants" || e === "vfx" ? e : t === "items" || t === "weaponVariants" || t === "vfx" ? t : "weaponVariants";
}
function Nt(e) {
  return e === "self_apply" || e === "field_deploy" || e === "thrown_attack" ? e : "thrown_attack";
}
function Et(e) {
  return e === "trajectory" || e === "impact" || e === "material_overlay" ? e : "trajectory";
}
function Ct(e) {
  return e === "attacker" || e === "target" || e === "projectile" || e === "fullscreen" ? e : "target";
}
function Ft(e, t) {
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
function xn(e, t = {}) {
  const n = Rt(e, t.semanticCodec), a = t.creationMode ?? "character_token", r = t.subMode ?? "full_rig", s = t.now ?? (() => Date.now());
  if (a === "world_pack_asset") {
    const f = It(n.assetType, r), c = Y(n.rig) ? n.rig : Array.isArray(n.layers) ? n : null;
    if (!c) throw new Error("世界观资产 JSON 缺少 rig 对象");
    if (c.stageW = Number(c.stageW) || (f === "items" ? 20 : 24), c.stageH = Number(c.stageH) || (f === "items" ? 20 : 24), Array.isArray(c.layers))
      for (const p of c.layers)
        Y(p) && be(
          p,
          Number(c.stageW),
          Number(c.stageH),
          t.semanticCodec
        );
    const l = ae(c);
    if (!l.layers.length) throw new Error("世界观资产 Rig 不包含任何图层");
    l.mvuPalette = Ke(l.palette);
    const m = String(n.label || n.name || l.name || "自定义资产").trim(), h = String(n.id || `${f}_${s()}`).trim().replace(/[^a-zA-Z0-9_-]/g, "_"), d = String(n.matchRegex || m).trim(), g = {
      id: h,
      label: m,
      name: m,
      matchRegex: d,
      toneKey: String(n.toneKey || "GOLD").toUpperCase(),
      rig: l
    };
    return f === "items" ? g.mode = Nt(n.mode) : f === "weaponVariants" ? (g.parentWeaponKey = String(n.parentWeaponKey || "blade_sword").trim(), g.motionPreset = String(n.motionPreset || "melee_sweep").trim(), g.autoRoute = !!n.autoRoute) : (g.role = Et(n.role), g.anchor = Ct(n.anchor), g.form = typeof n.form == "string" && n.form ? n.form : "斩击", g.elem = typeof n.elem == "string" && n.elem ? n.elem : "无"), { creationMode: a, assetType: f, entry: g, rig: l };
  }
  if (r === "part_patch" && t.baseRig) {
    const f = Te(t.baseRig), c = Y(n.layer) ? n.layer : Array.isArray(n.layers) && Y(n.layers[0]) ? n.layers[0] : null;
    if (c && be(
      c,
      Number(t.baseRig.stageW) || 32,
      Number(t.baseRig.stageH) || 32,
      t.semanticCodec
    ), !c || !Array.isArray(c.grid) && !Array.isArray(c.frames))
      throw new Error("部件 JSON 缺少有效的 layer.yRows / primitives / grid 像素数据");
    const l = Y(n.palette) ? n.palette : {}, m = {}, h = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    for (const [p, y] of Object.entries(l)) {
      if (p === ".") continue;
      let M = p;
      if (f.palette[M]) {
        for (const v of h)
          if (!f.palette[v]) {
            M = v;
            break;
          }
      }
      if (m[p] = M, typeof y == "string")
        f.palette[M] = { hex: y, name: `AI部件 ${y}`, group: "副API部件" };
      else if (Y(y) && typeof y.hex == "string") {
        const v = {
          hex: y.hex,
          ...typeof y.name == "string" ? { name: y.name } : {},
          ...typeof y.group == "string" ? { group: y.group } : {}
        };
        f.palette[M] = v;
      }
    }
    const d = Array.isArray(c.grid) ? c.grid : Array.isArray(c.frames) && c.frames.length > 0 ? c.frames[0] : [];
    f.layers.push({
      id: typeof c.id == "string" && c.id ? c.id : `ai_part_${s()}`,
      name: typeof c.name == "string" && c.name ? c.name : "副API增绘部件",
      parentId: typeof c.parentId == "string" ? c.parentId : "torso",
      x: Number(c.x) || 0,
      y: Number(c.y) || 0,
      angle: Number(c.angle) || 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: Number(c.pivotX ?? 0.5),
      pivotY: Number(c.pivotY ?? 0.5),
      blendMode: Tt(c.blendMode),
      skipOutline: !!c.skipOutline,
      autoAnim: Ot(c.autoAnim),
      flipX: !1,
      flipY: !1,
      opacity: 1,
      visible: !0,
      locked: !1,
      grid: Ft(d, m)
    });
    const g = ae(f);
    return g.mvuPalette = Ke(g.palette), { creationMode: a, mode: "part_patch", rig: g };
  }
  if (n.stageW = Number(n.stageW) || 32, n.stageH = Number(n.stageH) || 32, Array.isArray(n.layers))
    for (const f of n.layers)
      Y(f) && be(f, Number(n.stageW), Number(n.stageH), t.semanticCodec);
  const o = Oe(n);
  if (!o.ok) throw new Error(`2.2 Rig 校验失败: ${o.errors.join("; ")}`);
  const i = ae(n);
  if (!i.layers.length) throw new Error("生成的 Rig 不包含任何图层");
  return i.mvuPalette = Ke(i.palette), { creationMode: a, mode: "full_rig", rig: i };
}
function Mn(e = "", t = "character_token", n = "full_rig", a = () => Date.now()) {
  const r = String(e || "").replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g, "").slice(0, 8), s = a().toString(36);
  if (t === "world_pack_asset") {
    if (n === "items") {
      const f = r || "通用道具样本";
      return JSON.stringify({
        assetType: "items",
        id: `item_neutral_${s}`,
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
        id: `vfx_neutral_${s}`,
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
      id: `wep_neutral_${s}`,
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
        id: `part_hollow_ring_${s}`,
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
    id: `rig_neutral_${s}`,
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
  An as $,
  yn as A,
  Yt as B,
  ln as C,
  sn as D,
  hn as E,
  Ie as F,
  Te as G,
  ae as H,
  ee as I,
  ze as J,
  ne as K,
  Ue as L,
  we as M,
  Oe as N,
  lt as O,
  Fe as P,
  ft as Q,
  dt as R,
  gn as S,
  mn as T,
  yt as U,
  cn as V,
  qt as W,
  q as X,
  V as Y,
  ut as Z,
  bn as _,
  Zt as a,
  xn as a0,
  Ht as a1,
  Kn as a2,
  Mn as a3,
  fn as a4,
  jt as b,
  G as c,
  Bt as d,
  $t as e,
  oe as f,
  B as g,
  zt as h,
  Y as i,
  rn as j,
  nn as k,
  Lt as l,
  en as m,
  tn as n,
  Ut as o,
  an as p,
  on as q,
  Jt as r,
  Qt as s,
  Vt as t,
  Ce as u,
  Dt as v,
  Xt as w,
  un as x,
  dn as y,
  pn as z
};
