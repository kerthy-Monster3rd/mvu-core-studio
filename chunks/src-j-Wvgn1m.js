import { i as ct, c as Dl, m as _i, a as Tl, b as Ol, d as Al, g as Il, h as Lt, e as Et, f as wi, j as Bl, k as Wi, l as ji, n as Pl, o as Nl, p as zi, q as xt, P as Ki, r as Ui, s as Ei, B as Gl, t as Hl, u as qi, v as $l, W as Ji, w as ti, x as Bi, y as Vl, C as fi, z as Qi, A as Yl, D as Xl } from "./subapiPainter-CDNA8dzC.js";
import { C as Fl, S as Wl } from "./index-BdH_AlN6.js";
function $e(y, o = 0) {
  const R = Number(y);
  return Number.isFinite(R) ? Math.round(R) : o;
}
function Jt(y) {
  if (y == null || y === "") return null;
  const o = Number(y);
  return Number.isFinite(o) ? Math.round(o) : null;
}
function Tt(y) {
  return String(y ?? "").replace(/【[^】]*】/g, "").replace(/[（(][^）)]*[）)]/g, "").trim();
}
const jl = Object.freeze([
  { tier: 4, label: "传说", re: /传说|至臻|绝世|神话|LEGENDARY/i },
  { tier: 3, label: "史诗", re: /史诗|特装|军规|圣遗|EPIC/i },
  { tier: 2, label: "稀有", re: /稀有|唯一|特制|定制|军用|精铸|RARE|UNIQUE/i },
  { tier: 1, label: "精良", re: /精良|优秀|强化|改良|战术|UNCOMMON|FINE/i },
  { tier: 0, label: "普通", re: /普通|制式|破损|劣质|COMMON/i }
]);
function Di(y) {
  const o = String(y ?? "");
  for (const R of jl)
    if (R.re.test(o)) return { tier: R.tier, label: R.label };
  return { tier: 0, label: "普通" };
}
function zl(y) {
  const o = String(y ?? "");
  return /[重巨阔大]|双手|重型|巨型/.test(o) ? "heavy" : /[轻短细匕]|双持|速|疾|迅/.test(o) ? "light" : "std";
}
const Ul = Object.freeze({
  form: ["斩击", "穿刺", "钝击", "射击", "弹幕", "护盾", "治疗", "召唤", "控制", "异变"],
  elem: ["无", "火", "冰", "雷", "毒", "光", "暗", "精神"],
  mech: ["单体", "AOE", "连击", "DOT", "穿盾真伤"]
}), ql = {
  斩击: "斩击",
  劈砍: "斩击",
  挥砍: "斩击",
  剑气: "斩击",
  穿刺: "穿刺",
  突刺: "穿刺",
  贯通: "穿刺",
  钝击: "钝击",
  重砸: "钝击",
  震击: "钝击",
  格斗: "钝击",
  射击: "射击",
  箭射: "射击",
  弩射: "射击",
  枪击: "射击",
  狙击: "射击",
  霰弹: "射击",
  弹幕: "弹幕",
  齐射: "弹幕",
  扫射: "弹幕",
  箭雨: "弹幕",
  投掷: "弹幕",
  召唤: "召唤",
  唤灵: "召唤",
  招唤: "召唤",
  护盾: "护盾",
  护罩: "护盾",
  屏障: "护盾",
  结界: "护盾",
  治疗: "治疗",
  治愈: "治疗",
  回血: "治疗",
  急救: "治疗",
  控制: "控制",
  定身: "控制",
  束缚: "控制",
  压制: "控制",
  禁锢: "控制",
  眩晕: "控制",
  异变: "异变",
  弹反: "异变",
  诅咒: "异变",
  改写: "异变"
}, Jl = {
  无: "无",
  物理: "无",
  火: "火",
  焰: "火",
  炎: "火",
  爆燃: "火",
  冰: "冰",
  霜: "冰",
  寒: "冰",
  雷: "雷",
  电: "雷",
  雷霆: "雷",
  毒: "毒",
  酸: "毒",
  蚀: "毒",
  腐蚀: "毒",
  光: "光",
  圣: "光",
  圣光: "光",
  圣辉: "光",
  暗: "暗",
  暗影: "暗",
  幽影: "暗",
  亡灵: "暗",
  精神: "精神",
  心灵: "精神",
  恐惧: "精神"
}, Ql = {
  单体: "单体",
  AOE: "AOE",
  aoe: "AOE",
  群体: "AOE",
  范围: "AOE",
  连击: "连击",
  多段: "连击",
  连射: "连击",
  DOT: "DOT",
  dot: "DOT",
  持续: "DOT",
  灼烧: "DOT",
  中毒: "DOT",
  流血: "DOT",
  穿盾真伤: "穿盾真伤",
  真伤: "穿盾真伤",
  无视护盾: "穿盾真伤"
};
function Zi(y) {
  const o = String(y ?? "");
  let R = null, k = null, J = null;
  const q = [], fe = /[[【]([^\]】]{1,36})[\]】]/g;
  let ce;
  for (; (ce = fe.exec(o)) !== null; ) {
    const te = (ce[1] ?? "").trim();
    if (!te) continue;
    const se = te.split(/[/|,，、\s+]+/).map((ye) => ye.trim()).filter(Boolean);
    let ie = !1;
    for (const ye of se) {
      const _e = ql[ye], ge = Jl[ye], S = Ql[ye];
      !R && _e ? (R = _e, ie = !0) : !k && ge ? (k = ge, ie = !0) : !J && S && (J = S, ie = !0);
    }
    ie && q.push(`[${te}]`);
  }
  return { form: R, elem: k, mech: J, explicit: !!(R || k || J), rawTag: q.join(" ") };
}
function hi(y, o) {
  const R = String(y ?? "").trim(), k = String(o ?? "").trim(), J = `${R} ${k}`, q = /免掷骰|自动生效|自动命中|必中|持续结算|部署生效|DOT|触发/.test(J) && !/\d*d\d+|成功/i.test(R);
  let fe = "d20", ce = 20, te = null, se = !1, ie = !1, ye = null, _e = "NONE", ge = null, S = null;
  const be = R.match(/d100\s*[（(]\s*(\d+)\s*[）)]/i), Ae = R.match(/2d6\s*[（(]\s*(\d+)\s*[,，+]\s*(\d+)\s*[）)]/i), Ie = R.match(/(\d+)\s*成功\s*(?:vs\s*(\d+))?/i), Te = R.match(/(\d*)d(\d+)\s*[（(]\s*(\d+)\s*[）)]/i);
  if (be) {
    fe = "d100", ce = 100, te = Jt(be[1]), ye = te;
    const M = R.match(/(?:<=|≤|vs)\s*(\d+)/i);
    M && (_e = "SKILL", ge = Jt(M[1]), ge !== null && te !== null && (S = ge - te)), se = te !== null && te <= 5 || /大成功|极难|暴击/i.test(J), ie = te !== null && te >= 96 || /大失败|失手/i.test(J);
  } else if (Ae) {
    fe = "2d6", ce = 6, te = $e(Ae[1], 0) + $e(Ae[2], 0);
    const M = R.match(/=\s*(-?\d+)/);
    ye = M ? $e(M[1], te) : te, _e = "PBTA", ge = 7, S = ye - 7, se = ye >= 10 || /完全成功|大成功|暴击/i.test(J), ie = ye <= 6 || /失手|大失败/i.test(J);
  } else if (Ie)
    fe = "pool", ce = 10, ye = $e(Ie[1], 0), Ie[2] && (_e = "CONTEST", ge = $e(Ie[2], 0), S = ye - ge), se = S !== null && S >= 3 || /大成功|暴击/i.test(J), ie = ye === 0 && /大失败|失手/i.test(J);
  else {
    Te && (ce = $e(Te[2], 20), te = Jt(Te[3])), se = ce === 20 && te === 20 || /自然\s*20|大成功|暴击|NAT\s*20/i.test(J), ie = ce === 20 && te === 1 || /自然\s*1|大失败|失手|NAT\s*1|FUMBLE/i.test(J);
    const M = R.match(/=\s*(-?\d+)/);
    ye = M ? Jt(M[1]) : null;
    const Y = R.match(/vs\s*(?:护甲(?:等级)?|AC)\s*[:：]?\s*(\d+)/i), U = R.match(/vs\s*(?:异常\s*)?DC\s*[:：]?\s*(\d+)/i), A = R.match(/vs\s*(?:对抗|敌方|目标)?\s*(\d+)/i);
    Y ? (_e = "AC", ge = Jt(Y[1])) : U ? (_e = "DC", ge = Jt(U[1])) : A && (_e = "CONTEST", ge = Jt(A[1])), ye !== null && ge !== null && (S = ye - ge);
  }
  let z = "hit";
  q ? z = "auto" : ie ? z = "fumble" : se ? z = "crit" : /闪避|未命中|落空|失败|格挡|抵挡|弹开|招架|偏斜|免疫|MISS|DODGE|BLOCK/i.test(k) ? z = "miss" : /命中|成功|生效|击中|击破|击杀|部署|恢复|施加|触发|弹反|HIT/i.test(k) ? z = "hit" : S !== null && (z = S >= 0 ? "hit" : "miss");
  const V = J.match(/(?:\+\s*优(?:势)?\s*(\d+)|优(?:势)?\s*\+\s*(\d+))/), t = J.match(/(?:-\s*劣(?:势)?\s*(\d+)|劣(?:势)?\s*-\s*(\d+))/), B = V ? Math.max(1, $e(V[1] || V[2], 1)) : t ? -Math.max(1, $e(t[1] || t[2], 1)) : /优势|双骰取高|\bADV\b/i.test(J) ? 1 : /劣势|双骰取低|\bDIS\b/i.test(J) ? -1 : 0;
  return {
    raw: R,
    system: fe,
    isAuto: q,
    dieSides: ce,
    naturalRoll: te,
    isNat20: se,
    isNat1: ie,
    advantageDelta: B,
    total: ye,
    rollTotal: ye,
    vsType: _e,
    targetVal: ge,
    margin: S,
    outcome: z
  };
}
function ki(y) {
  const o = String(y ?? "").trim(), R = /^\s*\+/.test(o), k = /敌自伤|反伤|自伤/.test(o), J = [...o.matchAll(/([+-])?\s*(\d+)\s*([一-龥A-Za-z]{0,4})/g)];
  if (!J.length) return { total: 0, isPlusSign: R, isSelfReflect: k, parts: [] };
  let q = 0;
  const fe = [];
  for (const ce of J) {
    const te = $e(ce[2], 0);
    te > 0 && (q += te, fe.push({ val: te, tag: (ce[3] || "").trim() }));
  }
  return { total: q, isPlusSign: R, isSelfReflect: k, parts: fe };
}
function mi(y) {
  const o = {
    shieldPoints: 0,
    vehiclePoints: 0,
    acBonus: 0,
    dcBonus: 0,
    debuffs: []
  };
  if (!ct(y)) return o;
  for (const [R, k] of Object.entries(y)) {
    if (k == null || k === "") continue;
    const J = String(k).trim(), q = `${R} ${J}`;
    if (/[（(]\s*护盾\s*[）)]/.test(q)) {
      const te = J.match(/(\d+)/);
      te && (o.shieldPoints += $e(te[1], 0));
    }
    if (/[（(]\s*载具\s*[）)]/.test(q)) {
      const te = J.match(/(\d+)/);
      te && (o.vehiclePoints += $e(te[1], 0));
    }
    const fe = J.match(/AC\s*([+-]\s*\d+)/i);
    fe != null && fe[1] && (o.acBonus += $e(fe[1].replace(/\s+/g, ""), 0));
    const ce = J.match(/DC\s*([+-]\s*\d+)/i);
    if (ce != null && ce[1] && (o.dcBonus += $e(ce[1].replace(/\s+/g, ""), 0)), /[（(]\s*负面\s*[）)]/.test(q)) {
      const te = J.match(/(-?\d+)\s*(?:HP|生命)\s*\/\s*(?:轮|回合)/i);
      o.debuffs.push({ name: R, dotPerTurn: te ? Math.abs($e(te[1], 0)) : 0 });
    }
  }
  return o;
}
function Zl(y) {
  const o = String(y ?? "").trim();
  if (!o) return { swarmState: "none", tags: [] };
  let R = "none";
  /围攻|列阵|齐射阵/.test(o) ? R = "siege" : /崩溃|溃散|溃退/.test(o) && (R = "collapsed");
  const J = o.split(/[·•,，、;；]+/).map((q) => q.trim()).filter(Boolean).map((q) => {
    const fe = q.match(/(-?\d+)\s*(?:HP|生命)?\s*\/\s*(?:轮|回合)/i);
    let ce = "stance";
    fe || /灼烧|燃烧|流血|中毒|剧毒|酸蚀|腐蚀|侵蚀/.test(q) ? ce = "dot" : /眩晕|麻痹|冻结|定身|束缚|倒地|濒死|昏迷|恐惧|混乱|缴械/.test(q) ? ce = "cc" : /围攻|列阵|强化|狂暴|充能|隐身|蓄力|护盾|援护|铁壁|专注|增益/.test(q) ? ce = "buff" : /崩溃|溃散|虚弱|破甲|易伤|减速|重伤/.test(q) && (ce = "debuff");
    const te = /毒|酸/.test(q) ? "毒" : /冰|冻/.test(q) ? "冰" : /雷|电/.test(q) ? "雷" : /暗|诅咒|恐/.test(q) ? "暗" : /火|灼|燃/.test(q) ? "火" : "无", se = te === "毒" ? "GREEN" : te === "冰" || te === "雷" ? "CYAN" : te === "暗" ? "VIOLET" : "RED";
    return { raw: q, kind: ce, dotDmg: fe ? Math.abs($e(fe[1], 0)) : 0, element: te, toneKey: se };
  });
  return { swarmState: R, tags: J };
}
function yi(y, o = !1) {
  const R = String(y ?? "");
  return /史莱姆|软泥|黏液|胶质/.test(R) ? "slime" : /幽灵|亡灵|怨灵|死灵|巫妖|幽影|恶魔/.test(R) ? "spirit" : o || /装甲车|载具|炮台|魔像|构造|蒸汽|发条|齿轮|机关/.test(R) ? "mech" : /首领|BOSS|头目|统帅|巨龙|巨兽|霸主|魔王|领主/i.test(R) ? "boss" : /狼|虎|熊|犬|狮|虫|蛛|蛇|野兽|猎犬|鹰|禽|兽|哥布林|兽人/.test(R) ? "beast" : /重甲|板甲|铠甲|骑士|圣骑|铁壁|防爆|铁卫|重装|盾卫/.test(R) ? "armored" : /法|术|牧|祭司|巫|学者|弓手|游侠|斥候|刺客/.test(R) ? "agile" : "human";
}
function Pi(y, o, R, k) {
  const J = k ?? {}, q = `${y || ""} ${o || ""}`.trim(), fe = typeof J.indoor == "boolean" ? J.indoor : /(?:Site|Area|Sector|Zone|Lab|Wing|Facility)[-\s]?\w+|地牢|密室|大厅|酒馆|矿洞|教堂|营帐|室内|洞窟|遗迹深处|宫殿|长廊|房间|仓库|地下|塔内|堡内|收容|实验室|机房/i.test(
    q
  );
  let ce = J.atmo || "";
  !ce && R && (/夜|亥|子|丑|深夜|午夜|凌晨/i.test(R) ? ce = "night" : /黄昏|傍晚|暮|夕阳|酉/i.test(R) ? ce = "dusk" : /白昼|正午|清晨|上午|午后|巳|午/i.test(R) && (ce = "day"));
  const te = J.propStyle === "ruin" ? "ruins" : J.propStyle === "metro" ? "town" : J.propStyle || "";
  let se = te;
  !se && q && (/堡|城墙|王座|要塞|圣殿|教堂|宫殿|地牢|黑曜|塔/.test(q) ? se = "castle" : /林|森|树|荒野|丛林|沼泽|哨卡|营地/.test(q) ? se = "forest" : /山|雪|峰|峡谷|岩|崖|矿洞|洞窟|石阶|冰/.test(q) ? se = "mountain" : /(?:Site|Area|Sector|Lab|Wing|Facility)|镇|街|巷|酒馆|市集|关卡|广场|码|桥|村|城|收容/i.test(
    q
  ) ? se = "town" : /遗迹|废墟|祭坛|古墓|神庙|残垣|石碑/.test(q) && (se = "ruins"));
  const ie = J.weather === "glitch" ? "dust" : J.weather || "";
  return {
    indoor: fe,
    atmo: ce || "auto",
    biome: se || "auto",
    weather: ie || "auto",
    propStyle: te
  };
}
function xl(y) {
  const o = String(y ?? "").trim();
  if (!o) return { time: "", loc: "", weatherHint: "", raw: "" };
  const R = o.split(/[|｜]/).map((k) => k.trim()).filter(Boolean);
  return { time: R[0] || "", loc: R[1] || "", weatherHint: R[2] || "", raw: o };
}
const vl = /\s*[（(]\s*(?:友方|敌方|我方|中立|同伴|队友|主角方|敌军|敌人|怪物|首领|npc|ally|allies|foe|enemy|neutral|companion|player|boss)\s*[）)]\s*$/i;
function Mi(y) {
  return String(y ?? "").replace(vl, "").trim();
}
function Cl(y, o = "canonical") {
  const R = String(y ?? "").trim().toLowerCase();
  let k = "arcane";
  return R === "scifi" || R === "sci-fi" || R === "cyber" ? k = "scifi" : R === "realistic" || R === "grounded" || R === "low_magic" ? k = "grounded" : R === "mythic" || R === "legendary" ? k = "mythic" : (R === "fantasy" || R === "arcane" || R === "magic") && (k = "arcane"), o === "pack" ? k === "grounded" || k === "scifi" ? "realistic" : "fantasy" : o === "character" ? k === "grounded" || k === "scifi" ? "grounded" : "arcane" : k;
}
function Ti(y, o) {
  const R = ct(y) ? y : {}, k = (o == null ? void 0 : o.meta) ?? {}, J = String(R.target || k.name || "未知角色").trim(), q = String(R.coreName || J.split(/[·•(（]/)[0] || J), fe = Mi(q) || J, ce = String(R.camp || k.camp || "").trim(), te = String(R.role || k.role || "").trim(), se = String(R.panel || "").trim(), ie = Array.isArray(R.keywords) ? R.keywords.map((be) => String(be ?? "").trim()).filter(Boolean) : [], ye = [];
  if (Array.isArray(R.details)) {
    for (const be of R.details)
      if (ct(be)) {
        const Ae = String(be.k ?? "").trim(), Ie = String(be.v ?? "").trim();
        Ae && ye.push({ k: Ae, v: Ie });
      }
  }
  const _e = !!(k.isEnemy || /敌|反派|首领|魔王|仇敌|威胁/.test(`${ce} ${te}`)), ge = `${J} ${ce} ${te} ${se} ${ie.join(" ")} ${ye.map((be) => be.v).join(" ")}`;
  let S = "heroic";
  return /首领|BOSS|魔王|领主|霸主|统帅/i.test(ge) ? S = "boss" : /暗影|刺客|盗贼|黑市|谍报|潜行|幽影/.test(ge) ? S = "shadow" : /赛博|义体|机甲|收容|Site-|科技|黑客/i.test(ge) ? S = "cyber" : /诡秘|邪神|巫妖|亡灵|诅咒|秘教|深渊|占卜/.test(ge) ? S = "occult" : /侦探|警长|佣兵|酒馆|荒野|灰衣|冷峻/.test(ge) && (S = "noir"), { target: J, coreName: fe, camp: ce, role: te, panel: se, keywords: ie, details: ye, isEnemy: _e, variant: S };
}
const en = /\([^)]*[+*][^)]*\)[+*?{]|[+*]{2,}|(?:\.\*){3,}|\{\s*\d{3,}/;
function tn(y) {
  const o = String(y ?? "").trim().slice(0, 160);
  if (!o) return /(?!)/;
  if (!en.test(o))
    try {
      return new RegExp(o, "i");
    } catch {
    }
  const R = o.split("|").map((k) => k.trim()).filter(Boolean).slice(0, 24).map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return R.length ? new RegExp(R.join("|"), "i") : /(?!)/;
}
const ln = 8;
function Nt(y, o, R, k, J, q, fe) {
  if (k < 2 || J < 2 || fe <= 0) return;
  const ce = [
    [1, fe * 0.28],
    [0.72, fe * 0.48],
    [0.44, fe * 0.78]
  ];
  y.save();
  for (const [te, se] of ce) {
    const ie = Math.max(2, Math.round(k * te)), ye = Math.max(1, Math.round(J * te));
    y.fillStyle = Lt(q, se);
    for (let _e = -ye; _e <= ye; _e++) {
      const ge = _e / Math.max(1, ye), S = Math.round(ie * Math.sqrt(Math.max(0, 1 - ge * ge)));
      S > 0 && y.fillRect(Math.round(o) - S, Math.round(R) + _e, S * 2, 1);
    }
  }
  y.restore();
}
function nn(y, o) {
  const R = o !== void 0 ? o : typeof document < "u" ? document : null, k = {
    paletteId: (y == null ? void 0 : y.paletteId) ?? "octopath_hd2d",
    perfTier: (y == null ? void 0 : y.perfTier) ?? "high",
    theaterAutoPlay: (y == null ? void 0 : y.theaterAutoPlay) ?? !0,
    reduceMotion: (y == null ? void 0 : y.reduceMotion) ?? !1,
    highContrast: (y == null ? void 0 : y.highContrast) ?? !1
  }, J = Dl(k.paletteId), q = /* @__PURE__ */ new Map();
  let fe = /* @__PURE__ */ new WeakMap();
  const ce = /* @__PURE__ */ new Map(), te = /* @__PURE__ */ new Map();
  let se = null, ie = null;
  function ye(n, d) {
    if (!R) return null;
    const e = R.createElement("canvas");
    return e.width = Math.max(1, Math.round(n)), e.height = Math.max(1, Math.round(d)), e;
  }
  function _e(n) {
    if (n)
      try {
        n.width = 0, n.height = 0;
      } catch {
      }
  }
  function ge() {
    for (const n of q.values()) _e(n);
    q.clear(), fe = /* @__PURE__ */ new WeakMap(), _e(se), _e(ie), se = null, ie = null;
  }
  function S() {
    for (const n of te.values()) _e(n);
    te.clear();
  }
  function be(n, d, e) {
    let r = fe.get(n);
    if (r != null && r.has(d))
      return r.get(d) ?? null;
    let m = q.get(d) ?? null;
    if (!m) {
      if (q.size > 180 && ge(), m = e(), !m) return null;
      q.set(d, m);
    }
    r || (r = /* @__PURE__ */ new Map(), fe.set(n, r));
    const h = n.createPattern(m, "repeat");
    return h && r.set(d, h), h;
  }
  function Ae(n, d, e, r, m, h, f) {
    const u = Math.round(r), a = Math.round(m);
    if (u <= 0 || a <= 0 || h <= 0) return;
    if (h >= 16) {
      n.fillStyle = f, n.fillRect(Math.round(d), Math.round(e), u, a);
      return;
    }
    const l = xt(Math.round(h), 1, 15), s = be(n, `b|${l}|${f}`, () => {
      const c = ye(4, 4);
      if (!c) return null;
      const i = c.getContext("2d");
      if (!i) return null;
      i.fillStyle = f;
      for (let G = 0; G < 4; G++) {
        const H = ti[G];
        if (H)
          for (let L = 0; L < 4; L++)
            (H[L] ?? 16) < l && i.fillRect(L, G, 1, 1);
      }
      return c;
    });
    s && (n.fillStyle = s, n.fillRect(Math.round(d), Math.round(e), u, a));
  }
  function Ie(n, d, e, r, m, h, f, u, a = 5) {
    const l = Math.round(d), s = Math.round(e), c = Math.round(r), i = Math.round(m);
    if (c <= 0 || i <= 0) return;
    const G = Math.max(2, a);
    for (let H = 0; H < G; H++) {
      const L = Math.round(h + (f - h) * (H / (G - 1)));
      if (L <= 0) continue;
      const P = s + Math.floor(H * i / G), I = s + Math.floor((H + 1) * i / G);
      Ae(n, l, P, c, Math.max(1, I - P), L, u);
    }
  }
  function Te(n, d, e, r, m, h, f, u = !1) {
    const a = Math.round(r), l = Math.round(m);
    if (a <= 0 || l <= 0) return;
    const s = xt(Math.round(h), 2, 8), c = be(n, `h|${s}|${u ? 1 : 0}|${f}`, () => {
      const i = ye(s, s);
      if (!i) return null;
      const G = i.getContext("2d");
      if (!G) return null;
      G.fillStyle = f;
      for (let H = 0; H < s; H++)
        G.fillRect(u ? H : s - 1 - H, H, 1, 1);
      return i;
    });
    c && (n.fillStyle = c, n.fillRect(Math.round(d), Math.round(e), a, l));
  }
  function z(n, d) {
    const e = `${n}x${d}`;
    let r = ce.get(e);
    return r ? r.fill(0) : (r = new Uint8Array(n * d), ce.set(e, r)), r;
  }
  function V(n, d, e, r, m, h, f, u, a, l = {}) {
    const s = Math.round(m), c = Math.round(h), i = typeof l.ditherLv == "number" ? l.ditherLv : 16, G = !!l.hitFlash, H = l.outline !== !1, L = l.outlineHex || a.OUTLINE.ink || a.K0;
    if (H && i >= 16 && !G) {
      n.fillStyle = L;
      for (let P = 0; P < r; P++) {
        const I = P * e;
        let Q = -1, oe = 0;
        for (let x = 0; x < e; x++) {
          const C = f ? e - 1 - x : x;
          let ee = !1;
          d[I + C] === 0 && (ee = P > 0 && (d[I - e + C] ?? 0) > 0 || P + 1 < r && (d[I + e + C] ?? 0) > 0 || C > 0 && (d[I + C - 1] ?? 0) > 0 || C + 1 < e && (d[I + C + 1] ?? 0) > 0), ee ? (oe === 0 && (Q = x), oe++) : oe > 0 && (n.fillRect(s + Q, c + P, oe, 1), oe = 0);
        }
        oe > 0 && n.fillRect(s + Q, c + P, oe, 1);
      }
    }
    for (let P = 0; P < r; P++) {
      const I = c + P, Q = P * e, oe = i < 16 ? ti[(I % 4 + 4) % 4] : null;
      let x = null, C = 0, ee = 0;
      const de = () => {
        x && ee > 0 && (n.fillStyle = x, n.fillRect(s + C, I, ee, 1)), x = null, ee = 0;
      };
      for (let le = 0; le < e; le++) {
        const ae = f ? e - 1 - le : le, ue = d[Q + ae] ?? 0;
        let re = null;
        if (ue !== 0)
          if (i < 16 && oe) {
            if ((oe[((s + le) % 4 + 4) % 4] ?? 16) < i) {
              const w = u[ue] || a.K2;
              re = i > 7 ? w : Et(w, a.K1, 0.48);
            }
          } else
            re = G ? l.flashHex || a.K3 : u[ue] || a.K3;
        re === x ? re && ee++ : (de(), re && (x = re, C = le, ee = 1));
      }
      de();
    }
  }
  function t(n, d, e, r, m, h, f = 1) {
    let u = Math.round(d), a = Math.round(e);
    const l = Math.round(r), s = Math.round(m), c = Math.abs(l - u), i = Math.abs(s - a), G = u < l ? 1 : -1, H = a < s ? 1 : -1;
    let L = c - i;
    for (n.fillStyle = h; n.fillRect(u, a, f, f), !(u === l && a === s); ) {
      const P = 2 * L;
      P > -i && (L -= i, u += G), P < c && (L += c, a += H);
    }
  }
  function B(n, d, e, r, m, h, f = 1) {
    let u = Math.round(d), a = Math.round(e);
    const l = Math.round(r), s = Math.round(m), c = Math.abs(l - u), i = Math.abs(s - a), G = u < l ? 1 : -1, H = a < s ? 1 : -1, L = Math.floor(f / 2);
    let P = c - i;
    for (n.fillStyle = h; n.fillRect(u - L, a - L, f, f), !(u === l && a === s); ) {
      const I = 2 * P;
      I > -i && (P -= i, u += G), I < c && (P += c, a += H);
    }
  }
  function M(n, d, e, r, m, h, f, u, a, l = 1) {
    const s = wi(u);
    let c = d, i = e;
    const G = r - d, H = m - e, L = Math.hypot(G, H) || 1, P = -H / L, I = G / L;
    for (let Q = 1; Q <= h; Q++) {
      const oe = Q / h, x = Q === h ? 0 : (s() - 0.5) * 2 * f, C = Math.round(d + G * oe + P * x), ee = Math.round(e + H * oe + I * x);
      t(n, c, i, C, ee, a, l), c = C, i = ee;
    }
  }
  function Y(n, d, e, r, m, h = null) {
    const f = Math.round(d), u = Math.round(e), a = Math.max(1, Math.round(r));
    h && (n.fillStyle = h, n.fillRect(f - a - 1, u - 1, a * 2 + 3, 3), n.fillRect(f - 1, u - a - 1, 3, a * 2 + 3)), n.fillStyle = m, n.fillRect(f - a, u, a * 2 + 1, 1), n.fillRect(f, u - a, 1, a * 2 + 1), a >= 3 && n.fillRect(f - 1, u - 1, 3, 3);
  }
  function U(n, d, e, r, m, h, f, u = null) {
    const a = Math.round(d), l = Math.round(e), s = Math.max(1, Math.round(r));
    for (let c = -s; c <= s; c++) {
      const i = s - Math.abs(c);
      n.fillStyle = m.K0, n.fillRect(a - i - 1, l + c, i * 2 + 3, 1), n.fillStyle = u && Math.abs(c) < s * 0.5 ? u : c <= 0 ? h : f || h, n.fillRect(a - i, l + c, i * 2 + 1, 1);
    }
  }
  function A(n, d, e, r, m, h, f) {
    const u = Math.max(2, Math.round(r)), a = u * u, l = Math.round(d), s = Math.round(e), c = xt(Math.round(m * 15), 0, 15);
    if (c <= 1) return;
    const i = c * 0.45;
    for (let G = -u; G <= u; G++) {
      const H = s + G, L = G * G, P = ti[(H % 4 + 4) % 4];
      if (!P) continue;
      let I = null, Q = 0, oe = 0;
      const x = () => {
        I && oe > 0 && (n.fillStyle = I, n.fillRect(Q, H, oe, 1)), I = null, oe = 0;
      };
      for (let C = -u; C <= u; C++) {
        let ee = null;
        if (C * C + L <= a) {
          const de = P[((l + C) % 4 + 4) % 4] ?? 16;
          de < c && (ee = G < 0 && de < i ? h : f);
        }
        ee === I ? ee && oe++ : (x(), ee && (I = ee, Q = l + C, oe = 1));
      }
      x();
    }
  }
  function O(n, d, e) {
    const r = n.canvas;
    if (!(r != null && r.width) || !r.height || !R) {
      e(n);
      return;
    }
    const m = r.width, h = r.height;
    if ((!se || se.width !== m || se.height !== h) && (_e(se), _e(ie), se = ye(m, h), ie = ye(m, h)), !se || !ie) {
      e(n);
      return;
    }
    const f = se.getContext("2d"), u = ie.getContext("2d");
    if (!f || !u) {
      e(n);
      return;
    }
    f.clearRect(0, 0, m, h), f.imageSmoothingEnabled = !1, e(f), u.globalCompositeOperation = "source-over", u.clearRect(0, 0, m, h), u.imageSmoothingEnabled = !1, u.drawImage(se, 0, 0), u.globalCompositeOperation = "source-in", u.fillStyle = d, u.fillRect(0, 0, m, h), u.globalCompositeOperation = "source-over", n.drawImage(ie, -1, 0), n.drawImage(ie, 1, 0), n.drawImage(ie, 0, -1), n.drawImage(ie, 0, 1), n.drawImage(se, 0, 0);
  }
  function W(n, d, e, r, m, h, f, u) {
    if (h <= 0 || h >= 1) return;
    const a = Wi(h), l = 1 - h, s = Math.max(4, Math.round(r * (0.25 + 0.75 * a))), c = Math.max(2, Math.round(m * (0.25 + 0.75 * a))), i = Math.round(d), G = Math.round(e), H = Math.max(20, Math.round((s + c) * 2.2)), L = Math.round(l * 16);
    for (let P = 0; P < H; P++) {
      const I = P / H * Math.PI * 2, Q = Math.round(i + Math.cos(I) * s), oe = Math.round(G + Math.sin(I) * c), x = ti[(oe % 4 + 4) % 4];
      if (x && (x[(Q % 4 + 4) % 4] ?? 0) >= L) continue;
      const C = Math.sin(I) > 0;
      n.fillStyle = f.K0, n.fillRect(Q, oe + 1, 2, 1), n.fillStyle = C && h < 0.55 ? f.K3 : C ? u.hi : u.mid, n.fillRect(Q, oe, C ? 2 : 1, 1);
    }
  }
  function b(n, d, e, r, m, h, f = 1) {
    const u = Ji[d] || Ji.relic;
    if (!u) return;
    const a = {
      K: m.K0,
      W: m.K3,
      G: m.K2,
      A: h.mid,
      H: h.hi
    }, l = Math.max(1, Math.round(f)), s = Math.round(e), c = Math.round(r);
    for (let i = 0; i < u.length; i++) {
      const G = u[i];
      if (G)
        for (let H = 0; H < G.length; H++) {
          const L = G[H], P = L ? a[L] : void 0;
          P && (n.fillStyle = P, n.fillRect(s + H * l, c + i * l, l, l));
        }
    }
  }
  function g(n, d, e, r, m, h, f = "center", u = '800 10px "JetBrains Mono","PingFang SC",monospace', a = 2.6, l = null) {
    d && (n.save(), n.font = u, n.textAlign = f, n.textBaseline = "middle", n.lineJoin = "round", n.strokeStyle = h, n.lineWidth = a, l ? (n.strokeText(d, e, r, l), n.fillStyle = m, n.fillText(d, e, r, l)) : (n.strokeText(d, e, r), n.fillStyle = m, n.fillText(d, e, r)), n.restore());
  }
  function K(n, d, e, r = null, m = null) {
    if (!d) return;
    n.save(), n.font = '800 8.5px "JetBrains Mono",monospace';
    let h = String(d);
    const f = typeof m == "number" && Number.isFinite(m) && m >= 24, u = f ? Math.max(12, Math.floor(m - 8)) : null;
    let a = Math.ceil(n.measureText(h).width);
    if (u !== null && a > u) {
      let s = 1, c = h.length;
      for (; s < c; ) {
        const i = s + c + 1 >> 1;
        n.measureText(`${h.slice(0, i)}…`).width <= u ? s = i : c = i - 1;
      }
      h = `${h.slice(0, Math.max(1, s))}…`, a = Math.min(u, Math.ceil(n.measureText(h).width));
    }
    const l = f && m !== null ? Math.min(Math.floor(m), a + 8) : a + 8;
    n.fillStyle = e.K0, n.fillRect(4, 4, l, 12), n.strokeStyle = r ? r.mid : e.K2, n.lineWidth = 1, n.strokeRect(4.5, 4.5, l - 1, 11), n.fillStyle = r ? r.hi : e.K3, n.textAlign = "left", n.textBaseline = "middle", u !== null ? n.fillText(h, 8, 10.5, u) : n.fillText(h, 8, 10.5), n.restore();
  }
  function D(n, d, e, r, m, h, f) {
    const u = $l[d];
    if (!u) return;
    const a = Math.round(e), l = Math.round(r);
    for (let s = 0; s < 5; s++) {
      const c = u[s];
      if (c)
        for (let i = 0; i < 5; i++)
          c[i] === "1" && (n.fillStyle = f, n.fillRect(a + i - 1, l + s, 3, 1), n.fillRect(a + i, l + s - 1, 1, 3));
    }
    for (let s = 0; s < 5; s++) {
      const c = u[s];
      if (c)
        for (let i = 0; i < 5; i++)
          c[i] === "1" && (n.fillStyle = s <= 1 ? m : h, n.fillRect(a + i, l + s, 1, 1));
    }
  }
  function F(n, d, e, r, m, h, f, u = 1, a = "center") {
    var L, P;
    const l = String(d || "").toUpperCase(), s = Math.max(1, Math.round(u)), c = _i(l, s), i = Math.round(a === "left" ? e : a === "right" ? e - c : e - c / 2), G = Math.round(r - 5 * s / 2);
    n.fillStyle = f;
    let H = i;
    for (let I = 0; I < l.length; I++) {
      const Q = l[I] ?? "", oe = qi[Q];
      if (!oe) {
        H += 4 * s;
        continue;
      }
      for (let x = 0; x < 5; x++) {
        const C = oe[x];
        if (C) {
          for (let ee = 0; ee < C.length; ee++)
            if (C[ee] === "1") {
              const de = H + ee * s, le = G + x * s;
              n.fillRect(de - 1, le, s + 2, s), n.fillRect(de, le - 1, s, s + 2), n.fillRect(de + 1, le + 1, s, s);
            }
        }
      }
      H += ((((L = oe[0]) == null ? void 0 : L.length) ?? 3) + 1) * s;
    }
    H = i;
    for (let I = 0; I < l.length; I++) {
      const Q = l[I] ?? "", oe = qi[Q];
      if (!oe) {
        H += 4 * s;
        continue;
      }
      for (let x = 0; x < 5; x++) {
        const C = oe[x];
        if (C)
          for (let ee = 0; ee < C.length; ee++)
            C[ee] === "1" && (n.fillStyle = x <= 1 ? m : h, n.fillRect(H + ee * s, G + x * s, s, s));
      }
      H += ((((P = oe[0]) == null ? void 0 : P.length) ?? 3) + 1) * s;
    }
  }
  function j(n, d, e, r, m, h, f) {
    if (m <= 0) return;
    const u = xt(m, 0, 1), a = _i(d, 1) + 10, l = 11, s = Math.round(e - a / 2), c = Math.round(r - l / 2 - (1 - ji(Math.min(1, u * 2.5))) * 4);
    n.fillStyle = h.K0, n.fillRect(s - 1, c - 1, a + 2, l + 2), n.fillStyle = h.K1, n.fillRect(s, c, a, l), n.fillStyle = f.mid, n.fillRect(s, c, a, 1), n.fillRect(s, c + l - 1, a, 1), n.fillRect(s, c, 2, l), n.fillRect(s + a - 2, c, 2, l), n.fillStyle = h.K0, n.fillRect(s + 2, c + 1, a - 4, l - 2), F(n, d, e, c + 5.5, h.K3, f.hi, h.K0, 1, "center");
  }
  function T(n, d, e, r, m, h, f, u) {
    const l = `${J.normalizePaletteId(u || k.paletteId)}|${e}|${r}|${m ? "in" : "out"}|${h & 255}|${n}x${d}`, s = te.get(l);
    if (s)
      return te.delete(l), te.set(l, s), s;
    const c = ye(n, d);
    if (!c) return null;
    const i = c.getContext("2d", { alpha: !1 });
    if (!i) return null;
    i.imageSmoothingEnabled = !1;
    const G = wi(h ^ 4922777), H = Hl(f, e, r), { atmoKey: L, biomeKey: P, atmo: I, biome: Q } = H, oe = L === "night" ? 0.46 : L === "war" ? 0.34 : L === "dusk" ? 0.24 : 0.08, x = L === "night" || L === "war" ? I.skyMid : L === "dusk" ? I.skyLow : I.skyGlow, C = I.groundTint || I.skyMid, ee = L === "night" ? 0.48 : L === "war" ? 0.36 : L === "dusk" ? 0.24 : 0.12, de = L === "night" ? 0.26 : L === "war" ? 0.2 : 0.08, le = {
      midDark: Et(Q.midDark, x, oe),
      midBase: Et(Q.midBase, x, oe),
      midHi: Et(
        Q.midHi,
        L === "day" ? I.skyGlow : x,
        L === "day" ? 0.14 : oe * 0.85
      ),
      accent: Et(Q.accent, x, de),
      accentHi: Et(Q.accentHi, I.skyGlow, L === "night" ? 0.16 : 0.22),
      groundA: Et(Q.groundA, C, ee),
      groundB: Et(Q.groundB, C, ee),
      groundLine: Et(Q.groundLine, I.vigTint || f.K0, L === "night" ? 0.55 : 0.35),
      groundHi: Et(
        Q.groundHi,
        L === "day" ? I.skyGlow : x,
        L === "day" ? 0.22 : ee * 0.7
      )
    }, ae = Math.round(d * 0.44), ue = f.OUTLINE.ink || f.K0, re = [], w = L === "night" || L === "dusk" || L === "war";
    let Z = Math.round(n * 0.74);
    if (m) {
      const Le = Et(le.midDark, I.vigTint || ue, 0.48), he = Et(le.midBase, I.vigTint || ue, 0.36);
      i.fillStyle = Le, i.fillRect(0, 0, n, ae), Ie(i, 0, 4, n, ae - 4, 2, 12, he, 5), i.fillStyle = ue, i.fillRect(0, 0, n, 5), i.fillStyle = le.midBase, i.fillRect(0, 1, n, 3), i.fillStyle = le.midHi, i.fillRect(0, 4, n, 1);
      const X = Math.max(30, Math.round(n / Math.max(4, Math.round(n / 40))));
      for (let me = Math.round(X * 0.45); me < n; me += X) {
        const Ee = me + (X >> 1);
        if (Ee < n - 8) {
          const De = Math.max(10, Math.round(ae * 0.56)), pe = Math.max(7, ae - De - 3);
          i.fillStyle = ue, i.fillRect(Ee - 6, pe - 1, 12, De + 2), i.fillStyle = Et(I.skyMid, I.skyGlow, 0.35), i.fillRect(Ee - 5, pe + 1, 10, De - 1), i.fillStyle = I.skyGlow, i.fillRect(Ee - 4, pe + 2, 8, Math.max(2, Math.round(De * 0.35))), i.fillStyle = le.midDark, i.fillRect(Ee, pe, 1, De), i.fillRect(Ee - 5, pe + Math.round(De * 0.48), 10, 1);
          const Oe = Math.min(ae - 6, pe + De - 3);
          Nt(i, Ee, Oe, 10, 7, I.light, 0.24), i.fillStyle = ue, i.fillRect(Ee - 1, Oe + 2, 3, 4), i.fillStyle = I.light, i.fillRect(Ee - 2, Oe - 1, 5, 3), i.fillStyle = I.lightCore, i.fillRect(Ee - 1, Oe - 2, 3, 2), re.push({ x: Ee, rx: 15, ry: 6, alpha: 0.22 });
        }
        i.fillStyle = ue, i.fillRect(me - 5, 4, 10, ae - 4), i.fillStyle = le.midDark, i.fillRect(me - 4, 5, 8, ae - 5), i.fillStyle = le.midBase, i.fillRect(me - 3, 5, 5, ae - 5), i.fillStyle = le.midHi, i.fillRect(me - 3, 5, 2, ae - 5), i.fillStyle = le.midHi, i.fillRect(me - 5, 6, 10, 2), i.fillStyle = le.midBase, i.fillRect(me - 5, ae - 4, 10, 3);
      }
    } else {
      const Le = Math.max(4, Math.round(ae * 0.36)), he = Math.max(4, Math.round(ae * 0.72));
      if (i.fillStyle = I.skyTop, i.fillRect(0, 0, n, ae), Ie(
        i,
        0,
        Math.max(0, Le - 4),
        n,
        Math.max(6, he - Le + 6),
        2,
        15,
        I.skyMid,
        6
      ), i.fillStyle = I.skyMid, i.fillRect(0, he, n, Math.max(1, ae - he)), Ie(
        i,
        0,
        Math.max(2, he - 5),
        n,
        Math.max(6, ae - he + 5),
        2,
        15,
        I.skyLow,
        6
      ), Ie(
        i,
        0,
        Math.max(4, ae - Math.round(ae * 0.34)),
        n,
        Math.max(4, Math.round(ae * 0.34)),
        1,
        10,
        I.skyGlow,
        5
      ), L === "night") {
        const Oe = Math.max(14, Math.round(n * 0.09));
        for (let ne = 0; ne < Oe; ne++) {
          const Me = (ne * 41 + h % 53 * 3) % n, ke = 2 + (ne * 17 + h % 19 * 5) % Math.max(4, ae - 10);
          i.fillStyle = ne % 5 === 0 ? I.lightCore : ne % 2 === 0 ? I.farRim : I.cloudHi, i.fillRect(Me, ke, 1, 1);
        }
        Z = Math.round(n * (0.74 + (h % 11 - 5) * 0.015));
        const Ne = Math.max(6, Math.round(ae * 0.28));
        Nt(i, Z, Ne, 12, 9, I.farRim, 0.22), i.fillStyle = I.lightCore, i.fillRect(Z - 2, Ne - 3, 5, 6), i.fillRect(Z - 3, Ne - 2, 7, 4), i.fillStyle = I.skyTop, i.fillRect(Z, Ne - 3, 4, 5), i.fillRect(Z + 1, Ne - 2, 3, 3);
      } else if (L === "day" || L === "dusk") {
        const Oe = Math.max(3, Math.round(n / 68));
        for (let Ne = 0; Ne < Oe; Ne++) {
          const ne = Math.round((Ne + 0.35 + G() * 0.3) / Oe * n), Me = Math.max(4, Math.round(ae * (0.2 + G() * 0.34))), ke = 16 + Math.floor(G() * 16), we = 4 + Math.floor(G() * 3);
          i.fillStyle = I.cloudLo, i.fillRect(ne - (ke >> 1), Me + 1, ke, we), i.fillStyle = I.cloudHi, i.fillRect(ne - (ke >> 1) + 2, Me, ke - 4, Math.max(2, we - 1)), i.fillRect(ne - (ke >> 2), Me - 2, Math.max(6, ke >> 1), 3);
        }
        if (L === "dusk") {
          const Ne = Math.round(n * 0.72), ne = Math.max(8, ae - 8);
          Nt(i, Ne, ne, 18, 9, I.skyGlow, 0.26), i.fillStyle = I.lightCore, i.fillRect(Ne - 4, ne - 3, 8, 5);
        }
      } else if (L === "war")
        for (let Oe = 0; Oe < 4; Oe++) {
          const Ne = Math.round((Oe + 0.25) / 4 * n + (G() - 0.5) * 14), ne = Math.max(5, Math.round(ae * (0.24 + G() * 0.34))), Me = 20 + Math.floor(G() * 14);
          Nt(i, Ne, ne + 3, Me >> 1, 5, I.cloudLo, 0.42), Nt(i, Ne + 2, ne + 5, (Me >> 1) - 3, 3, I.cloudHi, 0.25);
        }
      const X = h % 17 * 0.37, me = h % 23 * 0.29, Ee = Math.max(7, Math.round(ae * 0.48)), De = Math.max(5, Math.round(ae * 0.32));
      for (let Oe = 0; Oe < n; Oe++) {
        const Ne = Oe / Math.max(1, n), ne = Math.sin(Ne * 6.2 + X) * 0.45 + Math.sin(Ne * 14.5 + X * 1.7) * 0.32 + Math.cos(Ne * 23 + me) * 0.16, Me = Math.max(3, Math.round((0.48 + ne * 0.42) * Ee)), ke = ae - Me;
        i.fillStyle = I.far1, i.fillRect(Oe, ke, 1, Me), (Oe & 1) === 0 && Me > 5 && (i.fillStyle = I.farRim, i.fillRect(Oe, ke, 1, 1));
        const we = Math.sin(Ne * 8.4 + me + 1.2) * 0.45 + Math.cos(Ne * 19 + X) * 0.35, Pe = Math.max(2, Math.round((0.44 + we * 0.44) * De)), Ke = ae - Pe;
        i.fillStyle = I.far2, i.fillRect(Oe, Ke, 1, Pe);
      }
      i.fillStyle = Lt(I.haze, 0.14), i.fillRect(0, Math.max(0, ae - 8), n, 8), i.fillStyle = Lt(I.haze, 0.2), i.fillRect(0, Math.max(0, ae - 4), n, 4);
      const pe = P === "forest" ? Math.max(9, Math.min(16, Math.round(n / 18))) : Math.max(5, Math.min(10, Math.round(n / 28)));
      if (P === "forest")
        for (let Oe = 0; Oe < n; Oe += 4) {
          const Ne = 4 + (Oe * 7 + h) % 5;
          i.fillStyle = le.midDark, i.fillRect(Oe, ae - Ne, 5, Ne), i.fillStyle = le.midBase, i.fillRect(Oe, ae - Ne, 3, Math.max(2, Ne - 2));
        }
      for (let Oe = 0; Oe < pe; Oe++) {
        const Ne = Math.round(
          (Oe + 0.5) / pe * n + (G() - 0.5) * (P === "forest" ? 7 : 10)
        ), ne = Math.max(
          10,
          Math.round(ae * (P === "forest" ? 0.44 + G() * 0.38 : 0.34 + G() * 0.4))
        );
        if (P === "town") {
          const Me = 13 + Math.floor(G() * 8), ke = Ne - (Me >> 1), we = ae - ne;
          i.fillStyle = le.midDark, i.fillRect(ke - 1, we, Me + 2, ne), i.fillStyle = le.midBase, i.fillRect(ke, we, Me, ne), i.fillStyle = le.midHi, i.fillRect(ke, we, Math.max(2, Math.round(Me * 0.35)), ne), i.fillStyle = le.midDark, i.fillRect(ke, we + Math.round(ne * 0.48), Me, 1), i.fillRect(ke + (Me >> 1), we, 1, ne);
          const Pe = Math.min(7, Math.max(4, Math.round(Me * 0.38)));
          for (let Ke = 0; Ke < Pe; Ke++) {
            const Ge = Math.max(2, Me + 2 - Ke * 2);
            i.fillStyle = Ke < Pe - 1 ? le.accent : le.accentHi, i.fillRect(Ne - (Ge >> 1), we - Ke, Ge, 1), Ge > 4 && (i.fillStyle = le.accentHi, i.fillRect(Ne - (Ge >> 1), we - Ke, Math.max(2, Ge >> 2), 1));
          }
          for (let Ke = we + 3; Ke < ae - 3; Ke += 5)
            for (const Ge of [-3, 2]) {
              const Fe = Ne + Ge;
              if (Fe <= ke || Fe + 2 >= ke + Me) continue;
              const Ue = w && (Oe + Ke & 1) === 0;
              i.fillStyle = le.midDark, i.fillRect(Fe - 1, Ke - 1, 4, 4), i.fillStyle = Ue ? I.light : I.far2, i.fillRect(Fe, Ke, 2, 2), Ue && (i.fillStyle = I.lightCore, i.fillRect(Fe, Ke, 1, 1));
            }
          if (Oe % 2 === 0) {
            const Ke = ke + Me + 2;
            Ke < n - 4 && (i.fillStyle = ue, i.fillRect(Ke, ae - 10, 1, 10), i.fillStyle = le.midHi, i.fillRect(Ke, ae - 10, 2, 1), w ? (Nt(i, Ke + 1, ae - 8, 9, 6, I.light, 0.25), i.fillStyle = I.light, i.fillRect(Ke, ae - 9, 2, 2), i.fillStyle = I.lightCore, i.fillRect(Ke, ae - 9, 1, 1), re.push({ x: Ke + 1, rx: 14, ry: 6, alpha: 0.22 })) : (i.fillStyle = I.light, i.fillRect(Ke, ae - 9, 2, 2)));
          }
        } else if (P === "forest") {
          const Me = Math.max(5, Math.round(ne * 0.28)), ke = ne > 20 ? 5 : 4;
          i.fillStyle = le.accent, i.fillRect(Ne - 1, ae - Me, 3, Me), i.fillStyle = le.accentHi, i.fillRect(Ne - 1, ae - Me, 1, Me);
          for (let we = 0; we < ke; we++) {
            const Pe = Math.max(4, Math.round(18 - we * 3.1) + Oe % 2 * 2), Ke = ae - Me - we * 4, Ge = Ne - (Pe >> 1);
            i.fillStyle = le.midDark, i.fillRect(Ge, Ke - 3, Pe, 4), i.fillStyle = le.midBase, i.fillRect(Ge + 1, Ke - 4, Math.max(2, Pe - 2), 3), i.fillStyle = le.midHi, i.fillRect(Ge + 1, Ke - 4, Math.max(2, Math.round(Pe * 0.44)), 2);
          }
          if (w && (Oe === 2 || Oe === pe - 3)) {
            const we = Ne + 4;
            we > 10 && we < n - 10 && (Nt(i, we, ae - 3, 13, 8, I.light, 0.28), i.fillStyle = le.accent, i.fillRect(we - 2, ae - 1, 5, 2), i.fillStyle = I.light, i.fillRect(we - 2, ae - 4, 4, 3), i.fillStyle = I.lightCore, i.fillRect(we - 1, ae - 5, 2, 3), re.push({ x: we, rx: 18, ry: 7, alpha: 0.26 }));
          }
        } else if (P === "mountain") {
          const Me = 10 + Math.floor(G() * 8);
          for (let ke = 0; ke < ne; ke++) {
            const we = ke / Math.max(1, ne), Pe = Math.max(2, Math.round(we * Me * 2)), Ke = Ne - (Pe >> 1);
            i.fillStyle = le.midDark, i.fillRect(Ke, ae - ne + ke, Pe, 1);
            const Ge = Math.max(1, Math.round(Pe * 0.48));
            i.fillStyle = we < 0.38 ? le.accentHi : le.midBase, i.fillRect(Ke, ae - ne + ke, Ge, 1), we < 0.32 && Pe > 3 && (i.fillStyle = le.accent, i.fillRect(Ke + Ge, ae - ne + ke, Math.max(1, Math.round(Pe * 0.22)), 1));
          }
          Oe % 2 === 1 && (i.fillStyle = le.midDark, i.fillRect(Ne - 5, ae - 4, 1, 4), i.fillRect(Ne + 4, ae - 4, 1, 4), i.fillStyle = le.midHi, i.fillRect(Ne - 6, ae - 3, 12, 1)), w && Oe === Math.floor(pe / 2) && (Nt(i, Ne, ae - 3, 11, 7, I.light, 0.24), i.fillStyle = I.light, i.fillRect(Ne - 1, ae - 3, 3, 2), i.fillStyle = I.lightCore, i.fillRect(Ne, ae - 4, 1, 2), re.push({ x: Ne, rx: 15, ry: 6, alpha: 0.22 }));
        } else if (P === "castle") {
          const Me = 16 + Oe % 2 * 4, ke = Ne - (Me >> 1), we = ae - ne;
          i.fillStyle = le.midDark, i.fillRect(ke - 1, we, Me + 2, ne), i.fillStyle = le.midBase, i.fillRect(ke, we, Me, ne), i.fillStyle = le.midHi, i.fillRect(ke, we, 3, ne), i.fillRect(ke, we, Me, 1), i.fillStyle = le.midDark;
          for (let Pe = we + 4; Pe < ae - 1; Pe += 4) i.fillRect(ke, Pe, Me, 1);
          for (let Pe = ke; Pe < ke + Me - 2; Pe += 5)
            i.fillStyle = le.midBase, i.fillRect(Pe, we - 3, 3, 3), i.fillStyle = le.midHi, i.fillRect(Pe, we - 3, 3, 1);
          if (Oe % 2 === 0)
            i.fillStyle = le.accent, i.fillRect(Ne - 2, we + 3, 5, Math.min(9, ne - 4)), i.fillStyle = le.accentHi, i.fillRect(Ne - 1, we + 3, 2, Math.min(7, ne - 6));
          else {
            const Pe = we - 3;
            i.fillStyle = ue, i.fillRect(Ne - 2, Pe, 5, 3), Nt(i, Ne, Pe - 2, 11, 7, I.light, w ? 0.28 : 0.14), i.fillStyle = I.light, i.fillRect(Ne - 1, Pe - 2, 3, 2), i.fillStyle = I.lightCore, i.fillRect(Ne, Pe - 3, 1, 2), re.push({ x: Ne, rx: 16, ry: 6, alpha: w ? 0.24 : 0.1 });
          }
        } else {
          const Me = 7 + Oe % 3 * 2, ke = Ne - (Me >> 1), we = ae - ne;
          i.fillStyle = le.midDark, i.fillRect(ke - 1, we, Me + 2, ne), i.fillStyle = le.midBase, i.fillRect(ke, we, Me, ne), i.fillStyle = le.midHi, i.fillRect(ke, we, 2, ne), i.fillStyle = I.skyLow, i.fillRect(ke + Me - 2, we, 3, 2), i.fillStyle = le.accent, i.fillRect(ke, we + 1, Me - 1, 2), i.fillRect(ke + 1, we + 3, 2, Math.min(7, ne - 4)), i.fillStyle = le.accentHi, i.fillRect(ke, we + 1, Math.max(2, Me - 3), 1), i.fillStyle = le.midHi, i.fillRect(ke - 1, ae - 2, Me + 2, 2), w && Oe % 3 === 1 && (Nt(i, Ne, ae - 4, 10, 6, I.light, 0.24), i.fillStyle = I.light, i.fillRect(Ne - 1, ae - 4, 2, 2), i.fillStyle = I.lightCore, i.fillRect(Ne, ae - 4, 1, 1), re.push({ x: Ne, rx: 14, ry: 5, alpha: 0.2 }));
        }
      }
    }
    const Re = d - ae;
    if (i.fillStyle = le.groundA, i.fillRect(0, ae, n, Re), Ie(
      i,
      0,
      ae + Math.round(Re * 0.48),
      n,
      Math.max(4, Math.round(Re * 0.52)),
      2,
      10,
      le.groundB,
      5
    ), P === "forest" && !m) {
      const Le = Math.round(n * 0.42), he = Math.round(n * 0.72), X = Et(le.groundB, le.accent, 0.22), me = Et(le.groundA, le.groundLine, 0.35);
      for (let Ee = 1; Ee < Re - 2; Ee++) {
        const De = Ee / Math.max(1, Re), pe = Math.round(zi(Le, he, De) * 0.5), Oe = Math.round(Math.sin(De * 2.8 + (h & 7)) * 3), Ne = Math.round(n * 0.5 + Oe - pe);
        if (i.fillStyle = me, i.fillRect(Ne - 1, ae + Ee, pe * 2 + 2, 1), i.fillStyle = X, i.fillRect(Ne, ae + Ee, pe * 2, 1), Ee % 4 === 0) {
          i.fillStyle = le.groundHi;
          const ne = Math.max(2, Ne - 8 - Ee % 7), Me = Math.min(n - 6, Ne + pe * 2 + 3 + Ee % 6);
          i.fillRect(ne, ae + Ee, 3, 1), i.fillRect(ne + 1, ae + Ee - 1, 1, 1), i.fillRect(Me, ae + Ee, 3, 1), i.fillRect(Me + 1, ae + Ee - 1, 1, 1);
        }
        if (Ee % 6 === 2) {
          i.fillStyle = le.groundLine;
          const ne = Math.round(Ne + (Ee * 19 + h) % Math.max(8, pe * 2 - 4));
          i.fillRect(ne, ae + Ee, 2, 1);
        }
      }
    } else if (P === "mountain" && !m)
      for (let Le = 0, he = ae + 4; he < d - 3; Le++, he += 4 + Le * 2) {
        i.fillStyle = le.groundLine, i.fillRect(0, he, n, 1);
        for (let X = (Le * 13 + h % 11) % 24; X < n; X += 26)
          i.fillStyle = Lt(le.groundHi, 0.36), i.fillRect(X, he + 1, 11, Math.min(2, d - he - 3)), i.fillStyle = Lt(le.groundHi, 0.52), i.fillRect(X + 2, he + 1, 6, 1);
      }
    else {
      let Le = 4, he = 0;
      for (let X = ae + 4; X < d - 3; X += Le) {
        const me = Math.min(11, Le + (he < 3 ? 2 : 1));
        i.fillStyle = le.groundLine, i.fillRect(0, X, n, 1), X + 1 < d - 3 && (i.fillStyle = Lt(le.groundHi, 0.24), i.fillRect(0, X + 1, n, 1));
        const Ee = 14 + he * 5, De = he & 1 ? Ee >> 1 : 0, pe = Math.min(me - 1, d - 3 - X);
        for (let Oe = De; Oe < n; Oe += Ee)
          i.fillStyle = le.groundLine, i.fillRect(Oe, X + 1, 1, Math.max(1, pe)), (Oe + he * 7 + h) % 5 === 0 && pe > 1 && (i.fillStyle = Lt(le.groundHi, 0.16), i.fillRect(Oe + 2, X + 1, Math.min(Ee - 3, n - Oe - 2), Math.max(1, pe - 1)));
        Le = me, he++;
      }
    }
    i.fillStyle = Lt(I.haze, 0.22), i.fillRect(0, ae, n, 2), i.fillStyle = Lt(I.haze, 0.11), i.fillRect(0, ae + 2, n, 3);
    for (const Le of re)
      Nt(i, Le.x, ae + 5, Le.rx, Le.ry, I.light, Le.alpha), Nt(
        i,
        Le.x,
        ae + 4,
        Math.max(4, Math.round(Le.rx * 0.45)),
        Math.max(2, Math.round(Le.ry * 0.45)),
        I.lightCore,
        Le.alpha * 0.85
      );
    if (!m && I.beam) {
      i.save();
      const Le = L === "night" ? I.farRim : L === "war" ? I.light : I.skyGlow, he = L === "day" || L === "dusk" ? 0.11 : 0.08, X = L === "night" ? [{ x: Z - 6, w: Math.max(12, Math.round(n * 0.09)) }] : L === "day" ? [
        { x: Math.round(n * 0.26), w: Math.max(11, Math.round(n * 0.085)) },
        { x: Math.round(n * 0.64), w: Math.max(12, Math.round(n * 0.095)) }
      ] : [{ x: Math.round(n * 0.62), w: Math.max(12, Math.round(n * 0.1)) }];
      for (const me of X) {
        const Ee = i.createLinearGradient(0, 0, 0, d - 4);
        Ee.addColorStop(0, Lt(Le, he * 0.65)), Ee.addColorStop(0.45, Lt(Le, he)), Ee.addColorStop(1, Lt(Le, 0));
        const De = Math.round(d * 0.34);
        i.fillStyle = Ee, i.beginPath(), i.moveTo(me.x - 3, 0), i.lineTo(me.x + me.w + 3, 0), i.lineTo(me.x + me.w + 3 - De, d - 4), i.lineTo(me.x - 3 - De, d - 4), i.closePath(), i.fill();
        const pe = i.createLinearGradient(0, 0, 0, d - 6);
        pe.addColorStop(0, Lt(Le, he * 0.55)), pe.addColorStop(0.4, Lt(Le, he * 0.75)), pe.addColorStop(1, Lt(Le, 0)), i.fillStyle = pe, i.beginPath(), i.moveTo(me.x + 2, 0), i.lineTo(me.x + me.w - 2, 0), i.lineTo(me.x + me.w - 2 - De, d - 6), i.lineTo(me.x + 2 - De, d - 6), i.closePath(), i.fill();
      }
      i.restore();
    }
    if (i.fillStyle = le.groundLine, i.fillRect(0, d - 3, n, 3), i.fillStyle = Et(le.groundHi, le.groundA, 0.5), i.fillRect(0, d - 3, n, 1), te.size >= ln) {
      const Le = te.keys().next().value;
      Le !== void 0 && (_e(te.get(Le)), te.delete(Le));
    }
    return te.set(l, c), c;
  }
  function N(n, d, e, r, m, h, f, u) {
    if (k.perfTier === "eco" || u === "eco") return;
    const a = Gl.octopath_hd2d, l = f.ELEM_RAMPS || (a == null ? void 0 : a.ELEM_RAMPS);
    if (l)
      if (r === "rain")
        for (let s = 0; s < 16; s++) {
          const c = ((s * 23 + h % 37 - Math.floor(m * 48)) % (d + 12) + (d + 12)) % (d + 12) - 6, i = (s * 11 + Math.floor(m * 92)) % Math.max(1, e - 6);
          t(n, c, i, c - 3, i + 5, s % 3 === 0 ? l.ice.hi : l.ice.mid, 1);
        }
      else if (r === "snow")
        for (let s = 0; s < 16; s++) {
          const c = Math.round((s * 29 + h % 31 + Math.sin(m * 3 + s) * 5) % d), i = Math.round((s * 9 + m * 14) % Math.max(1, e - 4));
          n.fillStyle = s % 3 === 0 ? l.ice.core : l.ice.hi, n.fillRect(c < 0 ? c + d : c, i, 1, 1);
        }
      else if (r === "embers")
        for (let s = 0; s < 14; s++) {
          const c = Math.round((s * 31 + h % 29 + Math.sin(m * 3.8 + s) * 5) % d), i = Math.round(e - 3 - (s * 11 + m * 20) % Math.max(1, e - 4)), G = c < 0 ? c + d : c;
          n.fillStyle = s % 3 === 0 ? l.fire.core : s % 2 === 0 ? l.fire.hi : l.fire.mid, n.fillRect(G, i, 1, 1);
        }
      else if (r === "fog")
        Ae(n, 0, Math.round(e * 0.42) - 4, d, 10, 3, f.K2), Ae(n, 0, e - 16, d, 13, 3, f.K2);
      else
        for (let s = 0; s < 10; s++) {
          const c = Math.round(
            (s * 37 + h % 19 + Math.sin(m * 1.4 + s) * 4 + m * 5) % d
          ), i = Math.round(e - 5 - (s * 13 + m * 7) % Math.max(8, e - 8));
          n.fillStyle = s % 3 === 0 ? l.holy.hi : f.K3, n.fillRect(c < 0 ? c + d : c, i, 1, 1);
        }
  }
  function v(n, d, e, r, m, h, f, u, a = "human") {
    const l = z(20, 20), s = (X, me, Ee) => {
      const De = Math.round(X), pe = Math.round(me);
      De >= 1 && De <= 18 && pe >= 1 && pe <= 18 && (l[pe * 20 + De] = Ee);
    }, c = (X, me, Ee, De, pe) => {
      for (let Oe = 0; Oe < De; Oe++)
        for (let Ne = 0; Ne < Ee; Ne++) s(X + Ne, me + Oe, pe);
    }, i = d || { shoulder: 0, head: 0, glint: 0, prop: 0 }, G = u || {}, H = f || h.GOLD, L = h.ELEM_RAMPS, P = h.OUTLINE, I = "#251a36", Q = G.glintPulse ? "#fffdf5" : H.hi || h.K3, oe = (i.shoulder || 0) * 13 + (i.head || 0) * 7 + (i.glint || 0) * 5 + (i.prop || 0) * 3 >>> 0;
    if (a === "slime") {
      const X = G.breath ? 1 : 0, me = oe % 3 === 0 ? L.poison : oe % 3 === 1 ? L.ice : L.void, Ee = [
        null,
        me.hi,
        me.mid,
        me.dark,
        me.outline,
        me.core,
        H.mid,
        H.hi,
        I
      ];
      c(3, 14 + X, 14, 4 - X, 3), c(4, 10 + X, 12, 7 - X, 2), c(5, 7 + X, 10, 8 - X, 2), c(7, 5 + X, 6, 3, 1), c(5, 8 + X, 9, 4, 1), c(4, 15 + X, 12, 2 - Math.min(1, X), 3), c(4, 12 + X, 3, 4 - X, 3), c(6, 7 + X, 2, 2, 5), s(8, 6 + X, 5), c(9, 10 + X, 4, 4, 6), c(10, 11 + X, 2, 2, 7), c(13, 10 + X, 1, 2, 8), s(13, 10 + X, 5), c(15, 10 + X, 1, 2, 8), V(n, l, 20, 20, e, r, m, Ee, h, {
        ditherLv: G.ditherLv,
        hitFlash: G.hitFlash,
        outline: !0,
        outlineHex: me.outline || P.moss
      });
      return;
    }
    if (a === "spirit") {
      const X = G.breath ? -1 : 0, me = oe % 3 === 0 ? L.void : oe % 3 === 1 ? L.ice : L.holy, Ee = [null, me.hi, me.mid, me.dark, I, me.core, H.hi, H.mid];
      c(6, 4 + X, 8, 9, 3), c(7, 3 + X, 6, 3, 1), c(6, 5 + X, 8, 6, 2), c(10, 4 + X, 4, 5, 1), c(5, 11 + X, 10, 5, 3), c(7, 11 + X, 7, 4, 2), c(10, 12 + X, 4, 2, 1), c(5, 15, 2, 3, 2), c(9, 15, 2, 4, 1), c(13, 15, 2, 3, 2), c(7, 7 + X, 6, 4, 4), s(8, 8 + X, 5), s(9, 8 + X, 6), s(11, 8 + X, 5), s(12, 8 + X, 6), s(10, 6 + X, 7), V(n, l, 20, 20, e, r, m, Ee, h, {
        ditherLv: G.ditherLv,
        hitFlash: G.hitFlash,
        outline: !0,
        outlineHex: me.outline || P.ink
      });
      return;
    }
    if (a === "beast") {
      const X = (i.head || 0) % 4, me = (i.shoulder || 0) % 4, Ee = (i.prop || 0) % 4, De = (i.glint || 0) % 4, pe = Ki[oe % Ki.length] ?? Ki[0];
      if (!pe) return;
      const Oe = [null, pe.hi, pe.mid, pe.dark, I, H.mid, Q, "#fff5e4", "#e07a68"];
      if (c(3, 12, 12, 6, 3), c(5, 12, 9, 5, 2), c(4, 6, 10, 8, 2), c(8, 6, 7, 6, 1), c(4, 9, 3, 5, 3), X === 0 ? (c(4, 2, 3, 4, 1), s(5, 3, 8), c(11, 3, 3, 3, 1)) : X === 1 ? (c(3, 1, 2, 5, 5), s(2, 1, 7), c(12, 2, 2, 4, 5), s(12, 2, 7)) : X === 2 ? (c(3, 5, 3, 2, 1), c(12, 5, 3, 2, 1)) : (c(5, 2, 2, 4, 2), c(9, 1, 2, 5, 1), c(13, 2, 2, 4, 2)), me === 0 ? (c(13, 8, 5, 5, 1), c(12, 11, 6, 1, 4), s(14, 12, 7), s(16, 12, 7)) : me === 1 ? (c(13, 7, 5, 4, 2), c(14, 10, 4, 2, 5), s(17, 11, 7)) : me === 2 ? (c(12, 9, 6, 4, 1), c(13, 11, 5, 1, 4), s(15, 10, 6), s(17, 12, 7)) : (c(13, 8, 4, 5, 2), c(16, 9, 2, 3, 5)), Ee === 0)
        s(3, 8, 1), s(2, 10, 2), s(3, 12, 1);
      else if (Ee === 1)
        c(2, 7, 3, 6, 3), s(2, 8, 5), s(2, 11, 5);
      else if (Ee === 2)
        for (let Ne = 7; Ne <= 13; Ne += 2)
          s(3, Ne, 1), s(4, Ne, 5);
      else
        c(3, 10, 4, 4, 2);
      c(10, 8, 3, 2, 4), De === 0 ? (s(11, 8, 5), s(12, 8, 6)) : De === 1 ? (s(10, 8, 6), s(12, 8, 6)) : De === 2 ? (c(10, 8, 3, 1, 5), s(12, 8, 6)) : (s(11, 8, 6), s(11, 9, 5)), V(n, l, 20, 20, e, r, m, Oe, h, {
        ditherLv: G.ditherLv,
        hitFlash: G.hitFlash,
        outline: !0,
        outlineHex: pe.out || P.warm
      });
      return;
    }
    if (a === "mech") {
      const X = (i.shoulder || 0) % 4, me = (i.glint || 0) % 4, Ee = (i.head || 0) % 4, De = (i.prop || 0) % 4, pe = L.steel, Oe = [null, pe.hi, pe.mid, pe.dark, I, H.mid, Q, pe.core];
      c(3, 12, 14, 6, 3), c(4, 12, 12, 4, 2), c(5, 12, 9, 1, 1), X === 0 ? (c(5, 4, 10, 8, 2), c(8, 4, 7, 6, 1), c(10, 4, 4, 2, 7)) : X === 1 ? (c(4, 5, 12, 7, 2), c(2, 10, 3, 6, 1), c(15, 10, 3, 6, 1), c(7, 5, 7, 2, 7)) : X === 2 ? (c(6, 3, 8, 9, 2), c(4, 8, 12, 4, 1), c(8, 3, 4, 2, 7)) : (c(4, 4, 12, 8, 3), c(6, 4, 9, 6, 2), c(9, 4, 5, 2, 1)), Ee === 0 ? (c(6, 1, 1, 3, 1), s(6, 1, 6)) : Ee === 1 ? (c(5, 1, 1, 3, 1), c(14, 1, 1, 3, 1), s(14, 1, 6)) : Ee === 2 ? (c(8, 1, 4, 3, 2), s(10, 1, 5)) : (c(13, 2, 4, 2, 1), s(16, 2, 6)), c(6, 6, 9, 3, 4), me === 0 ? (c(8, 7, 6, 1, 5), s(11, 7, 6)) : me === 1 ? (s(8, 7, 6), s(12, 7, 6)) : me === 2 ? c(7, 7, 7, 1, 6) : (c(9, 6, 3, 3, 5), s(10, 7, 6)), De === 0 ? (c(9, 14, 3, 3, 4), s(10, 15, 6)) : De === 1 ? (c(7, 14, 6, 2, 5), s(10, 14, 6)) : De === 2 ? (s(8, 15, 6), s(11, 15, 6)) : (c(8, 13, 4, 4, 4), c(9, 14, 2, 2, 5), s(10, 14, 6)), V(n, l, 20, 20, e, r, m, Oe, h, {
        ditherLv: G.ditherLv,
        hitFlash: G.hitFlash,
        outline: !0,
        outlineHex: pe.outline || P.cool
      });
      return;
    }
    const x = i.shoulder || 0, C = i.head || 0, ee = i.glint || 0, de = i.prop || 0, le = Ui[G.isFoe && oe % 4 === 3 ? 3 : oe % 3] ?? Ui[0], ae = Ei[(oe + C * 3) % Ei.length] ?? Ei[0];
    if (!le || !ae) return;
    const ue = H.hi || h.GOLD.hi, re = H.mid || h.GOLD.mid, w = H.dark || h.GOLD.dark, Z = L.steel.core, Re = L.steel.hi, Le = [
      null,
      le.hi,
      le.mid,
      le.dark,
      le.out,
      ae.hi,
      ae.mid,
      ae.dark,
      ae.out,
      ue,
      re,
      w,
      Z,
      Q,
      le.blush,
      I,
      Re
    ];
    if (c(3, 13, 14, 6, 11), c(5, 13, 10, 5, 10), c(10, 13, 5, 3, 9), c(8, 11, 4, 3, 2), x === 0)
      c(1, 12, 5, 6, 10), c(2, 12, 3, 2, 16), c(14, 12, 5, 6, 10), c(15, 12, 3, 2, 12), s(10, 14, 13);
    else if (x === 1)
      c(5, 10, 2, 5, 9), c(13, 10, 2, 5, 9), c(9, 14, 2, 5, 13);
    else if (x === 2)
      c(3, 12, 14, 7, 11), c(6, 12, 8, 7, 10), c(9, 13, 2, 6, 9), s(10, 14, 13);
    else if (x === 3)
      c(4, 13, 12, 2, 12), s(9, 15, 13);
    else if (x === 4)
      c(2, 13, 16, 5, 10), c(3, 13, 14, 1, 9), c(9, 14, 2, 2, 13);
    else if (x === 5) {
      c(2, 11, 16, 7, 11);
      for (let X = 2; X <= 16; X += 3) c(X, 11, 2, 3, 16);
    } else x === 6 ? (c(5, 13, 10, 3, 11), c(10, 16, 3, 3, 9)) : (c(6, 13, 8, 6, 10), c(7, 15, 6, 1, 15));
    c(6, 4, 8, 8, 2), c(10, 4, 4, 7, 1), c(6, 4, 2, 8, 3), c(7, 11, 6, 1, 4), s(7, 9, 14), s(13, 9, 14), C === 0 ? (c(5, 4, 10, 8, 11), c(6, 4, 8, 2, 16), c(6, 6, 8, 4, 15), c(3, 3, 3, 2, 12), c(14, 3, 3, 2, 12)) : C === 1 ? (c(2, 5, 16, 2, 8), c(5, 2, 10, 3, 7), c(7, 2, 6, 1, 5), c(5, 4, 10, 1, 10)) : C === 2 ? (c(4, 2, 12, 10, 11), c(5, 2, 10, 2, 10), c(6, 5, 8, 6, 15)) : C === 3 ? (c(5, 3, 10, 9, 16), c(8, 3, 6, 3, 12), c(6, 7, 9, 2, 15), c(9, 2, 2, 3, 10)) : C === 4 ? (c(5, 3, 10, 4, 16), c(8, 3, 5, 2, 12), c(5, 7, 10, 2, 10), c(8, 7, 6, 1, 13)) : C === 5 ? (c(5, 3, 10, 2, 6), c(7, 3, 6, 1, 5), c(6, 2, 8, 1, 10), s(10, 1, 13)) : C === 6 ? (c(5, 3, 10, 3, 6), c(8, 3, 6, 1, 5), c(1, 5, 4, 5, 7), c(2, 5, 2, 2, 6)) : C === 7 ? (c(4, 3, 3, 11, 7), c(13, 3, 3, 10, 6), c(5, 2, 10, 3, 6), c(8, 2, 6, 2, 5)) : C === 8 ? (c(5, 3, 10, 3, 6), c(7, 3, 6, 1, 5), s(9, 1, 5), s(10, 2, 5)) : C === 9 ? (c(4, 2, 2, 3, 12), c(14, 2, 2, 3, 12), c(4, 5, 12, 2, 6), c(6, 5, 8, 1, 5)) : C === 10 ? (c(6, 1, 8, 1, 13), c(4, 3, 12, 3, 7), c(6, 3, 8, 2, 6), c(4, 5, 2, 6, 7), c(14, 5, 2, 6, 6)) : (c(5, 3, 10, 9, 16), c(8, 3, 6, 3, 12), c(7, 6, 7, 3, 15), c(9, 7, 3, 1, 13)), C !== 4 && C !== 11 && (C === 0 || C === 2 || C === 3 ? (s(8, 7, 10), s(8, 8, 13), s(12, 7, 13), s(12, 8, 10)) : ee === 0 ? (s(8, 7, 15), s(8, 8, 10), s(12, 7, 15), s(12, 8, 13)) : ee === 1 ? (s(8, 7, 15), c(11, 7, 2, 1, 15), s(12, 7, 13)) : ee === 2 ? (c(7, 7, 3, 2, 15), c(11, 7, 3, 2, 15), s(8, 7, 13), s(12, 7, 13)) : ee === 3 ? (s(8, 7, 15), c(11, 6, 3, 3, 15), s(12, 7, 13)) : ee === 4 ? (c(7, 7, 7, 1, 10), s(10 + (G.glintPulse ? 2 : 0), 7, 13)) : ee === 5 ? (s(8, 7, 15), s(12, 7, 15), s(10, 5, 13)) : (c(7, 7, 2, 2, 15), s(8, 7, 13), c(11, 7, 2, 2, 15), s(12, 7, 13))), de === 0 ? (s(16, 11, 16), s(17, 9, 12), s(18, 7, 13)) : de === 1 ? (c(15, 11, 4, 2, 16), s(18, 11, 13)) : de === 2 ? (c(16, 9, 1, 6, 7), c(15, 7, 3, 3, 10), s(16, 8, 13)) : de === 3 ? (c(15, 12, 3, 4, 11), c(16, 13, 1, 2, 13)) : de === 4 ? (c(16, 11, 3, 6, 16), c(17, 12, 1, 4, 10), s(17, 11, 12)) : (s(16, 8, 13), c(17, 10, 2, 1, 10)), V(n, l, 20, 20, e, r, m, Le, h, {
      ditherLv: G.ditherLv,
      hitFlash: G.hitFlash,
      outline: !0,
      outlineHex: P.ink
    });
  }
  function E(n, d, e, r, m, h, f, u = {}) {
    const a = Math.round(d), l = Math.round(e), s = Math.max(8, Math.round(r)), c = Math.max(8, Math.round(m)), i = f || h.GOLD, G = u.bevel !== !1;
    n.fillStyle = h.K0, n.fillRect(a - 1, l - 1, s + 2, c + 2), n.fillStyle = u.bgHex || h.K1, n.fillRect(a, l, s, c), u.hatch !== !1 && Te(n, a + 1, l + 1, s - 2, c - 2, 4, h.K0, !!u.reverseHatch), n.fillStyle = u.active ? i.hi : h.K3, n.fillRect(a, l, s, 1), n.fillRect(a, l, 1, c), n.fillStyle = u.active ? i.mid : h.K2, n.fillRect(a + s - 1, l, 1, c), n.fillRect(a, l + c - 1, s, 1), G && (n.fillStyle = h.K0, n.fillRect(a, l, 1, 1), n.fillRect(a + s - 1, l, 1, 1), n.fillRect(a, l + c - 1, 1, 1), n.fillRect(a + s - 1, l + c - 1, 1, 1));
  }
  function $(n, d, e, r, m, h, f, u = {}) {
    const a = Math.round(d), l = Math.round(e), s = Math.max(8, Math.round(r)), c = Math.max(4, Math.round(m)), i = Math.max(2, Math.min(12, u.segs || Math.floor((s - 2) / 4))), G = Math.ceil(xt(h, 0, 1) * i), H = Math.max(2, Math.floor((s - 2 - (i - 1)) / i)), L = u.hiCol || f.K3, P = u.midCol || f.K2;
    n.fillStyle = f.K0, n.fillRect(a, l, s, c);
    for (let I = 0; I < i; I++) {
      const Q = a + 1 + I * (H + 1);
      if (Q + H > a + s - 1) break;
      n.fillStyle = I < G ? L : f.K1, n.fillRect(Q, l + 1, H, 1), n.fillStyle = I < G ? P : f.K1, n.fillRect(Q, l + 2, H, Math.max(1, c - 3));
    }
  }
  function _(n, d, e, r, m, h, f, u = {}) {
    const a = Math.round(d), l = Math.round(e), s = Math.max(7, Math.round(u.radius || 10)), c = f || h.GOLD;
    for (let G = -s; G <= s; G++) {
      const H = r === 6 ? Math.abs(G) >= s - 1 ? 1 : 0 : Math.floor(Math.abs(G) * 0.62), L = Math.max(2, s - H);
      n.fillStyle = h.K0, n.fillRect(a - L - 1, l + G, L * 2 + 3, 1), n.fillStyle = G < 0 ? h.K2 : h.K1, n.fillRect(a - L, l + G, L * 2 + 1, 1), G === -s || G === s ? (n.fillStyle = c.hi, n.fillRect(a - L, l + G, L * 2 + 1, 1)) : (n.fillStyle = c.mid, n.fillRect(a - L, l + G, 1, 1), n.fillRect(a + L, l + G, 1, 1));
    }
    const i = m != null ? String(m) : `D${r || 20}`;
    F(
      n,
      i,
      a,
      l,
      h.K3,
      u.isCrit ? h.GOLD.hi : u.isFumble ? h.RED.hi : c.hi,
      h.K0,
      1,
      "center"
    );
  }
  function p() {
    ge(), S(), ce.clear();
  }
  return {
    prefs: k,
    doc: R,
    clamp: xt,
    lerp: zi,
    easeInQuad: Nl,
    easeOutQuad: Pl,
    easeOutCubic: ji,
    easeOutExpo: Wi,
    hash32: Bl,
    makeRng: wi,
    isObj: ct,
    mixHex: Et,
    hexToRgbaString: Lt,
    getPal: (n) => J.getPalette(n || k.paletteId),
    registerPalette: (n, d) => J.registerPalette(n, d),
    getTone: Il,
    classifyWeaponIcon: Al,
    computeStageMetrics: Ol,
    clampToSafeBox: Tl,
    createOffscreen: ye,
    releaseCanvas: _e,
    fillBayer: Ae,
    fillBayerBand: Ie,
    fillHatch: Te,
    drawPxLine: t,
    drawCenteredPxLine: B,
    drawJaggedLine: M,
    drawPixelSpark: Y,
    drawSolidDiamond: U,
    drawDitheredCloud: A,
    drawWith1pxRim: O,
    drawShockRing: W,
    drawMatrix16: b,
    drawComicText: g,
    drawCornerBadge: K,
    drawPixelIcon5: D,
    measurePixelText: _i,
    drawPixelText: F,
    drawPixelSeal: j,
    getBakedBg: T,
    drawWeather: N,
    drawPortrait20: v,
    drawBeveledCard: E,
    drawSegmentedBar: $,
    drawPixelDie: _,
    clearPatternCache: ge,
    clearBackdropCache: S,
    destroy: p
  };
}
function on(y) {
  const {
    clamp: o,
    lerp: R,
    easeOutCubic: k,
    easeOutExpo: J,
    makeRng: q,
    fillBayer: fe,
    drawCenteredPxLine: ce,
    drawPixelSpark: te,
    drawSolidDiamond: se,
    drawDitheredCloud: ie,
    drawShockRing: ye
  } = y;
  function _e(t, B, M, Y, U, A, O) {
    if (U <= 0 || U >= 1) return;
    const W = k(Math.min(1, U * 2.4));
    if ((U > 0.68 ? 1 - (U - 0.68) / 0.32 : 1) <= 0.12) return;
    const g = Math.round(B), K = Math.round(M), D = Math.max(3, Math.round(4 * W)), F = Math.max(6, Math.round(11 * W));
    for (let T = -F; T <= F; T++) {
      const N = T / F, v = Math.round(Math.sqrt(Math.max(0, 1 - N * N)) * D), E = K + T;
      t.fillStyle = A.K0, t.fillRect(g - v - 1, E, 3, 1), t.fillRect(g + v - 1, E, 3, 1), t.fillStyle = Math.abs(T) < F * 0.45 ? O.hi : O.mid, t.fillRect(g - v, E, 1, 1), t.fillRect(g + v, E, 1, 1);
    }
    const j = [
      [0, -F],
      [0, F],
      [-D, 0],
      [D, 0]
    ];
    for (const [T, N] of j)
      t.fillStyle = A.K0, t.fillRect(g + T - 2, K + N - 2, 5, 5), t.fillStyle = O.hi, t.fillRect(g + T - 1, K + N - 1, 3, 3), t.fillStyle = A.K3, t.fillRect(g + T, K + N, 1, 1);
    t.fillStyle = A.K0, t.fillRect(g - 2, K - 2, 5, 5), t.fillStyle = A.K3, t.fillRect(g - 1, K - 1, 3, 3);
  }
  function ge(t, B, M, Y, U, A) {
    const O = Math.max(2, Math.round(Y)), W = Math.round(B), b = Math.round(M);
    se(t, W, b, O, U, A.hi, A.dark), t.fillStyle = U.K3, t.fillRect(W - Math.max(0, O - 2), b - Math.max(0, O - 1), 1, 1);
  }
  function S(t, B, M, Y, U, A, O) {
    if (Y <= 0 || Y >= 1) return;
    const W = Math.round(B), b = Math.round(M), g = b - 18, K = Y > 0.68 ? 1 - (Y - 0.68) / 0.32 : 1;
    if (K <= 0.08) return;
    const D = (j, T, N, v) => {
      for (let E = 0; E < N; E++) {
        const $ = E / Math.max(1, N - 1), _ = Math.max(0, Math.round(v * ($ < 0.35 ? $ / 0.35 : 1 - ($ - 0.35) / 0.65))), p = T - E;
        t.fillStyle = O.K0, t.fillRect(j - _ - 1, p, _ * 2 + 3, 1), t.fillStyle = O.GREEN.dark, t.fillRect(j - _, p, _ * 2 + 1, 1), _ >= 1 && (t.fillStyle = O.GREEN.mid, t.fillRect(j - _, p, _ + 1, 1)), t.fillStyle = $ > 0.55 ? O.K3 : O.GREEN.hi, t.fillRect(j - Math.max(0, _ - 1), p, 1, 1);
      }
    }, F = [
      { ox: -9, dy: 0, h: 7, w: 2, d: 0.06, vx: -5 },
      { ox: 0, dy: -4, h: 9, w: 3, d: 0, vx: 0 },
      { ox: 9, dy: 1, h: 7, w: 2, d: 0.1, vx: 5 }
    ];
    for (const j of F) {
      const T = o((Y - j.d) / 0.72, 0, 1);
      if (T <= 0.02 || T >= 0.96) continue;
      const N = Math.sin(T * Math.PI) * 10 * U, v = Math.round(W + j.ox + j.vx * T), E = Math.round(g + j.dy + 6 - N);
      D(v, E, Math.max(4, Math.round(j.h * U * (0.65 + 0.35 * K))), j.w);
    }
    Y < 0.52 && te(t, W, g, Math.round(4 * U), O.GREEN.hi, O.K0), ye(t, W, b - 2, Math.round(14 * U), 4, Y, O, O.GREEN);
  }
  function be(t, B, M, Y, U, A, O, W, b, g, K, D = "thermal_flame") {
    if (O <= 0 || O >= 1) return;
    const F = Math.round(B + A * 12), j = Math.round(M - 4), T = Math.round(Y), N = Math.round(U - 2), v = o(O / 0.62, 0, 1), E = ($) => ({
      x: Math.round(R(F, T, k($))),
      y: Math.round(R(j, N, k($)) - Math.sin($ * Math.PI) * 5)
    });
    if (O < 0.42 && _e(t, F - A * 2, j, A, O / 0.42, g, K), v < 0.96)
      for (let $ = 7; $ >= 1; $--) {
        const _ = o(v - $ * 0.055, 0, 1);
        if (_ <= 0.02) continue;
        const p = E(_), n = $ <= 2 ? 3 : $ <= 4 ? 2 : 1, d = p.y + Math.round(Math.sin(_ * 22 + $) * 1.5);
        t.fillStyle = g.K0, t.fillRect(p.x - 1, d - (n >> 1) - 1, n + 2, n + 2), t.fillStyle = $ <= 2 ? g.K3 : $ <= 4 ? K.hi : K.mid, t.fillRect(p.x, d - (n >> 1), n, n);
      }
    if (v < 0.96) {
      const $ = E(v), _ = $.x, p = $.y;
      if (D === "cryo_shard") {
        for (let n = -7; n <= 7; n++) {
          const d = _ + A * n, e = n < 0 ? Math.max(0, Math.floor((7 + n) * 0.55)) : Math.max(0, Math.floor((7 - n) * 0.65));
          t.fillStyle = g.K0, t.fillRect(d, p - e - 1, 1, e * 2 + 3), t.fillStyle = K.mid, t.fillRect(d, p - e, 1, e * 2 + 1), t.fillStyle = K.hi, t.fillRect(d, p - e, 1, Math.max(1, e)), Math.abs(n) <= 4 && (t.fillStyle = g.K3, t.fillRect(d, p, 1, 1));
        }
        te(t, _ - A * 3, p - 4, 2, g.K3, g.K0);
      } else if (D === "caustic_mist")
        ge(t, _, p, 4.5 * W, g, g.GREEN), ge(t, _ - A * 5, p - 3, 2, g, g.GREEN), ge(t, _ - A * 4, p + 4, 2, g, g.GREEN);
      else if (D === "shadow_void")
        t.fillStyle = g.K0, t.fillRect(_ - 6, p - 5, 13, 11), t.fillRect(_ - 5, p - 6, 11, 13), t.fillStyle = K.hi, t.fillRect(_ - 5, p - 4, 11, 9), t.fillRect(_ - 4, p - 5, 9, 11), t.fillStyle = K.dark, t.fillRect(_ - 4, p - 3, 9, 7), t.fillStyle = g.K0, t.fillRect(_ - 2, p - 2, 5, 5), t.fillStyle = g.K3, t.fillRect(_ + A, p - 1, 2, 3);
      else if (D === "holy_light")
        ce(t, _ - A * 8, p, _ + A * 7, p, g.K0, 5), ce(t, _ - A * 7, p, _ + A * 6, p, g.GOLD.mid, 3), ce(t, _ - A * 6, p, _ + A * 7, p, g.K3, 1), t.fillStyle = g.K0, t.fillRect(_ - A * 6 - 1, p - 5, 5, 11), t.fillStyle = g.GOLD.hi, t.fillRect(_ - A * 6, p - 4, 3, 9), t.fillStyle = g.K3, t.fillRect(_ - A * 5, p - 3, 1, 7);
      else {
        const n = Math.max(4, Math.round(5 * W));
        t.fillStyle = g.K0, t.fillRect(_ - n - 1, p - n, n * 2 + 3, n * 2 + 1), t.fillRect(_ - n, p - n - 1, n * 2 + 1, n * 2 + 3), t.fillStyle = K.mid, t.fillRect(_ - n, p - n, n * 2 + 1, n * 2 + 1), t.fillStyle = g.GOLD.mid, t.fillRect(_ - n + 1, p - n + 1, n * 2 - 1, n * 2 - 1), t.fillStyle = g.GOLD.hi, t.fillRect(_ - 2, p - 2, 5, 5), t.fillStyle = g.K3, t.fillRect(_ - 1 + A, p - 1, 3, 3), t.fillStyle = g.K0, t.fillRect(_ - A * (n + 5), p - 3, 5, 2), t.fillRect(_ - A * (n + 4), p + 2, 5, 2), t.fillStyle = K.hi, t.fillRect(_ - A * (n + 4), p - 3, 4, 1), t.fillRect(_ - A * (n + 3), p + 2, 4, 1);
      }
    } else {
      const $ = o((O - 0.58) / 0.42, 0, 1);
      ye(t, T, N + 2, Math.round(18 * W), 6, $, g, K), $ < 0.52 && (te(t, T, N, Math.round(6 * W), g.K3, g.K0), ye(t, T, N + 2, Math.round(11 * W), 4, $ / 0.52, g, g.GOLD));
    }
  }
  function Ae(t, B, M, Y, U, A, O) {
    if (U <= 0 || U >= 1) return;
    const W = Math.round(B), b = Math.round(M), g = b - 16, K = U > 0.55 ? 1 - (U - 0.55) / 0.45 : 1, D = q(A ^ 26369);
    if (U < 0.22) {
      const T = 1 - U / 0.22;
      ie(
        t,
        W,
        g,
        Math.max(4, Math.round((Y + 5) * (0.5 + 0.6 * T))),
        0.95,
        O.K3,
        O.GOLD.hi
      ), te(t, W, g, Math.round(6 * T + 2), O.K3, O.K0);
    }
    ye(
      t,
      W,
      b - 2,
      Math.round(Y * 2.5),
      Math.round(Y * 0.62),
      U,
      O,
      O.GOLD
    ), fe(
      t,
      W - Y - 4,
      b - 2,
      (Y + 4) * 2,
      3,
      Math.round(K * 12),
      O.K0
    );
    const F = k(U), j = [
      { ox: 0, oy: -6 - F * 18, r: 5 + F * 7, c1: O.K1, c2: O.K0 },
      { ox: -7, oy: -4 - F * 13, r: 4 + F * 5, c1: O.K2, c2: O.K1 },
      { ox: 7, oy: -5 - F * 14, r: 4 + F * 5, c1: O.K1, c2: O.K0 }
    ];
    for (const T of j)
      ie(t, W + T.ox, b + T.oy, T.r, K * 0.88, T.c1, T.c2);
    for (let T = 0; T < 10; T++) {
      const N = -Math.PI * 0.15 - D() * Math.PI * 0.7, v = 16 + D() * 24, E = Math.round(W + Math.cos(N) * v * U), $ = Math.round(g + Math.sin(N) * v * U + 24 * U * U);
      $ <= b + 1 && (t.fillStyle = O.K0, t.fillRect(E - 1, $ - 1, 3, 3), t.fillStyle = T % 3 === 0 ? O.GOLD.hi : O.RED.mid, t.fillRect(E, $, T % 3 === 0 ? 2 : 1, 1));
    }
  }
  function Ie(t, B, M, Y, U, A, O, W, b, g) {
    var d, e;
    if (A <= 0 || A >= 1) return;
    const K = Math.round(B), D = Math.round(M), F = A < 0.22 ? J(A / 0.22) : A > 0.68 ? 1 - (A - 0.68) / 0.32 : 1;
    if (F <= 0.14) return;
    const j = Math.floor(A * 12 + (O & 7)) % 4, T = ((d = W.ELEM_RAMPS) == null ? void 0 : d.fire) ?? {
      core: W.K3,
      hi: (g ?? W.GOLD).hi,
      mid: b.mid,
      dark: b.dark,
      outline: W.K0
    }, N = T.outline || ((e = W.OUTLINE) == null ? void 0 : e.warm) || W.K0, v = (r, m, h, f, u) => {
      const a = Math.max(5, Math.round(h)), l = Math.max(2, Math.round(f));
      for (let s = 0; s < a; s++) {
        const c = s / Math.max(1, a - 1), i = c < 0.28 ? 0.72 + c / 0.28 * 0.28 : (1 - (c - 0.28) / 0.72) ** 0.82, G = Math.max(0, Math.round(l * i)), H = Math.round(r + (c > 0.45 ? u * ((c - 0.45) / 0.55) : 0)), L = m - s;
        t.fillStyle = N, t.fillRect(H - G - 1, L, G * 2 + 3, 1), t.fillStyle = c > 0.72 ? T.dark : T.mid, t.fillRect(H - G, L, G * 2 + 1, 1);
        const P = Math.max(0, Math.round(G * 0.68));
        c < 0.74 && P >= 1 && (t.fillStyle = T.hi, t.fillRect(H - P, L, P * 2 + 1, 1));
        const I = Math.max(0, Math.round(G * 0.38));
        c < 0.46 && I >= 1 && (t.fillStyle = T.core, t.fillRect(H - I, L, I * 2 + 1, 1));
      }
      t.fillStyle = N, t.fillRect(r - l, m + 1, l * 2 + 1, 1);
    }, E = Math.min(20, Math.max(11, Math.round(Y * 0.72 * F))), $ = Math.min(7, Math.max(4, Math.round(U * 0.85 * F))), _ = j % 2 === 0 ? -2 : -1, p = j === 1 ? 1 : j === 3 ? -1 : 0, n = j % 2 === 0 ? 1 : 2;
    if (v(K - $ - 1, D - 1, E * 0.68, $ * 0.7, _), v(K + $ + 1, D - 1, E * 0.74, $ * 0.72, n), v(K, D, E, $, p), F > 0.35) {
      const r = [
        [0, -4],
        [1, 4]
      ];
      for (const [m, h] of r) {
        const f = (A * 1.8 + m * 0.45) % 1, u = K + h + (m === 0 ? _ : n), a = Math.round(D - E - 2 - f * 8);
        t.fillStyle = N, t.fillRect(u - 1, a - 1, 4, 4), t.fillStyle = m === 0 ? T.hi : T.core, t.fillRect(u, a, 2, 2);
      }
    }
  }
  function Te(t, B, M, Y, U, A, O, W, b = !1, g = 0.45, K = {}) {
    const D = o(g, 0, 1);
    if (D <= 0.01 || D >= 0.99) return;
    const F = Y - B, j = U - M, T = Math.hypot(F, j);
    if (T < 2) return;
    const N = -j / T, v = F / T, E = F / T, $ = j / T, _ = q(A ^ 37351), p = K.segs || o(Math.round(T / 10), 4, 8), n = (K.amp || o(T * 0.14, 3.5, 9.5)) * (b ? 1.18 : 1), d = [{ x: Math.round(B), y: Math.round(M) }];
    for (let i = 1; i < p; i++) {
      const G = i / p, H = Math.sin(G * Math.PI), P = (i % 2 === 1 ? 1 : -1) * (_() < 0.18 ? -1 : 1) * (0.45 + _() * 0.65) * n * (0.45 + 0.55 * H), I = (_() - 0.5) * (T / p) * 0.28;
      d.push({
        x: Math.round(B + F * G + N * P + E * I),
        y: Math.round(M + j * G + v * P + $ * I)
      });
    }
    d.push({ x: Math.round(Y), y: Math.round(U) });
    const e = D < 0.22 ? J(D / 0.22) : 1, r = D > 0.64 ? o((D - 0.64) / 0.36, 0, 1) : 0, m = Math.max(1, Math.ceil((d.length - 1) * e)), h = D >= 0.16 && D <= 0.58, f = r > 0.45 ? 1 : b && h ? 4 : 3, u = r > 0.35 ? 1 : b && h ? 3 : 2, a = [], l = K.branches !== void 0 ? K.branches : b ? 3 : 2;
    if (l > 0 && e > 0.45 && r < 0.72)
      for (let i = 0; i < l; i++) {
        const G = 1 + Math.floor((i + 0.5) / l * Math.max(1, d.length - 2));
        if (G >= m || G >= d.length - 1) continue;
        const H = d[G];
        if (!H) continue;
        const L = (i + (A & 1)) % 2 === 0 ? 1 : -1, P = (6 + _() * 8) * (b ? 1.2 : 0.95) * (1 - r * 0.45), I = {
          x: Math.round(H.x + (E * 0.55 + N * L * 0.85) * (P * 0.52)),
          y: Math.round(H.y + ($ * 0.55 + v * L * 0.85) * (P * 0.52))
        }, Q = {
          x: Math.round(
            I.x + (E * 0.82 + N * L * 0.55) * (P * 0.58) + (_() - 0.5) * 3
          ),
          y: Math.round(
            I.y + ($ * 0.82 + v * L * 0.55) * (P * 0.58) + (_() - 0.5) * 3
          )
        };
        a.push([H, I, Q]);
      }
    const s = (i) => r <= 0.15 || (A + i * 13) % 7 / 7 >= r * 0.85;
    for (let i = 0; i < m; i++) {
      if (!s(i)) continue;
      const G = d[i], H = d[i + 1];
      !G || !H || ce(t, G.x, G.y, H.x, H.y, O.K0, f);
    }
    for (const [i, G, H] of a)
      ce(t, i.x, i.y, G.x, G.y, O.K0, 3), ce(t, G.x, G.y, H.x, H.y, O.K0, 2);
    const c = h ? W.hi : W.mid;
    for (let i = 0; i < m; i++) {
      if (!s(i)) continue;
      const G = d[i], H = d[i + 1];
      !G || !H || ce(t, G.x, G.y, H.x, H.y, c, u);
    }
    for (const [i, G, H] of a)
      ce(t, i.x, i.y, G.x, G.y, W.mid, 1), ce(t, G.x, G.y, H.x, H.y, W.hi, 1);
    for (let i = 0; i < m; i++) {
      if (!s(i)) continue;
      const G = d[i], H = d[i + 1];
      !G || !H || (r < 0.65 && ce(t, G.x, G.y, H.x, H.y, O.K3, 1), i > 0 && h && i % 2 === 1 && (t.fillStyle = O.K3, t.fillRect(G.x, G.y, 1, 1), b && (t.fillStyle = W.hi, t.fillRect(G.x - 1, G.y, 1, 1), t.fillRect(G.x + 1, G.y, 1, 1), t.fillRect(G.x, G.y - 1, 1, 1), t.fillRect(G.x, G.y + 1, 1, 1))));
    }
    if (D < 0.22) {
      const i = d[m];
      i && te(t, i.x, i.y, b ? 4 : 3, O.K3, O.K0);
    } else if (h && !K.noEndSpark) {
      const i = d[d.length - 1];
      i && te(t, i.x, i.y, b ? 4 : 2, D < 0.4 ? O.K3 : W.hi, O.K0);
    }
    if (r > 0.15)
      for (let i = 0; i < (b ? 5 : 3); i++) {
        const G = d[1 + Math.floor(_() * Math.max(1, d.length - 2))];
        if (!G) continue;
        const H = G.x + Math.round((_() - 0.5) * 10), L = G.y + Math.round((_() - 0.5) * 10);
        t.fillStyle = O.K0, t.fillRect(H - 1, L - 1, 3, 3), t.fillStyle = i % 2 === 0 ? O.K3 : W.hi, t.fillRect(H, L, 1, 1);
      }
  }
  function z(t, B, M, Y, U, A, O, W, b, g, K, D, F = 3, j = "") {
    var e;
    if (O <= 0 || O >= 1) return;
    const T = j || "spell_crescent", N = o(F, 3, 4), v = Math.round(B + A * 11), E = Math.round(M - 4), $ = Math.round(Y), _ = Math.round(U - 2), p = o((Math.min(E, _) - 4) / 22, 0.45, 1), n = (e = t == null ? void 0 : t.canvas) != null && e.height ? t.canvas.height : 56;
    O < 0.48 && _e(t, v - A * 2, E, A, O / 0.48, K, D);
    const d = [
      {
        syOff: Math.round(-9 * p),
        eyOff: Math.round(-6 * p),
        arc: Math.round(15 * p),
        d: 0
      },
      {
        syOff: Math.round(6 * p),
        eyOff: Math.round(4 * p),
        arc: Math.round(-10 * p),
        d: 0.09
      },
      { syOff: -2, eyOff: 0, arc: Math.round(5 * p), d: 0.17 },
      { syOff: Math.round(-11 * p), eyOff: 2, arc: Math.round(19 * p), d: 0.25 }
    ];
    for (let r = 0; r < N; r++) {
      const m = d[r];
      if (!m) continue;
      const h = o((O - m.d) / 0.58, 0, 1);
      if (h <= 0 || h >= 1) continue;
      const f = o(h / 0.72, 0, 1), u = (a) => {
        const l = k(a);
        return {
          x: Math.round(R(v, $, l)),
          y: o(
            Math.round(R(E + m.syOff, _ + m.eyOff, l) - Math.sin(a * Math.PI) * m.arc),
            3,
            n - 4
          )
        };
      };
      for (let a = 5; a >= 1; a--) {
        const l = o(f - a * 0.06, 0, 1);
        if (l <= 0.02) continue;
        const s = u(l);
        t.fillStyle = a <= 2 ? K.K3 : a <= 4 ? D.hi : D.dark, t.fillRect(s.x, s.y, a <= 2 ? 2 : 1, 1);
      }
      if (f < 0.96) {
        const a = u(f), l = u(Math.max(0, f - 0.08)), s = a.x - l.x, c = a.y - l.y, i = Math.hypot(s, c) || 1, G = s / i, H = c / i, L = -H, P = G;
        if (b === "caustic_mist")
          ge(t, a.x, a.y, 3, K, K.GREEN);
        else if (T === "spell_star")
          se(t, a.x, a.y, 3, K, D.hi, D.mid, K.K3), te(t, a.x, a.y, 4, K.K3, K.K0);
        else if (T === "spell_icicle") {
          const I = Math.round(a.x - G * 6), Q = Math.round(a.y - H * 6), oe = Math.round(a.x + G * 5), x = Math.round(a.y + H * 5);
          ce(t, I, Q, oe, x, K.K0, 5), ce(t, I, Q, oe, x, D.mid, 3), ce(
            t,
            Math.round(I + L),
            Math.round(Q + P),
            oe,
            x,
            D.hi,
            1
          ), ce(t, a.x, a.y, oe, x, K.K3, 1);
        } else {
          const I = Math.round(a.x + G * 4), Q = Math.round(a.y + H * 4), oe = Math.round(a.x - G * 4 + L * 4), x = Math.round(a.y - H * 4 + P * 4), C = Math.round(a.x - G * 4 - L * 4), ee = Math.round(a.y - H * 4 - P * 4);
          ce(t, oe, x, I, Q, K.K0, 4), ce(t, C, ee, I, Q, K.K0, 4), ce(t, oe, x, I, Q, D.mid, 2), ce(t, C, ee, I, Q, D.mid, 2), ce(
            t,
            Math.round((oe + I) * 0.5),
            Math.round((x + Q) * 0.5),
            I,
            Q,
            K.K3,
            1
          ), ce(
            t,
            Math.round((C + I) * 0.5),
            Math.round((ee + Q) * 0.5),
            I,
            Q,
            K.K3,
            1
          ), t.fillStyle = K.K3, t.fillRect(I, Q, 2, 2);
        }
      } else {
        const a = o((h - 0.72) / 0.28, 0, 1);
        te(
          t,
          $,
          _ + m.eyOff,
          Math.max(2, Math.round((4 - a * 2) * W)),
          K.K3,
          K.K0
        );
      }
    }
  }
  function V(t, B, M, Y, U, A, O, W) {
    var D, F;
    if (Y < 3) return;
    const b = ((D = O.ELEM_RAMPS) == null ? void 0 : D.ice) ?? {
      core: O.K3,
      hi: W.hi,
      mid: W.mid,
      dark: W.dark,
      outline: O.K0
    }, g = b.outline || ((F = O.OUTLINE) == null ? void 0 : F.cool) || O.K0, K = (j, T, N, v, E) => {
      if (N < 3) return;
      for (let p = 0; p < N; p++) {
        const n = p / N, d = Math.max(0, Math.round(v * (1 - n))), e = Math.round(j + E * n), r = Math.round(T - p);
        t.fillStyle = g, t.fillRect(e - d - 1, r, 1, 1), t.fillRect(e + d + 1, r, 1, 1);
        for (let m = -d; m <= d; m++)
          t.fillStyle = m === -d && p > 2 && p < N - 2 ? b.core : m < 0 ? b.hi : m === 0 ? b.mid : b.dark, t.fillRect(e + m, r, 1, 1);
      }
      const $ = Math.round(j + E), _ = Math.round(T - N);
      t.fillStyle = g, t.fillRect($ - 1, _ - 1, 3, 2), t.fillStyle = b.core, t.fillRect($, _, 1, 1);
    };
    fe(t, Math.round(B - 10), Math.round(M - 2), 20, 3, 9, b.dark), K(B - 6, M, Math.round(Y * 0.62), Math.max(2, U - 1), -3), K(B + 6, M, Math.round(Y * 0.56), Math.max(2, U - 1), 4), K(B, M, Y, U, A), Y >= 10 && te(
      t,
      Math.round(B + A * 0.7),
      Math.round(M - Y * 0.72),
      2,
      b.core,
      g
    );
  }
  return {
    drawCqMagicCircle: _e,
    drawCqBubble: ge,
    drawCqToxicSplash: S,
    drawArcaneBolt: be,
    drawSmokeBlast: Ae,
    drawFlamePillar: Ie,
    drawAngularLightning: Te,
    drawSpellBarrage: z,
    drawFrostSpike: V
  };
}
function sn(y) {
  const {
    clamp: o,
    lerp: R,
    easeInQuad: k,
    easeOutExpo: J,
    drawCenteredPxLine: q,
    drawPixelSpark: fe,
    drawShockRing: ce,
    drawWith1pxRim: te
  } = y;
  function se(S, be, Ae, Ie, Te, z, V, t, B, M, Y = !1, U = "") {
    if (z <= 0 || z >= 1) return;
    const A = z < 0.42 ? J(z / 0.42) : z < 0.74 ? 1 : 1 - k((z - 0.74) / 0.26);
    if ((z > 0.8 ? 1 - (z - 0.8) / 0.2 : 1) <= 0.08) return;
    const W = Math.round(be + V * 8), b = Math.round(Ae + 1), g = Math.round(Ie + V * Math.round((Y ? 6 : 8) * t)), K = Math.round(Te - 1), D = Math.round(R(W + V * 8, g, A)), F = Math.round(R(b, K, A));
    if (Y) {
      const p = U || "rapier_cup";
      if (p === "rapier_dagger") {
        const d = [
          { dy: -5, d: 0, len: 13 },
          { dy: 4, d: 0.16, len: 14 }
        ];
        for (const e of d) {
          const r = o((z - e.d) / 0.62, 0, 1);
          if (r <= 0 || r >= 1) continue;
          const m = r < 0.42 ? J(r / 0.42) : 1 - k((r - 0.42) / 0.58), h = Math.round(R(W + V * 8, g + V * 2, m)), f = K + e.dy, u = h - V * Math.round(e.len * t), a = Math.min(u, h), l = Math.abs(h - u);
          S.fillStyle = B.K0, S.fillRect(a - 1, f - 2, l + 3, 5), S.fillStyle = B.K2, S.fillRect(a, f, l, 2), S.fillStyle = B.K3, S.fillRect(a, f - 1, l, 1), S.fillStyle = M.hi, S.fillRect(h - V * 3, f, 3, 1), S.fillStyle = B.K0, S.fillRect(u - 1, f - 3, 3, 7), S.fillRect(u - V * 4, f - 1, 5, 3), S.fillStyle = B.GOLD.mid, S.fillRect(u, f - 2, 1, 5), S.fillStyle = B.K1, S.fillRect(u - V * 3, f, 3, 1), r > 0.18 && r < 0.7 && fe(S, h + V, f, r < 0.4 ? 3 : 2, B.K3, B.K0);
        }
        return;
      }
      if (p === "rapier_estoc") {
        const d = D - V * Math.round(28 * t), e = Math.min(d, D), r = Math.abs(D - d);
        if (z >= 0.14 && z < 0.74) {
          const m = o((z - 0.14) / 0.6, 0, 1), h = D - V * Math.round(6 + m * 6), f = Math.max(3, Math.round((3 + m * 7) * t));
          for (let u = 0; u < 12; u++) {
            const a = u / 12 * Math.PI * 2;
            S.fillStyle = Math.cos(a) * V > 0 ? M.hi : B.K2, S.fillRect(
              Math.round(h + Math.cos(a) * 2),
              Math.round(F + Math.sin(a) * f),
              1,
              1
            );
          }
        }
        S.fillStyle = B.K0, S.fillRect(e - 1, F - 2, r + 3, 5), S.fillStyle = B.K1, S.fillRect(e, F + 1, r, 1), S.fillStyle = B.K2, S.fillRect(e, F, r, 1), S.fillStyle = B.K3, S.fillRect(e, F - 1, r, 1), S.fillStyle = M.hi, S.fillRect(D - V * 4, F, 5, 1), S.fillStyle = B.K0, S.fillRect(d - 2, F - 5, 5, 11), S.fillStyle = B.GOLD.mid, S.fillRect(d - 1, F - 4, 3, 9), S.fillStyle = B.GOLD.hi, S.fillRect(d, F - 4, 1, 9), S.fillStyle = B.K0, S.fillRect(d - V * 5, F - 2, 5, 5), S.fillStyle = B.K3, S.fillRect(d - V * 4, F - 1, 3, 3), z > 0.18 && z < 0.72 && fe(S, D + V * 2, F, 4, B.K3, B.K0);
        return;
      }
      const n = [
        { dy: -5, d: 0, len: 20 },
        { dy: 4, d: 0.14, len: 22 },
        { dy: -1, d: 0.28, len: 25 }
      ];
      for (const d of n) {
        const e = o((z - d.d) / 0.56, 0, 1);
        if (e <= 0 || e >= 1) continue;
        const r = e < 0.45 ? J(e / 0.45) : 1 - k((e - 0.45) / 0.55), m = Math.round(R(W + V * 6, g, r)), h = K + d.dy, f = m - V * Math.round(d.len * t);
        q(S, f, h, m, h, B.K0, 3), q(S, f, h, m, h, B.K3, 1), S.fillStyle = M.hi, S.fillRect(m - V * 3, h, 4, 1), S.fillStyle = B.K0, S.fillRect(f - 2, h - 3, 4, 7), S.fillStyle = B.GOLD.hi, S.fillRect(f - 1, h - 2, 2, 5), S.fillStyle = B.K0, S.fillRect(f - V, h - 1, 1, 3), S.fillStyle = B.K3, S.fillRect(f - V * 3, h, 2, 1), e > 0.2 && e < 0.72 && fe(S, m + V, h, e < 0.42 ? 3 : 2, B.K3, B.K0);
      }
      return;
    }
    const j = U || "spear_willow", T = Math.max(26, Math.round((j === "spear_lance" ? 38 : 36) * t)), N = D - V * T;
    if (z >= 0.14 && z < 0.78) {
      const p = o((z - 0.14) / 0.64, 0, 1), n = j === "spear_lance" ? [
        { off: 6, rMax: 11, col: B.K3 },
        { off: 15, rMax: 8, col: M.hi },
        { off: 24, rMax: 5, col: B.GOLD.hi }
      ] : [
        { off: 7, rMax: 9, col: B.K3 },
        { off: 16, rMax: 6, col: M.hi }
      ];
      for (const d of n) {
        const e = D - V * Math.round(d.off + p * 5), r = Math.max(3, Math.round((3 + p * d.rMax) * t));
        for (let m = 0; m < 14; m++) {
          const h = m / 14 * Math.PI * 2, f = Math.round(e + Math.cos(h) * 2), u = Math.round(F + Math.sin(h) * r);
          p > 0.6 && (m & 1) === 1 || (S.fillStyle = B.K0, S.fillRect(f, u + 1, 1, 1), S.fillStyle = Math.cos(h) * V > 0 ? d.col : B.K2, S.fillRect(f, u, 1, 1));
        }
      }
    }
    if (j === "spear_lance") {
      const p = N + V * 8, n = Math.max(16, Math.abs(D - p));
      q(S, N, F, p, F, B.K0, 4), q(S, N, F, p, F, B.GOLD.dark, 2);
      for (let d = 0; d <= n; d++) {
        const e = d / n, r = Math.max(0, Math.round((1 - e) * 4)), m = p + V * d;
        S.fillStyle = B.K0, S.fillRect(m, F - r - 1, 1, r * 2 + 3), S.fillStyle = (d >> 1) % 3 === 0 ? M.mid : B.K2, S.fillRect(m, F - r, 1, r * 2 + 1), S.fillStyle = B.K3, S.fillRect(m, F - r, 1, Math.max(1, r));
      }
      S.fillStyle = B.K0, S.fillRect(p - 2, F - 6, 5, 13), S.fillStyle = B.GOLD.mid, S.fillRect(p - 1, F - 5, 3, 11), S.fillStyle = B.GOLD.hi, S.fillRect(p + (V > 0 ? 1 : -1), F - 5, 1, 11), z >= 0.18 && z < 0.72 && fe(S, D + V * 2, F, Math.max(3, Math.round(5 * t)), B.K3, B.K0);
      return;
    }
    const v = D - V * 10;
    if (q(S, N, F, v, F, B.K0, 3), S.fillStyle = B.GOLD.dark, S.fillRect(Math.min(N, v), F, Math.abs(v - N), 1), S.fillStyle = B.K3, S.fillRect(Math.min(N, v), F - 1, Math.abs(v - N), 1), S.fillStyle = B.GOLD.hi, S.fillRect(v - V, F - 1, 2, 3), j === "spear_halberd") {
      const p = v + V * 2;
      for (const d of [-1, 1])
        S.fillStyle = B.K0, S.fillRect(p - V * 3, F + d * 2 - (d < 0 ? 5 : 0), 7, 6), S.fillStyle = B.K2, S.fillRect(p - V * 2, F + d * 2 - (d < 0 ? 3 : 0), 4, 4), S.fillStyle = B.K3, S.fillRect(p + V, F + d * 3 - (d < 0 ? 3 : 0), 2, 4), S.fillStyle = M.hi, S.fillRect(p + V * 2, F + d * 5, 1, 2);
      const n = [1, 1, 2, 2, 1, 1, 1, 1, 0, 0];
      for (let d = 0; d < n.length; d++) {
        const e = v + V * (d + 1), r = n[d] ?? 0;
        S.fillStyle = B.K0, S.fillRect(e, F - r - 1, 1, r * 2 + 3), S.fillStyle = B.K2, S.fillRect(e, F, 1, r + 1), S.fillStyle = B.K3, S.fillRect(e, F - r, 1, r + 1);
      }
      z >= 0.18 && z < 0.72 && fe(S, D + V * 2, F, Math.max(2, Math.round(4 * t)), B.K3, B.K0);
      return;
    }
    const E = Math.round(Math.sin(z * 18) * 1.2), $ = v - V * 2;
    S.fillStyle = B.K0, S.fillRect($ - V * 4, F + 1, 6, 3), S.fillStyle = M.mid, S.fillRect($ - V * 3, F + 1, 4, 2), S.fillStyle = M.hi, S.fillRect($ - V * 5, F + 2 + E, 3, 1);
    const _ = [1, 2, 2, 3, 2, 2, 1, 1, 1, 0];
    for (let p = 0; p < _.length; p++) {
      const n = v + V * (p + 1), d = _[p] ?? 0;
      S.fillStyle = B.K0, S.fillRect(n, F - d - 1, 1, d * 2 + 3);
    }
    for (let p = 0; p < _.length; p++) {
      const n = v + V * (p + 1), d = _[p] ?? 0;
      S.fillStyle = B.K2, S.fillRect(n, F, 1, d + 1), S.fillStyle = B.K3, S.fillRect(n, F - d, 1, d + 1), p >= 7 && (S.fillStyle = M.hi, S.fillRect(n, F, 1, 1));
    }
    z >= 0.18 && z < 0.72 && fe(
      S,
      D + V * 2,
      F,
      Math.max(2, Math.round((z < 0.4 ? 4 : 2) * t)),
      B.K3,
      B.K0
    );
  }
  function ie(S, be, Ae, Ie, Te, z, V, t, B = "") {
    if (Te <= 0 || Te >= 1) return;
    const M = B || "fist_gauntlet", Y = Math.round(be), U = Math.round(Ae), A = Te < 0.42 ? J(Te / 0.42) : Te < 0.65 ? 1 : 1 - k((Te - 0.65) / 0.35), O = Math.round(Y - Ie * Math.round((1 - A) * 16 + 4)), W = U;
    if (Te >= 0.14) {
      const b = o((Te - 0.14) / 0.86, 0, 1), g = 1 - b, K = M === "fist_monk" ? [
        { d: 0, rx: 5, ry: 13, col: V.K3 },
        { d: 5, rx: 4, ry: 10, col: V.GOLD.hi },
        { d: 10, rx: 3, ry: 7, col: t.hi }
      ] : [
        { d: 0, rx: 4, ry: 11, col: V.K3 },
        { d: 5, rx: 3, ry: 8, col: t.hi }
      ];
      for (const D of K) {
        const F = Math.max(2, Math.round((D.rx + b * 6) * z)), j = Math.max(4, Math.round((D.ry + b * 9) * z)), T = Y + Ie * Math.round(D.d + b * 5);
        for (let N = -6; N <= 6; N++) {
          const v = (Ie > 0 ? 0 : Math.PI) + N * 0.22, E = Math.round(T + Math.cos(v) * F), $ = Math.round(U + Math.sin(v) * j);
          g < 0.55 && (N & 1) === 0 || (S.fillStyle = V.K0, S.fillRect(E - 1, $ - 1, 3, 3), S.fillStyle = g > 0.45 ? D.col : V.K2, S.fillRect(E, $, 1, 1));
        }
      }
    }
    if (Te < 0.82)
      if (M === "fist_monk") {
        const K = O - 3, D = W - 4, F = Ie > 0 ? K - 5 : K + 7;
        S.fillStyle = V.K0, S.fillRect(F - 1, D + 1, 7, 7), S.fillStyle = V.K3, S.fillRect(F, D + 2, 5, 5), S.fillStyle = V.K2, S.fillRect(F + 1, D + 2, 1, 5), S.fillRect(F + 3, D + 2, 1, 5), S.fillStyle = V.K0, S.fillRect(K - 1, D, 9, 9), S.fillRect(K, D - 1, 7, 11), S.fillStyle = V.GOLD.hi, S.fillRect(K, D, 7, 9), S.fillStyle = V.K3, S.fillRect(Ie > 0 ? K + 7 - 2 : K, D + 1, 2, 7), S.fillStyle = t.mid, S.fillRect(K + 2, D + 3, 3, 3);
      } else {
        const K = O - 4, D = W - 3, F = Ie > 0 ? K - 4 : K + 9;
        S.fillStyle = V.K0, S.fillRect(F - 1, D, 6, 7), S.fillStyle = t.dark, S.fillRect(F, D + 1, 4, 5), S.fillStyle = t.hi, S.fillRect(F + (Ie > 0 ? 2 : 1), D + 1, 1, 5), S.fillStyle = V.K0, S.fillRect(K - 1, D, 11, 7), S.fillRect(K, D - 1, 9, 9), S.fillStyle = M === "fist_claw" ? V.K1 : V.K2, S.fillRect(K, D, 9, 7), S.fillStyle = V.K3, S.fillRect(K + 1, D, 7, 2);
        const j = Ie > 0 ? K + 9 - 2 : K + 1;
        if (S.fillStyle = V.K0, S.fillRect(j, D + 2, 1, 1), S.fillRect(j, D + 4, 1, 1), S.fillStyle = V.K3, S.fillRect(Ie > 0 ? K + 9 - 1 : K, D + 1, 1, 5), M === "fist_claw") {
          const T = Ie > 0 ? K + 9 : K - 1, N = [
            [-2, 6],
            [0, 8],
            [2, 6]
          ];
          for (const [v, E] of N) {
            const $ = T + Ie * E;
            q(S, T, W + v, $, W + v, V.K0, 3), q(S, T, W + v, $, W + v, V.K3, 1), S.fillStyle = t.hi, S.fillRect($ - Ie, W + v, 2, 1);
          }
        }
      }
    Te < 0.48 && fe(S, Y + Ie * 2, U, Math.max(3, Math.round(5 * z)), V.K3, V.K0);
  }
  function ye(S, be, Ae, Ie, Te, z, V, t, B, M = !1) {
    var $;
    const Y = Math.round(be), U = Math.round(Ae), A = Math.max(7, Math.round(Ie)), O = Math.max(8, Math.round(Te)), W = z > 0 ? Math.max(-A - 4, -Math.round(A * 0.38)) : -A - 4, b = z < 0 ? Math.min(A + 4, Math.round(A * 0.38)) : A + 4, g = V > 0.56 ? (V - 0.56) / 0.44 : 0, K = z * (M ? 3.8 : 2.7), D = z * (M ? -4.5 : -3.3), F = 1 / A, j = 1 / O, T = 1 / (A * 0.76), N = 1 / (O * 0.86), v = B.core || t.K3, E = B.outline || (($ = t.OUTLINE) == null ? void 0 : $.ink) || t.K0;
    for (let _ = -O - 2; _ <= O + 2; _++) {
      const p = _ * j;
      if (Math.abs(p) > 1.05) continue;
      const n = p * p, d = _ * N * (_ * N), e = U + _, r = ti[(e % 4 + 4) % 4];
      if (r)
        for (let m = W; m <= b; m++) {
          const h = (m - K) * F, f = h * h + n;
          if (f <= 1) {
            const u = (m - D) * T, a = u * u + d;
            if (a >= 0.82) {
              const l = (r[((Y + m) % 4 + 4) % 4] ?? 0) * 0.0625;
              if (g > 0 && l < g * 1.25) continue;
              f > 0.84 ? S.fillStyle = M ? v : l > 0.25 ? B.hi : B.mid : a < 0.96 ? S.fillStyle = l > 0.42 ? B.dark : E : f > 0.62 ? S.fillStyle = v : f > 0.42 ? S.fillStyle = B.hi : S.fillStyle = B.mid, S.fillRect(Y + m, e, 1, 1);
            }
          }
        }
    }
  }
  function _e(S, be, Ae, Ie, Te, z, V, t, B, M = !1, Y = "") {
    if (Te <= 0.01 || Te >= 0.78) return;
    const U = J(o(Te / 0.54, 0, 1)), A = V === "blade_axe", O = V === "blade_saber", W = Y === "sword_greatsword", b = Y === "axe_scythe", g = Y === "saber_katana", K = Y === "saber_tangdao", D = Math.round(be - Ie * Math.round((A || W ? 17 : 13) * z)), F = Math.round(Ae + Math.round((A ? 2 : 1) * z)), T = Math.round((b ? 27 : A ? 25 : W ? 28 : g || K ? 24 : O ? 21 : 23) * z), N = Ie > 0 ? -Math.PI * 0.8 : -Math.PI * 0.2, v = Ie > 0 ? Math.PI * 0.26 : Math.PI * 0.74, E = R(N, v, U), $ = Math.cos(E), _ = Math.sin(E), p = -_ * Ie, n = $ * Ie, d = Math.round(D + $ * Math.round(3 * z)), e = Math.round(F + _ * Math.round(3 * z)), r = Math.round(D + $ * T), m = Math.round(F + _ * T);
    if (A) {
      const oe = Y || "axe_crescent";
      q(S, d, e, r, m, t.K0, 3), q(
        S,
        d,
        e,
        r,
        m,
        oe === "axe_scythe" ? t.K2 : t.GOLD.dark,
        1
      );
      const x = Math.round(D + $ * (T - 4)), C = Math.round(F + _ * (T - 4));
      if (oe === "axe_scythe") {
        const ee = Math.round(x + p * 7 - $ * 1), de = Math.round(C + n * 7 - _ * 1), le = Math.round(x + p * 12 - $ * 6), ae = Math.round(C + n * 12 - _ * 6);
        q(S, x, C, ee, de, t.K0, 5), q(S, ee, de, le, ae, t.K0, 3), q(S, x, C, ee, de, t.K2, 3), q(S, ee, de, le, ae, t.K2, 1), q(
          S,
          Math.round(x - $),
          Math.round(C - _),
          Math.round(ee - $),
          Math.round(de - _),
          t.K3,
          1
        ), q(
          S,
          Math.round(ee - $),
          Math.round(de - _),
          le,
          ae,
          B.hi,
          1
        ), S.fillStyle = t.K0, S.fillRect(r - 1, m - 1, 3, 3), S.fillStyle = t.GOLD.hi, S.fillRect(r, m, 1, 1);
        return;
      }
      if (oe === "axe_double") {
        for (const ee of [-1, 1]) {
          for (let de = -4; de <= 4; de++) {
            const le = (Math.abs(de) >= 3 ? 7 : 5) + (M ? 1 : 0), ae = Math.abs(de) >= 3 ? 2 : 0, ue = Math.round(x + $ * (de * 0.72) + p * ae * ee), re = Math.round(C + _ * (de * 0.72) + n * ae * ee), w = Math.round(x + $ * (de * 0.96) + p * le * ee), Z = Math.round(C + _ * (de * 0.96) + n * le * ee);
            q(S, ue, re, w, Z, t.K0, 3);
          }
          for (let de = -4; de <= 4; de++) {
            const le = (Math.abs(de) >= 3 ? 6 : 4) + (M ? 1 : 0), ae = Math.abs(de) >= 3 ? 2 : 0, ue = Math.round(x + $ * (de * 0.72) + p * ae * ee), re = Math.round(C + _ * (de * 0.72) + n * ae * ee), w = Math.round(x + $ * (de * 0.96) + p * le * ee), Z = Math.round(C + _ * (de * 0.96) + n * le * ee);
            q(S, ue, re, w, Z, t.K2, 1), S.fillStyle = Math.abs(de) <= 2 ? t.K3 : B.hi, S.fillRect(w, Z, 1, 1);
          }
        }
        S.fillStyle = t.GOLD.hi, S.fillRect(x, C, 2, 2);
        return;
      }
      q(S, x, C, Math.round(x - p * 4), Math.round(C - n * 4), t.K0, 3), q(S, x, C, Math.round(x - p * 4), Math.round(C - n * 4), t.K3, 1);
      for (let ee = -4; ee <= 4; ee++) {
        const de = (Math.abs(ee) >= 3 ? 8 : 6) + (M ? 1 : 0), le = Math.abs(ee) >= 3 ? 2 : 0, ae = Math.round(x + $ * (ee * 0.7) + p * le), ue = Math.round(C + _ * (ee * 0.7) + n * le), re = Math.round(x + $ * (ee * 0.95) + p * de), w = Math.round(C + _ * (ee * 0.95) + n * de);
        q(S, ae, ue, re, w, t.K0, 3);
      }
      for (let ee = -4; ee <= 4; ee++) {
        const de = (Math.abs(ee) >= 3 ? 7 : 5) + (M ? 1 : 0), le = Math.abs(ee) >= 3 ? 2 : 0, ae = Math.round(x + $ * (ee * 0.7) + p * le), ue = Math.round(C + _ * (ee * 0.7) + n * le), re = Math.round(x + $ * (ee * 0.95) + p * de), w = Math.round(C + _ * (ee * 0.95) + n * de);
        q(S, ae, ue, re, w, t.K2, 1), S.fillStyle = Math.abs(ee) <= 2 ? t.K3 : B.hi, S.fillRect(re, w, 1, 1), S.fillRect(Math.round(re + p * 0.6), Math.round(w + n * 0.6), 1, 1);
      }
      return;
    }
    if (O) {
      const oe = Y || "saber_scimitar";
      if (oe === "saber_tangdao") {
        const ue = Math.round(d - $ * 5), re = Math.round(e - _ * 5);
        q(S, ue, re, d, e, t.K0, 3), q(S, ue, re, d, e, t.RED.dark, 1), q(S, d, e, r, m, t.K0, 4), q(S, d, e, r, m, t.K2, 2), q(
          S,
          Math.round(d + p * 0.9),
          Math.round(e + n * 0.9),
          r,
          m,
          t.K3,
          1
        );
        const w = Math.round(d - p * 2), Z = Math.round(e - n * 2), Re = Math.round(d + p * 2), Le = Math.round(e + n * 2);
        q(S, w, Z, Re, Le, t.K0, 3), q(S, w, Z, Re, Le, t.GOLD.hi, 1);
        const he = Math.round(d + $ * 2), X = Math.round(e + _ * 2);
        S.fillStyle = t.GOLD.mid, S.fillRect(he - 1, X - 1, 2, 2);
        return;
      }
      if (oe === "saber_katana") {
        const ue = Math.round(d - $ * 6), re = Math.round(e - _ * 6);
        q(S, ue, re, d, e, t.K0, 3), q(S, ue, re, d, e, t.K1, 1), S.fillStyle = t.K3, S.fillRect(
          Math.round((ue + d) * 0.5),
          Math.round((re + e) * 0.5),
          1,
          1
        );
        const w = Math.round((d + r) * 0.5 + p * 1.5), Z = Math.round((e + m) * 0.5 + n * 1.5);
        q(S, d, e, w, Z, t.K0, 3), q(S, w, Z, r, m, t.K0, 3), q(S, d, e, w, Z, t.K2, 1), q(
          S,
          Math.round(d + p * 0.8),
          Math.round(e + n * 0.8),
          Math.round(w + p * 0.8),
          Math.round(Z + n * 0.8),
          t.K3,
          1
        ), q(S, w, Z, r, m, t.K3, 1), S.fillStyle = t.K0, S.fillRect(d - 2, e - 2, 5, 5), S.fillStyle = t.GOLD.hi, S.fillRect(d - 1, e - 1, 3, 3), S.fillStyle = t.GOLD.dark, S.fillRect(d, e, 1, 1);
        return;
      }
      const x = Math.round((d + r) * 0.5 + p * 3.4), C = Math.round((e + m) * 0.5 + n * 3.4);
      q(S, d, e, x, C, t.K0, 4), q(S, x, C, r, m, t.K0, 4), q(S, d, e, x, C, t.K2, 2), q(S, x, C, r, m, t.K2, 2), q(
        S,
        Math.round(d + p),
        Math.round(e + n),
        Math.round(x + p),
        Math.round(C + n),
        t.K3,
        1
      ), q(S, Math.round(x + p), Math.round(C + n), r, m, t.K3, 1);
      const ee = Math.round(d - p * 3), de = Math.round(e - n * 3), le = Math.round(d + p * 3), ae = Math.round(e + n * 3);
      q(S, ee, de, le, ae, t.K0, 3), q(S, ee, de, le, ae, t.GOLD.hi, 1);
      return;
    }
    const h = Y || "sword_knight", f = h === "sword_greatsword" ? 6 : h === "sword_broadsword" || M ? 5 : 4, u = h === "sword_greatsword" ? 4 : h === "sword_broadsword" || M ? 3 : 2, a = h === "sword_broadsword" ? 0.8 : h === "sword_greatsword" ? 0.76 : 0.68, l = Math.round(R(d, r, a)), s = Math.round(R(e, m, a));
    q(S, d, e, l, s, t.K0, f), q(S, l, s, r, m, t.K0, 3), q(S, d, e, l, s, t.K2, u), h === "sword_greatsword" ? (q(
      S,
      Math.round(d + p),
      Math.round(e + n),
      Math.round(l + p),
      Math.round(s + n),
      t.K3,
      1
    ), q(
      S,
      Math.round(d - p),
      Math.round(e - n),
      Math.round(l - p),
      Math.round(s - n),
      t.K3,
      1
    ), q(S, d, e, l, s, t.K1, 1)) : q(S, d, e, r, m, t.K3, 1);
    const c = h === "sword_greatsword" ? 7 : h === "sword_broadsword" ? 5 : M ? 6 : 4, i = Math.round(d - p * c), G = Math.round(e - n * c), H = Math.round(d + p * c), L = Math.round(e + n * c);
    q(S, i, G, H, L, t.K0, 3), q(
      S,
      i,
      G,
      H,
      L,
      h === "sword_broadsword" ? t.K3 : t.GOLD.hi,
      1
    );
    const P = h === "sword_greatsword" ? 6 : 3, I = Math.round(d - $ * P), Q = Math.round(e - _ * P);
    h === "sword_greatsword" && (q(S, I, Q, d, e, t.K0, 3), q(S, I, Q, d, e, t.GOLD.dark, 1)), S.fillStyle = t.K0, S.fillRect(I - 1, Q - 1, 3, 3), S.fillStyle = t.GOLD.mid, S.fillRect(I, Q, 1, 1);
  }
  function ge(S, be, Ae, Ie, Te, z, V, t, B = 1, M = !1, Y = !1, U = "") {
    const A = U || "hammer_maul", O = o(Te / 0.56, 0, 1), W = J(O), b = Math.round(be - Ie * (M ? 16 : 22) * z), g = Math.round(Ae - (M ? 26 : Y ? 8 : 14) * z), K = Math.round((M ? 28 : 25) * z), D = Y ? Ie > 0 ? Math.PI * 0.32 : Math.PI * 0.68 : Ie > 0 ? -Math.PI * (M ? 0.96 : 0.86) : -Math.PI * (M ? 0.04 : 0.14), F = Y ? Ie > 0 ? -Math.PI * 0.22 : Math.PI * 1.22 : Ie > 0 ? 0.14 : Math.PI - 0.14, j = R(D, F, W), T = Math.round(b + Math.cos(j) * K), N = Math.round(g + Math.sin(j) * K);
    if (Te < 0.72) {
      const v = Te > 0.44 ? 1 - (Te - 0.44) / 0.28 : 1, E = 12;
      for (let $ = 0; $ <= E; $++) {
        const _ = $ / E, p = R(D, j, _), n = Math.round(b + Math.cos(p) * K), d = Math.round(g + Math.sin(p) * K), e = Math.max(1, Math.round((1.5 + _ * 4.2) * z * v));
        S.fillStyle = V.K0, S.fillRect(n - e - 1, d - e - 1, e * 2 + 2, e * 2 + 2), S.fillStyle = _ > 0.72 ? V.K3 : _ > 0.38 ? t.hi : t.mid, S.fillRect(n - e, d - e, e * 2, e * 2);
      }
    }
    if (Te < 0.8) {
      const v = Math.cos(j), E = Math.sin(j), $ = Math.abs(v) >= Math.abs(E) * 0.85;
      te(S, A === "hammer_holy" ? V.GOLD.hi : t.hi, (_) => {
        if (q(_, b, g, T, N, V.K0, 3), q(
          _,
          b,
          g,
          T,
          N,
          A === "hammer_holy" ? V.GOLD.mid : V.GOLD.dark,
          1
        ), _.fillStyle = V.K0, _.fillRect(b - 2, g - 2, 5, 5), _.fillStyle = V.GOLD.hi, _.fillRect(b - 1, g - 1, 3, 3), A === "hammer_mace") {
          const p = Math.max(4, Math.round(4.8 * z));
          _.fillStyle = V.K0, _.fillRect(T - p - 1, N - p + 1, p * 2 + 3, p * 2 - 1), _.fillRect(T - p + 1, N - p - 1, p * 2 - 1, p * 2 + 3), _.fillStyle = V.K1, _.fillRect(T - p, N - p + 1, p * 2 + 1, p * 2 - 1), _.fillStyle = V.K2, _.fillRect(T - p + 1, N - p, p * 2 - 1, p), _.fillStyle = V.K3, _.fillRect(T - 1, N - p + 1, 3, 2);
          const n = p + 2, d = [
            [0, -n],
            [0, n],
            [-n, 0],
            [n, 0],
            [-p, -p],
            [p, -p],
            [-p, p],
            [p, p]
          ];
          for (const [e, r] of d)
            _.fillStyle = V.K0, _.fillRect(T + e - 1, N + r - 1, 3, 3), _.fillStyle = e === 0 || r === 0 ? V.K3 : t.hi, _.fillRect(T + e, N + r, 1, 1);
        } else if (A === "hammer_holy") {
          const p = Math.round($ ? 5.2 * z : 7.2 * z), n = Math.round($ ? 7.2 * z : 5.2 * z);
          _.fillStyle = V.K0, _.fillRect(T - p - 1, N - n, p * 2 + 3, n * 2 + 1), _.fillRect(T - p, N - n - 1, p * 2 + 1, n * 2 + 3), _.fillStyle = V.GOLD.dark, _.fillRect(T - p, N - n, p * 2 + 1, n * 2 + 1), _.fillStyle = V.GOLD.mid, _.fillRect(T - p + 1, N - n + 1, p * 2 - 1, n * 2 - 1), _.fillStyle = V.GOLD.hi, _.fillRect(T - p + 1, N - n, p * 2 - 1, 2), _.fillStyle = V.K3, _.fillRect(T - 1, N - Math.min(4, n - 1), 3, Math.min(9, n * 2 - 1)), _.fillRect(T - Math.min(4, p - 1), N - 1, Math.min(9, p * 2 - 1), 3);
        } else {
          const p = Math.round($ ? 4.5 * z : 6.5 * z), n = Math.round($ ? 6.5 * z : 4.5 * z);
          _.fillStyle = V.K0, _.fillRect(T - p - 1, N - n, p * 2 + 3, n * 2 + 1), _.fillRect(T - p, N - n - 1, p * 2 + 1, n * 2 + 3), _.fillStyle = V.K1, _.fillRect(T - p, N - n, p * 2 + 1, n * 2 + 1), _.fillStyle = V.K2, _.fillRect(T - p + 1, N - n + 1, p * 2 - 1, n), $ ? (_.fillStyle = V.K3, _.fillRect(T - p + 1, N - n, p * 2 - 1, 1), _.fillRect(T - p + 1, N + n, p * 2 - 1, 1), _.fillStyle = V.GOLD.mid, _.fillRect(T - p, N - 1, p * 2 + 1, 3), _.fillStyle = t.hi, _.fillRect(T - p + 1, N, p * 2 - 1, 1)) : (_.fillStyle = V.K3, _.fillRect(T - p, N - n + 1, 1, n * 2 - 1), _.fillRect(T + p, N - n + 1, 1, n * 2 - 1), _.fillStyle = V.GOLD.mid, _.fillRect(T - 1, N - n, 3, n * 2 + 1), _.fillStyle = t.hi, _.fillRect(T, N - n + 1, 1, n * 2 - 1));
        }
      });
    }
    if (Te > 0.26) {
      const v = o((Te - 0.26) / 0.74, 0, 1);
      ce(
        S,
        be,
        Ae - 2,
        Math.round((24 + B * 5) * z),
        Math.round(6 * z),
        v,
        V,
        t
      ), v < 0.45 && fe(
        S,
        be,
        Ae - 8,
        Math.round((6 + B) * z),
        V.K3,
        V.K0
      );
    }
  }
  return {
    drawThrustCone: se,
    drawKineticBurst: ie,
    drawCrescentSmear: ye,
    drawMeleeWeaponSweep: _e,
    drawHammerWeapon: ge
  };
}
function an(y) {
  const {
    clamp: o,
    lerp: R,
    easeOutQuad: k,
    easeOutExpo: J,
    makeRng: q,
    drawPxLine: fe,
    drawCenteredPxLine: ce,
    drawPixelSpark: te,
    drawSolidDiamond: se,
    drawDitheredCloud: ie,
    drawShockRing: ye,
    drawWith1pxRim: _e
  } = y;
  function ge(t, B, M, Y, U, A, O, W, b = "") {
    const g = b || "bow_recurve", K = g === "bow_short", D = g === "bow_compound", F = Math.round(B + Y * ((K ? 9 : 10) - A * 2)), j = Math.round(M), T = Math.round(o(U, 0, 1) * (K ? 4 : 5)), N = K ? [
      [-1, -6],
      [1, -4],
      [2, -2],
      [3, 0],
      [2, 2],
      [1, 4],
      [-1, 6]
    ] : D ? [
      [-2, -10],
      [0, -8],
      [2, -5],
      [4, -2],
      [4, 0],
      [4, 2],
      [2, 5],
      [0, 8],
      [-2, 10]
    ] : [
      [-2, -9],
      [0, -7],
      [2, -4],
      [3, -1],
      [3, 0],
      [3, 1],
      [2, 4],
      [0, 7],
      [-2, 9]
    ];
    for (const [p, n] of N) {
      const d = F + Y * p, e = j + n;
      t.fillStyle = O.K0, t.fillRect(d - 1, e - 1, 4, 3);
    }
    for (let p = 0; p < N.length; p++) {
      const n = N[p];
      if (!n) continue;
      const [d, e] = n, r = F + Y * d, m = j + e, h = p === 0 || p === N.length - 1, f = Math.abs(e) <= 1;
      t.fillStyle = h ? O.K3 : f ? W.mid : D ? O.K2 : O.GOLD.dark, t.fillRect(r, m, 2, 1), !h && !f && (t.fillStyle = D ? O.K3 : O.GOLD.hi, t.fillRect(r + (Y > 0 ? 1 : 0), m, 1, 1));
    }
    if (D)
      for (const p of [-10, 10]) {
        const n = F - Y * 2, d = j + p;
        t.fillStyle = O.K0, t.fillRect(n - 2, d - 2, 5, 5), t.fillStyle = O.GOLD.mid, t.fillRect(n - 1, d - 1, 3, 3), t.fillStyle = O.K3, t.fillRect(n, d, 1, 1);
      }
    const v = N[0];
    if (!v) return;
    const E = v[1], $ = F + Y * v[0], _ = $ - Y * T;
    if (fe(t, $, j + E + 1, _, j, O.K3, 1), fe(t, $, j - E - 1, _, j, O.K3, 1), U > 0.08) {
      const p = F + Y * ((K ? 6 : 7) - Math.round(T * 0.5));
      ce(t, _, j, p, j, O.K0, 3), ce(t, _, j, p, j, O.K3, 1), t.fillStyle = g === "volley_fire" ? O.RED.mid : W.hi, t.fillRect(p - Y, j - 1, 2, 3), t.fillStyle = O.K3, t.fillRect(p, j, 2, 1);
    }
  }
  function S(t, B, M, Y, U, A, O, W, b = "") {
    const g = b || "xbow_heavy", K = g === "xbow_hand", D = g === "xbow_repeater", F = Math.round(B + Y * ((K ? 6 : 7) - A * 3)), j = Math.round(M), T = K ? 10 : 14, N = Y > 0 ? F - (K ? 2 : 4) : F - T + (K ? 2 : 4);
    if (t.fillStyle = O.K0, t.fillRect(N - 1, j - 3, T + 2, 6), t.fillRect((Y > 0 ? N : N + T - 4) - 1, j + 2, 6, 5), t.fillStyle = O.GOLD.dark, t.fillRect(N, j - 1, T, 3), t.fillStyle = O.GOLD.mid, t.fillRect(Y > 0 ? N : N + T - 4, j + 2, 4, 4), t.fillStyle = O.K2, t.fillRect(N + 2, j - 2, T - 3, 2), t.fillStyle = O.K3, t.fillRect(N + 3, j - 2, T - 4, 1), D) {
      const _ = Y > 0 ? N + 3 : N + 4;
      t.fillStyle = O.K0, t.fillRect(_ - 1, j - 7, 9, 6), t.fillStyle = O.GOLD.mid, t.fillRect(_, j - 6, 7, 4), t.fillStyle = O.K3, t.fillRect(_ + 1, j - 6, 5, 1);
    }
    const v = F + Y * (K ? 5 : 6), E = K ? 5 : 8;
    t.fillStyle = O.K0, t.fillRect(v - 2, j - E, 5, E * 2 + 1), t.fillRect(v - Y * 2 - 1, j - E - 1, 4, 4), t.fillRect(v - Y * 2 - 1, j + E - 2, 4, 4), t.fillStyle = O.K2, t.fillRect(v - 1, j - E + 1, 3, E * 2 - 1), t.fillStyle = O.K3, t.fillRect(v + (Y > 0 ? 0 : -1), j - E + 1, 1, E * 2 - 1), t.fillStyle = W.hi, t.fillRect(v - Y * 2, j - E, 2, 2), t.fillRect(v - Y * 2, j + E - 1, 2, 2);
    const $ = F + Y * (U ? 0 : 4);
    if (fe(t, v - Y, j - E + 1, $, j - 1, O.K3, 1), fe(t, v - Y, j + E - 1, $, j - 1, O.K3, 1), U) {
      const _ = v + Y * (K ? 4 : 5);
      t.fillStyle = O.K0, t.fillRect(Math.min($, _) - 1, j - 3, Math.abs(_ - $) + 3, 4), t.fillStyle = O.K3, t.fillRect(Math.min($, _), j - 2, Math.abs(_ - $) + 1, 2), t.fillStyle = W.hi, t.fillRect(_ - Y, j - 2, 2, 2);
    }
  }
  function be(t, B, M, Y, U, A, O, W = "") {
    const b = W || "gun_revolver", g = b === "gun_rifle", K = b === "gun_shotgun" || b === "gunfire_buckshot", D = b === "gunfire_smg", F = b === "gunfire_mg", j = Math.round(B + Y * (7 - U * 3)), T = Math.round(M - U * 2), N = g || F ? 17 : K ? 14 : 13, v = K || F ? 5 : 4, E = Y > 0 ? j : j - N, $ = Y > 0 ? j - 3 : j - 2;
    if (t.fillStyle = A.K0, t.fillRect(E - 1, T - 4, N + 2, v + 2), t.fillRect($ - 1, T + 1, 6, 7), g || F) {
      const _ = Y > 0 ? E - 6 : E + N;
      t.fillStyle = A.K0, t.fillRect(_ - 1, T - 2, 8, 6), t.fillStyle = A.GOLD.dark, t.fillRect(_, T - 1, 6, 4), t.fillStyle = A.GOLD.mid, t.fillRect(_, T - 1, 6, 1);
    }
    if (t.fillStyle = A.K1, t.fillRect(E, T - 3, N, v), t.fillStyle = A.K2, t.fillRect(E, T - 3, N, 2), t.fillStyle = A.K3, t.fillRect(E + 1, T - 3, N - 2, 1), K)
      t.fillStyle = A.K0, t.fillRect(E + 1, T - 1, N - 2, 1), t.fillStyle = A.GOLD.mid, t.fillRect(Y > 0 ? E + 2 : E + N - 7, T, 5, 2);
    else if (D) {
      const _ = Y > 0 ? E + 5 : E + N - 8;
      t.fillStyle = A.K0, t.fillRect(_ - 1, T + 1, 5, 7), t.fillStyle = A.K2, t.fillRect(_, T + 1, 3, 5), t.fillStyle = O.hi, t.fillRect(_ + 1, T + 2, 1, 3);
    } else if (F) {
      const _ = Y > 0 ? E + 4 : E + N - 10;
      t.fillStyle = A.K0, t.fillRect(_ - 1, T + 1, 8, 6), t.fillStyle = A.GOLD.dark, t.fillRect(_, T + 2, 6, 4), t.fillStyle = A.GOLD.hi, t.fillRect(_ + 1, T + 2, 4, 1);
    } else {
      const _ = Y > 0 ? E + 1 : E + N - 6;
      t.fillStyle = O.mid, t.fillRect(_, T - 1, 5, 2);
    }
    t.fillStyle = A.K3, t.fillRect(Y > 0 ? E + N - 1 : E, T - 4, 1, 1), t.fillStyle = A.GOLD.dark, t.fillRect($, T + 1, 4, 5), t.fillStyle = A.GOLD.mid, t.fillRect($ + (Y > 0 ? 1 : 2), T + 2, 1, 3);
  }
  function Ae(t, B, M, Y, U, A, O, W = "") {
    const b = W || "staff_crescent";
    if (b === "staff_tome") {
      const $ = Math.round(B + Y * 12), _ = Math.round(M - 3 - Math.round(U * 2));
      t.fillStyle = A.K0, t.fillRect($ - 8, _ - 5, 17, 11), t.fillStyle = O.dark, t.fillRect($ - 7, _ - 4, 15, 9), t.fillStyle = A.K3, t.fillRect($ - 6, _ - 4, 5, 7), t.fillRect($ + 2, _ - 4, 5, 7), t.fillStyle = A.K2, t.fillRect($ - 6, _ + 2, 5, 1), t.fillRect($ + 2, _ + 2, 5, 1), t.fillStyle = A.GOLD.hi, t.fillRect($, _ - 4, 1, 8), t.fillStyle = O.mid, t.fillRect($ - 5, _ - 3, 3, 1), t.fillRect($ - 5, _ - 1, 3, 1), t.fillRect($ + 3, _ - 3, 3, 1), t.fillRect($ + 3, _ - 1, 3, 1), U > 0.25 && te(t, $, _ - 7, 2, O.hi, A.K0);
      return;
    }
    if (b === "staff_scepter") {
      const $ = Math.round(B + Y * 7), _ = Math.round(M + 7), p = Math.round(B + Y * 13), n = Math.round(M - 6);
      ce(t, $, _, p, n, A.K0, 4), ce(t, $, _, p, n, A.GOLD.mid, 2), ce(t, $ + Y, _, p + Y, n, A.GOLD.hi, 1), t.fillStyle = A.K0, t.fillRect(p - 5, n - 1, 11, 4), t.fillStyle = A.GOLD.hi, t.fillRect(p - 4, n, 9, 2), se(t, p, n - 4, 4, A, O.hi, O.mid, A.K3);
      return;
    }
    const g = Math.round(B + Y * 6), K = Math.round(M + 11), D = Math.round(B + Y * 13), F = Math.round(M - 10);
    ce(t, g, K, D, F, A.K0, 4), ce(t, g, K, D, F, A.GOLD.dark, 2), ce(t, g + Y, K, D + Y, F, A.GOLD.hi, 1), t.fillStyle = A.K0, t.fillRect(g - 2, K - 1, 5, 4), t.fillStyle = O.hi, t.fillRect(g - 1, K, 3, 2);
    const j = Math.round(R(g, D, 0.78)), T = Math.round(R(K, F, 0.78));
    t.fillStyle = A.K0, t.fillRect(j - 3, T - 1, 7, 4), t.fillStyle = A.K3, t.fillRect(j - 2, T, 5, 2), t.fillStyle = A.K0, t.fillRect(j - Y * 5, T + 1, 5, 4), t.fillStyle = O.mid, t.fillRect(j - Y * 4, T + 2, 3, 2), t.fillStyle = O.hi, t.fillRect(j - Y * 5, T + 3, 2, 1);
    const N = D + Y, v = F - 3;
    t.fillStyle = A.K0, t.fillRect(N - 5, v - 4, 3, 7), t.fillRect(N + 3, v - 4, 3, 7), t.fillRect(N - 4, v + 2, 9, 3), t.fillStyle = A.GOLD.mid, t.fillRect(N - 4, v - 3, 2, 5), t.fillRect(N + 3, v - 3, 2, 5), t.fillRect(N - 3, v + 2, 7, 2), t.fillStyle = A.GOLD.hi, t.fillRect(N - 4, v - 3, 1, 3), t.fillRect(N + 4, v - 3, 1, 3), t.fillStyle = A.K3, t.fillRect(N - 4, v - 3, 1, 1), t.fillRect(N + 4, v - 3, 1, 1);
    const E = v - 2 - (U > 0.5 ? 1 : 0);
    for (let $ = -3; $ <= 3; $++) {
      const _ = 3 - Math.abs($);
      t.fillStyle = A.K0, t.fillRect(N - _ - 1, E + $, _ * 2 + 3, 1), t.fillStyle = $ > 0 ? O.dark : O.mid, t.fillRect(N - _, E + $, _ * 2 + 1, 1), _ >= 1 && $ <= 0 && (t.fillStyle = O.hi, t.fillRect(N - _, E + $, _ + 1, 1));
    }
    t.fillStyle = A.K3, t.fillRect(N - 1, E - 1, 2, 2);
  }
  function Ie(t, B, M, Y, U, A, O, W, b, g, K = 0, D = 6, F = !0, j = "") {
    if (O <= 0 || O >= 1) return;
    const T = j === "volley_fire", N = j === "volley_pierce" || j === "bow_compound", v = j === "bow_short", E = Math.round(B + A * 12), $ = Math.round(M - 2 + K), _ = Math.round(Y - A * 3), p = Math.round(U + K);
    if (F && O < 0.62) {
      const a = O < 0.16 ? 1 - O / 0.16 : 0;
      ge(t, B, M - 2, A, 0, a, b, g, j);
    }
    const n = o(O / 0.62, 0, 1), d = k(n), e = Math.round(R(E, _, d)), r = Math.round(R($, p, d) - Math.sin(n * Math.PI) * D), m = Math.max(8, Math.round((v ? 10 : N ? 14 : 13) * W)), h = e - A * m, f = n >= 1 ? Math.round(Math.sin(O * 70) * (1 - O) * 2) : 0, u = r + f;
    ce(t, h, u, e, r, b.K0, N ? 4 : 3), ce(
      t,
      h,
      u,
      e,
      r,
      N ? b.K2 : b.K3,
      N ? 2 : 1
    ), N && ce(t, h, u - 1, e, r - 1, b.K3, 1), t.fillStyle = b.K0, t.fillRect(h - A, u - 2, 4, 5), t.fillStyle = N ? b.GOLD.hi : T ? b.RED.hi : b.K3, t.fillRect(h, u - 2, 2, 1), t.fillRect(h + A, u - 1, 2, 1), t.fillRect(h, u + 2, 2, 1), t.fillRect(h + A, u + 1, 2, 1), T ? (t.fillStyle = b.K0, t.fillRect(e - A * 3, r - 3, 6, 7), t.fillStyle = b.RED.mid, t.fillRect(e - A * 2, r - 2, 4, 5), t.fillStyle = b.GOLD.hi, t.fillRect(e - A, r - 1, 3, 3), t.fillStyle = b.K3, t.fillRect(e, r, 2, 1), n < 0.92 && (t.fillStyle = b.RED.mid, t.fillRect(e - A * 5, r - 2, 2, 2), t.fillStyle = b.GOLD.hi, t.fillRect(e - A * 8, r + 1, 2, 1))) : (t.fillStyle = b.K0, t.fillRect(e - A * 2, r - 2, 4, 5), t.fillStyle = N ? b.K3 : g.hi, t.fillRect(e - A * 2, r - 1, 2, 3), t.fillStyle = b.K3, t.fillRect(e - A, r, 3, 1)), n >= 0.92 && O < 0.85 && te(
      t,
      _,
      p,
      Math.max(2, Math.round(3.5 * W)),
      T ? b.GOLD.hi : g.hi,
      b.K0
    );
  }
  function Te(t, B, M, Y, U, A, O, W, b, g, K = 0, D = "") {
    if (O <= 0 || O >= 1) return;
    const F = D || "xbow_heavy", j = F === "xbow_hand", T = F === "xbow_repeater", N = Math.round(B + A * (j ? 12 : 15)), v = Math.round(M - 2 + K), E = Math.round(Y - A * 2), $ = Math.round(U + K);
    if (O < 0.72) {
      const p = O < 0.22 ? J(1 - O / 0.22) : 0;
      S(t, B, M - 1, A, !1, p, b, g, F);
    }
    O < 0.16 && te(t, N - A * 2, v, 3, b.GOLD.hi, b.K0);
    const _ = T ? [
      { d: 0, dy: -3 },
      { d: 0.16, dy: 3 }
    ] : [{ d: 0, dy: 0 }];
    for (const p of _) {
      const n = o((O - p.d) / (1 - p.d), 0, 1);
      if (n <= 0) continue;
      const d = o(n / 0.48, 0, 1), e = J(d), r = Math.round(R(N, E, e)), m = Math.round(R(v + p.dy, $ + p.dy, e)), h = Math.max(7, Math.round((j ? 8 : T ? 9 : 11) * W)), f = r - A * h, u = d >= 1 ? Math.round(Math.sin(n * 90) * (1 - n) * 1.5) : 0, a = m + u;
      if (!j && d > 0.12 && d < 0.92)
        for (const c of T ? [4] : [4, 11]) {
          const i = f - A * c;
          A > 0 && i <= N || A < 0 && i >= N || (t.fillStyle = b.K0, t.fillRect(i - A * 2, m - 3, 4, 7), t.fillStyle = c === 4 ? b.K3 : g.hi, t.fillRect(i, m - 2, 1, 1), t.fillRect(i + A, m - 1, 1, 3), t.fillRect(i, m + 2, 1, 1));
        }
      const l = Math.min(f, r), s = Math.abs(r - f) + 1;
      if (t.fillStyle = b.K0, t.fillRect(l - 1, a - 2, s + 2, 5), t.fillStyle = b.K1, t.fillRect(l, a, s, 2), t.fillStyle = b.K3, t.fillRect(l, a - 1, s, 1), t.fillStyle = b.K0, t.fillRect(f - A, a - 3, 4, 7), t.fillStyle = b.GOLD.mid, t.fillRect(f, a - 2, 2, 1), t.fillRect(f, a + 2, 2, 1), t.fillStyle = b.K0, t.fillRect(r - A * 4, a - 3, 6, 7), t.fillStyle = b.K2, t.fillRect(r - A * 3, a - 2, 3, 5), t.fillStyle = g.hi, t.fillRect(r - A * 2, a - 1, 3, 3), t.fillStyle = b.K3, t.fillRect(r - A, a, 3, 1), d >= 0.82 && n < 0.84) {
        const c = o((n - 0.39) / 0.45, 0, 1);
        ye(t, E, $ + 14, Math.round(14 * W), 4, c, b, g), c < 0.45 && te(t, E, $ + p.dy, Math.max(3, Math.round(5 * W)), b.K3, b.K0);
      }
    }
  }
  function z(t, B, M, Y, U, A, O, W, b, g, K, D = 3, F = "") {
    if (O <= 0 || O >= 1) return;
    const j = F || "gun_revolver", T = j === "gun_rifle", N = j === "gun_shotgun" || j === "gunfire_buckshot", v = j === "gunfire_mg", E = j === "gunfire_smg", $ = q(b ^ 36890), _ = O < 0.22 ? J(1 - O / 0.22) : 0;
    O < 0.78 && _e(
      t,
      g.K3,
      (a) => be(a, B, M, A, _, g, K, j)
    );
    const n = Math.round(B + A * ((T || v ? 24 : 20) - _ * 3)), d = Math.round(M - 2 - _ * 2);
    if (O < (N ? 0.28 : 0.24)) {
      const a = 1 - O / (N ? 0.28 : 0.24), l = Math.max(3, Math.round(((N ? 5.5 : 4) + 3 * a) * W));
      for (let s = -l; s <= l; s++) {
        const c = Math.max(0, l - Math.abs(s)), i = c + Math.round(c * (N ? 1.1 : 0.8)), G = A > 0 ? n : n - i;
        t.fillStyle = g.K0, t.fillRect(G - 1, d + s, i + 3, 1), t.fillStyle = Math.abs(s) <= 1 ? g.K3 : Math.abs(s) <= Math.ceil(l * 0.5) ? g.GOLD.hi : K.mid, t.fillRect(G, d + s, i + 1, 1);
      }
    }
    if (O >= 0.08 && O < 0.46) {
      const a = (O - 0.08) / 0.38;
      ie(
        t,
        n + A * (2 + a * 4),
        d - 2 - a * 5,
        2 + a * 2.5,
        (1 - a) * 0.62,
        g.K2,
        g.K1
      );
    }
    const e = v ? [-7, 5, -2, 3] : N ? j === "gunfire_buckshot" ? [-9, -3, 3, 9] : [-7, 0, 7] : T ? [-1, 2] : E ? [-4, 3, -1] : D >= 4 ? [-6, 5, -1] : [-4, 5], r = e.length, m = N ? 0.04 : v ? 0.14 : E ? 0.16 : 0.21, h = T ? 0.18 : 0.22;
    for (let a = 0; a < r; a++) {
      const l = e[a] ?? 0, s = Math.round(Y - A * 4 + (a % 2 === 1 ? -2 : 2)), c = Math.round(U + l), i = a * m, G = (O - i) / h;
      if (G >= 0 && G < 1) {
        const L = k(G), P = Math.round(R(n + A * 2, s, L)), I = Math.round(R(d + Math.round(l * (N ? 0.15 : 0.3)), c, L));
        _e(t, g.K3, (Q) => {
          const oe = T ? 6 : N ? 4 : 5, x = A > 0 ? P - oe + 1 : P - 1;
          Q.fillStyle = g.K0, Q.fillRect(x - 1, I - 2, oe + 2, 5), Q.fillRect(A > 0 ? x + oe : x - 2, I - 1, 2, 3), Q.fillStyle = g.GOLD.mid, Q.fillRect(x, I - 1, oe, 3), Q.fillStyle = g.GOLD.hi, Q.fillRect(x, I - 1, oe, 1), Q.fillStyle = g.K3, Q.fillRect(A > 0 ? x + oe - 1 : x - 1, I - 1, 2, 3), Q.fillStyle = g.RED.mid, Q.fillRect(A > 0 ? x : x + oe - 1, I - 1, 1, 3);
        });
      }
      const H = o((O - (i + h * 0.85)) / 0.26, 0, 1);
      if (H > 0 && H < 1)
        if (H < 0.38)
          te(t, s, c, Math.max(2, Math.round(4.5 * W)), g.K3, g.K0);
        else {
          const L = Math.round(3 + H * 10 * W), P = (A > 0 ? Math.PI : 0) + (a % 2 === 0 ? -0.65 : 0.65) + ($() - 0.5) * 0.35, I = Math.round(s + Math.cos(P) * L), Q = Math.round(c + Math.sin(P) * L + H * H * 6);
          t.fillStyle = g.K0, t.fillRect(I - 1, Q - 1, 3, 3), t.fillStyle = a % 2 === 0 ? K.hi : g.GOLD.hi, t.fillRect(I, Q, 1, 1);
        }
    }
    const f = M + 20, u = v ? 3 : Math.min(2, r);
    for (let a = 0; a < u; a++) {
      const l = o((O - a * 0.08) / 0.85, 0, 1);
      if (l <= 0) continue;
      const s = Math.round(B + A * 4 - A * (l * (14 + a * 5)));
      let c = d - 3 - Math.sin(Math.min(1, l * 1.45) * Math.PI) * 8 + l * l * 22;
      c > f && (c = f - Math.abs(c - f) * 0.35), t.fillStyle = g.K0, t.fillRect(s - 1, Math.round(c) - 1, 4, 3), t.fillStyle = g.GOLD.hi, t.fillRect(s, Math.round(c), 2, 1);
    }
  }
  function V(t, B, M, Y, U, A, O, W, b, g = "") {
    if (O <= 0 || O >= 0.98) return;
    const K = g || "thrown_grenade", D = Math.round(B + A * 6), F = Math.round(M - 22), j = Math.round(Y), T = Math.round(U - 8), N = 26, v = ($) => ({
      x: Math.round(R(D, j, $)),
      y: Math.round(R(F, T, $) - Math.sin($ * Math.PI) * N)
    });
    for (let $ = 6; $ >= 1; $--) {
      const _ = Math.max(0, O - $ * 0.045), p = v(_), n = Math.max(1, 3 - Math.floor($ * 0.45));
      t.fillStyle = W.K0, t.fillRect(p.x - n - 1, p.y - n - 1, n * 2 + 2, n * 2 + 2), t.fillStyle = $ <= 2 ? K === "thrown_flask" ? W.GREEN.hi : K === "thrown_molotov" ? W.GOLD.hi : b.hi : $ <= 4 ? b.mid : W.K2, t.fillRect(p.x - n, p.y - n, n * 2, n * 2);
    }
    const E = v(O);
    if (K === "thrown_molotov") {
      t.fillStyle = W.K0, t.fillRect(E.x - 3, E.y - 2, 7, 8), t.fillRect(E.x - 2, E.y - 6, 5, 5), t.fillStyle = W.GOLD.dark, t.fillRect(E.x - 2, E.y - 1, 5, 6), t.fillStyle = W.RED.mid, t.fillRect(E.x - 2, E.y + 1, 5, 4), t.fillStyle = W.K3, t.fillRect(E.x - 1, E.y - 5, 3, 4);
      const $ = E.y - 8 - Math.floor(O * 18) % 2;
      t.fillStyle = W.K0, t.fillRect(E.x - 2, $ - 1, 5, 4), t.fillStyle = W.RED.mid, t.fillRect(E.x - 1, $, 3, 2), t.fillStyle = W.GOLD.hi, t.fillRect(E.x, $, 1, 2);
    } else if (K === "thrown_flask")
      t.fillStyle = W.K0, t.fillRect(E.x - 4, E.y - 2, 9, 7), t.fillRect(E.x - 3, E.y - 3, 7, 9), t.fillRect(E.x - 2, E.y - 6, 5, 4), t.fillStyle = W.GREEN.dark, t.fillRect(E.x - 3, E.y - 1, 7, 5), t.fillStyle = W.GREEN.mid, t.fillRect(E.x - 2, E.y, 5, 4), t.fillStyle = W.GREEN.hi, t.fillRect(E.x - 2, E.y - 1, 2, 3), t.fillStyle = W.GOLD.mid, t.fillRect(E.x - 1, E.y - 5, 3, 2), t.fillStyle = W.K3, t.fillRect(E.x - 2, E.y - 1, 1, 1);
    else {
      t.fillStyle = W.K0, t.fillRect(E.x - 4, E.y - 3, 9, 7), t.fillRect(E.x - 3, E.y - 4, 7, 9), t.fillStyle = W.K1, t.fillRect(E.x - 3, E.y - 2, 7, 5), t.fillRect(E.x - 2, E.y - 3, 5, 7), t.fillStyle = b.mid, t.fillRect(E.x - 2, E.y - 1, 5, 3), t.fillStyle = W.K3, t.fillRect(E.x - 2, E.y - 3, 3, 1);
      const $ = E.y - 5 - Math.floor(O * 18) % 2;
      t.fillStyle = W.GOLD.hi, t.fillRect(E.x, $, 2, 2);
    }
  }
  return {
    drawMaterializedBow: ge,
    drawMaterializedCrossbow: S,
    drawMaterializedFirearm: be,
    drawMaterializedStaff: Ae,
    drawArrowProjectile: Ie,
    drawCrossbowBolt: Te,
    drawMuzzleScatter: z,
    drawArcLobProjectile: V
  };
}
function rn(y) {
  return y === "day" || y === "dusk" || y === "night" || y === "war" ? y : "night";
}
function Ht(y, o) {
  const R = String(y || "#181425").replace("#", ""), k = parseInt(R.slice(0, 2), 16) || 24, J = parseInt(R.slice(2, 4), 16) || 20, q = parseInt(R.slice(4, 6), 16) || 37;
  return `rgba(${k},${J},${q},${Math.max(0, Math.min(1, o)).toFixed(3)})`;
}
function cn(y, o) {
  const { drawCqToxicSplash: R, drawAngularLightning: k } = o, {
    clamp: J,
    lerp: q,
    easeInQuad: fe,
    easeOutExpo: ce,
    makeRng: te,
    drawPxLine: se,
    drawCenteredPxLine: ie,
    drawJaggedLine: ye,
    drawPixelSpark: _e,
    drawSolidDiamond: ge,
    drawShockRing: S,
    drawWith1pxRim: be
  } = y;
  function Ae(M, Y, U, A, O, W, b, g, K, D = {}) {
    if (W <= 0) return;
    const F = Math.round(U), T = Math.round(A) - 20, N = ce(Math.min(1, W * 3));
    if ((D.fade !== void 0 ? D.fade : W > 0.78 ? 1 - (W - 0.78) / 0.22 : 1) <= 0.12) return;
    const E = F + O * (13 + Math.round((1 - N) * 5)), $ = Math.round(q(0, 18, J(b, 0, 1))), _ = D.variantId || (Y === "dome" ? "ward_rhombus" : "shield_kite");
    if (_ === "ward_hex") {
      const n = T - 10;
      be(M, K.hi, (d) => {
        for (let e = 0; e < 21; e++) {
          const r = n + e, m = Math.min(e, 20 - e), h = m < 5 ? 2 + m : 7, f = E - h, u = h * 2 + 1;
          d.fillStyle = g.K0, d.fillRect(f - 1, r, u + 2, 1), d.fillStyle = K.mid, d.fillRect(f, r, u, 1), u > 4 && (d.fillStyle = g.K0, d.fillRect(f + 2, r, u - 4, 1)), (e === 5 || e === 10 || e === 15) && (d.fillStyle = K.hi, d.fillRect(f + 2, r, u - 4, 1)), Math.abs(e - $) <= 0 && (d.fillStyle = g.K3, d.fillRect(f + 1, r, u - 2, 1));
        }
        ge(d, E, T, 2, g, g.K3, K.hi);
      });
    } else if (_ === "ward_wings")
      be(M, g.GOLD.hi, (p) => {
        for (const n of [-1, 1])
          for (let d = 0; d < 3; d++) {
            const e = E + n * (4 + d * 2), r = T - 4 - d * 2;
            p.fillStyle = g.K0, p.fillRect(e - 1, r - 1, 4, 9 - d), p.fillStyle = d === 2 ? g.K3 : g.GOLD.hi, p.fillRect(e, r, 2, 7 - d), p.fillStyle = g.GOLD.mid, p.fillRect(e, r + 4 - d, 2, 3);
          }
        for (let n = -6; n <= 6; n++) {
          const d = Math.max(1, 4 - Math.floor(Math.abs(n) * 0.65));
          p.fillStyle = g.K0, p.fillRect(E - d - 1, T + n, d * 2 + 3, 1), p.fillStyle = g.GOLD.dark, p.fillRect(E - d, T + n, d * 2 + 1, 1), p.fillStyle = Math.abs(n) <= 2 ? g.K3 : g.GOLD.hi, p.fillRect(E - Math.max(0, d - 1), T + n, Math.max(1, d * 2 - 1), 1);
        }
      });
    else if (_ === "shield_tower_rect") {
      const n = T - 11, d = 6;
      be(M, K.hi, (e) => {
        const r = E - d, m = d * 2 + 1;
        e.fillStyle = g.K0, e.fillRect(r - 1, n - 1, m + 2, 25), e.fillStyle = g.K2, e.fillRect(r, n, m, 23), e.fillStyle = g.K1, e.fillRect(r + 2, n + 2, m - 4, 19), e.fillStyle = g.K0, e.fillRect(E - 4, n + 4, 9, 3), e.fillStyle = g.CYAN.hi, e.fillRect(E - 3, n + 5, 7, 1), e.fillStyle = g.K3, e.fillRect(r + 1, n + 1, 1, 1), e.fillRect(r + m - 2, n + 1, 1, 1), e.fillRect(r + 1, n + 23 - 2, 1, 1), e.fillRect(r + m - 2, n + 23 - 2, 1, 1), e.fillStyle = K.mid, e.fillRect(r + 1, T + 1, m - 2, 3), e.fillStyle = g.K3, e.fillRect(r + 1, n + Math.min(21, $), m - 2, 1);
      });
    } else if (_ === "shield_buckler")
      be(M, K.hi, (n) => {
        for (let d = -7; d <= 7; d++) {
          const e = Math.round(Math.sqrt(Math.max(0, 49 - d * d))), r = T + d, m = E - e, h = e * 2 + 1;
          n.fillStyle = g.K0, n.fillRect(m - 1, r, h + 2, 1), n.fillStyle = g.K2, n.fillRect(m, r, h, 1), h > 4 && (n.fillStyle = g.GOLD.dark, n.fillRect(m + 2, r, h - 4, 1)), Math.abs(d) <= 1 && (n.fillStyle = K.mid, n.fillRect(m + 1, r, h - 2, 1));
        }
        n.fillStyle = g.K0, n.fillRect(E - 3, T - 3, 7, 7), n.fillStyle = g.K2, n.fillRect(E - 2, T - 2, 5, 5), n.fillStyle = g.K3, n.fillRect(E - 1, T - 2, 3, 2);
      });
    else if (Y === "dome" || _ === "ward_rhombus") {
      const n = T - 10;
      be(M, g.K3, (d) => {
        for (let e = 0; e < 21; e++) {
          const r = n + e, m = e < 3 ? 3 - e : e > 13 ? Math.floor((e - 13) * 0.82) : 0, h = Math.max(1, 6 - m), f = E - h, u = h * 2 + 1;
          d.fillStyle = g.K0, d.fillRect(f - 1, r, u + 2, 1), d.fillStyle = g.GOLD.mid, d.fillRect(f, r, u, 1), u > 4 && (d.fillStyle = g.K1, d.fillRect(f + 2, r, u - 4, 1)), d.fillStyle = g.GOLD.hi, d.fillRect(O > 0 ? f + u - 2 : f + 1, r, 1, 1), (e === 2 || Math.abs(e - $) <= 0) && (d.fillStyle = g.K3, d.fillRect(f + 1, r, Math.max(1, u - 2), 1));
        }
        for (let e = -3; e <= 3; e++) {
          const r = 3 - Math.abs(e);
          d.fillStyle = g.K0, d.fillRect(E - r - 1, T + e, r * 2 + 3, 1), d.fillStyle = Math.abs(e) <= 1 ? g.K3 : g.GOLD.hi, d.fillRect(E - r, T + e, r * 2 + 1, 1);
        }
        d.fillStyle = g.K0, d.fillRect(E - 3, n - 1, 7, 1), d.fillRect(E - 1, n + 21, 3, 1);
      });
    } else {
      const n = T - 9;
      be(M, K.hi, (d) => {
        for (let e = 0; e < 19; e++) {
          const r = n + e, m = e > 12 ? Math.floor((e - 12) * 0.85) : e === 0 ? 1 : 0, h = Math.max(1, 6 - m), f = E - h, u = h * 2 + 1;
          d.fillStyle = g.K0, d.fillRect(f - 1, r, u + 2, 1), d.fillStyle = g.K2, d.fillRect(f, r, u, 1), u > 4 && (d.fillStyle = g.K1, d.fillRect(f + 2, r, u - 4, 1)), d.fillStyle = K.mid, d.fillRect(E, r, 1, 1), (e === 7 || e === 8) && (d.fillStyle = K.hi, d.fillRect(f + 1, r, u - 2, 1)), (e === 1 || Math.abs(e - $) <= 0) && (d.fillStyle = g.K3, d.fillRect(f + 1, r, Math.max(1, u - 2), 1));
        }
        d.fillStyle = g.K0, d.fillRect(E - 6, n - 1, 13, 1), d.fillRect(E - 1, n + 19, 3, 1);
      });
    }
    D.cracking && (ye(M, E - 5, T - 8, E + 5, T + 8, 4, 2, 31249, g.K0, 2), ye(M, E - 5, T - 8, E + 5, T + 8, 4, 2, 31249, g.K3, 1));
  }
  function Ie(M, Y, U, A, O, W, b, g, K, D = "") {
    if (b <= 0 || b >= 1) return;
    const F = D || "tether_flail", j = J(b / 0.72, 0, 1), T = ce(Math.sin(j * Math.PI * 0.85)), N = Math.round(Y + W * 4), v = Math.round(U - 18), E = Math.round(q(N + W * 8, A, T)), $ = Math.round(q(v - 14, O - 16, T)), _ = Math.round((N + E) * 0.5 - W * 4), p = Math.round(Math.min(v, $) - 18 * (1 - T * 0.35));
    if (b < 0.78)
      for (let d = 1; d <= 4; d++) {
        const e = J(T - d * 0.08, 0, 1), r = Math.round(q(N + W * 8, A, e)), m = Math.round(q(v - 14, O - 16, e) - Math.sin(e * Math.PI) * 8), h = Math.max(1, 3 - Math.floor(d * 0.6));
        M.fillStyle = d === 1 ? K.hi : K.mid, M.fillRect(r - h, m - h, h * 2 + 1, h * 2 + 1);
      }
    const n = 10;
    for (let d = 0; d < n; d++) {
      const e = d / n, r = 1 - e, m = Math.round(r * r * N + 2 * r * e * _ + e * e * E), h = Math.round(r * r * v + 2 * r * e * p + e * e * $), f = d % 2 === 0, u = f ? 4 : 2, a = f ? 2 : 4;
      M.fillStyle = g.K0, M.fillRect(m - (u >> 1) - 1, h - (a >> 1) - 1, u + 2, a + 2), M.fillStyle = d > 6 ? K.hi : g.K2, M.fillRect(m - (u >> 1), h - (a >> 1), u, a), M.fillStyle = g.K0, M.fillRect(m, h, 1, 1);
    }
    if (F === "tether_kusarigama") {
      ie(M, E - W * 2, $ + 4, E + W * 2, $ - 5, g.K0, 3), ie(
        M,
        E - W * 2,
        $ + 4,
        E + W * 2,
        $ - 5,
        g.GOLD.dark,
        1
      );
      const d = E + W * 2, e = $ - 5;
      ie(M, d, e, d - W * 7, e - 2, g.K0, 4), ie(M, d - W * 7, e - 2, d - W * 9, e + 3, g.K0, 3), ie(M, d, e, d - W * 7, e - 2, g.K3, 2), ie(M, d - W * 7, e - 2, d - W * 9, e + 3, K.hi, 1);
    } else if (F === "tether_net") {
      const d = Math.round(5 + T * 7);
      for (let r = -d; r <= d; r += 4)
        se(M, E - d, $ + r, E + d, $ + r, g.K0, 2), se(M, E + r, $ - d, E + r, $ + d, g.K0, 2), se(M, E - d, $ + r, E + d, $ + r, g.K2, 1), se(M, E + r, $ - d, E + r, $ + d, g.K3, 1);
      const e = [
        [-d, -d],
        [d, -d],
        [-d, d],
        [d, d]
      ];
      for (const [r, m] of e)
        M.fillStyle = g.K0, M.fillRect(E + r - 2, $ + m - 2, 5, 5), M.fillStyle = g.GOLD.hi, M.fillRect(E + r - 1, $ + m - 1, 3, 3);
    } else
      M.fillStyle = g.K0, M.fillRect(E - 4, $ - 3, 9, 7), M.fillRect(E - 3, $ - 4, 7, 9), M.fillStyle = g.K2, M.fillRect(E - 3, $ - 2, 7, 5), M.fillRect(E - 2, $ - 3, 5, 7), M.fillStyle = g.K3, M.fillRect(E - 2, $ - 3, 3, 2), M.fillStyle = K.hi, M.fillRect(E - 4, $ - 4, 2, 2), M.fillRect(E + 3, $ - 4, 2, 2), M.fillRect(E - 4, $ + 3, 2, 2), M.fillRect(E + 3, $ + 3, 2, 2);
    T > 0.72 && _e(M, E, $, 4, g.K3, g.K0);
  }
  function Te(M, Y, U, A, O, W, b, g, K, D, F = !1) {
    if (O <= 0 || O >= 1) return;
    const j = J(O / 0.44, 0, 1), T = fe(j), N = Math.round(Y - A * 8), v = -10, E = Math.round(Y), $ = Math.round(U - 6), _ = Math.round(q(N, E, T)), p = Math.round(q(v, $, T));
    if (b === "voltaic_arc") {
      const n = g + Math.floor(O * 10) * 23 >>> 0;
      k(
        M,
        Y + A * 2,
        0,
        Y,
        U - 2,
        n,
        K,
        D,
        !0,
        O,
        {
          segs: 6,
          amp: 6,
          branches: 3
        }
      ), O > 0.22 && O < 0.85 && S(
        M,
        Y,
        U - 2,
        Math.round(24 * W),
        6,
        J((O - 0.22) / 0.63, 0, 1),
        K,
        D
      );
      return;
    }
    if (b === "holy_light" || b === "shadow_void") {
      const n = Math.min(
        Math.round((F ? 26 : 22) * W),
        Math.max(12, Math.round(U - 6))
      ), d = Math.round(
        q(Math.min(6, U - 12), U - 2, ce(J(O / 0.36, 0, 1)))
      ), e = Math.max(4, d - n);
      if ((O > 0.68 ? 1 - (O - 0.68) / 0.32 : 1) > 0.15 && (M.fillStyle = K.K0, M.fillRect(E - 4, e + 4, 9, n - 7), M.fillRect(E - 3, d - 4, 7, 3), M.fillRect(E - 2, d - 1, 5, 2), M.fillStyle = D.mid, M.fillRect(E - 3, e + 5, 7, n - 9), M.fillStyle = D.hi, M.fillRect(E - 2, e + 5, 5, n - 8), M.fillStyle = K.K3, M.fillRect(E - 1, e + 5, 2, n - 4), M.fillStyle = K.K0, M.fillRect(E - 8, e + 2, 17, 5), M.fillRect(E - 2, e - 4, 5, 7), M.fillStyle = b === "holy_light" ? K.GOLD.mid : D.dark, M.fillRect(E - 7, e + 3, 15, 3), M.fillStyle = K.K3, M.fillRect(E - 6, e + 3, 13, 1), M.fillRect(E - 1, e - 3, 2, 5)), O >= 0.28) {
        const m = J((O - 0.28) / 0.72, 0, 1);
        S(M, E, U - 2, Math.round(24 * W), 6, m, K, D), m < 0.45 && _e(M, E, U - 5, Math.round(6 * W), K.K3, K.K0);
      }
      return;
    }
    if (b === "cryo_shard") {
      const n = Math.round(q(4, U - 1, ce(J(O / 0.4, 0, 1)))), d = Math.round(20 * W), e = Math.round(5 * W);
      if (O < 0.78)
        for (let r = 0; r < d; r++) {
          const m = Math.max(0, Math.round(r / d * e)), h = n - r;
          M.fillStyle = K.K0, M.fillRect(E - m - 1, h, m * 2 + 3, 1), M.fillStyle = D.mid, M.fillRect(E - m, h, m * 2 + 1, 1), m > 0 && (M.fillStyle = D.hi, M.fillRect(E - m, h, m, 1)), M.fillStyle = K.K3, M.fillRect(E - Math.floor(m * 0.5), h, 1, 1);
        }
      if (O >= 0.34) {
        const r = J((O - 0.34) / 0.66, 0, 1);
        S(M, E, U - 2, Math.round(22 * W), 5, r, K, K.CYAN);
      }
      return;
    }
    if (O < 0.5) {
      const n = Math.round(q(5, 14, T) * W);
      M.fillStyle = K.K0, M.fillRect(E - n, U - 2, n * 2, 3);
    }
    if (b === "caustic_mist") {
      O < 0.48 && (M.fillStyle = K.K0, M.fillRect(_ - 4, p - 6, 9, 10), M.fillRect(_ - 2, p - 9, 5, 4), M.fillStyle = K.GREEN.dark, M.fillRect(_ - 3, p - 5, 7, 8), M.fillStyle = K.GREEN.mid, M.fillRect(_ - 2, p - 3, 5, 6), M.fillStyle = K.GREEN.hi, M.fillRect(_ - 2, p - 4, 2, 5), M.fillStyle = K.GOLD.mid, M.fillRect(_ - 1, p - 8, 3, 2), M.fillStyle = K.K3, M.fillRect(_ - 2, p - 3, 1, 2)), O >= 0.38 && R(
        M,
        E,
        U,
        J((O - 0.38) / 0.62, 0, 1),
        W * 1.1,
        g ^ 1105,
        K
      );
      return;
    }
    if (b === "thermal_flame" || b === "thermal_smoke") {
      if (O < 0.52) {
        M.fillStyle = K.K0, M.fillRect(_ - 5, p - 10, 11, 5), M.fillStyle = K.RED.mid, M.fillRect(_ - 4, p - 9, 3, 3), M.fillRect(_ + 2, p - 9, 3, 3);
        const n = Math.max(5, Math.round((F ? 7 : 6) * W));
        M.fillStyle = K.K0, M.fillRect(_ - n - 1, p - n + 2, n * 2 + 3, n * 2 - 3), M.fillRect(_ - n + 2, p - n - 1, n * 2 - 3, n * 2 + 3), M.fillStyle = K.K1, M.fillRect(_ - n, p - n + 2, n * 2 + 1, n * 2 - 3), M.fillRect(_ - n + 2, p - n, n * 2 - 3, n * 2 + 1), M.fillStyle = K.RED.mid, M.fillRect(_ - n + 2, p - 1, n * 2 - 3, 2), M.fillRect(_ - 1, p - n + 2, 2, n * 2 - 3), M.fillStyle = K.GOLD.hi, M.fillRect(_ - 2, p - 2, 5, 5), M.fillStyle = K.K3, M.fillRect(_ - 1, p + n - 3, 3, 2);
      }
    } else if (O < 0.56) {
      const n = Math.round((F ? 9 : 8) * W), d = Math.round(5 * W);
      M.fillStyle = K.K0, M.fillRect(_ - 2, p - d - 13, 5, 14), M.fillStyle = K.GOLD.dark, M.fillRect(_ - 1, p - d - 12, 3, 12), M.fillStyle = K.GOLD.hi, M.fillRect(_ - 1, p - d - 12, 1, 12), M.fillStyle = K.K0, M.fillRect(_ - n - 1, p - d, n * 2 + 3, d * 2 + 1), M.fillRect(_ - n, p - d - 1, n * 2 + 1, d * 2 + 3), M.fillStyle = K.K1, M.fillRect(_ - n, p - d, n * 2 + 1, d * 2 + 1), M.fillStyle = K.K2, M.fillRect(_ - n + 1, p - d, n * 2 - 1, d), M.fillStyle = K.K3, M.fillRect(_ - n + 1, p - d, n * 2 - 1, 1), M.fillStyle = D.hi, M.fillRect(_ - 2, p - d + 1, 5, d * 2 - 1), M.fillStyle = K.K3, M.fillRect(_ - n + 2, p + d - 1, n * 2 - 3, 1);
    }
    if (O >= 0.38) {
      const n = J((O - 0.38) / 0.62, 0, 1);
      S(M, E, U - 2, Math.round(25 * W), 6, n, K, D), n < 0.42 && _e(M, E, U - 6, Math.round(6 * W), K.K3, K.K0);
    }
  }
  function z(M, Y, U, A, O, W, b, g) {
    var N, v, E, $, _;
    const K = rn(O == null ? void 0 : O.atmo), D = (N = b.DIORAMA) != null && N.atmo ? b.DIORAMA.atmo[K] || b.DIORAMA.atmo.night : null, F = (D == null ? void 0 : D.haze) || b.K2, j = 0.78 + 0.22 * Math.sin(W * 2.1);
    M.save(), M.fillStyle = Ht(F, 0.11 * j), M.fillRect(0, Math.max(2, A - 4), Y, 4), M.fillStyle = Ht(F, 0.08 * j), M.fillRect(0, A, Y, 4);
    const T = g ?? null;
    if (T != null && T.active && typeof T.focusX == "number") {
      const p = Math.round(T.focusX), n = Math.round(T.focusY ?? A + 12), d = ((v = T.ramp) == null ? void 0 : v.hi) || ((E = T.tone) == null ? void 0 : E.hi) || b.GOLD.hi, e = (($ = T.ramp) == null ? void 0 : $.mid) || ((_ = T.tone) == null ? void 0 : _.mid) || b.GOLD.mid, r = J(T.intensity ?? 0.5, 0.15, 1), m = Math.round(15 + r * 14), h = 4, f = 0.16 * r * (0.85 + 0.15 * Math.sin(W * 7.5));
      M.fillStyle = Ht(e, f);
      for (let u = -h; u <= h; u++) {
        const a = Math.round(
          m * Math.sqrt(Math.max(0, 1 - u * u / ((h + 0.4) * (h + 0.4))))
        );
        a > 0 && M.fillRect(p - a, n - 2 + u, a * 2, 1);
      }
      if (T.mode === "windup" || T.mode === "support") {
        const u = Math.round(11 + (T.windP ?? 0.5) * 9), a = n - 1;
        M.fillStyle = Ht(d, 0.45 * r);
        for (let l = 0; l < 16; l++) {
          const s = l / 16 * Math.PI * 2 + W * 2.4, c = Math.round(p + Math.cos(s) * u), i = Math.round(a + Math.sin(s) * 3);
          M.fillRect(c, i, 2, 1);
        }
      }
    }
    M.restore();
  }
  function V(M, Y, U, A, O, W, b, g, K, D, F = !1) {
    const j = {
      core: (D == null ? void 0 : D.core) ?? "#fffdf2",
      hi: (D == null ? void 0 : D.hi) ?? "#ffe57f",
      mid: (D == null ? void 0 : D.mid) ?? "#e0a238",
      dark: (D == null ? void 0 : D.dark) ?? "#8a5223",
      outline: (D == null ? void 0 : D.outline) ?? "#1e162b"
    }, T = j.outline || "#1e162b", N = ce(J(b / 0.55, 0, 1));
    if (b < 0.58) {
      const p = Math.round((8 + N * (F ? 24 : 18)) * K);
      if (B(M, A, O, p, j.hi, j.mid, 2, T), F && b > 0.08) {
        const n = Math.round((4 + N * 14) * K);
        B(M, A, O, n, j.core, j.hi, 1, T);
      }
    }
    b < 0.3 && _e(
      M,
      A,
      O,
      Math.round((F ? 10 : 7) * K * (1 - b / 0.3)),
      j.core,
      T
    );
    const v = ce(J(b / 0.78, 0, 1)), E = b * b, $ = te((g ^ 1597463007) >>> 0), _ = F ? 18 : 12;
    for (let p = 0; p < _; p++) {
      const n = ($() - 0.5) * 1.85, d = (W > 0 ? 0 : Math.PI) + n, e = ((F ? 28 : 20) + $() * 42) * K, r = Math.round(A + Math.cos(d) * e * v), m = Math.round(O + Math.sin(d) * e * 0.62 * v + E * 12 * K);
      if (r < 2 || r > Y - 3 || m < 2 || m > U - 3) continue;
      const h = p % 3 === 0;
      M.fillStyle = T, M.fillRect(r - 1, m - 1, h ? 4 : 3, h ? 4 : 3), M.fillStyle = p % 2 === 0 ? j.mid : j.dark, M.fillRect(r, m, h ? 2 : 1, h ? 2 : 1), M.fillStyle = p % 3 === 0 ? j.core : j.hi, M.fillRect(r, m, 1, 1);
    }
  }
  function t(M, Y, U, A, O, W, b) {
    var E, $;
    if (!W || W.vigAlpha <= 0.01) return;
    const g = (E = b.DIORAMA) != null && E.atmo ? b.DIORAMA.atmo.night : null, K = (g == null ? void 0 : g.vigTint) || "#101426", D = J(W.vigAlpha, 0, 0.52);
    M.save();
    const F = J(Math.round(A), Math.round(Y * 0.15), Math.round(Y * 0.85)), j = J(Math.round(O), Math.round(U * 0.25), Math.round(U * 0.8)), T = Math.max(24, Math.round(Math.min(Y, U) * 0.3)), N = Math.max(T + 24, Math.round(Math.hypot(Y, U) * 0.62)), v = M.createRadialGradient(F, j, T, F, j, N);
    if (v.addColorStop(0, Ht(K, 0)), v.addColorStop(0.55, Ht(K, D * 0.45)), v.addColorStop(1, Ht(K, D)), M.fillStyle = v, M.fillRect(0, 0, Y, U), W.letterboxAmt > 0.05) {
      const _ = U <= 160 ? 6 : 10, p = Math.max(2, Math.round(_ * J(W.letterboxAmt, 0, 1)));
      M.fillStyle = Ht(K, 0.88), M.fillRect(0, 0, Y, p), M.fillRect(0, U - p, Y, p);
      const n = (($ = W.ramp) == null ? void 0 : $.hi) || b.GOLD.hi;
      M.fillStyle = Ht(n, 0.55 * J(W.letterboxAmt, 0, 1)), M.fillRect(0, p, Y, 1), M.fillRect(0, U - p - 1, Y, 1);
    }
    M.restore();
  }
  function B(M, Y, U, A, O, W, b, g) {
    if (A < 2) return;
    const K = Math.round(Y), D = Math.round(U), F = Math.max(18, Math.round(A * 4.5)), j = Math.max(1, Math.round(b));
    for (let T = 0; T < F; T++) {
      const N = T / F * Math.PI * 2, v = Math.round(K + Math.cos(N) * A), E = Math.round(D + Math.sin(N) * A * 0.72);
      M.fillStyle = g, M.fillRect(v - 1, E - 1, j + 2, j + 2), M.fillStyle = Math.sin(N) > 0 ? O : W, M.fillRect(v, E, j, j);
    }
  }
  return {
    drawWrapShield: Ae,
    drawTetherLash: Ie,
    drawSkyDropWeapon: Te,
    drawHd2dAtmosphere: z,
    drawElementalShatterShards: V,
    drawHd2dImpactVignette: t
  };
}
function fn(y) {
  const o = an(y), R = sn(y), k = on(y), J = cn(y, {
    drawCqToxicSplash: k.drawCqToxicSplash,
    drawAngularLightning: k.drawAngularLightning
  });
  return {
    ...o,
    ...R,
    ...k,
    ...J
  };
}
const xi = "8.1.0-atomic-aligned", vi = Object.freeze({
  self_apply: "自用补给",
  field_deploy: "场地部署",
  thrown_attack: "投掷辅助"
}), Ci = Object.freeze({
  ordered: "整齐队列",
  scattered: "散乱群聚"
}), el = Object.freeze({
  realistic: "纯写实",
  fantasy: "原生西幻"
}), tl = Object.freeze({
  cold_steel: "冷兵写实",
  modern_tactical: "现代战术",
  wilderness: "荒野搏杀",
  high_fantasy: "剑与魔法",
  dark_fantasy: "暗黑西幻"
}), hn = [
  {
    w: 3,
    sub: "high_fantasy",
    tag: "魔法体系",
    re: /魔法|法术|奥术|魔力|秘术|咏唱|魔导|法杖|魔杖|法球|魔晶|符文|结界/i
  },
  {
    w: 3,
    sub: "high_fantasy",
    tag: "圣光神术",
    re: /圣光|圣辉|神术|圣骑士|牧师|圣愈|审判之光|神圣|圣殿/i
  },
  {
    w: 3,
    sub: "high_fantasy",
    tag: "西幻生灵",
    re: /哥布林|史莱姆|兽人|巨龙|飞龙|狮鹫|精灵|矮人|食人魔|魔像|魔物|魔王|地牢/i
  },
  {
    w: 3,
    sub: "dark_fantasy",
    tag: "暗黑亡灵",
    re: /亡灵|骷髅|死灵|幽影|幽灵|巫妖|吸血鬼|恶魔|诅咒|暗影|深渊/i
  },
  {
    w: 2,
    sub: "high_fantasy",
    tag: "元素法术",
    re: /火球|烈焰术|冰霜|寒冰箭|冰锥|雷电术|天雷|连锁闪电|冰封/i
  },
  {
    w: 2,
    sub: "dark_fantasy",
    tag: "正交奇幻素",
    re: /\[(?:[^\]/]*\/)*(?:冰|雷|光|暗|精神|异变)(?:\/[^\]]*)*\]/
  }
], dn = [
  {
    w: 3,
    sub: "modern_tactical",
    tag: "现代枪械",
    re: /霰弹枪|步枪|手枪|左轮|冲锋枪|狙击枪|机枪|实弹|子弹|弹匣|口径|防爆盾|战术/i
  },
  {
    w: 3,
    sub: "modern_tactical",
    tag: "写实爆破",
    re: /手雷|烟雾弹|闪光弹|绊雷|地雷|燃烧瓶|急救包|绷带|医护兵|警卫/i
  },
  {
    w: 2,
    sub: "cold_steel",
    tag: "冷兵战阵",
    re: /民兵|佣兵|匪首|强盗|暴徒|骑兵|长矛|重弩|战斧|铁剑|钢刀|盾牌|锁甲|板甲/i
  },
  {
    w: 2,
    sub: "wilderness",
    tag: "写实野兽",
    re: /野狼|灰狼|棕熊|猎犬|野猪|猛虎|荒原|林间|山道|营地/i
  }
], Oi = {
  label: "剑·弧斩",
  form: "斩击",
  trajectory: "close_slash",
  material: "steel",
  cadence: "standard",
  toneKey: "RED",
  iconKey: "sword"
}, ai = Object.freeze({
  blade_sword: Oi,
  blade_saber: {
    label: "刀·快斩",
    form: "斩击",
    trajectory: "cross_slash",
    material: "steel",
    cadence: "snap",
    toneKey: "RED",
    iconKey: "sword"
  },
  blade_axe: {
    label: "斧·重劈",
    form: "斩击",
    trajectory: "close_slash",
    material: "steel",
    cadence: "heavy_charge",
    toneKey: "RED",
    iconKey: "axe"
  },
  pierce_spear: {
    label: "矛·直刺",
    form: "穿刺",
    trajectory: "linear_thrust",
    material: "steel",
    cadence: "snap",
    toneKey: "GOLD",
    iconKey: "spear"
  },
  pierce_rapier: {
    label: "细剑·迅刺",
    form: "穿刺",
    trajectory: "rapier_thrust",
    material: "steel",
    cadence: "snap",
    toneKey: "GOLD",
    iconKey: "sword"
  },
  blunt_hammer: {
    label: "锤·重砸",
    form: "钝击",
    trajectory: "hammer_smash",
    material: "kinetic_shock",
    cadence: "heavy_charge",
    toneKey: "GOLD",
    iconKey: "hammer"
  },
  blunt_fist: {
    label: "拳·气爆",
    form: "钝击",
    trajectory: "point_burst",
    material: "kinetic_shock",
    cadence: "snap",
    toneKey: "RED",
    iconKey: "relic"
  },
  shot_bow: {
    label: "弓·羽箭",
    form: "射击",
    trajectory: "arrow_shot",
    material: "steel",
    cadence: "standard",
    toneKey: "GOLD",
    iconKey: "bow"
  },
  shot_crossbow: {
    label: "弩·重矢",
    form: "射击",
    trajectory: "crossbow_bolt",
    material: "steel",
    cadence: "snap",
    toneKey: "GOLD",
    iconKey: "crossbow"
  },
  shot_firearm: {
    label: "枪·实弹",
    form: "射击",
    trajectory: "ballistic_scatter",
    material: "steel",
    cadence: "snap",
    toneKey: "GOLD",
    iconKey: "gun"
  },
  shot_staff: {
    label: "杖·魔弹",
    form: "射击",
    trajectory: "arcane_bolt",
    material: "thermal_flame",
    cadence: "standard",
    toneKey: "RED",
    iconKey: "staff"
  },
  barrage_arrows: {
    label: "箭雨齐射",
    form: "弹幕",
    trajectory: "arrow_volley",
    material: "steel",
    cadence: "standard",
    toneKey: "GOLD",
    iconKey: "bow"
  },
  barrage_thrown: {
    label: "投掷抛射",
    form: "弹幕",
    trajectory: "arc_lob",
    material: "thermal_smoke",
    cadence: "delayed_burst",
    toneKey: "RED",
    iconKey: "grenade"
  },
  barrage_gunfire: {
    label: "枪火扫射",
    form: "弹幕",
    trajectory: "ballistic_scatter",
    material: "steel",
    cadence: "snap",
    toneKey: "GOLD",
    iconKey: "gun"
  },
  barrage_spell: {
    label: "法术齐射",
    form: "弹幕",
    trajectory: "multi_beam",
    material: "holy_light",
    cadence: "standard",
    toneKey: "GOLD",
    iconKey: "staff"
  },
  shield_tower: {
    label: "盾·铁壁",
    form: "护盾",
    trajectory: "wrap_shield",
    material: "steel",
    cadence: "snap",
    toneKey: "CYAN",
    iconKey: "shield"
  },
  shield_ward: {
    label: "法·穹盾",
    form: "护盾",
    trajectory: "wrap_shield",
    material: "holy_light",
    cadence: "snap",
    toneKey: "CYAN",
    iconKey: "staff"
  },
  heal_bandage: {
    label: "药·急救",
    form: "治疗",
    trajectory: "support_beam",
    material: "kinetic_shock",
    cadence: "standard",
    toneKey: "GREEN",
    iconKey: "flask"
  },
  heal_holy: {
    label: "光·圣愈",
    form: "治疗",
    trajectory: "support_beam",
    material: "holy_light",
    cadence: "standard",
    toneKey: "GREEN",
    iconKey: "staff"
  },
  ctrl_tether: {
    label: "链锤·弧甩",
    form: "控制",
    trajectory: "tether_lash",
    material: "kinetic_shock",
    cadence: "snap",
    toneKey: "GOLD",
    iconKey: "trap"
  },
  ctrl_rune: {
    label: "印·定格",
    form: "控制",
    trajectory: "status_seal",
    material: "cryo_shard",
    cadence: "snap",
    toneKey: "CYAN",
    iconKey: "staff"
  },
  warp_rift: {
    label: "暗·异变",
    form: "异变",
    trajectory: "shadow_rend",
    material: "shadow_void",
    cadence: "snap",
    toneKey: "VIOLET",
    iconKey: "relic"
  }
}), Ai = Object.freeze({
  blade_sword: [
    { id: "sword_knight", label: "骑士长剑", isDefault: !0, re: /骑士剑|长剑|直剑|银剑|圣剑/ },
    {
      id: "sword_greatsword",
      label: "双手巨剑",
      isDefault: !1,
      re: /巨剑|双手剑|大剑|重剑|斩龙剑|阔大剑/
    },
    {
      id: "sword_broadsword",
      label: "宽刃阔剑",
      isDefault: !1,
      re: /阔剑|宽剑|斩铁剑|短重剑|军刀剑/
    }
  ],
  blade_saber: [
    {
      id: "saber_scimitar",
      label: "弯刀·雁翎",
      isDefault: !0,
      re: /弯刀|马刀|雁翎刀|大刀|斩马刀|柳叶刀|环首刀/
    },
    {
      id: "saber_katana",
      label: "武士刀·太刀",
      isDefault: !1,
      re: /武士刀|太刀|打刀|野太刀|居合|浪人刀|忍刀|胁差/
    },
    {
      id: "saber_tangdao",
      label: "唐刀·直刀",
      isDefault: !1,
      re: /唐刀|横刀|陌刀|直刀|仪刀|障刀|苗刀/
    }
  ],
  blade_axe: [
    { id: "axe_crescent", label: "新月战斧", isDefault: !0, re: /战斧|手斧|板斧|钩斧|单刃斧/ },
    {
      id: "axe_double",
      label: "双刃巨斧",
      isDefault: !1,
      re: /双刃斧|双头斧|巨斧|狂战斧|双面斧|重斧/
    },
    {
      id: "axe_scythe",
      label: "长柄战镰",
      isDefault: !1,
      re: /战镰|死神镰|巨镰|镰刀|钩镰|长镰|镰/
    }
  ],
  pierce_spear: [
    {
      id: "spear_willow",
      label: "柳叶红缨枪",
      isDefault: !0,
      re: /红缨枪|长矛|战矛|短枪|铁枪|银枪|标枪/
    },
    {
      id: "spear_lance",
      label: "骑士骑枪",
      isDefault: !1,
      re: /骑枪|长骑枪|冲锋枪|马枪|重枪|龙枪|长枪/
    },
    {
      id: "spear_halberd",
      label: "方天长戟",
      isDefault: !1,
      re: /长戟|方天画戟|画戟|战戟|钩戟|重戟|戟/
    }
  ],
  pierce_rapier: [
    { id: "rapier_cup", label: "碗手细剑", isDefault: !0, re: /细剑|刺剑|西洋剑|决斗剑/ },
    {
      id: "rapier_dagger",
      label: "双持匕首",
      isDefault: !1,
      re: /匕首|短刃|双匕|苦无|袖剑|暗刃|短刺/
    },
    {
      id: "rapier_estoc",
      label: "三棱破甲刺",
      isDefault: !1,
      re: /破甲刺|三棱刺|重刺剑|穿甲剑|锥剑/
    }
  ],
  blunt_hammer: [
    { id: "hammer_maul", label: "八角重钢锤", isDefault: !0, re: /重锤|战锤|大锤|铁锤|攻城锤/ },
    {
      id: "hammer_mace",
      label: "钉头狼牙棒",
      isDefault: !1,
      re: /狼牙棒|钉头锤|晨星锤|骨朵|铁棒|重棍|长棍/
    },
    {
      id: "hammer_holy",
      label: "雕纹圣锤",
      isDefault: !1,
      re: /圣锤|战槌|审判锤|金锤|骑士锤|神锤|裁决锤/
    }
  ],
  blunt_fist: [
    {
      id: "fist_gauntlet",
      label: "重钢拳套",
      isDefault: !0,
      re: /铁拳|拳套|重拳|直拳|勾拳|钢拳/
    },
    {
      id: "fist_claw",
      label: "利爪拳刃",
      isDefault: !1,
      re: /拳刃|指虎|爪套|钢爪|利爪|猫爪|狼爪|钩爪/
    },
    {
      id: "fist_monk",
      label: "缠布武僧拳",
      isDefault: !1,
      re: /武僧|绷带|缠布|掌风|铁掌|八卦掌|劈掌|气功|寸劲/
    }
  ],
  shot_bow: [
    { id: "bow_recurve", label: "反曲长弓", isDefault: !0, re: /反曲弓|长弓|木弓|精灵弓|弓箭/ },
    { id: "bow_short", label: "猎人短弓", isDefault: !1, re: /短弓|猎弓|游侠弓|轻弓|角弓/ },
    {
      id: "bow_compound",
      label: "重型复合大弓",
      isDefault: !1,
      re: /复合弓|大弓|重弓|战弓|滑轮弓|铁胎弓/
    }
  ],
  shot_crossbow: [
    {
      id: "xbow_heavy",
      label: "重钢机械弩",
      isDefault: !0,
      re: /重弩|机械弩|攻城弩|钢弩|破甲弩/
    },
    { id: "xbow_hand", label: "单手袖弩", isDefault: !1, re: /袖弩|手弩|轻弩|短弩|暗弩|腕弩/ },
    {
      id: "xbow_repeater",
      label: "连发诸葛弩",
      isDefault: !1,
      re: /连弩|诸葛弩|连发弩|盒弩|机关弩/
    }
  ],
  shot_firearm: [
    { id: "gun_revolver", label: "战术左轮", isDefault: !0, re: /左轮|手枪|火铳|转轮/ },
    {
      id: "gun_rifle",
      label: "长管步枪",
      isDefault: !1,
      re: /步枪|狙击枪|栓动|卡宾枪|火绳枪|滑膛枪|燧发枪/
    },
    {
      id: "gun_shotgun",
      label: "锯短霰弹枪",
      isDefault: !1,
      re: /霰弹枪|散弹枪|双管枪|喷子|短管枪/
    }
  ],
  shot_staff: [
    {
      id: "staff_crescent",
      label: "弯月法杖",
      isDefault: !0,
      re: /法杖|弯月杖|长杖|橡木杖|星纹杖/
    },
    {
      id: "staff_tome",
      label: "悬浮法典",
      isDefault: !1,
      re: /法典|魔导书|法书|魔法书|圣典|典籍|卷轴/
    },
    {
      id: "staff_scepter",
      label: "棱晶权杖",
      isDefault: !1,
      re: /权杖|魔杖|短杖|圣杖|宝石杖|水晶杖/
    }
  ],
  barrage_arrows: [
    { id: "volley_feathered", label: "羽箭齐射", isDefault: !0, re: /羽箭|箭雨|箭矢齐射|万箭/ },
    { id: "volley_fire", label: "火箭齐射", isDefault: !1, re: /火箭|火矢|燃箭|焰箭|流火箭雨/ },
    {
      id: "volley_pierce",
      label: "穿甲钢矢雨",
      isDefault: !1,
      re: /钢矢|破甲箭|重箭雨|铁箭|穿甲矢/
    }
  ],
  barrage_thrown: [
    {
      id: "thrown_grenade",
      label: "黑火药手雷",
      isDefault: !0,
      re: /手雷|炸弹|爆弹|震爆弹|手榴弹|炮弹/
    },
    {
      id: "thrown_molotov",
      label: "燃烧油瓶",
      isDefault: !1,
      re: /燃烧瓶|燃烧油瓶|火油瓶|油瓶|火焰瓶|燃瓶|火酒瓶/
    },
    {
      id: "thrown_flask",
      label: "炼金毒瓶",
      isDefault: !1,
      re: /毒瓶|酸液瓶|炼金瓶|炼金弹|腐蚀瓶|毒气弹/
    }
  ],
  barrage_gunfire: [
    {
      id: "gunfire_smg",
      label: "冲锋枪点射",
      isDefault: !0,
      re: /冲锋枪|点射|连射|速射|自动步枪/
    },
    {
      id: "gunfire_mg",
      label: "重机枪压制",
      isDefault: !1,
      re: /重机枪|机枪|加特林|火力压制|压制扫射/
    },
    {
      id: "gunfire_buckshot",
      label: "霰弹扇面",
      isDefault: !1,
      re: /霰弹扇面|霰弹扫射|散弹轰击|鹿弹|霰弹齐射/
    }
  ],
  barrage_spell: [
    {
      id: "spell_crescent",
      label: "月牙光波",
      isDefault: !0,
      re: /月牙|光波|能量波|法术齐射|魔导齐射/
    },
    {
      id: "spell_star",
      label: "追踪星弹",
      isDefault: !1,
      re: /星弹|星辰|星芒|奥术飞弹|魔法飞弹|光弹/
    },
    {
      id: "spell_icicle",
      label: "棱面冰刃雨",
      isDefault: !1,
      re: /冰刃|冰锥雨|晶刃|冰风暴|霜刃|光剑雨/
    }
  ],
  shield_tower: [
    {
      id: "shield_kite",
      label: "纹章鸢盾",
      isDefault: !0,
      re: /鸢盾|骑士盾|纹章盾|铁壁|架盾|盾牌/
    },
    {
      id: "shield_tower_rect",
      label: "巨型方塔盾",
      isDefault: !1,
      re: /塔盾|方盾|重盾|防爆盾|壁垒盾|巨盾/
    },
    {
      id: "shield_buckler",
      label: "铆钉圆盾",
      isDefault: !1,
      re: /圆盾|小圆盾|手盾|木圆盾|维京盾|圆铁盾/
    }
  ],
  shield_ward: [
    {
      id: "ward_rhombus",
      label: "秘银菱盾",
      isDefault: !0,
      re: /秘银盾|菱盾|穹盾|法盾|护罩|结界/
    },
    {
      id: "ward_hex",
      label: "六角奥术盾",
      isDefault: !1,
      re: /奥术盾|六角盾|符文盾|魔导屏障|法阵盾|魔力屏障/
    },
    {
      id: "ward_wings",
      label: "圣光翼盾",
      isDefault: !1,
      re: /圣光盾|翼盾|圣盾|天使盾|神圣屏障|羽翼盾/
    }
  ],
  heal_bandage: [
    {
      id: "heal_pack",
      label: "战地绷带",
      isDefault: !0,
      re: /绷带|包扎|急救|止血|医疗包|战地救护/
    },
    {
      id: "heal_potion",
      label: "急救药剂瓶",
      isDefault: !1,
      re: /药剂|药水|生命药|红药|治疗药|饮用/
    },
    {
      id: "heal_syringe",
      label: "肾上腺注射器",
      isDefault: !1,
      re: /注射|针剂|强心针|肾上腺|兴奋剂|血清/
    }
  ],
  heal_holy: [
    {
      id: "holy_cross",
      label: "圣光大十字",
      isDefault: !0,
      re: /圣愈|圣光愈合|圣疗|治疗术|圣光治疗|愈合/
    },
    {
      id: "holy_chalice",
      label: "圣水洗礼杯",
      isDefault: !1,
      re: /圣水|圣杯|洗礼|甘露|祝福之杯/
    },
    {
      id: "holy_hymn",
      label: "颂歌光环",
      isDefault: !1,
      re: /颂歌|赞美诗|圣歌|神恩|光环治疗|福音/
    }
  ],
  ctrl_tether: [
    {
      id: "tether_flail",
      label: "尖刺流星锤",
      isDefault: !0,
      re: /流星锤|链锤|铁链重锤|链球|锁链锤/
    },
    {
      id: "tether_kusarigama",
      label: "倒钩锁镰",
      isDefault: !1,
      re: /锁镰|钩链|链镰|飞镰|钩索|锁钩/
    },
    {
      id: "tether_net",
      label: "捕兽铁网索",
      isDefault: !1,
      re: /捕网|铁网|渔网|束缚网|绳网|套索|网索/
    }
  ],
  ctrl_rune: [
    {
      id: "rune_lock",
      label: "八角铁锁扣",
      isDefault: !0,
      re: /锁扣|定格|封锁|禁锢|封印|符文定身/
    },
    {
      id: "rune_ice_cage",
      label: "极冰晶牢",
      isDefault: !1,
      re: /冰封|冰牢|冻结|寒冰定身|冰晶牢|霜冻/
    },
    {
      id: "rune_vines",
      label: "荆棘藤蔓缚",
      isDefault: !1,
      re: /藤蔓|荆棘|缠绕|根须|树藤|自然束缚|木缚/
    }
  ],
  warp_rift: [
    {
      id: "warp_claws",
      label: "虚空三裂爪",
      isDefault: !0,
      re: /裂爪|幽影爪|暗影爪|虚空爪|撕裂/
    },
    {
      id: "warp_eye",
      label: "猩红魔眼裂隙",
      isDefault: !1,
      re: /魔眼|邪眼|诅咒|深渊凝视|暗影弹反|因果|凝视/
    },
    {
      id: "warp_fracture",
      label: "空间错位斩",
      isDefault: !1,
      re: /空间斩|错位|次元斩|裂隙斩|改写|虚空斩/
    }
  ]
}), Ml = /* @__PURE__ */ new Map();
for (const [y, o] of Object.entries(Ai))
  for (const R of o)
    Ml.set(R.id, { weaponKey: y, ...R });
const il = /(?:长|战|标|骑|铁|钢|短|投|刺|银|红缨|龙|马|重)枪/, un = /霰弹|步枪|手枪|左轮|冲锋枪|机枪|狙击|火枪|枪管|枪械|弹匣|弹药|口径|实弹|点射|扫射|连射|枪击|火器|火铳/, mn = [
  {
    id: "heal",
    form: "治疗",
    elem: "无",
    topology: "support",
    re: /治疗|治愈|愈合|回血|止血|急救|包扎|绷带|药剂|药水|注射|解毒|恢复|再生|圣愈/i
  },
  {
    id: "shield",
    form: "护盾",
    elem: "无",
    topology: "support",
    re: /护盾|护罩|屏障|结界|铁壁|格挡姿态|架盾|防爆盾|防御姿态|援护|塔盾/i
  },
  {
    id: "control",
    form: "控制",
    elem: "无",
    topology: "status_control",
    re: /眩晕|束缚|缴械|嘲讽|震慑|威慑|压制射击|破甲标记|驱散|定身|禁锢|封锁|冰封/i
  },
  {
    id: "warp",
    form: "异变",
    elem: "暗",
    topology: "attack",
    re: /弹反|因果|改写|诅咒|暗影侵蚀|裂隙/i
  },
  {
    id: "shot",
    form: "射击",
    elem: "无",
    topology: "attack",
    re: /霰弹|散射|枪火|点射|扫射|连射|左轮|步枪|手枪|机枪|火枪|子弹|射击|枪击|狙击|拉弓|射箭|箭射|弩射|重弩|连弩|手弩|长弓|短弓|火球|寒冰箭/i
  },
  {
    id: "barrage",
    form: "弹幕",
    elem: "无",
    topology: "attack",
    re: /箭雨|齐射|弹幕|飞刀|飞斧|投掷|标枪|手雷|炸弹|燃烧瓶|烟雾弹|毒气弹|爆破|炮击/i
  },
  {
    id: "pierce",
    form: "穿刺",
    elem: "无",
    topology: "attack",
    re: /突刺|穿刺|贯通|刺击|枪刺|矛刺|剑刺|刺刀|穿心|戳/i
  },
  {
    id: "blunt",
    form: "钝击",
    elem: "无",
    topology: "attack",
    re: /直拳|勾拳|肘击|膝撞|扫堂腿|拳压|掌风|铁拳|盾击|猛击|搏击|摔投|裂地|震击|重砸|猛砸|粉碎|碾压|重锤|战锤|撞击|践踏|钝击|俯冲/i
  },
  {
    id: "slash",
    form: "斩击",
    elem: "无",
    topology: "attack",
    re: /重斩|劈砍|挥砍|斩击|横扫|拔刀|居合|连斩|裂爪|撕咬|猛扑|利爪|匕首|战斧|巨斧|镰|斩/i
  }
], ll = [
  { elem: "火", re: /烈焰|炽炎|火焰|火球|爆燃|焚烧|灼烧|燃爆|燃烧瓶|火药|手雷|炸弹|爆破/i },
  { elem: "冰", re: /寒冰|冰霜|冰刺|冰锥|冻结|极寒|冰封|霜冻/i },
  { elem: "雷", re: /雷霆|天雷|落雷|电弧|闪电|雷电|高压电|雷击/i },
  { elem: "毒", re: /剧毒|毒液|毒雾|毒气|腐蚀|酸液|毒针|毒镖|瘟疫|瘴气/i },
  { elem: "光", re: /圣光|圣辉|审判|神圣|耀斑|净世|圣愈/i },
  { elem: "暗", re: /暗影|幽影|死灵|亡灵|诅咒|虚空|深渊|噬魂/i },
  { elem: "精神", re: /精神|心灵|恐惧|噩梦|震慑|威慑|理智/i }
], Sl = {
  realistic: "steel",
  fantasy: "steel",
  toneKey: null
}, yn = Object.freeze({
  无: Sl,
  火: { realistic: "thermal_smoke", fantasy: "thermal_flame", toneKey: "RED" },
  冰: { realistic: "steel", fantasy: "cryo_shard", toneKey: "CYAN" },
  雷: { realistic: "kinetic_shock", fantasy: "voltaic_arc", toneKey: "CYAN" },
  毒: { realistic: "caustic_mist", fantasy: "caustic_mist", toneKey: "GREEN" },
  光: { realistic: "steel", fantasy: "holy_light", toneKey: "GOLD" },
  暗: { realistic: "kinetic_shock", fantasy: "shadow_void", toneKey: "VIOLET" },
  精神: { realistic: "kinetic_shock", fantasy: "shadow_void", toneKey: "VIOLET" }
}), di = Object.freeze([
  {
    tier: 0,
    key: "graze",
    label: "刮擦",
    scale: 0.7,
    debris: 4,
    knock: 3,
    lift: 0,
    shake: 0,
    stopMs: 0,
    invMs: 0,
    scar: !1,
    speedLines: !1
  },
  {
    tier: 1,
    key: "normal",
    label: "常规",
    scale: 0.96,
    debris: 7,
    knock: 7,
    lift: 1,
    shake: 2,
    stopMs: 38,
    invMs: 0,
    scar: !1,
    speedLines: !1
  },
  {
    tier: 2,
    key: "heavy",
    label: "重创",
    scale: 1.18,
    debris: 11,
    knock: 11,
    lift: 2,
    shake: 4,
    stopMs: 68,
    invMs: 0,
    scar: !0,
    speedLines: !0
  },
  {
    tier: 3,
    key: "devastate",
    label: "斩杀",
    scale: 1.3,
    debris: 15,
    knock: 14,
    lift: 3,
    shake: 5,
    stopMs: 92,
    invMs: 65,
    scar: !0,
    speedLines: !0
  }
]), Mn = di[1] ?? {
  tier: 1,
  key: "normal",
  label: "常规",
  scale: 0.96,
  debris: 7,
  knock: 7,
  lift: 1,
  shake: 2,
  stopMs: 38,
  invMs: 0,
  scar: !1,
  speedLines: !1
};
function nl(y, o) {
  const R = String(y.matchRegex || "").trim();
  if (!R) return !1;
  try {
    return new RegExp(R, "i").test(o);
  } catch {
    return o.includes(R);
  }
}
function Sn(y, o, R) {
  const k = y, J = o;
  function q(z, V) {
    const t = String(z || "");
    let B = 0, M = 0;
    const Y = [], U = {
      cold_steel: 0,
      modern_tactical: 0,
      wilderness: 0,
      high_fantasy: 0,
      dark_fantasy: 0
    };
    for (const g of hn)
      g.re.test(t) && (B += g.w, U[g.sub] += g.w, Y.push(`+${g.w}:${g.tag}`));
    for (const g of dn)
      g.re.test(t) && (M += g.w, U[g.sub] += g.w, Y.push(`+${g.w}:${g.tag}`));
    let A = "realistic";
    V === "realistic" || V === "fantasy" ? A = V : A = B > M ? "fantasy" : "realistic";
    const O = A === "fantasy" ? U.dark_fantasy > U.high_fantasy ? "dark_fantasy" : "high_fantasy" : U.modern_tactical >= U.cold_steel && U.modern_tactical >= U.wilderness && U.modern_tactical > 0 ? "modern_tactical" : U.wilderness > U.cold_steel ? "wilderness" : "cold_steel", W = B + M, b = W === 0 ? 0.5 : k.clamp(Math.abs(B - M) / Math.max(1, W), 0.5, 1);
    return {
      worldDomain: A,
      worldDomainLabel: el[A],
      domainSubTone: O,
      domainSubToneLabel: tl[O],
      fanScore: B,
      realScore: M,
      confidence: Number(b.toFixed(2)),
      signals: Y.slice(0, 5)
    };
  }
  function fe(z) {
    const V = String(z || "");
    if (V) {
      const t = J.findActiveWeaponVariant(V);
      if (t)
        return {
          weaponKey: t.parentWeaponKey || "blade_sword",
          id: t.id,
          label: t.label,
          isCustom: !0,
          customVariant: t
        };
    }
    return Ml.get(V) || null;
  }
  function ce(z, V, t, B = 0) {
    const M = String(V || ""), Y = J.getActiveWeaponVariants(z);
    for (const O of Y)
      if (nl(O, M))
        return { id: O.id, label: O.label, explicit: !0, isCustom: !0, customVariant: O };
    const U = Ai[z];
    if (!U || U.length === 0) return { id: "", label: "", explicit: !1 };
    for (const O of U)
      if (!O.isDefault && O.re.test(M))
        return { id: O.id, label: O.label, explicit: !0 };
    for (const O of U)
      if (O.isDefault && O.re.test(M))
        return { id: O.id, label: O.label, explicit: !0 };
    const A = U.find((O) => O.isDefault) ?? U[0];
    if (!A) return { id: "", label: "", explicit: !1 };
    if (t === "fantasy" && z === "blunt_hammer" && /圣|光|骑士/.test(M)) {
      const O = U.find((W) => W.id === "hammer_holy");
      if (O) return { id: O.id, label: O.label, explicit: !0 };
    }
    return { id: A.id, label: A.label, explicit: !1 };
  }
  function te(z, V, t) {
    const B = String(V || ""), M = t === "fantasy", Y = un.test(B) && !il.test(B), U = /弩|连弩|重弩|手弩/.test(B), A = /弓|箭|箭矢|箭雨|火矢|钢矢|穿甲矢/.test(B) && !U, O = M && /法杖|魔杖|权杖|法典|魔导书|法书|圣典|典籍|卷轴|法术|魔法|火球|寒冰箭|奥术|圣光|咏唱|魔导/.test(
      B
    ), W = /斧|镰/.test(B), b = /刀|匕首|弯刀|短刃|爪|咬|抓/.test(B), g = /剑|大剑|长剑|重剑/.test(B), K = /细剑|刺剑|短刺|匕首|双匕|苦无|袖剑|破甲刺|三棱刺|穿甲剑|锥剑/.test(B), D = il.test(B) || /矛|戟|标枪/.test(B), F = /锤|槌|棒|棍|砸|碾|崩|踏/.test(B), j = /链锤|流星锤|铁链|锁链|鞭索/.test(B), T = /拳|掌|肘|膝|踢|摔|盾击|搏|指虎|爪套|钢爪|寸劲/.test(B), N = /手雷|炸弹|爆弹|手榴弹|燃烧瓶|燃烧油瓶|火油瓶|油瓶|火焰瓶|烟雾弹|飞刀|投斧|毒瓶|酸液瓶|炼金瓶|腐蚀瓶|毒气弹|投掷|抛投|抛射|陷阱|绊雷/.test(
      B
    ), v = /锁链|铁链|长鞭|甩鞭|绳索|捕网|铁网|渔网|束缚网|套索|网索|锁镰|钩链|链镰|飞镰|钩索|锁钩/.test(
      B
    );
    return z === "射击" ? U ? "shot_crossbow" : O && !/弓/.test(B) ? "shot_staff" : A ? "shot_bow" : Y ? "shot_firearm" : O ? "shot_staff" : M ? "shot_bow" : "shot_firearm" : z === "弹幕" ? A || U ? "barrage_arrows" : N ? "barrage_thrown" : Y ? "barrage_gunfire" : M ? "barrage_spell" : "barrage_arrows" : z === "斩击" ? W ? "blade_axe" : b && !g ? "blade_saber" : "blade_sword" : z === "穿刺" ? K && !D ? "pierce_rapier" : "pierce_spear" : z === "钝击" ? j ? "ctrl_tether" : T && !F ? "blunt_fist" : "blunt_hammer" : z === "护盾" ? M && (/秘银盾|菱盾|穹盾|法盾|护罩|结界|奥术盾|六角盾|符文盾|魔导屏障|圣光盾|翼盾|圣盾|天使盾|神圣屏障/.test(
      B
    ) || !/铁壁|塔盾|方盾|重盾|防爆盾|圆盾|鸢盾|盾牌/.test(B)) ? "shield_ward" : "shield_tower" : z === "治疗" ? M && !/绷带|急救|包扎|药剂|药水|生命药|红药|治疗药|止血|注射|针剂|强心针|肾上腺|血清|医疗包/.test(
      B
    ) ? "heal_holy" : "heal_bandage" : z === "召唤" ? M ? "barrage_spell" : "barrage_arrows" : z === "控制" ? j || v ? "ctrl_tether" : M || /冰封|冰牢|冻结|藤蔓|荆棘|缠绕|封印|锁扣|定格|禁锢/.test(B) ? "ctrl_rune" : "ctrl_tether" : z === "异变" ? M ? "warp_rift" : "pierce_rapier" : U ? "shot_crossbow" : A ? "shot_bow" : Y ? "shot_firearm" : N ? "barrage_thrown" : O ? "shot_staff" : j || v ? "ctrl_tether" : D ? "pierce_spear" : W ? "blade_axe" : b ? "blade_saber" : g ? "blade_sword" : F ? "blunt_hammer" : T ? "blunt_fist" : null;
  }
  function se(z, V) {
    const t = String(z).trim(), B = String(V || "").trim(), M = `${t} ${B}`.trim(), Y = t.match(/R\s*0*(\d+)|第\s*(\d+)\s*回合/i), U = Y ? $e(Y[1] || Y[2], 1) : 1;
    let A = "neutral";
    /我方先攻|主角先攻|友方先攻|先手/.test(M) ? A = "ally" : /敌方先攻|敌人先攻|后手|敌先攻/.test(M) && (A = "foe");
    const O = `R${String(U).padStart(2, "0")}`;
    return {
      num: U,
      tag: O,
      roundNum: U,
      roundTag: O,
      initiativeSide: A,
      initiativeLabel: A === "ally" ? "我方先攻" : A === "foe" ? "敌方先攻" : ""
    };
  }
  function ie(z, V, t, B = !1) {
    var h;
    const M = k.isObj(V) ? V : {}, Y = k.isObj(M.器物志) ? M.器物志 : {}, U = k.isObj(M.道具) ? M.道具 : {}, A = k.isObj(M.技能) ? M.技能 : {}, O = k.isObj(M.状态Buff) ? M.状态Buff : {}, W = String(t || "").trim();
    let b = "", g = "";
    const K = [];
    let D = null;
    const F = /[·•]/.test(W) ? (W.split(/[·•]/)[0] ?? "").trim() : "", j = (f) => !!(f && W && (W.includes(f) || f.includes(W) || F && (F.includes(f) || f.includes(F))));
    if (B) {
      for (const [f, u] of Object.entries(Y)) {
        const a = Tt(f);
        if (j(a)) {
          b = f, g = a, K.push(String(u));
          break;
        }
      }
      if (!g)
        for (const [f, u] of Object.entries(A)) {
          const a = Tt(f);
          if (j(a)) {
            b = f, g = a, K.push(String(u));
            break;
          }
        }
      for (const [f, u] of Object.entries(U)) {
        const a = Tt(f);
        if (g && a === g || !g && j(a)) {
          g ? !/【/.test(b) && /【/.test(f) && (b = f) : (b = f, g = a), D = Number.isFinite(Number(u)) ? Number(u) : null;
          const l = f.match(/[（(]([^）)]+)[）)]/);
          l != null && l[1] && !/详见/.test(l[1]) && K.push(l[1].trim());
          break;
        }
      }
      if (g && (Y[g] !== void 0 && !K.includes(String(Y[g])) && K.push(String(Y[g])), A[g] !== void 0 && !K.includes(String(A[g])) && K.push(String(A[g])), O[g] !== void 0 && K.push(String(O[g]))), !g && k.isObj(z)) {
        let f = String(z.当前武器 || "").trim();
        /^无(?:\(|（|$)/.test(f) && (f = "");
        const u = Tt(f);
        if (u) {
          g = u, b = f;
          for (const a of Object.keys(U))
            if (Tt(a) === u) {
              const l = a.match(/[（(]([^）)]+)[）)]/);
              l != null && l[1] && !/详见/.test(l[1]) && K.push(l[1].trim());
              break;
            }
          Y[u] !== void 0 && K.push(String(Y[u]));
        }
      }
    }
    if (!g && /【[^】]+】|手雷|燃烧瓶|烟雾弹|闪光弹|毒气弹|炸弹|地雷|绊雷|陷阱|捕兽夹|药剂|药水|急救|解毒剂|绷带|注射|飞刀|投斧|标枪/.test(
      W
    )) {
      b = W;
      const f = W.replace(/^(?:投掷|抛投|扔出|饮用|注射|激活|布设|部署|引爆|使用|甩出)/, "").trim();
      g = Tt(f || W);
    }
    if (!g) {
      const f = J.getActiveItems();
      for (const u of f)
        if (nl(u, W)) {
          b = u.name || u.label || W, g = Tt(b);
          break;
        }
    }
    if (!g) return null;
    const T = K.join(" | "), N = `${b} ${T} ${W}`, v = Di(N), E = /消耗品|投掷|手雷|炸弹|燃烧瓶|烟雾弹|闪光弹|毒气弹|地雷|绊雷|陷阱|药剂|药水|急救|解毒剂|绷带|注射|饮用|引爆|布设/.test(
      N
    );
    let $ = "thrown_attack";
    /饮用|注射|包扎|绷带|药剂|药水|急救|解毒|治疗|恢复|自用|护盾|补给/.test(N) ? $ = "self_apply" : /烟雾弹|烟幕|燃烧瓶|火海|毒气弹|毒雾|地雷|绊雷|陷阱|捕兽|布设|部署/.test(N) && ($ = "field_deploy");
    let _ = null;
    $ === "field_deploy" && (/烟雾|烟幕/.test(N) ? _ = { kind: "smoke", label: "浓烟遮蔽", toneKey: "GOLD" } : /地雷|绊雷|陷阱|捕兽|地刺/.test(N) ? _ = { kind: "trap", label: "地面陷阱", toneKey: "RED" } : /毒气|毒雾|酸液|腐蚀/.test(N) ? _ = { kind: "toxic_zone", label: "毒雾蚀区", toneKey: "GREEN" } : _ = { kind: "fire_zone", label: "灼烧火区", toneKey: "RED" });
    let p = "";
    const n = N.match(/(?:充能|耐久|弹药|弹匣)\s*[:：]?\s*(\d+\s*\/\s*\d+)/);
    n != null && n[1] ? p = n[1].replace(/\s+/g, "") : E && D !== null ? p = `-1 (余${Math.max(0, D - 1)})` : E && (p = "消耗x1");
    let d = null;
    /触手|触须/.test(N) ? d = { count: 3, form: "tentacle" } : /浮游炮|无人机|浮游翼/.test(N) ? d = { count: 3, form: "funnel" } : /飞剑|剑阵|御剑/.test(N) ? d = { count: 3, form: "flying_sword" } : /浮游球|光球|星核|法球群/.test(N) && (d = { count: 3, form: "orb" });
    const e = [];
    if (T)
      for (const f of T.split(/[|｜;；]/).map((u) => u.trim()).filter(Boolean).slice(0, 4)) {
        const u = /火|燃/.test(f) ? "RED" : /冰|雷|盾/.test(f) ? "CYAN" : /毒|疗/.test(f) ? "GREEN" : /暗|诅/.test(f) ? "VIOLET" : "GOLD";
        e.push({
          id: `ch_${e.length}`,
          label: f.slice(0, 14),
          toneKey: u,
          effectKind: /盾/.test(f) ? "shield" : /疗|回血/.test(f) ? "heal" : "attack"
        });
      }
    let r = {
      rawName: b,
      name: g,
      isConsumable: E,
      stockQty: D,
      mode: $,
      modeLabel: vi[$] || "投掷辅助",
      fieldHazard: _,
      qualityTier: v.tier,
      qualityLabel: v.label,
      iconKey: k.classifyWeaponIcon(g, N, $),
      charges: p,
      weaponWeight: zl(`${g} ${T}`),
      desc: T,
      subEntities: d,
      channels: e
    };
    const m = (h = R == null ? void 0 : R.resolveItemAction) == null ? void 0 : h.call(R, r, N);
    return m && k.isObj(m) && (r = { ...r, ...m }), r;
  }
  function ye(z, V, t) {
    let B = z;
    V === "realistic" && (B === "thermal_flame" ? B = "thermal_smoke" : B === "cryo_shard" || B === "holy_light" ? B = "steel" : (B === "voltaic_arc" || B === "shadow_void") && (B = "kinetic_shock"));
    const M = Array.isArray(t == null ? void 0 : t.material) ? t.material : (t == null ? void 0 : t.allowedMaterials) ?? J.composeEnvelope().allowedMaterials;
    return Array.isArray(M) && M.length > 0 && (M.includes(B) || (B = M[0] ?? B)), B;
  }
  function _e(z, V, t, B, M, Y, U) {
    var d;
    const A = `${String(z || "")} ${String(V || "")} ${Y || ""}`.trim(), O = M ? `${M.rawName || ""} ${M.name || ""} ${M.desc || ""}`.trim() : "", W = `${A} ${O}`.trim(), b = U ?? J.composeEnvelope(), g = b.labelText || b.label || "扩展包";
    if (Array.isArray(b.semanticRules))
      for (const e of b.semanticRules) {
        const r = e;
        if ((d = r.re) != null && d.test(W))
          return {
            form: r.form || "斩击",
            elem: r.elem || "无",
            mech: r.mech ?? null,
            topology: r.topology || "attack",
            weaponKey: r.weaponKey || "blade_sword",
            weaponVariant: r.weaponVariant ?? null,
            customVfxId: r.customVfxId ?? null,
            trajectory: r.trajectory || "close_slash",
            material: ye(
              r.material || "steel",
              B,
              U
            ),
            cadence: r.cadence || "standard",
            toneKey: r.toneKey || "GOLD",
            explicitOrtho: !1,
            routeTier: `T0·${g}`
          };
      }
    const K = Zi(A);
    let D = K.elem;
    if (!D) {
      for (const e of ll)
        if (e.re.test(A)) {
          D = e.elem;
          break;
        }
    }
    if (!D && O) {
      for (const e of ll)
        if (e.re.test(O)) {
          D = e.elem;
          break;
        }
    }
    const F = D || "无";
    let j = K.form, T = "attack", N = K.explicit ? `T0.5·正交[${[K.form, K.elem, K.mech].filter(Boolean).join("/")}]` : "";
    if (!j && M && M.mode === "self_apply" && (j = /护盾|护罩|屏障|铁壁|防爆/.test(W) ? "护盾" : "治疗", T = "support", N = "T1·自用补给"), !j) {
      for (const e of mn)
        if (e.re.test(A)) {
          j = e.form, T = e.topology, N || (N = "T1·招式语义");
          break;
        }
    }
    let v = te(j, A, B) || te(j, W, B);
    if (!j && v) {
      const e = ai[v];
      e && (j = e.form, N || (N = `T2·武器(${e.label})`));
    }
    if (!j) {
      const e = B === "fantasy" ? ["blade_sword", "pierce_spear", "shot_bow", "shot_staff", "blunt_hammer"] : ["blade_sword", "pierce_spear", "shot_bow", "shot_firearm", "blunt_fist"], r = e[k.hash32(t || A || "x") % e.length] ?? "blade_sword";
      v = r, j = (ai[r] ?? Oi).form, N = "T3·域兜底";
    }
    v || (v = te(j, W, B) || "blade_sword");
    const E = ai[v] ?? Oi;
    j === "护盾" || j === "治疗" ? T = "support" : j === "控制" && (T = "status_control");
    const $ = yn[F] ?? Sl, _ = F !== "无" ? $[B] : E.material;
    let p = E.trajectory, n = F !== "无" && $.toneKey ? $.toneKey : E.toneKey;
    return B === "realistic" && (F === "冰" || F === "雷" || F === "光" || F === "暗" || F === "精神") && (n = E.toneKey), T === "attack" && (/高空|俯砸|跃砸|天坠|陨落|陨石|炮击|轰炸|天降/.test(A) ? p = "sky_drop" : B === "fantasy" && F === "雷" && (v === "shot_staff" || v === "barrage_spell" || /雷|闪电|电弧/.test(A)) ? p = "chain_zigzag" : B === "fantasy" && F === "火" && j === "弹幕" && v === "barrage_spell" && (p = "sky_drop")), {
      form: j,
      elem: F,
      mech: K.mech,
      explicitOrtho: K.explicit,
      topology: T,
      weaponKey: v,
      weaponLabel: E.label,
      trajectory: p,
      material: ye(_, B, U),
      cadence: E.cadence,
      toneKey: n,
      routeTier: N || `T1·${E.label}`
    };
  }
  function ge(z, V, t = {}) {
    const B = String(V || "");
    let M = t.sizeClass || "standard";
    t.sizeClass || (z === "boss" || /巨型|重型|首领|统帅|巨龙|巨兽|霸主|巨像|BOSS/i.test(B) ? M = "colossal" : /小型|微型|斥候|侦察犬|幼/.test(B) && (M = "compact"));
    let Y = t.altitude || "ground";
    return !t.altitude && /空中|飞行|浮空|悬浮|飞龙|狮鹫|鹰|翼|幽灵/.test(B) && (Y = "airborne"), { sizeClass: M, altitude: Y };
  }
  function S(z, V, t, B) {
    return B === "ordered" || B === "scattered" ? B : z === "beast" || /兽潮|兽群|虫群|狼群|犬群|暴徒|帮派|杂兵|匪群|散兵|哥布林群/.test(t) ? "scattered" : /小队|民兵|亲卫|骑兵|突击队|警卫|卫队|联队|方阵|军阵|步兵|列阵|骑士团/.test(t) || V ? "ordered" : "scattered";
  }
  function be(z, V, t, B = {}) {
    var I;
    const M = String(V || "").trim(), Y = !!B.isHero, U = String(B.roleEntry || ""), A = M.match(/数量\s*[:：]\s*(\d+)\s*\/\s*(\d+)/), O = A ? $e(A[1], 1) : B.countCur || 1, W = A ? $e(A[2], 1) : B.countMax || 1, b = !!B.isSwarm || W >= 3 || /群|集群|编队|小队|亲卫|民兵|潮|方阵|骑士团/.test(z), g = M.match(/HP\s*[:：]\s*(-?\d+)\s*\/\s*(\d+)/i), K = g ? Math.max(1, $e(g[2], 40)) : Math.max(1, $e(B.fallbackMaxHp, 40)), D = g ? k.clamp($e(g[1], K), 0, K) : k.clamp($e(B.fallbackHp, K), 0, K), F = M.match(/AC\s*[:：]?\s*(\d+)/i) || U.match(/AC\s*[:：]?\s*(\d+)/i), j = M.match(/(?:异常\s*)?DC\s*[:：]?\s*(\d+)/i) || U.match(/DC\s*[:：]?\s*(\d+)/i), T = M.match(/状态\s*[:：]\s*([^|｜]+)/), N = M.match(/动作\s*[:：]\s*([^|｜]+)/), v = N != null && N[1] ? N[1].trim() : "", E = Zl(T != null && T[1] ? T[1] : B.fallbackTag || ""), $ = M.match(/护盾\s*[:：]?\s*(\d+)/), _ = M.match(/(?:载具|外甲|耐久)\s*[:：]?\s*(\d+)/), p = $e(Y ? B.heroShield : $ ? $[1] : B.fallbackShield, 0), n = $e(Y ? B.heroVehicle : _ ? _[1] : B.fallbackVehicle, 0), d = `${z} ${M}`, e = /倒地|濒死/.test(d), r = !!U, m = /造物|召唤|蒸汽|发条|齿轮|炮台|机关|器械|魔像|骷髅|史莱姆|兽群|狼群|犬群|虫群|哥布林/.test(
      d
    ), h = t === "ally" && b && !m && /小队|民兵|亲卫|骑兵|突击队|警卫|佣兵|联队|卫队|方阵|骑士团/.test(d), f = Y || t === "ally" && (r || e || h) || t === "ally" && !B.hasRolesRoot && !m && !b && B.isSentient !== !1, u = `${z} ${M} ${U} ${B.weaponText || ""} ${B.armorText || ""}`, a = yi(u, n > 0), { sizeClass: l, altitude: s } = ge(a, u, B), c = b ? S(a, f, u, B.stackStyle || B.swarmProfile) : null, i = Di(u);
    let G = F ? $e(F[1], 12) : $e(B.fallbackAc, 0);
    G || (G = a === "armored" || a === "mech" || a === "boss" ? 16 : 13);
    const H = $e(j ? j[1] : B.fallbackDc, 11);
    let L = {
      id: B.id || `${t}_${z}`,
      name: z,
      side: t,
      isHero: Y,
      isSentient: f,
      zeroHpBehavior: f ? "downed" : "disintegrate",
      isSwarm: b,
      stackStyle: c,
      stackStyleLabel: c ? Ci[c] : "",
      countCur: O,
      countMax: b ? k.clamp(Math.max(3, W), 3, 5) : W,
      swarmState: E.swarmState,
      hp: D,
      maxHp: K,
      hpPct: Math.round(D / K * 100),
      shield: p,
      vehicle: n,
      ac: G,
      dc: H,
      archetype: a,
      sizeClass: b ? "standard" : l,
      altitude: s,
      qualityTier: i.tier,
      statuses: E.tags,
      actionPipe: v,
      weaponText: B.weaponText || "",
      armorText: B.armorText || "",
      roleText: U,
      hasDebuff: !!B.hasDebuff || E.tags.some((Q) => Q.kind === "dot" || Q.kind === "cc" || Q.kind === "debuff"),
      baselineLow: !!B.baselineLow || D > 0 && D / K <= 0.3,
      seed: k.hash32(`${B.seedSalt || 1}|${t}|${z}`)
    };
    const P = (I = R == null ? void 0 : R.resolveUnitVisual) == null ? void 0 : I.call(R, L, u);
    return P && k.isObj(P) && (L = { ...L, ...P }), L;
  }
  function Ae(z) {
    const t = String(z || "").replace(/<\/?fight>/gi, "").trim().split(/\r?\n/).map((Y) => Y.trim()).filter(Boolean), B = { type: "combat", round: "R01", init: "", actions: [], statuses: [], rawLines: t }, M = (Y, U) => {
      const A = Y.split(/[|｜]/).map((O) => O.trim()).filter(Boolean);
      for (const O of A) {
        const W = O.match(
          /^(.+?)\s+HP\s*[:：]?\s*(-?\d+)\s*\/\s*(\d+)(?:\s*[[【(（]([^\]】)）]+)[\]】)）])?/i
        );
        W != null && W[1] && B.statuses.push({
          side: U,
          actorName: W[1].trim(),
          hp: $e(W[2], 0),
          maxHp: Math.max(1, $e(W[3], 1)),
          tag: (W[4] || "").trim()
        });
      }
    };
    for (const Y of t) {
      const U = Y.match(/^(我方状态|敌方状态)\s*[:：]\s*(.+)$/);
      if (U != null && U[2]) {
        M(U[2].trim(), U[1] === "我方状态" ? "ally" : "foe");
        continue;
      }
      const A = Y.split(/[|｜]/).map((b) => b.trim()).filter(Boolean), O = {};
      for (const b of A) {
        const g = b.search(/[:：]/);
        g > 0 && (O[b.slice(0, g).trim()] = b.slice(g + 1).trim());
      }
      if (O.类型) {
        B.type = /战斗/.test(O.类型) ? "combat" : "check", O.回合 && (B.round = O.回合), O.先攻 && (B.init = O.先攻);
        continue;
      }
      const W = Object.keys(O).find(
        (b) => /我方动作|主角动作|友方动作|敌方反击|敌方动作|状态结算|持续结算|场地触发|行动/.test(b)
      );
      if (W) {
        const b = /敌方/.test(W), g = /友方/.test(W), K = /状态结算|持续结算/.test(W), D = O[W] || "";
        B.actions.push({
          side: b ? "foe" : "ally",
          isCompanion: g,
          isDotTick: K,
          actorName: "",
          move: D,
          roll: O.检定 || O.公式 || (K ? "持续结算" : ""),
          result: O.结果 || (K ? "持续结算" : ""),
          dmg: O.伤害 || O.效果 || O.恢复 || "0"
        });
      }
    }
    return B;
  }
  function Ie(z, V) {
    return z != null && z.isSwarm ? V <= 0 ? 0 : Math.max(1, Math.ceil(V / Math.max(1, z.maxHp) * Math.max(3, z.countMax))) : V > 0 ? 1 : 0;
  }
  function Te(z = {}) {
    var Ne;
    const V = z.rawFightText ? Ae(z.rawFightText) : k.isObj(z.parsed) ? z.parsed : {}, t = z.scene ?? {}, B = k.isObj(z.statData) ? z.statData : {}, M = k.isObj(B.环境) ? B.环境 : {}, Y = k.isObj(B.主角) ? B.主角 : {}, U = k.isObj(B.状态Buff) ? B.状态Buff : {}, A = k.isObj(B.战斗) ? B.战斗 : {}, O = k.isObj(B.角色) ? B.角色 : {}, W = k.isObj(B.技能) ? B.技能 : {}, b = k.isObj(z.prevStat) ? z.prevStat : null, g = b && k.isObj(b.角色) ? b.角色 : {}, K = Array.isArray(V.actions) ? V.actions : [], D = Array.isArray(t.beats) ? t.beats : [], F = k.isObj(A.敌方) ? A.敌方 : {}, j = k.isObj(A.友方) ? A.友方 : {}, T = [
      String(M.地点 || t.loc || ""),
      String(Y.职业与等级 || ""),
      String(Y.当前武器 || ""),
      String(Y.当前防具 || ""),
      Object.keys(U).join(" "),
      Object.keys(W).join(" "),
      Object.keys(F).join(" "),
      Object.keys(j).join(" "),
      z.rawFightText || "",
      K.map((ne) => `${ne.move || ""} ${ne.result || ""}`).join(" "),
      D.map((ne) => ne.move || "").join(" "),
      (t.actors || []).map((ne) => `${ne.name || ""} ${ne.tag || ""}`).join(" ")
    ].join(" "), N = Array.isArray(t.activeWorldPacks) && t.activeWorldPacks.length > 0 ? t.activeWorldPacks : t.worldDomain && t.worldDomain !== "auto" ? [t.worldDomain] : J.getEnabledPackIds(), v = J.getEnabledPacks(N), E = v.map((ne) => ne.id), $ = v.map((ne) => ne.label || ne.id), _ = $.join(" + ") || "纯写实", n = {
      ...J.composeEnvelope(N),
      labelText: _
    }, d = q(T), e = n.hasFantasy ? "fantasy" : "realistic", r = {
      ...d,
      worldDomain: e,
      worldDomainLabel: _,
      domainSubTone: E.length > 1 ? "multi_pack" : d.domainSubTone,
      domainSubToneLabel: E.length > 1 ? "多世界拼装" : d.domainSubToneLabel,
      activeWorldPacks: E,
      worldPackLabels: $
    }, m = se(
      V.round || A.回合 || t.round || "R01",
      V.init || V.initiativeRaw || A.回合 || ""
    ), h = mi(U), f = String(M.地点 || t.loc || "").trim(), u = (t.seed ?? 0) >>> 0 || k.hash32(`${m.roundTag}|${f}|${K.length || 1}`), a = (t.geneSeed ?? 0) >>> 0 || u, l = (t.recipeSalt ?? 0) >>> 0, s = !!t.chaosMix, c = k.isObj(t.recipeLock) ? t.recipeLock : {}, i = Array.isArray(V.statuses) ? V.statuses : [], G = i.filter((ne) => ne.side === "ally"), H = i.filter((ne) => ne.side === "foe"), L = Array.isArray(t.actors) ? t.actors : [], P = [], I = [], Q = /* @__PURE__ */ new Set(), oe = /* @__PURE__ */ new Set(), x = Object.keys(Y).length > 0 || Object.keys(F).length > 0 || Object.keys(j).length > 0;
    if (L.length > 0 && !z.rawFightText && !x)
      for (const ne of L) {
        const Me = (ne.side === "ally" ? G : H).find(
          (we) => ne.name && (we.actorName || we.name) === ne.name
        ) || (ne.id === "hero" ? G[0] ?? null : null), ke = be(
          ne.name || (Me == null ? void 0 : Me.actorName) || (Me == null ? void 0 : Me.name) || (ne.side === "ally" ? "主角" : "敌影"),
          "",
          ne.side,
          {
            id: ne.id,
            isHero: ne.id === "hero",
            isSwarm: ne.isSwarm || ne.sprite === "swarm",
            swarmProfile: ne.swarmProfile,
            isSentient: ne.isSentient,
            sizeClass: ne.sizeClass,
            altitude: ne.altitude,
            countCur: ne.countCur,
            countMax: ne.countMax,
            fallbackHp: ne.hp ?? (Me == null ? void 0 : Me.hp) ?? Math.round((ne.maxHp || (Me == null ? void 0 : Me.maxHp) || 40) * ((ne.hpPct ?? 100) / 100)),
            fallbackMaxHp: ne.maxHp || (Me == null ? void 0 : Me.maxHp) || 40,
            fallbackAc: ne.ac,
            fallbackTag: ne.tag || (Me == null ? void 0 : Me.tag) || "",
            heroShield: ne.shield || 0,
            fallbackShield: ne.shield || 0,
            heroVehicle: ne.vehicle || 0,
            fallbackVehicle: ne.vehicle || 0,
            weaponText: ne.id === "hero" ? z.heroWeapon || ne.weapon || "" : ne.weapon || "",
            seedSalt: a
          }
        );
        ne.side === "ally" && P.length < 3 ? P.push(ke) : ne.side === "foe" && I.length < 3 && I.push(ke);
      }
    else {
      const ne = G[0], Me = String(
        Y.姓名 || (ne == null ? void 0 : ne.actorName) || (ne == null ? void 0 : ne.name) || "主角"
      ).trim();
      Q.add(Me), Q.add("主角");
      const ke = Object.entries(Y).some(([Ke, Ge]) => {
        if (!/底线/.test(Ke)) return !1;
        const Fe = String(Ge ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
        return Fe ? $e(Fe[1], 1) / Math.max(1, $e(Fe[2], 1)) <= 0.3 : !1;
      }), we = h.debuffs.map((Ke) => Ke.dotPerTurn > 0 ? `${Ke.name}-${Ke.dotPerTurn}/轮` : Ke.name).join("·"), Pe = [(ne == null ? void 0 : ne.tag) || "", we].filter(Boolean).join("·");
      P.push(
        be(Me, "", "ally", {
          id: "hero",
          isHero: !0,
          fallbackHp: Y.生命值 ?? (ne == null ? void 0 : ne.hp) ?? 24,
          fallbackMaxHp: Y.最大生命值 ?? (ne == null ? void 0 : ne.maxHp) ?? 24,
          fallbackAc: $e(Y.护甲等级AC, 13) + h.acBonus,
          fallbackDc: $e(Y.异常DC, 12) + h.dcBonus,
          fallbackTag: Pe,
          heroShield: h.shieldPoints,
          heroVehicle: h.vehiclePoints,
          weaponText: String(Y.当前武器 || ""),
          armorText: String(Y.当前防具 || ""),
          roleEntry: String(Y.职业与等级 || ""),
          hasDebuff: h.debuffs.length > 0,
          baselineLow: ke,
          seedSalt: a
        })
      );
      for (const [Ke, Ge] of Object.entries(j))
        P.length >= 3 || Q.has(Ke) || (Q.add(Ke), P.push(
          be(Ke, Ge, "ally", {
            id: `ally_${P.length}`,
            roleEntry: String(O[Ke] ?? g[Ke] ?? ""),
            hasRolesRoot: Object.keys(O).length + Object.keys(g).length > 0,
            seedSalt: a
          })
        ));
      for (const Ke of G.slice(1)) {
        const Ge = Ke.actorName || Ke.name || "";
        !Ge || P.length >= 3 || Q.has(Ge) || (Q.add(Ge), P.push(
          be(Ge, "", "ally", {
            id: `ally_${P.length}`,
            fallbackHp: Ke.hp,
            fallbackMaxHp: Ke.maxHp,
            fallbackTag: Ke.tag,
            roleEntry: String(O[Ge] ?? g[Ge] ?? ""),
            seedSalt: a
          })
        ));
      }
      for (const [Ke, Ge] of Object.entries(F))
        I.length >= 3 || oe.has(Ke) || (oe.add(Ke), I.push(
          be(Ke, Ge, "foe", {
            id: `foe_${I.length}`,
            roleEntry: String(O[Ke] ?? ""),
            seedSalt: a
          })
        ));
      for (const Ke of H) {
        const Ge = Ke.actorName || Ke.name || "";
        !Ge || I.length >= 3 || oe.has(Ge) || (oe.add(Ge), I.push(
          be(Ge, "", "foe", {
            id: `foe_${I.length}`,
            fallbackHp: Ke.hp,
            fallbackMaxHp: Ke.maxHp,
            fallbackTag: Ke.tag,
            roleEntry: String(O[Ge] ?? ""),
            seedSalt: a
          })
        ));
      }
    }
    P.length || P.push(
      be("主角", "", "ally", { id: "hero", isHero: !0, seedSalt: a })
    ), I.length || I.push(be("敌影", "", "foe", { id: "foe_0", seedSalt: a }));
    const C = Math.max(K.length, D.length, 1), ee = t.allowUnboundedBeats ? C : Math.min(6, C), de = (ne, Me, ke = -1) => {
      for (let we = 0; we < ne.length; we++) {
        if (we === ke) continue;
        const Pe = ne[we], Ke = (Pe == null ? void 0 : Pe.name) ?? "";
        if (Ke && Ke.length >= 2 && Me.includes(Ke)) return we;
      }
      return -1;
    }, le = P.map((ne) => ne.hp), ae = P.map((ne) => ne.shield), ue = P.map((ne) => ne.vehicle), re = I.map((ne) => ne.hp), w = I.map((ne) => ne.shield), Z = I.map((ne) => ne.vehicle), Re = P.map(() => !1), Le = I.map(() => !1);
    if (b && !z.rawFightText) {
      const ne = k.isObj(b.主角) ? b.主角 : {}, Me = mi(b.状态Buff), ke = k.isObj(b.战斗) ? b.战斗 : {}, we = k.isObj(ke.友方) ? ke.友方 : {}, Pe = k.isObj(ke.敌方) ? ke.敌方 : {};
      P.forEach((Ke, Ge) => {
        if (Ke.isHero && typeof ne.生命值 == "number")
          le[Ge] = k.clamp($e(ne.生命值, Ke.hp), 0, Ke.maxHp), ae[Ge] = Me.shieldPoints, ue[Ge] = Me.vehiclePoints, Re[Ge] = !0;
        else if (we[Ke.name] !== void 0) {
          const Fe = be(Ke.name, we[Ke.name], "ally", {
            fallbackHp: Ke.hp,
            fallbackMaxHp: Ke.maxHp
          });
          le[Ge] = Fe.hp, ae[Ge] = Fe.shield, ue[Ge] = Fe.vehicle, Re[Ge] = !0;
        }
      }), I.forEach((Ke, Ge) => {
        if (Pe[Ke.name] !== void 0) {
          const Fe = be(Ke.name, Pe[Ke.name], "foe", {
            fallbackHp: Ke.hp,
            fallbackMaxHp: Ke.maxHp
          });
          re[Ge] = Fe.hp, w[Ge] = Fe.shield, Z[Ge] = Fe.vehicle, Le[Ge] = !0;
        }
      });
    }
    if (!!(z.rawFightText || x || i.length > 0) && K.length > 0)
      for (let ne = ee - 1; ne >= 0; ne--) {
        const Me = K[ne] ?? {}, ke = hi(Me.roll || Me.formula, Me.result), we = ki(Me.dmg ?? Me.dmgRaw);
        if (we.total <= 0) continue;
        let Pe = String(Me.move || "").trim(), Ke = String(Me.actorName || "").trim();
        if (!Ke && /[·•]/.test(Pe)) {
          const je = Pe.split(/[·•]/), Be = (je[0] ?? "").trim(), He = Me.side === "foe" ? I : P;
          (de(He, Be) >= 0 || Me.isCompanion || Me.side === "foe" && I.length > 1) && (Ke = Be, Pe = je.slice(1).join("·").trim() || Pe);
        }
        const Ge = `${Ke} ${Pe} ${Me.result || ""}`, Fe = !!(Me.isDotTick || /持续结算|DOT结算|灼烧结算|中毒结算|流血结算|\[[^\]]*DOT[^\]]*\]/i.test(Ge)), Ue = /护盾|护罩|屏障|结界|铁壁|架盾|援护/.test(Ge), Xe = !Fe && !Ue && (we.isPlusSign || /治疗|包扎|急救|圣愈|恢复/.test(Ge)), qe = !Fe && !Xe && /全体|群体|范围|横扫|震荡波|齐射|箭雨|手雷|燃烧瓶|爆破|AOE/i.test(Ge);
        if (Fe) {
          const je = Ke || Ge, Be = de(P, je), He = de(I, je);
          if (Be >= 0 && He < 0) {
            const Qe = P[Be];
            !Re[Be] && Qe && (le[Be] = Math.min(
              Qe.maxHp,
              (le[Be] ?? 0) + we.total
            ));
          } else if (He >= 0 && Be < 0) {
            const Qe = I[He];
            !Le[He] && Qe && (re[He] = Math.min(
              Qe.maxHp,
              (re[He] ?? 0) + we.total
            ));
          } else if (Me.side === "foe") {
            const Qe = P[0];
            !Re[0] && Qe && (le[0] = Math.min(Qe.maxHp, (le[0] ?? 0) + we.total));
          } else {
            const Qe = I[0];
            !Le[0] && Qe && (re[0] = Math.min(Qe.maxHp, (re[0] ?? 0) + we.total));
          }
        } else if (Xe) {
          const je = Me.side === "foe", Be = je ? I : P, He = je ? Le : Re, Qe = je ? re : le, Je = Math.max(0, de(Be, Ke || Ge)), xe = de(Be, `${Pe} ${Me.result || ""}`, Je), ze = xe >= 0 ? xe : Je, Ce = Qe[ze] ?? 0;
          !He[ze] && Ce > 0 && (Qe[ze] = Math.max(1, Ce - we.total));
        } else if (ke.outcome !== "miss" && ke.outcome !== "fumble" && !we.isPlusSign) {
          const je = String(Me.dmg ?? Me.dmgRaw ?? ""), Be = /敌方?自伤|敌反伤|敌受反噬/.test(je), He = /(?:我方?|主角)自伤/.test(je);
          if (Be ? !0 : He ? !1 : Me.side === "ally" && !we.isSelfReflect || Me.side === "foe" && we.isSelfReflect)
            if (qe)
              I.forEach((Je, xe) => {
                Le[xe] || (re[xe] = Math.min(Je.maxHp, (re[xe] ?? 0) + we.total));
              });
            else {
              const Je = Math.max(0, de(I, Ge)), xe = I[Je];
              !Le[Je] && xe && (re[Je] = Math.min(xe.maxHp, (re[Je] ?? 0) + we.total));
            }
          else if (qe)
            P.forEach((Je, xe) => {
              Re[xe] || (le[xe] = Math.min(Je.maxHp, (le[xe] ?? 0) + we.total));
            });
          else {
            const Je = Math.max(0, de(P, Ge)), xe = P[Je];
            !Re[Je] && xe && (le[Je] = Math.min(xe.maxHp, (le[Je] ?? 0) + we.total));
          }
        }
      }
    const X = [], me = [];
    for (let ne = 0; ne < ee; ne++) {
      const Me = K[ne] ?? {}, ke = D[ne] ?? {}, we = Me.side === "foe" || ke.side === "foe" ? "foe" : "ally", Pe = !!(Me.isCompanion || ke.isCompanion);
      let Ke = String(Me.move || ke.move || "攻击").trim(), Ge = String(Me.actorName || "").trim();
      if (!Ge && /[·•]/.test(Ke)) {
        const We = Ke.split(/[·•]/), ot = (We[0] ?? "").trim(), Mt = We.slice(1).join("·").trim(), Ct = de(we === "ally" ? P : I, ot) >= 0, Wt = k.isObj(B.器物志) ? B.器物志 : {}, pi = k.isObj(B.道具) ? B.道具 : {}, ei = !Ct && (Object.keys(Wt).some(
          (Kt) => Kt && (Kt === ot || Tt(Kt) === ot || ot.includes(Tt(Kt)))
        ) || Object.keys(pi).some(
          (Kt) => Kt && (Kt === ot || Tt(Kt) === ot || ot.includes(Tt(Kt)))
        ));
        (Ct || !ei && (Pe || we === "foe" && I.length > 1)) && (Ge = ot, Ke = Mt || Ke);
      }
      const Fe = Ke, Ue = Me.roll || Me.formula || "", Xe = Me.dmg ?? Me.dmgRaw, qe = `${Ge} ${Fe} ${Me.result || ""} ${Xe ?? ""}`, je = we === "ally" ? P : I, Be = we === "ally" ? I : P;
      let He = typeof ke.atkIdx == "number" ? k.clamp(ke.atkIdx, 0, je.length - 1) : 0;
      if (z.rawFightText || typeof ke.atkIdx != "number") {
        const We = de(je, Ge || qe);
        We >= 0 ? He = We : we === "ally" && Pe && P.length > 1 ? He = 1 + ne % (P.length - 1) : we === "foe" && (He = ne % I.length);
      }
      const Qe = je[He] ?? je[0] ?? P[0];
      if (!Qe) continue;
      const Je = hi(Ue, Me.result), xe = ki(Xe ?? ke.dmgNum), ze = ke.artifact !== void 0 ? ke.artifact : ie(
        Qe.isHero ? Y : null,
        B,
        Fe,
        !!(we === "ally" && Qe.isHero)
      ), Ce = Object.entries(W).find(
        ([We]) => We && (Fe.includes(We) || We.includes(Fe))
      ), St = [Ce ? String(Ce[1] ?? "") : "", Qe.actionPipe || "", Qe.weaponText || ""].filter(Boolean).join(" "), et = _e(
        Fe,
        Me.result || "",
        `${Fe}|${Qe.name}`,
        e,
        ze,
        St,
        n
      ), Dt = !!(ke.isDotTick || Me.isDotTick || et.mech === "DOT" || /持续结算|DOT结算|灼烧结算|中毒结算|流血结算/.test(qe)), Ot = et.topology === "support" || xe.isPlusSign || /治疗|包扎|急救|圣愈|护盾|援护|恢复/.test(qe), At = !Ot && !Dt && !!(ke.isAoe || et.mech === "AOE" || /全体|群体|范围|横扫|震荡波|齐射|箭雨|手雷|燃烧瓶|爆破|AOE/i.test(qe)), Qt = !Ot && !Dt && !At && !!(ke.isMultiHit || et.mech === "连击" || /连斩|连击|连射|三连|双连|乱舞|多段|速射/.test(qe));
      let gt = we === "ally" ? "foe" : "ally", pt = Be, tt = typeof ke.defIdx == "number" ? k.clamp(ke.defIdx, 0, pt.length - 1) : -1, _t = "foe_single";
      if (Dt) {
        const We = Ge || qe, ot = de(P, We), Mt = de(I, We);
        ot >= 0 && Mt < 0 ? (gt = "ally", pt = P, tt = ot) : Mt >= 0 && ot < 0 ? (gt = "foe", pt = I, tt = Mt) : (gt = we === "ally" ? "foe" : "ally", pt = gt === "foe" ? I : P, tt < 0 && (tt = 0)), _t = "foe_single";
      } else if (Ot) {
        gt = we, pt = je;
        const We = typeof ke.assistIdx == "number" ? k.clamp(ke.assistIdx, 0, je.length - 1) : de(je, `${Fe} ${Me.result || ""}`, He);
        We >= 0 && We !== He ? (tt = We, _t = "ally_assist") : (tt = He, _t = "self");
      } else if (xe.isSelfReflect) {
        const We = String(Xe ?? ""), ot = /敌方?自伤|敌反伤|敌受反噬/.test(We), Mt = /(?:我方?|主角)自伤/.test(We);
        if (gt = ot ? "foe" : Mt ? "ally" : we, pt = gt === "foe" ? I : P, gt === we)
          tt = He;
        else if (tt < 0 && (tt = de(pt, qe)), tt < 0) {
          const Ft = pt.findIndex(
            (Ct, Wt) => (gt === "foe" ? re[Wt] ?? 0 : le[Wt] ?? 0) > 0
          );
          tt = Math.max(Ft, 0);
        }
        _t = "foe_single";
      } else {
        if (tt < 0 && (tt = de(pt, qe)), tt < 0 && Je.vsType === "AC" && Je.targetVal !== null) {
          const We = pt.findIndex(
            (ot, Mt) => ot.ac === Je.targetVal && (gt === "foe" ? re[Mt] ?? 0 : le[Mt] ?? 0) > 0
          );
          We >= 0 && (tt = We);
        }
        if (tt < 0) {
          const We = pt.findIndex(
            (ot, Mt) => (gt === "foe" ? re[Mt] ?? 0 : le[Mt] ?? 0) > 0
          );
          tt = Math.max(We, 0);
        }
        ke.actionTopology === "status_control" ? _t = "status_control" : ze != null && ze.fieldHazard ? _t = "field_deploy" : et.topology === "status_control" && xe.total === 0 || /眩晕|束缚|缴械|破甲|嘲讽|威慑|定身|封锁/.test(`${Fe} ${Me.result || ""}`) && xe.total === 0 ? _t = "status_control" : At ? _t = "foe_aoe" : _t = "foe_single";
      }
      const It = pt[tt] ?? pt[0] ?? I[0];
      if (!It) continue;
      const ii = Je.vsType === "AC" && Je.targetVal !== null ? Je.targetVal : It.ac, Bt = Ue || Me.result ? Je.outcome : ke.outcome || "hit", yt = _t === "self", jt = _t === "ally_assist", $t = _t === "status_control", li = $t ? ((Ne = `${Fe} ${Me.result || ""}`.match(
        /眩晕|束缚|缴械|破甲|嘲讽|威慑|定身|压制|封锁|驱散/
      )) == null ? void 0 : Ne[0]) ?? "控制" : "", Pt = typeof ke.dmgNum == "number" ? Math.max(0, ke.dmgNum) : xe.total, Vt = !!(ke.trueDmg || et.mech === "穿盾真伤" || /穿盾真伤|穿盾|真伤|无视护盾/.test(qe)), zt = Qt ? ke.hitCount || 3 : 1, vt = _t === "foe_aoe" ? pt.map((We, ot) => ot).filter(
        (We) => (gt === "foe" ? re[We] ?? 0 : le[We] ?? 0) > 0 || We === tt
      ) : [tt], ni = {
        allyHp: [...le],
        allySh: [...ae],
        allyVh: [...ue],
        foeHp: [...re],
        foeSh: [...w],
        foeVh: [...Z]
      }, Se = gt === "foe" ? re : le, Ye = gt === "foe" ? w : ae, ve = gt === "foe" ? Z : ue, it = Ie(It, Se[tt] ?? 0), Ve = me.map((We) => ({ ...We }));
      let lt = null;
      ze != null && ze.fieldHazard && Bt !== "fumble" && (lt = { ...ze.fieldHazard, targetSide: gt, targetIdx: tt, bornBeat: ne }, me.push(lt));
      const ft = me.map((We) => ({ ...We }));
      let at = null, Ze = "normal", mt = 0, ht = !1, dt = 0, wt = !1, kt = 0, st = !1;
      const ut = [];
      if (yt || jt) {
        const We = et.form === "护盾" || /护盾|护罩|屏障|结界|铁壁|架盾|援护/.test(qe);
        Ze = We ? "support_shield" : "support_heal", We ? Ye[tt] = Math.min(36, (Ye[tt] ?? 0) + Math.max(4, Pt)) : Se[tt] = Math.min(It.maxHp, (Se[tt] ?? 0) + Math.max(2, Pt));
      } else if (Bt === "miss" || Bt === "fumble")
        ke.missKind ? (at = ke.missKind, Ze = ke.missKind) : Bt === "fumble" ? (at = "fumble", Ze = "fumble") : Je.vsType === "DC" ? (at = "resist", Ze = "resist") : /格挡|招架|弹开|抵挡|偏斜|BLOCK|DEFLECT|PARRY/i.test(Me.result || "") ? (at = "deflect", Ze = "deflect") : /闪避|躲避|躲开|DODGE|EVADE/i.test(Me.result || "") ? (at = "dodge", Ze = "dodge") : ii >= 15 || Je.margin !== null && Je.margin >= -3 ? (at = "deflect", Ze = "deflect") : (at = "dodge", Ze = "dodge");
      else if ($t)
        Ze = "status_apply";
      else if (et.form === "异变" && Pt === 0)
        Ze = "warp_apply";
      else {
        for (const We of vt) {
          let ot = Pt;
          if (Vt || Dt)
            We === tt && Vt && (Ze = "true_dmg");
          else {
            const ei = Ye[We] ?? 0;
            if (ei > 0 && ot > 0) {
              const Kt = Math.min(ei, ot);
              Ye[We] = ei - Kt, ot -= Kt, We === tt && (mt = Kt, Ye[We] === 0 && (ht = !0));
            }
            const si = ve[We] ?? 0;
            if (si > 0 && ot > 0) {
              const Kt = Math.min(si, ot);
              ve[We] = si - Kt, ot -= Kt, We === tt && (dt = Kt, ve[We] === 0 && (wt = !0));
            }
          }
          const Mt = Se[We] ?? 0, Ft = pt[We], Ct = !ke.lethal && (x || i.length > 0) && Ft && Ft.hp > 0 ? 1 : 0, Wt = ke.lethal && We === tt ? 0 : Math.max(Ct, Mt - ot), pi = Math.max(0, Mt - Wt);
          Se[We] = Wt, We === tt && (kt = pi), Mt > 0 && Wt === 0 && (st = !0, ut.push(We));
        }
        !Vt && !Dt ? mt > 0 && dt === 0 && kt === 0 && !ht ? Ze = "shield_absorb" : wt ? Ze = "vehicle_break" : ht ? Ze = "shield_break" : dt > 0 && kt === 0 && (Ze = "vehicle_absorb") : Dt && (Ze = "dot_tick");
      }
      const bt = Ie(It, Se[tt] ?? 0), rt = It.isSwarm && !yt && !jt && !$t && Bt !== "miss" && Bt !== "fumble" ? Math.max(0, it - bt) : 0, Gt = {
        allyHp: [...le],
        allySh: [...ae],
        allyVh: [...ue],
        foeHp: [...re],
        foeSh: [...w],
        foeVh: [...Z]
      }, Zt = [];
      if (Qt && Pt > 0) {
        const We = Math.max(1, Math.floor(Pt / zt));
        let ot = Pt;
        for (let Mt = 0; Mt < zt; Mt++) {
          const Ft = Mt === zt - 1 ? Math.max(1, ot) : We;
          ot -= Ft, Zt.push(Ft);
        }
      }
      const Ut = Math.max(1, It.maxHp), Yt = k.clamp(Pt / Ut, 0, 1.5);
      let Xt = typeof ke.intensityOverride == "number" ? ke.intensityOverride : 1;
      typeof ke.intensityOverride != "number" && (Bt === "miss" || Bt === "fumble" ? Xt = 0 : Dt || $t || Ze === "warp_apply" ? Xt = 1 : yt || jt ? Xt = Yt >= 0.3 ? 2 : 1 : st || Yt >= 0.55 ? Xt = 3 : Bt === "crit" || Yt >= 0.3 || ht || wt || rt >= 2 ? Xt = 2 : Yt >= 0.12 ? Xt = 1 : Xt = 0);
      const $i = et.mech || (Vt ? "穿盾真伤" : Dt ? "DOT" : At ? "AOE" : Qt ? "连击" : "单体"), _l = {
        form: et.form,
        elem: et.elem,
        mech: $i,
        explicit: et.explicitOrtho,
        rawTag: `[${et.form}/${et.elem}/${$i}]`
      }, bi = Fe.match(/(?:MP|魔力|精力)\s*[-－]\s*(\d+)|耗蓝\s*(\d+)/i), Vi = bi ? $e(bi[1] || bi[2], 0) : 0, wl = Object.keys(W).find(
        (We) => We && Fe.includes(Tt(We))
      ), Kl = Vi > 0 || !!wl || /主动技|奥义|战技|法术/.test(Fe), Yi = (u ^ Math.imul(ne + 1, 2654435761) ^ Math.imul(l, 2246822519)) >>> 0, El = ze ? `${ze.rawName || ""} ${ze.name || ""} ${ze.desc || ""}` : "", kl = `${Fe} ${Me.result || ""} ${St} ${El}`, Xi = ke.weaponVariant || et.weaponVariant || "", qt = Xi ? fe(Xi) : null, oi = qt ? {
        id: qt.id,
        label: qt.label,
        explicit: !0,
        isCustom: !!qt.isCustom,
        customVariant: qt.customVariant || null
      } : ce(et.weaponKey, kl, e, Yi), Fi = k.clamp(Math.round(Xt), 0, di.length - 1), Ll = di[Fi] ?? Mn;
      X.push({
        bIdx: ne,
        side: we,
        targetSide: gt,
        atkIdx: He,
        defIdx: tt,
        targetIdxs: vt,
        killedIdxs: ut,
        actionTopology: _t,
        isSelf: yt,
        isAssist: jt,
        isControl: $t,
        controlLabel: li,
        mpCost: Vi,
        isActiveSkill: Kl,
        isCompanion: Pe,
        actorName: Ge || Qe.name,
        atkName: Ge || Qe.name,
        defName: It.name,
        move: Fe,
        roll: Je,
        rollTotal: Je.total,
        outcome: Bt,
        missKind: at,
        defenseEvent: Ze,
        orthoTags: _l,
        routeTier: et.routeTier,
        weaponKey: qt ? qt.weaponKey : et.weaponKey,
        weaponLabel: et.weaponLabel,
        weaponVariant: oi.id,
        weaponVariantLabel: oi.label,
        weaponVariantExplicit: oi.explicit,
        customWeaponVariant: oi.customVariant || null,
        vfxType: ke.trajectory || et.trajectory,
        baseTrajectory: ke.trajectory || et.trajectory,
        baseMaterial: ke.material || et.material,
        baseCadence: ke.cadence || et.cadence,
        toneKey: ke.toneOverride || ke.toneKey || et.toneKey,
        isAoe: _t === "foe_aoe",
        isMultiHit: Qt,
        hitCount: zt,
        multiParts: Zt,
        isSubEntityVolley: !!(ze != null && ze.subEntities),
        isDotTick: Dt,
        artifact: ze,
        swarmLoss: rt,
        spawnedHazard: lt,
        hazardsBefore: Ve,
        hazardsAfter: ft,
        dmg: Pt,
        dmgParts: xe.parts,
        dmgRatio: Yt,
        hpDmg: kt,
        shieldAbsorb: mt,
        shieldBroken: ht,
        vehicleAbsorb: dt,
        vehicleBroken: wt,
        fullAbsorb: Ze === "shield_absorb" || Ze === "vehicle_absorb",
        trueDmg: Vt,
        killed: st,
        zeroHpBehavior: st ? It.zeroHpBehavior : null,
        targetAc: ii,
        intensityTier: Fi,
        intensity: Ll,
        pre: ni,
        post: Gt,
        beatSeed: Yi
      });
    }
    const Ee = String(M.地点 || t.loc || "").trim(), De = String(
      M.地点简记 || M.场景简记 || t.locSummary || ""
    ).trim(), pe = String(M.时间 || t.time || "").trim(), Oe = Pi(Ee, De, pe, t);
    return {
      context: {
        floorId: typeof z.floorId == "number" ? z.floorId : -1,
        kind: "combat",
        seed: u,
        geneSeed: a,
        loc: Ee,
        locSummary: De,
        time: pe,
        indoor: Oe.indoor,
        activeWorldPacks: E,
        worldPackLabels: $,
        worldDomain: e,
        worldDomainLabel: r.worldDomainLabel,
        domainSubTone: r.domainSubTone,
        domainSubToneLabel: r.domainSubToneLabel,
        domainConfidence: r.confidence,
        domainInfo: r,
        adapterId: E.join("+"),
        adapterLabel: _,
        propStyle: Oe.propStyle,
        biome: Oe.biome,
        weather: Oe.weather,
        atmo: Oe.atmo,
        round: m,
        initiativeSide: m.initiativeSide
      },
      roster: { allies: P, foes: I },
      timeline: {
        events: X,
        beatMs: X.length === 1 ? 1560 : 1480
      },
      delta: {
        beatCount: X.length,
        totalAllyDmg: X.filter((ne) => ne.side === "ally" && !ne.isSelf && !ne.isAssist).reduce((ne, Me) => ne + Me.dmg, 0),
        totalFoeDmg: X.filter((ne) => ne.side === "foe" && !ne.isSelf && !ne.isAssist).reduce((ne, Me) => ne + Me.dmg, 0),
        kills: X.filter((ne) => ne.killed).map((ne) => `${ne.defName}(B${ne.bIdx + 1})`),
        breaks: X.filter((ne) => ne.shieldBroken || ne.vehicleBroken).map((ne) => `${ne.defName}:${ne.vehicleBroken ? "爆甲" : "破盾"}`),
        hazardsDeployed: X.filter(
          (ne) => ne.spawnedHazard !== null
        ).map((ne) => `${ne.spawnedHazard.label}(B${ne.bIdx + 1})`)
      },
      control: {
        parserVersion: xi,
        seed: u,
        geneSeed: a,
        recipeSalt: l,
        chaosMix: s,
        recipeLock: c
      }
    };
  }
  return {
    PARSER_VER: xi,
    ORTHO_AXES: Ul,
    DOMAIN_LABELS: el,
    SUBTONE_LABELS: tl,
    WEAPON_ARCHETYPES: ai,
    WEAPON_VARIANTS: Ai,
    INTENSITY_PROFILES: di,
    ITEM_MODE_LABELS: vi,
    STACK_STYLE_LABELS: Ci,
    extractOrthoTags: Zi,
    detectWorldDomain: q,
    resolveWeaponArchetype: te,
    resolveWeaponVariant: ce,
    findWeaponVariantOwner: fe,
    parseRollFormula: hi,
    parseDamageBreakdown: ki,
    parseItemProfile: ie,
    resolveSemantics: _e,
    normalizeCombatScene: Te,
    parseRawFightBlock: Ae,
    calcLiveSwarmCount: Ie
  };
}
const ol = {
  ruins: { label: "古遗迹", weather: "dust" },
  forest: { label: "迷雾林", weather: "rain" },
  town: { label: "石砌镇", weather: "dust" },
  mountain: { label: "雪山脊", weather: "snow" },
  castle: { label: "黑曜堡", weather: "embers" }
}, Li = [
  "ruins",
  "forest",
  "town",
  "mountain",
  "castle"
], sl = {
  rain: "细雨",
  snow: "飞雪",
  embers: "余烬",
  fog: "薄雾",
  dust: "浮尘"
}, gn = {
  day: "昼",
  dusk: "暮",
  night: "夜",
  war: "烽"
}, al = ["day", "dusk", "night", "war"], Rt = {
  windup: {
    converge: "蓄势凝力",
    sky_rift: "高空压制",
    reticle_lock: "准星锁定",
    stance_brace: "沉身蓄架",
    pulse_charge: "弦力/魔压",
    aura_ring: "踏盘护势"
  },
  trajectory: {
    close_slash: "剑/斧弧斩",
    cross_slash: "刀·交叉快斩",
    linear_thrust: "长矛直刺",
    rapier_thrust: "细剑迅刺",
    point_burst: "拳·近身气爆",
    arrow_shot: "弓·羽箭射击",
    crossbow_bolt: "弩·重矢穿射",
    ballistic_scatter: "枪·实弹散射",
    arcane_bolt: "杖·元素魔弹",
    arrow_volley: "箭雨齐射",
    multi_beam: "法术齐射",
    arc_lob: "抛物投射",
    hammer_smash: "重锤弧砸",
    sky_drop: "高空俯砸",
    chain_zigzag: "折线电弧",
    tether_lash: "链锤·弧甩",
    shadow_rend: "暗影裂爪",
    wrap_shield: "立体护盾",
    support_beam: "治愈光环",
    status_seal: "控场锁定"
  },
  material: {
    steel: "冷铁锐光",
    kinetic_shock: "纯动能气浪",
    thermal_smoke: "火药爆破黑烟",
    thermal_flame: "西幻烈焰火舌",
    cryo_shard: "西幻冰霜晶刺",
    voltaic_arc: "西幻雷霆电弧",
    caustic_mist: "剧毒蚀雾",
    holy_light: "西幻圣辉",
    shadow_void: "西幻暗影"
  },
  cadence: {
    snap: "瞬发(0.22)",
    standard: "标准(0.40)",
    heavy_charge: "蓄力(0.58)",
    delayed_burst: "延迟(0.52)"
  },
  impact: {
    cross_star: "十字爆点",
    shock_ring: "震荡冲击环",
    flame_spire: "热能爆燃",
    prism_shatter: "棱面碎裂",
    arc_web: "电弧火花",
    toxic_bloom: "翻涌毒雾",
    shadow_rift: "暗影裂口",
    none: "无爆点"
  },
  aftermath: {
    sparks_chips: "火星碎甲",
    dust_debris: "扬尘碎石",
    embers_smoke: "余烬浓烟",
    crystal_shards: "飞散晶屑",
    acid_drip: "腐蚀滴落",
    shock_motes: "气浪微尘"
  },
  modifier: {
    std: "标准正击",
    double_echo: "二段余震",
    low_sweep: "贴地掠击",
    high_drop: "压迫俯冲"
  }
}, ui = {
  snap: { key: "snap", windEnd: 0.2, hitCut: 0.22, actDur: 0.36, label: "瞬发" },
  standard: { key: "standard", windEnd: 0.3, hitCut: 0.34, actDur: 0.42, label: "标准" },
  heavy_charge: { key: "heavy_charge", windEnd: 0.44, hitCut: 0.48, actDur: 0.36, label: "蓄力" },
  delayed_burst: { key: "delayed_burst", windEnd: 0.34, hitCut: 0.5, actDur: 0.38, label: "延迟" }
}, Rn = {
  key: "standard",
  windEnd: 0.3,
  hitCut: 0.34,
  actDur: 0.42,
  label: "标准"
}, bn = {
  close_slash: ["close_slash"],
  cross_slash: ["cross_slash"],
  linear_thrust: ["linear_thrust"],
  rapier_thrust: ["rapier_thrust"],
  point_burst: ["point_burst"],
  hammer_smash: ["hammer_smash"],
  arrow_shot: ["arrow_shot"],
  crossbow_bolt: ["crossbow_bolt"],
  ballistic_scatter: ["ballistic_scatter"],
  arcane_bolt: ["arcane_bolt"],
  arrow_volley: ["arrow_volley"],
  multi_beam: ["multi_beam"],
  arc_lob: ["arc_lob"],
  sky_drop: ["sky_drop"],
  chain_zigzag: ["chain_zigzag"],
  tether_lash: ["tether_lash"],
  shadow_rend: ["shadow_rend"]
}, pn = Object.keys(Rt.trajectory).filter(
  (y) => !["wrap_shield", "support_beam", "status_seal"].includes(y)
), _n = Object.keys(Rt.material), rl = Object.keys(Rt.windup), cl = Object.keys(Rt.impact).filter((y) => y !== "none"), fl = Object.keys(Rt.aftermath), hl = Object.keys(Rt.modifier), wn = Object.keys(ui);
function dl(y) {
  return y === "ruins" || y === "forest" || y === "town" || y === "mountain" || y === "castle";
}
function Kn(y) {
  return y === "day" || y === "dusk" || y === "night" || y === "war";
}
function ri(y, o, R) {
  if (!o || o.length === 0) return [...y];
  const k = y.filter((J) => o.includes(J));
  return k.length > 0 ? k : [...R];
}
function En(y) {
  const {
    kernel: o,
    vfxExt: R,
    parser: k,
    worldAdapters: J,
    spriteBank: q = null,
    stageHooks: fe = null
  } = y;
  let ce = null, te = null, se = null, ie = 0, ye = 0;
  function _e(e, r, m, h, f, u, a = {}) {
    if (!r || !e) return !1;
    ce || (ce = Bi());
    const l = typeof a.progress == "number" ? Vl(r, a.progress) : r, s = a.renderP ?? 2, c = ce.renderToBuffer(l, {
      pixelScale: s,
      progress: a.progress,
      timeSec: a.tSec,
      outlineMode: a.outlineMode !== void 0 ? a.outlineMode : l.outlineMode,
      outlineRatio: l.outlineRatio || 0.2
    });
    if (!(c != null && c.width) || !c.height || (te || (te = o.createOffscreen(c.width, c.height)), !te)) return !1;
    (te.width !== c.width || te.height !== c.height) && (te.width = c.width, te.height = c.height);
    const i = te.getContext("2d");
    if (!i) return !1;
    (!se || ie !== c.width || ye !== c.height) && (se = i.createImageData(c.width, c.height), ie = c.width, ye = c.height), se.data.set(c.data), i.putImageData(se, 0, 0);
    const G = Math.min(f / (l.stageW || 24), u / (l.stageH || 24)), H = Math.max(4, Math.round(c.width / s * G)), L = Math.max(4, Math.round(c.height / s * G));
    return e.save(), e.imageSmoothingEnabled = !1, e.translate(Math.round(m), Math.round(h)), a.flipX && e.scale(-1, 1), a.angleDeg && e.rotate(a.angleDeg * Math.PI / 180), typeof a.alpha == "number" && (e.globalAlpha = o.clamp(a.alpha, 0, 1)), e.drawImage(
      te,
      0,
      0,
      c.width,
      c.height,
      Math.round(-H * (a.pivotX ?? 0.5)),
      Math.round(-L * (a.pivotY ?? 0.5)),
      H,
      L
    ), e.restore(), !0;
  }
  function ge(e, r, m, h) {
    const f = h.customWeaponVariant;
    if (!(f != null && f.rig)) return;
    const u = o.clamp(h.actP, 0, 1), a = h.dir || 1, l = h.fxCoord, s = f.motionPreset || "melee_sweep";
    let c = l.targetX, i = l.targetY - 20, G = 0;
    const H = a < 0;
    if (s === "melee_sweep") {
      const P = o.easeOutExpo(o.clamp(u / 0.65, 0, 1));
      c = l.targetX - a * 8, i = l.targetY - 20, G = o.lerp(-78, 52, P);
    } else if (s === "thrust") {
      const P = u < 0.45 ? o.easeOutExpo(u / 0.45) : 1 - o.easeInQuad((u - 0.45) / 0.55);
      c = o.lerp(l.fromX + a * 10, l.targetX, P), i = o.lerp(l.fromY - 19, l.targetY - 20, P), G = 0;
    } else if (s === "projectile") {
      const P = o.easeOutQuad(o.clamp(u / 0.72, 0, 1));
      c = o.lerp(l.fromX + a * 12, l.targetX, P), i = o.lerp(l.fromY - 20, l.targetY - 20, P) - Math.sin(P * Math.PI) * 8, G = 0;
    } else if (s === "beam_cast")
      c = l.fromX + a * 13, i = l.fromY - 22, G = -18 + Math.sin(u * Math.PI) * 14;
    else if (s === "shield_guard")
      c = l.targetX + a * 14, i = l.targetY - 20, G = 0;
    else if (s === "sky_drop") {
      const P = o.easeInQuad(o.clamp(u / 0.5, 0, 1));
      c = l.targetX, i = o.lerp(2, l.targetY - 10, P), G = 90;
    }
    const L = u > 0.78 ? 1 - (u - 0.78) / 0.22 : 1;
    _e(
      e,
      f.rig,
      r + c * 2,
      m + i * 2,
      Math.round(44 * (h.sc || 1)),
      Math.round(44 * (h.sc || 1)),
      {
        progress: u,
        flipX: H,
        angleDeg: G,
        alpha: L,
        pivotX: 0.25,
        pivotY: 0.75
      }
    );
  }
  function S(e, r, m, h, f, u) {
    const a = u.vfx;
    if (!(a != null && a.rig)) return;
    const l = o.clamp(u.actP, 0, 1), s = u.fxCoord, c = s.targetX >= s.fromX ? 1 : -1;
    let i = r + s.targetX * 2, G = m + (s.targetY - 20) * 2, H = Math.round(52 * (u.sc || 1)), L = Math.round(52 * (u.sc || 1));
    if (a.anchor === "attacker")
      i = r + s.fromX * 2, G = m + (s.fromY - 20) * 2;
    else if (a.anchor === "projectile") {
      const P = o.easeOutQuad(l);
      i = r + o.lerp(s.fromX + c * 10, s.targetX, P) * 2, G = m + o.lerp(s.fromY - 20, s.targetY - 20, P) * 2;
    } else a.anchor === "fullscreen" && (i = r + h * 0.5, G = m + f * 0.5, H = h, L = f);
    _e(e, a.rig, i, G, H, L, {
      progress: l,
      flipX: c < 0 && a.anchor === "projectile"
    });
  }
  function be(e) {
    if (e) return String(e).trim();
    const r = J.getEnabledPackIds();
    if (r.length > 0) {
      const m = r.find((f) => f && f !== "realistic" && f !== "fantasy");
      if (m) return m.trim();
      const h = r[0];
      if (h) return h.trim();
    }
    return "";
  }
  function Ae(e, r) {
    if (!q) return null;
    const m = String(e || "").trim();
    if (!m) return null;
    const h = be(r);
    if (typeof q.resolve == "function")
      return q.resolve(m, { scopeId: h });
    const f = Mi(m);
    if (typeof q.get == "function") {
      const u = (h ? q.get(`${h}::${m}`) ?? (f ? q.get(`${h}::${f}`) : null) : null) ?? q.get(m) ?? (f ? q.get(f) : null) ?? null;
      if (u && (typeof u.drawSprite == "function" || u.rig))
        return u;
    }
    if (typeof q.getSpriteToken == "function") {
      const u = (h ? q.getSpriteToken(`${h}::${m}`) ?? (f ? q.getSpriteToken(`${h}::${f}`) : null) : null) ?? q.getSpriteToken(m) ?? (f ? q.getSpriteToken(f) : null) ?? null;
      if (u != null && u.rig)
        return u;
    }
    return null;
  }
  function Ie(e, r, m) {
    const h = J.composeEnvelope(e), f = h.hasFantasy ? "fantasy" : "realistic", u = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Map(), s = m instanceof Set ? m : /* @__PURE__ */ new Set();
    let c = null, i = 0;
    function G(L, P) {
      const I = [...L];
      for (let Q = I.length - 1; Q > 0; Q--) {
        const oe = Math.floor(P() * (Q + 1)), x = I[Q], C = I[oe];
        x !== void 0 && C !== void 0 && (I[Q] = C, I[oe] = x);
      }
      return I;
    }
    function H(L, P, I) {
      var Ke, Ge, Fe, Ue;
      const Q = o.makeRng((L.beatSeed ^ r ^ 2654435761) >>> 0), oe = I && typeof I == "object" ? I : {}, x = P ? null : h, C = x != null && x.allowedMaterials && x.allowedMaterials.length > 0 ? x.allowedMaterials : _n;
      let ee, de, le, ae, ue, re, w;
      if (L.isDotTick)
        ee = ["aura_ring", "converge"], de = ["point_burst"], le = [
          L.toneKey === "GREEN" ? "caustic_mist" : f === "fantasy" ? "thermal_flame" : "thermal_smoke"
        ], ae = ["snap"], ue = [L.toneKey === "GREEN" ? "toxic_bloom" : "flame_spire"], re = [L.toneKey === "GREEN" ? "acid_drip" : "embers_smoke"], w = ["std", "low_sweep"];
      else if (L.isSelf || L.isAssist)
        ee = ["aura_ring", "converge"], de = [L.baseTrajectory], le = [L.baseMaterial], ae = [L.baseCadence || "standard"], ue = ["none"], re = ["crystal_shards", "shock_motes"], w = ["std"];
      else if (L.isControl)
        ee = ["reticle_lock", "pulse_charge"], de = [L.baseTrajectory === "tether_lash" ? "tether_lash" : "status_seal"], le = [L.baseMaterial], ae = ["snap"], ue = ["shock_ring"], re = ["shock_motes", "sparks_chips"], w = ["std", "low_sweep"];
      else if (P)
        ee = [...rl], de = [...pn], le = [...C], ae = [...wn], ue = [...cl], re = [...fl], w = [...hl];
      else {
        const Xe = L.baseTrajectory || "close_slash", qe = C.includes(L.baseMaterial) ? L.baseMaterial : C[0] ?? "steel", je = {
          close_slash: ["stance_brace", "converge"],
          cross_slash: ["stance_brace", "pulse_charge"],
          linear_thrust: ["stance_brace", "reticle_lock"],
          rapier_thrust: ["stance_brace", "pulse_charge"],
          point_burst: ["stance_brace", "converge"],
          arrow_shot: ["reticle_lock", "pulse_charge"],
          crossbow_bolt: ["reticle_lock", "converge"],
          ballistic_scatter: ["reticle_lock", "stance_brace"],
          arcane_bolt: ["converge", "aura_ring"],
          arrow_volley: ["sky_rift", "reticle_lock"],
          multi_beam: ["converge", "sky_rift"],
          arc_lob: ["converge", "sky_rift"],
          hammer_smash: ["converge", "stance_brace"],
          sky_drop: ["sky_rift", "stance_brace"],
          chain_zigzag: ["pulse_charge", "sky_rift"],
          tether_lash: ["stance_brace", "pulse_charge"],
          shadow_rend: ["pulse_charge", "stance_brace"]
        }, Be = {
          steel: ["cross_star", "shock_ring"],
          kinetic_shock: ["shock_ring", "cross_star"],
          thermal_smoke: ["flame_spire", "shock_ring"],
          thermal_flame: ["flame_spire", "cross_star"],
          cryo_shard: ["prism_shatter", "cross_star"],
          voltaic_arc: ["arc_web", "shock_ring"],
          caustic_mist: ["toxic_bloom", "shock_ring"],
          holy_light: ["cross_star", "prism_shatter"],
          shadow_void: ["shadow_rift", "arc_web"]
        }, He = {
          steel: ["sparks_chips", "dust_debris"],
          kinetic_shock: ["dust_debris", "shock_motes"],
          thermal_smoke: ["embers_smoke", "dust_debris"],
          thermal_flame: ["embers_smoke", "sparks_chips"],
          cryo_shard: ["crystal_shards", "dust_debris"],
          voltaic_arc: ["sparks_chips", "shock_motes"],
          caustic_mist: ["acid_drip", "embers_smoke"],
          holy_light: ["crystal_shards", "sparks_chips"],
          shadow_void: ["shock_motes", "embers_smoke"]
        };
        ee = ri(je[Xe] ?? rl, x == null ? void 0 : x.allowedWindups, [
          "converge",
          "stance_brace"
        ]), de = ri(bn[Xe] ?? [Xe], x == null ? void 0 : x.allowedTrajectories, [Xe]), le = [qe], ae = L.baseCadence ? [L.baseCadence, ...L.baseCadence === "snap" ? ["standard"] : ["snap"]] : ["standard", "snap"], ue = ri(Be[qe] ?? cl, x == null ? void 0 : x.allowedImpacts, [
          "cross_star",
          "shock_ring"
        ]), re = ri(He[qe] ?? fl, x == null ? void 0 : x.allowedAftermaths, [
          "sparks_chips",
          "dust_debris"
        ]), w = ((Ke = L.orthoTags) == null ? void 0 : Ke.mech) === "连击" ? ["double_echo", "std", "low_sweep", "high_drop"] : [...hl];
      }
      const Z = oe.weaponVariant ? k.findWeaponVariantOwner(oe.weaponVariant) : null;
      if (Z && !oe.trajectory) {
        const Xe = k.WEAPON_ARCHETYPES[Z.weaponKey];
        Xe && Rt.trajectory[Xe.trajectory] && (de = [Xe.trajectory]);
      }
      oe.windup && Rt.windup[oe.windup] && (ee = [oe.windup]), oe.trajectory && (Rt.trajectory[oe.trajectory] || J.getCustomTrajectory(oe.trajectory)) && (de = [oe.trajectory]), oe.material && (Rt.material[oe.material] || J.getCustomMaterial(oe.material)) && (le = [oe.material]), oe.cadence && ui[oe.cadence] && (ae = [oe.cadence]), oe.impact && Rt.impact[oe.impact] && (ue = [oe.impact]), oe.aftermath && Rt.aftermath[oe.aftermath] && (re = [oe.aftermath]), oe.modifier && Rt.modifier[oe.modifier] && (w = [oe.modifier]);
      const Re = [];
      for (const Xe of de)
        for (const qe of le)
          for (const je of ae)
            for (const Be of ue)
              for (const He of w)
                Re.push({ t: Xe, m: qe, c: je, im: Be, md: He, sig: `${Xe}|${qe}|${je}|${Be}|${He}` });
      const Le = G(Re, Q);
      let he = Le.find(
        (Xe) => !u.has(Xe.sig) && !s.has(Xe.sig) && Xe.sig !== c
      );
      he || (he = Le.find((Xe) => !u.has(Xe.sig) && Xe.sig !== c)), he || (i++, he = Le.find((Xe) => Xe.sig !== c) ?? Le[0]);
      const X = he ?? {
        t: "close_slash",
        m: "steel",
        c: "standard",
        im: "cross_star",
        md: "std",
        sig: "close_slash|steel|standard|cross_star|std"
      }, me = G(ee, Q), Ee = G(re, Q);
      let De = me[0] ?? "converge", pe = Ee[0] ?? "sparks_chips";
      for (const Xe of me) {
        let qe = !1;
        for (const je of Ee) {
          const Be = `${Xe}|${X.sig}|${je}`;
          if (!a.has(Be)) {
            De = Xe, pe = je, qe = !0;
            break;
          }
        }
        if (qe) break;
      }
      const Oe = !u.has(X.sig);
      u.add(X.sig), a.add(`${De}|${X.sig}|${pe}`), s.add(X.sig), c = X.sig;
      const Ne = ui[X.c] ?? Rn, ne = L.weaponKey === "shield_ward" || f === "fantasy" && (L.beatSeed & 1) === 1 ? "dome" : "bulwark", Me = Z ? Z.weaponKey : L.weaponKey;
      let ke = Z ? Z.id : L.weaponVariant || "", we = Z ? Z.label : L.weaponVariantLabel || "";
      const Pe = (Ge = k.WEAPON_VARIANTS) == null ? void 0 : Ge[Me];
      if (!Z && !L.weaponVariantExplicit && Pe && Pe.length > 0) {
        let Xe = l.get(Me);
        Xe || (Xe = /* @__PURE__ */ new Set(), l.set(Me, Xe));
        const qe = G(Pe, Q), je = qe.find((Be) => !Xe.has(Be.id)) ?? qe[0];
        je && (ke = je.id, we = je.label, Xe.add(je.id));
      } else if (ke && Me) {
        let Xe = l.get(Me);
        Xe || (Xe = /* @__PURE__ */ new Set(), l.set(Me, Xe)), Xe.add(ke);
      }
      return {
        windup: De,
        trajectory: X.t,
        material: X.m,
        cadenceKey: X.c,
        cadence: Ne,
        impact: X.im,
        aftermath: pe,
        modifier: X.md,
        shieldStyle: ne,
        weaponKeyOverride: Z ? Z.weaponKey : "",
        weaponVariant: ke,
        weaponVariantLabel: we,
        deckMeta: {
          primarySig: X.sig,
          uniqueInScene: Oe,
          primaryPoolSize: Le.length,
          deckCycles: i
        },
        labels: {
          windup: Rt.windup[De] ?? De,
          trajectory: Rt.trajectory[X.t] ?? ((Fe = J.getCustomTrajectory(X.t)) == null ? void 0 : Fe.label) ?? X.t,
          material: Rt.material[X.m] ?? ((Ue = J.getCustomMaterial(X.m)) == null ? void 0 : Ue.label) ?? X.m,
          cadence: Ne.label,
          impact: Rt.impact[X.im] ?? X.im,
          aftermath: Rt.aftermath[pe] ?? pe,
          modifier: Rt.modifier[X.md] ?? X.md,
          weaponVariant: we
        }
      };
    }
    return {
      draw: H,
      getSummary: () => ({
        sceneUniquePrimary: u.size,
        sceneUniqueFull: a.size,
        persistentDrawn: s.size,
        deckCycles: i
      })
    };
  }
  function Te(e) {
    const r = e.seed;
    let m = r % 5;
    e.archetype === "mech" ? m = 4 : e.archetype === "armored" || e.archetype === "boss" ? m = 1 : e.archetype === "spirit" && (m = 2);
    const h = m === 4 ? 4 : (r >>> 6) % 5, f = e.sizeClass === "colossal" || e.qualityTier >= 3 ? 2 : e.shield > 0 || e.vehicle > 0 || e.qualityTier >= 2 ? 1 : 0, u = {
      shoulder: (r >>> 11) % 8,
      head: (r >>> 14) % 12,
      glint: (r >>> 18) % 7,
      prop: (r >>> 21) % 8
    }, a = ["CYAN", "GOLD", "GREEN"], l = e.archetype === "slime" ? "GREEN" : e.archetype === "spirit" ? "VIOLET" : e.archetype === "mech" ? "CYAN" : e.side === "foe" ? (r & 3) === 0 ? "GOLD" : "RED" : a[(r >>> 24) % 3] ?? "CYAN";
    return { ...e, toneKey: l, frame: { chamfer: m, hatch: h, crown: f }, portrait: u };
  }
  function z(e, r, m, h) {
    const f = {
      ...m ?? {},
      loc: (h == null ? void 0 : h.loc) || (m == null ? void 0 : m.loc) || "",
      weather: (m == null ? void 0 : m.weather) || (h == null ? void 0 : h.weather) || void 0
    }, u = k.normalizeCombatScene({
      parsed: r,
      scene: f,
      statData: (h == null ? void 0 : h.statData) ?? (h == null ? void 0 : h.rawStat) ?? (m == null ? void 0 : m.statData),
      prevStat: (h == null ? void 0 : h.prevStat) ?? (h == null ? void 0 : h.prevStatData) ?? (m == null ? void 0 : m.prevStat) ?? null,
      heroWeapon: (h == null ? void 0 : h.heroWeapon) ?? "",
      rawFightText: m == null ? void 0 : m.rawFightText,
      floorId: typeof (h == null ? void 0 : h.floorId) == "number" ? h.floorId : -1
    }), a = u.context, l = u.control, s = Li[l.seed % Li.length] ?? "ruins", c = dl(a.propStyle) ? a.propStyle : dl(a.biome) ? a.biome : s;
    let i = a.weather && sl[a.weather] ? a.weather : ol[c].weather;
    a.indoor && (i === "rain" || i === "snow") && (i = "dust");
    const G = al[(l.seed >>> 4) % al.length] ?? "night", H = Kn(a.atmo) ? a.atmo : G, L = Ie(
      a.activeWorldPacks,
      (l.seed ^ Math.imul(l.recipeSalt ?? 0, 2654435761)) >>> 0,
      (m == null ? void 0 : m.deckHistory) instanceof Set ? m.deckHistory : null
    ), P = u.timeline.events.map((Q) => ({
      ...Q,
      recipe: L.draw(Q, l.chaosMix, l.recipeLock)
    })), I = L.getSummary();
    return {
      context: {
        ...a,
        biome: c,
        biomeLabel: ol[c].label,
        weather: i,
        weatherLabel: sl[i] ?? "浮尘",
        atmo: H,
        atmoLabel: gn[H]
      },
      roster: {
        allies: u.roster.allies.map(Te),
        foes: u.roster.foes.map(Te)
      },
      timeline: {
        events: P,
        beatMs: u.timeline.beatMs
      },
      delta: u.delta,
      control: {
        ...l,
        deckSummary: I,
        perfTier: o.prefs.perfTier,
        paletteId: o.prefs.paletteId,
        enableInvertFlash: l.enableInvertFlash ?? !1,
        enableFrameBreak: l.enableFrameBreak ?? !0
      }
    };
  }
  function V(e) {
    return e.timeline.events.length * e.timeline.beatMs + 340;
  }
  function t(e, r) {
    var a, l, s;
    const m = e.timeline.events, h = e.timeline.beatMs;
    let f = m.findIndex(
      (c) => c.intensityTier >= 2 || c.killed || c.shieldBroken || c.isAssist
    );
    f < 0 && (f = 0);
    const u = ((s = (l = (a = m[f]) == null ? void 0 : a.recipe) == null ? void 0 : l.cadence) == null ? void 0 : s.hitCut) ?? 0.4;
    return Math.min(f * h + Math.round(h * Math.min(0.85, u + 0.12)), r - 40);
  }
  function B(e, r = !1) {
    const m = [], h = e.timeline.events, f = e.timeline.beatMs, u = {
      source: r ? "studio" : "stage",
      kind: e.context.kind || "combat",
      floorId: e.context.floorId ?? -1
    }, a = (l) => {
      var s;
      return l.killed ? 145 : l.outcome === "crit" || l.shieldBroken || l.vehicleBroken ? 110 : l.trueDmg || l.isAoe || l.intensity && l.intensity.tier >= 2 || ((s = l.artifact) == null ? void 0 : s.weaponWeight) === "heavy" ? 80 : l.intensity && l.intensity.tier >= 1 || l.isActiveSkill ? 45 : 18;
    };
    return h.forEach((l, s) => {
      if (l.isSelf || l.isAssist || l.isDotTick) return;
      const c = l.recipe.cadence.hitCut;
      if (l.isMultiHit && l.outcome !== "miss" && l.outcome !== "fumble" && !l.fullAbsorb) {
        const G = [c - 0.1, c + 0.06, c + 0.22].map((L) => o.clamp(L, 0.16, 0.78)), H = l.killed ? 145 : l.outcome === "crit" || l.shieldBroken || l.vehicleBroken ? 110 : 90;
        G.forEach((L, P) => {
          const I = P === G.length - 1;
          m.push({
            ...u,
            id: `mh_${s}_${P}`,
            atMs: s * f + Math.round(f * L),
            stopMs: I ? H : 20,
            invMs: 0,
            invKind: "none",
            evType: I && l.outcome === "crit" ? "crit" : "strike",
            beat: l
          });
        });
        return;
      }
      const i = s * f + Math.round(f * c);
      if (l.outcome === "miss") {
        m.push({
          ...u,
          id: `def_${s}`,
          atMs: i,
          stopMs: l.missKind === "deflect" ? 20 : 0,
          invMs: 0,
          invKind: "none",
          evType: "miss",
          beat: l
        });
        return;
      }
      if (l.outcome === "fumble") {
        m.push({
          ...u,
          id: `fmb_${s}`,
          atMs: i,
          stopMs: 55,
          invMs: 0,
          invKind: "none",
          evType: "fumble",
          beat: l
        });
        return;
      }
      if (l.fullAbsorb) {
        m.push({
          ...u,
          id: `abs_${s}`,
          atMs: i,
          stopMs: 25,
          invMs: 0,
          invKind: "none",
          evType: "strike",
          beat: l
        });
        return;
      }
      m.push({
        ...u,
        id: `hit_${s}`,
        atMs: i,
        stopMs: a(l),
        invMs: 0,
        invKind: "none",
        evType: l.outcome === "crit" ? "crit" : "strike",
        beat: l
      });
    }), m;
  }
  function M(e, r, m) {
    const h = r.STAND_MATS, f = e.side === "foe", u = e.sizeClass === "colossal" || e.archetype === "boss" || (e.qualityTier || 0) >= 3;
    return f ? u ? h.boss_crimson : h.foe_obsidian : !!(e.isHero || e.isMain || e.slotIdx === 0 || e.role === "hero" || m && m.unitIdx === 0) ? h.hero_walnut : h.ally_ivory;
  }
  function Y(e, r, m, h, f) {
    const u = Math.min(7, Math.abs(f || 0) * 0.55), a = Math.max(8, Math.round(h + 3 - u)), l = f < -4 ? 2 : 3, s = f < -4 ? 0.62 : 1, c = Math.round(r), i = Math.round(m) + 1;
    e.save();
    const G = [
      [a, l, `rgba(20,14,34,${(0.28 * s).toFixed(2)})`],
      [
        Math.max(5, Math.round(a * 0.72)),
        Math.max(1, l - 1),
        `rgba(18,12,30,${(0.46 * s).toFixed(2)})`
      ]
    ];
    for (const [H, L, P] of G) {
      e.fillStyle = P;
      for (let I = -L; I <= L; I++) {
        const Q = I / Math.max(1, L + 0.35), oe = Math.round(H * Math.sqrt(Math.max(0, 1 - Q * Q)));
        oe > 0 && e.fillRect(c - oe, i + I, oe * 2, 1);
      }
    }
    e.restore();
  }
  function U(e, r, m, h, f, u, a, l, s) {
    const c = !!s.compact, i = !r.isSwarm && r.sizeClass === "colossal", G = !r.isSwarm && r.sizeClass === "compact", H = c ? i ? 30 : G ? 24 : 26 : i ? 36 : G ? 26 : 30, L = c ? i ? 40 : G ? 34 : 36 : i ? 46 : G ? 34 : 40, P = c ? i ? 4 : 3 : i ? 5 : 4, I = c ? 2 : i ? 4 : 3, Q = !!s.hitFlash, oe = !!s.isActive, x = !!s.isDowned || f <= 0 && r.zeroHpBehavior === "downed";
    let C = typeof s.ditherLv == "number" ? s.ditherLv : 16;
    if (f <= 0 && C >= 16 && (C = x ? 9 : 13), C <= 0) return;
    const ee = r.altitude === "airborne" && f > 0 && !x ? -9 + Math.round(Math.sin((s.tSec ?? 0) * 4.5 + (r.seed & 7)) * 2) : 0, de = Math.round((s.liftY ?? 0) + ee), le = Math.round(s.breath ?? 0), ae = o.getTone(l, r.toneKey), ue = o.clamp(f / Math.max(1, r.maxHp), 0, 1), re = r.frame, w = r.side === "foe", Z = M(r, l, s), Re = Z.outline || l.OUTLINE.ink || l.K0, Le = s.flashHex || l.K3;
    C >= 8 && Y(e, m + (w ? 1 : -1), h, (H + I) * 0.5, de);
    const he = Math.round(m - H / 2), X = Math.round(h - L - P + de + (x ? 3 : 0)), me = 22, Ee = 22, De = Math.round(m - me / 2), pe = X + (c ? i ? 3 : 2 : i ? 5 : 3);
    if (C < 16) {
      if (x) {
        const Ue = c ? w ? 2 : -2 : w ? 4 : -4, Xe = Math.round(h), qe = X + Math.round(L * 0.54), je = Math.max(8, Xe - qe);
        e.fillStyle = Re, e.fillRect(he - 1, qe, H + 2, je + 1), e.fillStyle = Z.shade, e.fillRect(he, qe + 1, H, je - 1), e.fillStyle = Z.body, e.fillRect(he + 1, qe + 2, H - 2, Math.max(2, je - 4)), e.fillStyle = Z.bevel, e.fillRect(he + 1, qe + 1, H - 2, 1);
        const Be = he + Ue, He = X + 6, Qe = Math.max(10, qe - 3 - He);
        e.fillStyle = Re, e.fillRect(Be - 1, He - 1, H + 2, Qe + 2), e.fillStyle = Z.body, e.fillRect(Be, He, H, Qe), e.fillStyle = Z.shade, e.fillRect(Be + 1, He + 2, H - 2, Math.max(2, Qe - 3)), e.fillStyle = Re, e.fillRect(Be, He, 4, 3), e.fillRect(Be + H - 3, He, 3, 2), e.fillStyle = Z.trim, e.fillRect(Be + 4, He, H - 7, 1), e.fillStyle = Z.slot, e.fillRect(De + Ue, pe + 4, me, Math.max(6, Math.min(Ee, Qe - 4)));
        const Je = Ae(r.name, s.scopeId);
        Je && Array.isArray(s.bankOverlays) ? s.bankOverlays.push({
          entry: Je,
          slotX: De + 1 + Ue,
          slotY: pe + 5,
          isFoe: w,
          hitFlash: !1,
          downed: !0,
          breath: 0,
          strikeKick: 0,
          tone: ae
        }) : o.drawPortrait20(
          e,
          r.portrait,
          De + 1 + Ue,
          pe + 5,
          w,
          l,
          ae,
          { ditherLv: 7, hitFlash: !1, glintPulse: !1, isFoe: w },
          r.archetype
        ), o.drawJaggedLine(
          e,
          Be - 1,
          qe - 2,
          Be + H,
          qe - 5,
          5,
          2,
          r.seed ^ 57005,
          Re,
          3
        ), o.drawJaggedLine(
          e,
          Be,
          qe - 3,
          Be + H - 1,
          qe - 6,
          5,
          2,
          r.seed ^ 57005,
          l.RED.mid,
          1
        );
        const xe = [
          [-12, -2],
          [11, -1],
          [-5, 0],
          [8, -2]
        ];
        for (const [St, et] of xe)
          e.fillStyle = Re, e.fillRect(Math.round(m) + St - 1, Xe + et - 1, 4, 3), e.fillStyle = Z.bevel, e.fillRect(Math.round(m) + St, Xe + et, 2, 1);
        const ze = 24, Ce = Math.round(m - ze / 2), nt = Xe - 9;
        e.fillStyle = Re, e.fillRect(Ce - 1, nt - 1, ze + 2, 9), e.fillStyle = l.RED.dark, e.fillRect(Ce, nt, ze, 7), e.fillStyle = l.RED.mid, e.fillRect(Ce, nt, ze, 1), e.fillRect(Ce, nt + 6, ze, 1), o.drawPixelText(e, "DOWN", m, nt + 3.5, l.K3, l.RED.hi, Re, 1, "center");
        return;
      }
      const Pe = C / 16, Ke = Math.max(2, Math.round((L + P) * Pe)), Ge = X + L + P - Ke;
      o.fillBayer(e, he, Ge, H, Ke, C, Z.body), o.fillBayer(
        e,
        he + 1,
        Ge,
        H - 2,
        Math.min(3, Ke),
        Math.min(14, C + 3),
        Z.trimHi
      );
      const Fe = o.makeRng((r.seed ^ 20250) >>> 0);
      for (let Ue = 0; Ue < 8; Ue++) {
        const Xe = (1 - Pe) * (10 + Fe() * 14), qe = Math.round(he + 2 + Fe() * (H - 4) + (Fe() - 0.5) * (1 - Pe) * 14), je = Math.round(Ge - Xe + (Ue % 2 === 0 ? 4 : -2));
        e.fillStyle = Re, e.fillRect(qe - 1, je - 1, 3, 3), e.fillStyle = Ue % 3 === 0 ? ae.hi : Z.bevel, e.fillRect(qe, je, Ue % 2 === 0 ? 2 : 1, 1);
      }
      return;
    }
    if (r.isSwarm && f > 0) {
      const Pe = Math.max(1, Math.ceil(ue * Math.max(3, r.countMax))), Ke = Pe >= 4 ? 3 : Pe === 3 ? 2 : Pe === 2 ? 1 : 0, Ge = w ? 1 : -1, Fe = r.stackStyle === "ordered", Ue = r.swarmState === "collapsed" || ue <= 0.35, Xe = c ? Ue ? 3 : 2 : Ue ? 5 : Fe ? 3 : 4, qe = Fe ? 2 : 1, je = s.casualtyAnimP ?? 0;
      if (je > 0 && je < 1 && (s.casualtyCount ?? 0) > 0) {
        const Be = Math.round(he + Ge * ((Ke + 1) * Xe + 3 + je * 10)), He = Math.round(X - 2 + je * je * 14), Qe = Math.max(1, Math.round((1 - je) * 14));
        o.fillBayer(e, Be, He, H - 2, L - 2, Qe, Z.body), o.fillBayer(e, Be + 1, He + 1, H - 4, 2, Qe, ae.mid);
      }
      if (!Q) {
        for (let Be = Ke; Be >= 1; Be--) {
          const He = Fe ? 0 : (r.seed + Be * 17) % 3 - 1, Qe = Fe ? 0 : Be % 2 === 0 ? 2 : -1, Je = he + Ge * (Be * Xe + 1) + He, xe = X - Be * qe + Qe + (Ue && Be >= 2 ? 2 : 0);
          e.fillStyle = Re, e.fillRect(Je - 1, xe - 1, H + 2, L + 2), e.fillStyle = Z.shade, e.fillRect(Je, xe, H, L), e.fillStyle = Z.body, e.fillRect(Je + 1, xe + 1, H - 2, Math.max(2, L - 3)), e.fillStyle = Fe ? w ? ae.mid : Z.trimHi : Z.bevel, e.fillRect(Je, xe, H, 1), e.fillRect(w ? Je + H - 1 : Je, xe, 1, L);
        }
        if (Fe && !Ue) {
          const Be = w ? he + H + 1 : he - 4, He = X - 8;
          e.fillStyle = Re, e.fillRect(Be, He, 2, 10), e.fillStyle = Z.trimHi, e.fillRect(Be, He + 1, 1, 8), e.fillStyle = ae.mid, e.fillRect(w ? Be - 5 : Be + 2, He + 1, 5, 4), e.fillStyle = ae.hi, e.fillRect(w ? Be - 4 : Be + 2, He + 1, 4, 1);
        }
      }
    }
    const Oe = w ? he + H : he - I;
    e.fillStyle = Re, e.fillRect(Math.min(he, Oe) - 1, X - 1, H + I + 2, L + P + 2), Q || (e.fillStyle = Z.shade, e.fillRect(Oe, X + 1, I, L + P - 1), e.fillStyle = Z.body, e.fillRect(Oe + (w ? 0 : 1), X + 2, Math.max(1, I - 1), L - 2), e.fillStyle = Z.bevel, e.fillRect(Oe, X + 1, I, 1));
    const Ne = X + L;
    if (e.fillStyle = Q ? Le : Z.shade, e.fillRect(he, Ne, H, P), !Q && (e.fillStyle = Z.bevel, e.fillRect(he, Ne, H, 1), P >= 3)) {
      e.fillStyle = Z.body, e.fillRect(he + 1, Ne + 1, H - 2, P - 2);
      for (let Pe = 2; Pe < H - 2; Pe += 4)
        e.fillStyle = Z.trim, e.fillRect(he + Pe, Ne + 1, 2, 1);
    }
    const ne = Q ? Le : oe ? ae.hi : Z.trimHi, Me = Q ? Le : oe ? ae.mid : Z.trim;
    if (e.fillStyle = Q ? Le : Z.body, e.fillRect(he, X, H, L), !Q) {
      if (e.fillStyle = Z.bevel, e.fillRect(he + 1, X + 1, H - 2, 2), e.fillStyle = Z.shade, e.fillRect(he + 1, X + L - 4, H - 2, 3), e.fillStyle = Z.shade, e.fillRect(w ? he + 1 : he + H - 2, X + 2, 1, L - 4), re.chamfer === 1)
        e.fillStyle = Re, e.fillRect(he, X, 2, 2), e.fillRect(he + H - 2, X, 2, 2), e.fillStyle = ne, e.fillRect(he + 2, X, H - 4, 1), e.fillRect(he, X + 2, 1, L - 2), e.fillStyle = Me, e.fillRect(he + 2, X + 1, H - 4, 1), e.fillRect(he + H - 1, X + 2, 1, L - 2), e.fillRect(he, X + L - 1, H, 1);
      else if (re.chamfer === 2)
        e.fillStyle = Re, e.fillRect(he + 5, X - 2, H - 10, 2), e.fillStyle = ne, e.fillRect(he + 6, X - 1, H - 12, 1), e.fillStyle = ne, e.fillRect(he, X, H, 1), e.fillRect(he, X, 1, L), e.fillStyle = Me, e.fillRect(he + 1, X + 1, H - 2, 1), e.fillRect(he + H - 1, X, 1, L), e.fillRect(he, X + L - 1, H, 1);
      else if (re.chamfer === 3)
        e.fillStyle = ne, e.fillRect(he, X, H, 1), e.fillRect(he, X, 1, L - 3), e.fillStyle = Me, e.fillRect(he + H - 1, X, 1, L - 3), e.fillRect(he + 2, X + L - 1, H - 4, 1), e.fillStyle = Re, e.fillRect(he, X + L - 2, 2, 2), e.fillRect(he + H - 2, X + L - 2, 2, 2);
      else if (re.chamfer === 4) {
        e.fillStyle = ne, e.fillRect(he + 3, X, H - 6, 1), e.fillRect(he, X + 3, 1, L - 6), e.fillStyle = Me, e.fillRect(he + H - 1, X + 3, 1, L - 6), e.fillRect(he + 3, X + L - 1, H - 6, 1);
        for (let Pe = X + 7; Pe < X + 22; Pe += 4)
          e.fillStyle = Re, e.fillRect(he + 1, Pe, 2, 1), e.fillRect(he + H - 3, Pe, 2, 1);
      } else
        e.fillStyle = ne, e.fillRect(he, X, H, 1), e.fillRect(he, X, 1, L), e.fillStyle = Me, e.fillRect(he + 1, X + 1, H - 2, 1), e.fillRect(he + H - 1, X, 1, L), e.fillRect(he, X + L - 1, H, 1);
      e.fillStyle = Re, e.fillRect(he + 1, X + 1, 2, 2), e.fillRect(he + H - 3, X + 1, 2, 2), e.fillStyle = ne, e.fillRect(he + 1, X + 1, 1, 1), e.fillRect(he + H - 3, X + 1, 1, 1), re.crown === 2 && (e.fillStyle = Re, e.fillRect(he + 7, X - 4, H - 14, 4), e.fillStyle = Z.trim, e.fillRect(he + 8, X - 2, H - 16, 2), e.fillStyle = ae.hi, e.fillRect(Math.round(m) - 1, X - 4, 2, 3), e.fillStyle = l.K3, e.fillRect(Math.round(m) - 1, X - 4, 1, 1));
    }
    Q || (e.fillStyle = Re, e.fillRect(De, pe, me, Ee), e.fillStyle = Z.slot, e.fillRect(De + 1, pe + 1, me - 2, Ee - 2), e.fillStyle = Re, e.fillRect(De + 1, pe + 1, me - 2, 1), e.fillStyle = Z.bevel, e.fillRect(De + 1, pe + Ee - 1, me - 1, 1));
    const ke = Ae(r.name, s.scopeId);
    if (ke && Array.isArray(s.bankOverlays) ? s.bankOverlays.push({
      entry: ke,
      slotX: De + 1,
      slotY: pe + 1 + (r.archetype === "slime" ? 0 : le),
      isFoe: w,
      hitFlash: Q,
      downed: !1,
      breath: le,
      isActive: oe,
      strikeKick: s.strikeKick ?? 0,
      tone: ae
    }) : o.drawPortrait20(
      e,
      r.portrait,
      De + 1,
      pe + 1 + (r.archetype === "slime" ? 0 : le),
      w,
      l,
      ae,
      { ditherLv: 16, hitFlash: Q, glintPulse: s.glintPulse, breath: le !== 0, isFoe: w },
      r.archetype
    ), !Q && typeof s.healSweepP == "number" && s.healSweepP >= 0 && s.healSweepP <= 1) {
      const Pe = s.healTone ?? l.GREEN, Ke = Math.round(o.lerp(pe + Ee - 4, pe + 1, o.easeOutCubic(s.healSweepP)));
      e.fillStyle = Re, e.fillRect(De + 1, Ke + 4, me - 2, 1), e.fillStyle = Pe.mid, e.fillRect(De + 1, Ke + 2, me - 2, 2), e.fillStyle = Pe.hi, e.fillRect(De + 1, Ke + 1, me - 2, 1), e.fillStyle = l.K3, e.fillRect(De + 1, Ke, me - 2, 1);
    }
    const we = pe + Ee + 1;
    if (!Q && we + 6 < X + L) {
      e.fillStyle = Re, e.fillRect(he + 2, we, H - 4, 2), e.fillStyle = Z.trim, e.fillRect(he + 3, we, H - 6, 1);
      const Pe = he + 3, Ke = we + 3, Ge = H - 6, Fe = 4;
      e.fillStyle = Re, e.fillRect(Pe, Ke, Ge, Fe);
      const Ue = i ? 7 : G ? 5 : 6, Xe = Math.ceil(ue * Ue), qe = w || ue <= 0.35 ? l.RED.hi : ue <= 0.65 ? l.GOLD.hi : l.GREEN.hi, je = w || ue <= 0.35 ? l.RED.mid : ue <= 0.65 ? l.GOLD.mid : l.GREEN.mid;
      for (let Be = 0; Be < Ue; Be++) {
        const He = Pe + 1 + Be * 4;
        He + 3 <= Pe + Ge && (e.fillStyle = Be < Xe ? qe : Z.shade, e.fillRect(He, Ke + 1, 3, 1), e.fillStyle = Be < Xe ? je : Z.shade, e.fillRect(He, Ke + 2, 3, 2));
      }
      if (u > 0) {
        const Be = Math.min(Ue, Math.ceil(u / 5));
        for (let He = 0; He < Be; He++)
          e.fillStyle = l.CYAN.hi, e.fillRect(Pe + 1 + He * 4, Ke, 3, 1);
      }
      if (a > 0) {
        const Be = Math.min(Ue, Math.ceil(a / 6));
        for (let He = 0; He < Be; He++)
          e.fillStyle = l.GOLD.hi, e.fillRect(Pe + 1 + He * 4, Ke + 2, 3, 1);
      }
      if (f > 0 && ue <= 0.55 && (o.drawJaggedLine(e, he + 3, X + 4, he + 16, X + 19, 4, 2, r.seed ^ 785, Re, 1), o.drawJaggedLine(
        e,
        he + 4,
        X + 4,
        he + 17,
        X + 19,
        4,
        2,
        r.seed ^ 785,
        Z.trimHi,
        1
      )), f > 0) {
        const Be = Array.isArray(r.statuses) ? r.statuses : [], He = Be.find((ze) => ze.kind === "dot"), Qe = Be.find((ze) => ze.kind === "cc"), Je = Be.find((ze) => ze.kind === "buff"), xe = Math.floor((s.tSec ?? 0) * 5) % 2;
        if (He) {
          const ze = o.getTone(l, He.toneKey || "RED");
          for (let Ce = 0; Ce < 2; Ce++) {
            const nt = ((s.tSec ?? 0) * 1.8 + Ce * 0.5 + (r.seed & 7) * 0.1) % 1, St = he + (Ce === 0 ? 4 : H - 6), et = Math.round(X + L - 10 - nt * 18);
            e.fillStyle = Re, e.fillRect(St - 1, et - 1, 3, 3), e.fillStyle = nt < 0.45 ? ze.hi : ze.mid, e.fillRect(St, et, 1, 1);
          }
        }
        if (Qe) {
          const ze = o.getTone(l, Qe.toneKey || "GOLD"), Ce = Math.round(m), nt = X - 5 + xe;
          e.fillStyle = Re, e.fillRect(Ce - 4, nt - 1, 9, 3), e.fillRect(Ce - 1, nt - 3, 3, 7), e.fillStyle = ze.hi, e.fillRect(Ce - 3, nt, 7, 1), e.fillRect(Ce, nt - 2, 1, 5), e.fillStyle = l.K3, e.fillRect(Ce, nt, 1, 1);
        } else if (r.hasDebuff) {
          const ze = he + H - 6, Ce = X + 2 + xe;
          e.fillStyle = Re, e.fillRect(ze - 1, Ce - 1, 7, 5), e.fillStyle = l.VIOLET.hi, e.fillRect(ze, Ce, 5, 1), e.fillRect(ze + 1, Ce + 1, 3, 1), e.fillRect(ze + 2, Ce + 2, 1, 1);
        }
        if (Je && !r.baselineLow) {
          const ze = he + 1, Ce = X + 2 - xe;
          e.fillStyle = Re, e.fillRect(ze - 1, Ce - 1, 7, 5), e.fillStyle = l.GOLD.hi, e.fillRect(ze + 2, Ce, 1, 1), e.fillRect(ze + 1, Ce + 1, 3, 1), e.fillRect(ze, Ce + 2, 5, 1);
        }
      }
      if (f > 0 && (r.baselineLow || ue <= 0.3)) {
        const Be = Math.floor((s.tSec ?? 0) * 6) % 2 === 0;
        e.fillStyle = Re, e.fillRect(he - 1, X - 1, 6, 7), e.fillStyle = Be ? l.RED.hi : l.RED.dark, e.fillRect(he, X, 4, 5), e.fillStyle = l.K3, e.fillRect(he + 1, X + 1, 2, 2), e.fillRect(he + 1, X + 4, 2, 1);
      }
    }
  }
  function A(e, r, m, h, f, u, a) {
    const l = r.timeline.events;
    for (let s = Math.max(0, m - 1); s <= Math.min(l.length - 1, m); s++) {
      const c = l[s];
      if (!c || c.isSelf || c.isAssist || c.isDotTick || c.outcome === "miss" || c.outcome === "fumble" || c.fullAbsorb || !c.intensity.scar)
        continue;
      const i = c.recipe.cadence.hitCut;
      if (s === m && h < i) continue;
      const G = m - s + (s === m ? h - i : h);
      if (G > 1.7) continue;
      const H = Math.round(o.clamp(1 - G / 1.7, 0.15, 1) * 12), L = c.targetSide === "foe" ? u : f;
      for (const P of c.targetIdxs) {
        const I = L[P];
        I && o.fillBayer(e, I.x - 12, I.y - 2, 24, 4, H, a.K0);
      }
    }
  }
  function O(e, r, m, h, f, u, a = "back") {
    if (!(!r || r.length === 0))
      for (const l of r) {
        const s = l.targetSide === "ally" ? m : h, c = s[l.targetIdx] ?? s[0];
        if (!c) continue;
        const i = c.x, G = c.y, H = f * 4.5 + l.bornBeat * 2.1;
        if (l.kind === "smoke" && a === "front")
          for (let L = -1; L <= 1; L++)
            o.drawDitheredCloud(
              e,
              i + Math.round(L * 9 + Math.sin(H + L) * 2.5),
              G - 10 - Math.abs(L) * 3,
              9 + (L === 0 ? 3 : 0),
              0.72,
              u.K2,
              u.K1
            );
        else if (l.kind === "fire_zone" && a === "back") {
          o.fillBayer(e, i - 18, G - 2, 36, 4, 10, u.RED.dark);
          for (let L = -2; L <= 2; L++) {
            const P = i + L * 7, I = 4 + Math.floor((Math.sin(H * 2.2 + L * 1.9) + 1) * 3.5);
            e.fillStyle = u.RED.mid, e.fillRect(P - 1, G - I, 3, I), e.fillStyle = u.GOLD.hi, e.fillRect(P, G - I + 1, 1, Math.max(1, I - 2));
          }
        } else if (l.kind === "toxic_zone" && a === "back")
          o.fillBayer(e, i - 17, G - 2, 34, 4, 11, u.GREEN.dark);
        else if (l.kind === "trap" && a === "back") {
          const L = i + (l.targetSide === "foe" ? -10 : 10), P = G - 1;
          e.fillStyle = u.K0, e.fillRect(L - 6, P - 2, 12, 4), e.fillStyle = u.K2, e.fillRect(L - 5, P - 1, 10, 2), e.fillStyle = Math.floor(f * 5) % 2 === 0 ? u.RED.hi : u.RED.dark, e.fillRect(L - 1, P - 2, 2, 2);
        }
      }
  }
  function W(e, r, m, h, f, u, a, l, s, c = {}) {
    if (f <= 0 || u <= 0) return;
    const i = Math.min(16, u), G = o.makeRng(a), H = c.dir ?? 1, L = c.speed ?? 74, P = c.gravity ?? 175;
    for (let I = 0; I < i; I++) {
      const Q = 0.32 + G() * 0.22;
      if (f > Q) continue;
      const oe = f / Q, x = c.cone ? (H > 0 ? 0 : Math.PI) + (G() - 0.5) * 1.1 : G() * Math.PI * 2, C = (0.32 + G() * 0.82) * L, ee = f * (1 - 0.28 * oe), de = Math.round(r + (G() - 0.5) * 8 + (Math.cos(x) * C + (c.biasX ?? 0)) * ee);
      let le = m + (G() - 0.5) * 10 + (Math.sin(x) * C + (c.biasY ?? -22)) * ee + 0.5 * P * f * f;
      le > h && (le = h - (le - h) * 0.35);
      const ae = Math.round(le), ue = oe < 0.62 && I % 2 === 0 ? 3 : 2, re = 2;
      e.fillStyle = l.K0, e.fillRect(de - 1, ae - 1, ue + 2, re + 2), e.fillStyle = I % 3 === 0 ? s.mid : l.K2, e.fillRect(de, ae, ue, re), e.fillStyle = I % 2 === 0 ? l.K3 : s.hi, e.fillRect(de, ae, Math.max(1, ue - 1), 1);
    }
  }
  function b(e, r, m, h, f, u, a, l, s = 16) {
    if (h <= 0 || h >= 1) return;
    const c = o.easeInQuad(h), i = Math.round(s * (1 - c));
    for (let G = 0; G < 2; G++) {
      const H = h * Math.PI * 2.2 + G * Math.PI, L = Math.round(r + Math.cos(H) * i), P = Math.round(m + Math.sin(H) * i * 0.72);
      e.fillStyle = a.K0, e.fillRect(L - 2, P - 2, 5, 5), e.fillStyle = l.hi, e.fillRect(L - 1, P - 1, 3, 3), e.fillStyle = a.K3, e.fillRect(L, P, 1, 1);
    }
  }
  function g(e, r, m) {
    const h = r.ELEM_RAMPS, f = J.getCustomMaterial(e);
    if (f) {
      const a = o.getTone(r, f.toneKey);
      return {
        core: r.K3,
        hi: a.hi,
        mid: a.mid,
        dark: a.dark,
        outline: a.outline || r.OUTLINE.ink || r.K0
      };
    }
    if (e === "thermal_smoke" || e === "thermal_flame") return h.fire;
    if (e === "cryo_shard") return h.ice;
    if (e === "voltaic_arc") return h.lightning;
    if (e === "caustic_mist") return h.poison;
    if (e === "holy_light") return h.holy;
    if (e === "shadow_void") return h.void;
    if (e === "steel" || e === "kinetic_shock") return h.steel;
    const u = m ?? r.GOLD;
    return {
      core: r.K3,
      hi: u.hi,
      mid: u.mid,
      dark: u.dark,
      outline: u.outline || r.OUTLINE.ink || r.K0
    };
  }
  function K(e, r, m) {
    return g(e, r, m);
  }
  function D(e, r, m, h, f, u, a, l, s) {
    if (h <= 0.03 || h >= 1) return;
    const c = f.isSelf ? u.fromX : u.targetX, i = f.isSelf ? u.fromY : u.targetY, G = u.fromY - 22, H = i - 22;
    if (m === "converge") {
      const Q = Math.round(o.lerp(22, 5, o.easeOutCubic(h)) * s), oe = h * Math.PI * 0.85;
      for (let x = 0; x < 6; x++) {
        const C = oe + x * (Math.PI / 3), ee = Math.round(u.fromX + Math.cos(C) * Q), de = Math.round(G + Math.sin(C) * Q * 0.78);
        e.fillStyle = a.K0, e.fillRect(ee - 2, de - 1, 5, 3), e.fillRect(ee - 1, de - 2, 3, 5), e.fillStyle = x % 2 === 0 ? l.hi : l.mid, e.fillRect(ee - 1, de - 1, 3, 3), e.fillStyle = a.K3, e.fillRect(ee, de, 1, 1);
      }
      o.drawSolidDiamond(
        e,
        u.fromX,
        G,
        Math.max(1, Math.round(1 + h * 3.2)),
        a,
        l.hi,
        l.mid,
        a.K3
      );
    } else if (m === "sky_rift") {
      const Q = Math.round((9 + h * 20) * s);
      o.fillBayer(e, c - Q, 0, Q * 2, 6, Math.round(4 + h * 9), l.dark), o.drawJaggedLine(
        e,
        c - Q,
        2,
        c + Q,
        2,
        6,
        2,
        f.beatSeed + Math.floor(h * 16),
        l.hi,
        1
      );
      const oe = Math.round(o.lerp(14, 6, o.easeOutCubic(h)));
      e.fillStyle = a.K0, e.fillRect(c - oe - 1, i - 3, oe * 2 + 3, 3), e.fillStyle = h > 0.65 ? a.K3 : l.hi, e.fillRect(c - oe, i - 2, 4, 1), e.fillRect(c + oe - 3, i - 2, 4, 1), e.fillStyle = l.mid, e.fillRect(c - 1, i - 3, 3, 3);
    } else if (m === "reticle_lock") {
      const Q = Math.round(o.lerp(18, 8, o.easeOutCubic(h))), oe = h > 0.72 ? a.K3 : l.hi;
      e.fillStyle = a.K0, e.fillRect(c - Q - 1, H - Q - 1, 6, 3), e.fillRect(c - Q - 1, H - Q - 1, 3, 6), e.fillRect(c + Q - 4, H - Q - 1, 6, 3), e.fillRect(c + Q - 1, H - Q - 1, 3, 6), e.fillRect(c - Q - 1, H + Q - 1, 6, 3), e.fillRect(c - Q - 1, H + Q - 4, 3, 6), e.fillRect(c + Q - 4, H + Q - 1, 6, 3), e.fillRect(c + Q - 1, H + Q - 4, 3, 6), e.fillStyle = oe, e.fillRect(c - Q, H - Q, 4, 1), e.fillRect(c - Q, H - Q, 1, 4), e.fillRect(c + Q - 3, H - Q, 4, 1), e.fillRect(c + Q, H - Q, 1, 4), e.fillRect(c - Q, H + Q, 4, 1), e.fillRect(c - Q, H + Q - 3, 1, 4), e.fillRect(c + Q - 3, H + Q, 4, 1), e.fillRect(c + Q, H + Q - 3, 1, 4);
    } else if (m === "stance_brace") {
      const Q = f.side === "ally" ? 1 : -1, oe = Math.round(o.lerp(16, 11, o.easeOutCubic(h)));
      e.fillStyle = a.K0, e.fillRect(u.fromX - oe - 1, u.fromY - 3, oe * 2 + 3, 4), e.fillStyle = l.dark, e.fillRect(u.fromX - oe, u.fromY - 2, oe * 2 + 1, 2), e.fillStyle = h > 0.65 ? a.K3 : l.hi, e.fillRect(u.fromX - oe + 2, u.fromY - 2, Math.max(2, oe * 2 - 3), 1);
      const x = Math.round(u.fromX + Q * 11), C = G - 1, ee = o.easeOutCubic(h), de = Math.max(2, Math.round(o.lerp(9, 2, ee))), le = Math.max(3, Math.round(o.lerp(15, 3, ee))), ae = [
        [x, C - le],
        [x + de, C],
        [x, C + le],
        [x - de, C]
      ];
      for (let re = 0; re < 4; re++) {
        const w = ae[re], Z = ae[(re + 1) % 4];
        !w || !Z || o.drawCenteredPxLine(e, w[0], w[1], Z[0], Z[1], a.K0, 3);
      }
      const ue = h > 0.72 ? a.K3 : l.hi;
      for (let re = 0; re < 4; re++) {
        const w = ae[re], Z = ae[(re + 1) % 4];
        !w || !Z || o.drawPxLine(e, w[0], w[1], Z[0], Z[1], re < 2 ? ue : l.mid, 1);
      }
      h > 0.76 && o.drawPixelSpark(e, x, C, 3, a.K3, a.K0);
    } else if (m === "pulse_charge") {
      const Q = f.side === "ally" ? 1 : -1, oe = Math.round(u.fromX - Q * 19), x = oe < 6 || oe > r - 6 ? o.clamp(Math.round(u.fromX + Q * 17), 6, r - 6) : oe, C = Math.round(u.fromY - 7), ee = 24, de = C - ee, le = Math.max(2, Math.round(ee * o.easeOutCubic(h))), ae = h > 0.78;
      e.fillStyle = a.K0, e.fillRect(x - 3, de - 2, 7, ee + 4), e.fillRect(x - 1, de - 3, 3, ee + 6), e.fillStyle = a.K1, e.fillRect(x - 2, de - 1, 5, ee + 2), e.fillStyle = a.K0, e.fillRect(x - 1, de, 3, ee), e.fillStyle = l.dark, e.fillRect(x - 1, C - le, 3, le), e.fillStyle = ae ? l.hi : l.mid, e.fillRect(x - 1, C - le, 2, le), e.fillStyle = a.K3, e.fillRect(x - 1, C - le, 3, 2);
      for (const ue of [0.33, 0.66]) {
        const re = Math.round(C - ee * ue);
        e.fillStyle = a.K0, e.fillRect(x - 2, re, 5, 1);
      }
      ae && o.drawPixelSpark(e, x, de - 2, 3, a.K3, a.K0);
    } else if (m === "aura_ring") {
      const Q = Math.round(u.fromX), oe = Math.round(u.fromY - 1), x = Math.round(o.lerp(20, 16, o.easeOutCubic(h))), C = 4, ee = 28;
      for (let le = 0; le < ee; le++) {
        const ae = le / ee * Math.PI * 2, ue = Math.round(Q + Math.cos(ae) * x), re = Math.round(oe + Math.sin(ae) * C);
        e.fillStyle = a.K0, e.fillRect(ue - 1, re - 1, 3, 3);
      }
      for (let le = 0; le < ee; le++) {
        const ae = le / ee * Math.PI * 2, ue = Math.round(Q + Math.cos(ae) * x), re = Math.round(oe + Math.sin(ae) * C), w = Math.sin(ae) > 0;
        e.fillStyle = w ? h > 0.65 ? a.K3 : l.hi : l.mid, e.fillRect(ue, re, w ? 2 : 1, 1);
      }
      const de = h * Math.PI * 0.75;
      for (let le = 0; le < 4; le++) {
        const ae = de + le * (Math.PI * 0.5), ue = Math.round(Q + Math.cos(ae) * x), re = Math.round(oe + Math.sin(ae) * C);
        e.fillStyle = a.K0, e.fillRect(ue - 2, re - 1, 5, 3), e.fillStyle = le % 2 === 0 ? a.K3 : l.hi, e.fillRect(ue - 1, re, 3, 1);
      }
    }
    const L = u.targetX >= u.fromX ? 1 : -1, P = f.recipe.trajectory, I = f.recipe.weaponVariant || f.weaponVariant || "";
    P === "arrow_shot" || P === "arrow_volley" ? o.drawWith1pxRim(
      e,
      a.K3,
      (Q) => R.drawMaterializedBow(Q, u.fromX, u.fromY - 20, L, h, 0, a, l, I)
    ) : P === "crossbow_bolt" ? o.drawWith1pxRim(
      e,
      a.K3,
      (Q) => R.drawMaterializedCrossbow(Q, u.fromX, u.fromY - 19, L, !0, 0, a, l, I)
    ) : P === "ballistic_scatter" ? o.drawWith1pxRim(
      e,
      a.K3,
      (Q) => R.drawMaterializedFirearm(Q, u.fromX, u.fromY - 18, L, 0, a, l, I)
    ) : (P === "arcane_bolt" || P === "multi_beam") && o.drawWith1pxRim(
      e,
      l.hi,
      (Q) => R.drawMaterializedStaff(Q, u.fromX, u.fromY - 18, L, h, a, l, I)
    );
  }
  function F(e, r, m, h, f, u, a, l, s, c, i, G, H, L) {
    var ae;
    const P = l.targetX >= l.fromX ? 1 : -1, I = a.recipe.modifier || "std", Q = I === "low_sweep", oe = I === "high_drop", x = l.fromY - (oe ? 31 : Q ? 9 : 18), C = l.targetY - (oe ? 24 : Q ? 10 : 20), ee = K(h, s, c);
    if (m === "wrap_shield") {
      f >= 0 && R.drawWrapShield(
        e,
        a.recipe.shieldStyle,
        l.targetX,
        l.targetY,
        a.targetSide === "ally" ? 1 : -1,
        f,
        f,
        s,
        s.CYAN,
        { variantId: a.recipe.weaponVariant || a.weaponVariant || "" }
      );
      return;
    }
    if (m === "support_beam") {
      if (f >= 0) {
        const ue = a.recipe.weaponVariant || a.weaponVariant || (h === "holy_light" ? "holy_cross" : "heal_pack"), re = h === "holy_light" || ue.startsWith("holy_") ? s.GOLD : s.GREEN, w = Math.round(l.targetX), Z = Math.round(l.targetY - 2), Re = o.easeOutCubic(f), Le = f > 0.78 ? 1 - (f - 0.78) / 0.22 : 1, he = Math.round(o.lerp(11, 20, Re)), X = 4;
        for (let me = 0; me < 24; me++) {
          const Ee = me / 24 * Math.PI * 2, De = Math.round(w + Math.cos(Ee) * he), pe = Math.round(Z + Math.sin(Ee) * X);
          e.fillStyle = s.K0, e.fillRect(De - 1, pe - 1, 3, 3);
        }
        for (let me = 0; me < 24; me++) {
          const Ee = me / 24 * Math.PI * 2, De = Math.round(w + Math.cos(Ee) * he), pe = Math.round(Z + Math.sin(Ee) * X);
          e.fillStyle = Math.sin(Ee) > 0 ? f < 0.45 ? s.K3 : re.hi : re.mid, e.fillRect(De, pe, 2, 1);
        }
        if (Le > 0.15) {
          const me = Math.round(l.targetY - 17 - Re * 14);
          if (ue === "heal_potion")
            e.fillStyle = s.K0, e.fillRect(w - 4, me - 2, 9, 8), e.fillRect(w - 3, me - 3, 7, 10), e.fillRect(w - 2, me - 7, 5, 5), e.fillStyle = s.GREEN.dark, e.fillRect(w - 3, me - 1, 7, 6), e.fillStyle = s.GREEN.mid, e.fillRect(w - 2, me, 5, 5), e.fillStyle = s.GREEN.hi, e.fillRect(w - 2, me - 1, 2, 4), e.fillStyle = s.GOLD.mid, e.fillRect(w - 1, me - 6, 3, 2), e.fillStyle = s.K3, e.fillRect(w - 2, me - 2, 1, 2);
          else if (ue === "heal_syringe")
            o.drawCenteredPxLine(e, w - 6, me + 5, w + 5, me - 6, s.K0, 5), o.drawCenteredPxLine(e, w - 5, me + 4, w + 3, me - 4, s.K2, 3), o.drawCenteredPxLine(e, w - 3, me + 2, w + 2, me - 3, s.GREEN.hi, 2), o.drawCenteredPxLine(e, w + 4, me - 5, w + 8, me - 9, s.K3, 1), e.fillStyle = s.K0, e.fillRect(w - 9, me + 5, 5, 4), e.fillStyle = s.K3, e.fillRect(w - 8, me + 6, 3, 2);
          else if (ue === "holy_chalice") {
            const Ee = Math.round(l.targetY - 28 - Re * 6);
            e.fillStyle = s.K0, e.fillRect(w - 5, Ee - 4, 11, 6), e.fillRect(w - 2, Ee + 2, 5, 4), e.fillRect(w - 4, Ee + 5, 9, 3), e.fillStyle = s.GOLD.mid, e.fillRect(w - 4, Ee - 3, 9, 4), e.fillRect(w - 1, Ee + 1, 3, 5), e.fillRect(w - 3, Ee + 6, 7, 1), e.fillStyle = s.K3, e.fillRect(w - 3, Ee - 3, 7, 1);
            const De = [
              [-4, 9],
              [0, 12],
              [4, 10]
            ];
            for (const [pe, Oe] of De)
              o.drawSolidDiamond(
                e,
                w + pe,
                Ee + Oe + Math.round(Re * 4),
                1,
                s,
                s.K3,
                s.GOLD.hi
              );
          } else if (ue === "holy_hymn") {
            const Ee = [
              [0, 13],
              [-7, 9]
            ];
            for (const [pe, Oe] of Ee) {
              const Ne = me + pe;
              for (let ne = 0; ne < 16; ne++) {
                const Me = ne / 16 * Math.PI * 2, ke = Math.round(w + Math.cos(Me) * Oe), we = Math.round(Ne + Math.sin(Me) * 3);
                e.fillStyle = s.K0, e.fillRect(ke - 1, we - 1, 3, 3), e.fillStyle = Math.sin(Me) > 0 ? s.K3 : s.GOLD.hi, e.fillRect(ke, we, 1, 1);
              }
            }
            const De = [
              [-12, -2],
              [12, -4],
              [0, -10]
            ];
            for (const [pe, Oe] of De)
              o.drawSolidDiamond(
                e,
                w + pe,
                me + Oe,
                2,
                s,
                s.GOLD.hi,
                s.GOLD.mid,
                s.K3
              );
          } else {
            e.fillStyle = s.K0, e.fillRect(w - 5, me - 2, 11, 5), e.fillRect(w - 2, me - 5, 5, 11), e.fillStyle = re.dark, e.fillRect(w - 4, me - 1, 9, 3), e.fillRect(w - 1, me - 4, 3, 9), e.fillStyle = re.mid, e.fillRect(w - 4, me - 1, 8, 2), e.fillRect(w - 1, me - 4, 2, 8), e.fillStyle = re.hi, e.fillRect(w - 4, me - 1, 8, 1), e.fillRect(w - 1, me - 4, 1, 8), e.fillStyle = s.K3, e.fillRect(w - 1, me - 1, 3, 3);
            const Ee = [
              [-11, 4],
              [11, -2]
            ];
            for (const [De, pe] of Ee) {
              const Oe = Math.round(me + pe - Re * 6);
              o.drawSolidDiamond(e, w + De, Oe, 2, s, re.hi, re.mid, s.K3);
            }
          }
        }
      }
      return;
    }
    if (m === "status_seal") {
      if (f >= 0) {
        const ue = a.recipe.weaponVariant || a.weaponVariant || "rune_lock", re = o.easeOutExpo(Math.min(1, f * 2.6));
        if ((f > 0.78 ? 1 - (f - 0.78) / 0.22 : 1) <= 0.12) return;
        const Z = Math.round(l.targetX), Re = Math.round(l.targetY - 21);
        if (ue === "rune_ice_cage") {
          const Le = Math.round(o.lerp(18, 9, re)), he = Math.round(22 * re);
          R.drawFrostSpike(e, Z - Le, l.targetY, he, 3, 4, s, s.CYAN), R.drawFrostSpike(e, Z + Le, l.targetY, he, 3, -4, s, s.CYAN), re > 0.55 && o.drawSolidDiamond(e, Z, Re - 2, 4, s, s.CYAN.hi, s.CYAN.mid, s.K3);
        } else if (ue === "rune_vines") {
          const Le = Math.round(14 * re), he = [
            [-8, 0],
            [0, 2],
            [8, 4]
          ];
          for (const [X, me] of he) {
            const Ee = Re + X;
            for (let De = -Le; De <= Le; De += 2) {
              const pe = Ee + Math.round(Math.sin(De * 0.45 + me) * 1.5);
              e.fillStyle = s.K0, e.fillRect(Z + De - 1, pe - 2, 4, 5), e.fillStyle = s.GREEN.dark, e.fillRect(Z + De, pe - 1, 2, 3), e.fillStyle = s.GREEN.mid, e.fillRect(Z + De, pe - 1, 2, 1), (De & 3) === 0 && (e.fillStyle = s.RED.hi, e.fillRect(Z + De, pe - 2, 1, 1));
            }
          }
          f < 0.42 && o.drawPixelSpark(e, Z, Re, 3, s.GREEN.hi, s.K0);
        } else {
          const Le = Math.round(o.lerp(13, 0, re)), he = (X, me) => {
            const Ee = Z - me - Le, De = Z + Le;
            for (const pe of [Ee, De])
              e.fillStyle = s.K0, e.fillRect(pe - 1, X - 2, me + 2, 6), e.fillStyle = ee.dark, e.fillRect(pe, X - 1, me, 4), e.fillStyle = ee.mid, e.fillRect(pe, X - 1, me, 3), e.fillStyle = ee.hi, e.fillRect(pe, X - 1, me, 1), e.fillStyle = s.K3, e.fillRect(pe + 2, X, 1, 1), e.fillRect(pe + me - 3, X, 1, 1);
          };
          if (he(Re - 7, 13), he(Re + 6, 13), re > 0.48) {
            const X = o.easeOutExpo((re - 0.48) / 0.52), me = Math.round(Re - (1 - X) * 6);
            e.fillStyle = s.K0, e.fillRect(Z - 4, me - 8, 9, 4), e.fillStyle = s.K2, e.fillRect(Z - 3, me - 7, 7, 3), e.fillStyle = s.K0, e.fillRect(Z - 1, me - 6, 3, 2), e.fillStyle = s.K0, e.fillRect(Z - 6, me - 4, 13, 9), e.fillRect(Z - 5, me - 5, 11, 11), e.fillStyle = ee.dark, e.fillRect(Z - 5, me - 3, 11, 7), e.fillRect(Z - 4, me - 4, 9, 9), e.fillStyle = ee.mid, e.fillRect(Z - 4, me - 3, 9, 6), e.fillStyle = ee.hi, e.fillRect(Z - 4, me - 4, 9, 2), e.fillStyle = s.K3, e.fillRect(Z - 3, me - 4, 5, 1), e.fillStyle = s.K0, e.fillRect(Z - 1, me - 1, 3, 2), e.fillRect(Z, me + 1, 1, 2), f < 0.42 && o.drawPixelSpark(e, Z, me, 4, s.K3, s.K0);
          }
        }
      }
      return;
    }
    if (m === "arc_lob") {
      u > 0 && u < 1 && R.drawArcLobProjectile(
        e,
        l.fromX,
        l.fromY,
        l.targetX,
        l.targetY,
        P,
        u,
        s,
        ee,
        a.recipe.weaponVariant || a.weaponVariant || ""
      ), f >= 0 && (h === "thermal_smoke" ? R.drawSmokeBlast(
        e,
        l.targetX,
        l.targetY,
        Math.round(10 * i),
        f,
        a.beatSeed,
        s
      ) : h === "thermal_flame" ? R.drawFlamePillar(
        e,
        l.targetX,
        l.targetY,
        Math.round(32 * i),
        Math.round(9 * i),
        f,
        a.beatSeed,
        s,
        ee,
        s.GOLD
      ) : h === "caustic_mist" ? R.drawCqToxicSplash(
        e,
        l.targetX,
        l.targetY,
        f,
        i * 1.05,
        a.beatSeed ^ 2209,
        s
      ) : o.drawShockRing(
        e,
        l.targetX,
        l.targetY - 2,
        Math.round(22 * i),
        6,
        f,
        s,
        ee
      ));
      return;
    }
    if (f < 0 || a.isDotTick) return;
    const de = J.getCustomTrajectory(m);
    if (de)
      try {
        de.draw(e, {
          vw: r,
          fx: l,
          actP: f,
          preP: u,
          beat: a,
          pal: s,
          tone: ee,
          sc: i,
          isHeavy: G,
          isMiss: H,
          K: o,
          vfxOverlays: L
        });
      } catch {
      }
    else if ((ae = a.customWeaponVariant) != null && ae.rig)
      R.drawCrescentSmear(
        e,
        l.targetX - P * 2,
        C,
        Math.round(16 * i),
        Math.round(17 * i),
        P,
        f,
        s,
        ee,
        G
      ), L.push({
        kind: "weapon",
        customWeaponVariant: a.customWeaponVariant,
        fxCoord: l,
        actP: f,
        dir: P,
        sc: i,
        beat: a
      });
    else if (m === "close_slash") {
      const ue = a.recipe.weaponKeyOverride || a.weaponKey || "blade_sword", re = a.recipe.weaponVariant || a.weaponVariant || "";
      R.drawCrescentSmear(
        e,
        l.targetX - P * 3,
        C,
        Math.round((18 + f * 4) * i),
        Math.round((20 + f * 4) * i),
        P,
        f,
        s,
        ee,
        G
      ), o.drawWith1pxRim(
        e,
        ee.hi,
        (w) => R.drawMeleeWeaponSweep(
          w,
          l.targetX - P * 2,
          C,
          P,
          f,
          i,
          ue,
          s,
          ee,
          G,
          re
        )
      );
    } else if (m === "cross_slash") {
      const ue = a.recipe.weaponKeyOverride || a.weaponKey || "blade_saber", re = a.recipe.weaponVariant || a.weaponVariant || "";
      R.drawCrescentSmear(
        e,
        l.targetX - P * 2,
        C - 2,
        Math.round(16 * i),
        Math.round(17 * i),
        P,
        f,
        s,
        ee,
        G
      ), o.drawWith1pxRim(e, ee.hi, (w) => {
        R.drawMeleeWeaponSweep(
          w,
          l.targetX - P * 2,
          C - 2,
          P,
          f,
          i * 0.92,
          ue,
          s,
          ee,
          G,
          re
        ), f > 0.14 && R.drawMeleeWeaponSweep(
          w,
          l.targetX + P * 2,
          C + 3,
          -P,
          o.clamp((f - 0.14) / 0.86, 0, 1),
          i * 0.85,
          ue,
          s,
          ee,
          !1,
          re
        );
      }), f > 0.14 && R.drawCrescentSmear(
        e,
        l.targetX + P * 2,
        C + 3,
        Math.round(14 * i),
        Math.round(15 * i),
        -P,
        o.clamp((f - 0.14) / 0.86, 0, 1),
        s,
        ee,
        !1
      );
    } else if (m === "linear_thrust") {
      const ue = a.recipe.weaponVariant || a.weaponVariant || "";
      o.drawWith1pxRim(
        e,
        ee.hi,
        (re) => R.drawThrustCone(
          re,
          l.fromX,
          x,
          l.targetX,
          C,
          f,
          P,
          i,
          s,
          ee,
          !1,
          ue
        )
      );
    } else if (m === "rapier_thrust") {
      const ue = a.recipe.weaponVariant || a.weaponVariant || "";
      o.drawWith1pxRim(
        e,
        ee.hi,
        (re) => R.drawThrustCone(
          re,
          l.fromX,
          x - 1,
          l.targetX,
          C - 1,
          f,
          P,
          i * 0.94,
          s,
          ee,
          !0,
          ue
        )
      );
    } else if (m === "point_burst") {
      const ue = a.recipe.weaponVariant || a.weaponVariant || "";
      o.drawWith1pxRim(
        e,
        ee.hi,
        (re) => R.drawKineticBurst(re, l.targetX, C, P, f, i, s, ee, ue)
      );
    } else if (m === "arrow_shot") {
      const ue = a.recipe.weaponVariant || a.weaponVariant || "";
      o.drawWith1pxRim(
        e,
        s.K3,
        (re) => R.drawArrowProjectile(
          re,
          l.fromX,
          x,
          l.targetX,
          C,
          P,
          f,
          i,
          s,
          ee,
          0,
          6,
          !0,
          ue
        )
      );
    } else if (m === "crossbow_bolt") {
      const ue = a.recipe.weaponVariant || a.weaponVariant || "";
      o.drawWith1pxRim(
        e,
        s.K3,
        (re) => R.drawCrossbowBolt(
          re,
          l.fromX,
          x,
          l.targetX,
          C,
          P,
          f,
          i,
          s,
          ee,
          0,
          ue
        )
      );
    } else if (m === "ballistic_scatter") {
      const ue = a.recipe.weaponVariant || a.weaponVariant || "";
      R.drawMuzzleScatter(
        e,
        l.fromX,
        x,
        l.targetX,
        C,
        P,
        f,
        i,
        a.beatSeed,
        s,
        ee,
        2 + a.intensityTier,
        ue
      );
    } else if (m === "arcane_bolt") {
      const ue = a.recipe.weaponVariant || a.weaponVariant || "";
      o.drawWith1pxRim(e, s.K3, (re) => {
        f < 0.6 && R.drawMaterializedStaff(re, l.fromX, x, P, 1 - f, s, ee, ue), R.drawArcaneBolt(
          re,
          l.fromX,
          x,
          l.targetX,
          C,
          P,
          f,
          i,
          a.beatSeed,
          s,
          ee,
          h
        );
      });
    } else if (m === "arrow_volley") {
      const ue = a.recipe.weaponVariant || a.weaponVariant || "", re = [
        { dy: -6, d: 0, arc: 10 },
        { dy: 0, d: 0.1, arc: 6 },
        { dy: 5, d: 0.2, arc: 8 }
      ];
      o.drawWith1pxRim(e, s.K3, (w) => {
        f < 0.65 && R.drawMaterializedBow(
          w,
          l.fromX,
          x - 2,
          P,
          0,
          f < 0.24 ? 1 - f / 0.24 : 0,
          s,
          ee,
          ue
        );
        for (const Z of re) {
          const Re = o.clamp((f - Z.d) / 0.72, 0, 1);
          Re > 0 && Re < 1 && R.drawArrowProjectile(
            w,
            l.fromX,
            x,
            l.targetX,
            C,
            P,
            Re,
            i * 0.9,
            s,
            ee,
            Z.dy,
            Z.arc,
            !1,
            ue
          );
        }
      });
    } else if (m === "multi_beam") {
      const ue = a.recipe.weaponVariant || a.weaponVariant || "";
      o.drawWith1pxRim(e, s.K3, (re) => {
        f < 0.62 && R.drawMaterializedStaff(re, l.fromX, x, P, 1 - f, s, ee, ue), R.drawSpellBarrage(
          re,
          l.fromX,
          x,
          l.targetX,
          C,
          P,
          f,
          i,
          h,
          a.beatSeed,
          s,
          ee,
          Math.max(3, a.intensityTier + 1),
          ue
        );
      });
    } else if (m === "hammer_smash") {
      const ue = a.recipe.weaponVariant || a.weaponVariant || "";
      R.drawHammerWeapon(
        e,
        l.targetX,
        l.targetY,
        P,
        f,
        i,
        s,
        ee,
        a.intensityTier,
        oe,
        Q,
        ue
      );
    } else if (m === "sky_drop")
      o.drawWith1pxRim(
        e,
        s.K3,
        (ue) => R.drawSkyDropWeapon(
          ue,
          l.targetX,
          l.targetY,
          P,
          f,
          i,
          h,
          a.beatSeed,
          s,
          ee,
          G
        )
      );
    else if (m === "chain_zigzag") {
      const ue = Math.floor(f * 10), re = a.beatSeed + ue * 29 >>> 0, w = l.fromX + P * 8, Z = x - 2;
      if (f < 0.42 && o.drawPixelSpark(e, w, Z, f < 0.2 ? 4 : 2, s.K3, s.K0), R.drawAngularLightning(e, w, Z, l.targetX, C, re, s, ee, G, f, {
        branches: G ? 3 : 2
      }), f > 0.08 && f < 0.78) {
        const Re = o.clamp((f - 0.08) / 0.7, 0, 1);
        R.drawAngularLightning(
          e,
          w,
          Z + (G ? -5 : 4),
          l.targetX,
          C + (G ? 6 : -4),
          re ^ 66,
          s,
          s.CYAN,
          !1,
          Re,
          { branches: 1, amp: 6, noEndSpark: !0 }
        );
      }
      if (f >= 0.18 && f < 0.8) {
        const Re = o.clamp((f - 0.18) / 0.62, 0, 1);
        Re < 0.55 && o.drawShockRing(
          e,
          l.targetX,
          l.targetY - 2,
          Math.round(14 * i),
          4,
          Re / 0.55,
          s,
          s.CYAN
        );
      }
    } else if (m === "tether_lash") {
      const ue = a.recipe.weaponVariant || a.weaponVariant || "";
      o.drawWith1pxRim(
        e,
        ee.hi,
        (re) => R.drawTetherLash(
          re,
          l.fromX,
          l.fromY,
          l.targetX,
          l.targetY,
          P,
          f,
          s,
          ee,
          ue
        )
      );
    } else if (m === "shadow_rend") {
      const ue = a.recipe.weaponVariant || a.weaponVariant || "warp_claws";
      if (ue === "warp_eye") {
        const re = Math.sin(o.clamp(f, 0, 1) * Math.PI), w = Math.round(l.targetX), Z = Math.round(C), Re = Math.max(3, Math.round(13 * i * re)), Le = Math.max(2, Math.round(7 * i * re));
        for (let he = -Re; he <= Re; he++) {
          const X = Math.max(
            0,
            Math.round(Le * Math.cos(he / Math.max(1, Re) * Math.PI * 0.5))
          );
          e.fillStyle = s.K0, e.fillRect(w + he, Z - X - 2, 1, X * 2 + 5), e.fillStyle = s.VIOLET.mid, e.fillRect(w + he, Z - X - 1, 1, X * 2 + 3), e.fillStyle = s.K0, e.fillRect(w + he, Z - X, 1, X * 2 + 1);
        }
        re > 0.35 && (e.fillStyle = s.RED.mid, e.fillRect(w - 3, Z - 3, 7, 7), e.fillStyle = s.RED.hi, e.fillRect(w - 2, Z - 2, 5, 5), e.fillStyle = s.K0, e.fillRect(w, Z - 3, 1, 7), e.fillStyle = s.K3, e.fillRect(w - 1, Z - 1, 1, 2));
      } else if (ue === "warp_fracture") {
        const re = Math.round(l.targetX), w = Math.round(C), Z = f > 0.65 ? 1 - (f - 0.65) / 0.35 : 1;
        if (Z > 0.15) {
          const Re = [
            { dy: -8, sh: 5 * P, w: 18 },
            { dy: 0, sh: -6 * P, w: 22 },
            { dy: 8, sh: 4 * P, w: 16 }
          ];
          for (const Le of Re) {
            const he = Math.round(Le.w * i * o.easeOutExpo(Math.min(1, f * 2.5))), X = re + Math.round(Le.sh * Z), me = w + Le.dy;
            e.fillStyle = s.K0, e.fillRect(X - he, me - 2, he * 2, 5), e.fillStyle = s.VIOLET.dark, e.fillRect(X - he + 1, me - 1, he * 2 - 2, 3), e.fillStyle = s.K3, e.fillRect(X - he + 2, me, he * 2 - 4, 1);
          }
          f < 0.4 && o.drawPixelSpark(e, re, w, 5, s.K3, s.K0);
        }
      } else {
        const re = [
          { off: -8, delay: 0, tilt: 0.92, thick: 2.2 },
          { off: 0, delay: 0.07, tilt: 1.04, thick: 2.7 },
          { off: 8, delay: 0.14, tilt: 0.95, thick: 2.2 }
        ];
        for (const w of re) {
          const Z = o.clamp((f - w.delay) / (1 - w.delay), 0, 1);
          if (Z <= 0.02) continue;
          const Re = o.easeOutExpo(Math.min(1, Z * 2.4)), Le = Z > 0.62 ? 1 - (Z - 0.62) / 0.38 : 1, he = Math.max(6, Math.round(21 * Re * i));
          for (let X = 0; X <= he; X++) {
            const me = X / he * 2 - 1, Ee = (1 - me * me) * 3.2 * P, De = Math.round(
              l.targetX + me * 11.5 * i * P * w.tilt + Ee + w.off * 0.55
            ), pe = Math.round(C + me * 13.5 * i + w.off * 0.4), Oe = Math.max(1, Math.round((1 - me * me) * w.thick * Le));
            e.fillStyle = X % 2 === 0 ? ee.hi : ee.mid, e.fillRect(De - Oe - 1, pe, Oe * 2 + 2, 1), Oe >= 2 && (e.fillStyle = s.K0, e.fillRect(De - Oe + 1, pe, Oe * 2 - 1, 1));
          }
        }
      }
    }
    if (h === "voltaic_arc" && f < 0.76) {
      const ue = o.clamp(f / 0.76, 0, 1), re = a.beatSeed + Math.floor(ue * 8) * 19 >>> 0;
      R.drawAngularLightning(
        e,
        l.targetX - 13,
        C - 11,
        l.targetX + 13,
        C + 11,
        re,
        s,
        s.CYAN,
        !1,
        ue,
        {
          segs: 4,
          amp: 4.5,
          branches: 1,
          noEndSpark: !0
        }
      ), ue > 0.14 && ue < 0.82 && R.drawAngularLightning(
        e,
        l.targetX + 11,
        C - 9,
        l.targetX - 11,
        C + 9,
        re ^ 85,
        s,
        s.GOLD,
        !1,
        o.clamp((ue - 0.14) / 0.68, 0, 1),
        { segs: 4, amp: 3.5, branches: 0, noEndSpark: !0 }
      );
    } else if (h === "cryo_shard" && f < 0.7)
      R.drawFrostSpike(
        e,
        l.targetX,
        l.targetY,
        Math.round(18 * i * Math.sin(f * Math.PI)),
        3,
        2,
        s,
        s.CYAN
      );
    else if (h === "caustic_mist" && m !== "arc_lob" && a.recipe.impact !== "toxic_bloom")
      R.drawCqToxicSplash(e, l.targetX, l.targetY, f, i * 0.9, a.beatSeed ^ 3153, s);
    else if (h === "holy_light" && f < 0.74) {
      const ue = Math.sin(o.clamp(f / 0.74, 0, 1) * Math.PI), re = Math.max(4, Math.round(15 * i * ue)), w = Math.max(2, Math.round(re * 0.48)), Z = Math.round(l.targetX), Re = Math.round(C);
      e.fillStyle = s.K0, e.fillRect(Z - 2, Re - re - 1, 5, re * 2 + 3), e.fillRect(Z - re - 1, Re - 2, re * 2 + 3, 5), e.fillStyle = s.GOLD.mid, e.fillRect(Z - 1, Re - re, 3, re * 2 + 1), e.fillRect(Z - re, Re - 1, re * 2 + 1, 3);
      const Le = [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1]
      ];
      for (const [he, X] of Le)
        o.drawPxLine(
          e,
          Z + he * 2,
          Re + X * 2,
          Z + he * w,
          Re + X * w,
          s.GOLD.hi,
          1
        );
      e.fillStyle = s.K3, e.fillRect(Z, Re - re, 1, re * 2 + 1), e.fillRect(Z - re, Re, re * 2 + 1, 1), e.fillRect(Z - 1, Re - 1, 3, 3);
    } else h === "thermal_flame" && m !== "arc_lob" && f < 0.65 ? R.drawFlamePillar(
      e,
      l.targetX,
      l.targetY,
      Math.round(22 * i),
      Math.round(6 * i),
      f / 0.65,
      a.beatSeed ^ 153,
      s,
      s.RED,
      s.GOLD
    ) : h === "thermal_smoke" && m !== "arc_lob" && f < 0.65 && o.drawDitheredCloud(
      e,
      l.targetX,
      C - 4,
      Math.round(8 * i),
      (1 - f) * 0.85,
      s.K2,
      s.K0
    );
    const le = J.getCustomMaterial(h);
    if (le != null && le.overlay)
      try {
        le.overlay(e, { fx: l, actP: f, beat: a, pal: s, tone: ee, sc: i, K: o, vfxOverlays: L });
      } catch {
      }
  }
  function j(e, r, m, h, f, u, a, l, s, c) {
    if (r === "none" || h <= 0 || h >= 0.92) return;
    const i = u.targetY - 22, G = K(m, a, l);
    if (r === "flame_spire")
      m === "thermal_flame" ? R.drawFlamePillar(
        e,
        u.targetX,
        u.targetY,
        Math.round(28 * s),
        Math.round(7 * s),
        h,
        f.beatSeed ^ 1041,
        a,
        G,
        a.GOLD
      ) : R.drawSmokeBlast(
        e,
        u.targetX,
        u.targetY,
        Math.round(8 * s),
        h,
        f.beatSeed ^ 1041,
        a
      );
    else if (r === "shock_ring")
      o.drawShockRing(
        e,
        u.targetX,
        u.targetY - 2,
        Math.round((22 + f.intensityTier * 5) * s),
        Math.round(6 * s),
        h,
        a,
        G
      );
    else if (r === "cross_star") {
      if (h < 0.74) {
        const H = o.clamp(h / 0.74, 0, 1), L = Math.round(u.targetX), P = Math.round(i);
        if (H < 0.42) {
          const oe = o.easeOutExpo(H / 0.42), x = Math.max(3, Math.round((c ? 8 : 6) * s * (1 - H * 0.55)));
          for (let C = -x; C <= x; C++) {
            const ee = Math.max(0, x - Math.abs(C));
            e.fillStyle = a.K0, e.fillRect(L - ee - 1, P + C, ee * 2 + 3, 1), e.fillStyle = Math.abs(C) < x * 0.45 ? a.K3 : G.hi, e.fillRect(L - ee, P + C, ee * 2 + 1, 1);
          }
          oe > 0.3 && o.drawPixelSpark(e, L, P, x + 2, a.K3, a.K0);
        }
        const I = Math.round((5 + o.easeOutCubic(H) * (c ? 14 : 11)) * s), Q = 1 - H;
        for (let oe = 0; oe < 6; oe++) {
          const x = oe / 6 * Math.PI * 2 + (f.beatSeed & 7) * 0.25, C = Math.round(L + Math.cos(x) * I), ee = Math.round(P + Math.sin(x) * I * 0.85), de = Q > 0.45 && oe % 2 === 0 ? 2 : 1;
          e.fillStyle = a.K0, e.fillRect(C - 1, ee - 1, de + 2, de + 2), e.fillStyle = oe % 2 === 0 ? a.K3 : G.hi, e.fillRect(C, ee, de, de);
        }
      }
    } else if (r === "prism_shatter") {
      if (h < 0.76) {
        const H = o.clamp(h / 0.76, 0, 1), L = Math.round(u.targetX), P = Math.round(i);
        H < 0.34 && o.drawPixelSpark(e, L, P, Math.round(6 * s), a.K3, a.K0);
        const I = Math.round((5 + o.easeOutCubic(H) * 16) * s);
        for (let Q = 0; Q < 6; Q++) {
          const oe = Q / 6 * Math.PI * 2 + 0.35 + H * 0.4, x = Math.round(L + Math.cos(oe) * I), C = Math.round(P + Math.sin(oe) * I * 0.82), ee = H < 0.65 && Q % 2 === 0 ? 2 : 1;
          o.drawSolidDiamond(e, x, C, ee, a, G.hi, G.mid), e.fillStyle = a.K3, e.fillRect(x, C - Math.min(1, ee), 1, 1);
        }
      }
    } else if (r === "arc_web") {
      if (h < 0.78) {
        const H = o.clamp(h / 0.78, 0, 1), L = f.beatSeed + Math.floor(H * 9) * 17 >>> 0;
        H < 0.36 && o.drawPixelSpark(e, u.targetX, i, c ? 6 : 4, a.K3, a.K0), R.drawAngularLightning(
          e,
          u.targetX - 15,
          i - 12,
          u.targetX + 15,
          i + 12,
          L,
          a,
          G,
          c,
          H,
          {
            segs: 5,
            amp: 4.5,
            branches: 2,
            noEndSpark: !0
          }
        ), R.drawAngularLightning(
          e,
          u.targetX + 14,
          i - 11,
          u.targetX - 14,
          i + 11,
          L ^ 59,
          a,
          a.CYAN,
          !1,
          H,
          { segs: 4, amp: 4, branches: 1, noEndSpark: !0 }
        );
      }
    } else if (r === "toxic_bloom")
      R.drawCqToxicSplash(e, u.targetX, u.targetY, h, s, f.beatSeed ^ 1969, a);
    else if (r === "shadow_rift" && h < 0.82) {
      const H = Math.sin(o.clamp(h / 0.82, 0, 1) * Math.PI), L = Math.max(5, Math.round((12 + f.intensityTier * 2.5) * s * H)), P = Math.max(2, Math.round(L * 0.42)), I = Math.round(u.targetX), Q = Math.round(i);
      for (let x = -L; x <= L; x++) {
        const C = 1 - Math.abs(x) / L, ee = Math.max(0, Math.round(P * C * C)), de = Q + x;
        e.fillStyle = a.K0, e.fillRect(I - ee - 3, de, ee * 2 + 7, 1), e.fillStyle = a.VIOLET.dark, e.fillRect(I - ee - 2, de, ee * 2 + 5, 1), e.fillStyle = Math.abs(x) < L * 0.45 ? a.RED.mid : a.VIOLET.hi, e.fillRect(I - ee - 1, de, ee * 2 + 3, 1), ee >= 1 && (e.fillStyle = a.K0, e.fillRect(I - ee + 1, de, Math.max(1, ee * 2 - 1), 1));
      }
      e.fillStyle = a.K3, e.fillRect(
        I,
        Q - Math.max(1, Math.round(L * 0.38)),
        1,
        Math.max(3, Math.round(L * 0.76))
      );
      const oe = Math.round(L + 2 + h * 4);
      for (const x of [-oe, oe])
        e.fillStyle = a.K0, e.fillRect(I - 2, Q + x - 1, 5, 3), e.fillStyle = a.VIOLET.hi, e.fillRect(I - 1, Q + x, 3, 1);
    }
  }
  function T(e, r, m, h, f, u, a, l, s, c) {
    j(e, r, m, h, f, u, a, l, s, c), f.recipe.modifier === "double_echo" && h > 0.16 && j(
      e,
      r,
      m,
      (h - 0.16) / 0.84,
      f,
      { ...u, targetX: u.targetX + 3, targetY: u.targetY - 2 },
      a,
      a.GOLD,
      s * 0.78,
      !1
    );
  }
  function N(e, r, m, h, f, u, a, l) {
    if (m <= 0 || l <= 0) return;
    const s = f.targetX >= f.fromX ? 1 : -1, c = h.isSelf ? f.fromX : f.targetX, i = h.isSelf ? f.fromY : f.targetY;
    r === "embers_smoke" ? W(
      e,
      c,
      i - 20,
      i,
      m,
      l,
      h.beatSeed ^ 771,
      u,
      u.GOLD,
      {
        speed: 65,
        biasY: -40,
        gravity: 110
      }
    ) : r === "sparks_chips" ? W(
      e,
      c,
      i - 20,
      i,
      m,
      l,
      h.beatSeed ^ 769,
      u,
      a,
      {
        speed: 75,
        biasX: s * 12,
        gravity: 175
      }
    ) : r === "crystal_shards" ? W(
      e,
      c,
      i - 20,
      i,
      m,
      Math.min(26, l),
      h.beatSeed ^ 772,
      u,
      a,
      { speed: 54, biasY: -32, gravity: 65 }
    ) : r === "acid_drip" ? W(
      e,
      c,
      i - 16,
      i,
      m,
      l,
      h.beatSeed ^ 774,
      u,
      u.GREEN,
      {
        speed: 38,
        biasY: 14,
        gravity: 160
      }
    ) : W(
      e,
      c,
      i - 6,
      i,
      m,
      l,
      h.beatSeed ^ 776,
      u,
      a,
      {
        speed: 68,
        biasY: -44,
        gravity: 210,
        withSmoke: h.intensityTier >= 2
      }
    );
  }
  function v(e, r, m, h, f, u) {
    if (m < h - 0.02 || m > h + 0.5) return;
    const a = o.clamp((m - h) / 0.44, 0, 1), l = r.targetSide === "foe" ? -1 : 1, s = f.targetX + l * 15, c = f.targetY - 22;
    if (r.outcome === "miss" && r.missKind === "deflect") {
      const i = o.clamp(a / 0.78, 0, 1);
      if (i < 1) {
        R.drawWrapShield(
          e,
          "bulwark",
          f.targetX,
          f.targetY,
          l,
          0.35 + i * 0.65,
          i,
          u,
          u.GOLD,
          {
            fade: i > 0.72 ? 1 - (i - 0.72) / 0.28 : 1
          }
        );
        const G = s + l * 5, H = c - 1;
        i < 0.4 && o.drawPixelSpark(
          e,
          G,
          H,
          Math.round(5 * (1 - i / 0.4) + 2),
          u.K3,
          u.K0
        );
        const L = [
          [-0.95, 14],
          [0.85, 12],
          [-0.35, 16],
          [0.32, 13],
          [-0.65, 10]
        ];
        for (let P = 0; P < L.length; P++) {
          const I = L[P];
          if (!I) continue;
          const [Q, oe] = I, x = Math.round(oe * o.easeOutCubic(i)), C = G + Math.round(Math.cos(Q) * x * l), ee = H + Math.round(Math.sin(Q) * x + i * i * 7);
          e.fillStyle = u.K0, e.fillRect(C - 1, ee - 1, 4, 4), e.fillStyle = P % 2 === 0 ? u.K3 : u.GOLD.hi, e.fillRect(C, ee, 2, 2);
        }
      }
      return;
    }
    if (r.outcome === "miss" && r.missKind === "resist") {
      o.drawShockRing(e, f.targetX, f.targetY - 2, 18, 5, a, u, u.CYAN), a < 0.55 && o.drawPixelSpark(
        e,
        f.targetX,
        c,
        Math.max(2, Math.round(5 * (1 - a / 0.55))),
        u.CYAN.hi,
        u.K0
      );
      return;
    }
    if (r.fullAbsorb) {
      R.drawWrapShield(
        e,
        r.recipe.shieldStyle,
        f.targetX,
        f.targetY,
        l,
        0.36 + a * 0.64,
        a,
        u,
        r.defenseEvent === "vehicle_absorb" ? u.GOLD : u.CYAN,
        { fade: a > 0.68 ? 1 - (a - 0.68) / 0.32 : 1 }
      );
      return;
    }
    if (r.shieldBroken || r.vehicleBroken) {
      const i = r.vehicleBroken ? u.GOLD : u.CYAN;
      a < 0.36 && R.drawWrapShield(
        e,
        "bulwark",
        f.targetX,
        f.targetY,
        l,
        0.5,
        a * 2,
        u,
        i,
        {
          fade: 1 - a / 0.36,
          cracking: !0
        }
      ), W(
        e,
        s,
        c,
        f.targetY,
        a * 0.68,
        9,
        r.beatSeed ^ (r.vehicleBroken ? 42761 : 47082),
        u,
        i,
        { speed: 95, biasY: -36, gravity: 145 }
      );
    }
    if (r.trueDmg && r.outcome !== "miss" && a < 0.86) {
      const i = o.clamp(a / 0.86, 0, 1), G = -l, H = Math.round(f.targetX), L = Math.round(c), P = K(r.recipe.material, u, u.VIOLET), I = ["steel", "kinetic_shock"].includes(r.recipe.material) ? u.VIOLET.hi : P.hi;
      if (i < 0.62) {
        const oe = 1 - i / 0.62, x = s, C = Math.max(3, Math.round(oe * 9));
        for (let ee = -8; ee <= 8; ee++) {
          const de = ee > 3 ? Math.max(1, 4 - (ee - 3)) : 4;
          o.fillBayer(e, x - de, L + ee, de * 2 + 1, 1, C, u.CYAN.dark), e.fillStyle = u.CYAN.hi, e.fillRect(x - de, L + ee, 1, 1), e.fillRect(x + de, L + ee, 1, 1);
        }
        e.fillStyle = u.CYAN.hi, e.fillRect(x - 4, L - 9, 9, 1);
      }
      const Q = (oe, x, C, ee, de, le, ae) => {
        if (de <= 0.12) return;
        const ue = 22;
        for (let re = 0; re < ue; re++) {
          const w = re / ue * Math.PI * 2, Z = Math.round(oe + Math.cos(w) * C), Re = Math.round(x + Math.sin(w) * ee);
          de < 0.5 && (re & 1) === 1 || (e.fillStyle = u.K0, e.fillRect(Z - 1, Re - 1, 3, 3));
        }
        for (let re = 0; re < ue; re++) {
          const w = re / ue * Math.PI * 2, Z = Math.round(oe + Math.cos(w) * C), Re = Math.round(x + Math.sin(w) * ee);
          de < 0.5 && (re & 1) === 1 || (e.fillStyle = Math.cos(w) * G > 0 ? le : ae, e.fillRect(Z, Re, 1, 1));
        }
      };
      if (i < 0.58) {
        const oe = o.easeOutExpo(Math.min(1, i / 0.3));
        Q(
          s,
          L,
          Math.round(2 + oe * 2),
          Math.round(5 + oe * 7),
          1 - i / 0.58,
          u.K3,
          u.VIOLET.hi
        );
      }
      if (i >= 0.08 && i < 0.84) {
        const oe = o.clamp((i - 0.08) / 0.76, 0, 1), x = o.easeOutExpo(Math.min(1, oe * 1.9)), C = Math.round(
          o.lerp(s + G * 4, H + G * 4, o.easeOutCubic(Math.min(1, oe * 2.2)))
        );
        Q(
          C,
          L,
          Math.round(3 + x * 4),
          Math.round(7 + x * 9),
          1 - oe,
          I,
          u.VIOLET.mid
        );
      }
      if (i < 0.76) {
        const oe = o.easeOutExpo(Math.min(1, i * 3.4)), x = Math.round(o.lerp(13, 4, oe));
        if ((i > 0.52 ? 1 - (i - 0.52) / 0.24 : 1) > 0.15) {
          const ee = [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ];
          for (const [de, le] of ee) {
            const ae = H + de * x, ue = L + le * x;
            e.fillStyle = u.K0, e.fillRect(ae - (de > 0 ? 4 : 1), ue - 1, 6, 3), e.fillRect(ae - 1, ue - (le > 0 ? 4 : 1), 3, 6), e.fillStyle = i < 0.28 ? u.K3 : I, e.fillRect(ae - (de > 0 ? 3 : 0), ue, 4, 1), e.fillRect(ae, ue - (le > 0 ? 3 : 0), 1, 4);
          }
          i < 0.4 && (e.fillStyle = u.K0, e.fillRect(H - 3, L - 3, 7, 7), e.fillStyle = u.VIOLET.mid, e.fillRect(H - 2, L - 2, 5, 5), o.drawPixelSpark(e, H, L, 4, u.K3, u.K0));
        }
      }
    }
  }
  function E(e, r, m, h, f, u, a, l = 18, s = 112) {
    const c = r.artifact;
    if (!c || m < 0.03 || m > 0.58) return;
    const i = m < 0.13 ? o.easeOutCubic((m - 0.03) / 0.1) : 1, G = m > 0.48 ? 1 - (m - 0.48) / 0.1 : 1, H = o.clamp(i * G, 0, 1);
    if (H <= 0.05) return;
    const L = [a.K2, a.GREEN.mid, a.CYAN.mid, a.VIOLET.mid, a.GOLD.mid], P = [a.K3, a.GREEN.hi, a.CYAN.hi, a.VIOLET.hi, a.GOLD.hi], I = L[c.qualityTier] ?? a.K2, Q = P[c.qualityTier] ?? a.K3, oe = o.getTone(a, r.toneKey);
    e.save(), e.globalAlpha = H, e.font = '900 8.5px "JetBrains Mono","PingFang SC",monospace';
    const C = `${c.name.length > 9 ? `${c.name.slice(0, 9)}…` : c.name}${c.charges ? ` [${c.charges}]` : ""}`, ee = Math.ceil(e.measureText(C).width), de = c.fieldHazard ? `${c.modeLabel}·${c.fieldHazard.label}` : r.weaponLabel || c.modeLabel, le = Math.min(
      Math.max(88, u - 12),
      26 + Math.max(ee, Math.ceil(e.measureText(de).width)) + 10
    ), ae = 22, ue = o.clamp(Math.round(h - le / 2), 6, Math.max(6, u - le - 6)), re = Math.max(l, s - ae - 4), w = o.clamp(Math.round(f - 102 - (1 - i) * 6), l, re), Z = Math.max(32, le - 28);
    e.fillStyle = a.K0, e.fillRect(ue, w, le, ae), e.strokeStyle = I, e.lineWidth = 1.5, e.strokeRect(ue + 0.5, w + 0.5, le - 1, ae - 1), e.fillStyle = a.K1, e.fillRect(ue + 2, w + 2, 18, 18), e.imageSmoothingEnabled = !1, c.customIconRig && _e(e, c.customIconRig, ue + 11, w + 11, 16, 16) || o.drawMatrix16(e, c.iconKey, ue + 3, w + 3, a, oe, 1), e.fillStyle = Q, e.textAlign = "left", e.textBaseline = "middle", e.fillText(C, ue + 24, w + 7.5, Z), e.font = '800 7.5px "JetBrains Mono","PingFang SC",monospace', e.fillStyle = a.K2, e.fillText(de, ue + 24, w + 16, Z), e.restore();
  }
  function $(e, r, m, h, f, u, a, l, s, c, i, G) {
    if (!a || u >= 0.78) return;
    const H = m.side === "foe" && !m.isDotTick, L = u < 0.14 ? o.easeOutCubic(o.clamp(u / 0.14, 0, 1)) : 1, P = u > 0.64 ? 1 - o.easeInQuad(o.clamp((u - 0.64) / 0.14, 0, 1)) : 1, I = Math.min(L, P);
    if (I <= 0.03) return;
    e.save();
    const Q = r < 340, oe = m.isDotTick ? "*" : m.isAssist ? "+" : H ? "<" : ">", x = Q ? c.slice(0, 4) : c, C = Math.max(66, Math.min(138, Math.round(r * (Q ? 0.36 : 0.42))));
    e.font = `${Q ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`;
    const ee = x ? Math.ceil(e.measureText(x).width) + 7 : 0;
    e.font = `${Q ? "900 8.5px" : "900 9.5px"} "JetBrains Mono","PingFang SC",monospace`;
    const de = Math.min(C, Math.ceil(e.measureText(i).width));
    e.font = '900 7.5px "JetBrains Mono",monospace';
    const le = G ? Math.ceil(e.measureText(G).width) + 11 : 0, ae = !Q && f > 1 && f <= 8, ue = ae ? f * 5 + 6 : 0, re = 12 + ee + de + le + ue, w = o.clamp(re + 14, Math.min(110, r - 12), Math.max(110, r - 12)), Z = Q ? 18 : 20, Re = Math.max(22, Math.round(o.lerp(22, w, I))), he = Math.round(r * 0.5) - Math.round(Re / 2), X = Math.round(o.lerp(3, Q ? 17 : 18, I)), me = H ? l.RED : m.isAssist ? l.GREEN : s;
    e.globalAlpha = o.clamp(I * 1.4, 0, 1), e.fillStyle = "rgba(0,0,0,0.62)", e.fillRect(he + 2, X + 2, Re, Z), e.fillStyle = l.K0, e.fillRect(he - 1, X - 1, Re + 2, Z + 2), e.fillStyle = l.K1, e.fillRect(he + 1, X + 1, Re - 2, Z - 2), e.fillStyle = l.K0, e.fillRect(he + 2, X + 2, Re - 4, Z - 4), e.fillStyle = me.mid, e.fillRect(he, X, Re, 1), e.fillRect(he, X + Z - 1, Re, 1), e.fillRect(he, X + 1, 3, Z - 2), e.fillRect(he + Re - 3, X + 1, 3, Z - 2);
    const Ee = Math.max(2, Math.round(Math.max(0, Re - 8) * o.clamp(u / 0.78, 0, 1)));
    if (e.fillStyle = l.K1, e.fillRect(he + 4, X + Z - 3, Math.max(0, Re - 8), 1), e.fillStyle = me.mid, e.fillRect(he + 4, X + Z - 3, Ee, 1), Re > 42) {
      e.save(), e.beginPath(), e.rect(he + 4, X + 1, Re - 8, Z - 4), e.clip();
      const De = X + Math.round((Z - 2) * 0.5);
      let pe = he + Math.max(6, Math.round((Re - re) * 0.5));
      if (e.font = '900 8.5px "JetBrains Mono","PingFang SC",monospace', e.textAlign = "left", e.textBaseline = "middle", e.fillStyle = me.hi, e.fillText(oe, pe, De), pe += 10, x && (e.font = `${Q ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`, e.fillStyle = l.K2, e.fillText(x, pe, De), pe += Math.ceil(e.measureText(x).width) + 6), e.font = `${Q ? "900 8.5px" : "900 9.5px"} "JetBrains Mono","PingFang SC",monospace`, e.fillStyle = l.K3, e.fillText(i, pe, De, C), pe += de + 5, G) {
        e.font = '900 7.5px "JetBrains Mono",monospace';
        const Oe = Math.ceil(e.measureText(G).width) + 7;
        e.fillStyle = l.K1, e.fillRect(pe, X + Math.round((Z - 10) * 0.5), Oe, 10), e.strokeStyle = me.mid, e.lineWidth = 1, e.strokeRect(pe + 0.5, X + Math.round((Z - 10) * 0.5) + 0.5, Oe - 1, 9), e.fillStyle = me.hi, e.fillText(G, pe + 3.5, De), pe += Oe + 5;
      }
      if (ae)
        for (let Oe = 0; Oe < f; Oe++)
          e.fillStyle = Oe === h ? me.hi : Oe < h ? l.K2 : l.K1, e.fillRect(pe + Oe * 5, X + 7.5, 3, 3);
      e.restore();
    }
    e.restore();
  }
  function _(e, r) {
    const m = !(e != null && e.isSwarm) && (e == null ? void 0 : e.sizeClass) === "colossal", h = !(e != null && e.isSwarm) && (e == null ? void 0 : e.sizeClass) === "compact", f = r ? m ? 30 : h ? 24 : 26 : m ? 36 : h ? 26 : 30, u = r ? 2 : m ? 4 : 3, a = e != null && e.isSwarm ? r ? 6 : 10 : 0;
    return Math.ceil(f * 0.5) + u + a;
  }
  function p(e, r, m, h, f) {
    const u = !!f.isCompact || e < 170, a = f.safeBox, l = Math.round(r * 0.44), s = Math.min(r - (u ? 6 : 8), a.y1), c = Math.max(l + 6, s - (u ? 6 : 7)), i = Math.round((s + c) * 0.5), G = (H, L) => {
      const P = H.length, I = Math.max(15, ...H.map((x) => _(x, u))), Q = L ? Math.max(Math.round(e * 0.58), a.x1 - I) : Math.min(Math.round(e * 0.42), a.x0 + I), oe = Math.round(L ? e * (u ? 0.62 : 0.65) : e * (u ? 0.38 : 0.35));
      return H.map((x, C) => {
        const ee = _(x, u);
        let de, le = s;
        if (P <= 1) {
          const re = u ? 0.27 : 0.28;
          de = Math.round(L ? e * (1 - re) : e * re);
        } else if (P === 2)
          de = C === 0 ? oe : Q, le = C === 0 ? s : c;
        else {
          const re = C / Math.max(1, P - 1);
          de = Math.round(o.lerp(oe, Q, re)), le = C === 0 ? s : C === 1 ? c : i;
        }
        const ae = Math.min(a.x0 + ee, Math.round(e * 0.44)), ue = Math.max(a.x1 - ee, Math.round(e * 0.56));
        return {
          x: o.clamp(de, L ? Math.round(e * 0.54) : ae, L ? ue : Math.round(e * 0.46)),
          y: le,
          halfW: ee
        };
      });
    };
    return { horizonY: l, allyPos: G(m, !1), foePos: G(h, !0) };
  }
  function n(e, r, m, h, f, u, a) {
    var $t, li, Pt, Vt, zt, vt, ni;
    const l = J.getEffectivePalette((a == null ? void 0 : a.pal) ?? o.getPal()), s = r.width, c = r.height, i = r.getContext("2d", { alpha: !1 });
    if (!i) return null;
    i.imageSmoothingEnabled = !1;
    const G = (a == null ? void 0 : a.metrics) ?? o.computeStageMetrics(m.w, m.h, s, c), H = G.safeBox, L = G.isCompact || s < 170, P = G.scale, I = u.context, Q = u.roster, oe = u.timeline, x = u.control, C = [], ee = [], de = h * 1e-3, le = oe.events.length;
    if (le === 0) return null;
    const ae = Math.floor(h / oe.beatMs), ue = ae < le, re = Math.min(le - 1, Math.max(0, ae)), w = oe.events[re];
    if (!w) return null;
    const Z = ue ? o.clamp((h - ae * oe.beatMs) / oe.beatMs, 0, 1) : 1, Re = o.getTone(l, w.toneKey), Le = w.recipe, he = Le.cadence, X = he.hitCut, me = !ue || Z >= X, Ee = me ? w.post : w.pre, De = me ? w.hazardsAfter : w.hazardsBefore, pe = w.intensity, { horizonY: Oe, allyPos: Ne, foePos: ne } = p(s, c, Q.allies, Q.foes, G), Me = w.outcome === "fumble", ke = w.outcome === "miss", we = ke || Me, Pe = w.outcome === "crit", Ke = { x: Math.round(s * 0.5), y: Math.round(c - 8), halfW: 16 }, Ge = (w.side === "ally" ? Ne[w.atkIdx] : ne[w.atkIdx]) ?? (w.side === "ally" ? Ne[0] : ne[0]) ?? Ke, Fe = w.targetSide === "foe" ? ne : Ne, Ue = Fe[w.defIdx] ?? Fe[0] ?? Ke, Xe = w.targetIdxs.map((Se, Ye) => ({
      ...Fe[Se] ?? Ue,
      ti: Se,
      delay: Ye * 0.055
    }));
    let qe = 0, je = 0;
    if (ue && !w.isSelf && !w.isAssist && !w.isDotTick && Z >= X && Z <= X + 0.24) {
      const Se = 1 - (Z - X) / 0.24;
      let Ye = pe.shake;
      if (we ? Ye = ke && w.missKind === "deflect" ? 1 : 0 : w.fullAbsorb && (Ye = 1), w.killed ? Ye = Math.max(Ye, 4) : (Pe || w.shieldBroken || w.vehicleBroken) && (Ye = Math.max(Ye, 3)), Ye > 0) {
        const ve = !!(G.isNarrow || L), it = ve ? w.killed ? 4 : Pe || w.shieldBroken ? 3 : 2 : w.killed ? 6 : Pe || w.shieldBroken ? 5 : 4, Ve = ve ? 1 : 2;
        qe = o.clamp(
          Math.round(Math.sin(h * 0.46) * Ye * P * Se),
          -it,
          it
        ), je = Ye >= 3 ? o.clamp(Math.round(-Math.min(2, Ye * 0.5) * P * Se), -Ve, Ve) : 0;
      }
    }
    const Be = o.getBakedBg(
      s,
      c,
      I.biome,
      I.atmo,
      I.indoor,
      x.seed,
      l,
      (a == null ? void 0 : a.paletteId) || o.prefs.paletteId
    );
    Be ? i.drawImage(Be, 0, 0) : (i.fillStyle = l.K0, i.fillRect(0, 0, s, c)), A(i, u, ae, Z, Ne, ne, l), O(i, De, Ne, ne, de, l, "back");
    const He = g(Le.material, l, Re);
    let Qe = null;
    if (ue)
      if (w.isSelf || w.isAssist) {
        const Se = w.defenseEvent === "support_shield";
        Qe = {
          active: !0,
          mode: "support",
          focusX: Ue.x,
          focusY: Ue.y,
          windP: o.clamp(Z / Math.max(0.1, X), 0, 1),
          intensity: 0.65,
          ramp: Se ? g("cryo_shard", l, l.CYAN) : g(
            Le.material === "holy_light" ? "holy_light" : "caustic_mist",
            l,
            l.GREEN
          )
        };
      } else Z < X ? Qe = {
        active: !0,
        mode: "windup",
        focusX: Ge.x,
        focusY: Ge.y,
        windP: o.clamp(Z / Math.max(0.05, X), 0, 1),
        intensity: 0.45 + (pe.tier >= 2 ? 0.3 : 0.1),
        ramp: w.trueDmg ? g("shadow_void", l, l.VIOLET) : He
      } : !we && Z < X + 0.3 && (Qe = {
        active: !0,
        mode: "impact",
        focusX: Ue.x,
        focusY: Ue.y,
        intensity: 0.6 * (1 - (Z - X) / 0.3),
        ramp: He
      });
    R.drawHd2dAtmosphere(i, s, c, Oe, I, de, l, Qe);
    const Je = (Se, Ye, ve) => {
      var mt, ht;
      const it = !!ve.baselineLow, Ve = {
        dx: 0,
        liftY: it ? 1 : 0,
        hitFlash: !1,
        flashHex: null,
        isActive: !1,
        afterDx: null,
        breath: Math.floor(de * (it ? 4.2 : 2.2) + Ye) % 2 === 0 ? 0 : 1,
        glintPulse: Math.floor(de * 3.4 + (ve.seed & 7)) % 5 === 0,
        healSweepP: -1
      };
      if (!ue) return Ve;
      const lt = Se === "ally" ? w.pre.allyHp[Ye] ?? 0 : w.pre.foeHp[Ye] ?? 0, ft = !w.isDotTick && w.side === Se && w.atkIdx === Ye && lt > 0, at = !w.isSelf && w.targetSide === Se && w.targetIdxs.includes(Ye), Ze = Se === "ally" ? 1 : -1;
      if (ft) {
        if (Ve.isActive = !0, Ve.breath = 0, w.isSelf && w.defenseEvent === "support_heal")
          return Ve.healSweepP = o.clamp((Z - 0.16) / 0.6, 0, 1), Ve;
        const dt = [
          "close_slash",
          "cross_slash",
          "linear_thrust",
          "rapier_thrust",
          "point_burst",
          "hammer_smash",
          "shadow_rend"
        ].includes(Le.trajectory), wt = Le.modifier === "high_drop", kt = Le.modifier === "low_sweep", st = w.isSelf || w.isAssist ? 3 : (dt ? ve.isSwarm ? 9 : 14 : 4) + (kt ? 4 : 0), ut = Math.max(2, Math.round(st * P)), bt = Math.max(1, Math.round(4 * P));
        if (Z < he.windEnd) {
          const rt = o.easeInQuad(Z / Math.max(0.05, he.windEnd));
          Ve.dx = -Math.round(rt * bt) * Ze, wt ? Ve.liftY = -Math.round(rt * 9 * P) : kt && (Ve.liftY = Math.round(rt * 2));
        } else if (Z < X + 0.24) {
          const rt = o.easeOutExpo(o.clamp((Z - he.windEnd) / 0.16, 0, 1));
          Ve.dx = Math.round(o.lerp(-bt, ut, rt)) * Ze, Ve.liftY = wt ? -Math.round(o.lerp(11 * P, 0, rt)) : kt ? 2 : -Math.round(Math.sin(rt * Math.PI * 0.65) * 4 * P), Ve.afterDx = Math.round(Ve.dx * 0.45);
        } else if (Z < 0.88) {
          const rt = o.easeOutCubic(o.clamp((Z - (X + 0.24)) / 0.2, 0, 1));
          Ve.dx = Math.round(o.lerp(ut, 0, rt)) * Ze;
        }
      }
      if (at && w.isAssist && Z >= X)
        return Ve.healSweepP = o.clamp((Z - X) / 0.45, 0, 1), Ve;
      if (at && !w.isAssist && Z >= X && Z <= 0.9) {
        const dt = o.clamp((Z - X) / 0.44, 0, 1);
        if (we)
          if (Me) Ve.dx = 0;
          else if (w.missKind === "deflect") Ve.dx = dt < 0.35 ? Ze : 0;
          else {
            const wt = Math.round(Math.max(4, 10 * P) * Math.sin(dt * Math.PI));
            Ve.dx = -wt * Ze, Ve.liftY = -2, Ve.afterDx = Math.round(-wt * 0.4 * Ze);
          }
        else if (w.fullAbsorb || w.isControl)
          Ve.dx = -Math.round(Math.max(2, 3 * P) * Math.sin(dt * Math.PI)) * Ze;
        else {
          const wt = ((mt = w.artifact) == null ? void 0 : mt.weaponWeight) === "heavy" ? 2 : ((ht = w.artifact) == null ? void 0 : ht.weaponWeight) === "light" ? -1 : 0, kt = Math.max(
            1,
            Math.round(
              (pe.knock + wt) * P * o.easeOutCubic(Math.min(1, dt * 1.6)) * (1 - Math.max(0, (dt - 0.58) / 0.42))
            )
          );
          Ve.dx = -kt * Ze, Ve.liftY = pe.lift > 0 && dt < 0.34 ? -Math.max(1, Math.round(pe.lift * P)) : 0;
          const st = Z - X, ut = !!(w.killed || Pe || w.shieldBroken || w.vehicleBroken), bt = ut ? 0.11 : pe.tier >= 2 || w.trueDmg ? 0.08 : pe.tier >= 1 ? 0.06 : 0.04;
          st >= 0 && st <= bt && (Ve.hitFlash = !0, ut && st > 0.045 ? Ve.flashHex = w.shieldBroken ? l.CYAN.hi : w.trueDmg ? l.VIOLET.hi : l.GOLD.hi : Ve.flashHex = l.K3);
        }
      }
      return Ve;
    }, xe = (Se, Ye) => Math.round(o.clampToSafeBox(Se, H.y1, Ye, 0, H).x), ze = [];
    Q.allies.forEach((Se, Ye) => {
      const ve = Ne[Ye] ?? Ke;
      ze.push({
        u: Se,
        idx: Ye,
        pos: ve,
        hp: Ee.allyHp[Ye] ?? 0,
        sh: Ee.allySh[Ye] ?? 0,
        vh: Ee.allyVh[Ye] ?? 0,
        killedHere: w.targetSide === "ally" && w.killedIdxs.includes(Ye),
        pose: Je("ally", Ye, Se)
      });
    }), Q.foes.forEach((Se, Ye) => {
      const ve = ne[Ye] ?? Ke;
      ze.push({
        u: Se,
        idx: Ye,
        pos: ve,
        hp: Ee.foeHp[Ye] ?? 0,
        sh: Ee.foeSh[Ye] ?? 0,
        vh: Ee.foeVh[Ye] ?? 0,
        killedHere: w.targetSide === "foe" && w.killedIdxs.includes(Ye),
        pose: Je("foe", Ye, Se)
      });
    }), ze.sort((Se, Ye) => Se.pos.y - Ye.pos.y), ($t = fe == null ? void 0 : fe.drawStageBackdrop) == null || $t.call(fe, i, { vw: s, vh: c, horizonY: Oe, tSec: de, pal: l, K: o, data: u });
    for (const Se of ze) {
      let Ye = 16, ve = !1;
      Se.hp <= 0 && (Se.u.zeroHpBehavior === "downed" ? (Ye = 9, ve = !0) : ue && Se.killedHere && Z >= X ? Ye = Math.round((1 - o.clamp((Z - X) / 0.36, 0, 1)) * 14) : Ye = 0);
      const it = Se.pos.halfW || _(Se.u, L), Ve = xe(Se.pos.x + Se.pose.dx, it), lt = Se.u.isSwarm && !w.isSelf && !w.isAssist && w.targetSide === Se.u.side && w.defIdx === Se.idx, ft = ue && lt && w.swarmLoss > 0 && Z >= X ? o.clamp((Z - X) / 0.38, 0, 1) : 0;
      if (Se.pose.afterDx !== null && Ye >= 16) {
        const Ze = xe(Se.pos.x + Se.pose.afterDx, it);
        U(i, Se.u, Ze, Se.pos.y, Se.hp, Se.sh, Se.vh, l, {
          ditherLv: 6,
          liftY: Se.pose.liftY,
          tSec: de,
          compact: L,
          unitIdx: Se.idx
        });
      }
      const at = Se.pose.isActive && ue && Z >= he.windEnd && Z <= X + 0.28 ? Math.sin(
        o.clamp((Z - he.windEnd) / Math.max(0.1, X + 0.28 - he.windEnd), 0, 1) * Math.PI
      ) : 0;
      if (U(i, Se.u, Ve, Se.pos.y, Se.hp, Se.sh, Se.vh, l, {
        bankOverlays: C,
        strikeKick: at,
        compact: L,
        unitIdx: Se.idx,
        scopeId: a == null ? void 0 : a.scopeId,
        ditherLv: Ye,
        isDowned: ve,
        tSec: de,
        hitFlash: Se.pose.hitFlash,
        flashHex: Se.pose.flashHex,
        isActive: Se.pose.isActive,
        liftY: Se.pose.liftY,
        breath: Se.pose.breath,
        glintPulse: Se.pose.glintPulse,
        healSweepP: Se.pose.healSweepP,
        healTone: Re,
        casualtyAnimP: ft,
        casualtyCount: w.swarmLoss
      }), Se.pose.isActive && Ye >= 16 && !ve) {
        const Ze = Math.floor(de * 7) % 2, mt = Ve, ht = Math.max(
          6,
          Math.round(Se.pos.y - (L ? 44 : 49) + Se.pose.liftY + Ze)
        ), dt = Se.u.side === "foe" ? l.RED : Re;
        i.fillStyle = l.K0, i.fillRect(mt - 3, ht - 1, 7, 3), i.fillRect(mt - 2, ht + 2, 5, 2), i.fillRect(mt - 1, ht + 4, 3, 1), i.fillStyle = dt.hi, i.fillRect(mt - 2, ht, 5, 1), i.fillRect(mt - 1, ht + 1, 3, 1), i.fillStyle = l.K3, i.fillRect(mt, ht + 2, 1, 1), o.fillBayer(i, Math.max(2, mt - 14), Math.round(Se.pos.y) - 1, 28, 2, 10, dt.mid);
      }
      Ye >= 16 && ((li = fe == null ? void 0 : fe.drawUnitOverlay) == null || li.call(fe, i, {
        unit: Se.u,
        cx: Ve,
        groundY: Se.pos.y + Se.pose.liftY,
        hp: Se.hp,
        isActive: Se.pose.isActive,
        tSec: de,
        pal: l,
        K: o
      }));
    }
    O(i, De, Ne, ne, de, l, "front");
    let Ce = null;
    if (ue) {
      const Se = {
        fromX: Ge.x,
        fromY: Ge.y,
        targetX: Ue.x,
        targetY: Ue.y
      };
      if (!(((Pt = fe == null ? void 0 : fe.drawCustomFx) == null ? void 0 : Pt.call(fe, i, {
        vw: s,
        vh: c,
        beat: w,
        beatT: Z,
        fx: Se,
        pal: l,
        tone: Re,
        tSec: de,
        K: o
      })) === !0)) {
        const ve = ((Vt = w.artifact) == null ? void 0 : Vt.weaponWeight) === "heavy" ? 1.12 : ((zt = w.artifact) == null ? void 0 : zt.weaponWeight) === "light" ? 0.9 : 1, it = o.clamp(0.72 + 0.28 * P, 0.72, 1), Ve = (we || w.fullAbsorb ? 0.8 : pe.scale) * ve * it, lt = !we && !w.fullAbsorb && pe.tier >= 2, ft = Z < he.windEnd ? o.clamp(Z / Math.max(0.05, he.windEnd), 0, 1) : -1, at = Z < X ? o.clamp((Z - 0.08) / Math.max(0.08, X - 0.08), 0, 1) : 1;
        if (D(i, s, Le.windup, ft, w, Se, l, Re, Ve), w.isActiveSkill && ft > 0.05 && ft < 1 && b(
          i,
          Se.fromX,
          Se.fromY - 22,
          ft,
          10,
          w.beatSeed ^ 1306,
          l,
          I.worldDomain === "fantasy" ? He : l.GOLD,
          Math.round(14 * Ve)
        ), w.isMultiHit && !we && !w.fullAbsorb && !w.isSelf && !w.isAssist) {
          const st = [X - 0.08, X + 0.08, X + 0.24].map(
            (ut) => o.clamp(ut, 0.16, 0.78)
          );
          st.forEach((ut, bt) => {
            const rt = Z >= ut && Z <= ut + 0.24 ? o.clamp((Z - ut) / 0.24, 0, 1) : -1;
            if (rt >= 0) {
              const Gt = {
                fromX: Se.fromX,
                fromY: Se.fromY,
                targetX: Se.targetX + (bt - 1) * 5,
                targetY: Se.targetY + (bt % 2 === 0 ? -3 : 4)
              };
              F(
                i,
                s,
                Le.trajectory,
                Le.material,
                rt,
                1,
                w,
                Gt,
                l,
                He,
                Ve * (bt === st.length - 1 ? 1.04 : 0.78),
                bt === st.length - 1 && lt,
                !1,
                ee
              ), T(
                i,
                Le.impact,
                Le.material,
                rt,
                w,
                Gt,
                l,
                He,
                Ve * (bt === st.length - 1 ? 0.96 : 0.78),
                bt === st.length - 1 && lt
              );
            }
          }), N(
            i,
            Le.aftermath,
            Z >= X ? (Z - X) * 1.05 : -1,
            w,
            Se,
            l,
            He,
            pe.debris
          );
        } else {
          const st = w.isAoe && Xe.length > 1 ? Xe : [{ x: Se.targetX, y: Se.targetY, delay: 0 }];
          st.forEach((ut, bt) => {
            const rt = Z - (ut.delay || 0), Gt = rt >= X - 0.02 && rt <= X + he.actDur ? o.clamp((rt - (X - 0.02)) / he.actDur, 0, 1) : -1, Zt = rt >= X ? (rt - X) * 1.05 : -1, Ut = {
              fromX: Se.fromX,
              fromY: Se.fromY,
              targetX: ut.x,
              targetY: ut.y
            };
            F(
              i,
              s,
              Le.trajectory,
              Le.material,
              Gt,
              at,
              w,
              Ut,
              l,
              He,
              st.length > 1 ? Ve * 0.88 : Ve,
              lt,
              we,
              ee
            ), !we && !w.fullAbsorb && !w.isSelf && !w.isAssist && T(
              i,
              Le.impact,
              Le.material,
              Gt,
              w,
              Ut,
              l,
              He,
              st.length > 1 ? Ve * 0.88 : Ve,
              lt && bt === 0
            ), N(
              i,
              Le.aftermath,
              Zt,
              w,
              Ut,
              l,
              He,
              we || w.fullAbsorb || w.isSelf || w.isAssist || w.isControl ? 0 : Math.floor(pe.debris / st.length)
            );
          });
        }
        v(i, w, Z, X, Se, l);
        const Ze = w.killed || pe.tier >= 3, mt = !!(w.shieldBroken || w.vehicleBroken), ht = Ze || mt || Pe, dt = pe.tier >= 2 || w.isAoe || w.trueDmg, wt = pe.tier >= 1;
        if (x.enableFrameBreak && !we && !w.fullAbsorb && !w.isSelf && !w.isAssist && (ht || dt || wt)) {
          const st = Ze ? 0.42 : ht ? 0.34 : dt ? 0.28 : 0.2;
          if (Z >= X && Z < X + st) {
            const ut = o.clamp((Z - X) / st, 0, 1), bt = ut > 0.6 ? 1 - (ut - 0.6) / 0.4 : 1, rt = w.vehicleBroken ? g("holy_light", l, l.GOLD) : w.shieldBroken ? g("cryo_shard", l, l.CYAN) : w.trueDmg ? g("shadow_void", l, l.VIOLET) : He, Gt = Ze ? 0.45 : Pe || mt ? 0.36 : dt ? 0.24 : 0.12, Zt = Ze || mt || Pe ? o.easeOutCubic(Math.min(1, ut * 3.5)) * bt : 0;
            if (Ce = {
              vigAlpha: Gt * bt,
              letterboxAmt: Zt,
              focusVx: Ue.x,
              focusVy: Ue.y - 20,
              ramp: rt
            }, ht) {
              const Ut = Ue.x >= Ge.x ? 1 : -1, Yt = o.clampToSafeBox(Ue.x, Ue.y - 20, 10, 10, H);
              R.drawElementalShatterShards(
                i,
                s,
                c,
                Math.round(Yt.x),
                Math.round(Yt.y),
                Ut,
                ut,
                w.beatSeed,
                P,
                rt,
                Ze
              );
            }
          }
        }
      }
    }
    o.drawWeather(i, s, c, I.weather, de, x.seed, l, x.perfTier);
    for (const Se of ze) {
      if (!Se.u.isSwarm || Se.hp <= 0) continue;
      const Ye = Math.max(
        1,
        Math.ceil(Se.hp / Math.max(1, Se.u.maxHp) * Math.max(3, Se.u.countMax))
      ), ve = Se.u.swarmState === "collapsed" || Se.hp / Math.max(1, Se.u.maxHp) <= 0.35, it = `X${Ye}`, Ve = o.measurePixelText(it, 1) + 4, lt = Se.pos.halfW || _(Se.u, L), ft = xe(Se.pos.x + Se.pose.dx, lt), at = o.clamp(Math.round(ft + (Se.u.side === "foe" ? 6 : -14)), 2, s - Ve - 2), Ze = Math.max(6, Math.round(Se.pos.y - (L ? 42 : 47) + Se.pose.liftY));
      i.fillStyle = l.K0, i.fillRect(at - 1, Ze - 1, Ve + 2, 9), i.fillStyle = ve ? l.RED.mid : l.GOLD.mid, i.fillRect(at, Ze, Ve, 1), i.fillRect(at, Ze + 6, Ve, 1), i.fillStyle = l.K0, i.fillRect(at, Ze + 1, Ve, 5), o.drawPixelText(
        i,
        it,
        at + Ve / 2,
        Ze + 3.5,
        ve ? l.RED.hi : l.GOLD.hi,
        ve ? l.RED.mid : l.K3,
        l.K0,
        1,
        "center"
      );
    }
    if (ue && Z >= X && Z <= 0.94) {
      const Se = o.clamp((Z - X) / 0.48, 0, 1), Ye = Math.round(
        Se < 0.24 ? o.easeOutExpo(Se / 0.24) * 10 : 10 - o.easeInQuad((Se - 0.24) / 0.76) * 3
      ), ve = o.clamp(
        Math.round(Ue.x),
        Math.min(22, H.x0 + 12),
        Math.max(22, s - 22)
      ), it = o.clamp(Math.round(Ue.y - (L ? 38 : 44) - Ye), 12, c - 14);
      if (w.isMultiHit && !we && !w.fullAbsorb && !w.isSelf && !w.isAssist && w.multiParts.length > 1) {
        const Ve = [X - 0.08, X + 0.08, X + 0.24].map(
          (lt) => o.clamp(lt, 0.16, 0.78)
        );
        Ve.forEach((lt, ft) => {
          if (Z < lt || Z > lt + 0.34) return;
          const at = o.clamp((Z - lt) / 0.34, 0, 1), Ze = o.clamp(
            Math.round(Ue.x + (ft - 1) * Math.round(10 * P)),
            16,
            s - 16
          ), mt = o.clamp(
            Math.round(Ue.y - 36 - ft * 4 - Math.sin(at * Math.PI) * 5),
            12,
            c - 12
          ), ht = w.multiParts[ft] ?? 1;
          o.drawPixelText(
            i,
            `-${ht}`,
            Ze,
            mt,
            l.K3,
            ft === Ve.length - 1 ? Re.hi : Re.mid,
            l.K0,
            1,
            "center"
          );
        });
      } else if (w.spawnedHazard && w.dmg === 0)
        o.drawPixelSeal(i, "FIELD", ve, it, Se, l, l.GOLD);
      else if (w.isControl)
        o.drawPixelIcon5(i, "cc", ve - 13, it - 2, l.K3, l.GOLD.hi, l.K0), o.drawPixelText(i, "LOCK", ve + 4, it, l.K3, l.GOLD.hi, l.K0, 1, "center");
      else if (w.defenseEvent === "warp_apply")
        o.drawPixelIcon5(i, "warp", ve - 13, it - 2, l.K3, l.VIOLET.hi, l.K0), o.drawPixelText(i, "WARP", ve + 4, it, l.K3, l.VIOLET.hi, l.K0, 1, "center");
      else if (w.defenseEvent === "support_shield")
        o.drawPixelIcon5(i, "shield", ve - 13, it - 2, l.K3, l.CYAN.hi, l.K0), o.drawPixelText(i, `+${w.dmg}`, ve + 4, it, l.K3, l.CYAN.hi, l.K0, 1, "center");
      else if (w.defenseEvent === "support_heal")
        o.drawPixelIcon5(i, "heal", ve - 13, it - 2, l.K3, l.GREEN.hi, l.K0), o.drawPixelText(
          i,
          `+${w.dmg}`,
          ve + 4,
          it,
          l.K3,
          l.GREEN.hi,
          l.K0,
          1,
          "center"
        );
      else if (ke) {
        const Ve = w.missKind === "deflect" ? "GUARD" : w.missKind === "resist" ? "RESIST" : "MISS", lt = w.missKind === "deflect" ? l.GOLD.hi : w.missKind === "resist" ? l.CYAN.hi : l.K2;
        o.drawPixelText(i, Ve, ve, it, l.K3, lt, l.K0, 1, "center");
      } else if (w.outcome === "fumble")
        o.drawPixelText(i, "FAIL", ve, it, l.K3, l.RED.mid, l.K0, 1, "center");
      else if (w.fullAbsorb)
        o.drawPixelIcon5(i, "shield", ve - 13, it - 2, l.K3, l.CYAN.hi, l.K0), o.drawPixelText(
          i,
          `-${w.shieldAbsorb || w.vehicleAbsorb || 0}`,
          ve + 4,
          it,
          l.CYAN.hi,
          l.CYAN.mid,
          l.K0,
          1,
          "center"
        );
      else if (w.dmg > 0) {
        const Ve = `-${w.dmg}`, lt = !L && (Pe || pe.tier >= 3) ? 2 : 1, ft = o.measurePixelText(Ve, lt), at = Math.ceil(ft / 2), Ze = at + (w.trueDmg || Pe ? 9 : 2), mt = at + 2, ht = Math.ceil(5 * lt / 2) + 2, dt = H.x0 + Ze, wt = H.x1 - mt, kt = dt <= wt ? o.clamp(Math.round(Ue.x), dt, wt) : Math.round((H.x0 + H.x1) * 0.5), st = o.clamp(
          it,
          Math.max(12, H.y0 + ht),
          Math.max(12, H.y1 - ht)
        );
        Pe && Se < 0.45 && o.drawPixelSpark(
          i,
          kt,
          st,
          Math.round(9 * P * (1 - Se)),
          l.GOLD.hi,
          l.K0
        ), w.trueDmg ? o.drawPixelIcon5(
          i,
          "true_d",
          kt - at - 8,
          st - 2,
          l.K3,
          l.VIOLET.hi,
          l.K0
        ) : Pe && o.drawPixelIcon5(i, "crit", kt - at - 8, st - 2, l.K3, Re.hi, l.K0), o.drawPixelText(
          i,
          Ve,
          kt,
          st,
          l.K3,
          w.trueDmg ? l.VIOLET.hi : Pe || pe.tier >= 2 ? Re.hi : Re.mid,
          l.K0,
          lt,
          "center"
        );
      } else
        o.drawPixelText(i, "FX", ve, it, l.K3, Re.hi, l.K0, 1, "center");
      if (Z >= X + 0.16) {
        const Ve = o.clamp((Z - (X + 0.16)) / 0.24, 0, 1), lt = Math.round(c * 0.5);
        w.killed ? o.drawPixelSeal(
          i,
          w.zeroHpBehavior === "downed" ? "DOWN" : "KO",
          s * 0.5,
          lt,
          Ve,
          l,
          Re
        ) : w.vehicleBroken ? o.drawPixelSeal(i, "ARMOR", s * 0.5, lt, Ve, l, l.GOLD) : w.shieldBroken ? o.drawPixelSeal(i, "BREAK", s * 0.5, lt, Ve, l, l.CYAN) : w.trueDmg ? o.drawPixelSeal(
          i,
          Pe ? "TRUE CRIT" : "TRUE",
          s * 0.5,
          lt,
          Ve,
          l,
          l.VIOLET
        ) : Pe && o.drawPixelSeal(i, "CRIT", s * 0.5, lt, Ve, l, Re);
      }
    }
    const { w: nt, h: St } = m, et = s * 2, Dt = c * 2, Ot = Math.floor((nt - et) / 2), At = Math.floor((St - Dt) / 2), Qt = { x0: Ot + 2, y0: At + 2, x1: Ot + et - 2, y1: At + Dt - 2 };
    if (e.fillStyle = l.K0, e.fillRect(0, 0, nt, St), e.save(), e.translate(qe * 2, je * 2), e.imageSmoothingEnabled = !1, e.drawImage(r, 0, 0, s, c, Ot, At, et, Dt), C.length > 0)
      for (const Se of C)
        try {
          const Ye = Ot + Se.slotX * 2, ve = At + Se.slotY * 2, it = !!((vt = Se.entry.meta) != null && vt.overflow);
          e.save(), it || (e.beginPath(), e.rect(Ye, ve, 40, 40), e.clip());
          const Ve = Se.downed ? "downed" : Se.hitFlash ? "hit" : Se.strikeKick > 0.05 ? "attack" : "idle", lt = Se.downed ? 1 : Se.hitFlash ? 0.25 : o.clamp(Se.strikeKick || 0, 0, 1), ft = it ? L ? 46 : 58 : 38;
          typeof Se.entry.drawSprite == "function" ? Se.entry.drawSprite(
            e,
            Ye + 20,
            ve + 39,
            l,
            Se.tone,
            {
              tSec: de,
              phase: Ve,
              progress: lt,
              breath: Se.breath || 0,
              strikeKick: Se.strikeKick || 0
            },
            {
              maxDrawW: ft,
              maxDrawH: ft,
              hitFlash: Se.hitFlash,
              flipX: Se.isFoe,
              integerSnap: !0,
              safeRect: it ? Qt : null
            }
          ) : Se.entry.rig && _e(e, Se.entry.rig, Ye + 20, ve + 20, ft, ft, {
            tSec: de,
            progress: lt,
            flipX: Se.isFoe,
            alpha: Se.downed ? 0.55 : 1
          }), e.restore();
        } catch {
        }
    if (ee.length > 0)
      for (const Se of ee)
        try {
          Se.kind === "weapon" ? ge(e, Ot, At, Se) : S(e, Ot, At, et, Dt, Se);
        } catch {
        }
    e.restore(), Ce && R.drawHd2dImpactVignette(
      e,
      nt,
      St,
      Ot + Ce.focusVx * 2,
      At + Ce.focusVy * 2,
      Ce,
      l
    ), e.save(), e.translate(qe, je);
    const gt = I.round.initiativeLabel ? ` · ${I.round.initiativeLabel}` : "", pt = L ? `${I.round.roundTag} // ${Q.allies.length}V${Q.foes.length}${gt}` : `${I.round.roundTag} // ${Q.allies.length}V${Q.foes.length} · ${I.worldDomainLabel}${gt}`, tt = Math.max(84, Math.floor(nt * (L ? 0.56 : 0.62))), _t = Math.max(54, Math.floor(nt * (L ? 0.36 : 0.34)));
    o.drawCornerBadge(e, pt, l, Re, tt), o.drawComicText(
      e,
      `${I.biomeLabel}·${I.indoor ? "室内" : I.atmoLabel}·${I.weatherLabel}`,
      nt - 6,
      10,
      l.K2,
      l.K0,
      "right",
      `${L ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`,
      2,
      _t
    );
    const It = (a == null ? void 0 : a.tickerStyle) ?? "tactical";
    ue && w.artifact && E(
      e,
      w,
      Z,
      Ot + Ge.x * 2,
      At + Ge.y * 2,
      nt,
      l,
      It === "tactical" ? L ? 38 : 42 : 18,
      St
    );
    const ii = (w.isDotTick ? w.defName ?? "" : w.atkName ?? "").slice(0, 6), Bt = String(w.move || "").slice(0, L ? 10 : 12);
    let yt = "";
    w.killed ? yt = w.zeroHpBehavior === "downed" ? "DOWN" : "KO" : w.isAssist ? yt = "ASSIST" : w.isControl ? yt = "CC" : w.defenseEvent === "warp_apply" ? yt = "WARP" : w.spawnedHazard ? yt = "FIELD" : w.outcome === "crit" ? yt = "CRIT" : w.outcome === "miss" ? yt = w.missKind === "deflect" ? "GUARD" : w.missKind === "resist" ? "RESIST" : "MISS" : w.trueDmg ? yt = "TRUE" : w.isAoe && (yt = "AOE");
    const jt = ((ni = w.roll) == null ? void 0 : ni.advantageDelta) ?? 0;
    if (jt > 0 ? yt = yt ? `ADV·${yt}` : "ADV+" : jt < 0 && (yt = yt ? `DIS·${yt}` : "DIS-"), It === "tactical")
      $(
        e,
        nt,
        w,
        re,
        le,
        Z,
        ue,
        l,
        Re,
        ii,
        Bt,
        yt
      );
    else if (It === "float" && ue && Z >= 0.06 && Z <= 0.78) {
      const Se = Math.min(84, nt - 12), Ye = o.clamp(
        Math.round(Ot + Ge.x * 2 - Se * 0.5),
        6,
        Math.max(6, nt - Se - 6)
      ), ve = Math.max(24, At + Ge.y * 2 - 96);
      e.fillStyle = l.K0, e.fillRect(Ye, ve - 8, Se, 15), e.strokeStyle = Re.mid, e.lineWidth = 1, e.strokeRect(Ye + 0.5, ve - 7.5, Se - 1, 14), o.drawComicText(
        e,
        Bt,
        Ye + Se * 0.5,
        ve,
        Re.hi,
        l.K0,
        "center",
        '900 8.5px "JetBrains Mono","PingFang SC",monospace',
        1.5,
        Se - 6
      );
    } else {
      const Se = Math.max(2, Math.round((nt - 28) * Z));
      e.fillStyle = l.K1, e.fillRect(0, St - 2, nt - 26, 2), e.fillStyle = Re.mid, e.fillRect(0, St - 2, Se, 2);
    }
    return e.restore(), {
      adapterLabel: I.adapterLabel,
      worldDomainLabel: I.worldDomainLabel,
      beatIdx: re,
      beatNum: re + 1,
      beatTotal: le,
      inActive: ue,
      postImpact: me,
      snap: Ee,
      activeHazards: De,
      move: w.move,
      weaponLabel: Le.weaponVariantLabel || w.weaponVariantLabel || w.weaponLabel || "",
      toneKey: w.toneKey,
      actionTopology: w.actionTopology,
      statusTag: w.spawnedHazard ? w.spawnedHazard.label : w.isControl ? w.controlLabel ?? "控场" : w.isAssist ? "友方支援" : pe.label,
      recipeLabels: Le.labels,
      routeTier: w.routeTier || ""
    };
  }
  const d = () => {
    if (o.clearBackdropCache(), o.releaseCanvas(te), te = null, se = null, ie = 0, ye = 0, ce) {
      try {
        ce.dispose();
      } catch {
      }
      ce = null;
    }
  };
  return {
    BIOME_KEYS: Li,
    LABELS: Rt,
    CADENCE_PROFILES: ui,
    createNonRepeatingDeck: Ie,
    normalizeData: z,
    parse: z,
    getDurationMs: V,
    getPreviewMs: t,
    getTriggers: B,
    renderFrame: n,
    render: n,
    clearCache: d,
    dispose: d
  };
}
const gl = "4.0.0-pure-universal-dna";
function kn(y, o, R) {
  return Math.max(o, Math.min(R, y));
}
function Ni(y, o = kn) {
  const R = String(y ?? ""), k = R.match(/(?:MaxHP|HP|生命值?)\s*[:：=]?\s*(\d+)/i), J = R.match(/(?:AC|护甲|防御)\s*[:：=]?\s*(\d+)/i), q = R.match(/(?:DC|难度|威压)\s*[:：=]?\s*(\d+)/i), fe = k ? $e(k[1], 0) : 0, ce = J ? $e(J[1], 0) : 0, te = q ? $e(q[1], 0) : 0, se = /平民|非战|无武装|普通人/.test(R) && fe === 0 || fe === 0 && ce === 0 && te === 0;
  let ie = 18;
  se || (ie = o(Math.round(fe * 0.62 + ce * 1.45 + te * 1.25), 22, 100), fe >= 80 && (ie = Math.max(ie, 88)));
  const ye = [];
  return fe > 0 && ye.push(`HP ${fe}`), ce > 0 && ye.push(`AC ${ce}`), te > 0 && ye.push(`DC ${te}`), { hp: fe, ac: ce, dc: te, isCivilian: se, threat: ie, statPills: ye };
}
function Rl(y) {
  const o = {
    personality: "",
    speechStyle: "",
    quote: "",
    appearance: "",
    relation: "",
    status: ""
  };
  if (!Array.isArray(y)) return o;
  for (const R of y) {
    const k = String((R == null ? void 0 : R.k) ?? "").trim(), J = String((R == null ? void 0 : R.v) ?? "").trim();
    !k || !J || (/性格底色|性格|气质/.test(k) ? o.personality = J : /语言风格|口吻|语态/.test(k) ? o.speechStyle = J : /典型台词|台词|语录|口头禅/.test(k) ? o.quote = J : /外观|武装|外貌|装束|特征/.test(k) ? o.appearance = o.appearance ? `${o.appearance} ${J}` : J : /关系|态度|好感|阵营变化/.test(k) ? o.relation = J : /状态|伤势|阶段/.test(k) && (o.status = J));
  }
  return o;
}
function Ii(y, o, R, k, J, q) {
  const fe = [
    y.target,
    y.camp,
    y.role,
    y.panel,
    (y.keywords || []).join(" "),
    (y.details || []).map((ye) => `${ye.k} ${ye.v}`).join(" ")
  ].join(" "), ce = yi(fe, /载具|装甲|机甲/.test(fe)), te = /男|少年|大叔|硬汉/.test(fe) ? "male" : /中性|学者|未知/.test(fe) ? "universal" : "female", se = /目镜|护目|赛博|扫光/.test(fe) ? "visor_scan" : /眼罩|独眼|战损/.test(fe) ? "scarred" : /觉醒|亮瞳|发光/.test(fe) ? "glow" : /冷峻|冷酷|漠然/.test(fe) ? "cold" : te === "male" || /坚毅|严肃/.test(fe) ? "determined" : "smile", ie = /浮空|漂浮|悬浮/.test(fe) ? "float" : /倒地|重伤|昏迷/.test(fe) ? "downed" : "stand";
  return {
    bodyRig: "human",
    headBase: te,
    hairSlot: "none",
    headSlot: "none",
    faceSlot: se,
    garbSlot: "neutral",
    handSlot: "none",
    backSlot: "none",
    blushMode: te === "male" ? "none" : "auto",
    colorTheme: "NEUTRAL",
    auraSlot: "none",
    poseState: ie,
    iconKey: q.classifyWeaponIcon(y.role, fe, ""),
    arch: ce
  };
}
function ul(y, o, R, k) {
  const J = `${y.camp} ${y.role} ${(y.keywords || []).join(" ")}`, q = !!(R != null && R.hasFantasy);
  if (k && k.mode === "change") {
    const fe = k.primaryKind;
    if (fe === "camp_flip") return y.isEnemy ? "RED" : "CYAN";
    if (fe === "role_evolve") return q ? "GOLD" : "CYAN";
    if (fe === "relation_shift") return "GREEN";
    if (fe === "status_shift") return k.isRecovery ? "GREEN" : "RED";
  }
  return y.isEnemy ? q && /暗影|亡灵|深渊|诅咒|幽影|灵体/.test(J) && !/红|血|火|炎|魔王/.test(J) ? "VIOLET" : "RED" : /友方|同伴|盟友/.test(y.camp) ? /光明|圣焰|太阳|金/.test(J) ? "GOLD" : /自然|药|医|游侠|森|治愈/.test(J) ? "GREEN" : /骑士|剑|圣|先锋|卫|铁壁|翼装/.test(J) ? "CYAN" : "GOLD" : q && /秘|占|灵|影/.test(J) ? "VIOLET" : /绯|红|双刃/.test(J) ? "RED" : /医|药|商|森/.test(J) ? "GREEN" : "GOLD";
}
function Ln(y, o, R) {
  return R && R.mode === "change" ? R.primaryKind === "camp_flip" ? "boss_rift" : R.primaryKind === "role_evolve" ? "heroic_cut" : R.primaryKind === "status_shift" ? "crisis_shift" : "dossier" : o.threat >= 82 || /首领|BOSS|魔王|领主|统帅|霸主/i.test(`${y.role} ${y.target}`) ? "boss_rift" : o.isCivilian || /掌柜|侦探|学者|医师|商人|平民/.test(`${y.role} ${y.panel}`) ? "dossier" : y.isEnemy || /骑士|剑士|战士|先锋|猎手|刺客|游侠|翼装/.test(y.role) ? "heroic_cut" : "dossier";
}
function Dn(y, o, R) {
  if (R && R.mode === "change") {
    if (R.primaryKind === "camp_flip") return "MANIC_SPIKE";
    if (R.primaryKind === "role_evolve") return "RESONANT_SINE";
    if (R.primaryKind === "status_shift")
      return R.isRecovery ? "RESONANT_SINE" : "GLITCH_NOISE";
    if (R.primaryKind === "relation_shift") return "RESONANT_SINE";
  }
  return y === "boss_rift" || o.threat >= 80 ? "MANIC_SPIKE" : y === "heroic_cut" ? "SQUARE_DATA" : "HEARTBEAT";
}
function Tn(y, o, R, k, J) {
  var Ie;
  const q = !!k.isBaselineLost, fe = k.modeOverride || "auto";
  if (q || fe === "debut")
    return {
      mode: "debut",
      isBaselineLost: q,
      primaryKind: null,
      isRecovery: !1,
      changeKinds: [],
      changes: [],
      prevProfile: null
    };
  let ce = null;
  const te = (Ie = k.prevStat) == null ? void 0 : Ie.角色;
  if (J.isObj(k.prevParsed))
    ce = Ti(k.prevParsed, k.scene || {});
  else if (J.isObj(te) && y.coreName) {
    const Te = te[y.target] ?? te[y.coreName];
    if (Te != null) {
      const z = String(Te), V = z.split(/[|｜]/).map((t) => t.trim()).filter(Boolean);
      ce = Ti(
        {
          target: y.target,
          coreName: y.coreName,
          camp: /敌方|敌对/.test(z) ? "敌方" : /友方|盟友|同伴/.test(z) ? "友方" : "中立",
          role: V[0] || y.role,
          panel: V.find((t) => /HP|AC|DC/i.test(t)) || "",
          keywords: V.slice(1, 4),
          details: [{ k: "档案快照", v: z }]
        },
        {}
      );
    }
  }
  if (!ce)
    return {
      mode: "debut",
      isBaselineLost: !1,
      primaryKind: null,
      isRecovery: !1,
      changeKinds: [],
      changes: [],
      prevProfile: null
    };
  const se = Ni(ce.panel, J.clamp), ie = Rl(ce.details), ye = [], _e = /* @__PURE__ */ new Set();
  let ge = !1;
  if (ce.camp && y.camp && ce.camp !== y.camp && (_e.add("camp_flip"), ye.push({
    field: "阵营",
    prev: ce.camp,
    cur: y.camp,
    toneKey: y.isEnemy ? "RED" : "CYAN"
  })), ce.role && y.role && ce.role !== y.role && (_e.add("role_evolve"), ye.push({ field: "职阶", prev: ce.role, cur: y.role, toneKey: "GOLD" })), se.hp !== o.hp || se.ac !== o.ac || se.dc !== o.dc) {
    const Te = se.hp > 0 && o.hp < se.hp;
    Te && o.hp <= Math.max(4, Math.round(se.hp * 0.35)) ? _e.add("status_shift") : _e.add("panel_upgrade"), ye.push({
      field: "面板",
      prev: ce.panel || "平民",
      cur: y.panel || "平民",
      toneKey: Te ? "RED" : "GOLD"
    });
  }
  ie.relation !== R.relation && (ie.relation || R.relation) && (_e.add("relation_shift"), ye.push({
    field: "关系",
    prev: ie.relation || "初识",
    cur: R.relation || "变化",
    toneKey: "GREEN"
  })), ie.status !== R.status && (ie.status || R.status) && (_e.add("status_shift"), ge = /恢复|痊愈|振作|站起|苏醒/.test(R.status) && !/重伤|濒死|倒地/.test(R.status), ye.push({
    field: "状态",
    prev: ie.status || "正常",
    cur: R.status || "变化",
    toneKey: ge ? "GREEN" : "RED"
  })), k.forceChangeKind && k.forceChangeKind !== "auto" && (_e.add(k.forceChangeKind), ye.length || ye.push({ field: "状态", prev: "旧态", cur: "新态", toneKey: "GOLD" }));
  const S = Array.from(_e);
  if (!S.length && fe !== "change")
    return {
      mode: "debut",
      isBaselineLost: !1,
      primaryKind: null,
      isRecovery: !1,
      changeKinds: [],
      changes: [],
      prevProfile: null
    };
  const be = [
    "camp_flip",
    "role_evolve",
    "status_shift",
    "relation_shift",
    "panel_upgrade"
  ];
  return {
    mode: "change",
    isBaselineLost: !1,
    primaryKind: k.forceChangeKind && k.forceChangeKind !== "auto" ? k.forceChangeKind : be.find((Te) => _e.has(Te)) || S[0] || "role_evolve",
    isRecovery: ge,
    changeKinds: S,
    changes: ye.slice(0, 3),
    prevProfile: ce,
    prevMetrics: se,
    prevTraits: ie
  };
}
function On(y = {}, o, R) {
  var r, m;
  const {
    parsed: k,
    scene: J = {},
    floorCtx: q = {},
    statData: fe = null,
    prevStat: ce = null,
    prevParsed: te = null,
    controlOverrides: se = {}
  } = y, ie = Ti(k, J), ye = Ni(ie.panel, o.clamp), _e = Rl(ie.details), ge = Array.isArray(se.worldPacks) && se.worldPacks.length ? se.worldPacks : R.getEnabledPackIds(), S = R.composeEnvelope(ge), be = R.getEnabledPacks(ge), Ae = be.map((h) => h.id), Ie = be.map((h) => h.label), Te = Ie.join(" + ") || "默认", z = S.hasFantasy ? "arcane" : "grounded", V = xl(q.timebarText || ""), t = fe == null ? void 0 : fe.环境, B = o.isObj(t) ? t : {}, M = String(B.地点 || V.loc || J.loc || "旧城区石街").trim(), Y = String(B.地点简记 || B.场景简记 || "").trim(), U = String(B.时间 || V.time || "").trim(), A = Pi(M, Y, U, J), O = typeof J.seed == "number" ? J.seed >>> 0 : o.hash32(`${ie.target}|${ie.camp}|${ie.role}|${M}`), W = typeof se.geneSeed == "number" ? se.geneSeed >>> 0 : O, b = Tn(
    ie,
    ye,
    _e,
    {
      prevParsed: te,
      prevStat: ce,
      scene: J,
      isBaselineLost: !!q.isBaselineLost,
      modeOverride: se.modeOverride || "auto",
      forceChangeKind: se.changeKindOverride || "auto"
    },
    o
  ), g = Ii(ie, ye, _e, S, W, o), K = o.isObj(se.dnaLock) ? se.dnaLock : {}, D = (h, f) => h && h !== "auto" ? h : f, F = {
    bodyRig: D(K.bodyRig, g.bodyRig),
    headBase: D(K.headBase, g.headBase || "female"),
    hairSlot: D(K.hairSlot, g.hairSlot || "none"),
    headSlot: D(K.headSlot, g.headSlot),
    faceSlot: D(K.faceSlot, g.faceSlot),
    garbSlot: D(K.garbSlot, g.garbSlot),
    handSlot: D(K.handSlot, g.handSlot),
    auraSlot: D(K.auraSlot, g.auraSlot),
    poseState: D(K.poseState, g.poseState),
    legsSlot: D(K.legsSlot, "auto"),
    backSlot: D(K.backSlot, g.backSlot || "none"),
    blushMode: D(K.blushMode, g.blushMode || "auto"),
    colorTheme: D(K.colorTheme, g.colorTheme || "NEUTRAL"),
    iconKey: g.iconKey,
    arch: g.arch
  };
  let j = null, T = null;
  b.mode === "change" && b.prevProfile && b.prevMetrics && b.prevTraits && (j = Ii(
    b.prevProfile,
    b.prevMetrics,
    b.prevTraits,
    S,
    W ^ 20899,
    o
  ), T = ul(
    b.prevProfile,
    b.prevMetrics,
    S,
    null
  ));
  const N = ul(ie, ye, S, b), v = se.layoutLock && se.layoutLock !== "auto" ? se.layoutLock : Ln(ie, ye, b), E = se.waveLock && se.waveLock !== "auto" ? se.waveLock : Dn(v, ye, b), $ = b.mode === "debut" && (v === "boss_rift" || ye.threat >= 82) || b.mode === "change" && (b.primaryKind === "camp_flip" || b.primaryKind === "role_evolve"), _ = {
    debut: ie.isEnemy ? ye.threat >= 82 ? "BOSS" : "HOSTILE" : /友方|同伴|盟友/.test(ie.camp) ? "ALLY" : "RECORD",
    camp_flip: ie.isEnemy ? "BETRAY" : "ALLIED",
    role_evolve: "EVOLVE",
    status_shift: b.isRecovery ? "RECOVER" : F.poseState === "downed" ? "DOWN" : "WOUND",
    relation_shift: "BOND",
    panel_upgrade: "UPGRADE"
  }, p = b.mode === "change" && b.primaryKind ? _[b.primaryKind] || "SHIFT" : _.debut, n = b.mode === "change" ? `CHAR // ${String(b.primaryKind || "SHIFT").toUpperCase()}` : `CHAR // ${v === "boss_rift" ? "MENACE" : ie.isEnemy ? "HOSTILE" : "ENTRY"}`, d = b.mode === "change", e = d ? [
    { phase: "prev_hold", startMs: 0, endMs: 420, label: "旧态站场" },
    {
      phase: "shift_peak",
      startMs: 420,
      endMs: 740,
      label: "形态/阵营蜕变",
      hitStopMs: $ ? 68 : 42,
      frameBreak: $
    },
    { phase: "settled", startMs: 740, endMs: 1850, label: "新态定格落章", sealAtMs: 880 }
  ] : [
    { phase: "entry_drop", startMs: 0, endMs: 340, label: "骨骼跃入落地" },
    {
      phase: "pose_strike",
      startMs: 340,
      endMs: 620,
      label: "亮武定格",
      hitStopMs: $ ? 72 : 32,
      frameBreak: $
    },
    { phase: "settled", startMs: 620, endMs: 1650, label: "厚牌展开落章", sealAtMs: 720 }
  ];
  return {
    context: {
      floorId: typeof q.floorId == "number" ? q.floorId : -1,
      kind: "character",
      seed: O,
      geneSeed: W,
      activeWorldPacks: Ae,
      worldPackLabels: Ie,
      worldDomain: z,
      worldDomainLabel: Te,
      biome: A.biome === "auto" ? "town" : A.biome,
      indoor: A.indoor,
      atmo: A.atmo === "auto" ? ie.isEnemy && ye.threat >= 80 ? "war" : "night" : A.atmo,
      weather: A.weather === "auto" ? ie.isEnemy && ye.threat >= 80 ? "embers" : "dust" : A.weather,
      loc: M,
      locSummary: Y,
      time: U
    },
    roster: {
      character: {
        ...ie,
        metrics: ye,
        traits: _e,
        spriteDna: F,
        toneKey: N,
        stageVariant: v,
        waveform: E,
        sealText: p,
        badgeText: n
      }
    },
    timeline: {
      mode: b.mode,
      beatMs: d ? 620 : 550,
      durationMs: d ? 1850 : 1650,
      events: e
    },
    delta: {
      characterDiff: {
        mode: b.mode,
        isBaselineLost: b.isBaselineLost,
        primaryKind: b.primaryKind,
        isRecovery: b.isRecovery,
        changeKinds: b.changeKinds,
        changes: b.changes,
        prevSpriteDna: j,
        prevToneKey: T,
        prevCamp: ((r = b.prevProfile) == null ? void 0 : r.camp) || "",
        prevRole: ((m = b.prevProfile) == null ? void 0 : m.role) || ""
      }
    },
    control: {
      parserVersion: gl,
      engineVersion: fi,
      paletteId: o.prefs.paletteId,
      perfTier: o.prefs.perfTier,
      playbackSpeed: typeof se.playbackSpeed == "number" ? se.playbackSpeed : 1,
      enableFrameBreak: typeof se.enableFrameBreak == "boolean" ? se.enableFrameBreak : !o.prefs.reduceMotion,
      cqColorMode: se.cqColorMode || "cq_orig",
      outlineMode: se.outlineMode || "auto",
      outlineRatio: typeof se.outlineRatio == "number" ? o.clamp(se.outlineRatio, 0.1, 0.4) : 0.2,
      animPreset: se.animPreset || "theater",
      plaquePreview: !!se.plaquePreview,
      customRig: se.customRig || null,
      dnaLock: K,
      layoutLock: se.layoutLock || "auto",
      waveLock: se.waveLock || "auto"
    }
  };
}
function bl(y, o) {
  return {
    PARSER_VER: gl,
    parsePanelMetrics: (R) => Ni(R, y.clamp),
    decodeSpriteDna: (R, k, J, q, fe) => Ii(R, k, J, q, fe, y),
    normalizeCharacterScene: (R) => On(R, y, o)
  };
}
function pl(y) {
  try {
    const o = y.getEnabledPackIds();
    if (Array.isArray(o) && o.length > 0 && o[0]) return String(o[0]);
  } catch {
  }
  return "";
}
function An(y, o, R, k) {
  if (!k) return null;
  try {
    const J = String(y || "").trim(), q = Mi(J) || J;
    if (!J && !q) return null;
    const fe = o || pl(R), ce = q && q !== J ? [q, J] : [q || J];
    if (typeof k.getSpriteToken == "function") {
      if (fe)
        for (const ie of ce) {
          const ye = k.getSpriteToken(`${fe}::${ie}`);
          if (ye) return ye;
        }
      for (const ie of ce) {
        const ye = k.getSpriteToken(ie);
        if (ye) return ye;
      }
    }
    const te = k.listSpriteTokens();
    if (!Array.isArray(te) || te.length === 0) return null;
    const se = (ie) => {
      for (const ye of te)
        if (ye.id === ie || ye.name === ie || Array.isArray(ye.aliases) && ye.aliases.includes(ie)) return ye;
      return null;
    };
    if (fe)
      for (const ie of ce) {
        const ye = se(`${fe}::${ie}`);
        if (ye) return ye;
      }
    for (const ie of ce) {
      const ye = se(ie);
      if (ye) return ye;
    }
    return null;
  } catch {
    return null;
  }
}
function Si(y, o, R, k) {
  function J() {
    return pl(o);
  }
  function q(ce, te = "") {
    return An(ce, te, o, R);
  }
  function fe(ce, te = {}) {
    if (!ce) return { used: "none" };
    const se = String(te.name || "Hero").trim(), ie = Math.round(te.cx ?? 48), ye = Math.round(te.cy ?? 60), _e = Math.max(1, Number(te.scale || 1)), ge = te.facing === -1 ? -1 : 1, S = String(te.pose || "idle"), be = Number(te.tSec || 0), Ae = te.pal || y.getPal(), Ie = te.toneKey || "GOLD", Te = y.getTone(Ae, Ie), z = String(te.archetype || "human"), V = Number(te.seed || y.hash32(se)), t = te.scopeId || J(), B = Math.round((te.maxDrawW || 30) * _e), M = Math.round((te.maxDrawH || 32) * _e), Y = !!te.hdMain || M >= 44, U = Math.max(1, Math.round(te.renderP || (Y ? 4 : 2))), A = te.integerSnap !== void 0 ? !!te.integerSnap : Y, O = te.safeRect || null, W = Y ? 2 : 1, b = S === "victory" ? -Math.round(Math.abs(Math.sin(be * 7.5)) * 3 * W) : S === "walk" ? -Math.round(Math.abs(Math.sin(be * 9)) * 1.5 * W) : 0, g = S === "hurt" ? Math.round(Math.sin(be * 18) * 2 * W) : 0, D = {
      idle: "idle",
      walk: "idle",
      cast: "attack",
      victory: "float",
      hurt: "hit"
    }[S] || "idle", F = q(se, t);
    if (k)
      try {
        const e = {
          seed: V,
          archetype: z,
          arch: z,
          poseState: S === "victory" ? "float" : "stand"
        }, r = {
          tSec: be,
          phase: D,
          breath: Math.sin(be * 4.2) > 0,
          strikeKick: S === "cast" ? 0.65 : 0,
          landSquash: 0,
          animPreset: S === "victory" ? "float" : "idle"
        };
        return k.drawRigOnMainCtx(
          ce,
          e,
          ie + g,
          ye + b,
          Ae,
          Te,
          Ie,
          r,
          {
            customRig: F != null && F.rig ? F.rig : null,
            maxDrawW: B,
            maxDrawH: M,
            renderP: U,
            integerSnap: A,
            safeRect: O,
            flipX: ge === -1,
            outlineMode: "cq02",
            cqColorMode: te.cqColorMode || (Y ? "cq_orig" : "mvu"),
            hitFlash: S === "hurt" && Math.sin(be * 24) > 0.4
          }
        ), { used: F != null && F.rig ? "sprite_bank_rig" : "cq_proc_rig", scopeId: t };
      } catch {
      }
    const j = Y ? Math.max(1, Math.min(3, Math.floor(Math.min(B, M) / 26) || 2)) : 1, T = 20, N = (T + 6) * j, v = (T + 8) * j;
    let E = ie + g, $ = ye + b;
    if (O && y.isObj(O)) {
      const e = Number.isFinite(Number(O.x0)) ? Number(O.x0) : 0, r = Number.isFinite(Number(O.y0)) ? Number(O.y0) : 0, m = Number.isFinite(Number(O.x1)) ? Number(O.x1) : e + N, h = Number.isFinite(Number(O.y1)) ? Number(O.y1) : r + v;
      E = y.clamp(
        E,
        e + Math.ceil(N * 0.5),
        Math.max(e + Math.ceil(N * 0.5), m - Math.ceil(N * 0.5))
      ), $ = y.clamp(
        $,
        r + Math.ceil(v * 0.85),
        Math.max(r + Math.ceil(v * 0.85), h)
      );
    }
    const _ = Math.round(E / j - T / 2), p = Math.round($ / j - T * 0.82), n = (Number(V) || 1) >>> 0, d = {
      shoulder: n % 8,
      head: (n >>> 3) % 12,
      glint: (n >>> 7) % 7,
      prop: (n >>> 10) % 6
    };
    return ce.save(), ce.imageSmoothingEnabled = !1, j !== 1 && ce.scale(j, j), y.drawBeveledCard(ce, _ - 3, p - 3, T + 6, T + 8, Ae, Te, {
      active: S === "victory"
    }), y.drawPortrait20(
      ce,
      d,
      _,
      p,
      ge === -1,
      Ae,
      Te,
      { breath: Math.sin(be * 4.2) > 0 },
      z
    ), ce.restore(), { used: "portrait20_fallback", scopeId: t };
  }
  return {
    resolveActiveScopeId: J,
    resolveBankEntry: q,
    drawActorToken: fe
  };
}
const In = "3.1.0-pure-cq-lazy";
function ml(y) {
  return y === "none" || y === "cq02" || y === "px1" || y === "selout" || y === "rim";
}
function Bn(y) {
  return structuredClone(y);
}
function gi(y, o, R) {
  const k = bl(y, o);
  let J = null, q = null, fe = null, ce = 0, te = 0, se = null;
  const ie = /* @__PURE__ */ new Map();
  function ye() {
    return J || (J = Bi()), J;
  }
  function _e(b, g) {
    return q || (q = y.createOffscreen(b, g)), q && (q.width !== b || q.height !== g) && (q.width = b, q.height = g), q;
  }
  function ge() {
    if (y.releaseCanvas(q), y.releaseCanvas(se), q = null, fe = null, ce = 0, te = 0, se = null, J)
      try {
        J.clearCache();
      } catch {
      }
  }
  function S(b, g, K, D, F, j, T, N, v = {}) {
    const E = ye(), { rig: $, paletteOverride: _ } = Qi(g, F, j, T, {
      cqColorMode: v.cqColorMode || "cq_orig",
      customRig: v.customRig || null,
      blinking: !!N.blinking,
      scanStep: N.scanStep || 0
    }), p = Yl($, N, g ?? {}), n = v.perfTier || y.prefs.perfTier, d = v.renderP || (n === "eco" ? 2 : 4);
    let e = v.outlineMode && v.outlineMode !== "auto" && ml(v.outlineMode) ? v.outlineMode : ml($.outlineMode) ? $.outlineMode : "none", r = v.outlineColor || void 0;
    v.rimHex && e !== "rim" && (e = "rim", r = v.rimHex);
    const m = typeof v.outlineRatio == "number" ? v.outlineRatio : $.outlineRatio || 0.2;
    let h = _;
    if (v.hitFlash) {
      h = {};
      for (const C of Object.keys(p.palette || {}))
        h[C] = F.K3;
    }
    const f = E.renderToBuffer(p, {
      pixelScale: d,
      paletteOverride: h,
      outlineMode: e,
      outlineRatio: m,
      outlineColor: r
    }), u = !!(f.bbox && f.bbox.maxY >= f.bbox.minY), a = _e(f.width, f.height);
    if (!a || !b)
      return {
        rig: p,
        outlineMode: e,
        width: f.width,
        height: f.height,
        bbox: f.bbox,
        hasPixels: u
      };
    const l = a.getContext("2d");
    if (!l)
      return {
        rig: p,
        outlineMode: e,
        width: f.width,
        height: f.height,
        bbox: f.bbox,
        hasPixels: u
      };
    (!fe || ce !== f.width || te !== f.height) && (fe = l.createImageData(f.width, f.height), ce = f.width, te = f.height), fe.data.set(f.data), l.putImageData(fe, 0, 0);
    const s = v.maxDrawH || 74, c = v.maxDrawW || 86, i = Math.min(s / (p.stageH || 32), c / (p.stageW || 32)), G = s <= 44 || c <= 44 ? 1 : 1.5;
    let H;
    if (v.integerSnap !== !1 && i >= 1) {
      const C = Math.min(3, Math.floor(i));
      H = C >= 2 && C / i >= 0.72 ? C : Math.max(G, Math.min(2.6, Math.round(i * 2) / 2));
    } else
      H = Math.max(G, Math.min(2.6, Math.round(i * 2) / 2));
    const L = Math.round(f.width / d * H), P = Math.round(f.height / d * H), I = u ? (f.bbox.maxY + 1) / f.height : 0.92, Q = u ? (f.bbox.minX + f.bbox.maxX) * 0.5 / f.width : 0.5;
    let oe = Math.round(K - L * Q), x = Math.round(D - P * I);
    if (v.safeRect && y.isObj(v.safeRect)) {
      const C = v.safeRect, ee = Number.isFinite(Number(C.x0)) ? Number(C.x0) : 0, de = Number.isFinite(Number(C.y0)) ? Number(C.y0) : 0, le = Number.isFinite(Number(C.x1)) ? Number(C.x1) : ee + L, ae = Number.isFinite(Number(C.y1)) ? Number(C.y1) : de + P;
      oe = le - ee >= L ? y.clamp(oe, ee, le - L) : Math.round((ee + le - L) * 0.5), x = ae - de >= P ? y.clamp(x, de, ae - P) : Math.round((de + ae - P) * 0.5);
    }
    return b.save(), b.imageSmoothingEnabled = !1, v.flipX ? (b.translate(oe + L, x), b.scale(-1, 1), b.drawImage(a, 0, 0, f.width, f.height, 0, 0, L, P)) : b.drawImage(a, 0, 0, f.width, f.height, oe, x, L, P), b.restore(), {
      rig: p,
      outlineMode: e,
      width: L,
      height: P,
      dx: oe,
      dy: x,
      bbox: f.bbox,
      hasPixels: u
    };
  }
  function be(b, g, K, D, F, j, T = {}) {
    var m;
    const N = Number.isFinite(Number(T.maxW)) ? Number(T.maxW) : 42, v = Number.isFinite(Number(T.maxH)) ? Number(T.maxH) : 46, E = y.clamp(Math.round(N), 28, 42), $ = y.clamp(Math.round(v), 32, 46), _ = j ? E < 36 ? 2 : 3 : 0, p = j ? 2 : 0, n = (m = b.canvas) != null && m.width ? b.canvas.width : 240, d = y.clamp(Math.round(g - E / 2) + _, 2, Math.max(2, n - E - 2)), e = Math.max(2, Math.round(K - $) + p);
    y.drawBeveledCard(b, d, e, E, $, D, F, {
      active: !!T.active,
      hatch: !0
    }), b.fillStyle = F.mid, b.fillRect(d + 2, e + 2, E - 4, 2);
    const r = typeof T.hpPct == "number" ? T.hpPct : j ? 0.14 : 0.88;
    return y.drawSegmentedBar(b, d + 3, e + $ - 6, E - 6, 4, r, D, {
      segs: 6,
      hiCol: F.hi,
      midCol: F.mid
    }), j && y.drawJaggedLine(
      b,
      d + 5,
      e + 7,
      d + E - 5,
      e + $ - 9,
      4,
      2,
      77,
      D.RED.mid,
      1
    ), { px: d, py: e, pw: E, ph: $ };
  }
  function Ae(b, g, K, D, F, j, T, N, v, E, $, _ = {}) {
    const p = (F == null ? void 0 : F.poseState) === "downed", n = be(g, j, T, N, v, p, _);
    return {
      paintSpriteOnMain: () => {
        const d = K + (n.px + n.pw * 0.5) * 2, e = D + (n.py + n.ph - 8) * 2;
        return S(b, F, d, e, N, v, E, $, {
          ..._,
          maxDrawW: (n.pw - 6) * 2,
          maxDrawH: (n.ph - 12) * 2
        });
      }
    };
  }
  function Ie(b, g, K = {}, D = null) {
    const F = Mi(b) || String(b || "").trim();
    if (!F) return !1;
    const j = y.getPal(), T = K.toneKey || "GOLD", N = y.getTone(j, T), v = Qi(g, j, N, T, {
      cqColorMode: K.cqColorMode || "cq_orig",
      customRig: D
    }), E = Bn(v.rig), $ = K.scopeId ? `${String(K.scopeId).trim()}::${F}` : F, _ = {
      id: $,
      name: F,
      aliases: K.aliases ? [...K.aliases] : [],
      rig: E,
      toneKey: T,
      updatedAt: Date.now()
    };
    return R && typeof R.saveSpriteToken == "function" ? (R.saveSpriteToken($, _), !0) : (ie.set($, {
      key: $,
      name: F,
      scopeId: K.scopeId || "global",
      schema: "MVU_CHAR_TOKEN_V2",
      engineVersion: fi,
      role: K.role || "",
      camp: K.camp || "",
      entry: _
    }), !0);
  }
  function Te(b, g = "") {
    const K = String(b || "").trim();
    if (!K) return !1;
    const D = g ? `${String(g).trim()}::${K}` : "";
    return R && typeof R.removeSpriteToken == "function" ? (R.removeSpriteToken(D || K), !0) : !!(D && ie.delete(D) || ie.delete(K));
  }
  function z(b) {
    return R ? R.listSpriteTokens().map((K) => {
      const D = String(K.id || K.name || ""), F = D.indexOf("::"), j = F > 0 ? D.slice(0, F) : "global";
      return {
        name: String(K.name || D),
        scopeId: j,
        schema: "MVU_CHAR_TOKEN_V2",
        engineVersion: fi,
        role: "",
        camp: ""
      };
    }).filter((K) => !b || K.scopeId === b) : Array.from(ie.values()).filter((g) => !b || g.scopeId === b).map((g) => ({
      name: g.name,
      scopeId: g.scopeId,
      schema: g.schema,
      engineVersion: g.engineVersion,
      role: g.role,
      camp: g.camp
    }));
  }
  function V(b, g, K, D, F, j, T, N, v, E, $ = 0.85) {
    y.fillBayer(b, 0, D - 8, g, 8, 3, E.dark), y.fillBayer(b, 0, D, g, 9, 4, E.dark), y.fillBayer(b, Math.max(0, N - 24), D - 10, 48, 20, 6, E.dark);
    const _ = Math.max(3, Math.round(7 * y.clamp($, 0.35, 1.35)));
    let p = 2, n = D;
    for (let d = 5; d < g - 2; d += 3) {
      let e = 0, r = !1;
      const m = Math.abs(d - N), h = m < 24 ? 1 + (1 - m / 24) * 0.55 : 0.72;
      if (F === "MANIC_SPIKE") {
        const u = (d + T * 6) % 15;
        u === 0 ? (e = -_ * h, r = !0) : u === 3 ? (e = _ * 0.85 * h, r = !0) : e = Math.sin(d * 0.65 + j * 20) * (_ * 0.45);
      } else if (F === "SQUARE_DATA") {
        const u = Math.floor((d + T * 4) / 9) % 4;
        e = (u === 0 ? -0.85 : u === 2 ? 0.7 : 0) * _ * h, r = u === 0;
      } else if (F === "RESONANT_SINE") {
        const u = Math.sin(d * 0.22 - j * 7.5) * 0.65 + Math.cos(d * 0.44 + j * 11) * 0.35;
        e = u * _ * h, r = Math.abs(u) > 0.72;
      } else if (F === "GLITCH_NOISE") {
        const u = (d * 19 + T * 23) % 15 - 7;
        e = u / 7 * _ * h, r = Math.abs(u) > 5;
      } else {
        const u = (d + T * 3) % 24;
        u === 0 ? (e = -_ * h, r = !0) : u === 3 ? (e = _ * 0.68 * h, r = !0) : e = Math.sin(d * 0.3 + j * 8) * (_ * 0.24);
      }
      const f = y.clamp(Math.round(D + e), 6, K - 6);
      y.drawPxLine(b, p, n + 1, d, f + 1, E.dark, 1), y.drawPxLine(b, p, n, d, f, r ? v.K3 : E.hi, 1), p = d, n = f;
    }
  }
  function t(b, g, K, D, F, j, T, N, v = 1) {
    if (j <= 0 || j >= 1) return;
    const E = y.makeRng(T ^ 7805354), $ = y.clamp(Number(v) || 1, 0.56, 1), _ = y.clamp(
      Math.round(D),
      Math.min(18, Math.round(g * 0.2)),
      Math.max(18, g - 18)
    ), p = y.clamp(
      Math.round(F),
      Math.min(14, Math.round(K * 0.28)),
      Math.max(14, K - 14)
    ), n = 13, d = y.clamp(Math.round(Math.min(g * 0.12, K * 0.28)), 9, 17), e = Math.hypot(g, K);
    for (let m = 0; m < n; m++) {
      const h = 0.55 + m % 4 * 0.11;
      if (j > h) continue;
      const f = m / n * Math.PI * 2 + (E() - 0.5) * 0.14, u = (m + 1) / n * Math.PI * 2 + (E() - 0.5) * 0.1, a = d + m % 3 * 2, l = y.clamp(Math.round(_ + Math.cos(f) * a), 2, g - 2), s = y.clamp(Math.round(p + Math.sin(f) * a), 2, K - 2), c = y.clamp(Math.round(_ + Math.cos(u) * a), 2, g - 2), i = y.clamp(Math.round(p + Math.sin(u) * a), 2, K - 2), G = Math.round(_ + Math.cos(f) * e), H = Math.round(p + Math.sin(f) * e), L = Math.round(_ + Math.cos(u) * e), P = Math.round(p + Math.sin(u) * e);
      b.save(), b.beginPath(), b.moveTo(l, s), b.lineTo(G, H), b.lineTo(L, P), b.lineTo(c, i), b.closePath(), b.fillStyle = m % 3 === 0 ? N.K1 : N.K0, b.fill(), b.restore(), y.drawPxLine(b, l, s, G, H, m % 2 === 0 ? N.K3 : N.K2, 1), y.drawPxLine(b, l, s, c, i, N.K3, 1);
    }
    const r = y.easeOutExpo(Math.min(1, j * 1.4));
    for (let m = 0; m < 14; m++) {
      const h = m / 14 * Math.PI * 2 + 0.25, f = (8 + r * (20 + m % 4 * 9)) * $, u = y.clamp(Math.round(_ + Math.cos(h) * f), 2, g - 4), a = y.clamp(Math.round(p + Math.sin(h) * f * 0.72), 2, K - 4);
      b.fillStyle = N.K0, b.fillRect(u - 1, a - 1, 4, 3), b.fillStyle = m % 2 === 0 ? N.K3 : N.K2, b.fillRect(u, a, 2, 1);
    }
  }
  function B(b, g, K, D, F) {
    if (D <= 0 || D >= 1) return;
    const j = y.easeOutCubic(D), T = [-1, -0.5, 0.5, 1];
    for (let N = 0; N < T.length; N++) {
      const v = T[N] ?? 0, E = Math.round(v * (4 + j * 14)), $ = Math.round(-Math.sin(D * Math.PI) * (3 + N % 2 * 3)), _ = g + E, p = K + $;
      b.fillStyle = F.K0, b.fillRect(_ - 1, p - 1, 4, 4), b.fillStyle = N % 2 === 0 ? F.K3 : F.K2, b.fillRect(_, p, 2, 2);
    }
  }
  function M(b, g, K, D, F, j, T) {
    if (!(!D || D === "none")) {
      if (D === "holy_motes" || D === "arcane_ring")
        for (let N = 0; N < 4; N++) {
          const v = F * 2.2 + N / 4 * Math.PI * 2, E = Math.round(g + Math.cos(v) * 18), $ = Math.round(K + Math.sin(v) * 12);
          y.drawSolidDiamond(b, E, $, N % 2 === 0 ? 2 : 1, j, j.K3, T.hi, T.mid);
        }
      else if (D === "dark_sparks")
        for (let N = 0; N < 4; N++) {
          const v = Math.round(g - 14 + (N * 9 + Math.round(Math.sin(F * 4 + N) * 3)) % 28), E = Math.round(K + 14 - (F * 18 + N * 9) % 30);
          b.fillStyle = j.K0, b.fillRect(v - 1, E - 1, 4, 4), b.fillStyle = N % 2 === 0 ? T.mid : j.K2, b.fillRect(v, E, 2, 2);
        }
      else if (D === "dust_gust")
        for (let N = 0; N < 3; N++) {
          const v = Math.round(g - 16 + (F * 24 + N * 11) % 32), E = Math.round(K + 14 - N % 2 * 3);
          b.fillStyle = j.K0, b.fillRect(v - 1, E - 1, 4, 3), b.fillStyle = j.K2, b.fillRect(v, E, 2, 1);
        }
    }
  }
  function Y(b, g, K, D) {
    return k.normalizeCharacterScene({
      parsed: g,
      scene: K,
      floorCtx: D,
      statData: (D == null ? void 0 : D.statData) || (D == null ? void 0 : D.rawStat) || (K == null ? void 0 : K.statData) || null,
      prevStat: (D == null ? void 0 : D.prevStat) || (D == null ? void 0 : D.prevStatData) || (K == null ? void 0 : K.prevStat) || null,
      prevParsed: (K == null ? void 0 : K.prevParsed) || (D == null ? void 0 : D.prevParsed) || null,
      controlOverrides: (K == null ? void 0 : K.controlOverrides) || {}
    });
  }
  function U(b) {
    var g;
    return ((g = b == null ? void 0 : b.timeline) == null ? void 0 : g.durationMs) || 1650;
  }
  function A(b, g) {
    var D, F;
    const K = ((F = (D = b == null ? void 0 : b.delta) == null ? void 0 : D.characterDiff) == null ? void 0 : F.mode) === "change";
    return Math.min(g - 80, K ? 1020 : 840);
  }
  function O(b) {
    var D;
    const g = [], K = ((D = b == null ? void 0 : b.timeline) == null ? void 0 : D.events) || [];
    for (let F = 0; F < K.length; F++) {
      const j = K[F];
      j != null && j.hitStopMs && j.hitStopMs > 0 && g.push({ id: `ch_stop_${F}`, atMs: j.startMs, stopMs: j.hitStopMs, invMs: 0 });
    }
    return g;
  }
  function W(b, g, K, D, F, j, T) {
    const { w: N, h: v } = K, E = o.getEffectivePalette((T == null ? void 0 : T.pal) || y.getPal()), $ = j.roster.character, _ = j.delta.characterDiff, p = j.context, n = j.control, d = _.mode === "change", e = g.width, r = g.height, m = g.getContext("2d", { alpha: !1 });
    if (!m)
      return {
        simMs: D,
        durMs: F,
        phase: d ? "changed" : "debut",
        activeToneKey: $.toneKey,
        dna: $.spriteDna,
        outlineMode: n.outlineMode
      };
    m.imageSmoothingEnabled = !1;
    const h = (T == null ? void 0 : T.metrics) || y.computeStageMetrics(N, v, e, r), f = h.safeBox, u = D * 1e-3, a = Math.floor(D / 90), l = 420, s = d && D < l && !!_.prevSpriteDna, c = s && _.prevSpriteDna ? _.prevSpriteDna : $.spriteDna, i = s && _.prevToneKey || $.toneKey, G = y.getTone(E, i), H = y.getBakedBg(
      e,
      r,
      p.biome,
      p.atmo,
      p.indoor,
      p.seed,
      E,
      (T == null ? void 0 : T.paletteId) || y.prefs.paletteId
    );
    H ? m.drawImage(H, 0, 0) : (m.fillStyle = E.K0, m.fillRect(0, 0, e, r));
    const L = Math.round(r * 0.44), P = Math.max(
      f.x0 + 14,
      Math.round(e * (h.isCompact ? 0.21 : 0.23))
    ), I = Math.min(r - 5, f.y1);
    V(
      m,
      e,
      r,
      L,
      $.waveform,
      u,
      a,
      P,
      E,
      G,
      d && D >= 380 && D <= 760 ? 1.25 : 0.88
    );
    let Q = 0, oe = 0, x = P, C = I, ee = 0, de = 0, le = null, ae = !1;
    if (d)
      if (D >= 320 && D < l) {
        Q = a % 2 === 0 ? -1 : 1;
        const Be = (D - 320) / (l - 320);
        for (let He = 0; He < 4; He++) {
          const Qe = He / 4 * Math.PI * 2 + Be * 2.2, Je = Math.round(18 * h.scale * (1 - Be));
          y.drawSolidDiamond(
            m,
            P + Math.cos(Qe) * Je,
            I - 16 + Math.sin(Qe) * Je * 0.7,
            2,
            E,
            E.K3,
            G.hi,
            G.mid
          );
        }
      } else if (D >= l && D <= 780) {
        const Be = (D - l) / 360;
        ae = D < l + 55, le = G.hi, ee = _.primaryKind === "status_shift" && !_.isRecovery ? 0 : Math.sin(Math.min(1, Be) * Math.PI), y.drawShockRing(
          m,
          P,
          I - 15,
          Math.round(20 * h.scale),
          Math.round(9 * h.scale),
          Be,
          E,
          G
        ), (_.primaryKind === "camp_flip" || _.primaryKind === "role_evolve") && (Q = Math.round(Math.sin(D * 0.6) * 2.2 * h.scale * (1 - Be)));
      } else D > 780 && (_.primaryKind === "role_evolve" || _.primaryKind === "camp_flip") && (le = G.mid);
    else {
      const Be = y.clamp(D / 280, 0, 1), He = y.easeOutCubic(Be), Qe = Math.min(
        Math.round(22 * h.scale),
        Math.max(5, P - f.x0 - 4)
      ), Je = Math.round(10 * h.scale);
      if (x = y.clamp(
        Math.round(P - (1 - He) * Qe),
        f.x0 + 6,
        f.x1 - 6
      ), C = Math.max(
        f.y0 + 12,
        Math.round(I - Math.sin(Be * Math.PI) * Je)
      ), D >= 260 && D <= 370 ? (de = Math.sin((D - 260) / 110 * Math.PI), B(m, P, I, (D - 260) / 260, E)) : D > 370 && D < 540 && B(m, P, I, (D - 260) / 280, E), D >= 340 && D <= 760) {
        const xe = (D - 340) / 420;
        ee = Math.sin(Math.min(1, xe) * Math.PI), ($.stageVariant === "boss_rift" || $.metrics.threat >= 78) && (le = G.hi);
      }
      if (D >= 340 && D <= 490 && $.stageVariant === "boss_rift") {
        const xe = 1 - (D - 340) / 150;
        Q = Math.round(Math.sin(D * 0.55) * 2.2 * h.scale * xe), oe = Math.round(1.2 * h.scale * xe);
      }
    }
    const ue = {
      tSec: u,
      scanStep: Math.floor(D / 110),
      blinking: D % 3200 > 3060,
      strikeKick: ee,
      landSquash: de,
      animPreset: n.animPreset || "theater"
    };
    m.fillStyle = E.K0, m.fillRect(Math.max(1, x - 12), I - 1, 24, 3), m.fillStyle = E.K1, m.fillRect(Math.max(2, x - 9), I, 18, 1), M(m, x, C - 16, c.auraSlot, u, E, G);
    const re = e * 2, w = r * 2, Z = Math.floor((N - re) / 2), Re = Math.floor((v - w) / 2), Le = {
      x0: Z + 2,
      y0: Re + 2,
      x1: Z + re - 2,
      y1: Re + w - 2
    }, he = {
      cqColorMode: n.cqColorMode,
      outlineMode: n.outlineMode,
      outlineRatio: n.outlineRatio,
      customRig: s ? null : n.customRig,
      rimHex: le,
      hitFlash: ae,
      perfTier: n.perfTier,
      integerSnap: !0,
      safeRect: Le
    };
    let X = null;
    n.plaquePreview && (X = Ae(
      b,
      m,
      Z,
      Re,
      c,
      x,
      I,
      E,
      G,
      i,
      ue,
      {
        ...he,
        maxW: Math.min(42, Math.round(e * 0.28)),
        maxH: Math.min(46, r - 6),
        active: !s,
        hpPct: $.metrics.isCivilian ? 1 : y.clamp($.metrics.hp / Math.max(20, $.metrics.hp), 0.15, 1)
      }
    ));
    const me = Math.max(
      P + (h.isCompact ? 18 : 22),
      Math.round(e * (h.isCompact ? 0.42 : 0.45))
    ), Ee = Math.max(52, e - me - 4), De = 4, pe = Math.max(36, r - 8), Oe = y.easeOutCubic(y.clamp((D - 100) / 240, 0, 1)), Ne = Math.min(18, Math.round(Ee * 0.24)), ne = Math.round(me + (1 - Oe) * Ne), Me = pe < 44 ? 8 : 10, ke = pe < 44 ? 7 : 8, we = De + pe - ke - 2, Pe = Math.min(
      we - 6,
      De + Me + Math.max(10, Math.round((we - (De + Me)) * 0.56))
    ), Ke = Ee >= 82 && pe >= 46;
    y.drawBeveledCard(m, ne, De, Ee, pe, E, G, {
      active: d && D >= l || $.stageVariant === "boss_rift",
      hatch: !0
    }), m.fillStyle = G.mid, m.fillRect(ne + 2, De + 2, Ee - 4, Me), m.fillStyle = G.hi, m.fillRect(ne + 2, De + 2 + Me, Ee - 4, 1), Ke && y.drawMatrix16(
      m,
      $.spriteDna.iconKey,
      ne + Ee - 18,
      De + Me + 4,
      E,
      G,
      1
    );
    const Ge = Math.max(24, Ee - (Ke ? 24 : 10)), Fe = $.metrics.isCivilian ? 0.35 : y.clamp($.metrics.threat / 100, 0.2, 1);
    y.drawSegmentedBar(m, ne + 4, Pe, Ge, 5, Fe * Oe, E, {
      segs: h.isCompact ? 6 : 8,
      hiCol: G.hi,
      midCol: G.mid
    }), m.fillStyle = E.K0, m.fillRect(ne + 3, we, Ee - 6, ke), m.fillStyle = G.dark, m.fillRect(ne + 3, we, Ee - 6, 1);
    const Ue = (j.timeline.events || []).find((Be) => typeof Be.sealAtMs == "number");
    if (Ue && typeof Ue.sealAtMs == "number" && D >= Ue.sealAtMs) {
      const Be = y.clamp(ne + Ee - 18, ne + 16, e - 14), He = Math.min(we - 6, De + Me + 10);
      y.drawPixelSeal(
        m,
        $.sealText,
        Be,
        He,
        y.clamp((D - Ue.sealAtMs) / 220, 0, 1),
        E,
        G
      );
    }
    y.drawWeather(m, e, r, p.weather, u, p.seed, E, n.perfTier), b.save(), b.fillStyle = E.K0, b.fillRect(0, 0, N, v), b.translate(Q * 2, oe * 2), b.imageSmoothingEnabled = !1, b.drawImage(g, 0, 0, e, r, Z, Re, re, w);
    let Xe = null;
    if (X)
      Xe = X.paintSpriteOnMain();
    else {
      const Be = Math.max(36, Math.round((me - 4) * 2));
      Xe = S(
        b,
        c,
        Z + x * 2,
        Re + C * 2,
        E,
        G,
        i,
        ue,
        {
          ...he,
          maxDrawH: Math.round(v * 0.76),
          maxDrawW: Math.min(Math.round(N * 0.36), Be)
        }
      );
    }
    const qe = (j.timeline.events || []).find((Be) => Be.frameBreak);
    if (qe && n.enableFrameBreak && D >= qe.startMs && D <= qe.startMs + 340 && (se || (se = y.createOffscreen(e, r)), se)) {
      (se.width !== e || se.height !== r) && (se.width = e, se.height = r);
      const Be = se.getContext("2d");
      Be && (Be.clearRect(0, 0, e, r), Be.imageSmoothingEnabled = !1, t(
        Be,
        e,
        r,
        P,
        I - 14,
        (D - qe.startMs) / 340,
        p.seed,
        E,
        h.scale
      ), b.drawImage(se, 0, 0, e, r, Z, Re, re, w));
    }
    b.restore(), b.save(), b.translate(Q, oe);
    const je = Math.max(76, Math.floor(N * (h.isCompact ? 0.44 : 0.52)));
    if (y.drawCornerBadge(
      b,
      n.plaquePreview ? "TOKEN // CQ2.1" : $.badgeText,
      E,
      G,
      je
    ), Oe > 0.35) {
      const Be = Z + (ne + 4) * 2, He = Math.max(44, (Ee - 8) * 2), Qe = $.coreName || $.target, Je = s && _.prevRole || $.role, xe = Re + (De + 2 + Me * 0.5) * 2, ze = Re + (De + Me + Math.max(6, Math.round((Pe - (De + Me)) * 0.52))) * 2;
      b.fillStyle = E.K0, b.font = (h.isCompact ? "900 10.5px" : "900 12px") + ' "JetBrains Mono","PingFang SC",monospace', b.textAlign = "left", b.textBaseline = "middle", b.fillText(Qe.slice(0, 8), Be, xe, Math.max(44, He * 0.56)), b.font = (h.isCompact ? "800 8px" : "800 9px") + ' "JetBrains Mono","PingFang SC",monospace', b.textAlign = "right", b.fillText(Je.slice(0, 8), Be + He, xe + 0.5, Math.max(36, He * 0.42));
      const Ce = $.metrics.statPills.length > 0 ? `[${s ? _.prevCamp : $.camp}] ${$.metrics.statPills.join(" · ")}` : `[${s ? _.prevCamp : $.camp}] ${$.traits.personality || $.panel || "档案记录"}`;
      y.drawComicText(
        b,
        Ce,
        Be,
        ze,
        E.K3,
        E.K0,
        "left",
        (h.isCompact ? "800 8px" : "800 9px") + ' "JetBrains Mono","PingFang SC",monospace',
        1.8,
        Math.max(36, He - (Ke ? 32 : 8))
      );
      let nt = "";
      if (d && D >= l && _.changes.length > 0) {
        const St = _.changes[0];
        St && (nt = `${St.field}: ${St.prev} → ${St.cur}`);
      } else $.traits.quote ? nt = `“${$.traits.quote}”` : nt = ($.keywords || []).slice(0, 3).join(" · ") || p.loc;
      y.drawComicText(
        b,
        nt,
        Be + 1,
        Re + (we + ke * 0.5) * 2,
        G.hi,
        E.K0,
        "left",
        (h.isCompact ? "800 8px" : "800 8.5px") + ' "JetBrains Mono","PingFang SC",monospace',
        1.6,
        Math.max(36, He - 4)
      );
    }
    return b.restore(), {
      simMs: D,
      durMs: F,
      phase: s ? "prev_hold" : d ? "changed" : "debut",
      activeToneKey: i,
      dna: c,
      outlineMode: (Xe == null ? void 0 : Xe.outlineMode) || n.outlineMode
    };
  }
  return {
    RENDERER_VER: In,
    get ENGINE_VER() {
      return fi;
    },
    normalizeData: Y,
    getDurationMs: U,
    getPreviewMs: A,
    getTriggers: O,
    renderFrame: W,
    drawRigOnMainCtx: S,
    renderBattlePlaque: Ae,
    registerToSpriteBank: Ie,
    removeFromSpriteBank: Te,
    listSpriteBank: z,
    releaseSpriteCache: ge,
    clearCache: ge
  };
}
const Pn = "1.0.0-noncombat-atomic";
function Nn(y, o = null) {
  const R = ct(y) ? y : {}, k = Array.isArray(R.rawLines) ? R.rawLines : [], J = !!R.isSettlement, q = k.length > 0 && /^类型[:：]\s*结算/.test(String(k[0] ?? "").trim());
  if (!J && !q) return null;
  const fe = [];
  let ce = String(R.topic ?? "").trim();
  for (const _e of k)
    for (const ge of String(_e ?? "").split(/[|｜]/).map((S) => S.trim()).filter(Boolean)) {
      const S = ge.search(/[:：]/);
      if (S <= 0) continue;
      const be = ge.slice(0, S).trim(), Ae = ge.slice(S + 1).trim();
      if (be !== "类型") {
        if (be === "项目" && !ce) {
          ce = Ae;
          continue;
        }
        fe.push({ k: be, v: Ae });
      }
    }
  const te = Array.isArray(R.changes) ? R.changes.map((_e) => String(_e ?? "").trim()).filter(Boolean) : [], se = Array.isArray(R.rules) ? R.rules.map((_e) => String(_e ?? "").trim()).filter(Boolean) : [], ie = String(R.settlement ?? "").trim();
  if (fe.length === 0) {
    for (const _e of te) fe.push({ k: "变动", v: _e });
    for (const _e of se) fe.push({ k: "规则", v: _e });
    R.effect && fe.push({ k: "效果", v: String(R.effect).trim() }), ie && fe.push({ k: "结算", v: ie });
  }
  const ye = !!(o != null && o.__mvu_turn_delta);
  return {
    isSettlement: !0,
    topic: ce || "事件结算",
    rows: fe,
    rawLines: k,
    changes: te,
    rules: se,
    settlement: ie,
    hasTurnDelta: ye
  };
}
function Gn(y, o = null) {
  const R = o == null ? void 0 : o.__mvu_turn_delta, k = ct(y) && (y.mode !== void 0 || y.expDelta !== void 0 || y.goldDelta !== void 0 || y.levelUp !== void 0 || y.itemsGained !== void 0) ? y : ct(R) ? R : {}, J = k.levelUp, q = ct(J) ? {
    fromLvl: $e(J.fromLvl, 1),
    toLvl: $e(J.toLvl, 2),
    pb: $e(J.pb, 2),
    hpGain: $e(J.hpGain, 0),
    mpGain: $e(J.mpGain, 0),
    grantedItems: Array.isArray(J.grantedItems) ? J.grantedItems : []
  } : null, fe = k.mode === "lvup" || q ? "lvup" : "loot", ce = Array.isArray(k.itemsGained) ? k.itemsGained.map((se) => ({
    name: String(ct(se) ? se.name ?? "" : se ?? "").trim(),
    delta: $e(ct(se) ? se.delta : 1, 1)
  })).filter((se) => se.name) : [], te = Array.isArray(k.itemsLost) ? k.itemsLost.map((se) => ({
    name: String(ct(se) ? se.name ?? "" : se ?? "").trim(),
    delta: $e(ct(se) ? se.delta : -1, -1)
  })).filter((se) => se.name) : [];
  return {
    mode: fe,
    title: String(k.title || (fe === "lvup" ? "等级提升" : "战利品结算")).trim(),
    expDelta: $e(k.expDelta, 0),
    goldDelta: $e(k.goldDelta, 0),
    itemsGained: ce,
    itemsLost: te,
    levelUp: q,
    curExp: $e(k.curExp, 0),
    curGold: $e(k.curGold, 0),
    lvl: $e(k.lvl, (q == null ? void 0 : q.toLvl) || 1)
  };
}
function Hn(y, o, R = {}) {
  const k = !!R.isBaselineLost, J = !!R.hasMainTheater, q = {
    isBaselineLost: k,
    hasMainTheater: J,
    kind: null,
    crisisDiff: null,
    restDiff: null,
    questDiff: null,
    locDiff: null
  };
  if (k || !ct(y) || !ct(o)) return q;
  const fe = ct(y.主角) ? y.主角 : {}, ce = ct(o.主角) ? o.主角 : {};
  let te = null;
  for (const [V, t] of Object.entries(fe)) {
    if (!/底线/.test(V)) continue;
    const B = String(t ?? "").match(/(-?\d+)\s*\/\s*(\d+)/), M = String(ce[V] ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
    if (!B) continue;
    const Y = $e(B[1], 0), U = Math.max(1, $e(B[2], 1)), A = M ? $e(M[1], Y) : U;
    if (Y / U <= 0.3 && A / U > 0.3) {
      te = { base: V.replace(/[（(]底线[）)]/g, "").trim() || V, cur: Y, max: U, prev: A };
      break;
    }
  }
  if (!te && typeof fe.生命值 == "number" && typeof ce.生命值 == "number") {
    const V = Math.max(1, $e(fe.最大生命值, 20)), t = $e(fe.生命值, V), B = $e(ce.生命值, t);
    t / V <= 0.3 && B / V > 0.3 && (te = { base: "生命值", cur: t, max: V, prev: B });
  }
  if (te) return { ...q, kind: "crisis", crisisDiff: te };
  if (J) return q;
  const se = typeof fe.生命值 == "number" && typeof ce.生命值 == "number" ? Math.max(0, $e(fe.生命值) - $e(ce.生命值)) : 0, ie = typeof fe.魔力值 == "number" && typeof ce.魔力值 == "number" ? Math.max(0, $e(fe.魔力值) - $e(ce.魔力值)) : 0, ye = mi(o.状态Buff).debuffs.length, _e = mi(y.状态Buff).debuffs.length, ge = Math.max(0, ye - _e);
  if (se >= 4 || ie >= 4 || ge > 0) {
    const V = ct(y.角色) ? Object.keys(y.角色).slice(0, 3) : [];
    return { ...q, kind: "rest", restDiff: { hpUp: se, mpUp: ie, clearedDebuff: ge, allies: V } };
  }
  const S = ct(y.任务) ? y.任务 : {}, be = ct(o.任务) ? o.任务 : {};
  for (const [V, t] of Object.entries(S)) {
    const B = String(t ?? "").trim(), M = be[V] !== void 0 ? String(be[V] ?? "").trim() : null;
    if (M === null)
      return { ...q, kind: "quest", questDiff: { op: "add", title: V, sub: B, stamp: "NEW" } };
    if (M !== B) {
      const Y = /完成|达成|结束|已交付/.test(B), U = /失败|放弃|中止/.test(B);
      return {
        ...q,
        kind: "quest",
        questDiff: {
          op: Y ? "done" : U ? "fail" : "update",
          title: V,
          sub: B,
          stamp: Y ? "DONE" : U ? "FAIL" : "STEP"
        }
      };
    }
  }
  const Ae = ct(y.环境) ? y.环境 : {}, Ie = ct(o.环境) ? o.环境 : {}, Te = String(Ae.地点 ?? "").trim(), z = String(Ie.地点 ?? "").trim();
  return Te && z && Te !== z ? {
    ...q,
    kind: "location",
    locDiff: {
      curLoc: Te,
      prevLoc: z,
      locSummary: String(Ae.地点简记 || Ae.场景简记 || "").trim()
    }
  } : q;
}
function $n(y) {
  const o = String(y ?? "");
  return /潜行|匿踪|隐蔽|偷窃|开锁|渗透|暗杀|窃听/.test(o) ? { cat: "stealth", pose: "walk", toneKey: "VIOLET", badge: "STEALTH" } : /交涉|说服|威吓|欺骗|魅惑|谈判|议价|演讲|安抚/.test(o) ? { cat: "social", pose: "cast", toneKey: "GOLD", badge: "SOCIAL" } : /奥术|魔法|仪式|祈祷|解析|符文|感知|灵视|通灵/.test(o) ? { cat: "arcane", pose: "cast", toneKey: "CYAN", badge: "ARCANA" } : /锻造|炼金|修理|拆弹|医疗|包扎|骇入|破解|工程/.test(o) ? { cat: "craft", pose: "cast", toneKey: "GREEN", badge: "CRAFT" } : /察觉|侦查|搜索|追踪|调查|观察|鉴定|聆听/.test(o) ? { cat: "observe", pose: "idle", toneKey: "CYAN", badge: "INVESTIGATE" } : { cat: "athletic", pose: "walk", toneKey: "GOLD", badge: "CHECK" };
}
function Gi(y, o, R, k, J, q) {
  const fe = J.isObj(k == null ? void 0 : k.statData) ? k.statData : J.isObj(k == null ? void 0 : k.rawStat) ? k.rawStat : J.isObj(R == null ? void 0 : R.statData) ? R.statData : {}, ce = J.isObj(fe.环境) ? fe.环境 : {}, te = String(ce.地点 || (k == null ? void 0 : k.loc) || (R == null ? void 0 : R.loc) || "").trim(), se = String(
    ce.地点简记 || ce.场景简记 || (k == null ? void 0 : k.locSummary) || ""
  ).trim(), ie = String(ce.时间 || (k == null ? void 0 : k.time) || "").trim(), ye = Pi(te, se, ie, R || {}), _e = ye.biome === "auto" ? "town" : ye.biome, ge = ye.atmo === "auto" ? "day" : ye.atmo, S = String(
    (R == null ? void 0 : R.weather) || (k == null ? void 0 : k.weather) || ye.weather
  ).trim(), be = !S || S === "auto" ? "dust" : S, Ae = (R == null ? void 0 : R.seed) !== void 0 && Number.isFinite(Number(R.seed)) ? Number(R.seed) >>> 0 : J.hash32(`${y}|${te}|${String((o == null ? void 0 : o.topic) || (o == null ? void 0 : o.title) || "")}`), Ie = q.composeEnvelope().hasFantasy ? "arcane" : "grounded", Te = Cl((R == null ? void 0 : R.worldDomain) || Ie);
  return {
    floorId: (k == null ? void 0 : k.floorId) !== void 0 && Number.isFinite(Number(k.floorId)) ? Number(k.floorId) : -1,
    kind: y,
    seed: Ae,
    geneSeed: (R == null ? void 0 : R.geneSeed) !== void 0 && Number.isFinite(Number(R.geneSeed)) ? Number(R.geneSeed) >>> 0 : Ae,
    worldDomain: Te,
    loc: te || "未知区域",
    locSummary: se,
    time: ie,
    weather: be,
    biome: _e,
    indoor: !!ye.indoor,
    atmo: ge,
    round: { num: 1, tag: "R01" },
    initiativeSide: "neutral"
  };
}
function Hi(y, o, R) {
  const k = R.isObj(y.主角) ? y.主角 : {}, J = String(k.姓名 || k.名称 || (o == null ? void 0 : o.heroName) || "主角").trim() || "主角", q = String(k.职业与等级 || k.职业 || (o == null ? void 0 : o.heroRole) || "").trim(), fe = String(k.当前武器 || "").trim(), ce = yi(`${J} ${q} ${fe}`, !1);
  return {
    id: "hero",
    name: J,
    side: "ally",
    isHero: !0,
    archetype: ce,
    roleText: q,
    weaponText: fe,
    seed: R.hash32(`hero|${J}`)
  };
}
function Vn(y, o = {}, R = {}, k = {}, J, q) {
  var _e;
  const fe = Gi("check", o, R, k, J, q), ce = J.isObj(k == null ? void 0 : k.statData) ? k.statData : J.isObj(k == null ? void 0 : k.rawStat) ? k.rawStat : J.isObj(R == null ? void 0 : R.statData) ? R.statData : {}, te = Hi(ce, R, J), ie = (Array.isArray(o.checks) && o.checks.length > 0 ? o.checks : [
    {
      topic: o.topic || ((_e = R.meta) == null ? void 0 : _e.topic) || "行动检定",
      formula: o.formula || "",
      result: o.result || "",
      effect: o.effect || ""
    }
  ]).slice(0, 6).map((ge, S) => {
    const be = ct(ge) ? ge : {}, Ae = String(be.topic || o.topic || "行动检定").trim(), Ie = String(be.formula || "").trim(), Te = String(be.result || "").trim(), z = String(be.effect || "").trim(), V = hi(Ie, Te), t = $n(`${Ae} ${z}`), B = V.outcome === "crit" || V.outcome === "hit" || V.outcome === "auto", M = V.outcome === "crit" ? "GOLD" : V.outcome === "fumble" ? "RED" : B ? "GREEN" : "RED", Y = V.outcome === "crit" ? "CRIT // PASS" : V.outcome === "fumble" ? "FUMBLE // FAIL" : B ? "CHECK // PASS" : "CHECK // FAIL", U = V.outcome === "crit" || B ? "victory" : "hurt";
    return {
      bIdx: S,
      topic: Ae,
      formula: Ie,
      result: Te,
      effect: z,
      roll: V,
      category: t.cat,
      catBadge: t.badge,
      actPose: t.pose,
      endPose: U,
      isPass: B,
      toneKey: M,
      stamp: Y
    };
  }), ye = 1550;
  return {
    context: fe,
    roster: { allies: [te], foes: [], character: null },
    timeline: { events: ie, beatMs: ye, durationMs: Math.max(1650, ie.length * ye + 250) },
    delta: { isSettlement: !1, hasTurnDelta: !1 },
    control: { isStudio: !!(k != null && k.isStudio) }
  };
}
function Yn(y, o = {}, R = {}, k = {}, J, q) {
  var t, B, M;
  const fe = J.isObj(k == null ? void 0 : k.statData) ? k.statData : J.isObj(k == null ? void 0 : k.rawStat) ? k.rawStat : J.isObj(R == null ? void 0 : R.statData) ? R.statData : {}, ce = Hi(fe, R, J), te = k.floorVars ?? null, se = Nn(o, te), ie = !!(o.isSettlement || (t = R.meta) != null && t.isSettlement || se != null && se.isSettlement || Array.isArray(o.changes) && o.changes.length > 0 && !o.expDelta && !o.goldDelta && !o.levelUp), ye = !!(te != null && te.__mvu_turn_delta || se != null && se.hasTurnDelta), _e = Gn(o, te), ge = !!(y === "lvup" || _e.mode === "lvup" || _e.levelUp || (B = R.meta) != null && B.isLvUp), S = ge ? "lvup" : ie ? "settlement" : "loot", be = Gi(
    ge ? "lvup" : "loot",
    o,
    R,
    k,
    J,
    q
  ), Ae = q.getActiveItems() || [], Ie = (_e.itemsGained || []).map((Y) => {
    const U = String(Y.name || "").trim(), A = Di(U), O = Ae.find((W) => W != null && W.rig ? !!(W.matchRegex && tn(W.matchRegex).test(U) || W.name && U.includes(W.name) || W.label && U.includes(W.label)) : !1);
    return {
      name: Tt(U) || U,
      rawName: U,
      delta: Number(Y.delta || 1),
      qualityTier: A.tier,
      qualityLabel: A.label,
      iconKey: J.classifyWeaponIcon(U),
      customIconId: O ? O.id : null,
      customIconRig: O ? O.rig : null
    };
  }), Te = (_e.itemsLost || []).map((Y) => ({
    name: Tt(Y.name) || Y.name,
    delta: Number(Y.delta || -1)
  })), z = [];
  if (ie) {
    if (Array.isArray(o.changes))
      for (const Y of o.changes) z.push({ k: "CHANGE", v: String(Y) });
    if (Array.isArray(o.rules))
      for (const Y of o.rules) z.push({ k: "RULE", v: String(Y) });
    if (o.settlement && z.push({ k: "SETTLE", v: String(o.settlement) }), z.length === 0 && Array.isArray(se == null ? void 0 : se.rows))
      for (const Y of se.rows)
        z.push({ k: String(Y.k || "INFO"), v: String(Y.v || "") });
  }
  const V = _e.levelUp ? {
    fromLvl: $e(_e.levelUp.fromLvl, 1),
    toLvl: $e(_e.levelUp.toLvl, 2),
    pb: $e(_e.levelUp.pb, 2),
    hpGain: $e(_e.levelUp.hpGain, 0),
    mpGain: $e(_e.levelUp.mpGain, 0),
    isMilestone: [5, 9, 13, 17].includes($e(_e.levelUp.toLvl, 0)),
    grantedItems: Array.isArray(_e.levelUp.grantedItems) ? _e.levelUp.grantedItems.slice(0, 4) : []
  } : null;
  return {
    context: be,
    roster: { allies: [ce], foes: [], character: null },
    timeline: { events: [], durationMs: ge ? 2200 : ie ? 1500 : 1850 },
    delta: {
      mode: S,
      isSettlement: ie,
      hasTurnDelta: ye,
      topic: String(
        o.topic || ((M = R.meta) == null ? void 0 : M.topic) || _e.title || (ge ? "LEVEL UP" : ie ? "SETTLEMENT" : "LOOT")
      ).trim(),
      rows: z.slice(0, 4),
      expDelta: $e(_e.expDelta, 0),
      goldDelta: $e(_e.goldDelta, 0),
      itemsGained: Ie.slice(0, 6),
      itemsLost: Te.slice(0, 4),
      levelUp: V
    },
    control: { isStudio: !!(k != null && k.isStudio) }
  };
}
function Xn(y) {
  return y === "crisis" || y === "rest" || y === "quest" || y === "location";
}
function Fn(y, o = {}, R = {}, k = {}, J, q) {
  const fe = J.isObj(k == null ? void 0 : k.statData) ? k.statData : J.isObj(k == null ? void 0 : k.rawStat) ? k.rawStat : J.isObj(R == null ? void 0 : R.statData) ? R.statData : {}, ce = J.isObj(k == null ? void 0 : k.prevStat) ? k.prevStat : J.isObj(k == null ? void 0 : k.prevStatData) ? k.prevStatData : J.isObj(R == null ? void 0 : R.prevStat) ? R.prevStat : null, te = Hi(fe, R, J);
  let se = String(o.vignetteType || R.vignetteType || "").trim(), ie = ct(o.vignetteData) ? o.vignetteData : ct(R.vignetteData) ? R.vignetteData : null;
  if (!se && fe && ce && !(k != null && k.isBaselineLost)) {
    const V = Hn(fe, ce, {
      isBaselineLost: !!(k != null && k.isBaselineLost),
      hasMainTheater: !!(k != null && k.hasMainTheater)
    });
    if (V.kind) {
      se = V.kind;
      const t = V.crisisDiff || V.restDiff || V.questDiff || V.locDiff || null;
      ie = t ? { ...t } : null;
    }
  }
  const ye = Xn(se) ? se : "location", _e = Gi("vignette", o, R, k, J, q), ge = [te];
  ye === "rest" && Array.isArray(ie == null ? void 0 : ie.allies) && ie.allies.slice(0, 2).forEach((V, t) => {
    const B = String(V || "").trim();
    B && B !== te.name && ge.push({
      id: `ally_${t}`,
      name: B,
      side: "ally",
      isHero: !1,
      archetype: yi(B, !1),
      seed: J.hash32(`ally|${B}`)
    });
  });
  const S = $e(ie == null ? void 0 : ie.hpUp, 0), be = $e(ie == null ? void 0 : ie.mpUp, 0), Ae = {
    crisis: String((ie == null ? void 0 : ie.base) || o.title || "BASELINE ALERT"),
    rest: String(o.title || "CAMP // REST"),
    quest: String((ie == null ? void 0 : ie.title) || o.title || "QUEST UPDATE"),
    location: String((ie == null ? void 0 : ie.curLoc) || _e.loc || "NEW AREA")
  }, Ie = {
    crisis: `${$e(ie == null ? void 0 : ie.cur, 2)} / ${$e(ie == null ? void 0 : ie.max, 10)}`,
    rest: [
      S > 0 ? `HP+${S}` : "",
      be > 0 ? `MP+${be}` : "",
      ie != null && ie.clearedDebuff ? "CLEANSED" : ""
    ].filter(Boolean).join(" · ") || "RECOVERED",
    quest: String((ie == null ? void 0 : ie.sub) || (ie == null ? void 0 : ie.stamp) || "MILESTONE"),
    location: String(
      (ie == null ? void 0 : ie.locSummary) || _e.locSummary || (ie != null && ie.prevLoc ? `FROM ${String(ie.prevLoc)}` : "")
    )
  }, Te = $e(ie == null ? void 0 : ie.cur, 2), z = Math.max(1, $e(ie == null ? void 0 : ie.max, 10));
  return {
    context: _e,
    roster: { allies: ge, foes: [], character: null },
    timeline: { events: [], durationMs: 1650 },
    delta: {
      vignetteType: ye,
      title: Ae[ye],
      subtitle: Ie[ye],
      stamp: String(
        (ie == null ? void 0 : ie.stamp) || (ye === "crisis" ? "WARNING" : ye === "quest" ? "RECORDED" : ye === "rest" ? "RESTED" : "ARRIVED")
      ),
      curVal: Te,
      maxVal: z,
      pct: J.clamp(Math.round(Te / z * 100), 0, 100),
      prevVal: $e(ie == null ? void 0 : ie.prev, 0),
      hpUp: S,
      mpUp: be,
      prevLoc: String((ie == null ? void 0 : ie.prevLoc) || "")
    },
    control: { isStudio: !!(k != null && k.isStudio) }
  };
}
function Ri(y, o) {
  return {
    PARSER_VER: Pn,
    normalizeCheckScene: (R, k, J, q) => Vn(R, k, J, q, y, o),
    normalizeLootScene: (R, k, J, q) => Yn(R, k, J, q, y, o),
    normalizeVignetteScene: (R, k, J, q) => Fn(R, k, J, q, y, o)
  };
}
const Wn = "1.0.0-check-atomic", jn = {
  topic: "CHECK",
  effect: "",
  roll: {
    dieSides: 20,
    naturalRoll: 12,
    advantageDelta: 0,
    total: 14,
    vsType: "DC",
    targetVal: 12,
    outcome: "hit"
  },
  catBadge: "CHECK",
  actPose: "idle",
  endPose: "victory",
  isPass: !0,
  toneKey: "GOLD",
  stamp: "CHECK // PASS"
}, zn = {
  name: "Hero",
  archetype: "human",
  seed: 1
};
function Un(y, o, R, k) {
  const J = Ri(y, o), q = k ? null : gi(y, o, R), fe = k || Si(y, o, R, q);
  function ce(ge, S, be, Ae) {
    return J.normalizeCheckScene(ge, S, be, Ae);
  }
  function te(ge) {
    var S;
    return ((S = ge == null ? void 0 : ge.timeline) == null ? void 0 : S.durationMs) || 1650;
  }
  function se(ge, S) {
    return Math.round((S || te(ge)) * 0.72);
  }
  function ie(ge) {
    var Ae, Ie;
    const S = ((Ae = ge == null ? void 0 : ge.timeline) == null ? void 0 : Ae.events) || [], be = ((Ie = ge == null ? void 0 : ge.timeline) == null ? void 0 : Ie.beatMs) || 1550;
    return S.map((Te, z) => {
      var V, t, B;
      return {
        id: `chk_${z}`,
        atMs: Math.round(z * be + be * 0.56),
        stopMs: ((V = Te.roll) == null ? void 0 : V.outcome) === "crit" ? 56 : ((t = Te.roll) == null ? void 0 : t.outcome) === "fumble" ? 48 : 28,
        invMs: 0,
        type: Te.isPass ? "check_pass" : "check_fail",
        outcome: ((B = Te.roll) == null ? void 0 : B.outcome) || "hit"
      };
    });
  }
  function ye(ge, S, be, Ae, Ie, Te, z) {
    const V = o.getEffectivePalette((z == null ? void 0 : z.pal) || y.getPal()), t = (z == null ? void 0 : z.paletteId) || y.prefs.paletteId || "octopath_hd2d", B = (z == null ? void 0 : z.perfTier) || y.prefs.perfTier || "high", M = S.width || 160, Y = S.height || 48, U = S.getContext("2d"), A = Te.context, O = Te.timeline.events || [], W = Te.timeline.beatMs || 1550, b = Te.roster.allies[0] || zn, g = (z == null ? void 0 : z.metrics) || y.computeStageMetrics(be.w, be.h, M, Y), K = g.safeBox, D = O.length > 0 ? y.clamp(Math.floor(Ae / W), 0, O.length - 1) : 0, F = O[D] || jn, j = Ae - D * W, T = y.clamp(j / W, 0, 1), N = T >= 0.55;
    if (!U)
      return { active: Ae < (Ie || te(Te)), beatIdx: D, landed: N };
    const v = Ae / 1e3, E = y.getTone(V, N ? F.toneKey : "GOLD"), $ = y.getTone(V, "CYAN"), _ = 14, p = 4, n = Math.max(p + 20, Y - _ - 2), d = n - p;
    U.clearRect(0, 0, M, Y);
    const e = y.getBakedBg(
      M,
      Y,
      A.biome || "town",
      A.atmo || "day",
      A.indoor || !1,
      A.seed || 1,
      V,
      t
    );
    e ? U.drawImage(e, 0, 0) : (U.fillStyle = V.K0, U.fillRect(0, 0, M, Y)), y.drawWeather(U, M, Y, A.weather || "dust", v, A.seed || 1, V, B), y.fillBayer(U, 0, 0, M, Y, 4, V.K0);
    const r = Math.max(K.x0 + 10, Math.round(M * 0.16)), m = n;
    U.fillStyle = V.K0, U.fillRect(Math.max(2, r - 10), m - 1, 20, 2);
    const h = d < 36 ? 8 : 10, f = Math.max(r + 22, Math.round(M * 0.44)), u = Math.round(p + d * (F.roll.advantageDelta ? 0.58 : 0.52)), a = F.roll, l = a.dieSides || 20, s = N ? a.naturalRoll !== null && a.naturalRoll !== void 0 ? a.naturalRoll : a.total ?? 10 : (Math.floor(Ae / 48) * 7 + D * 3) % l + 1, c = N && T < 0.68 ? Math.round(Math.sin((T - 0.55) * 90) * 2) : 0;
    if (N && T < 0.8 && y.drawShockRing(
      U,
      f,
      u,
      Math.round(24 * g.scale),
      Math.round(14 * g.scale),
      y.clamp((T - 0.55) / 0.25, 0, 1),
      V,
      E
    ), y.drawPixelDie(U, f + c, u, l, s, V, E, {
      radius: h,
      isCrit: N && a.outcome === "crit",
      isFumble: N && a.outcome === "fumble"
    }), a.advantageDelta) {
      const ae = y.getTone(V, a.advantageDelta > 0 ? "GREEN" : "RED"), ue = a.advantageDelta > 0 ? `ADV+${a.advantageDelta}` : `DIS${a.advantageDelta}`;
      y.drawPixelText(
        U,
        ue,
        f,
        Math.max(p + 3, u - h - 5),
        ae.hi,
        ae.mid,
        V.K0,
        1,
        "center"
      );
    }
    const i = Math.max(f + h + 6, Math.round(M * 0.59)), G = Math.max(38, M - i - 4), H = y.clamp(d - 2, 24, 38), L = Math.round(p + (d - H) * 0.5);
    y.drawBeveledCard(U, i, L, G, H, V, N ? E : $, {});
    const P = i + Math.round(G * 0.5), I = a.targetVal !== null && a.targetVal !== void 0 ? `${a.vsType || "DC"} ${a.targetVal}` : F.catBadge, Q = N && a.total !== null && a.total !== void 0 ? `TOT ${a.total}` : "ROLL", oe = a.outcome === "crit" ? "CRIT" : a.outcome === "fumble" ? "FUMBLE" : F.isPass ? "PASS" : "FAIL", x = y.measurePixelText(F.stamp, 1) <= G - 6 ? F.stamp : oe;
    H >= 30 ? (y.drawPixelText(
      U,
      I,
      P,
      L + Math.round(H * 0.22),
      V.K2,
      V.K1,
      V.K0,
      1,
      "center"
    ), y.drawPixelText(
      U,
      Q,
      P,
      L + Math.round(H * 0.52),
      E.hi,
      E.mid,
      V.K0,
      1,
      "center"
    ), N && y.drawPixelText(
      U,
      x,
      P,
      L + Math.round(H * 0.8),
      E.hi,
      E.mid,
      V.K0,
      1,
      "center"
    )) : (y.drawPixelText(
      U,
      N ? x : I,
      P,
      L + Math.round(H * 0.32),
      E.hi,
      E.mid,
      V.K0,
      1,
      "center"
    ), y.drawPixelText(
      U,
      Q,
      P,
      L + Math.round(H * 0.72),
      V.K3,
      E.mid,
      V.K0,
      1,
      "center"
    )), U.fillStyle = V.K0, U.fillRect(0, Y - _, M, _), U.fillStyle = E.mid, U.fillRect(0, Y - _, M, 1);
    const C = be.w / M, ee = be.h / Y, de = Math.round(n * ee);
    ge.save(), ge.imageSmoothingEnabled = !1, ge.clearRect(0, 0, be.w, be.h), ge.drawImage(S, 0, 0, be.w, be.h), fe.drawActorToken(ge, {
      name: b.name,
      archetype: b.archetype,
      seed: b.seed,
      role: b.roleText,
      cx: Math.round(r * C),
      cy: Math.round(m * ee),
      maxDrawW: Math.min(
        Math.round(be.w * 0.24),
        Math.max(40, Math.round((f - h - 6) * C))
      ),
      maxDrawH: Math.max(44, Math.round(de * 0.86)),
      hdMain: !0,
      integerSnap: !0,
      safeRect: {
        x0: 4,
        y0: 4,
        x1: Math.max(48, Math.round((f - h - 4) * C)),
        y1: de
      },
      facing: 1,
      pose: N ? F.endPose : F.actPose,
      tSec: v,
      pal: V,
      toneKey: N ? F.toneKey : "CYAN"
    }), y.drawCornerBadge(ge, F.catBadge || "CHECK", V, $, Math.floor(be.w * 0.42)), ge.fillStyle = V.K3, ge.font = (g.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', ge.textBaseline = "middle";
    const le = N && F.effect ? `${F.topic} · ${F.effect}` : F.topic;
    return ge.fillText(
      String(le || ""),
      8,
      be.h - Math.round(_ * ee * 0.48),
      Math.max(60, be.w - 16)
    ), ge.restore(), { active: Ae < (Ie || te(Te)), beatIdx: D, landed: N };
  }
  function _e() {
    q == null || q.clearCache();
  }
  return {
    MODULE_VER: Wn,
    normalizeData: ce,
    getDurationMs: te,
    getPreviewMs: se,
    getTriggers: ie,
    renderFrame: ye,
    clearCache: _e
  };
}
const qn = "1.1.0-loot-worldpack", Jn = {
  name: "Hero",
  archetype: "human",
  seed: 1
};
function Qn(y, o, R, k) {
  const J = Ri(y, o), q = k ? null : gi(y, o, R), fe = k || Si(y, o, R, q);
  let ce = null, te = null, se = null, ie = 0, ye = 0;
  function _e(z, V, t, B, M) {
    if (!V || !z) return !1;
    ce || (ce = Bi());
    const Y = ce.renderToBuffer(V, {
      pixelScale: 2,
      outlineMode: V.outlineMode || "cq02",
      outlineRatio: V.outlineRatio || 0.2
    });
    if (!(Y != null && Y.width) || !Y.height || (te || (te = y.createOffscreen(Y.width, Y.height)), !te)) return !1;
    (te.width !== Y.width || te.height !== Y.height) && (te.width = Y.width, te.height = Y.height);
    const U = te.getContext("2d");
    return U ? ((!se || ie !== Y.width || ye !== Y.height) && (se = U.createImageData(Y.width, Y.height), ie = Y.width, ye = Y.height), se.data.set(Y.data), U.putImageData(se, 0, 0), z.save(), z.imageSmoothingEnabled = !1, z.drawImage(
      te,
      0,
      0,
      Y.width,
      Y.height,
      Math.round(t),
      Math.round(B),
      Math.round(M),
      Math.round(M)
    ), z.restore(), !0) : !1;
  }
  function ge(z, V, t, B) {
    return J.normalizeLootScene(z, V, t, B);
  }
  function S(z) {
    var V;
    return ((V = z == null ? void 0 : z.timeline) == null ? void 0 : V.durationMs) || 1850;
  }
  function be(z, V) {
    return Math.round((V || S(z)) * 0.78);
  }
  function Ae(z) {
    const V = z == null ? void 0 : z.delta;
    return [
      {
        id: "loot_0",
        atMs: 520,
        stopMs: (V == null ? void 0 : V.mode) === "lvup" ? 54 : 24,
        invMs: 0,
        type: (V == null ? void 0 : V.mode) === "lvup" ? "level_up" : V != null && V.isSettlement ? "settlement" : "loot_reveal"
      }
    ];
  }
  function Ie(z, V, t, B, M, Y, U) {
    var G, H;
    const A = o.getEffectivePalette((U == null ? void 0 : U.pal) || y.getPal()), O = (U == null ? void 0 : U.paletteId) || y.prefs.paletteId || "octopath_hd2d", W = V.width || 160, b = V.height || 48, g = V.getContext("2d"), K = Y.context, D = Y.delta, F = D.mode || "loot";
    if (!g)
      return { active: B < (M || S(Y)), mode: F };
    const j = Y.roster.allies[0] || Jn, T = y.clamp(B / (M || S(Y)), 0, 1), N = B / 1e3, v = (U == null ? void 0 : U.metrics) || y.computeStageMetrics(t.w, t.h, W, b), E = v.safeBox, $ = 14, _ = 4, p = Math.max(_ + 20, b - $ - 2), n = p - _;
    g.clearRect(0, 0, W, b);
    const d = y.getBakedBg(
      W,
      b,
      K.biome || "town",
      K.atmo || "day",
      K.indoor || !1,
      K.seed || 1,
      A,
      O
    );
    d ? g.drawImage(d, 0, 0) : (g.fillStyle = A.K0, g.fillRect(0, 0, W, b));
    const e = F === "lvup" ? "VIOLET" : F === "settlement" ? "GREEN" : "GOLD", r = y.getTone(A, e), m = y.getTone(A, "GOLD"), h = y.getTone(A, "CYAN");
    y.fillBayer(g, 0, 0, W, b, 5, A.K0);
    let f = null;
    const u = [];
    if (F === "lvup") {
      const L = Math.max(E.x0 + 12, Math.round(W * 0.18)), P = Math.round((24 + Math.sin(N * 6) * 3) * v.scale);
      y.fillBayer(g, Math.max(0, L - Math.round(P / 2)), 0, P, b, 7, r.mid), g.fillStyle = r.hi, g.fillRect(L - 2, 0, 4, b), (G = D.levelUp) != null && G.isMilestone && y.drawShockRing(
        g,
        L,
        Math.round(_ + n * 0.6),
        Math.round(28 * v.scale),
        Math.round(14 * v.scale),
        T,
        A,
        m
      );
      const I = Math.max(L + 18, Math.round(W * 0.35)), Q = Math.max(58, W - I - 4), oe = y.clamp(n - 2, 22, 38), x = Math.round(_ + (n - oe) * 0.5), C = D.levelUp || { fromLvl: 1, toLvl: 2, pb: 2, hpGain: 4, mpGain: 2 };
      y.drawBeveledCard(g, I, x, Q, oe, A, m, {});
      const ee = I + Math.round(Q * 0.5), de = `LV.${C.fromLvl} -> LV.${C.toLvl}`, le = `PB+${C.pb} HP+${C.hpGain} MP+${C.mpGain}`, ae = y.measurePixelText(le, 1) <= Q - 6 ? le : `HP+${C.hpGain} MP+${C.mpGain}`;
      y.drawPixelText(
        g,
        de,
        ee,
        x + Math.round(oe * 0.32),
        m.hi,
        m.mid,
        A.K0,
        1,
        "center"
      ), y.drawPixelText(
        g,
        ae,
        ee,
        x + Math.round(oe * 0.72),
        A.K3,
        A.K2,
        A.K0,
        1,
        "center"
      ), f = {
        vx: L,
        vy: p,
        maxVxRight: I - 4,
        pose: "victory",
        toneKey: "GOLD"
      };
    } else if (F === "settlement") {
      for (let P = 0; P < b; P += 4)
        g.fillStyle = P % 8 === 0 ? A.K1 : A.K0, g.fillRect(0, P, W, 1);
      const L = Math.max(18, n - 2);
      y.drawBeveledCard(g, 6, _ + 1, W - 12, L, A, r, {}), y.drawPixelSeal(
        g,
        "OK",
        W - 22,
        _ + Math.round(L * 0.52),
        Math.min(1, T * 1.6),
        A,
        m
      );
    } else {
      const L = Math.max(E.x0 + 10, Math.round(W * 0.16)), P = Math.max(L + 18, Math.round(W * 0.32)), I = Math.max(52, W - P - 4), Q = y.easeOutCubic(Math.min(1, T * 1.4)), oe = _ + 4;
      let x = P;
      const C = D.expDelta ? `EXP+${Math.round(D.expDelta * Q)}` : "", ee = D.goldDelta ? `GOLD${D.goldDelta > 0 ? "+" : ""}${Math.round(D.goldDelta * Q)}` : "", de = !!(C && ee) && y.measurePixelText(C, 1) + y.measurePixelText(ee, 1) + 8 > I, le = de ? D.expDelta ? `XP+${Math.round(D.expDelta * Q)}` : "" : C, ae = de ? D.goldDelta ? `G${D.goldDelta > 0 ? "+" : ""}${Math.round(D.goldDelta * Q)}` : "" : ee;
      le && (y.drawPixelText(
        g,
        le,
        x,
        oe,
        h.hi,
        h.mid,
        A.K0,
        1,
        "left"
      ), x += y.measurePixelText(le, 1) + (de ? 6 : 10)), ae && x + 16 < W - 2 && y.drawPixelText(
        g,
        ae,
        x,
        oe,
        m.hi,
        m.mid,
        A.K0,
        1,
        "left"
      );
      const ue = D.itemsGained || [], re = le || ae ? _ + 10 : _ + 3, w = Math.max(16, p - re), Z = ue.length ? Math.min(ue.length, I < 72 ? 2 : I < 104 ? 3 : 4) : 0, Re = v.isCompact ? 3 : 5, Le = Z > 0 ? y.clamp(
        Math.min(w, Math.floor((I - Re * (Z - 1)) / Z)),
        16,
        28
      ) : 20, he = Math.round(re + Math.max(0, (w - Le) * 0.5));
      ue.slice(0, Z).forEach((X, me) => {
        const Ee = P + me * (Le + Re);
        if (Ee + Le > W - 2) return;
        const De = y.getTone(
          A,
          X.qualityTier >= 3 ? "VIOLET" : X.qualityTier === 2 ? "GOLD" : "CYAN"
        );
        if (y.drawBeveledCard(g, Ee, he, Le, Le, A, De, {}), X.customIconRig)
          u.push({
            rig: X.customIconRig,
            ix: Ee,
            iy: he,
            slotS: Le,
            iconKey: X.iconKey || "sword",
            qTone: De
          });
        else {
          const pe = Math.floor((Le - 16) * 0.5);
          y.drawMatrix16(
            g,
            X.iconKey || "sword",
            Ee + Math.max(0, pe),
            he + Math.max(0, pe),
            A,
            De,
            1
          );
        }
      }), f = {
        vx: L,
        vy: p,
        maxVxRight: P - 4,
        pose: T > 0.35 ? "victory" : "idle",
        toneKey: "GOLD"
      };
    }
    g.fillStyle = A.K0, g.fillRect(0, b - $, W, $), g.fillStyle = r.mid, g.fillRect(0, b - $, W, 1);
    const a = t.w / W, l = t.h / b, s = Math.round(p * l);
    if (z.save(), z.imageSmoothingEnabled = !1, z.clearRect(0, 0, t.w, t.h), z.drawImage(V, 0, 0, t.w, t.h), f && fe.drawActorToken(z, {
      name: j.name,
      archetype: j.archetype,
      seed: j.seed,
      role: j.roleText,
      cx: Math.round(f.vx * a),
      cy: Math.round(f.vy * l),
      maxDrawW: Math.min(
        Math.round(t.w * 0.26),
        Math.max(40, Math.round(f.maxVxRight * a))
      ),
      maxDrawH: Math.max(44, Math.round(s * 0.86)),
      hdMain: !0,
      integerSnap: !0,
      safeRect: {
        x0: 4,
        y0: 4,
        x1: Math.max(48, Math.round(f.maxVxRight * a)),
        y1: s
      },
      facing: 1,
      pose: f.pose,
      tSec: N,
      pal: A,
      toneKey: f.toneKey
    }), F === "loot" && u.length > 0)
      for (const L of u) {
        const P = Math.max(16, (L.slotS || 24) - 4);
        _e(
          z,
          L.rig,
          (L.ix + 2) * a,
          (L.iy + 2) * l,
          Math.min(P * a, P * l)
        ) || y.drawMatrix16(
          z,
          L.iconKey,
          (L.ix + 4) * a,
          (L.iy + 4) * l,
          A,
          L.qTone,
          Math.max(1, Math.round(a))
        );
      }
    const c = Math.floor(t.w * 0.48);
    F === "lvup" && ((H = D.levelUp) != null && H.isMilestone) ? y.drawCornerBadge(z, "MILESTONE", A, r, c) : F === "settlement" ? y.drawCornerBadge(z, "SETTLE // RECORD", A, r, c) : F === "loot" && y.drawCornerBadge(z, "LOOT // DROP", A, m, c), z.fillStyle = A.K3, z.font = (v.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', z.textBaseline = "middle";
    const i = t.h - Math.round($ * l * 0.48);
    if (F === "settlement") {
      const L = (D.rows || []).map((P) => P.v).filter(Boolean).slice(0, 2).join(" | ");
      z.fillText(
        String(D.topic || "SETTLEMENT"),
        18,
        Math.round((_ + n * 0.54) * l),
        Math.max(60, t.w - 64)
      ), z.fillStyle = r.hi, z.font = (v.isCompact ? "9.5px" : "10px") + ' "JetBrains Mono", "PingFang SC", sans-serif', z.fillText(String(L || ""), 8, i, Math.max(60, t.w - 16));
    } else {
      const L = (D.itemsGained || []).map((P) => `${P.name}×${P.delta}`).join(" · ");
      z.fillText(
        String(L || D.topic || "REWARD"),
        8,
        i,
        Math.max(60, t.w - 16)
      );
    }
    return z.restore(), { active: B < (M || S(Y)), mode: F };
  }
  function Te() {
    if (y.releaseCanvas(te), te = null, se = null, ie = 0, ye = 0, ce) {
      try {
        ce.dispose();
      } catch {
      }
      ce = null;
    }
    q == null || q.clearCache();
  }
  return {
    MODULE_VER: qn,
    normalizeData: ge,
    getDurationMs: S,
    getPreviewMs: be,
    getTriggers: Ae,
    renderFrame: Ie,
    clearCache: Te
  };
}
const Zn = "1.0.0-vignette-atomic", yl = {
  id: "hero",
  name: "Hero",
  side: "ally",
  isHero: !0,
  archetype: "human",
  seed: 1
};
function xn(y, o, R, k) {
  const J = Ri(y, o), q = k ? null : gi(y, o, R), fe = k || Si(y, o, R, q);
  function ce(ge, S, be, Ae) {
    return J.normalizeVignetteScene(ge, S, be, Ae);
  }
  function te(ge) {
    var S;
    return ((S = ge == null ? void 0 : ge.timeline) == null ? void 0 : S.durationMs) || 1650;
  }
  function se(ge, S) {
    return Math.round((S || te(ge)) * 0.72);
  }
  function ie(ge) {
    var be;
    const S = ((be = ge == null ? void 0 : ge.delta) == null ? void 0 : be.vignetteType) || "location";
    return [
      {
        id: `vig_${S}`,
        atMs: 420,
        stopMs: S === "crisis" ? 48 : 0,
        invMs: 0,
        type: `vignette_${S}`
      }
    ];
  }
  function ye(ge, S, be, Ae, Ie, Te, z) {
    const V = o.getEffectivePalette((z == null ? void 0 : z.pal) || y.getPal()), t = (z == null ? void 0 : z.paletteId) || y.prefs.paletteId || "octopath_hd2d", B = (z == null ? void 0 : z.perfTier) || y.prefs.perfTier || "high", M = S.width || 160, Y = S.height || 48, U = S.getContext("2d"), A = Te.context, O = Te.delta, W = O.vignetteType || "location";
    if (!U)
      return { active: Ae < (Ie || te(Te)), vignetteType: W };
    const b = Te.roster.allies.length > 0 ? Te.roster.allies : [yl], g = b[0] || yl, K = y.clamp(Ae / (Ie || te(Te)), 0, 1), D = Ae / 1e3, F = (z == null ? void 0 : z.metrics) || y.computeStageMetrics(be.w, be.h, M, Y), j = F.safeBox, T = 14, N = 4, v = Math.max(N + 20, Y - T - 2), E = v - N, $ = W === "crisis" ? "RED" : W === "rest" ? "GOLD" : W === "quest" ? "VIOLET" : "CYAN", _ = y.getTone(V, $), p = y.getTone(V, "GOLD");
    U.clearRect(0, 0, M, Y);
    const n = y.getBakedBg(
      M,
      Y,
      A.biome || "town",
      W === "rest" ? "night" : A.atmo || "day",
      A.indoor || !1,
      A.seed || 1,
      V,
      t
    );
    n ? U.drawImage(n, 0, 0) : (U.fillStyle = V.K0, U.fillRect(0, 0, M, Y)), y.fillBayer(U, 0, 0, M, Y, W === "crisis" ? 7 : 5, V.K0);
    const d = [];
    if (W === "crisis") {
      const f = Math.sin(D * 12) > 0 ? _.hi : _.mid;
      U.fillStyle = f, U.fillRect(0, 0, M, 3), U.fillRect(0, Y - T - 2, M, 2);
      const u = Math.max(j.x0 + 10, Math.round(M * 0.17)), a = Math.max(u + 18, Math.round(M * 0.36)), l = Math.max(36, M - a - 8), s = Math.round(N + E * 0.56), c = y.clamp((O.pct ?? 20) / 100, 0, 1);
      y.drawPixelText(
        U,
        `${Math.round(c * 100)}%`,
        a + Math.round(l * 0.5),
        Math.max(N + 5, s - 6),
        _.hi,
        _.mid,
        V.K0,
        1,
        "center"
      ), y.drawSegmentedBar(U, a, s, l, 8, c, V, {
        segs: F.isCompact ? 8 : 10,
        hiCol: _.hi,
        midCol: _.mid
      }), d.push({
        unit: g,
        vx: u,
        vy: v,
        facing: 1,
        pose: "hurt",
        toneKey: "RED",
        maxVxRight: a - 4
      });
    } else if (W === "rest") {
      const f = Math.round(M * 0.5), u = v;
      y.drawSolidDiamond(
        U,
        f,
        u - 4,
        5 + Math.round(Math.sin(D * 10)),
        V,
        _.hi,
        _.mid,
        V.K3
      );
      for (let s = 0; s < 4; s++) {
        const c = u - 8 - (Ae * 0.02 + s * 9) % Math.max(14, E - 6), i = f + Math.round(Math.sin(D * 4 + s * 2) * 5);
        U.fillStyle = _.hi, U.fillRect(i, Math.round(c), 2, 2);
      }
      const a = Math.max(j.x0 + 10, Math.round(M * 0.22));
      d.push({
        unit: g,
        vx: a,
        vy: v,
        facing: 1,
        pose: "idle",
        toneKey: "GOLD",
        maxVxRight: f - 8
      });
      const l = b[1];
      if (l) {
        const s = Math.min(j.x1 - 10, Math.round(M * 0.78));
        d.push({
          unit: l,
          vx: s,
          vy: v,
          facing: -1,
          pose: "idle",
          toneKey: "GREEN",
          minVxLeft: f + 8
        });
      }
    } else if (W === "quest") {
      const f = Math.max(18, E - 2);
      y.drawBeveledCard(U, 8, N + 1, M - 16, f, V, _, {}), y.drawPixelSeal(
        U,
        "Q",
        M - 22,
        N + Math.round(f * 0.52),
        Math.min(1, K * 1.6),
        V,
        p
      );
    } else {
      y.drawWeather(U, M, Y, A.weather || "dust", D, A.seed || 1, V, B);
      const f = Math.max(j.x0 + 12, Math.round(M * 0.16)), u = Math.min(40, Math.max(16, Math.round(M * 0.26))), a = Math.round(f + y.easeOutQuad(K) * u);
      d.push({
        unit: g,
        vx: a,
        vy: v,
        facing: 1,
        pose: "walk",
        toneKey: "CYAN"
      });
    }
    U.fillStyle = V.K0, U.fillRect(0, Y - T, M, T), U.fillStyle = _.mid, U.fillRect(0, Y - T, M, 1);
    const e = be.w / M, r = be.h / Y, m = Math.round(v * r);
    ge.save(), ge.imageSmoothingEnabled = !1, ge.clearRect(0, 0, be.w, be.h), ge.drawImage(S, 0, 0, be.w, be.h);
    for (const f of d) {
      const u = f.minVxLeft !== void 0 ? Math.round(f.minVxLeft * e) : 4, a = f.maxVxRight !== void 0 ? Math.max(u + 40, Math.round(f.maxVxRight * e)) : be.w - 4;
      fe.drawActorToken(ge, {
        name: f.unit.name,
        archetype: f.unit.archetype,
        seed: f.unit.seed,
        role: f.unit.roleText,
        cx: Math.round(f.vx * e),
        cy: Math.round(f.vy * r),
        maxDrawW: Math.min(Math.round(be.w * 0.26), Math.max(40, a - u)),
        maxDrawH: Math.max(44, Math.round(m * 0.86)),
        hdMain: !0,
        integerSnap: !0,
        safeRect: { x0: u, y0: 4, x1: a, y1: m },
        facing: f.facing,
        pose: f.pose,
        tSec: D,
        pal: V,
        toneKey: f.toneKey
      });
    }
    y.drawCornerBadge(
      ge,
      O.stamp || (W === "crisis" ? "WARNING" : W === "rest" ? "RESTED" : W === "quest" ? "QUEST" : "ARRIVED"),
      V,
      W === "rest" ? y.getTone(V, "GREEN") : _,
      Math.floor(be.w * 0.48)
    ), ge.fillStyle = V.K3, ge.font = (F.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', ge.textBaseline = "middle";
    const h = O.subtitle ? `${O.title} · ${O.subtitle}` : O.title;
    return ge.fillText(
      String(h || ""),
      8,
      be.h - Math.round(T * r * 0.48),
      Math.max(60, be.w - 16)
    ), ge.restore(), { active: Ae < (Ie || te(Te)), vignetteType: W };
  }
  function _e() {
    q == null || q.clearCache();
  }
  return {
    MODULE_VER: Zn,
    normalizeData: ce,
    getDurationMs: te,
    getPreviewMs: se,
    getTriggers: ie,
    renderFrame: ye,
    clearCache: _e
  };
}
const vn = "hd2d-pixel-theater", Cn = "view-hd2d-stage", eo = "stage-hd2d", ci = /<(fight|character|check|loot|lvup|vignette)\b[^>]*>([\s\S]*?)<\/\1>/gi;
function to(y) {
  if (!y) return [];
  const o = [];
  ci.lastIndex = 0;
  let R = ci.exec(y);
  for (; R !== null; ) {
    const k = (R[1] ?? "").toLowerCase(), J = (R[2] ?? "").trim(), q = k === "lvup" ? "loot" : k === "fight" || k === "character" || k === "check" || k === "loot" || k === "vignette" ? k : "vignette";
    o.push({ kind: q, tagName: k, rawBody: J }), R = ci.exec(y);
  }
  return ci.lastIndex = 0, o;
}
function io(y = {}) {
  const o = nn(y.prefs, y.doc), R = y.worldAdapters ?? Xl(), k = y.spriteBank ?? null, J = fn(o), q = Sn(o, R), fe = En({
    kernel: o,
    vfxExt: J,
    parser: q,
    worldAdapters: R,
    spriteBank: k
  }), ce = bl(o, R), te = Si(o, R, k), se = gi(o, R, k), ie = Ri(o, R), ye = Un(o, R, k, te), _e = Qn(o, R, k, te), ge = xn(o, R, k, te);
  return {
    kernel: o,
    worldAdapters: R,
    vfxExt: J,
    combatParser: q,
    combatRenderer: fe,
    characterParser: ce,
    actorHelper: te,
    characterRenderer: se,
    noncombatParser: ie,
    checkRenderer: ye,
    lootRenderer: _e,
    vignetteRenderer: ge,
    dispose: () => {
      fe.dispose(), o.destroy();
    }
  };
}
function lo(y) {
  const o = y.type.toLowerCase();
  return o.includes("fight") || o.includes("combat") || o.includes("attack") || o.includes("damage") || o.includes("skill") ? "fight" : o.includes("character") || o.includes("debut") || o.includes("npc") || o.includes("portrait") ? "character" : o.includes("check") || o.includes("roll") || o.includes("dice") || o.includes("d20") ? "check" : o.includes("loot") || o.includes("item") || o.includes("reward") || o.includes("level") || o.includes("lvup") || o.includes("economy") ? "loot" : "vignette";
}
function no(y, o) {
  const R = o.rawText ?? "", k = o.payload ?? {};
  if (o.kind === "fight") {
    const q = R ? y.combatParser.parseRawFightBlock(R) : k, fe = y.combatRenderer.normalizeData("fight", q, {
      location: typeof k.location == "string" ? k.location : o.title || void 0
    }), ce = Math.max(1200, y.combatRenderer.getDurationMs(fe));
    return {
      kind: "fight",
      title: o.title || fe.context.biomeLabel || "COMBAT",
      durationMs: ce,
      data: fe
    };
  }
  if (o.kind === "character") {
    const q = y.characterRenderer.normalizeData("character", {
      rawText: R,
      name: typeof k.name == "string" ? k.name : o.title || "HERO",
      ...k
    });
    return {
      kind: "character",
      title: o.title || q.roster.character.badgeText || "CHARACTER",
      durationMs: Math.max(1200, y.characterRenderer.getDurationMs(q)),
      data: q
    };
  }
  if (o.kind === "check") {
    const q = y.checkRenderer.normalizeData("check", {
      rawText: R,
      text: R,
      label: o.title,
      ...k
    }), fe = q.timeline.events[0];
    return {
      kind: "check",
      title: o.title || (fe == null ? void 0 : fe.topic) || "CHECK",
      durationMs: Math.max(1200, y.checkRenderer.getDurationMs(q)),
      data: q
    };
  }
  if (o.kind === "loot") {
    const q = y.lootRenderer.normalizeData("loot", {
      rawText: R,
      text: R,
      ...k
    });
    return {
      kind: "loot",
      title: o.title || q.delta.mode.toUpperCase() || "LOOT",
      durationMs: Math.max(1200, y.lootRenderer.getDurationMs(q)),
      data: q
    };
  }
  const J = y.vignetteRenderer.normalizeData("vignette", {
    rawText: R,
    text: R,
    headline: o.title,
    ...k
  });
  return {
    kind: "vignette",
    title: o.title || J.delta.vignetteType.toUpperCase() || "SCENE",
    durationMs: Math.max(1200, y.vignetteRenderer.getDurationMs(J)),
    data: J
  };
}
function oo(y, o, R, k) {
  const J = R.getContext("2d");
  if (!J) return !1;
  const q = Math.max(160, R.width || 320), fe = Math.max(90, R.height || 180), ce = Math.max(160, Math.round(q / 2)), te = Math.max(90, Math.round(fe / 2)), se = y.kernel.createOffscreen(ce, te);
  if (!se) return !1;
  const ie = { w: q, h: fe, vw: ce, vh: te };
  return o.kind === "fight" ? y.combatRenderer.renderFrame(
    J,
    se,
    ie,
    k,
    o.durationMs,
    o.data
  ) : o.kind === "character" ? y.characterRenderer.renderFrame(
    J,
    se,
    ie,
    k,
    o.durationMs,
    o.data
  ) : o.kind === "check" ? y.checkRenderer.renderFrame(
    J,
    se,
    ie,
    k,
    o.durationMs,
    o.data
  ) : o.kind === "loot" ? y.lootRenderer.renderFrame(
    J,
    se,
    ie,
    k,
    o.durationMs,
    o.data
  ) : y.vignetteRenderer.renderFrame(
    J,
    se,
    ie,
    k,
    o.durationMs,
    o.data
  ), y.kernel.releaseCanvas(se), !0;
}
function so(y = {}) {
  const o = io(y), R = Math.max(1, y.maxQueueSize ?? 12), k = [];
  let J = -1;
  const q = /* @__PURE__ */ new Set(), fe = () => {
    for (const S of q)
      S();
  }, ce = (S) => {
    for (k.push(S); k.length > R; )
      k.shift();
    return J = k.length - 1, fe(), S;
  }, te = (S) => ce(no(o, S)), se = (S) => {
    const be = to(S), Ae = [];
    for (const Ie of be)
      Ae.push(
        te({
          kind: Ie.kind,
          title: Ie.tagName.toUpperCase(),
          rawText: Ie.rawBody
        })
      );
    return Ae;
  }, ie = (S, be) => {
    var Ae, Ie, Te;
    for (const z of S) {
      const V = lo(z), t = typeof ((Ae = z.payload) == null ? void 0 : Ae.rawText) == "string" ? z.payload.rawText : typeof ((Ie = z.payload) == null ? void 0 : Ie.text) == "string" ? z.payload.text : "", B = typeof ((Te = z.payload) == null ? void 0 : Te.title) == "string" ? z.payload.title : z.actors.length > 0 ? `${z.type} · ${z.actors.join(" / ")}` : z.type;
      te({
        kind: V,
        title: B,
        rawText: t,
        payload: {
          ...z.payload ?? {},
          actors: z.actors,
          deltas: z.deltas,
          tone: z.tone,
          tags: z.tags ?? []
        }
      });
    }
  }, ye = (S) => {
    const be = se(S.summary);
    S.cues.length > 0 ? ie(S.cues, S.world) : be.length === 0 && S.summary.trim().length > 0 && te({
      kind: "vignette",
      title: S.world.worldId || "SCENE",
      rawText: S.summary
    });
  }, _e = () => {
    k.length = 0, J = -1, o.combatRenderer.clearCache(), o.kernel.clearBackdropCache(), fe();
  }, ge = () => {
    k.length = 0, J = -1, q.clear(), o.dispose();
  };
  return {
    id: y.id ?? vn,
    name: y.name ?? "HD-2D 像素剧场",
    socketVersion: Wl,
    capabilities: {
      supportsCues: !0,
      supportsThemes: !0,
      supportsAnimatedTransitions: !0
    },
    suite: o,
    onFrame: ye,
    onCues: ie,
    reset: _e,
    dispose: ge,
    enqueueScene: te,
    enqueueFromText: se,
    getQueue: () => [...k],
    getActiveScene: () => J >= 0 ? k[J] ?? null : null,
    selectScene: (S) => S < 0 || S >= k.length ? null : (J = S, fe(), k[J] ?? null),
    nextScene: () => k.length === 0 ? null : (J = (J + 1) % k.length, fe(), k[J] ?? null),
    renderActiveToCanvas: (S, be) => {
      const Ae = J >= 0 ? k[J] ?? null : null;
      return Ae ? oo(o, Ae, S, be) : !1;
    },
    subscribe: (S) => (q.add(S), () => {
      q.delete(S);
    })
  };
}
function co(y = {}) {
  let o = null, R = null;
  const k = () => {
    var q;
    R && (R(), R = null), o && ((q = o.dispose) == null || q.call(o), o = null);
  }, J = (q, fe) => {
    k();
    const ce = q, te = ce.ownerDocument, se = te.defaultView, ie = y.controller ?? so({
      ...y,
      doc: te
    });
    y.controller || (o = ie);
    const ye = te.createElement("div");
    ye.style.display = "flex", ye.style.flexDirection = "column", ye.style.gap = "8px", ye.style.width = "100%", ye.style.boxSizing = "border-box", ye.style.padding = "8px", ye.style.background = "var(--mvu-surface, #12101a)", ye.style.border = "1px solid var(--mvu-border, #3c3454)", ye.style.borderRadius = "8px", ye.style.color = "var(--mvu-txt, #f4f1ea)", ye.style.fontFamily = '"JetBrains Mono", "PingFang SC", monospace', ye.style.fontSize = "12px";
    const _e = te.createElement("div");
    _e.style.display = "flex", _e.style.alignItems = "center", _e.style.justifyContent = "space-between", _e.style.gap = "8px";
    const ge = te.createElement("span");
    ge.style.fontWeight = "700", ge.style.fontSize = "12px", ge.textContent = y.title ?? "HD-2D 像素剧场";
    const S = te.createElement("div");
    S.style.display = "flex", S.style.alignItems = "center", S.style.gap = "6px";
    const be = (j) => {
      const T = te.createElement("button");
      return T.type = "button", T.textContent = j, T.style.padding = "3px 8px", T.style.fontSize = "11px", T.style.borderRadius = "4px", T.style.border = "1px solid var(--mvu-border, #4a4068)", T.style.background = "var(--mvu-bg, #1c1829)", T.style.color = "var(--mvu-txt, #f4f1ea)", T.style.cursor = "pointer", T;
    }, Ae = be("暂停"), Ie = be("重播"), Te = be("下一幕");
    S.appendChild(Ae), S.appendChild(Ie), S.appendChild(Te), _e.appendChild(ge), _e.appendChild(S);
    const z = te.createElement("canvas");
    z.width = 480, z.height = 240, z.style.width = "100%", z.style.height = "180px", z.style.display = "block", z.style.borderRadius = "6px", z.style.background = "#0b0912", z.style.imageRendering = "pixelated", ye.appendChild(_e), ye.appendChild(z), ce.replaceChildren(ye);
    let V = ie.suite.kernel.prefs.theaterAutoPlay, t = 0, B = 0, M = 0;
    const Y = () => {
      const j = fe.getPluginState();
      ct(j) && typeof j.rawTheaterText == "string" && ie.enqueueFromText(j.rawTheaterText);
      const T = ie.getActiveScene();
      T && (ge.textContent = `${T.kind.toUpperCase()} · ${T.title}`);
    }, U = () => {
      const j = ie.getActiveScene();
      j && (ge.textContent = `${j.kind.toUpperCase()} · ${j.title}`, ie.renderActiveToCanvas(z, t));
    }, A = (j) => {
      if (!V) return;
      B === 0 && (B = j);
      const T = Math.min(100, Math.max(0, j - B));
      B = j, t += T;
      const N = ie.getActiveScene();
      if (N) {
        if (t > N.durationMs) {
          t = N.durationMs, U(), V = !1, Ae.textContent = "播放";
          return;
        }
        U();
      }
      se && typeof se.requestAnimationFrame == "function" && (M = se.requestAnimationFrame(A));
    }, O = () => {
      V && se && typeof se.requestAnimationFrame == "function" && (B = 0, M = se.requestAnimationFrame(A));
    }, W = () => {
      if (V = !V, Ae.textContent = V ? "暂停" : "播放", V) {
        const j = ie.getActiveScene();
        j && t >= j.durationMs && (t = 0), O();
      } else M && se && typeof se.cancelAnimationFrame == "function" && (se.cancelAnimationFrame(M), M = 0);
    }, b = () => {
      t = 0, V = !0, Ae.textContent = "暂停", U(), O();
    }, g = () => {
      ie.nextScene(), t = 0, U();
    };
    Ae.addEventListener("click", W), Ie.addEventListener("click", b), Te.addEventListener("click", g);
    const K = fe.subscribe(() => {
      Y(), t = 0, U();
    }), D = ie.subscribe(() => {
      t = 0, U();
    });
    Y(), U(), O();
    const F = () => {
      M && se && typeof se.cancelAnimationFrame == "function" && (se.cancelAnimationFrame(M), M = 0), Ae.removeEventListener("click", W), Ie.removeEventListener("click", b), Te.removeEventListener("click", g), K(), D(), ie.suite.kernel.releaseCanvas(z), ce.replaceChildren();
    };
    return R = F, F;
  };
  return {
    id: y.viewId ?? Cn,
    pluginId: y.pluginId ?? eo,
    slot: "stage",
    title: y.title ?? "HD-2D 像素剧场",
    socketVersion: Fl,
    mount: J,
    unmount: k
  };
}
export {
  gl as CHARACTER_PARSER_VER,
  In as CHARACTER_RENDERER_VER,
  Wn as CHECK_MODULE_VER,
  Li as COMBAT_BIOME_KEYS,
  ui as COMBAT_CADENCE_PROFILES,
  Rt as COMBAT_LABELS,
  eo as HD2D_STAGE_PLUGIN_ID,
  vn as HD2D_STAGE_RENDERER_ID,
  Cn as HD2D_STAGE_VIEW_ID,
  qn as LOOT_MODULE_VER,
  Pn as NONCOMBAT_PARSER_VER,
  Zn as VIGNETTE_MODULE_VER,
  $n as classifyCheckCategory,
  Tn as computeCharacterDiff,
  bl as createCharacterParser,
  gi as createCharacterRenderer,
  Un as createCheckRenderer,
  Sn as createCombatParser,
  En as createCombatRendererModule,
  fn as createCombatVfxExt,
  co as createHd2dStageCustomView,
  so as createHd2dStageRenderer,
  io as createHd2dTheaterSuite,
  Qn as createLootRenderer,
  Si as createNoncombatActorHelper,
  Ri as createNoncombatParser,
  nn as createStageCanvasKernel,
  xn as createVignetteRenderer,
  Ii as decodeSpriteDna,
  to as detectHd2dTheaterTags,
  Nn as detectSettlement,
  Hn as detectVignetteDiff,
  Rl as extractTraits,
  On as normalizeCharacterScene,
  Vn as normalizeCheckScene,
  Yn as normalizeLootScene,
  Gn as normalizeTurnDelta,
  Fn as normalizeVignetteScene,
  Ni as parsePanelMetrics,
  oo as renderCompiledSceneToCanvas,
  pl as resolveActiveScopeId,
  An as resolveBankEntry
};
