import type { ElemRamp, Hd2dPalette, ToneRamp } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../types.js";
import {
  resolveAtmoKey,
  vfxHexToRgba,
  type CombatVfxExtApi,
  type WrapShieldOpts,
  type Hd2dAtmosphereContext,
  type Hd2dAtmosphereFocusConfig,
  type Hd2dImpactVignetteConfig,
} from "./types.js";

export type StatusVfxApi = Pick<
  CombatVfxExtApi,
  | "drawWrapShield"
  | "drawTetherLash"
  | "drawSkyDropWeapon"
  | "drawHd2dAtmosphere"
  | "drawElementalShatterShards"
  | "drawHd2dImpactVignette"
>;

export function createStatusVfx(
  kernel: StageCanvasKernel,
  deps: Pick<CombatVfxExtApi, "drawCqToxicSplash" | "drawAngularLightning">,
): StatusVfxApi {
  const { drawCqToxicSplash, drawAngularLightning } = deps;
  const {
    clamp,
    lerp,
    easeInQuad,
    easeOutExpo,
    makeRng,
    drawPxLine,
    drawCenteredPxLine,
    drawJaggedLine,
    drawPixelSpark,
    drawSolidDiamond,
    drawShockRing,
    drawWith1pxRim,
  } = kernel;

  function drawWrapShield(
    vCtx: CanvasRenderingContext2D,
    style: string,
    cx: number,
    groundY: number,
    dir: number,
    prog: number,
    rippleP: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    opts: WrapShieldOpts = {},
  ): void {
    if (prog <= 0) return;
    const icx = Math.round(cx);
    const gy = Math.round(groundY);
    const midY = gy - 20;
    const slam = easeOutExpo(Math.min(1, prog * 3.0));
    const fade = opts.fade !== undefined ? opts.fade : prog > 0.78 ? 1 - (prog - 0.78) / 0.22 : 1;
    if (fade <= 0.12) return;
    const shieldX = icx + dir * (13 + Math.round((1 - slam) * 5));
    const sheenRow = Math.round(lerp(0, 18, clamp(rippleP, 0, 1)));
    const sVar = opts.variantId || (style === "dome" ? "ward_rhombus" : "shield_kite");

    if (sVar === "ward_hex") {
      // 六角奥术盾：六边形青白符文晶格盾 + 6 枚角点魔晶
      const shH = 21;
      const topY = midY - 10;
      drawWith1pxRim(vCtx, tone.hi, (wCtx) => {
        for (let row = 0; row < shH; row++) {
          const py = topY + row;
          const distEnd = Math.min(row, shH - 1 - row);
          const hw = distEnd < 5 ? 2 + distEnd : 7;
          const x0 = shieldX - hw;
          const w = hw * 2 + 1;
          wCtx.fillStyle = pal.K0;
          wCtx.fillRect(x0 - 1, py, w + 2, 1);
          wCtx.fillStyle = tone.mid;
          wCtx.fillRect(x0, py, w, 1);
          if (w > 4) {
            wCtx.fillStyle = pal.K0;
            wCtx.fillRect(x0 + 2, py, w - 4, 1);
          }
          // 内部六角符文横条
          if (row === 5 || row === 10 || row === 15) {
            wCtx.fillStyle = tone.hi;
            wCtx.fillRect(x0 + 2, py, w - 4, 1);
          }
          if (Math.abs(row - sheenRow) <= 0) {
            wCtx.fillStyle = pal.K3;
            wCtx.fillRect(x0 + 1, py, w - 2, 1);
          }
        }
        drawSolidDiamond(wCtx, shieldX, midY, 2, pal, pal.K3, tone.hi);
      });
    } else if (sVar === "ward_wings") {
      // 圣光翼盾：中央鎏金盾核 + 两侧舒展像素圣光羽翼
      drawWith1pxRim(vCtx, pal.GOLD.hi, (wCtx) => {
        // 左右羽翼（三阶层叠上扬）
        for (const sx of [-1, 1]) {
          for (let f = 0; f < 3; f++) {
            const wx = shieldX + sx * (4 + f * 2);
            const wy = midY - 4 - f * 2;
            wCtx.fillStyle = pal.K0;
            wCtx.fillRect(wx - 1, wy - 1, 4, 9 - f);
            wCtx.fillStyle = f === 2 ? pal.K3 : pal.GOLD.hi;
            wCtx.fillRect(wx, wy, 2, 7 - f);
            wCtx.fillStyle = pal.GOLD.mid;
            wCtx.fillRect(wx, wy + 4 - f, 2, 3);
          }
        }
        // 中央圣盾菱核
        for (let dy = -6; dy <= 6; dy++) {
          const sp = Math.max(1, 4 - Math.floor(Math.abs(dy) * 0.65));
          wCtx.fillStyle = pal.K0;
          wCtx.fillRect(shieldX - sp - 1, midY + dy, sp * 2 + 3, 1);
          wCtx.fillStyle = pal.GOLD.dark;
          wCtx.fillRect(shieldX - sp, midY + dy, sp * 2 + 1, 1);
          wCtx.fillStyle = Math.abs(dy) <= 2 ? pal.K3 : pal.GOLD.hi;
          wCtx.fillRect(shieldX - Math.max(0, sp - 1), midY + dy, Math.max(1, sp * 2 - 1), 1);
        }
      });
    } else if (sVar === "shield_tower_rect") {
      // 巨型方塔盾：高大直筒重钢矩形盾 + 顶部狭长观察窗 + 铆钉铁框
      const shH = 23;
      const topY = midY - 11;
      const hw = 6;
      drawWith1pxRim(vCtx, tone.hi, (wCtx) => {
        const x0 = shieldX - hw;
        const w = hw * 2 + 1;
        wCtx.fillStyle = pal.K0;
        wCtx.fillRect(x0 - 1, topY - 1, w + 2, shH + 2);
        wCtx.fillStyle = pal.K2;
        wCtx.fillRect(x0, topY, w, shH);
        wCtx.fillStyle = pal.K1;
        wCtx.fillRect(x0 + 2, topY + 2, w - 4, shH - 4);
        // 顶部防爆观察窗
        wCtx.fillStyle = pal.K0;
        wCtx.fillRect(shieldX - 4, topY + 4, 9, 3);
        wCtx.fillStyle = pal.CYAN.hi;
        wCtx.fillRect(shieldX - 3, topY + 5, 7, 1);
        // 四角铆钉 + 中段重钢加强筋
        wCtx.fillStyle = pal.K3;
        wCtx.fillRect(x0 + 1, topY + 1, 1, 1);
        wCtx.fillRect(x0 + w - 2, topY + 1, 1, 1);
        wCtx.fillRect(x0 + 1, topY + shH - 2, 1, 1);
        wCtx.fillRect(x0 + w - 2, topY + shH - 2, 1, 1);
        wCtx.fillStyle = tone.mid;
        wCtx.fillRect(x0 + 1, midY + 1, w - 2, 3);
        wCtx.fillStyle = pal.K3;
        wCtx.fillRect(x0 + 1, topY + Math.min(shH - 2, sheenRow), w - 2, 1);
      });
    } else if (sVar === "shield_buckler") {
      // 铆钉圆盾：紧凑圆铁环框 + 木钢辐条 + 中央凸起钢盾脐
      const r = 7;
      drawWith1pxRim(vCtx, tone.hi, (wCtx) => {
        for (let dy = -r; dy <= r; dy++) {
          const hw = Math.round(Math.sqrt(Math.max(0, r * r - dy * dy)));
          const py = midY + dy;
          const x0 = shieldX - hw;
          const w = hw * 2 + 1;
          wCtx.fillStyle = pal.K0;
          wCtx.fillRect(x0 - 1, py, w + 2, 1);
          wCtx.fillStyle = pal.K2;
          wCtx.fillRect(x0, py, w, 1);
          if (w > 4) {
            wCtx.fillStyle = pal.GOLD.dark;
            wCtx.fillRect(x0 + 2, py, w - 4, 1);
          }
          if (Math.abs(dy) <= 1) {
            wCtx.fillStyle = tone.mid;
            wCtx.fillRect(x0 + 1, py, w - 2, 1);
          }
        }
        // 中央立体盾脐
        wCtx.fillStyle = pal.K0;
        wCtx.fillRect(shieldX - 3, midY - 3, 7, 7);
        wCtx.fillStyle = pal.K2;
        wCtx.fillRect(shieldX - 2, midY - 2, 5, 5);
        wCtx.fillStyle = pal.K3;
        wCtx.fillRect(shieldX - 1, midY - 2, 3, 2);
      });
    } else if (style === "dome" || sVar === "ward_rhombus") {
      // 基准型 ward_rhombus：雕纹秘银菱盾
      const shH = 21;
      const topY = midY - 10;
      drawWith1pxRim(vCtx, pal.K3, (wCtx) => {
        for (let row = 0; row < shH; row++) {
          const py = topY + row;
          const taper = row < 3 ? 3 - row : row > 13 ? Math.floor((row - 13) * 0.82) : 0;
          const hw = Math.max(1, 6 - taper);
          const x0 = shieldX - hw;
          const w = hw * 2 + 1;
          wCtx.fillStyle = pal.K0;
          wCtx.fillRect(x0 - 1, py, w + 2, 1);
          wCtx.fillStyle = pal.GOLD.mid;
          wCtx.fillRect(x0, py, w, 1);
          if (w > 4) {
            wCtx.fillStyle = pal.K1;
            wCtx.fillRect(x0 + 2, py, w - 4, 1);
          }
          wCtx.fillStyle = pal.GOLD.hi;
          wCtx.fillRect(dir > 0 ? x0 + w - 2 : x0 + 1, py, 1, 1);
          if (row === 2 || Math.abs(row - sheenRow) <= 0) {
            wCtx.fillStyle = pal.K3;
            wCtx.fillRect(x0 + 1, py, Math.max(1, w - 2), 1);
          }
        }
        for (let dy = -3; dy <= 3; dy++) {
          const sp = 3 - Math.abs(dy);
          wCtx.fillStyle = pal.K0;
          wCtx.fillRect(shieldX - sp - 1, midY + dy, sp * 2 + 3, 1);
          wCtx.fillStyle = Math.abs(dy) <= 1 ? pal.K3 : pal.GOLD.hi;
          wCtx.fillRect(shieldX - sp, midY + dy, sp * 2 + 1, 1);
        }
        wCtx.fillStyle = pal.K0;
        wCtx.fillRect(shieldX - 3, topY - 1, 7, 1);
        wCtx.fillRect(shieldX - 1, topY + shH, 3, 1);
      });
    } else {
      // 基准型 shield_kite：纹章重钢鸢盾
      const shH = 19;
      const topY = midY - 9;
      drawWith1pxRim(vCtx, tone.hi, (wCtx) => {
        for (let row = 0; row < shH; row++) {
          const py = topY + row;
          const taper = row > 12 ? Math.floor((row - 12) * 0.85) : row === 0 ? 1 : 0;
          const hw = Math.max(1, 6 - taper);
          const x0 = shieldX - hw;
          const w = hw * 2 + 1;
          wCtx.fillStyle = pal.K0;
          wCtx.fillRect(x0 - 1, py, w + 2, 1);
          wCtx.fillStyle = pal.K2;
          wCtx.fillRect(x0, py, w, 1);
          if (w > 4) {
            wCtx.fillStyle = pal.K1;
            wCtx.fillRect(x0 + 2, py, w - 4, 1);
          }
          wCtx.fillStyle = tone.mid;
          wCtx.fillRect(shieldX, py, 1, 1);
          if (row === 7 || row === 8) {
            wCtx.fillStyle = tone.hi;
            wCtx.fillRect(x0 + 1, py, w - 2, 1);
          }
          if (row === 1 || Math.abs(row - sheenRow) <= 0) {
            wCtx.fillStyle = pal.K3;
            wCtx.fillRect(x0 + 1, py, Math.max(1, w - 2), 1);
          }
        }
        wCtx.fillStyle = pal.K0;
        wCtx.fillRect(shieldX - 6, topY - 1, 13, 1);
        wCtx.fillRect(shieldX - 1, topY + shH, 3, 1);
      });
    }
    if (opts.cracking) {
      drawJaggedLine(vCtx, shieldX - 5, midY - 8, shieldX + 5, midY + 8, 4, 2, 0x7a11, pal.K0, 2);
      drawJaggedLine(vCtx, shieldX - 5, midY - 8, shieldX + 5, midY + 8, 4, 2, 0x7a11, pal.K3, 1);
    }
  }

  function drawTetherLash(
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId = "",
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const tVar = variantId || "tether_flail";
    const swingP = clamp(prog / 0.72, 0, 1);
    const ext = easeOutExpo(Math.sin(swingP * Math.PI * 0.85));
    const rootX = Math.round(fromX + dir * 4);
    const rootY = Math.round(fromY - 18);
    const tipX = Math.round(lerp(rootX + dir * 8, targetX, ext));
    const tipY = Math.round(lerp(rootY - 14, targetY - 16, ext));
    const ctrlX = Math.round((rootX + tipX) * 0.5 - dir * 4);
    const ctrlY = Math.round(Math.min(rootY, tipY) - 18 * (1 - ext * 0.35));
    if (prog < 0.78) {
      for (let t = 1; t <= 4; t++) {
        const tp = clamp(ext - t * 0.08, 0, 1);
        const tx = Math.round(lerp(rootX + dir * 8, targetX, tp));
        const ty = Math.round(lerp(rootY - 14, targetY - 16, tp) - Math.sin(tp * Math.PI) * 8);
        const sz = Math.max(1, 3 - Math.floor(t * 0.6));
        vCtx.fillStyle = t === 1 ? tone.hi : tone.mid;
        vCtx.fillRect(tx - sz, ty - sz, sz * 2 + 1, sz * 2 + 1);
      }
    }
    const links = 10;
    for (let s = 0; s < links; s++) {
      const u = s / links;
      const inv = 1 - u;
      const px = Math.round(inv * inv * rootX + 2 * inv * u * ctrlX + u * u * tipX);
      const py = Math.round(inv * inv * rootY + 2 * inv * u * ctrlY + u * u * tipY);
      const horiz = s % 2 === 0;
      const lw = horiz ? 4 : 2;
      const lh = horiz ? 2 : 4;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(px - (lw >> 1) - 1, py - (lh >> 1) - 1, lw + 2, lh + 2);
      vCtx.fillStyle = s > 6 ? tone.hi : pal.K2;
      vCtx.fillRect(px - (lw >> 1), py - (lh >> 1), lw, lh);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(px, py, 1, 1);
    }
    if (tVar === "tether_kusarigama") {
      // 倒钩锁镰：链端寒光弯月镰钩刃 + 短柄
      drawCenteredPxLine(vCtx, tipX - dir * 2, tipY + 4, tipX + dir * 2, tipY - 5, pal.K0, 3);
      drawCenteredPxLine(
        vCtx,
        tipX - dir * 2,
        tipY + 4,
        tipX + dir * 2,
        tipY - 5,
        pal.GOLD.dark,
        1,
      );
      const hx = tipX + dir * 2;
      const hy = tipY - 5;
      drawCenteredPxLine(vCtx, hx, hy, hx - dir * 7, hy - 2, pal.K0, 4);
      drawCenteredPxLine(vCtx, hx - dir * 7, hy - 2, hx - dir * 9, hy + 3, pal.K0, 3);
      drawCenteredPxLine(vCtx, hx, hy, hx - dir * 7, hy - 2, pal.K3, 2);
      drawCenteredPxLine(vCtx, hx - dir * 7, hy - 2, hx - dir * 9, hy + 3, tone.hi, 1);
    } else if (tVar === "tether_net") {
      // 捕兽铁网索：展开的菱形网格铁网 + 四角铅坠
      const nr = Math.round(5 + ext * 7);
      for (let k = -nr; k <= nr; k += 4) {
        drawPxLine(vCtx, tipX - nr, tipY + k, tipX + nr, tipY + k, pal.K0, 2);
        drawPxLine(vCtx, tipX + k, tipY - nr, tipX + k, tipY + nr, pal.K0, 2);
        drawPxLine(vCtx, tipX - nr, tipY + k, tipX + nr, tipY + k, pal.K2, 1);
        drawPxLine(vCtx, tipX + k, tipY - nr, tipX + k, tipY + nr, pal.K3, 1);
      }
      const corners: readonly (readonly [number, number])[] = [
        [-nr, -nr],
        [nr, -nr],
        [-nr, nr],
        [nr, nr],
      ];
      for (const [ox, oy] of corners) {
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(tipX + ox - 2, tipY + oy - 2, 5, 5);
        vCtx.fillStyle = pal.GOLD.hi;
        vCtx.fillRect(tipX + ox - 1, tipY + oy - 1, 3, 3);
      }
    } else {
      // 基准型 tether_flail：尖刺流星锤
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(tipX - 4, tipY - 3, 9, 7);
      vCtx.fillRect(tipX - 3, tipY - 4, 7, 9);
      vCtx.fillStyle = pal.K2;
      vCtx.fillRect(tipX - 3, tipY - 2, 7, 5);
      vCtx.fillRect(tipX - 2, tipY - 3, 5, 7);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(tipX - 2, tipY - 3, 3, 2);
      vCtx.fillStyle = tone.hi;
      vCtx.fillRect(tipX - 4, tipY - 4, 2, 2);
      vCtx.fillRect(tipX + 3, tipY - 4, 2, 2);
      vCtx.fillRect(tipX - 4, tipY + 3, 2, 2);
      vCtx.fillRect(tipX + 3, tipY + 3, 2, 2);
    }
    if (ext > 0.72) drawPixelSpark(vCtx, tipX, tipY, 4, pal.K3, pal.K0);
  }

  function drawSkyDropWeapon(
    vCtx: CanvasRenderingContext2D,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    sc: number,
    mat: string,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    isHeavy = false,
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const fallP = clamp(prog / 0.44, 0, 1);
    const easeF = easeInQuad(fallP);
    const sx = Math.round(targetX - dir * 8);
    const sy = -10;
    const ex = Math.round(targetX);
    const ey = Math.round(targetY - 6);
    const curX = Math.round(lerp(sx, ex, easeF));
    const curY = Math.round(lerp(sy, ey, easeF));

    // 雷系：直接调用高压电弧从天顶劈下，杜绝直线
    if (mat === "voltaic_arc") {
      const jSeed = (seed + Math.floor(prog * 10) * 23) >>> 0;
      drawAngularLightning(
        vCtx,
        targetX + dir * 2,
        0,
        targetX,
        targetY - 2,
        jSeed,
        pal,
        tone,
        true,
        prog,
        {
          segs: 6,
          amp: 6,
          branches: 3,
        },
      );
      if (prog > 0.22 && prog < 0.85) {
        drawShockRing(
          vCtx,
          targetX,
          targetY - 2,
          Math.round(24 * sc),
          6,
          clamp((prog - 0.22) / 0.63, 0, 1),
          pal,
          tone,
        );
      }
      return;
    }

    // 光/暗系：高空垂直贯落的实体像素巨剑（十字护手+双刃宽剑身）
    if (mat === "holy_light" || mat === "shadow_void") {
      const bladeH = Math.min(
        Math.round((isHeavy ? 26 : 22) * sc),
        Math.max(12, Math.round(targetY - 6)),
      );
      const tipY = Math.round(
        lerp(Math.min(6, targetY - 12), targetY - 2, easeOutExpo(clamp(prog / 0.36, 0, 1))),
      );
      const hiltY = Math.max(4, tipY - bladeH);
      const fade = prog > 0.68 ? 1 - (prog - 0.68) / 0.32 : 1;
      if (fade > 0.15) {
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(ex - 4, hiltY + 4, 9, bladeH - 7);
        vCtx.fillRect(ex - 3, tipY - 4, 7, 3);
        vCtx.fillRect(ex - 2, tipY - 1, 5, 2);
        vCtx.fillStyle = tone.mid;
        vCtx.fillRect(ex - 3, hiltY + 5, 7, bladeH - 9);
        vCtx.fillStyle = tone.hi;
        vCtx.fillRect(ex - 2, hiltY + 5, 5, bladeH - 8);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(ex - 1, hiltY + 5, 2, bladeH - 4);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(ex - 8, hiltY + 2, 17, 5);
        vCtx.fillRect(ex - 2, hiltY - 4, 5, 7);
        vCtx.fillStyle = mat === "holy_light" ? pal.GOLD.mid : tone.dark;
        vCtx.fillRect(ex - 7, hiltY + 3, 15, 3);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(ex - 6, hiltY + 3, 13, 1);
        vCtx.fillRect(ex - 1, hiltY - 3, 2, 5);
      }
      if (prog >= 0.28) {
        const impP = clamp((prog - 0.28) / 0.72, 0, 1);
        drawShockRing(vCtx, ex, targetY - 2, Math.round(24 * sc), 6, impP, pal, tone);
        if (impP < 0.45) drawPixelSpark(vCtx, ex, targetY - 5, Math.round(6 * sc), pal.K3, pal.K0);
      }
      return;
    }

    // 冰系：倒挂巨型棱面冰锥垂直钉入
    if (mat === "cryo_shard") {
      const tipY = Math.round(lerp(4, targetY - 1, easeOutExpo(clamp(prog / 0.4, 0, 1))));
      const h = Math.round(20 * sc);
      const maxW = Math.round(5 * sc);
      if (prog < 0.78) {
        for (let r = 0; r < h; r++) {
          const span = Math.max(0, Math.round((r / h) * maxW));
          const py = tipY - r;
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(ex - span - 1, py, span * 2 + 3, 1);
          vCtx.fillStyle = tone.mid;
          vCtx.fillRect(ex - span, py, span * 2 + 1, 1);
          if (span > 0) {
            vCtx.fillStyle = tone.hi;
            vCtx.fillRect(ex - span, py, span, 1);
          }
          vCtx.fillStyle = pal.K3;
          vCtx.fillRect(ex - Math.floor(span * 0.5), py, 1, 1);
        }
      }
      if (prog >= 0.34) {
        const impP = clamp((prog - 0.34) / 0.66, 0, 1);
        drawShockRing(vCtx, ex, targetY - 2, Math.round(22 * sc), 5, impP, pal, pal.CYAN);
      }
      return;
    }

    // 随下落逐渐放大的地面实心落点投影（强化垂直坠落空间感）
    if (prog < 0.5) {
      const shW = Math.round(lerp(5, 14, easeF) * sc);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(ex - shW, targetY - 2, shW * 2, 3);
    }
    if (mat === "caustic_mist") {
      // 毒系：倒坠巨型炼金毒瓶，触地爆裂为尖棱毒晶
      if (prog < 0.48) {
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(curX - 4, curY - 6, 9, 10);
        vCtx.fillRect(curX - 2, curY - 9, 5, 4);
        vCtx.fillStyle = pal.GREEN.dark;
        vCtx.fillRect(curX - 3, curY - 5, 7, 8);
        vCtx.fillStyle = pal.GREEN.mid;
        vCtx.fillRect(curX - 2, curY - 3, 5, 6);
        vCtx.fillStyle = pal.GREEN.hi;
        vCtx.fillRect(curX - 2, curY - 4, 2, 5);
        vCtx.fillStyle = pal.GOLD.mid;
        vCtx.fillRect(curX - 1, curY - 8, 3, 2);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(curX - 2, curY - 3, 1, 2);
      }
      if (prog >= 0.38)
        drawCqToxicSplash(
          vCtx,
          ex,
          targetY,
          clamp((prog - 0.38) / 0.62, 0, 1),
          sc * 1.1,
          seed ^ 0x451,
          pal,
        );
      return;
    }
    if (mat === "thermal_flame" || mat === "thermal_smoke") {
      // 火系/火药：实体八角尾翼炮弹 / 熔岩裂纹陨石（实心刻面 + 炽金裂纹）
      if (prog < 0.52) {
        // 顶部灼热双尾翼
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(curX - 5, curY - 10, 11, 5);
        vCtx.fillStyle = pal.RED.mid;
        vCtx.fillRect(curX - 4, curY - 9, 3, 3);
        vCtx.fillRect(curX + 2, curY - 9, 3, 3);
        // 八角重壳弹体
        const r = Math.max(5, Math.round((isHeavy ? 7 : 6) * sc));
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(curX - r - 1, curY - r + 2, r * 2 + 3, r * 2 - 3);
        vCtx.fillRect(curX - r + 2, curY - r - 1, r * 2 - 3, r * 2 + 3);
        vCtx.fillStyle = pal.K1;
        vCtx.fillRect(curX - r, curY - r + 2, r * 2 + 1, r * 2 - 3);
        vCtx.fillRect(curX - r + 2, curY - r, r * 2 - 3, r * 2 + 1);
        // 熔岩裂纹与白炽鼻锥
        vCtx.fillStyle = pal.RED.mid;
        vCtx.fillRect(curX - r + 2, curY - 1, r * 2 - 3, 2);
        vCtx.fillRect(curX - 1, curY - r + 2, 2, r * 2 - 3);
        vCtx.fillStyle = pal.GOLD.hi;
        vCtx.fillRect(curX - 2, curY - 2, 5, 5);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(curX - 1, curY + r - 3, 3, 2);
      }
    } else {
      // 写实冷铁/动能：实体垂直坠落攻城重战锤（长铁柄 + 厚重切角双面钢锤头）
      if (prog < 0.56) {
        const hw = Math.round((isHeavy ? 9 : 8) * sc);
        const hh = Math.round(5 * sc);
        // 竖直战锤长柄
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(curX - 2, curY - hh - 13, 5, 14);
        vCtx.fillStyle = pal.GOLD.dark;
        vCtx.fillRect(curX - 1, curY - hh - 12, 3, 12);
        vCtx.fillStyle = pal.GOLD.hi;
        vCtx.fillRect(curX - 1, curY - hh - 12, 1, 12);
        // 切角实心重钢锤头（K0 墨边 + 暗铁腹 + 冷灰受光面 + 底部冲击钢棱）
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(curX - hw - 1, curY - hh, hw * 2 + 3, hh * 2 + 1);
        vCtx.fillRect(curX - hw, curY - hh - 1, hw * 2 + 1, hh * 2 + 3);
        vCtx.fillStyle = pal.K1;
        vCtx.fillRect(curX - hw, curY - hh, hw * 2 + 1, hh * 2 + 1);
        vCtx.fillStyle = pal.K2;
        vCtx.fillRect(curX - hw + 1, curY - hh, hw * 2 - 1, hh);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(curX - hw + 1, curY - hh, hw * 2 - 1, 1);
        vCtx.fillStyle = tone.hi;
        vCtx.fillRect(curX - 2, curY - hh + 1, 5, hh * 2 - 1);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(curX - hw + 2, curY + hh - 1, hw * 2 - 3, 1);
      }
    }
    if (prog >= 0.38) {
      const impP = clamp((prog - 0.38) / 0.62, 0, 1);
      drawShockRing(vCtx, ex, targetY - 2, Math.round(25 * sc), 6, impP, pal, tone);
      if (impP < 0.42) drawPixelSpark(vCtx, ex, targetY - 6, Math.round(6 * sc), pal.K3, pal.K0);
    }
  }

  // 9) 克鲁赛德战记(CQ)风格法术弹幕（支持 3 变体：月牙光波 / 追踪星弹 / 棱面冰刃雨）

  function drawHd2dAtmosphere(
    vCtx: CanvasRenderingContext2D,
    vw: number,
    _vh: number,
    horizonY: number,
    ctx5: Hd2dAtmosphereContext | null | undefined,
    tSec: number,
    pal: Hd2dPalette,
    focusCfg?: Hd2dAtmosphereFocusConfig | null,
  ): void {
    const atmoKey = resolveAtmoKey(ctx5?.atmo);
    const dio = pal.DIORAMA?.atmo ? pal.DIORAMA.atmo[atmoKey] || pal.DIORAMA.atmo.night : null;
    const hazeHex = dio?.haze || pal.K2;
    const breath = 0.78 + 0.22 * Math.sin(tSec * 2.1);

    vCtx.save();
    // 1) 地平线自然呼吸薄雾带（极低透明度，柔和分离远景与中前景立牌）
    vCtx.fillStyle = vfxHexToRgba(hazeHex, 0.11 * breath);
    vCtx.fillRect(0, Math.max(2, horizonY - 4), vw, 4);
    vCtx.fillStyle = vfxHexToRgba(hazeHex, 0.08 * breath);
    vCtx.fillRect(0, horizonY, vw, 4);

    // 2) 局部战斗情绪过渡光（前摇蓄力/治疗/护盾/命中时，在焦点脚下与身后投射柔和椭圆自然光）
    const cfg = focusCfg ?? null;
    if (cfg?.active && typeof cfg.focusX === "number") {
      const fx = Math.round(cfg.focusX);
      const fy = Math.round(cfg.focusY ?? horizonY + 12);
      const colHex = cfg.ramp?.hi || cfg.tone?.hi || pal.GOLD.hi;
      const midHex = cfg.ramp?.mid || cfg.tone?.mid || pal.GOLD.mid;
      const pow = clamp(cfg.intensity ?? 0.5, 0.15, 1.0);
      // 地面自然受光椭圆
      const rx = Math.round(15 + pow * 14);
      const ry = 4;
      const al = 0.16 * pow * (0.85 + 0.15 * Math.sin(tSec * 7.5));
      vCtx.fillStyle = vfxHexToRgba(midHex, al);
      for (let dy = -ry; dy <= ry; dy++) {
        const span = Math.round(
          rx * Math.sqrt(Math.max(0, 1 - (dy * dy) / ((ry + 0.4) * (ry + 0.4)))),
        );
        if (span > 0) vCtx.fillRect(fx - span, fy - 2 + dy, span * 2, 1);
      }
      // 蓄力/支援施法局部像素光环（紧贴脚底与身后）
      if (cfg.mode === "windup" || cfg.mode === "support") {
        const ringR = Math.round(11 + (cfg.windP ?? 0.5) * 9);
        const ringY = fy - 1;
        vCtx.fillStyle = vfxHexToRgba(colHex, 0.45 * pow);
        for (let i = 0; i < 16; i++) {
          const a = (i / 16) * Math.PI * 2 + tSec * 2.4;
          const px = Math.round(fx + Math.cos(a) * ringR);
          const py = Math.round(ringY + Math.sin(a) * 3);
          vCtx.fillRect(px, py, 2, 1);
        }
      }
    }
    vCtx.restore();
  }

  function drawElementalShatterShards(
    vCtx: CanvasRenderingContext2D,
    vw: number,
    vh: number,
    epicX: number,
    epicY: number,
    dir: number,
    ep: number,
    seed: number,
    moveScale: number,
    ramp?: Partial<ElemRamp> | null,
    isExecute = false,
  ): void {
    const r: ElemRamp = {
      core: ramp?.core ?? "#fffdf2",
      hi: ramp?.hi ?? "#ffe57f",
      mid: ramp?.mid ?? "#e0a238",
      dark: ramp?.dark ?? "#8a5223",
      outline: ramp?.outline ?? "#1e162b",
    };
    const outCol = r.outline || "#1e162b";
    const ringP = easeOutExpo(clamp(ep / 0.55, 0, 1));
    if (ep < 0.58) {
      const r1 = Math.round((8 + ringP * (isExecute ? 24 : 18)) * moveScale);
      drawShatterRing(vCtx, epicX, epicY, r1, r.hi, r.mid, 2, outCol);
      if (isExecute && ep > 0.08) {
        const r2 = Math.round((4 + ringP * 14) * moveScale);
        drawShatterRing(vCtx, epicX, epicY, r2, r.core, r.hi, 1, outCol);
      }
    }
    if (ep < 0.3) {
      drawPixelSpark(
        vCtx,
        epicX,
        epicY,
        Math.round((isExecute ? 10 : 7) * moveScale * (1 - ep / 0.3)),
        r.core,
        outCol,
      );
    }
    // 向冲击方向迸射的 4 阶菱形属性碎晶
    const sprayP = easeOutExpo(clamp(ep / 0.78, 0, 1));
    const gravP = ep * ep;
    const spRng = makeRng((seed ^ 0x5f3759df) >>> 0);
    const count = isExecute ? 18 : 12;
    for (let s = 0; s < count; s++) {
      const cone = (spRng() - 0.5) * 1.85;
      const ang = (dir > 0 ? 0 : Math.PI) + cone;
      const spd = ((isExecute ? 28 : 20) + spRng() * 42) * moveScale;
      const px = Math.round(epicX + Math.cos(ang) * spd * sprayP);
      const py = Math.round(epicY + Math.sin(ang) * spd * 0.62 * sprayP + gravP * 12 * moveScale);
      if (px < 2 || px > vw - 3 || py < 2 || py > vh - 3) continue;
      const isBig = s % 3 === 0;
      vCtx.fillStyle = outCol;
      vCtx.fillRect(px - 1, py - 1, isBig ? 4 : 3, isBig ? 4 : 3);
      vCtx.fillStyle = s % 2 === 0 ? r.mid : r.dark;
      vCtx.fillRect(px, py, isBig ? 2 : 1, isBig ? 2 : 1);
      vCtx.fillStyle = s % 3 === 0 ? r.core : r.hi;
      vCtx.fillRect(px, py, 1, 1);
    }
  }

  // Layer 6b · 八方旅人式电影暗角聚光 + 克制高潮上下遮幅（主画布层，360x152 窄屏绝不裁切立牌顶冠与血条）

  function drawHd2dImpactVignette(
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    focusX: number,
    focusY: number,
    cfg: Hd2dImpactVignetteConfig | null | undefined,
    pal: Hd2dPalette,
  ): void {
    if (!cfg || cfg.vigAlpha <= 0.01) return;
    const dio = pal.DIORAMA?.atmo ? pal.DIORAMA.atmo.night : null;
    const vigHex = dio?.vigTint || "#101426";
    const alpha = clamp(cfg.vigAlpha, 0, 0.52);

    ctx.save();
    // 1) 柔和冷暗角聚光（聚焦受击点，中心通透不糊脸）
    const fx = clamp(Math.round(focusX), Math.round(w * 0.15), Math.round(w * 0.85));
    const fy = clamp(Math.round(focusY), Math.round(h * 0.25), Math.round(h * 0.8));
    const innerR = Math.max(24, Math.round(Math.min(w, h) * 0.3));
    const outerR = Math.max(innerR + 24, Math.round(Math.hypot(w, h) * 0.62));
    const grad = ctx.createRadialGradient(fx, fy, innerR, fx, fy, outerR);
    grad.addColorStop(0, vfxHexToRgba(vigHex, 0));
    grad.addColorStop(0.55, vfxHexToRgba(vigHex, alpha * 0.45));
    grad.addColorStop(1, vfxHexToRgba(vigHex, alpha));
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 2) 克制电影上下遮幅（仅暴击/破盾/斩杀高潮触发；360×152px 窄屏限制 <= 6px 绝不挡顶冠与血条）
    if (cfg.letterboxAmt > 0.05) {
      const maxBar = h <= 160 ? 6 : 10;
      const barH = Math.max(2, Math.round(maxBar * clamp(cfg.letterboxAmt, 0, 1)));
      ctx.fillStyle = vfxHexToRgba(vigHex, 0.88);
      ctx.fillRect(0, 0, w, barH);
      ctx.fillRect(0, h - barH, w, barH);
      const rimHex = cfg.ramp?.hi || pal.GOLD.hi;
      ctx.fillStyle = vfxHexToRgba(rimHex, 0.55 * clamp(cfg.letterboxAmt, 0, 1));
      ctx.fillRect(0, barH, w, 1);
      ctx.fillRect(0, h - barH - 1, w, 1);
    }
    ctx.restore();
  }

  function drawShatterRing(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    radius: number,
    hiCol: string,
    midCol: string,
    thickness: number,
    outCol: string,
  ): void {
    if (radius < 2) return;
    const icx = Math.round(cx);
    const icy = Math.round(cy);
    const steps = Math.max(18, Math.round(radius * 4.5));
    const th = Math.max(1, Math.round(thickness));
    for (let i = 0; i < steps; i++) {
      const ang = (i / steps) * Math.PI * 2;
      const px = Math.round(icx + Math.cos(ang) * radius);
      const py = Math.round(icy + Math.sin(ang) * radius * 0.72);
      vCtx.fillStyle = outCol;
      vCtx.fillRect(px - 1, py - 1, th + 2, th + 2);
      vCtx.fillStyle = Math.sin(ang) > 0 ? hiCol : midCol;
      vCtx.fillRect(px, py, th, th);
    }
  }

  // Layer 6a · 暴击/破盾/斩杀 4 阶属性碎晶与双层爆环（虚拟像素层，彻底替代旧单色碎屏玻璃）

  return {
    drawWrapShield,
    drawTetherLash,
    drawSkyDropWeapon,
    drawHd2dAtmosphere,
    drawElementalShatterShards,
    drawHd2dImpactVignette,
  };
}
