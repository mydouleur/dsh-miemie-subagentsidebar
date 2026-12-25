# Miemie Subagent Sidebar (`dsh-miemie-subagentsidebar`)

把原 `dsh-better-sidebar` 里最常用的**子智能体树状图 / 拓扑图**页单独抽出来的轻量插件，只挂在 DSH **官方右侧栏**，不带 `better-sidebar` 的底部工作台、全局 DOM 监听器或 `keepMounted` 驻留。

要求 DSH `^0.3.0-rc.5`（已在 `0.3.0-rc.5` 开发）。

## 打开方式

- 右侧栏展开时点「**+**」或进入「开始」页 → 点「**Miemie 子代理树**」卡片。
- 也可以通过官方 `layout` / 右侧栏服务打开 kind：`miemie-subagent-tree`。

## 功能

- **双视图切换**：默认分层拓扑流程图（SVG 贝塞尔连线、拖拽平移、滚轮缩放、自动适配），右下角可切到经典缩进树。
- **实时摘要**：运行中的子智能体卡片显示当前工具调用摘要与最新一句输出（页签可见时每 3 秒只读轮询一次，离开或隐藏即停止）。
- **折叠聚合**：已结束 / 空闲分支自动聚合成汇总卡，点击汇总卡只展开该组，右下角一键全展/全折；树模式支持逐级折叠与一键全收/全展。
- **详情与跳转**：点击任一节点卡片打开轻量详情卡（状态、模式、实时摘要、模型、token 与耗时），可一键在**右侧栏**、**右侧分栏**或**主区域**打开该子智能体的官方完整对话（官方 `subagentchat` 资源页）。

## 安全与性能设计

- **零后台驻留**：不显式设置 `keepMounted`（沿用官方默认 `false`），切走页签即卸载组件树、停止所有定时器与请求并释放订阅。
- **零全局 DOM 副作用**：不在 `document.body` 自建 React root，不用全局 `MutationObserver` / 键盘鼠标捕获，不往插件管理页或设置页注册任何 slot；`<style>` 在 `apply` 里通过 `ctx.effect` 注入并在卸载时移除。
- **只读 Host 接口**：只暴露一个 `GET /miemie-subagentsidebar/live` 接口（走 `webServer` 默认的 `auth: 'required'` 统一鉴权），只调用官方 `listDescendants` 与只读 `snapshotEvents()` 快照做内存折叠，不写会话、不动模型的 `job_output` 游标。

## 开发构建

本仓库已把构建好的 `index.js` 和 `client.js` 提交进 git（GitHub 直接安装即可运行，无需在安装机上执行构建脚本）。

修改源码后：

```sh
pnpm install
pnpm run check   # 类型检查 + 构建 index.js / client.js
```

## License

MIT — 见 `LICENSE` 与 `THIRD-PARTY-NOTICES.md`（部分视图与折叠算法改编自 MIT 许可的 `dsh-better-sidebar`，版权 `Copyright (c) 2026 dsh-external`）。
