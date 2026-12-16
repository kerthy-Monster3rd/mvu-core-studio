import { BAYER_4X4 } from "@mvu/pixel-core";
import type { Hd2dPalette, ToneRamp } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../types.js";
import type { CombatVfxExtApi, VfxToneLike } from "./types.js";

export type MeleeVfxApi = Pick<
  CombatVfxExtApi,
  | "drawThrustCone"
  | "drawKineticBurst"
  | "drawCrescentSmear"
  | "drawMeleeWeaponSweep"
  | "drawHammerWeapon"
>;

export function createMeleeVfx(kernel: StageCanvasKernel): MeleeVfxApi {
  const {
    clamp,
    lerp,
    easeInQuad,
    easeOutExpo,
    drawCenteredPxLine,
    drawPixelSpark,
    drawShockRing,
    drawWith1pxRim,
  } = kernel;

  function drawThrustCone(
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    prog: number,
    dir: number,
    sc: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    isLightRapier = false,
    variantId = "",
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const advance =
      prog < 0.42
        ? easeOutExpo(prog / 0.42)
        : prog < 0.74
          ? 1
          : 1 - easeInQuad((prog - 0.74) / 0.26);
    const fade = prog > 0.8 ? 1 - (prog - 0.8) / 0.2 : 1;
    if (fade <= 0.08) return;

    const startX = Math.round(fromX + dir * 8);
    const startY = Math.round(fromY + 1);
    const reachX = Math.round(targetX + dir * Math.round((isLightRapier ? 6 : 8) * sc));
    const reachY = Math.round(targetY - 1);
    const tipX = Math.round(lerp(startX + dir * 8, reachX, advance));
    const tipY = Math.round(lerp(startY, reachY, advance));

    if (isLightRapier) {
      const rVar = variantId || "rapier_cup";
      if (rVar === "rapier_dagger") {
        // 双持匕首：一高一低双短宽刃交错猛刺（带短横护手与血槽反光）
        const daggers = [
          { dy: -5, d: 0.0, len: 13 },
          { dy: 4, d: 0.16, len: 14 },
        ];
        for (const dg of daggers) {
          const tp = clamp((prog - dg.d) / 0.62, 0, 1);
          if (tp <= 0 || tp >= 1) continue;
          const ext = tp < 0.42 ? easeOutExpo(tp / 0.42) : 1 - easeInQuad((tp - 0.42) / 0.58);
          const tx = Math.round(lerp(startX + dir * 8, reachX + dir * 2, ext));
          const ty = reachY + dg.dy;
          const hx = tx - dir * Math.round(dg.len * sc);
          const x0 = Math.min(hx, tx);
          const bw = Math.abs(tx - hx);
          // 宽短匕首刃（根部3px厚收尖）
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(x0 - 1, ty - 2, bw + 3, 5);
          vCtx.fillStyle = pal.K2;
          vCtx.fillRect(x0, ty, bw, 2);
          vCtx.fillStyle = pal.K3;
          vCtx.fillRect(x0, ty - 1, bw, 1);
          vCtx.fillStyle = tone.hi;
          vCtx.fillRect(tx - dir * 3, ty, 3, 1);
          // 短柄 + 窄横格
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(hx - 1, ty - 3, 3, 7);
          vCtx.fillRect(hx - dir * 4, ty - 1, 5, 3);
          vCtx.fillStyle = pal.GOLD.mid;
          vCtx.fillRect(hx, ty - 2, 1, 5);
          vCtx.fillStyle = pal.K1;
          vCtx.fillRect(hx - dir * 3, ty, 3, 1);
          if (tp > 0.18 && tp < 0.7)
            drawPixelSpark(vCtx, tx + dir, ty, tp < 0.4 ? 3 : 2, pal.K3, pal.K0);
        }
        return;
      }
      if (rVar === "rapier_estoc") {
        // 三棱破甲刺：单次贯通重刺 + 棱脊加粗剑身 + 破风双环 + 宽翼十字护手
        const hx = tipX - dir * Math.round(28 * sc);
        const x0 = Math.min(hx, tipX);
        const bw = Math.abs(tipX - hx);
        if (prog >= 0.14 && prog < 0.74) {
          const rp = clamp((prog - 0.14) / 0.6, 0, 1);
          const rx = tipX - dir * Math.round(6 + rp * 6);
          const ry = Math.max(3, Math.round((3 + rp * 7) * sc));
          for (let a = 0; a < 12; a++) {
            const ang = (a / 12) * Math.PI * 2;
            vCtx.fillStyle = Math.cos(ang) * dir > 0 ? tone.hi : pal.K2;
            vCtx.fillRect(
              Math.round(rx + Math.cos(ang) * 2),
              Math.round(tipY + Math.sin(ang) * ry),
              1,
              1,
            );
          }
        }
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(x0 - 1, tipY - 2, bw + 3, 5);
        vCtx.fillStyle = pal.K1;
        vCtx.fillRect(x0, tipY + 1, bw, 1);
        vCtx.fillStyle = pal.K2;
        vCtx.fillRect(x0, tipY, bw, 1);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(x0, tipY - 1, bw, 1);
        vCtx.fillStyle = tone.hi;
        vCtx.fillRect(tipX - dir * 4, tipY, 5, 1);
        // 菱形宽翼护手 + 重配重球
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(hx - 2, tipY - 5, 5, 11);
        vCtx.fillStyle = pal.GOLD.mid;
        vCtx.fillRect(hx - 1, tipY - 4, 3, 9);
        vCtx.fillStyle = pal.GOLD.hi;
        vCtx.fillRect(hx, tipY - 4, 1, 9);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(hx - dir * 5, tipY - 2, 5, 5);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(hx - dir * 4, tipY - 1, 3, 3);
        if (prog > 0.18 && prog < 0.72)
          drawPixelSpark(vCtx, tipX + dir * 2, tipY, 4, pal.K3, pal.K0);
        return;
      }
      // 基准型 rapier_cup：碗手细剑（Z 字三段极速点刺残影 + 镂空碗形护手）
      const thrusts = [
        { dy: -5, d: 0.0, len: 20 },
        { dy: 4, d: 0.14, len: 22 },
        { dy: -1, d: 0.28, len: 25 },
      ];
      for (const th of thrusts) {
        const tp = clamp((prog - th.d) / 0.56, 0, 1);
        if (tp <= 0 || tp >= 1) continue;
        const ext = tp < 0.45 ? easeOutExpo(tp / 0.45) : 1 - easeInQuad((tp - 0.45) / 0.55);
        const tx = Math.round(lerp(startX + dir * 6, reachX, ext));
        const ty = reachY + th.dy;
        const hx = tx - dir * Math.round(th.len * sc);
        drawCenteredPxLine(vCtx, hx, ty, tx, ty, pal.K0, 3);
        drawCenteredPxLine(vCtx, hx, ty, tx, ty, pal.K3, 1);
        vCtx.fillStyle = tone.hi;
        vCtx.fillRect(tx - dir * 3, ty, 4, 1);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(hx - 2, ty - 3, 4, 7);
        vCtx.fillStyle = pal.GOLD.hi;
        vCtx.fillRect(hx - 1, ty - 2, 2, 5);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(hx - dir, ty - 1, 1, 3);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(hx - dir * 3, ty, 2, 1);
        if (tp > 0.2 && tp < 0.72)
          drawPixelSpark(vCtx, tx + dir, ty, tp < 0.42 ? 3 : 2, pal.K3, pal.K0);
      }
      return;
    }

    // 长矛系 3 变体：spear_willow（柳叶红缨枪） / spear_lance（骑士骑枪） / spear_halberd（方天长戟）
    const sVar = variantId || "spear_willow";
    const spearLen = Math.max(26, Math.round((sVar === "spear_lance" ? 38 : 36) * sc));
    const buttX = tipX - dir * spearLen;

    // 1) 空心椭圆破风气圈
    if (prog >= 0.14 && prog < 0.78) {
      const rp = clamp((prog - 0.14) / 0.64, 0, 1);
      const ringList =
        sVar === "spear_lance"
          ? [
              { off: 6, rMax: 11, col: pal.K3 },
              { off: 15, rMax: 8, col: tone.hi },
              { off: 24, rMax: 5, col: pal.GOLD.hi },
            ]
          : [
              { off: 7, rMax: 9, col: pal.K3 },
              { off: 16, rMax: 6, col: tone.hi },
            ];
      for (const ring of ringList) {
        const rx = tipX - dir * Math.round(ring.off + rp * 5);
        const ry = Math.max(3, Math.round((3 + rp * ring.rMax) * sc));
        for (let a = 0; a < 14; a++) {
          const ang = (a / 14) * Math.PI * 2;
          const px = Math.round(rx + Math.cos(ang) * 2);
          const py = Math.round(tipY + Math.sin(ang) * ry);
          if (rp > 0.6 && (a & 1) === 1) continue;
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(px, py + 1, 1, 1);
          vCtx.fillStyle = Math.cos(ang) * dir > 0 ? ring.col : pal.K2;
          vCtx.fillRect(px, py, 1, 1);
        }
      }
    }

    if (sVar === "spear_lance") {
      // 骑士骑枪：锥形螺旋粗重枪体 + 大号漏斗护手盘 + 骑枪小旗
      const guardX = buttX + dir * 8;
      const coneLen = Math.max(16, Math.abs(tipX - guardX));
      // 后段握柄
      drawCenteredPxLine(vCtx, buttX, tipY, guardX, tipY, pal.K0, 4);
      drawCenteredPxLine(vCtx, buttX, tipY, guardX, tipY, pal.GOLD.dark, 2);
      // 锥形螺旋重钢骑枪身
      for (let i = 0; i <= coneLen; i++) {
        const t = i / coneLen;
        const hh = Math.max(0, Math.round((1 - t) * 4));
        const px = guardX + dir * i;
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(px, tipY - hh - 1, 1, hh * 2 + 3);
        vCtx.fillStyle = (i >> 1) % 3 === 0 ? tone.mid : pal.K2;
        vCtx.fillRect(px, tipY - hh, 1, hh * 2 + 1);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(px, tipY - hh, 1, Math.max(1, hh));
      }
      // 大号骑士漏斗护盘
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(guardX - 2, tipY - 6, 5, 13);
      vCtx.fillStyle = pal.GOLD.mid;
      vCtx.fillRect(guardX - 1, tipY - 5, 3, 11);
      vCtx.fillStyle = pal.GOLD.hi;
      vCtx.fillRect(guardX + (dir > 0 ? 1 : -1), tipY - 5, 1, 11);
      if (prog >= 0.18 && prog < 0.72) {
        drawPixelSpark(vCtx, tipX + dir * 2, tipY, Math.max(3, Math.round(5 * sc)), pal.K3, pal.K0);
      }
      return;
    }

    const neckX = tipX - dir * 10;
    // 2) 修长杆身（单层黑墨描边 + 上缘亮木高光 + 金属箍节）
    drawCenteredPxLine(vCtx, buttX, tipY, neckX, tipY, pal.K0, 3);
    vCtx.fillStyle = pal.GOLD.dark;
    vCtx.fillRect(Math.min(buttX, neckX), tipY, Math.abs(neckX - buttX), 1);
    vCtx.fillStyle = pal.K3;
    vCtx.fillRect(Math.min(buttX, neckX), tipY - 1, Math.abs(neckX - buttX), 1);
    vCtx.fillStyle = pal.GOLD.hi;
    vCtx.fillRect(neckX - dir, tipY - 1, 2, 3);

    if (sVar === "spear_halberd") {
      // 方天长戟：细长中刺尖 + 上下双月牙侧戟刃（极高辨识度）
      const cX = neckX + dir * 2;
      // 上下双月牙侧刃
      for (const sy of [-1, 1]) {
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(cX - dir * 3, tipY + sy * 2 - (sy < 0 ? 5 : 0), 7, 6);
        vCtx.fillStyle = pal.K2;
        vCtx.fillRect(cX - dir * 2, tipY + sy * 2 - (sy < 0 ? 3 : 0), 4, 4);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(cX + dir, tipY + sy * 3 - (sy < 0 ? 3 : 0), 2, 4);
        vCtx.fillStyle = tone.hi;
        vCtx.fillRect(cX + dir * 2, tipY + sy * 5, 1, 2);
      }
      // 中央修长枪尖
      const hProf = [1, 1, 2, 2, 1, 1, 1, 1, 0, 0];
      for (let i = 0; i < hProf.length; i++) {
        const px = neckX + dir * (i + 1);
        const hh = hProf[i] ?? 0;
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(px, tipY - hh - 1, 1, hh * 2 + 3);
        vCtx.fillStyle = pal.K2;
        vCtx.fillRect(px, tipY, 1, hh + 1);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(px, tipY - hh, 1, hh + 1);
      }
      if (prog >= 0.18 && prog < 0.72) {
        drawPixelSpark(vCtx, tipX + dir * 2, tipY, Math.max(2, Math.round(4 * sc)), pal.K3, pal.K0);
      }
      return;
    }

    // 基准型 spear_willow：柳叶红缨枪（飘动双段红/金枪缨 + 柳叶钢枪头）
    const sway = Math.round(Math.sin(prog * 18) * 1.2);
    const tx0 = neckX - dir * 2;
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(tx0 - dir * 4, tipY + 1, 6, 3);
    vCtx.fillStyle = tone.mid;
    vCtx.fillRect(tx0 - dir * 3, tipY + 1, 4, 2);
    vCtx.fillStyle = tone.hi;
    vCtx.fillRect(tx0 - dir * 5, tipY + 2 + sway, 3, 1);
    const profile = [1, 2, 2, 3, 2, 2, 1, 1, 1, 0];
    for (let i = 0; i < profile.length; i++) {
      const px = neckX + dir * (i + 1);
      const hh = profile[i] ?? 0;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(px, tipY - hh - 1, 1, hh * 2 + 3);
    }
    for (let i = 0; i < profile.length; i++) {
      const px = neckX + dir * (i + 1);
      const hh = profile[i] ?? 0;
      vCtx.fillStyle = pal.K2;
      vCtx.fillRect(px, tipY, 1, hh + 1);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(px, tipY - hh, 1, hh + 1);
      if (i >= 7) {
        vCtx.fillStyle = tone.hi;
        vCtx.fillRect(px, tipY, 1, 1);
      }
    }
    if (prog >= 0.18 && prog < 0.72) {
      drawPixelSpark(
        vCtx,
        tipX + dir * 2,
        tipY,
        Math.max(2, Math.round((prog < 0.4 ? 4 : 2) * sc)),
        pal.K3,
        pal.K0,
      );
    }
  }

  // 5) 实体像素近身重压（支持 3 变体：重钢拳套 / 利爪拳刃 / 缠布武僧拳）

  function drawKineticBurst(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    prog: number,
    sc: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId = "",
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const fVar = variantId || "fist_gauntlet";
    const icx = Math.round(cx);
    const icy = Math.round(cy);
    const punchP =
      prog < 0.42
        ? easeOutExpo(prog / 0.42)
        : prog < 0.65
          ? 1
          : 1 - easeInQuad((prog - 0.65) / 0.35);
    const fx = Math.round(icx - dir * Math.round((1 - punchP) * 16 + 4));
    const fy = icy;

    // 1) 压缩空气圆弧波纹（武僧拳升级为双层外扩气掌波纹）
    if (prog >= 0.14) {
      const wp = clamp((prog - 0.14) / 0.86, 0, 1);
      const fade = 1 - wp;
      const layers =
        fVar === "fist_monk"
          ? [
              { d: 0, rx: 5, ry: 13, col: pal.K3 },
              { d: 5, rx: 4, ry: 10, col: pal.GOLD.hi },
              { d: 10, rx: 3, ry: 7, col: tone.hi },
            ]
          : [
              { d: 0, rx: 4, ry: 11, col: pal.K3 },
              { d: 5, rx: 3, ry: 8, col: tone.hi },
            ];
      for (const layer of layers) {
        const rx = Math.max(2, Math.round((layer.rx + wp * 6) * sc));
        const ry = Math.max(4, Math.round((layer.ry + wp * 9) * sc));
        const ox = icx + dir * Math.round(layer.d + wp * 5);
        for (let a = -6; a <= 6; a++) {
          const ang = (dir > 0 ? 0 : Math.PI) + a * 0.22;
          const px = Math.round(ox + Math.cos(ang) * rx);
          const py = Math.round(icy + Math.sin(ang) * ry);
          if (fade < 0.55 && (a & 1) === 0) continue;
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(px - 1, py - 1, 3, 3);
          vCtx.fillStyle = fade > 0.45 ? layer.col : pal.K2;
          vCtx.fillRect(px, py, 1, 1);
        }
      }
    }
    // 2) 实体拳/爪/掌本体
    if (prog < 0.82) {
      if (fVar === "fist_monk") {
        // 缠布武僧拳：修长竖掌推击 + 交叉白绷带缠腕 + 掌心金气核
        const fw = 7;
        const fh = 9;
        const x0 = fx - (fw >> 1);
        const y0 = fy - (fh >> 1);
        const cuffX = dir > 0 ? x0 - 5 : x0 + fw;
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(cuffX - 1, y0 + 1, 7, fh - 2);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(cuffX, y0 + 2, 5, fh - 4);
        vCtx.fillStyle = pal.K2;
        vCtx.fillRect(cuffX + 1, y0 + 2, 1, fh - 4);
        vCtx.fillRect(cuffX + 3, y0 + 2, 1, fh - 4);
        // 竖掌外框 + 掌心炽金气劲
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(x0 - 1, y0, fw + 2, fh);
        vCtx.fillRect(x0, y0 - 1, fw, fh + 2);
        vCtx.fillStyle = pal.GOLD.hi;
        vCtx.fillRect(x0, y0, fw, fh);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(dir > 0 ? x0 + fw - 2 : x0, y0 + 1, 2, fh - 2);
        vCtx.fillStyle = tone.mid;
        vCtx.fillRect(x0 + 2, y0 + 3, 3, 3);
      } else {
        const fw = 9;
        const fh = 7;
        const x0 = fx - (fw >> 1);
        const y0 = fy - (fh >> 1);
        const cuffX = dir > 0 ? x0 - 4 : x0 + fw;
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(cuffX - 1, y0, 6, fh);
        vCtx.fillStyle = tone.dark;
        vCtx.fillRect(cuffX, y0 + 1, 4, fh - 2);
        vCtx.fillStyle = tone.hi;
        vCtx.fillRect(cuffX + (dir > 0 ? 2 : 1), y0 + 1, 1, fh - 2);
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(x0 - 1, y0, fw + 2, fh);
        vCtx.fillRect(x0, y0 - 1, fw, fh + 2);
        vCtx.fillStyle = fVar === "fist_claw" ? pal.K1 : pal.K2;
        vCtx.fillRect(x0, y0, fw, fh);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(x0 + 1, y0, fw - 2, 2);
        const knX = dir > 0 ? x0 + fw - 2 : x0 + 1;
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(knX, y0 + 2, 1, 1);
        vCtx.fillRect(knX, y0 + 4, 1, 1);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(dir > 0 ? x0 + fw - 1 : x0, y0 + 1, 1, fh - 2);
        if (fVar === "fist_claw") {
          // 利爪拳刃：前伸三道寒光钢爪尖（上/中/下错长收尖）
          const baseEdge = dir > 0 ? x0 + fw : x0 - 1;
          const claws: readonly (readonly [number, number])[] = [
            [-2, 6],
            [0, 8],
            [2, 6],
          ];
          for (const [cyOff, cLen] of claws) {
            const tx = baseEdge + dir * cLen;
            drawCenteredPxLine(vCtx, baseEdge, fy + cyOff, tx, fy + cyOff, pal.K0, 3);
            drawCenteredPxLine(vCtx, baseEdge, fy + cyOff, tx, fy + cyOff, pal.K3, 1);
            vCtx.fillStyle = tone.hi;
            vCtx.fillRect(tx - dir, fy + cyOff, 2, 1);
          }
        }
      }
    }
    // 3) 击中瞬间白炽气爆核心
    if (prog < 0.48) {
      drawPixelSpark(vCtx, icx + dir * 2, icy, Math.max(3, Math.round(5 * sc)), pal.K3, pal.K0);
    }
  }

  // 6) 实体枪械与写实枪火（支持 6 变体：左轮/长管步枪/锯短霰弹枪 | 冲锋枪点射/重机枪压制/霰弹扇面）

  function drawCrescentSmear(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    dir: number,
    prog: number,
    pal: Hd2dPalette,
    tone: VfxToneLike,
    isCrit = false,
  ): void {
    const icx = Math.round(cx);
    const icy = Math.round(cy);
    const irx = Math.max(7, Math.round(rx));
    const iry = Math.max(8, Math.round(ry));
    const minX = dir > 0 ? Math.max(-irx - 4, -Math.round(irx * 0.38)) : -irx - 4;
    const maxX = dir < 0 ? Math.min(irx + 4, Math.round(irx * 0.38)) : irx + 4;
    const dissolve = prog > 0.56 ? (prog - 0.56) / 0.44 : 0;
    const outerShift = dir * (isCrit ? 3.8 : 2.7);
    const innerShift = dir * (isCrit ? -4.5 : -3.3);
    const invRx = 1 / irx;
    const invRy = 1 / iry;
    const invInRx = 1 / (irx * 0.76);
    const invInRy = 1 / (iry * 0.86);
    const coreCol = tone.core || pal.K3;
    const outCol = tone.outline || pal.OUTLINE?.ink || pal.K0;
    for (let dy = -iry - 2; dy <= iry + 2; dy++) {
      const ny = dy * invRy;
      if (Math.abs(ny) > 1.05) continue;
      const ny2 = ny * ny;
      const nyIn2 = dy * invInRy * (dy * invInRy);
      const py = icy + dy;
      const bRow = BAYER_4X4[((py % 4) + 4) % 4];
      if (!bRow) continue;
      for (let dx = minX; dx <= maxX; dx++) {
        const nxOut = (dx - outerShift) * invRx;
        const dOut = nxOut * nxOut + ny2;
        if (dOut <= 1.0) {
          const nxIn = (dx - innerShift) * invInRx;
          const dIn = nxIn * nxIn + nyIn2;
          if (dIn >= 0.82) {
            const bv = (bRow[(((icx + dx) % 4) + 4) % 4] ?? 0) * 0.0625;
            if (dissolve > 0 && bv < dissolve * 1.25) continue;
            // 4 阶 CQ Smear：领锋白核(core) -> 高光带(hi) -> 固有色带(mid) -> 冷暗拖尾(dark/outline)
            if (dOut > 0.84) vCtx.fillStyle = isCrit ? coreCol : bv > 0.25 ? tone.hi : tone.mid;
            else if (dIn < 0.96) vCtx.fillStyle = bv > 0.42 ? tone.dark : outCol;
            else if (dOut > 0.62) vCtx.fillStyle = coreCol;
            else if (dOut > 0.42) vCtx.fillStyle = tone.hi;
            else vCtx.fillStyle = tone.mid;
            vCtx.fillRect(icx + dx, py, 1, 1);
          }
        }
      }
    }
  }

  function drawMeleeWeaponSweep(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    prog: number,
    sc: number,
    weaponKey: string,
    pal: Hd2dPalette,
    tone: ToneRamp,
    isHeavy = false,
    variantId = "",
  ): void {
    if (prog <= 0.01 || prog >= 0.78) return;
    const p = easeOutExpo(clamp(prog / 0.54, 0, 1));
    const isAxe = weaponKey === "blade_axe";
    const isSaber = weaponKey === "blade_saber";
    const isGreat = variantId === "sword_greatsword";
    const isScythe = variantId === "axe_scythe";
    const isKatana = variantId === "saber_katana";
    const isTangdao = variantId === "saber_tangdao";

    const pivotX = Math.round(cx - dir * Math.round((isAxe || isGreat ? 17 : 13) * sc));
    const pivotY = Math.round(cy + Math.round((isAxe ? 2 : 1) * sc));
    const baseRad = isScythe
      ? 27
      : isAxe
        ? 25
        : isGreat
          ? 28
          : isKatana || isTangdao
            ? 24
            : isSaber
              ? 21
              : 23;
    const rad = Math.round(baseRad * sc);
    const aStart = dir > 0 ? -Math.PI * 0.8 : -Math.PI * 0.2;
    const aEnd = dir > 0 ? Math.PI * 0.26 : Math.PI * 0.74;
    const ang = lerp(aStart, aEnd, p);
    const ux = Math.cos(ang);
    const uy = Math.sin(ang);
    const nx = -uy * dir;
    const ny = ux * dir;

    const hiltX = Math.round(pivotX + ux * Math.round(3 * sc));
    const hiltY = Math.round(pivotY + uy * Math.round(3 * sc));
    const tipX = Math.round(pivotX + ux * rad);
    const tipY = Math.round(pivotY + uy * rad);

    if (isAxe) {
      const aVar = variantId || "axe_crescent";
      // 修长暗木/铁木长柄
      drawCenteredPxLine(vCtx, hiltX, hiltY, tipX, tipY, pal.K0, 3);
      drawCenteredPxLine(
        vCtx,
        hiltX,
        hiltY,
        tipX,
        tipY,
        aVar === "axe_scythe" ? pal.K2 : pal.GOLD.dark,
        1,
      );
      const hX = Math.round(pivotX + ux * (rad - 4));
      const hY = Math.round(pivotY + uy * (rad - 4));

      if (aVar === "axe_scythe") {
        // 长柄战镰：90°大跨度弯月钩镰刃（从柄顶沿法向弯钩延伸 13px）
        const sMidX = Math.round(hX + nx * 7 - ux * 1);
        const sMidY = Math.round(hY + ny * 7 - uy * 1);
        const sTipX = Math.round(hX + nx * 12 - ux * 6);
        const sTipY = Math.round(hY + ny * 12 - uy * 6);
        drawCenteredPxLine(vCtx, hX, hY, sMidX, sMidY, pal.K0, 5);
        drawCenteredPxLine(vCtx, sMidX, sMidY, sTipX, sTipY, pal.K0, 3);
        drawCenteredPxLine(vCtx, hX, hY, sMidX, sMidY, pal.K2, 3);
        drawCenteredPxLine(vCtx, sMidX, sMidY, sTipX, sTipY, pal.K2, 1);
        drawCenteredPxLine(
          vCtx,
          Math.round(hX - ux),
          Math.round(hY - uy),
          Math.round(sMidX - ux),
          Math.round(sMidY - uy),
          pal.K3,
          1,
        );
        drawCenteredPxLine(
          vCtx,
          Math.round(sMidX - ux),
          Math.round(sMidY - uy),
          sTipX,
          sTipY,
          tone.hi,
          1,
        );
        // 柄顶短尾刺
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(tipX - 1, tipY - 1, 3, 3);
        vCtx.fillStyle = pal.GOLD.hi;
        vCtx.fillRect(tipX, tipY, 1, 1);
        return;
      }

      if (aVar === "axe_double") {
        // 双刃巨斧：前后对称宽阔双翼弧刃（两面皆开 K3 寒光锋口）
        for (const sideSign of [-1, 1]) {
          for (let s = -4; s <= 4; s++) {
            const reach = (Math.abs(s) >= 3 ? 7 : 5) + (isHeavy ? 1 : 0);
            const root = Math.abs(s) >= 3 ? 2 : 0;
            const ax = Math.round(hX + ux * (s * 0.72) + nx * root * sideSign);
            const ay = Math.round(hY + uy * (s * 0.72) + ny * root * sideSign);
            const bx = Math.round(hX + ux * (s * 0.96) + nx * reach * sideSign);
            const by = Math.round(hY + uy * (s * 0.96) + ny * reach * sideSign);
            drawCenteredPxLine(vCtx, ax, ay, bx, by, pal.K0, 3);
          }
          for (let s = -4; s <= 4; s++) {
            const reach = (Math.abs(s) >= 3 ? 6 : 4) + (isHeavy ? 1 : 0);
            const root = Math.abs(s) >= 3 ? 2 : 0;
            const ax = Math.round(hX + ux * (s * 0.72) + nx * root * sideSign);
            const ay = Math.round(hY + uy * (s * 0.72) + ny * root * sideSign);
            const bx = Math.round(hX + ux * (s * 0.96) + nx * reach * sideSign);
            const by = Math.round(hY + uy * (s * 0.96) + ny * reach * sideSign);
            drawCenteredPxLine(vCtx, ax, ay, bx, by, pal.K2, 1);
            vCtx.fillStyle = Math.abs(s) <= 2 ? pal.K3 : tone.hi;
            vCtx.fillRect(bx, by, 1, 1);
          }
        }
        vCtx.fillStyle = pal.GOLD.hi;
        vCtx.fillRect(hX, hY, 2, 2);
        return;
      }

      // 基准型 axe_crescent：新月战斧（单侧新月宽刃 + 斧背尖刺）
      drawCenteredPxLine(vCtx, hX, hY, Math.round(hX - nx * 4), Math.round(hY - ny * 4), pal.K0, 3);
      drawCenteredPxLine(vCtx, hX, hY, Math.round(hX - nx * 4), Math.round(hY - ny * 4), pal.K3, 1);
      for (let s = -4; s <= 4; s++) {
        const reach = (Math.abs(s) >= 3 ? 8 : 6) + (isHeavy ? 1 : 0);
        const root = Math.abs(s) >= 3 ? 2 : 0;
        const ax = Math.round(hX + ux * (s * 0.7) + nx * root);
        const ay = Math.round(hY + uy * (s * 0.7) + ny * root);
        const bx = Math.round(hX + ux * (s * 0.95) + nx * reach);
        const by = Math.round(hY + uy * (s * 0.95) + ny * reach);
        drawCenteredPxLine(vCtx, ax, ay, bx, by, pal.K0, 3);
      }
      for (let s = -4; s <= 4; s++) {
        const reach = (Math.abs(s) >= 3 ? 7 : 5) + (isHeavy ? 1 : 0);
        const root = Math.abs(s) >= 3 ? 2 : 0;
        const ax = Math.round(hX + ux * (s * 0.7) + nx * root);
        const ay = Math.round(hY + uy * (s * 0.7) + ny * root);
        const bx = Math.round(hX + ux * (s * 0.95) + nx * reach);
        const by = Math.round(hY + uy * (s * 0.95) + ny * reach);
        drawCenteredPxLine(vCtx, ax, ay, bx, by, pal.K2, 1);
        vCtx.fillStyle = Math.abs(s) <= 2 ? pal.K3 : tone.hi;
        vCtx.fillRect(bx, by, 1, 1);
        vCtx.fillRect(Math.round(bx + nx * 0.6), Math.round(by + ny * 0.6), 1, 1);
      }
      return;
    }

    if (isSaber) {
      const sbVar = variantId || "saber_scimitar";
      if (sbVar === "saber_tangdao") {
        // 唐刀·直刀：笔直修长窄刃 + 切刃斜尖 + 鎏金方正吞口护格 + 长直双持柄
        const handleBackX = Math.round(hiltX - ux * 5);
        const handleBackY = Math.round(hiltY - uy * 5);
        drawCenteredPxLine(vCtx, handleBackX, handleBackY, hiltX, hiltY, pal.K0, 3);
        drawCenteredPxLine(vCtx, handleBackX, handleBackY, hiltX, hiltY, pal.RED.dark, 1);
        // 笔直刀背 + 1px 纯白单侧锋刃
        drawCenteredPxLine(vCtx, hiltX, hiltY, tipX, tipY, pal.K0, 4);
        drawCenteredPxLine(vCtx, hiltX, hiltY, tipX, tipY, pal.K2, 2);
        drawCenteredPxLine(
          vCtx,
          Math.round(hiltX + nx * 0.9),
          Math.round(hiltY + ny * 0.9),
          tipX,
          tipY,
          pal.K3,
          1,
        );
        // 鎏金方正吞口 + 窄方格
        const gx0 = Math.round(hiltX - nx * 2);
        const gy0 = Math.round(hiltY - ny * 2);
        const gx1 = Math.round(hiltX + nx * 2);
        const gy1 = Math.round(hiltY + ny * 2);
        drawCenteredPxLine(vCtx, gx0, gy0, gx1, gy1, pal.K0, 3);
        drawCenteredPxLine(vCtx, gx0, gy0, gx1, gy1, pal.GOLD.hi, 1);
        const collarX = Math.round(hiltX + ux * 2);
        const collarY = Math.round(hiltY + uy * 2);
        vCtx.fillStyle = pal.GOLD.mid;
        vCtx.fillRect(collarX - 1, collarY - 1, 2, 2);
        return;
      }
      if (sbVar === "saber_katana") {
        // 武士刀·太刀：修长微弧单刃 + 极细寒光刃口 + 精巧圆形金镡 + 菱纹长柄
        const handleBackX = Math.round(hiltX - ux * 6);
        const handleBackY = Math.round(hiltY - uy * 6);
        drawCenteredPxLine(vCtx, handleBackX, handleBackY, hiltX, hiltY, pal.K0, 3);
        drawCenteredPxLine(vCtx, handleBackX, handleBackY, hiltX, hiltY, pal.K1, 1);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(
          Math.round((handleBackX + hiltX) * 0.5),
          Math.round((handleBackY + hiltY) * 0.5),
          1,
          1,
        );
        const midX = Math.round((hiltX + tipX) * 0.5 + nx * 1.5);
        const midY = Math.round((hiltY + tipY) * 0.5 + ny * 1.5);
        drawCenteredPxLine(vCtx, hiltX, hiltY, midX, midY, pal.K0, 3);
        drawCenteredPxLine(vCtx, midX, midY, tipX, tipY, pal.K0, 3);
        drawCenteredPxLine(vCtx, hiltX, hiltY, midX, midY, pal.K2, 1);
        drawCenteredPxLine(
          vCtx,
          Math.round(hiltX + nx * 0.8),
          Math.round(hiltY + ny * 0.8),
          Math.round(midX + nx * 0.8),
          Math.round(midY + ny * 0.8),
          pal.K3,
          1,
        );
        drawCenteredPxLine(vCtx, midX, midY, tipX, tipY, pal.K3, 1);
        // 精致圆金镡（3×3）
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(hiltX - 2, hiltY - 2, 5, 5);
        vCtx.fillStyle = pal.GOLD.hi;
        vCtx.fillRect(hiltX - 1, hiltY - 1, 3, 3);
        vCtx.fillStyle = pal.GOLD.dark;
        vCtx.fillRect(hiltX, hiltY, 1, 1);
        return;
      }
      // 基准型 saber_scimitar：弯刀·雁翎（大弧度反曲宽前刃 + 新月护手）
      const midX = Math.round((hiltX + tipX) * 0.5 + nx * 3.4);
      const midY = Math.round((hiltY + tipY) * 0.5 + ny * 3.4);
      drawCenteredPxLine(vCtx, hiltX, hiltY, midX, midY, pal.K0, 4);
      drawCenteredPxLine(vCtx, midX, midY, tipX, tipY, pal.K0, 4);
      drawCenteredPxLine(vCtx, hiltX, hiltY, midX, midY, pal.K2, 2);
      drawCenteredPxLine(vCtx, midX, midY, tipX, tipY, pal.K2, 2);
      drawCenteredPxLine(
        vCtx,
        Math.round(hiltX + nx),
        Math.round(hiltY + ny),
        Math.round(midX + nx),
        Math.round(midY + ny),
        pal.K3,
        1,
      );
      drawCenteredPxLine(vCtx, Math.round(midX + nx), Math.round(midY + ny), tipX, tipY, pal.K3, 1);
      const gx0 = Math.round(hiltX - nx * 3.0);
      const gy0 = Math.round(hiltY - ny * 3.0);
      const gx1 = Math.round(hiltX + nx * 3.0);
      const gy1 = Math.round(hiltY + ny * 3.0);
      drawCenteredPxLine(vCtx, gx0, gy0, gx1, gy1, pal.K0, 3);
      drawCenteredPxLine(vCtx, gx0, gy0, gx1, gy1, pal.GOLD.hi, 1);
      return;
    }

    // 剑系 3 变体：sword_knight（骑士长剑） / sword_greatsword（双手巨剑） / sword_broadsword（宽刃阔剑）
    const swVar = variantId || "sword_knight";
    const bladeInk =
      swVar === "sword_greatsword" ? 6 : swVar === "sword_broadsword" ? 5 : isHeavy ? 5 : 4;
    const bladeMid =
      swVar === "sword_greatsword" ? 4 : swVar === "sword_broadsword" ? 3 : isHeavy ? 3 : 2;
    const taperFrac =
      swVar === "sword_broadsword" ? 0.8 : swVar === "sword_greatsword" ? 0.76 : 0.68;
    const midX = Math.round(lerp(hiltX, tipX, taperFrac));
    const midY = Math.round(lerp(hiltY, tipY, taperFrac));

    drawCenteredPxLine(vCtx, hiltX, hiltY, midX, midY, pal.K0, bladeInk);
    drawCenteredPxLine(vCtx, midX, midY, tipX, tipY, pal.K0, 3);
    drawCenteredPxLine(vCtx, hiltX, hiltY, midX, midY, pal.K2, bladeMid);
    // 双手巨剑带中央血槽暗线 + 亮刃双边
    if (swVar === "sword_greatsword") {
      drawCenteredPxLine(
        vCtx,
        Math.round(hiltX + nx),
        Math.round(hiltY + ny),
        Math.round(midX + nx),
        Math.round(midY + ny),
        pal.K3,
        1,
      );
      drawCenteredPxLine(
        vCtx,
        Math.round(hiltX - nx),
        Math.round(hiltY - ny),
        Math.round(midX - nx),
        Math.round(midY - ny),
        pal.K3,
        1,
      );
      drawCenteredPxLine(vCtx, hiltX, hiltY, midX, midY, pal.K1, 1);
    } else {
      drawCenteredPxLine(vCtx, hiltX, hiltY, tipX, tipY, pal.K3, 1);
    }
    // 护手与长柄配重球
    const guardLen =
      swVar === "sword_greatsword" ? 7 : swVar === "sword_broadsword" ? 5 : isHeavy ? 6 : 4;
    const gx0 = Math.round(hiltX - nx * guardLen);
    const gy0 = Math.round(hiltY - ny * guardLen);
    const gx1 = Math.round(hiltX + nx * guardLen);
    const gy1 = Math.round(hiltY + ny * guardLen);
    drawCenteredPxLine(vCtx, gx0, gy0, gx1, gy1, pal.K0, 3);
    drawCenteredPxLine(
      vCtx,
      gx0,
      gy0,
      gx1,
      gy1,
      swVar === "sword_broadsword" ? pal.K3 : pal.GOLD.hi,
      1,
    );
    const pomDist = swVar === "sword_greatsword" ? 6 : 3;
    const pomX = Math.round(hiltX - ux * pomDist);
    const pomY = Math.round(hiltY - uy * pomDist);
    if (swVar === "sword_greatsword") {
      drawCenteredPxLine(vCtx, pomX, pomY, hiltX, hiltY, pal.K0, 3);
      drawCenteredPxLine(vCtx, pomX, pomY, hiltX, hiltY, pal.GOLD.dark, 1);
    }
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(pomX - 1, pomY - 1, 3, 3);
    vCtx.fillStyle = pal.GOLD.mid;
    vCtx.fillRect(pomX, pomY, 1, 1);
  }

  // 7b) 精铸战锤挥砸（支持 3 变体：八角重钢锤 / 钉头狼牙棒 / 雕纹圣锤）

  function drawHammerWeapon(
    vCtx: CanvasRenderingContext2D,
    targetX: number,
    targetY: number,
    dir: number,
    actP: number,
    sc: number,
    pal: Hd2dPalette,
    mTone: ToneRamp,
    intensityTier = 1,
    isHighDrop = false,
    isLowSweep = false,
    variantId = "",
  ): void {
    const hVar = variantId || "hammer_maul";
    const swingP = clamp(actP / 0.56, 0, 1);
    const easeSw = easeOutExpo(swingP);
    const pivotX = Math.round(targetX - dir * (isHighDrop ? 16 : 22) * sc);
    const pivotY = Math.round(targetY - (isHighDrop ? 26 : isLowSweep ? 8 : 14) * sc);
    const rad = Math.round((isHighDrop ? 28 : 25) * sc);
    const aStart = isLowSweep
      ? dir > 0
        ? Math.PI * 0.32
        : Math.PI * 0.68
      : dir > 0
        ? -Math.PI * (isHighDrop ? 0.96 : 0.86)
        : -Math.PI * (isHighDrop ? 0.04 : 0.14);
    const aEnd = isLowSweep
      ? dir > 0
        ? -Math.PI * 0.22
        : Math.PI * 1.22
      : dir > 0
        ? 0.14
        : Math.PI - 0.14;
    const curAng = lerp(aStart, aEnd, easeSw);
    const headX = Math.round(pivotX + Math.cos(curAng) * rad);
    const headY = Math.round(pivotY + Math.sin(curAng) * rad);

    // 1) 弧形重击残影
    if (actP < 0.72) {
      const fadeA = actP > 0.44 ? 1 - (actP - 0.44) / 0.28 : 1;
      const trailSteps = 12;
      for (let s = 0; s <= trailSteps; s++) {
        const u = s / trailSteps;
        const ang = lerp(aStart, curAng, u);
        const px = Math.round(pivotX + Math.cos(ang) * rad);
        const py = Math.round(pivotY + Math.sin(ang) * rad);
        const w = Math.max(1, Math.round((1.5 + u * 4.2) * sc * fadeA));
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(px - w - 1, py - w - 1, w * 2 + 2, w * 2 + 2);
        vCtx.fillStyle = u > 0.72 ? pal.K3 : u > 0.38 ? mTone.hi : mTone.mid;
        vCtx.fillRect(px - w, py - w, w * 2, w * 2);
      }
    }
    // 2) 规整像素网格三态战锤/狼牙棒/圣锤本体
    if (actP < 0.8) {
      const ux = Math.cos(curAng);
      const uy = Math.sin(curAng);
      const isVerticalHead = Math.abs(ux) >= Math.abs(uy) * 0.85;
      drawWith1pxRim(vCtx, hVar === "hammer_holy" ? pal.GOLD.hi : mTone.hi, (wCtx) => {
        drawCenteredPxLine(wCtx, pivotX, pivotY, headX, headY, pal.K0, 3);
        drawCenteredPxLine(
          wCtx,
          pivotX,
          pivotY,
          headX,
          headY,
          hVar === "hammer_holy" ? pal.GOLD.mid : pal.GOLD.dark,
          1,
        );
        wCtx.fillStyle = pal.K0;
        wCtx.fillRect(pivotX - 2, pivotY - 2, 5, 5);
        wCtx.fillStyle = pal.GOLD.hi;
        wCtx.fillRect(pivotX - 1, pivotY - 1, 3, 3);

        if (hVar === "hammer_mace") {
          // 钉头狼牙棒：八角铁球 + 8 方向尖锐钢刺
          const r = Math.max(4, Math.round(4.8 * sc));
          wCtx.fillStyle = pal.K0;
          wCtx.fillRect(headX - r - 1, headY - r + 1, r * 2 + 3, r * 2 - 1);
          wCtx.fillRect(headX - r + 1, headY - r - 1, r * 2 - 1, r * 2 + 3);
          wCtx.fillStyle = pal.K1;
          wCtx.fillRect(headX - r, headY - r + 1, r * 2 + 1, r * 2 - 1);
          wCtx.fillStyle = pal.K2;
          wCtx.fillRect(headX - r + 1, headY - r, r * 2 - 1, r);
          wCtx.fillStyle = pal.K3;
          wCtx.fillRect(headX - 1, headY - r + 1, 3, 2);
          const spDist = r + 2;
          const spikes: readonly (readonly [number, number])[] = [
            [0, -spDist],
            [0, spDist],
            [-spDist, 0],
            [spDist, 0],
            [-r, -r],
            [r, -r],
            [-r, r],
            [r, r],
          ];
          for (const [sx, sy] of spikes) {
            wCtx.fillStyle = pal.K0;
            wCtx.fillRect(headX + sx - 1, headY + sy - 1, 3, 3);
            wCtx.fillStyle = sx === 0 || sy === 0 ? pal.K3 : mTone.hi;
            wCtx.fillRect(headX + sx, headY + sy, 1, 1);
          }
        } else if (hVar === "hammer_holy") {
          // 雕纹圣锤：鎏金宽翼圣徽锤头 + 圣光十字刻面
          const hw = isVerticalHead ? Math.round(5.2 * sc) : Math.round(7.2 * sc);
          const hh = isVerticalHead ? Math.round(7.2 * sc) : Math.round(5.2 * sc);
          wCtx.fillStyle = pal.K0;
          wCtx.fillRect(headX - hw - 1, headY - hh, hw * 2 + 3, hh * 2 + 1);
          wCtx.fillRect(headX - hw, headY - hh - 1, hw * 2 + 1, hh * 2 + 3);
          wCtx.fillStyle = pal.GOLD.dark;
          wCtx.fillRect(headX - hw, headY - hh, hw * 2 + 1, hh * 2 + 1);
          wCtx.fillStyle = pal.GOLD.mid;
          wCtx.fillRect(headX - hw + 1, headY - hh + 1, hw * 2 - 1, hh * 2 - 1);
          wCtx.fillStyle = pal.GOLD.hi;
          wCtx.fillRect(headX - hw + 1, headY - hh, hw * 2 - 1, 2);
          // 中央亮白圣十字浮雕
          wCtx.fillStyle = pal.K3;
          wCtx.fillRect(headX - 1, headY - Math.min(4, hh - 1), 3, Math.min(9, hh * 2 - 1));
          wCtx.fillRect(headX - Math.min(4, hw - 1), headY - 1, Math.min(9, hw * 2 - 1), 3);
        } else {
          // 基准型 hammer_maul：八角重钢锤
          const hw = isVerticalHead ? Math.round(4.5 * sc) : Math.round(6.5 * sc);
          const hh = isVerticalHead ? Math.round(6.5 * sc) : Math.round(4.5 * sc);
          wCtx.fillStyle = pal.K0;
          wCtx.fillRect(headX - hw - 1, headY - hh, hw * 2 + 3, hh * 2 + 1);
          wCtx.fillRect(headX - hw, headY - hh - 1, hw * 2 + 1, hh * 2 + 3);
          wCtx.fillStyle = pal.K1;
          wCtx.fillRect(headX - hw, headY - hh, hw * 2 + 1, hh * 2 + 1);
          wCtx.fillStyle = pal.K2;
          wCtx.fillRect(headX - hw + 1, headY - hh + 1, hw * 2 - 1, hh);
          if (isVerticalHead) {
            wCtx.fillStyle = pal.K3;
            wCtx.fillRect(headX - hw + 1, headY - hh, hw * 2 - 1, 1);
            wCtx.fillRect(headX - hw + 1, headY + hh, hw * 2 - 1, 1);
            wCtx.fillStyle = pal.GOLD.mid;
            wCtx.fillRect(headX - hw, headY - 1, hw * 2 + 1, 3);
            wCtx.fillStyle = mTone.hi;
            wCtx.fillRect(headX - hw + 1, headY, hw * 2 - 1, 1);
          } else {
            wCtx.fillStyle = pal.K3;
            wCtx.fillRect(headX - hw, headY - hh + 1, 1, hh * 2 - 1);
            wCtx.fillRect(headX + hw, headY - hh + 1, 1, hh * 2 - 1);
            wCtx.fillStyle = pal.GOLD.mid;
            wCtx.fillRect(headX - 1, headY - hh, 3, hh * 2 + 1);
            wCtx.fillStyle = mTone.hi;
            wCtx.fillRect(headX, headY - hh + 1, 1, hh * 2 - 1);
          }
        }
      });
    }
    // 3) 砸落冲击波环
    if (actP > 0.26) {
      const impP = clamp((actP - 0.26) / 0.74, 0, 1);
      drawShockRing(
        vCtx,
        targetX,
        targetY - 2,
        Math.round((24 + intensityTier * 5) * sc),
        Math.round(6 * sc),
        impP,
        pal,
        mTone,
      );
      if (impP < 0.45) {
        drawPixelSpark(
          vCtx,
          targetX,
          targetY - 8,
          Math.round((6 + intensityTier) * sc),
          pal.K3,
          pal.K0,
        );
      }
    }
  }

  // 8) 实体像素高空落物（按材质正交切换：陨石岩块 / 烈焰陨火球 / 巨型冰锥 / 圣光·暗影巨剑 / 天雷）

  return {
    drawThrustCone,
    drawKineticBurst,
    drawCrescentSmear,
    drawMeleeWeaponSweep,
    drawHammerWeapon,
  };
}
