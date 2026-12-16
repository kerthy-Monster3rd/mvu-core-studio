import {
  deriveCQRamp,
  hexToRGBA,
  normalizeRig,
  resolveWorldTransforms,
  rgbToHsl,
  trimGrid,
} from "../cqPixelEngine.js";
import type { CqLayer, CqPaletteEntry, CqPaletteMap, CqRig } from "../types.js";
import { encodeGridToYDelta, toStringRows } from "./gridHelpers.js";
import type {
  AssignedColorInfo,
  ColorStatEntry,
  FaceBoxBounds,
  IsolatedPartEntry,
  IsolatedRefBundle,
  SemanticCustomColors,
  SemanticRigLibDeps,
  SemanticRuleProfile,
  SemanticRuleProfileOverrides,
  SpatialSemanticsResult,
  TranslateRigResult,
} from "./types.js";
import { createRuleProfile, getSlotCfg, inferAnchorForSlot } from "./vocabTables.js";

export function inferSemanticSlot(layer: Partial<CqLayer> | null | undefined): string {
  const id = String(layer?.id || "").toLowerCase();
  const nm = String(layer?.name || "").toLowerCase();
  const role = String(layer?.boneRole || "").toLowerCase();
  if (id === "hair_back") return "hair_back";
  if (id === "hair_front") return "hair_front";
  if (id === "headwear") return "headwear";
  if (id === "face_mask") return "face_mask";
  if (id === "head_base") return "head_base";
  if (id === "acc_back") return "acc_back";
  if (id === "companion") return "companion";
  if (id === "torso") return "torso";
  if (id === "legs") return "legs";
  const s = `${id} ${nm} ${role}`;
  if (/hair_back|后发/.test(s)) return "hair_back";
  if (/hair_front|前发/.test(s)) return "hair_front";
  if (
    role === "cape" ||
    /\b(acc_back|cloak|cape|back|wing|tail|banner|bubble|flame)\b|背饰|披风|翼|旗/.test(s)
  )
    return "acc_back";
  if (/\b(headwear|headgear|hat|crown|cap)\b|帽|冠|发饰/.test(s)) return "headwear";
  if (role === "head" || /\bhead\b|头/.test(s)) return "head_base";
  if (role === "leg" || /\b(leg|boot)\b|下肢|腿|靴/.test(s)) return "legs";
  if (role === "body" || /\b(torso|body|garb)\b|躯干|身体|服饰/.test(s)) return "torso";
  return "accessory";
}

function resolveHexFromRig(
  tok: string | undefined | null,
  palette: CqPaletteMap | undefined | null,
): string | null {
  if (!tok || tok === "." || tok === " ") return null;
  if (typeof tok === "string" && tok.startsWith("#")) return tok;
  const e = palette?.[tok];
  return typeof e === "string" ? e : e?.hex ? e.hex : null;
}

function mapChannelStepToToken(
  info: AssignedColorInfo | undefined,
  rp: SemanticRuleProfile,
): string {
  const ab = rp.alphabet;
  if (!info) return ab.empty;
  const ch = info.channel;
  const step = Math.max(0, Math.min(3, Number(info.step) || 0));
  if (ch === "highlight") return ab.highlight || "W";
  if (ch === "outline") return info.s > 0.22 ? ab.garb[3] || "b" : ab.ink || "K";
  if (ch === "blush") return ab.blush?.[0] || "P";
  if (ch === "lip") return ab.lip?.[Math.min(ab.lip.length - 1, step)] || "L";
  if (ch === "skin") return ab.skin?.[Math.min(ab.skin.length - 1, step)] || "F";
  if (ch === "eye") return ab.eye?.[Math.min(ab.eye.length - 1, step)] || "e";
  if (ch === "hair") return ab.hair?.[Math.min(ab.hair.length - 1, step)] || "h";
  if (ch === "metal") return ab.metal?.[Math.min(ab.metal.length - 1, step)] || "M";
  if (ch === "trim") return ab.trim?.[Math.min(ab.trim.length - 1, step)] || "t";
  if (ch === "accent") return ab.accent?.[Math.min(ab.accent.length - 1, step)] || "a";
  if (ch === "garb" && info.s > 0.35 && info.h >= 32 && info.h <= 62 && info.l >= 0.32) {
    return ab.trim?.[Math.min(ab.trim.length - 1, step)] || "t";
  }
  return ab.garb?.[Math.min(ab.garb.length - 1, step)] || "g";
}

function hueDist(h1: number, h2: number): number {
  const d = Math.abs(h1 - h2) % 360;
  return d > 180 ? 360 - d : d;
}

function isWarmSkinRgb(r: number, g: number, b: number): boolean {
  return (
    r >= 210 && g >= 152 && b >= Math.round(r * 0.54) && r - b >= 24 && r - g <= 72 && g - b <= 58
  );
}

function isSkinShadeRgb(r: number, g: number, b: number): boolean {
  const isPeachShade =
    r >= 220 && g >= 145 && g <= 190 && b >= 100 && b <= 155 && r - g <= 95 && g - b <= 62;
  const isWarmDarkShade =
    r >= 188 && g >= 100 && g <= 165 && b >= 95 && b <= 165 && Math.abs(g - b) <= 24 && r - g >= 48;
  return isPeachShade || isWarmDarkShade;
}

function isBlushRgb(r: number, g: number, b: number): boolean {
  return r >= 215 && g >= 105 && g <= 165 && b >= 120 && b <= 185 && r - g >= 70 && b > g;
}

function isLipRgb(r: number, g: number, b: number): boolean {
  return r >= 175 && g <= 105 && b <= 110 && r - g >= 85;
}

/**
 * 空间 + 色相感知语义通道分类器 (v1.2.0, Zero-DOM):
 * 解决 3 层转图把绿军帽/白战旗/耳机混进 head 槽导致的 hair 通道串色问题。
 */
export function analyzeRigSpatialSemantics(normRig: CqRig): SpatialSemanticsResult {
  const wm = resolveWorldTransforms(normRig);
  const colorStats = new Map<string, ColorStatEntry>();
  const skinCoords: Array<[number, number]> = [];
  const layerEntries: Array<{ layer: CqLayer; slot: string; tx: number; ty: number }> = [];

  for (let li = 0; li < normRig.layers.length; li++) {
    const L = normRig.layers[li];
    if (!L || L.visible === false || !Array.isArray(L.grid) || !L.grid.length) continue;
    const slot = inferSemanticSlot(L);
    const wt = wm.get(L.id);
    const tx = wt ? wt.mat[4] : Number(L.x) || 0;
    const ty = wt ? wt.mat[5] : Number(L.y) || 0;
    layerEntries.push({ layer: L, slot, tx, ty });

    for (let r = 0; r < L.grid.length; r++) {
      const row = L.grid[r];
      if (!row) continue;
      for (let c = 0; c < row.length; c++) {
        const hx = resolveHexFromRig(row[c], normRig.palette);
        if (!hx) continue;
        const key = hx.toLowerCase();
        const wx = tx + c;
        const wy = ty + r;
        let st = colorStats.get(key);
        if (!st) {
          const [rr, gg, bb] = hexToRGBA(hx);
          const [h, s, l] = rgbToHsl(rr, gg, bb);
          const lum = (0.299 * rr + 0.587 * gg + 0.114 * bb) / 255;
          st = {
            hex: hx,
            key,
            r: rr,
            g: gg,
            b: bb,
            h,
            s,
            l,
            lum,
            total: 0,
            headCnt: 0,
            torsoCnt: 0,
            backCnt: 0,
            nearFaceCnt: 0,
            inFaceCnt: 0,
            crownCnt: 0,
            coords: [],
          };
          colorStats.set(key, st);
        }
        st.total++;
        if (
          slot === "head_base" ||
          slot === "hair_front" ||
          slot === "hair_back" ||
          slot === "headwear"
        )
          st.headCnt++;
        else if (slot === "acc_back") st.backCnt++;
        else st.torsoCnt++;
        st.coords.push([wx, wy]);
        if (isWarmSkinRgb(st.r, st.g, st.b)) skinCoords.push([wx, wy]);
      }
    }
  }

  // 1) 定位裸脸锚点包围盒（用中位数抑制离群浅黄像素干扰）
  let faceBox: FaceBoxBounds | null = null;
  if (skinCoords.length >= 6) {
    const xs = skinCoords.map((p) => p[0]).sort((a, b) => a - b);
    const ys = skinCoords.map((p) => p[1]).sort((a, b) => a - b);
    const medX = xs[Math.floor(xs.length * 0.5)] ?? 0;
    const medY = ys[Math.floor(ys.length * 0.5)] ?? 0;
    const core = skinCoords.filter((p) => Math.abs(p[0] - medX) <= 7 && Math.abs(p[1] - medY) <= 6);
    const use = core.length >= 4 ? core : skinCoords;
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    for (const p of use) {
      if (p[0] < minX) minX = p[0];
      if (p[0] > maxX) maxX = p[0];
      if (p[1] < minY) minY = p[1];
      if (p[1] > maxY) maxY = p[1];
    }
    faceBox = { minX, maxX, minY, maxY, cx: (minX + maxX) * 0.5, cy: (minY + maxY) * 0.5 };
    for (const st of colorStats.values()) {
      for (const [wx, wy] of st.coords) {
        if (wx >= minX - 1 && wx <= maxX + 1 && wy >= minY - 1 && wy <= maxY + 1) st.inFaceCnt++;
        if (wx >= minX - 4 && wx <= maxX + 4 && wy >= minY - 5 && wy <= maxY + 4) st.nearFaceCnt++;
        if (wx >= minX - 5 && wx <= maxX + 5 && wy >= minY - 9 && wy <= maxY + 1) st.crownCnt++;
      }
    }
  }

  // 2) 先剥离确定性基础通道：highlight / ivory / ink / skin / blush / lip / metal（纯无彩色不进 hair）
  const assigned = new Map<string, AssignedColorInfo>();
  const chromaticPool: ColorStatEntry[] = [];

  for (const st of colorStats.values()) {
    const inFaceRatio = st.total > 0 ? st.inFaceCnt / st.total : 0;
    const crownRatio = st.total > 0 ? st.crownCnt / st.total : 0;
    const isNeutral = st.s < 0.12;
    const isPaleCrownHair =
      Boolean(faceBox) &&
      crownRatio >= 0.52 &&
      st.crownCnt >= 6 &&
      st.l >= 0.72 &&
      st.l < 0.97 &&
      st.s < 0.36;
    if (isPaleCrownHair) {
      // 空间优先锁头顶：银白/冰白发色直接归入 hair，不被误判为 metal 或 garb
      assigned.set(st.key, { ...st, channel: "hair", step: 0 });
    } else if (st.l >= 0.96 && st.s < 0.15) {
      assigned.set(st.key, { ...st, channel: "highlight", step: 0 });
    } else if (st.l <= 0.18 && st.s < 0.28) {
      assigned.set(st.key, { ...st, channel: "outline", step: 3 });
    } else if (isNeutral) {
      // 中性灰/银白（如白战旗、金属耳机、钢甲）归入 metal，绝不污染 hair
      assigned.set(st.key, { ...st, channel: "metal", step: 1 });
    } else if (faceBox && inFaceRatio >= 0.55 && isBlushRgb(st.r, st.g, st.b)) {
      assigned.set(st.key, { ...st, channel: "blush", step: 0 });
    } else if (faceBox && inFaceRatio >= 0.55 && isLipRgb(st.r, st.g, st.b)) {
      assigned.set(st.key, { ...st, channel: "lip", step: 0 });
    } else if (
      (isWarmSkinRgb(st.r, st.g, st.b) &&
        (!faceBox || inFaceRatio >= 0.25 || st.nearFaceCnt >= 3)) ||
      (faceBox &&
        (inFaceRatio >= 0.3 || (st.nearFaceCnt >= 2 && st.torsoCnt > 0 && st.backCnt === 0)) &&
        isSkinShadeRgb(st.r, st.g, st.b))
    ) {
      assigned.set(st.key, { ...st, channel: "skin", step: 1 });
    } else if (faceBox && inFaceRatio >= 0.65 && st.total <= 10 && st.l <= 0.62) {
      assigned.set(st.key, { ...st, channel: "eye", step: 1 });
    } else {
      chromaticPool.push(st);
    }
  }

  // 3) 对彩色像素按 24° 色相桶做加权聚类，拆出 hair / garb / trim / accent 四大独立色相族
  const buckets = Array.from({ length: 15 }, (_, idx) => ({
    idx,
    centerHue: idx * 24 + 12,
    items: [] as ColorStatEntry[],
    total: 0,
    nearFace: 0,
    crown: 0,
    torso: 0,
    hueSin: 0,
    hueCos: 0,
  }));
  for (const st of chromaticPool) {
    const bi = Math.min(14, Math.floor((st.h % 360) / 24));
    const b = buckets[bi];
    if (!b) continue;
    b.items.push(st);
    b.total += st.total;
    b.nearFace += st.nearFaceCnt;
    b.crown += st.crownCnt;
    b.torso += st.torsoCnt;
    const rad = (st.h * Math.PI) / 180;
    b.hueSin += Math.sin(rad) * st.total;
    b.hueCos += Math.cos(rad) * st.total;
  }
  const activeBuckets = buckets
    .filter((b) => b.total > 0)
    .map((b) => ({
      ...b,
      meanHue: ((Math.atan2(b.hueSin, b.hueCos) * 180) / Math.PI + 360) % 360,
    }));

  // 3a) 锁定 hair 主色相：优先头顶/脸周紧密区，防止左侧大道具色相抢占 hair
  let hairHue: number | null = null;
  if (activeBuckets.length) {
    const byHair = activeBuckets
      .slice()
      .sort(
        (a, b) =>
          b.crown * 3.0 +
          b.nearFace * 1.5 +
          b.total * 0.2 -
          (a.crown * 3.0 + a.nearFace * 1.5 + a.total * 0.2),
      );
    hairHue = byHair[0]?.meanHue ?? null;
  }

  // 3b) 锁定 garb 主色相：与 hairHue 色相差 >= 36° 且在躯干/总面积占比最高（军官自动锁定军绿，星旗锁定圣蓝）
  let garbHue: number | null = null;
  const nonHair = activeBuckets.filter(
    (b) => hairHue === null || hueDist(b.meanHue, hairHue) >= 36,
  );
  if (nonHair.length) {
    const byGarb = nonHair
      .slice()
      .sort((a, b) => b.torso * 2.0 + b.total - (a.torso * 2.0 + a.total));
    garbHue = byGarb[0]?.meanHue ?? null;
  }

  // 3c) 锁定 trim 主色相：与 hairHue & garbHue 均有明显区隔，优先金/暖黄或剩余最大面积簇（军官锁金徽，星旗锁酒红旗杆）
  let trimHue: number | null = null;
  const remForTrim = nonHair.filter((b) => garbHue === null || hueDist(b.meanHue, garbHue) >= 34);
  if (remForTrim.length) {
    const goldPref = remForTrim.filter((b) => b.meanHue >= 22 && b.meanHue <= 66);
    const pickPool = goldPref.length ? goldPref : remForTrim;
    pickPool.sort((a, b) => b.total - a.total);
    trimHue = pickPool[0]?.meanHue ?? null;
  }

  // 3d) 将每个彩色像素分配给最近的已锁定语义通道，其余归 accent（脸周暖色头发阴影优先归 hair 防被吞进背饰）
  for (const st of chromaticPool) {
    const dHair = hairHue !== null ? hueDist(st.h, hairHue) : 999;
    const dGarb = garbHue !== null ? hueDist(st.h, garbHue) : 999;
    const dTrim = trimHue !== null ? hueDist(st.h, trimHue) : 999;
    const nearFaceRatio = st.total > 0 ? st.nearFaceCnt / st.total : 0;
    let ch = "accent";
    if (faceBox && dHair <= 34 && nearFaceRatio >= 0.42 && st.backCnt < st.nearFaceCnt) {
      ch = "hair";
    } else {
      const minD = Math.min(dHair, dGarb, dTrim);
      if (minD <= 38) {
        if (minD === dHair) ch = "hair";
        else if (minD === dGarb) ch = "garb";
        else ch = "trim";
      } else if (dHair <= 50 && st.nearFaceCnt > st.torsoCnt) {
        ch = "hair";
      }
    }
    assigned.set(st.key, { ...st, channel: ch, step: 1 });
  }

  // 4) 在每个通道内部按亮度分配精确的 4 阶明暗 rank (0=hi, 1=mid, 2=dark, 3=selout)
  const byChannel: Record<string, AssignedColorInfo[]> = {};
  for (const info of assigned.values()) {
    const arr = byChannel[info.channel] ?? (byChannel[info.channel] = []);
    arr.push(info);
  }
  for (const [ch, list] of Object.entries(byChannel)) {
    list.sort((a, b) => b.l - a.l);
    const n = list.length;
    const first = list[0];
    const last = list[n - 1];
    if (!first || !last) continue;
    const maxL = first.l;
    const minL = last.l;
    const span = Math.max(0.08, maxL - minL);
    for (let i = 0; i < n; i++) {
      const item = list[i];
      if (!item) continue;
      if (ch === "metal") {
        const l = item.l;
        item.step = l >= 0.78 ? 0 : l >= 0.52 ? 1 : l >= 0.34 ? 2 : 3;
      } else if (n === 1) {
        item.step = item.l >= 0.7 ? 0 : item.l <= 0.28 ? 2 : 1;
      } else {
        const rel = (maxL - item.l) / span;
        item.step = Math.min(3, Math.round(rel * 3));
      }
    }
  }

  // 5) 提取各通道代表主色（按像素频次加权选取中亮主色，避免被极暗描边或极亮高光拉偏）
  const pickChannelHex = (ch: string, fb: string): string => {
    const list = byChannel[ch];
    if (!list?.length) return fb;
    const midCands = list.filter((x) => x.step === 1 || x.step === 2);
    const pool = (midCands.length ? midCands : list).slice();
    pool.sort((a, b) => b.total - a.total);
    return pool[0]?.hex ?? fb;
  };

  const skinList = byChannel.skin;
  const colors = {
    hair: pickChannelHex("hair", "#885555"),
    eye: pickChannelHex("eye", "#4e78e0"),
    skin: skinList?.length && skinList[0] ? skinList[0].hex : "#ffddbb",
    garb: pickChannelHex("garb", "#4e7248"),
    trim: pickChannelHex("trim", "#f2b830"),
    accent: pickChannelHex("accent", "#dd4444"),
    metal: pickChannelHex("metal", "#94a3b8"),
  };

  return { assigned, byChannel, colors, faceBox, layerEntries };
}

export function buildPaletteFromColors(
  colors: SemanticCustomColors | Record<string, string> | undefined | null,
  _rp: SemanticRuleProfile,
  opts: { rigLib?: SemanticRigLibDeps } = {},
): { palette: Record<string, CqPaletteEntry>; mvuPalette: Record<string, string> | null } {
  const lib = opts.rigLib ?? null;
  const c: SemanticCustomColors = colors ?? {};
  const patchNeutralMetal = (
    palObj: Record<string, CqPaletteEntry>,
  ): Record<string, CqPaletteEntry> => {
    if (!palObj || !c.metal) return palObj;
    const [mr, mg, mb] = hexToRGBA(c.metal);
    const [, ms, ml] = rgbToHsl(mr, mg, mb);
    if (ms < 0.12 && ml >= 0.45) {
      // 银白/浅灰宽动态金属与战旗色阶：保留白旗亮部与灰阶层次
      palObj.S = { ...(palObj.S || {}), hex: "#e2e4e8" };
      palObj.M = { ...(palObj.M || {}), hex: "#a8acb4" };
      palObj.D = { ...(palObj.D || {}), hex: "#6e727a" };
      palObj.O = { ...(palObj.O || {}), hex: "#40444c" };
    }
    return palObj;
  };
  if (lib && typeof lib.buildProceduralPalettes === "function") {
    const { cqPalette, mvuPalette } = lib.buildProceduralPalettes(null, null, "NEUTRAL", false, {
      hair: c.hair,
      eye: c.eye,
      skin: c.skin,
      blush: c.blush,
      garbMain: c.garb || c.garbMain,
      garbTrim: c.trim || c.garbTrim,
      accent: c.accent,
      metal: c.metal,
    });
    return { palette: patchNeutralMetal(cqPalette), mvuPalette: mvuPalette ?? null };
  }
  const mkRamp = (hex: string | undefined, fb: string) => deriveCQRamp(hex || fb);
  const hr = mkRamp(c.hair, "#885555");
  const gr = mkRamp(c.garb || c.garbMain, "#4e7248");
  const tr = mkRamp(c.trim || c.garbTrim, "#f2b830");
  const mr = mkRamp(c.metal, "#94a3b8");
  const ar = mkRamp(c.accent, "#dd4444");
  const er = mkRamp(c.eye, "#4e78e0");
  const skin = c.skin || "#ffddbb";
  const skinR = mkRamp(skin, "#ffddbb");
  const pal: Record<string, CqPaletteEntry> = patchNeutralMetal({
    K: { hex: "#332233" },
    W: { hex: "#f8faf8" },
    Y: { hex: "#ccccbb" },
    I: { hex: "#f8f6ee" },
    H: { hex: hr.hi },
    h: { hex: hr.mid },
    d: { hex: hr.dark },
    u: { hex: hr.selout },
    G: { hex: gr.hi },
    g: { hex: gr.mid },
    c: { hex: gr.dark },
    b: { hex: gr.selout },
    T: { hex: tr.hi },
    t: { hex: tr.mid },
    r: { hex: tr.dark },
    x: { hex: tr.selout },
    S: { hex: mr.hi },
    M: { hex: mr.mid },
    D: { hex: mr.dark },
    O: { hex: mr.selout },
    A: { hex: ar.hi },
    a: { hex: ar.mid },
    v: { hex: ar.dark },
    z: { hex: ar.selout },
    F: { hex: skin },
    f: { hex: skinR.dark },
    s: { hex: skinR.selout },
    k: { hex: "#775566" },
    P: { hex: c.blush === "none" ? skin : c.blush || "#ff8899" },
    L: { hex: "#ee4444" },
    l: { hex: "#aa3355" },
    E: { hex: "#554444" },
    e: { hex: er.mid },
    q: { hex: er.dark },
  });
  return { palette: pal, mvuPalette: null };
}

export function translateRigToIsolatedText(
  rig: Partial<CqRig> | Record<string, unknown>,
  ruleProfile?: SemanticRuleProfileOverrides | SemanticRuleProfile | null,
  opts: { slotNotes?: Record<string, string>; format?: "y_delta" | "raw" } = {},
): TranslateRigResult {
  if (!rig || !Array.isArray(rig.layers)) throw new Error("无效的 Rig 对象，无法转译");
  const rp = createRuleProfile(ruleProfile);
  const norm = normalizeRig(rig);
  const slotOrder = [
    "head_base",
    "headwear",
    "hair_front",
    "hair_back",
    "torso",
    "legs",
    "acc_back",
    "accessory",
  ];

  const spatial = analyzeRigSpatialSemantics(norm);
  const parts: IsolatedPartEntry[] = [];
  let totalOpaque = 0;

  for (let li = 0; li < norm.layers.length; li++) {
    const L = norm.layers[li];
    if (!L || L.visible === false || !Array.isArray(L.grid) || !L.grid.length) continue;
    const slot = inferSemanticSlot(L);

    const semGridRaw: string[] = [];
    let opaque = 0;
    const usedTokens = new Set<string>();
    for (let r = 0; r < L.grid.length; r++) {
      const row = L.grid[r];
      if (!row) continue;
      let line = "";
      for (let c = 0; c < row.length; c++) {
        const hx = resolveHexFromRig(row[c], norm.palette);
        if (!hx) {
          line += rp.alphabet.empty;
          continue;
        }
        const info = spatial.assigned.get(hx.toLowerCase());
        const tok = mapChannelStepToToken(info, rp);
        line += tok;
        if (tok !== rp.alphabet.empty) {
          opaque++;
          usedTokens.add(tok);
        }
      }
      semGridRaw.push(line);
    }
    if (opaque === 0) continue;
    totalOpaque += opaque;

    const tr = trimGrid(semGridRaw);
    const grid = tr.empty ? semGridRaw : toStringRows(tr.grid);
    const gh = grid.length;
    const gw = grid[0] ? grid[0].length : 0;
    const slotCfg = getSlotCfg(rp, slot);
    const overRedline = gw > (slotCfg.maxW || 24) || gh > (slotCfg.maxH || 24);

    parts.push({
      slot,
      id: L.id,
      name: L.name || slotCfg.label || L.id,
      parentId: L.parentId || null,
      attachSocket:
        L.attachSocket || (slotCfg.socket && slotCfg.socket !== "root" ? slotCfg.socket : null),
      x: Number(((Number(L.x) || 0) + (tr.empty ? 0 : tr.offsetX)).toFixed(2)),
      y: Number(((Number(L.y) || 0) + (tr.empty ? 0 : tr.offsetY)).toFixed(2)),
      pivot: [Number((L.pivotX ?? 0.5).toFixed(3)), Number((L.pivotY ?? 0.5).toFixed(3))],
      zIndex: typeof L.zIndex === "number" ? L.zIndex : slotCfg.zIndex || li * 10,
      width: gw,
      height: gh,
      opaquePixels: opaque,
      usedTokens: Array.from(usedTokens),
      recommendPrimitives: Boolean(overRedline || slotCfg.mode === "primitives_preferred"),
      grid,
    });
  }

  parts.sort((a, b) => {
    const ia = slotOrder.indexOf(a.slot);
    const ib = slotOrder.indexOf(b.slot);
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib);
  });

  const colors = spatial.colors;
  const stats = { partCount: parts.length, totalOpaque };
  const bundle: IsolatedRefBundle = {
    schema: "MVU_ISOLATED_REF_V1",
    ruleId: rp.id,
    name: norm.name || "未命名参考图",
    stageW: norm.stageW,
    stageH: norm.stageH,
    colors,
    parts,
    stats,
  };

  const lines: string[] = [
    `@MVU_ISOLATED_REF_V1 | rule: ${rp.id} | name: ${bundle.name} | stage: ${bundle.stageW}x${bundle.stageH}`,
    `@COLORS hair:${colors.hair} eye:${colors.eye} skin:${colors.skin} garb:${colors.garb} trim:${colors.trim} accent:${colors.accent} metal:${colors.metal}`,
    "",
  ];
  const wmForRef = resolveWorldTransforms(norm);
  const dx70 = spatial.faceBox ? Math.round(32 - spatial.faceBox.minX) : null;
  const dy70 = spatial.faceBox ? Math.round(34 - spatial.faceBox.minY) : null;
  const slotNotes = opts?.slotNotes && typeof opts.slotNotes === "object" ? opts.slotNotes : {};
  for (const pt of parts) {
    const sockTxt = pt.attachSocket || "root";
    const parentTxt = pt.parentId || "null";
    const hintTxt = pt.recommendPrimitives ? " | hint: primitives_preferred" : "";
    const rawDesc = String(slotNotes[pt.id] ?? slotNotes[pt.slot] ?? "")
      .replace(/[|\r\n[\]]+/g, " ")
      .trim();
    const descTxt = rawDesc ? ` | desc: ${rawDesc}` : "";
    let ref70Txt = "";
    if (dx70 !== null && dy70 !== null) {
      const wt = wmForRef.get(pt.id);
      const baseL = norm.layers.find((l) => l.id === pt.id);
      const trimDx = pt.x - (Number(baseL?.x) || 0);
      const trimDy = pt.y - (Number(baseL?.y) || 0);
      const wx = (wt ? wt.mat[4] : pt.x) + trimDx;
      const wy = (wt ? wt.mat[5] : pt.y) + trimDy;
      ref70Txt = ` | ref70: (${Math.round(wx + dx70)},${Math.round(wy + dy70)})`;
    }
    const ancName = inferAnchorForSlot(pt.slot, pt.width, pt.height ?? 0, pt.x, pt.y);
    const fmt = opts?.format ? opts.format : "y_delta";
    if (fmt === "y_delta") {
      const yRows = encodeGridToYDelta(pt.grid, {
        emptyChar: rp.alphabet.empty,
        keyframeInterval: 6,
      });
      lines.push(
        `=== [SLOT: ${pt.slot} | id: ${pt.id} | size: ${pt.width}x${pt.height ?? 0} | anchor: ${ancName} | format: y_delta | socket: ${sockTxt} | parent: ${parentTxt} | pos: (${pt.x},${pt.y})${ref70Txt} | pivot: (${pt.pivot[0]},${pt.pivot[1]}) | z: ${pt.zIndex}${descTxt}${hintTxt}] ===`,
      );
      for (const row of yRows) lines.push(row);
    } else {
      lines.push(
        `=== [SLOT: ${pt.slot} | id: ${pt.id} | size: ${pt.width}x${pt.height ?? 0} | anchor: ${ancName} | socket: ${sockTxt} | parent: ${parentTxt} | pos: (${pt.x},${pt.y})${ref70Txt} | pivot: (${pt.pivot[0]},${pt.pivot[1]}) | z: ${pt.zIndex}${descTxt}${hintTxt}] ===`,
      );
      for (const row of pt.grid) lines.push(row);
    }
    lines.push(`=== [/SLOT: ${pt.slot}] ===`);
    lines.push("");
  }
  return { bundle, isolatedText: lines.join("\n").trim(), stats };
}

/* ==================== Y-DELTA 1D CANVAS v2.1 (唯一标准 1D 语法 · 5 条正交规则 · 100% 像素级无损) ==================== */
