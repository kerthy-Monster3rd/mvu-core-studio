import { i as qe, m as mi, P as Ii, a as Al, W as Bi, B as Vt, e as Zi, c as Bt, h as ct, b as xi, d as yi, f as Il, r as Bl, g as rt, l as vi, j as ai, k as Pi, n as si, o as Pl, p as Nl, q as Gl, s as Hl, t as $l, u as Vl, v as Yl, w as Xl, x as Mi, y as Fl, C as zt, z as Ni, A as jl, D as Wl } from "./subapiPainter-CQxM4geq.js";
import { C as zl, S as Ul } from "./index-_7YGsN5L.js";
function me(a, l = 0) {
  const d = Number(a);
  return Number.isFinite(d) ? Math.round(d) : l;
}
function It(a) {
  if (a == null || a === "") return null;
  const l = Number(a);
  return Number.isFinite(l) ? Math.round(l) : null;
}
function dt(a) {
  return String(a ?? "").replace(/【[^】]*】/g, "").replace(/[（(][^）)]*[）)]/g, "").trim();
}
const ql = Object.freeze([
  { tier: 4, label: "传说", re: /传说|至臻|绝世|神话|LEGENDARY/i },
  { tier: 3, label: "史诗", re: /史诗|特装|军规|圣遗|EPIC/i },
  { tier: 2, label: "稀有", re: /稀有|唯一|特制|定制|军用|精铸|RARE|UNIQUE/i },
  { tier: 1, label: "精良", re: /精良|优秀|强化|改良|战术|UNCOMMON|FINE/i },
  { tier: 0, label: "普通", re: /普通|制式|破损|劣质|COMMON/i }
]);
function Si(a) {
  const l = String(a ?? "");
  for (const d of ql)
    if (d.re.test(l)) return { tier: d.tier, label: d.label };
  return { tier: 0, label: "普通" };
}
function Jl(a) {
  const l = String(a ?? "");
  return /[重巨阔大]|双手|重型|巨型/.test(l) ? "heavy" : /[轻短细匕]|双持|速|疾|迅/.test(l) ? "light" : "std";
}
const Ql = Object.freeze({
  form: ["斩击", "穿刺", "钝击", "射击", "弹幕", "护盾", "治疗", "召唤", "控制", "异变"],
  elem: ["无", "火", "冰", "雷", "毒", "光", "暗", "精神"],
  mech: ["单体", "AOE", "连击", "DOT", "穿盾真伤"]
}), Zl = {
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
}, xl = {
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
}, vl = {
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
function Ci(a) {
  const l = String(a ?? "");
  let d = null, M = null, A = null;
  const O = [], W = /[[【]([^\]】]{1,36})[\]】]/g;
  let Y;
  for (; (Y = W.exec(l)) !== null; ) {
    const G = (Y[1] ?? "").trim();
    if (!G) continue;
    const F = G.split(/[/|,，、\s+]+/).map((Q) => Q.trim()).filter(Boolean);
    let U = !1;
    for (const Q of F) {
      const B = Zl[Q], z = xl[Q], t = vl[Q];
      !d && B ? (d = B, U = !0) : !M && z ? (M = z, U = !0) : !A && t && (A = t, U = !0);
    }
    U && O.push(`[${G}]`);
  }
  return { form: d, elem: M, mech: A, explicit: !!(d || M || A), rawTag: O.join(" ") };
}
function Jt(a, l) {
  const d = String(a ?? "").trim(), M = String(l ?? "").trim(), A = `${d} ${M}`, O = /免掷骰|自动生效|自动命中|必中|持续结算|部署生效|DOT|触发/.test(A) && !/\d*d\d+|成功/i.test(d);
  let W = "d20", Y = 20, G = null, F = !1, U = !1, Q = null, B = "NONE", z = null, t = null;
  const Z = d.match(/d100\s*[（(]\s*(\d+)\s*[）)]/i), j = d.match(/2d6\s*[（(]\s*(\d+)\s*[,，+]\s*(\d+)\s*[）)]/i), $ = d.match(/(\d+)\s*成功\s*(?:vs\s*(\d+))?/i), K = d.match(/(\d*)d(\d+)\s*[（(]\s*(\d+)\s*[）)]/i);
  if (Z) {
    W = "d100", Y = 100, G = It(Z[1]), Q = G;
    const o = d.match(/(?:<=|≤|vs)\s*(\d+)/i);
    o && (B = "SKILL", z = It(o[1]), z !== null && G !== null && (t = z - G)), F = G !== null && G <= 5 || /大成功|极难|暴击/i.test(A), U = G !== null && G >= 96 || /大失败|失手/i.test(A);
  } else if (j) {
    W = "2d6", Y = 6, G = me(j[1], 0) + me(j[2], 0);
    const o = d.match(/=\s*(-?\d+)/);
    Q = o ? me(o[1], G) : G, B = "PBTA", z = 7, t = Q - 7, F = Q >= 10 || /完全成功|大成功|暴击/i.test(A), U = Q <= 6 || /失手|大失败/i.test(A);
  } else if ($)
    W = "pool", Y = 10, Q = me($[1], 0), $[2] && (B = "CONTEST", z = me($[2], 0), t = Q - z), F = t !== null && t >= 3 || /大成功|暴击/i.test(A), U = Q === 0 && /大失败|失手/i.test(A);
  else {
    K && (Y = me(K[2], 20), G = It(K[3])), F = Y === 20 && G === 20 || /自然\s*20|大成功|暴击|NAT\s*20/i.test(A), U = Y === 20 && G === 1 || /自然\s*1|大失败|失手|NAT\s*1|FUMBLE/i.test(A);
    const o = d.match(/=\s*(-?\d+)/);
    Q = o ? It(o[1]) : null;
    const n = d.match(/vs\s*(?:护甲(?:等级)?|AC)\s*[:：]?\s*(\d+)/i), I = d.match(/vs\s*(?:异常\s*)?DC\s*[:：]?\s*(\d+)/i), D = d.match(/vs\s*(?:对抗|敌方|目标)?\s*(\d+)/i);
    n ? (B = "AC", z = It(n[1])) : I ? (B = "DC", z = It(I[1])) : D && (B = "CONTEST", z = It(D[1])), Q !== null && z !== null && (t = Q - z);
  }
  let h = "hit";
  O ? h = "auto" : U ? h = "fumble" : F ? h = "crit" : /闪避|未命中|落空|失败|格挡|抵挡|弹开|招架|偏斜|免疫|MISS|DODGE|BLOCK/i.test(M) ? h = "miss" : /命中|成功|生效|击中|击破|击杀|部署|恢复|施加|触发|弹反|HIT/i.test(M) ? h = "hit" : t !== null && (h = t >= 0 ? "hit" : "miss");
  const i = A.match(/(?:\+\s*优(?:势)?\s*(\d+)|优(?:势)?\s*\+\s*(\d+))/), e = A.match(/(?:-\s*劣(?:势)?\s*(\d+)|劣(?:势)?\s*-\s*(\d+))/), f = i ? Math.max(1, me(i[1] || i[2], 1)) : e ? -Math.max(1, me(e[1] || e[2], 1)) : /优势|双骰取高|\bADV\b/i.test(A) ? 1 : /劣势|双骰取低|\bDIS\b/i.test(A) ? -1 : 0;
  return {
    raw: d,
    system: W,
    isAuto: O,
    dieSides: Y,
    naturalRoll: G,
    isNat20: F,
    isNat1: U,
    advantageDelta: f,
    total: Q,
    rollTotal: Q,
    vsType: B,
    targetVal: z,
    margin: t,
    outcome: h
  };
}
function ci(a) {
  const l = String(a ?? "").trim(), d = /^\s*\+/.test(l), M = /敌自伤|反伤|自伤/.test(l), A = [...l.matchAll(/([+-])?\s*(\d+)\s*([一-龥A-Za-z]{0,4})/g)];
  if (!A.length) return { total: 0, isPlusSign: d, isSelfReflect: M, parts: [] };
  let O = 0;
  const W = [];
  for (const Y of A) {
    const G = me(Y[2], 0);
    G > 0 && (O += G, W.push({ val: G, tag: (Y[3] || "").trim() }));
  }
  return { total: O, isPlusSign: d, isSelfReflect: M, parts: W };
}
function Qt(a) {
  const l = {
    shieldPoints: 0,
    vehiclePoints: 0,
    acBonus: 0,
    dcBonus: 0,
    debuffs: []
  };
  if (!qe(a)) return l;
  for (const [d, M] of Object.entries(a)) {
    if (M == null || M === "") continue;
    const A = String(M).trim(), O = `${d} ${A}`;
    if (/[（(]\s*护盾\s*[）)]/.test(O)) {
      const G = A.match(/(\d+)/);
      G && (l.shieldPoints += me(G[1], 0));
    }
    if (/[（(]\s*载具\s*[）)]/.test(O)) {
      const G = A.match(/(\d+)/);
      G && (l.vehiclePoints += me(G[1], 0));
    }
    const W = A.match(/AC\s*([+-]\s*\d+)/i);
    W != null && W[1] && (l.acBonus += me(W[1].replace(/\s+/g, ""), 0));
    const Y = A.match(/DC\s*([+-]\s*\d+)/i);
    if (Y != null && Y[1] && (l.dcBonus += me(Y[1].replace(/\s+/g, ""), 0)), /[（(]\s*负面\s*[）)]/.test(O)) {
      const G = A.match(/(-?\d+)\s*(?:HP|生命)\s*\/\s*(?:轮|回合)/i);
      l.debuffs.push({ name: d, dotPerTurn: G ? Math.abs(me(G[1], 0)) : 0 });
    }
  }
  return l;
}
function Cl(a) {
  const l = String(a ?? "").trim();
  if (!l) return { swarmState: "none", tags: [] };
  let d = "none";
  /围攻|列阵|齐射阵/.test(l) ? d = "siege" : /崩溃|溃散|溃退/.test(l) && (d = "collapsed");
  const A = l.split(/[·•,，、;；]+/).map((O) => O.trim()).filter(Boolean).map((O) => {
    const W = O.match(/(-?\d+)\s*(?:HP|生命)?\s*\/\s*(?:轮|回合)/i);
    let Y = "stance";
    W || /灼烧|燃烧|流血|中毒|剧毒|酸蚀|腐蚀|侵蚀/.test(O) ? Y = "dot" : /眩晕|麻痹|冻结|定身|束缚|倒地|濒死|昏迷|恐惧|混乱|缴械/.test(O) ? Y = "cc" : /围攻|列阵|强化|狂暴|充能|隐身|蓄力|护盾|援护|铁壁|专注|增益/.test(O) ? Y = "buff" : /崩溃|溃散|虚弱|破甲|易伤|减速|重伤/.test(O) && (Y = "debuff");
    const G = /毒|酸/.test(O) ? "毒" : /冰|冻/.test(O) ? "冰" : /雷|电/.test(O) ? "雷" : /暗|诅咒|恐/.test(O) ? "暗" : /火|灼|燃/.test(O) ? "火" : "无", F = G === "毒" ? "GREEN" : G === "冰" || G === "雷" ? "CYAN" : G === "暗" ? "VIOLET" : "RED";
    return { raw: O, kind: Y, dotDmg: W ? Math.abs(me(W[1], 0)) : 0, element: G, toneKey: F };
  });
  return { swarmState: d, tags: A };
}
function Yt(a, l = !1) {
  const d = String(a ?? "");
  return /史莱姆|软泥|黏液|胶质/.test(d) ? "slime" : /幽灵|亡灵|怨灵|死灵|巫妖|幽影|恶魔/.test(d) ? "spirit" : l || /装甲车|载具|炮台|魔像|构造|蒸汽|发条|齿轮|机关/.test(d) ? "mech" : /首领|BOSS|头目|统帅|巨龙|巨兽|霸主|魔王|领主/i.test(d) ? "boss" : /狼|虎|熊|犬|狮|虫|蛛|蛇|野兽|猎犬|鹰|禽|兽|哥布林|兽人/.test(d) ? "beast" : /重甲|板甲|铠甲|骑士|圣骑|铁壁|防爆|铁卫|重装|盾卫/.test(d) ? "armored" : /法|术|牧|祭司|巫|学者|弓手|游侠|斥候|刺客/.test(d) ? "agile" : "human";
}
function gi(a, l, d, M) {
  const A = M ?? {}, O = `${a || ""} ${l || ""}`.trim(), W = typeof A.indoor == "boolean" ? A.indoor : /(?:Site|Area|Sector|Zone|Lab|Wing|Facility)[-\s]?\w+|地牢|密室|大厅|酒馆|矿洞|教堂|营帐|室内|洞窟|遗迹深处|宫殿|长廊|房间|仓库|地下|塔内|堡内|收容|实验室|机房/i.test(
    O
  );
  let Y = A.atmo || "";
  !Y && d && (/夜|亥|子|丑|深夜|午夜|凌晨/i.test(d) ? Y = "night" : /黄昏|傍晚|暮|夕阳|酉/i.test(d) ? Y = "dusk" : /白昼|正午|清晨|上午|午后|巳|午/i.test(d) && (Y = "day"));
  const G = A.propStyle === "ruin" ? "ruins" : A.propStyle === "metro" ? "town" : A.propStyle || "";
  let F = G;
  !F && O && (/堡|城墙|王座|要塞|圣殿|教堂|宫殿|地牢|黑曜|塔/.test(O) ? F = "castle" : /林|森|树|荒野|丛林|沼泽|哨卡|营地/.test(O) ? F = "forest" : /山|雪|峰|峡谷|岩|崖|矿洞|洞窟|石阶|冰/.test(O) ? F = "mountain" : /(?:Site|Area|Sector|Lab|Wing|Facility)|镇|街|巷|酒馆|市集|关卡|广场|码|桥|村|城|收容/i.test(
    O
  ) ? F = "town" : /遗迹|废墟|祭坛|古墓|神庙|残垣|石碑/.test(O) && (F = "ruins"));
  const U = A.weather === "glitch" ? "dust" : A.weather || "";
  return {
    indoor: W,
    atmo: Y || "auto",
    biome: F || "auto",
    weather: U || "auto",
    propStyle: G
  };
}
function en(a) {
  const l = String(a ?? "").trim();
  if (!l) return { time: "", loc: "", weatherHint: "", raw: "" };
  const d = l.split(/[|｜]/).map((M) => M.trim()).filter(Boolean);
  return { time: d[0] || "", loc: d[1] || "", weatherHint: d[2] || "", raw: l };
}
const tn = /\s*[（(]\s*(?:友方|敌方|我方|中立|同伴|队友|主角方|敌军|敌人|怪物|首领|npc|ally|allies|foe|enemy|neutral|companion|player|boss)\s*[）)]\s*$/i;
function ei(a) {
  return String(a ?? "").replace(tn, "").trim();
}
function ln(a, l = "canonical") {
  const d = String(a ?? "").trim().toLowerCase();
  let M = "arcane";
  return d === "scifi" || d === "sci-fi" || d === "cyber" ? M = "scifi" : d === "realistic" || d === "grounded" || d === "low_magic" ? M = "grounded" : d === "mythic" || d === "legendary" ? M = "mythic" : (d === "fantasy" || d === "arcane" || d === "magic") && (M = "arcane"), l === "pack" ? M === "grounded" || M === "scifi" ? "realistic" : "fantasy" : l === "character" ? M === "grounded" || M === "scifi" ? "grounded" : "arcane" : M;
}
function Zt(a, l) {
  const d = qe(a) ? a : {}, M = (l == null ? void 0 : l.meta) ?? {}, A = String(d.target || M.name || "未知角色").trim(), O = String(d.coreName || A.split(/[·•(（]/)[0] || A), W = ei(O) || A, Y = String(d.camp || M.camp || "").trim(), G = String(d.role || M.role || "").trim(), F = String(d.panel || "").trim(), U = Array.isArray(d.keywords) ? d.keywords.map((Z) => String(Z ?? "").trim()).filter(Boolean) : [], Q = [];
  if (Array.isArray(d.details)) {
    for (const Z of d.details)
      if (qe(Z)) {
        const j = String(Z.k ?? "").trim(), $ = String(Z.v ?? "").trim();
        j && Q.push({ k: j, v: $ });
      }
  }
  const B = !!(M.isEnemy || /敌|反派|首领|魔王|仇敌|威胁/.test(`${Y} ${G}`)), z = `${A} ${Y} ${G} ${F} ${U.join(" ")} ${Q.map((Z) => Z.v).join(" ")}`;
  let t = "heroic";
  return /首领|BOSS|魔王|领主|霸主|统帅/i.test(z) ? t = "boss" : /暗影|刺客|盗贼|黑市|谍报|潜行|幽影/.test(z) ? t = "shadow" : /赛博|义体|机甲|收容|Site-|科技|黑客/i.test(z) ? t = "cyber" : /诡秘|邪神|巫妖|亡灵|诅咒|秘教|深渊|占卜/.test(z) ? t = "occult" : /侦探|警长|佣兵|酒馆|荒野|灰衣|冷峻/.test(z) && (t = "noir"), { target: A, coreName: W, camp: Y, role: G, panel: F, keywords: U, details: Q, isEnemy: B, variant: t };
}
const nn = /\([^)]*[+*][^)]*\)[+*?{]|[+*]{2,}|(?:\.\*){3,}|\{\s*\d{3,}/;
function on(a) {
  const l = String(a ?? "").trim().slice(0, 160);
  if (!l) return /(?!)/;
  if (!nn.test(l))
    try {
      return new RegExp(l, "i");
    } catch {
    }
  const d = l.split("|").map((M) => M.trim()).filter(Boolean).slice(0, 24).map((M) => M.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return d.length ? new RegExp(d.join("|"), "i") : /(?!)/;
}
function Rt(a, l, d, M, A, O, W) {
  if (M < 2 || A < 2 || W <= 0) return;
  const Y = [
    [1, W * 0.28],
    [0.72, W * 0.48],
    [0.44, W * 0.78]
  ];
  a.save();
  for (const [G, F] of Y) {
    const U = Math.max(2, Math.round(M * G)), Q = Math.max(1, Math.round(A * G));
    a.fillStyle = ct(O, F);
    for (let B = -Q; B <= Q; B++) {
      const z = B / Math.max(1, Q), t = Math.round(U * Math.sqrt(Math.max(0, 1 - z * z)));
      t > 0 && a.fillRect(Math.round(l) - t, Math.round(d) + B, t * 2, 1);
    }
  }
  a.restore();
}
function Ri(a, l, d, M, A, O, W = 1) {
  let Y = Math.round(l), G = Math.round(d);
  const F = Math.round(M), U = Math.round(A), Q = Math.abs(F - Y), B = Math.abs(U - G), z = Y < F ? 1 : -1, t = G < U ? 1 : -1;
  let Z = Q - B;
  for (a.fillStyle = O; a.fillRect(Y, G, W, W), !(Y === F && G === U); ) {
    const j = 2 * Z;
    j > -B && (Z -= B, Y += z), j < Q && (Z += Q, G += t);
  }
}
function an(a, l, d, M, A, O, W = 1) {
  let Y = Math.round(l), G = Math.round(d);
  const F = Math.round(M), U = Math.round(A), Q = Math.abs(F - Y), B = Math.abs(U - G), z = Y < F ? 1 : -1, t = G < U ? 1 : -1, Z = Math.floor(W / 2);
  let j = Q - B;
  for (a.fillStyle = O; a.fillRect(Y - Z, G - Z, W, W), !(Y === F && G === U); ) {
    const $ = 2 * j;
    $ > -B && (j -= B, Y += z), $ < Q && (j += Q, G += t);
  }
}
function sn(a, l, d, M, A, O, W, Y, G, F = 1) {
  const U = yi(Y);
  let Q = l, B = d;
  const z = M - l, t = A - d, Z = Math.hypot(z, t) || 1, j = -t / Z, $ = z / Z;
  for (let K = 1; K <= O; K++) {
    const h = K / O, i = K === O ? 0 : (U() - 0.5) * 2 * W, e = Math.round(l + z * h + j * i), f = Math.round(d + t * h + $ * i);
    Ri(a, Q, B, e, f, G, F), Q = e, B = f;
  }
}
function rn(a, l, d, M, A, O = null) {
  const W = Math.round(l), Y = Math.round(d), G = Math.max(1, Math.round(M));
  O && (a.fillStyle = O, a.fillRect(W - G - 1, Y - 1, G * 2 + 3, 3), a.fillRect(W - 1, Y - G - 1, 3, G * 2 + 3)), a.fillStyle = A, a.fillRect(W - G, Y, G * 2 + 1, 1), a.fillRect(W, Y - G, 1, G * 2 + 1), G >= 3 && a.fillRect(W - 1, Y - 1, 3, 3);
}
function cn(a, l, d, M, A, O, W, Y = null) {
  const G = Math.round(l), F = Math.round(d), U = Math.max(1, Math.round(M));
  for (let Q = -U; Q <= U; Q++) {
    const B = U - Math.abs(Q);
    a.fillStyle = A.K0, a.fillRect(G - B - 1, F + Q, B * 2 + 3, 1), a.fillStyle = Y && Math.abs(Q) < U * 0.5 ? Y : Q <= 0 ? O : W || O, a.fillRect(G - B, F + Q, B * 2 + 1, 1);
  }
}
function fn(a, l, d, M, A, O, W) {
  const Y = Math.max(2, Math.round(M)), G = Y * Y, F = Math.round(l), U = Math.round(d), Q = Bt(Math.round(A * 15), 0, 15);
  if (Q <= 1) return;
  const B = Q * 0.45;
  for (let z = -Y; z <= Y; z++) {
    const t = U + z, Z = z * z, j = Vt[(t % 4 + 4) % 4];
    if (!j) continue;
    let $ = null, K = 0, h = 0;
    const i = () => {
      $ && h > 0 && (a.fillStyle = $, a.fillRect(K, t, h, 1)), $ = null, h = 0;
    };
    for (let e = -Y; e <= Y; e++) {
      let f = null;
      if (e * e + Z <= G) {
        const o = j[((F + e) % 4 + 4) % 4] ?? 16;
        o < Q && (f = z < 0 && o < B ? O : W);
      }
      f === $ ? f && h++ : (i(), f && ($ = f, K = F + e, h = 1));
    }
    i();
  }
}
function hn(a, l, d, M, A, O, W, Y) {
  if (O <= 0 || O >= 1) return;
  const G = xi(O), F = 1 - O, U = Math.max(4, Math.round(M * (0.25 + 0.75 * G))), Q = Math.max(2, Math.round(A * (0.25 + 0.75 * G))), B = Math.round(l), z = Math.round(d), t = Math.max(20, Math.round((U + Q) * 2.2)), Z = Math.round(F * 16);
  for (let j = 0; j < t; j++) {
    const $ = j / t * Math.PI * 2, K = Math.round(B + Math.cos($) * U), h = Math.round(z + Math.sin($) * Q), i = Vt[(h % 4 + 4) % 4];
    if (i && (i[(K % 4 + 4) % 4] ?? 0) >= Z) continue;
    const e = Math.sin($) > 0;
    a.fillStyle = W.K0, a.fillRect(K, h + 1, 2, 1), a.fillStyle = e && O < 0.55 ? W.K3 : e ? Y.hi : Y.mid, a.fillRect(K, h, e ? 2 : 1, 1);
  }
}
function dn(a, l, d, M, A, O, W = 1) {
  const Y = Bi[l] || Bi.relic;
  if (!Y) return;
  const G = {
    K: A.K0,
    W: A.K3,
    G: A.K2,
    A: O.mid,
    H: O.hi
  }, F = Math.max(1, Math.round(W)), U = Math.round(d), Q = Math.round(M);
  for (let B = 0; B < Y.length; B++) {
    const z = Y[B];
    if (z)
      for (let t = 0; t < z.length; t++) {
        const Z = z[t], j = Z ? G[Z] : void 0;
        j && (a.fillStyle = j, a.fillRect(U + t * F, Q + B * F, F, F));
      }
  }
}
function un(a, l, d, M, A, O, W = "center", Y = '800 10px "JetBrains Mono","PingFang SC",monospace', G = 2.6, F = null) {
  l && (a.save(), a.font = Y, a.textAlign = W, a.textBaseline = "middle", a.lineJoin = "round", a.strokeStyle = O, a.lineWidth = G, F ? (a.strokeText(l, d, M, F), a.fillStyle = A, a.fillText(l, d, M, F)) : (a.strokeText(l, d, M), a.fillStyle = A, a.fillText(l, d, M)), a.restore());
}
function mn(a, l, d, M = null, A = null) {
  if (!l) return;
  a.save(), a.font = '800 8.5px "JetBrains Mono",monospace';
  let O = String(l);
  const W = typeof A == "number" && Number.isFinite(A) && A >= 24, Y = W ? Math.max(12, Math.floor(A - 8)) : null;
  let G = Math.ceil(a.measureText(O).width);
  if (Y !== null && G > Y) {
    let U = 1, Q = O.length;
    for (; U < Q; ) {
      const B = U + Q + 1 >> 1;
      a.measureText(`${O.slice(0, B)}…`).width <= Y ? U = B : Q = B - 1;
    }
    O = `${O.slice(0, Math.max(1, U))}…`, G = Math.min(Y, Math.ceil(a.measureText(O).width));
  }
  const F = W && A !== null ? Math.min(Math.floor(A), G + 8) : G + 8;
  a.fillStyle = d.K0, a.fillRect(4, 4, F, 12), a.strokeStyle = M ? M.mid : d.K2, a.lineWidth = 1, a.strokeRect(4.5, 4.5, F - 1, 11), a.fillStyle = M ? M.hi : d.K3, a.textAlign = "left", a.textBaseline = "middle", Y !== null ? a.fillText(O, 8, 10.5, Y) : a.fillText(O, 8, 10.5), a.restore();
}
function yn(a, l, d, M, A, O, W) {
  const Y = Al[l];
  if (!Y) return;
  const G = Math.round(d), F = Math.round(M);
  for (let U = 0; U < 5; U++) {
    const Q = Y[U];
    if (Q)
      for (let B = 0; B < 5; B++)
        Q[B] === "1" && (a.fillStyle = W, a.fillRect(G + B - 1, F + U, 3, 1), a.fillRect(G + B, F + U - 1, 1, 3));
  }
  for (let U = 0; U < 5; U++) {
    const Q = Y[U];
    if (Q)
      for (let B = 0; B < 5; B++)
        Q[B] === "1" && (a.fillStyle = U <= 1 ? A : O, a.fillRect(G + B, F + U, 1, 1));
  }
}
function bi(a, l, d, M, A, O, W, Y = 1, G = "center") {
  var Z, j;
  const F = String(l || "").toUpperCase(), U = Math.max(1, Math.round(Y)), Q = mi(F, U), B = Math.round(G === "left" ? d : G === "right" ? d - Q : d - Q / 2), z = Math.round(M - 5 * U / 2);
  a.fillStyle = W;
  let t = B;
  for (let $ = 0; $ < F.length; $++) {
    const K = F[$] ?? "", h = Ii[K];
    if (!h) {
      t += 4 * U;
      continue;
    }
    for (let i = 0; i < 5; i++) {
      const e = h[i];
      if (e) {
        for (let f = 0; f < e.length; f++)
          if (e[f] === "1") {
            const o = t + f * U, n = z + i * U;
            a.fillRect(o - 1, n, U + 2, U), a.fillRect(o, n - 1, U, U + 2), a.fillRect(o + 1, n + 1, U, U);
          }
      }
    }
    t += ((((Z = h[0]) == null ? void 0 : Z.length) ?? 3) + 1) * U;
  }
  t = B;
  for (let $ = 0; $ < F.length; $++) {
    const K = F[$] ?? "", h = Ii[K];
    if (!h) {
      t += 4 * U;
      continue;
    }
    for (let i = 0; i < 5; i++) {
      const e = h[i];
      if (e)
        for (let f = 0; f < e.length; f++)
          e[f] === "1" && (a.fillStyle = i <= 1 ? A : O, a.fillRect(t + f * U, z + i * U, U, U));
    }
    t += ((((j = h[0]) == null ? void 0 : j.length) ?? 3) + 1) * U;
  }
}
function Mn(a, l, d, M, A, O, W) {
  if (A <= 0) return;
  const Y = Bt(A, 0, 1), G = mi(l, 1) + 10, F = 11, U = Math.round(d - G / 2), Q = Math.round(M - F / 2 - (1 - Zi(Math.min(1, Y * 2.5))) * 4);
  a.fillStyle = O.K0, a.fillRect(U - 1, Q - 1, G + 2, F + 2), a.fillStyle = O.K1, a.fillRect(U, Q, G, F), a.fillStyle = W.mid, a.fillRect(U, Q, G, 1), a.fillRect(U, Q + F - 1, G, 1), a.fillRect(U, Q, 2, F), a.fillRect(U + G - 2, Q, 2, F), a.fillStyle = O.K0, a.fillRect(U + 2, Q + 1, G - 4, F - 2), bi(a, l, d, Q + 5.5, O.K3, W.hi, O.K0, 1, "center");
}
const Sn = 8;
function gn(a) {
  const { prefs: l, normalizePaletteId: d, cache: M } = a, { createOffscreen: A, releaseCanvas: O, fillBayer: W, fillBayerBand: Y } = M, G = /* @__PURE__ */ new Map();
  function F() {
    for (const B of G.values()) O(B);
    G.clear();
  }
  function U(B, z, t, Z, j, $, K, h) {
    const e = `${d(h || l.paletteId)}|${t}|${Z}|${j ? "in" : "out"}|${$ & 255}|${B}x${z}`, f = G.get(e);
    if (f)
      return G.delete(e), G.set(e, f), f;
    const o = A(B, z);
    if (!o) return null;
    const n = o.getContext("2d", { alpha: !1 });
    if (!n) return null;
    n.imageSmoothingEnabled = !1;
    const I = yi($ ^ 4922777), D = Bl(K, t, Z), { atmoKey: m, biomeKey: T, atmo: c, biome: s } = D, g = m === "night" ? 0.46 : m === "war" ? 0.34 : m === "dusk" ? 0.24 : 0.08, r = m === "night" || m === "war" ? c.skyMid : m === "dusk" ? c.skyLow : c.skyGlow, u = c.groundTint || c.skyMid, w = m === "night" ? 0.48 : m === "war" ? 0.36 : m === "dusk" ? 0.24 : 0.12, E = m === "night" ? 0.26 : m === "war" ? 0.2 : 0.08, b = {
      midDark: rt(s.midDark, r, g),
      midBase: rt(s.midBase, r, g),
      midHi: rt(
        s.midHi,
        m === "day" ? c.skyGlow : r,
        m === "day" ? 0.14 : g * 0.85
      ),
      accent: rt(s.accent, r, E),
      accentHi: rt(s.accentHi, c.skyGlow, m === "night" ? 0.16 : 0.22),
      groundA: rt(s.groundA, u, w),
      groundB: rt(s.groundB, u, w),
      groundLine: rt(s.groundLine, c.vigTint || K.K0, m === "night" ? 0.55 : 0.35),
      groundHi: rt(
        s.groundHi,
        m === "day" ? c.skyGlow : r,
        m === "day" ? 0.22 : w * 0.7
      )
    }, N = Math.round(z * 0.44), p = K.OUTLINE.ink || K.K0, k = [], R = m === "night" || m === "dusk" || m === "war";
    let y = Math.round(B * 0.74);
    if (j) {
      const S = rt(b.midDark, c.vigTint || p, 0.48), _ = rt(b.midBase, c.vigTint || p, 0.36);
      n.fillStyle = S, n.fillRect(0, 0, B, N), Y(n, 0, 4, B, N - 4, 2, 12, _, 5), n.fillStyle = p, n.fillRect(0, 0, B, 5), n.fillStyle = b.midBase, n.fillRect(0, 1, B, 3), n.fillStyle = b.midHi, n.fillRect(0, 4, B, 1);
      const X = Math.max(30, Math.round(B / Math.max(4, Math.round(B / 40))));
      for (let V = Math.round(X * 0.45); V < B; V += X) {
        const q = V + (X >> 1);
        if (q < B - 8) {
          const x = Math.max(10, Math.round(N * 0.56)), P = Math.max(7, N - x - 3);
          n.fillStyle = p, n.fillRect(q - 6, P - 1, 12, x + 2), n.fillStyle = rt(c.skyMid, c.skyGlow, 0.35), n.fillRect(q - 5, P + 1, 10, x - 1), n.fillStyle = c.skyGlow, n.fillRect(q - 4, P + 2, 8, Math.max(2, Math.round(x * 0.35))), n.fillStyle = b.midDark, n.fillRect(q, P, 1, x), n.fillRect(q - 5, P + Math.round(x * 0.48), 10, 1);
          const H = Math.min(N - 6, P + x - 3);
          Rt(n, q, H, 10, 7, c.light, 0.24), n.fillStyle = p, n.fillRect(q - 1, H + 2, 3, 4), n.fillStyle = c.light, n.fillRect(q - 2, H - 1, 5, 3), n.fillStyle = c.lightCore, n.fillRect(q - 1, H - 2, 3, 2), k.push({ x: q, rx: 15, ry: 6, alpha: 0.22 });
        }
        n.fillStyle = p, n.fillRect(V - 5, 4, 10, N - 4), n.fillStyle = b.midDark, n.fillRect(V - 4, 5, 8, N - 5), n.fillStyle = b.midBase, n.fillRect(V - 3, 5, 5, N - 5), n.fillStyle = b.midHi, n.fillRect(V - 3, 5, 2, N - 5), n.fillStyle = b.midHi, n.fillRect(V - 5, 6, 10, 2), n.fillStyle = b.midBase, n.fillRect(V - 5, N - 4, 10, 3);
      }
    } else {
      const S = Math.max(4, Math.round(N * 0.36)), _ = Math.max(4, Math.round(N * 0.72));
      if (n.fillStyle = c.skyTop, n.fillRect(0, 0, B, N), Y(
        n,
        0,
        Math.max(0, S - 4),
        B,
        Math.max(6, _ - S + 6),
        2,
        15,
        c.skyMid,
        6
      ), n.fillStyle = c.skyMid, n.fillRect(0, _, B, Math.max(1, N - _)), Y(
        n,
        0,
        Math.max(2, _ - 5),
        B,
        Math.max(6, N - _ + 5),
        2,
        15,
        c.skyLow,
        6
      ), Y(
        n,
        0,
        Math.max(4, N - Math.round(N * 0.34)),
        B,
        Math.max(4, Math.round(N * 0.34)),
        1,
        10,
        c.skyGlow,
        5
      ), m === "night") {
        const H = Math.max(14, Math.round(B * 0.09));
        for (let C = 0; C < H; C++) {
          const ie = (C * 41 + $ % 53 * 3) % B, v = 2 + (C * 17 + $ % 19 * 5) % Math.max(4, N - 10);
          n.fillStyle = C % 5 === 0 ? c.lightCore : C % 2 === 0 ? c.farRim : c.cloudHi, n.fillRect(ie, v, 1, 1);
        }
        y = Math.round(B * (0.74 + ($ % 11 - 5) * 0.015));
        const J = Math.max(6, Math.round(N * 0.28));
        Rt(n, y, J, 12, 9, c.farRim, 0.22), n.fillStyle = c.lightCore, n.fillRect(y - 2, J - 3, 5, 6), n.fillRect(y - 3, J - 2, 7, 4), n.fillStyle = c.skyTop, n.fillRect(y, J - 3, 4, 5), n.fillRect(y + 1, J - 2, 3, 3);
      } else if (m === "day" || m === "dusk") {
        const H = Math.max(3, Math.round(B / 68));
        for (let J = 0; J < H; J++) {
          const C = Math.round((J + 0.35 + I() * 0.3) / H * B), ie = Math.max(4, Math.round(N * (0.2 + I() * 0.34))), v = 16 + Math.floor(I() * 16), ee = 4 + Math.floor(I() * 3);
          n.fillStyle = c.cloudLo, n.fillRect(C - (v >> 1), ie + 1, v, ee), n.fillStyle = c.cloudHi, n.fillRect(C - (v >> 1) + 2, ie, v - 4, Math.max(2, ee - 1)), n.fillRect(C - (v >> 2), ie - 2, Math.max(6, v >> 1), 3);
        }
        if (m === "dusk") {
          const J = Math.round(B * 0.72), C = Math.max(8, N - 8);
          Rt(n, J, C, 18, 9, c.skyGlow, 0.26), n.fillStyle = c.lightCore, n.fillRect(J - 4, C - 3, 8, 5);
        }
      } else if (m === "war")
        for (let H = 0; H < 4; H++) {
          const J = Math.round((H + 0.25) / 4 * B + (I() - 0.5) * 14), C = Math.max(5, Math.round(N * (0.24 + I() * 0.34))), ie = 20 + Math.floor(I() * 14);
          Rt(n, J, C + 3, ie >> 1, 5, c.cloudLo, 0.42), Rt(n, J + 2, C + 5, (ie >> 1) - 3, 3, c.cloudHi, 0.25);
        }
      const X = $ % 17 * 0.37, V = $ % 23 * 0.29, q = Math.max(7, Math.round(N * 0.48)), x = Math.max(5, Math.round(N * 0.32));
      for (let H = 0; H < B; H++) {
        const J = H / Math.max(1, B), C = Math.sin(J * 6.2 + X) * 0.45 + Math.sin(J * 14.5 + X * 1.7) * 0.32 + Math.cos(J * 23 + V) * 0.16, ie = Math.max(3, Math.round((0.48 + C * 0.42) * q)), v = N - ie;
        n.fillStyle = c.far1, n.fillRect(H, v, 1, ie), (H & 1) === 0 && ie > 5 && (n.fillStyle = c.farRim, n.fillRect(H, v, 1, 1));
        const ee = Math.sin(J * 8.4 + V + 1.2) * 0.45 + Math.cos(J * 19 + X) * 0.35, oe = Math.max(2, Math.round((0.44 + ee * 0.44) * x)), ce = N - oe;
        n.fillStyle = c.far2, n.fillRect(H, ce, 1, oe);
      }
      n.fillStyle = ct(c.haze, 0.14), n.fillRect(0, Math.max(0, N - 8), B, 8), n.fillStyle = ct(c.haze, 0.2), n.fillRect(0, Math.max(0, N - 4), B, 4);
      const P = T === "forest" ? Math.max(9, Math.min(16, Math.round(B / 18))) : Math.max(5, Math.min(10, Math.round(B / 28)));
      if (T === "forest")
        for (let H = 0; H < B; H += 4) {
          const J = 4 + (H * 7 + $) % 5;
          n.fillStyle = b.midDark, n.fillRect(H, N - J, 5, J), n.fillStyle = b.midBase, n.fillRect(H, N - J, 3, Math.max(2, J - 2));
        }
      for (let H = 0; H < P; H++) {
        const J = Math.round(
          (H + 0.5) / P * B + (I() - 0.5) * (T === "forest" ? 7 : 10)
        ), C = Math.max(
          10,
          Math.round(N * (T === "forest" ? 0.44 + I() * 0.38 : 0.34 + I() * 0.4))
        );
        if (T === "town") {
          const ie = 13 + Math.floor(I() * 8), v = J - (ie >> 1), ee = N - C;
          n.fillStyle = b.midDark, n.fillRect(v - 1, ee, ie + 2, C), n.fillStyle = b.midBase, n.fillRect(v, ee, ie, C), n.fillStyle = b.midHi, n.fillRect(v, ee, Math.max(2, Math.round(ie * 0.35)), C), n.fillStyle = b.midDark, n.fillRect(v, ee + Math.round(C * 0.48), ie, 1), n.fillRect(v + (ie >> 1), ee, 1, C);
          const oe = Math.min(7, Math.max(4, Math.round(ie * 0.38)));
          for (let ce = 0; ce < oe; ce++) {
            const ne = Math.max(2, ie + 2 - ce * 2);
            n.fillStyle = ce < oe - 1 ? b.accent : b.accentHi, n.fillRect(J - (ne >> 1), ee - ce, ne, 1), ne > 4 && (n.fillStyle = b.accentHi, n.fillRect(J - (ne >> 1), ee - ce, Math.max(2, ne >> 2), 1));
          }
          for (let ce = ee + 3; ce < N - 3; ce += 5)
            for (const ne of [-3, 2]) {
              const fe = J + ne;
              if (fe <= v || fe + 2 >= v + ie) continue;
              const Re = R && (H + ce & 1) === 0;
              n.fillStyle = b.midDark, n.fillRect(fe - 1, ce - 1, 4, 4), n.fillStyle = Re ? c.light : c.far2, n.fillRect(fe, ce, 2, 2), Re && (n.fillStyle = c.lightCore, n.fillRect(fe, ce, 1, 1));
            }
          if (H % 2 === 0) {
            const ce = v + ie + 2;
            ce < B - 4 && (n.fillStyle = p, n.fillRect(ce, N - 10, 1, 10), n.fillStyle = b.midHi, n.fillRect(ce, N - 10, 2, 1), R ? (Rt(n, ce + 1, N - 8, 9, 6, c.light, 0.25), n.fillStyle = c.light, n.fillRect(ce, N - 9, 2, 2), n.fillStyle = c.lightCore, n.fillRect(ce, N - 9, 1, 1), k.push({ x: ce + 1, rx: 14, ry: 6, alpha: 0.22 })) : (n.fillStyle = c.light, n.fillRect(ce, N - 9, 2, 2)));
          }
        } else if (T === "forest") {
          const ie = Math.max(5, Math.round(C * 0.28)), v = C > 20 ? 5 : 4;
          n.fillStyle = b.accent, n.fillRect(J - 1, N - ie, 3, ie), n.fillStyle = b.accentHi, n.fillRect(J - 1, N - ie, 1, ie);
          for (let ee = 0; ee < v; ee++) {
            const oe = Math.max(4, Math.round(18 - ee * 3.1) + H % 2 * 2), ce = N - ie - ee * 4, ne = J - (oe >> 1);
            n.fillStyle = b.midDark, n.fillRect(ne, ce - 3, oe, 4), n.fillStyle = b.midBase, n.fillRect(ne + 1, ce - 4, Math.max(2, oe - 2), 3), n.fillStyle = b.midHi, n.fillRect(ne + 1, ce - 4, Math.max(2, Math.round(oe * 0.44)), 2);
          }
          if (R && (H === 2 || H === P - 3)) {
            const ee = J + 4;
            ee > 10 && ee < B - 10 && (Rt(n, ee, N - 3, 13, 8, c.light, 0.28), n.fillStyle = b.accent, n.fillRect(ee - 2, N - 1, 5, 2), n.fillStyle = c.light, n.fillRect(ee - 2, N - 4, 4, 3), n.fillStyle = c.lightCore, n.fillRect(ee - 1, N - 5, 2, 3), k.push({ x: ee, rx: 18, ry: 7, alpha: 0.26 }));
          }
        } else if (T === "mountain") {
          const ie = 10 + Math.floor(I() * 8);
          for (let v = 0; v < C; v++) {
            const ee = v / Math.max(1, C), oe = Math.max(2, Math.round(ee * ie * 2)), ce = J - (oe >> 1);
            n.fillStyle = b.midDark, n.fillRect(ce, N - C + v, oe, 1);
            const ne = Math.max(1, Math.round(oe * 0.48));
            n.fillStyle = ee < 0.38 ? b.accentHi : b.midBase, n.fillRect(ce, N - C + v, ne, 1), ee < 0.32 && oe > 3 && (n.fillStyle = b.accent, n.fillRect(ce + ne, N - C + v, Math.max(1, Math.round(oe * 0.22)), 1));
          }
          H % 2 === 1 && (n.fillStyle = b.midDark, n.fillRect(J - 5, N - 4, 1, 4), n.fillRect(J + 4, N - 4, 1, 4), n.fillStyle = b.midHi, n.fillRect(J - 6, N - 3, 12, 1)), R && H === Math.floor(P / 2) && (Rt(n, J, N - 3, 11, 7, c.light, 0.24), n.fillStyle = c.light, n.fillRect(J - 1, N - 3, 3, 2), n.fillStyle = c.lightCore, n.fillRect(J, N - 4, 1, 2), k.push({ x: J, rx: 15, ry: 6, alpha: 0.22 }));
        } else if (T === "castle") {
          const ie = 16 + H % 2 * 4, v = J - (ie >> 1), ee = N - C;
          n.fillStyle = b.midDark, n.fillRect(v - 1, ee, ie + 2, C), n.fillStyle = b.midBase, n.fillRect(v, ee, ie, C), n.fillStyle = b.midHi, n.fillRect(v, ee, 3, C), n.fillRect(v, ee, ie, 1), n.fillStyle = b.midDark;
          for (let oe = ee + 4; oe < N - 1; oe += 4) n.fillRect(v, oe, ie, 1);
          for (let oe = v; oe < v + ie - 2; oe += 5)
            n.fillStyle = b.midBase, n.fillRect(oe, ee - 3, 3, 3), n.fillStyle = b.midHi, n.fillRect(oe, ee - 3, 3, 1);
          if (H % 2 === 0)
            n.fillStyle = b.accent, n.fillRect(J - 2, ee + 3, 5, Math.min(9, C - 4)), n.fillStyle = b.accentHi, n.fillRect(J - 1, ee + 3, 2, Math.min(7, C - 6));
          else {
            const oe = ee - 3;
            n.fillStyle = p, n.fillRect(J - 2, oe, 5, 3), Rt(n, J, oe - 2, 11, 7, c.light, R ? 0.28 : 0.14), n.fillStyle = c.light, n.fillRect(J - 1, oe - 2, 3, 2), n.fillStyle = c.lightCore, n.fillRect(J, oe - 3, 1, 2), k.push({ x: J, rx: 16, ry: 6, alpha: R ? 0.24 : 0.1 });
          }
        } else {
          const ie = 7 + H % 3 * 2, v = J - (ie >> 1), ee = N - C;
          n.fillStyle = b.midDark, n.fillRect(v - 1, ee, ie + 2, C), n.fillStyle = b.midBase, n.fillRect(v, ee, ie, C), n.fillStyle = b.midHi, n.fillRect(v, ee, 2, C), n.fillStyle = c.skyLow, n.fillRect(v + ie - 2, ee, 3, 2), n.fillStyle = b.accent, n.fillRect(v, ee + 1, ie - 1, 2), n.fillRect(v + 1, ee + 3, 2, Math.min(7, C - 4)), n.fillStyle = b.accentHi, n.fillRect(v, ee + 1, Math.max(2, ie - 3), 1), n.fillStyle = b.midHi, n.fillRect(v - 1, N - 2, ie + 2, 2), R && H % 3 === 1 && (Rt(n, J, N - 4, 10, 6, c.light, 0.24), n.fillStyle = c.light, n.fillRect(J - 1, N - 4, 2, 2), n.fillStyle = c.lightCore, n.fillRect(J, N - 4, 1, 1), k.push({ x: J, rx: 14, ry: 5, alpha: 0.2 }));
        }
      }
    }
    const L = z - N;
    if (n.fillStyle = b.groundA, n.fillRect(0, N, B, L), Y(
      n,
      0,
      N + Math.round(L * 0.48),
      B,
      Math.max(4, Math.round(L * 0.52)),
      2,
      10,
      b.groundB,
      5
    ), T === "forest" && !j) {
      const S = Math.round(B * 0.42), _ = Math.round(B * 0.72), X = rt(b.groundB, b.accent, 0.22), V = rt(b.groundA, b.groundLine, 0.35);
      for (let q = 1; q < L - 2; q++) {
        const x = q / Math.max(1, L), P = Math.round(vi(S, _, x) * 0.5), H = Math.round(Math.sin(x * 2.8 + ($ & 7)) * 3), J = Math.round(B * 0.5 + H - P);
        if (n.fillStyle = V, n.fillRect(J - 1, N + q, P * 2 + 2, 1), n.fillStyle = X, n.fillRect(J, N + q, P * 2, 1), q % 4 === 0) {
          n.fillStyle = b.groundHi;
          const C = Math.max(2, J - 8 - q % 7), ie = Math.min(B - 6, J + P * 2 + 3 + q % 6);
          n.fillRect(C, N + q, 3, 1), n.fillRect(C + 1, N + q - 1, 1, 1), n.fillRect(ie, N + q, 3, 1), n.fillRect(ie + 1, N + q - 1, 1, 1);
        }
        if (q % 6 === 2) {
          n.fillStyle = b.groundLine;
          const C = Math.round(J + (q * 19 + $) % Math.max(8, P * 2 - 4));
          n.fillRect(C, N + q, 2, 1);
        }
      }
    } else if (T === "mountain" && !j)
      for (let S = 0, _ = N + 4; _ < z - 3; S++, _ += 4 + S * 2) {
        n.fillStyle = b.groundLine, n.fillRect(0, _, B, 1);
        for (let X = (S * 13 + $ % 11) % 24; X < B; X += 26)
          n.fillStyle = ct(b.groundHi, 0.36), n.fillRect(X, _ + 1, 11, Math.min(2, z - _ - 3)), n.fillStyle = ct(b.groundHi, 0.52), n.fillRect(X + 2, _ + 1, 6, 1);
      }
    else {
      let S = 4, _ = 0;
      for (let X = N + 4; X < z - 3; X += S) {
        const V = Math.min(11, S + (_ < 3 ? 2 : 1));
        n.fillStyle = b.groundLine, n.fillRect(0, X, B, 1), X + 1 < z - 3 && (n.fillStyle = ct(b.groundHi, 0.24), n.fillRect(0, X + 1, B, 1));
        const q = 14 + _ * 5, x = _ & 1 ? q >> 1 : 0, P = Math.min(V - 1, z - 3 - X);
        for (let H = x; H < B; H += q)
          n.fillStyle = b.groundLine, n.fillRect(H, X + 1, 1, Math.max(1, P)), (H + _ * 7 + $) % 5 === 0 && P > 1 && (n.fillStyle = ct(b.groundHi, 0.16), n.fillRect(H + 2, X + 1, Math.min(q - 3, B - H - 2), Math.max(1, P - 1)));
        S = V, _++;
      }
    }
    n.fillStyle = ct(c.haze, 0.22), n.fillRect(0, N, B, 2), n.fillStyle = ct(c.haze, 0.11), n.fillRect(0, N + 2, B, 3);
    for (const S of k)
      Rt(n, S.x, N + 5, S.rx, S.ry, c.light, S.alpha), Rt(
        n,
        S.x,
        N + 4,
        Math.max(4, Math.round(S.rx * 0.45)),
        Math.max(2, Math.round(S.ry * 0.45)),
        c.lightCore,
        S.alpha * 0.85
      );
    if (!j && c.beam) {
      n.save();
      const S = m === "night" ? c.farRim : m === "war" ? c.light : c.skyGlow, _ = m === "day" || m === "dusk" ? 0.11 : 0.08, X = m === "night" ? [{ x: y - 6, w: Math.max(12, Math.round(B * 0.09)) }] : m === "day" ? [
        { x: Math.round(B * 0.26), w: Math.max(11, Math.round(B * 0.085)) },
        { x: Math.round(B * 0.64), w: Math.max(12, Math.round(B * 0.095)) }
      ] : [{ x: Math.round(B * 0.62), w: Math.max(12, Math.round(B * 0.1)) }];
      for (const V of X) {
        const q = n.createLinearGradient(0, 0, 0, z - 4);
        q.addColorStop(0, ct(S, _ * 0.65)), q.addColorStop(0.45, ct(S, _)), q.addColorStop(1, ct(S, 0));
        const x = Math.round(z * 0.34);
        n.fillStyle = q, n.beginPath(), n.moveTo(V.x - 3, 0), n.lineTo(V.x + V.w + 3, 0), n.lineTo(V.x + V.w + 3 - x, z - 4), n.lineTo(V.x - 3 - x, z - 4), n.closePath(), n.fill();
        const P = n.createLinearGradient(0, 0, 0, z - 6);
        P.addColorStop(0, ct(S, _ * 0.55)), P.addColorStop(0.4, ct(S, _ * 0.75)), P.addColorStop(1, ct(S, 0)), n.fillStyle = P, n.beginPath(), n.moveTo(V.x + 2, 0), n.lineTo(V.x + V.w - 2, 0), n.lineTo(V.x + V.w - 2 - x, z - 6), n.lineTo(V.x + 2 - x, z - 6), n.closePath(), n.fill();
      }
      n.restore();
    }
    if (n.fillStyle = b.groundLine, n.fillRect(0, z - 3, B, 3), n.fillStyle = rt(b.groundHi, b.groundA, 0.5), n.fillRect(0, z - 3, B, 1), G.size >= Sn) {
      const S = G.keys().next().value;
      S !== void 0 && (O(G.get(S)), G.delete(S));
    }
    return G.set(e, o), o;
  }
  function Q(B, z, t, Z, j, $, K, h) {
    if (l.perfTier === "eco" || h === "eco") return;
    const i = Il.octopath_hd2d, e = K.ELEM_RAMPS || (i == null ? void 0 : i.ELEM_RAMPS);
    if (e)
      if (Z === "rain")
        for (let f = 0; f < 16; f++) {
          const o = ((f * 23 + $ % 37 - Math.floor(j * 48)) % (z + 12) + (z + 12)) % (z + 12) - 6, n = (f * 11 + Math.floor(j * 92)) % Math.max(1, t - 6);
          Ri(B, o, n, o - 3, n + 5, f % 3 === 0 ? e.ice.hi : e.ice.mid, 1);
        }
      else if (Z === "snow")
        for (let f = 0; f < 16; f++) {
          const o = Math.round((f * 29 + $ % 31 + Math.sin(j * 3 + f) * 5) % z), n = Math.round((f * 9 + j * 14) % Math.max(1, t - 4));
          B.fillStyle = f % 3 === 0 ? e.ice.core : e.ice.hi, B.fillRect(o < 0 ? o + z : o, n, 1, 1);
        }
      else if (Z === "embers")
        for (let f = 0; f < 14; f++) {
          const o = Math.round((f * 31 + $ % 29 + Math.sin(j * 3.8 + f) * 5) % z), n = Math.round(t - 3 - (f * 11 + j * 20) % Math.max(1, t - 4)), I = o < 0 ? o + z : o;
          B.fillStyle = f % 3 === 0 ? e.fire.core : f % 2 === 0 ? e.fire.hi : e.fire.mid, B.fillRect(I, n, 1, 1);
        }
      else if (Z === "fog")
        W(B, 0, Math.round(t * 0.42) - 4, z, 10, 3, K.K2), W(B, 0, t - 16, z, 13, 3, K.K2);
      else
        for (let f = 0; f < 10; f++) {
          const o = Math.round(
            (f * 37 + $ % 19 + Math.sin(j * 1.4 + f) * 4 + j * 5) % z
          ), n = Math.round(t - 5 - (f * 13 + j * 7) % Math.max(8, t - 8));
          B.fillStyle = f % 3 === 0 ? e.holy.hi : K.K3, B.fillRect(o < 0 ? o + z : o, n, 1, 1);
        }
  }
  return {
    getBakedBg: U,
    drawWeather: Q,
    clearBackdropCache: F
  };
}
function Rn(a) {
  const l = /* @__PURE__ */ new Map();
  let d = /* @__PURE__ */ new WeakMap();
  const M = /* @__PURE__ */ new Map();
  let A = null, O = null;
  function W($, K) {
    if (!a) return null;
    const h = a.createElement("canvas");
    return h.width = Math.max(1, Math.round($)), h.height = Math.max(1, Math.round(K)), h;
  }
  function Y($) {
    if ($)
      try {
        $.width = 0, $.height = 0;
      } catch {
      }
  }
  function G() {
    for (const $ of l.values()) Y($);
    l.clear(), d = /* @__PURE__ */ new WeakMap(), Y(A), Y(O), A = null, O = null;
  }
  function F() {
    M.clear();
  }
  function U($, K, h) {
    let i = d.get($);
    if (i != null && i.has(K))
      return i.get(K) ?? null;
    let e = l.get(K) ?? null;
    if (!e) {
      if (l.size > 180 && G(), e = h(), !e) return null;
      l.set(K, e);
    }
    i || (i = /* @__PURE__ */ new Map(), d.set($, i));
    const f = $.createPattern(e, "repeat");
    return f && i.set(K, f), f;
  }
  function Q($, K, h, i, e, f, o) {
    const n = Math.round(i), I = Math.round(e);
    if (n <= 0 || I <= 0 || f <= 0) return;
    if (f >= 16) {
      $.fillStyle = o, $.fillRect(Math.round(K), Math.round(h), n, I);
      return;
    }
    const D = Bt(Math.round(f), 1, 15), m = U($, `b|${D}|${o}`, () => {
      const T = W(4, 4);
      if (!T) return null;
      const c = T.getContext("2d");
      if (!c) return null;
      c.fillStyle = o;
      for (let s = 0; s < 4; s++) {
        const g = Vt[s];
        if (g)
          for (let r = 0; r < 4; r++)
            (g[r] ?? 16) < D && c.fillRect(r, s, 1, 1);
      }
      return T;
    });
    m && ($.fillStyle = m, $.fillRect(Math.round(K), Math.round(h), n, I));
  }
  function B($, K, h, i, e, f, o, n, I = 5) {
    const D = Math.round(K), m = Math.round(h), T = Math.round(i), c = Math.round(e);
    if (T <= 0 || c <= 0) return;
    const s = Math.max(2, I);
    for (let g = 0; g < s; g++) {
      const r = Math.round(f + (o - f) * (g / (s - 1)));
      if (r <= 0) continue;
      const u = m + Math.floor(g * c / s), w = m + Math.floor((g + 1) * c / s);
      Q($, D, u, T, Math.max(1, w - u), r, n);
    }
  }
  function z($, K, h, i, e, f, o, n = !1) {
    const I = Math.round(i), D = Math.round(e);
    if (I <= 0 || D <= 0) return;
    const m = Bt(Math.round(f), 2, 8), T = U($, `h|${m}|${n ? 1 : 0}|${o}`, () => {
      const c = W(m, m);
      if (!c) return null;
      const s = c.getContext("2d");
      if (!s) return null;
      s.fillStyle = o;
      for (let g = 0; g < m; g++)
        s.fillRect(n ? g : m - 1 - g, g, 1, 1);
      return c;
    });
    T && ($.fillStyle = T, $.fillRect(Math.round(K), Math.round(h), I, D));
  }
  function t($, K) {
    const h = `${$}x${K}`;
    let i = M.get(h);
    return i ? i.fill(0) : (i = new Uint8Array($ * K), M.set(h, i)), i;
  }
  function Z($, K, h, i, e, f, o, n, I, D = {}) {
    const m = Math.round(e), T = Math.round(f), c = typeof D.ditherLv == "number" ? D.ditherLv : 16, s = !!D.hitFlash, g = D.outline !== !1, r = D.outlineHex || I.OUTLINE.ink || I.K0;
    if (g && c >= 16 && !s) {
      $.fillStyle = r;
      for (let u = 0; u < i; u++) {
        const w = u * h;
        let E = -1, b = 0;
        for (let N = 0; N < h; N++) {
          const p = o ? h - 1 - N : N;
          let k = !1;
          K[w + p] === 0 && (k = u > 0 && (K[w - h + p] ?? 0) > 0 || u + 1 < i && (K[w + h + p] ?? 0) > 0 || p > 0 && (K[w + p - 1] ?? 0) > 0 || p + 1 < h && (K[w + p + 1] ?? 0) > 0), k ? (b === 0 && (E = N), b++) : b > 0 && ($.fillRect(m + E, T + u, b, 1), b = 0);
        }
        b > 0 && $.fillRect(m + E, T + u, b, 1);
      }
    }
    for (let u = 0; u < i; u++) {
      const w = T + u, E = u * h, b = c < 16 ? Vt[(w % 4 + 4) % 4] : null;
      let N = null, p = 0, k = 0;
      const R = () => {
        N && k > 0 && ($.fillStyle = N, $.fillRect(m + p, w, k, 1)), N = null, k = 0;
      };
      for (let y = 0; y < h; y++) {
        const L = o ? h - 1 - y : y, S = K[E + L] ?? 0;
        let _ = null;
        if (S !== 0)
          if (c < 16 && b) {
            if ((b[((m + y) % 4 + 4) % 4] ?? 16) < c) {
              const X = n[S] || I.K2;
              _ = c > 7 ? X : rt(X, I.K1, 0.48);
            }
          } else
            _ = s ? D.flashHex || I.K3 : n[S] || I.K3;
        _ === N ? _ && k++ : (R(), _ && (N = _, p = y, k = 1));
      }
      R();
    }
  }
  function j($, K, h) {
    const i = $.canvas;
    if (!(i != null && i.width) || !i.height || !a) {
      h($);
      return;
    }
    const e = i.width, f = i.height;
    if ((!A || A.width !== e || A.height !== f) && (Y(A), Y(O), A = W(e, f), O = W(e, f)), !A || !O) {
      h($);
      return;
    }
    const o = A.getContext("2d"), n = O.getContext("2d");
    if (!o || !n) {
      h($);
      return;
    }
    o.clearRect(0, 0, e, f), o.imageSmoothingEnabled = !1, h(o), n.globalCompositeOperation = "source-over", n.clearRect(0, 0, e, f), n.imageSmoothingEnabled = !1, n.drawImage(A, 0, 0), n.globalCompositeOperation = "source-in", n.fillStyle = K, n.fillRect(0, 0, e, f), n.globalCompositeOperation = "source-over", $.drawImage(O, -1, 0), $.drawImage(O, 1, 0), $.drawImage(O, 0, -1), $.drawImage(O, 0, 1), $.drawImage(A, 0, 0);
  }
  return {
    createOffscreen: W,
    releaseCanvas: Y,
    clearPatternCache: G,
    clearGridPool: F,
    fillBayer: Q,
    fillBayerBand: B,
    fillHatch: z,
    acquireGrid: t,
    renderGridRLE: Z,
    drawWith1pxRim: j
  };
}
function bn(a) {
  const { acquireGrid: l, renderGridRLE: d, fillHatch: M } = a.cache;
  function A(G, F, U, Q, B, z, t, Z, j = "human") {
    const $ = l(20, 20), K = (y, L, S) => {
      const _ = Math.round(y), X = Math.round(L);
      _ >= 1 && _ <= 18 && X >= 1 && X <= 18 && ($[X * 20 + _] = S);
    }, h = (y, L, S, _, X) => {
      for (let V = 0; V < _; V++)
        for (let q = 0; q < S; q++) K(y + q, L + V, X);
    }, i = F || { shoulder: 0, head: 0, glint: 0, prop: 0 }, e = Z || {}, f = t || z.GOLD, o = z.ELEM_RAMPS, n = z.OUTLINE, I = "#251a36", D = e.glintPulse ? "#fffdf5" : f.hi || z.K3, m = (i.shoulder || 0) * 13 + (i.head || 0) * 7 + (i.glint || 0) * 5 + (i.prop || 0) * 3 >>> 0;
    if (j === "slime") {
      const y = e.breath ? 1 : 0, L = m % 3 === 0 ? o.poison : m % 3 === 1 ? o.ice : o.void, S = [
        null,
        L.hi,
        L.mid,
        L.dark,
        L.outline,
        L.core,
        f.mid,
        f.hi,
        I
      ];
      h(3, 14 + y, 14, 4 - y, 3), h(4, 10 + y, 12, 7 - y, 2), h(5, 7 + y, 10, 8 - y, 2), h(7, 5 + y, 6, 3, 1), h(5, 8 + y, 9, 4, 1), h(4, 15 + y, 12, 2 - Math.min(1, y), 3), h(4, 12 + y, 3, 4 - y, 3), h(6, 7 + y, 2, 2, 5), K(8, 6 + y, 5), h(9, 10 + y, 4, 4, 6), h(10, 11 + y, 2, 2, 7), h(13, 10 + y, 1, 2, 8), K(13, 10 + y, 5), h(15, 10 + y, 1, 2, 8), d(G, $, 20, 20, U, Q, B, S, z, {
        ditherLv: e.ditherLv,
        hitFlash: e.hitFlash,
        outline: !0,
        outlineHex: L.outline || n.moss
      });
      return;
    }
    if (j === "spirit") {
      const y = e.breath ? -1 : 0, L = m % 3 === 0 ? o.void : m % 3 === 1 ? o.ice : o.holy, S = [null, L.hi, L.mid, L.dark, I, L.core, f.hi, f.mid];
      h(6, 4 + y, 8, 9, 3), h(7, 3 + y, 6, 3, 1), h(6, 5 + y, 8, 6, 2), h(10, 4 + y, 4, 5, 1), h(5, 11 + y, 10, 5, 3), h(7, 11 + y, 7, 4, 2), h(10, 12 + y, 4, 2, 1), h(5, 15, 2, 3, 2), h(9, 15, 2, 4, 1), h(13, 15, 2, 3, 2), h(7, 7 + y, 6, 4, 4), K(8, 8 + y, 5), K(9, 8 + y, 6), K(11, 8 + y, 5), K(12, 8 + y, 6), K(10, 6 + y, 7), d(G, $, 20, 20, U, Q, B, S, z, {
        ditherLv: e.ditherLv,
        hitFlash: e.hitFlash,
        outline: !0,
        outlineHex: L.outline || n.ink
      });
      return;
    }
    if (j === "beast") {
      const y = (i.head || 0) % 4, L = (i.shoulder || 0) % 4, S = (i.prop || 0) % 4, _ = (i.glint || 0) % 4, X = ai[m % ai.length] ?? ai[0];
      if (!X) return;
      const V = [null, X.hi, X.mid, X.dark, I, f.mid, D, "#fff5e4", "#e07a68"];
      if (h(3, 12, 12, 6, 3), h(5, 12, 9, 5, 2), h(4, 6, 10, 8, 2), h(8, 6, 7, 6, 1), h(4, 9, 3, 5, 3), y === 0 ? (h(4, 2, 3, 4, 1), K(5, 3, 8), h(11, 3, 3, 3, 1)) : y === 1 ? (h(3, 1, 2, 5, 5), K(2, 1, 7), h(12, 2, 2, 4, 5), K(12, 2, 7)) : y === 2 ? (h(3, 5, 3, 2, 1), h(12, 5, 3, 2, 1)) : (h(5, 2, 2, 4, 2), h(9, 1, 2, 5, 1), h(13, 2, 2, 4, 2)), L === 0 ? (h(13, 8, 5, 5, 1), h(12, 11, 6, 1, 4), K(14, 12, 7), K(16, 12, 7)) : L === 1 ? (h(13, 7, 5, 4, 2), h(14, 10, 4, 2, 5), K(17, 11, 7)) : L === 2 ? (h(12, 9, 6, 4, 1), h(13, 11, 5, 1, 4), K(15, 10, 6), K(17, 12, 7)) : (h(13, 8, 4, 5, 2), h(16, 9, 2, 3, 5)), S === 0)
        K(3, 8, 1), K(2, 10, 2), K(3, 12, 1);
      else if (S === 1)
        h(2, 7, 3, 6, 3), K(2, 8, 5), K(2, 11, 5);
      else if (S === 2)
        for (let q = 7; q <= 13; q += 2)
          K(3, q, 1), K(4, q, 5);
      else
        h(3, 10, 4, 4, 2);
      h(10, 8, 3, 2, 4), _ === 0 ? (K(11, 8, 5), K(12, 8, 6)) : _ === 1 ? (K(10, 8, 6), K(12, 8, 6)) : _ === 2 ? (h(10, 8, 3, 1, 5), K(12, 8, 6)) : (K(11, 8, 6), K(11, 9, 5)), d(G, $, 20, 20, U, Q, B, V, z, {
        ditherLv: e.ditherLv,
        hitFlash: e.hitFlash,
        outline: !0,
        outlineHex: X.out || n.warm
      });
      return;
    }
    if (j === "mech") {
      const y = (i.shoulder || 0) % 4, L = (i.glint || 0) % 4, S = (i.head || 0) % 4, _ = (i.prop || 0) % 4, X = o.steel, V = [null, X.hi, X.mid, X.dark, I, f.mid, D, X.core];
      h(3, 12, 14, 6, 3), h(4, 12, 12, 4, 2), h(5, 12, 9, 1, 1), y === 0 ? (h(5, 4, 10, 8, 2), h(8, 4, 7, 6, 1), h(10, 4, 4, 2, 7)) : y === 1 ? (h(4, 5, 12, 7, 2), h(2, 10, 3, 6, 1), h(15, 10, 3, 6, 1), h(7, 5, 7, 2, 7)) : y === 2 ? (h(6, 3, 8, 9, 2), h(4, 8, 12, 4, 1), h(8, 3, 4, 2, 7)) : (h(4, 4, 12, 8, 3), h(6, 4, 9, 6, 2), h(9, 4, 5, 2, 1)), S === 0 ? (h(6, 1, 1, 3, 1), K(6, 1, 6)) : S === 1 ? (h(5, 1, 1, 3, 1), h(14, 1, 1, 3, 1), K(14, 1, 6)) : S === 2 ? (h(8, 1, 4, 3, 2), K(10, 1, 5)) : (h(13, 2, 4, 2, 1), K(16, 2, 6)), h(6, 6, 9, 3, 4), L === 0 ? (h(8, 7, 6, 1, 5), K(11, 7, 6)) : L === 1 ? (K(8, 7, 6), K(12, 7, 6)) : L === 2 ? h(7, 7, 7, 1, 6) : (h(9, 6, 3, 3, 5), K(10, 7, 6)), _ === 0 ? (h(9, 14, 3, 3, 4), K(10, 15, 6)) : _ === 1 ? (h(7, 14, 6, 2, 5), K(10, 14, 6)) : _ === 2 ? (K(8, 15, 6), K(11, 15, 6)) : (h(8, 13, 4, 4, 4), h(9, 14, 2, 2, 5), K(10, 14, 6)), d(G, $, 20, 20, U, Q, B, V, z, {
        ditherLv: e.ditherLv,
        hitFlash: e.hitFlash,
        outline: !0,
        outlineHex: X.outline || n.cool
      });
      return;
    }
    const T = i.shoulder || 0, c = i.head || 0, s = i.glint || 0, g = i.prop || 0, r = Pi[e.isFoe && m % 4 === 3 ? 3 : m % 3] ?? Pi[0], u = si[(m + c * 3) % si.length] ?? si[0];
    if (!r || !u) return;
    const w = f.hi || z.GOLD.hi, E = f.mid || z.GOLD.mid, b = f.dark || z.GOLD.dark, N = o.steel.core, p = o.steel.hi, k = [
      null,
      r.hi,
      r.mid,
      r.dark,
      r.out,
      u.hi,
      u.mid,
      u.dark,
      u.out,
      w,
      E,
      b,
      N,
      D,
      r.blush,
      I,
      p
    ];
    if (h(3, 13, 14, 6, 11), h(5, 13, 10, 5, 10), h(10, 13, 5, 3, 9), h(8, 11, 4, 3, 2), T === 0)
      h(1, 12, 5, 6, 10), h(2, 12, 3, 2, 16), h(14, 12, 5, 6, 10), h(15, 12, 3, 2, 12), K(10, 14, 13);
    else if (T === 1)
      h(5, 10, 2, 5, 9), h(13, 10, 2, 5, 9), h(9, 14, 2, 5, 13);
    else if (T === 2)
      h(3, 12, 14, 7, 11), h(6, 12, 8, 7, 10), h(9, 13, 2, 6, 9), K(10, 14, 13);
    else if (T === 3)
      h(4, 13, 12, 2, 12), K(9, 15, 13);
    else if (T === 4)
      h(2, 13, 16, 5, 10), h(3, 13, 14, 1, 9), h(9, 14, 2, 2, 13);
    else if (T === 5) {
      h(2, 11, 16, 7, 11);
      for (let y = 2; y <= 16; y += 3) h(y, 11, 2, 3, 16);
    } else T === 6 ? (h(5, 13, 10, 3, 11), h(10, 16, 3, 3, 9)) : (h(6, 13, 8, 6, 10), h(7, 15, 6, 1, 15));
    h(6, 4, 8, 8, 2), h(10, 4, 4, 7, 1), h(6, 4, 2, 8, 3), h(7, 11, 6, 1, 4), K(7, 9, 14), K(13, 9, 14), c === 0 ? (h(5, 4, 10, 8, 11), h(6, 4, 8, 2, 16), h(6, 6, 8, 4, 15), h(3, 3, 3, 2, 12), h(14, 3, 3, 2, 12)) : c === 1 ? (h(2, 5, 16, 2, 8), h(5, 2, 10, 3, 7), h(7, 2, 6, 1, 5), h(5, 4, 10, 1, 10)) : c === 2 ? (h(4, 2, 12, 10, 11), h(5, 2, 10, 2, 10), h(6, 5, 8, 6, 15)) : c === 3 ? (h(5, 3, 10, 9, 16), h(8, 3, 6, 3, 12), h(6, 7, 9, 2, 15), h(9, 2, 2, 3, 10)) : c === 4 ? (h(5, 3, 10, 4, 16), h(8, 3, 5, 2, 12), h(5, 7, 10, 2, 10), h(8, 7, 6, 1, 13)) : c === 5 ? (h(5, 3, 10, 2, 6), h(7, 3, 6, 1, 5), h(6, 2, 8, 1, 10), K(10, 1, 13)) : c === 6 ? (h(5, 3, 10, 3, 6), h(8, 3, 6, 1, 5), h(1, 5, 4, 5, 7), h(2, 5, 2, 2, 6)) : c === 7 ? (h(4, 3, 3, 11, 7), h(13, 3, 3, 10, 6), h(5, 2, 10, 3, 6), h(8, 2, 6, 2, 5)) : c === 8 ? (h(5, 3, 10, 3, 6), h(7, 3, 6, 1, 5), K(9, 1, 5), K(10, 2, 5)) : c === 9 ? (h(4, 2, 2, 3, 12), h(14, 2, 2, 3, 12), h(4, 5, 12, 2, 6), h(6, 5, 8, 1, 5)) : c === 10 ? (h(6, 1, 8, 1, 13), h(4, 3, 12, 3, 7), h(6, 3, 8, 2, 6), h(4, 5, 2, 6, 7), h(14, 5, 2, 6, 6)) : (h(5, 3, 10, 9, 16), h(8, 3, 6, 3, 12), h(7, 6, 7, 3, 15), h(9, 7, 3, 1, 13)), c !== 4 && c !== 11 && (c === 0 || c === 2 || c === 3 ? (K(8, 7, 10), K(8, 8, 13), K(12, 7, 13), K(12, 8, 10)) : s === 0 ? (K(8, 7, 15), K(8, 8, 10), K(12, 7, 15), K(12, 8, 13)) : s === 1 ? (K(8, 7, 15), h(11, 7, 2, 1, 15), K(12, 7, 13)) : s === 2 ? (h(7, 7, 3, 2, 15), h(11, 7, 3, 2, 15), K(8, 7, 13), K(12, 7, 13)) : s === 3 ? (K(8, 7, 15), h(11, 6, 3, 3, 15), K(12, 7, 13)) : s === 4 ? (h(7, 7, 7, 1, 10), K(10 + (e.glintPulse ? 2 : 0), 7, 13)) : s === 5 ? (K(8, 7, 15), K(12, 7, 15), K(10, 5, 13)) : (h(7, 7, 2, 2, 15), K(8, 7, 13), h(11, 7, 2, 2, 15), K(12, 7, 13))), g === 0 ? (K(16, 11, 16), K(17, 9, 12), K(18, 7, 13)) : g === 1 ? (h(15, 11, 4, 2, 16), K(18, 11, 13)) : g === 2 ? (h(16, 9, 1, 6, 7), h(15, 7, 3, 3, 10), K(16, 8, 13)) : g === 3 ? (h(15, 12, 3, 4, 11), h(16, 13, 1, 2, 13)) : g === 4 ? (h(16, 11, 3, 6, 16), h(17, 12, 1, 4, 10), K(17, 11, 12)) : (K(16, 8, 13), h(17, 10, 2, 1, 10)), d(G, $, 20, 20, U, Q, B, k, z, {
      ditherLv: e.ditherLv,
      hitFlash: e.hitFlash,
      outline: !0,
      outlineHex: n.ink
    });
  }
  function O(G, F, U, Q, B, z, t, Z = {}) {
    const j = Math.round(F), $ = Math.round(U), K = Math.max(8, Math.round(Q)), h = Math.max(8, Math.round(B)), i = t || z.GOLD, e = Z.bevel !== !1;
    G.fillStyle = z.K0, G.fillRect(j - 1, $ - 1, K + 2, h + 2), G.fillStyle = Z.bgHex || z.K1, G.fillRect(j, $, K, h), Z.hatch !== !1 && M(G, j + 1, $ + 1, K - 2, h - 2, 4, z.K0, !!Z.reverseHatch), G.fillStyle = Z.active ? i.hi : z.K3, G.fillRect(j, $, K, 1), G.fillRect(j, $, 1, h), G.fillStyle = Z.active ? i.mid : z.K2, G.fillRect(j + K - 1, $, 1, h), G.fillRect(j, $ + h - 1, K, 1), e && (G.fillStyle = z.K0, G.fillRect(j, $, 1, 1), G.fillRect(j + K - 1, $, 1, 1), G.fillRect(j, $ + h - 1, 1, 1), G.fillRect(j + K - 1, $ + h - 1, 1, 1));
  }
  function W(G, F, U, Q, B, z, t, Z = {}) {
    const j = Math.round(F), $ = Math.round(U), K = Math.max(8, Math.round(Q)), h = Math.max(4, Math.round(B)), i = Math.max(2, Math.min(12, Z.segs || Math.floor((K - 2) / 4))), e = Math.ceil(Bt(z, 0, 1) * i), f = Math.max(2, Math.floor((K - 2 - (i - 1)) / i)), o = Z.hiCol || t.K3, n = Z.midCol || t.K2;
    G.fillStyle = t.K0, G.fillRect(j, $, K, h);
    for (let I = 0; I < i; I++) {
      const D = j + 1 + I * (f + 1);
      if (D + f > j + K - 1) break;
      G.fillStyle = I < e ? o : t.K1, G.fillRect(D, $ + 1, f, 1), G.fillStyle = I < e ? n : t.K1, G.fillRect(D, $ + 2, f, Math.max(1, h - 3));
    }
  }
  function Y(G, F, U, Q, B, z, t, Z = {}) {
    const j = Math.round(F), $ = Math.round(U), K = Math.max(7, Math.round(Z.radius || 10)), h = t || z.GOLD;
    for (let e = -K; e <= K; e++) {
      const f = Q === 6 ? Math.abs(e) >= K - 1 ? 1 : 0 : Math.floor(Math.abs(e) * 0.62), o = Math.max(2, K - f);
      G.fillStyle = z.K0, G.fillRect(j - o - 1, $ + e, o * 2 + 3, 1), G.fillStyle = e < 0 ? z.K2 : z.K1, G.fillRect(j - o, $ + e, o * 2 + 1, 1), e === -K || e === K ? (G.fillStyle = h.hi, G.fillRect(j - o, $ + e, o * 2 + 1, 1)) : (G.fillStyle = h.mid, G.fillRect(j - o, $ + e, 1, 1), G.fillRect(j + o, $ + e, 1, 1));
    }
    const i = B != null ? String(B) : `D${Q || 20}`;
    bi(
      G,
      i,
      j,
      $,
      z.K3,
      Z.isCrit ? z.GOLD.hi : Z.isFumble ? z.RED.hi : h.hi,
      z.K0,
      1,
      "center"
    );
  }
  return {
    drawPortrait20: A,
    drawBeveledCard: O,
    drawSegmentedBar: W,
    drawPixelDie: Y
  };
}
function pn(a, l) {
  const d = l !== void 0 ? l : typeof document < "u" ? document : null, M = {
    paletteId: (a == null ? void 0 : a.paletteId) ?? "octopath_hd2d",
    perfTier: (a == null ? void 0 : a.perfTier) ?? "high",
    theaterAutoPlay: (a == null ? void 0 : a.theaterAutoPlay) ?? !0,
    reduceMotion: (a == null ? void 0 : a.reduceMotion) ?? !1,
    highContrast: (a == null ? void 0 : a.highContrast) ?? !1
  }, A = Pl(M.paletteId), O = Rn(d), W = gn({
    prefs: M,
    normalizePaletteId: (F) => A.normalizePaletteId(F),
    cache: O
  }), Y = bn({
    cache: O
  });
  function G() {
    O.clearPatternCache(), W.clearBackdropCache(), O.clearGridPool();
  }
  return {
    prefs: M,
    doc: d,
    clamp: Bt,
    lerp: vi,
    easeInQuad: Xl,
    easeOutQuad: Yl,
    easeOutCubic: Zi,
    easeOutExpo: xi,
    hash32: Vl,
    makeRng: yi,
    isObj: qe,
    mixHex: rt,
    hexToRgbaString: ct,
    getPal: (F) => A.getPalette(F || M.paletteId),
    registerPalette: (F, U) => A.registerPalette(F, U),
    getTone: $l,
    classifyWeaponIcon: Hl,
    computeStageMetrics: Gl,
    clampToSafeBox: Nl,
    createOffscreen: O.createOffscreen,
    releaseCanvas: O.releaseCanvas,
    fillBayer: O.fillBayer,
    fillBayerBand: O.fillBayerBand,
    fillHatch: O.fillHatch,
    drawPxLine: Ri,
    drawCenteredPxLine: an,
    drawJaggedLine: sn,
    drawPixelSpark: rn,
    drawSolidDiamond: cn,
    drawDitheredCloud: fn,
    drawWith1pxRim: O.drawWith1pxRim,
    drawShockRing: hn,
    drawMatrix16: dn,
    drawComicText: un,
    drawCornerBadge: mn,
    drawPixelIcon5: yn,
    measurePixelText: mi,
    drawPixelText: bi,
    drawPixelSeal: Mn,
    getBakedBg: W.getBakedBg,
    drawWeather: W.drawWeather,
    drawPortrait20: Y.drawPortrait20,
    drawBeveledCard: Y.drawBeveledCard,
    drawSegmentedBar: Y.drawSegmentedBar,
    drawPixelDie: Y.drawPixelDie,
    clearPatternCache: O.clearPatternCache,
    clearBackdropCache: W.clearBackdropCache,
    destroy: G
  };
}
function wn(a) {
  const {
    clamp: l,
    lerp: d,
    easeOutCubic: M,
    easeOutExpo: A,
    makeRng: O,
    fillBayer: W,
    drawCenteredPxLine: Y,
    drawPixelSpark: G,
    drawSolidDiamond: F,
    drawDitheredCloud: U,
    drawShockRing: Q
  } = a;
  function B(e, f, o, n, I, D, m) {
    if (I <= 0 || I >= 1) return;
    const T = M(Math.min(1, I * 2.4));
    if ((I > 0.68 ? 1 - (I - 0.68) / 0.32 : 1) <= 0.12) return;
    const s = Math.round(f), g = Math.round(o), r = Math.max(3, Math.round(4 * T)), u = Math.max(6, Math.round(11 * T));
    for (let E = -u; E <= u; E++) {
      const b = E / u, N = Math.round(Math.sqrt(Math.max(0, 1 - b * b)) * r), p = g + E;
      e.fillStyle = D.K0, e.fillRect(s - N - 1, p, 3, 1), e.fillRect(s + N - 1, p, 3, 1), e.fillStyle = Math.abs(E) < u * 0.45 ? m.hi : m.mid, e.fillRect(s - N, p, 1, 1), e.fillRect(s + N, p, 1, 1);
    }
    const w = [
      [0, -u],
      [0, u],
      [-r, 0],
      [r, 0]
    ];
    for (const [E, b] of w)
      e.fillStyle = D.K0, e.fillRect(s + E - 2, g + b - 2, 5, 5), e.fillStyle = m.hi, e.fillRect(s + E - 1, g + b - 1, 3, 3), e.fillStyle = D.K3, e.fillRect(s + E, g + b, 1, 1);
    e.fillStyle = D.K0, e.fillRect(s - 2, g - 2, 5, 5), e.fillStyle = D.K3, e.fillRect(s - 1, g - 1, 3, 3);
  }
  function z(e, f, o, n, I, D) {
    const m = Math.max(2, Math.round(n)), T = Math.round(f), c = Math.round(o);
    F(e, T, c, m, I, D.hi, D.dark), e.fillStyle = I.K3, e.fillRect(T - Math.max(0, m - 2), c - Math.max(0, m - 1), 1, 1);
  }
  function t(e, f, o, n, I, D, m) {
    if (n <= 0 || n >= 1) return;
    const T = Math.round(f), c = Math.round(o), s = c - 18, g = n > 0.68 ? 1 - (n - 0.68) / 0.32 : 1;
    if (g <= 0.08) return;
    const r = (w, E, b, N) => {
      for (let p = 0; p < b; p++) {
        const k = p / Math.max(1, b - 1), R = Math.max(0, Math.round(N * (k < 0.35 ? k / 0.35 : 1 - (k - 0.35) / 0.65))), y = E - p;
        e.fillStyle = m.K0, e.fillRect(w - R - 1, y, R * 2 + 3, 1), e.fillStyle = m.GREEN.dark, e.fillRect(w - R, y, R * 2 + 1, 1), R >= 1 && (e.fillStyle = m.GREEN.mid, e.fillRect(w - R, y, R + 1, 1)), e.fillStyle = k > 0.55 ? m.K3 : m.GREEN.hi, e.fillRect(w - Math.max(0, R - 1), y, 1, 1);
      }
    }, u = [
      { ox: -9, dy: 0, h: 7, w: 2, d: 0.06, vx: -5 },
      { ox: 0, dy: -4, h: 9, w: 3, d: 0, vx: 0 },
      { ox: 9, dy: 1, h: 7, w: 2, d: 0.1, vx: 5 }
    ];
    for (const w of u) {
      const E = l((n - w.d) / 0.72, 0, 1);
      if (E <= 0.02 || E >= 0.96) continue;
      const b = Math.sin(E * Math.PI) * 10 * I, N = Math.round(T + w.ox + w.vx * E), p = Math.round(s + w.dy + 6 - b);
      r(N, p, Math.max(4, Math.round(w.h * I * (0.65 + 0.35 * g))), w.w);
    }
    n < 0.52 && G(e, T, s, Math.round(4 * I), m.GREEN.hi, m.K0), Q(e, T, c - 2, Math.round(14 * I), 4, n, m, m.GREEN);
  }
  function Z(e, f, o, n, I, D, m, T, c, s, g, r = "thermal_flame") {
    if (m <= 0 || m >= 1) return;
    const u = Math.round(f + D * 12), w = Math.round(o - 4), E = Math.round(n), b = Math.round(I - 2), N = l(m / 0.62, 0, 1), p = (k) => ({
      x: Math.round(d(u, E, M(k))),
      y: Math.round(d(w, b, M(k)) - Math.sin(k * Math.PI) * 5)
    });
    if (m < 0.42 && B(e, u - D * 2, w, D, m / 0.42, s, g), N < 0.96)
      for (let k = 7; k >= 1; k--) {
        const R = l(N - k * 0.055, 0, 1);
        if (R <= 0.02) continue;
        const y = p(R), L = k <= 2 ? 3 : k <= 4 ? 2 : 1, S = y.y + Math.round(Math.sin(R * 22 + k) * 1.5);
        e.fillStyle = s.K0, e.fillRect(y.x - 1, S - (L >> 1) - 1, L + 2, L + 2), e.fillStyle = k <= 2 ? s.K3 : k <= 4 ? g.hi : g.mid, e.fillRect(y.x, S - (L >> 1), L, L);
      }
    if (N < 0.96) {
      const k = p(N), R = k.x, y = k.y;
      if (r === "cryo_shard") {
        for (let L = -7; L <= 7; L++) {
          const S = R + D * L, _ = L < 0 ? Math.max(0, Math.floor((7 + L) * 0.55)) : Math.max(0, Math.floor((7 - L) * 0.65));
          e.fillStyle = s.K0, e.fillRect(S, y - _ - 1, 1, _ * 2 + 3), e.fillStyle = g.mid, e.fillRect(S, y - _, 1, _ * 2 + 1), e.fillStyle = g.hi, e.fillRect(S, y - _, 1, Math.max(1, _)), Math.abs(L) <= 4 && (e.fillStyle = s.K3, e.fillRect(S, y, 1, 1));
        }
        G(e, R - D * 3, y - 4, 2, s.K3, s.K0);
      } else if (r === "caustic_mist")
        z(e, R, y, 4.5 * T, s, s.GREEN), z(e, R - D * 5, y - 3, 2, s, s.GREEN), z(e, R - D * 4, y + 4, 2, s, s.GREEN);
      else if (r === "shadow_void")
        e.fillStyle = s.K0, e.fillRect(R - 6, y - 5, 13, 11), e.fillRect(R - 5, y - 6, 11, 13), e.fillStyle = g.hi, e.fillRect(R - 5, y - 4, 11, 9), e.fillRect(R - 4, y - 5, 9, 11), e.fillStyle = g.dark, e.fillRect(R - 4, y - 3, 9, 7), e.fillStyle = s.K0, e.fillRect(R - 2, y - 2, 5, 5), e.fillStyle = s.K3, e.fillRect(R + D, y - 1, 2, 3);
      else if (r === "holy_light")
        Y(e, R - D * 8, y, R + D * 7, y, s.K0, 5), Y(e, R - D * 7, y, R + D * 6, y, s.GOLD.mid, 3), Y(e, R - D * 6, y, R + D * 7, y, s.K3, 1), e.fillStyle = s.K0, e.fillRect(R - D * 6 - 1, y - 5, 5, 11), e.fillStyle = s.GOLD.hi, e.fillRect(R - D * 6, y - 4, 3, 9), e.fillStyle = s.K3, e.fillRect(R - D * 5, y - 3, 1, 7);
      else {
        const L = Math.max(4, Math.round(5 * T));
        e.fillStyle = s.K0, e.fillRect(R - L - 1, y - L, L * 2 + 3, L * 2 + 1), e.fillRect(R - L, y - L - 1, L * 2 + 1, L * 2 + 3), e.fillStyle = g.mid, e.fillRect(R - L, y - L, L * 2 + 1, L * 2 + 1), e.fillStyle = s.GOLD.mid, e.fillRect(R - L + 1, y - L + 1, L * 2 - 1, L * 2 - 1), e.fillStyle = s.GOLD.hi, e.fillRect(R - 2, y - 2, 5, 5), e.fillStyle = s.K3, e.fillRect(R - 1 + D, y - 1, 3, 3), e.fillStyle = s.K0, e.fillRect(R - D * (L + 5), y - 3, 5, 2), e.fillRect(R - D * (L + 4), y + 2, 5, 2), e.fillStyle = g.hi, e.fillRect(R - D * (L + 4), y - 3, 4, 1), e.fillRect(R - D * (L + 3), y + 2, 4, 1);
      }
    } else {
      const k = l((m - 0.58) / 0.42, 0, 1);
      Q(e, E, b + 2, Math.round(18 * T), 6, k, s, g), k < 0.52 && (G(e, E, b, Math.round(6 * T), s.K3, s.K0), Q(e, E, b + 2, Math.round(11 * T), 4, k / 0.52, s, s.GOLD));
    }
  }
  function j(e, f, o, n, I, D, m) {
    if (I <= 0 || I >= 1) return;
    const T = Math.round(f), c = Math.round(o), s = c - 16, g = I > 0.55 ? 1 - (I - 0.55) / 0.45 : 1, r = O(D ^ 26369);
    if (I < 0.22) {
      const E = 1 - I / 0.22;
      U(
        e,
        T,
        s,
        Math.max(4, Math.round((n + 5) * (0.5 + 0.6 * E))),
        0.95,
        m.K3,
        m.GOLD.hi
      ), G(e, T, s, Math.round(6 * E + 2), m.K3, m.K0);
    }
    Q(
      e,
      T,
      c - 2,
      Math.round(n * 2.5),
      Math.round(n * 0.62),
      I,
      m,
      m.GOLD
    ), W(
      e,
      T - n - 4,
      c - 2,
      (n + 4) * 2,
      3,
      Math.round(g * 12),
      m.K0
    );
    const u = M(I), w = [
      { ox: 0, oy: -6 - u * 18, r: 5 + u * 7, c1: m.K1, c2: m.K0 },
      { ox: -7, oy: -4 - u * 13, r: 4 + u * 5, c1: m.K2, c2: m.K1 },
      { ox: 7, oy: -5 - u * 14, r: 4 + u * 5, c1: m.K1, c2: m.K0 }
    ];
    for (const E of w)
      U(e, T + E.ox, c + E.oy, E.r, g * 0.88, E.c1, E.c2);
    for (let E = 0; E < 10; E++) {
      const b = -Math.PI * 0.15 - r() * Math.PI * 0.7, N = 16 + r() * 24, p = Math.round(T + Math.cos(b) * N * I), k = Math.round(s + Math.sin(b) * N * I + 24 * I * I);
      k <= c + 1 && (e.fillStyle = m.K0, e.fillRect(p - 1, k - 1, 3, 3), e.fillStyle = E % 3 === 0 ? m.GOLD.hi : m.RED.mid, e.fillRect(p, k, E % 3 === 0 ? 2 : 1, 1));
    }
  }
  function $(e, f, o, n, I, D, m, T, c, s) {
    var S, _;
    if (D <= 0 || D >= 1) return;
    const g = Math.round(f), r = Math.round(o), u = D < 0.22 ? A(D / 0.22) : D > 0.68 ? 1 - (D - 0.68) / 0.32 : 1;
    if (u <= 0.14) return;
    const w = Math.floor(D * 12 + (m & 7)) % 4, E = ((S = T.ELEM_RAMPS) == null ? void 0 : S.fire) ?? {
      core: T.K3,
      hi: (s ?? T.GOLD).hi,
      mid: c.mid,
      dark: c.dark,
      outline: T.K0
    }, b = E.outline || ((_ = T.OUTLINE) == null ? void 0 : _.warm) || T.K0, N = (X, V, q, x, P) => {
      const H = Math.max(5, Math.round(q)), J = Math.max(2, Math.round(x));
      for (let C = 0; C < H; C++) {
        const ie = C / Math.max(1, H - 1), v = ie < 0.28 ? 0.72 + ie / 0.28 * 0.28 : (1 - (ie - 0.28) / 0.72) ** 0.82, ee = Math.max(0, Math.round(J * v)), oe = Math.round(X + (ie > 0.45 ? P * ((ie - 0.45) / 0.55) : 0)), ce = V - C;
        e.fillStyle = b, e.fillRect(oe - ee - 1, ce, ee * 2 + 3, 1), e.fillStyle = ie > 0.72 ? E.dark : E.mid, e.fillRect(oe - ee, ce, ee * 2 + 1, 1);
        const ne = Math.max(0, Math.round(ee * 0.68));
        ie < 0.74 && ne >= 1 && (e.fillStyle = E.hi, e.fillRect(oe - ne, ce, ne * 2 + 1, 1));
        const fe = Math.max(0, Math.round(ee * 0.38));
        ie < 0.46 && fe >= 1 && (e.fillStyle = E.core, e.fillRect(oe - fe, ce, fe * 2 + 1, 1));
      }
      e.fillStyle = b, e.fillRect(X - J, V + 1, J * 2 + 1, 1);
    }, p = Math.min(20, Math.max(11, Math.round(n * 0.72 * u))), k = Math.min(7, Math.max(4, Math.round(I * 0.85 * u))), R = w % 2 === 0 ? -2 : -1, y = w === 1 ? 1 : w === 3 ? -1 : 0, L = w % 2 === 0 ? 1 : 2;
    if (N(g - k - 1, r - 1, p * 0.68, k * 0.7, R), N(g + k + 1, r - 1, p * 0.74, k * 0.72, L), N(g, r, p, k, y), u > 0.35) {
      const X = [
        [0, -4],
        [1, 4]
      ];
      for (const [V, q] of X) {
        const x = (D * 1.8 + V * 0.45) % 1, P = g + q + (V === 0 ? R : L), H = Math.round(r - p - 2 - x * 8);
        e.fillStyle = b, e.fillRect(P - 1, H - 1, 4, 4), e.fillStyle = V === 0 ? E.hi : E.core, e.fillRect(P, H, 2, 2);
      }
    }
  }
  function K(e, f, o, n, I, D, m, T, c = !1, s = 0.45, g = {}) {
    const r = l(s, 0, 1);
    if (r <= 0.01 || r >= 0.99) return;
    const u = n - f, w = I - o, E = Math.hypot(u, w);
    if (E < 2) return;
    const b = -w / E, N = u / E, p = u / E, k = w / E, R = O(D ^ 37351), y = g.segs || l(Math.round(E / 10), 4, 8), L = (g.amp || l(E * 0.14, 3.5, 9.5)) * (c ? 1.18 : 1), S = [{ x: Math.round(f), y: Math.round(o) }];
    for (let v = 1; v < y; v++) {
      const ee = v / y, oe = Math.sin(ee * Math.PI), ne = (v % 2 === 1 ? 1 : -1) * (R() < 0.18 ? -1 : 1) * (0.45 + R() * 0.65) * L * (0.45 + 0.55 * oe), fe = (R() - 0.5) * (E / y) * 0.28;
      S.push({
        x: Math.round(f + u * ee + b * ne + p * fe),
        y: Math.round(o + w * ee + N * ne + k * fe)
      });
    }
    S.push({ x: Math.round(n), y: Math.round(I) });
    const _ = r < 0.22 ? A(r / 0.22) : 1, X = r > 0.64 ? l((r - 0.64) / 0.36, 0, 1) : 0, V = Math.max(1, Math.ceil((S.length - 1) * _)), q = r >= 0.16 && r <= 0.58, x = X > 0.45 ? 1 : c && q ? 4 : 3, P = X > 0.35 ? 1 : c && q ? 3 : 2, H = [], J = g.branches !== void 0 ? g.branches : c ? 3 : 2;
    if (J > 0 && _ > 0.45 && X < 0.72)
      for (let v = 0; v < J; v++) {
        const ee = 1 + Math.floor((v + 0.5) / J * Math.max(1, S.length - 2));
        if (ee >= V || ee >= S.length - 1) continue;
        const oe = S[ee];
        if (!oe) continue;
        const ce = (v + (D & 1)) % 2 === 0 ? 1 : -1, ne = (6 + R() * 8) * (c ? 1.2 : 0.95) * (1 - X * 0.45), fe = {
          x: Math.round(oe.x + (p * 0.55 + b * ce * 0.85) * (ne * 0.52)),
          y: Math.round(oe.y + (k * 0.55 + N * ce * 0.85) * (ne * 0.52))
        }, Re = {
          x: Math.round(
            fe.x + (p * 0.82 + b * ce * 0.55) * (ne * 0.58) + (R() - 0.5) * 3
          ),
          y: Math.round(
            fe.y + (k * 0.82 + N * ce * 0.55) * (ne * 0.58) + (R() - 0.5) * 3
          )
        };
        H.push([oe, fe, Re]);
      }
    const C = (v) => X <= 0.15 || (D + v * 13) % 7 / 7 >= X * 0.85;
    for (let v = 0; v < V; v++) {
      if (!C(v)) continue;
      const ee = S[v], oe = S[v + 1];
      !ee || !oe || Y(e, ee.x, ee.y, oe.x, oe.y, m.K0, x);
    }
    for (const [v, ee, oe] of H)
      Y(e, v.x, v.y, ee.x, ee.y, m.K0, 3), Y(e, ee.x, ee.y, oe.x, oe.y, m.K0, 2);
    const ie = q ? T.hi : T.mid;
    for (let v = 0; v < V; v++) {
      if (!C(v)) continue;
      const ee = S[v], oe = S[v + 1];
      !ee || !oe || Y(e, ee.x, ee.y, oe.x, oe.y, ie, P);
    }
    for (const [v, ee, oe] of H)
      Y(e, v.x, v.y, ee.x, ee.y, T.mid, 1), Y(e, ee.x, ee.y, oe.x, oe.y, T.hi, 1);
    for (let v = 0; v < V; v++) {
      if (!C(v)) continue;
      const ee = S[v], oe = S[v + 1];
      !ee || !oe || (X < 0.65 && Y(e, ee.x, ee.y, oe.x, oe.y, m.K3, 1), v > 0 && q && v % 2 === 1 && (e.fillStyle = m.K3, e.fillRect(ee.x, ee.y, 1, 1), c && (e.fillStyle = T.hi, e.fillRect(ee.x - 1, ee.y, 1, 1), e.fillRect(ee.x + 1, ee.y, 1, 1), e.fillRect(ee.x, ee.y - 1, 1, 1), e.fillRect(ee.x, ee.y + 1, 1, 1))));
    }
    if (r < 0.22) {
      const v = S[V];
      v && G(e, v.x, v.y, c ? 4 : 3, m.K3, m.K0);
    } else if (q && !g.noEndSpark) {
      const v = S[S.length - 1];
      v && G(e, v.x, v.y, c ? 4 : 2, r < 0.4 ? m.K3 : T.hi, m.K0);
    }
    if (X > 0.15)
      for (let v = 0; v < (c ? 5 : 3); v++) {
        const ee = S[1 + Math.floor(R() * Math.max(1, S.length - 2))];
        if (!ee) continue;
        const oe = ee.x + Math.round((R() - 0.5) * 10), ce = ee.y + Math.round((R() - 0.5) * 10);
        e.fillStyle = m.K0, e.fillRect(oe - 1, ce - 1, 3, 3), e.fillStyle = v % 2 === 0 ? m.K3 : T.hi, e.fillRect(oe, ce, 1, 1);
      }
  }
  function h(e, f, o, n, I, D, m, T, c, s, g, r, u = 3, w = "") {
    var _;
    if (m <= 0 || m >= 1) return;
    const E = w || "spell_crescent", b = l(u, 3, 4), N = Math.round(f + D * 11), p = Math.round(o - 4), k = Math.round(n), R = Math.round(I - 2), y = l((Math.min(p, R) - 4) / 22, 0.45, 1), L = (_ = e == null ? void 0 : e.canvas) != null && _.height ? e.canvas.height : 56;
    m < 0.48 && B(e, N - D * 2, p, D, m / 0.48, g, r);
    const S = [
      {
        syOff: Math.round(-9 * y),
        eyOff: Math.round(-6 * y),
        arc: Math.round(15 * y),
        d: 0
      },
      {
        syOff: Math.round(6 * y),
        eyOff: Math.round(4 * y),
        arc: Math.round(-10 * y),
        d: 0.09
      },
      { syOff: -2, eyOff: 0, arc: Math.round(5 * y), d: 0.17 },
      { syOff: Math.round(-11 * y), eyOff: 2, arc: Math.round(19 * y), d: 0.25 }
    ];
    for (let X = 0; X < b; X++) {
      const V = S[X];
      if (!V) continue;
      const q = l((m - V.d) / 0.58, 0, 1);
      if (q <= 0 || q >= 1) continue;
      const x = l(q / 0.72, 0, 1), P = (H) => {
        const J = M(H);
        return {
          x: Math.round(d(N, k, J)),
          y: l(
            Math.round(d(p + V.syOff, R + V.eyOff, J) - Math.sin(H * Math.PI) * V.arc),
            3,
            L - 4
          )
        };
      };
      for (let H = 5; H >= 1; H--) {
        const J = l(x - H * 0.06, 0, 1);
        if (J <= 0.02) continue;
        const C = P(J);
        e.fillStyle = H <= 2 ? g.K3 : H <= 4 ? r.hi : r.dark, e.fillRect(C.x, C.y, H <= 2 ? 2 : 1, 1);
      }
      if (x < 0.96) {
        const H = P(x), J = P(Math.max(0, x - 0.08)), C = H.x - J.x, ie = H.y - J.y, v = Math.hypot(C, ie) || 1, ee = C / v, oe = ie / v, ce = -oe, ne = ee;
        if (c === "caustic_mist")
          z(e, H.x, H.y, 3, g, g.GREEN);
        else if (E === "spell_star")
          F(e, H.x, H.y, 3, g, r.hi, r.mid, g.K3), G(e, H.x, H.y, 4, g.K3, g.K0);
        else if (E === "spell_icicle") {
          const fe = Math.round(H.x - ee * 6), Re = Math.round(H.y - oe * 6), Ke = Math.round(H.x + ee * 5), he = Math.round(H.y + oe * 5);
          Y(e, fe, Re, Ke, he, g.K0, 5), Y(e, fe, Re, Ke, he, r.mid, 3), Y(
            e,
            Math.round(fe + ce),
            Math.round(Re + ne),
            Ke,
            he,
            r.hi,
            1
          ), Y(e, H.x, H.y, Ke, he, g.K3, 1);
        } else {
          const fe = Math.round(H.x + ee * 4), Re = Math.round(H.y + oe * 4), Ke = Math.round(H.x - ee * 4 + ce * 4), he = Math.round(H.y - oe * 4 + ne * 4), Me = Math.round(H.x - ee * 4 - ce * 4), ue = Math.round(H.y - oe * 4 - ne * 4);
          Y(e, Ke, he, fe, Re, g.K0, 4), Y(e, Me, ue, fe, Re, g.K0, 4), Y(e, Ke, he, fe, Re, r.mid, 2), Y(e, Me, ue, fe, Re, r.mid, 2), Y(
            e,
            Math.round((Ke + fe) * 0.5),
            Math.round((he + Re) * 0.5),
            fe,
            Re,
            g.K3,
            1
          ), Y(
            e,
            Math.round((Me + fe) * 0.5),
            Math.round((ue + Re) * 0.5),
            fe,
            Re,
            g.K3,
            1
          ), e.fillStyle = g.K3, e.fillRect(fe, Re, 2, 2);
        }
      } else {
        const H = l((q - 0.72) / 0.28, 0, 1);
        G(
          e,
          k,
          R + V.eyOff,
          Math.max(2, Math.round((4 - H * 2) * T)),
          g.K3,
          g.K0
        );
      }
    }
  }
  function i(e, f, o, n, I, D, m, T) {
    var r, u;
    if (n < 3) return;
    const c = ((r = m.ELEM_RAMPS) == null ? void 0 : r.ice) ?? {
      core: m.K3,
      hi: T.hi,
      mid: T.mid,
      dark: T.dark,
      outline: m.K0
    }, s = c.outline || ((u = m.OUTLINE) == null ? void 0 : u.cool) || m.K0, g = (w, E, b, N, p) => {
      if (b < 3) return;
      for (let y = 0; y < b; y++) {
        const L = y / b, S = Math.max(0, Math.round(N * (1 - L))), _ = Math.round(w + p * L), X = Math.round(E - y);
        e.fillStyle = s, e.fillRect(_ - S - 1, X, 1, 1), e.fillRect(_ + S + 1, X, 1, 1);
        for (let V = -S; V <= S; V++)
          e.fillStyle = V === -S && y > 2 && y < b - 2 ? c.core : V < 0 ? c.hi : V === 0 ? c.mid : c.dark, e.fillRect(_ + V, X, 1, 1);
      }
      const k = Math.round(w + p), R = Math.round(E - b);
      e.fillStyle = s, e.fillRect(k - 1, R - 1, 3, 2), e.fillStyle = c.core, e.fillRect(k, R, 1, 1);
    };
    W(e, Math.round(f - 10), Math.round(o - 2), 20, 3, 9, c.dark), g(f - 6, o, Math.round(n * 0.62), Math.max(2, I - 1), -3), g(f + 6, o, Math.round(n * 0.56), Math.max(2, I - 1), 4), g(f, o, n, I, D), n >= 10 && G(
      e,
      Math.round(f + D * 0.7),
      Math.round(o - n * 0.72),
      2,
      c.core,
      s
    );
  }
  return {
    drawCqMagicCircle: B,
    drawCqBubble: z,
    drawCqToxicSplash: t,
    drawArcaneBolt: Z,
    drawSmokeBlast: j,
    drawFlamePillar: $,
    drawAngularLightning: K,
    drawSpellBarrage: h,
    drawFrostSpike: i
  };
}
function _n(a) {
  const {
    clamp: l,
    lerp: d,
    easeInQuad: M,
    easeOutExpo: A,
    drawCenteredPxLine: O,
    drawPixelSpark: W,
    drawShockRing: Y,
    drawWith1pxRim: G
  } = a;
  function F(t, Z, j, $, K, h, i, e, f, o, n = !1, I = "") {
    if (h <= 0 || h >= 1) return;
    const D = h < 0.42 ? A(h / 0.42) : h < 0.74 ? 1 : 1 - M((h - 0.74) / 0.26);
    if ((h > 0.8 ? 1 - (h - 0.8) / 0.2 : 1) <= 0.08) return;
    const T = Math.round(Z + i * 8), c = Math.round(j + 1), s = Math.round($ + i * Math.round((n ? 6 : 8) * e)), g = Math.round(K - 1), r = Math.round(d(T + i * 8, s, D)), u = Math.round(d(c, g, D));
    if (n) {
      const y = I || "rapier_cup";
      if (y === "rapier_dagger") {
        const S = [
          { dy: -5, d: 0, len: 13 },
          { dy: 4, d: 0.16, len: 14 }
        ];
        for (const _ of S) {
          const X = l((h - _.d) / 0.62, 0, 1);
          if (X <= 0 || X >= 1) continue;
          const V = X < 0.42 ? A(X / 0.42) : 1 - M((X - 0.42) / 0.58), q = Math.round(d(T + i * 8, s + i * 2, V)), x = g + _.dy, P = q - i * Math.round(_.len * e), H = Math.min(P, q), J = Math.abs(q - P);
          t.fillStyle = f.K0, t.fillRect(H - 1, x - 2, J + 3, 5), t.fillStyle = f.K2, t.fillRect(H, x, J, 2), t.fillStyle = f.K3, t.fillRect(H, x - 1, J, 1), t.fillStyle = o.hi, t.fillRect(q - i * 3, x, 3, 1), t.fillStyle = f.K0, t.fillRect(P - 1, x - 3, 3, 7), t.fillRect(P - i * 4, x - 1, 5, 3), t.fillStyle = f.GOLD.mid, t.fillRect(P, x - 2, 1, 5), t.fillStyle = f.K1, t.fillRect(P - i * 3, x, 3, 1), X > 0.18 && X < 0.7 && W(t, q + i, x, X < 0.4 ? 3 : 2, f.K3, f.K0);
        }
        return;
      }
      if (y === "rapier_estoc") {
        const S = r - i * Math.round(28 * e), _ = Math.min(S, r), X = Math.abs(r - S);
        if (h >= 0.14 && h < 0.74) {
          const V = l((h - 0.14) / 0.6, 0, 1), q = r - i * Math.round(6 + V * 6), x = Math.max(3, Math.round((3 + V * 7) * e));
          for (let P = 0; P < 12; P++) {
            const H = P / 12 * Math.PI * 2;
            t.fillStyle = Math.cos(H) * i > 0 ? o.hi : f.K2, t.fillRect(
              Math.round(q + Math.cos(H) * 2),
              Math.round(u + Math.sin(H) * x),
              1,
              1
            );
          }
        }
        t.fillStyle = f.K0, t.fillRect(_ - 1, u - 2, X + 3, 5), t.fillStyle = f.K1, t.fillRect(_, u + 1, X, 1), t.fillStyle = f.K2, t.fillRect(_, u, X, 1), t.fillStyle = f.K3, t.fillRect(_, u - 1, X, 1), t.fillStyle = o.hi, t.fillRect(r - i * 4, u, 5, 1), t.fillStyle = f.K0, t.fillRect(S - 2, u - 5, 5, 11), t.fillStyle = f.GOLD.mid, t.fillRect(S - 1, u - 4, 3, 9), t.fillStyle = f.GOLD.hi, t.fillRect(S, u - 4, 1, 9), t.fillStyle = f.K0, t.fillRect(S - i * 5, u - 2, 5, 5), t.fillStyle = f.K3, t.fillRect(S - i * 4, u - 1, 3, 3), h > 0.18 && h < 0.72 && W(t, r + i * 2, u, 4, f.K3, f.K0);
        return;
      }
      const L = [
        { dy: -5, d: 0, len: 20 },
        { dy: 4, d: 0.14, len: 22 },
        { dy: -1, d: 0.28, len: 25 }
      ];
      for (const S of L) {
        const _ = l((h - S.d) / 0.56, 0, 1);
        if (_ <= 0 || _ >= 1) continue;
        const X = _ < 0.45 ? A(_ / 0.45) : 1 - M((_ - 0.45) / 0.55), V = Math.round(d(T + i * 6, s, X)), q = g + S.dy, x = V - i * Math.round(S.len * e);
        O(t, x, q, V, q, f.K0, 3), O(t, x, q, V, q, f.K3, 1), t.fillStyle = o.hi, t.fillRect(V - i * 3, q, 4, 1), t.fillStyle = f.K0, t.fillRect(x - 2, q - 3, 4, 7), t.fillStyle = f.GOLD.hi, t.fillRect(x - 1, q - 2, 2, 5), t.fillStyle = f.K0, t.fillRect(x - i, q - 1, 1, 3), t.fillStyle = f.K3, t.fillRect(x - i * 3, q, 2, 1), _ > 0.2 && _ < 0.72 && W(t, V + i, q, _ < 0.42 ? 3 : 2, f.K3, f.K0);
      }
      return;
    }
    const w = I || "spear_willow", E = Math.max(26, Math.round((w === "spear_lance" ? 38 : 36) * e)), b = r - i * E;
    if (h >= 0.14 && h < 0.78) {
      const y = l((h - 0.14) / 0.64, 0, 1), L = w === "spear_lance" ? [
        { off: 6, rMax: 11, col: f.K3 },
        { off: 15, rMax: 8, col: o.hi },
        { off: 24, rMax: 5, col: f.GOLD.hi }
      ] : [
        { off: 7, rMax: 9, col: f.K3 },
        { off: 16, rMax: 6, col: o.hi }
      ];
      for (const S of L) {
        const _ = r - i * Math.round(S.off + y * 5), X = Math.max(3, Math.round((3 + y * S.rMax) * e));
        for (let V = 0; V < 14; V++) {
          const q = V / 14 * Math.PI * 2, x = Math.round(_ + Math.cos(q) * 2), P = Math.round(u + Math.sin(q) * X);
          y > 0.6 && (V & 1) === 1 || (t.fillStyle = f.K0, t.fillRect(x, P + 1, 1, 1), t.fillStyle = Math.cos(q) * i > 0 ? S.col : f.K2, t.fillRect(x, P, 1, 1));
        }
      }
    }
    if (w === "spear_lance") {
      const y = b + i * 8, L = Math.max(16, Math.abs(r - y));
      O(t, b, u, y, u, f.K0, 4), O(t, b, u, y, u, f.GOLD.dark, 2);
      for (let S = 0; S <= L; S++) {
        const _ = S / L, X = Math.max(0, Math.round((1 - _) * 4)), V = y + i * S;
        t.fillStyle = f.K0, t.fillRect(V, u - X - 1, 1, X * 2 + 3), t.fillStyle = (S >> 1) % 3 === 0 ? o.mid : f.K2, t.fillRect(V, u - X, 1, X * 2 + 1), t.fillStyle = f.K3, t.fillRect(V, u - X, 1, Math.max(1, X));
      }
      t.fillStyle = f.K0, t.fillRect(y - 2, u - 6, 5, 13), t.fillStyle = f.GOLD.mid, t.fillRect(y - 1, u - 5, 3, 11), t.fillStyle = f.GOLD.hi, t.fillRect(y + (i > 0 ? 1 : -1), u - 5, 1, 11), h >= 0.18 && h < 0.72 && W(t, r + i * 2, u, Math.max(3, Math.round(5 * e)), f.K3, f.K0);
      return;
    }
    const N = r - i * 10;
    if (O(t, b, u, N, u, f.K0, 3), t.fillStyle = f.GOLD.dark, t.fillRect(Math.min(b, N), u, Math.abs(N - b), 1), t.fillStyle = f.K3, t.fillRect(Math.min(b, N), u - 1, Math.abs(N - b), 1), t.fillStyle = f.GOLD.hi, t.fillRect(N - i, u - 1, 2, 3), w === "spear_halberd") {
      const y = N + i * 2;
      for (const S of [-1, 1])
        t.fillStyle = f.K0, t.fillRect(y - i * 3, u + S * 2 - (S < 0 ? 5 : 0), 7, 6), t.fillStyle = f.K2, t.fillRect(y - i * 2, u + S * 2 - (S < 0 ? 3 : 0), 4, 4), t.fillStyle = f.K3, t.fillRect(y + i, u + S * 3 - (S < 0 ? 3 : 0), 2, 4), t.fillStyle = o.hi, t.fillRect(y + i * 2, u + S * 5, 1, 2);
      const L = [1, 1, 2, 2, 1, 1, 1, 1, 0, 0];
      for (let S = 0; S < L.length; S++) {
        const _ = N + i * (S + 1), X = L[S] ?? 0;
        t.fillStyle = f.K0, t.fillRect(_, u - X - 1, 1, X * 2 + 3), t.fillStyle = f.K2, t.fillRect(_, u, 1, X + 1), t.fillStyle = f.K3, t.fillRect(_, u - X, 1, X + 1);
      }
      h >= 0.18 && h < 0.72 && W(t, r + i * 2, u, Math.max(2, Math.round(4 * e)), f.K3, f.K0);
      return;
    }
    const p = Math.round(Math.sin(h * 18) * 1.2), k = N - i * 2;
    t.fillStyle = f.K0, t.fillRect(k - i * 4, u + 1, 6, 3), t.fillStyle = o.mid, t.fillRect(k - i * 3, u + 1, 4, 2), t.fillStyle = o.hi, t.fillRect(k - i * 5, u + 2 + p, 3, 1);
    const R = [1, 2, 2, 3, 2, 2, 1, 1, 1, 0];
    for (let y = 0; y < R.length; y++) {
      const L = N + i * (y + 1), S = R[y] ?? 0;
      t.fillStyle = f.K0, t.fillRect(L, u - S - 1, 1, S * 2 + 3);
    }
    for (let y = 0; y < R.length; y++) {
      const L = N + i * (y + 1), S = R[y] ?? 0;
      t.fillStyle = f.K2, t.fillRect(L, u, 1, S + 1), t.fillStyle = f.K3, t.fillRect(L, u - S, 1, S + 1), y >= 7 && (t.fillStyle = o.hi, t.fillRect(L, u, 1, 1));
    }
    h >= 0.18 && h < 0.72 && W(
      t,
      r + i * 2,
      u,
      Math.max(2, Math.round((h < 0.4 ? 4 : 2) * e)),
      f.K3,
      f.K0
    );
  }
  function U(t, Z, j, $, K, h, i, e, f = "") {
    if (K <= 0 || K >= 1) return;
    const o = f || "fist_gauntlet", n = Math.round(Z), I = Math.round(j), D = K < 0.42 ? A(K / 0.42) : K < 0.65 ? 1 : 1 - M((K - 0.65) / 0.35), m = Math.round(n - $ * Math.round((1 - D) * 16 + 4)), T = I;
    if (K >= 0.14) {
      const c = l((K - 0.14) / 0.86, 0, 1), s = 1 - c, g = o === "fist_monk" ? [
        { d: 0, rx: 5, ry: 13, col: i.K3 },
        { d: 5, rx: 4, ry: 10, col: i.GOLD.hi },
        { d: 10, rx: 3, ry: 7, col: e.hi }
      ] : [
        { d: 0, rx: 4, ry: 11, col: i.K3 },
        { d: 5, rx: 3, ry: 8, col: e.hi }
      ];
      for (const r of g) {
        const u = Math.max(2, Math.round((r.rx + c * 6) * h)), w = Math.max(4, Math.round((r.ry + c * 9) * h)), E = n + $ * Math.round(r.d + c * 5);
        for (let b = -6; b <= 6; b++) {
          const N = ($ > 0 ? 0 : Math.PI) + b * 0.22, p = Math.round(E + Math.cos(N) * u), k = Math.round(I + Math.sin(N) * w);
          s < 0.55 && (b & 1) === 0 || (t.fillStyle = i.K0, t.fillRect(p - 1, k - 1, 3, 3), t.fillStyle = s > 0.45 ? r.col : i.K2, t.fillRect(p, k, 1, 1));
        }
      }
    }
    if (K < 0.82)
      if (o === "fist_monk") {
        const g = m - 3, r = T - 4, u = $ > 0 ? g - 5 : g + 7;
        t.fillStyle = i.K0, t.fillRect(u - 1, r + 1, 7, 7), t.fillStyle = i.K3, t.fillRect(u, r + 2, 5, 5), t.fillStyle = i.K2, t.fillRect(u + 1, r + 2, 1, 5), t.fillRect(u + 3, r + 2, 1, 5), t.fillStyle = i.K0, t.fillRect(g - 1, r, 9, 9), t.fillRect(g, r - 1, 7, 11), t.fillStyle = i.GOLD.hi, t.fillRect(g, r, 7, 9), t.fillStyle = i.K3, t.fillRect($ > 0 ? g + 7 - 2 : g, r + 1, 2, 7), t.fillStyle = e.mid, t.fillRect(g + 2, r + 3, 3, 3);
      } else {
        const g = m - 4, r = T - 3, u = $ > 0 ? g - 4 : g + 9;
        t.fillStyle = i.K0, t.fillRect(u - 1, r, 6, 7), t.fillStyle = e.dark, t.fillRect(u, r + 1, 4, 5), t.fillStyle = e.hi, t.fillRect(u + ($ > 0 ? 2 : 1), r + 1, 1, 5), t.fillStyle = i.K0, t.fillRect(g - 1, r, 11, 7), t.fillRect(g, r - 1, 9, 9), t.fillStyle = o === "fist_claw" ? i.K1 : i.K2, t.fillRect(g, r, 9, 7), t.fillStyle = i.K3, t.fillRect(g + 1, r, 7, 2);
        const w = $ > 0 ? g + 9 - 2 : g + 1;
        if (t.fillStyle = i.K0, t.fillRect(w, r + 2, 1, 1), t.fillRect(w, r + 4, 1, 1), t.fillStyle = i.K3, t.fillRect($ > 0 ? g + 9 - 1 : g, r + 1, 1, 5), o === "fist_claw") {
          const E = $ > 0 ? g + 9 : g - 1, b = [
            [-2, 6],
            [0, 8],
            [2, 6]
          ];
          for (const [N, p] of b) {
            const k = E + $ * p;
            O(t, E, T + N, k, T + N, i.K0, 3), O(t, E, T + N, k, T + N, i.K3, 1), t.fillStyle = e.hi, t.fillRect(k - $, T + N, 2, 1);
          }
        }
      }
    K < 0.48 && W(t, n + $ * 2, I, Math.max(3, Math.round(5 * h)), i.K3, i.K0);
  }
  function Q(t, Z, j, $, K, h, i, e, f, o = !1) {
    var k;
    const n = Math.round(Z), I = Math.round(j), D = Math.max(7, Math.round($)), m = Math.max(8, Math.round(K)), T = h > 0 ? Math.max(-D - 4, -Math.round(D * 0.38)) : -D - 4, c = h < 0 ? Math.min(D + 4, Math.round(D * 0.38)) : D + 4, s = i > 0.56 ? (i - 0.56) / 0.44 : 0, g = h * (o ? 3.8 : 2.7), r = h * (o ? -4.5 : -3.3), u = 1 / D, w = 1 / m, E = 1 / (D * 0.76), b = 1 / (m * 0.86), N = f.core || e.K3, p = f.outline || ((k = e.OUTLINE) == null ? void 0 : k.ink) || e.K0;
    for (let R = -m - 2; R <= m + 2; R++) {
      const y = R * w;
      if (Math.abs(y) > 1.05) continue;
      const L = y * y, S = R * b * (R * b), _ = I + R, X = Vt[(_ % 4 + 4) % 4];
      if (X)
        for (let V = T; V <= c; V++) {
          const q = (V - g) * u, x = q * q + L;
          if (x <= 1) {
            const P = (V - r) * E, H = P * P + S;
            if (H >= 0.82) {
              const J = (X[((n + V) % 4 + 4) % 4] ?? 0) * 0.0625;
              if (s > 0 && J < s * 1.25) continue;
              x > 0.84 ? t.fillStyle = o ? N : J > 0.25 ? f.hi : f.mid : H < 0.96 ? t.fillStyle = J > 0.42 ? f.dark : p : x > 0.62 ? t.fillStyle = N : x > 0.42 ? t.fillStyle = f.hi : t.fillStyle = f.mid, t.fillRect(n + V, _, 1, 1);
            }
          }
        }
    }
  }
  function B(t, Z, j, $, K, h, i, e, f, o = !1, n = "") {
    if (K <= 0.01 || K >= 0.78) return;
    const I = A(l(K / 0.54, 0, 1)), D = i === "blade_axe", m = i === "blade_saber", T = n === "sword_greatsword", c = n === "axe_scythe", s = n === "saber_katana", g = n === "saber_tangdao", r = Math.round(Z - $ * Math.round((D || T ? 17 : 13) * h)), u = Math.round(j + Math.round((D ? 2 : 1) * h)), E = Math.round((c ? 27 : D ? 25 : T ? 28 : s || g ? 24 : m ? 21 : 23) * h), b = $ > 0 ? -Math.PI * 0.8 : -Math.PI * 0.2, N = $ > 0 ? Math.PI * 0.26 : Math.PI * 0.74, p = d(b, N, I), k = Math.cos(p), R = Math.sin(p), y = -R * $, L = k * $, S = Math.round(r + k * Math.round(3 * h)), _ = Math.round(u + R * Math.round(3 * h)), X = Math.round(r + k * E), V = Math.round(u + R * E);
    if (D) {
      const Ke = n || "axe_crescent";
      O(t, S, _, X, V, e.K0, 3), O(
        t,
        S,
        _,
        X,
        V,
        Ke === "axe_scythe" ? e.K2 : e.GOLD.dark,
        1
      );
      const he = Math.round(r + k * (E - 4)), Me = Math.round(u + R * (E - 4));
      if (Ke === "axe_scythe") {
        const ue = Math.round(he + y * 7 - k * 1), ye = Math.round(Me + L * 7 - R * 1), _e = Math.round(he + y * 12 - k * 6), te = Math.round(Me + L * 12 - R * 6);
        O(t, he, Me, ue, ye, e.K0, 5), O(t, ue, ye, _e, te, e.K0, 3), O(t, he, Me, ue, ye, e.K2, 3), O(t, ue, ye, _e, te, e.K2, 1), O(
          t,
          Math.round(he - k),
          Math.round(Me - R),
          Math.round(ue - k),
          Math.round(ye - R),
          e.K3,
          1
        ), O(
          t,
          Math.round(ue - k),
          Math.round(ye - R),
          _e,
          te,
          f.hi,
          1
        ), t.fillStyle = e.K0, t.fillRect(X - 1, V - 1, 3, 3), t.fillStyle = e.GOLD.hi, t.fillRect(X, V, 1, 1);
        return;
      }
      if (Ke === "axe_double") {
        for (const ue of [-1, 1]) {
          for (let ye = -4; ye <= 4; ye++) {
            const _e = (Math.abs(ye) >= 3 ? 7 : 5) + (o ? 1 : 0), te = Math.abs(ye) >= 3 ? 2 : 0, se = Math.round(he + k * (ye * 0.72) + y * te * ue), re = Math.round(Me + R * (ye * 0.72) + L * te * ue), ae = Math.round(he + k * (ye * 0.96) + y * _e * ue), Se = Math.round(Me + R * (ye * 0.96) + L * _e * ue);
            O(t, se, re, ae, Se, e.K0, 3);
          }
          for (let ye = -4; ye <= 4; ye++) {
            const _e = (Math.abs(ye) >= 3 ? 6 : 4) + (o ? 1 : 0), te = Math.abs(ye) >= 3 ? 2 : 0, se = Math.round(he + k * (ye * 0.72) + y * te * ue), re = Math.round(Me + R * (ye * 0.72) + L * te * ue), ae = Math.round(he + k * (ye * 0.96) + y * _e * ue), Se = Math.round(Me + R * (ye * 0.96) + L * _e * ue);
            O(t, se, re, ae, Se, e.K2, 1), t.fillStyle = Math.abs(ye) <= 2 ? e.K3 : f.hi, t.fillRect(ae, Se, 1, 1);
          }
        }
        t.fillStyle = e.GOLD.hi, t.fillRect(he, Me, 2, 2);
        return;
      }
      O(t, he, Me, Math.round(he - y * 4), Math.round(Me - L * 4), e.K0, 3), O(t, he, Me, Math.round(he - y * 4), Math.round(Me - L * 4), e.K3, 1);
      for (let ue = -4; ue <= 4; ue++) {
        const ye = (Math.abs(ue) >= 3 ? 8 : 6) + (o ? 1 : 0), _e = Math.abs(ue) >= 3 ? 2 : 0, te = Math.round(he + k * (ue * 0.7) + y * _e), se = Math.round(Me + R * (ue * 0.7) + L * _e), re = Math.round(he + k * (ue * 0.95) + y * ye), ae = Math.round(Me + R * (ue * 0.95) + L * ye);
        O(t, te, se, re, ae, e.K0, 3);
      }
      for (let ue = -4; ue <= 4; ue++) {
        const ye = (Math.abs(ue) >= 3 ? 7 : 5) + (o ? 1 : 0), _e = Math.abs(ue) >= 3 ? 2 : 0, te = Math.round(he + k * (ue * 0.7) + y * _e), se = Math.round(Me + R * (ue * 0.7) + L * _e), re = Math.round(he + k * (ue * 0.95) + y * ye), ae = Math.round(Me + R * (ue * 0.95) + L * ye);
        O(t, te, se, re, ae, e.K2, 1), t.fillStyle = Math.abs(ue) <= 2 ? e.K3 : f.hi, t.fillRect(re, ae, 1, 1), t.fillRect(Math.round(re + y * 0.6), Math.round(ae + L * 0.6), 1, 1);
      }
      return;
    }
    if (m) {
      const Ke = n || "saber_scimitar";
      if (Ke === "saber_tangdao") {
        const se = Math.round(S - k * 5), re = Math.round(_ - R * 5);
        O(t, se, re, S, _, e.K0, 3), O(t, se, re, S, _, e.RED.dark, 1), O(t, S, _, X, V, e.K0, 4), O(t, S, _, X, V, e.K2, 2), O(
          t,
          Math.round(S + y * 0.9),
          Math.round(_ + L * 0.9),
          X,
          V,
          e.K3,
          1
        );
        const ae = Math.round(S - y * 2), Se = Math.round(_ - L * 2), de = Math.round(S + y * 2), ge = Math.round(_ + L * 2);
        O(t, ae, Se, de, ge, e.K0, 3), O(t, ae, Se, de, ge, e.GOLD.hi, 1);
        const we = Math.round(S + k * 2), De = Math.round(_ + R * 2);
        t.fillStyle = e.GOLD.mid, t.fillRect(we - 1, De - 1, 2, 2);
        return;
      }
      if (Ke === "saber_katana") {
        const se = Math.round(S - k * 6), re = Math.round(_ - R * 6);
        O(t, se, re, S, _, e.K0, 3), O(t, se, re, S, _, e.K1, 1), t.fillStyle = e.K3, t.fillRect(
          Math.round((se + S) * 0.5),
          Math.round((re + _) * 0.5),
          1,
          1
        );
        const ae = Math.round((S + X) * 0.5 + y * 1.5), Se = Math.round((_ + V) * 0.5 + L * 1.5);
        O(t, S, _, ae, Se, e.K0, 3), O(t, ae, Se, X, V, e.K0, 3), O(t, S, _, ae, Se, e.K2, 1), O(
          t,
          Math.round(S + y * 0.8),
          Math.round(_ + L * 0.8),
          Math.round(ae + y * 0.8),
          Math.round(Se + L * 0.8),
          e.K3,
          1
        ), O(t, ae, Se, X, V, e.K3, 1), t.fillStyle = e.K0, t.fillRect(S - 2, _ - 2, 5, 5), t.fillStyle = e.GOLD.hi, t.fillRect(S - 1, _ - 1, 3, 3), t.fillStyle = e.GOLD.dark, t.fillRect(S, _, 1, 1);
        return;
      }
      const he = Math.round((S + X) * 0.5 + y * 3.4), Me = Math.round((_ + V) * 0.5 + L * 3.4);
      O(t, S, _, he, Me, e.K0, 4), O(t, he, Me, X, V, e.K0, 4), O(t, S, _, he, Me, e.K2, 2), O(t, he, Me, X, V, e.K2, 2), O(
        t,
        Math.round(S + y),
        Math.round(_ + L),
        Math.round(he + y),
        Math.round(Me + L),
        e.K3,
        1
      ), O(t, Math.round(he + y), Math.round(Me + L), X, V, e.K3, 1);
      const ue = Math.round(S - y * 3), ye = Math.round(_ - L * 3), _e = Math.round(S + y * 3), te = Math.round(_ + L * 3);
      O(t, ue, ye, _e, te, e.K0, 3), O(t, ue, ye, _e, te, e.GOLD.hi, 1);
      return;
    }
    const q = n || "sword_knight", x = q === "sword_greatsword" ? 6 : q === "sword_broadsword" || o ? 5 : 4, P = q === "sword_greatsword" ? 4 : q === "sword_broadsword" || o ? 3 : 2, H = q === "sword_broadsword" ? 0.8 : q === "sword_greatsword" ? 0.76 : 0.68, J = Math.round(d(S, X, H)), C = Math.round(d(_, V, H));
    O(t, S, _, J, C, e.K0, x), O(t, J, C, X, V, e.K0, 3), O(t, S, _, J, C, e.K2, P), q === "sword_greatsword" ? (O(
      t,
      Math.round(S + y),
      Math.round(_ + L),
      Math.round(J + y),
      Math.round(C + L),
      e.K3,
      1
    ), O(
      t,
      Math.round(S - y),
      Math.round(_ - L),
      Math.round(J - y),
      Math.round(C - L),
      e.K3,
      1
    ), O(t, S, _, J, C, e.K1, 1)) : O(t, S, _, X, V, e.K3, 1);
    const ie = q === "sword_greatsword" ? 7 : q === "sword_broadsword" ? 5 : o ? 6 : 4, v = Math.round(S - y * ie), ee = Math.round(_ - L * ie), oe = Math.round(S + y * ie), ce = Math.round(_ + L * ie);
    O(t, v, ee, oe, ce, e.K0, 3), O(
      t,
      v,
      ee,
      oe,
      ce,
      q === "sword_broadsword" ? e.K3 : e.GOLD.hi,
      1
    );
    const ne = q === "sword_greatsword" ? 6 : 3, fe = Math.round(S - k * ne), Re = Math.round(_ - R * ne);
    q === "sword_greatsword" && (O(t, fe, Re, S, _, e.K0, 3), O(t, fe, Re, S, _, e.GOLD.dark, 1)), t.fillStyle = e.K0, t.fillRect(fe - 1, Re - 1, 3, 3), t.fillStyle = e.GOLD.mid, t.fillRect(fe, Re, 1, 1);
  }
  function z(t, Z, j, $, K, h, i, e, f = 1, o = !1, n = !1, I = "") {
    const D = I || "hammer_maul", m = l(K / 0.56, 0, 1), T = A(m), c = Math.round(Z - $ * (o ? 16 : 22) * h), s = Math.round(j - (o ? 26 : n ? 8 : 14) * h), g = Math.round((o ? 28 : 25) * h), r = n ? $ > 0 ? Math.PI * 0.32 : Math.PI * 0.68 : $ > 0 ? -Math.PI * (o ? 0.96 : 0.86) : -Math.PI * (o ? 0.04 : 0.14), u = n ? $ > 0 ? -Math.PI * 0.22 : Math.PI * 1.22 : $ > 0 ? 0.14 : Math.PI - 0.14, w = d(r, u, T), E = Math.round(c + Math.cos(w) * g), b = Math.round(s + Math.sin(w) * g);
    if (K < 0.72) {
      const N = K > 0.44 ? 1 - (K - 0.44) / 0.28 : 1, p = 12;
      for (let k = 0; k <= p; k++) {
        const R = k / p, y = d(r, w, R), L = Math.round(c + Math.cos(y) * g), S = Math.round(s + Math.sin(y) * g), _ = Math.max(1, Math.round((1.5 + R * 4.2) * h * N));
        t.fillStyle = i.K0, t.fillRect(L - _ - 1, S - _ - 1, _ * 2 + 2, _ * 2 + 2), t.fillStyle = R > 0.72 ? i.K3 : R > 0.38 ? e.hi : e.mid, t.fillRect(L - _, S - _, _ * 2, _ * 2);
      }
    }
    if (K < 0.8) {
      const N = Math.cos(w), p = Math.sin(w), k = Math.abs(N) >= Math.abs(p) * 0.85;
      G(t, D === "hammer_holy" ? i.GOLD.hi : e.hi, (R) => {
        if (O(R, c, s, E, b, i.K0, 3), O(
          R,
          c,
          s,
          E,
          b,
          D === "hammer_holy" ? i.GOLD.mid : i.GOLD.dark,
          1
        ), R.fillStyle = i.K0, R.fillRect(c - 2, s - 2, 5, 5), R.fillStyle = i.GOLD.hi, R.fillRect(c - 1, s - 1, 3, 3), D === "hammer_mace") {
          const y = Math.max(4, Math.round(4.8 * h));
          R.fillStyle = i.K0, R.fillRect(E - y - 1, b - y + 1, y * 2 + 3, y * 2 - 1), R.fillRect(E - y + 1, b - y - 1, y * 2 - 1, y * 2 + 3), R.fillStyle = i.K1, R.fillRect(E - y, b - y + 1, y * 2 + 1, y * 2 - 1), R.fillStyle = i.K2, R.fillRect(E - y + 1, b - y, y * 2 - 1, y), R.fillStyle = i.K3, R.fillRect(E - 1, b - y + 1, 3, 2);
          const L = y + 2, S = [
            [0, -L],
            [0, L],
            [-L, 0],
            [L, 0],
            [-y, -y],
            [y, -y],
            [-y, y],
            [y, y]
          ];
          for (const [_, X] of S)
            R.fillStyle = i.K0, R.fillRect(E + _ - 1, b + X - 1, 3, 3), R.fillStyle = _ === 0 || X === 0 ? i.K3 : e.hi, R.fillRect(E + _, b + X, 1, 1);
        } else if (D === "hammer_holy") {
          const y = Math.round(k ? 5.2 * h : 7.2 * h), L = Math.round(k ? 7.2 * h : 5.2 * h);
          R.fillStyle = i.K0, R.fillRect(E - y - 1, b - L, y * 2 + 3, L * 2 + 1), R.fillRect(E - y, b - L - 1, y * 2 + 1, L * 2 + 3), R.fillStyle = i.GOLD.dark, R.fillRect(E - y, b - L, y * 2 + 1, L * 2 + 1), R.fillStyle = i.GOLD.mid, R.fillRect(E - y + 1, b - L + 1, y * 2 - 1, L * 2 - 1), R.fillStyle = i.GOLD.hi, R.fillRect(E - y + 1, b - L, y * 2 - 1, 2), R.fillStyle = i.K3, R.fillRect(E - 1, b - Math.min(4, L - 1), 3, Math.min(9, L * 2 - 1)), R.fillRect(E - Math.min(4, y - 1), b - 1, Math.min(9, y * 2 - 1), 3);
        } else {
          const y = Math.round(k ? 4.5 * h : 6.5 * h), L = Math.round(k ? 6.5 * h : 4.5 * h);
          R.fillStyle = i.K0, R.fillRect(E - y - 1, b - L, y * 2 + 3, L * 2 + 1), R.fillRect(E - y, b - L - 1, y * 2 + 1, L * 2 + 3), R.fillStyle = i.K1, R.fillRect(E - y, b - L, y * 2 + 1, L * 2 + 1), R.fillStyle = i.K2, R.fillRect(E - y + 1, b - L + 1, y * 2 - 1, L), k ? (R.fillStyle = i.K3, R.fillRect(E - y + 1, b - L, y * 2 - 1, 1), R.fillRect(E - y + 1, b + L, y * 2 - 1, 1), R.fillStyle = i.GOLD.mid, R.fillRect(E - y, b - 1, y * 2 + 1, 3), R.fillStyle = e.hi, R.fillRect(E - y + 1, b, y * 2 - 1, 1)) : (R.fillStyle = i.K3, R.fillRect(E - y, b - L + 1, 1, L * 2 - 1), R.fillRect(E + y, b - L + 1, 1, L * 2 - 1), R.fillStyle = i.GOLD.mid, R.fillRect(E - 1, b - L, 3, L * 2 + 1), R.fillStyle = e.hi, R.fillRect(E, b - L + 1, 1, L * 2 - 1));
        }
      });
    }
    if (K > 0.26) {
      const N = l((K - 0.26) / 0.74, 0, 1);
      Y(
        t,
        Z,
        j - 2,
        Math.round((24 + f * 5) * h),
        Math.round(6 * h),
        N,
        i,
        e
      ), N < 0.45 && W(
        t,
        Z,
        j - 8,
        Math.round((6 + f) * h),
        i.K3,
        i.K0
      );
    }
  }
  return {
    drawThrustCone: F,
    drawKineticBurst: U,
    drawCrescentSmear: Q,
    drawMeleeWeaponSweep: B,
    drawHammerWeapon: z
  };
}
function Kn(a) {
  const {
    clamp: l,
    lerp: d,
    easeOutQuad: M,
    easeOutExpo: A,
    makeRng: O,
    drawPxLine: W,
    drawCenteredPxLine: Y,
    drawPixelSpark: G,
    drawSolidDiamond: F,
    drawDitheredCloud: U,
    drawShockRing: Q,
    drawWith1pxRim: B
  } = a;
  function z(e, f, o, n, I, D, m, T, c = "") {
    const s = c || "bow_recurve", g = s === "bow_short", r = s === "bow_compound", u = Math.round(f + n * ((g ? 9 : 10) - D * 2)), w = Math.round(o), E = Math.round(l(I, 0, 1) * (g ? 4 : 5)), b = g ? [
      [-1, -6],
      [1, -4],
      [2, -2],
      [3, 0],
      [2, 2],
      [1, 4],
      [-1, 6]
    ] : r ? [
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
    for (const [y, L] of b) {
      const S = u + n * y, _ = w + L;
      e.fillStyle = m.K0, e.fillRect(S - 1, _ - 1, 4, 3);
    }
    for (let y = 0; y < b.length; y++) {
      const L = b[y];
      if (!L) continue;
      const [S, _] = L, X = u + n * S, V = w + _, q = y === 0 || y === b.length - 1, x = Math.abs(_) <= 1;
      e.fillStyle = q ? m.K3 : x ? T.mid : r ? m.K2 : m.GOLD.dark, e.fillRect(X, V, 2, 1), !q && !x && (e.fillStyle = r ? m.K3 : m.GOLD.hi, e.fillRect(X + (n > 0 ? 1 : 0), V, 1, 1));
    }
    if (r)
      for (const y of [-10, 10]) {
        const L = u - n * 2, S = w + y;
        e.fillStyle = m.K0, e.fillRect(L - 2, S - 2, 5, 5), e.fillStyle = m.GOLD.mid, e.fillRect(L - 1, S - 1, 3, 3), e.fillStyle = m.K3, e.fillRect(L, S, 1, 1);
      }
    const N = b[0];
    if (!N) return;
    const p = N[1], k = u + n * N[0], R = k - n * E;
    if (W(e, k, w + p + 1, R, w, m.K3, 1), W(e, k, w - p - 1, R, w, m.K3, 1), I > 0.08) {
      const y = u + n * ((g ? 6 : 7) - Math.round(E * 0.5));
      Y(e, R, w, y, w, m.K0, 3), Y(e, R, w, y, w, m.K3, 1), e.fillStyle = s === "volley_fire" ? m.RED.mid : T.hi, e.fillRect(y - n, w - 1, 2, 3), e.fillStyle = m.K3, e.fillRect(y, w, 2, 1);
    }
  }
  function t(e, f, o, n, I, D, m, T, c = "") {
    const s = c || "xbow_heavy", g = s === "xbow_hand", r = s === "xbow_repeater", u = Math.round(f + n * ((g ? 6 : 7) - D * 3)), w = Math.round(o), E = g ? 10 : 14, b = n > 0 ? u - (g ? 2 : 4) : u - E + (g ? 2 : 4);
    if (e.fillStyle = m.K0, e.fillRect(b - 1, w - 3, E + 2, 6), e.fillRect((n > 0 ? b : b + E - 4) - 1, w + 2, 6, 5), e.fillStyle = m.GOLD.dark, e.fillRect(b, w - 1, E, 3), e.fillStyle = m.GOLD.mid, e.fillRect(n > 0 ? b : b + E - 4, w + 2, 4, 4), e.fillStyle = m.K2, e.fillRect(b + 2, w - 2, E - 3, 2), e.fillStyle = m.K3, e.fillRect(b + 3, w - 2, E - 4, 1), r) {
      const R = n > 0 ? b + 3 : b + 4;
      e.fillStyle = m.K0, e.fillRect(R - 1, w - 7, 9, 6), e.fillStyle = m.GOLD.mid, e.fillRect(R, w - 6, 7, 4), e.fillStyle = m.K3, e.fillRect(R + 1, w - 6, 5, 1);
    }
    const N = u + n * (g ? 5 : 6), p = g ? 5 : 8;
    e.fillStyle = m.K0, e.fillRect(N - 2, w - p, 5, p * 2 + 1), e.fillRect(N - n * 2 - 1, w - p - 1, 4, 4), e.fillRect(N - n * 2 - 1, w + p - 2, 4, 4), e.fillStyle = m.K2, e.fillRect(N - 1, w - p + 1, 3, p * 2 - 1), e.fillStyle = m.K3, e.fillRect(N + (n > 0 ? 0 : -1), w - p + 1, 1, p * 2 - 1), e.fillStyle = T.hi, e.fillRect(N - n * 2, w - p, 2, 2), e.fillRect(N - n * 2, w + p - 1, 2, 2);
    const k = u + n * (I ? 0 : 4);
    if (W(e, N - n, w - p + 1, k, w - 1, m.K3, 1), W(e, N - n, w + p - 1, k, w - 1, m.K3, 1), I) {
      const R = N + n * (g ? 4 : 5);
      e.fillStyle = m.K0, e.fillRect(Math.min(k, R) - 1, w - 3, Math.abs(R - k) + 3, 4), e.fillStyle = m.K3, e.fillRect(Math.min(k, R), w - 2, Math.abs(R - k) + 1, 2), e.fillStyle = T.hi, e.fillRect(R - n, w - 2, 2, 2);
    }
  }
  function Z(e, f, o, n, I, D, m, T = "") {
    const c = T || "gun_revolver", s = c === "gun_rifle", g = c === "gun_shotgun" || c === "gunfire_buckshot", r = c === "gunfire_smg", u = c === "gunfire_mg", w = Math.round(f + n * (7 - I * 3)), E = Math.round(o - I * 2), b = s || u ? 17 : g ? 14 : 13, N = g || u ? 5 : 4, p = n > 0 ? w : w - b, k = n > 0 ? w - 3 : w - 2;
    if (e.fillStyle = D.K0, e.fillRect(p - 1, E - 4, b + 2, N + 2), e.fillRect(k - 1, E + 1, 6, 7), s || u) {
      const R = n > 0 ? p - 6 : p + b;
      e.fillStyle = D.K0, e.fillRect(R - 1, E - 2, 8, 6), e.fillStyle = D.GOLD.dark, e.fillRect(R, E - 1, 6, 4), e.fillStyle = D.GOLD.mid, e.fillRect(R, E - 1, 6, 1);
    }
    if (e.fillStyle = D.K1, e.fillRect(p, E - 3, b, N), e.fillStyle = D.K2, e.fillRect(p, E - 3, b, 2), e.fillStyle = D.K3, e.fillRect(p + 1, E - 3, b - 2, 1), g)
      e.fillStyle = D.K0, e.fillRect(p + 1, E - 1, b - 2, 1), e.fillStyle = D.GOLD.mid, e.fillRect(n > 0 ? p + 2 : p + b - 7, E, 5, 2);
    else if (r) {
      const R = n > 0 ? p + 5 : p + b - 8;
      e.fillStyle = D.K0, e.fillRect(R - 1, E + 1, 5, 7), e.fillStyle = D.K2, e.fillRect(R, E + 1, 3, 5), e.fillStyle = m.hi, e.fillRect(R + 1, E + 2, 1, 3);
    } else if (u) {
      const R = n > 0 ? p + 4 : p + b - 10;
      e.fillStyle = D.K0, e.fillRect(R - 1, E + 1, 8, 6), e.fillStyle = D.GOLD.dark, e.fillRect(R, E + 2, 6, 4), e.fillStyle = D.GOLD.hi, e.fillRect(R + 1, E + 2, 4, 1);
    } else {
      const R = n > 0 ? p + 1 : p + b - 6;
      e.fillStyle = m.mid, e.fillRect(R, E - 1, 5, 2);
    }
    e.fillStyle = D.K3, e.fillRect(n > 0 ? p + b - 1 : p, E - 4, 1, 1), e.fillStyle = D.GOLD.dark, e.fillRect(k, E + 1, 4, 5), e.fillStyle = D.GOLD.mid, e.fillRect(k + (n > 0 ? 1 : 2), E + 2, 1, 3);
  }
  function j(e, f, o, n, I, D, m, T = "") {
    const c = T || "staff_crescent";
    if (c === "staff_tome") {
      const k = Math.round(f + n * 12), R = Math.round(o - 3 - Math.round(I * 2));
      e.fillStyle = D.K0, e.fillRect(k - 8, R - 5, 17, 11), e.fillStyle = m.dark, e.fillRect(k - 7, R - 4, 15, 9), e.fillStyle = D.K3, e.fillRect(k - 6, R - 4, 5, 7), e.fillRect(k + 2, R - 4, 5, 7), e.fillStyle = D.K2, e.fillRect(k - 6, R + 2, 5, 1), e.fillRect(k + 2, R + 2, 5, 1), e.fillStyle = D.GOLD.hi, e.fillRect(k, R - 4, 1, 8), e.fillStyle = m.mid, e.fillRect(k - 5, R - 3, 3, 1), e.fillRect(k - 5, R - 1, 3, 1), e.fillRect(k + 3, R - 3, 3, 1), e.fillRect(k + 3, R - 1, 3, 1), I > 0.25 && G(e, k, R - 7, 2, m.hi, D.K0);
      return;
    }
    if (c === "staff_scepter") {
      const k = Math.round(f + n * 7), R = Math.round(o + 7), y = Math.round(f + n * 13), L = Math.round(o - 6);
      Y(e, k, R, y, L, D.K0, 4), Y(e, k, R, y, L, D.GOLD.mid, 2), Y(e, k + n, R, y + n, L, D.GOLD.hi, 1), e.fillStyle = D.K0, e.fillRect(y - 5, L - 1, 11, 4), e.fillStyle = D.GOLD.hi, e.fillRect(y - 4, L, 9, 2), F(e, y, L - 4, 4, D, m.hi, m.mid, D.K3);
      return;
    }
    const s = Math.round(f + n * 6), g = Math.round(o + 11), r = Math.round(f + n * 13), u = Math.round(o - 10);
    Y(e, s, g, r, u, D.K0, 4), Y(e, s, g, r, u, D.GOLD.dark, 2), Y(e, s + n, g, r + n, u, D.GOLD.hi, 1), e.fillStyle = D.K0, e.fillRect(s - 2, g - 1, 5, 4), e.fillStyle = m.hi, e.fillRect(s - 1, g, 3, 2);
    const w = Math.round(d(s, r, 0.78)), E = Math.round(d(g, u, 0.78));
    e.fillStyle = D.K0, e.fillRect(w - 3, E - 1, 7, 4), e.fillStyle = D.K3, e.fillRect(w - 2, E, 5, 2), e.fillStyle = D.K0, e.fillRect(w - n * 5, E + 1, 5, 4), e.fillStyle = m.mid, e.fillRect(w - n * 4, E + 2, 3, 2), e.fillStyle = m.hi, e.fillRect(w - n * 5, E + 3, 2, 1);
    const b = r + n, N = u - 3;
    e.fillStyle = D.K0, e.fillRect(b - 5, N - 4, 3, 7), e.fillRect(b + 3, N - 4, 3, 7), e.fillRect(b - 4, N + 2, 9, 3), e.fillStyle = D.GOLD.mid, e.fillRect(b - 4, N - 3, 2, 5), e.fillRect(b + 3, N - 3, 2, 5), e.fillRect(b - 3, N + 2, 7, 2), e.fillStyle = D.GOLD.hi, e.fillRect(b - 4, N - 3, 1, 3), e.fillRect(b + 4, N - 3, 1, 3), e.fillStyle = D.K3, e.fillRect(b - 4, N - 3, 1, 1), e.fillRect(b + 4, N - 3, 1, 1);
    const p = N - 2 - (I > 0.5 ? 1 : 0);
    for (let k = -3; k <= 3; k++) {
      const R = 3 - Math.abs(k);
      e.fillStyle = D.K0, e.fillRect(b - R - 1, p + k, R * 2 + 3, 1), e.fillStyle = k > 0 ? m.dark : m.mid, e.fillRect(b - R, p + k, R * 2 + 1, 1), R >= 1 && k <= 0 && (e.fillStyle = m.hi, e.fillRect(b - R, p + k, R + 1, 1));
    }
    e.fillStyle = D.K3, e.fillRect(b - 1, p - 1, 2, 2);
  }
  function $(e, f, o, n, I, D, m, T, c, s, g = 0, r = 6, u = !0, w = "") {
    if (m <= 0 || m >= 1) return;
    const E = w === "volley_fire", b = w === "volley_pierce" || w === "bow_compound", N = w === "bow_short", p = Math.round(f + D * 12), k = Math.round(o - 2 + g), R = Math.round(n - D * 3), y = Math.round(I + g);
    if (u && m < 0.62) {
      const H = m < 0.16 ? 1 - m / 0.16 : 0;
      z(e, f, o - 2, D, 0, H, c, s, w);
    }
    const L = l(m / 0.62, 0, 1), S = M(L), _ = Math.round(d(p, R, S)), X = Math.round(d(k, y, S) - Math.sin(L * Math.PI) * r), V = Math.max(8, Math.round((N ? 10 : b ? 14 : 13) * T)), q = _ - D * V, x = L >= 1 ? Math.round(Math.sin(m * 70) * (1 - m) * 2) : 0, P = X + x;
    Y(e, q, P, _, X, c.K0, b ? 4 : 3), Y(
      e,
      q,
      P,
      _,
      X,
      b ? c.K2 : c.K3,
      b ? 2 : 1
    ), b && Y(e, q, P - 1, _, X - 1, c.K3, 1), e.fillStyle = c.K0, e.fillRect(q - D, P - 2, 4, 5), e.fillStyle = b ? c.GOLD.hi : E ? c.RED.hi : c.K3, e.fillRect(q, P - 2, 2, 1), e.fillRect(q + D, P - 1, 2, 1), e.fillRect(q, P + 2, 2, 1), e.fillRect(q + D, P + 1, 2, 1), E ? (e.fillStyle = c.K0, e.fillRect(_ - D * 3, X - 3, 6, 7), e.fillStyle = c.RED.mid, e.fillRect(_ - D * 2, X - 2, 4, 5), e.fillStyle = c.GOLD.hi, e.fillRect(_ - D, X - 1, 3, 3), e.fillStyle = c.K3, e.fillRect(_, X, 2, 1), L < 0.92 && (e.fillStyle = c.RED.mid, e.fillRect(_ - D * 5, X - 2, 2, 2), e.fillStyle = c.GOLD.hi, e.fillRect(_ - D * 8, X + 1, 2, 1))) : (e.fillStyle = c.K0, e.fillRect(_ - D * 2, X - 2, 4, 5), e.fillStyle = b ? c.K3 : s.hi, e.fillRect(_ - D * 2, X - 1, 2, 3), e.fillStyle = c.K3, e.fillRect(_ - D, X, 3, 1)), L >= 0.92 && m < 0.85 && G(
      e,
      R,
      y,
      Math.max(2, Math.round(3.5 * T)),
      E ? c.GOLD.hi : s.hi,
      c.K0
    );
  }
  function K(e, f, o, n, I, D, m, T, c, s, g = 0, r = "") {
    if (m <= 0 || m >= 1) return;
    const u = r || "xbow_heavy", w = u === "xbow_hand", E = u === "xbow_repeater", b = Math.round(f + D * (w ? 12 : 15)), N = Math.round(o - 2 + g), p = Math.round(n - D * 2), k = Math.round(I + g);
    if (m < 0.72) {
      const y = m < 0.22 ? A(1 - m / 0.22) : 0;
      t(e, f, o - 1, D, !1, y, c, s, u);
    }
    m < 0.16 && G(e, b - D * 2, N, 3, c.GOLD.hi, c.K0);
    const R = E ? [
      { d: 0, dy: -3 },
      { d: 0.16, dy: 3 }
    ] : [{ d: 0, dy: 0 }];
    for (const y of R) {
      const L = l((m - y.d) / (1 - y.d), 0, 1);
      if (L <= 0) continue;
      const S = l(L / 0.48, 0, 1), _ = A(S), X = Math.round(d(b, p, _)), V = Math.round(d(N + y.dy, k + y.dy, _)), q = Math.max(7, Math.round((w ? 8 : E ? 9 : 11) * T)), x = X - D * q, P = S >= 1 ? Math.round(Math.sin(L * 90) * (1 - L) * 1.5) : 0, H = V + P;
      if (!w && S > 0.12 && S < 0.92)
        for (const ie of E ? [4] : [4, 11]) {
          const v = x - D * ie;
          D > 0 && v <= b || D < 0 && v >= b || (e.fillStyle = c.K0, e.fillRect(v - D * 2, V - 3, 4, 7), e.fillStyle = ie === 4 ? c.K3 : s.hi, e.fillRect(v, V - 2, 1, 1), e.fillRect(v + D, V - 1, 1, 3), e.fillRect(v, V + 2, 1, 1));
        }
      const J = Math.min(x, X), C = Math.abs(X - x) + 1;
      if (e.fillStyle = c.K0, e.fillRect(J - 1, H - 2, C + 2, 5), e.fillStyle = c.K1, e.fillRect(J, H, C, 2), e.fillStyle = c.K3, e.fillRect(J, H - 1, C, 1), e.fillStyle = c.K0, e.fillRect(x - D, H - 3, 4, 7), e.fillStyle = c.GOLD.mid, e.fillRect(x, H - 2, 2, 1), e.fillRect(x, H + 2, 2, 1), e.fillStyle = c.K0, e.fillRect(X - D * 4, H - 3, 6, 7), e.fillStyle = c.K2, e.fillRect(X - D * 3, H - 2, 3, 5), e.fillStyle = s.hi, e.fillRect(X - D * 2, H - 1, 3, 3), e.fillStyle = c.K3, e.fillRect(X - D, H, 3, 1), S >= 0.82 && L < 0.84) {
        const ie = l((L - 0.39) / 0.45, 0, 1);
        Q(e, p, k + 14, Math.round(14 * T), 4, ie, c, s), ie < 0.45 && G(e, p, k + y.dy, Math.max(3, Math.round(5 * T)), c.K3, c.K0);
      }
    }
  }
  function h(e, f, o, n, I, D, m, T, c, s, g, r = 3, u = "") {
    if (m <= 0 || m >= 1) return;
    const w = u || "gun_revolver", E = w === "gun_rifle", b = w === "gun_shotgun" || w === "gunfire_buckshot", N = w === "gunfire_mg", p = w === "gunfire_smg", k = O(c ^ 36890), R = m < 0.22 ? A(1 - m / 0.22) : 0;
    m < 0.78 && B(
      e,
      s.K3,
      (H) => Z(H, f, o, D, R, s, g, w)
    );
    const L = Math.round(f + D * ((E || N ? 24 : 20) - R * 3)), S = Math.round(o - 2 - R * 2);
    if (m < (b ? 0.28 : 0.24)) {
      const H = 1 - m / (b ? 0.28 : 0.24), J = Math.max(3, Math.round(((b ? 5.5 : 4) + 3 * H) * T));
      for (let C = -J; C <= J; C++) {
        const ie = Math.max(0, J - Math.abs(C)), v = ie + Math.round(ie * (b ? 1.1 : 0.8)), ee = D > 0 ? L : L - v;
        e.fillStyle = s.K0, e.fillRect(ee - 1, S + C, v + 3, 1), e.fillStyle = Math.abs(C) <= 1 ? s.K3 : Math.abs(C) <= Math.ceil(J * 0.5) ? s.GOLD.hi : g.mid, e.fillRect(ee, S + C, v + 1, 1);
      }
    }
    if (m >= 0.08 && m < 0.46) {
      const H = (m - 0.08) / 0.38;
      U(
        e,
        L + D * (2 + H * 4),
        S - 2 - H * 5,
        2 + H * 2.5,
        (1 - H) * 0.62,
        s.K2,
        s.K1
      );
    }
    const _ = N ? [-7, 5, -2, 3] : b ? w === "gunfire_buckshot" ? [-9, -3, 3, 9] : [-7, 0, 7] : E ? [-1, 2] : p ? [-4, 3, -1] : r >= 4 ? [-6, 5, -1] : [-4, 5], X = _.length, V = b ? 0.04 : N ? 0.14 : p ? 0.16 : 0.21, q = E ? 0.18 : 0.22;
    for (let H = 0; H < X; H++) {
      const J = _[H] ?? 0, C = Math.round(n - D * 4 + (H % 2 === 1 ? -2 : 2)), ie = Math.round(I + J), v = H * V, ee = (m - v) / q;
      if (ee >= 0 && ee < 1) {
        const ce = M(ee), ne = Math.round(d(L + D * 2, C, ce)), fe = Math.round(d(S + Math.round(J * (b ? 0.15 : 0.3)), ie, ce));
        B(e, s.K3, (Re) => {
          const Ke = E ? 6 : b ? 4 : 5, he = D > 0 ? ne - Ke + 1 : ne - 1;
          Re.fillStyle = s.K0, Re.fillRect(he - 1, fe - 2, Ke + 2, 5), Re.fillRect(D > 0 ? he + Ke : he - 2, fe - 1, 2, 3), Re.fillStyle = s.GOLD.mid, Re.fillRect(he, fe - 1, Ke, 3), Re.fillStyle = s.GOLD.hi, Re.fillRect(he, fe - 1, Ke, 1), Re.fillStyle = s.K3, Re.fillRect(D > 0 ? he + Ke - 1 : he - 1, fe - 1, 2, 3), Re.fillStyle = s.RED.mid, Re.fillRect(D > 0 ? he : he + Ke - 1, fe - 1, 1, 3);
        });
      }
      const oe = l((m - (v + q * 0.85)) / 0.26, 0, 1);
      if (oe > 0 && oe < 1)
        if (oe < 0.38)
          G(e, C, ie, Math.max(2, Math.round(4.5 * T)), s.K3, s.K0);
        else {
          const ce = Math.round(3 + oe * 10 * T), ne = (D > 0 ? Math.PI : 0) + (H % 2 === 0 ? -0.65 : 0.65) + (k() - 0.5) * 0.35, fe = Math.round(C + Math.cos(ne) * ce), Re = Math.round(ie + Math.sin(ne) * ce + oe * oe * 6);
          e.fillStyle = s.K0, e.fillRect(fe - 1, Re - 1, 3, 3), e.fillStyle = H % 2 === 0 ? g.hi : s.GOLD.hi, e.fillRect(fe, Re, 1, 1);
        }
    }
    const x = o + 20, P = N ? 3 : Math.min(2, X);
    for (let H = 0; H < P; H++) {
      const J = l((m - H * 0.08) / 0.85, 0, 1);
      if (J <= 0) continue;
      const C = Math.round(f + D * 4 - D * (J * (14 + H * 5)));
      let ie = S - 3 - Math.sin(Math.min(1, J * 1.45) * Math.PI) * 8 + J * J * 22;
      ie > x && (ie = x - Math.abs(ie - x) * 0.35), e.fillStyle = s.K0, e.fillRect(C - 1, Math.round(ie) - 1, 4, 3), e.fillStyle = s.GOLD.hi, e.fillRect(C, Math.round(ie), 2, 1);
    }
  }
  function i(e, f, o, n, I, D, m, T, c, s = "") {
    if (m <= 0 || m >= 0.98) return;
    const g = s || "thrown_grenade", r = Math.round(f + D * 6), u = Math.round(o - 22), w = Math.round(n), E = Math.round(I - 8), b = 26, N = (k) => ({
      x: Math.round(d(r, w, k)),
      y: Math.round(d(u, E, k) - Math.sin(k * Math.PI) * b)
    });
    for (let k = 6; k >= 1; k--) {
      const R = Math.max(0, m - k * 0.045), y = N(R), L = Math.max(1, 3 - Math.floor(k * 0.45));
      e.fillStyle = T.K0, e.fillRect(y.x - L - 1, y.y - L - 1, L * 2 + 2, L * 2 + 2), e.fillStyle = k <= 2 ? g === "thrown_flask" ? T.GREEN.hi : g === "thrown_molotov" ? T.GOLD.hi : c.hi : k <= 4 ? c.mid : T.K2, e.fillRect(y.x - L, y.y - L, L * 2, L * 2);
    }
    const p = N(m);
    if (g === "thrown_molotov") {
      e.fillStyle = T.K0, e.fillRect(p.x - 3, p.y - 2, 7, 8), e.fillRect(p.x - 2, p.y - 6, 5, 5), e.fillStyle = T.GOLD.dark, e.fillRect(p.x - 2, p.y - 1, 5, 6), e.fillStyle = T.RED.mid, e.fillRect(p.x - 2, p.y + 1, 5, 4), e.fillStyle = T.K3, e.fillRect(p.x - 1, p.y - 5, 3, 4);
      const k = p.y - 8 - Math.floor(m * 18) % 2;
      e.fillStyle = T.K0, e.fillRect(p.x - 2, k - 1, 5, 4), e.fillStyle = T.RED.mid, e.fillRect(p.x - 1, k, 3, 2), e.fillStyle = T.GOLD.hi, e.fillRect(p.x, k, 1, 2);
    } else if (g === "thrown_flask")
      e.fillStyle = T.K0, e.fillRect(p.x - 4, p.y - 2, 9, 7), e.fillRect(p.x - 3, p.y - 3, 7, 9), e.fillRect(p.x - 2, p.y - 6, 5, 4), e.fillStyle = T.GREEN.dark, e.fillRect(p.x - 3, p.y - 1, 7, 5), e.fillStyle = T.GREEN.mid, e.fillRect(p.x - 2, p.y, 5, 4), e.fillStyle = T.GREEN.hi, e.fillRect(p.x - 2, p.y - 1, 2, 3), e.fillStyle = T.GOLD.mid, e.fillRect(p.x - 1, p.y - 5, 3, 2), e.fillStyle = T.K3, e.fillRect(p.x - 2, p.y - 1, 1, 1);
    else {
      e.fillStyle = T.K0, e.fillRect(p.x - 4, p.y - 3, 9, 7), e.fillRect(p.x - 3, p.y - 4, 7, 9), e.fillStyle = T.K1, e.fillRect(p.x - 3, p.y - 2, 7, 5), e.fillRect(p.x - 2, p.y - 3, 5, 7), e.fillStyle = c.mid, e.fillRect(p.x - 2, p.y - 1, 5, 3), e.fillStyle = T.K3, e.fillRect(p.x - 2, p.y - 3, 3, 1);
      const k = p.y - 5 - Math.floor(m * 18) % 2;
      e.fillStyle = T.GOLD.hi, e.fillRect(p.x, k, 2, 2);
    }
  }
  return {
    drawMaterializedBow: z,
    drawMaterializedCrossbow: t,
    drawMaterializedFirearm: Z,
    drawMaterializedStaff: j,
    drawArrowProjectile: $,
    drawCrossbowBolt: K,
    drawMuzzleScatter: h,
    drawArcLobProjectile: i
  };
}
function En(a) {
  return a === "day" || a === "dusk" || a === "night" || a === "war" ? a : "night";
}
function kt(a, l) {
  const d = String(a || "#181425").replace("#", ""), M = parseInt(d.slice(0, 2), 16) || 24, A = parseInt(d.slice(2, 4), 16) || 20, O = parseInt(d.slice(4, 6), 16) || 37;
  return `rgba(${M},${A},${O},${Math.max(0, Math.min(1, l)).toFixed(3)})`;
}
function kn(a, l) {
  const { drawCqToxicSplash: d, drawAngularLightning: M } = l, {
    clamp: A,
    lerp: O,
    easeInQuad: W,
    easeOutExpo: Y,
    makeRng: G,
    drawPxLine: F,
    drawCenteredPxLine: U,
    drawJaggedLine: Q,
    drawPixelSpark: B,
    drawSolidDiamond: z,
    drawShockRing: t,
    drawWith1pxRim: Z
  } = a;
  function j(o, n, I, D, m, T, c, s, g, r = {}) {
    if (T <= 0) return;
    const u = Math.round(I), E = Math.round(D) - 20, b = Y(Math.min(1, T * 3));
    if ((r.fade !== void 0 ? r.fade : T > 0.78 ? 1 - (T - 0.78) / 0.22 : 1) <= 0.12) return;
    const p = u + m * (13 + Math.round((1 - b) * 5)), k = Math.round(O(0, 18, A(c, 0, 1))), R = r.variantId || (n === "dome" ? "ward_rhombus" : "shield_kite");
    if (R === "ward_hex") {
      const L = E - 10;
      Z(o, g.hi, (S) => {
        for (let _ = 0; _ < 21; _++) {
          const X = L + _, V = Math.min(_, 20 - _), q = V < 5 ? 2 + V : 7, x = p - q, P = q * 2 + 1;
          S.fillStyle = s.K0, S.fillRect(x - 1, X, P + 2, 1), S.fillStyle = g.mid, S.fillRect(x, X, P, 1), P > 4 && (S.fillStyle = s.K0, S.fillRect(x + 2, X, P - 4, 1)), (_ === 5 || _ === 10 || _ === 15) && (S.fillStyle = g.hi, S.fillRect(x + 2, X, P - 4, 1)), Math.abs(_ - k) <= 0 && (S.fillStyle = s.K3, S.fillRect(x + 1, X, P - 2, 1));
        }
        z(S, p, E, 2, s, s.K3, g.hi);
      });
    } else if (R === "ward_wings")
      Z(o, s.GOLD.hi, (y) => {
        for (const L of [-1, 1])
          for (let S = 0; S < 3; S++) {
            const _ = p + L * (4 + S * 2), X = E - 4 - S * 2;
            y.fillStyle = s.K0, y.fillRect(_ - 1, X - 1, 4, 9 - S), y.fillStyle = S === 2 ? s.K3 : s.GOLD.hi, y.fillRect(_, X, 2, 7 - S), y.fillStyle = s.GOLD.mid, y.fillRect(_, X + 4 - S, 2, 3);
          }
        for (let L = -6; L <= 6; L++) {
          const S = Math.max(1, 4 - Math.floor(Math.abs(L) * 0.65));
          y.fillStyle = s.K0, y.fillRect(p - S - 1, E + L, S * 2 + 3, 1), y.fillStyle = s.GOLD.dark, y.fillRect(p - S, E + L, S * 2 + 1, 1), y.fillStyle = Math.abs(L) <= 2 ? s.K3 : s.GOLD.hi, y.fillRect(p - Math.max(0, S - 1), E + L, Math.max(1, S * 2 - 1), 1);
        }
      });
    else if (R === "shield_tower_rect") {
      const L = E - 11, S = 6;
      Z(o, g.hi, (_) => {
        const X = p - S, V = S * 2 + 1;
        _.fillStyle = s.K0, _.fillRect(X - 1, L - 1, V + 2, 25), _.fillStyle = s.K2, _.fillRect(X, L, V, 23), _.fillStyle = s.K1, _.fillRect(X + 2, L + 2, V - 4, 19), _.fillStyle = s.K0, _.fillRect(p - 4, L + 4, 9, 3), _.fillStyle = s.CYAN.hi, _.fillRect(p - 3, L + 5, 7, 1), _.fillStyle = s.K3, _.fillRect(X + 1, L + 1, 1, 1), _.fillRect(X + V - 2, L + 1, 1, 1), _.fillRect(X + 1, L + 23 - 2, 1, 1), _.fillRect(X + V - 2, L + 23 - 2, 1, 1), _.fillStyle = g.mid, _.fillRect(X + 1, E + 1, V - 2, 3), _.fillStyle = s.K3, _.fillRect(X + 1, L + Math.min(21, k), V - 2, 1);
      });
    } else if (R === "shield_buckler")
      Z(o, g.hi, (L) => {
        for (let S = -7; S <= 7; S++) {
          const _ = Math.round(Math.sqrt(Math.max(0, 49 - S * S))), X = E + S, V = p - _, q = _ * 2 + 1;
          L.fillStyle = s.K0, L.fillRect(V - 1, X, q + 2, 1), L.fillStyle = s.K2, L.fillRect(V, X, q, 1), q > 4 && (L.fillStyle = s.GOLD.dark, L.fillRect(V + 2, X, q - 4, 1)), Math.abs(S) <= 1 && (L.fillStyle = g.mid, L.fillRect(V + 1, X, q - 2, 1));
        }
        L.fillStyle = s.K0, L.fillRect(p - 3, E - 3, 7, 7), L.fillStyle = s.K2, L.fillRect(p - 2, E - 2, 5, 5), L.fillStyle = s.K3, L.fillRect(p - 1, E - 2, 3, 2);
      });
    else if (n === "dome" || R === "ward_rhombus") {
      const L = E - 10;
      Z(o, s.K3, (S) => {
        for (let _ = 0; _ < 21; _++) {
          const X = L + _, V = _ < 3 ? 3 - _ : _ > 13 ? Math.floor((_ - 13) * 0.82) : 0, q = Math.max(1, 6 - V), x = p - q, P = q * 2 + 1;
          S.fillStyle = s.K0, S.fillRect(x - 1, X, P + 2, 1), S.fillStyle = s.GOLD.mid, S.fillRect(x, X, P, 1), P > 4 && (S.fillStyle = s.K1, S.fillRect(x + 2, X, P - 4, 1)), S.fillStyle = s.GOLD.hi, S.fillRect(m > 0 ? x + P - 2 : x + 1, X, 1, 1), (_ === 2 || Math.abs(_ - k) <= 0) && (S.fillStyle = s.K3, S.fillRect(x + 1, X, Math.max(1, P - 2), 1));
        }
        for (let _ = -3; _ <= 3; _++) {
          const X = 3 - Math.abs(_);
          S.fillStyle = s.K0, S.fillRect(p - X - 1, E + _, X * 2 + 3, 1), S.fillStyle = Math.abs(_) <= 1 ? s.K3 : s.GOLD.hi, S.fillRect(p - X, E + _, X * 2 + 1, 1);
        }
        S.fillStyle = s.K0, S.fillRect(p - 3, L - 1, 7, 1), S.fillRect(p - 1, L + 21, 3, 1);
      });
    } else {
      const L = E - 9;
      Z(o, g.hi, (S) => {
        for (let _ = 0; _ < 19; _++) {
          const X = L + _, V = _ > 12 ? Math.floor((_ - 12) * 0.85) : _ === 0 ? 1 : 0, q = Math.max(1, 6 - V), x = p - q, P = q * 2 + 1;
          S.fillStyle = s.K0, S.fillRect(x - 1, X, P + 2, 1), S.fillStyle = s.K2, S.fillRect(x, X, P, 1), P > 4 && (S.fillStyle = s.K1, S.fillRect(x + 2, X, P - 4, 1)), S.fillStyle = g.mid, S.fillRect(p, X, 1, 1), (_ === 7 || _ === 8) && (S.fillStyle = g.hi, S.fillRect(x + 1, X, P - 2, 1)), (_ === 1 || Math.abs(_ - k) <= 0) && (S.fillStyle = s.K3, S.fillRect(x + 1, X, Math.max(1, P - 2), 1));
        }
        S.fillStyle = s.K0, S.fillRect(p - 6, L - 1, 13, 1), S.fillRect(p - 1, L + 19, 3, 1);
      });
    }
    r.cracking && (Q(o, p - 5, E - 8, p + 5, E + 8, 4, 2, 31249, s.K0, 2), Q(o, p - 5, E - 8, p + 5, E + 8, 4, 2, 31249, s.K3, 1));
  }
  function $(o, n, I, D, m, T, c, s, g, r = "") {
    if (c <= 0 || c >= 1) return;
    const u = r || "tether_flail", w = A(c / 0.72, 0, 1), E = Y(Math.sin(w * Math.PI * 0.85)), b = Math.round(n + T * 4), N = Math.round(I - 18), p = Math.round(O(b + T * 8, D, E)), k = Math.round(O(N - 14, m - 16, E)), R = Math.round((b + p) * 0.5 - T * 4), y = Math.round(Math.min(N, k) - 18 * (1 - E * 0.35));
    if (c < 0.78)
      for (let S = 1; S <= 4; S++) {
        const _ = A(E - S * 0.08, 0, 1), X = Math.round(O(b + T * 8, D, _)), V = Math.round(O(N - 14, m - 16, _) - Math.sin(_ * Math.PI) * 8), q = Math.max(1, 3 - Math.floor(S * 0.6));
        o.fillStyle = S === 1 ? g.hi : g.mid, o.fillRect(X - q, V - q, q * 2 + 1, q * 2 + 1);
      }
    const L = 10;
    for (let S = 0; S < L; S++) {
      const _ = S / L, X = 1 - _, V = Math.round(X * X * b + 2 * X * _ * R + _ * _ * p), q = Math.round(X * X * N + 2 * X * _ * y + _ * _ * k), x = S % 2 === 0, P = x ? 4 : 2, H = x ? 2 : 4;
      o.fillStyle = s.K0, o.fillRect(V - (P >> 1) - 1, q - (H >> 1) - 1, P + 2, H + 2), o.fillStyle = S > 6 ? g.hi : s.K2, o.fillRect(V - (P >> 1), q - (H >> 1), P, H), o.fillStyle = s.K0, o.fillRect(V, q, 1, 1);
    }
    if (u === "tether_kusarigama") {
      U(o, p - T * 2, k + 4, p + T * 2, k - 5, s.K0, 3), U(
        o,
        p - T * 2,
        k + 4,
        p + T * 2,
        k - 5,
        s.GOLD.dark,
        1
      );
      const S = p + T * 2, _ = k - 5;
      U(o, S, _, S - T * 7, _ - 2, s.K0, 4), U(o, S - T * 7, _ - 2, S - T * 9, _ + 3, s.K0, 3), U(o, S, _, S - T * 7, _ - 2, s.K3, 2), U(o, S - T * 7, _ - 2, S - T * 9, _ + 3, g.hi, 1);
    } else if (u === "tether_net") {
      const S = Math.round(5 + E * 7);
      for (let X = -S; X <= S; X += 4)
        F(o, p - S, k + X, p + S, k + X, s.K0, 2), F(o, p + X, k - S, p + X, k + S, s.K0, 2), F(o, p - S, k + X, p + S, k + X, s.K2, 1), F(o, p + X, k - S, p + X, k + S, s.K3, 1);
      const _ = [
        [-S, -S],
        [S, -S],
        [-S, S],
        [S, S]
      ];
      for (const [X, V] of _)
        o.fillStyle = s.K0, o.fillRect(p + X - 2, k + V - 2, 5, 5), o.fillStyle = s.GOLD.hi, o.fillRect(p + X - 1, k + V - 1, 3, 3);
    } else
      o.fillStyle = s.K0, o.fillRect(p - 4, k - 3, 9, 7), o.fillRect(p - 3, k - 4, 7, 9), o.fillStyle = s.K2, o.fillRect(p - 3, k - 2, 7, 5), o.fillRect(p - 2, k - 3, 5, 7), o.fillStyle = s.K3, o.fillRect(p - 2, k - 3, 3, 2), o.fillStyle = g.hi, o.fillRect(p - 4, k - 4, 2, 2), o.fillRect(p + 3, k - 4, 2, 2), o.fillRect(p - 4, k + 3, 2, 2), o.fillRect(p + 3, k + 3, 2, 2);
    E > 0.72 && B(o, p, k, 4, s.K3, s.K0);
  }
  function K(o, n, I, D, m, T, c, s, g, r, u = !1) {
    if (m <= 0 || m >= 1) return;
    const w = A(m / 0.44, 0, 1), E = W(w), b = Math.round(n - D * 8), N = -10, p = Math.round(n), k = Math.round(I - 6), R = Math.round(O(b, p, E)), y = Math.round(O(N, k, E));
    if (c === "voltaic_arc") {
      const L = s + Math.floor(m * 10) * 23 >>> 0;
      M(
        o,
        n + D * 2,
        0,
        n,
        I - 2,
        L,
        g,
        r,
        !0,
        m,
        {
          segs: 6,
          amp: 6,
          branches: 3
        }
      ), m > 0.22 && m < 0.85 && t(
        o,
        n,
        I - 2,
        Math.round(24 * T),
        6,
        A((m - 0.22) / 0.63, 0, 1),
        g,
        r
      );
      return;
    }
    if (c === "holy_light" || c === "shadow_void") {
      const L = Math.min(
        Math.round((u ? 26 : 22) * T),
        Math.max(12, Math.round(I - 6))
      ), S = Math.round(
        O(Math.min(6, I - 12), I - 2, Y(A(m / 0.36, 0, 1)))
      ), _ = Math.max(4, S - L);
      if ((m > 0.68 ? 1 - (m - 0.68) / 0.32 : 1) > 0.15 && (o.fillStyle = g.K0, o.fillRect(p - 4, _ + 4, 9, L - 7), o.fillRect(p - 3, S - 4, 7, 3), o.fillRect(p - 2, S - 1, 5, 2), o.fillStyle = r.mid, o.fillRect(p - 3, _ + 5, 7, L - 9), o.fillStyle = r.hi, o.fillRect(p - 2, _ + 5, 5, L - 8), o.fillStyle = g.K3, o.fillRect(p - 1, _ + 5, 2, L - 4), o.fillStyle = g.K0, o.fillRect(p - 8, _ + 2, 17, 5), o.fillRect(p - 2, _ - 4, 5, 7), o.fillStyle = c === "holy_light" ? g.GOLD.mid : r.dark, o.fillRect(p - 7, _ + 3, 15, 3), o.fillStyle = g.K3, o.fillRect(p - 6, _ + 3, 13, 1), o.fillRect(p - 1, _ - 3, 2, 5)), m >= 0.28) {
        const V = A((m - 0.28) / 0.72, 0, 1);
        t(o, p, I - 2, Math.round(24 * T), 6, V, g, r), V < 0.45 && B(o, p, I - 5, Math.round(6 * T), g.K3, g.K0);
      }
      return;
    }
    if (c === "cryo_shard") {
      const L = Math.round(O(4, I - 1, Y(A(m / 0.4, 0, 1)))), S = Math.round(20 * T), _ = Math.round(5 * T);
      if (m < 0.78)
        for (let X = 0; X < S; X++) {
          const V = Math.max(0, Math.round(X / S * _)), q = L - X;
          o.fillStyle = g.K0, o.fillRect(p - V - 1, q, V * 2 + 3, 1), o.fillStyle = r.mid, o.fillRect(p - V, q, V * 2 + 1, 1), V > 0 && (o.fillStyle = r.hi, o.fillRect(p - V, q, V, 1)), o.fillStyle = g.K3, o.fillRect(p - Math.floor(V * 0.5), q, 1, 1);
        }
      if (m >= 0.34) {
        const X = A((m - 0.34) / 0.66, 0, 1);
        t(o, p, I - 2, Math.round(22 * T), 5, X, g, g.CYAN);
      }
      return;
    }
    if (m < 0.5) {
      const L = Math.round(O(5, 14, E) * T);
      o.fillStyle = g.K0, o.fillRect(p - L, I - 2, L * 2, 3);
    }
    if (c === "caustic_mist") {
      m < 0.48 && (o.fillStyle = g.K0, o.fillRect(R - 4, y - 6, 9, 10), o.fillRect(R - 2, y - 9, 5, 4), o.fillStyle = g.GREEN.dark, o.fillRect(R - 3, y - 5, 7, 8), o.fillStyle = g.GREEN.mid, o.fillRect(R - 2, y - 3, 5, 6), o.fillStyle = g.GREEN.hi, o.fillRect(R - 2, y - 4, 2, 5), o.fillStyle = g.GOLD.mid, o.fillRect(R - 1, y - 8, 3, 2), o.fillStyle = g.K3, o.fillRect(R - 2, y - 3, 1, 2)), m >= 0.38 && d(
        o,
        p,
        I,
        A((m - 0.38) / 0.62, 0, 1),
        T * 1.1,
        s ^ 1105,
        g
      );
      return;
    }
    if (c === "thermal_flame" || c === "thermal_smoke") {
      if (m < 0.52) {
        o.fillStyle = g.K0, o.fillRect(R - 5, y - 10, 11, 5), o.fillStyle = g.RED.mid, o.fillRect(R - 4, y - 9, 3, 3), o.fillRect(R + 2, y - 9, 3, 3);
        const L = Math.max(5, Math.round((u ? 7 : 6) * T));
        o.fillStyle = g.K0, o.fillRect(R - L - 1, y - L + 2, L * 2 + 3, L * 2 - 3), o.fillRect(R - L + 2, y - L - 1, L * 2 - 3, L * 2 + 3), o.fillStyle = g.K1, o.fillRect(R - L, y - L + 2, L * 2 + 1, L * 2 - 3), o.fillRect(R - L + 2, y - L, L * 2 - 3, L * 2 + 1), o.fillStyle = g.RED.mid, o.fillRect(R - L + 2, y - 1, L * 2 - 3, 2), o.fillRect(R - 1, y - L + 2, 2, L * 2 - 3), o.fillStyle = g.GOLD.hi, o.fillRect(R - 2, y - 2, 5, 5), o.fillStyle = g.K3, o.fillRect(R - 1, y + L - 3, 3, 2);
      }
    } else if (m < 0.56) {
      const L = Math.round((u ? 9 : 8) * T), S = Math.round(5 * T);
      o.fillStyle = g.K0, o.fillRect(R - 2, y - S - 13, 5, 14), o.fillStyle = g.GOLD.dark, o.fillRect(R - 1, y - S - 12, 3, 12), o.fillStyle = g.GOLD.hi, o.fillRect(R - 1, y - S - 12, 1, 12), o.fillStyle = g.K0, o.fillRect(R - L - 1, y - S, L * 2 + 3, S * 2 + 1), o.fillRect(R - L, y - S - 1, L * 2 + 1, S * 2 + 3), o.fillStyle = g.K1, o.fillRect(R - L, y - S, L * 2 + 1, S * 2 + 1), o.fillStyle = g.K2, o.fillRect(R - L + 1, y - S, L * 2 - 1, S), o.fillStyle = g.K3, o.fillRect(R - L + 1, y - S, L * 2 - 1, 1), o.fillStyle = r.hi, o.fillRect(R - 2, y - S + 1, 5, S * 2 - 1), o.fillStyle = g.K3, o.fillRect(R - L + 2, y + S - 1, L * 2 - 3, 1);
    }
    if (m >= 0.38) {
      const L = A((m - 0.38) / 0.62, 0, 1);
      t(o, p, I - 2, Math.round(25 * T), 6, L, g, r), L < 0.42 && B(o, p, I - 6, Math.round(6 * T), g.K3, g.K0);
    }
  }
  function h(o, n, I, D, m, T, c, s) {
    var b, N, p, k, R;
    const g = En(m == null ? void 0 : m.atmo), r = (b = c.DIORAMA) != null && b.atmo ? c.DIORAMA.atmo[g] || c.DIORAMA.atmo.night : null, u = (r == null ? void 0 : r.haze) || c.K2, w = 0.78 + 0.22 * Math.sin(T * 2.1);
    o.save(), o.fillStyle = kt(u, 0.11 * w), o.fillRect(0, Math.max(2, D - 4), n, 4), o.fillStyle = kt(u, 0.08 * w), o.fillRect(0, D, n, 4);
    const E = s ?? null;
    if (E != null && E.active && typeof E.focusX == "number") {
      const y = Math.round(E.focusX), L = Math.round(E.focusY ?? D + 12), S = ((N = E.ramp) == null ? void 0 : N.hi) || ((p = E.tone) == null ? void 0 : p.hi) || c.GOLD.hi, _ = ((k = E.ramp) == null ? void 0 : k.mid) || ((R = E.tone) == null ? void 0 : R.mid) || c.GOLD.mid, X = A(E.intensity ?? 0.5, 0.15, 1), V = Math.round(15 + X * 14), q = 4, x = 0.16 * X * (0.85 + 0.15 * Math.sin(T * 7.5));
      o.fillStyle = kt(_, x);
      for (let P = -q; P <= q; P++) {
        const H = Math.round(
          V * Math.sqrt(Math.max(0, 1 - P * P / ((q + 0.4) * (q + 0.4))))
        );
        H > 0 && o.fillRect(y - H, L - 2 + P, H * 2, 1);
      }
      if (E.mode === "windup" || E.mode === "support") {
        const P = Math.round(11 + (E.windP ?? 0.5) * 9), H = L - 1;
        o.fillStyle = kt(S, 0.45 * X);
        for (let J = 0; J < 16; J++) {
          const C = J / 16 * Math.PI * 2 + T * 2.4, ie = Math.round(y + Math.cos(C) * P), v = Math.round(H + Math.sin(C) * 3);
          o.fillRect(ie, v, 2, 1);
        }
      }
    }
    o.restore();
  }
  function i(o, n, I, D, m, T, c, s, g, r, u = !1) {
    const w = {
      core: (r == null ? void 0 : r.core) ?? "#fffdf2",
      hi: (r == null ? void 0 : r.hi) ?? "#ffe57f",
      mid: (r == null ? void 0 : r.mid) ?? "#e0a238",
      dark: (r == null ? void 0 : r.dark) ?? "#8a5223",
      outline: (r == null ? void 0 : r.outline) ?? "#1e162b"
    }, E = w.outline || "#1e162b", b = Y(A(c / 0.55, 0, 1));
    if (c < 0.58) {
      const y = Math.round((8 + b * (u ? 24 : 18)) * g);
      if (f(o, D, m, y, w.hi, w.mid, 2, E), u && c > 0.08) {
        const L = Math.round((4 + b * 14) * g);
        f(o, D, m, L, w.core, w.hi, 1, E);
      }
    }
    c < 0.3 && B(
      o,
      D,
      m,
      Math.round((u ? 10 : 7) * g * (1 - c / 0.3)),
      w.core,
      E
    );
    const N = Y(A(c / 0.78, 0, 1)), p = c * c, k = G((s ^ 1597463007) >>> 0), R = u ? 18 : 12;
    for (let y = 0; y < R; y++) {
      const L = (k() - 0.5) * 1.85, S = (T > 0 ? 0 : Math.PI) + L, _ = ((u ? 28 : 20) + k() * 42) * g, X = Math.round(D + Math.cos(S) * _ * N), V = Math.round(m + Math.sin(S) * _ * 0.62 * N + p * 12 * g);
      if (X < 2 || X > n - 3 || V < 2 || V > I - 3) continue;
      const q = y % 3 === 0;
      o.fillStyle = E, o.fillRect(X - 1, V - 1, q ? 4 : 3, q ? 4 : 3), o.fillStyle = y % 2 === 0 ? w.mid : w.dark, o.fillRect(X, V, q ? 2 : 1, q ? 2 : 1), o.fillStyle = y % 3 === 0 ? w.core : w.hi, o.fillRect(X, V, 1, 1);
    }
  }
  function e(o, n, I, D, m, T, c) {
    var p, k;
    if (!T || T.vigAlpha <= 0.01) return;
    const s = (p = c.DIORAMA) != null && p.atmo ? c.DIORAMA.atmo.night : null, g = (s == null ? void 0 : s.vigTint) || "#101426", r = A(T.vigAlpha, 0, 0.52);
    o.save();
    const u = A(Math.round(D), Math.round(n * 0.15), Math.round(n * 0.85)), w = A(Math.round(m), Math.round(I * 0.25), Math.round(I * 0.8)), E = Math.max(24, Math.round(Math.min(n, I) * 0.3)), b = Math.max(E + 24, Math.round(Math.hypot(n, I) * 0.62)), N = o.createRadialGradient(u, w, E, u, w, b);
    if (N.addColorStop(0, kt(g, 0)), N.addColorStop(0.55, kt(g, r * 0.45)), N.addColorStop(1, kt(g, r)), o.fillStyle = N, o.fillRect(0, 0, n, I), T.letterboxAmt > 0.05) {
      const R = I <= 160 ? 6 : 10, y = Math.max(2, Math.round(R * A(T.letterboxAmt, 0, 1)));
      o.fillStyle = kt(g, 0.88), o.fillRect(0, 0, n, y), o.fillRect(0, I - y, n, y);
      const L = ((k = T.ramp) == null ? void 0 : k.hi) || c.GOLD.hi;
      o.fillStyle = kt(L, 0.55 * A(T.letterboxAmt, 0, 1)), o.fillRect(0, y, n, 1), o.fillRect(0, I - y - 1, n, 1);
    }
    o.restore();
  }
  function f(o, n, I, D, m, T, c, s) {
    if (D < 2) return;
    const g = Math.round(n), r = Math.round(I), u = Math.max(18, Math.round(D * 4.5)), w = Math.max(1, Math.round(c));
    for (let E = 0; E < u; E++) {
      const b = E / u * Math.PI * 2, N = Math.round(g + Math.cos(b) * D), p = Math.round(r + Math.sin(b) * D * 0.72);
      o.fillStyle = s, o.fillRect(N - 1, p - 1, w + 2, w + 2), o.fillStyle = Math.sin(b) > 0 ? m : T, o.fillRect(N, p, w, w);
    }
  }
  return {
    drawWrapShield: j,
    drawTetherLash: $,
    drawSkyDropWeapon: K,
    drawHd2dAtmosphere: h,
    drawElementalShatterShards: i,
    drawHd2dImpactVignette: e
  };
}
function Dn(a) {
  const l = Kn(a), d = _n(a), M = wn(a), A = kn(a, {
    drawCqToxicSplash: M.drawCqToxicSplash,
    drawAngularLightning: M.drawAngularLightning
  });
  return {
    ...l,
    ...d,
    ...M,
    ...A
  };
}
const el = "8.1.0-atomic-aligned", tl = Object.freeze({
  self_apply: "自用补给",
  field_deploy: "场地部署",
  thrown_attack: "投掷辅助"
}), il = Object.freeze({
  ordered: "整齐队列",
  scattered: "散乱群聚"
}), ll = Object.freeze({
  realistic: "纯写实",
  fantasy: "原生西幻"
}), nl = Object.freeze({
  cold_steel: "冷兵写实",
  modern_tactical: "现代战术",
  wilderness: "荒野搏杀",
  high_fantasy: "剑与魔法",
  dark_fantasy: "暗黑西幻"
}), Ln = [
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
], Tn = [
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
}), pi = Object.freeze({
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
}), ol = /* @__PURE__ */ new Map();
for (const [a, l] of Object.entries(pi))
  for (const d of l)
    ol.set(d.id, { weaponKey: a, ...d });
const Gi = /(?:长|战|标|骑|铁|钢|短|投|刺|银|红缨|龙|马|重)枪/, On = /霰弹|步枪|手枪|左轮|冲锋枪|机枪|狙击|火枪|枪管|枪械|弹匣|弹药|口径|实弹|点射|扫射|连射|枪击|火器|火铳/, An = [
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
], Hi = [
  { elem: "火", re: /烈焰|炽炎|火焰|火球|爆燃|焚烧|灼烧|燃爆|燃烧瓶|火药|手雷|炸弹|爆破/i },
  { elem: "冰", re: /寒冰|冰霜|冰刺|冰锥|冻结|极寒|冰封|霜冻/i },
  { elem: "雷", re: /雷霆|天雷|落雷|电弧|闪电|雷电|高压电|雷击/i },
  { elem: "毒", re: /剧毒|毒液|毒雾|毒气|腐蚀|酸液|毒针|毒镖|瘟疫|瘴气/i },
  { elem: "光", re: /圣光|圣辉|审判|神圣|耀斑|净世|圣愈/i },
  { elem: "暗", re: /暗影|幽影|死灵|亡灵|诅咒|虚空|深渊|噬魂/i },
  { elem: "精神", re: /精神|心灵|恐惧|噩梦|震慑|威慑|理智/i }
], al = {
  realistic: "steel",
  fantasy: "steel",
  toneKey: null
}, In = Object.freeze({
  无: al,
  火: { realistic: "thermal_smoke", fantasy: "thermal_flame", toneKey: "RED" },
  冰: { realistic: "steel", fantasy: "cryo_shard", toneKey: "CYAN" },
  雷: { realistic: "kinetic_shock", fantasy: "voltaic_arc", toneKey: "CYAN" },
  毒: { realistic: "caustic_mist", fantasy: "caustic_mist", toneKey: "GREEN" },
  光: { realistic: "steel", fantasy: "holy_light", toneKey: "GOLD" },
  暗: { realistic: "kinetic_shock", fantasy: "shadow_void", toneKey: "VIOLET" },
  精神: { realistic: "kinetic_shock", fantasy: "shadow_void", toneKey: "VIOLET" }
}), xt = Object.freeze([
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
]), Bn = xt[1] ?? {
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
function sl(a, l) {
  const d = String(a.matchRegex || "").trim();
  if (!d) return !1;
  try {
    return new RegExp(d, "i").test(l);
  } catch {
    return l.includes(d);
  }
}
function Pn(a, l) {
  const d = String(a).trim(), M = String(l || "").trim(), A = `${d} ${M}`.trim(), O = d.match(/R\s*0*(\d+)|第\s*(\d+)\s*回合/i), W = O ? me(O[1] || O[2], 1) : 1;
  let Y = "neutral";
  /我方先攻|主角先攻|友方先攻|先手/.test(A) ? Y = "ally" : /敌方先攻|敌人先攻|后手|敌先攻/.test(A) && (Y = "foe");
  const G = `R${String(W).padStart(2, "0")}`;
  return {
    num: W,
    tag: G,
    roundNum: W,
    roundTag: G,
    initiativeSide: Y,
    initiativeLabel: Y === "ally" ? "我方先攻" : Y === "foe" ? "敌方先攻" : ""
  };
}
function Nn(a, l, d = {}) {
  const M = String(l || "");
  let A = d.sizeClass || "standard";
  d.sizeClass || (a === "boss" || /巨型|重型|首领|统帅|巨龙|巨兽|霸主|巨像|BOSS/i.test(M) ? A = "colossal" : /小型|微型|斥候|侦察犬|幼/.test(M) && (A = "compact"));
  let O = d.altitude || "ground";
  return !d.altitude && /空中|飞行|浮空|悬浮|飞龙|狮鹫|鹰|翼|幽灵/.test(M) && (O = "airborne"), { sizeClass: A, altitude: O };
}
function Gn(a, l, d, M) {
  return M === "ordered" || M === "scattered" ? M : a === "beast" || /兽潮|兽群|虫群|狼群|犬群|暴徒|帮派|杂兵|匪群|散兵|哥布林群/.test(d) ? "scattered" : /小队|民兵|亲卫|骑兵|突击队|警卫|卫队|联队|方阵|军阵|步兵|列阵|骑士团/.test(d) || l ? "ordered" : "scattered";
}
function _t(a, l, d, M, A, O = {}) {
  var L;
  const W = String(M || "").trim(), Y = !!O.isHero, G = String(O.roleEntry || ""), F = W.match(/数量\s*[:：]\s*(\d+)\s*\/\s*(\d+)/), U = F ? me(F[1], 1) : O.countCur || 1, Q = F ? me(F[2], 1) : O.countMax || 1, B = !!O.isSwarm || Q >= 3 || /群|集群|编队|小队|亲卫|民兵|潮|方阵|骑士团/.test(d), z = W.match(/HP\s*[:：]\s*(-?\d+)\s*\/\s*(\d+)/i), t = z ? Math.max(1, me(z[2], 40)) : Math.max(1, me(O.fallbackMaxHp, 40)), Z = z ? a.clamp(me(z[1], t), 0, t) : a.clamp(me(O.fallbackHp, t), 0, t), j = W.match(/AC\s*[:：]?\s*(\d+)/i) || G.match(/AC\s*[:：]?\s*(\d+)/i), $ = W.match(/(?:异常\s*)?DC\s*[:：]?\s*(\d+)/i) || G.match(/DC\s*[:：]?\s*(\d+)/i), K = W.match(/状态\s*[:：]\s*([^|｜]+)/), h = W.match(/动作\s*[:：]\s*([^|｜]+)/), i = h != null && h[1] ? h[1].trim() : "", e = Cl(K != null && K[1] ? K[1] : O.fallbackTag || ""), f = W.match(/护盾\s*[:：]?\s*(\d+)/), o = W.match(/(?:载具|外甲|耐久)\s*[:：]?\s*(\d+)/), n = me(Y ? O.heroShield : f ? f[1] : O.fallbackShield, 0), I = me(Y ? O.heroVehicle : o ? o[1] : O.fallbackVehicle, 0), D = `${d} ${W}`, m = /倒地|濒死/.test(D), T = !!G, c = /造物|召唤|蒸汽|发条|齿轮|炮台|机关|器械|魔像|骷髅|史莱姆|兽群|狼群|犬群|虫群|哥布林/.test(
    D
  ), s = A === "ally" && B && !c && /小队|民兵|亲卫|骑兵|突击队|警卫|佣兵|联队|卫队|方阵|骑士团/.test(D), g = Y || A === "ally" && (T || m || s) || A === "ally" && !O.hasRolesRoot && !c && !B && O.isSentient !== !1, r = `${d} ${W} ${G} ${O.weaponText || ""} ${O.armorText || ""}`, u = Yt(r, I > 0), { sizeClass: w, altitude: E } = Nn(u, r, O), b = B ? Gn(u, g, r, O.stackStyle || O.swarmProfile) : null, N = Si(r);
  let p = j ? me(j[1], 12) : me(O.fallbackAc, 0);
  p || (p = u === "armored" || u === "mech" || u === "boss" ? 16 : 13);
  const k = me($ ? $[1] : O.fallbackDc, 11);
  let R = {
    id: O.id || `${A}_${d}`,
    name: d,
    side: A,
    isHero: Y,
    isSentient: g,
    zeroHpBehavior: g ? "downed" : "disintegrate",
    isSwarm: B,
    stackStyle: b,
    stackStyleLabel: b ? il[b] : "",
    countCur: U,
    countMax: B ? a.clamp(Math.max(3, Q), 3, 5) : Q,
    swarmState: e.swarmState,
    hp: Z,
    maxHp: t,
    hpPct: Math.round(Z / t * 100),
    shield: n,
    vehicle: I,
    ac: p,
    dc: k,
    archetype: u,
    sizeClass: B ? "standard" : w,
    altitude: E,
    qualityTier: N.tier,
    statuses: e.tags,
    actionPipe: i,
    weaponText: O.weaponText || "",
    armorText: O.armorText || "",
    roleText: G,
    hasDebuff: !!O.hasDebuff || e.tags.some((S) => S.kind === "dot" || S.kind === "cc" || S.kind === "debuff"),
    baselineLow: !!O.baselineLow || Z > 0 && Z / t <= 0.3,
    seed: a.hash32(`${O.seedSalt || 1}|${A}|${d}`)
  };
  const y = (L = l == null ? void 0 : l.resolveUnitVisual) == null ? void 0 : L.call(l, R, r);
  return y && a.isObj(y) && (R = { ...R, ...y }), R;
}
function rl(a) {
  const d = String(a || "").replace(/<\/?fight>/gi, "").trim().split(/\r?\n/).map((O) => O.trim()).filter(Boolean), M = { type: "combat", round: "R01", init: "", actions: [], statuses: [], rawLines: d }, A = (O, W) => {
    const Y = O.split(/[|｜]/).map((G) => G.trim()).filter(Boolean);
    for (const G of Y) {
      const F = G.match(
        /^(.+?)\s+HP\s*[:：]?\s*(-?\d+)\s*\/\s*(\d+)(?:\s*[[【(（]([^\]】)）]+)[\]】)）])?/i
      );
      F != null && F[1] && M.statuses.push({
        side: W,
        actorName: F[1].trim(),
        hp: me(F[2], 0),
        maxHp: Math.max(1, me(F[3], 1)),
        tag: (F[4] || "").trim()
      });
    }
  };
  for (const O of d) {
    const W = O.match(/^(我方状态|敌方状态)\s*[:：]\s*(.+)$/);
    if (W != null && W[2]) {
      A(W[2].trim(), W[1] === "我方状态" ? "ally" : "foe");
      continue;
    }
    const Y = O.split(/[|｜]/).map((U) => U.trim()).filter(Boolean), G = {};
    for (const U of Y) {
      const Q = U.search(/[:：]/);
      Q > 0 && (G[U.slice(0, Q).trim()] = U.slice(Q + 1).trim());
    }
    if (G.类型) {
      M.type = /战斗/.test(G.类型) ? "combat" : "check", G.回合 && (M.round = G.回合), G.先攻 && (M.init = G.先攻);
      continue;
    }
    const F = Object.keys(G).find(
      (U) => /我方动作|主角动作|友方动作|敌方反击|敌方动作|状态结算|持续结算|场地触发|行动/.test(U)
    );
    if (F) {
      const U = /敌方/.test(F), Q = /友方/.test(F), B = /状态结算|持续结算/.test(F), z = G[F] || "";
      M.actions.push({
        side: U ? "foe" : "ally",
        isCompanion: Q,
        isDotTick: B,
        actorName: "",
        move: z,
        roll: G.检定 || G.公式 || (B ? "持续结算" : ""),
        result: G.结果 || (B ? "持续结算" : ""),
        dmg: G.伤害 || G.效果 || G.恢复 || "0"
      });
    }
  }
  return M;
}
function hi(a, l) {
  return a != null && a.isSwarm ? l <= 0 ? 0 : Math.max(1, Math.ceil(l / Math.max(1, a.maxHp) * Math.max(3, a.countMax))) : l > 0 ? 1 : 0;
}
function cl(a, l, d) {
  const M = String(l || "");
  let A = 0, O = 0;
  const W = [], Y = {
    cold_steel: 0,
    modern_tactical: 0,
    wilderness: 0,
    high_fantasy: 0,
    dark_fantasy: 0
  };
  for (const B of Ln)
    B.re.test(M) && (A += B.w, Y[B.sub] += B.w, W.push(`+${B.w}:${B.tag}`));
  for (const B of Tn)
    B.re.test(M) && (O += B.w, Y[B.sub] += B.w, W.push(`+${B.w}:${B.tag}`));
  let G = "realistic";
  d === "realistic" || d === "fantasy" ? G = d : G = A > O ? "fantasy" : "realistic";
  const F = G === "fantasy" ? Y.dark_fantasy > Y.high_fantasy ? "dark_fantasy" : "high_fantasy" : Y.modern_tactical >= Y.cold_steel && Y.modern_tactical >= Y.wilderness && Y.modern_tactical > 0 ? "modern_tactical" : Y.wilderness > Y.cold_steel ? "wilderness" : "cold_steel", U = A + O, Q = U === 0 ? 0.5 : a.clamp(Math.abs(A - O) / Math.max(1, U), 0.5, 1);
  return {
    worldDomain: G,
    worldDomainLabel: ll[G],
    domainSubTone: F,
    domainSubToneLabel: nl[F],
    fanScore: A,
    realScore: O,
    confidence: Number(Q.toFixed(2)),
    signals: W.slice(0, 5)
  };
}
function fl(a, l) {
  const d = String(l || "");
  if (d) {
    const M = a.findActiveWeaponVariant(d);
    if (M)
      return {
        weaponKey: M.parentWeaponKey || "blade_sword",
        id: M.id,
        label: M.label,
        isCustom: !0,
        customVariant: M
      };
  }
  return ol.get(d) || null;
}
function hl(a, l, d, M, A = 0) {
  const O = String(d || ""), W = a.getActiveWeaponVariants(l);
  for (const F of W)
    if (sl(F, O))
      return { id: F.id, label: F.label, explicit: !0, isCustom: !0, customVariant: F };
  const Y = pi[l];
  if (!Y || Y.length === 0) return { id: "", label: "", explicit: !1 };
  for (const F of Y)
    if (!F.isDefault && F.re.test(O))
      return { id: F.id, label: F.label, explicit: !0 };
  for (const F of Y)
    if (F.isDefault && F.re.test(O))
      return { id: F.id, label: F.label, explicit: !0 };
  const G = Y.find((F) => F.isDefault) ?? Y[0];
  if (!G) return { id: "", label: "", explicit: !1 };
  if (M === "fantasy" && l === "blunt_hammer" && /圣|光|骑士/.test(O)) {
    const F = Y.find((U) => U.id === "hammer_holy");
    if (F) return { id: F.id, label: F.label, explicit: !0 };
  }
  return { id: G.id, label: G.label, explicit: !1 };
}
function qt(a, l, d) {
  const M = String(l || ""), A = d === "fantasy", O = On.test(M) && !Gi.test(M), W = /弩|连弩|重弩|手弩/.test(M), Y = /弓|箭|箭矢|箭雨|火矢|钢矢|穿甲矢/.test(M) && !W, G = A && /法杖|魔杖|权杖|法典|魔导书|法书|圣典|典籍|卷轴|法术|魔法|火球|寒冰箭|奥术|圣光|咏唱|魔导/.test(
    M
  ), F = /斧|镰/.test(M), U = /刀|匕首|弯刀|短刃|爪|咬|抓/.test(M), Q = /剑|大剑|长剑|重剑/.test(M), B = /细剑|刺剑|短刺|匕首|双匕|苦无|袖剑|破甲刺|三棱刺|穿甲剑|锥剑/.test(M), z = Gi.test(M) || /矛|戟|标枪/.test(M), t = /锤|槌|棒|棍|砸|碾|崩|踏/.test(M), Z = /链锤|流星锤|铁链|锁链|鞭索/.test(M), j = /拳|掌|肘|膝|踢|摔|盾击|搏|指虎|爪套|钢爪|寸劲/.test(M), $ = /手雷|炸弹|爆弹|手榴弹|燃烧瓶|燃烧油瓶|火油瓶|油瓶|火焰瓶|烟雾弹|飞刀|投斧|毒瓶|酸液瓶|炼金瓶|腐蚀瓶|毒气弹|投掷|抛投|抛射|陷阱|绊雷/.test(
    M
  ), K = /锁链|铁链|长鞭|甩鞭|绳索|捕网|铁网|渔网|束缚网|套索|网索|锁镰|钩链|链镰|飞镰|钩索|锁钩/.test(
    M
  );
  return a === "射击" ? W ? "shot_crossbow" : G && !/弓/.test(M) ? "shot_staff" : Y ? "shot_bow" : O ? "shot_firearm" : G ? "shot_staff" : A ? "shot_bow" : "shot_firearm" : a === "弹幕" ? Y || W ? "barrage_arrows" : $ ? "barrage_thrown" : O ? "barrage_gunfire" : A ? "barrage_spell" : "barrage_arrows" : a === "斩击" ? F ? "blade_axe" : U && !Q ? "blade_saber" : "blade_sword" : a === "穿刺" ? B && !z ? "pierce_rapier" : "pierce_spear" : a === "钝击" ? Z ? "ctrl_tether" : j && !t ? "blunt_fist" : "blunt_hammer" : a === "护盾" ? A && (/秘银盾|菱盾|穹盾|法盾|护罩|结界|奥术盾|六角盾|符文盾|魔导屏障|圣光盾|翼盾|圣盾|天使盾|神圣屏障/.test(
    M
  ) || !/铁壁|塔盾|方盾|重盾|防爆盾|圆盾|鸢盾|盾牌/.test(M)) ? "shield_ward" : "shield_tower" : a === "治疗" ? A && !/绷带|急救|包扎|药剂|药水|生命药|红药|治疗药|止血|注射|针剂|强心针|肾上腺|血清|医疗包/.test(
    M
  ) ? "heal_holy" : "heal_bandage" : a === "召唤" ? A ? "barrage_spell" : "barrage_arrows" : a === "控制" ? Z || K ? "ctrl_tether" : A || /冰封|冰牢|冻结|藤蔓|荆棘|缠绕|封印|锁扣|定格|禁锢/.test(M) ? "ctrl_rune" : "ctrl_tether" : a === "异变" ? A ? "warp_rift" : "pierce_rapier" : W ? "shot_crossbow" : Y ? "shot_bow" : O ? "shot_firearm" : $ ? "barrage_thrown" : G ? "shot_staff" : Z || K ? "ctrl_tether" : z ? "pierce_spear" : F ? "blade_axe" : U ? "blade_saber" : Q ? "blade_sword" : t ? "blunt_hammer" : j ? "blunt_fist" : null;
}
function dl(a, l, d, M, A, O, W = !1) {
  var g;
  const Y = a.isObj(A) ? A : {}, G = a.isObj(Y.器物志) ? Y.器物志 : {}, F = a.isObj(Y.道具) ? Y.道具 : {}, U = a.isObj(Y.技能) ? Y.技能 : {}, Q = a.isObj(Y.状态Buff) ? Y.状态Buff : {}, B = String(O || "").trim();
  let z = "", t = "";
  const Z = [];
  let j = null;
  const $ = /[·•]/.test(B) ? (B.split(/[·•]/)[0] ?? "").trim() : "", K = (r) => !!(r && B && (B.includes(r) || r.includes(B) || $ && ($.includes(r) || r.includes($))));
  if (W) {
    for (const [r, u] of Object.entries(G)) {
      const w = dt(r);
      if (K(w)) {
        z = r, t = w, Z.push(String(u));
        break;
      }
    }
    if (!t)
      for (const [r, u] of Object.entries(U)) {
        const w = dt(r);
        if (K(w)) {
          z = r, t = w, Z.push(String(u));
          break;
        }
      }
    for (const [r, u] of Object.entries(F)) {
      const w = dt(r);
      if (t && w === t || !t && K(w)) {
        t ? !/【/.test(z) && /【/.test(r) && (z = r) : (z = r, t = w), j = Number.isFinite(Number(u)) ? Number(u) : null;
        const E = r.match(/[（(]([^）)]+)[）)]/);
        E != null && E[1] && !/详见/.test(E[1]) && Z.push(E[1].trim());
        break;
      }
    }
    if (t && (G[t] !== void 0 && !Z.includes(String(G[t])) && Z.push(String(G[t])), U[t] !== void 0 && !Z.includes(String(U[t])) && Z.push(String(U[t])), Q[t] !== void 0 && Z.push(String(Q[t]))), !t && a.isObj(M)) {
      let r = String(M.当前武器 || "").trim();
      /^无(?:\(|（|$)/.test(r) && (r = "");
      const u = dt(r);
      if (u) {
        t = u, z = r;
        for (const w of Object.keys(F))
          if (dt(w) === u) {
            const E = w.match(/[（(]([^）)]+)[）)]/);
            E != null && E[1] && !/详见/.test(E[1]) && Z.push(E[1].trim());
            break;
          }
        G[u] !== void 0 && Z.push(String(G[u]));
      }
    }
  }
  if (!t && /【[^】]+】|手雷|燃烧瓶|烟雾弹|闪光弹|毒气弹|炸弹|地雷|绊雷|陷阱|捕兽夹|药剂|药水|急救|解毒剂|绷带|注射|飞刀|投斧|标枪/.test(
    B
  )) {
    z = B;
    const r = B.replace(/^(?:投掷|抛投|扔出|饮用|注射|激活|布设|部署|引爆|使用|甩出)/, "").trim();
    t = dt(r || B);
  }
  if (!t) {
    const r = l.getActiveItems();
    for (const u of r)
      if (sl(u, B)) {
        z = u.name || u.label || B, t = dt(z);
        break;
      }
  }
  if (!t) return null;
  const h = Z.join(" | "), i = `${z} ${h} ${B}`, e = Si(i), f = /消耗品|投掷|手雷|炸弹|燃烧瓶|烟雾弹|闪光弹|毒气弹|地雷|绊雷|陷阱|药剂|药水|急救|解毒剂|绷带|注射|饮用|引爆|布设/.test(
    i
  );
  let o = "thrown_attack";
  /饮用|注射|包扎|绷带|药剂|药水|急救|解毒|治疗|恢复|自用|护盾|补给/.test(i) ? o = "self_apply" : /烟雾弹|烟幕|燃烧瓶|火海|毒气弹|毒雾|地雷|绊雷|陷阱|捕兽|布设|部署/.test(i) && (o = "field_deploy");
  let n = null;
  o === "field_deploy" && (/烟雾|烟幕/.test(i) ? n = { kind: "smoke", label: "浓烟遮蔽", toneKey: "GOLD" } : /地雷|绊雷|陷阱|捕兽|地刺/.test(i) ? n = { kind: "trap", label: "地面陷阱", toneKey: "RED" } : /毒气|毒雾|酸液|腐蚀/.test(i) ? n = { kind: "toxic_zone", label: "毒雾蚀区", toneKey: "GREEN" } : n = { kind: "fire_zone", label: "灼烧火区", toneKey: "RED" });
  let I = "";
  const D = i.match(/(?:充能|耐久|弹药|弹匣)\s*[:：]?\s*(\d+\s*\/\s*\d+)/);
  D != null && D[1] ? I = D[1].replace(/\s+/g, "") : f && j !== null ? I = `-1 (余${Math.max(0, j - 1)})` : f && (I = "消耗x1");
  let m = null;
  /触手|触须/.test(i) ? m = { count: 3, form: "tentacle" } : /浮游炮|无人机|浮游翼/.test(i) ? m = { count: 3, form: "funnel" } : /飞剑|剑阵|御剑/.test(i) ? m = { count: 3, form: "flying_sword" } : /浮游球|光球|星核|法球群/.test(i) && (m = { count: 3, form: "orb" });
  const T = [];
  if (h)
    for (const r of h.split(/[|｜;；]/).map((u) => u.trim()).filter(Boolean).slice(0, 4)) {
      const u = /火|燃/.test(r) ? "RED" : /冰|雷|盾/.test(r) ? "CYAN" : /毒|疗/.test(r) ? "GREEN" : /暗|诅/.test(r) ? "VIOLET" : "GOLD";
      T.push({
        id: `ch_${T.length}`,
        label: r.slice(0, 14),
        toneKey: u,
        effectKind: /盾/.test(r) ? "shield" : /疗|回血/.test(r) ? "heal" : "attack"
      });
    }
  let c = {
    rawName: z,
    name: t,
    isConsumable: f,
    stockQty: j,
    mode: o,
    modeLabel: tl[o] || "投掷辅助",
    fieldHazard: n,
    qualityTier: e.tier,
    qualityLabel: e.label,
    iconKey: a.classifyWeaponIcon(t, i, o),
    charges: I,
    weaponWeight: Jl(`${t} ${h}`),
    desc: h,
    subEntities: m,
    channels: T
  };
  const s = (g = d == null ? void 0 : d.resolveItemAction) == null ? void 0 : g.call(d, c, i);
  return s && a.isObj(s) && (c = { ...c, ...s }), c;
}
function $i(a, l, d, M) {
  let A = l;
  d === "realistic" && (A === "thermal_flame" ? A = "thermal_smoke" : A === "cryo_shard" || A === "holy_light" ? A = "steel" : (A === "voltaic_arc" || A === "shadow_void") && (A = "kinetic_shock"));
  const O = Array.isArray(M == null ? void 0 : M.material) ? M.material : (M == null ? void 0 : M.allowedMaterials) ?? a.composeEnvelope().allowedMaterials;
  return Array.isArray(O) && O.length > 0 && (O.includes(A) || (A = O[0] ?? A)), A;
}
function ul(a, l, d, M, A, O, W, Y, G) {
  var D;
  const F = `${String(d || "")} ${String(M || "")} ${Y || ""}`.trim(), U = W ? `${W.rawName || ""} ${W.name || ""} ${W.desc || ""}`.trim() : "", Q = `${F} ${U}`.trim(), B = G ?? l.composeEnvelope(), z = B.labelText || B.label || "扩展包";
  if (Array.isArray(B.semanticRules))
    for (const m of B.semanticRules) {
      const T = m;
      if ((D = T.re) != null && D.test(Q))
        return {
          form: T.form || "斩击",
          elem: T.elem || "无",
          mech: T.mech ?? null,
          topology: T.topology || "attack",
          weaponKey: T.weaponKey || "blade_sword",
          weaponVariant: T.weaponVariant ?? null,
          customVfxId: T.customVfxId ?? null,
          trajectory: T.trajectory || "close_slash",
          material: $i(
            l,
            T.material || "steel",
            O,
            G
          ),
          cadence: T.cadence || "standard",
          toneKey: T.toneKey || "GOLD",
          explicitOrtho: !1,
          routeTier: `T0·${z}`
        };
    }
  const t = Ci(F);
  let Z = t.elem;
  if (!Z) {
    for (const m of Hi)
      if (m.re.test(F)) {
        Z = m.elem;
        break;
      }
  }
  if (!Z && U) {
    for (const m of Hi)
      if (m.re.test(U)) {
        Z = m.elem;
        break;
      }
  }
  const j = Z || "无";
  let $ = t.form, K = "attack", h = t.explicit ? `T0.5·正交[${[t.form, t.elem, t.mech].filter(Boolean).join("/")}]` : "";
  if (!$ && W && W.mode === "self_apply" && ($ = /护盾|护罩|屏障|铁壁|防爆/.test(Q) ? "护盾" : "治疗", K = "support", h = "T1·自用补给"), !$) {
    for (const m of An)
      if (m.re.test(F)) {
        $ = m.form, K = m.topology, h || (h = "T1·招式语义");
        break;
      }
  }
  let i = qt($, F, O) || qt($, Q, O);
  if (!$ && i) {
    const m = Ut[i];
    m && ($ = m.form, h || (h = `T2·武器(${m.label})`));
  }
  if (!$) {
    const m = O === "fantasy" ? ["blade_sword", "pierce_spear", "shot_bow", "shot_staff", "blunt_hammer"] : ["blade_sword", "pierce_spear", "shot_bow", "shot_firearm", "blunt_fist"], T = m[a.hash32(A || F || "x") % m.length] ?? "blade_sword";
    i = T, $ = (Ut[T] ?? fi).form, h = "T3·域兜底";
  }
  i || (i = qt($, Q, O) || "blade_sword");
  const e = Ut[i] ?? fi;
  $ === "护盾" || $ === "治疗" ? K = "support" : $ === "控制" && (K = "status_control");
  const f = In[j] ?? al, o = j !== "无" ? f[O] : e.material;
  let n = e.trajectory, I = j !== "无" && f.toneKey ? f.toneKey : e.toneKey;
  return O === "realistic" && (j === "冰" || j === "雷" || j === "光" || j === "暗" || j === "精神") && (I = e.toneKey), K === "attack" && (/高空|俯砸|跃砸|天坠|陨落|陨石|炮击|轰炸|天降/.test(F) ? n = "sky_drop" : O === "fantasy" && j === "雷" && (i === "shot_staff" || i === "barrage_spell" || /雷|闪电|电弧/.test(F)) ? n = "chain_zigzag" : O === "fantasy" && j === "火" && $ === "弹幕" && i === "barrage_spell" && (n = "sky_drop")), {
    form: $,
    elem: j,
    mech: t.mech,
    explicitOrtho: t.explicit,
    topology: K,
    weaponKey: i,
    weaponLabel: e.label,
    trajectory: n,
    material: $i(l, o, O, G),
    cadence: e.cadence,
    toneKey: I,
    routeTier: h || `T1·${e.label}`
  };
}
function Hn(a, l = {}) {
  var _e;
  const { kernel: d, worldAdapters: M, hooks: A } = a, O = l.rawFightText ? rl(l.rawFightText) : d.isObj(l.parsed) ? l.parsed : {}, W = l.scene ?? {}, Y = d.isObj(l.statData) ? l.statData : {}, G = d.isObj(Y.环境) ? Y.环境 : {}, F = d.isObj(Y.主角) ? Y.主角 : {}, U = d.isObj(Y.状态Buff) ? Y.状态Buff : {}, Q = d.isObj(Y.战斗) ? Y.战斗 : {}, B = d.isObj(Y.角色) ? Y.角色 : {}, z = d.isObj(Y.技能) ? Y.技能 : {}, t = d.isObj(l.prevStat) ? l.prevStat : null, Z = t && d.isObj(t.角色) ? t.角色 : {}, j = Array.isArray(O.actions) ? O.actions : [], $ = Array.isArray(W.beats) ? W.beats : [], K = d.isObj(Q.敌方) ? Q.敌方 : {}, h = d.isObj(Q.友方) ? Q.友方 : {}, i = [
    String(G.地点 || W.loc || ""),
    String(F.职业与等级 || ""),
    String(F.当前武器 || ""),
    String(F.当前防具 || ""),
    Object.keys(U).join(" "),
    Object.keys(z).join(" "),
    Object.keys(K).join(" "),
    Object.keys(h).join(" "),
    l.rawFightText || "",
    j.map((te) => `${te.move || ""} ${te.result || ""}`).join(" "),
    $.map((te) => te.move || "").join(" "),
    (W.actors || []).map((te) => `${te.name || ""} ${te.tag || ""}`).join(" ")
  ].join(" "), e = Array.isArray(W.activeWorldPacks) && W.activeWorldPacks.length > 0 ? W.activeWorldPacks : W.worldDomain && W.worldDomain !== "auto" ? [W.worldDomain] : M.getEnabledPackIds(), f = M.getEnabledPacks(e), o = f.map((te) => te.id), n = f.map((te) => te.label || te.id), I = n.join(" + ") || "纯写实", m = {
    ...M.composeEnvelope(e),
    labelText: I
  }, T = cl(d, i), c = m.hasFantasy ? "fantasy" : "realistic", s = {
    ...T,
    worldDomain: c,
    worldDomainLabel: I,
    domainSubTone: o.length > 1 ? "multi_pack" : T.domainSubTone,
    domainSubToneLabel: o.length > 1 ? "多世界拼装" : T.domainSubToneLabel,
    activeWorldPacks: o,
    worldPackLabels: n
  }, g = Pn(
    O.round || Q.回合 || W.round || "R01",
    O.init || O.initiativeRaw || Q.回合 || ""
  ), r = Qt(U), u = String(G.地点 || W.loc || "").trim(), w = (W.seed ?? 0) >>> 0 || d.hash32(`${g.roundTag}|${u}|${j.length || 1}`), E = (W.geneSeed ?? 0) >>> 0 || w, b = (W.recipeSalt ?? 0) >>> 0, N = !!W.chaosMix, p = d.isObj(W.recipeLock) ? W.recipeLock : {}, k = Array.isArray(O.statuses) ? O.statuses : [], R = k.filter((te) => te.side === "ally"), y = k.filter((te) => te.side === "foe"), L = Array.isArray(W.actors) ? W.actors : [], S = [], _ = [], X = /* @__PURE__ */ new Set(), V = /* @__PURE__ */ new Set(), q = Object.keys(F).length > 0 || Object.keys(K).length > 0 || Object.keys(h).length > 0;
  if (L.length > 0 && !l.rawFightText && !q)
    for (const te of L) {
      const se = (te.side === "ally" ? R : y).find(
        (ae) => te.name && (ae.actorName || ae.name) === te.name
      ) || (te.id === "hero" ? R[0] ?? null : null), re = _t(
        d,
        A,
        te.name || (se == null ? void 0 : se.actorName) || (se == null ? void 0 : se.name) || (te.side === "ally" ? "主角" : "敌影"),
        "",
        te.side,
        {
          id: te.id,
          isHero: te.id === "hero",
          isSwarm: te.isSwarm || te.sprite === "swarm",
          swarmProfile: te.swarmProfile,
          isSentient: te.isSentient,
          sizeClass: te.sizeClass,
          altitude: te.altitude,
          countCur: te.countCur,
          countMax: te.countMax,
          fallbackHp: te.hp ?? (se == null ? void 0 : se.hp) ?? Math.round((te.maxHp || (se == null ? void 0 : se.maxHp) || 40) * ((te.hpPct ?? 100) / 100)),
          fallbackMaxHp: te.maxHp || (se == null ? void 0 : se.maxHp) || 40,
          fallbackAc: te.ac,
          fallbackTag: te.tag || (se == null ? void 0 : se.tag) || "",
          heroShield: te.shield || 0,
          fallbackShield: te.shield || 0,
          heroVehicle: te.vehicle || 0,
          fallbackVehicle: te.vehicle || 0,
          weaponText: te.id === "hero" ? l.heroWeapon || te.weapon || "" : te.weapon || "",
          seedSalt: E
        }
      );
      te.side === "ally" && S.length < 3 ? S.push(re) : te.side === "foe" && _.length < 3 && _.push(re);
    }
  else {
    const te = R[0], se = String(
      F.姓名 || (te == null ? void 0 : te.actorName) || (te == null ? void 0 : te.name) || "主角"
    ).trim();
    X.add(se), X.add("主角");
    const re = Object.entries(F).some(([de, ge]) => {
      if (!/底线/.test(de)) return !1;
      const we = String(ge ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
      return we ? me(we[1], 1) / Math.max(1, me(we[2], 1)) <= 0.3 : !1;
    }), ae = r.debuffs.map((de) => de.dotPerTurn > 0 ? `${de.name}-${de.dotPerTurn}/轮` : de.name).join("·"), Se = [(te == null ? void 0 : te.tag) || "", ae].filter(Boolean).join("·");
    S.push(
      _t(d, A, se, "", "ally", {
        id: "hero",
        isHero: !0,
        fallbackHp: F.生命值 ?? (te == null ? void 0 : te.hp) ?? 24,
        fallbackMaxHp: F.最大生命值 ?? (te == null ? void 0 : te.maxHp) ?? 24,
        fallbackAc: me(F.护甲等级AC, 13) + r.acBonus,
        fallbackDc: me(F.异常DC, 12) + r.dcBonus,
        fallbackTag: Se,
        heroShield: r.shieldPoints,
        heroVehicle: r.vehiclePoints,
        weaponText: String(F.当前武器 || ""),
        armorText: String(F.当前防具 || ""),
        roleEntry: String(F.职业与等级 || ""),
        hasDebuff: r.debuffs.length > 0,
        baselineLow: re,
        seedSalt: E
      })
    );
    for (const [de, ge] of Object.entries(h))
      S.length >= 3 || X.has(de) || (X.add(de), S.push(
        _t(d, A, de, ge, "ally", {
          id: `ally_${S.length}`,
          roleEntry: String(B[de] ?? Z[de] ?? ""),
          hasRolesRoot: Object.keys(B).length + Object.keys(Z).length > 0,
          seedSalt: E
        })
      ));
    for (const de of R.slice(1)) {
      const ge = de.actorName || de.name || "";
      !ge || S.length >= 3 || X.has(ge) || (X.add(ge), S.push(
        _t(d, A, ge, "", "ally", {
          id: `ally_${S.length}`,
          fallbackHp: de.hp,
          fallbackMaxHp: de.maxHp,
          fallbackTag: de.tag,
          roleEntry: String(B[ge] ?? Z[ge] ?? ""),
          seedSalt: E
        })
      ));
    }
    for (const [de, ge] of Object.entries(K))
      _.length >= 3 || V.has(de) || (V.add(de), _.push(
        _t(d, A, de, ge, "foe", {
          id: `foe_${_.length}`,
          roleEntry: String(B[de] ?? ""),
          seedSalt: E
        })
      ));
    for (const de of y) {
      const ge = de.actorName || de.name || "";
      !ge || _.length >= 3 || V.has(ge) || (V.add(ge), _.push(
        _t(d, A, ge, "", "foe", {
          id: `foe_${_.length}`,
          fallbackHp: de.hp,
          fallbackMaxHp: de.maxHp,
          fallbackTag: de.tag,
          roleEntry: String(B[ge] ?? ""),
          seedSalt: E
        })
      ));
    }
  }
  S.length || S.push(
    _t(d, A, "主角", "", "ally", {
      id: "hero",
      isHero: !0,
      seedSalt: E
    })
  ), _.length || _.push(
    _t(d, A, "敌影", "", "foe", { id: "foe_0", seedSalt: E })
  );
  const x = Math.max(j.length, $.length, 1), P = W.allowUnboundedBeats ? x : Math.min(6, x), H = (te, se, re = -1) => {
    for (let ae = 0; ae < te.length; ae++) {
      if (ae === re) continue;
      const Se = te[ae], de = (Se == null ? void 0 : Se.name) ?? "";
      if (de && de.length >= 2 && se.includes(de)) return ae;
    }
    return -1;
  }, J = S.map((te) => te.hp), C = S.map((te) => te.shield), ie = S.map((te) => te.vehicle), v = _.map((te) => te.hp), ee = _.map((te) => te.shield), oe = _.map((te) => te.vehicle), ce = S.map(() => !1), ne = _.map(() => !1);
  if (t && !l.rawFightText) {
    const te = d.isObj(t.主角) ? t.主角 : {}, se = Qt(t.状态Buff), re = d.isObj(t.战斗) ? t.战斗 : {}, ae = d.isObj(re.友方) ? re.友方 : {}, Se = d.isObj(re.敌方) ? re.敌方 : {};
    S.forEach((de, ge) => {
      if (de.isHero && typeof te.生命值 == "number")
        J[ge] = d.clamp(me(te.生命值, de.hp), 0, de.maxHp), C[ge] = se.shieldPoints, ie[ge] = se.vehiclePoints, ce[ge] = !0;
      else if (ae[de.name] !== void 0) {
        const we = _t(d, A, de.name, ae[de.name], "ally", {
          fallbackHp: de.hp,
          fallbackMaxHp: de.maxHp
        });
        J[ge] = we.hp, C[ge] = we.shield, ie[ge] = we.vehicle, ce[ge] = !0;
      }
    }), _.forEach((de, ge) => {
      if (Se[de.name] !== void 0) {
        const we = _t(d, A, de.name, Se[de.name], "foe", {
          fallbackHp: de.hp,
          fallbackMaxHp: de.maxHp
        });
        v[ge] = we.hp, ee[ge] = we.shield, oe[ge] = we.vehicle, ne[ge] = !0;
      }
    });
  }
  if (!!(l.rawFightText || q || k.length > 0) && j.length > 0)
    for (let te = P - 1; te >= 0; te--) {
      const se = j[te] ?? {}, re = Jt(se.roll || se.formula, se.result), ae = ci(se.dmg ?? se.dmgRaw);
      if (ae.total <= 0) continue;
      let Se = String(se.move || "").trim(), de = String(se.actorName || "").trim();
      if (!de && /[·•]/.test(Se)) {
        const Pe = Se.split(/[·•]/), $e = (Pe[0] ?? "").trim(), Ne = se.side === "foe" ? _ : S;
        (H(Ne, $e) >= 0 || se.isCompanion || se.side === "foe" && _.length > 1) && (de = $e, Se = Pe.slice(1).join("·").trim() || Se);
      }
      const ge = `${de} ${Se} ${se.result || ""}`, we = !!(se.isDotTick || /持续结算|DOT结算|灼烧结算|中毒结算|流血结算|\[[^\]]*DOT[^\]]*\]/i.test(ge)), De = /护盾|护罩|屏障|结界|铁壁|架盾|援护/.test(ge), Ae = !we && !De && (ae.isPlusSign || /治疗|包扎|急救|圣愈|恢复/.test(ge)), Le = !we && !Ae && /全体|群体|范围|横扫|震荡波|齐射|箭雨|手雷|燃烧瓶|爆破|AOE/i.test(ge);
      if (we) {
        const Pe = de || ge, $e = H(S, Pe), Ne = H(_, Pe);
        if ($e >= 0 && Ne < 0) {
          const Ve = S[$e];
          !ce[$e] && Ve && (J[$e] = Math.min(
            Ve.maxHp,
            (J[$e] ?? 0) + ae.total
          ));
        } else if (Ne >= 0 && $e < 0) {
          const Ve = _[Ne];
          !ne[Ne] && Ve && (v[Ne] = Math.min(
            Ve.maxHp,
            (v[Ne] ?? 0) + ae.total
          ));
        } else if (se.side === "foe") {
          const Ve = S[0];
          !ce[0] && Ve && (J[0] = Math.min(Ve.maxHp, (J[0] ?? 0) + ae.total));
        } else {
          const Ve = _[0];
          !ne[0] && Ve && (v[0] = Math.min(Ve.maxHp, (v[0] ?? 0) + ae.total));
        }
      } else if (Ae) {
        const Pe = se.side === "foe", $e = Pe ? _ : S, Ne = Pe ? ne : ce, Ve = Pe ? v : J, Ie = Math.max(0, H($e, de || ge)), Ge = H($e, `${Se} ${se.result || ""}`, Ie), Ye = Ge >= 0 ? Ge : Ie, xe = Ve[Ye] ?? 0;
        !Ne[Ye] && xe > 0 && (Ve[Ye] = Math.max(1, xe - ae.total));
      } else if (re.outcome !== "miss" && re.outcome !== "fumble" && !ae.isPlusSign) {
        const Pe = String(se.dmg ?? se.dmgRaw ?? ""), $e = /敌方?自伤|敌反伤|敌受反噬/.test(Pe), Ne = /(?:我方?|主角)自伤/.test(Pe);
        if ($e ? !0 : Ne ? !1 : se.side === "ally" && !ae.isSelfReflect || se.side === "foe" && ae.isSelfReflect)
          if (Le)
            _.forEach((Ie, Ge) => {
              ne[Ge] || (v[Ge] = Math.min(Ie.maxHp, (v[Ge] ?? 0) + ae.total));
            });
          else {
            const Ie = Math.max(0, H(_, ge)), Ge = _[Ie];
            !ne[Ie] && Ge && (v[Ie] = Math.min(Ge.maxHp, (v[Ie] ?? 0) + ae.total));
          }
        else if (Le)
          S.forEach((Ie, Ge) => {
            ce[Ge] || (J[Ge] = Math.min(Ie.maxHp, (J[Ge] ?? 0) + ae.total));
          });
        else {
          const Ie = Math.max(0, H(S, ge)), Ge = S[Ie];
          !ce[Ie] && Ge && (J[Ie] = Math.min(Ge.maxHp, (J[Ie] ?? 0) + ae.total));
        }
      }
    }
  const Re = [], Ke = [];
  for (let te = 0; te < P; te++) {
    const se = j[te] ?? {}, re = $[te] ?? {}, ae = se.side === "foe" || re.side === "foe" ? "foe" : "ally", Se = !!(se.isCompanion || re.isCompanion);
    let de = String(se.move || re.move || "攻击").trim(), ge = String(se.actorName || "").trim();
    if (!ge && /[·•]/.test(de)) {
      const ke = de.split(/[·•]/), je = (ke[0] ?? "").trim(), tt = ke.slice(1).join("·").trim(), Ht = H(ae === "ally" ? S : _, je) >= 0, Ot = d.isObj(Y.器物志) ? Y.器物志 : {}, oi = d.isObj(Y.道具) ? Y.道具 : {}, $t = !Ht && (Object.keys(Ot).some(
        (st) => st && (st === je || dt(st) === je || je.includes(dt(st)))
      ) || Object.keys(oi).some(
        (st) => st && (st === je || dt(st) === je || je.includes(dt(st)))
      ));
      (Ht || !$t && (Se || ae === "foe" && _.length > 1)) && (ge = je, de = tt || de);
    }
    const we = de, De = se.roll || se.formula || "", Ae = se.dmg ?? se.dmgRaw, Le = `${ge} ${we} ${se.result || ""} ${Ae ?? ""}`, Pe = ae === "ally" ? S : _, $e = ae === "ally" ? _ : S;
    let Ne = typeof re.atkIdx == "number" ? d.clamp(re.atkIdx, 0, Pe.length - 1) : 0;
    if (l.rawFightText || typeof re.atkIdx != "number") {
      const ke = H(Pe, ge || Le);
      ke >= 0 ? Ne = ke : ae === "ally" && Se && S.length > 1 ? Ne = 1 + te % (S.length - 1) : ae === "foe" && (Ne = te % _.length);
    }
    const Ve = Pe[Ne] ?? Pe[0] ?? S[0];
    if (!Ve) continue;
    const Ie = Jt(De, se.result), Ge = ci(Ae ?? re.dmgNum), Ye = re.artifact !== void 0 ? re.artifact : dl(
      d,
      M,
      A,
      Ve.isHero ? F : null,
      Y,
      we,
      !!(ae === "ally" && Ve.isHero)
    ), xe = Object.entries(z).find(
      ([ke]) => ke && (we.includes(ke) || ke.includes(we))
    ), Kt = [xe ? String(xe[1] ?? "") : "", Ve.actionPipe || "", Ve.weaponText || ""].filter(Boolean).join(" "), ze = ul(
      d,
      M,
      we,
      se.result || "",
      `${we}|${Ve.name}`,
      c,
      Ye,
      Kt,
      m
    ), ut = !!(re.isDotTick || se.isDotTick || ze.mech === "DOT" || /持续结算|DOT结算|灼烧结算|中毒结算|流血结算/.test(Le)), pt = ze.topology === "support" || Ge.isPlusSign || /治疗|包扎|急救|圣愈|护盾|援护|恢复/.test(Le), mt = !pt && !ut && !!(re.isAoe || ze.mech === "AOE" || /全体|群体|范围|横扫|震荡波|齐射|箭雨|手雷|燃烧瓶|爆破|AOE/i.test(Le)), bt = !pt && !ut && !mt && !!(re.isMultiHit || ze.mech === "连击" || /连斩|连击|连射|三连|双连|乱舞|多段|速射/.test(Le));
    let ve = ae === "ally" ? "foe" : "ally", Ee = $e, Te = typeof re.defIdx == "number" ? d.clamp(re.defIdx, 0, Ee.length - 1) : -1, Je = "foe_single";
    if (ut) {
      const ke = ge || Le, je = H(S, ke), tt = H(_, ke);
      je >= 0 && tt < 0 ? (ve = "ally", Ee = S, Te = je) : tt >= 0 && je < 0 ? (ve = "foe", Ee = _, Te = tt) : (ve = ae === "ally" ? "foe" : "ally", Ee = ve === "foe" ? _ : S, Te < 0 && (Te = 0)), Je = "foe_single";
    } else if (pt) {
      ve = ae, Ee = Pe;
      const ke = typeof re.assistIdx == "number" ? d.clamp(re.assistIdx, 0, Pe.length - 1) : H(Pe, `${we} ${se.result || ""}`, Ne);
      ke >= 0 && ke !== Ne ? (Te = ke, Je = "ally_assist") : (Te = Ne, Je = "self");
    } else if (Ge.isSelfReflect) {
      const ke = String(Ae ?? ""), je = /敌方?自伤|敌反伤|敌受反噬/.test(ke), tt = /(?:我方?|主角)自伤/.test(ke);
      if (ve = je ? "foe" : tt ? "ally" : ae, Ee = ve === "foe" ? _ : S, ve === ae)
        Te = Ne;
      else if (Te < 0 && (Te = H(Ee, Le)), Te < 0) {
        const Tt = Ee.findIndex(
          (Ht, Ot) => (ve === "foe" ? v[Ot] ?? 0 : J[Ot] ?? 0) > 0
        );
        Te = Math.max(Tt, 0);
      }
      Je = "foe_single";
    } else {
      if (Te < 0 && (Te = H(Ee, Le)), Te < 0 && Ie.vsType === "AC" && Ie.targetVal !== null) {
        const ke = Ee.findIndex(
          (je, tt) => je.ac === Ie.targetVal && (ve === "foe" ? v[tt] ?? 0 : J[tt] ?? 0) > 0
        );
        ke >= 0 && (Te = ke);
      }
      if (Te < 0) {
        const ke = Ee.findIndex(
          (je, tt) => (ve === "foe" ? v[tt] ?? 0 : J[tt] ?? 0) > 0
        );
        Te = Math.max(ke, 0);
      }
      re.actionTopology === "status_control" ? Je = "status_control" : Ye != null && Ye.fieldHazard ? Je = "field_deploy" : ze.topology === "status_control" && Ge.total === 0 || /眩晕|束缚|缴械|破甲|嘲讽|威慑|定身|封锁/.test(`${we} ${se.result || ""}`) && Ge.total === 0 ? Je = "status_control" : mt ? Je = "foe_aoe" : Je = "foe_single";
    }
    const at = Ee[Te] ?? Ee[0] ?? _[0];
    if (!at) continue;
    const yt = Ie.vsType === "AC" && Ie.targetVal !== null ? Ie.targetVal : at.ac, ft = De || se.result ? Ie.outcome : re.outcome || "hit", Et = Je === "self", St = Je === "ally_assist", Mt = Je === "status_control", le = Mt ? ((_e = `${we} ${se.result || ""}`.match(
      /眩晕|束缚|缴械|破甲|嘲讽|威慑|定身|压制|封锁|驱散/
    )) == null ? void 0 : _e[0]) ?? "控制" : "", be = typeof re.dmgNum == "number" ? Math.max(0, re.dmgNum) : Ge.total, Oe = !!(re.trueDmg || ze.mech === "穿盾真伤" || /穿盾真伤|穿盾|真伤|无视护盾/.test(Le)), He = bt ? re.hitCount || 3 : 1, pe = Je === "foe_aoe" ? Ee.map((ke, je) => je).filter(
      (ke) => (ve === "foe" ? v[ke] ?? 0 : J[ke] ?? 0) > 0 || ke === Te
    ) : [Te], Xe = {
      allyHp: [...J],
      allySh: [...C],
      allyVh: [...ie],
      foeHp: [...v],
      foeSh: [...ee],
      foeVh: [...oe]
    }, We = ve === "foe" ? v : J, Qe = ve === "foe" ? ee : C, Fe = ve === "foe" ? oe : ie, it = hi(at, We[Te] ?? 0), lt = Ke.map((ke) => ({ ...ke }));
    let Ce = null;
    Ye != null && Ye.fieldHazard && ft !== "fumble" && (Ce = { ...Ye.fieldHazard, targetSide: ve, targetIdx: Te, bornBeat: te }, Ke.push(Ce));
    const ht = Ke.map((ke) => ({ ...ke }));
    let nt = null, Be = "normal", Ze = 0, et = !1, Ue = 0, gt = !1, Dt = 0, wt = !1;
    const Nt = [];
    if (Et || St) {
      const ke = ze.form === "护盾" || /护盾|护罩|屏障|结界|铁壁|架盾|援护/.test(Le);
      Be = ke ? "support_shield" : "support_heal", ke ? Qe[Te] = Math.min(36, (Qe[Te] ?? 0) + Math.max(4, be)) : We[Te] = Math.min(at.maxHp, (We[Te] ?? 0) + Math.max(2, be));
    } else if (ft === "miss" || ft === "fumble")
      re.missKind ? (nt = re.missKind, Be = re.missKind) : ft === "fumble" ? (nt = "fumble", Be = "fumble") : Ie.vsType === "DC" ? (nt = "resist", Be = "resist") : /格挡|招架|弹开|抵挡|偏斜|BLOCK|DEFLECT|PARRY/i.test(se.result || "") ? (nt = "deflect", Be = "deflect") : /闪避|躲避|躲开|DODGE|EVADE/i.test(se.result || "") ? (nt = "dodge", Be = "dodge") : yt >= 15 || Ie.margin !== null && Ie.margin >= -3 ? (nt = "deflect", Be = "deflect") : (nt = "dodge", Be = "dodge");
    else if (Mt)
      Be = "status_apply";
    else if (ze.form === "异变" && be === 0)
      Be = "warp_apply";
    else {
      for (const ke of pe) {
        let je = be;
        if (Oe || ut)
          ke === Te && Oe && (Be = "true_dmg");
        else {
          const $t = Qe[ke] ?? 0;
          if ($t > 0 && je > 0) {
            const st = Math.min($t, je);
            Qe[ke] = $t - st, je -= st, ke === Te && (Ze = st, Qe[ke] === 0 && (et = !0));
          }
          const Ft = Fe[ke] ?? 0;
          if (Ft > 0 && je > 0) {
            const st = Math.min(Ft, je);
            Fe[ke] = Ft - st, je -= st, ke === Te && (Ue = st, Fe[ke] === 0 && (gt = !0));
          }
        }
        const tt = We[ke] ?? 0, Tt = Ee[ke], Ht = !re.lethal && (q || k.length > 0) && Tt && Tt.hp > 0 ? 1 : 0, Ot = re.lethal && ke === Te ? 0 : Math.max(Ht, tt - je), oi = Math.max(0, tt - Ot);
        We[ke] = Ot, ke === Te && (Dt = oi), tt > 0 && Ot === 0 && (wt = !0, Nt.push(ke));
      }
      !Oe && !ut ? Ze > 0 && Ue === 0 && Dt === 0 && !et ? Be = "shield_absorb" : gt ? Be = "vehicle_break" : et ? Be = "shield_break" : Ue > 0 && Dt === 0 && (Be = "vehicle_absorb") : ut && (Be = "dot_tick");
    }
    const wl = hi(at, We[Te] ?? 0), Ei = at.isSwarm && !Et && !St && !Mt && ft !== "miss" && ft !== "fumble" ? Math.max(0, it - wl) : 0, _l = {
      allyHp: [...J],
      allySh: [...C],
      allyVh: [...ie],
      foeHp: [...v],
      foeSh: [...ee],
      foeVh: [...oe]
    }, ki = [];
    if (bt && be > 0) {
      const ke = Math.max(1, Math.floor(be / He));
      let je = be;
      for (let tt = 0; tt < He; tt++) {
        const Tt = tt === He - 1 ? Math.max(1, je) : ke;
        je -= Tt, ki.push(Tt);
      }
    }
    const Kl = Math.max(1, at.maxHp), Gt = d.clamp(be / Kl, 0, 1.5);
    let Lt = typeof re.intensityOverride == "number" ? re.intensityOverride : 1;
    typeof re.intensityOverride != "number" && (ft === "miss" || ft === "fumble" ? Lt = 0 : ut || Mt || Be === "warp_apply" ? Lt = 1 : Et || St ? Lt = Gt >= 0.3 ? 2 : 1 : wt || Gt >= 0.55 ? Lt = 3 : ft === "crit" || Gt >= 0.3 || et || gt || Ei >= 2 ? Lt = 2 : Gt >= 0.12 ? Lt = 1 : Lt = 0);
    const Di = ze.mech || (Oe ? "穿盾真伤" : ut ? "DOT" : mt ? "AOE" : bt ? "连击" : "单体"), El = {
      form: ze.form,
      elem: ze.elem,
      mech: Di,
      explicit: ze.explicitOrtho,
      rawTag: `[${ze.form}/${ze.elem}/${Di}]`
    }, ni = we.match(/(?:MP|魔力|精力)\s*[-－]\s*(\d+)|耗蓝\s*(\d+)/i), Li = ni ? me(ni[1] || ni[2], 0) : 0, kl = Object.keys(z).find(
      (ke) => ke && we.includes(dt(ke))
    ), Dl = Li > 0 || !!kl || /主动技|奥义|战技|法术/.test(we), Ti = (w ^ Math.imul(te + 1, 2654435761) ^ Math.imul(b, 2246822519)) >>> 0, Ll = Ye ? `${Ye.rawName || ""} ${Ye.name || ""} ${Ye.desc || ""}` : "", Tl = `${we} ${se.result || ""} ${Kt} ${Ll}`, Oi = re.weaponVariant || ze.weaponVariant || "", At = Oi ? fl(M, Oi) : null, Xt = At ? {
      id: At.id,
      label: At.label,
      explicit: !0,
      isCustom: !!At.isCustom,
      customVariant: At.customVariant || null
    } : hl(M, ze.weaponKey, Tl, c, Ti), Ai = d.clamp(Math.round(Lt), 0, xt.length - 1), Ol = xt[Ai] ?? Bn;
    Re.push({
      bIdx: te,
      side: ae,
      targetSide: ve,
      atkIdx: Ne,
      defIdx: Te,
      targetIdxs: pe,
      killedIdxs: Nt,
      actionTopology: Je,
      isSelf: Et,
      isAssist: St,
      isControl: Mt,
      controlLabel: le,
      mpCost: Li,
      isActiveSkill: Dl,
      isCompanion: Se,
      actorName: ge || Ve.name,
      atkName: ge || Ve.name,
      defName: at.name,
      move: we,
      roll: Ie,
      rollTotal: Ie.total,
      outcome: ft,
      missKind: nt,
      defenseEvent: Be,
      orthoTags: El,
      routeTier: ze.routeTier,
      weaponKey: At ? At.weaponKey : ze.weaponKey,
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
      isAoe: Je === "foe_aoe",
      isMultiHit: bt,
      hitCount: He,
      multiParts: ki,
      isSubEntityVolley: !!(Ye != null && Ye.subEntities),
      isDotTick: ut,
      artifact: Ye,
      swarmLoss: Ei,
      spawnedHazard: Ce,
      hazardsBefore: lt,
      hazardsAfter: ht,
      dmg: be,
      dmgParts: Ge.parts,
      dmgRatio: Gt,
      hpDmg: Dt,
      shieldAbsorb: Ze,
      shieldBroken: et,
      vehicleAbsorb: Ue,
      vehicleBroken: gt,
      fullAbsorb: Be === "shield_absorb" || Be === "vehicle_absorb",
      trueDmg: Oe,
      killed: wt,
      zeroHpBehavior: wt ? at.zeroHpBehavior : null,
      targetAc: yt,
      intensityTier: Ai,
      intensity: Ol,
      pre: Xe,
      post: _l,
      beatSeed: Ti
    });
  }
  const he = String(G.地点 || W.loc || "").trim(), Me = String(
    G.地点简记 || G.场景简记 || W.locSummary || ""
  ).trim(), ue = String(G.时间 || W.time || "").trim(), ye = gi(he, Me, ue, W);
  return {
    context: {
      floorId: typeof l.floorId == "number" ? l.floorId : -1,
      kind: "combat",
      seed: w,
      geneSeed: E,
      loc: he,
      locSummary: Me,
      time: ue,
      indoor: ye.indoor,
      activeWorldPacks: o,
      worldPackLabels: n,
      worldDomain: c,
      worldDomainLabel: s.worldDomainLabel,
      domainSubTone: s.domainSubTone,
      domainSubToneLabel: s.domainSubToneLabel,
      domainConfidence: s.confidence,
      domainInfo: s,
      adapterId: o.join("+"),
      adapterLabel: I,
      propStyle: ye.propStyle,
      biome: ye.biome,
      weather: ye.weather,
      atmo: ye.atmo,
      round: g,
      initiativeSide: g.initiativeSide
    },
    roster: { allies: S, foes: _ },
    timeline: {
      events: Re,
      beatMs: Re.length === 1 ? 1560 : 1480
    },
    delta: {
      beatCount: Re.length,
      totalAllyDmg: Re.filter((te) => te.side === "ally" && !te.isSelf && !te.isAssist).reduce((te, se) => te + se.dmg, 0),
      totalFoeDmg: Re.filter((te) => te.side === "foe" && !te.isSelf && !te.isAssist).reduce((te, se) => te + se.dmg, 0),
      kills: Re.filter((te) => te.killed).map((te) => `${te.defName}(B${te.bIdx + 1})`),
      breaks: Re.filter((te) => te.shieldBroken || te.vehicleBroken).map((te) => `${te.defName}:${te.vehicleBroken ? "爆甲" : "破盾"}`),
      hazardsDeployed: Re.filter(
        (te) => te.spawnedHazard !== null
      ).map((te) => `${te.spawnedHazard.label}(B${te.bIdx + 1})`)
    },
    control: {
      parserVersion: el,
      seed: w,
      geneSeed: E,
      recipeSalt: b,
      chaosMix: N,
      recipeLock: p
    }
  };
}
function $n(a, l, d) {
  return {
    PARSER_VER: el,
    ORTHO_AXES: Ql,
    DOMAIN_LABELS: ll,
    SUBTONE_LABELS: nl,
    WEAPON_ARCHETYPES: Ut,
    WEAPON_VARIANTS: pi,
    INTENSITY_PROFILES: xt,
    ITEM_MODE_LABELS: tl,
    STACK_STYLE_LABELS: il,
    extractOrthoTags: Ci,
    detectWorldDomain: (M, A) => cl(a, M, A),
    resolveWeaponArchetype: qt,
    resolveWeaponVariant: (M, A, O, W) => hl(l, M, A, O, W),
    findWeaponVariantOwner: (M) => fl(l, M),
    parseRollFormula: Jt,
    parseDamageBreakdown: ci,
    parseItemProfile: (M, A, O, W) => dl(a, l, d, M, A, O, W),
    resolveSemantics: (M, A, O, W, Y, G, F) => ul(
      a,
      l,
      M,
      A,
      O,
      W,
      Y,
      G,
      F
    ),
    normalizeCombatScene: (M) => Hn({ kernel: a, worldAdapters: l, hooks: d }, M),
    parseRawFightBlock: rl,
    calcLiveSwarmCount: hi
  };
}
const Vi = {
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
], Yi = {
  rain: "细雨",
  snow: "飞雪",
  embers: "余烬",
  fog: "薄雾",
  dust: "浮尘"
}, Vn = {
  day: "昼",
  dusk: "暮",
  night: "夜",
  war: "烽"
}, Xi = ["day", "dusk", "night", "war"], ot = {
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
}, vt = {
  snap: { key: "snap", windEnd: 0.2, hitCut: 0.22, actDur: 0.36, label: "瞬发" },
  standard: { key: "standard", windEnd: 0.3, hitCut: 0.34, actDur: 0.42, label: "标准" },
  heavy_charge: { key: "heavy_charge", windEnd: 0.44, hitCut: 0.48, actDur: 0.36, label: "蓄力" },
  delayed_burst: { key: "delayed_burst", windEnd: 0.34, hitCut: 0.5, actDur: 0.38, label: "延迟" }
}, Yn = {
  key: "standard",
  windEnd: 0.3,
  hitCut: 0.34,
  actDur: 0.42,
  label: "标准"
}, Xn = {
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
}, Fn = Object.keys(ot.trajectory).filter(
  (a) => !["wrap_shield", "support_beam", "status_seal"].includes(a)
), jn = Object.keys(ot.material), Fi = Object.keys(ot.windup), ji = Object.keys(ot.impact).filter(
  (a) => a !== "none"
), Wi = Object.keys(ot.aftermath), zi = Object.keys(ot.modifier), Wn = Object.keys(vt);
function Ui(a) {
  return a === "ruins" || a === "forest" || a === "town" || a === "mountain" || a === "castle";
}
function zn(a) {
  return a === "day" || a === "dusk" || a === "night" || a === "war";
}
function jt(a, l, d) {
  if (!l || l.length === 0) return [...a];
  const M = a.filter((A) => l.includes(A));
  return M.length > 0 ? M : [...d];
}
function Un(a) {
  const { kernel: l, parser: d, worldAdapters: M } = a;
  function A(O, W, Y) {
    const G = M.composeEnvelope(O), F = G.hasFantasy ? "fantasy" : "realistic", U = /* @__PURE__ */ new Set(), Q = /* @__PURE__ */ new Set(), B = /* @__PURE__ */ new Map(), z = Y instanceof Set ? Y : /* @__PURE__ */ new Set();
    let t = null, Z = 0;
    function j(K, h) {
      const i = [...K];
      for (let e = i.length - 1; e > 0; e--) {
        const f = Math.floor(h() * (e + 1)), o = i[e], n = i[f];
        o !== void 0 && n !== void 0 && (i[e] = n, i[f] = o);
      }
      return i;
    }
    function $(K, h, i) {
      var x, P, H, J;
      const e = l.makeRng((K.beatSeed ^ W ^ 2654435761) >>> 0), f = i && typeof i == "object" ? i : {}, o = h ? null : G, n = o != null && o.allowedMaterials && o.allowedMaterials.length > 0 ? o.allowedMaterials : jn;
      let I, D, m, T, c, s, g;
      if (K.isDotTick)
        I = ["aura_ring", "converge"], D = ["point_burst"], m = [
          K.toneKey === "GREEN" ? "caustic_mist" : F === "fantasy" ? "thermal_flame" : "thermal_smoke"
        ], T = ["snap"], c = [K.toneKey === "GREEN" ? "toxic_bloom" : "flame_spire"], s = [K.toneKey === "GREEN" ? "acid_drip" : "embers_smoke"], g = ["std", "low_sweep"];
      else if (K.isSelf || K.isAssist)
        I = ["aura_ring", "converge"], D = [K.baseTrajectory], m = [K.baseMaterial], T = [K.baseCadence || "standard"], c = ["none"], s = ["crystal_shards", "shock_motes"], g = ["std"];
      else if (K.isControl)
        I = ["reticle_lock", "pulse_charge"], D = [K.baseTrajectory === "tether_lash" ? "tether_lash" : "status_seal"], m = [K.baseMaterial], T = ["snap"], c = ["shock_ring"], s = ["shock_motes", "sparks_chips"], g = ["std", "low_sweep"];
      else if (h)
        I = [...Fi], D = [...Fn], m = [...n], T = [...Wn], c = [...ji], s = [...Wi], g = [...zi];
      else {
        const C = K.baseTrajectory || "close_slash", ie = n.includes(K.baseMaterial) ? K.baseMaterial : n[0] ?? "steel", v = {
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
        }, ee = {
          steel: ["cross_star", "shock_ring"],
          kinetic_shock: ["shock_ring", "cross_star"],
          thermal_smoke: ["flame_spire", "shock_ring"],
          thermal_flame: ["flame_spire", "cross_star"],
          cryo_shard: ["prism_shatter", "cross_star"],
          voltaic_arc: ["arc_web", "shock_ring"],
          caustic_mist: ["toxic_bloom", "shock_ring"],
          holy_light: ["cross_star", "prism_shatter"],
          shadow_void: ["shadow_rift", "arc_web"]
        }, oe = {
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
        I = jt(v[C] ?? Fi, o == null ? void 0 : o.allowedWindups, [
          "converge",
          "stance_brace"
        ]), D = jt(Xn[C] ?? [C], o == null ? void 0 : o.allowedTrajectories, [C]), m = [ie], T = K.baseCadence ? [K.baseCadence, ...K.baseCadence === "snap" ? ["standard"] : ["snap"]] : ["standard", "snap"], c = jt(ee[ie] ?? ji, o == null ? void 0 : o.allowedImpacts, [
          "cross_star",
          "shock_ring"
        ]), s = jt(oe[ie] ?? Wi, o == null ? void 0 : o.allowedAftermaths, [
          "sparks_chips",
          "dust_debris"
        ]), g = ((x = K.orthoTags) == null ? void 0 : x.mech) === "连击" ? ["double_echo", "std", "low_sweep", "high_drop"] : [...zi];
      }
      const r = f.weaponVariant ? d.findWeaponVariantOwner(f.weaponVariant) : null;
      if (r && !f.trajectory) {
        const C = d.WEAPON_ARCHETYPES[r.weaponKey];
        C && ot.trajectory[C.trajectory] && (D = [C.trajectory]);
      }
      f.windup && ot.windup[f.windup] && (I = [f.windup]), f.trajectory && (ot.trajectory[f.trajectory] || M.getCustomTrajectory(f.trajectory)) && (D = [f.trajectory]), f.material && (ot.material[f.material] || M.getCustomMaterial(f.material)) && (m = [f.material]), f.cadence && vt[f.cadence] && (T = [f.cadence]), f.impact && ot.impact[f.impact] && (c = [f.impact]), f.aftermath && ot.aftermath[f.aftermath] && (s = [f.aftermath]), f.modifier && ot.modifier[f.modifier] && (g = [f.modifier]);
      const u = [];
      for (const C of D)
        for (const ie of m)
          for (const v of T)
            for (const ee of c)
              for (const oe of g)
                u.push({ t: C, m: ie, c: v, im: ee, md: oe, sig: `${C}|${ie}|${v}|${ee}|${oe}` });
      const w = j(u, e);
      let E = w.find(
        (C) => !U.has(C.sig) && !z.has(C.sig) && C.sig !== t
      );
      E || (E = w.find((C) => !U.has(C.sig) && C.sig !== t)), E || (Z++, E = w.find((C) => C.sig !== t) ?? w[0]);
      const b = E ?? {
        t: "close_slash",
        m: "steel",
        c: "standard",
        im: "cross_star",
        md: "std",
        sig: "close_slash|steel|standard|cross_star|std"
      }, N = j(I, e), p = j(s, e);
      let k = N[0] ?? "converge", R = p[0] ?? "sparks_chips";
      for (const C of N) {
        let ie = !1;
        for (const v of p) {
          const ee = `${C}|${b.sig}|${v}`;
          if (!Q.has(ee)) {
            k = C, R = v, ie = !0;
            break;
          }
        }
        if (ie) break;
      }
      const y = !U.has(b.sig);
      U.add(b.sig), Q.add(`${k}|${b.sig}|${R}`), z.add(b.sig), t = b.sig;
      const L = vt[b.c] ?? Yn, S = K.weaponKey === "shield_ward" || F === "fantasy" && (K.beatSeed & 1) === 1 ? "dome" : "bulwark", _ = r ? r.weaponKey : K.weaponKey;
      let X = r ? r.id : K.weaponVariant || "", V = r ? r.label : K.weaponVariantLabel || "";
      const q = (P = d.WEAPON_VARIANTS) == null ? void 0 : P[_];
      if (!r && !K.weaponVariantExplicit && q && q.length > 0) {
        let C = B.get(_);
        C || (C = /* @__PURE__ */ new Set(), B.set(_, C));
        const ie = j(q, e), v = ie.find((ee) => !C.has(ee.id)) ?? ie[0];
        v && (X = v.id, V = v.label, C.add(v.id));
      } else if (X && _) {
        let C = B.get(_);
        C || (C = /* @__PURE__ */ new Set(), B.set(_, C)), C.add(X);
      }
      return {
        windup: k,
        trajectory: b.t,
        material: b.m,
        cadenceKey: b.c,
        cadence: L,
        impact: b.im,
        aftermath: R,
        modifier: b.md,
        shieldStyle: S,
        weaponKeyOverride: r ? r.weaponKey : "",
        weaponVariant: X,
        weaponVariantLabel: V,
        deckMeta: {
          primarySig: b.sig,
          uniqueInScene: y,
          primaryPoolSize: w.length,
          deckCycles: Z
        },
        labels: {
          windup: ot.windup[k] ?? k,
          trajectory: ot.trajectory[b.t] ?? ((H = M.getCustomTrajectory(b.t)) == null ? void 0 : H.label) ?? b.t,
          material: ot.material[b.m] ?? ((J = M.getCustomMaterial(b.m)) == null ? void 0 : J.label) ?? b.m,
          cadence: L.label,
          impact: ot.impact[b.im] ?? b.im,
          aftermath: ot.aftermath[R] ?? R,
          modifier: ot.modifier[b.md] ?? b.md,
          weaponVariant: V
        }
      };
    }
    return {
      draw: $,
      getSummary: () => ({
        sceneUniquePrimary: U.size,
        sceneUniqueFull: Q.size,
        persistentDrawn: z.size,
        deckCycles: Z
      })
    };
  }
  return {
    createNonRepeatingDeck: A
  };
}
function qn(a) {
  const { kernel: l, vfxExt: d, worldAdapters: M, stageHooks: A } = a, {
    drawCqRigAssetOnMain: O,
    drawCustomWeaponOverlay: W,
    drawCustomVfxOverlay: Y,
    drawHeavyCarvedToken: G,
    drawGroundScars: F,
    drawFieldHazards: U
  } = a.tokenPainter, {
    evalConvergeMotes: Q,
    resolveElemRamp: B,
    renderWindup: z,
    renderTrajectoryWithMaterial: t,
    renderImpact: Z,
    renderAftermath: j,
    drawDefenseOverlayVfx: $
  } = a.vfxPipeline;
  function K(o, n, I, D, m, T, c, s = 18, g = 112) {
    const r = n.artifact;
    if (!r || I < 0.03 || I > 0.58) return;
    const u = I < 0.13 ? l.easeOutCubic((I - 0.03) / 0.1) : 1, w = I > 0.48 ? 1 - (I - 0.48) / 0.1 : 1, E = l.clamp(u * w, 0, 1);
    if (E <= 0.05) return;
    const b = [c.K2, c.GREEN.mid, c.CYAN.mid, c.VIOLET.mid, c.GOLD.mid], N = [c.K3, c.GREEN.hi, c.CYAN.hi, c.VIOLET.hi, c.GOLD.hi], p = b[r.qualityTier] ?? c.K2, k = N[r.qualityTier] ?? c.K3, R = l.getTone(c, n.toneKey);
    o.save(), o.globalAlpha = E, o.font = '900 8.5px "JetBrains Mono","PingFang SC",monospace';
    const L = `${r.name.length > 9 ? `${r.name.slice(0, 9)}…` : r.name}${r.charges ? ` [${r.charges}]` : ""}`, S = Math.ceil(o.measureText(L).width), _ = r.fieldHazard ? `${r.modeLabel}·${r.fieldHazard.label}` : n.weaponLabel || r.modeLabel, X = Math.min(
      Math.max(88, T - 12),
      26 + Math.max(S, Math.ceil(o.measureText(_).width)) + 10
    ), V = 22, q = l.clamp(Math.round(D - X / 2), 6, Math.max(6, T - X - 6)), x = Math.max(s, g - V - 4), P = l.clamp(Math.round(m - 102 - (1 - u) * 6), s, x), H = Math.max(32, X - 28);
    o.fillStyle = c.K0, o.fillRect(q, P, X, V), o.strokeStyle = p, o.lineWidth = 1.5, o.strokeRect(q + 0.5, P + 0.5, X - 1, V - 1), o.fillStyle = c.K1, o.fillRect(q + 2, P + 2, 18, 18), o.imageSmoothingEnabled = !1, r.customIconRig && O(o, r.customIconRig, q + 11, P + 11, 16, 16) || l.drawMatrix16(o, r.iconKey, q + 3, P + 3, c, R, 1), o.fillStyle = k, o.textAlign = "left", o.textBaseline = "middle", o.fillText(L, q + 24, P + 7.5, H), o.font = '800 7.5px "JetBrains Mono","PingFang SC",monospace', o.fillStyle = c.K2, o.fillText(_, q + 24, P + 16, H), o.restore();
  }
  function h(o, n, I, D, m, T, c, s, g, r, u, w) {
    if (!c || T >= 0.78) return;
    const E = I.side === "foe" && !I.isDotTick, b = T < 0.14 ? l.easeOutCubic(l.clamp(T / 0.14, 0, 1)) : 1, N = T > 0.64 ? 1 - l.easeInQuad(l.clamp((T - 0.64) / 0.14, 0, 1)) : 1, p = Math.min(b, N);
    if (p <= 0.03) return;
    o.save();
    const k = n < 340, R = I.isDotTick ? "*" : I.isAssist ? "+" : E ? "<" : ">", y = k ? r.slice(0, 4) : r, L = Math.max(66, Math.min(138, Math.round(n * (k ? 0.36 : 0.42))));
    o.font = `${k ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`;
    const S = y ? Math.ceil(o.measureText(y).width) + 7 : 0;
    o.font = `${k ? "900 8.5px" : "900 9.5px"} "JetBrains Mono","PingFang SC",monospace`;
    const _ = Math.min(L, Math.ceil(o.measureText(u).width));
    o.font = '900 7.5px "JetBrains Mono",monospace';
    const X = w ? Math.ceil(o.measureText(w).width) + 11 : 0, V = !k && m > 1 && m <= 8, q = V ? m * 5 + 6 : 0, x = 12 + S + _ + X + q, P = l.clamp(x + 14, Math.min(110, n - 12), Math.max(110, n - 12)), H = k ? 18 : 20, J = Math.max(22, Math.round(l.lerp(22, P, p))), ie = Math.round(n * 0.5) - Math.round(J / 2), v = Math.round(l.lerp(3, k ? 17 : 18, p)), ee = E ? s.RED : I.isAssist ? s.GREEN : g;
    o.globalAlpha = l.clamp(p * 1.4, 0, 1), o.fillStyle = "rgba(0,0,0,0.62)", o.fillRect(ie + 2, v + 2, J, H), o.fillStyle = s.K0, o.fillRect(ie - 1, v - 1, J + 2, H + 2), o.fillStyle = s.K1, o.fillRect(ie + 1, v + 1, J - 2, H - 2), o.fillStyle = s.K0, o.fillRect(ie + 2, v + 2, J - 4, H - 4), o.fillStyle = ee.mid, o.fillRect(ie, v, J, 1), o.fillRect(ie, v + H - 1, J, 1), o.fillRect(ie, v + 1, 3, H - 2), o.fillRect(ie + J - 3, v + 1, 3, H - 2);
    const oe = Math.max(2, Math.round(Math.max(0, J - 8) * l.clamp(T / 0.78, 0, 1)));
    if (o.fillStyle = s.K1, o.fillRect(ie + 4, v + H - 3, Math.max(0, J - 8), 1), o.fillStyle = ee.mid, o.fillRect(ie + 4, v + H - 3, oe, 1), J > 42) {
      o.save(), o.beginPath(), o.rect(ie + 4, v + 1, J - 8, H - 4), o.clip();
      const ce = v + Math.round((H - 2) * 0.5);
      let ne = ie + Math.max(6, Math.round((J - x) * 0.5));
      if (o.font = '900 8.5px "JetBrains Mono","PingFang SC",monospace', o.textAlign = "left", o.textBaseline = "middle", o.fillStyle = ee.hi, o.fillText(R, ne, ce), ne += 10, y && (o.font = `${k ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`, o.fillStyle = s.K2, o.fillText(y, ne, ce), ne += Math.ceil(o.measureText(y).width) + 6), o.font = `${k ? "900 8.5px" : "900 9.5px"} "JetBrains Mono","PingFang SC",monospace`, o.fillStyle = s.K3, o.fillText(u, ne, ce, L), ne += _ + 5, w) {
        o.font = '900 7.5px "JetBrains Mono",monospace';
        const fe = Math.ceil(o.measureText(w).width) + 7;
        o.fillStyle = s.K1, o.fillRect(ne, v + Math.round((H - 10) * 0.5), fe, 10), o.strokeStyle = ee.mid, o.lineWidth = 1, o.strokeRect(ne + 0.5, v + Math.round((H - 10) * 0.5) + 0.5, fe - 1, 9), o.fillStyle = ee.hi, o.fillText(w, ne + 3.5, ce), ne += fe + 5;
      }
      if (V)
        for (let fe = 0; fe < m; fe++)
          o.fillStyle = fe === D ? ee.hi : fe < D ? s.K2 : s.K1, o.fillRect(ne + fe * 5, v + 7.5, 3, 3);
      o.restore();
    }
    o.restore();
  }
  function i(o, n) {
    const I = !(o != null && o.isSwarm) && (o == null ? void 0 : o.sizeClass) === "colossal", D = !(o != null && o.isSwarm) && (o == null ? void 0 : o.sizeClass) === "compact", m = n ? I ? 30 : D ? 24 : 26 : I ? 36 : D ? 26 : 30, T = n ? 2 : I ? 4 : 3, c = o != null && o.isSwarm ? n ? 6 : 10 : 0;
    return Math.ceil(m * 0.5) + T + c;
  }
  function e(o, n, I, D, m) {
    const T = !!m.isCompact || o < 170, c = m.safeBox, s = Math.round(n * 0.44), g = Math.min(n - (T ? 6 : 8), c.y1), r = Math.max(s + 6, g - (T ? 6 : 7)), u = Math.round((g + r) * 0.5), w = (E, b) => {
      const N = E.length, p = Math.max(15, ...E.map((y) => i(y, T))), k = b ? Math.max(Math.round(o * 0.58), c.x1 - p) : Math.min(Math.round(o * 0.42), c.x0 + p), R = Math.round(b ? o * (T ? 0.62 : 0.65) : o * (T ? 0.38 : 0.35));
      return E.map((y, L) => {
        const S = i(y, T);
        let _, X = g;
        if (N <= 1) {
          const x = T ? 0.27 : 0.28;
          _ = Math.round(b ? o * (1 - x) : o * x);
        } else if (N === 2)
          _ = L === 0 ? R : k, X = L === 0 ? g : r;
        else {
          const x = L / Math.max(1, N - 1);
          _ = Math.round(l.lerp(R, k, x)), X = L === 0 ? g : L === 1 ? r : u;
        }
        const V = Math.min(c.x0 + S, Math.round(o * 0.44)), q = Math.max(c.x1 - S, Math.round(o * 0.56));
        return {
          x: l.clamp(_, b ? Math.round(o * 0.54) : V, b ? q : Math.round(o * 0.46)),
          y: X,
          halfW: S
        };
      });
    };
    return { horizonY: s, allyPos: w(I, !1), foePos: w(D, !0) };
  }
  function f(o, n, I, D, m, T, c) {
    var Je, at, yt, ft, Et, St, Mt;
    const s = M.getEffectivePalette((c == null ? void 0 : c.pal) ?? l.getPal()), g = n.width, r = n.height, u = n.getContext("2d", { alpha: !1 });
    if (!u) return null;
    u.imageSmoothingEnabled = !1;
    const w = (c == null ? void 0 : c.metrics) ?? l.computeStageMetrics(I.w, I.h, g, r), E = w.safeBox, b = w.isCompact || g < 170, N = w.scale, p = T.context, k = T.roster, R = T.timeline, y = T.control, L = [], S = [], _ = D * 1e-3, X = R.events.length;
    if (X === 0) return null;
    const V = Math.floor(D / R.beatMs), q = V < X, x = Math.min(X - 1, Math.max(0, V)), P = R.events[x];
    if (!P) return null;
    const H = q ? l.clamp((D - V * R.beatMs) / R.beatMs, 0, 1) : 1, J = l.getTone(s, P.toneKey), C = P.recipe, ie = C.cadence, v = ie.hitCut, ee = !q || H >= v, oe = ee ? P.post : P.pre, ce = ee ? P.hazardsAfter : P.hazardsBefore, ne = P.intensity, { horizonY: fe, allyPos: Re, foePos: Ke } = e(g, r, k.allies, k.foes, w), he = P.outcome === "fumble", Me = P.outcome === "miss", ue = Me || he, ye = P.outcome === "crit", _e = { x: Math.round(g * 0.5), y: Math.round(r - 8), halfW: 16 }, te = (P.side === "ally" ? Re[P.atkIdx] : Ke[P.atkIdx]) ?? (P.side === "ally" ? Re[0] : Ke[0]) ?? _e, se = P.targetSide === "foe" ? Ke : Re, re = se[P.defIdx] ?? se[0] ?? _e, ae = P.targetIdxs.map((le, be) => ({
      ...se[le] ?? re,
      ti: le,
      delay: be * 0.055
    }));
    let Se = 0, de = 0;
    if (q && !P.isSelf && !P.isAssist && !P.isDotTick && H >= v && H <= v + 0.24) {
      const le = 1 - (H - v) / 0.24;
      let be = ne.shake;
      if (ue ? be = Me && P.missKind === "deflect" ? 1 : 0 : P.fullAbsorb && (be = 1), P.killed ? be = Math.max(be, 4) : (ye || P.shieldBroken || P.vehicleBroken) && (be = Math.max(be, 3)), be > 0) {
        const Oe = !!(w.isNarrow || b), He = Oe ? P.killed ? 4 : ye || P.shieldBroken ? 3 : 2 : P.killed ? 6 : ye || P.shieldBroken ? 5 : 4, pe = Oe ? 1 : 2;
        Se = l.clamp(
          Math.round(Math.sin(D * 0.46) * be * N * le),
          -He,
          He
        ), de = be >= 3 ? l.clamp(Math.round(-Math.min(2, be * 0.5) * N * le), -pe, pe) : 0;
      }
    }
    const ge = l.getBakedBg(
      g,
      r,
      p.biome,
      p.atmo,
      p.indoor,
      y.seed,
      s,
      (c == null ? void 0 : c.paletteId) || l.prefs.paletteId
    );
    ge ? u.drawImage(ge, 0, 0) : (u.fillStyle = s.K0, u.fillRect(0, 0, g, r)), F(u, T, V, H, Re, Ke, s), U(u, ce, Re, Ke, _, s, "back");
    const we = B(C.material, s, J);
    let De = null;
    if (q)
      if (P.isSelf || P.isAssist) {
        const le = P.defenseEvent === "support_shield";
        De = {
          active: !0,
          mode: "support",
          focusX: re.x,
          focusY: re.y,
          windP: l.clamp(H / Math.max(0.1, v), 0, 1),
          intensity: 0.65,
          ramp: le ? B("cryo_shard", s, s.CYAN) : B(
            C.material === "holy_light" ? "holy_light" : "caustic_mist",
            s,
            s.GREEN
          )
        };
      } else H < v ? De = {
        active: !0,
        mode: "windup",
        focusX: te.x,
        focusY: te.y,
        windP: l.clamp(H / Math.max(0.05, v), 0, 1),
        intensity: 0.45 + (ne.tier >= 2 ? 0.3 : 0.1),
        ramp: P.trueDmg ? B("shadow_void", s, s.VIOLET) : we
      } : !ue && H < v + 0.3 && (De = {
        active: !0,
        mode: "impact",
        focusX: re.x,
        focusY: re.y,
        intensity: 0.6 * (1 - (H - v) / 0.3),
        ramp: we
      });
    d.drawHd2dAtmosphere(u, g, r, fe, p, _, s, De);
    const Ae = (le, be, Oe) => {
      var it, lt;
      const He = !!Oe.baselineLow, pe = {
        dx: 0,
        liftY: He ? 1 : 0,
        hitFlash: !1,
        flashHex: null,
        isActive: !1,
        afterDx: null,
        breath: Math.floor(_ * (He ? 4.2 : 2.2) + be) % 2 === 0 ? 0 : 1,
        glintPulse: Math.floor(_ * 3.4 + (Oe.seed & 7)) % 5 === 0,
        healSweepP: -1
      };
      if (!q) return pe;
      const Xe = le === "ally" ? P.pre.allyHp[be] ?? 0 : P.pre.foeHp[be] ?? 0, We = !P.isDotTick && P.side === le && P.atkIdx === be && Xe > 0, Qe = !P.isSelf && P.targetSide === le && P.targetIdxs.includes(be), Fe = le === "ally" ? 1 : -1;
      if (We) {
        if (pe.isActive = !0, pe.breath = 0, P.isSelf && P.defenseEvent === "support_heal")
          return pe.healSweepP = l.clamp((H - 0.16) / 0.6, 0, 1), pe;
        const Ce = [
          "close_slash",
          "cross_slash",
          "linear_thrust",
          "rapier_thrust",
          "point_burst",
          "hammer_smash",
          "shadow_rend"
        ].includes(C.trajectory), ht = C.modifier === "high_drop", nt = C.modifier === "low_sweep", Be = P.isSelf || P.isAssist ? 3 : (Ce ? Oe.isSwarm ? 9 : 14 : 4) + (nt ? 4 : 0), Ze = Math.max(2, Math.round(Be * N)), et = Math.max(1, Math.round(4 * N));
        if (H < ie.windEnd) {
          const Ue = l.easeInQuad(H / Math.max(0.05, ie.windEnd));
          pe.dx = -Math.round(Ue * et) * Fe, ht ? pe.liftY = -Math.round(Ue * 9 * N) : nt && (pe.liftY = Math.round(Ue * 2));
        } else if (H < v + 0.24) {
          const Ue = l.easeOutExpo(l.clamp((H - ie.windEnd) / 0.16, 0, 1));
          pe.dx = Math.round(l.lerp(-et, Ze, Ue)) * Fe, pe.liftY = ht ? -Math.round(l.lerp(11 * N, 0, Ue)) : nt ? 2 : -Math.round(Math.sin(Ue * Math.PI * 0.65) * 4 * N), pe.afterDx = Math.round(pe.dx * 0.45);
        } else if (H < 0.88) {
          const Ue = l.easeOutCubic(l.clamp((H - (v + 0.24)) / 0.2, 0, 1));
          pe.dx = Math.round(l.lerp(Ze, 0, Ue)) * Fe;
        }
      }
      if (Qe && P.isAssist && H >= v)
        return pe.healSweepP = l.clamp((H - v) / 0.45, 0, 1), pe;
      if (Qe && !P.isAssist && H >= v && H <= 0.9) {
        const Ce = l.clamp((H - v) / 0.44, 0, 1);
        if (ue)
          if (he) pe.dx = 0;
          else if (P.missKind === "deflect") pe.dx = Ce < 0.35 ? Fe : 0;
          else {
            const ht = Math.round(Math.max(4, 10 * N) * Math.sin(Ce * Math.PI));
            pe.dx = -ht * Fe, pe.liftY = -2, pe.afterDx = Math.round(-ht * 0.4 * Fe);
          }
        else if (P.fullAbsorb || P.isControl)
          pe.dx = -Math.round(Math.max(2, 3 * N) * Math.sin(Ce * Math.PI)) * Fe;
        else {
          const ht = ((it = P.artifact) == null ? void 0 : it.weaponWeight) === "heavy" ? 2 : ((lt = P.artifact) == null ? void 0 : lt.weaponWeight) === "light" ? -1 : 0, nt = Math.max(
            1,
            Math.round(
              (ne.knock + ht) * N * l.easeOutCubic(Math.min(1, Ce * 1.6)) * (1 - Math.max(0, (Ce - 0.58) / 0.42))
            )
          );
          pe.dx = -nt * Fe, pe.liftY = ne.lift > 0 && Ce < 0.34 ? -Math.max(1, Math.round(ne.lift * N)) : 0;
          const Be = H - v, Ze = !!(P.killed || ye || P.shieldBroken || P.vehicleBroken), et = Ze ? 0.11 : ne.tier >= 2 || P.trueDmg ? 0.08 : ne.tier >= 1 ? 0.06 : 0.04;
          Be >= 0 && Be <= et && (pe.hitFlash = !0, Ze && Be > 0.045 ? pe.flashHex = P.shieldBroken ? s.CYAN.hi : P.trueDmg ? s.VIOLET.hi : s.GOLD.hi : pe.flashHex = s.K3);
        }
      }
      return pe;
    }, Le = (le, be) => Math.round(l.clampToSafeBox(le, E.y1, be, 0, E).x), Pe = [];
    k.allies.forEach((le, be) => {
      const Oe = Re[be] ?? _e;
      Pe.push({
        u: le,
        idx: be,
        pos: Oe,
        hp: oe.allyHp[be] ?? 0,
        sh: oe.allySh[be] ?? 0,
        vh: oe.allyVh[be] ?? 0,
        killedHere: P.targetSide === "ally" && P.killedIdxs.includes(be),
        pose: Ae("ally", be, le)
      });
    }), k.foes.forEach((le, be) => {
      const Oe = Ke[be] ?? _e;
      Pe.push({
        u: le,
        idx: be,
        pos: Oe,
        hp: oe.foeHp[be] ?? 0,
        sh: oe.foeSh[be] ?? 0,
        vh: oe.foeVh[be] ?? 0,
        killedHere: P.targetSide === "foe" && P.killedIdxs.includes(be),
        pose: Ae("foe", be, le)
      });
    }), Pe.sort((le, be) => le.pos.y - be.pos.y), (Je = A == null ? void 0 : A.drawStageBackdrop) == null || Je.call(A, u, { vw: g, vh: r, horizonY: fe, tSec: _, pal: s, K: l, data: T });
    for (const le of Pe) {
      let be = 16, Oe = !1;
      le.hp <= 0 && (le.u.zeroHpBehavior === "downed" ? (be = 9, Oe = !0) : q && le.killedHere && H >= v ? be = Math.round((1 - l.clamp((H - v) / 0.36, 0, 1)) * 14) : be = 0);
      const He = le.pos.halfW || i(le.u, b), pe = Le(le.pos.x + le.pose.dx, He), Xe = le.u.isSwarm && !P.isSelf && !P.isAssist && P.targetSide === le.u.side && P.defIdx === le.idx, We = q && Xe && P.swarmLoss > 0 && H >= v ? l.clamp((H - v) / 0.38, 0, 1) : 0;
      if (le.pose.afterDx !== null && be >= 16) {
        const Fe = Le(le.pos.x + le.pose.afterDx, He);
        G(u, le.u, Fe, le.pos.y, le.hp, le.sh, le.vh, s, {
          ditherLv: 6,
          liftY: le.pose.liftY,
          tSec: _,
          compact: b,
          unitIdx: le.idx
        });
      }
      const Qe = le.pose.isActive && q && H >= ie.windEnd && H <= v + 0.28 ? Math.sin(
        l.clamp((H - ie.windEnd) / Math.max(0.1, v + 0.28 - ie.windEnd), 0, 1) * Math.PI
      ) : 0;
      if (G(u, le.u, pe, le.pos.y, le.hp, le.sh, le.vh, s, {
        bankOverlays: L,
        strikeKick: Qe,
        compact: b,
        unitIdx: le.idx,
        scopeId: c == null ? void 0 : c.scopeId,
        ditherLv: be,
        isDowned: Oe,
        tSec: _,
        hitFlash: le.pose.hitFlash,
        flashHex: le.pose.flashHex,
        isActive: le.pose.isActive,
        liftY: le.pose.liftY,
        breath: le.pose.breath,
        glintPulse: le.pose.glintPulse,
        healSweepP: le.pose.healSweepP,
        healTone: J,
        casualtyAnimP: We,
        casualtyCount: P.swarmLoss
      }), le.pose.isActive && be >= 16 && !Oe) {
        const Fe = Math.floor(_ * 7) % 2, it = pe, lt = Math.max(
          6,
          Math.round(le.pos.y - (b ? 44 : 49) + le.pose.liftY + Fe)
        ), Ce = le.u.side === "foe" ? s.RED : J;
        u.fillStyle = s.K0, u.fillRect(it - 3, lt - 1, 7, 3), u.fillRect(it - 2, lt + 2, 5, 2), u.fillRect(it - 1, lt + 4, 3, 1), u.fillStyle = Ce.hi, u.fillRect(it - 2, lt, 5, 1), u.fillRect(it - 1, lt + 1, 3, 1), u.fillStyle = s.K3, u.fillRect(it, lt + 2, 1, 1), l.fillBayer(u, Math.max(2, it - 14), Math.round(le.pos.y) - 1, 28, 2, 10, Ce.mid);
      }
      be >= 16 && ((at = A == null ? void 0 : A.drawUnitOverlay) == null || at.call(A, u, {
        unit: le.u,
        cx: pe,
        groundY: le.pos.y + le.pose.liftY,
        hp: le.hp,
        isActive: le.pose.isActive,
        tSec: _,
        pal: s,
        K: l
      }));
    }
    U(u, ce, Re, Ke, _, s, "front");
    let $e = null;
    if (q) {
      const le = {
        fromX: te.x,
        fromY: te.y,
        targetX: re.x,
        targetY: re.y
      };
      if (!(((yt = A == null ? void 0 : A.drawCustomFx) == null ? void 0 : yt.call(A, u, {
        vw: g,
        vh: r,
        beat: P,
        beatT: H,
        fx: le,
        pal: s,
        tone: J,
        tSec: _,
        K: l
      })) === !0)) {
        const Oe = ((ft = P.artifact) == null ? void 0 : ft.weaponWeight) === "heavy" ? 1.12 : ((Et = P.artifact) == null ? void 0 : Et.weaponWeight) === "light" ? 0.9 : 1, He = l.clamp(0.72 + 0.28 * N, 0.72, 1), pe = (ue || P.fullAbsorb ? 0.8 : ne.scale) * Oe * He, Xe = !ue && !P.fullAbsorb && ne.tier >= 2, We = H < ie.windEnd ? l.clamp(H / Math.max(0.05, ie.windEnd), 0, 1) : -1, Qe = H < v ? l.clamp((H - 0.08) / Math.max(0.08, v - 0.08), 0, 1) : 1;
        if (z(u, g, C.windup, We, P, le, s, J, pe), P.isActiveSkill && We > 0.05 && We < 1 && Q(
          u,
          le.fromX,
          le.fromY - 22,
          We,
          10,
          P.beatSeed ^ 1306,
          s,
          p.worldDomain === "fantasy" ? we : s.GOLD,
          Math.round(14 * pe)
        ), P.isMultiHit && !ue && !P.fullAbsorb && !P.isSelf && !P.isAssist) {
          const Be = [v - 0.08, v + 0.08, v + 0.24].map(
            (Ze) => l.clamp(Ze, 0.16, 0.78)
          );
          Be.forEach((Ze, et) => {
            const Ue = H >= Ze && H <= Ze + 0.24 ? l.clamp((H - Ze) / 0.24, 0, 1) : -1;
            if (Ue >= 0) {
              const gt = {
                fromX: le.fromX,
                fromY: le.fromY,
                targetX: le.targetX + (et - 1) * 5,
                targetY: le.targetY + (et % 2 === 0 ? -3 : 4)
              };
              t(
                u,
                g,
                C.trajectory,
                C.material,
                Ue,
                1,
                P,
                gt,
                s,
                we,
                pe * (et === Be.length - 1 ? 1.04 : 0.78),
                et === Be.length - 1 && Xe,
                !1,
                S
              ), Z(
                u,
                C.impact,
                C.material,
                Ue,
                P,
                gt,
                s,
                we,
                pe * (et === Be.length - 1 ? 0.96 : 0.78),
                et === Be.length - 1 && Xe
              );
            }
          }), j(
            u,
            C.aftermath,
            H >= v ? (H - v) * 1.05 : -1,
            P,
            le,
            s,
            we,
            ne.debris
          );
        } else {
          const Be = P.isAoe && ae.length > 1 ? ae : [{ x: le.targetX, y: le.targetY, delay: 0 }];
          Be.forEach((Ze, et) => {
            const Ue = H - (Ze.delay || 0), gt = Ue >= v - 0.02 && Ue <= v + ie.actDur ? l.clamp((Ue - (v - 0.02)) / ie.actDur, 0, 1) : -1, Dt = Ue >= v ? (Ue - v) * 1.05 : -1, wt = {
              fromX: le.fromX,
              fromY: le.fromY,
              targetX: Ze.x,
              targetY: Ze.y
            };
            t(
              u,
              g,
              C.trajectory,
              C.material,
              gt,
              Qe,
              P,
              wt,
              s,
              we,
              Be.length > 1 ? pe * 0.88 : pe,
              Xe,
              ue,
              S
            ), !ue && !P.fullAbsorb && !P.isSelf && !P.isAssist && Z(
              u,
              C.impact,
              C.material,
              gt,
              P,
              wt,
              s,
              we,
              Be.length > 1 ? pe * 0.88 : pe,
              Xe && et === 0
            ), j(
              u,
              C.aftermath,
              Dt,
              P,
              wt,
              s,
              we,
              ue || P.fullAbsorb || P.isSelf || P.isAssist || P.isControl ? 0 : Math.floor(ne.debris / Be.length)
            );
          });
        }
        $(u, P, H, v, le, s);
        const Fe = P.killed || ne.tier >= 3, it = !!(P.shieldBroken || P.vehicleBroken), lt = Fe || it || ye, Ce = ne.tier >= 2 || P.isAoe || P.trueDmg, ht = ne.tier >= 1;
        if (y.enableFrameBreak && !ue && !P.fullAbsorb && !P.isSelf && !P.isAssist && (lt || Ce || ht)) {
          const Be = Fe ? 0.42 : lt ? 0.34 : Ce ? 0.28 : 0.2;
          if (H >= v && H < v + Be) {
            const Ze = l.clamp((H - v) / Be, 0, 1), et = Ze > 0.6 ? 1 - (Ze - 0.6) / 0.4 : 1, Ue = P.vehicleBroken ? B("holy_light", s, s.GOLD) : P.shieldBroken ? B("cryo_shard", s, s.CYAN) : P.trueDmg ? B("shadow_void", s, s.VIOLET) : we, gt = Fe ? 0.45 : ye || it ? 0.36 : Ce ? 0.24 : 0.12, Dt = Fe || it || ye ? l.easeOutCubic(Math.min(1, Ze * 3.5)) * et : 0;
            if ($e = {
              vigAlpha: gt * et,
              letterboxAmt: Dt,
              focusVx: re.x,
              focusVy: re.y - 20,
              ramp: Ue
            }, lt) {
              const wt = re.x >= te.x ? 1 : -1, Nt = l.clampToSafeBox(re.x, re.y - 20, 10, 10, E);
              d.drawElementalShatterShards(
                u,
                g,
                r,
                Math.round(Nt.x),
                Math.round(Nt.y),
                wt,
                Ze,
                P.beatSeed,
                N,
                Ue,
                Fe
              );
            }
          }
        }
      }
    }
    l.drawWeather(u, g, r, p.weather, _, y.seed, s, y.perfTier);
    for (const le of Pe) {
      if (!le.u.isSwarm || le.hp <= 0) continue;
      const be = Math.max(
        1,
        Math.ceil(le.hp / Math.max(1, le.u.maxHp) * Math.max(3, le.u.countMax))
      ), Oe = le.u.swarmState === "collapsed" || le.hp / Math.max(1, le.u.maxHp) <= 0.35, He = `X${be}`, pe = l.measurePixelText(He, 1) + 4, Xe = le.pos.halfW || i(le.u, b), We = Le(le.pos.x + le.pose.dx, Xe), Qe = l.clamp(Math.round(We + (le.u.side === "foe" ? 6 : -14)), 2, g - pe - 2), Fe = Math.max(6, Math.round(le.pos.y - (b ? 42 : 47) + le.pose.liftY));
      u.fillStyle = s.K0, u.fillRect(Qe - 1, Fe - 1, pe + 2, 9), u.fillStyle = Oe ? s.RED.mid : s.GOLD.mid, u.fillRect(Qe, Fe, pe, 1), u.fillRect(Qe, Fe + 6, pe, 1), u.fillStyle = s.K0, u.fillRect(Qe, Fe + 1, pe, 5), l.drawPixelText(
        u,
        He,
        Qe + pe / 2,
        Fe + 3.5,
        Oe ? s.RED.hi : s.GOLD.hi,
        Oe ? s.RED.mid : s.K3,
        s.K0,
        1,
        "center"
      );
    }
    if (q && H >= v && H <= 0.94) {
      const le = l.clamp((H - v) / 0.48, 0, 1), be = Math.round(
        le < 0.24 ? l.easeOutExpo(le / 0.24) * 10 : 10 - l.easeInQuad((le - 0.24) / 0.76) * 3
      ), Oe = l.clamp(
        Math.round(re.x),
        Math.min(22, E.x0 + 12),
        Math.max(22, g - 22)
      ), He = l.clamp(Math.round(re.y - (b ? 38 : 44) - be), 12, r - 14);
      if (P.isMultiHit && !ue && !P.fullAbsorb && !P.isSelf && !P.isAssist && P.multiParts.length > 1) {
        const pe = [v - 0.08, v + 0.08, v + 0.24].map(
          (Xe) => l.clamp(Xe, 0.16, 0.78)
        );
        pe.forEach((Xe, We) => {
          if (H < Xe || H > Xe + 0.34) return;
          const Qe = l.clamp((H - Xe) / 0.34, 0, 1), Fe = l.clamp(
            Math.round(re.x + (We - 1) * Math.round(10 * N)),
            16,
            g - 16
          ), it = l.clamp(
            Math.round(re.y - 36 - We * 4 - Math.sin(Qe * Math.PI) * 5),
            12,
            r - 12
          ), lt = P.multiParts[We] ?? 1;
          l.drawPixelText(
            u,
            `-${lt}`,
            Fe,
            it,
            s.K3,
            We === pe.length - 1 ? J.hi : J.mid,
            s.K0,
            1,
            "center"
          );
        });
      } else if (P.spawnedHazard && P.dmg === 0)
        l.drawPixelSeal(u, "FIELD", Oe, He, le, s, s.GOLD);
      else if (P.isControl)
        l.drawPixelIcon5(u, "cc", Oe - 13, He - 2, s.K3, s.GOLD.hi, s.K0), l.drawPixelText(u, "LOCK", Oe + 4, He, s.K3, s.GOLD.hi, s.K0, 1, "center");
      else if (P.defenseEvent === "warp_apply")
        l.drawPixelIcon5(u, "warp", Oe - 13, He - 2, s.K3, s.VIOLET.hi, s.K0), l.drawPixelText(u, "WARP", Oe + 4, He, s.K3, s.VIOLET.hi, s.K0, 1, "center");
      else if (P.defenseEvent === "support_shield")
        l.drawPixelIcon5(u, "shield", Oe - 13, He - 2, s.K3, s.CYAN.hi, s.K0), l.drawPixelText(u, `+${P.dmg}`, Oe + 4, He, s.K3, s.CYAN.hi, s.K0, 1, "center");
      else if (P.defenseEvent === "support_heal")
        l.drawPixelIcon5(u, "heal", Oe - 13, He - 2, s.K3, s.GREEN.hi, s.K0), l.drawPixelText(
          u,
          `+${P.dmg}`,
          Oe + 4,
          He,
          s.K3,
          s.GREEN.hi,
          s.K0,
          1,
          "center"
        );
      else if (Me) {
        const pe = P.missKind === "deflect" ? "GUARD" : P.missKind === "resist" ? "RESIST" : "MISS", Xe = P.missKind === "deflect" ? s.GOLD.hi : P.missKind === "resist" ? s.CYAN.hi : s.K2;
        l.drawPixelText(u, pe, Oe, He, s.K3, Xe, s.K0, 1, "center");
      } else if (P.outcome === "fumble")
        l.drawPixelText(u, "FAIL", Oe, He, s.K3, s.RED.mid, s.K0, 1, "center");
      else if (P.fullAbsorb)
        l.drawPixelIcon5(u, "shield", Oe - 13, He - 2, s.K3, s.CYAN.hi, s.K0), l.drawPixelText(
          u,
          `-${P.shieldAbsorb || P.vehicleAbsorb || 0}`,
          Oe + 4,
          He,
          s.CYAN.hi,
          s.CYAN.mid,
          s.K0,
          1,
          "center"
        );
      else if (P.dmg > 0) {
        const pe = `-${P.dmg}`, Xe = !b && (ye || ne.tier >= 3) ? 2 : 1, We = l.measurePixelText(pe, Xe), Qe = Math.ceil(We / 2), Fe = Qe + (P.trueDmg || ye ? 9 : 2), it = Qe + 2, lt = Math.ceil(5 * Xe / 2) + 2, Ce = E.x0 + Fe, ht = E.x1 - it, nt = Ce <= ht ? l.clamp(Math.round(re.x), Ce, ht) : Math.round((E.x0 + E.x1) * 0.5), Be = l.clamp(
          He,
          Math.max(12, E.y0 + lt),
          Math.max(12, E.y1 - lt)
        );
        ye && le < 0.45 && l.drawPixelSpark(
          u,
          nt,
          Be,
          Math.round(9 * N * (1 - le)),
          s.GOLD.hi,
          s.K0
        ), P.trueDmg ? l.drawPixelIcon5(
          u,
          "true_d",
          nt - Qe - 8,
          Be - 2,
          s.K3,
          s.VIOLET.hi,
          s.K0
        ) : ye && l.drawPixelIcon5(u, "crit", nt - Qe - 8, Be - 2, s.K3, J.hi, s.K0), l.drawPixelText(
          u,
          pe,
          nt,
          Be,
          s.K3,
          P.trueDmg ? s.VIOLET.hi : ye || ne.tier >= 2 ? J.hi : J.mid,
          s.K0,
          Xe,
          "center"
        );
      } else
        l.drawPixelText(u, "FX", Oe, He, s.K3, J.hi, s.K0, 1, "center");
      if (H >= v + 0.16) {
        const pe = l.clamp((H - (v + 0.16)) / 0.24, 0, 1), Xe = Math.round(r * 0.5);
        P.killed ? l.drawPixelSeal(
          u,
          P.zeroHpBehavior === "downed" ? "DOWN" : "KO",
          g * 0.5,
          Xe,
          pe,
          s,
          J
        ) : P.vehicleBroken ? l.drawPixelSeal(u, "ARMOR", g * 0.5, Xe, pe, s, s.GOLD) : P.shieldBroken ? l.drawPixelSeal(u, "BREAK", g * 0.5, Xe, pe, s, s.CYAN) : P.trueDmg ? l.drawPixelSeal(
          u,
          ye ? "TRUE CRIT" : "TRUE",
          g * 0.5,
          Xe,
          pe,
          s,
          s.VIOLET
        ) : ye && l.drawPixelSeal(u, "CRIT", g * 0.5, Xe, pe, s, J);
      }
    }
    const { w: Ne, h: Ve } = I, Ie = g * 2, Ge = r * 2, Ye = Math.floor((Ne - Ie) / 2), xe = Math.floor((Ve - Ge) / 2), Pt = { x0: Ye + 2, y0: xe + 2, x1: Ye + Ie - 2, y1: xe + Ge - 2 };
    if (o.fillStyle = s.K0, o.fillRect(0, 0, Ne, Ve), o.save(), o.translate(Se * 2, de * 2), o.imageSmoothingEnabled = !1, o.drawImage(n, 0, 0, g, r, Ye, xe, Ie, Ge), L.length > 0)
      for (const le of L) {
        o.save();
        try {
          const be = Ye + le.slotX * 2, Oe = xe + le.slotY * 2, He = !!((St = le.entry.meta) != null && St.overflow);
          He || (o.beginPath(), o.rect(be, Oe, 40, 40), o.clip());
          const pe = le.downed ? "downed" : le.hitFlash ? "hit" : le.strikeKick > 0.05 ? "attack" : "idle", Xe = le.downed ? 1 : le.hitFlash ? 0.25 : l.clamp(le.strikeKick || 0, 0, 1), We = He ? b ? 46 : 58 : 38;
          typeof le.entry.drawSprite == "function" ? le.entry.drawSprite(
            o,
            be + 20,
            Oe + 39,
            s,
            le.tone,
            {
              tSec: _,
              phase: pe,
              progress: Xe,
              breath: le.breath || 0,
              strikeKick: le.strikeKick || 0
            },
            {
              maxDrawW: We,
              maxDrawH: We,
              hitFlash: le.hitFlash,
              flipX: le.isFoe,
              integerSnap: !0,
              safeRect: He ? Pt : null
            }
          ) : le.entry.rig && O(o, le.entry.rig, be + 20, Oe + 20, We, We, {
            tSec: _,
            progress: Xe,
            flipX: le.isFoe,
            alpha: le.downed ? 0.55 : 1
          });
        } catch {
        } finally {
          o.restore();
        }
      }
    if (S.length > 0)
      for (const le of S)
        try {
          le.kind === "weapon" ? W(o, Ye, xe, le) : Y(o, Ye, xe, Ie, Ge, le);
        } catch {
        }
    o.restore(), $e && d.drawHd2dImpactVignette(
      o,
      Ne,
      Ve,
      Ye + $e.focusVx * 2,
      xe + $e.focusVy * 2,
      $e,
      s
    ), o.save(), o.translate(Se, de);
    const Kt = p.round.initiativeLabel ? ` · ${p.round.initiativeLabel}` : "", ze = b ? `${p.round.roundTag} // ${k.allies.length}V${k.foes.length}${Kt}` : `${p.round.roundTag} // ${k.allies.length}V${k.foes.length} · ${p.worldDomainLabel}${Kt}`, ut = Math.max(84, Math.floor(Ne * (b ? 0.56 : 0.62))), pt = Math.max(54, Math.floor(Ne * (b ? 0.36 : 0.34)));
    l.drawCornerBadge(o, ze, s, J, ut), l.drawComicText(
      o,
      `${p.biomeLabel}·${p.indoor ? "室内" : p.atmoLabel}·${p.weatherLabel}`,
      Ne - 6,
      10,
      s.K2,
      s.K0,
      "right",
      `${b ? "700 8px" : "700 8.5px"} "JetBrains Mono","PingFang SC",monospace`,
      2,
      pt
    );
    const mt = (c == null ? void 0 : c.tickerStyle) ?? "tactical";
    q && P.artifact && K(
      o,
      P,
      H,
      Ye + te.x * 2,
      xe + te.y * 2,
      Ne,
      s,
      mt === "tactical" ? b ? 38 : 42 : 18,
      Ve
    );
    const bt = (P.isDotTick ? P.defName ?? "" : P.atkName ?? "").slice(0, 6), ve = String(P.move || "").slice(0, b ? 10 : 12);
    let Ee = "";
    P.killed ? Ee = P.zeroHpBehavior === "downed" ? "DOWN" : "KO" : P.isAssist ? Ee = "ASSIST" : P.isControl ? Ee = "CC" : P.defenseEvent === "warp_apply" ? Ee = "WARP" : P.spawnedHazard ? Ee = "FIELD" : P.outcome === "crit" ? Ee = "CRIT" : P.outcome === "miss" ? Ee = P.missKind === "deflect" ? "GUARD" : P.missKind === "resist" ? "RESIST" : "MISS" : P.trueDmg ? Ee = "TRUE" : P.isAoe && (Ee = "AOE");
    const Te = ((Mt = P.roll) == null ? void 0 : Mt.advantageDelta) ?? 0;
    if (Te > 0 ? Ee = Ee ? `ADV·${Ee}` : "ADV+" : Te < 0 && (Ee = Ee ? `DIS·${Ee}` : "DIS-"), mt === "tactical")
      h(
        o,
        Ne,
        P,
        x,
        X,
        H,
        q,
        s,
        J,
        bt,
        ve,
        Ee
      );
    else if (mt === "float" && q && H >= 0.06 && H <= 0.78) {
      const le = Math.min(84, Ne - 12), be = l.clamp(
        Math.round(Ye + te.x * 2 - le * 0.5),
        6,
        Math.max(6, Ne - le - 6)
      ), Oe = Math.max(24, xe + te.y * 2 - 96);
      o.fillStyle = s.K0, o.fillRect(be, Oe - 8, le, 15), o.strokeStyle = J.mid, o.lineWidth = 1, o.strokeRect(be + 0.5, Oe - 7.5, le - 1, 14), l.drawComicText(
        o,
        ve,
        be + le * 0.5,
        Oe,
        J.hi,
        s.K0,
        "center",
        '900 8.5px "JetBrains Mono","PingFang SC",monospace',
        1.5,
        le - 6
      );
    } else {
      const le = Math.max(2, Math.round((Ne - 28) * H));
      o.fillStyle = s.K1, o.fillRect(0, Ve - 2, Ne - 26, 2), o.fillStyle = J.mid, o.fillRect(0, Ve - 2, le, 2);
    }
    return o.restore(), {
      adapterLabel: p.adapterLabel,
      worldDomainLabel: p.worldDomainLabel,
      beatIdx: x,
      beatNum: x + 1,
      beatTotal: X,
      inActive: q,
      postImpact: ee,
      snap: oe,
      activeHazards: ce,
      move: P.move,
      weaponLabel: C.weaponVariantLabel || P.weaponVariantLabel || P.weaponLabel || "",
      toneKey: P.toneKey,
      actionTopology: P.actionTopology,
      statusTag: P.spawnedHazard ? P.spawnedHazard.label : P.isControl ? P.controlLabel ?? "控场" : P.isAssist ? "友方支援" : ne.label,
      recipeLabels: C.labels,
      routeTier: P.routeTier || ""
    };
  }
  return {
    drawArtifactCutIn: K,
    drawUpperPopoutSkillSlot: h,
    getUnitHalfWidth: i,
    computePositions: e,
    renderFrame: f
  };
}
function Jn(a) {
  const { kernel: l, parser: d, createNonRepeatingDeck: M } = a;
  function A(F) {
    const U = F.seed;
    let Q = U % 5;
    F.archetype === "mech" ? Q = 4 : F.archetype === "armored" || F.archetype === "boss" ? Q = 1 : F.archetype === "spirit" && (Q = 2);
    const B = Q === 4 ? 4 : (U >>> 6) % 5, z = F.sizeClass === "colossal" || F.qualityTier >= 3 ? 2 : F.shield > 0 || F.vehicle > 0 || F.qualityTier >= 2 ? 1 : 0, t = {
      shoulder: (U >>> 11) % 8,
      head: (U >>> 14) % 12,
      glint: (U >>> 18) % 7,
      prop: (U >>> 21) % 8
    }, Z = ["CYAN", "GOLD", "GREEN"], j = F.archetype === "slime" ? "GREEN" : F.archetype === "spirit" ? "VIOLET" : F.archetype === "mech" ? "CYAN" : F.side === "foe" ? (U & 3) === 0 ? "GOLD" : "RED" : Z[(U >>> 24) % 3] ?? "CYAN";
    return { ...F, toneKey: j, frame: { chamfer: Q, hatch: B, crown: z }, portrait: t };
  }
  function O(F, U, Q, B) {
    const z = {
      ...Q ?? {},
      loc: (B == null ? void 0 : B.loc) || (Q == null ? void 0 : Q.loc) || "",
      weather: (Q == null ? void 0 : Q.weather) || (B == null ? void 0 : B.weather) || void 0
    }, t = d.normalizeCombatScene({
      parsed: U,
      scene: z,
      statData: (B == null ? void 0 : B.statData) ?? (B == null ? void 0 : B.rawStat) ?? (Q == null ? void 0 : Q.statData),
      prevStat: (B == null ? void 0 : B.prevStat) ?? (B == null ? void 0 : B.prevStatData) ?? (Q == null ? void 0 : Q.prevStat) ?? null,
      heroWeapon: (B == null ? void 0 : B.heroWeapon) ?? "",
      rawFightText: Q == null ? void 0 : Q.rawFightText,
      floorId: typeof (B == null ? void 0 : B.floorId) == "number" ? B.floorId : -1
    }), Z = t.context, j = t.control, $ = di[j.seed % di.length] ?? "ruins", K = Ui(Z.propStyle) ? Z.propStyle : Ui(Z.biome) ? Z.biome : $;
    let h = Z.weather && Yi[Z.weather] ? Z.weather : Vi[K].weather;
    Z.indoor && (h === "rain" || h === "snow") && (h = "dust");
    const i = Xi[(j.seed >>> 4) % Xi.length] ?? "night", e = zn(Z.atmo) ? Z.atmo : i, f = M(
      Z.activeWorldPacks,
      (j.seed ^ Math.imul(j.recipeSalt ?? 0, 2654435761)) >>> 0,
      (Q == null ? void 0 : Q.deckHistory) instanceof Set ? Q.deckHistory : null
    ), o = t.timeline.events.map((I) => ({
      ...I,
      recipe: f.draw(I, j.chaosMix, j.recipeLock)
    })), n = f.getSummary();
    return {
      context: {
        ...Z,
        biome: K,
        biomeLabel: Vi[K].label,
        weather: h,
        weatherLabel: Yi[h] ?? "浮尘",
        atmo: e,
        atmoLabel: Vn[e]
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
        ...j,
        deckSummary: n,
        perfTier: l.prefs.perfTier,
        paletteId: l.prefs.paletteId,
        enableInvertFlash: j.enableInvertFlash ?? !1,
        enableFrameBreak: j.enableFrameBreak ?? !0
      }
    };
  }
  function W(F) {
    return F.timeline.events.length * F.timeline.beatMs + 340;
  }
  function Y(F, U) {
    var Z, j, $;
    const Q = F.timeline.events, B = F.timeline.beatMs;
    let z = Q.findIndex(
      (K) => K.intensityTier >= 2 || K.killed || K.shieldBroken || K.isAssist
    );
    z < 0 && (z = 0);
    const t = (($ = (j = (Z = Q[z]) == null ? void 0 : Z.recipe) == null ? void 0 : j.cadence) == null ? void 0 : $.hitCut) ?? 0.4;
    return Math.min(z * B + Math.round(B * Math.min(0.85, t + 0.12)), U - 40);
  }
  function G(F, U = !1) {
    const Q = [], B = F.timeline.events, z = F.timeline.beatMs, t = {
      source: U ? "studio" : "stage",
      kind: F.context.kind || "combat",
      floorId: F.context.floorId ?? -1
    }, Z = (j) => {
      var $;
      return j.killed ? 145 : j.outcome === "crit" || j.shieldBroken || j.vehicleBroken ? 110 : j.trueDmg || j.isAoe || j.intensity && j.intensity.tier >= 2 || (($ = j.artifact) == null ? void 0 : $.weaponWeight) === "heavy" ? 80 : j.intensity && j.intensity.tier >= 1 || j.isActiveSkill ? 45 : 18;
    };
    return B.forEach((j, $) => {
      if (j.isSelf || j.isAssist || j.isDotTick) return;
      const K = j.recipe.cadence.hitCut;
      if (j.isMultiHit && j.outcome !== "miss" && j.outcome !== "fumble" && !j.fullAbsorb) {
        const i = [K - 0.1, K + 0.06, K + 0.22].map((f) => l.clamp(f, 0.16, 0.78)), e = j.killed ? 145 : j.outcome === "crit" || j.shieldBroken || j.vehicleBroken ? 110 : 90;
        i.forEach((f, o) => {
          const n = o === i.length - 1;
          Q.push({
            ...t,
            id: `mh_${$}_${o}`,
            atMs: $ * z + Math.round(z * f),
            stopMs: n ? e : 20,
            invMs: 0,
            invKind: "none",
            evType: n && j.outcome === "crit" ? "crit" : "strike",
            beat: j
          });
        });
        return;
      }
      const h = $ * z + Math.round(z * K);
      if (j.outcome === "miss") {
        Q.push({
          ...t,
          id: `def_${$}`,
          atMs: h,
          stopMs: j.missKind === "deflect" ? 20 : 0,
          invMs: 0,
          invKind: "none",
          evType: "miss",
          beat: j
        });
        return;
      }
      if (j.outcome === "fumble") {
        Q.push({
          ...t,
          id: `fmb_${$}`,
          atMs: h,
          stopMs: 55,
          invMs: 0,
          invKind: "none",
          evType: "fumble",
          beat: j
        });
        return;
      }
      if (j.fullAbsorb) {
        Q.push({
          ...t,
          id: `abs_${$}`,
          atMs: h,
          stopMs: 25,
          invMs: 0,
          invKind: "none",
          evType: "strike",
          beat: j
        });
        return;
      }
      Q.push({
        ...t,
        id: `hit_${$}`,
        atMs: h,
        stopMs: Z(j),
        invMs: 0,
        invKind: "none",
        evType: j.outcome === "crit" ? "crit" : "strike",
        beat: j
      });
    }), Q;
  }
  return {
    enrichVisualGenes: A,
    normalizeData: O,
    getDurationMs: W,
    getPreviewMs: Y,
    getTriggers: G
  };
}
function Qn(a) {
  const { kernel: l, worldAdapters: d, spriteBank: M } = a;
  let A = null, O = null, W = null, Y = 0, G = 0;
  function F(i, e, f, o, n, I, D = {}) {
    if (!e || !i) return !1;
    A || (A = Mi());
    const m = typeof D.progress == "number" ? Fl(e, D.progress) : e, T = D.renderP ?? 2, c = A.renderToBuffer(m, {
      pixelScale: T,
      progress: D.progress,
      timeSec: D.tSec,
      outlineMode: D.outlineMode !== void 0 ? D.outlineMode : m.outlineMode,
      outlineRatio: m.outlineRatio || 0.2
    });
    if (!(c != null && c.width) || !c.height || (O || (O = l.createOffscreen(c.width, c.height)), !O)) return !1;
    (O.width !== c.width || O.height !== c.height) && (O.width = c.width, O.height = c.height);
    const s = O.getContext("2d");
    if (!s) return !1;
    (!W || Y !== c.width || G !== c.height) && (W = s.createImageData(c.width, c.height), Y = c.width, G = c.height), W.data.set(c.data), s.putImageData(W, 0, 0);
    const g = Math.min(n / (m.stageW || 24), I / (m.stageH || 24)), r = Math.max(4, Math.round(c.width / T * g)), u = Math.max(4, Math.round(c.height / T * g));
    return i.save(), i.imageSmoothingEnabled = !1, i.translate(Math.round(f), Math.round(o)), D.flipX && i.scale(-1, 1), D.angleDeg && i.rotate(D.angleDeg * Math.PI / 180), typeof D.alpha == "number" && (i.globalAlpha = l.clamp(D.alpha, 0, 1)), i.drawImage(
      O,
      0,
      0,
      c.width,
      c.height,
      Math.round(-r * (D.pivotX ?? 0.5)),
      Math.round(-u * (D.pivotY ?? 0.5)),
      r,
      u
    ), i.restore(), !0;
  }
  function U(i, e, f, o) {
    const n = o.customWeaponVariant;
    if (!(n != null && n.rig)) return;
    const I = l.clamp(o.actP, 0, 1), D = o.dir || 1, m = o.fxCoord, T = n.motionPreset || "melee_sweep";
    let c = m.targetX, s = m.targetY - 20, g = 0;
    const r = D < 0;
    if (T === "melee_sweep") {
      const w = l.easeOutExpo(l.clamp(I / 0.65, 0, 1));
      c = m.targetX - D * 8, s = m.targetY - 20, g = l.lerp(-78, 52, w);
    } else if (T === "thrust") {
      const w = I < 0.45 ? l.easeOutExpo(I / 0.45) : 1 - l.easeInQuad((I - 0.45) / 0.55);
      c = l.lerp(m.fromX + D * 10, m.targetX, w), s = l.lerp(m.fromY - 19, m.targetY - 20, w), g = 0;
    } else if (T === "projectile") {
      const w = l.easeOutQuad(l.clamp(I / 0.72, 0, 1));
      c = l.lerp(m.fromX + D * 12, m.targetX, w), s = l.lerp(m.fromY - 20, m.targetY - 20, w) - Math.sin(w * Math.PI) * 8, g = 0;
    } else if (T === "beam_cast")
      c = m.fromX + D * 13, s = m.fromY - 22, g = -18 + Math.sin(I * Math.PI) * 14;
    else if (T === "shield_guard")
      c = m.targetX + D * 14, s = m.targetY - 20, g = 0;
    else if (T === "sky_drop") {
      const w = l.easeInQuad(l.clamp(I / 0.5, 0, 1));
      c = m.targetX, s = l.lerp(2, m.targetY - 10, w), g = 90;
    }
    const u = I > 0.78 ? 1 - (I - 0.78) / 0.22 : 1;
    F(
      i,
      n.rig,
      e + c * 2,
      f + s * 2,
      Math.round(44 * (o.sc || 1)),
      Math.round(44 * (o.sc || 1)),
      {
        progress: I,
        flipX: r,
        angleDeg: g,
        alpha: u,
        pivotX: 0.25,
        pivotY: 0.75
      }
    );
  }
  function Q(i, e, f, o, n, I) {
    const D = I.vfx;
    if (!(D != null && D.rig)) return;
    const m = l.clamp(I.actP, 0, 1), T = I.fxCoord, c = T.targetX >= T.fromX ? 1 : -1;
    let s = e + T.targetX * 2, g = f + (T.targetY - 20) * 2, r = Math.round(52 * (I.sc || 1)), u = Math.round(52 * (I.sc || 1));
    if (D.anchor === "attacker")
      s = e + T.fromX * 2, g = f + (T.fromY - 20) * 2;
    else if (D.anchor === "projectile") {
      const w = l.easeOutQuad(m);
      s = e + l.lerp(T.fromX + c * 10, T.targetX, w) * 2, g = f + l.lerp(T.fromY - 20, T.targetY - 20, w) * 2;
    } else D.anchor === "fullscreen" && (s = e + o * 0.5, g = f + n * 0.5, r = o, u = n);
    F(i, D.rig, s, g, r, u, {
      progress: m,
      flipX: c < 0 && D.anchor === "projectile"
    });
  }
  function B(i) {
    if (i) return String(i).trim();
    const e = d.getEnabledPackIds();
    if (e.length > 0) {
      const f = e.find((n) => n && n !== "realistic" && n !== "fantasy");
      if (f) return f.trim();
      const o = e[0];
      if (o) return o.trim();
    }
    return "";
  }
  function z(i, e) {
    if (!M) return null;
    const f = String(i || "").trim();
    if (!f) return null;
    const o = B(e);
    if (typeof M.resolve == "function")
      return M.resolve(f, { scopeId: o });
    const n = ei(f);
    if (typeof M.get == "function") {
      const I = (o ? M.get(`${o}::${f}`) ?? (n ? M.get(`${o}::${n}`) : null) : null) ?? M.get(f) ?? (n ? M.get(n) : null) ?? null;
      if (I && (typeof I.drawSprite == "function" || I.rig))
        return I;
    }
    if (typeof M.getSpriteToken == "function") {
      const I = (o ? M.getSpriteToken(`${o}::${f}`) ?? (n ? M.getSpriteToken(`${o}::${n}`) : null) : null) ?? M.getSpriteToken(f) ?? (n ? M.getSpriteToken(n) : null) ?? null;
      if (I != null && I.rig)
        return I;
    }
    return null;
  }
  function t(i, e, f) {
    const o = e.STAND_MATS, n = i.side === "foe", I = i.sizeClass === "colossal" || i.archetype === "boss" || (i.qualityTier || 0) >= 3;
    return n ? I ? o.boss_crimson : o.foe_obsidian : !!(i.isHero || i.isMain || i.slotIdx === 0 || i.role === "hero" || f && f.unitIdx === 0) ? o.hero_walnut : o.ally_ivory;
  }
  function Z(i, e, f, o, n) {
    const I = Math.min(7, Math.abs(n || 0) * 0.55), D = Math.max(8, Math.round(o + 3 - I)), m = n < -4 ? 2 : 3, T = n < -4 ? 0.62 : 1, c = Math.round(e), s = Math.round(f) + 1;
    i.save();
    const g = [
      [D, m, `rgba(20,14,34,${(0.28 * T).toFixed(2)})`],
      [
        Math.max(5, Math.round(D * 0.72)),
        Math.max(1, m - 1),
        `rgba(18,12,30,${(0.46 * T).toFixed(2)})`
      ]
    ];
    for (const [r, u, w] of g) {
      i.fillStyle = w;
      for (let E = -u; E <= u; E++) {
        const b = E / Math.max(1, u + 0.35), N = Math.round(r * Math.sqrt(Math.max(0, 1 - b * b)));
        N > 0 && i.fillRect(c - N, s + E, N * 2, 1);
      }
    }
    i.restore();
  }
  function j(i, e, f, o, n, I, D, m, T) {
    const c = !!T.compact, s = !e.isSwarm && e.sizeClass === "colossal", g = !e.isSwarm && e.sizeClass === "compact", r = c ? s ? 30 : g ? 24 : 26 : s ? 36 : g ? 26 : 30, u = c ? s ? 40 : g ? 34 : 36 : s ? 46 : g ? 34 : 40, w = c ? s ? 4 : 3 : s ? 5 : 4, E = c ? 2 : s ? 4 : 3, b = !!T.hitFlash, N = !!T.isActive, p = !!T.isDowned || n <= 0 && e.zeroHpBehavior === "downed";
    let k = typeof T.ditherLv == "number" ? T.ditherLv : 16;
    if (n <= 0 && k >= 16 && (k = p ? 9 : 13), k <= 0) return;
    const R = e.altitude === "airborne" && n > 0 && !p ? -9 + Math.round(Math.sin((T.tSec ?? 0) * 4.5 + (e.seed & 7)) * 2) : 0, y = Math.round((T.liftY ?? 0) + R), L = Math.round(T.breath ?? 0), S = l.getTone(m, e.toneKey), _ = l.clamp(n / Math.max(1, e.maxHp), 0, 1), X = e.frame, V = e.side === "foe", q = t(e, m, T), x = q.outline || m.OUTLINE.ink || m.K0, P = T.flashHex || m.K3;
    k >= 8 && Z(i, f + (V ? 1 : -1), o, (r + E) * 0.5, y);
    const H = Math.round(f - r / 2), J = Math.round(o - u - w + y + (p ? 3 : 0)), C = 22, ie = 22, v = Math.round(f - C / 2), ee = J + (c ? s ? 3 : 2 : s ? 5 : 3);
    if (k < 16) {
      if (p) {
        const _e = c ? V ? 2 : -2 : V ? 4 : -4, te = Math.round(o), se = J + Math.round(u * 0.54), re = Math.max(8, te - se);
        i.fillStyle = x, i.fillRect(H - 1, se, r + 2, re + 1), i.fillStyle = q.shade, i.fillRect(H, se + 1, r, re - 1), i.fillStyle = q.body, i.fillRect(H + 1, se + 2, r - 2, Math.max(2, re - 4)), i.fillStyle = q.bevel, i.fillRect(H + 1, se + 1, r - 2, 1);
        const ae = H + _e, Se = J + 6, de = Math.max(10, se - 3 - Se);
        i.fillStyle = x, i.fillRect(ae - 1, Se - 1, r + 2, de + 2), i.fillStyle = q.body, i.fillRect(ae, Se, r, de), i.fillStyle = q.shade, i.fillRect(ae + 1, Se + 2, r - 2, Math.max(2, de - 3)), i.fillStyle = x, i.fillRect(ae, Se, 4, 3), i.fillRect(ae + r - 3, Se, 3, 2), i.fillStyle = q.trim, i.fillRect(ae + 4, Se, r - 7, 1), i.fillStyle = q.slot, i.fillRect(v + _e, ee + 4, C, Math.max(6, Math.min(ie, de - 4)));
        const ge = z(e.name, T.scopeId);
        ge && Array.isArray(T.bankOverlays) ? T.bankOverlays.push({
          entry: ge,
          slotX: v + 1 + _e,
          slotY: ee + 5,
          isFoe: V,
          hitFlash: !1,
          downed: !0,
          breath: 0,
          strikeKick: 0,
          tone: S
        }) : l.drawPortrait20(
          i,
          e.portrait,
          v + 1 + _e,
          ee + 5,
          V,
          m,
          S,
          { ditherLv: 7, hitFlash: !1, glintPulse: !1, isFoe: V },
          e.archetype
        ), l.drawJaggedLine(
          i,
          ae - 1,
          se - 2,
          ae + r,
          se - 5,
          5,
          2,
          e.seed ^ 57005,
          x,
          3
        ), l.drawJaggedLine(
          i,
          ae,
          se - 3,
          ae + r - 1,
          se - 6,
          5,
          2,
          e.seed ^ 57005,
          m.RED.mid,
          1
        );
        const we = [
          [-12, -2],
          [11, -1],
          [-5, 0],
          [8, -2]
        ];
        for (const [Pe, $e] of we)
          i.fillStyle = x, i.fillRect(Math.round(f) + Pe - 1, te + $e - 1, 4, 3), i.fillStyle = q.bevel, i.fillRect(Math.round(f) + Pe, te + $e, 2, 1);
        const De = 24, Ae = Math.round(f - De / 2), Le = te - 9;
        i.fillStyle = x, i.fillRect(Ae - 1, Le - 1, De + 2, 9), i.fillStyle = m.RED.dark, i.fillRect(Ae, Le, De, 7), i.fillStyle = m.RED.mid, i.fillRect(Ae, Le, De, 1), i.fillRect(Ae, Le + 6, De, 1), l.drawPixelText(i, "DOWN", f, Le + 3.5, m.K3, m.RED.hi, x, 1, "center");
        return;
      }
      const he = k / 16, Me = Math.max(2, Math.round((u + w) * he)), ue = J + u + w - Me;
      l.fillBayer(i, H, ue, r, Me, k, q.body), l.fillBayer(
        i,
        H + 1,
        ue,
        r - 2,
        Math.min(3, Me),
        Math.min(14, k + 3),
        q.trimHi
      );
      const ye = l.makeRng((e.seed ^ 20250) >>> 0);
      for (let _e = 0; _e < 8; _e++) {
        const te = (1 - he) * (10 + ye() * 14), se = Math.round(H + 2 + ye() * (r - 4) + (ye() - 0.5) * (1 - he) * 14), re = Math.round(ue - te + (_e % 2 === 0 ? 4 : -2));
        i.fillStyle = x, i.fillRect(se - 1, re - 1, 3, 3), i.fillStyle = _e % 3 === 0 ? S.hi : q.bevel, i.fillRect(se, re, _e % 2 === 0 ? 2 : 1, 1);
      }
      return;
    }
    if (e.isSwarm && n > 0) {
      const he = Math.max(1, Math.ceil(_ * Math.max(3, e.countMax))), Me = he >= 4 ? 3 : he === 3 ? 2 : he === 2 ? 1 : 0, ue = V ? 1 : -1, ye = e.stackStyle === "ordered", _e = e.swarmState === "collapsed" || _ <= 0.35, te = c ? _e ? 3 : 2 : _e ? 5 : ye ? 3 : 4, se = ye ? 2 : 1, re = T.casualtyAnimP ?? 0;
      if (re > 0 && re < 1 && (T.casualtyCount ?? 0) > 0) {
        const ae = Math.round(H + ue * ((Me + 1) * te + 3 + re * 10)), Se = Math.round(J - 2 + re * re * 14), de = Math.max(1, Math.round((1 - re) * 14));
        l.fillBayer(i, ae, Se, r - 2, u - 2, de, q.body), l.fillBayer(i, ae + 1, Se + 1, r - 4, 2, de, S.mid);
      }
      if (!b) {
        for (let ae = Me; ae >= 1; ae--) {
          const Se = ye ? 0 : (e.seed + ae * 17) % 3 - 1, de = ye ? 0 : ae % 2 === 0 ? 2 : -1, ge = H + ue * (ae * te + 1) + Se, we = J - ae * se + de + (_e && ae >= 2 ? 2 : 0);
          i.fillStyle = x, i.fillRect(ge - 1, we - 1, r + 2, u + 2), i.fillStyle = q.shade, i.fillRect(ge, we, r, u), i.fillStyle = q.body, i.fillRect(ge + 1, we + 1, r - 2, Math.max(2, u - 3)), i.fillStyle = ye ? V ? S.mid : q.trimHi : q.bevel, i.fillRect(ge, we, r, 1), i.fillRect(V ? ge + r - 1 : ge, we, 1, u);
        }
        if (ye && !_e) {
          const ae = V ? H + r + 1 : H - 4, Se = J - 8;
          i.fillStyle = x, i.fillRect(ae, Se, 2, 10), i.fillStyle = q.trimHi, i.fillRect(ae, Se + 1, 1, 8), i.fillStyle = S.mid, i.fillRect(V ? ae - 5 : ae + 2, Se + 1, 5, 4), i.fillStyle = S.hi, i.fillRect(V ? ae - 4 : ae + 2, Se + 1, 4, 1);
        }
      }
    }
    const oe = V ? H + r : H - E;
    i.fillStyle = x, i.fillRect(Math.min(H, oe) - 1, J - 1, r + E + 2, u + w + 2), b || (i.fillStyle = q.shade, i.fillRect(oe, J + 1, E, u + w - 1), i.fillStyle = q.body, i.fillRect(oe + (V ? 0 : 1), J + 2, Math.max(1, E - 1), u - 2), i.fillStyle = q.bevel, i.fillRect(oe, J + 1, E, 1));
    const ce = J + u;
    if (i.fillStyle = b ? P : q.shade, i.fillRect(H, ce, r, w), !b && (i.fillStyle = q.bevel, i.fillRect(H, ce, r, 1), w >= 3)) {
      i.fillStyle = q.body, i.fillRect(H + 1, ce + 1, r - 2, w - 2);
      for (let he = 2; he < r - 2; he += 4)
        i.fillStyle = q.trim, i.fillRect(H + he, ce + 1, 2, 1);
    }
    const ne = b ? P : N ? S.hi : q.trimHi, fe = b ? P : N ? S.mid : q.trim;
    if (i.fillStyle = b ? P : q.body, i.fillRect(H, J, r, u), !b) {
      if (i.fillStyle = q.bevel, i.fillRect(H + 1, J + 1, r - 2, 2), i.fillStyle = q.shade, i.fillRect(H + 1, J + u - 4, r - 2, 3), i.fillStyle = q.shade, i.fillRect(V ? H + 1 : H + r - 2, J + 2, 1, u - 4), X.chamfer === 1)
        i.fillStyle = x, i.fillRect(H, J, 2, 2), i.fillRect(H + r - 2, J, 2, 2), i.fillStyle = ne, i.fillRect(H + 2, J, r - 4, 1), i.fillRect(H, J + 2, 1, u - 2), i.fillStyle = fe, i.fillRect(H + 2, J + 1, r - 4, 1), i.fillRect(H + r - 1, J + 2, 1, u - 2), i.fillRect(H, J + u - 1, r, 1);
      else if (X.chamfer === 2)
        i.fillStyle = x, i.fillRect(H + 5, J - 2, r - 10, 2), i.fillStyle = ne, i.fillRect(H + 6, J - 1, r - 12, 1), i.fillStyle = ne, i.fillRect(H, J, r, 1), i.fillRect(H, J, 1, u), i.fillStyle = fe, i.fillRect(H + 1, J + 1, r - 2, 1), i.fillRect(H + r - 1, J, 1, u), i.fillRect(H, J + u - 1, r, 1);
      else if (X.chamfer === 3)
        i.fillStyle = ne, i.fillRect(H, J, r, 1), i.fillRect(H, J, 1, u - 3), i.fillStyle = fe, i.fillRect(H + r - 1, J, 1, u - 3), i.fillRect(H + 2, J + u - 1, r - 4, 1), i.fillStyle = x, i.fillRect(H, J + u - 2, 2, 2), i.fillRect(H + r - 2, J + u - 2, 2, 2);
      else if (X.chamfer === 4) {
        i.fillStyle = ne, i.fillRect(H + 3, J, r - 6, 1), i.fillRect(H, J + 3, 1, u - 6), i.fillStyle = fe, i.fillRect(H + r - 1, J + 3, 1, u - 6), i.fillRect(H + 3, J + u - 1, r - 6, 1);
        for (let he = J + 7; he < J + 22; he += 4)
          i.fillStyle = x, i.fillRect(H + 1, he, 2, 1), i.fillRect(H + r - 3, he, 2, 1);
      } else
        i.fillStyle = ne, i.fillRect(H, J, r, 1), i.fillRect(H, J, 1, u), i.fillStyle = fe, i.fillRect(H + 1, J + 1, r - 2, 1), i.fillRect(H + r - 1, J, 1, u), i.fillRect(H, J + u - 1, r, 1);
      i.fillStyle = x, i.fillRect(H + 1, J + 1, 2, 2), i.fillRect(H + r - 3, J + 1, 2, 2), i.fillStyle = ne, i.fillRect(H + 1, J + 1, 1, 1), i.fillRect(H + r - 3, J + 1, 1, 1), X.crown === 2 && (i.fillStyle = x, i.fillRect(H + 7, J - 4, r - 14, 4), i.fillStyle = q.trim, i.fillRect(H + 8, J - 2, r - 16, 2), i.fillStyle = S.hi, i.fillRect(Math.round(f) - 1, J - 4, 2, 3), i.fillStyle = m.K3, i.fillRect(Math.round(f) - 1, J - 4, 1, 1));
    }
    b || (i.fillStyle = x, i.fillRect(v, ee, C, ie), i.fillStyle = q.slot, i.fillRect(v + 1, ee + 1, C - 2, ie - 2), i.fillStyle = x, i.fillRect(v + 1, ee + 1, C - 2, 1), i.fillStyle = q.bevel, i.fillRect(v + 1, ee + ie - 1, C - 1, 1));
    const Re = z(e.name, T.scopeId);
    if (Re && Array.isArray(T.bankOverlays) ? T.bankOverlays.push({
      entry: Re,
      slotX: v + 1,
      slotY: ee + 1 + (e.archetype === "slime" ? 0 : L),
      isFoe: V,
      hitFlash: b,
      downed: !1,
      breath: L,
      isActive: N,
      strikeKick: T.strikeKick ?? 0,
      tone: S
    }) : l.drawPortrait20(
      i,
      e.portrait,
      v + 1,
      ee + 1 + (e.archetype === "slime" ? 0 : L),
      V,
      m,
      S,
      { ditherLv: 16, hitFlash: b, glintPulse: T.glintPulse, breath: L !== 0, isFoe: V },
      e.archetype
    ), !b && typeof T.healSweepP == "number" && T.healSweepP >= 0 && T.healSweepP <= 1) {
      const he = T.healTone ?? m.GREEN, Me = Math.round(l.lerp(ee + ie - 4, ee + 1, l.easeOutCubic(T.healSweepP)));
      i.fillStyle = x, i.fillRect(v + 1, Me + 4, C - 2, 1), i.fillStyle = he.mid, i.fillRect(v + 1, Me + 2, C - 2, 2), i.fillStyle = he.hi, i.fillRect(v + 1, Me + 1, C - 2, 1), i.fillStyle = m.K3, i.fillRect(v + 1, Me, C - 2, 1);
    }
    const Ke = ee + ie + 1;
    if (!b && Ke + 6 < J + u) {
      i.fillStyle = x, i.fillRect(H + 2, Ke, r - 4, 2), i.fillStyle = q.trim, i.fillRect(H + 3, Ke, r - 6, 1);
      const he = H + 3, Me = Ke + 3, ue = r - 6, ye = 4;
      i.fillStyle = x, i.fillRect(he, Me, ue, ye);
      const _e = s ? 7 : g ? 5 : 6, te = Math.ceil(_ * _e), se = V || _ <= 0.35 ? m.RED.hi : _ <= 0.65 ? m.GOLD.hi : m.GREEN.hi, re = V || _ <= 0.35 ? m.RED.mid : _ <= 0.65 ? m.GOLD.mid : m.GREEN.mid;
      for (let ae = 0; ae < _e; ae++) {
        const Se = he + 1 + ae * 4;
        Se + 3 <= he + ue && (i.fillStyle = ae < te ? se : q.shade, i.fillRect(Se, Me + 1, 3, 1), i.fillStyle = ae < te ? re : q.shade, i.fillRect(Se, Me + 2, 3, 2));
      }
      if (I > 0) {
        const ae = Math.min(_e, Math.ceil(I / 5));
        for (let Se = 0; Se < ae; Se++)
          i.fillStyle = m.CYAN.hi, i.fillRect(he + 1 + Se * 4, Me, 3, 1);
      }
      if (D > 0) {
        const ae = Math.min(_e, Math.ceil(D / 6));
        for (let Se = 0; Se < ae; Se++)
          i.fillStyle = m.GOLD.hi, i.fillRect(he + 1 + Se * 4, Me + 2, 3, 1);
      }
      if (n > 0 && _ <= 0.55 && (l.drawJaggedLine(i, H + 3, J + 4, H + 16, J + 19, 4, 2, e.seed ^ 785, x, 1), l.drawJaggedLine(
        i,
        H + 4,
        J + 4,
        H + 17,
        J + 19,
        4,
        2,
        e.seed ^ 785,
        q.trimHi,
        1
      )), n > 0) {
        const ae = Array.isArray(e.statuses) ? e.statuses : [], Se = ae.find((De) => De.kind === "dot"), de = ae.find((De) => De.kind === "cc"), ge = ae.find((De) => De.kind === "buff"), we = Math.floor((T.tSec ?? 0) * 5) % 2;
        if (Se) {
          const De = l.getTone(m, Se.toneKey || "RED");
          for (let Ae = 0; Ae < 2; Ae++) {
            const Le = ((T.tSec ?? 0) * 1.8 + Ae * 0.5 + (e.seed & 7) * 0.1) % 1, Pe = H + (Ae === 0 ? 4 : r - 6), $e = Math.round(J + u - 10 - Le * 18);
            i.fillStyle = x, i.fillRect(Pe - 1, $e - 1, 3, 3), i.fillStyle = Le < 0.45 ? De.hi : De.mid, i.fillRect(Pe, $e, 1, 1);
          }
        }
        if (de) {
          const De = l.getTone(m, de.toneKey || "GOLD"), Ae = Math.round(f), Le = J - 5 + we;
          i.fillStyle = x, i.fillRect(Ae - 4, Le - 1, 9, 3), i.fillRect(Ae - 1, Le - 3, 3, 7), i.fillStyle = De.hi, i.fillRect(Ae - 3, Le, 7, 1), i.fillRect(Ae, Le - 2, 1, 5), i.fillStyle = m.K3, i.fillRect(Ae, Le, 1, 1);
        } else if (e.hasDebuff) {
          const De = H + r - 6, Ae = J + 2 + we;
          i.fillStyle = x, i.fillRect(De - 1, Ae - 1, 7, 5), i.fillStyle = m.VIOLET.hi, i.fillRect(De, Ae, 5, 1), i.fillRect(De + 1, Ae + 1, 3, 1), i.fillRect(De + 2, Ae + 2, 1, 1);
        }
        if (ge && !e.baselineLow) {
          const De = H + 1, Ae = J + 2 - we;
          i.fillStyle = x, i.fillRect(De - 1, Ae - 1, 7, 5), i.fillStyle = m.GOLD.hi, i.fillRect(De + 2, Ae, 1, 1), i.fillRect(De + 1, Ae + 1, 3, 1), i.fillRect(De, Ae + 2, 5, 1);
        }
      }
      if (n > 0 && (e.baselineLow || _ <= 0.3)) {
        const ae = Math.floor((T.tSec ?? 0) * 6) % 2 === 0;
        i.fillStyle = x, i.fillRect(H - 1, J - 1, 6, 7), i.fillStyle = ae ? m.RED.hi : m.RED.dark, i.fillRect(H, J, 4, 5), i.fillStyle = m.K3, i.fillRect(H + 1, J + 1, 2, 2), i.fillRect(H + 1, J + 4, 2, 1);
      }
    }
  }
  function $(i, e, f, o, n, I, D) {
    const m = e.timeline.events;
    for (let T = Math.max(0, f - 1); T <= Math.min(m.length - 1, f); T++) {
      const c = m[T];
      if (!c || c.isSelf || c.isAssist || c.isDotTick || c.outcome === "miss" || c.outcome === "fumble" || c.fullAbsorb || !c.intensity.scar)
        continue;
      const s = c.recipe.cadence.hitCut;
      if (T === f && o < s) continue;
      const g = f - T + (T === f ? o - s : o);
      if (g > 1.7) continue;
      const r = Math.round(l.clamp(1 - g / 1.7, 0.15, 1) * 12), u = c.targetSide === "foe" ? I : n;
      for (const w of c.targetIdxs) {
        const E = u[w];
        E && l.fillBayer(i, E.x - 12, E.y - 2, 24, 4, r, D.K0);
      }
    }
  }
  function K(i, e, f, o, n, I, D = "back") {
    if (!(!e || e.length === 0))
      for (const m of e) {
        const T = m.targetSide === "ally" ? f : o, c = T[m.targetIdx] ?? T[0];
        if (!c) continue;
        const s = c.x, g = c.y, r = n * 4.5 + m.bornBeat * 2.1;
        if (m.kind === "smoke" && D === "front")
          for (let u = -1; u <= 1; u++)
            l.drawDitheredCloud(
              i,
              s + Math.round(u * 9 + Math.sin(r + u) * 2.5),
              g - 10 - Math.abs(u) * 3,
              9 + (u === 0 ? 3 : 0),
              0.72,
              I.K2,
              I.K1
            );
        else if (m.kind === "fire_zone" && D === "back") {
          l.fillBayer(i, s - 18, g - 2, 36, 4, 10, I.RED.dark);
          for (let u = -2; u <= 2; u++) {
            const w = s + u * 7, E = 4 + Math.floor((Math.sin(r * 2.2 + u * 1.9) + 1) * 3.5);
            i.fillStyle = I.RED.mid, i.fillRect(w - 1, g - E, 3, E), i.fillStyle = I.GOLD.hi, i.fillRect(w, g - E + 1, 1, Math.max(1, E - 2));
          }
        } else if (m.kind === "toxic_zone" && D === "back")
          l.fillBayer(i, s - 17, g - 2, 34, 4, 11, I.GREEN.dark);
        else if (m.kind === "trap" && D === "back") {
          const u = s + (m.targetSide === "foe" ? -10 : 10), w = g - 1;
          i.fillStyle = I.K0, i.fillRect(u - 6, w - 2, 12, 4), i.fillStyle = I.K2, i.fillRect(u - 5, w - 1, 10, 2), i.fillStyle = Math.floor(n * 5) % 2 === 0 ? I.RED.hi : I.RED.dark, i.fillRect(u - 1, w - 2, 2, 2);
        }
      }
  }
  return {
    drawCqRigAssetOnMain: F,
    drawCustomWeaponOverlay: U,
    drawCustomVfxOverlay: Q,
    getActiveSpriteScope: B,
    lookupSpriteBankEntry: z,
    resolveStandeeMat: t,
    drawStandeeContactShadow: Z,
    drawHeavyCarvedToken: j,
    drawGroundScars: $,
    drawFieldHazards: K,
    clearCqCache: () => {
      if (l.releaseCanvas(O), O = null, W = null, Y = 0, G = 0, A) {
        try {
          A.dispose();
        } catch {
        }
        A = null;
      }
    }
  };
}
function Zn(a) {
  const { kernel: l, vfxExt: d, worldAdapters: M } = a;
  function A(t, Z, j, $, K, h, i, e, f, o = {}) {
    if (K <= 0 || h <= 0) return;
    const n = Math.min(16, h), I = l.makeRng(i), D = o.dir ?? 1, m = o.speed ?? 74, T = o.gravity ?? 175;
    for (let c = 0; c < n; c++) {
      const s = 0.32 + I() * 0.22;
      if (K > s) continue;
      const g = K / s, r = o.cone ? (D > 0 ? 0 : Math.PI) + (I() - 0.5) * 1.1 : I() * Math.PI * 2, u = (0.32 + I() * 0.82) * m, w = K * (1 - 0.28 * g), E = Math.round(Z + (I() - 0.5) * 8 + (Math.cos(r) * u + (o.biasX ?? 0)) * w);
      let b = j + (I() - 0.5) * 10 + (Math.sin(r) * u + (o.biasY ?? -22)) * w + 0.5 * T * K * K;
      b > $ && (b = $ - (b - $) * 0.35);
      const N = Math.round(b), p = g < 0.62 && c % 2 === 0 ? 3 : 2, k = 2;
      t.fillStyle = e.K0, t.fillRect(E - 1, N - 1, p + 2, k + 2), t.fillStyle = c % 3 === 0 ? f.mid : e.K2, t.fillRect(E, N, p, k), t.fillStyle = c % 2 === 0 ? e.K3 : f.hi, t.fillRect(E, N, Math.max(1, p - 1), 1);
    }
  }
  function O(t, Z, j, $, K, h, i, e, f = 16) {
    if ($ <= 0 || $ >= 1) return;
    const o = l.easeInQuad($), n = Math.round(f * (1 - o));
    for (let I = 0; I < 2; I++) {
      const D = $ * Math.PI * 2.2 + I * Math.PI, m = Math.round(Z + Math.cos(D) * n), T = Math.round(j + Math.sin(D) * n * 0.72);
      t.fillStyle = i.K0, t.fillRect(m - 2, T - 2, 5, 5), t.fillStyle = e.hi, t.fillRect(m - 1, T - 1, 3, 3), t.fillStyle = i.K3, t.fillRect(m, T, 1, 1);
    }
  }
  function W(t, Z, j) {
    const $ = Z.ELEM_RAMPS, K = M.getCustomMaterial(t);
    if (K) {
      const i = l.getTone(Z, K.toneKey);
      return {
        core: Z.K3,
        hi: i.hi,
        mid: i.mid,
        dark: i.dark,
        outline: i.outline || Z.OUTLINE.ink || Z.K0
      };
    }
    if (t === "thermal_smoke" || t === "thermal_flame") return $.fire;
    if (t === "cryo_shard") return $.ice;
    if (t === "voltaic_arc") return $.lightning;
    if (t === "caustic_mist") return $.poison;
    if (t === "holy_light") return $.holy;
    if (t === "shadow_void") return $.void;
    if (t === "steel" || t === "kinetic_shock") return $.steel;
    const h = j ?? Z.GOLD;
    return {
      core: Z.K3,
      hi: h.hi,
      mid: h.mid,
      dark: h.dark,
      outline: h.outline || Z.OUTLINE.ink || Z.K0
    };
  }
  function Y(t, Z, j) {
    return W(t, Z, j);
  }
  function G(t, Z, j, $, K, h, i, e, f) {
    if ($ <= 0.03 || $ >= 1) return;
    const o = K.isSelf ? h.fromX : h.targetX, n = K.isSelf ? h.fromY : h.targetY, I = h.fromY - 22, D = n - 22;
    if (j === "converge") {
      const s = Math.round(l.lerp(22, 5, l.easeOutCubic($)) * f), g = $ * Math.PI * 0.85;
      for (let r = 0; r < 6; r++) {
        const u = g + r * (Math.PI / 3), w = Math.round(h.fromX + Math.cos(u) * s), E = Math.round(I + Math.sin(u) * s * 0.78);
        t.fillStyle = i.K0, t.fillRect(w - 2, E - 1, 5, 3), t.fillRect(w - 1, E - 2, 3, 5), t.fillStyle = r % 2 === 0 ? e.hi : e.mid, t.fillRect(w - 1, E - 1, 3, 3), t.fillStyle = i.K3, t.fillRect(w, E, 1, 1);
      }
      l.drawSolidDiamond(
        t,
        h.fromX,
        I,
        Math.max(1, Math.round(1 + $ * 3.2)),
        i,
        e.hi,
        e.mid,
        i.K3
      );
    } else if (j === "sky_rift") {
      const s = Math.round((9 + $ * 20) * f);
      l.fillBayer(t, o - s, 0, s * 2, 6, Math.round(4 + $ * 9), e.dark), l.drawJaggedLine(
        t,
        o - s,
        2,
        o + s,
        2,
        6,
        2,
        K.beatSeed + Math.floor($ * 16),
        e.hi,
        1
      );
      const g = Math.round(l.lerp(14, 6, l.easeOutCubic($)));
      t.fillStyle = i.K0, t.fillRect(o - g - 1, n - 3, g * 2 + 3, 3), t.fillStyle = $ > 0.65 ? i.K3 : e.hi, t.fillRect(o - g, n - 2, 4, 1), t.fillRect(o + g - 3, n - 2, 4, 1), t.fillStyle = e.mid, t.fillRect(o - 1, n - 3, 3, 3);
    } else if (j === "reticle_lock") {
      const s = Math.round(l.lerp(18, 8, l.easeOutCubic($))), g = $ > 0.72 ? i.K3 : e.hi;
      t.fillStyle = i.K0, t.fillRect(o - s - 1, D - s - 1, 6, 3), t.fillRect(o - s - 1, D - s - 1, 3, 6), t.fillRect(o + s - 4, D - s - 1, 6, 3), t.fillRect(o + s - 1, D - s - 1, 3, 6), t.fillRect(o - s - 1, D + s - 1, 6, 3), t.fillRect(o - s - 1, D + s - 4, 3, 6), t.fillRect(o + s - 4, D + s - 1, 6, 3), t.fillRect(o + s - 1, D + s - 4, 3, 6), t.fillStyle = g, t.fillRect(o - s, D - s, 4, 1), t.fillRect(o - s, D - s, 1, 4), t.fillRect(o + s - 3, D - s, 4, 1), t.fillRect(o + s, D - s, 1, 4), t.fillRect(o - s, D + s, 4, 1), t.fillRect(o - s, D + s - 3, 1, 4), t.fillRect(o + s - 3, D + s, 4, 1), t.fillRect(o + s, D + s - 3, 1, 4);
    } else if (j === "stance_brace") {
      const s = K.side === "ally" ? 1 : -1, g = Math.round(l.lerp(16, 11, l.easeOutCubic($)));
      t.fillStyle = i.K0, t.fillRect(h.fromX - g - 1, h.fromY - 3, g * 2 + 3, 4), t.fillStyle = e.dark, t.fillRect(h.fromX - g, h.fromY - 2, g * 2 + 1, 2), t.fillStyle = $ > 0.65 ? i.K3 : e.hi, t.fillRect(h.fromX - g + 2, h.fromY - 2, Math.max(2, g * 2 - 3), 1);
      const r = Math.round(h.fromX + s * 11), u = I - 1, w = l.easeOutCubic($), E = Math.max(2, Math.round(l.lerp(9, 2, w))), b = Math.max(3, Math.round(l.lerp(15, 3, w))), N = [
        [r, u - b],
        [r + E, u],
        [r, u + b],
        [r - E, u]
      ];
      for (let k = 0; k < 4; k++) {
        const R = N[k], y = N[(k + 1) % 4];
        !R || !y || l.drawCenteredPxLine(t, R[0], R[1], y[0], y[1], i.K0, 3);
      }
      const p = $ > 0.72 ? i.K3 : e.hi;
      for (let k = 0; k < 4; k++) {
        const R = N[k], y = N[(k + 1) % 4];
        !R || !y || l.drawPxLine(t, R[0], R[1], y[0], y[1], k < 2 ? p : e.mid, 1);
      }
      $ > 0.76 && l.drawPixelSpark(t, r, u, 3, i.K3, i.K0);
    } else if (j === "pulse_charge") {
      const s = K.side === "ally" ? 1 : -1, g = Math.round(h.fromX - s * 19), r = g < 6 || g > Z - 6 ? l.clamp(Math.round(h.fromX + s * 17), 6, Z - 6) : g, u = Math.round(h.fromY - 7), w = 24, E = u - w, b = Math.max(2, Math.round(w * l.easeOutCubic($))), N = $ > 0.78;
      t.fillStyle = i.K0, t.fillRect(r - 3, E - 2, 7, w + 4), t.fillRect(r - 1, E - 3, 3, w + 6), t.fillStyle = i.K1, t.fillRect(r - 2, E - 1, 5, w + 2), t.fillStyle = i.K0, t.fillRect(r - 1, E, 3, w), t.fillStyle = e.dark, t.fillRect(r - 1, u - b, 3, b), t.fillStyle = N ? e.hi : e.mid, t.fillRect(r - 1, u - b, 2, b), t.fillStyle = i.K3, t.fillRect(r - 1, u - b, 3, 2);
      for (const p of [0.33, 0.66]) {
        const k = Math.round(u - w * p);
        t.fillStyle = i.K0, t.fillRect(r - 2, k, 5, 1);
      }
      N && l.drawPixelSpark(t, r, E - 2, 3, i.K3, i.K0);
    } else if (j === "aura_ring") {
      const s = Math.round(h.fromX), g = Math.round(h.fromY - 1), r = Math.round(l.lerp(20, 16, l.easeOutCubic($))), u = 4, w = 28;
      for (let b = 0; b < w; b++) {
        const N = b / w * Math.PI * 2, p = Math.round(s + Math.cos(N) * r), k = Math.round(g + Math.sin(N) * u);
        t.fillStyle = i.K0, t.fillRect(p - 1, k - 1, 3, 3);
      }
      for (let b = 0; b < w; b++) {
        const N = b / w * Math.PI * 2, p = Math.round(s + Math.cos(N) * r), k = Math.round(g + Math.sin(N) * u), R = Math.sin(N) > 0;
        t.fillStyle = R ? $ > 0.65 ? i.K3 : e.hi : e.mid, t.fillRect(p, k, R ? 2 : 1, 1);
      }
      const E = $ * Math.PI * 0.75;
      for (let b = 0; b < 4; b++) {
        const N = E + b * (Math.PI * 0.5), p = Math.round(s + Math.cos(N) * r), k = Math.round(g + Math.sin(N) * u);
        t.fillStyle = i.K0, t.fillRect(p - 2, k - 1, 5, 3), t.fillStyle = b % 2 === 0 ? i.K3 : e.hi, t.fillRect(p - 1, k, 3, 1);
      }
    }
    const m = h.targetX >= h.fromX ? 1 : -1, T = K.recipe.trajectory, c = K.recipe.weaponVariant || K.weaponVariant || "";
    T === "arrow_shot" || T === "arrow_volley" ? l.drawWith1pxRim(
      t,
      i.K3,
      (s) => d.drawMaterializedBow(s, h.fromX, h.fromY - 20, m, $, 0, i, e, c)
    ) : T === "crossbow_bolt" ? l.drawWith1pxRim(
      t,
      i.K3,
      (s) => d.drawMaterializedCrossbow(s, h.fromX, h.fromY - 19, m, !0, 0, i, e, c)
    ) : T === "ballistic_scatter" ? l.drawWith1pxRim(
      t,
      i.K3,
      (s) => d.drawMaterializedFirearm(s, h.fromX, h.fromY - 18, m, 0, i, e, c)
    ) : (T === "arcane_bolt" || T === "multi_beam") && l.drawWith1pxRim(
      t,
      e.hi,
      (s) => d.drawMaterializedStaff(s, h.fromX, h.fromY - 18, m, $, i, e, c)
    );
  }
  function F(t, Z, j, $, K, h, i, e, f, o, n, I, D, m) {
    var N;
    const T = e.targetX >= e.fromX ? 1 : -1, c = i.recipe.modifier || "std", s = c === "low_sweep", g = c === "high_drop", r = e.fromY - (g ? 31 : s ? 9 : 18), u = e.targetY - (g ? 24 : s ? 10 : 20), w = Y($, f, o);
    if (j === "wrap_shield") {
      K >= 0 && d.drawWrapShield(
        t,
        i.recipe.shieldStyle,
        e.targetX,
        e.targetY,
        i.targetSide === "ally" ? 1 : -1,
        K,
        K,
        f,
        f.CYAN,
        { variantId: i.recipe.weaponVariant || i.weaponVariant || "" }
      );
      return;
    }
    if (j === "support_beam") {
      if (K >= 0) {
        const p = i.recipe.weaponVariant || i.weaponVariant || ($ === "holy_light" ? "holy_cross" : "heal_pack"), k = $ === "holy_light" || p.startsWith("holy_") ? f.GOLD : f.GREEN, R = Math.round(e.targetX), y = Math.round(e.targetY - 2), L = l.easeOutCubic(K), S = K > 0.78 ? 1 - (K - 0.78) / 0.22 : 1, _ = Math.round(l.lerp(11, 20, L)), X = 4;
        for (let V = 0; V < 24; V++) {
          const q = V / 24 * Math.PI * 2, x = Math.round(R + Math.cos(q) * _), P = Math.round(y + Math.sin(q) * X);
          t.fillStyle = f.K0, t.fillRect(x - 1, P - 1, 3, 3);
        }
        for (let V = 0; V < 24; V++) {
          const q = V / 24 * Math.PI * 2, x = Math.round(R + Math.cos(q) * _), P = Math.round(y + Math.sin(q) * X);
          t.fillStyle = Math.sin(q) > 0 ? K < 0.45 ? f.K3 : k.hi : k.mid, t.fillRect(x, P, 2, 1);
        }
        if (S > 0.15) {
          const V = Math.round(e.targetY - 17 - L * 14);
          if (p === "heal_potion")
            t.fillStyle = f.K0, t.fillRect(R - 4, V - 2, 9, 8), t.fillRect(R - 3, V - 3, 7, 10), t.fillRect(R - 2, V - 7, 5, 5), t.fillStyle = f.GREEN.dark, t.fillRect(R - 3, V - 1, 7, 6), t.fillStyle = f.GREEN.mid, t.fillRect(R - 2, V, 5, 5), t.fillStyle = f.GREEN.hi, t.fillRect(R - 2, V - 1, 2, 4), t.fillStyle = f.GOLD.mid, t.fillRect(R - 1, V - 6, 3, 2), t.fillStyle = f.K3, t.fillRect(R - 2, V - 2, 1, 2);
          else if (p === "heal_syringe")
            l.drawCenteredPxLine(t, R - 6, V + 5, R + 5, V - 6, f.K0, 5), l.drawCenteredPxLine(t, R - 5, V + 4, R + 3, V - 4, f.K2, 3), l.drawCenteredPxLine(t, R - 3, V + 2, R + 2, V - 3, f.GREEN.hi, 2), l.drawCenteredPxLine(t, R + 4, V - 5, R + 8, V - 9, f.K3, 1), t.fillStyle = f.K0, t.fillRect(R - 9, V + 5, 5, 4), t.fillStyle = f.K3, t.fillRect(R - 8, V + 6, 3, 2);
          else if (p === "holy_chalice") {
            const q = Math.round(e.targetY - 28 - L * 6);
            t.fillStyle = f.K0, t.fillRect(R - 5, q - 4, 11, 6), t.fillRect(R - 2, q + 2, 5, 4), t.fillRect(R - 4, q + 5, 9, 3), t.fillStyle = f.GOLD.mid, t.fillRect(R - 4, q - 3, 9, 4), t.fillRect(R - 1, q + 1, 3, 5), t.fillRect(R - 3, q + 6, 7, 1), t.fillStyle = f.K3, t.fillRect(R - 3, q - 3, 7, 1);
            const x = [
              [-4, 9],
              [0, 12],
              [4, 10]
            ];
            for (const [P, H] of x)
              l.drawSolidDiamond(
                t,
                R + P,
                q + H + Math.round(L * 4),
                1,
                f,
                f.K3,
                f.GOLD.hi
              );
          } else if (p === "holy_hymn") {
            const q = [
              [0, 13],
              [-7, 9]
            ];
            for (const [P, H] of q) {
              const J = V + P;
              for (let C = 0; C < 16; C++) {
                const ie = C / 16 * Math.PI * 2, v = Math.round(R + Math.cos(ie) * H), ee = Math.round(J + Math.sin(ie) * 3);
                t.fillStyle = f.K0, t.fillRect(v - 1, ee - 1, 3, 3), t.fillStyle = Math.sin(ie) > 0 ? f.K3 : f.GOLD.hi, t.fillRect(v, ee, 1, 1);
              }
            }
            const x = [
              [-12, -2],
              [12, -4],
              [0, -10]
            ];
            for (const [P, H] of x)
              l.drawSolidDiamond(
                t,
                R + P,
                V + H,
                2,
                f,
                f.GOLD.hi,
                f.GOLD.mid,
                f.K3
              );
          } else {
            t.fillStyle = f.K0, t.fillRect(R - 5, V - 2, 11, 5), t.fillRect(R - 2, V - 5, 5, 11), t.fillStyle = k.dark, t.fillRect(R - 4, V - 1, 9, 3), t.fillRect(R - 1, V - 4, 3, 9), t.fillStyle = k.mid, t.fillRect(R - 4, V - 1, 8, 2), t.fillRect(R - 1, V - 4, 2, 8), t.fillStyle = k.hi, t.fillRect(R - 4, V - 1, 8, 1), t.fillRect(R - 1, V - 4, 1, 8), t.fillStyle = f.K3, t.fillRect(R - 1, V - 1, 3, 3);
            const q = [
              [-11, 4],
              [11, -2]
            ];
            for (const [x, P] of q) {
              const H = Math.round(V + P - L * 6);
              l.drawSolidDiamond(t, R + x, H, 2, f, k.hi, k.mid, f.K3);
            }
          }
        }
      }
      return;
    }
    if (j === "status_seal") {
      if (K >= 0) {
        const p = i.recipe.weaponVariant || i.weaponVariant || "rune_lock", k = l.easeOutExpo(Math.min(1, K * 2.6));
        if ((K > 0.78 ? 1 - (K - 0.78) / 0.22 : 1) <= 0.12) return;
        const y = Math.round(e.targetX), L = Math.round(e.targetY - 21);
        if (p === "rune_ice_cage") {
          const S = Math.round(l.lerp(18, 9, k)), _ = Math.round(22 * k);
          d.drawFrostSpike(t, y - S, e.targetY, _, 3, 4, f, f.CYAN), d.drawFrostSpike(t, y + S, e.targetY, _, 3, -4, f, f.CYAN), k > 0.55 && l.drawSolidDiamond(t, y, L - 2, 4, f, f.CYAN.hi, f.CYAN.mid, f.K3);
        } else if (p === "rune_vines") {
          const S = Math.round(14 * k), _ = [
            [-8, 0],
            [0, 2],
            [8, 4]
          ];
          for (const [X, V] of _) {
            const q = L + X;
            for (let x = -S; x <= S; x += 2) {
              const P = q + Math.round(Math.sin(x * 0.45 + V) * 1.5);
              t.fillStyle = f.K0, t.fillRect(y + x - 1, P - 2, 4, 5), t.fillStyle = f.GREEN.dark, t.fillRect(y + x, P - 1, 2, 3), t.fillStyle = f.GREEN.mid, t.fillRect(y + x, P - 1, 2, 1), (x & 3) === 0 && (t.fillStyle = f.RED.hi, t.fillRect(y + x, P - 2, 1, 1));
            }
          }
          K < 0.42 && l.drawPixelSpark(t, y, L, 3, f.GREEN.hi, f.K0);
        } else {
          const S = Math.round(l.lerp(13, 0, k)), _ = (X, V) => {
            const q = y - V - S, x = y + S;
            for (const P of [q, x])
              t.fillStyle = f.K0, t.fillRect(P - 1, X - 2, V + 2, 6), t.fillStyle = w.dark, t.fillRect(P, X - 1, V, 4), t.fillStyle = w.mid, t.fillRect(P, X - 1, V, 3), t.fillStyle = w.hi, t.fillRect(P, X - 1, V, 1), t.fillStyle = f.K3, t.fillRect(P + 2, X, 1, 1), t.fillRect(P + V - 3, X, 1, 1);
          };
          if (_(L - 7, 13), _(L + 6, 13), k > 0.48) {
            const X = l.easeOutExpo((k - 0.48) / 0.52), V = Math.round(L - (1 - X) * 6);
            t.fillStyle = f.K0, t.fillRect(y - 4, V - 8, 9, 4), t.fillStyle = f.K2, t.fillRect(y - 3, V - 7, 7, 3), t.fillStyle = f.K0, t.fillRect(y - 1, V - 6, 3, 2), t.fillStyle = f.K0, t.fillRect(y - 6, V - 4, 13, 9), t.fillRect(y - 5, V - 5, 11, 11), t.fillStyle = w.dark, t.fillRect(y - 5, V - 3, 11, 7), t.fillRect(y - 4, V - 4, 9, 9), t.fillStyle = w.mid, t.fillRect(y - 4, V - 3, 9, 6), t.fillStyle = w.hi, t.fillRect(y - 4, V - 4, 9, 2), t.fillStyle = f.K3, t.fillRect(y - 3, V - 4, 5, 1), t.fillStyle = f.K0, t.fillRect(y - 1, V - 1, 3, 2), t.fillRect(y, V + 1, 1, 2), K < 0.42 && l.drawPixelSpark(t, y, V, 4, f.K3, f.K0);
          }
        }
      }
      return;
    }
    if (j === "arc_lob") {
      h > 0 && h < 1 && d.drawArcLobProjectile(
        t,
        e.fromX,
        e.fromY,
        e.targetX,
        e.targetY,
        T,
        h,
        f,
        w,
        i.recipe.weaponVariant || i.weaponVariant || ""
      ), K >= 0 && ($ === "thermal_smoke" ? d.drawSmokeBlast(
        t,
        e.targetX,
        e.targetY,
        Math.round(10 * n),
        K,
        i.beatSeed,
        f
      ) : $ === "thermal_flame" ? d.drawFlamePillar(
        t,
        e.targetX,
        e.targetY,
        Math.round(32 * n),
        Math.round(9 * n),
        K,
        i.beatSeed,
        f,
        w,
        f.GOLD
      ) : $ === "caustic_mist" ? d.drawCqToxicSplash(
        t,
        e.targetX,
        e.targetY,
        K,
        n * 1.05,
        i.beatSeed ^ 2209,
        f
      ) : l.drawShockRing(
        t,
        e.targetX,
        e.targetY - 2,
        Math.round(22 * n),
        6,
        K,
        f,
        w
      ));
      return;
    }
    if (K < 0 || i.isDotTick) return;
    const E = M.getCustomTrajectory(j);
    if (E)
      try {
        E.draw(t, {
          vw: Z,
          fx: e,
          actP: K,
          preP: h,
          beat: i,
          pal: f,
          tone: w,
          sc: n,
          isHeavy: I,
          isMiss: D,
          K: l,
          vfxOverlays: m
        });
      } catch {
      }
    else if ((N = i.customWeaponVariant) != null && N.rig)
      d.drawCrescentSmear(
        t,
        e.targetX - T * 2,
        u,
        Math.round(16 * n),
        Math.round(17 * n),
        T,
        K,
        f,
        w,
        I
      ), m.push({
        kind: "weapon",
        customWeaponVariant: i.customWeaponVariant,
        fxCoord: e,
        actP: K,
        dir: T,
        sc: n,
        beat: i
      });
    else if (j === "close_slash") {
      const p = i.recipe.weaponKeyOverride || i.weaponKey || "blade_sword", k = i.recipe.weaponVariant || i.weaponVariant || "";
      d.drawCrescentSmear(
        t,
        e.targetX - T * 3,
        u,
        Math.round((18 + K * 4) * n),
        Math.round((20 + K * 4) * n),
        T,
        K,
        f,
        w,
        I
      ), l.drawWith1pxRim(
        t,
        w.hi,
        (R) => d.drawMeleeWeaponSweep(
          R,
          e.targetX - T * 2,
          u,
          T,
          K,
          n,
          p,
          f,
          w,
          I,
          k
        )
      );
    } else if (j === "cross_slash") {
      const p = i.recipe.weaponKeyOverride || i.weaponKey || "blade_saber", k = i.recipe.weaponVariant || i.weaponVariant || "";
      d.drawCrescentSmear(
        t,
        e.targetX - T * 2,
        u - 2,
        Math.round(16 * n),
        Math.round(17 * n),
        T,
        K,
        f,
        w,
        I
      ), l.drawWith1pxRim(t, w.hi, (R) => {
        d.drawMeleeWeaponSweep(
          R,
          e.targetX - T * 2,
          u - 2,
          T,
          K,
          n * 0.92,
          p,
          f,
          w,
          I,
          k
        ), K > 0.14 && d.drawMeleeWeaponSweep(
          R,
          e.targetX + T * 2,
          u + 3,
          -T,
          l.clamp((K - 0.14) / 0.86, 0, 1),
          n * 0.85,
          p,
          f,
          w,
          !1,
          k
        );
      }), K > 0.14 && d.drawCrescentSmear(
        t,
        e.targetX + T * 2,
        u + 3,
        Math.round(14 * n),
        Math.round(15 * n),
        -T,
        l.clamp((K - 0.14) / 0.86, 0, 1),
        f,
        w,
        !1
      );
    } else if (j === "linear_thrust") {
      const p = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        w.hi,
        (k) => d.drawThrustCone(
          k,
          e.fromX,
          r,
          e.targetX,
          u,
          K,
          T,
          n,
          f,
          w,
          !1,
          p
        )
      );
    } else if (j === "rapier_thrust") {
      const p = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        w.hi,
        (k) => d.drawThrustCone(
          k,
          e.fromX,
          r - 1,
          e.targetX,
          u - 1,
          K,
          T,
          n * 0.94,
          f,
          w,
          !0,
          p
        )
      );
    } else if (j === "point_burst") {
      const p = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        w.hi,
        (k) => d.drawKineticBurst(k, e.targetX, u, T, K, n, f, w, p)
      );
    } else if (j === "arrow_shot") {
      const p = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        f.K3,
        (k) => d.drawArrowProjectile(
          k,
          e.fromX,
          r,
          e.targetX,
          u,
          T,
          K,
          n,
          f,
          w,
          0,
          6,
          !0,
          p
        )
      );
    } else if (j === "crossbow_bolt") {
      const p = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        f.K3,
        (k) => d.drawCrossbowBolt(
          k,
          e.fromX,
          r,
          e.targetX,
          u,
          T,
          K,
          n,
          f,
          w,
          0,
          p
        )
      );
    } else if (j === "ballistic_scatter") {
      const p = i.recipe.weaponVariant || i.weaponVariant || "";
      d.drawMuzzleScatter(
        t,
        e.fromX,
        r,
        e.targetX,
        u,
        T,
        K,
        n,
        i.beatSeed,
        f,
        w,
        2 + i.intensityTier,
        p
      );
    } else if (j === "arcane_bolt") {
      const p = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(t, f.K3, (k) => {
        K < 0.6 && d.drawMaterializedStaff(k, e.fromX, r, T, 1 - K, f, w, p), d.drawArcaneBolt(
          k,
          e.fromX,
          r,
          e.targetX,
          u,
          T,
          K,
          n,
          i.beatSeed,
          f,
          w,
          $
        );
      });
    } else if (j === "arrow_volley") {
      const p = i.recipe.weaponVariant || i.weaponVariant || "", k = [
        { dy: -6, d: 0, arc: 10 },
        { dy: 0, d: 0.1, arc: 6 },
        { dy: 5, d: 0.2, arc: 8 }
      ];
      l.drawWith1pxRim(t, f.K3, (R) => {
        K < 0.65 && d.drawMaterializedBow(
          R,
          e.fromX,
          r - 2,
          T,
          0,
          K < 0.24 ? 1 - K / 0.24 : 0,
          f,
          w,
          p
        );
        for (const y of k) {
          const L = l.clamp((K - y.d) / 0.72, 0, 1);
          L > 0 && L < 1 && d.drawArrowProjectile(
            R,
            e.fromX,
            r,
            e.targetX,
            u,
            T,
            L,
            n * 0.9,
            f,
            w,
            y.dy,
            y.arc,
            !1,
            p
          );
        }
      });
    } else if (j === "multi_beam") {
      const p = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(t, f.K3, (k) => {
        K < 0.62 && d.drawMaterializedStaff(k, e.fromX, r, T, 1 - K, f, w, p), d.drawSpellBarrage(
          k,
          e.fromX,
          r,
          e.targetX,
          u,
          T,
          K,
          n,
          $,
          i.beatSeed,
          f,
          w,
          Math.max(3, i.intensityTier + 1),
          p
        );
      });
    } else if (j === "hammer_smash") {
      const p = i.recipe.weaponVariant || i.weaponVariant || "";
      d.drawHammerWeapon(
        t,
        e.targetX,
        e.targetY,
        T,
        K,
        n,
        f,
        w,
        i.intensityTier,
        g,
        s,
        p
      );
    } else if (j === "sky_drop")
      l.drawWith1pxRim(
        t,
        f.K3,
        (p) => d.drawSkyDropWeapon(
          p,
          e.targetX,
          e.targetY,
          T,
          K,
          n,
          $,
          i.beatSeed,
          f,
          w,
          I
        )
      );
    else if (j === "chain_zigzag") {
      const p = Math.floor(K * 10), k = i.beatSeed + p * 29 >>> 0, R = e.fromX + T * 8, y = r - 2;
      if (K < 0.42 && l.drawPixelSpark(t, R, y, K < 0.2 ? 4 : 2, f.K3, f.K0), d.drawAngularLightning(t, R, y, e.targetX, u, k, f, w, I, K, {
        branches: I ? 3 : 2
      }), K > 0.08 && K < 0.78) {
        const L = l.clamp((K - 0.08) / 0.7, 0, 1);
        d.drawAngularLightning(
          t,
          R,
          y + (I ? -5 : 4),
          e.targetX,
          u + (I ? 6 : -4),
          k ^ 66,
          f,
          f.CYAN,
          !1,
          L,
          { branches: 1, amp: 6, noEndSpark: !0 }
        );
      }
      if (K >= 0.18 && K < 0.8) {
        const L = l.clamp((K - 0.18) / 0.62, 0, 1);
        L < 0.55 && l.drawShockRing(
          t,
          e.targetX,
          e.targetY - 2,
          Math.round(14 * n),
          4,
          L / 0.55,
          f,
          f.CYAN
        );
      }
    } else if (j === "tether_lash") {
      const p = i.recipe.weaponVariant || i.weaponVariant || "";
      l.drawWith1pxRim(
        t,
        w.hi,
        (k) => d.drawTetherLash(
          k,
          e.fromX,
          e.fromY,
          e.targetX,
          e.targetY,
          T,
          K,
          f,
          w,
          p
        )
      );
    } else if (j === "shadow_rend") {
      const p = i.recipe.weaponVariant || i.weaponVariant || "warp_claws";
      if (p === "warp_eye") {
        const k = Math.sin(l.clamp(K, 0, 1) * Math.PI), R = Math.round(e.targetX), y = Math.round(u), L = Math.max(3, Math.round(13 * n * k)), S = Math.max(2, Math.round(7 * n * k));
        for (let _ = -L; _ <= L; _++) {
          const X = Math.max(
            0,
            Math.round(S * Math.cos(_ / Math.max(1, L) * Math.PI * 0.5))
          );
          t.fillStyle = f.K0, t.fillRect(R + _, y - X - 2, 1, X * 2 + 5), t.fillStyle = f.VIOLET.mid, t.fillRect(R + _, y - X - 1, 1, X * 2 + 3), t.fillStyle = f.K0, t.fillRect(R + _, y - X, 1, X * 2 + 1);
        }
        k > 0.35 && (t.fillStyle = f.RED.mid, t.fillRect(R - 3, y - 3, 7, 7), t.fillStyle = f.RED.hi, t.fillRect(R - 2, y - 2, 5, 5), t.fillStyle = f.K0, t.fillRect(R, y - 3, 1, 7), t.fillStyle = f.K3, t.fillRect(R - 1, y - 1, 1, 2));
      } else if (p === "warp_fracture") {
        const k = Math.round(e.targetX), R = Math.round(u), y = K > 0.65 ? 1 - (K - 0.65) / 0.35 : 1;
        if (y > 0.15) {
          const L = [
            { dy: -8, sh: 5 * T, w: 18 },
            { dy: 0, sh: -6 * T, w: 22 },
            { dy: 8, sh: 4 * T, w: 16 }
          ];
          for (const S of L) {
            const _ = Math.round(S.w * n * l.easeOutExpo(Math.min(1, K * 2.5))), X = k + Math.round(S.sh * y), V = R + S.dy;
            t.fillStyle = f.K0, t.fillRect(X - _, V - 2, _ * 2, 5), t.fillStyle = f.VIOLET.dark, t.fillRect(X - _ + 1, V - 1, _ * 2 - 2, 3), t.fillStyle = f.K3, t.fillRect(X - _ + 2, V, _ * 2 - 4, 1);
          }
          K < 0.4 && l.drawPixelSpark(t, k, R, 5, f.K3, f.K0);
        }
      } else {
        const k = [
          { off: -8, delay: 0, tilt: 0.92, thick: 2.2 },
          { off: 0, delay: 0.07, tilt: 1.04, thick: 2.7 },
          { off: 8, delay: 0.14, tilt: 0.95, thick: 2.2 }
        ];
        for (const R of k) {
          const y = l.clamp((K - R.delay) / (1 - R.delay), 0, 1);
          if (y <= 0.02) continue;
          const L = l.easeOutExpo(Math.min(1, y * 2.4)), S = y > 0.62 ? 1 - (y - 0.62) / 0.38 : 1, _ = Math.max(6, Math.round(21 * L * n));
          for (let X = 0; X <= _; X++) {
            const V = X / _ * 2 - 1, q = (1 - V * V) * 3.2 * T, x = Math.round(
              e.targetX + V * 11.5 * n * T * R.tilt + q + R.off * 0.55
            ), P = Math.round(u + V * 13.5 * n + R.off * 0.4), H = Math.max(1, Math.round((1 - V * V) * R.thick * S));
            t.fillStyle = X % 2 === 0 ? w.hi : w.mid, t.fillRect(x - H - 1, P, H * 2 + 2, 1), H >= 2 && (t.fillStyle = f.K0, t.fillRect(x - H + 1, P, H * 2 - 1, 1));
          }
        }
      }
    }
    if ($ === "voltaic_arc" && K < 0.76) {
      const p = l.clamp(K / 0.76, 0, 1), k = i.beatSeed + Math.floor(p * 8) * 19 >>> 0;
      d.drawAngularLightning(
        t,
        e.targetX - 13,
        u - 11,
        e.targetX + 13,
        u + 11,
        k,
        f,
        f.CYAN,
        !1,
        p,
        {
          segs: 4,
          amp: 4.5,
          branches: 1,
          noEndSpark: !0
        }
      ), p > 0.14 && p < 0.82 && d.drawAngularLightning(
        t,
        e.targetX + 11,
        u - 9,
        e.targetX - 11,
        u + 9,
        k ^ 85,
        f,
        f.GOLD,
        !1,
        l.clamp((p - 0.14) / 0.68, 0, 1),
        { segs: 4, amp: 3.5, branches: 0, noEndSpark: !0 }
      );
    } else if ($ === "cryo_shard" && K < 0.7)
      d.drawFrostSpike(
        t,
        e.targetX,
        e.targetY,
        Math.round(18 * n * Math.sin(K * Math.PI)),
        3,
        2,
        f,
        f.CYAN
      );
    else if ($ === "caustic_mist" && j !== "arc_lob" && i.recipe.impact !== "toxic_bloom")
      d.drawCqToxicSplash(t, e.targetX, e.targetY, K, n * 0.9, i.beatSeed ^ 3153, f);
    else if ($ === "holy_light" && K < 0.74) {
      const p = Math.sin(l.clamp(K / 0.74, 0, 1) * Math.PI), k = Math.max(4, Math.round(15 * n * p)), R = Math.max(2, Math.round(k * 0.48)), y = Math.round(e.targetX), L = Math.round(u);
      t.fillStyle = f.K0, t.fillRect(y - 2, L - k - 1, 5, k * 2 + 3), t.fillRect(y - k - 1, L - 2, k * 2 + 3, 5), t.fillStyle = f.GOLD.mid, t.fillRect(y - 1, L - k, 3, k * 2 + 1), t.fillRect(y - k, L - 1, k * 2 + 1, 3);
      const S = [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1]
      ];
      for (const [_, X] of S)
        l.drawPxLine(
          t,
          y + _ * 2,
          L + X * 2,
          y + _ * R,
          L + X * R,
          f.GOLD.hi,
          1
        );
      t.fillStyle = f.K3, t.fillRect(y, L - k, 1, k * 2 + 1), t.fillRect(y - k, L, k * 2 + 1, 1), t.fillRect(y - 1, L - 1, 3, 3);
    } else $ === "thermal_flame" && j !== "arc_lob" && K < 0.65 ? d.drawFlamePillar(
      t,
      e.targetX,
      e.targetY,
      Math.round(22 * n),
      Math.round(6 * n),
      K / 0.65,
      i.beatSeed ^ 153,
      f,
      f.RED,
      f.GOLD
    ) : $ === "thermal_smoke" && j !== "arc_lob" && K < 0.65 && l.drawDitheredCloud(
      t,
      e.targetX,
      u - 4,
      Math.round(8 * n),
      (1 - K) * 0.85,
      f.K2,
      f.K0
    );
    const b = M.getCustomMaterial($);
    if (b != null && b.overlay)
      try {
        b.overlay(t, { fx: e, actP: K, beat: i, pal: f, tone: w, sc: n, K: l, vfxOverlays: m });
      } catch {
      }
  }
  function U(t, Z, j, $, K, h, i, e, f, o) {
    if (Z === "none" || $ <= 0 || $ >= 0.92) return;
    const n = h.targetY - 22, I = Y(j, i, e);
    if (Z === "flame_spire")
      j === "thermal_flame" ? d.drawFlamePillar(
        t,
        h.targetX,
        h.targetY,
        Math.round(28 * f),
        Math.round(7 * f),
        $,
        K.beatSeed ^ 1041,
        i,
        I,
        i.GOLD
      ) : d.drawSmokeBlast(
        t,
        h.targetX,
        h.targetY,
        Math.round(8 * f),
        $,
        K.beatSeed ^ 1041,
        i
      );
    else if (Z === "shock_ring")
      l.drawShockRing(
        t,
        h.targetX,
        h.targetY - 2,
        Math.round((22 + K.intensityTier * 5) * f),
        Math.round(6 * f),
        $,
        i,
        I
      );
    else if (Z === "cross_star") {
      if ($ < 0.74) {
        const D = l.clamp($ / 0.74, 0, 1), m = Math.round(h.targetX), T = Math.round(n);
        if (D < 0.42) {
          const g = l.easeOutExpo(D / 0.42), r = Math.max(3, Math.round((o ? 8 : 6) * f * (1 - D * 0.55)));
          for (let u = -r; u <= r; u++) {
            const w = Math.max(0, r - Math.abs(u));
            t.fillStyle = i.K0, t.fillRect(m - w - 1, T + u, w * 2 + 3, 1), t.fillStyle = Math.abs(u) < r * 0.45 ? i.K3 : I.hi, t.fillRect(m - w, T + u, w * 2 + 1, 1);
          }
          g > 0.3 && l.drawPixelSpark(t, m, T, r + 2, i.K3, i.K0);
        }
        const c = Math.round((5 + l.easeOutCubic(D) * (o ? 14 : 11)) * f), s = 1 - D;
        for (let g = 0; g < 6; g++) {
          const r = g / 6 * Math.PI * 2 + (K.beatSeed & 7) * 0.25, u = Math.round(m + Math.cos(r) * c), w = Math.round(T + Math.sin(r) * c * 0.85), E = s > 0.45 && g % 2 === 0 ? 2 : 1;
          t.fillStyle = i.K0, t.fillRect(u - 1, w - 1, E + 2, E + 2), t.fillStyle = g % 2 === 0 ? i.K3 : I.hi, t.fillRect(u, w, E, E);
        }
      }
    } else if (Z === "prism_shatter") {
      if ($ < 0.76) {
        const D = l.clamp($ / 0.76, 0, 1), m = Math.round(h.targetX), T = Math.round(n);
        D < 0.34 && l.drawPixelSpark(t, m, T, Math.round(6 * f), i.K3, i.K0);
        const c = Math.round((5 + l.easeOutCubic(D) * 16) * f);
        for (let s = 0; s < 6; s++) {
          const g = s / 6 * Math.PI * 2 + 0.35 + D * 0.4, r = Math.round(m + Math.cos(g) * c), u = Math.round(T + Math.sin(g) * c * 0.82), w = D < 0.65 && s % 2 === 0 ? 2 : 1;
          l.drawSolidDiamond(t, r, u, w, i, I.hi, I.mid), t.fillStyle = i.K3, t.fillRect(r, u - Math.min(1, w), 1, 1);
        }
      }
    } else if (Z === "arc_web") {
      if ($ < 0.78) {
        const D = l.clamp($ / 0.78, 0, 1), m = K.beatSeed + Math.floor(D * 9) * 17 >>> 0;
        D < 0.36 && l.drawPixelSpark(t, h.targetX, n, o ? 6 : 4, i.K3, i.K0), d.drawAngularLightning(
          t,
          h.targetX - 15,
          n - 12,
          h.targetX + 15,
          n + 12,
          m,
          i,
          I,
          o,
          D,
          {
            segs: 5,
            amp: 4.5,
            branches: 2,
            noEndSpark: !0
          }
        ), d.drawAngularLightning(
          t,
          h.targetX + 14,
          n - 11,
          h.targetX - 14,
          n + 11,
          m ^ 59,
          i,
          i.CYAN,
          !1,
          D,
          { segs: 4, amp: 4, branches: 1, noEndSpark: !0 }
        );
      }
    } else if (Z === "toxic_bloom")
      d.drawCqToxicSplash(t, h.targetX, h.targetY, $, f, K.beatSeed ^ 1969, i);
    else if (Z === "shadow_rift" && $ < 0.82) {
      const D = Math.sin(l.clamp($ / 0.82, 0, 1) * Math.PI), m = Math.max(5, Math.round((12 + K.intensityTier * 2.5) * f * D)), T = Math.max(2, Math.round(m * 0.42)), c = Math.round(h.targetX), s = Math.round(n);
      for (let r = -m; r <= m; r++) {
        const u = 1 - Math.abs(r) / m, w = Math.max(0, Math.round(T * u * u)), E = s + r;
        t.fillStyle = i.K0, t.fillRect(c - w - 3, E, w * 2 + 7, 1), t.fillStyle = i.VIOLET.dark, t.fillRect(c - w - 2, E, w * 2 + 5, 1), t.fillStyle = Math.abs(r) < m * 0.45 ? i.RED.mid : i.VIOLET.hi, t.fillRect(c - w - 1, E, w * 2 + 3, 1), w >= 1 && (t.fillStyle = i.K0, t.fillRect(c - w + 1, E, Math.max(1, w * 2 - 1), 1));
      }
      t.fillStyle = i.K3, t.fillRect(
        c,
        s - Math.max(1, Math.round(m * 0.38)),
        1,
        Math.max(3, Math.round(m * 0.76))
      );
      const g = Math.round(m + 2 + $ * 4);
      for (const r of [-g, g])
        t.fillStyle = i.K0, t.fillRect(c - 2, s + r - 1, 5, 3), t.fillStyle = i.VIOLET.hi, t.fillRect(c - 1, s + r, 3, 1);
    }
  }
  function Q(t, Z, j, $, K, h, i, e, f, o) {
    U(t, Z, j, $, K, h, i, e, f, o), K.recipe.modifier === "double_echo" && $ > 0.16 && U(
      t,
      Z,
      j,
      ($ - 0.16) / 0.84,
      K,
      { ...h, targetX: h.targetX + 3, targetY: h.targetY - 2 },
      i,
      i.GOLD,
      f * 0.78,
      !1
    );
  }
  function B(t, Z, j, $, K, h, i, e) {
    if (j <= 0 || e <= 0) return;
    const f = K.targetX >= K.fromX ? 1 : -1, o = $.isSelf ? K.fromX : K.targetX, n = $.isSelf ? K.fromY : K.targetY;
    Z === "embers_smoke" ? A(
      t,
      o,
      n - 20,
      n,
      j,
      e,
      $.beatSeed ^ 771,
      h,
      h.GOLD,
      {
        speed: 65,
        biasY: -40,
        gravity: 110
      }
    ) : Z === "sparks_chips" ? A(
      t,
      o,
      n - 20,
      n,
      j,
      e,
      $.beatSeed ^ 769,
      h,
      i,
      {
        speed: 75,
        biasX: f * 12,
        gravity: 175
      }
    ) : Z === "crystal_shards" ? A(
      t,
      o,
      n - 20,
      n,
      j,
      Math.min(26, e),
      $.beatSeed ^ 772,
      h,
      i,
      { speed: 54, biasY: -32, gravity: 65 }
    ) : Z === "acid_drip" ? A(
      t,
      o,
      n - 16,
      n,
      j,
      e,
      $.beatSeed ^ 774,
      h,
      h.GREEN,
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
      j,
      e,
      $.beatSeed ^ 776,
      h,
      i,
      {
        speed: 68,
        biasY: -44,
        gravity: 210,
        withSmoke: $.intensityTier >= 2
      }
    );
  }
  function z(t, Z, j, $, K, h) {
    if (j < $ - 0.02 || j > $ + 0.5) return;
    const i = l.clamp((j - $) / 0.44, 0, 1), e = Z.targetSide === "foe" ? -1 : 1, f = K.targetX + e * 15, o = K.targetY - 22;
    if (Z.outcome === "miss" && Z.missKind === "deflect") {
      const n = l.clamp(i / 0.78, 0, 1);
      if (n < 1) {
        d.drawWrapShield(
          t,
          "bulwark",
          K.targetX,
          K.targetY,
          e,
          0.35 + n * 0.65,
          n,
          h,
          h.GOLD,
          {
            fade: n > 0.72 ? 1 - (n - 0.72) / 0.28 : 1
          }
        );
        const I = f + e * 5, D = o - 1;
        n < 0.4 && l.drawPixelSpark(
          t,
          I,
          D,
          Math.round(5 * (1 - n / 0.4) + 2),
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
        for (let T = 0; T < m.length; T++) {
          const c = m[T];
          if (!c) continue;
          const [s, g] = c, r = Math.round(g * l.easeOutCubic(n)), u = I + Math.round(Math.cos(s) * r * e), w = D + Math.round(Math.sin(s) * r + n * n * 7);
          t.fillStyle = h.K0, t.fillRect(u - 1, w - 1, 4, 4), t.fillStyle = T % 2 === 0 ? h.K3 : h.GOLD.hi, t.fillRect(u, w, 2, 2);
        }
      }
      return;
    }
    if (Z.outcome === "miss" && Z.missKind === "resist") {
      l.drawShockRing(t, K.targetX, K.targetY - 2, 18, 5, i, h, h.CYAN), i < 0.55 && l.drawPixelSpark(
        t,
        K.targetX,
        o,
        Math.max(2, Math.round(5 * (1 - i / 0.55))),
        h.CYAN.hi,
        h.K0
      );
      return;
    }
    if (Z.fullAbsorb) {
      d.drawWrapShield(
        t,
        Z.recipe.shieldStyle,
        K.targetX,
        K.targetY,
        e,
        0.36 + i * 0.64,
        i,
        h,
        Z.defenseEvent === "vehicle_absorb" ? h.GOLD : h.CYAN,
        { fade: i > 0.68 ? 1 - (i - 0.68) / 0.32 : 1 }
      );
      return;
    }
    if (Z.shieldBroken || Z.vehicleBroken) {
      const n = Z.vehicleBroken ? h.GOLD : h.CYAN;
      i < 0.36 && d.drawWrapShield(
        t,
        "bulwark",
        K.targetX,
        K.targetY,
        e,
        0.5,
        i * 2,
        h,
        n,
        {
          fade: 1 - i / 0.36,
          cracking: !0
        }
      ), A(
        t,
        f,
        o,
        K.targetY,
        i * 0.68,
        9,
        Z.beatSeed ^ (Z.vehicleBroken ? 42761 : 47082),
        h,
        n,
        { speed: 95, biasY: -36, gravity: 145 }
      );
    }
    if (Z.trueDmg && Z.outcome !== "miss" && i < 0.86) {
      const n = l.clamp(i / 0.86, 0, 1), I = -e, D = Math.round(K.targetX), m = Math.round(o), T = Y(Z.recipe.material, h, h.VIOLET), c = ["steel", "kinetic_shock"].includes(Z.recipe.material) ? h.VIOLET.hi : T.hi;
      if (n < 0.62) {
        const g = 1 - n / 0.62, r = f, u = Math.max(3, Math.round(g * 9));
        for (let w = -8; w <= 8; w++) {
          const E = w > 3 ? Math.max(1, 4 - (w - 3)) : 4;
          l.fillBayer(t, r - E, m + w, E * 2 + 1, 1, u, h.CYAN.dark), t.fillStyle = h.CYAN.hi, t.fillRect(r - E, m + w, 1, 1), t.fillRect(r + E, m + w, 1, 1);
        }
        t.fillStyle = h.CYAN.hi, t.fillRect(r - 4, m - 9, 9, 1);
      }
      const s = (g, r, u, w, E, b, N) => {
        if (E <= 0.12) return;
        const p = 22;
        for (let k = 0; k < p; k++) {
          const R = k / p * Math.PI * 2, y = Math.round(g + Math.cos(R) * u), L = Math.round(r + Math.sin(R) * w);
          E < 0.5 && (k & 1) === 1 || (t.fillStyle = h.K0, t.fillRect(y - 1, L - 1, 3, 3));
        }
        for (let k = 0; k < p; k++) {
          const R = k / p * Math.PI * 2, y = Math.round(g + Math.cos(R) * u), L = Math.round(r + Math.sin(R) * w);
          E < 0.5 && (k & 1) === 1 || (t.fillStyle = Math.cos(R) * I > 0 ? b : N, t.fillRect(y, L, 1, 1));
        }
      };
      if (n < 0.58) {
        const g = l.easeOutExpo(Math.min(1, n / 0.3));
        s(
          f,
          m,
          Math.round(2 + g * 2),
          Math.round(5 + g * 7),
          1 - n / 0.58,
          h.K3,
          h.VIOLET.hi
        );
      }
      if (n >= 0.08 && n < 0.84) {
        const g = l.clamp((n - 0.08) / 0.76, 0, 1), r = l.easeOutExpo(Math.min(1, g * 1.9)), u = Math.round(
          l.lerp(f + I * 4, D + I * 4, l.easeOutCubic(Math.min(1, g * 2.2)))
        );
        s(
          u,
          m,
          Math.round(3 + r * 4),
          Math.round(7 + r * 9),
          1 - g,
          c,
          h.VIOLET.mid
        );
      }
      if (n < 0.76) {
        const g = l.easeOutExpo(Math.min(1, n * 3.4)), r = Math.round(l.lerp(13, 4, g));
        if ((n > 0.52 ? 1 - (n - 0.52) / 0.24 : 1) > 0.15) {
          const w = [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ];
          for (const [E, b] of w) {
            const N = D + E * r, p = m + b * r;
            t.fillStyle = h.K0, t.fillRect(N - (E > 0 ? 4 : 1), p - 1, 6, 3), t.fillRect(N - 1, p - (b > 0 ? 4 : 1), 3, 6), t.fillStyle = n < 0.28 ? h.K3 : c, t.fillRect(N - (E > 0 ? 3 : 0), p, 4, 1), t.fillRect(N, p - (b > 0 ? 3 : 0), 1, 4);
          }
          n < 0.4 && (t.fillStyle = h.K0, t.fillRect(D - 3, m - 3, 7, 7), t.fillStyle = h.VIOLET.mid, t.fillRect(D - 2, m - 2, 5, 5), l.drawPixelSpark(t, D, m, 4, h.K3, h.K0));
        }
      }
    }
  }
  return {
    evalBallisticDebris: A,
    evalConvergeMotes: O,
    resolveElemRamp: W,
    resolveMaterialTone: Y,
    renderWindup: G,
    renderTrajectoryWithMaterial: F,
    renderSingleImpact: U,
    renderImpact: Q,
    renderAftermath: B,
    drawDefenseOverlayVfx: z
  };
}
function xn(a) {
  const {
    kernel: l,
    vfxExt: d,
    parser: M,
    worldAdapters: A,
    spriteBank: O = null,
    stageHooks: W = null
  } = a, Y = Un({
    kernel: l,
    parser: M,
    worldAdapters: A
  }), G = Jn({
    kernel: l,
    parser: M,
    createNonRepeatingDeck: Y.createNonRepeatingDeck
  }), F = Qn({
    kernel: l,
    worldAdapters: A,
    spriteBank: O
  }), U = Zn({
    kernel: l,
    vfxExt: d,
    worldAdapters: A
  }), Q = qn({
    kernel: l,
    vfxExt: d,
    worldAdapters: A,
    stageHooks: W,
    tokenPainter: F,
    vfxPipeline: U
  }), B = () => {
    l.clearBackdropCache(), F.clearCqCache();
  };
  return {
    BIOME_KEYS: di,
    LABELS: ot,
    CADENCE_PROFILES: vt,
    createNonRepeatingDeck: Y.createNonRepeatingDeck,
    normalizeData: G.normalizeData,
    parse: G.normalizeData,
    getDurationMs: G.getDurationMs,
    getPreviewMs: G.getPreviewMs,
    getTriggers: G.getTriggers,
    renderFrame: Q.renderFrame,
    render: Q.renderFrame,
    clearCache: B,
    dispose: B
  };
}
const ml = "4.0.0-pure-universal-dna";
function vn(a, l, d) {
  return Math.max(l, Math.min(d, a));
}
function wi(a, l = vn) {
  const d = String(a ?? ""), M = d.match(/(?:MaxHP|HP|生命值?)\s*[:：=]?\s*(\d+)/i), A = d.match(/(?:AC|护甲|防御)\s*[:：=]?\s*(\d+)/i), O = d.match(/(?:DC|难度|威压)\s*[:：=]?\s*(\d+)/i), W = M ? me(M[1], 0) : 0, Y = A ? me(A[1], 0) : 0, G = O ? me(O[1], 0) : 0, F = /平民|非战|无武装|普通人/.test(d) && W === 0 || W === 0 && Y === 0 && G === 0;
  let U = 18;
  F || (U = l(Math.round(W * 0.62 + Y * 1.45 + G * 1.25), 22, 100), W >= 80 && (U = Math.max(U, 88)));
  const Q = [];
  return W > 0 && Q.push(`HP ${W}`), Y > 0 && Q.push(`AC ${Y}`), G > 0 && Q.push(`DC ${G}`), { hp: W, ac: Y, dc: G, isCivilian: F, threat: U, statPills: Q };
}
function yl(a) {
  const l = {
    personality: "",
    speechStyle: "",
    quote: "",
    appearance: "",
    relation: "",
    status: ""
  };
  if (!Array.isArray(a)) return l;
  for (const d of a) {
    const M = String((d == null ? void 0 : d.k) ?? "").trim(), A = String((d == null ? void 0 : d.v) ?? "").trim();
    !M || !A || (/性格底色|性格|气质/.test(M) ? l.personality = A : /语言风格|口吻|语态/.test(M) ? l.speechStyle = A : /典型台词|台词|语录|口头禅/.test(M) ? l.quote = A : /外观|武装|外貌|装束|特征/.test(M) ? l.appearance = l.appearance ? `${l.appearance} ${A}` : A : /关系|态度|好感|阵营变化/.test(M) ? l.relation = A : /状态|伤势|阶段/.test(M) && (l.status = A));
  }
  return l;
}
function ui(a, l, d, M, A, O) {
  const W = [
    a.target,
    a.camp,
    a.role,
    a.panel,
    (a.keywords || []).join(" "),
    (a.details || []).map((Q) => `${Q.k} ${Q.v}`).join(" ")
  ].join(" "), Y = Yt(W, /载具|装甲|机甲/.test(W)), G = /男|少年|大叔|硬汉/.test(W) ? "male" : /中性|学者|未知/.test(W) ? "universal" : "female", F = /目镜|护目|赛博|扫光/.test(W) ? "visor_scan" : /眼罩|独眼|战损/.test(W) ? "scarred" : /觉醒|亮瞳|发光/.test(W) ? "glow" : /冷峻|冷酷|漠然/.test(W) ? "cold" : G === "male" || /坚毅|严肃/.test(W) ? "determined" : "smile", U = /浮空|漂浮|悬浮/.test(W) ? "float" : /倒地|重伤|昏迷/.test(W) ? "downed" : "stand";
  return {
    bodyRig: "human",
    headBase: G,
    hairSlot: "none",
    headSlot: "none",
    faceSlot: F,
    garbSlot: "neutral",
    handSlot: "none",
    backSlot: "none",
    blushMode: G === "male" ? "none" : "auto",
    colorTheme: "NEUTRAL",
    auraSlot: "none",
    poseState: U,
    iconKey: O.classifyWeaponIcon(a.role, W, ""),
    arch: Y
  };
}
function qi(a, l, d, M) {
  const A = `${a.camp} ${a.role} ${(a.keywords || []).join(" ")}`, O = !!(d != null && d.hasFantasy);
  if (M && M.mode === "change") {
    const W = M.primaryKind;
    if (W === "camp_flip") return a.isEnemy ? "RED" : "CYAN";
    if (W === "role_evolve") return O ? "GOLD" : "CYAN";
    if (W === "relation_shift") return "GREEN";
    if (W === "status_shift") return M.isRecovery ? "GREEN" : "RED";
  }
  return a.isEnemy ? O && /暗影|亡灵|深渊|诅咒|幽影|灵体/.test(A) && !/红|血|火|炎|魔王/.test(A) ? "VIOLET" : "RED" : /友方|同伴|盟友|\bally\b/i.test(a.camp) ? /光明|圣焰|太阳|金/.test(A) ? "GOLD" : /自然|药|医|游侠|森|治愈/.test(A) ? "GREEN" : /骑士|剑|圣|先锋|卫|铁壁|翼装/.test(A) ? "CYAN" : "GOLD" : O && /秘|占|灵|影/.test(A) ? "VIOLET" : /绯|红|双刃/.test(A) ? "RED" : /医|药|商|森/.test(A) ? "GREEN" : "GOLD";
}
function Cn(a, l, d) {
  return d && d.mode === "change" ? d.primaryKind === "camp_flip" ? "boss_rift" : d.primaryKind === "role_evolve" ? "heroic_cut" : d.primaryKind === "status_shift" ? "crisis_shift" : "dossier" : l.threat >= 82 || /首领|BOSS|魔王|领主|统帅|霸主/i.test(`${a.role} ${a.target}`) ? "boss_rift" : l.isCivilian || /掌柜|侦探|学者|医师|商人|平民/.test(`${a.role} ${a.panel}`) ? "dossier" : a.isEnemy || /骑士|剑士|战士|先锋|猎手|刺客|游侠|翼装/.test(a.role) ? "heroic_cut" : "dossier";
}
function eo(a, l, d) {
  if (d && d.mode === "change") {
    if (d.primaryKind === "camp_flip") return "MANIC_SPIKE";
    if (d.primaryKind === "role_evolve") return "RESONANT_SINE";
    if (d.primaryKind === "status_shift")
      return d.isRecovery ? "RESONANT_SINE" : "GLITCH_NOISE";
    if (d.primaryKind === "relation_shift") return "RESONANT_SINE";
  }
  return a === "boss_rift" || l.threat >= 80 ? "MANIC_SPIKE" : a === "heroic_cut" ? "SQUARE_DATA" : "HEARTBEAT";
}
function Ct(a) {
  const l = a.displayText ?? `${a.value}${a.unit ?? ""}`;
  return `${a.label} ${l}`.trim();
}
function Ml(a, l, d) {
  var G, F, U, Q, B;
  const M = qe(l) ? l : {}, A = [];
  if (typeof a.hp == "number" && Number.isFinite(a.hp) && A.push(`HP ${a.hp}`), (G = a.metrics) != null && G.length)
    for (const z of a.metrics)
      A.push(Ct(z));
  const O = [...a.statuses ?? [], ...a.debuffs ?? []].filter(Boolean), W = a.side === "enemy" ? "enemy" : a.side === "ally" ? "ally" : "neutral";
  return Zt(
    {
      ...M,
      target: typeof M.target == "string" && M.target.trim() ? M.target : a.name,
      camp: typeof M.camp == "string" && M.camp.trim() ? M.camp : W,
      role: typeof M.role == "string" && M.role.trim() ? M.role : a.roleTitle ?? "",
      panel: typeof M.panel == "string" && M.panel.trim() ? M.panel : A.join(" · "),
      keywords: Array.isArray(M.keywords) && M.keywords.length > 0 ? M.keywords : O
    },
    {
      ...d,
      meta: {
        ...d.meta,
        name: ((F = d.meta) == null ? void 0 : F.name) ?? a.name,
        camp: ((U = d.meta) == null ? void 0 : U.camp) ?? W,
        role: ((Q = d.meta) == null ? void 0 : Q.role) ?? a.roleTitle,
        isEnemy: ((B = d.meta) == null ? void 0 : B.isEnemy) ?? a.side === "enemy"
      }
    }
  );
}
function Sl(a, l, d) {
  const M = typeof a.hp == "number" && Number.isFinite(a.hp) ? a.hp : l.hp, A = typeof a.maxHp == "number" && Number.isFinite(a.maxHp) ? a.maxHp : M, O = a.metrics ?? [], W = [];
  M > 0 && W.push(A > 0 && A !== M ? `HP ${M}/${A}` : `HP ${M}`);
  for (const U of O) {
    const Q = U.label.toLowerCase();
    M > 0 && (Q === "hp" || Q === "生命值") || W.push(Ct(U));
  }
  for (const U of l.statPills)
    W.includes(U) || W.push(U);
  const G = !(M > 0 || O.length > 0 || !l.isCivilian), F = G ? 18 : Math.max(
    l.threat,
    d(Math.round(M * 0.62 + l.ac * 1.45 + l.dc * 1.25), 22, 100)
  );
  return {
    hp: M,
    ac: l.ac,
    dc: l.dc,
    isCivilian: G,
    threat: F,
    statPills: W,
    ...O.length > 0 ? { metricPills: O } : {}
  };
}
function gl(a, l, d) {
  var O;
  if (a.length === 0) return null;
  const M = qe(l) ? l : {}, A = String(M.target || ((O = d.meta) == null ? void 0 : O.name) || "").trim().toLowerCase();
  if (A) {
    const W = a.find(
      (Y) => Y.name.trim().toLowerCase() === A || Y.id.trim().toLowerCase() === A
    );
    if (W) return W;
  }
  return a.find((W) => W.isHero) ?? a[0] ?? null;
}
function to(a, l, d, M, A) {
  var n;
  const O = !!M.isBaselineLost, W = M.modeOverride || "auto";
  if (O || W === "debut")
    return {
      mode: "debut",
      isBaselineLost: O,
      primaryKind: null,
      isRecovery: !1,
      changeKinds: [],
      changes: [],
      prevProfile: null
    };
  let Y = null, G = null;
  const F = M.projectionAdapter || (n = M.prevStat) == null ? void 0 : n.角色;
  if (A.isObj(M.prevParsed))
    Y = Zt(M.prevParsed, M.scene || {});
  else if (M.projectionAdapter && A.isObj(M.prevStat)) {
    const I = M.projectionAdapter.projectActors(M.prevStat);
    G = gl(
      I,
      { target: a.target },
      M.scene || {}
    ), G && (Y = Ml(G, {}, M.scene || {}));
  } else if (A.isObj(F) && a.coreName) {
    const I = F[a.target] ?? F[a.coreName];
    if (I != null) {
      const D = String(I), m = D.split(/[|｜]/).map((T) => T.trim()).filter(Boolean);
      Y = Zt(
        {
          target: a.target,
          coreName: a.coreName,
          camp: /敌方|敌对/.test(D) ? "敌方" : /友方|盟友|同伴/.test(D) ? "友方" : "中立",
          role: m[0] || a.role,
          panel: m.find((T) => /HP|AC|DC/i.test(T)) || "",
          keywords: m.slice(1, 4),
          details: [{ k: "档案快照", v: D }]
        },
        {}
      );
    }
  }
  if (!Y)
    return {
      mode: "debut",
      isBaselineLost: !1,
      primaryKind: null,
      isRecovery: !1,
      changeKinds: [],
      changes: [],
      prevProfile: null
    };
  const U = wi(Y.panel, A.clamp), Q = G ? Sl(G, U, A.clamp) : U, B = yl(Y.details);
  if (G && !B.status) {
    const I = [
      ...G.statuses ?? [],
      ...G.debuffs ?? []
    ].filter(Boolean).join(" / ");
    I && (B.status = I);
  }
  const z = [], t = /* @__PURE__ */ new Set();
  let Z = !1;
  Y.camp && a.camp && Y.camp !== a.camp && (t.add("camp_flip"), z.push({
    field: "阵营",
    prev: Y.camp,
    cur: a.camp,
    toneKey: a.isEnemy ? "RED" : "CYAN"
  })), Y.role && a.role && Y.role !== a.role && (t.add("role_evolve"), z.push({ field: "职阶", prev: Y.role, cur: a.role, toneKey: "GOLD" }));
  const j = Q.metricPills ?? [], $ = l.metricPills ?? [];
  let K = !1, h = !1, i = !1;
  if (j.length > 0 || $.length > 0) {
    const I = /* @__PURE__ */ new Map();
    for (const T of j) I.set(T.id || T.label, T);
    const D = /* @__PURE__ */ new Map();
    for (const T of $) D.set(T.id || T.label, T);
    const m = /* @__PURE__ */ new Set([...I.keys(), ...D.keys()]);
    for (const T of m) {
      const c = I.get(T), s = D.get(T);
      !c || !s ? K = !0 : (c.value !== s.value || c.max !== s.max || c.displayText !== s.displayText) && (K = !0, c.value > 0 && s.value < c.value && (h = !0, s.value <= Math.max(4, Math.round(c.value * 0.35)) && (i = !0)));
    }
  }
  if (Q.hp !== l.hp || Q.ac !== l.ac || Q.dc !== l.dc || K) {
    const I = Q.hp > 0 && l.hp < Q.hp;
    I && l.hp <= Math.max(4, Math.round(Q.hp * 0.35)) || i ? t.add("status_shift") : t.add("panel_upgrade"), z.push({
      field: "面板",
      prev: Y.panel || j.map(Ct).join(" · ") || "平民",
      cur: a.panel || $.map(Ct).join(" · ") || "平民",
      toneKey: I || h ? "RED" : "GOLD"
    });
  }
  B.relation !== d.relation && (B.relation || d.relation) && (t.add("relation_shift"), z.push({
    field: "关系",
    prev: B.relation || "初识",
    cur: d.relation || "变化",
    toneKey: "GREEN"
  })), B.status !== d.status && (B.status || d.status) && (t.add("status_shift"), Z = /恢复|痊愈|振作|站起|苏醒|\b(?:recov\w*|heal\w*|lucid|calm|stable|reviv\w*|restor\w*)\b/i.test(
    d.status
  ) && !/重伤|濒死|倒地|\b(?:critical|dying|downed|unconscious|incapacitated)\b/i.test(
    d.status
  ), z.push({
    field: "状态",
    prev: B.status || "正常",
    cur: d.status || "变化",
    toneKey: Z ? "GREEN" : "RED"
  })), M.forceChangeKind && M.forceChangeKind !== "auto" && (t.add(M.forceChangeKind), z.length || z.push({ field: "状态", prev: "旧态", cur: "新态", toneKey: "GOLD" }));
  const e = Array.from(t);
  if (!e.length && W !== "change")
    return {
      mode: "debut",
      isBaselineLost: !1,
      primaryKind: null,
      isRecovery: !1,
      changeKinds: [],
      changes: [],
      prevProfile: null
    };
  const f = [
    "camp_flip",
    "role_evolve",
    "status_shift",
    "relation_shift",
    "panel_upgrade"
  ];
  return {
    mode: "change",
    isBaselineLost: !1,
    primaryKind: M.forceChangeKind && M.forceChangeKind !== "auto" ? M.forceChangeKind : f.find((I) => t.has(I)) || e[0] || "role_evolve",
    isRecovery: Z,
    changeKinds: e,
    changes: z.slice(0, 3),
    prevProfile: Y,
    prevMetrics: Q,
    prevTraits: B
  };
}
function io(a = {}, l, d, M) {
  var J, C;
  const {
    parsed: A,
    scene: O = {},
    floorCtx: W = {},
    statData: Y = null,
    prevStat: G = null,
    prevParsed: F = null,
    controlOverrides: U = {}
  } = a, Q = M ?? a.projectionAdapter ?? O.projectionAdapter ?? W.projectionAdapter, B = Q && l.isObj(Y) ? Q.projectActors(Y) : [], z = gl(B, A, O), t = z ? Ml(z, A, O) : Zt(A, O), Z = wi(t.panel, l.clamp), j = z ? Sl(z, Z, l.clamp) : Z, $ = yl(t.details);
  if (z && !$.status) {
    const ie = [...z.statuses ?? [], ...z.debuffs ?? []].filter(Boolean).join(" / ");
    ie && ($.status = ie);
  }
  const K = Array.isArray(U.worldPacks) && U.worldPacks.length ? U.worldPacks : d.getEnabledPackIds(), h = d.composeEnvelope(K), i = d.getEnabledPacks(K), e = i.map((ie) => ie.id), f = i.map((ie) => ie.label), o = f.join(" + ") || "默认", n = h.hasFantasy ? "arcane" : "grounded", I = en(W.timebarText || ""), D = Q && l.isObj(Y) ? Q.projectEnvironment(Y) : null, m = Q || Y == null ? void 0 : Y.环境, T = l.isObj(m) ? m : {}, c = String(
    (D == null ? void 0 : D.location) || T.地点 || I.loc || O.loc || (Q ? "Unknown Area" : "旧城区石街")
  ).trim(), s = String(
    (D == null ? void 0 : D.locationSummary) || T.地点简记 || T.场景简记 || ""
  ).trim(), g = String((D == null ? void 0 : D.time) || T.时间 || I.time || "").trim(), r = gi(c, s, g, O), u = typeof O.seed == "number" ? O.seed >>> 0 : l.hash32(`${t.target}|${t.camp}|${t.role}|${c}`), w = typeof U.geneSeed == "number" ? U.geneSeed >>> 0 : u, E = to(
    t,
    j,
    $,
    {
      prevParsed: F,
      prevStat: G,
      scene: O,
      isBaselineLost: !!W.isBaselineLost,
      modeOverride: U.modeOverride || "auto",
      forceChangeKind: U.changeKindOverride || "auto",
      projectionAdapter: Q
    },
    l
  ), b = ui(t, j, $, h, w, l), N = l.isObj(U.dnaLock) ? U.dnaLock : {}, p = (ie, v) => ie && ie !== "auto" ? ie : v, k = {
    bodyRig: p(N.bodyRig, b.bodyRig),
    headBase: p(N.headBase, b.headBase || "female"),
    hairSlot: p(N.hairSlot, b.hairSlot || "none"),
    headSlot: p(N.headSlot, b.headSlot),
    faceSlot: p(N.faceSlot, b.faceSlot),
    garbSlot: p(N.garbSlot, b.garbSlot),
    handSlot: p(N.handSlot, b.handSlot),
    auraSlot: p(N.auraSlot, b.auraSlot),
    poseState: p(N.poseState, b.poseState),
    legsSlot: p(N.legsSlot, "auto"),
    backSlot: p(N.backSlot, b.backSlot || "none"),
    blushMode: p(N.blushMode, b.blushMode || "auto"),
    colorTheme: p(N.colorTheme, b.colorTheme || "NEUTRAL"),
    iconKey: b.iconKey,
    arch: b.arch
  };
  let R = null, y = null;
  E.mode === "change" && E.prevProfile && E.prevMetrics && E.prevTraits && (R = ui(
    E.prevProfile,
    E.prevMetrics,
    E.prevTraits,
    h,
    w ^ 20899,
    l
  ), y = qi(
    E.prevProfile,
    E.prevMetrics,
    h,
    null
  ));
  const L = qi(t, j, h, E), S = U.layoutLock && U.layoutLock !== "auto" ? U.layoutLock : Cn(t, j, E), _ = U.waveLock && U.waveLock !== "auto" ? U.waveLock : eo(S, j, E), X = E.mode === "debut" && (S === "boss_rift" || j.threat >= 82) || E.mode === "change" && (E.primaryKind === "camp_flip" || E.primaryKind === "role_evolve"), V = {
    debut: t.isEnemy ? j.threat >= 82 ? "BOSS" : "HOSTILE" : /友方|同伴|盟友|\bally\b/i.test(t.camp) ? "ALLY" : "RECORD",
    camp_flip: t.isEnemy ? "BETRAY" : "ALLIED",
    role_evolve: "EVOLVE",
    status_shift: E.isRecovery ? "RECOVER" : k.poseState === "downed" ? "DOWN" : "WOUND",
    relation_shift: "BOND",
    panel_upgrade: "UPGRADE"
  }, q = E.mode === "change" && E.primaryKind ? V[E.primaryKind] || "SHIFT" : V.debut, x = E.mode === "change" ? `CHAR // ${String(E.primaryKind || "SHIFT").toUpperCase()}` : `CHAR // ${S === "boss_rift" ? "MENACE" : t.isEnemy ? "HOSTILE" : "ENTRY"}`, P = E.mode === "change", H = P ? [
    { phase: "prev_hold", startMs: 0, endMs: 420, label: "旧态站场" },
    {
      phase: "shift_peak",
      startMs: 420,
      endMs: 740,
      label: "形态/阵营蜕变",
      hitStopMs: X ? 68 : 42,
      frameBreak: X
    },
    { phase: "settled", startMs: 740, endMs: 1850, label: "新态定格落章", sealAtMs: 880 }
  ] : [
    { phase: "entry_drop", startMs: 0, endMs: 340, label: "骨骼跃入落地" },
    {
      phase: "pose_strike",
      startMs: 340,
      endMs: 620,
      label: "亮武定格",
      hitStopMs: X ? 72 : 32,
      frameBreak: X
    },
    { phase: "settled", startMs: 620, endMs: 1650, label: "厚牌展开落章", sealAtMs: 720 }
  ];
  return {
    context: {
      floorId: typeof W.floorId == "number" ? W.floorId : -1,
      kind: "character",
      seed: u,
      geneSeed: w,
      activeWorldPacks: e,
      worldPackLabels: f,
      worldDomain: n,
      worldDomainLabel: o,
      biome: D != null && D.biome && D.biome !== "auto" ? D.biome : r.biome === "auto" ? "town" : r.biome,
      indoor: r.indoor,
      atmo: r.atmo === "auto" ? t.isEnemy && j.threat >= 80 || (D == null ? void 0 : D.dangerLevel) === "danger" ? "war" : "night" : r.atmo,
      weather: D != null && D.weather && D.weather !== "auto" ? D.weather : r.weather === "auto" ? t.isEnemy && j.threat >= 80 ? "embers" : "dust" : r.weather,
      loc: c,
      locSummary: s,
      time: g
    },
    roster: {
      character: {
        ...t,
        metrics: j,
        traits: $,
        spriteDna: k,
        toneKey: L,
        stageVariant: S,
        waveform: _,
        sealText: q,
        badgeText: x
      }
    },
    timeline: {
      mode: E.mode,
      beatMs: P ? 620 : 550,
      durationMs: P ? 1850 : 1650,
      events: H
    },
    delta: {
      characterDiff: {
        mode: E.mode,
        isBaselineLost: E.isBaselineLost,
        primaryKind: E.primaryKind,
        isRecovery: E.isRecovery,
        changeKinds: E.changeKinds,
        changes: E.changes,
        prevSpriteDna: R,
        prevToneKey: y,
        prevCamp: ((J = E.prevProfile) == null ? void 0 : J.camp) || "",
        prevRole: ((C = E.prevProfile) == null ? void 0 : C.role) || ""
      }
    },
    control: {
      parserVersion: ml,
      engineVersion: zt,
      paletteId: l.prefs.paletteId,
      perfTier: l.prefs.perfTier,
      playbackSpeed: typeof U.playbackSpeed == "number" ? U.playbackSpeed : 1,
      enableFrameBreak: typeof U.enableFrameBreak == "boolean" ? U.enableFrameBreak : !l.prefs.reduceMotion,
      cqColorMode: U.cqColorMode || "cq_orig",
      outlineMode: U.outlineMode || "auto",
      outlineRatio: typeof U.outlineRatio == "number" ? l.clamp(U.outlineRatio, 0.1, 0.4) : 0.2,
      animPreset: U.animPreset || "theater",
      plaquePreview: !!U.plaquePreview,
      customRig: U.customRig || null,
      dnaLock: N,
      layoutLock: U.layoutLock || "auto",
      waveLock: U.waveLock || "auto"
    }
  };
}
function Rl(a, l, d) {
  return {
    PARSER_VER: ml,
    parsePanelMetrics: (M) => wi(M, a.clamp),
    decodeSpriteDna: (M, A, O, W, Y) => ui(M, A, O, W, Y, a),
    normalizeCharacterScene: (M) => io(M, a, l, d)
  };
}
function bl(a) {
  try {
    const l = a.getEnabledPackIds();
    if (Array.isArray(l) && l.length > 0 && l[0]) return String(l[0]);
  } catch {
  }
  return "";
}
function lo(a, l, d, M) {
  if (!M) return null;
  try {
    const A = String(a || "").trim(), O = ei(A) || A;
    if (!A && !O) return null;
    const W = l || bl(d), Y = O && O !== A ? [O, A] : [O || A];
    if (typeof M.getSpriteToken == "function") {
      if (W)
        for (const U of Y) {
          const Q = M.getSpriteToken(`${W}::${U}`);
          if (Q) return Q;
        }
      for (const U of Y) {
        const Q = M.getSpriteToken(U);
        if (Q) return Q;
      }
    }
    const G = M.listSpriteTokens();
    if (!Array.isArray(G) || G.length === 0) return null;
    const F = (U) => {
      for (const Q of G)
        if (Q.id === U || Q.name === U || Array.isArray(Q.aliases) && Q.aliases.includes(U)) return Q;
      return null;
    };
    if (W)
      for (const U of Y) {
        const Q = F(`${W}::${U}`);
        if (Q) return Q;
      }
    for (const U of Y) {
      const Q = F(U);
      if (Q) return Q;
    }
    return null;
  } catch {
    return null;
  }
}
function ti(a, l, d, M) {
  function A() {
    return bl(l);
  }
  function O(Y, G = "") {
    return lo(Y, G, l, d);
  }
  function W(Y, G = {}) {
    if (!Y) return { used: "none" };
    const F = String(G.name || "Hero").trim(), U = Math.round(G.cx ?? 48), Q = Math.round(G.cy ?? 60), B = Math.max(1, Number(G.scale || 1)), z = G.facing === -1 ? -1 : 1, t = String(G.pose || "idle"), Z = Number(G.tSec || 0), j = G.pal || a.getPal(), $ = G.toneKey || "GOLD", K = a.getTone(j, $), h = String(G.archetype || "human"), i = Number(G.seed || a.hash32(F)), e = G.scopeId || A(), f = Math.round((G.maxDrawW || 30) * B), o = Math.round((G.maxDrawH || 32) * B), n = !!G.hdMain || o >= 44, I = Math.max(1, Math.round(G.renderP || (n ? 4 : 2))), D = G.integerSnap !== void 0 ? !!G.integerSnap : n, m = G.safeRect || null, T = n ? 2 : 1, c = t === "victory" ? -Math.round(Math.abs(Math.sin(Z * 7.5)) * 3 * T) : t === "walk" ? -Math.round(Math.abs(Math.sin(Z * 9)) * 1.5 * T) : 0, s = t === "hurt" ? Math.round(Math.sin(Z * 18) * 2 * T) : 0, r = {
      idle: "idle",
      walk: "idle",
      cast: "attack",
      victory: "float",
      hurt: "hit"
    }[t] || "idle", u = O(F, e);
    if (M)
      try {
        const _ = {
          seed: i,
          archetype: h,
          arch: h,
          poseState: t === "victory" ? "float" : "stand"
        }, X = {
          tSec: Z,
          phase: r,
          breath: Math.sin(Z * 4.2) > 0,
          strikeKick: t === "cast" ? 0.65 : 0,
          landSquash: 0,
          animPreset: t === "victory" ? "float" : "idle"
        };
        return M.drawRigOnMainCtx(
          Y,
          _,
          U + s,
          Q + c,
          j,
          K,
          $,
          X,
          {
            customRig: u != null && u.rig ? u.rig : null,
            maxDrawW: f,
            maxDrawH: o,
            renderP: I,
            integerSnap: D,
            safeRect: m,
            flipX: z === -1,
            outlineMode: "cq02",
            cqColorMode: G.cqColorMode || (n ? "cq_orig" : "mvu"),
            hitFlash: t === "hurt" && Math.sin(Z * 24) > 0.4
          }
        ), { used: u != null && u.rig ? "sprite_bank_rig" : "cq_proc_rig", scopeId: e };
      } catch {
      }
    const w = n ? Math.max(1, Math.min(3, Math.floor(Math.min(f, o) / 26) || 2)) : 1, E = 20, b = (E + 6) * w, N = (E + 8) * w;
    let p = U + s, k = Q + c;
    if (m && a.isObj(m)) {
      const _ = Number.isFinite(Number(m.x0)) ? Number(m.x0) : 0, X = Number.isFinite(Number(m.y0)) ? Number(m.y0) : 0, V = Number.isFinite(Number(m.x1)) ? Number(m.x1) : _ + b, q = Number.isFinite(Number(m.y1)) ? Number(m.y1) : X + N;
      p = a.clamp(
        p,
        _ + Math.ceil(b * 0.5),
        Math.max(_ + Math.ceil(b * 0.5), V - Math.ceil(b * 0.5))
      ), k = a.clamp(
        k,
        X + Math.ceil(N * 0.85),
        Math.max(X + Math.ceil(N * 0.85), q)
      );
    }
    const R = Math.round(p / w - E / 2), y = Math.round(k / w - E * 0.82), L = (Number(i) || 1) >>> 0, S = {
      shoulder: L % 8,
      head: (L >>> 3) % 12,
      glint: (L >>> 7) % 7,
      prop: (L >>> 10) % 6
    };
    return Y.save(), Y.imageSmoothingEnabled = !1, w !== 1 && Y.scale(w, w), a.drawBeveledCard(Y, R - 3, y - 3, E + 6, E + 8, j, K, {
      active: t === "victory"
    }), a.drawPortrait20(
      Y,
      S,
      R,
      y,
      z === -1,
      j,
      K,
      { breath: Math.sin(Z * 4.2) > 0 },
      h
    ), Y.restore(), { used: "portrait20_fallback", scopeId: e };
  }
  return {
    resolveActiveScopeId: A,
    resolveBankEntry: O,
    drawActorToken: W
  };
}
const no = "3.1.0-pure-cq-lazy";
function Ji(a) {
  return a === "none" || a === "cq02" || a === "px1" || a === "selout" || a === "rim";
}
function oo(a) {
  return structuredClone(a);
}
function ii(a, l, d) {
  const M = Rl(a, l);
  let A = null, O = null, W = null, Y = 0, G = 0, F = null;
  const U = /* @__PURE__ */ new Map();
  function Q() {
    return A || (A = Mi()), A;
  }
  function B(c, s) {
    return O || (O = a.createOffscreen(c, s)), O && (O.width !== c || O.height !== s) && (O.width = c, O.height = s), O;
  }
  function z() {
    if (a.releaseCanvas(O), a.releaseCanvas(F), O = null, W = null, Y = 0, G = 0, F = null, A)
      try {
        A.clearCache();
      } catch {
      }
  }
  function t(c, s, g, r, u, w, E, b, N = {}) {
    const p = Q(), { rig: k, paletteOverride: R } = Ni(s, u, w, E, {
      cqColorMode: N.cqColorMode || "cq_orig",
      customRig: N.customRig || null,
      blinking: !!b.blinking,
      scanStep: b.scanStep || 0
    }), y = jl(k, b, s ?? {}), L = N.perfTier || a.prefs.perfTier, S = N.renderP || (L === "eco" ? 2 : 4);
    let _ = N.outlineMode && N.outlineMode !== "auto" && Ji(N.outlineMode) ? N.outlineMode : Ji(k.outlineMode) ? k.outlineMode : "none", X = N.outlineColor || void 0;
    N.rimHex && _ !== "rim" && (_ = "rim", X = N.rimHex);
    const V = typeof N.outlineRatio == "number" ? N.outlineRatio : k.outlineRatio || 0.2;
    let q = R;
    if (N.hitFlash) {
      q = {};
      for (const Me of Object.keys(y.palette || {}))
        q[Me] = u.K3;
    }
    const x = p.renderToBuffer(y, {
      pixelScale: S,
      paletteOverride: q,
      outlineMode: _,
      outlineRatio: V,
      outlineColor: X
    }), P = !!(x.bbox && x.bbox.maxY >= x.bbox.minY), H = B(x.width, x.height);
    if (!H || !c)
      return {
        rig: y,
        outlineMode: _,
        width: x.width,
        height: x.height,
        bbox: x.bbox,
        hasPixels: P
      };
    const J = H.getContext("2d");
    if (!J)
      return {
        rig: y,
        outlineMode: _,
        width: x.width,
        height: x.height,
        bbox: x.bbox,
        hasPixels: P
      };
    (!W || Y !== x.width || G !== x.height) && (W = J.createImageData(x.width, x.height), Y = x.width, G = x.height), W.data.set(x.data), J.putImageData(W, 0, 0);
    const C = N.maxDrawH || 74, ie = N.maxDrawW || 86, v = Math.min(C / (y.stageH || 32), ie / (y.stageW || 32)), ee = C <= 44 || ie <= 44 ? 1 : 1.5;
    let oe;
    if (N.integerSnap !== !1 && v >= 1) {
      const Me = Math.min(3, Math.floor(v));
      oe = Me >= 2 && Me / v >= 0.72 ? Me : Math.max(ee, Math.min(2.6, Math.round(v * 2) / 2));
    } else
      oe = Math.max(ee, Math.min(2.6, Math.round(v * 2) / 2));
    const ce = Math.round(x.width / S * oe), ne = Math.round(x.height / S * oe), fe = P ? (x.bbox.maxY + 1) / x.height : 0.92, Re = P ? (x.bbox.minX + x.bbox.maxX) * 0.5 / x.width : 0.5;
    let Ke = Math.round(g - ce * Re), he = Math.round(r - ne * fe);
    if (N.safeRect && a.isObj(N.safeRect)) {
      const Me = N.safeRect, ue = Number.isFinite(Number(Me.x0)) ? Number(Me.x0) : 0, ye = Number.isFinite(Number(Me.y0)) ? Number(Me.y0) : 0, _e = Number.isFinite(Number(Me.x1)) ? Number(Me.x1) : ue + ce, te = Number.isFinite(Number(Me.y1)) ? Number(Me.y1) : ye + ne;
      Ke = _e - ue >= ce ? a.clamp(Ke, ue, _e - ce) : Math.round((ue + _e - ce) * 0.5), he = te - ye >= ne ? a.clamp(he, ye, te - ne) : Math.round((ye + te - ne) * 0.5);
    }
    return c.save(), c.imageSmoothingEnabled = !1, N.flipX ? (c.translate(Ke + ce, he), c.scale(-1, 1), c.drawImage(H, 0, 0, x.width, x.height, 0, 0, ce, ne)) : c.drawImage(H, 0, 0, x.width, x.height, Ke, he, ce, ne), c.restore(), {
      rig: y,
      outlineMode: _,
      width: ce,
      height: ne,
      dx: Ke,
      dy: he,
      bbox: x.bbox,
      hasPixels: P
    };
  }
  function Z(c, s, g, r, u, w, E = {}) {
    var V;
    const b = Number.isFinite(Number(E.maxW)) ? Number(E.maxW) : 42, N = Number.isFinite(Number(E.maxH)) ? Number(E.maxH) : 46, p = a.clamp(Math.round(b), 28, 42), k = a.clamp(Math.round(N), 32, 46), R = w ? p < 36 ? 2 : 3 : 0, y = w ? 2 : 0, L = (V = c.canvas) != null && V.width ? c.canvas.width : 240, S = a.clamp(Math.round(s - p / 2) + R, 2, Math.max(2, L - p - 2)), _ = Math.max(2, Math.round(g - k) + y);
    a.drawBeveledCard(c, S, _, p, k, r, u, {
      active: !!E.active,
      hatch: !0
    }), c.fillStyle = u.mid, c.fillRect(S + 2, _ + 2, p - 4, 2);
    const X = typeof E.hpPct == "number" ? E.hpPct : w ? 0.14 : 0.88;
    return a.drawSegmentedBar(c, S + 3, _ + k - 6, p - 6, 4, X, r, {
      segs: 6,
      hiCol: u.hi,
      midCol: u.mid
    }), w && a.drawJaggedLine(
      c,
      S + 5,
      _ + 7,
      S + p - 5,
      _ + k - 9,
      4,
      2,
      77,
      r.RED.mid,
      1
    ), { px: S, py: _, pw: p, ph: k };
  }
  function j(c, s, g, r, u, w, E, b, N, p, k, R = {}) {
    const y = (u == null ? void 0 : u.poseState) === "downed", L = Z(s, w, E, b, N, y, R);
    return {
      paintSpriteOnMain: () => {
        const S = g + (L.px + L.pw * 0.5) * 2, _ = r + (L.py + L.ph - 8) * 2;
        return t(c, u, S, _, b, N, p, k, {
          ...R,
          maxDrawW: (L.pw - 6) * 2,
          maxDrawH: (L.ph - 12) * 2
        });
      }
    };
  }
  function $(c, s, g = {}, r = null) {
    const u = ei(c) || String(c || "").trim();
    if (!u) return !1;
    const w = a.getPal(), E = g.toneKey || "GOLD", b = a.getTone(w, E), N = Ni(s, w, b, E, {
      cqColorMode: g.cqColorMode || "cq_orig",
      customRig: r
    }), p = oo(N.rig), k = g.scopeId ? `${String(g.scopeId).trim()}::${u}` : u, R = {
      id: k,
      name: u,
      aliases: g.aliases ? [...g.aliases] : [],
      rig: p,
      toneKey: E,
      updatedAt: Date.now()
    };
    return d && typeof d.saveSpriteToken == "function" ? (d.saveSpriteToken(k, R), !0) : (U.set(k, {
      key: k,
      name: u,
      scopeId: g.scopeId || "global",
      schema: "MVU_CHAR_TOKEN_V2",
      engineVersion: zt,
      role: g.role || "",
      camp: g.camp || "",
      entry: R
    }), !0);
  }
  function K(c, s = "") {
    const g = String(c || "").trim();
    if (!g) return !1;
    const r = s ? `${String(s).trim()}::${g}` : "";
    return d && typeof d.removeSpriteToken == "function" ? (d.removeSpriteToken(r || g), !0) : !!(r && U.delete(r) || U.delete(g));
  }
  function h(c) {
    return d ? d.listSpriteTokens().map((g) => {
      const r = String(g.id || g.name || ""), u = r.indexOf("::"), w = u > 0 ? r.slice(0, u) : "global";
      return {
        name: String(g.name || r),
        scopeId: w,
        schema: "MVU_CHAR_TOKEN_V2",
        engineVersion: zt,
        role: "",
        camp: ""
      };
    }).filter((g) => !c || g.scopeId === c) : Array.from(U.values()).filter((s) => !c || s.scopeId === c).map((s) => ({
      name: s.name,
      scopeId: s.scopeId,
      schema: s.schema,
      engineVersion: s.engineVersion,
      role: s.role,
      camp: s.camp
    }));
  }
  function i(c, s, g, r, u, w, E, b, N, p, k = 0.85) {
    a.fillBayer(c, 0, r - 8, s, 8, 3, p.dark), a.fillBayer(c, 0, r, s, 9, 4, p.dark), a.fillBayer(c, Math.max(0, b - 24), r - 10, 48, 20, 6, p.dark);
    const R = Math.max(3, Math.round(7 * a.clamp(k, 0.35, 1.35)));
    let y = 2, L = r;
    for (let S = 5; S < s - 2; S += 3) {
      let _ = 0, X = !1;
      const V = Math.abs(S - b), q = V < 24 ? 1 + (1 - V / 24) * 0.55 : 0.72;
      if (u === "MANIC_SPIKE") {
        const P = (S + E * 6) % 15;
        P === 0 ? (_ = -R * q, X = !0) : P === 3 ? (_ = R * 0.85 * q, X = !0) : _ = Math.sin(S * 0.65 + w * 20) * (R * 0.45);
      } else if (u === "SQUARE_DATA") {
        const P = Math.floor((S + E * 4) / 9) % 4;
        _ = (P === 0 ? -0.85 : P === 2 ? 0.7 : 0) * R * q, X = P === 0;
      } else if (u === "RESONANT_SINE") {
        const P = Math.sin(S * 0.22 - w * 7.5) * 0.65 + Math.cos(S * 0.44 + w * 11) * 0.35;
        _ = P * R * q, X = Math.abs(P) > 0.72;
      } else if (u === "GLITCH_NOISE") {
        const P = (S * 19 + E * 23) % 15 - 7;
        _ = P / 7 * R * q, X = Math.abs(P) > 5;
      } else {
        const P = (S + E * 3) % 24;
        P === 0 ? (_ = -R * q, X = !0) : P === 3 ? (_ = R * 0.68 * q, X = !0) : _ = Math.sin(S * 0.3 + w * 8) * (R * 0.24);
      }
      const x = a.clamp(Math.round(r + _), 6, g - 6);
      a.drawPxLine(c, y, L + 1, S, x + 1, p.dark, 1), a.drawPxLine(c, y, L, S, x, X ? N.K3 : p.hi, 1), y = S, L = x;
    }
  }
  function e(c, s, g, r, u, w, E, b, N = 1) {
    if (w <= 0 || w >= 1) return;
    const p = a.makeRng(E ^ 7805354), k = a.clamp(Number(N) || 1, 0.56, 1), R = a.clamp(
      Math.round(r),
      Math.min(18, Math.round(s * 0.2)),
      Math.max(18, s - 18)
    ), y = a.clamp(
      Math.round(u),
      Math.min(14, Math.round(g * 0.28)),
      Math.max(14, g - 14)
    ), L = 13, S = a.clamp(Math.round(Math.min(s * 0.12, g * 0.28)), 9, 17), _ = Math.hypot(s, g);
    for (let V = 0; V < L; V++) {
      const q = 0.55 + V % 4 * 0.11;
      if (w > q) continue;
      const x = V / L * Math.PI * 2 + (p() - 0.5) * 0.14, P = (V + 1) / L * Math.PI * 2 + (p() - 0.5) * 0.1, H = S + V % 3 * 2, J = a.clamp(Math.round(R + Math.cos(x) * H), 2, s - 2), C = a.clamp(Math.round(y + Math.sin(x) * H), 2, g - 2), ie = a.clamp(Math.round(R + Math.cos(P) * H), 2, s - 2), v = a.clamp(Math.round(y + Math.sin(P) * H), 2, g - 2), ee = Math.round(R + Math.cos(x) * _), oe = Math.round(y + Math.sin(x) * _), ce = Math.round(R + Math.cos(P) * _), ne = Math.round(y + Math.sin(P) * _);
      c.save(), c.beginPath(), c.moveTo(J, C), c.lineTo(ee, oe), c.lineTo(ce, ne), c.lineTo(ie, v), c.closePath(), c.fillStyle = V % 3 === 0 ? b.K1 : b.K0, c.fill(), c.restore(), a.drawPxLine(c, J, C, ee, oe, V % 2 === 0 ? b.K3 : b.K2, 1), a.drawPxLine(c, J, C, ie, v, b.K3, 1);
    }
    const X = a.easeOutExpo(Math.min(1, w * 1.4));
    for (let V = 0; V < 14; V++) {
      const q = V / 14 * Math.PI * 2 + 0.25, x = (8 + X * (20 + V % 4 * 9)) * k, P = a.clamp(Math.round(R + Math.cos(q) * x), 2, s - 4), H = a.clamp(Math.round(y + Math.sin(q) * x * 0.72), 2, g - 4);
      c.fillStyle = b.K0, c.fillRect(P - 1, H - 1, 4, 3), c.fillStyle = V % 2 === 0 ? b.K3 : b.K2, c.fillRect(P, H, 2, 1);
    }
  }
  function f(c, s, g, r, u) {
    if (r <= 0 || r >= 1) return;
    const w = a.easeOutCubic(r), E = [-1, -0.5, 0.5, 1];
    for (let b = 0; b < E.length; b++) {
      const N = E[b] ?? 0, p = Math.round(N * (4 + w * 14)), k = Math.round(-Math.sin(r * Math.PI) * (3 + b % 2 * 3)), R = s + p, y = g + k;
      c.fillStyle = u.K0, c.fillRect(R - 1, y - 1, 4, 4), c.fillStyle = b % 2 === 0 ? u.K3 : u.K2, c.fillRect(R, y, 2, 2);
    }
  }
  function o(c, s, g, r, u, w, E) {
    if (!(!r || r === "none")) {
      if (r === "holy_motes" || r === "arcane_ring")
        for (let b = 0; b < 4; b++) {
          const N = u * 2.2 + b / 4 * Math.PI * 2, p = Math.round(s + Math.cos(N) * 18), k = Math.round(g + Math.sin(N) * 12);
          a.drawSolidDiamond(c, p, k, b % 2 === 0 ? 2 : 1, w, w.K3, E.hi, E.mid);
        }
      else if (r === "dark_sparks")
        for (let b = 0; b < 4; b++) {
          const N = Math.round(s - 14 + (b * 9 + Math.round(Math.sin(u * 4 + b) * 3)) % 28), p = Math.round(g + 14 - (u * 18 + b * 9) % 30);
          c.fillStyle = w.K0, c.fillRect(N - 1, p - 1, 4, 4), c.fillStyle = b % 2 === 0 ? E.mid : w.K2, c.fillRect(N, p, 2, 2);
        }
      else if (r === "dust_gust")
        for (let b = 0; b < 3; b++) {
          const N = Math.round(s - 16 + (u * 24 + b * 11) % 32), p = Math.round(g + 14 - b % 2 * 3);
          c.fillStyle = w.K0, c.fillRect(N - 1, p - 1, 4, 3), c.fillStyle = w.K2, c.fillRect(N, p, 2, 1);
        }
    }
  }
  function n(c, s, g, r) {
    return M.normalizeCharacterScene({
      parsed: s,
      scene: g,
      floorCtx: r,
      statData: (r == null ? void 0 : r.statData) || (r == null ? void 0 : r.rawStat) || (g == null ? void 0 : g.statData) || null,
      prevStat: (r == null ? void 0 : r.prevStat) || (r == null ? void 0 : r.prevStatData) || (g == null ? void 0 : g.prevStat) || null,
      prevParsed: (g == null ? void 0 : g.prevParsed) || (r == null ? void 0 : r.prevParsed) || null,
      controlOverrides: (g == null ? void 0 : g.controlOverrides) || {}
    });
  }
  function I(c) {
    var s;
    return ((s = c == null ? void 0 : c.timeline) == null ? void 0 : s.durationMs) || 1650;
  }
  function D(c, s) {
    var r, u;
    const g = ((u = (r = c == null ? void 0 : c.delta) == null ? void 0 : r.characterDiff) == null ? void 0 : u.mode) === "change";
    return Math.min(s - 80, g ? 1020 : 840);
  }
  function m(c) {
    var r;
    const s = [], g = ((r = c == null ? void 0 : c.timeline) == null ? void 0 : r.events) || [];
    for (let u = 0; u < g.length; u++) {
      const w = g[u];
      w != null && w.hitStopMs && w.hitStopMs > 0 && s.push({ id: `ch_stop_${u}`, atMs: w.startMs, stopMs: w.hitStopMs, invMs: 0 });
    }
    return s;
  }
  function T(c, s, g, r, u, w, E) {
    const { w: b, h: N } = g, p = l.getEffectivePalette((E == null ? void 0 : E.pal) || a.getPal()), k = w.roster.character, R = w.delta.characterDiff, y = w.context, L = w.control, S = R.mode === "change", _ = s.width, X = s.height, V = s.getContext("2d", { alpha: !1 });
    if (!V)
      return {
        simMs: r,
        durMs: u,
        phase: S ? "changed" : "debut",
        activeToneKey: k.toneKey,
        dna: k.spriteDna,
        outlineMode: L.outlineMode
      };
    V.imageSmoothingEnabled = !1;
    const q = (E == null ? void 0 : E.metrics) || a.computeStageMetrics(b, N, _, X), x = q.safeBox, P = r * 1e-3, H = Math.floor(r / 90), J = 420, C = S && r < J && !!R.prevSpriteDna, ie = C && R.prevSpriteDna ? R.prevSpriteDna : k.spriteDna, v = C && R.prevToneKey || k.toneKey, ee = a.getTone(p, v), oe = a.getBakedBg(
      _,
      X,
      y.biome,
      y.atmo,
      y.indoor,
      y.seed,
      p,
      (E == null ? void 0 : E.paletteId) || a.prefs.paletteId
    );
    oe ? V.drawImage(oe, 0, 0) : (V.fillStyle = p.K0, V.fillRect(0, 0, _, X));
    const ce = Math.round(X * 0.44), ne = Math.max(
      x.x0 + 14,
      Math.round(_ * (q.isCompact ? 0.21 : 0.23))
    ), fe = Math.min(X - 5, x.y1);
    i(
      V,
      _,
      X,
      ce,
      k.waveform,
      P,
      H,
      ne,
      p,
      ee,
      S && r >= 380 && r <= 760 ? 1.25 : 0.88
    );
    let Re = 0, Ke = 0, he = ne, Me = fe, ue = 0, ye = 0, _e = null, te = !1;
    if (S)
      if (r >= 320 && r < J) {
        Re = H % 2 === 0 ? -1 : 1;
        const Ee = (r - 320) / (J - 320);
        for (let Te = 0; Te < 4; Te++) {
          const Je = Te / 4 * Math.PI * 2 + Ee * 2.2, at = Math.round(18 * q.scale * (1 - Ee));
          a.drawSolidDiamond(
            V,
            ne + Math.cos(Je) * at,
            fe - 16 + Math.sin(Je) * at * 0.7,
            2,
            p,
            p.K3,
            ee.hi,
            ee.mid
          );
        }
      } else if (r >= J && r <= 780) {
        const Ee = (r - J) / 360;
        te = r < J + 55, _e = ee.hi, ue = R.primaryKind === "status_shift" && !R.isRecovery ? 0 : Math.sin(Math.min(1, Ee) * Math.PI), a.drawShockRing(
          V,
          ne,
          fe - 15,
          Math.round(20 * q.scale),
          Math.round(9 * q.scale),
          Ee,
          p,
          ee
        ), (R.primaryKind === "camp_flip" || R.primaryKind === "role_evolve") && (Re = Math.round(Math.sin(r * 0.6) * 2.2 * q.scale * (1 - Ee)));
      } else r > 780 && (R.primaryKind === "role_evolve" || R.primaryKind === "camp_flip") && (_e = ee.mid);
    else {
      const Ee = a.clamp(r / 280, 0, 1), Te = a.easeOutCubic(Ee), Je = Math.min(
        Math.round(22 * q.scale),
        Math.max(5, ne - x.x0 - 4)
      ), at = Math.round(10 * q.scale);
      if (he = a.clamp(
        Math.round(ne - (1 - Te) * Je),
        x.x0 + 6,
        x.x1 - 6
      ), Me = Math.max(
        x.y0 + 12,
        Math.round(fe - Math.sin(Ee * Math.PI) * at)
      ), r >= 260 && r <= 370 ? (ye = Math.sin((r - 260) / 110 * Math.PI), f(V, ne, fe, (r - 260) / 260, p)) : r > 370 && r < 540 && f(V, ne, fe, (r - 260) / 280, p), r >= 340 && r <= 760) {
        const yt = (r - 340) / 420;
        ue = Math.sin(Math.min(1, yt) * Math.PI), (k.stageVariant === "boss_rift" || k.metrics.threat >= 78) && (_e = ee.hi);
      }
      if (r >= 340 && r <= 490 && k.stageVariant === "boss_rift") {
        const yt = 1 - (r - 340) / 150;
        Re = Math.round(Math.sin(r * 0.55) * 2.2 * q.scale * yt), Ke = Math.round(1.2 * q.scale * yt);
      }
    }
    const se = {
      tSec: P,
      scanStep: Math.floor(r / 110),
      blinking: r % 3200 > 3060,
      strikeKick: ue,
      landSquash: ye,
      animPreset: L.animPreset || "theater"
    };
    V.fillStyle = p.K0, V.fillRect(Math.max(1, he - 12), fe - 1, 24, 3), V.fillStyle = p.K1, V.fillRect(Math.max(2, he - 9), fe, 18, 1), o(V, he, Me - 16, ie.auraSlot, P, p, ee);
    const re = _ * 2, ae = X * 2, Se = Math.floor((b - re) / 2), de = Math.floor((N - ae) / 2), ge = {
      x0: Se + 2,
      y0: de + 2,
      x1: Se + re - 2,
      y1: de + ae - 2
    }, we = {
      cqColorMode: L.cqColorMode,
      outlineMode: L.outlineMode,
      outlineRatio: L.outlineRatio,
      customRig: C ? null : L.customRig,
      rimHex: _e,
      hitFlash: te,
      perfTier: L.perfTier,
      integerSnap: !0,
      safeRect: ge
    };
    let De = null;
    L.plaquePreview && (De = j(
      c,
      V,
      Se,
      de,
      ie,
      he,
      fe,
      p,
      ee,
      v,
      se,
      {
        ...we,
        maxW: Math.min(42, Math.round(_ * 0.28)),
        maxH: Math.min(46, X - 6),
        active: !C,
        hpPct: k.metrics.isCivilian ? 1 : a.clamp(k.metrics.hp / Math.max(20, k.metrics.hp), 0.15, 1)
      }
    ));
    const Ae = Math.max(
      ne + (q.isCompact ? 18 : 22),
      Math.round(_ * (q.isCompact ? 0.42 : 0.45))
    ), Le = Math.max(52, _ - Ae - 4), Pe = 4, $e = Math.max(36, X - 8), Ne = a.easeOutCubic(a.clamp((r - 100) / 240, 0, 1)), Ve = Math.min(18, Math.round(Le * 0.24)), Ie = Math.round(Ae + (1 - Ne) * Ve), Ge = $e < 44 ? 8 : 10, Ye = $e < 44 ? 7 : 8, xe = Pe + $e - Ye - 2, Pt = Math.min(
      xe - 6,
      Pe + Ge + Math.max(10, Math.round((xe - (Pe + Ge)) * 0.56))
    ), Kt = Le >= 82 && $e >= 46;
    a.drawBeveledCard(V, Ie, Pe, Le, $e, p, ee, {
      active: S && r >= J || k.stageVariant === "boss_rift",
      hatch: !0
    }), V.fillStyle = ee.mid, V.fillRect(Ie + 2, Pe + 2, Le - 4, Ge), V.fillStyle = ee.hi, V.fillRect(Ie + 2, Pe + 2 + Ge, Le - 4, 1), Kt && a.drawMatrix16(
      V,
      k.spriteDna.iconKey,
      Ie + Le - 18,
      Pe + Ge + 4,
      p,
      ee,
      1
    );
    const ze = Math.max(24, Le - (Kt ? 24 : 10)), ut = k.metrics.isCivilian ? 0.35 : a.clamp(k.metrics.threat / 100, 0.2, 1);
    a.drawSegmentedBar(V, Ie + 4, Pt, ze, 5, ut * Ne, p, {
      segs: q.isCompact ? 6 : 8,
      hiCol: ee.hi,
      midCol: ee.mid
    }), V.fillStyle = p.K0, V.fillRect(Ie + 3, xe, Le - 6, Ye), V.fillStyle = ee.dark, V.fillRect(Ie + 3, xe, Le - 6, 1);
    const pt = (w.timeline.events || []).find((Ee) => typeof Ee.sealAtMs == "number");
    if (pt && typeof pt.sealAtMs == "number" && r >= pt.sealAtMs) {
      const Ee = a.clamp(Ie + Le - 18, Ie + 16, _ - 14), Te = Math.min(xe - 6, Pe + Ge + 10);
      a.drawPixelSeal(
        V,
        k.sealText,
        Ee,
        Te,
        a.clamp((r - pt.sealAtMs) / 220, 0, 1),
        p,
        ee
      );
    }
    a.drawWeather(V, _, X, y.weather, P, y.seed, p, L.perfTier), c.save(), c.fillStyle = p.K0, c.fillRect(0, 0, b, N), c.translate(Re * 2, Ke * 2), c.imageSmoothingEnabled = !1, c.drawImage(s, 0, 0, _, X, Se, de, re, ae);
    let mt = null;
    if (De)
      mt = De.paintSpriteOnMain();
    else {
      const Ee = Math.max(36, Math.round((Ae - 4) * 2));
      mt = t(
        c,
        ie,
        Se + he * 2,
        de + Me * 2,
        p,
        ee,
        v,
        se,
        {
          ...we,
          maxDrawH: Math.round(N * 0.76),
          maxDrawW: Math.min(Math.round(b * 0.36), Ee)
        }
      );
    }
    const bt = (w.timeline.events || []).find((Ee) => Ee.frameBreak);
    if (bt && L.enableFrameBreak && r >= bt.startMs && r <= bt.startMs + 340 && (F || (F = a.createOffscreen(_, X)), F)) {
      (F.width !== _ || F.height !== X) && (F.width = _, F.height = X);
      const Ee = F.getContext("2d");
      Ee && (Ee.clearRect(0, 0, _, X), Ee.imageSmoothingEnabled = !1, e(
        Ee,
        _,
        X,
        ne,
        fe - 14,
        (r - bt.startMs) / 340,
        y.seed,
        p,
        q.scale
      ), c.drawImage(F, 0, 0, _, X, Se, de, re, ae));
    }
    c.restore(), c.save(), c.translate(Re, Ke);
    const ve = Math.max(76, Math.floor(b * (q.isCompact ? 0.44 : 0.52)));
    if (a.drawCornerBadge(
      c,
      L.plaquePreview ? "TOKEN // CQ2.1" : k.badgeText,
      p,
      ee,
      ve
    ), Ne > 0.35) {
      const Ee = Se + (Ie + 4) * 2, Te = Math.max(44, (Le - 8) * 2), Je = k.coreName || k.target, at = C && R.prevRole || k.role, yt = de + (Pe + 2 + Ge * 0.5) * 2, ft = de + (Pe + Ge + Math.max(6, Math.round((Pt - (Pe + Ge)) * 0.52))) * 2;
      c.fillStyle = p.K0, c.font = (q.isCompact ? "900 10.5px" : "900 12px") + ' "JetBrains Mono","PingFang SC",monospace', c.textAlign = "left", c.textBaseline = "middle", c.fillText(Je.slice(0, 8), Ee, yt, Math.max(44, Te * 0.56)), c.font = `${q.isCompact ? "800 8px" : "800 9px"} "JetBrains Mono","PingFang SC",monospace`, c.textAlign = "right", c.fillText(at.slice(0, 8), Ee + Te, yt + 0.5, Math.max(36, Te * 0.42));
      const Et = k.metrics.statPills.length > 0 ? `[${C ? R.prevCamp : k.camp}] ${k.metrics.statPills.join(" · ")}` : `[${C ? R.prevCamp : k.camp}] ${k.traits.personality || k.panel || "档案记录"}`;
      a.drawComicText(
        c,
        Et,
        Ee,
        ft,
        p.K3,
        p.K0,
        "left",
        `${q.isCompact ? "800 8px" : "800 9px"} "JetBrains Mono","PingFang SC",monospace`,
        1.8,
        Math.max(36, Te - (Kt ? 32 : 8))
      );
      let St = "";
      if (S && r >= J && R.changes.length > 0) {
        const Mt = R.changes[0];
        Mt && (St = `${Mt.field}: ${Mt.prev} → ${Mt.cur}`);
      } else k.traits.quote ? St = `“${k.traits.quote}”` : St = (k.keywords || []).slice(0, 3).join(" · ") || y.loc;
      a.drawComicText(
        c,
        St,
        Ee + 1,
        de + (xe + Ye * 0.5) * 2,
        ee.hi,
        p.K0,
        "left",
        `${q.isCompact ? "800 8px" : "800 8.5px"} "JetBrains Mono","PingFang SC",monospace`,
        1.6,
        Math.max(36, Te - 4)
      );
    }
    return c.restore(), {
      simMs: r,
      durMs: u,
      phase: C ? "prev_hold" : S ? "changed" : "debut",
      activeToneKey: v,
      dna: ie,
      outlineMode: (mt == null ? void 0 : mt.outlineMode) || L.outlineMode
    };
  }
  return {
    RENDERER_VER: no,
    get ENGINE_VER() {
      return zt;
    },
    normalizeData: n,
    getDurationMs: I,
    getPreviewMs: D,
    getTriggers: m,
    renderFrame: T,
    drawRigOnMainCtx: t,
    renderBattlePlaque: j,
    registerToSpriteBank: $,
    removeFromSpriteBank: K,
    listSpriteBank: h,
    releaseSpriteCache: z,
    clearCache: z
  };
}
const ao = "1.0.0-noncombat-atomic";
function so(a, l = null) {
  const d = qe(a) ? a : {}, M = Array.isArray(d.rawLines) ? d.rawLines : [], A = !!d.isSettlement, O = M.length > 0 && /^类型[:：]\s*结算/.test(String(M[0] ?? "").trim());
  if (!A && !O) return null;
  const W = [];
  let Y = String(d.topic ?? "").trim();
  for (const B of M)
    for (const z of String(B ?? "").split(/[|｜]/).map((t) => t.trim()).filter(Boolean)) {
      const t = z.search(/[:：]/);
      if (t <= 0) continue;
      const Z = z.slice(0, t).trim(), j = z.slice(t + 1).trim();
      if (Z !== "类型") {
        if (Z === "项目" && !Y) {
          Y = j;
          continue;
        }
        W.push({ k: Z, v: j });
      }
    }
  const G = Array.isArray(d.changes) ? d.changes.map((B) => String(B ?? "").trim()).filter(Boolean) : [], F = Array.isArray(d.rules) ? d.rules.map((B) => String(B ?? "").trim()).filter(Boolean) : [], U = String(d.settlement ?? "").trim();
  if (W.length === 0) {
    for (const B of G) W.push({ k: "变动", v: B });
    for (const B of F) W.push({ k: "规则", v: B });
    d.effect && W.push({ k: "效果", v: String(d.effect).trim() }), U && W.push({ k: "结算", v: U });
  }
  const Q = !!(l != null && l.__mvu_turn_delta);
  return {
    isSettlement: !0,
    topic: Y || "事件结算",
    rows: W,
    rawLines: M,
    changes: G,
    rules: F,
    settlement: U,
    hasTurnDelta: Q
  };
}
function ro(a, l = null) {
  const d = l == null ? void 0 : l.__mvu_turn_delta, M = qe(a) && (a.mode !== void 0 || a.expDelta !== void 0 || a.goldDelta !== void 0 || a.levelUp !== void 0 || a.itemsGained !== void 0) ? a : qe(d) ? d : {}, A = M.levelUp, O = qe(A) ? {
    fromLvl: me(A.fromLvl, 1),
    toLvl: me(A.toLvl, 2),
    pb: me(A.pb, 2),
    hpGain: me(A.hpGain, 0),
    mpGain: me(A.mpGain, 0),
    grantedItems: Array.isArray(A.grantedItems) ? A.grantedItems : []
  } : null, W = M.mode === "lvup" || O ? "lvup" : "loot", Y = Array.isArray(M.itemsGained) ? M.itemsGained.map((F) => ({
    name: String(qe(F) ? F.name ?? "" : F ?? "").trim(),
    delta: me(qe(F) ? F.delta : 1, 1)
  })).filter((F) => F.name) : [], G = Array.isArray(M.itemsLost) ? M.itemsLost.map((F) => ({
    name: String(qe(F) ? F.name ?? "" : F ?? "").trim(),
    delta: me(qe(F) ? F.delta : -1, -1)
  })).filter((F) => F.name) : [];
  return {
    mode: W,
    title: String(M.title || (W === "lvup" ? "等级提升" : "战利品结算")).trim(),
    expDelta: me(M.expDelta, 0),
    goldDelta: me(M.goldDelta, 0),
    itemsGained: Y,
    itemsLost: G,
    levelUp: O,
    curExp: me(M.curExp, 0),
    curGold: me(M.curGold, 0),
    lvl: me(M.lvl, (O == null ? void 0 : O.toLvl) || 1)
  };
}
function pl(a, l) {
  return a ? a.kind === "crisis" ? {
    ...l,
    kind: "crisis",
    crisisDiff: {
      base: a.metricLabel || a.title,
      cur: a.current,
      max: a.max,
      prev: a.previous
    }
  } : a.kind === "rest" ? {
    ...l,
    kind: "rest",
    restDiff: {
      hpUp: a.hpRecovered,
      mpUp: a.mpRecovered,
      clearedDebuff: a.clearedDebuffs,
      allies: [...a.allies]
    }
  } : a.kind === "quest" ? {
    ...l,
    kind: "quest",
    questDiff: {
      op: a.op,
      title: a.title,
      sub: a.subtitle,
      stamp: a.stamp
    }
  } : {
    ...l,
    kind: "location",
    locDiff: {
      curLoc: a.currentLocation,
      prevLoc: a.previousLocation,
      locSummary: a.locationSummary ?? ""
    }
  } : l;
}
function co(a, l, d = {}) {
  const M = !!d.isBaselineLost, A = !!d.hasMainTheater, O = {
    isBaselineLost: M,
    hasMainTheater: A,
    kind: null,
    crisisDiff: null,
    restDiff: null,
    questDiff: null,
    locDiff: null
  };
  if (M || !qe(a) || !qe(l)) return O;
  if (d.projectionAdapter) {
    const i = d.projectionAdapter.detectVignetteSignal(a, l, {
      isBaselineLost: M,
      hasMainTheater: A
    });
    return pl(i, O);
  }
  const W = qe(a.主角) ? a.主角 : {}, Y = qe(l.主角) ? l.主角 : {};
  let G = null;
  for (const [i, e] of Object.entries(W)) {
    if (!/底线/.test(i)) continue;
    const f = String(e ?? "").match(/(-?\d+)\s*\/\s*(\d+)/), o = String(Y[i] ?? "").match(/(-?\d+)\s*\/\s*(\d+)/);
    if (!f) continue;
    const n = me(f[1], 0), I = Math.max(1, me(f[2], 1)), D = o ? me(o[1], n) : I;
    if (n / I <= 0.3 && D / I > 0.3) {
      G = { base: i.replace(/[（(]底线[）)]/g, "").trim() || i, cur: n, max: I, prev: D };
      break;
    }
  }
  if (!G && typeof W.生命值 == "number" && typeof Y.生命值 == "number") {
    const i = Math.max(1, me(W.最大生命值, 20)), e = me(W.生命值, i), f = me(Y.生命值, e);
    e / i <= 0.3 && f / i > 0.3 && (G = { base: "生命值", cur: e, max: i, prev: f });
  }
  if (G) return { ...O, kind: "crisis", crisisDiff: G };
  if (A) return O;
  const F = typeof W.生命值 == "number" && typeof Y.生命值 == "number" ? Math.max(0, me(W.生命值) - me(Y.生命值)) : 0, U = typeof W.魔力值 == "number" && typeof Y.魔力值 == "number" ? Math.max(0, me(W.魔力值) - me(Y.魔力值)) : 0, Q = Qt(l.状态Buff).debuffs.length, B = Qt(a.状态Buff).debuffs.length, z = Math.max(0, Q - B);
  if (F >= 4 || U >= 4 || z > 0) {
    const i = qe(a.角色) ? Object.keys(a.角色).slice(0, 3) : [];
    return { ...O, kind: "rest", restDiff: { hpUp: F, mpUp: U, clearedDebuff: z, allies: i } };
  }
  const t = qe(a.任务) ? a.任务 : {}, Z = qe(l.任务) ? l.任务 : {};
  for (const [i, e] of Object.entries(t)) {
    const f = String(e ?? "").trim(), o = Z[i] !== void 0 ? String(Z[i] ?? "").trim() : null;
    if (o === null)
      return { ...O, kind: "quest", questDiff: { op: "add", title: i, sub: f, stamp: "NEW" } };
    if (o !== f) {
      const n = /完成|达成|结束|已交付/.test(f), I = /失败|放弃|中止/.test(f);
      return {
        ...O,
        kind: "quest",
        questDiff: {
          op: n ? "done" : I ? "fail" : "update",
          title: i,
          sub: f,
          stamp: n ? "DONE" : I ? "FAIL" : "STEP"
        }
      };
    }
  }
  const j = qe(a.环境) ? a.环境 : {}, $ = qe(l.环境) ? l.环境 : {}, K = String(j.地点 ?? "").trim(), h = String($.地点 ?? "").trim();
  return K && h && K !== h ? {
    ...O,
    kind: "location",
    locDiff: {
      curLoc: K,
      prevLoc: h,
      locSummary: String(j.地点简记 || j.场景简记 || "").trim()
    }
  } : O;
}
function fo(a) {
  const l = String(a ?? "");
  return /潜行|匿踪|隐蔽|偷窃|开锁|渗透|暗杀|窃听/.test(l) ? { cat: "stealth", pose: "walk", toneKey: "VIOLET", badge: "STEALTH" } : /交涉|说服|威吓|欺骗|魅惑|谈判|议价|演讲|安抚/.test(l) ? { cat: "social", pose: "cast", toneKey: "GOLD", badge: "SOCIAL" } : /奥术|魔法|仪式|祈祷|解析|符文|感知|灵视|通灵/.test(l) ? { cat: "arcane", pose: "cast", toneKey: "CYAN", badge: "ARCANA" } : /锻造|炼金|修理|拆弹|医疗|包扎|骇入|破解|工程/.test(l) ? { cat: "craft", pose: "cast", toneKey: "GREEN", badge: "CRAFT" } : /察觉|侦查|搜索|追踪|调查|观察|鉴定|聆听/.test(l) ? { cat: "observe", pose: "idle", toneKey: "CYAN", badge: "INVESTIGATE" } : { cat: "athletic", pose: "walk", toneKey: "GOLD", badge: "CHECK" };
}
function _i(a, l, d, M, A, O, W) {
  const Y = A.isObj(M == null ? void 0 : M.statData) ? M.statData : A.isObj(M == null ? void 0 : M.rawStat) ? M.rawStat : A.isObj(d == null ? void 0 : d.statData) ? d.statData : {}, G = W ?? (d == null ? void 0 : d.projectionAdapter) ?? (M == null ? void 0 : M.projectionAdapter), F = G ? G.projectEnvironment(Y) : null, U = !G && A.isObj(Y.环境) ? Y.环境 : {}, Q = String((F == null ? void 0 : F.location) || U.地点 || (M == null ? void 0 : M.loc) || (d == null ? void 0 : d.loc) || "").trim(), B = String(
    (F == null ? void 0 : F.locationSummary) || U.地点简记 || U.场景简记 || (M == null ? void 0 : M.locSummary) || ""
  ).trim(), z = String((F == null ? void 0 : F.time) || U.时间 || (M == null ? void 0 : M.time) || "").trim(), t = gi(Q, B, z, d || {}), Z = F != null && F.biome && F.biome !== "auto" ? F.biome : t.biome === "auto" ? "town" : t.biome, j = t.atmo === "auto" ? "day" : t.atmo, $ = String(
    (d == null ? void 0 : d.weather) || (M == null ? void 0 : M.weather) || (F == null ? void 0 : F.weather) || t.weather
  ).trim(), K = !$ || $ === "auto" ? "dust" : $, h = (d == null ? void 0 : d.seed) !== void 0 && Number.isFinite(Number(d.seed)) ? Number(d.seed) >>> 0 : A.hash32(`${a}|${Q}|${String((l == null ? void 0 : l.topic) || (l == null ? void 0 : l.title) || "")}`), i = O.composeEnvelope().hasFantasy ? "arcane" : "grounded", e = ln((d == null ? void 0 : d.worldDomain) || i);
  return {
    floorId: (M == null ? void 0 : M.floorId) !== void 0 && Number.isFinite(Number(M.floorId)) ? Number(M.floorId) : -1,
    kind: a,
    seed: h,
    geneSeed: (d == null ? void 0 : d.geneSeed) !== void 0 && Number.isFinite(Number(d.geneSeed)) ? Number(d.geneSeed) >>> 0 : h,
    worldDomain: e,
    loc: Q || (G ? "Unknown Area" : "未知区域"),
    locSummary: B,
    time: z,
    weather: K,
    biome: Z,
    indoor: !!t.indoor,
    atmo: j,
    round: { num: 1, tag: "R01" },
    initiativeSide: "neutral"
  };
}
function Ki(a, l, d, M) {
  if (M) {
    const F = M.projectActors(a), U = F.find((Z) => Z.isHero) ?? F.find((Z) => Z.side === "ally") ?? F[0] ?? null, Q = String((U == null ? void 0 : U.name) || (l == null ? void 0 : l.heroName) || "Hero").trim() || "Hero", B = String((U == null ? void 0 : U.roleTitle) || (l == null ? void 0 : l.heroRole) || "").trim(), z = String((U == null ? void 0 : U.weaponText) || "").trim(), t = Yt(`${Q} ${B} ${z}`, !1);
    return {
      id: (U == null ? void 0 : U.id) || "hero",
      name: Q,
      side: "ally",
      isHero: !0,
      archetype: t,
      roleText: B,
      weaponText: z,
      seed: d.hash32(`hero|${Q}`)
    };
  }
  const A = d.isObj(a.主角) ? a.主角 : {}, O = String(A.姓名 || A.名称 || (l == null ? void 0 : l.heroName) || "主角").trim() || "主角", W = String(A.职业与等级 || A.职业 || (l == null ? void 0 : l.heroRole) || "").trim(), Y = String(A.当前武器 || "").trim(), G = Yt(`${O} ${W} ${Y}`, !1);
  return {
    id: "hero",
    name: O,
    side: "ally",
    isHero: !0,
    archetype: G,
    roleText: W,
    weaponText: Y,
    seed: d.hash32(`hero|${O}`)
  };
}
function ho(a, l = {}, d = {}, M = {}, A, O, W) {
  var t;
  const Y = W ?? (d == null ? void 0 : d.projectionAdapter) ?? (M == null ? void 0 : M.projectionAdapter), G = _i(
    "check",
    l,
    d,
    M,
    A,
    O,
    Y
  ), F = A.isObj(M == null ? void 0 : M.statData) ? M.statData : A.isObj(M == null ? void 0 : M.rawStat) ? M.rawStat : A.isObj(d == null ? void 0 : d.statData) ? d.statData : {}, U = Ki(F, d, A, Y), B = (Array.isArray(l.checks) && l.checks.length > 0 ? l.checks : [
    {
      topic: l.topic || ((t = d.meta) == null ? void 0 : t.topic) || "行动检定",
      formula: l.formula || "",
      result: l.result || "",
      effect: l.effect || "",
      ...typeof l.catBadge == "string" ? { catBadge: l.catBadge } : {}
    }
  ]).slice(0, 6).map((Z, j) => {
    const $ = qe(Z) ? Z : {}, K = String($.topic || l.topic || "行动检定").trim(), h = String($.formula || "").trim(), i = String($.result || "").trim(), e = String($.effect || "").trim(), f = Jt(h, i), o = typeof $.catBadge == "string" ? $.catBadge.trim() : "", n = fo(`${K} ${e}`), I = f.outcome === "crit" || f.outcome === "hit" || f.outcome === "auto", D = f.outcome === "crit" ? "GOLD" : f.outcome === "fumble" ? "RED" : I ? "GREEN" : "RED", m = f.outcome === "crit" ? "CRIT // PASS" : f.outcome === "fumble" ? "FUMBLE // FAIL" : I ? "CHECK // PASS" : "CHECK // FAIL", T = f.outcome === "crit" || I ? "victory" : "hurt";
    return {
      bIdx: j,
      topic: K,
      formula: h,
      result: i,
      effect: e,
      roll: f,
      category: n.cat,
      catBadge: o || n.badge,
      actPose: n.pose,
      endPose: T,
      isPass: I,
      toneKey: D,
      stamp: m
    };
  }), z = 1550;
  return {
    context: G,
    roster: { allies: [U], foes: [], character: null },
    timeline: { events: B, beatMs: z, durationMs: Math.max(1650, B.length * z + 250) },
    delta: { isSettlement: !1, hasTurnDelta: !1 },
    control: { isStudio: !!(M != null && M.isStudio) }
  };
}
function uo(a, l = {}, d = {}, M = {}, A, O, W) {
  var m, T, c, s, g;
  const Y = W ?? (d == null ? void 0 : d.projectionAdapter) ?? (M == null ? void 0 : M.projectionAdapter), G = A.isObj(M == null ? void 0 : M.statData) ? M.statData : A.isObj(M == null ? void 0 : M.rawStat) ? M.rawStat : A.isObj(d == null ? void 0 : d.statData) ? d.statData : {}, F = A.isObj(M == null ? void 0 : M.prevStat) ? M.prevStat : A.isObj(M == null ? void 0 : M.prevStatData) ? M.prevStatData : A.isObj(d == null ? void 0 : d.prevStat) ? d.prevStat : null, U = Ki(G, d, A, Y), Q = M.floorVars ?? null, B = so(l, Q), z = Y != null && Y.projectProgressionDelta ? Y.projectProgressionDelta(G, F) : null, t = l.mode !== void 0 || l.expDelta !== void 0 || l.goldDelta !== void 0 || l.levelUp !== void 0 || l.itemsGained !== void 0, Z = !!(z && !t), j = !!(l.isSettlement || (m = d.meta) != null && m.isSettlement || B != null && B.isSettlement || Array.isArray(l.changes) && l.changes.length > 0 && !l.expDelta && !l.goldDelta && !l.levelUp && !Z), $ = !!(Q != null && Q.__mvu_turn_delta || B != null && B.hasTurnDelta || Z), K = Z && z ? {
    mode: z.mode === "level_up" ? "lvup" : "loot",
    title: z.title || (z.mode === "level_up" ? "LEVEL UP" : "UPDATE"),
    expDelta: me(z.expDelta, 0),
    goldDelta: me(z.currencyDelta, 0),
    itemsGained: z.itemsGained.map((r) => ({ name: r.name, delta: r.delta })),
    itemsLost: z.itemsLost.map((r) => ({ name: r.name, delta: r.delta })),
    levelUp: z.levelUp ? {
      fromLvl: me(z.levelUp.fromLevel, 1),
      toLvl: me(z.levelUp.toLevel, 2),
      pb: 0,
      hpGain: me(z.levelUp.hpGain, 0),
      mpGain: me(z.levelUp.mpGain, 0),
      grantedItems: z.levelUp.notes ? [...z.levelUp.notes] : []
    } : null,
    curExp: me(z.currentExp, 0),
    curGold: me(z.currentCurrency, 0),
    lvl: me(z.level, ((T = z.levelUp) == null ? void 0 : T.toLevel) ?? 1)
  } : ro(l, Q), h = !!(a === "lvup" || K.mode === "lvup" || K.levelUp || (c = d.meta) != null && c.isLvUp), i = h ? "lvup" : j ? "settlement" : "loot", e = _i(
    h ? "lvup" : "loot",
    l,
    d,
    M,
    A,
    O,
    Y
  ), f = O.getActiveItems() || [], o = (K.itemsGained || []).map((r) => {
    const u = String(r.name || "").trim(), w = Si(u), E = f.find((b) => b != null && b.rig ? !!(b.matchRegex && on(b.matchRegex).test(u) || b.name && u.includes(b.name) || b.label && u.includes(b.label)) : !1);
    return {
      name: dt(u) || u,
      rawName: u,
      delta: Number(r.delta || 1),
      qualityTier: w.tier,
      qualityLabel: w.label,
      iconKey: A.classifyWeaponIcon(u),
      customIconId: E ? E.id : null,
      customIconRig: E ? E.rig : null
    };
  }), n = (K.itemsLost || []).map((r) => ({
    name: dt(r.name) || r.name,
    delta: Number(r.delta || -1)
  })), I = [];
  if (j) {
    if (Array.isArray(l.changes))
      for (const r of l.changes) I.push({ k: "CHANGE", v: String(r) });
    if (Array.isArray(l.rules))
      for (const r of l.rules) I.push({ k: "RULE", v: String(r) });
    if (l.settlement && I.push({ k: "SETTLE", v: String(l.settlement) }), I.length === 0 && Array.isArray(B == null ? void 0 : B.rows))
      for (const r of B.rows)
        I.push({ k: String(r.k || "INFO"), v: String(r.v || "") });
  }
  const D = K.levelUp ? {
    fromLvl: me(K.levelUp.fromLvl, 1),
    toLvl: me(K.levelUp.toLvl, 2),
    pb: me(K.levelUp.pb, 2),
    hpGain: me(K.levelUp.hpGain, 0),
    mpGain: me(K.levelUp.mpGain, 0),
    isMilestone: [5, 9, 13, 17].includes(me(K.levelUp.toLvl, 0)),
    grantedItems: Array.isArray(K.levelUp.grantedItems) ? K.levelUp.grantedItems.slice(0, 4) : []
  } : null;
  return {
    context: e,
    roster: { allies: [U], foes: [], character: null },
    timeline: { events: [], durationMs: h ? 2200 : j ? 1500 : 1850 },
    delta: {
      mode: i,
      isSettlement: j,
      hasTurnDelta: $,
      topic: String(
        l.topic || ((s = d.meta) == null ? void 0 : s.topic) || K.title || (h ? "LEVEL UP" : j ? "SETTLEMENT" : "LOOT")
      ).trim(),
      rows: I.slice(0, 4),
      expDelta: me(K.expDelta, 0),
      goldDelta: me(K.goldDelta, 0),
      itemsGained: o.slice(0, 6),
      itemsLost: n.slice(0, 4),
      levelUp: D,
      ...Z && ((g = z == null ? void 0 : z.metricDeltas) != null && g.length) ? { headlineMetrics: z.metricDeltas } : {}
    },
    control: { isStudio: !!(M != null && M.isStudio) }
  };
}
function mo(a) {
  return a === "crisis" || a === "rest" || a === "quest" || a === "location";
}
function yo(a, l = {}, d = {}, M = {}, A, O, W) {
  const Y = W ?? (d == null ? void 0 : d.projectionAdapter) ?? (M == null ? void 0 : M.projectionAdapter), G = A.isObj(M == null ? void 0 : M.statData) ? M.statData : A.isObj(M == null ? void 0 : M.rawStat) ? M.rawStat : A.isObj(d == null ? void 0 : d.statData) ? d.statData : {}, F = A.isObj(M == null ? void 0 : M.prevStat) ? M.prevStat : A.isObj(M == null ? void 0 : M.prevStatData) ? M.prevStatData : A.isObj(d == null ? void 0 : d.prevStat) ? d.prevStat : null, U = Ki(G, d, A, Y);
  let Q = String(l.vignetteType || d.vignetteType || "").trim(), B = qe(l.vignetteData) ? l.vignetteData : qe(d.vignetteData) ? d.vignetteData : null, z = null;
  if (!Q && G && F && !(M != null && M.isBaselineLost))
    if (Y) {
      if (z = Y.detectVignetteSignal(G, F, {
        isBaselineLost: !!(M != null && M.isBaselineLost),
        hasMainTheater: !!(M != null && M.hasMainTheater)
      }), z) {
        Q = z.kind;
        const o = pl(z, {
          isBaselineLost: !1,
          hasMainTheater: !!(M != null && M.hasMainTheater),
          kind: null,
          crisisDiff: null,
          restDiff: null,
          questDiff: null,
          locDiff: null
        }), n = o.crisisDiff || o.restDiff || o.questDiff || o.locDiff || null;
        B = n ? { ...n } : null;
      }
    } else {
      const o = co(G, F, {
        isBaselineLost: !!(M != null && M.isBaselineLost),
        hasMainTheater: !!(M != null && M.hasMainTheater)
      });
      if (o.kind) {
        Q = o.kind;
        const n = o.crisisDiff || o.restDiff || o.questDiff || o.locDiff || null;
        B = n ? { ...n } : null;
      }
    }
  const t = mo(Q) ? Q : "location", Z = _i(
    "vignette",
    l,
    d,
    M,
    A,
    O,
    Y
  ), j = [U];
  t === "rest" && Array.isArray(B == null ? void 0 : B.allies) && B.allies.slice(0, 2).forEach((o, n) => {
    const I = String(o || "").trim();
    I && I !== U.name && j.push({
      id: `ally_${n}`,
      name: I,
      side: "ally",
      isHero: !1,
      archetype: Yt(I, !1),
      seed: A.hash32(`ally|${I}`)
    });
  });
  const $ = me(B == null ? void 0 : B.hpUp, 0), K = me(B == null ? void 0 : B.mpUp, 0), h = {
    crisis: String((z == null ? void 0 : z.title) || (B == null ? void 0 : B.base) || l.title || "BASELINE ALERT"),
    rest: String((z == null ? void 0 : z.title) || l.title || "CAMP // REST"),
    quest: String((z == null ? void 0 : z.title) || (B == null ? void 0 : B.title) || l.title || "QUEST UPDATE"),
    location: String(
      ((z == null ? void 0 : z.kind) === "location" ? z.currentLocation : "") || (B == null ? void 0 : B.curLoc) || Z.loc || "NEW AREA"
    )
  }, i = {
    crisis: String(
      (z == null ? void 0 : z.kind) === "crisis" && z.subtitle ? z.subtitle : `${me(B == null ? void 0 : B.cur, 2)} / ${me(B == null ? void 0 : B.max, 10)}`
    ),
    rest: (z == null ? void 0 : z.kind) === "rest" && z.subtitle || [
      $ > 0 ? `HP+${$}` : "",
      K > 0 ? `MP+${K}` : "",
      B != null && B.clearedDebuff ? "CLEANSED" : ""
    ].filter(Boolean).join(" · ") || "RECOVERED",
    quest: String(
      ((z == null ? void 0 : z.kind) === "quest" ? z.subtitle : "") || (B == null ? void 0 : B.sub) || (B == null ? void 0 : B.stamp) || "MILESTONE"
    ),
    location: String(
      ((z == null ? void 0 : z.kind) === "location" ? z.locationSummary || z.subtitle : "") || (B == null ? void 0 : B.locSummary) || Z.locSummary || (B != null && B.prevLoc ? `FROM ${String(B.prevLoc)}` : "")
    )
  }, e = me(B == null ? void 0 : B.cur, 2), f = Math.max(1, me(B == null ? void 0 : B.max, 10));
  return {
    context: Z,
    roster: { allies: j, foes: [], character: null },
    timeline: { events: [], durationMs: 1650 },
    delta: {
      vignetteType: t,
      title: h[t],
      subtitle: i[t],
      stamp: String(
        (z == null ? void 0 : z.stamp) || (B == null ? void 0 : B.stamp) || (t === "crisis" ? "WARNING" : t === "quest" ? "RECORDED" : t === "rest" ? "RESTED" : "ARRIVED")
      ),
      curVal: e,
      maxVal: f,
      pct: A.clamp(Math.round(e / f * 100), 0, 100),
      prevVal: me(B == null ? void 0 : B.prev, 0),
      hpUp: $,
      mpUp: K,
      prevLoc: String((B == null ? void 0 : B.prevLoc) || "")
    },
    control: { isStudio: !!(M != null && M.isStudio) }
  };
}
function li(a, l, d) {
  return {
    PARSER_VER: ao,
    normalizeCheckScene: (M, A, O, W) => ho(M, A, O, W, a, l, d),
    normalizeLootScene: (M, A, O, W) => uo(M, A, O, W, a, l, d),
    normalizeVignetteScene: (M, A, O, W) => yo(
      M,
      A,
      O,
      W,
      a,
      l,
      d
    )
  };
}
const Mo = "1.0.0-check-atomic", So = {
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
}, go = {
  name: "Hero",
  archetype: "human",
  seed: 1
};
function Ro(a, l, d, M, A) {
  const O = li(a, l, A), W = M ? null : ii(a, l, d), Y = M || ti(a, l, d, W);
  function G(t, Z, j, $) {
    return O.normalizeCheckScene(t, Z, j, $);
  }
  function F(t) {
    var Z;
    return ((Z = t == null ? void 0 : t.timeline) == null ? void 0 : Z.durationMs) || 1650;
  }
  function U(t, Z) {
    return Math.round((Z || F(t)) * 0.72);
  }
  function Q(t) {
    var $, K;
    const Z = (($ = t == null ? void 0 : t.timeline) == null ? void 0 : $.events) || [], j = ((K = t == null ? void 0 : t.timeline) == null ? void 0 : K.beatMs) || 1550;
    return Z.map((h, i) => {
      var e, f, o;
      return {
        id: `chk_${i}`,
        atMs: Math.round(i * j + j * 0.56),
        stopMs: ((e = h.roll) == null ? void 0 : e.outcome) === "crit" ? 56 : ((f = h.roll) == null ? void 0 : f.outcome) === "fumble" ? 48 : 28,
        invMs: 0,
        type: h.isPass ? "check_pass" : "check_fail",
        outcome: ((o = h.roll) == null ? void 0 : o.outcome) || "hit"
      };
    });
  }
  function B(t, Z, j, $, K, h, i) {
    const e = l.getEffectivePalette((i == null ? void 0 : i.pal) || a.getPal()), f = (i == null ? void 0 : i.paletteId) || a.prefs.paletteId || "octopath_hd2d", o = (i == null ? void 0 : i.perfTier) || a.prefs.perfTier || "high", n = Z.width || 160, I = Z.height || 48, D = Z.getContext("2d"), m = h.context, T = h.timeline.events || [], c = h.timeline.beatMs || 1550, s = h.roster.allies[0] || go, g = (i == null ? void 0 : i.metrics) || a.computeStageMetrics(j.w, j.h, n, I), r = g.safeBox, u = T.length > 0 ? a.clamp(Math.floor($ / c), 0, T.length - 1) : 0, w = T[u] || So, E = $ - u * c, b = a.clamp(E / c, 0, 1), N = b >= 0.55;
    if (!D)
      return { active: $ < (K || F(h)), beatIdx: u, landed: N };
    const p = $ / 1e3, k = a.getTone(e, N ? w.toneKey : "GOLD"), R = a.getTone(e, "CYAN"), y = 14, L = 4, S = Math.max(L + 20, I - y - 2), _ = S - L;
    D.clearRect(0, 0, n, I);
    const X = a.getBakedBg(
      n,
      I,
      m.biome || "town",
      m.atmo || "day",
      m.indoor || !1,
      m.seed || 1,
      e,
      f
    );
    X ? D.drawImage(X, 0, 0) : (D.fillStyle = e.K0, D.fillRect(0, 0, n, I)), a.drawWeather(D, n, I, m.weather || "dust", p, m.seed || 1, e, o), a.fillBayer(D, 0, 0, n, I, 4, e.K0);
    const V = Math.max(r.x0 + 10, Math.round(n * 0.16)), q = S;
    D.fillStyle = e.K0, D.fillRect(Math.max(2, V - 10), q - 1, 20, 2);
    const x = _ < 36 ? 8 : 10, P = Math.max(V + 22, Math.round(n * 0.44)), H = Math.round(L + _ * (w.roll.advantageDelta ? 0.58 : 0.52)), J = w.roll, C = J.dieSides || 20, ie = N ? J.naturalRoll !== null && J.naturalRoll !== void 0 ? J.naturalRoll : J.total ?? 10 : (Math.floor($ / 48) * 7 + u * 3) % C + 1, v = N && b < 0.68 ? Math.round(Math.sin((b - 0.55) * 90) * 2) : 0;
    if (N && b < 0.8 && a.drawShockRing(
      D,
      P,
      H,
      Math.round(24 * g.scale),
      Math.round(14 * g.scale),
      a.clamp((b - 0.55) / 0.25, 0, 1),
      e,
      k
    ), a.drawPixelDie(D, P + v, H, C, ie, e, k, {
      radius: x,
      isCrit: N && J.outcome === "crit",
      isFumble: N && J.outcome === "fumble"
    }), J.advantageDelta) {
      const re = a.getTone(e, J.advantageDelta > 0 ? "GREEN" : "RED"), ae = J.advantageDelta > 0 ? `ADV+${J.advantageDelta}` : `DIS${J.advantageDelta}`;
      a.drawPixelText(
        D,
        ae,
        P,
        Math.max(L + 3, H - x - 5),
        re.hi,
        re.mid,
        e.K0,
        1,
        "center"
      );
    }
    const ee = Math.max(P + x + 6, Math.round(n * 0.59)), oe = Math.max(38, n - ee - 4), ce = a.clamp(_ - 2, 24, 38), ne = Math.round(L + (_ - ce) * 0.5);
    a.drawBeveledCard(D, ee, ne, oe, ce, e, N ? k : R, {});
    const fe = ee + Math.round(oe * 0.5), Re = J.vsType && J.vsType !== "NONE" ? J.vsType === "SKILL" && w.catBadge && w.catBadge !== "CHECK" ? w.catBadge : J.vsType : w.catBadge || "CHECK", Ke = J.targetVal !== null && J.targetVal !== void 0 ? `${Re} ${J.targetVal}` : w.catBadge || "CHECK", he = N && J.total !== null && J.total !== void 0 ? `TOT ${J.total}` : "ROLL", Me = J.outcome === "crit" ? "CRIT" : J.outcome === "fumble" ? "FUMBLE" : w.isPass ? "PASS" : "FAIL", ue = a.measurePixelText(w.stamp, 1) <= oe - 6 ? w.stamp : Me;
    ce >= 30 ? (a.drawPixelText(
      D,
      Ke,
      fe,
      ne + Math.round(ce * 0.22),
      e.K2,
      e.K1,
      e.K0,
      1,
      "center"
    ), a.drawPixelText(
      D,
      he,
      fe,
      ne + Math.round(ce * 0.52),
      k.hi,
      k.mid,
      e.K0,
      1,
      "center"
    ), N && a.drawPixelText(
      D,
      ue,
      fe,
      ne + Math.round(ce * 0.8),
      k.hi,
      k.mid,
      e.K0,
      1,
      "center"
    )) : (a.drawPixelText(
      D,
      N ? ue : Ke,
      fe,
      ne + Math.round(ce * 0.32),
      k.hi,
      k.mid,
      e.K0,
      1,
      "center"
    ), a.drawPixelText(
      D,
      he,
      fe,
      ne + Math.round(ce * 0.72),
      e.K3,
      k.mid,
      e.K0,
      1,
      "center"
    )), D.fillStyle = e.K0, D.fillRect(0, I - y, n, y), D.fillStyle = k.mid, D.fillRect(0, I - y, n, 1);
    const ye = j.w / n, _e = j.h / I, te = Math.round(S * _e);
    t.save(), t.imageSmoothingEnabled = !1, t.clearRect(0, 0, j.w, j.h), t.drawImage(Z, 0, 0, j.w, j.h), Y.drawActorToken(t, {
      name: s.name,
      archetype: s.archetype,
      seed: s.seed,
      role: s.roleText,
      cx: Math.round(V * ye),
      cy: Math.round(q * _e),
      maxDrawW: Math.min(
        Math.round(j.w * 0.24),
        Math.max(40, Math.round((P - x - 6) * ye))
      ),
      maxDrawH: Math.max(44, Math.round(te * 0.86)),
      hdMain: !0,
      integerSnap: !0,
      safeRect: {
        x0: 4,
        y0: 4,
        x1: Math.max(48, Math.round((P - x - 4) * ye)),
        y1: te
      },
      facing: 1,
      pose: N ? w.endPose : w.actPose,
      tSec: p,
      pal: e,
      toneKey: N ? w.toneKey : "CYAN"
    }), a.drawCornerBadge(t, w.catBadge || "CHECK", e, R, Math.floor(j.w * 0.42)), t.fillStyle = e.K3, t.font = (g.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', t.textBaseline = "middle";
    const se = N && w.effect ? `${w.topic} · ${w.effect}` : w.topic;
    return t.fillText(
      String(se || ""),
      8,
      j.h - Math.round(y * _e * 0.48),
      Math.max(60, j.w - 16)
    ), t.restore(), { active: $ < (K || F(h)), beatIdx: u, landed: N };
  }
  function z() {
    W == null || W.clearCache();
  }
  return {
    MODULE_VER: Mo,
    normalizeData: G,
    getDurationMs: F,
    getPreviewMs: U,
    getTriggers: Q,
    renderFrame: B,
    clearCache: z
  };
}
const bo = "1.1.0-loot-worldpack", po = {
  name: "Hero",
  archetype: "human",
  seed: 1
};
function ri(a) {
  const l = a.displayText ?? `${a.value > 0 ? "+" : ""}${a.value}${a.unit ?? ""}`;
  return `${a.label} ${l}`.trim();
}
function wo(a) {
  return a === "danger" ? "RED" : a === "success" ? "GREEN" : a === "accent" ? "VIOLET" : a === "warning" || a === "primary" ? "GOLD" : "CYAN";
}
function _o(a, l, d, M, A) {
  const O = li(a, l, A), W = M ? null : ii(a, l, d), Y = M || ti(a, l, d, W);
  let G = null, F = null, U = null, Q = 0, B = 0;
  function z(i, e, f, o, n) {
    if (!e || !i) return !1;
    G || (G = Mi());
    const I = G.renderToBuffer(e, {
      pixelScale: 2,
      outlineMode: e.outlineMode || "cq02",
      outlineRatio: e.outlineRatio || 0.2
    });
    if (!(I != null && I.width) || !I.height || (F || (F = a.createOffscreen(I.width, I.height)), !F)) return !1;
    (F.width !== I.width || F.height !== I.height) && (F.width = I.width, F.height = I.height);
    const D = F.getContext("2d");
    return D ? ((!U || Q !== I.width || B !== I.height) && (U = D.createImageData(I.width, I.height), Q = I.width, B = I.height), U.data.set(I.data), D.putImageData(U, 0, 0), i.save(), i.imageSmoothingEnabled = !1, i.drawImage(
      F,
      0,
      0,
      I.width,
      I.height,
      Math.round(f),
      Math.round(o),
      Math.round(n),
      Math.round(n)
    ), i.restore(), !0) : !1;
  }
  function t(i, e, f, o) {
    return O.normalizeLootScene(i, e, f, o);
  }
  function Z(i) {
    var e;
    return ((e = i == null ? void 0 : i.timeline) == null ? void 0 : e.durationMs) || 1850;
  }
  function j(i, e) {
    return Math.round((e || Z(i)) * 0.78);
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
  function K(i, e, f, o, n, I, D) {
    var oe, ce;
    const m = l.getEffectivePalette((D == null ? void 0 : D.pal) || a.getPal()), T = (D == null ? void 0 : D.paletteId) || a.prefs.paletteId || "octopath_hd2d", c = e.width || 160, s = e.height || 48, g = e.getContext("2d"), r = I.context, u = I.delta, w = u.mode || "loot";
    if (!g)
      return { active: o < (n || Z(I)), mode: w };
    const E = I.roster.allies[0] || po, b = a.clamp(o / (n || Z(I)), 0, 1), N = o / 1e3, p = (D == null ? void 0 : D.metrics) || a.computeStageMetrics(f.w, f.h, c, s), k = p.safeBox, R = 14, y = 4, L = Math.max(y + 20, s - R - 2), S = L - y;
    g.clearRect(0, 0, c, s);
    const _ = a.getBakedBg(
      c,
      s,
      r.biome || "town",
      r.atmo || "day",
      r.indoor || !1,
      r.seed || 1,
      m,
      T
    );
    _ ? g.drawImage(_, 0, 0) : (g.fillStyle = m.K0, g.fillRect(0, 0, c, s));
    const X = w === "lvup" ? "VIOLET" : w === "settlement" ? "GREEN" : "GOLD", V = a.getTone(m, X), q = a.getTone(m, "GOLD"), x = a.getTone(m, "CYAN");
    a.fillBayer(g, 0, 0, c, s, 5, m.K0);
    let P = null;
    const H = [];
    if (w === "lvup") {
      const ne = Math.max(k.x0 + 12, Math.round(c * 0.18)), fe = Math.round((24 + Math.sin(N * 6) * 3) * p.scale);
      a.fillBayer(g, Math.max(0, ne - Math.round(fe / 2)), 0, fe, s, 7, V.mid), g.fillStyle = V.hi, g.fillRect(ne - 2, 0, 4, s), (oe = u.levelUp) != null && oe.isMilestone && a.drawShockRing(
        g,
        ne,
        Math.round(y + S * 0.6),
        Math.round(28 * p.scale),
        Math.round(14 * p.scale),
        b,
        m,
        q
      );
      const Re = Math.max(ne + 18, Math.round(c * 0.35)), Ke = Math.max(58, c - Re - 4), he = a.clamp(S - 2, 22, 38), Me = Math.round(y + (S - he) * 0.5), ue = u.levelUp || { fromLvl: 1, toLvl: 2, pb: 2, hpGain: 4, mpGain: 2 };
      a.drawBeveledCard(g, Re, Me, Ke, he, m, q, {});
      const ye = Re + Math.round(Ke * 0.5), _e = `LV.${ue.fromLvl} -> LV.${ue.toLvl}`, te = u.headlineMetrics ?? [], se = te.length > 0 ? te.slice(0, 3).map(ri).join(" ") : `PB+${ue.pb} HP+${ue.hpGain} MP+${ue.mpGain}`, re = a.measurePixelText(se, 1) <= Ke - 6 ? se : te[0] ? ri(te[0]) : `HP+${ue.hpGain} MP+${ue.mpGain}`;
      a.drawPixelText(
        g,
        _e,
        ye,
        Me + Math.round(he * 0.32),
        q.hi,
        q.mid,
        m.K0,
        1,
        "center"
      ), a.drawPixelText(
        g,
        re,
        ye,
        Me + Math.round(he * 0.72),
        m.K3,
        m.K2,
        m.K0,
        1,
        "center"
      ), P = {
        vx: ne,
        vy: L,
        maxVxRight: Re - 4,
        pose: "victory",
        toneKey: "GOLD"
      };
    } else if (w === "settlement") {
      for (let fe = 0; fe < s; fe += 4)
        g.fillStyle = fe % 8 === 0 ? m.K1 : m.K0, g.fillRect(0, fe, c, 1);
      const ne = Math.max(18, S - 2);
      a.drawBeveledCard(g, 6, y + 1, c - 12, ne, m, V, {}), a.drawPixelSeal(
        g,
        "OK",
        c - 22,
        y + Math.round(ne * 0.52),
        Math.min(1, b * 1.6),
        m,
        q
      );
    } else {
      const ne = Math.max(k.x0 + 10, Math.round(c * 0.16)), fe = Math.max(ne + 18, Math.round(c * 0.32)), Re = Math.max(52, c - fe - 4), Ke = a.easeOutCubic(Math.min(1, b * 1.4)), he = y + 4;
      let Me = fe;
      const ue = u.headlineMetrics ?? [];
      let ye = !1;
      if (ue.length > 0)
        for (const ge of ue.slice(0, 3)) {
          const we = ri(ge);
          if (!we || Me + 12 >= c - 2) break;
          const De = a.getTone(m, wo(ge.tone));
          a.drawPixelText(g, we, Me, he, De.hi, De.mid, m.K0, 1, "left"), Me += a.measurePixelText(we, 1) + 8, ye = !0;
        }
      else {
        const ge = u.expDelta ? `EXP+${Math.round(u.expDelta * Ke)}` : "", we = u.goldDelta ? `GOLD${u.goldDelta > 0 ? "+" : ""}${Math.round(u.goldDelta * Ke)}` : "", De = !!(ge && we) && a.measurePixelText(ge, 1) + a.measurePixelText(we, 1) + 8 > Re, Ae = De ? u.expDelta ? `XP+${Math.round(u.expDelta * Ke)}` : "" : ge, Le = De ? u.goldDelta ? `G${u.goldDelta > 0 ? "+" : ""}${Math.round(u.goldDelta * Ke)}` : "" : we;
        Ae && (a.drawPixelText(
          g,
          Ae,
          Me,
          he,
          x.hi,
          x.mid,
          m.K0,
          1,
          "left"
        ), Me += a.measurePixelText(Ae, 1) + (De ? 6 : 10), ye = !0), Le && Me + 16 < c - 2 && (a.drawPixelText(
          g,
          Le,
          Me,
          he,
          q.hi,
          q.mid,
          m.K0,
          1,
          "left"
        ), ye = !0);
      }
      const _e = u.itemsGained || [], te = ye ? y + 10 : y + 3, se = Math.max(16, L - te), re = _e.length ? Math.min(_e.length, Re < 72 ? 2 : Re < 104 ? 3 : 4) : 0, ae = p.isCompact ? 3 : 5, Se = re > 0 ? a.clamp(
        Math.min(se, Math.floor((Re - ae * (re - 1)) / re)),
        16,
        28
      ) : 20, de = Math.round(te + Math.max(0, (se - Se) * 0.5));
      _e.slice(0, re).forEach((ge, we) => {
        const De = fe + we * (Se + ae);
        if (De + Se > c - 2) return;
        const Ae = a.getTone(
          m,
          ge.qualityTier >= 3 ? "VIOLET" : ge.qualityTier === 2 ? "GOLD" : "CYAN"
        );
        if (a.drawBeveledCard(g, De, de, Se, Se, m, Ae, {}), ge.customIconRig)
          H.push({
            rig: ge.customIconRig,
            ix: De,
            iy: de,
            slotS: Se,
            iconKey: ge.iconKey || "sword",
            qTone: Ae
          });
        else {
          const Le = Math.floor((Se - 16) * 0.5);
          a.drawMatrix16(
            g,
            ge.iconKey || "sword",
            De + Math.max(0, Le),
            de + Math.max(0, Le),
            m,
            Ae,
            1
          );
        }
      }), P = {
        vx: ne,
        vy: L,
        maxVxRight: fe - 4,
        pose: b > 0.35 ? "victory" : "idle",
        toneKey: "GOLD"
      };
    }
    g.fillStyle = m.K0, g.fillRect(0, s - R, c, R), g.fillStyle = V.mid, g.fillRect(0, s - R, c, 1);
    const J = f.w / c, C = f.h / s, ie = Math.round(L * C);
    if (i.save(), i.imageSmoothingEnabled = !1, i.clearRect(0, 0, f.w, f.h), i.drawImage(e, 0, 0, f.w, f.h), P && Y.drawActorToken(i, {
      name: E.name,
      archetype: E.archetype,
      seed: E.seed,
      role: E.roleText,
      cx: Math.round(P.vx * J),
      cy: Math.round(P.vy * C),
      maxDrawW: Math.min(
        Math.round(f.w * 0.26),
        Math.max(40, Math.round(P.maxVxRight * J))
      ),
      maxDrawH: Math.max(44, Math.round(ie * 0.86)),
      hdMain: !0,
      integerSnap: !0,
      safeRect: {
        x0: 4,
        y0: 4,
        x1: Math.max(48, Math.round(P.maxVxRight * J)),
        y1: ie
      },
      facing: 1,
      pose: P.pose,
      tSec: N,
      pal: m,
      toneKey: P.toneKey
    }), w === "loot" && H.length > 0)
      for (const ne of H) {
        const fe = Math.max(16, (ne.slotS || 24) - 4);
        z(
          i,
          ne.rig,
          (ne.ix + 2) * J,
          (ne.iy + 2) * C,
          Math.min(fe * J, fe * C)
        ) || a.drawMatrix16(
          i,
          ne.iconKey,
          (ne.ix + 4) * J,
          (ne.iy + 4) * C,
          m,
          ne.qTone,
          Math.max(1, Math.round(J))
        );
      }
    const v = Math.floor(f.w * 0.48);
    w === "lvup" && ((ce = u.levelUp) != null && ce.isMilestone) ? a.drawCornerBadge(i, "MILESTONE", m, V, v) : w === "settlement" ? a.drawCornerBadge(i, "SETTLE // RECORD", m, V, v) : w === "loot" && a.drawCornerBadge(i, "LOOT // DROP", m, q, v), i.fillStyle = m.K3, i.font = (p.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', i.textBaseline = "middle";
    const ee = f.h - Math.round(R * C * 0.48);
    if (w === "settlement") {
      const ne = (u.rows || []).map((fe) => fe.v).filter(Boolean).slice(0, 2).join(" | ");
      i.fillText(
        String(u.topic || "SETTLEMENT"),
        18,
        Math.round((y + S * 0.54) * C),
        Math.max(60, f.w - 64)
      ), i.fillStyle = V.hi, i.font = `${p.isCompact ? "9.5px" : "10px"} "JetBrains Mono", "PingFang SC", sans-serif`, i.fillText(String(ne || ""), 8, ee, Math.max(60, f.w - 16));
    } else {
      const ne = (u.itemsGained || []).map((fe) => `${fe.name}×${fe.delta}`).join(" · ");
      i.fillText(
        String(ne || u.topic || "REWARD"),
        8,
        ee,
        Math.max(60, f.w - 16)
      );
    }
    return i.restore(), { active: o < (n || Z(I)), mode: w };
  }
  function h() {
    if (a.releaseCanvas(F), F = null, U = null, Q = 0, B = 0, G) {
      try {
        G.dispose();
      } catch {
      }
      G = null;
    }
    W == null || W.clearCache();
  }
  return {
    MODULE_VER: bo,
    normalizeData: t,
    getDurationMs: Z,
    getPreviewMs: j,
    getTriggers: $,
    renderFrame: K,
    clearCache: h
  };
}
const Ko = "1.0.0-vignette-atomic", Qi = {
  id: "hero",
  name: "Hero",
  side: "ally",
  isHero: !0,
  archetype: "human",
  seed: 1
};
function Eo(a, l, d, M) {
  const A = li(a, l), O = M ? null : ii(a, l, d), W = M || ti(a, l, d, O);
  function Y(z, t, Z, j) {
    return A.normalizeVignetteScene(z, t, Z, j);
  }
  function G(z) {
    var t;
    return ((t = z == null ? void 0 : z.timeline) == null ? void 0 : t.durationMs) || 1650;
  }
  function F(z, t) {
    return Math.round((t || G(z)) * 0.72);
  }
  function U(z) {
    var Z;
    const t = ((Z = z == null ? void 0 : z.delta) == null ? void 0 : Z.vignetteType) || "location";
    return [
      {
        id: `vig_${t}`,
        atMs: 420,
        stopMs: t === "crisis" ? 48 : 0,
        invMs: 0,
        type: `vignette_${t}`
      }
    ];
  }
  function Q(z, t, Z, j, $, K, h) {
    const i = l.getEffectivePalette((h == null ? void 0 : h.pal) || a.getPal()), e = (h == null ? void 0 : h.paletteId) || a.prefs.paletteId || "octopath_hd2d", f = (h == null ? void 0 : h.perfTier) || a.prefs.perfTier || "high", o = t.width || 160, n = t.height || 48, I = t.getContext("2d"), D = K.context, m = K.delta, T = m.vignetteType || "location";
    if (!I)
      return { active: j < ($ || G(K)), vignetteType: T };
    const c = K.roster.allies.length > 0 ? K.roster.allies : [Qi], s = c[0] || Qi, g = a.clamp(j / ($ || G(K)), 0, 1), r = j / 1e3, u = (h == null ? void 0 : h.metrics) || a.computeStageMetrics(Z.w, Z.h, o, n), w = u.safeBox, E = 14, b = 4, N = Math.max(b + 20, n - E - 2), p = N - b, k = T === "crisis" ? "RED" : T === "rest" ? "GOLD" : T === "quest" ? "VIOLET" : "CYAN", R = a.getTone(i, k), y = a.getTone(i, "GOLD");
    I.clearRect(0, 0, o, n);
    const L = a.getBakedBg(
      o,
      n,
      D.biome || "town",
      T === "rest" ? "night" : D.atmo || "day",
      D.indoor || !1,
      D.seed || 1,
      i,
      e
    );
    L ? I.drawImage(L, 0, 0) : (I.fillStyle = i.K0, I.fillRect(0, 0, o, n)), a.fillBayer(I, 0, 0, o, n, T === "crisis" ? 7 : 5, i.K0);
    const S = [];
    if (T === "crisis") {
      const x = Math.sin(r * 12) > 0 ? R.hi : R.mid;
      I.fillStyle = x, I.fillRect(0, 0, o, 3), I.fillRect(0, n - E - 2, o, 2);
      const P = Math.max(w.x0 + 10, Math.round(o * 0.17)), H = Math.max(P + 18, Math.round(o * 0.36)), J = Math.max(36, o - H - 8), C = Math.round(b + p * 0.56), ie = a.clamp((m.pct ?? 20) / 100, 0, 1);
      a.drawPixelText(
        I,
        `${Math.round(ie * 100)}%`,
        H + Math.round(J * 0.5),
        Math.max(b + 5, C - 6),
        R.hi,
        R.mid,
        i.K0,
        1,
        "center"
      ), a.drawSegmentedBar(I, H, C, J, 8, ie, i, {
        segs: u.isCompact ? 8 : 10,
        hiCol: R.hi,
        midCol: R.mid
      }), S.push({
        unit: s,
        vx: P,
        vy: N,
        facing: 1,
        pose: "hurt",
        toneKey: "RED",
        maxVxRight: H - 4
      });
    } else if (T === "rest") {
      const x = Math.round(o * 0.5), P = N;
      a.drawSolidDiamond(
        I,
        x,
        P - 4,
        5 + Math.round(Math.sin(r * 10)),
        i,
        R.hi,
        R.mid,
        i.K3
      );
      for (let C = 0; C < 4; C++) {
        const ie = P - 8 - (j * 0.02 + C * 9) % Math.max(14, p - 6), v = x + Math.round(Math.sin(r * 4 + C * 2) * 5);
        I.fillStyle = R.hi, I.fillRect(v, Math.round(ie), 2, 2);
      }
      const H = Math.max(w.x0 + 10, Math.round(o * 0.22));
      S.push({
        unit: s,
        vx: H,
        vy: N,
        facing: 1,
        pose: "idle",
        toneKey: "GOLD",
        maxVxRight: x - 8
      });
      const J = c[1];
      if (J) {
        const C = Math.min(w.x1 - 10, Math.round(o * 0.78));
        S.push({
          unit: J,
          vx: C,
          vy: N,
          facing: -1,
          pose: "idle",
          toneKey: "GREEN",
          minVxLeft: x + 8
        });
      }
    } else if (T === "quest") {
      const x = Math.max(18, p - 2);
      a.drawBeveledCard(I, 8, b + 1, o - 16, x, i, R, {}), a.drawPixelSeal(
        I,
        "Q",
        o - 22,
        b + Math.round(x * 0.52),
        Math.min(1, g * 1.6),
        i,
        y
      );
    } else {
      a.drawWeather(I, o, n, D.weather || "dust", r, D.seed || 1, i, f);
      const x = Math.max(w.x0 + 12, Math.round(o * 0.16)), P = Math.min(40, Math.max(16, Math.round(o * 0.26))), H = Math.round(x + a.easeOutQuad(g) * P);
      S.push({
        unit: s,
        vx: H,
        vy: N,
        facing: 1,
        pose: "walk",
        toneKey: "CYAN"
      });
    }
    I.fillStyle = i.K0, I.fillRect(0, n - E, o, E), I.fillStyle = R.mid, I.fillRect(0, n - E, o, 1);
    const _ = Z.w / o, X = Z.h / n, V = Math.round(N * X);
    z.save(), z.imageSmoothingEnabled = !1, z.clearRect(0, 0, Z.w, Z.h), z.drawImage(t, 0, 0, Z.w, Z.h);
    for (const x of S) {
      const P = x.minVxLeft !== void 0 ? Math.round(x.minVxLeft * _) : 4, H = x.maxVxRight !== void 0 ? Math.max(P + 40, Math.round(x.maxVxRight * _)) : Z.w - 4;
      W.drawActorToken(z, {
        name: x.unit.name,
        archetype: x.unit.archetype,
        seed: x.unit.seed,
        role: x.unit.roleText,
        cx: Math.round(x.vx * _),
        cy: Math.round(x.vy * X),
        maxDrawW: Math.min(Math.round(Z.w * 0.26), Math.max(40, H - P)),
        maxDrawH: Math.max(44, Math.round(V * 0.86)),
        hdMain: !0,
        integerSnap: !0,
        safeRect: { x0: P, y0: 4, x1: H, y1: V },
        facing: x.facing,
        pose: x.pose,
        tSec: r,
        pal: i,
        toneKey: x.toneKey
      });
    }
    a.drawCornerBadge(
      z,
      m.stamp || (T === "crisis" ? "WARNING" : T === "rest" ? "RESTED" : T === "quest" ? "QUEST" : "ARRIVED"),
      i,
      T === "rest" ? a.getTone(i, "GREEN") : R,
      Math.floor(Z.w * 0.48)
    ), z.fillStyle = i.K3, z.font = (u.isCompact ? "bold 10px" : "bold 11px") + ' "JetBrains Mono", "PingFang SC", sans-serif', z.textBaseline = "middle";
    const q = m.subtitle ? `${m.title} · ${m.subtitle}` : m.title;
    return z.fillText(
      String(q || ""),
      8,
      Z.h - Math.round(E * X * 0.48),
      Math.max(60, Z.w - 16)
    ), z.restore(), { active: j < ($ || G(K)), vignetteType: T };
  }
  function B() {
    O == null || O.clearCache();
  }
  return {
    MODULE_VER: Ko,
    normalizeData: Y,
    getDurationMs: G,
    getPreviewMs: F,
    getTriggers: U,
    renderFrame: Q,
    clearCache: B
  };
}
const ko = "hd2d-pixel-theater", Do = "view-hd2d-stage", Lo = "stage-hd2d", Wt = /<(fight|character|check|loot|lvup|vignette)\b[^>]*>([\s\S]*?)<\/\1>/gi;
function To(a) {
  if (!a) return [];
  const l = [];
  Wt.lastIndex = 0;
  let d = Wt.exec(a);
  for (; d !== null; ) {
    const M = (d[1] ?? "").toLowerCase(), A = (d[2] ?? "").trim(), O = M === "lvup" ? "loot" : M === "fight" || M === "character" || M === "check" || M === "loot" || M === "vignette" ? M : "vignette";
    l.push({ kind: O, tagName: M, rawBody: A }), d = Wt.exec(a);
  }
  return Wt.lastIndex = 0, l;
}
function Oo(a = {}) {
  const l = pn(a.prefs, a.doc), d = a.worldAdapters ?? Wl(), M = a.spriteBank ?? null, A = Dn(l), O = $n(l, d), W = xn({
    kernel: l,
    vfxExt: A,
    parser: O,
    worldAdapters: d,
    spriteBank: M
  }), Y = a.projectionAdapter, G = Rl(l, d, Y), F = ti(l, d, M), U = ii(l, d, M), Q = li(l, d, Y), B = Ro(
    l,
    d,
    M,
    F,
    Y
  ), z = _o(
    l,
    d,
    M,
    F,
    Y
  ), t = Eo(l, d, M, F);
  return {
    kernel: l,
    worldAdapters: d,
    vfxExt: A,
    combatParser: O,
    combatRenderer: W,
    characterParser: G,
    actorHelper: F,
    characterRenderer: U,
    noncombatParser: Q,
    checkRenderer: B,
    lootRenderer: z,
    vignetteRenderer: t,
    ...Y ? { projectionAdapter: Y } : {},
    dispose: () => {
      W.dispose(), l.destroy();
    }
  };
}
function Ao(a) {
  const l = a.type.toLowerCase();
  return l.includes("fight") || l.includes("combat") || l.includes("attack") || l.includes("damage") || l.includes("skill") ? "fight" : l.includes("character") || l.includes("debut") || l.includes("npc") || l.includes("portrait") ? "character" : l.includes("check") || l.includes("roll") || l.includes("dice") || l.includes("d20") ? "check" : l.includes("loot") || l.includes("item") || l.includes("reward") || l.includes("level") || l.includes("lvup") || l.includes("economy") ? "loot" : "vignette";
}
function Io(a, l) {
  const d = l.rawText ?? "", M = l.payload ?? {};
  if (l.kind === "fight") {
    const O = d ? a.combatParser.parseRawFightBlock(d) : M, W = a.combatRenderer.normalizeData("fight", O, {
      location: typeof M.location == "string" ? M.location : l.title || void 0
    }), Y = Math.max(1200, a.combatRenderer.getDurationMs(W));
    return {
      kind: "fight",
      title: l.title || W.context.biomeLabel || "COMBAT",
      durationMs: Y,
      data: W
    };
  }
  if (l.kind === "character") {
    const O = a.characterRenderer.normalizeData(
      "character",
      {
        rawText: d,
        name: typeof M.name == "string" ? M.name : l.title || "HERO",
        ...M
      },
      a.projectionAdapter ? { projectionAdapter: a.projectionAdapter } : void 0
    );
    return {
      kind: "character",
      title: l.title || O.roster.character.badgeText || "CHARACTER",
      durationMs: Math.max(1200, a.characterRenderer.getDurationMs(O)),
      data: O
    };
  }
  if (l.kind === "check") {
    const O = a.checkRenderer.normalizeData("check", {
      rawText: d,
      text: d,
      label: l.title,
      ...M
    }), W = O.timeline.events[0];
    return {
      kind: "check",
      title: l.title || (W == null ? void 0 : W.topic) || "CHECK",
      durationMs: Math.max(1200, a.checkRenderer.getDurationMs(O)),
      data: O
    };
  }
  if (l.kind === "loot") {
    const O = a.lootRenderer.normalizeData("loot", {
      rawText: d,
      text: d,
      ...M
    });
    return {
      kind: "loot",
      title: l.title || O.delta.mode.toUpperCase() || "LOOT",
      durationMs: Math.max(1200, a.lootRenderer.getDurationMs(O)),
      data: O
    };
  }
  const A = a.vignetteRenderer.normalizeData(
    "vignette",
    {
      rawText: d,
      text: d,
      headline: l.title,
      ...M
    },
    a.projectionAdapter ? { projectionAdapter: a.projectionAdapter } : void 0
  );
  return {
    kind: "vignette",
    title: l.title || A.delta.vignetteType.toUpperCase() || "SCENE",
    durationMs: Math.max(1200, a.vignetteRenderer.getDurationMs(A)),
    data: A
  };
}
function Bo(a, l, d, M) {
  const A = d.getContext("2d");
  if (!A) return !1;
  const O = Math.max(160, d.width || 320), W = Math.max(90, d.height || 180), Y = Math.max(160, Math.round(O / 2)), G = Math.max(90, Math.round(W / 2)), F = a.kernel.createOffscreen(Y, G);
  if (!F) return !1;
  const U = { w: O, h: W, vw: Y, vh: G };
  return l.kind === "fight" ? a.combatRenderer.renderFrame(
    A,
    F,
    U,
    M,
    l.durationMs,
    l.data
  ) : l.kind === "character" ? a.characterRenderer.renderFrame(
    A,
    F,
    U,
    M,
    l.durationMs,
    l.data
  ) : l.kind === "check" ? a.checkRenderer.renderFrame(
    A,
    F,
    U,
    M,
    l.durationMs,
    l.data
  ) : l.kind === "loot" ? a.lootRenderer.renderFrame(
    A,
    F,
    U,
    M,
    l.durationMs,
    l.data
  ) : a.vignetteRenderer.renderFrame(
    A,
    F,
    U,
    M,
    l.durationMs,
    l.data
  ), a.kernel.releaseCanvas(F), !0;
}
function Po(a = {}) {
  const l = Oo(a), d = Math.max(1, a.maxQueueSize ?? 12), M = [];
  let A = -1;
  const O = /* @__PURE__ */ new Set(), W = () => {
    for (const t of O)
      t();
  }, Y = (t) => {
    for (M.push(t); M.length > d; )
      M.shift();
    return A = M.length - 1, W(), t;
  }, G = (t) => Y(Io(l, t)), F = (t) => {
    const Z = To(t), j = [];
    for (const $ of Z)
      j.push(
        G({
          kind: $.kind,
          title: $.tagName.toUpperCase(),
          rawText: $.rawBody
        })
      );
    return j;
  }, U = (t, Z) => {
    var j, $, K;
    for (const h of t) {
      const i = Ao(h), e = typeof ((j = h.payload) == null ? void 0 : j.rawText) == "string" ? h.payload.rawText : typeof (($ = h.payload) == null ? void 0 : $.text) == "string" ? h.payload.text : "", f = typeof ((K = h.payload) == null ? void 0 : K.title) == "string" ? h.payload.title : h.actors.length > 0 ? `${h.type} · ${h.actors.join(" / ")}` : h.type;
      G({
        kind: i,
        title: f,
        rawText: e,
        payload: {
          ...h.payload ?? {},
          actors: h.actors,
          deltas: h.deltas,
          tone: h.tone,
          tags: h.tags ?? []
        }
      });
    }
  }, Q = (t) => {
    const Z = F(t.summary);
    t.cues.length > 0 ? U(t.cues, t.world) : Z.length === 0 && t.summary.trim().length > 0 && G({
      kind: "vignette",
      title: t.world.worldId || "SCENE",
      rawText: t.summary
    });
  }, B = () => {
    M.length = 0, A = -1, l.combatRenderer.clearCache(), l.kernel.clearBackdropCache(), W();
  }, z = () => {
    M.length = 0, A = -1, O.clear(), l.dispose();
  };
  return {
    id: a.id ?? ko,
    name: a.name ?? "HD-2D 像素剧场",
    socketVersion: Ul,
    capabilities: {
      supportsCues: !0,
      supportsThemes: !0,
      supportsAnimatedTransitions: !0
    },
    suite: l,
    onFrame: Q,
    onCues: U,
    reset: B,
    dispose: z,
    enqueueScene: G,
    enqueueFromText: F,
    getQueue: () => [...M],
    getActiveScene: () => A >= 0 ? M[A] ?? null : null,
    selectScene: (t) => t < 0 || t >= M.length ? null : (A = t, W(), M[A] ?? null),
    nextScene: () => M.length === 0 ? null : (A = (A + 1) % M.length, W(), M[A] ?? null),
    renderActiveToCanvas: (t, Z) => {
      const j = A >= 0 ? M[A] ?? null : null;
      return j ? Bo(l, j, t, Z) : !1;
    },
    subscribe: (t) => (O.add(t), () => {
      O.delete(t);
    })
  };
}
function Ho(a = {}) {
  let l = null, d = null;
  const M = () => {
    var O;
    d && (d(), d = null), l && ((O = l.dispose) == null || O.call(l), l = null);
  }, A = (O, W) => {
    M();
    const Y = O, G = Y.ownerDocument, F = G.defaultView, U = a.controller ?? Po({
      ...a,
      doc: G
    });
    a.controller || (l = U);
    const Q = G.createElement("div");
    Q.style.display = "flex", Q.style.flexDirection = "column", Q.style.gap = "8px", Q.style.width = "100%", Q.style.boxSizing = "border-box", Q.style.padding = "8px", Q.style.background = "var(--mvu-surface, #12101a)", Q.style.border = "1px solid var(--mvu-border, #3c3454)", Q.style.borderRadius = "8px", Q.style.color = "var(--mvu-txt, #f4f1ea)", Q.style.fontFamily = '"JetBrains Mono", "PingFang SC", monospace', Q.style.fontSize = "12px";
    const B = G.createElement("div");
    B.style.display = "flex", B.style.alignItems = "center", B.style.justifyContent = "space-between", B.style.gap = "8px";
    const z = G.createElement("span");
    z.style.fontWeight = "700", z.style.fontSize = "12px", z.textContent = a.title ?? "HD-2D 像素剧场";
    const t = G.createElement("div");
    t.style.display = "flex", t.style.alignItems = "center", t.style.gap = "6px";
    const Z = (w) => {
      const E = G.createElement("button");
      return E.type = "button", E.textContent = w, E.style.padding = "3px 8px", E.style.fontSize = "11px", E.style.borderRadius = "4px", E.style.border = "1px solid var(--mvu-border, #4a4068)", E.style.background = "var(--mvu-bg, #1c1829)", E.style.color = "var(--mvu-txt, #f4f1ea)", E.style.cursor = "pointer", E;
    }, j = Z("暂停"), $ = Z("重播"), K = Z("下一幕");
    t.appendChild(j), t.appendChild($), t.appendChild(K), B.appendChild(z), B.appendChild(t);
    const h = G.createElement("canvas");
    h.width = 480, h.height = 240, h.style.width = "100%", h.style.height = "180px", h.style.display = "block", h.style.borderRadius = "6px", h.style.background = "#0b0912", h.style.imageRendering = "pixelated", Q.appendChild(B), Q.appendChild(h), Y.replaceChildren(Q);
    let i = U.suite.kernel.prefs.theaterAutoPlay, e = 0, f = 0, o = 0;
    const n = () => {
      const w = W.getPluginState();
      qe(w) && typeof w.rawTheaterText == "string" && U.enqueueFromText(w.rawTheaterText);
      const E = U.getActiveScene();
      E && (z.textContent = `${E.kind.toUpperCase()} · ${E.title}`);
    }, I = () => {
      const w = U.getActiveScene();
      w && (z.textContent = `${w.kind.toUpperCase()} · ${w.title}`, U.renderActiveToCanvas(h, e));
    }, D = (w) => {
      if (!i) return;
      f === 0 && (f = w);
      const E = Math.min(100, Math.max(0, w - f));
      f = w, e += E;
      const b = U.getActiveScene();
      if (b) {
        if (e > b.durationMs) {
          e = b.durationMs, I(), i = !1, j.textContent = "播放";
          return;
        }
        I();
      }
      F && typeof F.requestAnimationFrame == "function" && (o = F.requestAnimationFrame(D));
    }, m = () => {
      i && F && typeof F.requestAnimationFrame == "function" && (f = 0, o = F.requestAnimationFrame(D));
    }, T = () => {
      if (i = !i, j.textContent = i ? "暂停" : "播放", i) {
        const w = U.getActiveScene();
        w && e >= w.durationMs && (e = 0), m();
      } else o && F && typeof F.cancelAnimationFrame == "function" && (F.cancelAnimationFrame(o), o = 0);
    }, c = () => {
      e = 0, i = !0, j.textContent = "暂停", I(), m();
    }, s = () => {
      U.nextScene(), e = 0, I();
    };
    j.addEventListener("click", T), $.addEventListener("click", c), K.addEventListener("click", s);
    const g = W.subscribe(() => {
      n(), e = 0, I();
    }), r = U.subscribe(() => {
      e = 0, I();
    });
    n(), I(), m();
    const u = () => {
      o && F && typeof F.cancelAnimationFrame == "function" && (F.cancelAnimationFrame(o), o = 0), j.removeEventListener("click", T), $.removeEventListener("click", c), K.removeEventListener("click", s), g(), r(), U.suite.kernel.releaseCanvas(h), Y.replaceChildren();
    };
    return d = u, u;
  };
  return {
    id: a.viewId ?? Do,
    pluginId: a.pluginId ?? Lo,
    slot: "stage",
    title: a.title ?? "HD-2D 像素剧场",
    socketVersion: zl,
    mount: A,
    unmount: M
  };
}
export {
  ml as CHARACTER_PARSER_VER,
  no as CHARACTER_RENDERER_VER,
  Mo as CHECK_MODULE_VER,
  di as COMBAT_BIOME_KEYS,
  vt as COMBAT_CADENCE_PROFILES,
  ot as COMBAT_LABELS,
  Lo as HD2D_STAGE_PLUGIN_ID,
  ko as HD2D_STAGE_RENDERER_ID,
  Do as HD2D_STAGE_VIEW_ID,
  bo as LOOT_MODULE_VER,
  ao as NONCOMBAT_PARSER_VER,
  Ko as VIGNETTE_MODULE_VER,
  fo as classifyCheckCategory,
  to as computeCharacterDiff,
  Rl as createCharacterParser,
  ii as createCharacterRenderer,
  Ro as createCheckRenderer,
  $n as createCombatParser,
  xn as createCombatRendererModule,
  Dn as createCombatVfxExt,
  Ho as createHd2dStageCustomView,
  Po as createHd2dStageRenderer,
  Oo as createHd2dTheaterSuite,
  _o as createLootRenderer,
  ti as createNoncombatActorHelper,
  li as createNoncombatParser,
  pn as createStageCanvasKernel,
  Eo as createVignetteRenderer,
  ui as decodeSpriteDna,
  To as detectHd2dTheaterTags,
  so as detectSettlement,
  co as detectVignetteDiff,
  yl as extractTraits,
  io as normalizeCharacterScene,
  ho as normalizeCheckScene,
  uo as normalizeLootScene,
  ro as normalizeTurnDelta,
  yo as normalizeVignetteScene,
  wi as parsePanelMetrics,
  Bo as renderCompiledSceneToCanvas,
  bl as resolveActiveScopeId,
  lo as resolveBankEntry
};
