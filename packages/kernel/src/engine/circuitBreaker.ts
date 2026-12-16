import type { PluginCircuitState } from "@mvu/protocol";
import { deepFreeze } from "../safety.js";

interface MutableCircuitTracker {
  consecutiveFailures: number;
  status: "healthy" | "degraded" | "circuit_open";
  lastError?: string;
  trippedAtMs?: number;
}

export interface CircuitBreakerRegistry {
  readonly register: (pluginId: string) => void;
  readonly unregister: (pluginId: string) => void;
  readonly isOpen: (pluginId: string) => boolean;
  readonly getOpenSet: () => ReadonlySet<string>;
  readonly recordFailure: (pluginId: string, message: string, nowMs: number) => void;
  readonly recordSuccess: (pluginId: string) => void;
  readonly reset: (pluginId: string) => boolean;
  readonly snapshot: () => Readonly<Record<string, PluginCircuitState>>;
}

export function createCircuitBreakerRegistry(threshold: number): CircuitBreakerRegistry {
  if (!Number.isInteger(threshold) || threshold < 1) {
    throw new RangeError("circuitBreakerThreshold must be a positive integer");
  }

  const circuits = new Map<string, MutableCircuitTracker>();

  return {
    register(pluginId: string): void {
      circuits.set(pluginId, {
        consecutiveFailures: 0,
        status: "healthy",
      });
    },

    unregister(pluginId: string): void {
      circuits.delete(pluginId);
    },

    isOpen(pluginId: string): boolean {
      return circuits.get(pluginId)?.status === "circuit_open";
    },

    getOpenSet(): ReadonlySet<string> {
      const open = new Set<string>();
      for (const [id, tracker] of circuits.entries()) {
        if (tracker.status === "circuit_open") {
          open.add(id);
        }
      }
      return open;
    },

    recordFailure(pluginId: string, message: string, nowMs: number): void {
      const tracker = circuits.get(pluginId);
      if (!tracker) {
        return;
      }
      tracker.consecutiveFailures += 1;
      tracker.lastError = message;
      if (tracker.consecutiveFailures >= threshold) {
        tracker.status = "circuit_open";
        tracker.trippedAtMs = nowMs;
      } else {
        tracker.status = "degraded";
      }
    },

    recordSuccess(pluginId: string): void {
      const tracker = circuits.get(pluginId);
      if (!tracker) {
        return;
      }
      tracker.consecutiveFailures = 0;
      tracker.status = "healthy";
      delete tracker.lastError;
      delete tracker.trippedAtMs;
    },

    reset(pluginId: string): boolean {
      const tracker = circuits.get(pluginId);
      if (!tracker) {
        return false;
      }
      tracker.consecutiveFailures = 0;
      tracker.status = "healthy";
      delete tracker.lastError;
      delete tracker.trippedAtMs;
      return true;
    },

    snapshot(): Readonly<Record<string, PluginCircuitState>> {
      const out: Record<string, PluginCircuitState> = {};
      for (const [pluginId, tracker] of circuits.entries()) {
        out[pluginId] = deepFreeze({
          pluginId,
          consecutiveFailures: tracker.consecutiveFailures,
          threshold,
          status: tracker.status,
          ...(tracker.lastError !== undefined ? { lastError: tracker.lastError } : {}),
          ...(tracker.trippedAtMs !== undefined ? { trippedAtMs: tracker.trippedAtMs } : {}),
        });
      }
      return deepFreeze(out);
    },
  };
}
