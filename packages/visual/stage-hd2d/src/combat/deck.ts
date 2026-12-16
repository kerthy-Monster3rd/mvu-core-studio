/**
 * CombatRendererModule — Non-repeating combat recipe deck generator.
 */
import type { WorldAdapterRegistry } from "@mvu/pixel-core";
import type { StageCanvasKernel } from "../types.js";
import {
  ALL_AFTERMATH,
  ALL_CADENCE,
  ALL_IMPACT,
  ALL_MAT,
  ALL_MOD,
  ALL_WINDUP,
  COMBAT_CADENCE_PROFILES,
  COMBAT_LABELS,
  DEFAULT_CADENCE,
  OFFENSE_TRAJ,
  TRAJ_FAMILY,
  filterAllowed,
} from "./constants.js";
import type {
  CombatAtomicBeat,
  CombatDeckSummary,
  CombatNonRepeatingDeck,
  CombatParserLike,
  CombatRecipe,
  CombatRecipeLock,
} from "./types.js";

export interface CombatDeckDeps {
  readonly kernel: StageCanvasKernel;
  readonly parser: CombatParserLike;
  readonly worldAdapters: WorldAdapterRegistry;
}

export function createCombatDeckHelper(deps: CombatDeckDeps) {
  const { kernel: K, parser: P, worldAdapters: WA } = deps;

  function createNonRepeatingDeck(
    activePackIds: readonly string[],
    seed: number,
    externalUsedSet?: Set<string> | null,
  ): CombatNonRepeatingDeck {
    const composed = WA.composeEnvelope(activePackIds);
    const worldDomain = composed.hasFantasy ? "fantasy" : "realistic";
    const sceneUsedPrimary = new Set<string>();
    const sceneUsedFull = new Set<string>();
    const sceneUsedVariantByWeapon = new Map<string, Set<string>>();
    const persistentUsed = externalUsedSet instanceof Set ? externalUsedSet : new Set<string>();
    let lastSig: string | null = null;
    let deckCycles = 0;

    function shuffle<T>(arr: readonly T[], rng: () => number): T[] {
      const out = [...arr];
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        const tmp = out[i];
        const swapVal = out[j];
        if (tmp !== undefined && swapVal !== undefined) {
          out[i] = swapVal;
          out[j] = tmp;
        }
      }
      return out;
    }

    function draw(
      beat: CombatAtomicBeat,
      chaosMix?: boolean,
      recipeLock?: CombatRecipeLock | null,
    ): CombatRecipe {
      const rng = K.makeRng((beat.beatSeed ^ seed ^ 0x9e3779b1) >>> 0);
      const lock: CombatRecipeLock = recipeLock && typeof recipeLock === "object" ? recipeLock : {};
      const env = chaosMix ? null : composed;
      const matAllowed: readonly string[] =
        env?.allowedMaterials && env.allowedMaterials.length > 0 ? env.allowedMaterials : ALL_MAT;

      let wPool: string[];
      let tPool: string[];
      let mPool: string[];
      let cPool: string[];
      let iPool: string[];
      let aPool: string[];
      let modPool: string[];

      if (beat.isDotTick) {
        wPool = ["aura_ring", "converge"];
        tPool = ["point_burst"];
        mPool = [
          beat.toneKey === "GREEN"
            ? "caustic_mist"
            : worldDomain === "fantasy"
              ? "thermal_flame"
              : "thermal_smoke",
        ];
        cPool = ["snap"];
        iPool = [beat.toneKey === "GREEN" ? "toxic_bloom" : "flame_spire"];
        aPool = [beat.toneKey === "GREEN" ? "acid_drip" : "embers_smoke"];
        modPool = ["std", "low_sweep"];
      } else if (beat.isSelf || beat.isAssist) {
        wPool = ["aura_ring", "converge"];
        tPool = [beat.baseTrajectory];
        mPool = [beat.baseMaterial];
        cPool = [beat.baseCadence || "standard"];
        iPool = ["none"];
        aPool = ["crystal_shards", "shock_motes"];
        modPool = ["std"];
      } else if (beat.isControl) {
        wPool = ["reticle_lock", "pulse_charge"];
        tPool = [beat.baseTrajectory === "tether_lash" ? "tether_lash" : "status_seal"];
        mPool = [beat.baseMaterial];
        cPool = ["snap"];
        iPool = ["shock_ring"];
        aPool = ["shock_motes", "sparks_chips"];
        modPool = ["std", "low_sweep"];
      } else if (chaosMix) {
        wPool = [...ALL_WINDUP];
        tPool = [...OFFENSE_TRAJ];
        mPool = [...matAllowed];
        cPool = [...ALL_CADENCE];
        iPool = [...ALL_IMPACT];
        aPool = [...ALL_AFTERMATH];
        modPool = [...ALL_MOD];
      } else {
        const baseT = beat.baseTrajectory || "close_slash";
        const baseM = matAllowed.includes(beat.baseMaterial)
          ? beat.baseMaterial
          : (matAllowed[0] ?? "steel");
        const wMap: Readonly<Record<string, readonly string[]>> = {
          close_slash: ["stance_brace", "converge"],
          cross_slash: ["stance_brace", "pulse_charge"],
          linear_thrust: ["stance_brace", "reticle_lock"],
          rapier_thrust: ["stance_brace", "pulse_charge"],
          point_burst: ["stance_brace", "converge"],
          arrow_shot: ["reticle_lock", "pulse_charge"],
          crossbow_bolt: ["reticle_lock", "converge"],
          ballistic_scatter: ["reticle_lock", "stance_brace"],
          arcane_bolt: ["converge", "aura_ring"],
          arrow_volley: ["sky_rift", "reticle_lock"],
          multi_beam: ["converge", "sky_rift"],
          arc_lob: ["converge", "sky_rift"],
          hammer_smash: ["converge", "stance_brace"],
          sky_drop: ["sky_rift", "stance_brace"],
          chain_zigzag: ["pulse_charge", "sky_rift"],
          tether_lash: ["stance_brace", "pulse_charge"],
          shadow_rend: ["pulse_charge", "stance_brace"],
        };
        const iMap: Readonly<Record<string, readonly string[]>> = {
          steel: ["cross_star", "shock_ring"],
          kinetic_shock: ["shock_ring", "cross_star"],
          thermal_smoke: ["flame_spire", "shock_ring"],
          thermal_flame: ["flame_spire", "cross_star"],
          cryo_shard: ["prism_shatter", "cross_star"],
          voltaic_arc: ["arc_web", "shock_ring"],
          caustic_mist: ["toxic_bloom", "shock_ring"],
          holy_light: ["cross_star", "prism_shatter"],
          shadow_void: ["shadow_rift", "arc_web"],
        };
        const aMap: Readonly<Record<string, readonly string[]>> = {
          steel: ["sparks_chips", "dust_debris"],
          kinetic_shock: ["dust_debris", "shock_motes"],
          thermal_smoke: ["embers_smoke", "dust_debris"],
          thermal_flame: ["embers_smoke", "sparks_chips"],
          cryo_shard: ["crystal_shards", "dust_debris"],
          voltaic_arc: ["sparks_chips", "shock_motes"],
          caustic_mist: ["acid_drip", "embers_smoke"],
          holy_light: ["crystal_shards", "sparks_chips"],
          shadow_void: ["shock_motes", "embers_smoke"],
        };
        wPool = filterAllowed(wMap[baseT] ?? ALL_WINDUP, env?.allowedWindups, [
          "converge",
          "stance_brace",
        ]);
        tPool = filterAllowed(TRAJ_FAMILY[baseT] ?? [baseT], env?.allowedTrajectories, [baseT]);
        mPool = [baseM];
        cPool = beat.baseCadence
          ? [beat.baseCadence, ...(beat.baseCadence === "snap" ? ["standard"] : ["snap"])]
          : ["standard", "snap"];
        iPool = filterAllowed(iMap[baseM] ?? ALL_IMPACT, env?.allowedImpacts, [
          "cross_star",
          "shock_ring",
        ]);
        aPool = filterAllowed(aMap[baseM] ?? ALL_AFTERMATH, env?.allowedAftermaths, [
          "sparks_chips",
          "dust_debris",
        ]);
        modPool =
          beat.orthoTags?.mech === "连击"
            ? ["double_echo", "std", "low_sweep", "high_drop"]
            : [...ALL_MOD];
      }

      const lockedVarMeta = lock.weaponVariant
        ? P.findWeaponVariantOwner(lock.weaponVariant)
        : null;
      if (lockedVarMeta && !lock.trajectory) {
        const ownerArch = P.WEAPON_ARCHETYPES[lockedVarMeta.weaponKey];
        if (ownerArch && COMBAT_LABELS.trajectory[ownerArch.trajectory]) {
          tPool = [ownerArch.trajectory];
        }
      }
      if (lock.windup && COMBAT_LABELS.windup[lock.windup]) wPool = [lock.windup];
      if (
        lock.trajectory &&
        (COMBAT_LABELS.trajectory[lock.trajectory] || WA.getCustomTrajectory(lock.trajectory))
      ) {
        tPool = [lock.trajectory];
      }
      if (
        lock.material &&
        (COMBAT_LABELS.material[lock.material] || WA.getCustomMaterial(lock.material))
      ) {
        mPool = [lock.material];
      }
      if (lock.cadence && COMBAT_CADENCE_PROFILES[lock.cadence]) cPool = [lock.cadence];
      if (lock.impact && COMBAT_LABELS.impact[lock.impact]) iPool = [lock.impact];
      if (lock.aftermath && COMBAT_LABELS.aftermath[lock.aftermath]) aPool = [lock.aftermath];
      if (lock.modifier && COMBAT_LABELS.modifier[lock.modifier]) modPool = [lock.modifier];

      interface PrimaryCombo {
        readonly t: string;
        readonly m: string;
        readonly c: string;
        readonly im: string;
        readonly md: string;
        readonly sig: string;
      }

      const primaryCombos: PrimaryCombo[] = [];
      for (const t of tPool) {
        for (const m of mPool) {
          for (const c of cPool) {
            for (const im of iPool) {
              for (const md of modPool) {
                primaryCombos.push({ t, m, c, im, md, sig: `${t}|${m}|${c}|${im}|${md}` });
              }
            }
          }
        }
      }
      const deck = shuffle(primaryCombos, rng);

      let chosen = deck.find(
        (x) => !sceneUsedPrimary.has(x.sig) && !persistentUsed.has(x.sig) && x.sig !== lastSig,
      );
      if (!chosen) chosen = deck.find((x) => !sceneUsedPrimary.has(x.sig) && x.sig !== lastSig);
      if (!chosen) {
        deckCycles++;
        chosen = deck.find((x) => x.sig !== lastSig) ?? deck[0];
      }
      const picked: PrimaryCombo = chosen ?? {
        t: "close_slash",
        m: "steel",
        c: "standard",
        im: "cross_star",
        md: "std",
        sig: "close_slash|steel|standard|cross_star|std",
      };

      const shW = shuffle(wPool, rng);
      const shA = shuffle(aPool, rng);
      let windup = shW[0] ?? "converge";
      let aftermath = shA[0] ?? "sparks_chips";
      for (const w of shW) {
        let found = false;
        for (const a of shA) {
          const fSig = `${w}|${picked.sig}|${a}`;
          if (!sceneUsedFull.has(fSig)) {
            windup = w;
            aftermath = a;
            found = true;
            break;
          }
        }
        if (found) break;
      }

      const isUniqueInScene = !sceneUsedPrimary.has(picked.sig);
      sceneUsedPrimary.add(picked.sig);
      sceneUsedFull.add(`${windup}|${picked.sig}|${aftermath}`);
      persistentUsed.add(picked.sig);
      lastSig = picked.sig;

      const cadence = COMBAT_CADENCE_PROFILES[picked.c] ?? DEFAULT_CADENCE;
      const shieldStyle: "dome" | "bulwark" =
        beat.weaponKey === "shield_ward" || (worldDomain === "fantasy" && (beat.beatSeed & 1) === 1)
          ? "dome"
          : "bulwark";
      const effWeaponKey = lockedVarMeta ? lockedVarMeta.weaponKey : beat.weaponKey;
      let resolvedVariantId = lockedVarMeta ? lockedVarMeta.id : beat.weaponVariant || "";
      let resolvedVariantLabel = lockedVarMeta
        ? lockedVarMeta.label
        : beat.weaponVariantLabel || "";
      const vList = P.WEAPON_VARIANTS?.[effWeaponKey];
      if (!lockedVarMeta && !beat.weaponVariantExplicit && vList && vList.length > 0) {
        let usedV = sceneUsedVariantByWeapon.get(effWeaponKey);
        if (!usedV) {
          usedV = new Set<string>();
          sceneUsedVariantByWeapon.set(effWeaponKey, usedV);
        }
        const shV = shuffle(vList, rng);
        const pickV = shV.find((v) => !usedV.has(v.id)) ?? shV[0];
        if (pickV) {
          resolvedVariantId = pickV.id;
          resolvedVariantLabel = pickV.label;
          usedV.add(pickV.id);
        }
      } else if (resolvedVariantId && effWeaponKey) {
        let usedV = sceneUsedVariantByWeapon.get(effWeaponKey);
        if (!usedV) {
          usedV = new Set<string>();
          sceneUsedVariantByWeapon.set(effWeaponKey, usedV);
        }
        usedV.add(resolvedVariantId);
      }

      return {
        windup,
        trajectory: picked.t,
        material: picked.m,
        cadenceKey: picked.c,
        cadence,
        impact: picked.im,
        aftermath,
        modifier: picked.md,
        shieldStyle,
        weaponKeyOverride: lockedVarMeta ? lockedVarMeta.weaponKey : "",
        weaponVariant: resolvedVariantId,
        weaponVariantLabel: resolvedVariantLabel,
        deckMeta: {
          primarySig: picked.sig,
          uniqueInScene: isUniqueInScene,
          primaryPoolSize: deck.length,
          deckCycles,
        },
        labels: {
          windup: COMBAT_LABELS.windup[windup] ?? windup,
          trajectory:
            COMBAT_LABELS.trajectory[picked.t] ??
            WA.getCustomTrajectory(picked.t)?.label ??
            picked.t,
          material:
            COMBAT_LABELS.material[picked.m] ?? WA.getCustomMaterial(picked.m)?.label ?? picked.m,
          cadence: cadence.label,
          impact: COMBAT_LABELS.impact[picked.im] ?? picked.im,
          aftermath: COMBAT_LABELS.aftermath[aftermath] ?? aftermath,
          modifier: COMBAT_LABELS.modifier[picked.md] ?? picked.md,
          weaponVariant: resolvedVariantLabel,
        },
      };
    }

    return {
      draw,
      getSummary: (): CombatDeckSummary => ({
        sceneUniquePrimary: sceneUsedPrimary.size,
        sceneUniqueFull: sceneUsedFull.size,
        persistentDrawn: persistentUsed.size,
        deckCycles,
      }),
    };
  }

  return {
    createNonRepeatingDeck,
  };
}

export type CombatDeckHelper = ReturnType<typeof createCombatDeckHelper>;
