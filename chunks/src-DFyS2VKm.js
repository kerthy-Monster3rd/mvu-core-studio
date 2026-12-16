import { E as Ge, F as et, G as fn, H as rt, i as ze, I as An, J as Ft, K as yt, L as tt, M as En, N as Rn, O as hn, Q as ut, R as Tn, S as Ln, B as Ot, q as Ke, T as In, U as Bt, V as Nt, D as $n, X as Pn, Y as On, Z as Nn, _ as Yt, $ as Yn, a0 as Dn, a1 as jt, x as Hn, a2 as Xn, a3 as Vt, a4 as Bn, a5 as Gt } from "./subapiPainter-CV-SB0mD.js";
import { C as Wn } from "./index-CcXYOcmt.js";
const Wt = /<(think|thinking|thought|reasoning|analysis)[^>]*>[\s\S]*?<\/\1\s*>/gi, gt = Object.freeze({ ox: 22, oy: 20, w: 32, h: 32 }), Ut = Object.freeze({
  head_top: {
    x: 38,
    y: 29,
    alignX: "center",
    alignY: "bottom",
    desc: "头顶最高点（默认底边对齐）"
  },
  head_upper: {
    x: 38,
    y: 35,
    alignX: "center",
    alignY: "bottom",
    desc: "帽檐额线基准（底边紧贴额头覆盖发际线，不悬浮）"
  },
  head_brow: {
    x: 38,
    y: 33,
    alignX: "center",
    alignY: "top",
    desc: "眉额/护目镜横带基准（默认顶边对齐）"
  },
  head_center: { x: 38, y: 36, alignX: "center", alignY: "center", desc: "头部几何中心" },
  head_full: {
    x: 38,
    y: 42,
    alignX: "center",
    alignY: "bottom",
    desc: "全覆头盔/骑士面甲基准（底边对齐下巴，完整包裹头与脸）"
  },
  face_mask: {
    x: 38,
    y: 42,
    alignX: "center",
    alignY: "bottom",
    desc: "面具/呼吸阀/下半脸面罩基准（底边对齐下巴，自动豁免挖眼）"
  },
  hair_crown: {
    x: 38,
    y: 27,
    alignX: "center",
    alignY: "top",
    desc: "头部前上覆层起点（顺颊包裹）"
  },
  hair_nape: { x: 38, y: 28, alignX: "center", alignY: "top", desc: "头部后下覆层起点" },
  neck_top: { x: 38, y: 42, alignX: "center", alignY: "top", desc: "颈部衔接点（躯干起点）" },
  back_center: { x: 36, y: 38, alignX: "center", alignY: "center", desc: "背部居中基准" },
  back_diag: { x: 15, y: 14, alignX: "left", alignY: "top", desc: "背部斜向起点（左上方）" },
  hand_left: { x: 25, y: 45, alignX: "center", alignY: "center", desc: "躯干左侧前景点" },
  hand_right: { x: 49, y: 45, alignX: "center", alignY: "center", desc: "躯干右侧前景点" },
  side_left: { x: 14, y: 31, alignX: "center", alignY: "center", desc: "左侧独立空间点" },
  side_right: { x: 58, y: 31, alignX: "center", alignY: "center", desc: "右侧独立空间点" }
}), zn = Object.freeze({
  hat_brim: "head_upper",
  upper: "head_upper",
  helmet: "head_full",
  full_helmet: "head_full",
  full_head: "head_full",
  mask: "face_mask",
  visor: "head_brow",
  goggles: "head_brow",
  lower_face: "face_mask",
  top: "head_top",
  head: "head_center",
  brow: "head_brow",
  forehead: "head_brow",
  hair: "hair_crown",
  front_hair: "hair_crown",
  back_hair: "hair_nape",
  neck: "neck_top",
  torso: "neck_top",
  body: "neck_top",
  back: "back_center",
  diag: "back_diag",
  diagonal: "back_diag",
  left_hand: "hand_left",
  right_hand: "hand_right",
  hand: "hand_right",
  left: "side_left",
  right: "side_right"
}), Mt = Object.freeze({
  headwear: "head_upper",
  face_mask: "face_mask",
  hair_front: "hair_crown",
  hair_back: "hair_nape",
  torso: "neck_top",
  acc_back: "back_center",
  prop_front: "hand_right",
  companion: "side_right",
  accessory: "head_center",
  legs: "neck_top"
});
function wt(e) {
  return e.map((o) => Array.isArray(o) ? o.join("") : o);
}
function un(e) {
  return e.length > 0 && Array.isArray(e[0]);
}
function Fn(e) {
  return e.length > 0 && typeof e[0] == "string";
}
function jn(e) {
  return e === "add" || e === "screen" ? e : "normal";
}
function Vn(e) {
  let o = "", t = !1, n = !1;
  for (let r = 0; r < e.length; r++) {
    const a = e[r] ?? "", i = e[r + 1] ?? "";
    if (t) {
      o += a, n ? n = !1 : a === "\\" ? n = !0 : a === '"' && (t = !1);
      continue;
    }
    if (a === '"') {
      t = !0, o += a;
      continue;
    }
    if (a === "/" && i === "/") {
      for (; r < e.length && e[r] !== `
`; ) r++;
      o += `
`;
      continue;
    }
    if (a === "/" && i === "*") {
      for (r += 2; r < e.length && !(e[r] === "*" && e[r + 1] === "/"); ) r++;
      r++;
      continue;
    }
    o += a;
  }
  return o;
}
function Gn(e) {
  const o = String(e || "").replace(Wt, "").replace(/^```(?:json|javascript|js|text)?\s*/i, "").replace(/\s*```$/i, "").trim(), t = o.indexOf("{"), n = o.lastIndexOf("}");
  if (t < 0 || n <= t) throw new Error("返回内容中未检测到有效 JSON 对象");
  const r = Vn(o.slice(t, n + 1)).replace(/,\s*([}\]])/g, "$1"), a = JSON.parse(r);
  if (!ze(a)) throw new Error("返回内容中未检测到有效 JSON 对象");
  return a;
}
function bt(e) {
  if (!ze(e)) return [];
  const o = e.yRows ?? e.rows ?? e.lines ?? e.grid ?? e.pixels;
  return Array.isArray(o) ? o.map((t) => String(t ?? "")) : typeof o == "string" && o.trim() ? o.split(/\r?\n/).map((t) => t.trim()).filter(Boolean) : [];
}
function Un(e, o, t, n, r, a = null, i = ".") {
  const m = !!(o && (o.ox !== void 0 || o.oy !== void 0 || o.x !== void 0 || o.y !== void 0)), y = o && typeof o.anchor == "string" ? o.anchor.trim().toLowerCase() : "", l = (Ut[y] ? y : zn[y] || "") || (m ? "" : Mt[e] || ""), b = l ? Ut[l] : void 0;
  if (l && b) {
    const x = (o && typeof o.alignX == "string" ? o.alignX : null) || b.alignX, M = (o && typeof o.alignY == "string" ? o.alignY : null) || b.alignY, k = Number(o && o.dx) || 0, w = Number(o && o.dy) || 0;
    let u = t / 2;
    if (x === "center" && (l === "head_upper" || l === "head_top") && Array.isArray(a) && a.length >= 2) {
      let v = t, h = -1;
      const _ = Math.max(0, a.length - 3);
      for (let s = _; s < a.length; s++) {
        const g = a[s] ?? "";
        for (let S = 0; S < g.length; S++) {
          const R = g[S];
          R && R !== i && R !== " " && (S < v && (v = S), S > h && (h = S));
        }
      }
      h >= v && (u = (v + h + 1) * 0.5);
    }
    const d = Math.round(
      x === "left" ? b.x : x === "right" ? b.x - t : b.x - u
    ) + k, f = Math.round(
      M === "top" ? b.y : M === "bottom" ? b.y - n : b.y - n / 2
    ) + w;
    return { oxVal: d, oyVal: f, anchorUsed: l };
  }
  return {
    oxVal: Number((o == null ? void 0 : o.ox) ?? (o == null ? void 0 : o.x) ?? (r == null ? void 0 : r.ox) ?? 0),
    oyVal: Number((o == null ? void 0 : o.oy) ?? (o == null ? void 0 : o.y) ?? (r == null ? void 0 : r.oy) ?? 0),
    anchorUsed: null
  };
}
function qn(e, o, t, n, r) {
  return e === "acc_back" ? o >= 10 && t >= 14 && n < -6 || t > o * 1.4 ? "back_diag" : "back_center" : e === "headwear" && t <= 6 && r >= -3 ? "head_brow" : Mt[e] || "head_center";
}
function Kn(e) {
  const o = String(e || "").trim();
  return o ? o.split(/\r?\n/).map((t) => {
    const n = t.trim();
    if (!n.startsWith("=== [SLOT:")) return t;
    const r = n.replace(/^===\s*\[/, "").replace(/\]\s*===$/, ""), a = (b) => {
      const x = r.match(new RegExp(b + ":\\s*([^|\\]]+)"));
      return x && x[1] ? x[1].trim() : "";
    }, i = a("SLOT") || "accessory", m = a("size"), y = a("anchor") || Mt[i] || "head_center", p = a("desc"), l = [`SLOT: ${i}`];
    return m && l.push(`size: ${m}`), l.push(`anchor: ${y}`), p && l.push(`desc: ${p}`), `=== [${l.join(" | ")}] ===`;
  }).join(`
`) : "";
}
const Jn = Object.freeze({
  schema: "MVU_SEMANTIC_RULE_V1",
  id: "cq_master_1d_v35",
  label: "《克鲁塞德战记》(CQ) 1D/Unified32 语义像素规范 v3.5",
  facing: "right",
  alphabet: {
    empty: ".",
    highlight: "W",
    eyeWhite: "Y",
    ivory: "I",
    ink: "K",
    hair: ["H", "h", "d", "u"],
    garb: ["G", "g", "c", "b"],
    trim: ["T", "t", "r", "x"],
    metal: ["S", "M", "D", "O"],
    accent: ["A", "a", "v", "z"],
    skin: ["F", "f", "s", "k"],
    blush: ["P"],
    lip: ["L", "l"],
    eye: ["e", "q", "E"]
  },
  slots: {
    head_base: {
      label: "基础面容底模",
      socket: "torso.origin70",
      zIndex: 30,
      mode: "frozen_chassis",
      maxW: 12,
      maxH: 8,
      ox: 32,
      oy: 34,
      defaultAnchor: "head_center"
    },
    hair_back: {
      label: "头部后层",
      socket: "head_base.origin70",
      zIndex: 15,
      mode: "semantic_grid",
      maxW: 28,
      maxH: 25,
      ox: 20,
      oy: 26,
      defaultAnchor: "hair_nape"
    },
    hair_front: {
      label: "头部前层",
      socket: "head_base.origin70",
      zIndex: 40,
      mode: "semantic_grid",
      maxW: 22,
      maxH: 16,
      ox: 28,
      oy: 27,
      defaultAnchor: "hair_crown"
    },
    face_mask: {
      label: "面罩/护目层",
      socket: "head_base.origin70",
      zIndex: 44,
      mode: "semantic_grid",
      maxW: 16,
      maxH: 10,
      ox: 30,
      oy: 34,
      defaultAnchor: "face_mask"
    },
    headwear: {
      label: "头部外覆层",
      socket: "head_base.origin70",
      zIndex: 45,
      mode: "semantic_grid",
      maxW: 28,
      maxH: 22,
      ox: 23,
      oy: 22,
      defaultAnchor: "head_upper"
    },
    torso: {
      label: "躯干主体层",
      socket: "root",
      zIndex: 20,
      mode: "semantic_grid",
      maxW: 20,
      maxH: 13,
      ox: 30,
      oy: 42,
      defaultAnchor: "neck_top"
    },
    acc_back: {
      label: "后景附属层",
      socket: "torso.origin70",
      zIndex: 10,
      mode: "primitives_preferred",
      maxW: 36,
      maxH: 44,
      ox: 20,
      oy: 12,
      defaultAnchor: "back_center"
    },
    prop_front: {
      label: "前景手持层",
      socket: "torso.origin70",
      zIndex: 43,
      mode: "semantic_grid",
      maxW: 24,
      maxH: 28,
      ox: 42,
      oy: 30,
      defaultAnchor: "hand_right"
    },
    companion: {
      label: "侧向独立层",
      socket: "torso.origin70",
      zIndex: 42,
      mode: "semantic_grid",
      maxW: 20,
      maxH: 22,
      ox: 50,
      oy: 24,
      defaultAnchor: "side_right"
    },
    legs: {
      label: "下肢层",
      socket: "root",
      zIndex: 20,
      mode: "semantic_grid",
      maxW: 16,
      maxH: 8,
      ox: 30,
      oy: 46,
      defaultAnchor: "neck_top"
    },
    accessory: {
      label: "附加饰物层",
      socket: "torso.origin70",
      zIndex: 42,
      mode: "semantic_grid",
      maxW: 16,
      maxH: 16,
      ox: 28,
      oy: 28,
      defaultAnchor: "head_center"
    }
  },
  aesthetics: [
    "CQ 二头身灵魂与 3/4 非对称张力：底模为 3/4 朝右视角，头发/帽冠可向左侧后方饱满鼓起，帽檐/刘海/领口中心略向右偏，严禁画成扁平死板的正面左右对称方块。",
    '色块聚类（Cluster）与去锯齿（Anti-Jaggy）：用干净、成片的像素色块塑造饱满体积，杜绝孤立 1px 噪点与呆板阶梯锯齿；凡中空、环形、框架或分叉必须用 "." 保留清晰负空间。',
    '按材质区分描边（rimStyle）与顶光通透：头发与服饰优先 "cq_selout"（顶光亮沿通透不勒黑圈、暗底收深柔边），硬盔/重甲用 "hard"，白旗/羽翼/云雾/光效用 "none" 保留轻盈破边空气感。',
    "色相偏移 4 阶明暗与零死黑：禁用 #000000；主色/辅色/点缀色拉开明度与冷暖色相差，善用顶光弧高光带与跨层接触阴影（帽檐压额发、下颌压领口）顶出立体厚度。"
  ]
}), pn = {
  label: "附加饰物层",
  socket: "torso.origin70",
  zIndex: 42,
  mode: "semantic_grid",
  maxW: 16,
  maxH: 16,
  ox: 28,
  oy: 28,
  defaultAnchor: "head_center"
};
function Dt(e, o) {
  return e.slots[o] ?? e.slots.accessory ?? pn;
}
function mt(e) {
  const o = Ge(Jn);
  if (!e || typeof e != "object") return o;
  if (e.id && (o.id = String(e.id)), e.label && (o.label = String(e.label)), e.facing && (o.facing = String(e.facing)), e.alphabet && typeof e.alphabet == "object" && (o.alphabet = Object.assign({}, o.alphabet, Ge(e.alphabet))), e.slots && typeof e.slots == "object") {
    for (const [t, n] of Object.entries(e.slots))
      if (n && typeof n == "object") {
        const r = o.slots[t] ?? pn;
        o.slots[t] = Object.assign({}, r, Ge(n));
      }
  }
  return Array.isArray(e.aesthetics) && e.aesthetics.length && (o.aesthetics = e.aesthetics.map((t) => String(t))), o;
}
function Qn(e, o = {}) {
  const t = mt(e), n = o.includeAesthetics !== !1, r = [
    `# ${t.label} (${t.id} · ${t.schema})`,
    `朝向: ${t.facing} | 定位模式: 语义锚点自动对齐（无需手算绝对坐标，仅按需提供微调 dx/dy ∈ -3..+3；眼区避让与行宽对齐均由编译器自动兜底）`,
    "## 语义通道字母表 (高光 -> 主色 -> 暗部 -> 柔边)",
    `- 结构: 透明='${t.alphabet.empty}', 高光='${t.alphabet.highlight}', 亮白='${t.alphabet.ivory}', 深折痕='${t.alphabet.ink}'`,
    `- hair(通道1)=${t.alphabet.hair.join("/")} | garb(通道2)=${t.alphabet.garb.join("/")} | trim(通道3)=${t.alphabet.trim.join("/")}`,
    `- metal(通道4/冷调反光)=${t.alphabet.metal.join("/")} | accent(通道5/高亮强调)=${t.alphabet.accent.join("/")}`,
    `- skin=${t.alphabet.skin.join("/")} | blush=${t.alphabet.blush.join("/")} | lip=${t.alphabet.lip.join("/")} | eye=${t.alphabet.eye.join("/")}`,
    '## 相对方位锚点 (填在各部件的 "anchor" 字段，可配合 alignX/alignY 与 dx/dy 微调)',
    "- head_top(头顶最高点) | head_upper(帽檐紧贴额线) | head_brow(眉额/护目镜) | head_full(全覆头盔包至下巴) | face_mask(下半脸面罩/呼吸阀) | head_center(头部中心)",
    "- hair_crown(头部前上层) | hair_nape(头部后下层) | neck_top(颈部躯干起点)",
    "- back_center(背部居中) | back_diag(背部左上斜向起点)",
    "- hand_left / hand_right(躯干左/右前景点) | side_left / side_right(左/右独立空间点)",
    "## 隔离槽位与默认锚点"
  ];
  for (const [a, i] of Object.entries(t.slots)) {
    const m = i.defaultAnchor || Mt[a] || "head_center";
    r.push(
      `- ${a} (${i.label}): z=${i.zIndex}, 默认anchor="${m}", 建议规模约 ${i.maxW}×${i.maxH} 以内`
    );
  }
  return n && (r.push("## 美学硬约束"), t.aesthetics.forEach((a, i) => r.push(`${i + 1}. ${a}`))), r.join(`
`);
}
function zt(e) {
  const o = String(e && e.id || "").toLowerCase(), t = String(e && e.name || "").toLowerCase(), n = String(e && e.boneRole || "").toLowerCase();
  if (o === "hair_back") return "hair_back";
  if (o === "hair_front") return "hair_front";
  if (o === "headwear") return "headwear";
  if (o === "face_mask") return "face_mask";
  if (o === "head_base") return "head_base";
  if (o === "acc_back") return "acc_back";
  if (o === "companion") return "companion";
  if (o === "torso") return "torso";
  if (o === "legs") return "legs";
  const r = `${o} ${t} ${n}`;
  return /hair_back|后发/.test(r) ? "hair_back" : /hair_front|前发/.test(r) ? "hair_front" : n === "cape" || /\b(acc_back|cloak|cape|back|wing|tail|banner|bubble|flame)\b|背饰|披风|翼|旗/.test(r) ? "acc_back" : /\b(headwear|headgear|hat|crown|cap)\b|帽|冠|发饰/.test(r) ? "headwear" : n === "head" || /\bhead\b|头/.test(r) ? "head_base" : n === "leg" || /\b(leg|boot)\b|下肢|腿|靴/.test(r) ? "legs" : n === "body" || /\b(torso|body|garb)\b|躯干|身体|服饰/.test(r) ? "torso" : "accessory";
}
function mn(e, o) {
  if (!e || e === "." || e === " ") return null;
  if (typeof e == "string" && e.startsWith("#")) return e;
  const t = o && o[e];
  return typeof t == "string" ? t : t && t.hex ? t.hex : null;
}
function Zn(e, o) {
  const t = o.alphabet;
  if (!e) return t.empty;
  const n = e.channel, r = Math.max(0, Math.min(3, Number(e.step) || 0));
  return n === "highlight" ? t.highlight || "W" : n === "outline" ? e.s > 0.22 ? t.garb[3] || "b" : t.ink || "K" : n === "blush" ? t.blush && t.blush[0] || "P" : n === "lip" ? t.lip && t.lip[Math.min(t.lip.length - 1, r)] || "L" : n === "skin" ? t.skin && t.skin[Math.min(t.skin.length - 1, r)] || "F" : n === "eye" ? t.eye && t.eye[Math.min(t.eye.length - 1, r)] || "e" : n === "hair" ? t.hair && t.hair[Math.min(t.hair.length - 1, r)] || "h" : n === "metal" ? t.metal && t.metal[Math.min(t.metal.length - 1, r)] || "M" : n === "trim" ? t.trim && t.trim[Math.min(t.trim.length - 1, r)] || "t" : n === "accent" ? t.accent && t.accent[Math.min(t.accent.length - 1, r)] || "a" : n === "garb" && e.s > 0.35 && e.h >= 32 && e.h <= 62 && e.l >= 0.32 ? t.trim && t.trim[Math.min(t.trim.length - 1, r)] || "t" : t.garb && t.garb[Math.min(t.garb.length - 1, r)] || "g";
}
function lt(e, o) {
  const t = Math.abs(e - o) % 360;
  return t > 180 ? 360 - t : t;
}
function qt(e, o, t) {
  return e >= 210 && o >= 152 && t >= Math.round(e * 0.54) && e - t >= 24 && e - o <= 72 && o - t <= 58;
}
function eo(e, o, t) {
  const n = e >= 220 && o >= 145 && o <= 190 && t >= 100 && t <= 155 && e - o <= 95 && o - t <= 62, r = e >= 188 && o >= 100 && o <= 165 && t >= 95 && t <= 165 && Math.abs(o - t) <= 24 && e - o >= 48;
  return n || r;
}
function to(e, o, t) {
  return e >= 215 && o >= 105 && o <= 165 && t >= 120 && t <= 185 && e - o >= 70 && t > o;
}
function no(e, o, t) {
  return e >= 175 && o <= 105 && t <= 110 && e - o >= 85;
}
function oo(e) {
  var v, h, _;
  const o = rt(e), t = /* @__PURE__ */ new Map(), n = [], r = [];
  for (let s = 0; s < e.layers.length; s++) {
    const g = e.layers[s];
    if (!g || g.visible === !1 || !Array.isArray(g.grid) || !g.grid.length) continue;
    const S = zt(g), R = o.get(g.id), c = R ? R.mat[4] : Number(g.x) || 0, C = R ? R.mat[5] : Number(g.y) || 0;
    r.push({ layer: g, slot: S, tx: c, ty: C });
    for (let A = 0; A < g.grid.length; A++) {
      const P = g.grid[A];
      if (P)
        for (let L = 0; L < P.length; L++) {
          const I = mn(P[L], e.palette);
          if (!I) continue;
          const T = I.toLowerCase(), $ = c + L, j = C + A;
          let O = t.get(T);
          if (!O) {
            const [K, Z, X] = tt(I), [J, te, ae] = ut(K, Z, X), he = (0.299 * K + 0.587 * Z + 0.114 * X) / 255;
            O = {
              hex: I,
              key: T,
              r: K,
              g: Z,
              b: X,
              h: J,
              s: te,
              l: ae,
              lum: he,
              total: 0,
              headCnt: 0,
              torsoCnt: 0,
              backCnt: 0,
              nearFaceCnt: 0,
              inFaceCnt: 0,
              crownCnt: 0,
              coords: []
            }, t.set(T, O);
          }
          O.total++, S === "head_base" || S === "hair_front" || S === "hair_back" || S === "headwear" ? O.headCnt++ : S === "acc_back" ? O.backCnt++ : O.torsoCnt++, O.coords.push([$, j]), qt(O.r, O.g, O.b) && n.push([$, j]);
        }
    }
  }
  let a = null;
  if (n.length >= 6) {
    const s = n.map((T) => T[0]).sort((T, $) => T - $), g = n.map((T) => T[1]).sort((T, $) => T - $), S = s[Math.floor(s.length * 0.5)] ?? 0, R = g[Math.floor(g.length * 0.5)] ?? 0, c = n.filter((T) => Math.abs(T[0] - S) <= 7 && Math.abs(T[1] - R) <= 6), C = c.length >= 4 ? c : n;
    let A = 1 / 0, P = -1 / 0, L = 1 / 0, I = -1 / 0;
    for (const T of C)
      T[0] < A && (A = T[0]), T[0] > P && (P = T[0]), T[1] < L && (L = T[1]), T[1] > I && (I = T[1]);
    a = { minX: A, maxX: P, minY: L, maxY: I, cx: (A + P) * 0.5, cy: (L + I) * 0.5 };
    for (const T of t.values())
      for (const [$, j] of T.coords)
        $ >= A - 1 && $ <= P + 1 && j >= L - 1 && j <= I + 1 && T.inFaceCnt++, $ >= A - 4 && $ <= P + 4 && j >= L - 5 && j <= I + 4 && T.nearFaceCnt++, $ >= A - 5 && $ <= P + 5 && j >= L - 9 && j <= I + 1 && T.crownCnt++;
  }
  const i = /* @__PURE__ */ new Map(), m = [];
  for (const s of t.values()) {
    const g = s.total > 0 ? s.inFaceCnt / s.total : 0, S = s.total > 0 ? s.crownCnt / s.total : 0, R = s.s < 0.12;
    !!a && S >= 0.52 && s.crownCnt >= 6 && s.l >= 0.72 && s.l < 0.97 && s.s < 0.36 ? i.set(s.key, { ...s, channel: "hair", step: 0 }) : s.l >= 0.96 && s.s < 0.15 ? i.set(s.key, { ...s, channel: "highlight", step: 0 }) : s.l <= 0.18 && s.s < 0.28 ? i.set(s.key, { ...s, channel: "outline", step: 3 }) : R ? i.set(s.key, { ...s, channel: "metal", step: 1 }) : a && g >= 0.55 && to(s.r, s.g, s.b) ? i.set(s.key, { ...s, channel: "blush", step: 0 }) : a && g >= 0.55 && no(s.r, s.g, s.b) ? i.set(s.key, { ...s, channel: "lip", step: 0 }) : qt(s.r, s.g, s.b) && (!a || g >= 0.25 || s.nearFaceCnt >= 3) || a && (g >= 0.3 || s.nearFaceCnt >= 2 && s.torsoCnt > 0 && s.backCnt === 0) && eo(s.r, s.g, s.b) ? i.set(s.key, { ...s, channel: "skin", step: 1 }) : a && g >= 0.65 && s.total <= 10 && s.l <= 0.62 ? i.set(s.key, { ...s, channel: "eye", step: 1 }) : m.push(s);
  }
  const y = Array.from({ length: 15 }, (s, g) => ({
    idx: g,
    centerHue: g * 24 + 12,
    items: [],
    total: 0,
    nearFace: 0,
    crown: 0,
    torso: 0,
    hueSin: 0,
    hueCos: 0
  }));
  for (const s of m) {
    const g = Math.min(14, Math.floor(s.h % 360 / 24)), S = y[g];
    if (!S) continue;
    S.items.push(s), S.total += s.total, S.nearFace += s.nearFaceCnt, S.crown += s.crownCnt, S.torso += s.torsoCnt;
    const R = s.h * Math.PI / 180;
    S.hueSin += Math.sin(R) * s.total, S.hueCos += Math.cos(R) * s.total;
  }
  const p = y.filter((s) => s.total > 0).map((s) => ({
    ...s,
    meanHue: (Math.atan2(s.hueSin, s.hueCos) * 180 / Math.PI + 360) % 360
  }));
  let l = null;
  p.length && (l = ((v = p.slice().sort(
    (g, S) => S.crown * 3 + S.nearFace * 1.5 + S.total * 0.2 - (g.crown * 3 + g.nearFace * 1.5 + g.total * 0.2)
  )[0]) == null ? void 0 : v.meanHue) ?? null);
  let b = null;
  const x = p.filter(
    (s) => l === null || lt(s.meanHue, l) >= 36
  );
  x.length && (b = ((h = x.slice().sort((g, S) => S.torso * 2 + S.total - (g.torso * 2 + g.total))[0]) == null ? void 0 : h.meanHue) ?? null);
  let M = null;
  const k = x.filter((s) => b === null || lt(s.meanHue, b) >= 34);
  if (k.length) {
    const s = k.filter((S) => S.meanHue >= 22 && S.meanHue <= 66), g = s.length ? s : k;
    g.sort((S, R) => R.total - S.total), M = ((_ = g[0]) == null ? void 0 : _.meanHue) ?? null;
  }
  for (const s of m) {
    const g = l !== null ? lt(s.h, l) : 999, S = b !== null ? lt(s.h, b) : 999, R = M !== null ? lt(s.h, M) : 999, c = s.total > 0 ? s.nearFaceCnt / s.total : 0;
    let C = "accent";
    if (a && g <= 34 && c >= 0.42 && s.backCnt < s.nearFaceCnt)
      C = "hair";
    else {
      const A = Math.min(g, S, R);
      A <= 38 ? A === g ? C = "hair" : A === S ? C = "garb" : C = "trim" : g <= 50 && s.nearFaceCnt > s.torsoCnt && (C = "hair");
    }
    i.set(s.key, { ...s, channel: C, step: 1 });
  }
  const w = {};
  for (const s of i.values())
    (w[s.channel] ?? (w[s.channel] = [])).push(s);
  for (const [s, g] of Object.entries(w)) {
    g.sort((L, I) => I.l - L.l);
    const S = g.length, R = g[0], c = g[S - 1];
    if (!R || !c) continue;
    const C = R.l, A = c.l, P = Math.max(0.08, C - A);
    for (let L = 0; L < S; L++) {
      const I = g[L];
      if (I)
        if (s === "metal") {
          const T = I.l;
          I.step = T >= 0.78 ? 0 : T >= 0.52 ? 1 : T >= 0.34 ? 2 : 3;
        } else if (S === 1)
          I.step = I.l >= 0.7 ? 0 : I.l <= 0.28 ? 2 : 1;
        else {
          const T = (C - I.l) / P;
          I.step = Math.min(3, Math.round(T * 3));
        }
    }
  }
  const u = (s, g) => {
    var C;
    const S = w[s];
    if (!S || !S.length) return g;
    const R = S.filter((A) => A.step === 1 || A.step === 2), c = (R.length ? R : S).slice();
    return c.sort((A, P) => P.total - A.total), ((C = c[0]) == null ? void 0 : C.hex) ?? g;
  }, d = w.skin, f = {
    hair: u("hair", "#885555"),
    eye: u("eye", "#4e78e0"),
    skin: d && d.length && d[0] ? d[0].hex : "#ffddbb",
    garb: u("garb", "#4e7248"),
    trim: u("trim", "#f2b830"),
    accent: u("accent", "#dd4444"),
    metal: u("metal", "#94a3b8")
  };
  return { assigned: i, byChannel: w, colors: f, faceBox: a, layerEntries: r };
}
function ro(e, o, t = {}) {
  const n = t.rigLib ?? null, r = e ?? {}, a = (u) => {
    if (!u || !r.metal) return u;
    const [d, f, v] = tt(r.metal), [, h, _] = ut(d, f, v);
    return h < 0.12 && _ >= 0.45 && (u.S = { ...u.S || {}, hex: "#e2e4e8" }, u.M = { ...u.M || {}, hex: "#a8acb4" }, u.D = { ...u.D || {}, hex: "#6e727a" }, u.O = { ...u.O || {}, hex: "#40444c" }), u;
  };
  if (n && typeof n.buildProceduralPalettes == "function") {
    const { cqPalette: u, mvuPalette: d } = n.buildProceduralPalettes(null, null, "NEUTRAL", !1, {
      hair: r.hair,
      eye: r.eye,
      skin: r.skin,
      blush: r.blush,
      garbMain: r.garb || r.garbMain,
      garbTrim: r.trim || r.garbTrim,
      accent: r.accent,
      metal: r.metal
    });
    return { palette: a(u), mvuPalette: d ?? null };
  }
  const i = (u, d) => yt(u || d), m = i(r.hair, "#885555"), y = i(r.garb || r.garbMain, "#4e7248"), p = i(r.trim || r.garbTrim, "#f2b830"), l = i(r.metal, "#94a3b8"), b = i(r.accent, "#dd4444"), x = i(r.eye, "#4e78e0"), M = r.skin || "#ffddbb", k = i(M, "#ffddbb");
  return { palette: a({
    K: { hex: "#332233" },
    W: { hex: "#f8faf8" },
    Y: { hex: "#ccccbb" },
    I: { hex: "#f8f6ee" },
    H: { hex: m.hi },
    h: { hex: m.mid },
    d: { hex: m.dark },
    u: { hex: m.selout },
    G: { hex: y.hi },
    g: { hex: y.mid },
    c: { hex: y.dark },
    b: { hex: y.selout },
    T: { hex: p.hi },
    t: { hex: p.mid },
    r: { hex: p.dark },
    x: { hex: p.selout },
    S: { hex: l.hi },
    M: { hex: l.mid },
    D: { hex: l.dark },
    O: { hex: l.selout },
    A: { hex: b.hi },
    a: { hex: b.mid },
    v: { hex: b.dark },
    z: { hex: b.selout },
    F: { hex: M },
    f: { hex: k.dark },
    s: { hex: k.selout },
    k: { hex: "#775566" },
    P: { hex: r.blush === "none" ? M : r.blush || "#ff8899" },
    L: { hex: "#ee4444" },
    l: { hex: "#aa3355" },
    E: { hex: "#554444" },
    e: { hex: x.mid },
    q: { hex: x.dark }
  }), mvuPalette: null };
}
function ao(e, o, t = {}) {
  if (!e || !Array.isArray(e.layers)) throw new Error("无效的 Rig 对象，无法转译");
  const n = mt(o), r = et(e), a = [
    "head_base",
    "headwear",
    "hair_front",
    "hair_back",
    "torso",
    "legs",
    "acc_back",
    "accessory"
  ], i = oo(r), m = [];
  let y = 0;
  for (let d = 0; d < r.layers.length; d++) {
    const f = r.layers[d];
    if (!f || f.visible === !1 || !Array.isArray(f.grid) || !f.grid.length) continue;
    const v = zt(f), h = [];
    let _ = 0;
    const s = /* @__PURE__ */ new Set();
    for (let P = 0; P < f.grid.length; P++) {
      const L = f.grid[P];
      if (!L) continue;
      let I = "";
      for (let T = 0; T < L.length; T++) {
        const $ = mn(L[T], r.palette);
        if (!$) {
          I += n.alphabet.empty;
          continue;
        }
        const j = i.assigned.get($.toLowerCase()), O = Zn(j, n);
        I += O, O !== n.alphabet.empty && (_++, s.add(O));
      }
      h.push(I);
    }
    if (_ === 0) continue;
    y += _;
    const g = fn(h), S = g.empty ? h : wt(g.grid), R = S.length, c = S[0] ? S[0].length : 0, C = Dt(n, v), A = c > (C.maxW || 24) || R > (C.maxH || 24);
    m.push({
      slot: v,
      id: f.id,
      name: f.name || C.label || f.id,
      parentId: f.parentId || null,
      attachSocket: f.attachSocket || (C.socket && C.socket !== "root" ? C.socket : null),
      x: Number(((Number(f.x) || 0) + (g.empty ? 0 : g.offsetX)).toFixed(2)),
      y: Number(((Number(f.y) || 0) + (g.empty ? 0 : g.offsetY)).toFixed(2)),
      pivot: [Number((f.pivotX ?? 0.5).toFixed(3)), Number((f.pivotY ?? 0.5).toFixed(3))],
      zIndex: typeof f.zIndex == "number" ? f.zIndex : C.zIndex || d * 10,
      width: c,
      height: R,
      opaquePixels: _,
      usedTokens: Array.from(s),
      recommendPrimitives: !!(A || C.mode === "primitives_preferred"),
      grid: S
    });
  }
  m.sort((d, f) => {
    const v = a.indexOf(d.slot), h = a.indexOf(f.slot);
    return (v < 0 ? 99 : v) - (h < 0 ? 99 : h);
  });
  const p = i.colors, l = { partCount: m.length, totalOpaque: y }, b = {
    schema: "MVU_ISOLATED_REF_V1",
    ruleId: n.id,
    name: r.name || "未命名参考图",
    stageW: r.stageW,
    stageH: r.stageH,
    colors: p,
    parts: m,
    stats: l
  }, x = [
    `@MVU_ISOLATED_REF_V1 | rule: ${n.id} | name: ${b.name} | stage: ${b.stageW}x${b.stageH}`,
    `@COLORS hair:${p.hair} eye:${p.eye} skin:${p.skin} garb:${p.garb} trim:${p.trim} accent:${p.accent} metal:${p.metal}`,
    ""
  ], M = rt(r), k = i.faceBox ? Math.round(32 - i.faceBox.minX) : null, w = i.faceBox ? Math.round(34 - i.faceBox.minY) : null, u = t && t.slotNotes && typeof t.slotNotes == "object" ? t.slotNotes : {};
  for (const d of m) {
    const f = d.attachSocket || "root", v = d.parentId || "null", h = d.recommendPrimitives ? " | hint: primitives_preferred" : "", _ = String(u[d.id] ?? u[d.slot] ?? "").replace(/[|\r\n[\]]+/g, " ").trim(), s = _ ? ` | desc: ${_}` : "";
    let g = "";
    if (k !== null && w !== null) {
      const c = M.get(d.id), C = r.layers.find((T) => T.id === d.id), A = d.x - (Number(C && C.x) || 0), P = d.y - (Number(C && C.y) || 0), L = (c ? c.mat[4] : d.x) + A, I = (c ? c.mat[5] : d.y) + P;
      g = ` | ref70: (${Math.round(L + k)},${Math.round(I + w)})`;
    }
    const S = qn(d.slot, d.width, d.height ?? 0, d.x, d.y);
    if ((t && t.format ? t.format : "y_delta") === "y_delta") {
      const c = io(d.grid, {
        emptyChar: n.alphabet.empty,
        keyframeInterval: 6
      });
      x.push(
        `=== [SLOT: ${d.slot} | id: ${d.id} | size: ${d.width}x${d.height ?? 0} | anchor: ${S} | format: y_delta | socket: ${f} | parent: ${v} | pos: (${d.x},${d.y})${g} | pivot: (${d.pivot[0]},${d.pivot[1]}) | z: ${d.zIndex}${s}${h}] ===`
      );
      for (const C of c) x.push(C);
    } else {
      x.push(
        `=== [SLOT: ${d.slot} | id: ${d.id} | size: ${d.width}x${d.height ?? 0} | anchor: ${S} | socket: ${f} | parent: ${v} | pos: (${d.x},${d.y})${g} | pivot: (${d.pivot[0]},${d.pivot[1]}) | z: ${d.zIndex}${s}${h}] ===`
      );
      for (const c of d.grid) x.push(c);
    }
    x.push(`=== [/SLOT: ${d.slot}] ===`), x.push("");
  }
  return { bundle: b, isolatedText: x.join(`
`).trim(), stats: l };
}
function at(e) {
  const o = String(e || "");
  if (!o) return "";
  let t = "", n = 0;
  for (; n < o.length; ) {
    const r = o[n] ?? "";
    let a = n + 1;
    for (; a < o.length && o[a] === r; ) a++;
    const i = a - n;
    t += i >= 4 ? r + i : o.slice(n, a), n = a;
  }
  return t;
}
function st(e) {
  const o = String(e || "");
  return /[0-9]/.test(o) ? o.replace(/([^0-9])(\d+)/g, (t, n, r) => {
    const a = Number(r);
    return !Number.isFinite(a) || a <= 0 ? "" : n.repeat(Math.min(128, Math.floor(a)));
  }) : o;
}
function Ct(e) {
  const o = String(e || "").trim();
  if (o.startsWith("||")) {
    const t = st(o.slice(2));
    return t ? t + t.slice(0, -1).split("").reverse().join("") : "";
  }
  if (o.startsWith("|")) {
    const t = st(o.slice(1));
    return t ? t + t.split("").reverse().join("") : "";
  }
  return st(o);
}
function At(e, o, t = ".") {
  let n = e.slice();
  const r = String(o || "").replace(/^~+/, "").trim().split(/\s+/).filter(Boolean), a = (p) => {
    let l = -1, b = -1;
    for (let x = 0; x < p.length; x++)
      p[x] !== t && (l < 0 && (l = x), b = x);
    return { l, r: b };
  }, i = (p) => {
    if (p < 0) {
      const l = -p;
      return n = new Array(l).fill(t).concat(n), { shift: l, idx: 0 };
    }
    if (p >= n.length)
      for (; n.length <= p; ) n.push(t);
    return { shift: 0, idx: p };
  };
  let m = 0, y = !1;
  for (const p of r) {
    if (p === "=") continue;
    const l = p.match(/^@([LR])([+-]\d+)?:(.+)$/);
    if (l) {
      const w = l[1], u = l[2] && Number(l[2]) || 0, { l: d, r: f } = a(e), v = st(l[3] ?? "").split("");
      y || (n = new Array(e.length).fill(t), y = !0);
      let h;
      if (w === "L" ? h = (d < 0 ? 0 : d) + u + m : h = (f < 0 ? e.length - 1 : f) + u + m - Math.max(0, v.length - 1), h < 0) {
        const _ = -h;
        n = new Array(_).fill(t).concat(n), m += _, h = 0;
      }
      i(h + v.length - 1);
      for (let _ = 0; _ < v.length; _++) n[h + _] = v[_] ?? t;
      continue;
    }
    const b = p.match(/^([<>])(\d*)$/);
    if (b) {
      const w = Math.max(1, Number(b[2]) || 1);
      if (b[1] === ">") {
        n = new Array(w).fill(t).concat(n);
        let u = 0;
        for (; u < w && n.length > 1 && n[n.length - 1] === t; )
          n.pop(), u++;
      } else {
        let u = 0;
        for (; u < w && n.length > 1 && n[0] === t; )
          n.shift(), u++;
        u < w && (m += w - u);
        for (let d = 0; d < u; d++) n.push(t);
      }
      continue;
    }
    const x = p.match(/^\+([LR])\(([^)]+)\)$/);
    if (x) {
      const w = st(x[2] ?? "").split(""), { l: u, r: d } = a(n);
      if (u < 0) {
        n = w.slice();
        continue;
      }
      if (x[1] === "L") {
        let f = u - w.length;
        if (f < 0) {
          const v = -f;
          n = new Array(v).fill(t).concat(n), m += v, f = 0;
        }
        for (let v = 0; v < w.length; v++) n[f + v] = w[v] ?? t;
      } else {
        const f = d + 1;
        i(f + w.length - 1);
        for (let v = 0; v < w.length; v++) n[f + v] = w[v] ?? t;
      }
      continue;
    }
    const M = p.match(/^-([LR])(\d*)$/);
    if (M) {
      const w = Math.max(1, Number(M[2]) || 1), { l: u, r: d } = a(n);
      if (u < 0) continue;
      if (M[1] === "L")
        for (let f = 0; f < w && u + f <= d; f++) n[u + f] = t;
      else
        for (let f = 0; f < w && d - f >= u; f++) n[d - f] = t;
      continue;
    }
    const k = p.match(/^(L(?:[+-]\d+)?|R(?:[+-]\d+)?|C[+-]?\d*|@\d+):(.+)$/);
    if (k) {
      const w = k[1] ?? "", u = st(k[2] ?? "").split(""), { l: d, r: f } = a(n);
      let v = 0;
      if (w.startsWith("L")) {
        const h = w.length > 1 && Number(w.slice(1)) || 0;
        v = (d < 0 ? 0 : d) + h;
      } else if (w.startsWith("R")) {
        const h = w.length > 1 && Number(w.slice(1)) || 0;
        v = (f < 0 ? 0 : f) + h - (u.length - 1);
      } else if (w.startsWith("C")) {
        const h = Number(w.slice(1)) || 0;
        v = (d < 0 ? Math.floor(n.length / 2) : Math.floor((d + f) / 2)) + h - Math.floor(u.length / 2);
      } else
        v = (Number(w.slice(1)) || 0) + m;
      if (v < 0) {
        const h = -v;
        n = new Array(h).fill(t).concat(n), m += h, v = 0;
      }
      i(v + u.length - 1);
      for (let h = 0; h < u.length; h++) n[v + h] = u[h] ?? t;
    }
  }
  return { row: n, leftPad: m };
}
function vt(e, o = ".", t = 0) {
  if (!Array.isArray(e) || !e.length) return [];
  let n = Math.max(0, Number(t) || 0);
  for (const p of e) {
    const l = String(p || "").trim();
    if (!l || l.startsWith("~")) continue;
    const b = l.startsWith("^") ? l.slice(1) : l, x = Ct(b).length;
    x > n && (n = x);
  }
  n < 1 && (n = 1);
  const r = [];
  let a = n, i = 0;
  const m = (p) => {
    if (p <= 0) return;
    i += p;
    const l = new Array(p).fill(o);
    for (let b = 0; b < r.length; b++) {
      const x = l.concat(r[b] ?? []);
      r[b] = x, x.length > a && (a = x.length);
    }
    i + n > a && (a = i + n);
  };
  for (let p = 0; p < e.length; p++) {
    const l = String(e[p] || "").trim();
    if (!l) continue;
    const b = l.match(/^~(?:=\s*|repeat\(\s*)(\d+)\s*\)?$/i);
    if (b && r.length > 0) {
      const w = Math.min(32, Math.max(1, Number(b[1]) || 1)), u = r[r.length - 1] ?? [];
      for (let d = 0; d < w; d++) r.push(u.slice());
      continue;
    }
    const x = l.match(/^~([<>])(\d*)\*(\d+)$/);
    if (x && r.length > 0) {
      const w = x[1] ?? ">", u = Math.max(1, Number(x[2]) || 1), d = Math.min(32, Math.max(1, Number(x[3]) || 1)), f = `~${w}${u}`;
      for (let v = 0; v < d; v++) {
        const h = r[r.length - 1] ?? [], _ = At(h, f, o);
        _.leftPad > 0 && m(_.leftPad), r.push(_.row), _.row.length > a && (a = _.row.length);
      }
      continue;
    }
    const M = l.match(
      /^~step\(\s*(\d+)\s*,\s*([+-]?\d+)\s*(?:,\s*['"]?([^'")]+?)['"]?\s*)?\)$/i
    );
    if (M) {
      const w = Math.min(32, Math.max(1, Number(M[1]) || 1)), u = Math.max(-4, Math.min(4, Number(M[2]) || 0)), d = (M[3] || "").trim();
      if (!d && r.length > 0) {
        const f = u === 0 ? "~=" : u > 0 ? `~>${u}` : `~<${-u}`;
        for (let v = 0; v < w; v++) {
          const h = r[r.length - 1] ?? [], _ = At(h, f, o);
          _.leftPad > 0 && m(_.leftPad), r.push(_.row), _.row.length > a && (a = _.row.length);
        }
        continue;
      }
      if (d) {
        const f = st(d).split("");
        let v = i;
        if (r.length > 0) {
          const _ = (r[r.length - 1] ?? []).findIndex((s) => s !== o);
          _ >= 0 && (v = _);
        }
        for (let h = 1; h <= w; h++) {
          let _ = v + u * h;
          if (_ < 0) {
            const S = -_;
            m(S), v += S, _ = 0;
          }
          const s = Math.max(a, _ + f.length), g = new Array(s).fill(o);
          for (let S = 0; S < f.length; S++) g[_ + S] = f[S] ?? o;
          r.push(g), g.length > a && (a = g.length);
        }
        continue;
      }
    }
    const k = l.match(/^~mirrorY(?:\(\s*(\d+)?\s*(?:,\s*(-1|odd))?\s*\)|(-1))?$/i);
    if (k && r.length > 0) {
      const u = !!(k[2] || k[3]) ? r.length - 2 : r.length - 1, d = k[1] ? Math.min(64, Math.max(1, Number(k[1]) || 1)) : u + 1, f = Math.max(0, u - d + 1), v = [];
      for (let h = u; h >= f; h--) {
        const _ = r[h];
        _ && v.push(_.slice());
      }
      for (const h of v) r.push(h);
      continue;
    }
    if (l.startsWith("~")) {
      if (r.length === 0) continue;
      const w = r[r.length - 1] ?? [], u = At(w, l, o);
      u.leftPad > 0 && m(u.leftPad), r.push(u.row), u.row.length > a && (a = u.row.length);
    } else if (l.startsWith("^") || l.startsWith("|")) {
      const w = l.startsWith("^") ? l.slice(1) : l, u = Ct(w);
      let d = i + Math.floor((n - u.length) / 2);
      d < 0 && (m(-d), d = 0);
      const v = Math.max(a, d + u.length) - d - u.length, h = (o.repeat(d) + u + o.repeat(v)).split("");
      r.push(h), h.length > a && (a = h.length);
    } else {
      const w = Ct(l), u = (o.repeat(i) + w).split("");
      r.push(u), u.length > a && (a = u.length);
    }
  }
  const y = r.reduce((p, l) => l.length > p ? l.length : p, a);
  return r.map((p) => {
    const l = p.join("");
    return l.length >= y ? l.slice(0, y) : l + o.repeat(y - l.length);
  });
}
function so(e, o = ".") {
  if (!Array.isArray(e) || !e.length) return [];
  const t = Math.max(1, ...e.map((n) => String(n || "").length));
  return e.map((n) => {
    const r = String(n || "");
    return r.length >= t ? r.slice(0, t) : r + o.repeat(t - r.length);
  });
}
function io(e, o = {}) {
  var x;
  const t = o.emptyChar || ".", n = Math.max(2, Number(o.keyframeInterval) || 6), r = so(e, t);
  if (!r.length) return [];
  const a = ((x = r[0]) == null ? void 0 : x.length) ?? 0, i = [], m = (M) => {
    let k = 0, w = M.length - 1;
    for (; k <= w && M[k] === t; ) k++;
    for (; w >= k && M[w] === t; ) w--;
    const u = at(M);
    if (k > w) return u;
    const d = k, f = M.length - 1 - w, v = M.slice(k, w + 1);
    let h = u;
    if (d + f >= 2 && d === Math.floor((a - v.length) / 2)) {
      const _ = "^" + at(v);
      _.length < h.length && (h = _);
      const s = v.split("").reverse().join("");
      if (v === s && v.length >= 4) {
        const g = v.length % 2 === 0 ? "|" + at(v.slice(0, v.length / 2)) : "||" + at(v.slice(0, (v.length + 1) / 2));
        g.length < h.length && (h = g);
      }
    }
    return h;
  }, y = (M, k) => {
    if (k === 0) return M;
    if (k > 0) return t.repeat(k) + M.slice(0, Math.max(0, M.length - k));
    const w = -k;
    return M.slice(Math.min(M.length, w)) + t.repeat(Math.min(M.length, w));
  }, p = (M) => {
    let k = -1, w = -1;
    for (let u = 0; u < M.length; u++)
      M[u] !== t && (k < 0 && (k = u), w = u);
    return { l: k, r: w };
  }, l = (M, k) => {
    const w = p(M), u = p(k);
    if (w.l < 0 || u.l < 0) return null;
    const d = Math.max(w.l, u.l), f = Math.min(w.r, u.r);
    if (d > f || f - d >= 2 && M.slice(d + 1, f) !== k.slice(d + 1, f) || f - d < 2 && M.slice(d, f + 1) !== k.slice(d, f + 1)) return null;
    const v = [];
    return u.l < w.l ? v.push("+L(" + at(k.slice(u.l, w.l)) + ")") : u.l > w.l && v.push("-L" + (u.l - w.l)), u.r > w.r ? v.push("+R(" + at(k.slice(w.r + 1, u.r + 1)) + ")") : u.r < w.r && v.push("-R" + (w.r - u.r)), v.length ? (M[d] !== k[d] && v.push("L+" + (d - u.l) + ":" + (k[d] ?? t)), f !== d && M[f] !== k[f] && v.push("R-" + (u.r - f) + ":" + (k[f] ?? t)), "~" + v.join(" ")) : M === k ? "~=" : null;
  };
  for (let M = 0; M < r.length; M++) {
    const k = r[M] ?? "", w = m(k);
    if (M === 0 || M % n === 0) {
      i.push(w);
      continue;
    }
    const u = r[M - 1] ?? "";
    let d = null;
    const f = l(u, k);
    f && (d = f);
    for (const v of [0, 1, -1]) {
      if (v > 0 && u.slice(a - v).replaceAll(t, "").length > 0 || v < 0 && u.slice(0, -v).replaceAll(t, "").length > 0) continue;
      const h = y(u, v), _ = [];
      let s = 0;
      const g = h.split("");
      for (; s < a; ) {
        if (h[s] === k[s]) {
          s++;
          continue;
        }
        let c = s;
        for (; c < a && h[c] !== k[c]; ) c++;
        const C = k.slice(s, c), A = at(C), P = p(g.join(""));
        if (P.l >= 0 && s >= P.l) {
          const L = `L+${s - P.l}:${A}`, I = c - 1 <= P.r ? `R-${P.r - (c - 1)}:${A}` : null;
          _.push(I && I.length < L.length ? I : L);
        } else
          _.push(`@${s}:${A}`);
        for (let L = s; L < c; L++) g[L] = k[L] ?? t;
        s = c;
      }
      if (_.length > 3) continue;
      const R = "~" + [v === 0 ? _.length ? "" : "=" : v > 0 ? `>${v}` : `<${-v}`, ..._].filter(Boolean).join(" ");
      (!d || R.length < d.length) && (d = R);
    }
    i.push(d && d.length < w.length ? d : w);
  }
  const b = [];
  for (let M = 0; M < i.length; M++) {
    const k = i[M] ?? "";
    if (k === "~=") {
      let w = M + 1;
      for (; w < i.length && i[w] === "~=" && w - M < 32; ) w++;
      const u = w - M;
      b.push(u > 1 ? "~=" + u : "~="), M = w - 1;
    } else
      b.push(k);
  }
  return b;
}
function gn(e) {
  const o = String(e || "").replace(Wt, "").trim();
  if (!o) throw new Error("隔离文本为空");
  const t = o.split(/\r?\n/);
  let n = "cq_semantic_v1", r = "反编译角色", a = 32, i = 32;
  const m = {}, y = [];
  let p = null;
  for (const l of t) {
    const b = l.trim();
    if (b) {
      if (b.startsWith("@MVU_ISOLATED_REF_V1")) {
        const x = b.match(/rule:\s*([^\s|]+)/);
        x && x[1] && (n = x[1]);
        const M = b.match(/name:\s*([^|]+)/);
        M && M[1] && (r = M[1].trim());
        const k = b.match(/stage:\s*(\d+)x(\d+)/i);
        k && (a = Number(k[1]) || 32, i = Number(k[2]) || 32);
        continue;
      }
      if (b.startsWith("@COLORS")) {
        const x = /([a-zA-Z_]+)\s*:\s*(#[0-9a-fA-F]{3,8}|none)/g;
        let M;
        for (; (M = x.exec(b)) !== null; )
          M[1] && M[2] && (m[M[1]] = M[2]);
        continue;
      }
      if (b.startsWith("=== [SLOT:")) {
        const x = b.replace(/^===\s*\[/, "").replace(/\]\s*===$/, ""), M = (v) => {
          const h = x.match(new RegExp(v + ":\\s*([^|\\]]+)"));
          return h && h[1] ? h[1].trim() : null;
        }, k = (M("pos") || "").match(/\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)/), w = (M("pivot") || "").match(/\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)/), u = M("parent"), d = M("socket"), f = (M("size") || "").match(/(\d+)x(\d+)/i);
        p = {
          slot: M("SLOT") || "accessory",
          id: M("id") || "slot_" + y.length,
          desc: M("desc") || "",
          width: f ? Number(f[1]) : 0,
          parentId: !u || u === "null" ? null : u,
          attachSocket: !d || d === "root" || d === "null" ? null : d,
          x: k ? Number(k[1]) : 0,
          y: k ? Number(k[2]) : 0,
          pivot: w ? [Number(w[1]), Number(w[2])] : [0.5, 0.5],
          zIndex: Number(M("z")) || y.length * 10,
          yRows: [],
          grid: []
        };
        continue;
      }
      if (b.startsWith("=== [/SLOT:")) {
        p && p.yRows && p.yRows.length && (p.grid = vt(p.yRows, ".", p.width || 0), y.push(p)), p = null;
        continue;
      }
      p && p.yRows && p.yRows.push(b);
    }
  }
  if (!y.length) throw new Error("隔离文本中未解析到任何有效 [SLOT] 像素块");
  return { schema: "MVU_ISOLATED_REF_V1", ruleId: n, name: r, stageW: a, stageH: i, colors: m, parts: y };
}
const lo = [
  { hi: "H", mid: "h", dark: "d", rim: "u" },
  { hi: "G", mid: "g", dark: "c", rim: "b" },
  { hi: "T", mid: "t", dark: "r", rim: "x" },
  { hi: "S", mid: "M", dark: "D", rim: "O" },
  { hi: "A", mid: "a", dark: "v", rim: "z" }
], co = Object.freeze({
  H: "u",
  h: "u",
  d: "u",
  u: "u",
  G: "b",
  g: "b",
  c: "b",
  b: "b",
  T: "x",
  t: "x",
  r: "x",
  x: "x",
  S: "O",
  M: "O",
  D: "O",
  O: "O",
  A: "z",
  a: "z",
  v: "z",
  z: "z",
  F: "s",
  f: "s",
  s: "k",
  k: "k",
  W: "M",
  I: "M",
  Y: "D",
  K: "K",
  P: "s",
  L: "l",
  l: "k"
}), fo = Object.freeze({
  H: "d",
  G: "c",
  T: "r",
  S: "M",
  A: "v",
  W: "Y",
  I: "Y"
}), ho = Object.freeze({
  H: "h",
  h: "d",
  d: "u",
  G: "g",
  g: "c",
  c: "b",
  T: "t",
  t: "r",
  r: "x",
  S: "M",
  M: "D",
  D: "O",
  A: "a",
  a: "v",
  v: "z",
  F: "f",
  f: "s",
  W: "I",
  I: "Y",
  P: "f"
});
function Kt(e, o = ".") {
  return Array.isArray(e) ? e.map(
    (t) => String(t || "").replace(/m/g, "M").replace(/ /g, o)
  ) : [];
}
const uo = Object.freeze({
  empty: ".",
  none: ".",
  transparent: ".",
  erase: ".",
  clear: ".",
  hair: "h",
  hair_hi: "H",
  hair_dark: "d",
  hair_rim: "u",
  garb: "g",
  cloth: "g",
  coat: "g",
  garb_hi: "G",
  garb_dark: "c",
  garb_rim: "b",
  trim: "t",
  gold: "t",
  brass: "t",
  trim_hi: "T",
  trim_dark: "r",
  metal: "M",
  steel: "M",
  silver: "S",
  iron: "D",
  accent: "a",
  glow: "A",
  gem: "a",
  skin: "F",
  blush: "P",
  lip: "L",
  eye: "e",
  white: "W",
  highlight: "W",
  ivory: "I",
  black: "K",
  ink: "K",
  dark: "K"
});
function po(e, o = null, t = "g") {
  const n = String(e ?? "").trim();
  if (!n || n === "." || n === " ") return ".";
  if (n.length === 1) return n === "m" ? "M" : n;
  const r = n.toLowerCase(), a = uo[r];
  if (a) return a;
  if (n.startsWith("#") && o && typeof o == "object") {
    const [i, m, y] = tt(n);
    let p = t, l = 1 / 0;
    for (const [b, x] of Object.entries(o)) {
      if (b.length !== 1 || b === ".") continue;
      const M = typeof x == "string" ? x : x && x.hex;
      if (!M) continue;
      const [k, w, u] = tt(M), d = 0.3 * (i - k) ** 2 + 0.59 * (m - w) ** 2 + 0.11 * (y - u) ** 2;
      d < l && (l = d, p = b);
    }
    return p;
  }
  return t;
}
function mo(e, o, t) {
  if (!Array.isArray(e)) return [];
  const n = t === "hair_front" || t === "hair_back" ? "h" : t === "face_mask" || t === "prop_front" ? "M" : t === "companion" ? "a" : "g";
  return e.map((r) => {
    if (!r || typeof r != "object") return r;
    const a = String(r.op || "").toLowerCase();
    if (r.erase === !0 || a === "cut" || a === "carve") return r;
    const i = r.color != null ? r.color : r.token;
    if (i == null) return r;
    const m = po(i, o, n);
    return m === i ? r : Object.assign({}, r, { color: m });
  });
}
function go(e, o, t = ".", n = {}) {
  const r = Number(n.defaultW) || o.maxW || 24, a = Number(n.defaultH) || o.maxH || 24, i = n.palette ?? null, m = n.slotKey || "", y = (b, x) => {
    var _;
    const M = b.filter(
      (s) => s.grid && s.grid.length && s.grid[0] && s.grid[0].length
    );
    if (!M.length) return { grid: [], offX: 0, offY: 0 };
    if (M.length === 1) {
      const s = M[0];
      return { grid: s.grid, offX: s.dx || 0, offY: s.dy || 0 };
    }
    let k = 1 / 0, w = 1 / 0, u = -1 / 0, d = -1 / 0;
    for (const s of M) {
      const g = s.grid.length, S = ((_ = s.grid[0]) == null ? void 0 : _.length) ?? 0;
      s.dx < k && (k = s.dx), s.dy < w && (w = s.dy), s.dx + S > u && (u = s.dx + S), s.dy + g > d && (d = s.dy + g);
    }
    const f = Math.max(1, u - k), v = Math.max(1, d - w), h = Array.from({ length: v }, () => new Array(f).fill(x));
    for (const s of M)
      for (let g = 0; g < s.grid.length; g++) {
        const S = s.grid[g] ?? "", R = h[g + s.dy - w];
        if (R)
          for (let c = 0; c < S.length; c++) {
            const C = S[c];
            C && C !== x && C !== " " && (R[c + s.dx - k] = C);
          }
      }
    return { grid: h.map((s) => s.join("")), offX: k, offY: w };
  }, p = (b) => {
    if (!b || typeof b != "object") return { grid: [], offX: 0, offY: 0 };
    let x = [];
    if (Array.isArray(b.primitives) && b.primitives.length) {
      const w = Number(b.w) || Number(e.w) || r, u = Number(b.h) || Number(e.h) || a, d = mo(b.primitives, i, m);
      x = wt(
        Tn(w, u, d, {
          matrix: !1,
          mirrorX: !!b.mirrorX
        })
      );
      const f = d.some(
        (_) => _ && (_.color === "." || _.erase === !0 || _.op === "cut" || _.op === "carve")
      ), v = d.some(
        (_) => _ && /^(poly|polygon|rotellipse|rotated_ellipse|ellipse|circle)$/i.test(String(_.op || ""))
      ), h = e.rimStyle === "none" || e.blendMode === "add";
      b.cleanup !== !1 && (x = wt(
        Ln(x, {
          fillPinholes: !f,
          removeOrphans: !h,
          pruneSpurs: v && !f && !h
        })
      ));
    }
    const M = bt(b), k = M.length ? vt(M, t, Number(b.w) || 0) : [];
    return x.length && k.length ? y(
      [
        { grid: x, dx: 0, dy: 0 },
        { grid: k, dx: Math.round(Number(b.yDx) || 0), dy: Math.round(Number(b.yDy) || 0) }
      ],
      t
    ) : { grid: x.length ? x : k, offX: 0, offY: 0 };
  };
  if (Array.isArray(e.subShapes) && e.subShapes.length) {
    const b = [], x = p(e);
    x.grid.length && b.push({ grid: x.grid, dx: x.offX, dy: x.offY });
    for (const k of e.subShapes) {
      const w = p(k);
      w.grid.length && b.push({
        grid: w.grid,
        dx: Math.round(Number(k.dx) || 0) + w.offX,
        dy: Math.round(Number(k.dy) || 0) + w.offY
      });
    }
    const M = y(b, t);
    return {
      grid: Kt(M.grid, t),
      offX: M.offX,
      offY: M.offY
    };
  }
  const l = p(e);
  return { grid: Kt(l.grid, t), offX: l.offX, offY: l.offY };
}
function xo(e, o = {}) {
  var p;
  if (!Array.isArray(e) || !e.length) return e;
  const t = o.emptyChar || ".", n = o.mode;
  if (n === !1) return e;
  const r = e.length, a = e[0] ? e[0].length : 0;
  if (a < 2 || r < 2) return e;
  const i = /* @__PURE__ */ new Map();
  for (const l of lo) {
    let b = 0, x = 0, M = r, k = -1;
    for (let u = 0; u < r; u++) {
      const d = e[u] ?? "";
      for (let f = 0; f < a; f++) {
        const v = d[f];
        v === l.mid ? (b++, u < M && (M = u), u > k && (k = u)) : (v === l.hi || v === l.dark) && (x++, u < M && (M = u), u > k && (k = u));
      }
    }
    (n === "force" && b >= 4 || b >= 4 && x <= 1) && i.set(l.mid, { cfg: l, minR: M, maxR: k, spanR: Math.max(1, k - M + 1) });
  }
  if (!i.size) return e;
  const m = e.map((l) => l.split("")), y = (l, b) => {
    var x;
    return l >= 0 && l < r && b >= 0 && b < a ? ((x = e[l]) == null ? void 0 : x[b]) ?? t : t;
  };
  for (let l = 0; l < r; l++) {
    const b = m[l];
    if (b)
      for (let x = 0; x < a; x++) {
        const M = ((p = e[l]) == null ? void 0 : p[x]) ?? t, k = i.get(M);
        if (!k) continue;
        const { cfg: w, minR: u, spanR: d } = k, f = (l - u) / d, v = (R) => R === w.mid || R === w.hi || R === w.dark, h = !v(y(l - 1, x)), _ = !v(y(l + 1, x)), s = !v(y(l, x - 1)), g = v(y(l, x + 1)), S = v(y(l + 1, x));
        f <= 0.42 && S && (h || !v(y(l - 2, x)) && g) && !(s && !g) ? b[x] = w.hi : (_ && f >= 0.45 || s && f >= 0.3 && !h) && (b[x] = w.dark);
      }
  }
  return m.map((l) => l.join(""));
}
function bo(e, o, t, n = ".") {
  var w, u, d, f, v;
  if (!Array.isArray(e) || !e.length) return { grid: e, padShift: 0, style: "none" };
  const r = t && t.rimStyle ? String(t.rimStyle).trim().toLowerCase() : "", a = t && t.autoRim;
  let i = r;
  if (!i)
    if (a === !0) i = "cq_selout";
    else if (typeof a == "string" && a.length === 1 && a !== n)
      i = "fixed:" + a;
    else return { grid: e, padShift: 0, style: "none" };
  if (i === "none" || i === "off") return { grid: e, padShift: 0, style: "none" };
  const m = e.length, y = e[0] ? e[0].length : 0, p = m + 2, l = y + 2, b = Array.from({ length: p }, () => new Array(l).fill(n));
  for (let h = 0; h < m; h++) {
    const _ = e[h] ?? "", s = b[h + 1];
    if (s)
      for (let g = 0; g < y; g++) s[g + 1] = _[g] || n;
  }
  const x = i.startsWith("fixed:") ? i.slice(6) : i === "hard" ? "K" : null, M = [], k = o === "hair_front" || o === "hair_back" || o === "headwear";
  for (let h = 0; h < p; h++)
    for (let _ = 0; _ < l; _++) {
      if (((w = b[h]) == null ? void 0 : w[_]) !== n) continue;
      const s = (h + 1 < p ? (u = b[h + 1]) == null ? void 0 : u[_] : void 0) ?? n, g = (h - 1 >= 0 ? (d = b[h - 1]) == null ? void 0 : d[_] : void 0) ?? n, S = (_ - 1 >= 0 ? (f = b[h]) == null ? void 0 : f[_ - 1] : void 0) ?? n, R = (_ + 1 < l ? (v = b[h]) == null ? void 0 : v[_ + 1] : void 0) ?? n, c = [s, g, S, R].filter((T) => T !== n);
      if (!c.length) continue;
      if (x) {
        M.push([h, _, x]);
        continue;
      }
      const C = s !== n ? s : g !== n ? g : c[0] ?? n, A = s !== n && g === n && S === n && R === n, P = g !== n && s === n && S === n && R === n, L = h / Math.max(1, p - 1), I = fo[C];
      A && L <= 0.3 && k && I ? M.push([h, _, I]) : o === "hair_front" && P && L >= 0.42 && L <= 0.85 && (g === "h" || g === "H" || g === "d") ? M.push([h, _, "d"]) : M.push([h, _, co[C] || "K"]);
    }
  for (const [h, _, s] of M) {
    const g = b[h];
    g && (g[_] = s);
  }
  return { grid: b.map((h) => h.join("")), padShift: 1, style: i };
}
function yo(e, o = ".") {
  var M;
  if (!e || !Array.isArray(e.layers)) return [];
  const t = [], n = rt(e), r = new Map(
    e.layers.filter((k) => k && k.visible !== !1).map((k) => [k.id, k])
  ), a = r.get("head_base");
  if (!a) return t;
  const i = n.get(a.id);
  if (!i) return t;
  const m = Math.round(i.mat[4]), y = Math.round(i.mat[5]), p = r.get("headwear"), l = r.get("hair_front");
  if (p && !p.coverFace && Array.isArray(p.grid) && p.grid.length) {
    const k = n.get(p.id);
    if (k) {
      const w = Math.round(k.mat[5]);
      let u = -1 / 0;
      for (let _ = p.grid.length - 1; _ >= 0; _--) {
        const s = p.grid[_];
        if ((Array.isArray(s) ? s.join("") : String(s || "")).replaceAll(o, "").trim().length > 0) {
          u = w + _;
          break;
        }
      }
      let d = y;
      if (l && Array.isArray(l.grid) && l.grid.length) {
        const _ = n.get(l.id);
        _ && (d = Math.min(d, Math.round(_.mat[5])));
      }
      const f = d - u, v = Math.max(0, y + 2 - u), h = Math.min(f - 1, v);
      Number.isFinite(f) && f > 1 && f <= 6 && h > 0 && (p.y = (Number(p.y) || 0) + h, t.push(`headwear 自动下拉 ${h}px 贴合头顶`));
    }
  }
  const b = !!r.get("face_mask"), x = !!(p && p.coverFace);
  if (!b && !x) {
    const k = rt(e), w = (f, v, h, _) => {
      let s = 0;
      for (const g of ["hair_front", "hair_back", "headwear"]) {
        const S = r.get(g);
        if (!S || !Array.isArray(S.grid) || !S.grid.length) continue;
        const R = k.get(S.id);
        if (!R) continue;
        const c = Math.round(R.mat[4]), C = Math.round(R.mat[5]);
        for (let A = 0; A < S.grid.length; A++) {
          const P = C + A;
          if (P < h || P > _) continue;
          const L = S.grid[A];
          if (L)
            for (let I = 0; I < L.length; I++) {
              const T = c + I, $ = L[I];
              T >= f && T <= v && $ && $ !== o && $ !== " " && s++;
            }
        }
      }
      return s;
    }, u = w(m - 1, m, y + 1, y + 5), d = w(m + 11, m + 12, y + 1, y + 4);
    if (u === 0 && d === 0) {
      const f = [
        [31, 34, "h"],
        [32, 34, "h"],
        [31, 35, "h"],
        [32, 35, "d"],
        [31, 36, "d"],
        [32, 36, "d"],
        [31, 37, "d"],
        [32, 37, "u"],
        [31, 38, "u"],
        [43, 34, "h"],
        [44, 34, "h"],
        [43, 35, "h"],
        [44, 35, "d"],
        [43, 36, "d"],
        [44, 36, "u"],
        [43, 37, "u"]
      ];
      if (!!!(l && l.attachSocket === "origin70" && (Number(l.pivotX) || 0) === 0 && (Number(l.pivotY) || 0) === 0) || !l) {
        const h = Array.from({ length: 6 }, () => new Array(14).fill(o));
        for (const [_, s, g] of f) {
          const S = s - 34, R = _ - 31;
          if (S >= 0 && S < 6 && R >= 0 && R < 14) {
            const c = h[S];
            c && (c[R] = g);
          }
        }
        e.layers.push({
          id: l ? "hair_sideburns" : "hair_front",
          name: "头部前层·自动鬓角",
          boneRole: "hair",
          parentId: "head_base",
          attachSocket: "origin70",
          x: 31,
          y: 34,
          angle: 0,
          scaleX: 1,
          scaleY: 1,
          pivotX: 0,
          pivotY: 0,
          zIndex: 40,
          blendMode: "normal",
          skipOutline: !1,
          rimStyle: "cq_selout",
          flipX: !1,
          flipY: !1,
          opacity: 1,
          visible: !0,
          locked: !1,
          grid: h.map((_) => _.join(""))
        });
      } else {
        const h = Math.round(Number(l.x) || 0), _ = Math.round(Number(l.y) || 0), s = ((M = l.grid[0]) == null ? void 0 : M.length) || 0, g = l.grid.length, S = Math.min(h, 31), R = Math.min(_, 34), c = Math.max(h + s - 1, 44), C = Math.max(_ + g - 1, 39), A = Array.from(
          { length: C - R + 1 },
          () => new Array(c - S + 1).fill(o)
        );
        for (let P = 0; P < g; P++) {
          const L = l.grid[P], I = A[_ - R + P];
          if (!(!L || !I))
            for (let T = 0; T < s; T++) {
              const $ = L[T];
              $ && $ !== o && (I[h - S + T] = $);
            }
        }
        for (const [P, L, I] of f) {
          const T = L - R, $ = P - S, j = A[T];
          j && j[$] === o && (j[$] = I);
        }
        l.x = S, l.y = R, l.grid = A.map((P) => P.join(""));
      }
      t.push("露脸角色脸颊两侧无发丝，已自动补齐 3/4 鬓角包裹");
    }
  }
  return t;
}
function wo(e, o = ".") {
  var b;
  if (!e || !Array.isArray(e.layers)) return 0;
  const t = rt(e), n = new Map(
    e.layers.filter((x) => x && x.visible !== !1).map((x) => [x.id, x])
  ), r = n.get("head_base"), a = r ? t.get(r.id) : null, i = a ? Math.round(a.mat[4]) : 32, m = a ? Math.round(a.mat[5]) : 34, y = (x, M) => M >= m + 2 && M <= m + 4 && (x >= i + 1 && x <= i + 3 || x >= i + 9 && x <= i + 10);
  let p = 0;
  const l = (x, M) => {
    const k = n.get(x);
    if (!k || !Array.isArray(k.grid) || !k.grid.length) return;
    const w = t.get(k.id);
    if (!w) return;
    const u = Math.round(w.mat[4]), d = Math.round(w.mat[5]), f = [];
    for (let v = 0; v < k.grid.length; v++) {
      const h = k.grid[v];
      if (h)
        for (let _ = 0; _ < h.length; _++) {
          const s = h[_];
          if (!s || s === o || s === " ") continue;
          const g = v + 1 < k.grid.length ? k.grid[v + 1] : void 0, S = g ? g[_] : void 0;
          !!(S && S !== o) || f.push([u + _, d + v + 1]);
        }
    }
    if (f.length)
      for (const v of M) {
        const h = n.get(v);
        if (!h || !Array.isArray(h.grid) || !h.grid.length) continue;
        const _ = t.get(h.id);
        if (!_) continue;
        const s = Math.round(_.mat[4]), g = Math.round(_.mat[5]), S = un(h.grid), R = h.grid.map(
          (C) => typeof C == "string" ? C.split("") : C.slice()
        );
        let c = !1;
        for (const [C, A] of f) {
          if (v === "head_base" && y(C, A)) continue;
          const P = A - g, L = C - s, I = R[P];
          if (!I || L < 0 || L >= I.length) continue;
          const T = I[L], $ = T ? ho[T] : void 0;
          $ && $ !== T && (I[L] = $, c = !0, p++);
        }
        c && (h.grid = S ? R : R.map((C) => C.join("")));
      }
  };
  return (b = n.get("headwear")) != null && b.coverFace || l("headwear", ["hair_front", "head_base"]), l("head_base", ["torso"]), p;
}
function kt(e) {
  if (!ze(e)) return {};
  const o = (t) => typeof e[t] == "string" ? e[t] : void 0;
  return {
    hair: o("hair"),
    eye: o("eye"),
    skin: o("skin"),
    blush: o("blush"),
    garb: o("garb"),
    garbMain: o("garbMain"),
    trim: o("trim"),
    garbTrim: o("garbTrim"),
    accent: o("accent"),
    metal: o("metal")
  };
}
function vo(e) {
  const o = (a) => typeof e[a] == "string" ? e[a] : void 0, t = (a) => typeof e[a] == "number" ? e[a] : void 0, n = (a) => typeof e[a] == "boolean" ? e[a] : void 0, r = (a) => {
    if (!Array.isArray(a)) return;
    const i = [];
    for (const m of a)
      Array.isArray(m) && m.length >= 2 ? i.push([Number(m[0]) || 0, Number(m[1]) || 0]) : ze(m) && i.push({ x: Number(m.x) || 0, y: Number(m.y) || 0 });
    return i;
  };
  return {
    op: String(e.op ?? ""),
    color: o("color"),
    c: o("c"),
    token: o("token"),
    erase: n("erase"),
    mirrorX: n("mirrorX"),
    filled: n("filled"),
    thickness: t("thickness"),
    width: t("width"),
    x: t("x"),
    y: t("y"),
    x0: t("x0"),
    y0: t("y0"),
    x1: t("x1"),
    y1: t("y1"),
    x2: t("x2"),
    y2: t("y2"),
    x3: t("x3"),
    y3: t("y3"),
    w: t("w"),
    h: t("h"),
    cx: t("cx"),
    cy: t("cy"),
    rx: t("rx"),
    ry: t("ry"),
    r: t("r"),
    angle: t("angle"),
    deg: t("deg"),
    startAngle: t("startAngle"),
    endAngle: t("endAngle"),
    points: r(e.points),
    pts: r(e.pts)
  };
}
function ct(e) {
  if (typeof e == "string") return e;
  if (Array.isArray(e)) return e.map((o) => String(o ?? ""));
}
function xn(e) {
  const o = (p) => typeof e[p] == "string" ? e[p] : void 0, t = (p) => typeof e[p] == "number" ? e[p] : void 0, n = (p) => typeof e[p] == "boolean" ? e[p] : void 0, r = o("alignX"), a = o("alignY"), i = e.autoShade, m = e.autoRim, y = {
    id: o("id"),
    name: o("name"),
    anchor: o("anchor"),
    alignX: r === "left" || r === "center" || r === "right" ? r : void 0,
    alignY: a === "top" || a === "center" || a === "bottom" ? a : void 0,
    ox: t("ox"),
    oy: t("oy"),
    x: t("x"),
    y: t("y"),
    dx: t("dx"),
    dy: t("dy"),
    w: t("w"),
    h: t("h"),
    yDx: t("yDx"),
    yDy: t("yDy"),
    zIndex: t("zIndex"),
    angle: t("angle"),
    socket: o("socket"),
    coordSpace: o("coordSpace"),
    coverFace: n("coverFace"),
    eyeSafe: n("eyeSafe"),
    autoShade: typeof i == "boolean" || i === "auto" || i === "force" ? i : void 0,
    rimStyle: o("rimStyle"),
    autoRim: typeof m == "boolean" || typeof m == "string" ? m : void 0,
    blendMode: typeof e.blendMode == "string" ? jn(e.blendMode) : void 0,
    skipOutline: n("skipOutline"),
    flipX: n("flipX"),
    flipY: n("flipY"),
    mirrorX: n("mirrorX"),
    cleanup: n("cleanup"),
    yRows: ct(e.yRows),
    rows: ct(e.rows),
    lines: ct(e.lines),
    grid: ct(e.grid),
    pixels: ct(e.pixels),
    colors: ze(e.colors) ? kt(e.colors) : void 0,
    colorsOverride: ze(e.colorsOverride) ? kt(e.colorsOverride) : void 0
  };
  if (Array.isArray(e.primitives)) {
    const p = [];
    for (const l of e.primitives)
      ze(l) && typeof l.op == "string" && p.push(vo(l));
    y.primitives = p;
  }
  if (Array.isArray(e.subShapes)) {
    const p = [];
    for (const l of e.subShapes)
      ze(l) && p.push(xn(l));
    y.subShapes = p;
  }
  return y;
}
function ko(e, o) {
  if (!ze(e)) return null;
  const t = typeof e.slot == "string" ? e.slot : "accessory", n = typeof e.id == "string" ? e.id : `${t}_${o}`, r = e.pivot, a = Array.isArray(r) && r.length >= 2 ? [Number(r[0]), Number(r[1])] : [0.5, 0.5], i = Array.isArray(e.yRows) ? e.yRows.map((y) => String(y ?? "")) : void 0, m = Array.isArray(e.grid) ? e.grid.map((y) => String(y ?? "")) : [];
  return {
    slot: t,
    id: n,
    name: typeof e.name == "string" ? e.name : void 0,
    desc: typeof e.desc == "string" ? e.desc : void 0,
    parentId: typeof e.parentId == "string" ? e.parentId : null,
    attachSocket: typeof e.attachSocket == "string" ? e.attachSocket : null,
    x: Number(e.x) || 0,
    y: Number(e.y) || 0,
    pivot: a,
    zIndex: typeof e.zIndex == "number" ? e.zIndex : o * 10,
    width: Number(e.width) || 0,
    flipX: !!e.flipX,
    flipY: !!e.flipY,
    yRows: i,
    grid: m
  };
}
function Et(e, o, t = {}) {
  const n = mt(o), r = [];
  let a;
  if (typeof e == "string") {
    const i = e.replace(Wt, "").replace(/^```(?:json|javascript|js|text)?\s*/i, "").replace(/\s*```$/i, "").trim();
    if (i.includes("{") && !i.startsWith("@MVU_ISOLATED_REF_V1") && !i.startsWith("=== [SLOT:"))
      a = Gn(i);
    else {
      const m = gn(i);
      a = {
        schema: m.schema,
        ruleId: m.ruleId,
        name: m.name,
        stageW: m.stageW,
        stageH: m.stageH,
        colors: m.colors,
        parts: m.parts
      };
    }
  } else if (ze(e))
    a = e;
  else
    throw new Error("不支持的反编译输入类型");
  if (a.schema === "MVU_ISOLATED_REF_V1" || Array.isArray(a.parts)) {
    const i = Array.isArray(a.parts) ? a.parts : [], m = [];
    for (let f = 0; f < i.length; f++) {
      const v = ko(i[f], f);
      v && m.push(v);
    }
    const { palette: y, mvuPalette: p } = ro(
      kt(a.colors),
      n,
      t
    ), l = new Set(m.map((f) => f.id)), b = {
      head_base: "head",
      headwear: "accessory",
      hair_front: "hair",
      hair_back: "hair",
      torso: "body",
      legs: "leg",
      acc_back: "cape",
      accessory: "accessory"
    }, x = m.map((f, v) => {
      const h = Dt(n, f.slot), _ = Array.isArray(f.yRows) && f.yRows.length ? vt(f.yRows, n.alphabet.empty, f.width || 0) : vt(f.grid || [], n.alphabet.empty, f.width || 0), s = f.parentId && l.has(f.parentId) ? f.parentId : null, g = {
        id: f.id || `${f.slot}_${v}`,
        name: f.name || `${h.label}·反编译`,
        boneRole: b[f.slot] || "accessory",
        parentId: s,
        x: Number(f.x) || 0,
        y: Number(f.y) || 0,
        angle: 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: Array.isArray(f.pivot) ? Number(f.pivot[0]) : 0.5,
        pivotY: Array.isArray(f.pivot) ? Number(f.pivot[1]) : 0.5,
        zIndex: typeof f.zIndex == "number" ? f.zIndex : h.zIndex || v * 10,
        flipX: !!f.flipX,
        flipY: !!f.flipY,
        opacity: 1,
        visible: !0,
        locked: !1,
        blendMode: "normal",
        skipOutline: !1,
        grid: _
      };
      return s && f.attachSocket && f.attachSocket !== "root" && !String(f.attachSocket).includes(".") && (g.attachSocket = f.attachSocket), g;
    }), M = {
      id: "dec_" + Date.now().toString(36),
      name: typeof a.name == "string" && a.name ? a.name : "反编译角色",
      stageW: Number(a.stageW) || 32,
      stageH: Number(a.stageH) || 32,
      outlineMode: "none",
      outlineRatio: 0.2,
      palette: y,
      mvuPalette: p || void 0,
      layers: x
    }, k = An(M), w = !k.empty && (k.minX < 0 || k.minY < 0 || k.maxX > M.stageW || k.maxY > M.stageH), u = t.autoFit === !0 || w ? Ft(M, {
      minW: M.stageW,
      minH: M.stageH,
      padX: 2,
      padTop: 2,
      padBottom: 1
    }) : M, d = et(u);
    return {
      rig: d,
      schema: "MVU_ISOLATED_REF_V1",
      warnings: r,
      stats: { layerCount: d.layers.length, stageW: d.stageW, stageH: d.stageH }
    };
  }
  if (a.schema === "MVU_CHAR_BLUEPRINT_V6_HYBRID" || a.schema === "MVU_UNIVERSAL_1D_V3" || a.customParts || a.slots) {
    const i = t.rigLib ?? null;
    if (!i || typeof i.buildHumanRig != "function")
      throw new Error("编译 1D 蓝图需要 MVU_CHARACTER_RIG_LIB");
    const m = ze(a.slots) ? a.slots : {}, y = kt(a.colors), p = (f, v) => typeof m[f] == "string" && m[f] ? m[f] : v, l = typeof m.headwear == "string" ? m.headwear : "", b = typeof m.back == "string" ? m.back : "", x = i.buildHumanRig(
      {
        headBase: p("headBase", "female"),
        faceSlot: p("face", "smile"),
        garbSlot: p("body", p("garb", "neutral")),
        hairSlot: "none",
        headSlot: l.startsWith("cpart:") ? l : "none",
        backSlot: b.startsWith("cpart:") ? b : "none",
        handSlot: "none",
        poseState: p("pose", "stand"),
        blushMode: y.blush === "none" ? "none" : "auto"
      },
      null,
      null,
      "NEUTRAL",
      {
        fallbackSilhouette: !1,
        customColors: {
          hair: y.hair,
          eye: y.eye,
          skin: y.skin,
          blush: y.blush,
          garbMain: y.garb || y.garbMain,
          garbTrim: y.trim || y.garbTrim,
          accent: y.accent,
          metal: y.metal
        }
      }
    ), M = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]), k = String(a.coordSpace || "").toLowerCase() === "unified32", w = ze(a.customParts) ? a.customParts : {}, u = {
      headwear: "accessory",
      face_mask: "accessory",
      hair_front: "hair",
      hair_back: "hair",
      acc_back: "cape",
      prop_front: "weapon",
      companion: "prop",
      accessory: "accessory",
      torso: "body",
      legs: "leg"
    };
    for (const [f, v] of Object.entries(w)) {
      if (!f || f.startsWith("_") || M.has(f) || !ze(v))
        continue;
      const h = xn(v), _ = Dt(n, f), s = !!(Array.isArray(h.primitives) && h.primitives.length || Array.isArray(h.subShapes) && h.subShapes.some((ee) => Array.isArray(ee == null ? void 0 : ee.primitives) && ee.primitives.length)), g = bt(h).length > 0 || !!(Array.isArray(h.subShapes) && h.subShapes.some((ee) => bt(ee).length > 0));
      if (!s && !g) continue;
      const S = bt(h), R = !h.anchor && !s && S.length >= 20, c = String(h.coordSpace || "").toLowerCase() === "unified32" || k && (s || R), C = go(h, _, n.alphabet.empty, {
        defaultW: c ? gt.w : void 0,
        defaultH: c ? gt.h : void 0,
        palette: x.palette,
        slotKey: f
      });
      let A = C.grid;
      if (!A.length) {
        r.push(`槽位 ${f} 像素为空，已跳过`);
        continue;
      }
      let P = 0, L = 0;
      const I = h.ox !== void 0 || h.oy !== void 0 || h.x !== void 0 || h.y !== void 0;
      if (c || !I) {
        const ee = fn(A);
        if (ee.empty) continue;
        const pe = wt(ee.grid);
        pe.length && (A = pe, P = ee.offsetX, L = ee.offsetY);
      }
      A = xo(A, {
        emptyChar: n.alphabet.empty,
        mode: h.autoShade === !1 ? !1 : h.autoShade === "force" ? "force" : "auto"
      });
      const T = A[0] ? A[0].length : 0, $ = A.length;
      let j, O, K = null;
      if (c && !I)
        j = gt.ox + C.offX + P + (Number(h.dx) || 0), O = gt.oy + C.offY + L + (Number(h.dy) || 0), K = String(h.anchor || "").trim().toLowerCase() || "unified32";
      else {
        const ee = Un(
          f,
          h,
          T,
          $,
          _,
          A,
          n.alphabet.empty
        );
        j = ee.oxVal, O = ee.oyVal, K = ee.anchorUsed;
      }
      const Z = h.coverFace === !0 || h.eyeSafe === !1 || f === "face_mask" || K === "head_full" || K === "face_mask", X = bo(A, f, h, n.alphabet.empty);
      if (X.padShift > 0 && (A = X.grid, j -= X.padShift, O -= X.padShift), !Z && (f === "hair_front" || f === "headwear") && (A = A.map((ee, pe) => {
        const me = O + pe;
        if (me < 37 || me > 38) return ee;
        const ge = ee.split("");
        for (let we = 0; we < ge.length; we++) {
          const ve = j + we;
          (ve >= 33 && ve <= 35 || ve >= 41 && ve <= 42) && (ge[we] = n.alphabet.empty);
        }
        return ge.join("");
      })), f === "torso") {
        const ee = x.layers.find((me) => me.id === "torso"), pe = {
          origin70: { x: -j, y: -O },
          neck: { x: 38 - j, y: 42 - O },
          back: { x: 38 - j, y: 46 - O }
        };
        ee ? (ee.name = h.name || _.label + "·1D", ee.grid = A, ee.sockets = pe, h.blendMode && (ee.blendMode = h.blendMode), h.skipOutline !== void 0 && (ee.skipOutline = !!h.skipOutline), h.rimStyle && (ee.rimStyle = String(h.rimStyle))) : x.layers.push({
          id: "torso",
          name: h.name || _.label + "·1D",
          boneRole: "body",
          parentId: null,
          x: 0,
          y: 0,
          angle: 0,
          scaleX: 1,
          scaleY: 1,
          pivotX: 0,
          pivotY: 0,
          zIndex: typeof h.zIndex == "number" ? h.zIndex : _.zIndex || 20,
          sockets: pe,
          blendMode: h.blendMode || "normal",
          skipOutline: !!h.skipOutline,
          rimStyle: h.rimStyle ? String(h.rimStyle) : void 0,
          flipX: !1,
          flipY: !1,
          opacity: 1,
          visible: !0,
          locked: !1,
          grid: A
        });
        continue;
      }
      (/* @__PURE__ */ new Set([
        "headwear",
        "face_mask",
        "acc_back",
        "prop_front",
        "companion",
        "accessory",
        "hair_front",
        "hair_back",
        "head_base",
        "legs"
      ])).has(f) && (x.layers = x.layers.filter((ee) => ee.id !== f));
      const te = String(h.socket || _.socket || "torso.origin70"), ae = te.includes(".") ? te.split(".") : ["torso", te], he = ae[0] ?? "torso", ye = ae[1] ?? "", Te = he !== "root" && x.layers.some((ee) => ee.id === he), Ce = {
        id: h.id || f,
        name: h.name || _.label + "·1D编译",
        boneRole: u[f] || "accessory",
        parentId: Te ? he : null,
        x: j,
        y: O,
        angle: Number(h.angle) || 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: 0,
        pivotY: 0,
        zIndex: typeof h.zIndex == "number" ? h.zIndex : _.zIndex || 45,
        blendMode: h.blendMode || "normal",
        skipOutline: !!(h.skipOutline || X.style === "none"),
        rimStyle: X.style,
        coverFace: Z,
        flipX: !!h.flipX,
        flipY: !!h.flipY,
        opacity: 1,
        visible: !0,
        locked: !1,
        grid: A
      };
      Te && ye && ye !== "root" && (Ce.attachSocket = ye), f === "head_base" && (Ce.sockets = { origin70: { x: -j, y: -O } });
      const ue = h.colors ?? h.colorsOverride ?? null;
      if (ue) {
        const ee = {}, pe = (me, ge) => {
          if (!me || typeof me != "string" || !me.startsWith("#")) return;
          const we = yt(me, { hueShiftHi: 10, hueShiftLo: 15 });
          ee[ge[0]] = we.hi, ee[ge[1]] = we.mid, ee[ge[2]] = we.dark, ee[ge[3]] = we.selout;
        };
        if (pe(ue.hair, ["H", "h", "d", "u"]), pe(ue.garb || ue.garbMain, ["G", "g", "c", "b"]), pe(ue.trim || ue.garbTrim, ["T", "t", "r", "x"]), pe(ue.metal, ["S", "M", "D", "O"]), pe(ue.accent, ["A", "a", "v", "z"]), ue.eye && typeof ue.eye == "string" && ue.eye.startsWith("#")) {
          const me = yt(ue.eye);
          ee.e = me.mid, ee.q = me.dark;
        }
        Object.keys(ee).length > 0 && (Ce.paletteOverride = ee);
      }
      x.layers.push(Ce);
    }
    x.name = typeof a.name == "string" && a.name ? a.name : x.name, x.id = "v6h_" + Date.now().toString(36), x.layers.sort((f, v) => (f.zIndex || 0) - (v.zIndex || 0)), yo(x, n.alphabet.empty), x.layers.sort((f, v) => (f.zIndex || 0) - (v.zIndex || 0)), a.enableAO !== !1 && wo(x, n.alphabet.empty);
    const d = et(
      Ft(x, { minW: 32, minH: 32, padX: 2, padTop: 2, padBottom: 2 })
    );
    return {
      rig: d,
      schema: "MVU_CHAR_BLUEPRINT_V6_HYBRID",
      warnings: r,
      stats: { layerCount: d.layers.length, stageW: d.stageW, stageH: d.stageH }
    };
  }
  throw new Error("未识别的反编译格式：需为 MVU_ISOLATED_REF_V1 或 MVU_CHAR_BLUEPRINT_V6_HYBRID");
}
function Jt(e, o = {}) {
  var R;
  const t = o && typeof o == "object" ? o : {}, n = t.autoFix !== !1, r = mt(t.ruleProfile), a = [], i = [], m = [];
  if (!e || !Array.isArray(e.layers))
    return {
      ok: !1,
      score: 0,
      errors: ["无效的 Rig 对象"],
      warnings: i,
      fixes: m,
      summary: "校验失败"
    };
  const y = (c) => {
    if (typeof c != "string" || !c.startsWith("#")) return !1;
    const [C, A, P] = tt(c);
    return C <= 12 && A <= 12 && P <= 12;
  };
  if (e.palette && typeof e.palette == "object")
    for (const [c, C] of Object.entries(e.palette)) {
      const A = typeof C == "string" ? C : C && C.hex;
      y(A) && (n ? (typeof C == "string" ? e.palette[c] = { hex: "#332233" } : C && (C.hex = "#332233"), m.push(`色板 [${c}] 死黑 ${String(A)} 已自动替换为 CQ 暖深墨 #332233`)) : i.push(`色板 [${c}] 使用了禁用的死黑 ${String(A)}`));
    }
  for (const c of e.layers)
    if (!(!c || !c.paletteOverride || typeof c.paletteOverride != "object"))
      for (const [C, A] of Object.entries(c.paletteOverride)) {
        const P = typeof A == "string" ? A : A && A.hex;
        y(P) && (n ? (typeof A == "string" ? c.paletteOverride[C] = "#332233" : A && (A.hex = "#332233"), m.push(`图层 ${c.id} 覆写色 [${C}] 死黑 ${String(P)} 已替换为 CQ 暖深墨 #332233`)) : i.push(`图层 ${c.id} 覆写色 [${C}] 使用了禁用的死黑 ${String(P)}`));
      }
  const p = /* @__PURE__ */ new Set(["head_base", "head"]);
  for (const c of e.layers) {
    if (!c || c.visible === !1 || !Array.isArray(c.grid) || !c.grid.length) {
      i.push(`图层 ${c ? c.id : "?"} 为空`);
      continue;
    }
    const C = zt(c), A = r.slots[C], P = c.grid.length, L = c.grid[0] ? c.grid[0].length : 0;
    if (A && (L > A.maxW + 6 || P > A.maxH + 6) && i.push(
      `槽位 ${C} (${L}×${P}) 超出协议建议红线 (${A.maxW}×${A.maxH})`
    ), !(p.has(c.id) || c.blendMode === "add" || c.rimStyle === "none" || /bubble|spark|halo|mote|star|banner|flag|wing|星|旗|光|焰/i.test(
      String(c.name || c.id || "")
    )) && L >= 3 && P >= 3) {
      const T = (K, Z) => {
        if (K < 0 || K >= P || Z < 0 || Z >= L) return !1;
        const X = c.grid[K], J = X ? X[Z] : void 0;
        return !!(J && J !== "." && J !== " ");
      };
      let $ = 0;
      const j = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1]
      ], O = [];
      for (let K = 0; K < P; K++)
        for (let Z = 0; Z < L; Z++) {
          if (!T(K, Z)) continue;
          let X = 0;
          for (const [J, te] of j)
            if (T(K + te, Z + J)) {
              X++;
              break;
            }
          X === 0 && O.push([K, Z]);
        }
      if (O.length > 0 && O.length <= 6)
        if (n) {
          if (un(c.grid))
            for (const [K, Z] of O) {
              const X = c.grid[K];
              X && (X[Z] = ".", $++);
            }
          else if (Fn(c.grid))
            for (const [K, Z] of O) {
              const X = c.grid[K];
              X !== void 0 && (c.grid[K] = X.slice(0, Z) + "." + X.slice(Z + 1), $++);
            }
          m.push(`图层 ${c.id} 自动清理 ${$} 个孤立 1×1 噪点`);
        } else
          i.push(`图层 ${c.id} 存在 ${O.length} 个孤立 1×1 噪点`);
    }
  }
  const l = e.layers.find((c) => c && c.id === "head_base" && c.visible !== !1), b = e.layers.find((c) => c && c.id === "headwear" && c.visible !== !1);
  if (l && b && !b.coverFace && Array.isArray(b.grid) && b.grid.length) {
    const c = () => {
      const A = rt(e), P = A.get(l.id), L = A.get(b.id);
      if (!P || !L) return 0;
      const I = Math.round(P.mat[4]), T = Math.round(P.mat[5]), $ = /* @__PURE__ */ new Set();
      for (let Z = 3; Z <= 4; Z++)
        for (const X of [1, 2, 3, 9, 10]) $.add(`${I + X},${T + Z}`);
      const j = Math.round(L.mat[4]), O = Math.round(L.mat[5]);
      let K = 0;
      for (let Z = 0; Z < b.grid.length; Z++) {
        const X = b.grid[Z];
        if (X)
          for (let J = 0; J < X.length; J++) {
            const te = X[J];
            te && te !== "." && $.has(`${j + J},${O + Z}`) && K++;
          }
      }
      return K;
    };
    let C = c();
    if (C >= 2 && n) {
      const A = Number(b.y) || 0;
      let P = 0;
      for (let L = 1; L <= 4; L++) {
        b.y = A - L;
        const I = c();
        if (I < C) {
          if (C = I, P = L, C < 2) break;
        } else {
          b.y = A - P;
          break;
        }
      }
      P > 0 && m.push(`headwear 遮挡眼区，已自动上移 ${P}px 避让`);
    }
    C >= 2 && i.push(`headwear 仍遮挡 ${C} 个眼部像素（建议削薄帽檐或调小高度）`);
  }
  const x = e.layers.find((c) => c && c.id === "hair_front" && c.visible !== !1);
  if (l && x && Array.isArray(x.grid) && x.grid.length) {
    const c = rt(e), C = c.get(l.id), A = c.get(x.id);
    if (C && A) {
      const P = Math.round(C.mat[4]), L = Math.round(C.mat[5]), I = /* @__PURE__ */ new Set();
      for (let O = 3; O <= 4; O++)
        for (const K of [2, 3, 9]) I.add(`${P + K},${L + O}`);
      const T = Math.round(A.mat[4]), $ = Math.round(A.mat[5]);
      let j = 0;
      for (let O = 0; O < x.grid.length; O++) {
        const K = x.grid[O];
        if (K)
          for (let Z = 0; Z < K.length; Z++) {
            const X = K[Z];
            X && X !== "." && I.has(`${T + Z},${$ + O}`) && j++;
          }
      }
      j >= 2 && i.push(`槽位 hair_front 刘海遮挡 ${j} 个眼瞳像素`);
    }
  }
  if (e.palette && e.palette.h && e.palette.g) {
    const c = e.palette.h, C = e.palette.g, A = typeof c == "string" ? c : c.hex, P = typeof C == "string" ? C : C.hex;
    if (A && P) {
      const [L, I, T] = tt(A), [$, j, O] = tt(P);
      if (Math.sqrt(0.3 * (L - $) ** 2 + 0.59 * (I - j) ** 2 + 0.11 * (T - O) ** 2) < 28)
        if (n) {
          const [, , Z] = ut(L, I, T), [X, J, te] = ut($, j, O), ae = Z <= 0.45 ? Math.min(0.82, Math.max(te + 0.22, 0.56)) : Math.max(0.18, Math.min(te - 0.22, 0.34)), [he, ye, Te] = En(X, Math.min(0.85, J + 0.06), ae), Ce = Rn(he, ye, Te, 255), ue = yt(Ce, { hueShiftHi: 10, hueShiftLo: 14 }), ee = (pe, me) => {
            const ge = e.palette[pe];
            ge && (typeof ge == "string" ? e.palette[pe] = { hex: me } : ge.hex = me);
          };
          ee("G", ue.hi), ee("g", ue.mid), ee("c", ue.dark), ee("b", ue.selout), m.push(`发色与服饰色距过近，已自动拉开服饰明度至 ${Ce}`);
        } else
          i.push(`发色(${A})与服饰主色(${P})对比度偏低，轮廓易黏连`);
    }
  }
  const M = (c) => {
    if (!c || !Array.isArray(c.grid)) return 0;
    let C = 0;
    for (const A of c.grid)
      if (A)
        for (let P = 0; P < A.length; P++) {
          const L = A[P];
          L && L !== "." && L !== " " && C++;
        }
    return C;
  }, k = rt(e), w = (c, C) => {
    var I;
    const A = C.get(c.id);
    if (!A || !Array.isArray(c.grid) || !c.grid.length) return null;
    const P = Math.round(A.mat[4]), L = Math.round(A.mat[5]);
    return {
      minX: P,
      maxX: P + (((I = c.grid[0]) == null ? void 0 : I.length) || 0) - 1,
      minY: L,
      maxY: L + c.grid.length - 1
    };
  }, u = e.layers.find((c) => c && c.id === "head_base" && c.visible !== !1), d = e.layers.find((c) => c && c.id === "hair_front" && c.visible !== !1), f = e.layers.find((c) => c && c.id === "hair_back" && c.visible !== !1), v = e.layers.find((c) => c && c.id === "torso" && c.visible !== !1), h = e.layers.find((c) => c && c.id === "headwear" && c.visible !== !1);
  if (u) {
    const c = w(u, k);
    if (M(u) < 20 && i.push("槽位 head_base 有效像素过少，裸脸不完整"), d) {
      const C = w(d, k);
      M(d) < 16 && i.push("槽位 hair_front 像素过少，疑似贴头皮或串槽"), c && C && (C.maxY < c.minY - 1 || C.minY > c.maxY) && i.push("槽位 hair_front 与 head_base 脱节悬空");
    }
    if (f && M(f) > 0 && M(f) < 10 && i.push("槽位 hair_back 仅剩微小残片，疑似被其他槽位吞并"), h && c) {
      const C = w(h, k), A = d ? Math.min(c.minY, ((R = w(d, k)) == null ? void 0 : R.minY) ?? c.minY) : c.minY;
      C && C.maxY < A - 3 && i.push("槽位 headwear 悬空脱离头顶");
    }
    if (v && c) {
      const C = w(v, k);
      C && Math.abs(C.minY - (c.maxY + 1)) > 3 && i.push("槽位 torso 与 head_base 颈部衔接错位");
    }
  }
  {
    const c = e.layers.map((I, T) => ({ L: I, z: typeof I.zIndex == "number" ? I.zIndex : T * 10 })).filter((I) => I.L && I.L.visible !== !1 && Array.isArray(I.L.grid) && I.L.grid.length), C = (I) => {
      const T = k.get(I.id), $ = /* @__PURE__ */ new Set();
      if (!T) return $;
      const j = Math.round(T.mat[4]), O = Math.round(T.mat[5]);
      for (let K = 0; K < I.grid.length; K++) {
        const Z = I.grid[K];
        if (Z)
          for (let X = 0; X < Z.length; X++) {
            const J = Z[X];
            J && J !== "." && J !== " " && $.add(`${j + X},${O + K}`);
          }
      }
      return $;
    }, A = new Map(
      c.map((I) => [I.L.id, C(I.L)])
    );
    ((I, T) => {
      const $ = c.find((Z) => Z.L.id === I);
      if (!$) return;
      const j = A.get(I);
      if (!j || j.size < 16) return;
      let O = 0;
      for (const Z of j) {
        let X = !1;
        for (const J of c) {
          const te = A.get(J.L.id);
          if (J.z > $.z && te && te.has(Z)) {
            X = !0;
            break;
          }
        }
        X || O++;
      }
      const K = O / j.size;
      K < T && i.push(
        `槽位 ${I} 被上层遮挡过多（可见率 ${Math.round(K * 100)}%），建议调整位置或拆分至 companion 槽`
      );
    })("acc_back", 0.35);
    const L = A.get("companion");
    if (L && L.size >= 8) {
      const I = A.get("head_base") || /* @__PURE__ */ new Set(), T = A.get("headwear") || /* @__PURE__ */ new Set();
      let $ = 0;
      for (const j of L) (I.has(j) || T.has(j)) && $++;
      $ / L.size > 0.35 && i.push(
        `槽位 companion 与头部/头饰重叠过多（重叠率 ${Math.round($ / L.size * 100)}%），建议向侧边挪开`
      );
    }
    if (u && h) {
      const I = w(u, k), T = w(h, k);
      if (I && T) {
        const $ = (I.minX + I.maxX) * 0.5, j = (T.minX + T.maxX) * 0.5;
        Math.abs(j - $) > 7 && i.push(
          `槽位 headwear 质心偏离角色中轴 ${Math.round(Math.abs(j - $))}px，建议微调 dx 贴合 3/4 头顶重心`
        );
      }
    }
  }
  const _ = [];
  for (const c of i) {
    const C = c.match(/槽位\s+([a-z_]+)/) || c.match(
      /^(headwear|face_mask|hair_front|hair_back|torso|acc_back|prop_front|companion|accessory)/
    );
    C && C[1] && !_.includes(C[1]) && _.push(C[1]), c.includes("对比度偏低") && !_.includes("colors") && _.push("colors");
  }
  const s = hn(e);
  s.ok || a.push(...s.errors), s.warnings.length && i.push(...s.warnings);
  const g = Math.max(0, 100 - a.length * 40 - i.length * 10), S = a.length ? `错误 ${a.length} · 告警 ${i.length}` : i.length ? `评分 ${g} · 告警 ${i.length} · 自动修复 ${m.length}` : `评分 ${g} · 美学校验通过${m.length ? " (自动修复 " + m.length + ")" : ""}`;
  return { ok: a.length === 0, score: g, errors: a, warnings: i, fixes: m, failedSlots: _, summary: S };
}
function _o(e, o = {}) {
  const t = o && typeof o == "object" ? o : {}, n = mt(t.ruleProfile), r = String(t.aestheticRuleText || "").trim() || n.aesthetics.map((p, l) => `${l + 1}. ${p}`).join(`
`), a = String(t.isolatedRefText || "").trim(), i = String(t.extraPrompt || "").trim(), m = [
    "你是《克鲁塞德战记》(Crusaders Quest) 资深主美级像素画师，在「统一 32×32 矢量转像素单轮直出引擎 v3.5」上工作（无任何预设模板，所有造型均由你一次原创完成）。",
    '【全局统一坐标系 coordSpace: "unified32"（0..31 × 0..31，3/4 朝右视角）】',
    "- 所有槽位共享同一张 32×32 画布，直接按像素坐标绘图，绝不脱节、绝不歪帽：",
    "  · 裸脸底模 head_base（已冻结自动渲染）：x=10..21, y=14..21（中心 x=15.5）",
    "  · 眼睛位置：左眼 x=11..13, y=16..18；右眼 x=19..20, y=16..18（非全盔自动保护）",
    "  · 发顶与帽饰空间：x=5..26, y=1..15（帽檐底边紧贴 y=14..15，帽冠向左后略鼓出 3/4 立体感）",
    "  · 脸颊鬓角区：左侧 x=8..10, y=14..20；右侧 x=21..23, y=14..19（露脸角色必须在 hair_front 画出刘海与左右鬓角）",
    "  · 颈肩与躯干双足：x=9..23, y=22..31（领口中心 x=16, y=22；双靴底 y=30..31）",
    "  · 背饰/武器/伴生区：后景 acc_back 可用 x=1..30, y=2..30；手持 prop_front 用 x=18..31 或 x=0..12, y=14..30",
    "【Mini-SVG 矢量原语（全部槽位优先使用 primitives[]）】",
    '- {"op":"poly","pts":[[x,y],...],"color":"g"} 实心多边形（帽冠/头盔/斗篷/裙摆/刀刃）',
    '- {"op":"rotEllipse","cx":15,"cy":10,"rx":8,"ry":4,"angle":-14,"color":"g"} 倾角椭圆（3/4 帽顶/护肩/护目镜）',
    '- {"op":"curve","x0":...,"y0":...,"cx":...,"cy":...,"x1":...,"y1":...,"width":2,"color":"h"} 二次贝塞尔曲线（飘发/羽饰/长角/战旗）',
    '- {"op":"line","x0":...,"y0":...,"x1":...,"y1":...,"width":1..3,"color":"M"} 直线/粗斜杆；以及 rect / ellipse / diamond / arc / pixel',
    '- 布尔镂空（CSG 减法）：任意原语填 "color":"."（或 "op":"cut"）直接挖出头盔眼缝、刘海缺口或中空环',
    "【语义单字母材质表（高光/主色/暗部/柔边）】",
    '- 透明="." | 高光="W" | 象牙白="I" | 深墨/靴="K"',
    "- 发色: H/h/d/u | 主衣帽: G/g/c/b | 金边/滚边: T/t/r/x | 金属/白布: S/M/D/O | 强调/光效: A/a/v/z",
    '- 填主色 h/g/t/M/a 时，引擎自动补 4 阶顶光（"autoShade":"auto"）；若你手动点绘了高光 H/G/T/S/A 或暗部 d/c/r/D/v，引擎 100% 保留不覆盖！',
    '- 描边 rimStyle："cq_selout"（发/衣推荐，顶光通透）| "hard"（金属盔甲/武器）| "none"（白旗/羽翼/光效无暗框）',
    '- 全覆头盔请给 headwear 加 "coverFace": true（自动允许覆盖 y=14..21 并用 color:"." 挖护目镜缝）；下半脸面罩/呼吸阀请用 face_mask 槽（建议 y=19..22，避免硬描边上扩压到眼瞳 y=16..18）。',
    "【美学硬约束】",
    r.slice(0, 800),
    "",
    "严禁输出解释或 Markdown 围栏，严格只输出唯一一个合法 JSON 对象：",
    "{",
    '  "schema": "MVU_UNIVERSAL_1D_V3",',
    '  "coordSpace": "unified32",',
    '  "name": "短名(2-6字)",',
    '  "colors": { "hair": "#RRGGBB", "eye": "#RRGGBB", "skin": "#f8d8ba", "blush": "auto|none", "garb": "#RRGGBB", "trim": "#RRGGBB", "accent": "#RRGGBB", "metal": "#RRGGBB" },',
    '  "slots": { "headBase": "female|universal|male", "face": "smile|determined|cold|glow|scarred|visor_scan", "pose": "stand|float|downed" },',
    '  "customParts": {',
    '    "torso": { "_plan": "3/4身躯与领口滚边", "autoShade": "auto", "rimStyle": "cq_selout", "primitives": [ {"op":"poly","pts":[[11,22],[21,22],[22,29],[10,29]],"color":"g"}, {"op":"rect","x":14,"y":22,"w":4,"h":2,"color":"I"}, {"op":"line","x0":16,"y0":24,"x1":16,"y1":28,"width":2,"color":"t"}, {"op":"rect","x":12,"y":30,"w":2,"h":2,"color":"K"}, {"op":"rect","x":18,"y":30,"w":2,"h":2,"color":"K"} ] },',
    '    "hair_back": { "_plan": "可选：后发垂落体积", "autoShade": "auto", "rimStyle": "cq_selout", "primitives": [] },',
    '    "hair_front": { "_plan": "露脸必画：3/4发冠+刘海与左右护颊鬓角", "autoShade": "auto", "rimStyle": "cq_selout", "primitives": [ {"op":"rotEllipse","cx":15,"cy":13,"rx":7,"ry":4,"angle":-8,"color":"h"}, {"op":"poly","pts":[[8,13],[11,13],[10,20],[8,19]],"color":"h"}, {"op":"poly","pts":[[20,13],[23,14],[22,19],[21,18]],"color":"h"}, {"op":"rect","x":11,"y":15,"w":10,"h":4,"color":"."}, {"op":"line","x0":12,"y0":11,"x1":18,"y1":11,"width":1,"color":"H"} ] },',
    '    "face_mask": { "_plan": "可选：下半脸面罩/呼吸阀(y=19..22护眼)或全眼护目镜", "autoShade": "auto", "rimStyle": "cq_selout", "primitives": [] },',
    '    "headwear": { "_plan": "可选：斜顶帽/皇冠/全覆骑士盔(全盔设coverFace:true)", "coverFace": false, "autoShade": "auto", "rimStyle": "cq_selout", "primitives": [] },',
    '    "acc_back": { "_plan": "可选：披风/斜背大剑/羽翼/战旗", "autoShade": "auto", "rimStyle": "none", "primitives": [] },',
    '    "prop_front": { "_plan": "可选：前景手持武器/法器", "autoShade": "auto", "rimStyle": "hard", "primitives": [] },',
    '    "companion": { "_plan": "可选：侧向独立悬浮物/小兽", "colors": { "accent": "#独立色" }, "rimStyle": "cq_selout", "primitives": [] }',
    "  }",
    "}"
  ].join(`
`), y = [];
  return a && y.push(
    `【参考图风格与配色线索（仅参考比例层次与色阶密度）】
` + Kn(a).slice(0, 4200)
  ), y.push(
    `【本次角色创作需求】
` + (String(e || "").trim() || "创作一位具有鲜明发型、服饰层次与辨识度配饰的二头身像素角色。")
  ), i && y.push(`【额外画风/配色补充】
` + i), y.push("请在 unified32 坐标系内一次性输出完整的单个合法 MVU_UNIVERSAL_1D_V3 JSON 对象。"), [
    { role: "system", content: m },
    { role: "user", content: y.join(`

`) }
  ];
}
function Mo(e, o = "") {
  const t = String(e).trim();
  let n = {};
  if (o)
    try {
      n = gn(o).colors || {};
    } catch {
    }
  const r = /男|少年|大叔|硬汉/.test(t), a = t.replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g, "").slice(0, 6) || "中性素体";
  return JSON.stringify({
    schema: "MVU_UNIVERSAL_1D_V3",
    coordSpace: "unified32",
    name: a,
    colors: {
      hair: n.hair || "#94a3b8",
      eye: n.eye || "#5c7cfa",
      skin: n.skin || "#f8d8ba",
      blush: r ? "none" : "auto",
      garb: n.garb || "#526072",
      trim: n.trim || "#d4a246",
      accent: n.accent || "#4dabf7",
      metal: n.metal || "#cbd5e1"
    },
    slots: {
      headBase: r ? "male" : "female",
      face: r ? "determined" : "smile",
      pose: "stand"
    },
    customParts: {
      torso: {
        _plan: "unified32 3/4身躯与领口滚边 | 主衣+象牙领 | cq_selout",
        autoShade: "auto",
        rimStyle: "cq_selout",
        primitives: [
          {
            op: "poly",
            pts: [
              [11, 22],
              [21, 22],
              [22, 29],
              [10, 29]
            ],
            color: "g"
          },
          { op: "rect", x: 14, y: 22, w: 4, h: 2, color: "I" },
          { op: "line", x0: 16, y0: 24, x1: 16, y1: 28, width: 2, color: "t" },
          { op: "rect", x: 12, y: 29, w: 2, h: 1, color: "F" },
          { op: "rect", x: 18, y: 29, w: 2, h: 1, color: "F" },
          { op: "rect", x: 12, y: 30, w: 2, h: 2, color: "K" },
          { op: "rect", x: 18, y: 30, w: 2, h: 2, color: "K" }
        ]
      },
      hair_back: {
        _plan: "unified32 3/4后发饱满体积 | 发色暗块 | cq_selout",
        autoShade: "auto",
        rimStyle: "cq_selout",
        primitives: [{ op: "rotEllipse", cx: 14, cy: 17, rx: 8, ry: 6, angle: -6, color: "h" }]
      },
      hair_front: {
        _plan: "unified32 3/4发冠+偏分刘海+护颊鬓角 | 顶光弧H手点 | cq_selout",
        autoShade: "auto",
        rimStyle: "cq_selout",
        primitives: [
          { op: "rotEllipse", cx: 15, cy: 13, rx: 7, ry: 4, angle: -10, color: "h" },
          {
            op: "poly",
            pts: [
              [8, 13],
              [11, 13],
              [10, 20],
              [8, 19]
            ],
            color: "h"
          },
          {
            op: "poly",
            pts: [
              [20, 13],
              [23, 14],
              [22, 19],
              [21, 18]
            ],
            color: "h"
          },
          { op: "rect", x: 11, y: 15, w: 10, h: 4, color: "." },
          { op: "curve", x0: 11, y0: 11, cx: 15, cy: 10, x1: 19, y1: 12, width: 1, color: "H" }
        ]
      }
    }
  });
}
const Ht = ["female", "universal", "male"], Xt = [
  "smile",
  "determined",
  "cold",
  "glow",
  "scarred",
  "visor_scan"
], Qt = ["neutral"], So = ["none"], Zt = ["none"], Co = ["none"], en = ["stand", "float", "downed"];
function bn(e) {
  let o = 2166136261;
  const t = String(e || "");
  for (let n = 0; n < t.length; n++)
    o ^= t.charCodeAt(n), o = Math.imul(o, 16777619) >>> 0;
  return o.toString(36);
}
function Ze(e) {
  return typeof e == "string" && e.length > 0 ? e : null;
}
function ot(e, o, t) {
  return typeof e == "string" && (o.includes(e) || e.startsWith("cpart:")) ? e : t;
}
function Ao(e) {
  return e === "stand" || e === "float" || e === "downed" ? e : "stand";
}
function Eo(e, o = "") {
  const t = Ge(e), n = (t.name + " " + o + " " + (t.archetype || "")).toLowerCase(), r = /反派|魔王|暗夜|刺客|硬汉|冷峻|冷酷|villain|boss/.test(n), a = /男|少年|大叔|铁拳|male/.test(n);
  return t.slots.hand = "none", a && !e.slots.headBase && (t.slots.headBase = "male"), (r || t.slots.headBase === "male") && t.colors && !t.colors.blush && (t.colors.blush = "none"), t;
}
function yn(e) {
  const o = ze(e) ? e : {}, t = ze(o.slots) ? o.slots : ze(o.parts) ? o.parts : {}, n = ze(o.colors) ? o.colors : {}, r = t.headwear !== void 0 ? t.headwear : t.head, a = t.body || t.garb || t.torso;
  return {
    schema: "MVU_CHAR_BLUEPRINT_V7_PURE",
    name: String(o.name || "未命名角色").trim(),
    archetype: String(o.archetype || "").trim(),
    slots: {
      headBase: ot(t.headBase, Ht, "female"),
      face: ot(t.face, Xt, "smile"),
      body: ot(a, Qt, "neutral"),
      garb: ot(a, Qt, "neutral"),
      hair: ot(t.hair, So, "none"),
      headwear: ot(r, Zt, "none"),
      head: ot(r, Zt, "none"),
      back: ot(t.back, Co, "none"),
      hand: "none",
      pose: Ao(t.pose)
    },
    colors: {
      hair: Ze(n.hair),
      eye: Ze(n.eye),
      skin: Ze(n.skin),
      blush: Ze(n.blush),
      garbMain: Ze(n.garbMain) || Ze(n.garb),
      garbTrim: Ze(n.garbTrim) || Ze(n.trim),
      accent: Ze(n.accent),
      metal: Ze(n.metal)
    },
    customParts: ze(o.customParts) ? o.customParts : null
  };
}
function Rt(e) {
  const o = yn(e);
  return "bp_" + bn(
    [
      o.slots.headBase,
      o.slots.face,
      o.slots.body,
      o.slots.headwear,
      o.slots.back,
      o.colors.hair || "",
      o.colors.garbMain || ""
    ].join("|")
  );
}
function Ro(e, o, t = {}) {
  const n = Eo(yn(e), t.roleContext || ""), r = t.rigLib ?? null;
  if (n.customParts && Object.keys(n.customParts).length > 0 && t.semanticCodec && typeof t.semanticCodec.decompileIsolatedTextToRig == "function")
    return {
      rig: t.semanticCodec.decompileIsolatedTextToRig(n, null, { rigLib: r }).rig,
      blueprint: n,
      signature: Rt(n),
      recolorStats: { customParts: Object.keys(n.customParts).length }
    };
  if (!r || typeof r.buildHumanRig != "function")
    throw new Error("MVU_CHAR_COMPILER requires an injected rigLib with buildHumanRig");
  const a = t.palette ?? Ot.octopath_hd2d;
  if (!a)
    throw new Error("MVU_CHAR_COMPILER requires a valid Hd2dPalette");
  const i = r.buildHumanRig(
    {
      headBase: n.slots.headBase,
      hairSlot: "none",
      headSlot: n.slots.headwear,
      faceSlot: n.slots.face,
      garbSlot: n.slots.body,
      handSlot: "none",
      backSlot: n.slots.back,
      poseState: n.slots.pose,
      blushMode: n.colors.blush === "none" ? "none" : "auto"
    },
    a,
    a.GOLD,
    "NEUTRAL",
    { customColors: n.colors }
  );
  i.name = n.name, i.id = "bp_" + bn(n.name + "_" + Rt(n));
  const m = Object.values(n.colors).filter((y) => y !== null && y.length > 0).length;
  return {
    rig: i,
    blueprint: n,
    signature: Rt(n),
    recolorStats: { procedural: m }
  };
}
const ft = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
function wn(e, o, t) {
  const n = (r) => Ke(Math.round(r), 0, 255).toString(16).padStart(2, "0");
  return `#${n(e)}${n(o)}${n(t)}`;
}
function pt(e, o, t, n, r, a) {
  const i = e - n, m = o - r, y = t - a;
  return 0.3 * i * i + 0.59 * m * m + 0.11 * y * y;
}
function To(e, o, t, n = "auto", r = 34) {
  const a = o * t, i = new Uint8Array(a);
  let m = 0;
  for (let d = 0; d < a; d++)
    (e[d * 4 + 3] ?? 0) >= 128 ? i[d] = 1 : m++;
  if (n === "none")
    return i.fill(1), i;
  if (n === "alpha" || n === "auto" && m > a * 0.05)
    return i;
  const p = [0, o - 1, (t - 1) * o, (t - 1) * o + (o - 1)].map((d) => [
    e[d * 4] ?? 0,
    e[d * 4 + 1] ?? 0,
    e[d * 4 + 2] ?? 0
  ]), l = r * r * 0.9, b = new Uint8Array(a), x = new Int32Array(a);
  let M = 0, k = 0;
  const w = (d) => {
    const f = e[d * 4] ?? 0, v = e[d * 4 + 1] ?? 0, h = e[d * 4 + 2] ?? 0;
    for (let _ = 0; _ < p.length; _++) {
      const s = p[_];
      if (s && pt(f, v, h, s[0], s[1], s[2]) <= l) return !0;
    }
    return !1;
  }, u = (d, f) => {
    const v = f * o + d;
    b[v] || !i[v] || w(v) && (b[v] = 1, i[v] = 0, x[k++] = v);
  };
  for (let d = 0; d < o; d++)
    u(d, 0), u(d, t - 1);
  for (let d = 1; d < t - 1; d++)
    u(0, d), u(o - 1, d);
  for (; M < k; ) {
    const d = x[M++] ?? 0, f = d % o, v = (d - f) / o;
    f > 0 && u(f - 1, v), f + 1 < o && u(f + 1, v), v > 0 && u(f, v - 1), v + 1 < t && u(f, v + 1);
  }
  return i;
}
function Lo(e, o = 16) {
  if (!e.length) return [];
  const t = Ke(Math.round(o || 16), 4, ft.length), n = /* @__PURE__ */ new Map();
  for (let m = 0; m < e.length; m++) {
    const y = e[m];
    if (!y) continue;
    const p = y[0] >> 3 << 10 | y[1] >> 3 << 5 | y[2] >> 3;
    let l = n.get(p);
    l || (l = { r: 0, g: 0, b: 0, count: 0 }, n.set(p, l)), l.r += y[0], l.g += y[1], l.b += y[2], l.count++;
  }
  const r = Array.from(n.values()).map((m) => [
    m.r / m.count,
    m.g / m.count,
    m.b / m.count,
    m.count
  ]);
  if (r.sort((m, y) => y[3] - m[3]), r.length <= t)
    return r.map((m) => [Math.round(m[0]), Math.round(m[1]), Math.round(m[2])]);
  const a = r[0];
  if (!a) return [];
  const i = [
    [a[0], a[1], a[2]]
  ];
  for (; i.length < t; ) {
    let m = -1, y = -1;
    for (let l = 0; l < r.length; l++) {
      const b = r[l];
      if (!b) continue;
      let x = 1 / 0;
      for (let k = 0; k < i.length; k++) {
        const w = i[k];
        if (!w) continue;
        const u = pt(b[0], b[1], b[2], w[0], w[1], w[2]);
        u < x && (x = u);
      }
      const M = x * Math.sqrt(b[3]);
      M > y && (y = M, m = l);
    }
    if (m < 0) break;
    const p = r[m];
    if (!p) break;
    i.push([p[0], p[1], p[2]]);
  }
  for (let m = 0; m < 6; m++) {
    const y = i.map(() => [0, 0, 0, 0]);
    for (let p = 0; p < r.length; p++) {
      const l = r[p];
      if (!l) continue;
      let b = 0, x = 1 / 0;
      for (let k = 0; k < i.length; k++) {
        const w = i[k];
        if (!w) continue;
        const u = pt(l[0], l[1], l[2], w[0], w[1], w[2]);
        u < x && (x = u, b = k);
      }
      const M = y[b];
      M && (M[0] += l[0] * l[3], M[1] += l[1] * l[3], M[2] += l[2] * l[3], M[3] += l[3]);
    }
    for (let p = 0; p < i.length; p++) {
      const l = y[p], b = i[p];
      l && b && l[3] > 0 && (b[0] = l[0] / l[3], b[1] = l[1] / l[3], b[2] = l[2] / l[3]);
    }
  }
  return i.map((m) => [Math.round(m[0]), Math.round(m[1]), Math.round(m[2])]);
}
function Io(e) {
  const o = {};
  for (const [t, n] of Object.entries(e)) {
    const [r, a, i] = tt(n.hex), m = Math.max(r, a, i), y = Math.min(r, a, i), p = m > 0 ? (m - y) / m : 0, l = (0.299 * r + 0.587 * a + 0.114 * i) / 255;
    if (p > 0.36)
      r > a + 40 && r > i + 40 ? o[t] = l > 0.45 ? "#d93848" : "#7a1c28" : i > r + 35 ? o[t] = l > 0.5 ? "#3ab4d6" : "#174e66" : o[t] = l > 0.55 ? "#e0aa45" : "#734c18";
    else {
      const b = Ke(Math.round(l * 225 + 16), 16, 238);
      o[t] = wn(b, b, Ke(b + 4, 0, 245));
    }
  }
  return o;
}
function Tt(e, o, t) {
  let n = 1 / 0, r = -1, a = 1 / 0, i = -1;
  for (let y = o; y < t; y++) {
    const p = e[y];
    if (p)
      for (let l = 0; l < p.length; l++)
        p[l] !== "." && (l < n && (n = l), l > r && (r = l), y < a && (a = y), y > i && (i = y));
  }
  if (r < n || i < a) return null;
  const m = [];
  for (let y = a; y <= i; y++) {
    const p = e[y] ?? "";
    m.push(p.slice(n, r + 1));
  }
  return { grid: m, worldX: n, worldY: a };
}
function $o(e, o, t, n, r, a, i, m, y = {}) {
  const p = a - r + 1, l = m - i + 1, b = Array.isArray(y.scales) && y.scales.length ? y.scales : [2, 3, 4, 5, 6, 8], x = typeof y.minScore == "number" ? y.minScore : 0.93, M = 324;
  let k = null;
  for (let w = 0; w < b.length; w++) {
    const u = b[w] ?? 0;
    if (u < 2 || p < u * 8 || l < u * 8) continue;
    const d = Math.ceil(p / u), f = Math.ceil(l / u);
    if (d > 96 || f > 96) continue;
    let v = { px: 0, py: 0, score: -1 };
    for (let h = 0; h < u; h++)
      for (let _ = 0; _ < u; _++) {
        let s = 0, g = 0;
        const S = i - h, R = r - _;
        for (let C = S; C <= m; C += u)
          for (let A = R; A <= a; A += u) {
            let P = !1;
            for (let Z = 0; Z < u && !P; Z++) {
              const X = C + Z;
              if (X < i || X > m) continue;
              const J = X * t;
              for (let te = 0; te < u; te++) {
                const ae = A + te;
                if (ae >= r && ae <= a && o[J + ae]) {
                  P = !0;
                  break;
                }
              }
            }
            if (!P) continue;
            const L = Ke(C + (u >> 1), i, m), I = Ke(A + (u >> 1), r, a), T = L * t + I, $ = o[T] ? 1 : 0, j = e[T * 4] ?? 0, O = e[T * 4 + 1] ?? 0, K = e[T * 4 + 2] ?? 0;
            for (let Z = 0; Z < u; Z++) {
              const X = C + Z;
              if (X < 0 || X >= n) continue;
              const J = X * t;
              for (let te = 0; te < u; te++) {
                const ae = A + te;
                if (ae < 0 || ae >= t) continue;
                s++;
                const he = J + ae;
                (o[he] ? 1 : 0) === $ && (!$ || pt(
                  e[he * 4] ?? 0,
                  e[he * 4 + 1] ?? 0,
                  e[he * 4 + 2] ?? 0,
                  j,
                  O,
                  K
                ) <= M) && g++;
              }
            }
          }
        const c = s > 0 ? g / s : 0;
        c > v.score && (v = { px: _, py: h, score: c });
      }
    v.score >= x && (!k || u > k.scale) && (k = {
      scale: u,
      phaseX: v.px,
      phaseY: v.py,
      score: Number(v.score.toFixed(4)),
      logicalW: Math.ceil((p + v.px) / u),
      logicalH: Math.ceil((l + v.py) / u)
    });
  }
  return k;
}
function Po(e, o, t, n, r, a) {
  var he, ye, Te, Ce, ue, ee, pe, me, ge, we, ve, Ie, ke, De;
  if (!a || typeof a.analyzeRigSpatialSemantics != "function") return null;
  const i = et({
    id: "tmp_sem",
    stageW: t,
    stageH: t,
    palette: o,
    layers: [
      {
        id: "full",
        name: "full",
        parentId: null,
        x: 0,
        y: 0,
        angle: 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: 0.5,
        pivotY: 0.5,
        flipX: !1,
        flipY: !1,
        opacity: 1,
        visible: !0,
        locked: !1,
        blendMode: "normal",
        skipOutline: !1,
        grid: [...e]
      }
    ]
  }), m = a.analyzeRigSpatialSemantics(i);
  if (!m || !m.faceBox) return null;
  const y = [];
  for (let z = 0; z < t; z++) {
    const N = e[z] ?? "";
    for (let B = 0; B < t; B++) {
      const G = N[B];
      if (!G || G === ".") continue;
      const U = (he = o[G]) == null ? void 0 : he.hex;
      if (!U) continue;
      const se = m.assigned.get(U.toLowerCase());
      se && (se.channel === "blush" || se.channel === "lip" || se.channel === "eye") && y.push([B, z]);
    }
  }
  let p = m.faceBox.minX, l = m.faceBox.maxX, b = m.faceBox.minY, x = m.faceBox.maxY;
  if (y.length >= 2) {
    const z = y.map((U) => U[0]).sort((U, se) => U - se), N = y.map((U) => U[1]).sort((U, se) => U - se), B = z[Math.floor(z.length * 0.5)] ?? p, G = N[Math.floor(N.length * 0.5)] ?? b;
    p = Math.max(p, B - 5), l = Math.min(l, B + 5), b = Math.max(b, G - 4), x = Math.min(x, G + 3);
  }
  x - b > 9 && (b = x - 8);
  const M = Math.max(6, l - p + 1), k = Math.max(5, x - b + 1), w = Ke(Math.round(x) + 1, n + 6, n + r - 3), u = Math.round(p) - 2, d = Math.round(l) + 2, f = Array.from(
    { length: t },
    () => new Array(t).fill("")
  ), v = Array.from({ length: t }, () => new Uint8Array(t)), h = (z, N) => {
    var U, se;
    const B = (U = e[N]) == null ? void 0 : U[z];
    if (!B || B === ".") return null;
    const G = (se = o[B]) == null ? void 0 : se.hex;
    return G ? m.assigned.get(G.toLowerCase()) ?? null : null;
  }, _ = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1]
  ], s = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1]
  ], g = (z, N) => {
    const B = Math.abs(z - N) % 360;
    return B > 180 ? 360 - B : B;
  }, S = m.colors && m.colors.hair ? m.colors.hair : "#774444", [R, c, C] = tt(S), [A, P] = ut(R, c, C);
  for (let z = 0; z < t; z++) {
    const N = f[z];
    if (N)
      for (let B = 0; B < t; B++) {
        const G = h(B, z);
        if (!G) continue;
        const U = G.channel;
        B >= p - 1 && B <= l + 1 && z >= b - 1 && z <= x && (U === "skin" || U === "blush" || U === "lip" || U === "eye") && (N[B] = "head_base");
      }
  }
  for (let z = Math.max(0, Math.floor(b) - 1); z <= Math.min(t - 1, Math.ceil(x)); z++) {
    const N = f[z];
    if (N)
      for (let B = Math.max(0, Math.floor(p) - 1); B <= Math.min(t - 1, Math.ceil(l) + 1); B++) {
        if (N[B]) continue;
        const G = h(B, z);
        if (G && (G.channel === "highlight" || G.channel === "metal" && G.l >= 0.72) && z >= b && z <= x - 1) {
          let U = 0;
          for (const [se, D] of _) {
            const H = B + se, W = z + D;
            H >= 0 && H < t && W >= 0 && W < t && ((ye = f[W]) == null ? void 0 : ye[H]) === "head_base" && U++;
          }
          U >= 1 && (N[B] = "head_base");
        }
      }
  }
  const L = Array.from({ length: t }, () => new Uint8Array(t)), I = [], T = (z, N) => {
    var G;
    if (z < 0 || z >= t || N < 0 || N >= t || (G = f[N]) != null && G[z]) return !1;
    const B = h(z, N);
    return B ? B.channel === "hair" || (B.channel === "trim" || B.channel === "accent") && B.s >= 0.16 && B.l >= 0.2 && B.l <= 0.9 && z >= p - 5 && z <= l + 5 && N >= b - 7 && N <= w + 9 && P >= 0.12 && g(B.h, A) <= 34 : !1;
  };
  for (let z = Math.max(0, Math.floor(b) - 3); z <= Math.min(t - 1, Math.ceil(x) + 2); z++) {
    const N = L[z];
    if (N)
      for (let B = Math.max(0, Math.floor(p) - 3); B <= Math.min(t - 1, Math.ceil(l) + 3); B++)
        !N[B] && T(B, z) && (N[B] = 1, I.push([B, z]));
  }
  for (; I.length > 0; ) {
    const z = I.pop();
    if (!z) break;
    const [N, B] = z, G = f[B];
    G && (G[N] = B <= x + 1 ? "hair_front" : "hair_back");
    for (const [U, se] of _) {
      const D = N + U, H = B + se;
      if (!(D < 0 || D >= t || H < 0 || H >= t || (Te = L[H]) != null && Te[D]) && !(D < p - 8 || D > l + 8 || H < b - 8) && T(D, H)) {
        const W = L[H];
        W && (W[D] = 1), I.push([D, H]);
      }
    }
  }
  for (let z = 0; z < t; z++) {
    const N = f[z], B = v[z];
    if (!(!N || !B))
      for (let G = 0; G < t; G++) {
        if (N[G]) continue;
        const U = h(G, z);
        if (!U) continue;
        U.channel === "outline" ? N[G] = "__outline__" : z >= w && G >= u && G <= d ? N[G] = "torso" : B[G] = 1;
      }
  }
  const $ = Array.from({ length: t }, () => new Uint8Array(t));
  for (let z = 0; z < t; z++)
    for (let N = 0; N < t; N++) {
      if (!((Ce = v[z]) != null && Ce[N]) || (ue = $[z]) != null && ue[N]) continue;
      const B = [], G = [[N, z]], U = $[z];
      U && (U[N] = 1);
      let se = N, D = N, H = z, W = z, F = 0, ie = 0;
      for (; G.length > 0; ) {
        const je = G.pop();
        if (!je) break;
        const [Ae, We] = je;
        B.push([Ae, We]), Ae < se && (se = Ae), Ae > D && (D = Ae), We < H && (H = We), We > W && (W = We), We >= w + 2 && F++, (Ae < p - 8 || Ae > l + 8) && ie++;
        for (const [Ee, Ve] of s) {
          const Ue = Ae + Ee, be = We + Ve;
          if (Ue >= 0 && Ue < t && be >= 0 && be < t && ((ee = v[be]) != null && ee[Ue]) && !((pe = $[be]) != null && pe[Ue])) {
            const ce = $[be];
            ce && (ce[Ue] = 1), G.push([Ue, be]);
          }
        }
      }
      const oe = D - se + 1, ne = W - H + 1, Oe = !(W <= w + 1 && ne <= k * 2.2) && (oe > M * 2.1 || ie >= 6) || ne > k * 2.3 || F >= 4 && H >= w - 2, Ne = H >= w && (D < u || se > d), Fe = Oe || Ne ? "acc_back" : "headwear";
      for (const [je, Ae] of B) {
        const We = f[Ae];
        We && (We[je] = Fe);
      }
    }
  {
    const z = Array.from({ length: t }, () => new Uint8Array(t));
    for (let N = 0; N < t; N++)
      for (let B = 0; B < t; B++) {
        const G = ((me = f[N]) == null ? void 0 : me[B]) ?? "";
        if (!G || G === "__outline__" || G === "head_base" || (ge = z[N]) != null && ge[B]) continue;
        const U = [], se = [[B, N]], D = z[N];
        for (D && (D[B] = 1); se.length > 0; ) {
          const H = se.pop();
          if (!H) break;
          const [W, F] = H;
          U.push([W, F]);
          for (const [ie, oe] of s) {
            const ne = W + ie, xe = F + oe;
            if (ne >= 0 && ne < t && xe >= 0 && xe < t && ((we = f[xe]) == null ? void 0 : we[ne]) === G && !((ve = z[xe]) != null && ve[ne])) {
              const Oe = z[xe];
              Oe && (Oe[ne] = 1), se.push([ne, xe]);
            }
          }
        }
        if (U.length <= 4) {
          const H = {};
          let W = "", F = 0;
          for (const [ie, oe] of U)
            for (const [ne, xe] of _) {
              const Oe = ie + ne, Ne = oe + xe;
              if (Oe < 0 || Oe >= t || Ne < 0 || Ne >= t) continue;
              const Fe = ((Ie = f[Ne]) == null ? void 0 : Ie[Oe]) ?? "";
              if (Fe && Fe !== G && Fe !== "__outline__") {
                const je = (H[Fe] ?? 0) + 1;
                H[Fe] = je, je > F && (F = je, W = Fe);
              }
            }
          if (W && F >= 2)
            for (const [ie, oe] of U) {
              const ne = f[oe];
              ne && (ne[ie] = W);
            }
        }
      }
  }
  for (let z = 0; z < 4; z++) {
    let N = 0;
    const B = [];
    for (let G = 0; G < t; G++)
      for (let U = 0; U < t; U++) {
        if (((ke = f[G]) == null ? void 0 : ke[U]) !== "__outline__") continue;
        const se = G >= w + 4 && U >= u && U <= d, D = {};
        let H = "", W = 0;
        for (const [F, ie] of _) {
          const oe = U + F, ne = G + ie;
          if (oe < 0 || oe >= t || ne < 0 || ne >= t) continue;
          const xe = ((De = f[ne]) == null ? void 0 : De[oe]) ?? "";
          if (!xe || xe === "__outline__") continue;
          const Oe = se && xe === "torso" ? 3 : 1, Ne = (D[xe] ?? 0) + Oe;
          D[xe] = Ne, Ne > W && (W = Ne, H = xe);
        }
        H && (B.push([U, G, H]), N++);
      }
    for (const [G, U, se] of B) {
      const D = f[U];
      D && (D[G] = se);
    }
    if (!N) break;
  }
  for (let z = 0; z < t; z++) {
    const N = f[z];
    if (N)
      for (let B = 0; B < t; B++)
        N[B] === "__outline__" && (N[B] = z >= w ? B >= u && B <= d ? "torso" : "acc_back" : "headwear");
  }
  const j = (z) => {
    var D, H;
    let N = t, B = -1, G = t, U = -1;
    for (let W = 0; W < t; W++)
      for (let F = 0; F < t; F++)
        ((D = f[W]) == null ? void 0 : D[F]) === z && (F < N && (N = F), F > B && (B = F), W < G && (G = W), W > U && (U = W));
    if (B < N || U < G) return null;
    const se = [];
    for (let W = G; W <= U; W++) {
      let F = "";
      const ie = e[W] ?? "";
      for (let oe = N; oe <= B; oe++)
        F += ((H = f[W]) == null ? void 0 : H[oe]) === z ? ie[oe] ?? "." : ".";
      se.push(F);
    }
    return { grid: se, worldX: N, worldY: G };
  }, O = j("torso"), K = j("head_base"), Z = j("hair_back"), X = j("hair_front"), J = j("headwear"), te = j("acc_back");
  if (!O || !K) return null;
  const ae = [];
  return ae.push({
    id: "torso",
    name: "躯干服饰·语义拆层",
    boneRole: "body",
    parentId: null,
    zIndex: 20,
    x: O.worldX,
    y: O.worldY,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: 0.5,
    pivotY: 0.9,
    flipX: !1,
    flipY: !1,
    opacity: 1,
    visible: !0,
    locked: !1,
    grid: O.grid
  }), te && ae.push({
    id: "acc_back",
    name: "大破形背饰·语义拆层",
    boneRole: "cape",
    parentId: "torso",
    zIndex: 10,
    x: te.worldX - O.worldX,
    y: te.worldY - O.worldY,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: 0.5,
    pivotY: 0.5,
    flipX: !1,
    flipY: !1,
    opacity: 1,
    visible: !0,
    locked: !1,
    grid: te.grid
  }), ae.push({
    id: "head_base",
    name: "裸脸素体·语义拆层",
    boneRole: "head",
    parentId: "torso",
    zIndex: 30,
    x: K.worldX - O.worldX,
    y: K.worldY - O.worldY,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: 0.5,
    pivotY: 0.85,
    flipX: !1,
    flipY: !1,
    opacity: 1,
    visible: !0,
    locked: !1,
    grid: K.grid
  }), Z && ae.push({
    id: "hair_back",
    name: "独立后发·语义拆层",
    boneRole: "hair",
    parentId: "head_base",
    zIndex: 15,
    x: Z.worldX - K.worldX,
    y: Z.worldY - K.worldY,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: 0.5,
    pivotY: 0.5,
    flipX: !1,
    flipY: !1,
    opacity: 1,
    visible: !0,
    locked: !1,
    grid: Z.grid
  }), X && ae.push({
    id: "hair_front",
    name: "独立前发·语义拆层",
    boneRole: "hair",
    parentId: "head_base",
    zIndex: 40,
    x: X.worldX - K.worldX,
    y: X.worldY - K.worldY,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: 0.5,
    pivotY: 0.5,
    flipX: !1,
    flipY: !1,
    opacity: 1,
    visible: !0,
    locked: !1,
    grid: X.grid
  }), J && ae.push({
    id: "headwear",
    name: "独立发饰·语义拆层",
    boneRole: "accessory",
    parentId: "head_base",
    zIndex: 45,
    x: J.worldX - K.worldX,
    y: J.worldY - K.worldY,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: 0.5,
    pivotY: 0.5,
    flipX: !1,
    flipY: !1,
    opacity: 1,
    visible: !0,
    locked: !1,
    grid: J.grid
  }), ae.sort((z, N) => (z.zIndex ?? 0) - (N.zIndex ?? 0)), ae;
}
function Oo(e, o, t, n = {}) {
  if (!e || o <= 0 || t <= 0) throw new Error("无效的图像像素数据");
  const r = n.gridSize === "auto" || n.gridSize === void 0 || n.gridSize === null, a = n.maxColors === "auto" || n.maxColors === void 0 || n.maxColors === null, i = r ? 32 : Ke(Math.round(Number(n.gridSize) || 32), 16, 96), m = a ? 48 : Ke(Math.round(Number(n.maxColors) || 16), 4, ft.length), y = n.bgMode || "auto", p = Ke(Math.round(n.bgTolerance || 34), 8, 80), l = n.splitMode || "semantic_cq", b = n.outlineMode || "none", x = String(n.name || "手机转图角色").trim(), M = n.now ?? (() => Date.now()), k = To(e, o, t, y, p);
  let w = o, u = -1, d = t, f = -1;
  for (let X = 0; X < t; X++) {
    const J = X * o;
    for (let te = 0; te < o; te++)
      k[J + te] && (te < w && (w = te), te > u && (u = te), X < d && (d = X), X > f && (f = X));
  }
  if (u < w || f < d)
    throw new Error("去背后主体为空，请调低去背容差或切换为「保留底色」");
  const v = u - w + 1, h = f - d + 1, _ = n.pixelSnap !== !1 ? $o(e, k, o, t, w, u, d, f) : null;
  let s, g, S, R, c, C, A, P;
  if (_ && r) {
    C = `integer_${_.scale}x_mode`;
    const X = _.scale, J = w - _.phaseX, te = d - _.phaseY;
    g = _.logicalW, S = _.logicalH, s = Math.max(32, Math.min(96, Math.max(g + 4, S + 3))), R = Math.floor((s - g) / 2), c = Math.max(1, s - S - 1), A = new Array(s * s).fill(null), P = [];
    for (let ae = 0; ae < S; ae++) {
      const he = te + ae * X;
      for (let ye = 0; ye < g; ye++) {
        const Te = J + ye * X, Ce = /* @__PURE__ */ new Map();
        let ue = 0, ee = 0, pe = 0, me = null;
        for (let ge = 0; ge < X; ge++) {
          const we = he + ge;
          if (we < 0 || we >= t) continue;
          const ve = we * o;
          for (let Ie = 0; Ie < X; Ie++) {
            const ke = Te + Ie;
            if (ke < 0 || ke >= o || (ee++, !k[ve + ke])) continue;
            ue++;
            const De = (ve + ke) * 4, z = e[De] ?? 0, N = e[De + 1] ?? 0, B = e[De + 2] ?? 0, G = z << 16 | N << 8 | B, U = (Ce.get(G) ?? 0) + 1;
            Ce.set(G, U), U > pe && (pe = U, me = [z, N, B]);
          }
        }
        ue > 0 && ue >= ee * 0.5 && me && (A[(c + ae) * s + (R + ye)] = me, P.push(me));
      }
    }
  } else {
    C = "area_average", s = i;
    const J = s - 2 * 2, te = Math.min(J / v, J / h);
    g = Math.max(4, Math.round(v * te)), S = Math.max(4, Math.round(h * te)), R = Math.floor((s - g) / 2), c = Math.max(1, s - S - 1), A = new Array(s * s).fill(null), P = [];
    for (let ae = 0; ae < S; ae++) {
      const he = d + Math.floor(ae * h / S), ye = Math.max(he + 1, d + Math.floor((ae + 1) * h / S));
      for (let Te = 0; Te < g; Te++) {
        const Ce = w + Math.floor(Te * v / g), ue = Math.max(Ce + 1, w + Math.floor((Te + 1) * v / g));
        let ee = 0, pe = 0, me = 0, ge = 0, we = 0;
        for (let ve = he; ve < ye && ve <= f; ve++) {
          const Ie = ve * o;
          for (let ke = Ce; ke < ue && ke <= u; ke++)
            if (we++, k[Ie + ke]) {
              const De = (Ie + ke) * 4;
              ee += e[De] ?? 0, pe += e[De + 1] ?? 0, me += e[De + 2] ?? 0, ge++;
            }
        }
        if (ge > 0 && ge >= we * 0.35) {
          const ve = [Math.round(ee / ge), Math.round(pe / ge), Math.round(me / ge)];
          A[(c + ae) * s + (R + Te)] = ve, P.push(ve);
        }
      }
    }
  }
  if (!P.length) throw new Error("下采样后未检测到有效像素");
  const L = /* @__PURE__ */ new Map();
  for (let X = 0; X < P.length; X++) {
    const J = P[X];
    if (!J) continue;
    const te = J[0] << 16 | J[1] << 8 | J[2];
    L.has(te) || L.set(te, J);
  }
  const I = !!(_ && a && L.size <= ft.length), T = I ? Array.from(L.values()) : Lo(P, m), $ = {};
  for (let X = 0; X < T.length; X++) {
    const J = ft[X], te = T[X];
    if (!J || !te) continue;
    const ae = wn(te[0], te[1], te[2]);
    $[J] = { hex: ae, name: `量化色 ${ae}`, group: "手机转图色阶" };
  }
  const j = [];
  for (let X = 0; X < s; X++) {
    let J = "";
    for (let te = 0; te < s; te++) {
      const ae = A[X * s + te];
      if (!ae) {
        J += ".";
        continue;
      }
      let he = 0, ye = 1 / 0;
      for (let Te = 0; Te < T.length; Te++) {
        const Ce = T[Te];
        if (!Ce) continue;
        const ue = pt(ae[0], ae[1], ae[2], Ce[0], Ce[1], Ce[2]);
        ue < ye && (ye = ue, he = Te);
      }
      J += ft[he] ?? ".";
    }
    j.push(J);
  }
  const O = [];
  if (l === "semantic_cq" && S >= 14) {
    const X = Po(j, $, s, c, S, n.codec);
    if (X && X.length >= 2)
      for (const J of X) O.push(J);
  }
  if (!O.length && (l === "skeletal_3" || l === "semantic_cq") && S >= 12) {
    const J = In({
      id: "root",
      name: "root",
      parentId: null,
      x: 0,
      y: 0,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0.5,
      pivotY: 0.5,
      flipX: !1,
      flipY: !1,
      opacity: 1,
      visible: !0,
      locked: !1,
      blendMode: "normal",
      skipOutline: !1,
      grid: j
    }, { minPixels: 2 });
    let te = j;
    const ae = [];
    if (J.length > 1) {
      const N = (G) => G.map(
        (U) => typeof U == "string" ? U : U.map((se) => se && se !== "." ? se : ".").join("")
      ), B = J[0];
      if (B) {
        const G = Array.from(
          { length: s },
          () => new Array(s).fill(".")
        ), U = N(B.grid);
        for (let se = 0; se < U.length; se++) {
          const D = U[se] ?? "", H = Math.round(B.y) + se, W = G[H];
          if (W)
            for (let F = 0; F < D.length; F++) {
              const ie = D[F], oe = Math.round(B.x) + F;
              ie && ie !== "." && oe >= 0 && oe < s && (W[oe] = ie);
            }
        }
        te = G.map((se) => se.join(""));
      }
      for (let G = 1; G < J.length; G++) {
        const U = J[G];
        U && ae.push({
          x: Math.round(U.x),
          y: Math.round(U.y),
          grid: N(U.grid)
        });
      }
    }
    let he = 0, ye = 0;
    const Te = c + Math.round(S * 0.4), Ce = Math.min(s - 1, c + Math.round(S * 0.88));
    for (let N = Te; N <= Ce; N++) {
      const B = te[N] ?? "";
      for (let G = 0; G < s; G++)
        B[G] && B[G] !== "." && (he += G, ye++);
    }
    const ue = ye > 0 ? Math.round(he / ye) : Math.floor(s / 2);
    let ee = c + Math.round(S * 0.48), pe = 1 / 0;
    const me = c + Math.round(S * 0.34), ge = c + Math.round(S * 0.62);
    for (let N = me; N <= ge && N < s; N++) {
      const B = te[N] ?? "";
      let G = -1;
      for (let H = 0; H <= 2; H++) {
        if (ue + H < s && B[ue + H] !== ".") {
          G = ue + H;
          break;
        }
        if (ue - H >= 0 && B[ue - H] !== ".") {
          G = ue - H;
          break;
        }
      }
      if (G < 0) continue;
      let U = G, se = G;
      for (; U > 0 && B[U - 1] !== "."; ) U--;
      for (; se < s - 1 && B[se + 1] !== "."; ) se++;
      const D = se - U + 1;
      D < pe && (pe = D, ee = N);
    }
    const we = Ke(c + Math.round(S * 0.78), ee + 3, c + S - 2), ve = (N, B, G, U, se) => {
      const D = Tt(N, B, G);
      if (!D) return null;
      const H = D.grid[0];
      if (U >= 0 && U < s && se > 0 && H) {
        const W = N[U] ?? "", F = [];
        let ie = !1;
        for (let oe = D.worldX; oe < D.worldX + H.length; oe++) {
          const ne = W[oe] ?? ".", xe = Math.abs(oe - ue) <= se && ne !== "." ? ne : ".";
          xe !== "." && (ie = !0), F.push(xe);
        }
        ie && D.grid.push(F.join(""));
      }
      return D;
    }, Ie = Ke(
      Math.ceil((Number.isFinite(pe) ? pe : 4) * 0.45),
      1,
      3
    ), ke = Tt(te, we, s), De = ve(te, ee, we, we, Ie + 1), z = ve(te, 0, ee, ee, Ie);
    ke && De && z && (O.push({
      id: "legs",
      name: "下肢·自动拆分",
      boneRole: "leg",
      parentId: null,
      x: ke.worldX,
      y: ke.worldY,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0.5,
      pivotY: 0.9,
      flipX: !1,
      flipY: !1,
      opacity: 1,
      visible: !0,
      locked: !1,
      grid: ke.grid
    }), O.push({
      id: "torso",
      name: "躯干·自动拆分",
      boneRole: "body",
      parentId: "legs",
      x: De.worldX - ke.worldX,
      y: De.worldY - ke.worldY,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0.5,
      pivotY: 0.9,
      flipX: !1,
      flipY: !1,
      opacity: 1,
      visible: !0,
      locked: !1,
      grid: De.grid
    }), O.push({
      id: "head",
      name: "头部·自动拆分",
      boneRole: "head",
      parentId: "torso",
      x: z.worldX - De.worldX,
      y: z.worldY - De.worldY,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0.5,
      pivotY: 0.85,
      flipX: !1,
      flipY: !1,
      opacity: 1,
      visible: !0,
      locked: !1,
      grid: z.grid
    }), ae.forEach((N, B) => {
      const U = N.y + N.grid.length * 0.5 < ee, se = U ? z : De;
      O.push({
        id: `acc_${B + 1}`,
        name: `挂件 #${B + 1}·自动拆离`,
        boneRole: "accessory",
        parentId: U ? "head" : "torso",
        x: N.x - se.worldX,
        y: N.y - se.worldY,
        angle: 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: 0.5,
        pivotY: 0.5,
        flipX: !1,
        flipY: !1,
        opacity: 1,
        visible: !0,
        locked: !1,
        grid: N.grid
      });
    }));
  }
  if (!O.length) {
    const X = Tt(j, 0, s);
    O.push({
      id: "full_sprite",
      name: "整图·像素层",
      parentId: null,
      x: X ? X.worldX : 0,
      y: X ? X.worldY : 0,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0.5,
      pivotY: 0.85,
      flipX: !1,
      flipY: !1,
      opacity: 1,
      visible: !0,
      locked: !1,
      grid: X ? X.grid : j
    });
  }
  const K = et({
    id: "img2rig_" + M(),
    name: x,
    stageW: s,
    stageH: s,
    outlineMode: b,
    outlineRatio: 0.2,
    palette: $,
    layers: O
  });
  K.mvuPalette = Io(K.palette);
  const Z = K.layers.some((X) => X.id === "head_base") ? "semantic_cq" : K.layers.length >= 3 ? "skeletal_3" : "single";
  return {
    rig: K,
    stats: {
      srcW: o,
      srcH: t,
      gridSize: s,
      logicalW: g,
      logicalH: S,
      detectedScale: _ ? _.scale : 1,
      gridScore: _ ? _.score : 0,
      samplingMode: C,
      exactPalettePreserved: I,
      colorCount: Object.keys(K.palette).length,
      layerCount: K.layers.length,
      splitMode: Z
    }
  };
}
const No = "2.0.0", Yo = Object.freeze([
  Object.freeze({
    id: "char",
    label: "角色装配",
    icon: "✦",
    description: "角色骨骼立绘装配、部位替换与 1D 语义导入导出"
  }),
  Object.freeze({
    id: "part",
    label: "部件工坊",
    icon: "◈",
    description: "自定义骨骼部件管理与局部像素微调"
  }),
  Object.freeze({
    id: "worldpack",
    label: "世界包",
    icon: "❖",
    description: "世界观武器、道具与专属特效资产包管理"
  }),
  Object.freeze({
    id: "freedraw",
    label: "像素画板",
    icon: "✎",
    description: "逐格像素绘制、镜像对称、填充与撤销重做"
  }),
  Object.freeze({
    id: "img2rig",
    label: "图转骨骼",
    icon: "▣",
    description: "参考图量化、像素网格识别与自动分部位拆层"
  }),
  Object.freeze({
    id: "subapi",
    label: "AI 绘像",
    icon: "✧",
    description: "副 API 1D 绘像生成与中性素体离线验算"
  }),
  Object.freeze({
    id: "stage",
    label: "演出舞台",
    icon: "◆",
    description: "角色登场、战斗招式与世界包资产实时舞台预览"
  })
]), Do = `
:host,
.mvu-ws-root {
  --k0: #0a080a;
  --k1: #181418;
  --k2: #6b5434;
  --k3: #f3ebd8;
  --panel: #141114;
  --panel-2: #1d181a;
  --sub: #a99982;
  --red-hi: #ffe0dc;
  --red-mid: #c44545;
  --gold-hi: #fff3c8;
  --gold-mid: #d2a34c;
  --gold-dark: #6e4f1c;
  --cyan-hi: #d6f2f6;
  --cyan-mid: #449eb0;
  --green-hi: #d8fae2;
  --green-mid: #449e68;
  --violet-mid: #9668cc;
  --font-serif: "Noto Serif SC", "Songti SC", "STSong", "PMingLiU", Georgia, serif;
  --font-sans: "PingFang SC", "Microsoft YaHei", "Hiragino Sans GB", sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, Menlo, Consolas, monospace;
  --octo-frame: inset 0 0 0 1px #070507, inset 0 0 0 2px #7c6137, inset 0 0 0 4px #100d0f, 0 4px 0 #070507;
  --px-bevel: inset 2px 2px 0 rgba(255, 244, 210, 0.14), inset -2px -2px 0 rgba(0, 0, 0, 0.68);
  --px-shadow: 0 3px 0 #070507;
  position: relative;
  display: block;
  width: 100%;
  min-height: 100%;
  color: var(--k3);
  font-family: var(--font-sans);
  font-size: 13px;
  line-height: 1.45;
  overflow-x: clip;
  background:
    radial-gradient(ellipse 90% 38% at 50% 0%, rgba(210, 163, 76, 0.14), transparent 64%),
    repeating-linear-gradient(
      0deg,
      rgba(255, 244, 214, 0.012) 0px,
      rgba(255, 244, 214, 0.012) 2px,
      transparent 2px,
      transparent 4px
    ),
    #0b090b;
}

.mvu-ws-root.mvu-ws-embedded {
  background: transparent;
}

.mvu-ws-root,
.mvu-ws-root * {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
  border-radius: 0;
}

.mvu-ws-root *::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

.mvu-ws-root *::-webkit-scrollbar-track {
  background: #0b090b;
}

.mvu-ws-root *::-webkit-scrollbar-thumb {
  background: #4c3b24;
  border: 1px solid #0b090b;
}

.mvu-ws-root *::-webkit-scrollbar-thumb:hover {
  background: #7c6137;
}

.mvu-ws-shell {
  position: relative;
  width: 100%;
  max-width: 780px;
  margin: 0 auto;
  min-height: 100%;
  background: #100d10;
  min-width: 0;
  border-left: 2px solid #3c2f1f;
  border-right: 2px solid #3c2f1f;
  box-shadow:
    inset 1px 0 0 rgba(255, 242, 204, 0.06),
    inset -1px 0 0 rgba(0, 0, 0, 0.6),
    0 0 36px rgba(0, 0, 0, 0.82);
  display: flex;
  flex-direction: column;
}

.mvu-ws-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: linear-gradient(180deg, #1d1719 0%, #120e10 100%);
  border-bottom: 2px solid #7c6137;
  box-shadow: inset 0 -1px 0 #070507, 0 5px 16px rgba(0, 0, 0, 0.72);
  padding: 8px 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.mvu-ws-header-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  min-width: 0;
}

.mvu-ws-brand {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1;
}

.mvu-ws-diamond {
  width: 10px;
  height: 10px;
  flex-shrink: 0;
  background: var(--gold-mid);
  border: 2px solid #090608;
  box-shadow: inset 2px 2px 0 var(--gold-hi), inset -2px -2px 0 var(--gold-dark);
}

.mvu-ws-title {
  font-family: var(--font-serif);
  font-size: 14px;
  font-weight: 900;
  letter-spacing: 0.05em;
  color: var(--gold-hi);
  text-shadow: 2px 2px 0 #070507;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  min-width: 0;
}

.mvu-ws-actions {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-shrink: 0;
}

.mvu-ws-badge {
  font-size: 10px;
  font-weight: 800;
  padding: 2px 7px;
  font-family: var(--font-mono);
  border: 1px solid #9e7736;
  color: var(--gold-hi);
  background: #281e0d;
  flex-shrink: 0;
  box-shadow: inset 1px 1px 0 rgba(255, 255, 255, 0.14);
}

.mvu-ws-tabs {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(76px, 1fr));
  gap: 4px;
  background: #090709;
  padding: 4px;
  border: 2px solid #4d3c25;
  box-shadow: inset 2px 2px 0 rgba(0, 0, 0, 0.8);
}

.mvu-ws-tab {
  min-height: 32px;
  min-width: 0;
  padding: 4px 5px;
  font-size: 11px;
  font-weight: 800;
  border: 2px solid #261e16;
  background: #171214;
  color: var(--sub);
  cursor: pointer;
  font-family: var(--font-serif);
  letter-spacing: 0.02em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  box-shadow:
    inset 1px 1px 0 rgba(255, 242, 204, 0.08),
    inset -1px -1px 0 rgba(0, 0, 0, 0.6);
  transition: transform 0.07s, background 0.12s, color 0.12s;
}

.mvu-ws-tab:hover:not(.active) {
  color: var(--gold-hi);
  background: #241c18;
  border-color: #7c6137;
}

.mvu-ws-tab.active {
  background: linear-gradient(180deg, #e5ba62 0%, #b5802a 100%);
  color: #160e06;
  border-color: #fff2c2;
  box-shadow: inset 2px 2px 0 #fff7dc, inset -2px -2px 0 #6b4812;
}

.mvu-ws-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px;
  gap: 12px;
  padding: 12px;
  flex: 1;
  min-width: 0;
}

.mvu-ws-workspace {
  display: flex;
  flex-direction: column;
  gap: 10px;
  min-width: 0;
}

.mvu-ws-preview {
  display: flex;
  flex-direction: column;
  gap: 8px;
  background: linear-gradient(180deg, #1a1516 0%, #120e10 100%);
  border: 1px solid #6b5332;
  padding: 10px;
  box-shadow: var(--octo-frame);
  align-self: start;
  min-width: 0;
}

.mvu-ws-preview-title {
  font-family: var(--font-serif);
  font-size: 12px;
  font-weight: 900;
  color: var(--gold-hi);
  letter-spacing: 0.04em;
  text-shadow: 1px 1px 0 #070507;
}

.mvu-ws-preview-well {
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  max-height: 196px;
  border: 2px solid var(--gold-mid);
  display: flex;
  align-items: center;
  justify-content: center;
  background:
    radial-gradient(ellipse 68% 22% at 50% 88%, rgba(0, 0, 0, 0.75), transparent 70%),
    radial-gradient(circle at 50% 42%, rgba(255, 216, 138, 0.18), rgba(14, 11, 13, 0.95) 75%),
    #110d10;
  box-shadow: inset 0 0 14px rgba(0, 0, 0, 0.8), 0 0 0 2px #070507;
  overflow: hidden;
}

.mvu-ws-preview-canvas {
  display: block;
  max-width: 100%;
  max-height: 100%;
  image-rendering: pixelated;
}

.mvu-ws-preview-meta {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--sub);
  line-height: 1.45;
  word-break: break-word;
}

.mvu-ws-status {
  padding: 7px 12px;
  background: #171213;
  border-top: 2px solid #4d3c25;
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--sub);
  line-height: 1.4;
  min-height: 30px;
}

.mvu-ws-status.mvu-ws-status--ok {
  color: var(--green-hi);
  background: #122b1c;
}

.mvu-ws-status.mvu-ws-status--warn {
  color: var(--gold-hi);
  background: #281e0d;
}

.mvu-ws-status.mvu-ws-status--err {
  color: var(--red-hi);
  background: #301313;
}

.mvu-ws-panel {
  background: linear-gradient(180deg, #1a1516 0%, #120e10 100%);
  border: 1px solid #6b5332;
  padding: 12px;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
  box-shadow: var(--octo-frame);
}

.mvu-ws-btn {
  appearance: none;
  min-height: 30px;
  padding: 5px 9px;
  background: linear-gradient(180deg, #29211b 0%, #191412 100%);
  color: var(--k3);
  border: 2px solid #59462f;
  font-family: inherit;
  font-size: 11px;
  font-weight: 800;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  white-space: nowrap;
  box-shadow: var(--px-bevel), 0 2px 0 #070507;
  text-shadow: 1px 1px 0 #070507;
}

.mvu-ws-btn:hover:not(:disabled) {
  border-color: var(--gold-mid);
  color: var(--gold-hi);
}

.mvu-ws-btn:disabled {
  opacity: 0.35;
  cursor: not-allowed;
  box-shadow: none;
}

.mvu-ws-btn.active {
  background: linear-gradient(180deg, #f3e6cb 0%, #cfc09f 100%);
  color: #140d06;
  border-color: #fff8e6;
  text-shadow: none;
}

.mvu-ws-btn.gold {
  background: linear-gradient(180deg, #e8bc63 0%, #b88229 100%);
  color: #160e05;
  border-color: #fff0bc;
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.35);
}

.mvu-ws-btn.danger {
  border-color: #dc6666;
  color: var(--red-hi);
  background: linear-gradient(180deg, #682323 0%, #401313 100%);
}

.mvu-ws-input,
.mvu-ws-select,
.mvu-ws-textarea {
  width: 100%;
  min-width: 0;
  font-size: 13px;
  line-height: 1.4;
  padding: 6px 9px;
  min-height: 32px;
  background: #0c090b;
  color: var(--k3);
  border: 2px solid #4d3c25;
  font-family: inherit;
  outline: none;
  box-shadow: inset 2px 2px 0 rgba(0, 0, 0, 0.65);
}

.mvu-ws-input:focus,
.mvu-ws-select:focus,
.mvu-ws-textarea:focus {
  border-color: var(--gold-hi);
}

.mvu-ws-toast-stack {
  position: fixed;
  right: 12px;
  bottom: 14px;
  z-index: 2147483080;
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 320px;
  pointer-events: none;
}

.mvu-ws-toast {
  padding: 8px 12px;
  font-size: 12px;
  font-weight: 700;
  border: 2px solid #59462f;
  background: #171213;
  color: var(--k3);
  box-shadow: var(--px-shadow);
  word-break: break-word;
  pointer-events: auto;
}

.mvu-ws-toast--ok {
  background: #122b1c;
  border-color: var(--green-mid);
  color: var(--green-hi);
}

.mvu-ws-toast--warn {
  background: #281e0d;
  border-color: var(--gold-mid);
  color: var(--gold-hi);
}

.mvu-ws-toast--err {
  background: #301313;
  border-color: var(--red-mid);
  color: var(--red-hi);
}

.mvu-ws-dialog-mask {
  position: fixed;
  inset: 0;
  background: rgba(5, 3, 5, 0.88);
  z-index: 2147483099;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 14px;
}

.mvu-ws-dialog-mask.open {
  display: flex;
}

.mvu-ws-dialog-box {
  width: 100%;
  max-width: 360px;
  background: #1b1617;
  border: 2px solid var(--gold-mid);
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: var(--octo-frame);
}

.mvu-ws-dialog-title {
  font-family: var(--font-serif);
  font-size: 14px;
  font-weight: 900;
  color: var(--gold-hi);
  letter-spacing: 0.04em;
}

.mvu-ws-dialog-body {
  font-size: 12px;
  color: var(--k3);
  line-height: 1.6;
  white-space: pre-line;
  word-break: break-word;
  background: #0e0b0d;
  border: 2px solid #3a2f24;
  padding: 10px 12px;
  max-height: 240px;
  overflow-y: auto;
}

.mvu-ws-dialog-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  flex-wrap: wrap;
}

.mvu-fd-root {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}

.mvu-fd-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  align-items: center;
}

.mvu-fd-board {
  border: 2px solid #59462f;
  min-height: 200px;
  max-height: 380px;
  width: 100%;
  overflow: auto;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10px;
  background-color: #171315;
  background-image:
    linear-gradient(45deg, #211c1e 25%, transparent 25%),
    linear-gradient(-45deg, #211c1e 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #211c1e 75%),
    linear-gradient(-45deg, transparent 75%, #211c1e 75%);
  background-size: 16px 16px;
  background-position: 0 0, 0 8px, 8px -8px, -8px 0;
}

.mvu-fd-canvas {
  display: block;
  image-rendering: pixelated;
  cursor: crosshair;
  touch-action: none;
}

.mvu-fd-palette {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.mvu-fd-swatch {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 7px;
  background: #0e0b0d;
  border: 2px solid #3a2f24;
  color: var(--k3);
  cursor: pointer;
  font-family: var(--font-mono);
  font-size: 11px;
  font-weight: 800;
  min-height: 28px;
}

.mvu-fd-swatch.active {
  border-color: var(--gold-hi);
  background: #282015;
}

.mvu-fd-swatch-dot {
  width: 12px;
  height: 12px;
  border: 1px solid rgba(255, 243, 201, 0.55);
  display: inline-block;
}

.mvu-fd-probe {
  font-family: var(--font-mono);
  font-size: 11px;
  color: var(--sub);
}

@media (max-width: 640px) {
  .mvu-ws-body {
    grid-template-columns: minmax(0, 1fr);
    padding: 8px;
    gap: 8px;
  }

  .mvu-ws-preview-well {
    max-width: 160px;
    margin: 0 auto;
  }
}

@media (max-width: 480px) {
  .mvu-ws-shell {
    max-width: 100%;
    border-left: 0;
    border-right: 0;
    box-shadow: none;
  }

  .mvu-ws-title {
    font-size: 13px;
  }

  .mvu-ws-tab {
    min-height: 30px;
    font-size: 10px;
    padding: 3px 3px;
  }
}
`, Ho = 5, Xo = 2800;
function vn(e, o) {
  let t = !1;
  const n = /* @__PURE__ */ new Set();
  let r = null;
  const a = e.createElement("div");
  a.className = "mvu-ws-toast-stack", a.setAttribute("aria-live", "polite");
  const i = e.createElement("div");
  i.className = "mvu-ws-dialog-mask", i.setAttribute("role", "dialog"), i.setAttribute("aria-modal", "true");
  const m = e.createElement("div");
  m.className = "mvu-ws-dialog-box";
  const y = e.createElement("div");
  y.className = "mvu-ws-dialog-title";
  const p = e.createElement("div");
  p.className = "mvu-ws-dialog-body";
  const l = e.createElement("input");
  l.className = "mvu-ws-input", l.type = "text", l.style.display = "none";
  const b = e.createElement("div");
  b.className = "mvu-ws-dialog-actions";
  const x = e.createElement("button");
  x.type = "button", x.className = "mvu-ws-btn", x.textContent = "取消";
  const M = e.createElement("button");
  M.type = "button", M.className = "mvu-ws-btn gold", M.textContent = "确定", b.appendChild(x), b.appendChild(M), m.appendChild(y), m.appendChild(p), m.appendChild(l), m.appendChild(b), i.appendChild(m), o.appendChild(a), o.appendChild(i);
  const k = (R) => {
    const c = r;
    c && (r = null, i.classList.remove("open"), c.mode === "alert" ? c.resolve(void 0) : c.mode === "confirm" ? c.resolve(R) : c.resolve(R ? l.value : null));
  }, w = () => {
    k(!0);
  }, u = () => {
    k(!1);
  }, d = (R) => {
    R.target === i && k((r == null ? void 0 : r.mode) === "alert");
  }, f = (R) => {
    r && (R.key === "Escape" ? (R.stopPropagation(), k(r.mode === "alert")) : R.key === "Enter" && r.mode === "prompt" && (R.stopPropagation(), k(!0)));
  };
  M.addEventListener("click", w), x.addEventListener("click", u), i.addEventListener("click", d), i.addEventListener("keydown", f);
  const v = (R, c, C, A) => t ? R === "confirm" ? Promise.resolve(!1) : R === "prompt" ? Promise.resolve(null) : Promise.resolve(void 0) : (r && k(!1), new Promise((P) => {
    if (r = { mode: R, resolve: P }, y.textContent = c, p.textContent = C, p.style.display = C.length > 0 ? "block" : "none", l.style.display = R === "prompt" ? "block" : "none", l.value = A ?? "", x.style.display = R === "alert" ? "none" : "inline-flex", M.textContent = R === "alert" ? "知道了" : "确定", i.classList.add("open"), R === "prompt") {
      const L = setTimeout(() => {
        n.delete(L), !t && (r == null ? void 0 : r.mode) === "prompt" && l.focus();
      }, 20);
      n.add(L);
    }
  }));
  return {
    toast: (R, c = "info") => {
      if (t) return;
      for (; a.childElementCount >= Ho && a.firstElementChild; )
        a.removeChild(a.firstElementChild);
      const C = e.createElement("div");
      C.className = `mvu-ws-toast mvu-ws-toast--${c}`, C.textContent = R, a.appendChild(C);
      const A = setTimeout(() => {
        n.delete(A), C.parentNode === a && a.removeChild(C);
      }, Xo);
      n.add(A);
    },
    alert: async (R, c) => {
      await v("alert", R, c);
    },
    confirm: async (R, c) => await v("confirm", R, c) === !0,
    prompt: async (R, c) => {
      const C = await v("prompt", R, "", c);
      return typeof C == "string" ? C : null;
    },
    destroy: () => {
      if (!t) {
        t = !0, k(!1);
        for (const R of n)
          clearTimeout(R);
        n.clear(), M.removeEventListener("click", w), x.removeEventListener("click", u), i.removeEventListener("click", d), i.removeEventListener("keydown", f), a.parentNode && a.parentNode.removeChild(a), i.parentNode && i.parentNode.removeChild(i);
      }
    }
  };
}
function Bo(e, o = {}) {
  var I;
  const t = o.tabs ?? Yo, n = o.initialTab ?? ((I = t[0]) == null ? void 0 : I.id) ?? "char", r = e.createElement("style");
  r.setAttribute("data-mvu-workshop-style", No), r.textContent = Do;
  const a = e.createElement("div");
  a.className = o.embedded ? "mvu-ws-root mvu-ws-embedded" : "mvu-ws-root";
  const i = e.createElement("div");
  i.className = "mvu-ws-shell";
  const m = e.createElement("header");
  m.className = "mvu-ws-header";
  const y = e.createElement("div");
  y.className = "mvu-ws-header-row";
  const p = e.createElement("div");
  p.className = "mvu-ws-brand";
  const l = e.createElement("span");
  l.className = "mvu-ws-diamond";
  const b = e.createElement("div");
  b.className = "mvu-ws-title", b.textContent = o.title ?? "MVU 像素工坊 · 通用 1D 创作台", p.appendChild(l), p.appendChild(b);
  const x = e.createElement("div");
  x.className = "mvu-ws-actions";
  const M = e.createElement("span");
  M.className = "mvu-ws-badge", M.textContent = o.badgeText ?? "UNIVERSAL 1D", x.appendChild(M);
  let k = null;
  const w = [];
  if (o.showCloseButton || o.onClose) {
    k = e.createElement("button"), k.type = "button", k.className = "mvu-ws-btn danger", k.textContent = "✕ 关闭", k.setAttribute("aria-label", "关闭工坊");
    const T = () => {
      var $;
      ($ = o.onClose) == null || $.call(o);
    };
    k.addEventListener("click", T), w.push(() => {
      k == null || k.removeEventListener("click", T);
    }), x.appendChild(k);
  }
  y.appendChild(p), y.appendChild(x);
  const u = e.createElement("nav");
  u.className = "mvu-ws-tabs", u.setAttribute("role", "tablist");
  const d = /* @__PURE__ */ new Map(), f = (T) => {
    for (const [$, j] of d) {
      const O = $ === T;
      j.classList.toggle("active", O), j.setAttribute("aria-selected", O ? "true" : "false");
    }
  };
  for (const T of t) {
    const $ = e.createElement("button");
    $.type = "button", $.className = "mvu-ws-tab", $.setAttribute("role", "tab"), $.setAttribute("data-tab-id", T.id), $.title = T.description, $.textContent = `${T.icon} ${T.label}`;
    const j = () => {
      var O;
      f(T.id), (O = o.onTabSelect) == null || O.call(o, T.id);
    };
    $.addEventListener("click", j), w.push(() => {
      $.removeEventListener("click", j);
    }), d.set(T.id, $), u.appendChild($);
  }
  f(n), m.appendChild(y), m.appendChild(u);
  const v = e.createElement("main");
  v.className = "mvu-ws-body";
  const h = e.createElement("div");
  h.className = "mvu-ws-workspace";
  const _ = e.createElement("aside");
  _.className = "mvu-ws-preview";
  const s = e.createElement("div");
  s.className = "mvu-ws-preview-title", s.textContent = "◆ 实时预览";
  const g = e.createElement("div");
  g.className = "mvu-ws-preview-well";
  const S = e.createElement("canvas");
  S.className = "mvu-ws-preview-canvas", S.width = 128, S.height = 128, g.appendChild(S);
  const R = e.createElement("div");
  R.className = "mvu-ws-preview-meta", R.textContent = "准备就绪", _.appendChild(s), _.appendChild(g), _.appendChild(R), v.appendChild(h), v.appendChild(_);
  const c = e.createElement("div");
  c.className = "mvu-ws-status", c.textContent = "MVU 像素工坊就绪", i.appendChild(m), i.appendChild(v), i.appendChild(c), a.appendChild(i);
  const C = vn(e, a), A = (T, $ = "info") => {
    c.textContent = T, c.className = $ === "info" ? "mvu-ws-status" : `mvu-ws-status mvu-ws-status--${$}`;
  };
  let P = !1;
  return {
    styleEl: r,
    root: a,
    header: m,
    titleEl: b,
    closeBtn: k,
    tabBar: u,
    tabButtons: d,
    workspaceSlot: h,
    previewPane: _,
    previewCanvas: S,
    previewMetaEl: R,
    statusBar: c,
    dialog: C,
    setActiveTab: f,
    setStatus: A,
    destroy: () => {
      if (!P) {
        P = !0;
        for (const T of w)
          T();
        w.length = 0, C.destroy(), S.width = 0, S.height = 0, a.parentNode && a.parentNode.removeChild(a), r.parentNode && r.parentNode.removeChild(r);
      }
    }
  };
}
const ar = "2.0.0", tn = Object.freeze({
  W: "#fff8e6",
  L: "#d9cbb4",
  G: "#86735c",
  K: "#281f1a",
  F: "#ffe4c4",
  R: "#d44448",
  O: "#e69b3a",
  Y: "#f5d466",
  V: "#44a86e",
  C: "#44a8c4",
  P: "#986cd6"
}), Lt = 50, Wo = 1, zo = 128, nn = 24, Fo = /^#[0-9a-fA-F]{3,8}$/, jo = [
  { id: "pen", label: "画笔" },
  { id: "eraser", label: "橡皮" },
  { id: "fill", label: "填充" },
  { id: "eyedropper", label: "吸管" },
  { id: "line", label: "直线" },
  { id: "rect", label: "矩形" }
];
function it(e, o) {
  return typeof e != "number" || !Number.isFinite(e) ? o : Math.max(Wo, Math.min(zo, Math.floor(e)));
}
function kn(e, o = "#888888") {
  const t = (e ?? "").trim();
  return Fo.test(t) ? t : o;
}
function ht(e) {
  return !e || e.length === 0 ? "." : e[0] ?? ".";
}
function It(e, o, t) {
  const n = [];
  for (let r = 0; r < t; r++) {
    const a = (e == null ? void 0 : e[r]) ?? "";
    a.length === o ? n.push(a) : a.length > o ? n.push(a.slice(0, o)) : n.push(a + ".".repeat(o - a.length));
  }
  return n;
}
function on(e) {
  const o = e && Object.keys(e).length > 0 ? e : tn, t = {};
  for (const [n, r] of Object.entries(o)) {
    const a = ht(n);
    a !== "." && (t[a] = kn(r));
  }
  return Object.keys(t).length === 0 ? { ...tn } : t;
}
function $t(e, o, t, n) {
  const r = [];
  let a = Math.floor(e), i = Math.floor(o);
  const m = Math.floor(t), y = Math.floor(n), p = Math.abs(m - a), l = Math.abs(y - i), b = a < m ? 1 : -1, x = i < y ? 1 : -1;
  let M = p - l;
  for (let k = 0; k < 2048 && (r.push({ x: a, y: i }), !(a === m && i === y)); k++) {
    const w = M * 2;
    w > -l && (M -= l, a += b), w < p && (M += p, i += x);
  }
  return r;
}
function rn(e, o, t, n, r) {
  const a = Math.min(Math.floor(e), Math.floor(t)), i = Math.max(Math.floor(e), Math.floor(t)), m = Math.min(Math.floor(o), Math.floor(n)), y = Math.max(Math.floor(o), Math.floor(n)), p = [];
  for (let l = m; l <= y; l++)
    for (let b = a; b <= i; b++)
      (r || b === a || b === i || l === m || l === y) && p.push({ x: b, y: l });
  return p;
}
function an(e, o, t) {
  return e.slice(0, o) + t + e.slice(o + 1);
}
function Vo(e = {}) {
  const o = e.initialGrid && e.initialGrid.length > 0 ? e.initialGrid.length : nn, t = e.initialGrid && e.initialGrid.length > 0 ? Math.max(1, ...e.initialGrid.map((D) => D.length)) : nn;
  let n = it(e.width, t), r = it(e.height, o), a = It(e.initialGrid, n, r), i = on(e.palette), m = Object.keys(i)[0] ?? "W", y = "pen", p = !1, l = !1, b = !0;
  const x = [], M = [];
  let k = e.doc ?? null, w = null, u = null, d = null, f = null, v = null, h = null, _ = null, s = null, g = null, S = null;
  const R = /* @__PURE__ */ new Map(), c = [];
  let C = !1, A = !1, P = null, L = null, I = null, T = 10;
  const $ = () => {
    var D;
    (D = e.onChange) == null || D.call(e, a.slice());
  }, j = () => {
    x.push({
      width: n,
      height: r,
      grid: a.slice()
    }), x.length > Lt && x.shift(), M.length = 0;
  }, O = (D, H) => {
    const W = [{ x: D, y: H }], F = n - 1 - D, ie = r - 1 - H;
    return p && W.push({ x: F, y: H }), l && W.push({ x: D, y: ie }), p && l && W.push({ x: F, y: ie }), W;
  }, K = (D, H) => {
    const W = ht(H);
    let F = !1;
    for (const ie of D) {
      const oe = O(Math.floor(ie.x), Math.floor(ie.y));
      for (const ne of oe) {
        if (ne.x < 0 || ne.x >= n || ne.y < 0 || ne.y >= r) continue;
        const xe = a[ne.y];
        xe !== void 0 && xe[ne.x] !== W && (a[ne.y] = an(xe, ne.x, W), F = !0);
      }
    }
    return F;
  }, Z = (D, H) => {
    const W = ht(H);
    for (const F of D) {
      const ie = O(Math.floor(F.x), Math.floor(F.y));
      for (const oe of ie) {
        if (oe.x < 0 || oe.x >= n || oe.y < 0 || oe.y >= r) continue;
        const ne = a[oe.y];
        if (ne !== void 0 && ne[oe.x] !== W)
          return !0;
      }
    }
    return !1;
  }, X = () => y === "eraser" ? "." : m, J = () => {
    for (const [D, H] of R)
      H.classList.toggle("active", D === y);
    h && (h.classList.toggle("active", p), h.textContent = p ? "镜像X:开" : "镜像X:关"), _ && (_.classList.toggle("active", l), _.textContent = l ? "镜像Y:开" : "镜像Y:关"), s && s.classList.toggle("active", b), g && (g.disabled = x.length === 0), S && (S.disabled = M.length === 0);
  }, te = () => {
    if (!(!f || !k)) {
      f.replaceChildren();
      for (const [D, H] of Object.entries(i)) {
        const W = k.createElement("button");
        W.type = "button", W.className = D === m ? "mvu-fd-swatch active" : "mvu-fd-swatch", W.title = `${D}: ${H}`;
        const F = k.createElement("span");
        F.className = "mvu-fd-swatch-dot", F.style.backgroundColor = kn(H);
        const ie = k.createElement("span");
        ie.textContent = D, W.appendChild(F), W.appendChild(ie), W.addEventListener("click", () => {
          ee(D), y === "eraser" && ue("pen");
        }), f.appendChild(W);
      }
    }
  }, ae = (D) => {
    if (!v) return;
    const H = D ? `(${D.x}, ${D.y})` : "(-, -)";
    v.textContent = `画布 ${n}×${r} · 工具:${y} · 色阶:${m} · 坐标:${H}`;
  }, he = () => {
    if (!u || !d) return;
    const D = Math.max(n, r, 1);
    T = Math.max(4, Math.min(20, Math.floor(320 / D)));
    const H = n * T, W = r * T;
    (u.width !== H || u.height !== W) && (u.width = H, u.height = W), d.clearRect(0, 0, H, W), d.imageSmoothingEnabled = !1;
    for (let F = 0; F < r; F++) {
      const ie = a[F] ?? "";
      for (let oe = 0; oe < n; oe++) {
        const ne = ie[oe] ?? ".";
        if (ne === ".") continue;
        const xe = i[ne];
        xe && (d.fillStyle = xe, d.fillRect(oe * T, F * T, T, T));
      }
    }
    if (C && L && I && (y === "line" || y === "rect")) {
      const F = y === "line" ? $t(L.x, L.y, I.x, I.y) : rn(
        L.x,
        L.y,
        I.x,
        I.y,
        !1
      ), ie = i[m] ?? "#f5d466";
      d.save(), d.globalAlpha = 0.6, d.fillStyle = ie;
      for (const oe of F)
        for (const ne of O(oe.x, oe.y))
          ne.x < 0 || ne.x >= n || ne.y < 0 || ne.y >= r || d.fillRect(ne.x * T, ne.y * T, T, T);
      d.restore();
    }
    if (b && T >= 6) {
      d.save(), d.strokeStyle = "rgba(255, 240, 200, 0.16)", d.lineWidth = 1, d.beginPath();
      for (let F = 0; F <= H; F += T)
        d.moveTo(F + 0.5, 0), d.lineTo(F + 0.5, W);
      for (let F = 0; F <= W; F += T)
        d.moveTo(0, F + 0.5), d.lineTo(H, F + 0.5);
      d.stroke(), d.restore();
    }
  }, ye = () => ({
    width: n,
    height: r,
    grid: a.slice(),
    palette: { ...i },
    activeKey: m,
    tool: y,
    mirrorX: p,
    mirrorY: l,
    showGrid: b,
    canUndo: x.length > 0,
    canRedo: M.length > 0
  }), Te = () => a.slice(), Ce = (D, H) => {
    const W = D.length > 0 ? it(D.length, r) : r;
    n = D.length > 0 ? it(Math.max(1, ...D.map((ie) => ie.length)), n) : n, r = W, a = It(D, n, r), H && (i = on(H), i[m] || (m = Object.keys(i)[0] ?? "W")), x.length = 0, M.length = 0, J(), te(), ae(null), he();
  }, ue = (D) => {
    y = D, J(), ae(null);
  }, ee = (D) => {
    const H = ht(D);
    H !== "." && (m = H), te(), ae(null);
  }, pe = (D, H) => {
    p = !!D, H !== void 0 && (l = !!H), J();
  }, me = (D) => {
    b = !!D, J(), he();
  }, ge = (D, H, W) => {
    var je, Ae, We;
    const F = Math.floor(D), ie = Math.floor(H);
    if (F < 0 || F >= n || ie < 0 || ie >= r) return 0;
    const oe = W !== void 0 ? ht(W) : X(), ne = ((je = a[ie]) == null ? void 0 : je[F]) ?? ".";
    if (ne === oe) return 0;
    j();
    const xe = O(F, ie), Oe = [], Ne = new Uint8Array(n * r);
    let Fe = 0;
    for (const Ee of xe) {
      if (Ee.x < 0 || Ee.x >= n || Ee.y < 0 || Ee.y >= r || (((Ae = a[Ee.y]) == null ? void 0 : Ae[Ee.x]) ?? ".") !== ne) continue;
      const Ve = Ee.y * n + Ee.x;
      Ne[Ve] !== 1 && (Ne[Ve] = 1, Oe.push(Ee));
    }
    for (; Oe.length > 0; ) {
      const Ee = Oe.pop();
      if (!Ee) break;
      const Ve = a[Ee.y];
      if (Ve === void 0 || Ve[Ee.x] !== ne) continue;
      a[Ee.y] = an(Ve, Ee.x, oe), Fe++;
      const Ue = [
        { x: Ee.x - 1, y: Ee.y },
        { x: Ee.x + 1, y: Ee.y },
        { x: Ee.x, y: Ee.y - 1 },
        { x: Ee.x, y: Ee.y + 1 }
      ];
      for (const be of Ue) {
        if (be.x < 0 || be.x >= n || be.y < 0 || be.y >= r) continue;
        const ce = be.y * n + be.x;
        Ne[ce] !== 1 && (((We = a[be.y]) == null ? void 0 : We[be.x]) ?? ".") === ne && (Ne[ce] = 1, Oe.push(be));
      }
    }
    return Fe > 0 && ($(), J(), he()), Fe;
  }, we = (D, H) => {
    var ne;
    const W = Math.floor(D), F = Math.floor(H);
    if (W < 0 || W >= n || F < 0 || F >= r) return;
    if (y === "eyedropper") {
      const xe = ((ne = a[F]) == null ? void 0 : ne[W]) ?? ".";
      xe !== "." && ee(xe);
      return;
    }
    if (y === "fill") {
      ge(W, F);
      return;
    }
    const ie = X(), oe = [{ x: W, y: F }];
    Z(oe, ie) && (j(), K(oe, ie) && ($(), J(), he()));
  }, ve = (D, H, W, F) => {
    const ie = $t(D, H, W, F), oe = X();
    Z(ie, oe) && (j(), K(ie, oe) && ($(), J(), he()));
  }, Ie = (D, H, W, F, ie = !1) => {
    const oe = rn(D, H, W, F, ie), ne = X();
    Z(oe, ne) && (j(), K(oe, ne) && ($(), J(), he()));
  }, ke = () => {
    const D = ".".repeat(n);
    a.every((W) => W === D) || (j(), a = Array.from({ length: r }, () => D), $(), J(), he());
  }, De = (D, H) => {
    const W = it(D, n), F = it(H, r);
    W === n && F === r || (j(), n = W, r = F, a = It(a, n, r), $(), J(), ae(null), he());
  }, z = () => {
    const D = x.pop();
    return D ? (M.push({
      width: n,
      height: r,
      grid: a.slice()
    }), M.length > Lt && M.shift(), n = D.width, r = D.height, a = D.grid.slice(), $(), J(), ae(null), he(), !0) : !1;
  }, N = () => {
    const D = M.pop();
    return D ? (x.push({
      width: n,
      height: r,
      grid: a.slice()
    }), x.length > Lt && x.shift(), n = D.width, r = D.height, a = D.grid.slice(), $(), J(), ae(null), he(), !0) : !1;
  }, B = (D, H) => {
    if (!u) return null;
    const W = u.getBoundingClientRect();
    if (W.width <= 0 || W.height <= 0) return null;
    const F = Math.floor((D - W.left) / W.width * n), ie = Math.floor((H - W.top) / W.height * r);
    return F < 0 || F >= n || ie < 0 || ie >= r ? null : { x: F, y: ie };
  }, G = () => {
    for (const D of c)
      D();
    c.length = 0, R.clear(), u && (u.width = 0, u.height = 0), w && w.parentNode && w.parentNode.removeChild(w), w = null, u = null, d = null, f = null, v = null, h = null, _ = null, s = null, g = null, S = null, C = !1, A = !1, P = null, L = null, I = null;
  };
  return {
    mount: (D) => {
      G();
      const H = e.doc ?? D.ownerDocument;
      k = H;
      const W = H.createElement("div");
      W.className = "mvu-fd-root", w = W;
      const F = H.createElement("div");
      F.className = "mvu-fd-toolbar";
      for (const be of jo) {
        const ce = H.createElement("button");
        ce.type = "button", ce.className = "mvu-ws-btn", ce.setAttribute("data-fd-tool", be.id), ce.textContent = be.label;
        const Je = () => {
          ue(be.id);
        };
        ce.addEventListener("click", Je), c.push(() => ce.removeEventListener("click", Je)), R.set(be.id, ce), F.appendChild(ce);
      }
      h = H.createElement("button"), h.type = "button", h.className = "mvu-ws-btn";
      const ie = () => pe(!p, l);
      h.addEventListener("click", ie), c.push(() => h == null ? void 0 : h.removeEventListener("click", ie)), F.appendChild(h), _ = H.createElement("button"), _.type = "button", _.className = "mvu-ws-btn";
      const oe = () => pe(p, !l);
      _.addEventListener("click", oe), c.push(() => _ == null ? void 0 : _.removeEventListener("click", oe)), F.appendChild(_), s = H.createElement("button"), s.type = "button", s.className = "mvu-ws-btn", s.textContent = "网格";
      const ne = () => me(!b);
      s.addEventListener("click", ne), c.push(() => s == null ? void 0 : s.removeEventListener("click", ne)), F.appendChild(s), g = H.createElement("button"), g.type = "button", g.className = "mvu-ws-btn", g.textContent = "撤销";
      const xe = () => {
        z();
      };
      g.addEventListener("click", xe), c.push(() => g == null ? void 0 : g.removeEventListener("click", xe)), F.appendChild(g), S = H.createElement("button"), S.type = "button", S.className = "mvu-ws-btn", S.textContent = "重做";
      const Oe = () => {
        N();
      };
      S.addEventListener("click", Oe), c.push(() => S == null ? void 0 : S.removeEventListener("click", Oe)), F.appendChild(S);
      const Ne = H.createElement("button");
      Ne.type = "button", Ne.className = "mvu-ws-btn danger", Ne.textContent = "清空";
      const Fe = () => ke();
      Ne.addEventListener("click", Fe), c.push(() => Ne.removeEventListener("click", Fe)), F.appendChild(Ne);
      const je = H.createElement("div");
      je.className = "mvu-fd-board";
      const Ae = H.createElement("canvas");
      Ae.className = "mvu-fd-canvas", u = Ae, d = Ae.getContext("2d"), je.appendChild(Ae), v = H.createElement("div"), v.className = "mvu-fd-probe", f = H.createElement("div"), f.className = "mvu-fd-palette";
      const We = (be) => {
        const ce = B(be.clientX, be.clientY);
        if (ce) {
          if (typeof Ae.setPointerCapture == "function")
            try {
              Ae.setPointerCapture(be.pointerId);
            } catch {
            }
          if (C = !0, A = !1, P = ce, ae(ce), y === "eyedropper")
            we(ce.x, ce.y);
          else if (y === "fill")
            ge(ce.x, ce.y);
          else if (y === "line" || y === "rect")
            L = ce, I = ce, he();
          else {
            const Je = X(), nt = [ce];
            Z(nt, Je) && (j(), A = !0, K(nt, Je) && ($(), J(), he()));
          }
        }
      }, Ee = (be) => {
        const ce = B(be.clientX, be.clientY);
        if (ae(ce), !(!C || !ce)) {
          if (y === "line" || y === "rect") {
            I = ce, he();
            return;
          }
          if (y === "pen" || y === "eraser") {
            const Je = P ?? ce, nt = $t(Je.x, Je.y, ce.x, ce.y);
            P = ce;
            const E = X();
            if (!Z(nt, E)) return;
            A || (j(), A = !0), K(nt, E) && ($(), J(), he());
          }
        }
      }, Ve = (be) => {
        if (C) {
          if ((y === "line" || y === "rect") && L) {
            const ce = B(be.clientX, be.clientY) ?? I ?? L;
            y === "line" ? ve(L.x, L.y, ce.x, ce.y) : Ie(L.x, L.y, ce.x, ce.y, !1);
          }
          C = !1, A = !1, P = null, L = null, I = null, he();
        }
      };
      Ae.addEventListener("pointerdown", We), Ae.addEventListener("pointermove", Ee), Ae.addEventListener("pointerup", Ve), Ae.addEventListener("pointercancel", Ve), c.push(() => {
        Ae.removeEventListener("pointerdown", We), Ae.removeEventListener("pointermove", Ee), Ae.removeEventListener("pointerup", Ve), Ae.removeEventListener("pointercancel", Ve);
      });
      const Ue = H.defaultView;
      Ue && (Ue.addEventListener("pointerup", Ve), c.push(() => Ue.removeEventListener("pointerup", Ve))), W.appendChild(F), W.appendChild(je), W.appendChild(v), W.appendChild(f), D.appendChild(W), J(), te(), ae(null), he();
    },
    getSnapshot: ye,
    getGrid: Te,
    setGrid: Ce,
    setTool: ue,
    setActiveKey: ee,
    setMirror: pe,
    setShowGrid: me,
    applyPoint: we,
    applyLine: ve,
    applyRect: Ie,
    floodFill: ge,
    clear: ke,
    resize: De,
    undo: z,
    redo: N,
    render: he,
    destroy: () => {
      G(), x.length = 0, M.length = 0, k = null;
    }
  };
}
const sr = "2.0.0-studio-paint-ts", sn = Object.freeze([
  { id: "char", label: "角色与1D" },
  { id: "part", label: "部件库" },
  { id: "worldpack", label: "秘宝包" },
  { id: "freedraw", label: "像素画板" },
  { id: "img2rig", label: "参考图转Rig" },
  { id: "subapi", label: "AI画师" },
  { id: "stage", label: "舞台预览" }
]), Go = Object.freeze([
  "none",
  "cq02",
  "px1",
  "selout",
  "rim"
]), Uo = Object.freeze(["GOLD", "RED", "CYAN", "GREEN", "VIOLET"]), _n = Object.freeze({
  k: "#1d1a27",
  s: "#f3c7a4",
  h: "#4e62a8",
  g: "#b84550",
  t: "#d8a84a",
  a: "#58b6d4",
  w: "#f6f2e8"
});
function Mn() {
  const e = Ot.octopath_hd2d;
  if (e) return e;
  const o = Object.values(Ot)[0];
  if (!o)
    throw new Error("BUILTIN_PALETTES is empty");
  return o;
}
function Pt(e) {
  return {
    buildProceduralPalettes: (o, t, n, r, a) => {
      const i = Xn(e, e.GOLD, n, r, a);
      return {
        cqPalette: i.cqPalette,
        mvuPalette: i.mvuPalette
      };
    },
    buildHumanRig: (o, t, n, r, a) => {
      const i = t ?? e, m = n ?? i.GOLD;
      return Bt(o, i, m, r === "RED" || r === "GOLD" || r === "CYAN" || r === "GREEN" || r === "VIOLET" ? r : "GOLD", a);
    }
  };
}
function qo(e = []) {
  const o = /* @__PURE__ */ new Map();
  for (const t of e)
    !t || !t.id || o.set(t.id, {
      id: t.id,
      name: t.name,
      rig: Ge(t.rig),
      toneKey: t.toneKey,
      updatedAt: t.updatedAt
    });
  return {
    listTokens() {
      return Array.from(o.values()).sort((t, n) => n.updatedAt - t.updatedAt).map((t) => ({
        id: t.id,
        name: t.name,
        rig: Ge(t.rig),
        toneKey: t.toneKey,
        updatedAt: t.updatedAt
      }));
    },
    saveToken(t) {
      !t || !t.id || o.set(t.id, {
        id: t.id,
        name: t.name || t.id,
        rig: Ge(t.rig),
        toneKey: t.toneKey,
        updatedAt: Number.isFinite(t.updatedAt) ? t.updatedAt : Date.now()
      });
    },
    removeToken(t) {
      return o.delete(t);
    }
  };
}
function Ko(e = []) {
  const o = /* @__PURE__ */ new Map();
  for (const t of e) {
    const n = Nt(t);
    o.set(n.packId, n);
  }
  return {
    listPacks() {
      return Array.from(o.values()).sort((t, n) => n.updatedAt - t.updatedAt).map((t) => Ge(t));
    },
    savePack(t) {
      const n = Nt(t);
      o.set(n.packId, n);
    },
    removePack(t) {
      return o.delete(t);
    }
  };
}
function ln(e = "中性素体") {
  const o = Mn();
  try {
    const t = Bt(
      {
        headBase: "universal",
        headSlot: "none",
        faceSlot: "smile",
        garbSlot: "neutral",
        backSlot: "none",
        poseState: "stand",
        colorTheme: "NEUTRAL"
      },
      o,
      o.GOLD,
      "GOLD"
    );
    return t.name = e, et(t);
  } catch {
    return et({
      id: "workshop_default_rig",
      name: e,
      stageW: 32,
      stageH: 32,
      outlineMode: "cq02",
      outlineRatio: 0.2,
      palette: {
        s: { hex: "#f3c7a4", name: "skin" },
        h: { hex: "#4e62a8", name: "hair" },
        g: { hex: "#b84550", name: "garb" }
      },
      layers: [
        {
          id: "torso",
          name: "躯干",
          parentId: null,
          x: 10,
          y: 12,
          angle: 0,
          scaleX: 1,
          scaleY: 1,
          pivotX: 0.5,
          pivotY: 0.5,
          flipX: !1,
          flipY: !1,
          opacity: 1,
          visible: !0,
          locked: !1,
          blendMode: "normal",
          skipOutline: !1,
          grid: ["..ssss..", ".ssssss.", ".gggggg.", ".gggggg.", "..gggg..", "..h..h.."]
        }
      ]
    });
  }
}
function _t(e, o = 16, t = 16) {
  const n = Yt(e), r = n.gw > 0 ? n.gw : o, a = n.gh > 0 ? n.gh : t, i = [];
  for (let m = 0; m < a; m++) {
    let y = "";
    for (let p = 0; p < r; p++) {
      const l = e ? Yn(e, m, p) : ".";
      y += l && l.length === 1 ? l : ".";
    }
    i.push(y);
  }
  return i;
}
function cn(e) {
  const o = {};
  for (const [t, n] of Object.entries(e.palette))
    n && typeof n.hex == "string" && n.hex.startsWith("#") && (o[t] = n.hex);
  return Object.keys(o).length > 0 ? o : { ..._n };
}
function dt(e, o, t, n = {}) {
  const r = e.renderToBuffer(o, {
    pixelScale: n.pixelScale ?? 3,
    outlineMode: n.outlineMode ?? o.outlineMode,
    outlineRatio: n.outlineRatio ?? o.outlineRatio,
    timeSec: n.timeSec,
    isolatedLayerId: n.isolatedLayerId
  });
  t.width !== r.width && (t.width = r.width), t.height !== r.height && (t.height = r.height);
  const a = t.getContext("2d");
  if (a) {
    if (a.clearRect(0, 0, r.width, r.height), typeof a.createImageData == "function" && typeof a.putImageData == "function") {
      const i = a.createImageData(r.width, r.height);
      i.data.set(r.data), a.putImageData(i, 0, 0);
      return;
    }
    for (let i = 0; i < r.height; i++)
      for (let m = 0; m < r.width; m++) {
        const y = (i * r.width + m) * 4, p = r.data[y + 3] ?? 0;
        if (p === 0) continue;
        const l = r.data[y] ?? 0, b = r.data[y + 1] ?? 0, x = r.data[y + 2] ?? 0;
        a.fillStyle = `rgba(${l},${b},${x},${(p / 255).toFixed(3)})`, a.fillRect(m, i, 1, 1);
      }
  }
}
function dn(e) {
  return {
    toast(o, t = "info") {
      e(o, t);
    },
    async alert(o, t) {
      e(`${o}: ${t}`, "info");
    },
    async confirm(o, t) {
      return !0;
    },
    async prompt(o, t = "") {
      return t;
    },
    destroy() {
    }
  };
}
function Jo(e = {}) {
  let o = Math.max(4, Math.min(64, Math.round(e.width ?? 16))), t = Math.max(4, Math.min(64, Math.round(e.height ?? 16))), n = { ...e.palette ?? _n }, r = Object.keys(n)[0] ?? "k", a = "pen", i = !1, m = !1, y = !0, p = e.initialGrid ? _t([...e.initialGrid], o, t) : Array.from({ length: t }, () => ".".repeat(o));
  const l = [], b = [];
  let x = null, M = null, k = null;
  const w = [];
  function u() {
    l.push([...p]), l.length > 40 && l.shift(), b.length = 0;
  }
  function d() {
    e.onChange && e.onChange([...p]);
  }
  function f(s, g, S) {
    if (s < 0 || s >= o || g < 0 || g >= t) return;
    const R = p[g];
    if (R === void 0) return;
    const c = S.length > 0 ? S.charAt(0) : ".";
    p[g] = R.slice(0, s) + c + R.slice(s + 1);
  }
  function v(s, g, S) {
    f(s, g, S), i && f(o - 1 - s, g, S), m && f(s, t - 1 - g, S), i && m && f(o - 1 - s, t - 1 - g, S);
  }
  function h() {
    if (!M) return;
    const s = Math.max(4, Math.floor(224 / Math.max(o, t, 1))), g = o * s, S = t * s;
    M.width !== g && (M.width = g), M.height !== S && (M.height = S);
    const R = M.getContext("2d");
    if (R) {
      R.fillStyle = "#14111d", R.fillRect(0, 0, g, S);
      for (let c = 0; c < t; c++) {
        const C = p[c] ?? "";
        for (let A = 0; A < o; A++) {
          const P = C.charAt(A);
          P && P !== "." ? (R.fillStyle = n[P] ?? "#e6b245", R.fillRect(A * s, c * s, s, s)) : y && (R.fillStyle = (A + c) % 2 === 0 ? "#1b1727" : "#221d30", R.fillRect(A * s, c * s, s, s));
        }
      }
      k && (k.textContent = `${o}×${t} · 工具:${a} · 色键:${r}`);
    }
  }
  function _() {
    for (; w.length > 0; ) {
      const s = w.pop();
      s && s();
    }
    if (M && (M.width = 0, M.height = 0, M = null), k = null, x) {
      for (; x.firstChild; ) x.removeChild(x.firstChild);
      x = null;
    }
  }
  return {
    mount(s) {
      _(), x = s;
      const g = e.doc ?? s.ownerDocument;
      if (!g) return;
      const S = g.createElement("div");
      S.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:flex-start;";
      const R = g.createElement("canvas");
      R.style.cssText = "border:1px solid #4a4063;image-rendering:pixelated;background:#14111d;cursor:crosshair;";
      const c = (A) => {
        const P = R.getBoundingClientRect();
        if (P.width <= 0 || P.height <= 0) return;
        const L = Math.floor((A.clientX - P.left) / P.width * o), I = Math.floor((A.clientY - P.top) / P.height * t);
        this.applyPoint(L, I);
      };
      R.addEventListener("click", c), w.push(() => R.removeEventListener("click", c));
      const C = g.createElement("div");
      C.style.cssText = "font-size:12px;color:#b8b0cc;", S.appendChild(R), S.appendChild(C), s.appendChild(S), M = R, k = C, h();
    },
    getSnapshot() {
      return {
        width: o,
        height: t,
        grid: [...p],
        palette: { ...n },
        activeKey: r,
        tool: a,
        mirrorX: i,
        mirrorY: m,
        showGrid: y,
        canUndo: l.length > 0,
        canRedo: b.length > 0
      };
    },
    getGrid() {
      return [...p];
    },
    setGrid(s, g) {
      u();
      const S = Math.max(1, s.length), R = Math.max(1, ...s.map((c) => c.length));
      o = R, t = S, p = _t([...s], R, S), g && Object.keys(g).length > 0 && (n = { ...g }, n[r] || (r = Object.keys(n)[0] ?? "k")), h(), d();
    },
    setTool(s) {
      a = s, h();
    },
    setActiveKey(s) {
      s.length > 0 && (r = s.charAt(0)), h();
    },
    setMirror(s, g) {
      i = s, typeof g == "boolean" && (m = g);
    },
    setShowGrid(s) {
      y = s, h();
    },
    applyPoint(s, g) {
      var R;
      if (s < 0 || s >= o || g < 0 || g >= t) return;
      if (a === "eyedropper") {
        const c = ((R = p[g]) == null ? void 0 : R.charAt(s)) ?? ".";
        c && c !== "." && (r = c), h();
        return;
      }
      if (a === "fill") {
        this.floodFill(s, g, r);
        return;
      }
      u(), v(s, g, a === "eraser" ? "." : r), h(), d();
    },
    applyLine(s, g, S, R) {
      u();
      const c = a === "eraser" ? "." : r;
      let C = Math.round(s), A = Math.round(g);
      const P = Math.round(S), L = Math.round(R), I = Math.abs(P - C), T = Math.abs(L - A), $ = C < P ? 1 : -1, j = A < L ? 1 : -1;
      let O = I - T;
      for (let K = 0; K < 1024 && (v(C, A, c), !(C === P && A === L)); K++) {
        const Z = 2 * O;
        Z > -T && (O -= T, C += $), Z < I && (O += I, A += j);
      }
      h(), d();
    },
    applyRect(s, g, S, R, c = !1) {
      u();
      const C = a === "eraser" ? "." : r, A = Math.max(0, Math.min(Math.round(s), Math.round(S))), P = Math.min(o - 1, Math.max(Math.round(s), Math.round(S))), L = Math.max(0, Math.min(Math.round(g), Math.round(R))), I = Math.min(t - 1, Math.max(Math.round(g), Math.round(R)));
      for (let T = L; T <= I; T++)
        for (let $ = A; $ <= P; $++)
          (c || $ === A || $ === P || T === L || T === I) && v($, T, C);
      h(), d();
    },
    floodFill(s, g, S) {
      var L, I;
      if (s < 0 || s >= o || g < 0 || g >= t) return 0;
      const R = (S ?? r).charAt(0) || ".", c = ((L = p[g]) == null ? void 0 : L.charAt(s)) ?? ".";
      if (c === R) return 0;
      u();
      const C = [[s, g]], A = /* @__PURE__ */ new Set();
      let P = 0;
      for (; C.length > 0; ) {
        const T = C.pop();
        if (!T) break;
        const [$, j] = T;
        if ($ < 0 || $ >= o || j < 0 || j >= t) continue;
        const O = j * o + $;
        A.has(O) || (((I = p[j]) == null ? void 0 : I.charAt($)) ?? ".") === c && (A.add(O), f($, j, R), P++, C.push([$ + 1, j], [$ - 1, j], [$, j + 1], [$, j - 1]));
      }
      return h(), d(), P;
    },
    clear() {
      u(), p = Array.from({ length: t }, () => ".".repeat(o)), h(), d();
    },
    resize(s, g) {
      const S = Math.max(4, Math.min(64, Math.round(s))), R = Math.max(4, Math.min(64, Math.round(g)));
      u();
      const c = [];
      for (let C = 0; C < R; C++) {
        const A = p[C] ?? "";
        let P = "";
        for (let L = 0; L < S; L++)
          P += L < A.length ? A.charAt(L) : ".";
        c.push(P);
      }
      o = S, t = R, p = c, h(), d();
    },
    undo() {
      var g;
      const s = l.pop();
      return s ? (b.push([...p]), p = s, t = p.length, o = ((g = p[0]) == null ? void 0 : g.length) ?? o, h(), d(), !0) : !1;
    },
    redo() {
      var g;
      const s = b.pop();
      return s ? (l.push([...p]), p = s, t = p.length, o = ((g = p[0]) == null ? void 0 : g.length) ?? o, h(), d(), !0) : !1;
    },
    render: h,
    destroy() {
      _(), l.length = 0, b.length = 0;
    }
  };
}
function Qo(e = 24) {
  const o = new Uint8ClampedArray(e * e * 4), t = (n, r, a, i, m, y = 255) => {
    if (n < 0 || n >= e || r < 0 || r >= e) return;
    const p = (r * e + n) * 4;
    o[p] = a, o[p + 1] = i, o[p + 2] = m, o[p + 3] = y;
  };
  for (let n = 3; n <= 10; n++)
    for (let r = 8; r <= 15; r++)
      t(r, n, 243, 199, 164);
  for (let n = 2; n <= 5; n++)
    for (let r = 7; r <= 16; r++)
      t(r, n, 78, 98, 168);
  for (let n = 11; n <= 17; n++)
    for (let r = 8; r <= 15; r++)
      t(r, n, 184, 69, 80);
  for (let n = 18; n <= 21; n++) {
    for (let r = 9; r <= 11; r++) t(r, n, 60, 52, 74);
    for (let r = 13; r <= 15; r++) t(r, n, 60, 52, 74);
  }
  return { data: o, width: e, height: e };
}
function Se(e, o, t, n = "default", r) {
  const a = e.createElement("button");
  a.type = "button", a.textContent = o;
  const i = n === "primary" ? "#4e3e72" : n === "danger" ? "#5e2432" : "#28223a", m = n === "primary" ? "#e6b245" : n === "danger" ? "#e24a53" : "#493f63";
  return a.style.cssText = `padding:5px 10px;border-radius:4px;border:1px solid ${m};background:${i};color:#f7f1e1;font-size:12px;cursor:pointer;line-height:1.2;`, a.addEventListener("click", t), r.push(() => a.removeEventListener("click", t)), a;
}
function xt(e) {
  for (; e.firstChild; )
    e.removeChild(e.firstChild);
}
function Zo(e = {}, o = {}) {
  var Je, nt;
  let t = !1, n = e.initialTab ?? "char", r = e.palette ?? Mn(), a = ln(), i = a.name || "中性素体", m = 0;
  const y = e.worldAdapters ?? $n(), p = e.spriteBank ?? qo(), l = e.worldPackStore ?? Ko(), b = Pn(e.partStorage), x = Hn({ lutCacheSize: 32, frameCacheSize: 96 }), M = On({
    syntaxRuleSlot: Qn(null, { includeAesthetics: !1 }),
    aestheticRuleSlot: "1. CQ二头身3/4朝右非对称张力；2. 色块聚类去锯齿；3. 按材质切换rimStyle；4. 4阶明暗零死黑。",
    isolatedRefSlot: ""
  }), k = { ...Nn };
  let w = "", u = "工坊已就绪", d = "idle", f = !0, v = "", h = null, _ = null, s = Ht[1], g = Xt[0], S = en[0], R = "GOLD", c = "character_token", C = "full_rig", A = "", P = "", L = !1, I = ((Je = l.listPacks()[0]) == null ? void 0 : Je.packId) ?? null, T = null, $ = null, j = dn((E) => {
    u = E;
  }), O = [];
  const K = /* @__PURE__ */ new Set();
  let Z = 0, X = 0, J = /* @__PURE__ */ new Map(), te = /* @__PURE__ */ new Map(), ae = null, he = null, ye = null, Te = null, Ce = null, ue = null, ee = null, pe = null, me = null, ge = null, we = null, ve = null, Ie = null, ke = null;
  const z = (o.createFreeDraw ?? Jo)({
    doc: e.doc,
    width: 16,
    height: 16,
    palette: cn(a),
    initialGrid: _t((nt = a.layers[0]) == null ? void 0 : nt.grid, 16, 16)
  });
  function N(E, Y = "info") {
    u = E, ae && (ae.textContent = E, ae.style.color = Y === "err" ? "#ff9b9b" : Y === "warn" ? "#ffd97d" : Y === "ok" ? "#98f0b8" : "#d6cee8");
  }
  function B() {
    try {
      return w = ao(a).isolatedText, w;
    } catch {
      return w;
    }
  }
  function G() {
    const E = a.layers[m] ?? a.layers[0];
    if (!E) return;
    const Y = _t(E.grid, 16, 16);
    z.setGrid(Y, cn(a));
  }
  function U() {
    const E = a.layers[m];
    if (!E) return;
    const Y = [...z.getGrid()], V = a.layers.map(
      (Q, fe) => fe === m ? { ...Q, grid: Y } : Q
    );
    a = et({ ...a, layers: V }), x.clearCache(), Oe(), N(`已将画板像素写回图层「${E.name || E.id}」`, "ok");
  }
  function se(E) {
    y.unregister(E.packId), E.enabled && (y.register(E.packId, {
      label: E.label,
      items: Object.values(E.items),
      weaponVariants: Object.values(E.weaponVariants),
      vfx: Object.values(E.vfx)
    }), y.enablePack(E.packId));
  }
  function D(E = 0) {
    if (!he || t) return;
    const Y = d === "none" ? a : Gt(a, E, d);
    dt(x, Y, he, {
      pixelScale: 4,
      outlineMode: a.outlineMode,
      outlineRatio: a.outlineRatio,
      timeSec: E
    });
  }
  function H(E) {
    if (!ye || t) return;
    const Y = e.stagePreview;
    if (v.trim().length > 0 && (Y != null && Y.previewTheaterText) && Y.previewTheaterText(ye, v, E) || Y != null && Y.previewRig && Y.previewRig(ye, a, E))
      return;
    const V = E / 1e3, Q = d === "none" ? a : Gt(a, V, d);
    dt(x, Q, ye, {
      pixelScale: 5,
      outlineMode: a.outlineMode,
      outlineRatio: a.outlineRatio,
      timeSec: V
    });
  }
  function W() {
    Z !== 0 && (typeof cancelAnimationFrame == "function" && cancelAnimationFrame(Z), Z = 0);
  }
  function F() {
    if (W(), t || !T || !f || n !== "stage" && n !== "char") return;
    if (typeof requestAnimationFrame != "function") {
      D(0), H(0);
      return;
    }
    X = Date.now();
    const E = () => {
      if (t || !T || !f) {
        Z = 0;
        return;
      }
      const Y = Date.now() - X;
      if (n === "char")
        D(Y / 1e3);
      else if (n === "stage")
        H(Y);
      else {
        Z = 0;
        return;
      }
      Z = requestAnimationFrame(E);
    };
    Z = requestAnimationFrame(E);
  }
  function ie() {
    if (!ue || !T) return;
    const E = e.doc ?? T.ownerDocument;
    if (!E) return;
    xt(ue);
    const Y = p.listTokens();
    if (Y.length === 0) {
      const V = E.createElement("div");
      V.textContent = "立绘库暂无记录，可点击上方按钮保存当前角色。", V.style.cssText = "font-size:12px;color:#8c83a3;", ue.appendChild(V);
      return;
    }
    for (const V of Y) {
      const Q = E.createElement("div");
      Q.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;";
      const fe = E.createElement("span");
      fe.textContent = `${V.name} (${V.rig.layers.length}层 · ${V.rig.stageW}×${V.rig.stageH})`, fe.style.cssText = "font-size:12px;color:#f7f1e1;";
      const q = E.createElement("div");
      q.style.cssText = "display:flex;gap:6px;", q.appendChild(
        Se(
          E,
          "载入",
          () => {
            ce.setCurrentRig(V.rig, V.name), N(`已载入立绘「${V.name}」`, "ok");
          },
          "primary",
          O
        )
      ), q.appendChild(
        Se(
          E,
          "删除",
          () => {
            p.removeToken(V.id), ie(), N(`已移除立绘「${V.name}」`, "info");
          },
          "danger",
          O
        )
      ), Q.appendChild(fe), Q.appendChild(q), ue.appendChild(Q);
    }
  }
  function oe() {
    if (!ee || !T) return;
    const E = e.doc ?? T.ownerDocument;
    if (!E) return;
    xt(ee);
    const Y = b.listParts();
    if (Y.length === 0) {
      const V = E.createElement("div");
      V.textContent = "部件库为空，可点击「拆入当前角色图层」收集可复用部件。", V.style.cssText = "font-size:12px;color:#8c83a3;", ee.appendChild(V);
      return;
    }
    for (const V of Y) {
      const Q = E.createElement("div");
      Q.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;";
      const fe = Yt(V.grid), q = E.createElement("span");
      q.textContent = `[${b.SLOT_LABELS[V.slot]}] ${V.name} (${fe.gw}×${fe.gh})`, q.style.cssText = "font-size:12px;color:#f7f1e1;";
      const re = Se(
        E,
        "删除",
        () => {
          b.removePart(V.id), oe(), N(`已删除部件「${V.name}」`, "info");
        },
        "danger",
        O
      );
      Q.appendChild(q), Q.appendChild(re), ee.appendChild(Q);
    }
  }
  function ne() {
    if (!pe || !T) return;
    const E = e.doc ?? T.ownerDocument;
    if (!E) return;
    xt(pe);
    const Y = E.createElement("div");
    Y.textContent = `已启用世界观适配器 · 道具:${y.getActiveItems().length} · 武器:${y.getActiveWeaponVariants().length} · 特效:${y.getActiveVfx().length}`, Y.style.cssText = "font-size:12px;color:#e6b245;margin-bottom:6px;", pe.appendChild(Y);
    const V = E.createElement("div");
    V.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;";
    const Q = new Set(y.getEnabledPackIds());
    for (const q of y.list()) {
      const re = Q.has(q.id);
      V.appendChild(
        Se(
          E,
          `${re ? "✓ " : ""}${q.label}`,
          () => {
            y.togglePack(q.id), ne();
          },
          re ? "primary" : "default",
          O
        )
      );
    }
    pe.appendChild(V);
    const fe = l.listPacks();
    if (!I && fe[0] && (I = fe[0].packId), fe.length === 0) {
      const q = E.createElement("div");
      q.textContent = "暂无自定义秘宝包，可点击「+ 新建秘宝包」。", q.style.cssText = "font-size:12px;color:#8c83a3;", pe.appendChild(q);
      return;
    }
    for (const q of fe) {
      const re = E.createElement("div");
      re.style.cssText = "display:flex;flex-direction:column;gap:6px;padding:8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;margin-bottom:6px;";
      const Re = E.createElement("div");
      Re.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;";
      const Ye = E.createElement("span"), _e = Object.keys(q.items).length, Le = Object.keys(q.weaponVariants).length, He = Object.keys(q.vfx).length;
      Ye.textContent = `${q.label} · 道具${_e} / 武器${Le} / 特效${He}`, Ye.style.cssText = "font-size:12px;color:#f7f1e1;font-weight:600;";
      const Xe = E.createElement("div");
      Xe.style.cssText = "display:flex;gap:6px;", Xe.appendChild(
        Se(
          E,
          q.enabled ? "已启用" : "已停用",
          () => {
            const Be = {
              ...q,
              enabled: !q.enabled,
              updatedAt: Date.now()
            };
            l.savePack(Be), se(Be), ne();
          },
          q.enabled ? "primary" : "default",
          O
        )
      ), Xe.appendChild(
        Se(
          E,
          "存入当前Rig为武器",
          () => {
            const Be = `wep_${Date.now().toString(36)}`, le = {
              id: Be,
              label: i,
              name: i,
              matchRegex: i,
              toneKey: R,
              rig: Ge(a),
              parentWeaponKey: "blade_sword",
              motionPreset: "melee_sweep",
              autoRoute: !0
            }, de = {
              ...q,
              updatedAt: Date.now(),
              weaponVariants: {
                ...q.weaponVariants,
                [Be]: le
              }
            };
            l.savePack(de), se(de), ne(), N(`已将「${i}」存入秘宝包「${q.label}」`, "ok");
          },
          "default",
          O
        )
      ), Xe.appendChild(
        Se(
          E,
          "删除",
          () => {
            l.removePack(q.packId), y.unregister(q.packId), I === q.packId && (I = null), ne(), N(`已删除秘宝包「${q.label}」`, "info");
          },
          "danger",
          O
        )
      ), Re.appendChild(Ye), Re.appendChild(Xe), re.appendChild(Re), pe.appendChild(re);
    }
  }
  function xe() {
    if (!me || !T) return;
    const E = e.doc ?? T.ownerDocument;
    E && (xt(me), a.layers.forEach((Y, V) => {
      const Q = E.createElement("option");
      Q.value = String(V);
      const fe = Yt(Y.grid);
      Q.textContent = `${V + 1}. ${Y.name || Y.id} (${fe.gw}×${fe.gh})`, V === m && (Q.selected = !0), me == null || me.appendChild(Q);
    }));
  }
  function Oe() {
    m >= a.layers.length && (m = Math.max(0, a.layers.length - 1));
    const E = B();
    Te && (Te.value = E), Ce && (Ce.textContent = `${i} · ${a.stageW}×${a.stageH} · ${a.layers.length} 图层 · 描边:${a.outlineMode}`), D(0), H(0), ie(), oe(), ne(), xe();
  }
  function Ne() {
    for (const [E, Y] of J.entries()) {
      const V = E === n;
      Y.style.background = V ? "#4e3e72" : "#221c33", Y.style.borderColor = V ? "#e6b245" : "#3f3659", Y.style.color = V ? "#fff4c4" : "#c7bedb", Y.setAttribute("aria-selected", V ? "true" : "false");
    }
    for (const [E, Y] of te.entries())
      Y.style.display = E === n ? "flex" : "none";
    n === "freedraw" ? (G(), z.render()) : n === "part" ? oe() : n === "worldpack" && ne(), F();
  }
  function Fe(E) {
    const Y = E.createElement("div");
    Y.style.cssText = "display:flex;flex-direction:column;gap:10px;";
    const V = E.createElement("div");
    V.style.cssText = "display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;";
    const Q = E.createElement("canvas");
    Q.style.cssText = "width:128px;height:128px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;", K.add(Q), he = Q;
    const fe = E.createElement("div");
    fe.style.cssText = "display:flex;flex-direction:column;gap:6px;flex:1;min-width:200px;";
    const q = E.createElement("div");
    q.style.cssText = "font-size:12px;color:#e6b245;font-weight:600;", Ce = q, fe.appendChild(q);
    const re = E.createElement("div");
    re.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
    const Re = (le, de, Me) => {
      const $e = E.createElement("select");
      $e.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
      for (const qe of le) {
        const Qe = E.createElement("option");
        Qe.value = qe, Qe.textContent = qe, qe === de && (Qe.selected = !0), $e.appendChild(Qe);
      }
      const Pe = () => {
        const qe = le.find((Qe) => Qe === $e.value);
        qe && Me(qe);
      };
      return $e.addEventListener("change", Pe), O.push(() => $e.removeEventListener("change", Pe)), $e;
    };
    re.appendChild(
      Re(Ht, s, (le) => {
        s = le;
      })
    ), re.appendChild(
      Re(Xt, g, (le) => {
        g = le;
      })
    ), re.appendChild(
      Re(en, S, (le) => {
        S = le;
      })
    ), re.appendChild(
      Re(Uo, R, (le) => {
        R = le;
      })
    ), re.appendChild(
      Se(
        E,
        "编译角色素体",
        () => {
          try {
            const le = Pt(r), de = Ro(
              {
                name: i,
                slots: {
                  headBase: s,
                  faceSlot: g,
                  poseState: S,
                  garbSlot: "neutral",
                  hairSlot: "none",
                  headSlot: "none",
                  backSlot: "none",
                  handSlot: "none",
                  colorTheme: R
                }
              },
              null,
              {
                palette: r,
                rigLib: {
                  buildHumanRig: (Me, $e, Pe, qe) => Bt(Me, $e, Pe, qe)
                },
                semanticCodec: {
                  decompileIsolatedTextToRig: (Me) => Et({ ...Me }, null, { rigLib: le })
                }
              }
            );
            ce.setCurrentRig(de.rig, de.blueprint.name || i), N(`已编译角色蓝图 (${s}/${g}/${S})`, "ok");
          } catch (le) {
            const de = le instanceof Error ? le.message : String(le);
            N(`蓝图编译失败: ${de}`, "err");
          }
        },
        "primary",
        O
      )
    ), fe.appendChild(re);
    const Ye = E.createElement("div");
    Ye.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;", Ye.appendChild(
      Re(Go, a.outlineMode, (le) => {
        a = et({ ...a, outlineMode: le }), x.clearCache(), Oe();
      })
    ), Ye.appendChild(
      Se(
        E,
        "存入立绘库",
        () => {
          const le = ce.saveCurrentToSpriteBank(i);
          N(`已保存「${le.name}」到立绘库`, "ok");
        },
        "primary",
        O
      )
    ), Ye.appendChild(
      Se(
        E,
        "重置素体",
        () => {
          ce.setCurrentRig(ln("中性素体"), "中性素体"), N("已重置为默认中性素体", "info");
        },
        "default",
        O
      )
    ), fe.appendChild(Ye), V.appendChild(Q), V.appendChild(fe), Y.appendChild(V);
    const _e = E.createElement("div");
    _e.textContent = "1D 语义编解码编辑器（支持导出、手动编辑、导入卡片/Rig 文本）", _e.style.cssText = "font-size:12px;color:#b8b0cc;", Y.appendChild(_e);
    const Le = E.createElement("textarea");
    Le.rows = 6, Le.style.cssText = "width:100%;box-sizing:border-box;padding:6px;border-radius:4px;border:1px solid #493f63;background:#14111d;color:#f7f1e1;font-family:monospace;font-size:12px;resize:vertical;", Te = Le, Y.appendChild(Le);
    const He = E.createElement("div");
    He.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;", He.appendChild(
      Se(
        E,
        "刷新导出 1D",
        () => {
          Le.value = ce.exportSemantic1D(), N(`已导出 1D 语义文本 (${Le.value.length} 字符)`, "ok");
        },
        "default",
        O
      )
    ), He.appendChild(
      Se(
        E,
        "应用导入 1D",
        () => {
          const le = ce.importSemantic1D(Le.value);
          le.ok ? N("已成功反编译并应用 1D 语义数据", "ok") : N(`导入失败: ${le.error ?? "格式错误"}`, "err");
        },
        "primary",
        O
      )
    ), He.appendChild(
      Se(
        E,
        "解析角色卡/JSON",
        () => {
          try {
            const le = Bn(Le.value);
            le.customRig ? (ce.setCurrentRig(le.customRig, le.parsed.coreName), N(`已导入角色「${le.parsed.coreName}」`, "ok")) : (i = le.parsed.coreName || i, Oe(), N(`已解析角色名「${i}」`, "ok"));
          } catch (le) {
            const de = le instanceof Error ? le.message : String(le);
            N(`解析失败: ${de}`, "err");
          }
        },
        "default",
        O
      )
    ), Y.appendChild(He);
    const Xe = E.createElement("div");
    Xe.textContent = "已封存立绘库", Xe.style.cssText = "font-size:12px;color:#e6b245;font-weight:600;margin-top:4px;", Y.appendChild(Xe);
    const Be = E.createElement("div");
    return Be.style.cssText = "display:flex;flex-direction:column;gap:6px;", ue = Be, Y.appendChild(Be), Y;
  }
  function je(E) {
    const Y = E.createElement("div");
    Y.style.cssText = "display:flex;flex-direction:column;gap:8px;";
    const V = E.createElement("div");
    V.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;", V.appendChild(
      Se(
        E,
        "拆入当前角色图层",
        () => {
          const fe = b.inspectSplittableRig(a, i);
          if (!fe.splittable) {
            N(`无法拆分: ${fe.reason}`, "warn");
            return;
          }
          const q = b.importRigLayersAsParts(a, i);
          oe(), N(`已拆入 ${q.length} 个部件到部件库`, "ok");
        },
        "primary",
        O
      )
    ), V.appendChild(
      Se(
        E,
        "切换仅用自定义部件",
        () => {
          const fe = !b.isBuiltinDisabled();
          b.setBuiltinDisabled(fe), N(fe ? "已开启：仅使用自定义部件" : "已恢复：包含内置基础部件", "info");
        },
        "default",
        O
      )
    ), V.appendChild(
      Se(
        E,
        "清空部件库",
        () => {
          b.resetToDefault(), oe(), N("已清空自定义部件库", "info");
        },
        "danger",
        O
      )
    ), Y.appendChild(V);
    const Q = E.createElement("div");
    return Q.style.cssText = "display:flex;flex-direction:column;gap:6px;", ee = Q, Y.appendChild(Q), Y;
  }
  function Ae(E) {
    const Y = E.createElement("div");
    Y.style.cssText = "display:flex;flex-direction:column;gap:8px;";
    const V = E.createElement("div");
    V.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;", V.appendChild(
      Se(
        E,
        "+ 新建秘宝包",
        async () => {
          const q = (await j.prompt("新建世界观秘宝包", "自定义世界观秘宝包") ?? "").trim() || `秘宝包_${Date.now().toString(36).slice(-4)}`, re = Nt({
            schema: "MVU_WORLD_PACK_V2",
            packId: `pack_${Date.now().toString(36)}`,
            label: q,
            description: "工坊创建的自定义秘宝包",
            enabled: !0,
            updatedAt: Date.now(),
            items: {},
            weaponVariants: {},
            vfx: {}
          });
          l.savePack(re), se(re), I = re.packId, ne(), N(`已新建秘宝包「${re.label}」`, "ok");
        },
        "primary",
        O
      )
    ), Y.appendChild(V);
    const Q = E.createElement("div");
    return Q.style.cssText = "display:flex;flex-direction:column;gap:6px;", pe = Q, Y.appendChild(Q), Y;
  }
  function We(E) {
    const Y = E.createElement("div");
    Y.style.cssText = "display:flex;flex-direction:column;gap:8px;";
    const V = E.createElement("div");
    V.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
    const Q = E.createElement("select");
    Q.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    const fe = () => {
      const re = Number(Q.value);
      Number.isInteger(re) && re >= 0 && re < a.layers.length && (m = re, G());
    };
    Q.addEventListener("change", fe), O.push(() => Q.removeEventListener("change", fe)), me = Q, V.appendChild(Q), V.appendChild(
      Se(E, "载入当前图层", () => G(), "default", O)
    ), V.appendChild(
      Se(E, "写回当前图层", () => U(), "primary", O)
    ), V.appendChild(
      Se(
        E,
        "撤销",
        () => {
          z.undo();
        },
        "default",
        O
      )
    ), V.appendChild(
      Se(
        E,
        "重做",
        () => {
          z.redo();
        },
        "default",
        O
      )
    ), Y.appendChild(V);
    const q = E.createElement("div");
    return q.style.cssText = "padding:8px;border:1px solid #3c3354;border-radius:4px;background:#161222;", Y.appendChild(q), z.mount(q), Y;
  }
  function Ee(E) {
    const Y = E.createElement("div");
    Y.style.cssText = "display:flex;flex-direction:column;gap:8px;";
    let V = "auto", Q = "auto", fe = "semantic_cq";
    const q = E.createElement("div");
    q.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
    const re = E.createElement("input");
    re.type = "file", re.accept = "image/*", re.style.cssText = "font-size:12px;color:#f7f1e1;";
    const Re = (le, de, Me, $e) => {
      const Pe = Oo(le, de, Me, {
        gridSize: V,
        maxColors: Q,
        splitMode: fe,
        name: $e
      });
      h = Pe.rig, ge && dt(x, Pe.rig, ge, { pixelScale: 3 }), we && (we.textContent = `${Pe.stats.logicalW}×${Pe.stats.logicalH} · ${Pe.stats.colorCount}色 · ${Pe.stats.layerCount}图层 (${Pe.stats.splitMode})`), N(`已完成图像量化拆分 (${Pe.stats.layerCount} 层)`, "ok");
    }, Ye = () => {
      var Me;
      const le = (Me = re.files) == null ? void 0 : Me[0];
      if (!le) return;
      const de = new FileReader();
      de.onload = () => {
        const $e = E.createElement("img");
        $e.onload = () => {
          const Pe = E.createElement("canvas"), qe = Math.max(1, $e.naturalWidth || $e.width || 32), Qe = Math.max(1, $e.naturalHeight || $e.height || 32);
          Pe.width = qe, Pe.height = Qe;
          const St = Pe.getContext("2d");
          if (St) {
            St.drawImage($e, 0, 0, qe, Qe);
            const Cn = St.getImageData(0, 0, qe, Qe).data;
            Re(Cn, qe, Qe, le.name.replace(/\.[^.]+$/, "") || "参考图");
          }
          Pe.width = 0, Pe.height = 0;
        }, $e.src = String(de.result ?? "");
      }, de.readAsDataURL(le);
    };
    re.addEventListener("change", Ye), O.push(() => re.removeEventListener("change", Ye));
    const _e = E.createElement("select");
    _e.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    const Le = ["semantic_cq", "skeletal_3", "single"];
    for (const le of Le) {
      const de = E.createElement("option");
      de.value = le, de.textContent = le, _e.appendChild(de);
    }
    const He = () => {
      const le = Le.find((de) => de === _e.value);
      le && (fe = le);
    };
    _e.addEventListener("change", He), O.push(() => _e.removeEventListener("change", He)), q.appendChild(re), q.appendChild(_e), q.appendChild(
      Se(
        E,
        "样例像素图测试",
        () => {
          const le = Qo(24);
          Re(le.data, le.width, le.height, "样例参考图");
        },
        "default",
        O
      )
    ), q.appendChild(
      Se(
        E,
        "应用到舞台",
        () => {
          if (!h) {
            N("请先上传参考图或运行样例测试", "warn");
            return;
          }
          ce.setCurrentRig(h, h.name), N(`已将「${h.name}」设为当前角色`, "ok");
        },
        "primary",
        O
      )
    ), Y.appendChild(q);
    const Xe = E.createElement("canvas");
    Xe.style.cssText = "width:120px;height:120px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;", K.add(Xe), ge = Xe, Y.appendChild(Xe);
    const Be = E.createElement("div");
    return Be.textContent = "等待上传参考图或运行样例像素图量化。", Be.style.cssText = "font-size:12px;color:#b8b0cc;", we = Be, Y.appendChild(Be), Y;
  }
  function Ve(E) {
    const Y = E.createElement("div");
    Y.style.cssText = "display:flex;flex-direction:column;gap:8px;";
    const V = E.createElement("div");
    V.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
    const Q = E.createElement("select");
    Q.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    const fe = ["character_token", "world_pack_asset"];
    for (const de of fe) {
      const Me = E.createElement("option");
      Me.value = de, Me.textContent = de === "character_token" ? "角色立绘" : "世界观秘宝资产", Q.appendChild(Me);
    }
    const q = () => {
      const de = fe.find((Me) => Me === Q.value);
      de && (c = de);
    };
    Q.addEventListener("change", q), O.push(() => Q.removeEventListener("change", q));
    const re = E.createElement("select");
    re.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    const Re = [
      "full_rig",
      "part_patch",
      "weaponVariants",
      "items",
      "vfx"
    ];
    for (const de of Re) {
      const Me = E.createElement("option");
      Me.value = de, Me.textContent = de, re.appendChild(Me);
    }
    const Ye = () => {
      const de = Re.find((Me) => Me === re.value);
      de && (C = de);
    };
    re.addEventListener("change", Ye), O.push(() => re.removeEventListener("change", Ye)), V.appendChild(Q), V.appendChild(re), Y.appendChild(V);
    const _e = E.createElement("textarea");
    _e.rows = 3, _e.placeholder = "描述要绘制的角色或道具外观（例如：银发披风女骑士）", _e.style.cssText = "width:100%;box-sizing:border-box;padding:6px;border-radius:4px;border:1px solid #493f63;background:#14111d;color:#f7f1e1;font-size:12px;";
    const Le = () => {
      A = _e.value;
    };
    _e.addEventListener("input", Le), O.push(() => _e.removeEventListener("input", Le)), Y.appendChild(_e);
    const He = E.createElement("div");
    He.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;", He.appendChild(
      Se(
        E,
        "离线 Mock 验算",
        () => {
          const de = ce.runMockAiPaint(A || "旅人素体");
          de.ok && de.rig ? (_ = de.rig, ve && dt(x, de.rig, ve, { pixelScale: 3 }), Ie && (Ie.textContent = de.message), N(de.message, "ok")) : (Ie && (Ie.textContent = de.message), N(de.message, "err"));
        },
        "primary",
        O
      )
    ), He.appendChild(
      Se(
        E,
        "调用 AI 画师",
        async () => {
          if (!L) {
            if (!e.painterFetcher) {
              N(
                "未注入 painterFetcher，请使用「离线 Mock 验算」或在宿主层配置副通道",
                "warn"
              );
              return;
            }
            L = !0, N("正在请求 AI 画师生成像素结构...", "info");
            try {
              const de = Vt({
                creationMode: c,
                subMode: C,
                prompt: A || "像素角色",
                extraPrompt: P,
                baseRig: C === "part_patch" ? a : null,
                reservedSlots: M.get()
              }), Me = await e.painterFetcher.callLlm(k, de), $e = jt(Me, {
                creationMode: c,
                subMode: C,
                baseRig: C === "part_patch" ? a : null
              });
              _ = $e.rig, ve && dt(x, $e.rig, ve, { pixelScale: 3 });
              const Pe = `AI 生成完成: ${$e.rig.name} (${$e.rig.layers.length}层)`;
              Ie && (Ie.textContent = Pe), N(Pe, "ok");
            } catch (de) {
              const Me = de instanceof Error ? de.message : String(de);
              Ie && (Ie.textContent = `AI 调用失败: ${Me}`), N(`AI 调用失败: ${Me}`, "err");
            } finally {
              L = !1;
            }
          }
        },
        "default",
        O
      )
    ), He.appendChild(
      Se(
        E,
        "预览 Prompt",
        () => {
          if (!ke) return;
          if (ke.style.display !== "none") {
            ke.style.display = "none";
            return;
          }
          const Me = M.get(), $e = c === "character_token" && C === "full_rig" ? _o(A || "创作像素角色", {
            aestheticRuleText: Me.aestheticRuleSlot,
            isolatedRefText: Me.isolatedRefSlot,
            extraPrompt: P
          }) : Vt({
            creationMode: c,
            subMode: C,
            prompt: A || "像素资产",
            extraPrompt: P,
            baseRig: C === "part_patch" ? a : null,
            reservedSlots: Me
          });
          ke.textContent = $e.map((Pe) => `[${Pe.role}]
${Pe.content}`).join(`

`), ke.style.display = "block";
        },
        "default",
        O
      )
    ), He.appendChild(
      Se(
        E,
        "应用为当前角色",
        () => {
          if (!_) {
            N("请先执行一次 Mock 或 AI 生成", "warn");
            return;
          }
          ce.setCurrentRig(_, _.name), N(`已应用「${_.name}」为当前角色`, "ok");
        },
        "primary",
        O
      )
    ), Y.appendChild(He);
    const Xe = E.createElement("canvas");
    Xe.style.cssText = "width:120px;height:120px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;", K.add(Xe), ve = Xe, Y.appendChild(Xe);
    const Be = E.createElement("div");
    Be.textContent = "等待生成预览（配置仅保留在内存中，不落盘任何密钥）。", Be.style.cssText = "font-size:12px;color:#b8b0cc;", Ie = Be, Y.appendChild(Be);
    const le = E.createElement("pre");
    return le.style.cssText = "display:none;max-height:180px;overflow:auto;padding:8px;border:1px solid #3c3354;background:#120f1a;color:#c7bedb;font-size:11px;white-space:pre-wrap;margin:0;", ke = le, Y.appendChild(le), Y;
  }
  function Ue(E) {
    const Y = E.createElement("div");
    Y.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:flex-start;";
    const V = E.createElement("canvas");
    V.style.cssText = "width:220px;height:220px;image-rendering:pixelated;border:1px solid #e6b245;background:#14111d;border-radius:4px;", K.add(V), ye = V, Y.appendChild(V);
    const Q = E.createElement("div");
    Q.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
    const fe = ["idle", "float", "none"], q = E.createElement("select");
    q.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    for (const _e of fe) {
      const Le = E.createElement("option");
      Le.value = _e, Le.textContent = `姿态:${_e}`, _e === d && (Le.selected = !0), q.appendChild(Le);
    }
    const re = () => {
      const _e = fe.find((Le) => Le === q.value);
      _e && (d = _e, H(0));
    };
    q.addEventListener("change", re), O.push(() => q.removeEventListener("change", re)), Q.appendChild(q), Q.appendChild(
      Se(
        E,
        "播放/暂停",
        () => {
          f = !f, f ? F() : W(), N(f ? "舞台动画播放中" : "舞台动画已暂停", "info");
        },
        "primary",
        O
      )
    ), Q.appendChild(
      Se(
        E,
        "重播",
        () => {
          X = Date.now(), f = !0, F();
        },
        "default",
        O
      )
    ), Y.appendChild(Q);
    const Re = E.createElement("input");
    Re.type = "text", Re.placeholder = "可选：输入演出文本供宿主 stagePreview.previewTheaterText 预览", Re.style.cssText = "width:100%;max-width:420px;box-sizing:border-box;padding:5px 8px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    const Ye = () => {
      v = Re.value, H(0);
    };
    return Re.addEventListener("input", Ye), O.push(() => Re.removeEventListener("input", Ye)), Y.appendChild(Re), Y;
  }
  function be() {
    for (W(); O.length > 0; ) {
      const E = O.pop();
      E && E();
    }
    z.destroy(), j.destroy();
    for (const E of K)
      E.width = 0, E.height = 0;
    K.clear(), $ && ($.destroy && $.destroy(), $.root.parentNode && $.root.parentNode.removeChild($.root), $ = null), J.clear(), te.clear(), ae = null, he = null, ye = null, Te = null, Ce = null, ue = null, ee = null, pe = null, me = null, ge = null, we = null, ve = null, Ie = null, ke = null, T = null;
  }
  for (const E of l.listPacks())
    se(E);
  B();
  const ce = {
    mount(E) {
      if (t)
        throw new Error("WorkshopShellController has been disposed");
      be();
      const Y = e.doc ?? E.ownerDocument;
      if (!Y)
        throw new Error("WorkshopShell requires a valid DOM Document");
      if (T = E, o.createLayout)
        $ = o.createLayout(Y, {
          title: "MVU 像素工坊",
          onClose: e.onClose
        });
      else {
        const q = Y.createElement("div");
        q.style.cssText = "display:flex;flex-direction:column;gap:8px;padding:12px;background:#181425;color:#f7f1e1;font-family:sans-serif;border:1px solid #3c3354;border-radius:6px;";
        const re = Y.createElement("div");
        re.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;";
        const Re = Y.createElement("div");
        Re.textContent = "MVU 像素工坊", Re.style.cssText = "font-size:14px;font-weight:700;color:#e6b245;", re.appendChild(Re), e.onClose && re.appendChild(
          Se(Y, "关闭", () => {
            var He;
            return (He = e.onClose) == null ? void 0 : He.call(e);
          }, "default", O)
        );
        const Ye = Y.createElement("div");
        Ye.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
        const _e = Y.createElement("div");
        _e.style.cssText = "display:flex;flex-direction:column;gap:10px;";
        const Le = Y.createElement("div");
        Le.style.cssText = "font-size:12px;color:#b8b0cc;padding-top:4px;border-top:1px solid #2c2540;", Le.textContent = u, q.appendChild(re), q.appendChild(Ye), q.appendChild(_e), q.appendChild(Le), $ = { root: q, tabsHost: Ye, bodyHost: _e, statusEl: Le };
      }
      E.appendChild($.root), ae = $.statusEl ?? null, j = o.createDialog ? o.createDialog(Y, $.root) : dn(N);
      const V = $.tabsHost ?? $.root, Q = $.bodyHost ?? $.root;
      for (const q of sn) {
        const re = Se(
          Y,
          q.label,
          () => ce.setActiveTab(q.id),
          "default",
          O
        );
        re.setAttribute("data-workshop-tab", q.id), J.set(q.id, re), V.appendChild(re);
      }
      const fe = {
        char: Fe(Y),
        part: je(Y),
        worldpack: Ae(Y),
        freedraw: We(Y),
        img2rig: Ee(Y),
        subapi: Ve(Y),
        stage: Ue(Y)
      };
      for (const q of sn) {
        const re = fe[q.id];
        re.setAttribute("data-workshop-panel", q.id), te.set(q.id, re), Q.appendChild(re);
      }
      return Oe(), Ne(), () => {
        be();
      };
    },
    getStateSummary() {
      return {
        activeTab: n,
        activeRigName: i,
        activeLayerIndex: m,
        layerCount: a.layers.length,
        spriteTokenCount: p.listTokens().length,
        worldPackCount: l.listPacks().length,
        semantic1DLength: w.length
      };
    },
    setActiveTab(E) {
      n = E, Ne();
    },
    getCurrentRig() {
      return Ge(a);
    },
    setCurrentRig(E, Y) {
      const V = et(Ge(E));
      typeof Y == "string" && Y.trim().length > 0 && (V.name = Y.trim()), a = V, i = a.name || i, m = 0, x.clearCache(), Oe(), n === "freedraw" && G();
    },
    exportSemantic1D() {
      return B();
    },
    importSemantic1D(E) {
      const Y = String(E || "").trim();
      if (!Y)
        return { ok: !1, error: "1D 语义文本为空" };
      try {
        const V = Pt(r), Q = Et(Y, null, { rigLib: V });
        Jt(Q.rig, { autoFix: !0 });
        const fe = hn(Q.rig);
        return fe.ok ? (ce.setCurrentRig(Q.rig, Q.rig.name), { ok: !0 }) : { ok: !1, error: fe.errors.join("; ") || "Rig 校验失败" };
      } catch (V) {
        return { ok: !1, error: V instanceof Error ? V.message : String(V) };
      }
    },
    saveCurrentToSpriteBank(E) {
      const Y = (E ?? i).trim() || "未命名角色", Q = {
        id: `sprite_${Y}_${Date.now().toString(36)}`,
        name: Y,
        rig: Ge(a),
        toneKey: R,
        updatedAt: Date.now()
      };
      return p.saveToken(Q), ie(), Q;
    },
    runMockAiPaint(E) {
      const Y = String(E || "").trim() || "像素旅人";
      try {
        if (c === "character_token" && C === "full_rig") {
          const fe = Mo(Y, M.get().isolatedRefSlot), q = Pt(r), re = Et(fe, null, { rigLib: q }), Re = Jt(re.rig, { autoFix: !0 });
          return _ = re.rig, {
            ok: !0,
            rig: Ge(re.rig),
            message: `离线 Mock 验算成功: ${re.rig.name} (${re.rig.layers.length}层 · ${Re.summary})`
          };
        }
        const V = Dn(Y, c, C), Q = jt(V, {
          creationMode: c,
          subMode: C,
          baseRig: C === "part_patch" ? a : null
        });
        if (_ = Q.rig, "assetType" in Q && "entry" in Q) {
          const fe = Q.assetType;
          return {
            ok: !0,
            rig: Ge(Q.rig),
            message: `离线 Mock 秘宝资产验算成功 (${fe}): ${Q.entry.label}`
          };
        }
        return {
          ok: !0,
          rig: Ge(Q.rig),
          message: `离线 Mock 验算成功: ${Q.rig.name} (${Q.rig.layers.length}层)`
        };
      } catch (V) {
        return { ok: !1, message: `离线 Mock 验算失败: ${V instanceof Error ? V.message : String(V)}` };
      }
    },
    getFreeDraw() {
      return z;
    },
    dispose() {
      t || (t = !0, be(), x.dispose());
    }
  };
  return ce;
}
const er = "view-studio-paint", tr = "studio-paint";
function nr() {
  return {
    createLayout: (e, o) => {
      const t = Bo(e, {
        title: o == null ? void 0 : o.title,
        embedded: !0,
        showCloseButton: !!(o != null && o.onClose),
        onClose: o == null ? void 0 : o.onClose
      });
      return {
        root: t.root,
        tabsHost: t.tabBar,
        bodyHost: t.workspaceSlot,
        statusEl: t.statusBar,
        destroy: t.destroy
      };
    },
    createDialog: (e, o) => vn(e, o ?? e.body),
    createFreeDraw: (e) => Vo(e)
  };
}
function Sn(e = {}) {
  return Zo(e, nr());
}
async function ir(e = {}) {
  return Sn(e);
}
function lr(e = {}) {
  let o = null, t = null;
  const n = () => {
    t && (t(), t = null), o && (o.dispose(), o = null);
  }, r = (a, i) => {
    n();
    const m = a, y = m.ownerDocument, p = e.controller ?? Sn({
      ...e,
      doc: y
    });
    e.controller || (o = p);
    const l = p.mount(m), b = i.subscribe(() => {
    }), x = () => {
      b(), l();
    };
    return t = x, x;
  };
  return {
    id: e.viewId ?? er,
    pluginId: e.pluginId ?? tr,
    slot: e.slot ?? "drawer_tab",
    title: e.title ?? "1D 像素工坊",
    socketVersion: Wn,
    mount: r,
    unmount: n
  };
}
export {
  tn as DEFAULT_FREEDRAW_PALETTE,
  ar as FREE_DRAW_VER,
  tr as STUDIO_PAINT_PLUGIN_ID,
  er as STUDIO_PAINT_VIEW_ID,
  Do as WORKSHOP_CSS_TEXT,
  sr as WORKSHOP_SHELL_VER,
  Yo as WORKSHOP_TABS,
  No as WORKSHOP_TEMPLATE_VER,
  nr as createDefaultWorkshopDeps,
  ln as createDefaultWorkshopRig,
  Vo as createFreeDrawStudio,
  qo as createInMemorySpriteBank,
  Ko as createInMemoryWorldPackStore,
  vn as createStudioDialog,
  lr as createStudioPaintCustomView,
  Sn as createStudioPaintWorkshop,
  Bo as createWorkshopLayout,
  Zo as createWorkshopShell,
  ir as loadStudioPaintWorkshop
};
