# Changelog

基线快照：71 个组件 / 146 个 registry 条目，2026-10-31。

## 2026-12-04

- 同步入口 bundle `index-CkutvXn_.js`，组件目录 280 → 339，registry 条目 280 → 339。
- 补入 54 个此前已下载但未落盘的公开 registry 源码，含 36 个 `-clean` 变体。
- 从共享 chunk 找回 `agent-thread`、`onboarding-website`、`settings-profile`、`settings-security`、`agent-recap` 五个实现。
- `docs.md` 127 → 339，覆盖全部组件目录；新增 `sync-docs.mjs`，并接入 `watch.mjs`。
- 文档渲染覆盖 `examples` 与 `performance` 字段，避免只保留基础说明而丢示例和性能约束。
- `watch.mjs --check` 复验：bundle 无变化、组件无漂移、文档无漂移、零失败。
