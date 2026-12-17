import { E as Rt, F as Pe, i as we, G as Ae, H as Te, I as $e, J as Ge, K as nt, L as wn, M as kn, N as Jt, O as Sn, Q as $t, R as Mn, S as _n, f as yt, c as Ee, T as Cn, U as At, V as vt, X as wt, Y as Rn, Z as An, _ as En, $ as Ot, a0 as Qt, D as Ln, a1 as In, a2 as Tn, a3 as Pn, x as $n, a4 as Nt } from "./subapiPainter-CQxM4geq.js";
import { C as On } from "./index-Ha0W0buv.js";
const Nn = Object.freeze([
  "head",
  "torso",
  "legs",
  "hand",
  "back"
]), ot = Object.freeze({
  head: "头部/头饰",
  torso: "躯干/服饰",
  legs: "下肢/战靴",
  hand: "主手武器",
  back: "披风/背饰"
});
function Ne(e) {
  return e < 0 ? 0 : Math.min(e, 1);
}
function Ue(e, n) {
  return typeof e == "string" ? n >= 0 && n < e.length ? e.charAt(n) : "" : Array.isArray(e) && n >= 0 && n < e.length ? String(e[n] ?? "") : "";
}
function Yn(e) {
  const n = [];
  for (let t = 0; t < e.length; t++) {
    const o = e[t];
    typeof o == "string" ? n.push(o.split("")) : Array.isArray(o) && n.push(o.map((r) => String(r ?? ".")));
  }
  return n;
}
function kt(e) {
  if (!Array.isArray(e)) return 0;
  let n = 0;
  for (let t = 0; t < e.length; t++) {
    const o = e[t];
    if (o)
      for (let r = 0; r < o.length; r++) {
        const a = Ue(o, r);
        a && a !== "." && a !== " " && n++;
      }
  }
  return n;
}
function rt(e, n) {
  let t = 2166136261;
  const o = (r) => {
    for (let a = 0; a < r.length; a++)
      t ^= r.charCodeAt(a), t = Math.imul(t, 16777619) >>> 0;
  };
  if (o(`${String(e || "head")}|`), Array.isArray(n))
    for (let r = 0; r < n.length; r++) {
      const a = n[r];
      o(Array.isArray(a) ? a.join(",") : String(a || "")), o(";");
    }
  return `${String(e || "head")}_${t.toString(36)}`;
}
function en(e) {
  const n = `${String((e == null ? void 0 : e.id) || "")} ${String((e == null ? void 0 : e.name) || "")}`.toLowerCase();
  return /back|cloak|wing|tail|cape|scarf|banner|披风|后摆|翼|背|旗|披巾/.test(n) ? "back" : /torso|body|outfit|躯干|服饰|礼服|甲|袍|衣/.test(n) ? "torso" : /leg|boot|thigh|下肢|腿|靴/.test(n) ? "legs" : /weapon|blade|sword|staff|gun|bow|axe|spear|gauntlet|arm|gear_|武器|主手|剑|刀|杖|弓|拳套/.test(
    n
  ) ? "hand" : "head";
}
function Yt(e) {
  if (!Array.isArray(e) || !e.length) return [];
  let n = e.length, t = -1, o = 1 / 0, r = -1;
  for (let l = 0; l < e.length; l++) {
    const f = e[l];
    if (f)
      for (let v = 0; v < f.length; v++) {
        const g = Ue(f, v);
        g && g !== "." && g !== " " && (l < n && (n = l), l > t && (t = l), v < o && (o = v), v > r && (r = v));
      }
  }
  if (t < n || r < o) return [];
  const a = [];
  for (let l = n; l <= t; l++) {
    const f = e[l], v = new Array(r - o + 1);
    for (let g = o; g <= r; g++) {
      const c = Ue(f, g);
      v[g - o] = c && c !== " " ? c : ".";
    }
    a.push(v);
  }
  return a;
}
function tn(e, n) {
  const t = Array.isArray(e.baseGrid) && e.baseGrid.length > 0 ? e.baseGrid : e.grid || [], o = n || {}, r = [];
  for (let l = 0; l < t.length; l++) {
    const f = t[l], v = f ? f.length : 0, g = new Array(v);
    for (let c = 0; c < v; c++) {
      const i = Ue(f, c);
      if (!i || i === ".") {
        g[c] = ".";
        continue;
      }
      if (i.startsWith("#")) {
        g[c] = i;
        continue;
      }
      const y = o[i], k = typeof y == "string" ? y : y != null && y.hex ? y.hex : null;
      g[c] = k || ".";
    }
    r.push(g);
  }
  const a = Rt(r);
  return a.empty ? { grid: [], offsetX: 0, offsetY: 0 } : { grid: Yn(a.grid), offsetX: a.offsetX, offsetY: a.offsetY };
}
function et(e) {
  if (!e) return { l: -1, r: -1, w: 0 };
  let n = -1, t = -1, o = -1;
  for (let r = 0; r < e.length; r++) {
    const a = Ue(e, r);
    a && a !== "." && a !== " " ? (o < 0 && (o = r), r - o > t - n && (n = o, t = r)) : o = -1;
  }
  return { l: n, r: t, w: n >= 0 ? t - n + 1 : 0 };
}
function We(e, n, t, o) {
  const r = Math.max(1, t), a = Math.max(1, o), l = Ne(e / r), f = Ne(n / a);
  return {
    pivotX: Number(l.toFixed(4)),
    pivotY: Number(f.toFixed(4)),
    attachOffsetX: Number((r * l - e).toFixed(3)),
    attachOffsetY: Number((a * f - n).toFixed(3))
  };
}
function St(e, n) {
  const t = Math.max(1, Array.isArray(n) ? n.length : 1), o = Array.isArray(n) ? n[0] : void 0, r = Math.max(1, o ? o.length : 1);
  if (e === "torso") {
    const a = et(o), l = a.w > 0 ? (a.l + a.r + 1) * 0.5 : r * 0.5;
    return {
      sockets: {
        neck: { x: l, y: 0 },
        back: { x: l, y: t * 0.42 },
        hand: { x: Math.min(r - 1, Math.round(l + 4)), y: t * 0.52 }
      },
      pivotX: 0.5,
      pivotY: 0.9,
      attachOffsetX: 0,
      attachOffsetY: 0,
      hasIntegratedLegs: t >= 9
    };
  }
  if (e === "legs") {
    const a = et(o);
    return {
      sockets: { waist: { x: a.w > 0 ? (a.l + a.r + 1) * 0.5 : r * 0.5, y: 0 } },
      pivotX: 0.5,
      pivotY: 0.9,
      attachOffsetX: 0,
      attachOffsetY: 0,
      hasIntegratedLegs: !1
    };
  }
  if (e === "head") {
    const a = Array.isArray(n) ? n[t - 1] : void 0, l = et(a), f = l.w > 0 ? (l.l + l.r + 1) * 0.5 : r * 0.5;
    return { sockets: null, ...We(f, t, r, t), hasIntegratedLegs: !1 };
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
function nn(e) {
  var y, k;
  const n = e.find((d) => d.slot === "torso") ?? null, t = e.find((d) => d.slot === "head") ?? null, o = e.find((d) => d.slot === "legs") ?? null;
  let r = 0, a = 0, l = 0, f = 0;
  if (n) {
    const d = n.baked, w = d.length, x = ((y = d[0]) == null ? void 0 : y.length) ?? 1;
    r = n.origWorldY, a = n.origWorldY + w - 1;
    let u = { l: 0, r: x - 1, w: 0 };
    for (let m = 0; m < Math.min(3, w); m++) {
      const h = et(d[m]);
      h.w > u.w && (u = h);
    }
    l = n.origWorldX + (u.w > 0 ? u.l : 0), f = n.origWorldX + (u.w > 0 ? u.r : x - 1);
  } else t && (r = t.origWorldY + t.baked.length, a = r + 8, l = t.origWorldX, f = t.origWorldX + (((k = t.baked[0]) == null ? void 0 : k.length) ?? 1) - 1);
  const v = Math.round((l + f + 1) * 0.5 * 2) / 2, g = r, c = Math.max(4, a - r + 1), i = Math.min(
    f,
    Math.round(v + Math.min(4.5, Math.max(3, (f - l) * 0.34)))
  );
  return {
    neckX: v,
    neckY: g,
    waistX: v,
    waistY: o ? o.origWorldY : a,
    backX: v,
    backY: Number((r + c * 0.42).toFixed(2)),
    handX: i,
    handY: Number((r + c * 0.52).toFixed(2)),
    hasLegsLayer: !!o
  };
}
function Xn(e, n = "", t) {
  var i, y;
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
  const o = [], r = [], a = [], l = /* @__PURE__ */ new Set(), f = Pe(e), v = String(e.id || n || `rig_${Date.now().toString(36)}`), g = Number(e.stageW) || 32, c = Number(e.stageH) || 32;
  for (let k = 0; k < e.layers.length; k++) {
    const d = e.layers[k];
    if (!((i = d == null ? void 0 : d.grid) != null && i.length) || String(d.name || "").startsWith("空锚点")) continue;
    const w = tn(d, e.palette);
    if (kt(w.grid) < 2) continue;
    const x = en(d), u = rt(x, w.grid), m = (n ? `${n.slice(0, 6)}·` : "") + (d.name || ot[x]), h = f.get(d.id), b = Number(((h ? h.mat[4] : Number(d.x) || 0) + w.offsetX).toFixed(3)), p = Number(((h ? h.mat[5] : Number(d.y) || 0) + w.offsetY).toFixed(3));
    o.push({
      layer: d,
      slot: x,
      hash: u,
      baked: w.grid,
      label: m,
      originGroup: v,
      origWorldX: b,
      origWorldY: p,
      origStageW: g,
      origStageH: c,
      origZIndex: k,
      sockets: null,
      pivotX: 0.5,
      pivotY: 0.5,
      attachOffsetX: 0,
      attachOffsetY: 0,
      hasIntegratedLegs: !1
    });
  }
  if (o.length > 0) {
    const k = nn(o);
    for (const d of o) {
      const w = d.baked.length, x = ((y = d.baked[0]) == null ? void 0 : y.length) ?? 1, u = d.origWorldX, m = d.origWorldY;
      if (d.slot === "torso") {
        d.sockets = {
          neck: {
            x: Number((k.neckX - u).toFixed(3)),
            y: Number((k.neckY - m).toFixed(3))
          },
          back: {
            x: Number((k.backX - u).toFixed(3)),
            y: Number((k.backY - m).toFixed(3))
          },
          hand: {
            x: Number((k.handX - u).toFixed(3)),
            y: Number((k.handY - m).toFixed(3))
          }
        }, d.hasIntegratedLegs = !k.hasLegsLayer;
        const h = k.hasLegsLayer ? We(k.waistX - u, k.waistY - m, x, w) : {
          pivotX: Ne((k.neckX - u) / x),
          pivotY: 0.9,
          attachOffsetX: 0,
          attachOffsetY: 0
        };
        d.pivotX = h.pivotX, d.pivotY = h.pivotY, d.attachOffsetX = h.attachOffsetX, d.attachOffsetY = h.attachOffsetY;
      } else if (d.slot === "legs")
        d.sockets = {
          waist: {
            x: Number((k.waistX - u).toFixed(3)),
            y: Number((k.waistY - m).toFixed(3))
          }
        }, d.pivotX = Ne((k.waistX - u) / x), d.pivotY = 0.9, d.attachOffsetX = 0, d.attachOffsetY = 0, d.hasIntegratedLegs = !1;
      else if (d.slot === "head") {
        const h = We(k.neckX - u, k.neckY - m, x, w);
        d.pivotX = h.pivotX, d.pivotY = h.pivotY, d.attachOffsetX = h.attachOffsetX, d.attachOffsetY = h.attachOffsetY, d.sockets = null, d.hasIntegratedLegs = !1;
      } else if (d.slot === "back") {
        const h = Math.min(x, Math.max(x * 0.72, k.backX - u)), b = Math.min(w * 0.75, Math.max(w * 0.3, k.backY - m)), p = We(h, b, x, w);
        d.pivotX = p.pivotX, d.pivotY = p.pivotY, d.attachOffsetX = Number((u + h - k.backX + p.attachOffsetX).toFixed(3)), d.attachOffsetY = Number((m + b - k.backY + p.attachOffsetY).toFixed(3)), d.sockets = null, d.hasIntegratedLegs = !1;
      } else {
        const h = We(k.handX - u, k.handY - m, x, w);
        d.pivotX = h.pivotX, d.pivotY = h.pivotY, d.attachOffsetX = h.attachOffsetX, d.attachOffsetY = h.attachOffsetY, d.sockets = null, d.hasIntegratedLegs = !1;
      }
    }
  }
  for (const k of o)
    t != null && t(k.slot, k.hash) || l.has(k.hash) ? a.push(k) : (l.add(k.hash), r.push(k));
  return o.length ? r.length ? {
    splittable: !0,
    code: "ok",
    reason: "",
    validCount: o.length,
    newLayers: r,
    duplicateLayers: a,
    isSingleLayer: o.length === 1
  } : {
    splittable: !1,
    code: "all_duplicate",
    reason: "该角色的图层已全部存在于骨骼部件库中。",
    validCount: o.length,
    newLayers: [],
    duplicateLayers: a,
    isSingleLayer: o.length === 1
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
const Dn = "2.1.0-socket-contract", dt = "MVU_CUSTOM_PROC_PARTS_V2", ft = "MVU_CUSTOM_PROC_DISABLE_BUILTIN_V2";
function on(e) {
  return e === "head" || e === "torso" || e === "legs" || e === "hand" || e === "back";
}
function rn(e) {
  return e === "normal" || e === "add" || e === "screen";
}
function Hn(e) {
  if (!we(e)) return null;
  const n = {};
  for (const [t, o] of Object.entries(e))
    we(o) && typeof o.x == "number" && typeof o.y == "number" && (n[t] = { x: o.x, y: o.y });
  return Object.keys(n).length > 0 ? n : null;
}
function Wn(e) {
  if (!we(e) || typeof e.id != "string" || !e.id || !Array.isArray(e.grid)) return null;
  const n = [];
  for (const a of e.grid)
    Array.isArray(a) ? n.push(a.map((l) => String(l ?? "."))) : typeof a == "string" && n.push(a.split(""));
  const t = on(e.slot) ? e.slot : "head", o = St(t, n), r = rn(e.blendMode) ? e.blendMode : "normal";
  return {
    schema: "MVU_RIG_PART_V2",
    id: e.id,
    slot: t,
    name: typeof e.name == "string" ? e.name : `自定${ot[t]}`,
    hash: typeof e.hash == "string" ? e.hash : rt(t, n),
    grid: n,
    originGroup: typeof e.originGroup == "string" ? e.originGroup : "",
    origWorldX: typeof e.origWorldX == "number" && Number.isFinite(e.origWorldX) ? e.origWorldX : 0,
    origWorldY: typeof e.origWorldY == "number" && Number.isFinite(e.origWorldY) ? e.origWorldY : 0,
    origStageW: typeof e.origStageW == "number" && Number.isFinite(e.origStageW) ? e.origStageW : 32,
    origStageH: typeof e.origStageH == "number" && Number.isFinite(e.origStageH) ? e.origStageH : 32,
    origZIndex: typeof e.origZIndex == "number" && Number.isFinite(e.origZIndex) ? e.origZIndex : 0,
    sockets: Hn(e.sockets) ?? o.sockets,
    pivotX: typeof e.pivotX == "number" && Number.isFinite(e.pivotX) ? Ne(e.pivotX) : o.pivotX,
    pivotY: typeof e.pivotY == "number" && Number.isFinite(e.pivotY) ? Ne(e.pivotY) : o.pivotY,
    attachOffsetX: typeof e.attachOffsetX == "number" && Number.isFinite(e.attachOffsetX) ? e.attachOffsetX : o.attachOffsetX,
    attachOffsetY: typeof e.attachOffsetY == "number" && Number.isFinite(e.attachOffsetY) ? e.attachOffsetY : o.attachOffsetY,
    hasIntegratedLegs: typeof e.hasIntegratedLegs == "boolean" ? e.hasIntegratedLegs : o.hasIntegratedLegs,
    blendMode: r,
    skipOutline: !!e.skipOutline,
    createdAt: typeof e.createdAt == "number" && Number.isFinite(e.createdAt) ? e.createdAt : Date.now()
  };
}
function Fn(e) {
  const n = /* @__PURE__ */ new Map(), t = /* @__PURE__ */ new Map();
  let o = !1, r = e ?? null;
  function a(p) {
    r = p && typeof p.read == "function" && typeof p.write == "function" ? p : null;
  }
  function l(p) {
    if (r)
      try {
        return r.read(p);
      } catch {
        return null;
      }
    return t.has(p) ? t.get(p) ?? null : null;
  }
  function f(p, s) {
    const S = String(s);
    if (t.set(p, S), r)
      try {
        r.write(p, S);
      } catch {
      }
  }
  function v() {
    try {
      f(dt, JSON.stringify(Array.from(n.values()))), f(ft, o ? "1" : "0");
    } catch {
    }
  }
  function g() {
    return o;
  }
  function c(p) {
    return o = !!p, v(), o;
  }
  function i(p, s) {
    for (const S of n.values())
      if (S.slot === p && S.hash === s) return S;
    return null;
  }
  function y(p) {
    const {
      id: s,
      slot: S,
      name: M,
      layer: C,
      palette: A,
      grid: _,
      originGroup: R,
      origWorldX: L,
      origWorldY: I,
      origStageW: P,
      origStageH: E,
      origZIndex: $,
      sockets: B,
      pivotX: z,
      pivotY: Q,
      attachOffsetX: ee,
      attachOffsetY: O,
      hasIntegratedLegs: j,
      allowDuplicate: K = !1
    } = p, Z = on(S) ? S : "head", T = Array.isArray(_) ? Yt(_) : C ? tn(C, A).grid : [];
    if (!T.length || kt(T) < 2) return null;
    const W = rt(Z, T);
    if (!K) {
      const he = i(Z, W);
      if (he) return { duplicate: !0, existing: he };
    }
    const G = St(Z, T), te = String(
      s || `cpart_${Z}_${Date.now().toString(36)}_${Math.floor(Math.random() * 999)}`
    ).replace(/^cpart:/, ""), ne = Number(L), N = Number(I), oe = Number(P), ie = Number(E), le = Number($), de = {
      schema: "MVU_RIG_PART_V2",
      id: te,
      slot: Z,
      name: String(M || (C == null ? void 0 : C.name) || `自定${ot[Z]}`).trim().slice(0, 14),
      hash: W,
      grid: T,
      originGroup: R ? String(R) : "",
      origWorldX: L != null && Number.isFinite(ne) ? ne : 0,
      origWorldY: I != null && Number.isFinite(N) ? N : 0,
      origStageW: P != null && Number.isFinite(oe) ? oe : 32,
      origStageH: E != null && Number.isFinite(ie) ? ie : 32,
      origZIndex: $ != null && Number.isFinite(le) ? le : 0,
      sockets: B || G.sockets,
      pivotX: typeof z == "number" && Number.isFinite(z) ? Ne(z) : G.pivotX,
      pivotY: typeof Q == "number" && Number.isFinite(Q) ? Ne(Q) : G.pivotY,
      attachOffsetX: typeof ee == "number" && Number.isFinite(ee) ? ee : G.attachOffsetX,
      attachOffsetY: typeof O == "number" && Number.isFinite(O) ? O : G.attachOffsetY,
      hasIntegratedLegs: typeof j == "boolean" ? j : G.hasIntegratedLegs,
      blendMode: C && rn(C.blendMode) ? C.blendMode : "normal",
      skipOutline: !!(C != null && C.skipOutline),
      createdAt: Date.now()
    };
    return n.set(te, de), v(), de;
  }
  function k(p, s = "") {
    return Xn(p, s, (S, M) => i(S, M) !== null);
  }
  function d(p, s = "") {
    const S = k(p, s);
    if (!S.splittable) return [];
    const M = [];
    for (const C of S.newLayers) {
      const A = y({
        slot: C.slot,
        name: C.label,
        layer: C.layer,
        grid: C.baked,
        originGroup: C.originGroup,
        origWorldX: C.origWorldX,
        origWorldY: C.origWorldY,
        origStageW: C.origStageW,
        origStageH: C.origStageH,
        origZIndex: C.origZIndex,
        sockets: C.sockets,
        pivotX: C.pivotX,
        pivotY: C.pivotY,
        attachOffsetX: C.attachOffsetX,
        attachOffsetY: C.attachOffsetY,
        hasIntegratedLegs: C.hasIntegratedLegs
      });
      A && !("duplicate" in A) && M.push(A);
    }
    return M;
  }
  function w(p) {
    const s = n.delete(String(p || "").replace(/^cpart:/, ""));
    return s && v(), s;
  }
  function x() {
    return n.clear(), o = !1, v(), !0;
  }
  function u(p) {
    return n.get(String(p || "").replace(/^cpart:/, "")) ?? null;
  }
  function m(p = null) {
    const s = Array.from(n.values());
    return p ? s.filter((S) => S.slot === p) : s;
  }
  function h() {
    try {
      o = l(ft) === "1";
      const p = l(dt) || "[]", s = JSON.parse(p);
      if (n.clear(), Array.isArray(s))
        for (const S of s) {
          const M = Wn(S);
          M && n.set(M.id, M);
        }
    } catch {
    }
    return n.size;
  }
  function b() {
  }
  return h(), {
    LIB_VER: Dn,
    STORAGE_KEY: dt,
    DISABLE_BUILTIN_KEY: ft,
    VALID_SLOTS: Nn,
    SLOT_LABELS: ot,
    setStorage: a,
    isBuiltinDisabled: g,
    setBuiltinDisabled: c,
    countOpaquePixels: kt,
    computeGridHash: rt,
    inferSlotForLayer: en,
    encodeChildAnchor: We,
    buildDefaultPartAnchors: St,
    analyzeRigAnatomy: nn,
    trimPartGrid: Yt,
    inspectSplittableRig: k,
    addPart: y,
    importRigLayersAsParts: d,
    removePart: w,
    resetToDefault: x,
    getPart: u,
    listParts: m,
    hydrate: h,
    destroy: b
  };
}
const Et = /<(think|thinking|thought|reasoning|analysis)[^>]*>[\s\S]*?<\/\1\s*>/gi;
function at(e) {
  return e.map((n) => Array.isArray(n) ? n.join("") : n);
}
function an(e) {
  return e.length > 0 && Array.isArray(e[0]);
}
function Bn(e) {
  return e.length > 0 && typeof e[0] == "string";
}
function zn(e) {
  return e === "add" || e === "screen" ? e : "normal";
}
function jn(e) {
  let n = "", t = !1, o = !1;
  for (let r = 0; r < e.length; r++) {
    const a = e[r] ?? "", l = e[r + 1] ?? "";
    if (t) {
      n += a, o ? o = !1 : a === "\\" ? o = !0 : a === '"' && (t = !1);
      continue;
    }
    if (a === '"') {
      t = !0, n += a;
      continue;
    }
    if (a === "/" && l === "/") {
      for (; r < e.length && e[r] !== `
`; ) r++;
      n += `
`;
      continue;
    }
    if (a === "/" && l === "*") {
      for (r += 2; r < e.length && !(e[r] === "*" && e[r + 1] === "/"); ) r++;
      r++;
      continue;
    }
    n += a;
  }
  return n;
}
function Vn(e) {
  const n = String(e || "").replace(Et, "").replace(/^```(?:json|javascript|js|text)?\s*/i, "").replace(/\s*```$/i, "").trim(), t = n.indexOf("{"), o = n.lastIndexOf("}");
  if (t < 0 || o <= t) throw new Error("返回内容中未检测到有效 JSON 对象");
  const r = jn(n.slice(t, o + 1)).replace(/,\s*([}\]])/g, "$1"), a = JSON.parse(r);
  if (!we(a)) throw new Error("返回内容中未检测到有效 JSON 对象");
  return a;
}
function tt(e) {
  if (!we(e)) return [];
  const n = e.yRows ?? e.rows ?? e.lines ?? e.grid ?? e.pixels;
  return Array.isArray(n) ? n.map((t) => String(t ?? "")) : typeof n == "string" && n.trim() ? n.split(/\r?\n/).map((t) => t.trim()).filter(Boolean) : [];
}
function Xe(e) {
  const n = String(e || "");
  if (!n) return "";
  let t = "", o = 0;
  for (; o < n.length; ) {
    const r = n[o] ?? "";
    let a = o + 1;
    for (; a < n.length && n[a] === r; ) a++;
    const l = a - o;
    t += l >= 4 ? r + l : n.slice(o, a), o = a;
  }
  return t;
}
function De(e) {
  const n = String(e || "");
  return /[0-9]/.test(n) ? n.replace(/([^0-9])(\d+)/g, (t, o, r) => {
    const a = Number(r);
    return !Number.isFinite(a) || a <= 0 ? "" : o.repeat(Math.min(128, Math.floor(a)));
  }) : n;
}
function ut(e) {
  const n = String(e || "").trim();
  if (n.startsWith("||")) {
    const t = De(n.slice(2));
    return t ? t + t.slice(0, -1).split("").reverse().join("") : "";
  }
  if (n.startsWith("|")) {
    const t = De(n.slice(1));
    return t ? t + t.split("").reverse().join("") : "";
  }
  return De(n);
}
function ht(e, n, t = ".") {
  let o = e.slice();
  const r = String(n || "").replace(/^~+/, "").trim().split(/\s+/).filter(Boolean), a = (g) => {
    let c = -1, i = -1;
    for (let y = 0; y < g.length; y++)
      g[y] !== t && (c < 0 && (c = y), i = y);
    return { l: c, r: i };
  }, l = (g) => {
    if (g < 0) {
      const c = -g;
      return o = new Array(c).fill(t).concat(o), { shift: c, idx: 0 };
    }
    if (g >= o.length)
      for (; o.length <= g; ) o.push(t);
    return { shift: 0, idx: g };
  };
  let f = 0, v = !1;
  for (const g of r) {
    if (g === "=") continue;
    const c = g.match(/^@([LR])([+-]\d+)?:(.+)$/);
    if (c) {
      const w = c[1], x = c[2] && Number(c[2]) || 0, { l: u, r: m } = a(e), h = De(c[3] ?? "").split("");
      v || (o = new Array(e.length).fill(t), v = !0);
      let b;
      if (w === "L" ? b = Math.max(u, 0) + x + f : b = (m < 0 ? e.length - 1 : m) + x + f - Math.max(0, h.length - 1), b < 0) {
        const p = -b;
        o = new Array(p).fill(t).concat(o), f += p, b = 0;
      }
      l(b + h.length - 1);
      for (let p = 0; p < h.length; p++) o[b + p] = h[p] ?? t;
      continue;
    }
    const i = g.match(/^([<>])(\d*)$/);
    if (i) {
      const w = Math.max(1, Number(i[2]) || 1);
      if (i[1] === ">") {
        o = new Array(w).fill(t).concat(o);
        let x = 0;
        for (; x < w && o.length > 1 && o[o.length - 1] === t; )
          o.pop(), x++;
      } else {
        let x = 0;
        for (; x < w && o.length > 1 && o[0] === t; )
          o.shift(), x++;
        x < w && (f += w - x);
        for (let u = 0; u < x; u++) o.push(t);
      }
      continue;
    }
    const y = g.match(/^\+([LR])\(([^)]+)\)$/);
    if (y) {
      const w = De(y[2] ?? "").split(""), { l: x, r: u } = a(o);
      if (x < 0) {
        o = w.slice();
        continue;
      }
      if (y[1] === "L") {
        let m = x - w.length;
        if (m < 0) {
          const h = -m;
          o = new Array(h).fill(t).concat(o), f += h, m = 0;
        }
        for (let h = 0; h < w.length; h++) o[m + h] = w[h] ?? t;
      } else {
        const m = u + 1;
        l(m + w.length - 1);
        for (let h = 0; h < w.length; h++) o[m + h] = w[h] ?? t;
      }
      continue;
    }
    const k = g.match(/^-([LR])(\d*)$/);
    if (k) {
      const w = Math.max(1, Number(k[2]) || 1), { l: x, r: u } = a(o);
      if (x < 0) continue;
      if (k[1] === "L")
        for (let m = 0; m < w && x + m <= u; m++) o[x + m] = t;
      else
        for (let m = 0; m < w && u - m >= x; m++) o[u - m] = t;
      continue;
    }
    const d = g.match(/^(L(?:[+-]\d+)?|R(?:[+-]\d+)?|C[+-]?\d*|@\d+):(.+)$/);
    if (d) {
      const w = d[1] ?? "", x = De(d[2] ?? "").split(""), { l: u, r: m } = a(o);
      let h = 0;
      if (w.startsWith("L")) {
        const b = w.length > 1 && Number(w.slice(1)) || 0;
        h = Math.max(u, 0) + b;
      } else if (w.startsWith("R")) {
        const b = w.length > 1 && Number(w.slice(1)) || 0;
        h = Math.max(m, 0) + b - (x.length - 1);
      } else if (w.startsWith("C")) {
        const b = Number(w.slice(1)) || 0;
        h = (u < 0 ? Math.floor(o.length / 2) : Math.floor((u + m) / 2)) + b - Math.floor(x.length / 2);
      } else
        h = (Number(w.slice(1)) || 0) + f;
      if (h < 0) {
        const b = -h;
        o = new Array(b).fill(t).concat(o), f += b, h = 0;
      }
      l(h + x.length - 1);
      for (let b = 0; b < x.length; b++) o[h + b] = x[b] ?? t;
    }
  }
  return { row: o, leftPad: f };
}
function st(e, n = ".", t = 0) {
  if (!Array.isArray(e) || !e.length) return [];
  let o = Math.max(0, Number(t) || 0);
  for (const g of e) {
    const c = String(g || "").trim();
    if (!c || c.startsWith("~")) continue;
    const i = c.startsWith("^") ? c.slice(1) : c, y = ut(i).length;
    y > o && (o = y);
  }
  o < 1 && (o = 1);
  const r = [];
  let a = o, l = 0;
  const f = (g) => {
    if (g <= 0) return;
    l += g;
    const c = new Array(g).fill(n);
    for (let i = 0; i < r.length; i++) {
      const y = c.concat(r[i] ?? []);
      r[i] = y, y.length > a && (a = y.length);
    }
    l + o > a && (a = l + o);
  };
  for (let g = 0; g < e.length; g++) {
    const c = String(e[g] || "").trim();
    if (!c) continue;
    const i = c.match(/^~(?:=\s*|repeat\(\s*)(\d+)\s*\)?$/i);
    if (i && r.length > 0) {
      const w = Math.min(32, Math.max(1, Number(i[1]) || 1)), x = r[r.length - 1] ?? [];
      for (let u = 0; u < w; u++) r.push(x.slice());
      continue;
    }
    const y = c.match(/^~([<>])(\d*)\*(\d+)$/);
    if (y && r.length > 0) {
      const w = y[1] ?? ">", x = Math.max(1, Number(y[2]) || 1), u = Math.min(32, Math.max(1, Number(y[3]) || 1)), m = `~${w}${x}`;
      for (let h = 0; h < u; h++) {
        const b = r[r.length - 1] ?? [], p = ht(b, m, n);
        p.leftPad > 0 && f(p.leftPad), r.push(p.row), p.row.length > a && (a = p.row.length);
      }
      continue;
    }
    const k = c.match(
      /^~step\(\s*(\d+)\s*,\s*([+-]?\d+)\s*(?:,\s*['"]?([^'")]+?)['"]?\s*)?\)$/i
    );
    if (k) {
      const w = Math.min(32, Math.max(1, Number(k[1]) || 1)), x = Math.max(-4, Math.min(4, Number(k[2]) || 0)), u = (k[3] || "").trim();
      if (!u && r.length > 0) {
        const m = x === 0 ? "~=" : x > 0 ? `~>${x}` : `~<${-x}`;
        for (let h = 0; h < w; h++) {
          const b = r[r.length - 1] ?? [], p = ht(b, m, n);
          p.leftPad > 0 && f(p.leftPad), r.push(p.row), p.row.length > a && (a = p.row.length);
        }
        continue;
      }
      if (u) {
        const m = De(u).split("");
        let h = l;
        if (r.length > 0) {
          const p = (r[r.length - 1] ?? []).findIndex((s) => s !== n);
          p >= 0 && (h = p);
        }
        for (let b = 1; b <= w; b++) {
          let p = h + x * b;
          if (p < 0) {
            const M = -p;
            f(M), h += M, p = 0;
          }
          const s = Math.max(a, p + m.length), S = new Array(s).fill(n);
          for (let M = 0; M < m.length; M++) S[p + M] = m[M] ?? n;
          r.push(S), S.length > a && (a = S.length);
        }
        continue;
      }
    }
    const d = c.match(/^~mirrorY(?:\(\s*(\d+)?\s*(?:,\s*(-1|odd))?\s*\)|(-1))?$/i);
    if (d && r.length > 0) {
      const x = !!(d[2] || d[3]) ? r.length - 2 : r.length - 1, u = d[1] ? Math.min(64, Math.max(1, Number(d[1]) || 1)) : x + 1, m = Math.max(0, x - u + 1), h = [];
      for (let b = x; b >= m; b--) {
        const p = r[b];
        p && h.push(p.slice());
      }
      for (const b of h) r.push(b);
      continue;
    }
    if (c.startsWith("~")) {
      if (r.length === 0) continue;
      const w = r[r.length - 1] ?? [], x = ht(w, c, n);
      x.leftPad > 0 && f(x.leftPad), r.push(x.row), x.row.length > a && (a = x.row.length);
    } else if (c.startsWith("^") || c.startsWith("|")) {
      const w = c.startsWith("^") ? c.slice(1) : c, x = ut(w);
      let u = l + Math.floor((o - x.length) / 2);
      u < 0 && (f(-u), u = 0);
      const h = Math.max(a, u + x.length) - u - x.length, b = (n.repeat(u) + x + n.repeat(h)).split("");
      r.push(b), b.length > a && (a = b.length);
    } else {
      const w = ut(c), x = (n.repeat(l) + w).split("");
      r.push(x), x.length > a && (a = x.length);
    }
  }
  const v = r.reduce((g, c) => Math.max(c.length, g), a);
  return r.map((g) => {
    const c = g.join("");
    return c.length >= v ? c.slice(0, v) : c + n.repeat(v - c.length);
  });
}
function Gn(e, n = ".") {
  if (!Array.isArray(e) || !e.length) return [];
  const t = Math.max(1, ...e.map((o) => String(o || "").length));
  return e.map((o) => {
    const r = String(o || "");
    return r.length >= t ? r.slice(0, t) : r + n.repeat(t - r.length);
  });
}
function Un(e, n = {}) {
  var y;
  const t = n.emptyChar || ".", o = Math.max(2, Number(n.keyframeInterval) || 6), r = Gn(e, t);
  if (!r.length) return [];
  const a = ((y = r[0]) == null ? void 0 : y.length) ?? 0, l = [], f = (k) => {
    let d = 0, w = k.length - 1;
    for (; d <= w && k[d] === t; ) d++;
    for (; w >= d && k[w] === t; ) w--;
    const x = Xe(k);
    if (d > w) return x;
    const u = d, m = k.length - 1 - w, h = k.slice(d, w + 1);
    let b = x;
    if (u + m >= 2 && u === Math.floor((a - h.length) / 2)) {
      const p = `^${Xe(h)}`;
      p.length < b.length && (b = p);
      const s = h.split("").reverse().join("");
      if (h === s && h.length >= 4) {
        const S = h.length % 2 === 0 ? `|${Xe(h.slice(0, h.length / 2))}` : `||${Xe(h.slice(0, (h.length + 1) / 2))}`;
        S.length < b.length && (b = S);
      }
    }
    return b;
  }, v = (k, d) => {
    if (d === 0) return k;
    if (d > 0) return t.repeat(d) + k.slice(0, Math.max(0, k.length - d));
    const w = -d;
    return k.slice(Math.min(k.length, w)) + t.repeat(Math.min(k.length, w));
  }, g = (k) => {
    let d = -1, w = -1;
    for (let x = 0; x < k.length; x++)
      k[x] !== t && (d < 0 && (d = x), w = x);
    return { l: d, r: w };
  }, c = (k, d) => {
    const w = g(k), x = g(d);
    if (w.l < 0 || x.l < 0) return null;
    const u = Math.max(w.l, x.l), m = Math.min(w.r, x.r);
    if (u > m || m - u >= 2 && k.slice(u + 1, m) !== d.slice(u + 1, m) || m - u < 2 && k.slice(u, m + 1) !== d.slice(u, m + 1)) return null;
    const h = [];
    return x.l < w.l ? h.push(`+L(${Xe(d.slice(x.l, w.l))})`) : x.l > w.l && h.push(`-L${x.l - w.l}`), x.r > w.r ? h.push(`+R(${Xe(d.slice(w.r + 1, x.r + 1))})`) : x.r < w.r && h.push(`-R${w.r - x.r}`), h.length ? (k[u] !== d[u] && h.push(`L+${u - x.l}:${d[u] ?? t}`), m !== u && k[m] !== d[m] && h.push(`R-${x.r - m}:${d[m] ?? t}`), `~${h.join(" ")}`) : k === d ? "~=" : null;
  };
  for (let k = 0; k < r.length; k++) {
    const d = r[k] ?? "", w = f(d);
    if (k === 0 || k % o === 0) {
      l.push(w);
      continue;
    }
    const x = r[k - 1] ?? "";
    let u = null;
    const m = c(x, d);
    m && (u = m);
    for (const h of [0, 1, -1]) {
      if (h > 0 && x.slice(a - h).replaceAll(t, "").length > 0 || h < 0 && x.slice(0, -h).replaceAll(t, "").length > 0) continue;
      const b = v(x, h), p = [];
      let s = 0;
      const S = b.split("");
      for (; s < a; ) {
        if (b[s] === d[s]) {
          s++;
          continue;
        }
        let A = s;
        for (; A < a && b[A] !== d[A]; ) A++;
        const _ = d.slice(s, A), R = Xe(_), L = g(S.join(""));
        if (L.l >= 0 && s >= L.l) {
          const I = `L+${s - L.l}:${R}`, P = A - 1 <= L.r ? `R-${L.r - (A - 1)}:${R}` : null;
          p.push(P && P.length < I.length ? P : I);
        } else
          p.push(`@${s}:${R}`);
        for (let I = s; I < A; I++) S[I] = d[I] ?? t;
        s = A;
      }
      if (p.length > 3) continue;
      const C = `~${[h === 0 ? p.length ? "" : "=" : h > 0 ? `>${h}` : `<${-h}`, ...p].filter(Boolean).join(" ")}`;
      (!u || C.length < u.length) && (u = C);
    }
    l.push(u && u.length < w.length ? u : w);
  }
  const i = [];
  for (let k = 0; k < l.length; k++) {
    const d = l[k] ?? "";
    if (d === "~=") {
      let w = k + 1;
      for (; w < l.length && l[w] === "~=" && w - k < 32; ) w++;
      const x = w - k;
      i.push(x > 1 ? `~=${x}` : "~="), k = w - 1;
    } else
      i.push(d);
  }
  return i;
}
function sn(e) {
  var c;
  const n = String(e || "").replace(Et, "").trim();
  if (!n) throw new Error("隔离文本为空");
  const t = n.split(/\r?\n/);
  let o = "cq_semantic_v1", r = "反编译角色", a = 32, l = 32;
  const f = {}, v = [];
  let g = null;
  for (const i of t) {
    const y = i.trim();
    if (y) {
      if (y.startsWith("@MVU_ISOLATED_REF_V1")) {
        const k = y.match(/rule:\s*([^\s|]+)/);
        k != null && k[1] && (o = k[1]);
        const d = y.match(/name:\s*([^|]+)/);
        d != null && d[1] && (r = d[1].trim());
        const w = y.match(/stage:\s*(\d+)x(\d+)/i);
        w && (a = Number(w[1]) || 32, l = Number(w[2]) || 32);
        continue;
      }
      if (y.startsWith("@COLORS")) {
        const k = /([a-zA-Z_]+)\s*:\s*(#[0-9a-fA-F]{3,8}|none)/g;
        let d;
        for (; (d = k.exec(y)) !== null; )
          d[1] && d[2] && (f[d[1]] = d[2]);
        continue;
      }
      if (y.startsWith("=== [SLOT:")) {
        const k = y.replace(/^===\s*\[/, "").replace(/\]\s*===$/, ""), d = (b) => {
          const p = k.match(new RegExp(`${b}:\\s*([^|\\]]+)`));
          return p != null && p[1] ? p[1].trim() : null;
        }, w = (d("pos") || "").match(/\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)/), x = (d("pivot") || "").match(/\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)/), u = d("parent"), m = d("socket"), h = (d("size") || "").match(/(\d+)x(\d+)/i);
        g = {
          slot: d("SLOT") || "accessory",
          id: d("id") || `slot_${v.length}`,
          desc: d("desc") || "",
          width: h ? Number(h[1]) : 0,
          parentId: !u || u === "null" ? null : u,
          attachSocket: !m || m === "root" || m === "null" ? null : m,
          x: w ? Number(w[1]) : 0,
          y: w ? Number(w[2]) : 0,
          pivot: x ? [Number(x[1]), Number(x[2])] : [0.5, 0.5],
          zIndex: Number(d("z")) || v.length * 10,
          yRows: [],
          grid: []
        };
        continue;
      }
      if (y.startsWith("=== [/SLOT:")) {
        (c = g == null ? void 0 : g.yRows) != null && c.length && (g.grid = st(g.yRows, ".", g.width || 0), v.push(g)), g = null;
        continue;
      }
      g != null && g.yRows && g.yRows.push(y);
    }
  }
  if (!v.length) throw new Error("隔离文本中未解析到任何有效 [SLOT] 像素块");
  return { schema: "MVU_ISOLATED_REF_V1", ruleId: o, name: r, stageW: a, stageH: l, colors: f, parts: v };
}
function Xt(e, n = ".") {
  return Array.isArray(e) ? e.map(
    (t) => String(t || "").replace(/m/g, "M").replace(/ /g, n)
  ) : [];
}
const Je = Object.freeze({ ox: 22, oy: 20, w: 32, h: 32 }), Dt = Object.freeze({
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
}), qn = Object.freeze({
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
}), ct = Object.freeze({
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
function Kn(e, n, t, o, r, a = null, l = ".") {
  const f = !!(n && (n.ox !== void 0 || n.oy !== void 0 || n.x !== void 0 || n.y !== void 0)), v = n && typeof n.anchor == "string" ? n.anchor.trim().toLowerCase() : "", c = (Dt[v] ? v : qn[v] || "") || (f ? "" : ct[e] || ""), i = c ? Dt[c] : void 0;
  if (c && i) {
    const y = (n && typeof n.alignX == "string" ? n.alignX : null) || i.alignX, k = (n && typeof n.alignY == "string" ? n.alignY : null) || i.alignY, d = Number(n == null ? void 0 : n.dx) || 0, w = Number(n == null ? void 0 : n.dy) || 0;
    let x = t / 2;
    if (y === "center" && (c === "head_upper" || c === "head_top") && Array.isArray(a) && a.length >= 2) {
      let h = t, b = -1;
      const p = Math.max(0, a.length - 3);
      for (let s = p; s < a.length; s++) {
        const S = a[s] ?? "";
        for (let M = 0; M < S.length; M++) {
          const C = S[M];
          C && C !== l && C !== " " && (M < h && (h = M), M > b && (b = M));
        }
      }
      b >= h && (x = (h + b + 1) * 0.5);
    }
    const u = Math.round(
      y === "left" ? i.x : y === "right" ? i.x - t : i.x - x
    ) + d, m = Math.round(
      k === "top" ? i.y : k === "bottom" ? i.y - o : i.y - o / 2
    ) + w;
    return { oxVal: u, oyVal: m, anchorUsed: c };
  }
  return {
    oxVal: Number((n == null ? void 0 : n.ox) ?? (n == null ? void 0 : n.x) ?? (r == null ? void 0 : r.ox) ?? 0),
    oyVal: Number((n == null ? void 0 : n.oy) ?? (n == null ? void 0 : n.y) ?? (r == null ? void 0 : r.oy) ?? 0),
    anchorUsed: null
  };
}
function Zn(e, n, t, o, r) {
  return e === "acc_back" ? n >= 10 && t >= 14 && o < -6 || t > n * 1.4 ? "back_diag" : "back_center" : e === "headwear" && t <= 6 && r >= -3 ? "head_brow" : ct[e] || "head_center";
}
function Jn(e) {
  const n = String(e || "").trim();
  return n ? n.split(/\r?\n/).map((t) => {
    const o = t.trim();
    if (!o.startsWith("=== [SLOT:")) return t;
    const r = o.replace(/^===\s*\[/, "").replace(/\]\s*===$/, ""), a = (i) => {
      const y = r.match(new RegExp(`${i}:\\s*([^|\\]]+)`));
      return y != null && y[1] ? y[1].trim() : "";
    }, l = a("SLOT") || "accessory", f = a("size"), v = a("anchor") || ct[l] || "head_center", g = a("desc"), c = [`SLOT: ${l}`];
    return f && c.push(`size: ${f}`), c.push(`anchor: ${v}`), g && c.push(`desc: ${g}`), `=== [${c.join(" | ")}] ===`;
  }).join(`
`) : "";
}
const Qn = Object.freeze({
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
}), ln = {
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
function Mt(e, n) {
  return e.slots[n] ?? e.slots.accessory ?? ln;
}
function Ze(e) {
  const n = Ae(Qn);
  if (!e || typeof e != "object") return n;
  if (e.id && (n.id = String(e.id)), e.label && (n.label = String(e.label)), e.facing && (n.facing = String(e.facing)), e.alphabet && typeof e.alphabet == "object" && (n.alphabet = Object.assign({}, n.alphabet, Ae(e.alphabet))), e.slots && typeof e.slots == "object") {
    for (const [t, o] of Object.entries(e.slots))
      if (o && typeof o == "object") {
        const r = n.slots[t] ?? ln;
        n.slots[t] = Object.assign({}, r, Ae(o));
      }
  }
  return Array.isArray(e.aesthetics) && e.aesthetics.length && (n.aesthetics = e.aesthetics.map((t) => String(t))), n;
}
function eo(e, n = {}) {
  const t = Ze(e), o = n.includeAesthetics !== !1, r = [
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
  for (const [a, l] of Object.entries(t.slots)) {
    const f = l.defaultAnchor || ct[a] || "head_center";
    r.push(
      `- ${a} (${l.label}): z=${l.zIndex}, 默认anchor="${f}", 建议规模约 ${l.maxW}×${l.maxH} 以内`
    );
  }
  return o && (r.push("## 美学硬约束"), t.aesthetics.forEach((a, l) => r.push(`${l + 1}. ${a}`))), r.join(`
`);
}
const to = [
  { hi: "H", mid: "h", dark: "d", rim: "u" },
  { hi: "G", mid: "g", dark: "c", rim: "b" },
  { hi: "T", mid: "t", dark: "r", rim: "x" },
  { hi: "S", mid: "M", dark: "D", rim: "O" },
  { hi: "A", mid: "a", dark: "v", rim: "z" }
], no = Object.freeze({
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
}), oo = Object.freeze({
  H: "d",
  G: "c",
  T: "r",
  S: "M",
  A: "v",
  W: "Y",
  I: "Y"
}), ro = Object.freeze({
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
}), ao = Object.freeze({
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
function so(e, n = {}) {
  var g;
  if (!Array.isArray(e) || !e.length) return e;
  const t = n.emptyChar || ".", o = n.mode;
  if (o === !1) return e;
  const r = e.length, a = e[0] ? e[0].length : 0;
  if (a < 2 || r < 2) return e;
  const l = /* @__PURE__ */ new Map();
  for (const c of to) {
    let i = 0, y = 0, k = r, d = -1;
    for (let x = 0; x < r; x++) {
      const u = e[x] ?? "";
      for (let m = 0; m < a; m++) {
        const h = u[m];
        h === c.mid ? (i++, x < k && (k = x), x > d && (d = x)) : (h === c.hi || h === c.dark) && (y++, x < k && (k = x), x > d && (d = x));
      }
    }
    (o === "force" && i >= 4 || i >= 4 && y <= 1) && l.set(c.mid, { cfg: c, minR: k, maxR: d, spanR: Math.max(1, d - k + 1) });
  }
  if (!l.size) return e;
  const f = e.map((c) => c.split("")), v = (c, i) => {
    var y;
    return c >= 0 && c < r && i >= 0 && i < a ? ((y = e[c]) == null ? void 0 : y[i]) ?? t : t;
  };
  for (let c = 0; c < r; c++) {
    const i = f[c];
    if (i)
      for (let y = 0; y < a; y++) {
        const k = ((g = e[c]) == null ? void 0 : g[y]) ?? t, d = l.get(k);
        if (!d) continue;
        const { cfg: w, minR: x, spanR: u } = d, m = (c - x) / u, h = (C) => C === w.mid || C === w.hi || C === w.dark, b = !h(v(c - 1, y)), p = !h(v(c + 1, y)), s = !h(v(c, y - 1)), S = h(v(c, y + 1)), M = h(v(c + 1, y));
        m <= 0.42 && M && (b || !h(v(c - 2, y)) && S) && !(s && !S) ? i[y] = w.hi : (p && m >= 0.45 || s && m >= 0.3 && !b) && (i[y] = w.dark);
      }
  }
  return f.map((c) => c.join(""));
}
function io(e, n, t, o = ".") {
  var w, x, u, m, h;
  if (!Array.isArray(e) || !e.length) return { grid: e, padShift: 0, style: "none" };
  const r = t != null && t.rimStyle ? String(t.rimStyle).trim().toLowerCase() : "", a = t == null ? void 0 : t.autoRim;
  let l = r;
  if (!l)
    if (a === !0) l = "cq_selout";
    else if (typeof a == "string" && a.length === 1 && a !== o)
      l = `fixed:${a}`;
    else return { grid: e, padShift: 0, style: "none" };
  if (l === "none" || l === "off") return { grid: e, padShift: 0, style: "none" };
  const f = e.length, v = e[0] ? e[0].length : 0, g = f + 2, c = v + 2, i = Array.from({ length: g }, () => new Array(c).fill(o));
  for (let b = 0; b < f; b++) {
    const p = e[b] ?? "", s = i[b + 1];
    if (s)
      for (let S = 0; S < v; S++) s[S + 1] = p[S] || o;
  }
  const y = l.startsWith("fixed:") ? l.slice(6) : l === "hard" ? "K" : null, k = [], d = n === "hair_front" || n === "hair_back" || n === "headwear";
  for (let b = 0; b < g; b++)
    for (let p = 0; p < c; p++) {
      if (((w = i[b]) == null ? void 0 : w[p]) !== o) continue;
      const s = (b + 1 < g ? (x = i[b + 1]) == null ? void 0 : x[p] : void 0) ?? o, S = (b - 1 >= 0 ? (u = i[b - 1]) == null ? void 0 : u[p] : void 0) ?? o, M = (p - 1 >= 0 ? (m = i[b]) == null ? void 0 : m[p - 1] : void 0) ?? o, C = (p + 1 < c ? (h = i[b]) == null ? void 0 : h[p + 1] : void 0) ?? o, A = [s, S, M, C].filter((E) => E !== o);
      if (!A.length) continue;
      if (y) {
        k.push([b, p, y]);
        continue;
      }
      const _ = s !== o ? s : S !== o ? S : A[0] ?? o, R = s !== o && S === o && M === o && C === o, L = S !== o && s === o && M === o && C === o, I = b / Math.max(1, g - 1), P = oo[_];
      R && I <= 0.3 && d && P ? k.push([b, p, P]) : n === "hair_front" && L && I >= 0.42 && I <= 0.85 && (S === "h" || S === "H" || S === "d") ? k.push([b, p, "d"]) : k.push([b, p, no[_] || "K"]);
    }
  for (const [b, p, s] of k) {
    const S = i[b];
    S && (S[p] = s);
  }
  return { grid: i.map((b) => b.join("")), padShift: 1, style: l };
}
function lo(e, n = ".") {
  var k;
  if (!e || !Array.isArray(e.layers)) return [];
  const t = [], o = Pe(e), r = new Map(
    e.layers.filter((d) => d && d.visible !== !1).map((d) => [d.id, d])
  ), a = r.get("head_base");
  if (!a) return t;
  const l = o.get(a.id);
  if (!l) return t;
  const f = Math.round(l.mat[4]), v = Math.round(l.mat[5]), g = r.get("headwear"), c = r.get("hair_front");
  if (g && !g.coverFace && Array.isArray(g.grid) && g.grid.length) {
    const d = o.get(g.id);
    if (d) {
      const w = Math.round(d.mat[5]);
      let x = -1 / 0;
      for (let p = g.grid.length - 1; p >= 0; p--) {
        const s = g.grid[p];
        if ((Array.isArray(s) ? s.join("") : String(s || "")).replaceAll(n, "").trim().length > 0) {
          x = w + p;
          break;
        }
      }
      let u = v;
      if (c && Array.isArray(c.grid) && c.grid.length) {
        const p = o.get(c.id);
        p && (u = Math.min(u, Math.round(p.mat[5])));
      }
      const m = u - x, h = Math.max(0, v + 2 - x), b = Math.min(m - 1, h);
      Number.isFinite(m) && m > 1 && m <= 6 && b > 0 && (g.y = (Number(g.y) || 0) + b, t.push(`headwear 自动下拉 ${b}px 贴合头顶`));
    }
  }
  const i = !!r.get("face_mask"), y = !!(g != null && g.coverFace);
  if (!i && !y) {
    const d = Pe(e), w = (m, h, b, p) => {
      let s = 0;
      for (const S of ["hair_front", "hair_back", "headwear"]) {
        const M = r.get(S);
        if (!M || !Array.isArray(M.grid) || !M.grid.length) continue;
        const C = d.get(M.id);
        if (!C) continue;
        const A = Math.round(C.mat[4]), _ = Math.round(C.mat[5]);
        for (let R = 0; R < M.grid.length; R++) {
          const L = _ + R;
          if (L < b || L > p) continue;
          const I = M.grid[R];
          if (I)
            for (let P = 0; P < I.length; P++) {
              const E = A + P, $ = I[P];
              E >= m && E <= h && $ && $ !== n && $ !== " " && s++;
            }
        }
      }
      return s;
    }, x = w(f - 1, f, v + 1, v + 5), u = w(f + 11, f + 12, v + 1, v + 4);
    if (x === 0 && u === 0) {
      const m = [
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
      if (!!!(c && c.attachSocket === "origin70" && (Number(c.pivotX) || 0) === 0 && (Number(c.pivotY) || 0) === 0) || !c) {
        const b = Array.from({ length: 6 }, () => new Array(14).fill(n));
        for (const [p, s, S] of m) {
          const M = s - 34, C = p - 31;
          if (M >= 0 && M < 6 && C >= 0 && C < 14) {
            const A = b[M];
            A && (A[C] = S);
          }
        }
        e.layers.push({
          id: c ? "hair_sideburns" : "hair_front",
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
          grid: b.map((p) => p.join(""))
        });
      } else {
        const b = Math.round(Number(c.x) || 0), p = Math.round(Number(c.y) || 0), s = ((k = c.grid[0]) == null ? void 0 : k.length) || 0, S = c.grid.length, M = Math.min(b, 31), C = Math.min(p, 34), A = Math.max(b + s - 1, 44), _ = Math.max(p + S - 1, 39), R = Array.from(
          { length: _ - C + 1 },
          () => new Array(A - M + 1).fill(n)
        );
        for (let L = 0; L < S; L++) {
          const I = c.grid[L], P = R[p - C + L];
          if (!(!I || !P))
            for (let E = 0; E < s; E++) {
              const $ = I[E];
              $ && $ !== n && (P[b - M + E] = $);
            }
        }
        for (const [L, I, P] of m) {
          const E = I - C, $ = L - M, B = R[E];
          B && B[$] === n && (B[$] = P);
        }
        c.x = M, c.y = C, c.grid = R.map((L) => L.join(""));
      }
      t.push("露脸角色脸颊两侧无发丝，已自动补齐 3/4 鬓角包裹");
    }
  }
  return t;
}
function co(e, n = ".") {
  var i;
  if (!e || !Array.isArray(e.layers)) return 0;
  const t = Pe(e), o = new Map(
    e.layers.filter((y) => y && y.visible !== !1).map((y) => [y.id, y])
  ), r = o.get("head_base"), a = r ? t.get(r.id) : null, l = a ? Math.round(a.mat[4]) : 32, f = a ? Math.round(a.mat[5]) : 34, v = (y, k) => k >= f + 2 && k <= f + 4 && (y >= l + 1 && y <= l + 3 || y >= l + 9 && y <= l + 10);
  let g = 0;
  const c = (y, k) => {
    const d = o.get(y);
    if (!d || !Array.isArray(d.grid) || !d.grid.length) return;
    const w = t.get(d.id);
    if (!w) return;
    const x = Math.round(w.mat[4]), u = Math.round(w.mat[5]), m = [];
    for (let h = 0; h < d.grid.length; h++) {
      const b = d.grid[h];
      if (b)
        for (let p = 0; p < b.length; p++) {
          const s = b[p];
          if (!s || s === n || s === " ") continue;
          const S = h + 1 < d.grid.length ? d.grid[h + 1] : void 0, M = S ? S[p] : void 0;
          !!(M && M !== n) || m.push([x + p, u + h + 1]);
        }
    }
    if (m.length)
      for (const h of k) {
        const b = o.get(h);
        if (!b || !Array.isArray(b.grid) || !b.grid.length) continue;
        const p = t.get(b.id);
        if (!p) continue;
        const s = Math.round(p.mat[4]), S = Math.round(p.mat[5]), M = an(b.grid), C = b.grid.map(
          (_) => typeof _ == "string" ? _.split("") : _.slice()
        );
        let A = !1;
        for (const [_, R] of m) {
          if (h === "head_base" && v(_, R)) continue;
          const L = R - S, I = _ - s, P = C[L];
          if (!P || I < 0 || I >= P.length) continue;
          const E = P[I], $ = E ? ro[E] : void 0;
          $ && $ !== E && (P[I] = $, A = !0, g++);
        }
        A && (b.grid = M ? C : C.map((_) => _.join("")));
      }
  };
  return (i = o.get("headwear")) != null && i.coverFace || c("headwear", ["hair_front", "head_base"]), c("head_base", ["torso"]), g;
}
function Lt(e) {
  const n = String((e == null ? void 0 : e.id) || "").toLowerCase(), t = String((e == null ? void 0 : e.name) || "").toLowerCase(), o = String((e == null ? void 0 : e.boneRole) || "").toLowerCase();
  if (n === "hair_back") return "hair_back";
  if (n === "hair_front") return "hair_front";
  if (n === "headwear") return "headwear";
  if (n === "face_mask") return "face_mask";
  if (n === "head_base") return "head_base";
  if (n === "acc_back") return "acc_back";
  if (n === "companion") return "companion";
  if (n === "torso") return "torso";
  if (n === "legs") return "legs";
  const r = `${n} ${t} ${o}`;
  return /hair_back|后发/.test(r) ? "hair_back" : /hair_front|前发/.test(r) ? "hair_front" : o === "cape" || /\b(acc_back|cloak|cape|back|wing|tail|banner|bubble|flame)\b|背饰|披风|翼|旗/.test(r) ? "acc_back" : /\b(headwear|headgear|hat|crown|cap)\b|帽|冠|发饰/.test(r) ? "headwear" : o === "head" || /\bhead\b|头/.test(r) ? "head_base" : o === "leg" || /\b(leg|boot)\b|下肢|腿|靴/.test(r) ? "legs" : o === "body" || /\b(torso|body|garb)\b|躯干|身体|服饰/.test(r) ? "torso" : "accessory";
}
function cn(e, n) {
  if (!e || e === "." || e === " ") return null;
  if (typeof e == "string" && e.startsWith("#")) return e;
  const t = n == null ? void 0 : n[e];
  return typeof t == "string" ? t : t != null && t.hex ? t.hex : null;
}
function fo(e, n) {
  var a, l, f, v, g, c, i, y, k, d;
  const t = n.alphabet;
  if (!e) return t.empty;
  const o = e.channel, r = Math.max(0, Math.min(3, Number(e.step) || 0));
  return o === "highlight" ? t.highlight || "W" : o === "outline" ? e.s > 0.22 ? t.garb[3] || "b" : t.ink || "K" : o === "blush" ? ((a = t.blush) == null ? void 0 : a[0]) || "P" : o === "lip" ? ((l = t.lip) == null ? void 0 : l[Math.min(t.lip.length - 1, r)]) || "L" : o === "skin" ? ((f = t.skin) == null ? void 0 : f[Math.min(t.skin.length - 1, r)]) || "F" : o === "eye" ? ((v = t.eye) == null ? void 0 : v[Math.min(t.eye.length - 1, r)]) || "e" : o === "hair" ? ((g = t.hair) == null ? void 0 : g[Math.min(t.hair.length - 1, r)]) || "h" : o === "metal" ? ((c = t.metal) == null ? void 0 : c[Math.min(t.metal.length - 1, r)]) || "M" : o === "trim" ? ((i = t.trim) == null ? void 0 : i[Math.min(t.trim.length - 1, r)]) || "t" : o === "accent" ? ((y = t.accent) == null ? void 0 : y[Math.min(t.accent.length - 1, r)]) || "a" : o === "garb" && e.s > 0.35 && e.h >= 32 && e.h <= 62 && e.l >= 0.32 ? ((k = t.trim) == null ? void 0 : k[Math.min(t.trim.length - 1, r)]) || "t" : ((d = t.garb) == null ? void 0 : d[Math.min(t.garb.length - 1, r)]) || "g";
}
function Be(e, n) {
  const t = Math.abs(e - n) % 360;
  return t > 180 ? 360 - t : t;
}
function Ht(e, n, t) {
  return e >= 210 && n >= 152 && t >= Math.round(e * 0.54) && e - t >= 24 && e - n <= 72 && n - t <= 58;
}
function uo(e, n, t) {
  const o = e >= 220 && n >= 145 && n <= 190 && t >= 100 && t <= 155 && e - n <= 95 && n - t <= 62, r = e >= 188 && n >= 100 && n <= 165 && t >= 95 && t <= 165 && Math.abs(n - t) <= 24 && e - n >= 48;
  return o || r;
}
function ho(e, n, t) {
  return e >= 215 && n >= 105 && n <= 165 && t >= 120 && t <= 185 && e - n >= 70 && t > n;
}
function po(e, n, t) {
  return e >= 175 && n <= 105 && t <= 110 && e - n >= 85;
}
function go(e) {
  var h, b, p;
  const n = Pe(e), t = /* @__PURE__ */ new Map(), o = [], r = [];
  for (let s = 0; s < e.layers.length; s++) {
    const S = e.layers[s];
    if (!S || S.visible === !1 || !Array.isArray(S.grid) || !S.grid.length) continue;
    const M = Lt(S), C = n.get(S.id), A = C ? C.mat[4] : Number(S.x) || 0, _ = C ? C.mat[5] : Number(S.y) || 0;
    r.push({ layer: S, slot: M, tx: A, ty: _ });
    for (let R = 0; R < S.grid.length; R++) {
      const L = S.grid[R];
      if (L)
        for (let I = 0; I < L.length; I++) {
          const P = cn(L[I], e.palette);
          if (!P) continue;
          const E = P.toLowerCase(), $ = A + I, B = _ + R;
          let z = t.get(E);
          if (!z) {
            const [Q, ee, O] = $e(P), [j, K, Z] = Ge(Q, ee, O), T = (0.299 * Q + 0.587 * ee + 0.114 * O) / 255;
            z = {
              hex: P,
              key: E,
              r: Q,
              g: ee,
              b: O,
              h: j,
              s: K,
              l: Z,
              lum: T,
              total: 0,
              headCnt: 0,
              torsoCnt: 0,
              backCnt: 0,
              nearFaceCnt: 0,
              inFaceCnt: 0,
              crownCnt: 0,
              coords: []
            }, t.set(E, z);
          }
          z.total++, M === "head_base" || M === "hair_front" || M === "hair_back" || M === "headwear" ? z.headCnt++ : M === "acc_back" ? z.backCnt++ : z.torsoCnt++, z.coords.push([$, B]), Ht(z.r, z.g, z.b) && o.push([$, B]);
        }
    }
  }
  let a = null;
  if (o.length >= 6) {
    const s = o.map((E) => E[0]).sort((E, $) => E - $), S = o.map((E) => E[1]).sort((E, $) => E - $), M = s[Math.floor(s.length * 0.5)] ?? 0, C = S[Math.floor(S.length * 0.5)] ?? 0, A = o.filter((E) => Math.abs(E[0] - M) <= 7 && Math.abs(E[1] - C) <= 6), _ = A.length >= 4 ? A : o;
    let R = 1 / 0, L = -1 / 0, I = 1 / 0, P = -1 / 0;
    for (const E of _)
      E[0] < R && (R = E[0]), E[0] > L && (L = E[0]), E[1] < I && (I = E[1]), E[1] > P && (P = E[1]);
    a = { minX: R, maxX: L, minY: I, maxY: P, cx: (R + L) * 0.5, cy: (I + P) * 0.5 };
    for (const E of t.values())
      for (const [$, B] of E.coords)
        $ >= R - 1 && $ <= L + 1 && B >= I - 1 && B <= P + 1 && E.inFaceCnt++, $ >= R - 4 && $ <= L + 4 && B >= I - 5 && B <= P + 4 && E.nearFaceCnt++, $ >= R - 5 && $ <= L + 5 && B >= I - 9 && B <= P + 1 && E.crownCnt++;
  }
  const l = /* @__PURE__ */ new Map(), f = [];
  for (const s of t.values()) {
    const S = s.total > 0 ? s.inFaceCnt / s.total : 0, M = s.total > 0 ? s.crownCnt / s.total : 0, C = s.s < 0.12;
    !!a && M >= 0.52 && s.crownCnt >= 6 && s.l >= 0.72 && s.l < 0.97 && s.s < 0.36 ? l.set(s.key, { ...s, channel: "hair", step: 0 }) : s.l >= 0.96 && s.s < 0.15 ? l.set(s.key, { ...s, channel: "highlight", step: 0 }) : s.l <= 0.18 && s.s < 0.28 ? l.set(s.key, { ...s, channel: "outline", step: 3 }) : C ? l.set(s.key, { ...s, channel: "metal", step: 1 }) : a && S >= 0.55 && ho(s.r, s.g, s.b) ? l.set(s.key, { ...s, channel: "blush", step: 0 }) : a && S >= 0.55 && po(s.r, s.g, s.b) ? l.set(s.key, { ...s, channel: "lip", step: 0 }) : Ht(s.r, s.g, s.b) && (!a || S >= 0.25 || s.nearFaceCnt >= 3) || a && (S >= 0.3 || s.nearFaceCnt >= 2 && s.torsoCnt > 0 && s.backCnt === 0) && uo(s.r, s.g, s.b) ? l.set(s.key, { ...s, channel: "skin", step: 1 }) : a && S >= 0.65 && s.total <= 10 && s.l <= 0.62 ? l.set(s.key, { ...s, channel: "eye", step: 1 }) : f.push(s);
  }
  const v = Array.from({ length: 15 }, (s, S) => ({
    idx: S,
    centerHue: S * 24 + 12,
    items: [],
    total: 0,
    nearFace: 0,
    crown: 0,
    torso: 0,
    hueSin: 0,
    hueCos: 0
  }));
  for (const s of f) {
    const S = Math.min(14, Math.floor(s.h % 360 / 24)), M = v[S];
    if (!M) continue;
    M.items.push(s), M.total += s.total, M.nearFace += s.nearFaceCnt, M.crown += s.crownCnt, M.torso += s.torsoCnt;
    const C = s.h * Math.PI / 180;
    M.hueSin += Math.sin(C) * s.total, M.hueCos += Math.cos(C) * s.total;
  }
  const g = v.filter((s) => s.total > 0).map((s) => ({
    ...s,
    meanHue: (Math.atan2(s.hueSin, s.hueCos) * 180 / Math.PI + 360) % 360
  }));
  let c = null;
  g.length && (c = ((h = g.slice().sort(
    (S, M) => M.crown * 3 + M.nearFace * 1.5 + M.total * 0.2 - (S.crown * 3 + S.nearFace * 1.5 + S.total * 0.2)
  )[0]) == null ? void 0 : h.meanHue) ?? null);
  let i = null;
  const y = g.filter(
    (s) => c === null || Be(s.meanHue, c) >= 36
  );
  y.length && (i = ((b = y.slice().sort((S, M) => M.torso * 2 + M.total - (S.torso * 2 + S.total))[0]) == null ? void 0 : b.meanHue) ?? null);
  let k = null;
  const d = y.filter((s) => i === null || Be(s.meanHue, i) >= 34);
  if (d.length) {
    const s = d.filter((M) => M.meanHue >= 22 && M.meanHue <= 66), S = s.length ? s : d;
    S.sort((M, C) => C.total - M.total), k = ((p = S[0]) == null ? void 0 : p.meanHue) ?? null;
  }
  for (const s of f) {
    const S = c !== null ? Be(s.h, c) : 999, M = i !== null ? Be(s.h, i) : 999, C = k !== null ? Be(s.h, k) : 999, A = s.total > 0 ? s.nearFaceCnt / s.total : 0;
    let _ = "accent";
    if (a && S <= 34 && A >= 0.42 && s.backCnt < s.nearFaceCnt)
      _ = "hair";
    else {
      const R = Math.min(S, M, C);
      R <= 38 ? R === S ? _ = "hair" : R === M ? _ = "garb" : _ = "trim" : S <= 50 && s.nearFaceCnt > s.torsoCnt && (_ = "hair");
    }
    l.set(s.key, { ...s, channel: _, step: 1 });
  }
  const w = {};
  for (const s of l.values())
    (w[s.channel] ?? (w[s.channel] = [])).push(s);
  for (const [s, S] of Object.entries(w)) {
    S.sort((I, P) => P.l - I.l);
    const M = S.length, C = S[0], A = S[M - 1];
    if (!C || !A) continue;
    const _ = C.l, R = A.l, L = Math.max(0.08, _ - R);
    for (let I = 0; I < M; I++) {
      const P = S[I];
      if (P)
        if (s === "metal") {
          const E = P.l;
          P.step = E >= 0.78 ? 0 : E >= 0.52 ? 1 : E >= 0.34 ? 2 : 3;
        } else if (M === 1)
          P.step = P.l >= 0.7 ? 0 : P.l <= 0.28 ? 2 : 1;
        else {
          const E = (_ - P.l) / L;
          P.step = Math.min(3, Math.round(E * 3));
        }
    }
  }
  const x = (s, S) => {
    var _;
    const M = w[s];
    if (!(M != null && M.length)) return S;
    const C = M.filter((R) => R.step === 1 || R.step === 2), A = (C.length ? C : M).slice();
    return A.sort((R, L) => L.total - R.total), ((_ = A[0]) == null ? void 0 : _.hex) ?? S;
  }, u = w.skin, m = {
    hair: x("hair", "#885555"),
    eye: x("eye", "#4e78e0"),
    skin: u != null && u.length && u[0] ? u[0].hex : "#ffddbb",
    garb: x("garb", "#4e7248"),
    trim: x("trim", "#f2b830"),
    accent: x("accent", "#dd4444"),
    metal: x("metal", "#94a3b8")
  };
  return { assigned: l, byChannel: w, colors: m, faceBox: a, layerEntries: r };
}
function mo(e, n, t = {}) {
  const o = t.rigLib ?? null, r = e ?? {}, a = (x) => {
    if (!x || !r.metal) return x;
    const [u, m, h] = $e(r.metal), [, b, p] = Ge(u, m, h);
    return b < 0.12 && p >= 0.45 && (x.S = { ...x.S || {}, hex: "#e2e4e8" }, x.M = { ...x.M || {}, hex: "#a8acb4" }, x.D = { ...x.D || {}, hex: "#6e727a" }, x.O = { ...x.O || {}, hex: "#40444c" }), x;
  };
  if (o && typeof o.buildProceduralPalettes == "function") {
    const { cqPalette: x, mvuPalette: u } = o.buildProceduralPalettes(null, null, "NEUTRAL", !1, {
      hair: r.hair,
      eye: r.eye,
      skin: r.skin,
      blush: r.blush,
      garbMain: r.garb || r.garbMain,
      garbTrim: r.trim || r.garbTrim,
      accent: r.accent,
      metal: r.metal
    });
    return { palette: a(x), mvuPalette: u ?? null };
  }
  const l = (x, u) => nt(x || u), f = l(r.hair, "#885555"), v = l(r.garb || r.garbMain, "#4e7248"), g = l(r.trim || r.garbTrim, "#f2b830"), c = l(r.metal, "#94a3b8"), i = l(r.accent, "#dd4444"), y = l(r.eye, "#4e78e0"), k = r.skin || "#ffddbb", d = l(k, "#ffddbb");
  return { palette: a({
    K: { hex: "#332233" },
    W: { hex: "#f8faf8" },
    Y: { hex: "#ccccbb" },
    I: { hex: "#f8f6ee" },
    H: { hex: f.hi },
    h: { hex: f.mid },
    d: { hex: f.dark },
    u: { hex: f.selout },
    G: { hex: v.hi },
    g: { hex: v.mid },
    c: { hex: v.dark },
    b: { hex: v.selout },
    T: { hex: g.hi },
    t: { hex: g.mid },
    r: { hex: g.dark },
    x: { hex: g.selout },
    S: { hex: c.hi },
    M: { hex: c.mid },
    D: { hex: c.dark },
    O: { hex: c.selout },
    A: { hex: i.hi },
    a: { hex: i.mid },
    v: { hex: i.dark },
    z: { hex: i.selout },
    F: { hex: k },
    f: { hex: d.dark },
    s: { hex: d.selout },
    k: { hex: "#775566" },
    P: { hex: r.blush === "none" ? k : r.blush || "#ff8899" },
    L: { hex: "#ee4444" },
    l: { hex: "#aa3355" },
    E: { hex: "#554444" },
    e: { hex: y.mid },
    q: { hex: y.dark }
  }), mvuPalette: null };
}
function bo(e, n, t = {}) {
  if (!e || !Array.isArray(e.layers)) throw new Error("无效的 Rig 对象，无法转译");
  const o = Ze(n), r = Te(e), a = [
    "head_base",
    "headwear",
    "hair_front",
    "hair_back",
    "torso",
    "legs",
    "acc_back",
    "accessory"
  ], l = go(r), f = [];
  let v = 0;
  for (let u = 0; u < r.layers.length; u++) {
    const m = r.layers[u];
    if (!m || m.visible === !1 || !Array.isArray(m.grid) || !m.grid.length) continue;
    const h = Lt(m), b = [];
    let p = 0;
    const s = /* @__PURE__ */ new Set();
    for (let L = 0; L < m.grid.length; L++) {
      const I = m.grid[L];
      if (!I) continue;
      let P = "";
      for (let E = 0; E < I.length; E++) {
        const $ = cn(I[E], r.palette);
        if (!$) {
          P += o.alphabet.empty;
          continue;
        }
        const B = l.assigned.get($.toLowerCase()), z = fo(B, o);
        P += z, z !== o.alphabet.empty && (p++, s.add(z));
      }
      b.push(P);
    }
    if (p === 0) continue;
    v += p;
    const S = Rt(b), M = S.empty ? b : at(S.grid), C = M.length, A = M[0] ? M[0].length : 0, _ = Mt(o, h), R = A > (_.maxW || 24) || C > (_.maxH || 24);
    f.push({
      slot: h,
      id: m.id,
      name: m.name || _.label || m.id,
      parentId: m.parentId || null,
      attachSocket: m.attachSocket || (_.socket && _.socket !== "root" ? _.socket : null),
      x: Number(((Number(m.x) || 0) + (S.empty ? 0 : S.offsetX)).toFixed(2)),
      y: Number(((Number(m.y) || 0) + (S.empty ? 0 : S.offsetY)).toFixed(2)),
      pivot: [Number((m.pivotX ?? 0.5).toFixed(3)), Number((m.pivotY ?? 0.5).toFixed(3))],
      zIndex: typeof m.zIndex == "number" ? m.zIndex : _.zIndex || u * 10,
      width: A,
      height: C,
      opaquePixels: p,
      usedTokens: Array.from(s),
      recommendPrimitives: !!(R || _.mode === "primitives_preferred"),
      grid: M
    });
  }
  f.sort((u, m) => {
    const h = a.indexOf(u.slot), b = a.indexOf(m.slot);
    return (h < 0 ? 99 : h) - (b < 0 ? 99 : b);
  });
  const g = l.colors, c = { partCount: f.length, totalOpaque: v }, i = {
    schema: "MVU_ISOLATED_REF_V1",
    ruleId: o.id,
    name: r.name || "未命名参考图",
    stageW: r.stageW,
    stageH: r.stageH,
    colors: g,
    parts: f,
    stats: c
  }, y = [
    `@MVU_ISOLATED_REF_V1 | rule: ${o.id} | name: ${i.name} | stage: ${i.stageW}x${i.stageH}`,
    `@COLORS hair:${g.hair} eye:${g.eye} skin:${g.skin} garb:${g.garb} trim:${g.trim} accent:${g.accent} metal:${g.metal}`,
    ""
  ], k = Pe(r), d = l.faceBox ? Math.round(32 - l.faceBox.minX) : null, w = l.faceBox ? Math.round(34 - l.faceBox.minY) : null, x = t != null && t.slotNotes && typeof t.slotNotes == "object" ? t.slotNotes : {};
  for (const u of f) {
    const m = u.attachSocket || "root", h = u.parentId || "null", b = u.recommendPrimitives ? " | hint: primitives_preferred" : "", p = String(x[u.id] ?? x[u.slot] ?? "").replace(/[|\r\n[\]]+/g, " ").trim(), s = p ? ` | desc: ${p}` : "";
    let S = "";
    if (d !== null && w !== null) {
      const A = k.get(u.id), _ = r.layers.find((E) => E.id === u.id), R = u.x - (Number(_ == null ? void 0 : _.x) || 0), L = u.y - (Number(_ == null ? void 0 : _.y) || 0), I = (A ? A.mat[4] : u.x) + R, P = (A ? A.mat[5] : u.y) + L;
      S = ` | ref70: (${Math.round(I + d)},${Math.round(P + w)})`;
    }
    const M = Zn(u.slot, u.width, u.height ?? 0, u.x, u.y);
    if ((t != null && t.format ? t.format : "y_delta") === "y_delta") {
      const A = Un(u.grid, {
        emptyChar: o.alphabet.empty,
        keyframeInterval: 6
      });
      y.push(
        `=== [SLOT: ${u.slot} | id: ${u.id} | size: ${u.width}x${u.height ?? 0} | anchor: ${M} | format: y_delta | socket: ${m} | parent: ${h} | pos: (${u.x},${u.y})${S} | pivot: (${u.pivot[0]},${u.pivot[1]}) | z: ${u.zIndex}${s}${b}] ===`
      );
      for (const _ of A) y.push(_);
    } else {
      y.push(
        `=== [SLOT: ${u.slot} | id: ${u.id} | size: ${u.width}x${u.height ?? 0} | anchor: ${M} | socket: ${m} | parent: ${h} | pos: (${u.x},${u.y})${S} | pivot: (${u.pivot[0]},${u.pivot[1]}) | z: ${u.zIndex}${s}${b}] ===`
      );
      for (const A of u.grid) y.push(A);
    }
    y.push(`=== [/SLOT: ${u.slot}] ===`), y.push("");
  }
  return { bundle: i, isolatedText: y.join(`
`).trim(), stats: c };
}
function Wt(e, n = {}) {
  var C, A;
  const t = n && typeof n == "object" ? n : {}, o = t.autoFix !== !1, r = Ze(t.ruleProfile), a = [], l = [], f = [];
  if (!e || !Array.isArray(e.layers))
    return {
      ok: !1,
      score: 0,
      errors: ["无效的 Rig 对象"],
      warnings: l,
      fixes: f,
      summary: "校验失败"
    };
  const v = (_) => {
    if (typeof _ != "string" || !_.startsWith("#")) return !1;
    const [R, L, I] = $e(_);
    return R <= 12 && L <= 12 && I <= 12;
  };
  if (e.palette && typeof e.palette == "object")
    for (const [_, R] of Object.entries(e.palette)) {
      const L = typeof R == "string" ? R : R == null ? void 0 : R.hex;
      v(L) && (o ? (typeof R == "string" ? e.palette[_] = { hex: "#332233" } : R && (R.hex = "#332233"), f.push(`色板 [${_}] 死黑 ${String(L)} 已自动替换为 CQ 暖深墨 #332233`)) : l.push(`色板 [${_}] 使用了禁用的死黑 ${String(L)}`));
    }
  for (const _ of e.layers)
    if (!(!(_ != null && _.paletteOverride) || typeof _.paletteOverride != "object"))
      for (const [R, L] of Object.entries(_.paletteOverride)) {
        const I = typeof L == "string" ? L : L == null ? void 0 : L.hex;
        v(I) && (o ? (typeof L == "string" ? _.paletteOverride[R] = "#332233" : L && (L.hex = "#332233"), f.push(`图层 ${_.id} 覆写色 [${R}] 死黑 ${String(I)} 已替换为 CQ 暖深墨 #332233`)) : l.push(`图层 ${_.id} 覆写色 [${R}] 使用了禁用的死黑 ${String(I)}`));
      }
  const g = /* @__PURE__ */ new Set(["head_base", "head"]);
  for (const _ of e.layers) {
    if (!_ || _.visible === !1 || !Array.isArray(_.grid) || !_.grid.length) {
      l.push(`图层 ${_ ? _.id : "?"} 为空`);
      continue;
    }
    const R = Lt(_), L = r.slots[R], I = _.grid.length, P = _.grid[0] ? _.grid[0].length : 0;
    if (L && (P > L.maxW + 6 || I > L.maxH + 6) && l.push(
      `槽位 ${R} (${P}×${I}) 超出协议建议红线 (${L.maxW}×${L.maxH})`
    ), !(g.has(_.id) || _.blendMode === "add" || _.rimStyle === "none" || /bubble|spark|halo|mote|star|banner|flag|wing|星|旗|光|焰/i.test(
      String(_.name || _.id || "")
    )) && P >= 3 && I >= 3) {
      const $ = (ee, O) => {
        if (ee < 0 || ee >= I || O < 0 || O >= P) return !1;
        const j = _.grid[ee], K = j ? j[O] : void 0;
        return !!(K && K !== "." && K !== " ");
      };
      let B = 0;
      const z = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1]
      ], Q = [];
      for (let ee = 0; ee < I; ee++)
        for (let O = 0; O < P; O++) {
          if (!$(ee, O)) continue;
          let j = 0;
          for (const [K, Z] of z)
            if ($(ee + Z, O + K)) {
              j++;
              break;
            }
          j === 0 && Q.push([ee, O]);
        }
      if (Q.length > 0 && Q.length <= 6)
        if (o) {
          if (an(_.grid))
            for (const [ee, O] of Q) {
              const j = _.grid[ee];
              j && (j[O] = ".", B++);
            }
          else if (Bn(_.grid))
            for (const [ee, O] of Q) {
              const j = _.grid[ee];
              j !== void 0 && (_.grid[ee] = `${j.slice(0, O)}.${j.slice(O + 1)}`, B++);
            }
          f.push(`图层 ${_.id} 自动清理 ${B} 个孤立 1×1 噪点`);
        } else
          l.push(`图层 ${_.id} 存在 ${Q.length} 个孤立 1×1 噪点`);
    }
  }
  const c = e.layers.find((_) => _ && _.id === "head_base" && _.visible !== !1), i = e.layers.find((_) => _ && _.id === "headwear" && _.visible !== !1);
  if (c && i && !i.coverFace && Array.isArray(i.grid) && i.grid.length) {
    const _ = () => {
      const L = Pe(e), I = L.get(c.id), P = L.get(i.id);
      if (!I || !P) return 0;
      const E = Math.round(I.mat[4]), $ = Math.round(I.mat[5]), B = /* @__PURE__ */ new Set();
      for (let O = 3; O <= 4; O++)
        for (const j of [1, 2, 3, 9, 10]) B.add(`${E + j},${$ + O}`);
      const z = Math.round(P.mat[4]), Q = Math.round(P.mat[5]);
      let ee = 0;
      for (let O = 0; O < i.grid.length; O++) {
        const j = i.grid[O];
        if (j)
          for (let K = 0; K < j.length; K++) {
            const Z = j[K];
            Z && Z !== "." && B.has(`${z + K},${Q + O}`) && ee++;
          }
      }
      return ee;
    };
    let R = _();
    if (R >= 2 && o) {
      const L = Number(i.y) || 0;
      let I = 0;
      for (let P = 1; P <= 4; P++) {
        i.y = L - P;
        const E = _();
        if (E < R) {
          if (R = E, I = P, R < 2) break;
        } else {
          i.y = L - I;
          break;
        }
      }
      I > 0 && f.push(`headwear 遮挡眼区，已自动上移 ${I}px 避让`);
    }
    R >= 2 && l.push(`headwear 仍遮挡 ${R} 个眼部像素（建议削薄帽檐或调小高度）`);
  }
  const y = e.layers.find((_) => _ && _.id === "hair_front" && _.visible !== !1);
  if (c && y && Array.isArray(y.grid) && y.grid.length) {
    const _ = Pe(e), R = _.get(c.id), L = _.get(y.id);
    if (R && L) {
      const I = Math.round(R.mat[4]), P = Math.round(R.mat[5]), E = /* @__PURE__ */ new Set();
      for (let Q = 3; Q <= 4; Q++)
        for (const ee of [2, 3, 9]) E.add(`${I + ee},${P + Q}`);
      const $ = Math.round(L.mat[4]), B = Math.round(L.mat[5]);
      let z = 0;
      for (let Q = 0; Q < y.grid.length; Q++) {
        const ee = y.grid[Q];
        if (ee)
          for (let O = 0; O < ee.length; O++) {
            const j = ee[O];
            j && j !== "." && E.has(`${$ + O},${B + Q}`) && z++;
          }
      }
      z >= 2 && l.push(`槽位 hair_front 刘海遮挡 ${z} 个眼瞳像素`);
    }
  }
  if ((C = e.palette) != null && C.h && e.palette.g) {
    const _ = e.palette.h, R = e.palette.g, L = typeof _ == "string" ? _ : _.hex, I = typeof R == "string" ? R : R.hex;
    if (L && I) {
      const [P, E, $] = $e(L), [B, z, Q] = $e(I);
      if (Math.sqrt(0.3 * (P - B) ** 2 + 0.59 * (E - z) ** 2 + 0.11 * ($ - Q) ** 2) < 28)
        if (o) {
          const [, , O] = Ge(P, E, $), [j, K, Z] = Ge(B, z, Q), T = O <= 0.45 ? Math.min(0.82, Math.max(Z + 0.22, 0.56)) : Math.max(0.18, Math.min(Z - 0.22, 0.34)), [W, G, te] = wn(j, Math.min(0.85, K + 0.06), T), ne = kn(W, G, te, 255), N = nt(ne, { hueShiftHi: 10, hueShiftLo: 14 }), oe = (ie, le) => {
            const de = e.palette[ie];
            de && (typeof de == "string" ? e.palette[ie] = { hex: le } : de.hex = le);
          };
          oe("G", N.hi), oe("g", N.mid), oe("c", N.dark), oe("b", N.selout), f.push(`发色与服饰色距过近，已自动拉开服饰明度至 ${ne}`);
        } else
          l.push(`发色(${L})与服饰主色(${I})对比度偏低，轮廓易黏连`);
    }
  }
  const k = (_) => {
    if (!_ || !Array.isArray(_.grid)) return 0;
    let R = 0;
    for (const L of _.grid)
      if (L)
        for (let I = 0; I < L.length; I++) {
          const P = L[I];
          P && P !== "." && P !== " " && R++;
        }
    return R;
  }, d = Pe(e), w = (_, R) => {
    var E;
    const L = R.get(_.id);
    if (!L || !Array.isArray(_.grid) || !_.grid.length) return null;
    const I = Math.round(L.mat[4]), P = Math.round(L.mat[5]);
    return {
      minX: I,
      maxX: I + (((E = _.grid[0]) == null ? void 0 : E.length) || 0) - 1,
      minY: P,
      maxY: P + _.grid.length - 1
    };
  }, x = e.layers.find((_) => _ && _.id === "head_base" && _.visible !== !1), u = e.layers.find((_) => _ && _.id === "hair_front" && _.visible !== !1), m = e.layers.find((_) => _ && _.id === "hair_back" && _.visible !== !1), h = e.layers.find((_) => _ && _.id === "torso" && _.visible !== !1), b = e.layers.find((_) => _ && _.id === "headwear" && _.visible !== !1);
  if (x) {
    const _ = w(x, d);
    if (k(x) < 20 && l.push("槽位 head_base 有效像素过少，裸脸不完整"), u) {
      const R = w(u, d);
      k(u) < 16 && l.push("槽位 hair_front 像素过少，疑似贴头皮或串槽"), _ && R && (R.maxY < _.minY - 1 || R.minY > _.maxY) && l.push("槽位 hair_front 与 head_base 脱节悬空");
    }
    if (m && k(m) > 0 && k(m) < 10 && l.push("槽位 hair_back 仅剩微小残片，疑似被其他槽位吞并"), b && _) {
      const R = w(b, d), L = u ? Math.min(_.minY, ((A = w(u, d)) == null ? void 0 : A.minY) ?? _.minY) : _.minY;
      R && R.maxY < L - 3 && l.push("槽位 headwear 悬空脱离头顶");
    }
    if (h && _) {
      const R = w(h, d);
      R && Math.abs(R.minY - (_.maxY + 1)) > 3 && l.push("槽位 torso 与 head_base 颈部衔接错位");
    }
  }
  {
    const _ = e.layers.map((E, $) => ({ L: E, z: typeof E.zIndex == "number" ? E.zIndex : $ * 10 })).filter((E) => E.L && E.L.visible !== !1 && Array.isArray(E.L.grid) && E.L.grid.length), R = (E) => {
      const $ = d.get(E.id), B = /* @__PURE__ */ new Set();
      if (!$) return B;
      const z = Math.round($.mat[4]), Q = Math.round($.mat[5]);
      for (let ee = 0; ee < E.grid.length; ee++) {
        const O = E.grid[ee];
        if (O)
          for (let j = 0; j < O.length; j++) {
            const K = O[j];
            K && K !== "." && K !== " " && B.add(`${z + j},${Q + ee}`);
          }
      }
      return B;
    }, L = new Map(
      _.map((E) => [E.L.id, R(E.L)])
    );
    ((E, $) => {
      const B = _.find((O) => O.L.id === E);
      if (!B) return;
      const z = L.get(E);
      if (!z || z.size < 16) return;
      let Q = 0;
      for (const O of z) {
        let j = !1;
        for (const K of _) {
          const Z = L.get(K.L.id);
          if (K.z > B.z && Z && Z.has(O)) {
            j = !0;
            break;
          }
        }
        j || Q++;
      }
      const ee = Q / z.size;
      ee < $ && l.push(
        `槽位 ${E} 被上层遮挡过多（可见率 ${Math.round(ee * 100)}%），建议调整位置或拆分至 companion 槽`
      );
    })("acc_back", 0.35);
    const P = L.get("companion");
    if (P && P.size >= 8) {
      const E = L.get("head_base") || /* @__PURE__ */ new Set(), $ = L.get("headwear") || /* @__PURE__ */ new Set();
      let B = 0;
      for (const z of P) (E.has(z) || $.has(z)) && B++;
      B / P.size > 0.35 && l.push(
        `槽位 companion 与头部/头饰重叠过多（重叠率 ${Math.round(B / P.size * 100)}%），建议向侧边挪开`
      );
    }
    if (x && b) {
      const E = w(x, d), $ = w(b, d);
      if (E && $) {
        const B = (E.minX + E.maxX) * 0.5, z = ($.minX + $.maxX) * 0.5;
        Math.abs(z - B) > 7 && l.push(
          `槽位 headwear 质心偏离角色中轴 ${Math.round(Math.abs(z - B))}px，建议微调 dx 贴合 3/4 头顶重心`
        );
      }
    }
  }
  const p = [];
  for (const _ of l) {
    const R = _.match(/槽位\s+([a-z_]+)/) || _.match(
      /^(headwear|face_mask|hair_front|hair_back|torso|acc_back|prop_front|companion|accessory)/
    );
    R != null && R[1] && !p.includes(R[1]) && p.push(R[1]), _.includes("对比度偏低") && !p.includes("colors") && p.push("colors");
  }
  const s = Jt(e);
  s.ok || a.push(...s.errors), s.warnings.length && l.push(...s.warnings);
  const S = Math.max(0, 100 - a.length * 40 - l.length * 10), M = a.length ? `错误 ${a.length} · 告警 ${l.length}` : l.length ? `评分 ${S} · 告警 ${l.length} · 自动修复 ${f.length}` : `评分 ${S} · 美学校验通过${f.length ? ` (自动修复 ${f.length})` : ""}`;
  return { ok: a.length === 0, score: S, errors: a, warnings: l, fixes: f, failedSlots: p, summary: M };
}
function xo(e, n = {}) {
  const t = n && typeof n == "object" ? n : {}, o = Ze(t.ruleProfile), r = String(t.aestheticRuleText || "").trim() || o.aesthetics.map((g, c) => `${c + 1}. ${g}`).join(`
`), a = String(t.isolatedRefText || "").trim(), l = String(t.extraPrompt || "").trim(), f = [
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
`), v = [];
  return a && v.push(
    `【参考图风格与配色线索（仅参考比例层次与色阶密度）】
` + Jn(a).slice(0, 4200)
  ), v.push(
    `【本次角色创作需求】
` + (String(e).trim() || "创作一位具有鲜明发型、服饰层次与辨识度配饰的二头身像素角色。")
  ), l && v.push(`【额外画风/配色补充】
${l}`), v.push("请在 unified32 坐标系内一次性输出完整的单个合法 MVU_UNIVERSAL_1D_V3 JSON 对象。"), [
    { role: "system", content: f },
    { role: "user", content: v.join(`

`) }
  ];
}
function yo(e, n = "") {
  const t = String(e).trim();
  let o = {};
  if (n)
    try {
      o = sn(n).colors || {};
    } catch {
    }
  const r = /男|少年|大叔|硬汉/.test(t), a = t.replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g, "").slice(0, 6) || "中性素体";
  return JSON.stringify({
    schema: "MVU_UNIVERSAL_1D_V3",
    coordSpace: "unified32",
    name: a,
    colors: {
      hair: o.hair || "#94a3b8",
      eye: o.eye || "#5c7cfa",
      skin: o.skin || "#f8d8ba",
      blush: r ? "none" : "auto",
      garb: o.garb || "#526072",
      trim: o.trim || "#d4a246",
      accent: o.accent || "#4dabf7",
      metal: o.metal || "#cbd5e1"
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
function vo(e, n = null, t = "g") {
  const o = String(e ?? "").trim();
  if (!o || o === "." || o === " ") return ".";
  if (o.length === 1) return o === "m" ? "M" : o;
  const r = o.toLowerCase(), a = ao[r];
  if (a) return a;
  if (o.startsWith("#") && n && typeof n == "object") {
    const [l, f, v] = $e(o);
    let g = t, c = 1 / 0;
    for (const [i, y] of Object.entries(n)) {
      if (i.length !== 1 || i === ".") continue;
      const k = typeof y == "string" ? y : y == null ? void 0 : y.hex;
      if (!k) continue;
      const [d, w, x] = $e(k), u = 0.3 * (l - d) ** 2 + 0.59 * (f - w) ** 2 + 0.11 * (v - x) ** 2;
      u < c && (c = u, g = i);
    }
    return g;
  }
  return t;
}
function wo(e, n, t) {
  if (!Array.isArray(e)) return [];
  const o = t === "hair_front" || t === "hair_back" ? "h" : t === "face_mask" || t === "prop_front" ? "M" : t === "companion" ? "a" : "g";
  return e.map((r) => {
    if (!r || typeof r != "object") return r;
    const a = String(r.op || "").toLowerCase();
    if (r.erase === !0 || a === "cut" || a === "carve") return r;
    const l = r.color != null ? r.color : r.token;
    if (l == null) return r;
    const f = vo(l, n, o);
    return f === l ? r : Object.assign({}, r, { color: f });
  });
}
function ko(e, n, t = ".", o = {}) {
  const r = Number(o.defaultW) || n.maxW || 24, a = Number(o.defaultH) || n.maxH || 24, l = o.palette ?? null, f = o.slotKey || "", v = (i, y) => {
    var p;
    const k = i.filter((s) => {
      var S, M;
      return ((S = s.grid) == null ? void 0 : S.length) && ((M = s.grid[0]) == null ? void 0 : M.length);
    });
    if (!k.length) return { grid: [], offX: 0, offY: 0 };
    if (k.length === 1) {
      const s = k[0];
      if (s) return { grid: s.grid, offX: s.dx || 0, offY: s.dy || 0 };
    }
    let d = 1 / 0, w = 1 / 0, x = -1 / 0, u = -1 / 0;
    for (const s of k) {
      const S = s.grid.length, M = ((p = s.grid[0]) == null ? void 0 : p.length) ?? 0;
      s.dx < d && (d = s.dx), s.dy < w && (w = s.dy), s.dx + M > x && (x = s.dx + M), s.dy + S > u && (u = s.dy + S);
    }
    const m = Math.max(1, x - d), h = Math.max(1, u - w), b = Array.from({ length: h }, () => new Array(m).fill(y));
    for (const s of k)
      for (let S = 0; S < s.grid.length; S++) {
        const M = s.grid[S] ?? "", C = b[S + s.dy - w];
        if (C)
          for (let A = 0; A < M.length; A++) {
            const _ = M[A];
            _ && _ !== y && _ !== " " && (C[A + s.dx - d] = _);
          }
      }
    return { grid: b.map((s) => s.join("")), offX: d, offY: w };
  }, g = (i) => {
    if (!i || typeof i != "object") return { grid: [], offX: 0, offY: 0 };
    let y = [];
    if (Array.isArray(i.primitives) && i.primitives.length) {
      const w = Number(i.w) || Number(e.w) || r, x = Number(i.h) || Number(e.h) || a, u = wo(i.primitives, l, f);
      y = at(
        Mn(w, x, u, {
          matrix: !1,
          mirrorX: !!i.mirrorX
        })
      );
      const m = u.some(
        (p) => p && (p.color === "." || p.erase === !0 || p.op === "cut" || p.op === "carve")
      ), h = u.some(
        (p) => p && /^(poly|polygon|rotellipse|rotated_ellipse|ellipse|circle)$/i.test(String(p.op || ""))
      ), b = e.rimStyle === "none" || e.blendMode === "add";
      i.cleanup !== !1 && (y = at(
        _n(y, {
          fillPinholes: !m,
          removeOrphans: !b,
          pruneSpurs: h && !m && !b
        })
      ));
    }
    const k = tt(i), d = k.length ? st(k, t, Number(i.w) || 0) : [];
    return y.length && d.length ? v(
      [
        { grid: y, dx: 0, dy: 0 },
        { grid: d, dx: Math.round(Number(i.yDx) || 0), dy: Math.round(Number(i.yDy) || 0) }
      ],
      t
    ) : { grid: y.length ? y : d, offX: 0, offY: 0 };
  };
  if (Array.isArray(e.subShapes) && e.subShapes.length) {
    const i = [], y = g(e);
    y.grid.length && i.push({ grid: y.grid, dx: y.offX, dy: y.offY });
    for (const d of e.subShapes) {
      const w = g(d);
      w.grid.length && i.push({
        grid: w.grid,
        dx: Math.round(Number(d.dx) || 0) + w.offX,
        dy: Math.round(Number(d.dy) || 0) + w.offY
      });
    }
    const k = v(i, t);
    return {
      grid: Xt(k.grid, t),
      offX: k.offX,
      offY: k.offY
    };
  }
  const c = g(e);
  return { grid: Xt(c.grid, t), offX: c.offX, offY: c.offY };
}
function it(e) {
  if (!we(e)) return {};
  const n = (t) => typeof e[t] == "string" ? e[t] : void 0;
  return {
    hair: n("hair"),
    eye: n("eye"),
    skin: n("skin"),
    blush: n("blush"),
    garb: n("garb"),
    garbMain: n("garbMain"),
    trim: n("trim"),
    garbTrim: n("garbTrim"),
    accent: n("accent"),
    metal: n("metal")
  };
}
function So(e) {
  const n = (a) => typeof e[a] == "string" ? e[a] : void 0, t = (a) => typeof e[a] == "number" ? e[a] : void 0, o = (a) => typeof e[a] == "boolean" ? e[a] : void 0, r = (a) => {
    if (!Array.isArray(a)) return;
    const l = [];
    for (const f of a)
      Array.isArray(f) && f.length >= 2 ? l.push([Number(f[0]) || 0, Number(f[1]) || 0]) : we(f) && l.push({ x: Number(f.x) || 0, y: Number(f.y) || 0 });
    return l;
  };
  return {
    op: String(e.op ?? ""),
    color: n("color"),
    c: n("c"),
    token: n("token"),
    erase: o("erase"),
    mirrorX: o("mirrorX"),
    filled: o("filled"),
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
function ze(e) {
  if (typeof e == "string") return e;
  if (Array.isArray(e)) return e.map((n) => String(n ?? ""));
}
function dn(e) {
  const n = (g) => typeof e[g] == "string" ? e[g] : void 0, t = (g) => typeof e[g] == "number" ? e[g] : void 0, o = (g) => typeof e[g] == "boolean" ? e[g] : void 0, r = n("alignX"), a = n("alignY"), l = e.autoShade, f = e.autoRim, v = {
    id: n("id"),
    name: n("name"),
    anchor: n("anchor"),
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
    socket: n("socket"),
    coordSpace: n("coordSpace"),
    coverFace: o("coverFace"),
    eyeSafe: o("eyeSafe"),
    autoShade: typeof l == "boolean" || l === "auto" || l === "force" ? l : void 0,
    rimStyle: n("rimStyle"),
    autoRim: typeof f == "boolean" || typeof f == "string" ? f : void 0,
    blendMode: typeof e.blendMode == "string" ? zn(e.blendMode) : void 0,
    skipOutline: o("skipOutline"),
    flipX: o("flipX"),
    flipY: o("flipY"),
    mirrorX: o("mirrorX"),
    cleanup: o("cleanup"),
    yRows: ze(e.yRows),
    rows: ze(e.rows),
    lines: ze(e.lines),
    grid: ze(e.grid),
    pixels: ze(e.pixels),
    colors: we(e.colors) ? it(e.colors) : void 0,
    colorsOverride: we(e.colorsOverride) ? it(e.colorsOverride) : void 0
  };
  if (Array.isArray(e.primitives)) {
    const g = [];
    for (const c of e.primitives)
      we(c) && typeof c.op == "string" && g.push(So(c));
    v.primitives = g;
  }
  if (Array.isArray(e.subShapes)) {
    const g = [];
    for (const c of e.subShapes)
      we(c) && g.push(dn(c));
    v.subShapes = g;
  }
  return v;
}
function Mo(e, n) {
  if (!we(e)) return null;
  const t = typeof e.slot == "string" ? e.slot : "accessory", o = typeof e.id == "string" ? e.id : `${t}_${n}`, r = e.pivot, a = Array.isArray(r) && r.length >= 2 ? [Number(r[0]), Number(r[1])] : [0.5, 0.5], l = Array.isArray(e.yRows) ? e.yRows.map((v) => String(v ?? "")) : void 0, f = Array.isArray(e.grid) ? e.grid.map((v) => String(v ?? "")) : [];
  return {
    slot: t,
    id: o,
    name: typeof e.name == "string" ? e.name : void 0,
    desc: typeof e.desc == "string" ? e.desc : void 0,
    parentId: typeof e.parentId == "string" ? e.parentId : null,
    attachSocket: typeof e.attachSocket == "string" ? e.attachSocket : null,
    x: Number(e.x) || 0,
    y: Number(e.y) || 0,
    pivot: a,
    zIndex: typeof e.zIndex == "number" ? e.zIndex : n * 10,
    width: Number(e.width) || 0,
    flipX: !!e.flipX,
    flipY: !!e.flipY,
    yRows: l,
    grid: f
  };
}
function _t(e, n, t = {}) {
  const o = Ze(n), r = [];
  let a;
  if (typeof e == "string") {
    const l = e.replace(Et, "").replace(/^```(?:json|javascript|js|text)?\s*/i, "").replace(/\s*```$/i, "").trim();
    if (l.includes("{") && !l.startsWith("@MVU_ISOLATED_REF_V1") && !l.startsWith("=== [SLOT:"))
      a = Vn(l);
    else {
      const f = sn(l);
      a = {
        schema: f.schema,
        ruleId: f.ruleId,
        name: f.name,
        stageW: f.stageW,
        stageH: f.stageH,
        colors: f.colors,
        parts: f.parts
      };
    }
  } else if (we(e))
    a = e;
  else
    throw new Error("不支持的反编译输入类型");
  if (a.schema === "MVU_ISOLATED_REF_V1" || Array.isArray(a.parts)) {
    const l = Array.isArray(a.parts) ? a.parts : [], f = [];
    for (let m = 0; m < l.length; m++) {
      const h = Mo(l[m], m);
      h && f.push(h);
    }
    const { palette: v, mvuPalette: g } = mo(
      it(a.colors),
      o,
      t
    ), c = new Set(f.map((m) => m.id)), i = {
      head_base: "head",
      headwear: "accessory",
      hair_front: "hair",
      hair_back: "hair",
      torso: "body",
      legs: "leg",
      acc_back: "cape",
      accessory: "accessory"
    }, y = f.map((m, h) => {
      const b = Mt(o, m.slot), p = Array.isArray(m.yRows) && m.yRows.length ? st(m.yRows, o.alphabet.empty, m.width || 0) : st(m.grid || [], o.alphabet.empty, m.width || 0), s = m.parentId && c.has(m.parentId) ? m.parentId : null, S = {
        id: m.id || `${m.slot}_${h}`,
        name: m.name || `${b.label}·反编译`,
        boneRole: i[m.slot] || "accessory",
        parentId: s,
        x: Number(m.x) || 0,
        y: Number(m.y) || 0,
        angle: 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: Array.isArray(m.pivot) ? Number(m.pivot[0]) : 0.5,
        pivotY: Array.isArray(m.pivot) ? Number(m.pivot[1]) : 0.5,
        zIndex: typeof m.zIndex == "number" ? m.zIndex : b.zIndex || h * 10,
        flipX: !!m.flipX,
        flipY: !!m.flipY,
        opacity: 1,
        visible: !0,
        locked: !1,
        blendMode: "normal",
        skipOutline: !1,
        grid: p
      };
      return s && m.attachSocket && m.attachSocket !== "root" && !String(m.attachSocket).includes(".") && (S.attachSocket = m.attachSocket), S;
    }), k = {
      id: `dec_${Date.now().toString(36)}`,
      name: typeof a.name == "string" && a.name ? a.name : "反编译角色",
      stageW: Number(a.stageW) || 32,
      stageH: Number(a.stageH) || 32,
      outlineMode: "none",
      outlineRatio: 0.2,
      palette: v,
      mvuPalette: g || void 0,
      layers: y
    }, d = Sn(k), w = !d.empty && (d.minX < 0 || d.minY < 0 || d.maxX > k.stageW || d.maxY > k.stageH), x = t.autoFit === !0 || w ? $t(k, {
      minW: k.stageW,
      minH: k.stageH,
      padX: 2,
      padTop: 2,
      padBottom: 1
    }) : k, u = Te(x);
    return {
      rig: u,
      schema: "MVU_ISOLATED_REF_V1",
      warnings: r,
      stats: { layerCount: u.layers.length, stageW: u.stageW, stageH: u.stageH }
    };
  }
  if (a.schema === "MVU_CHAR_BLUEPRINT_V6_HYBRID" || a.schema === "MVU_UNIVERSAL_1D_V3" || a.customParts || a.slots) {
    const l = t.rigLib ?? null;
    if (!l || typeof l.buildHumanRig != "function")
      throw new Error("编译 1D 蓝图需要 MVU_CHARACTER_RIG_LIB");
    const f = we(a.slots) ? a.slots : {}, v = it(a.colors), g = (m, h) => typeof f[m] == "string" && f[m] ? f[m] : h, c = typeof f.headwear == "string" ? f.headwear : "", i = typeof f.back == "string" ? f.back : "", y = l.buildHumanRig(
      {
        headBase: g("headBase", "female"),
        faceSlot: g("face", "smile"),
        garbSlot: g("body", g("garb", "neutral")),
        hairSlot: "none",
        headSlot: c.startsWith("cpart:") ? c : "none",
        backSlot: i.startsWith("cpart:") ? i : "none",
        handSlot: "none",
        poseState: g("pose", "stand"),
        blushMode: v.blush === "none" ? "none" : "auto"
      },
      null,
      null,
      "NEUTRAL",
      {
        fallbackSilhouette: !1,
        customColors: {
          hair: v.hair,
          eye: v.eye,
          skin: v.skin,
          blush: v.blush,
          garbMain: v.garb || v.garbMain,
          garbTrim: v.trim || v.garbTrim,
          accent: v.accent,
          metal: v.metal
        }
      }
    ), k = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]), d = String(a.coordSpace || "").toLowerCase() === "unified32", w = we(a.customParts) ? a.customParts : {}, x = {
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
    for (const [m, h] of Object.entries(w)) {
      if (!m || m.startsWith("_") || k.has(m) || !we(h))
        continue;
      const b = dn(h), p = Mt(o, m), s = !!(Array.isArray(b.primitives) && b.primitives.length || Array.isArray(b.subShapes) && b.subShapes.some((N) => Array.isArray(N == null ? void 0 : N.primitives) && N.primitives.length)), S = tt(b).length > 0 || !!(Array.isArray(b.subShapes) && b.subShapes.some((N) => tt(N).length > 0));
      if (!s && !S) continue;
      const M = tt(b), C = !b.anchor && !s && M.length >= 20, A = String(b.coordSpace || "").toLowerCase() === "unified32" || d && (s || C), _ = ko(b, p, o.alphabet.empty, {
        defaultW: A ? Je.w : void 0,
        defaultH: A ? Je.h : void 0,
        palette: y.palette,
        slotKey: m
      });
      let R = _.grid;
      if (!R.length) {
        r.push(`槽位 ${m} 像素为空，已跳过`);
        continue;
      }
      let L = 0, I = 0;
      const P = b.ox !== void 0 || b.oy !== void 0 || b.x !== void 0 || b.y !== void 0;
      if (A || !P) {
        const N = Rt(R);
        if (N.empty) continue;
        const oe = at(N.grid);
        oe.length && (R = oe, L = N.offsetX, I = N.offsetY);
      }
      R = so(R, {
        emptyChar: o.alphabet.empty,
        mode: b.autoShade === !1 ? !1 : b.autoShade === "force" ? "force" : "auto"
      });
      const E = R[0] ? R[0].length : 0, $ = R.length;
      let B, z, Q = null;
      if (A && !P)
        B = Je.ox + _.offX + L + (Number(b.dx) || 0), z = Je.oy + _.offY + I + (Number(b.dy) || 0), Q = String(b.anchor || "").trim().toLowerCase() || "unified32";
      else {
        const N = Kn(
          m,
          b,
          E,
          $,
          p,
          R,
          o.alphabet.empty
        );
        B = N.oxVal, z = N.oyVal, Q = N.anchorUsed;
      }
      const ee = b.coverFace === !0 || b.eyeSafe === !1 || m === "face_mask" || Q === "head_full" || Q === "face_mask", O = io(R, m, b, o.alphabet.empty);
      if (O.padShift > 0 && (R = O.grid, B -= O.padShift, z -= O.padShift), !ee && (m === "hair_front" || m === "headwear") && (R = R.map((N, oe) => {
        const ie = z + oe;
        if (ie < 37 || ie > 38) return N;
        const le = N.split("");
        for (let de = 0; de < le.length; de++) {
          const he = B + de;
          (he >= 33 && he <= 35 || he >= 41 && he <= 42) && (le[de] = o.alphabet.empty);
        }
        return le.join("");
      })), m === "torso") {
        const N = y.layers.find((ie) => ie.id === "torso"), oe = {
          origin70: { x: -B, y: -z },
          neck: { x: 38 - B, y: 42 - z },
          back: { x: 38 - B, y: 46 - z }
        };
        N ? (N.name = b.name || `${p.label}·1D`, N.grid = R, N.sockets = oe, b.blendMode && (N.blendMode = b.blendMode), b.skipOutline !== void 0 && (N.skipOutline = !!b.skipOutline), b.rimStyle && (N.rimStyle = String(b.rimStyle))) : y.layers.push({
          id: "torso",
          name: b.name || `${p.label}·1D`,
          boneRole: "body",
          parentId: null,
          x: 0,
          y: 0,
          angle: 0,
          scaleX: 1,
          scaleY: 1,
          pivotX: 0,
          pivotY: 0,
          zIndex: typeof b.zIndex == "number" ? b.zIndex : p.zIndex || 20,
          sockets: oe,
          blendMode: b.blendMode || "normal",
          skipOutline: !!b.skipOutline,
          rimStyle: b.rimStyle ? String(b.rimStyle) : void 0,
          flipX: !1,
          flipY: !1,
          opacity: 1,
          visible: !0,
          locked: !1,
          grid: R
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
      ])).has(m) && (y.layers = y.layers.filter((N) => N.id !== m));
      const K = String(b.socket || p.socket || "torso.origin70"), Z = K.includes(".") ? K.split(".") : ["torso", K], T = Z[0] ?? "torso", W = Z[1] ?? "", G = T !== "root" && y.layers.some((N) => N.id === T), te = {
        id: b.id || m,
        name: b.name || `${p.label}·1D编译`,
        boneRole: x[m] || "accessory",
        parentId: G ? T : null,
        x: B,
        y: z,
        angle: Number(b.angle) || 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: 0,
        pivotY: 0,
        zIndex: typeof b.zIndex == "number" ? b.zIndex : p.zIndex || 45,
        blendMode: b.blendMode || "normal",
        skipOutline: !!(b.skipOutline || O.style === "none"),
        rimStyle: O.style,
        coverFace: ee,
        flipX: !!b.flipX,
        flipY: !!b.flipY,
        opacity: 1,
        visible: !0,
        locked: !1,
        grid: R
      };
      G && W && W !== "root" && (te.attachSocket = W), m === "head_base" && (te.sockets = { origin70: { x: -B, y: -z } });
      const ne = b.colors ?? b.colorsOverride ?? null;
      if (ne) {
        const N = {}, oe = (ie, le) => {
          if (!ie || typeof ie != "string" || !ie.startsWith("#")) return;
          const de = nt(ie, { hueShiftHi: 10, hueShiftLo: 15 });
          N[le[0]] = de.hi, N[le[1]] = de.mid, N[le[2]] = de.dark, N[le[3]] = de.selout;
        };
        if (oe(ne.hair, ["H", "h", "d", "u"]), oe(ne.garb || ne.garbMain, ["G", "g", "c", "b"]), oe(ne.trim || ne.garbTrim, ["T", "t", "r", "x"]), oe(ne.metal, ["S", "M", "D", "O"]), oe(ne.accent, ["A", "a", "v", "z"]), ne.eye && typeof ne.eye == "string" && ne.eye.startsWith("#")) {
          const ie = nt(ne.eye);
          N.e = ie.mid, N.q = ie.dark;
        }
        Object.keys(N).length > 0 && (te.paletteOverride = N);
      }
      y.layers.push(te);
    }
    y.name = typeof a.name == "string" && a.name ? a.name : y.name, y.id = `v6h_${Date.now().toString(36)}`, y.layers.sort((m, h) => (m.zIndex || 0) - (h.zIndex || 0)), lo(y, o.alphabet.empty), y.layers.sort((m, h) => (m.zIndex || 0) - (h.zIndex || 0)), a.enableAO !== !1 && co(y, o.alphabet.empty);
    const u = Te(
      $t(y, { minW: 32, minH: 32, padX: 2, padTop: 2, padBottom: 2 })
    );
    return {
      rig: u,
      schema: "MVU_CHAR_BLUEPRINT_V6_HYBRID",
      warnings: r,
      stats: { layerCount: u.layers.length, stageW: u.stageW, stageH: u.stageH }
    };
  }
  throw new Error("未识别的反编译格式：需为 MVU_ISOLATED_REF_V1 或 MVU_CHAR_BLUEPRINT_V6_HYBRID");
}
const It = ["female", "universal", "male"], Tt = [
  "smile",
  "determined",
  "cold",
  "glow",
  "scarred",
  "visor_scan"
], Ft = ["neutral"], _o = ["none"], Bt = ["none"], Co = ["none"], fn = ["stand", "float", "downed"];
function un(e) {
  let n = 2166136261;
  const t = String(e || "");
  for (let o = 0; o < t.length; o++)
    n ^= t.charCodeAt(o), n = Math.imul(n, 16777619) >>> 0;
  return n.toString(36);
}
function Ie(e) {
  return typeof e == "string" && e.length > 0 ? e : null;
}
function Oe(e, n, t) {
  return typeof e == "string" && (n.includes(e) || e.startsWith("cpart:")) ? e : t;
}
function Ro(e) {
  return e === "stand" || e === "float" || e === "downed" ? e : "stand";
}
function Ao(e, n = "") {
  const t = Ae(e), o = `${t.name} ${n} ${t.archetype || ""}`.toLowerCase(), r = /反派|魔王|暗夜|刺客|硬汉|冷峻|冷酷|villain|boss/.test(o), a = /男|少年|大叔|铁拳|male/.test(o);
  return t.slots.hand = "none", a && !e.slots.headBase && (t.slots.headBase = "male"), (r || t.slots.headBase === "male") && t.colors && !t.colors.blush && (t.colors.blush = "none"), t;
}
function hn(e) {
  const n = we(e) ? e : {}, t = we(n.slots) ? n.slots : we(n.parts) ? n.parts : {}, o = we(n.colors) ? n.colors : {}, r = t.headwear !== void 0 ? t.headwear : t.head, a = t.body || t.garb || t.torso;
  return {
    schema: "MVU_CHAR_BLUEPRINT_V7_PURE",
    name: String(n.name || "未命名角色").trim(),
    archetype: String(n.archetype || "").trim(),
    slots: {
      headBase: Oe(t.headBase, It, "female"),
      face: Oe(t.face, Tt, "smile"),
      body: Oe(a, Ft, "neutral"),
      garb: Oe(a, Ft, "neutral"),
      hair: Oe(t.hair, _o, "none"),
      headwear: Oe(r, Bt, "none"),
      head: Oe(r, Bt, "none"),
      back: Oe(t.back, Co, "none"),
      hand: "none",
      pose: Ro(t.pose)
    },
    colors: {
      hair: Ie(o.hair),
      eye: Ie(o.eye),
      skin: Ie(o.skin),
      blush: Ie(o.blush),
      garbMain: Ie(o.garbMain) || Ie(o.garb),
      garbTrim: Ie(o.garbTrim) || Ie(o.trim),
      accent: Ie(o.accent),
      metal: Ie(o.metal)
    },
    customParts: we(n.customParts) ? n.customParts : null
  };
}
function pt(e) {
  const n = hn(e);
  return "bp_" + un(
    [
      n.slots.headBase,
      n.slots.face,
      n.slots.body,
      n.slots.headwear,
      n.slots.back,
      n.colors.hair || "",
      n.colors.garbMain || ""
    ].join("|")
  );
}
function Eo(e, n, t = {}) {
  const o = Ao(hn(e), t.roleContext || ""), r = t.rigLib ?? null;
  if (o.customParts && Object.keys(o.customParts).length > 0 && t.semanticCodec && typeof t.semanticCodec.decompileIsolatedTextToRig == "function")
    return {
      rig: t.semanticCodec.decompileIsolatedTextToRig(o, null, { rigLib: r }).rig,
      blueprint: o,
      signature: pt(o),
      recolorStats: { customParts: Object.keys(o.customParts).length }
    };
  if (!r || typeof r.buildHumanRig != "function")
    throw new Error("MVU_CHAR_COMPILER requires an injected rigLib with buildHumanRig");
  const a = t.palette ?? yt.octopath_hd2d;
  if (!a)
    throw new Error("MVU_CHAR_COMPILER requires a valid Hd2dPalette");
  const l = r.buildHumanRig(
    {
      headBase: o.slots.headBase,
      hairSlot: "none",
      headSlot: o.slots.headwear,
      faceSlot: o.slots.face,
      garbSlot: o.slots.body,
      handSlot: "none",
      backSlot: o.slots.back,
      poseState: o.slots.pose,
      blushMode: o.colors.blush === "none" ? "none" : "auto"
    },
    a,
    a.GOLD,
    "NEUTRAL",
    { customColors: o.colors }
  );
  l.name = o.name, l.id = `bp_${un(`${o.name}_${pt(o)}`)}`;
  const f = Object.values(o.colors).filter((v) => v !== null && v.length > 0).length;
  return {
    rig: l,
    blueprint: o,
    signature: pt(o),
    recolorStats: { procedural: f }
  };
}
const je = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
function pn(e, n, t) {
  const o = (r) => Ee(Math.round(r), 0, 255).toString(16).padStart(2, "0");
  return `#${o(e)}${o(n)}${o(t)}`;
}
function qe(e, n, t, o, r, a) {
  const l = e - o, f = n - r, v = t - a;
  return 0.3 * l * l + 0.59 * f * f + 0.11 * v * v;
}
function Lo(e, n, t, o = "auto", r = 34) {
  const a = n * t, l = new Uint8Array(a);
  let f = 0;
  for (let u = 0; u < a; u++)
    (e[u * 4 + 3] ?? 0) >= 128 ? l[u] = 1 : f++;
  if (o === "none")
    return l.fill(1), l;
  if (o === "alpha" || o === "auto" && f > a * 0.05)
    return l;
  const g = [0, n - 1, (t - 1) * n, (t - 1) * n + (n - 1)].map((u) => [
    e[u * 4] ?? 0,
    e[u * 4 + 1] ?? 0,
    e[u * 4 + 2] ?? 0
  ]), c = r * r * 0.9, i = new Uint8Array(a), y = new Int32Array(a);
  let k = 0, d = 0;
  const w = (u) => {
    const m = e[u * 4] ?? 0, h = e[u * 4 + 1] ?? 0, b = e[u * 4 + 2] ?? 0;
    for (let p = 0; p < g.length; p++) {
      const s = g[p];
      if (s && qe(m, h, b, s[0], s[1], s[2]) <= c) return !0;
    }
    return !1;
  }, x = (u, m) => {
    const h = m * n + u;
    i[h] || !l[h] || w(h) && (i[h] = 1, l[h] = 0, y[d++] = h);
  };
  for (let u = 0; u < n; u++)
    x(u, 0), x(u, t - 1);
  for (let u = 1; u < t - 1; u++)
    x(0, u), x(n - 1, u);
  for (; k < d; ) {
    const u = y[k++] ?? 0, m = u % n, h = (u - m) / n;
    m > 0 && x(m - 1, h), m + 1 < n && x(m + 1, h), h > 0 && x(m, h - 1), h + 1 < t && x(m, h + 1);
  }
  return l;
}
function Io(e, n = 16) {
  if (!e.length) return [];
  const t = Ee(Math.round(n || 16), 4, je.length), o = /* @__PURE__ */ new Map();
  for (let f = 0; f < e.length; f++) {
    const v = e[f];
    if (!v) continue;
    const g = v[0] >> 3 << 10 | v[1] >> 3 << 5 | v[2] >> 3;
    let c = o.get(g);
    c || (c = { r: 0, g: 0, b: 0, count: 0 }, o.set(g, c)), c.r += v[0], c.g += v[1], c.b += v[2], c.count++;
  }
  const r = Array.from(o.values()).map((f) => [
    f.r / f.count,
    f.g / f.count,
    f.b / f.count,
    f.count
  ]);
  if (r.sort((f, v) => v[3] - f[3]), r.length <= t)
    return r.map((f) => [Math.round(f[0]), Math.round(f[1]), Math.round(f[2])]);
  const a = r[0];
  if (!a) return [];
  const l = [
    [a[0], a[1], a[2]]
  ];
  for (; l.length < t; ) {
    let f = -1, v = -1;
    for (let c = 0; c < r.length; c++) {
      const i = r[c];
      if (!i) continue;
      let y = 1 / 0;
      for (let d = 0; d < l.length; d++) {
        const w = l[d];
        if (!w) continue;
        const x = qe(i[0], i[1], i[2], w[0], w[1], w[2]);
        x < y && (y = x);
      }
      const k = y * Math.sqrt(i[3]);
      k > v && (v = k, f = c);
    }
    if (f < 0) break;
    const g = r[f];
    if (!g) break;
    l.push([g[0], g[1], g[2]]);
  }
  for (let f = 0; f < 6; f++) {
    const v = l.map(() => [0, 0, 0, 0]);
    for (let g = 0; g < r.length; g++) {
      const c = r[g];
      if (!c) continue;
      let i = 0, y = 1 / 0;
      for (let d = 0; d < l.length; d++) {
        const w = l[d];
        if (!w) continue;
        const x = qe(c[0], c[1], c[2], w[0], w[1], w[2]);
        x < y && (y = x, i = d);
      }
      const k = v[i];
      k && (k[0] += c[0] * c[3], k[1] += c[1] * c[3], k[2] += c[2] * c[3], k[3] += c[3]);
    }
    for (let g = 0; g < l.length; g++) {
      const c = v[g], i = l[g];
      c && i && c[3] > 0 && (i[0] = c[0] / c[3], i[1] = c[1] / c[3], i[2] = c[2] / c[3]);
    }
  }
  return l.map((f) => [Math.round(f[0]), Math.round(f[1]), Math.round(f[2])]);
}
function To(e) {
  const n = {};
  for (const [t, o] of Object.entries(e)) {
    const [r, a, l] = $e(o.hex), f = Math.max(r, a, l), v = Math.min(r, a, l), g = f > 0 ? (f - v) / f : 0, c = (0.299 * r + 0.587 * a + 0.114 * l) / 255;
    if (g > 0.36)
      r > a + 40 && r > l + 40 ? n[t] = c > 0.45 ? "#d93848" : "#7a1c28" : l > r + 35 ? n[t] = c > 0.5 ? "#3ab4d6" : "#174e66" : n[t] = c > 0.55 ? "#e0aa45" : "#734c18";
    else {
      const i = Ee(Math.round(c * 225 + 16), 16, 238);
      n[t] = pn(i, i, Ee(i + 4, 0, 245));
    }
  }
  return n;
}
function gt(e, n, t) {
  let o = 1 / 0, r = -1, a = 1 / 0, l = -1;
  for (let v = n; v < t; v++) {
    const g = e[v];
    if (g)
      for (let c = 0; c < g.length; c++)
        g[c] !== "." && (c < o && (o = c), c > r && (r = c), v < a && (a = v), v > l && (l = v));
  }
  if (r < o || l < a) return null;
  const f = [];
  for (let v = a; v <= l; v++) {
    const g = e[v] ?? "";
    f.push(g.slice(o, r + 1));
  }
  return { grid: f, worldX: o, worldY: a };
}
function Po(e, n, t, o, r, a, l, f, v = {}) {
  const g = a - r + 1, c = f - l + 1, i = Array.isArray(v.scales) && v.scales.length ? v.scales : [2, 3, 4, 5, 6, 8], y = typeof v.minScore == "number" ? v.minScore : 0.93, k = 324;
  let d = null;
  for (let w = 0; w < i.length; w++) {
    const x = i[w] ?? 0;
    if (x < 2 || g < x * 8 || c < x * 8) continue;
    const u = Math.ceil(g / x), m = Math.ceil(c / x);
    if (u > 96 || m > 96) continue;
    let h = { px: 0, py: 0, score: -1 };
    for (let b = 0; b < x; b++)
      for (let p = 0; p < x; p++) {
        let s = 0, S = 0;
        const M = l - b, C = r - p;
        for (let _ = M; _ <= f; _ += x)
          for (let R = C; R <= a; R += x) {
            let L = !1;
            for (let ee = 0; ee < x && !L; ee++) {
              const O = _ + ee;
              if (O < l || O > f) continue;
              const j = O * t;
              for (let K = 0; K < x; K++) {
                const Z = R + K;
                if (Z >= r && Z <= a && n[j + Z]) {
                  L = !0;
                  break;
                }
              }
            }
            if (!L) continue;
            const I = Ee(_ + (x >> 1), l, f), P = Ee(R + (x >> 1), r, a), E = I * t + P, $ = n[E] ? 1 : 0, B = e[E * 4] ?? 0, z = e[E * 4 + 1] ?? 0, Q = e[E * 4 + 2] ?? 0;
            for (let ee = 0; ee < x; ee++) {
              const O = _ + ee;
              if (O < 0 || O >= o) continue;
              const j = O * t;
              for (let K = 0; K < x; K++) {
                const Z = R + K;
                if (Z < 0 || Z >= t) continue;
                s++;
                const T = j + Z;
                (n[T] ? 1 : 0) === $ && (!$ || qe(
                  e[T * 4] ?? 0,
                  e[T * 4 + 1] ?? 0,
                  e[T * 4 + 2] ?? 0,
                  B,
                  z,
                  Q
                ) <= k) && S++;
              }
            }
          }
        const A = s > 0 ? S / s : 0;
        A > h.score && (h = { px: p, py: b, score: A });
      }
    h.score >= y && (!d || x > d.scale) && (d = {
      scale: x,
      phaseX: h.px,
      phaseY: h.py,
      score: Number(h.score.toFixed(4)),
      logicalW: Math.ceil((g + h.px) / x),
      logicalH: Math.ceil((c + h.py) / x)
    });
  }
  return d;
}
function $o(e, n, t, o, r, a) {
  var T, W, G, te, ne, N, oe, ie, le, de, he, ke, me, be, Se;
  if (!a || typeof a.analyzeRigSpatialSemantics != "function") return null;
  const l = Te({
    id: "tmp_sem",
    stageW: t,
    stageH: t,
    palette: n,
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
  }), f = a.analyzeRigSpatialSemantics(l);
  if (!(f != null && f.faceBox)) return null;
  const v = [];
  for (let X = 0; X < t; X++) {
    const U = e[X] ?? "";
    for (let D = 0; D < t; D++) {
      const q = U[D];
      if (!q || q === ".") continue;
      const J = (T = n[q]) == null ? void 0 : T.hex;
      if (!J) continue;
      const Y = f.assigned.get(J.toLowerCase());
      Y && (Y.channel === "blush" || Y.channel === "lip" || Y.channel === "eye") && v.push([D, X]);
    }
  }
  let g = f.faceBox.minX, c = f.faceBox.maxX, i = f.faceBox.minY, y = f.faceBox.maxY;
  if (v.length >= 2) {
    const X = v.map((J) => J[0]).sort((J, Y) => J - Y), U = v.map((J) => J[1]).sort((J, Y) => J - Y), D = X[Math.floor(X.length * 0.5)] ?? g, q = U[Math.floor(U.length * 0.5)] ?? i;
    g = Math.max(g, D - 5), c = Math.min(c, D + 5), i = Math.max(i, q - 4), y = Math.min(y, q + 3);
  }
  y - i > 9 && (i = y - 8);
  const k = Math.max(6, c - g + 1), d = Math.max(5, y - i + 1), w = Ee(Math.round(y) + 1, o + 6, o + r - 3), x = Math.round(g) - 2, u = Math.round(c) + 2, m = Array.from(
    { length: t },
    () => new Array(t).fill("")
  ), h = Array.from({ length: t }, () => new Uint8Array(t)), b = (X, U) => {
    var J, Y;
    const D = (J = e[U]) == null ? void 0 : J[X];
    if (!D || D === ".") return null;
    const q = (Y = n[D]) == null ? void 0 : Y.hex;
    return q ? f.assigned.get(q.toLowerCase()) ?? null : null;
  }, p = [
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
  ], S = (X, U) => {
    const D = Math.abs(X - U) % 360;
    return D > 180 ? 360 - D : D;
  }, M = (W = f.colors) != null && W.hair ? f.colors.hair : "#774444", [C, A, _] = $e(M), [R, L] = Ge(C, A, _);
  for (let X = 0; X < t; X++) {
    const U = m[X];
    if (U)
      for (let D = 0; D < t; D++) {
        const q = b(D, X);
        if (!q) continue;
        const J = q.channel;
        D >= g - 1 && D <= c + 1 && X >= i - 1 && X <= y && (J === "skin" || J === "blush" || J === "lip" || J === "eye") && (U[D] = "head_base");
      }
  }
  for (let X = Math.max(0, Math.floor(i) - 1); X <= Math.min(t - 1, Math.ceil(y)); X++) {
    const U = m[X];
    if (U)
      for (let D = Math.max(0, Math.floor(g) - 1); D <= Math.min(t - 1, Math.ceil(c) + 1); D++) {
        if (U[D]) continue;
        const q = b(D, X);
        if (q && (q.channel === "highlight" || q.channel === "metal" && q.l >= 0.72) && X >= i && X <= y - 1) {
          let J = 0;
          for (const [Y, F] of p) {
            const V = D + Y, H = X + F;
            V >= 0 && V < t && H >= 0 && H < t && ((G = m[H]) == null ? void 0 : G[V]) === "head_base" && J++;
          }
          J >= 1 && (U[D] = "head_base");
        }
      }
  }
  const I = Array.from({ length: t }, () => new Uint8Array(t)), P = [], E = (X, U) => {
    var q;
    if (X < 0 || X >= t || U < 0 || U >= t || (q = m[U]) != null && q[X]) return !1;
    const D = b(X, U);
    return D ? D.channel === "hair" || (D.channel === "trim" || D.channel === "accent") && D.s >= 0.16 && D.l >= 0.2 && D.l <= 0.9 && X >= g - 5 && X <= c + 5 && U >= i - 7 && U <= w + 9 && L >= 0.12 && S(D.h, R) <= 34 : !1;
  };
  for (let X = Math.max(0, Math.floor(i) - 3); X <= Math.min(t - 1, Math.ceil(y) + 2); X++) {
    const U = I[X];
    if (U)
      for (let D = Math.max(0, Math.floor(g) - 3); D <= Math.min(t - 1, Math.ceil(c) + 3); D++)
        !U[D] && E(D, X) && (U[D] = 1, P.push([D, X]));
  }
  for (; P.length > 0; ) {
    const X = P.pop();
    if (!X) break;
    const [U, D] = X, q = m[D];
    q && (q[U] = D <= y + 1 ? "hair_front" : "hair_back");
    for (const [J, Y] of p) {
      const F = U + J, V = D + Y;
      if (!(F < 0 || F >= t || V < 0 || V >= t || (te = I[V]) != null && te[F]) && !(F < g - 8 || F > c + 8 || V < i - 8) && E(F, V)) {
        const H = I[V];
        H && (H[F] = 1), P.push([F, V]);
      }
    }
  }
  for (let X = 0; X < t; X++) {
    const U = m[X], D = h[X];
    if (!(!U || !D))
      for (let q = 0; q < t; q++) {
        if (U[q]) continue;
        const J = b(q, X);
        if (!J) continue;
        J.channel === "outline" ? U[q] = "__outline__" : X >= w && q >= x && q <= u ? U[q] = "torso" : D[q] = 1;
      }
  }
  const $ = Array.from({ length: t }, () => new Uint8Array(t));
  for (let X = 0; X < t; X++)
    for (let U = 0; U < t; U++) {
      if (!((ne = h[X]) != null && ne[U]) || (N = $[X]) != null && N[U]) continue;
      const D = [], q = [[U, X]], J = $[X];
      J && (J[U] = 1);
      let Y = U, F = U, V = X, H = X, re = 0, se = 0;
      for (; q.length > 0; ) {
        const xe = q.pop();
        if (!xe) break;
        const [_e, fe] = xe;
        D.push([_e, fe]), _e < Y && (Y = _e), _e > F && (F = _e), fe < V && (V = fe), fe > H && (H = fe), fe >= w + 2 && re++, (_e < g - 8 || _e > c + 8) && se++;
        for (const [Re, Ye] of s) {
          const pe = _e + Re, ce = fe + Ye;
          if (pe >= 0 && pe < t && ce >= 0 && ce < t && ((oe = h[ce]) != null && oe[pe]) && !((ie = $[ce]) != null && ie[pe])) {
            const Le = $[ce];
            Le && (Le[pe] = 1), q.push([pe, ce]);
          }
        }
      }
      const ae = F - Y + 1, ue = H - V + 1, ve = !(H <= w + 1 && ue <= d * 2.2) && (ae > k * 2.1 || se >= 6) || ue > d * 2.3 || re >= 4 && V >= w - 2, Me = V >= w && (F < x || Y > u), Ce = ve || Me ? "acc_back" : "headwear";
      for (const [xe, _e] of D) {
        const fe = m[_e];
        fe && (fe[xe] = Ce);
      }
    }
  {
    const X = Array.from({ length: t }, () => new Uint8Array(t));
    for (let U = 0; U < t; U++)
      for (let D = 0; D < t; D++) {
        const q = ((le = m[U]) == null ? void 0 : le[D]) ?? "";
        if (!q || q === "__outline__" || q === "head_base" || (de = X[U]) != null && de[D]) continue;
        const J = [], Y = [[D, U]], F = X[U];
        for (F && (F[D] = 1); Y.length > 0; ) {
          const V = Y.pop();
          if (!V) break;
          const [H, re] = V;
          J.push([H, re]);
          for (const [se, ae] of s) {
            const ue = H + se, ye = re + ae;
            if (ue >= 0 && ue < t && ye >= 0 && ye < t && ((he = m[ye]) == null ? void 0 : he[ue]) === q && !((ke = X[ye]) != null && ke[ue])) {
              const ve = X[ye];
              ve && (ve[ue] = 1), Y.push([ue, ye]);
            }
          }
        }
        if (J.length <= 4) {
          const V = {};
          let H = "", re = 0;
          for (const [se, ae] of J)
            for (const [ue, ye] of p) {
              const ve = se + ue, Me = ae + ye;
              if (ve < 0 || ve >= t || Me < 0 || Me >= t) continue;
              const Ce = ((me = m[Me]) == null ? void 0 : me[ve]) ?? "";
              if (Ce && Ce !== q && Ce !== "__outline__") {
                const xe = (V[Ce] ?? 0) + 1;
                V[Ce] = xe, xe > re && (re = xe, H = Ce);
              }
            }
          if (H && re >= 2)
            for (const [se, ae] of J) {
              const ue = m[ae];
              ue && (ue[se] = H);
            }
        }
      }
  }
  for (let X = 0; X < 4; X++) {
    let U = 0;
    const D = [];
    for (let q = 0; q < t; q++)
      for (let J = 0; J < t; J++) {
        if (((be = m[q]) == null ? void 0 : be[J]) !== "__outline__") continue;
        const Y = q >= w + 4 && J >= x && J <= u, F = {};
        let V = "", H = 0;
        for (const [re, se] of p) {
          const ae = J + re, ue = q + se;
          if (ae < 0 || ae >= t || ue < 0 || ue >= t) continue;
          const ye = ((Se = m[ue]) == null ? void 0 : Se[ae]) ?? "";
          if (!ye || ye === "__outline__") continue;
          const ve = Y && ye === "torso" ? 3 : 1, Me = (F[ye] ?? 0) + ve;
          F[ye] = Me, Me > H && (H = Me, V = ye);
        }
        V && (D.push([J, q, V]), U++);
      }
    for (const [q, J, Y] of D) {
      const F = m[J];
      F && (F[q] = Y);
    }
    if (!U) break;
  }
  for (let X = 0; X < t; X++) {
    const U = m[X];
    if (U)
      for (let D = 0; D < t; D++)
        U[D] === "__outline__" && (U[D] = X >= w ? D >= x && D <= u ? "torso" : "acc_back" : "headwear");
  }
  const B = (X) => {
    var F, V;
    let U = t, D = -1, q = t, J = -1;
    for (let H = 0; H < t; H++)
      for (let re = 0; re < t; re++)
        ((F = m[H]) == null ? void 0 : F[re]) === X && (re < U && (U = re), re > D && (D = re), H < q && (q = H), H > J && (J = H));
    if (D < U || J < q) return null;
    const Y = [];
    for (let H = q; H <= J; H++) {
      let re = "";
      const se = e[H] ?? "";
      for (let ae = U; ae <= D; ae++)
        re += ((V = m[H]) == null ? void 0 : V[ae]) === X ? se[ae] ?? "." : ".";
      Y.push(re);
    }
    return { grid: Y, worldX: U, worldY: q };
  }, z = B("torso"), Q = B("head_base"), ee = B("hair_back"), O = B("hair_front"), j = B("headwear"), K = B("acc_back");
  if (!z || !Q) return null;
  const Z = [];
  return Z.push({
    id: "torso",
    name: "躯干服饰·语义拆层",
    boneRole: "body",
    parentId: null,
    zIndex: 20,
    x: z.worldX,
    y: z.worldY,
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
    grid: z.grid
  }), K && Z.push({
    id: "acc_back",
    name: "大破形背饰·语义拆层",
    boneRole: "cape",
    parentId: "torso",
    zIndex: 10,
    x: K.worldX - z.worldX,
    y: K.worldY - z.worldY,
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
    grid: K.grid
  }), Z.push({
    id: "head_base",
    name: "裸脸素体·语义拆层",
    boneRole: "head",
    parentId: "torso",
    zIndex: 30,
    x: Q.worldX - z.worldX,
    y: Q.worldY - z.worldY,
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
    grid: Q.grid
  }), ee && Z.push({
    id: "hair_back",
    name: "独立后发·语义拆层",
    boneRole: "hair",
    parentId: "head_base",
    zIndex: 15,
    x: ee.worldX - Q.worldX,
    y: ee.worldY - Q.worldY,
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
    grid: ee.grid
  }), O && Z.push({
    id: "hair_front",
    name: "独立前发·语义拆层",
    boneRole: "hair",
    parentId: "head_base",
    zIndex: 40,
    x: O.worldX - Q.worldX,
    y: O.worldY - Q.worldY,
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
    grid: O.grid
  }), j && Z.push({
    id: "headwear",
    name: "独立发饰·语义拆层",
    boneRole: "accessory",
    parentId: "head_base",
    zIndex: 45,
    x: j.worldX - Q.worldX,
    y: j.worldY - Q.worldY,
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
    grid: j.grid
  }), Z.sort((X, U) => (X.zIndex ?? 0) - (U.zIndex ?? 0)), Z;
}
function Oo(e, n, t, o = {}) {
  if (!e || n <= 0 || t <= 0) throw new Error("无效的图像像素数据");
  const r = o.gridSize === "auto" || o.gridSize === void 0 || o.gridSize === null, a = o.maxColors === "auto" || o.maxColors === void 0 || o.maxColors === null, l = r ? 32 : Ee(Math.round(Number(o.gridSize) || 32), 16, 96), f = a ? 48 : Ee(Math.round(Number(o.maxColors) || 16), 4, je.length), v = o.bgMode || "auto", g = Ee(Math.round(o.bgTolerance || 34), 8, 80), c = o.splitMode || "semantic_cq", i = o.outlineMode || "none", y = String(o.name || "手机转图角色").trim(), k = o.now ?? (() => Date.now()), d = Lo(e, n, t, v, g);
  let w = n, x = -1, u = t, m = -1;
  for (let O = 0; O < t; O++) {
    const j = O * n;
    for (let K = 0; K < n; K++)
      d[j + K] && (K < w && (w = K), K > x && (x = K), O < u && (u = O), O > m && (m = O));
  }
  if (x < w || m < u)
    throw new Error("去背后主体为空，请调低去背容差或切换为「保留底色」");
  const h = x - w + 1, b = m - u + 1, p = o.pixelSnap !== !1 ? Po(e, d, n, t, w, x, u, m) : null;
  let s, S, M, C, A, _, R, L;
  if (p && r) {
    _ = `integer_${p.scale}x_mode`;
    const O = p.scale, j = w - p.phaseX, K = u - p.phaseY;
    S = p.logicalW, M = p.logicalH, s = Math.max(32, Math.min(96, Math.max(S + 4, M + 3))), C = Math.floor((s - S) / 2), A = Math.max(1, s - M - 1), R = new Array(s * s).fill(null), L = [];
    for (let Z = 0; Z < M; Z++) {
      const T = K + Z * O;
      for (let W = 0; W < S; W++) {
        const G = j + W * O, te = /* @__PURE__ */ new Map();
        let ne = 0, N = 0, oe = 0, ie = null;
        for (let le = 0; le < O; le++) {
          const de = T + le;
          if (de < 0 || de >= t) continue;
          const he = de * n;
          for (let ke = 0; ke < O; ke++) {
            const me = G + ke;
            if (me < 0 || me >= n || (N++, !d[he + me])) continue;
            ne++;
            const be = (he + me) * 4, Se = e[be] ?? 0, X = e[be + 1] ?? 0, U = e[be + 2] ?? 0, D = Se << 16 | X << 8 | U, q = (te.get(D) ?? 0) + 1;
            te.set(D, q), q > oe && (oe = q, ie = [Se, X, U]);
          }
        }
        ne > 0 && ne >= N * 0.5 && ie && (R[(A + Z) * s + (C + W)] = ie, L.push(ie));
      }
    }
  } else {
    _ = "area_average", s = l;
    const j = s - 2 * 2, K = Math.min(j / h, j / b);
    S = Math.max(4, Math.round(h * K)), M = Math.max(4, Math.round(b * K)), C = Math.floor((s - S) / 2), A = Math.max(1, s - M - 1), R = new Array(s * s).fill(null), L = [];
    for (let Z = 0; Z < M; Z++) {
      const T = u + Math.floor(Z * b / M), W = Math.max(T + 1, u + Math.floor((Z + 1) * b / M));
      for (let G = 0; G < S; G++) {
        const te = w + Math.floor(G * h / S), ne = Math.max(te + 1, w + Math.floor((G + 1) * h / S));
        let N = 0, oe = 0, ie = 0, le = 0, de = 0;
        for (let he = T; he < W && he <= m; he++) {
          const ke = he * n;
          for (let me = te; me < ne && me <= x; me++)
            if (de++, d[ke + me]) {
              const be = (ke + me) * 4;
              N += e[be] ?? 0, oe += e[be + 1] ?? 0, ie += e[be + 2] ?? 0, le++;
            }
        }
        if (le > 0 && le >= de * 0.35) {
          const he = [Math.round(N / le), Math.round(oe / le), Math.round(ie / le)];
          R[(A + Z) * s + (C + G)] = he, L.push(he);
        }
      }
    }
  }
  if (!L.length) throw new Error("下采样后未检测到有效像素");
  const I = /* @__PURE__ */ new Map();
  for (let O = 0; O < L.length; O++) {
    const j = L[O];
    if (!j) continue;
    const K = j[0] << 16 | j[1] << 8 | j[2];
    I.has(K) || I.set(K, j);
  }
  const P = !!(p && a && I.size <= je.length), E = P ? Array.from(I.values()) : Io(L, f), $ = {};
  for (let O = 0; O < E.length; O++) {
    const j = je[O], K = E[O];
    if (!j || !K) continue;
    const Z = pn(K[0], K[1], K[2]);
    $[j] = { hex: Z, name: `量化色 ${Z}`, group: "手机转图色阶" };
  }
  const B = [];
  for (let O = 0; O < s; O++) {
    let j = "";
    for (let K = 0; K < s; K++) {
      const Z = R[O * s + K];
      if (!Z) {
        j += ".";
        continue;
      }
      let T = 0, W = 1 / 0;
      for (let G = 0; G < E.length; G++) {
        const te = E[G];
        if (!te) continue;
        const ne = qe(Z[0], Z[1], Z[2], te[0], te[1], te[2]);
        ne < W && (W = ne, T = G);
      }
      j += je[T] ?? ".";
    }
    B.push(j);
  }
  const z = [];
  if (c === "semantic_cq" && M >= 14) {
    const O = $o(B, $, s, A, M, o.codec);
    if (O && O.length >= 2)
      for (const j of O) z.push(j);
  }
  if (!z.length && (c === "skeletal_3" || c === "semantic_cq") && M >= 12) {
    const j = Cn({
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
      grid: B
    }, { minPixels: 2 });
    let K = B;
    const Z = [];
    if (j.length > 1) {
      const X = (D) => D.map(
        (q) => typeof q == "string" ? q : q.map((J) => J && J !== "." ? J : ".").join("")
      ), U = j[0];
      if (U) {
        const D = Array.from(
          { length: s },
          () => new Array(s).fill(".")
        ), q = X(U.grid);
        for (let J = 0; J < q.length; J++) {
          const Y = q[J] ?? "", F = Math.round(U.y) + J, V = D[F];
          if (V)
            for (let H = 0; H < Y.length; H++) {
              const re = Y[H], se = Math.round(U.x) + H;
              re && re !== "." && se >= 0 && se < s && (V[se] = re);
            }
        }
        K = D.map((J) => J.join(""));
      }
      for (let D = 1; D < j.length; D++) {
        const q = j[D];
        q && Z.push({
          x: Math.round(q.x),
          y: Math.round(q.y),
          grid: X(q.grid)
        });
      }
    }
    let T = 0, W = 0;
    const G = A + Math.round(M * 0.4), te = Math.min(s - 1, A + Math.round(M * 0.88));
    for (let X = G; X <= te; X++) {
      const U = K[X] ?? "";
      for (let D = 0; D < s; D++)
        U[D] && U[D] !== "." && (T += D, W++);
    }
    const ne = W > 0 ? Math.round(T / W) : Math.floor(s / 2);
    let N = A + Math.round(M * 0.48), oe = 1 / 0;
    const ie = A + Math.round(M * 0.34), le = A + Math.round(M * 0.62);
    for (let X = ie; X <= le && X < s; X++) {
      const U = K[X] ?? "";
      let D = -1;
      for (let F = 0; F <= 2; F++) {
        if (ne + F < s && U[ne + F] !== ".") {
          D = ne + F;
          break;
        }
        if (ne - F >= 0 && U[ne - F] !== ".") {
          D = ne - F;
          break;
        }
      }
      if (D < 0) continue;
      let q = D, J = D;
      for (; q > 0 && U[q - 1] !== "."; ) q--;
      for (; J < s - 1 && U[J + 1] !== "."; ) J++;
      const Y = J - q + 1;
      Y < oe && (oe = Y, N = X);
    }
    const de = Ee(A + Math.round(M * 0.78), N + 3, A + M - 2), he = (X, U, D, q, J) => {
      const Y = gt(X, U, D);
      if (!Y) return null;
      const F = Y.grid[0];
      if (q >= 0 && q < s && J > 0 && F) {
        const V = X[q] ?? "", H = [];
        let re = !1;
        for (let se = Y.worldX; se < Y.worldX + F.length; se++) {
          const ae = V[se] ?? ".", ue = Math.abs(se - ne) <= J && ae !== "." ? ae : ".";
          ue !== "." && (re = !0), H.push(ue);
        }
        re && Y.grid.push(H.join(""));
      }
      return Y;
    }, ke = Ee(
      Math.ceil((Number.isFinite(oe) ? oe : 4) * 0.45),
      1,
      3
    ), me = gt(K, de, s), be = he(K, N, de, de, ke + 1), Se = he(K, 0, N, N, ke);
    me && be && Se && (z.push({
      id: "legs",
      name: "下肢·自动拆分",
      boneRole: "leg",
      parentId: null,
      x: me.worldX,
      y: me.worldY,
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
      grid: me.grid
    }), z.push({
      id: "torso",
      name: "躯干·自动拆分",
      boneRole: "body",
      parentId: "legs",
      x: be.worldX - me.worldX,
      y: be.worldY - me.worldY,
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
      grid: be.grid
    }), z.push({
      id: "head",
      name: "头部·自动拆分",
      boneRole: "head",
      parentId: "torso",
      x: Se.worldX - be.worldX,
      y: Se.worldY - be.worldY,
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
      grid: Se.grid
    }), Z.forEach((X, U) => {
      const q = X.y + X.grid.length * 0.5 < N, J = q ? Se : be;
      z.push({
        id: `acc_${U + 1}`,
        name: `挂件 #${U + 1}·自动拆离`,
        boneRole: "accessory",
        parentId: q ? "head" : "torso",
        x: X.x - J.worldX,
        y: X.y - J.worldY,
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
      });
    }));
  }
  if (!z.length) {
    const O = gt(B, 0, s);
    z.push({
      id: "full_sprite",
      name: "整图·像素层",
      parentId: null,
      x: O ? O.worldX : 0,
      y: O ? O.worldY : 0,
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
      grid: O ? O.grid : B
    });
  }
  const Q = Te({
    id: `img2rig_${k()}`,
    name: y,
    stageW: s,
    stageH: s,
    outlineMode: i,
    outlineRatio: 0.2,
    palette: $,
    layers: z
  });
  Q.mvuPalette = To(Q.palette);
  const ee = Q.layers.some((O) => O.id === "head_base") ? "semantic_cq" : Q.layers.length >= 3 ? "skeletal_3" : "single";
  return {
    rig: Q,
    stats: {
      srcW: n,
      srcH: t,
      gridSize: s,
      logicalW: S,
      logicalH: M,
      detectedScale: p ? p.scale : 1,
      gridScore: p ? p.score : 0,
      samplingMode: _,
      exactPalettePreserved: P,
      colorCount: Object.keys(Q.palette).length,
      layerCount: Q.layers.length,
      splitMode: ee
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
]), Xo = `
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
`, Do = 5, Ho = 2800;
function gn(e, n) {
  let t = !1;
  const o = /* @__PURE__ */ new Set();
  let r = null;
  const a = e.createElement("div");
  a.className = "mvu-ws-toast-stack", a.setAttribute("aria-live", "polite");
  const l = e.createElement("div");
  l.className = "mvu-ws-dialog-mask", l.setAttribute("role", "dialog"), l.setAttribute("aria-modal", "true");
  const f = e.createElement("div");
  f.className = "mvu-ws-dialog-box";
  const v = e.createElement("div");
  v.className = "mvu-ws-dialog-title";
  const g = e.createElement("div");
  g.className = "mvu-ws-dialog-body";
  const c = e.createElement("input");
  c.className = "mvu-ws-input", c.type = "text", c.style.display = "none";
  const i = e.createElement("div");
  i.className = "mvu-ws-dialog-actions";
  const y = e.createElement("button");
  y.type = "button", y.className = "mvu-ws-btn", y.textContent = "取消";
  const k = e.createElement("button");
  k.type = "button", k.className = "mvu-ws-btn gold", k.textContent = "确定", i.appendChild(y), i.appendChild(k), f.appendChild(v), f.appendChild(g), f.appendChild(c), f.appendChild(i), l.appendChild(f), n.appendChild(a), n.appendChild(l);
  const d = (C) => {
    const A = r;
    A && (r = null, l.classList.remove("open"), A.mode === "alert" ? A.resolve(void 0) : A.mode === "confirm" ? A.resolve(C) : A.resolve(C ? c.value : null));
  }, w = () => {
    d(!0);
  }, x = () => {
    d(!1);
  }, u = (C) => {
    C.target === l && d((r == null ? void 0 : r.mode) === "alert");
  }, m = (C) => {
    r && (C.key === "Escape" ? (C.stopPropagation(), d(r.mode === "alert")) : C.key === "Enter" && r.mode === "prompt" && (C.stopPropagation(), d(!0)));
  };
  k.addEventListener("click", w), y.addEventListener("click", x), l.addEventListener("click", u), l.addEventListener("keydown", m);
  const h = (C, A, _, R) => t ? C === "confirm" ? Promise.resolve(!1) : C === "prompt" ? Promise.resolve(null) : Promise.resolve(void 0) : (r && d(!1), new Promise((L) => {
    if (r = { mode: C, resolve: L }, v.textContent = A, g.textContent = _, g.style.display = _.length > 0 ? "block" : "none", c.style.display = C === "prompt" ? "block" : "none", c.value = R ?? "", y.style.display = C === "alert" ? "none" : "inline-flex", k.textContent = C === "alert" ? "知道了" : "确定", l.classList.add("open"), C === "prompt") {
      const I = setTimeout(() => {
        o.delete(I), !t && (r == null ? void 0 : r.mode) === "prompt" && c.focus();
      }, 20);
      o.add(I);
    }
  }));
  return {
    toast: (C, A = "info") => {
      if (t) return;
      for (; a.childElementCount >= Do && a.firstElementChild; )
        a.removeChild(a.firstElementChild);
      const _ = e.createElement("div");
      _.className = `mvu-ws-toast mvu-ws-toast--${A}`, _.textContent = C, a.appendChild(_);
      const R = setTimeout(() => {
        o.delete(R), _.parentNode === a && a.removeChild(_);
      }, Ho);
      o.add(R);
    },
    alert: async (C, A) => {
      await h("alert", C, A);
    },
    confirm: async (C, A) => await h("confirm", C, A) === !0,
    prompt: async (C, A) => {
      const _ = await h("prompt", C, "", A);
      return typeof _ == "string" ? _ : null;
    },
    destroy: () => {
      if (!t) {
        t = !0, d(!1);
        for (const C of o)
          clearTimeout(C);
        o.clear(), k.removeEventListener("click", w), y.removeEventListener("click", x), l.removeEventListener("click", u), l.removeEventListener("keydown", m), a.parentNode && a.parentNode.removeChild(a), l.parentNode && l.parentNode.removeChild(l);
      }
    }
  };
}
function Wo(e, n = {}) {
  var P;
  const t = n.tabs ?? Yo, o = n.initialTab ?? ((P = t[0]) == null ? void 0 : P.id) ?? "char", r = e.createElement("style");
  r.setAttribute("data-mvu-workshop-style", No), r.textContent = Xo;
  const a = e.createElement("div");
  a.className = n.embedded ? "mvu-ws-root mvu-ws-embedded" : "mvu-ws-root";
  const l = e.createElement("div");
  l.className = "mvu-ws-shell";
  const f = e.createElement("header");
  f.className = "mvu-ws-header";
  const v = e.createElement("div");
  v.className = "mvu-ws-header-row";
  const g = e.createElement("div");
  g.className = "mvu-ws-brand";
  const c = e.createElement("span");
  c.className = "mvu-ws-diamond";
  const i = e.createElement("div");
  i.className = "mvu-ws-title", i.textContent = n.title ?? "MVU 像素工坊 · 通用 1D 创作台", g.appendChild(c), g.appendChild(i);
  const y = e.createElement("div");
  y.className = "mvu-ws-actions";
  const k = e.createElement("span");
  k.className = "mvu-ws-badge", k.textContent = n.badgeText ?? "UNIVERSAL 1D", y.appendChild(k);
  let d = null;
  const w = [];
  if (n.showCloseButton || n.onClose) {
    d = e.createElement("button"), d.type = "button", d.className = "mvu-ws-btn danger", d.textContent = "✕ 关闭", d.setAttribute("aria-label", "关闭工坊");
    const E = () => {
      var $;
      ($ = n.onClose) == null || $.call(n);
    };
    d.addEventListener("click", E), w.push(() => {
      d == null || d.removeEventListener("click", E);
    }), y.appendChild(d);
  }
  v.appendChild(g), v.appendChild(y);
  const x = e.createElement("nav");
  x.className = "mvu-ws-tabs", x.setAttribute("role", "tablist");
  const u = /* @__PURE__ */ new Map(), m = (E) => {
    for (const [$, B] of u) {
      const z = $ === E;
      B.classList.toggle("active", z), B.setAttribute("aria-selected", z ? "true" : "false");
    }
  };
  for (const E of t) {
    const $ = e.createElement("button");
    $.type = "button", $.className = "mvu-ws-tab", $.setAttribute("role", "tab"), $.setAttribute("data-tab-id", E.id), $.title = E.description, $.textContent = `${E.icon} ${E.label}`;
    const B = () => {
      var z;
      m(E.id), (z = n.onTabSelect) == null || z.call(n, E.id);
    };
    $.addEventListener("click", B), w.push(() => {
      $.removeEventListener("click", B);
    }), u.set(E.id, $), x.appendChild($);
  }
  m(o), f.appendChild(v), f.appendChild(x);
  const h = e.createElement("main");
  h.className = "mvu-ws-body";
  const b = e.createElement("div");
  b.className = "mvu-ws-workspace";
  const p = e.createElement("aside");
  p.className = "mvu-ws-preview";
  const s = e.createElement("div");
  s.className = "mvu-ws-preview-title", s.textContent = "◆ 实时预览";
  const S = e.createElement("div");
  S.className = "mvu-ws-preview-well";
  const M = e.createElement("canvas");
  M.className = "mvu-ws-preview-canvas", M.width = 128, M.height = 128, S.appendChild(M);
  const C = e.createElement("div");
  C.className = "mvu-ws-preview-meta", C.textContent = "准备就绪", p.appendChild(s), p.appendChild(S), p.appendChild(C), h.appendChild(b), h.appendChild(p);
  const A = e.createElement("div");
  A.className = "mvu-ws-status", A.textContent = "MVU 像素工坊就绪", l.appendChild(f), l.appendChild(h), l.appendChild(A), a.appendChild(l);
  const _ = gn(e, a), R = (E, $ = "info") => {
    A.textContent = E, A.className = $ === "info" ? "mvu-ws-status" : `mvu-ws-status mvu-ws-status--${$}`;
  };
  let L = !1;
  return {
    styleEl: r,
    root: a,
    header: f,
    titleEl: i,
    closeBtn: d,
    tabBar: x,
    tabButtons: u,
    workspaceSlot: b,
    previewPane: p,
    previewCanvas: M,
    previewMetaEl: C,
    statusBar: A,
    dialog: _,
    setActiveTab: m,
    setStatus: R,
    destroy: () => {
      if (!L) {
        L = !0;
        for (const E of w)
          E();
        w.length = 0, _.destroy(), M.width = 0, M.height = 0, a.parentNode && a.parentNode.removeChild(a), r.parentNode && r.parentNode.removeChild(r);
      }
    }
  };
}
const ur = "2.0.0", zt = Object.freeze({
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
}), mt = 50, Fo = 1, Bo = 128, jt = 24, zo = /^#[0-9a-fA-F]{3,8}$/, jo = [
  { id: "pen", label: "画笔" },
  { id: "eraser", label: "橡皮" },
  { id: "fill", label: "填充" },
  { id: "eyedropper", label: "吸管" },
  { id: "line", label: "直线" },
  { id: "rect", label: "矩形" }
];
function He(e, n) {
  return typeof e != "number" || !Number.isFinite(e) ? n : Math.max(Fo, Math.min(Bo, Math.floor(e)));
}
function mn(e, n = "#888888") {
  const t = (e ?? "").trim();
  return zo.test(t) ? t : n;
}
function Ve(e) {
  return !e || e.length === 0 ? "." : e[0] ?? ".";
}
function bt(e, n, t) {
  const o = [];
  for (let r = 0; r < t; r++) {
    const a = (e == null ? void 0 : e[r]) ?? "";
    a.length === n ? o.push(a) : a.length > n ? o.push(a.slice(0, n)) : o.push(a + ".".repeat(n - a.length));
  }
  return o;
}
function Vt(e) {
  const n = e && Object.keys(e).length > 0 ? e : zt, t = {};
  for (const [o, r] of Object.entries(n)) {
    const a = Ve(o);
    a !== "." && (t[a] = mn(r));
  }
  return Object.keys(t).length === 0 ? { ...zt } : t;
}
function xt(e, n, t, o) {
  const r = [];
  let a = Math.floor(e), l = Math.floor(n);
  const f = Math.floor(t), v = Math.floor(o), g = Math.abs(f - a), c = Math.abs(v - l), i = a < f ? 1 : -1, y = l < v ? 1 : -1;
  let k = g - c;
  for (let d = 0; d < 2048 && (r.push({ x: a, y: l }), !(a === f && l === v)); d++) {
    const w = k * 2;
    w > -c && (k -= c, a += i), w < g && (k += g, l += y);
  }
  return r;
}
function Gt(e, n, t, o, r) {
  const a = Math.min(Math.floor(e), Math.floor(t)), l = Math.max(Math.floor(e), Math.floor(t)), f = Math.min(Math.floor(n), Math.floor(o)), v = Math.max(Math.floor(n), Math.floor(o)), g = [];
  for (let c = f; c <= v; c++)
    for (let i = a; i <= l; i++)
      (r || i === a || i === l || c === f || c === v) && g.push({ x: i, y: c });
  return g;
}
function Ut(e, n, t) {
  return e.slice(0, n) + t + e.slice(n + 1);
}
function Vo(e = {}) {
  const n = e.initialGrid && e.initialGrid.length > 0 ? e.initialGrid.length : jt, t = e.initialGrid && e.initialGrid.length > 0 ? Math.max(1, ...e.initialGrid.map((Y) => Y.length)) : jt;
  let o = He(e.width, t), r = He(e.height, n), a = bt(e.initialGrid, o, r), l = Vt(e.palette), f = Object.keys(l)[0] ?? "W", v = "pen", g = !1, c = !1, i = !0;
  const y = [], k = [];
  let d = e.doc ?? null, w = null, x = null, u = null, m = null, h = null, b = null, p = null, s = null, S = null, M = null;
  const C = /* @__PURE__ */ new Map(), A = [];
  let _ = !1, R = !1, L = null, I = null, P = null, E = 10;
  const $ = () => {
    var Y;
    (Y = e.onChange) == null || Y.call(e, a.slice());
  }, B = () => {
    y.push({
      width: o,
      height: r,
      grid: a.slice()
    }), y.length > mt && y.shift(), k.length = 0;
  }, z = (Y, F) => {
    const V = [{ x: Y, y: F }], H = o - 1 - Y, re = r - 1 - F;
    return g && V.push({ x: H, y: F }), c && V.push({ x: Y, y: re }), g && c && V.push({ x: H, y: re }), V;
  }, Q = (Y, F) => {
    const V = Ve(F);
    let H = !1;
    for (const re of Y) {
      const se = z(Math.floor(re.x), Math.floor(re.y));
      for (const ae of se) {
        if (ae.x < 0 || ae.x >= o || ae.y < 0 || ae.y >= r) continue;
        const ue = a[ae.y];
        ue !== void 0 && ue[ae.x] !== V && (a[ae.y] = Ut(ue, ae.x, V), H = !0);
      }
    }
    return H;
  }, ee = (Y, F) => {
    const V = Ve(F);
    for (const H of Y) {
      const re = z(Math.floor(H.x), Math.floor(H.y));
      for (const se of re) {
        if (se.x < 0 || se.x >= o || se.y < 0 || se.y >= r) continue;
        const ae = a[se.y];
        if (ae !== void 0 && ae[se.x] !== V)
          return !0;
      }
    }
    return !1;
  }, O = () => v === "eraser" ? "." : f, j = () => {
    for (const [Y, F] of C)
      F.classList.toggle("active", Y === v);
    b && (b.classList.toggle("active", g), b.textContent = g ? "镜像X:开" : "镜像X:关"), p && (p.classList.toggle("active", c), p.textContent = c ? "镜像Y:开" : "镜像Y:关"), s && s.classList.toggle("active", i), S && (S.disabled = y.length === 0), M && (M.disabled = k.length === 0);
  }, K = () => {
    if (!(!m || !d)) {
      m.replaceChildren();
      for (const [Y, F] of Object.entries(l)) {
        const V = d.createElement("button");
        V.type = "button", V.className = Y === f ? "mvu-fd-swatch active" : "mvu-fd-swatch", V.title = `${Y}: ${F}`;
        const H = d.createElement("span");
        H.className = "mvu-fd-swatch-dot", H.style.backgroundColor = mn(F);
        const re = d.createElement("span");
        re.textContent = Y, V.appendChild(H), V.appendChild(re), V.addEventListener("click", () => {
          N(Y), v === "eraser" && ne("pen");
        }), m.appendChild(V);
      }
    }
  }, Z = (Y) => {
    if (!h) return;
    const F = Y ? `(${Y.x}, ${Y.y})` : "(-, -)";
    h.textContent = `画布 ${o}×${r} · 工具:${v} · 色阶:${f} · 坐标:${F}`;
  }, T = () => {
    if (!x || !u) return;
    const Y = Math.max(o, r, 1);
    E = Math.max(4, Math.min(20, Math.floor(320 / Y)));
    const F = o * E, V = r * E;
    (x.width !== F || x.height !== V) && (x.width = F, x.height = V), u.clearRect(0, 0, F, V), u.imageSmoothingEnabled = !1;
    for (let H = 0; H < r; H++) {
      const re = a[H] ?? "";
      for (let se = 0; se < o; se++) {
        const ae = re[se] ?? ".";
        if (ae === ".") continue;
        const ue = l[ae];
        ue && (u.fillStyle = ue, u.fillRect(se * E, H * E, E, E));
      }
    }
    if (_ && I && P && (v === "line" || v === "rect")) {
      const H = v === "line" ? xt(I.x, I.y, P.x, P.y) : Gt(
        I.x,
        I.y,
        P.x,
        P.y,
        !1
      ), re = l[f] ?? "#f5d466";
      u.save(), u.globalAlpha = 0.6, u.fillStyle = re;
      for (const se of H)
        for (const ae of z(se.x, se.y))
          ae.x < 0 || ae.x >= o || ae.y < 0 || ae.y >= r || u.fillRect(ae.x * E, ae.y * E, E, E);
      u.restore();
    }
    if (i && E >= 6) {
      u.save(), u.strokeStyle = "rgba(255, 240, 200, 0.16)", u.lineWidth = 1, u.beginPath();
      for (let H = 0; H <= F; H += E)
        u.moveTo(H + 0.5, 0), u.lineTo(H + 0.5, V);
      for (let H = 0; H <= V; H += E)
        u.moveTo(0, H + 0.5), u.lineTo(F, H + 0.5);
      u.stroke(), u.restore();
    }
  }, W = () => ({
    width: o,
    height: r,
    grid: a.slice(),
    palette: { ...l },
    activeKey: f,
    tool: v,
    mirrorX: g,
    mirrorY: c,
    showGrid: i,
    canUndo: y.length > 0,
    canRedo: k.length > 0
  }), G = () => a.slice(), te = (Y, F) => {
    const V = Y.length > 0 ? He(Y.length, r) : r;
    o = Y.length > 0 ? He(Math.max(1, ...Y.map((re) => re.length)), o) : o, r = V, a = bt(Y, o, r), F && (l = Vt(F), l[f] || (f = Object.keys(l)[0] ?? "W")), y.length = 0, k.length = 0, j(), K(), Z(null), T();
  }, ne = (Y) => {
    v = Y, j(), Z(null);
  }, N = (Y) => {
    const F = Ve(Y);
    F !== "." && (f = F), K(), Z(null);
  }, oe = (Y, F) => {
    g = !!Y, F !== void 0 && (c = !!F), j();
  }, ie = (Y) => {
    i = !!Y, j(), T();
  }, le = (Y, F, V) => {
    var Ce, xe, _e;
    const H = Math.floor(Y), re = Math.floor(F);
    if (H < 0 || H >= o || re < 0 || re >= r) return 0;
    const se = V !== void 0 ? Ve(V) : O(), ae = ((Ce = a[re]) == null ? void 0 : Ce[H]) ?? ".";
    if (ae === se) return 0;
    B();
    const ue = z(H, re), ye = [], ve = new Uint8Array(o * r);
    let Me = 0;
    for (const fe of ue) {
      if (fe.x < 0 || fe.x >= o || fe.y < 0 || fe.y >= r || (((xe = a[fe.y]) == null ? void 0 : xe[fe.x]) ?? ".") !== ae) continue;
      const Re = fe.y * o + fe.x;
      ve[Re] !== 1 && (ve[Re] = 1, ye.push(fe));
    }
    for (; ye.length > 0; ) {
      const fe = ye.pop();
      if (!fe) break;
      const Re = a[fe.y];
      if (Re === void 0 || Re[fe.x] !== ae) continue;
      a[fe.y] = Ut(Re, fe.x, se), Me++;
      const Ye = [
        { x: fe.x - 1, y: fe.y },
        { x: fe.x + 1, y: fe.y },
        { x: fe.x, y: fe.y - 1 },
        { x: fe.x, y: fe.y + 1 }
      ];
      for (const pe of Ye) {
        if (pe.x < 0 || pe.x >= o || pe.y < 0 || pe.y >= r) continue;
        const ce = pe.y * o + pe.x;
        ve[ce] !== 1 && (((_e = a[pe.y]) == null ? void 0 : _e[pe.x]) ?? ".") === ae && (ve[ce] = 1, ye.push(pe));
      }
    }
    return Me > 0 && ($(), j(), T()), Me;
  }, de = (Y, F) => {
    var ae;
    const V = Math.floor(Y), H = Math.floor(F);
    if (V < 0 || V >= o || H < 0 || H >= r) return;
    if (v === "eyedropper") {
      const ue = ((ae = a[H]) == null ? void 0 : ae[V]) ?? ".";
      ue !== "." && N(ue);
      return;
    }
    if (v === "fill") {
      le(V, H);
      return;
    }
    const re = O(), se = [{ x: V, y: H }];
    ee(se, re) && (B(), Q(se, re) && ($(), j(), T()));
  }, he = (Y, F, V, H) => {
    const re = xt(Y, F, V, H), se = O();
    ee(re, se) && (B(), Q(re, se) && ($(), j(), T()));
  }, ke = (Y, F, V, H, re = !1) => {
    const se = Gt(Y, F, V, H, re), ae = O();
    ee(se, ae) && (B(), Q(se, ae) && ($(), j(), T()));
  }, me = () => {
    const Y = ".".repeat(o);
    a.every((V) => V === Y) || (B(), a = Array.from({ length: r }, () => Y), $(), j(), T());
  }, be = (Y, F) => {
    const V = He(Y, o), H = He(F, r);
    V === o && H === r || (B(), o = V, r = H, a = bt(a, o, r), $(), j(), Z(null), T());
  }, Se = () => {
    const Y = y.pop();
    return Y ? (k.push({
      width: o,
      height: r,
      grid: a.slice()
    }), k.length > mt && k.shift(), o = Y.width, r = Y.height, a = Y.grid.slice(), $(), j(), Z(null), T(), !0) : !1;
  }, X = () => {
    const Y = k.pop();
    return Y ? (y.push({
      width: o,
      height: r,
      grid: a.slice()
    }), y.length > mt && y.shift(), o = Y.width, r = Y.height, a = Y.grid.slice(), $(), j(), Z(null), T(), !0) : !1;
  }, U = (Y, F) => {
    if (!x) return null;
    const V = x.getBoundingClientRect();
    if (V.width <= 0 || V.height <= 0) return null;
    const H = Math.floor((Y - V.left) / V.width * o), re = Math.floor((F - V.top) / V.height * r);
    return H < 0 || H >= o || re < 0 || re >= r ? null : { x: H, y: re };
  }, D = () => {
    for (const Y of A)
      Y();
    A.length = 0, C.clear(), x && (x.width = 0, x.height = 0), w != null && w.parentNode && w.parentNode.removeChild(w), w = null, x = null, u = null, m = null, h = null, b = null, p = null, s = null, S = null, M = null, _ = !1, R = !1, L = null, I = null, P = null;
  };
  return {
    mount: (Y) => {
      D();
      const F = e.doc ?? Y.ownerDocument;
      d = F;
      const V = F.createElement("div");
      V.className = "mvu-fd-root", w = V;
      const H = F.createElement("div");
      H.className = "mvu-fd-toolbar";
      for (const pe of jo) {
        const ce = F.createElement("button");
        ce.type = "button", ce.className = "mvu-ws-btn", ce.setAttribute("data-fd-tool", pe.id), ce.textContent = pe.label;
        const Le = () => {
          ne(pe.id);
        };
        ce.addEventListener("click", Le), A.push(() => ce.removeEventListener("click", Le)), C.set(pe.id, ce), H.appendChild(ce);
      }
      b = F.createElement("button"), b.type = "button", b.className = "mvu-ws-btn";
      const re = () => oe(!g, c);
      b.addEventListener("click", re), A.push(() => b == null ? void 0 : b.removeEventListener("click", re)), H.appendChild(b), p = F.createElement("button"), p.type = "button", p.className = "mvu-ws-btn";
      const se = () => oe(g, !c);
      p.addEventListener("click", se), A.push(() => p == null ? void 0 : p.removeEventListener("click", se)), H.appendChild(p), s = F.createElement("button"), s.type = "button", s.className = "mvu-ws-btn", s.textContent = "网格";
      const ae = () => ie(!i);
      s.addEventListener("click", ae), A.push(() => s == null ? void 0 : s.removeEventListener("click", ae)), H.appendChild(s), S = F.createElement("button"), S.type = "button", S.className = "mvu-ws-btn", S.textContent = "撤销";
      const ue = () => {
        Se();
      };
      S.addEventListener("click", ue), A.push(() => S == null ? void 0 : S.removeEventListener("click", ue)), H.appendChild(S), M = F.createElement("button"), M.type = "button", M.className = "mvu-ws-btn", M.textContent = "重做";
      const ye = () => {
        X();
      };
      M.addEventListener("click", ye), A.push(() => M == null ? void 0 : M.removeEventListener("click", ye)), H.appendChild(M);
      const ve = F.createElement("button");
      ve.type = "button", ve.className = "mvu-ws-btn danger", ve.textContent = "清空";
      const Me = () => me();
      ve.addEventListener("click", Me), A.push(() => ve.removeEventListener("click", Me)), H.appendChild(ve);
      const Ce = F.createElement("div");
      Ce.className = "mvu-fd-board";
      const xe = F.createElement("canvas");
      xe.className = "mvu-fd-canvas", x = xe, u = xe.getContext("2d"), Ce.appendChild(xe), h = F.createElement("div"), h.className = "mvu-fd-probe", m = F.createElement("div"), m.className = "mvu-fd-palette";
      const _e = (pe) => {
        const ce = U(pe.clientX, pe.clientY);
        if (ce) {
          if (typeof xe.setPointerCapture == "function")
            try {
              xe.setPointerCapture(pe.pointerId);
            } catch {
            }
          if (_ = !0, R = !1, L = ce, Z(ce), v === "eyedropper")
            de(ce.x, ce.y);
          else if (v === "fill")
            le(ce.x, ce.y);
          else if (v === "line" || v === "rect")
            I = ce, P = ce, T();
          else {
            const Le = O(), Fe = [ce];
            ee(Fe, Le) && (B(), R = !0, Q(Fe, Le) && ($(), j(), T()));
          }
        }
      }, fe = (pe) => {
        const ce = U(pe.clientX, pe.clientY);
        if (Z(ce), !(!_ || !ce)) {
          if (v === "line" || v === "rect") {
            P = ce, T();
            return;
          }
          if (v === "pen" || v === "eraser") {
            const Le = L ?? ce, Fe = xt(Le.x, Le.y, ce.x, ce.y);
            L = ce;
            const Pt = O();
            if (!ee(Fe, Pt)) return;
            R || (B(), R = !0), Q(Fe, Pt) && ($(), j(), T());
          }
        }
      }, Re = (pe) => {
        if (_) {
          if ((v === "line" || v === "rect") && I) {
            const ce = U(pe.clientX, pe.clientY) ?? P ?? I;
            v === "line" ? he(I.x, I.y, ce.x, ce.y) : ke(I.x, I.y, ce.x, ce.y, !1);
          }
          _ = !1, R = !1, L = null, I = null, P = null, T();
        }
      };
      xe.addEventListener("pointerdown", _e), xe.addEventListener("pointermove", fe), xe.addEventListener("pointerup", Re), xe.addEventListener("pointercancel", Re), A.push(() => {
        xe.removeEventListener("pointerdown", _e), xe.removeEventListener("pointermove", fe), xe.removeEventListener("pointerup", Re), xe.removeEventListener("pointercancel", Re);
      });
      const Ye = F.defaultView;
      Ye && (Ye.addEventListener("pointerup", Re), A.push(() => Ye.removeEventListener("pointerup", Re))), V.appendChild(H), V.appendChild(Ce), V.appendChild(h), V.appendChild(m), Y.appendChild(V), j(), K(), Z(null), T();
    },
    getSnapshot: W,
    getGrid: G,
    setGrid: te,
    setTool: ne,
    setActiveKey: N,
    setMirror: oe,
    setShowGrid: ie,
    applyPoint: de,
    applyLine: he,
    applyRect: ke,
    floodFill: le,
    clear: me,
    resize: be,
    undo: Se,
    redo: X,
    render: T,
    destroy: () => {
      D(), y.length = 0, k.length = 0, d = null;
    }
  };
}
const hr = "2.0.0-studio-paint-ts", qt = Object.freeze([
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
]), Uo = Object.freeze([
  "GOLD",
  "RED",
  "CYAN",
  "GREEN",
  "VIOLET"
]), bn = Object.freeze({
  k: "#1d1a27",
  s: "#f3c7a4",
  h: "#4e62a8",
  g: "#b84550",
  t: "#d8a84a",
  a: "#58b6d4",
  w: "#f6f2e8"
});
function xn() {
  const e = yt.octopath_hd2d;
  if (e) return e;
  const n = Object.values(yt)[0];
  if (!n)
    throw new Error("BUILTIN_PALETTES is empty");
  return n;
}
function Ct(e) {
  return {
    buildProceduralPalettes: (n, t, o, r, a) => {
      const l = An(e, e.GOLD, o, r, a);
      return {
        cqPalette: l.cqPalette,
        mvuPalette: l.mvuPalette
      };
    },
    buildHumanRig: (n, t, o, r, a) => {
      const l = t ?? e, f = o ?? l.GOLD;
      return At(n, l, f, r === "RED" || r === "GOLD" || r === "CYAN" || r === "GREEN" || r === "VIOLET" ? r : "GOLD", a);
    }
  };
}
function qo(e = []) {
  const n = /* @__PURE__ */ new Map();
  for (const t of e)
    t != null && t.id && n.set(t.id, {
      id: t.id,
      name: t.name,
      rig: Ae(t.rig),
      toneKey: t.toneKey,
      updatedAt: t.updatedAt
    });
  return {
    listTokens() {
      return Array.from(n.values()).sort((t, o) => o.updatedAt - t.updatedAt).map((t) => ({
        id: t.id,
        name: t.name,
        rig: Ae(t.rig),
        toneKey: t.toneKey,
        updatedAt: t.updatedAt
      }));
    },
    saveToken(t) {
      t != null && t.id && n.set(t.id, {
        id: t.id,
        name: t.name || t.id,
        rig: Ae(t.rig),
        toneKey: t.toneKey,
        updatedAt: Number.isFinite(t.updatedAt) ? t.updatedAt : Date.now()
      });
    },
    removeToken(t) {
      return n.delete(t);
    }
  };
}
function Ko(e = []) {
  const n = /* @__PURE__ */ new Map();
  for (const t of e) {
    const o = vt(t);
    n.set(o.packId, o);
  }
  return {
    listPacks() {
      return Array.from(n.values()).sort((t, o) => o.updatedAt - t.updatedAt).map((t) => Ae(t));
    },
    savePack(t) {
      const o = vt(t);
      n.set(o.packId, o);
    },
    removePack(t) {
      return n.delete(t);
    }
  };
}
function yn(e = "中性素体") {
  const n = xn();
  try {
    const t = At(
      {
        headBase: "universal",
        headSlot: "none",
        faceSlot: "smile",
        garbSlot: "neutral",
        backSlot: "none",
        poseState: "stand",
        colorTheme: "NEUTRAL"
      },
      n,
      n.GOLD,
      "GOLD"
    );
    return t.name = e, Te(t);
  } catch {
    return Te({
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
function lt(e, n = 16, t = 16) {
  const o = wt(e), r = o.gw > 0 ? o.gw : n, a = o.gh > 0 ? o.gh : t, l = [];
  for (let f = 0; f < a; f++) {
    let v = "";
    for (let g = 0; g < r; g++) {
      const c = e ? Rn(e, f, g) : ".";
      v += c && c.length === 1 ? c : ".";
    }
    l.push(v);
  }
  return l;
}
function Kt(e) {
  const n = {};
  for (const [t, o] of Object.entries(e.palette))
    o && typeof o.hex == "string" && o.hex.startsWith("#") && (n[t] = o.hex);
  return Object.keys(n).length > 0 ? n : { ...bn };
}
function Ke(e, n, t, o = {}) {
  const r = e.renderToBuffer(n, {
    pixelScale: o.pixelScale ?? 3,
    outlineMode: o.outlineMode ?? n.outlineMode,
    outlineRatio: o.outlineRatio ?? n.outlineRatio,
    timeSec: o.timeSec,
    isolatedLayerId: o.isolatedLayerId
  });
  t.width !== r.width && (t.width = r.width), t.height !== r.height && (t.height = r.height);
  const a = t.getContext("2d");
  if (a) {
    if (a.clearRect(0, 0, r.width, r.height), typeof a.createImageData == "function" && typeof a.putImageData == "function") {
      const l = a.createImageData(r.width, r.height);
      l.data.set(r.data), a.putImageData(l, 0, 0);
      return;
    }
    for (let l = 0; l < r.height; l++)
      for (let f = 0; f < r.width; f++) {
        const v = (l * r.width + f) * 4, g = r.data[v + 3] ?? 0;
        if (g === 0) continue;
        const c = r.data[v] ?? 0, i = r.data[v + 1] ?? 0, y = r.data[v + 2] ?? 0;
        a.fillStyle = `rgba(${c},${i},${y},${(g / 255).toFixed(3)})`, a.fillRect(f, l, 1, 1);
      }
  }
}
function Zt(e) {
  return {
    toast(n, t = "info") {
      e(n, t);
    },
    async alert(n, t) {
      e(`${n}: ${t}`, "info");
    },
    async confirm(n, t) {
      return !0;
    },
    async prompt(n, t = "") {
      return t;
    },
    destroy() {
    }
  };
}
function Zo(e = 24) {
  const n = new Uint8ClampedArray(e * e * 4), t = (o, r, a, l, f, v = 255) => {
    if (o < 0 || o >= e || r < 0 || r >= e) return;
    const g = (r * e + o) * 4;
    n[g] = a, n[g + 1] = l, n[g + 2] = f, n[g + 3] = v;
  };
  for (let o = 3; o <= 10; o++)
    for (let r = 8; r <= 15; r++)
      t(r, o, 243, 199, 164);
  for (let o = 2; o <= 5; o++)
    for (let r = 7; r <= 16; r++)
      t(r, o, 78, 98, 168);
  for (let o = 11; o <= 17; o++)
    for (let r = 8; r <= 15; r++)
      t(r, o, 184, 69, 80);
  for (let o = 18; o <= 21; o++) {
    for (let r = 9; r <= 11; r++) t(r, o, 60, 52, 74);
    for (let r = 13; r <= 15; r++) t(r, o, 60, 52, 74);
  }
  return { data: n, width: e, height: e };
}
function ge(e, n, t, o = "default", r) {
  const a = e.createElement("button");
  a.type = "button", a.textContent = n;
  const l = o === "primary" ? "#4e3e72" : o === "danger" ? "#5e2432" : "#28223a", f = o === "primary" ? "#e6b245" : o === "danger" ? "#e24a53" : "#493f63";
  return a.style.cssText = `padding:5px 10px;border-radius:4px;border:1px solid ${f};background:${l};color:#f7f1e1;font-size:12px;cursor:pointer;line-height:1.2;`, a.addEventListener("click", t), r.push(() => a.removeEventListener("click", t)), a;
}
function Qe(e) {
  for (; e.firstChild; )
    e.removeChild(e.firstChild);
}
function Jo(e, n) {
  const { state: t, dom: o, domCleanups: r, managedCanvases: a, activePalette: l, renderer: f } = n, v = e.createElement("div");
  v.style.cssText = "display:flex;flex-direction:column;gap:10px;";
  const g = e.createElement("div");
  g.style.cssText = "display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;";
  const c = e.createElement("canvas");
  c.style.cssText = "width:128px;height:128px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;", a.add(c), o.charPreviewCanvas = c;
  const i = e.createElement("div");
  i.style.cssText = "display:flex;flex-direction:column;gap:6px;flex:1;min-width:200px;";
  const y = e.createElement("div");
  y.style.cssText = "font-size:12px;color:#e6b245;font-weight:600;", o.charInfoEl = y, i.appendChild(y);
  const k = e.createElement("div");
  k.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
  const d = (p, s, S) => {
    const M = e.createElement("select");
    M.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    for (const A of p) {
      const _ = e.createElement("option");
      _.value = A, _.textContent = A, A === s && (_.selected = !0), M.appendChild(_);
    }
    const C = () => {
      const A = p.find((_) => _ === M.value);
      A && S(A);
    };
    return M.addEventListener("change", C), r.push(() => M.removeEventListener("change", C)), M;
  };
  k.appendChild(
    d(It, t.bpHeadBase, (p) => {
      t.bpHeadBase = p;
    })
  ), k.appendChild(
    d(Tt, t.bpFaceSlot, (p) => {
      t.bpFaceSlot = p;
    })
  ), k.appendChild(
    d(fn, t.bpPoseState, (p) => {
      t.bpPoseState = p;
    })
  ), k.appendChild(
    d(Uo, t.bpToneKey, (p) => {
      t.bpToneKey = p;
    })
  ), k.appendChild(
    ge(
      e,
      "编译角色素体",
      () => {
        try {
          const p = Ct(l), s = Eo(
            {
              name: t.activeRigName,
              slots: {
                headBase: t.bpHeadBase,
                faceSlot: t.bpFaceSlot,
                poseState: t.bpPoseState,
                garbSlot: "neutral",
                hairSlot: "none",
                headSlot: "none",
                backSlot: "none",
                handSlot: "none",
                colorTheme: t.bpToneKey
              }
            },
            null,
            {
              palette: l,
              rigLib: {
                buildHumanRig: (S, M, C, A) => At(S, M, C, A)
              },
              semanticCodec: {
                decompileIsolatedTextToRig: (S) => _t({ ...S }, null, { rigLib: p })
              }
            }
          );
          n.getController().setCurrentRig(s.rig, s.blueprint.name || t.activeRigName), n.setStatus(
            `已编译角色蓝图 (${t.bpHeadBase}/${t.bpFaceSlot}/${t.bpPoseState})`,
            "ok"
          );
        } catch (p) {
          const s = p instanceof Error ? p.message : String(p);
          n.setStatus(`蓝图编译失败: ${s}`, "err");
        }
      },
      "primary",
      r
    )
  ), i.appendChild(k);
  const w = e.createElement("div");
  w.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;", w.appendChild(
    d(Go, t.currentRig.outlineMode, (p) => {
      t.currentRig = Te({ ...t.currentRig, outlineMode: p }), f.clearCache(), n.refreshAllViews();
    })
  ), w.appendChild(
    ge(
      e,
      "存入立绘库",
      () => {
        const p = n.getController().saveCurrentToSpriteBank(t.activeRigName);
        n.setStatus(`已保存「${p.name}」到立绘库`, "ok");
      },
      "primary",
      r
    )
  ), w.appendChild(
    ge(
      e,
      "重置素体",
      () => {
        n.getController().setCurrentRig(yn("中性素体"), "中性素体"), n.setStatus("已重置为默认中性素体", "info");
      },
      "default",
      r
    )
  ), i.appendChild(w), g.appendChild(c), g.appendChild(i), v.appendChild(g);
  const x = e.createElement("div");
  x.textContent = "1D 语义编解码编辑器（支持导出、手动编辑、导入卡片/Rig 文本）", x.style.cssText = "font-size:12px;color:#b8b0cc;", v.appendChild(x);
  const u = e.createElement("textarea");
  u.rows = 6, u.style.cssText = "width:100%;box-sizing:border-box;padding:6px;border-radius:4px;border:1px solid #493f63;background:#14111d;color:#f7f1e1;font-family:monospace;font-size:12px;resize:vertical;", o.semanticTextarea = u, v.appendChild(u);
  const m = e.createElement("div");
  m.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;", m.appendChild(
    ge(
      e,
      "刷新导出 1D",
      () => {
        u.value = n.getController().exportSemantic1D(), n.setStatus(`已导出 1D 语义文本 (${u.value.length} 字符)`, "ok");
      },
      "default",
      r
    )
  ), m.appendChild(
    ge(
      e,
      "应用导入 1D",
      () => {
        const p = n.getController().importSemantic1D(u.value);
        p.ok ? n.setStatus("已成功反编译并应用 1D 语义数据", "ok") : n.setStatus(`导入失败: ${p.error ?? "格式错误"}`, "err");
      },
      "primary",
      r
    )
  ), m.appendChild(
    ge(
      e,
      "解析角色卡/JSON",
      () => {
        try {
          const p = En(u.value);
          p.customRig ? (n.getController().setCurrentRig(p.customRig, p.parsed.coreName), n.setStatus(`已导入角色「${p.parsed.coreName}」`, "ok")) : (t.activeRigName = p.parsed.coreName || t.activeRigName, n.refreshAllViews(), n.setStatus(`已解析角色名「${t.activeRigName}」`, "ok"));
        } catch (p) {
          const s = p instanceof Error ? p.message : String(p);
          n.setStatus(`解析失败: ${s}`, "err");
        }
      },
      "default",
      r
    )
  ), v.appendChild(m);
  const h = e.createElement("div");
  h.textContent = "已封存立绘库", h.style.cssText = "font-size:12px;color:#e6b245;font-weight:600;margin-top:4px;", v.appendChild(h);
  const b = e.createElement("div");
  return b.style.cssText = "display:flex;flex-direction:column;gap:6px;", o.spriteListHost = b, v.appendChild(b), v;
}
function Qo(e, n) {
  const { state: t, dom: o, domCleanups: r, partLib: a } = n, l = e.createElement("div");
  l.style.cssText = "display:flex;flex-direction:column;gap:8px;";
  const f = e.createElement("div");
  f.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;", f.appendChild(
    ge(
      e,
      "拆入当前角色图层",
      () => {
        const g = a.inspectSplittableRig(t.currentRig, t.activeRigName);
        if (!g.splittable) {
          n.setStatus(`无法拆分: ${g.reason}`, "warn");
          return;
        }
        const c = a.importRigLayersAsParts(t.currentRig, t.activeRigName);
        n.refreshPartLibUI(), n.setStatus(`已拆入 ${c.length} 个部件到部件库`, "ok");
      },
      "primary",
      r
    )
  ), f.appendChild(
    ge(
      e,
      "切换仅用自定义部件",
      () => {
        const g = !a.isBuiltinDisabled();
        a.setBuiltinDisabled(g), n.setStatus(g ? "已开启：仅使用自定义部件" : "已恢复：包含内置基础部件", "info");
      },
      "default",
      r
    )
  ), f.appendChild(
    ge(
      e,
      "清空部件库",
      () => {
        a.resetToDefault(), n.refreshPartLibUI(), n.setStatus("已清空自定义部件库", "info");
      },
      "danger",
      r
    )
  ), l.appendChild(f);
  const v = e.createElement("div");
  return v.style.cssText = "display:flex;flex-direction:column;gap:6px;", o.partListHost = v, l.appendChild(v), l;
}
function er(e, n) {
  const { state: t, dom: o, domCleanups: r, worldPackStore: a } = n, l = e.createElement("div");
  l.style.cssText = "display:flex;flex-direction:column;gap:8px;";
  const f = e.createElement("div");
  f.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;", f.appendChild(
    ge(
      e,
      "+ 新建秘宝包",
      async () => {
        const c = (await n.getDialogApi().prompt("新建世界观秘宝包", "自定义世界观秘宝包") ?? "").trim() || `秘宝包_${Date.now().toString(36).slice(-4)}`, i = vt({
          schema: "MVU_WORLD_PACK_V2",
          packId: `pack_${Date.now().toString(36)}`,
          label: c,
          description: "工坊创建的自定义秘宝包",
          enabled: !0,
          updatedAt: Date.now(),
          items: {},
          weaponVariants: {},
          vfx: {}
        });
        a.savePack(i), n.syncWorldPackToRegistry(i), t.activeWorldPackId = i.packId, n.refreshWorldPackUI(), n.setStatus(`已新建秘宝包「${i.label}」`, "ok");
      },
      "primary",
      r
    )
  ), l.appendChild(f);
  const v = e.createElement("div");
  return v.style.cssText = "display:flex;flex-direction:column;gap:6px;", o.worldPackHost = v, l.appendChild(v), l;
}
function tr(e, n) {
  const { state: t, dom: o, domCleanups: r, freeDraw: a } = n, l = e.createElement("div");
  l.style.cssText = "display:flex;flex-direction:column;gap:8px;";
  const f = e.createElement("div");
  f.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
  const v = e.createElement("select");
  v.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const g = () => {
    const i = Number(v.value);
    Number.isInteger(i) && i >= 0 && i < t.currentRig.layers.length && (t.activeLayerIndex = i, n.syncFreeDrawFromActiveLayer());
  };
  v.addEventListener("change", g), r.push(() => v.removeEventListener("change", g)), o.freeDrawLayerSel = v, f.appendChild(v), f.appendChild(
    ge(
      e,
      "载入当前图层",
      () => n.syncFreeDrawFromActiveLayer(),
      "default",
      r
    )
  ), f.appendChild(
    ge(
      e,
      "写回当前图层",
      () => n.commitFreeDrawToActiveLayer(),
      "primary",
      r
    )
  ), f.appendChild(
    ge(
      e,
      "撤销",
      () => {
        a.undo();
      },
      "default",
      r
    )
  ), f.appendChild(
    ge(
      e,
      "重做",
      () => {
        a.redo();
      },
      "default",
      r
    )
  ), l.appendChild(f);
  const c = e.createElement("div");
  return c.style.cssText = "padding:8px;border:1px solid #3c3354;border-radius:4px;background:#161222;", l.appendChild(c), a.mount(c), l;
}
function nr(e = {}) {
  let n = Math.max(4, Math.min(64, Math.round(e.width ?? 16))), t = Math.max(4, Math.min(64, Math.round(e.height ?? 16))), o = { ...e.palette ?? bn }, r = Object.keys(o)[0] ?? "k", a = "pen", l = !1, f = !1, v = !0, g = e.initialGrid ? lt([...e.initialGrid], n, t) : Array.from({ length: t }, () => ".".repeat(n));
  const c = [], i = [];
  let y = null, k = null, d = null;
  const w = [];
  function x() {
    c.push([...g]), c.length > 40 && c.shift(), i.length = 0;
  }
  function u() {
    e.onChange && e.onChange([...g]);
  }
  function m(s, S, M) {
    if (s < 0 || s >= n || S < 0 || S >= t) return;
    const C = g[S];
    if (C === void 0) return;
    const A = M.length > 0 ? M.charAt(0) : ".";
    g[S] = C.slice(0, s) + A + C.slice(s + 1);
  }
  function h(s, S, M) {
    m(s, S, M), l && m(n - 1 - s, S, M), f && m(s, t - 1 - S, M), l && f && m(n - 1 - s, t - 1 - S, M);
  }
  function b() {
    if (!k) return;
    const s = Math.max(4, Math.floor(224 / Math.max(n, t, 1))), S = n * s, M = t * s;
    k.width !== S && (k.width = S), k.height !== M && (k.height = M);
    const C = k.getContext("2d");
    if (C) {
      C.fillStyle = "#14111d", C.fillRect(0, 0, S, M);
      for (let A = 0; A < t; A++) {
        const _ = g[A] ?? "";
        for (let R = 0; R < n; R++) {
          const L = _.charAt(R);
          L && L !== "." ? (C.fillStyle = o[L] ?? "#e6b245", C.fillRect(R * s, A * s, s, s)) : v && (C.fillStyle = (R + A) % 2 === 0 ? "#1b1727" : "#221d30", C.fillRect(R * s, A * s, s, s));
        }
      }
      d && (d.textContent = `${n}×${t} · 工具:${a} · 色键:${r}`);
    }
  }
  function p() {
    for (; w.length > 0; ) {
      const s = w.pop();
      s && s();
    }
    if (k && (k.width = 0, k.height = 0, k = null), d = null, y) {
      for (; y.firstChild; ) y.removeChild(y.firstChild);
      y = null;
    }
  }
  return {
    mount(s) {
      p(), y = s;
      const S = e.doc ?? s.ownerDocument;
      if (!S) return;
      const M = S.createElement("div");
      M.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:flex-start;";
      const C = S.createElement("canvas");
      C.style.cssText = "border:1px solid #4a4063;image-rendering:pixelated;background:#14111d;cursor:crosshair;";
      const A = (R) => {
        const L = C.getBoundingClientRect();
        if (L.width <= 0 || L.height <= 0) return;
        const I = Math.floor((R.clientX - L.left) / L.width * n), P = Math.floor((R.clientY - L.top) / L.height * t);
        this.applyPoint(I, P);
      };
      C.addEventListener("click", A), w.push(() => C.removeEventListener("click", A));
      const _ = S.createElement("div");
      _.style.cssText = "font-size:12px;color:#b8b0cc;", M.appendChild(C), M.appendChild(_), s.appendChild(M), k = C, d = _, b();
    },
    getSnapshot() {
      return {
        width: n,
        height: t,
        grid: [...g],
        palette: { ...o },
        activeKey: r,
        tool: a,
        mirrorX: l,
        mirrorY: f,
        showGrid: v,
        canUndo: c.length > 0,
        canRedo: i.length > 0
      };
    },
    getGrid() {
      return [...g];
    },
    setGrid(s, S) {
      x();
      const M = Math.max(1, s.length), C = Math.max(1, ...s.map((A) => A.length));
      n = C, t = M, g = lt([...s], C, M), S && Object.keys(S).length > 0 && (o = { ...S }, o[r] || (r = Object.keys(o)[0] ?? "k")), b(), u();
    },
    setTool(s) {
      a = s, b();
    },
    setActiveKey(s) {
      s.length > 0 && (r = s.charAt(0)), b();
    },
    setMirror(s, S) {
      l = s, typeof S == "boolean" && (f = S);
    },
    setShowGrid(s) {
      v = s, b();
    },
    applyPoint(s, S) {
      var C;
      if (s < 0 || s >= n || S < 0 || S >= t) return;
      if (a === "eyedropper") {
        const A = ((C = g[S]) == null ? void 0 : C.charAt(s)) ?? ".";
        A && A !== "." && (r = A), b();
        return;
      }
      if (a === "fill") {
        this.floodFill(s, S, r);
        return;
      }
      x(), h(s, S, a === "eraser" ? "." : r), b(), u();
    },
    applyLine(s, S, M, C) {
      x();
      const A = a === "eraser" ? "." : r;
      let _ = Math.round(s), R = Math.round(S);
      const L = Math.round(M), I = Math.round(C), P = Math.abs(L - _), E = Math.abs(I - R), $ = _ < L ? 1 : -1, B = R < I ? 1 : -1;
      let z = P - E;
      for (let Q = 0; Q < 1024 && (h(_, R, A), !(_ === L && R === I)); Q++) {
        const ee = 2 * z;
        ee > -E && (z -= E, _ += $), ee < P && (z += P, R += B);
      }
      b(), u();
    },
    applyRect(s, S, M, C, A = !1) {
      x();
      const _ = a === "eraser" ? "." : r, R = Math.max(0, Math.min(Math.round(s), Math.round(M))), L = Math.min(n - 1, Math.max(Math.round(s), Math.round(M))), I = Math.max(0, Math.min(Math.round(S), Math.round(C))), P = Math.min(t - 1, Math.max(Math.round(S), Math.round(C)));
      for (let E = I; E <= P; E++)
        for (let $ = R; $ <= L; $++)
          (A || $ === R || $ === L || E === I || E === P) && h($, E, _);
      b(), u();
    },
    floodFill(s, S, M) {
      var I, P;
      if (s < 0 || s >= n || S < 0 || S >= t) return 0;
      const C = (M ?? r).charAt(0) || ".", A = ((I = g[S]) == null ? void 0 : I.charAt(s)) ?? ".";
      if (A === C) return 0;
      x();
      const _ = [[s, S]], R = /* @__PURE__ */ new Set();
      let L = 0;
      for (; _.length > 0; ) {
        const E = _.pop();
        if (!E) break;
        const [$, B] = E;
        if ($ < 0 || $ >= n || B < 0 || B >= t) continue;
        const z = B * n + $;
        R.has(z) || (((P = g[B]) == null ? void 0 : P.charAt($)) ?? ".") === A && (R.add(z), m($, B, C), L++, _.push([$ + 1, B], [$ - 1, B], [$, B + 1], [$, B - 1]));
      }
      return b(), u(), L;
    },
    clear() {
      x(), g = Array.from({ length: t }, () => ".".repeat(n)), b(), u();
    },
    resize(s, S) {
      const M = Math.max(4, Math.min(64, Math.round(s))), C = Math.max(4, Math.min(64, Math.round(S)));
      x();
      const A = [];
      for (let _ = 0; _ < C; _++) {
        const R = g[_] ?? "";
        let L = "";
        for (let I = 0; I < M; I++)
          L += I < R.length ? R.charAt(I) : ".";
        A.push(L);
      }
      n = M, t = C, g = A, b(), u();
    },
    undo() {
      var S;
      const s = c.pop();
      return s ? (i.push([...g]), g = s, t = g.length, n = ((S = g[0]) == null ? void 0 : S.length) ?? n, b(), u(), !0) : !1;
    },
    redo() {
      var S;
      const s = i.pop();
      return s ? (c.push([...g]), g = s, t = g.length, n = ((S = g[0]) == null ? void 0 : S.length) ?? n, b(), u(), !0) : !1;
    },
    render: b,
    destroy() {
      p(), c.length = 0, i.length = 0;
    }
  };
}
function or(e, n) {
  const { state: t, dom: o, domCleanups: r, managedCanvases: a, renderer: l } = n, f = e.createElement("div");
  f.style.cssText = "display:flex;flex-direction:column;gap:8px;";
  const v = "auto", g = "auto";
  let c = "semantic_cq";
  const i = e.createElement("div");
  i.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
  const y = e.createElement("input");
  y.type = "file", y.accept = "image/*", y.style.cssText = "font-size:12px;color:#f7f1e1;";
  const k = (b, p, s, S) => {
    const M = Oo(b, p, s, {
      gridSize: v,
      maxColors: g,
      splitMode: c,
      name: S
    });
    t.pendingImgRig = M.rig, o.imgPreviewCanvas && Ke(l, M.rig, o.imgPreviewCanvas, { pixelScale: 3 }), o.imgStatsEl && (o.imgStatsEl.textContent = `${M.stats.logicalW}×${M.stats.logicalH} · ${M.stats.colorCount}色 · ${M.stats.layerCount}图层 (${M.stats.splitMode})`), n.setStatus(`已完成图像量化拆分 (${M.stats.layerCount} 层)`, "ok");
  }, d = () => {
    var s;
    const b = (s = y.files) == null ? void 0 : s[0];
    if (!b) return;
    const p = new FileReader();
    p.onload = () => {
      const S = e.createElement("img");
      S.onload = () => {
        const M = e.createElement("canvas"), C = Math.max(1, S.naturalWidth || S.width || 32), A = Math.max(1, S.naturalHeight || S.height || 32);
        M.width = C, M.height = A;
        const _ = M.getContext("2d");
        if (_) {
          _.drawImage(S, 0, 0, C, A);
          const R = _.getImageData(0, 0, C, A).data;
          k(R, C, A, b.name.replace(/\.[^.]+$/, "") || "参考图");
        }
        M.width = 0, M.height = 0;
      }, S.src = String(p.result ?? "");
    }, p.readAsDataURL(b);
  };
  y.addEventListener("change", d), r.push(() => y.removeEventListener("change", d));
  const w = e.createElement("select");
  w.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const x = ["semantic_cq", "skeletal_3", "single"];
  for (const b of x) {
    const p = e.createElement("option");
    p.value = b, p.textContent = b, w.appendChild(p);
  }
  const u = () => {
    const b = x.find((p) => p === w.value);
    b && (c = b);
  };
  w.addEventListener("change", u), r.push(() => w.removeEventListener("change", u)), i.appendChild(y), i.appendChild(w), i.appendChild(
    ge(
      e,
      "样例像素图测试",
      () => {
        const b = Zo(24);
        k(b.data, b.width, b.height, "样例参考图");
      },
      "default",
      r
    )
  ), i.appendChild(
    ge(
      e,
      "应用到舞台",
      () => {
        if (!t.pendingImgRig) {
          n.setStatus("请先上传参考图或运行样例测试", "warn");
          return;
        }
        n.getController().setCurrentRig(t.pendingImgRig, t.pendingImgRig.name), n.setStatus(`已将「${t.pendingImgRig.name}」设为当前角色`, "ok");
      },
      "primary",
      r
    )
  ), f.appendChild(i);
  const m = e.createElement("canvas");
  m.style.cssText = "width:120px;height:120px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;", a.add(m), o.imgPreviewCanvas = m, f.appendChild(m);
  const h = e.createElement("div");
  return h.textContent = "等待上传参考图或运行样例像素图量化。", h.style.cssText = "font-size:12px;color:#b8b0cc;", o.imgStatsEl = h, f.appendChild(h), f;
}
function rr(e, n) {
  const {
    options: t,
    state: o,
    dom: r,
    domCleanups: a,
    managedCanvases: l,
    renderer: f,
    reservedSlots: v,
    painterConfig: g
  } = n, c = e.createElement("div");
  c.style.cssText = "display:flex;flex-direction:column;gap:8px;";
  const i = e.createElement("div");
  i.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
  const y = e.createElement("select");
  y.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const k = ["character_token", "world_pack_asset"];
  for (const M of k) {
    const C = e.createElement("option");
    C.value = M, C.textContent = M === "character_token" ? "角色立绘" : "世界观秘宝资产", y.appendChild(C);
  }
  const d = () => {
    const M = k.find((C) => C === y.value);
    M && (o.subCreationMode = M);
  };
  y.addEventListener("change", d), a.push(() => y.removeEventListener("change", d));
  const w = e.createElement("select");
  w.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const x = [
    "full_rig",
    "part_patch",
    "weaponVariants",
    "items",
    "vfx"
  ];
  for (const M of x) {
    const C = e.createElement("option");
    C.value = M, C.textContent = M, w.appendChild(C);
  }
  const u = () => {
    const M = x.find((C) => C === w.value);
    M && (o.subSubMode = M);
  };
  w.addEventListener("change", u), a.push(() => w.removeEventListener("change", u)), i.appendChild(y), i.appendChild(w), c.appendChild(i);
  const m = e.createElement("textarea");
  m.rows = 3, m.placeholder = "描述要绘制的角色或道具外观（例如：银发披风女骑士）", m.style.cssText = "width:100%;box-sizing:border-box;padding:6px;border-radius:4px;border:1px solid #493f63;background:#14111d;color:#f7f1e1;font-size:12px;";
  const h = () => {
    o.subPromptText = m.value;
  };
  m.addEventListener("input", h), a.push(() => m.removeEventListener("input", h)), c.appendChild(m);
  const b = e.createElement("div");
  b.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;", b.appendChild(
    ge(
      e,
      "离线 Mock 验算",
      () => {
        const M = n.getController().runMockAiPaint(o.subPromptText || "旅人素体");
        M.ok && M.rig ? (o.pendingSubRig = M.rig, r.subPreviewCanvas && Ke(f, M.rig, r.subPreviewCanvas, { pixelScale: 3 }), r.subStatsEl && (r.subStatsEl.textContent = M.message), n.setStatus(M.message, "ok")) : (r.subStatsEl && (r.subStatsEl.textContent = M.message), n.setStatus(M.message, "err"));
      },
      "primary",
      a
    )
  ), b.appendChild(
    ge(
      e,
      "调用 AI 画师",
      async () => {
        if (!o.subBusy) {
          if (!t.painterFetcher) {
            n.setStatus(
              "未注入 painterFetcher，请使用「离线 Mock 验算」或在宿主层配置副通道",
              "warn"
            );
            return;
          }
          o.subBusy = !0, n.setStatus("正在请求 AI 画师生成像素结构...", "info");
          try {
            const M = Ot({
              creationMode: o.subCreationMode,
              subMode: o.subSubMode,
              prompt: o.subPromptText || "像素角色",
              extraPrompt: o.subExtraPrompt,
              baseRig: o.subSubMode === "part_patch" ? o.currentRig : null,
              reservedSlots: v.get()
            }), C = await t.painterFetcher.callLlm(g, M), A = Qt(C, {
              creationMode: o.subCreationMode,
              subMode: o.subSubMode,
              baseRig: o.subSubMode === "part_patch" ? o.currentRig : null
            });
            o.pendingSubRig = A.rig, r.subPreviewCanvas && Ke(f, A.rig, r.subPreviewCanvas, { pixelScale: 3 });
            const _ = `AI 生成完成: ${A.rig.name} (${A.rig.layers.length}层)`;
            r.subStatsEl && (r.subStatsEl.textContent = _), n.setStatus(_, "ok");
          } catch (M) {
            const C = M instanceof Error ? M.message : String(M);
            r.subStatsEl && (r.subStatsEl.textContent = `AI 调用失败: ${C}`), n.setStatus(`AI 调用失败: ${C}`, "err");
          } finally {
            o.subBusy = !1;
          }
        }
      },
      "default",
      a
    )
  ), b.appendChild(
    ge(
      e,
      "预览 Prompt",
      () => {
        if (!r.subPromptPreviewEl) return;
        if (r.subPromptPreviewEl.style.display !== "none") {
          r.subPromptPreviewEl.style.display = "none";
          return;
        }
        const C = v.get(), A = o.subCreationMode === "character_token" && o.subSubMode === "full_rig" ? xo(o.subPromptText || "创作像素角色", {
          aestheticRuleText: C.aestheticRuleSlot,
          isolatedRefText: C.isolatedRefSlot,
          extraPrompt: o.subExtraPrompt
        }) : Ot({
          creationMode: o.subCreationMode,
          subMode: o.subSubMode,
          prompt: o.subPromptText || "像素资产",
          extraPrompt: o.subExtraPrompt,
          baseRig: o.subSubMode === "part_patch" ? o.currentRig : null,
          reservedSlots: C
        });
        r.subPromptPreviewEl.textContent = A.map((_) => `[${_.role}]
${_.content}`).join(`

`), r.subPromptPreviewEl.style.display = "block";
      },
      "default",
      a
    )
  ), b.appendChild(
    ge(
      e,
      "应用为当前角色",
      () => {
        if (!o.pendingSubRig) {
          n.setStatus("请先执行一次 Mock 或 AI 生成", "warn");
          return;
        }
        n.getController().setCurrentRig(o.pendingSubRig, o.pendingSubRig.name), n.setStatus(`已应用「${o.pendingSubRig.name}」为当前角色`, "ok");
      },
      "primary",
      a
    )
  ), c.appendChild(b);
  const p = e.createElement("canvas");
  p.style.cssText = "width:120px;height:120px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;", l.add(p), r.subPreviewCanvas = p, c.appendChild(p);
  const s = e.createElement("div");
  s.textContent = "等待生成预览（配置仅保留在内存中，不落盘任何密钥）。", s.style.cssText = "font-size:12px;color:#b8b0cc;", r.subStatsEl = s, c.appendChild(s);
  const S = e.createElement("pre");
  return S.style.cssText = "display:none;max-height:180px;overflow:auto;padding:8px;border:1px solid #3c3354;background:#120f1a;color:#c7bedb;font-size:11px;white-space:pre-wrap;margin:0;", r.subPromptPreviewEl = S, c.appendChild(S), c;
}
function ar(e, n) {
  const { state: t, dom: o, domCleanups: r, managedCanvases: a } = n, l = e.createElement("div");
  l.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:flex-start;";
  const f = e.createElement("canvas");
  f.style.cssText = "width:220px;height:220px;image-rendering:pixelated;border:1px solid #e6b245;background:#14111d;border-radius:4px;", a.add(f), o.stagePreviewCanvas = f, l.appendChild(f);
  const v = e.createElement("div");
  v.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
  const g = ["idle", "float", "none"], c = e.createElement("select");
  c.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  for (const d of g) {
    const w = e.createElement("option");
    w.value = d, w.textContent = `姿态:${d}`, d === t.stageAnimPreset && (w.selected = !0), c.appendChild(w);
  }
  const i = () => {
    const d = g.find((w) => w === c.value);
    d && (t.stageAnimPreset = d, n.renderStagePreview(0));
  };
  c.addEventListener("change", i), r.push(() => c.removeEventListener("change", i)), v.appendChild(c), v.appendChild(
    ge(
      e,
      "播放/暂停",
      () => {
        t.stagePlaying = !t.stagePlaying, t.stagePlaying ? n.startAnimLoopIfNeeded() : n.stopAnimLoop(), n.setStatus(t.stagePlaying ? "舞台动画播放中" : "舞台动画已暂停", "info");
      },
      "primary",
      r
    )
  ), v.appendChild(
    ge(
      e,
      "重播",
      () => {
        t.rafStartMs = Date.now(), t.stagePlaying = !0, n.startAnimLoopIfNeeded();
      },
      "default",
      r
    )
  ), l.appendChild(v);
  const y = e.createElement("input");
  y.type = "text", y.placeholder = "可选：输入演出文本供宿主 stagePreview.previewTheaterText 预览", y.style.cssText = "width:100%;max-width:420px;box-sizing:border-box;padding:5px 8px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const k = () => {
    t.stageTheaterText = y.value, n.renderStagePreview(0);
  };
  return y.addEventListener("input", k), r.push(() => y.removeEventListener("input", k)), l.appendChild(y), l;
}
function sr(e = {}, n = {}) {
  var K, Z;
  const t = e.palette ?? xn(), o = yn(), r = e.worldAdapters ?? Ln(), a = e.spriteBank ?? qo(), l = e.worldPackStore ?? Ko(), f = Fn(e.partStorage), v = $n({ lutCacheSize: 32, frameCacheSize: 96 }), g = In({
    syntaxRuleSlot: eo(null, { includeAesthetics: !1 }),
    aestheticRuleSlot: "1. CQ二头身3/4朝右非对称张力；2. 色块聚类去锯齿；3. 按材质切换rimStyle；4. 4阶明暗零死黑。",
    isolatedRefSlot: ""
  }), c = { ...Tn }, i = {
    disposed: !1,
    activeTab: e.initialTab ?? "char",
    currentRig: o,
    activeRigName: o.name || "中性素体",
    activeLayerIndex: 0,
    lastSemantic1D: "",
    lastStatusMessage: "工坊已就绪",
    stageAnimPreset: "idle",
    stagePlaying: !0,
    stageTheaterText: "",
    pendingImgRig: null,
    pendingSubRig: null,
    bpHeadBase: It[1],
    bpFaceSlot: Tt[0],
    bpPoseState: fn[0],
    bpToneKey: "GOLD",
    subCreationMode: "character_token",
    subSubMode: "full_rig",
    subPromptText: "",
    subExtraPrompt: "",
    subBusy: !1,
    activeWorldPackId: ((K = l.listPacks()[0]) == null ? void 0 : K.packId) ?? null,
    rafId: 0,
    rafStartMs: 0
  };
  let y = null, k = null, d = Zt((T) => {
    i.lastStatusMessage = T;
  });
  const w = [], x = /* @__PURE__ */ new Set(), u = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ new Map(), h = {
    statusBarEl: null,
    charPreviewCanvas: null,
    stagePreviewCanvas: null,
    semanticTextarea: null,
    charInfoEl: null,
    spriteListHost: null,
    partListHost: null,
    worldPackHost: null,
    freeDrawLayerSel: null,
    imgPreviewCanvas: null,
    imgStatsEl: null,
    subPreviewCanvas: null,
    subStatsEl: null,
    subPromptPreviewEl: null
  }, p = (n.createFreeDraw ?? nr)({
    doc: e.doc,
    width: 16,
    height: 16,
    palette: Kt(i.currentRig),
    initialGrid: lt((Z = i.currentRig.layers[0]) == null ? void 0 : Z.grid, 16, 16)
  });
  function s(T, W = "info") {
    i.lastStatusMessage = T, h.statusBarEl && (h.statusBarEl.textContent = T, h.statusBarEl.style.color = W === "err" ? "#ff9b9b" : W === "warn" ? "#ffd97d" : W === "ok" ? "#98f0b8" : "#d6cee8");
  }
  function S() {
    try {
      const T = bo(i.currentRig);
      return i.lastSemantic1D = T.isolatedText, i.lastSemantic1D;
    } catch {
      return i.lastSemantic1D;
    }
  }
  function M() {
    const T = i.currentRig.layers[i.activeLayerIndex] ?? i.currentRig.layers[0];
    if (!T) return;
    const W = lt(T.grid, 16, 16);
    p.setGrid(W, Kt(i.currentRig));
  }
  function C() {
    const T = i.currentRig.layers[i.activeLayerIndex];
    if (!T) return;
    const W = [...p.getGrid()], G = i.currentRig.layers.map(
      (te, ne) => ne === i.activeLayerIndex ? { ...te, grid: W } : te
    );
    i.currentRig = Te({ ...i.currentRig, layers: G }), v.clearCache(), z(), s(`已将画板像素写回图层「${T.name || T.id}」`, "ok");
  }
  function A(T) {
    r.unregister(T.packId), T.enabled && (r.register(T.packId, {
      label: T.label,
      items: Object.values(T.items),
      weaponVariants: Object.values(T.weaponVariants),
      vfx: Object.values(T.vfx)
    }), r.enablePack(T.packId));
  }
  function _(T = 0) {
    if (!h.charPreviewCanvas || i.disposed) return;
    const W = i.stageAnimPreset === "none" ? i.currentRig : Nt(i.currentRig, T, i.stageAnimPreset);
    Ke(v, W, h.charPreviewCanvas, {
      pixelScale: 4,
      outlineMode: i.currentRig.outlineMode,
      outlineRatio: i.currentRig.outlineRatio,
      timeSec: T
    });
  }
  function R(T) {
    var ne;
    if (!h.stagePreviewCanvas || i.disposed) return;
    const W = e.stagePreview;
    if (i.stageTheaterText.trim().length > 0 && (W != null && W.previewTheaterText) && W.previewTheaterText(h.stagePreviewCanvas, i.stageTheaterText, T) || (ne = W == null ? void 0 : W.previewRig) != null && ne.call(W, h.stagePreviewCanvas, i.currentRig, T))
      return;
    const G = T / 1e3, te = i.stageAnimPreset === "none" ? i.currentRig : Nt(i.currentRig, G, i.stageAnimPreset);
    Ke(v, te, h.stagePreviewCanvas, {
      pixelScale: 5,
      outlineMode: i.currentRig.outlineMode,
      outlineRatio: i.currentRig.outlineRatio,
      timeSec: G
    });
  }
  function L() {
    i.rafId !== 0 && (typeof cancelAnimationFrame == "function" && cancelAnimationFrame(i.rafId), i.rafId = 0);
  }
  function I() {
    if (L(), i.disposed || !y || !i.stagePlaying || i.activeTab !== "stage" && i.activeTab !== "char") return;
    if (typeof requestAnimationFrame != "function") {
      _(0), R(0);
      return;
    }
    i.rafStartMs = Date.now();
    const T = () => {
      if (i.disposed || !y || !i.stagePlaying) {
        i.rafId = 0;
        return;
      }
      const W = Date.now() - i.rafStartMs;
      if (i.activeTab === "char")
        _(W / 1e3);
      else if (i.activeTab === "stage")
        R(W);
      else {
        i.rafId = 0;
        return;
      }
      i.rafId = requestAnimationFrame(T);
    };
    i.rafId = requestAnimationFrame(T);
  }
  function P() {
    if (!h.spriteListHost || !y) return;
    const T = e.doc ?? y.ownerDocument;
    if (!T) return;
    Qe(h.spriteListHost);
    const W = a.listTokens();
    if (W.length === 0) {
      const G = T.createElement("div");
      G.textContent = "立绘库暂无记录，可点击上方按钮保存当前角色。", G.style.cssText = "font-size:12px;color:#8c83a3;", h.spriteListHost.appendChild(G);
      return;
    }
    for (const G of W) {
      const te = T.createElement("div");
      te.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;";
      const ne = T.createElement("span");
      ne.textContent = `${G.name} (${G.rig.layers.length}层 · ${G.rig.stageW}×${G.rig.stageH})`, ne.style.cssText = "font-size:12px;color:#f7f1e1;";
      const N = T.createElement("div");
      N.style.cssText = "display:flex;gap:6px;", N.appendChild(
        ge(
          T,
          "载入",
          () => {
            j.setCurrentRig(G.rig, G.name), s(`已载入立绘「${G.name}」`, "ok");
          },
          "primary",
          w
        )
      ), N.appendChild(
        ge(
          T,
          "删除",
          () => {
            a.removeToken(G.id), P(), s(`已移除立绘「${G.name}」`, "info");
          },
          "danger",
          w
        )
      ), te.appendChild(ne), te.appendChild(N), h.spriteListHost.appendChild(te);
    }
  }
  function E() {
    if (!h.partListHost || !y) return;
    const T = e.doc ?? y.ownerDocument;
    if (!T) return;
    Qe(h.partListHost);
    const W = f.listParts();
    if (W.length === 0) {
      const G = T.createElement("div");
      G.textContent = "部件库为空，可点击「拆入当前角色图层」收集可复用部件。", G.style.cssText = "font-size:12px;color:#8c83a3;", h.partListHost.appendChild(G);
      return;
    }
    for (const G of W) {
      const te = T.createElement("div");
      te.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;";
      const ne = wt(G.grid), N = T.createElement("span");
      N.textContent = `[${f.SLOT_LABELS[G.slot]}] ${G.name} (${ne.gw}×${ne.gh})`, N.style.cssText = "font-size:12px;color:#f7f1e1;";
      const oe = ge(
        T,
        "删除",
        () => {
          f.removePart(G.id), E(), s(`已删除部件「${G.name}」`, "info");
        },
        "danger",
        w
      );
      te.appendChild(N), te.appendChild(oe), h.partListHost.appendChild(te);
    }
  }
  function $() {
    if (!h.worldPackHost || !y) return;
    const T = e.doc ?? y.ownerDocument;
    if (!T) return;
    Qe(h.worldPackHost);
    const W = T.createElement("div");
    W.textContent = `已启用世界观适配器 · 道具:${r.getActiveItems().length} · 武器:${r.getActiveWeaponVariants().length} · 特效:${r.getActiveVfx().length}`, W.style.cssText = "font-size:12px;color:#e6b245;margin-bottom:6px;", h.worldPackHost.appendChild(W);
    const G = T.createElement("div");
    G.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;";
    const te = new Set(r.getEnabledPackIds());
    for (const N of r.list()) {
      const oe = te.has(N.id);
      G.appendChild(
        ge(
          T,
          `${oe ? "✓ " : ""}${N.label}`,
          () => {
            r.togglePack(N.id), $();
          },
          oe ? "primary" : "default",
          w
        )
      );
    }
    h.worldPackHost.appendChild(G);
    const ne = l.listPacks();
    if (!i.activeWorldPackId && ne[0] && (i.activeWorldPackId = ne[0].packId), ne.length === 0) {
      const N = T.createElement("div");
      N.textContent = "暂无自定义秘宝包，可点击「+ 新建秘宝包」。", N.style.cssText = "font-size:12px;color:#8c83a3;", h.worldPackHost.appendChild(N);
      return;
    }
    for (const N of ne) {
      const oe = T.createElement("div");
      oe.style.cssText = "display:flex;flex-direction:column;gap:6px;padding:8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;margin-bottom:6px;";
      const ie = T.createElement("div");
      ie.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;";
      const le = T.createElement("span"), de = Object.keys(N.items).length, he = Object.keys(N.weaponVariants).length, ke = Object.keys(N.vfx).length;
      le.textContent = `${N.label} · 道具${de} / 武器${he} / 特效${ke}`, le.style.cssText = "font-size:12px;color:#f7f1e1;font-weight:600;";
      const me = T.createElement("div");
      me.style.cssText = "display:flex;gap:6px;", me.appendChild(
        ge(
          T,
          N.enabled ? "已启用" : "已停用",
          () => {
            const be = {
              ...N,
              enabled: !N.enabled,
              updatedAt: Date.now()
            };
            l.savePack(be), A(be), $();
          },
          N.enabled ? "primary" : "default",
          w
        )
      ), me.appendChild(
        ge(
          T,
          "存入当前Rig为武器",
          () => {
            const be = `wep_${Date.now().toString(36)}`, Se = {
              id: be,
              label: i.activeRigName,
              name: i.activeRigName,
              matchRegex: i.activeRigName,
              toneKey: i.bpToneKey,
              rig: Ae(i.currentRig),
              parentWeaponKey: "blade_sword",
              motionPreset: "melee_sweep",
              autoRoute: !0
            }, X = {
              ...N,
              updatedAt: Date.now(),
              weaponVariants: {
                ...N.weaponVariants,
                [be]: Se
              }
            };
            l.savePack(X), A(X), $(), s(`已将「${i.activeRigName}」存入秘宝包「${N.label}」`, "ok");
          },
          "default",
          w
        )
      ), me.appendChild(
        ge(
          T,
          "删除",
          () => {
            l.removePack(N.packId), r.unregister(N.packId), i.activeWorldPackId === N.packId && (i.activeWorldPackId = null), $(), s(`已删除秘宝包「${N.label}」`, "info");
          },
          "danger",
          w
        )
      ), ie.appendChild(le), ie.appendChild(me), oe.appendChild(ie), h.worldPackHost.appendChild(oe);
    }
  }
  function B() {
    if (!h.freeDrawLayerSel || !y) return;
    const T = e.doc ?? y.ownerDocument;
    T && (Qe(h.freeDrawLayerSel), i.currentRig.layers.forEach((W, G) => {
      var N;
      const te = T.createElement("option");
      te.value = String(G);
      const ne = wt(W.grid);
      te.textContent = `${G + 1}. ${W.name || W.id} (${ne.gw}×${ne.gh})`, G === i.activeLayerIndex && (te.selected = !0), (N = h.freeDrawLayerSel) == null || N.appendChild(te);
    }));
  }
  function z() {
    i.activeLayerIndex >= i.currentRig.layers.length && (i.activeLayerIndex = Math.max(0, i.currentRig.layers.length - 1));
    const T = S();
    h.semanticTextarea && (h.semanticTextarea.value = T), h.charInfoEl && (h.charInfoEl.textContent = `${i.activeRigName} · ${i.currentRig.stageW}×${i.currentRig.stageH} · ${i.currentRig.layers.length} 图层 · 描边:${i.currentRig.outlineMode}`), _(0), R(0), P(), E(), $(), B();
  }
  function Q() {
    for (const [T, W] of u.entries()) {
      const G = T === i.activeTab;
      W.style.background = G ? "#4e3e72" : "#221c33", W.style.borderColor = G ? "#e6b245" : "#3f3659", W.style.color = G ? "#fff4c4" : "#c7bedb", W.setAttribute("aria-selected", G ? "true" : "false");
    }
    for (const [T, W] of m.entries())
      W.style.display = T === i.activeTab ? "flex" : "none";
    i.activeTab === "freedraw" ? (M(), p.render()) : i.activeTab === "part" ? E() : i.activeTab === "worldpack" && $(), I();
  }
  function ee() {
    for (L(); w.length > 0; ) {
      const T = w.pop();
      T && T();
    }
    p.destroy(), d.destroy();
    for (const T of x)
      T.width = 0, T.height = 0;
    x.clear(), k && (k.destroy && k.destroy(), k.root.parentNode && k.root.parentNode.removeChild(k.root), k = null), u.clear(), m.clear(), h.statusBarEl = null, h.charPreviewCanvas = null, h.stagePreviewCanvas = null, h.semanticTextarea = null, h.charInfoEl = null, h.spriteListHost = null, h.partListHost = null, h.worldPackHost = null, h.freeDrawLayerSel = null, h.imgPreviewCanvas = null, h.imgStatsEl = null, h.subPreviewCanvas = null, h.subStatsEl = null, h.subPromptPreviewEl = null, y = null;
  }
  for (const T of l.listPacks())
    A(T);
  S();
  const O = {
    options: e,
    activePalette: t,
    worldAdapters: r,
    spriteBank: a,
    worldPackStore: l,
    partLib: f,
    renderer: v,
    reservedSlots: g,
    painterConfig: c,
    freeDraw: p,
    state: i,
    dom: h,
    domCleanups: w,
    managedCanvases: x,
    getDialogApi: () => d,
    getController: () => j,
    setStatus: s,
    syncFreeDrawFromActiveLayer: M,
    commitFreeDrawToActiveLayer: C,
    syncWorldPackToRegistry: A,
    renderStagePreview: R,
    stopAnimLoop: L,
    startAnimLoopIfNeeded: I,
    refreshPartLibUI: E,
    refreshWorldPackUI: $,
    refreshAllViews: z
  }, j = {
    mount(T) {
      if (i.disposed)
        throw new Error("WorkshopShellController has been disposed");
      ee();
      const W = e.doc ?? T.ownerDocument;
      if (!W)
        throw new Error("WorkshopShell requires a valid DOM Document");
      if (y = T, n.createLayout)
        k = n.createLayout(W, {
          title: "MVU 像素工坊",
          onClose: e.onClose
        });
      else {
        const N = W.createElement("div");
        N.style.cssText = "display:flex;flex-direction:column;gap:8px;padding:12px;background:#181425;color:#f7f1e1;font-family:sans-serif;border:1px solid #3c3354;border-radius:6px;";
        const oe = W.createElement("div");
        oe.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;";
        const ie = W.createElement("div");
        ie.textContent = "MVU 像素工坊", ie.style.cssText = "font-size:14px;font-weight:700;color:#e6b245;", oe.appendChild(ie), e.onClose && oe.appendChild(
          ge(W, "关闭", () => {
            var ke;
            return (ke = e.onClose) == null ? void 0 : ke.call(e);
          }, "default", w)
        );
        const le = W.createElement("div");
        le.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
        const de = W.createElement("div");
        de.style.cssText = "display:flex;flex-direction:column;gap:10px;";
        const he = W.createElement("div");
        he.style.cssText = "font-size:12px;color:#b8b0cc;padding-top:4px;border-top:1px solid #2c2540;", he.textContent = i.lastStatusMessage, N.appendChild(oe), N.appendChild(le), N.appendChild(de), N.appendChild(he), k = { root: N, tabsHost: le, bodyHost: de, statusEl: he };
      }
      T.appendChild(k.root), h.statusBarEl = k.statusEl ?? null, d = n.createDialog ? n.createDialog(W, k.root) : Zt(s);
      const G = k.tabsHost ?? k.root, te = k.bodyHost ?? k.root;
      for (const N of qt) {
        const oe = ge(
          W,
          N.label,
          () => j.setActiveTab(N.id),
          "default",
          w
        );
        oe.setAttribute("data-workshop-tab", N.id), u.set(N.id, oe), G.appendChild(oe);
      }
      const ne = {
        char: Jo(W, O),
        part: Qo(W, O),
        worldpack: er(W, O),
        freedraw: tr(W, O),
        img2rig: or(W, O),
        subapi: rr(W, O),
        stage: ar(W, O)
      };
      for (const N of qt) {
        const oe = ne[N.id];
        oe.setAttribute("data-workshop-panel", N.id), m.set(N.id, oe), te.appendChild(oe);
      }
      return z(), Q(), () => {
        ee();
      };
    },
    getStateSummary() {
      return {
        activeTab: i.activeTab,
        activeRigName: i.activeRigName,
        activeLayerIndex: i.activeLayerIndex,
        layerCount: i.currentRig.layers.length,
        spriteTokenCount: a.listTokens().length,
        worldPackCount: l.listPacks().length,
        semantic1DLength: i.lastSemantic1D.length
      };
    },
    setActiveTab(T) {
      i.activeTab = T, Q();
    },
    getCurrentRig() {
      return Ae(i.currentRig);
    },
    setCurrentRig(T, W) {
      const G = Te(Ae(T));
      typeof W == "string" && W.trim().length > 0 && (G.name = W.trim()), i.currentRig = G, i.activeRigName = i.currentRig.name || i.activeRigName, i.activeLayerIndex = 0, v.clearCache(), z(), i.activeTab === "freedraw" && M();
    },
    exportSemantic1D() {
      return S();
    },
    importSemantic1D(T) {
      const W = String(T || "").trim();
      if (!W)
        return { ok: !1, error: "1D 语义文本为空" };
      try {
        const G = Ct(t), te = _t(W, null, { rigLib: G });
        Wt(te.rig, { autoFix: !0 });
        const ne = Jt(te.rig);
        return ne.ok ? (j.setCurrentRig(te.rig, te.rig.name), { ok: !0 }) : { ok: !1, error: ne.errors.join("; ") || "Rig 校验失败" };
      } catch (G) {
        return { ok: !1, error: G instanceof Error ? G.message : String(G) };
      }
    },
    saveCurrentToSpriteBank(T) {
      const W = (T ?? i.activeRigName).trim() || "未命名角色", te = {
        id: `sprite_${W}_${Date.now().toString(36)}`,
        name: W,
        rig: Ae(i.currentRig),
        toneKey: i.bpToneKey,
        updatedAt: Date.now()
      };
      return a.saveToken(te), P(), te;
    },
    runMockAiPaint(T) {
      const W = String(T || "").trim() || "像素旅人";
      try {
        if (i.subCreationMode === "character_token" && i.subSubMode === "full_rig") {
          const ne = yo(W, g.get().isolatedRefSlot), N = Ct(t), oe = _t(ne, null, { rigLib: N }), ie = Wt(oe.rig, { autoFix: !0 });
          return i.pendingSubRig = oe.rig, {
            ok: !0,
            rig: Ae(oe.rig),
            message: `离线 Mock 验算成功: ${oe.rig.name} (${oe.rig.layers.length}层 · ${ie.summary})`
          };
        }
        const G = Pn(W, i.subCreationMode, i.subSubMode), te = Qt(G, {
          creationMode: i.subCreationMode,
          subMode: i.subSubMode,
          baseRig: i.subSubMode === "part_patch" ? i.currentRig : null
        });
        if (i.pendingSubRig = te.rig, "assetType" in te && "entry" in te) {
          const ne = te.assetType;
          return {
            ok: !0,
            rig: Ae(te.rig),
            message: `离线 Mock 秘宝资产验算成功 (${ne}): ${te.entry.label}`
          };
        }
        return {
          ok: !0,
          rig: Ae(te.rig),
          message: `离线 Mock 验算成功: ${te.rig.name} (${te.rig.layers.length}层)`
        };
      } catch (G) {
        return { ok: !1, message: `离线 Mock 验算失败: ${G instanceof Error ? G.message : String(G)}` };
      }
    },
    getFreeDraw() {
      return p;
    },
    dispose() {
      i.disposed || (i.disposed = !0, ee(), v.dispose(), f.destroy());
    }
  };
  return j;
}
const ir = "view-studio-paint", lr = "studio-paint";
function cr() {
  return {
    createLayout: (e, n) => {
      const t = Wo(e, {
        title: n == null ? void 0 : n.title,
        embedded: !0,
        showCloseButton: !!(n != null && n.onClose),
        onClose: n == null ? void 0 : n.onClose
      });
      return {
        root: t.root,
        tabsHost: t.tabBar,
        bodyHost: t.workspaceSlot,
        statusEl: t.statusBar,
        destroy: t.destroy
      };
    },
    createDialog: (e, n) => gn(e, n ?? e.body),
    createFreeDraw: (e) => Vo(e)
  };
}
function vn(e = {}) {
  return sr(e, cr());
}
async function pr(e = {}) {
  return vn(e);
}
function gr(e = {}) {
  let n = null, t = null;
  const o = () => {
    t && (t(), t = null), n && (n.dispose(), n = null);
  }, r = (a, l) => {
    o();
    const f = a, v = f.ownerDocument, g = e.controller ?? vn({
      ...e,
      doc: v
    });
    e.controller || (n = g);
    const c = g.mount(f), i = l.subscribe(() => {
    }), y = () => {
      i(), c();
    };
    return t = y, y;
  };
  return {
    id: e.viewId ?? ir,
    pluginId: e.pluginId ?? lr,
    slot: e.slot ?? "drawer_tab",
    title: e.title ?? "1D 像素工坊",
    socketVersion: On,
    mount: r,
    unmount: o
  };
}
export {
  zt as DEFAULT_FREEDRAW_PALETTE,
  ur as FREE_DRAW_VER,
  lr as STUDIO_PAINT_PLUGIN_ID,
  ir as STUDIO_PAINT_VIEW_ID,
  Xo as WORKSHOP_CSS_TEXT,
  hr as WORKSHOP_SHELL_VER,
  Yo as WORKSHOP_TABS,
  No as WORKSHOP_TEMPLATE_VER,
  cr as createDefaultWorkshopDeps,
  yn as createDefaultWorkshopRig,
  Vo as createFreeDrawStudio,
  qo as createInMemorySpriteBank,
  Ko as createInMemoryWorldPackStore,
  gn as createStudioDialog,
  gr as createStudioPaintCustomView,
  vn as createStudioPaintWorkshop,
  Wo as createWorkshopLayout,
  sr as createWorkshopShell,
  pr as loadStudioPaintWorkshop
};
