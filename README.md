# dsh-plugin-neon-glass-pet

面向 **DeepSeek Harness（DSH）Web UI / 桌面端** 的纯前端皮肤插件：磨砂玻璃材质、流动霓虹灯条、推理等级滑块、智能体团队协作开关、可拖拽磁吸的像素宠物与 Subagent 子宠物编队。

- **零 Prompt 注入、零 Token 开销、零 KV Cache 影响**：`lib/index.js` 是空 Host 入口，所有能力都在 `dsh.client` 浏览器侧完成。
- **契约基线**：已按本机 DSH `0.4.0-rc.2` 真实客户端源码核对插槽、props、投影与服务 API（详见「与计划文档的偏差」）。
- **独立演示页**：`demo/index.html` 直接加载真实 `lib/client.js` 与 Mock DSH 宿主，浏览器双击即可体验全部交互。

---

## 功能一览

| 模块 | 挂载位置 | 能力 |
| :--- | :--- | :--- |
| 磨砂玻璃材质 | 全局 `<style>` + `html[data-ngp-material]` | `matte`（默认）/ `liquid` / `solid` 三档；同时覆盖 `--dsw-alias-*` 与 `--dsw-specific-*` 双层变量；低透明度 SVG 分形噪点 + 可选极光底景；`prefers-reduced-transparency: reduce` / `forced-colors: active` 自动降级纯色 |
| 流动霓虹灯条 | `shell.overlay` 的 `.ngp-neon-frame` | `@property --dsh-neon-angle` + `conic-gradient` 环绕输入框；5 档色速；空闲待机降亮减速（opacity 0.42，周期 2.2×），运行全速高亮；完成闪绿 900ms，报错闪红脉冲 |
| 推理等级滑块 | `conversation.input.left`（id `neon-glass-pet.effort-slider`，order 200） | 读 `modelSelection` 投影 + `modelDirectories` 当前模型离散档位；拖动 `onInput` 60fps 仅更新本地预览与霓虹 CSS 变量（0 RPC）；`pointerup` / 键盘确认 / 原生 `change` 提交一次；不支持推理的模型只读 `Standard` 胶囊；tooltip 注明「下一轮请求生效」 |
| 智能体团队协作开关 | `conversation.input.left`（id `neon-glass-pet.team-switch`，order 210） | 读 `useProjection('agentTeam')`；`remote.agentTeams.setEnabled(sessionId, enabled)` + 同步 `configForms.get('agent-team').set('defaultEnabled', enabled)`；子会话只读锁定「继承团队」；`modelSelection.lastUsed !== null` 时关闭先弹 Portal 二次确认，开启一键直开 |
| 像素宠物主舞台 | `shell.overlay`（id `neon-glass-pet.overlay`，order 66）+ `document.body` Portal | 像素小鲸鱼（默认）/ 小猫 / 水獭 + Shiny 异色；8 状态动画；拖拽磁吸、抚摸、投喂、Buddy 5 维属性卡、昵称编辑、气泡静音、归位、隐藏/召唤 |
| Subagent 子宠物编队 | `shell.overlay` | 任意子代理出现即生成迷你子宠物；Team 开启时主宠物戴队长皇冠/指挥耳机，子宠物带分工色环/小道具并在气泡显示 `@name` + 共享任务 `subject`；完成后 3 秒交卷庆祝再移除；同屏最多 4 只，超出折叠为 `+N 小队` 徽章；点击本地子宠物打开右侧栏子代理会话 |
| 顶栏快捷菜单 | `conversation.session.header.utilities`（id `neon-glass-pet.header`，order 110） | 材质三档、霓虹开关、极光开关、物种切换、Shiny、气泡静音、归位到对话框、隐藏/召唤宠物 |

### 设计决策（D1–D5）

- **D1 宠物美术**：全部内置纯像素矩阵（12×12 栅格 → SVG `<rect>` 合并绘制），零外部素材与版权风险；支持 Shiny 异色调色板与物种切换。
- **D2 子宠物出现条件**：任何出现在当前会话 `subagentCatalog` 的子代理都会生成迷你子宠物；Team 开启时升级队长皇冠/耳机与任务气泡。
- **D3 退场与上限**：`done` 后 `celebrating` 3000ms 自动移除（重复同步不重置计时）；从目录消失的活跃子代理经 450ms 淡出移除；同屏 4 只 + `+N 小队`。
- **D4 运行形态**：纯 `dsh.client` 前端 + 空 Host 入口；不注册任何 LLM 工具或系统提示词。
- **D5 深度交互**：Pointer Capture 拖拽、上沿 28px 磁吸、视口比例自由悬浮、一键归位、抚摸/投喂/Buddy Card、8 状态动态帧与气泡策略。

---

## 8 状态优先级与表现

优先级从高到低：`dragging` > `patting` > `error`(4s) > `done`(2.5s) > `tool` > `streaming` > `thinking` > `idle`。

| 状态 | 触发 | 帧动画 / 气泡（`prefers-reduced-motion` 下静态首帧） |
| :--- | :--- | :--- |
| `dragging` | 指针位移 ≥ 5px | 悬空扑腾双鳍/小爪 + 速度摆角 `clamp(-vx*0.35, -18, 18)deg`，显示输入框上沿磁吸落座带；气泡「要搬去哪儿～」 |
| `patting` | 点击抚摸（<5px）/ 投喂 | 弯眼开心弹跳 + 像素爱心（1.8s）或小鱼干（2.2s）上浮 + 随机台词 |
| `error` | `api-session/error` / 最近轮次异常（保持 4s） | 蚊香眼/炸毛抖动 + 像素汗滴；气泡按 Snark 属性切换毒舌版本 |
| `done` | 轮次完成 `running: true → false`（保持 2.5s） | 跃起欢呼 + 星光；奖励小鱼干 +1（上限 20）；`收工交卷！` 等祝贺词 |
| `tool` | 运行中存在工具调用（`useChat` 中 `tool-call` 节点） | 高频敲像素键盘；按 shell / read / edit 工具族显示「执行命令中... / 检索代码中... / 编辑代码中...」 |
| `streaming` | 运行中 assistant 流式输出（`useChat` / `turnOutline.draft`） | 欢快摆尾 + 水花；收起长文字气泡避免遮挡阅读 |
| `thinking` | 会话 `running` 推理阶段 | 托腮 + 思考泡泡；`深度推演中 (深度)...` |
| `idle` | 空闲待命 | 柔和呼吸 + 眨眼；默认静默，空闲 30s 后偶发轻量碎碎念 |

### 拖拽磁吸物理

- **点击 vs 拖拽**：`pointerdown` 记录起点并 `setPointerCapture`；欧氏位移 `< 5px` 视为点击抚摸，`>= 5px` 进入拖拽。
- **docked（默认）**：保存 `railRatio ∈ [0.04, 0.90]`（默认 `0.08`），渲染坐标实时由输入框矩形派生：`x = left + width * railRatio`，`bottom = composerRect.top + 2px`。输入框增高/侧栏开合/缩放时自动跟随。
- **磁吸判定**：松手时宠物底边距输入框上沿 `<= 28px` 且水平中心位于输入框左右各 `16px` 内 → `docked`（按落点中心更新 `railRatio`）并播放 180ms 落地微压；否则 `floating`。
- **floating**：保存视口归一化比例，渲染时夹紧在 `12px` 安全边距内。
- **输入框追踪**：`ComposerAnchorTracker` 基于 DSH 稳定属性 `[data-composer-card]`，用 `ResizeObserver` + `MutationObserver`（childList/class/属性）+ `resize/scroll` 追踪，兼容空白 Hero 新会话页与活跃对话页；找不到节点时保留上次矩形，尚无测量值则退回可见兜底位置，挂载瞬间不消失。
- **一键归位**：Buddy Card「归位」、顶栏菜单「归位到对话框」、`Alt + 双击宠物` → `{ mode: 'docked', railRatio: 0.08 }`。
- **编队翻转**：主宠物位于视口右侧（`x > 60%` 宽）时，子宠物与 `+N 小队` 徽章自动改为向左展开。

### 互动细节

- **好感**：5 级头衔：`0+ 初识幼鲸` → `15+ 编码旅伴` → `50+ 深海拍档` → `120+ 灵魂战友` → `300+ 赛博羁绊`。点击抚摸 `+1`（3000ms 计分冷却，冷却期内仍有动画与气泡）。
- **小鱼干**：初始 3 条，每完成一轮 `+1`（上限 20）；投喂 `-1` 且好感 `+5`；吃光时提示「小鱼干吃光啦，多跑两轮任务就有咯～」。
- **Buddy 属性卡**：`Debugging / Patience / Chaos / Wisdom / Snark` 5 维，基于 `物种 + 昵称` 的确定性 FNV-1a 哈希映射到 `40~99`；`Snark >= 75` 时使用更毒舌的报错台词。昵称可编辑（最长 16 字符，留空回退默认昵称：小鲸 / 橘座 / 团团）。
- **静音**：开启后隐藏全部状态气泡，动画与计分不受影响。
- **隐藏/召唤**：隐藏后宠物与浮层卸载，仅保留霓虹灯条；可随时在顶栏外观菜单「召唤宠物」恢复。

---

## 安装与本地开发

### 1. 构建与校验

```sh
npm install        # 已有 node_modules 可跳过；如 esbuild 未就绪：node node_modules/esbuild/install.js
npm run check      # typecheck + build + verify:bundle
npm test           # Vitest（jsdom）
```

`lib/` 已随仓库提交，可直接安装使用；修改源码后请重新 `npm run build`。

### 2. 安装进 DSH profile

以 DSH `0.4.0-rc.2` 为例（Web profile 名为 `web`）：

```sh
# 本地路径安装：pnpm 会把该 checkout 以 link: 形式挂进 profile，并自动追加 dsh.profile.bundles
dsh plugin --profile web add /绝对路径/dsh-plugin-neon-glass-pet

# 或显式 link:（例如 profile package.json 中手动声明依赖时）
dsh plugin --profile web add link:/绝对路径/dsh-plugin-neon-glass-pet
```

安装后 profile 的 `package.json` 大致为：

```json
{
  "dependencies": {
    "dsh-plugin-neon-glass-pet": "link:/path/to/dsh-plugin-neon-glass-pet"
  },
  "dsh": {
    "profile": {
      "bundles": ["@deepseek-ai/dsh-base", "dsh-plugin-neon-glass-pet"]
    }
  }
}
```

校验组合层并启动：

```sh
dsh --profile web --dump-config   # 应能看到 # == dsh-plugin-neon-glass-pet 层
dsh --profile web
```

卸载：`dsh plugin --profile web remove dsh-plugin-neon-glass-pet`。

> 本地 `link:` 开发时，重新 `npm run build` 后刷新页面或等待 HMR 重新加载该行即可；插件所有副作用都由 `ctx.effect` 托管，重载/禁用后不会残留样式、定时器或 DOM 节点。

### 3. 独立演示页（无需启动 DSH）

1. 先确保已构建：`npm run build`。
2. 直接用浏览器打开 `demo/index.html`（`file://` 即可，离线可用；`demo/vendor/` 内置了 React 19 生产构建，仅作 Mock 宿主给 `require('react')`）。
3. 演示页内置：
   - 左侧控制台：明暗切换、Hero 新会话页切换、材质三档、霓虹/极光开关、模型切换（Reasoner / 无推理 Chat）、7 种状态模拟（Idle / Thinking / Tool / Streaming / Done / Error / Pat）、Team 开关、子代理 +1 / +6 / 完成 / 清空、RPC 调用日志、卸载/重新挂载、重置偏好；
   - 真实 `lib/client.js` 渲染的顶栏「外观」菜单、推理滑块、团队开关、霓虹灯条、主宠物、Buddy Card、子宠物编队与右侧栏子会话面板；
   - 拖拽宠物吸附/悬浮、悬停或右键宠物打开 Buddy Card、点击抚摸、投喂、`+N 小队` 展开名单等全部交互。

也可用任意静态服务器打开（例如 `npx serve .` 后访问 `/demo/index.html`）。

---

## 架构与文件结构

```text
dsh-plugin-neon-glass-pet/
├── cordis.patch.yml                 # dsh.bundle.patch 插入行：id neon-glass-pet
├── package.json                     # Host ESM + dsh.client 声明 + exports
├── tsconfig.json / tsconfig.build.json / vitest.config.ts
├── scripts/
│   ├── build.mjs                    # tsc 生成 d.ts；esbuild 打包 lib/index.js 与 lib/client.js
│   └── verify-bundle.mjs            # 构建产物静态契约校验（防白屏）
├── src/
│   ├── index.ts                     # Host 空入口：export name / apply()（零工具、零 prompt）
│   ├── shared/
│   │   ├── types.ts                 # DSH 契约类型、偏好、拖拽几何、Buddy/Subagent 类型
│   │   └── constants.ts             # 色速表、磁吸物理阈值、台词池、好感阶梯等
│   └── client/
│       ├── index.ts                 # window.__ModuleLoader__.load 入口（classic script）
│       ├── plugin.ts                # apply(ctx)：运行时 + 4 个 list 型槽位注册
│       ├── runtime/
│       │   ├── store.ts             # 可订阅 Store 与 TimerRegistry
│       │   ├── preferences.ts       # localStorage 持久化与清洗
│       │   ├── portal.ts            # 消费 DSH useDocumentPortal（不打包 react-dom）
│       │   ├── composer-anchor.ts   # 输入框矩形追踪（ResizeObserver + MutationObserver）
│       │   ├── session-bridge.ts    # sessions/status/remote/modelDirectories 防御性桥接
│       │   └── runtime.ts           # 插件运行时：互动、提交、瞬时状态、生命周期
│       ├── theme/
│       │   ├── glass-tokens.ts      # 玻璃材质 CSS（alias + specific 双层变量、噪点、极光）
│       │   ├── glass-controller.ts  # 材质/明暗/无障碍降级与自有 DOM 属性
│       │   ├── neon-controller.ts   # @property 霓虹变量、档位映射与脉冲
│       │   └── ui-styles.ts         # 插件自有 UI 样式
│       ├── pet/
│       │   ├── pixel-sprites.ts     # 3 物种 × 8 状态 × 2 帧像素精灵 + 配饰
│       │   ├── pet-drag-physics.ts  # 拖拽阈值/摆角/磁吸/夹紧/编队布局（纯函数）
│       │   ├── buddy-interactions.ts# 好感/属性卡/台词/工具族/状态优先级（纯函数）
│       │   ├── subagent-squad.ts    # 子代理编队状态机（3000ms 庆祝、450ms 淡出、+N）
│       │   └── PetStageOverlay.tsx  # 宠物主舞台（shell.overlay + Portal）
│       └── controls/
│           ├── hooks.ts             # useStore / reduced-motion / 可选 hooks 读取
│           ├── SessionSignalProbe.tsx# 把会话作用域 DSH hooks 实时信号上报给桥
│           ├── ReasoningSnapSlider.tsx
│           ├── AgentTeamSwitch.tsx
│           └── SkinHeaderMenu.tsx
├── test/                            # 5 个测试文件 + setup/helpers
├── demo/                            # index.html + vendor/（离线 React）
└── lib/                             # 构建产物：index.js / index.d.ts / client.js
```

### 与 DSH `0.4.0-rc.2` 的对接要点

- **模块加载**：`lib/client.js` 为单文件 classic IIFE，外层 `window.__ModuleLoader__.load({ id: 'dsh-plugin-neon-glass-pet', factory(require) { ... } })`；`factory` 通过 `require('react')` 从宿主模块表取 React，产物不内联第二份 React；`lib/client.js` 无顶层 `import/export`、无 Node 内置模块、外部 `require` 仅 `react`。
- **插槽**：全部为 list 型贡献，经 `ctx.slots.inject(slot, () => ctx.slots.register({ name, id, order }, Component))`：
  - `shell.overlay` → `neon-glass-pet.overlay`（order 66）
  - `conversation.input.left` → `neon-glass-pet.effort-slider`（order 200）、`neon-glass-pet.team-switch`（order 210）
  - `conversation.session.header.utilities` → `neon-glass-pet.header`（order 110）
- **服务读取**：`ctx.get('theme' | 'sessions' | 'uiSession:sessionStatus' | 'modelDirectories' | 'remote' | 'sidebarRight' | 'configForms')` 全部可选、缺失不崩；Cordis 仅声明必需 `inject: ['slots']`。
- **主题**：只读 `ctx.get('theme').getTheme().active.colorScheme` 并订阅 `theme/change`；不读不写 `body[data-ds-dark-theme]`、`html[data-ds-theme-source]`；自有属性写在 `document.documentElement`（`data-ngp-material`、`data-ngp-scheme`、`data-ngp-aurora`、`data-ngp-neon-*`）。
- **输入框 DOM**：使用 `ui-conversation` 的稳定标记 `[data-composer-card]` / `[data-composer-session]` 定位输入框卡片。
- **模型与推理**：`modelDirectories.directoryFor(sessionId).store`（`current` + `groups[].models[].reasoning.efforts/defaultEffort`）与 `modelSelection` 投影；提交优先 `directory.select({ provider, model, reasoningEffort })`，回退 `remote.session.selectModel({ sessionId, ... })` 或子会话 `remote.subagents.selectModelByUser({ childSessionId, ... })`。
- **团队**：`remote.agentTeams.setEnabled(sessionId, enabled)` 返回 `RemoteResult`（处理 `ok: false` 或异常）；`configForms.get('agent-team').set('defaultEnabled', enabled)` 可选同步。
- **子代理**：`sessions.list.getSnapshot().projectionsBySession[sessionId].values.subagentCatalog / agentTeam / modelSelection / turnOutline`；子代理运行/完成状态来自 `byId[childId].running`、`projectionValues.subagentTiming.lastTurnCompleted` 与 `uiSession:sessionStatus`。
- **子代理跳转**：`sidebarRight.openResource(uri, { kind: 'subagentchat', preferNewPane: true })`（无 `openResource` 时回退 `sidebarRight.open(uri)`），URI 为 `dsh-resource://subagentchat/session/${encodeURIComponent(childId)}?parent=${encodeURIComponent(parentId)}&mode=${encodeURIComponent(mode)}`。
- **Portal**：所有固定定位浮层（Buddy Card、`+N` 名单、团队关闭确认框、滑块 tooltip、顶栏菜单）经 DSH 标准 prop `useDocumentPortal()` 挂载到 `document.body`，规避 docked composer 的 `will-change: transform` 包含块裁剪。

### 与实现计划文档的偏差（以真实源码为准）

1. **`sidebarRight` 打开 API**：计划写 `sidebarRight.open`；DSH `0.4.0-rc.2` 的 `ISidebarRight` 实际方法为 `openResource(address, options)`（`dsh-client-ui-subagent` 亦使用 `openResource(..., { kind: 'subagentchat', preferNewPane: true })`）。实现优先调用 `openResource`，并为兼容/测试保留 `open` / `show` 回退。
2. **Remote 方法签名**：真实 `remote.session.selectModel` 接收单个请求对象 `{ sessionId, provider, model, reasoningEffort? }`，`remote.subagents.selectModelByUser` 接收 `{ childSessionId, ... }`，`remote.agentTeams.setEnabled(sessionId, enabled)` 返回 `RemoteResult` 而非直接抛错；实现按真实签名调用并兼容返回 `{ ok: false }`。
3. **模型目录结构**：真实 `modelDirectories.directoryFor(sessionId)` 返回 `ModelDirectory` 实例（`.store` 为 `ObservableSnapshot<ModelDirectoryState>`，模型推理档位位于 `groups[].models[].reasoning.efforts`）；实现以真实结构为主，并防御性兼容脚手架中的旧字段。
4. **子代理目录字段**：真实 `subagentCatalog` 条目仅含 `{ id, createdAt, mode, label?, name? }`，运行/完成状态不在条目上，需从 `byId[childId]`、`subagentTiming` 与状态表派生；实现已按此解析。
5. **插槽标准 props**：`useProjection / useSession / useSessions / useSessionStatus / useChat / useDocumentPortal` 由 DSH 渲染器注入；为保持健壮，静态分析/演示/测试中缺失这些 props 时会自动回退到 `SessionBridge` 读取的 `sessions.list`/状态表数据；真实 DSH 中优先使用注入 hooks。
6. **`react-dom` 依赖**：为满足「外部 require 仅 react、不内联 React/ReactDOM」的产物契约，插件自身不 `require('react-dom')`，全部浮层通过 DSH 提供的 `useDocumentPortal()` 实现 body Portal。

---

## 自定义配置

偏好持久化在 `localStorage['dsh-ngp:preferences:v1']`，包含：

| 字段 | 默认值 | 说明 |
| :--- | :--- | :--- |
| `material` | `'matte'` | `'matte' \| 'liquid' \| 'solid'` |
| `petSpecies` | `'whale'` | `'whale' \| 'cat' \| 'otter'` |
| `neonEnabled` | `true` | 霓虹灯条总开关 |
| `auroraEnabled` | `true` | 极光底景开关（`solid` 下自动隐藏） |
| `petEnabled` | `true` | 隐藏/召唤宠物 |
| `shiny` | `false` | Shiny 异色调色板 |
| `muteBubbles` | `false` | 气泡静音 |
| `affinity` | `0` | 好感度 |
| `treats` | `3` | 小鱼干库存（0~20） |
| `nickname` | `''` | 自定义昵称（空则用物种默认昵称） |
| `petPlacement` | `{ mode: 'docked', railRatio: 0.08 }` | 或 `{ mode: 'floating', viewportXRatio, viewportYRatio }` |

- 可在控制台执行 `localStorage.removeItem('dsh-ngp:preferences:v1')` 后刷新重置。
- 想调整色速、台词池、磁吸阈值、好感头衔等，修改 `src/shared/constants.ts` 后重新 `npm run build`。
- 可选 `configForms` 表单 `neon-glass-pet`（不存在时跳过）可提供 `material` / `petSpecies` 初始默认值。

---

## 测试与验收

- `npm run check`：`tsc --noEmit` 严格模式零报错 → 构建 `lib/index.js`、`lib/index.d.ts`、`lib/client.js` → `verify-bundle` 静态断言（模块加载器包装、无顶层 ESM、仅 `require('react')`、无内联 React、Host 无工具/prompt 注册、无被禁用的 DSH 主题属性）。
- `npm test`：5 个测试文件、54 个用例：
  - `test/bundle-contract.test.ts`：产物契约、真实 `lib/client.js` 经 `__ModuleLoader__` 执行、fiber dispose 后样式/属性/节点/观察器/定时器零残留、缺服务不崩、禁止属性未被触碰；
  - `test/glass-and-neon.test.ts`：三档材质与双层 token、`prefers-reduced-transparency` / `forced-colors` 降级、明暗跟随、5 档霓虹色速（7.5 / 4.8 / 3.0 / 1.6 / 0.85s，待机 2.2×）、空闲/运行/完成 900ms/报错脉冲、霓虹开关、禁止读写 `data-ds-*`；
  - `test/pet-drag-and-buddy.test.tsx`：docked/floating 几何、5px 阈值与摆角、28px/16px 磁吸边界、视口 12px 夹紧、归位、Hero↔活跃页输入框追踪、抚摸爱心与 3s 冷却、投喂与小鱼干上限、静音、Buddy Card 5 维属性/昵称/换宠/Shiny/隐藏、tool/streaming/thinking 映射；
  - `test/subagent-squad.test.tsx`：子代理生成与 Team 差异、3000ms 庆祝（2900ms 仍在、3000ms 移除）、6 个折叠 `+2 小队`、`+N` 名单、点击跳转 URI 编码与 `external` 忽略、左侧翻转、定时器清理；
  - `test/controls-slider-team.test.tsx`：滑块拖动 0 RPC → `pointerup` 恰好 1 次（原生 `change` 不重复）、键盘确认、非推理模型 `Standard` 胶囊、`directory.select` 与两种 remote 回退、Team 子会话锁定、`lastUsed !== null` 二次确认、顶栏菜单全部开关。
- 演示页已用 jsdom 以真实 `demo/index.html` 加载并执行 42 项交互冒烟检查（材质/主题/状态模拟/子代理/滑块 RPC/Hero 跟随/卸载零残留/重新挂载）全部通过。

---

## 已知限制

- 宠物视觉状态中的 `tool` / `streaming` 依赖会话作用域组件拿到 DSH 的 `useChat` / `turnOutline` 信号；若运行环境缺少这些标准 hooks，将保守回退为 `thinking`（运行中）或 `idle`。
- `runtime.agentTeams.setEnabled` 的会话投影更新由 Host 推送；离线 Mock（演示页）由 Mock 服务即时更新。
- 像素精灵为内置 12×12 矩阵，不含外部图片资源；`demo/vendor/` 仅服务演示页，不属于插件产物。

## License

MIT
