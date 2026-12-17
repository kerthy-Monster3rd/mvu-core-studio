import { i as je, m as mi, P as Pi, a as Gl, W as Bi, B as Yt, e as Ci, c as Bt, h as ft, b as el, d as yi, f as Hl, r as $l, g as ct, l as tl, j as ai, k as Ni, n as si, o as Vl, p as Yl, q as jl, s as Xl, t as Fl, u as Wl, v as zl, w as Ul, x as Mi, y as ql, C as zt, z as Gi, A as Jl, D as Ql } from "./subapiPainter-CQxM4geq.js";
import { C as Zl, S as xl } from "./index-Ha0W0buv.js";
function ue(s, l = 0) {
  const h = Number(s);
  return Number.isFinite(h) ? Math.round(h) : l;
}
function Pt(s) {
  if (s == null || s === "") return null;
  const l = Number(s);
  return Number.isFinite(l) ? Math.round(l) : null;
}
function dt(s) {
  return String(s ?? "").replace(/【[^】]*】/g, "").replace(/[（(][^）)]*[）)]/g, "").trim();
}
const vl = Object.freeze([
  { tier: 4, label: "传说", re: /传说|至臻|绝世|神话|LEGENDARY/i },
  { tier: 3, label: "史诗", re: /史诗|特装|军规|圣遗|EPIC/i },
  { tier: 2, label: "稀有", re: /稀有|唯一|特制|定制|军用|精铸|RARE|UNIQUE/i },
  { tier: 1, label: "精良", re: /精良|优秀|强化|改良|战术|UNCOMMON|FINE/i },
  { tier: 0, label: "普通", re: /普通|制式|破损|劣质|COMMON/i }
]);
function Si(s) {
  const l = String(s ?? "");
  for (const h of vl)
    if (h.re.test(l)) return { tier: h.tier, label: h.label };
  return { tier: 0, label: "普通" };
}
function Cl(s) {
  const l = String(s ?? "");
  return /[重巨阔大]|双手|重型|巨型/.test(l) ? "heavy" : /[轻短细匕]|双持|速|疾|迅/.test(l) ? "light" : "std";
}
const en = Object.freeze({
  form: ["斩击", "穿刺", "钝击", "射击", "弹幕", "护盾", "治疗", "召唤", "控制", "异变"],
  elem: ["无", "火", "冰", "雷", "毒", "光", "暗", "精神"],
  mech: ["单体", "AOE", "连击", "DOT", "穿盾真伤"]
}), tn = {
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
}, ln = {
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
}, nn = {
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
function il(s) {
  const l = String(s ?? "");
  let h = null, m = null, O = null;
  const A = [], X = /[[【]([^\]】]{1,36})[\]】]/g;
  let $;
  for (; ($ = X.exec(l)) !== null; ) {
    const P = ($[1] ?? "").trim();
    if (!P) continue;
    const j = P.split(/[/|,，、\s+]+/).map((q) => q.trim()).filter(Boolean);
    let W = !1;
    for (const q of j) {
      const B = tn[q], J = ln[q], t = nn[q];
      !h && B ? (h = B, W = !0) : !m && J ? (m = J, W = !0) : !O && t && (O = t, W = !0);
    }
    W && A.push(`[${P}]`);
  }
  return { form: h, elem: m, mech: O, explicit: !!(h || m || O), rawTag: A.join(" ") };
}
function Jt(s, l) {
  const h = String(s ?? "").trim(), m = String(l ?? "").trim(), O = `${h} ${m}`, A = /免掷骰|自动生效|自动命中|必中|持续结算|部署生效|DOT|触发/.test(O) && !/\d*d\d+|成功/i.test(h);
  let X = "d20", $ = 20, P = null, j = !1, W = !1, q = null, B = "NONE", J = null, t = null;
  const Q = h.match(/d100\s*[（(]\s*(\d+)\s*[）)]/i), F = h.match(/2d6\s*[（(]\s*(\d+)\s*[,，+]\s*(\d+)\s*[）)]/i), V = h.match(/(\d+)\s*成功\s*(?:vs\s*(\d+))?/i), p = h.match(/(\d*)d(\d+)\s*[（(]\s*(\d+)\s*[）)]/i);
  if (Q) {
    X = "d100", $ = 100, P = Pt(Q[1]), q = P;
    const o = h.match(/(?:<=|≤|vs)\s*(\d+)/i);
    o && (B = "SKILL", J = Pt(o[1]), J !== null && P !== null && (t = J - P)), j = P !== null && P <= 5 || /大成功|极难|暴击/i.test(O), W = P !== null && P >= 96 || /大失败|失手/i.test(O);
  } else if (F) {
    X = "2d6", $ = 6, P = ue(F[1], 0) + ue(F[2], 0);
    const o = h.match(/=\s*(-?\d+)/);
    q = o ? ue(o[1], P) : P, B = "PBTA", J = 7, t = q - 7, j = q >= 10 || /完全成功|大成功|暴击/i.test(O), W = q <= 6 || /失手|大失败/i.test(O);
  } else if (V)
    X = "pool", $ = 10, q = ue(V[1], 0), V[2] && (B = "CONTEST", J = ue(V[2], 0), t = q - J), j = t !== null && t >= 3 || /大成功|暴击/i.test(O), W = q === 0 && /大失败|失手/i.test(O);
  else {
    p && ($ = ue(p[2], 20), P = Pt(p[3])), j = $ === 20 && P === 20 || /自然\s*20|大成功|暴击|NAT\s*20/i.test(O), W = $ === 20 && P === 1 || /自然\s*1|大失败|失手|NAT\s*1|FUMBLE/i.test(O);
    const o = h.match(/=\s*(-?\d+)/);
    q = o ? Pt(o[1]) : null;
    const n = h.match(/vs\s*(?:护甲(?:等级)?|AC)\s*[:：]?\s*(\d+)/i), G = h.match(/vs\s*(?:异常\s*)?DC\s*[:：]?\s*(\d+)/i), k = h.match(/vs\s*(?:对抗|敌方|目标)?\s*(\d+)/i);
    n ? (B = "AC", J = Pt(n[1])) : G ? (B = "DC", J = Pt(G[1])) : k && (B = "CONTEST", J = Pt(k[1])), q !== null && J !== null && (t = q - J);
  }
  let c = "hit";
  A ? c = "auto" : W ? c = "fumble" : j ? c = "crit" : /闪避|未命中|落空|失败|格挡|抵挡|弹开|招架|偏斜|免疫|MISS|DODGE|BLOCK/i.test(m) ? c = "miss" : /命中|成功|生效|击中|击破|击杀|部署|恢复|施加|触发|弹反|HIT/i.test(m) ? c = "hit" : t !== null && (c = t >= 0 ? "hit" : "miss");
  const i = O.match(/(?:\+\s*优(?:势)?\s*(\d+)|优(?:势)?\s*\+\s*(\d+))/), e = O.match(/(?:-\s*劣(?:势)?\s*(\d+)|劣(?:势)?\s*-\s*(\d+))/), f = i ? Math.max(1, ue(i[1] || i[2], 1)) : e ? -Math.max(1, ue(e[1] || e[2], 1)) : /优势|双骰取高|\bADV\b/i.test(O) ? 1 : /劣势|双骰取低|\bDIS\b/i.test(O) ? -1 : 0;
  return {
    raw: h,
    system: X,
    isAuto: A,
    dieSides: $,
    naturalRoll: P,
    isNat20: j,
    isNat1: W,
    advantageDelta: f,
    total: q,
    rollTotal: q,
    vsType: B,
    targetVal: J,
    margin: t,
    outcome: c
  };
}
function ci(s) {
  const l = String(s ?? "").trim(), h = /^\s*\+/.test(l), m = /敌自伤|反伤|自伤/.test(l), O = [...l.matchAll(/([+-])?\s*(\d+)\s*([一-龥A-Za-z]{0,4})/g)];
  if (!O.length) return { total: 0, isPlusSign: h, isSelfReflect: m, parts: [] };
  let A = 0;
  const X = [];
  for (const $ of O) {
    const P = ue($[2], 0);
    P > 0 && (A += P, X.push({ val: P, tag: ($[3] || "").trim() }));
  }
  return { total: A, isPlusSign: h, isSelfReflect: m, parts: X };
}
function Vt(s) {
  const l = {
    shieldPoints: 0,
    vehiclePoints: 0,
    acBonus: 0,
    dcBonus: 0,
    debuffs: []
  };
  if (!je(s)) return l;
  for (const [h, m] of Object.entries(s)) {
    if (m == null || m === "") continue;
    const O = String(m).trim(), A = `${h} ${O}`;
    if (/[（(]\s*护盾\s*[）)]/.test(A)) {
      const P = O.match(/(\d+)/);
      P && (l.shieldPoints += ue(P[1], 0));
    }
    if (/[（(]\s*载具\s*[）)]/.test(A)) {
      const P = O.match(/(\d+)/);
      P && (l.vehiclePoints += ue(P[1], 0));
    }
    const X = O.match(/AC\s*([+-]\s*\d+)/i);
    X != null && X[1] && (l.acBonus += ue(X[1].replace(/\s+/g, ""), 0));
    const $ = O.match(/DC\s*([+-]\s*\d+)/i);
    if ($ != null && $[1] && (l.dcBonus += ue($[1].replace(/\s+/g, ""), 0)), /[（(]\s*负面\s*[）)]/.test(A)) {
      const P = O.match(/(-?\d+)\s*(?:HP|生命)\s*\/\s*(?:轮|回合)/i);
      l.debuffs.push({ name: h, dotPerTurn: P ? Math.abs(ue(P[1], 0)) : 0 });
    }
  }
  return l;
}
function on(s) {
  const l = String(s ?? "").trim();
  if (!l) return { swarmState: "none", tags: [] };
  let h = "none";
  /围攻|列阵|齐射阵/.test(l) ? h = "siege" : /崩溃|溃散|溃退/.test(l) && (h = "collapsed");
  const O = l.split(/[·•,，、;；]+/).map((A) => A.trim()).filter(Boolean).map((A) => {
    const X = A.match(/(-?\d+)\s*(?:HP|生命)?\s*\/\s*(?:轮|回合)/i);
    let $ = "stance";
    X || /灼烧|燃烧|流血|中毒|剧毒|酸蚀|腐蚀|侵蚀/.test(A) ? $ = "dot" : /眩晕|麻痹|冻结|定身|束缚|倒地|濒死|昏迷|恐惧|混乱|缴械/.test(A) ? $ = "cc" : /围攻|列阵|强化|狂暴|充能|隐身|蓄力|护盾|援护|铁壁|专注|增益/.test(A) ? $ = "buff" : /崩溃|溃散|虚弱|破甲|易伤|减速|重伤/.test(A) && ($ = "debuff");
    const P = /毒|酸/.test(A) ? "毒" : /冰|冻/.test(A) ? "冰" : /雷|电/.test(A) ? "雷" : /暗|诅咒|恐/.test(A) ? "暗" : /火|灼|燃/.test(A) ? "火" : "无", j = P === "毒" ? "GREEN" : P === "冰" || P === "雷" ? "CYAN" : P === "暗" ? "VIOLET" : "RED";
    return { raw: A, kind: $, dotDmg: X ? Math.abs(ue(X[1], 0)) : 0, element: P, toneKey: j };
  });
  return { swarmState: h, tags: O };
}
function vt(s, l = !1) {
  const h = String(s ?? "");
  return /史莱姆|软泥|黏液|胶质/.test(h) ? "slime" : /幽灵|亡灵|怨灵|死灵|巫妖|幽影|恶魔/.test(h) ? "spirit" : l || /装甲车|载具|炮台|魔像|构造|蒸汽|发条|齿轮|机关/.test(h) ? "mech" : /首领|BOSS|头目|统帅|巨龙|巨兽|霸主|魔王|领主/i.test(h) ? "boss" : /狼|虎|熊|犬|狮|虫|蛛|蛇|野兽|猎犬|鹰|禽|兽|哥布林|兽人/.test(h) ? "beast" : /重甲|板甲|铠甲|骑士|圣骑|铁壁|防爆|铁卫|重装|盾卫/.test(h) ? "armored" : /法|术|牧|祭司|巫|学者|弓手|游侠|斥候|刺客/.test(h) ? "agile" : "human";
}
function gi(s, l, h, m) {
  const O = m ?? {}, A = `${s || ""} ${l || ""}`.trim(), X = typeof O.indoor == "boolean" ? O.indoor : /(?:Site|Area|Sector|Zone|Lab|Wing|Facility)[-\s]?\w+|地牢|密室|大厅|酒馆|矿洞|教堂|营帐|室内|洞窟|遗迹深处|宫殿|长廊|房间|仓库|地下|塔内|堡内|收容|实验室|机房/i.test(
    A
  );
  let $ = O.atmo || "";
  !$ && h && (/夜|亥|子|丑|深夜|午夜|凌晨/i.test(h) ? $ = "night" : /黄昏|傍晚|暮|夕阳|酉/i.test(h) ? $ = "dusk" : /白昼|正午|清晨|上午|午后|巳|午/i.test(h) && ($ = "day"));
  const P = O.propStyle === "ruin" ? "ruins" : O.propStyle === "metro" ? "town" : O.propStyle || "";
  let j = P;
  !j && A && (/堡|城墙|王座|要塞|圣殿|教堂|宫殿|地牢|黑曜|塔/.test(A) ? j = "castle" : /林|森|树|荒野|丛林|沼泽|哨卡|营地/.test(A) ? j = "forest" : /山|雪|峰|峡谷|岩|崖|矿洞|洞窟|石阶|冰/.test(A) ? j = "mountain" : /(?:Site|Area|Sector|Lab|Wing|Facility)|镇|街|巷|酒馆|市集|关卡|广场|码|桥|村|城|收容/i.test(
    A
  ) ? j = "town" : /遗迹|废墟|祭坛|古墓|神庙|残垣|石碑/.test(A) && (j = "ruins"));
  const W = O.weather === "glitch" ? "dust" : O.weather || "";
  return {
    indoor: X,
    atmo: $ || "auto",
    biome: j || "auto",
    weather: W || "auto",
    propStyle: P
  };
}
function an(s) {
  const l = String(s ?? "").trim();
  if (!l) return { time: "", loc: "", weatherHint: "", raw: "" };
  const h = l.split(/[|｜]/).map((m) => m.trim()).filter(Boolean);
  return { time: h[0] || "", loc: h[1] || "", weatherHint: h[2] || "", raw: l };
}
const sn = /\s*[（(]\s*(?:友方|敌方|我方|中立|同伴|队友|主角方|敌军|敌人|怪物|首领|npc|ally|allies|foe|enemy|neutral|companion|player|boss)\s*[）)]\s*$/i;
function Ct(s) {
  return String(s ?? "").replace(sn, "").trim();
}
function rn(s, l = "canonical") {
  const h = String(s ?? "").trim().toLowerCase();
  let m = "arcane";
  return h === "scifi" || h === "sci-fi" || h === "cyber" ? m = "scifi" : h === "realistic" || h === "grounded" || h === "low_magic" ? m = "grounded" : h === "mythic" || h === "legendary" ? m = "mythic" : (h === "fantasy" || h === "arcane" || h === "magic") && (m = "arcane"), l === "pack" ? m === "grounded" || m === "scifi" ? "realistic" : "fantasy" : l === "character" ? m === "grounded" || m === "scifi" ? "grounded" : "arcane" : m;
}
function Ri(s, l) {
  const h = je(s) ? s : {}, m = (l == null ? void 0 : l.meta) ?? {}, O = String(h.target || m.name || "未知角色").trim(), A = String(h.coreName || O.split(/[·•(（]/)[0] || O), X = Ct(A) || O, $ = String(h.camp || m.camp || "").trim(), P = String(h.role || m.role || "").trim(), j = String(h.panel || "").trim(), W = Array.isArray(h.keywords) ? h.keywords.map((Q) => String(Q ?? "").trim()).filter(Boolean) : [], q = [];
  if (Array.isArray(h.details)) {
    for (const Q of h.details)
      if (je(Q)) {
        const F = String(Q.k ?? "").trim(), V = String(Q.v ?? "").trim();
        F && q.push({ k: F, v: V });
      }
  }
  const B = !!(m.isEnemy || /敌|反派|首领|魔王|仇敌|威胁/.test(`${$} ${P}`)), J = `${O} ${$} ${P} ${j} ${W.join(" ")} ${q.map((Q) => Q.v).join(" ")}`;
  let t = "heroic";
  return /首领|BOSS|魔王|领主|霸主|统帅/i.test(J) ? t = "boss" : /暗影|刺客|盗贼|黑市|谍报|潜行|幽影/.test(J) ? t = "shadow" : /赛博|义体|机甲|收容|Site-|科技|黑客/i.test(J) ? t = "cyber" : /诡秘|邪神|巫妖|亡灵|诅咒|秘教|深渊|占卜/.test(J) ? t = "occult" : /侦探|警长|佣兵|酒馆|荒野|灰衣|冷峻/.test(J) && (t = "noir"), { target: O, coreName: X, camp: $, role: P, panel: j, keywords: W, details: q, isEnemy: B, variant: t };
}
const cn = /\([^)]*[+*][^)]*\)[+*?{]|[+*]{2,}|(?:\.\*){3,}|\{\s*\d{3,}/;
function fn(s) {
  const l = String(s ?? "").trim().slice(0, 160);
  if (!l) return /(?!)/;
  if (!cn.test(l))
    try {
      return new RegExp(l, "i");
    } catch {
    }
  const h = l.split("|").map((m) => m.trim()).filter(Boolean).slice(0, 24).map((m) => m.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return h.length ? new RegExp(h.join("|"), "i") : /(?!)/;
}
const hn = "legacy-stat-zh";
function Hi(s) {
  return Math.max(0, Math.min(100, Math.round(s)));
}
function dn(s, l) {
  if (l == null) return null;
  const h = String(l), m = h.split(/[|｜]/).map((J) => J.trim()).filter(Boolean), O = /敌方|敌对/.test(h) ? "enemy" : /友方|盟友|同伴/.test(h) ? "ally" : "neutral", A = m[0] || "", X = m.find((J) => /HP|AC|DC/i.test(J)) || "", $ = X.match(/(?:MaxHP|HP|生命值?)\s*[:：=]?\s*(\d+)/i), P = X.match(/(?:AC|护甲|防御)\s*[:：=]?\s*(\d+)/i), j = X.match(/(?:DC|难度|威压)\s*[:：=]?\s*(\d+)/i), W = $ ? ue($[1], 0) : void 0, q = [];
  P && q.push({ id: "ac", label: "AC", value: ue(P[1], 0) }), j && q.push({ id: "dc", label: "DC", value: ue(j[1], 0) });
  const B = m.slice(1, 4);
  return {
    id: s,
    name: s,
    side: O,
    ...A ? { roleTitle: A } : {},
    ...W !== void 0 ? { hp: W } : {},
    ...q.length > 0 ? { metrics: q } : {},
    ...B.length > 0 ? { statuses: B } : {}
  };
}
function ll() {
  return {
    adapterId: hn,
    projectEnvironment: (m) => {
      const O = je(m.环境) ? m.环境 : {}, A = String(O.地点 ?? "").trim(), X = String(O.地点简记 || O.场景简记 || "").trim(), $ = String(O.时间 ?? "").trim(), P = String(O.当前目标 ?? "").trim(), j = String(O.天气 ?? "").trim();
      return {
        location: A,
        ...X ? { locationSummary: X } : {},
        ...$ ? { time: $ } : {},
        ...P ? { currentGoal: P } : {},
        ...j ? { weather: j } : {}
      };
    },
    projectActors: (m) => {
      const O = [];
      if (je(m.主角)) {
        const A = m.主角, X = String(A.姓名 || A.名称 || "").trim(), $ = String(A.职业与等级 || A.职业 || "").trim(), P = String(A.当前武器 ?? "").trim(), j = String(A.当前防具 ?? "").trim(), W = typeof A.生命值 == "number" ? ue(A.生命值, 0) : void 0, q = typeof A.最大生命值 == "number" ? ue(A.最大生命值, 0) : void 0, B = Vt(m.状态Buff);
        (X || $ || P || j || W !== void 0) && O.push({
          id: "hero",
          name: X,
          side: "ally",
          isHero: !0,
          ...$ ? { roleTitle: $ } : {},
          ...P ? { weaponText: P } : {},
          ...j ? { armorText: j } : {},
          ...W !== void 0 ? { hp: W } : {},
          ...q !== void 0 ? { maxHp: q } : {},
          ...B.debuffs.length > 0 ? { debuffs: B.debuffs.map((J) => J.name) } : {}
        });
      }
      if (je(m.角色))
        for (const [A, X] of Object.entries(m.角色)) {
          const $ = dn(A, X);
          $ && O.push($);
        }
      return O;
    },
    detectVignetteSignal: (m, O, A) => {
      if (A != null && A.isBaselineLost || !je(m) || !je(O))
        return null;
      const X = je(m.主角) ? m.主角 : {}, $ = je(O.主角) ? O.主角 : {};
      for (const [c, i] of Object.entries(X)) {
        if (!/底线/.test(c)) continue;
        const e = String(i ?? "").match(/(-?\d+)\s*\/\s*(\d+)/), f = String($[c] ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
        if (!e) continue;
        const o = ue(e[1], 0), n = Math.max(1, ue(e[2], 1)), G = f ? ue(f[1], o) : n;
        if (o / n <= 0.3 && G / n > 0.3) {
          const k = c.replace(/[（(]底线[）)]/g, "").trim() || c;
          return {
            kind: "crisis",
            title: k,
            metricLabel: k,
            current: o,
            max: n,
            previous: G,
            pct: Hi(o / n * 100)
          };
        }
      }
      if (typeof X.生命值 == "number" && typeof $.生命值 == "number") {
        const c = Math.max(1, ue(X.最大生命值, 20)), i = ue(X.生命值, c), e = ue($.生命值, i);
        if (i / c <= 0.3 && e / c > 0.3)
          return {
            kind: "crisis",
            title: "生命值",
            metricLabel: "生命值",
            current: i,
            max: c,
            previous: e,
            pct: Hi(i / c * 100)
          };
      }
      if (A != null && A.hasMainTheater) return null;
      const P = typeof X.生命值 == "number" && typeof $.生命值 == "number" ? Math.max(0, ue(X.生命值) - ue($.生命值)) : 0, j = typeof X.魔力值 == "number" && typeof $.魔力值 == "number" ? Math.max(0, ue(X.魔力值) - ue($.魔力值)) : 0, W = Vt(O.状态Buff).debuffs.length, q = Vt(m.状态Buff).debuffs.length, B = Math.max(0, W - q);
      if (P >= 4 || j >= 4 || B > 0) {
        const c = je(m.角色) ? Object.keys(m.角色).slice(0, 3) : [];
        return {
          kind: "rest",
          title: "",
          hpRecovered: P,
          mpRecovered: j,
          clearedDebuffs: B,
          allies: c
        };
      }
      const J = je(m.任务) ? m.任务 : {}, t = je(O.任务) ? O.任务 : {};
      for (const [c, i] of Object.entries(J)) {
        const e = String(i ?? "").trim(), f = t[c] !== void 0 ? String(t[c] ?? "").trim() : null;
        if (f === null)
          return {
            kind: "quest",
            op: "add",
            title: c,
            subtitle: e,
            stamp: "NEW"
          };
        if (f !== e) {
          const o = /完成|达成|结束|已交付/.test(e), n = /失败|放弃|中止/.test(e);
          return {
            kind: "quest",
            op: o ? "done" : n ? "fail" : "update",
            title: c,
            subtitle: e,
            stamp: o ? "DONE" : n ? "FAIL" : "STEP"
          };
        }
      }
      const Q = je(m.环境) ? m.环境 : {}, F = je(O.环境) ? O.环境 : {}, V = String(Q.地点 ?? "").trim(), p = String(F.地点 ?? "").trim();
      if (V && p && V !== p) {
        const c = String(Q.地点简记 || Q.场景简记 || "").trim();
        return {
          kind: "location",
          title: V,
          currentLocation: V,
          previousLocation: p,
          ...c ? { locationSummary: c } : {}
        };
      }
      return null;
    }
  };
}
function Rt(s, l, h, m, O, A, X) {
  if (m < 2 || O < 2 || X <= 0) return;
  const $ = [
    [1, X * 0.28],
    [0.72, X * 0.48],
    [0.44, X * 0.78]
  ];
  s.save();
  for (const [P, j] of $) {
    const W = Math.max(2, Math.round(m * P)), q = Math.max(1, Math.round(O * P));
    s.fillStyle = ft(A, j);
    for (let B = -q; B <= q; B++) {
      const J = B / Math.max(1, q), t = Math.round(W * Math.sqrt(Math.max(0, 1 - J * J)));
      t > 0 && s.fillRect(Math.round(l) - t, Math.round(h) + B, t * 2, 1);
    }
  }
  s.restore();
}
function bi(s, l, h, m, O, A, X = 1) {
  let $ = Math.round(l), P = Math.round(h);
  const j = Math.round(m), W = Math.round(O), q = Math.abs(j - $), B = Math.abs(W - P), J = $ < j ? 1 : -1, t = P < W ? 1 : -1;
  let Q = q - B;
  for (s.fillStyle = A; s.fillRect($, P, X, X), !($ === j && P === W); ) {
    const F = 2 * Q;
    F > -B && (Q -= B, $ += J), F < q && (Q += q, P += t);
  }
}
function un(s, l, h, m, O, A, X = 1) {
  let $ = Math.round(l), P = Math.round(h);
  const j = Math.round(m), W = Math.round(O), q = Math.abs(j - $), B = Math.abs(W - P), J = $ < j ? 1 : -1, t = P < W ? 1 : -1, Q = Math.floor(X / 2);
  let F = q - B;
  for (s.fillStyle = A; s.fillRect($ - Q, P - Q, X, X), !($ === j && P === W); ) {
    const V = 2 * F;
    V > -B && (F -= B, $ += J), V < q && (F += q, P += t);
  }
}
function mn(s, l, h, m, O, A, X, $, P, j = 1) {
  const W = yi($);
  let q = l, B = h;
  const J = m - l, t = O - h, Q = Math.hypot(J, t) || 1, F = -t / Q, V = J / Q;
  for (let p = 1; p <= A; p++) {
    const c = p / A, i = p === A ? 0 : (W() - 0.5) * 2 * X, e = Math.round(l + J * c + F * i), f = Math.round(h + t * c + V * i);
    bi(s, q, B, e, f, P, j), q = e, B = f;
  }
}
function yn(s, l, h, m, O, A = null) {
  const X = Math.round(l), $ = Math.round(h), P = Math.max(1, Math.round(m));
  A && (s.fillStyle = A, s.fillRect(X - P - 1, $ - 1, P * 2 + 3, 3), s.fillRect(X - 1, $ - P - 1, 3, P * 2 + 3)), s.fillStyle = O, s.fillRect(X - P, $, P * 2 + 1, 1), s.fillRect(X, $ - P, 1, P * 2 + 1), P >= 3 && s.fillRect(X - 1, $ - 1, 3, 3);
}
function Mn(s, l, h, m, O, A, X, $ = null) {
  const P = Math.round(l), j = Math.round(h), W = Math.max(1, Math.round(m));
  for (let q = -W; q <= W; q++) {
    const B = W - Math.abs(q);
    s.fillStyle = O.K0, s.fillRect(P - B - 1, j + q, B * 2 + 3, 1), s.fillStyle = $ && Math.abs(q) < W * 0.5 ? $ : q <= 0 ? A : X || A, s.fillRect(P - B, j + q, B * 2 + 1, 1);
  }
}
function Sn(s, l, h, m, O, A, X) {
  const $ = Math.max(2, Math.round(m)), P = $ * $, j = Math.round(l), W = Math.round(h), q = Bt(Math.round(O * 15), 0, 15);
  if (q <= 1) return;
  const B = q * 0.45;
  for (let J = -$; J <= $; J++) {
    const t = W + J, Q = J * J, F = Yt[(t % 4 + 4) % 4];
    if (!F) continue;
    let V = null, p = 0, c = 0;
    const i = () => {
      V && c > 0 && (s.fillStyle = V, s.fillRect(p, t, c, 1)), V = null, c = 0;
    };
    for (let e = -$; e <= $; e++) {
      let f = null;
      if (e * e + Q <= P) {
        const o = F[((j + e) % 4 + 4) % 4] ?? 16;
        o < q && (f = J < 0 && o < B ? A : X);
      }
      f === V ? f && c++ : (i(), f && (V = f, p = j + e, c = 1));
    }
    i();
  }
}
function gn(s, l, h, m, O, A, X, $) {
  if (A <= 0 || A >= 1) return;
  const P = el(A), j = 1 - A, W = Math.max(4, Math.round(m * (0.25 + 0.75 * P))), q = Math.max(2, Math.round(O * (0.25 + 0.75 * P))), B = Math.round(l), J = Math.round(h), t = Math.max(20, Math.round((W + q) * 2.2)), Q = Math.round(j * 16);
  for (let F = 0; F < t; F++) {
    const V = F / t * Math.PI * 2, p = Math.round(B + Math.cos(V) * W), c = Math.round(J + Math.sin(V) * q), i = Yt[(c % 4 + 4) % 4];
    if (i && (i[(p % 4 + 4) % 4] ?? 0) >= Q) continue;
    const e = Math.sin(V) > 0;
    s.fillStyle = X.K0, s.fillRect(p, c + 1, 2, 1), s.fillStyle = e && A < 0.55 ? X.K3 : e ? $.hi : $.mid, s.fillRect(p, c, e ? 2 : 1, 1);
  }
}
function Rn(s, l, h, m, O, A, X = 1) {
  const $ = Bi[l] || Bi.relic;
  if (!$) return;
  const P = {
    K: O.K0,
    W: O.K3,
    G: O.K2,
    A: A.mid,
    H: A.hi
  }, j = Math.max(1, Math.round(X)), W = Math.round(h), q = Math.round(m);
  for (let B = 0; B < $.length; B++) {
    const J = $[B];
    if (J)
      for (let t = 0; t < J.length; t++) {
        const Q = J[t], F = Q ? P[Q] : void 0;
        F && (s.fillStyle = F, s.fillRect(W + t * j, q + B * j, j, j));
      }
  }
}
function bn(s, l, h, m, O, A, X = "center", $ = '800 10px "JetBrains Mono","PingFang SC",monospace', P = 2.6, j = null) {
  l && (s.save(), s.font = $, s.textAlign = X, s.textBaseline = "middle", s.lineJoin = "round", s.strokeStyle = A, s.lineWidth = P, j ? (s.strokeText(l, h, m, j), s.fillStyle = O, s.fillText(l, h, m, j)) : (s.strokeText(l, h, m), s.fillStyle = O, s.fillText(l, h, m)), s.restore());
}
function pn(s, l, h, m = null, O = null) {
  if (!l) return;
  s.save(), s.font = '800 8.5px "JetBrains Mono",monospace';
  let A = String(l);
  const X = typeof O == "number" && Number.isFinite(O) && O >= 24, $ = X ? Math.max(12, Math.floor(O - 8)) : null;
  let P = Math.ceil(s.measureText(A).width);
  if ($ !== null && P > $) {
    let W = 1, q = A.length;
    for (; W < q; ) {
      const B = W + q + 1 >> 1;
      s.measureText(`${A.slice(0, B)}…`).width <= $ ? W = B : q = B - 1;
    }
    A = `${A.slice(0, Math.max(1, W))}…`, P = Math.min($, Math.ceil(s.measureText(A).width));
  }
  const j = X && O !== null ? Math.min(Math.floor(O), P + 8) : P + 8;
  s.fillStyle = h.K0, s.fillRect(4, 4, j, 12), s.strokeStyle = m ? m.mid : h.K2, s.lineWidth = 1, s.strokeRect(4.5, 4.5, j - 1, 11), s.fillStyle = m ? m.hi : h.K3, s.textAlign = "left", s.textBaseline = "middle", $ !== null ? s.fillText(A, 8, 10.5, $) : s.fillText(A, 8, 10.5), s.restore();
}
function wn(s, l, h, m, O, A, X) {
  const $ = Gl[l];
  if (!$) return;
  const P = Math.round(h), j = Math.round(m);
  for (let W = 0; W < 5; W++) {
    const q = $[W];
    if (q)
      for (let B = 0; B < 5; B++)
        q[B] === "1" && (s.fillStyle = X, s.fillRect(P + B - 1, j + W, 3, 1), s.fillRect(P + B, j + W - 1, 1, 3));
  }
  for (let W = 0; W < 5; W++) {
    const q = $[W];
    if (q)
      for (let B = 0; B < 5; B++)
        q[B] === "1" && (s.fillStyle = W <= 1 ? O : A, s.fillRect(P + B, j + W, 1, 1));
  }
}
function pi(s, l, h, m, O, A, X, $ = 1, P = "center") {
  var Q, F;
  const j = String(l || "").toUpperCase(), W = Math.max(1, Math.round($)), q = mi(j, W), B = Math.round(P === "left" ? h : P === "right" ? h - q : h - q / 2), J = Math.round(m - 5 * W / 2);
  s.fillStyle = X;
  let t = B;
  for (let V = 0; V < j.length; V++) {
    const p = j[V] ?? "", c = Pi[p];
    if (!c) {
      t += 4 * W;
      continue;
    }
    for (let i = 0; i < 5; i++) {
      const e = c[i];
      if (e) {
        for (let f = 0; f < e.length; f++)
          if (e[f] === "1") {
            const o = t + f * W, n = J + i * W;
            s.fillRect(o - 1, n, W + 2, W), s.fillRect(o, n - 1, W, W + 2), s.fillRect(o + 1, n + 1, W, W);
          }
      }
    }
    t += ((((Q = c[0]) == null ? void 0 : Q.length) ?? 3) + 1) * W;
  }
  t = B;
  for (let V = 0; V < j.length; V++) {
    const p = j[V] ?? "", c = Pi[p];
    if (!c) {
      t += 4 * W;
      continue;
    }
    for (let i = 0; i < 5; i++) {
      const e = c[i];
      if (e)
        for (let f = 0; f < e.length; f++)
          e[f] === "1" && (s.fillStyle = i <= 1 ? O : A, s.fillRect(t + f * W, J + i * W, W, W));
    }
    t += ((((F = c[0]) == null ? void 0 : F.length) ?? 3) + 1) * W;
  }
}
function _n(s, l, h, m, O, A, X) {
  if (O <= 0) return;
  const $ = Bt(O, 0, 1), P = mi(l, 1) + 10, j = 11, W = Math.round(h - P / 2), q = Math.round(m - j / 2 - (1 - Ci(Math.min(1, $ * 2.5))) * 4);
  s.fillStyle = A.K0, s.fillRect(W - 1, q - 1, P + 2, j + 2), s.fillStyle = A.K1, s.fillRect(W, q, P, j), s.fillStyle = X.mid, s.fillRect(W, q, P, 1), s.fillRect(W, q + j - 1, P, 1), s.fillRect(W, q, 2, j), s.fillRect(W + P - 2, q, 2, j), s.fillStyle = A.K0, s.fillRect(W + 2, q + 1, P - 4, j - 2), pi(s, l, h, q + 5.5, A.K3, X.hi, A.K0, 1, "center");
}
const Kn = 8;
function En(s) {
  const { prefs: l, normalizePaletteId: h, cache: m } = s, { createOffscreen: O, releaseCanvas: A, fillBayer: X, fillBayerBand: $ } = m, P = /* @__PURE__ */ new Map();
  function j() {
    for (const B of P.values()) A(B);
    P.clear();
  }
  function W(B, J, t, Q, F, V, p, c) {
    const e = `${h(c || l.paletteId)}|${t}|${Q}|${F ? "in" : "out"}|${V & 255}|${B}x${J}`, f = P.get(e);
    if (f)
      return P.delete(e), P.set(e, f), f;
    const o = O(B, J);
    if (!o) return null;
    const n = o.getContext("2d", { alpha: !1 });
    if (!n) return null;
    n.imageSmoothingEnabled = !1;
    const G = yi(V ^ 4922777), k = $l(p, t, Q), { atmoKey: y, biomeKey: L, atmo: R, biome: a } = k, S = y === "night" ? 0.46 : y === "war" ? 0.34 : y === "dusk" ? 0.24 : 0.08, d = y === "night" || y === "war" ? R.skyMid : y === "dusk" ? R.skyLow : R.skyGlow, r = R.groundTint || R.skyMid, _ = y === "night" ? 0.48 : y === "war" ? 0.36 : y === "dusk" ? 0.24 : 0.12, b = y === "night" ? 0.26 : y === "war" ? 0.2 : 0.08, K = {
      midDark: ct(a.midDark, d, S),
      midBase: ct(a.midBase, d, S),
      midHi: ct(
        a.midHi,
        y === "day" ? R.skyGlow : d,
        y === "day" ? 0.14 : S * 0.85
      ),
      accent: ct(a.accent, d, b),
      accentHi: ct(a.accentHi, R.skyGlow, y === "night" ? 0.16 : 0.22),
      groundA: ct(a.groundA, r, _),
      groundB: ct(a.groundB, r, _),
      groundLine: ct(a.groundLine, R.vigTint || p.K0, y === "night" ? 0.55 : 0.35),
      groundHi: ct(
        a.groundHi,
        y === "day" ? R.skyGlow : d,
        y === "day" ? 0.22 : _ * 0.7
      )
    }, N = Math.round(J * 0.44), w = p.OUTLINE.ink || p.K0, E = [], g = y === "night" || y === "dusk" || y === "war";
    let u = Math.round(B * 0.74);
    if (F) {
      const M = ct(K.midDark, R.vigTint || w, 0.48), T = ct(K.midBase, R.vigTint || w, 0.36);
      n.fillStyle = M, n.fillRect(0, 0, B, N), $(n, 0, 4, B, N - 4, 2, 12, T, 5), n.fillStyle = w, n.fillRect(0, 0, B, 5), n.fillStyle = K.midBase, n.fillRect(0, 1, B, 3), n.fillStyle = K.midHi, n.fillRect(0, 4, B, 1);
      const Y = Math.max(30, Math.round(B / Math.max(4, Math.round(B / 40))));
      for (let z = Math.round(Y * 0.45); z < B; z += Y) {
        const U = z + (Y >> 1);
        if (U < B - 8) {
          const v = Math.max(10, Math.round(N * 0.56)), I = Math.max(7, N - v - 3);
          n.fillStyle = w, n.fillRect(U - 6, I - 1, 12, v + 2), n.fillStyle = ct(R.skyMid, R.skyGlow, 0.35), n.fillRect(U - 5, I + 1, 10, v - 1), n.fillStyle = R.skyGlow, n.fillRect(U - 4, I + 2, 8, Math.max(2, Math.round(v * 0.35))), n.fillStyle = K.midDark, n.fillRect(U, I, 1, v), n.fillRect(U - 5, I + Math.round(v * 0.48), 10, 1);
          const H = Math.min(N - 6, I + v - 3);
          Rt(n, U, H, 10, 7, R.light, 0.24), n.fillStyle = w, n.fillRect(U - 1, H + 2, 3, 4), n.fillStyle = R.light, n.fillRect(U - 2, H - 1, 5, 3), n.fillStyle = R.lightCore, n.fillRect(U - 1, H - 2, 3, 2), E.push({ x: U, rx: 15, ry: 6, alpha: 0.22 });
        }
        n.fillStyle = w, n.fillRect(z - 5, 4, 10, N - 4), n.fillStyle = K.midDark, n.fillRect(z - 4, 5, 8, N - 5), n.fillStyle = K.midBase, n.fillRect(z - 3, 5, 5, N - 5), n.fillStyle = K.midHi, n.fillRect(z - 3, 5, 2, N - 5), n.fillStyle = K.midHi, n.fillRect(z - 5, 6, 10, 2), n.fillStyle = K.midBase, n.fillRect(z - 5, N - 4, 10, 3);
      }
    } else {
      const M = Math.max(4, Math.round(N * 0.36)), T = Math.max(4, Math.round(N * 0.72));
      if (n.fillStyle = R.skyTop, n.fillRect(0, 0, B, N), $(
        n,
        0,
        Math.max(0, M - 4),
        B,
        Math.max(6, T - M + 6),
        2,
        15,
        R.skyMid,
        6
      ), n.fillStyle = R.skyMid, n.fillRect(0, T, B, Math.max(1, N - T)), $(
        n,
        0,
        Math.max(2, T - 5),
        B,
        Math.max(6, N - T + 5),
        2,
        15,
        R.skyLow,
        6
      ), $(
        n,
        0,
        Math.max(4, N - Math.round(N * 0.34)),
        B,
        Math.max(4, Math.round(N * 0.34)),
        1,
        10,
        R.skyGlow,
        5
      ), y === "night") {
        const H = Math.max(14, Math.round(B * 0.09));
        for (let C = 0; C < H; C++) {
          const ee = (C * 41 + V % 53 * 3) % B, x = 2 + (C * 17 + V % 19 * 5) % Math.max(4, N - 10);
          n.fillStyle = C % 5 === 0 ? R.lightCore : C % 2 === 0 ? R.farRim : R.cloudHi, n.fillRect(ee, x, 1, 1);
        }
        u = Math.round(B * (0.74 + (V % 11 - 5) * 0.015));
        const Z = Math.max(6, Math.round(N * 0.28));
        Rt(n, u, Z, 12, 9, R.farRim, 0.22), n.fillStyle = R.lightCore, n.fillRect(u - 2, Z - 3, 5, 6), n.fillRect(u - 3, Z - 2, 7, 4), n.fillStyle = R.skyTop, n.fillRect(u, Z - 3, 4, 5), n.fillRect(u + 1, Z - 2, 3, 3);
      } else if (y === "day" || y === "dusk") {
        const H = Math.max(3, Math.round(B / 68));
        for (let Z = 0; Z < H; Z++) {
          const C = Math.round((Z + 0.35 + G() * 0.3) / H * B), ee = Math.max(4, Math.round(N * (0.2 + G() * 0.34))), x = 16 + Math.floor(G() * 16), te = 4 + Math.floor(G() * 3);
          n.fillStyle = R.cloudLo, n.fillRect(C - (x >> 1), ee + 1, x, te), n.fillStyle = R.cloudHi, n.fillRect(C - (x >> 1) + 2, ee, x - 4, Math.max(2, te - 1)), n.fillRect(C - (x >> 2), ee - 2, Math.max(6, x >> 1), 3);
        }
        if (y === "dusk") {
          const Z = Math.round(B * 0.72), C = Math.max(8, N - 8);
          Rt(n, Z, C, 18, 9, R.skyGlow, 0.26), n.fillStyle = R.lightCore, n.fillRect(Z - 4, C - 3, 8, 5);
        }
      } else if (y === "war")
        for (let H = 0; H < 4; H++) {
          const Z = Math.round((H + 0.25) / 4 * B + (G() - 0.5) * 14), C = Math.max(5, Math.round(N * (0.24 + G() * 0.34))), ee = 20 + Math.floor(G() * 14);
          Rt(n, Z, C + 3, ee >> 1, 5, R.cloudLo, 0.42), Rt(n, Z + 2, C + 5, (ee >> 1) - 3, 3, R.cloudHi, 0.25);
        }
      const Y = V % 17 * 0.37, z = V % 23 * 0.29, U = Math.max(7, Math.round(N * 0.48)), v = Math.max(5, Math.round(N * 0.32));
      for (let H = 0; H < B; H++) {
        const Z = H / Math.max(1, B), C = Math.sin(Z * 6.2 + Y) * 0.45 + Math.sin(Z * 14.5 + Y * 1.7) * 0.32 + Math.cos(Z * 23 + z) * 0.16, ee = Math.max(3, Math.round((0.48 + C * 0.42) * U)), x = N - ee;
        n.fillStyle = R.far1, n.fillRect(H, x, 1, ee), (H & 1) === 0 && ee > 5 && (n.fillStyle = R.farRim, n.fillRect(H, x, 1, 1));
        const te = Math.sin(Z * 8.4 + z + 1.2) * 0.45 + Math.cos(Z * 19 + Y) * 0.35, ne = Math.max(2, Math.round((0.44 + te * 0.44) * v)), fe = N - ne;
        n.fillStyle = R.far2, n.fillRect(H, fe, 1, ne);
      }
      n.fillStyle = ft(R.haze, 0.14), n.fillRect(0, Math.max(0, N - 8), B, 8), n.fillStyle = ft(R.haze, 0.2), n.fillRect(0, Math.max(0, N - 4), B, 4);
      const I = L === "forest" ? Math.max(9, Math.min(16, Math.round(B / 18))) : Math.max(5, Math.min(10, Math.round(B / 28)));
      if (L === "forest")
        for (let H = 0; H < B; H += 4) {
          const Z = 4 + (H * 7 + V) % 5;
          n.fillStyle = K.midDark, n.fillRect(H, N - Z, 5, Z), n.fillStyle = K.midBase, n.fillRect(H, N - Z, 3, Math.max(2, Z - 2));
        }
      for (let H = 0; H < I; H++) {
        const Z = Math.round(
          (H + 0.5) / I * B + (G() - 0.5) * (L === "forest" ? 7 : 10)
        ), C = Math.max(
          10,
          Math.round(N * (L === "forest" ? 0.44 + G() * 0.38 : 0.34 + G() * 0.4))
        );
        if (L === "town") {
          const ee = 13 + Math.floor(G() * 8), x = Z - (ee >> 1), te = N - C;
          n.fillStyle = K.midDark, n.fillRect(x - 1, te, ee + 2, C), n.fillStyle = K.midBase, n.fillRect(x, te, ee, C), n.fillStyle = K.midHi, n.fillRect(x, te, Math.max(2, Math.round(ee * 0.35)), C), n.fillStyle = K.midDark, n.fillRect(x, te + Math.round(C * 0.48), ee, 1), n.fillRect(x + (ee >> 1), te, 1, C);
          const ne = Math.min(7, Math.max(4, Math.round(ee * 0.38)));
          for (let fe = 0; fe < ne; fe++) {
            const oe = Math.max(2, ee + 2 - fe * 2);
            n.fillStyle = fe < ne - 1 ? K.accent : K.accentHi, n.fillRect(Z - (oe >> 1), te - fe, oe, 1), oe > 4 && (n.fillStyle = K.accentHi, n.fillRect(Z - (oe >> 1), te - fe, Math.max(2, oe >> 2), 1));
          }
          for (let fe = te + 3; fe < N - 3; fe += 5)
            for (const oe of [-3, 2]) {
              const ce = Z + oe;
              if (ce <= x || ce + 2 >= x + ee) continue;
              const Se = g && (H + fe & 1) === 0;
              n.fillStyle = K.midDark, n.fillRect(ce - 1, fe - 1, 4, 4), n.fillStyle = Se ? R.light : R.far2, n.fillRect(ce, fe, 2, 2), Se && (n.fillStyle = R.lightCore, n.fillRect(ce, fe, 1, 1));
            }
          if (H % 2 === 0) {
            const fe = x + ee + 2;
            fe < B - 4 && (n.fillStyle = w, n.fillRect(fe, N - 10, 1, 10), n.fillStyle = K.midHi, n.fillRect(fe, N - 10, 2, 1), g ? (Rt(n, fe + 1, N - 8, 9, 6, R.light, 0.25), n.fillStyle = R.light, n.fillRect(fe, N - 9, 2, 2), n.fillStyle = R.lightCore, n.fillRect(fe, N - 9, 1, 1), E.push({ x: fe + 1, rx: 14, ry: 6, alpha: 0.22 })) : (n.fillStyle = R.light, n.fillRect(fe, N - 9, 2, 2)));
          }
        } else if (L === "forest") {
          const ee = Math.max(5, Math.round(C * 0.28)), x = C > 20 ? 5 : 4;
          n.fillStyle = K.accent, n.fillRect(Z - 1, N - ee, 3, ee), n.fillStyle = K.accentHi, n.fillRect(Z - 1, N - ee, 1, ee);
          for (let te = 0; te < x; te++) {
            const ne = Math.max(4, Math.round(18 - te * 3.1) + H % 2 * 2), fe = N - ee - te * 4, oe = Z - (ne >> 1);
            n.fillStyle = K.midDark, n.fillRect(oe, fe - 3, ne, 4), n.fillStyle = K.midBase, n.fillRect(oe + 1, fe - 4, Math.max(2, ne - 2), 3), n.fillStyle = K.midHi, n.fillRect(oe + 1, fe - 4, Math.max(2, Math.round(ne * 0.44)), 2);
          }
          if (g && (H === 2 || H === I - 3)) {
            const te = Z + 4;
            te > 10 && te < B - 10 && (Rt(n, te, N - 3, 13, 8, R.light, 0.28), n.fillStyle = K.accent, n.fillRect(te - 2, N - 1, 5, 2), n.fillStyle = R.light, n.fillRect(te - 2, N - 4, 4, 3), n.fillStyle = R.lightCore, n.fillRect(te - 1, N - 5, 2, 3), E.push({ x: te, rx: 18, ry: 7, alpha: 0.26 }));
          }
        } else if (L === "mountain") {
          const ee = 10 + Math.floor(G() * 8);
          for (let x = 0; x < C; x++) {
            const te = x / Math.max(1, C), ne = Math.max(2, Math.round(te * ee * 2)), fe = Z - (ne >> 1);
            n.fillStyle = K.midDark, n.fillRect(fe, N - C + x, ne, 1);
            const oe = Math.max(1, Math.round(ne * 0.48));
            n.fillStyle = te < 0.38 ? K.accentHi : K.midBase, n.fillRect(fe, N - C + x, oe, 1), te < 0.32 && ne > 3 && (n.fillStyle = K.accent, n.fillRect(fe + oe, N - C + x, Math.max(1, Math.round(ne * 0.22)), 1));
          }
          H % 2 === 1 && (n.fillStyle = K.midDark, n.fillRect(Z - 5, N - 4, 1, 4), n.fillRect(Z + 4, N - 4, 1, 4), n.fillStyle = K.midHi, n.fillRect(Z - 6, N - 3, 12, 1)), g && H === Math.floor(I / 2) && (Rt(n, Z, N - 3, 11, 7, R.light, 0.24), n.fillStyle = R.light, n.fillRect(Z - 1, N - 3, 3, 2), n.fillStyle = R.lightCore, n.fillRect(Z, N - 4, 1, 2), E.push({ x: Z, rx: 15, ry: 6, alpha: 0.22 }));
        } else if (L === "castle") {
          const ee = 16 + H % 2 * 4, x = Z - (ee >> 1), te = N - C;
          n.fillStyle = K.midDark, n.fillRect(x - 1, te, ee + 2, C), n.fillStyle = K.midBase, n.fillRect(x, te, ee, C), n.fillStyle = K.midHi, n.fillRect(x, te, 3, C), n.fillRect(x, te, ee, 1), n.fillStyle = K.midDark;
          for (let ne = te + 4; ne < N - 1; ne += 4) n.fillRect(x, ne, ee, 1);
          for (let ne = x; ne < x + ee - 2; ne += 5)
            n.fillStyle = K.midBase, n.fillRect(ne, te - 3, 3, 3), n.fillStyle = K.midHi, n.fillRect(ne, te - 3, 3, 1);
          if (H % 2 === 0)
            n.fillStyle = K.accent, n.fillRect(Z - 2, te + 3, 5, Math.min(9, C - 4)), n.fillStyle = K.accentHi, n.fillRect(Z - 1, te + 3, 2, Math.min(7, C - 6));
          else {
            const ne = te - 3;
            n.fillStyle = w, n.fillRect(Z - 2, ne, 5, 3), Rt(n, Z, ne - 2, 11, 7, R.light, g ? 0.28 : 0.14), n.fillStyle = R.light, n.fillRect(Z - 1, ne - 2, 3, 2), n.fillStyle = R.lightCore, n.fillRect(Z, ne - 3, 1, 2), E.push({ x: Z, rx: 16, ry: 6, alpha: g ? 0.24 : 0.1 });
          }
        } else {
          const ee = 7 + H % 3 * 2, x = Z - (ee >> 1), te = N - C;
          n.fillStyle = K.midDark, n.fillRect(x - 1, te, ee + 2, C), n.fillStyle = K.midBase, n.fillRect(x, te, ee, C), n.fillStyle = K.midHi, n.fillRect(x, te, 2, C), n.fillStyle = R.skyLow, n.fillRect(x + ee - 2, te, 3, 2), n.fillStyle = K.accent, n.fillRect(x, te + 1, ee - 1, 2), n.fillRect(x + 1, te + 3, 2, Math.min(7, C - 4)), n.fillStyle = K.accentHi, n.fillRect(x, te + 1, Math.max(2, ee - 3), 1), n.fillStyle = K.midHi, n.fillRect(x - 1, N - 2, ee + 2, 2), g && H % 3 === 1 && (Rt(n, Z, N - 4, 10, 6, R.light, 0.24), n.fillStyle = R.light, n.fillRect(Z - 1, N - 4, 2, 2), n.fillStyle = R.lightCore, n.fillRect(Z, N - 4, 1, 1), E.push({ x: Z, rx: 14, ry: 5, alpha: 0.2 }));
        }
      }
    }
    const D = J - N;
    if (n.fillStyle = K.groundA, n.fillRect(0, N, B, D), $(
      n,
      0,
      N + Math.round(D * 0.48),
      B,
      Math.max(4, Math.round(D * 0.52)),
      2,
      10,
      K.groundB,
      5
    ), L === "forest" && !F) {
      const M = Math.round(B * 0.42), T = Math.round(B * 0.72), Y = ct(K.groundB, K.accent, 0.22), z = ct(K.groundA, K.groundLine, 0.35);
      for (let U = 1; U < D - 2; U++) {
        const v = U / Math.max(1, D), I = Math.round(tl(M, T, v) * 0.5), H = Math.round(Math.sin(v * 2.8 + (V & 7)) * 3), Z = Math.round(B * 0.5 + H - I);
        if (n.fillStyle = z, n.fillRect(Z - 1, N + U, I * 2 + 2, 1), n.fillStyle = Y, n.fillRect(Z, N + U, I * 2, 1), U % 4 === 0) {
          n.fillStyle = K.groundHi;
          const C = Math.max(2, Z - 8 - U % 7), ee = Math.min(B - 6, Z + I * 2 + 3 + U % 6);
          n.fillRect(C, N + U, 3, 1), n.fillRect(C + 1, N + U - 1, 1, 1), n.fillRect(ee, N + U, 3, 1), n.fillRect(ee + 1, N + U - 1, 1, 1);
        }
        if (U % 6 === 2) {
          n.fillStyle = K.groundLine;
          const C = Math.round(Z + (U * 19 + V) % Math.max(8, I * 2 - 4));
          n.fillRect(C, N + U, 2, 1);
        }
      }
    } else if (L === "mountain" && !F)
      for (let M = 0, T = N + 4; T < J - 3; M++, T += 4 + M * 2) {
        n.fillStyle = K.groundLine, n.fillRect(0, T, B, 1);
        for (let Y = (M * 13 + V % 11) % 24; Y < B; Y += 26)
          n.fillStyle = ft(K.groundHi, 0.36), n.fillRect(Y, T + 1, 11, Math.min(2, J - T - 3)), n.fillStyle = ft(K.groundHi, 0.52), n.fillRect(Y + 2, T + 1, 6, 1);
      }
    else {
      let M = 4, T = 0;
      for (let Y = N + 4; Y < J - 3; Y += M) {
        const z = Math.min(11, M + (T < 3 ? 2 : 1));
        n.fillStyle = K.groundLine, n.fillRect(0, Y, B, 1), Y + 1 < J - 3 && (n.fillStyle = ft(K.groundHi, 0.24), n.fillRect(0, Y + 1, B, 1));
        const U = 14 + T * 5, v = T & 1 ? U >> 1 : 0, I = Math.min(z - 1, J - 3 - Y);
        for (let H = v; H < B; H += U)
          n.fillStyle = K.groundLine, n.fillRect(H, Y + 1, 1, Math.max(1, I)), (H + T * 7 + V) % 5 === 0 && I > 1 && (n.fillStyle = ft(K.groundHi, 0.16), n.fillRect(H + 2, Y + 1, Math.min(U - 3, B - H - 2), Math.max(1, I - 1)));
        M = z, T++;
      }
    }
    n.fillStyle = ft(R.haze, 0.22), n.fillRect(0, N, B, 2), n.fillStyle = ft(R.haze, 0.11), n.fillRect(0, N + 2, B, 3);
    for (const M of E)
      Rt(n, M.x, N + 5, M.rx, M.ry, R.light, M.alpha), Rt(
        n,
        M.x,
        N + 4,
        Math.max(4, Math.round(M.rx * 0.45)),
        Math.max(2, Math.round(M.ry * 0.45)),
        R.lightCore,
        M.alpha * 0.85
      );
    if (!F && R.beam) {
      n.save();
      const M = y === "night" ? R.farRim : y === "war" ? R.light : R.skyGlow, T = y === "day" || y === "dusk" ? 0.11 : 0.08, Y = y === "night" ? [{ x: u - 6, w: Math.max(12, Math.round(B * 0.09)) }] : y === "day" ? [
        { x: Math.round(B * 0.26), w: Math.max(11, Math.round(B * 0.085)) },
        { x: Math.round(B * 0.64), w: Math.max(12, Math.round(B * 0.095)) }
      ] : [{ x: Math.round(B * 0.62), w: Math.max(12, Math.round(B * 0.1)) }];
      for (const z of Y) {
        const U = n.createLinearGradient(0, 0, 0, J - 4);
        U.addColorStop(0, ft(M, T * 0.65)), U.addColorStop(0.45, ft(M, T)), U.addColorStop(1, ft(M, 0));
        const v = Math.round(J * 0.34);
        n.fillStyle = U, n.beginPath(), n.moveTo(z.x - 3, 0), n.lineTo(z.x + z.w + 3, 0), n.lineTo(z.x + z.w + 3 - v, J - 4), n.lineTo(z.x - 3 - v, J - 4), n.closePath(), n.fill();
        const I = n.createLinearGradient(0, 0, 0, J - 6);
        I.addColorStop(0, ft(M, T * 0.55)), I.addColorStop(0.4, ft(M, T * 0.75)), I.addColorStop(1, ft(M, 0)), n.fillStyle = I, n.beginPath(), n.moveTo(z.x + 2, 0), n.lineTo(z.x + z.w - 2, 0), n.lineTo(z.x + z.w - 2 - v, J - 6), n.lineTo(z.x + 2 - v, J - 6), n.closePath(), n.fill();
      }
      n.restore();
    }
    if (n.fillStyle = K.groundLine, n.fillRect(0, J - 3, B, 3), n.fillStyle = ct(K.groundHi, K.groundA, 0.5), n.fillRect(0, J - 3, B, 1), P.size >= Kn) {
      const M = P.keys().next().value;
      M !== void 0 && (A(P.get(M)), P.delete(M));
    }
    return P.set(e, o), o;
  }
  function q(B, J, t, Q, F, V, p, c) {
    if (l.perfTier === "eco" || c === "eco") return;
    const i = Hl.octopath_hd2d, e = p.ELEM_RAMPS || (i == null ? void 0 : i.ELEM_RAMPS);
    if (e)
      if (Q === "rain")
        for (let f = 0; f < 16; f++) {
          const o = ((f * 23 + V % 37 - Math.floor(F * 48)) % (J + 12) + (J + 12)) % (J + 12) - 6, n = (f * 11 + Math.floor(F * 92)) % Math.max(1, t - 6);
          bi(B, o, n, o - 3, n + 5, f % 3 === 0 ? e.ice.hi : e.ice.mid, 1);
        }
      else if (Q === "snow")
        for (let f = 0; f < 16; f++) {
          const o = Math.round((f * 29 + V % 31 + Math.sin(F * 3 + f) * 5) % J), n = Math.round((f * 9 + F * 14) % Math.max(1, t - 4));
          B.fillStyle = f % 3 === 0 ? e.ice.core : e.ice.hi, B.fillRect(o < 0 ? o + J : o, n, 1, 1);
        }
      else if (Q === "embers")
        for (let f = 0; f < 14; f++) {
          const o = Math.round((f * 31 + V % 29 + Math.sin(F * 3.8 + f) * 5) % J), n = Math.round(t - 3 - (f * 11 + F * 20) % Math.max(1, t - 4)), G = o < 0 ? o + J : o;
          B.fillStyle = f % 3 === 0 ? e.fire.core : f % 2 === 0 ? e.fire.hi : e.fire.mid, B.fillRect(G, n, 1, 1);
        }
      else if (Q === "fog")
        X(B, 0, Math.round(t * 0.42) - 4, J, 10, 3, p.K2), X(B, 0, t - 16, J, 13, 3, p.K2);
      else
        for (let f = 0; f < 10; f++) {
          const o = Math.round(
            (f * 37 + V % 19 + Math.sin(F * 1.4 + f) * 4 + F * 5) % J
          ), n = Math.round(t - 5 - (f * 13 + F * 7) % Math.max(8, t - 8));
          B.fillStyle = f % 3 === 0 ? e.holy.hi : p.K3, B.fillRect(o < 0 ? o + J : o, n, 1, 1);
        }
  }
  return {
    getBakedBg: W,
    drawWeather: q,
    clearBackdropCache: j
  };
}
function kn(s) {
  const l = /* @__PURE__ */ new Map();
  let h = /* @__PURE__ */ new WeakMap();
  const m = /* @__PURE__ */ new Map();
  let O = null, A = null;
  function X(V, p) {
    if (!s) return null;
    const c = s.createElement("canvas");
    return c.width = Math.max(1, Math.round(V)), c.height = Math.max(1, Math.round(p)), c;
  }
  function $(V) {
    if (V)
      try {
        V.width = 0, V.height = 0;
      } catch {
      }
  }
  function P() {
    for (const V of l.values()) $(V);
    l.clear(), h = /* @__PURE__ */ new WeakMap(), $(O), $(A), O = null, A = null;
  }
  function j() {
    m.clear();
  }
  function W(V, p, c) {
    let i = h.get(V);
    if (i != null && i.has(p))
      return i.get(p) ?? null;
    let e = l.get(p) ?? null;
    if (!e) {
      if (l.size > 180 && P(), e = c(), !e) return null;
      l.set(p, e);
    }
    i || (i = /* @__PURE__ */ new Map(), h.set(V, i));
    const f = V.createPattern(e, "repeat");
    return f && i.set(p, f), f;
  }
  function q(V, p, c, i, e, f, o) {
    const n = Math.round(i), G = Math.round(e);
    if (n <= 0 || G <= 0 || f <= 0) return;
    if (f >= 16) {
      V.fillStyle = o, V.fillRect(Math.round(p), Math.round(c), n, G);
      return;
    }
    const k = Bt(Math.round(f), 1, 15), y = W(V, `b|${k}|${o}`, () => {
      const L = X(4, 4);
      if (!L) return null;
      const R = L.getContext("2d");
      if (!R) return null;
      R.fillStyle = o;
      for (let a = 0; a < 4; a++) {
        const S = Yt[a];
        if (S)
          for (let d = 0; d < 4; d++)
            (S[d] ?? 16) < k && R.fillRect(d, a, 1, 1);
      }
      return L;
    });
    y && (V.fillStyle = y, V.fillRect(Math.round(p), Math.round(c), n, G));
  }
  function B(V, p, c, i, e, f, o, n, G = 5) {
    const k = Math.round(p), y = Math.round(c), L = Math.round(i), R = Math.round(e);
    if (L <= 0 || R <= 0) return;
    const a = Math.max(2, G);
    for (let S = 0; S < a; S++) {
      const d = Math.round(f + (o - f) * (S / (a - 1)));
      if (d <= 0) continue;
      const r = y + Math.floor(S * R / a), _ = y + Math.floor((S + 1) * R / a);
      q(V, k, r, L, Math.max(1, _ - r), d, n);
    }
  }
  function J(V, p, c, i, e, f, o, n = !1) {
    const G = Math.round(i), k = Math.round(e);
    if (G <= 0 || k <= 0) return;
    const y = Bt(Math.round(f), 2, 8), L = W(V, `h|${y}|${n ? 1 : 0}|${o}`, () => {
      const R = X(y, y);
      if (!R) return null;
      const a = R.getContext("2d");
      if (!a) return null;
      a.fillStyle = o;
      for (let S = 0; S < y; S++)
        a.fillRect(n ? S : y - 1 - S, S, 1, 1);
      return R;
    });
    L && (V.fillStyle = L, V.fillRect(Math.round(p), Math.round(c), G, k));
  }
  function t(V, p) {
    const c = `${V}x${p}`;
    let i = m.get(c);
    return i ? i.fill(0) : (i = new Uint8Array(V * p), m.set(c, i)), i;
  }
  function Q(V, p, c, i, e, f, o, n, G, k = {}) {
    const y = Math.round(e), L = Math.round(f), R = typeof k.ditherLv == "number" ? k.ditherLv : 16, a = !!k.hitFlash, S = k.outline !== !1, d = k.outlineHex || G.OUTLINE.ink || G.K0;
    if (S && R >= 16 && !a) {
      V.fillStyle = d;
      for (let r = 0; r < i; r++) {
        const _ = r * c;
        let b = -1, K = 0;
        for (let N = 0; N < c; N++) {
          const w = o ? c - 1 - N : N;
          let E = !1;
          p[_ + w] === 0 && (E = r > 0 && (p[_ - c + w] ?? 0) > 0 || r + 1 < i && (p[_ + c + w] ?? 0) > 0 || w > 0 && (p[_ + w - 1] ?? 0) > 0 || w + 1 < c && (p[_ + w + 1] ?? 0) > 0), E ? (K === 0 && (b = N), K++) : K > 0 && (V.fillRect(y + b, L + r, K, 1), K = 0);
        }
        K > 0 && V.fillRect(y + b, L + r, K, 1);
      }
    }
    for (let r = 0; r < i; r++) {
      const _ = L + r, b = r * c, K = R < 16 ? Yt[(_ % 4 + 4) % 4] : null;
      let N = null, w = 0, E = 0;
      const g = () => {
        N && E > 0 && (V.fillStyle = N, V.fillRect(y + w, _, E, 1)), N = null, E = 0;
      };
      for (let u = 0; u < c; u++) {
        const D = o ? c - 1 - u : u, M = p[b + D] ?? 0;
        let T = null;
        if (M !== 0)
          if (R < 16 && K) {
            if ((K[((y + u) % 4 + 4) % 4] ?? 16) < R) {
              const Y = n[M] || G.K2;
              T = R > 7 ? Y : ct(Y, G.K1, 0.48);
            }
          } else
            T = a ? k.flashHex || G.K3 : n[M] || G.K3;
        T === N ? T && E++ : (g(), T && (N = T, w = u, E = 1));
      }
      g();
    }
  }
  function F(V, p, c) {
    const i = V.canvas;
    if (!(i != null && i.width) || !i.height || !s) {
      c(V);
      return;
    }
    const e = i.width, f = i.height;
    if ((!O || O.width !== e || O.height !== f) && ($(O), $(A), O = X(e, f), A = X(e, f)), !O || !A) {
      c(V);
      return;
    }
    const o = O.getContext("2d"), n = A.getContext("2d");
    if (!o || !n) {
      c(V);
      return;
    }
    o.clearRect(0, 0, e, f), o.imageSmoothingEnabled = !1, c(o), n.globalCompositeOperation = "source-over", n.clearRect(0, 0, e, f), n.imageSmoothingEnabled = !1, n.drawImage(O, 0, 0), n.globalCompositeOperation = "source-in", n.fillStyle = p, n.fillRect(0, 0, e, f), n.globalCompositeOperation = "source-over", V.drawImage(A, -1, 0), V.drawImage(A, 1, 0), V.drawImage(A, 0, -1), V.drawImage(A, 0, 1), V.drawImage(O, 0, 0);
  }
  return {
    createOffscreen: X,
    releaseCanvas: $,
    clearPatternCache: P,
    clearGridPool: j,
    fillBayer: q,
    fillBayerBand: B,
    fillHatch: J,
    acquireGrid: t,
    renderGridRLE: Q,
    drawWith1pxRim: F
  };
}
function Dn(s) {
  const { acquireGrid: l, renderGridRLE: h, fillHatch: m } = s.cache;
  function O(P, j, W, q, B, J, t, Q, F = "human") {
    const V = l(20, 20), p = (u, D, M) => {
      const T = Math.round(u), Y = Math.round(D);
      T >= 1 && T <= 18 && Y >= 1 && Y <= 18 && (V[Y * 20 + T] = M);
    }, c = (u, D, M, T, Y) => {
      for (let z = 0; z < T; z++)
        for (let U = 0; U < M; U++) p(u + U, D + z, Y);
    }, i = j || { shoulder: 0, head: 0, glint: 0, prop: 0 }, e = Q || {}, f = t || J.GOLD, o = J.ELEM_RAMPS, n = J.OUTLINE, G = "#251a36", k = e.glintPulse ? "#fffdf5" : f.hi || J.K3, y = (i.shoulder || 0) * 13 + (i.head || 0) * 7 + (i.glint || 0) * 5 + (i.prop || 0) * 3 >>> 0;
    if (F === "slime") {
      const u = e.breath ? 1 : 0, D = y % 3 === 0 ? o.poison : y % 3 === 1 ? o.ice : o.void, M = [
        null,
        D.hi,
        D.mid,
        D.dark,
        D.outline,
        D.core,
        f.mid,
        f.hi,
        G
      ];
      c(3, 14 + u, 14, 4 - u, 3), c(4, 10 + u, 12, 7 - u, 2), c(5, 7 + u, 10, 8 - u, 2), c(7, 5 + u, 6, 3, 1), c(5, 8 + u, 9, 4, 1), c(4, 15 + u, 12, 2 - Math.min(1, u), 3), c(4, 12 + u, 3, 4 - u, 3), c(6, 7 + u, 2, 2, 5), p(8, 6 + u, 5), c(9, 10 + u, 4, 4, 6), c(10, 11 + u, 2, 2, 7), c(13, 10 + u, 1, 2, 8), p(13, 10 + u, 5), c(15, 10 + u, 1, 2, 8), h(P, V, 20, 20, W, q, B, M, J, {
        ditherLv: e.ditherLv,
        hitFlash: e.hitFlash,
        outline: !0,
        outlineHex: D.outline || n.moss
      });
      return;
    }
    if (F === "spirit") {
      const u = e.breath ? -1 : 0, D = y % 3 === 0 ? o.void : y % 3 === 1 ? o.ice : o.holy, M = [null, D.hi, D.mid, D.dark, G, D.core, f.hi, f.mid];
      c(6, 4 + u, 8, 9, 3), c(7, 3 + u, 6, 3, 1), c(6, 5 + u, 8, 6, 2), c(10, 4 + u, 4, 5, 1), c(5, 11 + u, 10, 5, 3), c(7, 11 + u, 7, 4, 2), c(10, 12 + u, 4, 2, 1), c(5, 15, 2, 3, 2), c(9, 15, 2, 4, 1), c(13, 15, 2, 3, 2), c(7, 7 + u, 6, 4, 4), p(8, 8 + u, 5), p(9, 8 + u, 6), p(11, 8 + u, 5), p(12, 8 + u, 6), p(10, 6 + u, 7), h(P, V, 20, 20, W, q, B, M, J, {
        ditherLv: e.ditherLv,
        hitFlash: e.hitFlash,
        outline: !0,
        outlineHex: D.outline || n.ink
      });
      return;
    }
    if (F === "beast") {
      const u = (i.head || 0) % 4, D = (i.shoulder || 0) % 4, M = (i.prop || 0) % 4, T = (i.glint || 0) % 4, Y = ai[y % ai.length] ?? ai[0];
      if (!Y) return;
      const z = [null, Y.hi, Y.mid, Y.dark, G, f.mid, k, "#fff5e4", "#e07a68"];
      if (c(3, 12, 12, 6, 3), c(5, 12, 9, 5, 2), c(4, 6, 10, 8, 2), c(8, 6, 7, 6, 1), c(4, 9, 3, 5, 3), u === 0 ? (c(4, 2, 3, 4, 1), p(5, 3, 8), c(11, 3, 3, 3, 1)) : u === 1 ? (c(3, 1, 2, 5, 5), p(2, 1, 7), c(12, 2, 2, 4, 5), p(12, 2, 7)) : u === 2 ? (c(3, 5, 3, 2, 1), c(12, 5, 3, 2, 1)) : (c(5, 2, 2, 4, 2), c(9, 1, 2, 5, 1), c(13, 2, 2, 4, 2)), D === 0 ? (c(13, 8, 5, 5, 1), c(12, 11, 6, 1, 4), p(14, 12, 7), p(16, 12, 7)) : D === 1 ? (c(13, 7, 5, 4, 2), c(14, 10, 4, 2, 5), p(17, 11, 7)) : D === 2 ? (c(12, 9, 6, 4, 1), c(13, 11, 5, 1, 4), p(15, 10, 6), p(17, 12, 7)) : (c(13, 8, 4, 5, 2), c(16, 9, 2, 3, 5)), M === 0)
        p(3, 8, 1), p(2, 10, 2), p(3, 12, 1);
      else if (M === 1)
        c(2, 7, 3, 6, 3), p(2, 8, 5), p(2, 11, 5);
      else if (M === 2)
        for (let U = 7; U <= 13; U += 2)
          p(3, U, 1), p(4, U, 5);
      else
        c(3, 10, 4, 4, 2);
      c(10, 8, 3, 2, 4), T === 0 ? (p(11, 8, 5), p(12, 8, 6)) : T === 1 ? (p(10, 8, 6), p(12, 8, 6)) : T === 2 ? (c(10, 8, 3, 1, 5), p(12, 8, 6)) : (p(11, 8, 6), p(11, 9, 5)), h(P, V, 20, 20, W, q, B, z, J, {
        ditherLv: e.ditherLv,
        hitFlash: e.hitFlash,
        outline: !0,
        outlineHex: Y.out || n.warm
      });
      return;
    }
    if (F === "mech") {
      const u = (i.shoulder || 0) % 4, D = (i.glint || 0) % 4, M = (i.head || 0) % 4, T = (i.prop || 0) % 4, Y = o.steel, z = [null, Y.hi, Y.mid, Y.dark, G, f.mid, k, Y.core];
      c(3, 12, 14, 6, 3), c(4, 12, 12, 4, 2), c(5, 12, 9, 1, 1), u === 0 ? (c(5, 4, 10, 8, 2), c(8, 4, 7, 6, 1), c(10, 4, 4, 2, 7)) : u === 1 ? (c(4, 5, 12, 7, 2), c(2, 10, 3, 6, 1), c(15, 10, 3, 6, 1), c(7, 5, 7, 2, 7)) : u === 2 ? (c(6, 3, 8, 9, 2), c(4, 8, 12, 4, 1), c(8, 3, 4, 2, 7)) : (c(4, 4, 12, 8, 3), c(6, 4, 9, 6, 2), c(9, 4, 5, 2, 1)), M === 0 ? (c(6, 1, 1, 3, 1), p(6, 1, 6)) : M === 1 ? (c(5, 1, 1, 3, 1), c(14, 1, 1, 3, 1), p(14, 1, 6)) : M === 2 ? (c(8, 1, 4, 3, 2), p(10, 1, 5)) : (c(13, 2, 4, 2, 1), p(16, 2, 6)), c(6, 6, 9, 3, 4), D === 0 ? (c(8, 7, 6, 1, 5), p(11, 7, 6)) : D === 1 ? (p(8, 7, 6), p(12, 7, 6)) : D === 2 ? c(7, 7, 7, 1, 6) : (c(9, 6, 3, 3, 5), p(10, 7, 6)), T === 0 ? (c(9, 14, 3, 3, 4), p(10, 15, 6)) : T === 1 ? (c(7, 14, 6, 2, 5), p(10, 14, 6)) : T === 2 ? (p(8, 15, 6), p(11, 15, 6)) : (c(8, 13, 4, 4, 4), c(9, 14, 2, 2, 5), p(10, 14, 6)), h(P, V, 20, 20, W, q, B, z, J, {
        ditherLv: e.ditherLv,
        hitFlash: e.hitFlash,
        outline: !0,
        outlineHex: Y.outline || n.cool
      });
      return;
    }
    const L = i.shoulder || 0, R = i.head || 0, a = i.glint || 0, S = i.prop || 0, d = Ni[e.isFoe && y % 4 === 3 ? 3 : y % 3] ?? Ni[0], r = si[(y + R * 3) % si.length] ?? si[0];
    if (!d || !r) return;
    const _ = f.hi || J.GOLD.hi, b = f.mid || J.GOLD.mid, K = f.dark || J.GOLD.dark, N = o.steel.core, w = o.steel.hi, E = [
      null,
      d.hi,
      d.mid,
      d.dark,
      d.out,
      r.hi,
      r.mid,
      r.dark,
      r.out,
      _,
      b,
      K,
      N,
      k,
      d.blush,
      G,
      w
    ];
    if (c(3, 13, 14, 6, 11), c(5, 13, 10, 5, 10), c(10, 13, 5, 3, 9), c(8, 11, 4, 3, 2), L === 0)
      c(1, 12, 5, 6, 10), c(2, 12, 3, 2, 16), c(14, 12, 5, 6, 10), c(15, 12, 3, 2, 12), p(10, 14, 13);
    else if (L === 1)
      c(5, 10, 2, 5, 9), c(13, 10, 2, 5, 9), c(9, 14, 2, 5, 13);
    else if (L === 2)
      c(3, 12, 14, 7, 11), c(6, 12, 8, 7, 10), c(9, 13, 2, 6, 9), p(10, 14, 13);
    else if (L === 3)
      c(4, 13, 12, 2, 12), p(9, 15, 13);
    else if (L === 4)
      c(2, 13, 16, 5, 10), c(3, 13, 14, 1, 9), c(9, 14, 2, 2, 13);
    else if (L === 5) {
      c(2, 11, 16, 7, 11);
      for (let u = 2; u <= 16; u += 3) c(u, 11, 2, 3, 16);
    } else L === 6 ? (c(5, 13, 10, 3, 11), c(10, 16, 3, 3, 9)) : (c(6, 13, 8, 6, 10), c(7, 15, 6, 1, 15));
    c(6, 4, 8, 8, 2), c(10, 4, 4, 7, 1), c(6, 4, 2, 8, 3), c(7, 11, 6, 1, 4), p(7, 9, 14), p(13, 9, 14), R === 0 ? (c(5, 4, 10, 8, 11), c(6, 4, 8, 2, 16), c(6, 6, 8, 4, 15), c(3, 3, 3, 2, 12), c(14, 3, 3, 2, 12)) : R === 1 ? (c(2, 5, 16, 2, 8), c(5, 2, 10, 3, 7), c(7, 2, 6, 1, 5), c(5, 4, 10, 1, 10)) : R === 2 ? (c(4, 2, 12, 10, 11), c(5, 2, 10, 2, 10), c(6, 5, 8, 6, 15)) : R === 3 ? (c(5, 3, 10, 9, 16), c(8, 3, 6, 3, 12), c(6, 7, 9, 2, 15), c(9, 2, 2, 3, 10)) : R === 4 ? (c(5, 3, 10, 4, 16), c(8, 3, 5, 2, 12), c(5, 7, 10, 2, 10), c(8, 7, 6, 1, 13)) : R === 5 ? (c(5, 3, 10, 2, 6), c(7, 3, 6, 1, 5), c(6, 2, 8, 1, 10), p(10, 1, 13)) : R === 6 ? (c(5, 3, 10, 3, 6), c(8, 3, 6, 1, 5), c(1, 5, 4, 5, 7), c(2, 5, 2, 2, 6)) : R === 7 ? (c(4, 3, 3, 11, 7), c(13, 3, 3, 10, 6), c(5, 2, 10, 3, 6), c(8, 2, 6, 2, 5)) : R === 8 ? (c(5, 3, 10, 3, 6), c(7, 3, 6, 1, 5), p(9, 1, 5), p(10, 2, 5)) : R === 9 ? (c(4, 2, 2, 3, 12), c(14, 2, 2, 3, 12), c(4, 5, 12, 2, 6), c(6, 5, 8, 1, 5)) : R === 10 ? (c(6, 1, 8, 1, 13), c(4, 3, 12, 3, 7), c(6, 3, 8, 2, 6), c(4, 5, 2, 6, 7), c(14, 5, 2, 6, 6)) : (c(5, 3, 10, 9, 16), c(8, 3, 6, 3, 12), c(7, 6, 7, 3, 15), c(9, 7, 3, 1, 13)), R !== 4 && R !== 11 && (R === 0 || R === 2 || R === 3 ? (p(8, 7, 10), p(8, 8, 13), p(12, 7, 13), p(12, 8, 10)) : a === 0 ? (p(8, 7, 15), p(8, 8, 10), p(12, 7, 15), p(12, 8, 13)) : a === 1 ? (p(8, 7, 15), c(11, 7, 2, 1, 15), p(12, 7, 13)) : a === 2 ? (c(7, 7, 3, 2, 15), c(11, 7, 3, 2, 15), p(8, 7, 13), p(12, 7, 13)) : a === 3 ? (p(8, 7, 15), c(11, 6, 3, 3, 15), p(12, 7, 13)) : a === 4 ? (c(7, 7, 7, 1, 10), p(10 + (e.glintPulse ? 2 : 0), 7, 13)) : a === 5 ? (p(8, 7, 15), p(12, 7, 15), p(10, 5, 13)) : (c(7, 7, 2, 2, 15), p(8, 7, 13), c(11, 7, 2, 2, 15), p(12, 7, 13))), S === 0 ? (p(16, 11, 16), p(17, 9, 12), p(18, 7, 13)) : S === 1 ? (c(15, 11, 4, 2, 16), p(18, 11, 13)) : S === 2 ? (c(16, 9, 1, 6, 7), c(15, 7, 3, 3, 10), p(16, 8, 13)) : S === 3 ? (c(15, 12, 3, 4, 11), c(16, 13, 1, 2, 13)) : S === 4 ? (c(16, 11, 3, 6, 16), c(17, 12, 1, 4, 10), p(17, 11, 12)) : (p(16, 8, 13), c(17, 10, 2, 1, 10)), h(P, V, 20, 20, W, q, B, E, J, {
      ditherLv: e.ditherLv,
      hitFlash: e.hitFlash,
      outline: !0,
      outlineHex: n.ink
    });
  }
  function A(P, j, W, q, B, J, t, Q = {}) {
    const F = Math.round(j), V = Math.round(W), p = Math.max(8, Math.round(q)), c = Math.max(8, Math.round(B)), i = t || J.GOLD, e = Q.bevel !== !1;
    P.fillStyle = J.K0, P.fillRect(F - 1, V - 1, p + 2, c + 2), P.fillStyle = Q.bgHex || J.K1, P.fillRect(F, V, p, c), Q.hatch !== !1 && m(P, F + 1, V + 1, p - 2, c - 2, 4, J.K0, !!Q.reverseHatch), P.fillStyle = Q.active ? i.hi : J.K3, P.fillRect(F, V, p, 1), P.fillRect(F, V, 1, c), P.fillStyle = Q.active ? i.mid : J.K2, P.fillRect(F + p - 1, V, 1, c), P.fillRect(F, V + c - 1, p, 1), e && (P.fillStyle = J.K0, P.fillRect(F, V, 1, 1), P.fillRect(F + p - 1, V, 1, 1), P.fillRect(F, V + c - 1, 1, 1), P.fillRect(F + p - 1, V + c - 1, 1, 1));
  }
  function X(P, j, W, q, B, J, t, Q = {}) {
    const F = Math.round(j), V = Math.round(W), p = Math.max(8, Math.round(q)), c = Math.max(4, Math.round(B)), i = Math.max(2, Math.min(12, Q.segs || Math.floor((p - 2) / 4))), e = Math.ceil(Bt(J, 0, 1) * i), f = Math.max(2, Math.floor((p - 2 - (i - 1)) / i)), o = Q.hiCol || t.K3, n = Q.midCol || t.K2;
    P.fillStyle = t.K0, P.fillRect(F, V, p, c);
    for (let G = 0; G < i; G++) {
      const k = F + 1 + G * (f + 1);
      if (k + f > F + p - 1) break;
      P.fillStyle = G < e ? o : t.K1, P.fillRect(k, V + 1, f, 1), P.fillStyle = G < e ? n : t.K1, P.fillRect(k, V + 2, f, Math.max(1, c - 3));
    }
  }
  function $(P, j, W, q, B, J, t, Q = {}) {
    const F = Math.round(j), V = Math.round(W), p = Math.max(7, Math.round(Q.radius || 10)), c = t || J.GOLD;
    for (let e = -p; e <= p; e++) {
      const f = q === 6 ? Math.abs(e) >= p - 1 ? 1 : 0 : Math.floor(Math.abs(e) * 0.62), o = Math.max(2, p - f);
      P.fillStyle = J.K0, P.fillRect(F - o - 1, V + e, o * 2 + 3, 1), P.fillStyle = e < 0 ? J.K2 : J.K1, P.fillRect(F - o, V + e, o * 2 + 1, 1), e === -p || e === p ? (P.fillStyle = c.hi, P.fillRect(F - o, V + e, o * 2 + 1, 1)) : (P.fillStyle = c.mid, P.fillRect(F - o, V + e, 1, 1), P.fillRect(F + o, V + e, 1, 1));
    }
    const i = B != null ? String(B) : `D${q || 20}`;
    pi(
      P,
      i,
      F,
      V,
      J.K3,
      Q.isCrit ? J.GOLD.hi : Q.isFumble ? J.RED.hi : c.hi,
      J.K0,
      1,
      "center"
    );
  }
  return {
    drawPortrait20: O,
    drawBeveledCard: A,
    drawSegmentedBar: X,
    drawPixelDie: $
  };
}
function Ln(s, l) {
  const h = l !== void 0 ? l : typeof document < "u" ? document : null, m = {
    paletteId: (s == null ? void 0 : s.paletteId) ?? "octopath_hd2d",
    perfTier: (s == null ? void 0 : s.perfTier) ?? "high",
    theaterAutoPlay: (s == null ? void 0 : s.theaterAutoPlay) ?? !0,
    reduceMotion: (s == null ? void 0 : s.reduceMotion) ?? !1,
    highContrast: (s == null ? void 0 : s.highContrast) ?? !1
  }, O = Vl(m.paletteId), A = kn(h), X = En({
    prefs: m,
    normalizePaletteId: (j) => O.normalizePaletteId(j),
    cache: A
  }), $ = Dn({
    cache: A
  });
  function P() {
    A.clearPatternCache(), X.clearBackdropCache(), A.clearGridPool();
  }
  return {
    prefs: m,
    doc: h,
    clamp: Bt,
    lerp: tl,
    easeInQuad: Ul,
    easeOutQuad: zl,
    easeOutCubic: Ci,
    easeOutExpo: el,
    hash32: Wl,
    makeRng: yi,
    isObj: je,
    mixHex: ct,
    hexToRgbaString: ft,
    getPal: (j) => O.getPalette(j || m.paletteId),
    registerPalette: (j, W) => O.registerPalette(j, W),
    getTone: Fl,
    classifyWeaponIcon: Xl,
    computeStageMetrics: jl,
    clampToSafeBox: Yl,
    createOffscreen: A.createOffscreen,
    releaseCanvas: A.releaseCanvas,
    fillBayer: A.fillBayer,
    fillBayerBand: A.fillBayerBand,
    fillHatch: A.fillHatch,
    drawPxLine: bi,
    drawCenteredPxLine: un,
    drawJaggedLine: mn,
    drawPixelSpark: yn,
    drawSolidDiamond: Mn,
    drawDitheredCloud: Sn,
    drawWith1pxRim: A.drawWith1pxRim,
    drawShockRing: gn,
    drawMatrix16: Rn,
    drawComicText: bn,
    drawCornerBadge: pn,
    drawPixelIcon5: wn,
    measurePixelText: mi,
    drawPixelText: pi,
    drawPixelSeal: _n,
    getBakedBg: X.getBakedBg,
    drawWeather: X.drawWeather,
    drawPortrait20: $.drawPortrait20,
    drawBeveledCard: $.drawBeveledCard,
    drawSegmentedBar: $.drawSegmentedBar,
    drawPixelDie: $.drawPixelDie,
    clearPatternCache: A.clearPatternCache,
    clearBackdropCache: X.clearBackdropCache,
    destroy: P
  };
}
function Tn(s) {
  const {
    clamp: l,
    lerp: h,
    easeOutCubic: m,
    easeOutExpo: O,
    makeRng: A,
    fillBayer: X,
    drawCenteredPxLine: $,
    drawPixelSpark: P,
    drawSolidDiamond: j,
    drawDitheredCloud: W,
    drawShockRing: q
  } = s;
  function B(e, f, o, n, G, k, y) {
    if (G <= 0 || G >= 1) return;
    const L = m(Math.min(1, G * 2.4));
    if ((G > 0.68 ? 1 - (G - 0.68) / 0.32 : 1) <= 0.12) return;
    const a = Math.round(f), S = Math.round(o), d = Math.max(3, Math.round(4 * L)), r = Math.max(6, Math.round(11 * L));
    for (let b = -r; b <= r; b++) {
      const K = b / r, N = Math.round(Math.sqrt(Math.max(0, 1 - K * K)) * d), w = S + b;
      e.fillStyle = k.K0, e.fillRect(a - N - 1, w, 3, 1), e.fillRect(a + N - 1, w, 3, 1), e.fillStyle = Math.abs(b) < r * 0.45 ? y.hi : y.mid, e.fillRect(a - N, w, 1, 1), e.fillRect(a + N, w, 1, 1);
    }
    const _ = [
      [0, -r],
      [0, r],
      [-d, 0],
      [d, 0]
    ];
    for (const [b, K] of _)
      e.fillStyle = k.K0, e.fillRect(a + b - 2, S + K - 2, 5, 5), e.fillStyle = y.hi, e.fillRect(a + b - 1, S + K - 1, 3, 3), e.fillStyle = k.K3, e.fillRect(a + b, S + K, 1, 1);
    e.fillStyle = k.K0, e.fillRect(a - 2, S - 2, 5, 5), e.fillStyle = k.K3, e.fillRect(a - 1, S - 1, 3, 3);
  }
  function J(e, f, o, n, G, k) {
    const y = Math.max(2, Math.round(n)), L = Math.round(f), R = Math.round(o);
    j(e, L, R, y, G, k.hi, k.dark), e.fillStyle = G.K3, e.fillRect(L - Math.max(0, y - 2), R - Math.max(0, y - 1), 1, 1);
  }
  function t(e, f, o, n, G, k, y) {
    if (n <= 0 || n >= 1) return;
    const L = Math.round(f), R = Math.round(o), a = R - 18, S = n > 0.68 ? 1 - (n - 0.68) / 0.32 : 1;
    if (S <= 0.08) return;
    const d = (_, b, K, N) => {
      for (let w = 0; w < K; w++) {
        const E = w / Math.max(1, K - 1), g = Math.max(0, Math.round(N * (E < 0.35 ? E / 0.35 : 1 - (E - 0.35) / 0.65))), u = b - w;
        e.fillStyle = y.K0, e.fillRect(_ - g - 1, u, g * 2 + 3, 1), e.fillStyle = y.GREEN.dark, e.fillRect(_ - g, u, g * 2 + 1, 1), g >= 1 && (e.fillStyle = y.GREEN.mid, e.fillRect(_ - g, u, g + 1, 1)), e.fillStyle = E > 0.55 ? y.K3 : y.GREEN.hi, e.fillRect(_ - Math.max(0, g - 1), u, 1, 1);
      }
    }, r = [
      { ox: -9, dy: 0, h: 7, w: 2, d: 0.06, vx: -5 },
      { ox: 0, dy: -4, h: 9, w: 3, d: 0, vx: 0 },
      { ox: 9, dy: 1, h: 7, w: 2, d: 0.1, vx: 5 }
    ];
    for (const _ of r) {
      const b = l((n - _.d) / 0.72, 0, 1);
      if (b <= 0.02 || b >= 0.96) continue;
      const K = Math.sin(b * Math.PI) * 10 * G, N = Math.round(L + _.ox + _.vx * b), w = Math.round(a + _.dy + 6 - K);
      d(N, w, Math.max(4, Math.round(_.h * G * (0.65 + 0.35 * S))), _.w);
    }
    n < 0.52 && P(e, L, a, Math.round(4 * G), y.GREEN.hi, y.K0), q(e, L, R - 2, Math.round(14 * G), 4, n, y, y.GREEN);
  }
  function Q(e, f, o, n, G, k, y, L, R, a, S, d = "thermal_flame") {
    if (y <= 0 || y >= 1) return;
    const r = Math.round(f + k * 12), _ = Math.round(o - 4), b = Math.round(n), K = Math.round(G - 2), N = l(y / 0.62, 0, 1), w = (E) => ({
      x: Math.round(h(r, b, m(E))),
      y: Math.round(h(_, K, m(E)) - Math.sin(E * Math.PI) * 5)
    });
    if (y < 0.42 && B(e, r - k * 2, _, k, y / 0.42, a, S), N < 0.96)
      for (let E = 7; E >= 1; E--) {
        const g = l(N - E * 0.055, 0, 1);
        if (g <= 0.02) continue;
        const u = w(g), D = E <= 2 ? 3 : E <= 4 ? 2 : 1, M = u.y + Math.round(Math.sin(g * 22 + E) * 1.5);
        e.fillStyle = a.K0, e.fillRect(u.x - 1, M - (D >> 1) - 1, D + 2, D + 2), e.fillStyle = E <= 2 ? a.K3 : E <= 4 ? S.hi : S.mid, e.fillRect(u.x, M - (D >> 1), D, D);
      }
    if (N < 0.96) {
      const E = w(N), g = E.x, u = E.y;
      if (d === "cryo_shard") {
        for (let D = -7; D <= 7; D++) {
          const M = g + k * D, T = D < 0 ? Math.max(0, Math.floor((7 + D) * 0.55)) : Math.max(0, Math.floor((7 - D) * 0.65));
          e.fillStyle = a.K0, e.fillRect(M, u - T - 1, 1, T * 2 + 3), e.fillStyle = S.mid, e.fillRect(M, u - T, 1, T * 2 + 1), e.fillStyle = S.hi, e.fillRect(M, u - T, 1, Math.max(1, T)), Math.abs(D) <= 4 && (e.fillStyle = a.K3, e.fillRect(M, u, 1, 1));
        }
        P(e, g - k * 3, u - 4, 2, a.K3, a.K0);
      } else if (d === "caustic_mist")
        J(e, g, u, 4.5 * L, a, a.GREEN), J(e, g - k * 5, u - 3, 2, a, a.GREEN), J(e, g - k * 4, u + 4, 2, a, a.GREEN);
      else if (d === "shadow_void")
        e.fillStyle = a.K0, e.fillRect(g - 6, u - 5, 13, 11), e.fillRect(g - 5, u - 6, 11, 13), e.fillStyle = S.hi, e.fillRect(g - 5, u - 4, 11, 9), e.fillRect(g - 4, u - 5, 9, 11), e.fillStyle = S.dark, e.fillRect(g - 4, u - 3, 9, 7), e.fillStyle = a.K0, e.fillRect(g - 2, u - 2, 5, 5), e.fillStyle = a.K3, e.fillRect(g + k, u - 1, 2, 3);
      else if (d === "holy_light")
        $(e, g - k * 8, u, g + k * 7, u, a.K0, 5), $(e, g - k * 7, u, g + k * 6, u, a.GOLD.mid, 3), $(e, g - k * 6, u, g + k * 7, u, a.K3, 1), e.fillStyle = a.K0, e.fillRect(g - k * 6 - 1, u - 5, 5, 11), e.fillStyle = a.GOLD.hi, e.fillRect(g - k * 6, u - 4, 3, 9), e.fillStyle = a.K3, e.fillRect(g - k * 5, u - 3, 1, 7);
      else {
        const D = Math.max(4, Math.round(5 * L));
        e.fillStyle = a.K0, e.fillRect(g - D - 1, u - D, D * 2 + 3, D * 2 + 1), e.fillRect(g - D, u - D - 1, D * 2 + 1, D * 2 + 3), e.fillStyle = S.mid, e.fillRect(g - D, u - D, D * 2 + 1, D * 2 + 1), e.fillStyle = a.GOLD.mid, e.fillRect(g - D + 1, u - D + 1, D * 2 - 1, D * 2 - 1), e.fillStyle = a.GOLD.hi, e.fillRect(g - 2, u - 2, 5, 5), e.fillStyle = a.K3, e.fillRect(g - 1 + k, u - 1, 3, 3), e.fillStyle = a.K0, e.fillRect(g - k * (D + 5), u - 3, 5, 2), e.fillRect(g - k * (D + 4), u + 2, 5, 2), e.fillStyle = S.hi, e.fillRect(g - k * (D + 4), u - 3, 4, 1), e.fillRect(g - k * (D + 3), u + 2, 4, 1);
      }
    } else {
      const E = l((y - 0.58) / 0.42, 0, 1);
      q(e, b, K + 2, Math.round(18 * L), 6, E, a, S), E < 0.52 && (P(e, b, K, Math.round(6 * L), a.K3, a.K0), q(e, b, K + 2, Math.round(11 * L), 4, E / 0.52, a, a.GOLD));
    }
  }
  function F(e, f, o, n, G, k, y) {
    if (G <= 0 || G >= 1) return;
    const L = Math.round(f), R = Math.round(o), a = R - 16, S = G > 0.55 ? 1 - (G - 0.55) / 0.45 : 1, d = A(k ^ 26369);
    if (G < 0.22) {
      const b = 1 - G / 0.22;
      W(
        e,
        L,
        a,
        Math.max(4, Math.round((n + 5) * (0.5 + 0.6 * b))),
        0.95,
        y.K3,
        y.GOLD.hi
      ), P(e, L, a, Math.round(6 * b + 2), y.K3, y.K0);
    }
    q(
      e,
      L,
      R - 2,
      Math.round(n * 2.5),
      Math.round(n * 0.62),
      G,
      y,
      y.GOLD
    ), X(
      e,
      L - n - 4,
      R - 2,
      (n + 4) * 2,
      3,
      Math.round(S * 12),
      y.K0
    );
    const r = m(G), _ = [
      { ox: 0, oy: -6 - r * 18, r: 5 + r * 7, c1: y.K1, c2: y.K0 },
      { ox: -7, oy: -4 - r * 13, r: 4 + r * 5, c1: y.K2, c2: y.K1 },
      { ox: 7, oy: -5 - r * 14, r: 4 + r * 5, c1: y.K1, c2: y.K0 }
    ];
    for (const b of _)
      W(e, L + b.ox, R + b.oy, b.r, S * 0.88, b.c1, b.c2);
    for (let b = 0; b < 10; b++) {
      const K = -Math.PI * 0.15 - d() * Math.PI * 0.7, N = 16 + d() * 24, w = Math.round(L + Math.cos(K) * N * G), E = Math.round(a + Math.sin(K) * N * G + 24 * G * G);
      E <= R + 1 && (e.fillStyle = y.K0, e.fillRect(w - 1, E - 1, 3, 3), e.fillStyle = b % 3 === 0 ? y.GOLD.hi : y.RED.mid, e.fillRect(w, E, b % 3 === 0 ? 2 : 1, 1));
    }
  }
  function V(e, f, o, n, G, k, y, L, R, a) {
    var M, T;
    if (k <= 0 || k >= 1) return;
    const S = Math.round(f), d = Math.round(o), r = k < 0.22 ? O(k / 0.22) : k > 0.68 ? 1 - (k - 0.68) / 0.32 : 1;
    if (r <= 0.14) return;
    const _ = Math.floor(k * 12 + (y & 7)) % 4, b = ((M = L.ELEM_RAMPS) == null ? void 0 : M.fire) ?? {
      core: L.K3,
      hi: (a ?? L.GOLD).hi,
      mid: R.mid,
      dark: R.dark,
      outline: L.K0
    }, K = b.outline || ((T = L.OUTLINE) == null ? void 0 : T.warm) || L.K0, N = (Y, z, U, v, I) => {
      const H = Math.max(5, Math.round(U)), Z = Math.max(2, Math.round(v));
      for (let C = 0; C < H; C++) {
        const ee = C / Math.max(1, H - 1), x = ee < 0.28 ? 0.72 + ee / 0.28 * 0.28 : (1 - (ee - 0.28) / 0.72) ** 0.82, te = Math.max(0, Math.round(Z * x)), ne = Math.round(Y + (ee > 0.45 ? I * ((ee - 0.45) / 0.55) : 0)), fe = z - C;
        e.fillStyle = K, e.fillRect(ne - te - 1, fe, te * 2 + 3, 1), e.fillStyle = ee > 0.72 ? b.dark : b.mid, e.fillRect(ne - te, fe, te * 2 + 1, 1);
        const oe = Math.max(0, Math.round(te * 0.68));
        ee < 0.74 && oe >= 1 && (e.fillStyle = b.hi, e.fillRect(ne - oe, fe, oe * 2 + 1, 1));
        const ce = Math.max(0, Math.round(te * 0.38));
        ee < 0.46 && ce >= 1 && (e.fillStyle = b.core, e.fillRect(ne - ce, fe, ce * 2 + 1, 1));
      }
      e.fillStyle = K, e.fillRect(Y - Z, z + 1, Z * 2 + 1, 1);
    }, w = Math.min(20, Math.max(11, Math.round(n * 0.72 * r))), E = Math.min(7, Math.max(4, Math.round(G * 0.85 * r))), g = _ % 2 === 0 ? -2 : -1, u = _ === 1 ? 1 : _ === 3 ? -1 : 0, D = _ % 2 === 0 ? 1 : 2;
    if (N(S - E - 1, d - 1, w * 0.68, E * 0.7, g), N(S + E + 1, d - 1, w * 0.74, E * 0.72, D), N(S, d, w, E, u), r > 0.35) {
      const Y = [
        [0, -4],
        [1, 4]
      ];
      for (const [z, U] of Y) {
        const v = (k * 1.8 + z * 0.45) % 1, I = S + U + (z === 0 ? g : D), H = Math.round(d - w - 2 - v * 8);
        e.fillStyle = K, e.fillRect(I - 1, H - 1, 4, 4), e.fillStyle = z === 0 ? b.hi : b.core, e.fillRect(I, H, 2, 2);
      }
    }
  }
  function p(e, f, o, n, G, k, y, L, R = !1, a = 0.45, S = {}) {
    const d = l(a, 0, 1);
    if (d <= 0.01 || d >= 0.99) return;
    const r = n - f, _ = G - o, b = Math.hypot(r, _);
    if (b < 2) return;
    const K = -_ / b, N = r / b, w = r / b, E = _ / b, g = A(k ^ 37351), u = S.segs || l(Math.round(b / 10), 4, 8), D = (S.amp || l(b * 0.14, 3.5, 9.5)) * (R ? 1.18 : 1), M = [{ x: Math.round(f), y: Math.round(o) }];
    for (let x = 1; x < u; x++) {
      const te = x / u, ne = Math.sin(te * Math.PI), oe = (x % 2 === 1 ? 1 : -1) * (g() < 0.18 ? -1 : 1) * (0.45 + g() * 0.65) * D * (0.45 + 0.55 * ne), ce = (g() - 0.5) * (b / u) * 0.28;
      M.push({
        x: Math.round(f + r * te + K * oe + w * ce),
        y: Math.round(o + _ * te + N * oe + E * ce)
      });
    }
    M.push({ x: Math.round(n), y: Math.round(G) });
    const T = d < 0.22 ? O(d / 0.22) : 1, Y = d > 0.64 ? l((d - 0.64) / 0.36, 0, 1) : 0, z = Math.max(1, Math.ceil((M.length - 1) * T)), U = d >= 0.16 && d <= 0.58, v = Y > 0.45 ? 1 : R && U ? 4 : 3, I = Y > 0.35 ? 1 : R && U ? 3 : 2, H = [], Z = S.branches !== void 0 ? S.branches : R ? 3 : 2;
    if (Z > 0 && T > 0.45 && Y < 0.72)
      for (let x = 0; x < Z; x++) {
        const te = 1 + Math.floor((x + 0.5) / Z * Math.max(1, M.length - 2));
        if (te >= z || te >= M.length - 1) continue;
        const ne = M[te];
        if (!ne) continue;
        const fe = (x + (k & 1)) % 2 === 0 ? 1 : -1, oe = (6 + g() * 8) * (R ? 1.2 : 0.95) * (1 - Y * 0.45), ce = {
          x: Math.round(ne.x + (w * 0.55 + K * fe * 0.85) * (oe * 0.52)),
          y: Math.round(ne.y + (E * 0.55 + N * fe * 0.85) * (oe * 0.52))
        }, Se = {
          x: Math.round(
            ce.x + (w * 0.82 + K * fe * 0.55) * (oe * 0.58) + (g() - 0.5) * 3
          ),
          y: Math.round(
            ce.y + (E * 0.82 + N * fe * 0.55) * (oe * 0.58) + (g() - 0.5) * 3
          )
        };
        H.push([ne, ce, Se]);
      }
    const C = (x) => Y <= 0.15 || (k + x * 13) % 7 / 7 >= Y * 0.85;
    for (let x = 0; x < z; x++) {
      if (!C(x)) continue;
      const te = M[x], ne = M[x + 1];
      !te || !ne || $(e, te.x, te.y, ne.x, ne.y, y.K0, v);
    }
    for (const [x, te, ne] of H)
      $(e, x.x, x.y, te.x, te.y, y.K0, 3), $(e, te.x, te.y, ne.x, ne.y, y.K0, 2);
    const ee = U ? L.hi : L.mid;
    for (let x = 0; x < z; x++) {
      if (!C(x)) continue;
      const te = M[x], ne = M[x + 1];
      !te || !ne || $(e, te.x, te.y, ne.x, ne.y, ee, I);
    }
    for (const [x, te, ne] of H)
      $(e, x.x, x.y, te.x, te.y, L.mid, 1), $(e, te.x, te.y, ne.x, ne.y, L.hi, 1);
    for (let x = 0; x < z; x++) {
      if (!C(x)) continue;
      const te = M[x], ne = M[x + 1];
      !te || !ne || (Y < 0.65 && $(e, te.x, te.y, ne.x, ne.y, y.K3, 1), x > 0 && U && x % 2 === 1 && (e.fillStyle = y.K3, e.fillRect(te.x, te.y, 1, 1), R && (e.fillStyle = L.hi, e.fillRect(te.x - 1, te.y, 1, 1), e.fillRect(te.x + 1, te.y, 1, 1), e.fillRect(te.x, te.y - 1, 1, 1), e.fillRect(te.x, te.y + 1, 1, 1))));
    }
    if (d < 0.22) {
      const x = M[z];
      x && P(e, x.x, x.y, R ? 4 : 3, y.K3, y.K0);
    } else if (U && !S.noEndSpark) {
      const x = M[M.length - 1];
      x && P(e, x.x, x.y, R ? 4 : 2, d < 0.4 ? y.K3 : L.hi, y.K0);
    }
    if (Y > 0.15)
      for (let x = 0; x < (R ? 5 : 3); x++) {
        const te = M[1 + Math.floor(g() * Math.max(1, M.length - 2))];
        if (!te) continue;
        const ne = te.x + Math.round((g() - 0.5) * 10), fe = te.y + Math.round((g() - 0.5) * 10);
        e.fillStyle = y.K0, e.fillRect(ne - 1, fe - 1, 3, 3), e.fillStyle = x % 2 === 0 ? y.K3 : L.hi, e.fillRect(ne, fe, 1, 1);
      }
  }
  function c(e, f, o, n, G, k, y, L, R, a, S, d, r = 3, _ = "") {
    var T;
    if (y <= 0 || y >= 1) return;
    const b = _ || "spell_crescent", K = l(r, 3, 4), N = Math.round(f + k * 11), w = Math.round(o - 4), E = Math.round(n), g = Math.round(G - 2), u = l((Math.min(w, g) - 4) / 22, 0.45, 1), D = (T = e == null ? void 0 : e.canvas) != null && T.height ? e.canvas.height : 56;
    y < 0.48 && B(e, N - k * 2, w, k, y / 0.48, S, d);
    const M = [
      {
        syOff: Math.round(-9 * u),
        eyOff: Math.round(-6 * u),
        arc: Math.round(15 * u),
        d: 0
      },
      {
        syOff: Math.round(6 * u),
        eyOff: Math.round(4 * u),
        arc: Math.round(-10 * u),
        d: 0.09
      },
      { syOff: -2, eyOff: 0, arc: Math.round(5 * u), d: 0.17 },
      { syOff: Math.round(-11 * u), eyOff: 2, arc: Math.round(19 * u), d: 0.25 }
    ];
    for (let Y = 0; Y < K; Y++) {
      const z = M[Y];
      if (!z) continue;
      const U = l((y - z.d) / 0.58, 0, 1);
      if (U <= 0 || U >= 1) continue;
      const v = l(U / 0.72, 0, 1), I = (H) => {
        const Z = m(H);
        return {
          x: Math.round(h(N, E, Z)),
          y: l(
            Math.round(h(w + z.syOff, g + z.eyOff, Z) - Math.sin(H * Math.PI) * z.arc),
            3,
            D - 4
          )
        };
      };
      for (let H = 5; H >= 1; H--) {
        const Z = l(v - H * 0.06, 0, 1);
        if (Z <= 0.02) continue;
        const C = I(Z);
        e.fillStyle = H <= 2 ? S.K3 : H <= 4 ? d.hi : d.dark, e.fillRect(C.x, C.y, H <= 2 ? 2 : 1, 1);
      }
      if (v < 0.96) {
        const H = I(v), Z = I(Math.max(0, v - 0.08)), C = H.x - Z.x, ee = H.y - Z.y, x = Math.hypot(C, ee) || 1, te = C / x, ne = ee / x, fe = -ne, oe = te;
        if (R === "caustic_mist")
          J(e, H.x, H.y, 3, S, S.GREEN);
        else if (b === "spell_star")
          j(e, H.x, H.y, 3, S, d.hi, d.mid, S.K3), P(e, H.x, H.y, 4, S.K3, S.K0);
        else if (b === "spell_icicle") {
          const ce = Math.round(H.x - te * 6), Se = Math.round(H.y - ne * 6), Ee = Math.round(H.x + te * 5), de = Math.round(H.y + ne * 5);
          $(e, ce, Se, Ee, de, S.K0, 5), $(e, ce, Se, Ee, de, d.mid, 3), $(
            e,
            Math.round(ce + fe),
            Math.round(Se + oe),
            Ee,
            de,
            d.hi,
            1
          ), $(e, H.x, H.y, Ee, de, S.K3, 1);
        } else {
          const ce = Math.round(H.x + te * 4), Se = Math.round(H.y + ne * 4), Ee = Math.round(H.x - te * 4 + fe * 4), de = Math.round(H.y - ne * 4 + oe * 4), Re = Math.round(H.x - te * 4 - fe * 4), he = Math.round(H.y - ne * 4 - oe * 4);
          $(e, Ee, de, ce, Se, S.K0, 4), $(e, Re, he, ce, Se, S.K0, 4), $(e, Ee, de, ce, Se, d.mid, 2), $(e, Re, he, ce, Se, d.mid, 2), $(
            e,
            Math.round((Ee + ce) * 0.5),
            Math.round((de + Se) * 0.5),
            ce,
            Se,
            S.K3,
            1
          ), $(
            e,
            Math.round((Re + ce) * 0.5),
            Math.round((he + Se) * 0.5),
            ce,
            Se,
            S.K3,
            1
          ), e.fillStyle = S.K3, e.fillRect(ce, Se, 2, 2);
        }
      } else {
        const H = l((U - 0.72) / 0.28, 0, 1);
        P(
          e,
          E,
          g + z.eyOff,
          Math.max(2, Math.round((4 - H * 2) * L)),
          S.K3,
          S.K0
        );
      }
    }
  }
  function i(e, f, o, n, G, k, y, L) {
    var d, r;
    if (n < 3) return;
    const R = ((d = y.ELEM_RAMPS) == null ? void 0 : d.ice) ?? {
      core: y.K3,
      hi: L.hi,
      mid: L.mid,
      dark: L.dark,
      outline: y.K0
    }, a = R.outline || ((r = y.OUTLINE) == null ? void 0 : r.cool) || y.K0, S = (_, b, K, N, w) => {
      if (K < 3) return;
      for (let u = 0; u < K; u++) {
        const D = u / K, M = Math.max(0, Math.round(N * (1 - D))), T = Math.round(_ + w * D), Y = Math.round(b - u);
        e.fillStyle = a, e.fillRect(T - M - 1, Y, 1, 1), e.fillRect(T + M + 1, Y, 1, 1);
        for (let z = -M; z <= M; z++)
          e.fillStyle = z === -M && u > 2 && u < K - 2 ? R.core : z < 0 ? R.hi : z === 0 ? R.mid : R.dark, e.fillRect(T + z, Y, 1, 1);
      }
      const E = Math.round(_ + w), g = Math.round(b - K);
      e.fillStyle = a, e.fillRect(E - 1, g - 1, 3, 2), e.fillStyle = R.core, e.fillRect(E, g, 1, 1);
    };
    X(e, Math.round(f - 10), Math.round(o - 2), 20, 3, 9, R.dark), S(f - 6, o, Math.round(n * 0.62), Math.max(2, G - 1), -3), S(f + 6, o, Math.round(n * 0.56), Math.max(2, G - 1), 4), S(f, o, n, G, k), n >= 10 && P(
      e,
      Math.round(f + k * 0.7),
      Math.round(o - n * 0.72),
      2,
      R.core,
      a
    );
  }
  return {
    drawCqMagicCircle: B,
    drawCqBubble: J,
    drawCqToxicSplash: t,
    drawArcaneBolt: Q,
    drawSmokeBlast: F,
    drawFlamePillar: V,
    drawAngularLightning: p,
    drawSpellBarrage: c,
    drawFrostSpike: i
  };
}
function An(s) {
  const {
    clamp: l,
    lerp: h,
    easeInQuad: m,
    easeOutExpo: O,
    drawCenteredPxLine: A,
    drawPixelSpark: X,
    drawShockRing: $,
    drawWith1pxRim: P
  } = s;
  function j(t, Q, F, V, p, c, i, e, f, o, n = !1, G = "") {
    if (c <= 0 || c >= 1) return;
    const k = c < 0.42 ? O(c / 0.42) : c < 0.74 ? 1 : 1 - m((c - 0.74) / 0.26);
    if ((c > 0.8 ? 1 - (c - 0.8) / 0.2 : 1) <= 0.08) return;
    const L = Math.round(Q + i * 8), R = Math.round(F + 1), a = Math.round(V + i * Math.round((n ? 6 : 8) * e)), S = Math.round(p - 1), d = Math.round(h(L + i * 8, a, k)), r = Math.round(h(R, S, k));
    if (n) {
      const u = G || "rapier_cup";
      if (u === "rapier_dagger") {
        const M = [
          { dy: -5, d: 0, len: 13 },
          { dy: 4, d: 0.16, len: 14 }
        ];
        for (const T of M) {
          const Y = l((c - T.d) / 0.62, 0, 1);
          if (Y <= 0 || Y >= 1) continue;
          const z = Y < 0.42 ? O(Y / 0.42) : 1 - m((Y - 0.42) / 0.58), U = Math.round(h(L + i * 8, a + i * 2, z)), v = S + T.dy, I = U - i * Math.round(T.len * e), H = Math.min(I, U), Z = Math.abs(U - I);
          t.fillStyle = f.K0, t.fillRect(H - 1, v - 2, Z + 3, 5), t.fillStyle = f.K2, t.fillRect(H, v, Z, 2), t.fillStyle = f.K3, t.fillRect(H, v - 1, Z, 1), t.fillStyle = o.hi, t.fillRect(U - i * 3, v, 3, 1), t.fillStyle = f.K0, t.fillRect(I - 1, v - 3, 3, 7), t.fillRect(I - i * 4, v - 1, 5, 3), t.fillStyle = f.GOLD.mid, t.fillRect(I, v - 2, 1, 5), t.fillStyle = f.K1, t.fillRect(I - i * 3, v, 3, 1), Y > 0.18 && Y < 0.7 && X(t, U + i, v, Y < 0.4 ? 3 : 2, f.K3, f.K0);
        }
        return;
      }
      if (u === "rapier_estoc") {
        const M = d - i * Math.round(28 * e), T = Math.min(M, d), Y = Math.abs(d - M);
        if (c >= 0.14 && c < 0.74) {
          const z = l((c - 0.14) / 0.6, 0, 1), U = d - i * Math.round(6 + z * 6), v = Math.max(3, Math.round((3 + z * 7) * e));
          for (let I = 0; I < 12; I++) {
            const H = I / 12 * Math.PI * 2;
            t.fillStyle = Math.cos(H) * i > 0 ? o.hi : f.K2, t.fillRect(
              Math.round(U + Math.cos(H) * 2),
              Math.round(r + Math.sin(H) * v),
              1,
              1
            );
          }
        }
        t.fillStyle = f.K0, t.fillRect(T - 1, r - 2, Y + 3, 5), t.fillStyle = f.K1, t.fillRect(T, r + 1, Y, 1), t.fillStyle = f.K2, t.fillRect(T, r, Y, 1), t.fillStyle = f.K3, t.fillRect(T, r - 1, Y, 1), t.fillStyle = o.hi, t.fillRect(d - i * 4, r, 5, 1), t.fillStyle = f.K0, t.fillRect(M - 2, r - 5, 5, 11), t.fillStyle = f.GOLD.mid, t.fillRect(M - 1, r - 4, 3, 9), t.fillStyle = f.GOLD.hi, t.fillRect(M, r - 4, 1, 9), t.fillStyle = f.K0, t.fillRect(M - i * 5, r - 2, 5, 5), t.fillStyle = f.K3, t.fillRect(M - i * 4, r - 1, 3, 3), c > 0.18 && c < 0.72 && X(t, d + i * 2, r, 4, f.K3, f.K0);
        return;
      }
      const D = [
        { dy: -5, d: 0, len: 20 },
        { dy: 4, d: 0.14, len: 22 },
        { dy: -1, d: 0.28, len: 25 }
      ];
      for (const M of D) {
        const T = l((c - M.d) / 0.56, 0, 1);
        if (T <= 0 || T >= 1) continue;
        const Y = T < 0.45 ? O(T / 0.45) : 1 - m((T - 0.45) / 0.55), z = Math.round(h(L + i * 6, a, Y)), U = S + M.dy, v = z - i * Math.round(M.len * e);
        A(t, v, U, z, U, f.K0, 3), A(t, v, U, z, U, f.K3, 1), t.fillStyle = o.hi, t.fillRect(z - i * 3, U, 4, 1), t.fillStyle = f.K0, t.fillRect(v - 2, U - 3, 4, 7), t.fillStyle = f.GOLD.hi, t.fillRect(v - 1, U - 2, 2, 5), t.fillStyle = f.K0, t.fillRect(v - i, U - 1, 1, 3), t.fillStyle = f.K3, t.fillRect(v - i * 3, U, 2, 1), T > 0.2 && T < 0.72 && X(t, z + i, U, T < 0.42 ? 3 : 2, f.K3, f.K0);
      }
      return;
    }
    const _ = G || "spear_willow", b = Math.max(26, Math.round((_ === "spear_lance" ? 38 : 36) * e)), K = d - i * b;
    if (c >= 0.14 && c < 0.78) {
      const u = l((c - 0.14) / 0.64, 0, 1), D = _ === "spear_lance" ? [
        { off: 6, rMax: 11, col: f.K3 },
        { off: 15, rMax: 8, col: o.hi },
        { off: 24, rMax: 5, col: f.GOLD.hi }
      ] : [
        { off: 7, rMax: 9, col: f.K3 },
        { off: 16, rMax: 6, col: o.hi }
      ];
      for (const M of D) {
        const T = d - i * Math.round(M.off + u * 5), Y = Math.max(3, Math.round((3 + u * M.rMax) * e));
        for (let z = 0; z < 14; z++) {
          const U = z / 14 * Math.PI * 2, v = Math.round(T + Math.cos(U) * 2), I = Math.round(r + Math.sin(U) * Y);
          u > 0.6 && (z & 1) === 1 || (t.fillStyle = f.K0, t.fillRect(v, I + 1, 1, 1), t.fillStyle = Math.cos(U) * i > 0 ? M.col : f.K2, t.fillRect(v, I, 1, 1));
        }
      }
    }
    if (_ === "spear_lance") {
      const u = K + i * 8, D = Math.max(16, Math.abs(d - u));
      A(t, K, r, u, r, f.K0, 4), A(t, K, r, u, r, f.GOLD.dark, 2);
      for (let M = 0; M <= D; M++) {
        const T = M / D, Y = Math.max(0, Math.round((1 - T) * 4)), z = u + i * M;
        t.fillStyle = f.K0, t.fillRect(z, r - Y - 1, 1, Y * 2 + 3), t.fillStyle = (M >> 1) % 3 === 0 ? o.mid : f.K2, t.fillRect(z, r - Y, 1, Y * 2 + 1), t.fillStyle = f.K3, t.fillRect(z, r - Y, 1, Math.max(1, Y));
      }
      t.fillStyle = f.K0, t.fillRect(u - 2, r - 6, 5, 13), t.fillStyle = f.GOLD.mid, t.fillRect(u - 1, r - 5, 3, 11), t.fillStyle = f.GOLD.hi, t.fillRect(u + (i > 0 ? 1 : -1), r - 5, 1, 11), c >= 0.18 && c < 0.72 && X(t, d + i * 2, r, Math.max(3, Math.round(5 * e)), f.K3, f.K0);
      return;
    }
    const N = d - i * 10;
    if (A(t, K, r, N, r, f.K0, 3), t.fillStyle = f.GOLD.dark, t.fillRect(Math.min(K, N), r, Math.abs(N - K), 1), t.fillStyle = f.K3, t.fillRect(Math.min(K, N), r - 1, Math.abs(N - K), 1), t.fillStyle = f.GOLD.hi, t.fillRect(N - i, r - 1, 2, 3), _ === "spear_halberd") {
      const u = N + i * 2;
      for (const M of [-1, 1])
        t.fillStyle = f.K0, t.fillRect(u - i * 3, r + M * 2 - (M < 0 ? 5 : 0), 7, 6), t.fillStyle = f.K2, t.fillRect(u - i * 2, r + M * 2 - (M < 0 ? 3 : 0), 4, 4), t.fillStyle = f.K3, t.fillRect(u + i, r + M * 3 - (M < 0 ? 3 : 0), 2, 4), t.fillStyle = o.hi, t.fillRect(u + i * 2, r + M * 5, 1, 2);
      const D = [1, 1, 2, 2, 1, 1, 1, 1, 0, 0];
      for (let M = 0; M < D.length; M++) {
        const T = N + i * (M + 1), Y = D[M] ?? 0;
        t.fillStyle = f.K0, t.fillRect(T, r - Y - 1, 1, Y * 2 + 3), t.fillStyle = f.K2, t.fillRect(T, r, 1, Y + 1), t.fillStyle = f.K3, t.fillRect(T, r - Y, 1, Y + 1);
      }
      c >= 0.18 && c < 0.72 && X(t, d + i * 2, r, Math.max(2, Math.round(4 * e)), f.K3, f.K0);
      return;
    }
    const w = Math.round(Math.sin(c * 18) * 1.2), E = N - i * 2;
    t.fillStyle = f.K0, t.fillRect(E - i * 4, r + 1, 6, 3), t.fillStyle = o.mid, t.fillRect(E - i * 3, r + 1, 4, 2), t.fillStyle = o.hi, t.fillRect(E - i * 5, r + 2 + w, 3, 1);
    const g = [1, 2, 2, 3, 2, 2, 1, 1, 1, 0];
    for (let u = 0; u < g.length; u++) {
      const D = N + i * (u + 1), M = g[u] ?? 0;
      t.fillStyle = f.K0, t.fillRect(D, r - M - 1, 1, M * 2 + 3);
    }
    for (let u = 0; u < g.length; u++) {
      const D = N + i * (u + 1), M = g[u] ?? 0;
      t.fillStyle = f.K2, t.fillRect(D, r, 1, M + 1), t.fillStyle = f.K3, t.fillRect(D, r - M, 1, M + 1), u >= 7 && (t.fillStyle = o.hi, t.fillRect(D, r, 1, 1));
    }
    c >= 0.18 && c < 0.72 && X(
      t,
      d + i * 2,
      r,
      Math.max(2, Math.round((c < 0.4 ? 4 : 2) * e)),
      f.K3,
      f.K0
    );
  }
  function W(t, Q, F, V, p, c, i, e, f = "") {
    if (p <= 0 || p >= 1) return;
    const o = f || "fist_gauntlet", n = Math.round(Q), G = Math.round(F), k = p < 0.42 ? O(p / 0.42) : p < 0.65 ? 1 : 1 - m((p - 0.65) / 0.35), y = Math.round(n - V * Math.round((1 - k) * 16 + 4)), L = G;
    if (p >= 0.14) {
      const R = l((p - 0.14) / 0.86, 0, 1), a = 1 - R, S = o === "fist_monk" ? [
        { d: 0, rx: 5, ry: 13, col: i.K3 },
        { d: 5, rx: 4, ry: 10, col: i.GOLD.hi },
        { d: 10, rx: 3, ry: 7, col: e.hi }
      ] : [
        { d: 0, rx: 4, ry: 11, col: i.K3 },
        { d: 5, rx: 3, ry: 8, col: e.hi }
      ];
      for (const d of S) {
        const r = Math.max(2, Math.round((d.rx + R * 6) * c)), _ = Math.max(4, Math.round((d.ry + R * 9) * c)), b = n + V * Math.round(d.d + R * 5);
        for (let K = -6; K <= 6; K++) {
          const N = (V > 0 ? 0 : Math.PI) + K * 0.22, w = Math.round(b + Math.cos(N) * r), E = Math.round(G + Math.sin(N) * _);
          a < 0.55 && (K & 1) === 0 || (t.fillStyle = i.K0, t.fillRect(w - 1, E - 1, 3, 3), t.fillStyle = a > 0.45 ? d.col : i.K2, t.fillRect(w, E, 1, 1));
        }
      }
    }
    if (p < 0.82)
      if (o === "fist_monk") {
        const S = y - 3, d = L - 4, r = V > 0 ? S - 5 : S + 7;
        t.fillStyle = i.K0, t.fillRect(r - 1, d + 1, 7, 7), t.fillStyle = i.K3, t.fillRect(r, d + 2, 5, 5), t.fillStyle = i.K2, t.fillRect(r + 1, d + 2, 1, 5), t.fillRect(r + 3, d + 2, 1, 5), t.fillStyle = i.K0, t.fillRect(S - 1, d, 9, 9), t.fillRect(S, d - 1, 7, 11), t.fillStyle = i.GOLD.hi, t.fillRect(S, d, 7, 9), t.fillStyle = i.K3, t.fillRect(V > 0 ? S + 7 - 2 : S, d + 1, 2, 7), t.fillStyle = e.mid, t.fillRect(S + 2, d + 3, 3, 3);
      } else {
        const S = y - 4, d = L - 3, r = V > 0 ? S - 4 : S + 9;
        t.fillStyle = i.K0, t.fillRect(r - 1, d, 6, 7), t.fillStyle = e.dark, t.fillRect(r, d + 1, 4, 5), t.fillStyle = e.hi, t.fillRect(r + (V > 0 ? 2 : 1), d + 1, 1, 5), t.fillStyle = i.K0, t.fillRect(S - 1, d, 11, 7), t.fillRect(S, d - 1, 9, 9), t.fillStyle = o === "fist_claw" ? i.K1 : i.K2, t.fillRect(S, d, 9, 7), t.fillStyle = i.K3, t.fillRect(S + 1, d, 7, 2);
        const _ = V > 0 ? S + 9 - 2 : S + 1;
        if (t.fillStyle = i.K0, t.fillRect(_, d + 2, 1, 1), t.fillRect(_, d + 4, 1, 1), t.fillStyle = i.K3, t.fillRect(V > 0 ? S + 9 - 1 : S, d + 1, 1, 5), o === "fist_claw") {
          const b = V > 0 ? S + 9 : S - 1, K = [
            [-2, 6],
            [0, 8],
            [2, 6]
          ];
          for (const [N, w] of K) {
            const E = b + V * w;
            A(t, b, L + N, E, L + N, i.K0, 3), A(t, b, L + N, E, L + N, i.K3, 1), t.fillStyle = e.hi, t.fillRect(E - V, L + N, 2, 1);
          }
        }
      }
    p < 0.48 && X(t, n + V * 2, G, Math.max(3, Math.round(5 * c)), i.K3, i.K0);
  }
  function q(t, Q, F, V, p, c, i, e, f, o = !1) {
    var E;
    const n = Math.round(Q), G = Math.round(F), k = Math.max(7, Math.round(V)), y = Math.max(8, Math.round(p)), L = c > 0 ? Math.max(-k - 4, -Math.round(k * 0.38)) : -k - 4, R = c < 0 ? Math.min(k + 4, Math.round(k * 0.38)) : k + 4, a = i > 0.56 ? (i - 0.56) / 0.44 : 0, S = c * (o ? 3.8 : 2.7), d = c * (o ? -4.5 : -3.3), r = 1 / k, _ = 1 / y, b = 1 / (k * 0.76), K = 1 / (y * 0.86), N = f.core || e.K3, w = f.outline || ((E = e.OUTLINE) == null ? void 0 : E.ink) || e.K0;
    for (let g = -y - 2; g <= y + 2; g++) {
      const u = g * _;
      if (Math.abs(u) > 1.05) continue;
      const D = u * u, M = g * K * (g * K), T = G + g, Y = Yt[(T % 4 + 4) % 4];
      if (Y)
        for (let z = L; z <= R; z++) {
          const U = (z - S) * r, v = U * U + D;
          if (v <= 1) {
            const I = (z - d) * b, H = I * I + M;
            if (H >= 0.82) {
              const Z = (Y[((n + z) % 4 + 4) % 4] ?? 0) * 0.0625;
              if (a > 0 && Z < a * 1.25) continue;
              v > 0.84 ? t.fillStyle = o ? N : Z > 0.25 ? f.hi : f.mid : H < 0.96 ? t.fillStyle = Z > 0.42 ? f.dark : w : v > 0.62 ? t.fillStyle = N : v > 0.42 ? t.fillStyle = f.hi : t.fillStyle = f.mid, t.fillRect(n + z, T, 1, 1);
            }
          }
        }
    }
  }
  function B(t, Q, F, V, p, c, i, e, f, o = !1, n = "") {
    if (p <= 0.01 || p >= 0.78) return;
    const G = O(l(p / 0.54, 0, 1)), k = i === "blade_axe", y = i === "blade_saber", L = n === "sword_greatsword", R = n === "axe_scythe", a = n === "saber_katana", S = n === "saber_tangdao", d = Math.round(Q - V * Math.round((k || L ? 17 : 13) * c)), r = Math.round(F + Math.round((k ? 2 : 1) * c)), b = Math.round((R ? 27 : k ? 25 : L ? 28 : a || S ? 24 : y ? 21 : 23) * c), K = V > 0 ? -Math.PI * 0.8 : -Math.PI * 0.2, N = V > 0 ? Math.PI * 0.26 : Math.PI * 0.74, w = h(K, N, G), E = Math.cos(w), g = Math.sin(w), u = -g * V, D = E * V, M = Math.round(d + E * Math.round(3 * c)), T = Math.round(r + g * Math.round(3 * c)), Y = Math.round(d + E * b), z = Math.round(r + g * b);
    if (k) {
      const Ee = n || "axe_crescent";
      A(t, M, T, Y, z, e.K0, 3), A(
        t,
        M,
        T,
        Y,
        z,
        Ee === "axe_scythe" ? e.K2 : e.GOLD.dark,
        1
      );
      const de = Math.round(d + E * (b - 4)), Re = Math.round(r + g * (b - 4));
      if (Ee === "axe_scythe") {
        const he = Math.round(de + u * 7 - E * 1), Me = Math.round(Re + D * 7 - g * 1), _e = Math.round(de + u * 12 - E * 6), ie = Math.round(Re + D * 12 - g * 6);
        A(t, de, Re, he, Me, e.K0, 5), A(t, he, Me, _e, ie, e.K0, 3), A(t, de, Re, he, Me, e.K2, 3), A(t, he, Me, _e, ie, e.K2, 1), A(
          t,
          Math.round(de - E),
          Math.round(Re - g),
          Math.round(he - E),
          Math.round(Me - g),
          e.K3,
          1
        ), A(
          t,
          Math.round(he - E),
          Math.round(Me - g),
          _e,
          ie,
          f.hi,
          1
        ), t.fillStyle = e.K0, t.fillRect(Y - 1, z - 1, 3, 3), t.fillStyle = e.GOLD.hi, t.fillRect(Y, z, 1, 1);
        return;
      }
      if (Ee === "axe_double") {
        for (const he of [-1, 1]) {
          for (let Me = -4; Me <= 4; Me++) {
            const _e = (Math.abs(Me) >= 3 ? 7 : 5) + (o ? 1 : 0), ie = Math.abs(Me) >= 3 ? 2 : 0, ae = Math.round(de + E * (Me * 0.72) + u * ie * he), re = Math.round(Re + g * (Me * 0.72) + D * ie * he), se = Math.round(de + E * (Me * 0.96) + u * _e * he), ge = Math.round(Re + g * (Me * 0.96) + D * _e * he);
            A(t, ae, re, se, ge, e.K0, 3);
          }
          for (let Me = -4; Me <= 4; Me++) {
            const _e = (Math.abs(Me) >= 3 ? 6 : 4) + (o ? 1 : 0), ie = Math.abs(Me) >= 3 ? 2 : 0, ae = Math.round(de + E * (Me * 0.72) + u * ie * he), re = Math.round(Re + g * (Me * 0.72) + D * ie * he), se = Math.round(de + E * (Me * 0.96) + u * _e * he), ge = Math.round(Re + g * (Me * 0.96) + D * _e * he);
            A(t, ae, re, se, ge, e.K2, 1), t.fillStyle = Math.abs(Me) <= 2 ? e.K3 : f.hi, t.fillRect(se, ge, 1, 1);
          }
        }
        t.fillStyle = e.GOLD.hi, t.fillRect(de, Re, 2, 2);
        return;
      }
      A(t, de, Re, Math.round(de - u * 4), Math.round(Re - D * 4), e.K0, 3), A(t, de, Re, Math.round(de - u * 4), Math.round(Re - D * 4), e.K3, 1);
      for (let he = -4; he <= 4; he++) {
        const Me = (Math.abs(he) >= 3 ? 8 : 6) + (o ? 1 : 0), _e = Math.abs(he) >= 3 ? 2 : 0, ie = Math.round(de + E * (he * 0.7) + u * _e), ae = Math.round(Re + g * (he * 0.7) + D * _e), re = Math.round(de + E * (he * 0.95) + u * Me), se = Math.round(Re + g * (he * 0.95) + D * Me);
        A(t, ie, ae, re, se, e.K0, 3);
      }
      for (let he = -4; he <= 4; he++) {
        const Me = (Math.abs(he) >= 3 ? 7 : 5) + (o ? 1 : 0), _e = Math.abs(he) >= 3 ? 2 : 0, ie = Math.round(de + E * (he * 0.7) + u * _e), ae = Math.round(Re + g * (he * 0.7) + D * _e), re = Math.round(de + E * (he * 0.95) + u * Me), se = Math.round(Re + g * (he * 0.95) + D * Me);
        A(t, ie, ae, re, se, e.K2, 1), t.fillStyle = Math.abs(he) <= 2 ? e.K3 : f.hi, t.fillRect(re, se, 1, 1), t.fillRect(Math.round(re + u * 0.6), Math.round(se + D * 0.6), 1, 1);
      }
      return;
    }
    if (y) {
      const Ee = n || "saber_scimitar";
      if (Ee === "saber_tangdao") {
        const ae = Math.round(M - E * 5), re = Math.round(T - g * 5);
        A(t, ae, re, M, T, e.K0, 3), A(t, ae, re, M, T, e.RED.dark, 1), A(t, M, T, Y, z, e.K0, 4), A(t, M, T, Y, z, e.K2, 2), A(
          t,
          Math.round(M + u * 0.9),
          Math.round(T + D * 0.9),
          Y,
          z,
          e.K3,
          1
        );
        const se = Math.round(M - u * 2), ge = Math.round(T - D * 2), me = Math.round(M + u * 2), ye = Math.round(T + D * 2);
        A(t, se, ge, me, ye, e.K0, 3), A(t, se, ge, me, ye, e.GOLD.hi, 1);
        const we = Math.round(M + E * 2), De = Math.round(T + g * 2);
        t.fillStyle = e.GOLD.mid, t.fillRect(we - 1, De - 1, 2, 2);
        return;
      }
      if (Ee === "saber_katana") {
        const ae = Math.round(M - E * 6), re = Math.round(T - g * 6);
        A(t, ae, re, M, T, e.K0, 3), A(t, ae, re, M, T, e.K1, 1), t.fillStyle = e.K3, t.fillRect(
          Math.round((ae + M) * 0.5),
          Math.round((re + T) * 0.5),
          1,
          1
        );
        const se = Math.round((M + Y) * 0.5 + u * 1.5), ge = Math.round((T + z) * 0.5 + D * 1.5);
        A(t, M, T, se, ge, e.K0, 3), A(t, se, ge, Y, z, e.K0, 3), A(t, M, T, se, ge, e.K2, 1), A(
          t,
          Math.round(M + u * 0.8),
          Math.round(T + D * 0.8),
          Math.round(se + u * 0.8),
          Math.round(ge + D * 0.8),
          e.K3,
          1
        ), A(t, se, ge, Y, z, e.K3, 1), t.fillStyle = e.K0, t.fillRect(M - 2, T - 2, 5, 5), t.fillStyle = e.GOLD.hi, t.fillRect(M - 1, T - 1, 3, 3), t.fillStyle = e.GOLD.dark, t.fillRect(M, T, 1, 1);
        return;
      }
      const de = Math.round((M + Y) * 0.5 + u * 3.4), Re = Math.round((T + z) * 0.5 + D * 3.4);
      A(t, M, T, de, Re, e.K0, 4), A(t, de, Re, Y, z, e.K0, 4), A(t, M, T, de, Re, e.K2, 2), A(t, de, Re, Y, z, e.K2, 2), A(
        t,
        Math.round(M + u),
        Math.round(T + D),
        Math.round(de + u),
        Math.round(Re + D),
        e.K3,
        1
      ), A(t, Math.round(de + u), Math.round(Re + D), Y, z, e.K3, 1);
      const he = Math.round(M - u * 3), Me = Math.round(T - D * 3), _e = Math.round(M + u * 3), ie = Math.round(T + D * 3);
      A(t, he, Me, _e, ie, e.K0, 3), A(t, he, Me, _e, ie, e.GOLD.hi, 1);
      return;
    }
    const U = n || "sword_knight", v = U === "sword_greatsword" ? 6 : U === "sword_broadsword" || o ? 5 : 4, I = U === "sword_greatsword" ? 4 : U === "sword_broadsword" || o ? 3 : 2, H = U === "sword_broadsword" ? 0.8 : U === "sword_greatsword" ? 0.76 : 0.68, Z = Math.round(h(M, Y, H)), C = Math.round(h(T, z, H));
    A(t, M, T, Z, C, e.K0, v), A(t, Z, C, Y, z, e.K0, 3), A(t, M, T, Z, C, e.K2, I), U === "sword_greatsword" ? (A(
      t,
      Math.round(M + u),
      Math.round(T + D),
      Math.round(Z + u),
      Math.round(C + D),
      e.K3,
      1
    ), A(
      t,
      Math.round(M - u),
      Math.round(T - D),
      Math.round(Z - u),
      Math.round(C - D),
      e.K3,
      1
    ), A(t, M, T, Z, C, e.K1, 1)) : A(t, M, T, Y, z, e.K3, 1);
    const ee = U === "sword_greatsword" ? 7 : U === "sword_broadsword" ? 5 : o ? 6 : 4, x = Math.round(M - u * ee), te = Math.round(T - D * ee), ne = Math.round(M + u * ee), fe = Math.round(T + D * ee);
    A(t, x, te, ne, fe, e.K0, 3), A(
      t,
      x,
      te,
      ne,
      fe,
      U === "sword_broadsword" ? e.K3 : e.GOLD.hi,
      1
    );
    const oe = U === "sword_greatsword" ? 6 : 3, ce = Math.round(M - E * oe), Se = Math.round(T - g * oe);
    U === "sword_greatsword" && (A(t, ce, Se, M, T, e.K0, 3), A(t, ce, Se, M, T, e.GOLD.dark, 1)), t.fillStyle = e.K0, t.fillRect(ce - 1, Se - 1, 3, 3), t.fillStyle = e.GOLD.mid, t.fillRect(ce, Se, 1, 1);
  }
  function J(t, Q, F, V, p, c, i, e, f = 1, o = !1, n = !1, G = "") {
    const k = G || "hammer_maul", y = l(p / 0.56, 0, 1), L = O(y), R = Math.round(Q - V * (o ? 16 : 22) * c), a = Math.round(F - (o ? 26 : n ? 8 : 14) * c), S = Math.round((o ? 28 : 25) * c), d = n ? V > 0 ? Math.PI * 0.32 : Math.PI * 0.68 : V > 0 ? -Math.PI * (o ? 0.96 : 0.86) : -Math.PI * (o ? 0.04 : 0.14), r = n ? V > 0 ? -Math.PI * 0.22 : Math.PI * 1.22 : V > 0 ? 0.14 : Math.PI - 0.14, _ = h(d, r, L), b = Math.round(R + Math.cos(_) * S), K = Math.round(a + Math.sin(_) * S);
    if (p < 0.72) {
      const N = p > 0.44 ? 1 - (p - 0.44) / 0.28 : 1, w = 12;
      for (let E = 0; E <= w; E++) {
        const g = E / w, u = h(d, _, g), D = Math.round(R + Math.cos(u) * S), M = Math.round(a + Math.sin(u) * S), T = Math.max(1, Math.round((1.5 + g * 4.2) * c * N));
        t.fillStyle = i.K0, t.fillRect(D - T - 1, M - T - 1, T * 2 + 2, T * 2 + 2), t.fillStyle = g > 0.72 ? i.K3 : g > 0.38 ? e.hi : e.mid, t.fillRect(D - T, M - T, T * 2, T * 2);
      }
    }
    if (p < 0.8) {
      const N = Math.cos(_), w = Math.sin(_), E = Math.abs(N) >= Math.abs(w) * 0.85;
      P(t, k === "hammer_holy" ? i.GOLD.hi : e.hi, (g) => {
        if (A(g, R, a, b, K, i.K0, 3), A(
          g,
          R,
          a,
          b,
          K,
          k === "hammer_holy" ? i.GOLD.mid : i.GOLD.dark,
          1
        ), g.fillStyle = i.K0, g.fillRect(R - 2, a - 2, 5, 5), g.fillStyle = i.GOLD.hi, g.fillRect(R - 1, a - 1, 3, 3), k === "hammer_mace") {
          const u = Math.max(4, Math.round(4.8 * c));
          g.fillStyle = i.K0, g.fillRect(b - u - 1, K - u + 1, u * 2 + 3, u * 2 - 1), g.fillRect(b - u + 1, K - u - 1, u * 2 - 1, u * 2 + 3), g.fillStyle = i.K1, g.fillRect(b - u, K - u + 1, u * 2 + 1, u * 2 - 1), g.fillStyle = i.K2, g.fillRect(b - u + 1, K - u, u * 2 - 1, u), g.fillStyle = i.K3, g.fillRect(b - 1, K - u + 1, 3, 2);
          const D = u + 2, M = [
            [0, -D],
            [0, D],
            [-D, 0],
            [D, 0],
            [-u, -u],
            [u, -u],
            [-u, u],
            [u, u]
          ];
          for (const [T, Y] of M)
            g.fillStyle = i.K0, g.fillRect(b + T - 1, K + Y - 1, 3, 3), g.fillStyle = T === 0 || Y === 0 ? i.K3 : e.hi, g.fillRect(b + T, K + Y, 1, 1);
        } else if (k === "hammer_holy") {
          const u = Math.round(E ? 5.2 * c : 7.2 * c), D = Math.round(E ? 7.2 * c : 5.2 * c);
          g.fillStyle = i.K0, g.fillRect(b - u - 1, K - D, u * 2 + 3, D * 2 + 1), g.fillRect(b - u, K - D - 1, u * 2 + 1, D * 2 + 3), g.fillStyle = i.GOLD.dark, g.fillRect(b - u, K - D, u * 2 + 1, D * 2 + 1), g.fillStyle = i.GOLD.mid, g.fillRect(b - u + 1, K - D + 1, u * 2 - 1, D * 2 - 1), g.fillStyle = i.GOLD.hi, g.fillRect(b - u + 1, K - D, u * 2 - 1, 2), g.fillStyle = i.K3, g.fillRect(b - 1, K - Math.min(4, D - 1), 3, Math.min(9, D * 2 - 1)), g.fillRect(b - Math.min(4, u - 1), K - 1, Math.min(9, u * 2 - 1), 3);
        } else {
          const u = Math.round(E ? 4.5 * c : 6.5 * c), D = Math.round(E ? 6.5 * c : 4.5 * c);
          g.fillStyle = i.K0, g.fillRect(b - u - 1, K - D, u * 2 + 3, D * 2 + 1), g.fillRect(b - u, K - D - 1, u * 2 + 1, D * 2 + 3), g.fillStyle = i.K1, g.fillRect(b - u, K - D, u * 2 + 1, D * 2 + 1), g.fillStyle = i.K2, g.fillRect(b - u + 1, K - D + 1, u * 2 - 1, D), E ? (g.fillStyle = i.K3, g.fillRect(b - u + 1, K - D, u * 2 - 1, 1), g.fillRect(b - u + 1, K + D, u * 2 - 1, 1), g.fillStyle = i.GOLD.mid, g.fillRect(b - u, K - 1, u * 2 + 1, 3), g.fillStyle = e.hi, g.fillRect(b - u + 1, K, u * 2 - 1, 1)) : (g.fillStyle = i.K3, g.fillRect(b - u, K - D + 1, 1, D * 2 - 1), g.fillRect(b + u, K - D + 1, 1, D * 2 - 1), g.fillStyle = i.GOLD.mid, g.fillRect(b - 1, K - D, 3, D * 2 + 1), g.fillStyle = e.hi, g.fillRect(b, K - D + 1, 1, D * 2 - 1));
        }
      });
    }
    if (p > 0.26) {
      const N = l((p - 0.26) / 0.74, 0, 1);
      $(
        t,
        Q,
        F - 2,
        Math.round((24 + f * 5) * c),
        Math.round(6 * c),
        N,
        i,
        e
      ), N < 0.45 && X(
        t,
        Q,
        F - 8,
        Math.round((6 + f) * c),
        i.K3,
        i.K0
      );
    }
  }
  return {
    drawThrustCone: j,
    drawKineticBurst: W,
    drawCrescentSmear: q,
    drawMeleeWeaponSweep: B,
    drawHammerWeapon: J
  };
}
function On(s) {
  const {
    clamp: l,
    lerp: h,
    easeOutQuad: m,
    easeOutExpo: O,
    makeRng: A,
    drawPxLine: X,
    drawCenteredPxLine: $,
    drawPixelSpark: P,
    drawSolidDiamond: j,
    drawDitheredCloud: W,
    drawShockRing: q,
    drawWith1pxRim: B
  } = s;
  function J(e, f, o, n, G, k, y, L, R = "") {
    const a = R || "bow_recurve", S = a === "bow_short", d = a === "bow_compound", r = Math.round(f + n * ((S ? 9 : 10) - k * 2)), _ = Math.round(o), b = Math.round(l(G, 0, 1) * (S ? 4 : 5)), K = S ? [
      [-1, -6],
      [1, -4],
      [2, -2],
      [3, 0],
      [2, 2],
      [1, 4],
      [-1, 6]
    ] : d ? [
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
    for (const [u, D] of K) {
      const M = r + n * u, T = _ + D;
      e.fillStyle = y.K0, e.fillRect(M - 1, T - 1, 4, 3);
    }
    for (let u = 0; u < K.length; u++) {
      const D = K[u];
      if (!D) continue;
      const [M, T] = D, Y = r + n * M, z = _ + T, U = u === 0 || u === K.length - 1, v = Math.abs(T) <= 1;
      e.fillStyle = U ? y.K3 : v ? L.mid : d ? y.K2 : y.GOLD.dark, e.fillRect(Y, z, 2, 1), !U && !v && (e.fillStyle = d ? y.K3 : y.GOLD.hi, e.fillRect(Y + (n > 0 ? 1 : 0), z, 1, 1));
    }
    if (d)
      for (const u of [-10, 10]) {
        const D = r - n * 2, M = _ + u;
        e.fillStyle = y.K0, e.fillRect(D - 2, M - 2, 5, 5), e.fillStyle = y.GOLD.mid, e.fillRect(D - 1, M - 1, 3, 3), e.fillStyle = y.K3, e.fillRect(D, M, 1, 1);
      }
    const N = K[0];
    if (!N) return;
    const w = N[1], E = r + n * N[0], g = E - n * b;
    if (X(e, E, _ + w + 1, g, _, y.K3, 1), X(e, E, _ - w - 1, g, _, y.K3, 1), G > 0.08) {
      const u = r + n * ((S ? 6 : 7) - Math.round(b * 0.5));
      $(e, g, _, u, _, y.K0, 3), $(e, g, _, u, _, y.K3, 1), e.fillStyle = a === "volley_fire" ? y.RED.mid : L.hi, e.fillRect(u - n, _ - 1, 2, 3), e.fillStyle = y.K3, e.fillRect(u, _, 2, 1);
    }
  }
  function t(e, f, o, n, G, k, y, L, R = "") {
    const a = R || "xbow_heavy", S = a === "xbow_hand", d = a === "xbow_repeater", r = Math.round(f + n * ((S ? 6 : 7) - k * 3)), _ = Math.round(o), b = S ? 10 : 14, K = n > 0 ? r - (S ? 2 : 4) : r - b + (S ? 2 : 4);
    if (e.fillStyle = y.K0, e.fillRect(K - 1, _ - 3, b + 2, 6), e.fillRect((n > 0 ? K : K + b - 4) - 1, _ + 2, 6, 5), e.fillStyle = y.GOLD.dark, e.fillRect(K, _ - 1, b, 3), e.fillStyle = y.GOLD.mid, e.fillRect(n > 0 ? K : K + b - 4, _ + 2, 4, 4), e.fillStyle = y.K2, e.fillRect(K + 2, _ - 2, b - 3, 2), e.fillStyle = y.K3, e.fillRect(K + 3, _ - 2, b - 4, 1), d) {
      const g = n > 0 ? K + 3 : K + 4;
      e.fillStyle = y.K0, e.fillRect(g - 1, _ - 7, 9, 6), e.fillStyle = y.GOLD.mid, e.fillRect(g, _ - 6, 7, 4), e.fillStyle = y.K3, e.fillRect(g + 1, _ - 6, 5, 1);
    }
    const N = r + n * (S ? 5 : 6), w = S ? 5 : 8;
    e.fillStyle = y.K0, e.fillRect(N - 2, _ - w, 5, w * 2 + 1), e.fillRect(N - n * 2 - 1, _ - w - 1, 4, 4), e.fillRect(N - n * 2 - 1, _ + w - 2, 4, 4), e.fillStyle = y.K2, e.fillRect(N - 1, _ - w + 1, 3, w * 2 - 1), e.fillStyle = y.K3, e.fillRect(N + (n > 0 ? 0 : -1), _ - w + 1, 1, w * 2 - 1), e.fillStyle = L.hi, e.fillRect(N - n * 2, _ - w, 2, 2), e.fillRect(N - n * 2, _ + w - 1, 2, 2);
    const E = r + n * (G ? 0 : 4);
    if (X(e, N - n, _ - w + 1, E, _ - 1, y.K3, 1), X(e, N - n, _ + w - 1, E, _ - 1, y.K3, 1), G) {
      const g = N + n * (S ? 4 : 5);
      e.fillStyle = y.K0, e.fillRect(Math.min(E, g) - 1, _ - 3, Math.abs(g - E) + 3, 4), e.fillStyle = y.K3, e.fillRect(Math.min(E, g), _ - 2, Math.abs(g - E) + 1, 2), e.fillStyle = L.hi, e.fillRect(g - n, _ - 2, 2, 2);
    }
  }
  function Q(e, f, o, n, G, k, y, L = "") {
    const R = L || "gun_revolver", a = R === "gun_rifle", S = R === "gun_shotgun" || R === "gunfire_buckshot", d = R === "gunfire_smg", r = R === "gunfire_mg", _ = Math.round(f + n * (7 - G * 3)), b = Math.round(o - G * 2), K = a || r ? 17 : S ? 14 : 13, N = S || r ? 5 : 4, w = n > 0 ? _ : _ - K, E = n > 0 ? _ - 3 : _ - 2;
    if (e.fillStyle = k.K0, e.fillRect(w - 1, b - 4, K + 2, N + 2), e.fillRect(E - 1, b + 1, 6, 7), a || r) {
      const g = n > 0 ? w - 6 : w + K;
      e.fillStyle = k.K0, e.fillRect(g - 1, b - 2, 8, 6), e.fillStyle = k.GOLD.dark, e.fillRect(g, b - 1, 6, 4), e.fillStyle = k.GOLD.mid, e.fillRect(g, b - 1, 6, 1);
    }
    if (e.fillStyle = k.K1, e.fillRect(w, b - 3, K, N), e.fillStyle = k.K2, e.fillRect(w, b - 3, K, 2), e.fillStyle = k.K3, e.fillRect(w + 1, b - 3, K - 2, 1), S)
      e.fillStyle = k.K0, e.fillRect(w + 1, b - 1, K - 2, 1), e.fillStyle = k.GOLD.mid, e.fillRect(n > 0 ? w + 2 : w + K - 7, b, 5, 2);
    else if (d) {
      const g = n > 0 ? w + 5 : w + K - 8;
      e.fillStyle = k.K0, e.fillRect(g - 1, b + 1, 5, 7), e.fillStyle = k.K2, e.fillRect(g, b + 1, 3, 5), e.fillStyle = y.hi, e.fillRect(g + 1, b + 2, 1, 3);
    } else if (r) {
      const g = n > 0 ? w + 4 : w + K - 10;
      e.fillStyle = k.K0, e.fillRect(g - 1, b + 1, 8, 6), e.fillStyle = k.GOLD.dark, e.fillRect(g, b + 2, 6, 4), e.fillStyle = k.GOLD.hi, e.fillRect(g + 1, b + 2, 4, 1);
    } else {
      const g = n > 0 ? w + 1 : w + K - 6;
      e.fillStyle = y.mid, e.fillRect(g, b - 1, 5, 2);
    }
    e.fillStyle = k.K3, e.fillRect(n > 0 ? w + K - 1 : w, b - 4, 1, 1), e.fillStyle = k.GOLD.dark, e.fillRect(E, b + 1, 4, 5), e.fillStyle = k.GOLD.mid, e.fillRect(E + (n > 0 ? 1 : 2), b + 2, 1, 3);
  }
  function F(e, f, o, n, G, k, y, L = "") {
    const R = L || "staff_crescent";
    if (R === "staff_tome") {
      const E = Math.round(f + n * 12), g = Math.round(o - 3 - Math.round(G * 2));
      e.fillStyle = k.K0, e.fillRect(E - 8, g - 5, 17, 11), e.fillStyle = y.dark, e.fillRect(E - 7, g - 4, 15, 9), e.fillStyle = k.K3, e.fillRect(E - 6, g - 4, 5, 7), e.fillRect(E + 2, g - 4, 5, 7), e.fillStyle = k.K2, e.fillRect(E - 6, g + 2, 5, 1), e.fillRect(E + 2, g + 2, 5, 1), e.fillStyle = k.GOLD.hi, e.fillRect(E, g - 4, 1, 8), e.fillStyle = y.mid, e.fillRect(E - 5, g - 3, 3, 1), e.fillRect(E - 5, g - 1, 3, 1), e.fillRect(E + 3, g - 3, 3, 1), e.fillRect(E + 3, g - 1, 3, 1), G > 0.25 && P(e, E, g - 7, 2, y.hi, k.K0);
      return;
    }
    if (R === "staff_scepter") {
      const E = Math.round(f + n * 7), g = Math.round(o + 7), u = Math.round(f + n * 13), D = Math.round(o - 6);
      $(e, E, g, u, D, k.K0, 4), $(e, E, g, u, D, k.GOLD.mid, 2), $(e, E + n, g, u + n, D, k.GOLD.hi, 1), e.fillStyle = k.K0, e.fillRect(u - 5, D - 1, 11, 4), e.fillStyle = k.GOLD.hi, e.fillRect(u - 4, D, 9, 2), j(e, u, D - 4, 4, k, y.hi, y.mid, k.K3);
      return;
    }
    const a = Math.round(f + n * 6), S = Math.round(o + 11), d = Math.round(f + n * 13), r = Math.round(o - 10);
    $(e, a, S, d, r, k.K0, 4), $(e, a, S, d, r, k.GOLD.dark, 2), $(e, a + n, S, d + n, r, k.GOLD.hi, 1), e.fillStyle = k.K0, e.fillRect(a - 2, S - 1, 5, 4), e.fillStyle = y.hi, e.fillRect(a - 1, S, 3, 2);
    const _ = Math.round(h(a, d, 0.78)), b = Math.round(h(S, r, 0.78));
    e.fillStyle = k.K0, e.fillRect(_ - 3, b - 1, 7, 4), e.fillStyle = k.K3, e.fillRect(_ - 2, b, 5, 2), e.fillStyle = k.K0, e.fillRect(_ - n * 5, b + 1, 5, 4), e.fillStyle = y.mid, e.fillRect(_ - n * 4, b + 2, 3, 2), e.fillStyle = y.hi, e.fillRect(_ - n * 5, b + 3, 2, 1);
    const K = d + n, N = r - 3;
    e.fillStyle = k.K0, e.fillRect(K - 5, N - 4, 3, 7), e.fillRect(K + 3, N - 4, 3, 7), e.fillRect(K - 4, N + 2, 9, 3), e.fillStyle = k.GOLD.mid, e.fillRect(K - 4, N - 3, 2, 5), e.fillRect(K + 3, N - 3, 2, 5), e.fillRect(K - 3, N + 2, 7, 2), e.fillStyle = k.GOLD.hi, e.fillRect(K - 4, N - 3, 1, 3), e.fillRect(K + 4, N - 3, 1, 3), e.fillStyle = k.K3, e.fillRect(K - 4, N - 3, 1, 1), e.fillRect(K + 4, N - 3, 1, 1);
    const w = N - 2 - (G > 0.5 ? 1 : 0);
    for (let E = -3; E <= 3; E++) {
      const g = 3 - Math.abs(E);
      e.fillStyle = k.K0, e.fillRect(K - g - 1, w + E, g * 2 + 3, 1), e.fillStyle = E > 0 ? y.dark : y.mid, e.fillRect(K - g, w + E, g * 2 + 1, 1), g >= 1 && E <= 0 && (e.fillStyle = y.hi, e.fillRect(K - g, w + E, g + 1, 1));
    }
    e.fillStyle = k.K3, e.fillRect(K - 1, w - 1, 2, 2);
  }
  function V(e, f, o, n, G, k, y, L, R, a, S = 0, d = 6, r = !0, _ = "") {
    if (y <= 0 || y >= 1) return;
    const b = _ === "volley_fire", K = _ === "volley_pierce" || _ === "bow_compound", N = _ === "bow_short", w = Math.round(f + k * 12), E = Math.round(o - 2 + S), g = Math.round(n - k * 3), u = Math.round(G + S);
    if (r && y < 0.62) {
      const H = y < 0.16 ? 1 - y / 0.16 : 0;
      J(e, f, o - 2, k, 0, H, R, a, _);
    }
    const D = l(y / 0.62, 0, 1), M = m(D), T = Math.round(h(w, g, M)), Y = Math.round(h(E, u, M) - Math.sin(D * Math.PI) * d), z = Math.max(8, Math.round((N ? 10 : K ? 14 : 13) * L)), U = T - k * z, v = D >= 1 ? Math.round(Math.sin(y * 70) * (1 - y) * 2) : 0, I = Y + v;
    $(e, U, I, T, Y, R.K0, K ? 4 : 3), $(
      e,
      U,
      I,
      T,
      Y,
      K ? R.K2 : R.K3,
      K ? 2 : 1
    ), K && $(e, U, I - 1, T, Y - 1, R.K3, 1), e.fillStyle = R.K0, e.fillRect(U - k, I - 2, 4, 5), e.fillStyle = K ? R.GOLD.hi : b ? R.RED.hi : R.K3, e.fillRect(U, I - 2, 2, 1), e.fillRect(U + k, I - 1, 2, 1), e.fillRect(U, I + 2, 2, 1), e.fillRect(U + k, I + 1, 2, 1), b ? (e.fillStyle = R.K0, e.fillRect(T - k * 3, Y - 3, 6, 7), e.fillStyle = R.RED.mid, e.fillRect(T - k * 2, Y - 2, 4, 5), e.fillStyle = R.GOLD.hi, e.fillRect(T - k, Y - 1, 3, 3), e.fillStyle = R.K3, e.fillRect(T, Y, 2, 1), D < 0.92 && (e.fillStyle = R.RED.mid, e.fillRect(T - k * 5, Y - 2, 2, 2), e.fillStyle = R.GOLD.hi, e.fillRect(T - k * 8, Y + 1, 2, 1))) : (e.fillStyle = R.K0, e.fillRect(T - k * 2, Y - 2, 4, 5), e.fillStyle = K ? R.K3 : a.hi, e.fillRect(T - k * 2, Y - 1, 2, 3), e.fillStyle = R.K3, e.fillRect(T - k, Y, 3, 1)), D >= 0.92 && y < 0.85 && P(
      e,
      g,
      u,
      Math.max(2, Math.round(3.5 * L)),
      b ? R.GOLD.hi : a.hi,
      R.K0
    );
  }
  function p(e, f, o, n, G, k, y, L, R, a, S = 0, d = "") {
    if (y <= 0 || y >= 1) return;
    const r = d || "xbow_heavy", _ = r === "xbow_hand", b = r === "xbow_repeater", K = Math.round(f + k * (_ ? 12 : 15)), N = Math.round(o - 2 + S), w = Math.round(n - k * 2), E = Math.round(G + S);
    if (y < 0.72) {
      const u = y < 0.22 ? O(1 - y / 0.22) : 0;
      t(e, f, o - 1, k, !1, u, R, a, r);
    }
    y < 0.16 && P(e, K - k * 2, N, 3, R.GOLD.hi, R.K0);
    const g = b ? [
      { d: 0, dy: -3 },
      { d: 0.16, dy: 3 }
    ] : [{ d: 0, dy: 0 }];
    for (const u of g) {
      const D = l((y - u.d) / (1 - u.d), 0, 1);
      if (D <= 0) continue;
      const M = l(D / 0.48, 0, 1), T = O(M), Y = Math.round(h(K, w, T)), z = Math.round(h(N + u.dy, E + u.dy, T)), U = Math.max(7, Math.round((_ ? 8 : b ? 9 : 11) * L)), v = Y - k * U, I = M >= 1 ? Math.round(Math.sin(D * 90) * (1 - D) * 1.5) : 0, H = z + I;
      if (!_ && M > 0.12 && M < 0.92)
        for (const ee of b ? [4] : [4, 11]) {
          const x = v - k * ee;
          k > 0 && x <= K || k < 0 && x >= K || (e.fillStyle = R.K0, e.fillRect(x - k * 2, z - 3, 4, 7), e.fillStyle = ee === 4 ? R.K3 : a.hi, e.fillRect(x, z - 2, 1, 1), e.fillRect(x + k, z - 1, 1, 3), e.fillRect(x, z + 2, 1, 1));
        }
      const Z = Math.min(v, Y), C = Math.abs(Y - v) + 1;
      if (e.fillStyle = R.K0, e.fillRect(Z - 1, H - 2, C + 2, 5), e.fillStyle = R.K1, e.fillRect(Z, H, C, 2), e.fillStyle = R.K3, e.fillRect(Z, H - 1, C, 1), e.fillStyle = R.K0, e.fillRect(v - k, H - 3, 4, 7), e.fillStyle = R.GOLD.mid, e.fillRect(v, H - 2, 2, 1), e.fillRect(v, H + 2, 2, 1), e.fillStyle = R.K0, e.fillRect(Y - k * 4, H - 3, 6, 7), e.fillStyle = R.K2, e.fillRect(Y - k * 3, H - 2, 3, 5), e.fillStyle = a.hi, e.fillRect(Y - k * 2, H - 1, 3, 3), e.fillStyle = R.K3, e.fillRect(Y - k, H, 3, 1), M >= 0.82 && D < 0.84) {
        const ee = l((D - 0.39) / 0.45, 0, 1);
        q(e, w, E + 14, Math.round(14 * L), 4, ee, R, a), ee < 0.45 && P(e, w, E + u.dy, Math.max(3, Math.round(5 * L)), R.K3, R.K0);
      }
    }
  }
  function c(e, f, o, n, G, k, y, L, R, a, S, d = 3, r = "") {
    if (y <= 0 || y >= 1) return;
    const _ = r || "gun_revolver", b = _ === "gun_rifle", K = _ === "gun_shotgun" || _ === "gunfire_buckshot", N = _ === "gunfire_mg", w = _ === "gunfire_smg", E = A(R ^ 36890), g = y < 0.22 ? O(1 - y / 0.22) : 0;
    y < 0.78 && B(
      e,
      a.K3,
      (H) => Q(H, f, o, k, g, a, S, _)
    );
    const D = Math.round(f + k * ((b || N ? 24 : 20) - g * 3)), M = Math.round(o - 2 - g * 2);
    if (y < (K ? 0.28 : 0.24)) {
      const H = 1 - y / (K ? 0.28 : 0.24), Z = Math.max(3, Math.round(((K ? 5.5 : 4) + 3 * H) * L));
      for (let C = -Z; C <= Z; C++) {
        const ee = Math.max(0, Z - Math.abs(C)), x = ee + Math.round(ee * (K ? 1.1 : 0.8)), te = k > 0 ? D : D - x;
        e.fillStyle = a.K0, e.fillRect(te - 1, M + C, x + 3, 1), e.fillStyle = Math.abs(C) <= 1 ? a.K3 : Math.abs(C) <= Math.ceil(Z * 0.5) ? a.GOLD.hi : S.mid, e.fillRect(te, M + C, x + 1, 1);
      }
    }
    if (y >= 0.08 && y < 0.46) {
      const H = (y - 0.08) / 0.38;
      W(
        e,
        D + k * (2 + H * 4),
        M - 2 - H * 5,
        2 + H * 2.5,
        (1 - H) * 0.62,
        a.K2,
        a.K1
      );
    }
    const T = N ? [-7, 5, -2, 3] : K ? _ === "gunfire_buckshot" ? [-9, -3, 3, 9] : [-7, 0, 7] : b ? [-1, 2] : w ? [-4, 3, -1] : d >= 4 ? [-6, 5, -1] : [-4, 5], Y = T.length, z = K ? 0.04 : N ? 0.14 : w ? 0.16 : 0.21, U = b ? 0.18 : 0.22;
    for (let H = 0; H < Y; H++) {
      const Z = T[H] ?? 0, C = Math.round(n - k * 4 + (H % 2 === 1 ? -2 : 2)), ee = Math.round(G + Z), x = H * z, te = (y - x) / U;
      if (te >= 0 && te < 1) {
        const fe = m(te), oe = Math.round(h(D + k * 2, C, fe)), ce = Math.round(h(M + Math.round(Z * (K ? 0.15 : 0.3)), ee, fe));
        B(e, a.K3, (Se) => {
          const Ee = b ? 6 : K ? 4 : 5, de = k > 0 ? oe - Ee + 1 : oe - 1;
          Se.fillStyle = a.K0, Se.fillRect(de - 1, ce - 2, Ee + 2, 5), Se.fillRect(k > 0 ? de + Ee : de - 2, ce - 1, 2, 3), Se.fillStyle = a.GOLD.mid, Se.fillRect(de, ce - 1, Ee, 3), Se.fillStyle = a.GOLD.hi, Se.fillRect(de, ce - 1, Ee, 1), Se.fillStyle = a.K3, Se.fillRect(k > 0 ? de + Ee - 1 : de - 1, ce - 1, 2, 3), Se.fillStyle = a.RED.mid, Se.fillRect(k > 0 ? de : de + Ee - 1, ce - 1, 1, 3);
        });
      }
      const ne = l((y - (x + U * 0.85)) / 0.26, 0, 1);
      if (ne > 0 && ne < 1)
        if (ne < 0.38)
          P(e, C, ee, Math.max(2, Math.round(4.5 * L)), a.K3, a.K0);
        else {
          const fe = Math.round(3 + ne * 10 * L), oe = (k > 0 ? Math.PI : 0) + (H % 2 === 0 ? -0.65 : 0.65) + (E() - 0.5) * 0.35, ce = Math.round(C + Math.cos(oe) * fe), Se = Math.round(ee + Math.sin(oe) * fe + ne * ne * 6);
          e.fillStyle = a.K0, e.fillRect(ce - 1, Se - 1, 3, 3), e.fillStyle = H % 2 === 0 ? S.hi : a.GOLD.hi, e.fillRect(ce, Se, 1, 1);
        }
    }
    const v = o + 20, I = N ? 3 : Math.min(2, Y);
    for (let H = 0; H < I; H++) {
      const Z = l((y - H * 0.08) / 0.85, 0, 1);
      if (Z <= 0) continue;
      const C = Math.round(f + k * 4 - k * (Z * (14 + H * 5)));
      let ee = M - 3 - Math.sin(Math.min(1, Z * 1.45) * Math.PI) * 8 + Z * Z * 22;
      ee > v && (ee = v - Math.abs(ee - v) * 0.35), e.fillStyle = a.K0, e.fillRect(C - 1, Math.round(ee) - 1, 4, 3), e.fillStyle = a.GOLD.hi, e.fillRect(C, Math.round(ee), 2, 1);
    }
  }
  function i(e, f, o, n, G, k, y, L, R, a = "") {
    if (y <= 0 || y >= 0.98) return;
    const S = a || "thrown_grenade", d = Math.round(f + k * 6), r = Math.round(o - 22), _ = Math.round(n), b = Math.round(G - 8), K = 26, N = (E) => ({
      x: Math.round(h(d, _, E)),
      y: Math.round(h(r, b, E) - Math.sin(E * Math.PI) * K)
    });
    for (let E = 6; E >= 1; E--) {
      const g = Math.max(0, y - E * 0.045), u = N(g), D = Math.max(1, 3 - Math.floor(E * 0.45));
      e.fillStyle = L.K0, e.fillRect(u.x - D - 1, u.y - D - 1, D * 2 + 2, D * 2 + 2), e.fillStyle = E <= 2 ? S === "thrown_flask" ? L.GREEN.hi : S === "thrown_molotov" ? L.GOLD.hi : R.hi : E <= 4 ? R.mid : L.K2, e.fillRect(u.x - D, u.y - D, D * 2, D * 2);
    }
    const w = N(y);
    if (S === "thrown_molotov") {
      e.fillStyle = L.K0, e.fillRect(w.x - 3, w.y - 2, 7, 8), e.fillRect(w.x - 2, w.y - 6, 5, 5), e.fillStyle = L.GOLD.dark, e.fillRect(w.x - 2, w.y - 1, 5, 6), e.fillStyle = L.RED.mid, e.fillRect(w.x - 2, w.y + 1, 5, 4), e.fillStyle = L.K3, e.fillRect(w.x - 1, w.y - 5, 3, 4);
      const E = w.y - 8 - Math.floor(y * 18) % 2;
      e.fillStyle = L.K0, e.fillRect(w.x - 2, E - 1, 5, 4), e.fillStyle = L.RED.mid, e.fillRect(w.x - 1, E, 3, 2), e.fillStyle = L.GOLD.hi, e.fillRect(w.x, E, 1, 2);
    } else if (S === "thrown_flask")
      e.fillStyle = L.K0, e.fillRect(w.x - 4, w.y - 2, 9, 7), e.fillRect(w.x - 3, w.y - 3, 7, 9), e.fillRect(w.x - 2, w.y - 6, 5, 4), e.fillStyle = L.GREEN.dark, e.fillRect(w.x - 3, w.y - 1, 7, 5), e.fillStyle = L.GREEN.mid, e.fillRect(w.x - 2, w.y, 5, 4), e.fillStyle = L.GREEN.hi, e.fillRect(w.x - 2, w.y - 1, 2, 3), e.fillStyle = L.GOLD.mid, e.fillRect(w.x - 1, w.y - 5, 3, 2), e.fillStyle = L.K3, e.fillRect(w.x - 2, w.y - 1, 1, 1);
    else {
      e.fillStyle = L.K0, e.fillRect(w.x - 4, w.y - 3, 9, 7), e.fillRect(w.x - 3, w.y - 4, 7, 9), e.fillStyle = L.K1, e.fillRect(w.x - 3, w.y - 2, 7, 5), e.fillRect(w.x - 2, w.y - 3, 5, 7), e.fillStyle = R.mid, e.fillRect(w.x - 2, w.y - 1, 5, 3), e.fillStyle = L.K3, e.fillRect(w.x - 2, w.y - 3, 3, 1);
      const E = w.y - 5 - Math.floor(y * 18) % 2;
      e.fillStyle = L.GOLD.hi, e.fillRect(w.x, E, 2, 2);
    }
  }
  return {
    drawMaterializedBow: J,
    drawMaterializedCrossbow: t,
    drawMaterializedFirearm: Q,
    drawMaterializedStaff: F,
    drawArrowProjectile: V,
    drawCrossbowBolt: p,
    drawMuzzleScatter: c,
    drawArcLobProjectile: i
  };
}
function In(s) {
  return s === "day" || s === "dusk" || s === "night" || s === "war" ? s : "night";
}
function Et(s, l) {
  const h = String(s || "#181425").replace("#", ""), m = parseInt(h.slice(0, 2), 16) || 24, O = parseInt(h.slice(2, 4), 16) || 20, A = parseInt(h.slice(4, 6), 16) || 37;
  return `rgba(${m},${O},${A},${Math.max(0, Math.min(1, l)).toFixed(3)})`;
}
function Pn(s, l) {
  const { drawCqToxicSplash: h, drawAngularLightning: m } = l, {
    clamp: O,
    lerp: A,
    easeInQuad: X,
    easeOutExpo: $,
    makeRng: P,
    drawPxLine: j,
    drawCenteredPxLine: W,
    drawJaggedLine: q,
    drawPixelSpark: B,
    drawSolidDiamond: J,
    drawShockRing: t,
    drawWith1pxRim: Q
  } = s;
  function F(o, n, G, k, y, L, R, a, S, d = {}) {
    if (L <= 0) return;
    const r = Math.round(G), b = Math.round(k) - 20, K = $(Math.min(1, L * 3));
    if ((d.fade !== void 0 ? d.fade : L > 0.78 ? 1 - (L - 0.78) / 0.22 : 1) <= 0.12) return;
    const w = r + y * (13 + Math.round((1 - K) * 5)), E = Math.round(A(0, 18, O(R, 0, 1))), g = d.variantId || (n === "dome" ? "ward_rhombus" : "shield_kite");
    if (g === "ward_hex") {
      const D = b - 10;
      Q(o, S.hi, (M) => {
        for (let T = 0; T < 21; T++) {
          const Y = D + T, z = Math.min(T, 20 - T), U = z < 5 ? 2 + z : 7, v = w - U, I = U * 2 + 1;
          M.fillStyle = a.K0, M.fillRect(v - 1, Y, I + 2, 1), M.fillStyle = S.mid, M.fillRect(v, Y, I, 1), I > 4 && (M.fillStyle = a.K0, M.fillRect(v + 2, Y, I - 4, 1)), (T === 5 || T === 10 || T === 15) && (M.fillStyle = S.hi, M.fillRect(v + 2, Y, I - 4, 1)), Math.abs(T - E) <= 0 && (M.fillStyle = a.K3, M.fillRect(v + 1, Y, I - 2, 1));
        }
        J(M, w, b, 2, a, a.K3, S.hi);
      });
    } else if (g === "ward_wings")
      Q(o, a.GOLD.hi, (u) => {
        for (const D of [-1, 1])
          for (let M = 0; M < 3; M++) {
            const T = w + D * (4 + M * 2), Y = b - 4 - M * 2;
            u.fillStyle = a.K0, u.fillRect(T - 1, Y - 1, 4, 9 - M), u.fillStyle = M === 2 ? a.K3 : a.GOLD.hi, u.fillRect(T, Y, 2, 7 - M), u.fillStyle = a.GOLD.mid, u.fillRect(T, Y + 4 - M, 2, 3);
          }
        for (let D = -6; D <= 6; D++) {
          const M = Math.max(1, 4 - Math.floor(Math.abs(D) * 0.65));
          u.fillStyle = a.K0, u.fillRect(w - M - 1, b + D, M * 2 + 3, 1), u.fillStyle = a.GOLD.dark, u.fillRect(w - M, b + D, M * 2 + 1, 1), u.fillStyle = Math.abs(D) <= 2 ? a.K3 : a.GOLD.hi, u.fillRect(w - Math.max(0, M - 1), b + D, Math.max(1, M * 2 - 1), 1);
        }
      });
    else if (g === "shield_tower_rect") {
      const D = b - 11, M = 6;
      Q(o, S.hi, (T) => {
        const Y = w - M, z = M * 2 + 1;
        T.fillStyle = a.K0, T.fillRect(Y - 1, D - 1, z + 2, 25), T.fillStyle = a.K2, T.fillRect(Y, D, z, 23), T.fillStyle = a.K1, T.fillRect(Y + 2, D + 2, z - 4, 19), T.fillStyle = a.K0, T.fillRect(w - 4, D + 4, 9, 3), T.fillStyle = a.CYAN.hi, T.fillRect(w - 3, D + 5, 7, 1), T.fillStyle = a.K3, T.fillRect(Y + 1, D + 1, 1, 1), T.fillRect(Y + z - 2, D + 1, 1, 1), T.fillRect(Y + 1, D + 23 - 2, 1, 1), T.fillRect(Y + z - 2, D + 23 - 2, 1, 1), T.fillStyle = S.mid, T.fillRect(Y + 1, b + 1, z - 2, 3), T.fillStyle = a.K3, T.fillRect(Y + 1, D + Math.min(21, E), z - 2, 1);
      });
    } else if (g === "shield_buckler")
      Q(o, S.hi, (D) => {
        for (let M = -7; M <= 7; M++) {
          const T = Math.round(Math.sqrt(Math.max(0, 49 - M * M))), Y = b + M, z = w - T, U = T * 2 + 1;
          D.fillStyle = a.K0, D.fillRect(z - 1, Y, U + 2, 1), D.fillStyle = a.K2, D.fillRect(z, Y, U, 1), U > 4 && (D.fillStyle = a.GOLD.dark, D.fillRect(z + 2, Y, U - 4, 1)), Math.abs(M) <= 1 && (D.fillStyle = S.mid, D.fillRect(z + 1, Y, U - 2, 1));
        }
        D.fillStyle = a.K0, D.fillRect(w - 3, b - 3, 7, 7), D.fillStyle = a.K2, D.fillRect(w - 2, b - 2, 5, 5), D.fillStyle = a.K3, D.fillRect(w - 1, b - 2, 3, 2);
      });
    else if (n === "dome" || g === "ward_rhombus") {
      const D = b - 10;
      Q(o, a.K3, (M) => {
        for (let T = 0; T < 21; T++) {
          const Y = D + T, z = T < 3 ? 3 - T : T > 13 ? Math.floor((T - 13) * 0.82) : 0, U = Math.max(1, 6 - z), v = w - U, I = U * 2 + 1;
          M.fillStyle = a.K0, M.fillRect(v - 1, Y, I + 2, 1), M.fillStyle = a.GOLD.mid, M.fillRect(v, Y, I, 1), I > 4 && (M.fillStyle = a.K1, M.fillRect(v + 2, Y, I - 4, 1)), M.fillStyle = a.GOLD.hi, M.fillRect(y > 0 ? v + I - 2 : v + 1, Y, 1, 1), (T === 2 || Math.abs(T - E) <= 0) && (M.fillStyle = a.K3, M.fillRect(v + 1, Y, Math.max(1, I - 2), 1));
        }
        for (let T = -3; T <= 3; T++) {
          const Y = 3 - Math.abs(T);
          M.fillStyle = a.K0, M.fillRect(w - Y - 1, b + T, Y * 2 + 3, 1), M.fillStyle = Math.abs(T) <= 1 ? a.K3 : a.GOLD.hi, M.fillRect(w - Y, b + T, Y * 2 + 1, 1);
        }
        M.fillStyle = a.K0, M.fillRect(w - 3, D - 1, 7, 1), M.fillRect(w - 1, D + 21, 3, 1);
      });
    } else {
      const D = b - 9;
      Q(o, S.hi, (M) => {
        for (let T = 0; T < 19; T++) {
          const Y = D + T, z = T > 12 ? Math.floor((T - 12) * 0.85) : T === 0 ? 1 : 0, U = Math.max(1, 6 - z), v = w - U, I = U * 2 + 1;
          M.fillStyle = a.K0, M.fillRect(v - 1, Y, I + 2, 1), M.fillStyle = a.K2, M.fillRect(v, Y, I, 1), I > 4 && (M.fillStyle = a.K1, M.fillRect(v + 2, Y, I - 4, 1)), M.fillStyle = S.mid, M.fillRect(w, Y, 1, 1), (T === 7 || T === 8) && (M.fillStyle = S.hi, M.fillRect(v + 1, Y, I - 2, 1)), (T === 1 || Math.abs(T - E) <= 0) && (M.fillStyle = a.K3, M.fillRect(v + 1, Y, Math.max(1, I - 2), 1));
        }
        M.fillStyle = a.K0, M.fillRect(w - 6, D - 1, 13, 1), M.fillRect(w - 1, D + 19, 3, 1);
      });
    }
    d.cracking && (q(o, w - 5, b - 8, w + 5, b + 8, 4, 2, 31249, a.K0, 2), q(o, w - 5, b - 8, w + 5, b + 8, 4, 2, 31249, a.K3, 1));
  }
  function V(o, n, G, k, y, L, R, a, S, d = "") {
    if (R <= 0 || R >= 1) return;
    const r = d || "tether_flail", _ = O(R / 0.72, 0, 1), b = $(Math.sin(_ * Math.PI * 0.85)), K = Math.round(n + L * 4), N = Math.round(G - 18), w = Math.round(A(K + L * 8, k, b)), E = Math.round(A(N - 14, y - 16, b)), g = Math.round((K + w) * 0.5 - L * 4), u = Math.round(Math.min(N, E) - 18 * (1 - b * 0.35));
    if (R < 0.78)
      for (let M = 1; M <= 4; M++) {
        const T = O(b - M * 0.08, 0, 1), Y = Math.round(A(K + L * 8, k, T)), z = Math.round(A(N - 14, y - 16, T) - Math.sin(T * Math.PI) * 8), U = Math.max(1, 3 - Math.floor(M * 0.6));
        o.fillStyle = M === 1 ? S.hi : S.mid, o.fillRect(Y - U, z - U, U * 2 + 1, U * 2 + 1);
      }
    const D = 10;
    for (let M = 0; M < D; M++) {
      const T = M / D, Y = 1 - T, z = Math.round(Y * Y * K + 2 * Y * T * g + T * T * w), U = Math.round(Y * Y * N + 2 * Y * T * u + T * T * E), v = M % 2 === 0, I = v ? 4 : 2, H = v ? 2 : 4;
      o.fillStyle = a.K0, o.fillRect(z - (I >> 1) - 1, U - (H >> 1) - 1, I + 2, H + 2), o.fillStyle = M > 6 ? S.hi : a.K2, o.fillRect(z - (I >> 1), U - (H >> 1), I, H), o.fillStyle = a.K0, o.fillRect(z, U, 1, 1);
    }
    if (r === "tether_kusarigama") {
      W(o, w - L * 2, E + 4, w + L * 2, E - 5, a.K0, 3), W(
        o,
        w - L * 2,
        E + 4,
        w + L * 2,
        E - 5,
        a.GOLD.dark,
        1
      );
      const M = w + L * 2, T = E - 5;
      W(o, M, T, M - L * 7, T - 2, a.K0, 4), W(o, M - L * 7, T - 2, M - L * 9, T + 3, a.K0, 3), W(o, M, T, M - L * 7, T - 2, a.K3, 2), W(o, M - L * 7, T - 2, M - L * 9, T + 3, S.hi, 1);
    } else if (r === "tether_net") {
      const M = Math.round(5 + b * 7);
      for (let Y = -M; Y <= M; Y += 4)
        j(o, w - M, E + Y, w + M, E + Y, a.K0, 2), j(o, w + Y, E - M, w + Y, E + M, a.K0, 2), j(o, w - M, E + Y, w + M, E + Y, a.K2, 1), j(o, w + Y, E - M, w + Y, E + M, a.K3, 1);
      const T = [
        [-M, -M],
        [M, -M],
        [-M, M],
        [M, M]
      ];
      for (const [Y, z] of T)
        o.fillStyle = a.K0, o.fillRect(w + Y - 2, E + z - 2, 5, 5), o.fillStyle = a.GOLD.hi, o.fillRect(w + Y - 1, E + z - 1, 3, 3);
    } else
      o.fillStyle = a.K0, o.fillRect(w - 4, E - 3, 9, 7), o.fillRect(w - 3, E - 4, 7, 9), o.fillStyle = a.K2, o.fillRect(w - 3, E - 2, 7, 5), o.fillRect(w - 2, E - 3, 5, 7), o.fillStyle = a.K3, o.fillRect(w - 2, E - 3, 3, 2), o.fillStyle = S.hi, o.fillRect(w - 4, E - 4, 2, 2), o.fillRect(w + 3, E - 4, 2, 2), o.fillRect(w - 4, E + 3, 2, 2), o.fillRect(w + 3, E + 3, 2, 2);
    b > 0.72 && B(o, w, E, 4, a.K3, a.K0);
  }
  function p(o, n, G, k, y, L, R, a, S, d, r = !1) {
    if (y <= 0 || y >= 1) return;
    const _ = O(y / 0.44, 0, 1), b = X(_), K = Math.round(n - k * 8), N = -10, w = Math.round(n), E = Math.round(G - 6), g = Math.round(A(K, w, b)), u = Math.round(A(N, E, b));
    if (R === "voltaic_arc") {
      const D = a + Math.floor(y * 10) * 23 >>> 0;
      m(
        o,
        n + k * 2,
        0,
        n,
        G - 2,
        D,
        S,
        d,
        !0,
        y,
        {
          segs: 6,
          amp: 6,
          branches: 3
        }
      ), y > 0.22 && y < 0.85 && t(
        o,
        n,
        G - 2,
        Math.round(24 * L),
        6,
        O((y - 0.22) / 0.63, 0, 1),
        S,
        d
      );
      return;
    }
    if (R === "holy_light" || R === "shadow_void") {
      const D = Math.min(
        Math.round((r ? 26 : 22) * L),
        Math.max(12, Math.round(G - 6))
      ), M = Math.round(
        A(Math.min(6, G - 12), G - 2, $(O(y / 0.36, 0, 1)))
      ), T = Math.max(4, M - D);
      if ((y > 0.68 ? 1 - (y - 0.68) / 0.32 : 1) > 0.15 && (o.fillStyle = S.K0, o.fillRect(w - 4, T + 4, 9, D - 7), o.fillRect(w - 3, M - 4, 7, 3), o.fillRect(w - 2, M - 1, 5, 2), o.fillStyle = d.mid, o.fillRect(w - 3, T + 5, 7, D - 9), o.fillStyle = d.hi, o.fillRect(w - 2, T + 5, 5, D - 8), o.fillStyle = S.K3, o.fillRect(w - 1, T + 5, 2, D - 4), o.fillStyle = S.K0, o.fillRect(w - 8, T + 2, 17, 5), o.fillRect(w - 2, T - 4, 5, 7), o.fillStyle = R === "holy_light" ? S.GOLD.mid : d.dark, o.fillRect(w - 7, T + 3, 15, 3), o.fillStyle = S.K3, o.fillRect(w - 6, T + 3, 13, 1), o.fillRect(w - 1, T - 3, 2, 5)), y >= 0.28) {
        const z = O((y - 0.28) / 0.72, 0, 1);
        t(o, w, G - 2, Math.round(24 * L), 6, z, S, d), z < 0.45 && B(o, w, G - 5, Math.round(6 * L), S.K3, S.K0);
      }
      return;
    }
    if (R === "cryo_shard") {
      const D = Math.round(A(4, G - 1, $(O(y / 0.4, 0, 1)))), M = Math.round(20 * L), T = Math.round(5 * L);
      if (y < 0.78)
        for (let Y = 0; Y < M; Y++) {
          const z = Math.max(0, Math.round(Y / M * T)), U = D - Y;
          o.fillStyle = S.K0, o.fillRect(w - z - 1, U, z * 2 + 3, 1), o.fillStyle = d.mid, o.fillRect(w - z, U, z * 2 + 1, 1), z > 0 && (o.fillStyle = d.hi, o.fillRect(w - z, U, z, 1)), o.fillStyle = S.K3, o.fillRect(w - Math.floor(z * 0.5), U, 1, 1);
        }
      if (y >= 0.34) {
        const Y = O((y - 0.34) / 0.66, 0, 1);
        t(o, w, G - 2, Math.round(22 * L), 5, Y, S, S.CYAN);
      }
      return;
    }
    if (y < 0.5) {
      const D = Math.round(A(5, 14, b) * L);
      o.fillStyle = S.K0, o.fillRect(w - D, G - 2, D * 2, 3);
    }
    if (R === "caustic_mist") {
      y < 0.48 && (o.fillStyle = S.K0, o.fillRect(g - 4, u - 6, 9, 10), o.fillRect(g - 2, u - 9, 5, 4), o.fillStyle = S.GREEN.dark, o.fillRect(g - 3, u - 5, 7, 8), o.fillStyle = S.GREEN.mid, o.fillRect(g - 2, u - 3, 5, 6), o.fillStyle = S.GREEN.hi, o.fillRect(g - 2, u - 4, 2, 5), o.fillStyle = S.GOLD.mid, o.fillRect(g - 1, u - 8, 3, 2), o.fillStyle = S.K3, o.fillRect(g - 2, u - 3, 1, 2)), y >= 0.38 && h(
        o,
        w,
        G,
        O((y - 0.38) / 0.62, 0, 1),
        L * 1.1,
        a ^ 1105,
        S
      );
      return;
    }
    if (R === "thermal_flame" || R === "thermal_smoke") {
      if (y < 0.52) {
        o.fillStyle = S.K0, o.fillRect(g - 5, u - 10, 11, 5), o.fillStyle = S.RED.mid, o.fillRect(g - 4, u - 9, 3, 3), o.fillRect(g + 2, u - 9, 3, 3);
        const D = Math.max(5, Math.round((r ? 7 : 6) * L));
        o.fillStyle = S.K0, o.fillRect(g - D - 1, u - D + 2, D * 2 + 3, D * 2 - 3), o.fillRect(g - D + 2, u - D - 1, D * 2 - 3, D * 2 + 3), o.fillStyle = S.K1, o.fillRect(g - D, u - D + 2, D * 2 + 1, D * 2 - 3), o.fillRect(g - D + 2, u - D, D * 2 - 3, D * 2 + 1), o.fillStyle = S.RED.mid, o.fillRect(g - D + 2, u - 1, D * 2 - 3, 2), o.fillRect(g - 1, u - D + 2, 2, D * 2 - 3), o.fillStyle = S.GOLD.hi, o.fillRect(g - 2, u - 2, 5, 5), o.fillStyle = S.K3, o.fillRect(g - 1, u + D - 3, 3, 2);
      }
    } else if (y < 0.56) {
      const D = Math.round((r ? 9 : 8) * L), M = Math.round(5 * L);
      o.fillStyle = S.K0, o.fillRect(g - 2, u - M - 13, 5, 14), o.fillStyle = S.GOLD.dark, o.fillRect(g - 1, u - M - 12, 3, 12), o.fillStyle = S.GOLD.hi, o.fillRect(g - 1, u - M - 12, 1, 12), o.fillStyle = S.K0, o.fillRect(g - D - 1, u - M, D * 2 + 3, M * 2 + 1), o.fillRect(g - D, u - M - 1, D * 2 + 1, M * 2 + 3), o.fillStyle = S.K1, o.fillRect(g - D, u - M, D * 2 + 1, M * 2 + 1), o.fillStyle = S.K2, o.fillRect(g - D + 1, u - M, D * 2 - 1, M), o.fillStyle = S.K3, o.fillRect(g - D + 1, u - M, D * 2 - 1, 1), o.fillStyle = d.hi, o.fillRect(g - 2, u - M + 1, 5, M * 2 - 1), o.fillStyle = S.K3, o.fillRect(g - D + 2, u + M - 1, D * 2 - 3, 1);
    }
    if (y >= 0.38) {
      const D = O((y - 0.38) / 0.62, 0, 1);
      t(o, w, G - 2, Math.round(25 * L), 6, D, S, d), D < 0.42 && B(o, w, G - 6, Math.round(6 * L), S.K3, S.K0);
    }
  }
  function c(o, n, G, k, y, L, R, a) {
    var K, N, w, E, g;
    const S = In(y == null ? void 0 : y.atmo), d = (K = R.DIORAMA) != null && K.atmo ? R.DIORAMA.atmo[S] || R.DIORAMA.atmo.night : null, r = (d == null ? void 0 : d.haze) || R.K2, _ = 0.78 + 0.22 * Math.sin(L * 2.1);
    o.save(), o.fillStyle = Et(r, 0.11 * _), o.fillRect(0, Math.max(2, k - 4), n, 4), o.fillStyle = Et(r, 0.08 * _), o.fillRect(0, k, n, 4);
    const b = a ?? null;
    if (b != null && b.active && typeof b.focusX == "number") {
      const u = Math.round(b.focusX), D = Math.round(b.focusY ?? k + 12), M = ((N = b.ramp) == null ? void 0 : N.hi) || ((w = b.tone) == null ? void 0 : w.hi) || R.GOLD.hi, T = ((E = b.ramp) == null ? void 0 : E.mid) || ((g = b.tone) == null ? void 0 : g.mid) || R.GOLD.mid, Y = O(b.intensity ?? 0.5, 0.15, 1), z = Math.round(15 + Y * 14), U = 4, v = 0.16 * Y * (0.85 + 0.15 * Math.sin(L * 7.5));
      o.fillStyle = Et(T, v);
      for (let I = -U; I <= U; I++) {
        const H = Math.round(
          z * Math.sqrt(Math.max(0, 1 - I * I / ((U + 0.4) * (U + 0.4))))
        );
        H > 0 && o.fillRect(u - H, D - 2 + I, H * 2, 1);
      }
      if (b.mode === "windup" || b.mode === "support") {
        const I = Math.round(11 + (b.windP ?? 0.5) * 9), H = D - 1;
        o.fillStyle = Et(M, 0.45 * Y);
        for (let Z = 0; Z < 16; Z++) {
          const C = Z / 16 * Math.PI * 2 + L * 2.4, ee = Math.round(u + Math.cos(C) * I), x = Math.round(H + Math.sin(C) * 3);
          o.fillRect(ee, x, 2, 1);
        }
      }
    }
    o.restore();
  }
  function i(o, n, G, k, y, L, R, a, S, d, r = !1) {
    const _ = {
      core: (d == null ? void 0 : d.core) ?? "#fffdf2",
      hi: (d == null ? void 0 : d.hi) ?? "#ffe57f",
      mid: (d == null ? void 0 : d.mid) ?? "#e0a238",
      dark: (d == null ? void 0 : d.dark) ?? "#8a5223",
      outline: (d == null ? void 0 : d.outline) ?? "#1e162b"
    }, b = _.outline || "#1e162b", K = $(O(R / 0.55, 0, 1));
    if (R < 0.58) {
      const u = Math.round((8 + K * (r ? 24 : 18)) * S);
      if (f(o, k, y, u, _.hi, _.mid, 2, b), r && R > 0.08) {
        const D = Math.round((4 + K * 14) * S);
        f(o, k, y, D, _.core, _.hi, 1, b);
      }
    }
    R < 0.3 && B(
      o,
      k,
      y,
      Math.round((r ? 10 : 7) * S * (1 - R / 0.3)),
      _.core,
      b
    );
    const N = $(O(R / 0.78, 0, 1)), w = R * R, E = P((a ^ 1597463007) >>> 0), g = r ? 18 : 12;
    for (let u = 0; u < g; u++) {
      const D = (E() - 0.5) * 1.85, M = (L > 0 ? 0 : Math.PI) + D, T = ((r ? 28 : 20) + E() * 42) * S, Y = Math.round(k + Math.cos(M) * T * N), z = Math.round(y + Math.sin(M) * T * 0.62 * N + w * 12 * S);
      if (Y < 2 || Y > n - 3 || z < 2 || z > G - 3) continue;
      const U = u % 3 === 0;
      o.fillStyle = b, o.fillRect(Y - 1, z - 1, U ? 4 : 3, U ? 4 : 3), o.fillStyle = u % 2 === 0 ? _.mid : _.dark, o.fillRect(Y, z, U ? 2 : 1, U ? 2 : 1), o.fillStyle = u % 3 === 0 ? _.core : _.hi, o.fillRect(Y, z, 1, 1);
    }
  }
  function e(o, n, G, k, y, L, R) {
    var w, E;
    if (!L || L.vigAlpha <= 0.01) return;
    const a = (w = R.DIORAMA) != null && w.atmo ? R.DIORAMA.atmo.night : null, S = (a == null ? void 0 : a.vigTint) || "#101426", d = O(L.vigAlpha, 0, 0.52);
    o.save();
    const r = O(Math.round(k), Math.round(n * 0.15), Math.round(n * 0.85)), _ = O(Math.round(y), Math.round(G * 0.25), Math.round(G * 0.8)), b = Math.max(24, Math.round(Math.min(n, G) * 0.3)), K = Math.max(b + 24, Math.round(Math.hypot(n, G) * 0.62)), N = o.createRadialGradient(r, _, b, r, _, K);
    if (N.addColorStop(0, Et(S, 0)), N.addColorStop(0.55, Et(S, d * 0.45)), N.addColorStop(1, Et(S, d)), o.fillStyle = N, o.fillRect(0, 0, n, G), L.letterboxAmt > 0.05) {
      const g = G <= 160 ? 6 : 10, u = Math.max(2, Math.round(g * O(L.letterboxAmt, 0, 1)));
      o.fillStyle = Et(S, 0.88), o.fillRect(0, 0, n, u), o.fillRect(0, G - u, n, u);
      const D = ((E = L.ramp) == null ? void 0 : E.hi) || R.GOLD.hi;
      o.fillStyle = Et(D, 0.55 * O(L.letterboxAmt, 0, 1)), o.fillRect(0, u, n, 1), o.fillRect(0, G - u - 1, n, 1);
    }
    o.restore();
  }
  function f(o, n, G, k, y, L, R, a) {
    if (k < 2) return;
    const S = Math.round(n), d = Math.round(G), r = Math.max(18, Math.round(k * 4.5)), _ = Math.max(1, Math.round(R));
    for (let b = 0; b < r; b++) {
      const K = b / r * Math.PI * 2, N = Math.round(S + Math.cos(K) * k), w = Math.round(d + Math.sin(K) * k * 0.72);
      o.fillStyle = a, o.fillRect(N - 1, w - 1, _ + 2, _ + 2), o.fillStyle = Math.sin(K) > 0 ? y : L, o.fillRect(N, w, _, _);
    }
  }
  return {
    drawWrapShield: F,
    drawTetherLash: V,
    drawSkyDropWeapon: p,
    drawHd2dAtmosphere: c,
    drawElementalShatterShards: i,
    drawHd2dImpactVignette: e
  };
}
function Bn(s) {
  const l = On(s), h = An(s), m = Tn(s), O = Pn(s, {
    drawCqToxicSplash: m.drawCqToxicSplash,
    drawAngularLightning: m.drawAngularLightning
  });
  return {
    ...l,
    ...h,
    ...m,
    ...O
  };
}
const nl = "8.1.0-atomic-aligned", ol = Object.freeze({
  self_apply: "自用补给",
  field_deploy: "场地部署",
  thrown_attack: "投掷辅助"
}), al = Object.freeze({
  ordered: "整齐队列",
  scattered: "散乱群聚"
}), sl = Object.freeze({
  realistic: "纯写实",
  fantasy: "原生西幻"
}), rl = Object.freeze({
  cold_steel: "冷兵写实",
  modern_tactical: "现代战术",
  wilderness: "荒野搏杀",
  high_fantasy: "剑与魔法",
  dark_fantasy: "暗黑西幻"
}), Nn = [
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
], Gn = [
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
], fi = {
  label: "剑·弧斩",
  form: "斩击",
  trajectory: "close_slash",
  material: "steel",
  cadence: "standard",
  toneKey: "RED",
  iconKey: "sword"
}, Ut = Object.freeze({
  blade_sword: fi,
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
}), wi = Object.freeze({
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
    {
      id: "bow_recurve",
      label: "反曲长弓",
      isDefault: !0,
      re: /反曲弓|长弓|木弓|精灵弓|弓箭/
    },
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
    {
      id: "xbow_hand",
      label: "单手袖弩",
      isDefault: !1,
      re: /袖弩|手弩|轻弩|短弩|暗弩|腕弩/
    },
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
    {
      id: "volley_feathered",
      label: "羽箭齐射",
      isDefault: !0,
      re: /羽箭|箭雨|箭矢齐射|万箭/
    },
    {
      id: "volley_fire",
      label: "火箭齐射",
      isDefault: !1,
      re: /火箭|火矢|燃箭|焰箭|流火箭雨/
    },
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
}), cl = /* @__PURE__ */ new Map();
for (const [s, l] of Object.entries(wi))
  for (const h of l)
    cl.set(h.id, { weaponKey: s, ...h });
const $i = /(?:长|战|标|骑|铁|钢|短|投|刺|银|红缨|龙|马|重)枪/, Hn = /霰弹|步枪|手枪|左轮|冲锋枪|机枪|狙击|火枪|枪管|枪械|弹匣|弹药|口径|实弹|点射|扫射|连射|枪击|火器|火铳/, $n = [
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
], Vi = [
  { elem: "火", re: /烈焰|炽炎|火焰|火球|爆燃|焚烧|灼烧|燃爆|燃烧瓶|火药|手雷|炸弹|爆破/i },
  { elem: "冰", re: /寒冰|冰霜|冰刺|冰锥|冻结|极寒|冰封|霜冻/i },
  { elem: "雷", re: /雷霆|天雷|落雷|电弧|闪电|雷电|高压电|雷击/i },
  { elem: "毒", re: /剧毒|毒液|毒雾|毒气|腐蚀|酸液|毒针|毒镖|瘟疫|瘴气/i },
  { elem: "光", re: /圣光|圣辉|审判|神圣|耀斑|净世|圣愈/i },
  { elem: "暗", re: /暗影|幽影|死灵|亡灵|诅咒|虚空|深渊|噬魂/i },
  { elem: "精神", re: /精神|心灵|恐惧|噩梦|震慑|威慑|理智/i }
], fl = {
  realistic: "steel",
  fantasy: "steel",
  toneKey: null
}, Vn = Object.freeze({
  无: fl,
  火: { realistic: "thermal_smoke", fantasy: "thermal_flame", toneKey: "RED" },
  冰: { realistic: "steel", fantasy: "cryo_shard", toneKey: "CYAN" },
  雷: { realistic: "kinetic_shock", fantasy: "voltaic_arc", toneKey: "CYAN" },
  毒: { realistic: "caustic_mist", fantasy: "caustic_mist", toneKey: "GREEN" },
  光: { realistic: "steel", fantasy: "holy_light", toneKey: "GOLD" },
  暗: { realistic: "kinetic_shock", fantasy: "shadow_void", toneKey: "VIOLET" },
  精神: { realistic: "kinetic_shock", fantasy: "shadow_void", toneKey: "VIOLET" }
}), Qt = Object.freeze([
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
]), Yn = Qt[1] ?? {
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
function hl(s, l) {
  const h = String(s.matchRegex || "").trim();
  if (!h) return !1;
  try {
    return new RegExp(h, "i").test(l);
  } catch {
    return l.includes(h);
  }
}
function jn(s, l) {
  const h = String(s).trim(), m = String(l || "").trim(), O = `${h} ${m}`.trim(), A = h.match(/R\s*0*(\d+)|第\s*(\d+)\s*回合/i), X = A ? ue(A[1] || A[2], 1) : 1;
  let $ = "neutral";
  /我方先攻|主角先攻|友方先攻|先手/.test(O) ? $ = "ally" : /敌方先攻|敌人先攻|后手|敌先攻/.test(O) && ($ = "foe");
  const P = `R${String(X).padStart(2, "0")}`;
  return {
    num: X,
    tag: P,
    roundNum: X,
    roundTag: P,
    initiativeSide: $,
    initiativeLabel: $ === "ally" ? "我方先攻" : $ === "foe" ? "敌方先攻" : ""
  };
}
function Xn(s, l, h = {}) {
  const m = String(l || "");
  let O = h.sizeClass || "standard";
  h.sizeClass || (s === "boss" || /巨型|重型|首领|统帅|巨龙|巨兽|霸主|巨像|BOSS/i.test(m) ? O = "colossal" : /小型|微型|斥候|侦察犬|幼/.test(m) && (O = "compact"));
  let A = h.altitude || "ground";
  return !h.altitude && /空中|飞行|浮空|悬浮|飞龙|狮鹫|鹰|翼|幽灵/.test(m) && (A = "airborne"), { sizeClass: O, altitude: A };
}
function Fn(s, l, h, m) {
  return m === "ordered" || m === "scattered" ? m : s === "beast" || /兽潮|兽群|虫群|狼群|犬群|暴徒|帮派|杂兵|匪群|散兵|哥布林群/.test(h) ? "scattered" : /小队|民兵|亲卫|骑兵|突击队|警卫|卫队|联队|方阵|军阵|步兵|列阵|骑士团/.test(h) || l ? "ordered" : "scattered";
}
function pt(s, l, h, m, O, A = {}) {
  var D;
  const X = String(m || "").trim(), $ = !!A.isHero, P = String(A.roleEntry || ""), j = X.match(/数量\s*[:：]\s*(\d+)\s*\/\s*(\d+)/), W = j ? ue(j[1], 1) : A.countCur || 1, q = j ? ue(j[2], 1) : A.countMax || 1, B = !!A.isSwarm || q >= 3 || /群|集群|编队|小队|亲卫|民兵|潮|方阵|骑士团/.test(h), J = X.match(/HP\s*[:：]\s*(-?\d+)\s*\/\s*(\d+)/i), t = J ? Math.max(1, ue(J[2], 40)) : Math.max(1, ue(A.fallbackMaxHp, 40)), Q = J ? s.clamp(ue(J[1], t), 0, t) : s.clamp(ue(A.fallbackHp, t), 0, t), F = X.match(/AC\s*[:：]?\s*(\d+)/i) || P.match(/AC\s*[:：]?\s*(\d+)/i), V = X.match(/(?:异常\s*)?DC\s*[:：]?\s*(\d+)/i) || P.match(/DC\s*[:：]?\s*(\d+)/i), p = X.match(/状态\s*[:：]\s*([^|｜]+)/), c = X.match(/动作\s*[:：]\s*([^|｜]+)/), i = c != null && c[1] ? c[1].trim() : "", e = on(p != null && p[1] ? p[1] : A.fallbackTag || ""), f = X.match(/护盾\s*[:：]?\s*(\d+)/), o = X.match(/(?:载具|外甲|耐久)\s*[:：]?\s*(\d+)/), n = ue($ ? A.heroShield : f ? f[1] : A.fallbackShield, 0), G = ue($ ? A.heroVehicle : o ? o[1] : A.fallbackVehicle, 0), k = `${h} ${X}`, y = /倒地|濒死/.test(k), L = !!P, R = /造物|召唤|蒸汽|发条|齿轮|炮台|机关|器械|魔像|骷髅|史莱姆|兽群|狼群|犬群|虫群|哥布林/.test(
    k
  ), a = O === "ally" && B && !R && /小队|民兵|亲卫|骑兵|突击队|警卫|佣兵|联队|卫队|方阵|骑士团/.test(k), S = $ || O === "ally" && (L || y || a) || O === "ally" && !A.hasRolesRoot && !R && !B && A.isSentient !== !1, d = `${h} ${X} ${P} ${A.weaponText || ""} ${A.armorText || ""}`, r = vt(d, G > 0), { sizeClass: _, altitude: b } = Xn(r, d, A), K = B ? Fn(r, S, d, A.stackStyle || A.swarmProfile) : null, N = Si(d);
  let w = F ? ue(F[1], 12) : ue(A.fallbackAc, 0);
  w || (w = r === "armored" || r === "mech" || r === "boss" ? 16 : 13);
  const E = ue(V ? V[1] : A.fallbackDc, 11);
  let g = {
    id: A.id || `${O}_${h}`,
    name: h,
    side: O,
    isHero: $,
    isSentient: S,
    zeroHpBehavior: S ? "downed" : "disintegrate",
    isSwarm: B,
    stackStyle: K,
    stackStyleLabel: K ? al[K] : "",
    countCur: W,
    countMax: B ? s.clamp(Math.max(3, q), 3, 5) : q,
    swarmState: e.swarmState,
    hp: Q,
    maxHp: t,
    hpPct: Math.round(Q / t * 100),
    shield: n,
    vehicle: G,
    ac: w,
    dc: E,
    archetype: r,
    sizeClass: B ? "standard" : _,
    altitude: b,
    qualityTier: N.tier,
    statuses: e.tags,
    actionPipe: i,
    weaponText: A.weaponText || "",
    armorText: A.armorText || "",
    roleText: P,
    hasDebuff: !!A.hasDebuff || e.tags.some((M) => M.kind === "dot" || M.kind === "cc" || M.kind === "debuff"),
    baselineLow: !!A.baselineLow || Q > 0 && Q / t <= 0.3,
    seed: s.hash32(`${A.seedSalt || 1}|${O}|${h}`)
  };
  const u = (D = l == null ? void 0 : l.resolveUnitVisual) == null ? void 0 : D.call(l, g, d);
  return u && s.isObj(u) && (g = { ...g, ...u }), g;
}
function dl(s) {
  const h = String(s || "").replace(/<\/?fight>/gi, "").trim().split(/\r?\n/).map((A) => A.trim()).filter(Boolean), m = { type: "combat", round: "R01", init: "", actions: [], statuses: [], rawLines: h }, O = (A, X) => {
    const $ = A.split(/[|｜]/).map((P) => P.trim()).filter(Boolean);
    for (const P of $) {
      const j = P.match(
        /^(.+?)\s+HP\s*[:：]?\s*(-?\d+)\s*\/\s*(\d+)(?:\s*[[【(（]([^\]】)）]+)[\]】)）])?/i
      );
      j != null && j[1] && m.statuses.push({
        side: X,
        actorName: j[1].trim(),
        hp: ue(j[2], 0),
        maxHp: Math.max(1, ue(j[3], 1)),
        tag: (j[4] || "").trim()
      });
    }
  };
  for (const A of h) {
    const X = A.match(/^(我方状态|敌方状态)\s*[:：]\s*(.+)$/);
    if (X != null && X[2]) {
      O(X[2].trim(), X[1] === "我方状态" ? "ally" : "foe");
      continue;
    }
    const $ = A.split(/[|｜]/).map((W) => W.trim()).filter(Boolean), P = {};
    for (const W of $) {
      const q = W.search(/[:：]/);
      q > 0 && (P[W.slice(0, q).trim()] = W.slice(q + 1).trim());
    }
    if (P.类型) {
      m.type = /战斗/.test(P.类型) ? "combat" : "check", P.回合 && (m.round = P.回合), P.先攻 && (m.init = P.先攻);
      continue;
    }
    const j = Object.keys(P).find(
      (W) => /我方动作|主角动作|友方动作|敌方反击|敌方动作|状态结算|持续结算|场地触发|行动/.test(W)
    );
    if (j) {
      const W = /敌方/.test(j), q = /友方/.test(j), B = /状态结算|持续结算/.test(j), J = P[j] || "";
      m.actions.push({
        side: W ? "foe" : "ally",
        isCompanion: q,
        isDotTick: B,
        actorName: "",
        move: J,
        roll: P.检定 || P.公式 || (B ? "持续结算" : ""),
        result: P.结果 || (B ? "持续结算" : ""),
        dmg: P.伤害 || P.效果 || P.恢复 || "0"
      });
    }
  }
  return m;
}
function hi(s, l) {
  return s != null && s.isSwarm ? l <= 0 ? 0 : Math.max(1, Math.ceil(l / Math.max(1, s.maxHp) * Math.max(3, s.countMax))) : l > 0 ? 1 : 0;
}
function ul(s, l, h) {
  const m = String(l || "");
  let O = 0, A = 0;
  const X = [], $ = {
    cold_steel: 0,
    modern_tactical: 0,
    wilderness: 0,
    high_fantasy: 0,
    dark_fantasy: 0
  };
  for (const B of Nn)
    B.re.test(m) && (O += B.w, $[B.sub] += B.w, X.push(`+${B.w}:${B.tag}`));
  for (const B of Gn)
    B.re.test(m) && (A += B.w, $[B.sub] += B.w, X.push(`+${B.w}:${B.tag}`));
  let P = "realistic";
  h === "realistic" || h === "fantasy" ? P = h : P = O > A ? "fantasy" : "realistic";
  const j = P === "fantasy" ? $.dark_fantasy > $.high_fantasy ? "dark_fantasy" : "high_fantasy" : $.modern_tactical >= $.cold_steel && $.modern_tactical >= $.wilderness && $.modern_tactical > 0 ? "modern_tactical" : $.wilderness > $.cold_steel ? "wilderness" : "cold_steel", W = O + A, q = W === 0 ? 0.5 : s.clamp(Math.abs(O - A) / Math.max(1, W), 0.5, 1);
  return {
    worldDomain: P,
    worldDomainLabel: sl[P],
    domainSubTone: j,
    domainSubToneLabel: rl[j],
    fanScore: O,
    realScore: A,
    confidence: Number(q.toFixed(2)),
    signals: X.slice(0, 5)
  };
}
function ml(s, l) {
  const h = String(l || "");
  if (h) {
    const m = s.findActiveWeaponVariant(h);
    if (m)
      return {
        weaponKey: m.parentWeaponKey || "blade_sword",
        id: m.id,
        label: m.label,
        isCustom: !0,
        customVariant: m
      };
  }
  return cl.get(h) || null;
}
function yl(s, l, h, m, O = 0) {
  const A = String(h || ""), X = s.getActiveWeaponVariants(l);
  for (const j of X)
    if (hl(j, A))
      return { id: j.id, label: j.label, explicit: !0, isCustom: !0, customVariant: j };
  const $ = wi[l];
  if (!$ || $.length === 0) return { id: "", label: "", explicit: !1 };
  for (const j of $)
    if (!j.isDefault && j.re.test(A))
      return { id: j.id, label: j.label, explicit: !0 };
  for (const j of $)
    if (j.isDefault && j.re.test(A))
      return { id: j.id, label: j.label, explicit: !0 };
  const P = $.find((j) => j.isDefault) ?? $[0];
  if (!P) return { id: "", label: "", explicit: !1 };
  if (m === "fantasy" && l === "blunt_hammer" && /圣|光|骑士/.test(A)) {
    const j = $.find((W) => W.id === "hammer_holy");
    if (j) return { id: j.id, label: j.label, explicit: !0 };
  }
  return { id: P.id, label: P.label, explicit: !1 };
}
function qt(s, l, h) {
  const m = String(l || ""), O = h === "fantasy", A = Hn.test(m) && !$i.test(m), X = /弩|连弩|重弩|手弩/.test(m), $ = /弓|箭|箭矢|箭雨|火矢|钢矢|穿甲矢/.test(m) && !X, P = O && /法杖|魔杖|权杖|法典|魔导书|法书|圣典|典籍|卷轴|法术|魔法|火球|寒冰箭|奥术|圣光|咏唱|魔导/.test(
    m
  ), j = /斧|镰/.test(m), W = /刀|匕首|弯刀|短刃|爪|咬|抓/.test(m), q = /剑|大剑|长剑|重剑/.test(m), B = /细剑|刺剑|短刺|匕首|双匕|苦无|袖剑|破甲刺|三棱刺|穿甲剑|锥剑/.test(m), J = $i.test(m) || /矛|戟|标枪/.test(m), t = /锤|槌|棒|棍|砸|碾|崩|踏/.test(m), Q = /链锤|流星锤|铁链|锁链|鞭索/.test(m), F = /拳|掌|肘|膝|踢|摔|盾击|搏|指虎|爪套|钢爪|寸劲/.test(m), V = /手雷|炸弹|爆弹|手榴弹|燃烧瓶|燃烧油瓶|火油瓶|油瓶|火焰瓶|烟雾弹|飞刀|投斧|毒瓶|酸液瓶|炼金瓶|腐蚀瓶|毒气弹|投掷|抛投|抛射|陷阱|绊雷/.test(
    m
  ), p = /锁链|铁链|长鞭|甩鞭|绳索|捕网|铁网|渔网|束缚网|套索|网索|锁镰|钩链|链镰|飞镰|钩索|锁钩/.test(
    m
  );
  return s === "射击" ? X ? "shot_crossbow" : P && !/弓/.test(m) ? "shot_staff" : $ ? "shot_bow" : A ? "shot_firearm" : P ? "shot_staff" : O ? "shot_bow" : "shot_firearm" : s === "弹幕" ? $ || X ? "barrage_arrows" : V ? "barrage_thrown" : A ? "barrage_gunfire" : O ? "barrage_spell" : "barrage_arrows" : s === "斩击" ? j ? "blade_axe" : W && !q ? "blade_saber" : "blade_sword" : s === "穿刺" ? B && !J ? "pierce_rapier" : "pierce_spear" : s === "钝击" ? Q ? "ctrl_tether" : F && !t ? "blunt_fist" : "blunt_hammer" : s === "护盾" ? O && (/秘银盾|菱盾|穹盾|法盾|护罩|结界|奥术盾|六角盾|符文盾|魔导屏障|圣光盾|翼盾|圣盾|天使盾|神圣屏障/.test(
    m
  ) || !/铁壁|塔盾|方盾|重盾|防爆盾|圆盾|鸢盾|盾牌/.test(m)) ? "shield_ward" : "shield_tower" : s === "治疗" ? O && !/绷带|急救|包扎|药剂|药水|生命药|红药|治疗药|止血|注射|针剂|强心针|肾上腺|血清|医疗包/.test(
    m
  ) ? "heal_holy" : "heal_bandage" : s === "召唤" ? O ? "barrage_spell" : "barrage_arrows" : s === "控制" ? Q || p ? "ctrl_tether" : O || /冰封|冰牢|冻结|藤蔓|荆棘|缠绕|封印|锁扣|定格|禁锢/.test(m) ? "ctrl_rune" : "ctrl_tether" : s === "异变" ? O ? "warp_rift" : "pierce_rapier" : X ? "shot_crossbow" : $ ? "shot_bow" : A ? "shot_firearm" : V ? "barrage_thrown" : P ? "shot_staff" : Q || p ? "ctrl_tether" : J ? "pierce_spear" : j ? "blade_axe" : W ? "blade_saber" : q ? "blade_sword" : t ? "blunt_hammer" : F ? "blunt_fist" : null;
}
function Ml(s, l, h, m, O, A, X = !1) {
  var S;
  const $ = s.isObj(O) ? O : {}, P = s.isObj($.器物志) ? $.器物志 : {}, j = s.isObj($.道具) ? $.道具 : {}, W = s.isObj($.技能) ? $.技能 : {}, q = s.isObj($.状态Buff) ? $.状态Buff : {}, B = String(A || "").trim();
  let J = "", t = "";
  const Q = [];
  let F = null;
  const V = /[·•]/.test(B) ? (B.split(/[·•]/)[0] ?? "").trim() : "", p = (d) => !!(d && B && (B.includes(d) || d.includes(B) || V && (V.includes(d) || d.includes(V))));
  if (X) {
    for (const [d, r] of Object.entries(P)) {
      const _ = dt(d);
      if (p(_)) {
        J = d, t = _, Q.push(String(r));
        break;
      }
    }
    if (!t)
      for (const [d, r] of Object.entries(W)) {
        const _ = dt(d);
        if (p(_)) {
          J = d, t = _, Q.push(String(r));
          break;
        }
      }
    for (const [d, r] of Object.entries(j)) {
      const _ = dt(d);
      if (t && _ === t || !t && p(_)) {
        t ? !/【/.test(J) && /【/.test(d) && (J = d) : (J = d, t = _), F = Number.isFinite(Number(r)) ? Number(r) : null;
        const b = d.match(/[（(]([^）)]+)[）)]/);
        b != null && b[1] && !/详见/.test(b[1]) && Q.push(b[1].trim());
        break;
      }
    }
    if (t && (P[t] !== void 0 && !Q.includes(String(P[t])) && Q.push(String(P[t])), W[t] !== void 0 && !Q.includes(String(W[t])) && Q.push(String(W[t])), q[t] !== void 0 && Q.push(String(q[t]))), !t && s.isObj(m)) {
      let d = String(m.当前武器 || "").trim();
      /^无(?:\(|（|$)/.test(d) && (d = "");
      const r = dt(d);
      if (r) {
        t = r, J = d;
        for (const _ of Object.keys(j))
          if (dt(_) === r) {
            const b = _.match(/[（(]([^）)]+)[）)]/);
            b != null && b[1] && !/详见/.test(b[1]) && Q.push(b[1].trim());
            break;
          }
        P[r] !== void 0 && Q.push(String(P[r]));
      }
    }
  }
  if (!t && /【[^】]+】|手雷|燃烧瓶|烟雾弹|闪光弹|毒气弹|炸弹|地雷|绊雷|陷阱|捕兽夹|药剂|药水|急救|解毒剂|绷带|注射|飞刀|投斧|标枪/.test(
    B
  )) {
    J = B;
    const d = B.replace(/^(?:投掷|抛投|扔出|饮用|注射|激活|布设|部署|引爆|使用|甩出)/, "").trim();
    t = dt(d || B);
  }
  if (!t) {
    const d = l.getActiveItems();
    for (const r of d)
      if (hl(r, B)) {
        J = r.name || r.label || B, t = dt(J);
        break;
      }
  }
  if (!t) return null;
  const c = Q.join(" | "), i = `${J} ${c} ${B}`, e = Si(i), f = /消耗品|投掷|手雷|炸弹|燃烧瓶|烟雾弹|闪光弹|毒气弹|地雷|绊雷|陷阱|药剂|药水|急救|解毒剂|绷带|注射|饮用|引爆|布设/.test(
    i
  );
  let o = "thrown_attack";
  /饮用|注射|包扎|绷带|药剂|药水|急救|解毒|治疗|恢复|自用|护盾|补给/.test(i) ? o = "self_apply" : /烟雾弹|烟幕|燃烧瓶|火海|毒气弹|毒雾|地雷|绊雷|陷阱|捕兽|布设|部署/.test(i) && (o = "field_deploy");
  let n = null;
  o === "field_deploy" && (/烟雾|烟幕/.test(i) ? n = { kind: "smoke", label: "浓烟遮蔽", toneKey: "GOLD" } : /地雷|绊雷|陷阱|捕兽|地刺/.test(i) ? n = { kind: "trap", label: "地面陷阱", toneKey: "RED" } : /毒气|毒雾|酸液|腐蚀/.test(i) ? n = { kind: "toxic_zone", label: "毒雾蚀区", toneKey: "GREEN" } : n = { kind: "fire_zone", label: "灼烧火区", toneKey: "RED" });
  let G = "";
  const k = i.match(/(?:充能|耐久|弹药|弹匣)\s*[:：]?\s*(\d+\s*\/\s*\d+)/);
  k != null && k[1] ? G = k[1].replace(/\s+/g, "") : f && F !== null ? G = `-1 (余${Math.max(0, F - 1)})` : f && (G = "消耗x1");
  let y = null;
  /触手|触须/.test(i) ? y = { count: 3, form: "tentacle" } : /浮游炮|无人机|浮游翼/.test(i) ? y = { count: 3, form: "funnel" } : /飞剑|剑阵|御剑/.test(i) ? y = { count: 3, form: "flying_sword" } : /浮游球|光球|星核|法球群/.test(i) && (y = { count: 3, form: "orb" });
  const L = [];
  if (c)
    for (const d of c.split(/[|｜;；]/).map((r) => r.trim()).filter(Boolean).slice(0, 4)) {
      const r = /火|燃/.test(d) ? "RED" : /冰|雷|盾/.test(d) ? "CYAN" : /毒|疗/.test(d) ? "GREEN" : /暗|诅/.test(d) ? "VIOLET" : "GOLD";
      L.push({
        id: `ch_${L.length}`,
        label: d.slice(0, 14),
        toneKey: r,
        effectKind: /盾/.test(d) ? "shield" : /疗|回血/.test(d) ? "heal" : "attack"
      });
    }
  let R = {
    rawName: J,
    name: t,
    isConsumable: f,
    stockQty: F,
    mode: o,
    modeLabel: ol[o] || "投掷辅助",
    fieldHazard: n,
    qualityTier: e.tier,
    qualityLabel: e.label,
    iconKey: s.classifyWeaponIcon(t, i, o),
    charges: G,
    weaponWeight: Cl(`${t} ${c}`),
    desc: c,
    subEntities: y,
    channels: L
  };
  const a = (S = h == null ? void 0 : h.resolveItemAction) == null ? void 0 : S.call(h, R, i);
  return a && s.isObj(a) && (R = { ...R, ...a }), R;
}
function Yi(s, l, h, m) {
  let O = l;
  h === "realistic" && (O === "thermal_flame" ? O = "thermal_smoke" : O === "cryo_shard" || O === "holy_light" ? O = "steel" : (O === "voltaic_arc" || O === "shadow_void") && (O = "kinetic_shock"));
  const A = Array.isArray(m == null ? void 0 : m.material) ? m.material : (m == null ? void 0 : m.allowedMaterials) ?? s.composeEnvelope().allowedMaterials;
  return Array.isArray(A) && A.length > 0 && (A.includes(O) || (O = A[0] ?? O)), O;
}
function Sl(s, l, h, m, O, A, X, $, P) {
  var k;
  const j = `${String(h || "")} ${String(m || "")} ${$ || ""}`.trim(), W = X ? `${X.rawName || ""} ${X.name || ""} ${X.desc || ""}`.trim() : "", q = `${j} ${W}`.trim(), B = P ?? l.composeEnvelope(), J = B.labelText || B.label || "扩展包";
  if (Array.isArray(B.semanticRules))
    for (const y of B.semanticRules) {
      const L = y;
      if ((k = L.re) != null && k.test(q))
        return {
          form: L.form || "斩击",
          elem: L.elem || "无",
          mech: L.mech ?? null,
          topology: L.topology || "attack",
          weaponKey: L.weaponKey || "blade_sword",
          weaponVariant: L.weaponVariant ?? null,
          customVfxId: L.customVfxId ?? null,
          trajectory: L.trajectory || "close_slash",
          material: Yi(
            l,
            L.material || "steel",
            A,
            P
          ),
          cadence: L.cadence || "standard",
          toneKey: L.toneKey || "GOLD",
          explicitOrtho: !1,
          routeTier: `T0·${J}`
        };
    }
  const t = il(j);
  let Q = t.elem;
  if (!Q) {
    for (const y of Vi)
      if (y.re.test(j)) {
        Q = y.elem;
        break;
      }
  }
  if (!Q && W) {
    for (const y of Vi)
      if (y.re.test(W)) {
        Q = y.elem;
        break;
      }
  }
  const F = Q || "无";
  let V = t.form, p = "attack", c = t.explicit ? `T0.5·正交[${[t.form, t.elem, t.mech].filter(Boolean).join("/")}]` : "";
  if (!V && X && X.mode === "self_apply" && (V = /护盾|护罩|屏障|铁壁|防爆/.test(q) ? "护盾" : "治疗", p = "support", c = "T1·自用补给"), !V) {
    for (const y of $n)
      if (y.re.test(j)) {
        V = y.form, p = y.topology, c || (c = "T1·招式语义");
        break;
      }
  }
  let i = qt(V, j, A) || qt(V, q, A);
  if (!V && i) {
    const y = Ut[i];
    y && (V = y.form, c || (c = `T2·武器(${y.label})`));
  }
  if (!V) {
    const y = A === "fantasy" ? ["blade_sword", "pierce_spear", "shot_bow", "shot_staff", "blunt_hammer"] : ["blade_sword", "pierce_spear", "shot_bow", "shot_firearm", "blunt_fist"], L = y[s.hash32(O || j || "x") % y.length] ?? "blade_sword";
    i = L, V = (Ut[L] ?? fi).form, c = "T3·域兜底";
  }
  i || (i = qt(V, q, A) || "blade_sword");
  const e = Ut[i] ?? fi;
  V === "护盾" || V === "治疗" ? p = "support" : V === "控制" && (p = "status_control");
  const f = Vn[F] ?? fl, o = F !== "无" ? f[A] : e.material;
  let n = e.trajectory, G = F !== "无" && f.toneKey ? f.toneKey : e.toneKey;
  return A === "realistic" && (F === "冰" || F === "雷" || F === "光" || F === "暗" || F === "精神") && (G = e.toneKey), p === "attack" && (/高空|俯砸|跃砸|天坠|陨落|陨石|炮击|轰炸|天降/.test(j) ? n = "sky_drop" : A === "fantasy" && F === "雷" && (i === "shot_staff" || i === "barrage_spell" || /雷|闪电|电弧/.test(j)) ? n = "chain_zigzag" : A === "fantasy" && F === "火" && V === "弹幕" && i === "barrage_spell" && (n = "sky_drop")), {
    form: V,
    elem: F,
    mech: t.mech,
    explicitOrtho: t.explicit,
    topology: p,
    weaponKey: i,
    weaponLabel: e.label,
    trajectory: n,
    material: Yi(l, o, A, P),
    cadence: e.cadence,
    toneKey: G,
    routeTier: c || `T1·${e.label}`
  };
}
function Wn(s, l = {}) {
  var _e;
  const { kernel: h, worldAdapters: m, hooks: O } = s, A = l.rawFightText ? dl(l.rawFightText) : h.isObj(l.parsed) ? l.parsed : {}, X = l.scene ?? {}, $ = h.isObj(l.statData) ? l.statData : {}, P = h.isObj($.环境) ? $.环境 : {}, j = h.isObj($.主角) ? $.主角 : {}, W = h.isObj($.状态Buff) ? $.状态Buff : {}, q = h.isObj($.战斗) ? $.战斗 : {}, B = h.isObj($.角色) ? $.角色 : {}, J = h.isObj($.技能) ? $.技能 : {}, t = h.isObj(l.prevStat) ? l.prevStat : null, Q = t && h.isObj(t.角色) ? t.角色 : {}, F = Array.isArray(A.actions) ? A.actions : [], V = Array.isArray(X.beats) ? X.beats : [], p = h.isObj(q.敌方) ? q.敌方 : {}, c = h.isObj(q.友方) ? q.友方 : {}, i = [
    String(P.地点 || X.loc || ""),
    String(j.职业与等级 || ""),
    String(j.当前武器 || ""),
    String(j.当前防具 || ""),
    Object.keys(W).join(" "),
    Object.keys(J).join(" "),
    Object.keys(p).join(" "),
    Object.keys(c).join(" "),
    l.rawFightText || "",
    F.map((ie) => `${ie.move || ""} ${ie.result || ""}`).join(" "),
    V.map((ie) => ie.move || "").join(" "),
    (X.actors || []).map((ie) => `${ie.name || ""} ${ie.tag || ""}`).join(" ")
  ].join(" "), e = Array.isArray(X.activeWorldPacks) && X.activeWorldPacks.length > 0 ? X.activeWorldPacks : X.worldDomain && X.worldDomain !== "auto" ? [X.worldDomain] : m.getEnabledPackIds(), f = m.getEnabledPacks(e), o = f.map((ie) => ie.id), n = f.map((ie) => ie.label || ie.id), G = n.join(" + ") || "纯写实", y = {
    ...m.composeEnvelope(e),
    labelText: G
  }, L = ul(h, i), R = y.hasFantasy ? "fantasy" : "realistic", a = {
    ...L,
    worldDomain: R,
    worldDomainLabel: G,
    domainSubTone: o.length > 1 ? "multi_pack" : L.domainSubTone,
    domainSubToneLabel: o.length > 1 ? "多世界拼装" : L.domainSubToneLabel,
    activeWorldPacks: o,
    worldPackLabels: n
  }, S = jn(
    A.round || q.回合 || X.round || "R01",
    A.init || A.initiativeRaw || q.回合 || ""
  ), d = Vt(W), r = String(P.地点 || X.loc || "").trim(), _ = (X.seed ?? 0) >>> 0 || h.hash32(`${S.roundTag}|${r}|${F.length || 1}`), b = (X.geneSeed ?? 0) >>> 0 || _, K = (X.recipeSalt ?? 0) >>> 0, N = !!X.chaosMix, w = h.isObj(X.recipeLock) ? X.recipeLock : {}, E = Array.isArray(A.statuses) ? A.statuses : [], g = E.filter((ie) => ie.side === "ally"), u = E.filter((ie) => ie.side === "foe"), D = Array.isArray(X.actors) ? X.actors : [], M = [], T = [], Y = /* @__PURE__ */ new Set(), z = /* @__PURE__ */ new Set(), U = Object.keys(j).length > 0 || Object.keys(p).length > 0 || Object.keys(c).length > 0;
  if (D.length > 0 && !l.rawFightText && !U)
    for (const ie of D) {
      const ae = (ie.side === "ally" ? g : u).find(
        (se) => ie.name && (se.actorName || se.name) === ie.name
      ) || (ie.id === "hero" ? g[0] ?? null : null), re = pt(
        h,
        O,
        ie.name || (ae == null ? void 0 : ae.actorName) || (ae == null ? void 0 : ae.name) || (ie.side === "ally" ? "主角" : "敌影"),
        "",
        ie.side,
        {
          id: ie.id,
          isHero: ie.id === "hero",
          isSwarm: ie.isSwarm || ie.sprite === "swarm",
          swarmProfile: ie.swarmProfile,
          isSentient: ie.isSentient,
          sizeClass: ie.sizeClass,
          altitude: ie.altitude,
          countCur: ie.countCur,
          countMax: ie.countMax,
          fallbackHp: ie.hp ?? (ae == null ? void 0 : ae.hp) ?? Math.round((ie.maxHp || (ae == null ? void 0 : ae.maxHp) || 40) * ((ie.hpPct ?? 100) / 100)),
          fallbackMaxHp: ie.maxHp || (ae == null ? void 0 : ae.maxHp) || 40,
          fallbackAc: ie.ac,
          fallbackTag: ie.tag || (ae == null ? void 0 : ae.tag) || "",
          heroShield: ie.shield || 0,
          fallbackShield: ie.shield || 0,
          heroVehicle: ie.vehicle || 0,
          fallbackVehicle: ie.vehicle || 0,
          weaponText: ie.id === "hero" ? l.heroWeapon || ie.weapon || "" : ie.weapon || "",
          seedSalt: b
        }
      );
      ie.side === "ally" && M.length < 3 ? M.push(re) : ie.side === "foe" && T.length < 3 && T.push(re);
    }
  else {
    const ie = g[0], ae = String(
      j.姓名 || (ie == null ? void 0 : ie.actorName) || (ie == null ? void 0 : ie.name) || "主角"
    ).trim();
    Y.add(ae), Y.add("主角");
    const re = Object.entries(j).some(([me, ye]) => {
      if (!/底线/.test(me)) return !1;
      const we = String(ye ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
      return we ? ue(we[1], 1) / Math.max(1, ue(we[2], 1)) <= 0.3 : !1;
    }), se = d.debuffs.map((me) => me.dotPerTurn > 0 ? `${me.name}-${me.dotPerTurn}/轮` : me.name).join("·"), ge = [(ie == null ? void 0 : ie.tag) || "", se].filter(Boolean).join("·");
    M.push(
      pt(h, O, ae, "", "ally", {
        id: "hero",
        isHero: !0,
        fallbackHp: j.生命值 ?? (ie == null ? void 0 : ie.hp) ?? 24,
        fallbackMaxHp: j.最大生命值 ?? (ie == null ? void 0 : ie.maxHp) ?? 24,
        fallbackAc: ue(j.护甲等级AC, 13) + d.acBonus,
        fallbackDc: ue(j.异常DC, 12) + d.dcBonus,
        fallbackTag: ge,
        heroShield: d.shieldPoints,
        heroVehicle: d.vehiclePoints,
        weaponText: String(j.当前武器 || ""),
        armorText: String(j.当前防具 || ""),
        roleEntry: String(j.职业与等级 || ""),
        hasDebuff: d.debuffs.length > 0,
        baselineLow: re,
        seedSalt: b
      })
    );
    for (const [me, ye] of Object.entries(c))
      M.length >= 3 || Y.has(me) || (Y.add(me), M.push(
        pt(h, O, me, ye, "ally", {
          id: `ally_${M.length}`,
          roleEntry: String(B[me] ?? Q[me] ?? ""),
          hasRolesRoot: Object.keys(B).length + Object.keys(Q).length > 0,
          seedSalt: b
        })
      ));
    for (const me of g.slice(1)) {
      const ye = me.actorName || me.name || "";
      !ye || M.length >= 3 || Y.has(ye) || (Y.add(ye), M.push(
        pt(h, O, ye, "", "ally", {
          id: `ally_${M.length}`,
          fallbackHp: me.hp,
          fallbackMaxHp: me.maxHp,
          fallbackTag: me.tag,
          roleEntry: String(B[ye] ?? Q[ye] ?? ""),
          seedSalt: b
        })
      ));
    }
    for (const [me, ye] of Object.entries(p))
      T.length >= 3 || z.has(me) || (z.add(me), T.push(
        pt(h, O, me, ye, "foe", {
          id: `foe_${T.length}`,
          roleEntry: String(B[me] ?? ""),
          seedSalt: b
        })
      ));
    for (const me of u) {
      const ye = me.actorName || me.name || "";
      !ye || T.length >= 3 || z.has(ye) || (z.add(ye), T.push(
        pt(h, O, ye, "", "foe", {
          id: `foe_${T.length}`,
          fallbackHp: me.hp,
          fallbackMaxHp: me.maxHp,
          fallbackTag: me.tag,
          roleEntry: String(B[ye] ?? ""),
          seedSalt: b
        })
      ));
    }
  }
  M.length || M.push(
    pt(h, O, "主角", "", "ally", {
      id: "hero",
      isHero: !0,
      seedSalt: b
    })
  ), T.length || T.push(
    pt(h, O, "敌影", "", "foe", { id: "foe_0", seedSalt: b })
  );
  const v = Math.max(F.length, V.length, 1), I = X.allowUnboundedBeats ? v : Math.min(6, v), H = (ie, ae, re = -1) => {
    for (let se = 0; se < ie.length; se++) {
      if (se === re) continue;
      const ge = ie[se], me = (ge == null ? void 0 : ge.name) ?? "";
      if (me && me.length >= 2 && ae.includes(me)) return se;
    }
    return -1;
  }, Z = M.map((ie) => ie.hp), C = M.map((ie) => ie.shield), ee = M.map((ie) => ie.vehicle), x = T.map((ie) => ie.hp), te = T.map((ie) => ie.shield), ne = T.map((ie) => ie.vehicle), fe = M.map(() => !1), oe = T.map(() => !1);
  if (t && !l.rawFightText) {
    const ie = h.isObj(t.主角) ? t.主角 : {}, ae = Vt(t.状态Buff), re = h.isObj(t.战斗) ? t.战斗 : {}, se = h.isObj(re.友方) ? re.友方 : {}, ge = h.isObj(re.敌方) ? re.敌方 : {};
    M.forEach((me, ye) => {
      if (me.isHero && typeof ie.生命值 == "number")
        Z[ye] = h.clamp(ue(ie.生命值, me.hp), 0, me.maxHp), C[ye] = ae.shieldPoints, ee[ye] = ae.vehiclePoints, fe[ye] = !0;
      else if (se[me.name] !== void 0) {
        const we = pt(h, O, me.name, se[me.name], "ally", {
          fallbackHp: me.hp,
          fallbackMaxHp: me.maxHp
        });
        Z[ye] = we.hp, C[ye] = we.shield, ee[ye] = we.vehicle, fe[ye] = !0;
      }
    }), T.forEach((me, ye) => {
      if (ge[me.name] !== void 0) {
        const we = pt(h, O, me.name, ge[me.name], "foe", {
          fallbackHp: me.hp,
          fallbackMaxHp: me.maxHp
        });
        x[ye] = we.hp, te[ye] = we.shield, ne[ye] = we.vehicle, oe[ye] = !0;
      }
    });
  }
  if (!!(l.rawFightText || U || E.length > 0) && F.length > 0)
    for (let ie = I - 1; ie >= 0; ie--) {
      const ae = F[ie] ?? {}, re = Jt(ae.roll || ae.formula, ae.result), se = ci(ae.dmg ?? ae.dmgRaw);
      if (se.total <= 0) continue;
      let ge = String(ae.move || "").trim(), me = String(ae.actorName || "").trim();
      if (!me && /[·•]/.test(ge)) {
        const Oe = ge.split(/[·•]/), Be = (Oe[0] ?? "").trim(), Pe = ae.side === "foe" ? T : M;
        (H(Pe, Be) >= 0 || ae.isCompanion || ae.side === "foe" && T.length > 1) && (me = Be, ge = Oe.slice(1).join("·").trim() || ge);
      }
      const ye = `${me} ${ge} ${ae.result || ""}`, we = !!(ae.isDotTick || /持续结算|DOT结算|灼烧结算|中毒结算|流血结算|\[[^\]]*DOT[^\]]*\]/i.test(ye)), De = /护盾|护罩|屏障|结界|铁壁|架盾|援护/.test(ye), Te = !we && !De && (se.isPlusSign || /治疗|包扎|急救|圣愈|恢复/.test(ye)), Ie = !we && !Te && /全体|群体|范围|横扫|震荡波|齐射|箭雨|手雷|燃烧瓶|爆破|AOE/i.test(ye);
      if (we) {
        const Oe = me || ye, Be = H(M, Oe), Pe = H(T, Oe);
        if (Be >= 0 && Pe < 0) {
          const $e = M[Be];
          !fe[Be] && $e && (Z[Be] = Math.min(
            $e.maxHp,
            (Z[Be] ?? 0) + se.total
          ));
        } else if (Pe >= 0 && Be < 0) {
          const $e = T[Pe];
          !oe[Pe] && $e && (x[Pe] = Math.min(
            $e.maxHp,
            (x[Pe] ?? 0) + se.total
          ));
        } else if (ae.side === "foe") {
          const $e = M[0];
          !fe[0] && $e && (Z[0] = Math.min($e.maxHp, (Z[0] ?? 0) + se.total));
        } else {
          const $e = T[0];
          !oe[0] && $e && (x[0] = Math.min($e.maxHp, (x[0] ?? 0) + se.total));
        }
      } else if (Te) {
        const Oe = ae.side === "foe", Be = Oe ? T : M, Pe = Oe ? oe : fe, $e = Oe ? x : Z, Ve = Math.max(0, H(Be, me || ye)), Ge = H(Be, `${ge} ${ae.result || ""}`, Ve), Ne = Ge >= 0 ? Ge : Ve, at = $e[Ne] ?? 0;
        !Pe[Ne] && at > 0 && ($e[Ne] = Math.max(1, at - se.total));
      } else if (re.outcome !== "miss" && re.outcome !== "fumble" && !se.isPlusSign) {
        const Oe = String(ae.dmg ?? ae.dmgRaw ?? ""), Be = /敌方?自伤|敌反伤|敌受反噬/.test(Oe), Pe = /(?:我方?|主角)自伤/.test(Oe);
        if (Be ? !0 : Pe ? !1 : ae.side === "ally" && !se.isSelfReflect || ae.side === "foe" && se.isSelfReflect)
          if (Ie)
            T.forEach((Ve, Ge) => {
              oe[Ge] || (x[Ge] = Math.min(Ve.maxHp, (x[Ge] ?? 0) + se.total));
            });
          else {
            const Ve = Math.max(0, H(T, ye)), Ge = T[Ve];
            !oe[Ve] && Ge && (x[Ve] = Math.min(Ge.maxHp, (x[Ve] ?? 0) + se.total));
          }
        else if (Ie)
          M.forEach((Ve, Ge) => {
            fe[Ge] || (Z[Ge] = Math.min(Ve.maxHp, (Z[Ge] ?? 0) + se.total));
          });
        else {
          const Ve = Math.max(0, H(M, ye)), Ge = M[Ve];
          !fe[Ve] && Ge && (Z[Ve] = Math.min(Ge.maxHp, (Z[Ve] ?? 0) + se.total));
        }
      }
    }
  const Se = [], Ee = [];
  for (let ie = 0; ie < I; ie++) {
    const ae = F[ie] ?? {}, re = V[ie] ?? {}, se = ae.side === "foe" || re.side === "foe" ? "foe" : "ally", ge = !!(ae.isCompanion || re.isCompanion);
    let me = String(ae.move || re.move || "攻击").trim(), ye = String(ae.actorName || "").trim();
    if (!ye && /[·•]/.test(me)) {
      const ke = me.split(/[·•]/), Ue = (ke[0] ?? "").trim(), tt = ke.slice(1).join("·").trim(), Ht = H(se === "ally" ? M : T, Ue) >= 0, At = h.isObj($.器物志) ? $.器物志 : {}, oi = h.isObj($.道具) ? $.道具 : {}, $t = !Ht && (Object.keys(At).some(
        (rt) => rt && (rt === Ue || dt(rt) === Ue || Ue.includes(dt(rt)))
      ) || Object.keys(oi).some(
        (rt) => rt && (rt === Ue || dt(rt) === Ue || Ue.includes(dt(rt)))
      ));
      (Ht || !$t && (ge || se === "foe" && T.length > 1)) && (ye = Ue, me = tt || me);
    }
    const we = me, De = ae.roll || ae.formula || "", Te = ae.dmg ?? ae.dmgRaw, Ie = `${ye} ${we} ${ae.result || ""} ${Te ?? ""}`, Oe = se === "ally" ? M : T, Be = se === "ally" ? T : M;
    let Pe = typeof re.atkIdx == "number" ? h.clamp(re.atkIdx, 0, Oe.length - 1) : 0;
    if (l.rawFightText || typeof re.atkIdx != "number") {
      const ke = H(Oe, ye || Ie);
      ke >= 0 ? Pe = ke : se === "ally" && ge && M.length > 1 ? Pe = 1 + ie % (M.length - 1) : se === "foe" && (Pe = ie % T.length);
    }
    const $e = Oe[Pe] ?? Oe[0] ?? M[0];
    if (!$e) continue;
    const Ve = Jt(De, ae.result), Ge = ci(Te ?? re.dmgNum), Ne = re.artifact !== void 0 ? re.artifact : Ml(
      h,
      m,
      O,
      $e.isHero ? j : null,
      $,
      we,
      !!(se === "ally" && $e.isHero)
    ), at = Object.entries(J).find(
      ([ke]) => ke && (we.includes(ke) || ke.includes(we))
    ), kt = [at ? String(at[1] ?? "") : "", $e.actionPipe || "", $e.weaponText || ""].filter(Boolean).join(" "), ze = Sl(
      h,
      m,
      we,
      ae.result || "",
      `${we}|${$e.name}`,
      R,
      Ne,
      kt,
      y
    ), ut = !!(re.isDotTick || ae.isDotTick || ze.mech === "DOT" || /持续结算|DOT结算|灼烧结算|中毒结算|流血结算/.test(Ie)), Ot = ze.topology === "support" || Ge.isPlusSign || /治疗|包扎|急救|圣愈|护盾|援护|恢复/.test(Ie), yt = !Ot && !ut && !!(re.isAoe || ze.mech === "AOE" || /全体|群体|范围|横扫|震荡波|齐射|箭雨|手雷|燃烧瓶|爆破|AOE/i.test(Ie)), Mt = !Ot && !ut && !yt && !!(re.isMultiHit || ze.mech === "连击" || /连斩|连击|连射|三连|双连|乱舞|多段|速射/.test(Ie));
    let Qe = se === "ally" ? "foe" : "ally", Ye = Be, Ke = typeof re.defIdx == "number" ? h.clamp(re.defIdx, 0, Ye.length - 1) : -1, Fe = "foe_single";
    if (ut) {
      const ke = ye || Ie, Ue = H(M, ke), tt = H(T, ke);
      Ue >= 0 && tt < 0 ? (Qe = "ally", Ye = M, Ke = Ue) : tt >= 0 && Ue < 0 ? (Qe = "foe", Ye = T, Ke = tt) : (Qe = se === "ally" ? "foe" : "ally", Ye = Qe === "foe" ? T : M, Ke < 0 && (Ke = 0)), Fe = "foe_single";
    } else if (Ot) {
      Qe = se, Ye = Oe;
      const ke = typeof re.assistIdx == "number" ? h.clamp(re.assistIdx, 0, Oe.length - 1) : H(Oe, `${we} ${ae.result || ""}`, Pe);
      ke >= 0 && ke !== Pe ? (Ke = ke, Fe = "ally_assist") : (Ke = Pe, Fe = "self");
    } else if (Ge.isSelfReflect) {
      const ke = String(Te ?? ""), Ue = /敌方?自伤|敌反伤|敌受反噬/.test(ke), tt = /(?:我方?|主角)自伤/.test(ke);
      if (Qe = Ue ? "foe" : tt ? "ally" : se, Ye = Qe === "foe" ? T : M, Qe === se)
        Ke = Pe;
      else if (Ke < 0 && (Ke = H(Ye, Ie)), Ke < 0) {
        const Tt = Ye.findIndex(
          (Ht, At) => (Qe === "foe" ? x[At] ?? 0 : Z[At] ?? 0) > 0
        );
        Ke = Math.max(Tt, 0);
      }
      Fe = "foe_single";
    } else {
      if (Ke < 0 && (Ke = H(Ye, Ie)), Ke < 0 && Ve.vsType === "AC" && Ve.targetVal !== null) {
        const ke = Ye.findIndex(
          (Ue, tt) => Ue.ac === Ve.targetVal && (Qe === "foe" ? x[tt] ?? 0 : Z[tt] ?? 0) > 0
        );
        ke >= 0 && (Ke = ke);
      }
      if (Ke < 0) {
        const ke = Ye.findIndex(
          (Ue, tt) => (Qe === "foe" ? x[tt] ?? 0 : Z[tt] ?? 0) > 0
        );
        Ke = Math.max(ke, 0);
      }
      re.actionTopology === "status_control" ? Fe = "status_control" : Ne != null && Ne.fieldHazard ? Fe = "field_deploy" : ze.topology === "status_control" && Ge.total === 0 || /眩晕|束缚|缴械|破甲|嘲讽|威慑|定身|封锁/.test(`${we} ${ae.result || ""}`) && Ge.total === 0 ? Fe = "status_control" : yt ? Fe = "foe_aoe" : Fe = "foe_single";
    }
    const st = Ye[Ke] ?? Ye[0] ?? T[0];
    if (!st) continue;
    const St = Ve.vsType === "AC" && Ve.targetVal !== null ? Ve.targetVal : st.ac, et = De || ae.result ? Ve.outcome : re.outcome || "hit", _t = Fe === "self", Kt = Fe === "ally_assist", mt = Fe === "status_control", le = mt ? ((_e = `${we} ${ae.result || ""}`.match(
      /眩晕|束缚|缴械|破甲|嘲讽|威慑|定身|压制|封锁|驱散/
    )) == null ? void 0 : _e[0]) ?? "控制" : "", be = typeof re.dmgNum == "number" ? Math.max(0, re.dmgNum) : Ge.total, Le = !!(re.trueDmg || ze.mech === "穿盾真伤" || /穿盾真伤|穿盾|真伤|无视护盾/.test(Ie)), He = Mt ? re.hitCount || 3 : 1, pe = Fe === "foe_aoe" ? Ye.map((ke, Ue) => Ue).filter(
      (ke) => (Qe === "foe" ? x[ke] ?? 0 : Z[ke] ?? 0) > 0 || ke === Ke
    ) : [Ke], Xe = {
      allyHp: [...Z],
      allySh: [...C],
      allyVh: [...ee],
      foeHp: [...x],
      foeSh: [...te],
      foeVh: [...ne]
    }, qe = Qe === "foe" ? x : Z, Ze = Qe === "foe" ? te : C, We = Qe === "foe" ? ne : ee, it = hi(st, qe[Ke] ?? 0), lt = Ee.map((ke) => ({ ...ke }));
    let ve = null;
    Ne != null && Ne.fieldHazard && et !== "fumble" && (ve = { ...Ne.fieldHazard, targetSide: Qe, targetIdx: Ke, bornBeat: ie }, Ee.push(ve));
    const ht = Ee.map((ke) => ({ ...ke }));
    let nt = null, Ae = "normal", xe = 0, Ce = !1, Je = 0, gt = !1, Dt = 0, bt = !1;
    const Nt = [];
    if (_t || Kt) {
      const ke = ze.form === "护盾" || /护盾|护罩|屏障|结界|铁壁|架盾|援护/.test(Ie);
      Ae = ke ? "support_shield" : "support_heal", ke ? Ze[Ke] = Math.min(36, (Ze[Ke] ?? 0) + Math.max(4, be)) : qe[Ke] = Math.min(st.maxHp, (qe[Ke] ?? 0) + Math.max(2, be));
    } else if (et === "miss" || et === "fumble")
      re.missKind ? (nt = re.missKind, Ae = re.missKind) : et === "fumble" ? (nt = "fumble", Ae = "fumble") : Ve.vsType === "DC" ? (nt = "resist", Ae = "resist") : /格挡|招架|弹开|抵挡|偏斜|BLOCK|DEFLECT|PARRY/i.test(ae.result || "") ? (nt = "deflect", Ae = "deflect") : /闪避|躲避|躲开|DODGE|EVADE/i.test(ae.result || "") ? (nt = "dodge", Ae = "dodge") : St >= 15 || Ve.margin !== null && Ve.margin >= -3 ? (nt = "deflect", Ae = "deflect") : (nt = "dodge", Ae = "dodge");
    else if (mt)
      Ae = "status_apply";
    else if (ze.form === "异变" && be === 0)
      Ae = "warp_apply";
    else {
      for (const ke of pe) {
        let Ue = be;
        if (Le || ut)
          ke === Ke && Le && (Ae = "true_dmg");
        else {
          const $t = Ze[ke] ?? 0;
          if ($t > 0 && Ue > 0) {
            const rt = Math.min($t, Ue);
            Ze[ke] = $t - rt, Ue -= rt, ke === Ke && (xe = rt, Ze[ke] === 0 && (Ce = !0));
          }
          const Xt = We[ke] ?? 0;
          if (Xt > 0 && Ue > 0) {
            const rt = Math.min(Xt, Ue);
            We[ke] = Xt - rt, Ue -= rt, ke === Ke && (Je = rt, We[ke] === 0 && (gt = !0));
          }
        }
        const tt = qe[ke] ?? 0, Tt = Ye[ke], Ht = !re.lethal && (U || E.length > 0) && Tt && Tt.hp > 0 ? 1 : 0, At = re.lethal && ke === Ke ? 0 : Math.max(Ht, tt - Ue), oi = Math.max(0, tt - At);
        qe[ke] = At, ke === Ke && (Dt = oi), tt > 0 && At === 0 && (bt = !0, Nt.push(ke));
      }
      !Le && !ut ? xe > 0 && Je === 0 && Dt === 0 && !Ce ? Ae = "shield_absorb" : gt ? Ae = "vehicle_break" : Ce ? Ae = "shield_break" : Je > 0 && Dt === 0 && (Ae = "vehicle_absorb") : ut && (Ae = "dot_tick");
    }
    const Dl = hi(st, qe[Ke] ?? 0), ki = st.isSwarm && !_t && !Kt && !mt && et !== "miss" && et !== "fumble" ? Math.max(0, it - Dl) : 0, Ll = {
      allyHp: [...Z],
      allySh: [...C],
      allyVh: [...ee],
      foeHp: [...x],
      foeSh: [...te],
      foeVh: [...ne]
    }, Di = [];
    if (Mt && be > 0) {
      const ke = Math.max(1, Math.floor(be / He));
      let Ue = be;
      for (let tt = 0; tt < He; tt++) {
        const Tt = tt === He - 1 ? Math.max(1, Ue) : ke;
        Ue -= Tt, Di.push(Tt);
      }
    }
    const Tl = Math.max(1, st.maxHp), Gt = h.clamp(be / Tl, 0, 1.5);
    let Lt = typeof re.intensityOverride == "number" ? re.intensityOverride : 1;
    typeof re.intensityOverride != "number" && (et === "miss" || et === "fumble" ? Lt = 0 : ut || mt || Ae === "warp_apply" ? Lt = 1 : _t || Kt ? Lt = Gt >= 0.3 ? 2 : 1 : bt || Gt >= 0.55 ? Lt = 3 : et === "crit" || Gt >= 0.3 || Ce || gt || ki >= 2 ? Lt = 2 : Gt >= 0.12 ? Lt = 1 : Lt = 0);
    const Li = ze.mech || (Le ? "穿盾真伤" : ut ? "DOT" : yt ? "AOE" : Mt ? "连击" : "单体"), Al = {
      form: ze.form,
      elem: ze.elem,
      mech: Li,
      explicit: ze.explicitOrtho,
      rawTag: `[${ze.form}/${ze.elem}/${Li}]`
    }, ni = we.match(/(?:MP|魔力|精力)\s*[-－]\s*(\d+)|耗蓝\s*(\d+)/i), Ti = ni ? ue(ni[1] || ni[2], 0) : 0, Ol = Object.keys(J).find(
      (ke) => ke && we.includes(dt(ke))
    ), Il = Ti > 0 || !!Ol || /主动技|奥义|战技|法术/.test(we), Ai = (_ ^ Math.imul(ie + 1, 2654435761) ^ Math.imul(K, 2246822519)) >>> 0, Pl = Ne ? `${Ne.rawName || ""} ${Ne.name || ""} ${Ne.desc || ""}` : "", Bl = `${we} ${ae.result || ""} ${kt} ${Pl}`, Oi = re.weaponVariant || ze.weaponVariant || "", It = Oi ? ml(m, Oi) : null, jt = It ? {
      id: It.id,
      label: It.label,
      explicit: !0,
      isCustom: !!It.isCustom,
      customVariant: It.customVariant || null
    } : yl(m, ze.weaponKey, Bl, R, Ai), Ii = h.clamp(Math.round(Lt), 0, Qt.length - 1), Nl = Qt[Ii] ?? Yn;
    Se.push({
      bIdx: ie,
      side: se,
      targetSide: Qe,
      atkIdx: Pe,
      defIdx: Ke,
      targetIdxs: pe,
      killedIdxs: Nt,
      actionTopology: Fe,
      isSelf: _t,
      isAssist: Kt,
      isControl: mt,
      controlLabel: le,
      mpCost: Ti,
      isActiveSkill: Il,
      isCompanion: ge,
      actorName: ye || $e.name,
      atkName: ye || $e.name,
      defName: st.name,
      move: we,
      roll: Ve,
      rollTotal: Ve.total,
      outcome: et,
      missKind: nt,
      defenseEvent: Ae,
      orthoTags: Al,
      routeTier: ze.routeTier,
      weaponKey: It ? It.weaponKey : ze.weaponKey,
      weaponLabel: ze.weaponLabel,
      weaponVariant: jt.id,
      weaponVariantLabel: jt.label,
      weaponVariantExplicit: jt.explicit,
      customWeaponVariant: jt.customVariant || null,
      vfxType: re.trajectory || ze.trajectory,
      baseTrajectory: re.trajectory || ze.trajectory,
      baseMaterial: re.material || ze.material,
      baseCadence: re.cadence || ze.cadence,
      toneKey: re.toneOverride || re.toneKey || ze.toneKey,
      isAoe: Fe === "foe_aoe",
      isMultiHit: Mt,
      hitCount: He,
      multiParts: Di,
      isSubEntityVolley: !!(Ne != null && Ne.subEntities),
      isDotTick: ut,
      artifact: Ne,
      swarmLoss: ki,
      spawnedHazard: ve,
      hazardsBefore: lt,
      hazardsAfter: ht,
      dmg: be,
      dmgParts: Ge.parts,
      dmgRatio: Gt,
      hpDmg: Dt,
      shieldAbsorb: xe,
      shieldBroken: Ce,
      vehicleAbsorb: Je,
      vehicleBroken: gt,
      fullAbsorb: Ae === "shield_absorb" || Ae === "vehicle_absorb",
      trueDmg: Le,
      killed: bt,
      zeroHpBehavior: bt ? st.zeroHpBehavior : null,
      targetAc: St,
      intensityTier: Ii,
      intensity: Nl,
      pre: Xe,
      post: Ll,
      beatSeed: Ai
    });
  }
  const de = String(P.地点 || X.loc || "").trim(), Re = String(P.地点简记 || P.场景简记 || X.locSummary || "").trim(), he = String(P.时间 || X.time || "").trim(), Me = gi(de, Re, he, X);
  return {
    context: {
      floorId: typeof l.floorId == "number" ? l.floorId : -1,
      kind: "combat",
      seed: _,
      geneSeed: b,
      loc: de,
      locSummary: Re,
      time: he,
      indoor: Me.indoor,
      activeWorldPacks: o,
      worldPackLabels: n,
      worldDomain: R,
      worldDomainLabel: a.worldDomainLabel,
      domainSubTone: a.domainSubTone,
      domainSubToneLabel: a.domainSubToneLabel,
      domainConfidence: a.confidence,
      domainInfo: a,
      adapterId: o.join("+"),
      adapterLabel: G,
      propStyle: Me.propStyle,
      biome: Me.biome,
      weather: Me.weather,
      atmo: Me.atmo,
      round: S,
      initiativeSide: S.initiativeSide
    },
    roster: { allies: M, foes: T },
    timeline: {
      events: Se,
      beatMs: Se.length === 1 ? 1560 : 1480
    },
    delta: {
      beatCount: Se.length,
      totalAllyDmg: Se.filter((ie) => ie.side === "ally" && !ie.isSelf && !ie.isAssist).reduce((ie, ae) => ie + ae.dmg, 0),
      totalFoeDmg: Se.filter((ie) => ie.side === "foe" && !ie.isSelf && !ie.isAssist).reduce((ie, ae) => ie + ae.dmg, 0),
      kills: Se.filter((ie) => ie.killed).map((ie) => `${ie.defName}(B${ie.bIdx + 1})`),
      breaks: Se.filter((ie) => ie.shieldBroken || ie.vehicleBroken).map((ie) => `${ie.defName}:${ie.vehicleBroken ? "爆甲" : "破盾"}`),
      hazardsDeployed: Se.filter(
        (ie) => ie.spawnedHazard !== null
      ).map((ie) => `${ie.spawnedHazard.label}(B${ie.bIdx + 1})`)
    },
    control: {
      parserVersion: nl,
      seed: _,
      geneSeed: b,
      recipeSalt: K,
      chaosMix: N,
      recipeLock: w
    }
  };
}
function zn(s, l, h) {
  return {
    PARSER_VER: nl,
    ORTHO_AXES: en,
    DOMAIN_LABELS: sl,
    SUBTONE_LABELS: rl,
    WEAPON_ARCHETYPES: Ut,
    WEAPON_VARIANTS: wi,
    INTENSITY_PROFILES: Qt,
    ITEM_MODE_LABELS: ol,
    STACK_STYLE_LABELS: al,
    extractOrthoTags: il,
    detectWorldDomain: (m, O) => ul(s, m, O),
    resolveWeaponArchetype: qt,
    resolveWeaponVariant: (m, O, A, X) => yl(l, m, O, A, X),
    findWeaponVariantOwner: (m) => ml(l, m),
    parseRollFormula: Jt,
    parseDamageBreakdown: ci,
    parseItemProfile: (m, O, A, X) => Ml(s, l, h, m, O, A, X),
    resolveSemantics: (m, O, A, X, $, P, j) => Sl(
      s,
      l,
      m,
      O,
      A,
      X,
      $,
      P,
      j
    ),
    normalizeCombatScene: (m) => Wn({ kernel: s, worldAdapters: l, hooks: h }, m),
    parseRawFightBlock: dl,
    calcLiveSwarmCount: hi
  };
}
const ji = {
  ruins: { label: "古遗迹", weather: "dust" },
  forest: { label: "迷雾林", weather: "rain" },
  town: { label: "石砌镇", weather: "dust" },
  mountain: { label: "雪山脊", weather: "snow" },
  castle: { label: "黑曜堡", weather: "embers" }
}, di = [
  "ruins",
  "forest",
  "town",
  "mountain",
  "castle"
], Xi = {
  rain: "细雨",
  snow: "飞雪",
  embers: "余烬",
  fog: "薄雾",
  dust: "浮尘"
}, Un = {
  day: "昼",
  dusk: "暮",
  night: "夜",
  war: "烽"
}, Fi = ["day", "dusk", "night", "war"], ot = {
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
}, Zt = {
  snap: { key: "snap", windEnd: 0.2, hitCut: 0.22, actDur: 0.36, label: "瞬发" },
  standard: { key: "standard", windEnd: 0.3, hitCut: 0.34, actDur: 0.42, label: "标准" },
  heavy_charge: { key: "heavy_charge", windEnd: 0.44, hitCut: 0.48, actDur: 0.36, label: "蓄力" },
  delayed_burst: { key: "delayed_burst", windEnd: 0.34, hitCut: 0.5, actDur: 0.38, label: "延迟" }
}, qn = {
  key: "standard",
  windEnd: 0.3,
  hitCut: 0.34,
  actDur: 0.42,
  label: "标准"
}, Jn = {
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
}, Qn = Object.keys(ot.trajectory).filter(
  (s) => !["wrap_shield", "support_beam", "status_seal"].includes(s)
), Zn = Object.keys(ot.material), Wi = Object.keys(ot.windup), zi = Object.keys(ot.impact).filter(
  (s) => s !== "none"
), Ui = Object.keys(ot.aftermath), qi = Object.keys(ot.modifier), xn = Object.keys(Zt);
function Ji(s) {
  return s === "ruins" || s === "forest" || s === "town" || s === "mountain" || s === "castle";
}
function vn(s) {
  return s === "day" || s === "dusk" || s === "night" || s === "war";
}
function Ft(s, l, h) {
  if (!l || l.length === 0) return [...s];
  const m = s.filter((O) => l.includes(O));
  return m.length > 0 ? m : [...h];
}
function Cn(s) {
  const { kernel: l, parser: h, worldAdapters: m } = s;
  function O(A, X, $) {
    const P = m.composeEnvelope(A), j = P.hasFantasy ? "fantasy" : "realistic", W = /* @__PURE__ */ new Set(), q = /* @__PURE__ */ new Set(), B = /* @__PURE__ */ new Map(), J = $ instanceof Set ? $ : /* @__PURE__ */ new Set();
    let t = null, Q = 0;
    function F(p, c) {
      const i = [...p];
      for (let e = i.length - 1; e > 0; e--) {
        const f = Math.floor(c() * (e + 1)), o = i[e], n = i[f];
        o !== void 0 && n !== void 0 && (i[e] = n, i[f] = o);
      }
      return i;
    }
    function V(p, c, i) {
      var v, I, H, Z;
      const e = l.makeRng((p.beatSeed ^ X ^ 2654435761) >>> 0), f = i && typeof i == "object" ? i : {}, o = c ? null : P, n = o != null && o.allowedMaterials && o.allowedMaterials.length > 0 ? o.allowedMaterials : Zn;
      let G, k, y, L, R, a, S;
      if (p.isDotTick)
        G = ["aura_ring", "converge"], k = ["point_burst"], y = [
          p.toneKey === "GREEN" ? "caustic_mist" : j === "fantasy" ? "thermal_flame" : "thermal_smoke"
        ], L = ["snap"], R = [p.toneKey === "GREEN" ? "toxic_bloom" : "flame_spire"], a = [p.toneKey === "GREEN" ? "acid_drip" : "embers_smoke"], S = ["std", "low_sweep"];
      else if (p.isSelf || p.isAssist)
        G = ["aura_ring", "converge"], k = [p.baseTrajectory], y = [p.baseMaterial], L = [p.baseCadence || "standard"], R = ["none"], a = ["crystal_shards", "shock_motes"], S = ["std"];
      else if (p.isControl)
        G = ["reticle_lock", "pulse_charge"], k = [p.baseTrajectory === "tether_lash" ? "tether_lash" : "status_seal"], y = [p.baseMaterial], L = ["snap"], R = ["shock_ring"], a = ["shock_motes", "sparks_chips"], S = ["std", "low_sweep"];
      else if (c)
        G = [...Wi], k = [...Qn], y = [...n], L = [...xn], R = [...zi], a = [...Ui], S = [...qi];
      else {
        const C = p.baseTrajectory || "close_slash", ee = n.includes(p.baseMaterial) ? p.baseMaterial : n[0] ?? "steel", x = {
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
        }, te = {
          steel: ["cross_star", "shock_ring"],
          kinetic_shock: ["shock_ring", "cross_star"],
          thermal_smoke: ["flame_spire", "shock_ring"],
          thermal_flame: ["flame_spire", "cross_star"],
          cryo_shard: ["prism_shatter", "cross_star"],
          voltaic_arc: ["arc_web", "shock_ring"],
          caustic_mist: ["toxic_bloom", "shock_ring"],
          holy_light: ["cross_star", "prism_shatter"],
          shadow_void: ["shadow_rift", "arc_web"]
        }, ne = {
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
        G = Ft(x[C] ?? Wi, o == null ? void 0 : o.allowedWindups, [
          "converge",
          "stance_brace"
        ]), k = Ft(Jn[C] ?? [C], o == null ? void 0 : o.allowedTrajectories, [C]), y = [ee], L = p.baseCadence ? [p.baseCadence, ...p.baseCadence === "snap" ? ["standard"] : ["snap"]] : ["standard", "snap"], R = Ft(te[ee] ?? zi, o == null ? void 0 : o.allowedImpacts, [
          "cross_star",
          "shock_ring"
        ]), a = Ft(ne[ee] ?? Ui, o == null ? void 0 : o.allowedAftermaths, [
          "sparks_chips",
          "dust_debris"
        ]), S = ((v = p.orthoTags) == null ? void 0 : v.mech) === "连击" ? ["double_echo", "std", "low_sweep", "high_drop"] : [...qi];
      }
      const d = f.weaponVariant ? h.findWeaponVariantOwner(f.weaponVariant) : null;
      if (d && !f.trajectory) {
        const C = h.WEAPON_ARCHETYPES[d.weaponKey];
        C && ot.trajectory[C.trajectory] && (k = [C.trajectory]);
      }
      f.windup && ot.windup[f.windup] && (G = [f.windup]), f.trajectory && (ot.trajectory[f.trajectory] || m.getCustomTrajectory(f.trajectory)) && (k = [f.trajectory]), f.material && (ot.material[f.material] || m.getCustomMaterial(f.material)) && (y = [f.material]), f.cadence && Zt[f.cadence] && (L = [f.cadence]), f.impact && ot.impact[f.impact] && (R = [f.impact]), f.aftermath && ot.aftermath[f.aftermath] && (a = [f.aftermath]), f.modifier && ot.modifier[f.modifier] && (S = [f.modifier]);
      const r = [];
      for (const C of k)
        for (const ee of y)
          for (const x of L)
            for (const te of R)
              for (const ne of S)
                r.push({ t: C, m: ee, c: x, im: te, md: ne, sig: `${C}|${ee}|${x}|${te}|${ne}` });
      const _ = F(r, e);
      let b = _.find(
        (C) => !W.has(C.sig) && !J.has(C.sig) && C.sig !== t
      );
      b || (b = _.find((C) => !W.has(C.sig) && C.sig !== t)), b || (Q++, b = _.find((C) => C.sig !== t) ?? _[0]);
      const K = b ?? {
        t: "close_slash",
        m: "steel",
        c: "standard",
        im: "cross_star",
        md: "std",
        sig: "close_slash|steel|standard|cross_star|std"
      }, N = F(G, e), w = F(a, e);
      let E = N[0] ?? "converge", g = w[0] ?? "sparks_chips";
      for (const C of N) {
        let ee = !1;
        for (const x of w) {
          const te = `${C}|${K.sig}|${x}`;
          if (!q.has(te)) {
            E = C, g = x, ee = !0;
            break;
          }
        }
        if (ee) break;
      }
      const u = !W.has(K.sig);
      W.add(K.sig), q.add(`${E}|${K.sig}|${g}`), J.add(K.sig), t = K.sig;
      const D = Zt[K.c] ?? qn, M = p.weaponKey === "shield_ward" || j === "fantasy" && (p.beatSeed & 1) === 1 ? "dome" : "bulwark", T = d ? d.weaponKey : p.weaponKey;
      let Y = d ? d.id : p.weaponVariant || "", z = d ? d.label : p.weaponVariantLabel || "";
      const U = (I = h.WEAPON_VARIANTS) == null ? void 0 : I[T];
      if (!d && !p.weaponVariantExplicit && U && U.length > 0) {
        let C = B.get(T);
        C || (C = /* @__PURE__ */ new Set(), B.set(T, C));
        const ee = F(U, e), x = ee.find((te) => !C.has(te.id)) ?? ee[0];
        x && (Y = x.id, z = x.label, C.add(x.id));
      } else if (Y && T) {
        let C = B.get(T);
        C || (C = /* @__PURE__ */ new Set(), B.set(T, C)), C.add(Y);
      }
      return {
        windup: E,
        trajectory: K.t,
        material: K.m,
        cadenceKey: K.c,
        cadence: D,
        impact: K.im,
        aftermath: g,
        modifier: K.md,
        shieldStyle: M,
        weaponKeyOverride: d ? d.weaponKey : "",
        weaponVariant: Y,
        weaponVariantLabel: z,
        deckMeta: {
          primarySig: K.sig,
          uniqueInScene: u,
          primaryPoolSize: _.length,
          deckCycles: Q
        },
        labels: {
          windup: ot.windup[E] ?? E,
          trajectory: ot.trajectory[K.t] ?? ((H = m.getCustomTrajectory(K.t)) == null ? void 0 : H.label) ?? K.t,
          material: ot.material[K.m] ?? ((Z = m.getCustomMaterial(K.m)) == null ? void 0 : Z.label) ?? K.m,
          cadence: D.label,
          impact: ot.impact[K.im] ?? K.im,
          aftermath: ot.aftermath[g] ?? g,
          modifier: ot.modifier[K.md] ?? K.md,
          weaponVariant: z
        }
      };
    }
    return {
      draw: V,
      getSummary: () => ({
        sceneUniquePrimary: W.size,
        sceneUniqueFull: q.size,
        persistentDrawn: J.size,
        deckCycles: Q
      })
    };
  }
  return {
    createNonRepeatingDeck: O
  };
}
function eo(s) {
  const { kernel: l, vfxExt: h, worldAdapters: m, stageHooks: O } = s, {
    drawCqRigAssetOnMain: A,
    drawCustomWeaponOverlay: X,
    drawCustomVfxOverlay: $,
    drawHeavyCarvedToken: P,
    drawGroundScars: j,
    drawFieldHazards: W
  } = s.tokenPainter, {
    evalConvergeMotes: q,
    resolveElemRamp: B,
    renderWindup: J,
    renderTrajectoryWithMaterial: t,
    renderImpact: Q,
    renderAftermath: F,
    drawDefenseOverlayVfx: V
  } = s.vfxPipeline;
  function p(o, n, G, k, y, L, R, a = 18, S = 112) {
    const d = n.artifact;
    if (!d || G < 0.03 || G > 0.58) return;
    const r = G < 0.13 ? l.easeOutCubic((G - 0.03) / 0.1) : 1, _ = G > 0.48 ? 1 - (G - 0.48) / 0.1 : 1, b = l.clamp(r * _, 0, 1);
    if (b <= 0.05) return;
    const K = [R.K2, R.GREEN.mid, R.CYAN.mid, R.VIOLET.mid, R.GOLD.mid], N = [R.K3, R.GREEN.hi, R.CYAN.hi, R.VIOLET.hi, R.GOLD.hi], w = K[d.qualityTier] ?? R.K2, E = N[d.qualityTier] ?? R.K3, g = l.getTone(R, n.toneKey);
    o.save(), o.globalAlpha = b, o.font = '900 8.5px "JetBrains Mono","PingFang SC",monospace';
    const D = `${d.name.length > 9 ? `${d.name.slice(0, 9)}…` : d.name}${d.charges ? ` [${d.charges}]` : ""}`, M = Math.ceil(o.measureText(D).width), T = d.fieldHazard ? `${d.modeLabel}·${d.fieldHazard.label}` : n.weaponLabel || d.modeLabel, Y = Math.min(
      Math.max(88, L - 12),
      26 + Math.max(M, Math.ceil(o.measureText(T).width)) + 10
    ), z = 22, U = l.clamp(Math.round(k - Y / 2), 6, Math.max(6, L - Y - 6)), v = Math.max(a, S - z - 4), I = l.clamp(Math.round(y - 102 - (1 - r) * 6), a, v), H = Math.max(32, Y - 28);
    o.fillStyle = R.K0, o.fillRect(U, I, Y, z), o.strokeStyle = w, o.lineWidth = 1.5, o.strokeRect(U + 0.5, I + 0.5, Y - 1, z - 1), o.fillStyle = R.K1, o.fillRect(U + 2, I + 2, 18, 18), o.imageSmoothingEnabled = !1, d.customIconRig && A(o, d.customIconRig, U + 11, I + 11, 16, 16) || l.drawMatrix16(o, d.iconKey, U + 3, I + 3, R, g, 1), o.fillStyle = E, o.textAlign = "left", o.textBaseline = "middle", o.fillText(D, U + 24, I + 7.5, H), o.font = '800 7.5px "JetBrains Mono","PingFang SC",monospace', o.fillStyle = R.K2, o.fillText(T, U + 24, I + 16, H), o.restore();
  }
  function c(o, n, G, k, y, L, R, a, S, d, r, _) {
    if (!R || L >= 0.78) return;
    const b = G.side === "foe" && !G.isDotTick, K = L < 0.14 ? l.easeOutCubic(l.clamp(L / 0.14, 0, 1)) : 1, N = L > 0.64 ? 1 - l.easeInQuad(l.clamp((L - 0.64) / 0.14, 0, 1)) : 1, w = Math.min(K, N);
    if (w <= 0.03) return;
    o.save();
    const E = n < 340, g = G.isDotTick ? "*" : G.isAssist ? "+" : b ? "<" : ">", u = E ? d.slice(0, 4) : d, D = Math.max(66, Math.min(138, Math.round(n * (E ? 0.36 : 0.42))));
    o.font = `${E ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`;
    const M = u ? Math.ceil(o.measureText(u).width) + 7 : 0;
    o.font = `${E ? "900 8.5px" : "900 9.5px"} "JetBrains Mono","PingFang SC",monospace`;
    const T = Math.min(D, Math.ceil(o.measureText(r).width));
    o.font = '900 7.5px "JetBrains Mono",monospace';
    const Y = _ ? Math.ceil(o.measureText(_).width) + 11 : 0, z = !E && y > 1 && y <= 8, U = z ? y * 5 + 6 : 0, v = 12 + M + T + Y + U, I = l.clamp(v + 14, Math.min(110, n - 12), Math.max(110, n - 12)), H = E ? 18 : 20, Z = Math.max(22, Math.round(l.lerp(22, I, w))), ee = Math.round(n * 0.5) - Math.round(Z / 2), x = Math.round(l.lerp(3, E ? 17 : 18, w)), te = b ? a.RED : G.isAssist ? a.GREEN : S;
    o.globalAlpha = l.clamp(w * 1.4, 0, 1), o.fillStyle = "rgba(0,0,0,0.62)", o.fillRect(ee + 2, x + 2, Z, H), o.fillStyle = a.K0, o.fillRect(ee - 1, x - 1, Z + 2, H + 2), o.fillStyle = a.K1, o.fillRect(ee + 1, x + 1, Z - 2, H - 2), o.fillStyle = a.K0, o.fillRect(ee + 2, x + 2, Z - 4, H - 4), o.fillStyle = te.mid, o.fillRect(ee, x, Z, 1), o.fillRect(ee, x + H - 1, Z, 1), o.fillRect(ee, x + 1, 3, H - 2), o.fillRect(ee + Z - 3, x + 1, 3, H - 2);
    const ne = Math.max(2, Math.round(Math.max(0, Z - 8) * l.clamp(L / 0.78, 0, 1)));
    if (o.fillStyle = a.K1, o.fillRect(ee + 4, x + H - 3, Math.max(0, Z - 8), 1), o.fillStyle = te.mid, o.fillRect(ee + 4, x + H - 3, ne, 1), Z > 42) {
      o.save(), o.beginPath(), o.rect(ee + 4, x + 1, Z - 8, H - 4), o.clip();
      const fe = x + Math.round((H - 2) * 0.5);
      let oe = ee + Math.max(6, Math.round((Z - v) * 0.5));
      if (o.font = '900 8.5px "JetBrains Mono","PingFang SC",monospace', o.textAlign = "left", o.textBaseline = "middle", o.fillStyle = te.hi, o.fillText(g, oe, fe), oe += 10, u && (o.font = `${E ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`, o.fillStyle = a.K2, o.fillText(u, oe, fe), oe += Math.ceil(o.measureText(u).width) + 6), o.font = `${E ? "900 8.5px" : "900 9.5px"} "JetBrains Mono","PingFang SC",monospace`, o.fillStyle = a.K3, o.fillText(r, oe, fe, D), oe += T + 5, _) {
        o.font = '900 7.5px "JetBrains Mono",monospace';
        const ce = Math.ceil(o.measureText(_).width) + 7;
        o.fillStyle = a.K1, o.fillRect(oe, x + Math.round((H - 10) * 0.5), ce, 10), o.strokeStyle = te.mid, o.lineWidth = 1, o.strokeRect(oe + 0.5, x + Math.round((H - 10) * 0.5) + 0.5, ce - 1, 9), o.fillStyle = te.hi, o.fillText(_, oe + 3.5, fe), oe += ce + 5;
      }
      if (z)
        for (let ce = 0; ce < y; ce++)
          o.fillStyle = ce === k ? te.hi : ce < k ? a.K2 : a.K1, o.fillRect(oe + ce * 5, x + 7.5, 3, 3);
      o.restore();
    }
    o.restore();
  }
  function i(o, n) {
    const G = !(o != null && o.isSwarm) && (o == null ? void 0 : o.sizeClass) === "colossal", k = !(o != null && o.isSwarm) && (o == null ? void 0 : o.sizeClass) === "compact", y = n ? G ? 30 : k ? 24 : 26 : G ? 36 : k ? 26 : 30, L = n ? 2 : G ? 4 : 3, R = o != null && o.isSwarm ? n ? 6 : 10 : 0;
    return Math.ceil(y * 0.5) + L + R;
  }
  function e(o, n, G, k, y) {
    const L = !!y.isCompact || o < 170, R = y.safeBox, a = Math.round(n * 0.44), S = Math.min(n - (L ? 6 : 8), R.y1), d = Math.max(a + 6, S - (L ? 6 : 7)), r = Math.round((S + d) * 0.5), _ = (b, K) => {
      const N = b.length, w = Math.max(15, ...b.map((u) => i(u, L))), E = K ? Math.max(Math.round(o * 0.58), R.x1 - w) : Math.min(Math.round(o * 0.42), R.x0 + w), g = Math.round(K ? o * (L ? 0.62 : 0.65) : o * (L ? 0.38 : 0.35));
      return b.map((u, D) => {
        const M = i(u, L);
        let T, Y = S;
        if (N <= 1) {
          const v = L ? 0.27 : 0.28;
          T = Math.round(K ? o * (1 - v) : o * v);
        } else if (N === 2)
          T = D === 0 ? g : E, Y = D === 0 ? S : d;
        else {
          const v = D / Math.max(1, N - 1);
          T = Math.round(l.lerp(g, E, v)), Y = D === 0 ? S : D === 1 ? d : r;
        }
        const z = Math.min(R.x0 + M, Math.round(o * 0.44)), U = Math.max(R.x1 - M, Math.round(o * 0.56));
        return {
          x: l.clamp(T, K ? Math.round(o * 0.54) : z, K ? U : Math.round(o * 0.46)),
          y: Y,
          halfW: M
        };
      });
    };
    return { horizonY: a, allyPos: _(G, !1), foePos: _(k, !0) };
  }
  function f(o, n, G, k, y, L, R) {
    var Fe, st, St, et, _t, Kt, mt;
    const a = m.getEffectivePalette((R == null ? void 0 : R.pal) ?? l.getPal()), S = n.width, d = n.height, r = n.getContext("2d", { alpha: !1 });
    if (!r) return null;
    r.imageSmoothingEnabled = !1;
    const _ = (R == null ? void 0 : R.metrics) ?? l.computeStageMetrics(G.w, G.h, S, d), b = _.safeBox, K = _.isCompact || S < 170, N = _.scale, w = L.context, E = L.roster, g = L.timeline, u = L.control, D = [], M = [], T = k * 1e-3, Y = g.events.length;
    if (Y === 0) return null;
    const z = Math.floor(k / g.beatMs), U = z < Y, v = Math.min(Y - 1, Math.max(0, z)), I = g.events[v];
    if (!I) return null;
    const H = U ? l.clamp((k - z * g.beatMs) / g.beatMs, 0, 1) : 1, Z = l.getTone(a, I.toneKey), C = I.recipe, ee = C.cadence, x = ee.hitCut, te = !U || H >= x, ne = te ? I.post : I.pre, fe = te ? I.hazardsAfter : I.hazardsBefore, oe = I.intensity, { horizonY: ce, allyPos: Se, foePos: Ee } = e(S, d, E.allies, E.foes, _), de = I.outcome === "fumble", Re = I.outcome === "miss", he = Re || de, Me = I.outcome === "crit", _e = { x: Math.round(S * 0.5), y: Math.round(d - 8), halfW: 16 }, ie = (I.side === "ally" ? Se[I.atkIdx] : Ee[I.atkIdx]) ?? (I.side === "ally" ? Se[0] : Ee[0]) ?? _e, ae = I.targetSide === "foe" ? Ee : Se, re = ae[I.defIdx] ?? ae[0] ?? _e, se = I.targetIdxs.map((le, be) => ({
      ...ae[le] ?? re,
      ti: le,
      delay: be * 0.055
    }));
    let ge = 0, me = 0;
    if (U && !I.isSelf && !I.isAssist && !I.isDotTick && H >= x && H <= x + 0.24) {
      const le = 1 - (H - x) / 0.24;
      let be = oe.shake;
      if (he ? be = Re && I.missKind === "deflect" ? 1 : 0 : I.fullAbsorb && (be = 1), I.killed ? be = Math.max(be, 4) : (Me || I.shieldBroken || I.vehicleBroken) && (be = Math.max(be, 3)), be > 0) {
        const Le = !!(_.isNarrow || K), He = Le ? I.killed ? 4 : Me || I.shieldBroken ? 3 : 2 : I.killed ? 6 : Me || I.shieldBroken ? 5 : 4, pe = Le ? 1 : 2;
        ge = l.clamp(
          Math.round(Math.sin(k * 0.46) * be * N * le),
          -He,
          He
        ), me = be >= 3 ? l.clamp(Math.round(-Math.min(2, be * 0.5) * N * le), -pe, pe) : 0;
      }
    }
    const ye = l.getBakedBg(
      S,
      d,
      w.biome,
      w.atmo,
      w.indoor,
      u.seed,
      a,
      (R == null ? void 0 : R.paletteId) || l.prefs.paletteId
    );
    ye ? r.drawImage(ye, 0, 0) : (r.fillStyle = a.K0, r.fillRect(0, 0, S, d)), j(r, L, z, H, Se, Ee, a), W(r, fe, Se, Ee, T, a, "back");
    const we = B(C.material, a, Z);
    let De = null;
    if (U)
      if (I.isSelf || I.isAssist) {
        const le = I.defenseEvent === "support_shield";
        De = {
          active: !0,
          mode: "support",
          focusX: re.x,
          focusY: re.y,
          windP: l.clamp(H / Math.max(0.1, x), 0, 1),
          intensity: 0.65,
          ramp: le ? B("cryo_shard", a, a.CYAN) : B(
            C.material === "holy_light" ? "holy_light" : "caustic_mist",
            a,
            a.GREEN
          )
        };
      } else H < x ? De = {
        active: !0,
        mode: "windup",
        focusX: ie.x,
        focusY: ie.y,
        windP: l.clamp(H / Math.max(0.05, x), 0, 1),
        intensity: 0.45 + (oe.tier >= 2 ? 0.3 : 0.1),
        ramp: I.trueDmg ? B("shadow_void", a, a.VIOLET) : we
      } : !he && H < x + 0.3 && (De = {
        active: !0,
        mode: "impact",
        focusX: re.x,
        focusY: re.y,
        intensity: 0.6 * (1 - (H - x) / 0.3),
        ramp: we
      });
    h.drawHd2dAtmosphere(r, S, d, ce, w, T, a, De);
    const Te = (le, be, Le) => {
      var it, lt;
      const He = !!Le.baselineLow, pe = {
        dx: 0,
        liftY: He ? 1 : 0,
        hitFlash: !1,
        flashHex: null,
        isActive: !1,
        afterDx: null,
        breath: Math.floor(T * (He ? 4.2 : 2.2) + be) % 2 === 0 ? 0 : 1,
        glintPulse: Math.floor(T * 3.4 + (Le.seed & 7)) % 5 === 0,
        healSweepP: -1
      };
      if (!U) return pe;
      const Xe = le === "ally" ? I.pre.allyHp[be] ?? 0 : I.pre.foeHp[be] ?? 0, qe = !I.isDotTick && I.side === le && I.atkIdx === be && Xe > 0, Ze = !I.isSelf && I.targetSide === le && I.targetIdxs.includes(be), We = le === "ally" ? 1 : -1;
      if (qe) {
        if (pe.isActive = !0, pe.breath = 0, I.isSelf && I.defenseEvent === "support_heal")
          return pe.healSweepP = l.clamp((H - 0.16) / 0.6, 0, 1), pe;
        const ve = [
          "close_slash",
          "cross_slash",
          "linear_thrust",
          "rapier_thrust",
          "point_burst",
          "hammer_smash",
          "shadow_rend"
        ].includes(C.trajectory), ht = C.modifier === "high_drop", nt = C.modifier === "low_sweep", Ae = I.isSelf || I.isAssist ? 3 : (ve ? Le.isSwarm ? 9 : 14 : 4) + (nt ? 4 : 0), xe = Math.max(2, Math.round(Ae * N)), Ce = Math.max(1, Math.round(4 * N));
        if (H < ee.windEnd) {
          const Je = l.easeInQuad(H / Math.max(0.05, ee.windEnd));
          pe.dx = -Math.round(Je * Ce) * We, ht ? pe.liftY = -Math.round(Je * 9 * N) : nt && (pe.liftY = Math.round(Je * 2));
        } else if (H < x + 0.24) {
          const Je = l.easeOutExpo(l.clamp((H - ee.windEnd) / 0.16, 0, 1));
          pe.dx = Math.round(l.lerp(-Ce, xe, Je)) * We, pe.liftY = ht ? -Math.round(l.lerp(11 * N, 0, Je)) : nt ? 2 : -Math.round(Math.sin(Je * Math.PI * 0.65) * 4 * N), pe.afterDx = Math.round(pe.dx * 0.45);
        } else if (H < 0.88) {
          const Je = l.easeOutCubic(l.clamp((H - (x + 0.24)) / 0.2, 0, 1));
          pe.dx = Math.round(l.lerp(xe, 0, Je)) * We;
        }
      }
      if (Ze && I.isAssist && H >= x)
        return pe.healSweepP = l.clamp((H - x) / 0.45, 0, 1), pe;
      if (Ze && !I.isAssist && H >= x && H <= 0.9) {
        const ve = l.clamp((H - x) / 0.44, 0, 1);
        if (he)
          if (de) pe.dx = 0;
          else if (I.missKind === "deflect") pe.dx = ve < 0.35 ? We : 0;
          else {
            const ht = Math.round(Math.max(4, 10 * N) * Math.sin(ve * Math.PI));
            pe.dx = -ht * We, pe.liftY = -2, pe.afterDx = Math.round(-ht * 0.4 * We);
          }
        else if (I.fullAbsorb || I.isControl)
          pe.dx = -Math.round(Math.max(2, 3 * N) * Math.sin(ve * Math.PI)) * We;
        else {
          const ht = ((it = I.artifact) == null ? void 0 : it.weaponWeight) === "heavy" ? 2 : ((lt = I.artifact) == null ? void 0 : lt.weaponWeight) === "light" ? -1 : 0, nt = Math.max(
            1,
            Math.round(
              (oe.knock + ht) * N * l.easeOutCubic(Math.min(1, ve * 1.6)) * (1 - Math.max(0, (ve - 0.58) / 0.42))
            )
          );
          pe.dx = -nt * We, pe.liftY = oe.lift > 0 && ve < 0.34 ? -Math.max(1, Math.round(oe.lift * N)) : 0;
          const Ae = H - x, xe = !!(I.killed || Me || I.shieldBroken || I.vehicleBroken), Ce = xe ? 0.11 : oe.tier >= 2 || I.trueDmg ? 0.08 : oe.tier >= 1 ? 0.06 : 0.04;
          Ae >= 0 && Ae <= Ce && (pe.hitFlash = !0, xe && Ae > 0.045 ? pe.flashHex = I.shieldBroken ? a.CYAN.hi : I.trueDmg ? a.VIOLET.hi : a.GOLD.hi : pe.flashHex = a.K3);
        }
      }
      return pe;
    }, Ie = (le, be) => Math.round(l.clampToSafeBox(le, b.y1, be, 0, b).x), Oe = [];
    E.allies.forEach((le, be) => {
      const Le = Se[be] ?? _e;
      Oe.push({
        u: le,
        idx: be,
        pos: Le,
        hp: ne.allyHp[be] ?? 0,
        sh: ne.allySh[be] ?? 0,
        vh: ne.allyVh[be] ?? 0,
        killedHere: I.targetSide === "ally" && I.killedIdxs.includes(be),
        pose: Te("ally", be, le)
      });
    }), E.foes.forEach((le, be) => {
      const Le = Ee[be] ?? _e;
      Oe.push({
        u: le,
        idx: be,
        pos: Le,
        hp: ne.foeHp[be] ?? 0,
        sh: ne.foeSh[be] ?? 0,
        vh: ne.foeVh[be] ?? 0,
        killedHere: I.targetSide === "foe" && I.killedIdxs.includes(be),
        pose: Te("foe", be, le)
      });
    }), Oe.sort((le, be) => le.pos.y - be.pos.y), (Fe = O == null ? void 0 : O.drawStageBackdrop) == null || Fe.call(O, r, { vw: S, vh: d, horizonY: ce, tSec: T, pal: a, K: l, data: L });
    for (const le of Oe) {
      let be = 16, Le = !1;
      le.hp <= 0 && (le.u.zeroHpBehavior === "downed" ? (be = 9, Le = !0) : U && le.killedHere && H >= x ? be = Math.round((1 - l.clamp((H - x) / 0.36, 0, 1)) * 14) : be = 0);
      const He = le.pos.halfW || i(le.u, K), pe = Ie(le.pos.x + le.pose.dx, He), Xe = le.u.isSwarm && !I.isSelf && !I.isAssist && I.targetSide === le.u.side && I.defIdx === le.idx, qe = U && Xe && I.swarmLoss > 0 && H >= x ? l.clamp((H - x) / 0.38, 0, 1) : 0;
      if (le.pose.afterDx !== null && be >= 16) {
        const We = Ie(le.pos.x + le.pose.afterDx, He);
        P(r, le.u, We, le.pos.y, le.hp, le.sh, le.vh, a, {
          ditherLv: 6,
          liftY: le.pose.liftY,
          tSec: T,
          compact: K,
          unitIdx: le.idx
        });
      }
      const Ze = le.pose.isActive && U && H >= ee.windEnd && H <= x + 0.28 ? Math.sin(
        l.clamp((H - ee.windEnd) / Math.max(0.1, x + 0.28 - ee.windEnd), 0, 1) * Math.PI
      ) : 0;
      if (P(r, le.u, pe, le.pos.y, le.hp, le.sh, le.vh, a, {
        bankOverlays: D,
        strikeKick: Ze,
        compact: K,
        unitIdx: le.idx,
        scopeId: R == null ? void 0 : R.scopeId,
        ditherLv: be,
        isDowned: Le,
        tSec: T,
        hitFlash: le.pose.hitFlash,
        flashHex: le.pose.flashHex,
        isActive: le.pose.isActive,
        liftY: le.pose.liftY,
        breath: le.pose.breath,
        glintPulse: le.pose.glintPulse,
        healSweepP: le.pose.healSweepP,
        healTone: Z,
        casualtyAnimP: qe,
        casualtyCount: I.swarmLoss
      }), le.pose.isActive && be >= 16 && !Le) {
        const We = Math.floor(T * 7) % 2, it = pe, lt = Math.max(
          6,
          Math.round(le.pos.y - (K ? 44 : 49) + le.pose.liftY + We)
        ), ve = le.u.side === "foe" ? a.RED : Z;
        r.fillStyle = a.K0, r.fillRect(it - 3, lt - 1, 7, 3), r.fillRect(it - 2, lt + 2, 5, 2), r.fillRect(it - 1, lt + 4, 3, 1), r.fillStyle = ve.hi, r.fillRect(it - 2, lt, 5, 1), r.fillRect(it - 1, lt + 1, 3, 1), r.fillStyle = a.K3, r.fillRect(it, lt + 2, 1, 1), l.fillBayer(r, Math.max(2, it - 14), Math.round(le.pos.y) - 1, 28, 2, 10, ve.mid);
      }
      be >= 16 && ((st = O == null ? void 0 : O.drawUnitOverlay) == null || st.call(O, r, {
        unit: le.u,
        cx: pe,
        groundY: le.pos.y + le.pose.liftY,
        hp: le.hp,
        isActive: le.pose.isActive,
        tSec: T,
        pal: a,
        K: l
      }));
    }
    W(r, fe, Se, Ee, T, a, "front");
    let Be = null;
    if (U) {
      const le = {
        fromX: ie.x,
        fromY: ie.y,
        targetX: re.x,
        targetY: re.y
      };
      if (!(((St = O == null ? void 0 : O.drawCustomFx) == null ? void 0 : St.call(O, r, {
        vw: S,
        vh: d,
        beat: I,
        beatT: H,
        fx: le,
        pal: a,
        tone: Z,
        tSec: T,
        K: l
      })) === !0)) {
        const Le = ((et = I.artifact) == null ? void 0 : et.weaponWeight) === "heavy" ? 1.12 : ((_t = I.artifact) == null ? void 0 : _t.weaponWeight) === "light" ? 0.9 : 1, He = l.clamp(0.72 + 0.28 * N, 0.72, 1), pe = (he || I.fullAbsorb ? 0.8 : oe.scale) * Le * He, Xe = !he && !I.fullAbsorb && oe.tier >= 2, qe = H < ee.windEnd ? l.clamp(H / Math.max(0.05, ee.windEnd), 0, 1) : -1, Ze = H < x ? l.clamp((H - 0.08) / Math.max(0.08, x - 0.08), 0, 1) : 1;
        if (J(r, S, C.windup, qe, I, le, a, Z, pe), I.isActiveSkill && qe > 0.05 && qe < 1 && q(
          r,
          le.fromX,
          le.fromY - 22,
          qe,
          10,
          I.beatSeed ^ 1306,
          a,
          w.worldDomain === "fantasy" ? we : a.GOLD,
          Math.round(14 * pe)
        ), I.isMultiHit && !he && !I.fullAbsorb && !I.isSelf && !I.isAssist) {
          const Ae = [x - 0.08, x + 0.08, x + 0.24].map(
            (xe) => l.clamp(xe, 0.16, 0.78)
          );
          Ae.forEach((xe, Ce) => {
            const Je = H >= xe && H <= xe + 0.24 ? l.clamp((H - xe) / 0.24, 0, 1) : -1;
            if (Je >= 0) {
              const gt = {
                fromX: le.fromX,
                fromY: le.fromY,
                targetX: le.targetX + (Ce - 1) * 5,
                targetY: le.targetY + (Ce % 2 === 0 ? -3 : 4)
              };
              t(
                r,
                S,
                C.trajectory,
                C.material,
                Je,
                1,
                I,
                gt,
                a,
                we,
                pe * (Ce === Ae.length - 1 ? 1.04 : 0.78),
                Ce === Ae.length - 1 && Xe,
                !1,
                M
              ), Q(
                r,
                C.impact,
                C.material,
                Je,
                I,
                gt,
                a,
                we,
                pe * (Ce === Ae.length - 1 ? 0.96 : 0.78),
                Ce === Ae.length - 1 && Xe
              );
            }
          }), F(
            r,
            C.aftermath,
            H >= x ? (H - x) * 1.05 : -1,
            I,
            le,
            a,
            we,
            oe.debris
          );
        } else {
          const Ae = I.isAoe && se.length > 1 ? se : [{ x: le.targetX, y: le.targetY, delay: 0 }];
          Ae.forEach((xe, Ce) => {
            const Je = H - (xe.delay || 0), gt = Je >= x - 0.02 && Je <= x + ee.actDur ? l.clamp((Je - (x - 0.02)) / ee.actDur, 0, 1) : -1, Dt = Je >= x ? (Je - x) * 1.05 : -1, bt = {
              fromX: le.fromX,
              fromY: le.fromY,
              targetX: xe.x,
              targetY: xe.y
            };
            t(
              r,
              S,
              C.trajectory,
              C.material,
              gt,
              Ze,
              I,
              bt,
              a,
              we,
              Ae.length > 1 ? pe * 0.88 : pe,
              Xe,
              he,
              M
            ), !he && !I.fullAbsorb && !I.isSelf && !I.isAssist && Q(
              r,
              C.impact,
              C.material,
              gt,
              I,
              bt,
              a,
              we,
              Ae.length > 1 ? pe * 0.88 : pe,
              Xe && Ce === 0
            ), F(
              r,
              C.aftermath,
              Dt,
              I,
              bt,
              a,
              we,
              he || I.fullAbsorb || I.isSelf || I.isAssist || I.isControl ? 0 : Math.floor(oe.debris / Ae.length)
            );
          });
        }
        V(r, I, H, x, le, a);
        const We = I.killed || oe.tier >= 3, it = !!(I.shieldBroken || I.vehicleBroken), lt = We || it || Me, ve = oe.tier >= 2 || I.isAoe || I.trueDmg, ht = oe.tier >= 1;
        if (u.enableFrameBreak && !he && !I.fullAbsorb && !I.isSelf && !I.isAssist && (lt || ve || ht)) {
          const Ae = We ? 0.42 : lt ? 0.34 : ve ? 0.28 : 0.2;
          if (H >= x && H < x + Ae) {
            const xe = l.clamp((H - x) / Ae, 0, 1), Ce = xe > 0.6 ? 1 - (xe - 0.6) / 0.4 : 1, Je = I.vehicleBroken ? B("holy_light", a, a.GOLD) : I.shieldBroken ? B("cryo_shard", a, a.CYAN) : I.trueDmg ? B("shadow_void", a, a.VIOLET) : we, gt = We ? 0.45 : Me || it ? 0.36 : ve ? 0.24 : 0.12, Dt = We || it || Me ? l.easeOutCubic(Math.min(1, xe * 3.5)) * Ce : 0;
            if (Be = {
              vigAlpha: gt * Ce,
              letterboxAmt: Dt,
              focusVx: re.x,
              focusVy: re.y - 20,
              ramp: Je
            }, lt) {
              const bt = re.x >= ie.x ? 1 : -1, Nt = l.clampToSafeBox(re.x, re.y - 20, 10, 10, b);
              h.drawElementalShatterShards(
                r,
                S,
                d,
                Math.round(Nt.x),
                Math.round(Nt.y),
                bt,
                xe,
                I.beatSeed,
                N,
                Je,
                We
              );
            }
          }
        }
      }
    }
    l.drawWeather(r, S, d, w.weather, T, u.seed, a, u.perfTier);
    for (const le of Oe) {
      if (!le.u.isSwarm || le.hp <= 0) continue;
      const be = Math.max(
        1,
        Math.ceil(le.hp / Math.max(1, le.u.maxHp) * Math.max(3, le.u.countMax))
      ), Le = le.u.swarmState === "collapsed" || le.hp / Math.max(1, le.u.maxHp) <= 0.35, He = `X${be}`, pe = l.measurePixelText(He, 1) + 4, Xe = le.pos.halfW || i(le.u, K), qe = Ie(le.pos.x + le.pose.dx, Xe), Ze = l.clamp(Math.round(qe + (le.u.side === "foe" ? 6 : -14)), 2, S - pe - 2), We = Math.max(6, Math.round(le.pos.y - (K ? 42 : 47) + le.pose.liftY));
      r.fillStyle = a.K0, r.fillRect(Ze - 1, We - 1, pe + 2, 9), r.fillStyle = Le ? a.RED.mid : a.GOLD.mid, r.fillRect(Ze, We, pe, 1), r.fillRect(Ze, We + 6, pe, 1), r.fillStyle = a.K0, r.fillRect(Ze, We + 1, pe, 5), l.drawPixelText(
        r,
        He,
        Ze + pe / 2,
        We + 3.5,
        Le ? a.RED.hi : a.GOLD.hi,
        Le ? a.RED.mid : a.K3,
        a.K0,
        1,
        "center"
      );
    }
    if (U && H >= x && H <= 0.94) {
      const le = l.clamp((H - x) / 0.48, 0, 1), be = Math.round(
        le < 0.24 ? l.easeOutExpo(le / 0.24) * 10 : 10 - l.easeInQuad((le - 0.24) / 0.76) * 3
      ), Le = l.clamp(
        Math.round(re.x),
        Math.min(22, b.x0 + 12),
        Math.max(22, S - 22)
      ), He = l.clamp(Math.round(re.y - (K ? 38 : 44) - be), 12, d - 14);
      if (I.isMultiHit && !he && !I.fullAbsorb && !I.isSelf && !I.isAssist && I.multiParts.length > 1) {
        const pe = [x - 0.08, x + 0.08, x + 0.24].map(
          (Xe) => l.clamp(Xe, 0.16, 0.78)
        );
        pe.forEach((Xe, qe) => {
          if (H < Xe || H > Xe + 0.34) return;
          const Ze = l.clamp((H - Xe) / 0.34, 0, 1), We = l.clamp(
            Math.round(re.x + (qe - 1) * Math.round(10 * N)),
            16,
            S - 16
          ), it = l.clamp(
            Math.round(re.y - 36 - qe * 4 - Math.sin(Ze * Math.PI) * 5),
            12,
            d - 12
          ), lt = I.multiParts[qe] ?? 1;
          l.drawPixelText(
            r,
            `-${lt}`,
            We,
            it,
            a.K3,
            qe === pe.length - 1 ? Z.hi : Z.mid,
            a.K0,
            1,
            "center"
          );
        });
      } else if (I.spawnedHazard && I.dmg === 0)
        l.drawPixelSeal(r, "FIELD", Le, He, le, a, a.GOLD);
      else if (I.isControl)
        l.drawPixelIcon5(r, "cc", Le - 13, He - 2, a.K3, a.GOLD.hi, a.K0), l.drawPixelText(r, "LOCK", Le + 4, He, a.K3, a.GOLD.hi, a.K0, 1, "center");
      else if (I.defenseEvent === "warp_apply")
        l.drawPixelIcon5(r, "warp", Le - 13, He - 2, a.K3, a.VIOLET.hi, a.K0), l.drawPixelText(r, "WARP", Le + 4, He, a.K3, a.VIOLET.hi, a.K0, 1, "center");
      else if (I.defenseEvent === "support_shield")
        l.drawPixelIcon5(r, "shield", Le - 13, He - 2, a.K3, a.CYAN.hi, a.K0), l.drawPixelText(r, `+${I.dmg}`, Le + 4, He, a.K3, a.CYAN.hi, a.K0, 1, "center");
      else if (I.defenseEvent === "support_heal")
        l.drawPixelIcon5(r, "heal", Le - 13, He - 2, a.K3, a.GREEN.hi, a.K0), l.drawPixelText(
          r,
          `+${I.dmg}`,
          Le + 4,
          He,
          a.K3,
          a.GREEN.hi,
          a.K0,
          1,
          "center"
        );
      else if (Re) {
        const pe = I.missKind === "deflect" ? "GUARD" : I.missKind === "resist" ? "RESIST" : "MISS", Xe = I.missKind === "deflect" ? a.GOLD.hi : I.missKind === "resist" ? a.CYAN.hi : a.K2;
        l.drawPixelText(r, pe, Le, He, a.K3, Xe, a.K0, 1, "center");
      } else if (I.outcome === "fumble")
        l.drawPixelText(r, "FAIL", Le, He, a.K3, a.RED.mid, a.K0, 1, "center");
      else if (I.fullAbsorb)
        l.drawPixelIcon5(r, "shield", Le - 13, He - 2, a.K3, a.CYAN.hi, a.K0), l.drawPixelText(
          r,
          `-${I.shieldAbsorb || I.vehicleAbsorb || 0}`,
          Le + 4,
          He,
          a.CYAN.hi,
          a.CYAN.mid,
          a.K0,
          1,
          "center"
        );
      else if (I.dmg > 0) {
        const pe = `-${I.dmg}`, Xe = !K && (Me || oe.tier >= 3) ? 2 : 1, qe = l.measurePixelText(pe, Xe), Ze = Math.ceil(qe / 2), We = Ze + (I.trueDmg || Me ? 9 : 2), it = Ze + 2, lt = Math.ceil(5 * Xe / 2) + 2, ve = b.x0 + We, ht = b.x1 - it, nt = ve <= ht ? l.clamp(Math.round(re.x), ve, ht) : Math.round((b.x0 + b.x1) * 0.5), Ae = l.clamp(
          He,
          Math.max(12, b.y0 + lt),
          Math.max(12, b.y1 - lt)
        );
        Me && le < 0.45 && l.drawPixelSpark(
          r,
          nt,
          Ae,
          Math.round(9 * N * (1 - le)),
          a.GOLD.hi,
          a.K0
        ), I.trueDmg ? l.drawPixelIcon5(
          r,
          "true_d",
          nt - Ze - 8,
          Ae - 2,
          a.K3,
          a.VIOLET.hi,
          a.K0
        ) : Me && l.drawPixelIcon5(r, "crit", nt - Ze - 8, Ae - 2, a.K3, Z.hi, a.K0), l.drawPixelText(
          r,
          pe,
          nt,
          Ae,
          a.K3,
          I.trueDmg ? a.VIOLET.hi : Me || oe.tier >= 2 ? Z.hi : Z.mid,
          a.K0,
          Xe,
          "center"
        );
      } else
        l.drawPixelText(r, "FX", Le, He, a.K3, Z.hi, a.K0, 1, "center");
      if (H >= x + 0.16) {
        const pe = l.clamp((H - (x + 0.16)) / 0.24, 0, 1), Xe = Math.round(d * 0.5);
        I.killed ? l.drawPixelSeal(
          r,
          I.zeroHpBehavior === "downed" ? "DOWN" : "KO",
          S * 0.5,
          Xe,
          pe,
          a,
          Z
        ) : I.vehicleBroken ? l.drawPixelSeal(r, "ARMOR", S * 0.5, Xe, pe, a, a.GOLD) : I.shieldBroken ? l.drawPixelSeal(r, "BREAK", S * 0.5, Xe, pe, a, a.CYAN) : I.trueDmg ? l.drawPixelSeal(
          r,
          Me ? "TRUE CRIT" : "TRUE",
          S * 0.5,
          Xe,
          pe,
          a,
          a.VIOLET
        ) : Me && l.drawPixelSeal(r, "CRIT", S * 0.5, Xe, pe, a, Z);
      }
    }
    const { w: Pe, h: $e } = G, Ve = S * 2, Ge = d * 2, Ne = Math.floor((Pe - Ve) / 2), at = Math.floor(($e - Ge) / 2), wt = { x0: Ne + 2, y0: at + 2, x1: Ne + Ve - 2, y1: at + Ge - 2 };
    if (o.fillStyle = a.K0, o.fillRect(0, 0, Pe, $e), o.save(), o.translate(ge * 2, me * 2), o.imageSmoothingEnabled = !1, o.drawImage(n, 0, 0, S, d, Ne, at, Ve, Ge), D.length > 0)
      for (const le of D) {
        o.save();
        try {
          const be = Ne + le.slotX * 2, Le = at + le.slotY * 2, He = !!((Kt = le.entry.meta) != null && Kt.overflow);
          He || (o.beginPath(), o.rect(be, Le, 40, 40), o.clip());
          const pe = le.downed ? "downed" : le.hitFlash ? "hit" : le.strikeKick > 0.05 ? "attack" : "idle", Xe = le.downed ? 1 : le.hitFlash ? 0.25 : l.clamp(le.strikeKick || 0, 0, 1), qe = He ? K ? 46 : 58 : 38;
          typeof le.entry.drawSprite == "function" ? le.entry.drawSprite(
            o,
            be + 20,
            Le + 39,
            a,
            le.tone,
            {
              tSec: T,
              phase: pe,
              progress: Xe,
              breath: le.breath || 0,
              strikeKick: le.strikeKick || 0
            },
            {
              maxDrawW: qe,
              maxDrawH: qe,
              hitFlash: le.hitFlash,
              flipX: le.isFoe,
              integerSnap: !0,
              safeRect: He ? wt : null
            }
          ) : le.entry.rig && A(o, le.entry.rig, be + 20, Le + 20, qe, qe, {
            tSec: T,
            progress: Xe,
            flipX: le.isFoe,
            alpha: le.downed ? 0.55 : 1
          });
        } catch {
        } finally {
          o.restore();
        }
      }
    if (M.length > 0)
      for (const le of M)
        try {
          le.kind === "weapon" ? X(o, Ne, at, le) : $(o, Ne, at, Ve, Ge, le);
        } catch {
        }
    o.restore(), Be && h.drawHd2dImpactVignette(
      o,
      Pe,
      $e,
      Ne + Be.focusVx * 2,
      at + Be.focusVy * 2,
      Be,
      a
    ), o.save(), o.translate(ge, me);
    const kt = w.round.initiativeLabel ? ` · ${w.round.initiativeLabel}` : "", ze = K ? `${w.round.roundTag} // ${E.allies.length}V${E.foes.length}${kt}` : `${w.round.roundTag} // ${E.allies.length}V${E.foes.length} · ${w.worldDomainLabel}${kt}`, ut = Math.max(84, Math.floor(Pe * (K ? 0.56 : 0.62))), Ot = Math.max(54, Math.floor(Pe * (K ? 0.36 : 0.34)));
    l.drawCornerBadge(o, ze, a, Z, ut), l.drawComicText(
      o,
      `${w.biomeLabel}·${w.indoor ? "室内" : w.atmoLabel}·${w.weatherLabel}`,
      Pe - 6,
      10,
      a.K2,
      a.K0,
      "right",
      `${K ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`,
      2,
      Ot
    );
    const yt = (R == null ? void 0 : R.tickerStyle) ?? "tactical";
    U && I.artifact && p(
      o,
      I,
      H,
      Ne + ie.x * 2,
      at + ie.y * 2,
      Pe,
      a,
      yt === "tactical" ? K ? 38 : 42 : 18,
      $e
    );
    const Mt = (I.isDotTick ? I.defName ?? "" : I.atkName ?? "").slice(0, 6), Qe = String(I.move || "").slice(0, K ? 10 : 12);
    let Ye = "";
    I.killed ? Ye = I.zeroHpBehavior === "downed" ? "DOWN" : "KO" : I.isAssist ? Ye = "ASSIST" : I.isControl ? Ye = "CC" : I.defenseEvent === "warp_apply" ? Ye = "WARP" : I.spawnedHazard ? Ye = "FIELD" : I.outcome === "crit" ? Ye = "CRIT" : I.outcome === "miss" ? Ye = I.missKind === "deflect" ? "GUARD" : I.missKind === "resist" ? "RESIST" : "MISS" : I.trueDmg ? Ye = "TRUE" : I.isAoe && (Ye = "AOE");
    const Ke = ((mt = I.roll) == null ? void 0 : mt.advantageDelta) ?? 0;
    if (Ke > 0 ? Ye = Ye ? `ADV·${Ye}` : "ADV+" : Ke < 0 && (Ye = Ye ? `DIS·${Ye}` : "DIS-"), yt === "tactical")
      c(
        o,
        Pe,
        I,
        v,
        Y,
        H,
        U,
        a,
        Z,
        Mt,
        Qe,
        Ye
      );
    else if (yt === "float" && U && H >= 0.06 && H <= 0.78) {
      const le = Math.min(84, Pe - 12), be = l.clamp(
        Math.round(Ne + ie.x * 2 - le * 0.5),
        6,
        Math.max(6, Pe - le - 6)
      ), Le = Math.max(24, at + ie.y * 2 - 96);
      o.fillStyle = a.K0, o.fillRect(be, Le - 8, le, 15), o.strokeStyle = Z.mid, o.lineWidth = 1, o.strokeRect(be + 0.5, Le - 7.5, le - 1, 14), l.drawComicText(
        o,
        Qe,
        be + le * 0.5,
        Le,
        Z.hi,
        a.K0,
        "center",
        '900 8.5px "JetBrains Mono","PingFang SC",monospace',
        1.5,
        le - 6
      );
    } else {
      const le = Math.max(2, Math.round((Pe - 28) * H));
      o.fillStyle = a.K1, o.fillRect(0, $e - 2, Pe - 26, 2), o.fillStyle = Z.mid, o.fillRect(0, $e - 2, le, 2);
    }
    return o.restore(), {
      adapterLabel: w.adapterLabel,
      worldDomainLabel: w.worldDomainLabel,
      beatIdx: v,
      beatNum: v + 1,
      beatTotal: Y,
      inActive: U,
      postImpact: te,
      snap: ne,
      activeHazards: fe,
      move: I.move,
      weaponLabel: C.weaponVariantLabel || I.weaponVariantLabel || I.weaponLabel || "",
      toneKey: I.toneKey,
      actionTopology: I.actionTopology,
      statusTag: I.spawnedHazard ? I.spawnedHazard.label : I.isControl ? I.controlLabel ?? "控场" : I.isAssist ? "友方支援" : oe.label,
      recipeLabels: C.labels,
      routeTier: I.routeTier || ""
    };
  }
  return {
    drawArtifactCutIn: p,
    drawUpperPopoutSkillSlot: c,
    getUnitHalfWidth: i,
    computePositions: e,
    renderFrame: f
  };
}
function to(s) {
  const { kernel: l, parser: h, createNonRepeatingDeck: m } = s;
  function O(j) {
    const W = j.seed;
    let q = W % 5;
    j.archetype === "mech" ? q = 4 : j.archetype === "armored" || j.archetype === "boss" ? q = 1 : j.archetype === "spirit" && (q = 2);
    const B = q === 4 ? 4 : (W >>> 6) % 5, J = j.sizeClass === "colossal" || j.qualityTier >= 3 ? 2 : j.shield > 0 || j.vehicle > 0 || j.qualityTier >= 2 ? 1 : 0, t = {
      shoulder: (W >>> 11) % 8,
      head: (W >>> 14) % 12,
      glint: (W >>> 18) % 7,
      prop: (W >>> 21) % 8
    }, Q = ["CYAN", "GOLD", "GREEN"], F = j.archetype === "slime" ? "GREEN" : j.archetype === "spirit" ? "VIOLET" : j.archetype === "mech" ? "CYAN" : j.side === "foe" ? (W & 3) === 0 ? "GOLD" : "RED" : Q[(W >>> 24) % 3] ?? "CYAN";
    return { ...j, toneKey: F, frame: { chamfer: q, hatch: B, crown: J }, portrait: t };
  }
  function A(j, W, q, B) {
    const J = {
      ...q ?? {},
      loc: (B == null ? void 0 : B.loc) || (q == null ? void 0 : q.loc) || "",
      weather: (q == null ? void 0 : q.weather) || (B == null ? void 0 : B.weather) || void 0
    }, t = h.normalizeCombatScene({
      parsed: W,
      scene: J,
      statData: (B == null ? void 0 : B.statData) ?? (B == null ? void 0 : B.rawStat) ?? (q == null ? void 0 : q.statData),
      prevStat: (B == null ? void 0 : B.prevStat) ?? (B == null ? void 0 : B.prevStatData) ?? (q == null ? void 0 : q.prevStat) ?? null,
      heroWeapon: (B == null ? void 0 : B.heroWeapon) ?? "",
      rawFightText: q == null ? void 0 : q.rawFightText,
      floorId: typeof (B == null ? void 0 : B.floorId) == "number" ? B.floorId : -1
    }), Q = t.context, F = t.control, V = di[F.seed % di.length] ?? "ruins", p = Ji(Q.propStyle) ? Q.propStyle : Ji(Q.biome) ? Q.biome : V;
    let c = Q.weather && Xi[Q.weather] ? Q.weather : ji[p].weather;
    Q.indoor && (c === "rain" || c === "snow") && (c = "dust");
    const i = Fi[(F.seed >>> 4) % Fi.length] ?? "night", e = vn(Q.atmo) ? Q.atmo : i, f = m(
      Q.activeWorldPacks,
      (F.seed ^ Math.imul(F.recipeSalt ?? 0, 2654435761)) >>> 0,
      (q == null ? void 0 : q.deckHistory) instanceof Set ? q.deckHistory : null
    ), o = t.timeline.events.map((G) => ({
      ...G,
      recipe: f.draw(G, F.chaosMix, F.recipeLock)
    })), n = f.getSummary();
    return {
      context: {
        ...Q,
        biome: p,
        biomeLabel: ji[p].label,
        weather: c,
        weatherLabel: Xi[c] ?? "浮尘",
        atmo: e,
        atmoLabel: Un[e]
      },
      roster: {
        allies: t.roster.allies.map(O),
        foes: t.roster.foes.map(O)
      },
      timeline: {
        events: o,
        beatMs: t.timeline.beatMs
      },
      delta: t.delta,
      control: {
        ...F,
        deckSummary: n,
        perfTier: l.prefs.perfTier,
        paletteId: l.prefs.paletteId,
        enableInvertFlash: F.enableInvertFlash ?? !1,
        enableFrameBreak: F.enableFrameBreak ?? !0
      }
    };
  }
  function X(j) {
    return j.timeline.events.length * j.timeline.beatMs + 340;
  }
  function $(j, W) {
    var Q, F, V;
    const q = j.timeline.events, B = j.timeline.beatMs;
    let J = q.findIndex(
      (p) => p.intensityTier >= 2 || p.killed || p.shieldBroken || p.isAssist
    );
    J < 0 && (J = 0);
    const t = ((V = (F = (Q = q[J]) == null ? void 0 : Q.recipe) == null ? void 0 : F.cadence) == null ? void 0 : V.hitCut) ?? 0.4;
    return Math.min(J * B + Math.round(B * Math.min(0.85, t + 0.12)), W - 40);
  }
  function P(j, W = !1) {
    const q = [], B = j.timeline.events, J = j.timeline.beatMs, t = {
      source: W ? "studio" : "stage",
      kind: j.context.kind || "combat",
      floorId: j.context.floorId ?? -1
    }, Q = (F) => {
      var V;
      return F.killed ? 145 : F.outcome === "crit" || F.shieldBroken || F.vehicleBroken ? 110 : F.trueDmg || F.isAoe || F.intensity && F.intensity.tier >= 2 || ((V = F.artifact) == null ? void 0 : V.weaponWeight) === "heavy" ? 80 : F.intensity && F.intensity.tier >= 1 || F.isActiveSkill ? 45 : 18;
    };
    return B.forEach((F, V) => {
      if (F.isSelf || F.isAssist || F.isDotTick) return;
      const p = F.recipe.cadence.hitCut;
      if (F.isMultiHit && F.outcome !== "miss" && F.outcome !== "fumble" && !F.fullAbsorb) {
        const i = [p - 0.1, p + 0.06, p + 0.22].map((f) => l.clamp(f, 0.16, 0.78)), e = F.killed ? 145 : F.outcome === "crit" || F.shieldBroken || F.vehicleBroken ? 110 : 90;
        i.forEach((f, o) => {
          const n = o === i.length - 1;
          q.push({
            ...t,
            id: `mh_${V}_${o}`,
            atMs: V * J + Math.round(J * f),
            stopMs: n ? e : 20,
            invMs: 0,
            invKind: "none",
            evType: n && F.outcome === "crit" ? "crit" : "strike",
            beat: F
          });
        });
        return;
      }
      const c = V * J + Math.round(J * p);
      if (F.outcome === "miss") {
        q.push({
          ...t,
          id: `def_${V}`,
          atMs: c,
          stopMs: F.missKind === "deflect" ? 20 : 0,
          invMs: 0,
          invKind: "none",
          evType: "miss",
          beat: F
        });
        return;
      }
      if (F.outcome === "fumble") {
        q.push({
          ...t,
          id: `fmb_${V}`,
          atMs: c,
          stopMs: 55,
          invMs: 0,
          invKind: "none",
          evType: "fumble",
          beat: F
        });
        return;
      }
      if (F.fullAbsorb) {
        q.push({
          ...t,
          id: `abs_${V}`,
          atMs: c,
          stopMs: 25,
          invMs: 0,
          invKind: "none",
          evType: "strike",
          beat: F
        });
        return;
      }
      q.push({
        ...t,
        id: `hit_${V}`,
        atMs: c,
        stopMs: Q(F),
        invMs: 0,
        invKind: "none",
        evType: F.outcome === "crit" ? "crit" : "strike",
        beat: F
      });
    }), q;
  }
  return {
    enrichVisualGenes: O,
    normalizeData: A,
    getDurationMs: X,
    getPreviewMs: $,
    getTriggers: P
  };
}
function io(s) {
  const { kernel: l, worldAdapters: h, spriteBank: m } = s;
  let O = null, A = null, X = null, $ = 0, P = 0;
  function j(i, e, f, o, n, G, k = {}) {
    if (!e || !i) return !1;
    O || (O = Mi());
    const y = typeof k.progress == "number" ? ql(e, k.progress) : e, L = k.renderP ?? 2, R = O.renderToBuffer(y, {
      pixelScale: L,
      progress: k.progress,
      timeSec: k.tSec,
      outlineMode: k.outlineMode !== void 0 ? k.outlineMode : y.outlineMode,
      outlineRatio: y.outlineRatio || 0.2
    });
    if (!(R != null && R.width) || !R.height || (A || (A = l.createOffscreen(R.width, R.height)), !A)) return !1;
    (A.width !== R.width || A.height !== R.height) && (A.width = R.width, A.height = R.height);
    const a = A.getContext("2d");
    if (!a) return !1;
    (!X || $ !== R.width || P !== R.height) && (X = a.createImageData(R.width, R.height), $ = R.width, P = R.height), X.data.set(R.data), a.putImageData(X, 0, 0);
    const S = Math.min(n / (y.stageW || 24), G / (y.stageH || 24)), d = Math.max(4, Math.round(R.width / L * S)), r = Math.max(4, Math.round(R.height / L * S));
    return i.save(), i.imageSmoothingEnabled = !1, i.translate(Math.round(f), Math.round(o)), k.flipX && i.scale(-1, 1), k.angleDeg && i.rotate(k.angleDeg * Math.PI / 180), typeof k.alpha == "number" && (i.globalAlpha = l.clamp(k.alpha, 0, 1)), i.drawImage(
      A,
      0,
      0,
      R.width,
      R.height,
      Math.round(-d * (k.pivotX ?? 0.5)),
      Math.round(-r * (k.pivotY ?? 0.5)),
      d,
      r
    ), i.restore(), !0;
  }
  function W(i, e, f, o) {
    const n = o.customWeaponVariant;
    if (!(n != null && n.rig)) return;
    const G = l.clamp(o.actP, 0, 1), k = o.dir || 1, y = o.fxCoord, L = n.motionPreset || "melee_sweep";
    let R = y.targetX, a = y.targetY - 20, S = 0;
    const d = k < 0;
    if (L === "melee_sweep") {
      const _ = l.easeOutExpo(l.clamp(G / 0.65, 0, 1));
      R = y.targetX - k * 8, a = y.targetY - 20, S = l.lerp(-78, 52, _);
    } else if (L === "thrust") {
      const _ = G < 0.45 ? l.easeOutExpo(G / 0.45) : 1 - l.easeInQuad((G - 0.45) / 0.55);
      R = l.lerp(y.fromX + k * 10, y.targetX, _), a = l.lerp(y.fromY - 19, y.targetY - 20, _), S = 0;
    } else if (L === "projectile") {
      const _ = l.easeOutQuad(l.clamp(G / 0.72, 0, 1));
      R = l.lerp(y.fromX + k * 12, y.targetX, _), a = l.lerp(y.fromY - 20, y.targetY - 20, _) - Math.sin(_ * Math.PI) * 8, S = 0;
    } else if (L === "beam_cast")
      R = y.fromX + k * 13, a = y.fromY - 22, S = -18 + Math.sin(G * Math.PI) * 14;
    else if (L === "shield_guard")
      R = y.targetX + k * 14, a = y.targetY - 20, S = 0;
    else if (L === "sky_drop") {
      const _ = l.easeInQuad(l.clamp(G / 0.5, 0, 1));
      R = y.targetX, a = l.lerp(2, y.targetY - 10, _), S = 90;
    }
    const r = G > 0.78 ? 1 - (G - 0.78) / 0.22 : 1;
    j(
      i,
      n.rig,
      e + R * 2,
      f + a * 2,
      Math.round(44 * (o.sc || 1)),
      Math.round(44 * (o.sc || 1)),
      {
        progress: G,
        flipX: d,
        angleDeg: S,
        alpha: r,
        pivotX: 0.25,
        pivotY: 0.75
      }
    );
  }
  function q(i, e, f, o, n, G) {
    const k = G.vfx;
    if (!(k != null && k.rig)) return;
    const y = l.clamp(G.actP, 0, 1), L = G.fxCoord, R = L.targetX >= L.fromX ? 1 : -1;
    let a = e + L.targetX * 2, S = f + (L.targetY - 20) * 2, d = Math.round(52 * (G.sc || 1)), r = Math.round(52 * (G.sc || 1));
    if (k.anchor === "attacker")
      a = e + L.fromX * 2, S = f + (L.fromY - 20) * 2;
    else if (k.anchor === "projectile") {
      const _ = l.easeOutQuad(y);
      a = e + l.lerp(L.fromX + R * 10, L.targetX, _) * 2, S = f + l.lerp(L.fromY - 20, L.targetY - 20, _) * 2;
    } else k.anchor === "fullscreen" && (a = e + o * 0.5, S = f + n * 0.5, d = o, r = n);
    j(i, k.rig, a, S, d, r, {
      progress: y,
      flipX: R < 0 && k.anchor === "projectile"
    });
  }
  function B(i) {
    if (i) return String(i).trim();
    const e = h.getEnabledPackIds();
    if (e.length > 0) {
      const f = e.find((n) => n && n !== "realistic" && n !== "fantasy");
      if (f) return f.trim();
      const o = e[0];
      if (o) return o.trim();
    }
    return "";
  }
  function J(i, e) {
    if (!m) return null;
    const f = String(i || "").trim();
    if (!f) return null;
    const o = B(e);
    if (typeof m.resolve == "function")
      return m.resolve(f, { scopeId: o });
    const n = Ct(f);
    if (typeof m.get == "function") {
      const G = (o ? m.get(`${o}::${f}`) ?? (n ? m.get(`${o}::${n}`) : null) : null) ?? m.get(f) ?? (n ? m.get(n) : null) ?? null;
      if (G && (typeof G.drawSprite == "function" || G.rig))
        return G;
    }
    if (typeof m.getSpriteToken == "function") {
      const G = (o ? m.getSpriteToken(`${o}::${f}`) ?? (n ? m.getSpriteToken(`${o}::${n}`) : null) : null) ?? m.getSpriteToken(f) ?? (n ? m.getSpriteToken(n) : null) ?? null;
      if (G != null && G.rig)
        return G;
    }
    return null;
  }
  function t(i, e, f) {
    const o = e.STAND_MATS, n = i.side === "foe", G = i.sizeClass === "colossal" || i.archetype === "boss" || (i.qualityTier || 0) >= 3;
    return n ? G ? o.boss_crimson : o.foe_obsidian : !!(i.isHero || i.isMain || i.slotIdx === 0 || i.role === "hero" || f && f.unitIdx === 0) ? o.hero_walnut : o.ally_ivory;
  }
  function Q(i, e, f, o, n) {
    const G = Math.min(7, Math.abs(n || 0) * 0.55), k = Math.max(8, Math.round(o + 3 - G)), y = n < -4 ? 2 : 3, L = n < -4 ? 0.62 : 1, R = Math.round(e), a = Math.round(f) + 1;
    i.save();
    const S = [
      [k, y, `rgba(20,14,34,${(0.28 * L).toFixed(2)})`],
      [
        Math.max(5, Math.round(k * 0.72)),
        Math.max(1, y - 1),
        `rgba(18,12,30,${(0.46 * L).toFixed(2)})`
      ]
    ];
    for (const [d, r, _] of S) {
      i.fillStyle = _;
      for (let b = -r; b <= r; b++) {
        const K = b / Math.max(1, r + 0.35), N = Math.round(d * Math.sqrt(Math.max(0, 1 - K * K)));
        N > 0 && i.fillRect(R - N, a + b, N * 2, 1);
      }
    }
    i.restore();
  }
  function F(i, e, f, o, n, G, k, y, L) {
    const R = !!L.compact, a = !e.isSwarm && e.sizeClass === "colossal", S = !e.isSwarm && e.sizeClass === "compact", d = R ? a ? 30 : S ? 24 : 26 : a ? 36 : S ? 26 : 30, r = R ? a ? 40 : S ? 34 : 36 : a ? 46 : S ? 34 : 40, _ = R ? a ? 4 : 3 : a ? 5 : 4, b = R ? 2 : a ? 4 : 3, K = !!L.hitFlash, N = !!L.isActive, w = !!L.isDowned || n <= 0 && e.zeroHpBehavior === "downed";
    let E = typeof L.ditherLv == "number" ? L.ditherLv : 16;
    if (n <= 0 && E >= 16 && (E = w ? 9 : 13), E <= 0) return;
    const g = e.altitude === "airborne" && n > 0 && !w ? -9 + Math.round(Math.sin((L.tSec ?? 0) * 4.5 + (e.seed & 7)) * 2) : 0, u = Math.round((L.liftY ?? 0) + g), D = Math.round(L.breath ?? 0), M = l.getTone(y, e.toneKey), T = l.clamp(n / Math.max(1, e.maxHp), 0, 1), Y = e.frame, z = e.side === "foe", U = t(e, y, L), v = U.outline || y.OUTLINE.ink || y.K0, I = L.flashHex || y.K3;
    E >= 8 && Q(i, f + (z ? 1 : -1), o, (d + b) * 0.5, u);
    const H = Math.round(f - d / 2), Z = Math.round(o - r - _ + u + (w ? 3 : 0)), C = 22, ee = 22, x = Math.round(f - C / 2), te = Z + (R ? a ? 3 : 2 : a ? 5 : 3);
    if (E < 16) {
      if (w) {
        const _e = R ? z ? 2 : -2 : z ? 4 : -4, ie = Math.round(o), ae = Z + Math.round(r * 0.54), re = Math.max(8, ie - ae);
        i.fillStyle = v, i.fillRect(H - 1, ae, d + 2, re + 1), i.fillStyle = U.shade, i.fillRect(H, ae + 1, d, re - 1), i.fillStyle = U.body, i.fillRect(H + 1, ae + 2, d - 2, Math.max(2, re - 4)), i.fillStyle = U.bevel, i.fillRect(H + 1, ae + 1, d - 2, 1);
        const se = H + _e, ge = Z + 6, me = Math.max(10, ae - 3 - ge);
        i.fillStyle = v, i.fillRect(se - 1, ge - 1, d + 2, me + 2), i.fillStyle = U.body, i.fillRect(se, ge, d, me), i.fillStyle = U.shade, i.fillRect(se + 1, ge + 2, d - 2, Math.max(2, me - 3)), i.fillStyle = v, i.fillRect(se, ge, 4, 3), i.fillRect(se + d - 3, ge, 3, 2), i.fillStyle = U.trim, i.fillRect(se + 4, ge, d - 7, 1), i.fillStyle = U.slot, i.fillRect(x + _e, te + 4, C, Math.max(6, Math.min(ee, me - 4)));
        const ye = J(e.name, L.scopeId);
        ye && Array.isArray(L.bankOverlays) ? L.bankOverlays.push({
          entry: ye,
          slotX: x + 1 + _e,
          slotY: te + 5,
          isFoe: z,
          hitFlash: !1,
          downed: !0,
          breath: 0,
          strikeKick: 0,
          tone: M
        }) : l.drawPortrait20(
          i,
          e.portrait,
          x + 1 + _e,
          te + 5,
          z,
          y,
          M,
          { ditherLv: 7, hitFlash: !1, glintPulse: !1, isFoe: z },
          e.archetype
        ), l.drawJaggedLine(
          i,
          se - 1,
          ae - 2,
          se + d,
          ae - 5,
          5,
          2,
          e.seed ^ 57005,
          v,
          3
        ), l.drawJaggedLine(
          i,
          se,
          ae - 3,
          se + d - 1,
          ae - 6,
          5,
          2,
          e.seed ^ 57005,
          y.RED.mid,
          1
        );
        const we = [
          [-12, -2],
          [11, -1],
          [-5, 0],
          [8, -2]
        ];
        for (const [Oe, Be] of we)
          i.fillStyle = v, i.fillRect(Math.round(f) + Oe - 1, ie + Be - 1, 4, 3), i.fillStyle = U.bevel, i.fillRect(Math.round(f) + Oe, ie + Be, 2, 1);
        const De = 24, Te = Math.round(f - De / 2), Ie = ie - 9;
        i.fillStyle = v, i.fillRect(Te - 1, Ie - 1, De + 2, 9), i.fillStyle = y.RED.dark, i.fillRect(Te, Ie, De, 7), i.fillStyle = y.RED.mid, i.fillRect(Te, Ie, De, 1), i.fillRect(Te, Ie + 6, De, 1), l.drawPixelText(i, "DOWN", f, Ie + 3.5, y.K3, y.RED.hi, v, 1, "center");
        return;
      }
      const de = E / 16, Re = Math.max(2, Math.round((r + _) * de)), he = Z + r + _ - Re;
      l.fillBayer(i, H, he, d, Re, E, U.body), l.fillBayer(
        i,
        H + 1,
        he,
        d - 2,
        Math.min(3, Re),
        Math.min(14, E + 3),
        U.trimHi
      );
      const Me = l.makeRng((e.seed ^ 20250) >>> 0);
      for (let _e = 0; _e < 8; _e++) {
        const ie = (1 - de) * (10 + Me() * 14), ae = Math.round(H + 2 + Me() * (d - 4) + (Me() - 0.5) * (1 - de) * 14), re = Math.round(he - ie + (_e % 2 === 0 ? 4 : -2));
        i.fillStyle = v, i.fillRect(ae - 1, re - 1, 3, 3), i.fillStyle = _e % 3 === 0 ? M.hi : U.bevel, i.fillRect(ae, re, _e % 2 === 0 ? 2 : 1, 1);
      }
      return;
    }
    if (e.isSwarm && n > 0) {
      const de = Math.max(1, Math.ceil(T * Math.max(3, e.countMax))), Re = de >= 4 ? 3 : de === 3 ? 2 : de === 2 ? 1 : 0, he = z ? 1 : -1, Me = e.stackStyle === "ordered", _e = e.swarmState === "collapsed" || T <= 0.35, ie = R ? _e ? 3 : 2 : _e ? 5 : Me ? 3 : 4, ae = Me ? 2 : 1, re = L.casualtyAnimP ?? 0;
      if (re > 0 && re < 1 && (L.casualtyCount ?? 0) > 0) {
        const se = Math.round(H + he * ((Re + 1) * ie + 3 + re * 10)), ge = Math.round(Z - 2 + re * re * 14), me = Math.max(1, Math.round((1 - re) * 14));
        l.fillBayer(i, se, ge, d - 2, r - 2, me, U.body), l.fillBayer(i, se + 1, ge + 1, d - 4, 2, me, M.mid);
      }
      if (!K) {
        for (let se = Re; se >= 1; se--) {
          const ge = Me ? 0 : (e.seed + se * 17) % 3 - 1, me = Me ? 0 : se % 2 === 0 ? 2 : -1, ye = H + he * (se * ie + 1) + ge, we = Z - se * ae + me + (_e && se >= 2 ? 2 : 0);
          i.fillStyle = v, i.fillRect(ye - 1, we - 1, d + 2, r + 2), i.fillStyle = U.shade, i.fillRect(ye, we, d, r), i.fillStyle = U.body, i.fillRect(ye + 1, we + 1, d - 2, Math.max(2, r - 3)), i.fillStyle = Me ? z ? M.mid : U.trimHi : U.bevel, i.fillRect(ye, we, d, 1), i.fillRect(z ? ye + d - 1 : ye, we, 1, r);
        }
        if (Me && !_e) {
          const se = z ? H + d + 1 : H - 4, ge = Z - 8;
          i.fillStyle = v, i.fillRect(se, ge, 2, 10), i.fillStyle = U.trimHi, i.fillRect(se, ge + 1, 1, 8), i.fillStyle = M.mid, i.fillRect(z ? se - 5 : se + 2, ge + 1, 5, 4), i.fillStyle = M.hi, i.fillRect(z ? se - 4 : se + 2, ge + 1, 4, 1);
        }
      }
    }
    const ne = z ? H + d : H - b;
    i.fillStyle = v, i.fillRect(Math.min(H, ne) - 1, Z - 1, d + b + 2, r + _ + 2), K || (i.fillStyle = U.shade, i.fillRect(ne, Z + 1, b, r + _ - 1), i.fillStyle = U.body, i.fillRect(ne + (z ? 0 : 1), Z + 2, Math.max(1, b - 1), r - 2), i.fillStyle = U.bevel, i.fillRect(ne, Z + 1, b, 1));
    const fe = Z + r;
    if (i.fillStyle = K ? I : U.shade, i.fillRect(H, fe, d, _), !K && (i.fillStyle = U.bevel, i.fillRect(H, fe, d, 1), _ >= 3)) {
      i.fillStyle = U.body, i.fillRect(H + 1, fe + 1, d - 2, _ - 2);
      for (let de = 2; de < d - 2; de += 4)
        i.fillStyle = U.trim, i.fillRect(H + de, fe + 1, 2, 1);
    }
    const oe = K ? I : N ? M.hi : U.trimHi, ce = K ? I : N ? M.mid : U.trim;
    if (i.fillStyle = K ? I : U.body, i.fillRect(H, Z, d, r), !K) {
      if (i.fillStyle = U.bevel, i.fillRect(H + 1, Z + 1, d - 2, 2), i.fillStyle = U.shade, i.fillRect(H + 1, Z + r - 4, d - 2, 3), i.fillStyle = U.shade, i.fillRect(z ? H + 1 : H + d - 2, Z + 2, 1, r - 4), Y.chamfer === 1)
        i.fillStyle = v, i.fillRect(H, Z, 2, 2), i.fillRect(H + d - 2, Z, 2, 2), i.fillStyle = oe, i.fillRect(H + 2, Z, d - 4, 1), i.fillRect(H, Z + 2, 1, r - 2), i.fillStyle = ce, i.fillRect(H + 2, Z + 1, d - 4, 1), i.fillRect(H + d - 1, Z + 2, 1, r - 2), i.fillRect(H, Z + r - 1, d, 1);
      else if (Y.chamfer === 2)
        i.fillStyle = v, i.fillRect(H + 5, Z - 2, d - 10, 2), i.fillStyle = oe, i.fillRect(H + 6, Z - 1, d - 12, 1), i.fillStyle = oe, i.fillRect(H, Z, d, 1), i.fillRect(H, Z, 1, r), i.fillStyle = ce, i.fillRect(H + 1, Z + 1, d - 2, 1), i.fillRect(H + d - 1, Z, 1, r), i.fillRect(H, Z + r - 1, d, 1);
      else if (Y.chamfer === 3)
        i.fillStyle = oe, i.fillRect(H, Z, d, 1), i.fillRect(H, Z, 1, r - 3), i.fillStyle = ce, i.fillRect(H + d - 1, Z, 1, r - 3), i.fillRect(H + 2, Z + r - 1, d - 4, 1), i.fillStyle = v, i.fillRect(H, Z + r - 2, 2, 2), i.fillRect(H + d - 2, Z + r - 2, 2, 2);
      else if (Y.chamfer === 4) {
        i.fillStyle = oe, i.fillRect(H + 3, Z, d - 6, 1), i.fillRect(H, Z + 3, 1, r - 6), i.fillStyle = ce, i.fillRect(H + d - 1, Z + 3, 1, r - 6), i.fillRect(H + 3, Z + r - 1, d - 6, 1);
        for (let de = Z + 7; de < Z + 22; de += 4)
          i.fillStyle = v, i.fillRect(H + 1, de, 2, 1), i.fillRect(H + d - 3, de, 2, 1);
      } else
        i.fillStyle = oe, i.fillRect(H, Z, d, 1), i.fillRect(H, Z, 1, r), i.fillStyle = ce, i.fillRect(H + 1, Z + 1, d - 2, 1), i.fillRect(H + d - 1, Z, 1, r), i.fillRect(H, Z + r - 1, d, 1);
      i.fillStyle = v, i.fillRect(H + 1, Z + 1, 2, 2), i.fillRect(H + d - 3, Z + 1, 2, 2), i.fillStyle = oe, i.fillRect(H + 1, Z + 1, 1, 1), i.fillRect(H + d - 3, Z + 1, 1, 1), Y.crown === 2 && (i.fillStyle = v, i.fillRect(H + 7, Z - 4, d - 14, 4), i.fillStyle = U.trim, i.fillRect(H + 8, Z - 2, d - 16, 2), i.fillStyle = M.hi, i.fillRect(Math.round(f) - 1, Z - 4, 2, 3), i.fillStyle = y.K3, i.fillRect(Math.round(f) - 1, Z - 4, 1, 1));
    }
    K || (i.fillStyle = v, i.fillRect(x, te, C, ee), i.fillStyle = U.slot, i.fillRect(x + 1, te + 1, C - 2, ee - 2), i.fillStyle = v, i.fillRect(x + 1, te + 1, C - 2, 1), i.fillStyle = U.bevel, i.fillRect(x + 1, te + ee - 1, C - 1, 1));
    const Se = J(e.name, L.scopeId);
    if (Se && Array.isArray(L.bankOverlays) ? L.bankOverlays.push({
      entry: Se,
      slotX: x + 1,
      slotY: te + 1 + (e.archetype === "slime" ? 0 : D),
      isFoe: z,
      hitFlash: K,
      downed: !1,
      breath: D,
      isActive: N,
      strikeKick: L.strikeKick ?? 0,
      tone: M
    }) : l.drawPortrait20(
      i,
      e.portrait,
      x + 1,
      te + 1 + (e.archetype === "slime" ? 0 : D),
      z,
      y,
      M,
      { ditherLv: 16, hitFlash: K, glintPulse: L.glintPulse, breath: D !== 0, isFoe: z },
      e.archetype
    ), !K && typeof L.healSweepP == "number" && L.healSweepP >= 0 && L.healSweepP <= 1) {
      const de = L.healTone ?? y.GREEN, Re = Math.round(l.lerp(te + ee - 4, te + 1, l.easeOutCubic(L.healSweepP)));
      i.fillStyle = v, i.fillRect(x + 1, Re + 4, C - 2, 1), i.fillStyle = de.mid, i.fillRect(x + 1, Re + 2, C - 2, 2), i.fillStyle = de.hi, i.fillRect(x + 1, Re + 1, C - 2, 1), i.fillStyle = y.K3, i.fillRect(x + 1, Re, C - 2, 1);
    }
    const Ee = te + ee + 1;
    if (!K && Ee + 6 < Z + r) {
      i.fillStyle = v, i.fillRect(H + 2, Ee, d - 4, 2), i.fillStyle = U.trim, i.fillRect(H + 3, Ee, d - 6, 1);
      const de = H + 3, Re = Ee + 3, he = d - 6, Me = 4;
      i.fillStyle = v, i.fillRect(de, Re, he, Me);
      const _e = a ? 7 : S ? 5 : 6, ie = Math.ceil(T * _e), ae = z || T <= 0.35 ? y.RED.hi : T <= 0.65 ? y.GOLD.hi : y.GREEN.hi, re = z || T <= 0.35 ? y.RED.mid : T <= 0.65 ? y.GOLD.mid : y.GREEN.mid;
      for (let se = 0; se < _e; se++) {
        const ge = de + 1 + se * 4;
        ge + 3 <= de + he && (i.fillStyle = se < ie ? ae : U.shade, i.fillRect(ge, Re + 1, 3, 1), i.fillStyle = se < ie ? re : U.shade, i.fillRect(ge, Re + 2, 3, 2));
      }
      if (G > 0) {
        const se = Math.min(_e, Math.ceil(G / 5));
        for (let ge = 0; ge < se; ge++)
          i.fillStyle = y.CYAN.hi, i.fillRect(de + 1 + ge * 4, Re, 3, 1);
      }
      if (k > 0) {
        const se = Math.min(_e, Math.ceil(k / 6));
        for (let ge = 0; ge < se; ge++)
          i.fillStyle = y.GOLD.hi, i.fillRect(de + 1 + ge * 4, Re + 2, 3, 1);
      }
      if (n > 0 && T <= 0.55 && (l.drawJaggedLine(i, H + 3, Z + 4, H + 16, Z + 19, 4, 2, e.seed ^ 785, v, 1), l.drawJaggedLine(
        i,
        H + 4,
        Z + 4,
        H + 17,
        Z + 19,
        4,
        2,
        e.seed ^ 785,
        U.trimHi,
        1
      )), n > 0) {
        const se = Array.isArray(e.statuses) ? e.statuses : [], ge = se.find((De) => De.kind === "dot"), me = se.find((De) => De.kind === "cc"), ye = se.find((De) => De.kind === "buff"), we = Math.floor((L.tSec ?? 0) * 5) % 2;
        if (ge) {
          const De = l.getTone(y, ge.toneKey || "RED");
          for (let Te = 0; Te < 2; Te++) {
            const Ie = ((L.tSec ?? 0) * 1.8 + Te * 0.5 + (e.seed & 7) * 0.1) % 1, Oe = H + (Te === 0 ? 4 : d - 6), Be = Math.round(Z + r - 10 - Ie * 18);
            i.fillStyle = v, i.fillRect(Oe - 1, Be - 1, 3, 3), i.fillStyle = Ie < 0.45 ? De.hi : De.mid, i.fillRect(Oe, Be, 1, 1);
          }
        }
        if (me) {
          const De = l.getTone(y, me.toneKey || "GOLD"), Te = Math.round(f), Ie = Z - 5 + we;
          i.fillStyle = v, i.fillRect(Te - 4, Ie - 1, 9, 3), i.fillRect(Te - 1, Ie - 3, 3, 7), i.fillStyle = De.hi, i.fillRect(Te - 3, Ie, 7, 1), i.fillRect(Te, Ie - 2, 1, 5), i.fillStyle = y.K3, i.fillRect(Te, Ie, 1, 1);
        } else if (e.hasDebuff) {
          const De = H + d - 6, Te = Z + 2 + we;
          i.fillStyle = v, i.fillRect(De - 1, Te - 1, 7, 5), i.fillStyle = y.VIOLET.hi, i.fillRect(De, Te, 5, 1), i.fillRect(De + 1, Te + 1, 3, 1), i.fillRect(De + 2, Te + 2, 1, 1);
        }
        if (ye && !e.baselineLow) {
          const De = H + 1, Te = Z + 2 - we;
          i.fillStyle = v, i.fillRect(De - 1, Te - 1, 7, 5), i.fillStyle = y.GOLD.hi, i.fillRect(De + 2, Te, 1, 1), i.fillRect(De + 1, Te + 1, 3, 1), i.fillRect(De, Te + 2, 5, 1);
        }
      }
      if (n > 0 && (e.baselineLow || T <= 0.3)) {
        const se = Math.floor((L.tSec ?? 0) * 6) % 2 === 0;
        i.fillStyle = v, i.fillRect(H - 1, Z - 1, 6, 7), i.fillStyle = se ? y.RED.hi : y.RED.dark, i.fillRect(H, Z, 4, 5), i.fillStyle = y.K3, i.fillRect(H + 1, Z + 1, 2, 2), i.fillRect(H + 1, Z + 4, 2, 1);
      }
    }
  }
  function V(i, e, f, o, n, G, k) {
    const y = e.timeline.events;
    for (let L = Math.max(0, f - 1); L <= Math.min(y.length - 1, f); L++) {
      const R = y[L];
      if (!R || R.isSelf || R.isAssist || R.isDotTick || R.outcome === "miss" || R.outcome === "fumble" || R.fullAbsorb || !R.intensity.scar)
        continue;
      const a = R.recipe.cadence.hitCut;
      if (L === f && o < a) continue;
      const S = f - L + (L === f ? o - a : o);
      if (S > 1.7) continue;
      const d = Math.round(l.clamp(1 - S / 1.7, 0.15, 1) * 12), r = R.targetSide === "foe" ? G : n;
      for (const _ of R.targetIdxs) {
        const b = r[_];
        b && l.fillBayer(i, b.x - 12, b.y - 2, 24, 4, d, k.K0);
      }
    }
  }
  function p(i, e, f, o, n, G, k = "back") {
    if (!(!e || e.length === 0))
      for (const y of e) {
        const L = y.targetSide === "ally" ? f : o, R = L[y.targetIdx] ?? L[0];
        if (!R) continue;
        const a = R.x, S = R.y, d = n * 4.5 + y.bornBeat * 2.1;
        if (y.kind === "smoke" && k === "front")
          for (let r = -1; r <= 1; r++)
            l.drawDitheredCloud(
              i,
              a + Math.round(r * 9 + Math.sin(d + r) * 2.5),
              S - 10 - Math.abs(r) * 3,
              9 + (r === 0 ? 3 : 0),
              0.72,
              G.K2,
              G.K1
            );
        else if (y.kind === "fire_zone" && k === "back") {
          l.fillBayer(i, a - 18, S - 2, 36, 4, 10, G.RED.dark);
          for (let r = -2; r <= 2; r++) {
            const _ = a + r * 7, b = 4 + Math.floor((Math.sin(d * 2.2 + r * 1.9) + 1) * 3.5);
            i.fillStyle = G.RED.mid, i.fillRect(_ - 1, S - b, 3, b), i.fillStyle = G.GOLD.hi, i.fillRect(_, S - b + 1, 1, Math.max(1, b - 2));
          }
        } else if (y.kind === "toxic_zone" && k === "back")
          l.fillBayer(i, a - 17, S - 2, 34, 4, 11, G.GREEN.dark);
        else if (y.kind === "trap" && k === "back") {
          const r = a + (y.targetSide === "foe" ? -10 : 10), _ = S - 1;
          i.fillStyle = G.K0, i.fillRect(r - 6, _ - 2, 12, 4), i.fillStyle = G.K2, i.fillRect(r - 5, _ - 1, 10, 2), i.fillStyle = Math.floor(n * 5) % 2 === 0 ? G.RED.hi : G.RED.dark, i.fillRect(r - 1, _ - 2, 2, 2);
        }
      }
  }
  return {
    drawCqRigAssetOnMain: j,
    drawCustomWeaponOverlay: W,
    drawCustomVfxOverlay: q,
    getActiveSpriteScope: B,
    lookupSpriteBankEntry: J,
    resolveStandeeMat: t,
    drawStandeeContactShadow: Q,
    drawHeavyCarvedToken: F,
    drawGroundScars: V,
    drawFieldHazards: p,
    clearCqCache: () => {
      if (l.releaseCanvas(A), A = null, X = null, $ = 0, P = 0, O) {
        try {
          O.dispose();
        } catch {
        }
        O = null;
      }
    }
  };
}
function lo(s) {
  const { kernel: l, vfxExt: h, worldAdapters: m } = s;
  function O(t, Q, F, V, p, c, i, e, f, o = {}) {
    if (p <= 0 || c <= 0) return;
    const n = Math.min(16, c), G = l.makeRng(i), k = o.dir ?? 1, y = o.speed ?? 74, L = o.gravity ?? 175;
    for (let R = 0; R < n; R++) {
      const a = 0.32 + G() * 0.22;
      if (p > a) continue;
      const S = p / a, d = o.cone ? (k > 0 ? 0 : Math.PI) + (G() - 0.5) * 1.1 : G() * Math.PI * 2, r = (0.32 + G() * 0.82) * y, _ = p * (1 - 0.28 * S), b = Math.round(Q + (G() - 0.5) * 8 + (Math.cos(d) * r + (o.biasX ?? 0)) * _);
      let K = F + (G() - 0.5) * 10 + (Math.sin(d) * r + (o.biasY ?? -22)) * _ + 0.5 * L * p * p;
      K > V && (K = V - (K - V) * 0.35);
      const N = Math.round(K), w = S < 0.62 && R % 2 === 0 ? 3 : 2, E = 2;
      t.fillStyle = e.K0, t.fillRect(b - 1, N - 1, w + 2, E + 2), t.fillStyle = R % 3 === 0 ? f.mid : e.K2, t.fillRect(b, N, w, E), t.fillStyle = R % 2 === 0 ? e.K3 : f.hi, t.fillRect(b, N, Math.max(1, w - 1), 1);
    }
  }
  function A(t, Q, F, V, p, c, i, e, f = 16) {
    if (V <= 0 || V >= 1) return;
    const o = l.easeInQuad(V), n = Math.round(f * (1 - o));
    for (let G = 0; G < 2; G++) {
      const k = V * Math.PI * 2.2 + G * Math.PI, y = Math.round(Q + Math.cos(k) * n), L = Math.round(F + Math.sin(k) * n * 0.72);
      t.fillStyle = i.K0, t.fillRect(y - 2, L - 2, 5, 5), t.fillStyle = e.hi, t.fillRect(y - 1, L - 1, 3, 3), t.fillStyle = i.K3, t.fillRect(y, L, 1, 1);
    }
  }
  function X(t, Q, F) {
    const V = Q.ELEM_RAMPS, p = m.getCustomMaterial(t);
    if (p) {
      const i = l.getTone(Q, p.toneKey);
      return {
        core: Q.K3,
        hi: i.hi,
        mid: i.mid,
        dark: i.dark,
        outline: i.outline || Q.OUTLINE.ink || Q.K0
      };
    }
    if (t === "thermal_smoke" || t === "thermal_flame") return V.fire;
    if (t === "cryo_shard") return V.ice;
    if (t === "voltaic_arc") return V.lightning;
    if (t === "caustic_mist") return V.poison;
    if (t === "holy_light") return V.holy;
    if (t === "shadow_void") return V.void;
    if (t === "steel" || t === "kinetic_shock") return V.steel;
    const c = F ?? Q.GOLD;
    return {
      core: Q.K3,
      hi: c.hi,
      mid: c.mid,
      dark: c.dark,
      outline: c.outline || Q.OUTLINE.ink || Q.K0
    };
  }
  function $(t, Q, F) {
    return X(t, Q, F);
  }
  function P(t, Q, F, V, p, c, i, e, f) {
    if (V <= 0.03 || V >= 1) return;
    const o = p.isSelf ? c.fromX : c.targetX, n = p.isSelf ? c.fromY : c.targetY, G = c.fromY - 22, k = n - 22;
    if (F === "converge") {
      const a = Math.round(l.lerp(22, 5, l.easeOutCubic(V)) * f), S = V * Math.PI * 0.85;
      for (let d = 0; d < 6; d++) {
        const r = S + d * (Math.PI / 3), _ = Math.round(c.fromX + Math.cos(r) * a), b = Math.round(G + Math.sin(r) * a * 0.78);
        t.fillStyle = i.K0, t.fillRect(_ - 2, b - 1, 5, 3), t.fillRect(_ - 1, b - 2, 3, 5), t.fillStyle = d % 2 === 0 ? e.hi : e.mid, t.fillRect(_ - 1, b - 1, 3, 3), t.fillStyle = i.K3, t.fillRect(_, b, 1, 1);
      }
      l.drawSolidDiamond(
        t,
        c.fromX,
        G,
        Math.max(1, Math.round(1 + V * 3.2)),
        i,
        e.hi,
        e.mid,
        i.K3
      );
    } else if (F === "sky_rift") {
      const a = Math.round((9 + V * 20) * f);
      l.fillBayer(t, o - a, 0, a * 2, 6, Math.round(4 + V * 9), e.dark), l.drawJaggedLine(
        t,
        o - a,
        2,
        o + a,
        2,
        6,
        2,
        p.beatSeed + Math.floor(V * 16),
        e.hi,
        1
      );
      const S = Math.round(l.lerp(14, 6, l.easeOutCubic(V)));
      t.fillStyle = i.K0, t.fillRect(o - S - 1, n - 3, S * 2 + 3, 3), t.fillStyle = V > 0.65 ? i.K3 : e.hi, t.fillRect(o - S, n - 2, 4, 1), t.fillRect(o + S - 3, n - 2, 4, 1), t.fillStyle = e.mid, t.fillRect(o - 1, n - 3, 3, 3);
    } else if (F === "reticle_lock") {
      const a = Math.round(l.lerp(18, 8, l.easeOutCubic(V))), S = V > 0.72 ? i.K3 : e.hi;
      t.fillStyle = i.K0, t.fillRect(o - a - 1, k - a - 1, 6, 3), t.fillRect(o - a - 1, k - a - 1, 3, 6), t.fillRect(o + a - 4, k - a - 1, 6, 3), t.fillRect(o + a - 1, k - a - 1, 3, 6), t.fillRect(o - a - 1, k + a - 1, 6, 3), t.fillRect(o - a - 1, k + a - 4, 3, 6), t.fillRect(o + a - 4, k + a - 1, 6, 3), t.fillRect(o + a - 1, k + a - 4, 3, 6), t.fillStyle = S, t.fillRect(o - a, k - a, 4, 1), t.fillRect(o - a, k - a, 1, 4), t.fillRect(o + a - 3, k - a, 4, 1), t.fillRect(o + a, k - a, 1, 4), t.fillRect(o - a, k + a, 4, 1), t.fillRect(o - a, k + a - 3, 1, 4), t.fillRect(o + a - 3, k + a, 4, 1), t.fillRect(o + a, k + a - 3, 1, 4);
    } else if (F === "stance_brace") {
      const a = p.side === "ally" ? 1 : -1, S = Math.round(l.lerp(16, 11, l.easeOutCubic(V)));
      t.fillStyle = i.K0, t.fillRect(c.fromX - S - 1, c.fromY - 3, S * 2 + 3, 4), t.fillStyle = e.dark, t.fillRect(c.fromX - S, c.fromY - 2, S * 2 + 1, 2), t.fillStyle = V > 0.65 ? i.K3 : e.hi, t.fillRect(c.fromX - S + 2, c.fromY - 2, Math.max(2, S * 2 - 3), 1);
      const d = Math.round(c.fromX + a * 11), r = G - 1, _ = l.easeOutCubic(V), b = Math.max(2, Math.round(l.lerp(9, 2, _))), K = Math.max(3, Math.round(l.lerp(15, 3, _))), N = [
        [d, r - K],
        [d + b, r],
        [d, r + K],
        [d - b, r]
      ];
      for (let E = 0; E < 4; E++) {
        const g = N[E], u = N[(E + 1) % 4];
        !g || !u || l.drawCenteredPxLine(t, g[0], g[1], u[0], u[1], i.K0, 3);
      }
      const w = V > 0.72 ? i.K3 : e.hi;
      for (let E = 0; E < 4; E++) {
        const g = N[E], u = N[(E + 1) % 4];
        !g || !u || l.drawPxLine(t, g[0], g[1], u[0], u[1], E < 2 ? w : e.mid, 1);
      }
      V > 0.76 && l.drawPixelSpark(t, d, r, 3, i.K3, i.K0);
    } else if (F === "pulse_charge") {
      const a = p.side === "ally" ? 1 : -1, S = Math.round(c.fromX - a * 19), d = S < 6 || S > Q - 6 ? l.clamp(Math.round(c.fromX + a * 17), 6, Q - 6) : S, r = Math.round(c.fromY - 7), _ = 24, b = r - _, K = Math.max(2, Math.round(_ * l.easeOutCubic(V))), N = V > 0.78;
      t.fillStyle = i.K0, t.fillRect(d - 3, b - 2, 7, _ + 4), t.fillRect(d - 1, b - 3, 3, _ + 6), t.fillStyle = i.K1, t.fillRect(d - 2, b - 1, 5, _ + 2), t.fillStyle = i.K0, t.fillRect(d - 1, b, 3, _), t.fillStyle = e.dark, t.fillRect(d - 1, r - K, 3, K), t.fillStyle = N ? e.hi : e.mid, t.fillRect(d - 1, r - K, 2, K), t.fillStyle = i.K3, t.fillRect(d - 1, r - K, 3, 2);
      for (const w of [0.33, 0.66]) {
        const E = Math.round(r - _ * w);
        t.fillStyle = i.K0, t.fillRect(d - 2, E, 5, 1);
      }
      N && l.drawPixelSpark(t, d, b - 2, 3, i.K3, i.K0);
    } else if (F === "aura_ring") {
      const a = Math.round(c.fromX), S = Math.round(c.fromY - 1), d = Math.round(l.lerp(20, 16, l.easeOutCubic(V))), r = 4, _ = 28;
      for (let K = 0; K < _; K++) {
        const N = K / _ * Math.PI * 2, w = Math.round(a + Math.cos(N) * d), E = Math.round(S + Math.sin(N) * r);
        t.fillStyle = i.K0, t.fillRect(w - 1, E - 1, 3, 3);
      }
      for (let K = 0; K < _; K++) {
        const N = K / _ * Math.PI * 2, w = Math.round(a + Math.cos(N) * d), E = Math.round(S + Math.sin(N) * r), g = Math.sin(N) > 0;
        t.fillStyle = g ? V > 0.65 ? i.K3 : e.hi : e.mid, t.fillRect(w, E, g ? 2 : 1, 1);
      }
      const b = V * Math.PI * 0.75;
      for (let K = 0; K < 4; K++) {
        const N = b + K * (Math.PI * 0.5), w = Math.round(a + Math.cos(N) * d), E = Math.round(S + Math.sin(N) * r);
        t.fillStyle = i.K0, t.fillRect(w - 2, E - 1, 5, 3), t.fillStyle = K % 2 === 0 ? i.K3 : e.hi, t.fillRect(w - 1, E, 3, 1);
      }
    }
    const y = c.targetX >= c.fromX ? 1 : -1, L = p.recipe.trajectory, R = p.recipe.weaponVariant || p.weaponVariant || "";
    L === "arrow_shot" || L === "arrow_volley" ? l.drawWith1pxRim(
      t,
      i.K3,
      (a) => h.drawMaterializedBow(a, c.fromX, c.fromY - 20, y, V, 0, i, e, R)
    ) : L === "crossbow_bolt" ? l.drawWith1pxRim(
      t,
      i.K3,
      (a) => h.drawMaterializedCrossbow(a, c.fromX, c.fromY - 19, y, !0, 0, i, e, R)
    ) : L === "ballistic_scatter" ? l.drawWith1pxRim(
      t,
      i.K3,
      (a) => h.drawMaterializedFirearm(a, c.fromX, c.fromY - 18, y, 0, i, e, R)
    ) : (L === "arcane_bolt" || L === "multi_beam") && l.drawWith1pxRim(
      t,
      e.hi,
      (a) => h.drawMaterializedStaff(a, c.fromX, c.fromY - 18, y, V, i, e, R)
    );
  }
  function j(t, Q, F, V, p, c, i, e, f, o, n, G, k, y) {
    var N;
    const L = e.targetX >= e.fromX ? 1 : -1, R = i.recipe.modifier || "std", a = R === "low_sweep", S = R === "high_drop", d = e.fromY - (S ? 31 : a ? 9 : 18), r = e.targetY - (S ? 24 : a ? 10 : 20), _ = $(V, f, o);
    if (F === "wrap_shield") {
      p >= 0 && h.drawWrapShield(
        t,
        i.recipe.shieldStyle,
        e.targetX,
        e.targetY,
        i.targetSide === "ally" ? 1 : -1,
        p,
        p,
        f,
        f.CYAN,
        { variantId: i.recipe.weaponVariant || i.weaponVariant || "" }
      );
      return;
    }
    if (F === "support_beam") {
      if (p >= 0) {
        const w = i.recipe.weaponVariant || i.weaponVariant || (V === "holy_light" ? "holy_cross" : "heal_pack"), E = V === "holy_light" || w.startsWith("holy_") ? f.GOLD : f.GREEN, g = Math.round(e.targetX), u = Math.round(e.targetY - 2), D = l.easeOutCubic(p), M = p > 0.78 ? 1 - (p - 0.78) / 0.22 : 1, T = Math.round(l.lerp(11, 20, D)), Y = 4;
        for (let z = 0; z < 24; z++) {
          const U = z / 24 * Math.PI * 2, v = Math.round(g + Math.cos(U) * T), I = Math.round(u + Math.sin(U) * Y);
          t.fillStyle = f.K0, t.fillRect(v - 1, I - 1, 3, 3);
        }
        for (let z = 0; z < 24; z++) {
          const U = z / 24 * Math.PI * 2, v = Math.round(g + Math.cos(U) * T), I = Math.round(u + Math.sin(U) * Y);
          t.fillStyle = Math.sin(U) > 0 ? p < 0.45 ? f.K3 : E.hi : E.mid, t.fillRect(v, I, 2, 1);
        }
        if (M > 0.15) {
          const z = Math.round(e.targetY - 17 - D * 14);
          if (w === "heal_potion")
            t.fillStyle = f.K0, t.fillRect(g - 4, z - 2, 9, 8), t.fillRect(g - 3, z - 3, 7, 10), t.fillRect(g - 2, z - 7, 5, 5), t.fillStyle = f.GREEN.dark, t.fillRect(g - 3, z - 1, 7, 6), t.fillStyle = f.GREEN.mid, t.fillRect(g - 2, z, 5, 5), t.fillStyle = f.GREEN.hi, t.fillRect(g - 2, z - 1, 2, 4), t.fillStyle = f.GOLD.mid, t.fillRect(g - 1, z - 6, 3, 2), t.fillStyle = f.K3, t.fillRect(g - 2, z - 2, 1, 2);
          else if (w === "heal_syringe")
            l.drawCenteredPxLine(t, g - 6, z + 5, g + 5, z - 6, f.K0, 5), l.drawCenteredPxLine(t, g - 5, z + 4, g + 3, z - 4, f.K2, 3), l.drawCenteredPxLine(t, g - 3, z + 2, g + 2, z - 3, f.GREEN.hi, 2), l.drawCenteredPxLine(t, g + 4, z - 5, g + 8, z - 9, f.K3, 1), t.fillStyle = f.K0, t.fillRect(g - 9, z + 5, 5, 4), t.fillStyle = f.K3, t.fillRect(g - 8, z + 6, 3, 2);
          else if (w === "holy_chalice") {
            const U = Math.round(e.targetY - 28 - D * 6);
            t.fillStyle = f.K0, t.fillRect(g - 5, U - 4, 11, 6), t.fillRect(g - 2, U + 2, 5, 4), t.fillRect(g - 4, U + 5, 9, 3), t.fillStyle = f.GOLD.mid, t.fillRect(g - 4, U - 3, 9, 4), t.fillRect(g - 1, U + 1, 3, 5), t.fillRect(g - 3, U + 6, 7, 1), t.fillStyle = f.K3, t.fillRect(g - 3, U - 3, 7, 1);
            const v = [
              [-4, 9],
              [0, 12],
              [4, 10]
            ];
            for (const [I, H] of v)
              l.drawSolidDiamond(
                t,
                g + I,
                U + H + Math.round(D * 4),
                1,
                f,
                f.K3,
                f.GOLD.hi
              );
          } else if (w === "holy_hymn") {
            const U = [
              [0, 13],
              [-7, 9]
            ];
            for (const [I, H] of U) {
              const Z = z + I;
              for (let C = 0; C < 16; C++) {
                const ee = C / 16 * Math.PI * 2, x = Math.round(g + Math.cos(ee) * H), te = Math.round(Z + Math.sin(ee) * 3);
                t.fillStyle = f.K0, t.fillRect(x - 1, te - 1, 3, 3), t.fillStyle = Math.sin(ee) > 0 ? f.K3 : f.GOLD.hi, t.fillRect(x, te, 1, 1);
              }
            }
            const v = [
              [-12, -2],
              [12, -4],
              [0, -10]
            ];
            for (const [I, H] of v)
              l.drawSolidDiamond(
                t,
                g + I,
                z + H,
                2,
                f,
                f.GOLD.hi,
                f.GOLD.mid,
                f.K3
              );
          } else {
            t.fillStyle = f.K0, t.fillRect(g - 5, z - 2, 11, 5), t.fillRect(g - 2, z - 5, 5, 11), t.fillStyle = E.dark, t.fillRect(g - 4, z - 1, 9, 3), t.fillRect(g - 1, z - 4, 3, 9), t.fillStyle = E.mid, t.fillRect(g - 4, z - 1, 8, 2), t.fillRect(g - 1, z - 4, 2, 8), t.fillStyle = E.hi, t.fillRect(g - 4, z - 1, 8, 1), t.fillRect(g - 1, z - 4, 1, 8), t.fillStyle = f.K3, t.fillRect(g - 1, z - 1, 3, 3);
            const U = [
              [-11, 4],
              [11, -2]
            ];
            for (const [v, I] of U) {
              const H = Math.round(z + I - D * 6);
              l.drawSolidDiamond(t, g + v, H, 2, f, E.hi, E.mid, f.K3);
            }
          }
        }
      }
      return;
    }
    if (F === "status_seal") {
      if (p >= 0) {
        const w = i.recipe.weaponVariant || i.weaponVariant || "rune_lock", E = l.easeOutExpo(Math.min(1, p * 2.6));
        if ((p > 0.78 ? 1 - (p - 0.78) / 0.22 : 1) <= 0.12) return;
        const u = Math.round(e.targetX), D = Math.round(e.targetY - 21);
        if (w === "rune_ice_cage") {
          const M = Math.round(l.lerp(18, 9, E)), T = Math.round(22 * E);
          h.drawFrostSpike(t, u - M, e.targetY, T, 3, 4, f, f.CYAN), h.drawFrostSpike(t, u + M, e.targetY, T, 3, -4, f, f.CYAN), E > 0.55 && l.drawSolidDiamond(t, u, D - 2, 4, f, f.CYAN.hi, f.CYAN.mid, f.K3);
        } else if (w === "rune_vines") {
          const M = Math.round(14 * E), T = [
            [-8, 0],
            [0, 2],
            [8, 4]
          ];
          for (const [Y, z] of T) {
            const U = D + Y;
            for (let v = -M; v <= M; v += 2) {
              const I = U + Math.round(Math.sin(v * 0.45 + z) * 1.5);
              t.fillStyle = f.K0, t.fillRect(u + v - 1, I - 2, 4, 5), t.fillStyle = f.GREEN.dark, t.fillRect(u + v, I - 1, 2, 3), t.fillStyle = f.GREEN.mid, t.fillRect(u + v, I - 1, 2, 1), (v & 3) === 0 && (t.fillStyle = f.RED.hi, t.fillRect(u + v, I - 2, 1, 1));
            }
          }
          p < 0.42 && l.drawPixelSpark(t, u, D, 3, f.GREEN.hi, f.K0);
        } else {
          const M = Math.round(l.lerp(13, 0, E)), T = (Y, z) => {
            const U = u - z - M, v = u + M;
            for (const I of [U, v])
              t.fillStyle = f.K0, t.fillRect(I - 1, Y - 2, z + 2, 6), t.fillStyle = _.dark, t.fillRect(I, Y - 1, z, 4), t.fillStyle = _.mid, t.fillRect(I, Y - 1, z, 3), t.fillStyle = _.hi, t.fillRect(I, Y - 1, z, 1), t.fillStyle = f.K3, t.fillRect(I + 2, Y, 1, 1), t.fillRect(I + z - 3, Y, 1, 1);
          };
          if (T(D - 7, 13), T(D + 6, 13), E > 0.48) {
            const Y = l.easeOutExpo((E - 0.48) / 0.52), z = Math.round(D - (1 - Y) * 6);
            t.fillStyle = f.K0, t.fillRect(u - 4, z - 8, 9, 4), t.fillStyle = f.K2, t.fillRect(u - 3, z - 7, 7, 3), t.fillStyle = f.K0, t.fillRect(u - 1, z - 6, 3, 2), t.fillStyle = f.K0, t.fillRect(u - 6, z - 4, 13, 9), t.fillRect(u - 5, z - 5, 11, 11), t.fillStyle = _.dark, t.fillRect(u - 5, z - 3, 11, 7), t.fillRect(u - 4, z - 4, 9, 9), t.fillStyle = _.mid, t.fillRect(u - 4, z - 3, 9, 6), t.fillStyle = _.hi, t.fillRect(u - 4, z - 4, 9, 2), t.fillStyle = f.K3, t.fillRect(u - 3, z - 4, 5, 1), t.fillStyle = f.K0, t.fillRect(u - 1, z - 1, 3, 2), t.fillRect(u, z + 1, 1, 2), p < 0.42 && l.drawPixelSpark(t, u, z, 4, f.K3, f.K0);
          }
        }
      }
      return;
    }
    if (F === "arc_lob") {
      c > 0 && c < 1 && h.drawArcLobProjectile(
        t,
        e.fromX,
        e.fromY,
        e.targetX,
        e.targetY,
        L,
        c,
        f,
        _,
        i.recipe.weaponVariant || i.weaponVariant || ""
      ), p >= 0 && (V === "thermal_smoke" ? h.drawSmokeBlast(
        t,
        e.targetX,
        e.targetY,
        Math.round(10 * n),
        p,
        i.beatSeed,
        f
      ) : V === "thermal_flame" ? h.drawFlamePillar(
        t,
        e.targetX,
        e.targetY,
        Math.round(32 * n),
        Math.round(9 * n),
        p,
        i.beatSeed,
        f,
        _,
        f.GOLD
      ) : V === "caustic_mist" ? h.drawCqToxicSplash(
        t,
        e.targetX,
        e.targetY,
        p,
        n * 1.05,
        i.beatSeed ^ 2209,
        f
      ) : l.drawShockRing(
        t,
        e.targetX,
        e.targetY - 2,
        Math.round(22 * n),
        6,
        p,
        f,
        _
      ));
      return;
    }
    if (p < 0 || i.isDotTick) return;
    const b = m.getCustomTrajectory(F);
    if (b)
      try {
        b.draw(t, {
          vw: Q,
          fx: e,
          actP: p,
          preP: c,
          beat: i,
          pal: f,
          tone: _,
          sc: n,
          isHeavy: G,
          isMiss: k,
          K: l,
          vfxOverlays: y
        });
      } catch {
      }
    else if ((N = i.customWeaponVariant) != null && N.rig)
      h.drawCrescentSmear(
        t,
        e.targetX - L * 2,
        r,
        Math.round(16 * n),
        Math.round(17 * n),
        L,
        p,
        f,
        _,
        G
      ), y.push({
        kind: "weapon",
        customWeaponVariant: i.customWeaponVariant,
        fxCoord: e,
        actP: p,
        dir: L,
        sc: n,
        beat: i
      });
    else if (F === "close_slash") {
      const w = i.recipe.weaponKeyOverride || i.weaponKey || "blade_sword", E = i.recipe.weaponVariant || i.weaponVariant || "";
      h.drawCrescentSmear(
        t,
        e.targetX - L * 3,
        r,
        Math.round((18 + p * 4) * n),
        Math.round((20 + p * 4) * n),
        L,
        p,
        f,
        _,
        G
      ), l.drawWith1pxRim(
        t,
        _.hi,
        (g) => h.drawMeleeWeaponSweep(
          g,
          e.targetX - L * 2,
          r,
          L,
          p,
          n,
          w,
          f,
          _,
          G,
          E
        )
      );
    } else if (F === "cross_slash") {
      const w = i.recipe.weaponKeyOverride || i.weaponKey || "blade_saber", E = i.recipe.weaponVariant || i.weaponVariant || "";
      h.drawCrescentSmear(
        t,
        e.targetX - L * 2,
        r - 2,
        Math.round(16 * n),
        Math.round(17 * n),
        L,
        p,
        f,
        _,
        G
      ), l.drawWith1pxRim(t, _.hi, (g) => {
        h.drawMeleeWeaponSweep(
          g,
          e.targetX - L * 2,
          r - 2,
          L,
          p,
          n * 0.92,
          w,
          f,
          _,
          G,
          E
        ), p > 0.14 && h.drawMeleeWeaponSweep(
          g,
          e.targetX + L * 2,
          r + 3,
          -L,
          l.clamp((p - 0.14) / 0.86, 0, 1),
          n * 0.85,
          w,
          f,
          _,
          !1,
          E
        );
      }), p > 0.14 && h.drawCrescentSmear(
        t,
        e.targetX + L * 2,
        r + 3,
        Math.round(14 * n),
        Math.round(15 * n),
        -L,
        l.clamp((p - 0.14) / 0.86, 0, 1),
        f,
        _,
        !1
      );
    } else if (F === "linear_thrust") {
      const w = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        _.hi,
        (E) => h.drawThrustCone(
          E,
          e.fromX,
          d,
          e.targetX,
          r,
          p,
          L,
          n,
          f,
          _,
          !1,
          w
        )
      );
    } else if (F === "rapier_thrust") {
      const w = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        _.hi,
        (E) => h.drawThrustCone(
          E,
          e.fromX,
          d - 1,
          e.targetX,
          r - 1,
          p,
          L,
          n * 0.94,
          f,
          _,
          !0,
          w
        )
      );
    } else if (F === "point_burst") {
      const w = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        _.hi,
        (E) => h.drawKineticBurst(E, e.targetX, r, L, p, n, f, _, w)
      );
    } else if (F === "arrow_shot") {
      const w = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        f.K3,
        (E) => h.drawArrowProjectile(
          E,
          e.fromX,
          d,
          e.targetX,
          r,
          L,
          p,
          n,
          f,
          _,
          0,
          6,
          !0,
          w
        )
      );
    } else if (F === "crossbow_bolt") {
      const w = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        f.K3,
        (E) => h.drawCrossbowBolt(
          E,
          e.fromX,
          d,
          e.targetX,
          r,
          L,
          p,
          n,
          f,
          _,
          0,
          w
        )
      );
    } else if (F === "ballistic_scatter") {
      const w = i.recipe.weaponVariant || i.weaponVariant || "";
      h.drawMuzzleScatter(
        t,
        e.fromX,
        d,
        e.targetX,
        r,
        L,
        p,
        n,
        i.beatSeed,
        f,
        _,
        2 + i.intensityTier,
        w
      );
    } else if (F === "arcane_bolt") {
      const w = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(t, f.K3, (E) => {
        p < 0.6 && h.drawMaterializedStaff(E, e.fromX, d, L, 1 - p, f, _, w), h.drawArcaneBolt(
          E,
          e.fromX,
          d,
          e.targetX,
          r,
          L,
          p,
          n,
          i.beatSeed,
          f,
          _,
          V
        );
      });
    } else if (F === "arrow_volley") {
      const w = i.recipe.weaponVariant || i.weaponVariant || "", E = [
        { dy: -6, d: 0, arc: 10 },
        { dy: 0, d: 0.1, arc: 6 },
        { dy: 5, d: 0.2, arc: 8 }
      ];
      l.drawWith1pxRim(t, f.K3, (g) => {
        p < 0.65 && h.drawMaterializedBow(
          g,
          e.fromX,
          d - 2,
          L,
          0,
          p < 0.24 ? 1 - p / 0.24 : 0,
          f,
          _,
          w
        );
        for (const u of E) {
          const D = l.clamp((p - u.d) / 0.72, 0, 1);
          D > 0 && D < 1 && h.drawArrowProjectile(
            g,
            e.fromX,
            d,
            e.targetX,
            r,
            L,
            D,
            n * 0.9,
            f,
            _,
            u.dy,
            u.arc,
            !1,
            w
          );
        }
      });
    } else if (F === "multi_beam") {
      const w = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(t, f.K3, (E) => {
        p < 0.62 && h.drawMaterializedStaff(E, e.fromX, d, L, 1 - p, f, _, w), h.drawSpellBarrage(
          E,
          e.fromX,
          d,
          e.targetX,
          r,
          L,
          p,
          n,
          V,
          i.beatSeed,
          f,
          _,
          Math.max(3, i.intensityTier + 1),
          w
        );
      });
    } else if (F === "hammer_smash") {
      const w = i.recipe.weaponVariant || i.weaponVariant || "";
      h.drawHammerWeapon(
        t,
        e.targetX,
        e.targetY,
        L,
        p,
        n,
        f,
        _,
        i.intensityTier,
        S,
        a,
        w
      );
    } else if (F === "sky_drop")
      l.drawWith1pxRim(
        t,
        f.K3,
        (w) => h.drawSkyDropWeapon(
          w,
          e.targetX,
          e.targetY,
          L,
          p,
          n,
          V,
          i.beatSeed,
          f,
          _,
          G
        )
      );
    else if (F === "chain_zigzag") {
      const w = Math.floor(p * 10), E = i.beatSeed + w * 29 >>> 0, g = e.fromX + L * 8, u = d - 2;
      if (p < 0.42 && l.drawPixelSpark(t, g, u, p < 0.2 ? 4 : 2, f.K3, f.K0), h.drawAngularLightning(t, g, u, e.targetX, r, E, f, _, G, p, {
        branches: G ? 3 : 2
      }), p > 0.08 && p < 0.78) {
        const D = l.clamp((p - 0.08) / 0.7, 0, 1);
        h.drawAngularLightning(
          t,
          g,
          u + (G ? -5 : 4),
          e.targetX,
          r + (G ? 6 : -4),
          E ^ 66,
          f,
          f.CYAN,
          !1,
          D,
          { branches: 1, amp: 6, noEndSpark: !0 }
        );
      }
      if (p >= 0.18 && p < 0.8) {
        const D = l.clamp((p - 0.18) / 0.62, 0, 1);
        D < 0.55 && l.drawShockRing(
          t,
          e.targetX,
          e.targetY - 2,
          Math.round(14 * n),
          4,
          D / 0.55,
          f,
          f.CYAN
        );
      }
    } else if (F === "tether_lash") {
      const w = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        _.hi,
        (E) => h.drawTetherLash(
          E,
          e.fromX,
          e.fromY,
          e.targetX,
          e.targetY,
          L,
          p,
          f,
          _,
          w
        )
      );
    } else if (F === "shadow_rend") {
      const w = i.recipe.weaponVariant || i.weaponVariant || "warp_claws";
      if (w === "warp_eye") {
        const E = Math.sin(l.clamp(p, 0, 1) * Math.PI), g = Math.round(e.targetX), u = Math.round(r), D = Math.max(3, Math.round(13 * n * E)), M = Math.max(2, Math.round(7 * n * E));
        for (let T = -D; T <= D; T++) {
          const Y = Math.max(
            0,
            Math.round(M * Math.cos(T / Math.max(1, D) * Math.PI * 0.5))
          );
          t.fillStyle = f.K0, t.fillRect(g + T, u - Y - 2, 1, Y * 2 + 5), t.fillStyle = f.VIOLET.mid, t.fillRect(g + T, u - Y - 1, 1, Y * 2 + 3), t.fillStyle = f.K0, t.fillRect(g + T, u - Y, 1, Y * 2 + 1);
        }
        E > 0.35 && (t.fillStyle = f.RED.mid, t.fillRect(g - 3, u - 3, 7, 7), t.fillStyle = f.RED.hi, t.fillRect(g - 2, u - 2, 5, 5), t.fillStyle = f.K0, t.fillRect(g, u - 3, 1, 7), t.fillStyle = f.K3, t.fillRect(g - 1, u - 1, 1, 2));
      } else if (w === "warp_fracture") {
        const E = Math.round(e.targetX), g = Math.round(r), u = p > 0.65 ? 1 - (p - 0.65) / 0.35 : 1;
        if (u > 0.15) {
          const D = [
            { dy: -8, sh: 5 * L, w: 18 },
            { dy: 0, sh: -6 * L, w: 22 },
            { dy: 8, sh: 4 * L, w: 16 }
          ];
          for (const M of D) {
            const T = Math.round(M.w * n * l.easeOutExpo(Math.min(1, p * 2.5))), Y = E + Math.round(M.sh * u), z = g + M.dy;
            t.fillStyle = f.K0, t.fillRect(Y - T, z - 2, T * 2, 5), t.fillStyle = f.VIOLET.dark, t.fillRect(Y - T + 1, z - 1, T * 2 - 2, 3), t.fillStyle = f.K3, t.fillRect(Y - T + 2, z, T * 2 - 4, 1);
          }
          p < 0.4 && l.drawPixelSpark(t, E, g, 5, f.K3, f.K0);
        }
      } else {
        const E = [
          { off: -8, delay: 0, tilt: 0.92, thick: 2.2 },
          { off: 0, delay: 0.07, tilt: 1.04, thick: 2.7 },
          { off: 8, delay: 0.14, tilt: 0.95, thick: 2.2 }
        ];
        for (const g of E) {
          const u = l.clamp((p - g.delay) / (1 - g.delay), 0, 1);
          if (u <= 0.02) continue;
          const D = l.easeOutExpo(Math.min(1, u * 2.4)), M = u > 0.62 ? 1 - (u - 0.62) / 0.38 : 1, T = Math.max(6, Math.round(21 * D * n));
          for (let Y = 0; Y <= T; Y++) {
            const z = Y / T * 2 - 1, U = (1 - z * z) * 3.2 * L, v = Math.round(
              e.targetX + z * 11.5 * n * L * g.tilt + U + g.off * 0.55
            ), I = Math.round(r + z * 13.5 * n + g.off * 0.4), H = Math.max(1, Math.round((1 - z * z) * g.thick * M));
            t.fillStyle = Y % 2 === 0 ? _.hi : _.mid, t.fillRect(v - H - 1, I, H * 2 + 2, 1), H >= 2 && (t.fillStyle = f.K0, t.fillRect(v - H + 1, I, H * 2 - 1, 1));
          }
        }
      }
    }
    if (V === "voltaic_arc" && p < 0.76) {
      const w = l.clamp(p / 0.76, 0, 1), E = i.beatSeed + Math.floor(w * 8) * 19 >>> 0;
      h.drawAngularLightning(
        t,
        e.targetX - 13,
        r - 11,
        e.targetX + 13,
        r + 11,
        E,
        f,
        f.CYAN,
        !1,
        w,
        {
          segs: 4,
          amp: 4.5,
          branches: 1,
          noEndSpark: !0
        }
      ), w > 0.14 && w < 0.82 && h.drawAngularLightning(
        t,
        e.targetX + 11,
        r - 9,
        e.targetX - 11,
        r + 9,
        E ^ 85,
        f,
        f.GOLD,
        !1,
        l.clamp((w - 0.14) / 0.68, 0, 1),
        { segs: 4, amp: 3.5, branches: 0, noEndSpark: !0 }
      );
    } else if (V === "cryo_shard" && p < 0.7)
      h.drawFrostSpike(
        t,
        e.targetX,
        e.targetY,
        Math.round(18 * n * Math.sin(p * Math.PI)),
        3,
        2,
        f,
        f.CYAN
      );
    else if (V === "caustic_mist" && F !== "arc_lob" && i.recipe.impact !== "toxic_bloom")
      h.drawCqToxicSplash(t, e.targetX, e.targetY, p, n * 0.9, i.beatSeed ^ 3153, f);
    else if (V === "holy_light" && p < 0.74) {
      const w = Math.sin(l.clamp(p / 0.74, 0, 1) * Math.PI), E = Math.max(4, Math.round(15 * n * w)), g = Math.max(2, Math.round(E * 0.48)), u = Math.round(e.targetX), D = Math.round(r);
      t.fillStyle = f.K0, t.fillRect(u - 2, D - E - 1, 5, E * 2 + 3), t.fillRect(u - E - 1, D - 2, E * 2 + 3, 5), t.fillStyle = f.GOLD.mid, t.fillRect(u - 1, D - E, 3, E * 2 + 1), t.fillRect(u - E, D - 1, E * 2 + 1, 3);
      const M = [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1]
      ];
      for (const [T, Y] of M)
        l.drawPxLine(
          t,
          u + T * 2,
          D + Y * 2,
          u + T * g,
          D + Y * g,
          f.GOLD.hi,
          1
        );
      t.fillStyle = f.K3, t.fillRect(u, D - E, 1, E * 2 + 1), t.fillRect(u - E, D, E * 2 + 1, 1), t.fillRect(u - 1, D - 1, 3, 3);
    } else V === "thermal_flame" && F !== "arc_lob" && p < 0.65 ? h.drawFlamePillar(
      t,
      e.targetX,
      e.targetY,
      Math.round(22 * n),
      Math.round(6 * n),
      p / 0.65,
      i.beatSeed ^ 153,
      f,
      f.RED,
      f.GOLD
    ) : V === "thermal_smoke" && F !== "arc_lob" && p < 0.65 && l.drawDitheredCloud(
      t,
      e.targetX,
      r - 4,
      Math.round(8 * n),
      (1 - p) * 0.85,
      f.K2,
      f.K0
    );
    const K = m.getCustomMaterial(V);
    if (K != null && K.overlay)
      try {
        K.overlay(t, { fx: e, actP: p, beat: i, pal: f, tone: _, sc: n, K: l, vfxOverlays: y });
      } catch {
      }
  }
  function W(t, Q, F, V, p, c, i, e, f, o) {
    if (Q === "none" || V <= 0 || V >= 0.92) return;
    const n = c.targetY - 22, G = $(F, i, e);
    if (Q === "flame_spire")
      F === "thermal_flame" ? h.drawFlamePillar(
        t,
        c.targetX,
        c.targetY,
        Math.round(28 * f),
        Math.round(7 * f),
        V,
        p.beatSeed ^ 1041,
        i,
        G,
        i.GOLD
      ) : h.drawSmokeBlast(
        t,
        c.targetX,
        c.targetY,
        Math.round(8 * f),
        V,
        p.beatSeed ^ 1041,
        i
      );
    else if (Q === "shock_ring")
      l.drawShockRing(
        t,
        c.targetX,
        c.targetY - 2,
        Math.round((22 + p.intensityTier * 5) * f),
        Math.round(6 * f),
        V,
        i,
        G
      );
    else if (Q === "cross_star") {
      if (V < 0.74) {
        const k = l.clamp(V / 0.74, 0, 1), y = Math.round(c.targetX), L = Math.round(n);
        if (k < 0.42) {
          const S = l.easeOutExpo(k / 0.42), d = Math.max(3, Math.round((o ? 8 : 6) * f * (1 - k * 0.55)));
          for (let r = -d; r <= d; r++) {
            const _ = Math.max(0, d - Math.abs(r));
            t.fillStyle = i.K0, t.fillRect(y - _ - 1, L + r, _ * 2 + 3, 1), t.fillStyle = Math.abs(r) < d * 0.45 ? i.K3 : G.hi, t.fillRect(y - _, L + r, _ * 2 + 1, 1);
          }
          S > 0.3 && l.drawPixelSpark(t, y, L, d + 2, i.K3, i.K0);
        }
        const R = Math.round((5 + l.easeOutCubic(k) * (o ? 14 : 11)) * f), a = 1 - k;
        for (let S = 0; S < 6; S++) {
          const d = S / 6 * Math.PI * 2 + (p.beatSeed & 7) * 0.25, r = Math.round(y + Math.cos(d) * R), _ = Math.round(L + Math.sin(d) * R * 0.85), b = a > 0.45 && S % 2 === 0 ? 2 : 1;
          t.fillStyle = i.K0, t.fillRect(r - 1, _ - 1, b + 2, b + 2), t.fillStyle = S % 2 === 0 ? i.K3 : G.hi, t.fillRect(r, _, b, b);
        }
      }
    } else if (Q === "prism_shatter") {
      if (V < 0.76) {
        const k = l.clamp(V / 0.76, 0, 1), y = Math.round(c.targetX), L = Math.round(n);
        k < 0.34 && l.drawPixelSpark(t, y, L, Math.round(6 * f), i.K3, i.K0);
        const R = Math.round((5 + l.easeOutCubic(k) * 16) * f);
        for (let a = 0; a < 6; a++) {
          const S = a / 6 * Math.PI * 2 + 0.35 + k * 0.4, d = Math.round(y + Math.cos(S) * R), r = Math.round(L + Math.sin(S) * R * 0.82), _ = k < 0.65 && a % 2 === 0 ? 2 : 1;
          l.drawSolidDiamond(t, d, r, _, i, G.hi, G.mid), t.fillStyle = i.K3, t.fillRect(d, r - Math.min(1, _), 1, 1);
        }
      }
    } else if (Q === "arc_web") {
      if (V < 0.78) {
        const k = l.clamp(V / 0.78, 0, 1), y = p.beatSeed + Math.floor(k * 9) * 17 >>> 0;
        k < 0.36 && l.drawPixelSpark(t, c.targetX, n, o ? 6 : 4, i.K3, i.K0), h.drawAngularLightning(
          t,
          c.targetX - 15,
          n - 12,
          c.targetX + 15,
          n + 12,
          y,
          i,
          G,
          o,
          k,
          {
            segs: 5,
            amp: 4.5,
            branches: 2,
            noEndSpark: !0
          }
        ), h.drawAngularLightning(
          t,
          c.targetX + 14,
          n - 11,
          c.targetX - 14,
          n + 11,
          y ^ 59,
          i,
          i.CYAN,
          !1,
          k,
          { segs: 4, amp: 4, branches: 1, noEndSpark: !0 }
        );
      }
    } else if (Q === "toxic_bloom")
      h.drawCqToxicSplash(t, c.targetX, c.targetY, V, f, p.beatSeed ^ 1969, i);
    else if (Q === "shadow_rift" && V < 0.82) {
      const k = Math.sin(l.clamp(V / 0.82, 0, 1) * Math.PI), y = Math.max(5, Math.round((12 + p.intensityTier * 2.5) * f * k)), L = Math.max(2, Math.round(y * 0.42)), R = Math.round(c.targetX), a = Math.round(n);
      for (let d = -y; d <= y; d++) {
        const r = 1 - Math.abs(d) / y, _ = Math.max(0, Math.round(L * r * r)), b = a + d;
        t.fillStyle = i.K0, t.fillRect(R - _ - 3, b, _ * 2 + 7, 1), t.fillStyle = i.VIOLET.dark, t.fillRect(R - _ - 2, b, _ * 2 + 5, 1), t.fillStyle = Math.abs(d) < y * 0.45 ? i.RED.mid : i.VIOLET.hi, t.fillRect(R - _ - 1, b, _ * 2 + 3, 1), _ >= 1 && (t.fillStyle = i.K0, t.fillRect(R - _ + 1, b, Math.max(1, _ * 2 - 1), 1));
      }
      t.fillStyle = i.K3, t.fillRect(
        R,
        a - Math.max(1, Math.round(y * 0.38)),
        1,
        Math.max(3, Math.round(y * 0.76))
      );
      const S = Math.round(y + 2 + V * 4);
      for (const d of [-S, S])
        t.fillStyle = i.K0, t.fillRect(R - 2, a + d - 1, 5, 3), t.fillStyle = i.VIOLET.hi, t.fillRect(R - 1, a + d, 3, 1);
    }
  }
  function q(t, Q, F, V, p, c, i, e, f, o) {
    W(t, Q, F, V, p, c, i, e, f, o), p.recipe.modifier === "double_echo" && V > 0.16 && W(
      t,
      Q,
      F,
      (V - 0.16) / 0.84,
      p,
      { ...c, targetX: c.targetX + 3, targetY: c.targetY - 2 },
      i,
      i.GOLD,
      f * 0.78,
      !1
    );
  }
  function B(t, Q, F, V, p, c, i, e) {
    if (F <= 0 || e <= 0) return;
    const f = p.targetX >= p.fromX ? 1 : -1, o = V.isSelf ? p.fromX : p.targetX, n = V.isSelf ? p.fromY : p.targetY;
    Q === "embers_smoke" ? O(
      t,
      o,
      n - 20,
      n,
      F,
      e,
      V.beatSeed ^ 771,
      c,
      c.GOLD,
      {
        speed: 65,
        biasY: -40,
        gravity: 110
      }
    ) : Q === "sparks_chips" ? O(
      t,
      o,
      n - 20,
      n,
      F,
      e,
      V.beatSeed ^ 769,
      c,
      i,
      {
        speed: 75,
        biasX: f * 12,
        gravity: 175
      }
    ) : Q === "crystal_shards" ? O(
      t,
      o,
      n - 20,
      n,
      F,
      Math.min(26, e),
      V.beatSeed ^ 772,
      c,
      i,
      { speed: 54, biasY: -32, gravity: 65 }
    ) : Q === "acid_drip" ? O(
      t,
      o,
      n - 16,
      n,
      F,
      e,
      V.beatSeed ^ 774,
      c,
      c.GREEN,
      {
        speed: 38,
        biasY: 14,
        gravity: 160
      }
    ) : O(
      t,
      o,
      n - 6,
      n,
      F,
      e,
      V.beatSeed ^ 776,
      c,
      i,
      {
        speed: 68,
        biasY: -44,
        gravity: 210,
        withSmoke: V.intensityTier >= 2
      }
    );
  }
  function J(t, Q, F, V, p, c) {
    if (F < V - 0.02 || F > V + 0.5) return;
    const i = l.clamp((F - V) / 0.44, 0, 1), e = Q.targetSide === "foe" ? -1 : 1, f = p.targetX + e * 15, o = p.targetY - 22;
    if (Q.outcome === "miss" && Q.missKind === "deflect") {
      const n = l.clamp(i / 0.78, 0, 1);
      if (n < 1) {
        h.drawWrapShield(
          t,
          "bulwark",
          p.targetX,
          p.targetY,
          e,
          0.35 + n * 0.65,
          n,
          c,
          c.GOLD,
          {
            fade: n > 0.72 ? 1 - (n - 0.72) / 0.28 : 1
          }
        );
        const G = f + e * 5, k = o - 1;
        n < 0.4 && l.drawPixelSpark(
          t,
          G,
          k,
          Math.round(5 * (1 - n / 0.4) + 2),
          c.K3,
          c.K0
        );
        const y = [
          [-0.95, 14],
          [0.85, 12],
          [-0.35, 16],
          [0.32, 13],
          [-0.65, 10]
        ];
        for (let L = 0; L < y.length; L++) {
          const R = y[L];
          if (!R) continue;
          const [a, S] = R, d = Math.round(S * l.easeOutCubic(n)), r = G + Math.round(Math.cos(a) * d * e), _ = k + Math.round(Math.sin(a) * d + n * n * 7);
          t.fillStyle = c.K0, t.fillRect(r - 1, _ - 1, 4, 4), t.fillStyle = L % 2 === 0 ? c.K3 : c.GOLD.hi, t.fillRect(r, _, 2, 2);
        }
      }
      return;
    }
    if (Q.outcome === "miss" && Q.missKind === "resist") {
      l.drawShockRing(t, p.targetX, p.targetY - 2, 18, 5, i, c, c.CYAN), i < 0.55 && l.drawPixelSpark(
        t,
        p.targetX,
        o,
        Math.max(2, Math.round(5 * (1 - i / 0.55))),
        c.CYAN.hi,
        c.K0
      );
      return;
    }
    if (Q.fullAbsorb) {
      h.drawWrapShield(
        t,
        Q.recipe.shieldStyle,
        p.targetX,
        p.targetY,
        e,
        0.36 + i * 0.64,
        i,
        c,
        Q.defenseEvent === "vehicle_absorb" ? c.GOLD : c.CYAN,
        { fade: i > 0.68 ? 1 - (i - 0.68) / 0.32 : 1 }
      );
      return;
    }
    if (Q.shieldBroken || Q.vehicleBroken) {
      const n = Q.vehicleBroken ? c.GOLD : c.CYAN;
      i < 0.36 && h.drawWrapShield(
        t,
        "bulwark",
        p.targetX,
        p.targetY,
        e,
        0.5,
        i * 2,
        c,
        n,
        {
          fade: 1 - i / 0.36,
          cracking: !0
        }
      ), O(
        t,
        f,
        o,
        p.targetY,
        i * 0.68,
        9,
        Q.beatSeed ^ (Q.vehicleBroken ? 42761 : 47082),
        c,
        n,
        { speed: 95, biasY: -36, gravity: 145 }
      );
    }
    if (Q.trueDmg && Q.outcome !== "miss" && i < 0.86) {
      const n = l.clamp(i / 0.86, 0, 1), G = -e, k = Math.round(p.targetX), y = Math.round(o), L = $(Q.recipe.material, c, c.VIOLET), R = ["steel", "kinetic_shock"].includes(Q.recipe.material) ? c.VIOLET.hi : L.hi;
      if (n < 0.62) {
        const S = 1 - n / 0.62, d = f, r = Math.max(3, Math.round(S * 9));
        for (let _ = -8; _ <= 8; _++) {
          const b = _ > 3 ? Math.max(1, 4 - (_ - 3)) : 4;
          l.fillBayer(t, d - b, y + _, b * 2 + 1, 1, r, c.CYAN.dark), t.fillStyle = c.CYAN.hi, t.fillRect(d - b, y + _, 1, 1), t.fillRect(d + b, y + _, 1, 1);
        }
        t.fillStyle = c.CYAN.hi, t.fillRect(d - 4, y - 9, 9, 1);
      }
      const a = (S, d, r, _, b, K, N) => {
        if (b <= 0.12) return;
        const w = 22;
        for (let E = 0; E < w; E++) {
          const g = E / w * Math.PI * 2, u = Math.round(S + Math.cos(g) * r), D = Math.round(d + Math.sin(g) * _);
          b < 0.5 && (E & 1) === 1 || (t.fillStyle = c.K0, t.fillRect(u - 1, D - 1, 3, 3));
        }
        for (let E = 0; E < w; E++) {
          const g = E / w * Math.PI * 2, u = Math.round(S + Math.cos(g) * r), D = Math.round(d + Math.sin(g) * _);
          b < 0.5 && (E & 1) === 1 || (t.fillStyle = Math.cos(g) * G > 0 ? K : N, t.fillRect(u, D, 1, 1));
        }
      };
      if (n < 0.58) {
        const S = l.easeOutExpo(Math.min(1, n / 0.3));
        a(
          f,
          y,
          Math.round(2 + S * 2),
          Math.round(5 + S * 7),
          1 - n / 0.58,
          c.K3,
          c.VIOLET.hi
        );
      }
      if (n >= 0.08 && n < 0.84) {
        const S = l.clamp((n - 0.08) / 0.76, 0, 1), d = l.easeOutExpo(Math.min(1, S * 1.9)), r = Math.round(
          l.lerp(f + G * 4, k + G * 4, l.easeOutCubic(Math.min(1, S * 2.2)))
        );
        a(
          r,
          y,
          Math.round(3 + d * 4),
          Math.round(7 + d * 9),
          1 - S,
          R,
          c.VIOLET.mid
        );
      }
      if (n < 0.76) {
        const S = l.easeOutExpo(Math.min(1, n * 3.4)), d = Math.round(l.lerp(13, 4, S));
        if ((n > 0.52 ? 1 - (n - 0.52) / 0.24 : 1) > 0.15) {
          const _ = [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ];
          for (const [b, K] of _) {
            const N = k + b * d, w = y + K * d;
            t.fillStyle = c.K0, t.fillRect(N - (b > 0 ? 4 : 1), w - 1, 6, 3), t.fillRect(N - 1, w - (K > 0 ? 4 : 1), 3, 6), t.fillStyle = n < 0.28 ? c.K3 : R, t.fillRect(N - (b > 0 ? 3 : 0), w, 4, 1), t.fillRect(N, w - (K > 0 ? 3 : 0), 1, 4);
          }
          n < 0.4 && (t.fillStyle = c.K0, t.fillRect(k - 3, y - 3, 7, 7), t.fillStyle = c.VIOLET.mid, t.fillRect(k - 2, y - 2, 5, 5), l.drawPixelSpark(t, k, y, 4, c.K3, c.K0));
        }
      }
    }
  }
  return {
    evalBallisticDebris: O,
    evalConvergeMotes: A,
    resolveElemRamp: X,
    resolveMaterialTone: $,
    renderWindup: P,
    renderTrajectoryWithMaterial: j,
    renderSingleImpact: W,
    renderImpact: q,
    renderAftermath: B,
    drawDefenseOverlayVfx: J
  };
}
function no(s) {
  const {
    kernel: l,
    vfxExt: h,
    parser: m,
    worldAdapters: O,
    spriteBank: A = null,
    stageHooks: X = null
  } = s, $ = Cn({
    kernel: l,
    parser: m,
    worldAdapters: O
  }), P = to({
    kernel: l,
    parser: m,
    createNonRepeatingDeck: $.createNonRepeatingDeck
  }), j = io({
    kernel: l,
    worldAdapters: O,
    spriteBank: A
  }), W = lo({
    kernel: l,
    vfxExt: h,
    worldAdapters: O
  }), q = eo({
    kernel: l,
    vfxExt: h,
    worldAdapters: O,
    stageHooks: X,
    tokenPainter: j,
    vfxPipeline: W
  }), B = () => {
    l.clearBackdropCache(), j.clearCqCache();
  };
  return {
    BIOME_KEYS: di,
    LABELS: ot,
    CADENCE_PROFILES: Zt,
    createNonRepeatingDeck: $.createNonRepeatingDeck,
    normalizeData: P.normalizeData,
    parse: P.normalizeData,
    getDurationMs: P.getDurationMs,
    getPreviewMs: P.getPreviewMs,
    getTriggers: P.getTriggers,
    renderFrame: q.renderFrame,
    render: q.renderFrame,
    clearCache: B,
    dispose: B
  };
}
const gl = "4.0.0-pure-universal-dna";
function Rl(s) {
  return s ? { adapter: s, isExplicit: !0 } : { adapter: ll(), isExplicit: !1 };
}
function oo(s, l, h) {
  return Math.max(l, Math.min(h, s));
}
function _i(s, l = oo) {
  const h = String(s ?? ""), m = h.match(/(?:MaxHP|HP|生命值?)\s*[:：=]?\s*(\d+)/i), O = h.match(/(?:AC|护甲|防御)\s*[:：=]?\s*(\d+)/i), A = h.match(/(?:DC|难度|威压)\s*[:：=]?\s*(\d+)/i), X = m ? ue(m[1], 0) : 0, $ = O ? ue(O[1], 0) : 0, P = A ? ue(A[1], 0) : 0, j = /平民|非战|无武装|普通人/.test(h) && X === 0 || X === 0 && $ === 0 && P === 0;
  let W = 18;
  j || (W = l(Math.round(X * 0.62 + $ * 1.45 + P * 1.25), 22, 100), X >= 80 && (W = Math.max(W, 88)));
  const q = [];
  return X > 0 && q.push(`HP ${X}`), $ > 0 && q.push(`AC ${$}`), P > 0 && q.push(`DC ${P}`), { hp: X, ac: $, dc: P, isCivilian: j, threat: W, statPills: q };
}
function bl(s) {
  const l = {
    personality: "",
    speechStyle: "",
    quote: "",
    appearance: "",
    relation: "",
    status: ""
  };
  if (!Array.isArray(s)) return l;
  for (const h of s) {
    const m = String((h == null ? void 0 : h.k) ?? "").trim(), O = String((h == null ? void 0 : h.v) ?? "").trim();
    !m || !O || (/性格底色|性格|气质/.test(m) ? l.personality = O : /语言风格|口吻|语态/.test(m) ? l.speechStyle = O : /典型台词|台词|语录|口头禅/.test(m) ? l.quote = O : /外观|武装|外貌|装束|特征/.test(m) ? l.appearance = l.appearance ? `${l.appearance} ${O}` : O : /关系|态度|好感|阵营变化/.test(m) ? l.relation = O : /状态|伤势|阶段/.test(m) && (l.status = O));
  }
  return l;
}
function ui(s, l, h, m, O, A) {
  const X = [
    s.target,
    s.camp,
    s.role,
    s.panel,
    (s.keywords || []).join(" "),
    (s.details || []).map((q) => `${q.k} ${q.v}`).join(" ")
  ].join(" "), $ = vt(X, /载具|装甲|机甲/.test(X)), P = /男|少年|大叔|硬汉/.test(X) ? "male" : /中性|学者|未知/.test(X) ? "universal" : "female", j = /目镜|护目|赛博|扫光/.test(X) ? "visor_scan" : /眼罩|独眼|战损/.test(X) ? "scarred" : /觉醒|亮瞳|发光/.test(X) ? "glow" : /冷峻|冷酷|漠然/.test(X) ? "cold" : P === "male" || /坚毅|严肃/.test(X) ? "determined" : "smile", W = /浮空|漂浮|悬浮/.test(X) ? "float" : /倒地|重伤|昏迷/.test(X) ? "downed" : "stand";
  return {
    bodyRig: "human",
    headBase: P,
    hairSlot: "none",
    headSlot: "none",
    faceSlot: j,
    garbSlot: "neutral",
    handSlot: "none",
    backSlot: "none",
    blushMode: P === "male" ? "none" : "auto",
    colorTheme: "NEUTRAL",
    auraSlot: "none",
    poseState: W,
    iconKey: A.classifyWeaponIcon(s.role, X, ""),
    arch: $
  };
}
function Qi(s, l, h, m) {
  const O = `${s.camp} ${s.role} ${(s.keywords || []).join(" ")}`, A = !!(h != null && h.hasFantasy);
  if (m && m.mode === "change") {
    const X = m.primaryKind;
    if (X === "camp_flip") return s.isEnemy ? "RED" : "CYAN";
    if (X === "role_evolve") return A ? "GOLD" : "CYAN";
    if (X === "relation_shift") return "GREEN";
    if (X === "status_shift") return m.isRecovery ? "GREEN" : "RED";
  }
  return s.isEnemy ? A && /暗影|亡灵|深渊|诅咒|幽影|灵体/.test(O) && !/红|血|火|炎|魔王/.test(O) ? "VIOLET" : "RED" : /友方|同伴|盟友|\bally\b/i.test(s.camp) ? /光明|圣焰|太阳|金/.test(O) ? "GOLD" : /自然|药|医|游侠|森|治愈/.test(O) ? "GREEN" : /骑士|剑|圣|先锋|卫|铁壁|翼装/.test(O) ? "CYAN" : "GOLD" : A && /秘|占|灵|影/.test(O) ? "VIOLET" : /绯|红|双刃/.test(O) ? "RED" : /医|药|商|森/.test(O) ? "GREEN" : "GOLD";
}
function ao(s, l, h) {
  return h && h.mode === "change" ? h.primaryKind === "camp_flip" ? "boss_rift" : h.primaryKind === "role_evolve" ? "heroic_cut" : h.primaryKind === "status_shift" ? "crisis_shift" : "dossier" : l.threat >= 82 || /首领|BOSS|魔王|领主|统帅|霸主/i.test(`${s.role} ${s.target}`) ? "boss_rift" : l.isCivilian || /掌柜|侦探|学者|医师|商人|平民/.test(`${s.role} ${s.panel}`) ? "dossier" : s.isEnemy || /骑士|剑士|战士|先锋|猎手|刺客|游侠|翼装/.test(s.role) ? "heroic_cut" : "dossier";
}
function so(s, l, h) {
  if (h && h.mode === "change") {
    if (h.primaryKind === "camp_flip") return "MANIC_SPIKE";
    if (h.primaryKind === "role_evolve") return "RESONANT_SINE";
    if (h.primaryKind === "status_shift")
      return h.isRecovery ? "RESONANT_SINE" : "GLITCH_NOISE";
    if (h.primaryKind === "relation_shift") return "RESONANT_SINE";
  }
  return s === "boss_rift" || l.threat >= 80 ? "MANIC_SPIKE" : s === "heroic_cut" ? "SQUARE_DATA" : "HEARTBEAT";
}
function xt(s) {
  const l = s.displayText ?? `${s.value}${s.unit ?? ""}`;
  return `${s.label} ${l}`.trim();
}
function pl(s, l, h) {
  var P, j, W, q, B;
  const m = je(l) ? l : {}, O = [];
  if (typeof s.hp == "number" && Number.isFinite(s.hp) && O.push(`HP ${s.hp}`), (P = s.metrics) != null && P.length)
    for (const J of s.metrics)
      O.push(xt(J));
  const A = [...s.statuses ?? [], ...s.debuffs ?? []].filter(Boolean), X = s.side === "enemy" ? "enemy" : s.side === "ally" ? "ally" : "neutral";
  return Ri(
    {
      ...m,
      target: typeof m.target == "string" && m.target.trim() ? m.target : s.name,
      camp: typeof m.camp == "string" && m.camp.trim() ? m.camp : X,
      role: typeof m.role == "string" && m.role.trim() ? m.role : s.roleTitle ?? "",
      panel: typeof m.panel == "string" && m.panel.trim() ? m.panel : O.join(" · "),
      keywords: Array.isArray(m.keywords) && m.keywords.length > 0 ? m.keywords : A
    },
    {
      ...h,
      meta: {
        ...h.meta,
        name: ((j = h.meta) == null ? void 0 : j.name) ?? s.name,
        camp: ((W = h.meta) == null ? void 0 : W.camp) ?? X,
        role: ((q = h.meta) == null ? void 0 : q.role) ?? s.roleTitle,
        isEnemy: ((B = h.meta) == null ? void 0 : B.isEnemy) ?? s.side === "enemy"
      }
    }
  );
}
function wl(s, l, h) {
  const m = typeof s.hp == "number" && Number.isFinite(s.hp) ? s.hp : l.hp, O = typeof s.maxHp == "number" && Number.isFinite(s.maxHp) ? s.maxHp : m, A = s.metrics ?? [], X = [];
  m > 0 && X.push(O > 0 && O !== m ? `HP ${m}/${O}` : `HP ${m}`);
  for (const W of A) {
    const q = W.label.toLowerCase();
    m > 0 && (q === "hp" || q === "生命值") || X.push(xt(W));
  }
  for (const W of l.statPills)
    X.includes(W) || X.push(W);
  const P = !(m > 0 || A.length > 0 || !l.isCivilian), j = P ? 18 : Math.max(
    l.threat,
    h(Math.round(m * 0.62 + l.ac * 1.45 + l.dc * 1.25), 22, 100)
  );
  return {
    hp: m,
    ac: l.ac,
    dc: l.dc,
    isCivilian: P,
    threat: j,
    statPills: X,
    ...A.length > 0 ? { metricPills: A } : {}
  };
}
function Zi(s) {
  const l = String(s || "").trim();
  return /敌方|敌对|反派|boss|\benemy\b|\bhostile\b/i.test(l) ? "enemy" : /友方|同伴|盟友|主角|\bally\b|\bfriendly\b|\bhero\b/i.test(l) ? "ally" : "neutral";
}
function _l(s, l, h, m = !1) {
  var P;
  if (s.length === 0) return null;
  const O = je(l) ? l : {}, A = String(O.target || ((P = h.meta) == null ? void 0 : P.name) || "").trim(), X = String(O.coreName || "").trim(), $ = new Set([A, X].map((j) => j.toLowerCase()).filter(Boolean));
  if ($.size > 0) {
    const j = s.find(
      (W) => $.has(W.name.trim().toLowerCase()) || $.has(W.id.trim().toLowerCase())
    );
    if (j) return j;
  }
  return m ? null : s.find((j) => j.isHero) ?? s[0] ?? null;
}
function ro(s, l, h, m, O) {
  const A = !!m.isBaselineLost, X = m.modeOverride || "auto";
  if (A || X === "debut")
    return {
      mode: "debut",
      isBaselineLost: A,
      primaryKind: null,
      isRecovery: !1,
      changeKinds: [],
      changes: [],
      prevProfile: null
    };
  let $ = null, P = null;
  if (O.isObj(m.prevParsed))
    $ = Ri(m.prevParsed, m.scene || {});
  else if (O.isObj(m.prevStat)) {
    const { adapter: o, isExplicit: n } = Rl(m.projectionAdapter), G = o.projectActors(m.prevStat);
    P = _l(
      G,
      { target: s.target, coreName: s.coreName },
      m.scene || {},
      !n
    ), P && ($ = pl(P, {}, m.scene || {}));
  }
  if (!$)
    return {
      mode: "debut",
      isBaselineLost: !1,
      primaryKind: null,
      isRecovery: !1,
      changeKinds: [],
      changes: [],
      prevProfile: null
    };
  const j = _i($.panel, O.clamp), W = P ? wl(P, j, O.clamp) : j, q = bl($.details);
  if (P && !q.status) {
    const o = [
      ...P.statuses ?? [],
      ...P.debuffs ?? []
    ].filter(Boolean).join(" / ");
    o && (q.status = o);
  }
  const B = [], J = /* @__PURE__ */ new Set();
  let t = !1;
  $.camp && s.camp && Zi($.camp) !== Zi(s.camp) && (J.add("camp_flip"), B.push({
    field: "阵营",
    prev: $.camp,
    cur: s.camp,
    toneKey: s.isEnemy ? "RED" : "CYAN"
  })), $.role && s.role && $.role !== s.role && (J.add("role_evolve"), B.push({ field: "职阶", prev: $.role, cur: s.role, toneKey: "GOLD" }));
  const Q = W.metricPills ?? [], F = l.metricPills ?? [];
  let V = !1, p = !1, c = !1;
  if (Q.length > 0 || F.length > 0) {
    const o = /* @__PURE__ */ new Map();
    for (const k of Q) o.set(k.id || k.label, k);
    const n = /* @__PURE__ */ new Map();
    for (const k of F) n.set(k.id || k.label, k);
    const G = /* @__PURE__ */ new Set([...o.keys(), ...n.keys()]);
    for (const k of G) {
      const y = o.get(k), L = n.get(k);
      !y || !L ? V = !0 : (y.value !== L.value || y.max !== L.max || y.displayText !== L.displayText) && (V = !0, y.value > 0 && L.value < y.value && (p = !0, L.value <= Math.max(4, Math.round(y.value * 0.35)) && (c = !0)));
    }
  }
  if (W.hp !== l.hp || W.ac !== l.ac || W.dc !== l.dc || V) {
    const o = W.hp > 0 && l.hp < W.hp;
    o && l.hp <= Math.max(4, Math.round(W.hp * 0.35)) || c ? J.add("status_shift") : J.add("panel_upgrade"), B.push({
      field: "面板",
      prev: $.panel || Q.map(xt).join(" · ") || "平民",
      cur: s.panel || F.map(xt).join(" · ") || "平民",
      toneKey: o || p ? "RED" : "GOLD"
    });
  }
  q.relation !== h.relation && (q.relation || h.relation) && (J.add("relation_shift"), B.push({
    field: "关系",
    prev: q.relation || "初识",
    cur: h.relation || "变化",
    toneKey: "GREEN"
  })), q.status !== h.status && (q.status || h.status) && (J.add("status_shift"), t = /恢复|痊愈|振作|站起|苏醒|\b(?:recov\w*|heal\w*|lucid|calm|stable|reviv\w*|restor\w*)\b/i.test(
    h.status
  ) && !/重伤|濒死|倒地|\b(?:critical|dying|downed|unconscious|incapacitated)\b/i.test(
    h.status
  ), B.push({
    field: "状态",
    prev: q.status || "正常",
    cur: h.status || "变化",
    toneKey: t ? "GREEN" : "RED"
  })), m.forceChangeKind && m.forceChangeKind !== "auto" && (J.add(m.forceChangeKind), B.length || B.push({ field: "状态", prev: "旧态", cur: "新态", toneKey: "GOLD" }));
  const i = Array.from(J);
  if (!i.length && X !== "change")
    return {
      mode: "debut",
      isBaselineLost: !1,
      primaryKind: null,
      isRecovery: !1,
      changeKinds: [],
      changes: [],
      prevProfile: null
    };
  const e = [
    "camp_flip",
    "role_evolve",
    "status_shift",
    "relation_shift",
    "panel_upgrade"
  ];
  return {
    mode: "change",
    isBaselineLost: !1,
    primaryKind: m.forceChangeKind && m.forceChangeKind !== "auto" ? m.forceChangeKind : e.find((o) => J.has(o)) || i[0] || "role_evolve",
    isRecovery: t,
    changeKinds: i,
    changes: B.slice(0, 3),
    prevProfile: $,
    prevMetrics: W,
    prevTraits: q
  };
}
function co(s = {}, l, h, m) {
  var Z, C;
  const {
    parsed: O,
    scene: A = {},
    floorCtx: X = {},
    statData: $ = null,
    prevStat: P = null,
    prevParsed: j = null,
    controlOverrides: W = {}
  } = s, q = s.projectionAdapter ?? A.projectionAdapter ?? X.projectionAdapter ?? m, { adapter: B, isExplicit: J } = Rl(q), t = J && l.isObj($) ? B.projectActors($) : [], Q = _l(t, O, A), F = Q ? pl(Q, O, A) : Ri(O, A), V = _i(F.panel, l.clamp), p = Q ? wl(Q, V, l.clamp) : V, c = bl(F.details);
  if (Q && !c.status) {
    const ee = [...Q.statuses ?? [], ...Q.debuffs ?? []].filter(Boolean).join(" / ");
    ee && (c.status = ee);
  }
  const i = Array.isArray(W.worldPacks) && W.worldPacks.length ? W.worldPacks : h.getEnabledPackIds(), e = h.composeEnvelope(i), f = h.getEnabledPacks(i), o = f.map((ee) => ee.id), n = f.map((ee) => ee.label), G = n.join(" + ") || "默认", k = e.hasFantasy ? "arcane" : "grounded", y = an(X.timebarText || ""), L = l.isObj($) ? B.projectEnvironment($) : null, R = String(
    (L == null ? void 0 : L.location) || y.loc || A.loc || (J ? "Unknown Area" : "旧城区石街")
  ).trim(), a = String((L == null ? void 0 : L.locationSummary) || "").trim(), S = String((L == null ? void 0 : L.time) || y.time || "").trim(), d = gi(R, a, S, A), r = typeof A.seed == "number" ? A.seed >>> 0 : l.hash32(`${F.target}|${F.camp}|${F.role}|${R}`), _ = typeof W.geneSeed == "number" ? W.geneSeed >>> 0 : r, b = ro(
    F,
    p,
    c,
    {
      prevParsed: j,
      prevStat: P,
      scene: A,
      isBaselineLost: !!X.isBaselineLost,
      modeOverride: W.modeOverride || "auto",
      forceChangeKind: W.changeKindOverride || "auto",
      projectionAdapter: q
    },
    l
  ), K = ui(F, p, c, e, _, l), N = l.isObj(W.dnaLock) ? W.dnaLock : {}, w = (ee, x) => ee && ee !== "auto" ? ee : x, E = {
    bodyRig: w(N.bodyRig, K.bodyRig),
    headBase: w(N.headBase, K.headBase || "female"),
    hairSlot: w(N.hairSlot, K.hairSlot || "none"),
    headSlot: w(N.headSlot, K.headSlot),
    faceSlot: w(N.faceSlot, K.faceSlot),
    garbSlot: w(N.garbSlot, K.garbSlot),
    handSlot: w(N.handSlot, K.handSlot),
    auraSlot: w(N.auraSlot, K.auraSlot),
    poseState: w(N.poseState, K.poseState),
    legsSlot: w(N.legsSlot, "auto"),
    backSlot: w(N.backSlot, K.backSlot || "none"),
    blushMode: w(N.blushMode, K.blushMode || "auto"),
    colorTheme: w(N.colorTheme, K.colorTheme || "NEUTRAL"),
    iconKey: K.iconKey,
    arch: K.arch
  };
  let g = null, u = null;
  b.mode === "change" && b.prevProfile && b.prevMetrics && b.prevTraits && (g = ui(
    b.prevProfile,
    b.prevMetrics,
    b.prevTraits,
    e,
    _ ^ 20899,
    l
  ), u = Qi(
    b.prevProfile,
    b.prevMetrics,
    e,
    null
  ));
  const D = Qi(F, p, e, b), M = W.layoutLock && W.layoutLock !== "auto" ? W.layoutLock : ao(F, p, b), T = W.waveLock && W.waveLock !== "auto" ? W.waveLock : so(M, p, b), Y = b.mode === "debut" && (M === "boss_rift" || p.threat >= 82) || b.mode === "change" && (b.primaryKind === "camp_flip" || b.primaryKind === "role_evolve"), z = {
    debut: F.isEnemy ? p.threat >= 82 ? "BOSS" : "HOSTILE" : /友方|同伴|盟友|\bally\b/i.test(F.camp) ? "ALLY" : "RECORD",
    camp_flip: F.isEnemy ? "BETRAY" : "ALLIED",
    role_evolve: "EVOLVE",
    status_shift: b.isRecovery ? "RECOVER" : E.poseState === "downed" ? "DOWN" : "WOUND",
    relation_shift: "BOND",
    panel_upgrade: "UPGRADE"
  }, U = b.mode === "change" && b.primaryKind ? z[b.primaryKind] || "SHIFT" : z.debut, v = b.mode === "change" ? `CHAR // ${String(b.primaryKind || "SHIFT").toUpperCase()}` : `CHAR // ${M === "boss_rift" ? "MENACE" : F.isEnemy ? "HOSTILE" : "ENTRY"}`, I = b.mode === "change", H = I ? [
    { phase: "prev_hold", startMs: 0, endMs: 420, label: "旧态站场" },
    {
      phase: "shift_peak",
      startMs: 420,
      endMs: 740,
      label: "形态/阵营蜕变",
      hitStopMs: Y ? 68 : 42,
      frameBreak: Y
    },
    { phase: "settled", startMs: 740, endMs: 1850, label: "新态定格落章", sealAtMs: 880 }
  ] : [
    { phase: "entry_drop", startMs: 0, endMs: 340, label: "骨骼跃入落地" },
    {
      phase: "pose_strike",
      startMs: 340,
      endMs: 620,
      label: "亮武定格",
      hitStopMs: Y ? 72 : 32,
      frameBreak: Y
    },
    { phase: "settled", startMs: 620, endMs: 1650, label: "厚牌展开落章", sealAtMs: 720 }
  ];
  return {
    context: {
      floorId: typeof X.floorId == "number" ? X.floorId : -1,
      kind: "character",
      seed: r,
      geneSeed: _,
      activeWorldPacks: o,
      worldPackLabels: n,
      worldDomain: k,
      worldDomainLabel: G,
      biome: L != null && L.biome && L.biome !== "auto" ? L.biome : d.biome === "auto" ? "town" : d.biome,
      indoor: d.indoor,
      atmo: d.atmo === "auto" ? F.isEnemy && p.threat >= 80 || (L == null ? void 0 : L.dangerLevel) === "danger" ? "war" : "night" : d.atmo,
      weather: L != null && L.weather && L.weather !== "auto" ? L.weather : d.weather === "auto" ? F.isEnemy && p.threat >= 80 ? "embers" : "dust" : d.weather,
      loc: R,
      locSummary: a,
      time: S
    },
    roster: {
      character: {
        ...F,
        metrics: p,
        traits: c,
        spriteDna: E,
        toneKey: D,
        stageVariant: M,
        waveform: T,
        sealText: U,
        badgeText: v
      }
    },
    timeline: {
      mode: b.mode,
      beatMs: I ? 620 : 550,
      durationMs: I ? 1850 : 1650,
      events: H
    },
    delta: {
      characterDiff: {
        mode: b.mode,
        isBaselineLost: b.isBaselineLost,
        primaryKind: b.primaryKind,
        isRecovery: b.isRecovery,
        changeKinds: b.changeKinds,
        changes: b.changes,
        prevSpriteDna: g,
        prevToneKey: u,
        prevCamp: ((Z = b.prevProfile) == null ? void 0 : Z.camp) || "",
        prevRole: ((C = b.prevProfile) == null ? void 0 : C.role) || ""
      }
    },
    control: {
      parserVersion: gl,
      engineVersion: zt,
      paletteId: l.prefs.paletteId,
      perfTier: l.prefs.perfTier,
      playbackSpeed: typeof W.playbackSpeed == "number" ? W.playbackSpeed : 1,
      enableFrameBreak: typeof W.enableFrameBreak == "boolean" ? W.enableFrameBreak : !l.prefs.reduceMotion,
      cqColorMode: W.cqColorMode || "cq_orig",
      outlineMode: W.outlineMode || "auto",
      outlineRatio: typeof W.outlineRatio == "number" ? l.clamp(W.outlineRatio, 0.1, 0.4) : 0.2,
      animPreset: W.animPreset || "theater",
      plaquePreview: !!W.plaquePreview,
      customRig: W.customRig || null,
      dnaLock: N,
      layoutLock: W.layoutLock || "auto",
      waveLock: W.waveLock || "auto"
    }
  };
}
function Kl(s, l, h) {
  let m = h;
  return {
    PARSER_VER: gl,
    parsePanelMetrics: (O) => _i(O, s.clamp),
    decodeSpriteDna: (O, A, X, $, P) => ui(O, A, X, $, P, s),
    normalizeCharacterScene: (O) => co(O, s, l, m),
    setProjectionAdapter: (O) => {
      m = O;
    }
  };
}
function El(s) {
  try {
    const l = s.getEnabledPackIds();
    if (Array.isArray(l) && l.length > 0 && l[0]) return String(l[0]);
  } catch {
  }
  return "";
}
function fo(s, l, h, m) {
  if (!m) return null;
  try {
    const O = String(s || "").trim(), A = Ct(O) || O;
    if (!O && !A) return null;
    const X = l || El(h), $ = A && A !== O ? [A, O] : [A || O];
    if (typeof m.getSpriteToken == "function") {
      if (X)
        for (const W of $) {
          const q = m.getSpriteToken(`${X}::${W}`);
          if (q) return q;
        }
      for (const W of $) {
        const q = m.getSpriteToken(W);
        if (q) return q;
      }
    }
    const P = m.listSpriteTokens();
    if (!Array.isArray(P) || P.length === 0) return null;
    const j = (W) => {
      for (const q of P)
        if (q.id === W || q.name === W || Array.isArray(q.aliases) && q.aliases.includes(W)) return q;
      return null;
    };
    if (X)
      for (const W of $) {
        const q = j(`${X}::${W}`);
        if (q) return q;
      }
    for (const W of $) {
      const q = j(W);
      if (q) return q;
    }
    return null;
  } catch {
    return null;
  }
}
function ei(s, l, h, m) {
  function O() {
    return El(l);
  }
  function A($, P = "") {
    return fo($, P, l, h);
  }
  function X($, P = {}) {
    if (!$) return { used: "none" };
    const j = String(P.name || "Hero").trim(), W = Math.round(P.cx ?? 48), q = Math.round(P.cy ?? 60), B = Math.max(1, Number(P.scale || 1)), J = P.facing === -1 ? -1 : 1, t = String(P.pose || "idle"), Q = Number(P.tSec || 0), F = P.pal || s.getPal(), V = P.toneKey || "GOLD", p = s.getTone(F, V), c = String(P.archetype || "human"), i = Number(P.seed || s.hash32(j)), e = P.scopeId || O(), f = Math.round((P.maxDrawW || 30) * B), o = Math.round((P.maxDrawH || 32) * B), n = !!P.hdMain || o >= 44, G = Math.max(1, Math.round(P.renderP || (n ? 4 : 2))), k = P.integerSnap !== void 0 ? !!P.integerSnap : n, y = P.safeRect || null, L = n ? 2 : 1, R = t === "victory" ? -Math.round(Math.abs(Math.sin(Q * 7.5)) * 3 * L) : t === "walk" ? -Math.round(Math.abs(Math.sin(Q * 9)) * 1.5 * L) : 0, a = t === "hurt" ? Math.round(Math.sin(Q * 18) * 2 * L) : 0, d = {
      idle: "idle",
      walk: "idle",
      cast: "attack",
      victory: "float",
      hurt: "hit"
    }[t] || "idle", r = A(j, e);
    if (m)
      try {
        const T = {
          seed: i,
          archetype: c,
          arch: c,
          poseState: t === "victory" ? "float" : "stand"
        }, Y = {
          tSec: Q,
          phase: d,
          breath: Math.sin(Q * 4.2) > 0,
          strikeKick: t === "cast" ? 0.65 : 0,
          landSquash: 0,
          animPreset: t === "victory" ? "float" : "idle"
        };
        return m.drawRigOnMainCtx(
          $,
          T,
          W + a,
          q + R,
          F,
          p,
          V,
          Y,
          {
            customRig: r != null && r.rig ? r.rig : null,
            maxDrawW: f,
            maxDrawH: o,
            renderP: G,
            integerSnap: k,
            safeRect: y,
            flipX: J === -1,
            outlineMode: "cq02",
            cqColorMode: P.cqColorMode || (n ? "cq_orig" : "mvu"),
            hitFlash: t === "hurt" && Math.sin(Q * 24) > 0.4
          }
        ), { used: r != null && r.rig ? "sprite_bank_rig" : "cq_proc_rig", scopeId: e };
      } catch {
      }
    const _ = n ? Math.max(1, Math.min(3, Math.floor(Math.min(f, o) / 26) || 2)) : 1, b = 20, K = (b + 6) * _, N = (b + 8) * _;
    let w = W + a, E = q + R;
    if (y && s.isObj(y)) {
      const T = Number.isFinite(Number(y.x0)) ? Number(y.x0) : 0, Y = Number.isFinite(Number(y.y0)) ? Number(y.y0) : 0, z = Number.isFinite(Number(y.x1)) ? Number(y.x1) : T + K, U = Number.isFinite(Number(y.y1)) ? Number(y.y1) : Y + N;
      w = s.clamp(
        w,
        T + Math.ceil(K * 0.5),
        Math.max(T + Math.ceil(K * 0.5), z - Math.ceil(K * 0.5))
      ), E = s.clamp(
        E,
        Y + Math.ceil(N * 0.85),
        Math.max(Y + Math.ceil(N * 0.85), U)
      );
    }
    const g = Math.round(w / _ - b / 2), u = Math.round(E / _ - b * 0.82), D = (Number(i) || 1) >>> 0, M = {
      shoulder: D % 8,
      head: (D >>> 3) % 12,
      glint: (D >>> 7) % 7,
      prop: (D >>> 10) % 6
    };
    return $.save(), $.imageSmoothingEnabled = !1, _ !== 1 && $.scale(_, _), s.drawBeveledCard($, g - 3, u - 3, b + 6, b + 8, F, p, {
      active: t === "victory"
    }), s.drawPortrait20(
      $,
      M,
      g,
      u,
      J === -1,
      F,
      p,
      { breath: Math.sin(Q * 4.2) > 0 },
      c
    ), $.restore(), { used: "portrait20_fallback", scopeId: e };
  }
  return {
    resolveActiveScopeId: O,
    resolveBankEntry: A,
    drawActorToken: X
  };
}
const ho = "3.1.0-pure-cq-lazy";
function xi(s) {
  return s === "none" || s === "cq02" || s === "px1" || s === "selout" || s === "rim";
}
function uo(s) {
  return structuredClone(s);
}
function ti(s, l, h, m) {
  const O = Kl(s, l, m);
  let A = null, X = null, $ = null, P = 0, j = 0, W = null;
  const q = /* @__PURE__ */ new Map();
  function B() {
    return A || (A = Mi()), A;
  }
  function J(a, S) {
    return X || (X = s.createOffscreen(a, S)), X && (X.width !== a || X.height !== S) && (X.width = a, X.height = S), X;
  }
  function t() {
    if (s.releaseCanvas(X), s.releaseCanvas(W), X = null, $ = null, P = 0, j = 0, W = null, A)
      try {
        A.clearCache();
      } catch {
      }
  }
  function Q(a, S, d, r, _, b, K, N, w = {}) {
    const E = B(), { rig: g, paletteOverride: u } = Gi(S, _, b, K, {
      cqColorMode: w.cqColorMode || "cq_orig",
      customRig: w.customRig || null,
      blinking: !!N.blinking,
      scanStep: N.scanStep || 0
    }), D = Jl(g, N, S ?? {}), M = w.perfTier || s.prefs.perfTier, T = w.renderP || (M === "eco" ? 2 : 4);
    let Y = w.outlineMode && w.outlineMode !== "auto" && xi(w.outlineMode) ? w.outlineMode : xi(g.outlineMode) ? g.outlineMode : "none", z = w.outlineColor || void 0;
    w.rimHex && Y !== "rim" && (Y = "rim", z = w.rimHex);
    const U = typeof w.outlineRatio == "number" ? w.outlineRatio : g.outlineRatio || 0.2;
    let v = u;
    if (w.hitFlash) {
      v = {};
      for (const he of Object.keys(D.palette || {}))
        v[he] = _.K3;
    }
    const I = E.renderToBuffer(D, {
      pixelScale: T,
      paletteOverride: v,
      outlineMode: Y,
      outlineRatio: U,
      outlineColor: z
    }), H = !!(I.bbox && I.bbox.maxY >= I.bbox.minY), Z = J(I.width, I.height);
    if (!Z || !a)
      return {
        rig: D,
        outlineMode: Y,
        width: I.width,
        height: I.height,
        bbox: I.bbox,
        hasPixels: H
      };
    const C = Z.getContext("2d");
    if (!C)
      return {
        rig: D,
        outlineMode: Y,
        width: I.width,
        height: I.height,
        bbox: I.bbox,
        hasPixels: H
      };
    (!$ || P !== I.width || j !== I.height) && ($ = C.createImageData(I.width, I.height), P = I.width, j = I.height), $.data.set(I.data), C.putImageData($, 0, 0);
    const ee = w.maxDrawH || 74, x = w.maxDrawW || 86, te = Math.min(ee / (D.stageH || 32), x / (D.stageW || 32)), ne = ee <= 44 || x <= 44 ? 1 : 1.5;
    let fe;
    if (w.integerSnap !== !1 && te >= 1) {
      const he = Math.min(3, Math.floor(te));
      fe = he >= 2 && he / te >= 0.72 ? he : Math.max(ne, Math.min(2.6, Math.round(te * 2) / 2));
    } else
      fe = Math.max(ne, Math.min(2.6, Math.round(te * 2) / 2));
    const oe = Math.round(I.width / T * fe), ce = Math.round(I.height / T * fe), Se = H ? (I.bbox.maxY + 1) / I.height : 0.92, Ee = H ? (I.bbox.minX + I.bbox.maxX) * 0.5 / I.width : 0.5;
    let de = Math.round(d - oe * Ee), Re = Math.round(r - ce * Se);
    if (w.safeRect && s.isObj(w.safeRect)) {
      const he = w.safeRect, Me = Number.isFinite(Number(he.x0)) ? Number(he.x0) : 0, _e = Number.isFinite(Number(he.y0)) ? Number(he.y0) : 0, ie = Number.isFinite(Number(he.x1)) ? Number(he.x1) : Me + oe, ae = Number.isFinite(Number(he.y1)) ? Number(he.y1) : _e + ce;
      de = ie - Me >= oe ? s.clamp(de, Me, ie - oe) : Math.round((Me + ie - oe) * 0.5), Re = ae - _e >= ce ? s.clamp(Re, _e, ae - ce) : Math.round((_e + ae - ce) * 0.5);
    }
    return a.save(), a.imageSmoothingEnabled = !1, w.flipX ? (a.translate(de + oe, Re), a.scale(-1, 1), a.drawImage(Z, 0, 0, I.width, I.height, 0, 0, oe, ce)) : a.drawImage(Z, 0, 0, I.width, I.height, de, Re, oe, ce), a.restore(), {
      rig: D,
      outlineMode: Y,
      width: oe,
      height: ce,
      dx: de,
      dy: Re,
      bbox: I.bbox,
      hasPixels: H
    };
  }
  function F(a, S, d, r, _, b, K = {}) {
    var U;
    const N = Number.isFinite(Number(K.maxW)) ? Number(K.maxW) : 42, w = Number.isFinite(Number(K.maxH)) ? Number(K.maxH) : 46, E = s.clamp(Math.round(N), 28, 42), g = s.clamp(Math.round(w), 32, 46), u = b ? E < 36 ? 2 : 3 : 0, D = b ? 2 : 0, M = (U = a.canvas) != null && U.width ? a.canvas.width : 240, T = s.clamp(Math.round(S - E / 2) + u, 2, Math.max(2, M - E - 2)), Y = Math.max(2, Math.round(d - g) + D);
    s.drawBeveledCard(a, T, Y, E, g, r, _, {
      active: !!K.active,
      hatch: !0
    }), a.fillStyle = _.mid, a.fillRect(T + 2, Y + 2, E - 4, 2);
    const z = typeof K.hpPct == "number" ? K.hpPct : b ? 0.14 : 0.88;
    return s.drawSegmentedBar(a, T + 3, Y + g - 6, E - 6, 4, z, r, {
      segs: 6,
      hiCol: _.hi,
      midCol: _.mid
    }), b && s.drawJaggedLine(
      a,
      T + 5,
      Y + 7,
      T + E - 5,
      Y + g - 9,
      4,
      2,
      77,
      r.RED.mid,
      1
    ), { px: T, py: Y, pw: E, ph: g };
  }
  function V(a, S, d, r, _, b, K, N, w, E, g, u = {}) {
    const D = (_ == null ? void 0 : _.poseState) === "downed", M = F(S, b, K, N, w, D, u);
    return {
      paintSpriteOnMain: () => {
        const T = d + (M.px + M.pw * 0.5) * 2, Y = r + (M.py + M.ph - 8) * 2;
        return Q(a, _, T, Y, N, w, E, g, {
          ...u,
          maxDrawW: (M.pw - 6) * 2,
          maxDrawH: (M.ph - 12) * 2
        });
      }
    };
  }
  function p(a, S, d = {}, r = null) {
    const _ = Ct(a) || String(a || "").trim();
    if (!_) return !1;
    const b = s.getPal(), K = d.toneKey || "GOLD", N = s.getTone(b, K), w = Gi(S, b, N, K, {
      cqColorMode: d.cqColorMode || "cq_orig",
      customRig: r
    }), E = uo(w.rig), g = d.scopeId ? `${String(d.scopeId).trim()}::${_}` : _, u = {
      id: g,
      name: _,
      aliases: d.aliases ? [...d.aliases] : [],
      rig: E,
      toneKey: K,
      updatedAt: Date.now()
    };
    return h && typeof h.saveSpriteToken == "function" ? (h.saveSpriteToken(g, u), !0) : (q.set(g, {
      key: g,
      name: _,
      scopeId: d.scopeId || "global",
      schema: "MVU_CHAR_TOKEN_V2",
      engineVersion: zt,
      role: d.role || "",
      camp: d.camp || "",
      entry: u
    }), !0);
  }
  function c(a, S = "") {
    const d = String(a || "").trim();
    if (!d) return !1;
    const r = S ? `${String(S).trim()}::${d}` : "";
    return h && typeof h.removeSpriteToken == "function" ? (h.removeSpriteToken(r || d), !0) : !!(r && q.delete(r) || q.delete(d));
  }
  function i(a) {
    return h ? h.listSpriteTokens().map((d) => {
      const r = String(d.id || d.name || ""), _ = r.indexOf("::"), b = _ > 0 ? r.slice(0, _) : "global";
      return {
        name: String(d.name || r),
        scopeId: b,
        schema: "MVU_CHAR_TOKEN_V2",
        engineVersion: zt,
        role: "",
        camp: ""
      };
    }).filter((d) => !a || d.scopeId === a) : Array.from(q.values()).filter((S) => !a || S.scopeId === a).map((S) => ({
      name: S.name,
      scopeId: S.scopeId,
      schema: S.schema,
      engineVersion: S.engineVersion,
      role: S.role,
      camp: S.camp
    }));
  }
  function e(a, S, d, r, _, b, K, N, w, E, g, u = 0.85) {
    var C;
    const D = b === "day" || b === "war" || b === "night" ? b : "night", M = (C = E.DIORAMA) != null && C.atmo ? E.DIORAMA.atmo[D] || E.DIORAMA.atmo.night : null, T = (M == null ? void 0 : M.haze) || E.K2, Y = s.clamp(u, 0.35, 1.35), U = 0.78 + 0.22 * Math.sin(N * (K === "MANIC_SPIKE" || K === "GLITCH_NOISE" ? 4.2 : K === "HEARTBEAT" ? 2.8 : 1.9));
    a.save(), a.fillStyle = s.hexToRgbaString(T, 0.13 * U), a.fillRect(0, Math.max(2, r - 5), S, 5), a.fillStyle = s.hexToRgbaString(T, 0.09 * U), a.fillRect(0, r, S, 5);
    const v = Math.round(14 + Y * 11), I = 4, H = 0.18 * s.clamp(Y, 0.4, 1) * (0.86 + 0.14 * Math.sin(N * 3.4));
    a.fillStyle = s.hexToRgbaString(g.mid, H);
    for (let ee = -I; ee <= I; ee++) {
      const x = Math.round(
        v * Math.sqrt(Math.max(0, 1 - ee * ee / ((I + 0.4) * (I + 0.4))))
      );
      x > 0 && a.fillRect(w - x, _ - 2 + ee, x * 2, 1);
    }
    const Z = K === "MANIC_SPIKE" || K === "GLITCH_NOISE" ? 6 : 4;
    for (let ee = 0; ee < Z; ee++) {
      const x = (N * (K === "MANIC_SPIKE" ? 14 : 8) + ee * 7.3) % 24, te = s.clamp(
        Math.round(w - 16 + (ee * 9 + Math.sin(N * 2.1 + ee * 1.7) * 5) % 32),
        2,
        S - 3
      ), ne = s.clamp(Math.round(_ - 4 - x), 4, _);
      a.fillStyle = s.hexToRgbaString(ee % 2 === 0 ? g.hi : E.K3, 0.55), a.fillRect(te, ne, 1, 1);
    }
    a.restore();
  }
  function f(a, S, d, r, _, b, K, N, w, E = 1) {
    var I;
    if (b <= 0 || b >= 1) return;
    const g = s.makeRng(K ^ 7805354), u = s.clamp(Number(E) || 1, 0.56, 1), D = s.clamp(
      Math.round(r),
      Math.min(18, Math.round(S * 0.2)),
      Math.max(18, S - 18)
    ), M = s.clamp(
      Math.round(_),
      Math.min(14, Math.round(d * 0.28)),
      Math.max(14, d - 14)
    ), T = ((I = N.OUTLINE) == null ? void 0 : I.ink) || N.K0, Y = s.easeOutExpo(s.clamp(b / 0.65, 0, 1));
    if (b < 0.72 && s.drawShockRing(
      a,
      D,
      M,
      Math.round((8 + Y * 20) * u),
      Math.round((5 + Y * 11) * u),
      b / 0.72,
      N,
      w
    ), b < 0.36) {
      const H = Math.max(2, Math.round(8 * u * (1 - b / 0.36)));
      s.drawPixelSpark(a, D, M, H, N.K3, T);
    }
    const z = s.easeOutExpo(Math.min(1, b * 1.35)), U = b * b, v = 14;
    for (let H = 0; H < v; H++) {
      const Z = H / v * Math.PI * 2 + (g() - 0.5) * 0.28, C = (7 + z * (22 + H % 4 * 8)) * u, ee = s.clamp(Math.round(D + Math.cos(Z) * C), 2, S - 4), x = s.clamp(
        Math.round(M + Math.sin(Z) * C * 0.72 + U * 8 * u),
        2,
        d - 4
      ), te = H % 3 === 0;
      a.fillStyle = T, a.fillRect(ee - 1, x - 1, te ? 4 : 3, te ? 4 : 3), a.fillStyle = H % 2 === 0 ? w.mid : w.dark, a.fillRect(ee, x, te ? 2 : 1, te ? 2 : 1), a.fillStyle = te ? N.K3 : w.hi, a.fillRect(ee, x, 1, 1);
    }
  }
  function o(a, S, d, r, _) {
    if (r <= 0 || r >= 1) return;
    const b = s.easeOutCubic(r), K = [-1, -0.5, 0.5, 1];
    for (let N = 0; N < K.length; N++) {
      const w = K[N] ?? 0, E = Math.round(w * (4 + b * 14)), g = Math.round(-Math.sin(r * Math.PI) * (3 + N % 2 * 3)), u = S + E, D = d + g;
      a.fillStyle = _.K0, a.fillRect(u - 1, D - 1, 4, 4), a.fillStyle = N % 2 === 0 ? _.K3 : _.K2, a.fillRect(u, D, 2, 2);
    }
  }
  function n(a, S, d, r, _, b, K) {
    if (!(!r || r === "none")) {
      if (r === "holy_motes" || r === "arcane_ring")
        for (let N = 0; N < 4; N++) {
          const w = _ * 2.2 + N / 4 * Math.PI * 2, E = Math.round(S + Math.cos(w) * 18), g = Math.round(d + Math.sin(w) * 12);
          s.drawSolidDiamond(a, E, g, N % 2 === 0 ? 2 : 1, b, b.K3, K.hi, K.mid);
        }
      else if (r === "dark_sparks")
        for (let N = 0; N < 4; N++) {
          const w = Math.round(S - 14 + (N * 9 + Math.round(Math.sin(_ * 4 + N) * 3)) % 28), E = Math.round(d + 14 - (_ * 18 + N * 9) % 30);
          a.fillStyle = b.K0, a.fillRect(w - 1, E - 1, 4, 4), a.fillStyle = N % 2 === 0 ? K.mid : b.K2, a.fillRect(w, E, 2, 2);
        }
      else if (r === "dust_gust")
        for (let N = 0; N < 3; N++) {
          const w = Math.round(S - 16 + (_ * 24 + N * 11) % 32), E = Math.round(d + 14 - N % 2 * 3);
          a.fillStyle = b.K0, a.fillRect(w - 1, E - 1, 4, 3), a.fillStyle = b.K2, a.fillRect(w, E, 2, 1);
        }
    }
  }
  function G(a, S, d, r) {
    return O.normalizeCharacterScene({
      parsed: S,
      scene: d,
      floorCtx: r,
      statData: (r == null ? void 0 : r.statData) || (r == null ? void 0 : r.rawStat) || (d == null ? void 0 : d.statData) || null,
      prevStat: (r == null ? void 0 : r.prevStat) || (r == null ? void 0 : r.prevStatData) || (d == null ? void 0 : d.prevStat) || null,
      prevParsed: (d == null ? void 0 : d.prevParsed) || (r == null ? void 0 : r.prevParsed) || null,
      controlOverrides: (d == null ? void 0 : d.controlOverrides) || {}
    });
  }
  function k(a) {
    var S;
    return ((S = a == null ? void 0 : a.timeline) == null ? void 0 : S.durationMs) || 1650;
  }
  function y(a, S) {
    var r, _;
    const d = ((_ = (r = a == null ? void 0 : a.delta) == null ? void 0 : r.characterDiff) == null ? void 0 : _.mode) === "change";
    return Math.min(S - 80, d ? 1020 : 840);
  }
  function L(a) {
    var r;
    const S = [], d = ((r = a == null ? void 0 : a.timeline) == null ? void 0 : r.events) || [];
    for (let _ = 0; _ < d.length; _++) {
      const b = d[_];
      b != null && b.hitStopMs && b.hitStopMs > 0 && S.push({ id: `ch_stop_${_}`, atMs: b.startMs, stopMs: b.hitStopMs, invMs: 0 });
    }
    return S;
  }
  function R(a, S, d, r, _, b, K) {
    const { w: N, h: w } = d, E = l.getEffectivePalette((K == null ? void 0 : K.pal) || s.getPal()), g = b.roster.character, u = b.delta.characterDiff, D = b.context, M = b.control, T = u.mode === "change", Y = S.width, z = S.height, U = S.getContext("2d", { alpha: !1 });
    if (!U)
      return {
        simMs: r,
        durMs: _,
        phase: T ? "changed" : "debut",
        activeToneKey: g.toneKey,
        dna: g.spriteDna,
        outlineMode: M.outlineMode
      };
    U.imageSmoothingEnabled = !1;
    const v = (K == null ? void 0 : K.metrics) || s.computeStageMetrics(N, w, Y, z), I = v.safeBox, H = r * 1e-3, Z = Math.floor(r / 90), C = 420, ee = T && r < C && !!u.prevSpriteDna, x = ee && u.prevSpriteDna ? u.prevSpriteDna : g.spriteDna, te = ee && u.prevToneKey || g.toneKey, ne = s.getTone(E, te), fe = s.getBakedBg(
      Y,
      z,
      D.biome,
      D.atmo,
      D.indoor,
      D.seed,
      E,
      (K == null ? void 0 : K.paletteId) || s.prefs.paletteId
    );
    fe ? U.drawImage(fe, 0, 0) : (U.fillStyle = E.K0, U.fillRect(0, 0, Y, z));
    const oe = Math.round(z * 0.44), ce = Math.max(
      I.x0 + 14,
      Math.round(Y * (v.isCompact ? 0.21 : 0.23))
    ), Se = Math.min(z - 5, I.y1);
    e(
      U,
      Y,
      z,
      oe,
      Se,
      D.atmo,
      g.waveform,
      H,
      ce,
      E,
      ne,
      T && r >= 380 && r <= 760 ? 1.25 : 0.88
    );
    let Ee = 0, de = 0, Re = ce, he = Se, Me = 0, _e = 0, ie = null, ae = !1;
    if (T)
      if (r >= 320 && r < C) {
        Ee = Z % 2 === 0 ? -1 : 1;
        const Ke = (r - 320) / (C - 320);
        for (let Fe = 0; Fe < 4; Fe++) {
          const st = Fe / 4 * Math.PI * 2 + Ke * 2.2, St = Math.round(18 * v.scale * (1 - Ke));
          s.drawSolidDiamond(
            U,
            ce + Math.cos(st) * St,
            Se - 16 + Math.sin(st) * St * 0.7,
            2,
            E,
            E.K3,
            ne.hi,
            ne.mid
          );
        }
      } else if (r >= C && r <= 780) {
        const Ke = (r - C) / 360;
        ae = r < C + 55, ie = ne.hi, Me = u.primaryKind === "status_shift" && !u.isRecovery ? 0 : Math.sin(Math.min(1, Ke) * Math.PI), s.drawShockRing(
          U,
          ce,
          Se - 15,
          Math.round(20 * v.scale),
          Math.round(9 * v.scale),
          Ke,
          E,
          ne
        ), (u.primaryKind === "camp_flip" || u.primaryKind === "role_evolve") && (Ee = Math.round(Math.sin(r * 0.6) * 2.2 * v.scale * (1 - Ke)));
      } else r > 780 && (u.primaryKind === "role_evolve" || u.primaryKind === "camp_flip") && (ie = ne.mid);
    else {
      const Ke = s.clamp(r / 280, 0, 1), Fe = s.easeOutCubic(Ke), st = Math.min(
        Math.round(22 * v.scale),
        Math.max(5, ce - I.x0 - 4)
      ), St = Math.round(10 * v.scale);
      if (Re = s.clamp(
        Math.round(ce - (1 - Fe) * st),
        I.x0 + 6,
        I.x1 - 6
      ), he = Math.max(
        I.y0 + 12,
        Math.round(Se - Math.sin(Ke * Math.PI) * St)
      ), r >= 260 && r <= 370 ? (_e = Math.sin((r - 260) / 110 * Math.PI), o(U, ce, Se, (r - 260) / 260, E)) : r > 370 && r < 540 && o(U, ce, Se, (r - 260) / 280, E), r >= 340 && r <= 760) {
        const et = (r - 340) / 420;
        Me = Math.sin(Math.min(1, et) * Math.PI), (g.stageVariant === "boss_rift" || g.metrics.threat >= 78) && (ie = ne.hi);
      }
      if (r >= 340 && r <= 490 && g.stageVariant === "boss_rift") {
        const et = 1 - (r - 340) / 150;
        Ee = Math.round(Math.sin(r * 0.55) * 2.2 * v.scale * et), de = Math.round(1.2 * v.scale * et);
      }
    }
    const re = {
      tSec: H,
      scanStep: Math.floor(r / 110),
      blinking: r % 3200 > 3060,
      strikeKick: Me,
      landSquash: _e,
      animPreset: M.animPreset || "theater"
    };
    U.fillStyle = E.K0, U.fillRect(Math.max(1, Re - 12), Se - 1, 24, 3), U.fillStyle = E.K1, U.fillRect(Math.max(2, Re - 9), Se, 18, 1), n(U, Re, he - 16, x.auraSlot, H, E, ne);
    const se = Y * 2, ge = z * 2, me = Math.floor((N - se) / 2), ye = Math.floor((w - ge) / 2), we = {
      x0: me + 2,
      y0: ye + 2,
      x1: me + se - 2,
      y1: ye + ge - 2
    }, De = {
      cqColorMode: M.cqColorMode,
      outlineMode: M.outlineMode,
      outlineRatio: M.outlineRatio,
      customRig: ee ? null : M.customRig,
      rimHex: ie,
      hitFlash: ae,
      perfTier: M.perfTier,
      integerSnap: !0,
      safeRect: we
    };
    let Te = null;
    M.plaquePreview && (Te = V(
      a,
      U,
      me,
      ye,
      x,
      Re,
      Se,
      E,
      ne,
      te,
      re,
      {
        ...De,
        maxW: Math.min(42, Math.round(Y * 0.28)),
        maxH: Math.min(46, z - 6),
        active: !ee,
        hpPct: g.metrics.isCivilian ? 1 : s.clamp(g.metrics.hp / Math.max(20, g.metrics.hp), 0.15, 1)
      }
    ));
    const Ie = Math.max(
      ce + (v.isCompact ? 18 : 22),
      Math.round(Y * (v.isCompact ? 0.42 : 0.45))
    ), Oe = Math.max(52, Y - Ie - 4), Be = 4, Pe = Math.max(36, z - 8), $e = s.easeOutCubic(s.clamp((r - 100) / 240, 0, 1)), Ve = Math.min(18, Math.round(Oe * 0.24)), Ge = Math.round(Ie + (1 - $e) * Ve), Ne = Pe < 44 ? 8 : 10, at = Pe < 44 ? 7 : 8, wt = Be + Pe - at - 2, kt = Math.min(
      wt - 6,
      Be + Ne + Math.max(10, Math.round((wt - (Be + Ne)) * 0.56))
    ), ze = Oe >= 82 && Pe >= 46;
    s.drawBeveledCard(U, Ge, Be, Oe, Pe, E, ne, {
      active: T && r >= C || g.stageVariant === "boss_rift",
      hatch: !0
    }), U.fillStyle = ne.mid, U.fillRect(Ge + 2, Be + 2, Oe - 4, Ne), U.fillStyle = ne.hi, U.fillRect(Ge + 2, Be + 2 + Ne, Oe - 4, 1), ze && s.drawMatrix16(
      U,
      g.spriteDna.iconKey,
      Ge + Oe - 18,
      Be + Ne + 4,
      E,
      ne,
      1
    );
    const ut = Math.max(24, Oe - (ze ? 24 : 10)), Ot = g.metrics.isCivilian ? 0.35 : s.clamp(g.metrics.threat / 100, 0.2, 1);
    s.drawSegmentedBar(U, Ge + 4, kt, ut, 5, Ot * $e, E, {
      segs: v.isCompact ? 6 : 8,
      hiCol: ne.hi,
      midCol: ne.mid
    }), U.fillStyle = E.K0, U.fillRect(Ge + 3, wt, Oe - 6, at), U.fillStyle = ne.dark, U.fillRect(Ge + 3, wt, Oe - 6, 1);
    const yt = (b.timeline.events || []).find((Ke) => typeof Ke.sealAtMs == "number");
    if (yt && typeof yt.sealAtMs == "number" && r >= yt.sealAtMs) {
      const Ke = s.clamp(Ge + Oe - 18, Ge + 16, Y - 14), Fe = Math.min(wt - 6, Be + Ne + 10);
      s.drawPixelSeal(
        U,
        g.sealText,
        Ke,
        Fe,
        s.clamp((r - yt.sealAtMs) / 220, 0, 1),
        E,
        ne
      );
    }
    s.drawWeather(U, Y, z, D.weather, H, D.seed, E, M.perfTier), a.save(), a.fillStyle = E.K0, a.fillRect(0, 0, N, w), a.translate(Ee * 2, de * 2), a.imageSmoothingEnabled = !1, a.drawImage(S, 0, 0, Y, z, me, ye, se, ge);
    let Mt = null;
    if (Te)
      Mt = Te.paintSpriteOnMain();
    else {
      const Ke = Math.max(36, Math.round((Ie - 4) * 2));
      Mt = Q(
        a,
        x,
        me + Re * 2,
        ye + he * 2,
        E,
        ne,
        te,
        re,
        {
          ...De,
          maxDrawH: Math.round(w * 0.76),
          maxDrawW: Math.min(Math.round(N * 0.36), Ke)
        }
      );
    }
    const Qe = (b.timeline.events || []).find((Ke) => Ke.frameBreak);
    if (Qe && M.enableFrameBreak && r >= Qe.startMs && r <= Qe.startMs + 340 && (W || (W = s.createOffscreen(Y, z)), W)) {
      (W.width !== Y || W.height !== z) && (W.width = Y, W.height = z);
      const Ke = W.getContext("2d");
      Ke && (Ke.clearRect(0, 0, Y, z), Ke.imageSmoothingEnabled = !1, f(
        Ke,
        Y,
        z,
        ce,
        Se - 14,
        (r - Qe.startMs) / 340,
        D.seed,
        E,
        ne,
        v.scale
      ), a.drawImage(W, 0, 0, Y, z, me, ye, se, ge));
    }
    a.restore(), a.save(), a.translate(Ee, de);
    const Ye = Math.max(76, Math.floor(N * (v.isCompact ? 0.44 : 0.52)));
    if (s.drawCornerBadge(
      a,
      M.plaquePreview ? "TOKEN // CQ2.1" : g.badgeText,
      E,
      ne,
      Ye
    ), $e > 0.35) {
      const Ke = me + (Ge + 4) * 2, Fe = Math.max(44, (Oe - 8) * 2), st = g.coreName || g.target, St = ee && u.prevRole || g.role, et = ye + (Be + 2 + Ne * 0.5) * 2, _t = ye + (Be + Ne + Math.max(6, Math.round((kt - (Be + Ne)) * 0.52))) * 2;
      a.fillStyle = E.K0, a.font = (v.isCompact ? "900 10.5px" : "900 12px") + ' "JetBrains Mono","PingFang SC",monospace', a.textAlign = "left", a.textBaseline = "middle", a.fillText(st.slice(0, 8), Ke, et, Math.max(44, Fe * 0.56)), a.font = `${v.isCompact ? "800 8px" : "800 9px"} "JetBrains Mono","PingFang SC",monospace`, a.textAlign = "right", a.fillText(St.slice(0, 8), Ke + Fe, et + 0.5, Math.max(36, Fe * 0.42));
      const Kt = g.metrics.statPills.length > 0 ? `[${ee ? u.prevCamp : g.camp}] ${g.metrics.statPills.join(" · ")}` : `[${ee ? u.prevCamp : g.camp}] ${g.traits.personality || g.panel || "档案记录"}`;
      s.drawComicText(
        a,
        Kt,
        Ke,
        _t,
        E.K3,
        E.K0,
        "left",
        `${v.isCompact ? "800 8px" : "800 9px"} "JetBrains Mono","PingFang SC",monospace`,
        1.8,
        Math.max(36, Fe - (ze ? 32 : 8))
      );
      let mt = "";
      if (T && r >= C && u.changes.length > 0) {
        const le = u.changes[0];
        le && (mt = `${le.field}: ${le.prev} → ${le.cur}`);
      } else g.traits.quote ? mt = `“${g.traits.quote}”` : mt = (g.keywords || []).slice(0, 3).join(" · ") || D.loc;
      s.drawComicText(
        a,
        mt,
        Ke + 1,
        ye + (wt + at * 0.5) * 2,
        ne.hi,
        E.K0,
        "left",
        `${v.isCompact ? "800 8px" : "800 8.5px"} "JetBrains Mono","PingFang SC",monospace`,
        1.6,
        Math.max(36, Fe - 4)
      );
    }
    return a.restore(), {
      simMs: r,
      durMs: _,
      phase: ee ? "prev_hold" : T ? "changed" : "debut",
      activeToneKey: te,
      dna: x,
      outlineMode: (Mt == null ? void 0 : Mt.outlineMode) || M.outlineMode
    };
  }
  return {
    RENDERER_VER: ho,
    get ENGINE_VER() {
      return zt;
    },
    normalizeData: G,
    getDurationMs: k,
    getPreviewMs: y,
    getTriggers: L,
    renderFrame: R,
    drawRigOnMainCtx: Q,
    renderBattlePlaque: V,
    registerToSpriteBank: p,
    removeFromSpriteBank: c,
    listSpriteBank: i,
    releaseSpriteCache: t,
    clearCache: t,
    setProjectionAdapter: (a) => {
      var S;
      (S = O.setProjectionAdapter) == null || S.call(O, a);
    }
  };
}
const mo = "1.0.0-noncombat-atomic";
function ii(s) {
  return s ? { adapter: s, isExplicit: !0 } : { adapter: ll(), isExplicit: !1 };
}
function yo(s, l = null) {
  const h = je(s) ? s : {}, m = Array.isArray(h.rawLines) ? h.rawLines : [], O = !!h.isSettlement, A = m.length > 0 && /^类型[:：]\s*结算/.test(String(m[0] ?? "").trim());
  if (!O && !A) return null;
  const X = [];
  let $ = String(h.topic ?? "").trim();
  for (const B of m)
    for (const J of String(B ?? "").split(/[|｜]/).map((t) => t.trim()).filter(Boolean)) {
      const t = J.search(/[:：]/);
      if (t <= 0) continue;
      const Q = J.slice(0, t).trim(), F = J.slice(t + 1).trim();
      if (Q !== "类型") {
        if (Q === "项目" && !$) {
          $ = F;
          continue;
        }
        X.push({ k: Q, v: F });
      }
    }
  const P = Array.isArray(h.changes) ? h.changes.map((B) => String(B ?? "").trim()).filter(Boolean) : [], j = Array.isArray(h.rules) ? h.rules.map((B) => String(B ?? "").trim()).filter(Boolean) : [], W = String(h.settlement ?? "").trim();
  if (X.length === 0) {
    for (const B of P) X.push({ k: "变动", v: B });
    for (const B of j) X.push({ k: "规则", v: B });
    h.effect && X.push({ k: "效果", v: String(h.effect).trim() }), W && X.push({ k: "结算", v: W });
  }
  const q = !!(l != null && l.__mvu_turn_delta);
  return {
    isSettlement: !0,
    topic: $ || "事件结算",
    rows: X,
    rawLines: m,
    changes: P,
    rules: j,
    settlement: W,
    hasTurnDelta: q
  };
}
function Mo(s, l = null) {
  const h = l == null ? void 0 : l.__mvu_turn_delta, m = je(s) && (s.mode !== void 0 || s.expDelta !== void 0 || s.goldDelta !== void 0 || s.levelUp !== void 0 || s.itemsGained !== void 0) ? s : je(h) ? h : {}, O = m.levelUp, A = je(O) ? {
    fromLvl: ue(O.fromLvl, 1),
    toLvl: ue(O.toLvl, 2),
    pb: ue(O.pb, 2),
    hpGain: ue(O.hpGain, 0),
    mpGain: ue(O.mpGain, 0),
    grantedItems: Array.isArray(O.grantedItems) ? O.grantedItems : []
  } : null, X = m.mode === "lvup" || A ? "lvup" : "loot", $ = Array.isArray(m.itemsGained) ? m.itemsGained.map((j) => ({
    name: String(je(j) ? j.name ?? "" : j ?? "").trim(),
    delta: ue(je(j) ? j.delta : 1, 1)
  })).filter((j) => j.name) : [], P = Array.isArray(m.itemsLost) ? m.itemsLost.map((j) => ({
    name: String(je(j) ? j.name ?? "" : j ?? "").trim(),
    delta: ue(je(j) ? j.delta : -1, -1)
  })).filter((j) => j.name) : [];
  return {
    mode: X,
    title: String(m.title || (X === "lvup" ? "等级提升" : "战利品结算")).trim(),
    expDelta: ue(m.expDelta, 0),
    goldDelta: ue(m.goldDelta, 0),
    itemsGained: $,
    itemsLost: P,
    levelUp: A,
    curExp: ue(m.curExp, 0),
    curGold: ue(m.curGold, 0),
    lvl: ue(m.lvl, (A == null ? void 0 : A.toLvl) || 1)
  };
}
function kl(s, l) {
  return s ? s.kind === "crisis" ? {
    ...l,
    kind: "crisis",
    crisisDiff: {
      base: s.metricLabel || s.title,
      cur: s.current,
      max: s.max,
      prev: s.previous
    }
  } : s.kind === "rest" ? {
    ...l,
    kind: "rest",
    restDiff: {
      hpUp: s.hpRecovered,
      mpUp: s.mpRecovered,
      clearedDebuff: s.clearedDebuffs,
      allies: [...s.allies]
    }
  } : s.kind === "quest" ? {
    ...l,
    kind: "quest",
    questDiff: {
      op: s.op,
      title: s.title,
      sub: s.subtitle,
      stamp: s.stamp
    }
  } : {
    ...l,
    kind: "location",
    locDiff: {
      curLoc: s.currentLocation,
      prevLoc: s.previousLocation,
      locSummary: s.locationSummary ?? ""
    }
  } : l;
}
function Fo(s, l, h = {}) {
  const m = !!h.isBaselineLost, O = !!h.hasMainTheater, A = {
    isBaselineLost: m,
    hasMainTheater: O,
    kind: null,
    crisisDiff: null,
    restDiff: null,
    questDiff: null,
    locDiff: null
  };
  if (m || !je(s) || !je(l)) return A;
  const { adapter: X } = ii(h.projectionAdapter), $ = X.detectVignetteSignal(s, l, {
    isBaselineLost: m,
    hasMainTheater: O
  });
  return kl($, A);
}
function So(s) {
  const l = String(s ?? "");
  return /潜行|匿踪|隐蔽|偷窃|开锁|渗透|暗杀|窃听/.test(l) ? { cat: "stealth", pose: "walk", toneKey: "VIOLET", badge: "STEALTH" } : /交涉|说服|威吓|欺骗|魅惑|谈判|议价|演讲|安抚/.test(l) ? { cat: "social", pose: "cast", toneKey: "GOLD", badge: "SOCIAL" } : /奥术|魔法|仪式|祈祷|解析|符文|感知|灵视|通灵/.test(l) ? { cat: "arcane", pose: "cast", toneKey: "CYAN", badge: "ARCANA" } : /锻造|炼金|修理|拆弹|医疗|包扎|骇入|破解|工程/.test(l) ? { cat: "craft", pose: "cast", toneKey: "GREEN", badge: "CRAFT" } : /察觉|侦查|搜索|追踪|调查|观察|鉴定|聆听/.test(l) ? { cat: "observe", pose: "idle", toneKey: "CYAN", badge: "INVESTIGATE" } : { cat: "athletic", pose: "walk", toneKey: "GOLD", badge: "CHECK" };
}
function Ki(s, l, h, m, O, A, X) {
  const $ = O.isObj(m == null ? void 0 : m.statData) ? m.statData : O.isObj(m == null ? void 0 : m.rawStat) ? m.rawStat : O.isObj(h == null ? void 0 : h.statData) ? h.statData : {}, P = (h == null ? void 0 : h.projectionAdapter) ?? (m == null ? void 0 : m.projectionAdapter) ?? X, { adapter: j, isExplicit: W } = ii(P), q = j.projectEnvironment($), B = String(q.location || (m == null ? void 0 : m.loc) || (h == null ? void 0 : h.loc) || "").trim(), J = String(q.locationSummary || (m == null ? void 0 : m.locSummary) || "").trim(), t = String(q.time || (m == null ? void 0 : m.time) || "").trim(), Q = gi(B, J, t, h || {}), F = q != null && q.biome && q.biome !== "auto" ? q.biome : Q.biome === "auto" ? "town" : Q.biome, V = Q.atmo === "auto" ? "day" : Q.atmo, p = String(
    (h == null ? void 0 : h.weather) || (m == null ? void 0 : m.weather) || (q == null ? void 0 : q.weather) || Q.weather
  ).trim(), c = !p || p === "auto" ? "dust" : p, i = (h == null ? void 0 : h.seed) !== void 0 && Number.isFinite(Number(h.seed)) ? Number(h.seed) >>> 0 : O.hash32(`${s}|${B}|${String((l == null ? void 0 : l.topic) || (l == null ? void 0 : l.title) || "")}`), e = A.composeEnvelope().hasFantasy ? "arcane" : "grounded", f = rn((h == null ? void 0 : h.worldDomain) || e);
  return {
    floorId: (m == null ? void 0 : m.floorId) !== void 0 && Number.isFinite(Number(m.floorId)) ? Number(m.floorId) : -1,
    kind: s,
    seed: i,
    geneSeed: (h == null ? void 0 : h.geneSeed) !== void 0 && Number.isFinite(Number(h.geneSeed)) ? Number(h.geneSeed) >>> 0 : i,
    worldDomain: f,
    loc: B || (W ? "Unknown Area" : "未知区域"),
    locSummary: J,
    time: t,
    weather: c,
    biome: F,
    indoor: !!Q.indoor,
    atmo: V,
    round: { num: 1, tag: "R01" },
    initiativeSide: "neutral"
  };
}
function Ei(s, l, h, m) {
  const { adapter: O, isExplicit: A } = ii(m), X = A ? "Hero" : "主角", $ = O.projectActors(s), P = $.find((J) => J.isHero) ?? $.find((J) => J.side === "ally") ?? $[0] ?? null, j = String((P == null ? void 0 : P.name) || (l == null ? void 0 : l.heroName) || X).trim() || X, W = String((P == null ? void 0 : P.roleTitle) || (l == null ? void 0 : l.heroRole) || "").trim(), q = String((P == null ? void 0 : P.weaponText) || "").trim(), B = vt(`${j} ${W} ${q}`, !1);
  return {
    id: (P == null ? void 0 : P.id) || "hero",
    name: j,
    side: "ally",
    isHero: !0,
    archetype: B,
    roleText: W,
    weaponText: q,
    seed: h.hash32(`hero|${j}`)
  };
}
function go(s, l = {}, h = {}, m = {}, O, A, X) {
  var t;
  const $ = (h == null ? void 0 : h.projectionAdapter) ?? (m == null ? void 0 : m.projectionAdapter) ?? X, P = Ki(
    "check",
    l,
    h,
    m,
    O,
    A,
    $
  ), j = O.isObj(m == null ? void 0 : m.statData) ? m.statData : O.isObj(m == null ? void 0 : m.rawStat) ? m.rawStat : O.isObj(h == null ? void 0 : h.statData) ? h.statData : {}, W = Ei(j, h, O, $), B = (Array.isArray(l.checks) && l.checks.length > 0 ? l.checks : [
    {
      topic: l.topic || ((t = h.meta) == null ? void 0 : t.topic) || "行动检定",
      formula: l.formula || "",
      result: l.result || "",
      effect: l.effect || "",
      ...typeof l.catBadge == "string" ? { catBadge: l.catBadge } : {}
    }
  ]).slice(0, 6).map((Q, F) => {
    const V = je(Q) ? Q : {}, p = String(V.topic || l.topic || "行动检定").trim(), c = String(V.formula || "").trim(), i = String(V.result || "").trim(), e = String(V.effect || "").trim(), f = Jt(c, i), o = typeof V.catBadge == "string" ? V.catBadge.trim() : "", n = So(`${p} ${e}`), G = f.outcome === "crit" || f.outcome === "hit" || f.outcome === "auto", k = f.outcome === "crit" ? "GOLD" : f.outcome === "fumble" ? "RED" : G ? "GREEN" : "RED", y = f.outcome === "crit" ? "CRIT // PASS" : f.outcome === "fumble" ? "FUMBLE // FAIL" : G ? "CHECK // PASS" : "CHECK // FAIL", L = f.outcome === "crit" || G ? "victory" : "hurt";
    return {
      bIdx: F,
      topic: p,
      formula: c,
      result: i,
      effect: e,
      roll: f,
      category: n.cat,
      catBadge: o || n.badge,
      actPose: n.pose,
      endPose: L,
      isPass: G,
      toneKey: k,
      stamp: y
    };
  }), J = 1550;
  return {
    context: P,
    roster: { allies: [W], foes: [], character: null },
    timeline: { events: B, beatMs: J, durationMs: Math.max(1650, B.length * J + 250) },
    delta: { isSettlement: !1, hasTurnDelta: !1 },
    control: { isStudio: !!(m != null && m.isStudio) }
  };
}
function Ro(s, l = {}, h = {}, m = {}, O, A, X) {
  var y, L, R, a, S;
  const $ = (h == null ? void 0 : h.projectionAdapter) ?? (m == null ? void 0 : m.projectionAdapter) ?? X, P = O.isObj(m == null ? void 0 : m.statData) ? m.statData : O.isObj(m == null ? void 0 : m.rawStat) ? m.rawStat : O.isObj(h == null ? void 0 : h.statData) ? h.statData : {}, j = O.isObj(m == null ? void 0 : m.prevStat) ? m.prevStat : O.isObj(m == null ? void 0 : m.prevStatData) ? m.prevStatData : O.isObj(h == null ? void 0 : h.prevStat) ? h.prevStat : null, W = Ei(P, h, O, $), q = m.floorVars ?? null, B = yo(l, q), J = $ != null && $.projectProgressionDelta ? $.projectProgressionDelta(P, j) : null, t = l.mode !== void 0 || l.expDelta !== void 0 || l.goldDelta !== void 0 || l.levelUp !== void 0 || l.itemsGained !== void 0, Q = !!(J && !t), F = !!(l.isSettlement || (y = h.meta) != null && y.isSettlement || B != null && B.isSettlement || Array.isArray(l.changes) && l.changes.length > 0 && !l.expDelta && !l.goldDelta && !l.levelUp && !Q), V = !!(q != null && q.__mvu_turn_delta || B != null && B.hasTurnDelta || Q), p = Q && J ? {
    mode: J.mode === "level_up" ? "lvup" : "loot",
    title: J.title || (J.mode === "level_up" ? "LEVEL UP" : "UPDATE"),
    expDelta: ue(J.expDelta, 0),
    goldDelta: ue(J.currencyDelta, 0),
    itemsGained: J.itemsGained.map((d) => ({ name: d.name, delta: d.delta })),
    itemsLost: J.itemsLost.map((d) => ({ name: d.name, delta: d.delta })),
    levelUp: J.levelUp ? {
      fromLvl: ue(J.levelUp.fromLevel, 1),
      toLvl: ue(J.levelUp.toLevel, 2),
      pb: 0,
      hpGain: ue(J.levelUp.hpGain, 0),
      mpGain: ue(J.levelUp.mpGain, 0),
      grantedItems: J.levelUp.notes ? [...J.levelUp.notes] : []
    } : null,
    curExp: ue(J.currentExp, 0),
    curGold: ue(J.currentCurrency, 0),
    lvl: ue(J.level, ((L = J.levelUp) == null ? void 0 : L.toLevel) ?? 1)
  } : Mo(l, q), c = !!(s === "lvup" || p.mode === "lvup" || p.levelUp || (R = h.meta) != null && R.isLvUp), i = c ? "lvup" : F ? "settlement" : "loot", e = Ki(
    c ? "lvup" : "loot",
    l,
    h,
    m,
    O,
    A,
    $
  ), f = A.getActiveItems() || [], o = (p.itemsGained || []).map((d) => {
    const r = String(d.name || "").trim(), _ = Si(r), b = f.find((K) => K != null && K.rig ? !!(K.matchRegex && fn(K.matchRegex).test(r) || K.name && r.includes(K.name) || K.label && r.includes(K.label)) : !1);
    return {
      name: dt(r) || r,
      rawName: r,
      delta: Number(d.delta || 1),
      qualityTier: _.tier,
      qualityLabel: _.label,
      iconKey: O.classifyWeaponIcon(r),
      customIconId: b ? b.id : null,
      customIconRig: b ? b.rig : null
    };
  }), n = (p.itemsLost || []).map((d) => ({
    name: dt(d.name) || d.name,
    delta: Number(d.delta || -1)
  })), G = [];
  if (F) {
    if (Array.isArray(l.changes))
      for (const d of l.changes) G.push({ k: "CHANGE", v: String(d) });
    if (Array.isArray(l.rules))
      for (const d of l.rules) G.push({ k: "RULE", v: String(d) });
    if (l.settlement && G.push({ k: "SETTLE", v: String(l.settlement) }), G.length === 0 && Array.isArray(B == null ? void 0 : B.rows))
      for (const d of B.rows)
        G.push({ k: String(d.k || "INFO"), v: String(d.v || "") });
  }
  const k = p.levelUp ? {
    fromLvl: ue(p.levelUp.fromLvl, 1),
    toLvl: ue(p.levelUp.toLvl, 2),
    pb: ue(p.levelUp.pb, 2),
    hpGain: ue(p.levelUp.hpGain, 0),
    mpGain: ue(p.levelUp.mpGain, 0),
    isMilestone: [5, 9, 13, 17].includes(ue(p.levelUp.toLvl, 0)),
    grantedItems: Array.isArray(p.levelUp.grantedItems) ? p.levelUp.grantedItems.slice(0, 4) : []
  } : null;
  return {
    context: e,
    roster: { allies: [W], foes: [], character: null },
    timeline: { events: [], durationMs: c ? 2200 : F ? 1500 : 1850 },
    delta: {
      mode: i,
      isSettlement: F,
      hasTurnDelta: V,
      topic: String(
        l.topic || ((a = h.meta) == null ? void 0 : a.topic) || p.title || (c ? "LEVEL UP" : F ? "SETTLEMENT" : "LOOT")
      ).trim(),
      rows: G.slice(0, 4),
      expDelta: ue(p.expDelta, 0),
      goldDelta: ue(p.goldDelta, 0),
      itemsGained: o.slice(0, 6),
      itemsLost: n.slice(0, 4),
      levelUp: k,
      ...Q && ((S = J == null ? void 0 : J.metricDeltas) != null && S.length) ? { headlineMetrics: J.metricDeltas } : {}
    },
    control: { isStudio: !!(m != null && m.isStudio) }
  };
}
function bo(s) {
  return s === "crisis" || s === "rest" || s === "quest" || s === "location";
}
function po(s, l = {}, h = {}, m = {}, O, A, X) {
  const $ = (h == null ? void 0 : h.projectionAdapter) ?? (m == null ? void 0 : m.projectionAdapter) ?? X, P = O.isObj(m == null ? void 0 : m.statData) ? m.statData : O.isObj(m == null ? void 0 : m.rawStat) ? m.rawStat : O.isObj(h == null ? void 0 : h.statData) ? h.statData : {}, j = O.isObj(m == null ? void 0 : m.prevStat) ? m.prevStat : O.isObj(m == null ? void 0 : m.prevStatData) ? m.prevStatData : O.isObj(h == null ? void 0 : h.prevStat) ? h.prevStat : null, W = Ei(P, h, O, $);
  let q = String(l.vignetteType || h.vignetteType || "").trim(), B = je(l.vignetteData) ? l.vignetteData : je(h.vignetteData) ? h.vignetteData : null, J = null;
  if (!q && P && j && !(m != null && m.isBaselineLost)) {
    const { adapter: o } = ii($);
    if (J = o.detectVignetteSignal(P, j, {
      isBaselineLost: !!(m != null && m.isBaselineLost),
      hasMainTheater: !!(m != null && m.hasMainTheater)
    }), J) {
      q = J.kind;
      const n = kl(J, {
        isBaselineLost: !1,
        hasMainTheater: !!(m != null && m.hasMainTheater),
        kind: null,
        crisisDiff: null,
        restDiff: null,
        questDiff: null,
        locDiff: null
      }), G = n.crisisDiff || n.restDiff || n.questDiff || n.locDiff || null;
      B = G ? { ...G } : null;
    }
  }
  const t = bo(q) ? q : "location", Q = Ki(
    "vignette",
    l,
    h,
    m,
    O,
    A,
    $
  ), F = [W];
  t === "rest" && Array.isArray(B == null ? void 0 : B.allies) && B.allies.slice(0, 2).forEach((o, n) => {
    const G = String(o || "").trim();
    G && G !== W.name && F.push({
      id: `ally_${n}`,
      name: G,
      side: "ally",
      isHero: !1,
      archetype: vt(G, !1),
      seed: O.hash32(`ally|${G}`)
    });
  });
  const V = ue(B == null ? void 0 : B.hpUp, 0), p = ue(B == null ? void 0 : B.mpUp, 0), c = {
    crisis: String((J == null ? void 0 : J.title) || (B == null ? void 0 : B.base) || l.title || "BASELINE ALERT"),
    rest: String((J == null ? void 0 : J.title) || l.title || "CAMP // REST"),
    quest: String((J == null ? void 0 : J.title) || (B == null ? void 0 : B.title) || l.title || "QUEST UPDATE"),
    location: String(
      ((J == null ? void 0 : J.kind) === "location" ? J.currentLocation : "") || (B == null ? void 0 : B.curLoc) || Q.loc || "NEW AREA"
    )
  }, i = {
    crisis: String(
      (J == null ? void 0 : J.kind) === "crisis" && J.subtitle ? J.subtitle : `${ue(B == null ? void 0 : B.cur, 2)} / ${ue(B == null ? void 0 : B.max, 10)}`
    ),
    rest: (J == null ? void 0 : J.kind) === "rest" && J.subtitle || [
      V > 0 ? `HP+${V}` : "",
      p > 0 ? `MP+${p}` : "",
      B != null && B.clearedDebuff ? "CLEANSED" : ""
    ].filter(Boolean).join(" · ") || "RECOVERED",
    quest: String(
      ((J == null ? void 0 : J.kind) === "quest" ? J.subtitle : "") || (B == null ? void 0 : B.sub) || (B == null ? void 0 : B.stamp) || "MILESTONE"
    ),
    location: String(
      ((J == null ? void 0 : J.kind) === "location" ? J.locationSummary || J.subtitle : "") || (B == null ? void 0 : B.locSummary) || Q.locSummary || (B != null && B.prevLoc ? `FROM ${String(B.prevLoc)}` : "")
    )
  }, e = ue(B == null ? void 0 : B.cur, 2), f = Math.max(1, ue(B == null ? void 0 : B.max, 10));
  return {
    context: Q,
    roster: { allies: F, foes: [], character: null },
    timeline: { events: [], durationMs: 1650 },
    delta: {
      vignetteType: t,
      title: c[t],
      subtitle: i[t],
      stamp: String(
        (J == null ? void 0 : J.stamp) || (B == null ? void 0 : B.stamp) || (t === "crisis" ? "WARNING" : t === "quest" ? "RECORDED" : t === "rest" ? "RESTED" : "ARRIVED")
      ),
      curVal: e,
      maxVal: f,
      pct: O.clamp(Math.round(e / f * 100), 0, 100),
      prevVal: ue(B == null ? void 0 : B.prev, 0),
      hpUp: V,
      mpUp: p,
      prevLoc: String((B == null ? void 0 : B.prevLoc) || "")
    },
    control: { isStudio: !!(m != null && m.isStudio) }
  };
}
function li(s, l, h) {
  let m = h;
  return {
    PARSER_VER: mo,
    normalizeCheckScene: (O, A, X, $) => go(O, A, X, $, s, l, m),
    normalizeLootScene: (O, A, X, $) => Ro(O, A, X, $, s, l, m),
    normalizeVignetteScene: (O, A, X, $) => po(O, A, X, $, s, l, m),
    setProjectionAdapter: (O) => {
      m = O;
    }
  };
}
const wo = "1.0.0-check-atomic", _o = {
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
}, Ko = {
  name: "Hero",
  archetype: "human",
  seed: 1
};
function Eo(s, l, h, m, O) {
  const A = li(s, l, O), X = m ? null : ti(s, l, h), $ = m || ei(s, l, h, X);
  function P(t, Q, F, V) {
    return A.normalizeCheckScene(t, Q, F, V);
  }
  function j(t) {
    var Q;
    return ((Q = t == null ? void 0 : t.timeline) == null ? void 0 : Q.durationMs) || 1650;
  }
  function W(t, Q) {
    return Math.round((Q || j(t)) * 0.72);
  }
  function q(t) {
    var V, p;
    const Q = ((V = t == null ? void 0 : t.timeline) == null ? void 0 : V.events) || [], F = ((p = t == null ? void 0 : t.timeline) == null ? void 0 : p.beatMs) || 1550;
    return Q.map((c, i) => {
      var e, f, o;
      return {
        id: `chk_${i}`,
        atMs: Math.round(i * F + F * 0.56),
        stopMs: ((e = c.roll) == null ? void 0 : e.outcome) === "crit" ? 56 : ((f = c.roll) == null ? void 0 : f.outcome) === "fumble" ? 48 : 28,
        invMs: 0,
        type: c.isPass ? "check_pass" : "check_fail",
        outcome: ((o = c.roll) == null ? void 0 : o.outcome) || "hit"
      };
    });
  }
  function B(t, Q, F, V, p, c, i) {
    const e = l.getEffectivePalette((i == null ? void 0 : i.pal) || s.getPal()), f = (i == null ? void 0 : i.paletteId) || s.prefs.paletteId || "octopath_hd2d", o = (i == null ? void 0 : i.perfTier) || s.prefs.perfTier || "high", n = Q.width || 160, G = Q.height || 48, k = Q.getContext("2d"), y = c.context, L = c.timeline.events || [], R = c.timeline.beatMs || 1550, a = c.roster.allies[0] || Ko, S = (i == null ? void 0 : i.metrics) || s.computeStageMetrics(F.w, F.h, n, G), d = S.safeBox, r = L.length > 0 ? s.clamp(Math.floor(V / R), 0, L.length - 1) : 0, _ = L[r] || _o, b = V - r * R, K = s.clamp(b / R, 0, 1), N = K >= 0.55;
    if (!k)
      return { active: V < (p || j(c)), beatIdx: r, landed: N };
    const w = V / 1e3, E = s.getTone(e, N ? _.toneKey : "GOLD"), g = s.getTone(e, "CYAN"), u = 14, D = 4, M = Math.max(D + 20, G - u - 2), T = M - D;
    k.clearRect(0, 0, n, G);
    const Y = s.getBakedBg(
      n,
      G,
      y.biome || "town",
      y.atmo || "day",
      y.indoor || !1,
      y.seed || 1,
      e,
      f
    );
    Y ? k.drawImage(Y, 0, 0) : (k.fillStyle = e.K0, k.fillRect(0, 0, n, G)), s.drawWeather(k, n, G, y.weather || "dust", w, y.seed || 1, e, o), s.fillBayer(k, 0, 0, n, G, 4, e.K0);
    const z = Math.max(d.x0 + 10, Math.round(n * 0.16)), U = M;
    k.fillStyle = e.K0, k.fillRect(Math.max(2, z - 10), U - 1, 20, 2);
    const v = T < 36 ? 8 : 10, I = Math.max(z + 22, Math.round(n * 0.44)), H = Math.round(D + T * (_.roll.advantageDelta ? 0.58 : 0.52)), Z = _.roll, C = Z.dieSides || 20, ee = N ? Z.naturalRoll !== null && Z.naturalRoll !== void 0 ? Z.naturalRoll : Z.total ?? 10 : (Math.floor(V / 48) * 7 + r * 3) % C + 1, x = N && K < 0.68 ? Math.round(Math.sin((K - 0.55) * 90) * 2) : 0;
    if (N && K < 0.8 && s.drawShockRing(
      k,
      I,
      H,
      Math.round(24 * S.scale),
      Math.round(14 * S.scale),
      s.clamp((K - 0.55) / 0.25, 0, 1),
      e,
      E
    ), s.drawPixelDie(k, I + x, H, C, ee, e, E, {
      radius: v,
      isCrit: N && Z.outcome === "crit",
      isFumble: N && Z.outcome === "fumble"
    }), Z.advantageDelta) {
      const re = s.getTone(e, Z.advantageDelta > 0 ? "GREEN" : "RED"), se = Z.advantageDelta > 0 ? `ADV+${Z.advantageDelta}` : `DIS${Z.advantageDelta}`;
      s.drawPixelText(
        k,
        se,
        I,
        Math.max(D + 3, H - v - 5),
        re.hi,
        re.mid,
        e.K0,
        1,
        "center"
      );
    }
    const te = Math.max(I + v + 6, Math.round(n * 0.59)), ne = Math.max(38, n - te - 4), fe = s.clamp(T - 2, 24, 38), oe = Math.round(D + (T - fe) * 0.5);
    s.drawBeveledCard(k, te, oe, ne, fe, e, N ? E : g, {});
    const ce = te + Math.round(ne * 0.5), Se = Z.vsType && Z.vsType !== "NONE" ? Z.vsType === "SKILL" && _.catBadge && _.catBadge !== "CHECK" ? _.catBadge : Z.vsType : _.catBadge || "CHECK", Ee = Z.targetVal !== null && Z.targetVal !== void 0 ? `${Se} ${Z.targetVal}` : _.catBadge || "CHECK", de = N && Z.total !== null && Z.total !== void 0 ? `TOT ${Z.total}` : "ROLL", Re = Z.outcome === "crit" ? "CRIT" : Z.outcome === "fumble" ? "FUMBLE" : _.isPass ? "PASS" : "FAIL", he = s.measurePixelText(_.stamp, 1) <= ne - 6 ? _.stamp : Re;
    fe >= 30 ? (s.drawPixelText(
      k,
      Ee,
      ce,
      oe + Math.round(fe * 0.22),
      e.K2,
      e.K1,
      e.K0,
      1,
      "center"
    ), s.drawPixelText(
      k,
      de,
      ce,
      oe + Math.round(fe * 0.52),
      E.hi,
      E.mid,
      e.K0,
      1,
      "center"
    ), N && s.drawPixelText(
      k,
      he,
      ce,
      oe + Math.round(fe * 0.8),
      E.hi,
      E.mid,
      e.K0,
      1,
      "center"
    )) : (s.drawPixelText(
      k,
      N ? he : Ee,
      ce,
      oe + Math.round(fe * 0.32),
      E.hi,
      E.mid,
      e.K0,
      1,
      "center"
    ), s.drawPixelText(
      k,
      de,
      ce,
      oe + Math.round(fe * 0.72),
      e.K3,
      E.mid,
      e.K0,
      1,
      "center"
    )), k.fillStyle = e.K0, k.fillRect(0, G - u, n, u), k.fillStyle = E.mid, k.fillRect(0, G - u, n, 1);
    const Me = F.w / n, _e = F.h / G, ie = Math.round(M * _e);
    t.save(), t.imageSmoothingEnabled = !1, t.clearRect(0, 0, F.w, F.h), t.drawImage(Q, 0, 0, F.w, F.h), $.drawActorToken(t, {
      name: a.name,
      archetype: a.archetype,
      seed: a.seed,
      role: a.roleText,
      cx: Math.round(z * Me),
      cy: Math.round(U * _e),
      maxDrawW: Math.min(
        Math.round(F.w * 0.24),
        Math.max(40, Math.round((I - v - 6) * Me))
      ),
      maxDrawH: Math.max(44, Math.round(ie * 0.86)),
      hdMain: !0,
      integerSnap: !0,
      safeRect: {
        x0: 4,
        y0: 4,
        x1: Math.max(48, Math.round((I - v - 4) * Me)),
        y1: ie
      },
      facing: 1,
      pose: N ? _.endPose : _.actPose,
      tSec: w,
      pal: e,
      toneKey: N ? _.toneKey : "CYAN"
    }), s.drawCornerBadge(t, _.catBadge || "CHECK", e, g, Math.floor(F.w * 0.42)), t.fillStyle = e.K3, t.font = (S.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', t.textBaseline = "middle";
    const ae = N && _.effect ? `${_.topic} · ${_.effect}` : _.topic;
    return t.fillText(
      String(ae || ""),
      8,
      F.h - Math.round(u * _e * 0.48),
      Math.max(60, F.w - 16)
    ), t.restore(), { active: V < (p || j(c)), beatIdx: r, landed: N };
  }
  function J() {
    X == null || X.clearCache();
  }
  return {
    MODULE_VER: wo,
    normalizeData: P,
    getDurationMs: j,
    getPreviewMs: W,
    getTriggers: q,
    renderFrame: B,
    clearCache: J,
    setProjectionAdapter: (t) => {
      var Q, F;
      (Q = A.setProjectionAdapter) == null || Q.call(A, t), (F = X == null ? void 0 : X.setProjectionAdapter) == null || F.call(X, t);
    }
  };
}
const ko = "1.1.0-loot-worldpack", Do = {
  name: "Hero",
  archetype: "human",
  seed: 1
};
function ri(s) {
  const l = s.displayText ?? `${s.value > 0 ? "+" : ""}${s.value}${s.unit ?? ""}`;
  return `${s.label} ${l}`.trim();
}
function Lo(s) {
  return s === "danger" ? "RED" : s === "success" ? "GREEN" : s === "accent" ? "VIOLET" : s === "warning" || s === "primary" ? "GOLD" : "CYAN";
}
function To(s, l, h, m, O) {
  const A = li(s, l, O), X = m ? null : ti(s, l, h), $ = m || ei(s, l, h, X);
  let P = null, j = null, W = null, q = 0, B = 0;
  function J(i, e, f, o, n) {
    if (!e || !i) return !1;
    P || (P = Mi());
    const G = P.renderToBuffer(e, {
      pixelScale: 2,
      outlineMode: e.outlineMode || "cq02",
      outlineRatio: e.outlineRatio || 0.2
    });
    if (!(G != null && G.width) || !G.height || (j || (j = s.createOffscreen(G.width, G.height)), !j)) return !1;
    (j.width !== G.width || j.height !== G.height) && (j.width = G.width, j.height = G.height);
    const k = j.getContext("2d");
    return k ? ((!W || q !== G.width || B !== G.height) && (W = k.createImageData(G.width, G.height), q = G.width, B = G.height), W.data.set(G.data), k.putImageData(W, 0, 0), i.save(), i.imageSmoothingEnabled = !1, i.drawImage(
      j,
      0,
      0,
      G.width,
      G.height,
      Math.round(f),
      Math.round(o),
      Math.round(n),
      Math.round(n)
    ), i.restore(), !0) : !1;
  }
  function t(i, e, f, o) {
    return A.normalizeLootScene(i, e, f, o);
  }
  function Q(i) {
    var e;
    return ((e = i == null ? void 0 : i.timeline) == null ? void 0 : e.durationMs) || 1850;
  }
  function F(i, e) {
    return Math.round((e || Q(i)) * 0.78);
  }
  function V(i) {
    const e = i == null ? void 0 : i.delta;
    return [
      {
        id: "loot_0",
        atMs: 520,
        stopMs: (e == null ? void 0 : e.mode) === "lvup" ? 54 : 24,
        invMs: 0,
        type: (e == null ? void 0 : e.mode) === "lvup" ? "level_up" : e != null && e.isSettlement ? "settlement" : "loot_reveal"
      }
    ];
  }
  function p(i, e, f, o, n, G, k) {
    var ne, fe;
    const y = l.getEffectivePalette((k == null ? void 0 : k.pal) || s.getPal()), L = (k == null ? void 0 : k.paletteId) || s.prefs.paletteId || "octopath_hd2d", R = e.width || 160, a = e.height || 48, S = e.getContext("2d"), d = G.context, r = G.delta, _ = r.mode || "loot";
    if (!S)
      return { active: o < (n || Q(G)), mode: _ };
    const b = G.roster.allies[0] || Do, K = s.clamp(o / (n || Q(G)), 0, 1), N = o / 1e3, w = (k == null ? void 0 : k.metrics) || s.computeStageMetrics(f.w, f.h, R, a), E = w.safeBox, g = 14, u = 4, D = Math.max(u + 20, a - g - 2), M = D - u;
    S.clearRect(0, 0, R, a);
    const T = s.getBakedBg(
      R,
      a,
      d.biome || "town",
      d.atmo || "day",
      d.indoor || !1,
      d.seed || 1,
      y,
      L
    );
    T ? S.drawImage(T, 0, 0) : (S.fillStyle = y.K0, S.fillRect(0, 0, R, a));
    const Y = _ === "lvup" ? "VIOLET" : _ === "settlement" ? "GREEN" : "GOLD", z = s.getTone(y, Y), U = s.getTone(y, "GOLD"), v = s.getTone(y, "CYAN");
    s.fillBayer(S, 0, 0, R, a, 5, y.K0);
    let I = null;
    const H = [];
    if (_ === "lvup") {
      const oe = Math.max(E.x0 + 12, Math.round(R * 0.18)), ce = Math.round((24 + Math.sin(N * 6) * 3) * w.scale);
      s.fillBayer(S, Math.max(0, oe - Math.round(ce / 2)), 0, ce, a, 7, z.mid), S.fillStyle = z.hi, S.fillRect(oe - 2, 0, 4, a), (ne = r.levelUp) != null && ne.isMilestone && s.drawShockRing(
        S,
        oe,
        Math.round(u + M * 0.6),
        Math.round(28 * w.scale),
        Math.round(14 * w.scale),
        K,
        y,
        U
      );
      const Se = Math.max(oe + 18, Math.round(R * 0.35)), Ee = Math.max(58, R - Se - 4), de = s.clamp(M - 2, 22, 38), Re = Math.round(u + (M - de) * 0.5), he = r.levelUp || { fromLvl: 1, toLvl: 2, pb: 2, hpGain: 4, mpGain: 2 };
      s.drawBeveledCard(S, Se, Re, Ee, de, y, U, {});
      const Me = Se + Math.round(Ee * 0.5), _e = `LV.${he.fromLvl} -> LV.${he.toLvl}`, ie = r.headlineMetrics ?? [], ae = ie.length > 0 ? ie.slice(0, 3).map(ri).join(" ") : `PB+${he.pb} HP+${he.hpGain} MP+${he.mpGain}`, re = s.measurePixelText(ae, 1) <= Ee - 6 ? ae : ie[0] ? ri(ie[0]) : `HP+${he.hpGain} MP+${he.mpGain}`;
      s.drawPixelText(
        S,
        _e,
        Me,
        Re + Math.round(de * 0.32),
        U.hi,
        U.mid,
        y.K0,
        1,
        "center"
      ), s.drawPixelText(
        S,
        re,
        Me,
        Re + Math.round(de * 0.72),
        y.K3,
        y.K2,
        y.K0,
        1,
        "center"
      ), I = {
        vx: oe,
        vy: D,
        maxVxRight: Se - 4,
        pose: "victory",
        toneKey: "GOLD"
      };
    } else if (_ === "settlement") {
      for (let ce = 0; ce < a; ce += 4)
        S.fillStyle = ce % 8 === 0 ? y.K1 : y.K0, S.fillRect(0, ce, R, 1);
      const oe = Math.max(18, M - 2);
      s.drawBeveledCard(S, 6, u + 1, R - 12, oe, y, z, {}), s.drawPixelSeal(
        S,
        "OK",
        R - 22,
        u + Math.round(oe * 0.52),
        Math.min(1, K * 1.6),
        y,
        U
      );
    } else {
      const oe = Math.max(E.x0 + 10, Math.round(R * 0.16)), ce = Math.max(oe + 18, Math.round(R * 0.32)), Se = Math.max(52, R - ce - 4), Ee = s.easeOutCubic(Math.min(1, K * 1.4)), de = u + 4;
      let Re = ce;
      const he = r.headlineMetrics ?? [];
      let Me = !1;
      if (he.length > 0)
        for (const ye of he.slice(0, 3)) {
          const we = ri(ye);
          if (!we || Re + 12 >= R - 2) break;
          const De = s.getTone(y, Lo(ye.tone));
          s.drawPixelText(S, we, Re, de, De.hi, De.mid, y.K0, 1, "left"), Re += s.measurePixelText(we, 1) + 8, Me = !0;
        }
      else {
        const ye = r.expDelta ? `EXP+${Math.round(r.expDelta * Ee)}` : "", we = r.goldDelta ? `GOLD${r.goldDelta > 0 ? "+" : ""}${Math.round(r.goldDelta * Ee)}` : "", De = !!(ye && we) && s.measurePixelText(ye, 1) + s.measurePixelText(we, 1) + 8 > Se, Te = De ? r.expDelta ? `XP+${Math.round(r.expDelta * Ee)}` : "" : ye, Ie = De ? r.goldDelta ? `G${r.goldDelta > 0 ? "+" : ""}${Math.round(r.goldDelta * Ee)}` : "" : we;
        Te && (s.drawPixelText(
          S,
          Te,
          Re,
          de,
          v.hi,
          v.mid,
          y.K0,
          1,
          "left"
        ), Re += s.measurePixelText(Te, 1) + (De ? 6 : 10), Me = !0), Ie && Re + 16 < R - 2 && (s.drawPixelText(
          S,
          Ie,
          Re,
          de,
          U.hi,
          U.mid,
          y.K0,
          1,
          "left"
        ), Me = !0);
      }
      const _e = r.itemsGained || [], ie = Me ? u + 10 : u + 3, ae = Math.max(16, D - ie), re = _e.length ? Math.min(_e.length, Se < 72 ? 2 : Se < 104 ? 3 : 4) : 0, se = w.isCompact ? 3 : 5, ge = re > 0 ? s.clamp(
        Math.min(ae, Math.floor((Se - se * (re - 1)) / re)),
        16,
        28
      ) : 20, me = Math.round(ie + Math.max(0, (ae - ge) * 0.5));
      _e.slice(0, re).forEach((ye, we) => {
        const De = ce + we * (ge + se);
        if (De + ge > R - 2) return;
        const Te = s.getTone(
          y,
          ye.qualityTier >= 3 ? "VIOLET" : ye.qualityTier === 2 ? "GOLD" : "CYAN"
        );
        if (s.drawBeveledCard(S, De, me, ge, ge, y, Te, {}), ye.customIconRig)
          H.push({
            rig: ye.customIconRig,
            ix: De,
            iy: me,
            slotS: ge,
            iconKey: ye.iconKey || "sword",
            qTone: Te
          });
        else {
          const Ie = Math.floor((ge - 16) * 0.5);
          s.drawMatrix16(
            S,
            ye.iconKey || "sword",
            De + Math.max(0, Ie),
            me + Math.max(0, Ie),
            y,
            Te,
            1
          );
        }
      }), I = {
        vx: oe,
        vy: D,
        maxVxRight: ce - 4,
        pose: K > 0.35 ? "victory" : "idle",
        toneKey: "GOLD"
      };
    }
    S.fillStyle = y.K0, S.fillRect(0, a - g, R, g), S.fillStyle = z.mid, S.fillRect(0, a - g, R, 1);
    const Z = f.w / R, C = f.h / a, ee = Math.round(D * C);
    if (i.save(), i.imageSmoothingEnabled = !1, i.clearRect(0, 0, f.w, f.h), i.drawImage(e, 0, 0, f.w, f.h), I && $.drawActorToken(i, {
      name: b.name,
      archetype: b.archetype,
      seed: b.seed,
      role: b.roleText,
      cx: Math.round(I.vx * Z),
      cy: Math.round(I.vy * C),
      maxDrawW: Math.min(
        Math.round(f.w * 0.26),
        Math.max(40, Math.round(I.maxVxRight * Z))
      ),
      maxDrawH: Math.max(44, Math.round(ee * 0.86)),
      hdMain: !0,
      integerSnap: !0,
      safeRect: {
        x0: 4,
        y0: 4,
        x1: Math.max(48, Math.round(I.maxVxRight * Z)),
        y1: ee
      },
      facing: 1,
      pose: I.pose,
      tSec: N,
      pal: y,
      toneKey: I.toneKey
    }), _ === "loot" && H.length > 0)
      for (const oe of H) {
        const ce = Math.max(16, (oe.slotS || 24) - 4);
        J(
          i,
          oe.rig,
          (oe.ix + 2) * Z,
          (oe.iy + 2) * C,
          Math.min(ce * Z, ce * C)
        ) || s.drawMatrix16(
          i,
          oe.iconKey,
          (oe.ix + 4) * Z,
          (oe.iy + 4) * C,
          y,
          oe.qTone,
          Math.max(1, Math.round(Z))
        );
      }
    const x = Math.floor(f.w * 0.48);
    _ === "lvup" && ((fe = r.levelUp) != null && fe.isMilestone) ? s.drawCornerBadge(i, "MILESTONE", y, z, x) : _ === "settlement" ? s.drawCornerBadge(i, "SETTLE // RECORD", y, z, x) : _ === "loot" && s.drawCornerBadge(i, "LOOT // DROP", y, U, x), i.fillStyle = y.K3, i.font = (w.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', i.textBaseline = "middle";
    const te = f.h - Math.round(g * C * 0.48);
    if (_ === "settlement") {
      const oe = (r.rows || []).map((ce) => ce.v).filter(Boolean).slice(0, 2).join(" | ");
      i.fillText(
        String(r.topic || "SETTLEMENT"),
        18,
        Math.round((u + M * 0.54) * C),
        Math.max(60, f.w - 64)
      ), i.fillStyle = z.hi, i.font = `${w.isCompact ? "9.5px" : "10px"} "JetBrains Mono", "PingFang SC", sans-serif`, i.fillText(String(oe || ""), 8, te, Math.max(60, f.w - 16));
    } else {
      const oe = (r.itemsGained || []).map((ce) => `${ce.name}×${ce.delta}`).join(" · ");
      i.fillText(
        String(oe || r.topic || "REWARD"),
        8,
        te,
        Math.max(60, f.w - 16)
      );
    }
    return i.restore(), { active: o < (n || Q(G)), mode: _ };
  }
  function c() {
    if (s.releaseCanvas(j), j = null, W = null, q = 0, B = 0, P) {
      try {
        P.dispose();
      } catch {
      }
      P = null;
    }
    X == null || X.clearCache();
  }
  return {
    MODULE_VER: ko,
    normalizeData: t,
    getDurationMs: Q,
    getPreviewMs: F,
    getTriggers: V,
    renderFrame: p,
    clearCache: c,
    setProjectionAdapter: (i) => {
      var e, f;
      (e = A.setProjectionAdapter) == null || e.call(A, i), (f = X == null ? void 0 : X.setProjectionAdapter) == null || f.call(X, i);
    }
  };
}
const Ao = "1.0.0-vignette-atomic", vi = {
  id: "hero",
  name: "Hero",
  side: "ally",
  isHero: !0,
  archetype: "human",
  seed: 1
};
function Oo(s, l, h, m, O) {
  const A = li(s, l, O), X = m ? null : ti(s, l, h, O), $ = m || ei(s, l, h, X);
  function P(t, Q, F, V) {
    return A.normalizeVignetteScene(t, Q, F, V);
  }
  function j(t) {
    var Q;
    return ((Q = t == null ? void 0 : t.timeline) == null ? void 0 : Q.durationMs) || 1650;
  }
  function W(t, Q) {
    return Math.round((Q || j(t)) * 0.72);
  }
  function q(t) {
    var F;
    const Q = ((F = t == null ? void 0 : t.delta) == null ? void 0 : F.vignetteType) || "location";
    return [
      {
        id: `vig_${Q}`,
        atMs: 420,
        stopMs: Q === "crisis" ? 48 : 0,
        invMs: 0,
        type: `vignette_${Q}`
      }
    ];
  }
  function B(t, Q, F, V, p, c, i) {
    const e = l.getEffectivePalette((i == null ? void 0 : i.pal) || s.getPal()), f = (i == null ? void 0 : i.paletteId) || s.prefs.paletteId || "octopath_hd2d", o = (i == null ? void 0 : i.perfTier) || s.prefs.perfTier || "high", n = Q.width || 160, G = Q.height || 48, k = Q.getContext("2d"), y = c.context, L = c.delta, R = L.vignetteType || "location";
    if (!k)
      return { active: V < (p || j(c)), vignetteType: R };
    const a = c.roster.allies.length > 0 ? c.roster.allies : [vi], S = a[0] || vi, d = s.clamp(V / (p || j(c)), 0, 1), r = V / 1e3, _ = (i == null ? void 0 : i.metrics) || s.computeStageMetrics(F.w, F.h, n, G), b = _.safeBox, K = 14, N = 4, w = Math.max(N + 20, G - K - 2), E = w - N, g = R === "crisis" ? "RED" : R === "rest" ? "GOLD" : R === "quest" ? "VIOLET" : "CYAN", u = s.getTone(e, g), D = s.getTone(e, "GOLD");
    k.clearRect(0, 0, n, G);
    const M = s.getBakedBg(
      n,
      G,
      y.biome || "town",
      R === "rest" ? "night" : y.atmo || "day",
      y.indoor || !1,
      y.seed || 1,
      e,
      f
    );
    M ? k.drawImage(M, 0, 0) : (k.fillStyle = e.K0, k.fillRect(0, 0, n, G)), s.fillBayer(k, 0, 0, n, G, R === "crisis" ? 7 : 5, e.K0);
    const T = [];
    if (R === "crisis") {
      const I = Math.sin(r * 12) > 0 ? u.hi : u.mid;
      k.fillStyle = I, k.fillRect(0, 0, n, 3), k.fillRect(0, G - K - 2, n, 2);
      const H = Math.max(b.x0 + 10, Math.round(n * 0.17)), Z = Math.max(H + 18, Math.round(n * 0.36)), C = Math.max(36, n - Z - 8), ee = Math.round(N + E * 0.56), x = s.clamp((L.pct ?? 20) / 100, 0, 1);
      s.drawPixelText(
        k,
        `${Math.round(x * 100)}%`,
        Z + Math.round(C * 0.5),
        Math.max(N + 5, ee - 6),
        u.hi,
        u.mid,
        e.K0,
        1,
        "center"
      ), s.drawSegmentedBar(k, Z, ee, C, 8, x, e, {
        segs: _.isCompact ? 8 : 10,
        hiCol: u.hi,
        midCol: u.mid
      }), T.push({
        unit: S,
        vx: H,
        vy: w,
        facing: 1,
        pose: "hurt",
        toneKey: "RED",
        maxVxRight: Z - 4
      });
    } else if (R === "rest") {
      const I = Math.round(n * 0.5), H = w;
      s.drawSolidDiamond(
        k,
        I,
        H - 4,
        5 + Math.round(Math.sin(r * 10)),
        e,
        u.hi,
        u.mid,
        e.K3
      );
      for (let ee = 0; ee < 4; ee++) {
        const x = H - 8 - (V * 0.02 + ee * 9) % Math.max(14, E - 6), te = I + Math.round(Math.sin(r * 4 + ee * 2) * 5);
        k.fillStyle = u.hi, k.fillRect(te, Math.round(x), 2, 2);
      }
      const Z = Math.max(b.x0 + 10, Math.round(n * 0.22));
      T.push({
        unit: S,
        vx: Z,
        vy: w,
        facing: 1,
        pose: "idle",
        toneKey: "GOLD",
        maxVxRight: I - 8
      });
      const C = a[1];
      if (C) {
        const ee = Math.min(b.x1 - 10, Math.round(n * 0.78));
        T.push({
          unit: C,
          vx: ee,
          vy: w,
          facing: -1,
          pose: "idle",
          toneKey: "GREEN",
          minVxLeft: I + 8
        });
      }
    } else if (R === "quest") {
      const I = Math.max(18, E - 2);
      s.drawBeveledCard(k, 8, N + 1, n - 16, I, e, u, {}), s.drawPixelSeal(
        k,
        "Q",
        n - 22,
        N + Math.round(I * 0.52),
        Math.min(1, d * 1.6),
        e,
        D
      );
    } else {
      s.drawWeather(k, n, G, y.weather || "dust", r, y.seed || 1, e, o);
      const I = Math.max(b.x0 + 12, Math.round(n * 0.16)), H = Math.min(40, Math.max(16, Math.round(n * 0.26))), Z = Math.round(I + s.easeOutQuad(d) * H);
      T.push({
        unit: S,
        vx: Z,
        vy: w,
        facing: 1,
        pose: "walk",
        toneKey: "CYAN"
      });
    }
    k.fillStyle = e.K0, k.fillRect(0, G - K, n, K), k.fillStyle = u.mid, k.fillRect(0, G - K, n, 1);
    const Y = F.w / n, z = F.h / G, U = Math.round(w * z);
    t.save(), t.imageSmoothingEnabled = !1, t.clearRect(0, 0, F.w, F.h), t.drawImage(Q, 0, 0, F.w, F.h);
    for (const I of T) {
      const H = I.minVxLeft !== void 0 ? Math.round(I.minVxLeft * Y) : 4, Z = I.maxVxRight !== void 0 ? Math.max(H + 40, Math.round(I.maxVxRight * Y)) : F.w - 4;
      $.drawActorToken(t, {
        name: I.unit.name,
        archetype: I.unit.archetype,
        seed: I.unit.seed,
        role: I.unit.roleText,
        cx: Math.round(I.vx * Y),
        cy: Math.round(I.vy * z),
        maxDrawW: Math.min(Math.round(F.w * 0.26), Math.max(40, Z - H)),
        maxDrawH: Math.max(44, Math.round(U * 0.86)),
        hdMain: !0,
        integerSnap: !0,
        safeRect: { x0: H, y0: 4, x1: Z, y1: U },
        facing: I.facing,
        pose: I.pose,
        tSec: r,
        pal: e,
        toneKey: I.toneKey
      });
    }
    s.drawCornerBadge(
      t,
      L.stamp || (R === "crisis" ? "WARNING" : R === "rest" ? "RESTED" : R === "quest" ? "QUEST" : "ARRIVED"),
      e,
      R === "rest" ? s.getTone(e, "GREEN") : u,
      Math.floor(F.w * 0.48)
    ), t.fillStyle = e.K3, t.font = (_.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', t.textBaseline = "middle";
    const v = L.subtitle ? `${L.title} · ${L.subtitle}` : L.title;
    return t.fillText(
      String(v || ""),
      8,
      F.h - Math.round(K * z * 0.48),
      Math.max(60, F.w - 16)
    ), t.restore(), { active: V < (p || j(c)), vignetteType: R };
  }
  function J() {
    X == null || X.clearCache();
  }
  return {
    MODULE_VER: Ao,
    normalizeData: P,
    getDurationMs: j,
    getPreviewMs: W,
    getTriggers: q,
    renderFrame: B,
    clearCache: J,
    setProjectionAdapter: (t) => {
      var Q, F;
      (Q = A.setProjectionAdapter) == null || Q.call(A, t), (F = X == null ? void 0 : X.setProjectionAdapter) == null || F.call(X, t);
    }
  };
}
const Io = "hd2d-pixel-theater", Po = "view-hd2d-stage", Bo = "stage-hd2d", Wt = /<(fight|character|check|loot|lvup|vignette)\b[^>]*>([\s\S]*?)<\/\1>/gi;
function No(s) {
  if (!s) return [];
  const l = [];
  Wt.lastIndex = 0;
  let h = Wt.exec(s);
  for (; h !== null; ) {
    const m = (h[1] ?? "").toLowerCase(), O = (h[2] ?? "").trim(), A = m === "lvup" ? "loot" : m === "fight" || m === "character" || m === "check" || m === "loot" || m === "vignette" ? m : "vignette";
    l.push({ kind: A, tagName: m, rawBody: O }), h = Wt.exec(s);
  }
  return Wt.lastIndex = 0, l;
}
function Go(s = {}) {
  const l = Ln(s.prefs, s.doc), h = s.worldAdapters ?? Ql(), m = s.spriteBank ?? null, O = Bn(l), A = zn(l, h), X = no({
    kernel: l,
    vfxExt: O,
    parser: A,
    worldAdapters: h,
    spriteBank: m
  });
  let $ = s.projectionAdapter;
  const P = Kl(l, h, $), j = ei(l, h, m), W = ti(
    l,
    h,
    m,
    $
  ), q = li(l, h, $), B = Eo(
    l,
    h,
    m,
    j,
    $
  ), J = To(
    l,
    h,
    m,
    j,
    $
  ), t = Oo(
    l,
    h,
    m,
    j,
    $
  );
  return {
    kernel: l,
    worldAdapters: h,
    vfxExt: O,
    combatParser: A,
    combatRenderer: X,
    characterParser: P,
    actorHelper: j,
    characterRenderer: W,
    noncombatParser: q,
    checkRenderer: B,
    lootRenderer: J,
    vignetteRenderer: t,
    get projectionAdapter() {
      return $;
    },
    setProjectionAdapter: (V) => {
      var p, c, i, e, f, o;
      $ = V, (p = P.setProjectionAdapter) == null || p.call(P, V), (c = W.setProjectionAdapter) == null || c.call(W, V), (i = q.setProjectionAdapter) == null || i.call(q, V), (e = B.setProjectionAdapter) == null || e.call(B, V), (f = J.setProjectionAdapter) == null || f.call(J, V), (o = t.setProjectionAdapter) == null || o.call(t, V);
    },
    dispose: () => {
      X.dispose(), l.destroy();
    }
  };
}
function Ho(s) {
  const l = s.type.toLowerCase();
  return l.includes("fight") || l.includes("combat") || l.includes("attack") || l.includes("damage") || l.includes("skill") ? "fight" : l.includes("character") || l.includes("debut") || l.includes("npc") || l.includes("portrait") ? "character" : l.includes("check") || l.includes("roll") || l.includes("dice") || l.includes("d20") ? "check" : l.includes("loot") || l.includes("item") || l.includes("reward") || l.includes("level") || l.includes("lvup") || l.includes("economy") ? "loot" : "vignette";
}
function $o(s, l) {
  const h = l.rawText ?? "", m = l.payload ?? {};
  if (l.kind === "fight") {
    const j = h ? s.combatParser.parseRawFightBlock(h) : m, W = s.combatRenderer.normalizeData("fight", j, {
      location: typeof m.location == "string" ? m.location : l.title || void 0
    }), q = Math.max(1200, s.combatRenderer.getDurationMs(W));
    return {
      kind: "fight",
      title: l.title || W.context.biomeLabel || "COMBAT",
      durationMs: q,
      data: W
    };
  }
  const O = je(m.statData) ? m.statData : void 0, A = je(m.prevStat) ? m.prevStat : void 0;
  if (l.kind === "character") {
    const j = {
      ...O ? { statData: O } : {},
      ...A ? { prevStat: A } : {},
      ...s.projectionAdapter ? { projectionAdapter: s.projectionAdapter } : {}
    }, W = s.characterRenderer.normalizeData(
      "character",
      {
        rawText: h,
        name: typeof m.name == "string" ? m.name : l.title || "HERO",
        ...m
      },
      Object.keys(j).length > 0 ? j : void 0
    );
    return {
      kind: "character",
      title: l.title || W.roster.character.badgeText || "CHARACTER",
      durationMs: Math.max(1200, s.characterRenderer.getDurationMs(W)),
      data: W
    };
  }
  const X = O || A ? {
    ...O ? { statData: O } : {},
    ...A ? { prevStat: A } : {}
  } : void 0, $ = s.projectionAdapter ? { projectionAdapter: s.projectionAdapter } : void 0;
  if (l.kind === "check") {
    const j = s.checkRenderer.normalizeData(
      "check",
      {
        rawText: h,
        text: h,
        label: l.title,
        ...m
      },
      $,
      X
    ), W = j.timeline.events[0];
    return {
      kind: "check",
      title: l.title || (W == null ? void 0 : W.topic) || "CHECK",
      durationMs: Math.max(1200, s.checkRenderer.getDurationMs(j)),
      data: j
    };
  }
  if (l.kind === "loot") {
    const j = s.lootRenderer.normalizeData(
      "loot",
      {
        rawText: h,
        text: h,
        ...m
      },
      $,
      X
    );
    return {
      kind: "loot",
      title: l.title || j.delta.mode.toUpperCase() || "LOOT",
      durationMs: Math.max(1200, s.lootRenderer.getDurationMs(j)),
      data: j
    };
  }
  const P = s.vignetteRenderer.normalizeData(
    "vignette",
    {
      rawText: h,
      text: h,
      headline: l.title,
      ...m
    },
    $,
    X
  );
  return {
    kind: "vignette",
    title: l.title || P.delta.vignetteType.toUpperCase() || "SCENE",
    durationMs: Math.max(1200, s.vignetteRenderer.getDurationMs(P)),
    data: P
  };
}
function Vo(s, l, h, m) {
  const O = h.getContext("2d");
  if (!O) return !1;
  const A = Math.max(160, h.width || 320), X = Math.max(90, h.height || 180), $ = Math.max(160, Math.round(A / 2)), P = Math.max(90, Math.round(X / 2)), j = s.kernel.createOffscreen($, P);
  if (!j) return !1;
  const W = { w: A, h: X, vw: $, vh: P };
  return l.kind === "fight" ? s.combatRenderer.renderFrame(
    O,
    j,
    W,
    m,
    l.durationMs,
    l.data
  ) : l.kind === "character" ? s.characterRenderer.renderFrame(
    O,
    j,
    W,
    m,
    l.durationMs,
    l.data
  ) : l.kind === "check" ? s.checkRenderer.renderFrame(
    O,
    j,
    W,
    m,
    l.durationMs,
    l.data
  ) : l.kind === "loot" ? s.lootRenderer.renderFrame(
    O,
    j,
    W,
    m,
    l.durationMs,
    l.data
  ) : s.vignetteRenderer.renderFrame(
    O,
    j,
    W,
    m,
    l.durationMs,
    l.data
  ), s.kernel.releaseCanvas(j), !0;
}
function Yo(s = {}) {
  const l = Go(s), h = Math.max(1, s.maxQueueSize ?? 12), m = [];
  let O = -1;
  const A = /* @__PURE__ */ new Set(), X = () => {
    for (const t of A)
      t();
  }, $ = (t) => {
    for (m.push(t); m.length > h; )
      m.shift();
    return O = m.length - 1, X(), t;
  }, P = (t) => $($o(l, t)), j = (t) => {
    const Q = No(t), F = [];
    for (const V of Q)
      F.push(
        P({
          kind: V.kind,
          title: V.tagName.toUpperCase(),
          rawText: V.rawBody
        })
      );
    return F;
  }, W = (t, Q) => {
    var F, V, p;
    for (const c of t) {
      const i = Ho(c), e = typeof ((F = c.payload) == null ? void 0 : F.rawText) == "string" ? c.payload.rawText : typeof ((V = c.payload) == null ? void 0 : V.text) == "string" ? c.payload.text : "", f = typeof ((p = c.payload) == null ? void 0 : p.title) == "string" ? c.payload.title : c.actors.length > 0 ? `${c.type} · ${c.actors.join(" / ")}` : c.type;
      P({
        kind: i,
        title: f,
        rawText: e,
        payload: {
          ...c.payload ?? {},
          actors: c.actors,
          deltas: c.deltas,
          tone: c.tone,
          tags: c.tags ?? []
        }
      });
    }
  }, q = (t) => {
    const Q = j(t.summary);
    t.cues.length > 0 ? W(t.cues, t.world) : Q.length === 0 && t.summary.trim().length > 0 && P({
      kind: "vignette",
      title: t.world.worldId || "SCENE",
      rawText: t.summary
    });
  }, B = () => {
    m.length = 0, O = -1, l.combatRenderer.clearCache(), l.kernel.clearBackdropCache(), X();
  }, J = () => {
    m.length = 0, O = -1, A.clear(), l.dispose();
  };
  return {
    id: s.id ?? Io,
    name: s.name ?? "HD-2D 像素剧场",
    socketVersion: xl,
    capabilities: {
      supportsCues: !0,
      supportsThemes: !0,
      supportsAnimatedTransitions: !0
    },
    suite: l,
    onFrame: q,
    onCues: W,
    reset: B,
    dispose: J,
    enqueueScene: P,
    enqueueFromText: j,
    getQueue: () => [...m],
    getActiveScene: () => O >= 0 ? m[O] ?? null : null,
    selectScene: (t) => t < 0 || t >= m.length ? null : (O = t, X(), m[O] ?? null),
    nextScene: () => m.length === 0 ? null : (O = (O + 1) % m.length, X(), m[O] ?? null),
    renderActiveToCanvas: (t, Q) => {
      const F = O >= 0 ? m[O] ?? null : null;
      return F ? Vo(l, F, t, Q) : !1;
    },
    setProjectionAdapter: (t) => {
      var Q;
      (Q = l.setProjectionAdapter) == null || Q.call(l, t), X();
    },
    subscribe: (t) => (A.add(t), () => {
      A.delete(t);
    })
  };
}
function Wo(s = {}) {
  let l = null, h = null;
  const m = () => {
    var A;
    h && (h(), h = null), l && ((A = l.dispose) == null || A.call(l), l = null);
  }, O = (A, X) => {
    m();
    const $ = A, P = $.ownerDocument, j = P.defaultView, W = s.controller ?? Yo({
      ...s,
      doc: P
    });
    s.controller || (l = W);
    const q = P.createElement("div");
    q.style.display = "flex", q.style.flexDirection = "column", q.style.gap = "8px", q.style.width = "100%", q.style.boxSizing = "border-box", q.style.padding = "8px", q.style.background = "var(--mvu-surface, #12101a)", q.style.border = "1px solid var(--mvu-border, #3c3454)", q.style.borderRadius = "8px", q.style.color = "var(--mvu-txt, #f4f1ea)", q.style.fontFamily = '"JetBrains Mono", "PingFang SC", monospace', q.style.fontSize = "12px";
    const B = P.createElement("div");
    B.style.display = "flex", B.style.alignItems = "center", B.style.justifyContent = "space-between", B.style.gap = "8px";
    const J = P.createElement("span");
    J.style.fontWeight = "700", J.style.fontSize = "12px", J.textContent = s.title ?? "HD-2D 像素剧场";
    const t = P.createElement("div");
    t.style.display = "flex", t.style.alignItems = "center", t.style.gap = "6px";
    const Q = (_) => {
      const b = P.createElement("button");
      return b.type = "button", b.textContent = _, b.style.padding = "3px 8px", b.style.fontSize = "11px", b.style.borderRadius = "4px", b.style.border = "1px solid var(--mvu-border, #4a4068)", b.style.background = "var(--mvu-bg, #1c1829)", b.style.color = "var(--mvu-txt, #f4f1ea)", b.style.cursor = "pointer", b;
    }, F = Q("暂停"), V = Q("重播"), p = Q("下一幕");
    t.appendChild(F), t.appendChild(V), t.appendChild(p), B.appendChild(J), B.appendChild(t);
    const c = P.createElement("canvas");
    c.width = 480, c.height = 240, c.style.width = "100%", c.style.height = "180px", c.style.display = "block", c.style.borderRadius = "6px", c.style.background = "#0b0912", c.style.imageRendering = "pixelated", q.appendChild(B), q.appendChild(c), $.replaceChildren(q);
    let i = W.suite.kernel.prefs.theaterAutoPlay, e = 0, f = 0, o = 0;
    const n = () => {
      const _ = X.getPluginState();
      je(_) && typeof _.rawTheaterText == "string" && W.enqueueFromText(_.rawTheaterText);
      const b = W.getActiveScene();
      b && (J.textContent = `${b.kind.toUpperCase()} · ${b.title}`);
    }, G = () => {
      const _ = W.getActiveScene();
      _ && (J.textContent = `${_.kind.toUpperCase()} · ${_.title}`, W.renderActiveToCanvas(c, e));
    }, k = (_) => {
      if (!i) return;
      f === 0 && (f = _);
      const b = Math.min(100, Math.max(0, _ - f));
      f = _, e += b;
      const K = W.getActiveScene();
      if (K) {
        if (e > K.durationMs) {
          e = K.durationMs, G(), i = !1, F.textContent = "播放";
          return;
        }
        G();
      }
      j && typeof j.requestAnimationFrame == "function" && (o = j.requestAnimationFrame(k));
    }, y = () => {
      i && j && typeof j.requestAnimationFrame == "function" && (f = 0, o = j.requestAnimationFrame(k));
    }, L = () => {
      if (i = !i, F.textContent = i ? "暂停" : "播放", i) {
        const _ = W.getActiveScene();
        _ && e >= _.durationMs && (e = 0), y();
      } else o && j && typeof j.cancelAnimationFrame == "function" && (j.cancelAnimationFrame(o), o = 0);
    }, R = () => {
      e = 0, i = !0, F.textContent = "暂停", G(), y();
    }, a = () => {
      W.nextScene(), e = 0, G();
    };
    F.addEventListener("click", L), V.addEventListener("click", R), p.addEventListener("click", a);
    const S = X.subscribe(() => {
      n(), e = 0, G();
    }), d = W.subscribe(() => {
      e = 0, G();
    });
    n(), G(), y();
    const r = () => {
      o && j && typeof j.cancelAnimationFrame == "function" && (j.cancelAnimationFrame(o), o = 0), F.removeEventListener("click", L), V.removeEventListener("click", R), p.removeEventListener("click", a), S(), d(), W.suite.kernel.releaseCanvas(c), $.replaceChildren();
    };
    return h = r, r;
  };
  return {
    id: s.viewId ?? Po,
    pluginId: s.pluginId ?? Bo,
    slot: "stage",
    title: s.title ?? "HD-2D 像素剧场",
    socketVersion: Zl,
    mount: O,
    unmount: m
  };
}
export {
  gl as CHARACTER_PARSER_VER,
  ho as CHARACTER_RENDERER_VER,
  wo as CHECK_MODULE_VER,
  di as COMBAT_BIOME_KEYS,
  Zt as COMBAT_CADENCE_PROFILES,
  ot as COMBAT_LABELS,
  Bo as HD2D_STAGE_PLUGIN_ID,
  Io as HD2D_STAGE_RENDERER_ID,
  Po as HD2D_STAGE_VIEW_ID,
  hn as LEGACY_STAT_PROJECTION_ADAPTER_ID,
  ko as LOOT_MODULE_VER,
  mo as NONCOMBAT_PARSER_VER,
  Ao as VIGNETTE_MODULE_VER,
  So as classifyCheckCategory,
  ro as computeCharacterDiff,
  Kl as createCharacterParser,
  ti as createCharacterRenderer,
  Eo as createCheckRenderer,
  zn as createCombatParser,
  no as createCombatRendererModule,
  Bn as createCombatVfxExt,
  Wo as createHd2dStageCustomView,
  Yo as createHd2dStageRenderer,
  Go as createHd2dTheaterSuite,
  ll as createLegacyStatProjectionAdapter,
  To as createLootRenderer,
  ei as createNoncombatActorHelper,
  li as createNoncombatParser,
  Ln as createStageCanvasKernel,
  Oo as createVignetteRenderer,
  ui as decodeSpriteDna,
  No as detectHd2dTheaterTags,
  yo as detectSettlement,
  Fo as detectVignetteDiff,
  bl as extractTraits,
  co as normalizeCharacterScene,
  go as normalizeCheckScene,
  Ro as normalizeLootScene,
  Mo as normalizeTurnDelta,
  po as normalizeVignetteScene,
  _i as parsePanelMetrics,
  Vo as renderCompiledSceneToCanvas,
  El as resolveActiveScopeId,
  fo as resolveBankEntry
};
