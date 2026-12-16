import { stripCampSuffix } from "@mvu/pixel-core";
import type { Hd2dPalette, HumanRigDna, ToneKey, WorldAdapterRegistry } from "@mvu/pixel-core";
import type {
  CharacterRenderer,
  CharacterRigFrameState,
  CharacterSafeRect,
} from "./characterRenderer.js";
import type { SpriteBankAdapter, SpriteTokenEntry, StageCanvasKernel } from "./types.js";

/* ==================== L2 · MVU_NONCOMBAT_ACTOR_HELPER (v1.0.0 · 软接入骨架与木牌银行) ==================== */

export type ActorPose = "idle" | "walk" | "cast" | "victory" | "hurt";

export interface ActorTokenDrawOpts {
  readonly name?: string;
  readonly cx?: number;
  readonly cy?: number;
  readonly scale?: number;
  readonly facing?: 1 | -1;
  readonly pose?: ActorPose | string;
  readonly tSec?: number;
  readonly pal?: Hd2dPalette;
  readonly toneKey?: ToneKey | string;
  readonly archetype?: string;
  readonly role?: string;
  readonly camp?: string;
  readonly seed?: number;
  readonly scopeId?: string;
  readonly maxDrawW?: number;
  readonly maxDrawH?: number;
  readonly hdMain?: boolean;
  readonly renderP?: number;
  readonly integerSnap?: boolean;
  readonly safeRect?: CharacterSafeRect | null;
  readonly cqColorMode?: string;
}

export interface ActorTokenDrawResult {
  readonly used: "none" | "sprite_bank_rig" | "cq_proc_rig" | "portrait20_fallback";
  readonly scopeId?: string;
}

export interface NoncombatActorHelper {
  resolveActiveScopeId(): string;
  resolveBankEntry(name: string, scopeId?: string): SpriteTokenEntry | null;
  drawActorToken(
    ctx: CanvasRenderingContext2D | null,
    opts?: ActorTokenDrawOpts,
  ): ActorTokenDrawResult;
}

export function resolveActiveScopeId(worldAdapters: WorldAdapterRegistry): string {
  try {
    const ids = worldAdapters.getEnabledPackIds();
    if (Array.isArray(ids) && ids.length > 0 && ids[0]) return String(ids[0]);
  } catch {
    // ignore adapter lookup error
  }
  return "";
}

export function resolveBankEntry(
  name: string,
  scopeId: string,
  worldAdapters: WorldAdapterRegistry,
  spriteBank?: SpriteBankAdapter | null,
): SpriteTokenEntry | null {
  if (!spriteBank) return null;
  try {
    const rawName = String(name || "").trim();
    const cleanName = stripCampSuffix(rawName) || rawName;
    if (!rawName && !cleanName) return null;
    const activeScope = scopeId || resolveActiveScopeId(worldAdapters);
    const names =
      cleanName && cleanName !== rawName ? [cleanName, rawName] : [cleanName || rawName];

    if (typeof spriteBank.getSpriteToken === "function") {
      if (activeScope) {
        for (const n of names) {
          const hit = spriteBank.getSpriteToken(`${activeScope}::${n}`);
          if (hit) return hit;
        }
      }
      for (const n of names) {
        const hit = spriteBank.getSpriteToken(n);
        if (hit) return hit;
      }
    }

    const list = spriteBank.listSpriteTokens();
    if (!Array.isArray(list) || list.length === 0) return null;

    const matchEntry = (candidate: string): SpriteTokenEntry | null => {
      for (const item of list) {
        if (item.id === candidate || item.name === candidate) return item;
        if (Array.isArray(item.aliases) && item.aliases.includes(candidate)) return item;
      }
      return null;
    };

    if (activeScope) {
      for (const n of names) {
        const hit = matchEntry(`${activeScope}::${n}`);
        if (hit) return hit;
      }
    }
    for (const n of names) {
      const hit = matchEntry(n);
      if (hit) return hit;
    }
    return null;
  } catch {
    return null;
  }
}

export function createNoncombatActorHelper(
  kernel: StageCanvasKernel,
  worldAdapters: WorldAdapterRegistry,
  spriteBank?: SpriteBankAdapter | null,
  characterRenderer?: Pick<CharacterRenderer, "drawRigOnMainCtx"> | null,
): NoncombatActorHelper {
  function resolveScope(): string {
    return resolveActiveScopeId(worldAdapters);
  }

  function resolveEntry(name: string, scopeId = ""): SpriteTokenEntry | null {
    return resolveBankEntry(name, scopeId, worldAdapters, spriteBank);
  }

  function drawActorToken(
    ctx: CanvasRenderingContext2D | null,
    opts: ActorTokenDrawOpts = {},
  ): ActorTokenDrawResult {
    if (!ctx) return { used: "none" };
    const name = String(opts.name || "Hero").trim();
    const cx = Math.round(opts.cx ?? 48);
    const cy = Math.round(opts.cy ?? 60);
    const scale = Math.max(1, Number(opts.scale || 1));
    const facing: 1 | -1 = opts.facing === -1 ? -1 : 1;
    const pose = String(opts.pose || "idle");
    const tSec = Number(opts.tSec || 0);
    const pal = opts.pal || kernel.getPal();
    const toneKey = opts.toneKey || "GOLD";
    const tone = kernel.getTone(pal, toneKey);
    const archetype = String(opts.archetype || "human");
    const seed = Number(opts.seed || kernel.hash32(name));
    const scopeId = opts.scopeId || resolveScope();

    const maxDrawW = Math.round((opts.maxDrawW || 30) * scale);
    const maxDrawH = Math.round((opts.maxDrawH || 32) * scale);
    const isHdMain = Boolean(opts.hdMain) || maxDrawH >= 44;
    const renderP = Math.max(1, Math.round(opts.renderP || (isHdMain ? 4 : 2)));
    const integerSnap = opts.integerSnap !== undefined ? Boolean(opts.integerSnap) : isHdMain;
    const safeRect = opts.safeRect || null;
    const bobAmp = isHdMain ? 2 : 1;
    const bob =
      pose === "victory"
        ? -Math.round(Math.abs(Math.sin(tSec * 7.5)) * 3 * bobAmp)
        : pose === "walk"
          ? -Math.round(Math.abs(Math.sin(tSec * 9.0)) * 1.5 * bobAmp)
          : 0;
    const jitter = pose === "hurt" ? Math.round(Math.sin(tSec * 18) * 2 * bobAmp) : 0;
    const phaseMap: Record<string, string> = {
      idle: "idle",
      walk: "idle",
      cast: "attack",
      victory: "float",
      hurt: "hit",
    };
    const mappedPhase = phaseMap[pose] || "idle";

    const bankHit = resolveEntry(name, scopeId);

    // 1) 驱动 CQPixelEngine 真实骨骼姿态（优先复用木牌 rig，否则程序化中性剪影）
    if (characterRenderer) {
      try {
        const dna: HumanRigDna = {
          seed,
          archetype,
          arch: archetype,
          poseState: pose === "victory" ? "float" : "stand",
        };
        const frameState: CharacterRigFrameState = {
          tSec,
          phase: mappedPhase,
          breath: Math.sin(tSec * 4.2) > 0,
          strikeKick: pose === "cast" ? 0.65 : 0,
          landSquash: 0,
          animPreset: pose === "victory" ? "float" : "idle",
        };
        characterRenderer.drawRigOnMainCtx(
          ctx,
          dna,
          cx + jitter,
          cy + bob,
          pal,
          tone,
          toneKey,
          frameState,
          {
            customRig: bankHit && bankHit.rig ? bankHit.rig : null,
            maxDrawW,
            maxDrawH,
            renderP,
            integerSnap,
            safeRect,
            flipX: facing === -1,
            outlineMode: "cq02",
            cqColorMode: opts.cqColorMode || (isHdMain ? "cq_orig" : "mvu"),
            hitFlash: pose === "hurt" && Math.sin(tSec * 24) > 0.4,
          },
        );
        return { used: bankHit && bankHit.rig ? "sprite_bank_rig" : "cq_proc_rig", scopeId };
      } catch {
        // fall through to portrait20 fallback
      }
    }

    // 2) 零硬依赖降级：使用内核 20x20 木刻像素头像 + 2.5D 底座（高清主画布自动 2x 整数缩放）
    const pxMul = isHdMain
      ? Math.max(1, Math.min(3, Math.floor(Math.min(maxDrawW, maxDrawH) / 26) || 2))
      : 1;
    const size = 20;
    const cardW = (size + 6) * pxMul;
    const cardH = (size + 8) * pxMul;
    let drawCx = cx + jitter;
    let drawCy = cy + bob;
    if (safeRect && kernel.isObj(safeRect)) {
      const sx0 = Number.isFinite(Number(safeRect.x0)) ? Number(safeRect.x0) : 0;
      const sy0 = Number.isFinite(Number(safeRect.y0)) ? Number(safeRect.y0) : 0;
      const sx1 = Number.isFinite(Number(safeRect.x1)) ? Number(safeRect.x1) : sx0 + cardW;
      const sy1 = Number.isFinite(Number(safeRect.y1)) ? Number(safeRect.y1) : sy0 + cardH;
      drawCx = kernel.clamp(
        drawCx,
        sx0 + Math.ceil(cardW * 0.5),
        Math.max(sx0 + Math.ceil(cardW * 0.5), sx1 - Math.ceil(cardW * 0.5)),
      );
      drawCy = kernel.clamp(
        drawCy,
        sy0 + Math.ceil(cardH * 0.85),
        Math.max(sy0 + Math.ceil(cardH * 0.85), sy1),
      );
    }
    const ox = Math.round(drawCx / pxMul - size / 2);
    const oy = Math.round(drawCy / pxMul - size * 0.82);
    const h = (Number(seed) || 1) >>> 0;
    const pGenes = {
      shoulder: h % 8,
      head: (h >>> 3) % 12,
      glint: (h >>> 7) % 7,
      prop: (h >>> 10) % 6,
    };

    ctx.save();
    ctx.imageSmoothingEnabled = false;
    if (pxMul !== 1) ctx.scale(pxMul, pxMul);
    kernel.drawBeveledCard(ctx, ox - 3, oy - 3, size + 6, size + 8, pal, tone, {
      active: pose === "victory",
    });
    kernel.drawPortrait20(
      ctx,
      pGenes,
      ox,
      oy,
      facing === -1,
      pal,
      tone,
      { breath: Math.sin(tSec * 4.2) > 0 },
      archetype,
    );
    ctx.restore();
    return { used: "portrait20_fallback", scopeId };
  }

  return {
    resolveActiveScopeId: resolveScope,
    resolveBankEntry: resolveEntry,
    drawActorToken,
  };
}
