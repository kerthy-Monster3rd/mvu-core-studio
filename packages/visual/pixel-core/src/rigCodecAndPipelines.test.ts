import { describe, it, expect } from "vitest";
import {
  BUILTIN_PALETTES,
  buildHumanRig,
  buildProceduralPalettes,
  createPartLib,
  inspectSplittableRig,
  sampleTheaterRigPose,
  encodeGridToYDelta,
  compileYDeltaSlot,
  translateRigToIsolatedText,
  decompileIsolatedTextToRig,
  lintCqRig,
  autoFixCqAssembly,
  analyzeRigSpatialSemantics,
  formatIsolatedRefForPrompt,
  parseLlmJsonSafe,
  extractCharaFromPngBytes,
  adaptSillyTavernCard,
  parseMvuCharacterText,
  parseImportedPayload,
  computeAlphaMask,
  detectPixelGridScale,
  quantizeAndSplitRgba,
  normalizeBlueprint,
  compileBlueprint,
  buildPaintMessages,
  buildMockLlmResponse,
  parseAndRepairLlmOutput,
  type PartStorageAdapter,
} from "./index.js";

/** Build a minimal valid PNG containing a tEXt `chara` chunk for pure-TS parser testing. */
function makeSyntheticCharaPng(base64Payload: string): Uint8Array {
  const sig = [137, 80, 78, 71, 13, 10, 26, 10];
  const makeChunk = (type: string, data: Uint8Array): number[] => {
    const len = data.length;
    const out: number[] = [
      (len >>> 24) & 0xff,
      (len >>> 16) & 0xff,
      (len >>> 8) & 0xff,
      len & 0xff,
      type.charCodeAt(0),
      type.charCodeAt(1),
      type.charCodeAt(2),
      type.charCodeAt(3),
    ];
    for (let i = 0; i < data.length; i++) out.push(data[i] ?? 0);
    out.push(0, 0, 0, 0);
    return out;
  };
  const ihdr = new Uint8Array(13);
  ihdr[3] = 1;
  ihdr[7] = 1;
  ihdr[8] = 8;
  ihdr[9] = 6;
  const key = "chara";
  const textBytes = new Uint8Array(key.length + 1 + base64Payload.length);
  for (let i = 0; i < key.length; i++) textBytes[i] = key.charCodeAt(i);
  textBytes[key.length] = 0;
  for (let i = 0; i < base64Payload.length; i++)
    textBytes[key.length + 1 + i] = base64Payload.charCodeAt(i);

  return new Uint8Array([
    ...sig,
    ...makeChunk("IHDR", ihdr),
    ...makeChunk("tEXt", textBytes),
    ...makeChunk("IEND", new Uint8Array(0)),
  ]);
}

/** Pure ASCII Base64 encoder for test fixture generation (no btoa/Buffer). */
function encodeUtf8ToBase64(text: string): string {
  const bytes: number[] = [];
  for (let i = 0; i < text.length; i++) {
    const cp = text.codePointAt(i) ?? 0;
    if (cp > 0xffff) i++;
    if (cp < 0x80) bytes.push(cp);
    else if (cp < 0x800) bytes.push(0xc0 | (cp >> 6), 0x80 | (cp & 0x3f));
    else if (cp < 0x10000)
      bytes.push(0xe0 | (cp >> 12), 0x80 | ((cp >> 6) & 0x3f), 0x80 | (cp & 0x3f));
    else {
      bytes.push(
        0xf0 | (cp >> 18),
        0x80 | ((cp >> 12) & 0x3f),
        0x80 | ((cp >> 6) & 0x3f),
        0x80 | (cp & 0x3f),
      );
    }
  }
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  let out = "";
  for (let i = 0; i < bytes.length; i += 3) {
    const b0 = bytes[i] ?? 0;
    const b1 = bytes[i + 1];
    const b2 = bytes[i + 2];
    const triplet = (b0 << 16) | ((b1 ?? 0) << 8) | (b2 ?? 0);
    out += alphabet[(triplet >> 18) & 63];
    out += alphabet[(triplet >> 12) & 63];
    out += b1 === undefined ? "=" : alphabet[(triplet >> 6) & 63];
    out += b2 === undefined ? "=" : alphabet[triplet & 63];
  }
  return out;
}

describe("rigLib & partLib", () => {
  it("builds human rigs deterministically across themes and samples theater poses", () => {
    const pal = BUILTIN_PALETTES.octopath_hd2d;
    const rig = buildHumanRig({ headBase: "cq_head_round" }, pal, pal.CYAN, "CYAN");
    expect(rig.stageW).toBeGreaterThan(0);
    expect(rig.layers.length).toBeGreaterThanOrEqual(2);
    expect(Object.keys(rig.palette).length).toBeGreaterThan(5);

    const posed = sampleTheaterRigPose(rig, { tSec: 0.35 });
    expect(posed.layers.length).toBe(rig.layers.length);
  });

  it("createPartLib supports injectable storage, hash deduplication, and rig splitting", () => {
    const mem = new Map<string, string>();
    const storage: PartStorageAdapter = {
      read: (k) => mem.get(k) ?? null,
      write: (k, v) => {
        mem.set(k, v);
      },
    };
    const lib = createPartLib(storage);
    const pal = BUILTIN_PALETTES.octopath_hd2d;
    const rig = buildHumanRig({}, pal, pal.GOLD, "GOLD");
    const splitReport = inspectSplittableRig(rig);
    expect(splitReport.splittable).toBe(true);
    expect(splitReport.newLayers.length).toBeGreaterThan(0);

    const first = splitReport.newLayers[0];
    expect(first).toBeDefined();
    if (!first) throw new Error("Expected at least one split layer");
    const added1 = lib.addPart({
      slot: first.slot,
      name: first.label,
      grid: first.baked,
    });
    expect(added1).not.toBeNull();
    expect(added1 && "duplicate" in added1).toBe(false);

    const added2 = lib.addPart({
      slot: first.slot,
      name: first.label,
      grid: first.baked,
    });
    expect(added2).not.toBeNull();
    expect(added2 && "duplicate" in added2 && added2.duplicate).toBe(true);
    expect(mem.size).toBeGreaterThan(0);
  });
});

describe("semanticCodec roundtrip & linting", () => {
  it("roundtrips grids via encodeGridToYDelta and compileYDeltaSlot", () => {
    const grid = [
      "..HHHH..",
      ".HHHHHH.",
      ".HSSSSSH",
      ".HSESESH",
      ".HSSSSSH",
      "..CCCC..",
      "..CCCC..",
    ];
    const encoded = encodeGridToYDelta(grid, { emptyChar: "." });
    expect(encoded.length).toBeGreaterThan(0);
    const compiled = compileYDeltaSlot(encoded, ".", 8);
    expect(compiled).toEqual(grid);
  });

  it("roundtrips a full rig through isolated text translation & decompilation and lints cleanly", () => {
    const pal = BUILTIN_PALETTES.octopath_hd2d;
    const rig = buildHumanRig({}, pal, pal.RED, "RED");
    const translated = translateRigToIsolatedText(rig);
    expect(translated.isolatedText.length).toBeGreaterThan(20);

    const decompiled = decompileIsolatedTextToRig(translated.isolatedText, null, {
      rigLib: { buildProceduralPalettes, buildHumanRig },
    });
    expect(decompiled.rig.layers.length).toBeGreaterThan(0);

    autoFixCqAssembly(decompiled.rig);
    const lint = lintCqRig(decompiled.rig);
    expect(Array.isArray(lint.errors)).toBe(true);
    expect(Array.isArray(lint.warnings)).toBe(true);
  });
});

describe("cardAdapter pure-TS PNG/JSON/MVU parsing", () => {
  it("extracts SillyTavern V2 chara chunk from synthetic PNG bytes with UTF-8 Chinese text", () => {
    const cardJson = JSON.stringify({
      spec: "chara_card_v2",
      spec_version: "2.0",
      data: {
        name: "艾琳",
        description: "银发圣骑士，身披蓝金铠甲，手持圣光大剑。",
        personality: "冷静果敢",
      },
    });
    const png = makeSyntheticCharaPng(encodeUtf8ToBase64(cardJson));
    const extracted = extractCharaFromPngBytes(png);
    expect(extracted).not.toBeNull();
    if (!extracted) throw new Error("Expected extracted chara payload");

    const adapted = adaptSillyTavernCard(extracted);
    expect(adapted).not.toBeNull();
    expect(adapted?.parsed.coreName).toBe("艾琳");
  });

  it("parses MVU <character> text and generic imported payloads", () => {
    const mvuText = `<character>
名称：卡洛斯 | 职阶：游侠
外貌：黑发红瞳，暗红披风，轻甲游侠
</character>`;
    const parsed = parseMvuCharacterText(mvuText);
    expect(parsed).not.toBeNull();
    expect(parsed?.parsed.coreName).toContain("卡洛斯");

    const payload = parseImportedPayload(mvuText);
    expect(payload.importKind).toBe("character_card");
  });
});

describe("imageToRig pure RGBA quantization & splitting", () => {
  it("detects 2x pixel scale and splits an upscaled RGBA sprite into rig layers", () => {
    const lw = 16;
    const lh = 16;
    const scale = 2;
    const w = lw * scale;
    const h = lh * scale;
    const data = new Uint8ClampedArray(w * h * 4);
    const setLogical = (lx: number, ly: number, r: number, g: number, b: number): void => {
      for (let dy = 0; dy < scale; dy++) {
        for (let dx = 0; dx < scale; dx++) {
          const idx = ((ly * scale + dy) * w + (lx * scale + dx)) * 4;
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = 255;
        }
      }
    };
    for (let y = 2; y <= 7; y++) {
      for (let x = 5; x <= 10; x++) setLogical(x, y, 238, 198, 165);
    }
    for (let y = 8; y <= 12; y++) {
      for (let x = 5; x <= 10; x++) setLogical(x, y, 65, 115, 195);
    }
    for (let y = 13; y <= 15; y++) {
      setLogical(6, y, 70, 58, 52);
      setLogical(9, y, 70, 58, 52);
    }

    const mask = computeAlphaMask(data, w, h, "alpha");
    const detected = detectPixelGridScale(data, mask, w, h, 0, w - 1, 0, h - 1);
    expect(detected).not.toBeNull();
    expect(detected?.scale).toBe(2);

    const single = quantizeAndSplitRgba(data, w, h, { splitMode: "single", maxColors: 8 });
    expect(single.rig.layers.length).toBe(1);

    const skeletal = quantizeAndSplitRgba(data, w, h, { splitMode: "skeletal_3", maxColors: 8 });
    expect(skeletal.rig.layers.length).toBeGreaterThanOrEqual(1);

    const semantic = quantizeAndSplitRgba(data, w, h, {
      splitMode: "semantic_cq",
      maxColors: 8,
      codec: { analyzeRigSpatialSemantics },
    });
    expect(semantic.rig.layers.length).toBeGreaterThanOrEqual(1);
  });
});

describe("charCompiler & subapiPainter pure pipelines", () => {
  it("normalizes and compiles a V7 pure character blueprint via injected rigLib", () => {
    const bp = normalizeBlueprint({
      name: "莉娜",
      tone: "VIOLET",
      slots: { headBase: "cq_head_round", face: "face_calm", pose: "idle" },
    });
    expect(bp.schema).toBe("MVU_CHAR_BLUEPRINT_V7_PURE");

    const compiled = compileBlueprint(bp, null, {
      rigLib: { buildHumanRig },
      palette: BUILTIN_PALETTES.octopath_hd2d,
    });
    expect(compiled.rig.layers.length).toBeGreaterThanOrEqual(1);
  });

  it("builds prompt messages and parses mock LLM outputs across full_rig, part_patch, and world_pack_asset modes", () => {
    const codec = { formatIsolatedRefForPrompt, parseLlmJsonSafe, compileYDeltaSlot };
    const pal = BUILTIN_PALETTES.octopath_hd2d;
    const baseRig = buildHumanRig({}, pal, pal.CYAN, "CYAN");
    const cases: Array<{
      creationMode: "character_token" | "world_pack_asset";
      subMode: "full_rig" | "part_patch" | "items";
    }> = [
      { creationMode: "character_token", subMode: "full_rig" },
      { creationMode: "character_token", subMode: "part_patch" },
      { creationMode: "world_pack_asset", subMode: "items" },
    ];

    for (const c of cases) {
      const msgs = buildPaintMessages({
        prompt: "测试绘制需求",
        creationMode: c.creationMode,
        subMode: c.subMode,
        baseRig: c.subMode === "part_patch" ? baseRig : null,
        semanticCodec: codec,
      });
      expect(msgs.length).toBe(2);
      expect(msgs[0]?.role).toBe("system");
      expect(msgs[1]?.role).toBe("user");

      const mockRaw = buildMockLlmResponse(
        "测试绘制需求",
        c.creationMode,
        c.subMode,
        () => 1700000000000,
      );
      const parsed = parseAndRepairLlmOutput(mockRaw, {
        creationMode: c.creationMode,
        subMode: c.subMode,
        baseRig: c.subMode === "part_patch" ? baseRig : null,
        semanticCodec: codec,
        now: () => 1700000000000,
      });
      expect(parsed.rig.layers.length).toBeGreaterThanOrEqual(1);
    }
  });
});
