import type { ElemRamp, Hd2dPalette, ToneRamp } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../types.js";
import type { CombatVfxExtApi, AngularLightningOpts, Point2D } from "./types.js";

export type ElementalVfxApi = Pick<
  CombatVfxExtApi,
  | "drawCqMagicCircle"
  | "drawCqBubble"
  | "drawCqToxicSplash"
  | "drawArcaneBolt"
  | "drawSmokeBlast"
  | "drawFlamePillar"
  | "drawAngularLightning"
  | "drawSpellBarrage"
  | "drawFrostSpike"
>;

export function createElementalVfx(kernel: StageCanvasKernel): ElementalVfxApi {
  const {
    clamp,
    lerp,
    easeOutCubic,
    easeOutExpo,
    makeRng,
    fillBayer,
    drawCenteredPxLine,
    drawPixelSpark,
    drawSolidDiamond,
    drawDitheredCloud,
    drawShockRing,
  } = kernel;

  function drawCqMagicCircle(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    _dir: number,
    prog: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const p = easeOutCubic(Math.min(1, prog * 2.4));
    const fade = prog > 0.68 ? 1 - (prog - 0.68) / 0.32 : 1;
    if (fade <= 0.12) return;
    const icx = Math.round(cx);
    const icy = Math.round(cy);
    const rx = Math.max(3, Math.round(4 * p));
    const ry = Math.max(6, Math.round(11 * p));
    // 实心闭合 K0 墨边侧立符文环 + 4 枚实心红/金/色标晶石节点
    for (let dy = -ry; dy <= ry; dy++) {
      const ny = dy / ry;
      const dx = Math.round(Math.sqrt(Math.max(0, 1 - ny * ny)) * rx);
      const py = icy + dy;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(icx - dx - 1, py, 3, 1);
      vCtx.fillRect(icx + dx - 1, py, 3, 1);
      vCtx.fillStyle = Math.abs(dy) < ry * 0.45 ? tone.hi : tone.mid;
      vCtx.fillRect(icx - dx, py, 1, 1);
      vCtx.fillRect(icx + dx, py, 1, 1);
    }
    // 4 枚实心描边符文方晶 + 实心白炽中心轴
    const nodes: readonly (readonly [number, number])[] = [
      [0, -ry],
      [0, ry],
      [-rx, 0],
      [rx, 0],
    ];
    for (const [ox, oy] of nodes) {
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(icx + ox - 2, icy + oy - 2, 5, 5);
      vCtx.fillStyle = tone.hi;
      vCtx.fillRect(icx + ox - 1, icy + oy - 1, 3, 3);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(icx + ox, icy + oy, 1, 1);
    }
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(icx - 2, icy - 2, 5, 5);
    vCtx.fillStyle = pal.K3;
    vCtx.fillRect(icx - 1, icy - 1, 3, 3);
  }

  function drawCqBubble(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
  ): void {
    // 实心棱面毒晶/魔晶（复用 drawSolidDiamond，保留原函数名兼容拓展包）
    const rad = Math.max(2, Math.round(r));
    const ix = Math.round(cx);
    const iy = Math.round(cy);
    drawSolidDiamond(vCtx, ix, iy, rad, pal, tone.hi, tone.dark);
    vCtx.fillStyle = pal.K3;
    vCtx.fillRect(ix - Math.max(0, rad - 2), iy - Math.max(0, rad - 1), 1, 1);
  }

  function drawCqToxicSplash(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    groundY: number,
    prog: number,
    sc: number,
    _seed: number,
    pal: Hd2dPalette,
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const icx = Math.round(cx);
    const gy = Math.round(groundY);
    const midY = gy - 18;
    const fade = prog > 0.68 ? 1 - (prog - 0.68) / 0.32 : 1;
    if (fade <= 0.08) return;
    // CQ 蚀骨毒晶溅射（闭合墨边尖棱酸液滴 + 蚀刻十字星）
    const drawAcidFang = (x: number, y: number, h: number, w: number): void => {
      for (let r = 0; r < h; r++) {
        const t = r / Math.max(1, h - 1);
        const span = Math.max(0, Math.round(w * (t < 0.35 ? t / 0.35 : 1 - (t - 0.35) / 0.65)));
        const py = y - r;
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(x - span - 1, py, span * 2 + 3, 1);
        vCtx.fillStyle = pal.GREEN.dark;
        vCtx.fillRect(x - span, py, span * 2 + 1, 1);
        if (span >= 1) {
          vCtx.fillStyle = pal.GREEN.mid;
          vCtx.fillRect(x - span, py, span + 1, 1);
        }
        vCtx.fillStyle = t > 0.55 ? pal.K3 : pal.GREEN.hi;
        vCtx.fillRect(x - Math.max(0, span - 1), py, 1, 1);
      }
    };
    const fangs = [
      { ox: -9, dy: 0, h: 7, w: 2, d: 0.06, vx: -5 },
      { ox: 0, dy: -4, h: 9, w: 3, d: 0.0, vx: 0 },
      { ox: 9, dy: 1, h: 7, w: 2, d: 0.1, vx: 5 },
    ];
    for (const fg of fangs) {
      const fp = clamp((prog - fg.d) / 0.72, 0, 1);
      if (fp <= 0.02 || fp >= 0.96) continue;
      const arc = Math.sin(fp * Math.PI) * 10 * sc;
      const fx0 = Math.round(icx + fg.ox + fg.vx * fp);
      const fy0 = Math.round(midY + fg.dy + 6 - arc);
      drawAcidFang(fx0, fy0, Math.max(4, Math.round(fg.h * sc * (0.65 + 0.35 * fade))), fg.w);
    }
    // 蚀刻受击星芒（克制 1 枚核心 + 1 圈地面细环）
    if (prog < 0.52) drawPixelSpark(vCtx, icx, midY, Math.round(4 * sc), pal.GREEN.hi, pal.K0);
    drawShockRing(vCtx, icx, gy - 2, Math.round(14 * sc), 4, prog, pal, pal.GREEN);
  }

  function drawArcaneBolt(
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    sc: number,
    _seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    mat = "thermal_flame",
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const sx = Math.round(fromX + dir * 12);
    const sy = Math.round(fromY - 4);
    const ex = Math.round(targetX);
    const ey = Math.round(targetY - 2);
    const flightP = clamp(prog / 0.62, 0, 1);
    const posAt = (t: number): Point2D => ({
      x: Math.round(lerp(sx, ex, easeOutCubic(t))),
      y: Math.round(lerp(sy, ey, easeOutCubic(t)) - Math.sin(t * Math.PI) * 5),
    });

    // 1) CQ 标志性侧立像素魔法阵
    if (prog < 0.42) drawCqMagicCircle(vCtx, sx - dir * 2, sy, dir, prog / 0.42, pal, tone);

    // 2) 高对比双色流光丝带拖尾 + 跳跃星点
    if (flightP < 0.96) {
      for (let t = 7; t >= 1; t--) {
        const tp = clamp(flightP - t * 0.055, 0, 1);
        if (tp <= 0.02) continue;
        const pt = posAt(tp);
        const w = t <= 2 ? 3 : t <= 4 ? 2 : 1;
        const wy = pt.y + Math.round(Math.sin(tp * 22 + t) * 1.5);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(pt.x - 1, wy - (w >> 1) - 1, w + 2, w + 2);
        vCtx.fillStyle = t <= 2 ? pal.K3 : t <= 4 ? tone.hi : tone.mid;
        vCtx.fillRect(pt.x, wy - (w >> 1), w, w);
      }
    }

    // 3) CQ 饱满像素法球/棱枪/毒泡/圣箭本体
    if (flightP < 0.96) {
      const cur = posAt(flightP);
      const cx = cur.x;
      const cy = cur.y;
      if (mat === "cryo_shard") {
        // CQ 极冰棱枪（大号尖锐冰晶矛 + 侧晶翼 + 纯白中心脊）
        for (let i = -7; i <= 7; i++) {
          const px = cx + dir * i;
          const hh =
            i < 0
              ? Math.max(0, Math.floor((7 + i) * 0.55))
              : Math.max(0, Math.floor((7 - i) * 0.65));
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(px, cy - hh - 1, 1, hh * 2 + 3);
          vCtx.fillStyle = tone.mid;
          vCtx.fillRect(px, cy - hh, 1, hh * 2 + 1);
          vCtx.fillStyle = tone.hi;
          vCtx.fillRect(px, cy - hh, 1, Math.max(1, hh));
          if (Math.abs(i) <= 4) {
            vCtx.fillStyle = pal.K3;
            vCtx.fillRect(px, cy, 1, 1);
          }
        }
        drawPixelSpark(vCtx, cx - dir * 3, cy - 4, 2, pal.K3, pal.K0);
      } else if (mat === "caustic_mist") {
        // CQ 晶亮剧毒球弹（主毒泡 + 2 颗绕转小毒珠）
        drawCqBubble(vCtx, cx, cy, 4.5 * sc, pal, pal.GREEN);
        drawCqBubble(vCtx, cx - dir * 5, cy - 3, 2, pal, pal.GREEN);
        drawCqBubble(vCtx, cx - dir * 4, cy + 4, 2, pal, pal.GREEN);
      } else if (mat === "shadow_void") {
        // CQ 暗影月轮魔球（双层旋转黑紫弯月 + 白炽魔眼）
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(cx - 6, cy - 5, 13, 11);
        vCtx.fillRect(cx - 5, cy - 6, 11, 13);
        vCtx.fillStyle = tone.hi;
        vCtx.fillRect(cx - 5, cy - 4, 11, 9);
        vCtx.fillRect(cx - 4, cy - 5, 9, 11);
        vCtx.fillStyle = tone.dark;
        vCtx.fillRect(cx - 4, cy - 3, 9, 7);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(cx - 2, cy - 2, 5, 5);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(cx + dir, cy - 1, 2, 3);
      } else if (mat === "holy_light") {
        // CQ 圣光羽翼裁决箭（金色羽翼尾 + 亮白圣枪尖）
        drawCenteredPxLine(vCtx, cx - dir * 8, cy, cx + dir * 7, cy, pal.K0, 5);
        drawCenteredPxLine(vCtx, cx - dir * 7, cy, cx + dir * 6, cy, pal.GOLD.mid, 3);
        drawCenteredPxLine(vCtx, cx - dir * 6, cy, cx + dir * 7, cy, pal.K3, 1);
        // 羽翼
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(cx - dir * 6 - 1, cy - 5, 5, 11);
        vCtx.fillStyle = pal.GOLD.hi;
        vCtx.fillRect(cx - dir * 6, cy - 4, 3, 9);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(cx - dir * 5, cy - 3, 1, 7);
      } else {
        // CQ 招牌烈焰火球（饱满炽金白核 + 跃动火焰冠 + 火星绕转）
        const r = Math.max(4, Math.round(5 * sc));
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(cx - r - 1, cy - r, r * 2 + 3, r * 2 + 1);
        vCtx.fillRect(cx - r, cy - r - 1, r * 2 + 1, r * 2 + 3);
        vCtx.fillStyle = tone.mid;
        vCtx.fillRect(cx - r, cy - r, r * 2 + 1, r * 2 + 1);
        vCtx.fillStyle = pal.GOLD.mid;
        vCtx.fillRect(cx - r + 1, cy - r + 1, r * 2 - 1, r * 2 - 1);
        vCtx.fillStyle = pal.GOLD.hi;
        vCtx.fillRect(cx - 2, cy - 2, 5, 5);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(cx - 1 + dir, cy - 1, 3, 3);
        // 后拉火焰双舌
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(cx - dir * (r + 5), cy - 3, 5, 2);
        vCtx.fillRect(cx - dir * (r + 4), cy + 2, 5, 2);
        vCtx.fillStyle = tone.hi;
        vCtx.fillRect(cx - dir * (r + 4), cy - 3, 4, 1);
        vCtx.fillRect(cx - dir * (r + 3), cy + 2, 4, 1);
      }
    } else {
      // CQ 命中双层同心能量爆环
      const bp = clamp((prog - 0.58) / 0.42, 0, 1);
      drawShockRing(vCtx, ex, ey + 2, Math.round(18 * sc), 6, bp, pal, tone);
      if (bp < 0.52) {
        drawPixelSpark(vCtx, ex, ey, Math.round(6 * sc), pal.K3, pal.K0);
        drawShockRing(vCtx, ex, ey + 2, Math.round(11 * sc), 4, bp / 0.52, pal, pal.GOLD);
      }
    }
  }

  // 4) 精致木刻穿刺（支持 6 变体：柳叶红缨枪/骑士骑枪/方天长戟 | 碗手细剑/双持匕首/三棱破甲刺）

  function drawSmokeBlast(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    groundY: number,
    baseHalfW: number,
    prog: number,
    seed: number,
    pal: Hd2dPalette,
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const icx = Math.round(cx);
    const gy = Math.round(groundY);
    const midY = gy - 16;
    const fade = prog > 0.55 ? 1 - (prog - 0.55) / 0.45 : 1;
    const rng = makeRng(seed ^ 0x6701);
    if (prog < 0.22) {
      const fp = 1 - prog / 0.22;
      drawDitheredCloud(
        vCtx,
        icx,
        midY,
        Math.max(4, Math.round((baseHalfW + 5) * (0.5 + 0.6 * fp))),
        0.95,
        pal.K3,
        pal.GOLD.hi,
      );
      drawPixelSpark(vCtx, icx, midY, Math.round(6 * fp + 2), pal.K3, pal.K0);
    }
    drawShockRing(
      vCtx,
      icx,
      gy - 2,
      Math.round(baseHalfW * 2.5),
      Math.round(baseHalfW * 0.62),
      prog,
      pal,
      pal.GOLD,
    );
    fillBayer(
      vCtx,
      icx - baseHalfW - 4,
      gy - 2,
      (baseHalfW + 4) * 2,
      3,
      Math.round(fade * 12),
      pal.K0,
    );
    const smokeP = easeOutCubic(prog);
    const puffs = [
      { ox: 0, oy: -6 - smokeP * 18, r: 5 + smokeP * 7, c1: pal.K1, c2: pal.K0 },
      { ox: -7, oy: -4 - smokeP * 13, r: 4 + smokeP * 5, c1: pal.K2, c2: pal.K1 },
      { ox: 7, oy: -5 - smokeP * 14, r: 4 + smokeP * 5, c1: pal.K1, c2: pal.K0 },
    ];
    for (const pf of puffs) {
      drawDitheredCloud(vCtx, icx + pf.ox, gy + pf.oy, pf.r, fade * 0.88, pf.c1, pf.c2);
    }
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI * 0.15 - rng() * Math.PI * 0.7;
      const spd = 16 + rng() * 24;
      const ex = Math.round(icx + Math.cos(ang) * spd * prog);
      const ey = Math.round(midY + Math.sin(ang) * spd * prog + 24 * prog * prog);
      if (ey <= gy + 1) {
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(ex - 1, ey - 1, 3, 3);
        vCtx.fillStyle = i % 3 === 0 ? pal.GOLD.hi : pal.RED.mid;
        vCtx.fillRect(ex, ey, i % 3 === 0 ? 2 : 1, 1);
      }
    }
  }

  function drawFlamePillar(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    groundY: number,
    maxH: number,
    baseHalfW: number,
    prog: number,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    coreTone?: ToneRamp | null,
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const icx = Math.round(cx);
    const gy = Math.round(groundY);
    const env = prog < 0.22 ? easeOutExpo(prog / 0.22) : prog > 0.68 ? 1 - (prog - 0.68) / 0.32 : 1;
    if (env <= 0.14) return;
    const frame = Math.floor(prog * 12 + (seed & 7)) % 4;
    const fireRamp: ElemRamp = pal.ELEM_RAMPS?.fire ?? {
      core: pal.K3,
      hi: (coreTone ?? pal.GOLD).hi,
      mid: tone.mid,
      dark: tone.dark,
      outline: pal.K0,
    };
    const outCol = fireRamp.outline || pal.OUTLINE?.warm || pal.K0;

    const drawClassicFlame = (
      fx: number,
      fBaseY: number,
      fh: number,
      fw: number,
      tipShift: number,
    ): void => {
      const h = Math.max(5, Math.round(fh));
      const w = Math.max(2, Math.round(fw));
      for (let r = 0; r < h; r++) {
        const t = r / Math.max(1, h - 1);
        const profile = t < 0.28 ? 0.72 + (t / 0.28) * 0.28 : (1 - (t - 0.28) / 0.72) ** 0.82;
        const hw = Math.max(0, Math.round(w * profile));
        const ox = Math.round(fx + (t > 0.45 ? tipShift * ((t - 0.45) / 0.55) : 0));
        const py = fBaseY - r;
        vCtx.fillStyle = outCol;
        vCtx.fillRect(ox - hw - 1, py, hw * 2 + 3, 1);
        vCtx.fillStyle = t > 0.72 ? fireRamp.dark : fireRamp.mid;
        vCtx.fillRect(ox - hw, py, hw * 2 + 1, 1);
        const midW = Math.max(0, Math.round(hw * 0.68));
        if (t < 0.74 && midW >= 1) {
          vCtx.fillStyle = fireRamp.hi;
          vCtx.fillRect(ox - midW, py, midW * 2 + 1, 1);
        }
        const hiW = Math.max(0, Math.round(hw * 0.38));
        if (t < 0.46 && hiW >= 1) {
          vCtx.fillStyle = fireRamp.core;
          vCtx.fillRect(ox - hiW, py, hiW * 2 + 1, 1);
        }
      }
      vCtx.fillStyle = outCol;
      vCtx.fillRect(fx - w, fBaseY + 1, w * 2 + 1, 1);
    };

    const baseH = Math.min(20, Math.max(11, Math.round(maxH * 0.72 * env)));
    const baseW = Math.min(7, Math.max(4, Math.round(baseHalfW * 0.85 * env)));
    const tL = frame % 2 === 0 ? -2 : -1;
    const tC = frame === 1 ? 1 : frame === 3 ? -1 : 0;
    const tR = frame % 2 === 0 ? 1 : 2;
    drawClassicFlame(icx - baseW - 1, gy - 1, baseH * 0.68, baseW * 0.7, tL);
    drawClassicFlame(icx + baseW + 1, gy - 1, baseH * 0.74, baseW * 0.72, tR);
    drawClassicFlame(icx, gy, baseH, baseW, tC);
    if (env > 0.35) {
      const embers: readonly (readonly [number, number])[] = [
        [0, -4],
        [1, 4],
      ];
      for (const [k, ox] of embers) {
        const ep = (prog * 1.8 + k * 0.45) % 1;
        const ex = icx + ox + (k === 0 ? tL : tR);
        const ey = Math.round(gy - baseH - 2 - ep * 8);
        vCtx.fillStyle = outCol;
        vCtx.fillRect(ex - 1, ey - 1, 4, 4);
        vCtx.fillStyle = k === 0 ? fireRamp.hi : fireRamp.core;
        vCtx.fillRect(ex, ey, 2, 2);
      }
    }
  }

  function drawAngularLightning(
    vCtx: CanvasRenderingContext2D,
    x0: number,
    y0: number,
    x1: number,
    y1: number,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    isHeavy = false,
    prog = 0.45,
    opts: AngularLightningOpts = {},
  ): void {
    const p = clamp(prog, 0, 1);
    if (p <= 0.01 || p >= 0.99) return;
    const dx = x1 - x0;
    const dy = y1 - y0;
    const dist = Math.hypot(dx, dy);
    if (dist < 2) return;
    const nx = -dy / dist;
    const ny = dx / dist;
    const ux = dx / dist;
    const uy = dy / dist;
    const rng = makeRng(seed ^ 0x91e7);
    const segs = opts.segs || clamp(Math.round(dist / 10), 4, 8);
    const amp = (opts.amp || clamp(dist * 0.14, 3.5, 9.5)) * (isHeavy ? 1.18 : 1.0);

    // 沿垂直法线交替折角生成锐利高压主弧（支持水平/斜向/竖直任意方向）
    const pts: Point2D[] = [{ x: Math.round(x0), y: Math.round(y0) }];
    for (let i = 1; i < segs; i++) {
      const t = i / segs;
      const env = Math.sin(t * Math.PI);
      const sign = (i % 2 === 1 ? 1 : -1) * (rng() < 0.18 ? -1 : 1);
      const off = sign * (0.45 + rng() * 0.65) * amp * (0.45 + 0.55 * env);
      const slip = (rng() - 0.5) * (dist / segs) * 0.28;
      pts.push({
        x: Math.round(x0 + dx * t + nx * off + ux * slip),
        y: Math.round(y0 + dy * t + ny * off + uy * slip),
      });
    }
    pts.push({ x: Math.round(x1), y: Math.round(y1) });

    // 三段式时序：0~0.22 穿刺导通 / 0.22~0.64 高压爆闪 / 0.64~1.0 余电断续消散
    const strikeP = p < 0.22 ? easeOutExpo(p / 0.22) : 1;
    const fadeP = p > 0.64 ? clamp((p - 0.64) / 0.36, 0, 1) : 0;
    const drawSegs = Math.max(1, Math.ceil((pts.length - 1) * strikeP));
    const isPeak = p >= 0.16 && p <= 0.58;
    const inkW = fadeP > 0.45 ? 1 : isHeavy && isPeak ? 4 : 3;
    const midW = fadeP > 0.35 ? 1 : isHeavy && isPeak ? 3 : 2;

    // 预生成分叉电须（仅在导通后与消散前显现）
    const branches: Array<readonly [Point2D, Point2D, Point2D]> = [];
    const maxBranches = opts.branches !== undefined ? opts.branches : isHeavy ? 3 : 2;
    if (maxBranches > 0 && strikeP > 0.45 && fadeP < 0.72) {
      for (let b = 0; b < maxBranches; b++) {
        const vi = 1 + Math.floor(((b + 0.5) / maxBranches) * Math.max(1, pts.length - 2));
        if (vi >= drawSegs || vi >= pts.length - 1) continue;
        const base = pts[vi];
        if (!base) continue;
        const bSide = (b + (seed & 1)) % 2 === 0 ? 1 : -1;
        const bLen = (6 + rng() * 8) * (isHeavy ? 1.2 : 0.95) * (1 - fadeP * 0.45);
        const midPt: Point2D = {
          x: Math.round(base.x + (ux * 0.55 + nx * bSide * 0.85) * (bLen * 0.52)),
          y: Math.round(base.y + (uy * 0.55 + ny * bSide * 0.85) * (bLen * 0.52)),
        };
        const tipPt: Point2D = {
          x: Math.round(
            midPt.x + (ux * 0.82 + nx * bSide * 0.55) * (bLen * 0.58) + (rng() - 0.5) * 3,
          ),
          y: Math.round(
            midPt.y + (uy * 0.82 + ny * bSide * 0.55) * (bLen * 0.58) + (rng() - 0.5) * 3,
          ),
        };
        branches.push([base, midPt, tipPt]);
      }
    }

    // 判断余电断续消散阶段是否跳过某段
    const segAlive = (idx: number): boolean =>
      fadeP <= 0.15 || ((seed + idx * 13) % 7) / 7 >= fadeP * 0.85;

    // Pass 1：居中黑墨描边（木刻高反差轮廓）
    for (let i = 0; i < drawSegs; i++) {
      if (!segAlive(i)) continue;
      const a = pts[i];
      const b = pts[i + 1];
      if (!a || !b) continue;
      drawCenteredPxLine(vCtx, a.x, a.y, b.x, b.y, pal.K0, inkW);
    }
    for (const [b0, b1, b2] of branches) {
      drawCenteredPxLine(vCtx, b0.x, b0.y, b1.x, b1.y, pal.K0, 3);
      drawCenteredPxLine(vCtx, b1.x, b1.y, b2.x, b2.y, pal.K0, 2);
    }

    // Pass 2：套色等离子外弧（tone.mid / tone.hi）
    const bodyCol = isPeak ? tone.hi : tone.mid;
    for (let i = 0; i < drawSegs; i++) {
      if (!segAlive(i)) continue;
      const a = pts[i];
      const b = pts[i + 1];
      if (!a || !b) continue;
      drawCenteredPxLine(vCtx, a.x, a.y, b.x, b.y, bodyCol, midW);
    }
    for (const [b0, b1, b2] of branches) {
      drawCenteredPxLine(vCtx, b0.x, b0.y, b1.x, b1.y, tone.mid, 1);
      drawCenteredPxLine(vCtx, b1.x, b1.y, b2.x, b2.y, tone.hi, 1);
    }

    // Pass 3：1px 炽白电芯 + 锐利微星芒
    for (let i = 0; i < drawSegs; i++) {
      if (!segAlive(i)) continue;
      const a = pts[i];
      const b = pts[i + 1];
      if (!a || !b) continue;
      if (fadeP < 0.65) drawCenteredPxLine(vCtx, a.x, a.y, b.x, b.y, pal.K3, 1);
      if (i > 0 && isPeak && i % 2 === 1) {
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(a.x, a.y, 1, 1);
        if (isHeavy) {
          vCtx.fillStyle = tone.hi;
          vCtx.fillRect(a.x - 1, a.y, 1, 1);
          vCtx.fillRect(a.x + 1, a.y, 1, 1);
          vCtx.fillRect(a.x, a.y - 1, 1, 1);
          vCtx.fillRect(a.x, a.y + 1, 1, 1);
        }
      }
    }

    // 导通前端火花 / 落点瞬时放电星芒 / 余电跳点
    if (p < 0.22) {
      const head = pts[drawSegs];
      if (head) drawPixelSpark(vCtx, head.x, head.y, isHeavy ? 4 : 3, pal.K3, pal.K0);
    } else if (isPeak && !opts.noEndSpark) {
      const tail = pts[pts.length - 1];
      if (tail)
        drawPixelSpark(vCtx, tail.x, tail.y, isHeavy ? 4 : 2, p < 0.4 ? pal.K3 : tone.hi, pal.K0);
    }
    if (fadeP > 0.15) {
      for (let s = 0; s < (isHeavy ? 5 : 3); s++) {
        const pt = pts[1 + Math.floor(rng() * Math.max(1, pts.length - 2))];
        if (!pt) continue;
        const sx = pt.x + Math.round((rng() - 0.5) * 10);
        const sy = pt.y + Math.round((rng() - 0.5) * 10);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(sx - 1, sy - 1, 3, 3);
        vCtx.fillStyle = s % 2 === 0 ? pal.K3 : tone.hi;
        vCtx.fillRect(sx, sy, 1, 1);
      }
    }
  }

  function drawSpellBarrage(
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    sc: number,
    mat: string,
    _seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    count = 3,
    variantId = "",
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const spVar = variantId || "spell_crescent";
    const cnt = clamp(count, 3, 4);
    const sx = Math.round(fromX + dir * 11);
    const sy = Math.round(fromY - 4);
    const ex = Math.round(targetX);
    const ey = Math.round(targetY - 2);
    const arcCap = clamp((Math.min(sy, ey) - 4) / 22, 0.45, 1.0);
    const cvH = vCtx?.canvas?.height ? vCtx.canvas.height : 56;

    if (prog < 0.48) drawCqMagicCircle(vCtx, sx - dir * 2, sy, dir, prog / 0.48, pal, tone);

    const lanes = [
      {
        syOff: Math.round(-9 * arcCap),
        eyOff: Math.round(-6 * arcCap),
        arc: Math.round(15 * arcCap),
        d: 0.0,
      },
      {
        syOff: Math.round(6 * arcCap),
        eyOff: Math.round(4 * arcCap),
        arc: Math.round(-10 * arcCap),
        d: 0.09,
      },
      { syOff: -2, eyOff: 0, arc: Math.round(5 * arcCap), d: 0.17 },
      { syOff: Math.round(-11 * arcCap), eyOff: 2, arc: Math.round(19 * arcCap), d: 0.25 },
    ];
    for (let i = 0; i < cnt; i++) {
      const ln = lanes[i];
      if (!ln) continue;
      const sp = clamp((prog - ln.d) / 0.58, 0, 1);
      if (sp <= 0 || sp >= 1) continue;
      const flightP = clamp(sp / 0.72, 0, 1);
      const posAt = (t: number): Point2D => {
        const ep = easeOutCubic(t);
        return {
          x: Math.round(lerp(sx, ex, ep)),
          y: clamp(
            Math.round(lerp(sy + ln.syOff, ey + ln.eyOff, ep) - Math.sin(t * Math.PI) * ln.arc),
            3,
            cvH - 4,
          ),
        };
      };

      for (let t = 5; t >= 1; t--) {
        const tp = clamp(flightP - t * 0.06, 0, 1);
        if (tp <= 0.02) continue;
        const pt = posAt(tp);
        vCtx.fillStyle = t <= 2 ? pal.K3 : t <= 4 ? tone.hi : tone.dark;
        vCtx.fillRect(pt.x, pt.y, t <= 2 ? 2 : 1, 1);
      }

      if (flightP < 0.96) {
        const cur = posAt(flightP);
        const prev = posAt(Math.max(0, flightP - 0.08));
        const ddx = cur.x - prev.x;
        const ddy = cur.y - prev.y;
        const dlen = Math.hypot(ddx, ddy) || 1;
        const ux = ddx / dlen;
        const uy = ddy / dlen;
        const nx = -uy;
        const ny = ux;
        if (mat === "caustic_mist") {
          drawCqBubble(vCtx, cur.x, cur.y, 3, pal, pal.GREEN);
        } else if (spVar === "spell_star") {
          // 追踪星弹：实心菱形核 + 四芒锐光十字星
          drawSolidDiamond(vCtx, cur.x, cur.y, 3, pal, tone.hi, tone.mid, pal.K3);
          drawPixelSpark(vCtx, cur.x, cur.y, 4, pal.K3, pal.K0);
        } else if (spVar === "spell_icicle") {
          // 棱面冰刃雨：修长尖锐棱晶矛针（10px 长 + 1px 纯白上脊）
          const tailX = Math.round(cur.x - ux * 6);
          const tailY = Math.round(cur.y - uy * 6);
          const tipX = Math.round(cur.x + ux * 5);
          const tipY = Math.round(cur.y + uy * 5);
          drawCenteredPxLine(vCtx, tailX, tailY, tipX, tipY, pal.K0, 5);
          drawCenteredPxLine(vCtx, tailX, tailY, tipX, tipY, tone.mid, 3);
          drawCenteredPxLine(
            vCtx,
            Math.round(tailX + nx),
            Math.round(tailY + ny),
            tipX,
            tipY,
            tone.hi,
            1,
          );
          drawCenteredPxLine(vCtx, cur.x, cur.y, tipX, tipY, pal.K3, 1);
        } else {
          // 基准型 spell_crescent：月牙光波
          const tipX = Math.round(cur.x + ux * 4);
          const tipY = Math.round(cur.y + uy * 4);
          const w1x = Math.round(cur.x - ux * 4 + nx * 4);
          const w1y = Math.round(cur.y - uy * 4 + ny * 4);
          const w2x = Math.round(cur.x - ux * 4 - nx * 4);
          const w2y = Math.round(cur.y - uy * 4 - ny * 4);
          drawCenteredPxLine(vCtx, w1x, w1y, tipX, tipY, pal.K0, 4);
          drawCenteredPxLine(vCtx, w2x, w2y, tipX, tipY, pal.K0, 4);
          drawCenteredPxLine(vCtx, w1x, w1y, tipX, tipY, tone.mid, 2);
          drawCenteredPxLine(vCtx, w2x, w2y, tipX, tipY, tone.mid, 2);
          drawCenteredPxLine(
            vCtx,
            Math.round((w1x + tipX) * 0.5),
            Math.round((w1y + tipY) * 0.5),
            tipX,
            tipY,
            pal.K3,
            1,
          );
          drawCenteredPxLine(
            vCtx,
            Math.round((w2x + tipX) * 0.5),
            Math.round((w2y + tipY) * 0.5),
            tipX,
            tipY,
            pal.K3,
            1,
          );
          vCtx.fillStyle = pal.K3;
          vCtx.fillRect(tipX, tipY, 2, 2);
        }
      } else {
        const hp = clamp((sp - 0.72) / 0.28, 0, 1);
        drawPixelSpark(
          vCtx,
          ex,
          ey + ln.eyOff,
          Math.max(2, Math.round((4 - hp * 2) * sc)),
          pal.K3,
          pal.K0,
        );
      }
    }
  }

  function drawFrostSpike(
    vCtx: CanvasRenderingContext2D,
    baseX: number,
    groundY: number,
    h: number,
    halfW: number,
    tilt: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
  ): void {
    if (h < 3) return;
    const iceRamp: ElemRamp = pal.ELEM_RAMPS?.ice ?? {
      core: pal.K3,
      hi: tone.hi,
      mid: tone.mid,
      dark: tone.dark,
      outline: pal.K0,
    };
    const outCol = iceRamp.outline || pal.OUTLINE?.cool || pal.K0;
    const drawSingleCrystal = (
      bx: number,
      gy: number,
      ch: number,
      cw: number,
      ct: number,
    ): void => {
      if (ch < 3) return;
      for (let r = 0; r < ch; r++) {
        const t = r / ch;
        const span = Math.max(0, Math.round(cw * (1 - t)));
        const cx = Math.round(bx + ct * t);
        const py = Math.round(gy - r);
        vCtx.fillStyle = outCol;
        vCtx.fillRect(cx - span - 1, py, 1, 1);
        vCtx.fillRect(cx + span + 1, py, 1, 1);
        for (let dx = -span; dx <= span; dx++) {
          vCtx.fillStyle =
            dx === -span && r > 2 && r < ch - 2
              ? iceRamp.core
              : dx < 0
                ? iceRamp.hi
                : dx === 0
                  ? iceRamp.mid
                  : iceRamp.dark;
          vCtx.fillRect(cx + dx, py, 1, 1);
        }
      }
      const tipX = Math.round(bx + ct);
      const tipY = Math.round(gy - ch);
      vCtx.fillStyle = outCol;
      vCtx.fillRect(tipX - 1, tipY - 1, 3, 2);
      vCtx.fillStyle = iceRamp.core;
      vCtx.fillRect(tipX, tipY, 1, 1);
    };
    fillBayer(vCtx, Math.round(baseX - 10), Math.round(groundY - 2), 20, 3, 9, iceRamp.dark);
    drawSingleCrystal(baseX - 6, groundY, Math.round(h * 0.62), Math.max(2, halfW - 1), -3);
    drawSingleCrystal(baseX + 6, groundY, Math.round(h * 0.56), Math.max(2, halfW - 1), 4);
    drawSingleCrystal(baseX, groundY, h, halfW, tilt);
    if (h >= 10)
      drawPixelSpark(
        vCtx,
        Math.round(baseX + tilt * 0.7),
        Math.round(groundY - h * 0.72),
        2,
        iceRamp.core,
        outCol,
      );
  }

  return {
    drawCqMagicCircle,
    drawCqBubble,
    drawCqToxicSplash,
    drawArcaneBolt,
    drawSmokeBlast,
    drawFlamePillar,
    drawAngularLightning,
    drawSpellBarrage,
    drawFrostSpike,
  };
}
