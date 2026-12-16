import { isRecord } from "../palettes.js";
import type { BlendMode, PixelGrid } from "../types.js";
import type { IsolatedPartEntry, IsolatedRefBundle } from "./types.js";

export const RE_THINK = /<(think|thinking|thought|reasoning|analysis)[^>]*>[\s\S]*?<\/\1\s*>/gi;

export function toStringRows(grid: PixelGrid): string[] {
  return grid.map((row) => (Array.isArray(row) ? row.join("") : row));
}

export function isMatrixGrid(grid: PixelGrid): grid is string[][] {
  return grid.length > 0 && Array.isArray(grid[0]);
}

export function isStringGrid(grid: PixelGrid): grid is string[] {
  return grid.length > 0 && typeof grid[0] === "string";
}

export function toBlendMode(v: unknown): BlendMode {
  if (v === "add" || v === "screen") return v;
  return "normal";
}

export function stripJsonCommentsSafe(str: string): string {
  let out = "";
  let inStr = false;
  let esc = false;
  for (let i = 0; i < str.length; i++) {
    const ch = str[i] ?? "";
    const nxt = str[i + 1] ?? "";
    if (inStr) {
      out += ch;
      if (esc) esc = false;
      else if (ch === "\\") esc = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') {
      inStr = true;
      out += ch;
      continue;
    }
    if (ch === "/" && nxt === "/") {
      while (i < str.length && str[i] !== "\n") i++;
      out += "\n";
      continue;
    }
    if (ch === "/" && nxt === "*") {
      i += 2;
      while (i < str.length && !(str[i] === "*" && str[i + 1] === "/")) i++;
      i++;
      continue;
    }
    out += ch;
  }
  return out;
}

export function parseLlmJsonSafe(rawText: string): Record<string, unknown> {
  const clean = String(rawText || "")
    .replace(RE_THINK, "")
    .replace(/^```(?:json|javascript|js|text)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  const a = clean.indexOf("{");
  const b = clean.lastIndexOf("}");
  if (a < 0 || b <= a) throw new Error("返回内容中未检测到有效 JSON 对象");
  const slice = stripJsonCommentsSafe(clean.slice(a, b + 1)).replace(/,\s*([}\]])/g, "$1");
  const parsed: unknown = JSON.parse(slice);
  if (!isRecord(parsed)) throw new Error("返回内容中未检测到有效 JSON 对象");
  return parsed;
}

export function extractSlotRows(spec: unknown): string[] {
  if (!isRecord(spec)) return [];
  const cand = spec.yRows ?? spec.rows ?? spec.lines ?? spec.grid ?? spec.pixels;
  if (Array.isArray(cand)) return cand.map((r) => String(r ?? ""));
  if (typeof cand === "string" && cand.trim()) {
    return cand
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

export function compressRowRle(row: string): string {
  const s = String(row || "");
  if (!s) return "";
  let out = "";
  let i = 0;
  while (i < s.length) {
    const ch = s[i] ?? "";
    let j = i + 1;
    while (j < s.length && s[j] === ch) j++;
    const run = j - i;
    out += run >= 4 ? ch + run : s.slice(i, j);
    i = j;
  }
  return out;
}

export function expandRowRle(row: string): string {
  const s = String(row || "");
  if (!/[0-9]/.test(s)) return s;
  return s.replace(/([^0-9])(\d+)/g, (_, ch: string, n: string) => {
    const cnt = Number(n);
    if (!Number.isFinite(cnt) || cnt <= 0) return "";
    return ch.repeat(Math.min(128, Math.floor(cnt)));
  });
}

export function expandMirrorIFrame(rawBody: string): string {
  const s = String(rawBody || "").trim();
  if (s.startsWith("||")) {
    const half = expandRowRle(s.slice(2));
    if (!half) return "";
    return half + half.slice(0, -1).split("").reverse().join("");
  }
  if (s.startsWith("|")) {
    const half = expandRowRle(s.slice(1));
    if (!half) return "";
    return half + half.split("").reverse().join("");
  }
  return expandRowRle(s);
}

export function applyYDeltaRow(
  prevArr: readonly string[],
  expr: string,
  emptyChar = ".",
): { row: string[]; leftPad: number } {
  let row = prevArr.slice();
  const ops = String(expr || "")
    .replace(/^~+/, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const findBounds = (arr: readonly string[]): { l: number; r: number } => {
    let l = -1;
    let r = -1;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i] !== emptyChar) {
        if (l < 0) l = i;
        r = i;
      }
    }
    return { l, r };
  };
  const ensureIndex = (idx: number): { shift: number; idx: number } => {
    if (idx < 0) {
      const pad = -idx;
      row = new Array<string>(pad).fill(emptyChar).concat(row);
      return { shift: pad, idx: 0 };
    }
    if (idx >= row.length) {
      while (row.length <= idx) row.push(emptyChar);
    }
    return { shift: 0, idx };
  };
  let shiftAcc = 0;
  let freshWelded = false;

  for (const op of ops) {
    if (op === "=") continue;
    // 相对左缘/右缘续接新段 ~@L[±k]:str / ~@R[±k]:str（支持同行双岛并焊）
    const contM = op.match(/^@([LR])([+-]\d+)?:(.+)$/);
    if (contM) {
      const side = contM[1];
      const delta = contM[2] ? Number(contM[2]) || 0 : 0;
      const { l, r } = findBounds(prevArr);
      const chars = expandRowRle(contM[3] ?? "").split("");
      if (!freshWelded) {
        row = new Array<string>(prevArr.length).fill(emptyChar);
        freshWelded = true;
      }
      let start: number;
      if (side === "L") {
        const baseL = Math.max(l, 0);
        start = baseL + delta + shiftAcc;
      } else {
        const baseR = r < 0 ? prevArr.length - 1 : r;
        start = baseR + delta + shiftAcc - Math.max(0, chars.length - 1);
      }
      if (start < 0) {
        const pad = -start;
        row = new Array<string>(pad).fill(emptyChar).concat(row);
        shiftAcc += pad;
        start = 0;
      }
      ensureIndex(start + chars.length - 1);
      for (let i = 0; i < chars.length; i++) row[start + i] = chars[i] ?? emptyChar;
      continue;
    }
    // 垂直斜移 <N / >N
    const shM = op.match(/^([<>])(\d*)$/);
    if (shM) {
      const n = Math.max(1, Number(shM[2]) || 1);
      if (shM[1] === ">") {
        row = new Array<string>(n).fill(emptyChar).concat(row);
        let trimR = 0;
        while (trimR < n && row.length > 1 && row[row.length - 1] === emptyChar) {
          row.pop();
          trimR++;
        }
      } else {
        let cut = 0;
        while (cut < n && row.length > 1 && row[0] === emptyChar) {
          row.shift();
          cut++;
        }
        if (cut < n) shiftAcc += n - cut;
        for (let i = 0; i < cut; i++) row.push(emptyChar);
      }
      continue;
    }
    // 边缘外扩 +L(str) / +R(str)
    const addM = op.match(/^\+([LR])\(([^)]+)\)$/);
    if (addM) {
      const chars = expandRowRle(addM[2] ?? "").split("");
      const { l, r } = findBounds(row);
      if (l < 0) {
        row = chars.slice();
        continue;
      }
      if (addM[1] === "L") {
        let start = l - chars.length;
        if (start < 0) {
          const pad = -start;
          row = new Array<string>(pad).fill(emptyChar).concat(row);
          shiftAcc += pad;
          start = 0;
        }
        for (let i = 0; i < chars.length; i++) row[start + i] = chars[i] ?? emptyChar;
      } else {
        const start = r + 1;
        ensureIndex(start + chars.length - 1);
        for (let i = 0; i < chars.length; i++) row[start + i] = chars[i] ?? emptyChar;
      }
      continue;
    }
    // 边缘内收 -L<N> / -R<N>
    const subM = op.match(/^-([LR])(\d*)$/);
    if (subM) {
      const n = Math.max(1, Number(subM[2]) || 1);
      const { l, r } = findBounds(row);
      if (l < 0) continue;
      if (subM[1] === "L") {
        for (let i = 0; i < n && l + i <= r; i++) row[l + i] = emptyChar;
      } else {
        for (let i = 0; i < n && r - i >= l; i++) row[r - i] = emptyChar;
      }
      continue;
    }
    // 相对/绝对局部覆写 L[±k]:str | R[±k]:str | C[±k]:str | @col:str
    const ovM = op.match(/^(L(?:[+-]\d+)?|R(?:[+-]\d+)?|C[+-]?\d*|@\d+):(.+)$/);
    if (ovM) {
      const anchorSpec = ovM[1] ?? "";
      const chars = expandRowRle(ovM[2] ?? "").split("");
      const { l, r } = findBounds(row);
      let pos = 0;
      if (anchorSpec.startsWith("L")) {
        const delta = anchorSpec.length > 1 ? Number(anchorSpec.slice(1)) || 0 : 0;
        pos = Math.max(l, 0) + delta;
      } else if (anchorSpec.startsWith("R")) {
        const delta = anchorSpec.length > 1 ? Number(anchorSpec.slice(1)) || 0 : 0;
        pos = Math.max(r, 0) + delta - (chars.length - 1);
      } else if (anchorSpec.startsWith("C")) {
        const delta = Number(anchorSpec.slice(1)) || 0;
        const mid = (l < 0 ? Math.floor(row.length / 2) : Math.floor((l + r) / 2)) + delta;
        pos = mid - Math.floor(chars.length / 2);
      } else {
        pos = (Number(anchorSpec.slice(1)) || 0) + shiftAcc;
      }
      if (pos < 0) {
        const pad = -pos;
        row = new Array<string>(pad).fill(emptyChar).concat(row);
        shiftAcc += pad;
        pos = 0;
      }
      ensureIndex(pos + chars.length - 1);
      for (let i = 0; i < chars.length; i++) row[pos + i] = chars[i] ?? emptyChar;
    }
  }
  return { row, leftPad: shiftAcc };
}

export function compileYDeltaSlot(
  yRows: readonly string[],
  emptyChar = ".",
  minWidth = 0,
): string[] {
  if (!Array.isArray(yRows) || !yRows.length) return [];
  // 锁定基准中轴宽度 axisW，防止后续 ~>N 局部扩宽导致 ^ / | / || 居中轴右偏
  let axisW = Math.max(0, Number(minWidth) || 0);
  for (const rawItem of yRows) {
    const s = String(rawItem || "").trim();
    if (!s || s.startsWith("~")) continue;
    const body = s.startsWith("^") ? s.slice(1) : s;
    const len = expandMirrorIFrame(body).length;
    if (len > axisW) axisW = len;
  }
  if (axisW < 1) axisW = 1;

  const built: string[][] = [];
  let maxW = axisW;
  let axisLeftOffset = 0;

  // 统一左补空并同步扩张 maxW，彻底杜绝 ~<N / +L / 左偏扩宽时右侧像素被截断
  const prependLeftPad = (padN: number): void => {
    if (padN <= 0) return;
    axisLeftOffset += padN;
    const pad = new Array<string>(padN).fill(emptyChar);
    for (let j = 0; j < built.length; j++) {
      const nextRow = pad.concat(built[j] ?? []);
      built[j] = nextRow;
      if (nextRow.length > maxW) maxW = nextRow.length;
    }
    if (axisLeftOffset + axisW > maxW) maxW = axisLeftOffset + axisW;
  };

  for (let i = 0; i < yRows.length; i++) {
    const raw = String(yRows[i] || "").trim();
    if (!raw) continue;

    // 批量重复上一行 ~=N 或 ~repeat(N) (1..32)
    const repM = raw.match(/^~(?:=\s*|repeat\(\s*)(\d+)\s*\)?$/i);
    if (repM && built.length > 0) {
      const cnt = Math.min(32, Math.max(1, Number(repM[1]) || 1));
      const prev = built[built.length - 1] ?? [];
      for (let k = 0; k < cnt; k++) built.push(prev.slice());
      continue;
    }

    // v2.5 批量斜移重复上一行：~>1*12 / ~<1*10 / ~>2*6（1..32 次，消灭手数空格）
    const stepShiftM = raw.match(/^~([<>])(\d*)\*(\d+)$/);
    if (stepShiftM && built.length > 0) {
      const dir = stepShiftM[1] ?? ">";
      const step = Math.max(1, Number(stepShiftM[2]) || 1);
      const cnt = Math.min(32, Math.max(1, Number(stepShiftM[3]) || 1));
      const singleOp = `~${dir}${step}`;
      for (let k = 0; k < cnt; k++) {
        const prev = built[built.length - 1] ?? [];
        const res = applyYDeltaRow(prev, singleOp, emptyChar);
        if (res.leftPad > 0) prependLeftPad(res.leftPad);
        built.push(res.row);
        if (res.row.length > maxW) maxW = res.row.length;
      }
      continue;
    }

    // v2.5 通用斜线步进宏：~step(count, dx, pattern)（如 ~step(18, +1, rx)）
    const stepMacroM = raw.match(
      /^~step\(\s*(\d+)\s*,\s*([+-]?\d+)\s*(?:,\s*['"]?([^'")]+?)['"]?\s*)?\)$/i,
    );
    if (stepMacroM) {
      const cnt = Math.min(32, Math.max(1, Number(stepMacroM[1]) || 1));
      const dx = Math.max(-4, Math.min(4, Number(stepMacroM[2]) || 0));
      const patRaw = (stepMacroM[3] || "").trim();
      if (!patRaw && built.length > 0) {
        const singleOp = dx === 0 ? "~=" : dx > 0 ? `~>${dx}` : `~<${-dx}`;
        for (let k = 0; k < cnt; k++) {
          const prev = built[built.length - 1] ?? [];
          const res = applyYDeltaRow(prev, singleOp, emptyChar);
          if (res.leftPad > 0) prependLeftPad(res.leftPad);
          built.push(res.row);
          if (res.row.length > maxW) maxW = res.row.length;
        }
        continue;
      }
      if (patRaw) {
        const chars = expandRowRle(patRaw).split("");
        let baseCol = axisLeftOffset;
        if (built.length > 0) {
          const prev = built[built.length - 1] ?? [];
          const firstNonEmpty = prev.findIndex((ch) => ch !== emptyChar);
          if (firstNonEmpty >= 0) baseCol = firstNonEmpty;
        }
        for (let k = 1; k <= cnt; k++) {
          let start = baseCol + dx * k;
          if (start < 0) {
            const padN = -start;
            prependLeftPad(padN);
            baseCol += padN;
            start = 0;
          }
          const rowLen = Math.max(maxW, start + chars.length);
          const arr = new Array<string>(rowLen).fill(emptyChar);
          for (let ci = 0; ci < chars.length; ci++) arr[start + ci] = chars[ci] ?? emptyChar;
          built.push(arr);
          if (arr.length > maxW) maxW = arr.length;
        }
        continue;
      }
    }

    // 垂直倒序镜像 ~mirrorY | ~mirrorY(k) | ~mirrorY-1 | ~mirrorY(k,-1)
    const mirM = raw.match(/^~mirrorY(?:\(\s*(\d+)?\s*(?:,\s*(-1|odd))?\s*\)|(-1))?$/i);
    if (mirM && built.length > 0) {
      const skipLast = Boolean(mirM[2] || mirM[3]);
      const endIdx = skipLast ? built.length - 2 : built.length - 1;
      const reqK = mirM[1] ? Math.min(64, Math.max(1, Number(mirM[1]) || 1)) : endIdx + 1;
      const startIdx = Math.max(0, endIdx - reqK + 1);
      const toAdd: string[][] = [];
      for (let r = endIdx; r >= startIdx; r--) {
        const rowRef = built[r];
        if (rowRef) toAdd.push(rowRef.slice());
      }
      for (const rArr of toAdd) built.push(rArr);
      continue;
    }

    if (raw.startsWith("~")) {
      if (built.length === 0) continue; // 防护：首行误写差分指令时不把 '~' 画入网格
      const prev = built[built.length - 1] ?? [];
      const res = applyYDeltaRow(prev, raw, emptyChar);
      if (res.leftPad > 0) prependLeftPad(res.leftPad);
      built.push(res.row);
      if (res.row.length > maxW) maxW = res.row.length;
    } else if (raw.startsWith("^") || raw.startsWith("|")) {
      const body = raw.startsWith("^") ? raw.slice(1) : raw;
      const exp = expandMirrorIFrame(body);
      // 严格按锁定中轴 (axisLeftOffset + axisW/2) 居中，不受 ~>N 扩宽影响
      let padL = axisLeftOffset + Math.floor((axisW - exp.length) / 2);
      if (padL < 0) {
        prependLeftPad(-padL);
        padL = 0;
      }
      const totalW = Math.max(maxW, padL + exp.length);
      const padR = totalW - padL - exp.length;
      const arr = (emptyChar.repeat(padL) + exp + emptyChar.repeat(padR)).split("");
      built.push(arr);
      if (arr.length > maxW) maxW = arr.length;
    } else {
      const exp = expandMirrorIFrame(raw);
      const arr = (emptyChar.repeat(axisLeftOffset) + exp).split("");
      built.push(arr);
      if (arr.length > maxW) maxW = arr.length;
    }
  }
  const finalW = built.reduce((w, a) => Math.max(a.length, w), maxW);
  return built.map((arr) => {
    const s = arr.join("");
    return s.length >= finalW ? s.slice(0, finalW) : s + emptyChar.repeat(finalW - s.length);
  });
}

export function normalizeGridRows(rows: readonly string[], emptyChar = "."): string[] {
  if (!Array.isArray(rows) || !rows.length) return [];
  const maxW = Math.max(1, ...rows.map((r) => String(r || "").length));
  return rows.map((r) => {
    const s = String(r || "");
    return s.length >= maxW ? s.slice(0, maxW) : s + emptyChar.repeat(maxW - s.length);
  });
}

export function encodeGridToYDelta(
  rawGrid: readonly string[],
  opts: { emptyChar?: string; keyframeInterval?: number } = {},
): string[] {
  const emptyChar = opts.emptyChar || ".";
  const keyframeInterval = Math.max(2, Number(opts.keyframeInterval) || 6);
  const grid = normalizeGridRows(rawGrid, emptyChar);
  if (!grid.length) return [];
  const gw = grid[0]?.length ?? 0;
  const rawOut: string[] = [];

  const encodeIFrame = (s: string): string => {
    let l = 0;
    let r = s.length - 1;
    while (l <= r && s[l] === emptyChar) l++;
    while (r >= l && s[r] === emptyChar) r--;
    const rawRle = compressRowRle(s);
    if (l > r) return rawRle;
    const padL = l;
    const padR = s.length - 1 - r;
    const core = s.slice(l, r + 1);
    let best = rawRle;
    if (padL + padR >= 2 && padL === Math.floor((gw - core.length) / 2)) {
      const centered = "^" + compressRowRle(core);
      if (centered.length < best.length) best = centered;
      // 检测严格左右对称，输出 |half 或 ||half
      const rev = core.split("").reverse().join("");
      if (core === rev && core.length >= 4) {
        const mir =
          core.length % 2 === 0
            ? "|" + compressRowRle(core.slice(0, core.length / 2))
            : "||" + compressRowRle(core.slice(0, (core.length + 1) / 2));
        if (mir.length < best.length) best = mir;
      }
    }
    return best;
  };

  const shiftStr = (s: string, dx: number): string => {
    if (dx === 0) return s;
    if (dx > 0) return emptyChar.repeat(dx) + s.slice(0, Math.max(0, s.length - dx));
    const n = -dx;
    return s.slice(Math.min(s.length, n)) + emptyChar.repeat(Math.min(s.length, n));
  };

  const findBoundsStr = (s: string): { l: number; r: number } => {
    let l = -1;
    let r = -1;
    for (let i = 0; i < s.length; i++) {
      if (s[i] !== emptyChar) {
        if (l < 0) l = i;
        r = i;
      }
    }
    return { l, r };
  };

  const tryEdgeDelta = (prev: string, cur: string): string | null => {
    const pb = findBoundsStr(prev);
    const cb = findBoundsStr(cur);
    if (pb.l < 0 || cb.l < 0) return null;
    const ovL = Math.max(pb.l, cb.l);
    const ovR = Math.min(pb.r, cb.r);
    if (ovL > ovR) return null;
    // 仅允许内芯一致（允许左右外沿 1px 柔边随扩缩更新为内部填充色）
    if (ovR - ovL >= 2 && prev.slice(ovL + 1, ovR) !== cur.slice(ovL + 1, ovR)) return null;
    if (ovR - ovL < 2 && prev.slice(ovL, ovR + 1) !== cur.slice(ovL, ovR + 1)) return null;
    const ops: string[] = [];
    if (cb.l < pb.l) ops.push("+L(" + compressRowRle(cur.slice(cb.l, pb.l)) + ")");
    else if (cb.l > pb.l) ops.push("-L" + (cb.l - pb.l));
    if (cb.r > pb.r) ops.push("+R(" + compressRowRle(cur.slice(pb.r + 1, cb.r + 1)) + ")");
    else if (cb.r < pb.r) ops.push("-R" + (pb.r - cb.r));
    if (!ops.length) return prev === cur ? "~=" : null;
    // 若原边界像素发生 1px 柔边->主色变化，顺带补齐局部覆写（严格保真）
    if (prev[ovL] !== cur[ovL]) ops.push("L+" + (ovL - cb.l) + ":" + (cur[ovL] ?? emptyChar));
    if (ovR !== ovL && prev[ovR] !== cur[ovR])
      ops.push("R-" + (cb.r - ovR) + ":" + (cur[ovR] ?? emptyChar));
    return "~" + ops.join(" ");
  };

  for (let r = 0; r < grid.length; r++) {
    const cur = grid[r] ?? "";
    const iFrame = encodeIFrame(cur);
    if (r === 0 || r % keyframeInterval === 0) {
      rawOut.push(iFrame);
      continue;
    }
    const prev = grid[r - 1] ?? "";
    let bestP: string | null = null;

    // 优先检测纯净边缘扩缩 (+L / +R / -L / -R)
    const edgeCand = tryEdgeDelta(prev, cur);
    if (edgeCand) bestP = edgeCand;

    for (const dx of [0, 1, -1]) {
      if (dx > 0 && prev.slice(gw - dx).replaceAll(emptyChar, "").length > 0) continue;
      if (dx < 0 && prev.slice(0, -dx).replaceAll(emptyChar, "").length > 0) continue;
      const base = shiftStr(prev, dx);
      const edits: string[] = [];
      let c = 0;
      const simArr = base.split("");
      while (c < gw) {
        if (base[c] === cur[c]) {
          c++;
          continue;
        }
        let j = c;
        while (j < gw && base[j] !== cur[j]) j++;
        const seg = cur.slice(c, j);
        const segRle = compressRowRle(seg);
        const sb = findBoundsStr(simArr.join(""));
        if (sb.l >= 0 && c >= sb.l) {
          const fromL = `L+${c - sb.l}:${segRle}`;
          const fromR = j - 1 <= sb.r ? `R-${sb.r - (j - 1)}:${segRle}` : null;
          edits.push(fromR && fromR.length < fromL.length ? fromR : fromL);
        } else {
          edits.push(`@${c}:${segRle}`);
        }
        for (let k = c; k < j; k++) simArr[k] = cur[k] ?? emptyChar;
        c = j;
      }
      if (edits.length > 3) continue;
      const head = dx === 0 ? (edits.length ? "" : "=") : dx > 0 ? `>${dx}` : `<${-dx}`;
      const expr = "~" + [head, ...edits].filter(Boolean).join(" ");
      if (!bestP || expr.length < bestP.length) bestP = expr;
    }
    rawOut.push(bestP && bestP.length < iFrame.length ? bestP : iFrame);
  }

  // 合并连续的 ~= 为 ~=N
  const folded: string[] = [];
  for (let i = 0; i < rawOut.length; i++) {
    const item = rawOut[i] ?? "";
    if (item === "~=") {
      let j = i + 1;
      while (j < rawOut.length && rawOut[j] === "~=" && j - i < 32) j++;
      const run = j - i;
      folded.push(run > 1 ? "~=" + run : "~=");
      i = j - 1;
    } else {
      folded.push(item);
    }
  }
  return folded;
}

export function parseIsolatedText(rawText: string): IsolatedRefBundle {
  const txt = String(rawText || "")
    .replace(RE_THINK, "")
    .trim();
  if (!txt) throw new Error("隔离文本为空");
  const lines = txt.split(/\r?\n/);
  let ruleId = "cq_semantic_v1";
  let name = "反编译角色";
  let stageW = 32;
  let stageH = 32;
  const colors: Record<string, string> = {};
  const parts: IsolatedPartEntry[] = [];
  let cur: IsolatedPartEntry | null = null;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith("@MVU_ISOLATED_REF_V1")) {
      const rm = line.match(/rule:\s*([^\s|]+)/);
      if (rm?.[1]) ruleId = rm[1];
      const nm = line.match(/name:\s*([^|]+)/);
      if (nm?.[1]) name = nm[1].trim();
      const sm = line.match(/stage:\s*(\d+)x(\d+)/i);
      if (sm) {
        stageW = Number(sm[1]) || 32;
        stageH = Number(sm[2]) || 32;
      }
      continue;
    }
    if (line.startsWith("@COLORS")) {
      const kvRe = /([a-zA-Z_]+)\s*:\s*(#[0-9a-fA-F]{3,8}|none)/g;
      let m: RegExpExecArray | null;
      while ((m = kvRe.exec(line)) !== null) {
        if (m[1] && m[2]) colors[m[1]] = m[2];
      }
      continue;
    }
    if (line.startsWith("=== [SLOT:")) {
      const inner = line.replace(/^===\s*\[/, "").replace(/\]\s*===$/, "");
      const getField = (k: string): string | null => {
        const m = inner.match(new RegExp(k + ":\\s*([^|\\]]+)"));
        return m?.[1] ? m[1].trim() : null;
      };
      const posM = (getField("pos") || "").match(/\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)/);
      const pivM = (getField("pivot") || "").match(/\(\s*(-?[\d.]+)\s*,\s*(-?[\d.]+)\s*\)/);
      const parentRaw = getField("parent");
      const sockRaw = getField("socket");
      const sizeM = (getField("size") || "").match(/(\d+)x(\d+)/i);
      cur = {
        slot: getField("SLOT") || "accessory",
        id: getField("id") || "slot_" + parts.length,
        desc: getField("desc") || "",
        width: sizeM ? Number(sizeM[1]) : 0,
        parentId: !parentRaw || parentRaw === "null" ? null : parentRaw,
        attachSocket: !sockRaw || sockRaw === "root" || sockRaw === "null" ? null : sockRaw,
        x: posM ? Number(posM[1]) : 0,
        y: posM ? Number(posM[2]) : 0,
        pivot: pivM ? [Number(pivM[1]), Number(pivM[2])] : [0.5, 0.5],
        zIndex: Number(getField("z")) || parts.length * 10,
        yRows: [],
        grid: [],
      };
      continue;
    }
    if (line.startsWith("=== [/SLOT:")) {
      if (cur?.yRows?.length) {
        cur.grid = compileYDeltaSlot(cur.yRows, ".", cur.width || 0);
        parts.push(cur);
      }
      cur = null;
      continue;
    }
    if (cur?.yRows) cur.yRows.push(line);
  }
  if (!parts.length) throw new Error("隔离文本中未解析到任何有效 [SLOT] 像素块");
  return { schema: "MVU_ISOLATED_REF_V1", ruleId, name, stageW, stageH, colors, parts };
}

export function normalizeSemanticGridChars(grid: readonly string[], emptyChar = "."): string[] {
  if (!Array.isArray(grid)) return [];
  return grid.map((row) =>
    String(row || "")
      .replace(/m/g, "M")
      .replace(/ /g, emptyChar),
  );
}
