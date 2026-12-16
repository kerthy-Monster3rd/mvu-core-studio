import { clamp } from "../palettes.js";
import type { ClipKeyframe, CqClip, CqRig, EaseName, SpringConfig, SpringState } from "../types.js";
import { finiteNum } from "./gridAndColor.js";
import { resolveBoneRole, resolveWorldTransforms } from "./rigNormalize.js";

export const BUILTIN_CLIPS: Readonly<Record<string, CqClip>> = Object.freeze({
  attack: {
    duration: 0.48,
    loop: false,
    tracks: {
      body: [
        { t: 0, dx: 0, dAngle: 0 },
        { t: 0.25, dx: -1.2, dAngle: -6, ease: "easeOutQuad" },
        { t: 0.55, dx: 2.2, dAngle: 8, ease: "easeOutExpo" },
        { t: 1, dx: 0, dAngle: 0, ease: "easeOutQuad" },
      ],
      head: [
        { t: 0, dAngle: 0 },
        { t: 0.25, dAngle: -5 },
        { t: 0.55, dAngle: 6, ease: "easeOutExpo" },
        { t: 1, dAngle: 0 },
      ],
      arm: [
        { t: 0, dAngle: 0 },
        { t: 0.25, dAngle: -32, dy: -0.6 },
        { t: 0.55, dAngle: 38, dx: 1.2, ease: "easeOutExpo" },
        { t: 1, dAngle: 0, dx: 0, dy: 0 },
      ],
      weapon: [
        { t: 0, dAngle: 0 },
        { t: 0.25, dAngle: -48, dy: -1.0 },
        { t: 0.55, dAngle: 62, dx: 1.5, ease: "easeOutExpo" },
        { t: 1, dAngle: 0, dx: 0, dy: 0 },
      ],
      cape: [
        { t: 0, dAngle: 0 },
        { t: 0.3, dAngle: 8 },
        { t: 0.65, dAngle: -16, ease: "easeOutCubic" },
        { t: 1, dAngle: 0 },
      ],
    },
  },
  hit: {
    duration: 0.36,
    loop: false,
    tracks: {
      body: [
        { t: 0, dx: 0, dAngle: 0 },
        { t: 0.22, dx: -2.0, dy: -0.5, dAngle: -14, ease: "easeOutExpo" },
        { t: 1, dx: 0, dy: 0, dAngle: 0, ease: "easeOutQuad" },
      ],
      head: [
        { t: 0, dAngle: 0 },
        { t: 0.25, dAngle: -18, dy: -0.4, ease: "easeOutExpo" },
        { t: 1, dAngle: 0, dy: 0 },
      ],
      arm: [
        { t: 0, dAngle: 0 },
        { t: 0.25, dAngle: -22 },
        { t: 1, dAngle: 0 },
      ],
      weapon: [
        { t: 0, dAngle: 0 },
        { t: 0.25, dAngle: -25 },
        { t: 1, dAngle: 0 },
      ],
    },
  },
  dash: {
    duration: 0.35,
    loop: false,
    tracks: {
      body: [
        { t: 0, dx: 0, dAngle: 0, scaleX: 1, scaleY: 1 },
        { t: 0.3, dx: 2.0, dAngle: 12, scaleX: 1.08, scaleY: 0.94, ease: "easeOutExpo" },
        { t: 1, dx: 0, dAngle: 0, scaleX: 1, scaleY: 1, ease: "easeOutQuad" },
      ],
      wing_l: [
        { t: 0, dAngle: 0 },
        { t: 0.35, dAngle: -20 },
        { t: 1, dAngle: 0 },
      ],
      wing_r: [
        { t: 0, dAngle: 0 },
        { t: 0.35, dAngle: 20 },
        { t: 1, dAngle: 0 },
      ],
      cape: [
        { t: 0, dAngle: 0 },
        { t: 0.4, dAngle: -22 },
        { t: 1, dAngle: 0 },
      ],
    },
  },
  downed: {
    duration: 0.5,
    loop: false,
    tracks: {
      body: [
        { t: 0, dy: 0, dAngle: 0 },
        { t: 0.7, dy: 3.5, dAngle: -78, ease: "easeOutCubic" },
        { t: 1, dy: 3.5, dAngle: -82 },
      ],
      head: [
        { t: 0, dAngle: 0 },
        { t: 1, dAngle: -10 },
      ],
      arm: [
        { t: 0, dAngle: 0 },
        { t: 1, dAngle: 24 },
      ],
    },
  },
});

export function evalEase(t: number, ease?: EaseName): number {
  const x = clamp(t, 0, 1);
  switch (ease) {
    case "easeInQuad":
      return x * x;
    case "easeOutQuad":
      return 1 - (1 - x) * (1 - x);
    case "easeInOutQuad":
      return x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2;
    case "easeOutCubic":
      return 1 - (1 - x) ** 3;
    case "easeOutExpo":
      return x >= 1 ? 1 : 1 - 2 ** (-10 * x);
    case "sinPulse":
      return Math.sin(x * Math.PI);
    default:
      return x;
  }
}

export function samplePose(
  rig: CqRig,
  timeSec: number,
  animPreset: "idle" | "float" | "none" = "idle",
): CqRig {
  if (!animPreset || animPreset === "none") return rig;
  const t = Number.isFinite(timeSec) ? timeSec : 0;
  const bob = Math.sin(t * 3.4);
  const sway = Math.sin(t * 1.7);
  const layers = rig.layers.map((L) => {
    const copy = { ...L };
    if (L.rigAnim && typeof L.rigAnim === "object") {
      const ra = L.rigAnim;
      const phase = finiteNum(ra.phase, 0);
      if (ra.bobY)
        copy.y =
          finiteNum(L.y, 0) +
          Math.sin(t * finiteNum(ra.bobFreq, 3.4) + phase) * finiteNum(ra.bobY, 0);
      if (ra.bobX)
        copy.x =
          finiteNum(L.x, 0) +
          Math.sin(t * finiteNum(ra.bobXFreq, 1.7) + phase) * finiteNum(ra.bobX, 0);
      if (ra.swayAngle)
        copy.angle =
          finiteNum(L.angle, 0) +
          Math.sin(t * finiteNum(ra.swayFreq, 1.7) + phase) * finiteNum(ra.swayAngle, 0);
      if (ra.scalePulse) {
        const s =
          1 + Math.sin(t * finiteNum(ra.pulseFreq, 3.4) + phase) * finiteNum(ra.scalePulse, 0);
        copy.scaleX = finiteNum(L.scaleX, 1) * s;
        copy.scaleY = finiteNum(L.scaleY, 1) * s;
      }
      return copy;
    }

    const role = resolveBoneRole(L);
    if (role === "static") return copy;

    if (animPreset === "idle") {
      if (role === "head") {
        copy.y = finiteNum(L.y, 0) + bob * 0.14;
        copy.angle = finiteNum(L.angle, 0) + sway * 1.6;
      } else if (role === "wing_l") {
        copy.angle = finiteNum(L.angle, 0) + bob * 2.4;
        copy.y = finiteNum(L.y, 0) + bob * 0.1;
      } else if (role === "wing_r") {
        copy.angle = finiteNum(L.angle, 0) - bob * 2.4;
        copy.y = finiteNum(L.y, 0) + bob * 0.1;
      } else if (role === "arm" || role === "weapon") {
        copy.y = finiteNum(L.y, 0) + bob * 0.12;
        copy.angle = finiteNum(L.angle, 0) + sway * 2.2;
      } else if (role === "cape" || role === "hair" || role === "accessory") {
        copy.angle = finiteNum(L.angle, 0) + Math.sin(t * 2.4 - 0.6) * 2.8;
        copy.y = finiteNum(L.y, 0) + bob * 0.1;
      } else if (role === "prop") {
        copy.y = finiteNum(L.y, 0) + bob * 0.16;
      } else if (role !== "leg") {
        copy.y = finiteNum(L.y, 0) + bob * 0.08;
      }
    } else if (animPreset === "float") {
      copy.y = finiteNum(L.y, 0) + bob * 0.45;
      if (role === "head") copy.angle = finiteNum(L.angle, 0) + sway * 2.0;
      else if (role === "cape" || role === "hair")
        copy.angle = finiteNum(L.angle, 0) + Math.sin(t * 3.4 - 0.8) * 4.0;
    }
    return copy;
  });
  return { ...rig, layers };
}

export function sampleAnimation(
  rig: CqRig,
  clipOrName: string | CqClip,
  progressOrTime: number,
  opts?: { weight?: number; useTimeSec?: boolean },
): CqRig {
  if (!clipOrName || clipOrName === "none") return rig;
  if (typeof clipOrName === "string" && (clipOrName === "idle" || clipOrName === "float")) {
    return samplePose(rig, finiteNum(progressOrTime, 0), clipOrName);
  }
  const clip: CqClip | undefined =
    typeof clipOrName === "string"
      ? (rig.clips?.[clipOrName] ?? BUILTIN_CLIPS[clipOrName])
      : clipOrName;
  if (!clip) return rig;

  const weight = clamp(finiteNum(opts?.weight, 1), 0, 1);
  if (weight <= 0) return rig;

  let p: number;
  if (opts?.useTimeSec) {
    const dur = Math.max(0.01, finiteNum(clip.duration, 0.5));
    const rawP = finiteNum(progressOrTime, 0) / dur;
    p = clip.loop ? ((rawP % 1) + 1) % 1 : clamp(rawP, 0, 1);
  } else {
    const rawP = finiteNum(progressOrTime, 0);
    p = clip.loop ? ((rawP % 1) + 1) % 1 : clamp(rawP, 0, 1);
  }

  const layers = rig.layers.map((l) => {
    const role = resolveBoneRole(l);
    const track = clip.tracks[l.id] ?? clip.tracks[role];
    if (!track || track.length === 0) return l;

    let k0: ClipKeyframe;
    let k1: ClipKeyframe;
    let u = 0;
    const first = track[0];
    const last = track[track.length - 1];
    if (!first || !last) return l;
    if (track.length === 1 || p <= finiteNum(first.t, 0)) {
      k0 = first;
      k1 = first;
    } else if (p >= finiteNum(last.t, 1)) {
      k0 = last;
      k1 = last;
    } else {
      k0 = first;
      k1 = last;
      for (let i = 0; i < track.length - 1; i++) {
        const a = track[i];
        const b = track[i + 1];
        if (!a || !b) continue;
        const t0 = finiteNum(a.t, 0);
        const t1 = finiteNum(b.t, 1);
        if (p >= t0 && p <= t1) {
          k0 = a;
          k1 = b;
          const span = Math.max(1e-6, t1 - t0);
          u = evalEase((p - t0) / span, k1.ease ?? k0.ease);
          break;
        }
      }
    }

    const copy = { ...l };
    if (k0.dx !== undefined || k1.dx !== undefined) {
      const dx = finiteNum(k0.dx, 0) + (finiteNum(k1.dx, 0) - finiteNum(k0.dx, 0)) * u;
      copy.x += dx * weight;
    }
    if (k0.dy !== undefined || k1.dy !== undefined) {
      const dy = finiteNum(k0.dy, 0) + (finiteNum(k1.dy, 0) - finiteNum(k0.dy, 0)) * u;
      copy.y += dy * weight;
    }
    if (k0.dAngle !== undefined || k1.dAngle !== undefined) {
      const dAngle =
        finiteNum(k0.dAngle, 0) + (finiteNum(k1.dAngle, 0) - finiteNum(k0.dAngle, 0)) * u;
      copy.angle += dAngle * weight;
    }
    if (k0.scaleX !== undefined || k1.scaleX !== undefined) {
      const sx = finiteNum(k0.scaleX, 1) + (finiteNum(k1.scaleX, 1) - finiteNum(k0.scaleX, 1)) * u;
      copy.scaleX *= 1 + (sx - 1) * weight;
    }
    if (k0.scaleY !== undefined || k1.scaleY !== undefined) {
      const sy = finiteNum(k0.scaleY, 1) + (finiteNum(k1.scaleY, 1) - finiteNum(k0.scaleY, 1)) * u;
      copy.scaleY *= 1 + (sy - 1) * weight;
    }
    if (k0.opacity !== undefined || k1.opacity !== undefined) {
      const op =
        finiteNum(k0.opacity, 1) + (finiteNum(k1.opacity, 1) - finiteNum(k0.opacity, 1)) * u;
      copy.opacity = clamp(copy.opacity * (1 + (op - 1) * weight), 0, 1);
    }
    if (weight >= 0.5 && (k0.zIndex !== undefined || k1.zIndex !== undefined)) {
      const chosen = u < 0.5 && k0.zIndex !== undefined ? k0.zIndex : (k1.zIndex ?? k0.zIndex);
      if (chosen !== undefined) copy.zIndex = chosen;
    }
    return copy;
  });
  return { ...rig, layers };
}

export function createSpringState(): SpringState {
  return new Map();
}

export function stepSpringPose(
  rig: CqRig,
  springState: SpringState,
  dtSec: number,
  opts?: { vx?: number; vy?: number },
): CqRig {
  const dt = clamp(Number(dtSec) || 0.016, 0.001, 0.1);
  const extVx = Number(opts?.vx) || 0;
  const extVy = Number(opts?.vy) || 0;
  const world = resolveWorldTransforms(rig);

  const layers = rig.layers.map((l) => {
    if (!l.spring) return l;
    const cfg: SpringConfig = l.spring === true ? {} : l.spring;
    const stiffness = clamp(cfg.stiffness ?? 18, 1, 120);
    const damping = clamp(cfg.damping ?? 0.78, 0.1, 0.98);
    const maxAngle = clamp(cfg.maxAngle ?? 18, 0, 90);
    const maxOffset = clamp(cfg.maxOffset ?? 1.5, 0, 12);
    const gainAngle = cfg.gainAngle ?? 4.5;
    const gainOffset = cfg.gainOffset ?? 0.25;

    const wEntry = world.get(l.id);
    const wx = wEntry ? wEntry.mat[4] : l.x;
    const wy = wEntry ? wEntry.mat[5] : l.y;

    let st = springState.get(l.id);
    if (!st) {
      st = { prevX: wx, prevY: wy, ang: 0, angVel: 0, offX: 0, offY: 0, velX: 0, velY: 0 };
      springState.set(l.id, st);
      return l;
    }

    const vx = (wx - st.prevX) / dt + extVx;
    const vy = (wy - st.prevY) / dt + extVy;
    st.prevX = wx;
    st.prevY = wy;

    const targetAng = clamp(-vx * gainAngle, -maxAngle, maxAngle);
    const targetOx = clamp(-vx * gainOffset, -maxOffset, maxOffset);
    const targetOy = clamp(-vy * gainOffset, -maxOffset, maxOffset);

    const dampMul = damping ** (dt * 60);
    st.angVel = (st.angVel + (targetAng - st.ang) * stiffness * dt) * dampMul;
    st.ang = clamp(st.ang + st.angVel * dt, -maxAngle, maxAngle);
    st.velX = (st.velX + (targetOx - st.offX) * stiffness * dt) * dampMul;
    st.offX = clamp(st.offX + st.velX * dt, -maxOffset, maxOffset);
    st.velY = (st.velY + (targetOy - st.offY) * stiffness * dt) * dampMul;
    st.offY = clamp(st.offY + st.velY * dt, -maxOffset, maxOffset);

    return {
      ...l,
      x: l.x + st.offX,
      y: l.y + st.offY,
      angle: l.angle + st.ang,
    };
  });
  return { ...rig, layers };
}

export function sampleEffectTracks(rig: CqRig, progress: number): CqRig {
  const p = clamp(finiteNum(progress, 0), 0, 1);
  const layers = rig.layers.map((l) => {
    const anim = l.anim ?? (!l.parentId ? rig.anim : undefined);
    if (!anim) return l;
    const u = evalEase(p, anim.ease ?? "easeOutCubic");
    const copy = { ...l };
    if (anim.dx !== undefined) copy.x = finiteNum(l.x, 0) + finiteNum(anim.dx, 0) * u;
    if (anim.dy !== undefined) copy.y = finiteNum(l.y, 0) + finiteNum(anim.dy, 0) * u;
    if (anim.angleFrom !== undefined || anim.angleTo !== undefined) {
      const a0 = finiteNum(anim.angleFrom, finiteNum(l.angle, 0));
      const a1 = finiteNum(anim.angleTo, a0);
      copy.angle = a0 + (a1 - a0) * u;
    }
    if (anim.scaleFrom !== undefined || anim.scaleTo !== undefined) {
      const s0 = finiteNum(anim.scaleFrom, 1);
      const s1 = finiteNum(anim.scaleTo, s0);
      const sc = s0 + (s1 - s0) * u;
      copy.scaleX = finiteNum(l.scaleX, 1) * sc;
      copy.scaleY = finiteNum(l.scaleY, 1) * sc;
    }
    let alpha = finiteNum(l.opacity, 1);
    if (anim.alphaFrom !== undefined || anim.alphaTo !== undefined) {
      const al0 = finiteNum(anim.alphaFrom, 1);
      const al1 = finiteNum(anim.alphaTo, al0);
      alpha *= al0 + (al1 - al0) * u;
    }
    if (anim.fadeOutAfter !== undefined && p > anim.fadeOutAfter && anim.fadeOutAfter < 1) {
      alpha *= clamp(1 - (p - anim.fadeOutAfter) / (1 - anim.fadeOutAfter), 0, 1);
    }
    copy.opacity = clamp(alpha, 0, 1);
    return copy;
  });
  return { ...rig, layers };
}
