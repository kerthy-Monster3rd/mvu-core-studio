export type SerializationFailureReason =
  | "NON_FINITE_NUMBER"
  | "BIGINT"
  | "SYMBOL"
  | "FUNCTION"
  | "UNDEFINED_VALUE"
  | "CIRCULAR_REFERENCE"
  | "UNSUPPORTED_OBJECT"
  | "MAX_DEPTH_EXCEEDED";

export type SerializationCheckResult =
  | { readonly ok: true }
  | {
      readonly ok: false;
      readonly reason: SerializationFailureReason;
      readonly path: string;
      readonly detail: string;
    };

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto: unknown = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * Strict JSON-serializability validator.
 * Rejects NaN, Infinity, -Infinity, BigInt, Symbol, Function, undefined values,
 * circular references, non-plain objects (Date/Map/Set/RegExp/class instances),
 * and excessive nesting depth.
 */
export function assertJsonSerializable(
  value: unknown,
  maxDepth = 32
): SerializationCheckResult {
  const activeStack = new Set<object>();

  const inspect = (
    current: unknown,
    path: string,
    depth: number
  ): SerializationCheckResult => {
    if (depth > maxDepth) {
      return {
        ok: false,
        reason: "MAX_DEPTH_EXCEEDED",
        path,
        detail: `Nesting depth exceeded limit (${maxDepth})`
      };
    }

    if (current === null) {
      return { ok: true };
    }

    const kind = typeof current;
    if (kind === "string" || kind === "boolean") {
      return { ok: true };
    }
    if (kind === "number") {
      if (!Number.isFinite(current)) {
        return {
          ok: false,
          reason: "NON_FINITE_NUMBER",
          path,
          detail: `Non-finite number (${String(current)}) is not allowed`
        };
      }
      return { ok: true };
    }
    if (kind === "bigint") {
      return {
        ok: false,
        reason: "BIGINT",
        path,
        detail: "BigInt values are not JSON-serializable"
      };
    }
    if (kind === "symbol") {
      return {
        ok: false,
        reason: "SYMBOL",
        path,
        detail: "Symbol values are not JSON-serializable"
      };
    }
    if (kind === "function") {
      return {
        ok: false,
        reason: "FUNCTION",
        path,
        detail: "Function values are not JSON-serializable"
      };
    }
    if (kind === "undefined") {
      return {
        ok: false,
        reason: "UNDEFINED_VALUE",
        path,
        detail: "Undefined values are not permitted in persisted state"
      };
    }

    if (typeof current === "object" && current !== null) {
      if (activeStack.has(current)) {
        return {
          ok: false,
          reason: "CIRCULAR_REFERENCE",
          path,
          detail: "Circular reference detected"
        };
      }

      if (Array.isArray(current)) {
        activeStack.add(current);
        for (let i = 0; i < current.length; i++) {
          const entryCheck = inspect(current[i], `${path}[${i}]`, depth + 1);
          if (!entryCheck.ok) {
            activeStack.delete(current);
            return entryCheck;
          }
        }
        activeStack.delete(current);
        return { ok: true };
      }

      if (!isPlainObject(current)) {
        return {
          ok: false,
          reason: "UNSUPPORTED_OBJECT",
          path,
          detail: "Only plain JSON objects and arrays are allowed"
        };
      }

      activeStack.add(current);
      const keys = Object.keys(current);
      for (const key of keys) {
        const propCheck = inspect(current[key], `${path}.${key}`, depth + 1);
        if (!propCheck.ok) {
          activeStack.delete(current);
          return propCheck;
        }
      }
      activeStack.delete(current);
      return { ok: true };
    }

    return {
      ok: false,
      reason: "UNSUPPORTED_OBJECT",
      path,
      detail: "Unsupported value type"
    };
  };

  return inspect(value, "$", 0);
}

/**
 * Recursively freezes plain objects and arrays to block in-place mutation.
 */
export function deepFreeze<T>(value: T): T {
  const seen = new Set<object>();

  const freezeRec = (target: unknown): void => {
    if (typeof target !== "object" || target === null) {
      return;
    }
    if (seen.has(target)) {
      return;
    }
    seen.add(target);

    if (Array.isArray(target)) {
      for (const item of target) {
        freezeRec(item);
      }
      Object.freeze(target);
      return;
    }

    if (isPlainObject(target)) {
      for (const key of Object.keys(target)) {
        freezeRec(target[key]);
      }
      Object.freeze(target);
      return;
    }

    Object.freeze(target);
  };

  freezeRec(value);
  return value;
}

/**
 * Deeply clones a validated JSON-serializable plain structure so callers and
 * plugins never share mutable references.
 */
export function deepClonePlain(value: unknown, maxDepth = 32): unknown {
  const check = assertJsonSerializable(value, maxDepth);
  if (!check.ok) {
    throw new TypeError(`Cannot clone non-serializable value at ${check.path}: ${check.detail}`);
  }

  const cloneRec = (current: unknown): unknown => {
    if (current === null || typeof current !== "object") {
      return current;
    }
    if (Array.isArray(current)) {
      return current.map(item => cloneRec(item));
    }
    if (isPlainObject(current)) {
      const out: Record<string, unknown> = {};
      for (const key of Object.keys(current)) {
        out[key] = cloneRec(current[key]);
      }
      return out;
    }
    return current;
  };

  return cloneRec(value);
}
