# mvu-core-studio

MVU Core Studio — host-decoupled, plugin-driven mobile RPG MVU engine.

## 核心规范文档

- [GEMINI.md](./GEMINI.md) — 单仓工程宪法、星型 Monorepo 依赖边界与门禁铁律
- [CONTRACTS.md](./CONTRACTS.md) — 跨包接口契约、5 模式祖先查找与 M0 实录
- [ART_DIRECTION.md](./ART_DIRECTION.md) — 全仓像素美术与剧场演出总纲（HD-2D × CQ）

## 外部 SillyTavern 原生配套资产（不混入本仓）

本仓遵循「反套壳、旧资产零污染」原则，不直接收录 SillyTavern 原生预设、正则或完整世界书 JSON 导出文件（仅在 `@mvu/plugin-masic-prompt-pack` 中以校验和锁死方式内置 v8.1.0 规则/副 API 文本段供按需启用）。

如需查阅或导入配套的酒馆原生静态资产，请前往原仓库 [MVU-Project-Masic / `tavern-suite`](https://github.com/kerthy-Monster3rd/MVU-Project-Masic/tree/main/tavern-suite)：

- 预设（Preset）：[`tavern-suite/preset/`](https://github.com/kerthy-Monster3rd/MVU-Project-Masic/tree/main/tavern-suite/preset)
- 正则（Regex）：[`tavern-suite/regex/`](https://github.com/kerthy-Monster3rd/MVU-Project-Masic/tree/main/tavern-suite/regex)
- 完整世界书（Worldbook）：[`tavern-suite/worldbook/`](https://github.com/kerthy-Monster3rd/MVU-Project-Masic/tree/main/tavern-suite/worldbook)
