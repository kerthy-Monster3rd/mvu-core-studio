import type { Hd2dPalette, ToneRamp } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../types.js";
import type { CombatVfxExtApi, Point2D } from "./types.js";

export type RangedVfxApi = Pick<
  CombatVfxExtApi,
  | "drawMaterializedBow"
  | "drawMaterializedCrossbow"
  | "drawMaterializedFirearm"
  | "drawMaterializedStaff"
  | "drawArrowProjectile"
  | "drawCrossbowBolt"
  | "drawMuzzleScatter"
  | "drawArcLobProjectile"
>;

export function createRangedVfx(kernel: StageCanvasKernel): RangedVfxApi {
  const {
    clamp,
    lerp,
    easeOutQuad,
    easeOutExpo,
    makeRng,
    drawPxLine,
    drawCenteredPxLine,
    drawPixelSpark,
    drawSolidDiamond,
    drawDitheredCloud,
    drawShockRing,
    drawWith1pxRim,
  } = kernel;

  function drawMaterializedBow(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    drawAmt: number,
    recoil: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId = "",
  ): void {
    const bVar = variantId || "bow_recurve";
    const isShort = bVar === "bow_short";
    const isComp = bVar === "bow_compound";
    const bx = Math.round(cx + dir * ((isShort ? 9 : 10) - recoil * 2));
    const by = Math.round(cy);
    const pull = Math.round(clamp(drawAmt, 0, 1) * (isShort ? 4 : 5));
    const pts: readonly (readonly [number, number])[] = isShort
      ? [
          [-1, -6],
          [1, -4],
          [2, -2],
          [3, 0],
          [2, 2],
          [1, 4],
          [-1, 6],
        ]
      : isComp
        ? [
            [-2, -10],
            [0, -8],
            [2, -5],
            [4, -2],
            [4, 0],
            [4, 2],
            [2, 5],
            [0, 8],
            [-2, 10],
          ]
        : [
            [-2, -9],
            [0, -7],
            [2, -4],
            [3, -1],
            [3, 0],
            [3, 1],
            [2, 4],
            [0, 7],
            [-2, 9],
          ];
    for (const [ox, oy] of pts) {
      const px = bx + dir * ox;
      const py = by + oy;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(px - 1, py - 1, 4, 3);
    }
    for (let i = 0; i < pts.length; i++) {
      const pt = pts[i];
      if (!pt) continue;
      const [ox, oy] = pt;
      const px = bx + dir * ox;
      const py = by + oy;
      const isTip = i === 0 || i === pts.length - 1;
      const isGrip = Math.abs(oy) <= 1;
      vCtx.fillStyle = isTip ? pal.K3 : isGrip ? tone.mid : isComp ? pal.K2 : pal.GOLD.dark;
      vCtx.fillRect(px, py, 2, 1);
      if (!isTip && !isGrip) {
        vCtx.fillStyle = isComp ? pal.K3 : pal.GOLD.hi;
        vCtx.fillRect(px + (dir > 0 ? 1 : 0), py, 1, 1);
      }
    }
    if (isComp) {
      // 重型复合大弓：上下金属滑轮凸轮
      for (const sy of [-10, 10]) {
        const wx = bx - dir * 2;
        const wy = by + sy;
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(wx - 2, wy - 2, 5, 5);
        vCtx.fillStyle = pal.GOLD.mid;
        vCtx.fillRect(wx - 1, wy - 1, 3, 3);
        vCtx.fillStyle = pal.K3;
        vCtx.fillRect(wx, wy, 1, 1);
      }
    }
    const firstPt = pts[0];
    if (!firstPt) return;
    const topY = firstPt[1];
    const tipX = bx + dir * firstPt[0];
    const strX = tipX - dir * pull;
    drawPxLine(vCtx, tipX, by + topY + 1, strX, by, pal.K3, 1);
    drawPxLine(vCtx, tipX, by - topY - 1, strX, by, pal.K3, 1);
    if (drawAmt > 0.08) {
      const aHead = bx + dir * ((isShort ? 6 : 7) - Math.round(pull * 0.5));
      drawCenteredPxLine(vCtx, strX, by, aHead, by, pal.K0, 3);
      drawCenteredPxLine(vCtx, strX, by, aHead, by, pal.K3, 1);
      vCtx.fillStyle = bVar === "volley_fire" ? pal.RED.mid : tone.hi;
      vCtx.fillRect(aHead - dir, by - 1, 2, 3);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(aHead, by, 2, 1);
    }
  }

  function drawMaterializedCrossbow(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    loaded: boolean,
    recoil: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId = "",
  ): void {
    const xVar = variantId || "xbow_heavy";
    const isHand = xVar === "xbow_hand";
    const isRep = xVar === "xbow_repeater";
    const rx = Math.round(cx + dir * ((isHand ? 6 : 7) - recoil * 3));
    const ry = Math.round(cy);
    const stockW = isHand ? 10 : 14;
    const xStart = dir > 0 ? rx - (isHand ? 2 : 4) : rx - stockW + (isHand ? 2 : 4);
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(xStart - 1, ry - 3, stockW + 2, 6);
    vCtx.fillRect((dir > 0 ? xStart : xStart + stockW - 4) - 1, ry + 2, 6, 5);
    vCtx.fillStyle = pal.GOLD.dark;
    vCtx.fillRect(xStart, ry - 1, stockW, 3);
    vCtx.fillStyle = pal.GOLD.mid;
    vCtx.fillRect(dir > 0 ? xStart : xStart + stockW - 4, ry + 2, 4, 4);
    vCtx.fillStyle = pal.K2;
    vCtx.fillRect(xStart + 2, ry - 2, stockW - 3, 2);
    vCtx.fillStyle = pal.K3;
    vCtx.fillRect(xStart + 3, ry - 2, stockW - 4, 1);
    if (isRep) {
      // 连发诸葛弩：顶部方形木铁弹匣箭盒
      const bx0 = dir > 0 ? xStart + 3 : xStart + 4;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(bx0 - 1, ry - 7, 9, 6);
      vCtx.fillStyle = pal.GOLD.mid;
      vCtx.fillRect(bx0, ry - 6, 7, 4);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(bx0 + 1, ry - 6, 5, 1);
    }
    const prodX = rx + dir * (isHand ? 5 : 6);
    const prodH = isHand ? 5 : 8;
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(prodX - 2, ry - prodH, 5, prodH * 2 + 1);
    vCtx.fillRect(prodX - dir * 2 - 1, ry - prodH - 1, 4, 4);
    vCtx.fillRect(prodX - dir * 2 - 1, ry + prodH - 2, 4, 4);
    vCtx.fillStyle = pal.K2;
    vCtx.fillRect(prodX - 1, ry - prodH + 1, 3, prodH * 2 - 1);
    vCtx.fillStyle = pal.K3;
    vCtx.fillRect(prodX + (dir > 0 ? 0 : -1), ry - prodH + 1, 1, prodH * 2 - 1);
    vCtx.fillStyle = tone.hi;
    vCtx.fillRect(prodX - dir * 2, ry - prodH, 2, 2);
    vCtx.fillRect(prodX - dir * 2, ry + prodH - 1, 2, 2);
    const latchX = rx + dir * (loaded ? 0 : 4);
    drawPxLine(vCtx, prodX - dir, ry - prodH + 1, latchX, ry - 1, pal.K3, 1);
    drawPxLine(vCtx, prodX - dir, ry + prodH - 1, latchX, ry - 1, pal.K3, 1);
    if (loaded) {
      const tipX = prodX + dir * (isHand ? 4 : 5);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(Math.min(latchX, tipX) - 1, ry - 3, Math.abs(tipX - latchX) + 3, 4);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(Math.min(latchX, tipX), ry - 2, Math.abs(tipX - latchX) + 1, 2);
      vCtx.fillStyle = tone.hi;
      vCtx.fillRect(tipX - dir, ry - 2, 2, 2);
    }
  }

  function drawMaterializedFirearm(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    recoil: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId = "",
  ): void {
    const gVar = variantId || "gun_revolver";
    const isRifle = gVar === "gun_rifle";
    const isShotgun = gVar === "gun_shotgun" || gVar === "gunfire_buckshot";
    const isSmg = gVar === "gunfire_smg";
    const isMg = gVar === "gunfire_mg";
    const rx = Math.round(cx + dir * (7 - recoil * 3));
    const ry = Math.round(cy - recoil * 2);
    const bLen = isRifle || isMg ? 17 : isShotgun ? 14 : 13;
    const bThick = isShotgun || isMg ? 5 : 4;
    const b0 = dir > 0 ? rx : rx - bLen;
    const gripX = dir > 0 ? rx - 3 : rx - 2;
    // 1) 枪管 + 机匣 + 握把/枪托
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(b0 - 1, ry - 4, bLen + 2, bThick + 2);
    vCtx.fillRect(gripX - 1, ry + 1, 6, 7);
    if (isRifle || isMg) {
      // 步枪/重机枪后托
      const stX = dir > 0 ? b0 - 6 : b0 + bLen;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(stX - 1, ry - 2, 8, 6);
      vCtx.fillStyle = pal.GOLD.dark;
      vCtx.fillRect(stX, ry - 1, 6, 4);
      vCtx.fillStyle = pal.GOLD.mid;
      vCtx.fillRect(stX, ry - 1, 6, 1);
    }
    // 2) 枪管冷钢质感
    vCtx.fillStyle = pal.K1;
    vCtx.fillRect(b0, ry - 3, bLen, bThick);
    vCtx.fillStyle = pal.K2;
    vCtx.fillRect(b0, ry - 3, bLen, 2);
    vCtx.fillStyle = pal.K3;
    vCtx.fillRect(b0 + 1, ry - 3, bLen - 2, 1);
    if (isShotgun) {
      // 双管霰弹枪粗口分缝
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(b0 + 1, ry - 1, bLen - 2, 1);
      vCtx.fillStyle = pal.GOLD.mid;
      vCtx.fillRect(dir > 0 ? b0 + 2 : b0 + bLen - 7, ry, 5, 2);
    } else if (isSmg) {
      // 冲锋枪竖直弹匣
      const magX = dir > 0 ? b0 + 5 : b0 + bLen - 8;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(magX - 1, ry + 1, 5, 7);
      vCtx.fillStyle = pal.K2;
      vCtx.fillRect(magX, ry + 1, 3, 5);
      vCtx.fillStyle = tone.hi;
      vCtx.fillRect(magX + 1, ry + 2, 1, 3);
    } else if (isMg) {
      // 重机枪弹链箱 + 散热孔
      const boxX = dir > 0 ? b0 + 4 : b0 + bLen - 10;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(boxX - 1, ry + 1, 8, 6);
      vCtx.fillStyle = pal.GOLD.dark;
      vCtx.fillRect(boxX, ry + 2, 6, 4);
      vCtx.fillStyle = pal.GOLD.hi;
      vCtx.fillRect(boxX + 1, ry + 2, 4, 1);
    } else {
      // 左轮鼓形弹巢 / 步枪机匣
      const recX = dir > 0 ? b0 + 1 : b0 + bLen - 6;
      vCtx.fillStyle = tone.mid;
      vCtx.fillRect(recX, ry - 1, 5, 2);
    }
    vCtx.fillStyle = pal.K3;
    vCtx.fillRect(dir > 0 ? b0 + bLen - 1 : b0, ry - 4, 1, 1);
    vCtx.fillStyle = pal.GOLD.dark;
    vCtx.fillRect(gripX, ry + 1, 4, 5);
    vCtx.fillStyle = pal.GOLD.mid;
    vCtx.fillRect(gripX + (dir > 0 ? 1 : 2), ry + 2, 1, 3);
  }

  function drawMaterializedStaff(
    vCtx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    dir: number,
    charge: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    variantId = "",
  ): void {
    const stVar = variantId || "staff_crescent";
    if (stVar === "staff_tome") {
      // 悬浮法典：翻开的双页像素魔导书 + 发光符文行 + 悬浮星点（彻底区分于长杖）
      const tx = Math.round(cx + dir * 12);
      const ty = Math.round(cy - 3 - Math.round(charge * 2));
      // 封面暗底 + 书脊
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(tx - 8, ty - 5, 17, 11);
      vCtx.fillStyle = tone.dark;
      vCtx.fillRect(tx - 7, ty - 4, 15, 9);
      // 左右翻开亮白书页（带微弧书口）
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(tx - 6, ty - 4, 5, 7);
      vCtx.fillRect(tx + 2, ty - 4, 5, 7);
      vCtx.fillStyle = pal.K2;
      vCtx.fillRect(tx - 6, ty + 2, 5, 1);
      vCtx.fillRect(tx + 2, ty + 2, 5, 1);
      // 书脊金线
      vCtx.fillStyle = pal.GOLD.hi;
      vCtx.fillRect(tx, ty - 4, 1, 8);
      // 书页发光符文行
      vCtx.fillStyle = tone.mid;
      vCtx.fillRect(tx - 5, ty - 3, 3, 1);
      vCtx.fillRect(tx - 5, ty - 1, 3, 1);
      vCtx.fillRect(tx + 3, ty - 3, 3, 1);
      vCtx.fillRect(tx + 3, ty - 1, 3, 1);
      if (charge > 0.25) drawPixelSpark(vCtx, tx, ty - 7, 2, tone.hi, pal.K0);
      return;
    }
    if (stVar === "staff_scepter") {
      // 棱晶权杖：紧凑鎏金短柄 + 顶部巨型八角棱面魔晶冠
      const bx = Math.round(cx + dir * 7);
      const by = Math.round(cy + 7);
      const tx = Math.round(cx + dir * 13);
      const ty = Math.round(cy - 6);
      drawCenteredPxLine(vCtx, bx, by, tx, ty, pal.K0, 4);
      drawCenteredPxLine(vCtx, bx, by, tx, ty, pal.GOLD.mid, 2);
      drawCenteredPxLine(vCtx, bx + dir, by, tx + dir, ty, pal.GOLD.hi, 1);
      // 权杖十字金座
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(tx - 5, ty - 1, 11, 4);
      vCtx.fillStyle = pal.GOLD.hi;
      vCtx.fillRect(tx - 4, ty, 9, 2);
      // 大号棱面菱形宝石冠
      drawSolidDiamond(vCtx, tx, ty - 4, 4, pal, tone.hi, tone.mid, pal.K3);
      return;
    }
    // 基准型 staff_crescent：皇家弯月翼饰法杖
    const bx = Math.round(cx + dir * 6);
    const by = Math.round(cy + 11);
    const tx = Math.round(cx + dir * 13);
    const ty = Math.round(cy - 10);
    drawCenteredPxLine(vCtx, bx, by, tx, ty, pal.K0, 4);
    drawCenteredPxLine(vCtx, bx, by, tx, ty, pal.GOLD.dark, 2);
    drawCenteredPxLine(vCtx, bx + dir, by, tx + dir, ty, pal.GOLD.hi, 1);
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(bx - 2, by - 1, 5, 4);
    vCtx.fillStyle = tone.hi;
    vCtx.fillRect(bx - 1, by, 3, 2);
    const colX = Math.round(lerp(bx, tx, 0.78));
    const colY = Math.round(lerp(by, ty, 0.78));
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(colX - 3, colY - 1, 7, 4);
    vCtx.fillStyle = pal.K3;
    vCtx.fillRect(colX - 2, colY, 5, 2);
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(colX - dir * 5, colY + 1, 5, 4);
    vCtx.fillStyle = tone.mid;
    vCtx.fillRect(colX - dir * 4, colY + 2, 3, 2);
    vCtx.fillStyle = tone.hi;
    vCtx.fillRect(colX - dir * 5, colY + 3, 2, 1);
    const hx = tx + dir;
    const hy = ty - 3;
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(hx - 5, hy - 4, 3, 7);
    vCtx.fillRect(hx + 3, hy - 4, 3, 7);
    vCtx.fillRect(hx - 4, hy + 2, 9, 3);
    vCtx.fillStyle = pal.GOLD.mid;
    vCtx.fillRect(hx - 4, hy - 3, 2, 5);
    vCtx.fillRect(hx + 3, hy - 3, 2, 5);
    vCtx.fillRect(hx - 3, hy + 2, 7, 2);
    vCtx.fillStyle = pal.GOLD.hi;
    vCtx.fillRect(hx - 4, hy - 3, 1, 3);
    vCtx.fillRect(hx + 4, hy - 3, 1, 3);
    vCtx.fillStyle = pal.K3;
    vCtx.fillRect(hx - 4, hy - 3, 1, 1);
    vCtx.fillRect(hx + 4, hy - 3, 1, 1);
    const gy = hy - 2 - (charge > 0.5 ? 1 : 0);
    for (let dy = -3; dy <= 3; dy++) {
      const sp = 3 - Math.abs(dy);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(hx - sp - 1, gy + dy, sp * 2 + 3, 1);
      vCtx.fillStyle = dy > 0 ? tone.dark : tone.mid;
      vCtx.fillRect(hx - sp, gy + dy, sp * 2 + 1, 1);
      if (sp >= 1 && dy <= 0) {
        vCtx.fillStyle = tone.hi;
        vCtx.fillRect(hx - sp, gy + dy, sp + 1, 1);
      }
    }
    vCtx.fillStyle = pal.K3;
    vCtx.fillRect(hx - 1, gy - 1, 2, 2);
  }

  // 1) 弓箭：支持 6 变体（反曲长弓/猎人短弓/重型复合大弓 | 羽箭齐射/火箭齐射/穿甲钢矢雨）

  function drawArrowProjectile(
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    sc: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    yOff = 0,
    arcLift = 6,
    showWeapon = true,
    variantId = "",
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const isFire = variantId === "volley_fire";
    const isPierce = variantId === "volley_pierce" || variantId === "bow_compound";
    const isShort = variantId === "bow_short";
    const sx = Math.round(fromX + dir * 12);
    const sy = Math.round(fromY - 2 + yOff);
    const ex = Math.round(targetX - dir * 3);
    const ey = Math.round(targetY + yOff);
    if (showWeapon && prog < 0.62) {
      const recoil = prog < 0.16 ? 1 - prog / 0.16 : 0;
      drawMaterializedBow(vCtx, fromX, fromY - 2, dir, 0, recoil, pal, tone, variantId);
    }
    const flightP = clamp(prog / 0.62, 0, 1);
    const p = easeOutQuad(flightP);
    const headX = Math.round(lerp(sx, ex, p));
    const headY = Math.round(lerp(sy, ey, p) - Math.sin(flightP * Math.PI) * arcLift);
    const len = Math.max(8, Math.round((isShort ? 10 : isPierce ? 14 : 13) * sc));
    const tailX = headX - dir * len;
    const quiver = flightP >= 1 ? Math.round(Math.sin(prog * 70) * (1 - prog) * 2) : 0;
    const tailY = headY + quiver;
    drawCenteredPxLine(vCtx, tailX, tailY, headX, headY, pal.K0, isPierce ? 4 : 3);
    drawCenteredPxLine(
      vCtx,
      tailX,
      tailY,
      headX,
      headY,
      isPierce ? pal.K2 : pal.K3,
      isPierce ? 2 : 1,
    );
    if (isPierce) drawCenteredPxLine(vCtx, tailX, tailY - 1, headX, headY - 1, pal.K3, 1);
    vCtx.fillStyle = pal.K0;
    vCtx.fillRect(tailX - dir, tailY - 2, 4, 5);
    vCtx.fillStyle = isPierce ? pal.GOLD.hi : isFire ? pal.RED.hi : pal.K3;
    vCtx.fillRect(tailX, tailY - 2, 2, 1);
    vCtx.fillRect(tailX + dir, tailY - 1, 2, 1);
    vCtx.fillRect(tailX, tailY + 2, 2, 1);
    vCtx.fillRect(tailX + dir, tailY + 1, 2, 1);
    if (isFire) {
      // 火箭齐射：炽红燃焰箭头 + 2 枚伴随火星
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(headX - dir * 3, headY - 3, 6, 7);
      vCtx.fillStyle = pal.RED.mid;
      vCtx.fillRect(headX - dir * 2, headY - 2, 4, 5);
      vCtx.fillStyle = pal.GOLD.hi;
      vCtx.fillRect(headX - dir, headY - 1, 3, 3);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(headX, headY, 2, 1);
      if (flightP < 0.92) {
        vCtx.fillStyle = pal.RED.mid;
        vCtx.fillRect(headX - dir * 5, headY - 2, 2, 2);
        vCtx.fillStyle = pal.GOLD.hi;
        vCtx.fillRect(headX - dir * 8, headY + 1, 2, 1);
      }
    } else {
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(headX - dir * 2, headY - 2, 4, 5);
      vCtx.fillStyle = isPierce ? pal.K3 : tone.hi;
      vCtx.fillRect(headX - dir * 2, headY - 1, 2, 3);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(headX - dir, headY, 3, 1);
    }
    if (flightP >= 0.92 && prog < 0.85) {
      drawPixelSpark(
        vCtx,
        ex,
        ey,
        Math.max(2, Math.round(3.5 * sc)),
        isFire ? pal.GOLD.hi : tone.hi,
        pal.K0,
      );
    }
  }

  // 2) 重弩：支持 3 变体（重钢机械弩 / 单手袖弩 / 连发诸葛弩）

  function drawCrossbowBolt(
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    sc: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    yOff = 0,
    variantId = "",
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const xVar = variantId || "xbow_heavy";
    const isHand = xVar === "xbow_hand";
    const isRep = xVar === "xbow_repeater";
    const sx = Math.round(fromX + dir * (isHand ? 12 : 15));
    const sy = Math.round(fromY - 2 + yOff);
    const ex = Math.round(targetX - dir * 2);
    const ey = Math.round(targetY + yOff);
    if (prog < 0.72) {
      const recoil = prog < 0.22 ? easeOutExpo(1 - prog / 0.22) : 0;
      drawMaterializedCrossbow(vCtx, fromX, fromY - 1, dir, false, recoil, pal, tone, xVar);
    }
    if (prog < 0.16) {
      drawPixelSpark(vCtx, sx - dir * 2, sy, 3, pal.GOLD.hi, pal.K0);
    }
    const bolts: readonly { readonly d: number; readonly dy: number }[] = isRep
      ? [
          { d: 0.0, dy: -3 },
          { d: 0.16, dy: 3 },
        ]
      : [{ d: 0.0, dy: 0 }];
    for (const bt of bolts) {
      const subP = clamp((prog - bt.d) / (1 - bt.d), 0, 1);
      if (subP <= 0) continue;
      const flightP = clamp(subP / 0.48, 0, 1);
      const p = easeOutExpo(flightP);
      const headX = Math.round(lerp(sx, ex, p));
      const y = Math.round(lerp(sy + bt.dy, ey + bt.dy, p));
      const len = Math.max(7, Math.round((isHand ? 8 : isRep ? 9 : 11) * sc));
      const tailX = headX - dir * len;
      const quiver = flightP >= 1 ? Math.round(Math.sin(subP * 90) * (1 - subP) * 1.5) : 0;
      const ty = y + quiver;
      if (!isHand && flightP > 0.12 && flightP < 0.92) {
        for (const off of isRep ? [4] : [4, 11]) {
          const cx0 = tailX - dir * off;
          if ((dir > 0 && cx0 <= sx) || (dir < 0 && cx0 >= sx)) continue;
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(cx0 - dir * 2, y - 3, 4, 7);
          vCtx.fillStyle = off === 4 ? pal.K3 : tone.hi;
          vCtx.fillRect(cx0, y - 2, 1, 1);
          vCtx.fillRect(cx0 + dir, y - 1, 1, 3);
          vCtx.fillRect(cx0, y + 2, 1, 1);
        }
      }
      const bx0 = Math.min(tailX, headX);
      const bw = Math.abs(headX - tailX) + 1;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(bx0 - 1, ty - 2, bw + 2, 5);
      vCtx.fillStyle = pal.K1;
      vCtx.fillRect(bx0, ty, bw, 2);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(bx0, ty - 1, bw, 1);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(tailX - dir, ty - 3, 4, 7);
      vCtx.fillStyle = pal.GOLD.mid;
      vCtx.fillRect(tailX, ty - 2, 2, 1);
      vCtx.fillRect(tailX, ty + 2, 2, 1);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(headX - dir * 4, ty - 3, 6, 7);
      vCtx.fillStyle = pal.K2;
      vCtx.fillRect(headX - dir * 3, ty - 2, 3, 5);
      vCtx.fillStyle = tone.hi;
      vCtx.fillRect(headX - dir * 2, ty - 1, 3, 3);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(headX - dir, ty, 3, 1);
      if (flightP >= 0.82 && subP < 0.84) {
        const impP = clamp((subP - 0.39) / 0.45, 0, 1);
        drawShockRing(vCtx, ex, ey + 14, Math.round(14 * sc), 4, impP, pal, tone);
        if (impP < 0.45)
          drawPixelSpark(vCtx, ex, ey + bt.dy, Math.max(3, Math.round(5 * sc)), pal.K3, pal.K0);
      }
    }
  }

  // 3) 克鲁赛德战记(CQ)风格元素魔弹（侧立魔法阵 + 立体脉冲核 + 丝带拖尾 + 同心爆裂环）

  function drawMuzzleScatter(
    vCtx: CanvasRenderingContext2D,
    fromX: number,
    fromY: number,
    targetX: number,
    targetY: number,
    dir: number,
    prog: number,
    sc: number,
    seed: number,
    pal: Hd2dPalette,
    tone: ToneRamp,
    pellets = 3,
    variantId = "",
  ): void {
    if (prog <= 0 || prog >= 1) return;
    const gVar = variantId || "gun_revolver";
    const isRifle = gVar === "gun_rifle";
    const isShotgun = gVar === "gun_shotgun" || gVar === "gunfire_buckshot";
    const isMg = gVar === "gunfire_mg";
    const isSmg = gVar === "gunfire_smg";
    const rng = makeRng(seed ^ 0x901a);
    const recoil = prog < 0.22 ? easeOutExpo(1 - prog / 0.22) : 0;
    if (prog < 0.78) {
      drawWith1pxRim(vCtx, pal.K3, (wCtx) =>
        drawMaterializedFirearm(wCtx, fromX, fromY, dir, recoil, pal, tone, gVar),
      );
    }
    const barrelOff = isRifle || isMg ? 24 : 20;
    const muzX = Math.round(fromX + dir * (barrelOff - recoil * 3));
    const muzY = Math.round(fromY - 2 - recoil * 2);
    if (prog < (isShotgun ? 0.28 : 0.24)) {
      const mf = 1 - prog / (isShotgun ? 0.28 : 0.24);
      const r = Math.max(3, Math.round(((isShotgun ? 5.5 : 4) + 3 * mf) * sc));
      for (let dy = -r; dy <= r; dy++) {
        const sp = Math.max(0, r - Math.abs(dy));
        const len = sp + Math.round(sp * (isShotgun ? 1.1 : 0.8));
        const x0 = dir > 0 ? muzX : muzX - len;
        vCtx.fillStyle = pal.K0;
        vCtx.fillRect(x0 - 1, muzY + dy, len + 3, 1);
        vCtx.fillStyle =
          Math.abs(dy) <= 1 ? pal.K3 : Math.abs(dy) <= Math.ceil(r * 0.5) ? pal.GOLD.hi : tone.mid;
        vCtx.fillRect(x0, muzY + dy, len + 1, 1);
      }
    }
    if (prog >= 0.08 && prog < 0.46) {
      const smP = (prog - 0.08) / 0.38;
      drawDitheredCloud(
        vCtx,
        muzX + dir * (2 + smP * 4),
        muzY - 2 - smP * 5,
        2 + smP * 2.5,
        (1 - smP) * 0.62,
        pal.K2,
        pal.K1,
      );
    }
    const laneOffsets = isMg
      ? [-7, 5, -2, 3]
      : isShotgun
        ? gVar === "gunfire_buckshot"
          ? [-9, -3, 3, 9]
          : [-7, 0, 7]
        : isRifle
          ? [-1, 2]
          : isSmg
            ? [-4, 3, -1]
            : pellets >= 4
              ? [-6, 5, -1]
              : [-4, 5];
    const cnt = laneOffsets.length;
    const stepGap = isShotgun ? 0.04 : isMg ? 0.14 : isSmg ? 0.16 : 0.21;
    const flyDur = isRifle ? 0.18 : 0.22;
    for (let i = 0; i < cnt; i++) {
      const dy = laneOffsets[i] ?? 0;
      const hitX = Math.round(targetX - dir * 4 + (i % 2 === 1 ? -2 : 2));
      const hitY = Math.round(targetY + dy);
      const shotStart = i * stepGap;
      const flyP = (prog - shotStart) / flyDur;
      if (flyP >= 0 && flyP < 1) {
        const ep = easeOutQuad(flyP);
        const bx = Math.round(lerp(muzX + dir * 2, hitX, ep));
        const by = Math.round(lerp(muzY + Math.round(dy * (isShotgun ? 0.15 : 0.3)), hitY, ep));
        drawWith1pxRim(vCtx, pal.K3, (wCtx) => {
          const bw = isRifle ? 6 : isShotgun ? 4 : 5;
          const x0 = dir > 0 ? bx - bw + 1 : bx - 1;
          wCtx.fillStyle = pal.K0;
          wCtx.fillRect(x0 - 1, by - 2, bw + 2, 5);
          wCtx.fillRect(dir > 0 ? x0 + bw : x0 - 2, by - 1, 2, 3);
          wCtx.fillStyle = pal.GOLD.mid;
          wCtx.fillRect(x0, by - 1, bw, 3);
          wCtx.fillStyle = pal.GOLD.hi;
          wCtx.fillRect(x0, by - 1, bw, 1);
          wCtx.fillStyle = pal.K3;
          wCtx.fillRect(dir > 0 ? x0 + bw - 1 : x0 - 1, by - 1, 2, 3);
          wCtx.fillStyle = pal.RED.mid;
          wCtx.fillRect(dir > 0 ? x0 : x0 + bw - 1, by - 1, 1, 3);
        });
      }
      const impP = clamp((prog - (shotStart + flyDur * 0.85)) / 0.26, 0, 1);
      if (impP > 0 && impP < 1) {
        if (impP < 0.38) {
          drawPixelSpark(vCtx, hitX, hitY, Math.max(2, Math.round(4.5 * sc)), pal.K3, pal.K0);
        } else {
          const spDist = Math.round(3 + impP * 10 * sc);
          const ang1 =
            (dir > 0 ? Math.PI : 0) + (i % 2 === 0 ? -0.65 : 0.65) + (rng() - 0.5) * 0.35;
          const sx1 = Math.round(hitX + Math.cos(ang1) * spDist);
          const sy1 = Math.round(hitY + Math.sin(ang1) * spDist + impP * impP * 6);
          vCtx.fillStyle = pal.K0;
          vCtx.fillRect(sx1 - 1, sy1 - 1, 3, 3);
          vCtx.fillStyle = i % 2 === 0 ? tone.hi : pal.GOLD.hi;
          vCtx.fillRect(sx1, sy1, 1, 1);
        }
      }
    }
    const groundY = fromY + 20;
    const shellCnt = isMg ? 3 : Math.min(2, cnt);
    for (let c = 0; c < shellCnt; c++) {
      const cp = clamp((prog - c * 0.08) / 0.85, 0, 1);
      if (cp <= 0) continue;
      const sx = Math.round(fromX + dir * 4 - dir * (cp * (14 + c * 5)));
      let sy = muzY - 3 - Math.sin(Math.min(1, cp * 1.45) * Math.PI) * 8 + cp * cp * 22;
      if (sy > groundY) sy = groundY - Math.abs(sy - groundY) * 0.35;
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(sx - 1, Math.round(sy) - 1, 4, 3);
      vCtx.fillStyle = pal.GOLD.hi;
      vCtx.fillRect(sx, Math.round(sy), 2, 1);
    }
  }

  function drawArcLobProjectile(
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
    if (prog <= 0 || prog >= 0.98) return;
    const tVar = variantId || "thrown_grenade";
    const sx = Math.round(fromX + dir * 6);
    const sy = Math.round(fromY - 22);
    const ex = Math.round(targetX);
    const ey = Math.round(targetY - 8);
    const arcH = 26;
    const posAt = (t: number): Point2D => ({
      x: Math.round(lerp(sx, ex, t)),
      y: Math.round(lerp(sy, ey, t) - Math.sin(t * Math.PI) * arcH),
    });
    for (let t = 6; t >= 1; t--) {
      const tp = Math.max(0, prog - t * 0.045);
      const pt = posAt(tp);
      const w = Math.max(1, 3 - Math.floor(t * 0.45));
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(pt.x - w - 1, pt.y - w - 1, w * 2 + 2, w * 2 + 2);
      vCtx.fillStyle =
        t <= 2
          ? tVar === "thrown_flask"
            ? pal.GREEN.hi
            : tVar === "thrown_molotov"
              ? pal.GOLD.hi
              : tone.hi
          : t <= 4
            ? tone.mid
            : pal.K2;
      vCtx.fillRect(pt.x - w, pt.y - w, w * 2, w * 2);
    }
    const cur = posAt(prog);
    if (tVar === "thrown_molotov") {
      // 燃烧油瓶：细长玻璃瓶颈 + 琥珀火油瓶身 + 顶部跳跃红金布条火苗
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(cur.x - 3, cur.y - 2, 7, 8);
      vCtx.fillRect(cur.x - 2, cur.y - 6, 5, 5);
      vCtx.fillStyle = pal.GOLD.dark;
      vCtx.fillRect(cur.x - 2, cur.y - 1, 5, 6);
      vCtx.fillStyle = pal.RED.mid;
      vCtx.fillRect(cur.x - 2, cur.y + 1, 5, 4);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(cur.x - 1, cur.y - 5, 3, 4);
      const flY = cur.y - 8 - (Math.floor(prog * 18) % 2);
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(cur.x - 2, flY - 1, 5, 4);
      vCtx.fillStyle = pal.RED.mid;
      vCtx.fillRect(cur.x - 1, flY, 3, 2);
      vCtx.fillStyle = pal.GOLD.hi;
      vCtx.fillRect(cur.x, flY, 1, 2);
    } else if (tVar === "thrown_flask") {
      // 炼金毒瓶：圆肚翡翠玻璃瓶 + 木塞瓶口 + 高光酸液反光
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(cur.x - 4, cur.y - 2, 9, 7);
      vCtx.fillRect(cur.x - 3, cur.y - 3, 7, 9);
      vCtx.fillRect(cur.x - 2, cur.y - 6, 5, 4);
      vCtx.fillStyle = pal.GREEN.dark;
      vCtx.fillRect(cur.x - 3, cur.y - 1, 7, 5);
      vCtx.fillStyle = pal.GREEN.mid;
      vCtx.fillRect(cur.x - 2, cur.y, 5, 4);
      vCtx.fillStyle = pal.GREEN.hi;
      vCtx.fillRect(cur.x - 2, cur.y - 1, 2, 3);
      vCtx.fillStyle = pal.GOLD.mid;
      vCtx.fillRect(cur.x - 1, cur.y - 5, 3, 2);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(cur.x - 2, cur.y - 1, 1, 1);
    } else {
      // 基准型 thrown_grenade：黑火药手雷
      vCtx.fillStyle = pal.K0;
      vCtx.fillRect(cur.x - 4, cur.y - 3, 9, 7);
      vCtx.fillRect(cur.x - 3, cur.y - 4, 7, 9);
      vCtx.fillStyle = pal.K1;
      vCtx.fillRect(cur.x - 3, cur.y - 2, 7, 5);
      vCtx.fillRect(cur.x - 2, cur.y - 3, 5, 7);
      vCtx.fillStyle = tone.mid;
      vCtx.fillRect(cur.x - 2, cur.y - 1, 5, 3);
      vCtx.fillStyle = pal.K3;
      vCtx.fillRect(cur.x - 2, cur.y - 3, 3, 1);
      const sparkY = cur.y - 5 - (Math.floor(prog * 18) % 2);
      vCtx.fillStyle = pal.GOLD.hi;
      vCtx.fillRect(cur.x, sparkY, 2, 2);
    }
  }

  // 7) 精致木刻近战武器挥掠（规格表驱动，覆盖剑/刀/斧 3大类 × 3变体 = 9种剪影）

  return {
    drawMaterializedBow,
    drawMaterializedCrossbow,
    drawMaterializedFirearm,
    drawMaterializedStaff,
    drawArrowProjectile,
    drawCrossbowBolt,
    drawMuzzleScatter,
    drawArcLobProjectile,
  };
}
