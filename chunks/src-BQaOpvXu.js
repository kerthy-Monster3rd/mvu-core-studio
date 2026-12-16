import { i as ht, c as Ll, m as pi, a as Dl, b as Tl, d as Ol, g as Al, h as Ot, e as kt, f as _i, j as Il, k as Fi, l as Wi, n as Bl, o as Pl, p as ji, q as Zt, P as wi, r as zi, s as Ki, B as Nl, t as Gl, u as Ui, v as Hl, W as qi, w as ei, x as Ii, y as $l, C as ci, z as Ji, A as Vl, D as Yl } from "./subapiPainter-CV-SB0mD.js";
import { C as Xl, S as Fl } from "./index-CcXYOcmt.js";
function He(g, a = 0) {
  const w = Number(g);
  return Number.isFinite(w) ? Math.round(w) : a;
}
function Jt(g) {
  if (g == null || g === "") return null;
  const a = Number(g);
  return Number.isFinite(a) ? Math.round(a) : null;
}
function At(g) {
  return String(g ?? "").replace(/【[^】]*】/g, "").replace(/[（(][^）)]*[）)]/g, "").trim();
}
const Wl = Object.freeze([
  { tier: 4, label: "传说", re: /传说|至臻|绝世|神话|LEGENDARY/i },
  { tier: 3, label: "史诗", re: /史诗|特装|军规|圣遗|EPIC/i },
  { tier: 2, label: "稀有", re: /稀有|唯一|特制|定制|军用|精铸|RARE|UNIQUE/i },
  { tier: 1, label: "精良", re: /精良|优秀|强化|改良|战术|UNCOMMON|FINE/i },
  { tier: 0, label: "普通", re: /普通|制式|破损|劣质|COMMON/i }
]);
function Li(g) {
  const a = String(g ?? "");
  for (const w of Wl)
    if (w.re.test(a)) return { tier: w.tier, label: w.label };
  return { tier: 0, label: "普通" };
}
function jl(g) {
  const a = String(g ?? "");
  return /[重巨阔大]|双手|重型|巨型/.test(a) ? "heavy" : /[轻短细匕]|双持|速|疾|迅/.test(a) ? "light" : "std";
}
const zl = Object.freeze({
  form: ["斩击", "穿刺", "钝击", "射击", "弹幕", "护盾", "治疗", "召唤", "控制", "异变"],
  elem: ["无", "火", "冰", "雷", "毒", "光", "暗", "精神"],
  mech: ["单体", "AOE", "连击", "DOT", "穿盾真伤"]
}), Ul = {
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
}, ql = {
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
}, Jl = {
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
function Qi(g) {
  const a = String(g ?? "");
  let w = null, A = null, F = null;
  const v = [], le = /[\[【]([^\]】]{1,36})[\]】]/g;
  let he;
  for (; (he = le.exec(a)) !== null; ) {
    const z = (he[1] ?? "").trim();
    if (!z) continue;
    const Q = z.split(/[\/|,，、\s+]+/).map((de) => de.trim()).filter(Boolean);
    let N = !1;
    for (const de of Q) {
      const Me = Ul[de], Se = ql[de], ce = Jl[de];
      !w && Me ? (w = Me, N = !0) : !A && Se ? (A = Se, N = !0) : !F && ce && (F = ce, N = !0);
    }
    N && v.push(`[${z}]`);
  }
  return { form: w, elem: A, mech: F, explicit: !!(w || A || F), rawTag: v.join(" ") };
}
function fi(g, a) {
  const w = String(g ?? "").trim(), A = String(a ?? "").trim(), F = `${w} ${A}`, v = /免掷骰|自动生效|自动命中|必中|持续结算|部署生效|DOT|触发/.test(F) && !/\d*d\d+|成功/i.test(w);
  let le = "d20", he = 20, z = null, Q = !1, N = !1, de = null, Me = "NONE", Se = null, ce = null;
  const _e = w.match(/d100\s*[（(]\s*(\d+)\s*[）)]/i), Pe = w.match(/2d6\s*[（(]\s*(\d+)\s*[,，+]\s*(\d+)\s*[）)]/i), Fe = w.match(/(\d+)\s*成功\s*(?:vs\s*(\d+))?/i), Ve = w.match(/(\d*)d(\d+)\s*[（(]\s*(\d+)\s*[）)]/i);
  if (_e) {
    le = "d100", he = 100, z = Jt(_e[1]), de = z;
    const se = w.match(/(?:<=|≤|vs)\s*(\d+)/i);
    se && (Me = "SKILL", Se = Jt(se[1]), Se !== null && z !== null && (ce = Se - z)), Q = z !== null && z <= 5 || /大成功|极难|暴击/i.test(F), N = z !== null && z >= 96 || /大失败|失手/i.test(F);
  } else if (Pe) {
    le = "2d6", he = 6, z = He(Pe[1], 0) + He(Pe[2], 0);
    const se = w.match(/=\s*(-?\d+)/);
    de = se ? He(se[1], z) : z, Me = "PBTA", Se = 7, ce = de - 7, Q = de >= 10 || /完全成功|大成功|暴击/i.test(F), N = de <= 6 || /失手|大失败/i.test(F);
  } else if (Fe)
    le = "pool", he = 10, de = He(Fe[1], 0), Fe[2] && (Me = "CONTEST", Se = He(Fe[2], 0), ce = de - Se), Q = ce !== null && ce >= 3 || /大成功|暴击/i.test(F), N = de === 0 && /大失败|失手/i.test(F);
  else {
    Ve && (he = He(Ve[2], 20), z = Jt(Ve[3])), Q = he === 20 && z === 20 || /自然\s*20|大成功|暴击|NAT\s*20/i.test(F), N = he === 20 && z === 1 || /自然\s*1|大失败|失手|NAT\s*1|FUMBLE/i.test(F);
    const se = w.match(/=\s*(-?\d+)/);
    de = se ? Jt(se[1]) : null;
    const fe = w.match(/vs\s*(?:护甲(?:等级)?|AC)\s*[:：]?\s*(\d+)/i), re = w.match(/vs\s*(?:异常\s*)?DC\s*[:：]?\s*(\d+)/i), we = w.match(/vs\s*(?:对抗|敌方|目标)?\s*(\d+)/i);
    fe ? (Me = "AC", Se = Jt(fe[1])) : re ? (Me = "DC", Se = Jt(re[1])) : we && (Me = "CONTEST", Se = Jt(we[1])), de !== null && Se !== null && (ce = de - Se);
  }
  let W = "hit";
  v ? W = "auto" : N ? W = "fumble" : Q ? W = "crit" : /闪避|未命中|落空|失败|格挡|抵挡|弹开|招架|偏斜|免疫|MISS|DODGE|BLOCK/i.test(A) ? W = "miss" : /命中|成功|生效|击中|击破|击杀|部署|恢复|施加|触发|弹反|HIT/i.test(A) ? W = "hit" : ce !== null && (W = ce >= 0 ? "hit" : "miss");
  const C = F.match(/(?:\+\s*优(?:势)?\s*(\d+)|优(?:势)?\s*\+\s*(\d+))/), ae = F.match(/(?:-\s*劣(?:势)?\s*(\d+)|劣(?:势)?\s*-\s*(\d+))/), ee = C ? Math.max(1, He(C[1] || C[2], 1)) : ae ? -Math.max(1, He(ae[1] || ae[2], 1)) : /优势|双骰取高|\bADV\b/i.test(F) ? 1 : /劣势|双骰取低|\bDIS\b/i.test(F) ? -1 : 0;
  return {
    raw: w,
    system: le,
    isAuto: v,
    dieSides: he,
    naturalRoll: z,
    isNat20: Q,
    isNat1: N,
    advantageDelta: ee,
    total: de,
    rollTotal: de,
    vsType: Me,
    targetVal: Se,
    margin: ce,
    outcome: W
  };
}
function Ei(g) {
  const a = String(g ?? "").trim(), w = /^\s*\+/.test(a), A = /敌自伤|反伤|自伤/.test(a), F = [...a.matchAll(/([+-])?\s*(\d+)\s*([一-龥A-Za-z]{0,4})/g)];
  if (!F.length) return { total: 0, isPlusSign: w, isSelfReflect: A, parts: [] };
  let v = 0;
  const le = [];
  for (const he of F) {
    const z = He(he[2], 0);
    z > 0 && (v += z, le.push({ val: z, tag: (he[3] || "").trim() }));
  }
  return { total: v, isPlusSign: w, isSelfReflect: A, parts: le };
}
function ui(g) {
  const a = {
    shieldPoints: 0,
    vehiclePoints: 0,
    acBonus: 0,
    dcBonus: 0,
    debuffs: []
  };
  if (!ht(g)) return a;
  for (const [w, A] of Object.entries(g)) {
    if (A == null || A === "") continue;
    const F = String(A).trim(), v = `${w} ${F}`;
    if (/[（(]\s*护盾\s*[）)]/.test(v)) {
      const z = F.match(/(\d+)/);
      z && (a.shieldPoints += He(z[1], 0));
    }
    if (/[（(]\s*载具\s*[）)]/.test(v)) {
      const z = F.match(/(\d+)/);
      z && (a.vehiclePoints += He(z[1], 0));
    }
    const le = F.match(/AC\s*([+-]\s*\d+)/i);
    le && le[1] && (a.acBonus += He(le[1].replace(/\s+/g, ""), 0));
    const he = F.match(/DC\s*([+-]\s*\d+)/i);
    if (he && he[1] && (a.dcBonus += He(he[1].replace(/\s+/g, ""), 0)), /[（(]\s*负面\s*[）)]/.test(v)) {
      const z = F.match(/(-?\d+)\s*(?:HP|生命)\s*\/\s*(?:轮|回合)/i);
      a.debuffs.push({ name: w, dotPerTurn: z ? Math.abs(He(z[1], 0)) : 0 });
    }
  }
  return a;
}
function Ql(g) {
  const a = String(g ?? "").trim();
  if (!a) return { swarmState: "none", tags: [] };
  let w = "none";
  /围攻|列阵|齐射阵/.test(a) ? w = "siege" : /崩溃|溃散|溃退/.test(a) && (w = "collapsed");
  const F = a.split(/[·•,，、;；]+/).map((v) => v.trim()).filter(Boolean).map((v) => {
    const le = v.match(/(-?\d+)\s*(?:HP|生命)?\s*\/\s*(?:轮|回合)/i);
    let he = "stance";
    le || /灼烧|燃烧|流血|中毒|剧毒|酸蚀|腐蚀|侵蚀/.test(v) ? he = "dot" : /眩晕|麻痹|冻结|定身|束缚|倒地|濒死|昏迷|恐惧|混乱|缴械/.test(v) ? he = "cc" : /围攻|列阵|强化|狂暴|充能|隐身|蓄力|护盾|援护|铁壁|专注|增益/.test(v) ? he = "buff" : /崩溃|溃散|虚弱|破甲|易伤|减速|重伤/.test(v) && (he = "debuff");
    const z = /毒|酸/.test(v) ? "毒" : /冰|冻/.test(v) ? "冰" : /雷|电/.test(v) ? "雷" : /暗|诅咒|恐/.test(v) ? "暗" : /火|灼|燃/.test(v) ? "火" : "无", Q = z === "毒" ? "GREEN" : z === "冰" || z === "雷" ? "CYAN" : z === "暗" ? "VIOLET" : "RED";
    return { raw: v, kind: he, dotDmg: le ? Math.abs(He(le[1], 0)) : 0, element: z, toneKey: Q };
  });
  return { swarmState: w, tags: F };
}
function mi(g, a = !1) {
  const w = String(g ?? "");
  return /史莱姆|软泥|黏液|胶质/.test(w) ? "slime" : /幽灵|亡灵|怨灵|死灵|巫妖|幽影|恶魔/.test(w) ? "spirit" : a || /装甲车|载具|炮台|魔像|构造|蒸汽|发条|齿轮|机关/.test(w) ? "mech" : /首领|BOSS|头目|统帅|巨龙|巨兽|霸主|魔王|领主/i.test(w) ? "boss" : /狼|虎|熊|犬|狮|虫|蛛|蛇|野兽|猎犬|鹰|禽|兽|哥布林|兽人/.test(w) ? "beast" : /重甲|板甲|铠甲|骑士|圣骑|铁壁|防爆|铁卫|重装|盾卫/.test(w) ? "armored" : /法|术|牧|祭司|巫|学者|弓手|游侠|斥候|刺客/.test(w) ? "agile" : "human";
}
function Bi(g, a, w, A) {
  const F = A ?? {}, v = `${g || ""} ${a || ""}`.trim(), le = typeof F.indoor == "boolean" ? F.indoor : /(?:Site|Area|Sector|Zone|Lab|Wing|Facility)[-\s]?\w+|地牢|密室|大厅|酒馆|矿洞|教堂|营帐|室内|洞窟|遗迹深处|宫殿|长廊|房间|仓库|地下|塔内|堡内|收容|实验室|机房/i.test(
    v
  );
  let he = F.atmo || "";
  !he && w && (/夜|亥|子|丑|深夜|午夜|凌晨/i.test(w) ? he = "night" : /黄昏|傍晚|暮|夕阳|酉/i.test(w) ? he = "dusk" : /白昼|正午|清晨|上午|午后|巳|午/i.test(w) && (he = "day"));
  const z = F.propStyle === "ruin" ? "ruins" : F.propStyle === "metro" ? "town" : F.propStyle || "";
  let Q = z;
  !Q && v && (/堡|城墙|王座|要塞|圣殿|教堂|宫殿|地牢|黑曜|塔/.test(v) ? Q = "castle" : /林|森|树|荒野|丛林|沼泽|哨卡|营地/.test(v) ? Q = "forest" : /山|雪|峰|峡谷|岩|崖|矿洞|洞窟|石阶|冰/.test(v) ? Q = "mountain" : /(?:Site|Area|Sector|Lab|Wing|Facility)|镇|街|巷|酒馆|市集|关卡|广场|码|桥|村|城|收容/i.test(
    v
  ) ? Q = "town" : /遗迹|废墟|祭坛|古墓|神庙|残垣|石碑/.test(v) && (Q = "ruins"));
  const N = F.weather === "glitch" ? "dust" : F.weather || "";
  return {
    indoor: le,
    atmo: he || "auto",
    biome: Q || "auto",
    weather: N || "auto",
    propStyle: z
  };
}
function Zl(g) {
  const a = String(g ?? "").trim();
  if (!a) return { time: "", loc: "", weatherHint: "", raw: "" };
  const w = a.split(/[|｜]/).map((A) => A.trim()).filter(Boolean);
  return { time: w[0] || "", loc: w[1] || "", weatherHint: w[2] || "", raw: a };
}
const xl = /\s*[（(]\s*(?:友方|敌方|我方|中立|同伴|队友|主角方|敌军|敌人|怪物|首领|npc|ally|allies|foe|enemy|neutral|companion|player|boss)\s*[）)]\s*$/i;
function yi(g) {
  return String(g ?? "").replace(xl, "").trim();
}
function vl(g, a = "canonical") {
  const w = String(g ?? "").trim().toLowerCase();
  let A = "arcane";
  return w === "scifi" || w === "sci-fi" || w === "cyber" ? A = "scifi" : w === "realistic" || w === "grounded" || w === "low_magic" ? A = "grounded" : w === "mythic" || w === "legendary" ? A = "mythic" : (w === "fantasy" || w === "arcane" || w === "magic") && (A = "arcane"), a === "pack" ? A === "grounded" || A === "scifi" ? "realistic" : "fantasy" : a === "character" ? A === "grounded" || A === "scifi" ? "grounded" : "arcane" : A;
}
function Di(g, a) {
  const w = ht(g) ? g : {}, A = (a == null ? void 0 : a.meta) ?? {}, F = String(w.target || A.name || "未知角色").trim(), v = String(w.coreName || F.split(/[·•(（]/)[0] || F), le = yi(v) || F, he = String(w.camp || A.camp || "").trim(), z = String(w.role || A.role || "").trim(), Q = String(w.panel || "").trim(), N = Array.isArray(w.keywords) ? w.keywords.map((_e) => String(_e ?? "").trim()).filter(Boolean) : [], de = [];
  if (Array.isArray(w.details)) {
    for (const _e of w.details)
      if (ht(_e)) {
        const Pe = String(_e.k ?? "").trim(), Fe = String(_e.v ?? "").trim();
        Pe && de.push({ k: Pe, v: Fe });
      }
  }
  const Me = !!(A.isEnemy || /敌|反派|首领|魔王|仇敌|威胁/.test(`${he} ${z}`)), Se = `${F} ${he} ${z} ${Q} ${N.join(" ")} ${de.map((_e) => _e.v).join(" ")}`;
  let ce = "heroic";
  return /首领|BOSS|魔王|领主|霸主|统帅/i.test(Se) ? ce = "boss" : /暗影|刺客|盗贼|黑市|谍报|潜行|幽影/.test(Se) ? ce = "shadow" : /赛博|义体|机甲|收容|Site-|科技|黑客/i.test(Se) ? ce = "cyber" : /诡秘|邪神|巫妖|亡灵|诅咒|秘教|深渊|占卜/.test(Se) ? ce = "occult" : /侦探|警长|佣兵|酒馆|荒野|灰衣|冷峻/.test(Se) && (ce = "noir"), { target: F, coreName: le, camp: he, role: z, panel: Q, keywords: N, details: de, isEnemy: Me, variant: ce };
}
const Cl = /\([^)]*[+*][^)]*\)[+*?{]|[+*]{2,}|(?:\.\*){3,}|\{\s*\d{3,}/;
function en(g) {
  const a = String(g ?? "").trim().slice(0, 160);
  if (!a) return /(?!)/;
  if (!Cl.test(a))
    try {
      return new RegExp(a, "i");
    } catch {
    }
  const w = a.split("|").map((A) => A.trim()).filter(Boolean).slice(0, 24).map((A) => A.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return w.length ? new RegExp(w.join("|"), "i") : /(?!)/;
}
const tn = 8;
function Nt(g, a, w, A, F, v, le) {
  if (A < 2 || F < 2 || le <= 0) return;
  const he = [
    [1, le * 0.28],
    [0.72, le * 0.48],
    [0.44, le * 0.78]
  ];
  g.save();
  for (const [z, Q] of he) {
    const N = Math.max(2, Math.round(A * z)), de = Math.max(1, Math.round(F * z));
    g.fillStyle = Ot(v, Q);
    for (let Me = -de; Me <= de; Me++) {
      const Se = Me / Math.max(1, de), ce = Math.round(N * Math.sqrt(Math.max(0, 1 - Se * Se)));
      ce > 0 && g.fillRect(Math.round(a) - ce, Math.round(w) + Me, ce * 2, 1);
    }
  }
  g.restore();
}
function ln(g, a) {
  const w = a !== void 0 ? a : typeof document < "u" ? document : null, A = {
    paletteId: (g == null ? void 0 : g.paletteId) ?? "octopath_hd2d",
    perfTier: (g == null ? void 0 : g.perfTier) ?? "high",
    theaterAutoPlay: (g == null ? void 0 : g.theaterAutoPlay) ?? !0,
    reduceMotion: (g == null ? void 0 : g.reduceMotion) ?? !1,
    highContrast: (g == null ? void 0 : g.highContrast) ?? !1
  }, F = Ll(A.paletteId), v = /* @__PURE__ */ new Map();
  let le = /* @__PURE__ */ new WeakMap();
  const he = /* @__PURE__ */ new Map(), z = /* @__PURE__ */ new Map();
  let Q = null, N = null;
  function de(I, U) {
    if (!w) return null;
    const t = w.createElement("canvas");
    return t.width = Math.max(1, Math.round(I)), t.height = Math.max(1, Math.round(U)), t;
  }
  function Me(I) {
    if (I)
      try {
        I.width = 0, I.height = 0;
      } catch {
      }
  }
  function Se() {
    for (const I of v.values()) Me(I);
    v.clear(), le = /* @__PURE__ */ new WeakMap(), Me(Q), Me(N), Q = null, N = null;
  }
  function ce() {
    for (const I of z.values()) Me(I);
    z.clear();
  }
  function _e(I, U, t) {
    let B = le.get(I);
    if (B && B.has(U))
      return B.get(U) ?? null;
    let O = v.get(U) ?? null;
    if (!O) {
      if (v.size > 180 && Se(), O = t(), !O) return null;
      v.set(U, O);
    }
    B || (B = /* @__PURE__ */ new Map(), le.set(I, B));
    const e = I.createPattern(O, "repeat");
    return e && B.set(U, e), e;
  }
  function Pe(I, U, t, B, O, e, r) {
    const h = Math.round(B), s = Math.round(O);
    if (h <= 0 || s <= 0 || e <= 0) return;
    if (e >= 16) {
      I.fillStyle = r, I.fillRect(Math.round(U), Math.round(t), h, s);
      return;
    }
    const o = Zt(Math.round(e), 1, 15), l = _e(I, `b|${o}|${r}`, () => {
      const n = de(4, 4);
      if (!n) return null;
      const i = n.getContext("2d");
      if (!i) return null;
      i.fillStyle = r;
      for (let d = 0; d < 4; d++) {
        const M = ei[d];
        if (M)
          for (let m = 0; m < 4; m++)
            (M[m] ?? 16) < o && i.fillRect(m, d, 1, 1);
      }
      return n;
    });
    l && (I.fillStyle = l, I.fillRect(Math.round(U), Math.round(t), h, s));
  }
  function Fe(I, U, t, B, O, e, r, h, s = 5) {
    const o = Math.round(U), l = Math.round(t), n = Math.round(B), i = Math.round(O);
    if (n <= 0 || i <= 0) return;
    const d = Math.max(2, s);
    for (let M = 0; M < d; M++) {
      const m = Math.round(e + (r - e) * (M / (d - 1)));
      if (m <= 0) continue;
      const _ = l + Math.floor(M * i / d), S = l + Math.floor((M + 1) * i / d);
      Pe(I, o, _, n, Math.max(1, S - _), m, h);
    }
  }
  function Ve(I, U, t, B, O, e, r, h = !1) {
    const s = Math.round(B), o = Math.round(O);
    if (s <= 0 || o <= 0) return;
    const l = Zt(Math.round(e), 2, 8), n = _e(I, `h|${l}|${h ? 1 : 0}|${r}`, () => {
      const i = de(l, l);
      if (!i) return null;
      const d = i.getContext("2d");
      if (!d) return null;
      d.fillStyle = r;
      for (let M = 0; M < l; M++)
        d.fillRect(h ? M : l - 1 - M, M, 1, 1);
      return i;
    });
    n && (I.fillStyle = n, I.fillRect(Math.round(U), Math.round(t), s, o));
  }
  function W(I, U) {
    const t = `${I}x${U}`;
    let B = he.get(t);
    return B ? B.fill(0) : (B = new Uint8Array(I * U), he.set(t, B)), B;
  }
  function C(I, U, t, B, O, e, r, h, s, o = {}) {
    const l = Math.round(O), n = Math.round(e), i = typeof o.ditherLv == "number" ? o.ditherLv : 16, d = !!o.hitFlash, M = o.outline !== !1, m = o.outlineHex || s.OUTLINE.ink || s.K0;
    if (M && i >= 16 && !d) {
      I.fillStyle = m;
      for (let _ = 0; _ < B; _++) {
        const S = _ * t;
        let k = -1, T = 0;
        for (let R = 0; R < t; R++) {
          const D = r ? t - 1 - R : R;
          let p = !1;
          U[S + D] === 0 && (p = _ > 0 && (U[S - t + D] ?? 0) > 0 || _ + 1 < B && (U[S + t + D] ?? 0) > 0 || D > 0 && (U[S + D - 1] ?? 0) > 0 || D + 1 < t && (U[S + D + 1] ?? 0) > 0), p ? (T === 0 && (k = R), T++) : T > 0 && (I.fillRect(l + k, n + _, T, 1), T = 0);
        }
        T > 0 && I.fillRect(l + k, n + _, T, 1);
      }
    }
    for (let _ = 0; _ < B; _++) {
      const S = n + _, k = _ * t, T = i < 16 ? ei[(S % 4 + 4) % 4] : null;
      let R = null, D = 0, p = 0;
      const E = () => {
        R && p > 0 && (I.fillStyle = R, I.fillRect(l + D, S, p, 1)), R = null, p = 0;
      };
      for (let c = 0; c < t; c++) {
        const f = r ? t - 1 - c : c, b = U[k + f] ?? 0;
        let K = null;
        if (b !== 0)
          if (i < 16 && T) {
            if ((T[((l + c) % 4 + 4) % 4] ?? 16) < i) {
              const y = h[b] || s.K2;
              K = i > 7 ? y : kt(y, s.K1, 0.48);
            }
          } else
            K = d ? o.flashHex || s.K3 : h[b] || s.K3;
        K === R ? K && p++ : (E(), K && (R = K, D = c, p = 1));
      }
      E();
    }
  }
  function ae(I, U, t, B, O, e, r = 1) {
    let h = Math.round(U), s = Math.round(t);
    const o = Math.round(B), l = Math.round(O), n = Math.abs(o - h), i = Math.abs(l - s), d = h < o ? 1 : -1, M = s < l ? 1 : -1;
    let m = n - i;
    for (I.fillStyle = e; I.fillRect(h, s, r, r), !(h === o && s === l); ) {
      const _ = 2 * m;
      _ > -i && (m -= i, h += d), _ < n && (m += n, s += M);
    }
  }
  function ee(I, U, t, B, O, e, r = 1) {
    let h = Math.round(U), s = Math.round(t);
    const o = Math.round(B), l = Math.round(O), n = Math.abs(o - h), i = Math.abs(l - s), d = h < o ? 1 : -1, M = s < l ? 1 : -1, m = Math.floor(r / 2);
    let _ = n - i;
    for (I.fillStyle = e; I.fillRect(h - m, s - m, r, r), !(h === o && s === l); ) {
      const S = 2 * _;
      S > -i && (_ -= i, h += d), S < n && (_ += n, s += M);
    }
  }
  function se(I, U, t, B, O, e, r, h, s, o = 1) {
    const l = _i(h);
    let n = U, i = t;
    const d = B - U, M = O - t, m = Math.hypot(d, M) || 1, _ = -M / m, S = d / m;
    for (let k = 1; k <= e; k++) {
      const T = k / e, R = k === e ? 0 : (l() - 0.5) * 2 * r, D = Math.round(U + d * T + _ * R), p = Math.round(t + M * T + S * R);
      ae(I, n, i, D, p, s, o), n = D, i = p;
    }
  }
  function fe(I, U, t, B, O, e = null) {
    const r = Math.round(U), h = Math.round(t), s = Math.max(1, Math.round(B));
    e && (I.fillStyle = e, I.fillRect(r - s - 1, h - 1, s * 2 + 3, 3), I.fillRect(r - 1, h - s - 1, 3, s * 2 + 3)), I.fillStyle = O, I.fillRect(r - s, h, s * 2 + 1, 1), I.fillRect(r, h - s, 1, s * 2 + 1), s >= 3 && I.fillRect(r - 1, h - 1, 3, 3);
  }
  function re(I, U, t, B, O, e, r, h = null) {
    const s = Math.round(U), o = Math.round(t), l = Math.max(1, Math.round(B));
    for (let n = -l; n <= l; n++) {
      const i = l - Math.abs(n);
      I.fillStyle = O.K0, I.fillRect(s - i - 1, o + n, i * 2 + 3, 1), I.fillStyle = h && Math.abs(n) < l * 0.5 ? h : n <= 0 ? e : r || e, I.fillRect(s - i, o + n, i * 2 + 1, 1);
    }
  }
  function we(I, U, t, B, O, e, r) {
    const h = Math.max(2, Math.round(B)), s = h * h, o = Math.round(U), l = Math.round(t), n = Zt(Math.round(O * 15), 0, 15);
    if (n <= 1) return;
    const i = n * 0.45;
    for (let d = -h; d <= h; d++) {
      const M = l + d, m = d * d, _ = ei[(M % 4 + 4) % 4];
      if (!_) continue;
      let S = null, k = 0, T = 0;
      const R = () => {
        S && T > 0 && (I.fillStyle = S, I.fillRect(k, M, T, 1)), S = null, T = 0;
      };
      for (let D = -h; D <= h; D++) {
        let p = null;
        if (D * D + m <= s) {
          const E = _[((o + D) % 4 + 4) % 4] ?? 16;
          E < n && (p = d < 0 && E < i ? e : r);
        }
        p === S ? p && T++ : (R(), p && (S = p, k = o + D, T = 1));
      }
      R();
    }
  }
  function Le(I, U, t) {
    const B = I.canvas;
    if (!B || !B.width || !B.height || !w) {
      t(I);
      return;
    }
    const O = B.width, e = B.height;
    if ((!Q || Q.width !== O || Q.height !== e) && (Me(Q), Me(N), Q = de(O, e), N = de(O, e)), !Q || !N) {
      t(I);
      return;
    }
    const r = Q.getContext("2d"), h = N.getContext("2d");
    if (!r || !h) {
      t(I);
      return;
    }
    r.clearRect(0, 0, O, e), r.imageSmoothingEnabled = !1, t(r), h.globalCompositeOperation = "source-over", h.clearRect(0, 0, O, e), h.imageSmoothingEnabled = !1, h.drawImage(Q, 0, 0), h.globalCompositeOperation = "source-in", h.fillStyle = U, h.fillRect(0, 0, O, e), h.globalCompositeOperation = "source-over", I.drawImage(N, -1, 0), I.drawImage(N, 1, 0), I.drawImage(N, 0, -1), I.drawImage(N, 0, 1), I.drawImage(Q, 0, 0);
  }
  function Ke(I, U, t, B, O, e, r, h) {
    if (e <= 0 || e >= 1) return;
    const s = Fi(e), o = 1 - e, l = Math.max(4, Math.round(B * (0.25 + 0.75 * s))), n = Math.max(2, Math.round(O * (0.25 + 0.75 * s))), i = Math.round(U), d = Math.round(t), M = Math.max(20, Math.round((l + n) * 2.2)), m = Math.round(o * 16);
    for (let _ = 0; _ < M; _++) {
      const S = _ / M * Math.PI * 2, k = Math.round(i + Math.cos(S) * l), T = Math.round(d + Math.sin(S) * n), R = ei[(T % 4 + 4) % 4];
      if (R && (R[(k % 4 + 4) % 4] ?? 0) >= m) continue;
      const D = Math.sin(S) > 0;
      I.fillStyle = r.K0, I.fillRect(k, T + 1, 2, 1), I.fillStyle = D && e < 0.55 ? r.K3 : D ? h.hi : h.mid, I.fillRect(k, T, D ? 2 : 1, 1);
    }
  }
  function X(I, U, t, B, O, e, r = 1) {
    const h = qi[U] || qi.relic;
    if (!h) return;
    const s = {
      K: O.K0,
      W: O.K3,
      G: O.K2,
      A: e.mid,
      H: e.hi
    }, o = Math.max(1, Math.round(r)), l = Math.round(t), n = Math.round(B);
    for (let i = 0; i < h.length; i++) {
      const d = h[i];
      if (d)
        for (let M = 0; M < d.length; M++) {
          const m = d[M], _ = m ? s[m] : void 0;
          _ && (I.fillStyle = _, I.fillRect(l + M * o, n + i * o, o, o));
        }
    }
  }
  function x(I, U, t, B, O, e, r = "center", h = '800 10px "JetBrains Mono","PingFang SC",monospace', s = 2.6, o = null) {
    U && (I.save(), I.font = h, I.textAlign = r, I.textBaseline = "middle", I.lineJoin = "round", I.strokeStyle = e, I.lineWidth = s, o ? (I.strokeText(U, t, B, o), I.fillStyle = O, I.fillText(U, t, B, o)) : (I.strokeText(U, t, B), I.fillStyle = O, I.fillText(U, t, B)), I.restore());
  }
  function ye(I, U, t, B = null, O = null) {
    if (!U) return;
    I.save(), I.font = '800 8.5px "JetBrains Mono",monospace';
    let e = String(U);
    const r = typeof O == "number" && Number.isFinite(O) && O >= 24, h = r ? Math.max(12, Math.floor(O - 8)) : null;
    let s = Math.ceil(I.measureText(e).width);
    if (h !== null && s > h) {
      let l = 1, n = e.length;
      for (; l < n; ) {
        const i = l + n + 1 >> 1;
        I.measureText(`${e.slice(0, i)}…`).width <= h ? l = i : n = i - 1;
      }
      e = `${e.slice(0, Math.max(1, l))}…`, s = Math.min(h, Math.ceil(I.measureText(e).width));
    }
    const o = r && O !== null ? Math.min(Math.floor(O), s + 8) : s + 8;
    I.fillStyle = t.K0, I.fillRect(4, 4, o, 12), I.strokeStyle = B ? B.mid : t.K2, I.lineWidth = 1, I.strokeRect(4.5, 4.5, o - 1, 11), I.fillStyle = B ? B.hi : t.K3, I.textAlign = "left", I.textBaseline = "middle", h !== null ? I.fillText(e, 8, 10.5, h) : I.fillText(e, 8, 10.5), I.restore();
  }
  function ie(I, U, t, B, O, e, r) {
    const h = Hl[U];
    if (!h) return;
    const s = Math.round(t), o = Math.round(B);
    for (let l = 0; l < 5; l++) {
      const n = h[l];
      if (n)
        for (let i = 0; i < 5; i++)
          n[i] === "1" && (I.fillStyle = r, I.fillRect(s + i - 1, o + l, 3, 1), I.fillRect(s + i, o + l - 1, 1, 3));
    }
    for (let l = 0; l < 5; l++) {
      const n = h[l];
      if (n)
        for (let i = 0; i < 5; i++)
          n[i] === "1" && (I.fillStyle = l <= 1 ? O : e, I.fillRect(s + i, o + l, 1, 1));
    }
  }
  function be(I, U, t, B, O, e, r, h = 1, s = "center") {
    var m, _;
    const o = String(U || "").toUpperCase(), l = Math.max(1, Math.round(h)), n = pi(o, l), i = Math.round(s === "left" ? t : s === "right" ? t - n : t - n / 2), d = Math.round(B - 5 * l / 2);
    I.fillStyle = r;
    let M = i;
    for (let S = 0; S < o.length; S++) {
      const k = o[S] ?? "", T = Ui[k];
      if (!T) {
        M += 4 * l;
        continue;
      }
      for (let R = 0; R < 5; R++) {
        const D = T[R];
        if (D) {
          for (let p = 0; p < D.length; p++)
            if (D[p] === "1") {
              const E = M + p * l, c = d + R * l;
              I.fillRect(E - 1, c, l + 2, l), I.fillRect(E, c - 1, l, l + 2), I.fillRect(E + 1, c + 1, l, l);
            }
        }
      }
      M += ((((m = T[0]) == null ? void 0 : m.length) ?? 3) + 1) * l;
    }
    M = i;
    for (let S = 0; S < o.length; S++) {
      const k = o[S] ?? "", T = Ui[k];
      if (!T) {
        M += 4 * l;
        continue;
      }
      for (let R = 0; R < 5; R++) {
        const D = T[R];
        if (D)
          for (let p = 0; p < D.length; p++)
            D[p] === "1" && (I.fillStyle = R <= 1 ? O : e, I.fillRect(M + p * l, d + R * l, l, l));
      }
      M += ((((_ = T[0]) == null ? void 0 : _.length) ?? 3) + 1) * l;
    }
  }
  function pe(I, U, t, B, O, e, r) {
    if (O <= 0) return;
    const h = Zt(O, 0, 1), s = pi(U, 1) + 10, o = 11, l = Math.round(t - s / 2), n = Math.round(B - o / 2 - (1 - Wi(Math.min(1, h * 2.5))) * 4);
    I.fillStyle = e.K0, I.fillRect(l - 1, n - 1, s + 2, o + 2), I.fillStyle = e.K1, I.fillRect(l, n, s, o), I.fillStyle = r.mid, I.fillRect(l, n, s, 1), I.fillRect(l, n + o - 1, s, 1), I.fillRect(l, n, 2, o), I.fillRect(l + s - 2, n, 2, o), I.fillStyle = e.K0, I.fillRect(l + 2, n + 1, s - 4, o - 2), be(I, U, t, n + 5.5, e.K3, r.hi, e.K0, 1, "center");
  }
  function ke(I, U, t, B, O, e, r, h) {
    const o = `${F.normalizePaletteId(h || A.paletteId)}|${t}|${B}|${O ? "in" : "out"}|${e & 255}|${I}x${U}`, l = z.get(o);
    if (l)
      return z.delete(o), z.set(o, l), l;
    const n = de(I, U);
    if (!n) return null;
    const i = n.getContext("2d", { alpha: !1 });
    if (!i) return null;
    i.imageSmoothingEnabled = !1;
    const d = _i(e ^ 4922777), M = Gl(r, t, B), { atmoKey: m, biomeKey: _, atmo: S, biome: k } = M, T = m === "night" ? 0.46 : m === "war" ? 0.34 : m === "dusk" ? 0.24 : 0.08, R = m === "night" || m === "war" ? S.skyMid : m === "dusk" ? S.skyLow : S.skyGlow, D = S.groundTint || S.skyMid, p = m === "night" ? 0.48 : m === "war" ? 0.36 : m === "dusk" ? 0.24 : 0.12, E = m === "night" ? 0.26 : m === "war" ? 0.2 : 0.08, c = {
      midDark: kt(k.midDark, R, T),
      midBase: kt(k.midBase, R, T),
      midHi: kt(
        k.midHi,
        m === "day" ? S.skyGlow : R,
        m === "day" ? 0.14 : T * 0.85
      ),
      accent: kt(k.accent, R, E),
      accentHi: kt(k.accentHi, S.skyGlow, m === "night" ? 0.16 : 0.22),
      groundA: kt(k.groundA, D, p),
      groundB: kt(k.groundB, D, p),
      groundLine: kt(k.groundLine, S.vigTint || r.K0, m === "night" ? 0.55 : 0.35),
      groundHi: kt(
        k.groundHi,
        m === "day" ? S.skyGlow : R,
        m === "day" ? 0.22 : p * 0.7
      )
    }, f = Math.round(U * 0.44), b = r.OUTLINE.ink || r.K0, K = [], y = m === "night" || m === "dusk" || m === "war";
    let P = Math.round(I * 0.74);
    if (O) {
      const G = kt(c.midDark, S.vigTint || b, 0.48), L = kt(c.midBase, S.vigTint || b, 0.36);
      i.fillStyle = G, i.fillRect(0, 0, I, f), Fe(i, 0, 4, I, f - 4, 2, 12, L, 5), i.fillStyle = b, i.fillRect(0, 0, I, 5), i.fillStyle = c.midBase, i.fillRect(0, 1, I, 3), i.fillStyle = c.midHi, i.fillRect(0, 4, I, 1);
      const u = Math.max(30, Math.round(I / Math.max(4, Math.round(I / 40))));
      for (let $ = Math.round(u * 0.45); $ < I; $ += u) {
        const V = $ + (u >> 1);
        if (V < I - 8) {
          const q = Math.max(10, Math.round(f * 0.56)), J = Math.max(7, f - q - 3);
          i.fillStyle = b, i.fillRect(V - 6, J - 1, 12, q + 2), i.fillStyle = kt(S.skyMid, S.skyGlow, 0.35), i.fillRect(V - 5, J + 1, 10, q - 1), i.fillStyle = S.skyGlow, i.fillRect(V - 4, J + 2, 8, Math.max(2, Math.round(q * 0.35))), i.fillStyle = c.midDark, i.fillRect(V, J, 1, q), i.fillRect(V - 5, J + Math.round(q * 0.48), 10, 1);
          const j = Math.min(f - 6, J + q - 3);
          Nt(i, V, j, 10, 7, S.light, 0.24), i.fillStyle = b, i.fillRect(V - 1, j + 2, 3, 4), i.fillStyle = S.light, i.fillRect(V - 2, j - 1, 5, 3), i.fillStyle = S.lightCore, i.fillRect(V - 1, j - 2, 3, 2), K.push({ x: V, rx: 15, ry: 6, alpha: 0.22 });
        }
        i.fillStyle = b, i.fillRect($ - 5, 4, 10, f - 4), i.fillStyle = c.midDark, i.fillRect($ - 4, 5, 8, f - 5), i.fillStyle = c.midBase, i.fillRect($ - 3, 5, 5, f - 5), i.fillStyle = c.midHi, i.fillRect($ - 3, 5, 2, f - 5), i.fillStyle = c.midHi, i.fillRect($ - 5, 6, 10, 2), i.fillStyle = c.midBase, i.fillRect($ - 5, f - 4, 10, 3);
      }
    } else {
      const G = Math.max(4, Math.round(f * 0.36)), L = Math.max(4, Math.round(f * 0.72));
      if (i.fillStyle = S.skyTop, i.fillRect(0, 0, I, f), Fe(
        i,
        0,
        Math.max(0, G - 4),
        I,
        Math.max(6, L - G + 6),
        2,
        15,
        S.skyMid,
        6
      ), i.fillStyle = S.skyMid, i.fillRect(0, L, I, Math.max(1, f - L)), Fe(
        i,
        0,
        Math.max(2, L - 5),
        I,
        Math.max(6, f - L + 5),
        2,
        15,
        S.skyLow,
        6
      ), Fe(
        i,
        0,
        Math.max(4, f - Math.round(f * 0.34)),
        I,
        Math.max(4, Math.round(f * 0.34)),
        1,
        10,
        S.skyGlow,
        5
      ), m === "night") {
        const j = Math.max(14, Math.round(I * 0.09));
        for (let H = 0; H < j; H++) {
          const te = (H * 41 + e % 53 * 3) % I, ne = 2 + (H * 17 + e % 19 * 5) % Math.max(4, f - 10);
          i.fillStyle = H % 5 === 0 ? S.lightCore : H % 2 === 0 ? S.farRim : S.cloudHi, i.fillRect(te, ne, 1, 1);
        }
        P = Math.round(I * (0.74 + (e % 11 - 5) * 0.015));
        const Z = Math.max(6, Math.round(f * 0.28));
        Nt(i, P, Z, 12, 9, S.farRim, 0.22), i.fillStyle = S.lightCore, i.fillRect(P - 2, Z - 3, 5, 6), i.fillRect(P - 3, Z - 2, 7, 4), i.fillStyle = S.skyTop, i.fillRect(P, Z - 3, 4, 5), i.fillRect(P + 1, Z - 2, 3, 3);
      } else if (m === "day" || m === "dusk") {
        const j = Math.max(3, Math.round(I / 68));
        for (let Z = 0; Z < j; Z++) {
          const H = Math.round((Z + 0.35 + d() * 0.3) / j * I), te = Math.max(4, Math.round(f * (0.2 + d() * 0.34))), ne = 16 + Math.floor(d() * 16), oe = 4 + Math.floor(d() * 3);
          i.fillStyle = S.cloudLo, i.fillRect(H - (ne >> 1), te + 1, ne, oe), i.fillStyle = S.cloudHi, i.fillRect(H - (ne >> 1) + 2, te, ne - 4, Math.max(2, oe - 1)), i.fillRect(H - (ne >> 2), te - 2, Math.max(6, ne >> 1), 3);
        }
        if (m === "dusk") {
          const Z = Math.round(I * 0.72), H = Math.max(8, f - 8);
          Nt(i, Z, H, 18, 9, S.skyGlow, 0.26), i.fillStyle = S.lightCore, i.fillRect(Z - 4, H - 3, 8, 5);
        }
      } else if (m === "war")
        for (let j = 0; j < 4; j++) {
          const Z = Math.round((j + 0.25) / 4 * I + (d() - 0.5) * 14), H = Math.max(5, Math.round(f * (0.24 + d() * 0.34))), te = 20 + Math.floor(d() * 14);
          Nt(i, Z, H + 3, te >> 1, 5, S.cloudLo, 0.42), Nt(i, Z + 2, H + 5, (te >> 1) - 3, 3, S.cloudHi, 0.25);
        }
      const u = e % 17 * 0.37, $ = e % 23 * 0.29, V = Math.max(7, Math.round(f * 0.48)), q = Math.max(5, Math.round(f * 0.32));
      for (let j = 0; j < I; j++) {
        const Z = j / Math.max(1, I), H = Math.sin(Z * 6.2 + u) * 0.45 + Math.sin(Z * 14.5 + u * 1.7) * 0.32 + Math.cos(Z * 23 + $) * 0.16, te = Math.max(3, Math.round((0.48 + H * 0.42) * V)), ne = f - te;
        i.fillStyle = S.far1, i.fillRect(j, ne, 1, te), (j & 1) === 0 && te > 5 && (i.fillStyle = S.farRim, i.fillRect(j, ne, 1, 1));
        const oe = Math.sin(Z * 8.4 + $ + 1.2) * 0.45 + Math.cos(Z * 19 + u) * 0.35, ge = Math.max(2, Math.round((0.44 + oe * 0.44) * q)), me = f - ge;
        i.fillStyle = S.far2, i.fillRect(j, me, 1, ge);
      }
      i.fillStyle = Ot(S.haze, 0.14), i.fillRect(0, Math.max(0, f - 8), I, 8), i.fillStyle = Ot(S.haze, 0.2), i.fillRect(0, Math.max(0, f - 4), I, 4);
      const J = _ === "forest" ? Math.max(9, Math.min(16, Math.round(I / 18))) : Math.max(5, Math.min(10, Math.round(I / 28)));
      if (_ === "forest")
        for (let j = 0; j < I; j += 4) {
          const Z = 4 + (j * 7 + e) % 5;
          i.fillStyle = c.midDark, i.fillRect(j, f - Z, 5, Z), i.fillStyle = c.midBase, i.fillRect(j, f - Z, 3, Math.max(2, Z - 2));
        }
      for (let j = 0; j < J; j++) {
        const Z = Math.round(
          (j + 0.5) / J * I + (d() - 0.5) * (_ === "forest" ? 7 : 10)
        ), H = Math.max(
          10,
          Math.round(f * (_ === "forest" ? 0.44 + d() * 0.38 : 0.34 + d() * 0.4))
        );
        if (_ === "town") {
          const te = 13 + Math.floor(d() * 8), ne = Z - (te >> 1), oe = f - H;
          i.fillStyle = c.midDark, i.fillRect(ne - 1, oe, te + 2, H), i.fillStyle = c.midBase, i.fillRect(ne, oe, te, H), i.fillStyle = c.midHi, i.fillRect(ne, oe, Math.max(2, Math.round(te * 0.35)), H), i.fillStyle = c.midDark, i.fillRect(ne, oe + Math.round(H * 0.48), te, 1), i.fillRect(ne + (te >> 1), oe, 1, H);
          const ge = Math.min(7, Math.max(4, Math.round(te * 0.38)));
          for (let me = 0; me < ge; me++) {
            const Oe = Math.max(2, te + 2 - me * 2);
            i.fillStyle = me < ge - 1 ? c.accent : c.accentHi, i.fillRect(Z - (Oe >> 1), oe - me, Oe, 1), Oe > 4 && (i.fillStyle = c.accentHi, i.fillRect(Z - (Oe >> 1), oe - me, Math.max(2, Oe >> 2), 1));
          }
          for (let me = oe + 3; me < f - 3; me += 5)
            for (const Oe of [-3, 2]) {
              const ze = Z + Oe;
              if (ze <= ne || ze + 2 >= ne + te) continue;
              const Ze = y && (j + me & 1) === 0;
              i.fillStyle = c.midDark, i.fillRect(ze - 1, me - 1, 4, 4), i.fillStyle = Ze ? S.light : S.far2, i.fillRect(ze, me, 2, 2), Ze && (i.fillStyle = S.lightCore, i.fillRect(ze, me, 1, 1));
            }
          if (j % 2 === 0) {
            const me = ne + te + 2;
            me < I - 4 && (i.fillStyle = b, i.fillRect(me, f - 10, 1, 10), i.fillStyle = c.midHi, i.fillRect(me, f - 10, 2, 1), y ? (Nt(i, me + 1, f - 8, 9, 6, S.light, 0.25), i.fillStyle = S.light, i.fillRect(me, f - 9, 2, 2), i.fillStyle = S.lightCore, i.fillRect(me, f - 9, 1, 1), K.push({ x: me + 1, rx: 14, ry: 6, alpha: 0.22 })) : (i.fillStyle = S.light, i.fillRect(me, f - 9, 2, 2)));
          }
        } else if (_ === "forest") {
          const te = Math.max(5, Math.round(H * 0.28)), ne = H > 20 ? 5 : 4;
          i.fillStyle = c.accent, i.fillRect(Z - 1, f - te, 3, te), i.fillStyle = c.accentHi, i.fillRect(Z - 1, f - te, 1, te);
          for (let oe = 0; oe < ne; oe++) {
            const ge = Math.max(4, Math.round(18 - oe * 3.1) + j % 2 * 2), me = f - te - oe * 4, Oe = Z - (ge >> 1);
            i.fillStyle = c.midDark, i.fillRect(Oe, me - 3, ge, 4), i.fillStyle = c.midBase, i.fillRect(Oe + 1, me - 4, Math.max(2, ge - 2), 3), i.fillStyle = c.midHi, i.fillRect(Oe + 1, me - 4, Math.max(2, Math.round(ge * 0.44)), 2);
          }
          if (y && (j === 2 || j === J - 3)) {
            const oe = Z + 4;
            oe > 10 && oe < I - 10 && (Nt(i, oe, f - 3, 13, 8, S.light, 0.28), i.fillStyle = c.accent, i.fillRect(oe - 2, f - 1, 5, 2), i.fillStyle = S.light, i.fillRect(oe - 2, f - 4, 4, 3), i.fillStyle = S.lightCore, i.fillRect(oe - 1, f - 5, 2, 3), K.push({ x: oe, rx: 18, ry: 7, alpha: 0.26 }));
          }
        } else if (_ === "mountain") {
          const te = 10 + Math.floor(d() * 8);
          for (let ne = 0; ne < H; ne++) {
            const oe = ne / Math.max(1, H), ge = Math.max(2, Math.round(oe * te * 2)), me = Z - (ge >> 1);
            i.fillStyle = c.midDark, i.fillRect(me, f - H + ne, ge, 1);
            const Oe = Math.max(1, Math.round(ge * 0.48));
            i.fillStyle = oe < 0.38 ? c.accentHi : c.midBase, i.fillRect(me, f - H + ne, Oe, 1), oe < 0.32 && ge > 3 && (i.fillStyle = c.accent, i.fillRect(me + Oe, f - H + ne, Math.max(1, Math.round(ge * 0.22)), 1));
          }
          j % 2 === 1 && (i.fillStyle = c.midDark, i.fillRect(Z - 5, f - 4, 1, 4), i.fillRect(Z + 4, f - 4, 1, 4), i.fillStyle = c.midHi, i.fillRect(Z - 6, f - 3, 12, 1)), y && j === Math.floor(J / 2) && (Nt(i, Z, f - 3, 11, 7, S.light, 0.24), i.fillStyle = S.light, i.fillRect(Z - 1, f - 3, 3, 2), i.fillStyle = S.lightCore, i.fillRect(Z, f - 4, 1, 2), K.push({ x: Z, rx: 15, ry: 6, alpha: 0.22 }));
        } else if (_ === "castle") {
          const te = 16 + j % 2 * 4, ne = Z - (te >> 1), oe = f - H;
          i.fillStyle = c.midDark, i.fillRect(ne - 1, oe, te + 2, H), i.fillStyle = c.midBase, i.fillRect(ne, oe, te, H), i.fillStyle = c.midHi, i.fillRect(ne, oe, 3, H), i.fillRect(ne, oe, te, 1), i.fillStyle = c.midDark;
          for (let ge = oe + 4; ge < f - 1; ge += 4) i.fillRect(ne, ge, te, 1);
          for (let ge = ne; ge < ne + te - 2; ge += 5)
            i.fillStyle = c.midBase, i.fillRect(ge, oe - 3, 3, 3), i.fillStyle = c.midHi, i.fillRect(ge, oe - 3, 3, 1);
          if (j % 2 === 0)
            i.fillStyle = c.accent, i.fillRect(Z - 2, oe + 3, 5, Math.min(9, H - 4)), i.fillStyle = c.accentHi, i.fillRect(Z - 1, oe + 3, 2, Math.min(7, H - 6));
          else {
            const ge = oe - 3;
            i.fillStyle = b, i.fillRect(Z - 2, ge, 5, 3), Nt(i, Z, ge - 2, 11, 7, S.light, y ? 0.28 : 0.14), i.fillStyle = S.light, i.fillRect(Z - 1, ge - 2, 3, 2), i.fillStyle = S.lightCore, i.fillRect(Z, ge - 3, 1, 2), K.push({ x: Z, rx: 16, ry: 6, alpha: y ? 0.24 : 0.1 });
          }
        } else {
          const te = 7 + j % 3 * 2, ne = Z - (te >> 1), oe = f - H;
          i.fillStyle = c.midDark, i.fillRect(ne - 1, oe, te + 2, H), i.fillStyle = c.midBase, i.fillRect(ne, oe, te, H), i.fillStyle = c.midHi, i.fillRect(ne, oe, 2, H), i.fillStyle = S.skyLow, i.fillRect(ne + te - 2, oe, 3, 2), i.fillStyle = c.accent, i.fillRect(ne, oe + 1, te - 1, 2), i.fillRect(ne + 1, oe + 3, 2, Math.min(7, H - 4)), i.fillStyle = c.accentHi, i.fillRect(ne, oe + 1, Math.max(2, te - 3), 1), i.fillStyle = c.midHi, i.fillRect(ne - 1, f - 2, te + 2, 2), y && j % 3 === 1 && (Nt(i, Z, f - 4, 10, 6, S.light, 0.24), i.fillStyle = S.light, i.fillRect(Z - 1, f - 4, 2, 2), i.fillStyle = S.lightCore, i.fillRect(Z, f - 4, 1, 1), K.push({ x: Z, rx: 14, ry: 5, alpha: 0.2 }));
        }
      }
    }
    const Y = U - f;
    if (i.fillStyle = c.groundA, i.fillRect(0, f, I, Y), Fe(
      i,
      0,
      f + Math.round(Y * 0.48),
      I,
      Math.max(4, Math.round(Y * 0.52)),
      2,
      10,
      c.groundB,
      5
    ), _ === "forest" && !O) {
      const G = Math.round(I * 0.42), L = Math.round(I * 0.72), u = kt(c.groundB, c.accent, 0.22), $ = kt(c.groundA, c.groundLine, 0.35);
      for (let V = 1; V < Y - 2; V++) {
        const q = V / Math.max(1, Y), J = Math.round(ji(G, L, q) * 0.5), j = Math.round(Math.sin(q * 2.8 + (e & 7)) * 3), Z = Math.round(I * 0.5 + j - J);
        if (i.fillStyle = $, i.fillRect(Z - 1, f + V, J * 2 + 2, 1), i.fillStyle = u, i.fillRect(Z, f + V, J * 2, 1), V % 4 === 0) {
          i.fillStyle = c.groundHi;
          const H = Math.max(2, Z - 8 - V % 7), te = Math.min(I - 6, Z + J * 2 + 3 + V % 6);
          i.fillRect(H, f + V, 3, 1), i.fillRect(H + 1, f + V - 1, 1, 1), i.fillRect(te, f + V, 3, 1), i.fillRect(te + 1, f + V - 1, 1, 1);
        }
        if (V % 6 === 2) {
          i.fillStyle = c.groundLine;
          const H = Math.round(Z + (V * 19 + e) % Math.max(8, J * 2 - 4));
          i.fillRect(H, f + V, 2, 1);
        }
      }
    } else if (_ === "mountain" && !O)
      for (let G = 0, L = f + 4; L < U - 3; G++, L += 4 + G * 2) {
        i.fillStyle = c.groundLine, i.fillRect(0, L, I, 1);
        for (let u = (G * 13 + e % 11) % 24; u < I; u += 26)
          i.fillStyle = Ot(c.groundHi, 0.36), i.fillRect(u, L + 1, 11, Math.min(2, U - L - 3)), i.fillStyle = Ot(c.groundHi, 0.52), i.fillRect(u + 2, L + 1, 6, 1);
      }
    else {
      let G = 4, L = 0;
      for (let u = f + 4; u < U - 3; u += G) {
        const $ = Math.min(11, G + (L < 3 ? 2 : 1));
        i.fillStyle = c.groundLine, i.fillRect(0, u, I, 1), u + 1 < U - 3 && (i.fillStyle = Ot(c.groundHi, 0.24), i.fillRect(0, u + 1, I, 1));
        const V = 14 + L * 5, q = L & 1 ? V >> 1 : 0, J = Math.min($ - 1, U - 3 - u);
        for (let j = q; j < I; j += V)
          i.fillStyle = c.groundLine, i.fillRect(j, u + 1, 1, Math.max(1, J)), (j + L * 7 + e) % 5 === 0 && J > 1 && (i.fillStyle = Ot(c.groundHi, 0.16), i.fillRect(j + 2, u + 1, Math.min(V - 3, I - j - 2), Math.max(1, J - 1)));
        G = $, L++;
      }
    }
    i.fillStyle = Ot(S.haze, 0.22), i.fillRect(0, f, I, 2), i.fillStyle = Ot(S.haze, 0.11), i.fillRect(0, f + 2, I, 3);
    for (const G of K)
      Nt(i, G.x, f + 5, G.rx, G.ry, S.light, G.alpha), Nt(
        i,
        G.x,
        f + 4,
        Math.max(4, Math.round(G.rx * 0.45)),
        Math.max(2, Math.round(G.ry * 0.45)),
        S.lightCore,
        G.alpha * 0.85
      );
    if (!O && S.beam) {
      i.save();
      const G = m === "night" ? S.farRim : m === "war" ? S.light : S.skyGlow, L = m === "day" || m === "dusk" ? 0.11 : 0.08, u = m === "night" ? [{ x: P - 6, w: Math.max(12, Math.round(I * 0.09)) }] : m === "day" ? [
        { x: Math.round(I * 0.26), w: Math.max(11, Math.round(I * 0.085)) },
        { x: Math.round(I * 0.64), w: Math.max(12, Math.round(I * 0.095)) }
      ] : [{ x: Math.round(I * 0.62), w: Math.max(12, Math.round(I * 0.1)) }];
      for (const $ of u) {
        const V = i.createLinearGradient(0, 0, 0, U - 4);
        V.addColorStop(0, Ot(G, L * 0.65)), V.addColorStop(0.45, Ot(G, L)), V.addColorStop(1, Ot(G, 0));
        const q = Math.round(U * 0.34);
        i.fillStyle = V, i.beginPath(), i.moveTo($.x - 3, 0), i.lineTo($.x + $.w + 3, 0), i.lineTo($.x + $.w + 3 - q, U - 4), i.lineTo($.x - 3 - q, U - 4), i.closePath(), i.fill();
        const J = i.createLinearGradient(0, 0, 0, U - 6);
        J.addColorStop(0, Ot(G, L * 0.55)), J.addColorStop(0.4, Ot(G, L * 0.75)), J.addColorStop(1, Ot(G, 0)), i.fillStyle = J, i.beginPath(), i.moveTo($.x + 2, 0), i.lineTo($.x + $.w - 2, 0), i.lineTo($.x + $.w - 2 - q, U - 6), i.lineTo($.x + 2 - q, U - 6), i.closePath(), i.fill();
      }
      i.restore();
    }
    if (i.fillStyle = c.groundLine, i.fillRect(0, U - 3, I, 3), i.fillStyle = kt(c.groundHi, c.groundA, 0.5), i.fillRect(0, U - 3, I, 1), z.size >= tn) {
      const G = z.keys().next().value;
      G !== void 0 && (Me(z.get(G)), z.delete(G));
    }
    return z.set(o, n), n;
  }
  function Re(I, U, t, B, O, e, r, h) {
    if (A.perfTier === "eco" || h === "eco") return;
    const s = Nl.octopath_hd2d, o = r.ELEM_RAMPS || (s == null ? void 0 : s.ELEM_RAMPS);
    if (o)
      if (B === "rain")
        for (let l = 0; l < 16; l++) {
          const n = ((l * 23 + e % 37 - Math.floor(O * 48)) % (U + 12) + (U + 12)) % (U + 12) - 6, i = (l * 11 + Math.floor(O * 92)) % Math.max(1, t - 6);
          ae(I, n, i, n - 3, i + 5, l % 3 === 0 ? o.ice.hi : o.ice.mid, 1);
        }
      else if (B === "snow")
        for (let l = 0; l < 16; l++) {
          const n = Math.round((l * 29 + e % 31 + Math.sin(O * 3 + l) * 5) % U), i = Math.round((l * 9 + O * 14) % Math.max(1, t - 4));
          I.fillStyle = l % 3 === 0 ? o.ice.core : o.ice.hi, I.fillRect(n < 0 ? n + U : n, i, 1, 1);
        }
      else if (B === "embers")
        for (let l = 0; l < 14; l++) {
          const n = Math.round((l * 31 + e % 29 + Math.sin(O * 3.8 + l) * 5) % U), i = Math.round(t - 3 - (l * 11 + O * 20) % Math.max(1, t - 4)), d = n < 0 ? n + U : n;
          I.fillStyle = l % 3 === 0 ? o.fire.core : l % 2 === 0 ? o.fire.hi : o.fire.mid, I.fillRect(d, i, 1, 1);
        }
      else if (B === "fog")
        Pe(I, 0, Math.round(t * 0.42) - 4, U, 10, 3, r.K2), Pe(I, 0, t - 16, U, 13, 3, r.K2);
      else
        for (let l = 0; l < 10; l++) {
          const n = Math.round(
            (l * 37 + e % 19 + Math.sin(O * 1.4 + l) * 4 + O * 5) % U
          ), i = Math.round(t - 5 - (l * 13 + O * 7) % Math.max(8, t - 8));
          I.fillStyle = l % 3 === 0 ? o.holy.hi : r.K3, I.fillRect(n < 0 ? n + U : n, i, 1, 1);
        }
  }
  function Ie(I, U, t, B, O, e, r, h, s = "human") {
    const o = W(20, 20), l = (u, $, V) => {
      const q = Math.round(u), J = Math.round($);
      q >= 1 && q <= 18 && J >= 1 && J <= 18 && (o[J * 20 + q] = V);
    }, n = (u, $, V, q, J) => {
      for (let j = 0; j < q; j++)
        for (let Z = 0; Z < V; Z++) l(u + Z, $ + j, J);
    }, i = U || { shoulder: 0, head: 0, glint: 0, prop: 0 }, d = h || {}, M = r || e.GOLD, m = e.ELEM_RAMPS, _ = e.OUTLINE, S = "#251a36", k = d.glintPulse ? "#fffdf5" : M.hi || e.K3, T = (i.shoulder || 0) * 13 + (i.head || 0) * 7 + (i.glint || 0) * 5 + (i.prop || 0) * 3 >>> 0;
    if (s === "slime") {
      const u = d.breath ? 1 : 0, $ = T % 3 === 0 ? m.poison : T % 3 === 1 ? m.ice : m.void, V = [
        null,
        $.hi,
        $.mid,
        $.dark,
        $.outline,
        $.core,
        M.mid,
        M.hi,
        S
      ];
      n(3, 14 + u, 14, 4 - u, 3), n(4, 10 + u, 12, 7 - u, 2), n(5, 7 + u, 10, 8 - u, 2), n(7, 5 + u, 6, 3, 1), n(5, 8 + u, 9, 4, 1), n(4, 15 + u, 12, 2 - Math.min(1, u), 3), n(4, 12 + u, 3, 4 - u, 3), n(6, 7 + u, 2, 2, 5), l(8, 6 + u, 5), n(9, 10 + u, 4, 4, 6), n(10, 11 + u, 2, 2, 7), n(13, 10 + u, 1, 2, 8), l(13, 10 + u, 5), n(15, 10 + u, 1, 2, 8), C(I, o, 20, 20, t, B, O, V, e, {
        ditherLv: d.ditherLv,
        hitFlash: d.hitFlash,
        outline: !0,
        outlineHex: $.outline || _.moss
      });
      return;
    }
    if (s === "spirit") {
      const u = d.breath ? -1 : 0, $ = T % 3 === 0 ? m.void : T % 3 === 1 ? m.ice : m.holy, V = [null, $.hi, $.mid, $.dark, S, $.core, M.hi, M.mid];
      n(6, 4 + u, 8, 9, 3), n(7, 3 + u, 6, 3, 1), n(6, 5 + u, 8, 6, 2), n(10, 4 + u, 4, 5, 1), n(5, 11 + u, 10, 5, 3), n(7, 11 + u, 7, 4, 2), n(10, 12 + u, 4, 2, 1), n(5, 15, 2, 3, 2), n(9, 15, 2, 4, 1), n(13, 15, 2, 3, 2), n(7, 7 + u, 6, 4, 4), l(8, 8 + u, 5), l(9, 8 + u, 6), l(11, 8 + u, 5), l(12, 8 + u, 6), l(10, 6 + u, 7), C(I, o, 20, 20, t, B, O, V, e, {
        ditherLv: d.ditherLv,
        hitFlash: d.hitFlash,
        outline: !0,
        outlineHex: $.outline || _.ink
      });
      return;
    }
    if (s === "beast") {
      const u = (i.head || 0) % 4, $ = (i.shoulder || 0) % 4, V = (i.prop || 0) % 4, q = (i.glint || 0) % 4, J = wi[T % wi.length] ?? wi[0];
      if (!J) return;
      const j = [null, J.hi, J.mid, J.dark, S, M.mid, k, "#fff5e4", "#e07a68"];
      if (n(3, 12, 12, 6, 3), n(5, 12, 9, 5, 2), n(4, 6, 10, 8, 2), n(8, 6, 7, 6, 1), n(4, 9, 3, 5, 3), u === 0 ? (n(4, 2, 3, 4, 1), l(5, 3, 8), n(11, 3, 3, 3, 1)) : u === 1 ? (n(3, 1, 2, 5, 5), l(2, 1, 7), n(12, 2, 2, 4, 5), l(12, 2, 7)) : u === 2 ? (n(3, 5, 3, 2, 1), n(12, 5, 3, 2, 1)) : (n(5, 2, 2, 4, 2), n(9, 1, 2, 5, 1), n(13, 2, 2, 4, 2)), $ === 0 ? (n(13, 8, 5, 5, 1), n(12, 11, 6, 1, 4), l(14, 12, 7), l(16, 12, 7)) : $ === 1 ? (n(13, 7, 5, 4, 2), n(14, 10, 4, 2, 5), l(17, 11, 7)) : $ === 2 ? (n(12, 9, 6, 4, 1), n(13, 11, 5, 1, 4), l(15, 10, 6), l(17, 12, 7)) : (n(13, 8, 4, 5, 2), n(16, 9, 2, 3, 5)), V === 0)
        l(3, 8, 1), l(2, 10, 2), l(3, 12, 1);
      else if (V === 1)
        n(2, 7, 3, 6, 3), l(2, 8, 5), l(2, 11, 5);
      else if (V === 2)
        for (let Z = 7; Z <= 13; Z += 2)
          l(3, Z, 1), l(4, Z, 5);
      else
        n(3, 10, 4, 4, 2);
      n(10, 8, 3, 2, 4), q === 0 ? (l(11, 8, 5), l(12, 8, 6)) : q === 1 ? (l(10, 8, 6), l(12, 8, 6)) : q === 2 ? (n(10, 8, 3, 1, 5), l(12, 8, 6)) : (l(11, 8, 6), l(11, 9, 5)), C(I, o, 20, 20, t, B, O, j, e, {
        ditherLv: d.ditherLv,
        hitFlash: d.hitFlash,
        outline: !0,
        outlineHex: J.out || _.warm
      });
      return;
    }
    if (s === "mech") {
      const u = (i.shoulder || 0) % 4, $ = (i.glint || 0) % 4, V = (i.head || 0) % 4, q = (i.prop || 0) % 4, J = m.steel, j = [null, J.hi, J.mid, J.dark, S, M.mid, k, J.core];
      n(3, 12, 14, 6, 3), n(4, 12, 12, 4, 2), n(5, 12, 9, 1, 1), u === 0 ? (n(5, 4, 10, 8, 2), n(8, 4, 7, 6, 1), n(10, 4, 4, 2, 7)) : u === 1 ? (n(4, 5, 12, 7, 2), n(2, 10, 3, 6, 1), n(15, 10, 3, 6, 1), n(7, 5, 7, 2, 7)) : u === 2 ? (n(6, 3, 8, 9, 2), n(4, 8, 12, 4, 1), n(8, 3, 4, 2, 7)) : (n(4, 4, 12, 8, 3), n(6, 4, 9, 6, 2), n(9, 4, 5, 2, 1)), V === 0 ? (n(6, 1, 1, 3, 1), l(6, 1, 6)) : V === 1 ? (n(5, 1, 1, 3, 1), n(14, 1, 1, 3, 1), l(14, 1, 6)) : V === 2 ? (n(8, 1, 4, 3, 2), l(10, 1, 5)) : (n(13, 2, 4, 2, 1), l(16, 2, 6)), n(6, 6, 9, 3, 4), $ === 0 ? (n(8, 7, 6, 1, 5), l(11, 7, 6)) : $ === 1 ? (l(8, 7, 6), l(12, 7, 6)) : $ === 2 ? n(7, 7, 7, 1, 6) : (n(9, 6, 3, 3, 5), l(10, 7, 6)), q === 0 ? (n(9, 14, 3, 3, 4), l(10, 15, 6)) : q === 1 ? (n(7, 14, 6, 2, 5), l(10, 14, 6)) : q === 2 ? (l(8, 15, 6), l(11, 15, 6)) : (n(8, 13, 4, 4, 4), n(9, 14, 2, 2, 5), l(10, 14, 6)), C(I, o, 20, 20, t, B, O, j, e, {
        ditherLv: d.ditherLv,
        hitFlash: d.hitFlash,
        outline: !0,
        outlineHex: J.outline || _.cool
      });
      return;
    }
    const R = i.shoulder || 0, D = i.head || 0, p = i.glint || 0, E = i.prop || 0, c = zi[d.isFoe && T % 4 === 3 ? 3 : T % 3] ?? zi[0], f = Ki[(T + D * 3) % Ki.length] ?? Ki[0];
    if (!c || !f) return;
    const b = M.hi || e.GOLD.hi, K = M.mid || e.GOLD.mid, y = M.dark || e.GOLD.dark, P = m.steel.core, Y = m.steel.hi, G = [
      null,
      c.hi,
      c.mid,
      c.dark,
      c.out,
      f.hi,
      f.mid,
      f.dark,
      f.out,
      b,
      K,
      y,
      P,
      k,
      c.blush,
      S,
      Y
    ];
    if (n(3, 13, 14, 6, 11), n(5, 13, 10, 5, 10), n(10, 13, 5, 3, 9), n(8, 11, 4, 3, 2), R === 0)
      n(1, 12, 5, 6, 10), n(2, 12, 3, 2, 16), n(14, 12, 5, 6, 10), n(15, 12, 3, 2, 12), l(10, 14, 13);
    else if (R === 1)
      n(5, 10, 2, 5, 9), n(13, 10, 2, 5, 9), n(9, 14, 2, 5, 13);
    else if (R === 2)
      n(3, 12, 14, 7, 11), n(6, 12, 8, 7, 10), n(9, 13, 2, 6, 9), l(10, 14, 13);
    else if (R === 3)
      n(4, 13, 12, 2, 12), l(9, 15, 13);
    else if (R === 4)
      n(2, 13, 16, 5, 10), n(3, 13, 14, 1, 9), n(9, 14, 2, 2, 13);
    else if (R === 5) {
      n(2, 11, 16, 7, 11);
      for (let u = 2; u <= 16; u += 3) n(u, 11, 2, 3, 16);
    } else R === 6 ? (n(5, 13, 10, 3, 11), n(10, 16, 3, 3, 9)) : (n(6, 13, 8, 6, 10), n(7, 15, 6, 1, 15));
    n(6, 4, 8, 8, 2), n(10, 4, 4, 7, 1), n(6, 4, 2, 8, 3), n(7, 11, 6, 1, 4), l(7, 9, 14), l(13, 9, 14), D === 0 ? (n(5, 4, 10, 8, 11), n(6, 4, 8, 2, 16), n(6, 6, 8, 4, 15), n(3, 3, 3, 2, 12), n(14, 3, 3, 2, 12)) : D === 1 ? (n(2, 5, 16, 2, 8), n(5, 2, 10, 3, 7), n(7, 2, 6, 1, 5), n(5, 4, 10, 1, 10)) : D === 2 ? (n(4, 2, 12, 10, 11), n(5, 2, 10, 2, 10), n(6, 5, 8, 6, 15)) : D === 3 ? (n(5, 3, 10, 9, 16), n(8, 3, 6, 3, 12), n(6, 7, 9, 2, 15), n(9, 2, 2, 3, 10)) : D === 4 ? (n(5, 3, 10, 4, 16), n(8, 3, 5, 2, 12), n(5, 7, 10, 2, 10), n(8, 7, 6, 1, 13)) : D === 5 ? (n(5, 3, 10, 2, 6), n(7, 3, 6, 1, 5), n(6, 2, 8, 1, 10), l(10, 1, 13)) : D === 6 ? (n(5, 3, 10, 3, 6), n(8, 3, 6, 1, 5), n(1, 5, 4, 5, 7), n(2, 5, 2, 2, 6)) : D === 7 ? (n(4, 3, 3, 11, 7), n(13, 3, 3, 10, 6), n(5, 2, 10, 3, 6), n(8, 2, 6, 2, 5)) : D === 8 ? (n(5, 3, 10, 3, 6), n(7, 3, 6, 1, 5), l(9, 1, 5), l(10, 2, 5)) : D === 9 ? (n(4, 2, 2, 3, 12), n(14, 2, 2, 3, 12), n(4, 5, 12, 2, 6), n(6, 5, 8, 1, 5)) : D === 10 ? (n(6, 1, 8, 1, 13), n(4, 3, 12, 3, 7), n(6, 3, 8, 2, 6), n(4, 5, 2, 6, 7), n(14, 5, 2, 6, 6)) : (n(5, 3, 10, 9, 16), n(8, 3, 6, 3, 12), n(7, 6, 7, 3, 15), n(9, 7, 3, 1, 13)), D !== 4 && D !== 11 && (D === 0 || D === 2 || D === 3 ? (l(8, 7, 10), l(8, 8, 13), l(12, 7, 13), l(12, 8, 10)) : p === 0 ? (l(8, 7, 15), l(8, 8, 10), l(12, 7, 15), l(12, 8, 13)) : p === 1 ? (l(8, 7, 15), n(11, 7, 2, 1, 15), l(12, 7, 13)) : p === 2 ? (n(7, 7, 3, 2, 15), n(11, 7, 3, 2, 15), l(8, 7, 13), l(12, 7, 13)) : p === 3 ? (l(8, 7, 15), n(11, 6, 3, 3, 15), l(12, 7, 13)) : p === 4 ? (n(7, 7, 7, 1, 10), l(10 + (d.glintPulse ? 2 : 0), 7, 13)) : p === 5 ? (l(8, 7, 15), l(12, 7, 15), l(10, 5, 13)) : (n(7, 7, 2, 2, 15), l(8, 7, 13), n(11, 7, 2, 2, 15), l(12, 7, 13))), E === 0 ? (l(16, 11, 16), l(17, 9, 12), l(18, 7, 13)) : E === 1 ? (n(15, 11, 4, 2, 16), l(18, 11, 13)) : E === 2 ? (n(16, 9, 1, 6, 7), n(15, 7, 3, 3, 10), l(16, 8, 13)) : E === 3 ? (n(15, 12, 3, 4, 11), n(16, 13, 1, 2, 13)) : E === 4 ? (n(16, 11, 3, 6, 16), n(17, 12, 1, 4, 10), l(17, 11, 12)) : (l(16, 8, 13), n(17, 10, 2, 1, 10)), C(I, o, 20, 20, t, B, O, G, e, {
      ditherLv: d.ditherLv,
      hitFlash: d.hitFlash,
      outline: !0,
      outlineHex: _.ink
    });
  }
  function Ee(I, U, t, B, O, e, r, h = {}) {
    const s = Math.round(U), o = Math.round(t), l = Math.max(8, Math.round(B)), n = Math.max(8, Math.round(O)), i = r || e.GOLD, d = h.bevel !== !1;
    I.fillStyle = e.K0, I.fillRect(s - 1, o - 1, l + 2, n + 2), I.fillStyle = h.bgHex || e.K1, I.fillRect(s, o, l, n), h.hatch !== !1 && Ve(I, s + 1, o + 1, l - 2, n - 2, 4, e.K0, !!h.reverseHatch), I.fillStyle = h.active ? i.hi : e.K3, I.fillRect(s, o, l, 1), I.fillRect(s, o, 1, n), I.fillStyle = h.active ? i.mid : e.K2, I.fillRect(s + l - 1, o, 1, n), I.fillRect(s, o + n - 1, l, 1), d && (I.fillStyle = e.K0, I.fillRect(s, o, 1, 1), I.fillRect(s + l - 1, o, 1, 1), I.fillRect(s, o + n - 1, 1, 1), I.fillRect(s + l - 1, o + n - 1, 1, 1));
  }
  function Be(I, U, t, B, O, e, r, h = {}) {
    const s = Math.round(U), o = Math.round(t), l = Math.max(8, Math.round(B)), n = Math.max(4, Math.round(O)), i = Math.max(2, Math.min(12, h.segs || Math.floor((l - 2) / 4))), d = Math.ceil(Zt(e, 0, 1) * i), M = Math.max(2, Math.floor((l - 2 - (i - 1)) / i)), m = h.hiCol || r.K3, _ = h.midCol || r.K2;
    I.fillStyle = r.K0, I.fillRect(s, o, l, n);
    for (let S = 0; S < i; S++) {
      const k = s + 1 + S * (M + 1);
      if (k + M > s + l - 1) break;
      I.fillStyle = S < d ? m : r.K1, I.fillRect(k, o + 1, M, 1), I.fillStyle = S < d ? _ : r.K1, I.fillRect(k, o + 2, M, Math.max(1, n - 3));
    }
  }
  function Ae(I, U, t, B, O, e, r, h = {}) {
    const s = Math.round(U), o = Math.round(t), l = Math.max(7, Math.round(h.radius || 10)), n = r || e.GOLD;
    for (let d = -l; d <= l; d++) {
      const M = B === 6 ? Math.abs(d) >= l - 1 ? 1 : 0 : Math.floor(Math.abs(d) * 0.62), m = Math.max(2, l - M);
      I.fillStyle = e.K0, I.fillRect(s - m - 1, o + d, m * 2 + 3, 1), I.fillStyle = d < 0 ? e.K2 : e.K1, I.fillRect(s - m, o + d, m * 2 + 1, 1), d === -l || d === l ? (I.fillStyle = n.hi, I.fillRect(s - m, o + d, m * 2 + 1, 1)) : (I.fillStyle = n.mid, I.fillRect(s - m, o + d, 1, 1), I.fillRect(s + m, o + d, 1, 1));
    }
    const i = O != null ? String(O) : `D${B || 20}`;
    be(
      I,
      i,
      s,
      o,
      e.K3,
      h.isCrit ? e.GOLD.hi : h.isFumble ? e.RED.hi : n.hi,
      e.K0,
      1,
      "center"
    );
  }
  function Xe() {
    Se(), ce(), he.clear();
  }
  return {
    prefs: A,
    doc: w,
    clamp: Zt,
    lerp: ji,
    easeInQuad: Pl,
    easeOutQuad: Bl,
    easeOutCubic: Wi,
    easeOutExpo: Fi,
    hash32: Il,
    makeRng: _i,
    isObj: ht,
    mixHex: kt,
    hexToRgbaString: Ot,
    getPal: (I) => F.getPalette(I || A.paletteId),
    registerPalette: (I, U) => F.registerPalette(I, U),
    getTone: Al,
    classifyWeaponIcon: Ol,
    computeStageMetrics: Tl,
    clampToSafeBox: Dl,
    createOffscreen: de,
    releaseCanvas: Me,
    fillBayer: Pe,
    fillBayerBand: Fe,
    fillHatch: Ve,
    drawPxLine: ae,
    drawCenteredPxLine: ee,
    drawJaggedLine: se,
    drawPixelSpark: fe,
    drawSolidDiamond: re,
    drawDitheredCloud: we,
    drawWith1pxRim: Le,
    drawShockRing: Ke,
    drawMatrix16: X,
    drawComicText: x,
    drawCornerBadge: ye,
    drawPixelIcon5: ie,
    measurePixelText: pi,
    drawPixelText: be,
    drawPixelSeal: pe,
    getBakedBg: ke,
    drawWeather: Re,
    drawPortrait20: Ie,
    drawBeveledCard: Ee,
    drawSegmentedBar: Be,
    drawPixelDie: Ae,
    clearPatternCache: Se,
    clearBackdropCache: ce,
    destroy: Xe
  };
}
function nn(g) {
  return g === "day" || g === "dusk" || g === "night" || g === "war" ? g : "night";
}
function on(g) {
  const {
    clamp: a,
    lerp: w,
    easeInQuad: A,
    easeOutQuad: F,
    easeOutCubic: v,
    easeOutExpo: le,
    makeRng: he,
    fillBayer: z,
    drawPxLine: Q,
    drawCenteredPxLine: N,
    drawJaggedLine: de,
    drawPixelSpark: Me,
    drawSolidDiamond: Se,
    drawDitheredCloud: ce,
    drawShockRing: _e,
    drawWith1pxRim: Pe
  } = g;
  function Fe(e, r, h, s, o, l, n, i, d = "") {
    const M = d || "bow_recurve", m = M === "bow_short", _ = M === "bow_compound", S = Math.round(r + s * ((m ? 9 : 10) - l * 2)), k = Math.round(h), T = Math.round(a(o, 0, 1) * (m ? 4 : 5)), R = m ? [
      [-1, -6],
      [1, -4],
      [2, -2],
      [3, 0],
      [2, 2],
      [1, 4],
      [-1, 6]
    ] : _ ? [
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
    for (const [f, b] of R) {
      const K = S + s * f, y = k + b;
      e.fillStyle = n.K0, e.fillRect(K - 1, y - 1, 4, 3);
    }
    for (let f = 0; f < R.length; f++) {
      const b = R[f];
      if (!b) continue;
      const [K, y] = b, P = S + s * K, Y = k + y, G = f === 0 || f === R.length - 1, L = Math.abs(y) <= 1;
      e.fillStyle = G ? n.K3 : L ? i.mid : _ ? n.K2 : n.GOLD.dark, e.fillRect(P, Y, 2, 1), !G && !L && (e.fillStyle = _ ? n.K3 : n.GOLD.hi, e.fillRect(P + (s > 0 ? 1 : 0), Y, 1, 1));
    }
    if (_)
      for (const f of [-10, 10]) {
        const b = S - s * 2, K = k + f;
        e.fillStyle = n.K0, e.fillRect(b - 2, K - 2, 5, 5), e.fillStyle = n.GOLD.mid, e.fillRect(b - 1, K - 1, 3, 3), e.fillStyle = n.K3, e.fillRect(b, K, 1, 1);
      }
    const D = R[0];
    if (!D) return;
    const p = D[1], E = S + s * D[0], c = E - s * T;
    if (Q(e, E, k + p + 1, c, k, n.K3, 1), Q(e, E, k - p - 1, c, k, n.K3, 1), o > 0.08) {
      const f = S + s * ((m ? 6 : 7) - Math.round(T * 0.5));
      N(e, c, k, f, k, n.K0, 3), N(e, c, k, f, k, n.K3, 1), e.fillStyle = M === "volley_fire" ? n.RED.mid : i.hi, e.fillRect(f - s, k - 1, 2, 3), e.fillStyle = n.K3, e.fillRect(f, k, 2, 1);
    }
  }
  function Ve(e, r, h, s, o, l, n, i, d = "") {
    const M = d || "xbow_heavy", m = M === "xbow_hand", _ = M === "xbow_repeater", S = Math.round(r + s * ((m ? 6 : 7) - l * 3)), k = Math.round(h), T = m ? 10 : 14, R = s > 0 ? S - (m ? 2 : 4) : S - T + (m ? 2 : 4);
    if (e.fillStyle = n.K0, e.fillRect(R - 1, k - 3, T + 2, 6), e.fillRect((s > 0 ? R : R + T - 4) - 1, k + 2, 6, 5), e.fillStyle = n.GOLD.dark, e.fillRect(R, k - 1, T, 3), e.fillStyle = n.GOLD.mid, e.fillRect(s > 0 ? R : R + T - 4, k + 2, 4, 4), e.fillStyle = n.K2, e.fillRect(R + 2, k - 2, T - 3, 2), e.fillStyle = n.K3, e.fillRect(R + 3, k - 2, T - 4, 1), _) {
      const c = s > 0 ? R + 3 : R + 4;
      e.fillStyle = n.K0, e.fillRect(c - 1, k - 7, 9, 6), e.fillStyle = n.GOLD.mid, e.fillRect(c, k - 6, 7, 4), e.fillStyle = n.K3, e.fillRect(c + 1, k - 6, 5, 1);
    }
    const D = S + s * (m ? 5 : 6), p = m ? 5 : 8;
    e.fillStyle = n.K0, e.fillRect(D - 2, k - p, 5, p * 2 + 1), e.fillRect(D - s * 2 - 1, k - p - 1, 4, 4), e.fillRect(D - s * 2 - 1, k + p - 2, 4, 4), e.fillStyle = n.K2, e.fillRect(D - 1, k - p + 1, 3, p * 2 - 1), e.fillStyle = n.K3, e.fillRect(D + (s > 0 ? 0 : -1), k - p + 1, 1, p * 2 - 1), e.fillStyle = i.hi, e.fillRect(D - s * 2, k - p, 2, 2), e.fillRect(D - s * 2, k + p - 1, 2, 2);
    const E = S + s * (o ? 0 : 4);
    if (Q(e, D - s, k - p + 1, E, k - 1, n.K3, 1), Q(e, D - s, k + p - 1, E, k - 1, n.K3, 1), o) {
      const c = D + s * (m ? 4 : 5);
      e.fillStyle = n.K0, e.fillRect(Math.min(E, c) - 1, k - 3, Math.abs(c - E) + 3, 4), e.fillStyle = n.K3, e.fillRect(Math.min(E, c), k - 2, Math.abs(c - E) + 1, 2), e.fillStyle = i.hi, e.fillRect(c - s, k - 2, 2, 2);
    }
  }
  function W(e, r, h, s, o, l, n, i = "") {
    const d = i || "gun_revolver", M = d === "gun_rifle", m = d === "gun_shotgun" || d === "gunfire_buckshot", _ = d === "gunfire_smg", S = d === "gunfire_mg", k = Math.round(r + s * (7 - o * 3)), T = Math.round(h - o * 2), R = M || S ? 17 : m ? 14 : 13, D = m || S ? 5 : 4, p = s > 0 ? k : k - R, E = s > 0 ? k - 3 : k - 2;
    if (e.fillStyle = l.K0, e.fillRect(p - 1, T - 4, R + 2, D + 2), e.fillRect(E - 1, T + 1, 6, 7), M || S) {
      const c = s > 0 ? p - 6 : p + R;
      e.fillStyle = l.K0, e.fillRect(c - 1, T - 2, 8, 6), e.fillStyle = l.GOLD.dark, e.fillRect(c, T - 1, 6, 4), e.fillStyle = l.GOLD.mid, e.fillRect(c, T - 1, 6, 1);
    }
    if (e.fillStyle = l.K1, e.fillRect(p, T - 3, R, D), e.fillStyle = l.K2, e.fillRect(p, T - 3, R, 2), e.fillStyle = l.K3, e.fillRect(p + 1, T - 3, R - 2, 1), m)
      e.fillStyle = l.K0, e.fillRect(p + 1, T - 1, R - 2, 1), e.fillStyle = l.GOLD.mid, e.fillRect(s > 0 ? p + 2 : p + R - 7, T, 5, 2);
    else if (_) {
      const c = s > 0 ? p + 5 : p + R - 8;
      e.fillStyle = l.K0, e.fillRect(c - 1, T + 1, 5, 7), e.fillStyle = l.K2, e.fillRect(c, T + 1, 3, 5), e.fillStyle = n.hi, e.fillRect(c + 1, T + 2, 1, 3);
    } else if (S) {
      const c = s > 0 ? p + 4 : p + R - 10;
      e.fillStyle = l.K0, e.fillRect(c - 1, T + 1, 8, 6), e.fillStyle = l.GOLD.dark, e.fillRect(c, T + 2, 6, 4), e.fillStyle = l.GOLD.hi, e.fillRect(c + 1, T + 2, 4, 1);
    } else {
      const c = s > 0 ? p + 1 : p + R - 6;
      e.fillStyle = n.mid, e.fillRect(c, T - 1, 5, 2);
    }
    e.fillStyle = l.K3, e.fillRect(s > 0 ? p + R - 1 : p, T - 4, 1, 1), e.fillStyle = l.GOLD.dark, e.fillRect(E, T + 1, 4, 5), e.fillStyle = l.GOLD.mid, e.fillRect(E + (s > 0 ? 1 : 2), T + 2, 1, 3);
  }
  function C(e, r, h, s, o, l, n, i = "") {
    const d = i || "staff_crescent";
    if (d === "staff_tome") {
      const E = Math.round(r + s * 12), c = Math.round(h - 3 - Math.round(o * 2));
      e.fillStyle = l.K0, e.fillRect(E - 8, c - 5, 17, 11), e.fillStyle = n.dark, e.fillRect(E - 7, c - 4, 15, 9), e.fillStyle = l.K3, e.fillRect(E - 6, c - 4, 5, 7), e.fillRect(E + 2, c - 4, 5, 7), e.fillStyle = l.K2, e.fillRect(E - 6, c + 2, 5, 1), e.fillRect(E + 2, c + 2, 5, 1), e.fillStyle = l.GOLD.hi, e.fillRect(E, c - 4, 1, 8), e.fillStyle = n.mid, e.fillRect(E - 5, c - 3, 3, 1), e.fillRect(E - 5, c - 1, 3, 1), e.fillRect(E + 3, c - 3, 3, 1), e.fillRect(E + 3, c - 1, 3, 1), o > 0.25 && Me(e, E, c - 7, 2, n.hi, l.K0);
      return;
    }
    if (d === "staff_scepter") {
      const E = Math.round(r + s * 7), c = Math.round(h + 7), f = Math.round(r + s * 13), b = Math.round(h - 6);
      N(e, E, c, f, b, l.K0, 4), N(e, E, c, f, b, l.GOLD.mid, 2), N(e, E + s, c, f + s, b, l.GOLD.hi, 1), e.fillStyle = l.K0, e.fillRect(f - 5, b - 1, 11, 4), e.fillStyle = l.GOLD.hi, e.fillRect(f - 4, b, 9, 2), Se(e, f, b - 4, 4, l, n.hi, n.mid, l.K3);
      return;
    }
    const M = Math.round(r + s * 6), m = Math.round(h + 11), _ = Math.round(r + s * 13), S = Math.round(h - 10);
    N(e, M, m, _, S, l.K0, 4), N(e, M, m, _, S, l.GOLD.dark, 2), N(e, M + s, m, _ + s, S, l.GOLD.hi, 1), e.fillStyle = l.K0, e.fillRect(M - 2, m - 1, 5, 4), e.fillStyle = n.hi, e.fillRect(M - 1, m, 3, 2);
    const k = Math.round(w(M, _, 0.78)), T = Math.round(w(m, S, 0.78));
    e.fillStyle = l.K0, e.fillRect(k - 3, T - 1, 7, 4), e.fillStyle = l.K3, e.fillRect(k - 2, T, 5, 2), e.fillStyle = l.K0, e.fillRect(k - s * 5, T + 1, 5, 4), e.fillStyle = n.mid, e.fillRect(k - s * 4, T + 2, 3, 2), e.fillStyle = n.hi, e.fillRect(k - s * 5, T + 3, 2, 1);
    const R = _ + s, D = S - 3;
    e.fillStyle = l.K0, e.fillRect(R - 5, D - 4, 3, 7), e.fillRect(R + 3, D - 4, 3, 7), e.fillRect(R - 4, D + 2, 9, 3), e.fillStyle = l.GOLD.mid, e.fillRect(R - 4, D - 3, 2, 5), e.fillRect(R + 3, D - 3, 2, 5), e.fillRect(R - 3, D + 2, 7, 2), e.fillStyle = l.GOLD.hi, e.fillRect(R - 4, D - 3, 1, 3), e.fillRect(R + 4, D - 3, 1, 3), e.fillStyle = l.K3, e.fillRect(R - 4, D - 3, 1, 1), e.fillRect(R + 4, D - 3, 1, 1);
    const p = D - 2 - (o > 0.5 ? 1 : 0);
    for (let E = -3; E <= 3; E++) {
      const c = 3 - Math.abs(E);
      e.fillStyle = l.K0, e.fillRect(R - c - 1, p + E, c * 2 + 3, 1), e.fillStyle = E > 0 ? n.dark : n.mid, e.fillRect(R - c, p + E, c * 2 + 1, 1), c >= 1 && E <= 0 && (e.fillStyle = n.hi, e.fillRect(R - c, p + E, c + 1, 1));
    }
    e.fillStyle = l.K3, e.fillRect(R - 1, p - 1, 2, 2);
  }
  function ae(e, r, h, s, o, l, n, i, d, M, m = 0, _ = 6, S = !0, k = "") {
    if (n <= 0 || n >= 1) return;
    const T = k === "volley_fire", R = k === "volley_pierce" || k === "bow_compound", D = k === "bow_short", p = Math.round(r + l * 12), E = Math.round(h - 2 + m), c = Math.round(s - l * 3), f = Math.round(o + m);
    if (S && n < 0.62) {
      const $ = n < 0.16 ? 1 - n / 0.16 : 0;
      Fe(e, r, h - 2, l, 0, $, d, M, k);
    }
    const b = a(n / 0.62, 0, 1), K = F(b), y = Math.round(w(p, c, K)), P = Math.round(w(E, f, K) - Math.sin(b * Math.PI) * _), Y = Math.max(8, Math.round((D ? 10 : R ? 14 : 13) * i)), G = y - l * Y, L = b >= 1 ? Math.round(Math.sin(n * 70) * (1 - n) * 2) : 0, u = P + L;
    N(e, G, u, y, P, d.K0, R ? 4 : 3), N(
      e,
      G,
      u,
      y,
      P,
      R ? d.K2 : d.K3,
      R ? 2 : 1
    ), R && N(e, G, u - 1, y, P - 1, d.K3, 1), e.fillStyle = d.K0, e.fillRect(G - l, u - 2, 4, 5), e.fillStyle = R ? d.GOLD.hi : T ? d.RED.hi : d.K3, e.fillRect(G, u - 2, 2, 1), e.fillRect(G + l, u - 1, 2, 1), e.fillRect(G, u + 2, 2, 1), e.fillRect(G + l, u + 1, 2, 1), T ? (e.fillStyle = d.K0, e.fillRect(y - l * 3, P - 3, 6, 7), e.fillStyle = d.RED.mid, e.fillRect(y - l * 2, P - 2, 4, 5), e.fillStyle = d.GOLD.hi, e.fillRect(y - l, P - 1, 3, 3), e.fillStyle = d.K3, e.fillRect(y, P, 2, 1), b < 0.92 && (e.fillStyle = d.RED.mid, e.fillRect(y - l * 5, P - 2, 2, 2), e.fillStyle = d.GOLD.hi, e.fillRect(y - l * 8, P + 1, 2, 1))) : (e.fillStyle = d.K0, e.fillRect(y - l * 2, P - 2, 4, 5), e.fillStyle = R ? d.K3 : M.hi, e.fillRect(y - l * 2, P - 1, 2, 3), e.fillStyle = d.K3, e.fillRect(y - l, P, 3, 1)), b >= 0.92 && n < 0.85 && Me(
      e,
      c,
      f,
      Math.max(2, Math.round(3.5 * i)),
      T ? d.GOLD.hi : M.hi,
      d.K0
    );
  }
  function ee(e, r, h, s, o, l, n, i, d, M, m = 0, _ = "") {
    if (n <= 0 || n >= 1) return;
    const S = _ || "xbow_heavy", k = S === "xbow_hand", T = S === "xbow_repeater", R = Math.round(r + l * (k ? 12 : 15)), D = Math.round(h - 2 + m), p = Math.round(s - l * 2), E = Math.round(o + m);
    if (n < 0.72) {
      const f = n < 0.22 ? le(1 - n / 0.22) : 0;
      Ve(e, r, h - 1, l, !1, f, d, M, S);
    }
    n < 0.16 && Me(e, R - l * 2, D, 3, d.GOLD.hi, d.K0);
    const c = T ? [
      { d: 0, dy: -3 },
      { d: 0.16, dy: 3 }
    ] : [{ d: 0, dy: 0 }];
    for (const f of c) {
      const b = a((n - f.d) / (1 - f.d), 0, 1);
      if (b <= 0) continue;
      const K = a(b / 0.48, 0, 1), y = le(K), P = Math.round(w(R, p, y)), Y = Math.round(w(D + f.dy, E + f.dy, y)), G = Math.max(7, Math.round((k ? 8 : T ? 9 : 11) * i)), L = P - l * G, u = K >= 1 ? Math.round(Math.sin(b * 90) * (1 - b) * 1.5) : 0, $ = Y + u;
      if (!k && K > 0.12 && K < 0.92)
        for (const J of T ? [4] : [4, 11]) {
          const j = L - l * J;
          l > 0 && j <= R || l < 0 && j >= R || (e.fillStyle = d.K0, e.fillRect(j - l * 2, Y - 3, 4, 7), e.fillStyle = J === 4 ? d.K3 : M.hi, e.fillRect(j, Y - 2, 1, 1), e.fillRect(j + l, Y - 1, 1, 3), e.fillRect(j, Y + 2, 1, 1));
        }
      const V = Math.min(L, P), q = Math.abs(P - L) + 1;
      if (e.fillStyle = d.K0, e.fillRect(V - 1, $ - 2, q + 2, 5), e.fillStyle = d.K1, e.fillRect(V, $, q, 2), e.fillStyle = d.K3, e.fillRect(V, $ - 1, q, 1), e.fillStyle = d.K0, e.fillRect(L - l, $ - 3, 4, 7), e.fillStyle = d.GOLD.mid, e.fillRect(L, $ - 2, 2, 1), e.fillRect(L, $ + 2, 2, 1), e.fillStyle = d.K0, e.fillRect(P - l * 4, $ - 3, 6, 7), e.fillStyle = d.K2, e.fillRect(P - l * 3, $ - 2, 3, 5), e.fillStyle = M.hi, e.fillRect(P - l * 2, $ - 1, 3, 3), e.fillStyle = d.K3, e.fillRect(P - l, $, 3, 1), K >= 0.82 && b < 0.84) {
        const J = a((b - 0.39) / 0.45, 0, 1);
        _e(e, p, E + 14, Math.round(14 * i), 4, J, d, M), J < 0.45 && Me(e, p, E + f.dy, Math.max(3, Math.round(5 * i)), d.K3, d.K0);
      }
    }
  }
  function se(e, r, h, s, o, l, n) {
    if (o <= 0 || o >= 1) return;
    const i = v(Math.min(1, o * 2.4));
    if ((o > 0.68 ? 1 - (o - 0.68) / 0.32 : 1) <= 0.12) return;
    const M = Math.round(r), m = Math.round(h), _ = Math.max(3, Math.round(4 * i)), S = Math.max(6, Math.round(11 * i));
    for (let T = -S; T <= S; T++) {
      const R = T / S, D = Math.round(Math.sqrt(Math.max(0, 1 - R * R)) * _), p = m + T;
      e.fillStyle = l.K0, e.fillRect(M - D - 1, p, 3, 1), e.fillRect(M + D - 1, p, 3, 1), e.fillStyle = Math.abs(T) < S * 0.45 ? n.hi : n.mid, e.fillRect(M - D, p, 1, 1), e.fillRect(M + D, p, 1, 1);
    }
    const k = [
      [0, -S],
      [0, S],
      [-_, 0],
      [_, 0]
    ];
    for (const [T, R] of k)
      e.fillStyle = l.K0, e.fillRect(M + T - 2, m + R - 2, 5, 5), e.fillStyle = n.hi, e.fillRect(M + T - 1, m + R - 1, 3, 3), e.fillStyle = l.K3, e.fillRect(M + T, m + R, 1, 1);
    e.fillStyle = l.K0, e.fillRect(M - 2, m - 2, 5, 5), e.fillStyle = l.K3, e.fillRect(M - 1, m - 1, 3, 3);
  }
  function fe(e, r, h, s, o, l) {
    const n = Math.max(2, Math.round(s)), i = Math.round(r), d = Math.round(h);
    Se(e, i, d, n, o, l.hi, l.dark), e.fillStyle = o.K3, e.fillRect(i - Math.max(0, n - 2), d - Math.max(0, n - 1), 1, 1);
  }
  function re(e, r, h, s, o, l, n) {
    if (s <= 0 || s >= 1) return;
    const i = Math.round(r), d = Math.round(h), M = d - 18, m = s > 0.68 ? 1 - (s - 0.68) / 0.32 : 1;
    if (m <= 0.08) return;
    const _ = (k, T, R, D) => {
      for (let p = 0; p < R; p++) {
        const E = p / Math.max(1, R - 1), c = Math.max(0, Math.round(D * (E < 0.35 ? E / 0.35 : 1 - (E - 0.35) / 0.65))), f = T - p;
        e.fillStyle = n.K0, e.fillRect(k - c - 1, f, c * 2 + 3, 1), e.fillStyle = n.GREEN.dark, e.fillRect(k - c, f, c * 2 + 1, 1), c >= 1 && (e.fillStyle = n.GREEN.mid, e.fillRect(k - c, f, c + 1, 1)), e.fillStyle = E > 0.55 ? n.K3 : n.GREEN.hi, e.fillRect(k - Math.max(0, c - 1), f, 1, 1);
      }
    }, S = [
      { ox: -9, dy: 0, h: 7, w: 2, d: 0.06, vx: -5 },
      { ox: 0, dy: -4, h: 9, w: 3, d: 0, vx: 0 },
      { ox: 9, dy: 1, h: 7, w: 2, d: 0.1, vx: 5 }
    ];
    for (const k of S) {
      const T = a((s - k.d) / 0.72, 0, 1);
      if (T <= 0.02 || T >= 0.96) continue;
      const R = Math.sin(T * Math.PI) * 10 * o, D = Math.round(i + k.ox + k.vx * T), p = Math.round(M + k.dy + 6 - R);
      _(D, p, Math.max(4, Math.round(k.h * o * (0.65 + 0.35 * m))), k.w);
    }
    s < 0.52 && Me(e, i, M, Math.round(4 * o), n.GREEN.hi, n.K0), _e(e, i, d - 2, Math.round(14 * o), 4, s, n, n.GREEN);
  }
  function we(e, r, h, s, o, l, n, i, d, M, m, _ = "thermal_flame") {
    if (n <= 0 || n >= 1) return;
    const S = Math.round(r + l * 12), k = Math.round(h - 4), T = Math.round(s), R = Math.round(o - 2), D = a(n / 0.62, 0, 1), p = (E) => ({
      x: Math.round(w(S, T, v(E))),
      y: Math.round(w(k, R, v(E)) - Math.sin(E * Math.PI) * 5)
    });
    if (n < 0.42 && se(e, S - l * 2, k, l, n / 0.42, M, m), D < 0.96)
      for (let E = 7; E >= 1; E--) {
        const c = a(D - E * 0.055, 0, 1);
        if (c <= 0.02) continue;
        const f = p(c), b = E <= 2 ? 3 : E <= 4 ? 2 : 1, K = f.y + Math.round(Math.sin(c * 22 + E) * 1.5);
        e.fillStyle = M.K0, e.fillRect(f.x - 1, K - (b >> 1) - 1, b + 2, b + 2), e.fillStyle = E <= 2 ? M.K3 : E <= 4 ? m.hi : m.mid, e.fillRect(f.x, K - (b >> 1), b, b);
      }
    if (D < 0.96) {
      const E = p(D), c = E.x, f = E.y;
      if (_ === "cryo_shard") {
        for (let b = -7; b <= 7; b++) {
          const K = c + l * b, y = b < 0 ? Math.max(0, Math.floor((7 + b) * 0.55)) : Math.max(0, Math.floor((7 - b) * 0.65));
          e.fillStyle = M.K0, e.fillRect(K, f - y - 1, 1, y * 2 + 3), e.fillStyle = m.mid, e.fillRect(K, f - y, 1, y * 2 + 1), e.fillStyle = m.hi, e.fillRect(K, f - y, 1, Math.max(1, y)), Math.abs(b) <= 4 && (e.fillStyle = M.K3, e.fillRect(K, f, 1, 1));
        }
        Me(e, c - l * 3, f - 4, 2, M.K3, M.K0);
      } else if (_ === "caustic_mist")
        fe(e, c, f, 4.5 * i, M, M.GREEN), fe(e, c - l * 5, f - 3, 2, M, M.GREEN), fe(e, c - l * 4, f + 4, 2, M, M.GREEN);
      else if (_ === "shadow_void")
        e.fillStyle = M.K0, e.fillRect(c - 6, f - 5, 13, 11), e.fillRect(c - 5, f - 6, 11, 13), e.fillStyle = m.hi, e.fillRect(c - 5, f - 4, 11, 9), e.fillRect(c - 4, f - 5, 9, 11), e.fillStyle = m.dark, e.fillRect(c - 4, f - 3, 9, 7), e.fillStyle = M.K0, e.fillRect(c - 2, f - 2, 5, 5), e.fillStyle = M.K3, e.fillRect(c + l, f - 1, 2, 3);
      else if (_ === "holy_light")
        N(e, c - l * 8, f, c + l * 7, f, M.K0, 5), N(e, c - l * 7, f, c + l * 6, f, M.GOLD.mid, 3), N(e, c - l * 6, f, c + l * 7, f, M.K3, 1), e.fillStyle = M.K0, e.fillRect(c - l * 6 - 1, f - 5, 5, 11), e.fillStyle = M.GOLD.hi, e.fillRect(c - l * 6, f - 4, 3, 9), e.fillStyle = M.K3, e.fillRect(c - l * 5, f - 3, 1, 7);
      else {
        const b = Math.max(4, Math.round(5 * i));
        e.fillStyle = M.K0, e.fillRect(c - b - 1, f - b, b * 2 + 3, b * 2 + 1), e.fillRect(c - b, f - b - 1, b * 2 + 1, b * 2 + 3), e.fillStyle = m.mid, e.fillRect(c - b, f - b, b * 2 + 1, b * 2 + 1), e.fillStyle = M.GOLD.mid, e.fillRect(c - b + 1, f - b + 1, b * 2 - 1, b * 2 - 1), e.fillStyle = M.GOLD.hi, e.fillRect(c - 2, f - 2, 5, 5), e.fillStyle = M.K3, e.fillRect(c - 1 + l, f - 1, 3, 3), e.fillStyle = M.K0, e.fillRect(c - l * (b + 5), f - 3, 5, 2), e.fillRect(c - l * (b + 4), f + 2, 5, 2), e.fillStyle = m.hi, e.fillRect(c - l * (b + 4), f - 3, 4, 1), e.fillRect(c - l * (b + 3), f + 2, 4, 1);
      }
    } else {
      const E = a((n - 0.58) / 0.42, 0, 1);
      _e(e, T, R + 2, Math.round(18 * i), 6, E, M, m), E < 0.52 && (Me(e, T, R, Math.round(6 * i), M.K3, M.K0), _e(e, T, R + 2, Math.round(11 * i), 4, E / 0.52, M, M.GOLD));
    }
  }
  function Le(e, r, h, s, o, l, n, i, d, M, m = !1, _ = "") {
    if (l <= 0 || l >= 1) return;
    const S = l < 0.42 ? le(l / 0.42) : l < 0.74 ? 1 : 1 - A((l - 0.74) / 0.26);
    if ((l > 0.8 ? 1 - (l - 0.8) / 0.2 : 1) <= 0.08) return;
    const T = Math.round(r + n * 8), R = Math.round(h + 1), D = Math.round(s + n * Math.round((m ? 6 : 8) * i)), p = Math.round(o - 1), E = Math.round(w(T + n * 8, D, S)), c = Math.round(w(R, p, S));
    if (m) {
      const L = _ || "rapier_cup";
      if (L === "rapier_dagger") {
        const $ = [
          { dy: -5, d: 0, len: 13 },
          { dy: 4, d: 0.16, len: 14 }
        ];
        for (const V of $) {
          const q = a((l - V.d) / 0.62, 0, 1);
          if (q <= 0 || q >= 1) continue;
          const J = q < 0.42 ? le(q / 0.42) : 1 - A((q - 0.42) / 0.58), j = Math.round(w(T + n * 8, D + n * 2, J)), Z = p + V.dy, H = j - n * Math.round(V.len * i), te = Math.min(H, j), ne = Math.abs(j - H);
          e.fillStyle = d.K0, e.fillRect(te - 1, Z - 2, ne + 3, 5), e.fillStyle = d.K2, e.fillRect(te, Z, ne, 2), e.fillStyle = d.K3, e.fillRect(te, Z - 1, ne, 1), e.fillStyle = M.hi, e.fillRect(j - n * 3, Z, 3, 1), e.fillStyle = d.K0, e.fillRect(H - 1, Z - 3, 3, 7), e.fillRect(H - n * 4, Z - 1, 5, 3), e.fillStyle = d.GOLD.mid, e.fillRect(H, Z - 2, 1, 5), e.fillStyle = d.K1, e.fillRect(H - n * 3, Z, 3, 1), q > 0.18 && q < 0.7 && Me(e, j + n, Z, q < 0.4 ? 3 : 2, d.K3, d.K0);
        }
        return;
      }
      if (L === "rapier_estoc") {
        const $ = E - n * Math.round(28 * i), V = Math.min($, E), q = Math.abs(E - $);
        if (l >= 0.14 && l < 0.74) {
          const J = a((l - 0.14) / 0.6, 0, 1), j = E - n * Math.round(6 + J * 6), Z = Math.max(3, Math.round((3 + J * 7) * i));
          for (let H = 0; H < 12; H++) {
            const te = H / 12 * Math.PI * 2;
            e.fillStyle = Math.cos(te) * n > 0 ? M.hi : d.K2, e.fillRect(
              Math.round(j + Math.cos(te) * 2),
              Math.round(c + Math.sin(te) * Z),
              1,
              1
            );
          }
        }
        e.fillStyle = d.K0, e.fillRect(V - 1, c - 2, q + 3, 5), e.fillStyle = d.K1, e.fillRect(V, c + 1, q, 1), e.fillStyle = d.K2, e.fillRect(V, c, q, 1), e.fillStyle = d.K3, e.fillRect(V, c - 1, q, 1), e.fillStyle = M.hi, e.fillRect(E - n * 4, c, 5, 1), e.fillStyle = d.K0, e.fillRect($ - 2, c - 5, 5, 11), e.fillStyle = d.GOLD.mid, e.fillRect($ - 1, c - 4, 3, 9), e.fillStyle = d.GOLD.hi, e.fillRect($, c - 4, 1, 9), e.fillStyle = d.K0, e.fillRect($ - n * 5, c - 2, 5, 5), e.fillStyle = d.K3, e.fillRect($ - n * 4, c - 1, 3, 3), l > 0.18 && l < 0.72 && Me(e, E + n * 2, c, 4, d.K3, d.K0);
        return;
      }
      const u = [
        { dy: -5, d: 0, len: 20 },
        { dy: 4, d: 0.14, len: 22 },
        { dy: -1, d: 0.28, len: 25 }
      ];
      for (const $ of u) {
        const V = a((l - $.d) / 0.56, 0, 1);
        if (V <= 0 || V >= 1) continue;
        const q = V < 0.45 ? le(V / 0.45) : 1 - A((V - 0.45) / 0.55), J = Math.round(w(T + n * 6, D, q)), j = p + $.dy, Z = J - n * Math.round($.len * i);
        N(e, Z, j, J, j, d.K0, 3), N(e, Z, j, J, j, d.K3, 1), e.fillStyle = M.hi, e.fillRect(J - n * 3, j, 4, 1), e.fillStyle = d.K0, e.fillRect(Z - 2, j - 3, 4, 7), e.fillStyle = d.GOLD.hi, e.fillRect(Z - 1, j - 2, 2, 5), e.fillStyle = d.K0, e.fillRect(Z - n, j - 1, 1, 3), e.fillStyle = d.K3, e.fillRect(Z - n * 3, j, 2, 1), V > 0.2 && V < 0.72 && Me(e, J + n, j, V < 0.42 ? 3 : 2, d.K3, d.K0);
      }
      return;
    }
    const f = _ || "spear_willow", b = Math.max(26, Math.round((f === "spear_lance" ? 38 : 36) * i)), K = E - n * b;
    if (l >= 0.14 && l < 0.78) {
      const L = a((l - 0.14) / 0.64, 0, 1), u = f === "spear_lance" ? [
        { off: 6, rMax: 11, col: d.K3 },
        { off: 15, rMax: 8, col: M.hi },
        { off: 24, rMax: 5, col: d.GOLD.hi }
      ] : [
        { off: 7, rMax: 9, col: d.K3 },
        { off: 16, rMax: 6, col: M.hi }
      ];
      for (const $ of u) {
        const V = E - n * Math.round($.off + L * 5), q = Math.max(3, Math.round((3 + L * $.rMax) * i));
        for (let J = 0; J < 14; J++) {
          const j = J / 14 * Math.PI * 2, Z = Math.round(V + Math.cos(j) * 2), H = Math.round(c + Math.sin(j) * q);
          L > 0.6 && (J & 1) === 1 || (e.fillStyle = d.K0, e.fillRect(Z, H + 1, 1, 1), e.fillStyle = Math.cos(j) * n > 0 ? $.col : d.K2, e.fillRect(Z, H, 1, 1));
        }
      }
    }
    if (f === "spear_lance") {
      const L = K + n * 8, u = Math.max(16, Math.abs(E - L));
      N(e, K, c, L, c, d.K0, 4), N(e, K, c, L, c, d.GOLD.dark, 2);
      for (let $ = 0; $ <= u; $++) {
        const V = $ / u, q = Math.max(0, Math.round((1 - V) * 4)), J = L + n * $;
        e.fillStyle = d.K0, e.fillRect(J, c - q - 1, 1, q * 2 + 3), e.fillStyle = ($ >> 1) % 3 === 0 ? M.mid : d.K2, e.fillRect(J, c - q, 1, q * 2 + 1), e.fillStyle = d.K3, e.fillRect(J, c - q, 1, Math.max(1, q));
      }
      e.fillStyle = d.K0, e.fillRect(L - 2, c - 6, 5, 13), e.fillStyle = d.GOLD.mid, e.fillRect(L - 1, c - 5, 3, 11), e.fillStyle = d.GOLD.hi, e.fillRect(L + (n > 0 ? 1 : -1), c - 5, 1, 11), l >= 0.18 && l < 0.72 && Me(e, E + n * 2, c, Math.max(3, Math.round(5 * i)), d.K3, d.K0);
      return;
    }
    const y = E - n * 10;
    if (N(e, K, c, y, c, d.K0, 3), e.fillStyle = d.GOLD.dark, e.fillRect(Math.min(K, y), c, Math.abs(y - K), 1), e.fillStyle = d.K3, e.fillRect(Math.min(K, y), c - 1, Math.abs(y - K), 1), e.fillStyle = d.GOLD.hi, e.fillRect(y - n, c - 1, 2, 3), f === "spear_halberd") {
      const L = y + n * 2;
      for (const $ of [-1, 1])
        e.fillStyle = d.K0, e.fillRect(L - n * 3, c + $ * 2 - ($ < 0 ? 5 : 0), 7, 6), e.fillStyle = d.K2, e.fillRect(L - n * 2, c + $ * 2 - ($ < 0 ? 3 : 0), 4, 4), e.fillStyle = d.K3, e.fillRect(L + n, c + $ * 3 - ($ < 0 ? 3 : 0), 2, 4), e.fillStyle = M.hi, e.fillRect(L + n * 2, c + $ * 5, 1, 2);
      const u = [1, 1, 2, 2, 1, 1, 1, 1, 0, 0];
      for (let $ = 0; $ < u.length; $++) {
        const V = y + n * ($ + 1), q = u[$] ?? 0;
        e.fillStyle = d.K0, e.fillRect(V, c - q - 1, 1, q * 2 + 3), e.fillStyle = d.K2, e.fillRect(V, c, 1, q + 1), e.fillStyle = d.K3, e.fillRect(V, c - q, 1, q + 1);
      }
      l >= 0.18 && l < 0.72 && Me(e, E + n * 2, c, Math.max(2, Math.round(4 * i)), d.K3, d.K0);
      return;
    }
    const P = Math.round(Math.sin(l * 18) * 1.2), Y = y - n * 2;
    e.fillStyle = d.K0, e.fillRect(Y - n * 4, c + 1, 6, 3), e.fillStyle = M.mid, e.fillRect(Y - n * 3, c + 1, 4, 2), e.fillStyle = M.hi, e.fillRect(Y - n * 5, c + 2 + P, 3, 1);
    const G = [1, 2, 2, 3, 2, 2, 1, 1, 1, 0];
    for (let L = 0; L < G.length; L++) {
      const u = y + n * (L + 1), $ = G[L] ?? 0;
      e.fillStyle = d.K0, e.fillRect(u, c - $ - 1, 1, $ * 2 + 3);
    }
    for (let L = 0; L < G.length; L++) {
      const u = y + n * (L + 1), $ = G[L] ?? 0;
      e.fillStyle = d.K2, e.fillRect(u, c, 1, $ + 1), e.fillStyle = d.K3, e.fillRect(u, c - $, 1, $ + 1), L >= 7 && (e.fillStyle = M.hi, e.fillRect(u, c, 1, 1));
    }
    l >= 0.18 && l < 0.72 && Me(
      e,
      E + n * 2,
      c,
      Math.max(2, Math.round((l < 0.4 ? 4 : 2) * i)),
      d.K3,
      d.K0
    );
  }
  function Ke(e, r, h, s, o, l, n, i, d = "") {
    if (o <= 0 || o >= 1) return;
    const M = d || "fist_gauntlet", m = Math.round(r), _ = Math.round(h), S = o < 0.42 ? le(o / 0.42) : o < 0.65 ? 1 : 1 - A((o - 0.65) / 0.35), k = Math.round(m - s * Math.round((1 - S) * 16 + 4)), T = _;
    if (o >= 0.14) {
      const R = a((o - 0.14) / 0.86, 0, 1), D = 1 - R, p = M === "fist_monk" ? [
        { d: 0, rx: 5, ry: 13, col: n.K3 },
        { d: 5, rx: 4, ry: 10, col: n.GOLD.hi },
        { d: 10, rx: 3, ry: 7, col: i.hi }
      ] : [
        { d: 0, rx: 4, ry: 11, col: n.K3 },
        { d: 5, rx: 3, ry: 8, col: i.hi }
      ];
      for (const E of p) {
        const c = Math.max(2, Math.round((E.rx + R * 6) * l)), f = Math.max(4, Math.round((E.ry + R * 9) * l)), b = m + s * Math.round(E.d + R * 5);
        for (let K = -6; K <= 6; K++) {
          const y = (s > 0 ? 0 : Math.PI) + K * 0.22, P = Math.round(b + Math.cos(y) * c), Y = Math.round(_ + Math.sin(y) * f);
          D < 0.55 && (K & 1) === 0 || (e.fillStyle = n.K0, e.fillRect(P - 1, Y - 1, 3, 3), e.fillStyle = D > 0.45 ? E.col : n.K2, e.fillRect(P, Y, 1, 1));
        }
      }
    }
    if (o < 0.82)
      if (M === "fist_monk") {
        const p = k - 3, E = T - 4, c = s > 0 ? p - 5 : p + 7;
        e.fillStyle = n.K0, e.fillRect(c - 1, E + 1, 7, 7), e.fillStyle = n.K3, e.fillRect(c, E + 2, 5, 5), e.fillStyle = n.K2, e.fillRect(c + 1, E + 2, 1, 5), e.fillRect(c + 3, E + 2, 1, 5), e.fillStyle = n.K0, e.fillRect(p - 1, E, 9, 9), e.fillRect(p, E - 1, 7, 11), e.fillStyle = n.GOLD.hi, e.fillRect(p, E, 7, 9), e.fillStyle = n.K3, e.fillRect(s > 0 ? p + 7 - 2 : p, E + 1, 2, 7), e.fillStyle = i.mid, e.fillRect(p + 2, E + 3, 3, 3);
      } else {
        const p = k - 4, E = T - 3, c = s > 0 ? p - 4 : p + 9;
        e.fillStyle = n.K0, e.fillRect(c - 1, E, 6, 7), e.fillStyle = i.dark, e.fillRect(c, E + 1, 4, 5), e.fillStyle = i.hi, e.fillRect(c + (s > 0 ? 2 : 1), E + 1, 1, 5), e.fillStyle = n.K0, e.fillRect(p - 1, E, 11, 7), e.fillRect(p, E - 1, 9, 9), e.fillStyle = M === "fist_claw" ? n.K1 : n.K2, e.fillRect(p, E, 9, 7), e.fillStyle = n.K3, e.fillRect(p + 1, E, 7, 2);
        const f = s > 0 ? p + 9 - 2 : p + 1;
        if (e.fillStyle = n.K0, e.fillRect(f, E + 2, 1, 1), e.fillRect(f, E + 4, 1, 1), e.fillStyle = n.K3, e.fillRect(s > 0 ? p + 9 - 1 : p, E + 1, 1, 5), M === "fist_claw") {
          const b = s > 0 ? p + 9 : p - 1, K = [
            [-2, 6],
            [0, 8],
            [2, 6]
          ];
          for (const [y, P] of K) {
            const Y = b + s * P;
            N(e, b, T + y, Y, T + y, n.K0, 3), N(e, b, T + y, Y, T + y, n.K3, 1), e.fillStyle = i.hi, e.fillRect(Y - s, T + y, 2, 1);
          }
        }
      }
    o < 0.48 && Me(e, m + s * 2, _, Math.max(3, Math.round(5 * l)), n.K3, n.K0);
  }
  function X(e, r, h, s, o, l, n, i, d, M, m, _ = 3, S = "") {
    if (n <= 0 || n >= 1) return;
    const k = S || "gun_revolver", T = k === "gun_rifle", R = k === "gun_shotgun" || k === "gunfire_buckshot", D = k === "gunfire_mg", p = k === "gunfire_smg", E = he(d ^ 36890), c = n < 0.22 ? le(1 - n / 0.22) : 0;
    n < 0.78 && Pe(
      e,
      M.K3,
      ($) => W($, r, h, l, c, M, m, k)
    );
    const b = Math.round(r + l * ((T || D ? 24 : 20) - c * 3)), K = Math.round(h - 2 - c * 2);
    if (n < (R ? 0.28 : 0.24)) {
      const $ = 1 - n / (R ? 0.28 : 0.24), V = Math.max(3, Math.round(((R ? 5.5 : 4) + 3 * $) * i));
      for (let q = -V; q <= V; q++) {
        const J = Math.max(0, V - Math.abs(q)), j = J + Math.round(J * (R ? 1.1 : 0.8)), Z = l > 0 ? b : b - j;
        e.fillStyle = M.K0, e.fillRect(Z - 1, K + q, j + 3, 1), e.fillStyle = Math.abs(q) <= 1 ? M.K3 : Math.abs(q) <= Math.ceil(V * 0.5) ? M.GOLD.hi : m.mid, e.fillRect(Z, K + q, j + 1, 1);
      }
    }
    if (n >= 0.08 && n < 0.46) {
      const $ = (n - 0.08) / 0.38;
      ce(
        e,
        b + l * (2 + $ * 4),
        K - 2 - $ * 5,
        2 + $ * 2.5,
        (1 - $) * 0.62,
        M.K2,
        M.K1
      );
    }
    const y = D ? [-7, 5, -2, 3] : R ? k === "gunfire_buckshot" ? [-9, -3, 3, 9] : [-7, 0, 7] : T ? [-1, 2] : p ? [-4, 3, -1] : _ >= 4 ? [-6, 5, -1] : [-4, 5], P = y.length, Y = R ? 0.04 : D ? 0.14 : p ? 0.16 : 0.21, G = T ? 0.18 : 0.22;
    for (let $ = 0; $ < P; $++) {
      const V = y[$] ?? 0, q = Math.round(s - l * 4 + ($ % 2 === 1 ? -2 : 2)), J = Math.round(o + V), j = $ * Y, Z = (n - j) / G;
      if (Z >= 0 && Z < 1) {
        const te = F(Z), ne = Math.round(w(b + l * 2, q, te)), oe = Math.round(w(K + Math.round(V * (R ? 0.15 : 0.3)), J, te));
        Pe(e, M.K3, (ge) => {
          const me = T ? 6 : R ? 4 : 5, Oe = l > 0 ? ne - me + 1 : ne - 1;
          ge.fillStyle = M.K0, ge.fillRect(Oe - 1, oe - 2, me + 2, 5), ge.fillRect(l > 0 ? Oe + me : Oe - 2, oe - 1, 2, 3), ge.fillStyle = M.GOLD.mid, ge.fillRect(Oe, oe - 1, me, 3), ge.fillStyle = M.GOLD.hi, ge.fillRect(Oe, oe - 1, me, 1), ge.fillStyle = M.K3, ge.fillRect(l > 0 ? Oe + me - 1 : Oe - 1, oe - 1, 2, 3), ge.fillStyle = M.RED.mid, ge.fillRect(l > 0 ? Oe : Oe + me - 1, oe - 1, 1, 3);
        });
      }
      const H = a((n - (j + G * 0.85)) / 0.26, 0, 1);
      if (H > 0 && H < 1)
        if (H < 0.38)
          Me(e, q, J, Math.max(2, Math.round(4.5 * i)), M.K3, M.K0);
        else {
          const te = Math.round(3 + H * 10 * i), ne = (l > 0 ? Math.PI : 0) + ($ % 2 === 0 ? -0.65 : 0.65) + (E() - 0.5) * 0.35, oe = Math.round(q + Math.cos(ne) * te), ge = Math.round(J + Math.sin(ne) * te + H * H * 6);
          e.fillStyle = M.K0, e.fillRect(oe - 1, ge - 1, 3, 3), e.fillStyle = $ % 2 === 0 ? m.hi : M.GOLD.hi, e.fillRect(oe, ge, 1, 1);
        }
    }
    const L = h + 20, u = D ? 3 : Math.min(2, P);
    for (let $ = 0; $ < u; $++) {
      const V = a((n - $ * 0.08) / 0.85, 0, 1);
      if (V <= 0) continue;
      const q = Math.round(r + l * 4 - l * (V * (14 + $ * 5)));
      let J = K - 3 - Math.sin(Math.min(1, V * 1.45) * Math.PI) * 8 + V * V * 22;
      J > L && (J = L - Math.abs(J - L) * 0.35), e.fillStyle = M.K0, e.fillRect(q - 1, Math.round(J) - 1, 4, 3), e.fillStyle = M.GOLD.hi, e.fillRect(q, Math.round(J), 2, 1);
    }
  }
  function x(e, r, h, s, o, l, n) {
    if (o <= 0 || o >= 1) return;
    const i = Math.round(r), d = Math.round(h), M = d - 16, m = o > 0.55 ? 1 - (o - 0.55) / 0.45 : 1, _ = he(l ^ 26369);
    if (o < 0.22) {
      const T = 1 - o / 0.22;
      ce(
        e,
        i,
        M,
        Math.max(4, Math.round((s + 5) * (0.5 + 0.6 * T))),
        0.95,
        n.K3,
        n.GOLD.hi
      ), Me(e, i, M, Math.round(6 * T + 2), n.K3, n.K0);
    }
    _e(
      e,
      i,
      d - 2,
      Math.round(s * 2.5),
      Math.round(s * 0.62),
      o,
      n,
      n.GOLD
    ), z(
      e,
      i - s - 4,
      d - 2,
      (s + 4) * 2,
      3,
      Math.round(m * 12),
      n.K0
    );
    const S = v(o), k = [
      { ox: 0, oy: -6 - S * 18, r: 5 + S * 7, c1: n.K1, c2: n.K0 },
      { ox: -7, oy: -4 - S * 13, r: 4 + S * 5, c1: n.K2, c2: n.K1 },
      { ox: 7, oy: -5 - S * 14, r: 4 + S * 5, c1: n.K1, c2: n.K0 }
    ];
    for (const T of k)
      ce(e, i + T.ox, d + T.oy, T.r, m * 0.88, T.c1, T.c2);
    for (let T = 0; T < 10; T++) {
      const R = -Math.PI * 0.15 - _() * Math.PI * 0.7, D = 16 + _() * 24, p = Math.round(i + Math.cos(R) * D * o), E = Math.round(M + Math.sin(R) * D * o + 24 * o * o);
      E <= d + 1 && (e.fillStyle = n.K0, e.fillRect(p - 1, E - 1, 3, 3), e.fillStyle = T % 3 === 0 ? n.GOLD.hi : n.RED.mid, e.fillRect(p, E, T % 3 === 0 ? 2 : 1, 1));
    }
  }
  function ye(e, r, h, s, o, l, n, i, d, M) {
    var K, y;
    if (l <= 0 || l >= 1) return;
    const m = Math.round(r), _ = Math.round(h), S = l < 0.22 ? le(l / 0.22) : l > 0.68 ? 1 - (l - 0.68) / 0.32 : 1;
    if (S <= 0.14) return;
    const k = Math.floor(l * 12 + (n & 7)) % 4, T = ((K = i.ELEM_RAMPS) == null ? void 0 : K.fire) ?? {
      core: i.K3,
      hi: (M ?? i.GOLD).hi,
      mid: d.mid,
      dark: d.dark,
      outline: i.K0
    }, R = T.outline || ((y = i.OUTLINE) == null ? void 0 : y.warm) || i.K0, D = (P, Y, G, L, u) => {
      const $ = Math.max(5, Math.round(G)), V = Math.max(2, Math.round(L));
      for (let q = 0; q < $; q++) {
        const J = q / Math.max(1, $ - 1), j = J < 0.28 ? 0.72 + J / 0.28 * 0.28 : Math.pow(1 - (J - 0.28) / 0.72, 0.82), Z = Math.max(0, Math.round(V * j)), H = Math.round(P + (J > 0.45 ? u * ((J - 0.45) / 0.55) : 0)), te = Y - q;
        e.fillStyle = R, e.fillRect(H - Z - 1, te, Z * 2 + 3, 1), e.fillStyle = J > 0.72 ? T.dark : T.mid, e.fillRect(H - Z, te, Z * 2 + 1, 1);
        const ne = Math.max(0, Math.round(Z * 0.68));
        J < 0.74 && ne >= 1 && (e.fillStyle = T.hi, e.fillRect(H - ne, te, ne * 2 + 1, 1));
        const oe = Math.max(0, Math.round(Z * 0.38));
        J < 0.46 && oe >= 1 && (e.fillStyle = T.core, e.fillRect(H - oe, te, oe * 2 + 1, 1));
      }
      e.fillStyle = R, e.fillRect(P - V, Y + 1, V * 2 + 1, 1);
    }, p = Math.min(20, Math.max(11, Math.round(s * 0.72 * S))), E = Math.min(7, Math.max(4, Math.round(o * 0.85 * S))), c = k % 2 === 0 ? -2 : -1, f = k === 1 ? 1 : k === 3 ? -1 : 0, b = k % 2 === 0 ? 1 : 2;
    if (D(m - E - 1, _ - 1, p * 0.68, E * 0.7, c), D(m + E + 1, _ - 1, p * 0.74, E * 0.72, b), D(m, _, p, E, f), S > 0.35) {
      const P = [
        [0, -4],
        [1, 4]
      ];
      for (const [Y, G] of P) {
        const L = (l * 1.8 + Y * 0.45) % 1, u = m + G + (Y === 0 ? c : b), $ = Math.round(_ - p - 2 - L * 8);
        e.fillStyle = R, e.fillRect(u - 1, $ - 1, 4, 4), e.fillStyle = Y === 0 ? T.hi : T.core, e.fillRect(u, $, 2, 2);
      }
    }
  }
  function ie(e, r, h, s, o, l, n, i, d, M = {}) {
    if (l <= 0) return;
    const m = Math.round(h), S = Math.round(s) - 20, k = le(Math.min(1, l * 3));
    if ((M.fade !== void 0 ? M.fade : l > 0.78 ? 1 - (l - 0.78) / 0.22 : 1) <= 0.12) return;
    const R = m + o * (13 + Math.round((1 - k) * 5)), D = Math.round(w(0, 18, a(n, 0, 1))), p = M.variantId || (r === "dome" ? "ward_rhombus" : "shield_kite");
    if (p === "ward_hex") {
      const c = S - 10;
      Pe(e, d.hi, (f) => {
        for (let b = 0; b < 21; b++) {
          const K = c + b, y = Math.min(b, 20 - b), P = y < 5 ? 2 + y : 7, Y = R - P, G = P * 2 + 1;
          f.fillStyle = i.K0, f.fillRect(Y - 1, K, G + 2, 1), f.fillStyle = d.mid, f.fillRect(Y, K, G, 1), G > 4 && (f.fillStyle = i.K0, f.fillRect(Y + 2, K, G - 4, 1)), (b === 5 || b === 10 || b === 15) && (f.fillStyle = d.hi, f.fillRect(Y + 2, K, G - 4, 1)), Math.abs(b - D) <= 0 && (f.fillStyle = i.K3, f.fillRect(Y + 1, K, G - 2, 1));
        }
        Se(f, R, S, 2, i, i.K3, d.hi);
      });
    } else if (p === "ward_wings")
      Pe(e, i.GOLD.hi, (E) => {
        for (const c of [-1, 1])
          for (let f = 0; f < 3; f++) {
            const b = R + c * (4 + f * 2), K = S - 4 - f * 2;
            E.fillStyle = i.K0, E.fillRect(b - 1, K - 1, 4, 9 - f), E.fillStyle = f === 2 ? i.K3 : i.GOLD.hi, E.fillRect(b, K, 2, 7 - f), E.fillStyle = i.GOLD.mid, E.fillRect(b, K + 4 - f, 2, 3);
          }
        for (let c = -6; c <= 6; c++) {
          const f = Math.max(1, 4 - Math.floor(Math.abs(c) * 0.65));
          E.fillStyle = i.K0, E.fillRect(R - f - 1, S + c, f * 2 + 3, 1), E.fillStyle = i.GOLD.dark, E.fillRect(R - f, S + c, f * 2 + 1, 1), E.fillStyle = Math.abs(c) <= 2 ? i.K3 : i.GOLD.hi, E.fillRect(R - Math.max(0, f - 1), S + c, Math.max(1, f * 2 - 1), 1);
        }
      });
    else if (p === "shield_tower_rect") {
      const c = S - 11, f = 6;
      Pe(e, d.hi, (b) => {
        const K = R - f, y = f * 2 + 1;
        b.fillStyle = i.K0, b.fillRect(K - 1, c - 1, y + 2, 25), b.fillStyle = i.K2, b.fillRect(K, c, y, 23), b.fillStyle = i.K1, b.fillRect(K + 2, c + 2, y - 4, 19), b.fillStyle = i.K0, b.fillRect(R - 4, c + 4, 9, 3), b.fillStyle = i.CYAN.hi, b.fillRect(R - 3, c + 5, 7, 1), b.fillStyle = i.K3, b.fillRect(K + 1, c + 1, 1, 1), b.fillRect(K + y - 2, c + 1, 1, 1), b.fillRect(K + 1, c + 23 - 2, 1, 1), b.fillRect(K + y - 2, c + 23 - 2, 1, 1), b.fillStyle = d.mid, b.fillRect(K + 1, S + 1, y - 2, 3), b.fillStyle = i.K3, b.fillRect(K + 1, c + Math.min(21, D), y - 2, 1);
      });
    } else if (p === "shield_buckler")
      Pe(e, d.hi, (c) => {
        for (let f = -7; f <= 7; f++) {
          const b = Math.round(Math.sqrt(Math.max(0, 49 - f * f))), K = S + f, y = R - b, P = b * 2 + 1;
          c.fillStyle = i.K0, c.fillRect(y - 1, K, P + 2, 1), c.fillStyle = i.K2, c.fillRect(y, K, P, 1), P > 4 && (c.fillStyle = i.GOLD.dark, c.fillRect(y + 2, K, P - 4, 1)), Math.abs(f) <= 1 && (c.fillStyle = d.mid, c.fillRect(y + 1, K, P - 2, 1));
        }
        c.fillStyle = i.K0, c.fillRect(R - 3, S - 3, 7, 7), c.fillStyle = i.K2, c.fillRect(R - 2, S - 2, 5, 5), c.fillStyle = i.K3, c.fillRect(R - 1, S - 2, 3, 2);
      });
    else if (r === "dome" || p === "ward_rhombus") {
      const c = S - 10;
      Pe(e, i.K3, (f) => {
        for (let b = 0; b < 21; b++) {
          const K = c + b, y = b < 3 ? 3 - b : b > 13 ? Math.floor((b - 13) * 0.82) : 0, P = Math.max(1, 6 - y), Y = R - P, G = P * 2 + 1;
          f.fillStyle = i.K0, f.fillRect(Y - 1, K, G + 2, 1), f.fillStyle = i.GOLD.mid, f.fillRect(Y, K, G, 1), G > 4 && (f.fillStyle = i.K1, f.fillRect(Y + 2, K, G - 4, 1)), f.fillStyle = i.GOLD.hi, f.fillRect(o > 0 ? Y + G - 2 : Y + 1, K, 1, 1), (b === 2 || Math.abs(b - D) <= 0) && (f.fillStyle = i.K3, f.fillRect(Y + 1, K, Math.max(1, G - 2), 1));
        }
        for (let b = -3; b <= 3; b++) {
          const K = 3 - Math.abs(b);
          f.fillStyle = i.K0, f.fillRect(R - K - 1, S + b, K * 2 + 3, 1), f.fillStyle = Math.abs(b) <= 1 ? i.K3 : i.GOLD.hi, f.fillRect(R - K, S + b, K * 2 + 1, 1);
        }
        f.fillStyle = i.K0, f.fillRect(R - 3, c - 1, 7, 1), f.fillRect(R - 1, c + 21, 3, 1);
      });
    } else {
      const c = S - 9;
      Pe(e, d.hi, (f) => {
        for (let b = 0; b < 19; b++) {
          const K = c + b, y = b > 12 ? Math.floor((b - 12) * 0.85) : b === 0 ? 1 : 0, P = Math.max(1, 6 - y), Y = R - P, G = P * 2 + 1;
          f.fillStyle = i.K0, f.fillRect(Y - 1, K, G + 2, 1), f.fillStyle = i.K2, f.fillRect(Y, K, G, 1), G > 4 && (f.fillStyle = i.K1, f.fillRect(Y + 2, K, G - 4, 1)), f.fillStyle = d.mid, f.fillRect(R, K, 1, 1), (b === 7 || b === 8) && (f.fillStyle = d.hi, f.fillRect(Y + 1, K, G - 2, 1)), (b === 1 || Math.abs(b - D) <= 0) && (f.fillStyle = i.K3, f.fillRect(Y + 1, K, Math.max(1, G - 2), 1));
        }
        f.fillStyle = i.K0, f.fillRect(R - 6, c - 1, 13, 1), f.fillRect(R - 1, c + 19, 3, 1);
      });
    }
    M.cracking && (de(e, R - 5, S - 8, R + 5, S + 8, 4, 2, 31249, i.K0, 2), de(e, R - 5, S - 8, R + 5, S + 8, 4, 2, 31249, i.K3, 1));
  }
  function be(e, r, h, s, o, l, n, i, d, M = !1) {
    var Y;
    const m = Math.round(r), _ = Math.round(h), S = Math.max(7, Math.round(s)), k = Math.max(8, Math.round(o)), T = l > 0 ? Math.max(-S - 4, -Math.round(S * 0.38)) : -S - 4, R = l < 0 ? Math.min(S + 4, Math.round(S * 0.38)) : S + 4, D = n > 0.56 ? (n - 0.56) / 0.44 : 0, p = l * (M ? 3.8 : 2.7), E = l * (M ? -4.5 : -3.3), c = 1 / S, f = 1 / k, b = 1 / (S * 0.76), K = 1 / (k * 0.86), y = d.core || i.K3, P = d.outline || ((Y = i.OUTLINE) == null ? void 0 : Y.ink) || i.K0;
    for (let G = -k - 2; G <= k + 2; G++) {
      const L = G * f;
      if (Math.abs(L) > 1.05) continue;
      const u = L * L, $ = G * K * (G * K), V = _ + G, q = ei[(V % 4 + 4) % 4];
      if (q)
        for (let J = T; J <= R; J++) {
          const j = (J - p) * c, Z = j * j + u;
          if (Z <= 1) {
            const H = (J - E) * b, te = H * H + $;
            if (te >= 0.82) {
              const ne = (q[((m + J) % 4 + 4) % 4] ?? 0) * 0.0625;
              if (D > 0 && ne < D * 1.25) continue;
              Z > 0.84 ? e.fillStyle = M ? y : ne > 0.25 ? d.hi : d.mid : te < 0.96 ? e.fillStyle = ne > 0.42 ? d.dark : P : Z > 0.62 ? e.fillStyle = y : Z > 0.42 ? e.fillStyle = d.hi : e.fillStyle = d.mid, e.fillRect(m + J, V, 1, 1);
            }
          }
        }
    }
  }
  function pe(e, r, h, s, o, l, n, i, d = !1, M = 0.45, m = {}) {
    const _ = a(M, 0, 1);
    if (_ <= 0.01 || _ >= 0.99) return;
    const S = s - r, k = o - h, T = Math.hypot(S, k);
    if (T < 2) return;
    const R = -k / T, D = S / T, p = S / T, E = k / T, c = he(l ^ 37351), f = m.segs || a(Math.round(T / 10), 4, 8), b = (m.amp || a(T * 0.14, 3.5, 9.5)) * (d ? 1.18 : 1), K = [{ x: Math.round(r), y: Math.round(h) }];
    for (let j = 1; j < f; j++) {
      const Z = j / f, H = Math.sin(Z * Math.PI), ne = (j % 2 === 1 ? 1 : -1) * (c() < 0.18 ? -1 : 1) * (0.45 + c() * 0.65) * b * (0.45 + 0.55 * H), oe = (c() - 0.5) * (T / f) * 0.28;
      K.push({
        x: Math.round(r + S * Z + R * ne + p * oe),
        y: Math.round(h + k * Z + D * ne + E * oe)
      });
    }
    K.push({ x: Math.round(s), y: Math.round(o) });
    const y = _ < 0.22 ? le(_ / 0.22) : 1, P = _ > 0.64 ? a((_ - 0.64) / 0.36, 0, 1) : 0, Y = Math.max(1, Math.ceil((K.length - 1) * y)), G = _ >= 0.16 && _ <= 0.58, L = P > 0.45 ? 1 : d && G ? 4 : 3, u = P > 0.35 ? 1 : d && G ? 3 : 2, $ = [], V = m.branches !== void 0 ? m.branches : d ? 3 : 2;
    if (V > 0 && y > 0.45 && P < 0.72)
      for (let j = 0; j < V; j++) {
        const Z = 1 + Math.floor((j + 0.5) / V * Math.max(1, K.length - 2));
        if (Z >= Y || Z >= K.length - 1) continue;
        const H = K[Z];
        if (!H) continue;
        const te = (j + (l & 1)) % 2 === 0 ? 1 : -1, ne = (6 + c() * 8) * (d ? 1.2 : 0.95) * (1 - P * 0.45), oe = {
          x: Math.round(H.x + (p * 0.55 + R * te * 0.85) * (ne * 0.52)),
          y: Math.round(H.y + (E * 0.55 + D * te * 0.85) * (ne * 0.52))
        }, ge = {
          x: Math.round(
            oe.x + (p * 0.82 + R * te * 0.55) * (ne * 0.58) + (c() - 0.5) * 3
          ),
          y: Math.round(
            oe.y + (E * 0.82 + D * te * 0.55) * (ne * 0.58) + (c() - 0.5) * 3
          )
        };
        $.push([H, oe, ge]);
      }
    const q = (j) => P <= 0.15 || (l + j * 13) % 7 / 7 >= P * 0.85;
    for (let j = 0; j < Y; j++) {
      if (!q(j)) continue;
      const Z = K[j], H = K[j + 1];
      !Z || !H || N(e, Z.x, Z.y, H.x, H.y, n.K0, L);
    }
    for (const [j, Z, H] of $)
      N(e, j.x, j.y, Z.x, Z.y, n.K0, 3), N(e, Z.x, Z.y, H.x, H.y, n.K0, 2);
    const J = G ? i.hi : i.mid;
    for (let j = 0; j < Y; j++) {
      if (!q(j)) continue;
      const Z = K[j], H = K[j + 1];
      !Z || !H || N(e, Z.x, Z.y, H.x, H.y, J, u);
    }
    for (const [j, Z, H] of $)
      N(e, j.x, j.y, Z.x, Z.y, i.mid, 1), N(e, Z.x, Z.y, H.x, H.y, i.hi, 1);
    for (let j = 0; j < Y; j++) {
      if (!q(j)) continue;
      const Z = K[j], H = K[j + 1];
      !Z || !H || (P < 0.65 && N(e, Z.x, Z.y, H.x, H.y, n.K3, 1), j > 0 && G && j % 2 === 1 && (e.fillStyle = n.K3, e.fillRect(Z.x, Z.y, 1, 1), d && (e.fillStyle = i.hi, e.fillRect(Z.x - 1, Z.y, 1, 1), e.fillRect(Z.x + 1, Z.y, 1, 1), e.fillRect(Z.x, Z.y - 1, 1, 1), e.fillRect(Z.x, Z.y + 1, 1, 1))));
    }
    if (_ < 0.22) {
      const j = K[Y];
      j && Me(e, j.x, j.y, d ? 4 : 3, n.K3, n.K0);
    } else if (G && !m.noEndSpark) {
      const j = K[K.length - 1];
      j && Me(e, j.x, j.y, d ? 4 : 2, _ < 0.4 ? n.K3 : i.hi, n.K0);
    }
    if (P > 0.15)
      for (let j = 0; j < (d ? 5 : 3); j++) {
        const Z = K[1 + Math.floor(c() * Math.max(1, K.length - 2))];
        if (!Z) continue;
        const H = Z.x + Math.round((c() - 0.5) * 10), te = Z.y + Math.round((c() - 0.5) * 10);
        e.fillStyle = n.K0, e.fillRect(H - 1, te - 1, 3, 3), e.fillStyle = j % 2 === 0 ? n.K3 : i.hi, e.fillRect(H, te, 1, 1);
      }
  }
  function ke(e, r, h, s, o, l, n, i, d, M = "") {
    if (n <= 0 || n >= 1) return;
    const m = M || "tether_flail", _ = a(n / 0.72, 0, 1), S = le(Math.sin(_ * Math.PI * 0.85)), k = Math.round(r + l * 4), T = Math.round(h - 18), R = Math.round(w(k + l * 8, s, S)), D = Math.round(w(T - 14, o - 16, S)), p = Math.round((k + R) * 0.5 - l * 4), E = Math.round(Math.min(T, D) - 18 * (1 - S * 0.35));
    if (n < 0.78)
      for (let f = 1; f <= 4; f++) {
        const b = a(S - f * 0.08, 0, 1), K = Math.round(w(k + l * 8, s, b)), y = Math.round(w(T - 14, o - 16, b) - Math.sin(b * Math.PI) * 8), P = Math.max(1, 3 - Math.floor(f * 0.6));
        e.fillStyle = f === 1 ? d.hi : d.mid, e.fillRect(K - P, y - P, P * 2 + 1, P * 2 + 1);
      }
    const c = 10;
    for (let f = 0; f < c; f++) {
      const b = f / c, K = 1 - b, y = Math.round(K * K * k + 2 * K * b * p + b * b * R), P = Math.round(K * K * T + 2 * K * b * E + b * b * D), Y = f % 2 === 0, G = Y ? 4 : 2, L = Y ? 2 : 4;
      e.fillStyle = i.K0, e.fillRect(y - (G >> 1) - 1, P - (L >> 1) - 1, G + 2, L + 2), e.fillStyle = f > 6 ? d.hi : i.K2, e.fillRect(y - (G >> 1), P - (L >> 1), G, L), e.fillStyle = i.K0, e.fillRect(y, P, 1, 1);
    }
    if (m === "tether_kusarigama") {
      N(e, R - l * 2, D + 4, R + l * 2, D - 5, i.K0, 3), N(
        e,
        R - l * 2,
        D + 4,
        R + l * 2,
        D - 5,
        i.GOLD.dark,
        1
      );
      const f = R + l * 2, b = D - 5;
      N(e, f, b, f - l * 7, b - 2, i.K0, 4), N(e, f - l * 7, b - 2, f - l * 9, b + 3, i.K0, 3), N(e, f, b, f - l * 7, b - 2, i.K3, 2), N(e, f - l * 7, b - 2, f - l * 9, b + 3, d.hi, 1);
    } else if (m === "tether_net") {
      const f = Math.round(5 + S * 7);
      for (let K = -f; K <= f; K += 4)
        Q(e, R - f, D + K, R + f, D + K, i.K0, 2), Q(e, R + K, D - f, R + K, D + f, i.K0, 2), Q(e, R - f, D + K, R + f, D + K, i.K2, 1), Q(e, R + K, D - f, R + K, D + f, i.K3, 1);
      const b = [
        [-f, -f],
        [f, -f],
        [-f, f],
        [f, f]
      ];
      for (const [K, y] of b)
        e.fillStyle = i.K0, e.fillRect(R + K - 2, D + y - 2, 5, 5), e.fillStyle = i.GOLD.hi, e.fillRect(R + K - 1, D + y - 1, 3, 3);
    } else
      e.fillStyle = i.K0, e.fillRect(R - 4, D - 3, 9, 7), e.fillRect(R - 3, D - 4, 7, 9), e.fillStyle = i.K2, e.fillRect(R - 3, D - 2, 7, 5), e.fillRect(R - 2, D - 3, 5, 7), e.fillStyle = i.K3, e.fillRect(R - 2, D - 3, 3, 2), e.fillStyle = d.hi, e.fillRect(R - 4, D - 4, 2, 2), e.fillRect(R + 3, D - 4, 2, 2), e.fillRect(R - 4, D + 3, 2, 2), e.fillRect(R + 3, D + 3, 2, 2);
    S > 0.72 && Me(e, R, D, 4, i.K3, i.K0);
  }
  function Re(e, r, h, s, o, l, n, i, d, M = "") {
    if (n <= 0 || n >= 0.98) return;
    const m = M || "thrown_grenade", _ = Math.round(r + l * 6), S = Math.round(h - 22), k = Math.round(s), T = Math.round(o - 8), R = 26, D = (E) => ({
      x: Math.round(w(_, k, E)),
      y: Math.round(w(S, T, E) - Math.sin(E * Math.PI) * R)
    });
    for (let E = 6; E >= 1; E--) {
      const c = Math.max(0, n - E * 0.045), f = D(c), b = Math.max(1, 3 - Math.floor(E * 0.45));
      e.fillStyle = i.K0, e.fillRect(f.x - b - 1, f.y - b - 1, b * 2 + 2, b * 2 + 2), e.fillStyle = E <= 2 ? m === "thrown_flask" ? i.GREEN.hi : m === "thrown_molotov" ? i.GOLD.hi : d.hi : E <= 4 ? d.mid : i.K2, e.fillRect(f.x - b, f.y - b, b * 2, b * 2);
    }
    const p = D(n);
    if (m === "thrown_molotov") {
      e.fillStyle = i.K0, e.fillRect(p.x - 3, p.y - 2, 7, 8), e.fillRect(p.x - 2, p.y - 6, 5, 5), e.fillStyle = i.GOLD.dark, e.fillRect(p.x - 2, p.y - 1, 5, 6), e.fillStyle = i.RED.mid, e.fillRect(p.x - 2, p.y + 1, 5, 4), e.fillStyle = i.K3, e.fillRect(p.x - 1, p.y - 5, 3, 4);
      const E = p.y - 8 - Math.floor(n * 18) % 2;
      e.fillStyle = i.K0, e.fillRect(p.x - 2, E - 1, 5, 4), e.fillStyle = i.RED.mid, e.fillRect(p.x - 1, E, 3, 2), e.fillStyle = i.GOLD.hi, e.fillRect(p.x, E, 1, 2);
    } else if (m === "thrown_flask")
      e.fillStyle = i.K0, e.fillRect(p.x - 4, p.y - 2, 9, 7), e.fillRect(p.x - 3, p.y - 3, 7, 9), e.fillRect(p.x - 2, p.y - 6, 5, 4), e.fillStyle = i.GREEN.dark, e.fillRect(p.x - 3, p.y - 1, 7, 5), e.fillStyle = i.GREEN.mid, e.fillRect(p.x - 2, p.y, 5, 4), e.fillStyle = i.GREEN.hi, e.fillRect(p.x - 2, p.y - 1, 2, 3), e.fillStyle = i.GOLD.mid, e.fillRect(p.x - 1, p.y - 5, 3, 2), e.fillStyle = i.K3, e.fillRect(p.x - 2, p.y - 1, 1, 1);
    else {
      e.fillStyle = i.K0, e.fillRect(p.x - 4, p.y - 3, 9, 7), e.fillRect(p.x - 3, p.y - 4, 7, 9), e.fillStyle = i.K1, e.fillRect(p.x - 3, p.y - 2, 7, 5), e.fillRect(p.x - 2, p.y - 3, 5, 7), e.fillStyle = d.mid, e.fillRect(p.x - 2, p.y - 1, 5, 3), e.fillStyle = i.K3, e.fillRect(p.x - 2, p.y - 3, 3, 1);
      const E = p.y - 5 - Math.floor(n * 18) % 2;
      e.fillStyle = i.GOLD.hi, e.fillRect(p.x, E, 2, 2);
    }
  }
  function Ie(e, r, h, s, o, l, n, i, d, M = !1, m = "") {
    if (o <= 0.01 || o >= 0.78) return;
    const _ = le(a(o / 0.54, 0, 1)), S = n === "blade_axe", k = n === "blade_saber", T = m === "sword_greatsword", R = m === "axe_scythe", D = m === "saber_katana", p = m === "saber_tangdao", E = Math.round(r - s * Math.round((S || T ? 17 : 13) * l)), c = Math.round(h + Math.round((S ? 2 : 1) * l)), b = Math.round((R ? 27 : S ? 25 : T ? 28 : D || p ? 24 : k ? 21 : 23) * l), K = s > 0 ? -Math.PI * 0.8 : -Math.PI * 0.2, y = s > 0 ? Math.PI * 0.26 : Math.PI * 0.74, P = w(K, y, _), Y = Math.cos(P), G = Math.sin(P), L = -G * s, u = Y * s, $ = Math.round(E + Y * Math.round(3 * l)), V = Math.round(c + G * Math.round(3 * l)), q = Math.round(E + Y * b), J = Math.round(c + G * b);
    if (S) {
      const Te = m || "axe_crescent";
      N(e, $, V, q, J, i.K0, 3), N(
        e,
        $,
        V,
        q,
        J,
        Te === "axe_scythe" ? i.K2 : i.GOLD.dark,
        1
      );
      const De = Math.round(E + Y * (b - 4)), $e = Math.round(c + G * (b - 4));
      if (Te === "axe_scythe") {
        const Ne = Math.round(De + L * 7 - Y * 1), Ge = Math.round($e + u * 7 - G * 1), Ye = Math.round(De + L * 12 - Y * 6), xe = Math.round($e + u * 12 - G * 6);
        N(e, De, $e, Ne, Ge, i.K0, 5), N(e, Ne, Ge, Ye, xe, i.K0, 3), N(e, De, $e, Ne, Ge, i.K2, 3), N(e, Ne, Ge, Ye, xe, i.K2, 1), N(
          e,
          Math.round(De - Y),
          Math.round($e - G),
          Math.round(Ne - Y),
          Math.round(Ge - G),
          i.K3,
          1
        ), N(
          e,
          Math.round(Ne - Y),
          Math.round(Ge - G),
          Ye,
          xe,
          d.hi,
          1
        ), e.fillStyle = i.K0, e.fillRect(q - 1, J - 1, 3, 3), e.fillStyle = i.GOLD.hi, e.fillRect(q, J, 1, 1);
        return;
      }
      if (Te === "axe_double") {
        for (const Ne of [-1, 1]) {
          for (let Ge = -4; Ge <= 4; Ge++) {
            const Ye = (Math.abs(Ge) >= 3 ? 7 : 5) + (M ? 1 : 0), xe = Math.abs(Ge) >= 3 ? 2 : 0, et = Math.round(De + Y * (Ge * 0.72) + L * xe * Ne), it = Math.round($e + G * (Ge * 0.72) + u * xe * Ne), ve = Math.round(De + Y * (Ge * 0.96) + L * Ye * Ne), rt = Math.round($e + G * (Ge * 0.96) + u * Ye * Ne);
            N(e, et, it, ve, rt, i.K0, 3);
          }
          for (let Ge = -4; Ge <= 4; Ge++) {
            const Ye = (Math.abs(Ge) >= 3 ? 6 : 4) + (M ? 1 : 0), xe = Math.abs(Ge) >= 3 ? 2 : 0, et = Math.round(De + Y * (Ge * 0.72) + L * xe * Ne), it = Math.round($e + G * (Ge * 0.72) + u * xe * Ne), ve = Math.round(De + Y * (Ge * 0.96) + L * Ye * Ne), rt = Math.round($e + G * (Ge * 0.96) + u * Ye * Ne);
            N(e, et, it, ve, rt, i.K2, 1), e.fillStyle = Math.abs(Ge) <= 2 ? i.K3 : d.hi, e.fillRect(ve, rt, 1, 1);
          }
        }
        e.fillStyle = i.GOLD.hi, e.fillRect(De, $e, 2, 2);
        return;
      }
      N(e, De, $e, Math.round(De - L * 4), Math.round($e - u * 4), i.K0, 3), N(e, De, $e, Math.round(De - L * 4), Math.round($e - u * 4), i.K3, 1);
      for (let Ne = -4; Ne <= 4; Ne++) {
        const Ge = (Math.abs(Ne) >= 3 ? 8 : 6) + (M ? 1 : 0), Ye = Math.abs(Ne) >= 3 ? 2 : 0, xe = Math.round(De + Y * (Ne * 0.7) + L * Ye), et = Math.round($e + G * (Ne * 0.7) + u * Ye), it = Math.round(De + Y * (Ne * 0.95) + L * Ge), ve = Math.round($e + G * (Ne * 0.95) + u * Ge);
        N(e, xe, et, it, ve, i.K0, 3);
      }
      for (let Ne = -4; Ne <= 4; Ne++) {
        const Ge = (Math.abs(Ne) >= 3 ? 7 : 5) + (M ? 1 : 0), Ye = Math.abs(Ne) >= 3 ? 2 : 0, xe = Math.round(De + Y * (Ne * 0.7) + L * Ye), et = Math.round($e + G * (Ne * 0.7) + u * Ye), it = Math.round(De + Y * (Ne * 0.95) + L * Ge), ve = Math.round($e + G * (Ne * 0.95) + u * Ge);
        N(e, xe, et, it, ve, i.K2, 1), e.fillStyle = Math.abs(Ne) <= 2 ? i.K3 : d.hi, e.fillRect(it, ve, 1, 1), e.fillRect(Math.round(it + L * 0.6), Math.round(ve + u * 0.6), 1, 1);
      }
      return;
    }
    if (k) {
      const Te = m || "saber_scimitar";
      if (Te === "saber_tangdao") {
        const et = Math.round($ - Y * 5), it = Math.round(V - G * 5);
        N(e, et, it, $, V, i.K0, 3), N(e, et, it, $, V, i.RED.dark, 1), N(e, $, V, q, J, i.K0, 4), N(e, $, V, q, J, i.K2, 2), N(
          e,
          Math.round($ + L * 0.9),
          Math.round(V + u * 0.9),
          q,
          J,
          i.K3,
          1
        );
        const ve = Math.round($ - L * 2), rt = Math.round(V - u * 2), Lt = Math.round($ + L * 2), Dt = Math.round(V + u * 2);
        N(e, ve, rt, Lt, Dt, i.K0, 3), N(e, ve, rt, Lt, Dt, i.GOLD.hi, 1);
        const $t = Math.round($ + Y * 2), Mt = Math.round(V + G * 2);
        e.fillStyle = i.GOLD.mid, e.fillRect($t - 1, Mt - 1, 2, 2);
        return;
      }
      if (Te === "saber_katana") {
        const et = Math.round($ - Y * 6), it = Math.round(V - G * 6);
        N(e, et, it, $, V, i.K0, 3), N(e, et, it, $, V, i.K1, 1), e.fillStyle = i.K3, e.fillRect(
          Math.round((et + $) * 0.5),
          Math.round((it + V) * 0.5),
          1,
          1
        );
        const ve = Math.round(($ + q) * 0.5 + L * 1.5), rt = Math.round((V + J) * 0.5 + u * 1.5);
        N(e, $, V, ve, rt, i.K0, 3), N(e, ve, rt, q, J, i.K0, 3), N(e, $, V, ve, rt, i.K2, 1), N(
          e,
          Math.round($ + L * 0.8),
          Math.round(V + u * 0.8),
          Math.round(ve + L * 0.8),
          Math.round(rt + u * 0.8),
          i.K3,
          1
        ), N(e, ve, rt, q, J, i.K3, 1), e.fillStyle = i.K0, e.fillRect($ - 2, V - 2, 5, 5), e.fillStyle = i.GOLD.hi, e.fillRect($ - 1, V - 1, 3, 3), e.fillStyle = i.GOLD.dark, e.fillRect($, V, 1, 1);
        return;
      }
      const De = Math.round(($ + q) * 0.5 + L * 3.4), $e = Math.round((V + J) * 0.5 + u * 3.4);
      N(e, $, V, De, $e, i.K0, 4), N(e, De, $e, q, J, i.K0, 4), N(e, $, V, De, $e, i.K2, 2), N(e, De, $e, q, J, i.K2, 2), N(
        e,
        Math.round($ + L),
        Math.round(V + u),
        Math.round(De + L),
        Math.round($e + u),
        i.K3,
        1
      ), N(e, Math.round(De + L), Math.round($e + u), q, J, i.K3, 1);
      const Ne = Math.round($ - L * 3), Ge = Math.round(V - u * 3), Ye = Math.round($ + L * 3), xe = Math.round(V + u * 3);
      N(e, Ne, Ge, Ye, xe, i.K0, 3), N(e, Ne, Ge, Ye, xe, i.GOLD.hi, 1);
      return;
    }
    const j = m || "sword_knight", Z = j === "sword_greatsword" ? 6 : j === "sword_broadsword" || M ? 5 : 4, H = j === "sword_greatsword" ? 4 : j === "sword_broadsword" || M ? 3 : 2, te = j === "sword_broadsword" ? 0.8 : j === "sword_greatsword" ? 0.76 : 0.68, ne = Math.round(w($, q, te)), oe = Math.round(w(V, J, te));
    N(e, $, V, ne, oe, i.K0, Z), N(e, ne, oe, q, J, i.K0, 3), N(e, $, V, ne, oe, i.K2, H), j === "sword_greatsword" ? (N(
      e,
      Math.round($ + L),
      Math.round(V + u),
      Math.round(ne + L),
      Math.round(oe + u),
      i.K3,
      1
    ), N(
      e,
      Math.round($ - L),
      Math.round(V - u),
      Math.round(ne - L),
      Math.round(oe - u),
      i.K3,
      1
    ), N(e, $, V, ne, oe, i.K1, 1)) : N(e, $, V, q, J, i.K3, 1);
    const ge = j === "sword_greatsword" ? 7 : j === "sword_broadsword" ? 5 : M ? 6 : 4, me = Math.round($ - L * ge), Oe = Math.round(V - u * ge), ze = Math.round($ + L * ge), Ze = Math.round(V + u * ge);
    N(e, me, Oe, ze, Ze, i.K0, 3), N(
      e,
      me,
      Oe,
      ze,
      Ze,
      j === "sword_broadsword" ? i.K3 : i.GOLD.hi,
      1
    );
    const je = j === "sword_greatsword" ? 6 : 3, Je = Math.round($ - Y * je), qe = Math.round(V - G * je);
    j === "sword_greatsword" && (N(e, Je, qe, $, V, i.K0, 3), N(e, Je, qe, $, V, i.GOLD.dark, 1)), e.fillStyle = i.K0, e.fillRect(Je - 1, qe - 1, 3, 3), e.fillStyle = i.GOLD.mid, e.fillRect(Je, qe, 1, 1);
  }
  function Ee(e, r, h, s, o, l, n, i, d = 1, M = !1, m = !1, _ = "") {
    const S = _ || "hammer_maul", k = a(o / 0.56, 0, 1), T = le(k), R = Math.round(r - s * (M ? 16 : 22) * l), D = Math.round(h - (M ? 26 : m ? 8 : 14) * l), p = Math.round((M ? 28 : 25) * l), E = m ? s > 0 ? Math.PI * 0.32 : Math.PI * 0.68 : s > 0 ? -Math.PI * (M ? 0.96 : 0.86) : -Math.PI * (M ? 0.04 : 0.14), c = m ? s > 0 ? -Math.PI * 0.22 : Math.PI * 1.22 : s > 0 ? 0.14 : Math.PI - 0.14, f = w(E, c, T), b = Math.round(R + Math.cos(f) * p), K = Math.round(D + Math.sin(f) * p);
    if (o < 0.72) {
      const y = o > 0.44 ? 1 - (o - 0.44) / 0.28 : 1, P = 12;
      for (let Y = 0; Y <= P; Y++) {
        const G = Y / P, L = w(E, f, G), u = Math.round(R + Math.cos(L) * p), $ = Math.round(D + Math.sin(L) * p), V = Math.max(1, Math.round((1.5 + G * 4.2) * l * y));
        e.fillStyle = n.K0, e.fillRect(u - V - 1, $ - V - 1, V * 2 + 2, V * 2 + 2), e.fillStyle = G > 0.72 ? n.K3 : G > 0.38 ? i.hi : i.mid, e.fillRect(u - V, $ - V, V * 2, V * 2);
      }
    }
    if (o < 0.8) {
      const y = Math.cos(f), P = Math.sin(f), Y = Math.abs(y) >= Math.abs(P) * 0.85;
      Pe(e, S === "hammer_holy" ? n.GOLD.hi : i.hi, (G) => {
        if (N(G, R, D, b, K, n.K0, 3), N(
          G,
          R,
          D,
          b,
          K,
          S === "hammer_holy" ? n.GOLD.mid : n.GOLD.dark,
          1
        ), G.fillStyle = n.K0, G.fillRect(R - 2, D - 2, 5, 5), G.fillStyle = n.GOLD.hi, G.fillRect(R - 1, D - 1, 3, 3), S === "hammer_mace") {
          const L = Math.max(4, Math.round(4.8 * l));
          G.fillStyle = n.K0, G.fillRect(b - L - 1, K - L + 1, L * 2 + 3, L * 2 - 1), G.fillRect(b - L + 1, K - L - 1, L * 2 - 1, L * 2 + 3), G.fillStyle = n.K1, G.fillRect(b - L, K - L + 1, L * 2 + 1, L * 2 - 1), G.fillStyle = n.K2, G.fillRect(b - L + 1, K - L, L * 2 - 1, L), G.fillStyle = n.K3, G.fillRect(b - 1, K - L + 1, 3, 2);
          const u = L + 2, $ = [
            [0, -u],
            [0, u],
            [-u, 0],
            [u, 0],
            [-L, -L],
            [L, -L],
            [-L, L],
            [L, L]
          ];
          for (const [V, q] of $)
            G.fillStyle = n.K0, G.fillRect(b + V - 1, K + q - 1, 3, 3), G.fillStyle = V === 0 || q === 0 ? n.K3 : i.hi, G.fillRect(b + V, K + q, 1, 1);
        } else if (S === "hammer_holy") {
          const L = Math.round(Y ? 5.2 * l : 7.2 * l), u = Math.round(Y ? 7.2 * l : 5.2 * l);
          G.fillStyle = n.K0, G.fillRect(b - L - 1, K - u, L * 2 + 3, u * 2 + 1), G.fillRect(b - L, K - u - 1, L * 2 + 1, u * 2 + 3), G.fillStyle = n.GOLD.dark, G.fillRect(b - L, K - u, L * 2 + 1, u * 2 + 1), G.fillStyle = n.GOLD.mid, G.fillRect(b - L + 1, K - u + 1, L * 2 - 1, u * 2 - 1), G.fillStyle = n.GOLD.hi, G.fillRect(b - L + 1, K - u, L * 2 - 1, 2), G.fillStyle = n.K3, G.fillRect(b - 1, K - Math.min(4, u - 1), 3, Math.min(9, u * 2 - 1)), G.fillRect(b - Math.min(4, L - 1), K - 1, Math.min(9, L * 2 - 1), 3);
        } else {
          const L = Math.round(Y ? 4.5 * l : 6.5 * l), u = Math.round(Y ? 6.5 * l : 4.5 * l);
          G.fillStyle = n.K0, G.fillRect(b - L - 1, K - u, L * 2 + 3, u * 2 + 1), G.fillRect(b - L, K - u - 1, L * 2 + 1, u * 2 + 3), G.fillStyle = n.K1, G.fillRect(b - L, K - u, L * 2 + 1, u * 2 + 1), G.fillStyle = n.K2, G.fillRect(b - L + 1, K - u + 1, L * 2 - 1, u), Y ? (G.fillStyle = n.K3, G.fillRect(b - L + 1, K - u, L * 2 - 1, 1), G.fillRect(b - L + 1, K + u, L * 2 - 1, 1), G.fillStyle = n.GOLD.mid, G.fillRect(b - L, K - 1, L * 2 + 1, 3), G.fillStyle = i.hi, G.fillRect(b - L + 1, K, L * 2 - 1, 1)) : (G.fillStyle = n.K3, G.fillRect(b - L, K - u + 1, 1, u * 2 - 1), G.fillRect(b + L, K - u + 1, 1, u * 2 - 1), G.fillStyle = n.GOLD.mid, G.fillRect(b - 1, K - u, 3, u * 2 + 1), G.fillStyle = i.hi, G.fillRect(b, K - u + 1, 1, u * 2 - 1));
        }
      });
    }
    if (o > 0.26) {
      const y = a((o - 0.26) / 0.74, 0, 1);
      _e(
        e,
        r,
        h - 2,
        Math.round((24 + d * 5) * l),
        Math.round(6 * l),
        y,
        n,
        i
      ), y < 0.45 && Me(
        e,
        r,
        h - 8,
        Math.round((6 + d) * l),
        n.K3,
        n.K0
      );
    }
  }
  function Be(e, r, h, s, o, l, n, i, d, M, m = !1) {
    if (o <= 0 || o >= 1) return;
    const _ = a(o / 0.44, 0, 1), S = A(_), k = Math.round(r - s * 8), T = -10, R = Math.round(r), D = Math.round(h - 6), p = Math.round(w(k, R, S)), E = Math.round(w(T, D, S));
    if (n === "voltaic_arc") {
      const c = i + Math.floor(o * 10) * 23 >>> 0;
      pe(
        e,
        r + s * 2,
        0,
        r,
        h - 2,
        c,
        d,
        M,
        !0,
        o,
        {
          segs: 6,
          amp: 6,
          branches: 3
        }
      ), o > 0.22 && o < 0.85 && _e(
        e,
        r,
        h - 2,
        Math.round(24 * l),
        6,
        a((o - 0.22) / 0.63, 0, 1),
        d,
        M
      );
      return;
    }
    if (n === "holy_light" || n === "shadow_void") {
      const c = Math.min(
        Math.round((m ? 26 : 22) * l),
        Math.max(12, Math.round(h - 6))
      ), f = Math.round(
        w(Math.min(6, h - 12), h - 2, le(a(o / 0.36, 0, 1)))
      ), b = Math.max(4, f - c);
      if ((o > 0.68 ? 1 - (o - 0.68) / 0.32 : 1) > 0.15 && (e.fillStyle = d.K0, e.fillRect(R - 4, b + 4, 9, c - 7), e.fillRect(R - 3, f - 4, 7, 3), e.fillRect(R - 2, f - 1, 5, 2), e.fillStyle = M.mid, e.fillRect(R - 3, b + 5, 7, c - 9), e.fillStyle = M.hi, e.fillRect(R - 2, b + 5, 5, c - 8), e.fillStyle = d.K3, e.fillRect(R - 1, b + 5, 2, c - 4), e.fillStyle = d.K0, e.fillRect(R - 8, b + 2, 17, 5), e.fillRect(R - 2, b - 4, 5, 7), e.fillStyle = n === "holy_light" ? d.GOLD.mid : M.dark, e.fillRect(R - 7, b + 3, 15, 3), e.fillStyle = d.K3, e.fillRect(R - 6, b + 3, 13, 1), e.fillRect(R - 1, b - 3, 2, 5)), o >= 0.28) {
        const y = a((o - 0.28) / 0.72, 0, 1);
        _e(e, R, h - 2, Math.round(24 * l), 6, y, d, M), y < 0.45 && Me(e, R, h - 5, Math.round(6 * l), d.K3, d.K0);
      }
      return;
    }
    if (n === "cryo_shard") {
      const c = Math.round(w(4, h - 1, le(a(o / 0.4, 0, 1)))), f = Math.round(20 * l), b = Math.round(5 * l);
      if (o < 0.78)
        for (let K = 0; K < f; K++) {
          const y = Math.max(0, Math.round(K / f * b)), P = c - K;
          e.fillStyle = d.K0, e.fillRect(R - y - 1, P, y * 2 + 3, 1), e.fillStyle = M.mid, e.fillRect(R - y, P, y * 2 + 1, 1), y > 0 && (e.fillStyle = M.hi, e.fillRect(R - y, P, y, 1)), e.fillStyle = d.K3, e.fillRect(R - Math.floor(y * 0.5), P, 1, 1);
        }
      if (o >= 0.34) {
        const K = a((o - 0.34) / 0.66, 0, 1);
        _e(e, R, h - 2, Math.round(22 * l), 5, K, d, d.CYAN);
      }
      return;
    }
    if (o < 0.5) {
      const c = Math.round(w(5, 14, S) * l);
      e.fillStyle = d.K0, e.fillRect(R - c, h - 2, c * 2, 3);
    }
    if (n === "caustic_mist") {
      o < 0.48 && (e.fillStyle = d.K0, e.fillRect(p - 4, E - 6, 9, 10), e.fillRect(p - 2, E - 9, 5, 4), e.fillStyle = d.GREEN.dark, e.fillRect(p - 3, E - 5, 7, 8), e.fillStyle = d.GREEN.mid, e.fillRect(p - 2, E - 3, 5, 6), e.fillStyle = d.GREEN.hi, e.fillRect(p - 2, E - 4, 2, 5), e.fillStyle = d.GOLD.mid, e.fillRect(p - 1, E - 8, 3, 2), e.fillStyle = d.K3, e.fillRect(p - 2, E - 3, 1, 2)), o >= 0.38 && re(
        e,
        R,
        h,
        a((o - 0.38) / 0.62, 0, 1),
        l * 1.1,
        i ^ 1105,
        d
      );
      return;
    }
    if (n === "thermal_flame" || n === "thermal_smoke") {
      if (o < 0.52) {
        e.fillStyle = d.K0, e.fillRect(p - 5, E - 10, 11, 5), e.fillStyle = d.RED.mid, e.fillRect(p - 4, E - 9, 3, 3), e.fillRect(p + 2, E - 9, 3, 3);
        const c = Math.max(5, Math.round((m ? 7 : 6) * l));
        e.fillStyle = d.K0, e.fillRect(p - c - 1, E - c + 2, c * 2 + 3, c * 2 - 3), e.fillRect(p - c + 2, E - c - 1, c * 2 - 3, c * 2 + 3), e.fillStyle = d.K1, e.fillRect(p - c, E - c + 2, c * 2 + 1, c * 2 - 3), e.fillRect(p - c + 2, E - c, c * 2 - 3, c * 2 + 1), e.fillStyle = d.RED.mid, e.fillRect(p - c + 2, E - 1, c * 2 - 3, 2), e.fillRect(p - 1, E - c + 2, 2, c * 2 - 3), e.fillStyle = d.GOLD.hi, e.fillRect(p - 2, E - 2, 5, 5), e.fillStyle = d.K3, e.fillRect(p - 1, E + c - 3, 3, 2);
      }
    } else if (o < 0.56) {
      const c = Math.round((m ? 9 : 8) * l), f = Math.round(5 * l);
      e.fillStyle = d.K0, e.fillRect(p - 2, E - f - 13, 5, 14), e.fillStyle = d.GOLD.dark, e.fillRect(p - 1, E - f - 12, 3, 12), e.fillStyle = d.GOLD.hi, e.fillRect(p - 1, E - f - 12, 1, 12), e.fillStyle = d.K0, e.fillRect(p - c - 1, E - f, c * 2 + 3, f * 2 + 1), e.fillRect(p - c, E - f - 1, c * 2 + 1, f * 2 + 3), e.fillStyle = d.K1, e.fillRect(p - c, E - f, c * 2 + 1, f * 2 + 1), e.fillStyle = d.K2, e.fillRect(p - c + 1, E - f, c * 2 - 1, f), e.fillStyle = d.K3, e.fillRect(p - c + 1, E - f, c * 2 - 1, 1), e.fillStyle = M.hi, e.fillRect(p - 2, E - f + 1, 5, f * 2 - 1), e.fillStyle = d.K3, e.fillRect(p - c + 2, E + f - 1, c * 2 - 3, 1);
    }
    if (o >= 0.38) {
      const c = a((o - 0.38) / 0.62, 0, 1);
      _e(e, R, h - 2, Math.round(25 * l), 6, c, d, M), c < 0.42 && Me(e, R, h - 6, Math.round(6 * l), d.K3, d.K0);
    }
  }
  function Ae(e, r, h, s, o, l, n, i, d, M, m, _, S = 3, k = "") {
    if (n <= 0 || n >= 1) return;
    const T = k || "spell_crescent", R = a(S, 3, 4), D = Math.round(r + l * 11), p = Math.round(h - 4), E = Math.round(s), c = Math.round(o - 2), f = a((Math.min(p, c) - 4) / 22, 0.45, 1), b = e && e.canvas && e.canvas.height ? e.canvas.height : 56;
    n < 0.48 && se(e, D - l * 2, p, l, n / 0.48, m, _);
    const K = [
      {
        syOff: Math.round(-9 * f),
        eyOff: Math.round(-6 * f),
        arc: Math.round(15 * f),
        d: 0
      },
      {
        syOff: Math.round(6 * f),
        eyOff: Math.round(4 * f),
        arc: Math.round(-10 * f),
        d: 0.09
      },
      { syOff: -2, eyOff: 0, arc: Math.round(5 * f), d: 0.17 },
      { syOff: Math.round(-11 * f), eyOff: 2, arc: Math.round(19 * f), d: 0.25 }
    ];
    for (let y = 0; y < R; y++) {
      const P = K[y];
      if (!P) continue;
      const Y = a((n - P.d) / 0.58, 0, 1);
      if (Y <= 0 || Y >= 1) continue;
      const G = a(Y / 0.72, 0, 1), L = (u) => {
        const $ = v(u);
        return {
          x: Math.round(w(D, E, $)),
          y: a(
            Math.round(w(p + P.syOff, c + P.eyOff, $) - Math.sin(u * Math.PI) * P.arc),
            3,
            b - 4
          )
        };
      };
      for (let u = 5; u >= 1; u--) {
        const $ = a(G - u * 0.06, 0, 1);
        if ($ <= 0.02) continue;
        const V = L($);
        e.fillStyle = u <= 2 ? m.K3 : u <= 4 ? _.hi : _.dark, e.fillRect(V.x, V.y, u <= 2 ? 2 : 1, 1);
      }
      if (G < 0.96) {
        const u = L(G), $ = L(Math.max(0, G - 0.08)), V = u.x - $.x, q = u.y - $.y, J = Math.hypot(V, q) || 1, j = V / J, Z = q / J, H = -Z, te = j;
        if (d === "caustic_mist")
          fe(e, u.x, u.y, 3, m, m.GREEN);
        else if (T === "spell_star")
          Se(e, u.x, u.y, 3, m, _.hi, _.mid, m.K3), Me(e, u.x, u.y, 4, m.K3, m.K0);
        else if (T === "spell_icicle") {
          const ne = Math.round(u.x - j * 6), oe = Math.round(u.y - Z * 6), ge = Math.round(u.x + j * 5), me = Math.round(u.y + Z * 5);
          N(e, ne, oe, ge, me, m.K0, 5), N(e, ne, oe, ge, me, _.mid, 3), N(
            e,
            Math.round(ne + H),
            Math.round(oe + te),
            ge,
            me,
            _.hi,
            1
          ), N(e, u.x, u.y, ge, me, m.K3, 1);
        } else {
          const ne = Math.round(u.x + j * 4), oe = Math.round(u.y + Z * 4), ge = Math.round(u.x - j * 4 + H * 4), me = Math.round(u.y - Z * 4 + te * 4), Oe = Math.round(u.x - j * 4 - H * 4), ze = Math.round(u.y - Z * 4 - te * 4);
          N(e, ge, me, ne, oe, m.K0, 4), N(e, Oe, ze, ne, oe, m.K0, 4), N(e, ge, me, ne, oe, _.mid, 2), N(e, Oe, ze, ne, oe, _.mid, 2), N(
            e,
            Math.round((ge + ne) * 0.5),
            Math.round((me + oe) * 0.5),
            ne,
            oe,
            m.K3,
            1
          ), N(
            e,
            Math.round((Oe + ne) * 0.5),
            Math.round((ze + oe) * 0.5),
            ne,
            oe,
            m.K3,
            1
          ), e.fillStyle = m.K3, e.fillRect(ne, oe, 2, 2);
        }
      } else {
        const u = a((Y - 0.72) / 0.28, 0, 1);
        Me(
          e,
          E,
          c + P.eyOff,
          Math.max(2, Math.round((4 - u * 2) * i)),
          m.K3,
          m.K0
        );
      }
    }
  }
  function Xe(e, r, h, s, o, l, n, i) {
    var _, S;
    if (s < 3) return;
    const d = ((_ = n.ELEM_RAMPS) == null ? void 0 : _.ice) ?? {
      core: n.K3,
      hi: i.hi,
      mid: i.mid,
      dark: i.dark,
      outline: n.K0
    }, M = d.outline || ((S = n.OUTLINE) == null ? void 0 : S.cool) || n.K0, m = (k, T, R, D, p) => {
      if (R < 3) return;
      for (let f = 0; f < R; f++) {
        const b = f / R, K = Math.max(0, Math.round(D * (1 - b))), y = Math.round(k + p * b), P = Math.round(T - f);
        e.fillStyle = M, e.fillRect(y - K - 1, P, 1, 1), e.fillRect(y + K + 1, P, 1, 1);
        for (let Y = -K; Y <= K; Y++)
          e.fillStyle = Y === -K && f > 2 && f < R - 2 ? d.core : Y < 0 ? d.hi : Y === 0 ? d.mid : d.dark, e.fillRect(y + Y, P, 1, 1);
      }
      const E = Math.round(k + p), c = Math.round(T - R);
      e.fillStyle = M, e.fillRect(E - 1, c - 1, 3, 2), e.fillStyle = d.core, e.fillRect(E, c, 1, 1);
    };
    z(e, Math.round(r - 10), Math.round(h - 2), 20, 3, 9, d.dark), m(r - 6, h, Math.round(s * 0.62), Math.max(2, o - 1), -3), m(r + 6, h, Math.round(s * 0.56), Math.max(2, o - 1), 4), m(r, h, s, o, l), s >= 10 && Me(
      e,
      Math.round(r + l * 0.7),
      Math.round(h - s * 0.72),
      2,
      d.core,
      M
    );
  }
  function I(e, r) {
    const h = String(e || "#181425").replace("#", ""), s = parseInt(h.slice(0, 2), 16) || 24, o = parseInt(h.slice(2, 4), 16) || 20, l = parseInt(h.slice(4, 6), 16) || 37;
    return `rgba(${s},${o},${l},${a(r, 0, 1).toFixed(3)})`;
  }
  function U(e, r, h, s, o, l, n, i) {
    var k, T, R, D, p;
    const d = nn(o == null ? void 0 : o.atmo), M = (k = n.DIORAMA) != null && k.atmo ? n.DIORAMA.atmo[d] || n.DIORAMA.atmo.night : null, m = (M == null ? void 0 : M.haze) || n.K2, _ = 0.78 + 0.22 * Math.sin(l * 2.1);
    e.save(), e.fillStyle = I(m, 0.11 * _), e.fillRect(0, Math.max(2, s - 4), r, 4), e.fillStyle = I(m, 0.08 * _), e.fillRect(0, s, r, 4);
    const S = i ?? null;
    if (S && S.active && typeof S.focusX == "number") {
      const E = Math.round(S.focusX), c = Math.round(S.focusY ?? s + 12), f = ((T = S.ramp) == null ? void 0 : T.hi) || ((R = S.tone) == null ? void 0 : R.hi) || n.GOLD.hi, b = ((D = S.ramp) == null ? void 0 : D.mid) || ((p = S.tone) == null ? void 0 : p.mid) || n.GOLD.mid, K = a(S.intensity ?? 0.5, 0.15, 1), y = Math.round(15 + K * 14), P = 4, Y = 0.16 * K * (0.85 + 0.15 * Math.sin(l * 7.5));
      e.fillStyle = I(b, Y);
      for (let G = -P; G <= P; G++) {
        const L = Math.round(
          y * Math.sqrt(Math.max(0, 1 - G * G / ((P + 0.4) * (P + 0.4))))
        );
        L > 0 && e.fillRect(E - L, c - 2 + G, L * 2, 1);
      }
      if (S.mode === "windup" || S.mode === "support") {
        const G = Math.round(11 + (S.windP ?? 0.5) * 9), L = c - 1;
        e.fillStyle = I(f, 0.45 * K);
        for (let u = 0; u < 16; u++) {
          const $ = u / 16 * Math.PI * 2 + l * 2.4, V = Math.round(E + Math.cos($) * G), q = Math.round(L + Math.sin($) * 3);
          e.fillRect(V, q, 2, 1);
        }
      }
    }
    e.restore();
  }
  function t(e, r, h, s, o, l, n, i) {
    if (s < 2) return;
    const d = Math.round(r), M = Math.round(h), m = Math.max(18, Math.round(s * 4.5)), _ = Math.max(1, Math.round(n));
    for (let S = 0; S < m; S++) {
      const k = S / m * Math.PI * 2, T = Math.round(d + Math.cos(k) * s), R = Math.round(M + Math.sin(k) * s * 0.72);
      e.fillStyle = i, e.fillRect(T - 1, R - 1, _ + 2, _ + 2), e.fillStyle = Math.sin(k) > 0 ? o : l, e.fillRect(T, R, _, _);
    }
  }
  function B(e, r, h, s, o, l, n, i, d, M, m = !1) {
    const _ = {
      core: (M == null ? void 0 : M.core) ?? "#fffdf2",
      hi: (M == null ? void 0 : M.hi) ?? "#ffe57f",
      mid: (M == null ? void 0 : M.mid) ?? "#e0a238",
      dark: (M == null ? void 0 : M.dark) ?? "#8a5223",
      outline: (M == null ? void 0 : M.outline) ?? "#1e162b"
    }, S = _.outline || "#1e162b", k = le(a(n / 0.55, 0, 1));
    if (n < 0.58) {
      const E = Math.round((8 + k * (m ? 24 : 18)) * d);
      if (t(e, s, o, E, _.hi, _.mid, 2, S), m && n > 0.08) {
        const c = Math.round((4 + k * 14) * d);
        t(e, s, o, c, _.core, _.hi, 1, S);
      }
    }
    n < 0.3 && Me(
      e,
      s,
      o,
      Math.round((m ? 10 : 7) * d * (1 - n / 0.3)),
      _.core,
      S
    );
    const T = le(a(n / 0.78, 0, 1)), R = n * n, D = he((i ^ 1597463007) >>> 0), p = m ? 18 : 12;
    for (let E = 0; E < p; E++) {
      const c = (D() - 0.5) * 1.85, f = (l > 0 ? 0 : Math.PI) + c, b = ((m ? 28 : 20) + D() * 42) * d, K = Math.round(s + Math.cos(f) * b * T), y = Math.round(o + Math.sin(f) * b * 0.62 * T + R * 12 * d);
      if (K < 2 || K > r - 3 || y < 2 || y > h - 3) continue;
      const P = E % 3 === 0;
      e.fillStyle = S, e.fillRect(K - 1, y - 1, P ? 4 : 3, P ? 4 : 3), e.fillStyle = E % 2 === 0 ? _.mid : _.dark, e.fillRect(K, y, P ? 2 : 1, P ? 2 : 1), e.fillStyle = E % 3 === 0 ? _.core : _.hi, e.fillRect(K, y, 1, 1);
    }
  }
  function O(e, r, h, s, o, l, n) {
    var R, D;
    if (!l || l.vigAlpha <= 0.01) return;
    const i = (R = n.DIORAMA) != null && R.atmo ? n.DIORAMA.atmo.night : null, d = (i == null ? void 0 : i.vigTint) || "#101426", M = a(l.vigAlpha, 0, 0.52);
    e.save();
    const m = a(Math.round(s), Math.round(r * 0.15), Math.round(r * 0.85)), _ = a(Math.round(o), Math.round(h * 0.25), Math.round(h * 0.8)), S = Math.max(24, Math.round(Math.min(r, h) * 0.3)), k = Math.max(S + 24, Math.round(Math.hypot(r, h) * 0.62)), T = e.createRadialGradient(m, _, S, m, _, k);
    if (T.addColorStop(0, I(d, 0)), T.addColorStop(0.55, I(d, M * 0.45)), T.addColorStop(1, I(d, M)), e.fillStyle = T, e.fillRect(0, 0, r, h), l.letterboxAmt > 0.05) {
      const p = h <= 160 ? 6 : 10, E = Math.max(2, Math.round(p * a(l.letterboxAmt, 0, 1)));
      e.fillStyle = I(d, 0.88), e.fillRect(0, 0, r, E), e.fillRect(0, h - E, r, E);
      const c = ((D = l.ramp) == null ? void 0 : D.hi) || n.GOLD.hi;
      e.fillStyle = I(c, 0.55 * a(l.letterboxAmt, 0, 1)), e.fillRect(0, E, r, 1), e.fillRect(0, h - E - 1, r, 1);
    }
    e.restore();
  }
  return {
    drawMaterializedBow: Fe,
    drawMaterializedCrossbow: Ve,
    drawMaterializedFirearm: W,
    drawMaterializedStaff: C,
    drawArrowProjectile: ae,
    drawCrossbowBolt: ee,
    drawArcaneBolt: we,
    drawThrustCone: Le,
    drawKineticBurst: Ke,
    drawMuzzleScatter: X,
    drawSmokeBlast: x,
    drawFlamePillar: ye,
    drawWrapShield: ie,
    drawCrescentSmear: be,
    drawAngularLightning: pe,
    drawTetherLash: ke,
    drawArcLobProjectile: Re,
    drawCqMagicCircle: se,
    drawCqBubble: fe,
    drawCqToxicSplash: re,
    drawMeleeWeaponSweep: Ie,
    drawHammerWeapon: Ee,
    drawSkyDropWeapon: Be,
    drawSpellBarrage: Ae,
    drawFrostSpike: Xe,
    drawHd2dAtmosphere: U,
    drawElementalShatterShards: B,
    drawHd2dImpactVignette: O
  };
}
const Zi = "8.1.0-atomic-aligned", xi = Object.freeze({
  self_apply: "自用补给",
  field_deploy: "场地部署",
  thrown_attack: "投掷辅助"
}), vi = Object.freeze({
  ordered: "整齐队列",
  scattered: "散乱群聚"
}), Ci = Object.freeze({
  realistic: "纯写实",
  fantasy: "原生西幻"
}), el = Object.freeze({
  cold_steel: "冷兵写实",
  modern_tactical: "现代战术",
  wilderness: "荒野搏杀",
  high_fantasy: "剑与魔法",
  dark_fantasy: "暗黑西幻"
}), sn = [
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
    re: /\[(?:[^\]\/]*\/)*(?:冰|雷|光|暗|精神|异变)(?:\/[^\]]*)*\]/
  }
], an = [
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
], Ti = {
  label: "剑·弧斩",
  form: "斩击",
  trajectory: "close_slash",
  material: "steel",
  cadence: "standard",
  toneKey: "RED",
  iconKey: "sword"
}, si = Object.freeze({
  blade_sword: Ti,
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
}), Oi = Object.freeze({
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
}), yl = /* @__PURE__ */ new Map();
for (const [g, a] of Object.entries(Oi))
  for (const w of a)
    yl.set(w.id, { weaponKey: g, ...w });
const tl = /(?:长|战|标|骑|铁|钢|短|投|刺|银|红缨|龙|马|重)枪/, rn = /霰弹|步枪|手枪|左轮|冲锋枪|机枪|狙击|火枪|枪管|枪械|弹匣|弹药|口径|实弹|点射|扫射|连射|枪击|火器|火铳/, cn = [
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
], il = [
  { elem: "火", re: /烈焰|炽炎|火焰|火球|爆燃|焚烧|灼烧|燃爆|燃烧瓶|火药|手雷|炸弹|爆破/i },
  { elem: "冰", re: /寒冰|冰霜|冰刺|冰锥|冻结|极寒|冰封|霜冻/i },
  { elem: "雷", re: /雷霆|天雷|落雷|电弧|闪电|雷电|高压电|雷击/i },
  { elem: "毒", re: /剧毒|毒液|毒雾|毒气|腐蚀|酸液|毒针|毒镖|瘟疫|瘴气/i },
  { elem: "光", re: /圣光|圣辉|审判|神圣|耀斑|净世|圣愈/i },
  { elem: "暗", re: /暗影|幽影|死灵|亡灵|诅咒|虚空|深渊|噬魂/i },
  { elem: "精神", re: /精神|心灵|恐惧|噩梦|震慑|威慑|理智/i }
], Ml = {
  realistic: "steel",
  fantasy: "steel",
  toneKey: null
}, fn = Object.freeze({
  无: Ml,
  火: { realistic: "thermal_smoke", fantasy: "thermal_flame", toneKey: "RED" },
  冰: { realistic: "steel", fantasy: "cryo_shard", toneKey: "CYAN" },
  雷: { realistic: "kinetic_shock", fantasy: "voltaic_arc", toneKey: "CYAN" },
  毒: { realistic: "caustic_mist", fantasy: "caustic_mist", toneKey: "GREEN" },
  光: { realistic: "steel", fantasy: "holy_light", toneKey: "GOLD" },
  暗: { realistic: "kinetic_shock", fantasy: "shadow_void", toneKey: "VIOLET" },
  精神: { realistic: "kinetic_shock", fantasy: "shadow_void", toneKey: "VIOLET" }
}), hi = Object.freeze([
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
]), hn = hi[1] ?? {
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
function ll(g, a) {
  const w = String(g.matchRegex || "").trim();
  if (!w) return !1;
  try {
    return new RegExp(w, "i").test(a);
  } catch {
    return a.includes(w);
  }
}
function dn(g, a, w) {
  const A = g, F = a;
  function v(W, C) {
    const ae = String(W || "");
    let ee = 0, se = 0;
    const fe = [], re = {
      cold_steel: 0,
      modern_tactical: 0,
      wilderness: 0,
      high_fantasy: 0,
      dark_fantasy: 0
    };
    for (const x of sn)
      x.re.test(ae) && (ee += x.w, re[x.sub] += x.w, fe.push(`+${x.w}:${x.tag}`));
    for (const x of an)
      x.re.test(ae) && (se += x.w, re[x.sub] += x.w, fe.push(`+${x.w}:${x.tag}`));
    let we = "realistic";
    C === "realistic" || C === "fantasy" ? we = C : we = ee > se ? "fantasy" : "realistic";
    const Le = we === "fantasy" ? re.dark_fantasy > re.high_fantasy ? "dark_fantasy" : "high_fantasy" : re.modern_tactical >= re.cold_steel && re.modern_tactical >= re.wilderness && re.modern_tactical > 0 ? "modern_tactical" : re.wilderness > re.cold_steel ? "wilderness" : "cold_steel", Ke = ee + se, X = Ke === 0 ? 0.5 : A.clamp(Math.abs(ee - se) / Math.max(1, Ke), 0.5, 1);
    return {
      worldDomain: we,
      worldDomainLabel: Ci[we],
      domainSubTone: Le,
      domainSubToneLabel: el[Le],
      fanScore: ee,
      realScore: se,
      confidence: Number(X.toFixed(2)),
      signals: fe.slice(0, 5)
    };
  }
  function le(W) {
    const C = String(W || "");
    if (C) {
      const ae = F.findActiveWeaponVariant(C);
      if (ae)
        return {
          weaponKey: ae.parentWeaponKey || "blade_sword",
          id: ae.id,
          label: ae.label,
          isCustom: !0,
          customVariant: ae
        };
    }
    return yl.get(C) || null;
  }
  function he(W, C, ae, ee = 0) {
    const se = String(C || ""), fe = F.getActiveWeaponVariants(W);
    for (const Le of fe)
      if (ll(Le, se))
        return { id: Le.id, label: Le.label, explicit: !0, isCustom: !0, customVariant: Le };
    const re = Oi[W];
    if (!re || re.length === 0) return { id: "", label: "", explicit: !1 };
    for (const Le of re)
      if (!Le.isDefault && Le.re.test(se))
        return { id: Le.id, label: Le.label, explicit: !0 };
    for (const Le of re)
      if (Le.isDefault && Le.re.test(se))
        return { id: Le.id, label: Le.label, explicit: !0 };
    const we = re.find((Le) => Le.isDefault) ?? re[0];
    if (!we) return { id: "", label: "", explicit: !1 };
    if (ae === "fantasy" && W === "blunt_hammer" && /圣|光|骑士/.test(se)) {
      const Le = re.find((Ke) => Ke.id === "hammer_holy");
      if (Le) return { id: Le.id, label: Le.label, explicit: !0 };
    }
    return { id: we.id, label: we.label, explicit: !1 };
  }
  function z(W, C, ae) {
    const ee = String(C || ""), se = ae === "fantasy", fe = rn.test(ee) && !tl.test(ee), re = /弩|连弩|重弩|手弩/.test(ee), we = /弓|箭|箭矢|箭雨|火矢|钢矢|穿甲矢/.test(ee) && !re, Le = se && /法杖|魔杖|权杖|法典|魔导书|法书|圣典|典籍|卷轴|法术|魔法|火球|寒冰箭|奥术|圣光|咏唱|魔导/.test(
      ee
    ), Ke = /斧|镰/.test(ee), X = /刀|匕首|弯刀|短刃|爪|咬|抓/.test(ee), x = /剑|大剑|长剑|重剑/.test(ee), ye = /细剑|刺剑|短刺|匕首|双匕|苦无|袖剑|破甲刺|三棱刺|穿甲剑|锥剑/.test(ee), ie = tl.test(ee) || /矛|戟|标枪/.test(ee), be = /锤|槌|棒|棍|砸|碾|崩|踏/.test(ee), pe = /链锤|流星锤|铁链|锁链|鞭索/.test(ee), ke = /拳|掌|肘|膝|踢|摔|盾击|搏|指虎|爪套|钢爪|寸劲/.test(ee), Re = /手雷|炸弹|爆弹|手榴弹|燃烧瓶|燃烧油瓶|火油瓶|油瓶|火焰瓶|烟雾弹|飞刀|投斧|毒瓶|酸液瓶|炼金瓶|腐蚀瓶|毒气弹|投掷|抛投|抛射|陷阱|绊雷/.test(
      ee
    ), Ie = /锁链|铁链|长鞭|甩鞭|绳索|捕网|铁网|渔网|束缚网|套索|网索|锁镰|钩链|链镰|飞镰|钩索|锁钩/.test(
      ee
    );
    return W === "射击" ? re ? "shot_crossbow" : Le && !/弓/.test(ee) ? "shot_staff" : we ? "shot_bow" : fe ? "shot_firearm" : Le ? "shot_staff" : se ? "shot_bow" : "shot_firearm" : W === "弹幕" ? we || re ? "barrage_arrows" : Re ? "barrage_thrown" : fe ? "barrage_gunfire" : se ? "barrage_spell" : "barrage_arrows" : W === "斩击" ? Ke ? "blade_axe" : X && !x ? "blade_saber" : "blade_sword" : W === "穿刺" ? ye && !ie ? "pierce_rapier" : "pierce_spear" : W === "钝击" ? pe ? "ctrl_tether" : ke && !be ? "blunt_fist" : "blunt_hammer" : W === "护盾" ? se && (/秘银盾|菱盾|穹盾|法盾|护罩|结界|奥术盾|六角盾|符文盾|魔导屏障|圣光盾|翼盾|圣盾|天使盾|神圣屏障/.test(
      ee
    ) || !/铁壁|塔盾|方盾|重盾|防爆盾|圆盾|鸢盾|盾牌/.test(ee)) ? "shield_ward" : "shield_tower" : W === "治疗" ? se && !/绷带|急救|包扎|药剂|药水|生命药|红药|治疗药|止血|注射|针剂|强心针|肾上腺|血清|医疗包/.test(
      ee
    ) ? "heal_holy" : "heal_bandage" : W === "召唤" ? se ? "barrage_spell" : "barrage_arrows" : W === "控制" ? pe || Ie ? "ctrl_tether" : se || /冰封|冰牢|冻结|藤蔓|荆棘|缠绕|封印|锁扣|定格|禁锢/.test(ee) ? "ctrl_rune" : "ctrl_tether" : W === "异变" ? se ? "warp_rift" : "pierce_rapier" : re ? "shot_crossbow" : we ? "shot_bow" : fe ? "shot_firearm" : Re ? "barrage_thrown" : Le ? "shot_staff" : pe || Ie ? "ctrl_tether" : ie ? "pierce_spear" : Ke ? "blade_axe" : X ? "blade_saber" : x ? "blade_sword" : be ? "blunt_hammer" : ke ? "blunt_fist" : null;
  }
  function Q(W, C) {
    const ae = String(W).trim(), ee = String(C || "").trim(), se = `${ae} ${ee}`.trim(), fe = ae.match(/R\s*0*(\d+)|第\s*(\d+)\s*回合/i), re = fe ? He(fe[1] || fe[2], 1) : 1;
    let we = "neutral";
    /我方先攻|主角先攻|友方先攻|先手/.test(se) ? we = "ally" : /敌方先攻|敌人先攻|后手|敌先攻/.test(se) && (we = "foe");
    const Le = `R${String(re).padStart(2, "0")}`;
    return {
      num: re,
      tag: Le,
      roundNum: re,
      roundTag: Le,
      initiativeSide: we,
      initiativeLabel: we === "ally" ? "我方先攻" : we === "foe" ? "敌方先攻" : ""
    };
  }
  function N(W, C, ae, ee = !1) {
    var e;
    const se = A.isObj(C) ? C : {}, fe = A.isObj(se.器物志) ? se.器物志 : {}, re = A.isObj(se.道具) ? se.道具 : {}, we = A.isObj(se.技能) ? se.技能 : {}, Le = A.isObj(se.状态Buff) ? se.状态Buff : {}, Ke = String(ae || "").trim();
    let X = "", x = "";
    const ye = [];
    let ie = null;
    const be = /[·•]/.test(Ke) ? (Ke.split(/[·•]/)[0] ?? "").trim() : "", pe = (r) => !!(r && Ke && (Ke.includes(r) || r.includes(Ke) || be && (be.includes(r) || r.includes(be))));
    if (ee) {
      for (const [r, h] of Object.entries(fe)) {
        const s = At(r);
        if (pe(s)) {
          X = r, x = s, ye.push(String(h));
          break;
        }
      }
      if (!x)
        for (const [r, h] of Object.entries(we)) {
          const s = At(r);
          if (pe(s)) {
            X = r, x = s, ye.push(String(h));
            break;
          }
        }
      for (const [r, h] of Object.entries(re)) {
        const s = At(r);
        if (x && s === x || !x && pe(s)) {
          x ? !/【/.test(X) && /【/.test(r) && (X = r) : (X = r, x = s), ie = Number.isFinite(Number(h)) ? Number(h) : null;
          const o = r.match(/[（(]([^）)]+)[）)]/);
          o && o[1] && !/详见/.test(o[1]) && ye.push(o[1].trim());
          break;
        }
      }
      if (x && (fe[x] !== void 0 && !ye.includes(String(fe[x])) && ye.push(String(fe[x])), we[x] !== void 0 && !ye.includes(String(we[x])) && ye.push(String(we[x])), Le[x] !== void 0 && ye.push(String(Le[x]))), !x && A.isObj(W)) {
        let r = String(W.当前武器 || "").trim();
        /^无(?:\(|（|$)/.test(r) && (r = "");
        const h = At(r);
        if (h) {
          x = h, X = r;
          for (const s of Object.keys(re))
            if (At(s) === h) {
              const o = s.match(/[（(]([^）)]+)[）)]/);
              o && o[1] && !/详见/.test(o[1]) && ye.push(o[1].trim());
              break;
            }
          fe[h] !== void 0 && ye.push(String(fe[h]));
        }
      }
    }
    if (!x && /【[^】]+】|手雷|燃烧瓶|烟雾弹|闪光弹|毒气弹|炸弹|地雷|绊雷|陷阱|捕兽夹|药剂|药水|急救|解毒剂|绷带|注射|飞刀|投斧|标枪/.test(
      Ke
    )) {
      X = Ke;
      const r = Ke.replace(/^(?:投掷|抛投|扔出|饮用|注射|激活|布设|部署|引爆|使用|甩出)/, "").trim();
      x = At(r || Ke);
    }
    if (!x) {
      const r = F.getActiveItems();
      for (const h of r)
        if (ll(h, Ke)) {
          X = h.name || h.label || Ke, x = At(X);
          break;
        }
    }
    if (!x) return null;
    const ke = ye.join(" | "), Re = `${X} ${ke} ${Ke}`, Ie = Li(Re), Ee = /消耗品|投掷|手雷|炸弹|燃烧瓶|烟雾弹|闪光弹|毒气弹|地雷|绊雷|陷阱|药剂|药水|急救|解毒剂|绷带|注射|饮用|引爆|布设/.test(
      Re
    );
    let Be = "thrown_attack";
    /饮用|注射|包扎|绷带|药剂|药水|急救|解毒|治疗|恢复|自用|护盾|补给/.test(Re) ? Be = "self_apply" : /烟雾弹|烟幕|燃烧瓶|火海|毒气弹|毒雾|地雷|绊雷|陷阱|捕兽|布设|部署/.test(Re) && (Be = "field_deploy");
    let Ae = null;
    Be === "field_deploy" && (/烟雾|烟幕/.test(Re) ? Ae = { kind: "smoke", label: "浓烟遮蔽", toneKey: "GOLD" } : /地雷|绊雷|陷阱|捕兽|地刺/.test(Re) ? Ae = { kind: "trap", label: "地面陷阱", toneKey: "RED" } : /毒气|毒雾|酸液|腐蚀/.test(Re) ? Ae = { kind: "toxic_zone", label: "毒雾蚀区", toneKey: "GREEN" } : Ae = { kind: "fire_zone", label: "灼烧火区", toneKey: "RED" });
    let Xe = "";
    const I = Re.match(/(?:充能|耐久|弹药|弹匣)\s*[:：]?\s*(\d+\s*\/\s*\d+)/);
    I && I[1] ? Xe = I[1].replace(/\s+/g, "") : Ee && ie !== null ? Xe = `-1 (余${Math.max(0, ie - 1)})` : Ee && (Xe = "消耗x1");
    let U = null;
    /触手|触须/.test(Re) ? U = { count: 3, form: "tentacle" } : /浮游炮|无人机|浮游翼/.test(Re) ? U = { count: 3, form: "funnel" } : /飞剑|剑阵|御剑/.test(Re) ? U = { count: 3, form: "flying_sword" } : /浮游球|光球|星核|法球群/.test(Re) && (U = { count: 3, form: "orb" });
    const t = [];
    if (ke)
      for (const r of ke.split(/[|｜;；]/).map((h) => h.trim()).filter(Boolean).slice(0, 4)) {
        const h = /火|燃/.test(r) ? "RED" : /冰|雷|盾/.test(r) ? "CYAN" : /毒|疗/.test(r) ? "GREEN" : /暗|诅/.test(r) ? "VIOLET" : "GOLD";
        t.push({
          id: `ch_${t.length}`,
          label: r.slice(0, 14),
          toneKey: h,
          effectKind: /盾/.test(r) ? "shield" : /疗|回血/.test(r) ? "heal" : "attack"
        });
      }
    let B = {
      rawName: X,
      name: x,
      isConsumable: Ee,
      stockQty: ie,
      mode: Be,
      modeLabel: xi[Be] || "投掷辅助",
      fieldHazard: Ae,
      qualityTier: Ie.tier,
      qualityLabel: Ie.label,
      iconKey: A.classifyWeaponIcon(x, Re, Be),
      charges: Xe,
      weaponWeight: jl(`${x} ${ke}`),
      desc: ke,
      subEntities: U,
      channels: t
    };
    const O = (e = w == null ? void 0 : w.resolveItemAction) == null ? void 0 : e.call(w, B, Re);
    return O && A.isObj(O) && (B = { ...B, ...O }), B;
  }
  function de(W, C, ae) {
    let ee = W;
    C === "realistic" && (ee === "thermal_flame" ? ee = "thermal_smoke" : ee === "cryo_shard" || ee === "holy_light" ? ee = "steel" : (ee === "voltaic_arc" || ee === "shadow_void") && (ee = "kinetic_shock"));
    const se = Array.isArray(ae == null ? void 0 : ae.material) ? ae.material : (ae == null ? void 0 : ae.allowedMaterials) ?? F.composeEnvelope().allowedMaterials;
    return Array.isArray(se) && se.length > 0 && (se.includes(ee) || (ee = se[0] ?? ee)), ee;
  }
  function Me(W, C, ae, ee, se, fe, re) {
    const we = `${String(W || "")} ${String(C || "")} ${fe || ""}`.trim(), Le = se ? `${se.rawName || ""} ${se.name || ""} ${se.desc || ""}`.trim() : "", Ke = `${we} ${Le}`.trim(), X = re ?? F.composeEnvelope(), x = X.labelText || X.label || "扩展包";
    if (Array.isArray(X.semanticRules))
      for (const U of X.semanticRules) {
        const t = U;
        if (t.re && t.re.test(Ke))
          return {
            form: t.form || "斩击",
            elem: t.elem || "无",
            mech: t.mech ?? null,
            topology: t.topology || "attack",
            weaponKey: t.weaponKey || "blade_sword",
            weaponVariant: t.weaponVariant ?? null,
            customVfxId: t.customVfxId ?? null,
            trajectory: t.trajectory || "close_slash",
            material: de(
              t.material || "steel",
              ee,
              re
            ),
            cadence: t.cadence || "standard",
            toneKey: t.toneKey || "GOLD",
            explicitOrtho: !1,
            routeTier: `T0·${x}`
          };
      }
    const ye = Qi(we);
    let ie = ye.elem;
    if (!ie) {
      for (const U of il)
        if (U.re.test(we)) {
          ie = U.elem;
          break;
        }
    }
    if (!ie && Le) {
      for (const U of il)
        if (U.re.test(Le)) {
          ie = U.elem;
          break;
        }
    }
    const be = ie || "无";
    let pe = ye.form, ke = "attack", Re = ye.explicit ? `T0.5·正交[${[ye.form, ye.elem, ye.mech].filter(Boolean).join("/")}]` : "";
    if (!pe && se && se.mode === "self_apply" && (pe = /护盾|护罩|屏障|铁壁|防爆/.test(Ke) ? "护盾" : "治疗", ke = "support", Re = "T1·自用补给"), !pe) {
      for (const U of cn)
        if (U.re.test(we)) {
          pe = U.form, ke = U.topology, Re || (Re = "T1·招式语义");
          break;
        }
    }
    let Ie = z(pe, we, ee) || z(pe, Ke, ee);
    if (!pe && Ie) {
      const U = si[Ie];
      U && (pe = U.form, Re || (Re = `T2·武器(${U.label})`));
    }
    if (!pe) {
      const U = ee === "fantasy" ? ["blade_sword", "pierce_spear", "shot_bow", "shot_staff", "blunt_hammer"] : ["blade_sword", "pierce_spear", "shot_bow", "shot_firearm", "blunt_fist"], t = U[A.hash32(ae || we || "x") % U.length] ?? "blade_sword";
      Ie = t, pe = (si[t] ?? Ti).form, Re = "T3·域兜底";
    }
    Ie || (Ie = z(pe, Ke, ee) || "blade_sword");
    const Ee = si[Ie] ?? Ti;
    pe === "护盾" || pe === "治疗" ? ke = "support" : pe === "控制" && (ke = "status_control");
    const Be = fn[be] ?? Ml, Ae = be !== "无" ? Be[ee] : Ee.material;
    let Xe = Ee.trajectory, I = be !== "无" && Be.toneKey ? Be.toneKey : Ee.toneKey;
    return ee === "realistic" && (be === "冰" || be === "雷" || be === "光" || be === "暗" || be === "精神") && (I = Ee.toneKey), ke === "attack" && (/高空|俯砸|跃砸|天坠|陨落|陨石|炮击|轰炸|天降/.test(we) ? Xe = "sky_drop" : ee === "fantasy" && be === "雷" && (Ie === "shot_staff" || Ie === "barrage_spell" || /雷|闪电|电弧/.test(we)) ? Xe = "chain_zigzag" : ee === "fantasy" && be === "火" && pe === "弹幕" && Ie === "barrage_spell" && (Xe = "sky_drop")), {
      form: pe,
      elem: be,
      mech: ye.mech,
      explicitOrtho: ye.explicit,
      topology: ke,
      weaponKey: Ie,
      weaponLabel: Ee.label,
      trajectory: Xe,
      material: de(Ae, ee, re),
      cadence: Ee.cadence,
      toneKey: I,
      routeTier: Re || `T1·${Ee.label}`
    };
  }
  function Se(W, C, ae = {}) {
    const ee = String(C || "");
    let se = ae.sizeClass || "standard";
    ae.sizeClass || (W === "boss" || /巨型|重型|首领|统帅|巨龙|巨兽|霸主|巨像|BOSS/i.test(ee) ? se = "colossal" : /小型|微型|斥候|侦察犬|幼/.test(ee) && (se = "compact"));
    let fe = ae.altitude || "ground";
    return !ae.altitude && /空中|飞行|浮空|悬浮|飞龙|狮鹫|鹰|翼|幽灵/.test(ee) && (fe = "airborne"), { sizeClass: se, altitude: fe };
  }
  function ce(W, C, ae, ee) {
    return ee === "ordered" || ee === "scattered" ? ee : W === "beast" || /兽潮|兽群|虫群|狼群|犬群|暴徒|帮派|杂兵|匪群|散兵|哥布林群/.test(ae) ? "scattered" : /小队|民兵|亲卫|骑兵|突击队|警卫|卫队|联队|方阵|军阵|步兵|列阵|骑士团/.test(ae) || C ? "ordered" : "scattered";
  }
  function _e(W, C, ae, ee = {}) {
    var S;
    const se = String(C || "").trim(), fe = !!ee.isHero, re = String(ee.roleEntry || ""), we = se.match(/数量\s*[:：]\s*(\d+)\s*\/\s*(\d+)/), Le = we ? He(we[1], 1) : ee.countCur || 1, Ke = we ? He(we[2], 1) : ee.countMax || 1, X = !!ee.isSwarm || Ke >= 3 || /群|集群|编队|小队|亲卫|民兵|潮|方阵|骑士团/.test(W), x = se.match(/HP\s*[:：]\s*(-?\d+)\s*\/\s*(\d+)/i), ye = x ? Math.max(1, He(x[2], 40)) : Math.max(1, He(ee.fallbackMaxHp, 40)), ie = x ? A.clamp(He(x[1], ye), 0, ye) : A.clamp(He(ee.fallbackHp, ye), 0, ye), be = se.match(/AC\s*[:：]?\s*(\d+)/i) || re.match(/AC\s*[:：]?\s*(\d+)/i), pe = se.match(/(?:异常\s*)?DC\s*[:：]?\s*(\d+)/i) || re.match(/DC\s*[:：]?\s*(\d+)/i), ke = se.match(/状态\s*[:：]\s*([^|｜]+)/), Re = se.match(/动作\s*[:：]\s*([^|｜]+)/), Ie = Re && Re[1] ? Re[1].trim() : "", Ee = Ql(ke && ke[1] ? ke[1] : ee.fallbackTag || ""), Be = se.match(/护盾\s*[:：]?\s*(\d+)/), Ae = se.match(/(?:载具|外甲|耐久)\s*[:：]?\s*(\d+)/), Xe = He(fe ? ee.heroShield : Be ? Be[1] : ee.fallbackShield, 0), I = He(fe ? ee.heroVehicle : Ae ? Ae[1] : ee.fallbackVehicle, 0), U = `${W} ${se}`, t = /倒地|濒死/.test(U), B = !!re, O = /造物|召唤|蒸汽|发条|齿轮|炮台|机关|器械|魔像|骷髅|史莱姆|兽群|狼群|犬群|虫群|哥布林/.test(
      U
    ), e = ae === "ally" && X && !O && /小队|民兵|亲卫|骑兵|突击队|警卫|佣兵|联队|卫队|方阵|骑士团/.test(U), r = fe || ae === "ally" && (B || t || e) || ae === "ally" && !ee.hasRolesRoot && !O && !X && ee.isSentient !== !1, h = `${W} ${se} ${re} ${ee.weaponText || ""} ${ee.armorText || ""}`, s = mi(h, I > 0), { sizeClass: o, altitude: l } = Se(s, h, ee), n = X ? ce(s, r, h, ee.stackStyle || ee.swarmProfile) : null, i = Li(h);
    let d = be ? He(be[1], 12) : He(ee.fallbackAc, 0);
    d || (d = s === "armored" || s === "mech" || s === "boss" ? 16 : 13);
    const M = He(pe ? pe[1] : ee.fallbackDc, 11);
    let m = {
      id: ee.id || `${ae}_${W}`,
      name: W,
      side: ae,
      isHero: fe,
      isSentient: r,
      zeroHpBehavior: r ? "downed" : "disintegrate",
      isSwarm: X,
      stackStyle: n,
      stackStyleLabel: n ? vi[n] : "",
      countCur: Le,
      countMax: X ? A.clamp(Math.max(3, Ke), 3, 5) : Ke,
      swarmState: Ee.swarmState,
      hp: ie,
      maxHp: ye,
      hpPct: Math.round(ie / ye * 100),
      shield: Xe,
      vehicle: I,
      ac: d,
      dc: M,
      archetype: s,
      sizeClass: X ? "standard" : o,
      altitude: l,
      qualityTier: i.tier,
      statuses: Ee.tags,
      actionPipe: Ie,
      weaponText: ee.weaponText || "",
      armorText: ee.armorText || "",
      roleText: re,
      hasDebuff: !!ee.hasDebuff || Ee.tags.some((k) => k.kind === "dot" || k.kind === "cc" || k.kind === "debuff"),
      baselineLow: !!ee.baselineLow || ie > 0 && ie / ye <= 0.3,
      seed: A.hash32(`${ee.seedSalt || 1}|${ae}|${W}`)
    };
    const _ = (S = w == null ? void 0 : w.resolveUnitVisual) == null ? void 0 : S.call(w, m, h);
    return _ && A.isObj(_) && (m = { ...m, ..._ }), m;
  }
  function Pe(W) {
    const ae = String(W || "").replace(/<\/?fight>/gi, "").trim().split(/\r?\n/).map((fe) => fe.trim()).filter(Boolean), ee = { type: "combat", round: "R01", init: "", actions: [], statuses: [], rawLines: ae }, se = (fe, re) => {
      const we = fe.split(/[|｜]/).map((Le) => Le.trim()).filter(Boolean);
      for (const Le of we) {
        const Ke = Le.match(
          /^(.+?)\s+HP\s*[:：]?\s*(-?\d+)\s*\/\s*(\d+)(?:\s*[\[【(（]([^\]】)）]+)[\]】)）])?/i
        );
        Ke && Ke[1] && ee.statuses.push({
          side: re,
          actorName: Ke[1].trim(),
          hp: He(Ke[2], 0),
          maxHp: Math.max(1, He(Ke[3], 1)),
          tag: (Ke[4] || "").trim()
        });
      }
    };
    for (const fe of ae) {
      const re = fe.match(/^(我方状态|敌方状态)\s*[:：]\s*(.+)$/);
      if (re && re[2]) {
        se(re[2].trim(), re[1] === "我方状态" ? "ally" : "foe");
        continue;
      }
      const we = fe.split(/[|｜]/).map((X) => X.trim()).filter(Boolean), Le = {};
      for (const X of we) {
        const x = X.search(/[:：]/);
        x > 0 && (Le[X.slice(0, x).trim()] = X.slice(x + 1).trim());
      }
      if (Le.类型) {
        ee.type = /战斗/.test(Le.类型) ? "combat" : "check", Le.回合 && (ee.round = Le.回合), Le.先攻 && (ee.init = Le.先攻);
        continue;
      }
      const Ke = Object.keys(Le).find(
        (X) => /我方动作|主角动作|友方动作|敌方反击|敌方动作|状态结算|持续结算|场地触发|行动/.test(X)
      );
      if (Ke) {
        const X = /敌方/.test(Ke), x = /友方/.test(Ke), ye = /状态结算|持续结算/.test(Ke), ie = Le[Ke] || "";
        ee.actions.push({
          side: X ? "foe" : "ally",
          isCompanion: x,
          isDotTick: ye,
          actorName: "",
          move: ie,
          roll: Le.检定 || Le.公式 || (ye ? "持续结算" : ""),
          result: Le.结果 || (ye ? "持续结算" : ""),
          dmg: Le.伤害 || Le.效果 || Le.恢复 || "0"
        });
      }
    }
    return ee;
  }
  function Fe(W, C) {
    return !W || !W.isSwarm ? C > 0 ? 1 : 0 : C <= 0 ? 0 : Math.max(1, Math.ceil(C / Math.max(1, W.maxHp) * Math.max(3, W.countMax)));
  }
  function Ve(W = {}) {
    var Z;
    const C = W.rawFightText ? Pe(W.rawFightText) : A.isObj(W.parsed) ? W.parsed : {}, ae = W.scene ?? {}, ee = A.isObj(W.statData) ? W.statData : {}, se = A.isObj(ee.环境) ? ee.环境 : {}, fe = A.isObj(ee.主角) ? ee.主角 : {}, re = A.isObj(ee.状态Buff) ? ee.状态Buff : {}, we = A.isObj(ee.战斗) ? ee.战斗 : {}, Le = A.isObj(ee.角色) ? ee.角色 : {}, Ke = A.isObj(ee.技能) ? ee.技能 : {}, X = A.isObj(W.prevStat) ? W.prevStat : null, x = X && A.isObj(X.角色) ? X.角色 : {}, ye = Array.isArray(C.actions) ? C.actions : [], ie = Array.isArray(ae.beats) ? ae.beats : [], be = A.isObj(we.敌方) ? we.敌方 : {}, pe = A.isObj(we.友方) ? we.友方 : {}, ke = [
      String(se.地点 || ae.loc || ""),
      String(fe.职业与等级 || ""),
      String(fe.当前武器 || ""),
      String(fe.当前防具 || ""),
      Object.keys(re).join(" "),
      Object.keys(Ke).join(" "),
      Object.keys(be).join(" "),
      Object.keys(pe).join(" "),
      W.rawFightText || "",
      ye.map((H) => `${H.move || ""} ${H.result || ""}`).join(" "),
      ie.map((H) => H.move || "").join(" "),
      (ae.actors || []).map((H) => `${H.name || ""} ${H.tag || ""}`).join(" ")
    ].join(" "), Re = Array.isArray(ae.activeWorldPacks) && ae.activeWorldPacks.length > 0 ? ae.activeWorldPacks : ae.worldDomain && ae.worldDomain !== "auto" ? [ae.worldDomain] : F.getEnabledPackIds(), Ie = F.getEnabledPacks(Re), Ee = Ie.map((H) => H.id), Be = Ie.map((H) => H.label || H.id), Ae = Be.join(" + ") || "纯写实", I = {
      ...F.composeEnvelope(Re),
      labelText: Ae
    }, U = v(ke), t = I.hasFantasy ? "fantasy" : "realistic", B = {
      ...U,
      worldDomain: t,
      worldDomainLabel: Ae,
      domainSubTone: Ee.length > 1 ? "multi_pack" : U.domainSubTone,
      domainSubToneLabel: Ee.length > 1 ? "多世界拼装" : U.domainSubToneLabel,
      activeWorldPacks: Ee,
      worldPackLabels: Be
    }, O = Q(
      C.round || we.回合 || ae.round || "R01",
      C.init || C.initiativeRaw || we.回合 || ""
    ), e = ui(re), r = String(se.地点 || ae.loc || "").trim(), h = (ae.seed ?? 0) >>> 0 || A.hash32(`${O.roundTag}|${r}|${ye.length || 1}`), s = (ae.geneSeed ?? 0) >>> 0 || h, o = (ae.recipeSalt ?? 0) >>> 0, l = !!ae.chaosMix, n = A.isObj(ae.recipeLock) ? ae.recipeLock : {}, i = Array.isArray(C.statuses) ? C.statuses : [], d = i.filter((H) => H.side === "ally"), M = i.filter((H) => H.side === "foe"), m = Array.isArray(ae.actors) ? ae.actors : [], _ = [], S = [], k = /* @__PURE__ */ new Set(), T = /* @__PURE__ */ new Set(), R = Object.keys(fe).length > 0 || Object.keys(be).length > 0 || Object.keys(pe).length > 0;
    if (m.length > 0 && !W.rawFightText && !R)
      for (const H of m) {
        const te = (H.side === "ally" ? d : M).find(
          (oe) => H.name && (oe.actorName || oe.name) === H.name
        ) || (H.id === "hero" ? d[0] ?? null : null), ne = _e(
          H.name || (te == null ? void 0 : te.actorName) || (te == null ? void 0 : te.name) || (H.side === "ally" ? "主角" : "敌影"),
          "",
          H.side,
          {
            id: H.id,
            isHero: H.id === "hero",
            isSwarm: H.isSwarm || H.sprite === "swarm",
            swarmProfile: H.swarmProfile,
            isSentient: H.isSentient,
            sizeClass: H.sizeClass,
            altitude: H.altitude,
            countCur: H.countCur,
            countMax: H.countMax,
            fallbackHp: H.hp ?? (te == null ? void 0 : te.hp) ?? Math.round((H.maxHp || (te == null ? void 0 : te.maxHp) || 40) * ((H.hpPct ?? 100) / 100)),
            fallbackMaxHp: H.maxHp || (te == null ? void 0 : te.maxHp) || 40,
            fallbackAc: H.ac,
            fallbackTag: H.tag || (te == null ? void 0 : te.tag) || "",
            heroShield: H.shield || 0,
            fallbackShield: H.shield || 0,
            heroVehicle: H.vehicle || 0,
            fallbackVehicle: H.vehicle || 0,
            weaponText: H.id === "hero" ? W.heroWeapon || H.weapon || "" : H.weapon || "",
            seedSalt: s
          }
        );
        H.side === "ally" && _.length < 3 ? _.push(ne) : H.side === "foe" && S.length < 3 && S.push(ne);
      }
    else {
      const H = d[0], te = String(
        fe.姓名 || (H == null ? void 0 : H.actorName) || (H == null ? void 0 : H.name) || "主角"
      ).trim();
      k.add(te), k.add("主角");
      const ne = Object.entries(fe).some(([me, Oe]) => {
        if (!/底线/.test(me)) return !1;
        const ze = String(Oe ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
        return ze ? He(ze[1], 1) / Math.max(1, He(ze[2], 1)) <= 0.3 : !1;
      }), oe = e.debuffs.map((me) => me.dotPerTurn > 0 ? `${me.name}-${me.dotPerTurn}/轮` : me.name).join("·"), ge = [(H == null ? void 0 : H.tag) || "", oe].filter(Boolean).join("·");
      _.push(
        _e(te, "", "ally", {
          id: "hero",
          isHero: !0,
          fallbackHp: fe.生命值 ?? (H == null ? void 0 : H.hp) ?? 24,
          fallbackMaxHp: fe.最大生命值 ?? (H == null ? void 0 : H.maxHp) ?? 24,
          fallbackAc: He(fe.护甲等级AC, 13) + e.acBonus,
          fallbackDc: He(fe.异常DC, 12) + e.dcBonus,
          fallbackTag: ge,
          heroShield: e.shieldPoints,
          heroVehicle: e.vehiclePoints,
          weaponText: String(fe.当前武器 || ""),
          armorText: String(fe.当前防具 || ""),
          roleEntry: String(fe.职业与等级 || ""),
          hasDebuff: e.debuffs.length > 0,
          baselineLow: ne,
          seedSalt: s
        })
      );
      for (const [me, Oe] of Object.entries(pe))
        _.length >= 3 || k.has(me) || (k.add(me), _.push(
          _e(me, Oe, "ally", {
            id: `ally_${_.length}`,
            roleEntry: String(Le[me] ?? x[me] ?? ""),
            hasRolesRoot: Object.keys(Le).length + Object.keys(x).length > 0,
            seedSalt: s
          })
        ));
      for (const me of d.slice(1)) {
        const Oe = me.actorName || me.name || "";
        !Oe || _.length >= 3 || k.has(Oe) || (k.add(Oe), _.push(
          _e(Oe, "", "ally", {
            id: `ally_${_.length}`,
            fallbackHp: me.hp,
            fallbackMaxHp: me.maxHp,
            fallbackTag: me.tag,
            roleEntry: String(Le[Oe] ?? x[Oe] ?? ""),
            seedSalt: s
          })
        ));
      }
      for (const [me, Oe] of Object.entries(be))
        S.length >= 3 || T.has(me) || (T.add(me), S.push(
          _e(me, Oe, "foe", {
            id: `foe_${S.length}`,
            roleEntry: String(Le[me] ?? ""),
            seedSalt: s
          })
        ));
      for (const me of M) {
        const Oe = me.actorName || me.name || "";
        !Oe || S.length >= 3 || T.has(Oe) || (T.add(Oe), S.push(
          _e(Oe, "", "foe", {
            id: `foe_${S.length}`,
            fallbackHp: me.hp,
            fallbackMaxHp: me.maxHp,
            fallbackTag: me.tag,
            roleEntry: String(Le[Oe] ?? ""),
            seedSalt: s
          })
        ));
      }
    }
    _.length || _.push(
      _e("主角", "", "ally", { id: "hero", isHero: !0, seedSalt: s })
    ), S.length || S.push(_e("敌影", "", "foe", { id: "foe_0", seedSalt: s }));
    const D = Math.max(ye.length, ie.length, 1), p = ae.allowUnboundedBeats ? D : Math.min(6, D), E = (H, te, ne = -1) => {
      for (let oe = 0; oe < H.length; oe++) {
        if (oe === ne) continue;
        const ge = H[oe], me = (ge == null ? void 0 : ge.name) ?? "";
        if (me && me.length >= 2 && te.includes(me)) return oe;
      }
      return -1;
    }, c = _.map((H) => H.hp), f = _.map((H) => H.shield), b = _.map((H) => H.vehicle), K = S.map((H) => H.hp), y = S.map((H) => H.shield), P = S.map((H) => H.vehicle), Y = _.map(() => !1), G = S.map(() => !1);
    if (X && !W.rawFightText) {
      const H = A.isObj(X.主角) ? X.主角 : {}, te = ui(X.状态Buff), ne = A.isObj(X.战斗) ? X.战斗 : {}, oe = A.isObj(ne.友方) ? ne.友方 : {}, ge = A.isObj(ne.敌方) ? ne.敌方 : {};
      _.forEach((me, Oe) => {
        if (me.isHero && typeof H.生命值 == "number")
          c[Oe] = A.clamp(He(H.生命值, me.hp), 0, me.maxHp), f[Oe] = te.shieldPoints, b[Oe] = te.vehiclePoints, Y[Oe] = !0;
        else if (oe[me.name] !== void 0) {
          const ze = _e(me.name, oe[me.name], "ally", {
            fallbackHp: me.hp,
            fallbackMaxHp: me.maxHp
          });
          c[Oe] = ze.hp, f[Oe] = ze.shield, b[Oe] = ze.vehicle, Y[Oe] = !0;
        }
      }), S.forEach((me, Oe) => {
        if (ge[me.name] !== void 0) {
          const ze = _e(me.name, ge[me.name], "foe", {
            fallbackHp: me.hp,
            fallbackMaxHp: me.maxHp
          });
          K[Oe] = ze.hp, y[Oe] = ze.shield, P[Oe] = ze.vehicle, G[Oe] = !0;
        }
      });
    }
    if (!!(W.rawFightText || R || i.length > 0) && ye.length > 0)
      for (let H = p - 1; H >= 0; H--) {
        const te = ye[H] ?? {}, ne = fi(te.roll || te.formula, te.result), oe = Ei(te.dmg ?? te.dmgRaw);
        if (oe.total <= 0) continue;
        let ge = String(te.move || "").trim(), me = String(te.actorName || "").trim();
        if (!me && /[·•]/.test(ge)) {
          const qe = ge.split(/[·•]/), Te = (qe[0] ?? "").trim(), De = te.side === "foe" ? S : _;
          (E(De, Te) >= 0 || te.isCompanion || te.side === "foe" && S.length > 1) && (me = Te, ge = qe.slice(1).join("·").trim() || ge);
        }
        const Oe = `${me} ${ge} ${te.result || ""}`, ze = !!(te.isDotTick || /持续结算|DOT结算|灼烧结算|中毒结算|流血结算|\[[^\]]*DOT[^\]]*\]/i.test(Oe)), Ze = /护盾|护罩|屏障|结界|铁壁|架盾|援护/.test(Oe), je = !ze && !Ze && (oe.isPlusSign || /治疗|包扎|急救|圣愈|恢复/.test(Oe)), Je = !ze && !je && /全体|群体|范围|横扫|震荡波|齐射|箭雨|手雷|燃烧瓶|爆破|AOE/i.test(Oe);
        if (ze) {
          const qe = me || Oe, Te = E(_, qe), De = E(S, qe);
          if (Te >= 0 && De < 0) {
            const $e = _[Te];
            !Y[Te] && $e && (c[Te] = Math.min(
              $e.maxHp,
              (c[Te] ?? 0) + oe.total
            ));
          } else if (De >= 0 && Te < 0) {
            const $e = S[De];
            !G[De] && $e && (K[De] = Math.min(
              $e.maxHp,
              (K[De] ?? 0) + oe.total
            ));
          } else if (te.side === "foe") {
            const $e = _[0];
            !Y[0] && $e && (c[0] = Math.min($e.maxHp, (c[0] ?? 0) + oe.total));
          } else {
            const $e = S[0];
            !G[0] && $e && (K[0] = Math.min($e.maxHp, (K[0] ?? 0) + oe.total));
          }
        } else if (je) {
          const qe = te.side === "foe", Te = qe ? S : _, De = qe ? G : Y, $e = qe ? K : c, Ne = Math.max(0, E(Te, me || Oe)), Ge = E(Te, `${ge} ${te.result || ""}`, Ne), Ye = Ge >= 0 ? Ge : Ne, xe = $e[Ye] ?? 0;
          !De[Ye] && xe > 0 && ($e[Ye] = Math.max(1, xe - oe.total));
        } else if (ne.outcome !== "miss" && ne.outcome !== "fumble" && !oe.isPlusSign) {
          const qe = String(te.dmg ?? te.dmgRaw ?? ""), Te = /敌方?自伤|敌反伤|敌受反噬/.test(qe), De = /(?:我方?|主角)自伤/.test(qe);
          if (Te ? !0 : De ? !1 : te.side === "ally" && !oe.isSelfReflect || te.side === "foe" && oe.isSelfReflect)
            if (Je)
              S.forEach((Ne, Ge) => {
                G[Ge] || (K[Ge] = Math.min(Ne.maxHp, (K[Ge] ?? 0) + oe.total));
              });
            else {
              const Ne = Math.max(0, E(S, Oe)), Ge = S[Ne];
              !G[Ne] && Ge && (K[Ne] = Math.min(Ge.maxHp, (K[Ne] ?? 0) + oe.total));
            }
          else if (Je)
            _.forEach((Ne, Ge) => {
              Y[Ge] || (c[Ge] = Math.min(Ne.maxHp, (c[Ge] ?? 0) + oe.total));
            });
          else {
            const Ne = Math.max(0, E(_, Oe)), Ge = _[Ne];
            !Y[Ne] && Ge && (c[Ne] = Math.min(Ge.maxHp, (c[Ne] ?? 0) + oe.total));
          }
        }
      }
    const u = [], $ = [];
    for (let H = 0; H < p; H++) {
      const te = ye[H] ?? {}, ne = ie[H] ?? {}, oe = te.side === "foe" || ne.side === "foe" ? "foe" : "ally", ge = !!(te.isCompanion || ne.isCompanion);
      let me = String(te.move || ne.move || "攻击").trim(), Oe = String(te.actorName || "").trim();
      if (!Oe && /[·•]/.test(me)) {
        const Qe = me.split(/[·•]/), st = (Qe[0] ?? "").trim(), Rt = Qe.slice(1).join("·").trim(), vt = E(oe === "ally" ? _ : S, st) >= 0, Wt = A.isObj(ee.器物志) ? ee.器物志 : {}, bi = A.isObj(ee.道具) ? ee.道具 : {}, Ct = !vt && (Object.keys(Wt).some(
          (Et) => Et && (Et === st || At(Et) === st || st.includes(At(Et)))
        ) || Object.keys(bi).some(
          (Et) => Et && (Et === st || At(Et) === st || st.includes(At(Et)))
        ));
        (vt || !Ct && (ge || oe === "foe" && S.length > 1)) && (Oe = st, me = Rt || me);
      }
      const ze = me, Ze = te.roll || te.formula || "", je = te.dmg ?? te.dmgRaw, Je = `${Oe} ${ze} ${te.result || ""} ${je ?? ""}`, qe = oe === "ally" ? _ : S, Te = oe === "ally" ? S : _;
      let De = typeof ne.atkIdx == "number" ? A.clamp(ne.atkIdx, 0, qe.length - 1) : 0;
      if (W.rawFightText || typeof ne.atkIdx != "number") {
        const Qe = E(qe, Oe || Je);
        Qe >= 0 ? De = Qe : oe === "ally" && ge && _.length > 1 ? De = 1 + H % (_.length - 1) : oe === "foe" && (De = H % S.length);
      }
      const $e = qe[De] ?? qe[0] ?? _[0], Ne = fi(Ze, te.result), Ge = Ei(je ?? ne.dmgNum), Ye = ne.artifact !== void 0 ? ne.artifact : N(
        $e.isHero ? fe : null,
        ee,
        ze,
        !!(oe === "ally" && $e.isHero)
      ), xe = Object.entries(Ke).find(
        ([Qe]) => Qe && (ze.includes(Qe) || Qe.includes(ze))
      ), it = [xe ? String(xe[1] ?? "") : "", $e.actionPipe || "", $e.weaponText || ""].filter(Boolean).join(" "), ve = Me(
        ze,
        te.result || "",
        `${ze}|${$e.name}`,
        t,
        Ye,
        it,
        I
      ), rt = !!(ne.isDotTick || te.isDotTick || ve.mech === "DOT" || /持续结算|DOT结算|灼烧结算|中毒结算|流血结算/.test(Je)), Lt = ve.topology === "support" || Ge.isPlusSign || /治疗|包扎|急救|圣愈|护盾|援护|恢复/.test(Je), Dt = !Lt && !rt && !!(ne.isAoe || ve.mech === "AOE" || /全体|群体|范围|横扫|震荡波|齐射|箭雨|手雷|燃烧瓶|爆破|AOE/i.test(Je)), $t = !Lt && !rt && !Dt && !!(ne.isMultiHit || ve.mech === "连击" || /连斩|连击|连射|三连|双连|乱舞|多段|速射/.test(Je));
      let Mt = oe === "ally" ? "foe" : "ally", _t = Te, lt = typeof ne.defIdx == "number" ? A.clamp(ne.defIdx, 0, _t.length - 1) : -1, wt = "foe_single";
      if (rt) {
        const Qe = Oe || Je, st = E(_, Qe), Rt = E(S, Qe);
        st >= 0 && Rt < 0 ? (Mt = "ally", _t = _, lt = st) : Rt >= 0 && st < 0 ? (Mt = "foe", _t = S, lt = Rt) : (Mt = oe === "ally" ? "foe" : "ally", _t = Mt === "foe" ? S : _, lt < 0 && (lt = 0)), wt = "foe_single";
      } else if (Lt) {
        Mt = oe, _t = qe;
        const Qe = typeof ne.assistIdx == "number" ? A.clamp(ne.assistIdx, 0, qe.length - 1) : E(qe, `${ze} ${te.result || ""}`, De);
        Qe >= 0 && Qe !== De ? (lt = Qe, wt = "ally_assist") : (lt = De, wt = "self");
      } else if (Ge.isSelfReflect) {
        const Qe = String(je ?? ""), st = /敌方?自伤|敌反伤|敌受反噬/.test(Qe), Rt = /(?:我方?|主角)自伤/.test(Qe);
        if (Mt = st ? "foe" : Rt ? "ally" : oe, _t = Mt === "foe" ? S : _, Mt === oe)
          lt = De;
        else if (lt < 0 && (lt = E(_t, Je)), lt < 0) {
          const Ht = _t.findIndex(
            (vt, Wt) => (Mt === "foe" ? K[Wt] ?? 0 : c[Wt] ?? 0) > 0
          );
          lt = Ht >= 0 ? Ht : 0;
        }
        wt = "foe_single";
      } else {
        if (lt < 0 && (lt = E(_t, Je)), lt < 0 && Ne.vsType === "AC" && Ne.targetVal !== null) {
          const Qe = _t.findIndex(
            (st, Rt) => st.ac === Ne.targetVal && (Mt === "foe" ? K[Rt] ?? 0 : c[Rt] ?? 0) > 0
          );
          Qe >= 0 && (lt = Qe);
        }
        if (lt < 0) {
          const Qe = _t.findIndex(
            (st, Rt) => (Mt === "foe" ? K[Rt] ?? 0 : c[Rt] ?? 0) > 0
          );
          lt = Qe >= 0 ? Qe : 0;
        }
        ne.actionTopology === "status_control" ? wt = "status_control" : Ye != null && Ye.fieldHazard ? wt = "field_deploy" : ve.topology === "status_control" && Ge.total === 0 || /眩晕|束缚|缴械|破甲|嘲讽|威慑|定身|封锁/.test(`${ze} ${te.result || ""}`) && Ge.total === 0 ? wt = "status_control" : Dt ? wt = "foe_aoe" : wt = "foe_single";
      }
      const Bt = _t[lt] ?? _t[0] ?? S[0], ti = Ne.vsType === "AC" && Ne.targetVal !== null ? Ne.targetVal : Bt.ac, It = Ze || te.result ? Ne.outcome : ne.outcome || "hit", gt = wt === "self", jt = wt === "ally_assist", Vt = wt === "status_control", ii = Vt ? ((Z = `${ze} ${te.result || ""}`.match(
        /眩晕|束缚|缴械|破甲|嘲讽|威慑|定身|压制|封锁|驱散/
      )) == null ? void 0 : Z[0]) ?? "控制" : "", Pt = typeof ne.dmgNum == "number" ? Math.max(0, ne.dmgNum) : Ge.total, Yt = !!(ne.trueDmg || ve.mech === "穿盾真伤" || /穿盾真伤|穿盾|真伤|无视护盾/.test(Je)), zt = $t ? ne.hitCount || 3 : 1, xt = wt === "foe_aoe" ? _t.map((Qe, st) => st).filter(
        (Qe) => (Mt === "foe" ? K[Qe] ?? 0 : c[Qe] ?? 0) > 0 || Qe === lt
      ) : [lt], li = {
        allyHp: [...c],
        allySh: [...f],
        allyVh: [...b],
        foeHp: [...K],
        foeSh: [...y],
        foeVh: [...P]
      }, ue = Mt === "foe" ? K : c, Ue = Mt === "foe" ? y : f, tt = Mt === "foe" ? P : b, nt = Fe(Bt, ue[lt] ?? 0), We = $.map((Qe) => ({ ...Qe }));
      let ot = null;
      Ye != null && Ye.fieldHazard && It !== "fumble" && (ot = { ...Ye.fieldHazard, targetSide: Mt, targetIdx: lt, bornBeat: H }, $.push(ot));
      const dt = $.map((Qe) => ({ ...Qe }));
      let ct = null, Ce = "normal", St = 0, ut = !1, mt = 0, Kt = !1, Tt = 0, at = !1;
      const yt = [];
      if (gt || jt) {
        const Qe = ve.form === "护盾" || /护盾|护罩|屏障|结界|铁壁|架盾|援护/.test(Je);
        Ce = Qe ? "support_shield" : "support_heal", Qe ? Ue[lt] = Math.min(36, (Ue[lt] ?? 0) + Math.max(4, Pt)) : ue[lt] = Math.min(Bt.maxHp, (ue[lt] ?? 0) + Math.max(2, Pt));
      } else if (It === "miss" || It === "fumble")
        ne.missKind ? (ct = ne.missKind, Ce = ne.missKind) : It === "fumble" ? (ct = "fumble", Ce = "fumble") : Ne.vsType === "DC" ? (ct = "resist", Ce = "resist") : /格挡|招架|弹开|抵挡|偏斜|BLOCK|DEFLECT|PARRY/i.test(te.result || "") ? (ct = "deflect", Ce = "deflect") : /闪避|躲避|躲开|DODGE|EVADE/i.test(te.result || "") ? (ct = "dodge", Ce = "dodge") : ti >= 15 || Ne.margin !== null && Ne.margin >= -3 ? (ct = "deflect", Ce = "deflect") : (ct = "dodge", Ce = "dodge");
      else if (Vt)
        Ce = "status_apply";
      else if (ve.form === "异变" && Pt === 0)
        Ce = "warp_apply";
      else {
        for (const Qe of xt) {
          let st = Pt;
          if (Yt || rt)
            Qe === lt && Yt && (Ce = "true_dmg");
          else {
            const Ct = Ue[Qe] ?? 0;
            if (Ct > 0 && st > 0) {
              const Et = Math.min(Ct, st);
              Ue[Qe] = Ct - Et, st -= Et, Qe === lt && (St = Et, Ue[Qe] === 0 && (ut = !0));
            }
            const oi = tt[Qe] ?? 0;
            if (oi > 0 && st > 0) {
              const Et = Math.min(oi, st);
              tt[Qe] = oi - Et, st -= Et, Qe === lt && (mt = Et, tt[Qe] === 0 && (Kt = !0));
            }
          }
          const Rt = ue[Qe] ?? 0, Ht = _t[Qe], vt = !ne.lethal && (R || i.length > 0) && Ht && Ht.hp > 0 ? 1 : 0, Wt = ne.lethal && Qe === lt ? 0 : Math.max(vt, Rt - st), bi = Math.max(0, Rt - Wt);
          ue[Qe] = Wt, Qe === lt && (Tt = bi), Rt > 0 && Wt === 0 && (at = !0, yt.push(Qe));
        }
        !Yt && !rt ? St > 0 && mt === 0 && Tt === 0 && !ut ? Ce = "shield_absorb" : Kt ? Ce = "vehicle_break" : ut ? Ce = "shield_break" : mt > 0 && Tt === 0 && (Ce = "vehicle_absorb") : rt && (Ce = "dot_tick");
      }
      const pt = Fe(Bt, ue[lt] ?? 0), ft = Bt.isSwarm && !gt && !jt && !Vt && It !== "miss" && It !== "fumble" ? Math.max(0, nt - pt) : 0, Gt = {
        allyHp: [...c],
        allySh: [...f],
        allyVh: [...b],
        foeHp: [...K],
        foeSh: [...y],
        foeVh: [...P]
      }, Qt = [];
      if ($t && Pt > 0) {
        const Qe = Math.max(1, Math.floor(Pt / zt));
        let st = Pt;
        for (let Rt = 0; Rt < zt; Rt++) {
          const Ht = Rt === zt - 1 ? Math.max(1, st) : Qe;
          st -= Ht, Qt.push(Ht);
        }
      }
      const Ut = Math.max(1, Bt.maxHp), Xt = A.clamp(Pt / Ut, 0, 1.5);
      let Ft = typeof ne.intensityOverride == "number" ? ne.intensityOverride : 1;
      typeof ne.intensityOverride != "number" && (It === "miss" || It === "fumble" ? Ft = 0 : rt || Vt || Ce === "warp_apply" ? Ft = 1 : gt || jt ? Ft = Xt >= 0.3 ? 2 : 1 : at || Xt >= 0.55 ? Ft = 3 : It === "crit" || Xt >= 0.3 || ut || Kt || ft >= 2 ? Ft = 2 : Xt >= 0.12 ? Ft = 1 : Ft = 0);
      const Hi = ve.mech || (Yt ? "穿盾真伤" : rt ? "DOT" : Dt ? "AOE" : $t ? "连击" : "单体"), pl = {
        form: ve.form,
        elem: ve.elem,
        mech: Hi,
        explicit: ve.explicitOrtho,
        rawTag: `[${ve.form}/${ve.elem}/${Hi}]`
      }, Ri = ze.match(/(?:MP|魔力|精力)\s*[-－]\s*(\d+)|耗蓝\s*(\d+)/i), $i = Ri ? He(Ri[1] || Ri[2], 0) : 0, _l = Object.keys(Ke).find(
        (Qe) => Qe && ze.includes(At(Qe))
      ), wl = $i > 0 || !!_l || /主动技|奥义|战技|法术/.test(ze), Vi = (h ^ Math.imul(H + 1, 2654435761) ^ Math.imul(o, 2246822519)) >>> 0, Kl = Ye ? `${Ye.rawName || ""} ${Ye.name || ""} ${Ye.desc || ""}` : "", El = `${ze} ${te.result || ""} ${it} ${Kl}`, Yi = ne.weaponVariant || ve.weaponVariant || "", qt = Yi ? le(Yi) : null, ni = qt ? {
        id: qt.id,
        label: qt.label,
        explicit: !0,
        isCustom: !!qt.isCustom,
        customVariant: qt.customVariant || null
      } : he(ve.weaponKey, El, t, Vi), Xi = A.clamp(Math.round(Ft), 0, hi.length - 1), kl = hi[Xi] ?? hn;
      u.push({
        bIdx: H,
        side: oe,
        targetSide: Mt,
        atkIdx: De,
        defIdx: lt,
        targetIdxs: xt,
        killedIdxs: yt,
        actionTopology: wt,
        isSelf: gt,
        isAssist: jt,
        isControl: Vt,
        controlLabel: ii,
        mpCost: $i,
        isActiveSkill: wl,
        isCompanion: ge,
        actorName: Oe || $e.name,
        atkName: Oe || $e.name,
        defName: Bt.name,
        move: ze,
        roll: Ne,
        rollTotal: Ne.total,
        outcome: It,
        missKind: ct,
        defenseEvent: Ce,
        orthoTags: pl,
        routeTier: ve.routeTier,
        weaponKey: qt ? qt.weaponKey : ve.weaponKey,
        weaponLabel: ve.weaponLabel,
        weaponVariant: ni.id,
        weaponVariantLabel: ni.label,
        weaponVariantExplicit: ni.explicit,
        customWeaponVariant: ni.customVariant || null,
        vfxType: ne.trajectory || ve.trajectory,
        baseTrajectory: ne.trajectory || ve.trajectory,
        baseMaterial: ne.material || ve.material,
        baseCadence: ne.cadence || ve.cadence,
        toneKey: ne.toneOverride || ne.toneKey || ve.toneKey,
        isAoe: wt === "foe_aoe",
        isMultiHit: $t,
        hitCount: zt,
        multiParts: Qt,
        isSubEntityVolley: !!(Ye != null && Ye.subEntities),
        isDotTick: rt,
        artifact: Ye,
        swarmLoss: ft,
        spawnedHazard: ot,
        hazardsBefore: We,
        hazardsAfter: dt,
        dmg: Pt,
        dmgParts: Ge.parts,
        dmgRatio: Xt,
        hpDmg: Tt,
        shieldAbsorb: St,
        shieldBroken: ut,
        vehicleAbsorb: mt,
        vehicleBroken: Kt,
        fullAbsorb: Ce === "shield_absorb" || Ce === "vehicle_absorb",
        trueDmg: Yt,
        killed: at,
        zeroHpBehavior: at ? Bt.zeroHpBehavior : null,
        targetAc: ti,
        intensityTier: Xi,
        intensity: kl,
        pre: li,
        post: Gt,
        beatSeed: Vi
      });
    }
    const V = String(se.地点 || ae.loc || "").trim(), q = String(
      se.地点简记 || se.场景简记 || ae.locSummary || ""
    ).trim(), J = String(se.时间 || ae.time || "").trim(), j = Bi(V, q, J, ae);
    return {
      context: {
        floorId: typeof W.floorId == "number" ? W.floorId : -1,
        kind: "combat",
        seed: h,
        geneSeed: s,
        loc: V,
        locSummary: q,
        time: J,
        indoor: j.indoor,
        activeWorldPacks: Ee,
        worldPackLabels: Be,
        worldDomain: t,
        worldDomainLabel: B.worldDomainLabel,
        domainSubTone: B.domainSubTone,
        domainSubToneLabel: B.domainSubToneLabel,
        domainConfidence: B.confidence,
        domainInfo: B,
        adapterId: Ee.join("+"),
        adapterLabel: Ae,
        propStyle: j.propStyle,
        biome: j.biome,
        weather: j.weather,
        atmo: j.atmo,
        round: O,
        initiativeSide: O.initiativeSide
      },
      roster: { allies: _, foes: S },
      timeline: {
        events: u,
        beatMs: u.length === 1 ? 1560 : 1480
      },
      delta: {
        beatCount: u.length,
        totalAllyDmg: u.filter((H) => H.side === "ally" && !H.isSelf && !H.isAssist).reduce((H, te) => H + te.dmg, 0),
        totalFoeDmg: u.filter((H) => H.side === "foe" && !H.isSelf && !H.isAssist).reduce((H, te) => H + te.dmg, 0),
        kills: u.filter((H) => H.killed).map((H) => `${H.defName}(B${H.bIdx + 1})`),
        breaks: u.filter((H) => H.shieldBroken || H.vehicleBroken).map((H) => `${H.defName}:${H.vehicleBroken ? "爆甲" : "破盾"}`),
        hazardsDeployed: u.filter(
          (H) => H.spawnedHazard !== null
        ).map((H) => `${H.spawnedHazard.label}(B${H.bIdx + 1})`)
      },
      control: {
        parserVersion: Zi,
        seed: h,
        geneSeed: s,
        recipeSalt: o,
        chaosMix: l,
        recipeLock: n
      }
    };
  }
  return {
    PARSER_VER: Zi,
    ORTHO_AXES: zl,
    DOMAIN_LABELS: Ci,
    SUBTONE_LABELS: el,
    WEAPON_ARCHETYPES: si,
    WEAPON_VARIANTS: Oi,
    INTENSITY_PROFILES: hi,
    ITEM_MODE_LABELS: xi,
    STACK_STYLE_LABELS: vi,
    extractOrthoTags: Qi,
    detectWorldDomain: v,
    resolveWeaponArchetype: z,
    resolveWeaponVariant: he,
    findWeaponVariantOwner: le,
    parseRollFormula: fi,
    parseDamageBreakdown: Ei,
    parseItemProfile: N,
    resolveSemantics: Me,
    normalizeCombatScene: Ve,
    parseRawFightBlock: Pe,
    calcLiveSwarmCount: Fe
  };
}
const nl = {
  ruins: { label: "古遗迹", weather: "dust" },
  forest: { label: "迷雾林", weather: "rain" },
  town: { label: "石砌镇", weather: "dust" },
  mountain: { label: "雪山脊", weather: "snow" },
  castle: { label: "黑曜堡", weather: "embers" }
}, ki = [
  "ruins",
  "forest",
  "town",
  "mountain",
  "castle"
], ol = {
  rain: "细雨",
  snow: "飞雪",
  embers: "余烬",
  fog: "薄雾",
  dust: "浮尘"
}, un = {
  day: "昼",
  dusk: "暮",
  night: "夜",
  war: "烽"
}, sl = ["day", "dusk", "night", "war"], bt = {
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
}, di = {
  snap: { key: "snap", windEnd: 0.2, hitCut: 0.22, actDur: 0.36, label: "瞬发" },
  standard: { key: "standard", windEnd: 0.3, hitCut: 0.34, actDur: 0.42, label: "标准" },
  heavy_charge: { key: "heavy_charge", windEnd: 0.44, hitCut: 0.48, actDur: 0.36, label: "蓄力" },
  delayed_burst: { key: "delayed_burst", windEnd: 0.34, hitCut: 0.5, actDur: 0.38, label: "延迟" }
}, mn = {
  key: "standard",
  windEnd: 0.3,
  hitCut: 0.34,
  actDur: 0.42,
  label: "标准"
}, yn = {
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
}, Mn = Object.keys(bt.trajectory).filter(
  (g) => !["wrap_shield", "support_beam", "status_seal"].includes(g)
), Sn = Object.keys(bt.material), al = Object.keys(bt.windup), rl = Object.keys(bt.impact).filter((g) => g !== "none"), cl = Object.keys(bt.aftermath), fl = Object.keys(bt.modifier), gn = Object.keys(di);
function hl(g) {
  return g === "ruins" || g === "forest" || g === "town" || g === "mountain" || g === "castle";
}
function Rn(g) {
  return g === "day" || g === "dusk" || g === "night" || g === "war";
}
function ai(g, a, w) {
  if (!a || a.length === 0) return [...g];
  const A = g.filter((F) => a.includes(F));
  return A.length > 0 ? A : [...w];
}
function bn(g) {
  const {
    kernel: a,
    vfxExt: w,
    parser: A,
    worldAdapters: F,
    spriteBank: v = null,
    stageHooks: le = null
  } = g;
  let he = null, z = null, Q = null, N = 0, de = 0;
  function Me(t, B, O, e, r, h, s = {}) {
    if (!B || !t) return !1;
    he || (he = Ii());
    const o = typeof s.progress == "number" ? $l(B, s.progress) : B, l = s.renderP ?? 2, n = he.renderToBuffer(o, {
      pixelScale: l,
      progress: s.progress,
      timeSec: s.tSec,
      outlineMode: s.outlineMode !== void 0 ? s.outlineMode : o.outlineMode,
      outlineRatio: o.outlineRatio || 0.2
    });
    if (!n || !n.width || !n.height || (z || (z = a.createOffscreen(n.width, n.height)), !z)) return !1;
    (z.width !== n.width || z.height !== n.height) && (z.width = n.width, z.height = n.height);
    const i = z.getContext("2d");
    if (!i) return !1;
    (!Q || N !== n.width || de !== n.height) && (Q = i.createImageData(n.width, n.height), N = n.width, de = n.height), Q.data.set(n.data), i.putImageData(Q, 0, 0);
    const d = Math.min(r / (o.stageW || 24), h / (o.stageH || 24)), M = Math.max(4, Math.round(n.width / l * d)), m = Math.max(4, Math.round(n.height / l * d));
    return t.save(), t.imageSmoothingEnabled = !1, t.translate(Math.round(O), Math.round(e)), s.flipX && t.scale(-1, 1), s.angleDeg && t.rotate(s.angleDeg * Math.PI / 180), typeof s.alpha == "number" && (t.globalAlpha = a.clamp(s.alpha, 0, 1)), t.drawImage(
      z,
      0,
      0,
      n.width,
      n.height,
      Math.round(-M * (s.pivotX ?? 0.5)),
      Math.round(-m * (s.pivotY ?? 0.5)),
      M,
      m
    ), t.restore(), !0;
  }
  function Se(t, B, O, e) {
    const r = e.customWeaponVariant;
    if (!r || !r.rig) return;
    const h = a.clamp(e.actP, 0, 1), s = e.dir || 1, o = e.fxCoord, l = r.motionPreset || "melee_sweep";
    let n = o.targetX, i = o.targetY - 20, d = 0;
    const M = s < 0;
    if (l === "melee_sweep") {
      const _ = a.easeOutExpo(a.clamp(h / 0.65, 0, 1));
      n = o.targetX - s * 8, i = o.targetY - 20, d = a.lerp(-78, 52, _);
    } else if (l === "thrust") {
      const _ = h < 0.45 ? a.easeOutExpo(h / 0.45) : 1 - a.easeInQuad((h - 0.45) / 0.55);
      n = a.lerp(o.fromX + s * 10, o.targetX, _), i = a.lerp(o.fromY - 19, o.targetY - 20, _), d = 0;
    } else if (l === "projectile") {
      const _ = a.easeOutQuad(a.clamp(h / 0.72, 0, 1));
      n = a.lerp(o.fromX + s * 12, o.targetX, _), i = a.lerp(o.fromY - 20, o.targetY - 20, _) - Math.sin(_ * Math.PI) * 8, d = 0;
    } else if (l === "beam_cast")
      n = o.fromX + s * 13, i = o.fromY - 22, d = -18 + Math.sin(h * Math.PI) * 14;
    else if (l === "shield_guard")
      n = o.targetX + s * 14, i = o.targetY - 20, d = 0;
    else if (l === "sky_drop") {
      const _ = a.easeInQuad(a.clamp(h / 0.5, 0, 1));
      n = o.targetX, i = a.lerp(2, o.targetY - 10, _), d = 90;
    }
    const m = h > 0.78 ? 1 - (h - 0.78) / 0.22 : 1;
    Me(
      t,
      r.rig,
      B + n * 2,
      O + i * 2,
      Math.round(44 * (e.sc || 1)),
      Math.round(44 * (e.sc || 1)),
      {
        progress: h,
        flipX: M,
        angleDeg: d,
        alpha: m,
        pivotX: 0.25,
        pivotY: 0.75
      }
    );
  }
  function ce(t, B, O, e, r, h) {
    const s = h.vfx;
    if (!s || !s.rig) return;
    const o = a.clamp(h.actP, 0, 1), l = h.fxCoord, n = l.targetX >= l.fromX ? 1 : -1;
    let i = B + l.targetX * 2, d = O + (l.targetY - 20) * 2, M = Math.round(52 * (h.sc || 1)), m = Math.round(52 * (h.sc || 1));
    if (s.anchor === "attacker")
      i = B + l.fromX * 2, d = O + (l.fromY - 20) * 2;
    else if (s.anchor === "projectile") {
      const _ = a.easeOutQuad(o);
      i = B + a.lerp(l.fromX + n * 10, l.targetX, _) * 2, d = O + a.lerp(l.fromY - 20, l.targetY - 20, _) * 2;
    } else s.anchor === "fullscreen" && (i = B + e * 0.5, d = O + r * 0.5, M = e, m = r);
    Me(t, s.rig, i, d, M, m, {
      progress: o,
      flipX: n < 0 && s.anchor === "projectile"
    });
  }
  function _e(t) {
    if (t) return String(t).trim();
    const B = F.getEnabledPackIds();
    if (B.length > 0) {
      const O = B.find((r) => r && r !== "realistic" && r !== "fantasy");
      if (O) return O.trim();
      const e = B[0];
      if (e) return e.trim();
    }
    return "";
  }
  function Pe(t, B) {
    if (!v) return null;
    const O = String(t || "").trim();
    if (!O) return null;
    const e = _e(B);
    if (typeof v.resolve == "function")
      return v.resolve(O, { scopeId: e });
    const r = yi(O);
    if (typeof v.get == "function") {
      const h = (e ? v.get(`${e}::${O}`) ?? (r ? v.get(`${e}::${r}`) : null) : null) ?? v.get(O) ?? (r ? v.get(r) : null) ?? null;
      if (h && (typeof h.drawSprite == "function" || h.rig))
        return h;
    }
    if (typeof v.getSpriteToken == "function") {
      const h = (e ? v.getSpriteToken(`${e}::${O}`) ?? (r ? v.getSpriteToken(`${e}::${r}`) : null) : null) ?? v.getSpriteToken(O) ?? (r ? v.getSpriteToken(r) : null) ?? null;
      if (h && h.rig)
        return h;
    }
    return null;
  }
  function Fe(t, B, O) {
    const e = F.composeEnvelope(t), r = e.hasFantasy ? "fantasy" : "realistic", h = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Map(), l = O instanceof Set ? O : /* @__PURE__ */ new Set();
    let n = null, i = 0;
    function d(m, _) {
      const S = [...m];
      for (let k = S.length - 1; k > 0; k--) {
        const T = Math.floor(_() * (k + 1)), R = S[k], D = S[T];
        R !== void 0 && D !== void 0 && (S[k] = D, S[T] = R);
      }
      return S;
    }
    function M(m, _, S) {
      var me, Oe, ze, Ze;
      const k = a.makeRng((m.beatSeed ^ B ^ 2654435761) >>> 0), T = S && typeof S == "object" ? S : {}, R = _ ? null : e, D = R && R.allowedMaterials && R.allowedMaterials.length > 0 ? R.allowedMaterials : Sn;
      let p, E, c, f, b, K, y;
      if (m.isDotTick)
        p = ["aura_ring", "converge"], E = ["point_burst"], c = [
          m.toneKey === "GREEN" ? "caustic_mist" : r === "fantasy" ? "thermal_flame" : "thermal_smoke"
        ], f = ["snap"], b = [m.toneKey === "GREEN" ? "toxic_bloom" : "flame_spire"], K = [m.toneKey === "GREEN" ? "acid_drip" : "embers_smoke"], y = ["std", "low_sweep"];
      else if (m.isSelf || m.isAssist)
        p = ["aura_ring", "converge"], E = [m.baseTrajectory], c = [m.baseMaterial], f = [m.baseCadence || "standard"], b = ["none"], K = ["crystal_shards", "shock_motes"], y = ["std"];
      else if (m.isControl)
        p = ["reticle_lock", "pulse_charge"], E = [m.baseTrajectory === "tether_lash" ? "tether_lash" : "status_seal"], c = [m.baseMaterial], f = ["snap"], b = ["shock_ring"], K = ["shock_motes", "sparks_chips"], y = ["std", "low_sweep"];
      else if (_)
        p = [...al], E = [...Mn], c = [...D], f = [...gn], b = [...rl], K = [...cl], y = [...fl];
      else {
        const je = m.baseTrajectory || "close_slash", Je = D.includes(m.baseMaterial) ? m.baseMaterial : D[0] ?? "steel", qe = {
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
        }, Te = {
          steel: ["cross_star", "shock_ring"],
          kinetic_shock: ["shock_ring", "cross_star"],
          thermal_smoke: ["flame_spire", "shock_ring"],
          thermal_flame: ["flame_spire", "cross_star"],
          cryo_shard: ["prism_shatter", "cross_star"],
          voltaic_arc: ["arc_web", "shock_ring"],
          caustic_mist: ["toxic_bloom", "shock_ring"],
          holy_light: ["cross_star", "prism_shatter"],
          shadow_void: ["shadow_rift", "arc_web"]
        }, De = {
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
        p = ai(qe[je] ?? al, R == null ? void 0 : R.allowedWindups, [
          "converge",
          "stance_brace"
        ]), E = ai(yn[je] ?? [je], R == null ? void 0 : R.allowedTrajectories, [je]), c = [Je], f = m.baseCadence ? [m.baseCadence, ...m.baseCadence === "snap" ? ["standard"] : ["snap"]] : ["standard", "snap"], b = ai(Te[Je] ?? rl, R == null ? void 0 : R.allowedImpacts, [
          "cross_star",
          "shock_ring"
        ]), K = ai(De[Je] ?? cl, R == null ? void 0 : R.allowedAftermaths, [
          "sparks_chips",
          "dust_debris"
        ]), y = ((me = m.orthoTags) == null ? void 0 : me.mech) === "连击" ? ["double_echo", "std", "low_sweep", "high_drop"] : [...fl];
      }
      const P = T.weaponVariant ? A.findWeaponVariantOwner(T.weaponVariant) : null;
      if (P && !T.trajectory) {
        const je = A.WEAPON_ARCHETYPES[P.weaponKey];
        je && bt.trajectory[je.trajectory] && (E = [je.trajectory]);
      }
      T.windup && bt.windup[T.windup] && (p = [T.windup]), T.trajectory && (bt.trajectory[T.trajectory] || F.getCustomTrajectory(T.trajectory)) && (E = [T.trajectory]), T.material && (bt.material[T.material] || F.getCustomMaterial(T.material)) && (c = [T.material]), T.cadence && di[T.cadence] && (f = [T.cadence]), T.impact && bt.impact[T.impact] && (b = [T.impact]), T.aftermath && bt.aftermath[T.aftermath] && (K = [T.aftermath]), T.modifier && bt.modifier[T.modifier] && (y = [T.modifier]);
      const Y = [];
      for (const je of E)
        for (const Je of c)
          for (const qe of f)
            for (const Te of b)
              for (const De of y)
                Y.push({ t: je, m: Je, c: qe, im: Te, md: De, sig: `${je}|${Je}|${qe}|${Te}|${De}` });
      const G = d(Y, k);
      let L = G.find(
        (je) => !h.has(je.sig) && !l.has(je.sig) && je.sig !== n
      );
      L || (L = G.find((je) => !h.has(je.sig) && je.sig !== n)), L || (i++, L = G.find((je) => je.sig !== n) ?? G[0]);
      const u = L ?? {
        t: "close_slash",
        m: "steel",
        c: "standard",
        im: "cross_star",
        md: "std",
        sig: "close_slash|steel|standard|cross_star|std"
      }, $ = d(p, k), V = d(K, k);
      let q = $[0] ?? "converge", J = V[0] ?? "sparks_chips";
      for (const je of $) {
        let Je = !1;
        for (const qe of V) {
          const Te = `${je}|${u.sig}|${qe}`;
          if (!s.has(Te)) {
            q = je, J = qe, Je = !0;
            break;
          }
        }
        if (Je) break;
      }
      const j = !h.has(u.sig);
      h.add(u.sig), s.add(`${q}|${u.sig}|${J}`), l.add(u.sig), n = u.sig;
      const Z = di[u.c] ?? mn, H = m.weaponKey === "shield_ward" || r === "fantasy" && (m.beatSeed & 1) === 1 ? "dome" : "bulwark", te = P ? P.weaponKey : m.weaponKey;
      let ne = P ? P.id : m.weaponVariant || "", oe = P ? P.label : m.weaponVariantLabel || "";
      const ge = (Oe = A.WEAPON_VARIANTS) == null ? void 0 : Oe[te];
      if (!P && !m.weaponVariantExplicit && ge && ge.length > 0) {
        let je = o.get(te);
        je || (je = /* @__PURE__ */ new Set(), o.set(te, je));
        const Je = d(ge, k), qe = Je.find((Te) => !je.has(Te.id)) ?? Je[0];
        qe && (ne = qe.id, oe = qe.label, je.add(qe.id));
      } else if (ne && te) {
        let je = o.get(te);
        je || (je = /* @__PURE__ */ new Set(), o.set(te, je)), je.add(ne);
      }
      return {
        windup: q,
        trajectory: u.t,
        material: u.m,
        cadenceKey: u.c,
        cadence: Z,
        impact: u.im,
        aftermath: J,
        modifier: u.md,
        shieldStyle: H,
        weaponKeyOverride: P ? P.weaponKey : "",
        weaponVariant: ne,
        weaponVariantLabel: oe,
        deckMeta: {
          primarySig: u.sig,
          uniqueInScene: j,
          primaryPoolSize: G.length,
          deckCycles: i
        },
        labels: {
          windup: bt.windup[q] ?? q,
          trajectory: bt.trajectory[u.t] ?? ((ze = F.getCustomTrajectory(u.t)) == null ? void 0 : ze.label) ?? u.t,
          material: bt.material[u.m] ?? ((Ze = F.getCustomMaterial(u.m)) == null ? void 0 : Ze.label) ?? u.m,
          cadence: Z.label,
          impact: bt.impact[u.im] ?? u.im,
          aftermath: bt.aftermath[J] ?? J,
          modifier: bt.modifier[u.md] ?? u.md,
          weaponVariant: oe
        }
      };
    }
    return {
      draw: M,
      getSummary: () => ({
        sceneUniquePrimary: h.size,
        sceneUniqueFull: s.size,
        persistentDrawn: l.size,
        deckCycles: i
      })
    };
  }
  function Ve(t) {
    const B = t.seed;
    let O = B % 5;
    t.archetype === "mech" ? O = 4 : t.archetype === "armored" || t.archetype === "boss" ? O = 1 : t.archetype === "spirit" && (O = 2);
    const e = O === 4 ? 4 : (B >>> 6) % 5, r = t.sizeClass === "colossal" || t.qualityTier >= 3 ? 2 : t.shield > 0 || t.vehicle > 0 || t.qualityTier >= 2 ? 1 : 0, h = {
      shoulder: (B >>> 11) % 8,
      head: (B >>> 14) % 12,
      glint: (B >>> 18) % 7,
      prop: (B >>> 21) % 8
    }, s = ["CYAN", "GOLD", "GREEN"], o = t.archetype === "slime" ? "GREEN" : t.archetype === "spirit" ? "VIOLET" : t.archetype === "mech" ? "CYAN" : t.side === "foe" ? (B & 3) === 0 ? "GOLD" : "RED" : s[(B >>> 24) % 3] ?? "CYAN";
    return { ...t, toneKey: o, frame: { chamfer: O, hatch: e, crown: r }, portrait: h };
  }
  function W(t, B, O, e) {
    const r = {
      ...O ?? {},
      loc: (e == null ? void 0 : e.loc) || (O == null ? void 0 : O.loc) || "",
      weather: (O == null ? void 0 : O.weather) || (e == null ? void 0 : e.weather) || void 0
    }, h = A.normalizeCombatScene({
      parsed: B,
      scene: r,
      statData: (e == null ? void 0 : e.statData) ?? (e == null ? void 0 : e.rawStat) ?? (O == null ? void 0 : O.statData),
      prevStat: (e == null ? void 0 : e.prevStat) ?? (e == null ? void 0 : e.prevStatData) ?? (O == null ? void 0 : O.prevStat) ?? null,
      heroWeapon: (e == null ? void 0 : e.heroWeapon) ?? "",
      rawFightText: O == null ? void 0 : O.rawFightText,
      floorId: typeof (e == null ? void 0 : e.floorId) == "number" ? e.floorId : -1
    }), s = h.context, o = h.control, l = ki[o.seed % ki.length] ?? "ruins", n = hl(s.propStyle) ? s.propStyle : hl(s.biome) ? s.biome : l;
    let i = s.weather && ol[s.weather] ? s.weather : nl[n].weather;
    s.indoor && (i === "rain" || i === "snow") && (i = "dust");
    const d = sl[(o.seed >>> 4) % sl.length] ?? "night", M = Rn(s.atmo) ? s.atmo : d, m = Fe(
      s.activeWorldPacks,
      (o.seed ^ Math.imul(o.recipeSalt ?? 0, 2654435761)) >>> 0,
      (O == null ? void 0 : O.deckHistory) instanceof Set ? O.deckHistory : null
    ), _ = h.timeline.events.map((k) => ({
      ...k,
      recipe: m.draw(k, o.chaosMix, o.recipeLock)
    })), S = m.getSummary();
    return {
      context: {
        ...s,
        biome: n,
        biomeLabel: nl[n].label,
        weather: i,
        weatherLabel: ol[i] ?? "浮尘",
        atmo: M,
        atmoLabel: un[M]
      },
      roster: {
        allies: h.roster.allies.map(Ve),
        foes: h.roster.foes.map(Ve)
      },
      timeline: {
        events: _,
        beatMs: h.timeline.beatMs
      },
      delta: h.delta,
      control: {
        ...o,
        deckSummary: S,
        perfTier: a.prefs.perfTier,
        paletteId: a.prefs.paletteId,
        enableInvertFlash: o.enableInvertFlash ?? !1,
        enableFrameBreak: o.enableFrameBreak ?? !0
      }
    };
  }
  function C(t) {
    return t.timeline.events.length * t.timeline.beatMs + 340;
  }
  function ae(t, B) {
    var s, o, l;
    const O = t.timeline.events, e = t.timeline.beatMs;
    let r = O.findIndex(
      (n) => n.intensityTier >= 2 || n.killed || n.shieldBroken || n.isAssist
    );
    r < 0 && (r = 0);
    const h = ((l = (o = (s = O[r]) == null ? void 0 : s.recipe) == null ? void 0 : o.cadence) == null ? void 0 : l.hitCut) ?? 0.4;
    return Math.min(r * e + Math.round(e * Math.min(0.85, h + 0.12)), B - 40);
  }
  function ee(t, B = !1) {
    const O = [], e = t.timeline.events, r = t.timeline.beatMs, h = {
      source: B ? "studio" : "stage",
      kind: t.context.kind || "combat",
      floorId: t.context.floorId ?? -1
    }, s = (o) => {
      var l;
      return o.killed ? 145 : o.outcome === "crit" || o.shieldBroken || o.vehicleBroken ? 110 : o.trueDmg || o.isAoe || o.intensity && o.intensity.tier >= 2 || ((l = o.artifact) == null ? void 0 : l.weaponWeight) === "heavy" ? 80 : o.intensity && o.intensity.tier >= 1 || o.isActiveSkill ? 45 : 18;
    };
    return e.forEach((o, l) => {
      if (o.isSelf || o.isAssist || o.isDotTick) return;
      const n = o.recipe.cadence.hitCut;
      if (o.isMultiHit && o.outcome !== "miss" && o.outcome !== "fumble" && !o.fullAbsorb) {
        const d = [n - 0.1, n + 0.06, n + 0.22].map((m) => a.clamp(m, 0.16, 0.78)), M = o.killed ? 145 : o.outcome === "crit" || o.shieldBroken || o.vehicleBroken ? 110 : 90;
        d.forEach((m, _) => {
          const S = _ === d.length - 1;
          O.push({
            ...h,
            id: `mh_${l}_${_}`,
            atMs: l * r + Math.round(r * m),
            stopMs: S ? M : 20,
            invMs: 0,
            invKind: "none",
            evType: S && o.outcome === "crit" ? "crit" : "strike",
            beat: o
          });
        });
        return;
      }
      const i = l * r + Math.round(r * n);
      if (o.outcome === "miss") {
        O.push({
          ...h,
          id: `def_${l}`,
          atMs: i,
          stopMs: o.missKind === "deflect" ? 20 : 0,
          invMs: 0,
          invKind: "none",
          evType: "miss",
          beat: o
        });
        return;
      }
      if (o.outcome === "fumble") {
        O.push({
          ...h,
          id: `fmb_${l}`,
          atMs: i,
          stopMs: 55,
          invMs: 0,
          invKind: "none",
          evType: "fumble",
          beat: o
        });
        return;
      }
      if (o.fullAbsorb) {
        O.push({
          ...h,
          id: `abs_${l}`,
          atMs: i,
          stopMs: 25,
          invMs: 0,
          invKind: "none",
          evType: "strike",
          beat: o
        });
        return;
      }
      O.push({
        ...h,
        id: `hit_${l}`,
        atMs: i,
        stopMs: s(o),
        invMs: 0,
        invKind: "none",
        evType: o.outcome === "crit" ? "crit" : "strike",
        beat: o
      });
    }), O;
  }
  function se(t, B, O) {
    const e = B.STAND_MATS, r = t.side === "foe", h = t.sizeClass === "colossal" || t.archetype === "boss" || (t.qualityTier || 0) >= 3;
    return r ? h ? e.boss_crimson : e.foe_obsidian : !!(t.isHero || t.isMain || t.slotIdx === 0 || t.role === "hero" || O && O.unitIdx === 0) ? e.hero_walnut : e.ally_ivory;
  }
  function fe(t, B, O, e, r) {
    const h = Math.min(7, Math.abs(r || 0) * 0.55), s = Math.max(8, Math.round(e + 3 - h)), o = r < -4 ? 2 : 3, l = r < -4 ? 0.62 : 1, n = Math.round(B), i = Math.round(O) + 1;
    t.save();
    const d = [
      [s, o, `rgba(20,14,34,${(0.28 * l).toFixed(2)})`],
      [
        Math.max(5, Math.round(s * 0.72)),
        Math.max(1, o - 1),
        `rgba(18,12,30,${(0.46 * l).toFixed(2)})`
      ]
    ];
    for (const [M, m, _] of d) {
      t.fillStyle = _;
      for (let S = -m; S <= m; S++) {
        const k = S / Math.max(1, m + 0.35), T = Math.round(M * Math.sqrt(Math.max(0, 1 - k * k)));
        T > 0 && t.fillRect(n - T, i + S, T * 2, 1);
      }
    }
    t.restore();
  }
  function re(t, B, O, e, r, h, s, o, l) {
    const n = !!l.compact, i = !B.isSwarm && B.sizeClass === "colossal", d = !B.isSwarm && B.sizeClass === "compact", M = n ? i ? 30 : d ? 24 : 26 : i ? 36 : d ? 26 : 30, m = n ? i ? 40 : d ? 34 : 36 : i ? 46 : d ? 34 : 40, _ = n ? i ? 4 : 3 : i ? 5 : 4, S = n ? 2 : i ? 4 : 3, k = !!l.hitFlash, T = !!l.isActive, R = !!l.isDowned || r <= 0 && B.zeroHpBehavior === "downed";
    let D = typeof l.ditherLv == "number" ? l.ditherLv : 16;
    if (r <= 0 && D >= 16 && (D = R ? 9 : 13), D <= 0) return;
    const p = B.altitude === "airborne" && r > 0 && !R ? -9 + Math.round(Math.sin((l.tSec ?? 0) * 4.5 + (B.seed & 7)) * 2) : 0, E = Math.round((l.liftY ?? 0) + p), c = Math.round(l.breath ?? 0), f = a.getTone(o, B.toneKey), b = a.clamp(r / Math.max(1, B.maxHp), 0, 1), K = B.frame, y = B.side === "foe", P = se(B, o, l), Y = P.outline || o.OUTLINE.ink || o.K0, G = l.flashHex || o.K3;
    D >= 8 && fe(t, O + (y ? 1 : -1), e, (M + S) * 0.5, E);
    const L = Math.round(O - M / 2), u = Math.round(e - m - _ + E + (R ? 3 : 0)), $ = 22, V = 22, q = Math.round(O - $ / 2), J = u + (n ? i ? 3 : 2 : i ? 5 : 3);
    if (D < 16) {
      if (R) {
        const Ze = n ? y ? 2 : -2 : y ? 4 : -4, je = Math.round(e), Je = u + Math.round(m * 0.54), qe = Math.max(8, je - Je);
        t.fillStyle = Y, t.fillRect(L - 1, Je, M + 2, qe + 1), t.fillStyle = P.shade, t.fillRect(L, Je + 1, M, qe - 1), t.fillStyle = P.body, t.fillRect(L + 1, Je + 2, M - 2, Math.max(2, qe - 4)), t.fillStyle = P.bevel, t.fillRect(L + 1, Je + 1, M - 2, 1);
        const Te = L + Ze, De = u + 6, $e = Math.max(10, Je - 3 - De);
        t.fillStyle = Y, t.fillRect(Te - 1, De - 1, M + 2, $e + 2), t.fillStyle = P.body, t.fillRect(Te, De, M, $e), t.fillStyle = P.shade, t.fillRect(Te + 1, De + 2, M - 2, Math.max(2, $e - 3)), t.fillStyle = Y, t.fillRect(Te, De, 4, 3), t.fillRect(Te + M - 3, De, 3, 2), t.fillStyle = P.trim, t.fillRect(Te + 4, De, M - 7, 1), t.fillStyle = P.slot, t.fillRect(q + Ze, J + 4, $, Math.max(6, Math.min(V, $e - 4)));
        const Ne = Pe(B.name, l.scopeId);
        Ne && Array.isArray(l.bankOverlays) ? l.bankOverlays.push({
          entry: Ne,
          slotX: q + 1 + Ze,
          slotY: J + 5,
          isFoe: y,
          hitFlash: !1,
          downed: !0,
          breath: 0,
          strikeKick: 0,
          tone: f
        }) : a.drawPortrait20(
          t,
          B.portrait,
          q + 1 + Ze,
          J + 5,
          y,
          o,
          f,
          { ditherLv: 7, hitFlash: !1, glintPulse: !1, isFoe: y },
          B.archetype
        ), a.drawJaggedLine(
          t,
          Te - 1,
          Je - 2,
          Te + M,
          Je - 5,
          5,
          2,
          B.seed ^ 57005,
          Y,
          3
        ), a.drawJaggedLine(
          t,
          Te,
          Je - 3,
          Te + M - 1,
          Je - 6,
          5,
          2,
          B.seed ^ 57005,
          o.RED.mid,
          1
        );
        const Ge = [
          [-12, -2],
          [11, -1],
          [-5, 0],
          [8, -2]
        ];
        for (const [it, ve] of Ge)
          t.fillStyle = Y, t.fillRect(Math.round(O) + it - 1, je + ve - 1, 4, 3), t.fillStyle = P.bevel, t.fillRect(Math.round(O) + it, je + ve, 2, 1);
        const Ye = 24, xe = Math.round(O - Ye / 2), et = je - 9;
        t.fillStyle = Y, t.fillRect(xe - 1, et - 1, Ye + 2, 9), t.fillStyle = o.RED.dark, t.fillRect(xe, et, Ye, 7), t.fillStyle = o.RED.mid, t.fillRect(xe, et, Ye, 1), t.fillRect(xe, et + 6, Ye, 1), a.drawPixelText(t, "DOWN", O, et + 3.5, o.K3, o.RED.hi, Y, 1, "center");
        return;
      }
      const ge = D / 16, me = Math.max(2, Math.round((m + _) * ge)), Oe = u + m + _ - me;
      a.fillBayer(t, L, Oe, M, me, D, P.body), a.fillBayer(
        t,
        L + 1,
        Oe,
        M - 2,
        Math.min(3, me),
        Math.min(14, D + 3),
        P.trimHi
      );
      const ze = a.makeRng((B.seed ^ 20250) >>> 0);
      for (let Ze = 0; Ze < 8; Ze++) {
        const je = (1 - ge) * (10 + ze() * 14), Je = Math.round(L + 2 + ze() * (M - 4) + (ze() - 0.5) * (1 - ge) * 14), qe = Math.round(Oe - je + (Ze % 2 === 0 ? 4 : -2));
        t.fillStyle = Y, t.fillRect(Je - 1, qe - 1, 3, 3), t.fillStyle = Ze % 3 === 0 ? f.hi : P.bevel, t.fillRect(Je, qe, Ze % 2 === 0 ? 2 : 1, 1);
      }
      return;
    }
    if (B.isSwarm && r > 0) {
      const ge = Math.max(1, Math.ceil(b * Math.max(3, B.countMax))), me = ge >= 4 ? 3 : ge === 3 ? 2 : ge === 2 ? 1 : 0, Oe = y ? 1 : -1, ze = B.stackStyle === "ordered", Ze = B.swarmState === "collapsed" || b <= 0.35, je = n ? Ze ? 3 : 2 : Ze ? 5 : ze ? 3 : 4, Je = ze ? 2 : 1, qe = l.casualtyAnimP ?? 0;
      if (qe > 0 && qe < 1 && (l.casualtyCount ?? 0) > 0) {
        const Te = Math.round(L + Oe * ((me + 1) * je + 3 + qe * 10)), De = Math.round(u - 2 + qe * qe * 14), $e = Math.max(1, Math.round((1 - qe) * 14));
        a.fillBayer(t, Te, De, M - 2, m - 2, $e, P.body), a.fillBayer(t, Te + 1, De + 1, M - 4, 2, $e, f.mid);
      }
      if (!k) {
        for (let Te = me; Te >= 1; Te--) {
          const De = ze ? 0 : (B.seed + Te * 17) % 3 - 1, $e = ze ? 0 : Te % 2 === 0 ? 2 : -1, Ne = L + Oe * (Te * je + 1) + De, Ge = u - Te * Je + $e + (Ze && Te >= 2 ? 2 : 0);
          t.fillStyle = Y, t.fillRect(Ne - 1, Ge - 1, M + 2, m + 2), t.fillStyle = P.shade, t.fillRect(Ne, Ge, M, m), t.fillStyle = P.body, t.fillRect(Ne + 1, Ge + 1, M - 2, Math.max(2, m - 3)), t.fillStyle = ze ? y ? f.mid : P.trimHi : P.bevel, t.fillRect(Ne, Ge, M, 1), t.fillRect(y ? Ne + M - 1 : Ne, Ge, 1, m);
        }
        if (ze && !Ze) {
          const Te = y ? L + M + 1 : L - 4, De = u - 8;
          t.fillStyle = Y, t.fillRect(Te, De, 2, 10), t.fillStyle = P.trimHi, t.fillRect(Te, De + 1, 1, 8), t.fillStyle = f.mid, t.fillRect(y ? Te - 5 : Te + 2, De + 1, 5, 4), t.fillStyle = f.hi, t.fillRect(y ? Te - 4 : Te + 2, De + 1, 4, 1);
        }
      }
    }
    const j = y ? L + M : L - S;
    t.fillStyle = Y, t.fillRect(Math.min(L, j) - 1, u - 1, M + S + 2, m + _ + 2), k || (t.fillStyle = P.shade, t.fillRect(j, u + 1, S, m + _ - 1), t.fillStyle = P.body, t.fillRect(j + (y ? 0 : 1), u + 2, Math.max(1, S - 1), m - 2), t.fillStyle = P.bevel, t.fillRect(j, u + 1, S, 1));
    const Z = u + m;
    if (t.fillStyle = k ? G : P.shade, t.fillRect(L, Z, M, _), !k && (t.fillStyle = P.bevel, t.fillRect(L, Z, M, 1), _ >= 3)) {
      t.fillStyle = P.body, t.fillRect(L + 1, Z + 1, M - 2, _ - 2);
      for (let ge = 2; ge < M - 2; ge += 4)
        t.fillStyle = P.trim, t.fillRect(L + ge, Z + 1, 2, 1);
    }
    const H = k ? G : T ? f.hi : P.trimHi, te = k ? G : T ? f.mid : P.trim;
    if (t.fillStyle = k ? G : P.body, t.fillRect(L, u, M, m), !k) {
      if (t.fillStyle = P.bevel, t.fillRect(L + 1, u + 1, M - 2, 2), t.fillStyle = P.shade, t.fillRect(L + 1, u + m - 4, M - 2, 3), t.fillStyle = P.shade, t.fillRect(y ? L + 1 : L + M - 2, u + 2, 1, m - 4), K.chamfer === 1)
        t.fillStyle = Y, t.fillRect(L, u, 2, 2), t.fillRect(L + M - 2, u, 2, 2), t.fillStyle = H, t.fillRect(L + 2, u, M - 4, 1), t.fillRect(L, u + 2, 1, m - 2), t.fillStyle = te, t.fillRect(L + 2, u + 1, M - 4, 1), t.fillRect(L + M - 1, u + 2, 1, m - 2), t.fillRect(L, u + m - 1, M, 1);
      else if (K.chamfer === 2)
        t.fillStyle = Y, t.fillRect(L + 5, u - 2, M - 10, 2), t.fillStyle = H, t.fillRect(L + 6, u - 1, M - 12, 1), t.fillStyle = H, t.fillRect(L, u, M, 1), t.fillRect(L, u, 1, m), t.fillStyle = te, t.fillRect(L + 1, u + 1, M - 2, 1), t.fillRect(L + M - 1, u, 1, m), t.fillRect(L, u + m - 1, M, 1);
      else if (K.chamfer === 3)
        t.fillStyle = H, t.fillRect(L, u, M, 1), t.fillRect(L, u, 1, m - 3), t.fillStyle = te, t.fillRect(L + M - 1, u, 1, m - 3), t.fillRect(L + 2, u + m - 1, M - 4, 1), t.fillStyle = Y, t.fillRect(L, u + m - 2, 2, 2), t.fillRect(L + M - 2, u + m - 2, 2, 2);
      else if (K.chamfer === 4) {
        t.fillStyle = H, t.fillRect(L + 3, u, M - 6, 1), t.fillRect(L, u + 3, 1, m - 6), t.fillStyle = te, t.fillRect(L + M - 1, u + 3, 1, m - 6), t.fillRect(L + 3, u + m - 1, M - 6, 1);
        for (let ge = u + 7; ge < u + 22; ge += 4)
          t.fillStyle = Y, t.fillRect(L + 1, ge, 2, 1), t.fillRect(L + M - 3, ge, 2, 1);
      } else
        t.fillStyle = H, t.fillRect(L, u, M, 1), t.fillRect(L, u, 1, m), t.fillStyle = te, t.fillRect(L + 1, u + 1, M - 2, 1), t.fillRect(L + M - 1, u, 1, m), t.fillRect(L, u + m - 1, M, 1);
      t.fillStyle = Y, t.fillRect(L + 1, u + 1, 2, 2), t.fillRect(L + M - 3, u + 1, 2, 2), t.fillStyle = H, t.fillRect(L + 1, u + 1, 1, 1), t.fillRect(L + M - 3, u + 1, 1, 1), K.crown === 2 && (t.fillStyle = Y, t.fillRect(L + 7, u - 4, M - 14, 4), t.fillStyle = P.trim, t.fillRect(L + 8, u - 2, M - 16, 2), t.fillStyle = f.hi, t.fillRect(Math.round(O) - 1, u - 4, 2, 3), t.fillStyle = o.K3, t.fillRect(Math.round(O) - 1, u - 4, 1, 1));
    }
    k || (t.fillStyle = Y, t.fillRect(q, J, $, V), t.fillStyle = P.slot, t.fillRect(q + 1, J + 1, $ - 2, V - 2), t.fillStyle = Y, t.fillRect(q + 1, J + 1, $ - 2, 1), t.fillStyle = P.bevel, t.fillRect(q + 1, J + V - 1, $ - 1, 1));
    const ne = Pe(B.name, l.scopeId);
    if (ne && Array.isArray(l.bankOverlays) ? l.bankOverlays.push({
      entry: ne,
      slotX: q + 1,
      slotY: J + 1 + (B.archetype === "slime" ? 0 : c),
      isFoe: y,
      hitFlash: k,
      downed: !1,
      breath: c,
      isActive: T,
      strikeKick: l.strikeKick ?? 0,
      tone: f
    }) : a.drawPortrait20(
      t,
      B.portrait,
      q + 1,
      J + 1 + (B.archetype === "slime" ? 0 : c),
      y,
      o,
      f,
      { ditherLv: 16, hitFlash: k, glintPulse: l.glintPulse, breath: c !== 0, isFoe: y },
      B.archetype
    ), !k && typeof l.healSweepP == "number" && l.healSweepP >= 0 && l.healSweepP <= 1) {
      const ge = l.healTone ?? o.GREEN, me = Math.round(a.lerp(J + V - 4, J + 1, a.easeOutCubic(l.healSweepP)));
      t.fillStyle = Y, t.fillRect(q + 1, me + 4, $ - 2, 1), t.fillStyle = ge.mid, t.fillRect(q + 1, me + 2, $ - 2, 2), t.fillStyle = ge.hi, t.fillRect(q + 1, me + 1, $ - 2, 1), t.fillStyle = o.K3, t.fillRect(q + 1, me, $ - 2, 1);
    }
    const oe = J + V + 1;
    if (!k && oe + 6 < u + m) {
      t.fillStyle = Y, t.fillRect(L + 2, oe, M - 4, 2), t.fillStyle = P.trim, t.fillRect(L + 3, oe, M - 6, 1);
      const ge = L + 3, me = oe + 3, Oe = M - 6, ze = 4;
      t.fillStyle = Y, t.fillRect(ge, me, Oe, ze);
      const Ze = i ? 7 : d ? 5 : 6, je = Math.ceil(b * Ze), Je = y || b <= 0.35 ? o.RED.hi : b <= 0.65 ? o.GOLD.hi : o.GREEN.hi, qe = y || b <= 0.35 ? o.RED.mid : b <= 0.65 ? o.GOLD.mid : o.GREEN.mid;
      for (let Te = 0; Te < Ze; Te++) {
        const De = ge + 1 + Te * 4;
        De + 3 <= ge + Oe && (t.fillStyle = Te < je ? Je : P.shade, t.fillRect(De, me + 1, 3, 1), t.fillStyle = Te < je ? qe : P.shade, t.fillRect(De, me + 2, 3, 2));
      }
      if (h > 0) {
        const Te = Math.min(Ze, Math.ceil(h / 5));
        for (let De = 0; De < Te; De++)
          t.fillStyle = o.CYAN.hi, t.fillRect(ge + 1 + De * 4, me, 3, 1);
      }
      if (s > 0) {
        const Te = Math.min(Ze, Math.ceil(s / 6));
        for (let De = 0; De < Te; De++)
          t.fillStyle = o.GOLD.hi, t.fillRect(ge + 1 + De * 4, me + 2, 3, 1);
      }
      if (r > 0 && b <= 0.55 && (a.drawJaggedLine(t, L + 3, u + 4, L + 16, u + 19, 4, 2, B.seed ^ 785, Y, 1), a.drawJaggedLine(
        t,
        L + 4,
        u + 4,
        L + 17,
        u + 19,
        4,
        2,
        B.seed ^ 785,
        P.trimHi,
        1
      )), r > 0) {
        const Te = Array.isArray(B.statuses) ? B.statuses : [], De = Te.find((Ye) => Ye.kind === "dot"), $e = Te.find((Ye) => Ye.kind === "cc"), Ne = Te.find((Ye) => Ye.kind === "buff"), Ge = Math.floor((l.tSec ?? 0) * 5) % 2;
        if (De) {
          const Ye = a.getTone(o, De.toneKey || "RED");
          for (let xe = 0; xe < 2; xe++) {
            const et = ((l.tSec ?? 0) * 1.8 + xe * 0.5 + (B.seed & 7) * 0.1) % 1, it = L + (xe === 0 ? 4 : M - 6), ve = Math.round(u + m - 10 - et * 18);
            t.fillStyle = Y, t.fillRect(it - 1, ve - 1, 3, 3), t.fillStyle = et < 0.45 ? Ye.hi : Ye.mid, t.fillRect(it, ve, 1, 1);
          }
        }
        if ($e) {
          const Ye = a.getTone(o, $e.toneKey || "GOLD"), xe = Math.round(O), et = u - 5 + Ge;
          t.fillStyle = Y, t.fillRect(xe - 4, et - 1, 9, 3), t.fillRect(xe - 1, et - 3, 3, 7), t.fillStyle = Ye.hi, t.fillRect(xe - 3, et, 7, 1), t.fillRect(xe, et - 2, 1, 5), t.fillStyle = o.K3, t.fillRect(xe, et, 1, 1);
        } else if (B.hasDebuff) {
          const Ye = L + M - 6, xe = u + 2 + Ge;
          t.fillStyle = Y, t.fillRect(Ye - 1, xe - 1, 7, 5), t.fillStyle = o.VIOLET.hi, t.fillRect(Ye, xe, 5, 1), t.fillRect(Ye + 1, xe + 1, 3, 1), t.fillRect(Ye + 2, xe + 2, 1, 1);
        }
        if (Ne && !B.baselineLow) {
          const Ye = L + 1, xe = u + 2 - Ge;
          t.fillStyle = Y, t.fillRect(Ye - 1, xe - 1, 7, 5), t.fillStyle = o.GOLD.hi, t.fillRect(Ye + 2, xe, 1, 1), t.fillRect(Ye + 1, xe + 1, 3, 1), t.fillRect(Ye, xe + 2, 5, 1);
        }
      }
      if (r > 0 && (B.baselineLow || b <= 0.3)) {
        const Te = Math.floor((l.tSec ?? 0) * 6) % 2 === 0;
        t.fillStyle = Y, t.fillRect(L - 1, u - 1, 6, 7), t.fillStyle = Te ? o.RED.hi : o.RED.dark, t.fillRect(L, u, 4, 5), t.fillStyle = o.K3, t.fillRect(L + 1, u + 1, 2, 2), t.fillRect(L + 1, u + 4, 2, 1);
      }
    }
  }
  function we(t, B, O, e, r, h, s) {
    const o = B.timeline.events;
    for (let l = Math.max(0, O - 1); l <= Math.min(o.length - 1, O); l++) {
      const n = o[l];
      if (!n || n.isSelf || n.isAssist || n.isDotTick || n.outcome === "miss" || n.outcome === "fumble" || n.fullAbsorb || !n.intensity.scar)
        continue;
      const i = n.recipe.cadence.hitCut;
      if (l === O && e < i) continue;
      const d = O - l + (l === O ? e - i : e);
      if (d > 1.7) continue;
      const M = Math.round(a.clamp(1 - d / 1.7, 0.15, 1) * 12), m = n.targetSide === "foe" ? h : r;
      for (const _ of n.targetIdxs) {
        const S = m[_];
        S && a.fillBayer(t, S.x - 12, S.y - 2, 24, 4, M, s.K0);
      }
    }
  }
  function Le(t, B, O, e, r, h, s = "back") {
    if (!(!B || B.length === 0))
      for (const o of B) {
        const l = o.targetSide === "ally" ? O : e, n = l[o.targetIdx] ?? l[0];
        if (!n) continue;
        const i = n.x, d = n.y, M = r * 4.5 + o.bornBeat * 2.1;
        if (o.kind === "smoke" && s === "front")
          for (let m = -1; m <= 1; m++)
            a.drawDitheredCloud(
              t,
              i + Math.round(m * 9 + Math.sin(M + m) * 2.5),
              d - 10 - Math.abs(m) * 3,
              9 + (m === 0 ? 3 : 0),
              0.72,
              h.K2,
              h.K1
            );
        else if (o.kind === "fire_zone" && s === "back") {
          a.fillBayer(t, i - 18, d - 2, 36, 4, 10, h.RED.dark);
          for (let m = -2; m <= 2; m++) {
            const _ = i + m * 7, S = 4 + Math.floor((Math.sin(M * 2.2 + m * 1.9) + 1) * 3.5);
            t.fillStyle = h.RED.mid, t.fillRect(_ - 1, d - S, 3, S), t.fillStyle = h.GOLD.hi, t.fillRect(_, d - S + 1, 1, Math.max(1, S - 2));
          }
        } else if (o.kind === "toxic_zone" && s === "back")
          a.fillBayer(t, i - 17, d - 2, 34, 4, 11, h.GREEN.dark);
        else if (o.kind === "trap" && s === "back") {
          const m = i + (o.targetSide === "foe" ? -10 : 10), _ = d - 1;
          t.fillStyle = h.K0, t.fillRect(m - 6, _ - 2, 12, 4), t.fillStyle = h.K2, t.fillRect(m - 5, _ - 1, 10, 2), t.fillStyle = Math.floor(r * 5) % 2 === 0 ? h.RED.hi : h.RED.dark, t.fillRect(m - 1, _ - 2, 2, 2);
        }
      }
  }
  function Ke(t, B, O, e, r, h, s, o, l, n = {}) {
    if (r <= 0 || h <= 0) return;
    const i = Math.min(16, h), d = a.makeRng(s), M = n.dir ?? 1, m = n.speed ?? 74, _ = n.gravity ?? 175;
    for (let S = 0; S < i; S++) {
      const k = 0.32 + d() * 0.22;
      if (r > k) continue;
      const T = r / k, R = n.cone ? (M > 0 ? 0 : Math.PI) + (d() - 0.5) * 1.1 : d() * Math.PI * 2, D = (0.32 + d() * 0.82) * m, p = r * (1 - 0.28 * T), E = Math.round(B + (d() - 0.5) * 8 + (Math.cos(R) * D + (n.biasX ?? 0)) * p);
      let c = O + (d() - 0.5) * 10 + (Math.sin(R) * D + (n.biasY ?? -22)) * p + 0.5 * _ * r * r;
      c > e && (c = e - (c - e) * 0.35);
      const f = Math.round(c), b = T < 0.62 && S % 2 === 0 ? 3 : 2, K = 2;
      t.fillStyle = o.K0, t.fillRect(E - 1, f - 1, b + 2, K + 2), t.fillStyle = S % 3 === 0 ? l.mid : o.K2, t.fillRect(E, f, b, K), t.fillStyle = S % 2 === 0 ? o.K3 : l.hi, t.fillRect(E, f, Math.max(1, b - 1), 1);
    }
  }
  function X(t, B, O, e, r, h, s, o, l = 16) {
    if (e <= 0 || e >= 1) return;
    const n = a.easeInQuad(e), i = Math.round(l * (1 - n));
    for (let d = 0; d < 2; d++) {
      const M = e * Math.PI * 2.2 + d * Math.PI, m = Math.round(B + Math.cos(M) * i), _ = Math.round(O + Math.sin(M) * i * 0.72);
      t.fillStyle = s.K0, t.fillRect(m - 2, _ - 2, 5, 5), t.fillStyle = o.hi, t.fillRect(m - 1, _ - 1, 3, 3), t.fillStyle = s.K3, t.fillRect(m, _, 1, 1);
    }
  }
  function x(t, B, O) {
    const e = B.ELEM_RAMPS, r = F.getCustomMaterial(t);
    if (r) {
      const s = a.getTone(B, r.toneKey);
      return {
        core: B.K3,
        hi: s.hi,
        mid: s.mid,
        dark: s.dark,
        outline: s.outline || B.OUTLINE.ink || B.K0
      };
    }
    if (t === "thermal_smoke" || t === "thermal_flame") return e.fire;
    if (t === "cryo_shard") return e.ice;
    if (t === "voltaic_arc") return e.lightning;
    if (t === "caustic_mist") return e.poison;
    if (t === "holy_light") return e.holy;
    if (t === "shadow_void") return e.void;
    if (t === "steel" || t === "kinetic_shock") return e.steel;
    const h = O ?? B.GOLD;
    return {
      core: B.K3,
      hi: h.hi,
      mid: h.mid,
      dark: h.dark,
      outline: h.outline || B.OUTLINE.ink || B.K0
    };
  }
  function ye(t, B, O) {
    return x(t, B, O);
  }
  function ie(t, B, O, e, r, h, s, o, l) {
    if (e <= 0.03 || e >= 1) return;
    const n = r.isSelf ? h.fromX : h.targetX, i = r.isSelf ? h.fromY : h.targetY, d = h.fromY - 22, M = i - 22;
    if (O === "converge") {
      const k = Math.round(a.lerp(22, 5, a.easeOutCubic(e)) * l), T = e * Math.PI * 0.85;
      for (let R = 0; R < 6; R++) {
        const D = T + R * (Math.PI / 3), p = Math.round(h.fromX + Math.cos(D) * k), E = Math.round(d + Math.sin(D) * k * 0.78);
        t.fillStyle = s.K0, t.fillRect(p - 2, E - 1, 5, 3), t.fillRect(p - 1, E - 2, 3, 5), t.fillStyle = R % 2 === 0 ? o.hi : o.mid, t.fillRect(p - 1, E - 1, 3, 3), t.fillStyle = s.K3, t.fillRect(p, E, 1, 1);
      }
      a.drawSolidDiamond(
        t,
        h.fromX,
        d,
        Math.max(1, Math.round(1 + e * 3.2)),
        s,
        o.hi,
        o.mid,
        s.K3
      );
    } else if (O === "sky_rift") {
      const k = Math.round((9 + e * 20) * l);
      a.fillBayer(t, n - k, 0, k * 2, 6, Math.round(4 + e * 9), o.dark), a.drawJaggedLine(
        t,
        n - k,
        2,
        n + k,
        2,
        6,
        2,
        r.beatSeed + Math.floor(e * 16),
        o.hi,
        1
      );
      const T = Math.round(a.lerp(14, 6, a.easeOutCubic(e)));
      t.fillStyle = s.K0, t.fillRect(n - T - 1, i - 3, T * 2 + 3, 3), t.fillStyle = e > 0.65 ? s.K3 : o.hi, t.fillRect(n - T, i - 2, 4, 1), t.fillRect(n + T - 3, i - 2, 4, 1), t.fillStyle = o.mid, t.fillRect(n - 1, i - 3, 3, 3);
    } else if (O === "reticle_lock") {
      const k = Math.round(a.lerp(18, 8, a.easeOutCubic(e))), T = e > 0.72 ? s.K3 : o.hi;
      t.fillStyle = s.K0, t.fillRect(n - k - 1, M - k - 1, 6, 3), t.fillRect(n - k - 1, M - k - 1, 3, 6), t.fillRect(n + k - 4, M - k - 1, 6, 3), t.fillRect(n + k - 1, M - k - 1, 3, 6), t.fillRect(n - k - 1, M + k - 1, 6, 3), t.fillRect(n - k - 1, M + k - 4, 3, 6), t.fillRect(n + k - 4, M + k - 1, 6, 3), t.fillRect(n + k - 1, M + k - 4, 3, 6), t.fillStyle = T, t.fillRect(n - k, M - k, 4, 1), t.fillRect(n - k, M - k, 1, 4), t.fillRect(n + k - 3, M - k, 4, 1), t.fillRect(n + k, M - k, 1, 4), t.fillRect(n - k, M + k, 4, 1), t.fillRect(n - k, M + k - 3, 1, 4), t.fillRect(n + k - 3, M + k, 4, 1), t.fillRect(n + k, M + k - 3, 1, 4);
    } else if (O === "stance_brace") {
      const k = r.side === "ally" ? 1 : -1, T = Math.round(a.lerp(16, 11, a.easeOutCubic(e)));
      t.fillStyle = s.K0, t.fillRect(h.fromX - T - 1, h.fromY - 3, T * 2 + 3, 4), t.fillStyle = o.dark, t.fillRect(h.fromX - T, h.fromY - 2, T * 2 + 1, 2), t.fillStyle = e > 0.65 ? s.K3 : o.hi, t.fillRect(h.fromX - T + 2, h.fromY - 2, Math.max(2, T * 2 - 3), 1);
      const R = Math.round(h.fromX + k * 11), D = d - 1, p = a.easeOutCubic(e), E = Math.max(2, Math.round(a.lerp(9, 2, p))), c = Math.max(3, Math.round(a.lerp(15, 3, p))), f = [
        [R, D - c],
        [R + E, D],
        [R, D + c],
        [R - E, D]
      ];
      for (let K = 0; K < 4; K++) {
        const y = f[K], P = f[(K + 1) % 4];
        a.drawCenteredPxLine(t, y[0], y[1], P[0], P[1], s.K0, 3);
      }
      const b = e > 0.72 ? s.K3 : o.hi;
      for (let K = 0; K < 4; K++) {
        const y = f[K], P = f[(K + 1) % 4];
        a.drawPxLine(t, y[0], y[1], P[0], P[1], K < 2 ? b : o.mid, 1);
      }
      e > 0.76 && a.drawPixelSpark(t, R, D, 3, s.K3, s.K0);
    } else if (O === "pulse_charge") {
      const k = r.side === "ally" ? 1 : -1, T = Math.round(h.fromX - k * 19), R = T < 6 || T > B - 6 ? a.clamp(Math.round(h.fromX + k * 17), 6, B - 6) : T, D = Math.round(h.fromY - 7), p = 24, E = D - p, c = Math.max(2, Math.round(p * a.easeOutCubic(e))), f = e > 0.78;
      t.fillStyle = s.K0, t.fillRect(R - 3, E - 2, 7, p + 4), t.fillRect(R - 1, E - 3, 3, p + 6), t.fillStyle = s.K1, t.fillRect(R - 2, E - 1, 5, p + 2), t.fillStyle = s.K0, t.fillRect(R - 1, E, 3, p), t.fillStyle = o.dark, t.fillRect(R - 1, D - c, 3, c), t.fillStyle = f ? o.hi : o.mid, t.fillRect(R - 1, D - c, 2, c), t.fillStyle = s.K3, t.fillRect(R - 1, D - c, 3, 2);
      for (const b of [0.33, 0.66]) {
        const K = Math.round(D - p * b);
        t.fillStyle = s.K0, t.fillRect(R - 2, K, 5, 1);
      }
      f && a.drawPixelSpark(t, R, E - 2, 3, s.K3, s.K0);
    } else if (O === "aura_ring") {
      const k = Math.round(h.fromX), T = Math.round(h.fromY - 1), R = Math.round(a.lerp(20, 16, a.easeOutCubic(e))), D = 4, p = 28;
      for (let c = 0; c < p; c++) {
        const f = c / p * Math.PI * 2, b = Math.round(k + Math.cos(f) * R), K = Math.round(T + Math.sin(f) * D);
        t.fillStyle = s.K0, t.fillRect(b - 1, K - 1, 3, 3);
      }
      for (let c = 0; c < p; c++) {
        const f = c / p * Math.PI * 2, b = Math.round(k + Math.cos(f) * R), K = Math.round(T + Math.sin(f) * D), y = Math.sin(f) > 0;
        t.fillStyle = y ? e > 0.65 ? s.K3 : o.hi : o.mid, t.fillRect(b, K, y ? 2 : 1, 1);
      }
      const E = e * Math.PI * 0.75;
      for (let c = 0; c < 4; c++) {
        const f = E + c * (Math.PI * 0.5), b = Math.round(k + Math.cos(f) * R), K = Math.round(T + Math.sin(f) * D);
        t.fillStyle = s.K0, t.fillRect(b - 2, K - 1, 5, 3), t.fillStyle = c % 2 === 0 ? s.K3 : o.hi, t.fillRect(b - 1, K, 3, 1);
      }
    }
    const m = h.targetX >= h.fromX ? 1 : -1, _ = r.recipe.trajectory, S = r.recipe.weaponVariant || r.weaponVariant || "";
    _ === "arrow_shot" || _ === "arrow_volley" ? a.drawWith1pxRim(
      t,
      s.K3,
      (k) => w.drawMaterializedBow(k, h.fromX, h.fromY - 20, m, e, 0, s, o, S)
    ) : _ === "crossbow_bolt" ? a.drawWith1pxRim(
      t,
      s.K3,
      (k) => w.drawMaterializedCrossbow(k, h.fromX, h.fromY - 19, m, !0, 0, s, o, S)
    ) : _ === "ballistic_scatter" ? a.drawWith1pxRim(
      t,
      s.K3,
      (k) => w.drawMaterializedFirearm(k, h.fromX, h.fromY - 18, m, 0, s, o, S)
    ) : (_ === "arcane_bolt" || _ === "multi_beam") && a.drawWith1pxRim(
      t,
      o.hi,
      (k) => w.drawMaterializedStaff(k, h.fromX, h.fromY - 18, m, e, s, o, S)
    );
  }
  function be(t, B, O, e, r, h, s, o, l, n, i, d, M, m) {
    const _ = o.targetX >= o.fromX ? 1 : -1, S = s.recipe.modifier || "std", k = S === "low_sweep", T = S === "high_drop", R = o.fromY - (T ? 31 : k ? 9 : 18), D = o.targetY - (T ? 24 : k ? 10 : 20), p = ye(e, l, n);
    if (O === "wrap_shield") {
      r >= 0 && w.drawWrapShield(
        t,
        s.recipe.shieldStyle,
        o.targetX,
        o.targetY,
        s.targetSide === "ally" ? 1 : -1,
        r,
        r,
        l,
        l.CYAN,
        { variantId: s.recipe.weaponVariant || s.weaponVariant || "" }
      );
      return;
    }
    if (O === "support_beam") {
      if (r >= 0) {
        const f = s.recipe.weaponVariant || s.weaponVariant || (e === "holy_light" ? "holy_cross" : "heal_pack"), b = e === "holy_light" || f.startsWith("holy_") ? l.GOLD : l.GREEN, K = Math.round(o.targetX), y = Math.round(o.targetY - 2), P = a.easeOutCubic(r), Y = r > 0.78 ? 1 - (r - 0.78) / 0.22 : 1, G = Math.round(a.lerp(11, 20, P)), L = 4;
        for (let u = 0; u < 24; u++) {
          const $ = u / 24 * Math.PI * 2, V = Math.round(K + Math.cos($) * G), q = Math.round(y + Math.sin($) * L);
          t.fillStyle = l.K0, t.fillRect(V - 1, q - 1, 3, 3);
        }
        for (let u = 0; u < 24; u++) {
          const $ = u / 24 * Math.PI * 2, V = Math.round(K + Math.cos($) * G), q = Math.round(y + Math.sin($) * L);
          t.fillStyle = Math.sin($) > 0 ? r < 0.45 ? l.K3 : b.hi : b.mid, t.fillRect(V, q, 2, 1);
        }
        if (Y > 0.15) {
          const u = Math.round(o.targetY - 17 - P * 14);
          if (f === "heal_potion")
            t.fillStyle = l.K0, t.fillRect(K - 4, u - 2, 9, 8), t.fillRect(K - 3, u - 3, 7, 10), t.fillRect(K - 2, u - 7, 5, 5), t.fillStyle = l.GREEN.dark, t.fillRect(K - 3, u - 1, 7, 6), t.fillStyle = l.GREEN.mid, t.fillRect(K - 2, u, 5, 5), t.fillStyle = l.GREEN.hi, t.fillRect(K - 2, u - 1, 2, 4), t.fillStyle = l.GOLD.mid, t.fillRect(K - 1, u - 6, 3, 2), t.fillStyle = l.K3, t.fillRect(K - 2, u - 2, 1, 2);
          else if (f === "heal_syringe")
            a.drawCenteredPxLine(t, K - 6, u + 5, K + 5, u - 6, l.K0, 5), a.drawCenteredPxLine(t, K - 5, u + 4, K + 3, u - 4, l.K2, 3), a.drawCenteredPxLine(t, K - 3, u + 2, K + 2, u - 3, l.GREEN.hi, 2), a.drawCenteredPxLine(t, K + 4, u - 5, K + 8, u - 9, l.K3, 1), t.fillStyle = l.K0, t.fillRect(K - 9, u + 5, 5, 4), t.fillStyle = l.K3, t.fillRect(K - 8, u + 6, 3, 2);
          else if (f === "holy_chalice") {
            const $ = Math.round(o.targetY - 28 - P * 6);
            t.fillStyle = l.K0, t.fillRect(K - 5, $ - 4, 11, 6), t.fillRect(K - 2, $ + 2, 5, 4), t.fillRect(K - 4, $ + 5, 9, 3), t.fillStyle = l.GOLD.mid, t.fillRect(K - 4, $ - 3, 9, 4), t.fillRect(K - 1, $ + 1, 3, 5), t.fillRect(K - 3, $ + 6, 7, 1), t.fillStyle = l.K3, t.fillRect(K - 3, $ - 3, 7, 1);
            const V = [
              [-4, 9],
              [0, 12],
              [4, 10]
            ];
            for (const [q, J] of V)
              a.drawSolidDiamond(
                t,
                K + q,
                $ + J + Math.round(P * 4),
                1,
                l,
                l.K3,
                l.GOLD.hi
              );
          } else if (f === "holy_hymn") {
            const $ = [
              [0, 13],
              [-7, 9]
            ];
            for (const [q, J] of $) {
              const j = u + q;
              for (let Z = 0; Z < 16; Z++) {
                const H = Z / 16 * Math.PI * 2, te = Math.round(K + Math.cos(H) * J), ne = Math.round(j + Math.sin(H) * 3);
                t.fillStyle = l.K0, t.fillRect(te - 1, ne - 1, 3, 3), t.fillStyle = Math.sin(H) > 0 ? l.K3 : l.GOLD.hi, t.fillRect(te, ne, 1, 1);
              }
            }
            const V = [
              [-12, -2],
              [12, -4],
              [0, -10]
            ];
            for (const [q, J] of V)
              a.drawSolidDiamond(
                t,
                K + q,
                u + J,
                2,
                l,
                l.GOLD.hi,
                l.GOLD.mid,
                l.K3
              );
          } else {
            t.fillStyle = l.K0, t.fillRect(K - 5, u - 2, 11, 5), t.fillRect(K - 2, u - 5, 5, 11), t.fillStyle = b.dark, t.fillRect(K - 4, u - 1, 9, 3), t.fillRect(K - 1, u - 4, 3, 9), t.fillStyle = b.mid, t.fillRect(K - 4, u - 1, 8, 2), t.fillRect(K - 1, u - 4, 2, 8), t.fillStyle = b.hi, t.fillRect(K - 4, u - 1, 8, 1), t.fillRect(K - 1, u - 4, 1, 8), t.fillStyle = l.K3, t.fillRect(K - 1, u - 1, 3, 3);
            const $ = [
              [-11, 4],
              [11, -2]
            ];
            for (const [V, q] of $) {
              const J = Math.round(u + q - P * 6);
              a.drawSolidDiamond(t, K + V, J, 2, l, b.hi, b.mid, l.K3);
            }
          }
        }
      }
      return;
    }
    if (O === "status_seal") {
      if (r >= 0) {
        const f = s.recipe.weaponVariant || s.weaponVariant || "rune_lock", b = a.easeOutExpo(Math.min(1, r * 2.6));
        if ((r > 0.78 ? 1 - (r - 0.78) / 0.22 : 1) <= 0.12) return;
        const y = Math.round(o.targetX), P = Math.round(o.targetY - 21);
        if (f === "rune_ice_cage") {
          const Y = Math.round(a.lerp(18, 9, b)), G = Math.round(22 * b);
          w.drawFrostSpike(t, y - Y, o.targetY, G, 3, 4, l, l.CYAN), w.drawFrostSpike(t, y + Y, o.targetY, G, 3, -4, l, l.CYAN), b > 0.55 && a.drawSolidDiamond(t, y, P - 2, 4, l, l.CYAN.hi, l.CYAN.mid, l.K3);
        } else if (f === "rune_vines") {
          const Y = Math.round(14 * b), G = [
            [-8, 0],
            [0, 2],
            [8, 4]
          ];
          for (const [L, u] of G) {
            const $ = P + L;
            for (let V = -Y; V <= Y; V += 2) {
              const q = $ + Math.round(Math.sin(V * 0.45 + u) * 1.5);
              t.fillStyle = l.K0, t.fillRect(y + V - 1, q - 2, 4, 5), t.fillStyle = l.GREEN.dark, t.fillRect(y + V, q - 1, 2, 3), t.fillStyle = l.GREEN.mid, t.fillRect(y + V, q - 1, 2, 1), (V & 3) === 0 && (t.fillStyle = l.RED.hi, t.fillRect(y + V, q - 2, 1, 1));
            }
          }
          r < 0.42 && a.drawPixelSpark(t, y, P, 3, l.GREEN.hi, l.K0);
        } else {
          const Y = Math.round(a.lerp(13, 0, b)), G = (L, u) => {
            const $ = y - u - Y, V = y + Y;
            for (const q of [$, V])
              t.fillStyle = l.K0, t.fillRect(q - 1, L - 2, u + 2, 6), t.fillStyle = p.dark, t.fillRect(q, L - 1, u, 4), t.fillStyle = p.mid, t.fillRect(q, L - 1, u, 3), t.fillStyle = p.hi, t.fillRect(q, L - 1, u, 1), t.fillStyle = l.K3, t.fillRect(q + 2, L, 1, 1), t.fillRect(q + u - 3, L, 1, 1);
          };
          if (G(P - 7, 13), G(P + 6, 13), b > 0.48) {
            const L = a.easeOutExpo((b - 0.48) / 0.52), u = Math.round(P - (1 - L) * 6);
            t.fillStyle = l.K0, t.fillRect(y - 4, u - 8, 9, 4), t.fillStyle = l.K2, t.fillRect(y - 3, u - 7, 7, 3), t.fillStyle = l.K0, t.fillRect(y - 1, u - 6, 3, 2), t.fillStyle = l.K0, t.fillRect(y - 6, u - 4, 13, 9), t.fillRect(y - 5, u - 5, 11, 11), t.fillStyle = p.dark, t.fillRect(y - 5, u - 3, 11, 7), t.fillRect(y - 4, u - 4, 9, 9), t.fillStyle = p.mid, t.fillRect(y - 4, u - 3, 9, 6), t.fillStyle = p.hi, t.fillRect(y - 4, u - 4, 9, 2), t.fillStyle = l.K3, t.fillRect(y - 3, u - 4, 5, 1), t.fillStyle = l.K0, t.fillRect(y - 1, u - 1, 3, 2), t.fillRect(y, u + 1, 1, 2), r < 0.42 && a.drawPixelSpark(t, y, u, 4, l.K3, l.K0);
          }
        }
      }
      return;
    }
    if (O === "arc_lob") {
      h > 0 && h < 1 && w.drawArcLobProjectile(
        t,
        o.fromX,
        o.fromY,
        o.targetX,
        o.targetY,
        _,
        h,
        l,
        p,
        s.recipe.weaponVariant || s.weaponVariant || ""
      ), r >= 0 && (e === "thermal_smoke" ? w.drawSmokeBlast(
        t,
        o.targetX,
        o.targetY,
        Math.round(10 * i),
        r,
        s.beatSeed,
        l
      ) : e === "thermal_flame" ? w.drawFlamePillar(
        t,
        o.targetX,
        o.targetY,
        Math.round(32 * i),
        Math.round(9 * i),
        r,
        s.beatSeed,
        l,
        p,
        l.GOLD
      ) : e === "caustic_mist" ? w.drawCqToxicSplash(
        t,
        o.targetX,
        o.targetY,
        r,
        i * 1.05,
        s.beatSeed ^ 2209,
        l
      ) : a.drawShockRing(
        t,
        o.targetX,
        o.targetY - 2,
        Math.round(22 * i),
        6,
        r,
        l,
        p
      ));
      return;
    }
    if (r < 0 || s.isDotTick) return;
    const E = F.getCustomTrajectory(O);
    if (E)
      try {
        E.draw(t, {
          vw: B,
          fx: o,
          actP: r,
          preP: h,
          beat: s,
          pal: l,
          tone: p,
          sc: i,
          isHeavy: d,
          isMiss: M,
          K: a,
          vfxOverlays: m
        });
      } catch {
      }
    else if (s.customWeaponVariant && s.customWeaponVariant.rig)
      w.drawCrescentSmear(
        t,
        o.targetX - _ * 2,
        D,
        Math.round(16 * i),
        Math.round(17 * i),
        _,
        r,
        l,
        p,
        d
      ), m.push({
        kind: "weapon",
        customWeaponVariant: s.customWeaponVariant,
        fxCoord: o,
        actP: r,
        dir: _,
        sc: i,
        beat: s
      });
    else if (O === "close_slash") {
      const f = s.recipe.weaponKeyOverride || s.weaponKey || "blade_sword", b = s.recipe.weaponVariant || s.weaponVariant || "";
      w.drawCrescentSmear(
        t,
        o.targetX - _ * 3,
        D,
        Math.round((18 + r * 4) * i),
        Math.round((20 + r * 4) * i),
        _,
        r,
        l,
        p,
        d
      ), a.drawWith1pxRim(
        t,
        p.hi,
        (K) => w.drawMeleeWeaponSweep(
          K,
          o.targetX - _ * 2,
          D,
          _,
          r,
          i,
          f,
          l,
          p,
          d,
          b
        )
      );
    } else if (O === "cross_slash") {
      const f = s.recipe.weaponKeyOverride || s.weaponKey || "blade_saber", b = s.recipe.weaponVariant || s.weaponVariant || "";
      w.drawCrescentSmear(
        t,
        o.targetX - _ * 2,
        D - 2,
        Math.round(16 * i),
        Math.round(17 * i),
        _,
        r,
        l,
        p,
        d
      ), a.drawWith1pxRim(t, p.hi, (K) => {
        w.drawMeleeWeaponSweep(
          K,
          o.targetX - _ * 2,
          D - 2,
          _,
          r,
          i * 0.92,
          f,
          l,
          p,
          d,
          b
        ), r > 0.14 && w.drawMeleeWeaponSweep(
          K,
          o.targetX + _ * 2,
          D + 3,
          -_,
          a.clamp((r - 0.14) / 0.86, 0, 1),
          i * 0.85,
          f,
          l,
          p,
          !1,
          b
        );
      }), r > 0.14 && w.drawCrescentSmear(
        t,
        o.targetX + _ * 2,
        D + 3,
        Math.round(14 * i),
        Math.round(15 * i),
        -_,
        a.clamp((r - 0.14) / 0.86, 0, 1),
        l,
        p,
        !1
      );
    } else if (O === "linear_thrust") {
      const f = s.recipe.weaponVariant || s.weaponVariant || "";
      a.drawWith1pxRim(
        t,
        p.hi,
        (b) => w.drawThrustCone(
          b,
          o.fromX,
          R,
          o.targetX,
          D,
          r,
          _,
          i,
          l,
          p,
          !1,
          f
        )
      );
    } else if (O === "rapier_thrust") {
      const f = s.recipe.weaponVariant || s.weaponVariant || "";
      a.drawWith1pxRim(
        t,
        p.hi,
        (b) => w.drawThrustCone(
          b,
          o.fromX,
          R - 1,
          o.targetX,
          D - 1,
          r,
          _,
          i * 0.94,
          l,
          p,
          !0,
          f
        )
      );
    } else if (O === "point_burst") {
      const f = s.recipe.weaponVariant || s.weaponVariant || "";
      a.drawWith1pxRim(
        t,
        p.hi,
        (b) => w.drawKineticBurst(b, o.targetX, D, _, r, i, l, p, f)
      );
    } else if (O === "arrow_shot") {
      const f = s.recipe.weaponVariant || s.weaponVariant || "";
      a.drawWith1pxRim(
        t,
        l.K3,
        (b) => w.drawArrowProjectile(
          b,
          o.fromX,
          R,
          o.targetX,
          D,
          _,
          r,
          i,
          l,
          p,
          0,
          6,
          !0,
          f
        )
      );
    } else if (O === "crossbow_bolt") {
      const f = s.recipe.weaponVariant || s.weaponVariant || "";
      a.drawWith1pxRim(
        t,
        l.K3,
        (b) => w.drawCrossbowBolt(
          b,
          o.fromX,
          R,
          o.targetX,
          D,
          _,
          r,
          i,
          l,
          p,
          0,
          f
        )
      );
    } else if (O === "ballistic_scatter") {
      const f = s.recipe.weaponVariant || s.weaponVariant || "";
      w.drawMuzzleScatter(
        t,
        o.fromX,
        R,
        o.targetX,
        D,
        _,
        r,
        i,
        s.beatSeed,
        l,
        p,
        2 + s.intensityTier,
        f
      );
    } else if (O === "arcane_bolt") {
      const f = s.recipe.weaponVariant || s.weaponVariant || "";
      a.drawWith1pxRim(t, l.K3, (b) => {
        r < 0.6 && w.drawMaterializedStaff(b, o.fromX, R, _, 1 - r, l, p, f), w.drawArcaneBolt(
          b,
          o.fromX,
          R,
          o.targetX,
          D,
          _,
          r,
          i,
          s.beatSeed,
          l,
          p,
          e
        );
      });
    } else if (O === "arrow_volley") {
      const f = s.recipe.weaponVariant || s.weaponVariant || "", b = [
        { dy: -6, d: 0, arc: 10 },
        { dy: 0, d: 0.1, arc: 6 },
        { dy: 5, d: 0.2, arc: 8 }
      ];
      a.drawWith1pxRim(t, l.K3, (K) => {
        r < 0.65 && w.drawMaterializedBow(
          K,
          o.fromX,
          R - 2,
          _,
          0,
          r < 0.24 ? 1 - r / 0.24 : 0,
          l,
          p,
          f
        );
        for (const y of b) {
          const P = a.clamp((r - y.d) / 0.72, 0, 1);
          P > 0 && P < 1 && w.drawArrowProjectile(
            K,
            o.fromX,
            R,
            o.targetX,
            D,
            _,
            P,
            i * 0.9,
            l,
            p,
            y.dy,
            y.arc,
            !1,
            f
          );
        }
      });
    } else if (O === "multi_beam") {
      const f = s.recipe.weaponVariant || s.weaponVariant || "";
      a.drawWith1pxRim(t, l.K3, (b) => {
        r < 0.62 && w.drawMaterializedStaff(b, o.fromX, R, _, 1 - r, l, p, f), w.drawSpellBarrage(
          b,
          o.fromX,
          R,
          o.targetX,
          D,
          _,
          r,
          i,
          e,
          s.beatSeed,
          l,
          p,
          Math.max(3, s.intensityTier + 1),
          f
        );
      });
    } else if (O === "hammer_smash") {
      const f = s.recipe.weaponVariant || s.weaponVariant || "";
      w.drawHammerWeapon(
        t,
        o.targetX,
        o.targetY,
        _,
        r,
        i,
        l,
        p,
        s.intensityTier,
        T,
        k,
        f
      );
    } else if (O === "sky_drop")
      a.drawWith1pxRim(
        t,
        l.K3,
        (f) => w.drawSkyDropWeapon(
          f,
          o.targetX,
          o.targetY,
          _,
          r,
          i,
          e,
          s.beatSeed,
          l,
          p,
          d
        )
      );
    else if (O === "chain_zigzag") {
      const f = Math.floor(r * 10), b = s.beatSeed + f * 29 >>> 0, K = o.fromX + _ * 8, y = R - 2;
      if (r < 0.42 && a.drawPixelSpark(t, K, y, r < 0.2 ? 4 : 2, l.K3, l.K0), w.drawAngularLightning(t, K, y, o.targetX, D, b, l, p, d, r, {
        branches: d ? 3 : 2
      }), r > 0.08 && r < 0.78) {
        const P = a.clamp((r - 0.08) / 0.7, 0, 1);
        w.drawAngularLightning(
          t,
          K,
          y + (d ? -5 : 4),
          o.targetX,
          D + (d ? 6 : -4),
          b ^ 66,
          l,
          l.CYAN,
          !1,
          P,
          { branches: 1, amp: 6, noEndSpark: !0 }
        );
      }
      if (r >= 0.18 && r < 0.8) {
        const P = a.clamp((r - 0.18) / 0.62, 0, 1);
        P < 0.55 && a.drawShockRing(
          t,
          o.targetX,
          o.targetY - 2,
          Math.round(14 * i),
          4,
          P / 0.55,
          l,
          l.CYAN
        );
      }
    } else if (O === "tether_lash") {
      const f = s.recipe.weaponVariant || s.weaponVariant || "";
      a.drawWith1pxRim(
        t,
        p.hi,
        (b) => w.drawTetherLash(
          b,
          o.fromX,
          o.fromY,
          o.targetX,
          o.targetY,
          _,
          r,
          l,
          p,
          f
        )
      );
    } else if (O === "shadow_rend") {
      const f = s.recipe.weaponVariant || s.weaponVariant || "warp_claws";
      if (f === "warp_eye") {
        const b = Math.sin(a.clamp(r, 0, 1) * Math.PI), K = Math.round(o.targetX), y = Math.round(D), P = Math.max(3, Math.round(13 * i * b)), Y = Math.max(2, Math.round(7 * i * b));
        for (let G = -P; G <= P; G++) {
          const L = Math.max(
            0,
            Math.round(Y * Math.cos(G / Math.max(1, P) * Math.PI * 0.5))
          );
          t.fillStyle = l.K0, t.fillRect(K + G, y - L - 2, 1, L * 2 + 5), t.fillStyle = l.VIOLET.mid, t.fillRect(K + G, y - L - 1, 1, L * 2 + 3), t.fillStyle = l.K0, t.fillRect(K + G, y - L, 1, L * 2 + 1);
        }
        b > 0.35 && (t.fillStyle = l.RED.mid, t.fillRect(K - 3, y - 3, 7, 7), t.fillStyle = l.RED.hi, t.fillRect(K - 2, y - 2, 5, 5), t.fillStyle = l.K0, t.fillRect(K, y - 3, 1, 7), t.fillStyle = l.K3, t.fillRect(K - 1, y - 1, 1, 2));
      } else if (f === "warp_fracture") {
        const b = Math.round(o.targetX), K = Math.round(D), y = r > 0.65 ? 1 - (r - 0.65) / 0.35 : 1;
        if (y > 0.15) {
          const P = [
            { dy: -8, sh: 5 * _, w: 18 },
            { dy: 0, sh: -6 * _, w: 22 },
            { dy: 8, sh: 4 * _, w: 16 }
          ];
          for (const Y of P) {
            const G = Math.round(Y.w * i * a.easeOutExpo(Math.min(1, r * 2.5))), L = b + Math.round(Y.sh * y), u = K + Y.dy;
            t.fillStyle = l.K0, t.fillRect(L - G, u - 2, G * 2, 5), t.fillStyle = l.VIOLET.dark, t.fillRect(L - G + 1, u - 1, G * 2 - 2, 3), t.fillStyle = l.K3, t.fillRect(L - G + 2, u, G * 2 - 4, 1);
          }
          r < 0.4 && a.drawPixelSpark(t, b, K, 5, l.K3, l.K0);
        }
      } else {
        const b = [
          { off: -8, delay: 0, tilt: 0.92, thick: 2.2 },
          { off: 0, delay: 0.07, tilt: 1.04, thick: 2.7 },
          { off: 8, delay: 0.14, tilt: 0.95, thick: 2.2 }
        ];
        for (const K of b) {
          const y = a.clamp((r - K.delay) / (1 - K.delay), 0, 1);
          if (y <= 0.02) continue;
          const P = a.easeOutExpo(Math.min(1, y * 2.4)), Y = y > 0.62 ? 1 - (y - 0.62) / 0.38 : 1, G = Math.max(6, Math.round(21 * P * i));
          for (let L = 0; L <= G; L++) {
            const u = L / G * 2 - 1, $ = (1 - u * u) * 3.2 * _, V = Math.round(
              o.targetX + u * 11.5 * i * _ * K.tilt + $ + K.off * 0.55
            ), q = Math.round(D + u * 13.5 * i + K.off * 0.4), J = Math.max(1, Math.round((1 - u * u) * K.thick * Y));
            t.fillStyle = L % 2 === 0 ? p.hi : p.mid, t.fillRect(V - J - 1, q, J * 2 + 2, 1), J >= 2 && (t.fillStyle = l.K0, t.fillRect(V - J + 1, q, J * 2 - 1, 1));
          }
        }
      }
    }
    if (e === "voltaic_arc" && r < 0.76) {
      const f = a.clamp(r / 0.76, 0, 1), b = s.beatSeed + Math.floor(f * 8) * 19 >>> 0;
      w.drawAngularLightning(
        t,
        o.targetX - 13,
        D - 11,
        o.targetX + 13,
        D + 11,
        b,
        l,
        l.CYAN,
        !1,
        f,
        {
          segs: 4,
          amp: 4.5,
          branches: 1,
          noEndSpark: !0
        }
      ), f > 0.14 && f < 0.82 && w.drawAngularLightning(
        t,
        o.targetX + 11,
        D - 9,
        o.targetX - 11,
        D + 9,
        b ^ 85,
        l,
        l.GOLD,
        !1,
        a.clamp((f - 0.14) / 0.68, 0, 1),
        { segs: 4, amp: 3.5, branches: 0, noEndSpark: !0 }
      );
    } else if (e === "cryo_shard" && r < 0.7)
      w.drawFrostSpike(
        t,
        o.targetX,
        o.targetY,
        Math.round(18 * i * Math.sin(r * Math.PI)),
        3,
        2,
        l,
        l.CYAN
      );
    else if (e === "caustic_mist" && O !== "arc_lob" && s.recipe.impact !== "toxic_bloom")
      w.drawCqToxicSplash(t, o.targetX, o.targetY, r, i * 0.9, s.beatSeed ^ 3153, l);
    else if (e === "holy_light" && r < 0.74) {
      const f = Math.sin(a.clamp(r / 0.74, 0, 1) * Math.PI), b = Math.max(4, Math.round(15 * i * f)), K = Math.max(2, Math.round(b * 0.48)), y = Math.round(o.targetX), P = Math.round(D);
      t.fillStyle = l.K0, t.fillRect(y - 2, P - b - 1, 5, b * 2 + 3), t.fillRect(y - b - 1, P - 2, b * 2 + 3, 5), t.fillStyle = l.GOLD.mid, t.fillRect(y - 1, P - b, 3, b * 2 + 1), t.fillRect(y - b, P - 1, b * 2 + 1, 3);
      const Y = [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1]
      ];
      for (const [G, L] of Y)
        a.drawPxLine(
          t,
          y + G * 2,
          P + L * 2,
          y + G * K,
          P + L * K,
          l.GOLD.hi,
          1
        );
      t.fillStyle = l.K3, t.fillRect(y, P - b, 1, b * 2 + 1), t.fillRect(y - b, P, b * 2 + 1, 1), t.fillRect(y - 1, P - 1, 3, 3);
    } else e === "thermal_flame" && O !== "arc_lob" && r < 0.65 ? w.drawFlamePillar(
      t,
      o.targetX,
      o.targetY,
      Math.round(22 * i),
      Math.round(6 * i),
      r / 0.65,
      s.beatSeed ^ 153,
      l,
      l.RED,
      l.GOLD
    ) : e === "thermal_smoke" && O !== "arc_lob" && r < 0.65 && a.drawDitheredCloud(
      t,
      o.targetX,
      D - 4,
      Math.round(8 * i),
      (1 - r) * 0.85,
      l.K2,
      l.K0
    );
    const c = F.getCustomMaterial(e);
    if (c && c.overlay)
      try {
        c.overlay(t, { fx: o, actP: r, beat: s, pal: l, tone: p, sc: i, K: a, vfxOverlays: m });
      } catch {
      }
  }
  function pe(t, B, O, e, r, h, s, o, l, n) {
    if (B === "none" || e <= 0 || e >= 0.92) return;
    const i = h.targetY - 22, d = ye(O, s, o);
    if (B === "flame_spire")
      O === "thermal_flame" ? w.drawFlamePillar(
        t,
        h.targetX,
        h.targetY,
        Math.round(28 * l),
        Math.round(7 * l),
        e,
        r.beatSeed ^ 1041,
        s,
        d,
        s.GOLD
      ) : w.drawSmokeBlast(
        t,
        h.targetX,
        h.targetY,
        Math.round(8 * l),
        e,
        r.beatSeed ^ 1041,
        s
      );
    else if (B === "shock_ring")
      a.drawShockRing(
        t,
        h.targetX,
        h.targetY - 2,
        Math.round((22 + r.intensityTier * 5) * l),
        Math.round(6 * l),
        e,
        s,
        d
      );
    else if (B === "cross_star") {
      if (e < 0.74) {
        const M = a.clamp(e / 0.74, 0, 1), m = Math.round(h.targetX), _ = Math.round(i);
        if (M < 0.42) {
          const T = a.easeOutExpo(M / 0.42), R = Math.max(3, Math.round((n ? 8 : 6) * l * (1 - M * 0.55)));
          for (let D = -R; D <= R; D++) {
            const p = Math.max(0, R - Math.abs(D));
            t.fillStyle = s.K0, t.fillRect(m - p - 1, _ + D, p * 2 + 3, 1), t.fillStyle = Math.abs(D) < R * 0.45 ? s.K3 : d.hi, t.fillRect(m - p, _ + D, p * 2 + 1, 1);
          }
          T > 0.3 && a.drawPixelSpark(t, m, _, R + 2, s.K3, s.K0);
        }
        const S = Math.round((5 + a.easeOutCubic(M) * (n ? 14 : 11)) * l), k = 1 - M;
        for (let T = 0; T < 6; T++) {
          const R = T / 6 * Math.PI * 2 + (r.beatSeed & 7) * 0.25, D = Math.round(m + Math.cos(R) * S), p = Math.round(_ + Math.sin(R) * S * 0.85), E = k > 0.45 && T % 2 === 0 ? 2 : 1;
          t.fillStyle = s.K0, t.fillRect(D - 1, p - 1, E + 2, E + 2), t.fillStyle = T % 2 === 0 ? s.K3 : d.hi, t.fillRect(D, p, E, E);
        }
      }
    } else if (B === "prism_shatter") {
      if (e < 0.76) {
        const M = a.clamp(e / 0.76, 0, 1), m = Math.round(h.targetX), _ = Math.round(i);
        M < 0.34 && a.drawPixelSpark(t, m, _, Math.round(6 * l), s.K3, s.K0);
        const S = Math.round((5 + a.easeOutCubic(M) * 16) * l);
        for (let k = 0; k < 6; k++) {
          const T = k / 6 * Math.PI * 2 + 0.35 + M * 0.4, R = Math.round(m + Math.cos(T) * S), D = Math.round(_ + Math.sin(T) * S * 0.82), p = M < 0.65 && k % 2 === 0 ? 2 : 1;
          a.drawSolidDiamond(t, R, D, p, s, d.hi, d.mid), t.fillStyle = s.K3, t.fillRect(R, D - Math.min(1, p), 1, 1);
        }
      }
    } else if (B === "arc_web") {
      if (e < 0.78) {
        const M = a.clamp(e / 0.78, 0, 1), m = r.beatSeed + Math.floor(M * 9) * 17 >>> 0;
        M < 0.36 && a.drawPixelSpark(t, h.targetX, i, n ? 6 : 4, s.K3, s.K0), w.drawAngularLightning(
          t,
          h.targetX - 15,
          i - 12,
          h.targetX + 15,
          i + 12,
          m,
          s,
          d,
          n,
          M,
          {
            segs: 5,
            amp: 4.5,
            branches: 2,
            noEndSpark: !0
          }
        ), w.drawAngularLightning(
          t,
          h.targetX + 14,
          i - 11,
          h.targetX - 14,
          i + 11,
          m ^ 59,
          s,
          s.CYAN,
          !1,
          M,
          { segs: 4, amp: 4, branches: 1, noEndSpark: !0 }
        );
      }
    } else if (B === "toxic_bloom")
      w.drawCqToxicSplash(t, h.targetX, h.targetY, e, l, r.beatSeed ^ 1969, s);
    else if (B === "shadow_rift" && e < 0.82) {
      const M = Math.sin(a.clamp(e / 0.82, 0, 1) * Math.PI), m = Math.max(5, Math.round((12 + r.intensityTier * 2.5) * l * M)), _ = Math.max(2, Math.round(m * 0.42)), S = Math.round(h.targetX), k = Math.round(i);
      for (let R = -m; R <= m; R++) {
        const D = 1 - Math.abs(R) / m, p = Math.max(0, Math.round(_ * D * D)), E = k + R;
        t.fillStyle = s.K0, t.fillRect(S - p - 3, E, p * 2 + 7, 1), t.fillStyle = s.VIOLET.dark, t.fillRect(S - p - 2, E, p * 2 + 5, 1), t.fillStyle = Math.abs(R) < m * 0.45 ? s.RED.mid : s.VIOLET.hi, t.fillRect(S - p - 1, E, p * 2 + 3, 1), p >= 1 && (t.fillStyle = s.K0, t.fillRect(S - p + 1, E, Math.max(1, p * 2 - 1), 1));
      }
      t.fillStyle = s.K3, t.fillRect(
        S,
        k - Math.max(1, Math.round(m * 0.38)),
        1,
        Math.max(3, Math.round(m * 0.76))
      );
      const T = Math.round(m + 2 + e * 4);
      for (const R of [-T, T])
        t.fillStyle = s.K0, t.fillRect(S - 2, k + R - 1, 5, 3), t.fillStyle = s.VIOLET.hi, t.fillRect(S - 1, k + R, 3, 1);
    }
  }
  function ke(t, B, O, e, r, h, s, o, l, n) {
    pe(t, B, O, e, r, h, s, o, l, n), r.recipe.modifier === "double_echo" && e > 0.16 && pe(
      t,
      B,
      O,
      (e - 0.16) / 0.84,
      r,
      { ...h, targetX: h.targetX + 3, targetY: h.targetY - 2 },
      s,
      s.GOLD,
      l * 0.78,
      !1
    );
  }
  function Re(t, B, O, e, r, h, s, o) {
    if (O <= 0 || o <= 0) return;
    const l = r.targetX >= r.fromX ? 1 : -1, n = e.isSelf ? r.fromX : r.targetX, i = e.isSelf ? r.fromY : r.targetY;
    B === "embers_smoke" ? Ke(
      t,
      n,
      i - 20,
      i,
      O,
      o,
      e.beatSeed ^ 771,
      h,
      h.GOLD,
      {
        speed: 65,
        biasY: -40,
        gravity: 110
      }
    ) : B === "sparks_chips" ? Ke(
      t,
      n,
      i - 20,
      i,
      O,
      o,
      e.beatSeed ^ 769,
      h,
      s,
      {
        speed: 75,
        biasX: l * 12,
        gravity: 175
      }
    ) : B === "crystal_shards" ? Ke(
      t,
      n,
      i - 20,
      i,
      O,
      Math.min(26, o),
      e.beatSeed ^ 772,
      h,
      s,
      { speed: 54, biasY: -32, gravity: 65 }
    ) : B === "acid_drip" ? Ke(
      t,
      n,
      i - 16,
      i,
      O,
      o,
      e.beatSeed ^ 774,
      h,
      h.GREEN,
      {
        speed: 38,
        biasY: 14,
        gravity: 160
      }
    ) : Ke(
      t,
      n,
      i - 6,
      i,
      O,
      o,
      e.beatSeed ^ 776,
      h,
      s,
      {
        speed: 68,
        biasY: -44,
        gravity: 210,
        withSmoke: e.intensityTier >= 2
      }
    );
  }
  function Ie(t, B, O, e, r, h) {
    if (O < e - 0.02 || O > e + 0.5) return;
    const s = a.clamp((O - e) / 0.44, 0, 1), o = B.targetSide === "foe" ? -1 : 1, l = r.targetX + o * 15, n = r.targetY - 22;
    if (B.outcome === "miss" && B.missKind === "deflect") {
      const i = a.clamp(s / 0.78, 0, 1);
      if (i < 1) {
        w.drawWrapShield(
          t,
          "bulwark",
          r.targetX,
          r.targetY,
          o,
          0.35 + i * 0.65,
          i,
          h,
          h.GOLD,
          {
            fade: i > 0.72 ? 1 - (i - 0.72) / 0.28 : 1
          }
        );
        const d = l + o * 5, M = n - 1;
        i < 0.4 && a.drawPixelSpark(
          t,
          d,
          M,
          Math.round(5 * (1 - i / 0.4) + 2),
          h.K3,
          h.K0
        );
        const m = [
          [-0.95, 14],
          [0.85, 12],
          [-0.35, 16],
          [0.32, 13],
          [-0.65, 10]
        ];
        for (let _ = 0; _ < m.length; _++) {
          const [S, k] = m[_], T = Math.round(k * a.easeOutCubic(i)), R = d + Math.round(Math.cos(S) * T * o), D = M + Math.round(Math.sin(S) * T + i * i * 7);
          t.fillStyle = h.K0, t.fillRect(R - 1, D - 1, 4, 4), t.fillStyle = _ % 2 === 0 ? h.K3 : h.GOLD.hi, t.fillRect(R, D, 2, 2);
        }
      }
      return;
    }
    if (B.outcome === "miss" && B.missKind === "resist") {
      a.drawShockRing(t, r.targetX, r.targetY - 2, 18, 5, s, h, h.CYAN), s < 0.55 && a.drawPixelSpark(
        t,
        r.targetX,
        n,
        Math.max(2, Math.round(5 * (1 - s / 0.55))),
        h.CYAN.hi,
        h.K0
      );
      return;
    }
    if (B.fullAbsorb) {
      w.drawWrapShield(
        t,
        B.recipe.shieldStyle,
        r.targetX,
        r.targetY,
        o,
        0.36 + s * 0.64,
        s,
        h,
        B.defenseEvent === "vehicle_absorb" ? h.GOLD : h.CYAN,
        { fade: s > 0.68 ? 1 - (s - 0.68) / 0.32 : 1 }
      );
      return;
    }
    if (B.shieldBroken || B.vehicleBroken) {
      const i = B.vehicleBroken ? h.GOLD : h.CYAN;
      s < 0.36 && w.drawWrapShield(
        t,
        "bulwark",
        r.targetX,
        r.targetY,
        o,
        0.5,
        s * 2,
        h,
        i,
        {
          fade: 1 - s / 0.36,
          cracking: !0
        }
      ), Ke(
        t,
        l,
        n,
        r.targetY,
        s * 0.68,
        9,
        B.beatSeed ^ (B.vehicleBroken ? 42761 : 47082),
        h,
        i,
        { speed: 95, biasY: -36, gravity: 145 }
      );
    }
    if (B.trueDmg && B.outcome !== "miss" && s < 0.86) {
      const i = a.clamp(s / 0.86, 0, 1), d = -o, M = Math.round(r.targetX), m = Math.round(n), _ = ye(B.recipe.material, h, h.VIOLET), S = ["steel", "kinetic_shock"].includes(B.recipe.material) ? h.VIOLET.hi : _.hi;
      if (i < 0.62) {
        const T = 1 - i / 0.62, R = l, D = Math.max(3, Math.round(T * 9));
        for (let p = -8; p <= 8; p++) {
          const E = p > 3 ? Math.max(1, 4 - (p - 3)) : 4;
          a.fillBayer(t, R - E, m + p, E * 2 + 1, 1, D, h.CYAN.dark), t.fillStyle = h.CYAN.hi, t.fillRect(R - E, m + p, 1, 1), t.fillRect(R + E, m + p, 1, 1);
        }
        t.fillStyle = h.CYAN.hi, t.fillRect(R - 4, m - 9, 9, 1);
      }
      const k = (T, R, D, p, E, c, f) => {
        if (E <= 0.12) return;
        const b = 22;
        for (let K = 0; K < b; K++) {
          const y = K / b * Math.PI * 2, P = Math.round(T + Math.cos(y) * D), Y = Math.round(R + Math.sin(y) * p);
          E < 0.5 && (K & 1) === 1 || (t.fillStyle = h.K0, t.fillRect(P - 1, Y - 1, 3, 3));
        }
        for (let K = 0; K < b; K++) {
          const y = K / b * Math.PI * 2, P = Math.round(T + Math.cos(y) * D), Y = Math.round(R + Math.sin(y) * p);
          E < 0.5 && (K & 1) === 1 || (t.fillStyle = Math.cos(y) * d > 0 ? c : f, t.fillRect(P, Y, 1, 1));
        }
      };
      if (i < 0.58) {
        const T = a.easeOutExpo(Math.min(1, i / 0.3));
        k(
          l,
          m,
          Math.round(2 + T * 2),
          Math.round(5 + T * 7),
          1 - i / 0.58,
          h.K3,
          h.VIOLET.hi
        );
      }
      if (i >= 0.08 && i < 0.84) {
        const T = a.clamp((i - 0.08) / 0.76, 0, 1), R = a.easeOutExpo(Math.min(1, T * 1.9)), D = Math.round(
          a.lerp(l + d * 4, M + d * 4, a.easeOutCubic(Math.min(1, T * 2.2)))
        );
        k(
          D,
          m,
          Math.round(3 + R * 4),
          Math.round(7 + R * 9),
          1 - T,
          S,
          h.VIOLET.mid
        );
      }
      if (i < 0.76) {
        const T = a.easeOutExpo(Math.min(1, i * 3.4)), R = Math.round(a.lerp(13, 4, T));
        if ((i > 0.52 ? 1 - (i - 0.52) / 0.24 : 1) > 0.15) {
          const p = [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ];
          for (const [E, c] of p) {
            const f = M + E * R, b = m + c * R;
            t.fillStyle = h.K0, t.fillRect(f - (E > 0 ? 4 : 1), b - 1, 6, 3), t.fillRect(f - 1, b - (c > 0 ? 4 : 1), 3, 6), t.fillStyle = i < 0.28 ? h.K3 : S, t.fillRect(f - (E > 0 ? 3 : 0), b, 4, 1), t.fillRect(f, b - (c > 0 ? 3 : 0), 1, 4);
          }
          i < 0.4 && (t.fillStyle = h.K0, t.fillRect(M - 3, m - 3, 7, 7), t.fillStyle = h.VIOLET.mid, t.fillRect(M - 2, m - 2, 5, 5), a.drawPixelSpark(t, M, m, 4, h.K3, h.K0));
        }
      }
    }
  }
  function Ee(t, B, O, e, r, h, s, o = 18, l = 112) {
    const n = B.artifact;
    if (!n || O < 0.03 || O > 0.58) return;
    const i = O < 0.13 ? a.easeOutCubic((O - 0.03) / 0.1) : 1, d = O > 0.48 ? 1 - (O - 0.48) / 0.1 : 1, M = a.clamp(i * d, 0, 1);
    if (M <= 0.05) return;
    const m = [s.K2, s.GREEN.mid, s.CYAN.mid, s.VIOLET.mid, s.GOLD.mid], _ = [s.K3, s.GREEN.hi, s.CYAN.hi, s.VIOLET.hi, s.GOLD.hi], S = m[n.qualityTier] ?? s.K2, k = _[n.qualityTier] ?? s.K3, T = a.getTone(s, B.toneKey);
    t.save(), t.globalAlpha = M, t.font = '900 8.5px "JetBrains Mono","PingFang SC",monospace';
    const D = `${n.name.length > 9 ? `${n.name.slice(0, 9)}…` : n.name}${n.charges ? ` [${n.charges}]` : ""}`, p = Math.ceil(t.measureText(D).width), E = n.fieldHazard ? `${n.modeLabel}·${n.fieldHazard.label}` : B.weaponLabel || n.modeLabel, c = Math.min(
      Math.max(88, h - 12),
      26 + Math.max(p, Math.ceil(t.measureText(E).width)) + 10
    ), f = 22, b = a.clamp(Math.round(e - c / 2), 6, Math.max(6, h - c - 6)), K = Math.max(o, l - f - 4), y = a.clamp(Math.round(r - 102 - (1 - i) * 6), o, K), P = Math.max(32, c - 28);
    t.fillStyle = s.K0, t.fillRect(b, y, c, f), t.strokeStyle = S, t.lineWidth = 1.5, t.strokeRect(b + 0.5, y + 0.5, c - 1, f - 1), t.fillStyle = s.K1, t.fillRect(b + 2, y + 2, 18, 18), t.imageSmoothingEnabled = !1, n.customIconRig && Me(t, n.customIconRig, b + 11, y + 11, 16, 16) || a.drawMatrix16(t, n.iconKey, b + 3, y + 3, s, T, 1), t.fillStyle = k, t.textAlign = "left", t.textBaseline = "middle", t.fillText(D, b + 24, y + 7.5, P), t.font = '800 7.5px "JetBrains Mono","PingFang SC",monospace', t.fillStyle = s.K2, t.fillText(E, b + 24, y + 16, P), t.restore();
  }
  function Be(t, B, O, e, r, h, s, o, l, n, i, d) {
    if (!s || h >= 0.78) return;
    const M = O.side === "foe" && !O.isDotTick, m = h < 0.14 ? a.easeOutCubic(a.clamp(h / 0.14, 0, 1)) : 1, _ = h > 0.64 ? 1 - a.easeInQuad(a.clamp((h - 0.64) / 0.14, 0, 1)) : 1, S = Math.min(m, _);
    if (S <= 0.03) return;
    t.save();
    const k = B < 340, T = O.isDotTick ? "*" : O.isAssist ? "+" : M ? "<" : ">", R = k ? n.slice(0, 4) : n, D = Math.max(66, Math.min(138, Math.round(B * (k ? 0.36 : 0.42))));
    t.font = `${k ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`;
    const p = R ? Math.ceil(t.measureText(R).width) + 7 : 0;
    t.font = `${k ? "900 8.5px" : "900 9.5px"} "JetBrains Mono","PingFang SC",monospace`;
    const E = Math.min(D, Math.ceil(t.measureText(i).width));
    t.font = '900 7.5px "JetBrains Mono",monospace';
    const c = d ? Math.ceil(t.measureText(d).width) + 11 : 0, f = !k && r > 1 && r <= 8, b = f ? r * 5 + 6 : 0, K = 12 + p + E + c + b, y = a.clamp(K + 14, Math.min(110, B - 12), Math.max(110, B - 12)), P = k ? 18 : 20, Y = Math.max(22, Math.round(a.lerp(22, y, S))), L = Math.round(B * 0.5) - Math.round(Y / 2), u = Math.round(a.lerp(3, k ? 17 : 18, S)), $ = M ? o.RED : O.isAssist ? o.GREEN : l;
    t.globalAlpha = a.clamp(S * 1.4, 0, 1), t.fillStyle = "rgba(0,0,0,0.62)", t.fillRect(L + 2, u + 2, Y, P), t.fillStyle = o.K0, t.fillRect(L - 1, u - 1, Y + 2, P + 2), t.fillStyle = o.K1, t.fillRect(L + 1, u + 1, Y - 2, P - 2), t.fillStyle = o.K0, t.fillRect(L + 2, u + 2, Y - 4, P - 4), t.fillStyle = $.mid, t.fillRect(L, u, Y, 1), t.fillRect(L, u + P - 1, Y, 1), t.fillRect(L, u + 1, 3, P - 2), t.fillRect(L + Y - 3, u + 1, 3, P - 2);
    const V = Math.max(2, Math.round(Math.max(0, Y - 8) * a.clamp(h / 0.78, 0, 1)));
    if (t.fillStyle = o.K1, t.fillRect(L + 4, u + P - 3, Math.max(0, Y - 8), 1), t.fillStyle = $.mid, t.fillRect(L + 4, u + P - 3, V, 1), Y > 42) {
      t.save(), t.beginPath(), t.rect(L + 4, u + 1, Y - 8, P - 4), t.clip();
      const q = u + Math.round((P - 2) * 0.5);
      let J = L + Math.max(6, Math.round((Y - K) * 0.5));
      if (t.font = '900 8.5px "JetBrains Mono","PingFang SC",monospace', t.textAlign = "left", t.textBaseline = "middle", t.fillStyle = $.hi, t.fillText(T, J, q), J += 10, R && (t.font = `${k ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`, t.fillStyle = o.K2, t.fillText(R, J, q), J += Math.ceil(t.measureText(R).width) + 6), t.font = `${k ? "900 8.5px" : "900 9.5px"} "JetBrains Mono","PingFang SC",monospace`, t.fillStyle = o.K3, t.fillText(i, J, q, D), J += E + 5, d) {
        t.font = '900 7.5px "JetBrains Mono",monospace';
        const j = Math.ceil(t.measureText(d).width) + 7;
        t.fillStyle = o.K1, t.fillRect(J, u + Math.round((P - 10) * 0.5), j, 10), t.strokeStyle = $.mid, t.lineWidth = 1, t.strokeRect(J + 0.5, u + Math.round((P - 10) * 0.5) + 0.5, j - 1, 9), t.fillStyle = $.hi, t.fillText(d, J + 3.5, q), J += j + 5;
      }
      if (f)
        for (let j = 0; j < r; j++)
          t.fillStyle = j === e ? $.hi : j < e ? o.K2 : o.K1, t.fillRect(J + j * 5, u + 7.5, 3, 3);
      t.restore();
    }
    t.restore();
  }
  function Ae(t, B) {
    const O = !(t != null && t.isSwarm) && (t == null ? void 0 : t.sizeClass) === "colossal", e = !(t != null && t.isSwarm) && (t == null ? void 0 : t.sizeClass) === "compact", r = B ? O ? 30 : e ? 24 : 26 : O ? 36 : e ? 26 : 30, h = B ? 2 : O ? 4 : 3, s = t != null && t.isSwarm ? B ? 6 : 10 : 0;
    return Math.ceil(r * 0.5) + h + s;
  }
  function Xe(t, B, O, e, r) {
    const h = !!r.isCompact || t < 170, s = r.safeBox, o = Math.round(B * 0.44), l = Math.min(B - (h ? 6 : 8), s.y1), n = Math.max(o + 6, l - (h ? 6 : 7)), i = Math.round((l + n) * 0.5), d = (M, m) => {
      const _ = M.length, S = Math.max(15, ...M.map((R) => Ae(R, h))), k = m ? Math.max(Math.round(t * 0.58), s.x1 - S) : Math.min(Math.round(t * 0.42), s.x0 + S), T = Math.round(m ? t * (h ? 0.62 : 0.65) : t * (h ? 0.38 : 0.35));
      return M.map((R, D) => {
        const p = Ae(R, h);
        let E, c = l;
        if (_ <= 1) {
          const K = h ? 0.27 : 0.28;
          E = Math.round(m ? t * (1 - K) : t * K);
        } else if (_ === 2)
          E = D === 0 ? T : k, c = D === 0 ? l : n;
        else {
          const K = D / Math.max(1, _ - 1);
          E = Math.round(a.lerp(T, k, K)), c = D === 0 ? l : D === 1 ? n : i;
        }
        const f = Math.min(s.x0 + p, Math.round(t * 0.44)), b = Math.max(s.x1 - p, Math.round(t * 0.56));
        return {
          x: a.clamp(E, m ? Math.round(t * 0.54) : f, m ? b : Math.round(t * 0.46)),
          y: c,
          halfW: p
        };
      });
    };
    return { horizonY: o, allyPos: d(O, !1), foePos: d(e, !0) };
  }
  function I(t, B, O, e, r, h, s) {
    var Vt, ii, Pt, Yt, zt, xt, li;
    const o = F.getEffectivePalette((s == null ? void 0 : s.pal) ?? a.getPal()), l = B.width, n = B.height, i = B.getContext("2d", { alpha: !1 });
    if (!i) return null;
    i.imageSmoothingEnabled = !1;
    const d = (s == null ? void 0 : s.metrics) ?? a.computeStageMetrics(O.w, O.h, l, n), M = d.safeBox, m = d.isCompact || l < 170, _ = d.scale, S = h.context, k = h.roster, T = h.timeline, R = h.control, D = [], p = [], E = e * 1e-3, c = T.events.length;
    if (c === 0) return null;
    const f = Math.floor(e / T.beatMs), b = f < c, K = Math.min(c - 1, Math.max(0, f)), y = T.events[K];
    if (!y) return null;
    const P = b ? a.clamp((e - f * T.beatMs) / T.beatMs, 0, 1) : 1, Y = a.getTone(o, y.toneKey), G = y.recipe, L = G.cadence, u = L.hitCut, $ = !b || P >= u, V = $ ? y.post : y.pre, q = $ ? y.hazardsAfter : y.hazardsBefore, J = y.intensity, { horizonY: j, allyPos: Z, foePos: H } = Xe(l, n, k.allies, k.foes, d), te = y.outcome === "fumble", ne = y.outcome === "miss", oe = ne || te, ge = y.outcome === "crit", me = { x: Math.round(l * 0.5), y: Math.round(n - 8), halfW: 16 }, Oe = (y.side === "ally" ? Z[y.atkIdx] : H[y.atkIdx]) ?? (y.side === "ally" ? Z[0] : H[0]) ?? me, ze = y.targetSide === "foe" ? H : Z, Ze = ze[y.defIdx] ?? ze[0] ?? me, je = y.targetIdxs.map((ue, Ue) => ({
      ...ze[ue] ?? Ze,
      ti: ue,
      delay: Ue * 0.055
    }));
    let Je = 0, qe = 0;
    if (b && !y.isSelf && !y.isAssist && !y.isDotTick && P >= u && P <= u + 0.24) {
      const ue = 1 - (P - u) / 0.24;
      let Ue = J.shake;
      if (oe ? Ue = ne && y.missKind === "deflect" ? 1 : 0 : y.fullAbsorb && (Ue = 1), y.killed ? Ue = Math.max(Ue, 4) : (ge || y.shieldBroken || y.vehicleBroken) && (Ue = Math.max(Ue, 3)), Ue > 0) {
        const tt = !!(d.isNarrow || m), nt = tt ? y.killed ? 4 : ge || y.shieldBroken ? 3 : 2 : y.killed ? 6 : ge || y.shieldBroken ? 5 : 4, We = tt ? 1 : 2;
        Je = a.clamp(
          Math.round(Math.sin(e * 0.46) * Ue * _ * ue),
          -nt,
          nt
        ), qe = Ue >= 3 ? a.clamp(Math.round(-Math.min(2, Ue * 0.5) * _ * ue), -We, We) : 0;
      }
    }
    const Te = a.getBakedBg(
      l,
      n,
      S.biome,
      S.atmo,
      S.indoor,
      R.seed,
      o,
      (s == null ? void 0 : s.paletteId) || a.prefs.paletteId
    );
    Te ? i.drawImage(Te, 0, 0) : (i.fillStyle = o.K0, i.fillRect(0, 0, l, n)), we(i, h, f, P, Z, H, o), Le(i, q, Z, H, E, o, "back");
    const De = x(G.material, o, Y);
    let $e = null;
    if (b)
      if (y.isSelf || y.isAssist) {
        const ue = y.defenseEvent === "support_shield";
        $e = {
          active: !0,
          mode: "support",
          focusX: Ze.x,
          focusY: Ze.y,
          windP: a.clamp(P / Math.max(0.1, u), 0, 1),
          intensity: 0.65,
          ramp: ue ? x("cryo_shard", o, o.CYAN) : x(
            G.material === "holy_light" ? "holy_light" : "caustic_mist",
            o,
            o.GREEN
          )
        };
      } else P < u ? $e = {
        active: !0,
        mode: "windup",
        focusX: Oe.x,
        focusY: Oe.y,
        windP: a.clamp(P / Math.max(0.05, u), 0, 1),
        intensity: 0.45 + (J.tier >= 2 ? 0.3 : 0.1),
        ramp: y.trueDmg ? x("shadow_void", o, o.VIOLET) : De
      } : !oe && P < u + 0.3 && ($e = {
        active: !0,
        mode: "impact",
        focusX: Ze.x,
        focusY: Ze.y,
        intensity: 0.6 * (1 - (P - u) / 0.3),
        ramp: De
      });
    w.drawHd2dAtmosphere(i, l, n, j, S, E, o, $e);
    const Ne = (ue, Ue, tt) => {
      var St, ut;
      const nt = !!tt.baselineLow, We = {
        dx: 0,
        liftY: nt ? 1 : 0,
        hitFlash: !1,
        flashHex: null,
        isActive: !1,
        afterDx: null,
        breath: Math.floor(E * (nt ? 4.2 : 2.2) + Ue) % 2 === 0 ? 0 : 1,
        glintPulse: Math.floor(E * 3.4 + (tt.seed & 7)) % 5 === 0,
        healSweepP: -1
      };
      if (!b) return We;
      const ot = ue === "ally" ? y.pre.allyHp[Ue] ?? 0 : y.pre.foeHp[Ue] ?? 0, dt = !y.isDotTick && y.side === ue && y.atkIdx === Ue && ot > 0, ct = !y.isSelf && y.targetSide === ue && y.targetIdxs.includes(Ue), Ce = ue === "ally" ? 1 : -1;
      if (dt) {
        if (We.isActive = !0, We.breath = 0, y.isSelf && y.defenseEvent === "support_heal")
          return We.healSweepP = a.clamp((P - 0.16) / 0.6, 0, 1), We;
        const mt = [
          "close_slash",
          "cross_slash",
          "linear_thrust",
          "rapier_thrust",
          "point_burst",
          "hammer_smash",
          "shadow_rend"
        ].includes(G.trajectory), Kt = G.modifier === "high_drop", Tt = G.modifier === "low_sweep", at = y.isSelf || y.isAssist ? 3 : (mt ? tt.isSwarm ? 9 : 14 : 4) + (Tt ? 4 : 0), yt = Math.max(2, Math.round(at * _)), pt = Math.max(1, Math.round(4 * _));
        if (P < L.windEnd) {
          const ft = a.easeInQuad(P / Math.max(0.05, L.windEnd));
          We.dx = -Math.round(ft * pt) * Ce, Kt ? We.liftY = -Math.round(ft * 9 * _) : Tt && (We.liftY = Math.round(ft * 2));
        } else if (P < u + 0.24) {
          const ft = a.easeOutExpo(a.clamp((P - L.windEnd) / 0.16, 0, 1));
          We.dx = Math.round(a.lerp(-pt, yt, ft)) * Ce, We.liftY = Kt ? -Math.round(a.lerp(11 * _, 0, ft)) : Tt ? 2 : -Math.round(Math.sin(ft * Math.PI * 0.65) * 4 * _), We.afterDx = Math.round(We.dx * 0.45);
        } else if (P < 0.88) {
          const ft = a.easeOutCubic(a.clamp((P - (u + 0.24)) / 0.2, 0, 1));
          We.dx = Math.round(a.lerp(yt, 0, ft)) * Ce;
        }
      }
      if (ct && y.isAssist && P >= u)
        return We.healSweepP = a.clamp((P - u) / 0.45, 0, 1), We;
      if (ct && !y.isAssist && P >= u && P <= 0.9) {
        const mt = a.clamp((P - u) / 0.44, 0, 1);
        if (oe)
          if (te) We.dx = 0;
          else if (y.missKind === "deflect") We.dx = mt < 0.35 ? Ce : 0;
          else {
            const Kt = Math.round(Math.max(4, 10 * _) * Math.sin(mt * Math.PI));
            We.dx = -Kt * Ce, We.liftY = -2, We.afterDx = Math.round(-Kt * 0.4 * Ce);
          }
        else if (y.fullAbsorb || y.isControl)
          We.dx = -Math.round(Math.max(2, 3 * _) * Math.sin(mt * Math.PI)) * Ce;
        else {
          const Kt = ((St = y.artifact) == null ? void 0 : St.weaponWeight) === "heavy" ? 2 : ((ut = y.artifact) == null ? void 0 : ut.weaponWeight) === "light" ? -1 : 0, Tt = Math.max(
            1,
            Math.round(
              (J.knock + Kt) * _ * a.easeOutCubic(Math.min(1, mt * 1.6)) * (1 - Math.max(0, (mt - 0.58) / 0.42))
            )
          );
          We.dx = -Tt * Ce, We.liftY = J.lift > 0 && mt < 0.34 ? -Math.max(1, Math.round(J.lift * _)) : 0;
          const at = P - u, yt = !!(y.killed || ge || y.shieldBroken || y.vehicleBroken), pt = yt ? 0.11 : J.tier >= 2 || y.trueDmg ? 0.08 : J.tier >= 1 ? 0.06 : 0.04;
          at >= 0 && at <= pt && (We.hitFlash = !0, yt && at > 0.045 ? We.flashHex = y.shieldBroken ? o.CYAN.hi : y.trueDmg ? o.VIOLET.hi : o.GOLD.hi : We.flashHex = o.K3);
        }
      }
      return We;
    }, Ge = (ue, Ue) => Math.round(a.clampToSafeBox(ue, M.y1, Ue, 0, M).x), Ye = [];
    k.allies.forEach((ue, Ue) => {
      const tt = Z[Ue] ?? me;
      Ye.push({
        u: ue,
        idx: Ue,
        pos: tt,
        hp: V.allyHp[Ue] ?? 0,
        sh: V.allySh[Ue] ?? 0,
        vh: V.allyVh[Ue] ?? 0,
        killedHere: y.targetSide === "ally" && y.killedIdxs.includes(Ue),
        pose: Ne("ally", Ue, ue)
      });
    }), k.foes.forEach((ue, Ue) => {
      const tt = H[Ue] ?? me;
      Ye.push({
        u: ue,
        idx: Ue,
        pos: tt,
        hp: V.foeHp[Ue] ?? 0,
        sh: V.foeSh[Ue] ?? 0,
        vh: V.foeVh[Ue] ?? 0,
        killedHere: y.targetSide === "foe" && y.killedIdxs.includes(Ue),
        pose: Ne("foe", Ue, ue)
      });
    }), Ye.sort((ue, Ue) => ue.pos.y - Ue.pos.y), (Vt = le == null ? void 0 : le.drawStageBackdrop) == null || Vt.call(le, i, { vw: l, vh: n, horizonY: j, tSec: E, pal: o, K: a, data: h });
    for (const ue of Ye) {
      let Ue = 16, tt = !1;
      ue.hp <= 0 && (ue.u.zeroHpBehavior === "downed" ? (Ue = 9, tt = !0) : b && ue.killedHere && P >= u ? Ue = Math.round((1 - a.clamp((P - u) / 0.36, 0, 1)) * 14) : Ue = 0);
      const nt = ue.pos.halfW || Ae(ue.u, m), We = Ge(ue.pos.x + ue.pose.dx, nt), ot = ue.u.isSwarm && !y.isSelf && !y.isAssist && y.targetSide === ue.u.side && y.defIdx === ue.idx, dt = b && ot && y.swarmLoss > 0 && P >= u ? a.clamp((P - u) / 0.38, 0, 1) : 0;
      if (ue.pose.afterDx !== null && Ue >= 16) {
        const Ce = Ge(ue.pos.x + ue.pose.afterDx, nt);
        re(i, ue.u, Ce, ue.pos.y, ue.hp, ue.sh, ue.vh, o, {
          ditherLv: 6,
          liftY: ue.pose.liftY,
          tSec: E,
          compact: m,
          unitIdx: ue.idx
        });
      }
      const ct = ue.pose.isActive && b && P >= L.windEnd && P <= u + 0.28 ? Math.sin(
        a.clamp((P - L.windEnd) / Math.max(0.1, u + 0.28 - L.windEnd), 0, 1) * Math.PI
      ) : 0;
      if (re(i, ue.u, We, ue.pos.y, ue.hp, ue.sh, ue.vh, o, {
        bankOverlays: D,
        strikeKick: ct,
        compact: m,
        unitIdx: ue.idx,
        scopeId: s == null ? void 0 : s.scopeId,
        ditherLv: Ue,
        isDowned: tt,
        tSec: E,
        hitFlash: ue.pose.hitFlash,
        flashHex: ue.pose.flashHex,
        isActive: ue.pose.isActive,
        liftY: ue.pose.liftY,
        breath: ue.pose.breath,
        glintPulse: ue.pose.glintPulse,
        healSweepP: ue.pose.healSweepP,
        healTone: Y,
        casualtyAnimP: dt,
        casualtyCount: y.swarmLoss
      }), ue.pose.isActive && Ue >= 16 && !tt) {
        const Ce = Math.floor(E * 7) % 2, St = We, ut = Math.max(
          6,
          Math.round(ue.pos.y - (m ? 44 : 49) + ue.pose.liftY + Ce)
        ), mt = ue.u.side === "foe" ? o.RED : Y;
        i.fillStyle = o.K0, i.fillRect(St - 3, ut - 1, 7, 3), i.fillRect(St - 2, ut + 2, 5, 2), i.fillRect(St - 1, ut + 4, 3, 1), i.fillStyle = mt.hi, i.fillRect(St - 2, ut, 5, 1), i.fillRect(St - 1, ut + 1, 3, 1), i.fillStyle = o.K3, i.fillRect(St, ut + 2, 1, 1), a.fillBayer(i, Math.max(2, St - 14), Math.round(ue.pos.y) - 1, 28, 2, 10, mt.mid);
      }
      Ue >= 16 && ((ii = le == null ? void 0 : le.drawUnitOverlay) == null || ii.call(le, i, {
        unit: ue.u,
        cx: We,
        groundY: ue.pos.y + ue.pose.liftY,
        hp: ue.hp,
        isActive: ue.pose.isActive,
        tSec: E,
        pal: o,
        K: a
      }));
    }
    Le(i, q, Z, H, E, o, "front");
    let xe = null;
    if (b) {
      const ue = {
        fromX: Oe.x,
        fromY: Oe.y,
        targetX: Ze.x,
        targetY: Ze.y
      };
      if (!(((Pt = le == null ? void 0 : le.drawCustomFx) == null ? void 0 : Pt.call(le, i, {
        vw: l,
        vh: n,
        beat: y,
        beatT: P,
        fx: ue,
        pal: o,
        tone: Y,
        tSec: E,
        K: a
      })) === !0)) {
        const tt = ((Yt = y.artifact) == null ? void 0 : Yt.weaponWeight) === "heavy" ? 1.12 : ((zt = y.artifact) == null ? void 0 : zt.weaponWeight) === "light" ? 0.9 : 1, nt = a.clamp(0.72 + 0.28 * _, 0.72, 1), We = (oe || y.fullAbsorb ? 0.8 : J.scale) * tt * nt, ot = !oe && !y.fullAbsorb && J.tier >= 2, dt = P < L.windEnd ? a.clamp(P / Math.max(0.05, L.windEnd), 0, 1) : -1, ct = P < u ? a.clamp((P - 0.08) / Math.max(0.08, u - 0.08), 0, 1) : 1;
        if (ie(i, l, G.windup, dt, y, ue, o, Y, We), y.isActiveSkill && dt > 0.05 && dt < 1 && X(
          i,
          ue.fromX,
          ue.fromY - 22,
          dt,
          10,
          y.beatSeed ^ 1306,
          o,
          S.worldDomain === "fantasy" ? De : o.GOLD,
          Math.round(14 * We)
        ), y.isMultiHit && !oe && !y.fullAbsorb && !y.isSelf && !y.isAssist) {
          const at = [u - 0.08, u + 0.08, u + 0.24].map(
            (yt) => a.clamp(yt, 0.16, 0.78)
          );
          at.forEach((yt, pt) => {
            const ft = P >= yt && P <= yt + 0.24 ? a.clamp((P - yt) / 0.24, 0, 1) : -1;
            if (ft >= 0) {
              const Gt = {
                fromX: ue.fromX,
                fromY: ue.fromY,
                targetX: ue.targetX + (pt - 1) * 5,
                targetY: ue.targetY + (pt % 2 === 0 ? -3 : 4)
              };
              be(
                i,
                l,
                G.trajectory,
                G.material,
                ft,
                1,
                y,
                Gt,
                o,
                De,
                We * (pt === at.length - 1 ? 1.04 : 0.78),
                pt === at.length - 1 && ot,
                !1,
                p
              ), ke(
                i,
                G.impact,
                G.material,
                ft,
                y,
                Gt,
                o,
                De,
                We * (pt === at.length - 1 ? 0.96 : 0.78),
                pt === at.length - 1 && ot
              );
            }
          }), Re(
            i,
            G.aftermath,
            P >= u ? (P - u) * 1.05 : -1,
            y,
            ue,
            o,
            De,
            J.debris
          );
        } else {
          const at = y.isAoe && je.length > 1 ? je : [{ x: ue.targetX, y: ue.targetY, delay: 0 }];
          at.forEach((yt, pt) => {
            const ft = P - (yt.delay || 0), Gt = ft >= u - 0.02 && ft <= u + L.actDur ? a.clamp((ft - (u - 0.02)) / L.actDur, 0, 1) : -1, Qt = ft >= u ? (ft - u) * 1.05 : -1, Ut = {
              fromX: ue.fromX,
              fromY: ue.fromY,
              targetX: yt.x,
              targetY: yt.y
            };
            be(
              i,
              l,
              G.trajectory,
              G.material,
              Gt,
              ct,
              y,
              Ut,
              o,
              De,
              at.length > 1 ? We * 0.88 : We,
              ot,
              oe,
              p
            ), !oe && !y.fullAbsorb && !y.isSelf && !y.isAssist && ke(
              i,
              G.impact,
              G.material,
              Gt,
              y,
              Ut,
              o,
              De,
              at.length > 1 ? We * 0.88 : We,
              ot && pt === 0
            ), Re(
              i,
              G.aftermath,
              Qt,
              y,
              Ut,
              o,
              De,
              oe || y.fullAbsorb || y.isSelf || y.isAssist || y.isControl ? 0 : Math.floor(J.debris / at.length)
            );
          });
        }
        Ie(i, y, P, u, ue, o);
        const Ce = y.killed || J.tier >= 3, St = !!(y.shieldBroken || y.vehicleBroken), ut = Ce || St || ge, mt = J.tier >= 2 || y.isAoe || y.trueDmg, Kt = J.tier >= 1;
        if (R.enableFrameBreak && !oe && !y.fullAbsorb && !y.isSelf && !y.isAssist && (ut || mt || Kt)) {
          const at = Ce ? 0.42 : ut ? 0.34 : mt ? 0.28 : 0.2;
          if (P >= u && P < u + at) {
            const yt = a.clamp((P - u) / at, 0, 1), pt = yt > 0.6 ? 1 - (yt - 0.6) / 0.4 : 1, ft = y.vehicleBroken ? x("holy_light", o, o.GOLD) : y.shieldBroken ? x("cryo_shard", o, o.CYAN) : y.trueDmg ? x("shadow_void", o, o.VIOLET) : De, Gt = Ce ? 0.45 : ge || St ? 0.36 : mt ? 0.24 : 0.12, Qt = Ce || St || ge ? a.easeOutCubic(Math.min(1, yt * 3.5)) * pt : 0;
            if (xe = {
              vigAlpha: Gt * pt,
              letterboxAmt: Qt,
              focusVx: Ze.x,
              focusVy: Ze.y - 20,
              ramp: ft
            }, ut) {
              const Ut = Ze.x >= Oe.x ? 1 : -1, Xt = a.clampToSafeBox(Ze.x, Ze.y - 20, 10, 10, M);
              w.drawElementalShatterShards(
                i,
                l,
                n,
                Math.round(Xt.x),
                Math.round(Xt.y),
                Ut,
                yt,
                y.beatSeed,
                _,
                ft,
                Ce
              );
            }
          }
        }
      }
    }
    a.drawWeather(i, l, n, S.weather, E, R.seed, o, R.perfTier);
    for (const ue of Ye) {
      if (!ue.u.isSwarm || ue.hp <= 0) continue;
      const Ue = Math.max(
        1,
        Math.ceil(ue.hp / Math.max(1, ue.u.maxHp) * Math.max(3, ue.u.countMax))
      ), tt = ue.u.swarmState === "collapsed" || ue.hp / Math.max(1, ue.u.maxHp) <= 0.35, nt = `X${Ue}`, We = a.measurePixelText(nt, 1) + 4, ot = ue.pos.halfW || Ae(ue.u, m), dt = Ge(ue.pos.x + ue.pose.dx, ot), ct = a.clamp(Math.round(dt + (ue.u.side === "foe" ? 6 : -14)), 2, l - We - 2), Ce = Math.max(6, Math.round(ue.pos.y - (m ? 42 : 47) + ue.pose.liftY));
      i.fillStyle = o.K0, i.fillRect(ct - 1, Ce - 1, We + 2, 9), i.fillStyle = tt ? o.RED.mid : o.GOLD.mid, i.fillRect(ct, Ce, We, 1), i.fillRect(ct, Ce + 6, We, 1), i.fillStyle = o.K0, i.fillRect(ct, Ce + 1, We, 5), a.drawPixelText(
        i,
        nt,
        ct + We / 2,
        Ce + 3.5,
        tt ? o.RED.hi : o.GOLD.hi,
        tt ? o.RED.mid : o.K3,
        o.K0,
        1,
        "center"
      );
    }
    if (b && P >= u && P <= 0.94) {
      const ue = a.clamp((P - u) / 0.48, 0, 1), Ue = Math.round(
        ue < 0.24 ? a.easeOutExpo(ue / 0.24) * 10 : 10 - a.easeInQuad((ue - 0.24) / 0.76) * 3
      ), tt = a.clamp(
        Math.round(Ze.x),
        Math.min(22, M.x0 + 12),
        Math.max(22, l - 22)
      ), nt = a.clamp(Math.round(Ze.y - (m ? 38 : 44) - Ue), 12, n - 14);
      if (y.isMultiHit && !oe && !y.fullAbsorb && !y.isSelf && !y.isAssist && y.multiParts.length > 1) {
        const We = [u - 0.08, u + 0.08, u + 0.24].map(
          (ot) => a.clamp(ot, 0.16, 0.78)
        );
        We.forEach((ot, dt) => {
          if (P < ot || P > ot + 0.34) return;
          const ct = a.clamp((P - ot) / 0.34, 0, 1), Ce = a.clamp(
            Math.round(Ze.x + (dt - 1) * Math.round(10 * _)),
            16,
            l - 16
          ), St = a.clamp(
            Math.round(Ze.y - 36 - dt * 4 - Math.sin(ct * Math.PI) * 5),
            12,
            n - 12
          ), ut = y.multiParts[dt] ?? 1;
          a.drawPixelText(
            i,
            `-${ut}`,
            Ce,
            St,
            o.K3,
            dt === We.length - 1 ? Y.hi : Y.mid,
            o.K0,
            1,
            "center"
          );
        });
      } else if (y.spawnedHazard && y.dmg === 0)
        a.drawPixelSeal(i, "FIELD", tt, nt, ue, o, o.GOLD);
      else if (y.isControl)
        a.drawPixelIcon5(i, "cc", tt - 13, nt - 2, o.K3, o.GOLD.hi, o.K0), a.drawPixelText(i, "LOCK", tt + 4, nt, o.K3, o.GOLD.hi, o.K0, 1, "center");
      else if (y.defenseEvent === "warp_apply")
        a.drawPixelIcon5(i, "warp", tt - 13, nt - 2, o.K3, o.VIOLET.hi, o.K0), a.drawPixelText(i, "WARP", tt + 4, nt, o.K3, o.VIOLET.hi, o.K0, 1, "center");
      else if (y.defenseEvent === "support_shield")
        a.drawPixelIcon5(i, "shield", tt - 13, nt - 2, o.K3, o.CYAN.hi, o.K0), a.drawPixelText(i, `+${y.dmg}`, tt + 4, nt, o.K3, o.CYAN.hi, o.K0, 1, "center");
      else if (y.defenseEvent === "support_heal")
        a.drawPixelIcon5(i, "heal", tt - 13, nt - 2, o.K3, o.GREEN.hi, o.K0), a.drawPixelText(
          i,
          `+${y.dmg}`,
          tt + 4,
          nt,
          o.K3,
          o.GREEN.hi,
          o.K0,
          1,
          "center"
        );
      else if (ne) {
        const We = y.missKind === "deflect" ? "GUARD" : y.missKind === "resist" ? "RESIST" : "MISS", ot = y.missKind === "deflect" ? o.GOLD.hi : y.missKind === "resist" ? o.CYAN.hi : o.K2;
        a.drawPixelText(i, We, tt, nt, o.K3, ot, o.K0, 1, "center");
      } else if (y.outcome === "fumble")
        a.drawPixelText(i, "FAIL", tt, nt, o.K3, o.RED.mid, o.K0, 1, "center");
      else if (y.fullAbsorb)
        a.drawPixelIcon5(i, "shield", tt - 13, nt - 2, o.K3, o.CYAN.hi, o.K0), a.drawPixelText(
          i,
          `-${y.shieldAbsorb || y.vehicleAbsorb || 0}`,
          tt + 4,
          nt,
          o.CYAN.hi,
          o.CYAN.mid,
          o.K0,
          1,
          "center"
        );
      else if (y.dmg > 0) {
        const We = `-${y.dmg}`, ot = !m && (ge || J.tier >= 3) ? 2 : 1, dt = a.measurePixelText(We, ot), ct = Math.ceil(dt / 2), Ce = ct + (y.trueDmg || ge ? 9 : 2), St = ct + 2, ut = Math.ceil(5 * ot / 2) + 2, mt = M.x0 + Ce, Kt = M.x1 - St, Tt = mt <= Kt ? a.clamp(Math.round(Ze.x), mt, Kt) : Math.round((M.x0 + M.x1) * 0.5), at = a.clamp(
          nt,
          Math.max(12, M.y0 + ut),
          Math.max(12, M.y1 - ut)
        );
        ge && ue < 0.45 && a.drawPixelSpark(
          i,
          Tt,
          at,
          Math.round(9 * _ * (1 - ue)),
          o.GOLD.hi,
          o.K0
        ), y.trueDmg ? a.drawPixelIcon5(
          i,
          "true_d",
          Tt - ct - 8,
          at - 2,
          o.K3,
          o.VIOLET.hi,
          o.K0
        ) : ge && a.drawPixelIcon5(i, "crit", Tt - ct - 8, at - 2, o.K3, Y.hi, o.K0), a.drawPixelText(
          i,
          We,
          Tt,
          at,
          o.K3,
          y.trueDmg ? o.VIOLET.hi : ge || J.tier >= 2 ? Y.hi : Y.mid,
          o.K0,
          ot,
          "center"
        );
      } else
        a.drawPixelText(i, "FX", tt, nt, o.K3, Y.hi, o.K0, 1, "center");
      if (P >= u + 0.16) {
        const We = a.clamp((P - (u + 0.16)) / 0.24, 0, 1), ot = Math.round(n * 0.5);
        y.killed ? a.drawPixelSeal(
          i,
          y.zeroHpBehavior === "downed" ? "DOWN" : "KO",
          l * 0.5,
          ot,
          We,
          o,
          Y
        ) : y.vehicleBroken ? a.drawPixelSeal(i, "ARMOR", l * 0.5, ot, We, o, o.GOLD) : y.shieldBroken ? a.drawPixelSeal(i, "BREAK", l * 0.5, ot, We, o, o.CYAN) : y.trueDmg ? a.drawPixelSeal(
          i,
          ge ? "TRUE CRIT" : "TRUE",
          l * 0.5,
          ot,
          We,
          o,
          o.VIOLET
        ) : ge && a.drawPixelSeal(i, "CRIT", l * 0.5, ot, We, o, Y);
      }
    }
    const { w: et, h: it } = O, ve = l * 2, rt = n * 2, Lt = Math.floor((et - ve) / 2), Dt = Math.floor((it - rt) / 2), $t = { x0: Lt + 2, y0: Dt + 2, x1: Lt + ve - 2, y1: Dt + rt - 2 };
    if (t.fillStyle = o.K0, t.fillRect(0, 0, et, it), t.save(), t.translate(Je * 2, qe * 2), t.imageSmoothingEnabled = !1, t.drawImage(B, 0, 0, l, n, Lt, Dt, ve, rt), D.length > 0)
      for (const ue of D)
        try {
          const Ue = Lt + ue.slotX * 2, tt = Dt + ue.slotY * 2, nt = !!((xt = ue.entry.meta) != null && xt.overflow);
          t.save(), nt || (t.beginPath(), t.rect(Ue, tt, 40, 40), t.clip());
          const We = ue.downed ? "downed" : ue.hitFlash ? "hit" : ue.strikeKick > 0.05 ? "attack" : "idle", ot = ue.downed ? 1 : ue.hitFlash ? 0.25 : a.clamp(ue.strikeKick || 0, 0, 1), dt = nt ? m ? 46 : 58 : 38;
          typeof ue.entry.drawSprite == "function" ? ue.entry.drawSprite(
            t,
            Ue + 20,
            tt + 39,
            o,
            ue.tone,
            {
              tSec: E,
              phase: We,
              progress: ot,
              breath: ue.breath || 0,
              strikeKick: ue.strikeKick || 0
            },
            {
              maxDrawW: dt,
              maxDrawH: dt,
              hitFlash: ue.hitFlash,
              flipX: ue.isFoe,
              integerSnap: !0,
              safeRect: nt ? $t : null
            }
          ) : ue.entry.rig && Me(t, ue.entry.rig, Ue + 20, tt + 20, dt, dt, {
            tSec: E,
            progress: ot,
            flipX: ue.isFoe,
            alpha: ue.downed ? 0.55 : 1
          }), t.restore();
        } catch {
        }
    if (p.length > 0)
      for (const ue of p)
        try {
          ue.kind === "weapon" ? Se(t, Lt, Dt, ue) : ce(t, Lt, Dt, ve, rt, ue);
        } catch {
        }
    t.restore(), xe && w.drawHd2dImpactVignette(
      t,
      et,
      it,
      Lt + xe.focusVx * 2,
      Dt + xe.focusVy * 2,
      xe,
      o
    ), t.save(), t.translate(Je, qe);
    const Mt = S.round.initiativeLabel ? ` · ${S.round.initiativeLabel}` : "", _t = m ? `${S.round.roundTag} // ${k.allies.length}V${k.foes.length}${Mt}` : `${S.round.roundTag} // ${k.allies.length}V${k.foes.length} · ${S.worldDomainLabel}${Mt}`, lt = Math.max(84, Math.floor(et * (m ? 0.56 : 0.62))), wt = Math.max(54, Math.floor(et * (m ? 0.36 : 0.34)));
    a.drawCornerBadge(t, _t, o, Y, lt), a.drawComicText(
      t,
      `${S.biomeLabel}·${S.indoor ? "室内" : S.atmoLabel}·${S.weatherLabel}`,
      et - 6,
      10,
      o.K2,
      o.K0,
      "right",
      `${m ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`,
      2,
      wt
    );
    const Bt = (s == null ? void 0 : s.tickerStyle) ?? "tactical";
    b && y.artifact && Ee(
      t,
      y,
      P,
      Lt + Oe.x * 2,
      Dt + Oe.y * 2,
      et,
      o,
      Bt === "tactical" ? m ? 38 : 42 : 18,
      it
    );
    const ti = (y.isDotTick ? y.defName ?? "" : y.atkName ?? "").slice(0, 6), It = String(y.move || "").slice(0, m ? 10 : 12);
    let gt = "";
    y.killed ? gt = y.zeroHpBehavior === "downed" ? "DOWN" : "KO" : y.isAssist ? gt = "ASSIST" : y.isControl ? gt = "CC" : y.defenseEvent === "warp_apply" ? gt = "WARP" : y.spawnedHazard ? gt = "FIELD" : y.outcome === "crit" ? gt = "CRIT" : y.outcome === "miss" ? gt = y.missKind === "deflect" ? "GUARD" : y.missKind === "resist" ? "RESIST" : "MISS" : y.trueDmg ? gt = "TRUE" : y.isAoe && (gt = "AOE");
    const jt = ((li = y.roll) == null ? void 0 : li.advantageDelta) ?? 0;
    if (jt > 0 ? gt = gt ? `ADV·${gt}` : "ADV+" : jt < 0 && (gt = gt ? `DIS·${gt}` : "DIS-"), Bt === "tactical")
      Be(
        t,
        et,
        y,
        K,
        c,
        P,
        b,
        o,
        Y,
        ti,
        It,
        gt
      );
    else if (Bt === "float" && b && P >= 0.06 && P <= 0.78) {
      const ue = Math.min(84, et - 12), Ue = a.clamp(
        Math.round(Lt + Oe.x * 2 - ue * 0.5),
        6,
        Math.max(6, et - ue - 6)
      ), tt = Math.max(24, Dt + Oe.y * 2 - 96);
      t.fillStyle = o.K0, t.fillRect(Ue, tt - 8, ue, 15), t.strokeStyle = Y.mid, t.lineWidth = 1, t.strokeRect(Ue + 0.5, tt - 7.5, ue - 1, 14), a.drawComicText(
        t,
        It,
        Ue + ue * 0.5,
        tt,
        Y.hi,
        o.K0,
        "center",
        '900 8.5px "JetBrains Mono","PingFang SC",monospace',
        1.5,
        ue - 6
      );
    } else {
      const ue = Math.max(2, Math.round((et - 28) * P));
      t.fillStyle = o.K1, t.fillRect(0, it - 2, et - 26, 2), t.fillStyle = Y.mid, t.fillRect(0, it - 2, ue, 2);
    }
    return t.restore(), {
      adapterLabel: S.adapterLabel,
      worldDomainLabel: S.worldDomainLabel,
      beatIdx: K,
      beatNum: K + 1,
      beatTotal: c,
      inActive: b,
      postImpact: $,
      snap: V,
      activeHazards: q,
      move: y.move,
      weaponLabel: G.weaponVariantLabel || y.weaponVariantLabel || y.weaponLabel || "",
      toneKey: y.toneKey,
      actionTopology: y.actionTopology,
      statusTag: y.spawnedHazard ? y.spawnedHazard.label : y.isControl ? y.controlLabel ?? "控场" : y.isAssist ? "友方支援" : J.label,
      recipeLabels: G.labels,
      routeTier: y.routeTier || ""
    };
  }
  const U = () => {
    if (a.clearBackdropCache(), a.releaseCanvas(z), z = null, Q = null, N = 0, de = 0, he) {
      try {
        he.dispose();
      } catch {
      }
      he = null;
    }
  };
  return {
    BIOME_KEYS: ki,
    LABELS: bt,
    CADENCE_PROFILES: di,
    createNonRepeatingDeck: Fe,
    normalizeData: W,
    parse: W,
    getDurationMs: C,
    getPreviewMs: ae,
    getTriggers: ee,
    renderFrame: I,
    render: I,
    clearCache: U,
    dispose: U
  };
}
const Sl = "4.0.0-pure-universal-dna";
function pn(g, a, w) {
  return Math.max(a, Math.min(w, g));
}
function Pi(g, a = pn) {
  const w = String(g ?? ""), A = w.match(/(?:MaxHP|HP|生命值?)\s*[:：=]?\s*(\d+)/i), F = w.match(/(?:AC|护甲|防御)\s*[:：=]?\s*(\d+)/i), v = w.match(/(?:DC|难度|威压)\s*[:：=]?\s*(\d+)/i), le = A ? He(A[1], 0) : 0, he = F ? He(F[1], 0) : 0, z = v ? He(v[1], 0) : 0, Q = /平民|非战|无武装|普通人/.test(w) && le === 0 || le === 0 && he === 0 && z === 0;
  let N = 18;
  Q || (N = a(Math.round(le * 0.62 + he * 1.45 + z * 1.25), 22, 100), le >= 80 && (N = Math.max(N, 88)));
  const de = [];
  return le > 0 && de.push(`HP ${le}`), he > 0 && de.push(`AC ${he}`), z > 0 && de.push(`DC ${z}`), { hp: le, ac: he, dc: z, isCivilian: Q, threat: N, statPills: de };
}
function gl(g) {
  const a = {
    personality: "",
    speechStyle: "",
    quote: "",
    appearance: "",
    relation: "",
    status: ""
  };
  if (!Array.isArray(g)) return a;
  for (const w of g) {
    const A = String((w == null ? void 0 : w.k) ?? "").trim(), F = String((w == null ? void 0 : w.v) ?? "").trim();
    !A || !F || (/性格底色|性格|气质/.test(A) ? a.personality = F : /语言风格|口吻|语态/.test(A) ? a.speechStyle = F : /典型台词|台词|语录|口头禅/.test(A) ? a.quote = F : /外观|武装|外貌|装束|特征/.test(A) ? a.appearance = a.appearance ? `${a.appearance} ${F}` : F : /关系|态度|好感|阵营变化/.test(A) ? a.relation = F : /状态|伤势|阶段/.test(A) && (a.status = F));
  }
  return a;
}
function Ai(g, a, w, A, F, v) {
  const le = [
    g.target,
    g.camp,
    g.role,
    g.panel,
    (g.keywords || []).join(" "),
    (g.details || []).map((de) => `${de.k} ${de.v}`).join(" ")
  ].join(" "), he = mi(le, /载具|装甲|机甲/.test(le)), z = /男|少年|大叔|硬汉/.test(le) ? "male" : /中性|学者|未知/.test(le) ? "universal" : "female", Q = /目镜|护目|赛博|扫光/.test(le) ? "visor_scan" : /眼罩|独眼|战损/.test(le) ? "scarred" : /觉醒|亮瞳|发光/.test(le) ? "glow" : /冷峻|冷酷|漠然/.test(le) ? "cold" : z === "male" || /坚毅|严肃/.test(le) ? "determined" : "smile", N = /浮空|漂浮|悬浮/.test(le) ? "float" : /倒地|重伤|昏迷/.test(le) ? "downed" : "stand";
  return {
    bodyRig: "human",
    headBase: z,
    hairSlot: "none",
    headSlot: "none",
    faceSlot: Q,
    garbSlot: "neutral",
    handSlot: "none",
    backSlot: "none",
    blushMode: z === "male" ? "none" : "auto",
    colorTheme: "NEUTRAL",
    auraSlot: "none",
    poseState: N,
    iconKey: v.classifyWeaponIcon(g.role, le, ""),
    arch: he
  };
}
function dl(g, a, w, A) {
  const F = `${g.camp} ${g.role} ${(g.keywords || []).join(" ")}`, v = !!(w != null && w.hasFantasy);
  if (A && A.mode === "change") {
    const le = A.primaryKind;
    if (le === "camp_flip") return g.isEnemy ? "RED" : "CYAN";
    if (le === "role_evolve") return v ? "GOLD" : "CYAN";
    if (le === "relation_shift") return "GREEN";
    if (le === "status_shift") return A.isRecovery ? "GREEN" : "RED";
  }
  return g.isEnemy ? v && /暗影|亡灵|深渊|诅咒|幽影|灵体/.test(F) && !/红|血|火|炎|魔王/.test(F) ? "VIOLET" : "RED" : /友方|同伴|盟友/.test(g.camp) ? /光明|圣焰|太阳|金/.test(F) ? "GOLD" : /自然|药|医|游侠|森|治愈/.test(F) ? "GREEN" : /骑士|剑|圣|先锋|卫|铁壁|翼装/.test(F) ? "CYAN" : "GOLD" : v && /秘|占|灵|影/.test(F) ? "VIOLET" : /绯|红|双刃/.test(F) ? "RED" : /医|药|商|森/.test(F) ? "GREEN" : "GOLD";
}
function _n(g, a, w) {
  return w && w.mode === "change" ? w.primaryKind === "camp_flip" ? "boss_rift" : w.primaryKind === "role_evolve" ? "heroic_cut" : w.primaryKind === "status_shift" ? "crisis_shift" : "dossier" : a.threat >= 82 || /首领|BOSS|魔王|领主|统帅|霸主/i.test(`${g.role} ${g.target}`) ? "boss_rift" : a.isCivilian || /掌柜|侦探|学者|医师|商人|平民/.test(`${g.role} ${g.panel}`) ? "dossier" : g.isEnemy || /骑士|剑士|战士|先锋|猎手|刺客|游侠|翼装/.test(g.role) ? "heroic_cut" : "dossier";
}
function wn(g, a, w) {
  if (w && w.mode === "change") {
    if (w.primaryKind === "camp_flip") return "MANIC_SPIKE";
    if (w.primaryKind === "role_evolve") return "RESONANT_SINE";
    if (w.primaryKind === "status_shift")
      return w.isRecovery ? "RESONANT_SINE" : "GLITCH_NOISE";
    if (w.primaryKind === "relation_shift") return "RESONANT_SINE";
  }
  return g === "boss_rift" || a.threat >= 80 ? "MANIC_SPIKE" : g === "heroic_cut" ? "SQUARE_DATA" : "HEARTBEAT";
}
function Kn(g, a, w, A, F) {
  var Fe;
  const v = !!A.isBaselineLost, le = A.modeOverride || "auto";
  if (v || le === "debut")
    return {
      mode: "debut",
      isBaselineLost: v,
      primaryKind: null,
      isRecovery: !1,
      changeKinds: [],
      changes: [],
      prevProfile: null
    };
  let he = null;
  const z = (Fe = A.prevStat) == null ? void 0 : Fe.角色;
  if (F.isObj(A.prevParsed))
    he = Di(A.prevParsed, A.scene || {});
  else if (F.isObj(z) && g.coreName) {
    const Ve = z[g.target] ?? z[g.coreName];
    if (Ve != null) {
      const W = String(Ve), C = W.split(/[|｜]/).map((ae) => ae.trim()).filter(Boolean);
      he = Di(
        {
          target: g.target,
          coreName: g.coreName,
          camp: /敌方|敌对/.test(W) ? "敌方" : /友方|盟友|同伴/.test(W) ? "友方" : "中立",
          role: C[0] || g.role,
          panel: C.find((ae) => /HP|AC|DC/i.test(ae)) || "",
          keywords: C.slice(1, 4),
          details: [{ k: "档案快照", v: W }]
        },
        {}
      );
    }
  }
  if (!he)
    return {
      mode: "debut",
      isBaselineLost: !1,
      primaryKind: null,
      isRecovery: !1,
      changeKinds: [],
      changes: [],
      prevProfile: null
    };
  const Q = Pi(he.panel, F.clamp), N = gl(he.details), de = [], Me = /* @__PURE__ */ new Set();
  let Se = !1;
  if (he.camp && g.camp && he.camp !== g.camp && (Me.add("camp_flip"), de.push({
    field: "阵营",
    prev: he.camp,
    cur: g.camp,
    toneKey: g.isEnemy ? "RED" : "CYAN"
  })), he.role && g.role && he.role !== g.role && (Me.add("role_evolve"), de.push({ field: "职阶", prev: he.role, cur: g.role, toneKey: "GOLD" })), Q.hp !== a.hp || Q.ac !== a.ac || Q.dc !== a.dc) {
    const Ve = Q.hp > 0 && a.hp < Q.hp;
    Ve && a.hp <= Math.max(4, Math.round(Q.hp * 0.35)) ? Me.add("status_shift") : Me.add("panel_upgrade"), de.push({
      field: "面板",
      prev: he.panel || "平民",
      cur: g.panel || "平民",
      toneKey: Ve ? "RED" : "GOLD"
    });
  }
  N.relation !== w.relation && (N.relation || w.relation) && (Me.add("relation_shift"), de.push({
    field: "关系",
    prev: N.relation || "初识",
    cur: w.relation || "变化",
    toneKey: "GREEN"
  })), N.status !== w.status && (N.status || w.status) && (Me.add("status_shift"), Se = /恢复|痊愈|振作|站起|苏醒/.test(w.status) && !/重伤|濒死|倒地/.test(w.status), de.push({
    field: "状态",
    prev: N.status || "正常",
    cur: w.status || "变化",
    toneKey: Se ? "GREEN" : "RED"
  })), A.forceChangeKind && A.forceChangeKind !== "auto" && (Me.add(A.forceChangeKind), de.length || de.push({ field: "状态", prev: "旧态", cur: "新态", toneKey: "GOLD" }));
  const ce = Array.from(Me);
  if (!ce.length && le !== "change")
    return {
      mode: "debut",
      isBaselineLost: !1,
      primaryKind: null,
      isRecovery: !1,
      changeKinds: [],
      changes: [],
      prevProfile: null
    };
  const _e = [
    "camp_flip",
    "role_evolve",
    "status_shift",
    "relation_shift",
    "panel_upgrade"
  ];
  return {
    mode: "change",
    isBaselineLost: !1,
    primaryKind: A.forceChangeKind && A.forceChangeKind !== "auto" ? A.forceChangeKind : _e.find((Ve) => Me.has(Ve)) || ce[0] || "role_evolve",
    isRecovery: Se,
    changeKinds: ce,
    changes: de.slice(0, 3),
    prevProfile: he,
    prevMetrics: Q,
    prevTraits: N
  };
}
function En(g = {}, a, w) {
  var B, O;
  const {
    parsed: A,
    scene: F = {},
    floorCtx: v = {},
    statData: le = null,
    prevStat: he = null,
    prevParsed: z = null,
    controlOverrides: Q = {}
  } = g, N = Di(A, F), de = Pi(N.panel, a.clamp), Me = gl(N.details), Se = Array.isArray(Q.worldPacks) && Q.worldPacks.length ? Q.worldPacks : w.getEnabledPackIds(), ce = w.composeEnvelope(Se), _e = w.getEnabledPacks(Se), Pe = _e.map((e) => e.id), Fe = _e.map((e) => e.label), Ve = Fe.join(" + ") || "默认", W = ce.hasFantasy ? "arcane" : "grounded", C = Zl(v.timebarText || ""), ae = le == null ? void 0 : le.环境, ee = a.isObj(ae) ? ae : {}, se = String(ee.地点 || C.loc || F.loc || "旧城区石街").trim(), fe = String(ee.地点简记 || ee.场景简记 || "").trim(), re = String(ee.时间 || C.time || "").trim(), we = Bi(se, fe, re, F), Le = typeof F.seed == "number" ? F.seed >>> 0 : a.hash32(`${N.target}|${N.camp}|${N.role}|${se}`), Ke = typeof Q.geneSeed == "number" ? Q.geneSeed >>> 0 : Le, X = Kn(
    N,
    de,
    Me,
    {
      prevParsed: z,
      prevStat: he,
      scene: F,
      isBaselineLost: !!v.isBaselineLost,
      modeOverride: Q.modeOverride || "auto",
      forceChangeKind: Q.changeKindOverride || "auto"
    },
    a
  ), x = Ai(N, de, Me, ce, Ke, a), ye = a.isObj(Q.dnaLock) ? Q.dnaLock : {}, ie = (e, r) => e && e !== "auto" ? e : r, be = {
    bodyRig: ie(ye.bodyRig, x.bodyRig),
    headBase: ie(ye.headBase, x.headBase || "female"),
    hairSlot: ie(ye.hairSlot, x.hairSlot || "none"),
    headSlot: ie(ye.headSlot, x.headSlot),
    faceSlot: ie(ye.faceSlot, x.faceSlot),
    garbSlot: ie(ye.garbSlot, x.garbSlot),
    handSlot: ie(ye.handSlot, x.handSlot),
    auraSlot: ie(ye.auraSlot, x.auraSlot),
    poseState: ie(ye.poseState, x.poseState),
    legsSlot: ie(ye.legsSlot, "auto"),
    backSlot: ie(ye.backSlot, x.backSlot || "none"),
    blushMode: ie(ye.blushMode, x.blushMode || "auto"),
    colorTheme: ie(ye.colorTheme, x.colorTheme || "NEUTRAL"),
    iconKey: x.iconKey,
    arch: x.arch
  };
  let pe = null, ke = null;
  X.mode === "change" && X.prevProfile && X.prevMetrics && X.prevTraits && (pe = Ai(
    X.prevProfile,
    X.prevMetrics,
    X.prevTraits,
    ce,
    Ke ^ 20899,
    a
  ), ke = dl(
    X.prevProfile,
    X.prevMetrics,
    ce,
    null
  ));
  const Re = dl(N, de, ce, X), Ie = Q.layoutLock && Q.layoutLock !== "auto" ? Q.layoutLock : _n(N, de, X), Ee = Q.waveLock && Q.waveLock !== "auto" ? Q.waveLock : wn(Ie, de, X), Be = X.mode === "debut" && (Ie === "boss_rift" || de.threat >= 82) || X.mode === "change" && (X.primaryKind === "camp_flip" || X.primaryKind === "role_evolve"), Ae = {
    debut: N.isEnemy ? de.threat >= 82 ? "BOSS" : "HOSTILE" : /友方|同伴|盟友/.test(N.camp) ? "ALLY" : "RECORD",
    camp_flip: N.isEnemy ? "BETRAY" : "ALLIED",
    role_evolve: "EVOLVE",
    status_shift: X.isRecovery ? "RECOVER" : be.poseState === "downed" ? "DOWN" : "WOUND",
    relation_shift: "BOND",
    panel_upgrade: "UPGRADE"
  }, Xe = X.mode === "change" && X.primaryKind ? Ae[X.primaryKind] || "SHIFT" : Ae.debut, I = X.mode === "change" ? `CHAR // ${String(X.primaryKind || "SHIFT").toUpperCase()}` : `CHAR // ${Ie === "boss_rift" ? "MENACE" : N.isEnemy ? "HOSTILE" : "ENTRY"}`, U = X.mode === "change", t = U ? [
    { phase: "prev_hold", startMs: 0, endMs: 420, label: "旧态站场" },
    {
      phase: "shift_peak",
      startMs: 420,
      endMs: 740,
      label: "形态/阵营蜕变",
      hitStopMs: Be ? 68 : 42,
      frameBreak: Be
    },
    { phase: "settled", startMs: 740, endMs: 1850, label: "新态定格落章", sealAtMs: 880 }
  ] : [
    { phase: "entry_drop", startMs: 0, endMs: 340, label: "骨骼跃入落地" },
    {
      phase: "pose_strike",
      startMs: 340,
      endMs: 620,
      label: "亮武定格",
      hitStopMs: Be ? 72 : 32,
      frameBreak: Be
    },
    { phase: "settled", startMs: 620, endMs: 1650, label: "厚牌展开落章", sealAtMs: 720 }
  ];
  return {
    context: {
      floorId: typeof v.floorId == "number" ? v.floorId : -1,
      kind: "character",
      seed: Le,
      geneSeed: Ke,
      activeWorldPacks: Pe,
      worldPackLabels: Fe,
      worldDomain: W,
      worldDomainLabel: Ve,
      biome: we.biome === "auto" ? "town" : we.biome,
      indoor: we.indoor,
      atmo: we.atmo === "auto" ? N.isEnemy && de.threat >= 80 ? "war" : "night" : we.atmo,
      weather: we.weather === "auto" ? N.isEnemy && de.threat >= 80 ? "embers" : "dust" : we.weather,
      loc: se,
      locSummary: fe,
      time: re
    },
    roster: {
      character: {
        ...N,
        metrics: de,
        traits: Me,
        spriteDna: be,
        toneKey: Re,
        stageVariant: Ie,
        waveform: Ee,
        sealText: Xe,
        badgeText: I
      }
    },
    timeline: {
      mode: X.mode,
      beatMs: U ? 620 : 550,
      durationMs: U ? 1850 : 1650,
      events: t
    },
    delta: {
      characterDiff: {
        mode: X.mode,
        isBaselineLost: X.isBaselineLost,
        primaryKind: X.primaryKind,
        isRecovery: X.isRecovery,
        changeKinds: X.changeKinds,
        changes: X.changes,
        prevSpriteDna: pe,
        prevToneKey: ke,
        prevCamp: ((B = X.prevProfile) == null ? void 0 : B.camp) || "",
        prevRole: ((O = X.prevProfile) == null ? void 0 : O.role) || ""
      }
    },
    control: {
      parserVersion: Sl,
      engineVersion: ci,
      paletteId: a.prefs.paletteId,
      perfTier: a.prefs.perfTier,
      playbackSpeed: typeof Q.playbackSpeed == "number" ? Q.playbackSpeed : 1,
      enableFrameBreak: typeof Q.enableFrameBreak == "boolean" ? Q.enableFrameBreak : !a.prefs.reduceMotion,
      cqColorMode: Q.cqColorMode || "cq_orig",
      outlineMode: Q.outlineMode || "auto",
      outlineRatio: typeof Q.outlineRatio == "number" ? a.clamp(Q.outlineRatio, 0.1, 0.4) : 0.2,
      animPreset: Q.animPreset || "theater",
      plaquePreview: !!Q.plaquePreview,
      customRig: Q.customRig || null,
      dnaLock: ye,
      layoutLock: Q.layoutLock || "auto",
      waveLock: Q.waveLock || "auto"
    }
  };
}
function Rl(g, a) {
  return {
    PARSER_VER: Sl,
    parsePanelMetrics: (w) => Pi(w, g.clamp),
    decodeSpriteDna: (w, A, F, v, le) => Ai(w, A, F, v, le, g),
    normalizeCharacterScene: (w) => En(w, g, a)
  };
}
function bl(g) {
  try {
    const a = g.getEnabledPackIds();
    if (Array.isArray(a) && a.length > 0 && a[0]) return String(a[0]);
  } catch {
  }
  return "";
}
function kn(g, a, w, A) {
  if (!A) return null;
  try {
    const F = String(g || "").trim(), v = yi(F) || F;
    if (!F && !v) return null;
    const le = a || bl(w), he = v && v !== F ? [v, F] : [v || F];
    if (typeof A.getSpriteToken == "function") {
      if (le)
        for (const N of he) {
          const de = A.getSpriteToken(`${le}::${N}`);
          if (de) return de;
        }
      for (const N of he) {
        const de = A.getSpriteToken(N);
        if (de) return de;
      }
    }
    const z = A.listSpriteTokens();
    if (!Array.isArray(z) || z.length === 0) return null;
    const Q = (N) => {
      for (const de of z)
        if (de.id === N || de.name === N || Array.isArray(de.aliases) && de.aliases.includes(N)) return de;
      return null;
    };
    if (le)
      for (const N of he) {
        const de = Q(`${le}::${N}`);
        if (de) return de;
      }
    for (const N of he) {
      const de = Q(N);
      if (de) return de;
    }
    return null;
  } catch {
    return null;
  }
}
function Mi(g, a, w, A) {
  function F() {
    return bl(a);
  }
  function v(he, z = "") {
    return kn(he, z, a, w);
  }
  function le(he, z = {}) {
    if (!he) return { used: "none" };
    const Q = String(z.name || "Hero").trim(), N = Math.round(z.cx ?? 48), de = Math.round(z.cy ?? 60), Me = Math.max(1, Number(z.scale || 1)), Se = z.facing === -1 ? -1 : 1, ce = String(z.pose || "idle"), _e = Number(z.tSec || 0), Pe = z.pal || g.getPal(), Fe = z.toneKey || "GOLD", Ve = g.getTone(Pe, Fe), W = String(z.archetype || "human"), C = Number(z.seed || g.hash32(Q)), ae = z.scopeId || F(), ee = Math.round((z.maxDrawW || 30) * Me), se = Math.round((z.maxDrawH || 32) * Me), fe = !!z.hdMain || se >= 44, re = Math.max(1, Math.round(z.renderP || (fe ? 4 : 2))), we = z.integerSnap !== void 0 ? !!z.integerSnap : fe, Le = z.safeRect || null, Ke = fe ? 2 : 1, X = ce === "victory" ? -Math.round(Math.abs(Math.sin(_e * 7.5)) * 3 * Ke) : ce === "walk" ? -Math.round(Math.abs(Math.sin(_e * 9)) * 1.5 * Ke) : 0, x = ce === "hurt" ? Math.round(Math.sin(_e * 18) * 2 * Ke) : 0, ie = {
      idle: "idle",
      walk: "idle",
      cast: "attack",
      victory: "float",
      hurt: "hit"
    }[ce] || "idle", be = v(Q, ae);
    if (A)
      try {
        const t = {
          seed: C,
          archetype: W,
          arch: W,
          poseState: ce === "victory" ? "float" : "stand"
        }, B = {
          tSec: _e,
          phase: ie,
          breath: Math.sin(_e * 4.2) > 0,
          strikeKick: ce === "cast" ? 0.65 : 0,
          landSquash: 0,
          animPreset: ce === "victory" ? "float" : "idle"
        };
        return A.drawRigOnMainCtx(
          he,
          t,
          N + x,
          de + X,
          Pe,
          Ve,
          Fe,
          B,
          {
            customRig: be && be.rig ? be.rig : null,
            maxDrawW: ee,
            maxDrawH: se,
            renderP: re,
            integerSnap: we,
            safeRect: Le,
            flipX: Se === -1,
            outlineMode: "cq02",
            cqColorMode: z.cqColorMode || (fe ? "cq_orig" : "mvu"),
            hitFlash: ce === "hurt" && Math.sin(_e * 24) > 0.4
          }
        ), { used: be && be.rig ? "sprite_bank_rig" : "cq_proc_rig", scopeId: ae };
      } catch {
      }
    const pe = fe ? Math.max(1, Math.min(3, Math.floor(Math.min(ee, se) / 26) || 2)) : 1, ke = 20, Re = (ke + 6) * pe, Ie = (ke + 8) * pe;
    let Ee = N + x, Be = de + X;
    if (Le && g.isObj(Le)) {
      const t = Number.isFinite(Number(Le.x0)) ? Number(Le.x0) : 0, B = Number.isFinite(Number(Le.y0)) ? Number(Le.y0) : 0, O = Number.isFinite(Number(Le.x1)) ? Number(Le.x1) : t + Re, e = Number.isFinite(Number(Le.y1)) ? Number(Le.y1) : B + Ie;
      Ee = g.clamp(
        Ee,
        t + Math.ceil(Re * 0.5),
        Math.max(t + Math.ceil(Re * 0.5), O - Math.ceil(Re * 0.5))
      ), Be = g.clamp(
        Be,
        B + Math.ceil(Ie * 0.85),
        Math.max(B + Math.ceil(Ie * 0.85), e)
      );
    }
    const Ae = Math.round(Ee / pe - ke / 2), Xe = Math.round(Be / pe - ke * 0.82), I = (Number(C) || 1) >>> 0, U = {
      shoulder: I % 8,
      head: (I >>> 3) % 12,
      glint: (I >>> 7) % 7,
      prop: (I >>> 10) % 6
    };
    return he.save(), he.imageSmoothingEnabled = !1, pe !== 1 && he.scale(pe, pe), g.drawBeveledCard(he, Ae - 3, Xe - 3, ke + 6, ke + 8, Pe, Ve, {
      active: ce === "victory"
    }), g.drawPortrait20(
      he,
      U,
      Ae,
      Xe,
      Se === -1,
      Pe,
      Ve,
      { breath: Math.sin(_e * 4.2) > 0 },
      W
    ), he.restore(), { used: "portrait20_fallback", scopeId: ae };
  }
  return {
    resolveActiveScopeId: F,
    resolveBankEntry: v,
    drawActorToken: le
  };
}
const Ln = "3.1.0-pure-cq-lazy";
function ul(g) {
  return g === "none" || g === "cq02" || g === "px1" || g === "selout" || g === "rim";
}
function Dn(g) {
  return structuredClone(g);
}
function Si(g, a, w) {
  const A = Rl(g, a);
  let F = null, v = null, le = null, he = 0, z = 0, Q = null;
  const N = /* @__PURE__ */ new Map();
  function de() {
    return F || (F = Ii()), F;
  }
  function Me(X, x) {
    return v || (v = g.createOffscreen(X, x)), v && (v.width !== X || v.height !== x) && (v.width = X, v.height = x), v;
  }
  function Se() {
    if (g.releaseCanvas(v), g.releaseCanvas(Q), v = null, le = null, he = 0, z = 0, Q = null, F)
      try {
        F.clearCache();
      } catch {
      }
  }
  function ce(X, x, ye, ie, be, pe, ke, Re, Ie = {}) {
    const Ee = de(), { rig: Be, paletteOverride: Ae } = Ji(x, be, pe, ke, {
      cqColorMode: Ie.cqColorMode || "cq_orig",
      customRig: Ie.customRig || null,
      blinking: !!Re.blinking,
      scanStep: Re.scanStep || 0
    }), Xe = Vl(Be, Re, x ?? {}), I = Ie.perfTier || g.prefs.perfTier, U = Ie.renderP || (I === "eco" ? 2 : 4);
    let t = Ie.outlineMode && Ie.outlineMode !== "auto" && ul(Ie.outlineMode) ? Ie.outlineMode : ul(Be.outlineMode) ? Be.outlineMode : "none", B = Ie.outlineColor || void 0;
    Ie.rimHex && t !== "rim" && (t = "rim", B = Ie.rimHex);
    const O = typeof Ie.outlineRatio == "number" ? Ie.outlineRatio : Be.outlineRatio || 0.2;
    let e = Ae;
    if (Ie.hitFlash) {
      e = {};
      for (const D of Object.keys(Xe.palette || {}))
        e[D] = be.K3;
    }
    const r = Ee.renderToBuffer(Xe, {
      pixelScale: U,
      paletteOverride: e,
      outlineMode: t,
      outlineRatio: O,
      outlineColor: B
    }), h = !!(r.bbox && r.bbox.maxY >= r.bbox.minY), s = Me(r.width, r.height);
    if (!s || !X)
      return {
        rig: Xe,
        outlineMode: t,
        width: r.width,
        height: r.height,
        bbox: r.bbox,
        hasPixels: h
      };
    const o = s.getContext("2d");
    if (!o)
      return {
        rig: Xe,
        outlineMode: t,
        width: r.width,
        height: r.height,
        bbox: r.bbox,
        hasPixels: h
      };
    (!le || he !== r.width || z !== r.height) && (le = o.createImageData(r.width, r.height), he = r.width, z = r.height), le.data.set(r.data), o.putImageData(le, 0, 0);
    const l = Ie.maxDrawH || 74, n = Ie.maxDrawW || 86, i = Math.min(l / (Xe.stageH || 32), n / (Xe.stageW || 32)), d = l <= 44 || n <= 44 ? 1 : 1.5;
    let M;
    if (Ie.integerSnap !== !1 && i >= 1) {
      const D = Math.min(3, Math.floor(i));
      M = D >= 2 && D / i >= 0.72 ? D : Math.max(d, Math.min(2.6, Math.round(i * 2) / 2));
    } else
      M = Math.max(d, Math.min(2.6, Math.round(i * 2) / 2));
    const m = Math.round(r.width / U * M), _ = Math.round(r.height / U * M), S = h ? (r.bbox.maxY + 1) / r.height : 0.92, k = h ? (r.bbox.minX + r.bbox.maxX) * 0.5 / r.width : 0.5;
    let T = Math.round(ye - m * k), R = Math.round(ie - _ * S);
    if (Ie.safeRect && g.isObj(Ie.safeRect)) {
      const D = Ie.safeRect, p = Number.isFinite(Number(D.x0)) ? Number(D.x0) : 0, E = Number.isFinite(Number(D.y0)) ? Number(D.y0) : 0, c = Number.isFinite(Number(D.x1)) ? Number(D.x1) : p + m, f = Number.isFinite(Number(D.y1)) ? Number(D.y1) : E + _;
      T = c - p >= m ? g.clamp(T, p, c - m) : Math.round((p + c - m) * 0.5), R = f - E >= _ ? g.clamp(R, E, f - _) : Math.round((E + f - _) * 0.5);
    }
    return X.save(), X.imageSmoothingEnabled = !1, Ie.flipX ? (X.translate(T + m, R), X.scale(-1, 1), X.drawImage(s, 0, 0, r.width, r.height, 0, 0, m, _)) : X.drawImage(s, 0, 0, r.width, r.height, T, R, m, _), X.restore(), {
      rig: Xe,
      outlineMode: t,
      width: m,
      height: _,
      dx: T,
      dy: R,
      bbox: r.bbox,
      hasPixels: h
    };
  }
  function _e(X, x, ye, ie, be, pe, ke = {}) {
    const Re = Number.isFinite(Number(ke.maxW)) ? Number(ke.maxW) : 42, Ie = Number.isFinite(Number(ke.maxH)) ? Number(ke.maxH) : 46, Ee = g.clamp(Math.round(Re), 28, 42), Be = g.clamp(Math.round(Ie), 32, 46), Ae = pe ? Ee < 36 ? 2 : 3 : 0, Xe = pe ? 2 : 0, I = X.canvas && X.canvas.width ? X.canvas.width : 240, U = g.clamp(Math.round(x - Ee / 2) + Ae, 2, Math.max(2, I - Ee - 2)), t = Math.max(2, Math.round(ye - Be) + Xe);
    g.drawBeveledCard(X, U, t, Ee, Be, ie, be, {
      active: !!ke.active,
      hatch: !0
    }), X.fillStyle = be.mid, X.fillRect(U + 2, t + 2, Ee - 4, 2);
    const B = typeof ke.hpPct == "number" ? ke.hpPct : pe ? 0.14 : 0.88;
    return g.drawSegmentedBar(X, U + 3, t + Be - 6, Ee - 6, 4, B, ie, {
      segs: 6,
      hiCol: be.hi,
      midCol: be.mid
    }), pe && g.drawJaggedLine(
      X,
      U + 5,
      t + 7,
      U + Ee - 5,
      t + Be - 9,
      4,
      2,
      77,
      ie.RED.mid,
      1
    ), { px: U, py: t, pw: Ee, ph: Be };
  }
  function Pe(X, x, ye, ie, be, pe, ke, Re, Ie, Ee, Be, Ae = {}) {
    const Xe = (be == null ? void 0 : be.poseState) === "downed", I = _e(x, pe, ke, Re, Ie, Xe, Ae);
    return {
      paintSpriteOnMain: () => {
        const U = ye + (I.px + I.pw * 0.5) * 2, t = ie + (I.py + I.ph - 8) * 2;
        return ce(X, be, U, t, Re, Ie, Ee, Be, {
          ...Ae,
          maxDrawW: (I.pw - 6) * 2,
          maxDrawH: (I.ph - 12) * 2
        });
      }
    };
  }
  function Fe(X, x, ye = {}, ie = null) {
    const be = yi(X) || String(X || "").trim();
    if (!be) return !1;
    const pe = g.getPal(), ke = ye.toneKey || "GOLD", Re = g.getTone(pe, ke), Ie = Ji(x, pe, Re, ke, {
      cqColorMode: ye.cqColorMode || "cq_orig",
      customRig: ie
    }), Ee = Dn(Ie.rig), Be = ye.scopeId ? `${String(ye.scopeId).trim()}::${be}` : be, Ae = {
      id: Be,
      name: be,
      aliases: ye.aliases ? [...ye.aliases] : [],
      rig: Ee,
      toneKey: ke,
      updatedAt: Date.now()
    };
    return w && typeof w.saveSpriteToken == "function" ? (w.saveSpriteToken(Be, Ae), !0) : (N.set(Be, {
      key: Be,
      name: be,
      scopeId: ye.scopeId || "global",
      schema: "MVU_CHAR_TOKEN_V2",
      engineVersion: ci,
      role: ye.role || "",
      camp: ye.camp || "",
      entry: Ae
    }), !0);
  }
  function Ve(X, x = "") {
    const ye = String(X || "").trim();
    if (!ye) return !1;
    const ie = x ? `${String(x).trim()}::${ye}` : "";
    return w && typeof w.removeSpriteToken == "function" ? (w.removeSpriteToken(ie || ye), !0) : !!(ie && N.delete(ie) || N.delete(ye));
  }
  function W(X) {
    return w ? w.listSpriteTokens().map((ye) => {
      const ie = String(ye.id || ye.name || ""), be = ie.indexOf("::"), pe = be > 0 ? ie.slice(0, be) : "global";
      return {
        name: String(ye.name || ie),
        scopeId: pe,
        schema: "MVU_CHAR_TOKEN_V2",
        engineVersion: ci,
        role: "",
        camp: ""
      };
    }).filter((ye) => !X || ye.scopeId === X) : Array.from(N.values()).filter((x) => !X || x.scopeId === X).map((x) => ({
      name: x.name,
      scopeId: x.scopeId,
      schema: x.schema,
      engineVersion: x.engineVersion,
      role: x.role,
      camp: x.camp
    }));
  }
  function C(X, x, ye, ie, be, pe, ke, Re, Ie, Ee, Be = 0.85) {
    g.fillBayer(X, 0, ie - 8, x, 8, 3, Ee.dark), g.fillBayer(X, 0, ie, x, 9, 4, Ee.dark), g.fillBayer(X, Math.max(0, Re - 24), ie - 10, 48, 20, 6, Ee.dark);
    const Ae = Math.max(3, Math.round(7 * g.clamp(Be, 0.35, 1.35)));
    let Xe = 2, I = ie;
    for (let U = 5; U < x - 2; U += 3) {
      let t = 0, B = !1;
      const O = Math.abs(U - Re), e = O < 24 ? 1 + (1 - O / 24) * 0.55 : 0.72;
      if (be === "MANIC_SPIKE") {
        const h = (U + ke * 6) % 15;
        h === 0 ? (t = -Ae * e, B = !0) : h === 3 ? (t = Ae * 0.85 * e, B = !0) : t = Math.sin(U * 0.65 + pe * 20) * (Ae * 0.45);
      } else if (be === "SQUARE_DATA") {
        const h = Math.floor((U + ke * 4) / 9) % 4;
        t = (h === 0 ? -0.85 : h === 2 ? 0.7 : 0) * Ae * e, B = h === 0;
      } else if (be === "RESONANT_SINE") {
        const h = Math.sin(U * 0.22 - pe * 7.5) * 0.65 + Math.cos(U * 0.44 + pe * 11) * 0.35;
        t = h * Ae * e, B = Math.abs(h) > 0.72;
      } else if (be === "GLITCH_NOISE") {
        const h = (U * 19 + ke * 23) % 15 - 7;
        t = h / 7 * Ae * e, B = Math.abs(h) > 5;
      } else {
        const h = (U + ke * 3) % 24;
        h === 0 ? (t = -Ae * e, B = !0) : h === 3 ? (t = Ae * 0.68 * e, B = !0) : t = Math.sin(U * 0.3 + pe * 8) * (Ae * 0.24);
      }
      const r = g.clamp(Math.round(ie + t), 6, ye - 6);
      g.drawPxLine(X, Xe, I + 1, U, r + 1, Ee.dark, 1), g.drawPxLine(X, Xe, I, U, r, B ? Ie.K3 : Ee.hi, 1), Xe = U, I = r;
    }
  }
  function ae(X, x, ye, ie, be, pe, ke, Re, Ie = 1) {
    if (pe <= 0 || pe >= 1) return;
    const Ee = g.makeRng(ke ^ 7805354), Be = g.clamp(Number(Ie) || 1, 0.56, 1), Ae = g.clamp(
      Math.round(ie),
      Math.min(18, Math.round(x * 0.2)),
      Math.max(18, x - 18)
    ), Xe = g.clamp(
      Math.round(be),
      Math.min(14, Math.round(ye * 0.28)),
      Math.max(14, ye - 14)
    ), I = 13, U = g.clamp(Math.round(Math.min(x * 0.12, ye * 0.28)), 9, 17), t = Math.hypot(x, ye);
    for (let O = 0; O < I; O++) {
      const e = 0.55 + O % 4 * 0.11;
      if (pe > e) continue;
      const r = O / I * Math.PI * 2 + (Ee() - 0.5) * 0.14, h = (O + 1) / I * Math.PI * 2 + (Ee() - 0.5) * 0.1, s = U + O % 3 * 2, o = g.clamp(Math.round(Ae + Math.cos(r) * s), 2, x - 2), l = g.clamp(Math.round(Xe + Math.sin(r) * s), 2, ye - 2), n = g.clamp(Math.round(Ae + Math.cos(h) * s), 2, x - 2), i = g.clamp(Math.round(Xe + Math.sin(h) * s), 2, ye - 2), d = Math.round(Ae + Math.cos(r) * t), M = Math.round(Xe + Math.sin(r) * t), m = Math.round(Ae + Math.cos(h) * t), _ = Math.round(Xe + Math.sin(h) * t);
      X.save(), X.beginPath(), X.moveTo(o, l), X.lineTo(d, M), X.lineTo(m, _), X.lineTo(n, i), X.closePath(), X.fillStyle = O % 3 === 0 ? Re.K1 : Re.K0, X.fill(), X.restore(), g.drawPxLine(X, o, l, d, M, O % 2 === 0 ? Re.K3 : Re.K2, 1), g.drawPxLine(X, o, l, n, i, Re.K3, 1);
    }
    const B = g.easeOutExpo(Math.min(1, pe * 1.4));
    for (let O = 0; O < 14; O++) {
      const e = O / 14 * Math.PI * 2 + 0.25, r = (8 + B * (20 + O % 4 * 9)) * Be, h = g.clamp(Math.round(Ae + Math.cos(e) * r), 2, x - 4), s = g.clamp(Math.round(Xe + Math.sin(e) * r * 0.72), 2, ye - 4);
      X.fillStyle = Re.K0, X.fillRect(h - 1, s - 1, 4, 3), X.fillStyle = O % 2 === 0 ? Re.K3 : Re.K2, X.fillRect(h, s, 2, 1);
    }
  }
  function ee(X, x, ye, ie, be) {
    if (ie <= 0 || ie >= 1) return;
    const pe = g.easeOutCubic(ie), ke = [-1, -0.5, 0.5, 1];
    for (let Re = 0; Re < ke.length; Re++) {
      const Ie = ke[Re] ?? 0, Ee = Math.round(Ie * (4 + pe * 14)), Be = Math.round(-Math.sin(ie * Math.PI) * (3 + Re % 2 * 3)), Ae = x + Ee, Xe = ye + Be;
      X.fillStyle = be.K0, X.fillRect(Ae - 1, Xe - 1, 4, 4), X.fillStyle = Re % 2 === 0 ? be.K3 : be.K2, X.fillRect(Ae, Xe, 2, 2);
    }
  }
  function se(X, x, ye, ie, be, pe, ke) {
    if (!(!ie || ie === "none")) {
      if (ie === "holy_motes" || ie === "arcane_ring")
        for (let Re = 0; Re < 4; Re++) {
          const Ie = be * 2.2 + Re / 4 * Math.PI * 2, Ee = Math.round(x + Math.cos(Ie) * 18), Be = Math.round(ye + Math.sin(Ie) * 12);
          g.drawSolidDiamond(X, Ee, Be, Re % 2 === 0 ? 2 : 1, pe, pe.K3, ke.hi, ke.mid);
        }
      else if (ie === "dark_sparks")
        for (let Re = 0; Re < 4; Re++) {
          const Ie = Math.round(x - 14 + (Re * 9 + Math.round(Math.sin(be * 4 + Re) * 3)) % 28), Ee = Math.round(ye + 14 - (be * 18 + Re * 9) % 30);
          X.fillStyle = pe.K0, X.fillRect(Ie - 1, Ee - 1, 4, 4), X.fillStyle = Re % 2 === 0 ? ke.mid : pe.K2, X.fillRect(Ie, Ee, 2, 2);
        }
      else if (ie === "dust_gust")
        for (let Re = 0; Re < 3; Re++) {
          const Ie = Math.round(x - 16 + (be * 24 + Re * 11) % 32), Ee = Math.round(ye + 14 - Re % 2 * 3);
          X.fillStyle = pe.K0, X.fillRect(Ie - 1, Ee - 1, 4, 3), X.fillStyle = pe.K2, X.fillRect(Ie, Ee, 2, 1);
        }
    }
  }
  function fe(X, x, ye, ie) {
    return A.normalizeCharacterScene({
      parsed: x,
      scene: ye,
      floorCtx: ie,
      statData: (ie == null ? void 0 : ie.statData) || (ie == null ? void 0 : ie.rawStat) || (ye == null ? void 0 : ye.statData) || null,
      prevStat: (ie == null ? void 0 : ie.prevStat) || (ie == null ? void 0 : ie.prevStatData) || (ye == null ? void 0 : ye.prevStat) || null,
      prevParsed: (ye == null ? void 0 : ye.prevParsed) || (ie == null ? void 0 : ie.prevParsed) || null,
      controlOverrides: (ye == null ? void 0 : ye.controlOverrides) || {}
    });
  }
  function re(X) {
    var x;
    return ((x = X == null ? void 0 : X.timeline) == null ? void 0 : x.durationMs) || 1650;
  }
  function we(X, x) {
    var ie, be;
    const ye = ((be = (ie = X == null ? void 0 : X.delta) == null ? void 0 : ie.characterDiff) == null ? void 0 : be.mode) === "change";
    return Math.min(x - 80, ye ? 1020 : 840);
  }
  function Le(X) {
    var ie;
    const x = [], ye = ((ie = X == null ? void 0 : X.timeline) == null ? void 0 : ie.events) || [];
    for (let be = 0; be < ye.length; be++) {
      const pe = ye[be];
      pe && pe.hitStopMs && pe.hitStopMs > 0 && x.push({ id: `ch_stop_${be}`, atMs: pe.startMs, stopMs: pe.hitStopMs, invMs: 0 });
    }
    return x;
  }
  function Ke(X, x, ye, ie, be, pe, ke) {
    const { w: Re, h: Ie } = ye, Ee = a.getEffectivePalette((ke == null ? void 0 : ke.pal) || g.getPal()), Be = pe.roster.character, Ae = pe.delta.characterDiff, Xe = pe.context, I = pe.control, U = Ae.mode === "change", t = x.width, B = x.height, O = x.getContext("2d", { alpha: !1 });
    if (!O)
      return {
        simMs: ie,
        durMs: be,
        phase: U ? "changed" : "debut",
        activeToneKey: Be.toneKey,
        dna: Be.spriteDna,
        outlineMode: I.outlineMode
      };
    O.imageSmoothingEnabled = !1;
    const e = (ke == null ? void 0 : ke.metrics) || g.computeStageMetrics(Re, Ie, t, B), r = e.safeBox, h = ie * 1e-3, s = Math.floor(ie / 90), o = 420, l = U && ie < o && !!Ae.prevSpriteDna, n = l && Ae.prevSpriteDna ? Ae.prevSpriteDna : Be.spriteDna, i = l && Ae.prevToneKey || Be.toneKey, d = g.getTone(Ee, i), M = g.getBakedBg(
      t,
      B,
      Xe.biome,
      Xe.atmo,
      Xe.indoor,
      Xe.seed,
      Ee,
      (ke == null ? void 0 : ke.paletteId) || g.prefs.paletteId
    );
    M ? O.drawImage(M, 0, 0) : (O.fillStyle = Ee.K0, O.fillRect(0, 0, t, B));
    const m = Math.round(B * 0.44), _ = Math.max(
      r.x0 + 14,
      Math.round(t * (e.isCompact ? 0.21 : 0.23))
    ), S = Math.min(B - 5, r.y1);
    C(
      O,
      t,
      B,
      m,
      Be.waveform,
      h,
      s,
      _,
      Ee,
      d,
      U && ie >= 380 && ie <= 760 ? 1.25 : 0.88
    );
    let k = 0, T = 0, R = _, D = S, p = 0, E = 0, c = null, f = !1;
    if (U)
      if (ie >= 320 && ie < o) {
        k = s % 2 === 0 ? -1 : 1;
        const Te = (ie - 320) / (o - 320);
        for (let De = 0; De < 4; De++) {
          const $e = De / 4 * Math.PI * 2 + Te * 2.2, Ne = Math.round(18 * e.scale * (1 - Te));
          g.drawSolidDiamond(
            O,
            _ + Math.cos($e) * Ne,
            S - 16 + Math.sin($e) * Ne * 0.7,
            2,
            Ee,
            Ee.K3,
            d.hi,
            d.mid
          );
        }
      } else if (ie >= o && ie <= 780) {
        const Te = (ie - o) / 360;
        f = ie < o + 55, c = d.hi, p = Ae.primaryKind === "status_shift" && !Ae.isRecovery ? 0 : Math.sin(Math.min(1, Te) * Math.PI), g.drawShockRing(
          O,
          _,
          S - 15,
          Math.round(20 * e.scale),
          Math.round(9 * e.scale),
          Te,
          Ee,
          d
        ), (Ae.primaryKind === "camp_flip" || Ae.primaryKind === "role_evolve") && (k = Math.round(Math.sin(ie * 0.6) * 2.2 * e.scale * (1 - Te)));
      } else ie > 780 && (Ae.primaryKind === "role_evolve" || Ae.primaryKind === "camp_flip") && (c = d.mid);
    else {
      const Te = g.clamp(ie / 280, 0, 1), De = g.easeOutCubic(Te), $e = Math.min(
        Math.round(22 * e.scale),
        Math.max(5, _ - r.x0 - 4)
      ), Ne = Math.round(10 * e.scale);
      if (R = g.clamp(
        Math.round(_ - (1 - De) * $e),
        r.x0 + 6,
        r.x1 - 6
      ), D = Math.max(
        r.y0 + 12,
        Math.round(S - Math.sin(Te * Math.PI) * Ne)
      ), ie >= 260 && ie <= 370 ? (E = Math.sin((ie - 260) / 110 * Math.PI), ee(O, _, S, (ie - 260) / 260, Ee)) : ie > 370 && ie < 540 && ee(O, _, S, (ie - 260) / 280, Ee), ie >= 340 && ie <= 760) {
        const Ge = (ie - 340) / 420;
        p = Math.sin(Math.min(1, Ge) * Math.PI), (Be.stageVariant === "boss_rift" || Be.metrics.threat >= 78) && (c = d.hi);
      }
      if (ie >= 340 && ie <= 490 && Be.stageVariant === "boss_rift") {
        const Ge = 1 - (ie - 340) / 150;
        k = Math.round(Math.sin(ie * 0.55) * 2.2 * e.scale * Ge), T = Math.round(1.2 * e.scale * Ge);
      }
    }
    const b = {
      tSec: h,
      scanStep: Math.floor(ie / 110),
      blinking: ie % 3200 > 3060,
      strikeKick: p,
      landSquash: E,
      animPreset: I.animPreset || "theater"
    };
    O.fillStyle = Ee.K0, O.fillRect(Math.max(1, R - 12), S - 1, 24, 3), O.fillStyle = Ee.K1, O.fillRect(Math.max(2, R - 9), S, 18, 1), se(O, R, D - 16, n.auraSlot, h, Ee, d);
    const K = t * 2, y = B * 2, P = Math.floor((Re - K) / 2), Y = Math.floor((Ie - y) / 2), G = {
      x0: P + 2,
      y0: Y + 2,
      x1: P + K - 2,
      y1: Y + y - 2
    }, L = {
      cqColorMode: I.cqColorMode,
      outlineMode: I.outlineMode,
      outlineRatio: I.outlineRatio,
      customRig: l ? null : I.customRig,
      rimHex: c,
      hitFlash: f,
      perfTier: I.perfTier,
      integerSnap: !0,
      safeRect: G
    };
    let u = null;
    I.plaquePreview && (u = Pe(
      X,
      O,
      P,
      Y,
      n,
      R,
      S,
      Ee,
      d,
      i,
      b,
      {
        ...L,
        maxW: Math.min(42, Math.round(t * 0.28)),
        maxH: Math.min(46, B - 6),
        active: !l,
        hpPct: Be.metrics.isCivilian ? 1 : g.clamp(Be.metrics.hp / Math.max(20, Be.metrics.hp), 0.15, 1)
      }
    ));
    const $ = Math.max(
      _ + (e.isCompact ? 18 : 22),
      Math.round(t * (e.isCompact ? 0.42 : 0.45))
    ), V = Math.max(52, t - $ - 4), q = 4, J = Math.max(36, B - 8), j = g.easeOutCubic(g.clamp((ie - 100) / 240, 0, 1)), Z = Math.min(18, Math.round(V * 0.24)), H = Math.round($ + (1 - j) * Z), te = J < 44 ? 8 : 10, ne = J < 44 ? 7 : 8, oe = q + J - ne - 2, ge = Math.min(
      oe - 6,
      q + te + Math.max(10, Math.round((oe - (q + te)) * 0.56))
    ), me = V >= 82 && J >= 46;
    g.drawBeveledCard(O, H, q, V, J, Ee, d, {
      active: U && ie >= o || Be.stageVariant === "boss_rift",
      hatch: !0
    }), O.fillStyle = d.mid, O.fillRect(H + 2, q + 2, V - 4, te), O.fillStyle = d.hi, O.fillRect(H + 2, q + 2 + te, V - 4, 1), me && g.drawMatrix16(
      O,
      Be.spriteDna.iconKey,
      H + V - 18,
      q + te + 4,
      Ee,
      d,
      1
    );
    const Oe = Math.max(24, V - (me ? 24 : 10)), ze = Be.metrics.isCivilian ? 0.35 : g.clamp(Be.metrics.threat / 100, 0.2, 1);
    g.drawSegmentedBar(O, H + 4, ge, Oe, 5, ze * j, Ee, {
      segs: e.isCompact ? 6 : 8,
      hiCol: d.hi,
      midCol: d.mid
    }), O.fillStyle = Ee.K0, O.fillRect(H + 3, oe, V - 6, ne), O.fillStyle = d.dark, O.fillRect(H + 3, oe, V - 6, 1);
    const Ze = (pe.timeline.events || []).find((Te) => typeof Te.sealAtMs == "number");
    if (Ze && typeof Ze.sealAtMs == "number" && ie >= Ze.sealAtMs) {
      const Te = g.clamp(H + V - 18, H + 16, t - 14), De = Math.min(oe - 6, q + te + 10);
      g.drawPixelSeal(
        O,
        Be.sealText,
        Te,
        De,
        g.clamp((ie - Ze.sealAtMs) / 220, 0, 1),
        Ee,
        d
      );
    }
    g.drawWeather(O, t, B, Xe.weather, h, Xe.seed, Ee, I.perfTier), X.save(), X.fillStyle = Ee.K0, X.fillRect(0, 0, Re, Ie), X.translate(k * 2, T * 2), X.imageSmoothingEnabled = !1, X.drawImage(x, 0, 0, t, B, P, Y, K, y);
    let je = null;
    if (u)
      je = u.paintSpriteOnMain();
    else {
      const Te = Math.max(36, Math.round(($ - 4) * 2));
      je = ce(
        X,
        n,
        P + R * 2,
        Y + D * 2,
        Ee,
        d,
        i,
        b,
        {
          ...L,
          maxDrawH: Math.round(Ie * 0.76),
          maxDrawW: Math.min(Math.round(Re * 0.36), Te)
        }
      );
    }
    const Je = (pe.timeline.events || []).find((Te) => Te.frameBreak);
    if (Je && I.enableFrameBreak && ie >= Je.startMs && ie <= Je.startMs + 340 && (Q || (Q = g.createOffscreen(t, B)), Q)) {
      (Q.width !== t || Q.height !== B) && (Q.width = t, Q.height = B);
      const Te = Q.getContext("2d");
      Te && (Te.clearRect(0, 0, t, B), Te.imageSmoothingEnabled = !1, ae(
        Te,
        t,
        B,
        _,
        S - 14,
        (ie - Je.startMs) / 340,
        Xe.seed,
        Ee,
        e.scale
      ), X.drawImage(Q, 0, 0, t, B, P, Y, K, y));
    }
    X.restore(), X.save(), X.translate(k, T);
    const qe = Math.max(76, Math.floor(Re * (e.isCompact ? 0.44 : 0.52)));
    if (g.drawCornerBadge(
      X,
      I.plaquePreview ? "TOKEN // CQ2.1" : Be.badgeText,
      Ee,
      d,
      qe
    ), j > 0.35) {
      const Te = P + (H + 4) * 2, De = Math.max(44, (V - 8) * 2), $e = Be.coreName || Be.target, Ne = l && Ae.prevRole || Be.role, Ge = Y + (q + 2 + te * 0.5) * 2, Ye = Y + (q + te + Math.max(6, Math.round((ge - (q + te)) * 0.52))) * 2;
      X.fillStyle = Ee.K0, X.font = (e.isCompact ? "900 10.5px" : "900 12px") + ' "JetBrains Mono","PingFang SC",monospace', X.textAlign = "left", X.textBaseline = "middle", X.fillText($e.slice(0, 8), Te, Ge, Math.max(44, De * 0.56)), X.font = (e.isCompact ? "800 8px" : "800 9px") + ' "JetBrains Mono","PingFang SC",monospace', X.textAlign = "right", X.fillText(Ne.slice(0, 8), Te + De, Ge + 0.5, Math.max(36, De * 0.42));
      const xe = Be.metrics.statPills.length > 0 ? `[${l ? Ae.prevCamp : Be.camp}] ${Be.metrics.statPills.join(" · ")}` : `[${l ? Ae.prevCamp : Be.camp}] ${Be.traits.personality || Be.panel || "档案记录"}`;
      g.drawComicText(
        X,
        xe,
        Te,
        Ye,
        Ee.K3,
        Ee.K0,
        "left",
        (e.isCompact ? "800 8px" : "800 9px") + ' "JetBrains Mono","PingFang SC",monospace',
        1.8,
        Math.max(36, De - (me ? 32 : 8))
      );
      let et = "";
      if (U && ie >= o && Ae.changes.length > 0) {
        const it = Ae.changes[0];
        it && (et = `${it.field}: ${it.prev} → ${it.cur}`);
      } else Be.traits.quote ? et = `“${Be.traits.quote}”` : et = (Be.keywords || []).slice(0, 3).join(" · ") || Xe.loc;
      g.drawComicText(
        X,
        et,
        Te + 1,
        Y + (oe + ne * 0.5) * 2,
        d.hi,
        Ee.K0,
        "left",
        (e.isCompact ? "800 8px" : "800 8.5px") + ' "JetBrains Mono","PingFang SC",monospace',
        1.6,
        Math.max(36, De - 4)
      );
    }
    return X.restore(), {
      simMs: ie,
      durMs: be,
      phase: l ? "prev_hold" : U ? "changed" : "debut",
      activeToneKey: i,
      dna: n,
      outlineMode: (je == null ? void 0 : je.outlineMode) || I.outlineMode
    };
  }
  return {
    RENDERER_VER: Ln,
    get ENGINE_VER() {
      return ci;
    },
    normalizeData: fe,
    getDurationMs: re,
    getPreviewMs: we,
    getTriggers: Le,
    renderFrame: Ke,
    drawRigOnMainCtx: ce,
    renderBattlePlaque: Pe,
    registerToSpriteBank: Fe,
    removeFromSpriteBank: Ve,
    listSpriteBank: W,
    releaseSpriteCache: Se,
    clearCache: Se
  };
}
const Tn = "1.0.0-noncombat-atomic";
function On(g, a = null) {
  const w = ht(g) ? g : {}, A = Array.isArray(w.rawLines) ? w.rawLines : [], F = !!w.isSettlement, v = A.length > 0 && /^类型[:：]\s*结算/.test(String(A[0] ?? "").trim());
  if (!F && !v) return null;
  const le = [];
  let he = String(w.topic ?? "").trim();
  for (const Me of A)
    for (const Se of String(Me ?? "").split(/[|｜]/).map((ce) => ce.trim()).filter(Boolean)) {
      const ce = Se.search(/[:：]/);
      if (ce <= 0) continue;
      const _e = Se.slice(0, ce).trim(), Pe = Se.slice(ce + 1).trim();
      if (_e !== "类型") {
        if (_e === "项目" && !he) {
          he = Pe;
          continue;
        }
        le.push({ k: _e, v: Pe });
      }
    }
  const z = Array.isArray(w.changes) ? w.changes.map((Me) => String(Me ?? "").trim()).filter(Boolean) : [], Q = Array.isArray(w.rules) ? w.rules.map((Me) => String(Me ?? "").trim()).filter(Boolean) : [], N = String(w.settlement ?? "").trim();
  if (le.length === 0) {
    for (const Me of z) le.push({ k: "变动", v: Me });
    for (const Me of Q) le.push({ k: "规则", v: Me });
    w.effect && le.push({ k: "效果", v: String(w.effect).trim() }), N && le.push({ k: "结算", v: N });
  }
  const de = !!(a != null && a.__mvu_turn_delta);
  return {
    isSettlement: !0,
    topic: he || "事件结算",
    rows: le,
    rawLines: A,
    changes: z,
    rules: Q,
    settlement: N,
    hasTurnDelta: de
  };
}
function An(g, a = null) {
  const w = a == null ? void 0 : a.__mvu_turn_delta, A = ht(g) && (g.mode !== void 0 || g.expDelta !== void 0 || g.goldDelta !== void 0 || g.levelUp !== void 0 || g.itemsGained !== void 0) ? g : ht(w) ? w : {}, F = A.levelUp, v = ht(F) ? {
    fromLvl: He(F.fromLvl, 1),
    toLvl: He(F.toLvl, 2),
    pb: He(F.pb, 2),
    hpGain: He(F.hpGain, 0),
    mpGain: He(F.mpGain, 0),
    grantedItems: Array.isArray(F.grantedItems) ? F.grantedItems : []
  } : null, le = A.mode === "lvup" || v ? "lvup" : "loot", he = Array.isArray(A.itemsGained) ? A.itemsGained.map((Q) => ({
    name: String(ht(Q) ? Q.name ?? "" : Q ?? "").trim(),
    delta: He(ht(Q) ? Q.delta : 1, 1)
  })).filter((Q) => Q.name) : [], z = Array.isArray(A.itemsLost) ? A.itemsLost.map((Q) => ({
    name: String(ht(Q) ? Q.name ?? "" : Q ?? "").trim(),
    delta: He(ht(Q) ? Q.delta : -1, -1)
  })).filter((Q) => Q.name) : [];
  return {
    mode: le,
    title: String(A.title || (le === "lvup" ? "等级提升" : "战利品结算")).trim(),
    expDelta: He(A.expDelta, 0),
    goldDelta: He(A.goldDelta, 0),
    itemsGained: he,
    itemsLost: z,
    levelUp: v,
    curExp: He(A.curExp, 0),
    curGold: He(A.curGold, 0),
    lvl: He(A.lvl, (v == null ? void 0 : v.toLvl) || 1)
  };
}
function In(g, a, w = {}) {
  const A = !!w.isBaselineLost, F = !!w.hasMainTheater, v = {
    isBaselineLost: A,
    hasMainTheater: F,
    kind: null,
    crisisDiff: null,
    restDiff: null,
    questDiff: null,
    locDiff: null
  };
  if (A || !ht(g) || !ht(a)) return v;
  const le = ht(g.主角) ? g.主角 : {}, he = ht(a.主角) ? a.主角 : {};
  let z = null;
  for (const [C, ae] of Object.entries(le)) {
    if (!/底线/.test(C)) continue;
    const ee = String(ae ?? "").match(/(-?\d+)\s*\/\s*(\d+)/), se = String(he[C] ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
    if (!ee) continue;
    const fe = He(ee[1], 0), re = Math.max(1, He(ee[2], 1)), we = se ? He(se[1], fe) : re;
    if (fe / re <= 0.3 && we / re > 0.3) {
      z = { base: C.replace(/[（(]底线[）)]/g, "").trim() || C, cur: fe, max: re, prev: we };
      break;
    }
  }
  if (!z && typeof le.生命值 == "number" && typeof he.生命值 == "number") {
    const C = Math.max(1, He(le.最大生命值, 20)), ae = He(le.生命值, C), ee = He(he.生命值, ae);
    ae / C <= 0.3 && ee / C > 0.3 && (z = { base: "生命值", cur: ae, max: C, prev: ee });
  }
  if (z) return { ...v, kind: "crisis", crisisDiff: z };
  if (F) return v;
  const Q = typeof le.生命值 == "number" && typeof he.生命值 == "number" ? Math.max(0, He(le.生命值) - He(he.生命值)) : 0, N = typeof le.魔力值 == "number" && typeof he.魔力值 == "number" ? Math.max(0, He(le.魔力值) - He(he.魔力值)) : 0, de = ui(a.状态Buff).debuffs.length, Me = ui(g.状态Buff).debuffs.length, Se = Math.max(0, de - Me);
  if (Q >= 4 || N >= 4 || Se > 0) {
    const C = ht(g.角色) ? Object.keys(g.角色).slice(0, 3) : [];
    return { ...v, kind: "rest", restDiff: { hpUp: Q, mpUp: N, clearedDebuff: Se, allies: C } };
  }
  const ce = ht(g.任务) ? g.任务 : {}, _e = ht(a.任务) ? a.任务 : {};
  for (const [C, ae] of Object.entries(ce)) {
    const ee = String(ae ?? "").trim(), se = _e[C] !== void 0 ? String(_e[C] ?? "").trim() : null;
    if (se === null)
      return { ...v, kind: "quest", questDiff: { op: "add", title: C, sub: ee, stamp: "NEW" } };
    if (se !== ee) {
      const fe = /完成|达成|结束|已交付/.test(ee), re = /失败|放弃|中止/.test(ee);
      return {
        ...v,
        kind: "quest",
        questDiff: {
          op: fe ? "done" : re ? "fail" : "update",
          title: C,
          sub: ee,
          stamp: fe ? "DONE" : re ? "FAIL" : "STEP"
        }
      };
    }
  }
  const Pe = ht(g.环境) ? g.环境 : {}, Fe = ht(a.环境) ? a.环境 : {}, Ve = String(Pe.地点 ?? "").trim(), W = String(Fe.地点 ?? "").trim();
  return Ve && W && Ve !== W ? {
    ...v,
    kind: "location",
    locDiff: {
      curLoc: Ve,
      prevLoc: W,
      locSummary: String(Pe.地点简记 || Pe.场景简记 || "").trim()
    }
  } : v;
}
function Bn(g) {
  const a = String(g ?? "");
  return /潜行|匿踪|隐蔽|偷窃|开锁|渗透|暗杀|窃听/.test(a) ? { cat: "stealth", pose: "walk", toneKey: "VIOLET", badge: "STEALTH" } : /交涉|说服|威吓|欺骗|魅惑|谈判|议价|演讲|安抚/.test(a) ? { cat: "social", pose: "cast", toneKey: "GOLD", badge: "SOCIAL" } : /奥术|魔法|仪式|祈祷|解析|符文|感知|灵视|通灵/.test(a) ? { cat: "arcane", pose: "cast", toneKey: "CYAN", badge: "ARCANA" } : /锻造|炼金|修理|拆弹|医疗|包扎|骇入|破解|工程/.test(a) ? { cat: "craft", pose: "cast", toneKey: "GREEN", badge: "CRAFT" } : /察觉|侦查|搜索|追踪|调查|观察|鉴定|聆听/.test(a) ? { cat: "observe", pose: "idle", toneKey: "CYAN", badge: "INVESTIGATE" } : { cat: "athletic", pose: "walk", toneKey: "GOLD", badge: "CHECK" };
}
function Ni(g, a, w, A, F, v) {
  const le = F.isObj(A == null ? void 0 : A.statData) ? A.statData : F.isObj(A == null ? void 0 : A.rawStat) ? A.rawStat : F.isObj(w == null ? void 0 : w.statData) ? w.statData : {}, he = F.isObj(le.环境) ? le.环境 : {}, z = String(he.地点 || (A == null ? void 0 : A.loc) || (w == null ? void 0 : w.loc) || "").trim(), Q = String(
    he.地点简记 || he.场景简记 || (A == null ? void 0 : A.locSummary) || ""
  ).trim(), N = String(he.时间 || (A == null ? void 0 : A.time) || "").trim(), de = Bi(z, Q, N, w || {}), Me = de.biome === "auto" ? "town" : de.biome, Se = de.atmo === "auto" ? "day" : de.atmo, ce = String(
    (w == null ? void 0 : w.weather) || (A == null ? void 0 : A.weather) || de.weather
  ).trim(), _e = !ce || ce === "auto" ? "dust" : ce, Pe = (w == null ? void 0 : w.seed) !== void 0 && Number.isFinite(Number(w.seed)) ? Number(w.seed) >>> 0 : F.hash32(`${g}|${z}|${String((a == null ? void 0 : a.topic) || (a == null ? void 0 : a.title) || "")}`), Fe = v.composeEnvelope().hasFantasy ? "arcane" : "grounded", Ve = vl((w == null ? void 0 : w.worldDomain) || Fe);
  return {
    floorId: (A == null ? void 0 : A.floorId) !== void 0 && Number.isFinite(Number(A.floorId)) ? Number(A.floorId) : -1,
    kind: g,
    seed: Pe,
    geneSeed: (w == null ? void 0 : w.geneSeed) !== void 0 && Number.isFinite(Number(w.geneSeed)) ? Number(w.geneSeed) >>> 0 : Pe,
    worldDomain: Ve,
    loc: z || "未知区域",
    locSummary: Q,
    time: N,
    weather: _e,
    biome: Me,
    indoor: !!de.indoor,
    atmo: Se,
    round: { num: 1, tag: "R01" },
    initiativeSide: "neutral"
  };
}
function Gi(g, a, w) {
  const A = w.isObj(g.主角) ? g.主角 : {}, F = String(A.姓名 || A.名称 || (a == null ? void 0 : a.heroName) || "主角").trim() || "主角", v = String(A.职业与等级 || A.职业 || (a == null ? void 0 : a.heroRole) || "").trim(), le = String(A.当前武器 || "").trim(), he = mi(`${F} ${v} ${le}`, !1);
  return {
    id: "hero",
    name: F,
    side: "ally",
    isHero: !0,
    archetype: he,
    roleText: v,
    weaponText: le,
    seed: w.hash32(`hero|${F}`)
  };
}
function Pn(g, a = {}, w = {}, A = {}, F, v) {
  var Me;
  const le = Ni("check", a, w, A, F, v), he = F.isObj(A == null ? void 0 : A.statData) ? A.statData : F.isObj(A == null ? void 0 : A.rawStat) ? A.rawStat : F.isObj(w == null ? void 0 : w.statData) ? w.statData : {}, z = Gi(he, w, F), N = (Array.isArray(a.checks) && a.checks.length > 0 ? a.checks : [
    {
      topic: a.topic || ((Me = w.meta) == null ? void 0 : Me.topic) || "行动检定",
      formula: a.formula || "",
      result: a.result || "",
      effect: a.effect || ""
    }
  ]).slice(0, 6).map((Se, ce) => {
    const _e = ht(Se) ? Se : {}, Pe = String(_e.topic || a.topic || "行动检定").trim(), Fe = String(_e.formula || "").trim(), Ve = String(_e.result || "").trim(), W = String(_e.effect || "").trim(), C = fi(Fe, Ve), ae = Bn(`${Pe} ${W}`), ee = C.outcome === "crit" || C.outcome === "hit" || C.outcome === "auto", se = C.outcome === "crit" ? "GOLD" : C.outcome === "fumble" ? "RED" : ee ? "GREEN" : "RED", fe = C.outcome === "crit" ? "CRIT // PASS" : C.outcome === "fumble" ? "FUMBLE // FAIL" : ee ? "CHECK // PASS" : "CHECK // FAIL", re = C.outcome === "crit" || ee ? "victory" : "hurt";
    return {
      bIdx: ce,
      topic: Pe,
      formula: Fe,
      result: Ve,
      effect: W,
      roll: C,
      category: ae.cat,
      catBadge: ae.badge,
      actPose: ae.pose,
      endPose: re,
      isPass: ee,
      toneKey: se,
      stamp: fe
    };
  }), de = 1550;
  return {
    context: le,
    roster: { allies: [z], foes: [], character: null },
    timeline: { events: N, beatMs: de, durationMs: Math.max(1650, N.length * de + 250) },
    delta: { isSettlement: !1, hasTurnDelta: !1 },
    control: { isStudio: !!(A != null && A.isStudio) }
  };
}
function Nn(g, a = {}, w = {}, A = {}, F, v) {
  var ae, ee, se;
  const le = F.isObj(A == null ? void 0 : A.statData) ? A.statData : F.isObj(A == null ? void 0 : A.rawStat) ? A.rawStat : F.isObj(w == null ? void 0 : w.statData) ? w.statData : {}, he = Gi(le, w, F), z = A.floorVars ?? null, Q = On(a, z), N = !!(a.isSettlement || (ae = w.meta) != null && ae.isSettlement || Q != null && Q.isSettlement || Array.isArray(a.changes) && a.changes.length > 0 && !a.expDelta && !a.goldDelta && !a.levelUp), de = !!(z != null && z.__mvu_turn_delta || Q != null && Q.hasTurnDelta), Me = An(a, z), Se = !!(g === "lvup" || Me.mode === "lvup" || Me.levelUp || (ee = w.meta) != null && ee.isLvUp), ce = Se ? "lvup" : N ? "settlement" : "loot", _e = Ni(
    Se ? "lvup" : "loot",
    a,
    w,
    A,
    F,
    v
  ), Pe = v.getActiveItems() || [], Fe = (Me.itemsGained || []).map((fe) => {
    const re = String(fe.name || "").trim(), we = Li(re), Le = Pe.find((Ke) => !Ke || !Ke.rig ? !1 : !!(Ke.matchRegex && en(Ke.matchRegex).test(re) || Ke.name && re.includes(Ke.name) || Ke.label && re.includes(Ke.label)));
    return {
      name: At(re) || re,
      rawName: re,
      delta: Number(fe.delta || 1),
      qualityTier: we.tier,
      qualityLabel: we.label,
      iconKey: F.classifyWeaponIcon(re),
      customIconId: Le ? Le.id : null,
      customIconRig: Le ? Le.rig : null
    };
  }), Ve = (Me.itemsLost || []).map((fe) => ({
    name: At(fe.name) || fe.name,
    delta: Number(fe.delta || -1)
  })), W = [];
  if (N) {
    if (Array.isArray(a.changes))
      for (const fe of a.changes) W.push({ k: "CHANGE", v: String(fe) });
    if (Array.isArray(a.rules))
      for (const fe of a.rules) W.push({ k: "RULE", v: String(fe) });
    if (a.settlement && W.push({ k: "SETTLE", v: String(a.settlement) }), W.length === 0 && Array.isArray(Q == null ? void 0 : Q.rows))
      for (const fe of Q.rows)
        W.push({ k: String(fe.k || "INFO"), v: String(fe.v || "") });
  }
  const C = Me.levelUp ? {
    fromLvl: He(Me.levelUp.fromLvl, 1),
    toLvl: He(Me.levelUp.toLvl, 2),
    pb: He(Me.levelUp.pb, 2),
    hpGain: He(Me.levelUp.hpGain, 0),
    mpGain: He(Me.levelUp.mpGain, 0),
    isMilestone: [5, 9, 13, 17].includes(He(Me.levelUp.toLvl, 0)),
    grantedItems: Array.isArray(Me.levelUp.grantedItems) ? Me.levelUp.grantedItems.slice(0, 4) : []
  } : null;
  return {
    context: _e,
    roster: { allies: [he], foes: [], character: null },
    timeline: { events: [], durationMs: Se ? 2200 : N ? 1500 : 1850 },
    delta: {
      mode: ce,
      isSettlement: N,
      hasTurnDelta: de,
      topic: String(
        a.topic || ((se = w.meta) == null ? void 0 : se.topic) || Me.title || (Se ? "LEVEL UP" : N ? "SETTLEMENT" : "LOOT")
      ).trim(),
      rows: W.slice(0, 4),
      expDelta: He(Me.expDelta, 0),
      goldDelta: He(Me.goldDelta, 0),
      itemsGained: Fe.slice(0, 6),
      itemsLost: Ve.slice(0, 4),
      levelUp: C
    },
    control: { isStudio: !!(A != null && A.isStudio) }
  };
}
function Gn(g) {
  return g === "crisis" || g === "rest" || g === "quest" || g === "location";
}
function Hn(g, a = {}, w = {}, A = {}, F, v) {
  const le = F.isObj(A == null ? void 0 : A.statData) ? A.statData : F.isObj(A == null ? void 0 : A.rawStat) ? A.rawStat : F.isObj(w == null ? void 0 : w.statData) ? w.statData : {}, he = F.isObj(A == null ? void 0 : A.prevStat) ? A.prevStat : F.isObj(A == null ? void 0 : A.prevStatData) ? A.prevStatData : F.isObj(w == null ? void 0 : w.prevStat) ? w.prevStat : null, z = Gi(le, w, F);
  let Q = String(a.vignetteType || w.vignetteType || "").trim(), N = ht(a.vignetteData) ? a.vignetteData : ht(w.vignetteData) ? w.vignetteData : null;
  if (!Q && le && he && !(A != null && A.isBaselineLost)) {
    const C = In(le, he, {
      isBaselineLost: !!(A != null && A.isBaselineLost),
      hasMainTheater: !!(A != null && A.hasMainTheater)
    });
    if (C.kind) {
      Q = C.kind;
      const ae = C.crisisDiff || C.restDiff || C.questDiff || C.locDiff || null;
      N = ae ? { ...ae } : null;
    }
  }
  const de = Gn(Q) ? Q : "location", Me = Ni("vignette", a, w, A, F, v), Se = [z];
  de === "rest" && Array.isArray(N == null ? void 0 : N.allies) && N.allies.slice(0, 2).forEach((C, ae) => {
    const ee = String(C || "").trim();
    ee && ee !== z.name && Se.push({
      id: `ally_${ae}`,
      name: ee,
      side: "ally",
      isHero: !1,
      archetype: mi(ee, !1),
      seed: F.hash32(`ally|${ee}`)
    });
  });
  const ce = He(N == null ? void 0 : N.hpUp, 0), _e = He(N == null ? void 0 : N.mpUp, 0), Pe = {
    crisis: String((N == null ? void 0 : N.base) || a.title || "BASELINE ALERT"),
    rest: String(a.title || "CAMP // REST"),
    quest: String((N == null ? void 0 : N.title) || a.title || "QUEST UPDATE"),
    location: String((N == null ? void 0 : N.curLoc) || Me.loc || "NEW AREA")
  }, Fe = {
    crisis: `${He(N == null ? void 0 : N.cur, 2)} / ${He(N == null ? void 0 : N.max, 10)}`,
    rest: [
      ce > 0 ? `HP+${ce}` : "",
      _e > 0 ? `MP+${_e}` : "",
      N != null && N.clearedDebuff ? "CLEANSED" : ""
    ].filter(Boolean).join(" · ") || "RECOVERED",
    quest: String((N == null ? void 0 : N.sub) || (N == null ? void 0 : N.stamp) || "MILESTONE"),
    location: String(
      (N == null ? void 0 : N.locSummary) || Me.locSummary || (N != null && N.prevLoc ? `FROM ${String(N.prevLoc)}` : "")
    )
  }, Ve = He(N == null ? void 0 : N.cur, 2), W = Math.max(1, He(N == null ? void 0 : N.max, 10));
  return {
    context: Me,
    roster: { allies: Se, foes: [], character: null },
    timeline: { events: [], durationMs: 1650 },
    delta: {
      vignetteType: de,
      title: Pe[de],
      subtitle: Fe[de],
      stamp: String(
        (N == null ? void 0 : N.stamp) || (de === "crisis" ? "WARNING" : de === "quest" ? "RECORDED" : de === "rest" ? "RESTED" : "ARRIVED")
      ),
      curVal: Ve,
      maxVal: W,
      pct: F.clamp(Math.round(Ve / W * 100), 0, 100),
      prevVal: He(N == null ? void 0 : N.prev, 0),
      hpUp: ce,
      mpUp: _e,
      prevLoc: String((N == null ? void 0 : N.prevLoc) || "")
    },
    control: { isStudio: !!(A != null && A.isStudio) }
  };
}
function gi(g, a) {
  return {
    PARSER_VER: Tn,
    normalizeCheckScene: (w, A, F, v) => Pn(w, A, F, v, g, a),
    normalizeLootScene: (w, A, F, v) => Nn(w, A, F, v, g, a),
    normalizeVignetteScene: (w, A, F, v) => Hn(w, A, F, v, g, a)
  };
}
const $n = "1.0.0-check-atomic", Vn = {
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
}, Yn = {
  name: "Hero",
  archetype: "human",
  seed: 1
};
function Xn(g, a, w, A) {
  const F = gi(g, a), v = A ? null : Si(g, a, w), le = A || Mi(g, a, w, v);
  function he(Se, ce, _e, Pe) {
    return F.normalizeCheckScene(Se, ce, _e, Pe);
  }
  function z(Se) {
    var ce;
    return ((ce = Se == null ? void 0 : Se.timeline) == null ? void 0 : ce.durationMs) || 1650;
  }
  function Q(Se, ce) {
    return Math.round((ce || z(Se)) * 0.72);
  }
  function N(Se) {
    var Pe, Fe;
    const ce = ((Pe = Se == null ? void 0 : Se.timeline) == null ? void 0 : Pe.events) || [], _e = ((Fe = Se == null ? void 0 : Se.timeline) == null ? void 0 : Fe.beatMs) || 1550;
    return ce.map((Ve, W) => {
      var C, ae, ee;
      return {
        id: `chk_${W}`,
        atMs: Math.round(W * _e + _e * 0.56),
        stopMs: ((C = Ve.roll) == null ? void 0 : C.outcome) === "crit" ? 56 : ((ae = Ve.roll) == null ? void 0 : ae.outcome) === "fumble" ? 48 : 28,
        invMs: 0,
        type: Ve.isPass ? "check_pass" : "check_fail",
        outcome: ((ee = Ve.roll) == null ? void 0 : ee.outcome) || "hit"
      };
    });
  }
  function de(Se, ce, _e, Pe, Fe, Ve, W) {
    const C = a.getEffectivePalette((W == null ? void 0 : W.pal) || g.getPal()), ae = (W == null ? void 0 : W.paletteId) || g.prefs.paletteId || "octopath_hd2d", ee = (W == null ? void 0 : W.perfTier) || g.prefs.perfTier || "high", se = ce.width || 160, fe = ce.height || 48, re = ce.getContext("2d"), we = Ve.context, Le = Ve.timeline.events || [], Ke = Ve.timeline.beatMs || 1550, X = Ve.roster.allies[0] || Yn, x = (W == null ? void 0 : W.metrics) || g.computeStageMetrics(_e.w, _e.h, se, fe), ye = x.safeBox, ie = Le.length > 0 ? g.clamp(Math.floor(Pe / Ke), 0, Le.length - 1) : 0, be = Le[ie] || Vn, pe = Pe - ie * Ke, ke = g.clamp(pe / Ke, 0, 1), Re = ke >= 0.55;
    if (!re)
      return { active: Pe < (Fe || z(Ve)), beatIdx: ie, landed: Re };
    const Ie = Pe / 1e3, Ee = g.getTone(C, Re ? be.toneKey : "GOLD"), Be = g.getTone(C, "CYAN"), Ae = 14, Xe = 4, I = Math.max(Xe + 20, fe - Ae - 2), U = I - Xe;
    re.clearRect(0, 0, se, fe);
    const t = g.getBakedBg(
      se,
      fe,
      we.biome || "town",
      we.atmo || "day",
      we.indoor || !1,
      we.seed || 1,
      C,
      ae
    );
    t ? re.drawImage(t, 0, 0) : (re.fillStyle = C.K0, re.fillRect(0, 0, se, fe)), g.drawWeather(re, se, fe, we.weather || "dust", Ie, we.seed || 1, C, ee), g.fillBayer(re, 0, 0, se, fe, 4, C.K0);
    const B = Math.max(ye.x0 + 10, Math.round(se * 0.16)), O = I;
    re.fillStyle = C.K0, re.fillRect(Math.max(2, B - 10), O - 1, 20, 2);
    const e = U < 36 ? 8 : 10, r = Math.max(B + 22, Math.round(se * 0.44)), h = Math.round(Xe + U * (be.roll.advantageDelta ? 0.58 : 0.52)), s = be.roll, o = s.dieSides || 20, l = Re ? s.naturalRoll !== null && s.naturalRoll !== void 0 ? s.naturalRoll : s.total ?? 10 : (Math.floor(Pe / 48) * 7 + ie * 3) % o + 1, n = Re && ke < 0.68 ? Math.round(Math.sin((ke - 0.55) * 90) * 2) : 0;
    if (Re && ke < 0.8 && g.drawShockRing(
      re,
      r,
      h,
      Math.round(24 * x.scale),
      Math.round(14 * x.scale),
      g.clamp((ke - 0.55) / 0.25, 0, 1),
      C,
      Ee
    ), g.drawPixelDie(re, r + n, h, o, l, C, Ee, {
      radius: e,
      isCrit: Re && s.outcome === "crit",
      isFumble: Re && s.outcome === "fumble"
    }), s.advantageDelta) {
      const f = g.getTone(C, s.advantageDelta > 0 ? "GREEN" : "RED"), b = s.advantageDelta > 0 ? `ADV+${s.advantageDelta}` : `DIS${s.advantageDelta}`;
      g.drawPixelText(
        re,
        b,
        r,
        Math.max(Xe + 3, h - e - 5),
        f.hi,
        f.mid,
        C.K0,
        1,
        "center"
      );
    }
    const i = Math.max(r + e + 6, Math.round(se * 0.59)), d = Math.max(38, se - i - 4), M = g.clamp(U - 2, 24, 38), m = Math.round(Xe + (U - M) * 0.5);
    g.drawBeveledCard(re, i, m, d, M, C, Re ? Ee : Be, {});
    const _ = i + Math.round(d * 0.5), S = s.targetVal !== null && s.targetVal !== void 0 ? `${s.vsType || "DC"} ${s.targetVal}` : be.catBadge, k = Re && s.total !== null && s.total !== void 0 ? `TOT ${s.total}` : "ROLL", T = s.outcome === "crit" ? "CRIT" : s.outcome === "fumble" ? "FUMBLE" : be.isPass ? "PASS" : "FAIL", R = g.measurePixelText(be.stamp, 1) <= d - 6 ? be.stamp : T;
    M >= 30 ? (g.drawPixelText(
      re,
      S,
      _,
      m + Math.round(M * 0.22),
      C.K2,
      C.K1,
      C.K0,
      1,
      "center"
    ), g.drawPixelText(
      re,
      k,
      _,
      m + Math.round(M * 0.52),
      Ee.hi,
      Ee.mid,
      C.K0,
      1,
      "center"
    ), Re && g.drawPixelText(
      re,
      R,
      _,
      m + Math.round(M * 0.8),
      Ee.hi,
      Ee.mid,
      C.K0,
      1,
      "center"
    )) : (g.drawPixelText(
      re,
      Re ? R : S,
      _,
      m + Math.round(M * 0.32),
      Ee.hi,
      Ee.mid,
      C.K0,
      1,
      "center"
    ), g.drawPixelText(
      re,
      k,
      _,
      m + Math.round(M * 0.72),
      C.K3,
      Ee.mid,
      C.K0,
      1,
      "center"
    )), re.fillStyle = C.K0, re.fillRect(0, fe - Ae, se, Ae), re.fillStyle = Ee.mid, re.fillRect(0, fe - Ae, se, 1);
    const D = _e.w / se, p = _e.h / fe, E = Math.round(I * p);
    Se.save(), Se.imageSmoothingEnabled = !1, Se.clearRect(0, 0, _e.w, _e.h), Se.drawImage(ce, 0, 0, _e.w, _e.h), le.drawActorToken(Se, {
      name: X.name,
      archetype: X.archetype,
      seed: X.seed,
      role: X.roleText,
      cx: Math.round(B * D),
      cy: Math.round(O * p),
      maxDrawW: Math.min(
        Math.round(_e.w * 0.24),
        Math.max(40, Math.round((r - e - 6) * D))
      ),
      maxDrawH: Math.max(44, Math.round(E * 0.86)),
      hdMain: !0,
      integerSnap: !0,
      safeRect: {
        x0: 4,
        y0: 4,
        x1: Math.max(48, Math.round((r - e - 4) * D)),
        y1: E
      },
      facing: 1,
      pose: Re ? be.endPose : be.actPose,
      tSec: Ie,
      pal: C,
      toneKey: Re ? be.toneKey : "CYAN"
    }), g.drawCornerBadge(Se, be.catBadge || "CHECK", C, Be, Math.floor(_e.w * 0.42)), Se.fillStyle = C.K3, Se.font = (x.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', Se.textBaseline = "middle";
    const c = Re && be.effect ? `${be.topic} · ${be.effect}` : be.topic;
    return Se.fillText(
      String(c || ""),
      8,
      _e.h - Math.round(Ae * p * 0.48),
      Math.max(60, _e.w - 16)
    ), Se.restore(), { active: Pe < (Fe || z(Ve)), beatIdx: ie, landed: Re };
  }
  function Me() {
    v == null || v.clearCache();
  }
  return {
    MODULE_VER: $n,
    normalizeData: he,
    getDurationMs: z,
    getPreviewMs: Q,
    getTriggers: N,
    renderFrame: de,
    clearCache: Me
  };
}
const Fn = "1.1.0-loot-worldpack", Wn = {
  name: "Hero",
  archetype: "human",
  seed: 1
};
function jn(g, a, w, A) {
  const F = gi(g, a), v = A ? null : Si(g, a, w), le = A || Mi(g, a, w, v);
  let he = null, z = null, Q = null, N = 0, de = 0;
  function Me(W, C, ae, ee, se) {
    if (!C || !W) return !1;
    he || (he = Ii());
    const fe = he.renderToBuffer(C, {
      pixelScale: 2,
      outlineMode: C.outlineMode || "cq02",
      outlineRatio: C.outlineRatio || 0.2
    });
    if (!fe || !fe.width || !fe.height || (z || (z = g.createOffscreen(fe.width, fe.height)), !z)) return !1;
    (z.width !== fe.width || z.height !== fe.height) && (z.width = fe.width, z.height = fe.height);
    const re = z.getContext("2d");
    return re ? ((!Q || N !== fe.width || de !== fe.height) && (Q = re.createImageData(fe.width, fe.height), N = fe.width, de = fe.height), Q.data.set(fe.data), re.putImageData(Q, 0, 0), W.save(), W.imageSmoothingEnabled = !1, W.drawImage(
      z,
      0,
      0,
      fe.width,
      fe.height,
      Math.round(ae),
      Math.round(ee),
      Math.round(se),
      Math.round(se)
    ), W.restore(), !0) : !1;
  }
  function Se(W, C, ae, ee) {
    return F.normalizeLootScene(W, C, ae, ee);
  }
  function ce(W) {
    var C;
    return ((C = W == null ? void 0 : W.timeline) == null ? void 0 : C.durationMs) || 1850;
  }
  function _e(W, C) {
    return Math.round((C || ce(W)) * 0.78);
  }
  function Pe(W) {
    const C = W == null ? void 0 : W.delta;
    return [
      {
        id: "loot_0",
        atMs: 520,
        stopMs: (C == null ? void 0 : C.mode) === "lvup" ? 54 : 24,
        invMs: 0,
        type: (C == null ? void 0 : C.mode) === "lvup" ? "level_up" : C != null && C.isSettlement ? "settlement" : "loot_reveal"
      }
    ];
  }
  function Fe(W, C, ae, ee, se, fe, re) {
    var d, M;
    const we = a.getEffectivePalette((re == null ? void 0 : re.pal) || g.getPal()), Le = (re == null ? void 0 : re.paletteId) || g.prefs.paletteId || "octopath_hd2d", Ke = C.width || 160, X = C.height || 48, x = C.getContext("2d"), ye = fe.context, ie = fe.delta, be = ie.mode || "loot";
    if (!x)
      return { active: ee < (se || ce(fe)), mode: be };
    const pe = fe.roster.allies[0] || Wn, ke = g.clamp(ee / (se || ce(fe)), 0, 1), Re = ee / 1e3, Ie = (re == null ? void 0 : re.metrics) || g.computeStageMetrics(ae.w, ae.h, Ke, X), Ee = Ie.safeBox, Be = 14, Ae = 4, Xe = Math.max(Ae + 20, X - Be - 2), I = Xe - Ae;
    x.clearRect(0, 0, Ke, X);
    const U = g.getBakedBg(
      Ke,
      X,
      ye.biome || "town",
      ye.atmo || "day",
      ye.indoor || !1,
      ye.seed || 1,
      we,
      Le
    );
    U ? x.drawImage(U, 0, 0) : (x.fillStyle = we.K0, x.fillRect(0, 0, Ke, X));
    const t = be === "lvup" ? "VIOLET" : be === "settlement" ? "GREEN" : "GOLD", B = g.getTone(we, t), O = g.getTone(we, "GOLD"), e = g.getTone(we, "CYAN");
    g.fillBayer(x, 0, 0, Ke, X, 5, we.K0);
    let r = null;
    const h = [];
    if (be === "lvup") {
      const m = Math.max(Ee.x0 + 12, Math.round(Ke * 0.18)), _ = Math.round((24 + Math.sin(Re * 6) * 3) * Ie.scale);
      g.fillBayer(x, Math.max(0, m - Math.round(_ / 2)), 0, _, X, 7, B.mid), x.fillStyle = B.hi, x.fillRect(m - 2, 0, 4, X), (d = ie.levelUp) != null && d.isMilestone && g.drawShockRing(
        x,
        m,
        Math.round(Ae + I * 0.6),
        Math.round(28 * Ie.scale),
        Math.round(14 * Ie.scale),
        ke,
        we,
        O
      );
      const S = Math.max(m + 18, Math.round(Ke * 0.35)), k = Math.max(58, Ke - S - 4), T = g.clamp(I - 2, 22, 38), R = Math.round(Ae + (I - T) * 0.5), D = ie.levelUp || { fromLvl: 1, toLvl: 2, pb: 2, hpGain: 4, mpGain: 2 };
      g.drawBeveledCard(x, S, R, k, T, we, O, {});
      const p = S + Math.round(k * 0.5), E = `LV.${D.fromLvl} -> LV.${D.toLvl}`, c = `PB+${D.pb} HP+${D.hpGain} MP+${D.mpGain}`, f = g.measurePixelText(c, 1) <= k - 6 ? c : `HP+${D.hpGain} MP+${D.mpGain}`;
      g.drawPixelText(
        x,
        E,
        p,
        R + Math.round(T * 0.32),
        O.hi,
        O.mid,
        we.K0,
        1,
        "center"
      ), g.drawPixelText(
        x,
        f,
        p,
        R + Math.round(T * 0.72),
        we.K3,
        we.K2,
        we.K0,
        1,
        "center"
      ), r = {
        vx: m,
        vy: Xe,
        maxVxRight: S - 4,
        pose: "victory",
        toneKey: "GOLD"
      };
    } else if (be === "settlement") {
      for (let _ = 0; _ < X; _ += 4)
        x.fillStyle = _ % 8 === 0 ? we.K1 : we.K0, x.fillRect(0, _, Ke, 1);
      const m = Math.max(18, I - 2);
      g.drawBeveledCard(x, 6, Ae + 1, Ke - 12, m, we, B, {}), g.drawPixelSeal(
        x,
        "OK",
        Ke - 22,
        Ae + Math.round(m * 0.52),
        Math.min(1, ke * 1.6),
        we,
        O
      );
    } else {
      const m = Math.max(Ee.x0 + 10, Math.round(Ke * 0.16)), _ = Math.max(m + 18, Math.round(Ke * 0.32)), S = Math.max(52, Ke - _ - 4), k = g.easeOutCubic(Math.min(1, ke * 1.4)), T = Ae + 4;
      let R = _;
      const D = ie.expDelta ? `EXP+${Math.round(ie.expDelta * k)}` : "", p = ie.goldDelta ? `GOLD${ie.goldDelta > 0 ? "+" : ""}${Math.round(ie.goldDelta * k)}` : "", E = !!(D && p) && g.measurePixelText(D, 1) + g.measurePixelText(p, 1) + 8 > S, c = E ? ie.expDelta ? `XP+${Math.round(ie.expDelta * k)}` : "" : D, f = E ? ie.goldDelta ? `G${ie.goldDelta > 0 ? "+" : ""}${Math.round(ie.goldDelta * k)}` : "" : p;
      c && (g.drawPixelText(
        x,
        c,
        R,
        T,
        e.hi,
        e.mid,
        we.K0,
        1,
        "left"
      ), R += g.measurePixelText(c, 1) + (E ? 6 : 10)), f && R + 16 < Ke - 2 && g.drawPixelText(
        x,
        f,
        R,
        T,
        O.hi,
        O.mid,
        we.K0,
        1,
        "left"
      );
      const b = ie.itemsGained || [], K = c || f ? Ae + 10 : Ae + 3, y = Math.max(16, Xe - K), P = b.length ? Math.min(b.length, S < 72 ? 2 : S < 104 ? 3 : 4) : 0, Y = Ie.isCompact ? 3 : 5, G = P > 0 ? g.clamp(
        Math.min(y, Math.floor((S - Y * (P - 1)) / P)),
        16,
        28
      ) : 20, L = Math.round(K + Math.max(0, (y - G) * 0.5));
      b.slice(0, P).forEach((u, $) => {
        const V = _ + $ * (G + Y);
        if (V + G > Ke - 2) return;
        const q = g.getTone(
          we,
          u.qualityTier >= 3 ? "VIOLET" : u.qualityTier === 2 ? "GOLD" : "CYAN"
        );
        if (g.drawBeveledCard(x, V, L, G, G, we, q, {}), u.customIconRig)
          h.push({
            rig: u.customIconRig,
            ix: V,
            iy: L,
            slotS: G,
            iconKey: u.iconKey || "sword",
            qTone: q
          });
        else {
          const J = Math.floor((G - 16) * 0.5);
          g.drawMatrix16(
            x,
            u.iconKey || "sword",
            V + Math.max(0, J),
            L + Math.max(0, J),
            we,
            q,
            1
          );
        }
      }), r = {
        vx: m,
        vy: Xe,
        maxVxRight: _ - 4,
        pose: ke > 0.35 ? "victory" : "idle",
        toneKey: "GOLD"
      };
    }
    x.fillStyle = we.K0, x.fillRect(0, X - Be, Ke, Be), x.fillStyle = B.mid, x.fillRect(0, X - Be, Ke, 1);
    const s = ae.w / Ke, o = ae.h / X, l = Math.round(Xe * o);
    if (W.save(), W.imageSmoothingEnabled = !1, W.clearRect(0, 0, ae.w, ae.h), W.drawImage(C, 0, 0, ae.w, ae.h), r && le.drawActorToken(W, {
      name: pe.name,
      archetype: pe.archetype,
      seed: pe.seed,
      role: pe.roleText,
      cx: Math.round(r.vx * s),
      cy: Math.round(r.vy * o),
      maxDrawW: Math.min(
        Math.round(ae.w * 0.26),
        Math.max(40, Math.round(r.maxVxRight * s))
      ),
      maxDrawH: Math.max(44, Math.round(l * 0.86)),
      hdMain: !0,
      integerSnap: !0,
      safeRect: {
        x0: 4,
        y0: 4,
        x1: Math.max(48, Math.round(r.maxVxRight * s)),
        y1: l
      },
      facing: 1,
      pose: r.pose,
      tSec: Re,
      pal: we,
      toneKey: r.toneKey
    }), be === "loot" && h.length > 0)
      for (const m of h) {
        const _ = Math.max(16, (m.slotS || 24) - 4);
        Me(
          W,
          m.rig,
          (m.ix + 2) * s,
          (m.iy + 2) * o,
          Math.min(_ * s, _ * o)
        ) || g.drawMatrix16(
          W,
          m.iconKey,
          (m.ix + 4) * s,
          (m.iy + 4) * o,
          we,
          m.qTone,
          Math.max(1, Math.round(s))
        );
      }
    const n = Math.floor(ae.w * 0.48);
    be === "lvup" && ((M = ie.levelUp) != null && M.isMilestone) ? g.drawCornerBadge(W, "MILESTONE", we, B, n) : be === "settlement" ? g.drawCornerBadge(W, "SETTLE // RECORD", we, B, n) : be === "loot" && g.drawCornerBadge(W, "LOOT // DROP", we, O, n), W.fillStyle = we.K3, W.font = (Ie.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', W.textBaseline = "middle";
    const i = ae.h - Math.round(Be * o * 0.48);
    if (be === "settlement") {
      const m = (ie.rows || []).map((_) => _.v).filter(Boolean).slice(0, 2).join(" | ");
      W.fillText(
        String(ie.topic || "SETTLEMENT"),
        18,
        Math.round((Ae + I * 0.54) * o),
        Math.max(60, ae.w - 64)
      ), W.fillStyle = B.hi, W.font = (Ie.isCompact ? "9.5px" : "10px") + ' "JetBrains Mono", "PingFang SC", sans-serif', W.fillText(String(m || ""), 8, i, Math.max(60, ae.w - 16));
    } else {
      const m = (ie.itemsGained || []).map((_) => `${_.name}×${_.delta}`).join(" · ");
      W.fillText(
        String(m || ie.topic || "REWARD"),
        8,
        i,
        Math.max(60, ae.w - 16)
      );
    }
    return W.restore(), { active: ee < (se || ce(fe)), mode: be };
  }
  function Ve() {
    if (g.releaseCanvas(z), z = null, Q = null, N = 0, de = 0, he) {
      try {
        he.dispose();
      } catch {
      }
      he = null;
    }
    v == null || v.clearCache();
  }
  return {
    MODULE_VER: Fn,
    normalizeData: Se,
    getDurationMs: ce,
    getPreviewMs: _e,
    getTriggers: Pe,
    renderFrame: Fe,
    clearCache: Ve
  };
}
const zn = "1.0.0-vignette-atomic", ml = {
  id: "hero",
  name: "Hero",
  side: "ally",
  isHero: !0,
  archetype: "human",
  seed: 1
};
function Un(g, a, w, A) {
  const F = gi(g, a), v = A ? null : Si(g, a, w), le = A || Mi(g, a, w, v);
  function he(Se, ce, _e, Pe) {
    return F.normalizeVignetteScene(Se, ce, _e, Pe);
  }
  function z(Se) {
    var ce;
    return ((ce = Se == null ? void 0 : Se.timeline) == null ? void 0 : ce.durationMs) || 1650;
  }
  function Q(Se, ce) {
    return Math.round((ce || z(Se)) * 0.72);
  }
  function N(Se) {
    var _e;
    const ce = ((_e = Se == null ? void 0 : Se.delta) == null ? void 0 : _e.vignetteType) || "location";
    return [
      {
        id: `vig_${ce}`,
        atMs: 420,
        stopMs: ce === "crisis" ? 48 : 0,
        invMs: 0,
        type: `vignette_${ce}`
      }
    ];
  }
  function de(Se, ce, _e, Pe, Fe, Ve, W) {
    const C = a.getEffectivePalette((W == null ? void 0 : W.pal) || g.getPal()), ae = (W == null ? void 0 : W.paletteId) || g.prefs.paletteId || "octopath_hd2d", ee = (W == null ? void 0 : W.perfTier) || g.prefs.perfTier || "high", se = ce.width || 160, fe = ce.height || 48, re = ce.getContext("2d"), we = Ve.context, Le = Ve.delta, Ke = Le.vignetteType || "location";
    if (!re)
      return { active: Pe < (Fe || z(Ve)), vignetteType: Ke };
    const X = Ve.roster.allies.length > 0 ? Ve.roster.allies : [ml], x = X[0] || ml, ye = g.clamp(Pe / (Fe || z(Ve)), 0, 1), ie = Pe / 1e3, be = (W == null ? void 0 : W.metrics) || g.computeStageMetrics(_e.w, _e.h, se, fe), pe = be.safeBox, ke = 14, Re = 4, Ie = Math.max(Re + 20, fe - ke - 2), Ee = Ie - Re, Be = Ke === "crisis" ? "RED" : Ke === "rest" ? "GOLD" : Ke === "quest" ? "VIOLET" : "CYAN", Ae = g.getTone(C, Be), Xe = g.getTone(C, "GOLD");
    re.clearRect(0, 0, se, fe);
    const I = g.getBakedBg(
      se,
      fe,
      we.biome || "town",
      Ke === "rest" ? "night" : we.atmo || "day",
      we.indoor || !1,
      we.seed || 1,
      C,
      ae
    );
    I ? re.drawImage(I, 0, 0) : (re.fillStyle = C.K0, re.fillRect(0, 0, se, fe)), g.fillBayer(re, 0, 0, se, fe, Ke === "crisis" ? 7 : 5, C.K0);
    const U = [];
    if (Ke === "crisis") {
      const r = Math.sin(ie * 12) > 0 ? Ae.hi : Ae.mid;
      re.fillStyle = r, re.fillRect(0, 0, se, 3), re.fillRect(0, fe - ke - 2, se, 2);
      const h = Math.max(pe.x0 + 10, Math.round(se * 0.17)), s = Math.max(h + 18, Math.round(se * 0.36)), o = Math.max(36, se - s - 8), l = Math.round(Re + Ee * 0.56), n = g.clamp((Le.pct ?? 20) / 100, 0, 1);
      g.drawPixelText(
        re,
        `${Math.round(n * 100)}%`,
        s + Math.round(o * 0.5),
        Math.max(Re + 5, l - 6),
        Ae.hi,
        Ae.mid,
        C.K0,
        1,
        "center"
      ), g.drawSegmentedBar(re, s, l, o, 8, n, C, {
        segs: be.isCompact ? 8 : 10,
        hiCol: Ae.hi,
        midCol: Ae.mid
      }), U.push({
        unit: x,
        vx: h,
        vy: Ie,
        facing: 1,
        pose: "hurt",
        toneKey: "RED",
        maxVxRight: s - 4
      });
    } else if (Ke === "rest") {
      const r = Math.round(se * 0.5), h = Ie;
      g.drawSolidDiamond(
        re,
        r,
        h - 4,
        5 + Math.round(Math.sin(ie * 10)),
        C,
        Ae.hi,
        Ae.mid,
        C.K3
      );
      for (let l = 0; l < 4; l++) {
        const n = h - 8 - (Pe * 0.02 + l * 9) % Math.max(14, Ee - 6), i = r + Math.round(Math.sin(ie * 4 + l * 2) * 5);
        re.fillStyle = Ae.hi, re.fillRect(i, Math.round(n), 2, 2);
      }
      const s = Math.max(pe.x0 + 10, Math.round(se * 0.22));
      U.push({
        unit: x,
        vx: s,
        vy: Ie,
        facing: 1,
        pose: "idle",
        toneKey: "GOLD",
        maxVxRight: r - 8
      });
      const o = X[1];
      if (o) {
        const l = Math.min(pe.x1 - 10, Math.round(se * 0.78));
        U.push({
          unit: o,
          vx: l,
          vy: Ie,
          facing: -1,
          pose: "idle",
          toneKey: "GREEN",
          minVxLeft: r + 8
        });
      }
    } else if (Ke === "quest") {
      const r = Math.max(18, Ee - 2);
      g.drawBeveledCard(re, 8, Re + 1, se - 16, r, C, Ae, {}), g.drawPixelSeal(
        re,
        "Q",
        se - 22,
        Re + Math.round(r * 0.52),
        Math.min(1, ye * 1.6),
        C,
        Xe
      );
    } else {
      g.drawWeather(re, se, fe, we.weather || "dust", ie, we.seed || 1, C, ee);
      const r = Math.max(pe.x0 + 12, Math.round(se * 0.16)), h = Math.min(40, Math.max(16, Math.round(se * 0.26))), s = Math.round(r + g.easeOutQuad(ye) * h);
      U.push({
        unit: x,
        vx: s,
        vy: Ie,
        facing: 1,
        pose: "walk",
        toneKey: "CYAN"
      });
    }
    re.fillStyle = C.K0, re.fillRect(0, fe - ke, se, ke), re.fillStyle = Ae.mid, re.fillRect(0, fe - ke, se, 1);
    const t = _e.w / se, B = _e.h / fe, O = Math.round(Ie * B);
    Se.save(), Se.imageSmoothingEnabled = !1, Se.clearRect(0, 0, _e.w, _e.h), Se.drawImage(ce, 0, 0, _e.w, _e.h);
    for (const r of U) {
      const h = r.minVxLeft !== void 0 ? Math.round(r.minVxLeft * t) : 4, s = r.maxVxRight !== void 0 ? Math.max(h + 40, Math.round(r.maxVxRight * t)) : _e.w - 4;
      le.drawActorToken(Se, {
        name: r.unit.name,
        archetype: r.unit.archetype,
        seed: r.unit.seed,
        role: r.unit.roleText,
        cx: Math.round(r.vx * t),
        cy: Math.round(r.vy * B),
        maxDrawW: Math.min(Math.round(_e.w * 0.26), Math.max(40, s - h)),
        maxDrawH: Math.max(44, Math.round(O * 0.86)),
        hdMain: !0,
        integerSnap: !0,
        safeRect: { x0: h, y0: 4, x1: s, y1: O },
        facing: r.facing,
        pose: r.pose,
        tSec: ie,
        pal: C,
        toneKey: r.toneKey
      });
    }
    g.drawCornerBadge(
      Se,
      Le.stamp || (Ke === "crisis" ? "WARNING" : Ke === "rest" ? "RESTED" : Ke === "quest" ? "QUEST" : "ARRIVED"),
      C,
      Ke === "rest" ? g.getTone(C, "GREEN") : Ae,
      Math.floor(_e.w * 0.48)
    ), Se.fillStyle = C.K3, Se.font = (be.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', Se.textBaseline = "middle";
    const e = Le.subtitle ? `${Le.title} · ${Le.subtitle}` : Le.title;
    return Se.fillText(
      String(e || ""),
      8,
      _e.h - Math.round(ke * B * 0.48),
      Math.max(60, _e.w - 16)
    ), Se.restore(), { active: Pe < (Fe || z(Ve)), vignetteType: Ke };
  }
  function Me() {
    v == null || v.clearCache();
  }
  return {
    MODULE_VER: zn,
    normalizeData: he,
    getDurationMs: z,
    getPreviewMs: Q,
    getTriggers: N,
    renderFrame: de,
    clearCache: Me
  };
}
const qn = "hd2d-pixel-theater", Jn = "view-hd2d-stage", Qn = "stage-hd2d", ri = /<(fight|character|check|loot|lvup|vignette)\b[^>]*>([\s\S]*?)<\/\1>/gi;
function Zn(g) {
  if (!g) return [];
  const a = [];
  ri.lastIndex = 0;
  let w = ri.exec(g);
  for (; w !== null; ) {
    const A = (w[1] ?? "").toLowerCase(), F = (w[2] ?? "").trim(), v = A === "lvup" ? "loot" : A === "fight" || A === "character" || A === "check" || A === "loot" || A === "vignette" ? A : "vignette";
    a.push({ kind: v, tagName: A, rawBody: F }), w = ri.exec(g);
  }
  return ri.lastIndex = 0, a;
}
function xn(g = {}) {
  const a = ln(g.prefs, g.doc), w = g.worldAdapters ?? Yl(), A = g.spriteBank ?? null, F = on(a), v = dn(a, w), le = bn({
    kernel: a,
    vfxExt: F,
    parser: v,
    worldAdapters: w,
    spriteBank: A
  }), he = Rl(a, w), z = Mi(a, w, A), Q = Si(a, w, A), N = gi(a, w), de = Xn(a, w, A, z), Me = jn(a, w, A, z), Se = Un(a, w, A, z);
  return {
    kernel: a,
    worldAdapters: w,
    vfxExt: F,
    combatParser: v,
    combatRenderer: le,
    characterParser: he,
    actorHelper: z,
    characterRenderer: Q,
    noncombatParser: N,
    checkRenderer: de,
    lootRenderer: Me,
    vignetteRenderer: Se,
    dispose: () => {
      le.dispose(), a.destroy();
    }
  };
}
function vn(g) {
  const a = g.type.toLowerCase();
  return a.includes("fight") || a.includes("combat") || a.includes("attack") || a.includes("damage") || a.includes("skill") ? "fight" : a.includes("character") || a.includes("debut") || a.includes("npc") || a.includes("portrait") ? "character" : a.includes("check") || a.includes("roll") || a.includes("dice") || a.includes("d20") ? "check" : a.includes("loot") || a.includes("item") || a.includes("reward") || a.includes("level") || a.includes("lvup") || a.includes("economy") ? "loot" : "vignette";
}
function Cn(g, a) {
  const w = a.rawText ?? "", A = a.payload ?? {};
  if (a.kind === "fight") {
    const v = w ? g.combatParser.parseRawFightBlock(w) : A, le = g.combatRenderer.normalizeData("fight", v, {
      location: typeof A.location == "string" ? A.location : a.title || void 0
    }), he = Math.max(1200, g.combatRenderer.getDurationMs(le));
    return {
      kind: "fight",
      title: a.title || le.context.biomeLabel || "COMBAT",
      durationMs: he,
      data: le
    };
  }
  if (a.kind === "character") {
    const v = g.characterRenderer.normalizeData("character", {
      rawText: w,
      name: typeof A.name == "string" ? A.name : a.title || "HERO",
      ...A
    });
    return {
      kind: "character",
      title: a.title || v.roster.character.badgeText || "CHARACTER",
      durationMs: Math.max(1200, g.characterRenderer.getDurationMs(v)),
      data: v
    };
  }
  if (a.kind === "check") {
    const v = g.checkRenderer.normalizeData("check", {
      rawText: w,
      text: w,
      label: a.title,
      ...A
    }), le = v.timeline.events[0];
    return {
      kind: "check",
      title: a.title || (le == null ? void 0 : le.topic) || "CHECK",
      durationMs: Math.max(1200, g.checkRenderer.getDurationMs(v)),
      data: v
    };
  }
  if (a.kind === "loot") {
    const v = g.lootRenderer.normalizeData("loot", {
      rawText: w,
      text: w,
      ...A
    });
    return {
      kind: "loot",
      title: a.title || v.delta.mode.toUpperCase() || "LOOT",
      durationMs: Math.max(1200, g.lootRenderer.getDurationMs(v)),
      data: v
    };
  }
  const F = g.vignetteRenderer.normalizeData("vignette", {
    rawText: w,
    text: w,
    headline: a.title,
    ...A
  });
  return {
    kind: "vignette",
    title: a.title || F.delta.vignetteType.toUpperCase() || "SCENE",
    durationMs: Math.max(1200, g.vignetteRenderer.getDurationMs(F)),
    data: F
  };
}
function eo(g, a, w, A) {
  const F = w.getContext("2d");
  if (!F) return !1;
  const v = Math.max(160, w.width || 320), le = Math.max(90, w.height || 180), he = Math.max(160, Math.round(v / 2)), z = Math.max(90, Math.round(le / 2)), Q = g.kernel.createOffscreen(he, z);
  if (!Q) return !1;
  const N = { w: v, h: le, vw: he, vh: z };
  return a.kind === "fight" ? g.combatRenderer.renderFrame(
    F,
    Q,
    N,
    A,
    a.durationMs,
    a.data
  ) : a.kind === "character" ? g.characterRenderer.renderFrame(
    F,
    Q,
    N,
    A,
    a.durationMs,
    a.data
  ) : a.kind === "check" ? g.checkRenderer.renderFrame(
    F,
    Q,
    N,
    A,
    a.durationMs,
    a.data
  ) : a.kind === "loot" ? g.lootRenderer.renderFrame(
    F,
    Q,
    N,
    A,
    a.durationMs,
    a.data
  ) : g.vignetteRenderer.renderFrame(
    F,
    Q,
    N,
    A,
    a.durationMs,
    a.data
  ), g.kernel.releaseCanvas(Q), !0;
}
function to(g = {}) {
  const a = xn(g), w = Math.max(1, g.maxQueueSize ?? 12), A = [];
  let F = -1;
  const v = /* @__PURE__ */ new Set(), le = () => {
    for (const ce of v)
      ce();
  }, he = (ce) => {
    for (A.push(ce); A.length > w; )
      A.shift();
    return F = A.length - 1, le(), ce;
  }, z = (ce) => he(Cn(a, ce)), Q = (ce) => {
    const _e = Zn(ce), Pe = [];
    for (const Fe of _e)
      Pe.push(
        z({
          kind: Fe.kind,
          title: Fe.tagName.toUpperCase(),
          rawText: Fe.rawBody
        })
      );
    return Pe;
  }, N = (ce, _e) => {
    var Pe, Fe, Ve;
    for (const W of ce) {
      const C = vn(W), ae = typeof ((Pe = W.payload) == null ? void 0 : Pe.rawText) == "string" ? W.payload.rawText : typeof ((Fe = W.payload) == null ? void 0 : Fe.text) == "string" ? W.payload.text : "", ee = typeof ((Ve = W.payload) == null ? void 0 : Ve.title) == "string" ? W.payload.title : W.actors.length > 0 ? `${W.type} · ${W.actors.join(" / ")}` : W.type;
      z({
        kind: C,
        title: ee,
        rawText: ae,
        payload: {
          ...W.payload ?? {},
          actors: W.actors,
          deltas: W.deltas,
          tone: W.tone,
          tags: W.tags ?? []
        }
      });
    }
  }, de = (ce) => {
    const _e = Q(ce.summary);
    ce.cues.length > 0 ? N(ce.cues, ce.world) : _e.length === 0 && ce.summary.trim().length > 0 && z({
      kind: "vignette",
      title: ce.world.worldId || "SCENE",
      rawText: ce.summary
    });
  }, Me = () => {
    A.length = 0, F = -1, a.combatRenderer.clearCache(), a.kernel.clearBackdropCache(), le();
  }, Se = () => {
    A.length = 0, F = -1, v.clear(), a.dispose();
  };
  return {
    id: g.id ?? qn,
    name: g.name ?? "HD-2D 像素剧场",
    socketVersion: Fl,
    capabilities: {
      supportsCues: !0,
      supportsThemes: !0,
      supportsAnimatedTransitions: !0
    },
    suite: a,
    onFrame: de,
    onCues: N,
    reset: Me,
    dispose: Se,
    enqueueScene: z,
    enqueueFromText: Q,
    getQueue: () => [...A],
    getActiveScene: () => F >= 0 ? A[F] ?? null : null,
    selectScene: (ce) => ce < 0 || ce >= A.length ? null : (F = ce, le(), A[F] ?? null),
    nextScene: () => A.length === 0 ? null : (F = (F + 1) % A.length, le(), A[F] ?? null),
    renderActiveToCanvas: (ce, _e) => {
      const Pe = F >= 0 ? A[F] ?? null : null;
      return Pe ? eo(a, Pe, ce, _e) : !1;
    },
    subscribe: (ce) => (v.add(ce), () => {
      v.delete(ce);
    })
  };
}
function no(g = {}) {
  let a = null, w = null;
  const A = () => {
    var v;
    w && (w(), w = null), a && ((v = a.dispose) == null || v.call(a), a = null);
  }, F = (v, le) => {
    A();
    const he = v, z = he.ownerDocument, Q = z.defaultView, N = g.controller ?? to({
      ...g,
      doc: z
    });
    g.controller || (a = N);
    const de = z.createElement("div");
    de.style.display = "flex", de.style.flexDirection = "column", de.style.gap = "8px", de.style.width = "100%", de.style.boxSizing = "border-box", de.style.padding = "8px", de.style.background = "var(--mvu-surface, #12101a)", de.style.border = "1px solid var(--mvu-border, #3c3454)", de.style.borderRadius = "8px", de.style.color = "var(--mvu-txt, #f4f1ea)", de.style.fontFamily = '"JetBrains Mono", "PingFang SC", monospace', de.style.fontSize = "12px";
    const Me = z.createElement("div");
    Me.style.display = "flex", Me.style.alignItems = "center", Me.style.justifyContent = "space-between", Me.style.gap = "8px";
    const Se = z.createElement("span");
    Se.style.fontWeight = "700", Se.style.fontSize = "12px", Se.textContent = g.title ?? "HD-2D 像素剧场";
    const ce = z.createElement("div");
    ce.style.display = "flex", ce.style.alignItems = "center", ce.style.gap = "6px";
    const _e = (pe) => {
      const ke = z.createElement("button");
      return ke.type = "button", ke.textContent = pe, ke.style.padding = "3px 8px", ke.style.fontSize = "11px", ke.style.borderRadius = "4px", ke.style.border = "1px solid var(--mvu-border, #4a4068)", ke.style.background = "var(--mvu-bg, #1c1829)", ke.style.color = "var(--mvu-txt, #f4f1ea)", ke.style.cursor = "pointer", ke;
    }, Pe = _e("暂停"), Fe = _e("重播"), Ve = _e("下一幕");
    ce.appendChild(Pe), ce.appendChild(Fe), ce.appendChild(Ve), Me.appendChild(Se), Me.appendChild(ce);
    const W = z.createElement("canvas");
    W.width = 480, W.height = 240, W.style.width = "100%", W.style.height = "180px", W.style.display = "block", W.style.borderRadius = "6px", W.style.background = "#0b0912", W.style.imageRendering = "pixelated", de.appendChild(Me), de.appendChild(W), he.replaceChildren(de);
    let C = N.suite.kernel.prefs.theaterAutoPlay, ae = 0, ee = 0, se = 0;
    const fe = () => {
      const pe = le.getPluginState();
      ht(pe) && typeof pe.rawTheaterText == "string" && N.enqueueFromText(pe.rawTheaterText);
      const ke = N.getActiveScene();
      ke && (Se.textContent = `${ke.kind.toUpperCase()} · ${ke.title}`);
    }, re = () => {
      const pe = N.getActiveScene();
      pe && (Se.textContent = `${pe.kind.toUpperCase()} · ${pe.title}`, N.renderActiveToCanvas(W, ae));
    }, we = (pe) => {
      if (!C) return;
      ee === 0 && (ee = pe);
      const ke = Math.min(100, Math.max(0, pe - ee));
      ee = pe, ae += ke;
      const Re = N.getActiveScene();
      if (Re) {
        if (ae > Re.durationMs) {
          ae = Re.durationMs, re(), C = !1, Pe.textContent = "播放";
          return;
        }
        re();
      }
      Q && typeof Q.requestAnimationFrame == "function" && (se = Q.requestAnimationFrame(we));
    }, Le = () => {
      C && Q && typeof Q.requestAnimationFrame == "function" && (ee = 0, se = Q.requestAnimationFrame(we));
    }, Ke = () => {
      if (C = !C, Pe.textContent = C ? "暂停" : "播放", C) {
        const pe = N.getActiveScene();
        pe && ae >= pe.durationMs && (ae = 0), Le();
      } else se && Q && typeof Q.cancelAnimationFrame == "function" && (Q.cancelAnimationFrame(se), se = 0);
    }, X = () => {
      ae = 0, C = !0, Pe.textContent = "暂停", re(), Le();
    }, x = () => {
      N.nextScene(), ae = 0, re();
    };
    Pe.addEventListener("click", Ke), Fe.addEventListener("click", X), Ve.addEventListener("click", x);
    const ye = le.subscribe(() => {
      fe(), ae = 0, re();
    }), ie = N.subscribe(() => {
      ae = 0, re();
    });
    fe(), re(), Le();
    const be = () => {
      se && Q && typeof Q.cancelAnimationFrame == "function" && (Q.cancelAnimationFrame(se), se = 0), Pe.removeEventListener("click", Ke), Fe.removeEventListener("click", X), Ve.removeEventListener("click", x), ye(), ie(), N.suite.kernel.releaseCanvas(W), he.replaceChildren();
    };
    return w = be, be;
  };
  return {
    id: g.viewId ?? Jn,
    pluginId: g.pluginId ?? Qn,
    slot: "stage",
    title: g.title ?? "HD-2D 像素剧场",
    socketVersion: Xl,
    mount: F,
    unmount: A
  };
}
export {
  Sl as CHARACTER_PARSER_VER,
  Ln as CHARACTER_RENDERER_VER,
  $n as CHECK_MODULE_VER,
  ki as COMBAT_BIOME_KEYS,
  di as COMBAT_CADENCE_PROFILES,
  bt as COMBAT_LABELS,
  Qn as HD2D_STAGE_PLUGIN_ID,
  qn as HD2D_STAGE_RENDERER_ID,
  Jn as HD2D_STAGE_VIEW_ID,
  Fn as LOOT_MODULE_VER,
  Tn as NONCOMBAT_PARSER_VER,
  zn as VIGNETTE_MODULE_VER,
  Bn as classifyCheckCategory,
  Kn as computeCharacterDiff,
  Rl as createCharacterParser,
  Si as createCharacterRenderer,
  Xn as createCheckRenderer,
  dn as createCombatParser,
  bn as createCombatRendererModule,
  on as createCombatVfxExt,
  no as createHd2dStageCustomView,
  to as createHd2dStageRenderer,
  xn as createHd2dTheaterSuite,
  jn as createLootRenderer,
  Mi as createNoncombatActorHelper,
  gi as createNoncombatParser,
  ln as createStageCanvasKernel,
  Un as createVignetteRenderer,
  Ai as decodeSpriteDna,
  Zn as detectHd2dTheaterTags,
  On as detectSettlement,
  In as detectVignetteDiff,
  gl as extractTraits,
  En as normalizeCharacterScene,
  Pn as normalizeCheckScene,
  Nn as normalizeLootScene,
  An as normalizeTurnDelta,
  Hn as normalizeVignetteScene,
  Pi as parsePanelMetrics,
  eo as renderCompiledSceneToCanvas,
  bl as resolveActiveScopeId,
  kn as resolveBankEntry
};
