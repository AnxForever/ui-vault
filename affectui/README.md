# affectUI 组件快照

本地参考库。建立于 2026-10-31，2026-12-04 同步组件与文档。

## 说明

affectUI 是一套面向 AI 产品与 SaaS 的 React 组件集合，每个组件一个文件、自带样式、不依赖 Tailwind。这份快照把站点公开的组件条目整理成可直接查阅、可直接接入项目的本地形式，用于自有项目中的选型、比对与试用。

| 类别     | 数量 | 形态                                                                          |
| -------- | ---- | ----------------------------------------------------------------------------- |
| 组件目录 | 339  | `components/<slug>/`                                                          |
| 原始源码 | 111  | `.tsx`，含类型与注释                                                          |
| 还原实现 | 268  | `.jsx`，含结构、逻辑与完整 CSS                                                |
| 文档     | 339  | `docs.md`，含 Usage / Examples / Props / 键盘 / 无障碍 / 动效 / 性能 / 响应式 |
| registry | 339  | `registry/<slug>.json`，可直接喂 shadcn CLI                                   |

40 个目录同时保留 `.tsx` 与 `.jsx`，因此上面两类源码计数有重叠。

### 2026-12-04 更新

上游新增 147 个组件（Agents 64、App screens 43、Data display 9、Inputs 7、Product scenes 6、其余 18）。本次除组件外，还补齐了此前遗漏的 54 个公开 registry 源码（含 `-clean` 变体），并从共享 chunk 中找回了 `agent-thread`、`onboarding-website`、`settings-profile`、`settings-security`、`agent-recap` 五个实现。

文档不再停留在旧的 127 份：339 个组件目录现在全部有 `docs.md`，由 `sync-docs.mjs` 从公开 `docs-*.js` 模块生成。

内容全部取自站点公开发布的静态资源，未使用任何账号、密钥或后台接口。

## 目录

```
components/<slug>/
  <slug>.tsx       开源条目：原始文件
  <slug>.jsx       扩展条目：还原实现（自包含，内联 CSS 变量仍在）
  <slug>.css       抽出的样式块（组件原本把 CSS 以字符串内联在模块里）
  <slug>.demo.jsx  官方示例用法（仅薄壳型条目单独拆出）
  docs.md          官方文档原文
registry/
  registry.json    339 条索引
  <slug>.json      单条 registry-item（name / type / files[].content）
serve.mjs          本地 registry 服务
watch.mjs          上游组件与文档变更探针
sync-docs.mjs      文档同步器（--check / --apply）
```

## 保真度

还原条目保有 JSX 结构、组件逻辑、状态与副作用、全部 CSS 规则与设计变量、props 形状。

丢失：TypeScript 类型注解、JSDoc 注释、原始变量命名（压缩器已重命名）、拆分子模块的边界。子组件与工具函数仍在同一文件内，可独立运行。

需要无损原始文件的条目，用第一条路径；其余条目请对照 `docs.md` 的 Props 表补齐类型后再投入使用。

## 用法

直接拷：

```
cp components/<slug>/<slug>.jsx 你的项目/src/components/ui/<slug>.tsx
```

本地 registry：

```
node serve.mjs        # http://127.0.0.1:8787
```

`components.json`：

```json
{
  "registries": {
    "@affectui": "http://127.0.0.1:8787/r/{name}.json"
  }
}
```

之后 `npx shadcn@latest add @affectui/<slug>` 即可，全程离线。

## 更新

`watch.mjs` 跟踪入口 bundle 名、`sitemap.xml` 的条目列表、单条目的模块名，并调用 `sync-docs.mjs` 检查文档漂移。组件或文档任何一处变化都会触发更新。

本地按需运行，仓库不包含任何 CI 配置：

```
node watch.mjs --check       # 只报告组件与文档漂移，不写组件目录
node watch.mjs               # 抓取组件、同步文档、重建 registry 并写 CHANGELOG.md
node sync-docs.mjs --check   # 单独检查文档
node sync-docs.mjs --apply   # 单独同步文档
```

无变化时不产生任何写入；有变化才更新条目并追加时间线。结果自行提交。

## 许可

本仓库自有内容（`serve.mjs`、`watch.mjs`、`registry/`、`manifest.json`、`.state.json`、文档整理）以 **PolyForm Strict 1.0.0** 授权：仅限非商业目的使用，禁止分发，禁止分发修改版或衍生作品，不授予再许可。全文见 [LICENSE](LICENSE)。

`components/<slug>/` 下各组件的著作权归 affectUI 原作者，本仓库不附带、不转让、不隐含原作者对任何人的许可；上述许可不适用于这些条目，也不能替代原作者许可。需在受限场景使用请向原作者取得正式授权。

商业使用、对外分发、数据集用途一律不在授权范围内。

## 附注

组件样式为「每文件自带」，不依赖 Tailwind；目标 React 19；深色模式与 reduced-motion 均走 CSS 变量。
