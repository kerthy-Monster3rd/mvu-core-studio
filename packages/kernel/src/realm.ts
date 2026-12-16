import type { MvuModuleManifest, RealmStateSlot, ResolvedModuleManifest } from "@mvu/protocol";
import { DEFAULT_MODULE_ORDER } from "@mvu/protocol";
import { assertJsonSerializable, deepClonePlain, deepFreeze } from "./safety.js";

/**
 * Normalizes an optional V2 manifest (or absent V1 manifest) into full defaults.
 * V1 plugins without a manifest default to:
 *   scope = "global", criticality = "critical", extractionMode = "subapi",
 *   toggleable = true, defaultEnabled = true, order = 100.
 */
export function resolveModuleManifest(manifest?: MvuModuleManifest): ResolvedModuleManifest {
  const scope = manifest?.scope ?? "global";
  const criticality = manifest?.criticality ?? "critical";
  const extractionMode = manifest?.extractionMode ?? "subapi";
  const toggleable = manifest?.toggleable ?? true;
  const defaultEnabled = manifest?.defaultEnabled ?? true;
  const rawOrder = manifest?.order;
  const order =
    typeof rawOrder === "number" && Number.isFinite(rawOrder)
      ? Math.floor(rawOrder)
      : DEFAULT_MODULE_ORDER;
  const customViewSlots = manifest?.customViewSlots ? [...manifest.customViewSlots] : [];
  const emits = manifest?.emits ? [...manifest.emits] : [];
  const listens = manifest?.listens ? [...manifest.listens] : [];

  return deepFreeze({
    scope,
    criticality,
    extractionMode,
    toggleable,
    defaultEnabled,
    order,
    ...(manifest?.displayName !== undefined ? { displayName: manifest.displayName } : {}),
    ...(manifest?.description !== undefined ? { description: manifest.description } : {}),
    customViewSlots,
    emits,
    listens,
    ...(manifest?.dicePoolSpec !== undefined ? { dicePoolSpec: manifest.dicePoolSpec } : {}),
    ...(manifest?.denoiseRules !== undefined ? { denoiseRules: manifest.denoiseRules } : {}),
  });
}

export type ModuleToggleResult =
  { readonly ok: true } | { readonly ok: false; readonly reason: string };

export interface RealmManager {
  registerModule(pluginId: string, manifest?: MvuModuleManifest): ResolvedModuleManifest;
  unregisterModule(pluginId: string): boolean;
  getManifest(pluginId: string): ResolvedModuleManifest | null;
  setModuleEnabled(pluginId: string, enabled: boolean): ModuleToggleResult;
  isModuleEnabledFlag(pluginId: string): boolean;
  isModuleActive(pluginId: string): boolean;
  enterRealm(realm: RealmStateSlot): RealmStateSlot;
  exitRealm(): void;
  getActiveRealm(): RealmStateSlot | null;
  listRealms(): readonly RealmStateSlot[];
  getOrderedActiveModuleIds(excludeIds?: ReadonlySet<string>): readonly string[];
  getSubApiExtractableModuleIds(excludeIds?: ReadonlySet<string>): readonly string[];
  getToggleSnapshot(): Readonly<Record<string, boolean>>;
  restoreToggles(toggles: Readonly<Record<string, boolean>>): void;
}

function freezeRealmSlot(realm: RealmStateSlot): RealmStateSlot {
  if (!realm.realmId || realm.realmId.trim().length === 0) {
    throw new Error("RealmStateSlot.realmId must be a non-empty string");
  }
  const check = assertJsonSerializable(realm);
  if (!check.ok) {
    throw new TypeError(
      `RealmStateSlot is not JSON-serializable at ${check.path}: ${check.detail}`,
    );
  }
  const cloned = deepClonePlain(realm) as RealmStateSlot;
  return deepFreeze(cloned);
}

/**
 * Manages Hub / Dynamic Realm scope switching and per-module hot toggling.
 * - Inactive or disabled modules contribute 0 tokens to ContextAssembler and are
 *   excluded from sub-API extraction while preserving their persisted namespaces.
 */
export function createRealmManager(): RealmManager {
  const manifests = new Map<string, ResolvedModuleManifest>();
  const enabledFlags = new Map<string, boolean>();
  const realms = new Map<string, RealmStateSlot>();
  let activeRealmId: string | null = null;

  const isModuleActive = (pluginId: string): boolean => {
    const manifest = manifests.get(pluginId);
    if (!manifest) {
      return false;
    }

    const userEnabled = enabledFlags.get(pluginId) ?? manifest.defaultEnabled;
    if (!userEnabled) {
      return false;
    }

    const activeRealm = activeRealmId !== null ? (realms.get(activeRealmId) ?? null) : null;

    if (activeRealm !== null) {
      if (activeRealm.disabledModuleIds?.includes(pluginId)) {
        return false;
      }
      if (activeRealm.enabledModuleIds?.includes(pluginId)) {
        return true;
      }
      // In an active dynamic realm: global and realm-scoped modules are active;
      // hub-scoped modules sleep (0 token) unless explicitly listed in realm.enabledModuleIds.
      return manifest.scope === "global" || manifest.scope === "realm";
    }

    // In Hub (no active dynamic realm): global and hub-scoped modules are active;
    // realm-scoped modules sleep until entering a realm.
    return manifest.scope === "global" || manifest.scope === "hub";
  };

  const getOrderedActiveModuleIds = (excludeIds?: ReadonlySet<string>): readonly string[] => {
    const active: { readonly id: string; readonly order: number }[] = [];
    for (const [id, manifest] of manifests.entries()) {
      if (excludeIds?.has(id)) {
        continue;
      }
      if (isModuleActive(id)) {
        active.push({ id, order: manifest.order });
      }
    }
    active.sort((a, b) => {
      if (a.order !== b.order) {
        return a.order - b.order;
      }
      return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
    });
    return active.map((entry) => entry.id);
  };

  return {
    registerModule(pluginId: string, manifest?: MvuModuleManifest): ResolvedModuleManifest {
      const resolved = resolveModuleManifest(manifest);
      manifests.set(pluginId, resolved);
      if (!enabledFlags.has(pluginId)) {
        enabledFlags.set(pluginId, resolved.defaultEnabled);
      }
      return resolved;
    },

    unregisterModule(pluginId: string): boolean {
      enabledFlags.delete(pluginId);
      return manifests.delete(pluginId);
    },

    getManifest(pluginId: string): ResolvedModuleManifest | null {
      return manifests.get(pluginId) ?? null;
    },

    setModuleEnabled(pluginId: string, enabled: boolean): ModuleToggleResult {
      const manifest = manifests.get(pluginId);
      if (!manifest) {
        return { ok: false, reason: `Module '${pluginId}' is not registered` };
      }
      if (!enabled && !manifest.toggleable) {
        return {
          ok: false,
          reason: `Module '${pluginId}' is non-toggleable and cannot be disabled`,
        };
      }
      enabledFlags.set(pluginId, enabled);
      return { ok: true };
    },

    isModuleEnabledFlag(pluginId: string): boolean {
      const manifest = manifests.get(pluginId);
      if (!manifest) {
        return false;
      }
      return enabledFlags.get(pluginId) ?? manifest.defaultEnabled;
    },

    isModuleActive,

    enterRealm(realm: RealmStateSlot): RealmStateSlot {
      const frozen = freezeRealmSlot(realm);
      realms.set(frozen.realmId, frozen);
      activeRealmId = frozen.kind === "hub" ? null : frozen.realmId;
      return frozen;
    },

    exitRealm(): void {
      activeRealmId = null;
    },

    getActiveRealm(): RealmStateSlot | null {
      if (activeRealmId === null) {
        return null;
      }
      return realms.get(activeRealmId) ?? null;
    },

    listRealms(): readonly RealmStateSlot[] {
      return [...realms.values()];
    },

    getOrderedActiveModuleIds,

    getSubApiExtractableModuleIds(excludeIds?: ReadonlySet<string>): readonly string[] {
      return getOrderedActiveModuleIds(excludeIds).filter((id) => {
        const manifest = manifests.get(id);
        return manifest !== undefined && manifest.extractionMode !== "none";
      });
    },

    getToggleSnapshot(): Readonly<Record<string, boolean>> {
      const snapshot: Record<string, boolean> = {};
      const sortedIds = [...manifests.keys()].sort();
      for (const id of sortedIds) {
        snapshot[id] = enabledFlags.get(id) ?? manifests.get(id)?.defaultEnabled ?? true;
      }
      return deepFreeze(snapshot);
    },

    restoreToggles(toggles: Readonly<Record<string, boolean>>): void {
      for (const [pluginId, enabled] of Object.entries(toggles)) {
        const manifest = manifests.get(pluginId);
        if (!manifest) {
          continue;
        }
        if (!enabled && !manifest.toggleable) {
          enabledFlags.set(pluginId, true);
          continue;
        }
        enabledFlags.set(pluginId, Boolean(enabled));
      }
    },
  };
}

export interface PluginEventGraphNode {
  readonly id: string;
  readonly manifest?: MvuModuleManifest;
}

export interface PluginEventGraphReport {
  readonly ok: boolean;
  readonly orphanEvents: readonly { readonly pluginId: string; readonly eventType: string }[];
  readonly cycles: readonly (readonly string[])[];
}

/**
 * Statically inspects declared `emits` / `listens` metadata across registered
 * plugins to detect orphan emitted events (no listener) and potential cycles.
 */
export function validatePluginEventGraph(
  plugins: readonly PluginEventGraphNode[],
): PluginEventGraphReport {
  const listenersByEvent = new Map<string, string[]>();
  const emittedByPlugin = new Map<string, readonly string[]>();

  for (const p of plugins) {
    const resolved = resolveModuleManifest(p.manifest);
    emittedByPlugin.set(p.id, resolved.emits);
    for (const ev of resolved.listens) {
      const list = listenersByEvent.get(ev) ?? [];
      list.push(p.id);
      listenersByEvent.set(ev, list);
    }
  }

  const orphanEvents: Array<{ readonly pluginId: string; readonly eventType: string }> = [];
  const adj = new Map<string, Set<string>>();

  for (const [pluginId, emits] of emittedByPlugin.entries()) {
    const targets = new Set<string>();
    for (const ev of emits) {
      const listeners = listenersByEvent.get(ev) ?? [];
      const externalListeners = listeners.filter((id) => id !== pluginId);
      if (listeners.length === 0) {
        orphanEvents.push({ pluginId, eventType: ev });
      }
      for (const target of externalListeners) {
        targets.add(target);
      }
    }
    adj.set(pluginId, targets);
  }

  const cycles: string[][] = [];
  const state = new Map<string, 0 | 1 | 2>();
  const stack: string[] = [];

  const dfs = (u: string): void => {
    state.set(u, 1);
    stack.push(u);
    for (const v of adj.get(u) ?? []) {
      const st = state.get(v) ?? 0;
      if (st === 1) {
        const idx = stack.indexOf(v);
        if (idx >= 0) {
          cycles.push([...stack.slice(idx), v]);
        }
      } else if (st === 0) {
        dfs(v);
      }
    }
    stack.pop();
    state.set(u, 2);
  };

  for (const p of plugins) {
    if ((state.get(p.id) ?? 0) === 0) {
      dfs(p.id);
    }
  }

  return deepFreeze({
    ok: orphanEvents.length === 0 && cycles.length === 0,
    orphanEvents,
    cycles,
  });
}
