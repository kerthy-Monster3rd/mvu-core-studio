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

- 构建产物目录 `packages/host-st/dist/` 实行严格白名单，仅允许包含 `manifest.json` 与 `index.js`（由 `scripts/verify-host-st.mjs` 在 PR 与发布双端拦截）。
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

