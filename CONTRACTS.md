# MVU Core Studio — 跨包接口契约与 M0 探针实录（CONTRACTS.md｜V2.4）

> 本文件为 `mvu-core-studio` 的跨包接口契约、5 模式祖先查找规范及 M0 SillyTavern 真机/云端实测唯一事实源，与 `GEMINI.md` 配套维护。

---

## 1. L0 零 DOM 基础抽象（`@mvu/protocol`）

因 `@mvu/protocol`、`@mvu/kernel`、`@mvu/subapi`、`@mvu/plugin-*` 生产配置锁死 `"lib": ["ES2022"], "types": []`，以下宿主无关基础抽象统一由 `@mvu/protocol` 导出：

- **`AbortSignalLike`**：最小只读中止信号接口（`readonly aborted: boolean`、`readonly reason?: unknown`、`addEventListener("abort", listener)`、`removeEventListener("abort", listener)`）。
- **`AbortControllerLike`**：最小中止控制器接口（`readonly signal: AbortSignalLike`、`abort(reason?: unknown): void`）。宿主（如 `@mvu/host-st`）在环境支持原生 `AbortController` 时桥接至原生实现；纯逻辑测试或不支持中止的宿主可提供逻辑令牌实现。
- **`SchedulerLike`**：宿主无关计时调度插座（`now(): number`、`setTimeout(fn, ms): unknown`、`clearTimeout(handle): void`），供 `@mvu/subapi` 实现 Swipe 防抖、35s 硬超时与短退避重试，严禁在零 DOM 包直接引用全局 `setTimeout`/`clearTimeout`。
- **`utf8ByteLength(str: string): number`**：纯 TS UTF-8 字节长度计算函数（正确处理 ASCII、BMP、UTF-16 代理对及孤立代理码点），替代 DOM `TextEncoder` 驱动存储快照体积管控（**8 KB 预警 / 16 KB 单槽熔断**）。

---

## 2. 核心架构插座（Protocol-First）

### 2.1 状态信封与楼层生命周期
- **Layer 1（World Domain）**：来自角色卡/世界书的只读静态规则资产（`WorldDomainSnapshot`）。
- **Layer 2（Session Domain）**：仅归属 **AI 回复楼层**的状态信封 `SessionStateEnvelope`：
  ```ts
  export type FloorStatus =
    | "idle"
    | "streaming"
    | "syncing_state"
    | "committed"
    | "sync_failed"
    | "stale";

  export interface TurnMeta {
    readonly turnUid: string;
    readonly swipeUid: string;
    readonly contentFingerprint: string;
    readonly status: FloorStatus;
    readonly updatedAtMs: number;
    readonly schemaVersions: Readonly<Record<string, number>>;
  }

  export interface SessionStateEnvelope {
    readonly meta: TurnMeta;
    readonly namespaces: Readonly<Record<string, unknown>>;
  }
  ```
- **不可变身份与镜像原则**：严禁使用易因删楼/删 Swipe 塌陷的 `floorIndex` 与数字 `swipeId`；`turnUid` 按 M0 探针 (c) 实测结果锚定，并镜像冗余至每条 `swipe_info[i].extra`。

### 2.2 四大插座
1. **`HostAdapter`**：封装主对话发送/流式事件、状态回注（`setPromptContext` + `onBeforeGenerate`）、时空事件（Swipe/删 Swipe/删楼/改文/`CHAT_CHANGED`）、副 API 隔离静默通道（`requestSubApi`）、持久化与 `saveChatConditional()`、只读世界域读取、`dispose()`。
2. **`MvuPlugin`**：声明 `id`、`version`、`schemaVersion`、`migrate(oldState, fromVersion)`、`extractionSpec`（精简抽取提示词、集合上限说明、Schema 描述与运行时校验器）、纯函数推演钩子 `reduce`、`formatSummary` 及只读 `postCommit`（仅产出 `StageCue[]`，禁回写状态）。
3. **`StageRenderer`**：消费极简标准化 `StageCue`（`type`、`actors`、`deltas`、`tone`）。
4. **`SnapshotStorageCodec`**：封装楼层状态快照的编码/解码与字节预算检查（V1 默认实现：每 AI 楼层全量快照 + `utf8ByteLength` 8 KB 预警 / 16 KB 单槽熔断）。

---

## 3. 5 模式祖先 AI 快照查找契约与防穿越守卫

### 3.1 `onBeforeGenerate` 前置硬守卫
所有宿主在收到生成前置钩子（如 ST `GENERATION_STARTED`）时，**首行必须执行**：

```ts
if (dryRun || type === "quiet" || quietReentrancyDepth > 0) {
  return;
}
```

- `dryRun === true`：Prompt 预览试跑，严禁改动主对话状态或触发副通道作废。
- `type === "quiet"`：静默辅助生成，不干扰主对话状态回注。
- `quietReentrancyDepth > 0`：仅包裹降级复用 `generateQuietPrompt` 调用栈的重入计数守卫；**严禁**因独立副通道（如 `ConnectionManagerRequestService.sendRequest`）在途而跳过正常主对话的状态回注。

### 3.2 5 模式祖先查找规则（`findAncestorCommittedFloor`）

输入：`floors: readonly FloorRecord[]`、`mode: GenerateMode`、`targetFloorIndex?: number`（仅 `swipe`/`regenerate`/`continue` 指代目标 AI 楼层；省略时默认取末尾 AI 楼层）。

| 生成模式 (`mode`) | 状态回注祖先基线 | 是否触发状态写入 | 说明 |
| :--- | :--- | :--- | :--- |
| `normal` | 扫描 `floors` 自尾向前，取**最新一个 `role === 'assistant' && status === 'committed'`** 的楼层快照 | 是 | 跳过用户楼层及未提交/`sync_failed`/`stale` 楼层；若存在失败末楼，以更早的最近已提交 AI 楼层为基线并展示非阻塞重试徽标 |
| `swipe` | 以目标 AI 楼层 `targetIndex` 为界，扫描 `[0, targetIndex - 1]` 自后向前取最近已提交 AI 楼层 | 是 | 彻底杜绝当前楼层旧 Swipe 状态倒灌至新 Swipe |
| `regenerate` | 同 `swipe`，扫描 `[0, targetIndex - 1]` 自后向前取最近已提交 AI 楼层 | 是 | 重生当前 AI 楼层时不读取该楼自身旧快照 |
| `continue` | 同 `swipe`，扫描 `[0, targetIndex - 1]` 自后向前取最近已提交 AI 楼层 | 是 | 续写完成后以该祖先快照为基础对完整正文重新同步状态 |
| `impersonate` | 同 `normal`，取最新已提交 AI 楼层快照供扮演参考 | **否** | 代写玩家输入仅读取最新状态参考，严禁写回状态账本 |

- **零状态楼层清零铁律**：当上述查找返回 `null`（如开局首轮或所有先前 AI 楼层均无已提交状态）时，宿主**必须显式调用 `setExtensionPrompt(KEY, '')`** 清空残留注入，禁止沿用上一聊或上一轮提示词。

---

## 4. 存储、IndexedDB WAL 与并发令牌分级契约

- **三级作废令牌**：每次副 API 调用绑定 `chatEpoch`（切聊递增）+ `generationToken`（单聊递增）+ `AbortControllerLike`（在 `@mvu/host-st` 桥接原生 `AbortController`）。
- **逻辑作废 vs 物理断连（基于 M0 探针 (a) 实录锁定）**：
  - 浏览器侧 `ConnectionManagerRequestService.sendRequest(..., { signal })` 在 `AbortController.abort()` 后 **~351ms 内即刻中止**（`stream: true` 与 `stream: false` 均生效），可立即释放前端并发与丢弃过期响应；
  - 但在 ST `1.19.1` 后端（`src/endpoints/backends/chat-completions.js` 仅监听 `request.socket.on('close')`，在 Chromium HTTP/1.1 Keep-Alive 复用下不会立即向上游供应商发送 TCP FIN），上游供应商连接**不保证即时物理断连**；
  - 因此按蓝图 §3.2 锁定：**默认连续 Swipe 防抖窗口由 `300ms` 上调至 `600ms`**，配合三级作废令牌与 35s 硬超时，避免快速连刷造成上游 Token 浪费。
- **IndexedDB WAL 补写条件**：重开聊时，仅当满足以下 3 项原生落盘锚点全匹配时才自动补写，否则丢弃 WAL：
  1. 同一 `chatId`；
  2. 当前 `.jsonl` 聊天中存在对应非用户楼层，其原生 `send_date` 与规范化正文内容指纹一致（优先比对激活 Swipe 文本，按探针 (c) 实录必要时遍历 `swipes[]` 与 `swipe_info[i].send_date`）；
  3. 目标槽位为空或已存状态 `updatedAtMs` 严格更旧。

---

## 5. `host-st` 打包与模块解析契约

- 构建产物目录 `packages/host-st/dist/` 实行严格白名单，根目录仅允许包含 `manifest.json`、`index.js` 与可选的原生 ESM 懒加载分包目录 `chunks/*.js`（由 `scripts/verify-host-st.mjs` 在 PR 与发布双端对入口与全部分包执行 AST 零 `process.env` 拦截）。
- **零 `rollupOptions.external` 实测结论**：M0 探针 (d) 证实，ST `1.19.1` 的 `window.SillyTavern.getContext()` 已直接暴露 `ConnectionManagerRequestService`、`generateQuietPrompt`、`setExtensionPrompt`、`saveChat`（即内部 `saveChatConditional`）、`saveSettingsDebounced`、`generate`、`swipe`、`extensionPrompts`、`eventSource`、`eventTypes`，**无需任何外部相对路径导入酒馆核心模块**。
- **上下文防陈旧铁律（M0 探针 (e) 实测新增）**：ST `clearChat()` 会执行 `extension_prompts = {}` 替换对象引用，因此 `@mvu/host-st` 严禁跨 `CHAT_CHANGED` 缓存 `ctx.extensionPrompts` 或 `ctx.chat` 引用，读取可变宿主状态必须每次新鲜调用 `window.SillyTavern.getContext()`。

---

## 6. M0 云端 SillyTavern 6 项探针实录（已实测验收）

> **实测环境**：官方 `SillyTavern 1.19.1`（`release@82b64a4`）+ 本地隔离 Mock OpenAI SSE 服务（`/tmp/st-harness`，不入库）+ Playwright Chromium 安卓窄屏模拟（`390×844`、`hasTouch: true`、`isMobile: true`、`deviceScaleFactor: 3`、`pointer: coarse === true`）。全程控制台报错 `0` 条、未捕获页面异常 `0` 条。

### 探针 (a)：`ConnectionManagerRequestService` vs `generateQuietPrompt`、并发非互斥、重入守卫与 `AbortSignal` 物理断连

1. **抓包与零污染对比（注入 `extension_prompts['mvu_core_studio'] = "MARKER_EXT_PROMPT_FOR_POLLUTION_CHECK"` 后实测）**：
   - `ConnectionManagerRequestService.sendRequest(profileId, [{ role: 'user', content: '[SUBAPI_PROBE] ...' }], 128, { stream: false, extractData: true, includePreset: false })`：
     - 服务端仅收到 **1 条消息**（`roles: ["user"]`），**零**角色卡、**零**聊天历史、**零**世界书、**零** `extension_prompts` 污染；
     - 未触发 `GENERATION_STARTED`（`genEventsAfterCm: []`）。
   - `generateQuietPrompt({ quietPrompt: '[QUIET_PROBE] ...', quietToLoud: false, skipWIAN: true })`：
     - 服务端收到 **7 条消息**（含角色人设、示例对话、聊天记录及 `MARKER_EXT_PROMPT_FOR_POLLUTION_CHECK`）；
     - 触发了 `GENERATION_STARTED`，参数为 `type: "quiet"`, `dryRun: false`, `params.quiet_prompt: "[QUIET_PROBE] extract state delta"`；
     - `@mvu/host-st` 的前置守卫命中 `rawType === "quiet"` 并跳过回注（`skippedByGuard: true`），叠加 `quietReentrancyDepth` 计数守卫防自递归。
2. **并发非互斥实测**：
   - `ConnectionManagerRequestService.sendRequest`（`stream: true`）在途区间 `1797052426814–1797052428101` 内，并发发起主对话 `ctx.generate("normal")`，主对话在服务端 `1797052427448–1797052427555` 完整收发并返回，双向均无锁死/互杀（`overlappedClientSide: true`）。
3. **原生 `AbortSignal` 物理断连 vs 逻辑作废实测**：
   - `stream: true` 与 `stream: false` 传入 `new AbortController().signal` 并于 `350ms` 触发 `abort()`，浏览器端均在 **`351ms`** 即刻抛出中止异常退出；
   - 服务端在 `1200ms` 观测窗内未收到即时 TCP `close`（`abortedBeforeEnd: false`），核查 ST `1.19.1` 源码确认其仅监听 `request.socket.on('close')`，HTTP/1.1 Keep-Alive 下不保证上游即时断连。据此锁定 **Swipe 防抖默认 `600ms`**，并保留三级作废令牌。

### 探针 (b)：`GENERATION_STARTED` 5 模式与 `dryRun` 真实参数录制

ST `1.19.1` 实测事件签名：`eventSource.emit("generation_started", type, { automatic_trigger, force_name2, quiet_prompt, quietToLoud, skipWIAN, force_chid, signal, quietImage }, dryRun)`。真实录制矩阵如下：

| 触发调用 | `arg0 (type)` | `arg1 (params.quiet_prompt)` | `arg2 (dryRun)` | `@mvu/host-st` 处置 |
| :--- | :--- | :--- | :--- | :--- |
| `generate("normal", {}, true)` | `"normal"` | `null` | `true` | 守卫拦截跳过 |
| `generate("normal")` | `"normal"` | `null` | `false` | 放行（取最新已提交 AI 楼） |
| `generate("swipe")` | `"swipe"` | `null` | `false` | 放行（取目标楼之前最近已提交 AI 楼） |
| `generate("regenerate")` | `"regenerate"` | `null` | `false` | 放行（取目标楼之前最近已提交 AI 楼） |
| `generate("continue")` | `"continue"` | `null` | `false` | 放行（取目标楼之前最近已提交 AI 楼） |
| `generate("impersonate")` | `"impersonate"` | `null` | `false` | 放行只读参考，禁止回写 |
| `generateQuietPrompt(...)` | `"quiet"` | `"[QUIET_PROBE] ..."` | `false` | 守卫拦截跳过 |

### 探针 (c)：Swipe 生命周期、`message.extra`/`swipe_info`、`turnUid` 镜像、`send_date`/`swipes[]` 指纹与 `saveChatConditional()` 实测

在真实角色对话（`chatId: "Seraphina - 2026-12-12@05h16m06s913ms"`，AI 末楼 `msgIdx: 2`）完整执行 **Swipe 0 → 新建 Swipe 1 → `1→0→1→0` 往返切换 → 新建 Swipe 2 → `deleteSwipe(1, 2)` 删除中间 Swipe → `await ctx.saveChat()` → `page.reload()`**：

1. **`saveChat` 映射实证**：`SillyTavern.getContext().saveChat` 直接导出自内部 `saveChatConditional`（`ctx.saveChatConditional` 为 `undefined`，统一调用 `ctx.saveChat()`）。
2. **新建 Swipe 浅拷贝 `extra` 关键陷阱**：生成 Swipe 1 后，ST 会将 Swipe 0 的 `extra` 复制进 `swipe_info[1].extra`（刚生成完毕时 `swipe_info[1].extra.mvu_swipe_uid` 仍为 `"swipe-uid-0"`）。**硬规则**：M1/M2 在新 Swipe 落位时必须覆写新 `swipeUid` 并重置为 `syncing_state`，严禁信任继承的 `mvu_swipe_uid`。
3. **切换与 `turnUid` 镜像稳定性**：`1→0→1→0` 往返切换时，ST 自动以 `swipe_info[activeSwipeId].extra` 同步回 `msg.extra`；将 `turnUid` 镜像至每条 `swipe_info[i].extra` 后，全程零丢失。
4. **删除中间 Swipe 塌陷验证**：删除中间 Swipe 1 后，`swipes.length` 从 `3` 塌陷为 `2`，原 Swipe 2 下标塌陷为 `1`（`swipe_id: 2 → 1`），但不可变 `swipeUid`（`swipe-uid-0`、`swipe-uid-2`）与镜像 `turnUid`（`turn-probe-c-001`）100% 保留。
5. **刷新持久化与 WAL 锚定验证**：调用 `await ctx.saveChat()` 后整页 `page.reload()`，重进同聊天后 `swipe_id: 1`、`send_date: "2026-12-12T05:16:12.468Z"`、`swipes` 2 条正文、`msg.extra` 与 `swipe_info[0..1].extra` **100% 字节级落盘存活**；每条 Swipe 均具备独立的原生 `swipe_info[i].send_date` 与稳定 `swipes[i]` 正文指纹，满足 WAL 补写锚定契约。

### 探针 (d)：`host-st` 单文件 ES 产物在真实 ST 中零 `process is not defined` 加载

- `packages/host-st/dist/` 严格仅含 2 个文件：`["index.js", "manifest.json"]`（`369.6 KB`），通过 `scripts/verify-host-st.mjs` AST 校验（0 处运行时 `process.env`）；
- 安装至 ST `public/scripts/extensions/third-party/mvu-core-studio` 后实测加载成功，`extensionMounted: true`，`processNotDefinedErrors: []`，`pageErrors: []`，`consoleErrors: []`。

### 探针 (e)：390×844 触屏窄屏、无 `rem`、键盘冒泡拦截、折叠回酒馆与 `CHAT_CHANGED` 清空 `extension_prompts`

- **真 ST 环境（`390×844`, `pointer: coarse === true`）**：
  - 展开全屏 Shadow DOM 壳：`overlayScrollWidth: 390 === overlayClientWidth: 390`（零横向溢出）；Shadow `<style>` 零 `rem`（`hasRemInShadowCss: false`）；发送/返回按钮热区均 `≥ 44×44px`；
  - 触屏输入测试：聚焦输入框键入 `line1` + `Enter` + `line2`，最终值 `"line1\nline2"` 未触发提交（`newlineInsertedNotSubmitted: true`），宿主 `document` 冒泡监听收到键盘事件 **`0` 次**（`docKeydownLeakedCount: 0`）；
  - 点击「返回酒馆」成功收起为悬浮球（`collapsedBackToSt: true`）；
  - 注入 `"MVU_STATE_BEFORE_SWITCH"` 后触发真实 ST `doNewChat()` → `CHAT_CHANGED` 触发后，新鲜读取 `window.SillyTavern.getContext().extensionPrompts.mvu_core_studio.value === ""`（`clearedToEmptyString: true`），并实证 `clearChat()` 会替换 `extension_prompts` 对象引用（`sameExtPromptsObjectRef: false`）。
- **离线 Pages 预览宿主（`packages/host-mock/dist`）**：同 `390×844` 触屏视口下实测 `mounted: true`、`overlayScrollWidth: 390 === 390`、`hasRemInShadowStyle: false`、`pageErrors: []`。

### 探针 (f)：本地 bare 仓库模拟 `st-release` 冷启动 v0.0.1→v0.0.2 删改文件 `git pull` 零冲突实测

- 复用 `.github/workflows/publish-st-ext.yml` 同款清树线性追加逻辑在本地 bare 仓库实测：
  - 冷启动建空孤儿分支 `st-release` 发布 `v0.0.1`（`74ed78b`，含 `manifest.json`、`index.js`、`legacy-v1.txt`）；
  - 同产物重跑自动跳过提交（`SKIPPED_IDENTICAL`）；
  - 发布 `v0.0.2`（`a634f79`，修改 `manifest.json`/`index.js` 并删除 `legacy-v1.txt`）；
  - 模拟用户 ST 扩展目录执行 `git pull --ff-only` 返回码 **`0`**（`Fast-forward`，`delete mode 100644 legacy-v1.txt`），最终仅余 `index.js, manifest.json`，旧文件零残留，提交历史严格线性无 `force-push`。

---

## 7. V2 协议与确定性微内核契约（`STEP-01` 冻结）

> V2 契约 100% 向后兼容 V1 `MvuPlugin`（如 `@mvu/plugin-core-stats-ref` 零改动即可运行）。所有 V2 接口均定义于 `@mvu/protocol` 且保持严格零 DOM（`ES2022` + `types: []`）。

### 7.1 `MvuPluginV2` 与模块 Manifest 归一化
- `MvuPluginV2<TState, TDelta>` 继承 `MvuPlugin<TState, TDelta>`，增补可选字段：
  - `manifest?: MvuModuleManifest`（`scope`: `"hub" | "realm" | "global"`、`criticality`: `"critical" | "optional"`、`extractionMode`: `"subapi" | "hybrid" | "none"`、`toggleable?: boolean`、`defaultEnabled?: boolean`、`order?: number`、`customViewSlots?: readonly CustomViewSlot[]`）；
  - `gmPrompt?: string`（仅模块处于激活态时注入主 AI 静态缓存前缀，严禁混入副 API 抽取语法）；
  - `reduceV2?(prevState, delta, ctx): TState | PluginMutationOutput<TState>`；
  - `handleAction?(prevState, actionType, params, ctx): PluginMutationOutput<TState>`；
  - `handleEvent?(prevState, event, ctx): PluginMutationOutput<TState>`；
  - `buildCodexEntries?(state, ctx): readonly DynamicCodexEntry[]`；
  - `buildDeclarativePanel?(state, ctx): DeclarativePanelSpec | null`。
- **V1 缺省归一化规则**：未声明 `manifest` 的插件归一化为 `{ scope: "global", criticality: "critical", extractionMode: "subapi", toggleable: true, defaultEnabled: true, order: 100, customViewSlots: [] }`。

### 7.2 原子事务 `dispatchAction`、8 跳级联事件与逻辑时钟
- **原子草稿铁律**：每次 `dispatchAction` 与 `commitTurn`（含其触发的所有级联 `DomainEvent`）均在临时草稿 `draftNamespaces` 与临时 `logicalClock` 上执行；任意一步返回 `{ rejected: true, reason }`、超过 `MAX_DOMAIN_EVENT_HOPS = 8` 跳上限、产出非 JSON 可序列化状态或抛出异常时，整笔草稿**原子丢弃、0 副作用回滚**。
- **确定性事件路由**：`DomainEvent` 指定 `targetPluginId` 时精确投递；未指定时按 `pluginId` 字典序广播给除发送源 `sourcePluginId` 外的全部激活且实现 `handleEvent` 的插件。
- **标准逻辑时钟**：通过 `clock.tick`（`CLOCK_TICK_EVENT_TYPE`）推进 `LogicalClockState`（`turn` / `elapsedHours` / `elapsedMinutes`），随楼层 `TurnMeta.logicalClock` 持久化并天然随 Swipe / 删楼回滚。

### 7.3 回合前暂存层（`StagedDraftState`）与不可变楼层隔离
- 已提交的 `Floor N` 快照永久不可变；玩家在 `Floor N` 之后、发送下一条消息之前执行的所有本地 0-Token `dispatchAction` 写入独立 `StagedDraftState`（锚定 `baseTurnUid` + `baseSwipeUid`，记录 `actionSeq`、`draftNamespaces`、`pendingFacts`、`logicalClock`）。
- 发送新消息触发 `commitTurn` 时，若 `StagedDraft` 与当前 `ancestorState` 的 `(turnUid, swipeUid)` 匹配，则自动以 `draftNamespaces` 为归约基线融合副 API 增量并清空暂存；若玩家撤销、改文或切换 Swipe，仅丢弃暂存，绝不污染 `Floor N`。

### 7.4 `Hub` / 动态 `Realm` 作用域与热启停
- `RealmManager` 管理模块热开关（`toggleable === false` 拒绝关闭）与当前 `RealmStateSlot`（`null` 表示处于 `hub`，非空表示处于动态副本 `realm`）。
- **激活判定**：模块仅在 `enabled === true` 且满足作用域规则（`global` 常驻；`hub` 仅在无激活副本时生效；`realm` 仅在激活副本内生效，且受副本 `enabledModuleIds` / `disabledModuleIds` 覆写）时处于激活态。
- **热关闭 0 Token 铁律**：未激活或熔断的模块在 `ContextAssembler` Layer A/B/C 贡献严格 0 字节，并自动从 `getSubApiExtractablePluginIds()` 中排除；`extractionMode === "none"` 模块同样 0 副 API Token。

### 7.5 三层 `ContextAssembler`、`HistoryDenoiser` 与深度 0 预掷骰池
- **Layer A（静态缓存前缀）**：按 `(manifest.order ASC, pluginId ASC)` 确定性拼接当前激活模块的 `gmPrompt`（及当前副本 `rulesPrompt`），字节级稳定吃满 Prompt Cache。
- **Layer B（历史去噪 + 动态 Codex 按需召回）**：
  - `HistoryDenoiser` 按距尾深度 `depthFromTail >= minDepth` 剥离/折叠旧楼层演出标签（默认 `<think>` 深度 0、`<director_notes>` 深度 2、`<fight>`/`<character>`/`<time>` 深度 4）；
  - 汇总静态世界书与激活插件产出的 `DynamicCodexEntry`，按 `alwaysOn` 或关键词匹配过滤后依 `priority DESC`（同优先级按 `id ASC`）在 `maxCodexBytes` 预算内召回，未命中条目贡献 0 字节。
- **Layer C（深度 0 实时尾锚）**：拼接当前激活模块 `formatSummary`、本回合 `StagedDraft.pendingFacts`（已执行确定性操作事实）与可选的确定性预掷骰池（`PreRolledDicePool`，基于 `turnUid + swipeUid` 驱动纯 TS Mulberry32 PRNG 生成 `d20` / `d100` / 伤害骰 / 无重复 MBTI 候选）。

### 7.6 零 DOM 声明式面板、重度视图槽与冷资产引用
- `DeclarativePanelSpec` 描述零 DOM 的统计条、键值、标签、文本、动作行与条目列表，由上层 `@mvu/ui` 统一渲染并桥接 `dispatchAction`。
- `CustomViewRenderer` 在 L0 仅定义 DOM 无关的 `CustomViewMountTarget = unknown` 与 `CustomViewBridge`（只读快照 + `dispatchAction` + 订阅），由 L3 `@mvu/ui` 负责 Shadow DOM 挂载与类型收窄。
- `ColdBlobRef`（`{ __coldBlob: true, hash, byteLength, mimeType, ... }`）作为第二梯队冷资产内容寻址引用占位符，保证热快照体积可控。
- `TurnMeta` 增补可选 V2 元字段（`activeRealmId?`、`enabledModuleIds?`、`logicalClock?`），`SnapshotStorageCodec` 仅在存在时校验透传，V1 快照保持 100% 字节级兼容。

---

## 8. 副 API 自愈编译器与模块产线契约（`STEP-02`）

- **结构化槽位编排（`@mvu/subapi`）**：`buildSubApiPrompt` 支持 4 个自定义提示词插入槽位 `SubApiCustomPromptSlot`（`"slot1_head" | "slot2_after_dsl" | "slot3_before_scene" | "slot4_tail"`）与内置抽取规格主体组合，并由 `filterExtractableSubApiPlugins` 自动剔除 `extractionMode === "none"` 或未激活插件。
- **四段清洗与容错自愈**：`cleanAndValidateSubApiReply` 严格按 `<think>` 剥离 → 围栏块倒序解析 → 单趟词法顶层 `{...}` 倒序解析 → Schema 校验执行；非关键（`criticality === "optional"`）插件校验失败以 `SubApiOptionalPluginError` 隔离上报而不拖垮关键插件提交；`SUBAPI_RECOMMENDED_REPAIR_ATTEMPTS` 与 `classifySubApiError` 驱动自动词法自愈与重试。
- **9 门禁插件一致性套件与脚手架**：
  - `@mvu/host-mock` 导出 `runPluginConformanceSuite` 验证插件纯函数性、确定性、熔断隔离、快照预算与热关闭 0-Token 契约；
  - `npm run create:module`（`scripts/create-module.mjs`）生成符合星型依赖与 `ES2022 + types: []` 铁律的标准 V2 插件骨架。

---

## 9. 标准业务插件、重度视图与压测模块注册表（`STEP-03` / `STEP-05` / `STEP-07`）

| 包名 | 注册 ID (`id`) | 作用域 (`scope`) | 关键度 (`criticality`) | 抽取模式 (`extractionMode`) | 职责边界 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `@mvu/plugin-core-stats-ref` | `core-stats-ref` | `global` (V1 缺省) | `critical` | `subapi` | V1 兼容参考验证插件（HP/金币/背包/关系） |
| `@mvu/plugin-mvu-base` | `mvu-base` | `global` | `critical` | `subapi` | Masic v8.1.0 核心角色状态、关系与基础底座 |
| `@mvu/plugin-d20-combat` | `d20-combat` | `global` | `optional` | `subapi` | D20 战斗遭遇、检定与先攻状态机 |
| `@mvu/plugin-items-economy` | `items-economy` | `global` | `optional` | `subapi` | 背包、装备、货币与物品流转经济系统 |
| `@mvu/plugin-atlas` | `atlas` | `global` | `optional` | `subapi` | 拓扑地图节点、危险度与角色微雕志状态 |
| `@mvu/plugin-memory-codex` | `memory-codex` | `global` | `optional` | `subapi` | 近期记忆窗口与动态 Codex 条目召回 |
| `@mvu/plugin-stress-anomalies` | `stress-anomalies` | `realm` | `optional` | `subapi` | STEP-07 副本态异常禁忌豁免压测插件 |
| `@mvu/plugin-stress-crafting` | `stress-crafting` | `hub` | `optional` | `none` | STEP-07 大本营 0-Token 合成与 `ColdBlobRef` 压测插件 |
| `@mvu/plugin-stress-pawnshop` | `stress-pawnshop` | `hub` | `optional` | `none` | STEP-07 大本营 0-Token 当铺经营压测插件 |
| `@mvu/view-atlas` | `view-atlas-canvas` | 视图槽 (`atlas`) | — | — | L3 拓扑地图 Canvas 交互视图（挂载至 `CustomViewHost`，零硬编码依赖 `@mvu/plugin-atlas`） |

---

## 10. L3 UI 双轨渲染、结构化标签卡片与主题契约（`STEP-04`）

- **双轨插件渲染**：`@mvu/ui` 仅通过协议插座渲染插件界面：
  1. 声明式零 DOM 轨：`DeclarativePanelRenderer` 渲染插件 `DeclarativePanelSpec` 并回传 `dispatchAction`；
  2. 重度自定义视图轨：`CustomViewHost` + `createCustomViewRegistry` / `createCustomViewBridge` 按槽位挂载 `CustomViewRenderer`（如 `@mvu/view-atlas`、`@mvu/stage-hd2d`、`@mvu/studio-paint`）。
- **结构化剧情标签卡片**：`StructuredTagCards` 与 `structuredTags.ts` 无损解析并安全渲染 `<fight>`、`<character>`、`<time>`、`<director_notes>` 等结构化演出标签（严禁 `innerHTML` / `dangerouslySetInnerHTML`）。
- **内置主题与暂存条**：`MvuUiThemeId = "default" | "hd2d" | "cyber" | "parchment"`（全套样式零 `rem`）；`StagedDraftBar` 展示并允许丢弃当前回合前 0-Token 本地暂存操作。

---

## 11. 独立端平权、冷资产存储与 `.mvusave.json` 便携存档契约（`STEP-06`）

- **存储键与持久化契约**：
  - IndexedDB / 降级 WAL：`WAL_LOCALSTORAGE_KEY = "mvu_core_studio_wal_v1"`（全站 LRU 上限 ≤ 6 笔，全链路 `try/catch` 隔离配额异常）；
  - 冷资产存储：`COLD_BLOB_IDB_DB_NAME = "mvu_core_studio_cold_blobs"`、`COLD_BLOB_IDB_STORE_NAME = "blobs"`（`keyPath: "hash"`），通过 `createBrowserColdBlobStore` 管理 `ColdBlobRef`；
  - 便携存档信封：`MVU_PORTABLE_SAVE_FORMAT = "mvu-portable-save"`、`MVU_PORTABLE_SAVE_SCHEMA_VERSION = 1`（`exportPortableSave` / `importPortableSave`）；
  - 暂存草稿持久化：`STAGED_DRAFT_STORAGE_PREFIX`（`@mvu/host-mock` 刷新恢复未提交草稿）。
- **独立端 LLM 零密钥落盘铁律**：`@mvu/host-mock` 通过 `createMemoryLlmSessionStore` 仅在内存态保存 OpenAI 兼容主/副 API Key，配置校验强制调用单参数 `validateLlmEndpointUrl`（仅放行 `http:` / `https:`）。
- **`host-st` V2 默认装配**：`bootHostSt()` 默认开启 `registerV2DefaultPack: true`，自动挂载 V2 5 大标准插件与 `@mvu/view-atlas`。

---

## 12. 视觉像素体系与按需懒加载接线契约（`STEP-08a` ~ `STEP-08d`）

- **分层边界**：
  - `@mvu/pixel-core`（L2 零 DOM）：像素调色板、`atomicUtils`、`worldAdapters`、`cqPixelEngine`、`rigLib`、`semanticCodec`（1D 语义编解码）、`charCompiler`、`cardAdapter`、`imageToRig`、`subapiPainter`；严格锁死 `ES2022 + types: []`。
  - `@mvu/stage-hd2d`（L3 懒加载 DOM/Canvas）：导出 `HD2D_STAGE_RENDERER_ID = "hd2d-pixel-theater"`、`HD2D_STAGE_VIEW_ID = "view-hd2d-stage"`、`HD2D_STAGE_PLUGIN_ID = "stage-hd2d"`，同时实现 `StageRenderer` 与 `CustomViewRenderer`，接管 `<fight>` / `<character>` / `<check>` / `<loot>` / `<vignette>` 像素演出。
  - `@mvu/studio-paint`（L3 懒加载 DOM/Canvas）：导出 `STUDIO_PAINT_VIEW_ID = "view-studio-paint"`、`STUDIO_PAINT_PLUGIN_ID = "studio-paint"`，以 `CustomViewRenderer` 形态提供 7 标签页 1D 像素绘画工坊（`char` / `part` / `worldpack` / `freedraw` / `img2rig` / `subapi` / `stage`）。
- **双宿主按需懒加载契约**：
  - `@mvu/host-mock` 通过 `createVisualLazyManager` / `loadHd2dStagePack` / `loadStudioPaintPack` 执行 Vite 动态 `import()` 独立分包加载，不阻塞首屏；
  - `@mvu/host-st` 通过 `chunkFileNames: "chunks/[name]-[hash].js"` 输出单扩展原生 ESM 懒加载分包（不膨胀首屏 `index.js`），提供 `loadHd2dStage()` / `loadStudioPaint()`（及外部挂接插槽 `mountLazyStagePack` / `mountLazyCustomView`），并在集合控制台抽屉内收口 ST `ConnectionManager` Profile 只读下拉选择（`listStConnectionProfiles`）、视觉一键加载与主题持久化。

---

## 13. V3 通用提示词插座、一字不改资产包与 `<UpdateVariable>` 双轨契约

- **通用插座（`@mvu/protocol`）**：导出 `MvuPromptPack`、`MvuPromptSection`、`MvuPromptOverrideMap`、`resolvePromptSection`，彻底将规则文本与微内核解耦。
- **一字不改官方资产包（`@mvu/plugin-masic-prompt-pack`）**：分别导出 `MASIC_V810_MAIN_GM_PACK`（原版 `UID=1/2/3`）与 `MASIC_V810_SUBAPI_PACK`（原版 `UID=4/5/6` + 原生 3 套副 API 宪章），由单测通过精确长度与 FNV-1a 校验和永久锁死零删减。
- **零污染外部世界书模式（`@mvu/kernel`）**：`ContextAssemblerInput.includePluginGmPrompts = false` 时 Layer A 严格贡献 0 字节，确保与用户 SillyTavern 原生世界书/预设零冲突。
- **双轨副 API 解析（`@mvu/subapi`）**：`cleanAndValidateSubApiReply` 与 `dslBridge.ts`（零 `eval`、引号感知括号配对词法扫描）同时支持 JSON Delta 与原生 `<UpdateVariable>` DSL（`_.set`/`_.add`/`_.unset`/`_.dmg`/`_.heal`/`_.rest`/`_.lore`）。



## 附录：单仓 23 包目录拓扑与核心运行时算法细则（自 GEMINI.md 下沉）

### A.1 Monorepo 23 包完整目录树
```text
mvu-core-studio/
├── GEMINI.md                        # 单仓工程宪法（硬上限 ≤ 15 KB）
├── CONTRACTS.md                     # 跨包接口契约、5 模式祖先查找、M0 真机实录与本附录
├── ART_DIRECTION.md                 # 全仓像素美术与剧场演出总纲（HD-2D × CQ）
├── .nvmrc                           # Node 22 单一真相源（22）
├── .ai-ops.json                     # 统一 L1-L4 门禁与受保护路径契约
├── package.json                     # 根工作区与统一校验入口（engines.node >= 22.12.0）
├── tsconfig.{,base.,test.}json       # Project References + 根级测试类型校验
├── scripts/                         # check-boundaries / check-public-api / create-module / verify-host-st / verify-visual
├── .github/workflows/               # pr-check / sync-drive-audit / deploy-preview / publish-st-ext (全量 SHA 锁定)
└── packages/
    ├── protocol/                    # @mvu/protocol             L0 纯类型/插座/编解码与基础抽象（零 DOM）
    ├── kernel/                      # @mvu/kernel               L1 纯 TS 确定性微内核 + Golden Replay（零 DOM）
    ├── subapi/                      # @mvu/subapi               L1.5 副 API 5 槽位裁剪/清洗/自愈/重试（零 DOM）
    ├── plugins/                     # L2 零 DOM 规则插件（core-stats-ref / mvu-base / d20-combat / items-economy / atlas / memory-codex / masic-prompt-pack / stress-{anomalies,crafting,pawnshop}）
    ├── importers/st/                # @mvu/importer-st          ST 原生世界书/角色卡纯数据导入器
    ├── presets/{masic,coc-ref}/     # @mvu/preset-*             可插拔规则包与阶段投影预设
    ├── views/atlas-canvas/          # @mvu/view-atlas           L3 拓扑地图 Canvas 重度自定义视图
    ├── visual/{pixel-core,stage-hd2d,studio-paint}/ # 像素内核 + 懒加载 HD-2D 剧场 + 1D 绘画工坊
    ├── ui/                          # @mvu/ui                   L3 Shadow DOM 展开式控制台 + 楼层卡片
    ├── host-mock/                   # @mvu/host-mock            宿主 A：模拟酒馆测试外壳（Pages 预览）
    └── host-st/                     # @mvu/host-st              宿主 B：ST 极薄单文件扩展桥接壳（含 public/manifest.json）
```

### A.2 跨包 `tsconfig` 与条件导出细则
- `tsconfig.base.json` 统一 `"moduleResolution": "Bundler"`、`"composite": true`、`"emitDeclarationOnly": true`、`"outDir": "${configDir}/.tsc-out"`；`.tsc-out/` 与 `*.tsbuildinfo` 入 `.gitignore`。
- 各包生产 `tsconfig.json` 锁死 `"rootDir": "./src"`、排除 `**/*.test.{ts,tsx}` 且 `"types": []`；`@mvu/ui` 与宿主包通过 `src/css-inline.d.ts` 支持 `?inline` 而不引入 `@types/node`。
- 各包 `package.json` 的 `exports["."]` 统一 `{ "types": "./.tsc-out/index.d.ts", "default": "./src/index.ts" }`；禁止跨包相对路径导入及 workspace 深层子路径导入。

### A.3 副 API 四段清洗管道与 IndexedDB WAL 恢复细则
- **四段清洗管道**：① 大小写不敏感非贪婪剥离成对 `<think>...</think>`，残留孤立 `</think>` 截断其前，残留未闭合 `<think>` 截断其后 → ② 提取所有 JSON 围栏块并自后向前尝试 Parse + Schema 校验；若无有效围栏，降级执行从左向右单趟词法状态机收集顶层平衡 `{...}` 切片 `[start, end]` 并倒序逐个尝试 Parse + Schema 校验（强制 `.finite()`、上下界与长度上限）；每次副 API 绑定 `chatEpoch + generationToken + AbortControllerLike` 三级作废令牌，经 `SchedulerLike` 防抖与 35s 硬超时。
- **IndexedDB WAL 恢复**：每次 `committed` 立即调 `saveChatConditional()`，并配套异步 IndexedDB WAL（按聊天保留最近 3 笔；降级 `localStorage` 时全站 LRU ≤ 6 笔且全链路 `try/catch` 隔离配额异常）。重开聊仅在**同一 `chatId` + `.jsonl` 非用户楼层 `send_date` 与规范化正文指纹一致（优先激活 Swipe，必要时遍历 `swipes[]`）+ 目标槽位为空或时间戳严格更旧**全匹配时自动补写，否则丢弃。
