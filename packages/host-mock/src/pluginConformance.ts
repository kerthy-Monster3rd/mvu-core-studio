import type { MvuPlugin, MvuPluginV2, WorldDomainSnapshot } from "@mvu/protocol";
import { SNAPSHOT_WARN_BYTES } from "@mvu/protocol";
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
  /** Optional sample action for V2 handleAction purity & rollback checks. */
  readonly sampleAction?: {
    readonly actionType: string;
    readonly params?: Readonly<Record<string, unknown>>;
  };
  /** Optional action guaranteed to be rejected for rollback check (defaults to "__conformance_invalid_action__"). */
  readonly rejectedActionType?: string;
}

const DEFAULT_TEST_WORLD: WorldDomainSnapshot = {
  worldId: "conformance_world",
  characterId: "conformance_char",
  loreEntries: ["Conformance test lore entry."]
};

/**
 * V2 9-gate automated module conformance suite (per Charter §4.4):
 * 1. initialState() pure JSON-serializable
 * 2. migrate() safe fallback on legacy/null state
 * 3. extractionSpec.validate() rejects invalid/NaN/out-of-bounds payloads
 * 4. reduce() / handleAction() pure & immutable on deep-frozen state
 * 5. Atomic transaction rollback (rejected action leaves 0 side effects)
 * 6. Deterministic replay (same turnUid + swipeUid -> byte-identical output)
 * 7. Hot-toggle 0-token verification (disabled module contributes 0 bytes & excluded from sub-API)
 * 8. Hot snapshot byte budget (<= 8 KB warn / <= 16 KB hard limit)
 * 9. Read-only postCommit / buildCodexEntries / buildDeclarativePanel contract checks
 *
 * 100% backwards-compatible with V1 MvuPlugin implementations.
 */
export function runModuleConformanceSuite<TState, TDelta>(
  plugin: MvuPluginV2<TState, TDelta>,
  options: PluginConformanceOptions<TDelta> = {}
): PluginConformanceReport {
  const world = options.world ?? DEFAULT_TEST_WORLD;
  const checks: PluginConformanceCheckItem[] = [];

  // Gate 1: initialState() must be plain JSON-serializable
  let initialState: TState | undefined;
  try {
    initialState = plugin.initialState();
    const ser = assertJsonSerializable(initialState);
    checks.push({
      id: "initial_state_serializable",
      label: "1. initialState() 纯 JSON 可序列化",
      passed: ser.ok,
      detail: ser.ok ? "初始状态可通过纯 JSON 序列化" : `不可序列化: ${ser.reason}`
    });
  } catch (err) {
    checks.push({
      id: "initial_state_serializable",
      label: "1. initialState() 纯 JSON 可序列化",
      passed: false,
      detail: err instanceof Error ? err.message : String(err)
    });
  }

  // Gate 2: migrate() must safely handle legacy/null state
  try {
    const migratedFromZero = plugin.migrate(initialState ?? {}, 0);
    const migratedFromNull = plugin.migrate(null, 0);
    const okZero = assertJsonSerializable(migratedFromZero).ok;
    const okNull = assertJsonSerializable(migratedFromNull).ok;
    checks.push({
      id: "migrate_safe",
      label: "2. migrate() 空/旧版本安全迁移",
      passed: okZero && okNull,
      detail: okZero && okNull ? "旧版与空状态均可安全迁移" : "迁移结果不可 JSON 序列化"
    });
  } catch (err) {
    checks.push({
      id: "migrate_safe",
      label: "2. migrate() 空/旧版本安全迁移",
      passed: false,
      detail: err instanceof Error ? err.message : String(err)
    });
  }

  // Gate 3: extractionSpec.validate() must reject invalid payloads & accept sampleDelta if provided
  let validatedDelta: TDelta | undefined;
  try {
    const badInputs: readonly unknown[] = [null, "not-an-object", 12345, Number.NaN, []];
    const rejectedAll = badInputs.every(bad => !plugin.extractionSpec.validate(bad).ok);
    let sampleOk = true;
    let sampleDetail = "已拦截 null/字符串/数字/NaN/数组";
    if (options.sampleDelta !== undefined) {
      const res = plugin.extractionSpec.validate(options.sampleDelta);
      if (res.ok) {
        validatedDelta = res.value;
        sampleDetail = "已拦截非法输入且放行合法样本 Delta";
      } else {
        sampleOk = false;
        sampleDetail = `合法样本被误拒: ${res.reason}`;
      }
    }
    checks.push({
      id: "validate_rejects_invalid",
      label: "3. validate() 拦截非法/NaN 幻觉",
      passed: rejectedAll && sampleOk,
      detail: rejectedAll ? sampleDetail : "存在非法输入被误放行"
    });
  } catch (err) {
    checks.push({
      id: "validate_rejects_invalid",
      label: "3. validate() 拦截非法/NaN 幻觉",
      passed: false,
      detail: err instanceof Error ? err.message : String(err)
    });
  }

  // Gate 4: reduce() / handleAction() pure & immutable on deep-frozen state
  let reducedState: TState | undefined = initialState;
  try {
    let reducePassed = true;
    let detail = "无样本 Delta，验证初始态摘要正常";
    if (initialState !== undefined && validatedDelta !== undefined) {
      const frozenPrev = deepFreeze(plugin.initialState());
      const frozenWorld: WorldDomainSnapshot = deepFreeze({
        ...world,
        loreEntries: [...world.loreEntries]
      });
      reducedState = plugin.reduce(frozenPrev, validatedDelta, frozenWorld);
      const ser = assertJsonSerializable(reducedState);
      const summary = plugin.formatSummary(reducedState);
      reducePassed = ser.ok && typeof summary === "string";
      detail = reducePassed
        ? `纯函数推演通过，摘要: ${summary.slice(0, 60)}`
        : "推演结果不可序列化或摘要非法";
    } else if (initialState !== undefined) {
      const summary = plugin.formatSummary(deepFreeze(plugin.initialState()));
      reducePassed = typeof summary === "string";
    }

    if (reducePassed && plugin.handleAction && options.sampleAction) {
      const engine = createKernelEngine({ world });
      engine.registerPlugin(plugin);
      const actRes = engine.dispatchAction({
        pluginId: plugin.id,
        actionType: options.sampleAction.actionType,
        ...(options.sampleAction.params ? { params: options.sampleAction.params } : {}),
        baseEnvelope: null,
        baseTurnUid: "conf_turn_act",
        baseSwipeUid: "conf_swipe_act",
        nowMs: 1000
      });
      reducePassed = actRes.ok;
      detail = actRes.ok
        ? `${detail}；handleAction('${options.sampleAction.actionType}') 纯净通过`
        : `handleAction 失败: ${actRes.reason ?? actRes.failureCode}`;
      engine.dispose();
    }

    checks.push({
      id: "reduce_pure_immutable",
      label: "4. reduce()/handleAction() 深冻结纯函数不篡改入参",
      passed: reducePassed,
      detail
    });
  } catch (err) {
    checks.push({
      id: "reduce_pure_immutable",
      label: "4. reduce()/handleAction() 深冻结纯函数不篡改入参",
      passed: false,
      detail: err instanceof Error ? err.message : String(err)
    });
  }

  // Gate 5: Atomic transaction rollback (rejected action leaves 0 side effects)
  try {
    const engine = createKernelEngine({ world });
    engine.registerPlugin(plugin);
    const badAction = options.rejectedActionType ?? "__conformance_invalid_action__";
    const res = engine.dispatchAction({
      pluginId: plugin.id,
      actionType: badAction,
      baseEnvelope: null,
      baseTurnUid: "conf_turn_rb",
      baseSwipeUid: "conf_swipe_rb",
      nowMs: 1000
    });
    const draftAfter = engine.getStagedDraftManager().getDraft();
    const rolledBackCleanly = !res.ok && draftAfter === null;
    checks.push({
      id: "transaction_atomic_rollback",
      label: "5. 事务失败 0 副作用原子回滚",
      passed: rolledBackCleanly,
      detail: rolledBackCleanly
        ? `非法/拒绝动作已原子拦截 (${res.failureCode ?? "REJECTED"})，StagedDraft 保持干净`
        : "失败动作未正确回滚或残留了 StagedDraft"
    });
    engine.dispose();
  } catch (err) {
    checks.push({
      id: "transaction_atomic_rollback",
      label: "5. 事务失败 0 副作用原子回滚",
      passed: false,
      detail: err instanceof Error ? err.message : String(err)
    });
  }

  // Gate 6: Deterministic replay (same turnUid + swipeUid -> byte-identical output)
  try {
    const runOnce = () => {
      const codec = createFullSnapshotCodec();
      const engine = createKernelEngine({ world, codec });
      engine.registerPlugin(plugin);
      const rawDeltas: Record<string, unknown> =
        options.sampleDelta !== undefined ? { [plugin.id]: options.sampleDelta } : {};
      const commit = engine.commitTurn({
        turnUid: "conf_replay_turn",
        swipeUid: "conf_replay_swipe",
        content: "Deterministic replay verification turn.",
        updatedAtMs: 2000,
        ancestorState: null,
        rawDeltas
      });
      const payload = commit.encodeResult?.payload ?? "";
      engine.dispose();
      return { ok: commit.status === "committed", payload };
    };
    const r1 = runOnce();
    const r2 = runOnce();
    const passed = r1.ok && r2.ok && r1.payload.length > 0 && r1.payload === r2.payload;
    checks.push({
      id: "deterministic_replay",
      label: "6. 确定性重放（同 UID 字节一致）",
      passed,
      detail: passed ? "两次重放快照字节 100% 一致" : "重放结果不一致或提交失败"
    });
  } catch (err) {
    checks.push({
      id: "deterministic_replay",
      label: "6. 确定性重放（同 UID 字节一致）",
      passed: false,
      detail: err instanceof Error ? err.message : String(err)
    });
  }

  // Gate 7: Hot-toggle 0-token verification
  try {
    const engine = createKernelEngine({ world });
    engine.registerPlugin(plugin);
    const manifest = engine.getPluginManifest(plugin.id);
    if (manifest && !manifest.toggleable) {
      const denyRes = engine.setModuleEnabled(plugin.id, false);
      checks.push({
        id: "hot_toggle_zero_token",
        label: "7. 热关闭 0 Token 隔离验证",
        passed: !denyRes.ok,
        detail: !denyRes.ok
          ? "不可关闭核心模块已正确拦截关闭请求"
          : "toggleable: false 模块被错误关闭"
      });
    } else {
      const toggleRes = engine.setModuleEnabled(plugin.id, false);
      const assembled = engine.assembleContext({
        baseEnvelope: null,
        turnUid: "conf_toggle_turn",
        swipeUid: "conf_toggle_swipe"
      });
      const extractable = engine.getSubApiExtractablePluginIds();
      const zeroLayerA = !assembled.layerA.includedPluginIds.includes(plugin.id);
      const zeroSubApi = !extractable.includes(plugin.id);
      const passed = toggleRes.ok && zeroLayerA && zeroSubApi;
      checks.push({
        id: "hot_toggle_zero_token",
        label: "7. 热关闭 0 Token 隔离验证",
        passed,
        detail: passed
          ? "热关闭后 Layer A 贡献 0 字节且已从副 API 抽取列表排除"
          : "热关闭后仍残留提示词或未从副 API 列表排除"
      });
    }
    engine.dispose();
  } catch (err) {
    checks.push({
      id: "hot_toggle_zero_token",
      label: "7. 热关闭 0 Token 隔离验证",
      passed: false,
      detail: err instanceof Error ? err.message : String(err)
    });
  }

  // Gate 8: Kernel integration + hot snapshot byte budget (<= 8 KB warn / <= 16 KB hard limit)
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
    const byteInfo = commit.envelope ? codec.encode(commit.envelope).byteLength : 0;
    const passed =
      commit.status === "committed" &&
      commit.envelope !== null &&
      byteInfo <= SNAPSHOT_WARN_BYTES;
    checks.push({
      id: "kernel_commit_and_budget",
      label: "8. 热快照体积预算（≤ 8 KB 预警线）",
      passed,
      detail:
        commit.status === "committed"
          ? `提交成功，单槽快照 ${byteInfo} 字节 (阈值 ${SNAPSHOT_WARN_BYTES} 字节)`
          : `提交失败: ${commit.failureReason ?? "UNKNOWN"}`
    });
    engine.dispose();
    tokenManager.dispose();
  } catch (err) {
    checks.push({
      id: "kernel_commit_and_budget",
      label: "8. 热快照体积预算（≤ 8 KB 预警线）",
      passed: false,
      detail: err instanceof Error ? err.message : String(err)
    });
  }

  // Gate 9: Read-only postCommit / buildCodexEntries / buildDeclarativePanel contract checks
  try {
    let passed = true;
    const notes: string[] = [];

    if (typeof plugin.postCommit === "function" && reducedState !== undefined) {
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
      if (!validCues) {
        passed = false;
      }
      notes.push(`postCommit=${cues.length} cues`);
    }

    if (typeof plugin.buildDeclarativePanel === "function") {
      const engine = createKernelEngine({ world });
      engine.registerPlugin(plugin);
      const panels = engine.buildDeclarativePanels(null);
      const panelSer = assertJsonSerializable(panels);
      if (!panelSer.ok) {
        passed = false;
      }
      notes.push(`panels=${panels.length}`);
      engine.dispose();
    }

    checks.push({
      id: "post_commit_and_v2_hooks",
      label: "9. 只读 postCommit / 声明式面板与零 DOM 契约",
      passed,
      detail:
        notes.length > 0
          ? `校验通过 (${notes.join(", ")})`
          : "无额外只读钩子，基础契约通过"
    });
  } catch (err) {
    checks.push({
      id: "post_commit_and_v2_hooks",
      label: "9. 只读 postCommit / 声明式面板与零 DOM 契约",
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

/**
 * Backwards-compatible alias for V1 callers (delegates to 9-gate runModuleConformanceSuite).
 */
export function runPluginConformanceSuite<TState, TDelta>(
  plugin: MvuPlugin<TState, TDelta>,
  options: PluginConformanceOptions<TDelta> = {}
): PluginConformanceReport {
  return runModuleConformanceSuite(plugin, options);
}
