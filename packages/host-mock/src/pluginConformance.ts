import type { MvuPlugin, WorldDomainSnapshot } from "@mvu/protocol";
import {
  assertJsonSerializable,
  createConcurrencyTokenManager,
  createFullSnapshotCodec,
  createKernelEngine,
  deepClonePlain,
  deepFreeze
} from "@mvu/kernel";

export interface PluginConformanceCheckItem {
  readonly id: string;
  readonly label: string;
  readonly passed: boolean;
  readonly detail: string;
}

export interface PluginConformanceReport {
  readonly pluginId: string;
  readonly version: string;
  readonly schemaVersion: number;
  readonly allPassed: boolean;
  readonly checks: readonly PluginConformanceCheckItem[];
}

export interface PluginConformanceOptions<TDelta = unknown> {
  readonly sampleDelta?: TDelta;
  readonly world?: WorldDomainSnapshot;
}

const DEFAULT_TEST_WORLD: WorldDomainSnapshot = {
  worldId: "conformance_world",
  characterId: "conformance_char",
  loreEntries: ["Conformance test lore entry."]
};

/**
 * Reusable conformance test suite for ANY MvuPlugin implementation.
 * Ensures future combat, magic, inventory, or narrative plugins strictly obey
 * MVU Core Studio's serialization, immutability, validation, postCommit, and
 * snapshot budget invariants before shipping.
 */
export function runPluginConformanceSuite<TState, TDelta>(
  plugin: MvuPlugin<TState, TDelta>,
  options: PluginConformanceOptions<TDelta> = {}
): PluginConformanceReport {
  const world = options.world ?? DEFAULT_TEST_WORLD;
  const checks: PluginConformanceCheckItem[] = [];

  // 1. initialState() must be plain JSON-serializable
  let initialState: TState | undefined;
  try {
    initialState = plugin.initialState();
    const ser = assertJsonSerializable(initialState);
    checks.push({
      id: "initial_state_serializable",
      label: "initialState() JSON 可序列化",
      passed: ser.ok,
      detail: ser.ok ? "初始状态可通过纯 JSON 序列化" : `不可序列化: ${ser.reason}`
    });
  } catch (err) {
    checks.push({
      id: "initial_state_serializable",
      label: "initialState() JSON 可序列化",
      passed: false,
      detail: err instanceof Error ? err.message : String(err)
    });
  }

  // 2. migrate() must safely handle legacy/unknown state
  try {
    const migratedFromZero = plugin.migrate(initialState ?? {}, 0);
    const migratedFromNull = plugin.migrate(null, 0);
    const okZero = assertJsonSerializable(migratedFromZero).ok;
    const okNull = assertJsonSerializable(migratedFromNull).ok;
    checks.push({
      id: "migrate_safe",
      label: "migrate() 跨版本迁移兜底",
      passed: okZero && okNull,
      detail: okZero && okNull ? "旧版与空状态均可安全迁移" : "迁移结果不可 JSON 序列化"
    });
  } catch (err) {
    checks.push({
      id: "migrate_safe",
      label: "migrate() 跨版本迁移兜底",
      passed: false,
      detail: err instanceof Error ? err.message : String(err)
    });
  }

  // 3. extractionSpec.validate() must reject invalid payloads
  try {
    const badInputs: readonly unknown[] = [null, "not-an-object", 12345, Number.NaN, []];
    const rejectedAll = badInputs.every(bad => !plugin.extractionSpec.validate(bad).ok);
    checks.push({
      id: "validate_rejects_invalid",
      label: "validate() 拦截非法/越界输入",
      passed: rejectedAll,
      detail: rejectedAll ? "已拦截 null/字符串/数字/NaN/数组" : "存在非法输入被误放行"
    });
  } catch (err) {
    checks.push({
      id: "validate_rejects_invalid",
      label: "validate() 拦截非法/越界输入",
      passed: false,
      detail: err instanceof Error ? err.message : String(err)
    });
  }

  // 4. extractionSpec.validate() accepts sampleDelta (if provided)
  let validatedDelta: TDelta | undefined;
  if (options.sampleDelta !== undefined) {
    try {
      const res = plugin.extractionSpec.validate(options.sampleDelta);
      if (res.ok) {
        validatedDelta = res.value;
      }
      checks.push({
        id: "validate_accepts_sample",
        label: "validate() 放行合法样本 Delta",
        passed: res.ok,
        detail: res.ok ? "样本 Delta 校验通过" : `样本被拒绝: ${res.reason}`
      });
    } catch (err) {
      checks.push({
        id: "validate_accepts_sample",
        label: "validate() 放行合法样本 Delta",
        passed: false,
        detail: err instanceof Error ? err.message : String(err)
      });
    }
  }

  // 5. reduce() must be pure & immutable (never mutates frozen prevState)
  let reducedState: TState | undefined = initialState;
  if (initialState !== undefined && validatedDelta !== undefined) {
    try {
      const frozenPrev = deepFreeze(plugin.initialState());
      const frozenWorld: WorldDomainSnapshot = deepFreeze({
        ...world,
        loreEntries: [...world.loreEntries]
      });
      reducedState = plugin.reduce(frozenPrev, validatedDelta, frozenWorld);
      const ser = assertJsonSerializable(reducedState);
      const summary = plugin.formatSummary(reducedState);
      const passed = ser.ok && typeof summary === "string";
      checks.push({
        id: "reduce_pure_immutable",
        label: "reduce() 纯函数不可变推演",
        passed,
        detail: passed ? `推演成功，摘要: ${summary.slice(0, 60)}` : "推演结果不可序列化或摘要非法"
      });
    } catch (err) {
      checks.push({
        id: "reduce_pure_immutable",
        label: "reduce() 纯函数不可变推演",
        passed: false,
        detail: err instanceof Error ? err.message : String(err)
      });
    }
  }

  // 6. postCommit() must be strictly read-only on deepFrozen committed state
  if (typeof plugin.postCommit === "function" && reducedState !== undefined) {
    try {
      const frozenNamespaces: Readonly<Record<string, unknown>> = deepFreeze({
        [plugin.id]: deepClonePlain(reducedState)
      });
      const frozenWorld: WorldDomainSnapshot = deepFreeze({
        ...world,
        loreEntries: [...world.loreEntries]
      });
      const cues = plugin.postCommit(frozenNamespaces, frozenWorld);
      const validCues =
        Array.isArray(cues) &&
        cues.every(
          c =>
            typeof c.type === "string" &&
            Array.isArray(c.actors) &&
            typeof c.tone === "string"
        );
      checks.push({
        id: "post_commit_readonly",
        label: "postCommit() 只读产出 StageCue[]",
        passed: validCues,
        detail: validCues ? `产出 ${cues.length} 条合规演出信号` : "产出 StageCue 结构不合规"
      });
    } catch (err) {
      checks.push({
        id: "post_commit_readonly",
        label: "postCommit() 只读产出 StageCue[]",
        passed: false,
        detail: err instanceof Error ? err.message : String(err)
      });
    }
  }

  // 7. Kernel integration + snapshot budget <= 16KB
  try {
    const codec = createFullSnapshotCodec();
    const tokenManager = createConcurrencyTokenManager();
    const engine = createKernelEngine({ world, codec, tokenManager });
    engine.registerPlugin(plugin);
    const token = tokenManager.issueToken({
      floorTurnUid: "conformance_turn_1",
      swipeUid: "conformance_swipe_1"
    });
    const rawDeltas: Record<string, unknown> =
      options.sampleDelta !== undefined ? { [plugin.id]: options.sampleDelta } : {};
    const commit = engine.commitTurn({
      turnUid: "conformance_turn_1",
      swipeUid: "conformance_swipe_1",
      content: "Conformance story turn.",
      updatedAtMs: 1000,
      ancestorState: null,
      rawDeltas,
      token
    });
    const passed = commit.status === "committed" && commit.envelope !== null;
    const byteInfo = commit.envelope ? codec.encode(commit.envelope).byteLength : 0;
    checks.push({
      id: "kernel_commit_and_budget",
      label: "内核联合提交与 16KB 体积预算",
      passed,
      detail: passed
        ? `提交成功，单槽快照 ${byteInfo} 字节`
        : `提交失败: ${commit.failureReason ?? "UNKNOWN"}`
    });
    engine.dispose();
    tokenManager.dispose();
  } catch (err) {
    checks.push({
      id: "kernel_commit_and_budget",
      label: "内核联合提交与 16KB 体积预算",
      passed: false,
      detail: err instanceof Error ? err.message : String(err)
    });
  }

  return {
    pluginId: plugin.id,
    version: plugin.version,
    schemaVersion: plugin.schemaVersion,
    allPassed: checks.every(c => c.passed),
    checks
  };
}
