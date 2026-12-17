# MVU Core Studio — 单仓工程宪法（GEMINI.md｜V2.4）

> 本文件为 `mvu-core-studio` 唯一单仓工程规范（L2 宪法）；跨包接口签名、5 模式祖先查找函数与 M0 真机实录一律沉淀在 `CONTRACTS.md`。  
> 仓属性：公开自用仓库（Public，零密钥入库，无对外维护承诺）；配置存储键：`extension_settings['mvu_core_studio']`。  
> 视觉与外部资产索引：凡修改 `packages/visual/*` 像素渲染、配色、光影、角色/道具资产或剧场演出，须同步遵守根目录 [ART_DIRECTION.md](./ART_DIRECTION.md)；SillyTavern 原生配套预设/正则/完整世界书不混入本仓，查阅入口见 [README.md](./README.md)（外链指向 `MVU-Project-Masic/tavern-suite`）。  
> 体积红线：本文件硬上限 **≤ 20 KB**（低于 AGY 单文件 24 KB 规则截断线），后续经验沉淀接近上限时将细则下沉至 `CONTRACTS.md` 或 AST 门禁。

---

## 1. 技术栈与依赖管控

- **核心 4 件套**：TypeScript（`>= 5.5`，`strict: true`）、React、Vite、Vitest。
- **允许的运行时特批依赖**：
  - 副 API 回包运行时校验：仅限 **1 个**零依赖微型 Schema 库（`valibot` 或 `zod`，M0 选定锁定，推荐 `valibot`）；
  - 剧情渲染：手写纯 React 节点受限 Markdown 解析器 + 有界 LRU 缓存（上限 60 条），零新增渲染依赖。
- **禁令**：未经当轮人工明确批准，严禁新增任何第三方依赖（尤其 UI 组件库、重型状态库、富文本/Markdown 第三方库）或擅自修改锁文件。

---

## 2. 星型 Monorepo 拓扑与单向依赖矩阵

```text
mvu-core-studio/
├── GEMINI.md                        # 本文件（单仓工程宪法，≤ 20 KB）
├── CONTRACTS.md                     # 跨包接口契约、5 模式祖先查找与 M0 6 项真机实录
├── ART_DIRECTION.md                 # 全仓像素美术与剧场演出总纲（HD-2D × CQ）
├── package.json                     # 根工作区与统一校验入口（npm run check）
├── tsconfig.base.json               # 公共 TS 严格配置（strict: true, composite: true, moduleResolution: Bundler）
├── tsconfig.json                    # Solution tsconfig（Project References 根入口）
├── tsconfig.test.json               # 根级全仓测试类型校验配置（jsx: react-jsx, DOM + ES2022）
├── scripts/
│   ├── check-boundaries.mjs         # TypeScript AST 静态边界与安全门禁（零新增依赖）
│   ├── check-public-api.mjs         # 23 包公共导出与零 any 门禁
│   ├── create-module.mjs            # V2 模块脚手架生成器（npm run create:module）
│   ├── verify-host-st.mjs           # host-st 单文件 ES 产物与零 process.env 门禁（PR 与发布共用）
│   └── verify-visual.py             # 6 视口 2x HiDPI 无头 Chromium 视觉验收脚本
├── .github/workflows/
│   ├── pr-check.yml                 # PR 必过门禁（npm run check）
│   ├── sync-drive-audit.yml         # 云端盲审同步（ci 分支级并发，sync 补拉默认分支后全仓串行）
│   ├── deploy-preview.yml           # 仅 main 触发：先跑 npm run check，再部署 Pages 预览
│   └── publish-st-ext.yml           # 仅 main 触发：先跑 npm run check，串行清树线性追加至 st-release
└── packages/
    ├── protocol/                    # @mvu/protocol             L0 纯类型/插座/编解码与基础抽象（零 DOM）
    ├── kernel/                      # @mvu/kernel               L1 纯 TS 确定性微内核 + Golden Replay（零 DOM）
    ├── subapi/                      # @mvu/subapi               L1.5 副 API 5 槽位裁剪/清洗/自愈/重试（零 DOM）
    ├── plugins/                     # L2 零 DOM 规则插件（禁止插件互引）
    │   ├── core-stats-ref/          # @mvu/plugin-core-stats-ref V1 兼容参考验证插件
    │   ├── mvu-base/                # @mvu/plugin-mvu-base      核心角色/状态/标签底座（critical）
    │   ├── d20-combat/              # @mvu/plugin-d20-combat    D20 战斗与检定规则插件
    │   ├── items-economy/           # @mvu/plugin-items-economy 背包/装备/货币与交易插件
    │   ├── atlas/                   # @mvu/plugin-atlas         拓扑地图与角色微雕志状态插件
    │   ├── memory-codex/            # @mvu/plugin-memory-codex  记忆摘要与动态 Codex 召回插件
    │   ├── masic-prompt-pack/       # @mvu/plugin-masic-prompt-pack 原生副 API 提示词与 DSL 路由包
    │   └── stress-{anomalies,crafting,pawnshop}/ # STEP-07 极限四合一与 300 轮耐力压测插件
    ├── importers/st/                # @mvu/importer-st          ST 原生世界书/角色卡纯数据导入器
    ├── presets/{masic,coc-ref}/     # @mvu/preset-*             可插拔规则包与阶段投影预设
    ├── views/
    │   └── atlas-canvas/            # @mvu/view-atlas           L3 拓扑地图 Canvas 重度自定义视图
    ├── visual/
    │   ├── pixel-core/              # @mvu/pixel-core           L2 零 DOM 像素微内核与 1D 语义编解码器
    │   ├── stage-hd2d/              # @mvu/stage-hd2d           L3 懒加载 HD-2D 战斗/非战剧场渲染包
    │   └── studio-paint/            # @mvu/studio-paint         L3 懒加载 1D 像素绘画工坊视图包
    ├── ui/                          # @mvu/ui                   L3 Shadow DOM 全屏手机 RPG 壳 + 双轨面板/卡片
    ├── host-mock/                   # @mvu/host-mock            宿主 A：独立模拟宿主 + 直连 LLM（Pages 预览）
    └── host-st/                     # @mvu/host-st              宿主 B：ST 极薄单文件扩展桥接壳
        └── public/manifest.json     # ST 扩展清单源（随构建输出至产物根目录）
```

### 2.1 强制星型依赖矩阵（由 `tsc --build` + `check-boundaries.mjs` 双重机拦）

```text
                    ┌──▶ @mvu/kernel ─────────┐
                    ├──▶ @mvu/subapi ─────────┼──▶ @mvu/ui | @mvu/view-* | @mvu/stage-hd2d | @mvu/studio-paint
@mvu/protocol ◀─────┼──▶ @mvu/pixel-core ─────┘                        │
                    └──▶ @mvu/plugin-* ────────────────────────────────┴──▶ @mvu/host-mock | @mvu/host-st
```

| 包 / 层级 | 允许依赖的 Workspace 包 | 编译期 `lib` / `types` 铁律 | 宿主 / DOM 权限 |
| :--- | :--- | :--- | :--- |
| `@mvu/protocol` | **无** | `lib: ["ES2022"]`, `types: []` | 零 DOM、零 Node、零 `crypto`、零 ST 全局 |
| `@mvu/kernel` | `@mvu/protocol` | `lib: ["ES2022"]`, `types: []` | 零 DOM、零 Node、零 `crypto`、零 ST 全局 |
| `@mvu/subapi` | `@mvu/protocol` | `lib: ["ES2022"]`, `types: []` | 零 DOM、零 Node、零 `crypto`、零 ST 全局 |
| `@mvu/plugin-*` | `@mvu/protocol` | `lib: ["ES2022"]`, `types: []` | 零 DOM、零 Node、零 `crypto`、零 ST 全局、禁插件互引 |
| `@mvu/pixel-core` | `@mvu/protocol` | `lib: ["ES2022"]`, `types: []` | 零 DOM、零 Node、零 `crypto`、零 ST 全局 |
| `@mvu/ui` / `@mvu/view-*` / `@mvu/stage-hd2d` / `@mvu/studio-paint` | `@mvu/protocol`, `@mvu/kernel`, `@mvu/subapi`, `@mvu/pixel-core` | 允许 DOM（`types: []` + `css-inline.d.ts`） | 禁硬编码引用 `@mvu/plugin-*`、禁 ST 全局 |
| `@mvu/host-mock` | 除 `@mvu/host-st` 外的全部包 | 允许 DOM | 禁引用 `@mvu/host-st`、禁 ST 全局 |
| `@mvu/host-st` | 除 `@mvu/host-mock` 外的全部包 | 允许 DOM | **唯一**允许接触 SillyTavern 全局对象的包 |

- **零 DOM 基础抽象（`ES2022` + `types: []` 无报错铁律）**：`TextEncoder`、`AbortSignal`、`AbortController`、`setTimeout`/`clearTimeout` 均不在 `lib.es2022.d.ts` 中，因此 `@mvu/protocol` 统一定义宿主无关的 `AbortSignalLike`、`AbortControllerLike`、`SchedulerLike`（供 `@mvu/subapi` 防抖、35s 超时与退避重试）及纯 TS `utf8ByteLength(str: string): number`；确定性哈希与 PRNG 在 `@mvu/kernel` 内置纯 TS 实现（FNV-1a + Mulberry32），UID 生成通过 `HostAdapter` 注入或纯 TS 生成。
- **跨包解析与构建产物契约**：
  - `tsconfig.base.json` 统一配置 `"moduleResolution": "Bundler"`、`"composite": true`、`"emitDeclarationOnly": true`、`"outDir": "${configDir}/.tsc-out"`（依赖 TS ≥ 5.5 `${configDir}`，或在各包 `tsconfig.json` 显式声明 `"outDir": "./.tsc-out"`，严禁在根 base 写死相对路径 `./.tsc-out` 导致多包产物碰撞；`.tsc-out/` 与 `*.tsbuildinfo` 须入 `.gitignore`）；
  - 各包生产 `tsconfig.json` 锁死 `"rootDir": "./src"`、排除 `**/*.test.{ts,tsx}` 且 `"types": []`；`@mvu/ui`（及宿主包）通过极简 `src/css-inline.d.ts`（`declare module '*.css?inline' { const src: string; export default src; }`）支持 Vite 样式内联而不引入 `@types/node`；
  - 根级 `tsconfig.test.json` 配置 `jsx: "react-jsx"` 与 `lib: ["ES2022", "DOM", "DOM.Iterable"]`，所有单测显式 `import { describe, it, expect, vi } from 'vitest'` 并参与 CI 类型检查；
  - 各包 `package.json` 的 `exports["."]` 统一采用条件导出 `{ "types": "./.tsc-out/index.d.ts", "default": "./src/index.ts" }`，使 `tsc --build` 校验 Project References 与 Vite/Vitest 源码直解互不冲突；禁止跨包相对路径导入及 workspace 深层子路径导入（如 `@mvu/kernel/src/...`）。

---

## 3. 统一校验入口与打包/发布硬契约

- **运行时版本契约（单一真相源）**：`.nvmrc`（`22`）+ `package.json` `engines.node`（`>=22.12.0`）；4 条 GitHub Actions 工作流统一读取 `node-version-file: .nvmrc`，云端沙盒冷启动通过 `bootstrap.py --repo mvu-core-studio --ensure-tools` 自动安装用户态 Node 22（`$HOME/.local/node/bin`），杜绝三端版本漂移。
- **安装命令（`INSTALL_CMD`）**：`npm ci`
- **唯一本地/CI 校验命令（`CI_CMD`）**：`npm run check`
  - 串联执行：`tsc --build && tsc --noEmit -p tsconfig.test.json && biome lint --error-on-warnings . && biome format . && vitest run --coverage && node scripts/check-boundaries.mjs && node scripts/check-public-api.mjs && npm run build && node scripts/verify-host-st.mjs`
  - `npm run build` 产出 `host-mock`（Pages 预览）与 `host-st`（ST 扩展）双宿主产物，紧接由 `verify-host-st.mjs` 在 PR 阶段即验证 `host-st` 单文件与零 `process.env` 契约。
- **`packages/host-mock/vite.config.ts`**：归一化尾部斜杠，配置 `const raw = process.env.VITE_BASE_PATH || './'; base: raw.endsWith('/') ? raw : `${raw}/``（防止根域名部署出现 `//` 协议相对路径）。
- **`packages/host-st/vite.config.ts` 四项硬契约**：
  1. 启用 Vite Library Mode，`formats: ['es']`，固定产出入口文件名 `index.js`，与 `public/manifest.json` 的 `js` 字段严格一致（`manifest.json` 禁声明 `css`）；
  2. 显式配置 `define: { 'process.env.NODE_ENV': JSON.stringify('production') }`，且经 `scripts/verify-host-st.mjs` AST 验证最终产物零运行时 `process.env` 访问；
  3. 配置 `rollupOptions.output.chunkFileNames: 'chunks/[name]-[hash].js'` 支持视觉包原生 ESM 按需离线懒加载，产出目录实行严格白名单（根目录仅允许 `manifest.json`、`index.js` 与可选 `chunks/*.js`，严禁任何多余 `.css`/`.map` 或其他子目录，且 `verify-host-st.mjs` 对入口与全部分包均执行 AST 零 `process.env` 校验）；
  4. 宿主对接优先通过 `window.SillyTavern.getContext()` 获取 ST API，若 M0 实测确需导入酒馆核心模块，须在 `rollupOptions.external` 显式声明并在 `CONTRACTS.md` 固化路径解析方案。
- **`st-release` 自动发布纪律**：仅 `main` 推送触发；先跑 `npm run check`；全仓 `concurrency`（`cancel-in-progress: false`）；已有分支清旧使用 `git rm -rf --ignore-unmatch .`；无文件树变更跳过提交；有变更线性快进追加提交，**严禁 `force-push`**。

---

## 4. 固定 Git、门禁与安全红线（AGY 全局常驻遵守）

1. **Git 铁律**：
   - 严禁直推 `main`、严禁 `git push -f` / `--force-with-lease`；未经当轮明确特批，严禁执行 `gh pr merge`（获当轮明确特许且 `npm run check` 全绿后，允许通过 `gh pr merge` 顺序合入 PR）；
   - 严禁 `git add -A` / `git add -u` / `git add .`，必须严格按当轮任务白名单精确 `git add <path>`；
   - 严禁使用 `git reset`、`git rebase`、`git commit --amend`、`git stash`（撤销工作区未提交的误改仅允许对当轮白名单路径执行 `git restore <path>`）；
   - 严禁在功能分支混入无关重构或修改元文档；默认合入主干由人工在受保护 PR 网页端执行，仅在获当轮明确特许时允许代理执行 `gh pr merge`。
2. **门禁防作弊铁律**：
   - 严禁删弱既有测试或调松断言/阈值；
   - 严禁使用 `: any`、`as any`、`<any>`、`as unknown as`（含拆行中转 `unknown` 强转）、单行或块级抑制注释（`@ts-ignore`、`@ts-expect-error`、`@ts-nocheck`、`eslint-disable`、`biome-ignore`、`oxlint-disable`）；
   - 未经当轮明确特批，严禁改动 `.github/workflows/`、`.github/actions/`、`.agents/`、`scripts/`、`tsconfig*.json`、`vite.config.*`、`vitest.config.*`、`package.json`、`.gitignore`、`.npmrc`、`CODEOWNERS`、`packages/host-st/public/manifest.json`、`GEMINI.md`、`AGENTS.md`、`CONTRACTS.md` 及锁文件。
3. **安全与零污染铁律**：
   - 严禁提交 `.env`（仅允许示例模板 `.env.example`/`.sample`/`.template`）、私钥/证书（`*.pem`/`*.key`/`*.p12`/`*.pfx`）、`dist/`、`scratch/`、`node_modules/` 或任何硬编码密钥；
   - 严禁在 `extension_settings` 或前端存储中明文保存第三方副 API Key；
   - 严禁将状态账本、演出指令或诊断日志写入聊天正文；
   - 严禁裸用 `innerHTML`、`outerHTML`、`insertAdjacentHTML`、`dangerouslySetInnerHTML`、`eval`、`new Function`、`document.write` 或 jQuery `.html()`；
   - 所有外链校验必须使用单参数 `new URL(raw)`（严禁传入第二参数 `base`），仅放行 `http:`/`https:`，跳转链接必带 `rel="noopener noreferrer"`。

---

## 5. 运行时核心硬契约

- **不可变 UID 与 PRNG**：严禁使用会因删楼或删 Swipe 塌陷的 `floorIndex` 与数字 `swipeId`；`turnUid` 按 `CONTRACTS.md` 的 M0 实录落位并镜像冗余至每条 `swipe_info[i].extra`，配合 `swipeUid` 与楼层内容指纹驱动脏检测与确定性 PRNG。
- **存储与防丢档**：保留 `SnapshotStorageCodec` 插座，V1 默认实现为“每 AI 楼全量快照 + `@mvu/protocol` 纯 TS `utf8ByteLength()` 字节计数双阈值管控（8 KB 黄色预警提示裁剪 / 16 KB 单槽熔断阻断）”，各插件 `extractionSpec` 须声明集合上限；每次 `committed` 立即调 `saveChatConditional()`，并配套异步 **IndexedDB WAL**（按聊天保留最近 3 笔已提交状态；若环境降级至 `localStorage`，强制全站 LRU 总上限 ≤ 6 笔且全链路 `try/catch` 隔离配额异常）。重开聊仅基于酒馆原生 `MESSAGE_RECEIVED` 已落盘字段（**同一 `chatId` + `.jsonl` 存在对应非用户楼层的 `send_date` 与规范化正文内容指纹一致（按 `CONTRACTS.md` M0 探针 (c) 实录优先比对激活 Swipe 文本，必要时遍历 `swipes[]`）+ 目标槽位为空或时间戳严格更旧**，绝不依赖尚未落盘的扩展自造 `turnUid`/`swipeUid`）全匹配时自动补写，否则丢弃该条 WAL。
- **生命周期防串台**：`dispose()`、切聊（`CHAT_CHANGED`）与零状态楼层必须显式调用 `setExtensionPrompt(KEY, '')` 清空主对话注入，同时释放所有监听、计时器、LRU 缓存与 React 挂载点。
- **副 API 与并发**：`onBeforeGenerate` 首行必做 `if (dryRun || type === 'quiet' || quietReentrancyDepth > 0) return`（仅包裹降级复用 `generateQuietPrompt` 调用栈的重入计数守卫，防止自递归或误作废令牌；严禁因独立副通道在途而跳过正常主对话的状态回注）；四段清洗管道按序执行：① 大小写不敏感非贪婪剥离成对 `<think>...</think>`，若仍残留孤立 `</think>` 则截断其之前全部内容，若仍残留未闭合 `<think>` 则截断其及之后全部内容 → ② 提取所有 JSON 围栏块并自后向前逐块尝试 Parse + Schema 校验；若无有效围栏，降级执行**从左向右单趟词法状态机**收集所有顶层平衡 `{...}` 切片 `[start, end]`，再倒序遍历切片数组逐个尝试 Parse + Schema 校验（Schema 强制 `.finite()`、数值上下界与长度上限）；每次副 API 绑定 `chatEpoch + generationToken + AbortControllerLike`（宿主支持时桥接原生 `AbortController`）三级作废令牌，并经 `SchedulerLike` 执行防抖与 35s 硬超时；`sync_failed` 后继续聊天以最近已提交 AI 楼层快照为回注基线，顶部显示非阻塞重试徽标。
- **Shadow DOM 与安卓窄屏**：所有样式经 `?inline` 或 `adoptedStyleSheets` 注入 ShadowRoot，全包（含 CSS 与 TSX 内联/模板样式）严禁使用 `rem` 单位（统一 `px` 或 `:host` CSS 变量）；Shadow Host 根容器在冒泡阶段仅调 `stopPropagation()` 拦截 `keydown`/`keyup`/`keypress` 冒泡（严禁无差别 `preventDefault()` 破坏剪贴板与系统返回键）；`visualViewport` 可用时绝对接管容器高度与 `offsetTop`（禁与 `100dvh` 叠加相减）。

---

## 6. 反套壳与旧资产零删改施工铁律（V3 修订）

- **严禁重造酒馆套壳**：严禁在 `@mvu/ui` 或 `@mvu/host-st` 中重写全屏聊天消息流、底部聊天输入框、角色卡管理器或第二套世界书编辑器；聊天流、角色卡、预设、静态世界书一律归还 SillyTavern 原生处理。
- **展开式独立集合控制台形态**：`@mvu/ui` 严格采用「轻量悬浮球 + 展开式独立集合操作/展示面板（Dock / Console）」+ 楼层原地卡片/剧场组件，零遮挡酒馆原生界面。
- **旧资产零删改与零污染**：严禁删减或魔改旧仓库 `worldbook`/`preset`/`regex` 与原生副 API 宪章；`host-st` 默认 `includePluginGmPrompts: false`（不向主 AI 强塞内置规则），原生世界书与预设 100% 零冲突。
- **`host-mock` 测试壳定位**：`@mvu/host-mock` 严格作为**模拟酒馆测试外壳**保留（验证楼层卡片/剧场、展开式集合控制台、多聊/Swipe/混沌与 9 门禁），不包装为独立 RPG 客户端。
