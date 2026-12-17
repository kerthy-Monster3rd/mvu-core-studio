import { hexToRGBA, normalizeRig, rgbToHsl } from "../cqPixelEngine.js";
import { clamp } from "../palettes.js";
import type { CqLayer, CqPaletteEntry } from "../types.js";
import type { CroppedSubGrid, ImageToRigSemanticCodec, SemanticAssignedColor } from "./types.js";

/**
 * 3) Semantic 6-slot auto-splitting (head_base / hair_back / hair_front / headwear / torso / acc_back).
 */
export function splitSemanticCqSlots(
  rows: readonly string[],
  palObj: Record<string, CqPaletteEntry>,
  gSize: number,
  offY: number,
  dstH: number,
  codec?: ImageToRigSemanticCodec | null,
): Array<Partial<CqLayer>> | null {
  if (!codec || typeof codec.analyzeRigSpatialSemantics !== "function") return null;

  const tempRig = normalizeRig({
    id: "tmp_sem",
    stageW: gSize,
    stageH: gSize,
    palette: palObj,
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
        flipX: false,
        flipY: false,
        opacity: 1,
        visible: true,
        locked: false,
        blendMode: "normal",
        skipOutline: false,
        grid: [...rows],
      },
    ],
  });
  const sem = codec.analyzeRigSpatialSemantics(tempRig);
  if (!sem?.faceBox) return null;

  const anchorPts: Array<[number, number]> = [];
  for (let y = 0; y < gSize; y++) {
    const row = rows[y] ?? "";
    for (let x = 0; x < gSize; x++) {
      const ch = row[x];
      if (!ch || ch === ".") continue;
      const hx = palObj[ch]?.hex;
      if (!hx) continue;
      const info = sem.assigned.get(hx.toLowerCase());
      if (!info) continue;
      if (info.channel === "blush" || info.channel === "lip" || info.channel === "eye") {
        anchorPts.push([x, y]);
      }
    }
  }

  let fMinX = sem.faceBox.minX;
  let fMaxX = sem.faceBox.maxX;
  let fMinY = sem.faceBox.minY;
  let fMaxY = sem.faceBox.maxY;
  if (anchorPts.length >= 2) {
    const ax = anchorPts.map((p) => p[0]).sort((a, b) => a - b);
    const ay = anchorPts.map((p) => p[1]).sort((a, b) => a - b);
    const cx = ax[Math.floor(ax.length * 0.5)] ?? fMinX;
    const cy = ay[Math.floor(ay.length * 0.5)] ?? fMinY;
    fMinX = Math.max(fMinX, cx - 5);
    fMaxX = Math.min(fMaxX, cx + 5);
    fMinY = Math.max(fMinY, cy - 4);
    fMaxY = Math.min(fMaxY, cy + 3);
  }
  if (fMaxY - fMinY > 9) fMinY = fMaxY - 8;
  const faceW = Math.max(6, fMaxX - fMinX + 1);
  const faceH = Math.max(5, fMaxY - fMinY + 1);
  const neckY = clamp(Math.round(fMaxY) + 1, offY + 6, offY + dstH - 3);
  const bodyL = Math.round(fMinX) - 2;
  const bodyR = Math.round(fMaxX) + 2;

  const slotGrid: string[][] = Array.from({ length: gSize }, () =>
    new Array<string>(gSize).fill(""),
  );
  const nonCoreMask: Uint8Array[] = Array.from({ length: gSize }, () => new Uint8Array(gSize));

  const getInfo = (x: number, y: number): SemanticAssignedColor | null => {
    const tok = rows[y]?.[x];
    if (!tok || tok === ".") return null;
    const hx = palObj[tok]?.hex;
    return hx ? (sem.assigned.get(hx.toLowerCase()) ?? null) : null;
  };

  const dirs4: ReadonlyArray<readonly [number, number]> = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  const dirs8: ReadonlyArray<readonly [number, number]> = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
    [1, 1],
    [-1, 1],
    [1, -1],
    [-1, -1],
  ];
  const hueDistLocal = (h1: number, h2: number): number => {
    const d = Math.abs(h1 - h2) % 360;
    return d > 180 ? 360 - d : d;
  };
  const hairBaseHex = sem.colors?.hair ? sem.colors.hair : "#774444";
  const [hbr, hbg, hbb] = hexToRGBA(hairBaseHex);
  const [hairRefH, hairRefS] = rgbToHsl(hbr, hbg, hbb);

  // 1a) Lock head_base
  for (let y = 0; y < gSize; y++) {
    const sgRow = slotGrid[y];
    if (!sgRow) continue;
    for (let x = 0; x < gSize; x++) {
      const info = getInfo(x, y);
      if (!info) continue;
      const ch = info.channel;
      const inFace = x >= fMinX - 1 && x <= fMaxX + 1 && y >= fMinY - 1 && y <= fMaxY;
      if (inFace && (ch === "skin" || ch === "blush" || ch === "lip" || ch === "eye")) {
        sgRow[x] = "head_base";
      }
    }
  }
  for (
    let y = Math.max(0, Math.floor(fMinY) - 1);
    y <= Math.min(gSize - 1, Math.ceil(fMaxY));
    y++
  ) {
    const sgRow = slotGrid[y];
    if (!sgRow) continue;
    for (
      let x = Math.max(0, Math.floor(fMinX) - 1);
      x <= Math.min(gSize - 1, Math.ceil(fMaxX) + 1);
      x++
    ) {
      if (sgRow[x]) continue;
      const info = getInfo(x, y);
      if (!info) continue;
      if (
        (info.channel === "highlight" || (info.channel === "metal" && info.l >= 0.72)) &&
        y >= fMinY &&
        y <= fMaxY - 1
      ) {
        let touchFace = 0;
        for (const [dx, dy] of dirs4) {
          const nx = x + dx;
          const ny = y + dy;
          if (
            nx >= 0 &&
            nx < gSize &&
            ny >= 0 &&
            ny < gSize &&
            slotGrid[ny]?.[nx] === "head_base"
          ) {
            touchFace++;
          }
        }
        if (touchFace >= 1) sgRow[x] = "head_base";
      }
    }
  }

  // 1b) 4-connected hair growth around face perimeter
  const hairVis: Uint8Array[] = Array.from({ length: gSize }, () => new Uint8Array(gSize));
  const hairQueue: Array<[number, number]> = [];
  const isHairCandidate = (x: number, y: number): boolean => {
    if (x < 0 || x >= gSize || y < 0 || y >= gSize || slotGrid[y]?.[x]) return false;
    const info = getInfo(x, y);
    if (!info) return false;
    if (info.channel === "hair") return true;
    if (
      (info.channel === "trim" || info.channel === "accent") &&
      info.s >= 0.16 &&
      info.l >= 0.2 &&
      info.l <= 0.9
    ) {
      const inHairZone = x >= fMinX - 5 && x <= fMaxX + 5 && y >= fMinY - 7 && y <= neckY + 9;
      if (inHairZone && hairRefS >= 0.12 && hueDistLocal(info.h, hairRefH) <= 34) return true;
    }
    return false;
  };
  for (
    let y = Math.max(0, Math.floor(fMinY) - 3);
    y <= Math.min(gSize - 1, Math.ceil(fMaxY) + 2);
    y++
  ) {
    const hvRow = hairVis[y];
    if (!hvRow) continue;
    for (
      let x = Math.max(0, Math.floor(fMinX) - 3);
      x <= Math.min(gSize - 1, Math.ceil(fMaxX) + 3);
      x++
    ) {
      if (!hvRow[x] && isHairCandidate(x, y)) {
        hvRow[x] = 1;
        hairQueue.push([x, y]);
      }
    }
  }
  while (hairQueue.length > 0) {
    const item = hairQueue.pop();
    if (!item) break;
    const [cx, cy] = item;
    const sgRow = slotGrid[cy];
    if (sgRow) sgRow[cx] = cy <= fMaxY + 1 ? "hair_front" : "hair_back";
    for (const [dx, dy] of dirs4) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (nx < 0 || nx >= gSize || ny < 0 || ny >= gSize || hairVis[ny]?.[nx]) continue;
      if (nx < fMinX - 8 || nx > fMaxX + 8 || ny < fMinY - 8) continue;
      if (isHairCandidate(nx, ny)) {
        const nhv = hairVis[ny];
        if (nhv) nhv[nx] = 1;
        hairQueue.push([nx, ny]);
      }
    }
  }

  // 1c) Assign torso, __outline__, and nonCore candidates
  for (let y = 0; y < gSize; y++) {
    const sgRow = slotGrid[y];
    const ncRow = nonCoreMask[y];
    if (!sgRow || !ncRow) continue;
    for (let x = 0; x < gSize; x++) {
      if (sgRow[x]) continue;
      const info = getInfo(x, y);
      if (!info) continue;
      const ch = info.channel;
      if (ch === "outline") {
        sgRow[x] = "__outline__";
      } else if (y >= neckY && x >= bodyL && x <= bodyR) {
        sgRow[x] = "torso";
      } else {
        ncRow[x] = 1;
      }
    }
  }

  // Pass 2: 8-connected clustering of non-core into headwear vs acc_back
  const vis: Uint8Array[] = Array.from({ length: gSize }, () => new Uint8Array(gSize));
  for (let y = 0; y < gSize; y++) {
    for (let x = 0; x < gSize; x++) {
      if (!nonCoreMask[y]?.[x] || vis[y]?.[x]) continue;
      const comp: Array<[number, number]> = [];
      const q: Array<[number, number]> = [[x, y]];
      const vRow = vis[y];
      if (vRow) vRow[x] = 1;
      let cMinX = x;
      let cMaxX = x;
      let cMinY = y;
      let cMaxY = y;
      let belowNeckCnt = 0;
      let farOutCnt = 0;
      while (q.length > 0) {
        const cur = q.pop();
        if (!cur) break;
        const [cx, cy] = cur;
        comp.push([cx, cy]);
        if (cx < cMinX) cMinX = cx;
        if (cx > cMaxX) cMaxX = cx;
        if (cy < cMinY) cMinY = cy;
        if (cy > cMaxY) cMaxY = cy;
        if (cy >= neckY + 2) belowNeckCnt++;
        if (cx < fMinX - 8 || cx > fMaxX + 8) farOutCnt++;
        for (const [dx, dy] of dirs8) {
          const nx = cx + dx;
          const ny = cy + dy;
          if (
            nx >= 0 &&
            nx < gSize &&
            ny >= 0 &&
            ny < gSize &&
            nonCoreMask[ny]?.[nx] &&
            !vis[ny]?.[nx]
          ) {
            const nvRow = vis[ny];
            if (nvRow) nvRow[nx] = 1;
            q.push([nx, ny]);
          }
        }
      }
      const cw = cMaxX - cMinX + 1;
      const chH = cMaxY - cMinY + 1;
      const staysAboveNeck = cMaxY <= neckY + 1 && chH <= faceH * 2.2;
      const isHugeOrBanner =
        (!staysAboveNeck && (cw > faceW * 2.1 || farOutCnt >= 6)) ||
        chH > faceH * 2.3 ||
        (belowNeckCnt >= 4 && cMinY >= neckY - 2);
      const isBackOnly = cMinY >= neckY && (cMaxX < bodyL || cMinX > bodyR);
      const targetSlot = isHugeOrBanner || isBackOnly ? "acc_back" : "headwear";
      for (const [cx, cy] of comp) {
        const sgRow = slotGrid[cy];
        if (sgRow) sgRow[cx] = targetSlot;
      }
    }
  }

  // Pass 2.5: Absorb isolated tiny specks (<= 4px) surrounded by another slot
  {
    const speckVis: Uint8Array[] = Array.from({ length: gSize }, () => new Uint8Array(gSize));
    for (let y = 0; y < gSize; y++) {
      for (let x = 0; x < gSize; x++) {
        const curS = slotGrid[y]?.[x] ?? "";
        if (!curS || curS === "__outline__" || curS === "head_base" || speckVis[y]?.[x]) continue;
        const comp: Array<[number, number]> = [];
        const q: Array<[number, number]> = [[x, y]];
        const svRow = speckVis[y];
        if (svRow) svRow[x] = 1;
        while (q.length > 0) {
          const cur = q.pop();
          if (!cur) break;
          const [cx, cy] = cur;
          comp.push([cx, cy]);
          for (const [dx, dy] of dirs8) {
            const nx = cx + dx;
            const ny = cy + dy;
            if (
              nx >= 0 &&
              nx < gSize &&
              ny >= 0 &&
              ny < gSize &&
              slotGrid[ny]?.[nx] === curS &&
              !speckVis[ny]?.[nx]
            ) {
              const nsvRow = speckVis[ny];
              if (nsvRow) nsvRow[nx] = 1;
              q.push([nx, ny]);
            }
          }
        }
        if (comp.length <= 4) {
          const nbrVotes: Record<string, number> = {};
          let bestN = "";
          let bestC = 0;
          for (const [cx, cy] of comp) {
            for (const [dx, dy] of dirs4) {
              const nx = cx + dx;
              const ny = cy + dy;
              if (nx < 0 || nx >= gSize || ny < 0 || ny >= gSize) continue;
              const ns = slotGrid[ny]?.[nx] ?? "";
              if (ns && ns !== curS && ns !== "__outline__") {
                const nextV = (nbrVotes[ns] ?? 0) + 1;
                nbrVotes[ns] = nextV;
                if (nextV > bestC) {
                  bestC = nextV;
                  bestN = ns;
                }
              }
            }
          }
          if (bestN && bestC >= 2) {
            for (const [cx, cy] of comp) {
              const sgRow = slotGrid[cy];
              if (sgRow) sgRow[cx] = bestN;
            }
          }
        }
      }
    }
  }

  // Pass 3: 4-neighbor majority vote absorption of __outline__ pixels
  for (let pass = 0; pass < 4; pass++) {
    let changed = 0;
    const updates: Array<[number, number, string]> = [];
    for (let y = 0; y < gSize; y++) {
      for (let x = 0; x < gSize; x++) {
        if (slotGrid[y]?.[x] !== "__outline__") continue;
        const inBootZone = y >= neckY + 4 && x >= bodyL && x <= bodyR;
        const votes: Record<string, number> = {};
        let bestSlot = "";
        let bestCnt = 0;
        for (const [dx, dy] of dirs4) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || nx >= gSize || ny < 0 || ny >= gSize) continue;
          const ns = slotGrid[ny]?.[nx] ?? "";
          if (!ns || ns === "__outline__") continue;
          const w = inBootZone && ns === "torso" ? 3 : 1;
          const nextV = (votes[ns] ?? 0) + w;
          votes[ns] = nextV;
          if (nextV > bestCnt) {
            bestCnt = nextV;
            bestSlot = ns;
          }
        }
        if (bestSlot) {
          updates.push([x, y, bestSlot]);
          changed++;
        }
      }
    }
    for (const [x, y, s] of updates) {
      const sgRow = slotGrid[y];
      if (sgRow) sgRow[x] = s;
    }
    if (!changed) break;
  }

  // Fallback for any remaining isolated outline pixels
  for (let y = 0; y < gSize; y++) {
    const sgRow = slotGrid[y];
    if (!sgRow) continue;
    for (let x = 0; x < gSize; x++) {
      if (sgRow[x] === "__outline__") {
        sgRow[x] = y >= neckY ? (x >= bodyL && x <= bodyR ? "torso" : "acc_back") : "headwear";
      }
    }
  }

  const extractSlot = (slotName: string): CroppedSubGrid | null => {
    let minX = gSize;
    let maxX = -1;
    let minY = gSize;
    let maxY = -1;
    for (let y = 0; y < gSize; y++) {
      for (let x = 0; x < gSize; x++) {
        if (slotGrid[y]?.[x] === slotName) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
        }
      }
    }
    if (maxX < minX || maxY < minY) return null;
    const grid: string[] = [];
    for (let y = minY; y <= maxY; y++) {
      let line = "";
      const row = rows[y] ?? "";
      for (let x = minX; x <= maxX; x++) {
        line += slotGrid[y]?.[x] === slotName ? (row[x] ?? ".") : ".";
      }
      grid.push(line);
    }
    return { grid, worldX: minX, worldY: minY };
  };

  const sTorso = extractSlot("torso");
  const sHead = extractSlot("head_base");
  const sHairB = extractSlot("hair_back");
  const sHairF = extractSlot("hair_front");
  const sHw = extractSlot("headwear");
  const sBack = extractSlot("acc_back");
  if (!sTorso || !sHead) return null;

  const out: Array<Partial<CqLayer>> = [];
  out.push({
    id: "torso",
    name: "躯干服饰·语义拆层",
    boneRole: "body",
    parentId: null,
    zIndex: 20,
    x: sTorso.worldX,
    y: sTorso.worldY,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: 0.5,
    pivotY: 0.9,
    flipX: false,
    flipY: false,
    opacity: 1,
    visible: true,
    locked: false,
    grid: sTorso.grid,
  });
  if (sBack) {
    out.push({
      id: "acc_back",
      name: "大破形背饰·语义拆层",
      boneRole: "cape",
      parentId: "torso",
      zIndex: 10,
      x: sBack.worldX - sTorso.worldX,
      y: sBack.worldY - sTorso.worldY,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0.5,
      pivotY: 0.5,
      flipX: false,
      flipY: false,
      opacity: 1,
      visible: true,
      locked: false,
      grid: sBack.grid,
    });
  }
  out.push({
    id: "head_base",
    name: "裸脸素体·语义拆层",
    boneRole: "head",
    parentId: "torso",
    zIndex: 30,
    x: sHead.worldX - sTorso.worldX,
    y: sHead.worldY - sTorso.worldY,
    angle: 0,
    scaleX: 1,
    scaleY: 1,
    pivotX: 0.5,
    pivotY: 0.85,
    flipX: false,
    flipY: false,
    opacity: 1,
    visible: true,
    locked: false,
    grid: sHead.grid,
  });
  if (sHairB) {
    out.push({
      id: "hair_back",
      name: "独立后发·语义拆层",
      boneRole: "hair",
      parentId: "head_base",
      zIndex: 15,
      x: sHairB.worldX - sHead.worldX,
      y: sHairB.worldY - sHead.worldY,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0.5,
      pivotY: 0.5,
      flipX: false,
      flipY: false,
      opacity: 1,
      visible: true,
      locked: false,
      grid: sHairB.grid,
    });
  }
  if (sHairF) {
    out.push({
      id: "hair_front",
      name: "独立前发·语义拆层",
      boneRole: "hair",
      parentId: "head_base",
      zIndex: 40,
      x: sHairF.worldX - sHead.worldX,
      y: sHairF.worldY - sHead.worldY,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0.5,
      pivotY: 0.5,
      flipX: false,
      flipY: false,
      opacity: 1,
      visible: true,
      locked: false,
      grid: sHairF.grid,
    });
  }
  if (sHw) {
    out.push({
      id: "headwear",
      name: "独立发饰·语义拆层",
      boneRole: "accessory",
      parentId: "head_base",
      zIndex: 45,
      x: sHw.worldX - sHead.worldX,
      y: sHw.worldY - sHead.worldY,
      angle: 0,
      scaleX: 1,
      scaleY: 1,
      pivotX: 0.5,
      pivotY: 0.5,
      flipX: false,
      flipY: false,
      opacity: 1,
      visible: true,
      locked: false,
      grid: sHw.grid,
    });
  }
  out.sort((a, b) => (a.zIndex ?? 0) - (b.zIndex ?? 0));
  return out;
}
