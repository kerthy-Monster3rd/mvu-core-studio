/**
 * MVU_CARD_ADAPTER v2.1.0 — Multi-format character card & CQ Rig parser.
 * Pure TypeScript (Zero DOM / Zero Node / Zero atob / Zero TextDecoder / Zero Buffer).
 * Supports SillyTavern V1/V2/V3 JSON, PNG tEXt/iTXt `chara`/`ccv3` chunks, MVU <character> text, and CQ 2.1 Rig JSON.
 */
import { normalizeRig, validateRig } from "./cqPixelEngine.js";
import { isRecord } from "./palettes.js";
import type { CqRig } from "./types.js";

export const ADAPTER_VER = "2.1.0-card-auto";

export interface CardDetailEntry {
  k: string;
  v: string;
}

export interface ParsedCardCharacter {
  target: string;
  coreName: string;
  camp: string;
  role: string;
  panel: string;
  keywords: string[];
  details: CardDetailEntry[];
}

export interface ImportedCardResult {
  importKind: "character_card" | "pixel_rig";
  sourceFormat: string;
  loc: string;
  parsed: ParsedCardCharacter;
  customRig: CqRig | null;
}

const B64_LOOKUP = (() => {
  const table = new Int16Array(128).fill(-1);
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  for (let i = 0; i < alphabet.length; i++) {
    table[alphabet.charCodeAt(i)] = i;
  }
  // Support URL-safe base64 variants
  table["-".charCodeAt(0)] = 62;
  table["_".charCodeAt(0)] = 63;
  return table;
})();

/**
 * Pure-TS Base64 decoder (zero `atob`, zero `Buffer`).
 */
export function decodeBase64ToBytes(b64: string): Uint8Array {
  const clean = b64.replace(/[\s=]+/g, "");
  const len = clean.length;
  if (len === 0) return new Uint8Array(0);

  const outLen = Math.floor((len * 3) / 4);
  const out = new Uint8Array(outLen);
  let outIdx = 0;
  let i = 0;

  while (i < len) {
    const c0 = clean.charCodeAt(i++);
    const c1 = i < len ? clean.charCodeAt(i++) : -1;
    const c2 = i < len ? clean.charCodeAt(i++) : -1;
    const c3 = i < len ? clean.charCodeAt(i++) : -1;

    const v0 = c0 >= 0 && c0 < 128 ? (B64_LOOKUP[c0] ?? -1) : -1;
    const v1 = c1 >= 0 && c1 < 128 ? (B64_LOOKUP[c1] ?? -1) : -1;
    const v2 = c2 >= 0 && c2 < 128 ? (B64_LOOKUP[c2] ?? -1) : -1;
    const v3 = c3 >= 0 && c3 < 128 ? (B64_LOOKUP[c3] ?? -1) : -1;

    if (v0 < 0 || v1 < 0) break;
    out[outIdx++] = ((v0 << 2) | (v1 >> 4)) & 0xff;
    if (v2 >= 0 && outIdx < outLen) {
      out[outIdx++] = (((v1 & 0x0f) << 4) | (v2 >> 2)) & 0xff;
    }
    if (v3 >= 0 && outIdx < outLen) {
      out[outIdx++] = (((v2 & 0x03) << 6) | v3) & 0xff;
    }
  }

  return outIdx === outLen ? out : out.subarray(0, outIdx);
}

/**
 * Pure-TS UTF-8 decoder (zero `TextDecoder`, zero `Buffer`).
 */
export function decodeUtf8Bytes(bytes: Uint8Array): string {
  const len = bytes.length;
  if (len === 0) return "";

  let i = 0;
  // Strip optional UTF-8 BOM
  if (len >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    i = 3;
  }

  const chunks: string[] = [];
  let acc = "";

  const pushChar = (ch: string): void => {
    acc += ch;
    if (acc.length >= 4096) {
      chunks.push(acc);
      acc = "";
    }
  };

  while (i < len) {
    const b0 = bytes[i++] ?? 0;
    if (b0 < 0x80) {
      pushChar(String.fromCharCode(b0));
    } else if (b0 >= 0xc2 && b0 <= 0xdf) {
      if (i >= len) {
        pushChar("\uFFFD");
        break;
      }
      const b1 = bytes[i] ?? 0;
      if ((b1 & 0xc0) !== 0x80) {
        pushChar("\uFFFD");
        continue;
      }
      i++;
      const cp = ((b0 & 0x1f) << 6) | (b1 & 0x3f);
      pushChar(String.fromCharCode(cp));
    } else if (b0 >= 0xe0 && b0 <= 0xef) {
      if (i + 1 >= len) {
        pushChar("\uFFFD");
        break;
      }
      const b1 = bytes[i] ?? 0;
      const b2 = bytes[i + 1] ?? 0;
      if (
        (b1 & 0xc0) !== 0x80 ||
        (b2 & 0xc0) !== 0x80 ||
        (b0 === 0xe0 && b1 < 0xa0) ||
        (b0 === 0xed && b1 >= 0xa0)
      ) {
        pushChar("\uFFFD");
        continue;
      }
      i += 2;
      const cp = ((b0 & 0x0f) << 12) | ((b1 & 0x3f) << 6) | (b2 & 0x3f);
      pushChar(String.fromCharCode(cp));
    } else if (b0 >= 0xf0 && b0 <= 0xf4) {
      if (i + 2 >= len) {
        pushChar("\uFFFD");
        break;
      }
      const b1 = bytes[i] ?? 0;
      const b2 = bytes[i + 1] ?? 0;
      const b3 = bytes[i + 2] ?? 0;
      if (
        (b1 & 0xc0) !== 0x80 ||
        (b2 & 0xc0) !== 0x80 ||
        (b3 & 0xc0) !== 0x80 ||
        (b0 === 0xf0 && b1 < 0x90) ||
        (b0 === 0xf4 && b1 >= 0x90)
      ) {
        pushChar("\uFFFD");
        continue;
      }
      i += 3;
      const cp = ((b0 & 0x07) << 18) | ((b1 & 0x3f) << 12) | ((b2 & 0x3f) << 6) | (b3 & 0x3f);
      pushChar(String.fromCodePoint(cp));
    } else {
      pushChar("\uFFFD");
    }
  }

  if (acc.length > 0) chunks.push(acc);
  return chunks.join("");
}

export function decodeBase64Utf8(b64: string): string {
  const bytes = decodeBase64ToBytes(b64);
  return decodeUtf8Bytes(bytes);
}

function decodeAscii(u8: Uint8Array, start: number, end: number): string {
  let out = "";
  for (let i = start; i < end; i++) {
    out += String.fromCharCode(u8[i] ?? 0);
  }
  return out;
}

/**
 * Extract SillyTavern `chara` / `ccv3` Base64 JSON payload from PNG tEXt / iTXt chunks.
 */
export function extractCharaFromPngBytes(bytes: Uint8Array): Record<string, unknown> | null {
  if (!(bytes instanceof Uint8Array) || bytes.length < 33) return null;
  // PNG magic: 89 50 4E 47 0D 0A 1A 0A
  if (bytes[0] !== 0x89 || bytes[1] !== 0x50 || bytes[2] !== 0x4e || bytes[3] !== 0x47) return null;

  let off = 8;
  while (off + 12 <= bytes.length) {
    const b0 = bytes[off] ?? 0;
    const b1 = bytes[off + 1] ?? 0;
    const b2 = bytes[off + 2] ?? 0;
    const b3 = bytes[off + 3] ?? 0;
    const len = ((b0 << 24) | (b1 << 16) | (b2 << 8) | b3) >>> 0;
    const type = decodeAscii(bytes, off + 4, off + 8);
    const dataStart = off + 8;
    const dataEnd = dataStart + len;
    if (dataEnd > bytes.length) break;

    if (type === "tEXt" || type === "iTXt") {
      let nul = dataStart;
      while (nul < dataEnd && bytes[nul] !== 0) nul++;
      const keyword = decodeAscii(bytes, dataStart, nul).toLowerCase();
      if (keyword === "chara" || keyword === "ccv3") {
        let textStart = nul + 1;
        if (type === "iTXt") {
          // compressionFlag(1), compressionMethod(1), langTag\0, translated\0
          textStart += 2;
          while (textStart < dataEnd && bytes[textStart] !== 0) textStart++;
          textStart++;
          while (textStart < dataEnd && bytes[textStart] !== 0) textStart++;
          textStart++;
        }
        if (textStart <= dataEnd) {
          const b64Str = decodeAscii(bytes, textStart, dataEnd);
          const jsonStr = decodeBase64Utf8(b64Str);
          if (jsonStr) {
            try {
              const parsed: unknown = JSON.parse(jsonStr);
              if (isRecord(parsed)) return parsed;
            } catch {
              // continue scanning remaining chunks
            }
          }
        }
      }
    }

    off = dataEnd + 4; // skip CRC
    if (type === "IEND") break;
  }
  return null;
}

/**
 * Parse MVU `<character>` key-value text format.
 */
export function parseMvuCharacterText(rawText: string): ImportedCardResult | null {
  const cleaned = String(rawText || "")
    .replace(/<\/?character>/gi, "")
    .trim();
  if (!cleaned) return null;

  const lines = cleaned
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
  const kv: Record<string, string> = {};
  const details: CardDetailEntry[] = [];

  for (const line of lines) {
    for (const seg of line
      .split(/[|｜]/)
      .map((s) => s.trim())
      .filter(Boolean)) {
      const idx = seg.search(/[:：]/);
      if (idx <= 0) continue;
      const k = seg.slice(0, idx).trim();
      const v = seg.slice(idx + 1).trim();
      if (!k || !v) continue;
      kv[k] = v;
      if (!/^(?:名称|角色|名字|目标|阵营|职阶|职业|身份|面板|关键词|标签|地点|场景)$/.test(k)) {
        details.push({ k, v });
      }
    }
  }

  const target = kv["名称"] || kv["角色"] || kv["名字"] || kv["目标"] || "";
  if (!target && !details.length) return null;

  const kwStr = kv["关键词"] || kv["标签"] || "";
  const keywords = kwStr
    ? kwStr
        .split(/[,，、/\s]+/)
        .filter(Boolean)
        .slice(0, 6)
    : [];
  const resolvedTarget = target || "导入角色";
  const coreName = (resolvedTarget.split(/[·•(（]/)[0] ?? resolvedTarget).trim();

  return {
    importKind: "character_card",
    sourceFormat: "mvu_character_text",
    loc: kv["地点"] || kv["场景"] || "旧城区石街",
    parsed: {
      target: resolvedTarget,
      coreName,
      camp:
        kv["阵营"] ||
        (/敌|反派|魔王|首领/.test(cleaned)
          ? "敌方"
          : /友|同伴|骑士|盟友/.test(cleaned)
            ? "友方"
            : "中立"),
      role: kv["职阶"] || kv["职业"] || kv["身份"] || "冒险者",
      panel: kv["面板"] || "HP:48 | AC:15 | DC:13",
      keywords,
      details: details.length ? details : [{ k: "外观武装", v: cleaned.slice(0, 140) }],
    },
    customRig: null,
  };
}

/**
 * Adapt SillyTavern V1/V2/V3 character card JSON to MVU visual semantics.
 */
export function adaptSillyTavernCard(cardObj: unknown): ImportedCardResult | null {
  if (!isRecord(cardObj)) return null;
  const hasNestedData = isRecord(cardObj.data);
  const d: Record<string, unknown> =
    hasNestedData && isRecord(cardObj.data) ? cardObj.data : cardObj;
  if (!d.name && !d.description && !d.personality) return null;

  const name = String(d.name || "未命名角色").trim();
  const coreName = (name.split(/[·•(（\s]/)[0] ?? "").trim() || name;
  const desc = String(d.description || "").trim();
  const personality = String(d.personality || "").trim();
  const scenario = String(d.scenario || "").trim();
  const firstMes = String(d.first_mes || "").trim();
  const tags = Array.isArray(d.tags) ? d.tags.map((t) => String(t).trim()).filter(Boolean) : [];
  const probe = `${name} ${desc} ${personality} ${tags.join(" ")}`;

  // Camp inference
  let camp = "中立";
  if (/enemy|villain|boss|demon|敌方|反派|魔王|邪恶|首领|敌人/i.test(probe)) camp = "敌方";
  else if (
    /ally|companion|hero|knight|paladin|friend|友方|同伴|盟友|骑士|勇者|伙伴|守护/i.test(probe)
  ) {
    camp = "友方";
  }

  // Role inference
  let role = tags[0] || "";
  if (!role) {
    if (/knight|paladin|骑士|圣骑/i.test(probe)) role = "圣殿骑士";
    else if (/mage|witch|wizard|sorcerer|法师|魔女|术士/i.test(probe)) role = "秘法术士";
    else if (/assassin|rogue|thief|刺客|盗贼|影/i.test(probe)) role = "暗影行者";
    else if (/detective|investigator|侦探|调查员/i.test(probe)) role = "调查员";
    else if (/mech|cyborg|android|机甲|义体|构造/i.test(probe)) role = "机甲构装";
    else if (/demon|lord|boss|魔王|领主/i.test(probe)) role = "深渊领主";
    else if (/archer|ranger|hunter|弓|游侠|猎手/i.test(probe)) role = "荒野游侠";
    else role = "导入角色";
  }

  // Panel inference
  const hpM = probe.match(/(?:HP|生命)\s*[:：=]?\s*(\d+)/i);
  const acM = probe.match(/(?:AC|护甲)\s*[:：=]?\s*(\d+)/i);
  const dcM = probe.match(/(?:DC|难度)\s*[:：=]?\s*(\d+)/i);
  let panel = "";
  if (hpM || acM || dcM) {
    const parts: string[] = [];
    if (hpM && hpM[1]) parts.push(`HP:${hpM[1]}`);
    if (acM && acM[1]) parts.push(`AC:${acM[1]}`);
    if (dcM && dcM[1]) parts.push(`DC:${dcM[1]}`);
    panel = parts.join(" | ");
  } else if (
    /civilian|student|merchant|平民|学者|店主|日常/i.test(probe) &&
    !/sword|gun|magic|剑|枪|魔|战/i.test(probe)
  ) {
    panel = "平民";
  } else {
    panel = camp === "敌方" ? "HP:88 | AC:17 | DC:15" : "HP:56 | AC:16 | DC:14";
  }

  // Quote extraction
  let quote = "";
  const qM = firstMes.match(/[“"「『]([^”"」』]{4,40})[”"」』]/);
  if (qM && qM[1]) quote = qM[1].trim();
  else if (firstMes)
    quote = firstMes
      .replace(/\*[^*]*\*/g, "")
      .trim()
      .slice(0, 34);

  // Bilingual visual keyword hints
  const enHints: string[] = [];
  if (/wing|angel|羽翼|翅膀/i.test(probe)) enHints.push("羽翼");
  if (/horn|demon|角/i.test(probe)) enHints.push("双角");
  if (/crown|princess|queen|king|皇冠|王冠/i.test(probe)) enHints.push("皇冠");
  if (/hood|cloak|兜帽|斗篷/i.test(probe)) enHints.push("兜帽 披风");
  if (/hat|fedora|帽/i.test(probe)) enHints.push("宽檐帽");
  if (/helmet|armor|plate|重盔|板甲/i.test(probe)) enHints.push("重盔 重装板甲");
  if (/visor|goggle|cyber|目镜|赛博/i.test(probe)) enHints.push("战术目镜");
  if (/long hair|silver hair|white hair|长发|白发/i.test(probe)) enHints.push("长发");
  if (/ponytail|马尾/i.test(probe)) enHints.push("高马尾");
  if (/sword|blade|katana|剑|刀/i.test(probe)) enHints.push("长剑");
  if (/staff|wand|法杖|魔杖/i.test(probe)) enHints.push("法杖");
  if (/gun|rifle|pistol|枪/i.test(probe)) enHints.push("步枪");
  if (/bow|arrow|弓|箭/i.test(probe)) enHints.push("长弓");
  if (/dagger|knife|匕首/i.test(probe)) enHints.push("双匕首");
  if (/shield|盾/i.test(probe)) enHints.push("大盾");
  if (/robe|法袍|长袍/i.test(probe)) enHints.push("法袍");
  if (/coat|suit|风衣|大衣/i.test(probe)) enHints.push("风衣");

  const details: CardDetailEntry[] = [
    { k: "外观武装", v: `${desc.slice(0, 160)} ${enHints.join(" ")}`.trim() },
  ];
  if (personality) details.push({ k: "性格底色", v: personality.slice(0, 60) });
  if (quote) details.push({ k: "典型台词", v: quote });

  const specStr = typeof cardObj.spec === "string" ? cardObj.spec : "";
  const sourceFormat =
    specStr === "chara_card_v3"
      ? "sillytavern_v3_json"
      : hasNestedData
        ? "sillytavern_v2_json"
        : "sillytavern_v1_json";

  return {
    importKind: "character_card",
    sourceFormat,
    loc: scenario ? scenario.slice(0, 16) : "异界回廊",
    parsed: {
      target: name,
      coreName,
      camp,
      role,
      panel,
      keywords: (tags.length ? tags : enHints).slice(0, 5),
      details,
    },
    customRig: null,
  };
}

function parseDetailsArray(raw: unknown): CardDetailEntry[] {
  if (!Array.isArray(raw)) return [];
  const out: CardDetailEntry[] = [];
  for (const item of raw) {
    if (isRecord(item) && typeof item.k === "string" && typeof item.v === "string") {
      out.push({ k: item.k, v: item.v });
    }
  }
  return out;
}

/**
 * Unified import entrypoint: auto-detects PNG chara card, CQ 2.1 Rig JSON, SillyTavern V1/V2/V3 JSON, or MVU <character> text.
 */
export function parseImportedPayload(
  input: Uint8Array | string | Record<string, unknown>,
): ImportedCardResult {
  if (input instanceof Uint8Array) {
    const cardObj = extractCharaFromPngBytes(input);
    if (!cardObj) throw new Error("PNG 文件中未检测到 SillyTavern 角色卡 (chara) 元数据");
    const adapted = adaptSillyTavernCard(cardObj);
    if (!adapted) throw new Error("PNG 角色卡元数据格式不完整");
    adapted.sourceFormat = "sillytavern_png_card";
    return adapted;
  }

  let obj: Record<string, unknown> | null = null;
  if (typeof input === "string") {
    const trimmed = input.trim();
    if (!trimmed) throw new Error("导入内容为空");
    if (trimmed.startsWith("{")) {
      try {
        const parsed: unknown = JSON.parse(trimmed);
        if (!isRecord(parsed)) throw new Error("JSON 根节点不是对象");
        obj = parsed;
      } catch (e) {
        const msg = e instanceof Error ? e.message : String(e);
        throw new Error("JSON 语法错误: " + msg);
      }
    } else {
      const txtRes = parseMvuCharacterText(trimmed);
      if (txtRes) return txtRes;
      throw new Error("未能识别的文本格式，请粘贴角色卡 JSON、2.1 绘图 Rig JSON 或键值对角色描述");
    }
  } else if (isRecord(input)) {
    obj = input;
  } else {
    throw new Error("不支持的导入类型");
  }

  // Branch 1: CQPixelEngine v2.1 Rig JSON
  if (Array.isArray(obj.layers) && obj.stageW && obj.stageH) {
    const chk = validateRig(obj);
    if (!chk.ok) throw new Error("2.1 Rig 校验失败: " + chk.errors.join("; "));
    const normRig = normalizeRig(obj);
    const rigName = String(normRig.name || normRig.id || "导入像素绘图").trim();
    const coreName = (rigName.split(/[·•(（\s]/)[0] ?? "").trim() || rigName;
    return {
      importKind: "pixel_rig",
      sourceFormat: "cq21_rig_json",
      loc: "版画工坊舞台",
      parsed: {
        target: rigName,
        coreName,
        camp: "友方",
        role: `2.1自定义绘图 (${normRig.layers.length}层)`,
        panel: "HP:64 | AC:16 | DC:14",
        keywords: ["自定义Rig", `${normRig.stageW}x${normRig.stageH}`],
        details: [
          {
            k: "外观武装",
            v: `来自 CQPixelEngine v2.1 工坊导入，共 ${normRig.layers.length} 个骨骼部件层`,
          },
          { k: "典型台词", v: "已自动适配 02_character 剧场骨骼管线。" },
        ],
      },
      customRig: normRig,
    };
  }

  // Branch 2: SillyTavern V1/V2/V3 character card JSON
  const stAdapted = adaptSillyTavernCard(obj);
  if (stAdapted) return stAdapted;

  // Branch 3: Direct MVU parsed object
  if (obj.target || obj.coreName) {
    const target = String(obj.target || obj.coreName);
    const coreName = String(obj.coreName || obj.target);
    return {
      importKind: "character_card",
      sourceFormat: "mvu_parsed_json",
      loc: typeof obj.loc === "string" && obj.loc ? obj.loc : "旧城区石街",
      parsed: {
        target,
        coreName,
        camp: String(obj.camp || "中立"),
        role: String(obj.role || "冒险者"),
        panel: String(obj.panel || "HP:50 | AC:15"),
        keywords: Array.isArray(obj.keywords) ? obj.keywords.map((k) => String(k)) : [],
        details: parseDetailsArray(obj.details),
      },
      customRig: null,
    };
  }

  throw new Error("JSON 既不是 CQPixelEngine 2.1 绘图 Rig，也不是 SillyTavern/MVU 角色卡");
}
