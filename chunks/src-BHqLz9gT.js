import { i as ke, E as Ee, F as Ne, G as Pe, H as Xt, I as Le, J as je, K as Qe, L as rn, M as an, N as Bt, O as sn, Q as St, R as ln, S as cn, B as ft, q as Ae, T as dn, U as bt, V as ut, X as ht, Y as fn, Z as un, _ as hn, $ as Mt, a0 as Wt, D as pn, a1 as mn, a2 as gn, a3 as bn, a4 as xn, x as yn, a5 as _t } from "./subapiPainter-CDNA8dzC.js";
import { C as wn } from "./index-BdH_AlN6.js";
const xt = /<(think|thinking|thought|reasoning|analysis)[^>]*>[\s\S]*?<\/\1\s*>/gi;
function Ze(e) {
  return e.map((n) => Array.isArray(n) ? n.join("") : n);
}
function Ft(e) {
  return e.length > 0 && Array.isArray(e[0]);
}
function vn(e) {
  return e.length > 0 && typeof e[0] == "string";
}
function kn(e) {
  return e === "add" || e === "screen" ? e : "normal";
}
function Sn(e) {
  let n = "", t = !1, o = !1;
  for (let r = 0; r < e.length; r++) {
    const s = e[r] ?? "", l = e[r + 1] ?? "";
    if (t) {
      n += s, o ? o = !1 : s === "\\" ? o = !0 : s === '"' && (t = !1);
      continue;
    }
    if (s === '"') {
      t = !0, n += s;
      continue;
    }
    if (s === "/" && l === "/") {
      for (; r < e.length && e[r] !== `
`; ) r++;
      n += `
`;
      continue;
    }
    if (s === "/" && l === "*") {
      for (r += 2; r < e.length && !(e[r] === "*" && e[r + 1] === "/"); ) r++;
      r++;
      continue;
    }
    n += s;
  }
  return n;
}
function Mn(e) {
  const n = String(e || "").replace(xt, "").replace(/^```(?:json|javascript|js|text)?\s*/i, "").replace(/\s*```$/i, "").trim(), t = n.indexOf("{"), o = n.lastIndexOf("}");
  if (t < 0 || o <= t) throw new Error("返回内容中未检测到有效 JSON 对象");
  const r = Sn(n.slice(t, o + 1)).replace(/,\s*([}\]])/g, "$1"), s = JSON.parse(r);
  if (!ke(s)) throw new Error("返回内容中未检测到有效 JSON 对象");
  return s;
}
function Je(e) {
  if (!ke(e)) return [];
  const n = e.yRows ?? e.rows ?? e.lines ?? e.grid ?? e.pixels;
  return Array.isArray(n) ? n.map((t) => String(t ?? "")) : typeof n == "string" && n.trim() ? n.split(/\r?\n/).map((t) => t.trim()).filter(Boolean) : [];
}
function De(e) {
  const n = String(e || "");
  if (!n) return "";
  let t = "", o = 0;
  for (; o < n.length; ) {
    const r = n[o] ?? "";
    let s = o + 1;
    for (; s < n.length && n[s] === r; ) s++;
    const l = s - o;
    t += l >= 4 ? r + l : n.slice(o, s), o = s;
  }
  return t;
}
function He(e) {
  const n = String(e || "");
  return /[0-9]/.test(n) ? n.replace(/([^0-9])(\d+)/g, (t, o, r) => {
    const s = Number(r);
    return !Number.isFinite(s) || s <= 0 ? "" : o.repeat(Math.min(128, Math.floor(s)));
  }) : n;
}
function rt(e) {
  const n = String(e || "").trim();
  if (n.startsWith("||")) {
    const t = He(n.slice(2));
    return t ? t + t.slice(0, -1).split("").reverse().join("") : "";
  }
  if (n.startsWith("|")) {
    const t = He(n.slice(1));
    return t ? t + t.split("").reverse().join("") : "";
  }
  return He(n);
}
function at(e, n, t = ".") {
  let o = e.slice();
  const r = String(n || "").replace(/^~+/, "").trim().split(/\s+/).filter(Boolean), s = (h) => {
    let c = -1, i = -1;
    for (let b = 0; b < h.length; b++)
      h[b] !== t && (c < 0 && (c = b), i = b);
    return { l: c, r: i };
  }, l = (h) => {
    if (h < 0) {
      const c = -h;
      return o = new Array(c).fill(t).concat(o), { shift: c, idx: 0 };
    }
    if (h >= o.length)
      for (; o.length <= h; ) o.push(t);
    return { shift: 0, idx: h };
  };
  let f = 0, k = !1;
  for (const h of r) {
    if (h === "=") continue;
    const c = h.match(/^@([LR])([+-]\d+)?:(.+)$/);
    if (c) {
      const w = c[1], g = c[2] && Number(c[2]) || 0, { l: p, r: u } = s(e), m = He(c[3] ?? "").split("");
      k || (o = new Array(e.length).fill(t), k = !0);
      let d;
      if (w === "L" ? d = Math.max(p, 0) + g + f : d = (u < 0 ? e.length - 1 : u) + g + f - Math.max(0, m.length - 1), d < 0) {
        const y = -d;
        o = new Array(y).fill(t).concat(o), f += y, d = 0;
      }
      l(d + m.length - 1);
      for (let y = 0; y < m.length; y++) o[d + y] = m[y] ?? t;
      continue;
    }
    const i = h.match(/^([<>])(\d*)$/);
    if (i) {
      const w = Math.max(1, Number(i[2]) || 1);
      if (i[1] === ">") {
        o = new Array(w).fill(t).concat(o);
        let g = 0;
        for (; g < w && o.length > 1 && o[o.length - 1] === t; )
          o.pop(), g++;
      } else {
        let g = 0;
        for (; g < w && o.length > 1 && o[0] === t; )
          o.shift(), g++;
        g < w && (f += w - g);
        for (let p = 0; p < g; p++) o.push(t);
      }
      continue;
    }
    const b = h.match(/^\+([LR])\(([^)]+)\)$/);
    if (b) {
      const w = He(b[2] ?? "").split(""), { l: g, r: p } = s(o);
      if (g < 0) {
        o = w.slice();
        continue;
      }
      if (b[1] === "L") {
        let u = g - w.length;
        if (u < 0) {
          const m = -u;
          o = new Array(m).fill(t).concat(o), f += m, u = 0;
        }
        for (let m = 0; m < w.length; m++) o[u + m] = w[m] ?? t;
      } else {
        const u = p + 1;
        l(u + w.length - 1);
        for (let m = 0; m < w.length; m++) o[u + m] = w[m] ?? t;
      }
      continue;
    }
    const _ = h.match(/^-([LR])(\d*)$/);
    if (_) {
      const w = Math.max(1, Number(_[2]) || 1), { l: g, r: p } = s(o);
      if (g < 0) continue;
      if (_[1] === "L")
        for (let u = 0; u < w && g + u <= p; u++) o[g + u] = t;
      else
        for (let u = 0; u < w && p - u >= g; u++) o[p - u] = t;
      continue;
    }
    const M = h.match(/^(L(?:[+-]\d+)?|R(?:[+-]\d+)?|C[+-]?\d*|@\d+):(.+)$/);
    if (M) {
      const w = M[1] ?? "", g = He(M[2] ?? "").split(""), { l: p, r: u } = s(o);
      let m = 0;
      if (w.startsWith("L")) {
        const d = w.length > 1 && Number(w.slice(1)) || 0;
        m = Math.max(p, 0) + d;
      } else if (w.startsWith("R")) {
        const d = w.length > 1 && Number(w.slice(1)) || 0;
        m = Math.max(u, 0) + d - (g.length - 1);
      } else if (w.startsWith("C")) {
        const d = Number(w.slice(1)) || 0;
        m = (p < 0 ? Math.floor(o.length / 2) : Math.floor((p + u) / 2)) + d - Math.floor(g.length / 2);
      } else
        m = (Number(w.slice(1)) || 0) + f;
      if (m < 0) {
        const d = -m;
        o = new Array(d).fill(t).concat(o), f += d, m = 0;
      }
      l(m + g.length - 1);
      for (let d = 0; d < g.length; d++) o[m + d] = g[d] ?? t;
    }
  }
  return { row: o, leftPad: f };
}
function et(e, n = ".", t = 0) {
  if (!Array.isArray(e) || !e.length) return [];
  let o = Math.max(0, Number(t) || 0);
  for (const h of e) {
    const c = String(h || "").trim();
    if (!c || c.startsWith("~")) continue;
    const i = c.startsWith("^") ? c.slice(1) : c, b = rt(i).length;
    b > o && (o = b);
  }
  o < 1 && (o = 1);
  const r = [];
  let s = o, l = 0;
  const f = (h) => {
    if (h <= 0) return;
    l += h;
    const c = new Array(h).fill(n);
    for (let i = 0; i < r.length; i++) {
      const b = c.concat(r[i] ?? []);
      r[i] = b, b.length > s && (s = b.length);
    }
    l + o > s && (s = l + o);
  };
  for (let h = 0; h < e.length; h++) {
    const c = String(e[h] || "").trim();
    if (!c) continue;
    const i = c.match(/^~(?:=\s*|repeat\(\s*)(\d+)\s*\)?$/i);
    if (i && r.length > 0) {
      const w = Math.min(32, Math.max(1, Number(i[1]) || 1)), g = r[r.length - 1] ?? [];
      for (let p = 0; p < w; p++) r.push(g.slice());
      continue;
    }
    const b = c.match(/^~([<>])(\d*)\*(\d+)$/);
    if (b && r.length > 0) {
      const w = b[1] ?? ">", g = Math.max(1, Number(b[2]) || 1), p = Math.min(32, Math.max(1, Number(b[3]) || 1)), u = `~${w}${g}`;
      for (let m = 0; m < p; m++) {
        const d = r[r.length - 1] ?? [], y = at(d, u, n);
        y.leftPad > 0 && f(y.leftPad), r.push(y.row), y.row.length > s && (s = y.row.length);
      }
      continue;
    }
    const _ = c.match(
      /^~step\(\s*(\d+)\s*,\s*([+-]?\d+)\s*(?:,\s*['"]?([^'")]+?)['"]?\s*)?\)$/i
    );
    if (_) {
      const w = Math.min(32, Math.max(1, Number(_[1]) || 1)), g = Math.max(-4, Math.min(4, Number(_[2]) || 0)), p = (_[3] || "").trim();
      if (!p && r.length > 0) {
        const u = g === 0 ? "~=" : g > 0 ? `~>${g}` : `~<${-g}`;
        for (let m = 0; m < w; m++) {
          const d = r[r.length - 1] ?? [], y = at(d, u, n);
          y.leftPad > 0 && f(y.leftPad), r.push(y.row), y.row.length > s && (s = y.row.length);
        }
        continue;
      }
      if (p) {
        const u = He(p).split("");
        let m = l;
        if (r.length > 0) {
          const y = (r[r.length - 1] ?? []).findIndex((a) => a !== n);
          y >= 0 && (m = y);
        }
        for (let d = 1; d <= w; d++) {
          let y = m + g * d;
          if (y < 0) {
            const v = -y;
            f(v), m += v, y = 0;
          }
          const a = Math.max(s, y + u.length), S = new Array(a).fill(n);
          for (let v = 0; v < u.length; v++) S[y + v] = u[v] ?? n;
          r.push(S), S.length > s && (s = S.length);
        }
        continue;
      }
    }
    const M = c.match(/^~mirrorY(?:\(\s*(\d+)?\s*(?:,\s*(-1|odd))?\s*\)|(-1))?$/i);
    if (M && r.length > 0) {
      const g = !!(M[2] || M[3]) ? r.length - 2 : r.length - 1, p = M[1] ? Math.min(64, Math.max(1, Number(M[1]) || 1)) : g + 1, u = Math.max(0, g - p + 1), m = [];
      for (let d = g; d >= u; d--) {
        const y = r[d];
        y && m.push(y.slice());
      }
      for (const d of m) r.push(d);
      continue;
    }
    if (c.startsWith("~")) {
      if (r.length === 0) continue;
      const w = r[r.length - 1] ?? [], g = at(w, c, n);
      g.leftPad > 0 && f(g.leftPad), r.push(g.row), g.row.length > s && (s = g.row.length);
    } else if (c.startsWith("^") || c.startsWith("|")) {
      const w = c.startsWith("^") ? c.slice(1) : c, g = rt(w);
      let p = l + Math.floor((o - g.length) / 2);
      p < 0 && (f(-p), p = 0);
      const m = Math.max(s, p + g.length) - p - g.length, d = (n.repeat(p) + g + n.repeat(m)).split("");
      r.push(d), d.length > s && (s = d.length);
    } else {
      const w = rt(c), g = (n.repeat(l) + w).split("");
      r.push(g), g.length > s && (s = g.length);
    }
  }
  const k = r.reduce((h, c) => Math.max(c.length, h), s);
  return r.map((h) => {
    const c = h.join("");
    return c.length >= k ? c.slice(0, k) : c + n.repeat(k - c.length);
  });
}
function _n(e, n = ".") {
  if (!Array.isArray(e) || !e.length) return [];
  const t = Math.max(1, ...e.map((o) => String(o || "").length));
  return e.map((o) => {
    const r = String(o || "");
    return r.length >= t ? r.slice(0, t) : r + n.repeat(t - r.length);
  });
}
function Cn(e, n = {}) {
  var b;
  const t = n.emptyChar || ".", o = Math.max(2, Number(n.keyframeInterval) || 6), r = _n(e, t);
  if (!r.length) return [];
  const s = ((b = r[0]) == null ? void 0 : b.length) ?? 0, l = [], f = (_) => {
    let M = 0, w = _.length - 1;
    for (; M <= w && _[M] === t; ) M++;
    for (; w >= M && _[w] === t; ) w--;
    const g = De(_);
    if (M > w) return g;
    const p = M, u = _.length - 1 - w, m = _.slice(M, w + 1);
    let d = g;
    if (p + u >= 2 && p === Math.floor((s - m.length) / 2)) {
      const y = "^" + De(m);
      y.length < d.length && (d = y);
      const a = m.split("").reverse().join("");
      if (m === a && m.length >= 4) {
        const S = m.length % 2 === 0 ? "|" + De(m.slice(0, m.length / 2)) : "||" + De(m.slice(0, (m.length + 1) / 2));
        S.length < d.length && (d = S);
      }
    }
    return d;
  }, k = (_, M) => {
    if (M === 0) return _;
    if (M > 0) return t.repeat(M) + _.slice(0, Math.max(0, _.length - M));
    const w = -M;
    return _.slice(Math.min(_.length, w)) + t.repeat(Math.min(_.length, w));
  }, h = (_) => {
    let M = -1, w = -1;
    for (let g = 0; g < _.length; g++)
      _[g] !== t && (M < 0 && (M = g), w = g);
    return { l: M, r: w };
  }, c = (_, M) => {
    const w = h(_), g = h(M);
    if (w.l < 0 || g.l < 0) return null;
    const p = Math.max(w.l, g.l), u = Math.min(w.r, g.r);
    if (p > u || u - p >= 2 && _.slice(p + 1, u) !== M.slice(p + 1, u) || u - p < 2 && _.slice(p, u + 1) !== M.slice(p, u + 1)) return null;
    const m = [];
    return g.l < w.l ? m.push("+L(" + De(M.slice(g.l, w.l)) + ")") : g.l > w.l && m.push("-L" + (g.l - w.l)), g.r > w.r ? m.push("+R(" + De(M.slice(w.r + 1, g.r + 1)) + ")") : g.r < w.r && m.push("-R" + (w.r - g.r)), m.length ? (_[p] !== M[p] && m.push("L+" + (p - g.l) + ":" + (M[p] ?? t)), u !== p && _[u] !== M[u] && m.push("R-" + (g.r - u) + ":" + (M[u] ?? t)), "~" + m.join(" ")) : _ === M ? "~=" : null;
  };
  for (let _ = 0; _ < r.length; _++) {
    const M = r[_] ?? "", w = f(M);
    if (_ === 0 || _ % o === 0) {
      l.push(w);
      continue;
    }
    const g = r[_ - 1] ?? "";
    let p = null;
    const u = c(g, M);
    u && (p = u);
    for (const m of [0, 1, -1]) {
      if (m > 0 && g.slice(s - m).replaceAll(t, "").length > 0 || m < 0 && g.slice(0, -m).replaceAll(t, "").length > 0) continue;
      const d = k(g, m), y = [];
      let a = 0;
      const S = d.split("");
      for (; a < s; ) {
        if (d[a] === M[a]) {
          a++;
          continue;
        }
        let E = a;
        for (; E < s && d[E] !== M[E]; ) E++;
        const x = M.slice(a, E), R = De(x), T = h(S.join(""));
        if (T.l >= 0 && a >= T.l) {
          const I = `L+${a - T.l}:${R}`, L = E - 1 <= T.r ? `R-${T.r - (E - 1)}:${R}` : null;
          y.push(L && L.length < I.length ? L : I);
        } else
          y.push(`@${a}:${R}`);
        for (let I = a; I < E; I++) S[I] = M[I] ?? t;
        a = E;
      }
      if (y.length > 3) continue;
      const C = "~" + [m === 0 ? y.length ? "" : "=" : m > 0 ? `>${m}` : `<${-m}`, ...y].filter(Boolean).join(" ");
      (!p || C.length < p.length) && (p = C);
    }
    l.push(p && p.length < w.length ? p : w);
  }
  const i = [];
  for (let _ = 0; _ < l.length; _++) {
    const M = l[_] ?? "";
    if (M === "~=") {
      let w = _ + 1;
      for (; w < l.length && l[w] === "~=" && w - _ < 32; ) w++;
      const g = w - _;
      i.push(g > 1 ? "~=" + g : "~="), _ = w - 1;
    } else
      i.push(M);
  }
  return i;
}
function zt(e) {
  var c;
  const n = String(e || "").replace(xt, "").trim();
  if (!n) throw new Error("隔离文本为空");
  const t = n.split(/\r?\n/);
  let o = "cq_semantic_v1", r = "反编译角色", s = 32, l = 32;
  const f = {}, k = [];
  let h = null;
  for (const i of t) {
    const b = i.trim();
    if (b) {
      if (b.startsWith("@MVU_ISOLATED_REF_V1")) {
        const _ = b.match(/rule:\s*([^\s|]+)/);
        _ != null && _[1] && (o = _[1]);
        const M = b.match(/name:\s*([^|]+)/);
        M != null && M[1] && (r = M[1].trim());
        const w = b.match(/stage:\s*(\d+)x(\d+)/i);
        w && (s = Number(w[1]) || 32, l = Number(w[2]) || 32);
        continue;
      }
      if (b.startsWith("@COLORS")) {
        const _ = /([a-zA-Z_]+)\s*:\s*(#[0-9a-fA-F]{3,8}|none)/g;
        let M;
        for (; (M = _.exec(b)) !== null; )
          M[1] && M[2] && (f[M[1]] = M[2]);
        continue;
      }
      if (b.startsWith("=== [SLOT:")) {
        const _ = b.replace(/^===\s*\[/, "").replace(/\]\s*===$/, ""), M = (d) => {
          const y = _.match(new RegExp(d + ":\\s*([^|\\]]+)"));
          return y != null && y[1] ? y[1].trim() : null;
        }, w = (M("pos") || "").match(/\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)/), g = (M("pivot") || "").match(/\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)/), p = M("parent"), u = M("socket"), m = (M("size") || "").match(/(\d+)x(\d+)/i);
        h = {
          slot: M("SLOT") || "accessory",
          id: M("id") || "slot_" + k.length,
          desc: M("desc") || "",
          width: m ? Number(m[1]) : 0,
          parentId: !p || p === "null" ? null : p,
          attachSocket: !u || u === "root" || u === "null" ? null : u,
          x: w ? Number(w[1]) : 0,
          y: w ? Number(w[2]) : 0,
          pivot: g ? [Number(g[1]), Number(g[2])] : [0.5, 0.5],
          zIndex: Number(M("z")) || k.length * 10,
          yRows: [],
          grid: []
        };
        continue;
      }
      if (b.startsWith("=== [/SLOT:")) {
        (c = h == null ? void 0 : h.yRows) != null && c.length && (h.grid = et(h.yRows, ".", h.width || 0), k.push(h)), h = null;
        continue;
      }
      h != null && h.yRows && h.yRows.push(b);
    }
  }
  if (!k.length) throw new Error("隔离文本中未解析到任何有效 [SLOT] 像素块");
  return { schema: "MVU_ISOLATED_REF_V1", ruleId: o, name: r, stageW: s, stageH: l, colors: f, parts: k };
}
function Ct(e, n = ".") {
  return Array.isArray(e) ? e.map(
    (t) => String(t || "").replace(/m/g, "M").replace(/ /g, n)
  ) : [];
}
const qe = Object.freeze({ ox: 22, oy: 20, w: 32, h: 32 }), Rt = Object.freeze({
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
}), Rn = Object.freeze({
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
}), ot = Object.freeze({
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
function En(e, n, t, o, r, s = null, l = ".") {
  const f = !!(n && (n.ox !== void 0 || n.oy !== void 0 || n.x !== void 0 || n.y !== void 0)), k = n && typeof n.anchor == "string" ? n.anchor.trim().toLowerCase() : "", c = (Rt[k] ? k : Rn[k] || "") || (f ? "" : ot[e] || ""), i = c ? Rt[c] : void 0;
  if (c && i) {
    const b = (n && typeof n.alignX == "string" ? n.alignX : null) || i.alignX, _ = (n && typeof n.alignY == "string" ? n.alignY : null) || i.alignY, M = Number(n == null ? void 0 : n.dx) || 0, w = Number(n == null ? void 0 : n.dy) || 0;
    let g = t / 2;
    if (b === "center" && (c === "head_upper" || c === "head_top") && Array.isArray(s) && s.length >= 2) {
      let m = t, d = -1;
      const y = Math.max(0, s.length - 3);
      for (let a = y; a < s.length; a++) {
        const S = s[a] ?? "";
        for (let v = 0; v < S.length; v++) {
          const C = S[v];
          C && C !== l && C !== " " && (v < m && (m = v), v > d && (d = v));
        }
      }
      d >= m && (g = (m + d + 1) * 0.5);
    }
    const p = Math.round(
      b === "left" ? i.x : b === "right" ? i.x - t : i.x - g
    ) + M, u = Math.round(
      _ === "top" ? i.y : _ === "bottom" ? i.y - o : i.y - o / 2
    ) + w;
    return { oxVal: p, oyVal: u, anchorUsed: c };
  }
  return {
    oxVal: Number((n == null ? void 0 : n.ox) ?? (n == null ? void 0 : n.x) ?? (r == null ? void 0 : r.ox) ?? 0),
    oyVal: Number((n == null ? void 0 : n.oy) ?? (n == null ? void 0 : n.y) ?? (r == null ? void 0 : r.oy) ?? 0),
    anchorUsed: null
  };
}
function An(e, n, t, o, r) {
  return e === "acc_back" ? n >= 10 && t >= 14 && o < -6 || t > n * 1.4 ? "back_diag" : "back_center" : e === "headwear" && t <= 6 && r >= -3 ? "head_brow" : ot[e] || "head_center";
}
function Tn(e) {
  const n = String(e || "").trim();
  return n ? n.split(/\r?\n/).map((t) => {
    const o = t.trim();
    if (!o.startsWith("=== [SLOT:")) return t;
    const r = o.replace(/^===\s*\[/, "").replace(/\]\s*===$/, ""), s = (i) => {
      const b = r.match(new RegExp(i + ":\\s*([^|\\]]+)"));
      return b != null && b[1] ? b[1].trim() : "";
    }, l = s("SLOT") || "accessory", f = s("size"), k = s("anchor") || ot[l] || "head_center", h = s("desc"), c = [`SLOT: ${l}`];
    return f && c.push(`size: ${f}`), c.push(`anchor: ${k}`), h && c.push(`desc: ${h}`), `=== [${c.join(" | ")}] ===`;
  }).join(`
`) : "";
}
const In = Object.freeze({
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
}), jt = {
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
function pt(e, n) {
  return e.slots[n] ?? e.slots.accessory ?? jt;
}
function Ue(e) {
  const n = Ee(In);
  if (!e || typeof e != "object") return n;
  if (e.id && (n.id = String(e.id)), e.label && (n.label = String(e.label)), e.facing && (n.facing = String(e.facing)), e.alphabet && typeof e.alphabet == "object" && (n.alphabet = Object.assign({}, n.alphabet, Ee(e.alphabet))), e.slots && typeof e.slots == "object") {
    for (const [t, o] of Object.entries(e.slots))
      if (o && typeof o == "object") {
        const r = n.slots[t] ?? jt;
        n.slots[t] = Object.assign({}, r, Ee(o));
      }
  }
  return Array.isArray(e.aesthetics) && e.aesthetics.length && (n.aesthetics = e.aesthetics.map((t) => String(t))), n;
}
function Pn(e, n = {}) {
  const t = Ue(e), o = n.includeAesthetics !== !1, r = [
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
  for (const [s, l] of Object.entries(t.slots)) {
    const f = l.defaultAnchor || ot[s] || "head_center";
    r.push(
      `- ${s} (${l.label}): z=${l.zIndex}, 默认anchor="${f}", 建议规模约 ${l.maxW}×${l.maxH} 以内`
    );
  }
  return o && (r.push("## 美学硬约束"), t.aesthetics.forEach((s, l) => r.push(`${l + 1}. ${s}`))), r.join(`
`);
}
const Ln = [
  { hi: "H", mid: "h", dark: "d", rim: "u" },
  { hi: "G", mid: "g", dark: "c", rim: "b" },
  { hi: "T", mid: "t", dark: "r", rim: "x" },
  { hi: "S", mid: "M", dark: "D", rim: "O" },
  { hi: "A", mid: "a", dark: "v", rim: "z" }
], $n = Object.freeze({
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
}), Nn = Object.freeze({
  H: "d",
  G: "c",
  T: "r",
  S: "M",
  A: "v",
  W: "Y",
  I: "Y"
}), On = Object.freeze({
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
}), Dn = Object.freeze({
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
function Hn(e, n = {}) {
  var h;
  if (!Array.isArray(e) || !e.length) return e;
  const t = n.emptyChar || ".", o = n.mode;
  if (o === !1) return e;
  const r = e.length, s = e[0] ? e[0].length : 0;
  if (s < 2 || r < 2) return e;
  const l = /* @__PURE__ */ new Map();
  for (const c of Ln) {
    let i = 0, b = 0, _ = r, M = -1;
    for (let g = 0; g < r; g++) {
      const p = e[g] ?? "";
      for (let u = 0; u < s; u++) {
        const m = p[u];
        m === c.mid ? (i++, g < _ && (_ = g), g > M && (M = g)) : (m === c.hi || m === c.dark) && (b++, g < _ && (_ = g), g > M && (M = g));
      }
    }
    (o === "force" && i >= 4 || i >= 4 && b <= 1) && l.set(c.mid, { cfg: c, minR: _, maxR: M, spanR: Math.max(1, M - _ + 1) });
  }
  if (!l.size) return e;
  const f = e.map((c) => c.split("")), k = (c, i) => {
    var b;
    return c >= 0 && c < r && i >= 0 && i < s ? ((b = e[c]) == null ? void 0 : b[i]) ?? t : t;
  };
  for (let c = 0; c < r; c++) {
    const i = f[c];
    if (i)
      for (let b = 0; b < s; b++) {
        const _ = ((h = e[c]) == null ? void 0 : h[b]) ?? t, M = l.get(_);
        if (!M) continue;
        const { cfg: w, minR: g, spanR: p } = M, u = (c - g) / p, m = (C) => C === w.mid || C === w.hi || C === w.dark, d = !m(k(c - 1, b)), y = !m(k(c + 1, b)), a = !m(k(c, b - 1)), S = m(k(c, b + 1)), v = m(k(c + 1, b));
        u <= 0.42 && v && (d || !m(k(c - 2, b)) && S) && !(a && !S) ? i[b] = w.hi : (y && u >= 0.45 || a && u >= 0.3 && !d) && (i[b] = w.dark);
      }
  }
  return f.map((c) => c.join(""));
}
function Yn(e, n, t, o = ".") {
  var w, g, p, u, m;
  if (!Array.isArray(e) || !e.length) return { grid: e, padShift: 0, style: "none" };
  const r = t != null && t.rimStyle ? String(t.rimStyle).trim().toLowerCase() : "", s = t == null ? void 0 : t.autoRim;
  let l = r;
  if (!l)
    if (s === !0) l = "cq_selout";
    else if (typeof s == "string" && s.length === 1 && s !== o)
      l = "fixed:" + s;
    else return { grid: e, padShift: 0, style: "none" };
  if (l === "none" || l === "off") return { grid: e, padShift: 0, style: "none" };
  const f = e.length, k = e[0] ? e[0].length : 0, h = f + 2, c = k + 2, i = Array.from({ length: h }, () => new Array(c).fill(o));
  for (let d = 0; d < f; d++) {
    const y = e[d] ?? "", a = i[d + 1];
    if (a)
      for (let S = 0; S < k; S++) a[S + 1] = y[S] || o;
  }
  const b = l.startsWith("fixed:") ? l.slice(6) : l === "hard" ? "K" : null, _ = [], M = n === "hair_front" || n === "hair_back" || n === "headwear";
  for (let d = 0; d < h; d++)
    for (let y = 0; y < c; y++) {
      if (((w = i[d]) == null ? void 0 : w[y]) !== o) continue;
      const a = (d + 1 < h ? (g = i[d + 1]) == null ? void 0 : g[y] : void 0) ?? o, S = (d - 1 >= 0 ? (p = i[d - 1]) == null ? void 0 : p[y] : void 0) ?? o, v = (y - 1 >= 0 ? (u = i[d]) == null ? void 0 : u[y - 1] : void 0) ?? o, C = (y + 1 < c ? (m = i[d]) == null ? void 0 : m[y + 1] : void 0) ?? o, E = [a, S, v, C].filter((A) => A !== o);
      if (!E.length) continue;
      if (b) {
        _.push([d, y, b]);
        continue;
      }
      const x = a !== o ? a : S !== o ? S : E[0] ?? o, R = a !== o && S === o && v === o && C === o, T = S !== o && a === o && v === o && C === o, I = d / Math.max(1, h - 1), L = Nn[x];
      R && I <= 0.3 && M && L ? _.push([d, y, L]) : n === "hair_front" && T && I >= 0.42 && I <= 0.85 && (S === "h" || S === "H" || S === "d") ? _.push([d, y, "d"]) : _.push([d, y, $n[x] || "K"]);
    }
  for (const [d, y, a] of _) {
    const S = i[d];
    S && (S[y] = a);
  }
  return { grid: i.map((d) => d.join("")), padShift: 1, style: l };
}
function Xn(e, n = ".") {
  var _;
  if (!e || !Array.isArray(e.layers)) return [];
  const t = [], o = Ne(e), r = new Map(
    e.layers.filter((M) => M && M.visible !== !1).map((M) => [M.id, M])
  ), s = r.get("head_base");
  if (!s) return t;
  const l = o.get(s.id);
  if (!l) return t;
  const f = Math.round(l.mat[4]), k = Math.round(l.mat[5]), h = r.get("headwear"), c = r.get("hair_front");
  if (h && !h.coverFace && Array.isArray(h.grid) && h.grid.length) {
    const M = o.get(h.id);
    if (M) {
      const w = Math.round(M.mat[5]);
      let g = -1 / 0;
      for (let y = h.grid.length - 1; y >= 0; y--) {
        const a = h.grid[y];
        if ((Array.isArray(a) ? a.join("") : String(a || "")).replaceAll(n, "").trim().length > 0) {
          g = w + y;
          break;
        }
      }
      let p = k;
      if (c && Array.isArray(c.grid) && c.grid.length) {
        const y = o.get(c.id);
        y && (p = Math.min(p, Math.round(y.mat[5])));
      }
      const u = p - g, m = Math.max(0, k + 2 - g), d = Math.min(u - 1, m);
      Number.isFinite(u) && u > 1 && u <= 6 && d > 0 && (h.y = (Number(h.y) || 0) + d, t.push(`headwear 自动下拉 ${d}px 贴合头顶`));
    }
  }
  const i = !!r.get("face_mask"), b = !!(h != null && h.coverFace);
  if (!i && !b) {
    const M = Ne(e), w = (u, m, d, y) => {
      let a = 0;
      for (const S of ["hair_front", "hair_back", "headwear"]) {
        const v = r.get(S);
        if (!v || !Array.isArray(v.grid) || !v.grid.length) continue;
        const C = M.get(v.id);
        if (!C) continue;
        const E = Math.round(C.mat[4]), x = Math.round(C.mat[5]);
        for (let R = 0; R < v.grid.length; R++) {
          const T = x + R;
          if (T < d || T > y) continue;
          const I = v.grid[R];
          if (I)
            for (let L = 0; L < I.length; L++) {
              const A = E + L, $ = I[L];
              A >= u && A <= m && $ && $ !== n && $ !== " " && a++;
            }
        }
      }
      return a;
    }, g = w(f - 1, f, k + 1, k + 5), p = w(f + 11, f + 12, k + 1, k + 4);
    if (g === 0 && p === 0) {
      const u = [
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
        const d = Array.from({ length: 6 }, () => new Array(14).fill(n));
        for (const [y, a, S] of u) {
          const v = a - 34, C = y - 31;
          if (v >= 0 && v < 6 && C >= 0 && C < 14) {
            const E = d[v];
            E && (E[C] = S);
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
          grid: d.map((y) => y.join(""))
        });
      } else {
        const d = Math.round(Number(c.x) || 0), y = Math.round(Number(c.y) || 0), a = ((_ = c.grid[0]) == null ? void 0 : _.length) || 0, S = c.grid.length, v = Math.min(d, 31), C = Math.min(y, 34), E = Math.max(d + a - 1, 44), x = Math.max(y + S - 1, 39), R = Array.from(
          { length: x - C + 1 },
          () => new Array(E - v + 1).fill(n)
        );
        for (let T = 0; T < S; T++) {
          const I = c.grid[T], L = R[y - C + T];
          if (!(!I || !L))
            for (let A = 0; A < a; A++) {
              const $ = I[A];
              $ && $ !== n && (L[d - v + A] = $);
            }
        }
        for (const [T, I, L] of u) {
          const A = I - C, $ = T - v, F = R[A];
          F && F[$] === n && (F[$] = L);
        }
        c.x = v, c.y = C, c.grid = R.map((T) => T.join(""));
      }
      t.push("露脸角色脸颊两侧无发丝，已自动补齐 3/4 鬓角包裹");
    }
  }
  return t;
}
function Bn(e, n = ".") {
  var i;
  if (!e || !Array.isArray(e.layers)) return 0;
  const t = Ne(e), o = new Map(
    e.layers.filter((b) => b && b.visible !== !1).map((b) => [b.id, b])
  ), r = o.get("head_base"), s = r ? t.get(r.id) : null, l = s ? Math.round(s.mat[4]) : 32, f = s ? Math.round(s.mat[5]) : 34, k = (b, _) => _ >= f + 2 && _ <= f + 4 && (b >= l + 1 && b <= l + 3 || b >= l + 9 && b <= l + 10);
  let h = 0;
  const c = (b, _) => {
    const M = o.get(b);
    if (!M || !Array.isArray(M.grid) || !M.grid.length) return;
    const w = t.get(M.id);
    if (!w) return;
    const g = Math.round(w.mat[4]), p = Math.round(w.mat[5]), u = [];
    for (let m = 0; m < M.grid.length; m++) {
      const d = M.grid[m];
      if (d)
        for (let y = 0; y < d.length; y++) {
          const a = d[y];
          if (!a || a === n || a === " ") continue;
          const S = m + 1 < M.grid.length ? M.grid[m + 1] : void 0, v = S ? S[y] : void 0;
          !!(v && v !== n) || u.push([g + y, p + m + 1]);
        }
    }
    if (u.length)
      for (const m of _) {
        const d = o.get(m);
        if (!d || !Array.isArray(d.grid) || !d.grid.length) continue;
        const y = t.get(d.id);
        if (!y) continue;
        const a = Math.round(y.mat[4]), S = Math.round(y.mat[5]), v = Ft(d.grid), C = d.grid.map(
          (x) => typeof x == "string" ? x.split("") : x.slice()
        );
        let E = !1;
        for (const [x, R] of u) {
          if (m === "head_base" && k(x, R)) continue;
          const T = R - S, I = x - a, L = C[T];
          if (!L || I < 0 || I >= L.length) continue;
          const A = L[I], $ = A ? On[A] : void 0;
          $ && $ !== A && (L[I] = $, E = !0, h++);
        }
        E && (d.grid = v ? C : C.map((x) => x.join("")));
      }
  };
  return (i = o.get("headwear")) != null && i.coverFace || c("headwear", ["hair_front", "head_base"]), c("head_base", ["torso"]), h;
}
function yt(e) {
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
function Vt(e, n) {
  if (!e || e === "." || e === " ") return null;
  if (typeof e == "string" && e.startsWith("#")) return e;
  const t = n == null ? void 0 : n[e];
  return typeof t == "string" ? t : t != null && t.hex ? t.hex : null;
}
function Wn(e, n) {
  var s, l, f, k, h, c, i, b, _, M;
  const t = n.alphabet;
  if (!e) return t.empty;
  const o = e.channel, r = Math.max(0, Math.min(3, Number(e.step) || 0));
  return o === "highlight" ? t.highlight || "W" : o === "outline" ? e.s > 0.22 ? t.garb[3] || "b" : t.ink || "K" : o === "blush" ? ((s = t.blush) == null ? void 0 : s[0]) || "P" : o === "lip" ? ((l = t.lip) == null ? void 0 : l[Math.min(t.lip.length - 1, r)]) || "L" : o === "skin" ? ((f = t.skin) == null ? void 0 : f[Math.min(t.skin.length - 1, r)]) || "F" : o === "eye" ? ((k = t.eye) == null ? void 0 : k[Math.min(t.eye.length - 1, r)]) || "e" : o === "hair" ? ((h = t.hair) == null ? void 0 : h[Math.min(t.hair.length - 1, r)]) || "h" : o === "metal" ? ((c = t.metal) == null ? void 0 : c[Math.min(t.metal.length - 1, r)]) || "M" : o === "trim" ? ((i = t.trim) == null ? void 0 : i[Math.min(t.trim.length - 1, r)]) || "t" : o === "accent" ? ((b = t.accent) == null ? void 0 : b[Math.min(t.accent.length - 1, r)]) || "a" : o === "garb" && e.s > 0.35 && e.h >= 32 && e.h <= 62 && e.l >= 0.32 ? ((_ = t.trim) == null ? void 0 : _[Math.min(t.trim.length - 1, r)]) || "t" : ((M = t.garb) == null ? void 0 : M[Math.min(t.garb.length - 1, r)]) || "g";
}
function Be(e, n) {
  const t = Math.abs(e - n) % 360;
  return t > 180 ? 360 - t : t;
}
function Et(e, n, t) {
  return e >= 210 && n >= 152 && t >= Math.round(e * 0.54) && e - t >= 24 && e - n <= 72 && n - t <= 58;
}
function Fn(e, n, t) {
  const o = e >= 220 && n >= 145 && n <= 190 && t >= 100 && t <= 155 && e - n <= 95 && n - t <= 62, r = e >= 188 && n >= 100 && n <= 165 && t >= 95 && t <= 165 && Math.abs(n - t) <= 24 && e - n >= 48;
  return o || r;
}
function zn(e, n, t) {
  return e >= 215 && n >= 105 && n <= 165 && t >= 120 && t <= 185 && e - n >= 70 && t > n;
}
function jn(e, n, t) {
  return e >= 175 && n <= 105 && t <= 110 && e - n >= 85;
}
function Vn(e) {
  var m, d, y;
  const n = Ne(e), t = /* @__PURE__ */ new Map(), o = [], r = [];
  for (let a = 0; a < e.layers.length; a++) {
    const S = e.layers[a];
    if (!S || S.visible === !1 || !Array.isArray(S.grid) || !S.grid.length) continue;
    const v = yt(S), C = n.get(S.id), E = C ? C.mat[4] : Number(S.x) || 0, x = C ? C.mat[5] : Number(S.y) || 0;
    r.push({ layer: S, slot: v, tx: E, ty: x });
    for (let R = 0; R < S.grid.length; R++) {
      const T = S.grid[R];
      if (T)
        for (let I = 0; I < T.length; I++) {
          const L = Vt(T[I], e.palette);
          if (!L) continue;
          const A = L.toLowerCase(), $ = E + I, F = x + R;
          let j = t.get(A);
          if (!j) {
            const [ee, te, N] = Le(L), [V, K, ne] = je(ee, te, N), P = (0.299 * ee + 0.587 * te + 0.114 * N) / 255;
            j = {
              hex: L,
              key: A,
              r: ee,
              g: te,
              b: N,
              h: V,
              s: K,
              l: ne,
              lum: P,
              total: 0,
              headCnt: 0,
              torsoCnt: 0,
              backCnt: 0,
              nearFaceCnt: 0,
              inFaceCnt: 0,
              crownCnt: 0,
              coords: []
            }, t.set(A, j);
          }
          j.total++, v === "head_base" || v === "hair_front" || v === "hair_back" || v === "headwear" ? j.headCnt++ : v === "acc_back" ? j.backCnt++ : j.torsoCnt++, j.coords.push([$, F]), Et(j.r, j.g, j.b) && o.push([$, F]);
        }
    }
  }
  let s = null;
  if (o.length >= 6) {
    const a = o.map((A) => A[0]).sort((A, $) => A - $), S = o.map((A) => A[1]).sort((A, $) => A - $), v = a[Math.floor(a.length * 0.5)] ?? 0, C = S[Math.floor(S.length * 0.5)] ?? 0, E = o.filter((A) => Math.abs(A[0] - v) <= 7 && Math.abs(A[1] - C) <= 6), x = E.length >= 4 ? E : o;
    let R = 1 / 0, T = -1 / 0, I = 1 / 0, L = -1 / 0;
    for (const A of x)
      A[0] < R && (R = A[0]), A[0] > T && (T = A[0]), A[1] < I && (I = A[1]), A[1] > L && (L = A[1]);
    s = { minX: R, maxX: T, minY: I, maxY: L, cx: (R + T) * 0.5, cy: (I + L) * 0.5 };
    for (const A of t.values())
      for (const [$, F] of A.coords)
        $ >= R - 1 && $ <= T + 1 && F >= I - 1 && F <= L + 1 && A.inFaceCnt++, $ >= R - 4 && $ <= T + 4 && F >= I - 5 && F <= L + 4 && A.nearFaceCnt++, $ >= R - 5 && $ <= T + 5 && F >= I - 9 && F <= L + 1 && A.crownCnt++;
  }
  const l = /* @__PURE__ */ new Map(), f = [];
  for (const a of t.values()) {
    const S = a.total > 0 ? a.inFaceCnt / a.total : 0, v = a.total > 0 ? a.crownCnt / a.total : 0, C = a.s < 0.12;
    !!s && v >= 0.52 && a.crownCnt >= 6 && a.l >= 0.72 && a.l < 0.97 && a.s < 0.36 ? l.set(a.key, { ...a, channel: "hair", step: 0 }) : a.l >= 0.96 && a.s < 0.15 ? l.set(a.key, { ...a, channel: "highlight", step: 0 }) : a.l <= 0.18 && a.s < 0.28 ? l.set(a.key, { ...a, channel: "outline", step: 3 }) : C ? l.set(a.key, { ...a, channel: "metal", step: 1 }) : s && S >= 0.55 && zn(a.r, a.g, a.b) ? l.set(a.key, { ...a, channel: "blush", step: 0 }) : s && S >= 0.55 && jn(a.r, a.g, a.b) ? l.set(a.key, { ...a, channel: "lip", step: 0 }) : Et(a.r, a.g, a.b) && (!s || S >= 0.25 || a.nearFaceCnt >= 3) || s && (S >= 0.3 || a.nearFaceCnt >= 2 && a.torsoCnt > 0 && a.backCnt === 0) && Fn(a.r, a.g, a.b) ? l.set(a.key, { ...a, channel: "skin", step: 1 }) : s && S >= 0.65 && a.total <= 10 && a.l <= 0.62 ? l.set(a.key, { ...a, channel: "eye", step: 1 }) : f.push(a);
  }
  const k = Array.from({ length: 15 }, (a, S) => ({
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
  for (const a of f) {
    const S = Math.min(14, Math.floor(a.h % 360 / 24)), v = k[S];
    if (!v) continue;
    v.items.push(a), v.total += a.total, v.nearFace += a.nearFaceCnt, v.crown += a.crownCnt, v.torso += a.torsoCnt;
    const C = a.h * Math.PI / 180;
    v.hueSin += Math.sin(C) * a.total, v.hueCos += Math.cos(C) * a.total;
  }
  const h = k.filter((a) => a.total > 0).map((a) => ({
    ...a,
    meanHue: (Math.atan2(a.hueSin, a.hueCos) * 180 / Math.PI + 360) % 360
  }));
  let c = null;
  h.length && (c = ((m = h.slice().sort(
    (S, v) => v.crown * 3 + v.nearFace * 1.5 + v.total * 0.2 - (S.crown * 3 + S.nearFace * 1.5 + S.total * 0.2)
  )[0]) == null ? void 0 : m.meanHue) ?? null);
  let i = null;
  const b = h.filter(
    (a) => c === null || Be(a.meanHue, c) >= 36
  );
  b.length && (i = ((d = b.slice().sort((S, v) => v.torso * 2 + v.total - (S.torso * 2 + S.total))[0]) == null ? void 0 : d.meanHue) ?? null);
  let _ = null;
  const M = b.filter((a) => i === null || Be(a.meanHue, i) >= 34);
  if (M.length) {
    const a = M.filter((v) => v.meanHue >= 22 && v.meanHue <= 66), S = a.length ? a : M;
    S.sort((v, C) => C.total - v.total), _ = ((y = S[0]) == null ? void 0 : y.meanHue) ?? null;
  }
  for (const a of f) {
    const S = c !== null ? Be(a.h, c) : 999, v = i !== null ? Be(a.h, i) : 999, C = _ !== null ? Be(a.h, _) : 999, E = a.total > 0 ? a.nearFaceCnt / a.total : 0;
    let x = "accent";
    if (s && S <= 34 && E >= 0.42 && a.backCnt < a.nearFaceCnt)
      x = "hair";
    else {
      const R = Math.min(S, v, C);
      R <= 38 ? R === S ? x = "hair" : R === v ? x = "garb" : x = "trim" : S <= 50 && a.nearFaceCnt > a.torsoCnt && (x = "hair");
    }
    l.set(a.key, { ...a, channel: x, step: 1 });
  }
  const w = {};
  for (const a of l.values())
    (w[a.channel] ?? (w[a.channel] = [])).push(a);
  for (const [a, S] of Object.entries(w)) {
    S.sort((I, L) => L.l - I.l);
    const v = S.length, C = S[0], E = S[v - 1];
    if (!C || !E) continue;
    const x = C.l, R = E.l, T = Math.max(0.08, x - R);
    for (let I = 0; I < v; I++) {
      const L = S[I];
      if (L)
        if (a === "metal") {
          const A = L.l;
          L.step = A >= 0.78 ? 0 : A >= 0.52 ? 1 : A >= 0.34 ? 2 : 3;
        } else if (v === 1)
          L.step = L.l >= 0.7 ? 0 : L.l <= 0.28 ? 2 : 1;
        else {
          const A = (x - L.l) / T;
          L.step = Math.min(3, Math.round(A * 3));
        }
    }
  }
  const g = (a, S) => {
    var x;
    const v = w[a];
    if (!(v != null && v.length)) return S;
    const C = v.filter((R) => R.step === 1 || R.step === 2), E = (C.length ? C : v).slice();
    return E.sort((R, T) => T.total - R.total), ((x = E[0]) == null ? void 0 : x.hex) ?? S;
  }, p = w.skin, u = {
    hair: g("hair", "#885555"),
    eye: g("eye", "#4e78e0"),
    skin: p != null && p.length && p[0] ? p[0].hex : "#ffddbb",
    garb: g("garb", "#4e7248"),
    trim: g("trim", "#f2b830"),
    accent: g("accent", "#dd4444"),
    metal: g("metal", "#94a3b8")
  };
  return { assigned: l, byChannel: w, colors: u, faceBox: s, layerEntries: r };
}
function Gn(e, n, t = {}) {
  const o = t.rigLib ?? null, r = e ?? {}, s = (g) => {
    if (!g || !r.metal) return g;
    const [p, u, m] = Le(r.metal), [, d, y] = je(p, u, m);
    return d < 0.12 && y >= 0.45 && (g.S = { ...g.S || {}, hex: "#e2e4e8" }, g.M = { ...g.M || {}, hex: "#a8acb4" }, g.D = { ...g.D || {}, hex: "#6e727a" }, g.O = { ...g.O || {}, hex: "#40444c" }), g;
  };
  if (o && typeof o.buildProceduralPalettes == "function") {
    const { cqPalette: g, mvuPalette: p } = o.buildProceduralPalettes(null, null, "NEUTRAL", !1, {
      hair: r.hair,
      eye: r.eye,
      skin: r.skin,
      blush: r.blush,
      garbMain: r.garb || r.garbMain,
      garbTrim: r.trim || r.garbTrim,
      accent: r.accent,
      metal: r.metal
    });
    return { palette: s(g), mvuPalette: p ?? null };
  }
  const l = (g, p) => Qe(g || p), f = l(r.hair, "#885555"), k = l(r.garb || r.garbMain, "#4e7248"), h = l(r.trim || r.garbTrim, "#f2b830"), c = l(r.metal, "#94a3b8"), i = l(r.accent, "#dd4444"), b = l(r.eye, "#4e78e0"), _ = r.skin || "#ffddbb", M = l(_, "#ffddbb");
  return { palette: s({
    K: { hex: "#332233" },
    W: { hex: "#f8faf8" },
    Y: { hex: "#ccccbb" },
    I: { hex: "#f8f6ee" },
    H: { hex: f.hi },
    h: { hex: f.mid },
    d: { hex: f.dark },
    u: { hex: f.selout },
    G: { hex: k.hi },
    g: { hex: k.mid },
    c: { hex: k.dark },
    b: { hex: k.selout },
    T: { hex: h.hi },
    t: { hex: h.mid },
    r: { hex: h.dark },
    x: { hex: h.selout },
    S: { hex: c.hi },
    M: { hex: c.mid },
    D: { hex: c.dark },
    O: { hex: c.selout },
    A: { hex: i.hi },
    a: { hex: i.mid },
    v: { hex: i.dark },
    z: { hex: i.selout },
    F: { hex: _ },
    f: { hex: M.dark },
    s: { hex: M.selout },
    k: { hex: "#775566" },
    P: { hex: r.blush === "none" ? _ : r.blush || "#ff8899" },
    L: { hex: "#ee4444" },
    l: { hex: "#aa3355" },
    E: { hex: "#554444" },
    e: { hex: b.mid },
    q: { hex: b.dark }
  }), mvuPalette: null };
}
function Un(e, n, t = {}) {
  if (!e || !Array.isArray(e.layers)) throw new Error("无效的 Rig 对象，无法转译");
  const o = Ue(n), r = Pe(e), s = [
    "head_base",
    "headwear",
    "hair_front",
    "hair_back",
    "torso",
    "legs",
    "acc_back",
    "accessory"
  ], l = Vn(r), f = [];
  let k = 0;
  for (let p = 0; p < r.layers.length; p++) {
    const u = r.layers[p];
    if (!u || u.visible === !1 || !Array.isArray(u.grid) || !u.grid.length) continue;
    const m = yt(u), d = [];
    let y = 0;
    const a = /* @__PURE__ */ new Set();
    for (let T = 0; T < u.grid.length; T++) {
      const I = u.grid[T];
      if (!I) continue;
      let L = "";
      for (let A = 0; A < I.length; A++) {
        const $ = Vt(I[A], r.palette);
        if (!$) {
          L += o.alphabet.empty;
          continue;
        }
        const F = l.assigned.get($.toLowerCase()), j = Wn(F, o);
        L += j, j !== o.alphabet.empty && (y++, a.add(j));
      }
      d.push(L);
    }
    if (y === 0) continue;
    k += y;
    const S = Xt(d), v = S.empty ? d : Ze(S.grid), C = v.length, E = v[0] ? v[0].length : 0, x = pt(o, m), R = E > (x.maxW || 24) || C > (x.maxH || 24);
    f.push({
      slot: m,
      id: u.id,
      name: u.name || x.label || u.id,
      parentId: u.parentId || null,
      attachSocket: u.attachSocket || (x.socket && x.socket !== "root" ? x.socket : null),
      x: Number(((Number(u.x) || 0) + (S.empty ? 0 : S.offsetX)).toFixed(2)),
      y: Number(((Number(u.y) || 0) + (S.empty ? 0 : S.offsetY)).toFixed(2)),
      pivot: [Number((u.pivotX ?? 0.5).toFixed(3)), Number((u.pivotY ?? 0.5).toFixed(3))],
      zIndex: typeof u.zIndex == "number" ? u.zIndex : x.zIndex || p * 10,
      width: E,
      height: C,
      opaquePixels: y,
      usedTokens: Array.from(a),
      recommendPrimitives: !!(R || x.mode === "primitives_preferred"),
      grid: v
    });
  }
  f.sort((p, u) => {
    const m = s.indexOf(p.slot), d = s.indexOf(u.slot);
    return (m < 0 ? 99 : m) - (d < 0 ? 99 : d);
  });
  const h = l.colors, c = { partCount: f.length, totalOpaque: k }, i = {
    schema: "MVU_ISOLATED_REF_V1",
    ruleId: o.id,
    name: r.name || "未命名参考图",
    stageW: r.stageW,
    stageH: r.stageH,
    colors: h,
    parts: f,
    stats: c
  }, b = [
    `@MVU_ISOLATED_REF_V1 | rule: ${o.id} | name: ${i.name} | stage: ${i.stageW}x${i.stageH}`,
    `@COLORS hair:${h.hair} eye:${h.eye} skin:${h.skin} garb:${h.garb} trim:${h.trim} accent:${h.accent} metal:${h.metal}`,
    ""
  ], _ = Ne(r), M = l.faceBox ? Math.round(32 - l.faceBox.minX) : null, w = l.faceBox ? Math.round(34 - l.faceBox.minY) : null, g = t != null && t.slotNotes && typeof t.slotNotes == "object" ? t.slotNotes : {};
  for (const p of f) {
    const u = p.attachSocket || "root", m = p.parentId || "null", d = p.recommendPrimitives ? " | hint: primitives_preferred" : "", y = String(g[p.id] ?? g[p.slot] ?? "").replace(/[|\r\n[\]]+/g, " ").trim(), a = y ? ` | desc: ${y}` : "";
    let S = "";
    if (M !== null && w !== null) {
      const E = _.get(p.id), x = r.layers.find((A) => A.id === p.id), R = p.x - (Number(x == null ? void 0 : x.x) || 0), T = p.y - (Number(x == null ? void 0 : x.y) || 0), I = (E ? E.mat[4] : p.x) + R, L = (E ? E.mat[5] : p.y) + T;
      S = ` | ref70: (${Math.round(I + M)},${Math.round(L + w)})`;
    }
    const v = An(p.slot, p.width, p.height ?? 0, p.x, p.y);
    if ((t != null && t.format ? t.format : "y_delta") === "y_delta") {
      const E = Cn(p.grid, {
        emptyChar: o.alphabet.empty,
        keyframeInterval: 6
      });
      b.push(
        `=== [SLOT: ${p.slot} | id: ${p.id} | size: ${p.width}x${p.height ?? 0} | anchor: ${v} | format: y_delta | socket: ${u} | parent: ${m} | pos: (${p.x},${p.y})${S} | pivot: (${p.pivot[0]},${p.pivot[1]}) | z: ${p.zIndex}${a}${d}] ===`
      );
      for (const x of E) b.push(x);
    } else {
      b.push(
        `=== [SLOT: ${p.slot} | id: ${p.id} | size: ${p.width}x${p.height ?? 0} | anchor: ${v} | socket: ${u} | parent: ${m} | pos: (${p.x},${p.y})${S} | pivot: (${p.pivot[0]},${p.pivot[1]}) | z: ${p.zIndex}${a}${d}] ===`
      );
      for (const E of p.grid) b.push(E);
    }
    b.push(`=== [/SLOT: ${p.slot}] ===`), b.push("");
  }
  return { bundle: i, isolatedText: b.join(`
`).trim(), stats: c };
}
function At(e, n = {}) {
  var C, E;
  const t = n && typeof n == "object" ? n : {}, o = t.autoFix !== !1, r = Ue(t.ruleProfile), s = [], l = [], f = [];
  if (!e || !Array.isArray(e.layers))
    return {
      ok: !1,
      score: 0,
      errors: ["无效的 Rig 对象"],
      warnings: l,
      fixes: f,
      summary: "校验失败"
    };
  const k = (x) => {
    if (typeof x != "string" || !x.startsWith("#")) return !1;
    const [R, T, I] = Le(x);
    return R <= 12 && T <= 12 && I <= 12;
  };
  if (e.palette && typeof e.palette == "object")
    for (const [x, R] of Object.entries(e.palette)) {
      const T = typeof R == "string" ? R : R == null ? void 0 : R.hex;
      k(T) && (o ? (typeof R == "string" ? e.palette[x] = { hex: "#332233" } : R && (R.hex = "#332233"), f.push(`色板 [${x}] 死黑 ${String(T)} 已自动替换为 CQ 暖深墨 #332233`)) : l.push(`色板 [${x}] 使用了禁用的死黑 ${String(T)}`));
    }
  for (const x of e.layers)
    if (!(!(x != null && x.paletteOverride) || typeof x.paletteOverride != "object"))
      for (const [R, T] of Object.entries(x.paletteOverride)) {
        const I = typeof T == "string" ? T : T == null ? void 0 : T.hex;
        k(I) && (o ? (typeof T == "string" ? x.paletteOverride[R] = "#332233" : T && (T.hex = "#332233"), f.push(`图层 ${x.id} 覆写色 [${R}] 死黑 ${String(I)} 已替换为 CQ 暖深墨 #332233`)) : l.push(`图层 ${x.id} 覆写色 [${R}] 使用了禁用的死黑 ${String(I)}`));
      }
  const h = /* @__PURE__ */ new Set(["head_base", "head"]);
  for (const x of e.layers) {
    if (!x || x.visible === !1 || !Array.isArray(x.grid) || !x.grid.length) {
      l.push(`图层 ${x ? x.id : "?"} 为空`);
      continue;
    }
    const R = yt(x), T = r.slots[R], I = x.grid.length, L = x.grid[0] ? x.grid[0].length : 0;
    if (T && (L > T.maxW + 6 || I > T.maxH + 6) && l.push(
      `槽位 ${R} (${L}×${I}) 超出协议建议红线 (${T.maxW}×${T.maxH})`
    ), !(h.has(x.id) || x.blendMode === "add" || x.rimStyle === "none" || /bubble|spark|halo|mote|star|banner|flag|wing|星|旗|光|焰/i.test(
      String(x.name || x.id || "")
    )) && L >= 3 && I >= 3) {
      const $ = (te, N) => {
        if (te < 0 || te >= I || N < 0 || N >= L) return !1;
        const V = x.grid[te], K = V ? V[N] : void 0;
        return !!(K && K !== "." && K !== " ");
      };
      let F = 0;
      const j = [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
        [1, 1],
        [-1, 1],
        [1, -1],
        [-1, -1]
      ], ee = [];
      for (let te = 0; te < I; te++)
        for (let N = 0; N < L; N++) {
          if (!$(te, N)) continue;
          let V = 0;
          for (const [K, ne] of j)
            if ($(te + ne, N + K)) {
              V++;
              break;
            }
          V === 0 && ee.push([te, N]);
        }
      if (ee.length > 0 && ee.length <= 6)
        if (o) {
          if (Ft(x.grid))
            for (const [te, N] of ee) {
              const V = x.grid[te];
              V && (V[N] = ".", F++);
            }
          else if (vn(x.grid))
            for (const [te, N] of ee) {
              const V = x.grid[te];
              V !== void 0 && (x.grid[te] = V.slice(0, N) + "." + V.slice(N + 1), F++);
            }
          f.push(`图层 ${x.id} 自动清理 ${F} 个孤立 1×1 噪点`);
        } else
          l.push(`图层 ${x.id} 存在 ${ee.length} 个孤立 1×1 噪点`);
    }
  }
  const c = e.layers.find((x) => x && x.id === "head_base" && x.visible !== !1), i = e.layers.find((x) => x && x.id === "headwear" && x.visible !== !1);
  if (c && i && !i.coverFace && Array.isArray(i.grid) && i.grid.length) {
    const x = () => {
      const T = Ne(e), I = T.get(c.id), L = T.get(i.id);
      if (!I || !L) return 0;
      const A = Math.round(I.mat[4]), $ = Math.round(I.mat[5]), F = /* @__PURE__ */ new Set();
      for (let N = 3; N <= 4; N++)
        for (const V of [1, 2, 3, 9, 10]) F.add(`${A + V},${$ + N}`);
      const j = Math.round(L.mat[4]), ee = Math.round(L.mat[5]);
      let te = 0;
      for (let N = 0; N < i.grid.length; N++) {
        const V = i.grid[N];
        if (V)
          for (let K = 0; K < V.length; K++) {
            const ne = V[K];
            ne && ne !== "." && F.has(`${j + K},${ee + N}`) && te++;
          }
      }
      return te;
    };
    let R = x();
    if (R >= 2 && o) {
      const T = Number(i.y) || 0;
      let I = 0;
      for (let L = 1; L <= 4; L++) {
        i.y = T - L;
        const A = x();
        if (A < R) {
          if (R = A, I = L, R < 2) break;
        } else {
          i.y = T - I;
          break;
        }
      }
      I > 0 && f.push(`headwear 遮挡眼区，已自动上移 ${I}px 避让`);
    }
    R >= 2 && l.push(`headwear 仍遮挡 ${R} 个眼部像素（建议削薄帽檐或调小高度）`);
  }
  const b = e.layers.find((x) => x && x.id === "hair_front" && x.visible !== !1);
  if (c && b && Array.isArray(b.grid) && b.grid.length) {
    const x = Ne(e), R = x.get(c.id), T = x.get(b.id);
    if (R && T) {
      const I = Math.round(R.mat[4]), L = Math.round(R.mat[5]), A = /* @__PURE__ */ new Set();
      for (let ee = 3; ee <= 4; ee++)
        for (const te of [2, 3, 9]) A.add(`${I + te},${L + ee}`);
      const $ = Math.round(T.mat[4]), F = Math.round(T.mat[5]);
      let j = 0;
      for (let ee = 0; ee < b.grid.length; ee++) {
        const te = b.grid[ee];
        if (te)
          for (let N = 0; N < te.length; N++) {
            const V = te[N];
            V && V !== "." && A.has(`${$ + N},${F + ee}`) && j++;
          }
      }
      j >= 2 && l.push(`槽位 hair_front 刘海遮挡 ${j} 个眼瞳像素`);
    }
  }
  if ((C = e.palette) != null && C.h && e.palette.g) {
    const x = e.palette.h, R = e.palette.g, T = typeof x == "string" ? x : x.hex, I = typeof R == "string" ? R : R.hex;
    if (T && I) {
      const [L, A, $] = Le(T), [F, j, ee] = Le(I);
      if (Math.sqrt(0.3 * (L - F) ** 2 + 0.59 * (A - j) ** 2 + 0.11 * ($ - ee) ** 2) < 28)
        if (o) {
          const [, , N] = je(L, A, $), [V, K, ne] = je(F, j, ee), P = N <= 0.45 ? Math.min(0.82, Math.max(ne + 0.22, 0.56)) : Math.max(0.18, Math.min(ne - 0.22, 0.34)), [B, q, Q] = rn(V, Math.min(0.85, K + 0.06), P), Z = an(B, q, Q, 255), O = Qe(Z, { hueShiftHi: 10, hueShiftLo: 14 }), re = (ie, ce) => {
            const fe = e.palette[ie];
            fe && (typeof fe == "string" ? e.palette[ie] = { hex: ce } : fe.hex = ce);
          };
          re("G", O.hi), re("g", O.mid), re("c", O.dark), re("b", O.selout), f.push(`发色与服饰色距过近，已自动拉开服饰明度至 ${Z}`);
        } else
          l.push(`发色(${T})与服饰主色(${I})对比度偏低，轮廓易黏连`);
    }
  }
  const _ = (x) => {
    if (!x || !Array.isArray(x.grid)) return 0;
    let R = 0;
    for (const T of x.grid)
      if (T)
        for (let I = 0; I < T.length; I++) {
          const L = T[I];
          L && L !== "." && L !== " " && R++;
        }
    return R;
  }, M = Ne(e), w = (x, R) => {
    var A;
    const T = R.get(x.id);
    if (!T || !Array.isArray(x.grid) || !x.grid.length) return null;
    const I = Math.round(T.mat[4]), L = Math.round(T.mat[5]);
    return {
      minX: I,
      maxX: I + (((A = x.grid[0]) == null ? void 0 : A.length) || 0) - 1,
      minY: L,
      maxY: L + x.grid.length - 1
    };
  }, g = e.layers.find((x) => x && x.id === "head_base" && x.visible !== !1), p = e.layers.find((x) => x && x.id === "hair_front" && x.visible !== !1), u = e.layers.find((x) => x && x.id === "hair_back" && x.visible !== !1), m = e.layers.find((x) => x && x.id === "torso" && x.visible !== !1), d = e.layers.find((x) => x && x.id === "headwear" && x.visible !== !1);
  if (g) {
    const x = w(g, M);
    if (_(g) < 20 && l.push("槽位 head_base 有效像素过少，裸脸不完整"), p) {
      const R = w(p, M);
      _(p) < 16 && l.push("槽位 hair_front 像素过少，疑似贴头皮或串槽"), x && R && (R.maxY < x.minY - 1 || R.minY > x.maxY) && l.push("槽位 hair_front 与 head_base 脱节悬空");
    }
    if (u && _(u) > 0 && _(u) < 10 && l.push("槽位 hair_back 仅剩微小残片，疑似被其他槽位吞并"), d && x) {
      const R = w(d, M), T = p ? Math.min(x.minY, ((E = w(p, M)) == null ? void 0 : E.minY) ?? x.minY) : x.minY;
      R && R.maxY < T - 3 && l.push("槽位 headwear 悬空脱离头顶");
    }
    if (m && x) {
      const R = w(m, M);
      R && Math.abs(R.minY - (x.maxY + 1)) > 3 && l.push("槽位 torso 与 head_base 颈部衔接错位");
    }
  }
  {
    const x = e.layers.map((A, $) => ({ L: A, z: typeof A.zIndex == "number" ? A.zIndex : $ * 10 })).filter((A) => A.L && A.L.visible !== !1 && Array.isArray(A.L.grid) && A.L.grid.length), R = (A) => {
      const $ = M.get(A.id), F = /* @__PURE__ */ new Set();
      if (!$) return F;
      const j = Math.round($.mat[4]), ee = Math.round($.mat[5]);
      for (let te = 0; te < A.grid.length; te++) {
        const N = A.grid[te];
        if (N)
          for (let V = 0; V < N.length; V++) {
            const K = N[V];
            K && K !== "." && K !== " " && F.add(`${j + V},${ee + te}`);
          }
      }
      return F;
    }, T = new Map(
      x.map((A) => [A.L.id, R(A.L)])
    );
    ((A, $) => {
      const F = x.find((N) => N.L.id === A);
      if (!F) return;
      const j = T.get(A);
      if (!j || j.size < 16) return;
      let ee = 0;
      for (const N of j) {
        let V = !1;
        for (const K of x) {
          const ne = T.get(K.L.id);
          if (K.z > F.z && ne && ne.has(N)) {
            V = !0;
            break;
          }
        }
        V || ee++;
      }
      const te = ee / j.size;
      te < $ && l.push(
        `槽位 ${A} 被上层遮挡过多（可见率 ${Math.round(te * 100)}%），建议调整位置或拆分至 companion 槽`
      );
    })("acc_back", 0.35);
    const L = T.get("companion");
    if (L && L.size >= 8) {
      const A = T.get("head_base") || /* @__PURE__ */ new Set(), $ = T.get("headwear") || /* @__PURE__ */ new Set();
      let F = 0;
      for (const j of L) (A.has(j) || $.has(j)) && F++;
      F / L.size > 0.35 && l.push(
        `槽位 companion 与头部/头饰重叠过多（重叠率 ${Math.round(F / L.size * 100)}%），建议向侧边挪开`
      );
    }
    if (g && d) {
      const A = w(g, M), $ = w(d, M);
      if (A && $) {
        const F = (A.minX + A.maxX) * 0.5, j = ($.minX + $.maxX) * 0.5;
        Math.abs(j - F) > 7 && l.push(
          `槽位 headwear 质心偏离角色中轴 ${Math.round(Math.abs(j - F))}px，建议微调 dx 贴合 3/4 头顶重心`
        );
      }
    }
  }
  const y = [];
  for (const x of l) {
    const R = x.match(/槽位\s+([a-z_]+)/) || x.match(
      /^(headwear|face_mask|hair_front|hair_back|torso|acc_back|prop_front|companion|accessory)/
    );
    R != null && R[1] && !y.includes(R[1]) && y.push(R[1]), x.includes("对比度偏低") && !y.includes("colors") && y.push("colors");
  }
  const a = Bt(e);
  a.ok || s.push(...a.errors), a.warnings.length && l.push(...a.warnings);
  const S = Math.max(0, 100 - s.length * 40 - l.length * 10), v = s.length ? `错误 ${s.length} · 告警 ${l.length}` : l.length ? `评分 ${S} · 告警 ${l.length} · 自动修复 ${f.length}` : `评分 ${S} · 美学校验通过${f.length ? " (自动修复 " + f.length + ")" : ""}`;
  return { ok: s.length === 0, score: S, errors: s, warnings: l, fixes: f, failedSlots: y, summary: v };
}
function qn(e, n = {}) {
  const t = n && typeof n == "object" ? n : {}, o = Ue(t.ruleProfile), r = String(t.aestheticRuleText || "").trim() || o.aesthetics.map((h, c) => `${c + 1}. ${h}`).join(`
`), s = String(t.isolatedRefText || "").trim(), l = String(t.extraPrompt || "").trim(), f = [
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
`), k = [];
  return s && k.push(
    `【参考图风格与配色线索（仅参考比例层次与色阶密度）】
` + Tn(s).slice(0, 4200)
  ), k.push(
    `【本次角色创作需求】
` + (String(e).trim() || "创作一位具有鲜明发型、服饰层次与辨识度配饰的二头身像素角色。")
  ), l && k.push(`【额外画风/配色补充】
` + l), k.push("请在 unified32 坐标系内一次性输出完整的单个合法 MVU_UNIVERSAL_1D_V3 JSON 对象。"), [
    { role: "system", content: f },
    { role: "user", content: k.join(`

`) }
  ];
}
function Kn(e, n = "") {
  const t = String(e).trim();
  let o = {};
  if (n)
    try {
      o = zt(n).colors || {};
    } catch {
    }
  const r = /男|少年|大叔|硬汉/.test(t), s = t.replace(/[^\u4e00-\u9fa5A-Za-z0-9]/g, "").slice(0, 6) || "中性素体";
  return JSON.stringify({
    schema: "MVU_UNIVERSAL_1D_V3",
    coordSpace: "unified32",
    name: s,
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
function Jn(e, n = null, t = "g") {
  const o = String(e ?? "").trim();
  if (!o || o === "." || o === " ") return ".";
  if (o.length === 1) return o === "m" ? "M" : o;
  const r = o.toLowerCase(), s = Dn[r];
  if (s) return s;
  if (o.startsWith("#") && n && typeof n == "object") {
    const [l, f, k] = Le(o);
    let h = t, c = 1 / 0;
    for (const [i, b] of Object.entries(n)) {
      if (i.length !== 1 || i === ".") continue;
      const _ = typeof b == "string" ? b : b == null ? void 0 : b.hex;
      if (!_) continue;
      const [M, w, g] = Le(_), p = 0.3 * (l - M) ** 2 + 0.59 * (f - w) ** 2 + 0.11 * (k - g) ** 2;
      p < c && (c = p, h = i);
    }
    return h;
  }
  return t;
}
function Qn(e, n, t) {
  if (!Array.isArray(e)) return [];
  const o = t === "hair_front" || t === "hair_back" ? "h" : t === "face_mask" || t === "prop_front" ? "M" : t === "companion" ? "a" : "g";
  return e.map((r) => {
    if (!r || typeof r != "object") return r;
    const s = String(r.op || "").toLowerCase();
    if (r.erase === !0 || s === "cut" || s === "carve") return r;
    const l = r.color != null ? r.color : r.token;
    if (l == null) return r;
    const f = Jn(l, n, o);
    return f === l ? r : Object.assign({}, r, { color: f });
  });
}
function Zn(e, n, t = ".", o = {}) {
  const r = Number(o.defaultW) || n.maxW || 24, s = Number(o.defaultH) || n.maxH || 24, l = o.palette ?? null, f = o.slotKey || "", k = (i, b) => {
    var y;
    const _ = i.filter((a) => {
      var S, v;
      return ((S = a.grid) == null ? void 0 : S.length) && ((v = a.grid[0]) == null ? void 0 : v.length);
    });
    if (!_.length) return { grid: [], offX: 0, offY: 0 };
    if (_.length === 1) {
      const a = _[0];
      if (a) return { grid: a.grid, offX: a.dx || 0, offY: a.dy || 0 };
    }
    let M = 1 / 0, w = 1 / 0, g = -1 / 0, p = -1 / 0;
    for (const a of _) {
      const S = a.grid.length, v = ((y = a.grid[0]) == null ? void 0 : y.length) ?? 0;
      a.dx < M && (M = a.dx), a.dy < w && (w = a.dy), a.dx + v > g && (g = a.dx + v), a.dy + S > p && (p = a.dy + S);
    }
    const u = Math.max(1, g - M), m = Math.max(1, p - w), d = Array.from({ length: m }, () => new Array(u).fill(b));
    for (const a of _)
      for (let S = 0; S < a.grid.length; S++) {
        const v = a.grid[S] ?? "", C = d[S + a.dy - w];
        if (C)
          for (let E = 0; E < v.length; E++) {
            const x = v[E];
            x && x !== b && x !== " " && (C[E + a.dx - M] = x);
          }
      }
    return { grid: d.map((a) => a.join("")), offX: M, offY: w };
  }, h = (i) => {
    if (!i || typeof i != "object") return { grid: [], offX: 0, offY: 0 };
    let b = [];
    if (Array.isArray(i.primitives) && i.primitives.length) {
      const w = Number(i.w) || Number(e.w) || r, g = Number(i.h) || Number(e.h) || s, p = Qn(i.primitives, l, f);
      b = Ze(
        ln(w, g, p, {
          matrix: !1,
          mirrorX: !!i.mirrorX
        })
      );
      const u = p.some(
        (y) => y && (y.color === "." || y.erase === !0 || y.op === "cut" || y.op === "carve")
      ), m = p.some(
        (y) => y && /^(poly|polygon|rotellipse|rotated_ellipse|ellipse|circle)$/i.test(String(y.op || ""))
      ), d = e.rimStyle === "none" || e.blendMode === "add";
      i.cleanup !== !1 && (b = Ze(
        cn(b, {
          fillPinholes: !u,
          removeOrphans: !d,
          pruneSpurs: m && !u && !d
        })
      ));
    }
    const _ = Je(i), M = _.length ? et(_, t, Number(i.w) || 0) : [];
    return b.length && M.length ? k(
      [
        { grid: b, dx: 0, dy: 0 },
        { grid: M, dx: Math.round(Number(i.yDx) || 0), dy: Math.round(Number(i.yDy) || 0) }
      ],
      t
    ) : { grid: b.length ? b : M, offX: 0, offY: 0 };
  };
  if (Array.isArray(e.subShapes) && e.subShapes.length) {
    const i = [], b = h(e);
    b.grid.length && i.push({ grid: b.grid, dx: b.offX, dy: b.offY });
    for (const M of e.subShapes) {
      const w = h(M);
      w.grid.length && i.push({
        grid: w.grid,
        dx: Math.round(Number(M.dx) || 0) + w.offX,
        dy: Math.round(Number(M.dy) || 0) + w.offY
      });
    }
    const _ = k(i, t);
    return {
      grid: Ct(_.grid, t),
      offX: _.offX,
      offY: _.offY
    };
  }
  const c = h(e);
  return { grid: Ct(c.grid, t), offX: c.offX, offY: c.offY };
}
function tt(e) {
  if (!ke(e)) return {};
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
function eo(e) {
  const n = (s) => typeof e[s] == "string" ? e[s] : void 0, t = (s) => typeof e[s] == "number" ? e[s] : void 0, o = (s) => typeof e[s] == "boolean" ? e[s] : void 0, r = (s) => {
    if (!Array.isArray(s)) return;
    const l = [];
    for (const f of s)
      Array.isArray(f) && f.length >= 2 ? l.push([Number(f[0]) || 0, Number(f[1]) || 0]) : ke(f) && l.push({ x: Number(f.x) || 0, y: Number(f.y) || 0 });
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
function We(e) {
  if (typeof e == "string") return e;
  if (Array.isArray(e)) return e.map((n) => String(n ?? ""));
}
function Gt(e) {
  const n = (h) => typeof e[h] == "string" ? e[h] : void 0, t = (h) => typeof e[h] == "number" ? e[h] : void 0, o = (h) => typeof e[h] == "boolean" ? e[h] : void 0, r = n("alignX"), s = n("alignY"), l = e.autoShade, f = e.autoRim, k = {
    id: n("id"),
    name: n("name"),
    anchor: n("anchor"),
    alignX: r === "left" || r === "center" || r === "right" ? r : void 0,
    alignY: s === "top" || s === "center" || s === "bottom" ? s : void 0,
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
    blendMode: typeof e.blendMode == "string" ? kn(e.blendMode) : void 0,
    skipOutline: o("skipOutline"),
    flipX: o("flipX"),
    flipY: o("flipY"),
    mirrorX: o("mirrorX"),
    cleanup: o("cleanup"),
    yRows: We(e.yRows),
    rows: We(e.rows),
    lines: We(e.lines),
    grid: We(e.grid),
    pixels: We(e.pixels),
    colors: ke(e.colors) ? tt(e.colors) : void 0,
    colorsOverride: ke(e.colorsOverride) ? tt(e.colorsOverride) : void 0
  };
  if (Array.isArray(e.primitives)) {
    const h = [];
    for (const c of e.primitives)
      ke(c) && typeof c.op == "string" && h.push(eo(c));
    k.primitives = h;
  }
  if (Array.isArray(e.subShapes)) {
    const h = [];
    for (const c of e.subShapes)
      ke(c) && h.push(Gt(c));
    k.subShapes = h;
  }
  return k;
}
function to(e, n) {
  if (!ke(e)) return null;
  const t = typeof e.slot == "string" ? e.slot : "accessory", o = typeof e.id == "string" ? e.id : `${t}_${n}`, r = e.pivot, s = Array.isArray(r) && r.length >= 2 ? [Number(r[0]), Number(r[1])] : [0.5, 0.5], l = Array.isArray(e.yRows) ? e.yRows.map((k) => String(k ?? "")) : void 0, f = Array.isArray(e.grid) ? e.grid.map((k) => String(k ?? "")) : [];
  return {
    slot: t,
    id: o,
    name: typeof e.name == "string" ? e.name : void 0,
    desc: typeof e.desc == "string" ? e.desc : void 0,
    parentId: typeof e.parentId == "string" ? e.parentId : null,
    attachSocket: typeof e.attachSocket == "string" ? e.attachSocket : null,
    x: Number(e.x) || 0,
    y: Number(e.y) || 0,
    pivot: s,
    zIndex: typeof e.zIndex == "number" ? e.zIndex : n * 10,
    width: Number(e.width) || 0,
    flipX: !!e.flipX,
    flipY: !!e.flipY,
    yRows: l,
    grid: f
  };
}
function mt(e, n, t = {}) {
  const o = Ue(n), r = [];
  let s;
  if (typeof e == "string") {
    const l = e.replace(xt, "").replace(/^```(?:json|javascript|js|text)?\s*/i, "").replace(/\s*```$/i, "").trim();
    if (l.includes("{") && !l.startsWith("@MVU_ISOLATED_REF_V1") && !l.startsWith("=== [SLOT:"))
      s = Mn(l);
    else {
      const f = zt(l);
      s = {
        schema: f.schema,
        ruleId: f.ruleId,
        name: f.name,
        stageW: f.stageW,
        stageH: f.stageH,
        colors: f.colors,
        parts: f.parts
      };
    }
  } else if (ke(e))
    s = e;
  else
    throw new Error("不支持的反编译输入类型");
  if (s.schema === "MVU_ISOLATED_REF_V1" || Array.isArray(s.parts)) {
    const l = Array.isArray(s.parts) ? s.parts : [], f = [];
    for (let u = 0; u < l.length; u++) {
      const m = to(l[u], u);
      m && f.push(m);
    }
    const { palette: k, mvuPalette: h } = Gn(
      tt(s.colors),
      o,
      t
    ), c = new Set(f.map((u) => u.id)), i = {
      head_base: "head",
      headwear: "accessory",
      hair_front: "hair",
      hair_back: "hair",
      torso: "body",
      legs: "leg",
      acc_back: "cape",
      accessory: "accessory"
    }, b = f.map((u, m) => {
      const d = pt(o, u.slot), y = Array.isArray(u.yRows) && u.yRows.length ? et(u.yRows, o.alphabet.empty, u.width || 0) : et(u.grid || [], o.alphabet.empty, u.width || 0), a = u.parentId && c.has(u.parentId) ? u.parentId : null, S = {
        id: u.id || `${u.slot}_${m}`,
        name: u.name || `${d.label}·反编译`,
        boneRole: i[u.slot] || "accessory",
        parentId: a,
        x: Number(u.x) || 0,
        y: Number(u.y) || 0,
        angle: 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: Array.isArray(u.pivot) ? Number(u.pivot[0]) : 0.5,
        pivotY: Array.isArray(u.pivot) ? Number(u.pivot[1]) : 0.5,
        zIndex: typeof u.zIndex == "number" ? u.zIndex : d.zIndex || m * 10,
        flipX: !!u.flipX,
        flipY: !!u.flipY,
        opacity: 1,
        visible: !0,
        locked: !1,
        blendMode: "normal",
        skipOutline: !1,
        grid: y
      };
      return a && u.attachSocket && u.attachSocket !== "root" && !String(u.attachSocket).includes(".") && (S.attachSocket = u.attachSocket), S;
    }), _ = {
      id: "dec_" + Date.now().toString(36),
      name: typeof s.name == "string" && s.name ? s.name : "反编译角色",
      stageW: Number(s.stageW) || 32,
      stageH: Number(s.stageH) || 32,
      outlineMode: "none",
      outlineRatio: 0.2,
      palette: k,
      mvuPalette: h || void 0,
      layers: b
    }, M = sn(_), w = !M.empty && (M.minX < 0 || M.minY < 0 || M.maxX > _.stageW || M.maxY > _.stageH), g = t.autoFit === !0 || w ? St(_, {
      minW: _.stageW,
      minH: _.stageH,
      padX: 2,
      padTop: 2,
      padBottom: 1
    }) : _, p = Pe(g);
    return {
      rig: p,
      schema: "MVU_ISOLATED_REF_V1",
      warnings: r,
      stats: { layerCount: p.layers.length, stageW: p.stageW, stageH: p.stageH }
    };
  }
  if (s.schema === "MVU_CHAR_BLUEPRINT_V6_HYBRID" || s.schema === "MVU_UNIVERSAL_1D_V3" || s.customParts || s.slots) {
    const l = t.rigLib ?? null;
    if (!l || typeof l.buildHumanRig != "function")
      throw new Error("编译 1D 蓝图需要 MVU_CHARACTER_RIG_LIB");
    const f = ke(s.slots) ? s.slots : {}, k = tt(s.colors), h = (u, m) => typeof f[u] == "string" && f[u] ? f[u] : m, c = typeof f.headwear == "string" ? f.headwear : "", i = typeof f.back == "string" ? f.back : "", b = l.buildHumanRig(
      {
        headBase: h("headBase", "female"),
        faceSlot: h("face", "smile"),
        garbSlot: h("body", h("garb", "neutral")),
        hairSlot: "none",
        headSlot: c.startsWith("cpart:") ? c : "none",
        backSlot: i.startsWith("cpart:") ? i : "none",
        handSlot: "none",
        poseState: h("pose", "stand"),
        blushMode: k.blush === "none" ? "none" : "auto"
      },
      null,
      null,
      "NEUTRAL",
      {
        fallbackSilhouette: !1,
        customColors: {
          hair: k.hair,
          eye: k.eye,
          skin: k.skin,
          blush: k.blush,
          garbMain: k.garb || k.garbMain,
          garbTrim: k.trim || k.garbTrim,
          accent: k.accent,
          metal: k.metal
        }
      }
    ), _ = /* @__PURE__ */ new Set(["__proto__", "constructor", "prototype"]), M = String(s.coordSpace || "").toLowerCase() === "unified32", w = ke(s.customParts) ? s.customParts : {}, g = {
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
    for (const [u, m] of Object.entries(w)) {
      if (!u || u.startsWith("_") || _.has(u) || !ke(m))
        continue;
      const d = Gt(m), y = pt(o, u), a = !!(Array.isArray(d.primitives) && d.primitives.length || Array.isArray(d.subShapes) && d.subShapes.some((O) => Array.isArray(O == null ? void 0 : O.primitives) && O.primitives.length)), S = Je(d).length > 0 || !!(Array.isArray(d.subShapes) && d.subShapes.some((O) => Je(O).length > 0));
      if (!a && !S) continue;
      const v = Je(d), C = !d.anchor && !a && v.length >= 20, E = String(d.coordSpace || "").toLowerCase() === "unified32" || M && (a || C), x = Zn(d, y, o.alphabet.empty, {
        defaultW: E ? qe.w : void 0,
        defaultH: E ? qe.h : void 0,
        palette: b.palette,
        slotKey: u
      });
      let R = x.grid;
      if (!R.length) {
        r.push(`槽位 ${u} 像素为空，已跳过`);
        continue;
      }
      let T = 0, I = 0;
      const L = d.ox !== void 0 || d.oy !== void 0 || d.x !== void 0 || d.y !== void 0;
      if (E || !L) {
        const O = Xt(R);
        if (O.empty) continue;
        const re = Ze(O.grid);
        re.length && (R = re, T = O.offsetX, I = O.offsetY);
      }
      R = Hn(R, {
        emptyChar: o.alphabet.empty,
        mode: d.autoShade === !1 ? !1 : d.autoShade === "force" ? "force" : "auto"
      });
      const A = R[0] ? R[0].length : 0, $ = R.length;
      let F, j, ee = null;
      if (E && !L)
        F = qe.ox + x.offX + T + (Number(d.dx) || 0), j = qe.oy + x.offY + I + (Number(d.dy) || 0), ee = String(d.anchor || "").trim().toLowerCase() || "unified32";
      else {
        const O = En(
          u,
          d,
          A,
          $,
          y,
          R,
          o.alphabet.empty
        );
        F = O.oxVal, j = O.oyVal, ee = O.anchorUsed;
      }
      const te = d.coverFace === !0 || d.eyeSafe === !1 || u === "face_mask" || ee === "head_full" || ee === "face_mask", N = Yn(R, u, d, o.alphabet.empty);
      if (N.padShift > 0 && (R = N.grid, F -= N.padShift, j -= N.padShift), !te && (u === "hair_front" || u === "headwear") && (R = R.map((O, re) => {
        const ie = j + re;
        if (ie < 37 || ie > 38) return O;
        const ce = O.split("");
        for (let fe = 0; fe < ce.length; fe++) {
          const he = F + fe;
          (he >= 33 && he <= 35 || he >= 41 && he <= 42) && (ce[fe] = o.alphabet.empty);
        }
        return ce.join("");
      })), u === "torso") {
        const O = b.layers.find((ie) => ie.id === "torso"), re = {
          origin70: { x: -F, y: -j },
          neck: { x: 38 - F, y: 42 - j },
          back: { x: 38 - F, y: 46 - j }
        };
        O ? (O.name = d.name || y.label + "·1D", O.grid = R, O.sockets = re, d.blendMode && (O.blendMode = d.blendMode), d.skipOutline !== void 0 && (O.skipOutline = !!d.skipOutline), d.rimStyle && (O.rimStyle = String(d.rimStyle))) : b.layers.push({
          id: "torso",
          name: d.name || y.label + "·1D",
          boneRole: "body",
          parentId: null,
          x: 0,
          y: 0,
          angle: 0,
          scaleX: 1,
          scaleY: 1,
          pivotX: 0,
          pivotY: 0,
          zIndex: typeof d.zIndex == "number" ? d.zIndex : y.zIndex || 20,
          sockets: re,
          blendMode: d.blendMode || "normal",
          skipOutline: !!d.skipOutline,
          rimStyle: d.rimStyle ? String(d.rimStyle) : void 0,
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
      ])).has(u) && (b.layers = b.layers.filter((O) => O.id !== u));
      const K = String(d.socket || y.socket || "torso.origin70"), ne = K.includes(".") ? K.split(".") : ["torso", K], P = ne[0] ?? "torso", B = ne[1] ?? "", q = P !== "root" && b.layers.some((O) => O.id === P), Q = {
        id: d.id || u,
        name: d.name || y.label + "·1D编译",
        boneRole: g[u] || "accessory",
        parentId: q ? P : null,
        x: F,
        y: j,
        angle: Number(d.angle) || 0,
        scaleX: 1,
        scaleY: 1,
        pivotX: 0,
        pivotY: 0,
        zIndex: typeof d.zIndex == "number" ? d.zIndex : y.zIndex || 45,
        blendMode: d.blendMode || "normal",
        skipOutline: !!(d.skipOutline || N.style === "none"),
        rimStyle: N.style,
        coverFace: te,
        flipX: !!d.flipX,
        flipY: !!d.flipY,
        opacity: 1,
        visible: !0,
        locked: !1,
        grid: R
      };
      q && B && B !== "root" && (Q.attachSocket = B), u === "head_base" && (Q.sockets = { origin70: { x: -F, y: -j } });
      const Z = d.colors ?? d.colorsOverride ?? null;
      if (Z) {
        const O = {}, re = (ie, ce) => {
          if (!ie || typeof ie != "string" || !ie.startsWith("#")) return;
          const fe = Qe(ie, { hueShiftHi: 10, hueShiftLo: 15 });
          O[ce[0]] = fe.hi, O[ce[1]] = fe.mid, O[ce[2]] = fe.dark, O[ce[3]] = fe.selout;
        };
        if (re(Z.hair, ["H", "h", "d", "u"]), re(Z.garb || Z.garbMain, ["G", "g", "c", "b"]), re(Z.trim || Z.garbTrim, ["T", "t", "r", "x"]), re(Z.metal, ["S", "M", "D", "O"]), re(Z.accent, ["A", "a", "v", "z"]), Z.eye && typeof Z.eye == "string" && Z.eye.startsWith("#")) {
          const ie = Qe(Z.eye);
          O.e = ie.mid, O.q = ie.dark;
        }
        Object.keys(O).length > 0 && (Q.paletteOverride = O);
      }
      b.layers.push(Q);
    }
    b.name = typeof s.name == "string" && s.name ? s.name : b.name, b.id = "v6h_" + Date.now().toString(36), b.layers.sort((u, m) => (u.zIndex || 0) - (m.zIndex || 0)), Xn(b, o.alphabet.empty), b.layers.sort((u, m) => (u.zIndex || 0) - (m.zIndex || 0)), s.enableAO !== !1 && Bn(b, o.alphabet.empty);
    const p = Pe(
      St(b, { minW: 32, minH: 32, padX: 2, padTop: 2, padBottom: 2 })
    );
    return {
      rig: p,
      schema: "MVU_CHAR_BLUEPRINT_V6_HYBRID",
      warnings: r,
      stats: { layerCount: p.layers.length, stageW: p.stageW, stageH: p.stageH }
    };
  }
  throw new Error("未识别的反编译格式：需为 MVU_ISOLATED_REF_V1 或 MVU_CHAR_BLUEPRINT_V6_HYBRID");
}
const wt = ["female", "universal", "male"], vt = [
  "smile",
  "determined",
  "cold",
  "glow",
  "scarred",
  "visor_scan"
], Tt = ["neutral"], no = ["none"], It = ["none"], oo = ["none"], Ut = ["stand", "float", "downed"];
function qt(e) {
  let n = 2166136261;
  const t = String(e || "");
  for (let o = 0; o < t.length; o++)
    n ^= t.charCodeAt(o), n = Math.imul(n, 16777619) >>> 0;
  return n.toString(36);
}
function Ie(e) {
  return typeof e == "string" && e.length > 0 ? e : null;
}
function $e(e, n, t) {
  return typeof e == "string" && (n.includes(e) || e.startsWith("cpart:")) ? e : t;
}
function ro(e) {
  return e === "stand" || e === "float" || e === "downed" ? e : "stand";
}
function ao(e, n = "") {
  const t = Ee(e), o = (t.name + " " + n + " " + (t.archetype || "")).toLowerCase(), r = /反派|魔王|暗夜|刺客|硬汉|冷峻|冷酷|villain|boss/.test(o), s = /男|少年|大叔|铁拳|male/.test(o);
  return t.slots.hand = "none", s && !e.slots.headBase && (t.slots.headBase = "male"), (r || t.slots.headBase === "male") && t.colors && !t.colors.blush && (t.colors.blush = "none"), t;
}
function Kt(e) {
  const n = ke(e) ? e : {}, t = ke(n.slots) ? n.slots : ke(n.parts) ? n.parts : {}, o = ke(n.colors) ? n.colors : {}, r = t.headwear !== void 0 ? t.headwear : t.head, s = t.body || t.garb || t.torso;
  return {
    schema: "MVU_CHAR_BLUEPRINT_V7_PURE",
    name: String(n.name || "未命名角色").trim(),
    archetype: String(n.archetype || "").trim(),
    slots: {
      headBase: $e(t.headBase, wt, "female"),
      face: $e(t.face, vt, "smile"),
      body: $e(s, Tt, "neutral"),
      garb: $e(s, Tt, "neutral"),
      hair: $e(t.hair, no, "none"),
      headwear: $e(r, It, "none"),
      head: $e(r, It, "none"),
      back: $e(t.back, oo, "none"),
      hand: "none",
      pose: ro(t.pose)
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
    customParts: ke(n.customParts) ? n.customParts : null
  };
}
function st(e) {
  const n = Kt(e);
  return "bp_" + qt(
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
function so(e, n, t = {}) {
  const o = ao(Kt(e), t.roleContext || ""), r = t.rigLib ?? null;
  if (o.customParts && Object.keys(o.customParts).length > 0 && t.semanticCodec && typeof t.semanticCodec.decompileIsolatedTextToRig == "function")
    return {
      rig: t.semanticCodec.decompileIsolatedTextToRig(o, null, { rigLib: r }).rig,
      blueprint: o,
      signature: st(o),
      recolorStats: { customParts: Object.keys(o.customParts).length }
    };
  if (!r || typeof r.buildHumanRig != "function")
    throw new Error("MVU_CHAR_COMPILER requires an injected rigLib with buildHumanRig");
  const s = t.palette ?? ft.octopath_hd2d;
  if (!s)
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
    s,
    s.GOLD,
    "NEUTRAL",
    { customColors: o.colors }
  );
  l.name = o.name, l.id = "bp_" + qt(o.name + "_" + st(o));
  const f = Object.values(o.colors).filter((k) => k !== null && k.length > 0).length;
  return {
    rig: l,
    blueprint: o,
    signature: st(o),
    recolorStats: { procedural: f }
  };
}
const Fe = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
function Jt(e, n, t) {
  const o = (r) => Ae(Math.round(r), 0, 255).toString(16).padStart(2, "0");
  return `#${o(e)}${o(n)}${o(t)}`;
}
function Ve(e, n, t, o, r, s) {
  const l = e - o, f = n - r, k = t - s;
  return 0.3 * l * l + 0.59 * f * f + 0.11 * k * k;
}
function io(e, n, t, o = "auto", r = 34) {
  const s = n * t, l = new Uint8Array(s);
  let f = 0;
  for (let p = 0; p < s; p++)
    (e[p * 4 + 3] ?? 0) >= 128 ? l[p] = 1 : f++;
  if (o === "none")
    return l.fill(1), l;
  if (o === "alpha" || o === "auto" && f > s * 0.05)
    return l;
  const h = [0, n - 1, (t - 1) * n, (t - 1) * n + (n - 1)].map((p) => [
    e[p * 4] ?? 0,
    e[p * 4 + 1] ?? 0,
    e[p * 4 + 2] ?? 0
  ]), c = r * r * 0.9, i = new Uint8Array(s), b = new Int32Array(s);
  let _ = 0, M = 0;
  const w = (p) => {
    const u = e[p * 4] ?? 0, m = e[p * 4 + 1] ?? 0, d = e[p * 4 + 2] ?? 0;
    for (let y = 0; y < h.length; y++) {
      const a = h[y];
      if (a && Ve(u, m, d, a[0], a[1], a[2]) <= c) return !0;
    }
    return !1;
  }, g = (p, u) => {
    const m = u * n + p;
    i[m] || !l[m] || w(m) && (i[m] = 1, l[m] = 0, b[M++] = m);
  };
  for (let p = 0; p < n; p++)
    g(p, 0), g(p, t - 1);
  for (let p = 1; p < t - 1; p++)
    g(0, p), g(n - 1, p);
  for (; _ < M; ) {
    const p = b[_++] ?? 0, u = p % n, m = (p - u) / n;
    u > 0 && g(u - 1, m), u + 1 < n && g(u + 1, m), m > 0 && g(u, m - 1), m + 1 < t && g(u, m + 1);
  }
  return l;
}
function lo(e, n = 16) {
  if (!e.length) return [];
  const t = Ae(Math.round(n || 16), 4, Fe.length), o = /* @__PURE__ */ new Map();
  for (let f = 0; f < e.length; f++) {
    const k = e[f];
    if (!k) continue;
    const h = k[0] >> 3 << 10 | k[1] >> 3 << 5 | k[2] >> 3;
    let c = o.get(h);
    c || (c = { r: 0, g: 0, b: 0, count: 0 }, o.set(h, c)), c.r += k[0], c.g += k[1], c.b += k[2], c.count++;
  }
  const r = Array.from(o.values()).map((f) => [
    f.r / f.count,
    f.g / f.count,
    f.b / f.count,
    f.count
  ]);
  if (r.sort((f, k) => k[3] - f[3]), r.length <= t)
    return r.map((f) => [Math.round(f[0]), Math.round(f[1]), Math.round(f[2])]);
  const s = r[0];
  if (!s) return [];
  const l = [
    [s[0], s[1], s[2]]
  ];
  for (; l.length < t; ) {
    let f = -1, k = -1;
    for (let c = 0; c < r.length; c++) {
      const i = r[c];
      if (!i) continue;
      let b = 1 / 0;
      for (let M = 0; M < l.length; M++) {
        const w = l[M];
        if (!w) continue;
        const g = Ve(i[0], i[1], i[2], w[0], w[1], w[2]);
        g < b && (b = g);
      }
      const _ = b * Math.sqrt(i[3]);
      _ > k && (k = _, f = c);
    }
    if (f < 0) break;
    const h = r[f];
    if (!h) break;
    l.push([h[0], h[1], h[2]]);
  }
  for (let f = 0; f < 6; f++) {
    const k = l.map(() => [0, 0, 0, 0]);
    for (let h = 0; h < r.length; h++) {
      const c = r[h];
      if (!c) continue;
      let i = 0, b = 1 / 0;
      for (let M = 0; M < l.length; M++) {
        const w = l[M];
        if (!w) continue;
        const g = Ve(c[0], c[1], c[2], w[0], w[1], w[2]);
        g < b && (b = g, i = M);
      }
      const _ = k[i];
      _ && (_[0] += c[0] * c[3], _[1] += c[1] * c[3], _[2] += c[2] * c[3], _[3] += c[3]);
    }
    for (let h = 0; h < l.length; h++) {
      const c = k[h], i = l[h];
      c && i && c[3] > 0 && (i[0] = c[0] / c[3], i[1] = c[1] / c[3], i[2] = c[2] / c[3]);
    }
  }
  return l.map((f) => [Math.round(f[0]), Math.round(f[1]), Math.round(f[2])]);
}
function co(e) {
  const n = {};
  for (const [t, o] of Object.entries(e)) {
    const [r, s, l] = Le(o.hex), f = Math.max(r, s, l), k = Math.min(r, s, l), h = f > 0 ? (f - k) / f : 0, c = (0.299 * r + 0.587 * s + 0.114 * l) / 255;
    if (h > 0.36)
      r > s + 40 && r > l + 40 ? n[t] = c > 0.45 ? "#d93848" : "#7a1c28" : l > r + 35 ? n[t] = c > 0.5 ? "#3ab4d6" : "#174e66" : n[t] = c > 0.55 ? "#e0aa45" : "#734c18";
    else {
      const i = Ae(Math.round(c * 225 + 16), 16, 238);
      n[t] = Jt(i, i, Ae(i + 4, 0, 245));
    }
  }
  return n;
}
function it(e, n, t) {
  let o = 1 / 0, r = -1, s = 1 / 0, l = -1;
  for (let k = n; k < t; k++) {
    const h = e[k];
    if (h)
      for (let c = 0; c < h.length; c++)
        h[c] !== "." && (c < o && (o = c), c > r && (r = c), k < s && (s = k), k > l && (l = k));
  }
  if (r < o || l < s) return null;
  const f = [];
  for (let k = s; k <= l; k++) {
    const h = e[k] ?? "";
    f.push(h.slice(o, r + 1));
  }
  return { grid: f, worldX: o, worldY: s };
}
function fo(e, n, t, o, r, s, l, f, k = {}) {
  const h = s - r + 1, c = f - l + 1, i = Array.isArray(k.scales) && k.scales.length ? k.scales : [2, 3, 4, 5, 6, 8], b = typeof k.minScore == "number" ? k.minScore : 0.93, _ = 324;
  let M = null;
  for (let w = 0; w < i.length; w++) {
    const g = i[w] ?? 0;
    if (g < 2 || h < g * 8 || c < g * 8) continue;
    const p = Math.ceil(h / g), u = Math.ceil(c / g);
    if (p > 96 || u > 96) continue;
    let m = { px: 0, py: 0, score: -1 };
    for (let d = 0; d < g; d++)
      for (let y = 0; y < g; y++) {
        let a = 0, S = 0;
        const v = l - d, C = r - y;
        for (let x = v; x <= f; x += g)
          for (let R = C; R <= s; R += g) {
            let T = !1;
            for (let te = 0; te < g && !T; te++) {
              const N = x + te;
              if (N < l || N > f) continue;
              const V = N * t;
              for (let K = 0; K < g; K++) {
                const ne = R + K;
                if (ne >= r && ne <= s && n[V + ne]) {
                  T = !0;
                  break;
                }
              }
            }
            if (!T) continue;
            const I = Ae(x + (g >> 1), l, f), L = Ae(R + (g >> 1), r, s), A = I * t + L, $ = n[A] ? 1 : 0, F = e[A * 4] ?? 0, j = e[A * 4 + 1] ?? 0, ee = e[A * 4 + 2] ?? 0;
            for (let te = 0; te < g; te++) {
              const N = x + te;
              if (N < 0 || N >= o) continue;
              const V = N * t;
              for (let K = 0; K < g; K++) {
                const ne = R + K;
                if (ne < 0 || ne >= t) continue;
                a++;
                const P = V + ne;
                (n[P] ? 1 : 0) === $ && (!$ || Ve(
                  e[P * 4] ?? 0,
                  e[P * 4 + 1] ?? 0,
                  e[P * 4 + 2] ?? 0,
                  F,
                  j,
                  ee
                ) <= _) && S++;
              }
            }
          }
        const E = a > 0 ? S / a : 0;
        E > m.score && (m = { px: y, py: d, score: E });
      }
    m.score >= b && (!M || g > M.scale) && (M = {
      scale: g,
      phaseX: m.px,
      phaseY: m.py,
      score: Number(m.score.toFixed(4)),
      logicalW: Math.ceil((h + m.px) / g),
      logicalH: Math.ceil((c + m.py) / g)
    });
  }
  return M;
}
function uo(e, n, t, o, r, s) {
  var P, B, q, Q, Z, O, re, ie, ce, fe, he, ve, ge, be, Se;
  if (!s || typeof s.analyzeRigSpatialSemantics != "function") return null;
  const l = Pe({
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
  }), f = s.analyzeRigSpatialSemantics(l);
  if (!(f != null && f.faceBox)) return null;
  const k = [];
  for (let H = 0; H < t; H++) {
    const G = e[H] ?? "";
    for (let Y = 0; Y < t; Y++) {
      const U = G[Y];
      if (!U || U === ".") continue;
      const J = (P = n[U]) == null ? void 0 : P.hex;
      if (!J) continue;
      const D = f.assigned.get(J.toLowerCase());
      D && (D.channel === "blush" || D.channel === "lip" || D.channel === "eye") && k.push([Y, H]);
    }
  }
  let h = f.faceBox.minX, c = f.faceBox.maxX, i = f.faceBox.minY, b = f.faceBox.maxY;
  if (k.length >= 2) {
    const H = k.map((J) => J[0]).sort((J, D) => J - D), G = k.map((J) => J[1]).sort((J, D) => J - D), Y = H[Math.floor(H.length * 0.5)] ?? h, U = G[Math.floor(G.length * 0.5)] ?? i;
    h = Math.max(h, Y - 5), c = Math.min(c, Y + 5), i = Math.max(i, U - 4), b = Math.min(b, U + 3);
  }
  b - i > 9 && (i = b - 8);
  const _ = Math.max(6, c - h + 1), M = Math.max(5, b - i + 1), w = Ae(Math.round(b) + 1, o + 6, o + r - 3), g = Math.round(h) - 2, p = Math.round(c) + 2, u = Array.from(
    { length: t },
    () => new Array(t).fill("")
  ), m = Array.from({ length: t }, () => new Uint8Array(t)), d = (H, G) => {
    var J, D;
    const Y = (J = e[G]) == null ? void 0 : J[H];
    if (!Y || Y === ".") return null;
    const U = (D = n[Y]) == null ? void 0 : D.hex;
    return U ? f.assigned.get(U.toLowerCase()) ?? null : null;
  }, y = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1]
  ], a = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1]
  ], S = (H, G) => {
    const Y = Math.abs(H - G) % 360;
    return Y > 180 ? 360 - Y : Y;
  }, v = (B = f.colors) != null && B.hair ? f.colors.hair : "#774444", [C, E, x] = Le(v), [R, T] = je(C, E, x);
  for (let H = 0; H < t; H++) {
    const G = u[H];
    if (G)
      for (let Y = 0; Y < t; Y++) {
        const U = d(Y, H);
        if (!U) continue;
        const J = U.channel;
        Y >= h - 1 && Y <= c + 1 && H >= i - 1 && H <= b && (J === "skin" || J === "blush" || J === "lip" || J === "eye") && (G[Y] = "head_base");
      }
  }
  for (let H = Math.max(0, Math.floor(i) - 1); H <= Math.min(t - 1, Math.ceil(b)); H++) {
    const G = u[H];
    if (G)
      for (let Y = Math.max(0, Math.floor(h) - 1); Y <= Math.min(t - 1, Math.ceil(c) + 1); Y++) {
        if (G[Y]) continue;
        const U = d(Y, H);
        if (U && (U.channel === "highlight" || U.channel === "metal" && U.l >= 0.72) && H >= i && H <= b - 1) {
          let J = 0;
          for (const [D, W] of y) {
            const z = Y + D, X = H + W;
            z >= 0 && z < t && X >= 0 && X < t && ((q = u[X]) == null ? void 0 : q[z]) === "head_base" && J++;
          }
          J >= 1 && (G[Y] = "head_base");
        }
      }
  }
  const I = Array.from({ length: t }, () => new Uint8Array(t)), L = [], A = (H, G) => {
    var U;
    if (H < 0 || H >= t || G < 0 || G >= t || (U = u[G]) != null && U[H]) return !1;
    const Y = d(H, G);
    return Y ? Y.channel === "hair" || (Y.channel === "trim" || Y.channel === "accent") && Y.s >= 0.16 && Y.l >= 0.2 && Y.l <= 0.9 && H >= h - 5 && H <= c + 5 && G >= i - 7 && G <= w + 9 && T >= 0.12 && S(Y.h, R) <= 34 : !1;
  };
  for (let H = Math.max(0, Math.floor(i) - 3); H <= Math.min(t - 1, Math.ceil(b) + 2); H++) {
    const G = I[H];
    if (G)
      for (let Y = Math.max(0, Math.floor(h) - 3); Y <= Math.min(t - 1, Math.ceil(c) + 3); Y++)
        !G[Y] && A(Y, H) && (G[Y] = 1, L.push([Y, H]));
  }
  for (; L.length > 0; ) {
    const H = L.pop();
    if (!H) break;
    const [G, Y] = H, U = u[Y];
    U && (U[G] = Y <= b + 1 ? "hair_front" : "hair_back");
    for (const [J, D] of y) {
      const W = G + J, z = Y + D;
      if (!(W < 0 || W >= t || z < 0 || z >= t || (Q = I[z]) != null && Q[W]) && !(W < h - 8 || W > c + 8 || z < i - 8) && A(W, z)) {
        const X = I[z];
        X && (X[W] = 1), L.push([W, z]);
      }
    }
  }
  for (let H = 0; H < t; H++) {
    const G = u[H], Y = m[H];
    if (!(!G || !Y))
      for (let U = 0; U < t; U++) {
        if (G[U]) continue;
        const J = d(U, H);
        if (!J) continue;
        J.channel === "outline" ? G[U] = "__outline__" : H >= w && U >= g && U <= p ? G[U] = "torso" : Y[U] = 1;
      }
  }
  const $ = Array.from({ length: t }, () => new Uint8Array(t));
  for (let H = 0; H < t; H++)
    for (let G = 0; G < t; G++) {
      if (!((Z = m[H]) != null && Z[G]) || (O = $[H]) != null && O[G]) continue;
      const Y = [], U = [[G, H]], J = $[H];
      J && (J[G] = 1);
      let D = G, W = G, z = H, X = H, oe = 0, se = 0;
      for (; U.length > 0; ) {
        const xe = U.pop();
        if (!xe) break;
        const [_e, de] = xe;
        Y.push([_e, de]), _e < D && (D = _e), _e > W && (W = _e), de < z && (z = de), de > X && (X = de), de >= w + 2 && oe++, (_e < h - 8 || _e > c + 8) && se++;
        for (const [Re, Oe] of a) {
          const pe = _e + Re, le = de + Oe;
          if (pe >= 0 && pe < t && le >= 0 && le < t && ((re = m[le]) != null && re[pe]) && !((ie = $[le]) != null && ie[pe])) {
            const Te = $[le];
            Te && (Te[pe] = 1), U.push([pe, le]);
          }
        }
      }
      const ae = W - D + 1, ue = X - z + 1, we = !(X <= w + 1 && ue <= M * 2.2) && (ae > _ * 2.1 || se >= 6) || ue > M * 2.3 || oe >= 4 && z >= w - 2, Me = z >= w && (W < g || D > p), Ce = we || Me ? "acc_back" : "headwear";
      for (const [xe, _e] of Y) {
        const de = u[_e];
        de && (de[xe] = Ce);
      }
    }
  {
    const H = Array.from({ length: t }, () => new Uint8Array(t));
    for (let G = 0; G < t; G++)
      for (let Y = 0; Y < t; Y++) {
        const U = ((ce = u[G]) == null ? void 0 : ce[Y]) ?? "";
        if (!U || U === "__outline__" || U === "head_base" || (fe = H[G]) != null && fe[Y]) continue;
        const J = [], D = [[Y, G]], W = H[G];
        for (W && (W[Y] = 1); D.length > 0; ) {
          const z = D.pop();
          if (!z) break;
          const [X, oe] = z;
          J.push([X, oe]);
          for (const [se, ae] of a) {
            const ue = X + se, ye = oe + ae;
            if (ue >= 0 && ue < t && ye >= 0 && ye < t && ((he = u[ye]) == null ? void 0 : he[ue]) === U && !((ve = H[ye]) != null && ve[ue])) {
              const we = H[ye];
              we && (we[ue] = 1), D.push([ue, ye]);
            }
          }
        }
        if (J.length <= 4) {
          const z = {};
          let X = "", oe = 0;
          for (const [se, ae] of J)
            for (const [ue, ye] of y) {
              const we = se + ue, Me = ae + ye;
              if (we < 0 || we >= t || Me < 0 || Me >= t) continue;
              const Ce = ((ge = u[Me]) == null ? void 0 : ge[we]) ?? "";
              if (Ce && Ce !== U && Ce !== "__outline__") {
                const xe = (z[Ce] ?? 0) + 1;
                z[Ce] = xe, xe > oe && (oe = xe, X = Ce);
              }
            }
          if (X && oe >= 2)
            for (const [se, ae] of J) {
              const ue = u[ae];
              ue && (ue[se] = X);
            }
        }
      }
  }
  for (let H = 0; H < 4; H++) {
    let G = 0;
    const Y = [];
    for (let U = 0; U < t; U++)
      for (let J = 0; J < t; J++) {
        if (((be = u[U]) == null ? void 0 : be[J]) !== "__outline__") continue;
        const D = U >= w + 4 && J >= g && J <= p, W = {};
        let z = "", X = 0;
        for (const [oe, se] of y) {
          const ae = J + oe, ue = U + se;
          if (ae < 0 || ae >= t || ue < 0 || ue >= t) continue;
          const ye = ((Se = u[ue]) == null ? void 0 : Se[ae]) ?? "";
          if (!ye || ye === "__outline__") continue;
          const we = D && ye === "torso" ? 3 : 1, Me = (W[ye] ?? 0) + we;
          W[ye] = Me, Me > X && (X = Me, z = ye);
        }
        z && (Y.push([J, U, z]), G++);
      }
    for (const [U, J, D] of Y) {
      const W = u[J];
      W && (W[U] = D);
    }
    if (!G) break;
  }
  for (let H = 0; H < t; H++) {
    const G = u[H];
    if (G)
      for (let Y = 0; Y < t; Y++)
        G[Y] === "__outline__" && (G[Y] = H >= w ? Y >= g && Y <= p ? "torso" : "acc_back" : "headwear");
  }
  const F = (H) => {
    var W, z;
    let G = t, Y = -1, U = t, J = -1;
    for (let X = 0; X < t; X++)
      for (let oe = 0; oe < t; oe++)
        ((W = u[X]) == null ? void 0 : W[oe]) === H && (oe < G && (G = oe), oe > Y && (Y = oe), X < U && (U = X), X > J && (J = X));
    if (Y < G || J < U) return null;
    const D = [];
    for (let X = U; X <= J; X++) {
      let oe = "";
      const se = e[X] ?? "";
      for (let ae = G; ae <= Y; ae++)
        oe += ((z = u[X]) == null ? void 0 : z[ae]) === H ? se[ae] ?? "." : ".";
      D.push(oe);
    }
    return { grid: D, worldX: G, worldY: U };
  }, j = F("torso"), ee = F("head_base"), te = F("hair_back"), N = F("hair_front"), V = F("headwear"), K = F("acc_back");
  if (!j || !ee) return null;
  const ne = [];
  return ne.push({
    id: "torso",
    name: "躯干服饰·语义拆层",
    boneRole: "body",
    parentId: null,
    zIndex: 20,
    x: j.worldX,
    y: j.worldY,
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
    grid: j.grid
  }), K && ne.push({
    id: "acc_back",
    name: "大破形背饰·语义拆层",
    boneRole: "cape",
    parentId: "torso",
    zIndex: 10,
    x: K.worldX - j.worldX,
    y: K.worldY - j.worldY,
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
  }), ne.push({
    id: "head_base",
    name: "裸脸素体·语义拆层",
    boneRole: "head",
    parentId: "torso",
    zIndex: 30,
    x: ee.worldX - j.worldX,
    y: ee.worldY - j.worldY,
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
    grid: ee.grid
  }), te && ne.push({
    id: "hair_back",
    name: "独立后发·语义拆层",
    boneRole: "hair",
    parentId: "head_base",
    zIndex: 15,
    x: te.worldX - ee.worldX,
    y: te.worldY - ee.worldY,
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
  }), N && ne.push({
    id: "hair_front",
    name: "独立前发·语义拆层",
    boneRole: "hair",
    parentId: "head_base",
    zIndex: 40,
    x: N.worldX - ee.worldX,
    y: N.worldY - ee.worldY,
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
  }), V && ne.push({
    id: "headwear",
    name: "独立发饰·语义拆层",
    boneRole: "accessory",
    parentId: "head_base",
    zIndex: 45,
    x: V.worldX - ee.worldX,
    y: V.worldY - ee.worldY,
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
    grid: V.grid
  }), ne.sort((H, G) => (H.zIndex ?? 0) - (G.zIndex ?? 0)), ne;
}
function ho(e, n, t, o = {}) {
  if (!e || n <= 0 || t <= 0) throw new Error("无效的图像像素数据");
  const r = o.gridSize === "auto" || o.gridSize === void 0 || o.gridSize === null, s = o.maxColors === "auto" || o.maxColors === void 0 || o.maxColors === null, l = r ? 32 : Ae(Math.round(Number(o.gridSize) || 32), 16, 96), f = s ? 48 : Ae(Math.round(Number(o.maxColors) || 16), 4, Fe.length), k = o.bgMode || "auto", h = Ae(Math.round(o.bgTolerance || 34), 8, 80), c = o.splitMode || "semantic_cq", i = o.outlineMode || "none", b = String(o.name || "手机转图角色").trim(), _ = o.now ?? (() => Date.now()), M = io(e, n, t, k, h);
  let w = n, g = -1, p = t, u = -1;
  for (let N = 0; N < t; N++) {
    const V = N * n;
    for (let K = 0; K < n; K++)
      M[V + K] && (K < w && (w = K), K > g && (g = K), N < p && (p = N), N > u && (u = N));
  }
  if (g < w || u < p)
    throw new Error("去背后主体为空，请调低去背容差或切换为「保留底色」");
  const m = g - w + 1, d = u - p + 1, y = o.pixelSnap !== !1 ? fo(e, M, n, t, w, g, p, u) : null;
  let a, S, v, C, E, x, R, T;
  if (y && r) {
    x = `integer_${y.scale}x_mode`;
    const N = y.scale, V = w - y.phaseX, K = p - y.phaseY;
    S = y.logicalW, v = y.logicalH, a = Math.max(32, Math.min(96, Math.max(S + 4, v + 3))), C = Math.floor((a - S) / 2), E = Math.max(1, a - v - 1), R = new Array(a * a).fill(null), T = [];
    for (let ne = 0; ne < v; ne++) {
      const P = K + ne * N;
      for (let B = 0; B < S; B++) {
        const q = V + B * N, Q = /* @__PURE__ */ new Map();
        let Z = 0, O = 0, re = 0, ie = null;
        for (let ce = 0; ce < N; ce++) {
          const fe = P + ce;
          if (fe < 0 || fe >= t) continue;
          const he = fe * n;
          for (let ve = 0; ve < N; ve++) {
            const ge = q + ve;
            if (ge < 0 || ge >= n || (O++, !M[he + ge])) continue;
            Z++;
            const be = (he + ge) * 4, Se = e[be] ?? 0, H = e[be + 1] ?? 0, G = e[be + 2] ?? 0, Y = Se << 16 | H << 8 | G, U = (Q.get(Y) ?? 0) + 1;
            Q.set(Y, U), U > re && (re = U, ie = [Se, H, G]);
          }
        }
        Z > 0 && Z >= O * 0.5 && ie && (R[(E + ne) * a + (C + B)] = ie, T.push(ie));
      }
    }
  } else {
    x = "area_average", a = l;
    const V = a - 2 * 2, K = Math.min(V / m, V / d);
    S = Math.max(4, Math.round(m * K)), v = Math.max(4, Math.round(d * K)), C = Math.floor((a - S) / 2), E = Math.max(1, a - v - 1), R = new Array(a * a).fill(null), T = [];
    for (let ne = 0; ne < v; ne++) {
      const P = p + Math.floor(ne * d / v), B = Math.max(P + 1, p + Math.floor((ne + 1) * d / v));
      for (let q = 0; q < S; q++) {
        const Q = w + Math.floor(q * m / S), Z = Math.max(Q + 1, w + Math.floor((q + 1) * m / S));
        let O = 0, re = 0, ie = 0, ce = 0, fe = 0;
        for (let he = P; he < B && he <= u; he++) {
          const ve = he * n;
          for (let ge = Q; ge < Z && ge <= g; ge++)
            if (fe++, M[ve + ge]) {
              const be = (ve + ge) * 4;
              O += e[be] ?? 0, re += e[be + 1] ?? 0, ie += e[be + 2] ?? 0, ce++;
            }
        }
        if (ce > 0 && ce >= fe * 0.35) {
          const he = [Math.round(O / ce), Math.round(re / ce), Math.round(ie / ce)];
          R[(E + ne) * a + (C + q)] = he, T.push(he);
        }
      }
    }
  }
  if (!T.length) throw new Error("下采样后未检测到有效像素");
  const I = /* @__PURE__ */ new Map();
  for (let N = 0; N < T.length; N++) {
    const V = T[N];
    if (!V) continue;
    const K = V[0] << 16 | V[1] << 8 | V[2];
    I.has(K) || I.set(K, V);
  }
  const L = !!(y && s && I.size <= Fe.length), A = L ? Array.from(I.values()) : lo(T, f), $ = {};
  for (let N = 0; N < A.length; N++) {
    const V = Fe[N], K = A[N];
    if (!V || !K) continue;
    const ne = Jt(K[0], K[1], K[2]);
    $[V] = { hex: ne, name: `量化色 ${ne}`, group: "手机转图色阶" };
  }
  const F = [];
  for (let N = 0; N < a; N++) {
    let V = "";
    for (let K = 0; K < a; K++) {
      const ne = R[N * a + K];
      if (!ne) {
        V += ".";
        continue;
      }
      let P = 0, B = 1 / 0;
      for (let q = 0; q < A.length; q++) {
        const Q = A[q];
        if (!Q) continue;
        const Z = Ve(ne[0], ne[1], ne[2], Q[0], Q[1], Q[2]);
        Z < B && (B = Z, P = q);
      }
      V += Fe[P] ?? ".";
    }
    F.push(V);
  }
  const j = [];
  if (c === "semantic_cq" && v >= 14) {
    const N = uo(F, $, a, E, v, o.codec);
    if (N && N.length >= 2)
      for (const V of N) j.push(V);
  }
  if (!j.length && (c === "skeletal_3" || c === "semantic_cq") && v >= 12) {
    const V = dn({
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
      grid: F
    }, { minPixels: 2 });
    let K = F;
    const ne = [];
    if (V.length > 1) {
      const H = (Y) => Y.map(
        (U) => typeof U == "string" ? U : U.map((J) => J && J !== "." ? J : ".").join("")
      ), G = V[0];
      if (G) {
        const Y = Array.from(
          { length: a },
          () => new Array(a).fill(".")
        ), U = H(G.grid);
        for (let J = 0; J < U.length; J++) {
          const D = U[J] ?? "", W = Math.round(G.y) + J, z = Y[W];
          if (z)
            for (let X = 0; X < D.length; X++) {
              const oe = D[X], se = Math.round(G.x) + X;
              oe && oe !== "." && se >= 0 && se < a && (z[se] = oe);
            }
        }
        K = Y.map((J) => J.join(""));
      }
      for (let Y = 1; Y < V.length; Y++) {
        const U = V[Y];
        U && ne.push({
          x: Math.round(U.x),
          y: Math.round(U.y),
          grid: H(U.grid)
        });
      }
    }
    let P = 0, B = 0;
    const q = E + Math.round(v * 0.4), Q = Math.min(a - 1, E + Math.round(v * 0.88));
    for (let H = q; H <= Q; H++) {
      const G = K[H] ?? "";
      for (let Y = 0; Y < a; Y++)
        G[Y] && G[Y] !== "." && (P += Y, B++);
    }
    const Z = B > 0 ? Math.round(P / B) : Math.floor(a / 2);
    let O = E + Math.round(v * 0.48), re = 1 / 0;
    const ie = E + Math.round(v * 0.34), ce = E + Math.round(v * 0.62);
    for (let H = ie; H <= ce && H < a; H++) {
      const G = K[H] ?? "";
      let Y = -1;
      for (let W = 0; W <= 2; W++) {
        if (Z + W < a && G[Z + W] !== ".") {
          Y = Z + W;
          break;
        }
        if (Z - W >= 0 && G[Z - W] !== ".") {
          Y = Z - W;
          break;
        }
      }
      if (Y < 0) continue;
      let U = Y, J = Y;
      for (; U > 0 && G[U - 1] !== "."; ) U--;
      for (; J < a - 1 && G[J + 1] !== "."; ) J++;
      const D = J - U + 1;
      D < re && (re = D, O = H);
    }
    const fe = Ae(E + Math.round(v * 0.78), O + 3, E + v - 2), he = (H, G, Y, U, J) => {
      const D = it(H, G, Y);
      if (!D) return null;
      const W = D.grid[0];
      if (U >= 0 && U < a && J > 0 && W) {
        const z = H[U] ?? "", X = [];
        let oe = !1;
        for (let se = D.worldX; se < D.worldX + W.length; se++) {
          const ae = z[se] ?? ".", ue = Math.abs(se - Z) <= J && ae !== "." ? ae : ".";
          ue !== "." && (oe = !0), X.push(ue);
        }
        oe && D.grid.push(X.join(""));
      }
      return D;
    }, ve = Ae(
      Math.ceil((Number.isFinite(re) ? re : 4) * 0.45),
      1,
      3
    ), ge = it(K, fe, a), be = he(K, O, fe, fe, ve + 1), Se = he(K, 0, O, O, ve);
    ge && be && Se && (j.push({
      id: "legs",
      name: "下肢·自动拆分",
      boneRole: "leg",
      parentId: null,
      x: ge.worldX,
      y: ge.worldY,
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
      grid: ge.grid
    }), j.push({
      id: "torso",
      name: "躯干·自动拆分",
      boneRole: "body",
      parentId: "legs",
      x: be.worldX - ge.worldX,
      y: be.worldY - ge.worldY,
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
    }), j.push({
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
    }), ne.forEach((H, G) => {
      const U = H.y + H.grid.length * 0.5 < O, J = U ? Se : be;
      j.push({
        id: `acc_${G + 1}`,
        name: `挂件 #${G + 1}·自动拆离`,
        boneRole: "accessory",
        parentId: U ? "head" : "torso",
        x: H.x - J.worldX,
        y: H.y - J.worldY,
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
        grid: H.grid
      });
    }));
  }
  if (!j.length) {
    const N = it(F, 0, a);
    j.push({
      id: "full_sprite",
      name: "整图·像素层",
      parentId: null,
      x: N ? N.worldX : 0,
      y: N ? N.worldY : 0,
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
      grid: N ? N.grid : F
    });
  }
  const ee = Pe({
    id: "img2rig_" + _(),
    name: b,
    stageW: a,
    stageH: a,
    outlineMode: i,
    outlineRatio: 0.2,
    palette: $,
    layers: j
  });
  ee.mvuPalette = co(ee.palette);
  const te = ee.layers.some((N) => N.id === "head_base") ? "semantic_cq" : ee.layers.length >= 3 ? "skeletal_3" : "single";
  return {
    rig: ee,
    stats: {
      srcW: n,
      srcH: t,
      gridSize: a,
      logicalW: S,
      logicalH: v,
      detectedScale: y ? y.scale : 1,
      gridScore: y ? y.score : 0,
      samplingMode: x,
      exactPalettePreserved: L,
      colorCount: Object.keys(ee.palette).length,
      layerCount: ee.layers.length,
      splitMode: te
    }
  };
}
const po = "2.0.0", mo = Object.freeze([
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
]), go = `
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
`, bo = 5, xo = 2800;
function Qt(e, n) {
  let t = !1;
  const o = /* @__PURE__ */ new Set();
  let r = null;
  const s = e.createElement("div");
  s.className = "mvu-ws-toast-stack", s.setAttribute("aria-live", "polite");
  const l = e.createElement("div");
  l.className = "mvu-ws-dialog-mask", l.setAttribute("role", "dialog"), l.setAttribute("aria-modal", "true");
  const f = e.createElement("div");
  f.className = "mvu-ws-dialog-box";
  const k = e.createElement("div");
  k.className = "mvu-ws-dialog-title";
  const h = e.createElement("div");
  h.className = "mvu-ws-dialog-body";
  const c = e.createElement("input");
  c.className = "mvu-ws-input", c.type = "text", c.style.display = "none";
  const i = e.createElement("div");
  i.className = "mvu-ws-dialog-actions";
  const b = e.createElement("button");
  b.type = "button", b.className = "mvu-ws-btn", b.textContent = "取消";
  const _ = e.createElement("button");
  _.type = "button", _.className = "mvu-ws-btn gold", _.textContent = "确定", i.appendChild(b), i.appendChild(_), f.appendChild(k), f.appendChild(h), f.appendChild(c), f.appendChild(i), l.appendChild(f), n.appendChild(s), n.appendChild(l);
  const M = (C) => {
    const E = r;
    E && (r = null, l.classList.remove("open"), E.mode === "alert" ? E.resolve(void 0) : E.mode === "confirm" ? E.resolve(C) : E.resolve(C ? c.value : null));
  }, w = () => {
    M(!0);
  }, g = () => {
    M(!1);
  }, p = (C) => {
    C.target === l && M((r == null ? void 0 : r.mode) === "alert");
  }, u = (C) => {
    r && (C.key === "Escape" ? (C.stopPropagation(), M(r.mode === "alert")) : C.key === "Enter" && r.mode === "prompt" && (C.stopPropagation(), M(!0)));
  };
  _.addEventListener("click", w), b.addEventListener("click", g), l.addEventListener("click", p), l.addEventListener("keydown", u);
  const m = (C, E, x, R) => t ? C === "confirm" ? Promise.resolve(!1) : C === "prompt" ? Promise.resolve(null) : Promise.resolve(void 0) : (r && M(!1), new Promise((T) => {
    if (r = { mode: C, resolve: T }, k.textContent = E, h.textContent = x, h.style.display = x.length > 0 ? "block" : "none", c.style.display = C === "prompt" ? "block" : "none", c.value = R ?? "", b.style.display = C === "alert" ? "none" : "inline-flex", _.textContent = C === "alert" ? "知道了" : "确定", l.classList.add("open"), C === "prompt") {
      const I = setTimeout(() => {
        o.delete(I), !t && (r == null ? void 0 : r.mode) === "prompt" && c.focus();
      }, 20);
      o.add(I);
    }
  }));
  return {
    toast: (C, E = "info") => {
      if (t) return;
      for (; s.childElementCount >= bo && s.firstElementChild; )
        s.removeChild(s.firstElementChild);
      const x = e.createElement("div");
      x.className = `mvu-ws-toast mvu-ws-toast--${E}`, x.textContent = C, s.appendChild(x);
      const R = setTimeout(() => {
        o.delete(R), x.parentNode === s && s.removeChild(x);
      }, xo);
      o.add(R);
    },
    alert: async (C, E) => {
      await m("alert", C, E);
    },
    confirm: async (C, E) => await m("confirm", C, E) === !0,
    prompt: async (C, E) => {
      const x = await m("prompt", C, "", E);
      return typeof x == "string" ? x : null;
    },
    destroy: () => {
      if (!t) {
        t = !0, M(!1);
        for (const C of o)
          clearTimeout(C);
        o.clear(), _.removeEventListener("click", w), b.removeEventListener("click", g), l.removeEventListener("click", p), l.removeEventListener("keydown", u), s.parentNode && s.parentNode.removeChild(s), l.parentNode && l.parentNode.removeChild(l);
      }
    }
  };
}
function yo(e, n = {}) {
  var L;
  const t = n.tabs ?? mo, o = n.initialTab ?? ((L = t[0]) == null ? void 0 : L.id) ?? "char", r = e.createElement("style");
  r.setAttribute("data-mvu-workshop-style", po), r.textContent = go;
  const s = e.createElement("div");
  s.className = n.embedded ? "mvu-ws-root mvu-ws-embedded" : "mvu-ws-root";
  const l = e.createElement("div");
  l.className = "mvu-ws-shell";
  const f = e.createElement("header");
  f.className = "mvu-ws-header";
  const k = e.createElement("div");
  k.className = "mvu-ws-header-row";
  const h = e.createElement("div");
  h.className = "mvu-ws-brand";
  const c = e.createElement("span");
  c.className = "mvu-ws-diamond";
  const i = e.createElement("div");
  i.className = "mvu-ws-title", i.textContent = n.title ?? "MVU 像素工坊 · 通用 1D 创作台", h.appendChild(c), h.appendChild(i);
  const b = e.createElement("div");
  b.className = "mvu-ws-actions";
  const _ = e.createElement("span");
  _.className = "mvu-ws-badge", _.textContent = n.badgeText ?? "UNIVERSAL 1D", b.appendChild(_);
  let M = null;
  const w = [];
  if (n.showCloseButton || n.onClose) {
    M = e.createElement("button"), M.type = "button", M.className = "mvu-ws-btn danger", M.textContent = "✕ 关闭", M.setAttribute("aria-label", "关闭工坊");
    const A = () => {
      var $;
      ($ = n.onClose) == null || $.call(n);
    };
    M.addEventListener("click", A), w.push(() => {
      M == null || M.removeEventListener("click", A);
    }), b.appendChild(M);
  }
  k.appendChild(h), k.appendChild(b);
  const g = e.createElement("nav");
  g.className = "mvu-ws-tabs", g.setAttribute("role", "tablist");
  const p = /* @__PURE__ */ new Map(), u = (A) => {
    for (const [$, F] of p) {
      const j = $ === A;
      F.classList.toggle("active", j), F.setAttribute("aria-selected", j ? "true" : "false");
    }
  };
  for (const A of t) {
    const $ = e.createElement("button");
    $.type = "button", $.className = "mvu-ws-tab", $.setAttribute("role", "tab"), $.setAttribute("data-tab-id", A.id), $.title = A.description, $.textContent = `${A.icon} ${A.label}`;
    const F = () => {
      var j;
      u(A.id), (j = n.onTabSelect) == null || j.call(n, A.id);
    };
    $.addEventListener("click", F), w.push(() => {
      $.removeEventListener("click", F);
    }), p.set(A.id, $), g.appendChild($);
  }
  u(o), f.appendChild(k), f.appendChild(g);
  const m = e.createElement("main");
  m.className = "mvu-ws-body";
  const d = e.createElement("div");
  d.className = "mvu-ws-workspace";
  const y = e.createElement("aside");
  y.className = "mvu-ws-preview";
  const a = e.createElement("div");
  a.className = "mvu-ws-preview-title", a.textContent = "◆ 实时预览";
  const S = e.createElement("div");
  S.className = "mvu-ws-preview-well";
  const v = e.createElement("canvas");
  v.className = "mvu-ws-preview-canvas", v.width = 128, v.height = 128, S.appendChild(v);
  const C = e.createElement("div");
  C.className = "mvu-ws-preview-meta", C.textContent = "准备就绪", y.appendChild(a), y.appendChild(S), y.appendChild(C), m.appendChild(d), m.appendChild(y);
  const E = e.createElement("div");
  E.className = "mvu-ws-status", E.textContent = "MVU 像素工坊就绪", l.appendChild(f), l.appendChild(m), l.appendChild(E), s.appendChild(l);
  const x = Qt(e, s), R = (A, $ = "info") => {
    E.textContent = A, E.className = $ === "info" ? "mvu-ws-status" : `mvu-ws-status mvu-ws-status--${$}`;
  };
  let T = !1;
  return {
    styleEl: r,
    root: s,
    header: f,
    titleEl: i,
    closeBtn: M,
    tabBar: g,
    tabButtons: p,
    workspaceSlot: d,
    previewPane: y,
    previewCanvas: v,
    previewMetaEl: C,
    statusBar: E,
    dialog: x,
    setActiveTab: u,
    setStatus: R,
    destroy: () => {
      if (!T) {
        T = !0;
        for (const A of w)
          A();
        w.length = 0, x.destroy(), v.width = 0, v.height = 0, s.parentNode && s.parentNode.removeChild(s), r.parentNode && r.parentNode.removeChild(r);
      }
    }
  };
}
const zo = "2.0.0", Pt = Object.freeze({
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
}), lt = 50, wo = 1, vo = 128, Lt = 24, ko = /^#[0-9a-fA-F]{3,8}$/, So = [
  { id: "pen", label: "画笔" },
  { id: "eraser", label: "橡皮" },
  { id: "fill", label: "填充" },
  { id: "eyedropper", label: "吸管" },
  { id: "line", label: "直线" },
  { id: "rect", label: "矩形" }
];
function Ye(e, n) {
  return typeof e != "number" || !Number.isFinite(e) ? n : Math.max(wo, Math.min(vo, Math.floor(e)));
}
function Zt(e, n = "#888888") {
  const t = (e ?? "").trim();
  return ko.test(t) ? t : n;
}
function ze(e) {
  return !e || e.length === 0 ? "." : e[0] ?? ".";
}
function ct(e, n, t) {
  const o = [];
  for (let r = 0; r < t; r++) {
    const s = (e == null ? void 0 : e[r]) ?? "";
    s.length === n ? o.push(s) : s.length > n ? o.push(s.slice(0, n)) : o.push(s + ".".repeat(n - s.length));
  }
  return o;
}
function $t(e) {
  const n = e && Object.keys(e).length > 0 ? e : Pt, t = {};
  for (const [o, r] of Object.entries(n)) {
    const s = ze(o);
    s !== "." && (t[s] = Zt(r));
  }
  return Object.keys(t).length === 0 ? { ...Pt } : t;
}
function dt(e, n, t, o) {
  const r = [];
  let s = Math.floor(e), l = Math.floor(n);
  const f = Math.floor(t), k = Math.floor(o), h = Math.abs(f - s), c = Math.abs(k - l), i = s < f ? 1 : -1, b = l < k ? 1 : -1;
  let _ = h - c;
  for (let M = 0; M < 2048 && (r.push({ x: s, y: l }), !(s === f && l === k)); M++) {
    const w = _ * 2;
    w > -c && (_ -= c, s += i), w < h && (_ += h, l += b);
  }
  return r;
}
function Nt(e, n, t, o, r) {
  const s = Math.min(Math.floor(e), Math.floor(t)), l = Math.max(Math.floor(e), Math.floor(t)), f = Math.min(Math.floor(n), Math.floor(o)), k = Math.max(Math.floor(n), Math.floor(o)), h = [];
  for (let c = f; c <= k; c++)
    for (let i = s; i <= l; i++)
      (r || i === s || i === l || c === f || c === k) && h.push({ x: i, y: c });
  return h;
}
function Ot(e, n, t) {
  return e.slice(0, n) + t + e.slice(n + 1);
}
function Mo(e = {}) {
  const n = e.initialGrid && e.initialGrid.length > 0 ? e.initialGrid.length : Lt, t = e.initialGrid && e.initialGrid.length > 0 ? Math.max(1, ...e.initialGrid.map((D) => D.length)) : Lt;
  let o = Ye(e.width, t), r = Ye(e.height, n), s = ct(e.initialGrid, o, r), l = $t(e.palette), f = Object.keys(l)[0] ?? "W", k = "pen", h = !1, c = !1, i = !0;
  const b = [], _ = [];
  let M = e.doc ?? null, w = null, g = null, p = null, u = null, m = null, d = null, y = null, a = null, S = null, v = null;
  const C = /* @__PURE__ */ new Map(), E = [];
  let x = !1, R = !1, T = null, I = null, L = null, A = 10;
  const $ = () => {
    var D;
    (D = e.onChange) == null || D.call(e, s.slice());
  }, F = () => {
    b.push({
      width: o,
      height: r,
      grid: s.slice()
    }), b.length > lt && b.shift(), _.length = 0;
  }, j = (D, W) => {
    const z = [{ x: D, y: W }], X = o - 1 - D, oe = r - 1 - W;
    return h && z.push({ x: X, y: W }), c && z.push({ x: D, y: oe }), h && c && z.push({ x: X, y: oe }), z;
  }, ee = (D, W) => {
    const z = ze(W);
    let X = !1;
    for (const oe of D) {
      const se = j(Math.floor(oe.x), Math.floor(oe.y));
      for (const ae of se) {
        if (ae.x < 0 || ae.x >= o || ae.y < 0 || ae.y >= r) continue;
        const ue = s[ae.y];
        ue !== void 0 && ue[ae.x] !== z && (s[ae.y] = Ot(ue, ae.x, z), X = !0);
      }
    }
    return X;
  }, te = (D, W) => {
    const z = ze(W);
    for (const X of D) {
      const oe = j(Math.floor(X.x), Math.floor(X.y));
      for (const se of oe) {
        if (se.x < 0 || se.x >= o || se.y < 0 || se.y >= r) continue;
        const ae = s[se.y];
        if (ae !== void 0 && ae[se.x] !== z)
          return !0;
      }
    }
    return !1;
  }, N = () => k === "eraser" ? "." : f, V = () => {
    for (const [D, W] of C)
      W.classList.toggle("active", D === k);
    d && (d.classList.toggle("active", h), d.textContent = h ? "镜像X:开" : "镜像X:关"), y && (y.classList.toggle("active", c), y.textContent = c ? "镜像Y:开" : "镜像Y:关"), a && a.classList.toggle("active", i), S && (S.disabled = b.length === 0), v && (v.disabled = _.length === 0);
  }, K = () => {
    if (!(!u || !M)) {
      u.replaceChildren();
      for (const [D, W] of Object.entries(l)) {
        const z = M.createElement("button");
        z.type = "button", z.className = D === f ? "mvu-fd-swatch active" : "mvu-fd-swatch", z.title = `${D}: ${W}`;
        const X = M.createElement("span");
        X.className = "mvu-fd-swatch-dot", X.style.backgroundColor = Zt(W);
        const oe = M.createElement("span");
        oe.textContent = D, z.appendChild(X), z.appendChild(oe), z.addEventListener("click", () => {
          O(D), k === "eraser" && Z("pen");
        }), u.appendChild(z);
      }
    }
  }, ne = (D) => {
    if (!m) return;
    const W = D ? `(${D.x}, ${D.y})` : "(-, -)";
    m.textContent = `画布 ${o}×${r} · 工具:${k} · 色阶:${f} · 坐标:${W}`;
  }, P = () => {
    if (!g || !p) return;
    const D = Math.max(o, r, 1);
    A = Math.max(4, Math.min(20, Math.floor(320 / D)));
    const W = o * A, z = r * A;
    (g.width !== W || g.height !== z) && (g.width = W, g.height = z), p.clearRect(0, 0, W, z), p.imageSmoothingEnabled = !1;
    for (let X = 0; X < r; X++) {
      const oe = s[X] ?? "";
      for (let se = 0; se < o; se++) {
        const ae = oe[se] ?? ".";
        if (ae === ".") continue;
        const ue = l[ae];
        ue && (p.fillStyle = ue, p.fillRect(se * A, X * A, A, A));
      }
    }
    if (x && I && L && (k === "line" || k === "rect")) {
      const X = k === "line" ? dt(I.x, I.y, L.x, L.y) : Nt(
        I.x,
        I.y,
        L.x,
        L.y,
        !1
      ), oe = l[f] ?? "#f5d466";
      p.save(), p.globalAlpha = 0.6, p.fillStyle = oe;
      for (const se of X)
        for (const ae of j(se.x, se.y))
          ae.x < 0 || ae.x >= o || ae.y < 0 || ae.y >= r || p.fillRect(ae.x * A, ae.y * A, A, A);
      p.restore();
    }
    if (i && A >= 6) {
      p.save(), p.strokeStyle = "rgba(255, 240, 200, 0.16)", p.lineWidth = 1, p.beginPath();
      for (let X = 0; X <= W; X += A)
        p.moveTo(X + 0.5, 0), p.lineTo(X + 0.5, z);
      for (let X = 0; X <= z; X += A)
        p.moveTo(0, X + 0.5), p.lineTo(W, X + 0.5);
      p.stroke(), p.restore();
    }
  }, B = () => ({
    width: o,
    height: r,
    grid: s.slice(),
    palette: { ...l },
    activeKey: f,
    tool: k,
    mirrorX: h,
    mirrorY: c,
    showGrid: i,
    canUndo: b.length > 0,
    canRedo: _.length > 0
  }), q = () => s.slice(), Q = (D, W) => {
    const z = D.length > 0 ? Ye(D.length, r) : r;
    o = D.length > 0 ? Ye(Math.max(1, ...D.map((oe) => oe.length)), o) : o, r = z, s = ct(D, o, r), W && (l = $t(W), l[f] || (f = Object.keys(l)[0] ?? "W")), b.length = 0, _.length = 0, V(), K(), ne(null), P();
  }, Z = (D) => {
    k = D, V(), ne(null);
  }, O = (D) => {
    const W = ze(D);
    W !== "." && (f = W), K(), ne(null);
  }, re = (D, W) => {
    h = !!D, W !== void 0 && (c = !!W), V();
  }, ie = (D) => {
    i = !!D, V(), P();
  }, ce = (D, W, z) => {
    var Ce, xe, _e;
    const X = Math.floor(D), oe = Math.floor(W);
    if (X < 0 || X >= o || oe < 0 || oe >= r) return 0;
    const se = z !== void 0 ? ze(z) : N(), ae = ((Ce = s[oe]) == null ? void 0 : Ce[X]) ?? ".";
    if (ae === se) return 0;
    F();
    const ue = j(X, oe), ye = [], we = new Uint8Array(o * r);
    let Me = 0;
    for (const de of ue) {
      if (de.x < 0 || de.x >= o || de.y < 0 || de.y >= r || (((xe = s[de.y]) == null ? void 0 : xe[de.x]) ?? ".") !== ae) continue;
      const Re = de.y * o + de.x;
      we[Re] !== 1 && (we[Re] = 1, ye.push(de));
    }
    for (; ye.length > 0; ) {
      const de = ye.pop();
      if (!de) break;
      const Re = s[de.y];
      if (Re === void 0 || Re[de.x] !== ae) continue;
      s[de.y] = Ot(Re, de.x, se), Me++;
      const Oe = [
        { x: de.x - 1, y: de.y },
        { x: de.x + 1, y: de.y },
        { x: de.x, y: de.y - 1 },
        { x: de.x, y: de.y + 1 }
      ];
      for (const pe of Oe) {
        if (pe.x < 0 || pe.x >= o || pe.y < 0 || pe.y >= r) continue;
        const le = pe.y * o + pe.x;
        we[le] !== 1 && (((_e = s[pe.y]) == null ? void 0 : _e[pe.x]) ?? ".") === ae && (we[le] = 1, ye.push(pe));
      }
    }
    return Me > 0 && ($(), V(), P()), Me;
  }, fe = (D, W) => {
    var ae;
    const z = Math.floor(D), X = Math.floor(W);
    if (z < 0 || z >= o || X < 0 || X >= r) return;
    if (k === "eyedropper") {
      const ue = ((ae = s[X]) == null ? void 0 : ae[z]) ?? ".";
      ue !== "." && O(ue);
      return;
    }
    if (k === "fill") {
      ce(z, X);
      return;
    }
    const oe = N(), se = [{ x: z, y: X }];
    te(se, oe) && (F(), ee(se, oe) && ($(), V(), P()));
  }, he = (D, W, z, X) => {
    const oe = dt(D, W, z, X), se = N();
    te(oe, se) && (F(), ee(oe, se) && ($(), V(), P()));
  }, ve = (D, W, z, X, oe = !1) => {
    const se = Nt(D, W, z, X, oe), ae = N();
    te(se, ae) && (F(), ee(se, ae) && ($(), V(), P()));
  }, ge = () => {
    const D = ".".repeat(o);
    s.every((z) => z === D) || (F(), s = Array.from({ length: r }, () => D), $(), V(), P());
  }, be = (D, W) => {
    const z = Ye(D, o), X = Ye(W, r);
    z === o && X === r || (F(), o = z, r = X, s = ct(s, o, r), $(), V(), ne(null), P());
  }, Se = () => {
    const D = b.pop();
    return D ? (_.push({
      width: o,
      height: r,
      grid: s.slice()
    }), _.length > lt && _.shift(), o = D.width, r = D.height, s = D.grid.slice(), $(), V(), ne(null), P(), !0) : !1;
  }, H = () => {
    const D = _.pop();
    return D ? (b.push({
      width: o,
      height: r,
      grid: s.slice()
    }), b.length > lt && b.shift(), o = D.width, r = D.height, s = D.grid.slice(), $(), V(), ne(null), P(), !0) : !1;
  }, G = (D, W) => {
    if (!g) return null;
    const z = g.getBoundingClientRect();
    if (z.width <= 0 || z.height <= 0) return null;
    const X = Math.floor((D - z.left) / z.width * o), oe = Math.floor((W - z.top) / z.height * r);
    return X < 0 || X >= o || oe < 0 || oe >= r ? null : { x: X, y: oe };
  }, Y = () => {
    for (const D of E)
      D();
    E.length = 0, C.clear(), g && (g.width = 0, g.height = 0), w != null && w.parentNode && w.parentNode.removeChild(w), w = null, g = null, p = null, u = null, m = null, d = null, y = null, a = null, S = null, v = null, x = !1, R = !1, T = null, I = null, L = null;
  };
  return {
    mount: (D) => {
      Y();
      const W = e.doc ?? D.ownerDocument;
      M = W;
      const z = W.createElement("div");
      z.className = "mvu-fd-root", w = z;
      const X = W.createElement("div");
      X.className = "mvu-fd-toolbar";
      for (const pe of So) {
        const le = W.createElement("button");
        le.type = "button", le.className = "mvu-ws-btn", le.setAttribute("data-fd-tool", pe.id), le.textContent = pe.label;
        const Te = () => {
          Z(pe.id);
        };
        le.addEventListener("click", Te), E.push(() => le.removeEventListener("click", Te)), C.set(pe.id, le), X.appendChild(le);
      }
      d = W.createElement("button"), d.type = "button", d.className = "mvu-ws-btn";
      const oe = () => re(!h, c);
      d.addEventListener("click", oe), E.push(() => d == null ? void 0 : d.removeEventListener("click", oe)), X.appendChild(d), y = W.createElement("button"), y.type = "button", y.className = "mvu-ws-btn";
      const se = () => re(h, !c);
      y.addEventListener("click", se), E.push(() => y == null ? void 0 : y.removeEventListener("click", se)), X.appendChild(y), a = W.createElement("button"), a.type = "button", a.className = "mvu-ws-btn", a.textContent = "网格";
      const ae = () => ie(!i);
      a.addEventListener("click", ae), E.push(() => a == null ? void 0 : a.removeEventListener("click", ae)), X.appendChild(a), S = W.createElement("button"), S.type = "button", S.className = "mvu-ws-btn", S.textContent = "撤销";
      const ue = () => {
        Se();
      };
      S.addEventListener("click", ue), E.push(() => S == null ? void 0 : S.removeEventListener("click", ue)), X.appendChild(S), v = W.createElement("button"), v.type = "button", v.className = "mvu-ws-btn", v.textContent = "重做";
      const ye = () => {
        H();
      };
      v.addEventListener("click", ye), E.push(() => v == null ? void 0 : v.removeEventListener("click", ye)), X.appendChild(v);
      const we = W.createElement("button");
      we.type = "button", we.className = "mvu-ws-btn danger", we.textContent = "清空";
      const Me = () => ge();
      we.addEventListener("click", Me), E.push(() => we.removeEventListener("click", Me)), X.appendChild(we);
      const Ce = W.createElement("div");
      Ce.className = "mvu-fd-board";
      const xe = W.createElement("canvas");
      xe.className = "mvu-fd-canvas", g = xe, p = xe.getContext("2d"), Ce.appendChild(xe), m = W.createElement("div"), m.className = "mvu-fd-probe", u = W.createElement("div"), u.className = "mvu-fd-palette";
      const _e = (pe) => {
        const le = G(pe.clientX, pe.clientY);
        if (le) {
          if (typeof xe.setPointerCapture == "function")
            try {
              xe.setPointerCapture(pe.pointerId);
            } catch {
            }
          if (x = !0, R = !1, T = le, ne(le), k === "eyedropper")
            fe(le.x, le.y);
          else if (k === "fill")
            ce(le.x, le.y);
          else if (k === "line" || k === "rect")
            I = le, L = le, P();
          else {
            const Te = N(), Xe = [le];
            te(Xe, Te) && (F(), R = !0, ee(Xe, Te) && ($(), V(), P()));
          }
        }
      }, de = (pe) => {
        const le = G(pe.clientX, pe.clientY);
        if (ne(le), !(!x || !le)) {
          if (k === "line" || k === "rect") {
            L = le, P();
            return;
          }
          if (k === "pen" || k === "eraser") {
            const Te = T ?? le, Xe = dt(Te.x, Te.y, le.x, le.y);
            T = le;
            const kt = N();
            if (!te(Xe, kt)) return;
            R || (F(), R = !0), ee(Xe, kt) && ($(), V(), P());
          }
        }
      }, Re = (pe) => {
        if (x) {
          if ((k === "line" || k === "rect") && I) {
            const le = G(pe.clientX, pe.clientY) ?? L ?? I;
            k === "line" ? he(I.x, I.y, le.x, le.y) : ve(I.x, I.y, le.x, le.y, !1);
          }
          x = !1, R = !1, T = null, I = null, L = null, P();
        }
      };
      xe.addEventListener("pointerdown", _e), xe.addEventListener("pointermove", de), xe.addEventListener("pointerup", Re), xe.addEventListener("pointercancel", Re), E.push(() => {
        xe.removeEventListener("pointerdown", _e), xe.removeEventListener("pointermove", de), xe.removeEventListener("pointerup", Re), xe.removeEventListener("pointercancel", Re);
      });
      const Oe = W.defaultView;
      Oe && (Oe.addEventListener("pointerup", Re), E.push(() => Oe.removeEventListener("pointerup", Re))), z.appendChild(X), z.appendChild(Ce), z.appendChild(m), z.appendChild(u), D.appendChild(z), V(), K(), ne(null), P();
    },
    getSnapshot: B,
    getGrid: q,
    setGrid: Q,
    setTool: Z,
    setActiveKey: O,
    setMirror: re,
    setShowGrid: ie,
    applyPoint: fe,
    applyLine: he,
    applyRect: ve,
    floodFill: ce,
    clear: ge,
    resize: be,
    undo: Se,
    redo: H,
    render: P,
    destroy: () => {
      Y(), b.length = 0, _.length = 0, M = null;
    }
  };
}
const jo = "2.0.0-studio-paint-ts", Dt = Object.freeze([
  { id: "char", label: "角色与1D" },
  { id: "part", label: "部件库" },
  { id: "worldpack", label: "秘宝包" },
  { id: "freedraw", label: "像素画板" },
  { id: "img2rig", label: "参考图转Rig" },
  { id: "subapi", label: "AI画师" },
  { id: "stage", label: "舞台预览" }
]), _o = Object.freeze([
  "none",
  "cq02",
  "px1",
  "selout",
  "rim"
]), Co = Object.freeze([
  "GOLD",
  "RED",
  "CYAN",
  "GREEN",
  "VIOLET"
]), en = Object.freeze({
  k: "#1d1a27",
  s: "#f3c7a4",
  h: "#4e62a8",
  g: "#b84550",
  t: "#d8a84a",
  a: "#58b6d4",
  w: "#f6f2e8"
});
function tn() {
  const e = ft.octopath_hd2d;
  if (e) return e;
  const n = Object.values(ft)[0];
  if (!n)
    throw new Error("BUILTIN_PALETTES is empty");
  return n;
}
function gt(e) {
  return {
    buildProceduralPalettes: (n, t, o, r, s) => {
      const l = un(e, e.GOLD, o, r, s);
      return {
        cqPalette: l.cqPalette,
        mvuPalette: l.mvuPalette
      };
    },
    buildHumanRig: (n, t, o, r, s) => {
      const l = t ?? e, f = o ?? l.GOLD;
      return bt(n, l, f, r === "RED" || r === "GOLD" || r === "CYAN" || r === "GREEN" || r === "VIOLET" ? r : "GOLD", s);
    }
  };
}
function Ro(e = []) {
  const n = /* @__PURE__ */ new Map();
  for (const t of e)
    t != null && t.id && n.set(t.id, {
      id: t.id,
      name: t.name,
      rig: Ee(t.rig),
      toneKey: t.toneKey,
      updatedAt: t.updatedAt
    });
  return {
    listTokens() {
      return Array.from(n.values()).sort((t, o) => o.updatedAt - t.updatedAt).map((t) => ({
        id: t.id,
        name: t.name,
        rig: Ee(t.rig),
        toneKey: t.toneKey,
        updatedAt: t.updatedAt
      }));
    },
    saveToken(t) {
      t != null && t.id && n.set(t.id, {
        id: t.id,
        name: t.name || t.id,
        rig: Ee(t.rig),
        toneKey: t.toneKey,
        updatedAt: Number.isFinite(t.updatedAt) ? t.updatedAt : Date.now()
      });
    },
    removeToken(t) {
      return n.delete(t);
    }
  };
}
function Eo(e = []) {
  const n = /* @__PURE__ */ new Map();
  for (const t of e) {
    const o = ut(t);
    n.set(o.packId, o);
  }
  return {
    listPacks() {
      return Array.from(n.values()).sort((t, o) => o.updatedAt - t.updatedAt).map((t) => Ee(t));
    },
    savePack(t) {
      const o = ut(t);
      n.set(o.packId, o);
    },
    removePack(t) {
      return n.delete(t);
    }
  };
}
function nn(e = "中性素体") {
  const n = tn();
  try {
    const t = bt(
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
    return t.name = e, Pe(t);
  } catch {
    return Pe({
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
function nt(e, n = 16, t = 16) {
  const o = ht(e), r = o.gw > 0 ? o.gw : n, s = o.gh > 0 ? o.gh : t, l = [];
  for (let f = 0; f < s; f++) {
    let k = "";
    for (let h = 0; h < r; h++) {
      const c = e ? fn(e, f, h) : ".";
      k += c && c.length === 1 ? c : ".";
    }
    l.push(k);
  }
  return l;
}
function Ht(e) {
  const n = {};
  for (const [t, o] of Object.entries(e.palette))
    o && typeof o.hex == "string" && o.hex.startsWith("#") && (n[t] = o.hex);
  return Object.keys(n).length > 0 ? n : { ...en };
}
function Ge(e, n, t, o = {}) {
  const r = e.renderToBuffer(n, {
    pixelScale: o.pixelScale ?? 3,
    outlineMode: o.outlineMode ?? n.outlineMode,
    outlineRatio: o.outlineRatio ?? n.outlineRatio,
    timeSec: o.timeSec,
    isolatedLayerId: o.isolatedLayerId
  });
  t.width !== r.width && (t.width = r.width), t.height !== r.height && (t.height = r.height);
  const s = t.getContext("2d");
  if (s) {
    if (s.clearRect(0, 0, r.width, r.height), typeof s.createImageData == "function" && typeof s.putImageData == "function") {
      const l = s.createImageData(r.width, r.height);
      l.data.set(r.data), s.putImageData(l, 0, 0);
      return;
    }
    for (let l = 0; l < r.height; l++)
      for (let f = 0; f < r.width; f++) {
        const k = (l * r.width + f) * 4, h = r.data[k + 3] ?? 0;
        if (h === 0) continue;
        const c = r.data[k] ?? 0, i = r.data[k + 1] ?? 0, b = r.data[k + 2] ?? 0;
        s.fillStyle = `rgba(${c},${i},${b},${(h / 255).toFixed(3)})`, s.fillRect(f, l, 1, 1);
      }
  }
}
function Yt(e) {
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
function Ao(e = 24) {
  const n = new Uint8ClampedArray(e * e * 4), t = (o, r, s, l, f, k = 255) => {
    if (o < 0 || o >= e || r < 0 || r >= e) return;
    const h = (r * e + o) * 4;
    n[h] = s, n[h + 1] = l, n[h + 2] = f, n[h + 3] = k;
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
function me(e, n, t, o = "default", r) {
  const s = e.createElement("button");
  s.type = "button", s.textContent = n;
  const l = o === "primary" ? "#4e3e72" : o === "danger" ? "#5e2432" : "#28223a", f = o === "primary" ? "#e6b245" : o === "danger" ? "#e24a53" : "#493f63";
  return s.style.cssText = `padding:5px 10px;border-radius:4px;border:1px solid ${f};background:${l};color:#f7f1e1;font-size:12px;cursor:pointer;line-height:1.2;`, s.addEventListener("click", t), r.push(() => s.removeEventListener("click", t)), s;
}
function Ke(e) {
  for (; e.firstChild; )
    e.removeChild(e.firstChild);
}
function To(e, n) {
  const { state: t, dom: o, domCleanups: r, managedCanvases: s, activePalette: l, renderer: f } = n, k = e.createElement("div");
  k.style.cssText = "display:flex;flex-direction:column;gap:10px;";
  const h = e.createElement("div");
  h.style.cssText = "display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start;";
  const c = e.createElement("canvas");
  c.style.cssText = "width:128px;height:128px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;", s.add(c), o.charPreviewCanvas = c;
  const i = e.createElement("div");
  i.style.cssText = "display:flex;flex-direction:column;gap:6px;flex:1;min-width:200px;";
  const b = e.createElement("div");
  b.style.cssText = "font-size:12px;color:#e6b245;font-weight:600;", o.charInfoEl = b, i.appendChild(b);
  const _ = e.createElement("div");
  _.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
  const M = (y, a, S) => {
    const v = e.createElement("select");
    v.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
    for (const E of y) {
      const x = e.createElement("option");
      x.value = E, x.textContent = E, E === a && (x.selected = !0), v.appendChild(x);
    }
    const C = () => {
      const E = y.find((x) => x === v.value);
      E && S(E);
    };
    return v.addEventListener("change", C), r.push(() => v.removeEventListener("change", C)), v;
  };
  _.appendChild(
    M(wt, t.bpHeadBase, (y) => {
      t.bpHeadBase = y;
    })
  ), _.appendChild(
    M(vt, t.bpFaceSlot, (y) => {
      t.bpFaceSlot = y;
    })
  ), _.appendChild(
    M(Ut, t.bpPoseState, (y) => {
      t.bpPoseState = y;
    })
  ), _.appendChild(
    M(Co, t.bpToneKey, (y) => {
      t.bpToneKey = y;
    })
  ), _.appendChild(
    me(
      e,
      "编译角色素体",
      () => {
        try {
          const y = gt(l), a = so(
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
                buildHumanRig: (S, v, C, E) => bt(S, v, C, E)
              },
              semanticCodec: {
                decompileIsolatedTextToRig: (S) => mt({ ...S }, null, { rigLib: y })
              }
            }
          );
          n.getController().setCurrentRig(a.rig, a.blueprint.name || t.activeRigName), n.setStatus(
            `已编译角色蓝图 (${t.bpHeadBase}/${t.bpFaceSlot}/${t.bpPoseState})`,
            "ok"
          );
        } catch (y) {
          const a = y instanceof Error ? y.message : String(y);
          n.setStatus(`蓝图编译失败: ${a}`, "err");
        }
      },
      "primary",
      r
    )
  ), i.appendChild(_);
  const w = e.createElement("div");
  w.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;", w.appendChild(
    M(_o, t.currentRig.outlineMode, (y) => {
      t.currentRig = Pe({ ...t.currentRig, outlineMode: y }), f.clearCache(), n.refreshAllViews();
    })
  ), w.appendChild(
    me(
      e,
      "存入立绘库",
      () => {
        const y = n.getController().saveCurrentToSpriteBank(t.activeRigName);
        n.setStatus(`已保存「${y.name}」到立绘库`, "ok");
      },
      "primary",
      r
    )
  ), w.appendChild(
    me(
      e,
      "重置素体",
      () => {
        n.getController().setCurrentRig(nn("中性素体"), "中性素体"), n.setStatus("已重置为默认中性素体", "info");
      },
      "default",
      r
    )
  ), i.appendChild(w), h.appendChild(c), h.appendChild(i), k.appendChild(h);
  const g = e.createElement("div");
  g.textContent = "1D 语义编解码编辑器（支持导出、手动编辑、导入卡片/Rig 文本）", g.style.cssText = "font-size:12px;color:#b8b0cc;", k.appendChild(g);
  const p = e.createElement("textarea");
  p.rows = 6, p.style.cssText = "width:100%;box-sizing:border-box;padding:6px;border-radius:4px;border:1px solid #493f63;background:#14111d;color:#f7f1e1;font-family:monospace;font-size:12px;resize:vertical;", o.semanticTextarea = p, k.appendChild(p);
  const u = e.createElement("div");
  u.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;", u.appendChild(
    me(
      e,
      "刷新导出 1D",
      () => {
        p.value = n.getController().exportSemantic1D(), n.setStatus(`已导出 1D 语义文本 (${p.value.length} 字符)`, "ok");
      },
      "default",
      r
    )
  ), u.appendChild(
    me(
      e,
      "应用导入 1D",
      () => {
        const y = n.getController().importSemantic1D(p.value);
        y.ok ? n.setStatus("已成功反编译并应用 1D 语义数据", "ok") : n.setStatus(`导入失败: ${y.error ?? "格式错误"}`, "err");
      },
      "primary",
      r
    )
  ), u.appendChild(
    me(
      e,
      "解析角色卡/JSON",
      () => {
        try {
          const y = hn(p.value);
          y.customRig ? (n.getController().setCurrentRig(y.customRig, y.parsed.coreName), n.setStatus(`已导入角色「${y.parsed.coreName}」`, "ok")) : (t.activeRigName = y.parsed.coreName || t.activeRigName, n.refreshAllViews(), n.setStatus(`已解析角色名「${t.activeRigName}」`, "ok"));
        } catch (y) {
          const a = y instanceof Error ? y.message : String(y);
          n.setStatus(`解析失败: ${a}`, "err");
        }
      },
      "default",
      r
    )
  ), k.appendChild(u);
  const m = e.createElement("div");
  m.textContent = "已封存立绘库", m.style.cssText = "font-size:12px;color:#e6b245;font-weight:600;margin-top:4px;", k.appendChild(m);
  const d = e.createElement("div");
  return d.style.cssText = "display:flex;flex-direction:column;gap:6px;", o.spriteListHost = d, k.appendChild(d), k;
}
function Io(e, n) {
  const { state: t, dom: o, domCleanups: r, partLib: s } = n, l = e.createElement("div");
  l.style.cssText = "display:flex;flex-direction:column;gap:8px;";
  const f = e.createElement("div");
  f.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;", f.appendChild(
    me(
      e,
      "拆入当前角色图层",
      () => {
        const h = s.inspectSplittableRig(t.currentRig, t.activeRigName);
        if (!h.splittable) {
          n.setStatus(`无法拆分: ${h.reason}`, "warn");
          return;
        }
        const c = s.importRigLayersAsParts(t.currentRig, t.activeRigName);
        n.refreshPartLibUI(), n.setStatus(`已拆入 ${c.length} 个部件到部件库`, "ok");
      },
      "primary",
      r
    )
  ), f.appendChild(
    me(
      e,
      "切换仅用自定义部件",
      () => {
        const h = !s.isBuiltinDisabled();
        s.setBuiltinDisabled(h), n.setStatus(h ? "已开启：仅使用自定义部件" : "已恢复：包含内置基础部件", "info");
      },
      "default",
      r
    )
  ), f.appendChild(
    me(
      e,
      "清空部件库",
      () => {
        s.resetToDefault(), n.refreshPartLibUI(), n.setStatus("已清空自定义部件库", "info");
      },
      "danger",
      r
    )
  ), l.appendChild(f);
  const k = e.createElement("div");
  return k.style.cssText = "display:flex;flex-direction:column;gap:6px;", o.partListHost = k, l.appendChild(k), l;
}
function Po(e, n) {
  const { state: t, dom: o, domCleanups: r, worldPackStore: s } = n, l = e.createElement("div");
  l.style.cssText = "display:flex;flex-direction:column;gap:8px;";
  const f = e.createElement("div");
  f.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;", f.appendChild(
    me(
      e,
      "+ 新建秘宝包",
      async () => {
        const c = (await n.getDialogApi().prompt("新建世界观秘宝包", "自定义世界观秘宝包") ?? "").trim() || `秘宝包_${Date.now().toString(36).slice(-4)}`, i = ut({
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
        s.savePack(i), n.syncWorldPackToRegistry(i), t.activeWorldPackId = i.packId, n.refreshWorldPackUI(), n.setStatus(`已新建秘宝包「${i.label}」`, "ok");
      },
      "primary",
      r
    )
  ), l.appendChild(f);
  const k = e.createElement("div");
  return k.style.cssText = "display:flex;flex-direction:column;gap:6px;", o.worldPackHost = k, l.appendChild(k), l;
}
function Lo(e, n) {
  const { state: t, dom: o, domCleanups: r, freeDraw: s } = n, l = e.createElement("div");
  l.style.cssText = "display:flex;flex-direction:column;gap:8px;";
  const f = e.createElement("div");
  f.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
  const k = e.createElement("select");
  k.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const h = () => {
    const i = Number(k.value);
    Number.isInteger(i) && i >= 0 && i < t.currentRig.layers.length && (t.activeLayerIndex = i, n.syncFreeDrawFromActiveLayer());
  };
  k.addEventListener("change", h), r.push(() => k.removeEventListener("change", h)), o.freeDrawLayerSel = k, f.appendChild(k), f.appendChild(
    me(
      e,
      "载入当前图层",
      () => n.syncFreeDrawFromActiveLayer(),
      "default",
      r
    )
  ), f.appendChild(
    me(
      e,
      "写回当前图层",
      () => n.commitFreeDrawToActiveLayer(),
      "primary",
      r
    )
  ), f.appendChild(
    me(
      e,
      "撤销",
      () => {
        s.undo();
      },
      "default",
      r
    )
  ), f.appendChild(
    me(
      e,
      "重做",
      () => {
        s.redo();
      },
      "default",
      r
    )
  ), l.appendChild(f);
  const c = e.createElement("div");
  return c.style.cssText = "padding:8px;border:1px solid #3c3354;border-radius:4px;background:#161222;", l.appendChild(c), s.mount(c), l;
}
function $o(e = {}) {
  let n = Math.max(4, Math.min(64, Math.round(e.width ?? 16))), t = Math.max(4, Math.min(64, Math.round(e.height ?? 16))), o = { ...e.palette ?? en }, r = Object.keys(o)[0] ?? "k", s = "pen", l = !1, f = !1, k = !0, h = e.initialGrid ? nt([...e.initialGrid], n, t) : Array.from({ length: t }, () => ".".repeat(n));
  const c = [], i = [];
  let b = null, _ = null, M = null;
  const w = [];
  function g() {
    c.push([...h]), c.length > 40 && c.shift(), i.length = 0;
  }
  function p() {
    e.onChange && e.onChange([...h]);
  }
  function u(a, S, v) {
    if (a < 0 || a >= n || S < 0 || S >= t) return;
    const C = h[S];
    if (C === void 0) return;
    const E = v.length > 0 ? v.charAt(0) : ".";
    h[S] = C.slice(0, a) + E + C.slice(a + 1);
  }
  function m(a, S, v) {
    u(a, S, v), l && u(n - 1 - a, S, v), f && u(a, t - 1 - S, v), l && f && u(n - 1 - a, t - 1 - S, v);
  }
  function d() {
    if (!_) return;
    const a = Math.max(4, Math.floor(224 / Math.max(n, t, 1))), S = n * a, v = t * a;
    _.width !== S && (_.width = S), _.height !== v && (_.height = v);
    const C = _.getContext("2d");
    if (C) {
      C.fillStyle = "#14111d", C.fillRect(0, 0, S, v);
      for (let E = 0; E < t; E++) {
        const x = h[E] ?? "";
        for (let R = 0; R < n; R++) {
          const T = x.charAt(R);
          T && T !== "." ? (C.fillStyle = o[T] ?? "#e6b245", C.fillRect(R * a, E * a, a, a)) : k && (C.fillStyle = (R + E) % 2 === 0 ? "#1b1727" : "#221d30", C.fillRect(R * a, E * a, a, a));
        }
      }
      M && (M.textContent = `${n}×${t} · 工具:${s} · 色键:${r}`);
    }
  }
  function y() {
    for (; w.length > 0; ) {
      const a = w.pop();
      a && a();
    }
    if (_ && (_.width = 0, _.height = 0, _ = null), M = null, b) {
      for (; b.firstChild; ) b.removeChild(b.firstChild);
      b = null;
    }
  }
  return {
    mount(a) {
      y(), b = a;
      const S = e.doc ?? a.ownerDocument;
      if (!S) return;
      const v = S.createElement("div");
      v.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:flex-start;";
      const C = S.createElement("canvas");
      C.style.cssText = "border:1px solid #4a4063;image-rendering:pixelated;background:#14111d;cursor:crosshair;";
      const E = (R) => {
        const T = C.getBoundingClientRect();
        if (T.width <= 0 || T.height <= 0) return;
        const I = Math.floor((R.clientX - T.left) / T.width * n), L = Math.floor((R.clientY - T.top) / T.height * t);
        this.applyPoint(I, L);
      };
      C.addEventListener("click", E), w.push(() => C.removeEventListener("click", E));
      const x = S.createElement("div");
      x.style.cssText = "font-size:12px;color:#b8b0cc;", v.appendChild(C), v.appendChild(x), a.appendChild(v), _ = C, M = x, d();
    },
    getSnapshot() {
      return {
        width: n,
        height: t,
        grid: [...h],
        palette: { ...o },
        activeKey: r,
        tool: s,
        mirrorX: l,
        mirrorY: f,
        showGrid: k,
        canUndo: c.length > 0,
        canRedo: i.length > 0
      };
    },
    getGrid() {
      return [...h];
    },
    setGrid(a, S) {
      g();
      const v = Math.max(1, a.length), C = Math.max(1, ...a.map((E) => E.length));
      n = C, t = v, h = nt([...a], C, v), S && Object.keys(S).length > 0 && (o = { ...S }, o[r] || (r = Object.keys(o)[0] ?? "k")), d(), p();
    },
    setTool(a) {
      s = a, d();
    },
    setActiveKey(a) {
      a.length > 0 && (r = a.charAt(0)), d();
    },
    setMirror(a, S) {
      l = a, typeof S == "boolean" && (f = S);
    },
    setShowGrid(a) {
      k = a, d();
    },
    applyPoint(a, S) {
      var C;
      if (a < 0 || a >= n || S < 0 || S >= t) return;
      if (s === "eyedropper") {
        const E = ((C = h[S]) == null ? void 0 : C.charAt(a)) ?? ".";
        E && E !== "." && (r = E), d();
        return;
      }
      if (s === "fill") {
        this.floodFill(a, S, r);
        return;
      }
      g(), m(a, S, s === "eraser" ? "." : r), d(), p();
    },
    applyLine(a, S, v, C) {
      g();
      const E = s === "eraser" ? "." : r;
      let x = Math.round(a), R = Math.round(S);
      const T = Math.round(v), I = Math.round(C), L = Math.abs(T - x), A = Math.abs(I - R), $ = x < T ? 1 : -1, F = R < I ? 1 : -1;
      let j = L - A;
      for (let ee = 0; ee < 1024 && (m(x, R, E), !(x === T && R === I)); ee++) {
        const te = 2 * j;
        te > -A && (j -= A, x += $), te < L && (j += L, R += F);
      }
      d(), p();
    },
    applyRect(a, S, v, C, E = !1) {
      g();
      const x = s === "eraser" ? "." : r, R = Math.max(0, Math.min(Math.round(a), Math.round(v))), T = Math.min(n - 1, Math.max(Math.round(a), Math.round(v))), I = Math.max(0, Math.min(Math.round(S), Math.round(C))), L = Math.min(t - 1, Math.max(Math.round(S), Math.round(C)));
      for (let A = I; A <= L; A++)
        for (let $ = R; $ <= T; $++)
          (E || $ === R || $ === T || A === I || A === L) && m($, A, x);
      d(), p();
    },
    floodFill(a, S, v) {
      var I, L;
      if (a < 0 || a >= n || S < 0 || S >= t) return 0;
      const C = (v ?? r).charAt(0) || ".", E = ((I = h[S]) == null ? void 0 : I.charAt(a)) ?? ".";
      if (E === C) return 0;
      g();
      const x = [[a, S]], R = /* @__PURE__ */ new Set();
      let T = 0;
      for (; x.length > 0; ) {
        const A = x.pop();
        if (!A) break;
        const [$, F] = A;
        if ($ < 0 || $ >= n || F < 0 || F >= t) continue;
        const j = F * n + $;
        R.has(j) || (((L = h[F]) == null ? void 0 : L.charAt($)) ?? ".") === E && (R.add(j), u($, F, C), T++, x.push([$ + 1, F], [$ - 1, F], [$, F + 1], [$, F - 1]));
      }
      return d(), p(), T;
    },
    clear() {
      g(), h = Array.from({ length: t }, () => ".".repeat(n)), d(), p();
    },
    resize(a, S) {
      const v = Math.max(4, Math.min(64, Math.round(a))), C = Math.max(4, Math.min(64, Math.round(S)));
      g();
      const E = [];
      for (let x = 0; x < C; x++) {
        const R = h[x] ?? "";
        let T = "";
        for (let I = 0; I < v; I++)
          T += I < R.length ? R.charAt(I) : ".";
        E.push(T);
      }
      n = v, t = C, h = E, d(), p();
    },
    undo() {
      var S;
      const a = c.pop();
      return a ? (i.push([...h]), h = a, t = h.length, n = ((S = h[0]) == null ? void 0 : S.length) ?? n, d(), p(), !0) : !1;
    },
    redo() {
      var S;
      const a = i.pop();
      return a ? (c.push([...h]), h = a, t = h.length, n = ((S = h[0]) == null ? void 0 : S.length) ?? n, d(), p(), !0) : !1;
    },
    render: d,
    destroy() {
      y(), c.length = 0, i.length = 0;
    }
  };
}
function No(e, n) {
  const { state: t, dom: o, domCleanups: r, managedCanvases: s, renderer: l } = n, f = e.createElement("div");
  f.style.cssText = "display:flex;flex-direction:column;gap:8px;";
  const k = "auto", h = "auto";
  let c = "semantic_cq";
  const i = e.createElement("div");
  i.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
  const b = e.createElement("input");
  b.type = "file", b.accept = "image/*", b.style.cssText = "font-size:12px;color:#f7f1e1;";
  const _ = (d, y, a, S) => {
    const v = ho(d, y, a, {
      gridSize: k,
      maxColors: h,
      splitMode: c,
      name: S
    });
    t.pendingImgRig = v.rig, o.imgPreviewCanvas && Ge(l, v.rig, o.imgPreviewCanvas, { pixelScale: 3 }), o.imgStatsEl && (o.imgStatsEl.textContent = `${v.stats.logicalW}×${v.stats.logicalH} · ${v.stats.colorCount}色 · ${v.stats.layerCount}图层 (${v.stats.splitMode})`), n.setStatus(`已完成图像量化拆分 (${v.stats.layerCount} 层)`, "ok");
  }, M = () => {
    var a;
    const d = (a = b.files) == null ? void 0 : a[0];
    if (!d) return;
    const y = new FileReader();
    y.onload = () => {
      const S = e.createElement("img");
      S.onload = () => {
        const v = e.createElement("canvas"), C = Math.max(1, S.naturalWidth || S.width || 32), E = Math.max(1, S.naturalHeight || S.height || 32);
        v.width = C, v.height = E;
        const x = v.getContext("2d");
        if (x) {
          x.drawImage(S, 0, 0, C, E);
          const R = x.getImageData(0, 0, C, E).data;
          _(R, C, E, d.name.replace(/\.[^.]+$/, "") || "参考图");
        }
        v.width = 0, v.height = 0;
      }, S.src = String(y.result ?? "");
    }, y.readAsDataURL(d);
  };
  b.addEventListener("change", M), r.push(() => b.removeEventListener("change", M));
  const w = e.createElement("select");
  w.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const g = ["semantic_cq", "skeletal_3", "single"];
  for (const d of g) {
    const y = e.createElement("option");
    y.value = d, y.textContent = d, w.appendChild(y);
  }
  const p = () => {
    const d = g.find((y) => y === w.value);
    d && (c = d);
  };
  w.addEventListener("change", p), r.push(() => w.removeEventListener("change", p)), i.appendChild(b), i.appendChild(w), i.appendChild(
    me(
      e,
      "样例像素图测试",
      () => {
        const d = Ao(24);
        _(d.data, d.width, d.height, "样例参考图");
      },
      "default",
      r
    )
  ), i.appendChild(
    me(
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
  const u = e.createElement("canvas");
  u.style.cssText = "width:120px;height:120px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;", s.add(u), o.imgPreviewCanvas = u, f.appendChild(u);
  const m = e.createElement("div");
  return m.textContent = "等待上传参考图或运行样例像素图量化。", m.style.cssText = "font-size:12px;color:#b8b0cc;", o.imgStatsEl = m, f.appendChild(m), f;
}
function Oo(e, n) {
  const {
    options: t,
    state: o,
    dom: r,
    domCleanups: s,
    managedCanvases: l,
    renderer: f,
    reservedSlots: k,
    painterConfig: h
  } = n, c = e.createElement("div");
  c.style.cssText = "display:flex;flex-direction:column;gap:8px;";
  const i = e.createElement("div");
  i.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
  const b = e.createElement("select");
  b.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const _ = ["character_token", "world_pack_asset"];
  for (const v of _) {
    const C = e.createElement("option");
    C.value = v, C.textContent = v === "character_token" ? "角色立绘" : "世界观秘宝资产", b.appendChild(C);
  }
  const M = () => {
    const v = _.find((C) => C === b.value);
    v && (o.subCreationMode = v);
  };
  b.addEventListener("change", M), s.push(() => b.removeEventListener("change", M));
  const w = e.createElement("select");
  w.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const g = [
    "full_rig",
    "part_patch",
    "weaponVariants",
    "items",
    "vfx"
  ];
  for (const v of g) {
    const C = e.createElement("option");
    C.value = v, C.textContent = v, w.appendChild(C);
  }
  const p = () => {
    const v = g.find((C) => C === w.value);
    v && (o.subSubMode = v);
  };
  w.addEventListener("change", p), s.push(() => w.removeEventListener("change", p)), i.appendChild(b), i.appendChild(w), c.appendChild(i);
  const u = e.createElement("textarea");
  u.rows = 3, u.placeholder = "描述要绘制的角色或道具外观（例如：银发披风女骑士）", u.style.cssText = "width:100%;box-sizing:border-box;padding:6px;border-radius:4px;border:1px solid #493f63;background:#14111d;color:#f7f1e1;font-size:12px;";
  const m = () => {
    o.subPromptText = u.value;
  };
  u.addEventListener("input", m), s.push(() => u.removeEventListener("input", m)), c.appendChild(u);
  const d = e.createElement("div");
  d.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;", d.appendChild(
    me(
      e,
      "离线 Mock 验算",
      () => {
        const v = n.getController().runMockAiPaint(o.subPromptText || "旅人素体");
        v.ok && v.rig ? (o.pendingSubRig = v.rig, r.subPreviewCanvas && Ge(f, v.rig, r.subPreviewCanvas, { pixelScale: 3 }), r.subStatsEl && (r.subStatsEl.textContent = v.message), n.setStatus(v.message, "ok")) : (r.subStatsEl && (r.subStatsEl.textContent = v.message), n.setStatus(v.message, "err"));
      },
      "primary",
      s
    )
  ), d.appendChild(
    me(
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
            const v = Mt({
              creationMode: o.subCreationMode,
              subMode: o.subSubMode,
              prompt: o.subPromptText || "像素角色",
              extraPrompt: o.subExtraPrompt,
              baseRig: o.subSubMode === "part_patch" ? o.currentRig : null,
              reservedSlots: k.get()
            }), C = await t.painterFetcher.callLlm(h, v), E = Wt(C, {
              creationMode: o.subCreationMode,
              subMode: o.subSubMode,
              baseRig: o.subSubMode === "part_patch" ? o.currentRig : null
            });
            o.pendingSubRig = E.rig, r.subPreviewCanvas && Ge(f, E.rig, r.subPreviewCanvas, { pixelScale: 3 });
            const x = `AI 生成完成: ${E.rig.name} (${E.rig.layers.length}层)`;
            r.subStatsEl && (r.subStatsEl.textContent = x), n.setStatus(x, "ok");
          } catch (v) {
            const C = v instanceof Error ? v.message : String(v);
            r.subStatsEl && (r.subStatsEl.textContent = `AI 调用失败: ${C}`), n.setStatus(`AI 调用失败: ${C}`, "err");
          } finally {
            o.subBusy = !1;
          }
        }
      },
      "default",
      s
    )
  ), d.appendChild(
    me(
      e,
      "预览 Prompt",
      () => {
        if (!r.subPromptPreviewEl) return;
        if (r.subPromptPreviewEl.style.display !== "none") {
          r.subPromptPreviewEl.style.display = "none";
          return;
        }
        const C = k.get(), E = o.subCreationMode === "character_token" && o.subSubMode === "full_rig" ? qn(o.subPromptText || "创作像素角色", {
          aestheticRuleText: C.aestheticRuleSlot,
          isolatedRefText: C.isolatedRefSlot,
          extraPrompt: o.subExtraPrompt
        }) : Mt({
          creationMode: o.subCreationMode,
          subMode: o.subSubMode,
          prompt: o.subPromptText || "像素资产",
          extraPrompt: o.subExtraPrompt,
          baseRig: o.subSubMode === "part_patch" ? o.currentRig : null,
          reservedSlots: C
        });
        r.subPromptPreviewEl.textContent = E.map((x) => `[${x.role}]
${x.content}`).join(`

`), r.subPromptPreviewEl.style.display = "block";
      },
      "default",
      s
    )
  ), d.appendChild(
    me(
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
      s
    )
  ), c.appendChild(d);
  const y = e.createElement("canvas");
  y.style.cssText = "width:120px;height:120px;image-rendering:pixelated;border:1px solid #594b7a;background:#14111d;border-radius:4px;", l.add(y), r.subPreviewCanvas = y, c.appendChild(y);
  const a = e.createElement("div");
  a.textContent = "等待生成预览（配置仅保留在内存中，不落盘任何密钥）。", a.style.cssText = "font-size:12px;color:#b8b0cc;", r.subStatsEl = a, c.appendChild(a);
  const S = e.createElement("pre");
  return S.style.cssText = "display:none;max-height:180px;overflow:auto;padding:8px;border:1px solid #3c3354;background:#120f1a;color:#c7bedb;font-size:11px;white-space:pre-wrap;margin:0;", r.subPromptPreviewEl = S, c.appendChild(S), c;
}
function Do(e, n) {
  const { state: t, dom: o, domCleanups: r, managedCanvases: s } = n, l = e.createElement("div");
  l.style.cssText = "display:flex;flex-direction:column;gap:8px;align-items:flex-start;";
  const f = e.createElement("canvas");
  f.style.cssText = "width:220px;height:220px;image-rendering:pixelated;border:1px solid #e6b245;background:#14111d;border-radius:4px;", s.add(f), o.stagePreviewCanvas = f, l.appendChild(f);
  const k = e.createElement("div");
  k.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;align-items:center;";
  const h = ["idle", "float", "none"], c = e.createElement("select");
  c.style.cssText = "padding:4px 6px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  for (const M of h) {
    const w = e.createElement("option");
    w.value = M, w.textContent = `姿态:${M}`, M === t.stageAnimPreset && (w.selected = !0), c.appendChild(w);
  }
  const i = () => {
    const M = h.find((w) => w === c.value);
    M && (t.stageAnimPreset = M, n.renderStagePreview(0));
  };
  c.addEventListener("change", i), r.push(() => c.removeEventListener("change", i)), k.appendChild(c), k.appendChild(
    me(
      e,
      "播放/暂停",
      () => {
        t.stagePlaying = !t.stagePlaying, t.stagePlaying ? n.startAnimLoopIfNeeded() : n.stopAnimLoop(), n.setStatus(t.stagePlaying ? "舞台动画播放中" : "舞台动画已暂停", "info");
      },
      "primary",
      r
    )
  ), k.appendChild(
    me(
      e,
      "重播",
      () => {
        t.rafStartMs = Date.now(), t.stagePlaying = !0, n.startAnimLoopIfNeeded();
      },
      "default",
      r
    )
  ), l.appendChild(k);
  const b = e.createElement("input");
  b.type = "text", b.placeholder = "可选：输入演出文本供宿主 stagePreview.previewTheaterText 预览", b.style.cssText = "width:100%;max-width:420px;box-sizing:border-box;padding:5px 8px;border-radius:4px;border:1px solid #493f63;background:#1a1626;color:#f7f1e1;font-size:12px;";
  const _ = () => {
    t.stageTheaterText = b.value, n.renderStagePreview(0);
  };
  return b.addEventListener("input", _), r.push(() => b.removeEventListener("input", _)), l.appendChild(b), l;
}
function Ho(e = {}, n = {}) {
  var K, ne;
  const t = e.palette ?? tn(), o = nn(), r = e.worldAdapters ?? pn(), s = e.spriteBank ?? Ro(), l = e.worldPackStore ?? Eo(), f = mn(e.partStorage), k = yn({ lutCacheSize: 32, frameCacheSize: 96 }), h = gn({
    syntaxRuleSlot: Pn(null, { includeAesthetics: !1 }),
    aestheticRuleSlot: "1. CQ二头身3/4朝右非对称张力；2. 色块聚类去锯齿；3. 按材质切换rimStyle；4. 4阶明暗零死黑。",
    isolatedRefSlot: ""
  }), c = { ...bn }, i = {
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
    bpHeadBase: wt[1],
    bpFaceSlot: vt[0],
    bpPoseState: Ut[0],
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
  let b = null, _ = null, M = Yt((P) => {
    i.lastStatusMessage = P;
  });
  const w = [], g = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), m = {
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
  }, y = (n.createFreeDraw ?? $o)({
    doc: e.doc,
    width: 16,
    height: 16,
    palette: Ht(i.currentRig),
    initialGrid: nt((ne = i.currentRig.layers[0]) == null ? void 0 : ne.grid, 16, 16)
  });
  function a(P, B = "info") {
    i.lastStatusMessage = P, m.statusBarEl && (m.statusBarEl.textContent = P, m.statusBarEl.style.color = B === "err" ? "#ff9b9b" : B === "warn" ? "#ffd97d" : B === "ok" ? "#98f0b8" : "#d6cee8");
  }
  function S() {
    try {
      const P = Un(i.currentRig);
      return i.lastSemantic1D = P.isolatedText, i.lastSemantic1D;
    } catch {
      return i.lastSemantic1D;
    }
  }
  function v() {
    const P = i.currentRig.layers[i.activeLayerIndex] ?? i.currentRig.layers[0];
    if (!P) return;
    const B = nt(P.grid, 16, 16);
    y.setGrid(B, Ht(i.currentRig));
  }
  function C() {
    const P = i.currentRig.layers[i.activeLayerIndex];
    if (!P) return;
    const B = [...y.getGrid()], q = i.currentRig.layers.map(
      (Q, Z) => Z === i.activeLayerIndex ? { ...Q, grid: B } : Q
    );
    i.currentRig = Pe({ ...i.currentRig, layers: q }), k.clearCache(), j(), a(`已将画板像素写回图层「${P.name || P.id}」`, "ok");
  }
  function E(P) {
    r.unregister(P.packId), P.enabled && (r.register(P.packId, {
      label: P.label,
      items: Object.values(P.items),
      weaponVariants: Object.values(P.weaponVariants),
      vfx: Object.values(P.vfx)
    }), r.enablePack(P.packId));
  }
  function x(P = 0) {
    if (!m.charPreviewCanvas || i.disposed) return;
    const B = i.stageAnimPreset === "none" ? i.currentRig : _t(i.currentRig, P, i.stageAnimPreset);
    Ge(k, B, m.charPreviewCanvas, {
      pixelScale: 4,
      outlineMode: i.currentRig.outlineMode,
      outlineRatio: i.currentRig.outlineRatio,
      timeSec: P
    });
  }
  function R(P) {
    var Z;
    if (!m.stagePreviewCanvas || i.disposed) return;
    const B = e.stagePreview;
    if (i.stageTheaterText.trim().length > 0 && (B != null && B.previewTheaterText) && B.previewTheaterText(m.stagePreviewCanvas, i.stageTheaterText, P) || (Z = B == null ? void 0 : B.previewRig) != null && Z.call(B, m.stagePreviewCanvas, i.currentRig, P))
      return;
    const q = P / 1e3, Q = i.stageAnimPreset === "none" ? i.currentRig : _t(i.currentRig, q, i.stageAnimPreset);
    Ge(k, Q, m.stagePreviewCanvas, {
      pixelScale: 5,
      outlineMode: i.currentRig.outlineMode,
      outlineRatio: i.currentRig.outlineRatio,
      timeSec: q
    });
  }
  function T() {
    i.rafId !== 0 && (typeof cancelAnimationFrame == "function" && cancelAnimationFrame(i.rafId), i.rafId = 0);
  }
  function I() {
    if (T(), i.disposed || !b || !i.stagePlaying || i.activeTab !== "stage" && i.activeTab !== "char") return;
    if (typeof requestAnimationFrame != "function") {
      x(0), R(0);
      return;
    }
    i.rafStartMs = Date.now();
    const P = () => {
      if (i.disposed || !b || !i.stagePlaying) {
        i.rafId = 0;
        return;
      }
      const B = Date.now() - i.rafStartMs;
      if (i.activeTab === "char")
        x(B / 1e3);
      else if (i.activeTab === "stage")
        R(B);
      else {
        i.rafId = 0;
        return;
      }
      i.rafId = requestAnimationFrame(P);
    };
    i.rafId = requestAnimationFrame(P);
  }
  function L() {
    if (!m.spriteListHost || !b) return;
    const P = e.doc ?? b.ownerDocument;
    if (!P) return;
    Ke(m.spriteListHost);
    const B = s.listTokens();
    if (B.length === 0) {
      const q = P.createElement("div");
      q.textContent = "立绘库暂无记录，可点击上方按钮保存当前角色。", q.style.cssText = "font-size:12px;color:#8c83a3;", m.spriteListHost.appendChild(q);
      return;
    }
    for (const q of B) {
      const Q = P.createElement("div");
      Q.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;";
      const Z = P.createElement("span");
      Z.textContent = `${q.name} (${q.rig.layers.length}层 · ${q.rig.stageW}×${q.rig.stageH})`, Z.style.cssText = "font-size:12px;color:#f7f1e1;";
      const O = P.createElement("div");
      O.style.cssText = "display:flex;gap:6px;", O.appendChild(
        me(
          P,
          "载入",
          () => {
            V.setCurrentRig(q.rig, q.name), a(`已载入立绘「${q.name}」`, "ok");
          },
          "primary",
          w
        )
      ), O.appendChild(
        me(
          P,
          "删除",
          () => {
            s.removeToken(q.id), L(), a(`已移除立绘「${q.name}」`, "info");
          },
          "danger",
          w
        )
      ), Q.appendChild(Z), Q.appendChild(O), m.spriteListHost.appendChild(Q);
    }
  }
  function A() {
    if (!m.partListHost || !b) return;
    const P = e.doc ?? b.ownerDocument;
    if (!P) return;
    Ke(m.partListHost);
    const B = f.listParts();
    if (B.length === 0) {
      const q = P.createElement("div");
      q.textContent = "部件库为空，可点击「拆入当前角色图层」收集可复用部件。", q.style.cssText = "font-size:12px;color:#8c83a3;", m.partListHost.appendChild(q);
      return;
    }
    for (const q of B) {
      const Q = P.createElement("div");
      Q.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;";
      const Z = ht(q.grid), O = P.createElement("span");
      O.textContent = `[${f.SLOT_LABELS[q.slot]}] ${q.name} (${Z.gw}×${Z.gh})`, O.style.cssText = "font-size:12px;color:#f7f1e1;";
      const re = me(
        P,
        "删除",
        () => {
          f.removePart(q.id), A(), a(`已删除部件「${q.name}」`, "info");
        },
        "danger",
        w
      );
      Q.appendChild(O), Q.appendChild(re), m.partListHost.appendChild(Q);
    }
  }
  function $() {
    if (!m.worldPackHost || !b) return;
    const P = e.doc ?? b.ownerDocument;
    if (!P) return;
    Ke(m.worldPackHost);
    const B = P.createElement("div");
    B.textContent = `已启用世界观适配器 · 道具:${r.getActiveItems().length} · 武器:${r.getActiveWeaponVariants().length} · 特效:${r.getActiveVfx().length}`, B.style.cssText = "font-size:12px;color:#e6b245;margin-bottom:6px;", m.worldPackHost.appendChild(B);
    const q = P.createElement("div");
    q.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;";
    const Q = new Set(r.getEnabledPackIds());
    for (const O of r.list()) {
      const re = Q.has(O.id);
      q.appendChild(
        me(
          P,
          `${re ? "✓ " : ""}${O.label}`,
          () => {
            r.togglePack(O.id), $();
          },
          re ? "primary" : "default",
          w
        )
      );
    }
    m.worldPackHost.appendChild(q);
    const Z = l.listPacks();
    if (!i.activeWorldPackId && Z[0] && (i.activeWorldPackId = Z[0].packId), Z.length === 0) {
      const O = P.createElement("div");
      O.textContent = "暂无自定义秘宝包，可点击「+ 新建秘宝包」。", O.style.cssText = "font-size:12px;color:#8c83a3;", m.worldPackHost.appendChild(O);
      return;
    }
    for (const O of Z) {
      const re = P.createElement("div");
      re.style.cssText = "display:flex;flex-direction:column;gap:6px;padding:8px;border:1px solid #3c3354;border-radius:4px;background:#1e192e;margin-bottom:6px;";
      const ie = P.createElement("div");
      ie.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;";
      const ce = P.createElement("span"), fe = Object.keys(O.items).length, he = Object.keys(O.weaponVariants).length, ve = Object.keys(O.vfx).length;
      ce.textContent = `${O.label} · 道具${fe} / 武器${he} / 特效${ve}`, ce.style.cssText = "font-size:12px;color:#f7f1e1;font-weight:600;";
      const ge = P.createElement("div");
      ge.style.cssText = "display:flex;gap:6px;", ge.appendChild(
        me(
          P,
          O.enabled ? "已启用" : "已停用",
          () => {
            const be = {
              ...O,
              enabled: !O.enabled,
              updatedAt: Date.now()
            };
            l.savePack(be), E(be), $();
          },
          O.enabled ? "primary" : "default",
          w
        )
      ), ge.appendChild(
        me(
          P,
          "存入当前Rig为武器",
          () => {
            const be = `wep_${Date.now().toString(36)}`, Se = {
              id: be,
              label: i.activeRigName,
              name: i.activeRigName,
              matchRegex: i.activeRigName,
              toneKey: i.bpToneKey,
              rig: Ee(i.currentRig),
              parentWeaponKey: "blade_sword",
              motionPreset: "melee_sweep",
              autoRoute: !0
            }, H = {
              ...O,
              updatedAt: Date.now(),
              weaponVariants: {
                ...O.weaponVariants,
                [be]: Se
              }
            };
            l.savePack(H), E(H), $(), a(`已将「${i.activeRigName}」存入秘宝包「${O.label}」`, "ok");
          },
          "default",
          w
        )
      ), ge.appendChild(
        me(
          P,
          "删除",
          () => {
            l.removePack(O.packId), r.unregister(O.packId), i.activeWorldPackId === O.packId && (i.activeWorldPackId = null), $(), a(`已删除秘宝包「${O.label}」`, "info");
          },
          "danger",
          w
        )
      ), ie.appendChild(ce), ie.appendChild(ge), re.appendChild(ie), m.worldPackHost.appendChild(re);
    }
  }
  function F() {
    if (!m.freeDrawLayerSel || !b) return;
    const P = e.doc ?? b.ownerDocument;
    P && (Ke(m.freeDrawLayerSel), i.currentRig.layers.forEach((B, q) => {
      var O;
      const Q = P.createElement("option");
      Q.value = String(q);
      const Z = ht(B.grid);
      Q.textContent = `${q + 1}. ${B.name || B.id} (${Z.gw}×${Z.gh})`, q === i.activeLayerIndex && (Q.selected = !0), (O = m.freeDrawLayerSel) == null || O.appendChild(Q);
    }));
  }
  function j() {
    i.activeLayerIndex >= i.currentRig.layers.length && (i.activeLayerIndex = Math.max(0, i.currentRig.layers.length - 1));
    const P = S();
    m.semanticTextarea && (m.semanticTextarea.value = P), m.charInfoEl && (m.charInfoEl.textContent = `${i.activeRigName} · ${i.currentRig.stageW}×${i.currentRig.stageH} · ${i.currentRig.layers.length} 图层 · 描边:${i.currentRig.outlineMode}`), x(0), R(0), L(), A(), $(), F();
  }
  function ee() {
    for (const [P, B] of p.entries()) {
      const q = P === i.activeTab;
      B.style.background = q ? "#4e3e72" : "#221c33", B.style.borderColor = q ? "#e6b245" : "#3f3659", B.style.color = q ? "#fff4c4" : "#c7bedb", B.setAttribute("aria-selected", q ? "true" : "false");
    }
    for (const [P, B] of u.entries())
      B.style.display = P === i.activeTab ? "flex" : "none";
    i.activeTab === "freedraw" ? (v(), y.render()) : i.activeTab === "part" ? A() : i.activeTab === "worldpack" && $(), I();
  }
  function te() {
    for (T(); w.length > 0; ) {
      const P = w.pop();
      P && P();
    }
    y.destroy(), M.destroy();
    for (const P of g)
      P.width = 0, P.height = 0;
    g.clear(), _ && (_.destroy && _.destroy(), _.root.parentNode && _.root.parentNode.removeChild(_.root), _ = null), p.clear(), u.clear(), m.statusBarEl = null, m.charPreviewCanvas = null, m.stagePreviewCanvas = null, m.semanticTextarea = null, m.charInfoEl = null, m.spriteListHost = null, m.partListHost = null, m.worldPackHost = null, m.freeDrawLayerSel = null, m.imgPreviewCanvas = null, m.imgStatsEl = null, m.subPreviewCanvas = null, m.subStatsEl = null, m.subPromptPreviewEl = null, b = null;
  }
  for (const P of l.listPacks())
    E(P);
  S();
  const N = {
    options: e,
    activePalette: t,
    worldAdapters: r,
    spriteBank: s,
    worldPackStore: l,
    partLib: f,
    renderer: k,
    reservedSlots: h,
    painterConfig: c,
    freeDraw: y,
    state: i,
    dom: m,
    domCleanups: w,
    managedCanvases: g,
    getDialogApi: () => M,
    getController: () => V,
    setStatus: a,
    syncFreeDrawFromActiveLayer: v,
    commitFreeDrawToActiveLayer: C,
    syncWorldPackToRegistry: E,
    renderStagePreview: R,
    stopAnimLoop: T,
    startAnimLoopIfNeeded: I,
    refreshPartLibUI: A,
    refreshWorldPackUI: $,
    refreshAllViews: j
  }, V = {
    mount(P) {
      if (i.disposed)
        throw new Error("WorkshopShellController has been disposed");
      te();
      const B = e.doc ?? P.ownerDocument;
      if (!B)
        throw new Error("WorkshopShell requires a valid DOM Document");
      if (b = P, n.createLayout)
        _ = n.createLayout(B, {
          title: "MVU 像素工坊",
          onClose: e.onClose
        });
      else {
        const O = B.createElement("div");
        O.style.cssText = "display:flex;flex-direction:column;gap:8px;padding:12px;background:#181425;color:#f7f1e1;font-family:sans-serif;border:1px solid #3c3354;border-radius:6px;";
        const re = B.createElement("div");
        re.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;";
        const ie = B.createElement("div");
        ie.textContent = "MVU 像素工坊", ie.style.cssText = "font-size:14px;font-weight:700;color:#e6b245;", re.appendChild(ie), e.onClose && re.appendChild(
          me(B, "关闭", () => {
            var ve;
            return (ve = e.onClose) == null ? void 0 : ve.call(e);
          }, "default", w)
        );
        const ce = B.createElement("div");
        ce.style.cssText = "display:flex;flex-wrap:wrap;gap:6px;";
        const fe = B.createElement("div");
        fe.style.cssText = "display:flex;flex-direction:column;gap:10px;";
        const he = B.createElement("div");
        he.style.cssText = "font-size:12px;color:#b8b0cc;padding-top:4px;border-top:1px solid #2c2540;", he.textContent = i.lastStatusMessage, O.appendChild(re), O.appendChild(ce), O.appendChild(fe), O.appendChild(he), _ = { root: O, tabsHost: ce, bodyHost: fe, statusEl: he };
      }
      P.appendChild(_.root), m.statusBarEl = _.statusEl ?? null, M = n.createDialog ? n.createDialog(B, _.root) : Yt(a);
      const q = _.tabsHost ?? _.root, Q = _.bodyHost ?? _.root;
      for (const O of Dt) {
        const re = me(
          B,
          O.label,
          () => V.setActiveTab(O.id),
          "default",
          w
        );
        re.setAttribute("data-workshop-tab", O.id), p.set(O.id, re), q.appendChild(re);
      }
      const Z = {
        char: To(B, N),
        part: Io(B, N),
        worldpack: Po(B, N),
        freedraw: Lo(B, N),
        img2rig: No(B, N),
        subapi: Oo(B, N),
        stage: Do(B, N)
      };
      for (const O of Dt) {
        const re = Z[O.id];
        re.setAttribute("data-workshop-panel", O.id), u.set(O.id, re), Q.appendChild(re);
      }
      return j(), ee(), () => {
        te();
      };
    },
    getStateSummary() {
      return {
        activeTab: i.activeTab,
        activeRigName: i.activeRigName,
        activeLayerIndex: i.activeLayerIndex,
        layerCount: i.currentRig.layers.length,
        spriteTokenCount: s.listTokens().length,
        worldPackCount: l.listPacks().length,
        semantic1DLength: i.lastSemantic1D.length
      };
    },
    setActiveTab(P) {
      i.activeTab = P, ee();
    },
    getCurrentRig() {
      return Ee(i.currentRig);
    },
    setCurrentRig(P, B) {
      const q = Pe(Ee(P));
      typeof B == "string" && B.trim().length > 0 && (q.name = B.trim()), i.currentRig = q, i.activeRigName = i.currentRig.name || i.activeRigName, i.activeLayerIndex = 0, k.clearCache(), j(), i.activeTab === "freedraw" && v();
    },
    exportSemantic1D() {
      return S();
    },
    importSemantic1D(P) {
      const B = String(P || "").trim();
      if (!B)
        return { ok: !1, error: "1D 语义文本为空" };
      try {
        const q = gt(t), Q = mt(B, null, { rigLib: q });
        At(Q.rig, { autoFix: !0 });
        const Z = Bt(Q.rig);
        return Z.ok ? (V.setCurrentRig(Q.rig, Q.rig.name), { ok: !0 }) : { ok: !1, error: Z.errors.join("; ") || "Rig 校验失败" };
      } catch (q) {
        return { ok: !1, error: q instanceof Error ? q.message : String(q) };
      }
    },
    saveCurrentToSpriteBank(P) {
      const B = (P ?? i.activeRigName).trim() || "未命名角色", Q = {
        id: `sprite_${B}_${Date.now().toString(36)}`,
        name: B,
        rig: Ee(i.currentRig),
        toneKey: i.bpToneKey,
        updatedAt: Date.now()
      };
      return s.saveToken(Q), L(), Q;
    },
    runMockAiPaint(P) {
      const B = String(P || "").trim() || "像素旅人";
      try {
        if (i.subCreationMode === "character_token" && i.subSubMode === "full_rig") {
          const Z = Kn(B, h.get().isolatedRefSlot), O = gt(t), re = mt(Z, null, { rigLib: O }), ie = At(re.rig, { autoFix: !0 });
          return i.pendingSubRig = re.rig, {
            ok: !0,
            rig: Ee(re.rig),
            message: `离线 Mock 验算成功: ${re.rig.name} (${re.rig.layers.length}层 · ${ie.summary})`
          };
        }
        const q = xn(B, i.subCreationMode, i.subSubMode), Q = Wt(q, {
          creationMode: i.subCreationMode,
          subMode: i.subSubMode,
          baseRig: i.subSubMode === "part_patch" ? i.currentRig : null
        });
        if (i.pendingSubRig = Q.rig, "assetType" in Q && "entry" in Q) {
          const Z = Q.assetType;
          return {
            ok: !0,
            rig: Ee(Q.rig),
            message: `离线 Mock 秘宝资产验算成功 (${Z}): ${Q.entry.label}`
          };
        }
        return {
          ok: !0,
          rig: Ee(Q.rig),
          message: `离线 Mock 验算成功: ${Q.rig.name} (${Q.rig.layers.length}层)`
        };
      } catch (q) {
        return { ok: !1, message: `离线 Mock 验算失败: ${q instanceof Error ? q.message : String(q)}` };
      }
    },
    getFreeDraw() {
      return y;
    },
    dispose() {
      i.disposed || (i.disposed = !0, te(), k.dispose(), f.destroy());
    }
  };
  return V;
}
const Yo = "view-studio-paint", Xo = "studio-paint";
function Bo() {
  return {
    createLayout: (e, n) => {
      const t = yo(e, {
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
    createDialog: (e, n) => Qt(e, n ?? e.body),
    createFreeDraw: (e) => Mo(e)
  };
}
function on(e = {}) {
  return Ho(e, Bo());
}
async function Vo(e = {}) {
  return on(e);
}
function Go(e = {}) {
  let n = null, t = null;
  const o = () => {
    t && (t(), t = null), n && (n.dispose(), n = null);
  }, r = (s, l) => {
    o();
    const f = s, k = f.ownerDocument, h = e.controller ?? on({
      ...e,
      doc: k
    });
    e.controller || (n = h);
    const c = h.mount(f), i = l.subscribe(() => {
    }), b = () => {
      i(), c();
    };
    return t = b, b;
  };
  return {
    id: e.viewId ?? Yo,
    pluginId: e.pluginId ?? Xo,
    slot: e.slot ?? "drawer_tab",
    title: e.title ?? "1D 像素工坊",
    socketVersion: wn,
    mount: r,
    unmount: o
  };
}
export {
  Pt as DEFAULT_FREEDRAW_PALETTE,
  zo as FREE_DRAW_VER,
  Xo as STUDIO_PAINT_PLUGIN_ID,
  Yo as STUDIO_PAINT_VIEW_ID,
  go as WORKSHOP_CSS_TEXT,
  jo as WORKSHOP_SHELL_VER,
  mo as WORKSHOP_TABS,
  po as WORKSHOP_TEMPLATE_VER,
  Bo as createDefaultWorkshopDeps,
  nn as createDefaultWorkshopRig,
  Mo as createFreeDrawStudio,
  Ro as createInMemorySpriteBank,
  Eo as createInMemoryWorldPackStore,
  Qt as createStudioDialog,
  Go as createStudioPaintCustomView,
  on as createStudioPaintWorkshop,
  yo as createWorkshopLayout,
  Ho as createWorkshopShell,
  Vo as loadStudioPaintWorkshop
};
