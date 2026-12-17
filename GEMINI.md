# MVU Core Studio — 单仓工程宪法（GEMINI.md｜V2.5）

> 本文件为 `mvu-core-studio` 唯一单仓工程规范（L2 宪法）；跨包接口签名、23 包目录拓扑、5 模式祖先查找、M0 真机实录与详细算法细则均沉淀在 [CONTRACTS.md](./CONTRACTS.md)。  
> 仓属性：公开自用仓库（Public，零密钥入库，无对外维护承诺）；配置存储键：`extension_settings['mvu_core_studio']`。  
> 视觉与外部资产索引：凡修改 `packages/visual/*` 须同步遵守 [ART_DIRECTION.md](./ART_DIRECTION.md)；ST 原生配套预设/正则/世界书查阅入口见 [README.md](./README.md)（外链 `MVU-Project-Masic/tavern-suite`）。  
> 体积红线：本文件硬上限 **≤ 15 KB（15,360 B）**（与 `_ai-ops` 统一标准对齐，由 `check-boundaries.mjs` 强制机拦），后续细则一律下沉至 `CONTRACTS.md` 或 AST 门禁。

## 1. 技术栈、运行时与依赖管控

- **运行时单一真相源**：`.nvmrc`（`22`）+ `package.json` `engines.node`（`>=22.12.0`）；全部 4 条 GitHub Actions 工作流锁定 40 位 Commit SHA 并读取 `node-version-file: .nvmrc`，云端沙盒冷启动通过 `python3 _ai-ops/scripts/bootstrap.py --repo mvu-core-studio --ensure-tools` 自动对齐用户态 Node 22。
- **核心 4 件套**：TypeScript（`>= 5.5`，`strict: true`）、React、Vite、Vitest（`^5.1.2`）。
- **特批运行时依赖**：副 API 运行时校验仅限 1 个零依赖 Schema 库（`valibot`）；剧情渲染采用手写纯 React 受限 Markdown 解析器 + 有界 LRU 缓存（上限 60 条），零新增渲染依赖。
- **依赖禁令**：未经当轮人工明确批准，严禁新增第三方依赖或修改锁文件。

## 2. 星型 Monorepo 依赖矩阵（`tsc --build` + `check-boundaries.mjs` 机拦）

| 包 / 层级 | 允许依赖的 Workspace 包 | 编译期 `lib` / `types` 铁律 | 宿主 / DOM 权限 |
| :--- | :--- | :--- | :--- |
| `@mvu/protocol` | **无** | `lib: ["ES2022"]`, `types: []` | 零 DOM、零 Node、零 `crypto`、零 ST 全局 |
| `@mvu/kernel` / `@mvu/subapi` / `@mvu/pixel-core` | `@mvu/protocol` | `lib: ["ES2022"]`, `types: []` | 零 DOM、零 Node、零 `crypto`、零 ST 全局 |
| `@mvu/plugin-*` | `@mvu/protocol` | `lib: ["ES2022"]`, `types: []` | 零 DOM、零 Node、零 `crypto`、零 ST 全局、禁插件互引 |
| `@mvu/ui` / `@mvu/view-*` / `@mvu/stage-hd2d` / `@mvu/studio-paint` | `@mvu/protocol`, `@mvu/kernel`, `@mvu/subapi`, `@mvu/pixel-core` | 允许 DOM（`types: []` + `css-inline.d.ts`） | 禁硬编码引用 `@mvu/plugin-*`、禁 ST 全局 |
| `@mvu/host-mock` | 除 `@mvu/host-st` 外的全部包 | 允许 DOM | 禁引用 `@mvu/host-st`、禁 ST 全局 |
| `@mvu/host-st` | 除 `@mvu/host-mock` 外的全部包 | 允许 DOM | **唯一**允许接触 SillyTavern 全局对象的包；业务插件仅经 `@mvu/preset-*` 装配 |

- **零 DOM 抽象**：`AbortSignalLike`、`AbortControllerLike`、`SchedulerLike` 与纯 TS `utf8ByteLength()` 统一定义于 `@mvu/protocol`；确定性哈希（FNV-1a）与 PRNG（Mulberry32）内置于 `@mvu/kernel`。
- **跨包解析与 `tsconfig` 细则**：见 `CONTRACTS.md` 附录 A.1–A.2（禁止跨包相对路径及深层子路径导入，`.tsc-out/` 与 `*.tsbuildinfo` 入 `.gitignore`）。

## 3. 统一校验入口与打包/发布硬契约

- **安装命令**：`npm ci`；**安全审计**：`npm audit --omit=optional --audit-level=high`（已纳入 `pr-check.yml`）。
- **唯一全量校验命令**：`npm run check`（串联 `tsc --build`、`tsc --noEmit -p tsconfig.test.json`、`biome lint --error-on-warnings .`、`biome format .`、`vitest run --coverage`、`check-boundaries.mjs`、`check-public-api.mjs`、`npm run build`、`verify-host-st.mjs`）+ L3 视觉门禁 `npm run verify:visual`（6 视口 2x HiDPI，已纳入 `pr-check.yml` 与 `.ai-ops.json`）。
- **`packages/host-mock/vite.config.ts`**：归一化尾部斜杠（`VITE_BASE_PATH || './'`），防止根域名部署出现 `//` 协议相对路径。
- **`packages/host-st/vite.config.ts` 四项硬契约**：
  1. Vite Library Mode，`formats: ['es']`，固定入口 `index.js`，与 `public/manifest.json` `js` 字段一致（禁声明 `css`）；
  2. `define: { 'process.env.NODE_ENV': JSON.stringify('production') }`，由 `verify-host-st.mjs` AST 校验入口与全部分包零 `process.env` 访问；
  3. `rollupOptions.output.chunkFileNames: 'chunks/[name]-[hash].js'` 支持视觉包按需懒加载，产物目录严格白名单（仅 `manifest.json`、`index.js`、`chunks/*.js`）；
  4. 优先通过 `window.SillyTavern.getContext()` 获取 ST API，若确需导入酒馆核心模块须在 `rollupOptions.external` 声明并固化于 `CONTRACTS.md`。
- **`st-release` 发布纪律**：仅 `main` 推送触发；job 级最小权限 `contents: write`；发布前必校验 `manifest.json` 与 `index.js` 非空后再清树；无产物变更跳过提交；线性快进追加，**严禁 `force-push`**。

## 4. Git、门禁与安全红线

1. **Git 与同步纪律**：遵循 `_ai-ops/SECURITY_AND_SYNC.md`；严禁直推 `main`、严禁 `force-push`、严禁 `git add -A/-u/.`、严禁 `reset/rebase/amend/stash`；仅允许白名单路径 `git add -- <paths>`，默认由人工在 PR 合入（获当轮明确特许且 CI 全绿时允许顺序 `gh pr merge`）。
2. **门禁防作弊铁律**：严禁删弱既有测试或调松断言/阈值；严禁 `: any`、`as any`、`<any>`、`as unknown as`（含拆行中转）及任何 `@ts-*`/`biome-ignore`/`eslint-disable` 抑制注释；未经明确特批，严禁改动 `.ai-ops.json` 中列明的受保护路径（`.github/workflows/`、`scripts/`、`.agents/`、`tsconfig*.json`、`vitest.config.ts`、`package.json`、锁文件、`manifest.json`、`GEMINI.md`、`CONTRACTS.md`）。
3. **安全与零污染铁律**：严禁提交 `.env`（仅允许模板）、私钥/证书（`*.pem`/`*.key`/`*.p12`/`*.pfx`/`*.jks`/`id_rsa`/`id_ed25519`）、`dist/`、`scratch/`、`node_modules/` 或硬编码密钥；严禁明文存储副 API Key；严禁将状态账本或日志写入聊天正文；严禁裸用 `innerHTML`/`outerHTML`/`insertAdjacentHTML`/`dangerouslySetInnerHTML`/`eval`/`new Function`/`document.write`/jQuery `.html()`；所有外链校验必用单参数 `new URL(raw)` 且仅放行 `http:`/`https:` 并附 `rel="noopener noreferrer"`。

## 5. 运行时核心硬契约（算法细则见 `CONTRACTS.md` 附录 A.3）

- **不可变 UID 与 PRNG**：严禁依赖会因删楼/删 Swipe 塌陷的 `floorIndex` 与数字 `swipeId`；`turnUid` 与 `swipeUid` 驱动脏检测与确定性 PRNG。
- **存储与防丢档**：`SnapshotStorageCodec` 默认每 AI 楼全量快照 + 纯 TS `utf8ByteLength()` 双阈值管控（8 KB 预警 / 16 KB 单槽熔断）；`committed` 后立即 `saveChatConditional()` 并写异步 IndexedDB WAL（每聊保留 3 笔，降级 `localStorage` 全站 LRU ≤ 6 笔），重开聊严格按 `.jsonl` 已落盘 `chatId` + `send_date` + 规范化正文指纹全匹配补写。
- **生命周期防串台**：`dispose()`、`CHAT_CHANGED` 与零状态楼层必须显式 `setExtensionPrompt(KEY, '')` 并释放全部监听、计时器、LRU 与 React 挂载点。
- **副 API 与并发**：`onBeforeGenerate` 首行必做 `if (dryRun || type === 'quiet' || quietReentrancyDepth > 0) return`；四段清洗管道（剥离 `<think>` → JSON 围栏倒序校验 → 词法状态机顶层 `{...}` 倒序校验 → Schema 强校验）绑定 `chatEpoch + generationToken + AbortControllerLike` 三级作废令牌与 35s 硬超时。
- **Shadow DOM 与安卓窄屏**：样式经 `?inline` 或 `adoptedStyleSheets` 注入 ShadowRoot，全包严禁 `rem`（统一 `px` 或 `:host` 变量）；冒泡阶段仅对键盘事件调 `stopPropagation()`（禁无差别 `preventDefault()`）；`visualViewport` 可用时接管容器高度与 `offsetTop`。

## 6. 反套壳与旧资产零删改铁律（V3）

- **严禁重造酒馆套壳**：聊天流、输入框、角色卡、预设、静态世界书一律归还 SillyTavern 原生处理。
- **展开式独立控制台**：`@mvu/ui` 严格采用「轻量悬浮球 + 展开式独立集合控制台」+ 楼层原地卡片/剧场组件，零遮挡原生界面。
- **旧资产零删改**：严禁删改旧仓库 `worldbook`/`preset`/`regex`；`host-st` 默认 `includePluginGmPrompts: false`。
- **`host-mock` 定位**：仅作模拟酒馆测试外壳保留，不包装为独立 RPG 客户端。
