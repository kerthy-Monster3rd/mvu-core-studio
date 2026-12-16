import { i as je, m as mi, P as Ii, a as Bl, W as Bi, B as jt, e as Ci, c as Bt, h as ft, b as el, d as yi, f as Nl, r as Gl, g as ct, l as tl, j as ai, k as Ni, n as si, o as Hl, p as $l, q as Vl, s as Yl, t as jl, u as Xl, v as Fl, w as Wl, x as Mi, y as zl, C as Ut, z as Gi, A as Ul, D as ql } from "./subapiPainter-CQxM4geq.js";
import { C as Jl, S as Ql } from "./index-D78tCVRP.js";
function ue(s, l = 0) {
  const u = Number(s);
  return Number.isFinite(u) ? Math.round(u) : l;
}
function It(s) {
  if (s == null || s === "") return null;
  const l = Number(s);
  return Number.isFinite(l) ? Math.round(l) : null;
}
function dt(s) {
  return String(s ?? "").replace(/【[^】]*】/g, "").replace(/[（(][^）)]*[）)]/g, "").trim();
}
const Zl = Object.freeze([
  { tier: 4, label: "传说", re: /传说|至臻|绝世|神话|LEGENDARY/i },
  { tier: 3, label: "史诗", re: /史诗|特装|军规|圣遗|EPIC/i },
  { tier: 2, label: "稀有", re: /稀有|唯一|特制|定制|军用|精铸|RARE|UNIQUE/i },
  { tier: 1, label: "精良", re: /精良|优秀|强化|改良|战术|UNCOMMON|FINE/i },
  { tier: 0, label: "普通", re: /普通|制式|破损|劣质|COMMON/i }
]);
function Si(s) {
  const l = String(s ?? "");
  for (const u of Zl)
    if (u.re.test(l)) return { tier: u.tier, label: u.label };
  return { tier: 0, label: "普通" };
}
function xl(s) {
  const l = String(s ?? "");
  return /[重巨阔大]|双手|重型|巨型/.test(l) ? "heavy" : /[轻短细匕]|双持|速|疾|迅/.test(l) ? "light" : "std";
}
const vl = Object.freeze({
  form: ["斩击", "穿刺", "钝击", "射击", "弹幕", "护盾", "治疗", "召唤", "控制", "异变"],
  elem: ["无", "火", "冰", "雷", "毒", "光", "暗", "精神"],
  mech: ["单体", "AOE", "连击", "DOT", "穿盾真伤"]
}), Cl = {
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
}, en = {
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
}, tn = {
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
  let u = null, y = null, A = null;
  const T = [], X = /[[【]([^\]】]{1,36})[\]】]/g;
  let G;
  for (; (G = X.exec(l)) !== null; ) {
    const B = (G[1] ?? "").trim();
    if (!B) continue;
    const j = B.split(/[/|,，、\s+]+/).map((J) => J.trim()).filter(Boolean);
    let F = !1;
    for (const J of j) {
      const I = Cl[J], Z = en[J], t = tn[J];
      !u && I ? (u = I, F = !0) : !y && Z ? (y = Z, F = !0) : !A && t && (A = t, F = !0);
    }
    F && T.push(`[${B}]`);
  }
  return { form: u, elem: y, mech: A, explicit: !!(u || y || A), rawTag: T.join(" ") };
}
function Qt(s, l) {
  const u = String(s ?? "").trim(), y = String(l ?? "").trim(), A = `${u} ${y}`, T = /免掷骰|自动生效|自动命中|必中|持续结算|部署生效|DOT|触发/.test(A) && !/\d*d\d+|成功/i.test(u);
  let X = "d20", G = 20, B = null, j = !1, F = !1, J = null, I = "NONE", Z = null, t = null;
  const q = u.match(/d100\s*[（(]\s*(\d+)\s*[）)]/i), z = u.match(/2d6\s*[（(]\s*(\d+)\s*[,，+]\s*(\d+)\s*[）)]/i), $ = u.match(/(\d+)\s*成功\s*(?:vs\s*(\d+))?/i), p = u.match(/(\d*)d(\d+)\s*[（(]\s*(\d+)\s*[）)]/i);
  if (q) {
    X = "d100", G = 100, B = It(q[1]), J = B;
    const o = u.match(/(?:<=|≤|vs)\s*(\d+)/i);
    o && (I = "SKILL", Z = It(o[1]), Z !== null && B !== null && (t = Z - B)), j = B !== null && B <= 5 || /大成功|极难|暴击/i.test(A), F = B !== null && B >= 96 || /大失败|失手/i.test(A);
  } else if (z) {
    X = "2d6", G = 6, B = ue(z[1], 0) + ue(z[2], 0);
    const o = u.match(/=\s*(-?\d+)/);
    J = o ? ue(o[1], B) : B, I = "PBTA", Z = 7, t = J - 7, j = J >= 10 || /完全成功|大成功|暴击/i.test(A), F = J <= 6 || /失手|大失败/i.test(A);
  } else if ($)
    X = "pool", G = 10, J = ue($[1], 0), $[2] && (I = "CONTEST", Z = ue($[2], 0), t = J - Z), j = t !== null && t >= 3 || /大成功|暴击/i.test(A), F = J === 0 && /大失败|失手/i.test(A);
  else {
    p && (G = ue(p[2], 20), B = It(p[3])), j = G === 20 && B === 20 || /自然\s*20|大成功|暴击|NAT\s*20/i.test(A), F = G === 20 && B === 1 || /自然\s*1|大失败|失手|NAT\s*1|FUMBLE/i.test(A);
    const o = u.match(/=\s*(-?\d+)/);
    J = o ? It(o[1]) : null;
    const n = u.match(/vs\s*(?:护甲(?:等级)?|AC)\s*[:：]?\s*(\d+)/i), V = u.match(/vs\s*(?:异常\s*)?DC\s*[:：]?\s*(\d+)/i), D = u.match(/vs\s*(?:对抗|敌方|目标)?\s*(\d+)/i);
    n ? (I = "AC", Z = It(n[1])) : V ? (I = "DC", Z = It(V[1])) : D && (I = "CONTEST", Z = It(D[1])), J !== null && Z !== null && (t = J - Z);
  }
  let c = "hit";
  T ? c = "auto" : F ? c = "fumble" : j ? c = "crit" : /闪避|未命中|落空|失败|格挡|抵挡|弹开|招架|偏斜|免疫|MISS|DODGE|BLOCK/i.test(y) ? c = "miss" : /命中|成功|生效|击中|击破|击杀|部署|恢复|施加|触发|弹反|HIT/i.test(y) ? c = "hit" : t !== null && (c = t >= 0 ? "hit" : "miss");
  const i = A.match(/(?:\+\s*优(?:势)?\s*(\d+)|优(?:势)?\s*\+\s*(\d+))/), e = A.match(/(?:-\s*劣(?:势)?\s*(\d+)|劣(?:势)?\s*-\s*(\d+))/), f = i ? Math.max(1, ue(i[1] || i[2], 1)) : e ? -Math.max(1, ue(e[1] || e[2], 1)) : /优势|双骰取高|\bADV\b/i.test(A) ? 1 : /劣势|双骰取低|\bDIS\b/i.test(A) ? -1 : 0;
  return {
    raw: u,
    system: X,
    isAuto: T,
    dieSides: G,
    naturalRoll: B,
    isNat20: j,
    isNat1: F,
    advantageDelta: f,
    total: J,
    rollTotal: J,
    vsType: I,
    targetVal: Z,
    margin: t,
    outcome: c
  };
}
function ci(s) {
  const l = String(s ?? "").trim(), u = /^\s*\+/.test(l), y = /敌自伤|反伤|自伤/.test(l), A = [...l.matchAll(/([+-])?\s*(\d+)\s*([一-龥A-Za-z]{0,4})/g)];
  if (!A.length) return { total: 0, isPlusSign: u, isSelfReflect: y, parts: [] };
  let T = 0;
  const X = [];
  for (const G of A) {
    const B = ue(G[2], 0);
    B > 0 && (T += B, X.push({ val: B, tag: (G[3] || "").trim() }));
  }
  return { total: T, isPlusSign: u, isSelfReflect: y, parts: X };
}
function Yt(s) {
  const l = {
    shieldPoints: 0,
    vehiclePoints: 0,
    acBonus: 0,
    dcBonus: 0,
    debuffs: []
  };
  if (!je(s)) return l;
  for (const [u, y] of Object.entries(s)) {
    if (y == null || y === "") continue;
    const A = String(y).trim(), T = `${u} ${A}`;
    if (/[（(]\s*护盾\s*[）)]/.test(T)) {
      const B = A.match(/(\d+)/);
      B && (l.shieldPoints += ue(B[1], 0));
    }
    if (/[（(]\s*载具\s*[）)]/.test(T)) {
      const B = A.match(/(\d+)/);
      B && (l.vehiclePoints += ue(B[1], 0));
    }
    const X = A.match(/AC\s*([+-]\s*\d+)/i);
    X != null && X[1] && (l.acBonus += ue(X[1].replace(/\s+/g, ""), 0));
    const G = A.match(/DC\s*([+-]\s*\d+)/i);
    if (G != null && G[1] && (l.dcBonus += ue(G[1].replace(/\s+/g, ""), 0)), /[（(]\s*负面\s*[）)]/.test(T)) {
      const B = A.match(/(-?\d+)\s*(?:HP|生命)\s*\/\s*(?:轮|回合)/i);
      l.debuffs.push({ name: u, dotPerTurn: B ? Math.abs(ue(B[1], 0)) : 0 });
    }
  }
  return l;
}
function ln(s) {
  const l = String(s ?? "").trim();
  if (!l) return { swarmState: "none", tags: [] };
  let u = "none";
  /围攻|列阵|齐射阵/.test(l) ? u = "siege" : /崩溃|溃散|溃退/.test(l) && (u = "collapsed");
  const A = l.split(/[·•,，、;；]+/).map((T) => T.trim()).filter(Boolean).map((T) => {
    const X = T.match(/(-?\d+)\s*(?:HP|生命)?\s*\/\s*(?:轮|回合)/i);
    let G = "stance";
    X || /灼烧|燃烧|流血|中毒|剧毒|酸蚀|腐蚀|侵蚀/.test(T) ? G = "dot" : /眩晕|麻痹|冻结|定身|束缚|倒地|濒死|昏迷|恐惧|混乱|缴械/.test(T) ? G = "cc" : /围攻|列阵|强化|狂暴|充能|隐身|蓄力|护盾|援护|铁壁|专注|增益/.test(T) ? G = "buff" : /崩溃|溃散|虚弱|破甲|易伤|减速|重伤/.test(T) && (G = "debuff");
    const B = /毒|酸/.test(T) ? "毒" : /冰|冻/.test(T) ? "冰" : /雷|电/.test(T) ? "雷" : /暗|诅咒|恐/.test(T) ? "暗" : /火|灼|燃/.test(T) ? "火" : "无", j = B === "毒" ? "GREEN" : B === "冰" || B === "雷" ? "CYAN" : B === "暗" ? "VIOLET" : "RED";
    return { raw: T, kind: G, dotDmg: X ? Math.abs(ue(X[1], 0)) : 0, element: B, toneKey: j };
  });
  return { swarmState: u, tags: A };
}
function Ct(s, l = !1) {
  const u = String(s ?? "");
  return /史莱姆|软泥|黏液|胶质/.test(u) ? "slime" : /幽灵|亡灵|怨灵|死灵|巫妖|幽影|恶魔/.test(u) ? "spirit" : l || /装甲车|载具|炮台|魔像|构造|蒸汽|发条|齿轮|机关/.test(u) ? "mech" : /首领|BOSS|头目|统帅|巨龙|巨兽|霸主|魔王|领主/i.test(u) ? "boss" : /狼|虎|熊|犬|狮|虫|蛛|蛇|野兽|猎犬|鹰|禽|兽|哥布林|兽人/.test(u) ? "beast" : /重甲|板甲|铠甲|骑士|圣骑|铁壁|防爆|铁卫|重装|盾卫/.test(u) ? "armored" : /法|术|牧|祭司|巫|学者|弓手|游侠|斥候|刺客/.test(u) ? "agile" : "human";
}
function gi(s, l, u, y) {
  const A = y ?? {}, T = `${s || ""} ${l || ""}`.trim(), X = typeof A.indoor == "boolean" ? A.indoor : /(?:Site|Area|Sector|Zone|Lab|Wing|Facility)[-\s]?\w+|地牢|密室|大厅|酒馆|矿洞|教堂|营帐|室内|洞窟|遗迹深处|宫殿|长廊|房间|仓库|地下|塔内|堡内|收容|实验室|机房/i.test(
    T
  );
  let G = A.atmo || "";
  !G && u && (/夜|亥|子|丑|深夜|午夜|凌晨/i.test(u) ? G = "night" : /黄昏|傍晚|暮|夕阳|酉/i.test(u) ? G = "dusk" : /白昼|正午|清晨|上午|午后|巳|午/i.test(u) && (G = "day"));
  const B = A.propStyle === "ruin" ? "ruins" : A.propStyle === "metro" ? "town" : A.propStyle || "";
  let j = B;
  !j && T && (/堡|城墙|王座|要塞|圣殿|教堂|宫殿|地牢|黑曜|塔/.test(T) ? j = "castle" : /林|森|树|荒野|丛林|沼泽|哨卡|营地/.test(T) ? j = "forest" : /山|雪|峰|峡谷|岩|崖|矿洞|洞窟|石阶|冰/.test(T) ? j = "mountain" : /(?:Site|Area|Sector|Lab|Wing|Facility)|镇|街|巷|酒馆|市集|关卡|广场|码|桥|村|城|收容/i.test(
    T
  ) ? j = "town" : /遗迹|废墟|祭坛|古墓|神庙|残垣|石碑/.test(T) && (j = "ruins"));
  const F = A.weather === "glitch" ? "dust" : A.weather || "";
  return {
    indoor: X,
    atmo: G || "auto",
    biome: j || "auto",
    weather: F || "auto",
    propStyle: B
  };
}
function nn(s) {
  const l = String(s ?? "").trim();
  if (!l) return { time: "", loc: "", weatherHint: "", raw: "" };
  const u = l.split(/[|｜]/).map((y) => y.trim()).filter(Boolean);
  return { time: u[0] || "", loc: u[1] || "", weatherHint: u[2] || "", raw: l };
}
const on = /\s*[（(]\s*(?:友方|敌方|我方|中立|同伴|队友|主角方|敌军|敌人|怪物|首领|npc|ally|allies|foe|enemy|neutral|companion|player|boss)\s*[）)]\s*$/i;
function ei(s) {
  return String(s ?? "").replace(on, "").trim();
}
function an(s, l = "canonical") {
  const u = String(s ?? "").trim().toLowerCase();
  let y = "arcane";
  return u === "scifi" || u === "sci-fi" || u === "cyber" ? y = "scifi" : u === "realistic" || u === "grounded" || u === "low_magic" ? y = "grounded" : u === "mythic" || u === "legendary" ? y = "mythic" : (u === "fantasy" || u === "arcane" || u === "magic") && (y = "arcane"), l === "pack" ? y === "grounded" || y === "scifi" ? "realistic" : "fantasy" : l === "character" ? y === "grounded" || y === "scifi" ? "grounded" : "arcane" : y;
}
function Ri(s, l) {
  const u = je(s) ? s : {}, y = (l == null ? void 0 : l.meta) ?? {}, A = String(u.target || y.name || "未知角色").trim(), T = String(u.coreName || A.split(/[·•(（]/)[0] || A), X = ei(T) || A, G = String(u.camp || y.camp || "").trim(), B = String(u.role || y.role || "").trim(), j = String(u.panel || "").trim(), F = Array.isArray(u.keywords) ? u.keywords.map((q) => String(q ?? "").trim()).filter(Boolean) : [], J = [];
  if (Array.isArray(u.details)) {
    for (const q of u.details)
      if (je(q)) {
        const z = String(q.k ?? "").trim(), $ = String(q.v ?? "").trim();
        z && J.push({ k: z, v: $ });
      }
  }
  const I = !!(y.isEnemy || /敌|反派|首领|魔王|仇敌|威胁/.test(`${G} ${B}`)), Z = `${A} ${G} ${B} ${j} ${F.join(" ")} ${J.map((q) => q.v).join(" ")}`;
  let t = "heroic";
  return /首领|BOSS|魔王|领主|霸主|统帅/i.test(Z) ? t = "boss" : /暗影|刺客|盗贼|黑市|谍报|潜行|幽影/.test(Z) ? t = "shadow" : /赛博|义体|机甲|收容|Site-|科技|黑客/i.test(Z) ? t = "cyber" : /诡秘|邪神|巫妖|亡灵|诅咒|秘教|深渊|占卜/.test(Z) ? t = "occult" : /侦探|警长|佣兵|酒馆|荒野|灰衣|冷峻/.test(Z) && (t = "noir"), { target: A, coreName: X, camp: G, role: B, panel: j, keywords: F, details: J, isEnemy: I, variant: t };
}
const sn = /\([^)]*[+*][^)]*\)[+*?{]|[+*]{2,}|(?:\.\*){3,}|\{\s*\d{3,}/;
function rn(s) {
  const l = String(s ?? "").trim().slice(0, 160);
  if (!l) return /(?!)/;
  if (!sn.test(l))
    try {
      return new RegExp(l, "i");
    } catch {
    }
  const u = l.split("|").map((y) => y.trim()).filter(Boolean).slice(0, 24).map((y) => y.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return u.length ? new RegExp(u.join("|"), "i") : /(?!)/;
}
const cn = "legacy-stat-zh";
function Hi(s) {
  return Math.max(0, Math.min(100, Math.round(s)));
}
function fn(s, l) {
  if (l == null) return null;
  const u = String(l), y = u.split(/[|｜]/).map((Z) => Z.trim()).filter(Boolean), A = /敌方|敌对/.test(u) ? "enemy" : /友方|盟友|同伴/.test(u) ? "ally" : "neutral", T = y[0] || "", X = y.find((Z) => /HP|AC|DC/i.test(Z)) || "", G = X.match(/(?:MaxHP|HP|生命值?)\s*[:：=]?\s*(\d+)/i), B = X.match(/(?:AC|护甲|防御)\s*[:：=]?\s*(\d+)/i), j = X.match(/(?:DC|难度|威压)\s*[:：=]?\s*(\d+)/i), F = G ? ue(G[1], 0) : void 0, J = [];
  B && J.push({ id: "ac", label: "AC", value: ue(B[1], 0) }), j && J.push({ id: "dc", label: "DC", value: ue(j[1], 0) });
  const I = y.slice(1, 4);
  return {
    id: s,
    name: s,
    side: A,
    ...T ? { roleTitle: T } : {},
    ...F !== void 0 ? { hp: F } : {},
    ...J.length > 0 ? { metrics: J } : {},
    ...I.length > 0 ? { statuses: I } : {}
  };
}
function Nt() {
  return {
    adapterId: cn,
    projectEnvironment: (y) => {
      const A = je(y.环境) ? y.环境 : {}, T = String(A.地点 ?? "").trim(), X = String(A.地点简记 || A.场景简记 || "").trim(), G = String(A.时间 ?? "").trim(), B = String(A.当前目标 ?? "").trim(), j = String(A.天气 ?? "").trim();
      return {
        location: T,
        ...X ? { locationSummary: X } : {},
        ...G ? { time: G } : {},
        ...B ? { currentGoal: B } : {},
        ...j ? { weather: j } : {}
      };
    },
    projectActors: (y) => {
      const A = [];
      if (je(y.主角)) {
        const T = y.主角, X = String(T.姓名 || T.名称 || "").trim(), G = String(T.职业与等级 || T.职业 || "").trim(), B = String(T.当前武器 ?? "").trim(), j = String(T.当前防具 ?? "").trim(), F = typeof T.生命值 == "number" ? ue(T.生命值, 0) : void 0, J = typeof T.最大生命值 == "number" ? ue(T.最大生命值, 0) : void 0, I = Yt(y.状态Buff);
        (X || G || B || j || F !== void 0) && A.push({
          id: "hero",
          name: X,
          side: "ally",
          isHero: !0,
          ...G ? { roleTitle: G } : {},
          ...B ? { weaponText: B } : {},
          ...j ? { armorText: j } : {},
          ...F !== void 0 ? { hp: F } : {},
          ...J !== void 0 ? { maxHp: J } : {},
          ...I.debuffs.length > 0 ? { debuffs: I.debuffs.map((Z) => Z.name) } : {}
        });
      }
      if (je(y.角色))
        for (const [T, X] of Object.entries(y.角色)) {
          const G = fn(T, X);
          G && A.push(G);
        }
      return A;
    },
    detectVignetteSignal: (y, A, T) => {
      if (T != null && T.isBaselineLost || !je(y) || !je(A))
        return null;
      const X = je(y.主角) ? y.主角 : {}, G = je(A.主角) ? A.主角 : {};
      for (const [c, i] of Object.entries(X)) {
        if (!/底线/.test(c)) continue;
        const e = String(i ?? "").match(/(-?\d+)\s*\/\s*(\d+)/), f = String(G[c] ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
        if (!e) continue;
        const o = ue(e[1], 0), n = Math.max(1, ue(e[2], 1)), V = f ? ue(f[1], o) : n;
        if (o / n <= 0.3 && V / n > 0.3) {
          const D = c.replace(/[（(]底线[）)]/g, "").trim() || c;
          return {
            kind: "crisis",
            title: D,
            metricLabel: D,
            current: o,
            max: n,
            previous: V,
            pct: Hi(o / n * 100)
          };
        }
      }
      if (typeof X.生命值 == "number" && typeof G.生命值 == "number") {
        const c = Math.max(1, ue(X.最大生命值, 20)), i = ue(X.生命值, c), e = ue(G.生命值, i);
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
      if (T != null && T.hasMainTheater) return null;
      const B = typeof X.生命值 == "number" && typeof G.生命值 == "number" ? Math.max(0, ue(X.生命值) - ue(G.生命值)) : 0, j = typeof X.魔力值 == "number" && typeof G.魔力值 == "number" ? Math.max(0, ue(X.魔力值) - ue(G.魔力值)) : 0, F = Yt(A.状态Buff).debuffs.length, J = Yt(y.状态Buff).debuffs.length, I = Math.max(0, F - J);
      if (B >= 4 || j >= 4 || I > 0) {
        const c = je(y.角色) ? Object.keys(y.角色).slice(0, 3) : [];
        return {
          kind: "rest",
          title: "",
          hpRecovered: B,
          mpRecovered: j,
          clearedDebuffs: I,
          allies: c
        };
      }
      const Z = je(y.任务) ? y.任务 : {}, t = je(A.任务) ? A.任务 : {};
      for (const [c, i] of Object.entries(Z)) {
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
      const q = je(y.环境) ? y.环境 : {}, z = je(A.环境) ? A.环境 : {}, $ = String(q.地点 ?? "").trim(), p = String(z.地点 ?? "").trim();
      if ($ && p && $ !== p) {
        const c = String(q.地点简记 || q.场景简记 || "").trim();
        return {
          kind: "location",
          title: $,
          currentLocation: $,
          previousLocation: p,
          ...c ? { locationSummary: c } : {}
        };
      }
      return null;
    }
  };
}
function Rt(s, l, u, y, A, T, X) {
  if (y < 2 || A < 2 || X <= 0) return;
  const G = [
    [1, X * 0.28],
    [0.72, X * 0.48],
    [0.44, X * 0.78]
  ];
  s.save();
  for (const [B, j] of G) {
    const F = Math.max(2, Math.round(y * B)), J = Math.max(1, Math.round(A * B));
    s.fillStyle = ft(T, j);
    for (let I = -J; I <= J; I++) {
      const Z = I / Math.max(1, J), t = Math.round(F * Math.sqrt(Math.max(0, 1 - Z * Z)));
      t > 0 && s.fillRect(Math.round(l) - t, Math.round(u) + I, t * 2, 1);
    }
  }
  s.restore();
}
function bi(s, l, u, y, A, T, X = 1) {
  let G = Math.round(l), B = Math.round(u);
  const j = Math.round(y), F = Math.round(A), J = Math.abs(j - G), I = Math.abs(F - B), Z = G < j ? 1 : -1, t = B < F ? 1 : -1;
  let q = J - I;
  for (s.fillStyle = T; s.fillRect(G, B, X, X), !(G === j && B === F); ) {
    const z = 2 * q;
    z > -I && (q -= I, G += Z), z < J && (q += J, B += t);
  }
}
function hn(s, l, u, y, A, T, X = 1) {
  let G = Math.round(l), B = Math.round(u);
  const j = Math.round(y), F = Math.round(A), J = Math.abs(j - G), I = Math.abs(F - B), Z = G < j ? 1 : -1, t = B < F ? 1 : -1, q = Math.floor(X / 2);
  let z = J - I;
  for (s.fillStyle = T; s.fillRect(G - q, B - q, X, X), !(G === j && B === F); ) {
    const $ = 2 * z;
    $ > -I && (z -= I, G += Z), $ < J && (z += J, B += t);
  }
}
function dn(s, l, u, y, A, T, X, G, B, j = 1) {
  const F = yi(G);
  let J = l, I = u;
  const Z = y - l, t = A - u, q = Math.hypot(Z, t) || 1, z = -t / q, $ = Z / q;
  for (let p = 1; p <= T; p++) {
    const c = p / T, i = p === T ? 0 : (F() - 0.5) * 2 * X, e = Math.round(l + Z * c + z * i), f = Math.round(u + t * c + $ * i);
    bi(s, J, I, e, f, B, j), J = e, I = f;
  }
}
function un(s, l, u, y, A, T = null) {
  const X = Math.round(l), G = Math.round(u), B = Math.max(1, Math.round(y));
  T && (s.fillStyle = T, s.fillRect(X - B - 1, G - 1, B * 2 + 3, 3), s.fillRect(X - 1, G - B - 1, 3, B * 2 + 3)), s.fillStyle = A, s.fillRect(X - B, G, B * 2 + 1, 1), s.fillRect(X, G - B, 1, B * 2 + 1), B >= 3 && s.fillRect(X - 1, G - 1, 3, 3);
}
function mn(s, l, u, y, A, T, X, G = null) {
  const B = Math.round(l), j = Math.round(u), F = Math.max(1, Math.round(y));
  for (let J = -F; J <= F; J++) {
    const I = F - Math.abs(J);
    s.fillStyle = A.K0, s.fillRect(B - I - 1, j + J, I * 2 + 3, 1), s.fillStyle = G && Math.abs(J) < F * 0.5 ? G : J <= 0 ? T : X || T, s.fillRect(B - I, j + J, I * 2 + 1, 1);
  }
}
function yn(s, l, u, y, A, T, X) {
  const G = Math.max(2, Math.round(y)), B = G * G, j = Math.round(l), F = Math.round(u), J = Bt(Math.round(A * 15), 0, 15);
  if (J <= 1) return;
  const I = J * 0.45;
  for (let Z = -G; Z <= G; Z++) {
    const t = F + Z, q = Z * Z, z = jt[(t % 4 + 4) % 4];
    if (!z) continue;
    let $ = null, p = 0, c = 0;
    const i = () => {
      $ && c > 0 && (s.fillStyle = $, s.fillRect(p, t, c, 1)), $ = null, c = 0;
    };
    for (let e = -G; e <= G; e++) {
      let f = null;
      if (e * e + q <= B) {
        const o = z[((j + e) % 4 + 4) % 4] ?? 16;
        o < J && (f = Z < 0 && o < I ? T : X);
      }
      f === $ ? f && c++ : (i(), f && ($ = f, p = j + e, c = 1));
    }
    i();
  }
}
function Mn(s, l, u, y, A, T, X, G) {
  if (T <= 0 || T >= 1) return;
  const B = el(T), j = 1 - T, F = Math.max(4, Math.round(y * (0.25 + 0.75 * B))), J = Math.max(2, Math.round(A * (0.25 + 0.75 * B))), I = Math.round(l), Z = Math.round(u), t = Math.max(20, Math.round((F + J) * 2.2)), q = Math.round(j * 16);
  for (let z = 0; z < t; z++) {
    const $ = z / t * Math.PI * 2, p = Math.round(I + Math.cos($) * F), c = Math.round(Z + Math.sin($) * J), i = jt[(c % 4 + 4) % 4];
    if (i && (i[(p % 4 + 4) % 4] ?? 0) >= q) continue;
    const e = Math.sin($) > 0;
    s.fillStyle = X.K0, s.fillRect(p, c + 1, 2, 1), s.fillStyle = e && T < 0.55 ? X.K3 : e ? G.hi : G.mid, s.fillRect(p, c, e ? 2 : 1, 1);
  }
}
function Sn(s, l, u, y, A, T, X = 1) {
  const G = Bi[l] || Bi.relic;
  if (!G) return;
  const B = {
    K: A.K0,
    W: A.K3,
    G: A.K2,
    A: T.mid,
    H: T.hi
  }, j = Math.max(1, Math.round(X)), F = Math.round(u), J = Math.round(y);
  for (let I = 0; I < G.length; I++) {
    const Z = G[I];
    if (Z)
      for (let t = 0; t < Z.length; t++) {
        const q = Z[t], z = q ? B[q] : void 0;
        z && (s.fillStyle = z, s.fillRect(F + t * j, J + I * j, j, j));
      }
  }
}
function gn(s, l, u, y, A, T, X = "center", G = '800 10px "JetBrains Mono","PingFang SC",monospace', B = 2.6, j = null) {
  l && (s.save(), s.font = G, s.textAlign = X, s.textBaseline = "middle", s.lineJoin = "round", s.strokeStyle = T, s.lineWidth = B, j ? (s.strokeText(l, u, y, j), s.fillStyle = A, s.fillText(l, u, y, j)) : (s.strokeText(l, u, y), s.fillStyle = A, s.fillText(l, u, y)), s.restore());
}
function Rn(s, l, u, y = null, A = null) {
  if (!l) return;
  s.save(), s.font = '800 8.5px "JetBrains Mono",monospace';
  let T = String(l);
  const X = typeof A == "number" && Number.isFinite(A) && A >= 24, G = X ? Math.max(12, Math.floor(A - 8)) : null;
  let B = Math.ceil(s.measureText(T).width);
  if (G !== null && B > G) {
    let F = 1, J = T.length;
    for (; F < J; ) {
      const I = F + J + 1 >> 1;
      s.measureText(`${T.slice(0, I)}…`).width <= G ? F = I : J = I - 1;
    }
    T = `${T.slice(0, Math.max(1, F))}…`, B = Math.min(G, Math.ceil(s.measureText(T).width));
  }
  const j = X && A !== null ? Math.min(Math.floor(A), B + 8) : B + 8;
  s.fillStyle = u.K0, s.fillRect(4, 4, j, 12), s.strokeStyle = y ? y.mid : u.K2, s.lineWidth = 1, s.strokeRect(4.5, 4.5, j - 1, 11), s.fillStyle = y ? y.hi : u.K3, s.textAlign = "left", s.textBaseline = "middle", G !== null ? s.fillText(T, 8, 10.5, G) : s.fillText(T, 8, 10.5), s.restore();
}
function bn(s, l, u, y, A, T, X) {
  const G = Bl[l];
  if (!G) return;
  const B = Math.round(u), j = Math.round(y);
  for (let F = 0; F < 5; F++) {
    const J = G[F];
    if (J)
      for (let I = 0; I < 5; I++)
        J[I] === "1" && (s.fillStyle = X, s.fillRect(B + I - 1, j + F, 3, 1), s.fillRect(B + I, j + F - 1, 1, 3));
  }
  for (let F = 0; F < 5; F++) {
    const J = G[F];
    if (J)
      for (let I = 0; I < 5; I++)
        J[I] === "1" && (s.fillStyle = F <= 1 ? A : T, s.fillRect(B + I, j + F, 1, 1));
  }
}
function pi(s, l, u, y, A, T, X, G = 1, B = "center") {
  var q, z;
  const j = String(l || "").toUpperCase(), F = Math.max(1, Math.round(G)), J = mi(j, F), I = Math.round(B === "left" ? u : B === "right" ? u - J : u - J / 2), Z = Math.round(y - 5 * F / 2);
  s.fillStyle = X;
  let t = I;
  for (let $ = 0; $ < j.length; $++) {
    const p = j[$] ?? "", c = Ii[p];
    if (!c) {
      t += 4 * F;
      continue;
    }
    for (let i = 0; i < 5; i++) {
      const e = c[i];
      if (e) {
        for (let f = 0; f < e.length; f++)
          if (e[f] === "1") {
            const o = t + f * F, n = Z + i * F;
            s.fillRect(o - 1, n, F + 2, F), s.fillRect(o, n - 1, F, F + 2), s.fillRect(o + 1, n + 1, F, F);
          }
      }
    }
    t += ((((q = c[0]) == null ? void 0 : q.length) ?? 3) + 1) * F;
  }
  t = I;
  for (let $ = 0; $ < j.length; $++) {
    const p = j[$] ?? "", c = Ii[p];
    if (!c) {
      t += 4 * F;
      continue;
    }
    for (let i = 0; i < 5; i++) {
      const e = c[i];
      if (e)
        for (let f = 0; f < e.length; f++)
          e[f] === "1" && (s.fillStyle = i <= 1 ? A : T, s.fillRect(t + f * F, Z + i * F, F, F));
    }
    t += ((((z = c[0]) == null ? void 0 : z.length) ?? 3) + 1) * F;
  }
}
function pn(s, l, u, y, A, T, X) {
  if (A <= 0) return;
  const G = Bt(A, 0, 1), B = mi(l, 1) + 10, j = 11, F = Math.round(u - B / 2), J = Math.round(y - j / 2 - (1 - Ci(Math.min(1, G * 2.5))) * 4);
  s.fillStyle = T.K0, s.fillRect(F - 1, J - 1, B + 2, j + 2), s.fillStyle = T.K1, s.fillRect(F, J, B, j), s.fillStyle = X.mid, s.fillRect(F, J, B, 1), s.fillRect(F, J + j - 1, B, 1), s.fillRect(F, J, 2, j), s.fillRect(F + B - 2, J, 2, j), s.fillStyle = T.K0, s.fillRect(F + 2, J + 1, B - 4, j - 2), pi(s, l, u, J + 5.5, T.K3, X.hi, T.K0, 1, "center");
}
const wn = 8;
function _n(s) {
  const { prefs: l, normalizePaletteId: u, cache: y } = s, { createOffscreen: A, releaseCanvas: T, fillBayer: X, fillBayerBand: G } = y, B = /* @__PURE__ */ new Map();
  function j() {
    for (const I of B.values()) T(I);
    B.clear();
  }
  function F(I, Z, t, q, z, $, p, c) {
    const e = `${u(c || l.paletteId)}|${t}|${q}|${z ? "in" : "out"}|${$ & 255}|${I}x${Z}`, f = B.get(e);
    if (f)
      return B.delete(e), B.set(e, f), f;
    const o = A(I, Z);
    if (!o) return null;
    const n = o.getContext("2d", { alpha: !1 });
    if (!n) return null;
    n.imageSmoothingEnabled = !1;
    const V = yi($ ^ 4922777), D = Gl(p, t, q), { atmoKey: d, biomeKey: O, atmo: b, biome: a } = D, M = d === "night" ? 0.46 : d === "war" ? 0.34 : d === "dusk" ? 0.24 : 0.08, m = d === "night" || d === "war" ? b.skyMid : d === "dusk" ? b.skyLow : b.skyGlow, r = b.groundTint || b.skyMid, S = d === "night" ? 0.48 : d === "war" ? 0.36 : d === "dusk" ? 0.24 : 0.12, L = d === "night" ? 0.26 : d === "war" ? 0.2 : 0.08, w = {
      midDark: ct(a.midDark, m, M),
      midBase: ct(a.midBase, m, M),
      midHi: ct(
        a.midHi,
        d === "day" ? b.skyGlow : m,
        d === "day" ? 0.14 : M * 0.85
      ),
      accent: ct(a.accent, m, L),
      accentHi: ct(a.accentHi, b.skyGlow, d === "night" ? 0.16 : 0.22),
      groundA: ct(a.groundA, r, S),
      groundB: ct(a.groundB, r, S),
      groundLine: ct(a.groundLine, b.vigTint || p.K0, d === "night" ? 0.55 : 0.35),
      groundHi: ct(
        a.groundHi,
        d === "day" ? b.skyGlow : m,
        d === "day" ? 0.22 : S * 0.7
      )
    }, H = Math.round(Z * 0.44), k = p.OUTLINE.ink || p.K0, _ = [], R = d === "night" || d === "dusk" || d === "war";
    let h = Math.round(I * 0.74);
    if (z) {
      const g = ct(w.midDark, b.vigTint || k, 0.48), K = ct(w.midBase, b.vigTint || k, 0.36);
      n.fillStyle = g, n.fillRect(0, 0, I, H), G(n, 0, 4, I, H - 4, 2, 12, K, 5), n.fillStyle = k, n.fillRect(0, 0, I, 5), n.fillStyle = w.midBase, n.fillRect(0, 1, I, 3), n.fillStyle = w.midHi, n.fillRect(0, 4, I, 1);
      const Y = Math.max(30, Math.round(I / Math.max(4, Math.round(I / 40))));
      for (let W = Math.round(Y * 0.45); W < I; W += Y) {
        const U = W + (Y >> 1);
        if (U < I - 8) {
          const v = Math.max(10, Math.round(H * 0.56)), P = Math.max(7, H - v - 3);
          n.fillStyle = k, n.fillRect(U - 6, P - 1, 12, v + 2), n.fillStyle = ct(b.skyMid, b.skyGlow, 0.35), n.fillRect(U - 5, P + 1, 10, v - 1), n.fillStyle = b.skyGlow, n.fillRect(U - 4, P + 2, 8, Math.max(2, Math.round(v * 0.35))), n.fillStyle = w.midDark, n.fillRect(U, P, 1, v), n.fillRect(U - 5, P + Math.round(v * 0.48), 10, 1);
          const N = Math.min(H - 6, P + v - 3);
          Rt(n, U, N, 10, 7, b.light, 0.24), n.fillStyle = k, n.fillRect(U - 1, N + 2, 3, 4), n.fillStyle = b.light, n.fillRect(U - 2, N - 1, 5, 3), n.fillStyle = b.lightCore, n.fillRect(U - 1, N - 2, 3, 2), _.push({ x: U, rx: 15, ry: 6, alpha: 0.22 });
        }
        n.fillStyle = k, n.fillRect(W - 5, 4, 10, H - 4), n.fillStyle = w.midDark, n.fillRect(W - 4, 5, 8, H - 5), n.fillStyle = w.midBase, n.fillRect(W - 3, 5, 5, H - 5), n.fillStyle = w.midHi, n.fillRect(W - 3, 5, 2, H - 5), n.fillStyle = w.midHi, n.fillRect(W - 5, 6, 10, 2), n.fillStyle = w.midBase, n.fillRect(W - 5, H - 4, 10, 3);
      }
    } else {
      const g = Math.max(4, Math.round(H * 0.36)), K = Math.max(4, Math.round(H * 0.72));
      if (n.fillStyle = b.skyTop, n.fillRect(0, 0, I, H), G(
        n,
        0,
        Math.max(0, g - 4),
        I,
        Math.max(6, K - g + 6),
        2,
        15,
        b.skyMid,
        6
      ), n.fillStyle = b.skyMid, n.fillRect(0, K, I, Math.max(1, H - K)), G(
        n,
        0,
        Math.max(2, K - 5),
        I,
        Math.max(6, H - K + 5),
        2,
        15,
        b.skyLow,
        6
      ), G(
        n,
        0,
        Math.max(4, H - Math.round(H * 0.34)),
        I,
        Math.max(4, Math.round(H * 0.34)),
        1,
        10,
        b.skyGlow,
        5
      ), d === "night") {
        const N = Math.max(14, Math.round(I * 0.09));
        for (let C = 0; C < N; C++) {
          const ie = (C * 41 + $ % 53 * 3) % I, x = 2 + (C * 17 + $ % 19 * 5) % Math.max(4, H - 10);
          n.fillStyle = C % 5 === 0 ? b.lightCore : C % 2 === 0 ? b.farRim : b.cloudHi, n.fillRect(ie, x, 1, 1);
        }
        h = Math.round(I * (0.74 + ($ % 11 - 5) * 0.015));
        const Q = Math.max(6, Math.round(H * 0.28));
        Rt(n, h, Q, 12, 9, b.farRim, 0.22), n.fillStyle = b.lightCore, n.fillRect(h - 2, Q - 3, 5, 6), n.fillRect(h - 3, Q - 2, 7, 4), n.fillStyle = b.skyTop, n.fillRect(h, Q - 3, 4, 5), n.fillRect(h + 1, Q - 2, 3, 3);
      } else if (d === "day" || d === "dusk") {
        const N = Math.max(3, Math.round(I / 68));
        for (let Q = 0; Q < N; Q++) {
          const C = Math.round((Q + 0.35 + V() * 0.3) / N * I), ie = Math.max(4, Math.round(H * (0.2 + V() * 0.34))), x = 16 + Math.floor(V() * 16), te = 4 + Math.floor(V() * 3);
          n.fillStyle = b.cloudLo, n.fillRect(C - (x >> 1), ie + 1, x, te), n.fillStyle = b.cloudHi, n.fillRect(C - (x >> 1) + 2, ie, x - 4, Math.max(2, te - 1)), n.fillRect(C - (x >> 2), ie - 2, Math.max(6, x >> 1), 3);
        }
        if (d === "dusk") {
          const Q = Math.round(I * 0.72), C = Math.max(8, H - 8);
          Rt(n, Q, C, 18, 9, b.skyGlow, 0.26), n.fillStyle = b.lightCore, n.fillRect(Q - 4, C - 3, 8, 5);
        }
      } else if (d === "war")
        for (let N = 0; N < 4; N++) {
          const Q = Math.round((N + 0.25) / 4 * I + (V() - 0.5) * 14), C = Math.max(5, Math.round(H * (0.24 + V() * 0.34))), ie = 20 + Math.floor(V() * 14);
          Rt(n, Q, C + 3, ie >> 1, 5, b.cloudLo, 0.42), Rt(n, Q + 2, C + 5, (ie >> 1) - 3, 3, b.cloudHi, 0.25);
        }
      const Y = $ % 17 * 0.37, W = $ % 23 * 0.29, U = Math.max(7, Math.round(H * 0.48)), v = Math.max(5, Math.round(H * 0.32));
      for (let N = 0; N < I; N++) {
        const Q = N / Math.max(1, I), C = Math.sin(Q * 6.2 + Y) * 0.45 + Math.sin(Q * 14.5 + Y * 1.7) * 0.32 + Math.cos(Q * 23 + W) * 0.16, ie = Math.max(3, Math.round((0.48 + C * 0.42) * U)), x = H - ie;
        n.fillStyle = b.far1, n.fillRect(N, x, 1, ie), (N & 1) === 0 && ie > 5 && (n.fillStyle = b.farRim, n.fillRect(N, x, 1, 1));
        const te = Math.sin(Q * 8.4 + W + 1.2) * 0.45 + Math.cos(Q * 19 + Y) * 0.35, ne = Math.max(2, Math.round((0.44 + te * 0.44) * v)), fe = H - ne;
        n.fillStyle = b.far2, n.fillRect(N, fe, 1, ne);
      }
      n.fillStyle = ft(b.haze, 0.14), n.fillRect(0, Math.max(0, H - 8), I, 8), n.fillStyle = ft(b.haze, 0.2), n.fillRect(0, Math.max(0, H - 4), I, 4);
      const P = O === "forest" ? Math.max(9, Math.min(16, Math.round(I / 18))) : Math.max(5, Math.min(10, Math.round(I / 28)));
      if (O === "forest")
        for (let N = 0; N < I; N += 4) {
          const Q = 4 + (N * 7 + $) % 5;
          n.fillStyle = w.midDark, n.fillRect(N, H - Q, 5, Q), n.fillStyle = w.midBase, n.fillRect(N, H - Q, 3, Math.max(2, Q - 2));
        }
      for (let N = 0; N < P; N++) {
        const Q = Math.round(
          (N + 0.5) / P * I + (V() - 0.5) * (O === "forest" ? 7 : 10)
        ), C = Math.max(
          10,
          Math.round(H * (O === "forest" ? 0.44 + V() * 0.38 : 0.34 + V() * 0.4))
        );
        if (O === "town") {
          const ie = 13 + Math.floor(V() * 8), x = Q - (ie >> 1), te = H - C;
          n.fillStyle = w.midDark, n.fillRect(x - 1, te, ie + 2, C), n.fillStyle = w.midBase, n.fillRect(x, te, ie, C), n.fillStyle = w.midHi, n.fillRect(x, te, Math.max(2, Math.round(ie * 0.35)), C), n.fillStyle = w.midDark, n.fillRect(x, te + Math.round(C * 0.48), ie, 1), n.fillRect(x + (ie >> 1), te, 1, C);
          const ne = Math.min(7, Math.max(4, Math.round(ie * 0.38)));
          for (let fe = 0; fe < ne; fe++) {
            const oe = Math.max(2, ie + 2 - fe * 2);
            n.fillStyle = fe < ne - 1 ? w.accent : w.accentHi, n.fillRect(Q - (oe >> 1), te - fe, oe, 1), oe > 4 && (n.fillStyle = w.accentHi, n.fillRect(Q - (oe >> 1), te - fe, Math.max(2, oe >> 2), 1));
          }
          for (let fe = te + 3; fe < H - 3; fe += 5)
            for (const oe of [-3, 2]) {
              const ce = Q + oe;
              if (ce <= x || ce + 2 >= x + ie) continue;
              const Se = R && (N + fe & 1) === 0;
              n.fillStyle = w.midDark, n.fillRect(ce - 1, fe - 1, 4, 4), n.fillStyle = Se ? b.light : b.far2, n.fillRect(ce, fe, 2, 2), Se && (n.fillStyle = b.lightCore, n.fillRect(ce, fe, 1, 1));
            }
          if (N % 2 === 0) {
            const fe = x + ie + 2;
            fe < I - 4 && (n.fillStyle = k, n.fillRect(fe, H - 10, 1, 10), n.fillStyle = w.midHi, n.fillRect(fe, H - 10, 2, 1), R ? (Rt(n, fe + 1, H - 8, 9, 6, b.light, 0.25), n.fillStyle = b.light, n.fillRect(fe, H - 9, 2, 2), n.fillStyle = b.lightCore, n.fillRect(fe, H - 9, 1, 1), _.push({ x: fe + 1, rx: 14, ry: 6, alpha: 0.22 })) : (n.fillStyle = b.light, n.fillRect(fe, H - 9, 2, 2)));
          }
        } else if (O === "forest") {
          const ie = Math.max(5, Math.round(C * 0.28)), x = C > 20 ? 5 : 4;
          n.fillStyle = w.accent, n.fillRect(Q - 1, H - ie, 3, ie), n.fillStyle = w.accentHi, n.fillRect(Q - 1, H - ie, 1, ie);
          for (let te = 0; te < x; te++) {
            const ne = Math.max(4, Math.round(18 - te * 3.1) + N % 2 * 2), fe = H - ie - te * 4, oe = Q - (ne >> 1);
            n.fillStyle = w.midDark, n.fillRect(oe, fe - 3, ne, 4), n.fillStyle = w.midBase, n.fillRect(oe + 1, fe - 4, Math.max(2, ne - 2), 3), n.fillStyle = w.midHi, n.fillRect(oe + 1, fe - 4, Math.max(2, Math.round(ne * 0.44)), 2);
          }
          if (R && (N === 2 || N === P - 3)) {
            const te = Q + 4;
            te > 10 && te < I - 10 && (Rt(n, te, H - 3, 13, 8, b.light, 0.28), n.fillStyle = w.accent, n.fillRect(te - 2, H - 1, 5, 2), n.fillStyle = b.light, n.fillRect(te - 2, H - 4, 4, 3), n.fillStyle = b.lightCore, n.fillRect(te - 1, H - 5, 2, 3), _.push({ x: te, rx: 18, ry: 7, alpha: 0.26 }));
          }
        } else if (O === "mountain") {
          const ie = 10 + Math.floor(V() * 8);
          for (let x = 0; x < C; x++) {
            const te = x / Math.max(1, C), ne = Math.max(2, Math.round(te * ie * 2)), fe = Q - (ne >> 1);
            n.fillStyle = w.midDark, n.fillRect(fe, H - C + x, ne, 1);
            const oe = Math.max(1, Math.round(ne * 0.48));
            n.fillStyle = te < 0.38 ? w.accentHi : w.midBase, n.fillRect(fe, H - C + x, oe, 1), te < 0.32 && ne > 3 && (n.fillStyle = w.accent, n.fillRect(fe + oe, H - C + x, Math.max(1, Math.round(ne * 0.22)), 1));
          }
          N % 2 === 1 && (n.fillStyle = w.midDark, n.fillRect(Q - 5, H - 4, 1, 4), n.fillRect(Q + 4, H - 4, 1, 4), n.fillStyle = w.midHi, n.fillRect(Q - 6, H - 3, 12, 1)), R && N === Math.floor(P / 2) && (Rt(n, Q, H - 3, 11, 7, b.light, 0.24), n.fillStyle = b.light, n.fillRect(Q - 1, H - 3, 3, 2), n.fillStyle = b.lightCore, n.fillRect(Q, H - 4, 1, 2), _.push({ x: Q, rx: 15, ry: 6, alpha: 0.22 }));
        } else if (O === "castle") {
          const ie = 16 + N % 2 * 4, x = Q - (ie >> 1), te = H - C;
          n.fillStyle = w.midDark, n.fillRect(x - 1, te, ie + 2, C), n.fillStyle = w.midBase, n.fillRect(x, te, ie, C), n.fillStyle = w.midHi, n.fillRect(x, te, 3, C), n.fillRect(x, te, ie, 1), n.fillStyle = w.midDark;
          for (let ne = te + 4; ne < H - 1; ne += 4) n.fillRect(x, ne, ie, 1);
          for (let ne = x; ne < x + ie - 2; ne += 5)
            n.fillStyle = w.midBase, n.fillRect(ne, te - 3, 3, 3), n.fillStyle = w.midHi, n.fillRect(ne, te - 3, 3, 1);
          if (N % 2 === 0)
            n.fillStyle = w.accent, n.fillRect(Q - 2, te + 3, 5, Math.min(9, C - 4)), n.fillStyle = w.accentHi, n.fillRect(Q - 1, te + 3, 2, Math.min(7, C - 6));
          else {
            const ne = te - 3;
            n.fillStyle = k, n.fillRect(Q - 2, ne, 5, 3), Rt(n, Q, ne - 2, 11, 7, b.light, R ? 0.28 : 0.14), n.fillStyle = b.light, n.fillRect(Q - 1, ne - 2, 3, 2), n.fillStyle = b.lightCore, n.fillRect(Q, ne - 3, 1, 2), _.push({ x: Q, rx: 16, ry: 6, alpha: R ? 0.24 : 0.1 });
          }
        } else {
          const ie = 7 + N % 3 * 2, x = Q - (ie >> 1), te = H - C;
          n.fillStyle = w.midDark, n.fillRect(x - 1, te, ie + 2, C), n.fillStyle = w.midBase, n.fillRect(x, te, ie, C), n.fillStyle = w.midHi, n.fillRect(x, te, 2, C), n.fillStyle = b.skyLow, n.fillRect(x + ie - 2, te, 3, 2), n.fillStyle = w.accent, n.fillRect(x, te + 1, ie - 1, 2), n.fillRect(x + 1, te + 3, 2, Math.min(7, C - 4)), n.fillStyle = w.accentHi, n.fillRect(x, te + 1, Math.max(2, ie - 3), 1), n.fillStyle = w.midHi, n.fillRect(x - 1, H - 2, ie + 2, 2), R && N % 3 === 1 && (Rt(n, Q, H - 4, 10, 6, b.light, 0.24), n.fillStyle = b.light, n.fillRect(Q - 1, H - 4, 2, 2), n.fillStyle = b.lightCore, n.fillRect(Q, H - 4, 1, 1), _.push({ x: Q, rx: 14, ry: 5, alpha: 0.2 }));
        }
      }
    }
    const E = Z - H;
    if (n.fillStyle = w.groundA, n.fillRect(0, H, I, E), G(
      n,
      0,
      H + Math.round(E * 0.48),
      I,
      Math.max(4, Math.round(E * 0.52)),
      2,
      10,
      w.groundB,
      5
    ), O === "forest" && !z) {
      const g = Math.round(I * 0.42), K = Math.round(I * 0.72), Y = ct(w.groundB, w.accent, 0.22), W = ct(w.groundA, w.groundLine, 0.35);
      for (let U = 1; U < E - 2; U++) {
        const v = U / Math.max(1, E), P = Math.round(tl(g, K, v) * 0.5), N = Math.round(Math.sin(v * 2.8 + ($ & 7)) * 3), Q = Math.round(I * 0.5 + N - P);
        if (n.fillStyle = W, n.fillRect(Q - 1, H + U, P * 2 + 2, 1), n.fillStyle = Y, n.fillRect(Q, H + U, P * 2, 1), U % 4 === 0) {
          n.fillStyle = w.groundHi;
          const C = Math.max(2, Q - 8 - U % 7), ie = Math.min(I - 6, Q + P * 2 + 3 + U % 6);
          n.fillRect(C, H + U, 3, 1), n.fillRect(C + 1, H + U - 1, 1, 1), n.fillRect(ie, H + U, 3, 1), n.fillRect(ie + 1, H + U - 1, 1, 1);
        }
        if (U % 6 === 2) {
          n.fillStyle = w.groundLine;
          const C = Math.round(Q + (U * 19 + $) % Math.max(8, P * 2 - 4));
          n.fillRect(C, H + U, 2, 1);
        }
      }
    } else if (O === "mountain" && !z)
      for (let g = 0, K = H + 4; K < Z - 3; g++, K += 4 + g * 2) {
        n.fillStyle = w.groundLine, n.fillRect(0, K, I, 1);
        for (let Y = (g * 13 + $ % 11) % 24; Y < I; Y += 26)
          n.fillStyle = ft(w.groundHi, 0.36), n.fillRect(Y, K + 1, 11, Math.min(2, Z - K - 3)), n.fillStyle = ft(w.groundHi, 0.52), n.fillRect(Y + 2, K + 1, 6, 1);
      }
    else {
      let g = 4, K = 0;
      for (let Y = H + 4; Y < Z - 3; Y += g) {
        const W = Math.min(11, g + (K < 3 ? 2 : 1));
        n.fillStyle = w.groundLine, n.fillRect(0, Y, I, 1), Y + 1 < Z - 3 && (n.fillStyle = ft(w.groundHi, 0.24), n.fillRect(0, Y + 1, I, 1));
        const U = 14 + K * 5, v = K & 1 ? U >> 1 : 0, P = Math.min(W - 1, Z - 3 - Y);
        for (let N = v; N < I; N += U)
          n.fillStyle = w.groundLine, n.fillRect(N, Y + 1, 1, Math.max(1, P)), (N + K * 7 + $) % 5 === 0 && P > 1 && (n.fillStyle = ft(w.groundHi, 0.16), n.fillRect(N + 2, Y + 1, Math.min(U - 3, I - N - 2), Math.max(1, P - 1)));
        g = W, K++;
      }
    }
    n.fillStyle = ft(b.haze, 0.22), n.fillRect(0, H, I, 2), n.fillStyle = ft(b.haze, 0.11), n.fillRect(0, H + 2, I, 3);
    for (const g of _)
      Rt(n, g.x, H + 5, g.rx, g.ry, b.light, g.alpha), Rt(
        n,
        g.x,
        H + 4,
        Math.max(4, Math.round(g.rx * 0.45)),
        Math.max(2, Math.round(g.ry * 0.45)),
        b.lightCore,
        g.alpha * 0.85
      );
    if (!z && b.beam) {
      n.save();
      const g = d === "night" ? b.farRim : d === "war" ? b.light : b.skyGlow, K = d === "day" || d === "dusk" ? 0.11 : 0.08, Y = d === "night" ? [{ x: h - 6, w: Math.max(12, Math.round(I * 0.09)) }] : d === "day" ? [
        { x: Math.round(I * 0.26), w: Math.max(11, Math.round(I * 0.085)) },
        { x: Math.round(I * 0.64), w: Math.max(12, Math.round(I * 0.095)) }
      ] : [{ x: Math.round(I * 0.62), w: Math.max(12, Math.round(I * 0.1)) }];
      for (const W of Y) {
        const U = n.createLinearGradient(0, 0, 0, Z - 4);
        U.addColorStop(0, ft(g, K * 0.65)), U.addColorStop(0.45, ft(g, K)), U.addColorStop(1, ft(g, 0));
        const v = Math.round(Z * 0.34);
        n.fillStyle = U, n.beginPath(), n.moveTo(W.x - 3, 0), n.lineTo(W.x + W.w + 3, 0), n.lineTo(W.x + W.w + 3 - v, Z - 4), n.lineTo(W.x - 3 - v, Z - 4), n.closePath(), n.fill();
        const P = n.createLinearGradient(0, 0, 0, Z - 6);
        P.addColorStop(0, ft(g, K * 0.55)), P.addColorStop(0.4, ft(g, K * 0.75)), P.addColorStop(1, ft(g, 0)), n.fillStyle = P, n.beginPath(), n.moveTo(W.x + 2, 0), n.lineTo(W.x + W.w - 2, 0), n.lineTo(W.x + W.w - 2 - v, Z - 6), n.lineTo(W.x + 2 - v, Z - 6), n.closePath(), n.fill();
      }
      n.restore();
    }
    if (n.fillStyle = w.groundLine, n.fillRect(0, Z - 3, I, 3), n.fillStyle = ct(w.groundHi, w.groundA, 0.5), n.fillRect(0, Z - 3, I, 1), B.size >= wn) {
      const g = B.keys().next().value;
      g !== void 0 && (T(B.get(g)), B.delete(g));
    }
    return B.set(e, o), o;
  }
  function J(I, Z, t, q, z, $, p, c) {
    if (l.perfTier === "eco" || c === "eco") return;
    const i = Nl.octopath_hd2d, e = p.ELEM_RAMPS || (i == null ? void 0 : i.ELEM_RAMPS);
    if (e)
      if (q === "rain")
        for (let f = 0; f < 16; f++) {
          const o = ((f * 23 + $ % 37 - Math.floor(z * 48)) % (Z + 12) + (Z + 12)) % (Z + 12) - 6, n = (f * 11 + Math.floor(z * 92)) % Math.max(1, t - 6);
          bi(I, o, n, o - 3, n + 5, f % 3 === 0 ? e.ice.hi : e.ice.mid, 1);
        }
      else if (q === "snow")
        for (let f = 0; f < 16; f++) {
          const o = Math.round((f * 29 + $ % 31 + Math.sin(z * 3 + f) * 5) % Z), n = Math.round((f * 9 + z * 14) % Math.max(1, t - 4));
          I.fillStyle = f % 3 === 0 ? e.ice.core : e.ice.hi, I.fillRect(o < 0 ? o + Z : o, n, 1, 1);
        }
      else if (q === "embers")
        for (let f = 0; f < 14; f++) {
          const o = Math.round((f * 31 + $ % 29 + Math.sin(z * 3.8 + f) * 5) % Z), n = Math.round(t - 3 - (f * 11 + z * 20) % Math.max(1, t - 4)), V = o < 0 ? o + Z : o;
          I.fillStyle = f % 3 === 0 ? e.fire.core : f % 2 === 0 ? e.fire.hi : e.fire.mid, I.fillRect(V, n, 1, 1);
        }
      else if (q === "fog")
        X(I, 0, Math.round(t * 0.42) - 4, Z, 10, 3, p.K2), X(I, 0, t - 16, Z, 13, 3, p.K2);
      else
        for (let f = 0; f < 10; f++) {
          const o = Math.round(
            (f * 37 + $ % 19 + Math.sin(z * 1.4 + f) * 4 + z * 5) % Z
          ), n = Math.round(t - 5 - (f * 13 + z * 7) % Math.max(8, t - 8));
          I.fillStyle = f % 3 === 0 ? e.holy.hi : p.K3, I.fillRect(o < 0 ? o + Z : o, n, 1, 1);
        }
  }
  return {
    getBakedBg: F,
    drawWeather: J,
    clearBackdropCache: j
  };
}
function Kn(s) {
  const l = /* @__PURE__ */ new Map();
  let u = /* @__PURE__ */ new WeakMap();
  const y = /* @__PURE__ */ new Map();
  let A = null, T = null;
  function X($, p) {
    if (!s) return null;
    const c = s.createElement("canvas");
    return c.width = Math.max(1, Math.round($)), c.height = Math.max(1, Math.round(p)), c;
  }
  function G($) {
    if ($)
      try {
        $.width = 0, $.height = 0;
      } catch {
      }
  }
  function B() {
    for (const $ of l.values()) G($);
    l.clear(), u = /* @__PURE__ */ new WeakMap(), G(A), G(T), A = null, T = null;
  }
  function j() {
    y.clear();
  }
  function F($, p, c) {
    let i = u.get($);
    if (i != null && i.has(p))
      return i.get(p) ?? null;
    let e = l.get(p) ?? null;
    if (!e) {
      if (l.size > 180 && B(), e = c(), !e) return null;
      l.set(p, e);
    }
    i || (i = /* @__PURE__ */ new Map(), u.set($, i));
    const f = $.createPattern(e, "repeat");
    return f && i.set(p, f), f;
  }
  function J($, p, c, i, e, f, o) {
    const n = Math.round(i), V = Math.round(e);
    if (n <= 0 || V <= 0 || f <= 0) return;
    if (f >= 16) {
      $.fillStyle = o, $.fillRect(Math.round(p), Math.round(c), n, V);
      return;
    }
    const D = Bt(Math.round(f), 1, 15), d = F($, `b|${D}|${o}`, () => {
      const O = X(4, 4);
      if (!O) return null;
      const b = O.getContext("2d");
      if (!b) return null;
      b.fillStyle = o;
      for (let a = 0; a < 4; a++) {
        const M = jt[a];
        if (M)
          for (let m = 0; m < 4; m++)
            (M[m] ?? 16) < D && b.fillRect(m, a, 1, 1);
      }
      return O;
    });
    d && ($.fillStyle = d, $.fillRect(Math.round(p), Math.round(c), n, V));
  }
  function I($, p, c, i, e, f, o, n, V = 5) {
    const D = Math.round(p), d = Math.round(c), O = Math.round(i), b = Math.round(e);
    if (O <= 0 || b <= 0) return;
    const a = Math.max(2, V);
    for (let M = 0; M < a; M++) {
      const m = Math.round(f + (o - f) * (M / (a - 1)));
      if (m <= 0) continue;
      const r = d + Math.floor(M * b / a), S = d + Math.floor((M + 1) * b / a);
      J($, D, r, O, Math.max(1, S - r), m, n);
    }
  }
  function Z($, p, c, i, e, f, o, n = !1) {
    const V = Math.round(i), D = Math.round(e);
    if (V <= 0 || D <= 0) return;
    const d = Bt(Math.round(f), 2, 8), O = F($, `h|${d}|${n ? 1 : 0}|${o}`, () => {
      const b = X(d, d);
      if (!b) return null;
      const a = b.getContext("2d");
      if (!a) return null;
      a.fillStyle = o;
      for (let M = 0; M < d; M++)
        a.fillRect(n ? M : d - 1 - M, M, 1, 1);
      return b;
    });
    O && ($.fillStyle = O, $.fillRect(Math.round(p), Math.round(c), V, D));
  }
  function t($, p) {
    const c = `${$}x${p}`;
    let i = y.get(c);
    return i ? i.fill(0) : (i = new Uint8Array($ * p), y.set(c, i)), i;
  }
  function q($, p, c, i, e, f, o, n, V, D = {}) {
    const d = Math.round(e), O = Math.round(f), b = typeof D.ditherLv == "number" ? D.ditherLv : 16, a = !!D.hitFlash, M = D.outline !== !1, m = D.outlineHex || V.OUTLINE.ink || V.K0;
    if (M && b >= 16 && !a) {
      $.fillStyle = m;
      for (let r = 0; r < i; r++) {
        const S = r * c;
        let L = -1, w = 0;
        for (let H = 0; H < c; H++) {
          const k = o ? c - 1 - H : H;
          let _ = !1;
          p[S + k] === 0 && (_ = r > 0 && (p[S - c + k] ?? 0) > 0 || r + 1 < i && (p[S + c + k] ?? 0) > 0 || k > 0 && (p[S + k - 1] ?? 0) > 0 || k + 1 < c && (p[S + k + 1] ?? 0) > 0), _ ? (w === 0 && (L = H), w++) : w > 0 && ($.fillRect(d + L, O + r, w, 1), w = 0);
        }
        w > 0 && $.fillRect(d + L, O + r, w, 1);
      }
    }
    for (let r = 0; r < i; r++) {
      const S = O + r, L = r * c, w = b < 16 ? jt[(S % 4 + 4) % 4] : null;
      let H = null, k = 0, _ = 0;
      const R = () => {
        H && _ > 0 && ($.fillStyle = H, $.fillRect(d + k, S, _, 1)), H = null, _ = 0;
      };
      for (let h = 0; h < c; h++) {
        const E = o ? c - 1 - h : h, g = p[L + E] ?? 0;
        let K = null;
        if (g !== 0)
          if (b < 16 && w) {
            if ((w[((d + h) % 4 + 4) % 4] ?? 16) < b) {
              const Y = n[g] || V.K2;
              K = b > 7 ? Y : ct(Y, V.K1, 0.48);
            }
          } else
            K = a ? D.flashHex || V.K3 : n[g] || V.K3;
        K === H ? K && _++ : (R(), K && (H = K, k = h, _ = 1));
      }
      R();
    }
  }
  function z($, p, c) {
    const i = $.canvas;
    if (!(i != null && i.width) || !i.height || !s) {
      c($);
      return;
    }
    const e = i.width, f = i.height;
    if ((!A || A.width !== e || A.height !== f) && (G(A), G(T), A = X(e, f), T = X(e, f)), !A || !T) {
      c($);
      return;
    }
    const o = A.getContext("2d"), n = T.getContext("2d");
    if (!o || !n) {
      c($);
      return;
    }
    o.clearRect(0, 0, e, f), o.imageSmoothingEnabled = !1, c(o), n.globalCompositeOperation = "source-over", n.clearRect(0, 0, e, f), n.imageSmoothingEnabled = !1, n.drawImage(A, 0, 0), n.globalCompositeOperation = "source-in", n.fillStyle = p, n.fillRect(0, 0, e, f), n.globalCompositeOperation = "source-over", $.drawImage(T, -1, 0), $.drawImage(T, 1, 0), $.drawImage(T, 0, -1), $.drawImage(T, 0, 1), $.drawImage(A, 0, 0);
  }
  return {
    createOffscreen: X,
    releaseCanvas: G,
    clearPatternCache: B,
    clearGridPool: j,
    fillBayer: J,
    fillBayerBand: I,
    fillHatch: Z,
    acquireGrid: t,
    renderGridRLE: q,
    drawWith1pxRim: z
  };
}
function En(s) {
  const { acquireGrid: l, renderGridRLE: u, fillHatch: y } = s.cache;
  function A(B, j, F, J, I, Z, t, q, z = "human") {
    const $ = l(20, 20), p = (h, E, g) => {
      const K = Math.round(h), Y = Math.round(E);
      K >= 1 && K <= 18 && Y >= 1 && Y <= 18 && ($[Y * 20 + K] = g);
    }, c = (h, E, g, K, Y) => {
      for (let W = 0; W < K; W++)
        for (let U = 0; U < g; U++) p(h + U, E + W, Y);
    }, i = j || { shoulder: 0, head: 0, glint: 0, prop: 0 }, e = q || {}, f = t || Z.GOLD, o = Z.ELEM_RAMPS, n = Z.OUTLINE, V = "#251a36", D = e.glintPulse ? "#fffdf5" : f.hi || Z.K3, d = (i.shoulder || 0) * 13 + (i.head || 0) * 7 + (i.glint || 0) * 5 + (i.prop || 0) * 3 >>> 0;
    if (z === "slime") {
      const h = e.breath ? 1 : 0, E = d % 3 === 0 ? o.poison : d % 3 === 1 ? o.ice : o.void, g = [
        null,
        E.hi,
        E.mid,
        E.dark,
        E.outline,
        E.core,
        f.mid,
        f.hi,
        V
      ];
      c(3, 14 + h, 14, 4 - h, 3), c(4, 10 + h, 12, 7 - h, 2), c(5, 7 + h, 10, 8 - h, 2), c(7, 5 + h, 6, 3, 1), c(5, 8 + h, 9, 4, 1), c(4, 15 + h, 12, 2 - Math.min(1, h), 3), c(4, 12 + h, 3, 4 - h, 3), c(6, 7 + h, 2, 2, 5), p(8, 6 + h, 5), c(9, 10 + h, 4, 4, 6), c(10, 11 + h, 2, 2, 7), c(13, 10 + h, 1, 2, 8), p(13, 10 + h, 5), c(15, 10 + h, 1, 2, 8), u(B, $, 20, 20, F, J, I, g, Z, {
        ditherLv: e.ditherLv,
        hitFlash: e.hitFlash,
        outline: !0,
        outlineHex: E.outline || n.moss
      });
      return;
    }
    if (z === "spirit") {
      const h = e.breath ? -1 : 0, E = d % 3 === 0 ? o.void : d % 3 === 1 ? o.ice : o.holy, g = [null, E.hi, E.mid, E.dark, V, E.core, f.hi, f.mid];
      c(6, 4 + h, 8, 9, 3), c(7, 3 + h, 6, 3, 1), c(6, 5 + h, 8, 6, 2), c(10, 4 + h, 4, 5, 1), c(5, 11 + h, 10, 5, 3), c(7, 11 + h, 7, 4, 2), c(10, 12 + h, 4, 2, 1), c(5, 15, 2, 3, 2), c(9, 15, 2, 4, 1), c(13, 15, 2, 3, 2), c(7, 7 + h, 6, 4, 4), p(8, 8 + h, 5), p(9, 8 + h, 6), p(11, 8 + h, 5), p(12, 8 + h, 6), p(10, 6 + h, 7), u(B, $, 20, 20, F, J, I, g, Z, {
        ditherLv: e.ditherLv,
        hitFlash: e.hitFlash,
        outline: !0,
        outlineHex: E.outline || n.ink
      });
      return;
    }
    if (z === "beast") {
      const h = (i.head || 0) % 4, E = (i.shoulder || 0) % 4, g = (i.prop || 0) % 4, K = (i.glint || 0) % 4, Y = ai[d % ai.length] ?? ai[0];
      if (!Y) return;
      const W = [null, Y.hi, Y.mid, Y.dark, V, f.mid, D, "#fff5e4", "#e07a68"];
      if (c(3, 12, 12, 6, 3), c(5, 12, 9, 5, 2), c(4, 6, 10, 8, 2), c(8, 6, 7, 6, 1), c(4, 9, 3, 5, 3), h === 0 ? (c(4, 2, 3, 4, 1), p(5, 3, 8), c(11, 3, 3, 3, 1)) : h === 1 ? (c(3, 1, 2, 5, 5), p(2, 1, 7), c(12, 2, 2, 4, 5), p(12, 2, 7)) : h === 2 ? (c(3, 5, 3, 2, 1), c(12, 5, 3, 2, 1)) : (c(5, 2, 2, 4, 2), c(9, 1, 2, 5, 1), c(13, 2, 2, 4, 2)), E === 0 ? (c(13, 8, 5, 5, 1), c(12, 11, 6, 1, 4), p(14, 12, 7), p(16, 12, 7)) : E === 1 ? (c(13, 7, 5, 4, 2), c(14, 10, 4, 2, 5), p(17, 11, 7)) : E === 2 ? (c(12, 9, 6, 4, 1), c(13, 11, 5, 1, 4), p(15, 10, 6), p(17, 12, 7)) : (c(13, 8, 4, 5, 2), c(16, 9, 2, 3, 5)), g === 0)
        p(3, 8, 1), p(2, 10, 2), p(3, 12, 1);
      else if (g === 1)
        c(2, 7, 3, 6, 3), p(2, 8, 5), p(2, 11, 5);
      else if (g === 2)
        for (let U = 7; U <= 13; U += 2)
          p(3, U, 1), p(4, U, 5);
      else
        c(3, 10, 4, 4, 2);
      c(10, 8, 3, 2, 4), K === 0 ? (p(11, 8, 5), p(12, 8, 6)) : K === 1 ? (p(10, 8, 6), p(12, 8, 6)) : K === 2 ? (c(10, 8, 3, 1, 5), p(12, 8, 6)) : (p(11, 8, 6), p(11, 9, 5)), u(B, $, 20, 20, F, J, I, W, Z, {
        ditherLv: e.ditherLv,
        hitFlash: e.hitFlash,
        outline: !0,
        outlineHex: Y.out || n.warm
      });
      return;
    }
    if (z === "mech") {
      const h = (i.shoulder || 0) % 4, E = (i.glint || 0) % 4, g = (i.head || 0) % 4, K = (i.prop || 0) % 4, Y = o.steel, W = [null, Y.hi, Y.mid, Y.dark, V, f.mid, D, Y.core];
      c(3, 12, 14, 6, 3), c(4, 12, 12, 4, 2), c(5, 12, 9, 1, 1), h === 0 ? (c(5, 4, 10, 8, 2), c(8, 4, 7, 6, 1), c(10, 4, 4, 2, 7)) : h === 1 ? (c(4, 5, 12, 7, 2), c(2, 10, 3, 6, 1), c(15, 10, 3, 6, 1), c(7, 5, 7, 2, 7)) : h === 2 ? (c(6, 3, 8, 9, 2), c(4, 8, 12, 4, 1), c(8, 3, 4, 2, 7)) : (c(4, 4, 12, 8, 3), c(6, 4, 9, 6, 2), c(9, 4, 5, 2, 1)), g === 0 ? (c(6, 1, 1, 3, 1), p(6, 1, 6)) : g === 1 ? (c(5, 1, 1, 3, 1), c(14, 1, 1, 3, 1), p(14, 1, 6)) : g === 2 ? (c(8, 1, 4, 3, 2), p(10, 1, 5)) : (c(13, 2, 4, 2, 1), p(16, 2, 6)), c(6, 6, 9, 3, 4), E === 0 ? (c(8, 7, 6, 1, 5), p(11, 7, 6)) : E === 1 ? (p(8, 7, 6), p(12, 7, 6)) : E === 2 ? c(7, 7, 7, 1, 6) : (c(9, 6, 3, 3, 5), p(10, 7, 6)), K === 0 ? (c(9, 14, 3, 3, 4), p(10, 15, 6)) : K === 1 ? (c(7, 14, 6, 2, 5), p(10, 14, 6)) : K === 2 ? (p(8, 15, 6), p(11, 15, 6)) : (c(8, 13, 4, 4, 4), c(9, 14, 2, 2, 5), p(10, 14, 6)), u(B, $, 20, 20, F, J, I, W, Z, {
        ditherLv: e.ditherLv,
        hitFlash: e.hitFlash,
        outline: !0,
        outlineHex: Y.outline || n.cool
      });
      return;
    }
    const O = i.shoulder || 0, b = i.head || 0, a = i.glint || 0, M = i.prop || 0, m = Ni[e.isFoe && d % 4 === 3 ? 3 : d % 3] ?? Ni[0], r = si[(d + b * 3) % si.length] ?? si[0];
    if (!m || !r) return;
    const S = f.hi || Z.GOLD.hi, L = f.mid || Z.GOLD.mid, w = f.dark || Z.GOLD.dark, H = o.steel.core, k = o.steel.hi, _ = [
      null,
      m.hi,
      m.mid,
      m.dark,
      m.out,
      r.hi,
      r.mid,
      r.dark,
      r.out,
      S,
      L,
      w,
      H,
      D,
      m.blush,
      V,
      k
    ];
    if (c(3, 13, 14, 6, 11), c(5, 13, 10, 5, 10), c(10, 13, 5, 3, 9), c(8, 11, 4, 3, 2), O === 0)
      c(1, 12, 5, 6, 10), c(2, 12, 3, 2, 16), c(14, 12, 5, 6, 10), c(15, 12, 3, 2, 12), p(10, 14, 13);
    else if (O === 1)
      c(5, 10, 2, 5, 9), c(13, 10, 2, 5, 9), c(9, 14, 2, 5, 13);
    else if (O === 2)
      c(3, 12, 14, 7, 11), c(6, 12, 8, 7, 10), c(9, 13, 2, 6, 9), p(10, 14, 13);
    else if (O === 3)
      c(4, 13, 12, 2, 12), p(9, 15, 13);
    else if (O === 4)
      c(2, 13, 16, 5, 10), c(3, 13, 14, 1, 9), c(9, 14, 2, 2, 13);
    else if (O === 5) {
      c(2, 11, 16, 7, 11);
      for (let h = 2; h <= 16; h += 3) c(h, 11, 2, 3, 16);
    } else O === 6 ? (c(5, 13, 10, 3, 11), c(10, 16, 3, 3, 9)) : (c(6, 13, 8, 6, 10), c(7, 15, 6, 1, 15));
    c(6, 4, 8, 8, 2), c(10, 4, 4, 7, 1), c(6, 4, 2, 8, 3), c(7, 11, 6, 1, 4), p(7, 9, 14), p(13, 9, 14), b === 0 ? (c(5, 4, 10, 8, 11), c(6, 4, 8, 2, 16), c(6, 6, 8, 4, 15), c(3, 3, 3, 2, 12), c(14, 3, 3, 2, 12)) : b === 1 ? (c(2, 5, 16, 2, 8), c(5, 2, 10, 3, 7), c(7, 2, 6, 1, 5), c(5, 4, 10, 1, 10)) : b === 2 ? (c(4, 2, 12, 10, 11), c(5, 2, 10, 2, 10), c(6, 5, 8, 6, 15)) : b === 3 ? (c(5, 3, 10, 9, 16), c(8, 3, 6, 3, 12), c(6, 7, 9, 2, 15), c(9, 2, 2, 3, 10)) : b === 4 ? (c(5, 3, 10, 4, 16), c(8, 3, 5, 2, 12), c(5, 7, 10, 2, 10), c(8, 7, 6, 1, 13)) : b === 5 ? (c(5, 3, 10, 2, 6), c(7, 3, 6, 1, 5), c(6, 2, 8, 1, 10), p(10, 1, 13)) : b === 6 ? (c(5, 3, 10, 3, 6), c(8, 3, 6, 1, 5), c(1, 5, 4, 5, 7), c(2, 5, 2, 2, 6)) : b === 7 ? (c(4, 3, 3, 11, 7), c(13, 3, 3, 10, 6), c(5, 2, 10, 3, 6), c(8, 2, 6, 2, 5)) : b === 8 ? (c(5, 3, 10, 3, 6), c(7, 3, 6, 1, 5), p(9, 1, 5), p(10, 2, 5)) : b === 9 ? (c(4, 2, 2, 3, 12), c(14, 2, 2, 3, 12), c(4, 5, 12, 2, 6), c(6, 5, 8, 1, 5)) : b === 10 ? (c(6, 1, 8, 1, 13), c(4, 3, 12, 3, 7), c(6, 3, 8, 2, 6), c(4, 5, 2, 6, 7), c(14, 5, 2, 6, 6)) : (c(5, 3, 10, 9, 16), c(8, 3, 6, 3, 12), c(7, 6, 7, 3, 15), c(9, 7, 3, 1, 13)), b !== 4 && b !== 11 && (b === 0 || b === 2 || b === 3 ? (p(8, 7, 10), p(8, 8, 13), p(12, 7, 13), p(12, 8, 10)) : a === 0 ? (p(8, 7, 15), p(8, 8, 10), p(12, 7, 15), p(12, 8, 13)) : a === 1 ? (p(8, 7, 15), c(11, 7, 2, 1, 15), p(12, 7, 13)) : a === 2 ? (c(7, 7, 3, 2, 15), c(11, 7, 3, 2, 15), p(8, 7, 13), p(12, 7, 13)) : a === 3 ? (p(8, 7, 15), c(11, 6, 3, 3, 15), p(12, 7, 13)) : a === 4 ? (c(7, 7, 7, 1, 10), p(10 + (e.glintPulse ? 2 : 0), 7, 13)) : a === 5 ? (p(8, 7, 15), p(12, 7, 15), p(10, 5, 13)) : (c(7, 7, 2, 2, 15), p(8, 7, 13), c(11, 7, 2, 2, 15), p(12, 7, 13))), M === 0 ? (p(16, 11, 16), p(17, 9, 12), p(18, 7, 13)) : M === 1 ? (c(15, 11, 4, 2, 16), p(18, 11, 13)) : M === 2 ? (c(16, 9, 1, 6, 7), c(15, 7, 3, 3, 10), p(16, 8, 13)) : M === 3 ? (c(15, 12, 3, 4, 11), c(16, 13, 1, 2, 13)) : M === 4 ? (c(16, 11, 3, 6, 16), c(17, 12, 1, 4, 10), p(17, 11, 12)) : (p(16, 8, 13), c(17, 10, 2, 1, 10)), u(B, $, 20, 20, F, J, I, _, Z, {
      ditherLv: e.ditherLv,
      hitFlash: e.hitFlash,
      outline: !0,
      outlineHex: n.ink
    });
  }
  function T(B, j, F, J, I, Z, t, q = {}) {
    const z = Math.round(j), $ = Math.round(F), p = Math.max(8, Math.round(J)), c = Math.max(8, Math.round(I)), i = t || Z.GOLD, e = q.bevel !== !1;
    B.fillStyle = Z.K0, B.fillRect(z - 1, $ - 1, p + 2, c + 2), B.fillStyle = q.bgHex || Z.K1, B.fillRect(z, $, p, c), q.hatch !== !1 && y(B, z + 1, $ + 1, p - 2, c - 2, 4, Z.K0, !!q.reverseHatch), B.fillStyle = q.active ? i.hi : Z.K3, B.fillRect(z, $, p, 1), B.fillRect(z, $, 1, c), B.fillStyle = q.active ? i.mid : Z.K2, B.fillRect(z + p - 1, $, 1, c), B.fillRect(z, $ + c - 1, p, 1), e && (B.fillStyle = Z.K0, B.fillRect(z, $, 1, 1), B.fillRect(z + p - 1, $, 1, 1), B.fillRect(z, $ + c - 1, 1, 1), B.fillRect(z + p - 1, $ + c - 1, 1, 1));
  }
  function X(B, j, F, J, I, Z, t, q = {}) {
    const z = Math.round(j), $ = Math.round(F), p = Math.max(8, Math.round(J)), c = Math.max(4, Math.round(I)), i = Math.max(2, Math.min(12, q.segs || Math.floor((p - 2) / 4))), e = Math.ceil(Bt(Z, 0, 1) * i), f = Math.max(2, Math.floor((p - 2 - (i - 1)) / i)), o = q.hiCol || t.K3, n = q.midCol || t.K2;
    B.fillStyle = t.K0, B.fillRect(z, $, p, c);
    for (let V = 0; V < i; V++) {
      const D = z + 1 + V * (f + 1);
      if (D + f > z + p - 1) break;
      B.fillStyle = V < e ? o : t.K1, B.fillRect(D, $ + 1, f, 1), B.fillStyle = V < e ? n : t.K1, B.fillRect(D, $ + 2, f, Math.max(1, c - 3));
    }
  }
  function G(B, j, F, J, I, Z, t, q = {}) {
    const z = Math.round(j), $ = Math.round(F), p = Math.max(7, Math.round(q.radius || 10)), c = t || Z.GOLD;
    for (let e = -p; e <= p; e++) {
      const f = J === 6 ? Math.abs(e) >= p - 1 ? 1 : 0 : Math.floor(Math.abs(e) * 0.62), o = Math.max(2, p - f);
      B.fillStyle = Z.K0, B.fillRect(z - o - 1, $ + e, o * 2 + 3, 1), B.fillStyle = e < 0 ? Z.K2 : Z.K1, B.fillRect(z - o, $ + e, o * 2 + 1, 1), e === -p || e === p ? (B.fillStyle = c.hi, B.fillRect(z - o, $ + e, o * 2 + 1, 1)) : (B.fillStyle = c.mid, B.fillRect(z - o, $ + e, 1, 1), B.fillRect(z + o, $ + e, 1, 1));
    }
    const i = I != null ? String(I) : `D${J || 20}`;
    pi(
      B,
      i,
      z,
      $,
      Z.K3,
      q.isCrit ? Z.GOLD.hi : q.isFumble ? Z.RED.hi : c.hi,
      Z.K0,
      1,
      "center"
    );
  }
  return {
    drawPortrait20: A,
    drawBeveledCard: T,
    drawSegmentedBar: X,
    drawPixelDie: G
  };
}
function kn(s, l) {
  const u = l !== void 0 ? l : typeof document < "u" ? document : null, y = {
    paletteId: (s == null ? void 0 : s.paletteId) ?? "octopath_hd2d",
    perfTier: (s == null ? void 0 : s.perfTier) ?? "high",
    theaterAutoPlay: (s == null ? void 0 : s.theaterAutoPlay) ?? !0,
    reduceMotion: (s == null ? void 0 : s.reduceMotion) ?? !1,
    highContrast: (s == null ? void 0 : s.highContrast) ?? !1
  }, A = Hl(y.paletteId), T = Kn(u), X = _n({
    prefs: y,
    normalizePaletteId: (j) => A.normalizePaletteId(j),
    cache: T
  }), G = En({
    cache: T
  });
  function B() {
    T.clearPatternCache(), X.clearBackdropCache(), T.clearGridPool();
  }
  return {
    prefs: y,
    doc: u,
    clamp: Bt,
    lerp: tl,
    easeInQuad: Wl,
    easeOutQuad: Fl,
    easeOutCubic: Ci,
    easeOutExpo: el,
    hash32: Xl,
    makeRng: yi,
    isObj: je,
    mixHex: ct,
    hexToRgbaString: ft,
    getPal: (j) => A.getPalette(j || y.paletteId),
    registerPalette: (j, F) => A.registerPalette(j, F),
    getTone: jl,
    classifyWeaponIcon: Yl,
    computeStageMetrics: Vl,
    clampToSafeBox: $l,
    createOffscreen: T.createOffscreen,
    releaseCanvas: T.releaseCanvas,
    fillBayer: T.fillBayer,
    fillBayerBand: T.fillBayerBand,
    fillHatch: T.fillHatch,
    drawPxLine: bi,
    drawCenteredPxLine: hn,
    drawJaggedLine: dn,
    drawPixelSpark: un,
    drawSolidDiamond: mn,
    drawDitheredCloud: yn,
    drawWith1pxRim: T.drawWith1pxRim,
    drawShockRing: Mn,
    drawMatrix16: Sn,
    drawComicText: gn,
    drawCornerBadge: Rn,
    drawPixelIcon5: bn,
    measurePixelText: mi,
    drawPixelText: pi,
    drawPixelSeal: pn,
    getBakedBg: X.getBakedBg,
    drawWeather: X.drawWeather,
    drawPortrait20: G.drawPortrait20,
    drawBeveledCard: G.drawBeveledCard,
    drawSegmentedBar: G.drawSegmentedBar,
    drawPixelDie: G.drawPixelDie,
    clearPatternCache: T.clearPatternCache,
    clearBackdropCache: X.clearBackdropCache,
    destroy: B
  };
}
function Dn(s) {
  const {
    clamp: l,
    lerp: u,
    easeOutCubic: y,
    easeOutExpo: A,
    makeRng: T,
    fillBayer: X,
    drawCenteredPxLine: G,
    drawPixelSpark: B,
    drawSolidDiamond: j,
    drawDitheredCloud: F,
    drawShockRing: J
  } = s;
  function I(e, f, o, n, V, D, d) {
    if (V <= 0 || V >= 1) return;
    const O = y(Math.min(1, V * 2.4));
    if ((V > 0.68 ? 1 - (V - 0.68) / 0.32 : 1) <= 0.12) return;
    const a = Math.round(f), M = Math.round(o), m = Math.max(3, Math.round(4 * O)), r = Math.max(6, Math.round(11 * O));
    for (let L = -r; L <= r; L++) {
      const w = L / r, H = Math.round(Math.sqrt(Math.max(0, 1 - w * w)) * m), k = M + L;
      e.fillStyle = D.K0, e.fillRect(a - H - 1, k, 3, 1), e.fillRect(a + H - 1, k, 3, 1), e.fillStyle = Math.abs(L) < r * 0.45 ? d.hi : d.mid, e.fillRect(a - H, k, 1, 1), e.fillRect(a + H, k, 1, 1);
    }
    const S = [
      [0, -r],
      [0, r],
      [-m, 0],
      [m, 0]
    ];
    for (const [L, w] of S)
      e.fillStyle = D.K0, e.fillRect(a + L - 2, M + w - 2, 5, 5), e.fillStyle = d.hi, e.fillRect(a + L - 1, M + w - 1, 3, 3), e.fillStyle = D.K3, e.fillRect(a + L, M + w, 1, 1);
    e.fillStyle = D.K0, e.fillRect(a - 2, M - 2, 5, 5), e.fillStyle = D.K3, e.fillRect(a - 1, M - 1, 3, 3);
  }
  function Z(e, f, o, n, V, D) {
    const d = Math.max(2, Math.round(n)), O = Math.round(f), b = Math.round(o);
    j(e, O, b, d, V, D.hi, D.dark), e.fillStyle = V.K3, e.fillRect(O - Math.max(0, d - 2), b - Math.max(0, d - 1), 1, 1);
  }
  function t(e, f, o, n, V, D, d) {
    if (n <= 0 || n >= 1) return;
    const O = Math.round(f), b = Math.round(o), a = b - 18, M = n > 0.68 ? 1 - (n - 0.68) / 0.32 : 1;
    if (M <= 0.08) return;
    const m = (S, L, w, H) => {
      for (let k = 0; k < w; k++) {
        const _ = k / Math.max(1, w - 1), R = Math.max(0, Math.round(H * (_ < 0.35 ? _ / 0.35 : 1 - (_ - 0.35) / 0.65))), h = L - k;
        e.fillStyle = d.K0, e.fillRect(S - R - 1, h, R * 2 + 3, 1), e.fillStyle = d.GREEN.dark, e.fillRect(S - R, h, R * 2 + 1, 1), R >= 1 && (e.fillStyle = d.GREEN.mid, e.fillRect(S - R, h, R + 1, 1)), e.fillStyle = _ > 0.55 ? d.K3 : d.GREEN.hi, e.fillRect(S - Math.max(0, R - 1), h, 1, 1);
      }
    }, r = [
      { ox: -9, dy: 0, h: 7, w: 2, d: 0.06, vx: -5 },
      { ox: 0, dy: -4, h: 9, w: 3, d: 0, vx: 0 },
      { ox: 9, dy: 1, h: 7, w: 2, d: 0.1, vx: 5 }
    ];
    for (const S of r) {
      const L = l((n - S.d) / 0.72, 0, 1);
      if (L <= 0.02 || L >= 0.96) continue;
      const w = Math.sin(L * Math.PI) * 10 * V, H = Math.round(O + S.ox + S.vx * L), k = Math.round(a + S.dy + 6 - w);
      m(H, k, Math.max(4, Math.round(S.h * V * (0.65 + 0.35 * M))), S.w);
    }
    n < 0.52 && B(e, O, a, Math.round(4 * V), d.GREEN.hi, d.K0), J(e, O, b - 2, Math.round(14 * V), 4, n, d, d.GREEN);
  }
  function q(e, f, o, n, V, D, d, O, b, a, M, m = "thermal_flame") {
    if (d <= 0 || d >= 1) return;
    const r = Math.round(f + D * 12), S = Math.round(o - 4), L = Math.round(n), w = Math.round(V - 2), H = l(d / 0.62, 0, 1), k = (_) => ({
      x: Math.round(u(r, L, y(_))),
      y: Math.round(u(S, w, y(_)) - Math.sin(_ * Math.PI) * 5)
    });
    if (d < 0.42 && I(e, r - D * 2, S, D, d / 0.42, a, M), H < 0.96)
      for (let _ = 7; _ >= 1; _--) {
        const R = l(H - _ * 0.055, 0, 1);
        if (R <= 0.02) continue;
        const h = k(R), E = _ <= 2 ? 3 : _ <= 4 ? 2 : 1, g = h.y + Math.round(Math.sin(R * 22 + _) * 1.5);
        e.fillStyle = a.K0, e.fillRect(h.x - 1, g - (E >> 1) - 1, E + 2, E + 2), e.fillStyle = _ <= 2 ? a.K3 : _ <= 4 ? M.hi : M.mid, e.fillRect(h.x, g - (E >> 1), E, E);
      }
    if (H < 0.96) {
      const _ = k(H), R = _.x, h = _.y;
      if (m === "cryo_shard") {
        for (let E = -7; E <= 7; E++) {
          const g = R + D * E, K = E < 0 ? Math.max(0, Math.floor((7 + E) * 0.55)) : Math.max(0, Math.floor((7 - E) * 0.65));
          e.fillStyle = a.K0, e.fillRect(g, h - K - 1, 1, K * 2 + 3), e.fillStyle = M.mid, e.fillRect(g, h - K, 1, K * 2 + 1), e.fillStyle = M.hi, e.fillRect(g, h - K, 1, Math.max(1, K)), Math.abs(E) <= 4 && (e.fillStyle = a.K3, e.fillRect(g, h, 1, 1));
        }
        B(e, R - D * 3, h - 4, 2, a.K3, a.K0);
      } else if (m === "caustic_mist")
        Z(e, R, h, 4.5 * O, a, a.GREEN), Z(e, R - D * 5, h - 3, 2, a, a.GREEN), Z(e, R - D * 4, h + 4, 2, a, a.GREEN);
      else if (m === "shadow_void")
        e.fillStyle = a.K0, e.fillRect(R - 6, h - 5, 13, 11), e.fillRect(R - 5, h - 6, 11, 13), e.fillStyle = M.hi, e.fillRect(R - 5, h - 4, 11, 9), e.fillRect(R - 4, h - 5, 9, 11), e.fillStyle = M.dark, e.fillRect(R - 4, h - 3, 9, 7), e.fillStyle = a.K0, e.fillRect(R - 2, h - 2, 5, 5), e.fillStyle = a.K3, e.fillRect(R + D, h - 1, 2, 3);
      else if (m === "holy_light")
        G(e, R - D * 8, h, R + D * 7, h, a.K0, 5), G(e, R - D * 7, h, R + D * 6, h, a.GOLD.mid, 3), G(e, R - D * 6, h, R + D * 7, h, a.K3, 1), e.fillStyle = a.K0, e.fillRect(R - D * 6 - 1, h - 5, 5, 11), e.fillStyle = a.GOLD.hi, e.fillRect(R - D * 6, h - 4, 3, 9), e.fillStyle = a.K3, e.fillRect(R - D * 5, h - 3, 1, 7);
      else {
        const E = Math.max(4, Math.round(5 * O));
        e.fillStyle = a.K0, e.fillRect(R - E - 1, h - E, E * 2 + 3, E * 2 + 1), e.fillRect(R - E, h - E - 1, E * 2 + 1, E * 2 + 3), e.fillStyle = M.mid, e.fillRect(R - E, h - E, E * 2 + 1, E * 2 + 1), e.fillStyle = a.GOLD.mid, e.fillRect(R - E + 1, h - E + 1, E * 2 - 1, E * 2 - 1), e.fillStyle = a.GOLD.hi, e.fillRect(R - 2, h - 2, 5, 5), e.fillStyle = a.K3, e.fillRect(R - 1 + D, h - 1, 3, 3), e.fillStyle = a.K0, e.fillRect(R - D * (E + 5), h - 3, 5, 2), e.fillRect(R - D * (E + 4), h + 2, 5, 2), e.fillStyle = M.hi, e.fillRect(R - D * (E + 4), h - 3, 4, 1), e.fillRect(R - D * (E + 3), h + 2, 4, 1);
      }
    } else {
      const _ = l((d - 0.58) / 0.42, 0, 1);
      J(e, L, w + 2, Math.round(18 * O), 6, _, a, M), _ < 0.52 && (B(e, L, w, Math.round(6 * O), a.K3, a.K0), J(e, L, w + 2, Math.round(11 * O), 4, _ / 0.52, a, a.GOLD));
    }
  }
  function z(e, f, o, n, V, D, d) {
    if (V <= 0 || V >= 1) return;
    const O = Math.round(f), b = Math.round(o), a = b - 16, M = V > 0.55 ? 1 - (V - 0.55) / 0.45 : 1, m = T(D ^ 26369);
    if (V < 0.22) {
      const L = 1 - V / 0.22;
      F(
        e,
        O,
        a,
        Math.max(4, Math.round((n + 5) * (0.5 + 0.6 * L))),
        0.95,
        d.K3,
        d.GOLD.hi
      ), B(e, O, a, Math.round(6 * L + 2), d.K3, d.K0);
    }
    J(
      e,
      O,
      b - 2,
      Math.round(n * 2.5),
      Math.round(n * 0.62),
      V,
      d,
      d.GOLD
    ), X(
      e,
      O - n - 4,
      b - 2,
      (n + 4) * 2,
      3,
      Math.round(M * 12),
      d.K0
    );
    const r = y(V), S = [
      { ox: 0, oy: -6 - r * 18, r: 5 + r * 7, c1: d.K1, c2: d.K0 },
      { ox: -7, oy: -4 - r * 13, r: 4 + r * 5, c1: d.K2, c2: d.K1 },
      { ox: 7, oy: -5 - r * 14, r: 4 + r * 5, c1: d.K1, c2: d.K0 }
    ];
    for (const L of S)
      F(e, O + L.ox, b + L.oy, L.r, M * 0.88, L.c1, L.c2);
    for (let L = 0; L < 10; L++) {
      const w = -Math.PI * 0.15 - m() * Math.PI * 0.7, H = 16 + m() * 24, k = Math.round(O + Math.cos(w) * H * V), _ = Math.round(a + Math.sin(w) * H * V + 24 * V * V);
      _ <= b + 1 && (e.fillStyle = d.K0, e.fillRect(k - 1, _ - 1, 3, 3), e.fillStyle = L % 3 === 0 ? d.GOLD.hi : d.RED.mid, e.fillRect(k, _, L % 3 === 0 ? 2 : 1, 1));
    }
  }
  function $(e, f, o, n, V, D, d, O, b, a) {
    var g, K;
    if (D <= 0 || D >= 1) return;
    const M = Math.round(f), m = Math.round(o), r = D < 0.22 ? A(D / 0.22) : D > 0.68 ? 1 - (D - 0.68) / 0.32 : 1;
    if (r <= 0.14) return;
    const S = Math.floor(D * 12 + (d & 7)) % 4, L = ((g = O.ELEM_RAMPS) == null ? void 0 : g.fire) ?? {
      core: O.K3,
      hi: (a ?? O.GOLD).hi,
      mid: b.mid,
      dark: b.dark,
      outline: O.K0
    }, w = L.outline || ((K = O.OUTLINE) == null ? void 0 : K.warm) || O.K0, H = (Y, W, U, v, P) => {
      const N = Math.max(5, Math.round(U)), Q = Math.max(2, Math.round(v));
      for (let C = 0; C < N; C++) {
        const ie = C / Math.max(1, N - 1), x = ie < 0.28 ? 0.72 + ie / 0.28 * 0.28 : (1 - (ie - 0.28) / 0.72) ** 0.82, te = Math.max(0, Math.round(Q * x)), ne = Math.round(Y + (ie > 0.45 ? P * ((ie - 0.45) / 0.55) : 0)), fe = W - C;
        e.fillStyle = w, e.fillRect(ne - te - 1, fe, te * 2 + 3, 1), e.fillStyle = ie > 0.72 ? L.dark : L.mid, e.fillRect(ne - te, fe, te * 2 + 1, 1);
        const oe = Math.max(0, Math.round(te * 0.68));
        ie < 0.74 && oe >= 1 && (e.fillStyle = L.hi, e.fillRect(ne - oe, fe, oe * 2 + 1, 1));
        const ce = Math.max(0, Math.round(te * 0.38));
        ie < 0.46 && ce >= 1 && (e.fillStyle = L.core, e.fillRect(ne - ce, fe, ce * 2 + 1, 1));
      }
      e.fillStyle = w, e.fillRect(Y - Q, W + 1, Q * 2 + 1, 1);
    }, k = Math.min(20, Math.max(11, Math.round(n * 0.72 * r))), _ = Math.min(7, Math.max(4, Math.round(V * 0.85 * r))), R = S % 2 === 0 ? -2 : -1, h = S === 1 ? 1 : S === 3 ? -1 : 0, E = S % 2 === 0 ? 1 : 2;
    if (H(M - _ - 1, m - 1, k * 0.68, _ * 0.7, R), H(M + _ + 1, m - 1, k * 0.74, _ * 0.72, E), H(M, m, k, _, h), r > 0.35) {
      const Y = [
        [0, -4],
        [1, 4]
      ];
      for (const [W, U] of Y) {
        const v = (D * 1.8 + W * 0.45) % 1, P = M + U + (W === 0 ? R : E), N = Math.round(m - k - 2 - v * 8);
        e.fillStyle = w, e.fillRect(P - 1, N - 1, 4, 4), e.fillStyle = W === 0 ? L.hi : L.core, e.fillRect(P, N, 2, 2);
      }
    }
  }
  function p(e, f, o, n, V, D, d, O, b = !1, a = 0.45, M = {}) {
    const m = l(a, 0, 1);
    if (m <= 0.01 || m >= 0.99) return;
    const r = n - f, S = V - o, L = Math.hypot(r, S);
    if (L < 2) return;
    const w = -S / L, H = r / L, k = r / L, _ = S / L, R = T(D ^ 37351), h = M.segs || l(Math.round(L / 10), 4, 8), E = (M.amp || l(L * 0.14, 3.5, 9.5)) * (b ? 1.18 : 1), g = [{ x: Math.round(f), y: Math.round(o) }];
    for (let x = 1; x < h; x++) {
      const te = x / h, ne = Math.sin(te * Math.PI), oe = (x % 2 === 1 ? 1 : -1) * (R() < 0.18 ? -1 : 1) * (0.45 + R() * 0.65) * E * (0.45 + 0.55 * ne), ce = (R() - 0.5) * (L / h) * 0.28;
      g.push({
        x: Math.round(f + r * te + w * oe + k * ce),
        y: Math.round(o + S * te + H * oe + _ * ce)
      });
    }
    g.push({ x: Math.round(n), y: Math.round(V) });
    const K = m < 0.22 ? A(m / 0.22) : 1, Y = m > 0.64 ? l((m - 0.64) / 0.36, 0, 1) : 0, W = Math.max(1, Math.ceil((g.length - 1) * K)), U = m >= 0.16 && m <= 0.58, v = Y > 0.45 ? 1 : b && U ? 4 : 3, P = Y > 0.35 ? 1 : b && U ? 3 : 2, N = [], Q = M.branches !== void 0 ? M.branches : b ? 3 : 2;
    if (Q > 0 && K > 0.45 && Y < 0.72)
      for (let x = 0; x < Q; x++) {
        const te = 1 + Math.floor((x + 0.5) / Q * Math.max(1, g.length - 2));
        if (te >= W || te >= g.length - 1) continue;
        const ne = g[te];
        if (!ne) continue;
        const fe = (x + (D & 1)) % 2 === 0 ? 1 : -1, oe = (6 + R() * 8) * (b ? 1.2 : 0.95) * (1 - Y * 0.45), ce = {
          x: Math.round(ne.x + (k * 0.55 + w * fe * 0.85) * (oe * 0.52)),
          y: Math.round(ne.y + (_ * 0.55 + H * fe * 0.85) * (oe * 0.52))
        }, Se = {
          x: Math.round(
            ce.x + (k * 0.82 + w * fe * 0.55) * (oe * 0.58) + (R() - 0.5) * 3
          ),
          y: Math.round(
            ce.y + (_ * 0.82 + H * fe * 0.55) * (oe * 0.58) + (R() - 0.5) * 3
          )
        };
        N.push([ne, ce, Se]);
      }
    const C = (x) => Y <= 0.15 || (D + x * 13) % 7 / 7 >= Y * 0.85;
    for (let x = 0; x < W; x++) {
      if (!C(x)) continue;
      const te = g[x], ne = g[x + 1];
      !te || !ne || G(e, te.x, te.y, ne.x, ne.y, d.K0, v);
    }
    for (const [x, te, ne] of N)
      G(e, x.x, x.y, te.x, te.y, d.K0, 3), G(e, te.x, te.y, ne.x, ne.y, d.K0, 2);
    const ie = U ? O.hi : O.mid;
    for (let x = 0; x < W; x++) {
      if (!C(x)) continue;
      const te = g[x], ne = g[x + 1];
      !te || !ne || G(e, te.x, te.y, ne.x, ne.y, ie, P);
    }
    for (const [x, te, ne] of N)
      G(e, x.x, x.y, te.x, te.y, O.mid, 1), G(e, te.x, te.y, ne.x, ne.y, O.hi, 1);
    for (let x = 0; x < W; x++) {
      if (!C(x)) continue;
      const te = g[x], ne = g[x + 1];
      !te || !ne || (Y < 0.65 && G(e, te.x, te.y, ne.x, ne.y, d.K3, 1), x > 0 && U && x % 2 === 1 && (e.fillStyle = d.K3, e.fillRect(te.x, te.y, 1, 1), b && (e.fillStyle = O.hi, e.fillRect(te.x - 1, te.y, 1, 1), e.fillRect(te.x + 1, te.y, 1, 1), e.fillRect(te.x, te.y - 1, 1, 1), e.fillRect(te.x, te.y + 1, 1, 1))));
    }
    if (m < 0.22) {
      const x = g[W];
      x && B(e, x.x, x.y, b ? 4 : 3, d.K3, d.K0);
    } else if (U && !M.noEndSpark) {
      const x = g[g.length - 1];
      x && B(e, x.x, x.y, b ? 4 : 2, m < 0.4 ? d.K3 : O.hi, d.K0);
    }
    if (Y > 0.15)
      for (let x = 0; x < (b ? 5 : 3); x++) {
        const te = g[1 + Math.floor(R() * Math.max(1, g.length - 2))];
        if (!te) continue;
        const ne = te.x + Math.round((R() - 0.5) * 10), fe = te.y + Math.round((R() - 0.5) * 10);
        e.fillStyle = d.K0, e.fillRect(ne - 1, fe - 1, 3, 3), e.fillStyle = x % 2 === 0 ? d.K3 : O.hi, e.fillRect(ne, fe, 1, 1);
      }
  }
  function c(e, f, o, n, V, D, d, O, b, a, M, m, r = 3, S = "") {
    var K;
    if (d <= 0 || d >= 1) return;
    const L = S || "spell_crescent", w = l(r, 3, 4), H = Math.round(f + D * 11), k = Math.round(o - 4), _ = Math.round(n), R = Math.round(V - 2), h = l((Math.min(k, R) - 4) / 22, 0.45, 1), E = (K = e == null ? void 0 : e.canvas) != null && K.height ? e.canvas.height : 56;
    d < 0.48 && I(e, H - D * 2, k, D, d / 0.48, M, m);
    const g = [
      {
        syOff: Math.round(-9 * h),
        eyOff: Math.round(-6 * h),
        arc: Math.round(15 * h),
        d: 0
      },
      {
        syOff: Math.round(6 * h),
        eyOff: Math.round(4 * h),
        arc: Math.round(-10 * h),
        d: 0.09
      },
      { syOff: -2, eyOff: 0, arc: Math.round(5 * h), d: 0.17 },
      { syOff: Math.round(-11 * h), eyOff: 2, arc: Math.round(19 * h), d: 0.25 }
    ];
    for (let Y = 0; Y < w; Y++) {
      const W = g[Y];
      if (!W) continue;
      const U = l((d - W.d) / 0.58, 0, 1);
      if (U <= 0 || U >= 1) continue;
      const v = l(U / 0.72, 0, 1), P = (N) => {
        const Q = y(N);
        return {
          x: Math.round(u(H, _, Q)),
          y: l(
            Math.round(u(k + W.syOff, R + W.eyOff, Q) - Math.sin(N * Math.PI) * W.arc),
            3,
            E - 4
          )
        };
      };
      for (let N = 5; N >= 1; N--) {
        const Q = l(v - N * 0.06, 0, 1);
        if (Q <= 0.02) continue;
        const C = P(Q);
        e.fillStyle = N <= 2 ? M.K3 : N <= 4 ? m.hi : m.dark, e.fillRect(C.x, C.y, N <= 2 ? 2 : 1, 1);
      }
      if (v < 0.96) {
        const N = P(v), Q = P(Math.max(0, v - 0.08)), C = N.x - Q.x, ie = N.y - Q.y, x = Math.hypot(C, ie) || 1, te = C / x, ne = ie / x, fe = -ne, oe = te;
        if (b === "caustic_mist")
          Z(e, N.x, N.y, 3, M, M.GREEN);
        else if (L === "spell_star")
          j(e, N.x, N.y, 3, M, m.hi, m.mid, M.K3), B(e, N.x, N.y, 4, M.K3, M.K0);
        else if (L === "spell_icicle") {
          const ce = Math.round(N.x - te * 6), Se = Math.round(N.y - ne * 6), Ee = Math.round(N.x + te * 5), de = Math.round(N.y + ne * 5);
          G(e, ce, Se, Ee, de, M.K0, 5), G(e, ce, Se, Ee, de, m.mid, 3), G(
            e,
            Math.round(ce + fe),
            Math.round(Se + oe),
            Ee,
            de,
            m.hi,
            1
          ), G(e, N.x, N.y, Ee, de, M.K3, 1);
        } else {
          const ce = Math.round(N.x + te * 4), Se = Math.round(N.y + ne * 4), Ee = Math.round(N.x - te * 4 + fe * 4), de = Math.round(N.y - ne * 4 + oe * 4), Re = Math.round(N.x - te * 4 - fe * 4), he = Math.round(N.y - ne * 4 - oe * 4);
          G(e, Ee, de, ce, Se, M.K0, 4), G(e, Re, he, ce, Se, M.K0, 4), G(e, Ee, de, ce, Se, m.mid, 2), G(e, Re, he, ce, Se, m.mid, 2), G(
            e,
            Math.round((Ee + ce) * 0.5),
            Math.round((de + Se) * 0.5),
            ce,
            Se,
            M.K3,
            1
          ), G(
            e,
            Math.round((Re + ce) * 0.5),
            Math.round((he + Se) * 0.5),
            ce,
            Se,
            M.K3,
            1
          ), e.fillStyle = M.K3, e.fillRect(ce, Se, 2, 2);
        }
      } else {
        const N = l((U - 0.72) / 0.28, 0, 1);
        B(
          e,
          _,
          R + W.eyOff,
          Math.max(2, Math.round((4 - N * 2) * O)),
          M.K3,
          M.K0
        );
      }
    }
  }
  function i(e, f, o, n, V, D, d, O) {
    var m, r;
    if (n < 3) return;
    const b = ((m = d.ELEM_RAMPS) == null ? void 0 : m.ice) ?? {
      core: d.K3,
      hi: O.hi,
      mid: O.mid,
      dark: O.dark,
      outline: d.K0
    }, a = b.outline || ((r = d.OUTLINE) == null ? void 0 : r.cool) || d.K0, M = (S, L, w, H, k) => {
      if (w < 3) return;
      for (let h = 0; h < w; h++) {
        const E = h / w, g = Math.max(0, Math.round(H * (1 - E))), K = Math.round(S + k * E), Y = Math.round(L - h);
        e.fillStyle = a, e.fillRect(K - g - 1, Y, 1, 1), e.fillRect(K + g + 1, Y, 1, 1);
        for (let W = -g; W <= g; W++)
          e.fillStyle = W === -g && h > 2 && h < w - 2 ? b.core : W < 0 ? b.hi : W === 0 ? b.mid : b.dark, e.fillRect(K + W, Y, 1, 1);
      }
      const _ = Math.round(S + k), R = Math.round(L - w);
      e.fillStyle = a, e.fillRect(_ - 1, R - 1, 3, 2), e.fillStyle = b.core, e.fillRect(_, R, 1, 1);
    };
    X(e, Math.round(f - 10), Math.round(o - 2), 20, 3, 9, b.dark), M(f - 6, o, Math.round(n * 0.62), Math.max(2, V - 1), -3), M(f + 6, o, Math.round(n * 0.56), Math.max(2, V - 1), 4), M(f, o, n, V, D), n >= 10 && B(
      e,
      Math.round(f + D * 0.7),
      Math.round(o - n * 0.72),
      2,
      b.core,
      a
    );
  }
  return {
    drawCqMagicCircle: I,
    drawCqBubble: Z,
    drawCqToxicSplash: t,
    drawArcaneBolt: q,
    drawSmokeBlast: z,
    drawFlamePillar: $,
    drawAngularLightning: p,
    drawSpellBarrage: c,
    drawFrostSpike: i
  };
}
function Ln(s) {
  const {
    clamp: l,
    lerp: u,
    easeInQuad: y,
    easeOutExpo: A,
    drawCenteredPxLine: T,
    drawPixelSpark: X,
    drawShockRing: G,
    drawWith1pxRim: B
  } = s;
  function j(t, q, z, $, p, c, i, e, f, o, n = !1, V = "") {
    if (c <= 0 || c >= 1) return;
    const D = c < 0.42 ? A(c / 0.42) : c < 0.74 ? 1 : 1 - y((c - 0.74) / 0.26);
    if ((c > 0.8 ? 1 - (c - 0.8) / 0.2 : 1) <= 0.08) return;
    const O = Math.round(q + i * 8), b = Math.round(z + 1), a = Math.round($ + i * Math.round((n ? 6 : 8) * e)), M = Math.round(p - 1), m = Math.round(u(O + i * 8, a, D)), r = Math.round(u(b, M, D));
    if (n) {
      const h = V || "rapier_cup";
      if (h === "rapier_dagger") {
        const g = [
          { dy: -5, d: 0, len: 13 },
          { dy: 4, d: 0.16, len: 14 }
        ];
        for (const K of g) {
          const Y = l((c - K.d) / 0.62, 0, 1);
          if (Y <= 0 || Y >= 1) continue;
          const W = Y < 0.42 ? A(Y / 0.42) : 1 - y((Y - 0.42) / 0.58), U = Math.round(u(O + i * 8, a + i * 2, W)), v = M + K.dy, P = U - i * Math.round(K.len * e), N = Math.min(P, U), Q = Math.abs(U - P);
          t.fillStyle = f.K0, t.fillRect(N - 1, v - 2, Q + 3, 5), t.fillStyle = f.K2, t.fillRect(N, v, Q, 2), t.fillStyle = f.K3, t.fillRect(N, v - 1, Q, 1), t.fillStyle = o.hi, t.fillRect(U - i * 3, v, 3, 1), t.fillStyle = f.K0, t.fillRect(P - 1, v - 3, 3, 7), t.fillRect(P - i * 4, v - 1, 5, 3), t.fillStyle = f.GOLD.mid, t.fillRect(P, v - 2, 1, 5), t.fillStyle = f.K1, t.fillRect(P - i * 3, v, 3, 1), Y > 0.18 && Y < 0.7 && X(t, U + i, v, Y < 0.4 ? 3 : 2, f.K3, f.K0);
        }
        return;
      }
      if (h === "rapier_estoc") {
        const g = m - i * Math.round(28 * e), K = Math.min(g, m), Y = Math.abs(m - g);
        if (c >= 0.14 && c < 0.74) {
          const W = l((c - 0.14) / 0.6, 0, 1), U = m - i * Math.round(6 + W * 6), v = Math.max(3, Math.round((3 + W * 7) * e));
          for (let P = 0; P < 12; P++) {
            const N = P / 12 * Math.PI * 2;
            t.fillStyle = Math.cos(N) * i > 0 ? o.hi : f.K2, t.fillRect(
              Math.round(U + Math.cos(N) * 2),
              Math.round(r + Math.sin(N) * v),
              1,
              1
            );
          }
        }
        t.fillStyle = f.K0, t.fillRect(K - 1, r - 2, Y + 3, 5), t.fillStyle = f.K1, t.fillRect(K, r + 1, Y, 1), t.fillStyle = f.K2, t.fillRect(K, r, Y, 1), t.fillStyle = f.K3, t.fillRect(K, r - 1, Y, 1), t.fillStyle = o.hi, t.fillRect(m - i * 4, r, 5, 1), t.fillStyle = f.K0, t.fillRect(g - 2, r - 5, 5, 11), t.fillStyle = f.GOLD.mid, t.fillRect(g - 1, r - 4, 3, 9), t.fillStyle = f.GOLD.hi, t.fillRect(g, r - 4, 1, 9), t.fillStyle = f.K0, t.fillRect(g - i * 5, r - 2, 5, 5), t.fillStyle = f.K3, t.fillRect(g - i * 4, r - 1, 3, 3), c > 0.18 && c < 0.72 && X(t, m + i * 2, r, 4, f.K3, f.K0);
        return;
      }
      const E = [
        { dy: -5, d: 0, len: 20 },
        { dy: 4, d: 0.14, len: 22 },
        { dy: -1, d: 0.28, len: 25 }
      ];
      for (const g of E) {
        const K = l((c - g.d) / 0.56, 0, 1);
        if (K <= 0 || K >= 1) continue;
        const Y = K < 0.45 ? A(K / 0.45) : 1 - y((K - 0.45) / 0.55), W = Math.round(u(O + i * 6, a, Y)), U = M + g.dy, v = W - i * Math.round(g.len * e);
        T(t, v, U, W, U, f.K0, 3), T(t, v, U, W, U, f.K3, 1), t.fillStyle = o.hi, t.fillRect(W - i * 3, U, 4, 1), t.fillStyle = f.K0, t.fillRect(v - 2, U - 3, 4, 7), t.fillStyle = f.GOLD.hi, t.fillRect(v - 1, U - 2, 2, 5), t.fillStyle = f.K0, t.fillRect(v - i, U - 1, 1, 3), t.fillStyle = f.K3, t.fillRect(v - i * 3, U, 2, 1), K > 0.2 && K < 0.72 && X(t, W + i, U, K < 0.42 ? 3 : 2, f.K3, f.K0);
      }
      return;
    }
    const S = V || "spear_willow", L = Math.max(26, Math.round((S === "spear_lance" ? 38 : 36) * e)), w = m - i * L;
    if (c >= 0.14 && c < 0.78) {
      const h = l((c - 0.14) / 0.64, 0, 1), E = S === "spear_lance" ? [
        { off: 6, rMax: 11, col: f.K3 },
        { off: 15, rMax: 8, col: o.hi },
        { off: 24, rMax: 5, col: f.GOLD.hi }
      ] : [
        { off: 7, rMax: 9, col: f.K3 },
        { off: 16, rMax: 6, col: o.hi }
      ];
      for (const g of E) {
        const K = m - i * Math.round(g.off + h * 5), Y = Math.max(3, Math.round((3 + h * g.rMax) * e));
        for (let W = 0; W < 14; W++) {
          const U = W / 14 * Math.PI * 2, v = Math.round(K + Math.cos(U) * 2), P = Math.round(r + Math.sin(U) * Y);
          h > 0.6 && (W & 1) === 1 || (t.fillStyle = f.K0, t.fillRect(v, P + 1, 1, 1), t.fillStyle = Math.cos(U) * i > 0 ? g.col : f.K2, t.fillRect(v, P, 1, 1));
        }
      }
    }
    if (S === "spear_lance") {
      const h = w + i * 8, E = Math.max(16, Math.abs(m - h));
      T(t, w, r, h, r, f.K0, 4), T(t, w, r, h, r, f.GOLD.dark, 2);
      for (let g = 0; g <= E; g++) {
        const K = g / E, Y = Math.max(0, Math.round((1 - K) * 4)), W = h + i * g;
        t.fillStyle = f.K0, t.fillRect(W, r - Y - 1, 1, Y * 2 + 3), t.fillStyle = (g >> 1) % 3 === 0 ? o.mid : f.K2, t.fillRect(W, r - Y, 1, Y * 2 + 1), t.fillStyle = f.K3, t.fillRect(W, r - Y, 1, Math.max(1, Y));
      }
      t.fillStyle = f.K0, t.fillRect(h - 2, r - 6, 5, 13), t.fillStyle = f.GOLD.mid, t.fillRect(h - 1, r - 5, 3, 11), t.fillStyle = f.GOLD.hi, t.fillRect(h + (i > 0 ? 1 : -1), r - 5, 1, 11), c >= 0.18 && c < 0.72 && X(t, m + i * 2, r, Math.max(3, Math.round(5 * e)), f.K3, f.K0);
      return;
    }
    const H = m - i * 10;
    if (T(t, w, r, H, r, f.K0, 3), t.fillStyle = f.GOLD.dark, t.fillRect(Math.min(w, H), r, Math.abs(H - w), 1), t.fillStyle = f.K3, t.fillRect(Math.min(w, H), r - 1, Math.abs(H - w), 1), t.fillStyle = f.GOLD.hi, t.fillRect(H - i, r - 1, 2, 3), S === "spear_halberd") {
      const h = H + i * 2;
      for (const g of [-1, 1])
        t.fillStyle = f.K0, t.fillRect(h - i * 3, r + g * 2 - (g < 0 ? 5 : 0), 7, 6), t.fillStyle = f.K2, t.fillRect(h - i * 2, r + g * 2 - (g < 0 ? 3 : 0), 4, 4), t.fillStyle = f.K3, t.fillRect(h + i, r + g * 3 - (g < 0 ? 3 : 0), 2, 4), t.fillStyle = o.hi, t.fillRect(h + i * 2, r + g * 5, 1, 2);
      const E = [1, 1, 2, 2, 1, 1, 1, 1, 0, 0];
      for (let g = 0; g < E.length; g++) {
        const K = H + i * (g + 1), Y = E[g] ?? 0;
        t.fillStyle = f.K0, t.fillRect(K, r - Y - 1, 1, Y * 2 + 3), t.fillStyle = f.K2, t.fillRect(K, r, 1, Y + 1), t.fillStyle = f.K3, t.fillRect(K, r - Y, 1, Y + 1);
      }
      c >= 0.18 && c < 0.72 && X(t, m + i * 2, r, Math.max(2, Math.round(4 * e)), f.K3, f.K0);
      return;
    }
    const k = Math.round(Math.sin(c * 18) * 1.2), _ = H - i * 2;
    t.fillStyle = f.K0, t.fillRect(_ - i * 4, r + 1, 6, 3), t.fillStyle = o.mid, t.fillRect(_ - i * 3, r + 1, 4, 2), t.fillStyle = o.hi, t.fillRect(_ - i * 5, r + 2 + k, 3, 1);
    const R = [1, 2, 2, 3, 2, 2, 1, 1, 1, 0];
    for (let h = 0; h < R.length; h++) {
      const E = H + i * (h + 1), g = R[h] ?? 0;
      t.fillStyle = f.K0, t.fillRect(E, r - g - 1, 1, g * 2 + 3);
    }
    for (let h = 0; h < R.length; h++) {
      const E = H + i * (h + 1), g = R[h] ?? 0;
      t.fillStyle = f.K2, t.fillRect(E, r, 1, g + 1), t.fillStyle = f.K3, t.fillRect(E, r - g, 1, g + 1), h >= 7 && (t.fillStyle = o.hi, t.fillRect(E, r, 1, 1));
    }
    c >= 0.18 && c < 0.72 && X(
      t,
      m + i * 2,
      r,
      Math.max(2, Math.round((c < 0.4 ? 4 : 2) * e)),
      f.K3,
      f.K0
    );
  }
  function F(t, q, z, $, p, c, i, e, f = "") {
    if (p <= 0 || p >= 1) return;
    const o = f || "fist_gauntlet", n = Math.round(q), V = Math.round(z), D = p < 0.42 ? A(p / 0.42) : p < 0.65 ? 1 : 1 - y((p - 0.65) / 0.35), d = Math.round(n - $ * Math.round((1 - D) * 16 + 4)), O = V;
    if (p >= 0.14) {
      const b = l((p - 0.14) / 0.86, 0, 1), a = 1 - b, M = o === "fist_monk" ? [
        { d: 0, rx: 5, ry: 13, col: i.K3 },
        { d: 5, rx: 4, ry: 10, col: i.GOLD.hi },
        { d: 10, rx: 3, ry: 7, col: e.hi }
      ] : [
        { d: 0, rx: 4, ry: 11, col: i.K3 },
        { d: 5, rx: 3, ry: 8, col: e.hi }
      ];
      for (const m of M) {
        const r = Math.max(2, Math.round((m.rx + b * 6) * c)), S = Math.max(4, Math.round((m.ry + b * 9) * c)), L = n + $ * Math.round(m.d + b * 5);
        for (let w = -6; w <= 6; w++) {
          const H = ($ > 0 ? 0 : Math.PI) + w * 0.22, k = Math.round(L + Math.cos(H) * r), _ = Math.round(V + Math.sin(H) * S);
          a < 0.55 && (w & 1) === 0 || (t.fillStyle = i.K0, t.fillRect(k - 1, _ - 1, 3, 3), t.fillStyle = a > 0.45 ? m.col : i.K2, t.fillRect(k, _, 1, 1));
        }
      }
    }
    if (p < 0.82)
      if (o === "fist_monk") {
        const M = d - 3, m = O - 4, r = $ > 0 ? M - 5 : M + 7;
        t.fillStyle = i.K0, t.fillRect(r - 1, m + 1, 7, 7), t.fillStyle = i.K3, t.fillRect(r, m + 2, 5, 5), t.fillStyle = i.K2, t.fillRect(r + 1, m + 2, 1, 5), t.fillRect(r + 3, m + 2, 1, 5), t.fillStyle = i.K0, t.fillRect(M - 1, m, 9, 9), t.fillRect(M, m - 1, 7, 11), t.fillStyle = i.GOLD.hi, t.fillRect(M, m, 7, 9), t.fillStyle = i.K3, t.fillRect($ > 0 ? M + 7 - 2 : M, m + 1, 2, 7), t.fillStyle = e.mid, t.fillRect(M + 2, m + 3, 3, 3);
      } else {
        const M = d - 4, m = O - 3, r = $ > 0 ? M - 4 : M + 9;
        t.fillStyle = i.K0, t.fillRect(r - 1, m, 6, 7), t.fillStyle = e.dark, t.fillRect(r, m + 1, 4, 5), t.fillStyle = e.hi, t.fillRect(r + ($ > 0 ? 2 : 1), m + 1, 1, 5), t.fillStyle = i.K0, t.fillRect(M - 1, m, 11, 7), t.fillRect(M, m - 1, 9, 9), t.fillStyle = o === "fist_claw" ? i.K1 : i.K2, t.fillRect(M, m, 9, 7), t.fillStyle = i.K3, t.fillRect(M + 1, m, 7, 2);
        const S = $ > 0 ? M + 9 - 2 : M + 1;
        if (t.fillStyle = i.K0, t.fillRect(S, m + 2, 1, 1), t.fillRect(S, m + 4, 1, 1), t.fillStyle = i.K3, t.fillRect($ > 0 ? M + 9 - 1 : M, m + 1, 1, 5), o === "fist_claw") {
          const L = $ > 0 ? M + 9 : M - 1, w = [
            [-2, 6],
            [0, 8],
            [2, 6]
          ];
          for (const [H, k] of w) {
            const _ = L + $ * k;
            T(t, L, O + H, _, O + H, i.K0, 3), T(t, L, O + H, _, O + H, i.K3, 1), t.fillStyle = e.hi, t.fillRect(_ - $, O + H, 2, 1);
          }
        }
      }
    p < 0.48 && X(t, n + $ * 2, V, Math.max(3, Math.round(5 * c)), i.K3, i.K0);
  }
  function J(t, q, z, $, p, c, i, e, f, o = !1) {
    var _;
    const n = Math.round(q), V = Math.round(z), D = Math.max(7, Math.round($)), d = Math.max(8, Math.round(p)), O = c > 0 ? Math.max(-D - 4, -Math.round(D * 0.38)) : -D - 4, b = c < 0 ? Math.min(D + 4, Math.round(D * 0.38)) : D + 4, a = i > 0.56 ? (i - 0.56) / 0.44 : 0, M = c * (o ? 3.8 : 2.7), m = c * (o ? -4.5 : -3.3), r = 1 / D, S = 1 / d, L = 1 / (D * 0.76), w = 1 / (d * 0.86), H = f.core || e.K3, k = f.outline || ((_ = e.OUTLINE) == null ? void 0 : _.ink) || e.K0;
    for (let R = -d - 2; R <= d + 2; R++) {
      const h = R * S;
      if (Math.abs(h) > 1.05) continue;
      const E = h * h, g = R * w * (R * w), K = V + R, Y = jt[(K % 4 + 4) % 4];
      if (Y)
        for (let W = O; W <= b; W++) {
          const U = (W - M) * r, v = U * U + E;
          if (v <= 1) {
            const P = (W - m) * L, N = P * P + g;
            if (N >= 0.82) {
              const Q = (Y[((n + W) % 4 + 4) % 4] ?? 0) * 0.0625;
              if (a > 0 && Q < a * 1.25) continue;
              v > 0.84 ? t.fillStyle = o ? H : Q > 0.25 ? f.hi : f.mid : N < 0.96 ? t.fillStyle = Q > 0.42 ? f.dark : k : v > 0.62 ? t.fillStyle = H : v > 0.42 ? t.fillStyle = f.hi : t.fillStyle = f.mid, t.fillRect(n + W, K, 1, 1);
            }
          }
        }
    }
  }
  function I(t, q, z, $, p, c, i, e, f, o = !1, n = "") {
    if (p <= 0.01 || p >= 0.78) return;
    const V = A(l(p / 0.54, 0, 1)), D = i === "blade_axe", d = i === "blade_saber", O = n === "sword_greatsword", b = n === "axe_scythe", a = n === "saber_katana", M = n === "saber_tangdao", m = Math.round(q - $ * Math.round((D || O ? 17 : 13) * c)), r = Math.round(z + Math.round((D ? 2 : 1) * c)), L = Math.round((b ? 27 : D ? 25 : O ? 28 : a || M ? 24 : d ? 21 : 23) * c), w = $ > 0 ? -Math.PI * 0.8 : -Math.PI * 0.2, H = $ > 0 ? Math.PI * 0.26 : Math.PI * 0.74, k = u(w, H, V), _ = Math.cos(k), R = Math.sin(k), h = -R * $, E = _ * $, g = Math.round(m + _ * Math.round(3 * c)), K = Math.round(r + R * Math.round(3 * c)), Y = Math.round(m + _ * L), W = Math.round(r + R * L);
    if (D) {
      const Ee = n || "axe_crescent";
      T(t, g, K, Y, W, e.K0, 3), T(
        t,
        g,
        K,
        Y,
        W,
        Ee === "axe_scythe" ? e.K2 : e.GOLD.dark,
        1
      );
      const de = Math.round(m + _ * (L - 4)), Re = Math.round(r + R * (L - 4));
      if (Ee === "axe_scythe") {
        const he = Math.round(de + h * 7 - _ * 1), Me = Math.round(Re + E * 7 - R * 1), _e = Math.round(de + h * 12 - _ * 6), ee = Math.round(Re + E * 12 - R * 6);
        T(t, de, Re, he, Me, e.K0, 5), T(t, he, Me, _e, ee, e.K0, 3), T(t, de, Re, he, Me, e.K2, 3), T(t, he, Me, _e, ee, e.K2, 1), T(
          t,
          Math.round(de - _),
          Math.round(Re - R),
          Math.round(he - _),
          Math.round(Me - R),
          e.K3,
          1
        ), T(
          t,
          Math.round(he - _),
          Math.round(Me - R),
          _e,
          ee,
          f.hi,
          1
        ), t.fillStyle = e.K0, t.fillRect(Y - 1, W - 1, 3, 3), t.fillStyle = e.GOLD.hi, t.fillRect(Y, W, 1, 1);
        return;
      }
      if (Ee === "axe_double") {
        for (const he of [-1, 1]) {
          for (let Me = -4; Me <= 4; Me++) {
            const _e = (Math.abs(Me) >= 3 ? 7 : 5) + (o ? 1 : 0), ee = Math.abs(Me) >= 3 ? 2 : 0, ae = Math.round(de + _ * (Me * 0.72) + h * ee * he), re = Math.round(Re + R * (Me * 0.72) + E * ee * he), se = Math.round(de + _ * (Me * 0.96) + h * _e * he), ge = Math.round(Re + R * (Me * 0.96) + E * _e * he);
            T(t, ae, re, se, ge, e.K0, 3);
          }
          for (let Me = -4; Me <= 4; Me++) {
            const _e = (Math.abs(Me) >= 3 ? 6 : 4) + (o ? 1 : 0), ee = Math.abs(Me) >= 3 ? 2 : 0, ae = Math.round(de + _ * (Me * 0.72) + h * ee * he), re = Math.round(Re + R * (Me * 0.72) + E * ee * he), se = Math.round(de + _ * (Me * 0.96) + h * _e * he), ge = Math.round(Re + R * (Me * 0.96) + E * _e * he);
            T(t, ae, re, se, ge, e.K2, 1), t.fillStyle = Math.abs(Me) <= 2 ? e.K3 : f.hi, t.fillRect(se, ge, 1, 1);
          }
        }
        t.fillStyle = e.GOLD.hi, t.fillRect(de, Re, 2, 2);
        return;
      }
      T(t, de, Re, Math.round(de - h * 4), Math.round(Re - E * 4), e.K0, 3), T(t, de, Re, Math.round(de - h * 4), Math.round(Re - E * 4), e.K3, 1);
      for (let he = -4; he <= 4; he++) {
        const Me = (Math.abs(he) >= 3 ? 8 : 6) + (o ? 1 : 0), _e = Math.abs(he) >= 3 ? 2 : 0, ee = Math.round(de + _ * (he * 0.7) + h * _e), ae = Math.round(Re + R * (he * 0.7) + E * _e), re = Math.round(de + _ * (he * 0.95) + h * Me), se = Math.round(Re + R * (he * 0.95) + E * Me);
        T(t, ee, ae, re, se, e.K0, 3);
      }
      for (let he = -4; he <= 4; he++) {
        const Me = (Math.abs(he) >= 3 ? 7 : 5) + (o ? 1 : 0), _e = Math.abs(he) >= 3 ? 2 : 0, ee = Math.round(de + _ * (he * 0.7) + h * _e), ae = Math.round(Re + R * (he * 0.7) + E * _e), re = Math.round(de + _ * (he * 0.95) + h * Me), se = Math.round(Re + R * (he * 0.95) + E * Me);
        T(t, ee, ae, re, se, e.K2, 1), t.fillStyle = Math.abs(he) <= 2 ? e.K3 : f.hi, t.fillRect(re, se, 1, 1), t.fillRect(Math.round(re + h * 0.6), Math.round(se + E * 0.6), 1, 1);
      }
      return;
    }
    if (d) {
      const Ee = n || "saber_scimitar";
      if (Ee === "saber_tangdao") {
        const ae = Math.round(g - _ * 5), re = Math.round(K - R * 5);
        T(t, ae, re, g, K, e.K0, 3), T(t, ae, re, g, K, e.RED.dark, 1), T(t, g, K, Y, W, e.K0, 4), T(t, g, K, Y, W, e.K2, 2), T(
          t,
          Math.round(g + h * 0.9),
          Math.round(K + E * 0.9),
          Y,
          W,
          e.K3,
          1
        );
        const se = Math.round(g - h * 2), ge = Math.round(K - E * 2), me = Math.round(g + h * 2), ye = Math.round(K + E * 2);
        T(t, se, ge, me, ye, e.K0, 3), T(t, se, ge, me, ye, e.GOLD.hi, 1);
        const we = Math.round(g + _ * 2), De = Math.round(K + R * 2);
        t.fillStyle = e.GOLD.mid, t.fillRect(we - 1, De - 1, 2, 2);
        return;
      }
      if (Ee === "saber_katana") {
        const ae = Math.round(g - _ * 6), re = Math.round(K - R * 6);
        T(t, ae, re, g, K, e.K0, 3), T(t, ae, re, g, K, e.K1, 1), t.fillStyle = e.K3, t.fillRect(
          Math.round((ae + g) * 0.5),
          Math.round((re + K) * 0.5),
          1,
          1
        );
        const se = Math.round((g + Y) * 0.5 + h * 1.5), ge = Math.round((K + W) * 0.5 + E * 1.5);
        T(t, g, K, se, ge, e.K0, 3), T(t, se, ge, Y, W, e.K0, 3), T(t, g, K, se, ge, e.K2, 1), T(
          t,
          Math.round(g + h * 0.8),
          Math.round(K + E * 0.8),
          Math.round(se + h * 0.8),
          Math.round(ge + E * 0.8),
          e.K3,
          1
        ), T(t, se, ge, Y, W, e.K3, 1), t.fillStyle = e.K0, t.fillRect(g - 2, K - 2, 5, 5), t.fillStyle = e.GOLD.hi, t.fillRect(g - 1, K - 1, 3, 3), t.fillStyle = e.GOLD.dark, t.fillRect(g, K, 1, 1);
        return;
      }
      const de = Math.round((g + Y) * 0.5 + h * 3.4), Re = Math.round((K + W) * 0.5 + E * 3.4);
      T(t, g, K, de, Re, e.K0, 4), T(t, de, Re, Y, W, e.K0, 4), T(t, g, K, de, Re, e.K2, 2), T(t, de, Re, Y, W, e.K2, 2), T(
        t,
        Math.round(g + h),
        Math.round(K + E),
        Math.round(de + h),
        Math.round(Re + E),
        e.K3,
        1
      ), T(t, Math.round(de + h), Math.round(Re + E), Y, W, e.K3, 1);
      const he = Math.round(g - h * 3), Me = Math.round(K - E * 3), _e = Math.round(g + h * 3), ee = Math.round(K + E * 3);
      T(t, he, Me, _e, ee, e.K0, 3), T(t, he, Me, _e, ee, e.GOLD.hi, 1);
      return;
    }
    const U = n || "sword_knight", v = U === "sword_greatsword" ? 6 : U === "sword_broadsword" || o ? 5 : 4, P = U === "sword_greatsword" ? 4 : U === "sword_broadsword" || o ? 3 : 2, N = U === "sword_broadsword" ? 0.8 : U === "sword_greatsword" ? 0.76 : 0.68, Q = Math.round(u(g, Y, N)), C = Math.round(u(K, W, N));
    T(t, g, K, Q, C, e.K0, v), T(t, Q, C, Y, W, e.K0, 3), T(t, g, K, Q, C, e.K2, P), U === "sword_greatsword" ? (T(
      t,
      Math.round(g + h),
      Math.round(K + E),
      Math.round(Q + h),
      Math.round(C + E),
      e.K3,
      1
    ), T(
      t,
      Math.round(g - h),
      Math.round(K - E),
      Math.round(Q - h),
      Math.round(C - E),
      e.K3,
      1
    ), T(t, g, K, Q, C, e.K1, 1)) : T(t, g, K, Y, W, e.K3, 1);
    const ie = U === "sword_greatsword" ? 7 : U === "sword_broadsword" ? 5 : o ? 6 : 4, x = Math.round(g - h * ie), te = Math.round(K - E * ie), ne = Math.round(g + h * ie), fe = Math.round(K + E * ie);
    T(t, x, te, ne, fe, e.K0, 3), T(
      t,
      x,
      te,
      ne,
      fe,
      U === "sword_broadsword" ? e.K3 : e.GOLD.hi,
      1
    );
    const oe = U === "sword_greatsword" ? 6 : 3, ce = Math.round(g - _ * oe), Se = Math.round(K - R * oe);
    U === "sword_greatsword" && (T(t, ce, Se, g, K, e.K0, 3), T(t, ce, Se, g, K, e.GOLD.dark, 1)), t.fillStyle = e.K0, t.fillRect(ce - 1, Se - 1, 3, 3), t.fillStyle = e.GOLD.mid, t.fillRect(ce, Se, 1, 1);
  }
  function Z(t, q, z, $, p, c, i, e, f = 1, o = !1, n = !1, V = "") {
    const D = V || "hammer_maul", d = l(p / 0.56, 0, 1), O = A(d), b = Math.round(q - $ * (o ? 16 : 22) * c), a = Math.round(z - (o ? 26 : n ? 8 : 14) * c), M = Math.round((o ? 28 : 25) * c), m = n ? $ > 0 ? Math.PI * 0.32 : Math.PI * 0.68 : $ > 0 ? -Math.PI * (o ? 0.96 : 0.86) : -Math.PI * (o ? 0.04 : 0.14), r = n ? $ > 0 ? -Math.PI * 0.22 : Math.PI * 1.22 : $ > 0 ? 0.14 : Math.PI - 0.14, S = u(m, r, O), L = Math.round(b + Math.cos(S) * M), w = Math.round(a + Math.sin(S) * M);
    if (p < 0.72) {
      const H = p > 0.44 ? 1 - (p - 0.44) / 0.28 : 1, k = 12;
      for (let _ = 0; _ <= k; _++) {
        const R = _ / k, h = u(m, S, R), E = Math.round(b + Math.cos(h) * M), g = Math.round(a + Math.sin(h) * M), K = Math.max(1, Math.round((1.5 + R * 4.2) * c * H));
        t.fillStyle = i.K0, t.fillRect(E - K - 1, g - K - 1, K * 2 + 2, K * 2 + 2), t.fillStyle = R > 0.72 ? i.K3 : R > 0.38 ? e.hi : e.mid, t.fillRect(E - K, g - K, K * 2, K * 2);
      }
    }
    if (p < 0.8) {
      const H = Math.cos(S), k = Math.sin(S), _ = Math.abs(H) >= Math.abs(k) * 0.85;
      B(t, D === "hammer_holy" ? i.GOLD.hi : e.hi, (R) => {
        if (T(R, b, a, L, w, i.K0, 3), T(
          R,
          b,
          a,
          L,
          w,
          D === "hammer_holy" ? i.GOLD.mid : i.GOLD.dark,
          1
        ), R.fillStyle = i.K0, R.fillRect(b - 2, a - 2, 5, 5), R.fillStyle = i.GOLD.hi, R.fillRect(b - 1, a - 1, 3, 3), D === "hammer_mace") {
          const h = Math.max(4, Math.round(4.8 * c));
          R.fillStyle = i.K0, R.fillRect(L - h - 1, w - h + 1, h * 2 + 3, h * 2 - 1), R.fillRect(L - h + 1, w - h - 1, h * 2 - 1, h * 2 + 3), R.fillStyle = i.K1, R.fillRect(L - h, w - h + 1, h * 2 + 1, h * 2 - 1), R.fillStyle = i.K2, R.fillRect(L - h + 1, w - h, h * 2 - 1, h), R.fillStyle = i.K3, R.fillRect(L - 1, w - h + 1, 3, 2);
          const E = h + 2, g = [
            [0, -E],
            [0, E],
            [-E, 0],
            [E, 0],
            [-h, -h],
            [h, -h],
            [-h, h],
            [h, h]
          ];
          for (const [K, Y] of g)
            R.fillStyle = i.K0, R.fillRect(L + K - 1, w + Y - 1, 3, 3), R.fillStyle = K === 0 || Y === 0 ? i.K3 : e.hi, R.fillRect(L + K, w + Y, 1, 1);
        } else if (D === "hammer_holy") {
          const h = Math.round(_ ? 5.2 * c : 7.2 * c), E = Math.round(_ ? 7.2 * c : 5.2 * c);
          R.fillStyle = i.K0, R.fillRect(L - h - 1, w - E, h * 2 + 3, E * 2 + 1), R.fillRect(L - h, w - E - 1, h * 2 + 1, E * 2 + 3), R.fillStyle = i.GOLD.dark, R.fillRect(L - h, w - E, h * 2 + 1, E * 2 + 1), R.fillStyle = i.GOLD.mid, R.fillRect(L - h + 1, w - E + 1, h * 2 - 1, E * 2 - 1), R.fillStyle = i.GOLD.hi, R.fillRect(L - h + 1, w - E, h * 2 - 1, 2), R.fillStyle = i.K3, R.fillRect(L - 1, w - Math.min(4, E - 1), 3, Math.min(9, E * 2 - 1)), R.fillRect(L - Math.min(4, h - 1), w - 1, Math.min(9, h * 2 - 1), 3);
        } else {
          const h = Math.round(_ ? 4.5 * c : 6.5 * c), E = Math.round(_ ? 6.5 * c : 4.5 * c);
          R.fillStyle = i.K0, R.fillRect(L - h - 1, w - E, h * 2 + 3, E * 2 + 1), R.fillRect(L - h, w - E - 1, h * 2 + 1, E * 2 + 3), R.fillStyle = i.K1, R.fillRect(L - h, w - E, h * 2 + 1, E * 2 + 1), R.fillStyle = i.K2, R.fillRect(L - h + 1, w - E + 1, h * 2 - 1, E), _ ? (R.fillStyle = i.K3, R.fillRect(L - h + 1, w - E, h * 2 - 1, 1), R.fillRect(L - h + 1, w + E, h * 2 - 1, 1), R.fillStyle = i.GOLD.mid, R.fillRect(L - h, w - 1, h * 2 + 1, 3), R.fillStyle = e.hi, R.fillRect(L - h + 1, w, h * 2 - 1, 1)) : (R.fillStyle = i.K3, R.fillRect(L - h, w - E + 1, 1, E * 2 - 1), R.fillRect(L + h, w - E + 1, 1, E * 2 - 1), R.fillStyle = i.GOLD.mid, R.fillRect(L - 1, w - E, 3, E * 2 + 1), R.fillStyle = e.hi, R.fillRect(L, w - E + 1, 1, E * 2 - 1));
        }
      });
    }
    if (p > 0.26) {
      const H = l((p - 0.26) / 0.74, 0, 1);
      G(
        t,
        q,
        z - 2,
        Math.round((24 + f * 5) * c),
        Math.round(6 * c),
        H,
        i,
        e
      ), H < 0.45 && X(
        t,
        q,
        z - 8,
        Math.round((6 + f) * c),
        i.K3,
        i.K0
      );
    }
  }
  return {
    drawThrustCone: j,
    drawKineticBurst: F,
    drawCrescentSmear: J,
    drawMeleeWeaponSweep: I,
    drawHammerWeapon: Z
  };
}
function Tn(s) {
  const {
    clamp: l,
    lerp: u,
    easeOutQuad: y,
    easeOutExpo: A,
    makeRng: T,
    drawPxLine: X,
    drawCenteredPxLine: G,
    drawPixelSpark: B,
    drawSolidDiamond: j,
    drawDitheredCloud: F,
    drawShockRing: J,
    drawWith1pxRim: I
  } = s;
  function Z(e, f, o, n, V, D, d, O, b = "") {
    const a = b || "bow_recurve", M = a === "bow_short", m = a === "bow_compound", r = Math.round(f + n * ((M ? 9 : 10) - D * 2)), S = Math.round(o), L = Math.round(l(V, 0, 1) * (M ? 4 : 5)), w = M ? [
      [-1, -6],
      [1, -4],
      [2, -2],
      [3, 0],
      [2, 2],
      [1, 4],
      [-1, 6]
    ] : m ? [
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
    for (const [h, E] of w) {
      const g = r + n * h, K = S + E;
      e.fillStyle = d.K0, e.fillRect(g - 1, K - 1, 4, 3);
    }
    for (let h = 0; h < w.length; h++) {
      const E = w[h];
      if (!E) continue;
      const [g, K] = E, Y = r + n * g, W = S + K, U = h === 0 || h === w.length - 1, v = Math.abs(K) <= 1;
      e.fillStyle = U ? d.K3 : v ? O.mid : m ? d.K2 : d.GOLD.dark, e.fillRect(Y, W, 2, 1), !U && !v && (e.fillStyle = m ? d.K3 : d.GOLD.hi, e.fillRect(Y + (n > 0 ? 1 : 0), W, 1, 1));
    }
    if (m)
      for (const h of [-10, 10]) {
        const E = r - n * 2, g = S + h;
        e.fillStyle = d.K0, e.fillRect(E - 2, g - 2, 5, 5), e.fillStyle = d.GOLD.mid, e.fillRect(E - 1, g - 1, 3, 3), e.fillStyle = d.K3, e.fillRect(E, g, 1, 1);
      }
    const H = w[0];
    if (!H) return;
    const k = H[1], _ = r + n * H[0], R = _ - n * L;
    if (X(e, _, S + k + 1, R, S, d.K3, 1), X(e, _, S - k - 1, R, S, d.K3, 1), V > 0.08) {
      const h = r + n * ((M ? 6 : 7) - Math.round(L * 0.5));
      G(e, R, S, h, S, d.K0, 3), G(e, R, S, h, S, d.K3, 1), e.fillStyle = a === "volley_fire" ? d.RED.mid : O.hi, e.fillRect(h - n, S - 1, 2, 3), e.fillStyle = d.K3, e.fillRect(h, S, 2, 1);
    }
  }
  function t(e, f, o, n, V, D, d, O, b = "") {
    const a = b || "xbow_heavy", M = a === "xbow_hand", m = a === "xbow_repeater", r = Math.round(f + n * ((M ? 6 : 7) - D * 3)), S = Math.round(o), L = M ? 10 : 14, w = n > 0 ? r - (M ? 2 : 4) : r - L + (M ? 2 : 4);
    if (e.fillStyle = d.K0, e.fillRect(w - 1, S - 3, L + 2, 6), e.fillRect((n > 0 ? w : w + L - 4) - 1, S + 2, 6, 5), e.fillStyle = d.GOLD.dark, e.fillRect(w, S - 1, L, 3), e.fillStyle = d.GOLD.mid, e.fillRect(n > 0 ? w : w + L - 4, S + 2, 4, 4), e.fillStyle = d.K2, e.fillRect(w + 2, S - 2, L - 3, 2), e.fillStyle = d.K3, e.fillRect(w + 3, S - 2, L - 4, 1), m) {
      const R = n > 0 ? w + 3 : w + 4;
      e.fillStyle = d.K0, e.fillRect(R - 1, S - 7, 9, 6), e.fillStyle = d.GOLD.mid, e.fillRect(R, S - 6, 7, 4), e.fillStyle = d.K3, e.fillRect(R + 1, S - 6, 5, 1);
    }
    const H = r + n * (M ? 5 : 6), k = M ? 5 : 8;
    e.fillStyle = d.K0, e.fillRect(H - 2, S - k, 5, k * 2 + 1), e.fillRect(H - n * 2 - 1, S - k - 1, 4, 4), e.fillRect(H - n * 2 - 1, S + k - 2, 4, 4), e.fillStyle = d.K2, e.fillRect(H - 1, S - k + 1, 3, k * 2 - 1), e.fillStyle = d.K3, e.fillRect(H + (n > 0 ? 0 : -1), S - k + 1, 1, k * 2 - 1), e.fillStyle = O.hi, e.fillRect(H - n * 2, S - k, 2, 2), e.fillRect(H - n * 2, S + k - 1, 2, 2);
    const _ = r + n * (V ? 0 : 4);
    if (X(e, H - n, S - k + 1, _, S - 1, d.K3, 1), X(e, H - n, S + k - 1, _, S - 1, d.K3, 1), V) {
      const R = H + n * (M ? 4 : 5);
      e.fillStyle = d.K0, e.fillRect(Math.min(_, R) - 1, S - 3, Math.abs(R - _) + 3, 4), e.fillStyle = d.K3, e.fillRect(Math.min(_, R), S - 2, Math.abs(R - _) + 1, 2), e.fillStyle = O.hi, e.fillRect(R - n, S - 2, 2, 2);
    }
  }
  function q(e, f, o, n, V, D, d, O = "") {
    const b = O || "gun_revolver", a = b === "gun_rifle", M = b === "gun_shotgun" || b === "gunfire_buckshot", m = b === "gunfire_smg", r = b === "gunfire_mg", S = Math.round(f + n * (7 - V * 3)), L = Math.round(o - V * 2), w = a || r ? 17 : M ? 14 : 13, H = M || r ? 5 : 4, k = n > 0 ? S : S - w, _ = n > 0 ? S - 3 : S - 2;
    if (e.fillStyle = D.K0, e.fillRect(k - 1, L - 4, w + 2, H + 2), e.fillRect(_ - 1, L + 1, 6, 7), a || r) {
      const R = n > 0 ? k - 6 : k + w;
      e.fillStyle = D.K0, e.fillRect(R - 1, L - 2, 8, 6), e.fillStyle = D.GOLD.dark, e.fillRect(R, L - 1, 6, 4), e.fillStyle = D.GOLD.mid, e.fillRect(R, L - 1, 6, 1);
    }
    if (e.fillStyle = D.K1, e.fillRect(k, L - 3, w, H), e.fillStyle = D.K2, e.fillRect(k, L - 3, w, 2), e.fillStyle = D.K3, e.fillRect(k + 1, L - 3, w - 2, 1), M)
      e.fillStyle = D.K0, e.fillRect(k + 1, L - 1, w - 2, 1), e.fillStyle = D.GOLD.mid, e.fillRect(n > 0 ? k + 2 : k + w - 7, L, 5, 2);
    else if (m) {
      const R = n > 0 ? k + 5 : k + w - 8;
      e.fillStyle = D.K0, e.fillRect(R - 1, L + 1, 5, 7), e.fillStyle = D.K2, e.fillRect(R, L + 1, 3, 5), e.fillStyle = d.hi, e.fillRect(R + 1, L + 2, 1, 3);
    } else if (r) {
      const R = n > 0 ? k + 4 : k + w - 10;
      e.fillStyle = D.K0, e.fillRect(R - 1, L + 1, 8, 6), e.fillStyle = D.GOLD.dark, e.fillRect(R, L + 2, 6, 4), e.fillStyle = D.GOLD.hi, e.fillRect(R + 1, L + 2, 4, 1);
    } else {
      const R = n > 0 ? k + 1 : k + w - 6;
      e.fillStyle = d.mid, e.fillRect(R, L - 1, 5, 2);
    }
    e.fillStyle = D.K3, e.fillRect(n > 0 ? k + w - 1 : k, L - 4, 1, 1), e.fillStyle = D.GOLD.dark, e.fillRect(_, L + 1, 4, 5), e.fillStyle = D.GOLD.mid, e.fillRect(_ + (n > 0 ? 1 : 2), L + 2, 1, 3);
  }
  function z(e, f, o, n, V, D, d, O = "") {
    const b = O || "staff_crescent";
    if (b === "staff_tome") {
      const _ = Math.round(f + n * 12), R = Math.round(o - 3 - Math.round(V * 2));
      e.fillStyle = D.K0, e.fillRect(_ - 8, R - 5, 17, 11), e.fillStyle = d.dark, e.fillRect(_ - 7, R - 4, 15, 9), e.fillStyle = D.K3, e.fillRect(_ - 6, R - 4, 5, 7), e.fillRect(_ + 2, R - 4, 5, 7), e.fillStyle = D.K2, e.fillRect(_ - 6, R + 2, 5, 1), e.fillRect(_ + 2, R + 2, 5, 1), e.fillStyle = D.GOLD.hi, e.fillRect(_, R - 4, 1, 8), e.fillStyle = d.mid, e.fillRect(_ - 5, R - 3, 3, 1), e.fillRect(_ - 5, R - 1, 3, 1), e.fillRect(_ + 3, R - 3, 3, 1), e.fillRect(_ + 3, R - 1, 3, 1), V > 0.25 && B(e, _, R - 7, 2, d.hi, D.K0);
      return;
    }
    if (b === "staff_scepter") {
      const _ = Math.round(f + n * 7), R = Math.round(o + 7), h = Math.round(f + n * 13), E = Math.round(o - 6);
      G(e, _, R, h, E, D.K0, 4), G(e, _, R, h, E, D.GOLD.mid, 2), G(e, _ + n, R, h + n, E, D.GOLD.hi, 1), e.fillStyle = D.K0, e.fillRect(h - 5, E - 1, 11, 4), e.fillStyle = D.GOLD.hi, e.fillRect(h - 4, E, 9, 2), j(e, h, E - 4, 4, D, d.hi, d.mid, D.K3);
      return;
    }
    const a = Math.round(f + n * 6), M = Math.round(o + 11), m = Math.round(f + n * 13), r = Math.round(o - 10);
    G(e, a, M, m, r, D.K0, 4), G(e, a, M, m, r, D.GOLD.dark, 2), G(e, a + n, M, m + n, r, D.GOLD.hi, 1), e.fillStyle = D.K0, e.fillRect(a - 2, M - 1, 5, 4), e.fillStyle = d.hi, e.fillRect(a - 1, M, 3, 2);
    const S = Math.round(u(a, m, 0.78)), L = Math.round(u(M, r, 0.78));
    e.fillStyle = D.K0, e.fillRect(S - 3, L - 1, 7, 4), e.fillStyle = D.K3, e.fillRect(S - 2, L, 5, 2), e.fillStyle = D.K0, e.fillRect(S - n * 5, L + 1, 5, 4), e.fillStyle = d.mid, e.fillRect(S - n * 4, L + 2, 3, 2), e.fillStyle = d.hi, e.fillRect(S - n * 5, L + 3, 2, 1);
    const w = m + n, H = r - 3;
    e.fillStyle = D.K0, e.fillRect(w - 5, H - 4, 3, 7), e.fillRect(w + 3, H - 4, 3, 7), e.fillRect(w - 4, H + 2, 9, 3), e.fillStyle = D.GOLD.mid, e.fillRect(w - 4, H - 3, 2, 5), e.fillRect(w + 3, H - 3, 2, 5), e.fillRect(w - 3, H + 2, 7, 2), e.fillStyle = D.GOLD.hi, e.fillRect(w - 4, H - 3, 1, 3), e.fillRect(w + 4, H - 3, 1, 3), e.fillStyle = D.K3, e.fillRect(w - 4, H - 3, 1, 1), e.fillRect(w + 4, H - 3, 1, 1);
    const k = H - 2 - (V > 0.5 ? 1 : 0);
    for (let _ = -3; _ <= 3; _++) {
      const R = 3 - Math.abs(_);
      e.fillStyle = D.K0, e.fillRect(w - R - 1, k + _, R * 2 + 3, 1), e.fillStyle = _ > 0 ? d.dark : d.mid, e.fillRect(w - R, k + _, R * 2 + 1, 1), R >= 1 && _ <= 0 && (e.fillStyle = d.hi, e.fillRect(w - R, k + _, R + 1, 1));
    }
    e.fillStyle = D.K3, e.fillRect(w - 1, k - 1, 2, 2);
  }
  function $(e, f, o, n, V, D, d, O, b, a, M = 0, m = 6, r = !0, S = "") {
    if (d <= 0 || d >= 1) return;
    const L = S === "volley_fire", w = S === "volley_pierce" || S === "bow_compound", H = S === "bow_short", k = Math.round(f + D * 12), _ = Math.round(o - 2 + M), R = Math.round(n - D * 3), h = Math.round(V + M);
    if (r && d < 0.62) {
      const N = d < 0.16 ? 1 - d / 0.16 : 0;
      Z(e, f, o - 2, D, 0, N, b, a, S);
    }
    const E = l(d / 0.62, 0, 1), g = y(E), K = Math.round(u(k, R, g)), Y = Math.round(u(_, h, g) - Math.sin(E * Math.PI) * m), W = Math.max(8, Math.round((H ? 10 : w ? 14 : 13) * O)), U = K - D * W, v = E >= 1 ? Math.round(Math.sin(d * 70) * (1 - d) * 2) : 0, P = Y + v;
    G(e, U, P, K, Y, b.K0, w ? 4 : 3), G(
      e,
      U,
      P,
      K,
      Y,
      w ? b.K2 : b.K3,
      w ? 2 : 1
    ), w && G(e, U, P - 1, K, Y - 1, b.K3, 1), e.fillStyle = b.K0, e.fillRect(U - D, P - 2, 4, 5), e.fillStyle = w ? b.GOLD.hi : L ? b.RED.hi : b.K3, e.fillRect(U, P - 2, 2, 1), e.fillRect(U + D, P - 1, 2, 1), e.fillRect(U, P + 2, 2, 1), e.fillRect(U + D, P + 1, 2, 1), L ? (e.fillStyle = b.K0, e.fillRect(K - D * 3, Y - 3, 6, 7), e.fillStyle = b.RED.mid, e.fillRect(K - D * 2, Y - 2, 4, 5), e.fillStyle = b.GOLD.hi, e.fillRect(K - D, Y - 1, 3, 3), e.fillStyle = b.K3, e.fillRect(K, Y, 2, 1), E < 0.92 && (e.fillStyle = b.RED.mid, e.fillRect(K - D * 5, Y - 2, 2, 2), e.fillStyle = b.GOLD.hi, e.fillRect(K - D * 8, Y + 1, 2, 1))) : (e.fillStyle = b.K0, e.fillRect(K - D * 2, Y - 2, 4, 5), e.fillStyle = w ? b.K3 : a.hi, e.fillRect(K - D * 2, Y - 1, 2, 3), e.fillStyle = b.K3, e.fillRect(K - D, Y, 3, 1)), E >= 0.92 && d < 0.85 && B(
      e,
      R,
      h,
      Math.max(2, Math.round(3.5 * O)),
      L ? b.GOLD.hi : a.hi,
      b.K0
    );
  }
  function p(e, f, o, n, V, D, d, O, b, a, M = 0, m = "") {
    if (d <= 0 || d >= 1) return;
    const r = m || "xbow_heavy", S = r === "xbow_hand", L = r === "xbow_repeater", w = Math.round(f + D * (S ? 12 : 15)), H = Math.round(o - 2 + M), k = Math.round(n - D * 2), _ = Math.round(V + M);
    if (d < 0.72) {
      const h = d < 0.22 ? A(1 - d / 0.22) : 0;
      t(e, f, o - 1, D, !1, h, b, a, r);
    }
    d < 0.16 && B(e, w - D * 2, H, 3, b.GOLD.hi, b.K0);
    const R = L ? [
      { d: 0, dy: -3 },
      { d: 0.16, dy: 3 }
    ] : [{ d: 0, dy: 0 }];
    for (const h of R) {
      const E = l((d - h.d) / (1 - h.d), 0, 1);
      if (E <= 0) continue;
      const g = l(E / 0.48, 0, 1), K = A(g), Y = Math.round(u(w, k, K)), W = Math.round(u(H + h.dy, _ + h.dy, K)), U = Math.max(7, Math.round((S ? 8 : L ? 9 : 11) * O)), v = Y - D * U, P = g >= 1 ? Math.round(Math.sin(E * 90) * (1 - E) * 1.5) : 0, N = W + P;
      if (!S && g > 0.12 && g < 0.92)
        for (const ie of L ? [4] : [4, 11]) {
          const x = v - D * ie;
          D > 0 && x <= w || D < 0 && x >= w || (e.fillStyle = b.K0, e.fillRect(x - D * 2, W - 3, 4, 7), e.fillStyle = ie === 4 ? b.K3 : a.hi, e.fillRect(x, W - 2, 1, 1), e.fillRect(x + D, W - 1, 1, 3), e.fillRect(x, W + 2, 1, 1));
        }
      const Q = Math.min(v, Y), C = Math.abs(Y - v) + 1;
      if (e.fillStyle = b.K0, e.fillRect(Q - 1, N - 2, C + 2, 5), e.fillStyle = b.K1, e.fillRect(Q, N, C, 2), e.fillStyle = b.K3, e.fillRect(Q, N - 1, C, 1), e.fillStyle = b.K0, e.fillRect(v - D, N - 3, 4, 7), e.fillStyle = b.GOLD.mid, e.fillRect(v, N - 2, 2, 1), e.fillRect(v, N + 2, 2, 1), e.fillStyle = b.K0, e.fillRect(Y - D * 4, N - 3, 6, 7), e.fillStyle = b.K2, e.fillRect(Y - D * 3, N - 2, 3, 5), e.fillStyle = a.hi, e.fillRect(Y - D * 2, N - 1, 3, 3), e.fillStyle = b.K3, e.fillRect(Y - D, N, 3, 1), g >= 0.82 && E < 0.84) {
        const ie = l((E - 0.39) / 0.45, 0, 1);
        J(e, k, _ + 14, Math.round(14 * O), 4, ie, b, a), ie < 0.45 && B(e, k, _ + h.dy, Math.max(3, Math.round(5 * O)), b.K3, b.K0);
      }
    }
  }
  function c(e, f, o, n, V, D, d, O, b, a, M, m = 3, r = "") {
    if (d <= 0 || d >= 1) return;
    const S = r || "gun_revolver", L = S === "gun_rifle", w = S === "gun_shotgun" || S === "gunfire_buckshot", H = S === "gunfire_mg", k = S === "gunfire_smg", _ = T(b ^ 36890), R = d < 0.22 ? A(1 - d / 0.22) : 0;
    d < 0.78 && I(
      e,
      a.K3,
      (N) => q(N, f, o, D, R, a, M, S)
    );
    const E = Math.round(f + D * ((L || H ? 24 : 20) - R * 3)), g = Math.round(o - 2 - R * 2);
    if (d < (w ? 0.28 : 0.24)) {
      const N = 1 - d / (w ? 0.28 : 0.24), Q = Math.max(3, Math.round(((w ? 5.5 : 4) + 3 * N) * O));
      for (let C = -Q; C <= Q; C++) {
        const ie = Math.max(0, Q - Math.abs(C)), x = ie + Math.round(ie * (w ? 1.1 : 0.8)), te = D > 0 ? E : E - x;
        e.fillStyle = a.K0, e.fillRect(te - 1, g + C, x + 3, 1), e.fillStyle = Math.abs(C) <= 1 ? a.K3 : Math.abs(C) <= Math.ceil(Q * 0.5) ? a.GOLD.hi : M.mid, e.fillRect(te, g + C, x + 1, 1);
      }
    }
    if (d >= 0.08 && d < 0.46) {
      const N = (d - 0.08) / 0.38;
      F(
        e,
        E + D * (2 + N * 4),
        g - 2 - N * 5,
        2 + N * 2.5,
        (1 - N) * 0.62,
        a.K2,
        a.K1
      );
    }
    const K = H ? [-7, 5, -2, 3] : w ? S === "gunfire_buckshot" ? [-9, -3, 3, 9] : [-7, 0, 7] : L ? [-1, 2] : k ? [-4, 3, -1] : m >= 4 ? [-6, 5, -1] : [-4, 5], Y = K.length, W = w ? 0.04 : H ? 0.14 : k ? 0.16 : 0.21, U = L ? 0.18 : 0.22;
    for (let N = 0; N < Y; N++) {
      const Q = K[N] ?? 0, C = Math.round(n - D * 4 + (N % 2 === 1 ? -2 : 2)), ie = Math.round(V + Q), x = N * W, te = (d - x) / U;
      if (te >= 0 && te < 1) {
        const fe = y(te), oe = Math.round(u(E + D * 2, C, fe)), ce = Math.round(u(g + Math.round(Q * (w ? 0.15 : 0.3)), ie, fe));
        I(e, a.K3, (Se) => {
          const Ee = L ? 6 : w ? 4 : 5, de = D > 0 ? oe - Ee + 1 : oe - 1;
          Se.fillStyle = a.K0, Se.fillRect(de - 1, ce - 2, Ee + 2, 5), Se.fillRect(D > 0 ? de + Ee : de - 2, ce - 1, 2, 3), Se.fillStyle = a.GOLD.mid, Se.fillRect(de, ce - 1, Ee, 3), Se.fillStyle = a.GOLD.hi, Se.fillRect(de, ce - 1, Ee, 1), Se.fillStyle = a.K3, Se.fillRect(D > 0 ? de + Ee - 1 : de - 1, ce - 1, 2, 3), Se.fillStyle = a.RED.mid, Se.fillRect(D > 0 ? de : de + Ee - 1, ce - 1, 1, 3);
        });
      }
      const ne = l((d - (x + U * 0.85)) / 0.26, 0, 1);
      if (ne > 0 && ne < 1)
        if (ne < 0.38)
          B(e, C, ie, Math.max(2, Math.round(4.5 * O)), a.K3, a.K0);
        else {
          const fe = Math.round(3 + ne * 10 * O), oe = (D > 0 ? Math.PI : 0) + (N % 2 === 0 ? -0.65 : 0.65) + (_() - 0.5) * 0.35, ce = Math.round(C + Math.cos(oe) * fe), Se = Math.round(ie + Math.sin(oe) * fe + ne * ne * 6);
          e.fillStyle = a.K0, e.fillRect(ce - 1, Se - 1, 3, 3), e.fillStyle = N % 2 === 0 ? M.hi : a.GOLD.hi, e.fillRect(ce, Se, 1, 1);
        }
    }
    const v = o + 20, P = H ? 3 : Math.min(2, Y);
    for (let N = 0; N < P; N++) {
      const Q = l((d - N * 0.08) / 0.85, 0, 1);
      if (Q <= 0) continue;
      const C = Math.round(f + D * 4 - D * (Q * (14 + N * 5)));
      let ie = g - 3 - Math.sin(Math.min(1, Q * 1.45) * Math.PI) * 8 + Q * Q * 22;
      ie > v && (ie = v - Math.abs(ie - v) * 0.35), e.fillStyle = a.K0, e.fillRect(C - 1, Math.round(ie) - 1, 4, 3), e.fillStyle = a.GOLD.hi, e.fillRect(C, Math.round(ie), 2, 1);
    }
  }
  function i(e, f, o, n, V, D, d, O, b, a = "") {
    if (d <= 0 || d >= 0.98) return;
    const M = a || "thrown_grenade", m = Math.round(f + D * 6), r = Math.round(o - 22), S = Math.round(n), L = Math.round(V - 8), w = 26, H = (_) => ({
      x: Math.round(u(m, S, _)),
      y: Math.round(u(r, L, _) - Math.sin(_ * Math.PI) * w)
    });
    for (let _ = 6; _ >= 1; _--) {
      const R = Math.max(0, d - _ * 0.045), h = H(R), E = Math.max(1, 3 - Math.floor(_ * 0.45));
      e.fillStyle = O.K0, e.fillRect(h.x - E - 1, h.y - E - 1, E * 2 + 2, E * 2 + 2), e.fillStyle = _ <= 2 ? M === "thrown_flask" ? O.GREEN.hi : M === "thrown_molotov" ? O.GOLD.hi : b.hi : _ <= 4 ? b.mid : O.K2, e.fillRect(h.x - E, h.y - E, E * 2, E * 2);
    }
    const k = H(d);
    if (M === "thrown_molotov") {
      e.fillStyle = O.K0, e.fillRect(k.x - 3, k.y - 2, 7, 8), e.fillRect(k.x - 2, k.y - 6, 5, 5), e.fillStyle = O.GOLD.dark, e.fillRect(k.x - 2, k.y - 1, 5, 6), e.fillStyle = O.RED.mid, e.fillRect(k.x - 2, k.y + 1, 5, 4), e.fillStyle = O.K3, e.fillRect(k.x - 1, k.y - 5, 3, 4);
      const _ = k.y - 8 - Math.floor(d * 18) % 2;
      e.fillStyle = O.K0, e.fillRect(k.x - 2, _ - 1, 5, 4), e.fillStyle = O.RED.mid, e.fillRect(k.x - 1, _, 3, 2), e.fillStyle = O.GOLD.hi, e.fillRect(k.x, _, 1, 2);
    } else if (M === "thrown_flask")
      e.fillStyle = O.K0, e.fillRect(k.x - 4, k.y - 2, 9, 7), e.fillRect(k.x - 3, k.y - 3, 7, 9), e.fillRect(k.x - 2, k.y - 6, 5, 4), e.fillStyle = O.GREEN.dark, e.fillRect(k.x - 3, k.y - 1, 7, 5), e.fillStyle = O.GREEN.mid, e.fillRect(k.x - 2, k.y, 5, 4), e.fillStyle = O.GREEN.hi, e.fillRect(k.x - 2, k.y - 1, 2, 3), e.fillStyle = O.GOLD.mid, e.fillRect(k.x - 1, k.y - 5, 3, 2), e.fillStyle = O.K3, e.fillRect(k.x - 2, k.y - 1, 1, 1);
    else {
      e.fillStyle = O.K0, e.fillRect(k.x - 4, k.y - 3, 9, 7), e.fillRect(k.x - 3, k.y - 4, 7, 9), e.fillStyle = O.K1, e.fillRect(k.x - 3, k.y - 2, 7, 5), e.fillRect(k.x - 2, k.y - 3, 5, 7), e.fillStyle = b.mid, e.fillRect(k.x - 2, k.y - 1, 5, 3), e.fillStyle = O.K3, e.fillRect(k.x - 2, k.y - 3, 3, 1);
      const _ = k.y - 5 - Math.floor(d * 18) % 2;
      e.fillStyle = O.GOLD.hi, e.fillRect(k.x, _, 2, 2);
    }
  }
  return {
    drawMaterializedBow: Z,
    drawMaterializedCrossbow: t,
    drawMaterializedFirearm: q,
    drawMaterializedStaff: z,
    drawArrowProjectile: $,
    drawCrossbowBolt: p,
    drawMuzzleScatter: c,
    drawArcLobProjectile: i
  };
}
function An(s) {
  return s === "day" || s === "dusk" || s === "night" || s === "war" ? s : "night";
}
function Et(s, l) {
  const u = String(s || "#181425").replace("#", ""), y = parseInt(u.slice(0, 2), 16) || 24, A = parseInt(u.slice(2, 4), 16) || 20, T = parseInt(u.slice(4, 6), 16) || 37;
  return `rgba(${y},${A},${T},${Math.max(0, Math.min(1, l)).toFixed(3)})`;
}
function On(s, l) {
  const { drawCqToxicSplash: u, drawAngularLightning: y } = l, {
    clamp: A,
    lerp: T,
    easeInQuad: X,
    easeOutExpo: G,
    makeRng: B,
    drawPxLine: j,
    drawCenteredPxLine: F,
    drawJaggedLine: J,
    drawPixelSpark: I,
    drawSolidDiamond: Z,
    drawShockRing: t,
    drawWith1pxRim: q
  } = s;
  function z(o, n, V, D, d, O, b, a, M, m = {}) {
    if (O <= 0) return;
    const r = Math.round(V), L = Math.round(D) - 20, w = G(Math.min(1, O * 3));
    if ((m.fade !== void 0 ? m.fade : O > 0.78 ? 1 - (O - 0.78) / 0.22 : 1) <= 0.12) return;
    const k = r + d * (13 + Math.round((1 - w) * 5)), _ = Math.round(T(0, 18, A(b, 0, 1))), R = m.variantId || (n === "dome" ? "ward_rhombus" : "shield_kite");
    if (R === "ward_hex") {
      const E = L - 10;
      q(o, M.hi, (g) => {
        for (let K = 0; K < 21; K++) {
          const Y = E + K, W = Math.min(K, 20 - K), U = W < 5 ? 2 + W : 7, v = k - U, P = U * 2 + 1;
          g.fillStyle = a.K0, g.fillRect(v - 1, Y, P + 2, 1), g.fillStyle = M.mid, g.fillRect(v, Y, P, 1), P > 4 && (g.fillStyle = a.K0, g.fillRect(v + 2, Y, P - 4, 1)), (K === 5 || K === 10 || K === 15) && (g.fillStyle = M.hi, g.fillRect(v + 2, Y, P - 4, 1)), Math.abs(K - _) <= 0 && (g.fillStyle = a.K3, g.fillRect(v + 1, Y, P - 2, 1));
        }
        Z(g, k, L, 2, a, a.K3, M.hi);
      });
    } else if (R === "ward_wings")
      q(o, a.GOLD.hi, (h) => {
        for (const E of [-1, 1])
          for (let g = 0; g < 3; g++) {
            const K = k + E * (4 + g * 2), Y = L - 4 - g * 2;
            h.fillStyle = a.K0, h.fillRect(K - 1, Y - 1, 4, 9 - g), h.fillStyle = g === 2 ? a.K3 : a.GOLD.hi, h.fillRect(K, Y, 2, 7 - g), h.fillStyle = a.GOLD.mid, h.fillRect(K, Y + 4 - g, 2, 3);
          }
        for (let E = -6; E <= 6; E++) {
          const g = Math.max(1, 4 - Math.floor(Math.abs(E) * 0.65));
          h.fillStyle = a.K0, h.fillRect(k - g - 1, L + E, g * 2 + 3, 1), h.fillStyle = a.GOLD.dark, h.fillRect(k - g, L + E, g * 2 + 1, 1), h.fillStyle = Math.abs(E) <= 2 ? a.K3 : a.GOLD.hi, h.fillRect(k - Math.max(0, g - 1), L + E, Math.max(1, g * 2 - 1), 1);
        }
      });
    else if (R === "shield_tower_rect") {
      const E = L - 11, g = 6;
      q(o, M.hi, (K) => {
        const Y = k - g, W = g * 2 + 1;
        K.fillStyle = a.K0, K.fillRect(Y - 1, E - 1, W + 2, 25), K.fillStyle = a.K2, K.fillRect(Y, E, W, 23), K.fillStyle = a.K1, K.fillRect(Y + 2, E + 2, W - 4, 19), K.fillStyle = a.K0, K.fillRect(k - 4, E + 4, 9, 3), K.fillStyle = a.CYAN.hi, K.fillRect(k - 3, E + 5, 7, 1), K.fillStyle = a.K3, K.fillRect(Y + 1, E + 1, 1, 1), K.fillRect(Y + W - 2, E + 1, 1, 1), K.fillRect(Y + 1, E + 23 - 2, 1, 1), K.fillRect(Y + W - 2, E + 23 - 2, 1, 1), K.fillStyle = M.mid, K.fillRect(Y + 1, L + 1, W - 2, 3), K.fillStyle = a.K3, K.fillRect(Y + 1, E + Math.min(21, _), W - 2, 1);
      });
    } else if (R === "shield_buckler")
      q(o, M.hi, (E) => {
        for (let g = -7; g <= 7; g++) {
          const K = Math.round(Math.sqrt(Math.max(0, 49 - g * g))), Y = L + g, W = k - K, U = K * 2 + 1;
          E.fillStyle = a.K0, E.fillRect(W - 1, Y, U + 2, 1), E.fillStyle = a.K2, E.fillRect(W, Y, U, 1), U > 4 && (E.fillStyle = a.GOLD.dark, E.fillRect(W + 2, Y, U - 4, 1)), Math.abs(g) <= 1 && (E.fillStyle = M.mid, E.fillRect(W + 1, Y, U - 2, 1));
        }
        E.fillStyle = a.K0, E.fillRect(k - 3, L - 3, 7, 7), E.fillStyle = a.K2, E.fillRect(k - 2, L - 2, 5, 5), E.fillStyle = a.K3, E.fillRect(k - 1, L - 2, 3, 2);
      });
    else if (n === "dome" || R === "ward_rhombus") {
      const E = L - 10;
      q(o, a.K3, (g) => {
        for (let K = 0; K < 21; K++) {
          const Y = E + K, W = K < 3 ? 3 - K : K > 13 ? Math.floor((K - 13) * 0.82) : 0, U = Math.max(1, 6 - W), v = k - U, P = U * 2 + 1;
          g.fillStyle = a.K0, g.fillRect(v - 1, Y, P + 2, 1), g.fillStyle = a.GOLD.mid, g.fillRect(v, Y, P, 1), P > 4 && (g.fillStyle = a.K1, g.fillRect(v + 2, Y, P - 4, 1)), g.fillStyle = a.GOLD.hi, g.fillRect(d > 0 ? v + P - 2 : v + 1, Y, 1, 1), (K === 2 || Math.abs(K - _) <= 0) && (g.fillStyle = a.K3, g.fillRect(v + 1, Y, Math.max(1, P - 2), 1));
        }
        for (let K = -3; K <= 3; K++) {
          const Y = 3 - Math.abs(K);
          g.fillStyle = a.K0, g.fillRect(k - Y - 1, L + K, Y * 2 + 3, 1), g.fillStyle = Math.abs(K) <= 1 ? a.K3 : a.GOLD.hi, g.fillRect(k - Y, L + K, Y * 2 + 1, 1);
        }
        g.fillStyle = a.K0, g.fillRect(k - 3, E - 1, 7, 1), g.fillRect(k - 1, E + 21, 3, 1);
      });
    } else {
      const E = L - 9;
      q(o, M.hi, (g) => {
        for (let K = 0; K < 19; K++) {
          const Y = E + K, W = K > 12 ? Math.floor((K - 12) * 0.85) : K === 0 ? 1 : 0, U = Math.max(1, 6 - W), v = k - U, P = U * 2 + 1;
          g.fillStyle = a.K0, g.fillRect(v - 1, Y, P + 2, 1), g.fillStyle = a.K2, g.fillRect(v, Y, P, 1), P > 4 && (g.fillStyle = a.K1, g.fillRect(v + 2, Y, P - 4, 1)), g.fillStyle = M.mid, g.fillRect(k, Y, 1, 1), (K === 7 || K === 8) && (g.fillStyle = M.hi, g.fillRect(v + 1, Y, P - 2, 1)), (K === 1 || Math.abs(K - _) <= 0) && (g.fillStyle = a.K3, g.fillRect(v + 1, Y, Math.max(1, P - 2), 1));
        }
        g.fillStyle = a.K0, g.fillRect(k - 6, E - 1, 13, 1), g.fillRect(k - 1, E + 19, 3, 1);
      });
    }
    m.cracking && (J(o, k - 5, L - 8, k + 5, L + 8, 4, 2, 31249, a.K0, 2), J(o, k - 5, L - 8, k + 5, L + 8, 4, 2, 31249, a.K3, 1));
  }
  function $(o, n, V, D, d, O, b, a, M, m = "") {
    if (b <= 0 || b >= 1) return;
    const r = m || "tether_flail", S = A(b / 0.72, 0, 1), L = G(Math.sin(S * Math.PI * 0.85)), w = Math.round(n + O * 4), H = Math.round(V - 18), k = Math.round(T(w + O * 8, D, L)), _ = Math.round(T(H - 14, d - 16, L)), R = Math.round((w + k) * 0.5 - O * 4), h = Math.round(Math.min(H, _) - 18 * (1 - L * 0.35));
    if (b < 0.78)
      for (let g = 1; g <= 4; g++) {
        const K = A(L - g * 0.08, 0, 1), Y = Math.round(T(w + O * 8, D, K)), W = Math.round(T(H - 14, d - 16, K) - Math.sin(K * Math.PI) * 8), U = Math.max(1, 3 - Math.floor(g * 0.6));
        o.fillStyle = g === 1 ? M.hi : M.mid, o.fillRect(Y - U, W - U, U * 2 + 1, U * 2 + 1);
      }
    const E = 10;
    for (let g = 0; g < E; g++) {
      const K = g / E, Y = 1 - K, W = Math.round(Y * Y * w + 2 * Y * K * R + K * K * k), U = Math.round(Y * Y * H + 2 * Y * K * h + K * K * _), v = g % 2 === 0, P = v ? 4 : 2, N = v ? 2 : 4;
      o.fillStyle = a.K0, o.fillRect(W - (P >> 1) - 1, U - (N >> 1) - 1, P + 2, N + 2), o.fillStyle = g > 6 ? M.hi : a.K2, o.fillRect(W - (P >> 1), U - (N >> 1), P, N), o.fillStyle = a.K0, o.fillRect(W, U, 1, 1);
    }
    if (r === "tether_kusarigama") {
      F(o, k - O * 2, _ + 4, k + O * 2, _ - 5, a.K0, 3), F(
        o,
        k - O * 2,
        _ + 4,
        k + O * 2,
        _ - 5,
        a.GOLD.dark,
        1
      );
      const g = k + O * 2, K = _ - 5;
      F(o, g, K, g - O * 7, K - 2, a.K0, 4), F(o, g - O * 7, K - 2, g - O * 9, K + 3, a.K0, 3), F(o, g, K, g - O * 7, K - 2, a.K3, 2), F(o, g - O * 7, K - 2, g - O * 9, K + 3, M.hi, 1);
    } else if (r === "tether_net") {
      const g = Math.round(5 + L * 7);
      for (let Y = -g; Y <= g; Y += 4)
        j(o, k - g, _ + Y, k + g, _ + Y, a.K0, 2), j(o, k + Y, _ - g, k + Y, _ + g, a.K0, 2), j(o, k - g, _ + Y, k + g, _ + Y, a.K2, 1), j(o, k + Y, _ - g, k + Y, _ + g, a.K3, 1);
      const K = [
        [-g, -g],
        [g, -g],
        [-g, g],
        [g, g]
      ];
      for (const [Y, W] of K)
        o.fillStyle = a.K0, o.fillRect(k + Y - 2, _ + W - 2, 5, 5), o.fillStyle = a.GOLD.hi, o.fillRect(k + Y - 1, _ + W - 1, 3, 3);
    } else
      o.fillStyle = a.K0, o.fillRect(k - 4, _ - 3, 9, 7), o.fillRect(k - 3, _ - 4, 7, 9), o.fillStyle = a.K2, o.fillRect(k - 3, _ - 2, 7, 5), o.fillRect(k - 2, _ - 3, 5, 7), o.fillStyle = a.K3, o.fillRect(k - 2, _ - 3, 3, 2), o.fillStyle = M.hi, o.fillRect(k - 4, _ - 4, 2, 2), o.fillRect(k + 3, _ - 4, 2, 2), o.fillRect(k - 4, _ + 3, 2, 2), o.fillRect(k + 3, _ + 3, 2, 2);
    L > 0.72 && I(o, k, _, 4, a.K3, a.K0);
  }
  function p(o, n, V, D, d, O, b, a, M, m, r = !1) {
    if (d <= 0 || d >= 1) return;
    const S = A(d / 0.44, 0, 1), L = X(S), w = Math.round(n - D * 8), H = -10, k = Math.round(n), _ = Math.round(V - 6), R = Math.round(T(w, k, L)), h = Math.round(T(H, _, L));
    if (b === "voltaic_arc") {
      const E = a + Math.floor(d * 10) * 23 >>> 0;
      y(
        o,
        n + D * 2,
        0,
        n,
        V - 2,
        E,
        M,
        m,
        !0,
        d,
        {
          segs: 6,
          amp: 6,
          branches: 3
        }
      ), d > 0.22 && d < 0.85 && t(
        o,
        n,
        V - 2,
        Math.round(24 * O),
        6,
        A((d - 0.22) / 0.63, 0, 1),
        M,
        m
      );
      return;
    }
    if (b === "holy_light" || b === "shadow_void") {
      const E = Math.min(
        Math.round((r ? 26 : 22) * O),
        Math.max(12, Math.round(V - 6))
      ), g = Math.round(
        T(Math.min(6, V - 12), V - 2, G(A(d / 0.36, 0, 1)))
      ), K = Math.max(4, g - E);
      if ((d > 0.68 ? 1 - (d - 0.68) / 0.32 : 1) > 0.15 && (o.fillStyle = M.K0, o.fillRect(k - 4, K + 4, 9, E - 7), o.fillRect(k - 3, g - 4, 7, 3), o.fillRect(k - 2, g - 1, 5, 2), o.fillStyle = m.mid, o.fillRect(k - 3, K + 5, 7, E - 9), o.fillStyle = m.hi, o.fillRect(k - 2, K + 5, 5, E - 8), o.fillStyle = M.K3, o.fillRect(k - 1, K + 5, 2, E - 4), o.fillStyle = M.K0, o.fillRect(k - 8, K + 2, 17, 5), o.fillRect(k - 2, K - 4, 5, 7), o.fillStyle = b === "holy_light" ? M.GOLD.mid : m.dark, o.fillRect(k - 7, K + 3, 15, 3), o.fillStyle = M.K3, o.fillRect(k - 6, K + 3, 13, 1), o.fillRect(k - 1, K - 3, 2, 5)), d >= 0.28) {
        const W = A((d - 0.28) / 0.72, 0, 1);
        t(o, k, V - 2, Math.round(24 * O), 6, W, M, m), W < 0.45 && I(o, k, V - 5, Math.round(6 * O), M.K3, M.K0);
      }
      return;
    }
    if (b === "cryo_shard") {
      const E = Math.round(T(4, V - 1, G(A(d / 0.4, 0, 1)))), g = Math.round(20 * O), K = Math.round(5 * O);
      if (d < 0.78)
        for (let Y = 0; Y < g; Y++) {
          const W = Math.max(0, Math.round(Y / g * K)), U = E - Y;
          o.fillStyle = M.K0, o.fillRect(k - W - 1, U, W * 2 + 3, 1), o.fillStyle = m.mid, o.fillRect(k - W, U, W * 2 + 1, 1), W > 0 && (o.fillStyle = m.hi, o.fillRect(k - W, U, W, 1)), o.fillStyle = M.K3, o.fillRect(k - Math.floor(W * 0.5), U, 1, 1);
        }
      if (d >= 0.34) {
        const Y = A((d - 0.34) / 0.66, 0, 1);
        t(o, k, V - 2, Math.round(22 * O), 5, Y, M, M.CYAN);
      }
      return;
    }
    if (d < 0.5) {
      const E = Math.round(T(5, 14, L) * O);
      o.fillStyle = M.K0, o.fillRect(k - E, V - 2, E * 2, 3);
    }
    if (b === "caustic_mist") {
      d < 0.48 && (o.fillStyle = M.K0, o.fillRect(R - 4, h - 6, 9, 10), o.fillRect(R - 2, h - 9, 5, 4), o.fillStyle = M.GREEN.dark, o.fillRect(R - 3, h - 5, 7, 8), o.fillStyle = M.GREEN.mid, o.fillRect(R - 2, h - 3, 5, 6), o.fillStyle = M.GREEN.hi, o.fillRect(R - 2, h - 4, 2, 5), o.fillStyle = M.GOLD.mid, o.fillRect(R - 1, h - 8, 3, 2), o.fillStyle = M.K3, o.fillRect(R - 2, h - 3, 1, 2)), d >= 0.38 && u(
        o,
        k,
        V,
        A((d - 0.38) / 0.62, 0, 1),
        O * 1.1,
        a ^ 1105,
        M
      );
      return;
    }
    if (b === "thermal_flame" || b === "thermal_smoke") {
      if (d < 0.52) {
        o.fillStyle = M.K0, o.fillRect(R - 5, h - 10, 11, 5), o.fillStyle = M.RED.mid, o.fillRect(R - 4, h - 9, 3, 3), o.fillRect(R + 2, h - 9, 3, 3);
        const E = Math.max(5, Math.round((r ? 7 : 6) * O));
        o.fillStyle = M.K0, o.fillRect(R - E - 1, h - E + 2, E * 2 + 3, E * 2 - 3), o.fillRect(R - E + 2, h - E - 1, E * 2 - 3, E * 2 + 3), o.fillStyle = M.K1, o.fillRect(R - E, h - E + 2, E * 2 + 1, E * 2 - 3), o.fillRect(R - E + 2, h - E, E * 2 - 3, E * 2 + 1), o.fillStyle = M.RED.mid, o.fillRect(R - E + 2, h - 1, E * 2 - 3, 2), o.fillRect(R - 1, h - E + 2, 2, E * 2 - 3), o.fillStyle = M.GOLD.hi, o.fillRect(R - 2, h - 2, 5, 5), o.fillStyle = M.K3, o.fillRect(R - 1, h + E - 3, 3, 2);
      }
    } else if (d < 0.56) {
      const E = Math.round((r ? 9 : 8) * O), g = Math.round(5 * O);
      o.fillStyle = M.K0, o.fillRect(R - 2, h - g - 13, 5, 14), o.fillStyle = M.GOLD.dark, o.fillRect(R - 1, h - g - 12, 3, 12), o.fillStyle = M.GOLD.hi, o.fillRect(R - 1, h - g - 12, 1, 12), o.fillStyle = M.K0, o.fillRect(R - E - 1, h - g, E * 2 + 3, g * 2 + 1), o.fillRect(R - E, h - g - 1, E * 2 + 1, g * 2 + 3), o.fillStyle = M.K1, o.fillRect(R - E, h - g, E * 2 + 1, g * 2 + 1), o.fillStyle = M.K2, o.fillRect(R - E + 1, h - g, E * 2 - 1, g), o.fillStyle = M.K3, o.fillRect(R - E + 1, h - g, E * 2 - 1, 1), o.fillStyle = m.hi, o.fillRect(R - 2, h - g + 1, 5, g * 2 - 1), o.fillStyle = M.K3, o.fillRect(R - E + 2, h + g - 1, E * 2 - 3, 1);
    }
    if (d >= 0.38) {
      const E = A((d - 0.38) / 0.62, 0, 1);
      t(o, k, V - 2, Math.round(25 * O), 6, E, M, m), E < 0.42 && I(o, k, V - 6, Math.round(6 * O), M.K3, M.K0);
    }
  }
  function c(o, n, V, D, d, O, b, a) {
    var w, H, k, _, R;
    const M = An(d == null ? void 0 : d.atmo), m = (w = b.DIORAMA) != null && w.atmo ? b.DIORAMA.atmo[M] || b.DIORAMA.atmo.night : null, r = (m == null ? void 0 : m.haze) || b.K2, S = 0.78 + 0.22 * Math.sin(O * 2.1);
    o.save(), o.fillStyle = Et(r, 0.11 * S), o.fillRect(0, Math.max(2, D - 4), n, 4), o.fillStyle = Et(r, 0.08 * S), o.fillRect(0, D, n, 4);
    const L = a ?? null;
    if (L != null && L.active && typeof L.focusX == "number") {
      const h = Math.round(L.focusX), E = Math.round(L.focusY ?? D + 12), g = ((H = L.ramp) == null ? void 0 : H.hi) || ((k = L.tone) == null ? void 0 : k.hi) || b.GOLD.hi, K = ((_ = L.ramp) == null ? void 0 : _.mid) || ((R = L.tone) == null ? void 0 : R.mid) || b.GOLD.mid, Y = A(L.intensity ?? 0.5, 0.15, 1), W = Math.round(15 + Y * 14), U = 4, v = 0.16 * Y * (0.85 + 0.15 * Math.sin(O * 7.5));
      o.fillStyle = Et(K, v);
      for (let P = -U; P <= U; P++) {
        const N = Math.round(
          W * Math.sqrt(Math.max(0, 1 - P * P / ((U + 0.4) * (U + 0.4))))
        );
        N > 0 && o.fillRect(h - N, E - 2 + P, N * 2, 1);
      }
      if (L.mode === "windup" || L.mode === "support") {
        const P = Math.round(11 + (L.windP ?? 0.5) * 9), N = E - 1;
        o.fillStyle = Et(g, 0.45 * Y);
        for (let Q = 0; Q < 16; Q++) {
          const C = Q / 16 * Math.PI * 2 + O * 2.4, ie = Math.round(h + Math.cos(C) * P), x = Math.round(N + Math.sin(C) * 3);
          o.fillRect(ie, x, 2, 1);
        }
      }
    }
    o.restore();
  }
  function i(o, n, V, D, d, O, b, a, M, m, r = !1) {
    const S = {
      core: (m == null ? void 0 : m.core) ?? "#fffdf2",
      hi: (m == null ? void 0 : m.hi) ?? "#ffe57f",
      mid: (m == null ? void 0 : m.mid) ?? "#e0a238",
      dark: (m == null ? void 0 : m.dark) ?? "#8a5223",
      outline: (m == null ? void 0 : m.outline) ?? "#1e162b"
    }, L = S.outline || "#1e162b", w = G(A(b / 0.55, 0, 1));
    if (b < 0.58) {
      const h = Math.round((8 + w * (r ? 24 : 18)) * M);
      if (f(o, D, d, h, S.hi, S.mid, 2, L), r && b > 0.08) {
        const E = Math.round((4 + w * 14) * M);
        f(o, D, d, E, S.core, S.hi, 1, L);
      }
    }
    b < 0.3 && I(
      o,
      D,
      d,
      Math.round((r ? 10 : 7) * M * (1 - b / 0.3)),
      S.core,
      L
    );
    const H = G(A(b / 0.78, 0, 1)), k = b * b, _ = B((a ^ 1597463007) >>> 0), R = r ? 18 : 12;
    for (let h = 0; h < R; h++) {
      const E = (_() - 0.5) * 1.85, g = (O > 0 ? 0 : Math.PI) + E, K = ((r ? 28 : 20) + _() * 42) * M, Y = Math.round(D + Math.cos(g) * K * H), W = Math.round(d + Math.sin(g) * K * 0.62 * H + k * 12 * M);
      if (Y < 2 || Y > n - 3 || W < 2 || W > V - 3) continue;
      const U = h % 3 === 0;
      o.fillStyle = L, o.fillRect(Y - 1, W - 1, U ? 4 : 3, U ? 4 : 3), o.fillStyle = h % 2 === 0 ? S.mid : S.dark, o.fillRect(Y, W, U ? 2 : 1, U ? 2 : 1), o.fillStyle = h % 3 === 0 ? S.core : S.hi, o.fillRect(Y, W, 1, 1);
    }
  }
  function e(o, n, V, D, d, O, b) {
    var k, _;
    if (!O || O.vigAlpha <= 0.01) return;
    const a = (k = b.DIORAMA) != null && k.atmo ? b.DIORAMA.atmo.night : null, M = (a == null ? void 0 : a.vigTint) || "#101426", m = A(O.vigAlpha, 0, 0.52);
    o.save();
    const r = A(Math.round(D), Math.round(n * 0.15), Math.round(n * 0.85)), S = A(Math.round(d), Math.round(V * 0.25), Math.round(V * 0.8)), L = Math.max(24, Math.round(Math.min(n, V) * 0.3)), w = Math.max(L + 24, Math.round(Math.hypot(n, V) * 0.62)), H = o.createRadialGradient(r, S, L, r, S, w);
    if (H.addColorStop(0, Et(M, 0)), H.addColorStop(0.55, Et(M, m * 0.45)), H.addColorStop(1, Et(M, m)), o.fillStyle = H, o.fillRect(0, 0, n, V), O.letterboxAmt > 0.05) {
      const R = V <= 160 ? 6 : 10, h = Math.max(2, Math.round(R * A(O.letterboxAmt, 0, 1)));
      o.fillStyle = Et(M, 0.88), o.fillRect(0, 0, n, h), o.fillRect(0, V - h, n, h);
      const E = ((_ = O.ramp) == null ? void 0 : _.hi) || b.GOLD.hi;
      o.fillStyle = Et(E, 0.55 * A(O.letterboxAmt, 0, 1)), o.fillRect(0, h, n, 1), o.fillRect(0, V - h - 1, n, 1);
    }
    o.restore();
  }
  function f(o, n, V, D, d, O, b, a) {
    if (D < 2) return;
    const M = Math.round(n), m = Math.round(V), r = Math.max(18, Math.round(D * 4.5)), S = Math.max(1, Math.round(b));
    for (let L = 0; L < r; L++) {
      const w = L / r * Math.PI * 2, H = Math.round(M + Math.cos(w) * D), k = Math.round(m + Math.sin(w) * D * 0.72);
      o.fillStyle = a, o.fillRect(H - 1, k - 1, S + 2, S + 2), o.fillStyle = Math.sin(w) > 0 ? d : O, o.fillRect(H, k, S, S);
    }
  }
  return {
    drawWrapShield: z,
    drawTetherLash: $,
    drawSkyDropWeapon: p,
    drawHd2dAtmosphere: c,
    drawElementalShatterShards: i,
    drawHd2dImpactVignette: e
  };
}
function Pn(s) {
  const l = Tn(s), u = Ln(s), y = Dn(s), A = On(s, {
    drawCqToxicSplash: y.drawCqToxicSplash,
    drawAngularLightning: y.drawAngularLightning
  });
  return {
    ...l,
    ...u,
    ...y,
    ...A
  };
}
const ll = "8.1.0-atomic-aligned", nl = Object.freeze({
  self_apply: "自用补给",
  field_deploy: "场地部署",
  thrown_attack: "投掷辅助"
}), ol = Object.freeze({
  ordered: "整齐队列",
  scattered: "散乱群聚"
}), al = Object.freeze({
  realistic: "纯写实",
  fantasy: "原生西幻"
}), sl = Object.freeze({
  cold_steel: "冷兵写实",
  modern_tactical: "现代战术",
  wilderness: "荒野搏杀",
  high_fantasy: "剑与魔法",
  dark_fantasy: "暗黑西幻"
}), In = [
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
], Bn = [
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
}, qt = Object.freeze({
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
}), rl = /* @__PURE__ */ new Map();
for (const [s, l] of Object.entries(wi))
  for (const u of l)
    rl.set(u.id, { weaponKey: s, ...u });
const $i = /(?:长|战|标|骑|铁|钢|短|投|刺|银|红缨|龙|马|重)枪/, Nn = /霰弹|步枪|手枪|左轮|冲锋枪|机枪|狙击|火枪|枪管|枪械|弹匣|弹药|口径|实弹|点射|扫射|连射|枪击|火器|火铳/, Gn = [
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
], cl = {
  realistic: "steel",
  fantasy: "steel",
  toneKey: null
}, Hn = Object.freeze({
  无: cl,
  火: { realistic: "thermal_smoke", fantasy: "thermal_flame", toneKey: "RED" },
  冰: { realistic: "steel", fantasy: "cryo_shard", toneKey: "CYAN" },
  雷: { realistic: "kinetic_shock", fantasy: "voltaic_arc", toneKey: "CYAN" },
  毒: { realistic: "caustic_mist", fantasy: "caustic_mist", toneKey: "GREEN" },
  光: { realistic: "steel", fantasy: "holy_light", toneKey: "GOLD" },
  暗: { realistic: "kinetic_shock", fantasy: "shadow_void", toneKey: "VIOLET" },
  精神: { realistic: "kinetic_shock", fantasy: "shadow_void", toneKey: "VIOLET" }
}), Zt = Object.freeze([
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
]), $n = Zt[1] ?? {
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
function fl(s, l) {
  const u = String(s.matchRegex || "").trim();
  if (!u) return !1;
  try {
    return new RegExp(u, "i").test(l);
  } catch {
    return l.includes(u);
  }
}
function Vn(s, l) {
  const u = String(s).trim(), y = String(l || "").trim(), A = `${u} ${y}`.trim(), T = u.match(/R\s*0*(\d+)|第\s*(\d+)\s*回合/i), X = T ? ue(T[1] || T[2], 1) : 1;
  let G = "neutral";
  /我方先攻|主角先攻|友方先攻|先手/.test(A) ? G = "ally" : /敌方先攻|敌人先攻|后手|敌先攻/.test(A) && (G = "foe");
  const B = `R${String(X).padStart(2, "0")}`;
  return {
    num: X,
    tag: B,
    roundNum: X,
    roundTag: B,
    initiativeSide: G,
    initiativeLabel: G === "ally" ? "我方先攻" : G === "foe" ? "敌方先攻" : ""
  };
}
function Yn(s, l, u = {}) {
  const y = String(l || "");
  let A = u.sizeClass || "standard";
  u.sizeClass || (s === "boss" || /巨型|重型|首领|统帅|巨龙|巨兽|霸主|巨像|BOSS/i.test(y) ? A = "colossal" : /小型|微型|斥候|侦察犬|幼/.test(y) && (A = "compact"));
  let T = u.altitude || "ground";
  return !u.altitude && /空中|飞行|浮空|悬浮|飞龙|狮鹫|鹰|翼|幽灵/.test(y) && (T = "airborne"), { sizeClass: A, altitude: T };
}
function jn(s, l, u, y) {
  return y === "ordered" || y === "scattered" ? y : s === "beast" || /兽潮|兽群|虫群|狼群|犬群|暴徒|帮派|杂兵|匪群|散兵|哥布林群/.test(u) ? "scattered" : /小队|民兵|亲卫|骑兵|突击队|警卫|卫队|联队|方阵|军阵|步兵|列阵|骑士团/.test(u) || l ? "ordered" : "scattered";
}
function pt(s, l, u, y, A, T = {}) {
  var E;
  const X = String(y || "").trim(), G = !!T.isHero, B = String(T.roleEntry || ""), j = X.match(/数量\s*[:：]\s*(\d+)\s*\/\s*(\d+)/), F = j ? ue(j[1], 1) : T.countCur || 1, J = j ? ue(j[2], 1) : T.countMax || 1, I = !!T.isSwarm || J >= 3 || /群|集群|编队|小队|亲卫|民兵|潮|方阵|骑士团/.test(u), Z = X.match(/HP\s*[:：]\s*(-?\d+)\s*\/\s*(\d+)/i), t = Z ? Math.max(1, ue(Z[2], 40)) : Math.max(1, ue(T.fallbackMaxHp, 40)), q = Z ? s.clamp(ue(Z[1], t), 0, t) : s.clamp(ue(T.fallbackHp, t), 0, t), z = X.match(/AC\s*[:：]?\s*(\d+)/i) || B.match(/AC\s*[:：]?\s*(\d+)/i), $ = X.match(/(?:异常\s*)?DC\s*[:：]?\s*(\d+)/i) || B.match(/DC\s*[:：]?\s*(\d+)/i), p = X.match(/状态\s*[:：]\s*([^|｜]+)/), c = X.match(/动作\s*[:：]\s*([^|｜]+)/), i = c != null && c[1] ? c[1].trim() : "", e = ln(p != null && p[1] ? p[1] : T.fallbackTag || ""), f = X.match(/护盾\s*[:：]?\s*(\d+)/), o = X.match(/(?:载具|外甲|耐久)\s*[:：]?\s*(\d+)/), n = ue(G ? T.heroShield : f ? f[1] : T.fallbackShield, 0), V = ue(G ? T.heroVehicle : o ? o[1] : T.fallbackVehicle, 0), D = `${u} ${X}`, d = /倒地|濒死/.test(D), O = !!B, b = /造物|召唤|蒸汽|发条|齿轮|炮台|机关|器械|魔像|骷髅|史莱姆|兽群|狼群|犬群|虫群|哥布林/.test(
    D
  ), a = A === "ally" && I && !b && /小队|民兵|亲卫|骑兵|突击队|警卫|佣兵|联队|卫队|方阵|骑士团/.test(D), M = G || A === "ally" && (O || d || a) || A === "ally" && !T.hasRolesRoot && !b && !I && T.isSentient !== !1, m = `${u} ${X} ${B} ${T.weaponText || ""} ${T.armorText || ""}`, r = Ct(m, V > 0), { sizeClass: S, altitude: L } = Yn(r, m, T), w = I ? jn(r, M, m, T.stackStyle || T.swarmProfile) : null, H = Si(m);
  let k = z ? ue(z[1], 12) : ue(T.fallbackAc, 0);
  k || (k = r === "armored" || r === "mech" || r === "boss" ? 16 : 13);
  const _ = ue($ ? $[1] : T.fallbackDc, 11);
  let R = {
    id: T.id || `${A}_${u}`,
    name: u,
    side: A,
    isHero: G,
    isSentient: M,
    zeroHpBehavior: M ? "downed" : "disintegrate",
    isSwarm: I,
    stackStyle: w,
    stackStyleLabel: w ? ol[w] : "",
    countCur: F,
    countMax: I ? s.clamp(Math.max(3, J), 3, 5) : J,
    swarmState: e.swarmState,
    hp: q,
    maxHp: t,
    hpPct: Math.round(q / t * 100),
    shield: n,
    vehicle: V,
    ac: k,
    dc: _,
    archetype: r,
    sizeClass: I ? "standard" : S,
    altitude: L,
    qualityTier: H.tier,
    statuses: e.tags,
    actionPipe: i,
    weaponText: T.weaponText || "",
    armorText: T.armorText || "",
    roleText: B,
    hasDebuff: !!T.hasDebuff || e.tags.some((g) => g.kind === "dot" || g.kind === "cc" || g.kind === "debuff"),
    baselineLow: !!T.baselineLow || q > 0 && q / t <= 0.3,
    seed: s.hash32(`${T.seedSalt || 1}|${A}|${u}`)
  };
  const h = (E = l == null ? void 0 : l.resolveUnitVisual) == null ? void 0 : E.call(l, R, m);
  return h && s.isObj(h) && (R = { ...R, ...h }), R;
}
function hl(s) {
  const u = String(s || "").replace(/<\/?fight>/gi, "").trim().split(/\r?\n/).map((T) => T.trim()).filter(Boolean), y = { type: "combat", round: "R01", init: "", actions: [], statuses: [], rawLines: u }, A = (T, X) => {
    const G = T.split(/[|｜]/).map((B) => B.trim()).filter(Boolean);
    for (const B of G) {
      const j = B.match(
        /^(.+?)\s+HP\s*[:：]?\s*(-?\d+)\s*\/\s*(\d+)(?:\s*[[【(（]([^\]】)）]+)[\]】)）])?/i
      );
      j != null && j[1] && y.statuses.push({
        side: X,
        actorName: j[1].trim(),
        hp: ue(j[2], 0),
        maxHp: Math.max(1, ue(j[3], 1)),
        tag: (j[4] || "").trim()
      });
    }
  };
  for (const T of u) {
    const X = T.match(/^(我方状态|敌方状态)\s*[:：]\s*(.+)$/);
    if (X != null && X[2]) {
      A(X[2].trim(), X[1] === "我方状态" ? "ally" : "foe");
      continue;
    }
    const G = T.split(/[|｜]/).map((F) => F.trim()).filter(Boolean), B = {};
    for (const F of G) {
      const J = F.search(/[:：]/);
      J > 0 && (B[F.slice(0, J).trim()] = F.slice(J + 1).trim());
    }
    if (B.类型) {
      y.type = /战斗/.test(B.类型) ? "combat" : "check", B.回合 && (y.round = B.回合), B.先攻 && (y.init = B.先攻);
      continue;
    }
    const j = Object.keys(B).find(
      (F) => /我方动作|主角动作|友方动作|敌方反击|敌方动作|状态结算|持续结算|场地触发|行动/.test(F)
    );
    if (j) {
      const F = /敌方/.test(j), J = /友方/.test(j), I = /状态结算|持续结算/.test(j), Z = B[j] || "";
      y.actions.push({
        side: F ? "foe" : "ally",
        isCompanion: J,
        isDotTick: I,
        actorName: "",
        move: Z,
        roll: B.检定 || B.公式 || (I ? "持续结算" : ""),
        result: B.结果 || (I ? "持续结算" : ""),
        dmg: B.伤害 || B.效果 || B.恢复 || "0"
      });
    }
  }
  return y;
}
function hi(s, l) {
  return s != null && s.isSwarm ? l <= 0 ? 0 : Math.max(1, Math.ceil(l / Math.max(1, s.maxHp) * Math.max(3, s.countMax))) : l > 0 ? 1 : 0;
}
function dl(s, l, u) {
  const y = String(l || "");
  let A = 0, T = 0;
  const X = [], G = {
    cold_steel: 0,
    modern_tactical: 0,
    wilderness: 0,
    high_fantasy: 0,
    dark_fantasy: 0
  };
  for (const I of In)
    I.re.test(y) && (A += I.w, G[I.sub] += I.w, X.push(`+${I.w}:${I.tag}`));
  for (const I of Bn)
    I.re.test(y) && (T += I.w, G[I.sub] += I.w, X.push(`+${I.w}:${I.tag}`));
  let B = "realistic";
  u === "realistic" || u === "fantasy" ? B = u : B = A > T ? "fantasy" : "realistic";
  const j = B === "fantasy" ? G.dark_fantasy > G.high_fantasy ? "dark_fantasy" : "high_fantasy" : G.modern_tactical >= G.cold_steel && G.modern_tactical >= G.wilderness && G.modern_tactical > 0 ? "modern_tactical" : G.wilderness > G.cold_steel ? "wilderness" : "cold_steel", F = A + T, J = F === 0 ? 0.5 : s.clamp(Math.abs(A - T) / Math.max(1, F), 0.5, 1);
  return {
    worldDomain: B,
    worldDomainLabel: al[B],
    domainSubTone: j,
    domainSubToneLabel: sl[j],
    fanScore: A,
    realScore: T,
    confidence: Number(J.toFixed(2)),
    signals: X.slice(0, 5)
  };
}
function ul(s, l) {
  const u = String(l || "");
  if (u) {
    const y = s.findActiveWeaponVariant(u);
    if (y)
      return {
        weaponKey: y.parentWeaponKey || "blade_sword",
        id: y.id,
        label: y.label,
        isCustom: !0,
        customVariant: y
      };
  }
  return rl.get(u) || null;
}
function ml(s, l, u, y, A = 0) {
  const T = String(u || ""), X = s.getActiveWeaponVariants(l);
  for (const j of X)
    if (fl(j, T))
      return { id: j.id, label: j.label, explicit: !0, isCustom: !0, customVariant: j };
  const G = wi[l];
  if (!G || G.length === 0) return { id: "", label: "", explicit: !1 };
  for (const j of G)
    if (!j.isDefault && j.re.test(T))
      return { id: j.id, label: j.label, explicit: !0 };
  for (const j of G)
    if (j.isDefault && j.re.test(T))
      return { id: j.id, label: j.label, explicit: !0 };
  const B = G.find((j) => j.isDefault) ?? G[0];
  if (!B) return { id: "", label: "", explicit: !1 };
  if (y === "fantasy" && l === "blunt_hammer" && /圣|光|骑士/.test(T)) {
    const j = G.find((F) => F.id === "hammer_holy");
    if (j) return { id: j.id, label: j.label, explicit: !0 };
  }
  return { id: B.id, label: B.label, explicit: !1 };
}
function Jt(s, l, u) {
  const y = String(l || ""), A = u === "fantasy", T = Nn.test(y) && !$i.test(y), X = /弩|连弩|重弩|手弩/.test(y), G = /弓|箭|箭矢|箭雨|火矢|钢矢|穿甲矢/.test(y) && !X, B = A && /法杖|魔杖|权杖|法典|魔导书|法书|圣典|典籍|卷轴|法术|魔法|火球|寒冰箭|奥术|圣光|咏唱|魔导/.test(
    y
  ), j = /斧|镰/.test(y), F = /刀|匕首|弯刀|短刃|爪|咬|抓/.test(y), J = /剑|大剑|长剑|重剑/.test(y), I = /细剑|刺剑|短刺|匕首|双匕|苦无|袖剑|破甲刺|三棱刺|穿甲剑|锥剑/.test(y), Z = $i.test(y) || /矛|戟|标枪/.test(y), t = /锤|槌|棒|棍|砸|碾|崩|踏/.test(y), q = /链锤|流星锤|铁链|锁链|鞭索/.test(y), z = /拳|掌|肘|膝|踢|摔|盾击|搏|指虎|爪套|钢爪|寸劲/.test(y), $ = /手雷|炸弹|爆弹|手榴弹|燃烧瓶|燃烧油瓶|火油瓶|油瓶|火焰瓶|烟雾弹|飞刀|投斧|毒瓶|酸液瓶|炼金瓶|腐蚀瓶|毒气弹|投掷|抛投|抛射|陷阱|绊雷/.test(
    y
  ), p = /锁链|铁链|长鞭|甩鞭|绳索|捕网|铁网|渔网|束缚网|套索|网索|锁镰|钩链|链镰|飞镰|钩索|锁钩/.test(
    y
  );
  return s === "射击" ? X ? "shot_crossbow" : B && !/弓/.test(y) ? "shot_staff" : G ? "shot_bow" : T ? "shot_firearm" : B ? "shot_staff" : A ? "shot_bow" : "shot_firearm" : s === "弹幕" ? G || X ? "barrage_arrows" : $ ? "barrage_thrown" : T ? "barrage_gunfire" : A ? "barrage_spell" : "barrage_arrows" : s === "斩击" ? j ? "blade_axe" : F && !J ? "blade_saber" : "blade_sword" : s === "穿刺" ? I && !Z ? "pierce_rapier" : "pierce_spear" : s === "钝击" ? q ? "ctrl_tether" : z && !t ? "blunt_fist" : "blunt_hammer" : s === "护盾" ? A && (/秘银盾|菱盾|穹盾|法盾|护罩|结界|奥术盾|六角盾|符文盾|魔导屏障|圣光盾|翼盾|圣盾|天使盾|神圣屏障/.test(
    y
  ) || !/铁壁|塔盾|方盾|重盾|防爆盾|圆盾|鸢盾|盾牌/.test(y)) ? "shield_ward" : "shield_tower" : s === "治疗" ? A && !/绷带|急救|包扎|药剂|药水|生命药|红药|治疗药|止血|注射|针剂|强心针|肾上腺|血清|医疗包/.test(
    y
  ) ? "heal_holy" : "heal_bandage" : s === "召唤" ? A ? "barrage_spell" : "barrage_arrows" : s === "控制" ? q || p ? "ctrl_tether" : A || /冰封|冰牢|冻结|藤蔓|荆棘|缠绕|封印|锁扣|定格|禁锢/.test(y) ? "ctrl_rune" : "ctrl_tether" : s === "异变" ? A ? "warp_rift" : "pierce_rapier" : X ? "shot_crossbow" : G ? "shot_bow" : T ? "shot_firearm" : $ ? "barrage_thrown" : B ? "shot_staff" : q || p ? "ctrl_tether" : Z ? "pierce_spear" : j ? "blade_axe" : F ? "blade_saber" : J ? "blade_sword" : t ? "blunt_hammer" : z ? "blunt_fist" : null;
}
function yl(s, l, u, y, A, T, X = !1) {
  var M;
  const G = s.isObj(A) ? A : {}, B = s.isObj(G.器物志) ? G.器物志 : {}, j = s.isObj(G.道具) ? G.道具 : {}, F = s.isObj(G.技能) ? G.技能 : {}, J = s.isObj(G.状态Buff) ? G.状态Buff : {}, I = String(T || "").trim();
  let Z = "", t = "";
  const q = [];
  let z = null;
  const $ = /[·•]/.test(I) ? (I.split(/[·•]/)[0] ?? "").trim() : "", p = (m) => !!(m && I && (I.includes(m) || m.includes(I) || $ && ($.includes(m) || m.includes($))));
  if (X) {
    for (const [m, r] of Object.entries(B)) {
      const S = dt(m);
      if (p(S)) {
        Z = m, t = S, q.push(String(r));
        break;
      }
    }
    if (!t)
      for (const [m, r] of Object.entries(F)) {
        const S = dt(m);
        if (p(S)) {
          Z = m, t = S, q.push(String(r));
          break;
        }
      }
    for (const [m, r] of Object.entries(j)) {
      const S = dt(m);
      if (t && S === t || !t && p(S)) {
        t ? !/【/.test(Z) && /【/.test(m) && (Z = m) : (Z = m, t = S), z = Number.isFinite(Number(r)) ? Number(r) : null;
        const L = m.match(/[（(]([^）)]+)[）)]/);
        L != null && L[1] && !/详见/.test(L[1]) && q.push(L[1].trim());
        break;
      }
    }
    if (t && (B[t] !== void 0 && !q.includes(String(B[t])) && q.push(String(B[t])), F[t] !== void 0 && !q.includes(String(F[t])) && q.push(String(F[t])), J[t] !== void 0 && q.push(String(J[t]))), !t && s.isObj(y)) {
      let m = String(y.当前武器 || "").trim();
      /^无(?:\(|（|$)/.test(m) && (m = "");
      const r = dt(m);
      if (r) {
        t = r, Z = m;
        for (const S of Object.keys(j))
          if (dt(S) === r) {
            const L = S.match(/[（(]([^）)]+)[）)]/);
            L != null && L[1] && !/详见/.test(L[1]) && q.push(L[1].trim());
            break;
          }
        B[r] !== void 0 && q.push(String(B[r]));
      }
    }
  }
  if (!t && /【[^】]+】|手雷|燃烧瓶|烟雾弹|闪光弹|毒气弹|炸弹|地雷|绊雷|陷阱|捕兽夹|药剂|药水|急救|解毒剂|绷带|注射|飞刀|投斧|标枪/.test(
    I
  )) {
    Z = I;
    const m = I.replace(/^(?:投掷|抛投|扔出|饮用|注射|激活|布设|部署|引爆|使用|甩出)/, "").trim();
    t = dt(m || I);
  }
  if (!t) {
    const m = l.getActiveItems();
    for (const r of m)
      if (fl(r, I)) {
        Z = r.name || r.label || I, t = dt(Z);
        break;
      }
  }
  if (!t) return null;
  const c = q.join(" | "), i = `${Z} ${c} ${I}`, e = Si(i), f = /消耗品|投掷|手雷|炸弹|燃烧瓶|烟雾弹|闪光弹|毒气弹|地雷|绊雷|陷阱|药剂|药水|急救|解毒剂|绷带|注射|饮用|引爆|布设/.test(
    i
  );
  let o = "thrown_attack";
  /饮用|注射|包扎|绷带|药剂|药水|急救|解毒|治疗|恢复|自用|护盾|补给/.test(i) ? o = "self_apply" : /烟雾弹|烟幕|燃烧瓶|火海|毒气弹|毒雾|地雷|绊雷|陷阱|捕兽|布设|部署/.test(i) && (o = "field_deploy");
  let n = null;
  o === "field_deploy" && (/烟雾|烟幕/.test(i) ? n = { kind: "smoke", label: "浓烟遮蔽", toneKey: "GOLD" } : /地雷|绊雷|陷阱|捕兽|地刺/.test(i) ? n = { kind: "trap", label: "地面陷阱", toneKey: "RED" } : /毒气|毒雾|酸液|腐蚀/.test(i) ? n = { kind: "toxic_zone", label: "毒雾蚀区", toneKey: "GREEN" } : n = { kind: "fire_zone", label: "灼烧火区", toneKey: "RED" });
  let V = "";
  const D = i.match(/(?:充能|耐久|弹药|弹匣)\s*[:：]?\s*(\d+\s*\/\s*\d+)/);
  D != null && D[1] ? V = D[1].replace(/\s+/g, "") : f && z !== null ? V = `-1 (余${Math.max(0, z - 1)})` : f && (V = "消耗x1");
  let d = null;
  /触手|触须/.test(i) ? d = { count: 3, form: "tentacle" } : /浮游炮|无人机|浮游翼/.test(i) ? d = { count: 3, form: "funnel" } : /飞剑|剑阵|御剑/.test(i) ? d = { count: 3, form: "flying_sword" } : /浮游球|光球|星核|法球群/.test(i) && (d = { count: 3, form: "orb" });
  const O = [];
  if (c)
    for (const m of c.split(/[|｜;；]/).map((r) => r.trim()).filter(Boolean).slice(0, 4)) {
      const r = /火|燃/.test(m) ? "RED" : /冰|雷|盾/.test(m) ? "CYAN" : /毒|疗/.test(m) ? "GREEN" : /暗|诅/.test(m) ? "VIOLET" : "GOLD";
      O.push({
        id: `ch_${O.length}`,
        label: m.slice(0, 14),
        toneKey: r,
        effectKind: /盾/.test(m) ? "shield" : /疗|回血/.test(m) ? "heal" : "attack"
      });
    }
  let b = {
    rawName: Z,
    name: t,
    isConsumable: f,
    stockQty: z,
    mode: o,
    modeLabel: nl[o] || "投掷辅助",
    fieldHazard: n,
    qualityTier: e.tier,
    qualityLabel: e.label,
    iconKey: s.classifyWeaponIcon(t, i, o),
    charges: V,
    weaponWeight: xl(`${t} ${c}`),
    desc: c,
    subEntities: d,
    channels: O
  };
  const a = (M = u == null ? void 0 : u.resolveItemAction) == null ? void 0 : M.call(u, b, i);
  return a && s.isObj(a) && (b = { ...b, ...a }), b;
}
function Yi(s, l, u, y) {
  let A = l;
  u === "realistic" && (A === "thermal_flame" ? A = "thermal_smoke" : A === "cryo_shard" || A === "holy_light" ? A = "steel" : (A === "voltaic_arc" || A === "shadow_void") && (A = "kinetic_shock"));
  const T = Array.isArray(y == null ? void 0 : y.material) ? y.material : (y == null ? void 0 : y.allowedMaterials) ?? s.composeEnvelope().allowedMaterials;
  return Array.isArray(T) && T.length > 0 && (T.includes(A) || (A = T[0] ?? A)), A;
}
function Ml(s, l, u, y, A, T, X, G, B) {
  var D;
  const j = `${String(u || "")} ${String(y || "")} ${G || ""}`.trim(), F = X ? `${X.rawName || ""} ${X.name || ""} ${X.desc || ""}`.trim() : "", J = `${j} ${F}`.trim(), I = B ?? l.composeEnvelope(), Z = I.labelText || I.label || "扩展包";
  if (Array.isArray(I.semanticRules))
    for (const d of I.semanticRules) {
      const O = d;
      if ((D = O.re) != null && D.test(J))
        return {
          form: O.form || "斩击",
          elem: O.elem || "无",
          mech: O.mech ?? null,
          topology: O.topology || "attack",
          weaponKey: O.weaponKey || "blade_sword",
          weaponVariant: O.weaponVariant ?? null,
          customVfxId: O.customVfxId ?? null,
          trajectory: O.trajectory || "close_slash",
          material: Yi(
            l,
            O.material || "steel",
            T,
            B
          ),
          cadence: O.cadence || "standard",
          toneKey: O.toneKey || "GOLD",
          explicitOrtho: !1,
          routeTier: `T0·${Z}`
        };
    }
  const t = il(j);
  let q = t.elem;
  if (!q) {
    for (const d of Vi)
      if (d.re.test(j)) {
        q = d.elem;
        break;
      }
  }
  if (!q && F) {
    for (const d of Vi)
      if (d.re.test(F)) {
        q = d.elem;
        break;
      }
  }
  const z = q || "无";
  let $ = t.form, p = "attack", c = t.explicit ? `T0.5·正交[${[t.form, t.elem, t.mech].filter(Boolean).join("/")}]` : "";
  if (!$ && X && X.mode === "self_apply" && ($ = /护盾|护罩|屏障|铁壁|防爆/.test(J) ? "护盾" : "治疗", p = "support", c = "T1·自用补给"), !$) {
    for (const d of Gn)
      if (d.re.test(j)) {
        $ = d.form, p = d.topology, c || (c = "T1·招式语义");
        break;
      }
  }
  let i = Jt($, j, T) || Jt($, J, T);
  if (!$ && i) {
    const d = qt[i];
    d && ($ = d.form, c || (c = `T2·武器(${d.label})`));
  }
  if (!$) {
    const d = T === "fantasy" ? ["blade_sword", "pierce_spear", "shot_bow", "shot_staff", "blunt_hammer"] : ["blade_sword", "pierce_spear", "shot_bow", "shot_firearm", "blunt_fist"], O = d[s.hash32(A || j || "x") % d.length] ?? "blade_sword";
    i = O, $ = (qt[O] ?? fi).form, c = "T3·域兜底";
  }
  i || (i = Jt($, J, T) || "blade_sword");
  const e = qt[i] ?? fi;
  $ === "护盾" || $ === "治疗" ? p = "support" : $ === "控制" && (p = "status_control");
  const f = Hn[z] ?? cl, o = z !== "无" ? f[T] : e.material;
  let n = e.trajectory, V = z !== "无" && f.toneKey ? f.toneKey : e.toneKey;
  return T === "realistic" && (z === "冰" || z === "雷" || z === "光" || z === "暗" || z === "精神") && (V = e.toneKey), p === "attack" && (/高空|俯砸|跃砸|天坠|陨落|陨石|炮击|轰炸|天降/.test(j) ? n = "sky_drop" : T === "fantasy" && z === "雷" && (i === "shot_staff" || i === "barrage_spell" || /雷|闪电|电弧/.test(j)) ? n = "chain_zigzag" : T === "fantasy" && z === "火" && $ === "弹幕" && i === "barrage_spell" && (n = "sky_drop")), {
    form: $,
    elem: z,
    mech: t.mech,
    explicitOrtho: t.explicit,
    topology: p,
    weaponKey: i,
    weaponLabel: e.label,
    trajectory: n,
    material: Yi(l, o, T, B),
    cadence: e.cadence,
    toneKey: V,
    routeTier: c || `T1·${e.label}`
  };
}
function Xn(s, l = {}) {
  var _e;
  const { kernel: u, worldAdapters: y, hooks: A } = s, T = l.rawFightText ? hl(l.rawFightText) : u.isObj(l.parsed) ? l.parsed : {}, X = l.scene ?? {}, G = u.isObj(l.statData) ? l.statData : {}, B = u.isObj(G.环境) ? G.环境 : {}, j = u.isObj(G.主角) ? G.主角 : {}, F = u.isObj(G.状态Buff) ? G.状态Buff : {}, J = u.isObj(G.战斗) ? G.战斗 : {}, I = u.isObj(G.角色) ? G.角色 : {}, Z = u.isObj(G.技能) ? G.技能 : {}, t = u.isObj(l.prevStat) ? l.prevStat : null, q = t && u.isObj(t.角色) ? t.角色 : {}, z = Array.isArray(T.actions) ? T.actions : [], $ = Array.isArray(X.beats) ? X.beats : [], p = u.isObj(J.敌方) ? J.敌方 : {}, c = u.isObj(J.友方) ? J.友方 : {}, i = [
    String(B.地点 || X.loc || ""),
    String(j.职业与等级 || ""),
    String(j.当前武器 || ""),
    String(j.当前防具 || ""),
    Object.keys(F).join(" "),
    Object.keys(Z).join(" "),
    Object.keys(p).join(" "),
    Object.keys(c).join(" "),
    l.rawFightText || "",
    z.map((ee) => `${ee.move || ""} ${ee.result || ""}`).join(" "),
    $.map((ee) => ee.move || "").join(" "),
    (X.actors || []).map((ee) => `${ee.name || ""} ${ee.tag || ""}`).join(" ")
  ].join(" "), e = Array.isArray(X.activeWorldPacks) && X.activeWorldPacks.length > 0 ? X.activeWorldPacks : X.worldDomain && X.worldDomain !== "auto" ? [X.worldDomain] : y.getEnabledPackIds(), f = y.getEnabledPacks(e), o = f.map((ee) => ee.id), n = f.map((ee) => ee.label || ee.id), V = n.join(" + ") || "纯写实", d = {
    ...y.composeEnvelope(e),
    labelText: V
  }, O = dl(u, i), b = d.hasFantasy ? "fantasy" : "realistic", a = {
    ...O,
    worldDomain: b,
    worldDomainLabel: V,
    domainSubTone: o.length > 1 ? "multi_pack" : O.domainSubTone,
    domainSubToneLabel: o.length > 1 ? "多世界拼装" : O.domainSubToneLabel,
    activeWorldPacks: o,
    worldPackLabels: n
  }, M = Vn(
    T.round || J.回合 || X.round || "R01",
    T.init || T.initiativeRaw || J.回合 || ""
  ), m = Yt(F), r = String(B.地点 || X.loc || "").trim(), S = (X.seed ?? 0) >>> 0 || u.hash32(`${M.roundTag}|${r}|${z.length || 1}`), L = (X.geneSeed ?? 0) >>> 0 || S, w = (X.recipeSalt ?? 0) >>> 0, H = !!X.chaosMix, k = u.isObj(X.recipeLock) ? X.recipeLock : {}, _ = Array.isArray(T.statuses) ? T.statuses : [], R = _.filter((ee) => ee.side === "ally"), h = _.filter((ee) => ee.side === "foe"), E = Array.isArray(X.actors) ? X.actors : [], g = [], K = [], Y = /* @__PURE__ */ new Set(), W = /* @__PURE__ */ new Set(), U = Object.keys(j).length > 0 || Object.keys(p).length > 0 || Object.keys(c).length > 0;
  if (E.length > 0 && !l.rawFightText && !U)
    for (const ee of E) {
      const ae = (ee.side === "ally" ? R : h).find(
        (se) => ee.name && (se.actorName || se.name) === ee.name
      ) || (ee.id === "hero" ? R[0] ?? null : null), re = pt(
        u,
        A,
        ee.name || (ae == null ? void 0 : ae.actorName) || (ae == null ? void 0 : ae.name) || (ee.side === "ally" ? "主角" : "敌影"),
        "",
        ee.side,
        {
          id: ee.id,
          isHero: ee.id === "hero",
          isSwarm: ee.isSwarm || ee.sprite === "swarm",
          swarmProfile: ee.swarmProfile,
          isSentient: ee.isSentient,
          sizeClass: ee.sizeClass,
          altitude: ee.altitude,
          countCur: ee.countCur,
          countMax: ee.countMax,
          fallbackHp: ee.hp ?? (ae == null ? void 0 : ae.hp) ?? Math.round((ee.maxHp || (ae == null ? void 0 : ae.maxHp) || 40) * ((ee.hpPct ?? 100) / 100)),
          fallbackMaxHp: ee.maxHp || (ae == null ? void 0 : ae.maxHp) || 40,
          fallbackAc: ee.ac,
          fallbackTag: ee.tag || (ae == null ? void 0 : ae.tag) || "",
          heroShield: ee.shield || 0,
          fallbackShield: ee.shield || 0,
          heroVehicle: ee.vehicle || 0,
          fallbackVehicle: ee.vehicle || 0,
          weaponText: ee.id === "hero" ? l.heroWeapon || ee.weapon || "" : ee.weapon || "",
          seedSalt: L
        }
      );
      ee.side === "ally" && g.length < 3 ? g.push(re) : ee.side === "foe" && K.length < 3 && K.push(re);
    }
  else {
    const ee = R[0], ae = String(
      j.姓名 || (ee == null ? void 0 : ee.actorName) || (ee == null ? void 0 : ee.name) || "主角"
    ).trim();
    Y.add(ae), Y.add("主角");
    const re = Object.entries(j).some(([me, ye]) => {
      if (!/底线/.test(me)) return !1;
      const we = String(ye ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
      return we ? ue(we[1], 1) / Math.max(1, ue(we[2], 1)) <= 0.3 : !1;
    }), se = m.debuffs.map((me) => me.dotPerTurn > 0 ? `${me.name}-${me.dotPerTurn}/轮` : me.name).join("·"), ge = [(ee == null ? void 0 : ee.tag) || "", se].filter(Boolean).join("·");
    g.push(
      pt(u, A, ae, "", "ally", {
        id: "hero",
        isHero: !0,
        fallbackHp: j.生命值 ?? (ee == null ? void 0 : ee.hp) ?? 24,
        fallbackMaxHp: j.最大生命值 ?? (ee == null ? void 0 : ee.maxHp) ?? 24,
        fallbackAc: ue(j.护甲等级AC, 13) + m.acBonus,
        fallbackDc: ue(j.异常DC, 12) + m.dcBonus,
        fallbackTag: ge,
        heroShield: m.shieldPoints,
        heroVehicle: m.vehiclePoints,
        weaponText: String(j.当前武器 || ""),
        armorText: String(j.当前防具 || ""),
        roleEntry: String(j.职业与等级 || ""),
        hasDebuff: m.debuffs.length > 0,
        baselineLow: re,
        seedSalt: L
      })
    );
    for (const [me, ye] of Object.entries(c))
      g.length >= 3 || Y.has(me) || (Y.add(me), g.push(
        pt(u, A, me, ye, "ally", {
          id: `ally_${g.length}`,
          roleEntry: String(I[me] ?? q[me] ?? ""),
          hasRolesRoot: Object.keys(I).length + Object.keys(q).length > 0,
          seedSalt: L
        })
      ));
    for (const me of R.slice(1)) {
      const ye = me.actorName || me.name || "";
      !ye || g.length >= 3 || Y.has(ye) || (Y.add(ye), g.push(
        pt(u, A, ye, "", "ally", {
          id: `ally_${g.length}`,
          fallbackHp: me.hp,
          fallbackMaxHp: me.maxHp,
          fallbackTag: me.tag,
          roleEntry: String(I[ye] ?? q[ye] ?? ""),
          seedSalt: L
        })
      ));
    }
    for (const [me, ye] of Object.entries(p))
      K.length >= 3 || W.has(me) || (W.add(me), K.push(
        pt(u, A, me, ye, "foe", {
          id: `foe_${K.length}`,
          roleEntry: String(I[me] ?? ""),
          seedSalt: L
        })
      ));
    for (const me of h) {
      const ye = me.actorName || me.name || "";
      !ye || K.length >= 3 || W.has(ye) || (W.add(ye), K.push(
        pt(u, A, ye, "", "foe", {
          id: `foe_${K.length}`,
          fallbackHp: me.hp,
          fallbackMaxHp: me.maxHp,
          fallbackTag: me.tag,
          roleEntry: String(I[ye] ?? ""),
          seedSalt: L
        })
      ));
    }
  }
  g.length || g.push(
    pt(u, A, "主角", "", "ally", {
      id: "hero",
      isHero: !0,
      seedSalt: L
    })
  ), K.length || K.push(
    pt(u, A, "敌影", "", "foe", { id: "foe_0", seedSalt: L })
  );
  const v = Math.max(z.length, $.length, 1), P = X.allowUnboundedBeats ? v : Math.min(6, v), N = (ee, ae, re = -1) => {
    for (let se = 0; se < ee.length; se++) {
      if (se === re) continue;
      const ge = ee[se], me = (ge == null ? void 0 : ge.name) ?? "";
      if (me && me.length >= 2 && ae.includes(me)) return se;
    }
    return -1;
  }, Q = g.map((ee) => ee.hp), C = g.map((ee) => ee.shield), ie = g.map((ee) => ee.vehicle), x = K.map((ee) => ee.hp), te = K.map((ee) => ee.shield), ne = K.map((ee) => ee.vehicle), fe = g.map(() => !1), oe = K.map(() => !1);
  if (t && !l.rawFightText) {
    const ee = u.isObj(t.主角) ? t.主角 : {}, ae = Yt(t.状态Buff), re = u.isObj(t.战斗) ? t.战斗 : {}, se = u.isObj(re.友方) ? re.友方 : {}, ge = u.isObj(re.敌方) ? re.敌方 : {};
    g.forEach((me, ye) => {
      if (me.isHero && typeof ee.生命值 == "number")
        Q[ye] = u.clamp(ue(ee.生命值, me.hp), 0, me.maxHp), C[ye] = ae.shieldPoints, ie[ye] = ae.vehiclePoints, fe[ye] = !0;
      else if (se[me.name] !== void 0) {
        const we = pt(u, A, me.name, se[me.name], "ally", {
          fallbackHp: me.hp,
          fallbackMaxHp: me.maxHp
        });
        Q[ye] = we.hp, C[ye] = we.shield, ie[ye] = we.vehicle, fe[ye] = !0;
      }
    }), K.forEach((me, ye) => {
      if (ge[me.name] !== void 0) {
        const we = pt(u, A, me.name, ge[me.name], "foe", {
          fallbackHp: me.hp,
          fallbackMaxHp: me.maxHp
        });
        x[ye] = we.hp, te[ye] = we.shield, ne[ye] = we.vehicle, oe[ye] = !0;
      }
    });
  }
  if (!!(l.rawFightText || U || _.length > 0) && z.length > 0)
    for (let ee = P - 1; ee >= 0; ee--) {
      const ae = z[ee] ?? {}, re = Qt(ae.roll || ae.formula, ae.result), se = ci(ae.dmg ?? ae.dmgRaw);
      if (se.total <= 0) continue;
      let ge = String(ae.move || "").trim(), me = String(ae.actorName || "").trim();
      if (!me && /[·•]/.test(ge)) {
        const Oe = ge.split(/[·•]/), Be = (Oe[0] ?? "").trim(), Ie = ae.side === "foe" ? K : g;
        (N(Ie, Be) >= 0 || ae.isCompanion || ae.side === "foe" && K.length > 1) && (me = Be, ge = Oe.slice(1).join("·").trim() || ge);
      }
      const ye = `${me} ${ge} ${ae.result || ""}`, we = !!(ae.isDotTick || /持续结算|DOT结算|灼烧结算|中毒结算|流血结算|\[[^\]]*DOT[^\]]*\]/i.test(ye)), De = /护盾|护罩|屏障|结界|铁壁|架盾|援护/.test(ye), Te = !we && !De && (se.isPlusSign || /治疗|包扎|急救|圣愈|恢复/.test(ye)), Pe = !we && !Te && /全体|群体|范围|横扫|震荡波|齐射|箭雨|手雷|燃烧瓶|爆破|AOE/i.test(ye);
      if (we) {
        const Oe = me || ye, Be = N(g, Oe), Ie = N(K, Oe);
        if (Be >= 0 && Ie < 0) {
          const $e = g[Be];
          !fe[Be] && $e && (Q[Be] = Math.min(
            $e.maxHp,
            (Q[Be] ?? 0) + se.total
          ));
        } else if (Ie >= 0 && Be < 0) {
          const $e = K[Ie];
          !oe[Ie] && $e && (x[Ie] = Math.min(
            $e.maxHp,
            (x[Ie] ?? 0) + se.total
          ));
        } else if (ae.side === "foe") {
          const $e = g[0];
          !fe[0] && $e && (Q[0] = Math.min($e.maxHp, (Q[0] ?? 0) + se.total));
        } else {
          const $e = K[0];
          !oe[0] && $e && (x[0] = Math.min($e.maxHp, (x[0] ?? 0) + se.total));
        }
      } else if (Te) {
        const Oe = ae.side === "foe", Be = Oe ? K : g, Ie = Oe ? oe : fe, $e = Oe ? x : Q, Ve = Math.max(0, N(Be, me || ye)), Ge = N(Be, `${ge} ${ae.result || ""}`, Ve), Ne = Ge >= 0 ? Ge : Ve, at = $e[Ne] ?? 0;
        !Ie[Ne] && at > 0 && ($e[Ne] = Math.max(1, at - se.total));
      } else if (re.outcome !== "miss" && re.outcome !== "fumble" && !se.isPlusSign) {
        const Oe = String(ae.dmg ?? ae.dmgRaw ?? ""), Be = /敌方?自伤|敌反伤|敌受反噬/.test(Oe), Ie = /(?:我方?|主角)自伤/.test(Oe);
        if (Be ? !0 : Ie ? !1 : ae.side === "ally" && !se.isSelfReflect || ae.side === "foe" && se.isSelfReflect)
          if (Pe)
            K.forEach((Ve, Ge) => {
              oe[Ge] || (x[Ge] = Math.min(Ve.maxHp, (x[Ge] ?? 0) + se.total));
            });
          else {
            const Ve = Math.max(0, N(K, ye)), Ge = K[Ve];
            !oe[Ve] && Ge && (x[Ve] = Math.min(Ge.maxHp, (x[Ve] ?? 0) + se.total));
          }
        else if (Pe)
          g.forEach((Ve, Ge) => {
            fe[Ge] || (Q[Ge] = Math.min(Ve.maxHp, (Q[Ge] ?? 0) + se.total));
          });
        else {
          const Ve = Math.max(0, N(g, ye)), Ge = g[Ve];
          !fe[Ve] && Ge && (Q[Ve] = Math.min(Ge.maxHp, (Q[Ve] ?? 0) + se.total));
        }
      }
    }
  const Se = [], Ee = [];
  for (let ee = 0; ee < P; ee++) {
    const ae = z[ee] ?? {}, re = $[ee] ?? {}, se = ae.side === "foe" || re.side === "foe" ? "foe" : "ally", ge = !!(ae.isCompanion || re.isCompanion);
    let me = String(ae.move || re.move || "攻击").trim(), ye = String(ae.actorName || "").trim();
    if (!ye && /[·•]/.test(me)) {
      const ke = me.split(/[·•]/), Ue = (ke[0] ?? "").trim(), tt = ke.slice(1).join("·").trim(), $t = N(se === "ally" ? g : K, Ue) >= 0, At = u.isObj(G.器物志) ? G.器物志 : {}, oi = u.isObj(G.道具) ? G.道具 : {}, Vt = !$t && (Object.keys(At).some(
        (rt) => rt && (rt === Ue || dt(rt) === Ue || Ue.includes(dt(rt)))
      ) || Object.keys(oi).some(
        (rt) => rt && (rt === Ue || dt(rt) === Ue || Ue.includes(dt(rt)))
      ));
      ($t || !Vt && (ge || se === "foe" && K.length > 1)) && (ye = Ue, me = tt || me);
    }
    const we = me, De = ae.roll || ae.formula || "", Te = ae.dmg ?? ae.dmgRaw, Pe = `${ye} ${we} ${ae.result || ""} ${Te ?? ""}`, Oe = se === "ally" ? g : K, Be = se === "ally" ? K : g;
    let Ie = typeof re.atkIdx == "number" ? u.clamp(re.atkIdx, 0, Oe.length - 1) : 0;
    if (l.rawFightText || typeof re.atkIdx != "number") {
      const ke = N(Oe, ye || Pe);
      ke >= 0 ? Ie = ke : se === "ally" && ge && g.length > 1 ? Ie = 1 + ee % (g.length - 1) : se === "foe" && (Ie = ee % K.length);
    }
    const $e = Oe[Ie] ?? Oe[0] ?? g[0];
    if (!$e) continue;
    const Ve = Qt(De, ae.result), Ge = ci(Te ?? re.dmgNum), Ne = re.artifact !== void 0 ? re.artifact : yl(
      u,
      y,
      A,
      $e.isHero ? j : null,
      G,
      we,
      !!(se === "ally" && $e.isHero)
    ), at = Object.entries(Z).find(
      ([ke]) => ke && (we.includes(ke) || ke.includes(we))
    ), kt = [at ? String(at[1] ?? "") : "", $e.actionPipe || "", $e.weaponText || ""].filter(Boolean).join(" "), ze = Ml(
      u,
      y,
      we,
      ae.result || "",
      `${we}|${$e.name}`,
      b,
      Ne,
      kt,
      d
    ), ut = !!(re.isDotTick || ae.isDotTick || ze.mech === "DOT" || /持续结算|DOT结算|灼烧结算|中毒结算|流血结算/.test(Pe)), Ot = ze.topology === "support" || Ge.isPlusSign || /治疗|包扎|急救|圣愈|护盾|援护|恢复/.test(Pe), yt = !Ot && !ut && !!(re.isAoe || ze.mech === "AOE" || /全体|群体|范围|横扫|震荡波|齐射|箭雨|手雷|燃烧瓶|爆破|AOE/i.test(Pe)), Mt = !Ot && !ut && !yt && !!(re.isMultiHit || ze.mech === "连击" || /连斩|连击|连射|三连|双连|乱舞|多段|速射/.test(Pe));
    let Qe = se === "ally" ? "foe" : "ally", Ye = Be, Ke = typeof re.defIdx == "number" ? u.clamp(re.defIdx, 0, Ye.length - 1) : -1, Fe = "foe_single";
    if (ut) {
      const ke = ye || Pe, Ue = N(g, ke), tt = N(K, ke);
      Ue >= 0 && tt < 0 ? (Qe = "ally", Ye = g, Ke = Ue) : tt >= 0 && Ue < 0 ? (Qe = "foe", Ye = K, Ke = tt) : (Qe = se === "ally" ? "foe" : "ally", Ye = Qe === "foe" ? K : g, Ke < 0 && (Ke = 0)), Fe = "foe_single";
    } else if (Ot) {
      Qe = se, Ye = Oe;
      const ke = typeof re.assistIdx == "number" ? u.clamp(re.assistIdx, 0, Oe.length - 1) : N(Oe, `${we} ${ae.result || ""}`, Ie);
      ke >= 0 && ke !== Ie ? (Ke = ke, Fe = "ally_assist") : (Ke = Ie, Fe = "self");
    } else if (Ge.isSelfReflect) {
      const ke = String(Te ?? ""), Ue = /敌方?自伤|敌反伤|敌受反噬/.test(ke), tt = /(?:我方?|主角)自伤/.test(ke);
      if (Qe = Ue ? "foe" : tt ? "ally" : se, Ye = Qe === "foe" ? K : g, Qe === se)
        Ke = Ie;
      else if (Ke < 0 && (Ke = N(Ye, Pe)), Ke < 0) {
        const Tt = Ye.findIndex(
          ($t, At) => (Qe === "foe" ? x[At] ?? 0 : Q[At] ?? 0) > 0
        );
        Ke = Math.max(Tt, 0);
      }
      Fe = "foe_single";
    } else {
      if (Ke < 0 && (Ke = N(Ye, Pe)), Ke < 0 && Ve.vsType === "AC" && Ve.targetVal !== null) {
        const ke = Ye.findIndex(
          (Ue, tt) => Ue.ac === Ve.targetVal && (Qe === "foe" ? x[tt] ?? 0 : Q[tt] ?? 0) > 0
        );
        ke >= 0 && (Ke = ke);
      }
      if (Ke < 0) {
        const ke = Ye.findIndex(
          (Ue, tt) => (Qe === "foe" ? x[tt] ?? 0 : Q[tt] ?? 0) > 0
        );
        Ke = Math.max(ke, 0);
      }
      re.actionTopology === "status_control" ? Fe = "status_control" : Ne != null && Ne.fieldHazard ? Fe = "field_deploy" : ze.topology === "status_control" && Ge.total === 0 || /眩晕|束缚|缴械|破甲|嘲讽|威慑|定身|封锁/.test(`${we} ${ae.result || ""}`) && Ge.total === 0 ? Fe = "status_control" : yt ? Fe = "foe_aoe" : Fe = "foe_single";
    }
    const st = Ye[Ke] ?? Ye[0] ?? K[0];
    if (!st) continue;
    const St = Ve.vsType === "AC" && Ve.targetVal !== null ? Ve.targetVal : st.ac, et = De || ae.result ? Ve.outcome : re.outcome || "hit", _t = Fe === "self", Kt = Fe === "ally_assist", mt = Fe === "status_control", le = mt ? ((_e = `${we} ${ae.result || ""}`.match(
      /眩晕|束缚|缴械|破甲|嘲讽|威慑|定身|压制|封锁|驱散/
    )) == null ? void 0 : _e[0]) ?? "控制" : "", be = typeof re.dmgNum == "number" ? Math.max(0, re.dmgNum) : Ge.total, Le = !!(re.trueDmg || ze.mech === "穿盾真伤" || /穿盾真伤|穿盾|真伤|无视护盾/.test(Pe)), He = Mt ? re.hitCount || 3 : 1, pe = Fe === "foe_aoe" ? Ye.map((ke, Ue) => Ue).filter(
      (ke) => (Qe === "foe" ? x[ke] ?? 0 : Q[ke] ?? 0) > 0 || ke === Ke
    ) : [Ke], Xe = {
      allyHp: [...Q],
      allySh: [...C],
      allyVh: [...ie],
      foeHp: [...x],
      foeSh: [...te],
      foeVh: [...ne]
    }, qe = Qe === "foe" ? x : Q, Ze = Qe === "foe" ? te : C, We = Qe === "foe" ? ne : ie, it = hi(st, qe[Ke] ?? 0), lt = Ee.map((ke) => ({ ...ke }));
    let ve = null;
    Ne != null && Ne.fieldHazard && et !== "fumble" && (ve = { ...Ne.fieldHazard, targetSide: Qe, targetIdx: Ke, bornBeat: ee }, Ee.push(ve));
    const ht = Ee.map((ke) => ({ ...ke }));
    let nt = null, Ae = "normal", xe = 0, Ce = !1, Je = 0, gt = !1, Dt = 0, bt = !1;
    const Gt = [];
    if (_t || Kt) {
      const ke = ze.form === "护盾" || /护盾|护罩|屏障|结界|铁壁|架盾|援护/.test(Pe);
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
          const Vt = Ze[ke] ?? 0;
          if (Vt > 0 && Ue > 0) {
            const rt = Math.min(Vt, Ue);
            Ze[ke] = Vt - rt, Ue -= rt, ke === Ke && (xe = rt, Ze[ke] === 0 && (Ce = !0));
          }
          const Ft = We[ke] ?? 0;
          if (Ft > 0 && Ue > 0) {
            const rt = Math.min(Ft, Ue);
            We[ke] = Ft - rt, Ue -= rt, ke === Ke && (Je = rt, We[ke] === 0 && (gt = !0));
          }
        }
        const tt = qe[ke] ?? 0, Tt = Ye[ke], $t = !re.lethal && (U || _.length > 0) && Tt && Tt.hp > 0 ? 1 : 0, At = re.lethal && ke === Ke ? 0 : Math.max($t, tt - Ue), oi = Math.max(0, tt - At);
        qe[ke] = At, ke === Ke && (Dt = oi), tt > 0 && At === 0 && (bt = !0, Gt.push(ke));
      }
      !Le && !ut ? xe > 0 && Je === 0 && Dt === 0 && !Ce ? Ae = "shield_absorb" : gt ? Ae = "vehicle_break" : Ce ? Ae = "shield_break" : Je > 0 && Dt === 0 && (Ae = "vehicle_absorb") : ut && (Ae = "dot_tick");
    }
    const El = hi(st, qe[Ke] ?? 0), ki = st.isSwarm && !_t && !Kt && !mt && et !== "miss" && et !== "fumble" ? Math.max(0, it - El) : 0, kl = {
      allyHp: [...Q],
      allySh: [...C],
      allyVh: [...ie],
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
    const Dl = Math.max(1, st.maxHp), Ht = u.clamp(be / Dl, 0, 1.5);
    let Lt = typeof re.intensityOverride == "number" ? re.intensityOverride : 1;
    typeof re.intensityOverride != "number" && (et === "miss" || et === "fumble" ? Lt = 0 : ut || mt || Ae === "warp_apply" ? Lt = 1 : _t || Kt ? Lt = Ht >= 0.3 ? 2 : 1 : bt || Ht >= 0.55 ? Lt = 3 : et === "crit" || Ht >= 0.3 || Ce || gt || ki >= 2 ? Lt = 2 : Ht >= 0.12 ? Lt = 1 : Lt = 0);
    const Li = ze.mech || (Le ? "穿盾真伤" : ut ? "DOT" : yt ? "AOE" : Mt ? "连击" : "单体"), Ll = {
      form: ze.form,
      elem: ze.elem,
      mech: Li,
      explicit: ze.explicitOrtho,
      rawTag: `[${ze.form}/${ze.elem}/${Li}]`
    }, ni = we.match(/(?:MP|魔力|精力)\s*[-－]\s*(\d+)|耗蓝\s*(\d+)/i), Ti = ni ? ue(ni[1] || ni[2], 0) : 0, Tl = Object.keys(Z).find(
      (ke) => ke && we.includes(dt(ke))
    ), Al = Ti > 0 || !!Tl || /主动技|奥义|战技|法术/.test(we), Ai = (S ^ Math.imul(ee + 1, 2654435761) ^ Math.imul(w, 2246822519)) >>> 0, Ol = Ne ? `${Ne.rawName || ""} ${Ne.name || ""} ${Ne.desc || ""}` : "", Pl = `${we} ${ae.result || ""} ${kt} ${Ol}`, Oi = re.weaponVariant || ze.weaponVariant || "", Pt = Oi ? ul(y, Oi) : null, Xt = Pt ? {
      id: Pt.id,
      label: Pt.label,
      explicit: !0,
      isCustom: !!Pt.isCustom,
      customVariant: Pt.customVariant || null
    } : ml(y, ze.weaponKey, Pl, b, Ai), Pi = u.clamp(Math.round(Lt), 0, Zt.length - 1), Il = Zt[Pi] ?? $n;
    Se.push({
      bIdx: ee,
      side: se,
      targetSide: Qe,
      atkIdx: Ie,
      defIdx: Ke,
      targetIdxs: pe,
      killedIdxs: Gt,
      actionTopology: Fe,
      isSelf: _t,
      isAssist: Kt,
      isControl: mt,
      controlLabel: le,
      mpCost: Ti,
      isActiveSkill: Al,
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
      orthoTags: Ll,
      routeTier: ze.routeTier,
      weaponKey: Pt ? Pt.weaponKey : ze.weaponKey,
      weaponLabel: ze.weaponLabel,
      weaponVariant: Xt.id,
      weaponVariantLabel: Xt.label,
      weaponVariantExplicit: Xt.explicit,
      customWeaponVariant: Xt.customVariant || null,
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
      dmgRatio: Ht,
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
      intensityTier: Pi,
      intensity: Il,
      pre: Xe,
      post: kl,
      beatSeed: Ai
    });
  }
  const de = String(B.地点 || X.loc || "").trim(), Re = String(B.地点简记 || B.场景简记 || X.locSummary || "").trim(), he = String(B.时间 || X.time || "").trim(), Me = gi(de, Re, he, X);
  return {
    context: {
      floorId: typeof l.floorId == "number" ? l.floorId : -1,
      kind: "combat",
      seed: S,
      geneSeed: L,
      loc: de,
      locSummary: Re,
      time: he,
      indoor: Me.indoor,
      activeWorldPacks: o,
      worldPackLabels: n,
      worldDomain: b,
      worldDomainLabel: a.worldDomainLabel,
      domainSubTone: a.domainSubTone,
      domainSubToneLabel: a.domainSubToneLabel,
      domainConfidence: a.confidence,
      domainInfo: a,
      adapterId: o.join("+"),
      adapterLabel: V,
      propStyle: Me.propStyle,
      biome: Me.biome,
      weather: Me.weather,
      atmo: Me.atmo,
      round: M,
      initiativeSide: M.initiativeSide
    },
    roster: { allies: g, foes: K },
    timeline: {
      events: Se,
      beatMs: Se.length === 1 ? 1560 : 1480
    },
    delta: {
      beatCount: Se.length,
      totalAllyDmg: Se.filter((ee) => ee.side === "ally" && !ee.isSelf && !ee.isAssist).reduce((ee, ae) => ee + ae.dmg, 0),
      totalFoeDmg: Se.filter((ee) => ee.side === "foe" && !ee.isSelf && !ee.isAssist).reduce((ee, ae) => ee + ae.dmg, 0),
      kills: Se.filter((ee) => ee.killed).map((ee) => `${ee.defName}(B${ee.bIdx + 1})`),
      breaks: Se.filter((ee) => ee.shieldBroken || ee.vehicleBroken).map((ee) => `${ee.defName}:${ee.vehicleBroken ? "爆甲" : "破盾"}`),
      hazardsDeployed: Se.filter(
        (ee) => ee.spawnedHazard !== null
      ).map((ee) => `${ee.spawnedHazard.label}(B${ee.bIdx + 1})`)
    },
    control: {
      parserVersion: ll,
      seed: S,
      geneSeed: L,
      recipeSalt: w,
      chaosMix: H,
      recipeLock: k
    }
  };
}
function Fn(s, l, u) {
  return {
    PARSER_VER: ll,
    ORTHO_AXES: vl,
    DOMAIN_LABELS: al,
    SUBTONE_LABELS: sl,
    WEAPON_ARCHETYPES: qt,
    WEAPON_VARIANTS: wi,
    INTENSITY_PROFILES: Zt,
    ITEM_MODE_LABELS: nl,
    STACK_STYLE_LABELS: ol,
    extractOrthoTags: il,
    detectWorldDomain: (y, A) => dl(s, y, A),
    resolveWeaponArchetype: Jt,
    resolveWeaponVariant: (y, A, T, X) => ml(l, y, A, T, X),
    findWeaponVariantOwner: (y) => ul(l, y),
    parseRollFormula: Qt,
    parseDamageBreakdown: ci,
    parseItemProfile: (y, A, T, X) => yl(s, l, u, y, A, T, X),
    resolveSemantics: (y, A, T, X, G, B, j) => Ml(
      s,
      l,
      y,
      A,
      T,
      X,
      G,
      B,
      j
    ),
    normalizeCombatScene: (y) => Xn({ kernel: s, worldAdapters: l, hooks: u }, y),
    parseRawFightBlock: hl,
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
}, Wn = {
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
}, xt = {
  snap: { key: "snap", windEnd: 0.2, hitCut: 0.22, actDur: 0.36, label: "瞬发" },
  standard: { key: "standard", windEnd: 0.3, hitCut: 0.34, actDur: 0.42, label: "标准" },
  heavy_charge: { key: "heavy_charge", windEnd: 0.44, hitCut: 0.48, actDur: 0.36, label: "蓄力" },
  delayed_burst: { key: "delayed_burst", windEnd: 0.34, hitCut: 0.5, actDur: 0.38, label: "延迟" }
}, zn = {
  key: "standard",
  windEnd: 0.3,
  hitCut: 0.34,
  actDur: 0.42,
  label: "标准"
}, Un = {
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
}, qn = Object.keys(ot.trajectory).filter(
  (s) => !["wrap_shield", "support_beam", "status_seal"].includes(s)
), Jn = Object.keys(ot.material), Wi = Object.keys(ot.windup), zi = Object.keys(ot.impact).filter(
  (s) => s !== "none"
), Ui = Object.keys(ot.aftermath), qi = Object.keys(ot.modifier), Qn = Object.keys(xt);
function Ji(s) {
  return s === "ruins" || s === "forest" || s === "town" || s === "mountain" || s === "castle";
}
function Zn(s) {
  return s === "day" || s === "dusk" || s === "night" || s === "war";
}
function Wt(s, l, u) {
  if (!l || l.length === 0) return [...s];
  const y = s.filter((A) => l.includes(A));
  return y.length > 0 ? y : [...u];
}
function xn(s) {
  const { kernel: l, parser: u, worldAdapters: y } = s;
  function A(T, X, G) {
    const B = y.composeEnvelope(T), j = B.hasFantasy ? "fantasy" : "realistic", F = /* @__PURE__ */ new Set(), J = /* @__PURE__ */ new Set(), I = /* @__PURE__ */ new Map(), Z = G instanceof Set ? G : /* @__PURE__ */ new Set();
    let t = null, q = 0;
    function z(p, c) {
      const i = [...p];
      for (let e = i.length - 1; e > 0; e--) {
        const f = Math.floor(c() * (e + 1)), o = i[e], n = i[f];
        o !== void 0 && n !== void 0 && (i[e] = n, i[f] = o);
      }
      return i;
    }
    function $(p, c, i) {
      var v, P, N, Q;
      const e = l.makeRng((p.beatSeed ^ X ^ 2654435761) >>> 0), f = i && typeof i == "object" ? i : {}, o = c ? null : B, n = o != null && o.allowedMaterials && o.allowedMaterials.length > 0 ? o.allowedMaterials : Jn;
      let V, D, d, O, b, a, M;
      if (p.isDotTick)
        V = ["aura_ring", "converge"], D = ["point_burst"], d = [
          p.toneKey === "GREEN" ? "caustic_mist" : j === "fantasy" ? "thermal_flame" : "thermal_smoke"
        ], O = ["snap"], b = [p.toneKey === "GREEN" ? "toxic_bloom" : "flame_spire"], a = [p.toneKey === "GREEN" ? "acid_drip" : "embers_smoke"], M = ["std", "low_sweep"];
      else if (p.isSelf || p.isAssist)
        V = ["aura_ring", "converge"], D = [p.baseTrajectory], d = [p.baseMaterial], O = [p.baseCadence || "standard"], b = ["none"], a = ["crystal_shards", "shock_motes"], M = ["std"];
      else if (p.isControl)
        V = ["reticle_lock", "pulse_charge"], D = [p.baseTrajectory === "tether_lash" ? "tether_lash" : "status_seal"], d = [p.baseMaterial], O = ["snap"], b = ["shock_ring"], a = ["shock_motes", "sparks_chips"], M = ["std", "low_sweep"];
      else if (c)
        V = [...Wi], D = [...qn], d = [...n], O = [...Qn], b = [...zi], a = [...Ui], M = [...qi];
      else {
        const C = p.baseTrajectory || "close_slash", ie = n.includes(p.baseMaterial) ? p.baseMaterial : n[0] ?? "steel", x = {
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
        V = Wt(x[C] ?? Wi, o == null ? void 0 : o.allowedWindups, [
          "converge",
          "stance_brace"
        ]), D = Wt(Un[C] ?? [C], o == null ? void 0 : o.allowedTrajectories, [C]), d = [ie], O = p.baseCadence ? [p.baseCadence, ...p.baseCadence === "snap" ? ["standard"] : ["snap"]] : ["standard", "snap"], b = Wt(te[ie] ?? zi, o == null ? void 0 : o.allowedImpacts, [
          "cross_star",
          "shock_ring"
        ]), a = Wt(ne[ie] ?? Ui, o == null ? void 0 : o.allowedAftermaths, [
          "sparks_chips",
          "dust_debris"
        ]), M = ((v = p.orthoTags) == null ? void 0 : v.mech) === "连击" ? ["double_echo", "std", "low_sweep", "high_drop"] : [...qi];
      }
      const m = f.weaponVariant ? u.findWeaponVariantOwner(f.weaponVariant) : null;
      if (m && !f.trajectory) {
        const C = u.WEAPON_ARCHETYPES[m.weaponKey];
        C && ot.trajectory[C.trajectory] && (D = [C.trajectory]);
      }
      f.windup && ot.windup[f.windup] && (V = [f.windup]), f.trajectory && (ot.trajectory[f.trajectory] || y.getCustomTrajectory(f.trajectory)) && (D = [f.trajectory]), f.material && (ot.material[f.material] || y.getCustomMaterial(f.material)) && (d = [f.material]), f.cadence && xt[f.cadence] && (O = [f.cadence]), f.impact && ot.impact[f.impact] && (b = [f.impact]), f.aftermath && ot.aftermath[f.aftermath] && (a = [f.aftermath]), f.modifier && ot.modifier[f.modifier] && (M = [f.modifier]);
      const r = [];
      for (const C of D)
        for (const ie of d)
          for (const x of O)
            for (const te of b)
              for (const ne of M)
                r.push({ t: C, m: ie, c: x, im: te, md: ne, sig: `${C}|${ie}|${x}|${te}|${ne}` });
      const S = z(r, e);
      let L = S.find(
        (C) => !F.has(C.sig) && !Z.has(C.sig) && C.sig !== t
      );
      L || (L = S.find((C) => !F.has(C.sig) && C.sig !== t)), L || (q++, L = S.find((C) => C.sig !== t) ?? S[0]);
      const w = L ?? {
        t: "close_slash",
        m: "steel",
        c: "standard",
        im: "cross_star",
        md: "std",
        sig: "close_slash|steel|standard|cross_star|std"
      }, H = z(V, e), k = z(a, e);
      let _ = H[0] ?? "converge", R = k[0] ?? "sparks_chips";
      for (const C of H) {
        let ie = !1;
        for (const x of k) {
          const te = `${C}|${w.sig}|${x}`;
          if (!J.has(te)) {
            _ = C, R = x, ie = !0;
            break;
          }
        }
        if (ie) break;
      }
      const h = !F.has(w.sig);
      F.add(w.sig), J.add(`${_}|${w.sig}|${R}`), Z.add(w.sig), t = w.sig;
      const E = xt[w.c] ?? zn, g = p.weaponKey === "shield_ward" || j === "fantasy" && (p.beatSeed & 1) === 1 ? "dome" : "bulwark", K = m ? m.weaponKey : p.weaponKey;
      let Y = m ? m.id : p.weaponVariant || "", W = m ? m.label : p.weaponVariantLabel || "";
      const U = (P = u.WEAPON_VARIANTS) == null ? void 0 : P[K];
      if (!m && !p.weaponVariantExplicit && U && U.length > 0) {
        let C = I.get(K);
        C || (C = /* @__PURE__ */ new Set(), I.set(K, C));
        const ie = z(U, e), x = ie.find((te) => !C.has(te.id)) ?? ie[0];
        x && (Y = x.id, W = x.label, C.add(x.id));
      } else if (Y && K) {
        let C = I.get(K);
        C || (C = /* @__PURE__ */ new Set(), I.set(K, C)), C.add(Y);
      }
      return {
        windup: _,
        trajectory: w.t,
        material: w.m,
        cadenceKey: w.c,
        cadence: E,
        impact: w.im,
        aftermath: R,
        modifier: w.md,
        shieldStyle: g,
        weaponKeyOverride: m ? m.weaponKey : "",
        weaponVariant: Y,
        weaponVariantLabel: W,
        deckMeta: {
          primarySig: w.sig,
          uniqueInScene: h,
          primaryPoolSize: S.length,
          deckCycles: q
        },
        labels: {
          windup: ot.windup[_] ?? _,
          trajectory: ot.trajectory[w.t] ?? ((N = y.getCustomTrajectory(w.t)) == null ? void 0 : N.label) ?? w.t,
          material: ot.material[w.m] ?? ((Q = y.getCustomMaterial(w.m)) == null ? void 0 : Q.label) ?? w.m,
          cadence: E.label,
          impact: ot.impact[w.im] ?? w.im,
          aftermath: ot.aftermath[R] ?? R,
          modifier: ot.modifier[w.md] ?? w.md,
          weaponVariant: W
        }
      };
    }
    return {
      draw: $,
      getSummary: () => ({
        sceneUniquePrimary: F.size,
        sceneUniqueFull: J.size,
        persistentDrawn: Z.size,
        deckCycles: q
      })
    };
  }
  return {
    createNonRepeatingDeck: A
  };
}
function vn(s) {
  const { kernel: l, vfxExt: u, worldAdapters: y, stageHooks: A } = s, {
    drawCqRigAssetOnMain: T,
    drawCustomWeaponOverlay: X,
    drawCustomVfxOverlay: G,
    drawHeavyCarvedToken: B,
    drawGroundScars: j,
    drawFieldHazards: F
  } = s.tokenPainter, {
    evalConvergeMotes: J,
    resolveElemRamp: I,
    renderWindup: Z,
    renderTrajectoryWithMaterial: t,
    renderImpact: q,
    renderAftermath: z,
    drawDefenseOverlayVfx: $
  } = s.vfxPipeline;
  function p(o, n, V, D, d, O, b, a = 18, M = 112) {
    const m = n.artifact;
    if (!m || V < 0.03 || V > 0.58) return;
    const r = V < 0.13 ? l.easeOutCubic((V - 0.03) / 0.1) : 1, S = V > 0.48 ? 1 - (V - 0.48) / 0.1 : 1, L = l.clamp(r * S, 0, 1);
    if (L <= 0.05) return;
    const w = [b.K2, b.GREEN.mid, b.CYAN.mid, b.VIOLET.mid, b.GOLD.mid], H = [b.K3, b.GREEN.hi, b.CYAN.hi, b.VIOLET.hi, b.GOLD.hi], k = w[m.qualityTier] ?? b.K2, _ = H[m.qualityTier] ?? b.K3, R = l.getTone(b, n.toneKey);
    o.save(), o.globalAlpha = L, o.font = '900 8.5px "JetBrains Mono","PingFang SC",monospace';
    const E = `${m.name.length > 9 ? `${m.name.slice(0, 9)}…` : m.name}${m.charges ? ` [${m.charges}]` : ""}`, g = Math.ceil(o.measureText(E).width), K = m.fieldHazard ? `${m.modeLabel}·${m.fieldHazard.label}` : n.weaponLabel || m.modeLabel, Y = Math.min(
      Math.max(88, O - 12),
      26 + Math.max(g, Math.ceil(o.measureText(K).width)) + 10
    ), W = 22, U = l.clamp(Math.round(D - Y / 2), 6, Math.max(6, O - Y - 6)), v = Math.max(a, M - W - 4), P = l.clamp(Math.round(d - 102 - (1 - r) * 6), a, v), N = Math.max(32, Y - 28);
    o.fillStyle = b.K0, o.fillRect(U, P, Y, W), o.strokeStyle = k, o.lineWidth = 1.5, o.strokeRect(U + 0.5, P + 0.5, Y - 1, W - 1), o.fillStyle = b.K1, o.fillRect(U + 2, P + 2, 18, 18), o.imageSmoothingEnabled = !1, m.customIconRig && T(o, m.customIconRig, U + 11, P + 11, 16, 16) || l.drawMatrix16(o, m.iconKey, U + 3, P + 3, b, R, 1), o.fillStyle = _, o.textAlign = "left", o.textBaseline = "middle", o.fillText(E, U + 24, P + 7.5, N), o.font = '800 7.5px "JetBrains Mono","PingFang SC",monospace', o.fillStyle = b.K2, o.fillText(K, U + 24, P + 16, N), o.restore();
  }
  function c(o, n, V, D, d, O, b, a, M, m, r, S) {
    if (!b || O >= 0.78) return;
    const L = V.side === "foe" && !V.isDotTick, w = O < 0.14 ? l.easeOutCubic(l.clamp(O / 0.14, 0, 1)) : 1, H = O > 0.64 ? 1 - l.easeInQuad(l.clamp((O - 0.64) / 0.14, 0, 1)) : 1, k = Math.min(w, H);
    if (k <= 0.03) return;
    o.save();
    const _ = n < 340, R = V.isDotTick ? "*" : V.isAssist ? "+" : L ? "<" : ">", h = _ ? m.slice(0, 4) : m, E = Math.max(66, Math.min(138, Math.round(n * (_ ? 0.36 : 0.42))));
    o.font = `${_ ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`;
    const g = h ? Math.ceil(o.measureText(h).width) + 7 : 0;
    o.font = `${_ ? "900 8.5px" : "900 9.5px"} "JetBrains Mono","PingFang SC",monospace`;
    const K = Math.min(E, Math.ceil(o.measureText(r).width));
    o.font = '900 7.5px "JetBrains Mono",monospace';
    const Y = S ? Math.ceil(o.measureText(S).width) + 11 : 0, W = !_ && d > 1 && d <= 8, U = W ? d * 5 + 6 : 0, v = 12 + g + K + Y + U, P = l.clamp(v + 14, Math.min(110, n - 12), Math.max(110, n - 12)), N = _ ? 18 : 20, Q = Math.max(22, Math.round(l.lerp(22, P, k))), ie = Math.round(n * 0.5) - Math.round(Q / 2), x = Math.round(l.lerp(3, _ ? 17 : 18, k)), te = L ? a.RED : V.isAssist ? a.GREEN : M;
    o.globalAlpha = l.clamp(k * 1.4, 0, 1), o.fillStyle = "rgba(0,0,0,0.62)", o.fillRect(ie + 2, x + 2, Q, N), o.fillStyle = a.K0, o.fillRect(ie - 1, x - 1, Q + 2, N + 2), o.fillStyle = a.K1, o.fillRect(ie + 1, x + 1, Q - 2, N - 2), o.fillStyle = a.K0, o.fillRect(ie + 2, x + 2, Q - 4, N - 4), o.fillStyle = te.mid, o.fillRect(ie, x, Q, 1), o.fillRect(ie, x + N - 1, Q, 1), o.fillRect(ie, x + 1, 3, N - 2), o.fillRect(ie + Q - 3, x + 1, 3, N - 2);
    const ne = Math.max(2, Math.round(Math.max(0, Q - 8) * l.clamp(O / 0.78, 0, 1)));
    if (o.fillStyle = a.K1, o.fillRect(ie + 4, x + N - 3, Math.max(0, Q - 8), 1), o.fillStyle = te.mid, o.fillRect(ie + 4, x + N - 3, ne, 1), Q > 42) {
      o.save(), o.beginPath(), o.rect(ie + 4, x + 1, Q - 8, N - 4), o.clip();
      const fe = x + Math.round((N - 2) * 0.5);
      let oe = ie + Math.max(6, Math.round((Q - v) * 0.5));
      if (o.font = '900 8.5px "JetBrains Mono","PingFang SC",monospace', o.textAlign = "left", o.textBaseline = "middle", o.fillStyle = te.hi, o.fillText(R, oe, fe), oe += 10, h && (o.font = `${_ ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`, o.fillStyle = a.K2, o.fillText(h, oe, fe), oe += Math.ceil(o.measureText(h).width) + 6), o.font = `${_ ? "900 8.5px" : "900 9.5px"} "JetBrains Mono","PingFang SC",monospace`, o.fillStyle = a.K3, o.fillText(r, oe, fe, E), oe += K + 5, S) {
        o.font = '900 7.5px "JetBrains Mono",monospace';
        const ce = Math.ceil(o.measureText(S).width) + 7;
        o.fillStyle = a.K1, o.fillRect(oe, x + Math.round((N - 10) * 0.5), ce, 10), o.strokeStyle = te.mid, o.lineWidth = 1, o.strokeRect(oe + 0.5, x + Math.round((N - 10) * 0.5) + 0.5, ce - 1, 9), o.fillStyle = te.hi, o.fillText(S, oe + 3.5, fe), oe += ce + 5;
      }
      if (W)
        for (let ce = 0; ce < d; ce++)
          o.fillStyle = ce === D ? te.hi : ce < D ? a.K2 : a.K1, o.fillRect(oe + ce * 5, x + 7.5, 3, 3);
      o.restore();
    }
    o.restore();
  }
  function i(o, n) {
    const V = !(o != null && o.isSwarm) && (o == null ? void 0 : o.sizeClass) === "colossal", D = !(o != null && o.isSwarm) && (o == null ? void 0 : o.sizeClass) === "compact", d = n ? V ? 30 : D ? 24 : 26 : V ? 36 : D ? 26 : 30, O = n ? 2 : V ? 4 : 3, b = o != null && o.isSwarm ? n ? 6 : 10 : 0;
    return Math.ceil(d * 0.5) + O + b;
  }
  function e(o, n, V, D, d) {
    const O = !!d.isCompact || o < 170, b = d.safeBox, a = Math.round(n * 0.44), M = Math.min(n - (O ? 6 : 8), b.y1), m = Math.max(a + 6, M - (O ? 6 : 7)), r = Math.round((M + m) * 0.5), S = (L, w) => {
      const H = L.length, k = Math.max(15, ...L.map((h) => i(h, O))), _ = w ? Math.max(Math.round(o * 0.58), b.x1 - k) : Math.min(Math.round(o * 0.42), b.x0 + k), R = Math.round(w ? o * (O ? 0.62 : 0.65) : o * (O ? 0.38 : 0.35));
      return L.map((h, E) => {
        const g = i(h, O);
        let K, Y = M;
        if (H <= 1) {
          const v = O ? 0.27 : 0.28;
          K = Math.round(w ? o * (1 - v) : o * v);
        } else if (H === 2)
          K = E === 0 ? R : _, Y = E === 0 ? M : m;
        else {
          const v = E / Math.max(1, H - 1);
          K = Math.round(l.lerp(R, _, v)), Y = E === 0 ? M : E === 1 ? m : r;
        }
        const W = Math.min(b.x0 + g, Math.round(o * 0.44)), U = Math.max(b.x1 - g, Math.round(o * 0.56));
        return {
          x: l.clamp(K, w ? Math.round(o * 0.54) : W, w ? U : Math.round(o * 0.46)),
          y: Y,
          halfW: g
        };
      });
    };
    return { horizonY: a, allyPos: S(V, !1), foePos: S(D, !0) };
  }
  function f(o, n, V, D, d, O, b) {
    var Fe, st, St, et, _t, Kt, mt;
    const a = y.getEffectivePalette((b == null ? void 0 : b.pal) ?? l.getPal()), M = n.width, m = n.height, r = n.getContext("2d", { alpha: !1 });
    if (!r) return null;
    r.imageSmoothingEnabled = !1;
    const S = (b == null ? void 0 : b.metrics) ?? l.computeStageMetrics(V.w, V.h, M, m), L = S.safeBox, w = S.isCompact || M < 170, H = S.scale, k = O.context, _ = O.roster, R = O.timeline, h = O.control, E = [], g = [], K = D * 1e-3, Y = R.events.length;
    if (Y === 0) return null;
    const W = Math.floor(D / R.beatMs), U = W < Y, v = Math.min(Y - 1, Math.max(0, W)), P = R.events[v];
    if (!P) return null;
    const N = U ? l.clamp((D - W * R.beatMs) / R.beatMs, 0, 1) : 1, Q = l.getTone(a, P.toneKey), C = P.recipe, ie = C.cadence, x = ie.hitCut, te = !U || N >= x, ne = te ? P.post : P.pre, fe = te ? P.hazardsAfter : P.hazardsBefore, oe = P.intensity, { horizonY: ce, allyPos: Se, foePos: Ee } = e(M, m, _.allies, _.foes, S), de = P.outcome === "fumble", Re = P.outcome === "miss", he = Re || de, Me = P.outcome === "crit", _e = { x: Math.round(M * 0.5), y: Math.round(m - 8), halfW: 16 }, ee = (P.side === "ally" ? Se[P.atkIdx] : Ee[P.atkIdx]) ?? (P.side === "ally" ? Se[0] : Ee[0]) ?? _e, ae = P.targetSide === "foe" ? Ee : Se, re = ae[P.defIdx] ?? ae[0] ?? _e, se = P.targetIdxs.map((le, be) => ({
      ...ae[le] ?? re,
      ti: le,
      delay: be * 0.055
    }));
    let ge = 0, me = 0;
    if (U && !P.isSelf && !P.isAssist && !P.isDotTick && N >= x && N <= x + 0.24) {
      const le = 1 - (N - x) / 0.24;
      let be = oe.shake;
      if (he ? be = Re && P.missKind === "deflect" ? 1 : 0 : P.fullAbsorb && (be = 1), P.killed ? be = Math.max(be, 4) : (Me || P.shieldBroken || P.vehicleBroken) && (be = Math.max(be, 3)), be > 0) {
        const Le = !!(S.isNarrow || w), He = Le ? P.killed ? 4 : Me || P.shieldBroken ? 3 : 2 : P.killed ? 6 : Me || P.shieldBroken ? 5 : 4, pe = Le ? 1 : 2;
        ge = l.clamp(
          Math.round(Math.sin(D * 0.46) * be * H * le),
          -He,
          He
        ), me = be >= 3 ? l.clamp(Math.round(-Math.min(2, be * 0.5) * H * le), -pe, pe) : 0;
      }
    }
    const ye = l.getBakedBg(
      M,
      m,
      k.biome,
      k.atmo,
      k.indoor,
      h.seed,
      a,
      (b == null ? void 0 : b.paletteId) || l.prefs.paletteId
    );
    ye ? r.drawImage(ye, 0, 0) : (r.fillStyle = a.K0, r.fillRect(0, 0, M, m)), j(r, O, W, N, Se, Ee, a), F(r, fe, Se, Ee, K, a, "back");
    const we = I(C.material, a, Q);
    let De = null;
    if (U)
      if (P.isSelf || P.isAssist) {
        const le = P.defenseEvent === "support_shield";
        De = {
          active: !0,
          mode: "support",
          focusX: re.x,
          focusY: re.y,
          windP: l.clamp(N / Math.max(0.1, x), 0, 1),
          intensity: 0.65,
          ramp: le ? I("cryo_shard", a, a.CYAN) : I(
            C.material === "holy_light" ? "holy_light" : "caustic_mist",
            a,
            a.GREEN
          )
        };
      } else N < x ? De = {
        active: !0,
        mode: "windup",
        focusX: ee.x,
        focusY: ee.y,
        windP: l.clamp(N / Math.max(0.05, x), 0, 1),
        intensity: 0.45 + (oe.tier >= 2 ? 0.3 : 0.1),
        ramp: P.trueDmg ? I("shadow_void", a, a.VIOLET) : we
      } : !he && N < x + 0.3 && (De = {
        active: !0,
        mode: "impact",
        focusX: re.x,
        focusY: re.y,
        intensity: 0.6 * (1 - (N - x) / 0.3),
        ramp: we
      });
    u.drawHd2dAtmosphere(r, M, m, ce, k, K, a, De);
    const Te = (le, be, Le) => {
      var it, lt;
      const He = !!Le.baselineLow, pe = {
        dx: 0,
        liftY: He ? 1 : 0,
        hitFlash: !1,
        flashHex: null,
        isActive: !1,
        afterDx: null,
        breath: Math.floor(K * (He ? 4.2 : 2.2) + be) % 2 === 0 ? 0 : 1,
        glintPulse: Math.floor(K * 3.4 + (Le.seed & 7)) % 5 === 0,
        healSweepP: -1
      };
      if (!U) return pe;
      const Xe = le === "ally" ? P.pre.allyHp[be] ?? 0 : P.pre.foeHp[be] ?? 0, qe = !P.isDotTick && P.side === le && P.atkIdx === be && Xe > 0, Ze = !P.isSelf && P.targetSide === le && P.targetIdxs.includes(be), We = le === "ally" ? 1 : -1;
      if (qe) {
        if (pe.isActive = !0, pe.breath = 0, P.isSelf && P.defenseEvent === "support_heal")
          return pe.healSweepP = l.clamp((N - 0.16) / 0.6, 0, 1), pe;
        const ve = [
          "close_slash",
          "cross_slash",
          "linear_thrust",
          "rapier_thrust",
          "point_burst",
          "hammer_smash",
          "shadow_rend"
        ].includes(C.trajectory), ht = C.modifier === "high_drop", nt = C.modifier === "low_sweep", Ae = P.isSelf || P.isAssist ? 3 : (ve ? Le.isSwarm ? 9 : 14 : 4) + (nt ? 4 : 0), xe = Math.max(2, Math.round(Ae * H)), Ce = Math.max(1, Math.round(4 * H));
        if (N < ie.windEnd) {
          const Je = l.easeInQuad(N / Math.max(0.05, ie.windEnd));
          pe.dx = -Math.round(Je * Ce) * We, ht ? pe.liftY = -Math.round(Je * 9 * H) : nt && (pe.liftY = Math.round(Je * 2));
        } else if (N < x + 0.24) {
          const Je = l.easeOutExpo(l.clamp((N - ie.windEnd) / 0.16, 0, 1));
          pe.dx = Math.round(l.lerp(-Ce, xe, Je)) * We, pe.liftY = ht ? -Math.round(l.lerp(11 * H, 0, Je)) : nt ? 2 : -Math.round(Math.sin(Je * Math.PI * 0.65) * 4 * H), pe.afterDx = Math.round(pe.dx * 0.45);
        } else if (N < 0.88) {
          const Je = l.easeOutCubic(l.clamp((N - (x + 0.24)) / 0.2, 0, 1));
          pe.dx = Math.round(l.lerp(xe, 0, Je)) * We;
        }
      }
      if (Ze && P.isAssist && N >= x)
        return pe.healSweepP = l.clamp((N - x) / 0.45, 0, 1), pe;
      if (Ze && !P.isAssist && N >= x && N <= 0.9) {
        const ve = l.clamp((N - x) / 0.44, 0, 1);
        if (he)
          if (de) pe.dx = 0;
          else if (P.missKind === "deflect") pe.dx = ve < 0.35 ? We : 0;
          else {
            const ht = Math.round(Math.max(4, 10 * H) * Math.sin(ve * Math.PI));
            pe.dx = -ht * We, pe.liftY = -2, pe.afterDx = Math.round(-ht * 0.4 * We);
          }
        else if (P.fullAbsorb || P.isControl)
          pe.dx = -Math.round(Math.max(2, 3 * H) * Math.sin(ve * Math.PI)) * We;
        else {
          const ht = ((it = P.artifact) == null ? void 0 : it.weaponWeight) === "heavy" ? 2 : ((lt = P.artifact) == null ? void 0 : lt.weaponWeight) === "light" ? -1 : 0, nt = Math.max(
            1,
            Math.round(
              (oe.knock + ht) * H * l.easeOutCubic(Math.min(1, ve * 1.6)) * (1 - Math.max(0, (ve - 0.58) / 0.42))
            )
          );
          pe.dx = -nt * We, pe.liftY = oe.lift > 0 && ve < 0.34 ? -Math.max(1, Math.round(oe.lift * H)) : 0;
          const Ae = N - x, xe = !!(P.killed || Me || P.shieldBroken || P.vehicleBroken), Ce = xe ? 0.11 : oe.tier >= 2 || P.trueDmg ? 0.08 : oe.tier >= 1 ? 0.06 : 0.04;
          Ae >= 0 && Ae <= Ce && (pe.hitFlash = !0, xe && Ae > 0.045 ? pe.flashHex = P.shieldBroken ? a.CYAN.hi : P.trueDmg ? a.VIOLET.hi : a.GOLD.hi : pe.flashHex = a.K3);
        }
      }
      return pe;
    }, Pe = (le, be) => Math.round(l.clampToSafeBox(le, L.y1, be, 0, L).x), Oe = [];
    _.allies.forEach((le, be) => {
      const Le = Se[be] ?? _e;
      Oe.push({
        u: le,
        idx: be,
        pos: Le,
        hp: ne.allyHp[be] ?? 0,
        sh: ne.allySh[be] ?? 0,
        vh: ne.allyVh[be] ?? 0,
        killedHere: P.targetSide === "ally" && P.killedIdxs.includes(be),
        pose: Te("ally", be, le)
      });
    }), _.foes.forEach((le, be) => {
      const Le = Ee[be] ?? _e;
      Oe.push({
        u: le,
        idx: be,
        pos: Le,
        hp: ne.foeHp[be] ?? 0,
        sh: ne.foeSh[be] ?? 0,
        vh: ne.foeVh[be] ?? 0,
        killedHere: P.targetSide === "foe" && P.killedIdxs.includes(be),
        pose: Te("foe", be, le)
      });
    }), Oe.sort((le, be) => le.pos.y - be.pos.y), (Fe = A == null ? void 0 : A.drawStageBackdrop) == null || Fe.call(A, r, { vw: M, vh: m, horizonY: ce, tSec: K, pal: a, K: l, data: O });
    for (const le of Oe) {
      let be = 16, Le = !1;
      le.hp <= 0 && (le.u.zeroHpBehavior === "downed" ? (be = 9, Le = !0) : U && le.killedHere && N >= x ? be = Math.round((1 - l.clamp((N - x) / 0.36, 0, 1)) * 14) : be = 0);
      const He = le.pos.halfW || i(le.u, w), pe = Pe(le.pos.x + le.pose.dx, He), Xe = le.u.isSwarm && !P.isSelf && !P.isAssist && P.targetSide === le.u.side && P.defIdx === le.idx, qe = U && Xe && P.swarmLoss > 0 && N >= x ? l.clamp((N - x) / 0.38, 0, 1) : 0;
      if (le.pose.afterDx !== null && be >= 16) {
        const We = Pe(le.pos.x + le.pose.afterDx, He);
        B(r, le.u, We, le.pos.y, le.hp, le.sh, le.vh, a, {
          ditherLv: 6,
          liftY: le.pose.liftY,
          tSec: K,
          compact: w,
          unitIdx: le.idx
        });
      }
      const Ze = le.pose.isActive && U && N >= ie.windEnd && N <= x + 0.28 ? Math.sin(
        l.clamp((N - ie.windEnd) / Math.max(0.1, x + 0.28 - ie.windEnd), 0, 1) * Math.PI
      ) : 0;
      if (B(r, le.u, pe, le.pos.y, le.hp, le.sh, le.vh, a, {
        bankOverlays: E,
        strikeKick: Ze,
        compact: w,
        unitIdx: le.idx,
        scopeId: b == null ? void 0 : b.scopeId,
        ditherLv: be,
        isDowned: Le,
        tSec: K,
        hitFlash: le.pose.hitFlash,
        flashHex: le.pose.flashHex,
        isActive: le.pose.isActive,
        liftY: le.pose.liftY,
        breath: le.pose.breath,
        glintPulse: le.pose.glintPulse,
        healSweepP: le.pose.healSweepP,
        healTone: Q,
        casualtyAnimP: qe,
        casualtyCount: P.swarmLoss
      }), le.pose.isActive && be >= 16 && !Le) {
        const We = Math.floor(K * 7) % 2, it = pe, lt = Math.max(
          6,
          Math.round(le.pos.y - (w ? 44 : 49) + le.pose.liftY + We)
        ), ve = le.u.side === "foe" ? a.RED : Q;
        r.fillStyle = a.K0, r.fillRect(it - 3, lt - 1, 7, 3), r.fillRect(it - 2, lt + 2, 5, 2), r.fillRect(it - 1, lt + 4, 3, 1), r.fillStyle = ve.hi, r.fillRect(it - 2, lt, 5, 1), r.fillRect(it - 1, lt + 1, 3, 1), r.fillStyle = a.K3, r.fillRect(it, lt + 2, 1, 1), l.fillBayer(r, Math.max(2, it - 14), Math.round(le.pos.y) - 1, 28, 2, 10, ve.mid);
      }
      be >= 16 && ((st = A == null ? void 0 : A.drawUnitOverlay) == null || st.call(A, r, {
        unit: le.u,
        cx: pe,
        groundY: le.pos.y + le.pose.liftY,
        hp: le.hp,
        isActive: le.pose.isActive,
        tSec: K,
        pal: a,
        K: l
      }));
    }
    F(r, fe, Se, Ee, K, a, "front");
    let Be = null;
    if (U) {
      const le = {
        fromX: ee.x,
        fromY: ee.y,
        targetX: re.x,
        targetY: re.y
      };
      if (!(((St = A == null ? void 0 : A.drawCustomFx) == null ? void 0 : St.call(A, r, {
        vw: M,
        vh: m,
        beat: P,
        beatT: N,
        fx: le,
        pal: a,
        tone: Q,
        tSec: K,
        K: l
      })) === !0)) {
        const Le = ((et = P.artifact) == null ? void 0 : et.weaponWeight) === "heavy" ? 1.12 : ((_t = P.artifact) == null ? void 0 : _t.weaponWeight) === "light" ? 0.9 : 1, He = l.clamp(0.72 + 0.28 * H, 0.72, 1), pe = (he || P.fullAbsorb ? 0.8 : oe.scale) * Le * He, Xe = !he && !P.fullAbsorb && oe.tier >= 2, qe = N < ie.windEnd ? l.clamp(N / Math.max(0.05, ie.windEnd), 0, 1) : -1, Ze = N < x ? l.clamp((N - 0.08) / Math.max(0.08, x - 0.08), 0, 1) : 1;
        if (Z(r, M, C.windup, qe, P, le, a, Q, pe), P.isActiveSkill && qe > 0.05 && qe < 1 && J(
          r,
          le.fromX,
          le.fromY - 22,
          qe,
          10,
          P.beatSeed ^ 1306,
          a,
          k.worldDomain === "fantasy" ? we : a.GOLD,
          Math.round(14 * pe)
        ), P.isMultiHit && !he && !P.fullAbsorb && !P.isSelf && !P.isAssist) {
          const Ae = [x - 0.08, x + 0.08, x + 0.24].map(
            (xe) => l.clamp(xe, 0.16, 0.78)
          );
          Ae.forEach((xe, Ce) => {
            const Je = N >= xe && N <= xe + 0.24 ? l.clamp((N - xe) / 0.24, 0, 1) : -1;
            if (Je >= 0) {
              const gt = {
                fromX: le.fromX,
                fromY: le.fromY,
                targetX: le.targetX + (Ce - 1) * 5,
                targetY: le.targetY + (Ce % 2 === 0 ? -3 : 4)
              };
              t(
                r,
                M,
                C.trajectory,
                C.material,
                Je,
                1,
                P,
                gt,
                a,
                we,
                pe * (Ce === Ae.length - 1 ? 1.04 : 0.78),
                Ce === Ae.length - 1 && Xe,
                !1,
                g
              ), q(
                r,
                C.impact,
                C.material,
                Je,
                P,
                gt,
                a,
                we,
                pe * (Ce === Ae.length - 1 ? 0.96 : 0.78),
                Ce === Ae.length - 1 && Xe
              );
            }
          }), z(
            r,
            C.aftermath,
            N >= x ? (N - x) * 1.05 : -1,
            P,
            le,
            a,
            we,
            oe.debris
          );
        } else {
          const Ae = P.isAoe && se.length > 1 ? se : [{ x: le.targetX, y: le.targetY, delay: 0 }];
          Ae.forEach((xe, Ce) => {
            const Je = N - (xe.delay || 0), gt = Je >= x - 0.02 && Je <= x + ie.actDur ? l.clamp((Je - (x - 0.02)) / ie.actDur, 0, 1) : -1, Dt = Je >= x ? (Je - x) * 1.05 : -1, bt = {
              fromX: le.fromX,
              fromY: le.fromY,
              targetX: xe.x,
              targetY: xe.y
            };
            t(
              r,
              M,
              C.trajectory,
              C.material,
              gt,
              Ze,
              P,
              bt,
              a,
              we,
              Ae.length > 1 ? pe * 0.88 : pe,
              Xe,
              he,
              g
            ), !he && !P.fullAbsorb && !P.isSelf && !P.isAssist && q(
              r,
              C.impact,
              C.material,
              gt,
              P,
              bt,
              a,
              we,
              Ae.length > 1 ? pe * 0.88 : pe,
              Xe && Ce === 0
            ), z(
              r,
              C.aftermath,
              Dt,
              P,
              bt,
              a,
              we,
              he || P.fullAbsorb || P.isSelf || P.isAssist || P.isControl ? 0 : Math.floor(oe.debris / Ae.length)
            );
          });
        }
        $(r, P, N, x, le, a);
        const We = P.killed || oe.tier >= 3, it = !!(P.shieldBroken || P.vehicleBroken), lt = We || it || Me, ve = oe.tier >= 2 || P.isAoe || P.trueDmg, ht = oe.tier >= 1;
        if (h.enableFrameBreak && !he && !P.fullAbsorb && !P.isSelf && !P.isAssist && (lt || ve || ht)) {
          const Ae = We ? 0.42 : lt ? 0.34 : ve ? 0.28 : 0.2;
          if (N >= x && N < x + Ae) {
            const xe = l.clamp((N - x) / Ae, 0, 1), Ce = xe > 0.6 ? 1 - (xe - 0.6) / 0.4 : 1, Je = P.vehicleBroken ? I("holy_light", a, a.GOLD) : P.shieldBroken ? I("cryo_shard", a, a.CYAN) : P.trueDmg ? I("shadow_void", a, a.VIOLET) : we, gt = We ? 0.45 : Me || it ? 0.36 : ve ? 0.24 : 0.12, Dt = We || it || Me ? l.easeOutCubic(Math.min(1, xe * 3.5)) * Ce : 0;
            if (Be = {
              vigAlpha: gt * Ce,
              letterboxAmt: Dt,
              focusVx: re.x,
              focusVy: re.y - 20,
              ramp: Je
            }, lt) {
              const bt = re.x >= ee.x ? 1 : -1, Gt = l.clampToSafeBox(re.x, re.y - 20, 10, 10, L);
              u.drawElementalShatterShards(
                r,
                M,
                m,
                Math.round(Gt.x),
                Math.round(Gt.y),
                bt,
                xe,
                P.beatSeed,
                H,
                Je,
                We
              );
            }
          }
        }
      }
    }
    l.drawWeather(r, M, m, k.weather, K, h.seed, a, h.perfTier);
    for (const le of Oe) {
      if (!le.u.isSwarm || le.hp <= 0) continue;
      const be = Math.max(
        1,
        Math.ceil(le.hp / Math.max(1, le.u.maxHp) * Math.max(3, le.u.countMax))
      ), Le = le.u.swarmState === "collapsed" || le.hp / Math.max(1, le.u.maxHp) <= 0.35, He = `X${be}`, pe = l.measurePixelText(He, 1) + 4, Xe = le.pos.halfW || i(le.u, w), qe = Pe(le.pos.x + le.pose.dx, Xe), Ze = l.clamp(Math.round(qe + (le.u.side === "foe" ? 6 : -14)), 2, M - pe - 2), We = Math.max(6, Math.round(le.pos.y - (w ? 42 : 47) + le.pose.liftY));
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
    if (U && N >= x && N <= 0.94) {
      const le = l.clamp((N - x) / 0.48, 0, 1), be = Math.round(
        le < 0.24 ? l.easeOutExpo(le / 0.24) * 10 : 10 - l.easeInQuad((le - 0.24) / 0.76) * 3
      ), Le = l.clamp(
        Math.round(re.x),
        Math.min(22, L.x0 + 12),
        Math.max(22, M - 22)
      ), He = l.clamp(Math.round(re.y - (w ? 38 : 44) - be), 12, m - 14);
      if (P.isMultiHit && !he && !P.fullAbsorb && !P.isSelf && !P.isAssist && P.multiParts.length > 1) {
        const pe = [x - 0.08, x + 0.08, x + 0.24].map(
          (Xe) => l.clamp(Xe, 0.16, 0.78)
        );
        pe.forEach((Xe, qe) => {
          if (N < Xe || N > Xe + 0.34) return;
          const Ze = l.clamp((N - Xe) / 0.34, 0, 1), We = l.clamp(
            Math.round(re.x + (qe - 1) * Math.round(10 * H)),
            16,
            M - 16
          ), it = l.clamp(
            Math.round(re.y - 36 - qe * 4 - Math.sin(Ze * Math.PI) * 5),
            12,
            m - 12
          ), lt = P.multiParts[qe] ?? 1;
          l.drawPixelText(
            r,
            `-${lt}`,
            We,
            it,
            a.K3,
            qe === pe.length - 1 ? Q.hi : Q.mid,
            a.K0,
            1,
            "center"
          );
        });
      } else if (P.spawnedHazard && P.dmg === 0)
        l.drawPixelSeal(r, "FIELD", Le, He, le, a, a.GOLD);
      else if (P.isControl)
        l.drawPixelIcon5(r, "cc", Le - 13, He - 2, a.K3, a.GOLD.hi, a.K0), l.drawPixelText(r, "LOCK", Le + 4, He, a.K3, a.GOLD.hi, a.K0, 1, "center");
      else if (P.defenseEvent === "warp_apply")
        l.drawPixelIcon5(r, "warp", Le - 13, He - 2, a.K3, a.VIOLET.hi, a.K0), l.drawPixelText(r, "WARP", Le + 4, He, a.K3, a.VIOLET.hi, a.K0, 1, "center");
      else if (P.defenseEvent === "support_shield")
        l.drawPixelIcon5(r, "shield", Le - 13, He - 2, a.K3, a.CYAN.hi, a.K0), l.drawPixelText(r, `+${P.dmg}`, Le + 4, He, a.K3, a.CYAN.hi, a.K0, 1, "center");
      else if (P.defenseEvent === "support_heal")
        l.drawPixelIcon5(r, "heal", Le - 13, He - 2, a.K3, a.GREEN.hi, a.K0), l.drawPixelText(
          r,
          `+${P.dmg}`,
          Le + 4,
          He,
          a.K3,
          a.GREEN.hi,
          a.K0,
          1,
          "center"
        );
      else if (Re) {
        const pe = P.missKind === "deflect" ? "GUARD" : P.missKind === "resist" ? "RESIST" : "MISS", Xe = P.missKind === "deflect" ? a.GOLD.hi : P.missKind === "resist" ? a.CYAN.hi : a.K2;
        l.drawPixelText(r, pe, Le, He, a.K3, Xe, a.K0, 1, "center");
      } else if (P.outcome === "fumble")
        l.drawPixelText(r, "FAIL", Le, He, a.K3, a.RED.mid, a.K0, 1, "center");
      else if (P.fullAbsorb)
        l.drawPixelIcon5(r, "shield", Le - 13, He - 2, a.K3, a.CYAN.hi, a.K0), l.drawPixelText(
          r,
          `-${P.shieldAbsorb || P.vehicleAbsorb || 0}`,
          Le + 4,
          He,
          a.CYAN.hi,
          a.CYAN.mid,
          a.K0,
          1,
          "center"
        );
      else if (P.dmg > 0) {
        const pe = `-${P.dmg}`, Xe = !w && (Me || oe.tier >= 3) ? 2 : 1, qe = l.measurePixelText(pe, Xe), Ze = Math.ceil(qe / 2), We = Ze + (P.trueDmg || Me ? 9 : 2), it = Ze + 2, lt = Math.ceil(5 * Xe / 2) + 2, ve = L.x0 + We, ht = L.x1 - it, nt = ve <= ht ? l.clamp(Math.round(re.x), ve, ht) : Math.round((L.x0 + L.x1) * 0.5), Ae = l.clamp(
          He,
          Math.max(12, L.y0 + lt),
          Math.max(12, L.y1 - lt)
        );
        Me && le < 0.45 && l.drawPixelSpark(
          r,
          nt,
          Ae,
          Math.round(9 * H * (1 - le)),
          a.GOLD.hi,
          a.K0
        ), P.trueDmg ? l.drawPixelIcon5(
          r,
          "true_d",
          nt - Ze - 8,
          Ae - 2,
          a.K3,
          a.VIOLET.hi,
          a.K0
        ) : Me && l.drawPixelIcon5(r, "crit", nt - Ze - 8, Ae - 2, a.K3, Q.hi, a.K0), l.drawPixelText(
          r,
          pe,
          nt,
          Ae,
          a.K3,
          P.trueDmg ? a.VIOLET.hi : Me || oe.tier >= 2 ? Q.hi : Q.mid,
          a.K0,
          Xe,
          "center"
        );
      } else
        l.drawPixelText(r, "FX", Le, He, a.K3, Q.hi, a.K0, 1, "center");
      if (N >= x + 0.16) {
        const pe = l.clamp((N - (x + 0.16)) / 0.24, 0, 1), Xe = Math.round(m * 0.5);
        P.killed ? l.drawPixelSeal(
          r,
          P.zeroHpBehavior === "downed" ? "DOWN" : "KO",
          M * 0.5,
          Xe,
          pe,
          a,
          Q
        ) : P.vehicleBroken ? l.drawPixelSeal(r, "ARMOR", M * 0.5, Xe, pe, a, a.GOLD) : P.shieldBroken ? l.drawPixelSeal(r, "BREAK", M * 0.5, Xe, pe, a, a.CYAN) : P.trueDmg ? l.drawPixelSeal(
          r,
          Me ? "TRUE CRIT" : "TRUE",
          M * 0.5,
          Xe,
          pe,
          a,
          a.VIOLET
        ) : Me && l.drawPixelSeal(r, "CRIT", M * 0.5, Xe, pe, a, Q);
      }
    }
    const { w: Ie, h: $e } = V, Ve = M * 2, Ge = m * 2, Ne = Math.floor((Ie - Ve) / 2), at = Math.floor(($e - Ge) / 2), wt = { x0: Ne + 2, y0: at + 2, x1: Ne + Ve - 2, y1: at + Ge - 2 };
    if (o.fillStyle = a.K0, o.fillRect(0, 0, Ie, $e), o.save(), o.translate(ge * 2, me * 2), o.imageSmoothingEnabled = !1, o.drawImage(n, 0, 0, M, m, Ne, at, Ve, Ge), E.length > 0)
      for (const le of E) {
        o.save();
        try {
          const be = Ne + le.slotX * 2, Le = at + le.slotY * 2, He = !!((Kt = le.entry.meta) != null && Kt.overflow);
          He || (o.beginPath(), o.rect(be, Le, 40, 40), o.clip());
          const pe = le.downed ? "downed" : le.hitFlash ? "hit" : le.strikeKick > 0.05 ? "attack" : "idle", Xe = le.downed ? 1 : le.hitFlash ? 0.25 : l.clamp(le.strikeKick || 0, 0, 1), qe = He ? w ? 46 : 58 : 38;
          typeof le.entry.drawSprite == "function" ? le.entry.drawSprite(
            o,
            be + 20,
            Le + 39,
            a,
            le.tone,
            {
              tSec: K,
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
          ) : le.entry.rig && T(o, le.entry.rig, be + 20, Le + 20, qe, qe, {
            tSec: K,
            progress: Xe,
            flipX: le.isFoe,
            alpha: le.downed ? 0.55 : 1
          });
        } catch {
        } finally {
          o.restore();
        }
      }
    if (g.length > 0)
      for (const le of g)
        try {
          le.kind === "weapon" ? X(o, Ne, at, le) : G(o, Ne, at, Ve, Ge, le);
        } catch {
        }
    o.restore(), Be && u.drawHd2dImpactVignette(
      o,
      Ie,
      $e,
      Ne + Be.focusVx * 2,
      at + Be.focusVy * 2,
      Be,
      a
    ), o.save(), o.translate(ge, me);
    const kt = k.round.initiativeLabel ? ` · ${k.round.initiativeLabel}` : "", ze = w ? `${k.round.roundTag} // ${_.allies.length}V${_.foes.length}${kt}` : `${k.round.roundTag} // ${_.allies.length}V${_.foes.length} · ${k.worldDomainLabel}${kt}`, ut = Math.max(84, Math.floor(Ie * (w ? 0.56 : 0.62))), Ot = Math.max(54, Math.floor(Ie * (w ? 0.36 : 0.34)));
    l.drawCornerBadge(o, ze, a, Q, ut), l.drawComicText(
      o,
      `${k.biomeLabel}·${k.indoor ? "室内" : k.atmoLabel}·${k.weatherLabel}`,
      Ie - 6,
      10,
      a.K2,
      a.K0,
      "right",
      `${w ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`,
      2,
      Ot
    );
    const yt = (b == null ? void 0 : b.tickerStyle) ?? "tactical";
    U && P.artifact && p(
      o,
      P,
      N,
      Ne + ee.x * 2,
      at + ee.y * 2,
      Ie,
      a,
      yt === "tactical" ? w ? 38 : 42 : 18,
      $e
    );
    const Mt = (P.isDotTick ? P.defName ?? "" : P.atkName ?? "").slice(0, 6), Qe = String(P.move || "").slice(0, w ? 10 : 12);
    let Ye = "";
    P.killed ? Ye = P.zeroHpBehavior === "downed" ? "DOWN" : "KO" : P.isAssist ? Ye = "ASSIST" : P.isControl ? Ye = "CC" : P.defenseEvent === "warp_apply" ? Ye = "WARP" : P.spawnedHazard ? Ye = "FIELD" : P.outcome === "crit" ? Ye = "CRIT" : P.outcome === "miss" ? Ye = P.missKind === "deflect" ? "GUARD" : P.missKind === "resist" ? "RESIST" : "MISS" : P.trueDmg ? Ye = "TRUE" : P.isAoe && (Ye = "AOE");
    const Ke = ((mt = P.roll) == null ? void 0 : mt.advantageDelta) ?? 0;
    if (Ke > 0 ? Ye = Ye ? `ADV·${Ye}` : "ADV+" : Ke < 0 && (Ye = Ye ? `DIS·${Ye}` : "DIS-"), yt === "tactical")
      c(
        o,
        Ie,
        P,
        v,
        Y,
        N,
        U,
        a,
        Q,
        Mt,
        Qe,
        Ye
      );
    else if (yt === "float" && U && N >= 0.06 && N <= 0.78) {
      const le = Math.min(84, Ie - 12), be = l.clamp(
        Math.round(Ne + ee.x * 2 - le * 0.5),
        6,
        Math.max(6, Ie - le - 6)
      ), Le = Math.max(24, at + ee.y * 2 - 96);
      o.fillStyle = a.K0, o.fillRect(be, Le - 8, le, 15), o.strokeStyle = Q.mid, o.lineWidth = 1, o.strokeRect(be + 0.5, Le - 7.5, le - 1, 14), l.drawComicText(
        o,
        Qe,
        be + le * 0.5,
        Le,
        Q.hi,
        a.K0,
        "center",
        '900 8.5px "JetBrains Mono","PingFang SC",monospace',
        1.5,
        le - 6
      );
    } else {
      const le = Math.max(2, Math.round((Ie - 28) * N));
      o.fillStyle = a.K1, o.fillRect(0, $e - 2, Ie - 26, 2), o.fillStyle = Q.mid, o.fillRect(0, $e - 2, le, 2);
    }
    return o.restore(), {
      adapterLabel: k.adapterLabel,
      worldDomainLabel: k.worldDomainLabel,
      beatIdx: v,
      beatNum: v + 1,
      beatTotal: Y,
      inActive: U,
      postImpact: te,
      snap: ne,
      activeHazards: fe,
      move: P.move,
      weaponLabel: C.weaponVariantLabel || P.weaponVariantLabel || P.weaponLabel || "",
      toneKey: P.toneKey,
      actionTopology: P.actionTopology,
      statusTag: P.spawnedHazard ? P.spawnedHazard.label : P.isControl ? P.controlLabel ?? "控场" : P.isAssist ? "友方支援" : oe.label,
      recipeLabels: C.labels,
      routeTier: P.routeTier || ""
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
function Cn(s) {
  const { kernel: l, parser: u, createNonRepeatingDeck: y } = s;
  function A(j) {
    const F = j.seed;
    let J = F % 5;
    j.archetype === "mech" ? J = 4 : j.archetype === "armored" || j.archetype === "boss" ? J = 1 : j.archetype === "spirit" && (J = 2);
    const I = J === 4 ? 4 : (F >>> 6) % 5, Z = j.sizeClass === "colossal" || j.qualityTier >= 3 ? 2 : j.shield > 0 || j.vehicle > 0 || j.qualityTier >= 2 ? 1 : 0, t = {
      shoulder: (F >>> 11) % 8,
      head: (F >>> 14) % 12,
      glint: (F >>> 18) % 7,
      prop: (F >>> 21) % 8
    }, q = ["CYAN", "GOLD", "GREEN"], z = j.archetype === "slime" ? "GREEN" : j.archetype === "spirit" ? "VIOLET" : j.archetype === "mech" ? "CYAN" : j.side === "foe" ? (F & 3) === 0 ? "GOLD" : "RED" : q[(F >>> 24) % 3] ?? "CYAN";
    return { ...j, toneKey: z, frame: { chamfer: J, hatch: I, crown: Z }, portrait: t };
  }
  function T(j, F, J, I) {
    const Z = {
      ...J ?? {},
      loc: (I == null ? void 0 : I.loc) || (J == null ? void 0 : J.loc) || "",
      weather: (J == null ? void 0 : J.weather) || (I == null ? void 0 : I.weather) || void 0
    }, t = u.normalizeCombatScene({
      parsed: F,
      scene: Z,
      statData: (I == null ? void 0 : I.statData) ?? (I == null ? void 0 : I.rawStat) ?? (J == null ? void 0 : J.statData),
      prevStat: (I == null ? void 0 : I.prevStat) ?? (I == null ? void 0 : I.prevStatData) ?? (J == null ? void 0 : J.prevStat) ?? null,
      heroWeapon: (I == null ? void 0 : I.heroWeapon) ?? "",
      rawFightText: J == null ? void 0 : J.rawFightText,
      floorId: typeof (I == null ? void 0 : I.floorId) == "number" ? I.floorId : -1
    }), q = t.context, z = t.control, $ = di[z.seed % di.length] ?? "ruins", p = Ji(q.propStyle) ? q.propStyle : Ji(q.biome) ? q.biome : $;
    let c = q.weather && Xi[q.weather] ? q.weather : ji[p].weather;
    q.indoor && (c === "rain" || c === "snow") && (c = "dust");
    const i = Fi[(z.seed >>> 4) % Fi.length] ?? "night", e = Zn(q.atmo) ? q.atmo : i, f = y(
      q.activeWorldPacks,
      (z.seed ^ Math.imul(z.recipeSalt ?? 0, 2654435761)) >>> 0,
      (J == null ? void 0 : J.deckHistory) instanceof Set ? J.deckHistory : null
    ), o = t.timeline.events.map((V) => ({
      ...V,
      recipe: f.draw(V, z.chaosMix, z.recipeLock)
    })), n = f.getSummary();
    return {
      context: {
        ...q,
        biome: p,
        biomeLabel: ji[p].label,
        weather: c,
        weatherLabel: Xi[c] ?? "浮尘",
        atmo: e,
        atmoLabel: Wn[e]
      },
      roster: {
        allies: t.roster.allies.map(A),
        foes: t.roster.foes.map(A)
      },
      timeline: {
        events: o,
        beatMs: t.timeline.beatMs
      },
      delta: t.delta,
      control: {
        ...z,
        deckSummary: n,
        perfTier: l.prefs.perfTier,
        paletteId: l.prefs.paletteId,
        enableInvertFlash: z.enableInvertFlash ?? !1,
        enableFrameBreak: z.enableFrameBreak ?? !0
      }
    };
  }
  function X(j) {
    return j.timeline.events.length * j.timeline.beatMs + 340;
  }
  function G(j, F) {
    var q, z, $;
    const J = j.timeline.events, I = j.timeline.beatMs;
    let Z = J.findIndex(
      (p) => p.intensityTier >= 2 || p.killed || p.shieldBroken || p.isAssist
    );
    Z < 0 && (Z = 0);
    const t = (($ = (z = (q = J[Z]) == null ? void 0 : q.recipe) == null ? void 0 : z.cadence) == null ? void 0 : $.hitCut) ?? 0.4;
    return Math.min(Z * I + Math.round(I * Math.min(0.85, t + 0.12)), F - 40);
  }
  function B(j, F = !1) {
    const J = [], I = j.timeline.events, Z = j.timeline.beatMs, t = {
      source: F ? "studio" : "stage",
      kind: j.context.kind || "combat",
      floorId: j.context.floorId ?? -1
    }, q = (z) => {
      var $;
      return z.killed ? 145 : z.outcome === "crit" || z.shieldBroken || z.vehicleBroken ? 110 : z.trueDmg || z.isAoe || z.intensity && z.intensity.tier >= 2 || (($ = z.artifact) == null ? void 0 : $.weaponWeight) === "heavy" ? 80 : z.intensity && z.intensity.tier >= 1 || z.isActiveSkill ? 45 : 18;
    };
    return I.forEach((z, $) => {
      if (z.isSelf || z.isAssist || z.isDotTick) return;
      const p = z.recipe.cadence.hitCut;
      if (z.isMultiHit && z.outcome !== "miss" && z.outcome !== "fumble" && !z.fullAbsorb) {
        const i = [p - 0.1, p + 0.06, p + 0.22].map((f) => l.clamp(f, 0.16, 0.78)), e = z.killed ? 145 : z.outcome === "crit" || z.shieldBroken || z.vehicleBroken ? 110 : 90;
        i.forEach((f, o) => {
          const n = o === i.length - 1;
          J.push({
            ...t,
            id: `mh_${$}_${o}`,
            atMs: $ * Z + Math.round(Z * f),
            stopMs: n ? e : 20,
            invMs: 0,
            invKind: "none",
            evType: n && z.outcome === "crit" ? "crit" : "strike",
            beat: z
          });
        });
        return;
      }
      const c = $ * Z + Math.round(Z * p);
      if (z.outcome === "miss") {
        J.push({
          ...t,
          id: `def_${$}`,
          atMs: c,
          stopMs: z.missKind === "deflect" ? 20 : 0,
          invMs: 0,
          invKind: "none",
          evType: "miss",
          beat: z
        });
        return;
      }
      if (z.outcome === "fumble") {
        J.push({
          ...t,
          id: `fmb_${$}`,
          atMs: c,
          stopMs: 55,
          invMs: 0,
          invKind: "none",
          evType: "fumble",
          beat: z
        });
        return;
      }
      if (z.fullAbsorb) {
        J.push({
          ...t,
          id: `abs_${$}`,
          atMs: c,
          stopMs: 25,
          invMs: 0,
          invKind: "none",
          evType: "strike",
          beat: z
        });
        return;
      }
      J.push({
        ...t,
        id: `hit_${$}`,
        atMs: c,
        stopMs: q(z),
        invMs: 0,
        invKind: "none",
        evType: z.outcome === "crit" ? "crit" : "strike",
        beat: z
      });
    }), J;
  }
  return {
    enrichVisualGenes: A,
    normalizeData: T,
    getDurationMs: X,
    getPreviewMs: G,
    getTriggers: B
  };
}
function eo(s) {
  const { kernel: l, worldAdapters: u, spriteBank: y } = s;
  let A = null, T = null, X = null, G = 0, B = 0;
  function j(i, e, f, o, n, V, D = {}) {
    if (!e || !i) return !1;
    A || (A = Mi());
    const d = typeof D.progress == "number" ? zl(e, D.progress) : e, O = D.renderP ?? 2, b = A.renderToBuffer(d, {
      pixelScale: O,
      progress: D.progress,
      timeSec: D.tSec,
      outlineMode: D.outlineMode !== void 0 ? D.outlineMode : d.outlineMode,
      outlineRatio: d.outlineRatio || 0.2
    });
    if (!(b != null && b.width) || !b.height || (T || (T = l.createOffscreen(b.width, b.height)), !T)) return !1;
    (T.width !== b.width || T.height !== b.height) && (T.width = b.width, T.height = b.height);
    const a = T.getContext("2d");
    if (!a) return !1;
    (!X || G !== b.width || B !== b.height) && (X = a.createImageData(b.width, b.height), G = b.width, B = b.height), X.data.set(b.data), a.putImageData(X, 0, 0);
    const M = Math.min(n / (d.stageW || 24), V / (d.stageH || 24)), m = Math.max(4, Math.round(b.width / O * M)), r = Math.max(4, Math.round(b.height / O * M));
    return i.save(), i.imageSmoothingEnabled = !1, i.translate(Math.round(f), Math.round(o)), D.flipX && i.scale(-1, 1), D.angleDeg && i.rotate(D.angleDeg * Math.PI / 180), typeof D.alpha == "number" && (i.globalAlpha = l.clamp(D.alpha, 0, 1)), i.drawImage(
      T,
      0,
      0,
      b.width,
      b.height,
      Math.round(-m * (D.pivotX ?? 0.5)),
      Math.round(-r * (D.pivotY ?? 0.5)),
      m,
      r
    ), i.restore(), !0;
  }
  function F(i, e, f, o) {
    const n = o.customWeaponVariant;
    if (!(n != null && n.rig)) return;
    const V = l.clamp(o.actP, 0, 1), D = o.dir || 1, d = o.fxCoord, O = n.motionPreset || "melee_sweep";
    let b = d.targetX, a = d.targetY - 20, M = 0;
    const m = D < 0;
    if (O === "melee_sweep") {
      const S = l.easeOutExpo(l.clamp(V / 0.65, 0, 1));
      b = d.targetX - D * 8, a = d.targetY - 20, M = l.lerp(-78, 52, S);
    } else if (O === "thrust") {
      const S = V < 0.45 ? l.easeOutExpo(V / 0.45) : 1 - l.easeInQuad((V - 0.45) / 0.55);
      b = l.lerp(d.fromX + D * 10, d.targetX, S), a = l.lerp(d.fromY - 19, d.targetY - 20, S), M = 0;
    } else if (O === "projectile") {
      const S = l.easeOutQuad(l.clamp(V / 0.72, 0, 1));
      b = l.lerp(d.fromX + D * 12, d.targetX, S), a = l.lerp(d.fromY - 20, d.targetY - 20, S) - Math.sin(S * Math.PI) * 8, M = 0;
    } else if (O === "beam_cast")
      b = d.fromX + D * 13, a = d.fromY - 22, M = -18 + Math.sin(V * Math.PI) * 14;
    else if (O === "shield_guard")
      b = d.targetX + D * 14, a = d.targetY - 20, M = 0;
    else if (O === "sky_drop") {
      const S = l.easeInQuad(l.clamp(V / 0.5, 0, 1));
      b = d.targetX, a = l.lerp(2, d.targetY - 10, S), M = 90;
    }
    const r = V > 0.78 ? 1 - (V - 0.78) / 0.22 : 1;
    j(
      i,
      n.rig,
      e + b * 2,
      f + a * 2,
      Math.round(44 * (o.sc || 1)),
      Math.round(44 * (o.sc || 1)),
      {
        progress: V,
        flipX: m,
        angleDeg: M,
        alpha: r,
        pivotX: 0.25,
        pivotY: 0.75
      }
    );
  }
  function J(i, e, f, o, n, V) {
    const D = V.vfx;
    if (!(D != null && D.rig)) return;
    const d = l.clamp(V.actP, 0, 1), O = V.fxCoord, b = O.targetX >= O.fromX ? 1 : -1;
    let a = e + O.targetX * 2, M = f + (O.targetY - 20) * 2, m = Math.round(52 * (V.sc || 1)), r = Math.round(52 * (V.sc || 1));
    if (D.anchor === "attacker")
      a = e + O.fromX * 2, M = f + (O.fromY - 20) * 2;
    else if (D.anchor === "projectile") {
      const S = l.easeOutQuad(d);
      a = e + l.lerp(O.fromX + b * 10, O.targetX, S) * 2, M = f + l.lerp(O.fromY - 20, O.targetY - 20, S) * 2;
    } else D.anchor === "fullscreen" && (a = e + o * 0.5, M = f + n * 0.5, m = o, r = n);
    j(i, D.rig, a, M, m, r, {
      progress: d,
      flipX: b < 0 && D.anchor === "projectile"
    });
  }
  function I(i) {
    if (i) return String(i).trim();
    const e = u.getEnabledPackIds();
    if (e.length > 0) {
      const f = e.find((n) => n && n !== "realistic" && n !== "fantasy");
      if (f) return f.trim();
      const o = e[0];
      if (o) return o.trim();
    }
    return "";
  }
  function Z(i, e) {
    if (!y) return null;
    const f = String(i || "").trim();
    if (!f) return null;
    const o = I(e);
    if (typeof y.resolve == "function")
      return y.resolve(f, { scopeId: o });
    const n = ei(f);
    if (typeof y.get == "function") {
      const V = (o ? y.get(`${o}::${f}`) ?? (n ? y.get(`${o}::${n}`) : null) : null) ?? y.get(f) ?? (n ? y.get(n) : null) ?? null;
      if (V && (typeof V.drawSprite == "function" || V.rig))
        return V;
    }
    if (typeof y.getSpriteToken == "function") {
      const V = (o ? y.getSpriteToken(`${o}::${f}`) ?? (n ? y.getSpriteToken(`${o}::${n}`) : null) : null) ?? y.getSpriteToken(f) ?? (n ? y.getSpriteToken(n) : null) ?? null;
      if (V != null && V.rig)
        return V;
    }
    return null;
  }
  function t(i, e, f) {
    const o = e.STAND_MATS, n = i.side === "foe", V = i.sizeClass === "colossal" || i.archetype === "boss" || (i.qualityTier || 0) >= 3;
    return n ? V ? o.boss_crimson : o.foe_obsidian : !!(i.isHero || i.isMain || i.slotIdx === 0 || i.role === "hero" || f && f.unitIdx === 0) ? o.hero_walnut : o.ally_ivory;
  }
  function q(i, e, f, o, n) {
    const V = Math.min(7, Math.abs(n || 0) * 0.55), D = Math.max(8, Math.round(o + 3 - V)), d = n < -4 ? 2 : 3, O = n < -4 ? 0.62 : 1, b = Math.round(e), a = Math.round(f) + 1;
    i.save();
    const M = [
      [D, d, `rgba(20,14,34,${(0.28 * O).toFixed(2)})`],
      [
        Math.max(5, Math.round(D * 0.72)),
        Math.max(1, d - 1),
        `rgba(18,12,30,${(0.46 * O).toFixed(2)})`
      ]
    ];
    for (const [m, r, S] of M) {
      i.fillStyle = S;
      for (let L = -r; L <= r; L++) {
        const w = L / Math.max(1, r + 0.35), H = Math.round(m * Math.sqrt(Math.max(0, 1 - w * w)));
        H > 0 && i.fillRect(b - H, a + L, H * 2, 1);
      }
    }
    i.restore();
  }
  function z(i, e, f, o, n, V, D, d, O) {
    const b = !!O.compact, a = !e.isSwarm && e.sizeClass === "colossal", M = !e.isSwarm && e.sizeClass === "compact", m = b ? a ? 30 : M ? 24 : 26 : a ? 36 : M ? 26 : 30, r = b ? a ? 40 : M ? 34 : 36 : a ? 46 : M ? 34 : 40, S = b ? a ? 4 : 3 : a ? 5 : 4, L = b ? 2 : a ? 4 : 3, w = !!O.hitFlash, H = !!O.isActive, k = !!O.isDowned || n <= 0 && e.zeroHpBehavior === "downed";
    let _ = typeof O.ditherLv == "number" ? O.ditherLv : 16;
    if (n <= 0 && _ >= 16 && (_ = k ? 9 : 13), _ <= 0) return;
    const R = e.altitude === "airborne" && n > 0 && !k ? -9 + Math.round(Math.sin((O.tSec ?? 0) * 4.5 + (e.seed & 7)) * 2) : 0, h = Math.round((O.liftY ?? 0) + R), E = Math.round(O.breath ?? 0), g = l.getTone(d, e.toneKey), K = l.clamp(n / Math.max(1, e.maxHp), 0, 1), Y = e.frame, W = e.side === "foe", U = t(e, d, O), v = U.outline || d.OUTLINE.ink || d.K0, P = O.flashHex || d.K3;
    _ >= 8 && q(i, f + (W ? 1 : -1), o, (m + L) * 0.5, h);
    const N = Math.round(f - m / 2), Q = Math.round(o - r - S + h + (k ? 3 : 0)), C = 22, ie = 22, x = Math.round(f - C / 2), te = Q + (b ? a ? 3 : 2 : a ? 5 : 3);
    if (_ < 16) {
      if (k) {
        const _e = b ? W ? 2 : -2 : W ? 4 : -4, ee = Math.round(o), ae = Q + Math.round(r * 0.54), re = Math.max(8, ee - ae);
        i.fillStyle = v, i.fillRect(N - 1, ae, m + 2, re + 1), i.fillStyle = U.shade, i.fillRect(N, ae + 1, m, re - 1), i.fillStyle = U.body, i.fillRect(N + 1, ae + 2, m - 2, Math.max(2, re - 4)), i.fillStyle = U.bevel, i.fillRect(N + 1, ae + 1, m - 2, 1);
        const se = N + _e, ge = Q + 6, me = Math.max(10, ae - 3 - ge);
        i.fillStyle = v, i.fillRect(se - 1, ge - 1, m + 2, me + 2), i.fillStyle = U.body, i.fillRect(se, ge, m, me), i.fillStyle = U.shade, i.fillRect(se + 1, ge + 2, m - 2, Math.max(2, me - 3)), i.fillStyle = v, i.fillRect(se, ge, 4, 3), i.fillRect(se + m - 3, ge, 3, 2), i.fillStyle = U.trim, i.fillRect(se + 4, ge, m - 7, 1), i.fillStyle = U.slot, i.fillRect(x + _e, te + 4, C, Math.max(6, Math.min(ie, me - 4)));
        const ye = Z(e.name, O.scopeId);
        ye && Array.isArray(O.bankOverlays) ? O.bankOverlays.push({
          entry: ye,
          slotX: x + 1 + _e,
          slotY: te + 5,
          isFoe: W,
          hitFlash: !1,
          downed: !0,
          breath: 0,
          strikeKick: 0,
          tone: g
        }) : l.drawPortrait20(
          i,
          e.portrait,
          x + 1 + _e,
          te + 5,
          W,
          d,
          g,
          { ditherLv: 7, hitFlash: !1, glintPulse: !1, isFoe: W },
          e.archetype
        ), l.drawJaggedLine(
          i,
          se - 1,
          ae - 2,
          se + m,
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
          se + m - 1,
          ae - 6,
          5,
          2,
          e.seed ^ 57005,
          d.RED.mid,
          1
        );
        const we = [
          [-12, -2],
          [11, -1],
          [-5, 0],
          [8, -2]
        ];
        for (const [Oe, Be] of we)
          i.fillStyle = v, i.fillRect(Math.round(f) + Oe - 1, ee + Be - 1, 4, 3), i.fillStyle = U.bevel, i.fillRect(Math.round(f) + Oe, ee + Be, 2, 1);
        const De = 24, Te = Math.round(f - De / 2), Pe = ee - 9;
        i.fillStyle = v, i.fillRect(Te - 1, Pe - 1, De + 2, 9), i.fillStyle = d.RED.dark, i.fillRect(Te, Pe, De, 7), i.fillStyle = d.RED.mid, i.fillRect(Te, Pe, De, 1), i.fillRect(Te, Pe + 6, De, 1), l.drawPixelText(i, "DOWN", f, Pe + 3.5, d.K3, d.RED.hi, v, 1, "center");
        return;
      }
      const de = _ / 16, Re = Math.max(2, Math.round((r + S) * de)), he = Q + r + S - Re;
      l.fillBayer(i, N, he, m, Re, _, U.body), l.fillBayer(
        i,
        N + 1,
        he,
        m - 2,
        Math.min(3, Re),
        Math.min(14, _ + 3),
        U.trimHi
      );
      const Me = l.makeRng((e.seed ^ 20250) >>> 0);
      for (let _e = 0; _e < 8; _e++) {
        const ee = (1 - de) * (10 + Me() * 14), ae = Math.round(N + 2 + Me() * (m - 4) + (Me() - 0.5) * (1 - de) * 14), re = Math.round(he - ee + (_e % 2 === 0 ? 4 : -2));
        i.fillStyle = v, i.fillRect(ae - 1, re - 1, 3, 3), i.fillStyle = _e % 3 === 0 ? g.hi : U.bevel, i.fillRect(ae, re, _e % 2 === 0 ? 2 : 1, 1);
      }
      return;
    }
    if (e.isSwarm && n > 0) {
      const de = Math.max(1, Math.ceil(K * Math.max(3, e.countMax))), Re = de >= 4 ? 3 : de === 3 ? 2 : de === 2 ? 1 : 0, he = W ? 1 : -1, Me = e.stackStyle === "ordered", _e = e.swarmState === "collapsed" || K <= 0.35, ee = b ? _e ? 3 : 2 : _e ? 5 : Me ? 3 : 4, ae = Me ? 2 : 1, re = O.casualtyAnimP ?? 0;
      if (re > 0 && re < 1 && (O.casualtyCount ?? 0) > 0) {
        const se = Math.round(N + he * ((Re + 1) * ee + 3 + re * 10)), ge = Math.round(Q - 2 + re * re * 14), me = Math.max(1, Math.round((1 - re) * 14));
        l.fillBayer(i, se, ge, m - 2, r - 2, me, U.body), l.fillBayer(i, se + 1, ge + 1, m - 4, 2, me, g.mid);
      }
      if (!w) {
        for (let se = Re; se >= 1; se--) {
          const ge = Me ? 0 : (e.seed + se * 17) % 3 - 1, me = Me ? 0 : se % 2 === 0 ? 2 : -1, ye = N + he * (se * ee + 1) + ge, we = Q - se * ae + me + (_e && se >= 2 ? 2 : 0);
          i.fillStyle = v, i.fillRect(ye - 1, we - 1, m + 2, r + 2), i.fillStyle = U.shade, i.fillRect(ye, we, m, r), i.fillStyle = U.body, i.fillRect(ye + 1, we + 1, m - 2, Math.max(2, r - 3)), i.fillStyle = Me ? W ? g.mid : U.trimHi : U.bevel, i.fillRect(ye, we, m, 1), i.fillRect(W ? ye + m - 1 : ye, we, 1, r);
        }
        if (Me && !_e) {
          const se = W ? N + m + 1 : N - 4, ge = Q - 8;
          i.fillStyle = v, i.fillRect(se, ge, 2, 10), i.fillStyle = U.trimHi, i.fillRect(se, ge + 1, 1, 8), i.fillStyle = g.mid, i.fillRect(W ? se - 5 : se + 2, ge + 1, 5, 4), i.fillStyle = g.hi, i.fillRect(W ? se - 4 : se + 2, ge + 1, 4, 1);
        }
      }
    }
    const ne = W ? N + m : N - L;
    i.fillStyle = v, i.fillRect(Math.min(N, ne) - 1, Q - 1, m + L + 2, r + S + 2), w || (i.fillStyle = U.shade, i.fillRect(ne, Q + 1, L, r + S - 1), i.fillStyle = U.body, i.fillRect(ne + (W ? 0 : 1), Q + 2, Math.max(1, L - 1), r - 2), i.fillStyle = U.bevel, i.fillRect(ne, Q + 1, L, 1));
    const fe = Q + r;
    if (i.fillStyle = w ? P : U.shade, i.fillRect(N, fe, m, S), !w && (i.fillStyle = U.bevel, i.fillRect(N, fe, m, 1), S >= 3)) {
      i.fillStyle = U.body, i.fillRect(N + 1, fe + 1, m - 2, S - 2);
      for (let de = 2; de < m - 2; de += 4)
        i.fillStyle = U.trim, i.fillRect(N + de, fe + 1, 2, 1);
    }
    const oe = w ? P : H ? g.hi : U.trimHi, ce = w ? P : H ? g.mid : U.trim;
    if (i.fillStyle = w ? P : U.body, i.fillRect(N, Q, m, r), !w) {
      if (i.fillStyle = U.bevel, i.fillRect(N + 1, Q + 1, m - 2, 2), i.fillStyle = U.shade, i.fillRect(N + 1, Q + r - 4, m - 2, 3), i.fillStyle = U.shade, i.fillRect(W ? N + 1 : N + m - 2, Q + 2, 1, r - 4), Y.chamfer === 1)
        i.fillStyle = v, i.fillRect(N, Q, 2, 2), i.fillRect(N + m - 2, Q, 2, 2), i.fillStyle = oe, i.fillRect(N + 2, Q, m - 4, 1), i.fillRect(N, Q + 2, 1, r - 2), i.fillStyle = ce, i.fillRect(N + 2, Q + 1, m - 4, 1), i.fillRect(N + m - 1, Q + 2, 1, r - 2), i.fillRect(N, Q + r - 1, m, 1);
      else if (Y.chamfer === 2)
        i.fillStyle = v, i.fillRect(N + 5, Q - 2, m - 10, 2), i.fillStyle = oe, i.fillRect(N + 6, Q - 1, m - 12, 1), i.fillStyle = oe, i.fillRect(N, Q, m, 1), i.fillRect(N, Q, 1, r), i.fillStyle = ce, i.fillRect(N + 1, Q + 1, m - 2, 1), i.fillRect(N + m - 1, Q, 1, r), i.fillRect(N, Q + r - 1, m, 1);
      else if (Y.chamfer === 3)
        i.fillStyle = oe, i.fillRect(N, Q, m, 1), i.fillRect(N, Q, 1, r - 3), i.fillStyle = ce, i.fillRect(N + m - 1, Q, 1, r - 3), i.fillRect(N + 2, Q + r - 1, m - 4, 1), i.fillStyle = v, i.fillRect(N, Q + r - 2, 2, 2), i.fillRect(N + m - 2, Q + r - 2, 2, 2);
      else if (Y.chamfer === 4) {
        i.fillStyle = oe, i.fillRect(N + 3, Q, m - 6, 1), i.fillRect(N, Q + 3, 1, r - 6), i.fillStyle = ce, i.fillRect(N + m - 1, Q + 3, 1, r - 6), i.fillRect(N + 3, Q + r - 1, m - 6, 1);
        for (let de = Q + 7; de < Q + 22; de += 4)
          i.fillStyle = v, i.fillRect(N + 1, de, 2, 1), i.fillRect(N + m - 3, de, 2, 1);
      } else
        i.fillStyle = oe, i.fillRect(N, Q, m, 1), i.fillRect(N, Q, 1, r), i.fillStyle = ce, i.fillRect(N + 1, Q + 1, m - 2, 1), i.fillRect(N + m - 1, Q, 1, r), i.fillRect(N, Q + r - 1, m, 1);
      i.fillStyle = v, i.fillRect(N + 1, Q + 1, 2, 2), i.fillRect(N + m - 3, Q + 1, 2, 2), i.fillStyle = oe, i.fillRect(N + 1, Q + 1, 1, 1), i.fillRect(N + m - 3, Q + 1, 1, 1), Y.crown === 2 && (i.fillStyle = v, i.fillRect(N + 7, Q - 4, m - 14, 4), i.fillStyle = U.trim, i.fillRect(N + 8, Q - 2, m - 16, 2), i.fillStyle = g.hi, i.fillRect(Math.round(f) - 1, Q - 4, 2, 3), i.fillStyle = d.K3, i.fillRect(Math.round(f) - 1, Q - 4, 1, 1));
    }
    w || (i.fillStyle = v, i.fillRect(x, te, C, ie), i.fillStyle = U.slot, i.fillRect(x + 1, te + 1, C - 2, ie - 2), i.fillStyle = v, i.fillRect(x + 1, te + 1, C - 2, 1), i.fillStyle = U.bevel, i.fillRect(x + 1, te + ie - 1, C - 1, 1));
    const Se = Z(e.name, O.scopeId);
    if (Se && Array.isArray(O.bankOverlays) ? O.bankOverlays.push({
      entry: Se,
      slotX: x + 1,
      slotY: te + 1 + (e.archetype === "slime" ? 0 : E),
      isFoe: W,
      hitFlash: w,
      downed: !1,
      breath: E,
      isActive: H,
      strikeKick: O.strikeKick ?? 0,
      tone: g
    }) : l.drawPortrait20(
      i,
      e.portrait,
      x + 1,
      te + 1 + (e.archetype === "slime" ? 0 : E),
      W,
      d,
      g,
      { ditherLv: 16, hitFlash: w, glintPulse: O.glintPulse, breath: E !== 0, isFoe: W },
      e.archetype
    ), !w && typeof O.healSweepP == "number" && O.healSweepP >= 0 && O.healSweepP <= 1) {
      const de = O.healTone ?? d.GREEN, Re = Math.round(l.lerp(te + ie - 4, te + 1, l.easeOutCubic(O.healSweepP)));
      i.fillStyle = v, i.fillRect(x + 1, Re + 4, C - 2, 1), i.fillStyle = de.mid, i.fillRect(x + 1, Re + 2, C - 2, 2), i.fillStyle = de.hi, i.fillRect(x + 1, Re + 1, C - 2, 1), i.fillStyle = d.K3, i.fillRect(x + 1, Re, C - 2, 1);
    }
    const Ee = te + ie + 1;
    if (!w && Ee + 6 < Q + r) {
      i.fillStyle = v, i.fillRect(N + 2, Ee, m - 4, 2), i.fillStyle = U.trim, i.fillRect(N + 3, Ee, m - 6, 1);
      const de = N + 3, Re = Ee + 3, he = m - 6, Me = 4;
      i.fillStyle = v, i.fillRect(de, Re, he, Me);
      const _e = a ? 7 : M ? 5 : 6, ee = Math.ceil(K * _e), ae = W || K <= 0.35 ? d.RED.hi : K <= 0.65 ? d.GOLD.hi : d.GREEN.hi, re = W || K <= 0.35 ? d.RED.mid : K <= 0.65 ? d.GOLD.mid : d.GREEN.mid;
      for (let se = 0; se < _e; se++) {
        const ge = de + 1 + se * 4;
        ge + 3 <= de + he && (i.fillStyle = se < ee ? ae : U.shade, i.fillRect(ge, Re + 1, 3, 1), i.fillStyle = se < ee ? re : U.shade, i.fillRect(ge, Re + 2, 3, 2));
      }
      if (V > 0) {
        const se = Math.min(_e, Math.ceil(V / 5));
        for (let ge = 0; ge < se; ge++)
          i.fillStyle = d.CYAN.hi, i.fillRect(de + 1 + ge * 4, Re, 3, 1);
      }
      if (D > 0) {
        const se = Math.min(_e, Math.ceil(D / 6));
        for (let ge = 0; ge < se; ge++)
          i.fillStyle = d.GOLD.hi, i.fillRect(de + 1 + ge * 4, Re + 2, 3, 1);
      }
      if (n > 0 && K <= 0.55 && (l.drawJaggedLine(i, N + 3, Q + 4, N + 16, Q + 19, 4, 2, e.seed ^ 785, v, 1), l.drawJaggedLine(
        i,
        N + 4,
        Q + 4,
        N + 17,
        Q + 19,
        4,
        2,
        e.seed ^ 785,
        U.trimHi,
        1
      )), n > 0) {
        const se = Array.isArray(e.statuses) ? e.statuses : [], ge = se.find((De) => De.kind === "dot"), me = se.find((De) => De.kind === "cc"), ye = se.find((De) => De.kind === "buff"), we = Math.floor((O.tSec ?? 0) * 5) % 2;
        if (ge) {
          const De = l.getTone(d, ge.toneKey || "RED");
          for (let Te = 0; Te < 2; Te++) {
            const Pe = ((O.tSec ?? 0) * 1.8 + Te * 0.5 + (e.seed & 7) * 0.1) % 1, Oe = N + (Te === 0 ? 4 : m - 6), Be = Math.round(Q + r - 10 - Pe * 18);
            i.fillStyle = v, i.fillRect(Oe - 1, Be - 1, 3, 3), i.fillStyle = Pe < 0.45 ? De.hi : De.mid, i.fillRect(Oe, Be, 1, 1);
          }
        }
        if (me) {
          const De = l.getTone(d, me.toneKey || "GOLD"), Te = Math.round(f), Pe = Q - 5 + we;
          i.fillStyle = v, i.fillRect(Te - 4, Pe - 1, 9, 3), i.fillRect(Te - 1, Pe - 3, 3, 7), i.fillStyle = De.hi, i.fillRect(Te - 3, Pe, 7, 1), i.fillRect(Te, Pe - 2, 1, 5), i.fillStyle = d.K3, i.fillRect(Te, Pe, 1, 1);
        } else if (e.hasDebuff) {
          const De = N + m - 6, Te = Q + 2 + we;
          i.fillStyle = v, i.fillRect(De - 1, Te - 1, 7, 5), i.fillStyle = d.VIOLET.hi, i.fillRect(De, Te, 5, 1), i.fillRect(De + 1, Te + 1, 3, 1), i.fillRect(De + 2, Te + 2, 1, 1);
        }
        if (ye && !e.baselineLow) {
          const De = N + 1, Te = Q + 2 - we;
          i.fillStyle = v, i.fillRect(De - 1, Te - 1, 7, 5), i.fillStyle = d.GOLD.hi, i.fillRect(De + 2, Te, 1, 1), i.fillRect(De + 1, Te + 1, 3, 1), i.fillRect(De, Te + 2, 5, 1);
        }
      }
      if (n > 0 && (e.baselineLow || K <= 0.3)) {
        const se = Math.floor((O.tSec ?? 0) * 6) % 2 === 0;
        i.fillStyle = v, i.fillRect(N - 1, Q - 1, 6, 7), i.fillStyle = se ? d.RED.hi : d.RED.dark, i.fillRect(N, Q, 4, 5), i.fillStyle = d.K3, i.fillRect(N + 1, Q + 1, 2, 2), i.fillRect(N + 1, Q + 4, 2, 1);
      }
    }
  }
  function $(i, e, f, o, n, V, D) {
    const d = e.timeline.events;
    for (let O = Math.max(0, f - 1); O <= Math.min(d.length - 1, f); O++) {
      const b = d[O];
      if (!b || b.isSelf || b.isAssist || b.isDotTick || b.outcome === "miss" || b.outcome === "fumble" || b.fullAbsorb || !b.intensity.scar)
        continue;
      const a = b.recipe.cadence.hitCut;
      if (O === f && o < a) continue;
      const M = f - O + (O === f ? o - a : o);
      if (M > 1.7) continue;
      const m = Math.round(l.clamp(1 - M / 1.7, 0.15, 1) * 12), r = b.targetSide === "foe" ? V : n;
      for (const S of b.targetIdxs) {
        const L = r[S];
        L && l.fillBayer(i, L.x - 12, L.y - 2, 24, 4, m, D.K0);
      }
    }
  }
  function p(i, e, f, o, n, V, D = "back") {
    if (!(!e || e.length === 0))
      for (const d of e) {
        const O = d.targetSide === "ally" ? f : o, b = O[d.targetIdx] ?? O[0];
        if (!b) continue;
        const a = b.x, M = b.y, m = n * 4.5 + d.bornBeat * 2.1;
        if (d.kind === "smoke" && D === "front")
          for (let r = -1; r <= 1; r++)
            l.drawDitheredCloud(
              i,
              a + Math.round(r * 9 + Math.sin(m + r) * 2.5),
              M - 10 - Math.abs(r) * 3,
              9 + (r === 0 ? 3 : 0),
              0.72,
              V.K2,
              V.K1
            );
        else if (d.kind === "fire_zone" && D === "back") {
          l.fillBayer(i, a - 18, M - 2, 36, 4, 10, V.RED.dark);
          for (let r = -2; r <= 2; r++) {
            const S = a + r * 7, L = 4 + Math.floor((Math.sin(m * 2.2 + r * 1.9) + 1) * 3.5);
            i.fillStyle = V.RED.mid, i.fillRect(S - 1, M - L, 3, L), i.fillStyle = V.GOLD.hi, i.fillRect(S, M - L + 1, 1, Math.max(1, L - 2));
          }
        } else if (d.kind === "toxic_zone" && D === "back")
          l.fillBayer(i, a - 17, M - 2, 34, 4, 11, V.GREEN.dark);
        else if (d.kind === "trap" && D === "back") {
          const r = a + (d.targetSide === "foe" ? -10 : 10), S = M - 1;
          i.fillStyle = V.K0, i.fillRect(r - 6, S - 2, 12, 4), i.fillStyle = V.K2, i.fillRect(r - 5, S - 1, 10, 2), i.fillStyle = Math.floor(n * 5) % 2 === 0 ? V.RED.hi : V.RED.dark, i.fillRect(r - 1, S - 2, 2, 2);
        }
      }
  }
  return {
    drawCqRigAssetOnMain: j,
    drawCustomWeaponOverlay: F,
    drawCustomVfxOverlay: J,
    getActiveSpriteScope: I,
    lookupSpriteBankEntry: Z,
    resolveStandeeMat: t,
    drawStandeeContactShadow: q,
    drawHeavyCarvedToken: z,
    drawGroundScars: $,
    drawFieldHazards: p,
    clearCqCache: () => {
      if (l.releaseCanvas(T), T = null, X = null, G = 0, B = 0, A) {
        try {
          A.dispose();
        } catch {
        }
        A = null;
      }
    }
  };
}
function to(s) {
  const { kernel: l, vfxExt: u, worldAdapters: y } = s;
  function A(t, q, z, $, p, c, i, e, f, o = {}) {
    if (p <= 0 || c <= 0) return;
    const n = Math.min(16, c), V = l.makeRng(i), D = o.dir ?? 1, d = o.speed ?? 74, O = o.gravity ?? 175;
    for (let b = 0; b < n; b++) {
      const a = 0.32 + V() * 0.22;
      if (p > a) continue;
      const M = p / a, m = o.cone ? (D > 0 ? 0 : Math.PI) + (V() - 0.5) * 1.1 : V() * Math.PI * 2, r = (0.32 + V() * 0.82) * d, S = p * (1 - 0.28 * M), L = Math.round(q + (V() - 0.5) * 8 + (Math.cos(m) * r + (o.biasX ?? 0)) * S);
      let w = z + (V() - 0.5) * 10 + (Math.sin(m) * r + (o.biasY ?? -22)) * S + 0.5 * O * p * p;
      w > $ && (w = $ - (w - $) * 0.35);
      const H = Math.round(w), k = M < 0.62 && b % 2 === 0 ? 3 : 2, _ = 2;
      t.fillStyle = e.K0, t.fillRect(L - 1, H - 1, k + 2, _ + 2), t.fillStyle = b % 3 === 0 ? f.mid : e.K2, t.fillRect(L, H, k, _), t.fillStyle = b % 2 === 0 ? e.K3 : f.hi, t.fillRect(L, H, Math.max(1, k - 1), 1);
    }
  }
  function T(t, q, z, $, p, c, i, e, f = 16) {
    if ($ <= 0 || $ >= 1) return;
    const o = l.easeInQuad($), n = Math.round(f * (1 - o));
    for (let V = 0; V < 2; V++) {
      const D = $ * Math.PI * 2.2 + V * Math.PI, d = Math.round(q + Math.cos(D) * n), O = Math.round(z + Math.sin(D) * n * 0.72);
      t.fillStyle = i.K0, t.fillRect(d - 2, O - 2, 5, 5), t.fillStyle = e.hi, t.fillRect(d - 1, O - 1, 3, 3), t.fillStyle = i.K3, t.fillRect(d, O, 1, 1);
    }
  }
  function X(t, q, z) {
    const $ = q.ELEM_RAMPS, p = y.getCustomMaterial(t);
    if (p) {
      const i = l.getTone(q, p.toneKey);
      return {
        core: q.K3,
        hi: i.hi,
        mid: i.mid,
        dark: i.dark,
        outline: i.outline || q.OUTLINE.ink || q.K0
      };
    }
    if (t === "thermal_smoke" || t === "thermal_flame") return $.fire;
    if (t === "cryo_shard") return $.ice;
    if (t === "voltaic_arc") return $.lightning;
    if (t === "caustic_mist") return $.poison;
    if (t === "holy_light") return $.holy;
    if (t === "shadow_void") return $.void;
    if (t === "steel" || t === "kinetic_shock") return $.steel;
    const c = z ?? q.GOLD;
    return {
      core: q.K3,
      hi: c.hi,
      mid: c.mid,
      dark: c.dark,
      outline: c.outline || q.OUTLINE.ink || q.K0
    };
  }
  function G(t, q, z) {
    return X(t, q, z);
  }
  function B(t, q, z, $, p, c, i, e, f) {
    if ($ <= 0.03 || $ >= 1) return;
    const o = p.isSelf ? c.fromX : c.targetX, n = p.isSelf ? c.fromY : c.targetY, V = c.fromY - 22, D = n - 22;
    if (z === "converge") {
      const a = Math.round(l.lerp(22, 5, l.easeOutCubic($)) * f), M = $ * Math.PI * 0.85;
      for (let m = 0; m < 6; m++) {
        const r = M + m * (Math.PI / 3), S = Math.round(c.fromX + Math.cos(r) * a), L = Math.round(V + Math.sin(r) * a * 0.78);
        t.fillStyle = i.K0, t.fillRect(S - 2, L - 1, 5, 3), t.fillRect(S - 1, L - 2, 3, 5), t.fillStyle = m % 2 === 0 ? e.hi : e.mid, t.fillRect(S - 1, L - 1, 3, 3), t.fillStyle = i.K3, t.fillRect(S, L, 1, 1);
      }
      l.drawSolidDiamond(
        t,
        c.fromX,
        V,
        Math.max(1, Math.round(1 + $ * 3.2)),
        i,
        e.hi,
        e.mid,
        i.K3
      );
    } else if (z === "sky_rift") {
      const a = Math.round((9 + $ * 20) * f);
      l.fillBayer(t, o - a, 0, a * 2, 6, Math.round(4 + $ * 9), e.dark), l.drawJaggedLine(
        t,
        o - a,
        2,
        o + a,
        2,
        6,
        2,
        p.beatSeed + Math.floor($ * 16),
        e.hi,
        1
      );
      const M = Math.round(l.lerp(14, 6, l.easeOutCubic($)));
      t.fillStyle = i.K0, t.fillRect(o - M - 1, n - 3, M * 2 + 3, 3), t.fillStyle = $ > 0.65 ? i.K3 : e.hi, t.fillRect(o - M, n - 2, 4, 1), t.fillRect(o + M - 3, n - 2, 4, 1), t.fillStyle = e.mid, t.fillRect(o - 1, n - 3, 3, 3);
    } else if (z === "reticle_lock") {
      const a = Math.round(l.lerp(18, 8, l.easeOutCubic($))), M = $ > 0.72 ? i.K3 : e.hi;
      t.fillStyle = i.K0, t.fillRect(o - a - 1, D - a - 1, 6, 3), t.fillRect(o - a - 1, D - a - 1, 3, 6), t.fillRect(o + a - 4, D - a - 1, 6, 3), t.fillRect(o + a - 1, D - a - 1, 3, 6), t.fillRect(o - a - 1, D + a - 1, 6, 3), t.fillRect(o - a - 1, D + a - 4, 3, 6), t.fillRect(o + a - 4, D + a - 1, 6, 3), t.fillRect(o + a - 1, D + a - 4, 3, 6), t.fillStyle = M, t.fillRect(o - a, D - a, 4, 1), t.fillRect(o - a, D - a, 1, 4), t.fillRect(o + a - 3, D - a, 4, 1), t.fillRect(o + a, D - a, 1, 4), t.fillRect(o - a, D + a, 4, 1), t.fillRect(o - a, D + a - 3, 1, 4), t.fillRect(o + a - 3, D + a, 4, 1), t.fillRect(o + a, D + a - 3, 1, 4);
    } else if (z === "stance_brace") {
      const a = p.side === "ally" ? 1 : -1, M = Math.round(l.lerp(16, 11, l.easeOutCubic($)));
      t.fillStyle = i.K0, t.fillRect(c.fromX - M - 1, c.fromY - 3, M * 2 + 3, 4), t.fillStyle = e.dark, t.fillRect(c.fromX - M, c.fromY - 2, M * 2 + 1, 2), t.fillStyle = $ > 0.65 ? i.K3 : e.hi, t.fillRect(c.fromX - M + 2, c.fromY - 2, Math.max(2, M * 2 - 3), 1);
      const m = Math.round(c.fromX + a * 11), r = V - 1, S = l.easeOutCubic($), L = Math.max(2, Math.round(l.lerp(9, 2, S))), w = Math.max(3, Math.round(l.lerp(15, 3, S))), H = [
        [m, r - w],
        [m + L, r],
        [m, r + w],
        [m - L, r]
      ];
      for (let _ = 0; _ < 4; _++) {
        const R = H[_], h = H[(_ + 1) % 4];
        !R || !h || l.drawCenteredPxLine(t, R[0], R[1], h[0], h[1], i.K0, 3);
      }
      const k = $ > 0.72 ? i.K3 : e.hi;
      for (let _ = 0; _ < 4; _++) {
        const R = H[_], h = H[(_ + 1) % 4];
        !R || !h || l.drawPxLine(t, R[0], R[1], h[0], h[1], _ < 2 ? k : e.mid, 1);
      }
      $ > 0.76 && l.drawPixelSpark(t, m, r, 3, i.K3, i.K0);
    } else if (z === "pulse_charge") {
      const a = p.side === "ally" ? 1 : -1, M = Math.round(c.fromX - a * 19), m = M < 6 || M > q - 6 ? l.clamp(Math.round(c.fromX + a * 17), 6, q - 6) : M, r = Math.round(c.fromY - 7), S = 24, L = r - S, w = Math.max(2, Math.round(S * l.easeOutCubic($))), H = $ > 0.78;
      t.fillStyle = i.K0, t.fillRect(m - 3, L - 2, 7, S + 4), t.fillRect(m - 1, L - 3, 3, S + 6), t.fillStyle = i.K1, t.fillRect(m - 2, L - 1, 5, S + 2), t.fillStyle = i.K0, t.fillRect(m - 1, L, 3, S), t.fillStyle = e.dark, t.fillRect(m - 1, r - w, 3, w), t.fillStyle = H ? e.hi : e.mid, t.fillRect(m - 1, r - w, 2, w), t.fillStyle = i.K3, t.fillRect(m - 1, r - w, 3, 2);
      for (const k of [0.33, 0.66]) {
        const _ = Math.round(r - S * k);
        t.fillStyle = i.K0, t.fillRect(m - 2, _, 5, 1);
      }
      H && l.drawPixelSpark(t, m, L - 2, 3, i.K3, i.K0);
    } else if (z === "aura_ring") {
      const a = Math.round(c.fromX), M = Math.round(c.fromY - 1), m = Math.round(l.lerp(20, 16, l.easeOutCubic($))), r = 4, S = 28;
      for (let w = 0; w < S; w++) {
        const H = w / S * Math.PI * 2, k = Math.round(a + Math.cos(H) * m), _ = Math.round(M + Math.sin(H) * r);
        t.fillStyle = i.K0, t.fillRect(k - 1, _ - 1, 3, 3);
      }
      for (let w = 0; w < S; w++) {
        const H = w / S * Math.PI * 2, k = Math.round(a + Math.cos(H) * m), _ = Math.round(M + Math.sin(H) * r), R = Math.sin(H) > 0;
        t.fillStyle = R ? $ > 0.65 ? i.K3 : e.hi : e.mid, t.fillRect(k, _, R ? 2 : 1, 1);
      }
      const L = $ * Math.PI * 0.75;
      for (let w = 0; w < 4; w++) {
        const H = L + w * (Math.PI * 0.5), k = Math.round(a + Math.cos(H) * m), _ = Math.round(M + Math.sin(H) * r);
        t.fillStyle = i.K0, t.fillRect(k - 2, _ - 1, 5, 3), t.fillStyle = w % 2 === 0 ? i.K3 : e.hi, t.fillRect(k - 1, _, 3, 1);
      }
    }
    const d = c.targetX >= c.fromX ? 1 : -1, O = p.recipe.trajectory, b = p.recipe.weaponVariant || p.weaponVariant || "";
    O === "arrow_shot" || O === "arrow_volley" ? l.drawWith1pxRim(
      t,
      i.K3,
      (a) => u.drawMaterializedBow(a, c.fromX, c.fromY - 20, d, $, 0, i, e, b)
    ) : O === "crossbow_bolt" ? l.drawWith1pxRim(
      t,
      i.K3,
      (a) => u.drawMaterializedCrossbow(a, c.fromX, c.fromY - 19, d, !0, 0, i, e, b)
    ) : O === "ballistic_scatter" ? l.drawWith1pxRim(
      t,
      i.K3,
      (a) => u.drawMaterializedFirearm(a, c.fromX, c.fromY - 18, d, 0, i, e, b)
    ) : (O === "arcane_bolt" || O === "multi_beam") && l.drawWith1pxRim(
      t,
      e.hi,
      (a) => u.drawMaterializedStaff(a, c.fromX, c.fromY - 18, d, $, i, e, b)
    );
  }
  function j(t, q, z, $, p, c, i, e, f, o, n, V, D, d) {
    var H;
    const O = e.targetX >= e.fromX ? 1 : -1, b = i.recipe.modifier || "std", a = b === "low_sweep", M = b === "high_drop", m = e.fromY - (M ? 31 : a ? 9 : 18), r = e.targetY - (M ? 24 : a ? 10 : 20), S = G($, f, o);
    if (z === "wrap_shield") {
      p >= 0 && u.drawWrapShield(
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
    if (z === "support_beam") {
      if (p >= 0) {
        const k = i.recipe.weaponVariant || i.weaponVariant || ($ === "holy_light" ? "holy_cross" : "heal_pack"), _ = $ === "holy_light" || k.startsWith("holy_") ? f.GOLD : f.GREEN, R = Math.round(e.targetX), h = Math.round(e.targetY - 2), E = l.easeOutCubic(p), g = p > 0.78 ? 1 - (p - 0.78) / 0.22 : 1, K = Math.round(l.lerp(11, 20, E)), Y = 4;
        for (let W = 0; W < 24; W++) {
          const U = W / 24 * Math.PI * 2, v = Math.round(R + Math.cos(U) * K), P = Math.round(h + Math.sin(U) * Y);
          t.fillStyle = f.K0, t.fillRect(v - 1, P - 1, 3, 3);
        }
        for (let W = 0; W < 24; W++) {
          const U = W / 24 * Math.PI * 2, v = Math.round(R + Math.cos(U) * K), P = Math.round(h + Math.sin(U) * Y);
          t.fillStyle = Math.sin(U) > 0 ? p < 0.45 ? f.K3 : _.hi : _.mid, t.fillRect(v, P, 2, 1);
        }
        if (g > 0.15) {
          const W = Math.round(e.targetY - 17 - E * 14);
          if (k === "heal_potion")
            t.fillStyle = f.K0, t.fillRect(R - 4, W - 2, 9, 8), t.fillRect(R - 3, W - 3, 7, 10), t.fillRect(R - 2, W - 7, 5, 5), t.fillStyle = f.GREEN.dark, t.fillRect(R - 3, W - 1, 7, 6), t.fillStyle = f.GREEN.mid, t.fillRect(R - 2, W, 5, 5), t.fillStyle = f.GREEN.hi, t.fillRect(R - 2, W - 1, 2, 4), t.fillStyle = f.GOLD.mid, t.fillRect(R - 1, W - 6, 3, 2), t.fillStyle = f.K3, t.fillRect(R - 2, W - 2, 1, 2);
          else if (k === "heal_syringe")
            l.drawCenteredPxLine(t, R - 6, W + 5, R + 5, W - 6, f.K0, 5), l.drawCenteredPxLine(t, R - 5, W + 4, R + 3, W - 4, f.K2, 3), l.drawCenteredPxLine(t, R - 3, W + 2, R + 2, W - 3, f.GREEN.hi, 2), l.drawCenteredPxLine(t, R + 4, W - 5, R + 8, W - 9, f.K3, 1), t.fillStyle = f.K0, t.fillRect(R - 9, W + 5, 5, 4), t.fillStyle = f.K3, t.fillRect(R - 8, W + 6, 3, 2);
          else if (k === "holy_chalice") {
            const U = Math.round(e.targetY - 28 - E * 6);
            t.fillStyle = f.K0, t.fillRect(R - 5, U - 4, 11, 6), t.fillRect(R - 2, U + 2, 5, 4), t.fillRect(R - 4, U + 5, 9, 3), t.fillStyle = f.GOLD.mid, t.fillRect(R - 4, U - 3, 9, 4), t.fillRect(R - 1, U + 1, 3, 5), t.fillRect(R - 3, U + 6, 7, 1), t.fillStyle = f.K3, t.fillRect(R - 3, U - 3, 7, 1);
            const v = [
              [-4, 9],
              [0, 12],
              [4, 10]
            ];
            for (const [P, N] of v)
              l.drawSolidDiamond(
                t,
                R + P,
                U + N + Math.round(E * 4),
                1,
                f,
                f.K3,
                f.GOLD.hi
              );
          } else if (k === "holy_hymn") {
            const U = [
              [0, 13],
              [-7, 9]
            ];
            for (const [P, N] of U) {
              const Q = W + P;
              for (let C = 0; C < 16; C++) {
                const ie = C / 16 * Math.PI * 2, x = Math.round(R + Math.cos(ie) * N), te = Math.round(Q + Math.sin(ie) * 3);
                t.fillStyle = f.K0, t.fillRect(x - 1, te - 1, 3, 3), t.fillStyle = Math.sin(ie) > 0 ? f.K3 : f.GOLD.hi, t.fillRect(x, te, 1, 1);
              }
            }
            const v = [
              [-12, -2],
              [12, -4],
              [0, -10]
            ];
            for (const [P, N] of v)
              l.drawSolidDiamond(
                t,
                R + P,
                W + N,
                2,
                f,
                f.GOLD.hi,
                f.GOLD.mid,
                f.K3
              );
          } else {
            t.fillStyle = f.K0, t.fillRect(R - 5, W - 2, 11, 5), t.fillRect(R - 2, W - 5, 5, 11), t.fillStyle = _.dark, t.fillRect(R - 4, W - 1, 9, 3), t.fillRect(R - 1, W - 4, 3, 9), t.fillStyle = _.mid, t.fillRect(R - 4, W - 1, 8, 2), t.fillRect(R - 1, W - 4, 2, 8), t.fillStyle = _.hi, t.fillRect(R - 4, W - 1, 8, 1), t.fillRect(R - 1, W - 4, 1, 8), t.fillStyle = f.K3, t.fillRect(R - 1, W - 1, 3, 3);
            const U = [
              [-11, 4],
              [11, -2]
            ];
            for (const [v, P] of U) {
              const N = Math.round(W + P - E * 6);
              l.drawSolidDiamond(t, R + v, N, 2, f, _.hi, _.mid, f.K3);
            }
          }
        }
      }
      return;
    }
    if (z === "status_seal") {
      if (p >= 0) {
        const k = i.recipe.weaponVariant || i.weaponVariant || "rune_lock", _ = l.easeOutExpo(Math.min(1, p * 2.6));
        if ((p > 0.78 ? 1 - (p - 0.78) / 0.22 : 1) <= 0.12) return;
        const h = Math.round(e.targetX), E = Math.round(e.targetY - 21);
        if (k === "rune_ice_cage") {
          const g = Math.round(l.lerp(18, 9, _)), K = Math.round(22 * _);
          u.drawFrostSpike(t, h - g, e.targetY, K, 3, 4, f, f.CYAN), u.drawFrostSpike(t, h + g, e.targetY, K, 3, -4, f, f.CYAN), _ > 0.55 && l.drawSolidDiamond(t, h, E - 2, 4, f, f.CYAN.hi, f.CYAN.mid, f.K3);
        } else if (k === "rune_vines") {
          const g = Math.round(14 * _), K = [
            [-8, 0],
            [0, 2],
            [8, 4]
          ];
          for (const [Y, W] of K) {
            const U = E + Y;
            for (let v = -g; v <= g; v += 2) {
              const P = U + Math.round(Math.sin(v * 0.45 + W) * 1.5);
              t.fillStyle = f.K0, t.fillRect(h + v - 1, P - 2, 4, 5), t.fillStyle = f.GREEN.dark, t.fillRect(h + v, P - 1, 2, 3), t.fillStyle = f.GREEN.mid, t.fillRect(h + v, P - 1, 2, 1), (v & 3) === 0 && (t.fillStyle = f.RED.hi, t.fillRect(h + v, P - 2, 1, 1));
            }
          }
          p < 0.42 && l.drawPixelSpark(t, h, E, 3, f.GREEN.hi, f.K0);
        } else {
          const g = Math.round(l.lerp(13, 0, _)), K = (Y, W) => {
            const U = h - W - g, v = h + g;
            for (const P of [U, v])
              t.fillStyle = f.K0, t.fillRect(P - 1, Y - 2, W + 2, 6), t.fillStyle = S.dark, t.fillRect(P, Y - 1, W, 4), t.fillStyle = S.mid, t.fillRect(P, Y - 1, W, 3), t.fillStyle = S.hi, t.fillRect(P, Y - 1, W, 1), t.fillStyle = f.K3, t.fillRect(P + 2, Y, 1, 1), t.fillRect(P + W - 3, Y, 1, 1);
          };
          if (K(E - 7, 13), K(E + 6, 13), _ > 0.48) {
            const Y = l.easeOutExpo((_ - 0.48) / 0.52), W = Math.round(E - (1 - Y) * 6);
            t.fillStyle = f.K0, t.fillRect(h - 4, W - 8, 9, 4), t.fillStyle = f.K2, t.fillRect(h - 3, W - 7, 7, 3), t.fillStyle = f.K0, t.fillRect(h - 1, W - 6, 3, 2), t.fillStyle = f.K0, t.fillRect(h - 6, W - 4, 13, 9), t.fillRect(h - 5, W - 5, 11, 11), t.fillStyle = S.dark, t.fillRect(h - 5, W - 3, 11, 7), t.fillRect(h - 4, W - 4, 9, 9), t.fillStyle = S.mid, t.fillRect(h - 4, W - 3, 9, 6), t.fillStyle = S.hi, t.fillRect(h - 4, W - 4, 9, 2), t.fillStyle = f.K3, t.fillRect(h - 3, W - 4, 5, 1), t.fillStyle = f.K0, t.fillRect(h - 1, W - 1, 3, 2), t.fillRect(h, W + 1, 1, 2), p < 0.42 && l.drawPixelSpark(t, h, W, 4, f.K3, f.K0);
          }
        }
      }
      return;
    }
    if (z === "arc_lob") {
      c > 0 && c < 1 && u.drawArcLobProjectile(
        t,
        e.fromX,
        e.fromY,
        e.targetX,
        e.targetY,
        O,
        c,
        f,
        S,
        i.recipe.weaponVariant || i.weaponVariant || ""
      ), p >= 0 && ($ === "thermal_smoke" ? u.drawSmokeBlast(
        t,
        e.targetX,
        e.targetY,
        Math.round(10 * n),
        p,
        i.beatSeed,
        f
      ) : $ === "thermal_flame" ? u.drawFlamePillar(
        t,
        e.targetX,
        e.targetY,
        Math.round(32 * n),
        Math.round(9 * n),
        p,
        i.beatSeed,
        f,
        S,
        f.GOLD
      ) : $ === "caustic_mist" ? u.drawCqToxicSplash(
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
        S
      ));
      return;
    }
    if (p < 0 || i.isDotTick) return;
    const L = y.getCustomTrajectory(z);
    if (L)
      try {
        L.draw(t, {
          vw: q,
          fx: e,
          actP: p,
          preP: c,
          beat: i,
          pal: f,
          tone: S,
          sc: n,
          isHeavy: V,
          isMiss: D,
          K: l,
          vfxOverlays: d
        });
      } catch {
      }
    else if ((H = i.customWeaponVariant) != null && H.rig)
      u.drawCrescentSmear(
        t,
        e.targetX - O * 2,
        r,
        Math.round(16 * n),
        Math.round(17 * n),
        O,
        p,
        f,
        S,
        V
      ), d.push({
        kind: "weapon",
        customWeaponVariant: i.customWeaponVariant,
        fxCoord: e,
        actP: p,
        dir: O,
        sc: n,
        beat: i
      });
    else if (z === "close_slash") {
      const k = i.recipe.weaponKeyOverride || i.weaponKey || "blade_sword", _ = i.recipe.weaponVariant || i.weaponVariant || "";
      u.drawCrescentSmear(
        t,
        e.targetX - O * 3,
        r,
        Math.round((18 + p * 4) * n),
        Math.round((20 + p * 4) * n),
        O,
        p,
        f,
        S,
        V
      ), l.drawWith1pxRim(
        t,
        S.hi,
        (R) => u.drawMeleeWeaponSweep(
          R,
          e.targetX - O * 2,
          r,
          O,
          p,
          n,
          k,
          f,
          S,
          V,
          _
        )
      );
    } else if (z === "cross_slash") {
      const k = i.recipe.weaponKeyOverride || i.weaponKey || "blade_saber", _ = i.recipe.weaponVariant || i.weaponVariant || "";
      u.drawCrescentSmear(
        t,
        e.targetX - O * 2,
        r - 2,
        Math.round(16 * n),
        Math.round(17 * n),
        O,
        p,
        f,
        S,
        V
      ), l.drawWith1pxRim(t, S.hi, (R) => {
        u.drawMeleeWeaponSweep(
          R,
          e.targetX - O * 2,
          r - 2,
          O,
          p,
          n * 0.92,
          k,
          f,
          S,
          V,
          _
        ), p > 0.14 && u.drawMeleeWeaponSweep(
          R,
          e.targetX + O * 2,
          r + 3,
          -O,
          l.clamp((p - 0.14) / 0.86, 0, 1),
          n * 0.85,
          k,
          f,
          S,
          !1,
          _
        );
      }), p > 0.14 && u.drawCrescentSmear(
        t,
        e.targetX + O * 2,
        r + 3,
        Math.round(14 * n),
        Math.round(15 * n),
        -O,
        l.clamp((p - 0.14) / 0.86, 0, 1),
        f,
        S,
        !1
      );
    } else if (z === "linear_thrust") {
      const k = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        S.hi,
        (_) => u.drawThrustCone(
          _,
          e.fromX,
          m,
          e.targetX,
          r,
          p,
          O,
          n,
          f,
          S,
          !1,
          k
        )
      );
    } else if (z === "rapier_thrust") {
      const k = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        S.hi,
        (_) => u.drawThrustCone(
          _,
          e.fromX,
          m - 1,
          e.targetX,
          r - 1,
          p,
          O,
          n * 0.94,
          f,
          S,
          !0,
          k
        )
      );
    } else if (z === "point_burst") {
      const k = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        S.hi,
        (_) => u.drawKineticBurst(_, e.targetX, r, O, p, n, f, S, k)
      );
    } else if (z === "arrow_shot") {
      const k = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        f.K3,
        (_) => u.drawArrowProjectile(
          _,
          e.fromX,
          m,
          e.targetX,
          r,
          O,
          p,
          n,
          f,
          S,
          0,
          6,
          !0,
          k
        )
      );
    } else if (z === "crossbow_bolt") {
      const k = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        f.K3,
        (_) => u.drawCrossbowBolt(
          _,
          e.fromX,
          m,
          e.targetX,
          r,
          O,
          p,
          n,
          f,
          S,
          0,
          k
        )
      );
    } else if (z === "ballistic_scatter") {
      const k = i.recipe.weaponVariant || i.weaponVariant || "";
      u.drawMuzzleScatter(
        t,
        e.fromX,
        m,
        e.targetX,
        r,
        O,
        p,
        n,
        i.beatSeed,
        f,
        S,
        2 + i.intensityTier,
        k
      );
    } else if (z === "arcane_bolt") {
      const k = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(t, f.K3, (_) => {
        p < 0.6 && u.drawMaterializedStaff(_, e.fromX, m, O, 1 - p, f, S, k), u.drawArcaneBolt(
          _,
          e.fromX,
          m,
          e.targetX,
          r,
          O,
          p,
          n,
          i.beatSeed,
          f,
          S,
          $
        );
      });
    } else if (z === "arrow_volley") {
      const k = i.recipe.weaponVariant || i.weaponVariant || "", _ = [
        { dy: -6, d: 0, arc: 10 },
        { dy: 0, d: 0.1, arc: 6 },
        { dy: 5, d: 0.2, arc: 8 }
      ];
      l.drawWith1pxRim(t, f.K3, (R) => {
        p < 0.65 && u.drawMaterializedBow(
          R,
          e.fromX,
          m - 2,
          O,
          0,
          p < 0.24 ? 1 - p / 0.24 : 0,
          f,
          S,
          k
        );
        for (const h of _) {
          const E = l.clamp((p - h.d) / 0.72, 0, 1);
          E > 0 && E < 1 && u.drawArrowProjectile(
            R,
            e.fromX,
            m,
            e.targetX,
            r,
            O,
            E,
            n * 0.9,
            f,
            S,
            h.dy,
            h.arc,
            !1,
            k
          );
        }
      });
    } else if (z === "multi_beam") {
      const k = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(t, f.K3, (_) => {
        p < 0.62 && u.drawMaterializedStaff(_, e.fromX, m, O, 1 - p, f, S, k), u.drawSpellBarrage(
          _,
          e.fromX,
          m,
          e.targetX,
          r,
          O,
          p,
          n,
          $,
          i.beatSeed,
          f,
          S,
          Math.max(3, i.intensityTier + 1),
          k
        );
      });
    } else if (z === "hammer_smash") {
      const k = i.recipe.weaponVariant || i.weaponVariant || "";
      u.drawHammerWeapon(
        t,
        e.targetX,
        e.targetY,
        O,
        p,
        n,
        f,
        S,
        i.intensityTier,
        M,
        a,
        k
      );
    } else if (z === "sky_drop")
      l.drawWith1pxRim(
        t,
        f.K3,
        (k) => u.drawSkyDropWeapon(
          k,
          e.targetX,
          e.targetY,
          O,
          p,
          n,
          $,
          i.beatSeed,
          f,
          S,
          V
        )
      );
    else if (z === "chain_zigzag") {
      const k = Math.floor(p * 10), _ = i.beatSeed + k * 29 >>> 0, R = e.fromX + O * 8, h = m - 2;
      if (p < 0.42 && l.drawPixelSpark(t, R, h, p < 0.2 ? 4 : 2, f.K3, f.K0), u.drawAngularLightning(t, R, h, e.targetX, r, _, f, S, V, p, {
        branches: V ? 3 : 2
      }), p > 0.08 && p < 0.78) {
        const E = l.clamp((p - 0.08) / 0.7, 0, 1);
        u.drawAngularLightning(
          t,
          R,
          h + (V ? -5 : 4),
          e.targetX,
          r + (V ? 6 : -4),
          _ ^ 66,
          f,
          f.CYAN,
          !1,
          E,
          { branches: 1, amp: 6, noEndSpark: !0 }
        );
      }
      if (p >= 0.18 && p < 0.8) {
        const E = l.clamp((p - 0.18) / 0.62, 0, 1);
        E < 0.55 && l.drawShockRing(
          t,
          e.targetX,
          e.targetY - 2,
          Math.round(14 * n),
          4,
          E / 0.55,
          f,
          f.CYAN
        );
      }
    } else if (z === "tether_lash") {
      const k = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        S.hi,
        (_) => u.drawTetherLash(
          _,
          e.fromX,
          e.fromY,
          e.targetX,
          e.targetY,
          O,
          p,
          f,
          S,
          k
        )
      );
    } else if (z === "shadow_rend") {
      const k = i.recipe.weaponVariant || i.weaponVariant || "warp_claws";
      if (k === "warp_eye") {
        const _ = Math.sin(l.clamp(p, 0, 1) * Math.PI), R = Math.round(e.targetX), h = Math.round(r), E = Math.max(3, Math.round(13 * n * _)), g = Math.max(2, Math.round(7 * n * _));
        for (let K = -E; K <= E; K++) {
          const Y = Math.max(
            0,
            Math.round(g * Math.cos(K / Math.max(1, E) * Math.PI * 0.5))
          );
          t.fillStyle = f.K0, t.fillRect(R + K, h - Y - 2, 1, Y * 2 + 5), t.fillStyle = f.VIOLET.mid, t.fillRect(R + K, h - Y - 1, 1, Y * 2 + 3), t.fillStyle = f.K0, t.fillRect(R + K, h - Y, 1, Y * 2 + 1);
        }
        _ > 0.35 && (t.fillStyle = f.RED.mid, t.fillRect(R - 3, h - 3, 7, 7), t.fillStyle = f.RED.hi, t.fillRect(R - 2, h - 2, 5, 5), t.fillStyle = f.K0, t.fillRect(R, h - 3, 1, 7), t.fillStyle = f.K3, t.fillRect(R - 1, h - 1, 1, 2));
      } else if (k === "warp_fracture") {
        const _ = Math.round(e.targetX), R = Math.round(r), h = p > 0.65 ? 1 - (p - 0.65) / 0.35 : 1;
        if (h > 0.15) {
          const E = [
            { dy: -8, sh: 5 * O, w: 18 },
            { dy: 0, sh: -6 * O, w: 22 },
            { dy: 8, sh: 4 * O, w: 16 }
          ];
          for (const g of E) {
            const K = Math.round(g.w * n * l.easeOutExpo(Math.min(1, p * 2.5))), Y = _ + Math.round(g.sh * h), W = R + g.dy;
            t.fillStyle = f.K0, t.fillRect(Y - K, W - 2, K * 2, 5), t.fillStyle = f.VIOLET.dark, t.fillRect(Y - K + 1, W - 1, K * 2 - 2, 3), t.fillStyle = f.K3, t.fillRect(Y - K + 2, W, K * 2 - 4, 1);
          }
          p < 0.4 && l.drawPixelSpark(t, _, R, 5, f.K3, f.K0);
        }
      } else {
        const _ = [
          { off: -8, delay: 0, tilt: 0.92, thick: 2.2 },
          { off: 0, delay: 0.07, tilt: 1.04, thick: 2.7 },
          { off: 8, delay: 0.14, tilt: 0.95, thick: 2.2 }
        ];
        for (const R of _) {
          const h = l.clamp((p - R.delay) / (1 - R.delay), 0, 1);
          if (h <= 0.02) continue;
          const E = l.easeOutExpo(Math.min(1, h * 2.4)), g = h > 0.62 ? 1 - (h - 0.62) / 0.38 : 1, K = Math.max(6, Math.round(21 * E * n));
          for (let Y = 0; Y <= K; Y++) {
            const W = Y / K * 2 - 1, U = (1 - W * W) * 3.2 * O, v = Math.round(
              e.targetX + W * 11.5 * n * O * R.tilt + U + R.off * 0.55
            ), P = Math.round(r + W * 13.5 * n + R.off * 0.4), N = Math.max(1, Math.round((1 - W * W) * R.thick * g));
            t.fillStyle = Y % 2 === 0 ? S.hi : S.mid, t.fillRect(v - N - 1, P, N * 2 + 2, 1), N >= 2 && (t.fillStyle = f.K0, t.fillRect(v - N + 1, P, N * 2 - 1, 1));
          }
        }
      }
    }
    if ($ === "voltaic_arc" && p < 0.76) {
      const k = l.clamp(p / 0.76, 0, 1), _ = i.beatSeed + Math.floor(k * 8) * 19 >>> 0;
      u.drawAngularLightning(
        t,
        e.targetX - 13,
        r - 11,
        e.targetX + 13,
        r + 11,
        _,
        f,
        f.CYAN,
        !1,
        k,
        {
          segs: 4,
          amp: 4.5,
          branches: 1,
          noEndSpark: !0
        }
      ), k > 0.14 && k < 0.82 && u.drawAngularLightning(
        t,
        e.targetX + 11,
        r - 9,
        e.targetX - 11,
        r + 9,
        _ ^ 85,
        f,
        f.GOLD,
        !1,
        l.clamp((k - 0.14) / 0.68, 0, 1),
        { segs: 4, amp: 3.5, branches: 0, noEndSpark: !0 }
      );
    } else if ($ === "cryo_shard" && p < 0.7)
      u.drawFrostSpike(
        t,
        e.targetX,
        e.targetY,
        Math.round(18 * n * Math.sin(p * Math.PI)),
        3,
        2,
        f,
        f.CYAN
      );
    else if ($ === "caustic_mist" && z !== "arc_lob" && i.recipe.impact !== "toxic_bloom")
      u.drawCqToxicSplash(t, e.targetX, e.targetY, p, n * 0.9, i.beatSeed ^ 3153, f);
    else if ($ === "holy_light" && p < 0.74) {
      const k = Math.sin(l.clamp(p / 0.74, 0, 1) * Math.PI), _ = Math.max(4, Math.round(15 * n * k)), R = Math.max(2, Math.round(_ * 0.48)), h = Math.round(e.targetX), E = Math.round(r);
      t.fillStyle = f.K0, t.fillRect(h - 2, E - _ - 1, 5, _ * 2 + 3), t.fillRect(h - _ - 1, E - 2, _ * 2 + 3, 5), t.fillStyle = f.GOLD.mid, t.fillRect(h - 1, E - _, 3, _ * 2 + 1), t.fillRect(h - _, E - 1, _ * 2 + 1, 3);
      const g = [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1]
      ];
      for (const [K, Y] of g)
        l.drawPxLine(
          t,
          h + K * 2,
          E + Y * 2,
          h + K * R,
          E + Y * R,
          f.GOLD.hi,
          1
        );
      t.fillStyle = f.K3, t.fillRect(h, E - _, 1, _ * 2 + 1), t.fillRect(h - _, E, _ * 2 + 1, 1), t.fillRect(h - 1, E - 1, 3, 3);
    } else $ === "thermal_flame" && z !== "arc_lob" && p < 0.65 ? u.drawFlamePillar(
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
    ) : $ === "thermal_smoke" && z !== "arc_lob" && p < 0.65 && l.drawDitheredCloud(
      t,
      e.targetX,
      r - 4,
      Math.round(8 * n),
      (1 - p) * 0.85,
      f.K2,
      f.K0
    );
    const w = y.getCustomMaterial($);
    if (w != null && w.overlay)
      try {
        w.overlay(t, { fx: e, actP: p, beat: i, pal: f, tone: S, sc: n, K: l, vfxOverlays: d });
      } catch {
      }
  }
  function F(t, q, z, $, p, c, i, e, f, o) {
    if (q === "none" || $ <= 0 || $ >= 0.92) return;
    const n = c.targetY - 22, V = G(z, i, e);
    if (q === "flame_spire")
      z === "thermal_flame" ? u.drawFlamePillar(
        t,
        c.targetX,
        c.targetY,
        Math.round(28 * f),
        Math.round(7 * f),
        $,
        p.beatSeed ^ 1041,
        i,
        V,
        i.GOLD
      ) : u.drawSmokeBlast(
        t,
        c.targetX,
        c.targetY,
        Math.round(8 * f),
        $,
        p.beatSeed ^ 1041,
        i
      );
    else if (q === "shock_ring")
      l.drawShockRing(
        t,
        c.targetX,
        c.targetY - 2,
        Math.round((22 + p.intensityTier * 5) * f),
        Math.round(6 * f),
        $,
        i,
        V
      );
    else if (q === "cross_star") {
      if ($ < 0.74) {
        const D = l.clamp($ / 0.74, 0, 1), d = Math.round(c.targetX), O = Math.round(n);
        if (D < 0.42) {
          const M = l.easeOutExpo(D / 0.42), m = Math.max(3, Math.round((o ? 8 : 6) * f * (1 - D * 0.55)));
          for (let r = -m; r <= m; r++) {
            const S = Math.max(0, m - Math.abs(r));
            t.fillStyle = i.K0, t.fillRect(d - S - 1, O + r, S * 2 + 3, 1), t.fillStyle = Math.abs(r) < m * 0.45 ? i.K3 : V.hi, t.fillRect(d - S, O + r, S * 2 + 1, 1);
          }
          M > 0.3 && l.drawPixelSpark(t, d, O, m + 2, i.K3, i.K0);
        }
        const b = Math.round((5 + l.easeOutCubic(D) * (o ? 14 : 11)) * f), a = 1 - D;
        for (let M = 0; M < 6; M++) {
          const m = M / 6 * Math.PI * 2 + (p.beatSeed & 7) * 0.25, r = Math.round(d + Math.cos(m) * b), S = Math.round(O + Math.sin(m) * b * 0.85), L = a > 0.45 && M % 2 === 0 ? 2 : 1;
          t.fillStyle = i.K0, t.fillRect(r - 1, S - 1, L + 2, L + 2), t.fillStyle = M % 2 === 0 ? i.K3 : V.hi, t.fillRect(r, S, L, L);
        }
      }
    } else if (q === "prism_shatter") {
      if ($ < 0.76) {
        const D = l.clamp($ / 0.76, 0, 1), d = Math.round(c.targetX), O = Math.round(n);
        D < 0.34 && l.drawPixelSpark(t, d, O, Math.round(6 * f), i.K3, i.K0);
        const b = Math.round((5 + l.easeOutCubic(D) * 16) * f);
        for (let a = 0; a < 6; a++) {
          const M = a / 6 * Math.PI * 2 + 0.35 + D * 0.4, m = Math.round(d + Math.cos(M) * b), r = Math.round(O + Math.sin(M) * b * 0.82), S = D < 0.65 && a % 2 === 0 ? 2 : 1;
          l.drawSolidDiamond(t, m, r, S, i, V.hi, V.mid), t.fillStyle = i.K3, t.fillRect(m, r - Math.min(1, S), 1, 1);
        }
      }
    } else if (q === "arc_web") {
      if ($ < 0.78) {
        const D = l.clamp($ / 0.78, 0, 1), d = p.beatSeed + Math.floor(D * 9) * 17 >>> 0;
        D < 0.36 && l.drawPixelSpark(t, c.targetX, n, o ? 6 : 4, i.K3, i.K0), u.drawAngularLightning(
          t,
          c.targetX - 15,
          n - 12,
          c.targetX + 15,
          n + 12,
          d,
          i,
          V,
          o,
          D,
          {
            segs: 5,
            amp: 4.5,
            branches: 2,
            noEndSpark: !0
          }
        ), u.drawAngularLightning(
          t,
          c.targetX + 14,
          n - 11,
          c.targetX - 14,
          n + 11,
          d ^ 59,
          i,
          i.CYAN,
          !1,
          D,
          { segs: 4, amp: 4, branches: 1, noEndSpark: !0 }
        );
      }
    } else if (q === "toxic_bloom")
      u.drawCqToxicSplash(t, c.targetX, c.targetY, $, f, p.beatSeed ^ 1969, i);
    else if (q === "shadow_rift" && $ < 0.82) {
      const D = Math.sin(l.clamp($ / 0.82, 0, 1) * Math.PI), d = Math.max(5, Math.round((12 + p.intensityTier * 2.5) * f * D)), O = Math.max(2, Math.round(d * 0.42)), b = Math.round(c.targetX), a = Math.round(n);
      for (let m = -d; m <= d; m++) {
        const r = 1 - Math.abs(m) / d, S = Math.max(0, Math.round(O * r * r)), L = a + m;
        t.fillStyle = i.K0, t.fillRect(b - S - 3, L, S * 2 + 7, 1), t.fillStyle = i.VIOLET.dark, t.fillRect(b - S - 2, L, S * 2 + 5, 1), t.fillStyle = Math.abs(m) < d * 0.45 ? i.RED.mid : i.VIOLET.hi, t.fillRect(b - S - 1, L, S * 2 + 3, 1), S >= 1 && (t.fillStyle = i.K0, t.fillRect(b - S + 1, L, Math.max(1, S * 2 - 1), 1));
      }
      t.fillStyle = i.K3, t.fillRect(
        b,
        a - Math.max(1, Math.round(d * 0.38)),
        1,
        Math.max(3, Math.round(d * 0.76))
      );
      const M = Math.round(d + 2 + $ * 4);
      for (const m of [-M, M])
        t.fillStyle = i.K0, t.fillRect(b - 2, a + m - 1, 5, 3), t.fillStyle = i.VIOLET.hi, t.fillRect(b - 1, a + m, 3, 1);
    }
  }
  function J(t, q, z, $, p, c, i, e, f, o) {
    F(t, q, z, $, p, c, i, e, f, o), p.recipe.modifier === "double_echo" && $ > 0.16 && F(
      t,
      q,
      z,
      ($ - 0.16) / 0.84,
      p,
      { ...c, targetX: c.targetX + 3, targetY: c.targetY - 2 },
      i,
      i.GOLD,
      f * 0.78,
      !1
    );
  }
  function I(t, q, z, $, p, c, i, e) {
    if (z <= 0 || e <= 0) return;
    const f = p.targetX >= p.fromX ? 1 : -1, o = $.isSelf ? p.fromX : p.targetX, n = $.isSelf ? p.fromY : p.targetY;
    q === "embers_smoke" ? A(
      t,
      o,
      n - 20,
      n,
      z,
      e,
      $.beatSeed ^ 771,
      c,
      c.GOLD,
      {
        speed: 65,
        biasY: -40,
        gravity: 110
      }
    ) : q === "sparks_chips" ? A(
      t,
      o,
      n - 20,
      n,
      z,
      e,
      $.beatSeed ^ 769,
      c,
      i,
      {
        speed: 75,
        biasX: f * 12,
        gravity: 175
      }
    ) : q === "crystal_shards" ? A(
      t,
      o,
      n - 20,
      n,
      z,
      Math.min(26, e),
      $.beatSeed ^ 772,
      c,
      i,
      { speed: 54, biasY: -32, gravity: 65 }
    ) : q === "acid_drip" ? A(
      t,
      o,
      n - 16,
      n,
      z,
      e,
      $.beatSeed ^ 774,
      c,
      c.GREEN,
      {
        speed: 38,
        biasY: 14,
        gravity: 160
      }
    ) : A(
      t,
      o,
      n - 6,
      n,
      z,
      e,
      $.beatSeed ^ 776,
      c,
      i,
      {
        speed: 68,
        biasY: -44,
        gravity: 210,
        withSmoke: $.intensityTier >= 2
      }
    );
  }
  function Z(t, q, z, $, p, c) {
    if (z < $ - 0.02 || z > $ + 0.5) return;
    const i = l.clamp((z - $) / 0.44, 0, 1), e = q.targetSide === "foe" ? -1 : 1, f = p.targetX + e * 15, o = p.targetY - 22;
    if (q.outcome === "miss" && q.missKind === "deflect") {
      const n = l.clamp(i / 0.78, 0, 1);
      if (n < 1) {
        u.drawWrapShield(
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
        const V = f + e * 5, D = o - 1;
        n < 0.4 && l.drawPixelSpark(
          t,
          V,
          D,
          Math.round(5 * (1 - n / 0.4) + 2),
          c.K3,
          c.K0
        );
        const d = [
          [-0.95, 14],
          [0.85, 12],
          [-0.35, 16],
          [0.32, 13],
          [-0.65, 10]
        ];
        for (let O = 0; O < d.length; O++) {
          const b = d[O];
          if (!b) continue;
          const [a, M] = b, m = Math.round(M * l.easeOutCubic(n)), r = V + Math.round(Math.cos(a) * m * e), S = D + Math.round(Math.sin(a) * m + n * n * 7);
          t.fillStyle = c.K0, t.fillRect(r - 1, S - 1, 4, 4), t.fillStyle = O % 2 === 0 ? c.K3 : c.GOLD.hi, t.fillRect(r, S, 2, 2);
        }
      }
      return;
    }
    if (q.outcome === "miss" && q.missKind === "resist") {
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
    if (q.fullAbsorb) {
      u.drawWrapShield(
        t,
        q.recipe.shieldStyle,
        p.targetX,
        p.targetY,
        e,
        0.36 + i * 0.64,
        i,
        c,
        q.defenseEvent === "vehicle_absorb" ? c.GOLD : c.CYAN,
        { fade: i > 0.68 ? 1 - (i - 0.68) / 0.32 : 1 }
      );
      return;
    }
    if (q.shieldBroken || q.vehicleBroken) {
      const n = q.vehicleBroken ? c.GOLD : c.CYAN;
      i < 0.36 && u.drawWrapShield(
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
      ), A(
        t,
        f,
        o,
        p.targetY,
        i * 0.68,
        9,
        q.beatSeed ^ (q.vehicleBroken ? 42761 : 47082),
        c,
        n,
        { speed: 95, biasY: -36, gravity: 145 }
      );
    }
    if (q.trueDmg && q.outcome !== "miss" && i < 0.86) {
      const n = l.clamp(i / 0.86, 0, 1), V = -e, D = Math.round(p.targetX), d = Math.round(o), O = G(q.recipe.material, c, c.VIOLET), b = ["steel", "kinetic_shock"].includes(q.recipe.material) ? c.VIOLET.hi : O.hi;
      if (n < 0.62) {
        const M = 1 - n / 0.62, m = f, r = Math.max(3, Math.round(M * 9));
        for (let S = -8; S <= 8; S++) {
          const L = S > 3 ? Math.max(1, 4 - (S - 3)) : 4;
          l.fillBayer(t, m - L, d + S, L * 2 + 1, 1, r, c.CYAN.dark), t.fillStyle = c.CYAN.hi, t.fillRect(m - L, d + S, 1, 1), t.fillRect(m + L, d + S, 1, 1);
        }
        t.fillStyle = c.CYAN.hi, t.fillRect(m - 4, d - 9, 9, 1);
      }
      const a = (M, m, r, S, L, w, H) => {
        if (L <= 0.12) return;
        const k = 22;
        for (let _ = 0; _ < k; _++) {
          const R = _ / k * Math.PI * 2, h = Math.round(M + Math.cos(R) * r), E = Math.round(m + Math.sin(R) * S);
          L < 0.5 && (_ & 1) === 1 || (t.fillStyle = c.K0, t.fillRect(h - 1, E - 1, 3, 3));
        }
        for (let _ = 0; _ < k; _++) {
          const R = _ / k * Math.PI * 2, h = Math.round(M + Math.cos(R) * r), E = Math.round(m + Math.sin(R) * S);
          L < 0.5 && (_ & 1) === 1 || (t.fillStyle = Math.cos(R) * V > 0 ? w : H, t.fillRect(h, E, 1, 1));
        }
      };
      if (n < 0.58) {
        const M = l.easeOutExpo(Math.min(1, n / 0.3));
        a(
          f,
          d,
          Math.round(2 + M * 2),
          Math.round(5 + M * 7),
          1 - n / 0.58,
          c.K3,
          c.VIOLET.hi
        );
      }
      if (n >= 0.08 && n < 0.84) {
        const M = l.clamp((n - 0.08) / 0.76, 0, 1), m = l.easeOutExpo(Math.min(1, M * 1.9)), r = Math.round(
          l.lerp(f + V * 4, D + V * 4, l.easeOutCubic(Math.min(1, M * 2.2)))
        );
        a(
          r,
          d,
          Math.round(3 + m * 4),
          Math.round(7 + m * 9),
          1 - M,
          b,
          c.VIOLET.mid
        );
      }
      if (n < 0.76) {
        const M = l.easeOutExpo(Math.min(1, n * 3.4)), m = Math.round(l.lerp(13, 4, M));
        if ((n > 0.52 ? 1 - (n - 0.52) / 0.24 : 1) > 0.15) {
          const S = [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ];
          for (const [L, w] of S) {
            const H = D + L * m, k = d + w * m;
            t.fillStyle = c.K0, t.fillRect(H - (L > 0 ? 4 : 1), k - 1, 6, 3), t.fillRect(H - 1, k - (w > 0 ? 4 : 1), 3, 6), t.fillStyle = n < 0.28 ? c.K3 : b, t.fillRect(H - (L > 0 ? 3 : 0), k, 4, 1), t.fillRect(H, k - (w > 0 ? 3 : 0), 1, 4);
          }
          n < 0.4 && (t.fillStyle = c.K0, t.fillRect(D - 3, d - 3, 7, 7), t.fillStyle = c.VIOLET.mid, t.fillRect(D - 2, d - 2, 5, 5), l.drawPixelSpark(t, D, d, 4, c.K3, c.K0));
        }
      }
    }
  }
  return {
    evalBallisticDebris: A,
    evalConvergeMotes: T,
    resolveElemRamp: X,
    resolveMaterialTone: G,
    renderWindup: B,
    renderTrajectoryWithMaterial: j,
    renderSingleImpact: F,
    renderImpact: J,
    renderAftermath: I,
    drawDefenseOverlayVfx: Z
  };
}
function io(s) {
  const {
    kernel: l,
    vfxExt: u,
    parser: y,
    worldAdapters: A,
    spriteBank: T = null,
    stageHooks: X = null
  } = s, G = xn({
    kernel: l,
    parser: y,
    worldAdapters: A
  }), B = Cn({
    kernel: l,
    parser: y,
    createNonRepeatingDeck: G.createNonRepeatingDeck
  }), j = eo({
    kernel: l,
    worldAdapters: A,
    spriteBank: T
  }), F = to({
    kernel: l,
    vfxExt: u,
    worldAdapters: A
  }), J = vn({
    kernel: l,
    vfxExt: u,
    worldAdapters: A,
    stageHooks: X,
    tokenPainter: j,
    vfxPipeline: F
  }), I = () => {
    l.clearBackdropCache(), j.clearCqCache();
  };
  return {
    BIOME_KEYS: di,
    LABELS: ot,
    CADENCE_PROFILES: xt,
    createNonRepeatingDeck: G.createNonRepeatingDeck,
    normalizeData: B.normalizeData,
    parse: B.normalizeData,
    getDurationMs: B.getDurationMs,
    getPreviewMs: B.getPreviewMs,
    getTriggers: B.getTriggers,
    renderFrame: J.renderFrame,
    render: J.renderFrame,
    clearCache: I,
    dispose: I
  };
}
const Sl = "4.0.0-pure-universal-dna";
function lo(s, l, u) {
  return Math.max(l, Math.min(u, s));
}
function _i(s, l = lo) {
  const u = String(s ?? ""), y = u.match(/(?:MaxHP|HP|生命值?)\s*[:：=]?\s*(\d+)/i), A = u.match(/(?:AC|护甲|防御)\s*[:：=]?\s*(\d+)/i), T = u.match(/(?:DC|难度|威压)\s*[:：=]?\s*(\d+)/i), X = y ? ue(y[1], 0) : 0, G = A ? ue(A[1], 0) : 0, B = T ? ue(T[1], 0) : 0, j = /平民|非战|无武装|普通人/.test(u) && X === 0 || X === 0 && G === 0 && B === 0;
  let F = 18;
  j || (F = l(Math.round(X * 0.62 + G * 1.45 + B * 1.25), 22, 100), X >= 80 && (F = Math.max(F, 88)));
  const J = [];
  return X > 0 && J.push(`HP ${X}`), G > 0 && J.push(`AC ${G}`), B > 0 && J.push(`DC ${B}`), { hp: X, ac: G, dc: B, isCivilian: j, threat: F, statPills: J };
}
function gl(s) {
  const l = {
    personality: "",
    speechStyle: "",
    quote: "",
    appearance: "",
    relation: "",
    status: ""
  };
  if (!Array.isArray(s)) return l;
  for (const u of s) {
    const y = String((u == null ? void 0 : u.k) ?? "").trim(), A = String((u == null ? void 0 : u.v) ?? "").trim();
    !y || !A || (/性格底色|性格|气质/.test(y) ? l.personality = A : /语言风格|口吻|语态/.test(y) ? l.speechStyle = A : /典型台词|台词|语录|口头禅/.test(y) ? l.quote = A : /外观|武装|外貌|装束|特征/.test(y) ? l.appearance = l.appearance ? `${l.appearance} ${A}` : A : /关系|态度|好感|阵营变化/.test(y) ? l.relation = A : /状态|伤势|阶段/.test(y) && (l.status = A));
  }
  return l;
}
function ui(s, l, u, y, A, T) {
  const X = [
    s.target,
    s.camp,
    s.role,
    s.panel,
    (s.keywords || []).join(" "),
    (s.details || []).map((J) => `${J.k} ${J.v}`).join(" ")
  ].join(" "), G = Ct(X, /载具|装甲|机甲/.test(X)), B = /男|少年|大叔|硬汉/.test(X) ? "male" : /中性|学者|未知/.test(X) ? "universal" : "female", j = /目镜|护目|赛博|扫光/.test(X) ? "visor_scan" : /眼罩|独眼|战损/.test(X) ? "scarred" : /觉醒|亮瞳|发光/.test(X) ? "glow" : /冷峻|冷酷|漠然/.test(X) ? "cold" : B === "male" || /坚毅|严肃/.test(X) ? "determined" : "smile", F = /浮空|漂浮|悬浮/.test(X) ? "float" : /倒地|重伤|昏迷/.test(X) ? "downed" : "stand";
  return {
    bodyRig: "human",
    headBase: B,
    hairSlot: "none",
    headSlot: "none",
    faceSlot: j,
    garbSlot: "neutral",
    handSlot: "none",
    backSlot: "none",
    blushMode: B === "male" ? "none" : "auto",
    colorTheme: "NEUTRAL",
    auraSlot: "none",
    poseState: F,
    iconKey: T.classifyWeaponIcon(s.role, X, ""),
    arch: G
  };
}
function Qi(s, l, u, y) {
  const A = `${s.camp} ${s.role} ${(s.keywords || []).join(" ")}`, T = !!(u != null && u.hasFantasy);
  if (y && y.mode === "change") {
    const X = y.primaryKind;
    if (X === "camp_flip") return s.isEnemy ? "RED" : "CYAN";
    if (X === "role_evolve") return T ? "GOLD" : "CYAN";
    if (X === "relation_shift") return "GREEN";
    if (X === "status_shift") return y.isRecovery ? "GREEN" : "RED";
  }
  return s.isEnemy ? T && /暗影|亡灵|深渊|诅咒|幽影|灵体/.test(A) && !/红|血|火|炎|魔王/.test(A) ? "VIOLET" : "RED" : /友方|同伴|盟友|\bally\b/i.test(s.camp) ? /光明|圣焰|太阳|金/.test(A) ? "GOLD" : /自然|药|医|游侠|森|治愈/.test(A) ? "GREEN" : /骑士|剑|圣|先锋|卫|铁壁|翼装/.test(A) ? "CYAN" : "GOLD" : T && /秘|占|灵|影/.test(A) ? "VIOLET" : /绯|红|双刃/.test(A) ? "RED" : /医|药|商|森/.test(A) ? "GREEN" : "GOLD";
}
function no(s, l, u) {
  return u && u.mode === "change" ? u.primaryKind === "camp_flip" ? "boss_rift" : u.primaryKind === "role_evolve" ? "heroic_cut" : u.primaryKind === "status_shift" ? "crisis_shift" : "dossier" : l.threat >= 82 || /首领|BOSS|魔王|领主|统帅|霸主/i.test(`${s.role} ${s.target}`) ? "boss_rift" : l.isCivilian || /掌柜|侦探|学者|医师|商人|平民/.test(`${s.role} ${s.panel}`) ? "dossier" : s.isEnemy || /骑士|剑士|战士|先锋|猎手|刺客|游侠|翼装/.test(s.role) ? "heroic_cut" : "dossier";
}
function oo(s, l, u) {
  if (u && u.mode === "change") {
    if (u.primaryKind === "camp_flip") return "MANIC_SPIKE";
    if (u.primaryKind === "role_evolve") return "RESONANT_SINE";
    if (u.primaryKind === "status_shift")
      return u.isRecovery ? "RESONANT_SINE" : "GLITCH_NOISE";
    if (u.primaryKind === "relation_shift") return "RESONANT_SINE";
  }
  return s === "boss_rift" || l.threat >= 80 ? "MANIC_SPIKE" : s === "heroic_cut" ? "SQUARE_DATA" : "HEARTBEAT";
}
function vt(s) {
  const l = s.displayText ?? `${s.value}${s.unit ?? ""}`;
  return `${s.label} ${l}`.trim();
}
function Rl(s, l, u) {
  var B, j, F, J, I;
  const y = je(l) ? l : {}, A = [];
  if (typeof s.hp == "number" && Number.isFinite(s.hp) && A.push(`HP ${s.hp}`), (B = s.metrics) != null && B.length)
    for (const Z of s.metrics)
      A.push(vt(Z));
  const T = [...s.statuses ?? [], ...s.debuffs ?? []].filter(Boolean), X = s.side === "enemy" ? "enemy" : s.side === "ally" ? "ally" : "neutral";
  return Ri(
    {
      ...y,
      target: typeof y.target == "string" && y.target.trim() ? y.target : s.name,
      camp: typeof y.camp == "string" && y.camp.trim() ? y.camp : X,
      role: typeof y.role == "string" && y.role.trim() ? y.role : s.roleTitle ?? "",
      panel: typeof y.panel == "string" && y.panel.trim() ? y.panel : A.join(" · "),
      keywords: Array.isArray(y.keywords) && y.keywords.length > 0 ? y.keywords : T
    },
    {
      ...u,
      meta: {
        ...u.meta,
        name: ((j = u.meta) == null ? void 0 : j.name) ?? s.name,
        camp: ((F = u.meta) == null ? void 0 : F.camp) ?? X,
        role: ((J = u.meta) == null ? void 0 : J.role) ?? s.roleTitle,
        isEnemy: ((I = u.meta) == null ? void 0 : I.isEnemy) ?? s.side === "enemy"
      }
    }
  );
}
function bl(s, l, u) {
  const y = typeof s.hp == "number" && Number.isFinite(s.hp) ? s.hp : l.hp, A = typeof s.maxHp == "number" && Number.isFinite(s.maxHp) ? s.maxHp : y, T = s.metrics ?? [], X = [];
  y > 0 && X.push(A > 0 && A !== y ? `HP ${y}/${A}` : `HP ${y}`);
  for (const F of T) {
    const J = F.label.toLowerCase();
    y > 0 && (J === "hp" || J === "生命值") || X.push(vt(F));
  }
  for (const F of l.statPills)
    X.includes(F) || X.push(F);
  const B = !(y > 0 || T.length > 0 || !l.isCivilian), j = B ? 18 : Math.max(
    l.threat,
    u(Math.round(y * 0.62 + l.ac * 1.45 + l.dc * 1.25), 22, 100)
  );
  return {
    hp: y,
    ac: l.ac,
    dc: l.dc,
    isCivilian: B,
    threat: j,
    statPills: X,
    ...T.length > 0 ? { metricPills: T } : {}
  };
}
function Zi(s) {
  const l = String(s || "").trim();
  return /敌方|敌对|反派|boss|\benemy\b|\bhostile\b/i.test(l) ? "enemy" : /友方|同伴|盟友|主角|\bally\b|\bfriendly\b|\bhero\b/i.test(l) ? "ally" : "neutral";
}
function pl(s, l, u, y = !1) {
  var B;
  if (s.length === 0) return null;
  const A = je(l) ? l : {}, T = String(A.target || ((B = u.meta) == null ? void 0 : B.name) || "").trim(), X = String(A.coreName || "").trim(), G = new Set([T, X].map((j) => j.toLowerCase()).filter(Boolean));
  if (G.size > 0) {
    const j = s.find(
      (F) => G.has(F.name.trim().toLowerCase()) || G.has(F.id.trim().toLowerCase())
    );
    if (j) return j;
  }
  return y ? null : s.find((j) => j.isHero) ?? s[0] ?? null;
}
function ao(s, l, u, y, A) {
  const T = !!y.isBaselineLost, X = y.modeOverride || "auto";
  if (T || X === "debut")
    return {
      mode: "debut",
      isBaselineLost: T,
      primaryKind: null,
      isRecovery: !1,
      changeKinds: [],
      changes: [],
      prevProfile: null
    };
  let G = null, B = null;
  if (A.isObj(y.prevParsed))
    G = Ri(y.prevParsed, y.scene || {});
  else if (A.isObj(y.prevStat)) {
    const n = (y.projectionAdapter ?? Nt()).projectActors(y.prevStat);
    B = pl(
      n,
      { target: s.target, coreName: s.coreName },
      y.scene || {},
      !y.projectionAdapter
    ), B && (G = Rl(B, {}, y.scene || {}));
  }
  if (!G)
    return {
      mode: "debut",
      isBaselineLost: !1,
      primaryKind: null,
      isRecovery: !1,
      changeKinds: [],
      changes: [],
      prevProfile: null
    };
  const j = _i(G.panel, A.clamp), F = B ? bl(B, j, A.clamp) : j, J = gl(G.details);
  if (B && !J.status) {
    const o = [
      ...B.statuses ?? [],
      ...B.debuffs ?? []
    ].filter(Boolean).join(" / ");
    o && (J.status = o);
  }
  const I = [], Z = /* @__PURE__ */ new Set();
  let t = !1;
  G.camp && s.camp && Zi(G.camp) !== Zi(s.camp) && (Z.add("camp_flip"), I.push({
    field: "阵营",
    prev: G.camp,
    cur: s.camp,
    toneKey: s.isEnemy ? "RED" : "CYAN"
  })), G.role && s.role && G.role !== s.role && (Z.add("role_evolve"), I.push({ field: "职阶", prev: G.role, cur: s.role, toneKey: "GOLD" }));
  const q = F.metricPills ?? [], z = l.metricPills ?? [];
  let $ = !1, p = !1, c = !1;
  if (q.length > 0 || z.length > 0) {
    const o = /* @__PURE__ */ new Map();
    for (const D of q) o.set(D.id || D.label, D);
    const n = /* @__PURE__ */ new Map();
    for (const D of z) n.set(D.id || D.label, D);
    const V = /* @__PURE__ */ new Set([...o.keys(), ...n.keys()]);
    for (const D of V) {
      const d = o.get(D), O = n.get(D);
      !d || !O ? $ = !0 : (d.value !== O.value || d.max !== O.max || d.displayText !== O.displayText) && ($ = !0, d.value > 0 && O.value < d.value && (p = !0, O.value <= Math.max(4, Math.round(d.value * 0.35)) && (c = !0)));
    }
  }
  if (F.hp !== l.hp || F.ac !== l.ac || F.dc !== l.dc || $) {
    const o = F.hp > 0 && l.hp < F.hp;
    o && l.hp <= Math.max(4, Math.round(F.hp * 0.35)) || c ? Z.add("status_shift") : Z.add("panel_upgrade"), I.push({
      field: "面板",
      prev: G.panel || q.map(vt).join(" · ") || "平民",
      cur: s.panel || z.map(vt).join(" · ") || "平民",
      toneKey: o || p ? "RED" : "GOLD"
    });
  }
  J.relation !== u.relation && (J.relation || u.relation) && (Z.add("relation_shift"), I.push({
    field: "关系",
    prev: J.relation || "初识",
    cur: u.relation || "变化",
    toneKey: "GREEN"
  })), J.status !== u.status && (J.status || u.status) && (Z.add("status_shift"), t = /恢复|痊愈|振作|站起|苏醒|\b(?:recov\w*|heal\w*|lucid|calm|stable|reviv\w*|restor\w*)\b/i.test(
    u.status
  ) && !/重伤|濒死|倒地|\b(?:critical|dying|downed|unconscious|incapacitated)\b/i.test(
    u.status
  ), I.push({
    field: "状态",
    prev: J.status || "正常",
    cur: u.status || "变化",
    toneKey: t ? "GREEN" : "RED"
  })), y.forceChangeKind && y.forceChangeKind !== "auto" && (Z.add(y.forceChangeKind), I.length || I.push({ field: "状态", prev: "旧态", cur: "新态", toneKey: "GOLD" }));
  const i = Array.from(Z);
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
    primaryKind: y.forceChangeKind && y.forceChangeKind !== "auto" ? y.forceChangeKind : e.find((o) => Z.has(o)) || i[0] || "role_evolve",
    isRecovery: t,
    changeKinds: i,
    changes: I.slice(0, 3),
    prevProfile: G,
    prevMetrics: F,
    prevTraits: J
  };
}
function so(s = {}, l, u, y) {
  var N, Q;
  const {
    parsed: A,
    scene: T = {},
    floorCtx: X = {},
    statData: G = null,
    prevStat: B = null,
    prevParsed: j = null,
    controlOverrides: F = {}
  } = s, J = s.projectionAdapter ?? T.projectionAdapter ?? X.projectionAdapter ?? y, I = J ?? Nt(), Z = J && l.isObj(G) ? J.projectActors(G) : [], t = pl(Z, A, T), q = t ? Rl(t, A, T) : Ri(A, T), z = _i(q.panel, l.clamp), $ = t ? bl(t, z, l.clamp) : z, p = gl(q.details);
  if (t && !p.status) {
    const C = [...t.statuses ?? [], ...t.debuffs ?? []].filter(Boolean).join(" / ");
    C && (p.status = C);
  }
  const c = Array.isArray(F.worldPacks) && F.worldPacks.length ? F.worldPacks : u.getEnabledPackIds(), i = u.composeEnvelope(c), e = u.getEnabledPacks(c), f = e.map((C) => C.id), o = e.map((C) => C.label), n = o.join(" + ") || "默认", V = i.hasFantasy ? "arcane" : "grounded", D = nn(X.timebarText || ""), d = l.isObj(G) ? I.projectEnvironment(G) : null, O = String(
    (d == null ? void 0 : d.location) || D.loc || T.loc || (J ? "Unknown Area" : "旧城区石街")
  ).trim(), b = String((d == null ? void 0 : d.locationSummary) || "").trim(), a = String((d == null ? void 0 : d.time) || D.time || "").trim(), M = gi(O, b, a, T), m = typeof T.seed == "number" ? T.seed >>> 0 : l.hash32(`${q.target}|${q.camp}|${q.role}|${O}`), r = typeof F.geneSeed == "number" ? F.geneSeed >>> 0 : m, S = ao(
    q,
    $,
    p,
    {
      prevParsed: j,
      prevStat: B,
      scene: T,
      isBaselineLost: !!X.isBaselineLost,
      modeOverride: F.modeOverride || "auto",
      forceChangeKind: F.changeKindOverride || "auto",
      projectionAdapter: J
    },
    l
  ), L = ui(q, $, p, i, r, l), w = l.isObj(F.dnaLock) ? F.dnaLock : {}, H = (C, ie) => C && C !== "auto" ? C : ie, k = {
    bodyRig: H(w.bodyRig, L.bodyRig),
    headBase: H(w.headBase, L.headBase || "female"),
    hairSlot: H(w.hairSlot, L.hairSlot || "none"),
    headSlot: H(w.headSlot, L.headSlot),
    faceSlot: H(w.faceSlot, L.faceSlot),
    garbSlot: H(w.garbSlot, L.garbSlot),
    handSlot: H(w.handSlot, L.handSlot),
    auraSlot: H(w.auraSlot, L.auraSlot),
    poseState: H(w.poseState, L.poseState),
    legsSlot: H(w.legsSlot, "auto"),
    backSlot: H(w.backSlot, L.backSlot || "none"),
    blushMode: H(w.blushMode, L.blushMode || "auto"),
    colorTheme: H(w.colorTheme, L.colorTheme || "NEUTRAL"),
    iconKey: L.iconKey,
    arch: L.arch
  };
  let _ = null, R = null;
  S.mode === "change" && S.prevProfile && S.prevMetrics && S.prevTraits && (_ = ui(
    S.prevProfile,
    S.prevMetrics,
    S.prevTraits,
    i,
    r ^ 20899,
    l
  ), R = Qi(
    S.prevProfile,
    S.prevMetrics,
    i,
    null
  ));
  const h = Qi(q, $, i, S), E = F.layoutLock && F.layoutLock !== "auto" ? F.layoutLock : no(q, $, S), g = F.waveLock && F.waveLock !== "auto" ? F.waveLock : oo(E, $, S), K = S.mode === "debut" && (E === "boss_rift" || $.threat >= 82) || S.mode === "change" && (S.primaryKind === "camp_flip" || S.primaryKind === "role_evolve"), Y = {
    debut: q.isEnemy ? $.threat >= 82 ? "BOSS" : "HOSTILE" : /友方|同伴|盟友|\bally\b/i.test(q.camp) ? "ALLY" : "RECORD",
    camp_flip: q.isEnemy ? "BETRAY" : "ALLIED",
    role_evolve: "EVOLVE",
    status_shift: S.isRecovery ? "RECOVER" : k.poseState === "downed" ? "DOWN" : "WOUND",
    relation_shift: "BOND",
    panel_upgrade: "UPGRADE"
  }, W = S.mode === "change" && S.primaryKind ? Y[S.primaryKind] || "SHIFT" : Y.debut, U = S.mode === "change" ? `CHAR // ${String(S.primaryKind || "SHIFT").toUpperCase()}` : `CHAR // ${E === "boss_rift" ? "MENACE" : q.isEnemy ? "HOSTILE" : "ENTRY"}`, v = S.mode === "change", P = v ? [
    { phase: "prev_hold", startMs: 0, endMs: 420, label: "旧态站场" },
    {
      phase: "shift_peak",
      startMs: 420,
      endMs: 740,
      label: "形态/阵营蜕变",
      hitStopMs: K ? 68 : 42,
      frameBreak: K
    },
    { phase: "settled", startMs: 740, endMs: 1850, label: "新态定格落章", sealAtMs: 880 }
  ] : [
    { phase: "entry_drop", startMs: 0, endMs: 340, label: "骨骼跃入落地" },
    {
      phase: "pose_strike",
      startMs: 340,
      endMs: 620,
      label: "亮武定格",
      hitStopMs: K ? 72 : 32,
      frameBreak: K
    },
    { phase: "settled", startMs: 620, endMs: 1650, label: "厚牌展开落章", sealAtMs: 720 }
  ];
  return {
    context: {
      floorId: typeof X.floorId == "number" ? X.floorId : -1,
      kind: "character",
      seed: m,
      geneSeed: r,
      activeWorldPacks: f,
      worldPackLabels: o,
      worldDomain: V,
      worldDomainLabel: n,
      biome: d != null && d.biome && d.biome !== "auto" ? d.biome : M.biome === "auto" ? "town" : M.biome,
      indoor: M.indoor,
      atmo: M.atmo === "auto" ? q.isEnemy && $.threat >= 80 || (d == null ? void 0 : d.dangerLevel) === "danger" ? "war" : "night" : M.atmo,
      weather: d != null && d.weather && d.weather !== "auto" ? d.weather : M.weather === "auto" ? q.isEnemy && $.threat >= 80 ? "embers" : "dust" : M.weather,
      loc: O,
      locSummary: b,
      time: a
    },
    roster: {
      character: {
        ...q,
        metrics: $,
        traits: p,
        spriteDna: k,
        toneKey: h,
        stageVariant: E,
        waveform: g,
        sealText: W,
        badgeText: U
      }
    },
    timeline: {
      mode: S.mode,
      beatMs: v ? 620 : 550,
      durationMs: v ? 1850 : 1650,
      events: P
    },
    delta: {
      characterDiff: {
        mode: S.mode,
        isBaselineLost: S.isBaselineLost,
        primaryKind: S.primaryKind,
        isRecovery: S.isRecovery,
        changeKinds: S.changeKinds,
        changes: S.changes,
        prevSpriteDna: _,
        prevToneKey: R,
        prevCamp: ((N = S.prevProfile) == null ? void 0 : N.camp) || "",
        prevRole: ((Q = S.prevProfile) == null ? void 0 : Q.role) || ""
      }
    },
    control: {
      parserVersion: Sl,
      engineVersion: Ut,
      paletteId: l.prefs.paletteId,
      perfTier: l.prefs.perfTier,
      playbackSpeed: typeof F.playbackSpeed == "number" ? F.playbackSpeed : 1,
      enableFrameBreak: typeof F.enableFrameBreak == "boolean" ? F.enableFrameBreak : !l.prefs.reduceMotion,
      cqColorMode: F.cqColorMode || "cq_orig",
      outlineMode: F.outlineMode || "auto",
      outlineRatio: typeof F.outlineRatio == "number" ? l.clamp(F.outlineRatio, 0.1, 0.4) : 0.2,
      animPreset: F.animPreset || "theater",
      plaquePreview: !!F.plaquePreview,
      customRig: F.customRig || null,
      dnaLock: w,
      layoutLock: F.layoutLock || "auto",
      waveLock: F.waveLock || "auto"
    }
  };
}
function wl(s, l, u) {
  let y = u;
  return {
    PARSER_VER: Sl,
    parsePanelMetrics: (A) => _i(A, s.clamp),
    decodeSpriteDna: (A, T, X, G, B) => ui(A, T, X, G, B, s),
    normalizeCharacterScene: (A) => so(A, s, l, y),
    setProjectionAdapter: (A) => {
      y = A;
    }
  };
}
function _l(s) {
  try {
    const l = s.getEnabledPackIds();
    if (Array.isArray(l) && l.length > 0 && l[0]) return String(l[0]);
  } catch {
  }
  return "";
}
function ro(s, l, u, y) {
  if (!y) return null;
  try {
    const A = String(s || "").trim(), T = ei(A) || A;
    if (!A && !T) return null;
    const X = l || _l(u), G = T && T !== A ? [T, A] : [T || A];
    if (typeof y.getSpriteToken == "function") {
      if (X)
        for (const F of G) {
          const J = y.getSpriteToken(`${X}::${F}`);
          if (J) return J;
        }
      for (const F of G) {
        const J = y.getSpriteToken(F);
        if (J) return J;
      }
    }
    const B = y.listSpriteTokens();
    if (!Array.isArray(B) || B.length === 0) return null;
    const j = (F) => {
      for (const J of B)
        if (J.id === F || J.name === F || Array.isArray(J.aliases) && J.aliases.includes(F)) return J;
      return null;
    };
    if (X)
      for (const F of G) {
        const J = j(`${X}::${F}`);
        if (J) return J;
      }
    for (const F of G) {
      const J = j(F);
      if (J) return J;
    }
    return null;
  } catch {
    return null;
  }
}
function ti(s, l, u, y) {
  function A() {
    return _l(l);
  }
  function T(G, B = "") {
    return ro(G, B, l, u);
  }
  function X(G, B = {}) {
    if (!G) return { used: "none" };
    const j = String(B.name || "Hero").trim(), F = Math.round(B.cx ?? 48), J = Math.round(B.cy ?? 60), I = Math.max(1, Number(B.scale || 1)), Z = B.facing === -1 ? -1 : 1, t = String(B.pose || "idle"), q = Number(B.tSec || 0), z = B.pal || s.getPal(), $ = B.toneKey || "GOLD", p = s.getTone(z, $), c = String(B.archetype || "human"), i = Number(B.seed || s.hash32(j)), e = B.scopeId || A(), f = Math.round((B.maxDrawW || 30) * I), o = Math.round((B.maxDrawH || 32) * I), n = !!B.hdMain || o >= 44, V = Math.max(1, Math.round(B.renderP || (n ? 4 : 2))), D = B.integerSnap !== void 0 ? !!B.integerSnap : n, d = B.safeRect || null, O = n ? 2 : 1, b = t === "victory" ? -Math.round(Math.abs(Math.sin(q * 7.5)) * 3 * O) : t === "walk" ? -Math.round(Math.abs(Math.sin(q * 9)) * 1.5 * O) : 0, a = t === "hurt" ? Math.round(Math.sin(q * 18) * 2 * O) : 0, m = {
      idle: "idle",
      walk: "idle",
      cast: "attack",
      victory: "float",
      hurt: "hit"
    }[t] || "idle", r = T(j, e);
    if (y)
      try {
        const K = {
          seed: i,
          archetype: c,
          arch: c,
          poseState: t === "victory" ? "float" : "stand"
        }, Y = {
          tSec: q,
          phase: m,
          breath: Math.sin(q * 4.2) > 0,
          strikeKick: t === "cast" ? 0.65 : 0,
          landSquash: 0,
          animPreset: t === "victory" ? "float" : "idle"
        };
        return y.drawRigOnMainCtx(
          G,
          K,
          F + a,
          J + b,
          z,
          p,
          $,
          Y,
          {
            customRig: r != null && r.rig ? r.rig : null,
            maxDrawW: f,
            maxDrawH: o,
            renderP: V,
            integerSnap: D,
            safeRect: d,
            flipX: Z === -1,
            outlineMode: "cq02",
            cqColorMode: B.cqColorMode || (n ? "cq_orig" : "mvu"),
            hitFlash: t === "hurt" && Math.sin(q * 24) > 0.4
          }
        ), { used: r != null && r.rig ? "sprite_bank_rig" : "cq_proc_rig", scopeId: e };
      } catch {
      }
    const S = n ? Math.max(1, Math.min(3, Math.floor(Math.min(f, o) / 26) || 2)) : 1, L = 20, w = (L + 6) * S, H = (L + 8) * S;
    let k = F + a, _ = J + b;
    if (d && s.isObj(d)) {
      const K = Number.isFinite(Number(d.x0)) ? Number(d.x0) : 0, Y = Number.isFinite(Number(d.y0)) ? Number(d.y0) : 0, W = Number.isFinite(Number(d.x1)) ? Number(d.x1) : K + w, U = Number.isFinite(Number(d.y1)) ? Number(d.y1) : Y + H;
      k = s.clamp(
        k,
        K + Math.ceil(w * 0.5),
        Math.max(K + Math.ceil(w * 0.5), W - Math.ceil(w * 0.5))
      ), _ = s.clamp(
        _,
        Y + Math.ceil(H * 0.85),
        Math.max(Y + Math.ceil(H * 0.85), U)
      );
    }
    const R = Math.round(k / S - L / 2), h = Math.round(_ / S - L * 0.82), E = (Number(i) || 1) >>> 0, g = {
      shoulder: E % 8,
      head: (E >>> 3) % 12,
      glint: (E >>> 7) % 7,
      prop: (E >>> 10) % 6
    };
    return G.save(), G.imageSmoothingEnabled = !1, S !== 1 && G.scale(S, S), s.drawBeveledCard(G, R - 3, h - 3, L + 6, L + 8, z, p, {
      active: t === "victory"
    }), s.drawPortrait20(
      G,
      g,
      R,
      h,
      Z === -1,
      z,
      p,
      { breath: Math.sin(q * 4.2) > 0 },
      c
    ), G.restore(), { used: "portrait20_fallback", scopeId: e };
  }
  return {
    resolveActiveScopeId: A,
    resolveBankEntry: T,
    drawActorToken: X
  };
}
const co = "3.1.0-pure-cq-lazy";
function xi(s) {
  return s === "none" || s === "cq02" || s === "px1" || s === "selout" || s === "rim";
}
function fo(s) {
  return structuredClone(s);
}
function ii(s, l, u, y) {
  const A = wl(s, l, y);
  let T = null, X = null, G = null, B = 0, j = 0, F = null;
  const J = /* @__PURE__ */ new Map();
  function I() {
    return T || (T = Mi()), T;
  }
  function Z(a, M) {
    return X || (X = s.createOffscreen(a, M)), X && (X.width !== a || X.height !== M) && (X.width = a, X.height = M), X;
  }
  function t() {
    if (s.releaseCanvas(X), s.releaseCanvas(F), X = null, G = null, B = 0, j = 0, F = null, T)
      try {
        T.clearCache();
      } catch {
      }
  }
  function q(a, M, m, r, S, L, w, H, k = {}) {
    const _ = I(), { rig: R, paletteOverride: h } = Gi(M, S, L, w, {
      cqColorMode: k.cqColorMode || "cq_orig",
      customRig: k.customRig || null,
      blinking: !!H.blinking,
      scanStep: H.scanStep || 0
    }), E = Ul(R, H, M ?? {}), g = k.perfTier || s.prefs.perfTier, K = k.renderP || (g === "eco" ? 2 : 4);
    let Y = k.outlineMode && k.outlineMode !== "auto" && xi(k.outlineMode) ? k.outlineMode : xi(R.outlineMode) ? R.outlineMode : "none", W = k.outlineColor || void 0;
    k.rimHex && Y !== "rim" && (Y = "rim", W = k.rimHex);
    const U = typeof k.outlineRatio == "number" ? k.outlineRatio : R.outlineRatio || 0.2;
    let v = h;
    if (k.hitFlash) {
      v = {};
      for (const he of Object.keys(E.palette || {}))
        v[he] = S.K3;
    }
    const P = _.renderToBuffer(E, {
      pixelScale: K,
      paletteOverride: v,
      outlineMode: Y,
      outlineRatio: U,
      outlineColor: W
    }), N = !!(P.bbox && P.bbox.maxY >= P.bbox.minY), Q = Z(P.width, P.height);
    if (!Q || !a)
      return {
        rig: E,
        outlineMode: Y,
        width: P.width,
        height: P.height,
        bbox: P.bbox,
        hasPixels: N
      };
    const C = Q.getContext("2d");
    if (!C)
      return {
        rig: E,
        outlineMode: Y,
        width: P.width,
        height: P.height,
        bbox: P.bbox,
        hasPixels: N
      };
    (!G || B !== P.width || j !== P.height) && (G = C.createImageData(P.width, P.height), B = P.width, j = P.height), G.data.set(P.data), C.putImageData(G, 0, 0);
    const ie = k.maxDrawH || 74, x = k.maxDrawW || 86, te = Math.min(ie / (E.stageH || 32), x / (E.stageW || 32)), ne = ie <= 44 || x <= 44 ? 1 : 1.5;
    let fe;
    if (k.integerSnap !== !1 && te >= 1) {
      const he = Math.min(3, Math.floor(te));
      fe = he >= 2 && he / te >= 0.72 ? he : Math.max(ne, Math.min(2.6, Math.round(te * 2) / 2));
    } else
      fe = Math.max(ne, Math.min(2.6, Math.round(te * 2) / 2));
    const oe = Math.round(P.width / K * fe), ce = Math.round(P.height / K * fe), Se = N ? (P.bbox.maxY + 1) / P.height : 0.92, Ee = N ? (P.bbox.minX + P.bbox.maxX) * 0.5 / P.width : 0.5;
    let de = Math.round(m - oe * Ee), Re = Math.round(r - ce * Se);
    if (k.safeRect && s.isObj(k.safeRect)) {
      const he = k.safeRect, Me = Number.isFinite(Number(he.x0)) ? Number(he.x0) : 0, _e = Number.isFinite(Number(he.y0)) ? Number(he.y0) : 0, ee = Number.isFinite(Number(he.x1)) ? Number(he.x1) : Me + oe, ae = Number.isFinite(Number(he.y1)) ? Number(he.y1) : _e + ce;
      de = ee - Me >= oe ? s.clamp(de, Me, ee - oe) : Math.round((Me + ee - oe) * 0.5), Re = ae - _e >= ce ? s.clamp(Re, _e, ae - ce) : Math.round((_e + ae - ce) * 0.5);
    }
    return a.save(), a.imageSmoothingEnabled = !1, k.flipX ? (a.translate(de + oe, Re), a.scale(-1, 1), a.drawImage(Q, 0, 0, P.width, P.height, 0, 0, oe, ce)) : a.drawImage(Q, 0, 0, P.width, P.height, de, Re, oe, ce), a.restore(), {
      rig: E,
      outlineMode: Y,
      width: oe,
      height: ce,
      dx: de,
      dy: Re,
      bbox: P.bbox,
      hasPixels: N
    };
  }
  function z(a, M, m, r, S, L, w = {}) {
    var U;
    const H = Number.isFinite(Number(w.maxW)) ? Number(w.maxW) : 42, k = Number.isFinite(Number(w.maxH)) ? Number(w.maxH) : 46, _ = s.clamp(Math.round(H), 28, 42), R = s.clamp(Math.round(k), 32, 46), h = L ? _ < 36 ? 2 : 3 : 0, E = L ? 2 : 0, g = (U = a.canvas) != null && U.width ? a.canvas.width : 240, K = s.clamp(Math.round(M - _ / 2) + h, 2, Math.max(2, g - _ - 2)), Y = Math.max(2, Math.round(m - R) + E);
    s.drawBeveledCard(a, K, Y, _, R, r, S, {
      active: !!w.active,
      hatch: !0
    }), a.fillStyle = S.mid, a.fillRect(K + 2, Y + 2, _ - 4, 2);
    const W = typeof w.hpPct == "number" ? w.hpPct : L ? 0.14 : 0.88;
    return s.drawSegmentedBar(a, K + 3, Y + R - 6, _ - 6, 4, W, r, {
      segs: 6,
      hiCol: S.hi,
      midCol: S.mid
    }), L && s.drawJaggedLine(
      a,
      K + 5,
      Y + 7,
      K + _ - 5,
      Y + R - 9,
      4,
      2,
      77,
      r.RED.mid,
      1
    ), { px: K, py: Y, pw: _, ph: R };
  }
  function $(a, M, m, r, S, L, w, H, k, _, R, h = {}) {
    const E = (S == null ? void 0 : S.poseState) === "downed", g = z(M, L, w, H, k, E, h);
    return {
      paintSpriteOnMain: () => {
        const K = m + (g.px + g.pw * 0.5) * 2, Y = r + (g.py + g.ph - 8) * 2;
        return q(a, S, K, Y, H, k, _, R, {
          ...h,
          maxDrawW: (g.pw - 6) * 2,
          maxDrawH: (g.ph - 12) * 2
        });
      }
    };
  }
  function p(a, M, m = {}, r = null) {
    const S = ei(a) || String(a || "").trim();
    if (!S) return !1;
    const L = s.getPal(), w = m.toneKey || "GOLD", H = s.getTone(L, w), k = Gi(M, L, H, w, {
      cqColorMode: m.cqColorMode || "cq_orig",
      customRig: r
    }), _ = fo(k.rig), R = m.scopeId ? `${String(m.scopeId).trim()}::${S}` : S, h = {
      id: R,
      name: S,
      aliases: m.aliases ? [...m.aliases] : [],
      rig: _,
      toneKey: w,
      updatedAt: Date.now()
    };
    return u && typeof u.saveSpriteToken == "function" ? (u.saveSpriteToken(R, h), !0) : (J.set(R, {
      key: R,
      name: S,
      scopeId: m.scopeId || "global",
      schema: "MVU_CHAR_TOKEN_V2",
      engineVersion: Ut,
      role: m.role || "",
      camp: m.camp || "",
      entry: h
    }), !0);
  }
  function c(a, M = "") {
    const m = String(a || "").trim();
    if (!m) return !1;
    const r = M ? `${String(M).trim()}::${m}` : "";
    return u && typeof u.removeSpriteToken == "function" ? (u.removeSpriteToken(r || m), !0) : !!(r && J.delete(r) || J.delete(m));
  }
  function i(a) {
    return u ? u.listSpriteTokens().map((m) => {
      const r = String(m.id || m.name || ""), S = r.indexOf("::"), L = S > 0 ? r.slice(0, S) : "global";
      return {
        name: String(m.name || r),
        scopeId: L,
        schema: "MVU_CHAR_TOKEN_V2",
        engineVersion: Ut,
        role: "",
        camp: ""
      };
    }).filter((m) => !a || m.scopeId === a) : Array.from(J.values()).filter((M) => !a || M.scopeId === a).map((M) => ({
      name: M.name,
      scopeId: M.scopeId,
      schema: M.schema,
      engineVersion: M.engineVersion,
      role: M.role,
      camp: M.camp
    }));
  }
  function e(a, M, m, r, S, L, w, H, k, _, R = 0.85) {
    s.fillBayer(a, 0, r - 8, M, 8, 3, _.dark), s.fillBayer(a, 0, r, M, 9, 4, _.dark), s.fillBayer(a, Math.max(0, H - 24), r - 10, 48, 20, 6, _.dark);
    const h = Math.max(3, Math.round(7 * s.clamp(R, 0.35, 1.35)));
    let E = 2, g = r;
    for (let K = 5; K < M - 2; K += 3) {
      let Y = 0, W = !1;
      const U = Math.abs(K - H), v = U < 24 ? 1 + (1 - U / 24) * 0.55 : 0.72;
      if (S === "MANIC_SPIKE") {
        const N = (K + w * 6) % 15;
        N === 0 ? (Y = -h * v, W = !0) : N === 3 ? (Y = h * 0.85 * v, W = !0) : Y = Math.sin(K * 0.65 + L * 20) * (h * 0.45);
      } else if (S === "SQUARE_DATA") {
        const N = Math.floor((K + w * 4) / 9) % 4;
        Y = (N === 0 ? -0.85 : N === 2 ? 0.7 : 0) * h * v, W = N === 0;
      } else if (S === "RESONANT_SINE") {
        const N = Math.sin(K * 0.22 - L * 7.5) * 0.65 + Math.cos(K * 0.44 + L * 11) * 0.35;
        Y = N * h * v, W = Math.abs(N) > 0.72;
      } else if (S === "GLITCH_NOISE") {
        const N = (K * 19 + w * 23) % 15 - 7;
        Y = N / 7 * h * v, W = Math.abs(N) > 5;
      } else {
        const N = (K + w * 3) % 24;
        N === 0 ? (Y = -h * v, W = !0) : N === 3 ? (Y = h * 0.68 * v, W = !0) : Y = Math.sin(K * 0.3 + L * 8) * (h * 0.24);
      }
      const P = s.clamp(Math.round(r + Y), 6, m - 6);
      s.drawPxLine(a, E, g + 1, K, P + 1, _.dark, 1), s.drawPxLine(a, E, g, K, P, W ? k.K3 : _.hi, 1), E = K, g = P;
    }
  }
  function f(a, M, m, r, S, L, w, H, k = 1) {
    if (L <= 0 || L >= 1) return;
    const _ = s.makeRng(w ^ 7805354), R = s.clamp(Number(k) || 1, 0.56, 1), h = s.clamp(
      Math.round(r),
      Math.min(18, Math.round(M * 0.2)),
      Math.max(18, M - 18)
    ), E = s.clamp(
      Math.round(S),
      Math.min(14, Math.round(m * 0.28)),
      Math.max(14, m - 14)
    ), g = 13, K = s.clamp(Math.round(Math.min(M * 0.12, m * 0.28)), 9, 17), Y = Math.hypot(M, m);
    for (let U = 0; U < g; U++) {
      const v = 0.55 + U % 4 * 0.11;
      if (L > v) continue;
      const P = U / g * Math.PI * 2 + (_() - 0.5) * 0.14, N = (U + 1) / g * Math.PI * 2 + (_() - 0.5) * 0.1, Q = K + U % 3 * 2, C = s.clamp(Math.round(h + Math.cos(P) * Q), 2, M - 2), ie = s.clamp(Math.round(E + Math.sin(P) * Q), 2, m - 2), x = s.clamp(Math.round(h + Math.cos(N) * Q), 2, M - 2), te = s.clamp(Math.round(E + Math.sin(N) * Q), 2, m - 2), ne = Math.round(h + Math.cos(P) * Y), fe = Math.round(E + Math.sin(P) * Y), oe = Math.round(h + Math.cos(N) * Y), ce = Math.round(E + Math.sin(N) * Y);
      a.save(), a.beginPath(), a.moveTo(C, ie), a.lineTo(ne, fe), a.lineTo(oe, ce), a.lineTo(x, te), a.closePath(), a.fillStyle = U % 3 === 0 ? H.K1 : H.K0, a.fill(), a.restore(), s.drawPxLine(a, C, ie, ne, fe, U % 2 === 0 ? H.K3 : H.K2, 1), s.drawPxLine(a, C, ie, x, te, H.K3, 1);
    }
    const W = s.easeOutExpo(Math.min(1, L * 1.4));
    for (let U = 0; U < 14; U++) {
      const v = U / 14 * Math.PI * 2 + 0.25, P = (8 + W * (20 + U % 4 * 9)) * R, N = s.clamp(Math.round(h + Math.cos(v) * P), 2, M - 4), Q = s.clamp(Math.round(E + Math.sin(v) * P * 0.72), 2, m - 4);
      a.fillStyle = H.K0, a.fillRect(N - 1, Q - 1, 4, 3), a.fillStyle = U % 2 === 0 ? H.K3 : H.K2, a.fillRect(N, Q, 2, 1);
    }
  }
  function o(a, M, m, r, S) {
    if (r <= 0 || r >= 1) return;
    const L = s.easeOutCubic(r), w = [-1, -0.5, 0.5, 1];
    for (let H = 0; H < w.length; H++) {
      const k = w[H] ?? 0, _ = Math.round(k * (4 + L * 14)), R = Math.round(-Math.sin(r * Math.PI) * (3 + H % 2 * 3)), h = M + _, E = m + R;
      a.fillStyle = S.K0, a.fillRect(h - 1, E - 1, 4, 4), a.fillStyle = H % 2 === 0 ? S.K3 : S.K2, a.fillRect(h, E, 2, 2);
    }
  }
  function n(a, M, m, r, S, L, w) {
    if (!(!r || r === "none")) {
      if (r === "holy_motes" || r === "arcane_ring")
        for (let H = 0; H < 4; H++) {
          const k = S * 2.2 + H / 4 * Math.PI * 2, _ = Math.round(M + Math.cos(k) * 18), R = Math.round(m + Math.sin(k) * 12);
          s.drawSolidDiamond(a, _, R, H % 2 === 0 ? 2 : 1, L, L.K3, w.hi, w.mid);
        }
      else if (r === "dark_sparks")
        for (let H = 0; H < 4; H++) {
          const k = Math.round(M - 14 + (H * 9 + Math.round(Math.sin(S * 4 + H) * 3)) % 28), _ = Math.round(m + 14 - (S * 18 + H * 9) % 30);
          a.fillStyle = L.K0, a.fillRect(k - 1, _ - 1, 4, 4), a.fillStyle = H % 2 === 0 ? w.mid : L.K2, a.fillRect(k, _, 2, 2);
        }
      else if (r === "dust_gust")
        for (let H = 0; H < 3; H++) {
          const k = Math.round(M - 16 + (S * 24 + H * 11) % 32), _ = Math.round(m + 14 - H % 2 * 3);
          a.fillStyle = L.K0, a.fillRect(k - 1, _ - 1, 4, 3), a.fillStyle = L.K2, a.fillRect(k, _, 2, 1);
        }
    }
  }
  function V(a, M, m, r) {
    return A.normalizeCharacterScene({
      parsed: M,
      scene: m,
      floorCtx: r,
      statData: (r == null ? void 0 : r.statData) || (r == null ? void 0 : r.rawStat) || (m == null ? void 0 : m.statData) || null,
      prevStat: (r == null ? void 0 : r.prevStat) || (r == null ? void 0 : r.prevStatData) || (m == null ? void 0 : m.prevStat) || null,
      prevParsed: (m == null ? void 0 : m.prevParsed) || (r == null ? void 0 : r.prevParsed) || null,
      controlOverrides: (m == null ? void 0 : m.controlOverrides) || {}
    });
  }
  function D(a) {
    var M;
    return ((M = a == null ? void 0 : a.timeline) == null ? void 0 : M.durationMs) || 1650;
  }
  function d(a, M) {
    var r, S;
    const m = ((S = (r = a == null ? void 0 : a.delta) == null ? void 0 : r.characterDiff) == null ? void 0 : S.mode) === "change";
    return Math.min(M - 80, m ? 1020 : 840);
  }
  function O(a) {
    var r;
    const M = [], m = ((r = a == null ? void 0 : a.timeline) == null ? void 0 : r.events) || [];
    for (let S = 0; S < m.length; S++) {
      const L = m[S];
      L != null && L.hitStopMs && L.hitStopMs > 0 && M.push({ id: `ch_stop_${S}`, atMs: L.startMs, stopMs: L.hitStopMs, invMs: 0 });
    }
    return M;
  }
  function b(a, M, m, r, S, L, w) {
    const { w: H, h: k } = m, _ = l.getEffectivePalette((w == null ? void 0 : w.pal) || s.getPal()), R = L.roster.character, h = L.delta.characterDiff, E = L.context, g = L.control, K = h.mode === "change", Y = M.width, W = M.height, U = M.getContext("2d", { alpha: !1 });
    if (!U)
      return {
        simMs: r,
        durMs: S,
        phase: K ? "changed" : "debut",
        activeToneKey: R.toneKey,
        dna: R.spriteDna,
        outlineMode: g.outlineMode
      };
    U.imageSmoothingEnabled = !1;
    const v = (w == null ? void 0 : w.metrics) || s.computeStageMetrics(H, k, Y, W), P = v.safeBox, N = r * 1e-3, Q = Math.floor(r / 90), C = 420, ie = K && r < C && !!h.prevSpriteDna, x = ie && h.prevSpriteDna ? h.prevSpriteDna : R.spriteDna, te = ie && h.prevToneKey || R.toneKey, ne = s.getTone(_, te), fe = s.getBakedBg(
      Y,
      W,
      E.biome,
      E.atmo,
      E.indoor,
      E.seed,
      _,
      (w == null ? void 0 : w.paletteId) || s.prefs.paletteId
    );
    fe ? U.drawImage(fe, 0, 0) : (U.fillStyle = _.K0, U.fillRect(0, 0, Y, W));
    const oe = Math.round(W * 0.44), ce = Math.max(
      P.x0 + 14,
      Math.round(Y * (v.isCompact ? 0.21 : 0.23))
    ), Se = Math.min(W - 5, P.y1);
    e(
      U,
      Y,
      W,
      oe,
      R.waveform,
      N,
      Q,
      ce,
      _,
      ne,
      K && r >= 380 && r <= 760 ? 1.25 : 0.88
    );
    let Ee = 0, de = 0, Re = ce, he = Se, Me = 0, _e = 0, ee = null, ae = !1;
    if (K)
      if (r >= 320 && r < C) {
        Ee = Q % 2 === 0 ? -1 : 1;
        const Ke = (r - 320) / (C - 320);
        for (let Fe = 0; Fe < 4; Fe++) {
          const st = Fe / 4 * Math.PI * 2 + Ke * 2.2, St = Math.round(18 * v.scale * (1 - Ke));
          s.drawSolidDiamond(
            U,
            ce + Math.cos(st) * St,
            Se - 16 + Math.sin(st) * St * 0.7,
            2,
            _,
            _.K3,
            ne.hi,
            ne.mid
          );
        }
      } else if (r >= C && r <= 780) {
        const Ke = (r - C) / 360;
        ae = r < C + 55, ee = ne.hi, Me = h.primaryKind === "status_shift" && !h.isRecovery ? 0 : Math.sin(Math.min(1, Ke) * Math.PI), s.drawShockRing(
          U,
          ce,
          Se - 15,
          Math.round(20 * v.scale),
          Math.round(9 * v.scale),
          Ke,
          _,
          ne
        ), (h.primaryKind === "camp_flip" || h.primaryKind === "role_evolve") && (Ee = Math.round(Math.sin(r * 0.6) * 2.2 * v.scale * (1 - Ke)));
      } else r > 780 && (h.primaryKind === "role_evolve" || h.primaryKind === "camp_flip") && (ee = ne.mid);
    else {
      const Ke = s.clamp(r / 280, 0, 1), Fe = s.easeOutCubic(Ke), st = Math.min(
        Math.round(22 * v.scale),
        Math.max(5, ce - P.x0 - 4)
      ), St = Math.round(10 * v.scale);
      if (Re = s.clamp(
        Math.round(ce - (1 - Fe) * st),
        P.x0 + 6,
        P.x1 - 6
      ), he = Math.max(
        P.y0 + 12,
        Math.round(Se - Math.sin(Ke * Math.PI) * St)
      ), r >= 260 && r <= 370 ? (_e = Math.sin((r - 260) / 110 * Math.PI), o(U, ce, Se, (r - 260) / 260, _)) : r > 370 && r < 540 && o(U, ce, Se, (r - 260) / 280, _), r >= 340 && r <= 760) {
        const et = (r - 340) / 420;
        Me = Math.sin(Math.min(1, et) * Math.PI), (R.stageVariant === "boss_rift" || R.metrics.threat >= 78) && (ee = ne.hi);
      }
      if (r >= 340 && r <= 490 && R.stageVariant === "boss_rift") {
        const et = 1 - (r - 340) / 150;
        Ee = Math.round(Math.sin(r * 0.55) * 2.2 * v.scale * et), de = Math.round(1.2 * v.scale * et);
      }
    }
    const re = {
      tSec: N,
      scanStep: Math.floor(r / 110),
      blinking: r % 3200 > 3060,
      strikeKick: Me,
      landSquash: _e,
      animPreset: g.animPreset || "theater"
    };
    U.fillStyle = _.K0, U.fillRect(Math.max(1, Re - 12), Se - 1, 24, 3), U.fillStyle = _.K1, U.fillRect(Math.max(2, Re - 9), Se, 18, 1), n(U, Re, he - 16, x.auraSlot, N, _, ne);
    const se = Y * 2, ge = W * 2, me = Math.floor((H - se) / 2), ye = Math.floor((k - ge) / 2), we = {
      x0: me + 2,
      y0: ye + 2,
      x1: me + se - 2,
      y1: ye + ge - 2
    }, De = {
      cqColorMode: g.cqColorMode,
      outlineMode: g.outlineMode,
      outlineRatio: g.outlineRatio,
      customRig: ie ? null : g.customRig,
      rimHex: ee,
      hitFlash: ae,
      perfTier: g.perfTier,
      integerSnap: !0,
      safeRect: we
    };
    let Te = null;
    g.plaquePreview && (Te = $(
      a,
      U,
      me,
      ye,
      x,
      Re,
      Se,
      _,
      ne,
      te,
      re,
      {
        ...De,
        maxW: Math.min(42, Math.round(Y * 0.28)),
        maxH: Math.min(46, W - 6),
        active: !ie,
        hpPct: R.metrics.isCivilian ? 1 : s.clamp(R.metrics.hp / Math.max(20, R.metrics.hp), 0.15, 1)
      }
    ));
    const Pe = Math.max(
      ce + (v.isCompact ? 18 : 22),
      Math.round(Y * (v.isCompact ? 0.42 : 0.45))
    ), Oe = Math.max(52, Y - Pe - 4), Be = 4, Ie = Math.max(36, W - 8), $e = s.easeOutCubic(s.clamp((r - 100) / 240, 0, 1)), Ve = Math.min(18, Math.round(Oe * 0.24)), Ge = Math.round(Pe + (1 - $e) * Ve), Ne = Ie < 44 ? 8 : 10, at = Ie < 44 ? 7 : 8, wt = Be + Ie - at - 2, kt = Math.min(
      wt - 6,
      Be + Ne + Math.max(10, Math.round((wt - (Be + Ne)) * 0.56))
    ), ze = Oe >= 82 && Ie >= 46;
    s.drawBeveledCard(U, Ge, Be, Oe, Ie, _, ne, {
      active: K && r >= C || R.stageVariant === "boss_rift",
      hatch: !0
    }), U.fillStyle = ne.mid, U.fillRect(Ge + 2, Be + 2, Oe - 4, Ne), U.fillStyle = ne.hi, U.fillRect(Ge + 2, Be + 2 + Ne, Oe - 4, 1), ze && s.drawMatrix16(
      U,
      R.spriteDna.iconKey,
      Ge + Oe - 18,
      Be + Ne + 4,
      _,
      ne,
      1
    );
    const ut = Math.max(24, Oe - (ze ? 24 : 10)), Ot = R.metrics.isCivilian ? 0.35 : s.clamp(R.metrics.threat / 100, 0.2, 1);
    s.drawSegmentedBar(U, Ge + 4, kt, ut, 5, Ot * $e, _, {
      segs: v.isCompact ? 6 : 8,
      hiCol: ne.hi,
      midCol: ne.mid
    }), U.fillStyle = _.K0, U.fillRect(Ge + 3, wt, Oe - 6, at), U.fillStyle = ne.dark, U.fillRect(Ge + 3, wt, Oe - 6, 1);
    const yt = (L.timeline.events || []).find((Ke) => typeof Ke.sealAtMs == "number");
    if (yt && typeof yt.sealAtMs == "number" && r >= yt.sealAtMs) {
      const Ke = s.clamp(Ge + Oe - 18, Ge + 16, Y - 14), Fe = Math.min(wt - 6, Be + Ne + 10);
      s.drawPixelSeal(
        U,
        R.sealText,
        Ke,
        Fe,
        s.clamp((r - yt.sealAtMs) / 220, 0, 1),
        _,
        ne
      );
    }
    s.drawWeather(U, Y, W, E.weather, N, E.seed, _, g.perfTier), a.save(), a.fillStyle = _.K0, a.fillRect(0, 0, H, k), a.translate(Ee * 2, de * 2), a.imageSmoothingEnabled = !1, a.drawImage(M, 0, 0, Y, W, me, ye, se, ge);
    let Mt = null;
    if (Te)
      Mt = Te.paintSpriteOnMain();
    else {
      const Ke = Math.max(36, Math.round((Pe - 4) * 2));
      Mt = q(
        a,
        x,
        me + Re * 2,
        ye + he * 2,
        _,
        ne,
        te,
        re,
        {
          ...De,
          maxDrawH: Math.round(k * 0.76),
          maxDrawW: Math.min(Math.round(H * 0.36), Ke)
        }
      );
    }
    const Qe = (L.timeline.events || []).find((Ke) => Ke.frameBreak);
    if (Qe && g.enableFrameBreak && r >= Qe.startMs && r <= Qe.startMs + 340 && (F || (F = s.createOffscreen(Y, W)), F)) {
      (F.width !== Y || F.height !== W) && (F.width = Y, F.height = W);
      const Ke = F.getContext("2d");
      Ke && (Ke.clearRect(0, 0, Y, W), Ke.imageSmoothingEnabled = !1, f(
        Ke,
        Y,
        W,
        ce,
        Se - 14,
        (r - Qe.startMs) / 340,
        E.seed,
        _,
        v.scale
      ), a.drawImage(F, 0, 0, Y, W, me, ye, se, ge));
    }
    a.restore(), a.save(), a.translate(Ee, de);
    const Ye = Math.max(76, Math.floor(H * (v.isCompact ? 0.44 : 0.52)));
    if (s.drawCornerBadge(
      a,
      g.plaquePreview ? "TOKEN // CQ2.1" : R.badgeText,
      _,
      ne,
      Ye
    ), $e > 0.35) {
      const Ke = me + (Ge + 4) * 2, Fe = Math.max(44, (Oe - 8) * 2), st = R.coreName || R.target, St = ie && h.prevRole || R.role, et = ye + (Be + 2 + Ne * 0.5) * 2, _t = ye + (Be + Ne + Math.max(6, Math.round((kt - (Be + Ne)) * 0.52))) * 2;
      a.fillStyle = _.K0, a.font = (v.isCompact ? "900 10.5px" : "900 12px") + ' "JetBrains Mono","PingFang SC",monospace', a.textAlign = "left", a.textBaseline = "middle", a.fillText(st.slice(0, 8), Ke, et, Math.max(44, Fe * 0.56)), a.font = `${v.isCompact ? "800 8px" : "800 9px"} "JetBrains Mono","PingFang SC",monospace`, a.textAlign = "right", a.fillText(St.slice(0, 8), Ke + Fe, et + 0.5, Math.max(36, Fe * 0.42));
      const Kt = R.metrics.statPills.length > 0 ? `[${ie ? h.prevCamp : R.camp}] ${R.metrics.statPills.join(" · ")}` : `[${ie ? h.prevCamp : R.camp}] ${R.traits.personality || R.panel || "档案记录"}`;
      s.drawComicText(
        a,
        Kt,
        Ke,
        _t,
        _.K3,
        _.K0,
        "left",
        `${v.isCompact ? "800 8px" : "800 9px"} "JetBrains Mono","PingFang SC",monospace`,
        1.8,
        Math.max(36, Fe - (ze ? 32 : 8))
      );
      let mt = "";
      if (K && r >= C && h.changes.length > 0) {
        const le = h.changes[0];
        le && (mt = `${le.field}: ${le.prev} → ${le.cur}`);
      } else R.traits.quote ? mt = `“${R.traits.quote}”` : mt = (R.keywords || []).slice(0, 3).join(" · ") || E.loc;
      s.drawComicText(
        a,
        mt,
        Ke + 1,
        ye + (wt + at * 0.5) * 2,
        ne.hi,
        _.K0,
        "left",
        `${v.isCompact ? "800 8px" : "800 8.5px"} "JetBrains Mono","PingFang SC",monospace`,
        1.6,
        Math.max(36, Fe - 4)
      );
    }
    return a.restore(), {
      simMs: r,
      durMs: S,
      phase: ie ? "prev_hold" : K ? "changed" : "debut",
      activeToneKey: te,
      dna: x,
      outlineMode: (Mt == null ? void 0 : Mt.outlineMode) || g.outlineMode
    };
  }
  return {
    RENDERER_VER: co,
    get ENGINE_VER() {
      return Ut;
    },
    normalizeData: V,
    getDurationMs: D,
    getPreviewMs: d,
    getTriggers: O,
    renderFrame: b,
    drawRigOnMainCtx: q,
    renderBattlePlaque: $,
    registerToSpriteBank: p,
    removeFromSpriteBank: c,
    listSpriteBank: i,
    releaseSpriteCache: t,
    clearCache: t,
    setProjectionAdapter: (a) => {
      var M;
      (M = A.setProjectionAdapter) == null || M.call(A, a);
    }
  };
}
const ho = "1.0.0-noncombat-atomic";
function uo(s, l = null) {
  const u = je(s) ? s : {}, y = Array.isArray(u.rawLines) ? u.rawLines : [], A = !!u.isSettlement, T = y.length > 0 && /^类型[:：]\s*结算/.test(String(y[0] ?? "").trim());
  if (!A && !T) return null;
  const X = [];
  let G = String(u.topic ?? "").trim();
  for (const I of y)
    for (const Z of String(I ?? "").split(/[|｜]/).map((t) => t.trim()).filter(Boolean)) {
      const t = Z.search(/[:：]/);
      if (t <= 0) continue;
      const q = Z.slice(0, t).trim(), z = Z.slice(t + 1).trim();
      if (q !== "类型") {
        if (q === "项目" && !G) {
          G = z;
          continue;
        }
        X.push({ k: q, v: z });
      }
    }
  const B = Array.isArray(u.changes) ? u.changes.map((I) => String(I ?? "").trim()).filter(Boolean) : [], j = Array.isArray(u.rules) ? u.rules.map((I) => String(I ?? "").trim()).filter(Boolean) : [], F = String(u.settlement ?? "").trim();
  if (X.length === 0) {
    for (const I of B) X.push({ k: "变动", v: I });
    for (const I of j) X.push({ k: "规则", v: I });
    u.effect && X.push({ k: "效果", v: String(u.effect).trim() }), F && X.push({ k: "结算", v: F });
  }
  const J = !!(l != null && l.__mvu_turn_delta);
  return {
    isSettlement: !0,
    topic: G || "事件结算",
    rows: X,
    rawLines: y,
    changes: B,
    rules: j,
    settlement: F,
    hasTurnDelta: J
  };
}
function mo(s, l = null) {
  const u = l == null ? void 0 : l.__mvu_turn_delta, y = je(s) && (s.mode !== void 0 || s.expDelta !== void 0 || s.goldDelta !== void 0 || s.levelUp !== void 0 || s.itemsGained !== void 0) ? s : je(u) ? u : {}, A = y.levelUp, T = je(A) ? {
    fromLvl: ue(A.fromLvl, 1),
    toLvl: ue(A.toLvl, 2),
    pb: ue(A.pb, 2),
    hpGain: ue(A.hpGain, 0),
    mpGain: ue(A.mpGain, 0),
    grantedItems: Array.isArray(A.grantedItems) ? A.grantedItems : []
  } : null, X = y.mode === "lvup" || T ? "lvup" : "loot", G = Array.isArray(y.itemsGained) ? y.itemsGained.map((j) => ({
    name: String(je(j) ? j.name ?? "" : j ?? "").trim(),
    delta: ue(je(j) ? j.delta : 1, 1)
  })).filter((j) => j.name) : [], B = Array.isArray(y.itemsLost) ? y.itemsLost.map((j) => ({
    name: String(je(j) ? j.name ?? "" : j ?? "").trim(),
    delta: ue(je(j) ? j.delta : -1, -1)
  })).filter((j) => j.name) : [];
  return {
    mode: X,
    title: String(y.title || (X === "lvup" ? "等级提升" : "战利品结算")).trim(),
    expDelta: ue(y.expDelta, 0),
    goldDelta: ue(y.goldDelta, 0),
    itemsGained: G,
    itemsLost: B,
    levelUp: T,
    curExp: ue(y.curExp, 0),
    curGold: ue(y.curGold, 0),
    lvl: ue(y.lvl, (T == null ? void 0 : T.toLvl) || 1)
  };
}
function Kl(s, l) {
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
function jo(s, l, u = {}) {
  const y = !!u.isBaselineLost, A = !!u.hasMainTheater, T = {
    isBaselineLost: y,
    hasMainTheater: A,
    kind: null,
    crisisDiff: null,
    restDiff: null,
    questDiff: null,
    locDiff: null
  };
  if (y || !je(s) || !je(l)) return T;
  const G = (u.projectionAdapter ?? Nt()).detectVignetteSignal(s, l, {
    isBaselineLost: y,
    hasMainTheater: A
  });
  return Kl(G, T);
}
function yo(s) {
  const l = String(s ?? "");
  return /潜行|匿踪|隐蔽|偷窃|开锁|渗透|暗杀|窃听/.test(l) ? { cat: "stealth", pose: "walk", toneKey: "VIOLET", badge: "STEALTH" } : /交涉|说服|威吓|欺骗|魅惑|谈判|议价|演讲|安抚/.test(l) ? { cat: "social", pose: "cast", toneKey: "GOLD", badge: "SOCIAL" } : /奥术|魔法|仪式|祈祷|解析|符文|感知|灵视|通灵/.test(l) ? { cat: "arcane", pose: "cast", toneKey: "CYAN", badge: "ARCANA" } : /锻造|炼金|修理|拆弹|医疗|包扎|骇入|破解|工程/.test(l) ? { cat: "craft", pose: "cast", toneKey: "GREEN", badge: "CRAFT" } : /察觉|侦查|搜索|追踪|调查|观察|鉴定|聆听/.test(l) ? { cat: "observe", pose: "idle", toneKey: "CYAN", badge: "INVESTIGATE" } : { cat: "athletic", pose: "walk", toneKey: "GOLD", badge: "CHECK" };
}
function Ki(s, l, u, y, A, T, X) {
  const G = A.isObj(y == null ? void 0 : y.statData) ? y.statData : A.isObj(y == null ? void 0 : y.rawStat) ? y.rawStat : A.isObj(u == null ? void 0 : u.statData) ? u.statData : {}, B = (u == null ? void 0 : u.projectionAdapter) ?? (y == null ? void 0 : y.projectionAdapter) ?? X, F = (B ?? Nt()).projectEnvironment(G), J = String(F.location || (y == null ? void 0 : y.loc) || (u == null ? void 0 : u.loc) || "").trim(), I = String(F.locationSummary || (y == null ? void 0 : y.locSummary) || "").trim(), Z = String(F.time || (y == null ? void 0 : y.time) || "").trim(), t = gi(J, I, Z, u || {}), q = F != null && F.biome && F.biome !== "auto" ? F.biome : t.biome === "auto" ? "town" : t.biome, z = t.atmo === "auto" ? "day" : t.atmo, $ = String(
    (u == null ? void 0 : u.weather) || (y == null ? void 0 : y.weather) || (F == null ? void 0 : F.weather) || t.weather
  ).trim(), p = !$ || $ === "auto" ? "dust" : $, c = (u == null ? void 0 : u.seed) !== void 0 && Number.isFinite(Number(u.seed)) ? Number(u.seed) >>> 0 : A.hash32(`${s}|${J}|${String((l == null ? void 0 : l.topic) || (l == null ? void 0 : l.title) || "")}`), i = T.composeEnvelope().hasFantasy ? "arcane" : "grounded", e = an((u == null ? void 0 : u.worldDomain) || i);
  return {
    floorId: (y == null ? void 0 : y.floorId) !== void 0 && Number.isFinite(Number(y.floorId)) ? Number(y.floorId) : -1,
    kind: s,
    seed: c,
    geneSeed: (u == null ? void 0 : u.geneSeed) !== void 0 && Number.isFinite(Number(u.geneSeed)) ? Number(u.geneSeed) >>> 0 : c,
    worldDomain: e,
    loc: J || (B ? "Unknown Area" : "未知区域"),
    locSummary: I,
    time: Z,
    weather: p,
    biome: q,
    indoor: !!t.indoor,
    atmo: z,
    round: { num: 1, tag: "R01" },
    initiativeSide: "neutral"
  };
}
function Ei(s, l, u, y) {
  const A = y ?? Nt(), T = y ? "Hero" : "主角", X = A.projectActors(s), G = X.find((I) => I.isHero) ?? X.find((I) => I.side === "ally") ?? X[0] ?? null, B = String((G == null ? void 0 : G.name) || (l == null ? void 0 : l.heroName) || T).trim() || T, j = String((G == null ? void 0 : G.roleTitle) || (l == null ? void 0 : l.heroRole) || "").trim(), F = String((G == null ? void 0 : G.weaponText) || "").trim(), J = Ct(`${B} ${j} ${F}`, !1);
  return {
    id: (G == null ? void 0 : G.id) || "hero",
    name: B,
    side: "ally",
    isHero: !0,
    archetype: J,
    roleText: j,
    weaponText: F,
    seed: u.hash32(`hero|${B}`)
  };
}
function Mo(s, l = {}, u = {}, y = {}, A, T, X) {
  var t;
  const G = (u == null ? void 0 : u.projectionAdapter) ?? (y == null ? void 0 : y.projectionAdapter) ?? X, B = Ki(
    "check",
    l,
    u,
    y,
    A,
    T,
    G
  ), j = A.isObj(y == null ? void 0 : y.statData) ? y.statData : A.isObj(y == null ? void 0 : y.rawStat) ? y.rawStat : A.isObj(u == null ? void 0 : u.statData) ? u.statData : {}, F = Ei(j, u, A, G), I = (Array.isArray(l.checks) && l.checks.length > 0 ? l.checks : [
    {
      topic: l.topic || ((t = u.meta) == null ? void 0 : t.topic) || "行动检定",
      formula: l.formula || "",
      result: l.result || "",
      effect: l.effect || "",
      ...typeof l.catBadge == "string" ? { catBadge: l.catBadge } : {}
    }
  ]).slice(0, 6).map((q, z) => {
    const $ = je(q) ? q : {}, p = String($.topic || l.topic || "行动检定").trim(), c = String($.formula || "").trim(), i = String($.result || "").trim(), e = String($.effect || "").trim(), f = Qt(c, i), o = typeof $.catBadge == "string" ? $.catBadge.trim() : "", n = yo(`${p} ${e}`), V = f.outcome === "crit" || f.outcome === "hit" || f.outcome === "auto", D = f.outcome === "crit" ? "GOLD" : f.outcome === "fumble" ? "RED" : V ? "GREEN" : "RED", d = f.outcome === "crit" ? "CRIT // PASS" : f.outcome === "fumble" ? "FUMBLE // FAIL" : V ? "CHECK // PASS" : "CHECK // FAIL", O = f.outcome === "crit" || V ? "victory" : "hurt";
    return {
      bIdx: z,
      topic: p,
      formula: c,
      result: i,
      effect: e,
      roll: f,
      category: n.cat,
      catBadge: o || n.badge,
      actPose: n.pose,
      endPose: O,
      isPass: V,
      toneKey: D,
      stamp: d
    };
  }), Z = 1550;
  return {
    context: B,
    roster: { allies: [F], foes: [], character: null },
    timeline: { events: I, beatMs: Z, durationMs: Math.max(1650, I.length * Z + 250) },
    delta: { isSettlement: !1, hasTurnDelta: !1 },
    control: { isStudio: !!(y != null && y.isStudio) }
  };
}
function So(s, l = {}, u = {}, y = {}, A, T, X) {
  var d, O, b, a, M;
  const G = (u == null ? void 0 : u.projectionAdapter) ?? (y == null ? void 0 : y.projectionAdapter) ?? X, B = A.isObj(y == null ? void 0 : y.statData) ? y.statData : A.isObj(y == null ? void 0 : y.rawStat) ? y.rawStat : A.isObj(u == null ? void 0 : u.statData) ? u.statData : {}, j = A.isObj(y == null ? void 0 : y.prevStat) ? y.prevStat : A.isObj(y == null ? void 0 : y.prevStatData) ? y.prevStatData : A.isObj(u == null ? void 0 : u.prevStat) ? u.prevStat : null, F = Ei(B, u, A, G), J = y.floorVars ?? null, I = uo(l, J), Z = G != null && G.projectProgressionDelta ? G.projectProgressionDelta(B, j) : null, t = l.mode !== void 0 || l.expDelta !== void 0 || l.goldDelta !== void 0 || l.levelUp !== void 0 || l.itemsGained !== void 0, q = !!(Z && !t), z = !!(l.isSettlement || (d = u.meta) != null && d.isSettlement || I != null && I.isSettlement || Array.isArray(l.changes) && l.changes.length > 0 && !l.expDelta && !l.goldDelta && !l.levelUp && !q), $ = !!(J != null && J.__mvu_turn_delta || I != null && I.hasTurnDelta || q), p = q && Z ? {
    mode: Z.mode === "level_up" ? "lvup" : "loot",
    title: Z.title || (Z.mode === "level_up" ? "LEVEL UP" : "UPDATE"),
    expDelta: ue(Z.expDelta, 0),
    goldDelta: ue(Z.currencyDelta, 0),
    itemsGained: Z.itemsGained.map((m) => ({ name: m.name, delta: m.delta })),
    itemsLost: Z.itemsLost.map((m) => ({ name: m.name, delta: m.delta })),
    levelUp: Z.levelUp ? {
      fromLvl: ue(Z.levelUp.fromLevel, 1),
      toLvl: ue(Z.levelUp.toLevel, 2),
      pb: 0,
      hpGain: ue(Z.levelUp.hpGain, 0),
      mpGain: ue(Z.levelUp.mpGain, 0),
      grantedItems: Z.levelUp.notes ? [...Z.levelUp.notes] : []
    } : null,
    curExp: ue(Z.currentExp, 0),
    curGold: ue(Z.currentCurrency, 0),
    lvl: ue(Z.level, ((O = Z.levelUp) == null ? void 0 : O.toLevel) ?? 1)
  } : mo(l, J), c = !!(s === "lvup" || p.mode === "lvup" || p.levelUp || (b = u.meta) != null && b.isLvUp), i = c ? "lvup" : z ? "settlement" : "loot", e = Ki(
    c ? "lvup" : "loot",
    l,
    u,
    y,
    A,
    T,
    G
  ), f = T.getActiveItems() || [], o = (p.itemsGained || []).map((m) => {
    const r = String(m.name || "").trim(), S = Si(r), L = f.find((w) => w != null && w.rig ? !!(w.matchRegex && rn(w.matchRegex).test(r) || w.name && r.includes(w.name) || w.label && r.includes(w.label)) : !1);
    return {
      name: dt(r) || r,
      rawName: r,
      delta: Number(m.delta || 1),
      qualityTier: S.tier,
      qualityLabel: S.label,
      iconKey: A.classifyWeaponIcon(r),
      customIconId: L ? L.id : null,
      customIconRig: L ? L.rig : null
    };
  }), n = (p.itemsLost || []).map((m) => ({
    name: dt(m.name) || m.name,
    delta: Number(m.delta || -1)
  })), V = [];
  if (z) {
    if (Array.isArray(l.changes))
      for (const m of l.changes) V.push({ k: "CHANGE", v: String(m) });
    if (Array.isArray(l.rules))
      for (const m of l.rules) V.push({ k: "RULE", v: String(m) });
    if (l.settlement && V.push({ k: "SETTLE", v: String(l.settlement) }), V.length === 0 && Array.isArray(I == null ? void 0 : I.rows))
      for (const m of I.rows)
        V.push({ k: String(m.k || "INFO"), v: String(m.v || "") });
  }
  const D = p.levelUp ? {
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
    roster: { allies: [F], foes: [], character: null },
    timeline: { events: [], durationMs: c ? 2200 : z ? 1500 : 1850 },
    delta: {
      mode: i,
      isSettlement: z,
      hasTurnDelta: $,
      topic: String(
        l.topic || ((a = u.meta) == null ? void 0 : a.topic) || p.title || (c ? "LEVEL UP" : z ? "SETTLEMENT" : "LOOT")
      ).trim(),
      rows: V.slice(0, 4),
      expDelta: ue(p.expDelta, 0),
      goldDelta: ue(p.goldDelta, 0),
      itemsGained: o.slice(0, 6),
      itemsLost: n.slice(0, 4),
      levelUp: D,
      ...q && ((M = Z == null ? void 0 : Z.metricDeltas) != null && M.length) ? { headlineMetrics: Z.metricDeltas } : {}
    },
    control: { isStudio: !!(y != null && y.isStudio) }
  };
}
function go(s) {
  return s === "crisis" || s === "rest" || s === "quest" || s === "location";
}
function Ro(s, l = {}, u = {}, y = {}, A, T, X) {
  const G = (u == null ? void 0 : u.projectionAdapter) ?? (y == null ? void 0 : y.projectionAdapter) ?? X, B = A.isObj(y == null ? void 0 : y.statData) ? y.statData : A.isObj(y == null ? void 0 : y.rawStat) ? y.rawStat : A.isObj(u == null ? void 0 : u.statData) ? u.statData : {}, j = A.isObj(y == null ? void 0 : y.prevStat) ? y.prevStat : A.isObj(y == null ? void 0 : y.prevStatData) ? y.prevStatData : A.isObj(u == null ? void 0 : u.prevStat) ? u.prevStat : null, F = Ei(B, u, A, G);
  let J = String(l.vignetteType || u.vignetteType || "").trim(), I = je(l.vignetteData) ? l.vignetteData : je(u.vignetteData) ? u.vignetteData : null, Z = null;
  if (!J && B && j && !(y != null && y.isBaselineLost) && (Z = (G ?? Nt()).detectVignetteSignal(B, j, {
    isBaselineLost: !!(y != null && y.isBaselineLost),
    hasMainTheater: !!(y != null && y.hasMainTheater)
  }), Z)) {
    J = Z.kind;
    const n = Kl(Z, {
      isBaselineLost: !1,
      hasMainTheater: !!(y != null && y.hasMainTheater),
      kind: null,
      crisisDiff: null,
      restDiff: null,
      questDiff: null,
      locDiff: null
    }), V = n.crisisDiff || n.restDiff || n.questDiff || n.locDiff || null;
    I = V ? { ...V } : null;
  }
  const t = go(J) ? J : "location", q = Ki(
    "vignette",
    l,
    u,
    y,
    A,
    T,
    G
  ), z = [F];
  t === "rest" && Array.isArray(I == null ? void 0 : I.allies) && I.allies.slice(0, 2).forEach((o, n) => {
    const V = String(o || "").trim();
    V && V !== F.name && z.push({
      id: `ally_${n}`,
      name: V,
      side: "ally",
      isHero: !1,
      archetype: Ct(V, !1),
      seed: A.hash32(`ally|${V}`)
    });
  });
  const $ = ue(I == null ? void 0 : I.hpUp, 0), p = ue(I == null ? void 0 : I.mpUp, 0), c = {
    crisis: String((Z == null ? void 0 : Z.title) || (I == null ? void 0 : I.base) || l.title || "BASELINE ALERT"),
    rest: String((Z == null ? void 0 : Z.title) || l.title || "CAMP // REST"),
    quest: String((Z == null ? void 0 : Z.title) || (I == null ? void 0 : I.title) || l.title || "QUEST UPDATE"),
    location: String(
      ((Z == null ? void 0 : Z.kind) === "location" ? Z.currentLocation : "") || (I == null ? void 0 : I.curLoc) || q.loc || "NEW AREA"
    )
  }, i = {
    crisis: String(
      (Z == null ? void 0 : Z.kind) === "crisis" && Z.subtitle ? Z.subtitle : `${ue(I == null ? void 0 : I.cur, 2)} / ${ue(I == null ? void 0 : I.max, 10)}`
    ),
    rest: (Z == null ? void 0 : Z.kind) === "rest" && Z.subtitle || [
      $ > 0 ? `HP+${$}` : "",
      p > 0 ? `MP+${p}` : "",
      I != null && I.clearedDebuff ? "CLEANSED" : ""
    ].filter(Boolean).join(" · ") || "RECOVERED",
    quest: String(
      ((Z == null ? void 0 : Z.kind) === "quest" ? Z.subtitle : "") || (I == null ? void 0 : I.sub) || (I == null ? void 0 : I.stamp) || "MILESTONE"
    ),
    location: String(
      ((Z == null ? void 0 : Z.kind) === "location" ? Z.locationSummary || Z.subtitle : "") || (I == null ? void 0 : I.locSummary) || q.locSummary || (I != null && I.prevLoc ? `FROM ${String(I.prevLoc)}` : "")
    )
  }, e = ue(I == null ? void 0 : I.cur, 2), f = Math.max(1, ue(I == null ? void 0 : I.max, 10));
  return {
    context: q,
    roster: { allies: z, foes: [], character: null },
    timeline: { events: [], durationMs: 1650 },
    delta: {
      vignetteType: t,
      title: c[t],
      subtitle: i[t],
      stamp: String(
        (Z == null ? void 0 : Z.stamp) || (I == null ? void 0 : I.stamp) || (t === "crisis" ? "WARNING" : t === "quest" ? "RECORDED" : t === "rest" ? "RESTED" : "ARRIVED")
      ),
      curVal: e,
      maxVal: f,
      pct: A.clamp(Math.round(e / f * 100), 0, 100),
      prevVal: ue(I == null ? void 0 : I.prev, 0),
      hpUp: $,
      mpUp: p,
      prevLoc: String((I == null ? void 0 : I.prevLoc) || "")
    },
    control: { isStudio: !!(y != null && y.isStudio) }
  };
}
function li(s, l, u) {
  let y = u;
  return {
    PARSER_VER: ho,
    normalizeCheckScene: (A, T, X, G) => Mo(A, T, X, G, s, l, y),
    normalizeLootScene: (A, T, X, G) => So(A, T, X, G, s, l, y),
    normalizeVignetteScene: (A, T, X, G) => Ro(A, T, X, G, s, l, y),
    setProjectionAdapter: (A) => {
      y = A;
    }
  };
}
const bo = "1.0.0-check-atomic", po = {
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
}, wo = {
  name: "Hero",
  archetype: "human",
  seed: 1
};
function _o(s, l, u, y, A) {
  const T = li(s, l, A), X = y ? null : ii(s, l, u), G = y || ti(s, l, u, X);
  function B(t, q, z, $) {
    return T.normalizeCheckScene(t, q, z, $);
  }
  function j(t) {
    var q;
    return ((q = t == null ? void 0 : t.timeline) == null ? void 0 : q.durationMs) || 1650;
  }
  function F(t, q) {
    return Math.round((q || j(t)) * 0.72);
  }
  function J(t) {
    var $, p;
    const q = (($ = t == null ? void 0 : t.timeline) == null ? void 0 : $.events) || [], z = ((p = t == null ? void 0 : t.timeline) == null ? void 0 : p.beatMs) || 1550;
    return q.map((c, i) => {
      var e, f, o;
      return {
        id: `chk_${i}`,
        atMs: Math.round(i * z + z * 0.56),
        stopMs: ((e = c.roll) == null ? void 0 : e.outcome) === "crit" ? 56 : ((f = c.roll) == null ? void 0 : f.outcome) === "fumble" ? 48 : 28,
        invMs: 0,
        type: c.isPass ? "check_pass" : "check_fail",
        outcome: ((o = c.roll) == null ? void 0 : o.outcome) || "hit"
      };
    });
  }
  function I(t, q, z, $, p, c, i) {
    const e = l.getEffectivePalette((i == null ? void 0 : i.pal) || s.getPal()), f = (i == null ? void 0 : i.paletteId) || s.prefs.paletteId || "octopath_hd2d", o = (i == null ? void 0 : i.perfTier) || s.prefs.perfTier || "high", n = q.width || 160, V = q.height || 48, D = q.getContext("2d"), d = c.context, O = c.timeline.events || [], b = c.timeline.beatMs || 1550, a = c.roster.allies[0] || wo, M = (i == null ? void 0 : i.metrics) || s.computeStageMetrics(z.w, z.h, n, V), m = M.safeBox, r = O.length > 0 ? s.clamp(Math.floor($ / b), 0, O.length - 1) : 0, S = O[r] || po, L = $ - r * b, w = s.clamp(L / b, 0, 1), H = w >= 0.55;
    if (!D)
      return { active: $ < (p || j(c)), beatIdx: r, landed: H };
    const k = $ / 1e3, _ = s.getTone(e, H ? S.toneKey : "GOLD"), R = s.getTone(e, "CYAN"), h = 14, E = 4, g = Math.max(E + 20, V - h - 2), K = g - E;
    D.clearRect(0, 0, n, V);
    const Y = s.getBakedBg(
      n,
      V,
      d.biome || "town",
      d.atmo || "day",
      d.indoor || !1,
      d.seed || 1,
      e,
      f
    );
    Y ? D.drawImage(Y, 0, 0) : (D.fillStyle = e.K0, D.fillRect(0, 0, n, V)), s.drawWeather(D, n, V, d.weather || "dust", k, d.seed || 1, e, o), s.fillBayer(D, 0, 0, n, V, 4, e.K0);
    const W = Math.max(m.x0 + 10, Math.round(n * 0.16)), U = g;
    D.fillStyle = e.K0, D.fillRect(Math.max(2, W - 10), U - 1, 20, 2);
    const v = K < 36 ? 8 : 10, P = Math.max(W + 22, Math.round(n * 0.44)), N = Math.round(E + K * (S.roll.advantageDelta ? 0.58 : 0.52)), Q = S.roll, C = Q.dieSides || 20, ie = H ? Q.naturalRoll !== null && Q.naturalRoll !== void 0 ? Q.naturalRoll : Q.total ?? 10 : (Math.floor($ / 48) * 7 + r * 3) % C + 1, x = H && w < 0.68 ? Math.round(Math.sin((w - 0.55) * 90) * 2) : 0;
    if (H && w < 0.8 && s.drawShockRing(
      D,
      P,
      N,
      Math.round(24 * M.scale),
      Math.round(14 * M.scale),
      s.clamp((w - 0.55) / 0.25, 0, 1),
      e,
      _
    ), s.drawPixelDie(D, P + x, N, C, ie, e, _, {
      radius: v,
      isCrit: H && Q.outcome === "crit",
      isFumble: H && Q.outcome === "fumble"
    }), Q.advantageDelta) {
      const re = s.getTone(e, Q.advantageDelta > 0 ? "GREEN" : "RED"), se = Q.advantageDelta > 0 ? `ADV+${Q.advantageDelta}` : `DIS${Q.advantageDelta}`;
      s.drawPixelText(
        D,
        se,
        P,
        Math.max(E + 3, N - v - 5),
        re.hi,
        re.mid,
        e.K0,
        1,
        "center"
      );
    }
    const te = Math.max(P + v + 6, Math.round(n * 0.59)), ne = Math.max(38, n - te - 4), fe = s.clamp(K - 2, 24, 38), oe = Math.round(E + (K - fe) * 0.5);
    s.drawBeveledCard(D, te, oe, ne, fe, e, H ? _ : R, {});
    const ce = te + Math.round(ne * 0.5), Se = Q.vsType && Q.vsType !== "NONE" ? Q.vsType === "SKILL" && S.catBadge && S.catBadge !== "CHECK" ? S.catBadge : Q.vsType : S.catBadge || "CHECK", Ee = Q.targetVal !== null && Q.targetVal !== void 0 ? `${Se} ${Q.targetVal}` : S.catBadge || "CHECK", de = H && Q.total !== null && Q.total !== void 0 ? `TOT ${Q.total}` : "ROLL", Re = Q.outcome === "crit" ? "CRIT" : Q.outcome === "fumble" ? "FUMBLE" : S.isPass ? "PASS" : "FAIL", he = s.measurePixelText(S.stamp, 1) <= ne - 6 ? S.stamp : Re;
    fe >= 30 ? (s.drawPixelText(
      D,
      Ee,
      ce,
      oe + Math.round(fe * 0.22),
      e.K2,
      e.K1,
      e.K0,
      1,
      "center"
    ), s.drawPixelText(
      D,
      de,
      ce,
      oe + Math.round(fe * 0.52),
      _.hi,
      _.mid,
      e.K0,
      1,
      "center"
    ), H && s.drawPixelText(
      D,
      he,
      ce,
      oe + Math.round(fe * 0.8),
      _.hi,
      _.mid,
      e.K0,
      1,
      "center"
    )) : (s.drawPixelText(
      D,
      H ? he : Ee,
      ce,
      oe + Math.round(fe * 0.32),
      _.hi,
      _.mid,
      e.K0,
      1,
      "center"
    ), s.drawPixelText(
      D,
      de,
      ce,
      oe + Math.round(fe * 0.72),
      e.K3,
      _.mid,
      e.K0,
      1,
      "center"
    )), D.fillStyle = e.K0, D.fillRect(0, V - h, n, h), D.fillStyle = _.mid, D.fillRect(0, V - h, n, 1);
    const Me = z.w / n, _e = z.h / V, ee = Math.round(g * _e);
    t.save(), t.imageSmoothingEnabled = !1, t.clearRect(0, 0, z.w, z.h), t.drawImage(q, 0, 0, z.w, z.h), G.drawActorToken(t, {
      name: a.name,
      archetype: a.archetype,
      seed: a.seed,
      role: a.roleText,
      cx: Math.round(W * Me),
      cy: Math.round(U * _e),
      maxDrawW: Math.min(
        Math.round(z.w * 0.24),
        Math.max(40, Math.round((P - v - 6) * Me))
      ),
      maxDrawH: Math.max(44, Math.round(ee * 0.86)),
      hdMain: !0,
      integerSnap: !0,
      safeRect: {
        x0: 4,
        y0: 4,
        x1: Math.max(48, Math.round((P - v - 4) * Me)),
        y1: ee
      },
      facing: 1,
      pose: H ? S.endPose : S.actPose,
      tSec: k,
      pal: e,
      toneKey: H ? S.toneKey : "CYAN"
    }), s.drawCornerBadge(t, S.catBadge || "CHECK", e, R, Math.floor(z.w * 0.42)), t.fillStyle = e.K3, t.font = (M.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', t.textBaseline = "middle";
    const ae = H && S.effect ? `${S.topic} · ${S.effect}` : S.topic;
    return t.fillText(
      String(ae || ""),
      8,
      z.h - Math.round(h * _e * 0.48),
      Math.max(60, z.w - 16)
    ), t.restore(), { active: $ < (p || j(c)), beatIdx: r, landed: H };
  }
  function Z() {
    X == null || X.clearCache();
  }
  return {
    MODULE_VER: bo,
    normalizeData: B,
    getDurationMs: j,
    getPreviewMs: F,
    getTriggers: J,
    renderFrame: I,
    clearCache: Z,
    setProjectionAdapter: (t) => {
      var q, z;
      (q = T.setProjectionAdapter) == null || q.call(T, t), (z = X == null ? void 0 : X.setProjectionAdapter) == null || z.call(X, t);
    }
  };
}
const Ko = "1.1.0-loot-worldpack", Eo = {
  name: "Hero",
  archetype: "human",
  seed: 1
};
function ri(s) {
  const l = s.displayText ?? `${s.value > 0 ? "+" : ""}${s.value}${s.unit ?? ""}`;
  return `${s.label} ${l}`.trim();
}
function ko(s) {
  return s === "danger" ? "RED" : s === "success" ? "GREEN" : s === "accent" ? "VIOLET" : s === "warning" || s === "primary" ? "GOLD" : "CYAN";
}
function Do(s, l, u, y, A) {
  const T = li(s, l, A), X = y ? null : ii(s, l, u), G = y || ti(s, l, u, X);
  let B = null, j = null, F = null, J = 0, I = 0;
  function Z(i, e, f, o, n) {
    if (!e || !i) return !1;
    B || (B = Mi());
    const V = B.renderToBuffer(e, {
      pixelScale: 2,
      outlineMode: e.outlineMode || "cq02",
      outlineRatio: e.outlineRatio || 0.2
    });
    if (!(V != null && V.width) || !V.height || (j || (j = s.createOffscreen(V.width, V.height)), !j)) return !1;
    (j.width !== V.width || j.height !== V.height) && (j.width = V.width, j.height = V.height);
    const D = j.getContext("2d");
    return D ? ((!F || J !== V.width || I !== V.height) && (F = D.createImageData(V.width, V.height), J = V.width, I = V.height), F.data.set(V.data), D.putImageData(F, 0, 0), i.save(), i.imageSmoothingEnabled = !1, i.drawImage(
      j,
      0,
      0,
      V.width,
      V.height,
      Math.round(f),
      Math.round(o),
      Math.round(n),
      Math.round(n)
    ), i.restore(), !0) : !1;
  }
  function t(i, e, f, o) {
    return T.normalizeLootScene(i, e, f, o);
  }
  function q(i) {
    var e;
    return ((e = i == null ? void 0 : i.timeline) == null ? void 0 : e.durationMs) || 1850;
  }
  function z(i, e) {
    return Math.round((e || q(i)) * 0.78);
  }
  function $(i) {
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
  function p(i, e, f, o, n, V, D) {
    var ne, fe;
    const d = l.getEffectivePalette((D == null ? void 0 : D.pal) || s.getPal()), O = (D == null ? void 0 : D.paletteId) || s.prefs.paletteId || "octopath_hd2d", b = e.width || 160, a = e.height || 48, M = e.getContext("2d"), m = V.context, r = V.delta, S = r.mode || "loot";
    if (!M)
      return { active: o < (n || q(V)), mode: S };
    const L = V.roster.allies[0] || Eo, w = s.clamp(o / (n || q(V)), 0, 1), H = o / 1e3, k = (D == null ? void 0 : D.metrics) || s.computeStageMetrics(f.w, f.h, b, a), _ = k.safeBox, R = 14, h = 4, E = Math.max(h + 20, a - R - 2), g = E - h;
    M.clearRect(0, 0, b, a);
    const K = s.getBakedBg(
      b,
      a,
      m.biome || "town",
      m.atmo || "day",
      m.indoor || !1,
      m.seed || 1,
      d,
      O
    );
    K ? M.drawImage(K, 0, 0) : (M.fillStyle = d.K0, M.fillRect(0, 0, b, a));
    const Y = S === "lvup" ? "VIOLET" : S === "settlement" ? "GREEN" : "GOLD", W = s.getTone(d, Y), U = s.getTone(d, "GOLD"), v = s.getTone(d, "CYAN");
    s.fillBayer(M, 0, 0, b, a, 5, d.K0);
    let P = null;
    const N = [];
    if (S === "lvup") {
      const oe = Math.max(_.x0 + 12, Math.round(b * 0.18)), ce = Math.round((24 + Math.sin(H * 6) * 3) * k.scale);
      s.fillBayer(M, Math.max(0, oe - Math.round(ce / 2)), 0, ce, a, 7, W.mid), M.fillStyle = W.hi, M.fillRect(oe - 2, 0, 4, a), (ne = r.levelUp) != null && ne.isMilestone && s.drawShockRing(
        M,
        oe,
        Math.round(h + g * 0.6),
        Math.round(28 * k.scale),
        Math.round(14 * k.scale),
        w,
        d,
        U
      );
      const Se = Math.max(oe + 18, Math.round(b * 0.35)), Ee = Math.max(58, b - Se - 4), de = s.clamp(g - 2, 22, 38), Re = Math.round(h + (g - de) * 0.5), he = r.levelUp || { fromLvl: 1, toLvl: 2, pb: 2, hpGain: 4, mpGain: 2 };
      s.drawBeveledCard(M, Se, Re, Ee, de, d, U, {});
      const Me = Se + Math.round(Ee * 0.5), _e = `LV.${he.fromLvl} -> LV.${he.toLvl}`, ee = r.headlineMetrics ?? [], ae = ee.length > 0 ? ee.slice(0, 3).map(ri).join(" ") : `PB+${he.pb} HP+${he.hpGain} MP+${he.mpGain}`, re = s.measurePixelText(ae, 1) <= Ee - 6 ? ae : ee[0] ? ri(ee[0]) : `HP+${he.hpGain} MP+${he.mpGain}`;
      s.drawPixelText(
        M,
        _e,
        Me,
        Re + Math.round(de * 0.32),
        U.hi,
        U.mid,
        d.K0,
        1,
        "center"
      ), s.drawPixelText(
        M,
        re,
        Me,
        Re + Math.round(de * 0.72),
        d.K3,
        d.K2,
        d.K0,
        1,
        "center"
      ), P = {
        vx: oe,
        vy: E,
        maxVxRight: Se - 4,
        pose: "victory",
        toneKey: "GOLD"
      };
    } else if (S === "settlement") {
      for (let ce = 0; ce < a; ce += 4)
        M.fillStyle = ce % 8 === 0 ? d.K1 : d.K0, M.fillRect(0, ce, b, 1);
      const oe = Math.max(18, g - 2);
      s.drawBeveledCard(M, 6, h + 1, b - 12, oe, d, W, {}), s.drawPixelSeal(
        M,
        "OK",
        b - 22,
        h + Math.round(oe * 0.52),
        Math.min(1, w * 1.6),
        d,
        U
      );
    } else {
      const oe = Math.max(_.x0 + 10, Math.round(b * 0.16)), ce = Math.max(oe + 18, Math.round(b * 0.32)), Se = Math.max(52, b - ce - 4), Ee = s.easeOutCubic(Math.min(1, w * 1.4)), de = h + 4;
      let Re = ce;
      const he = r.headlineMetrics ?? [];
      let Me = !1;
      if (he.length > 0)
        for (const ye of he.slice(0, 3)) {
          const we = ri(ye);
          if (!we || Re + 12 >= b - 2) break;
          const De = s.getTone(d, ko(ye.tone));
          s.drawPixelText(M, we, Re, de, De.hi, De.mid, d.K0, 1, "left"), Re += s.measurePixelText(we, 1) + 8, Me = !0;
        }
      else {
        const ye = r.expDelta ? `EXP+${Math.round(r.expDelta * Ee)}` : "", we = r.goldDelta ? `GOLD${r.goldDelta > 0 ? "+" : ""}${Math.round(r.goldDelta * Ee)}` : "", De = !!(ye && we) && s.measurePixelText(ye, 1) + s.measurePixelText(we, 1) + 8 > Se, Te = De ? r.expDelta ? `XP+${Math.round(r.expDelta * Ee)}` : "" : ye, Pe = De ? r.goldDelta ? `G${r.goldDelta > 0 ? "+" : ""}${Math.round(r.goldDelta * Ee)}` : "" : we;
        Te && (s.drawPixelText(
          M,
          Te,
          Re,
          de,
          v.hi,
          v.mid,
          d.K0,
          1,
          "left"
        ), Re += s.measurePixelText(Te, 1) + (De ? 6 : 10), Me = !0), Pe && Re + 16 < b - 2 && (s.drawPixelText(
          M,
          Pe,
          Re,
          de,
          U.hi,
          U.mid,
          d.K0,
          1,
          "left"
        ), Me = !0);
      }
      const _e = r.itemsGained || [], ee = Me ? h + 10 : h + 3, ae = Math.max(16, E - ee), re = _e.length ? Math.min(_e.length, Se < 72 ? 2 : Se < 104 ? 3 : 4) : 0, se = k.isCompact ? 3 : 5, ge = re > 0 ? s.clamp(
        Math.min(ae, Math.floor((Se - se * (re - 1)) / re)),
        16,
        28
      ) : 20, me = Math.round(ee + Math.max(0, (ae - ge) * 0.5));
      _e.slice(0, re).forEach((ye, we) => {
        const De = ce + we * (ge + se);
        if (De + ge > b - 2) return;
        const Te = s.getTone(
          d,
          ye.qualityTier >= 3 ? "VIOLET" : ye.qualityTier === 2 ? "GOLD" : "CYAN"
        );
        if (s.drawBeveledCard(M, De, me, ge, ge, d, Te, {}), ye.customIconRig)
          N.push({
            rig: ye.customIconRig,
            ix: De,
            iy: me,
            slotS: ge,
            iconKey: ye.iconKey || "sword",
            qTone: Te
          });
        else {
          const Pe = Math.floor((ge - 16) * 0.5);
          s.drawMatrix16(
            M,
            ye.iconKey || "sword",
            De + Math.max(0, Pe),
            me + Math.max(0, Pe),
            d,
            Te,
            1
          );
        }
      }), P = {
        vx: oe,
        vy: E,
        maxVxRight: ce - 4,
        pose: w > 0.35 ? "victory" : "idle",
        toneKey: "GOLD"
      };
    }
    M.fillStyle = d.K0, M.fillRect(0, a - R, b, R), M.fillStyle = W.mid, M.fillRect(0, a - R, b, 1);
    const Q = f.w / b, C = f.h / a, ie = Math.round(E * C);
    if (i.save(), i.imageSmoothingEnabled = !1, i.clearRect(0, 0, f.w, f.h), i.drawImage(e, 0, 0, f.w, f.h), P && G.drawActorToken(i, {
      name: L.name,
      archetype: L.archetype,
      seed: L.seed,
      role: L.roleText,
      cx: Math.round(P.vx * Q),
      cy: Math.round(P.vy * C),
      maxDrawW: Math.min(
        Math.round(f.w * 0.26),
        Math.max(40, Math.round(P.maxVxRight * Q))
      ),
      maxDrawH: Math.max(44, Math.round(ie * 0.86)),
      hdMain: !0,
      integerSnap: !0,
      safeRect: {
        x0: 4,
        y0: 4,
        x1: Math.max(48, Math.round(P.maxVxRight * Q)),
        y1: ie
      },
      facing: 1,
      pose: P.pose,
      tSec: H,
      pal: d,
      toneKey: P.toneKey
    }), S === "loot" && N.length > 0)
      for (const oe of N) {
        const ce = Math.max(16, (oe.slotS || 24) - 4);
        Z(
          i,
          oe.rig,
          (oe.ix + 2) * Q,
          (oe.iy + 2) * C,
          Math.min(ce * Q, ce * C)
        ) || s.drawMatrix16(
          i,
          oe.iconKey,
          (oe.ix + 4) * Q,
          (oe.iy + 4) * C,
          d,
          oe.qTone,
          Math.max(1, Math.round(Q))
        );
      }
    const x = Math.floor(f.w * 0.48);
    S === "lvup" && ((fe = r.levelUp) != null && fe.isMilestone) ? s.drawCornerBadge(i, "MILESTONE", d, W, x) : S === "settlement" ? s.drawCornerBadge(i, "SETTLE // RECORD", d, W, x) : S === "loot" && s.drawCornerBadge(i, "LOOT // DROP", d, U, x), i.fillStyle = d.K3, i.font = (k.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', i.textBaseline = "middle";
    const te = f.h - Math.round(R * C * 0.48);
    if (S === "settlement") {
      const oe = (r.rows || []).map((ce) => ce.v).filter(Boolean).slice(0, 2).join(" | ");
      i.fillText(
        String(r.topic || "SETTLEMENT"),
        18,
        Math.round((h + g * 0.54) * C),
        Math.max(60, f.w - 64)
      ), i.fillStyle = W.hi, i.font = `${k.isCompact ? "9.5px" : "10px"} "JetBrains Mono", "PingFang SC", sans-serif`, i.fillText(String(oe || ""), 8, te, Math.max(60, f.w - 16));
    } else {
      const oe = (r.itemsGained || []).map((ce) => `${ce.name}×${ce.delta}`).join(" · ");
      i.fillText(
        String(oe || r.topic || "REWARD"),
        8,
        te,
        Math.max(60, f.w - 16)
      );
    }
    return i.restore(), { active: o < (n || q(V)), mode: S };
  }
  function c() {
    if (s.releaseCanvas(j), j = null, F = null, J = 0, I = 0, B) {
      try {
        B.dispose();
      } catch {
      }
      B = null;
    }
    X == null || X.clearCache();
  }
  return {
    MODULE_VER: Ko,
    normalizeData: t,
    getDurationMs: q,
    getPreviewMs: z,
    getTriggers: $,
    renderFrame: p,
    clearCache: c,
    setProjectionAdapter: (i) => {
      var e, f;
      (e = T.setProjectionAdapter) == null || e.call(T, i), (f = X == null ? void 0 : X.setProjectionAdapter) == null || f.call(X, i);
    }
  };
}
const Lo = "1.0.0-vignette-atomic", vi = {
  id: "hero",
  name: "Hero",
  side: "ally",
  isHero: !0,
  archetype: "human",
  seed: 1
};
function To(s, l, u, y, A) {
  const T = li(s, l, A), X = y ? null : ii(s, l, u, A), G = y || ti(s, l, u, X);
  function B(t, q, z, $) {
    return T.normalizeVignetteScene(t, q, z, $);
  }
  function j(t) {
    var q;
    return ((q = t == null ? void 0 : t.timeline) == null ? void 0 : q.durationMs) || 1650;
  }
  function F(t, q) {
    return Math.round((q || j(t)) * 0.72);
  }
  function J(t) {
    var z;
    const q = ((z = t == null ? void 0 : t.delta) == null ? void 0 : z.vignetteType) || "location";
    return [
      {
        id: `vig_${q}`,
        atMs: 420,
        stopMs: q === "crisis" ? 48 : 0,
        invMs: 0,
        type: `vignette_${q}`
      }
    ];
  }
  function I(t, q, z, $, p, c, i) {
    const e = l.getEffectivePalette((i == null ? void 0 : i.pal) || s.getPal()), f = (i == null ? void 0 : i.paletteId) || s.prefs.paletteId || "octopath_hd2d", o = (i == null ? void 0 : i.perfTier) || s.prefs.perfTier || "high", n = q.width || 160, V = q.height || 48, D = q.getContext("2d"), d = c.context, O = c.delta, b = O.vignetteType || "location";
    if (!D)
      return { active: $ < (p || j(c)), vignetteType: b };
    const a = c.roster.allies.length > 0 ? c.roster.allies : [vi], M = a[0] || vi, m = s.clamp($ / (p || j(c)), 0, 1), r = $ / 1e3, S = (i == null ? void 0 : i.metrics) || s.computeStageMetrics(z.w, z.h, n, V), L = S.safeBox, w = 14, H = 4, k = Math.max(H + 20, V - w - 2), _ = k - H, R = b === "crisis" ? "RED" : b === "rest" ? "GOLD" : b === "quest" ? "VIOLET" : "CYAN", h = s.getTone(e, R), E = s.getTone(e, "GOLD");
    D.clearRect(0, 0, n, V);
    const g = s.getBakedBg(
      n,
      V,
      d.biome || "town",
      b === "rest" ? "night" : d.atmo || "day",
      d.indoor || !1,
      d.seed || 1,
      e,
      f
    );
    g ? D.drawImage(g, 0, 0) : (D.fillStyle = e.K0, D.fillRect(0, 0, n, V)), s.fillBayer(D, 0, 0, n, V, b === "crisis" ? 7 : 5, e.K0);
    const K = [];
    if (b === "crisis") {
      const P = Math.sin(r * 12) > 0 ? h.hi : h.mid;
      D.fillStyle = P, D.fillRect(0, 0, n, 3), D.fillRect(0, V - w - 2, n, 2);
      const N = Math.max(L.x0 + 10, Math.round(n * 0.17)), Q = Math.max(N + 18, Math.round(n * 0.36)), C = Math.max(36, n - Q - 8), ie = Math.round(H + _ * 0.56), x = s.clamp((O.pct ?? 20) / 100, 0, 1);
      s.drawPixelText(
        D,
        `${Math.round(x * 100)}%`,
        Q + Math.round(C * 0.5),
        Math.max(H + 5, ie - 6),
        h.hi,
        h.mid,
        e.K0,
        1,
        "center"
      ), s.drawSegmentedBar(D, Q, ie, C, 8, x, e, {
        segs: S.isCompact ? 8 : 10,
        hiCol: h.hi,
        midCol: h.mid
      }), K.push({
        unit: M,
        vx: N,
        vy: k,
        facing: 1,
        pose: "hurt",
        toneKey: "RED",
        maxVxRight: Q - 4
      });
    } else if (b === "rest") {
      const P = Math.round(n * 0.5), N = k;
      s.drawSolidDiamond(
        D,
        P,
        N - 4,
        5 + Math.round(Math.sin(r * 10)),
        e,
        h.hi,
        h.mid,
        e.K3
      );
      for (let ie = 0; ie < 4; ie++) {
        const x = N - 8 - ($ * 0.02 + ie * 9) % Math.max(14, _ - 6), te = P + Math.round(Math.sin(r * 4 + ie * 2) * 5);
        D.fillStyle = h.hi, D.fillRect(te, Math.round(x), 2, 2);
      }
      const Q = Math.max(L.x0 + 10, Math.round(n * 0.22));
      K.push({
        unit: M,
        vx: Q,
        vy: k,
        facing: 1,
        pose: "idle",
        toneKey: "GOLD",
        maxVxRight: P - 8
      });
      const C = a[1];
      if (C) {
        const ie = Math.min(L.x1 - 10, Math.round(n * 0.78));
        K.push({
          unit: C,
          vx: ie,
          vy: k,
          facing: -1,
          pose: "idle",
          toneKey: "GREEN",
          minVxLeft: P + 8
        });
      }
    } else if (b === "quest") {
      const P = Math.max(18, _ - 2);
      s.drawBeveledCard(D, 8, H + 1, n - 16, P, e, h, {}), s.drawPixelSeal(
        D,
        "Q",
        n - 22,
        H + Math.round(P * 0.52),
        Math.min(1, m * 1.6),
        e,
        E
      );
    } else {
      s.drawWeather(D, n, V, d.weather || "dust", r, d.seed || 1, e, o);
      const P = Math.max(L.x0 + 12, Math.round(n * 0.16)), N = Math.min(40, Math.max(16, Math.round(n * 0.26))), Q = Math.round(P + s.easeOutQuad(m) * N);
      K.push({
        unit: M,
        vx: Q,
        vy: k,
        facing: 1,
        pose: "walk",
        toneKey: "CYAN"
      });
    }
    D.fillStyle = e.K0, D.fillRect(0, V - w, n, w), D.fillStyle = h.mid, D.fillRect(0, V - w, n, 1);
    const Y = z.w / n, W = z.h / V, U = Math.round(k * W);
    t.save(), t.imageSmoothingEnabled = !1, t.clearRect(0, 0, z.w, z.h), t.drawImage(q, 0, 0, z.w, z.h);
    for (const P of K) {
      const N = P.minVxLeft !== void 0 ? Math.round(P.minVxLeft * Y) : 4, Q = P.maxVxRight !== void 0 ? Math.max(N + 40, Math.round(P.maxVxRight * Y)) : z.w - 4;
      G.drawActorToken(t, {
        name: P.unit.name,
        archetype: P.unit.archetype,
        seed: P.unit.seed,
        role: P.unit.roleText,
        cx: Math.round(P.vx * Y),
        cy: Math.round(P.vy * W),
        maxDrawW: Math.min(Math.round(z.w * 0.26), Math.max(40, Q - N)),
        maxDrawH: Math.max(44, Math.round(U * 0.86)),
        hdMain: !0,
        integerSnap: !0,
        safeRect: { x0: N, y0: 4, x1: Q, y1: U },
        facing: P.facing,
        pose: P.pose,
        tSec: r,
        pal: e,
        toneKey: P.toneKey
      });
    }
    s.drawCornerBadge(
      t,
      O.stamp || (b === "crisis" ? "WARNING" : b === "rest" ? "RESTED" : b === "quest" ? "QUEST" : "ARRIVED"),
      e,
      b === "rest" ? s.getTone(e, "GREEN") : h,
      Math.floor(z.w * 0.48)
    ), t.fillStyle = e.K3, t.font = (S.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', t.textBaseline = "middle";
    const v = O.subtitle ? `${O.title} · ${O.subtitle}` : O.title;
    return t.fillText(
      String(v || ""),
      8,
      z.h - Math.round(w * W * 0.48),
      Math.max(60, z.w - 16)
    ), t.restore(), { active: $ < (p || j(c)), vignetteType: b };
  }
  function Z() {
    X == null || X.clearCache();
  }
  return {
    MODULE_VER: Lo,
    normalizeData: B,
    getDurationMs: j,
    getPreviewMs: F,
    getTriggers: J,
    renderFrame: I,
    clearCache: Z,
    setProjectionAdapter: (t) => {
      var q, z;
      (q = T.setProjectionAdapter) == null || q.call(T, t), (z = X == null ? void 0 : X.setProjectionAdapter) == null || z.call(X, t);
    }
  };
}
const Ao = "hd2d-pixel-theater", Oo = "view-hd2d-stage", Po = "stage-hd2d", zt = /<(fight|character|check|loot|lvup|vignette)\b[^>]*>([\s\S]*?)<\/\1>/gi;
function Io(s) {
  if (!s) return [];
  const l = [];
  zt.lastIndex = 0;
  let u = zt.exec(s);
  for (; u !== null; ) {
    const y = (u[1] ?? "").toLowerCase(), A = (u[2] ?? "").trim(), T = y === "lvup" ? "loot" : y === "fight" || y === "character" || y === "check" || y === "loot" || y === "vignette" ? y : "vignette";
    l.push({ kind: T, tagName: y, rawBody: A }), u = zt.exec(s);
  }
  return zt.lastIndex = 0, l;
}
function Bo(s = {}) {
  const l = kn(s.prefs, s.doc), u = s.worldAdapters ?? ql(), y = s.spriteBank ?? null, A = Pn(l), T = Fn(l, u), X = io({
    kernel: l,
    vfxExt: A,
    parser: T,
    worldAdapters: u,
    spriteBank: y
  });
  let G = s.projectionAdapter;
  const B = wl(l, u, G), j = ti(l, u, y), F = ii(
    l,
    u,
    y,
    G
  ), J = li(l, u, G), I = _o(
    l,
    u,
    y,
    j,
    G
  ), Z = Do(
    l,
    u,
    y,
    j,
    G
  ), t = To(
    l,
    u,
    y,
    j,
    G
  );
  return {
    kernel: l,
    worldAdapters: u,
    vfxExt: A,
    combatParser: T,
    combatRenderer: X,
    characterParser: B,
    actorHelper: j,
    characterRenderer: F,
    noncombatParser: J,
    checkRenderer: I,
    lootRenderer: Z,
    vignetteRenderer: t,
    get projectionAdapter() {
      return G;
    },
    setProjectionAdapter: ($) => {
      var p, c, i, e, f, o;
      G = $, (p = B.setProjectionAdapter) == null || p.call(B, $), (c = F.setProjectionAdapter) == null || c.call(F, $), (i = J.setProjectionAdapter) == null || i.call(J, $), (e = I.setProjectionAdapter) == null || e.call(I, $), (f = Z.setProjectionAdapter) == null || f.call(Z, $), (o = t.setProjectionAdapter) == null || o.call(t, $);
    },
    dispose: () => {
      X.dispose(), l.destroy();
    }
  };
}
function No(s) {
  const l = s.type.toLowerCase();
  return l.includes("fight") || l.includes("combat") || l.includes("attack") || l.includes("damage") || l.includes("skill") ? "fight" : l.includes("character") || l.includes("debut") || l.includes("npc") || l.includes("portrait") ? "character" : l.includes("check") || l.includes("roll") || l.includes("dice") || l.includes("d20") ? "check" : l.includes("loot") || l.includes("item") || l.includes("reward") || l.includes("level") || l.includes("lvup") || l.includes("economy") ? "loot" : "vignette";
}
function Go(s, l) {
  const u = l.rawText ?? "", y = l.payload ?? {};
  if (l.kind === "fight") {
    const j = u ? s.combatParser.parseRawFightBlock(u) : y, F = s.combatRenderer.normalizeData("fight", j, {
      location: typeof y.location == "string" ? y.location : l.title || void 0
    }), J = Math.max(1200, s.combatRenderer.getDurationMs(F));
    return {
      kind: "fight",
      title: l.title || F.context.biomeLabel || "COMBAT",
      durationMs: J,
      data: F
    };
  }
  const A = je(y.statData) ? y.statData : void 0, T = je(y.prevStat) ? y.prevStat : void 0;
  if (l.kind === "character") {
    const j = {
      ...A ? { statData: A } : {},
      ...T ? { prevStat: T } : {},
      ...s.projectionAdapter ? { projectionAdapter: s.projectionAdapter } : {}
    }, F = s.characterRenderer.normalizeData(
      "character",
      {
        rawText: u,
        name: typeof y.name == "string" ? y.name : l.title || "HERO",
        ...y
      },
      Object.keys(j).length > 0 ? j : void 0
    );
    return {
      kind: "character",
      title: l.title || F.roster.character.badgeText || "CHARACTER",
      durationMs: Math.max(1200, s.characterRenderer.getDurationMs(F)),
      data: F
    };
  }
  const X = A || T ? {
    ...A ? { statData: A } : {},
    ...T ? { prevStat: T } : {}
  } : void 0, G = s.projectionAdapter ? { projectionAdapter: s.projectionAdapter } : void 0;
  if (l.kind === "check") {
    const j = s.checkRenderer.normalizeData(
      "check",
      {
        rawText: u,
        text: u,
        label: l.title,
        ...y
      },
      G,
      X
    ), F = j.timeline.events[0];
    return {
      kind: "check",
      title: l.title || (F == null ? void 0 : F.topic) || "CHECK",
      durationMs: Math.max(1200, s.checkRenderer.getDurationMs(j)),
      data: j
    };
  }
  if (l.kind === "loot") {
    const j = s.lootRenderer.normalizeData(
      "loot",
      {
        rawText: u,
        text: u,
        ...y
      },
      G,
      X
    );
    return {
      kind: "loot",
      title: l.title || j.delta.mode.toUpperCase() || "LOOT",
      durationMs: Math.max(1200, s.lootRenderer.getDurationMs(j)),
      data: j
    };
  }
  const B = s.vignetteRenderer.normalizeData(
    "vignette",
    {
      rawText: u,
      text: u,
      headline: l.title,
      ...y
    },
    G,
    X
  );
  return {
    kind: "vignette",
    title: l.title || B.delta.vignetteType.toUpperCase() || "SCENE",
    durationMs: Math.max(1200, s.vignetteRenderer.getDurationMs(B)),
    data: B
  };
}
function Ho(s, l, u, y) {
  const A = u.getContext("2d");
  if (!A) return !1;
  const T = Math.max(160, u.width || 320), X = Math.max(90, u.height || 180), G = Math.max(160, Math.round(T / 2)), B = Math.max(90, Math.round(X / 2)), j = s.kernel.createOffscreen(G, B);
  if (!j) return !1;
  const F = { w: T, h: X, vw: G, vh: B };
  return l.kind === "fight" ? s.combatRenderer.renderFrame(
    A,
    j,
    F,
    y,
    l.durationMs,
    l.data
  ) : l.kind === "character" ? s.characterRenderer.renderFrame(
    A,
    j,
    F,
    y,
    l.durationMs,
    l.data
  ) : l.kind === "check" ? s.checkRenderer.renderFrame(
    A,
    j,
    F,
    y,
    l.durationMs,
    l.data
  ) : l.kind === "loot" ? s.lootRenderer.renderFrame(
    A,
    j,
    F,
    y,
    l.durationMs,
    l.data
  ) : s.vignetteRenderer.renderFrame(
    A,
    j,
    F,
    y,
    l.durationMs,
    l.data
  ), s.kernel.releaseCanvas(j), !0;
}
function $o(s = {}) {
  const l = Bo(s), u = Math.max(1, s.maxQueueSize ?? 12), y = [];
  let A = -1;
  const T = /* @__PURE__ */ new Set(), X = () => {
    for (const t of T)
      t();
  }, G = (t) => {
    for (y.push(t); y.length > u; )
      y.shift();
    return A = y.length - 1, X(), t;
  }, B = (t) => G(Go(l, t)), j = (t) => {
    const q = Io(t), z = [];
    for (const $ of q)
      z.push(
        B({
          kind: $.kind,
          title: $.tagName.toUpperCase(),
          rawText: $.rawBody
        })
      );
    return z;
  }, F = (t, q) => {
    var z, $, p;
    for (const c of t) {
      const i = No(c), e = typeof ((z = c.payload) == null ? void 0 : z.rawText) == "string" ? c.payload.rawText : typeof (($ = c.payload) == null ? void 0 : $.text) == "string" ? c.payload.text : "", f = typeof ((p = c.payload) == null ? void 0 : p.title) == "string" ? c.payload.title : c.actors.length > 0 ? `${c.type} · ${c.actors.join(" / ")}` : c.type;
      B({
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
  }, J = (t) => {
    const q = j(t.summary);
    t.cues.length > 0 ? F(t.cues, t.world) : q.length === 0 && t.summary.trim().length > 0 && B({
      kind: "vignette",
      title: t.world.worldId || "SCENE",
      rawText: t.summary
    });
  }, I = () => {
    y.length = 0, A = -1, l.combatRenderer.clearCache(), l.kernel.clearBackdropCache(), X();
  }, Z = () => {
    y.length = 0, A = -1, T.clear(), l.dispose();
  };
  return {
    id: s.id ?? Ao,
    name: s.name ?? "HD-2D 像素剧场",
    socketVersion: Ql,
    capabilities: {
      supportsCues: !0,
      supportsThemes: !0,
      supportsAnimatedTransitions: !0
    },
    suite: l,
    onFrame: J,
    onCues: F,
    reset: I,
    dispose: Z,
    enqueueScene: B,
    enqueueFromText: j,
    getQueue: () => [...y],
    getActiveScene: () => A >= 0 ? y[A] ?? null : null,
    selectScene: (t) => t < 0 || t >= y.length ? null : (A = t, X(), y[A] ?? null),
    nextScene: () => y.length === 0 ? null : (A = (A + 1) % y.length, X(), y[A] ?? null),
    renderActiveToCanvas: (t, q) => {
      const z = A >= 0 ? y[A] ?? null : null;
      return z ? Ho(l, z, t, q) : !1;
    },
    setProjectionAdapter: (t) => {
      var q;
      (q = l.setProjectionAdapter) == null || q.call(l, t), X();
    },
    subscribe: (t) => (T.add(t), () => {
      T.delete(t);
    })
  };
}
function Xo(s = {}) {
  let l = null, u = null;
  const y = () => {
    var T;
    u && (u(), u = null), l && ((T = l.dispose) == null || T.call(l), l = null);
  }, A = (T, X) => {
    y();
    const G = T, B = G.ownerDocument, j = B.defaultView, F = s.controller ?? $o({
      ...s,
      doc: B
    });
    s.controller || (l = F);
    const J = B.createElement("div");
    J.style.display = "flex", J.style.flexDirection = "column", J.style.gap = "8px", J.style.width = "100%", J.style.boxSizing = "border-box", J.style.padding = "8px", J.style.background = "var(--mvu-surface, #12101a)", J.style.border = "1px solid var(--mvu-border, #3c3454)", J.style.borderRadius = "8px", J.style.color = "var(--mvu-txt, #f4f1ea)", J.style.fontFamily = '"JetBrains Mono", "PingFang SC", monospace', J.style.fontSize = "12px";
    const I = B.createElement("div");
    I.style.display = "flex", I.style.alignItems = "center", I.style.justifyContent = "space-between", I.style.gap = "8px";
    const Z = B.createElement("span");
    Z.style.fontWeight = "700", Z.style.fontSize = "12px", Z.textContent = s.title ?? "HD-2D 像素剧场";
    const t = B.createElement("div");
    t.style.display = "flex", t.style.alignItems = "center", t.style.gap = "6px";
    const q = (S) => {
      const L = B.createElement("button");
      return L.type = "button", L.textContent = S, L.style.padding = "3px 8px", L.style.fontSize = "11px", L.style.borderRadius = "4px", L.style.border = "1px solid var(--mvu-border, #4a4068)", L.style.background = "var(--mvu-bg, #1c1829)", L.style.color = "var(--mvu-txt, #f4f1ea)", L.style.cursor = "pointer", L;
    }, z = q("暂停"), $ = q("重播"), p = q("下一幕");
    t.appendChild(z), t.appendChild($), t.appendChild(p), I.appendChild(Z), I.appendChild(t);
    const c = B.createElement("canvas");
    c.width = 480, c.height = 240, c.style.width = "100%", c.style.height = "180px", c.style.display = "block", c.style.borderRadius = "6px", c.style.background = "#0b0912", c.style.imageRendering = "pixelated", J.appendChild(I), J.appendChild(c), G.replaceChildren(J);
    let i = F.suite.kernel.prefs.theaterAutoPlay, e = 0, f = 0, o = 0;
    const n = () => {
      const S = X.getPluginState();
      je(S) && typeof S.rawTheaterText == "string" && F.enqueueFromText(S.rawTheaterText);
      const L = F.getActiveScene();
      L && (Z.textContent = `${L.kind.toUpperCase()} · ${L.title}`);
    }, V = () => {
      const S = F.getActiveScene();
      S && (Z.textContent = `${S.kind.toUpperCase()} · ${S.title}`, F.renderActiveToCanvas(c, e));
    }, D = (S) => {
      if (!i) return;
      f === 0 && (f = S);
      const L = Math.min(100, Math.max(0, S - f));
      f = S, e += L;
      const w = F.getActiveScene();
      if (w) {
        if (e > w.durationMs) {
          e = w.durationMs, V(), i = !1, z.textContent = "播放";
          return;
        }
        V();
      }
      j && typeof j.requestAnimationFrame == "function" && (o = j.requestAnimationFrame(D));
    }, d = () => {
      i && j && typeof j.requestAnimationFrame == "function" && (f = 0, o = j.requestAnimationFrame(D));
    }, O = () => {
      if (i = !i, z.textContent = i ? "暂停" : "播放", i) {
        const S = F.getActiveScene();
        S && e >= S.durationMs && (e = 0), d();
      } else o && j && typeof j.cancelAnimationFrame == "function" && (j.cancelAnimationFrame(o), o = 0);
    }, b = () => {
      e = 0, i = !0, z.textContent = "暂停", V(), d();
    }, a = () => {
      F.nextScene(), e = 0, V();
    };
    z.addEventListener("click", O), $.addEventListener("click", b), p.addEventListener("click", a);
    const M = X.subscribe(() => {
      n(), e = 0, V();
    }), m = F.subscribe(() => {
      e = 0, V();
    });
    n(), V(), d();
    const r = () => {
      o && j && typeof j.cancelAnimationFrame == "function" && (j.cancelAnimationFrame(o), o = 0), z.removeEventListener("click", O), $.removeEventListener("click", b), p.removeEventListener("click", a), M(), m(), F.suite.kernel.releaseCanvas(c), G.replaceChildren();
    };
    return u = r, r;
  };
  return {
    id: s.viewId ?? Oo,
    pluginId: s.pluginId ?? Po,
    slot: "stage",
    title: s.title ?? "HD-2D 像素剧场",
    socketVersion: Jl,
    mount: A,
    unmount: y
  };
}
export {
  Sl as CHARACTER_PARSER_VER,
  co as CHARACTER_RENDERER_VER,
  bo as CHECK_MODULE_VER,
  di as COMBAT_BIOME_KEYS,
  xt as COMBAT_CADENCE_PROFILES,
  ot as COMBAT_LABELS,
  Po as HD2D_STAGE_PLUGIN_ID,
  Ao as HD2D_STAGE_RENDERER_ID,
  Oo as HD2D_STAGE_VIEW_ID,
  cn as LEGACY_STAT_PROJECTION_ADAPTER_ID,
  Ko as LOOT_MODULE_VER,
  ho as NONCOMBAT_PARSER_VER,
  Lo as VIGNETTE_MODULE_VER,
  yo as classifyCheckCategory,
  ao as computeCharacterDiff,
  wl as createCharacterParser,
  ii as createCharacterRenderer,
  _o as createCheckRenderer,
  Fn as createCombatParser,
  io as createCombatRendererModule,
  Pn as createCombatVfxExt,
  Xo as createHd2dStageCustomView,
  $o as createHd2dStageRenderer,
  Bo as createHd2dTheaterSuite,
  Nt as createLegacyStatProjectionAdapter,
  Do as createLootRenderer,
  ti as createNoncombatActorHelper,
  li as createNoncombatParser,
  kn as createStageCanvasKernel,
  To as createVignetteRenderer,
  ui as decodeSpriteDna,
  Io as detectHd2dTheaterTags,
  uo as detectSettlement,
  jo as detectVignetteDiff,
  gl as extractTraits,
  so as normalizeCharacterScene,
  Mo as normalizeCheckScene,
  So as normalizeLootScene,
  mo as normalizeTurnDelta,
  Ro as normalizeVignetteScene,
  _i as parsePanelMetrics,
  Ho as renderCompiledSceneToCanvas,
  _l as resolveActiveScopeId,
  ro as resolveBankEntry
};
