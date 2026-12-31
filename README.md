<div align="center">

# 🐳 Neon Glass Pet for DeepSeek Harness

**磨砂霓虹玻璃材质 · 推理联动流光灯条 · 可拖拽像素宠物与子代理编队插件**

*Matte frosted glass material, reasoning-reactive flowing neon aura, discrete effort snap slider, Agent Team switch, and interactive draggable pixel whale pet & subagent squad for DeepSeek Harness (DSH).*

[![DSH Version](https://img.shields.io/badge/DSH-0.4.0%2B%20Cordis%20Client-6366f1?style=flat-square)](https://github.com/Jovan-zof/dsh-plugin-neon-glass-pet)
[![Zero Token Overhead](https://img.shields.io/badge/Token%20Overhead-0%20Prompt%20%7C%200%20Tools-10b981?style=flat-square)](#零开销纯前端架构)
[![React External](https://img.shields.io/badge/React-External%20via%20__ModuleLoader__-38bdf8?style=flat-square)](#零开销纯前端架构)
[![Tests](https://img.shields.io/badge/Vitest-68%20Passing-a855f7?style=flat-square)](#测试与质量门禁)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=flat-square)](./LICENSE)

<br />

<img src="./docs/assets/preview-hero-dark-neon.png" alt="Dark Matte Frosted Glass + Max Flowing Neon + Captain Whale Pet & Subagent Squad" width="100%" />

*暗色磨砂玻璃材质 + 极限推理炽金虹彩流光 + 队长皇冠像素小鲸鱼 + 活跃 Subagent 子宠物编队与任务气泡 + 推理吸附滑块与团队协作开关*

</div>

---

## ✨ 六大核心亮点

### 1. 三档磨砂玻璃材质（`Matte` / `Liquid` / `Solid`）
- **双层 Design Token 完整接管**：通过 `:root[data-ngp-material][data-ngp-scheme] body` 同时覆盖 DSH 宿主在 `body` 上声明的 `--dsw-alias-*` 与 `--dsw-specific-*` 双层变量（特异度 `(0,3,1)`，完整压过暗色与 macOS 变体），**绝不读写** `data-ds-dark-theme` / `data-ds-theme-source`。
- **质感与氛围细节**：内置低透明度 SVG 分形微噪点纹理（`feTurbulence`）与柔和极光氛围底景，自动跟随 DSH `theme.getTheme().active.colorScheme` 与 `theme/change` 明暗切换。
- **无障碍自动降级**：匹配 `prefers-reduced-transparency: reduce` 或 `forced-colors: active` 时自动解析为高对比纯色 `solid`，零透明度与零模糊开销。

### 2. 可拖拽像素小鲸鱼主宠（8 种任务与互动状态）
- **全页面常驻追踪**：通过 `shell.overlay` + `[data-composer-card]`（`ResizeObserver` + `MutationObserver` + 150ms 离页宽限），在**空白 Hero 新会话页**与**正式对话页**均稳稳停靠在输入框上沿，并在切换设置页等无输入框页面时优雅退隐。
- **Pointer Capture 磁吸物理**：
  - 欧氏位移 `< 5px` 判为点击抚摸（冒 3 颗像素爱心粒子 + 好感度 `+1` + `3s` 计分冷却）；
  - 位移 `>= 5px` 进入悬空扑腾态，按水平瞬时速度施加惯性摆角 `clamp(-vx × 0.35, -18°, 18°)`，并显示输入框上沿磁吸落座带；
  - 松手距输入框上沿 `<= 28px` 自动磁吸回弹落座（`docked`），超出则保存视口比例自由悬浮（`floating`）并强制夹紧于 `12px` 安全边距内；支持 `Alt + 双击` / 面板一键归位。
- **Claude Code `/buddy` 风格深度交互**：内置 12×12 纯像素矩阵精灵（🐳 小鲸鱼 / 🐱 小橘猫 / 🦦 小水獭 + `✨ Shiny` 异色），支持小鱼干投喂（初始 3 条、每完成一轮 `+1`、上限 20，投喂好感 `+5`）、气泡静音与右键/悬停 **5 维性格属性卡（Buddy Card：`Debugging` / `Patience` / `Chaos` / `Wisdom` / `Snark`）**（支持 `×`、`Esc`、外部点击关闭）。

| 优先级 | 状态 | 触发条件 | 帧动画表现（`reduced-motion` 下保持首帧静态） | 气泡策略 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `dragging` | 指针拖拽位移 `≥ 5px` | 悬空扑腾双鳍/小爪（160ms/帧）+ 惯性摆角 | `要搬去哪儿～` |
| 2 | `patting` | 点击抚摸（1.8s）/ 投喂小鱼干（2.2s） | 弯眼弹跳 + 像素爱心 / 小鱼干粒子上浮 | 随机互动 / 投喂台词 |
| 3 | `error` | `api-session/error` / 轮次报错（保持 4s） | 蚊香眼抖动 + 像素汗滴 | 按 `Snark ≥ 75` 切换毒舌吐槽 |
| 4 | `done` | 轮次完成 `running: true → false`（保持 2.5s） | 跃起欢呼 + 星光闪烁（奖励小鱼干 `+1`） | `收工交卷！` 等祝贺词 |
| 5 | `tool` | `useChat` 检测到 `tool-call` 节点运行中 | 高频敲迷你像素键盘（180ms/帧） | 按 `shell / read / edit` 工具族提示 |
| 6 | `streaming` | `useChat` / `turnOutline.draft` 流式回复中 | 欢快摆尾 + 喷像素水花（200ms/帧） | 自动收起长气泡，不遮挡阅读 |
| 7 | `thinking` | 会话 `running` 推理思考阶段 | 托腮凝神 + 脉冲思考泡泡 | `深度推演中 (档位)...` |
| 8 | `idle` | 空闲待命 | 柔和呼吸起伏 + 随机眨眼（500ms/帧） | 默认静默，空闲 30s 偶发碎碎念 |

### 3. 离散吸附推理等级滑块（Snap Slider）
- 挂载于 `conversation.input.left`（`order: 200`），按组件自身的 `props.sessionId` 独立读取 `ctx.modelDirectories.directoryFor(sessionId)` 的 `groups[].models[].reasoning.efforts`。
- **零抖动提交**：拖动 `onInput` 时以 60fps 仅更新本地预览与霓虹灯条颜色/流速（**0 次网络请求**）；仅在松手 `pointerup` / 键盘方向键确认时提交 **1 次 RPC**（优先 `directory.select`，回退根会话 `remote.session.selectModel` / 子会话 `remote.subagents.selectModelByUser`）。
- **失败自动回滚与防呆**：检测 `RemoteResult { ok: false }` 与异常，失败时立即回滚预览与滑块位置并允许同档重试；不支持推理调节的模型自动渲染只读 `⚡ Standard` 胶囊。

### 4. 推理联动流动霓虹灯条
- 基于 CSS Houdini `@property --dsh-neon-angle` + `conic-gradient` 遮罩实现 GPU 硬件加速旋转流光环，紧贴 `[data-composer-card]` 外缘。
- **双态与事件脉冲**：空闲时自动降为待机柔光（`opacity: 0.42`，周期放缓 `2.2×`）；会话运行中切换为全亮全速；轮次完成扫过 `900ms` 绿色高光，报错触发红色警示脉冲。

| 推理档位 | 霓虹色板 | 运行流速 | 待机流速（2.2×） | 视觉氛围 |
| :--- | :--- | :---: | :---: | :--- |
| `minimal`（极简） | `#7dd3fc → #38bdf8 → #bae6fd` | `7.50s` | `16.50s` | 冰蓝微流光 · 快速直答 |
| `low`（轻量） | `#34d399 → #2dd4bf → #22d3ee` | `4.80s` | `10.56s` | 薄荷青流光 · 轻度推理 |
| `medium`（均衡） | `#3b82f6 → #6366f1 → #818cf8` | `3.00s` | `6.60s` | 电光蓝紫流光 · 均衡思考 |
| `high`（深度） | `#a855f7 → #ec4899 → #d946ef` | `1.60s` | `3.52s` | 霓虹紫洋红 · 深度推理 |
| `max`（极限） | `#f59e0b → #f43f5e → #fde047` | `0.85s` | `1.87s` | 炽金虹彩脉冲 · 满载推理 |

### 5. 智能体团队协作一键胶囊开关
- 紧邻推理滑块挂载于 `conversation.input.left`（`order: 210`），双向绑定 `agentTeam` 投影，调用 `remote.agentTeams.setEnabled(sessionId, enabled)` 并同步默认配置 `configForms.get('agent-team').set('defaultEnabled', enabled)`。
- **安全护栏完整保留**：
  - 子代理会话（`subagent !== null` 或 `origin === 'subagent'`）强制渲染只读锁态「`继承团队 🔒`」，绝不越权修改或误锁主会话；
  - 已产生对话轮次（`modelSelection.lastUsed !== null`）后关闭团队协作时，通过 DSH `useDocumentPortal()` 弹出二次确认框（说明对共享任务与 KV Cache 的影响）；`modelSelection` 未就绪前保持禁用防误触。

### 6. Subagent 子宠物编队与右侧栏直跳
- **动态裂变与 Team 升级**：只要当前会话产生任意子代理即自动派生迷你子宠物；开启 Agent Team 后，主宠物自动戴上**队长皇冠与指挥耳机**，子宠物按角色佩戴**分工色环与小道具**（`🔍 侦察` / `🔧 构建` / `🧐 审查` / `🔬 调研` / `🗒️ 规划` / `⚙️ 协作`）并在气泡中展示 `@name · 共享任务标题`。
- **3 秒交卷退场不复活**：子代理完成（`done`）后播放 `3000ms` 交卷庆祝动画并平滑淡出移除，同时通过 `dismissedDoneIds` 记住已完成记录，避免历史完成态或后续同步触发“重复复活”。
- **并发防拥挤与直跳**：同屏最多并排展示 **4 只活跃子宠物**（主宠靠近视口右侧时自动向左翻转展开），超出自动折叠为可点击展开的 **`+N 小队`** 浮层徽章；点击任意本地子宠物直接调用 `sidebarRight.openResource` 打开 `dsh-resource://subagentchat/session/<child>?parent=<parent>&mode=<mode>`。

---

## 🖼️ 实机效果画廊（Visual Gallery）

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/assets/preview-light-matte-glass.png" alt="Light Matte Frosted Glass + Low Neon + Pet Patting" width="100%" />
      <br />
      <sub><b>浅色磨砂玻璃（Matte Light）</b> · 薄荷青轻度推理流光 · 点击抚摸爱心粒子与气泡</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/assets/preview-buddy-card-squad.png" alt="Liquid Dark Glass + Buddy Card + Overflow Squad + Sidebar Routing" width="100%" />
      <br />
      <sub><b>通透玻璃（Liquid Dark）</b> · 5 维 Buddy Card 展开 · 6 子代理 <code>+2 小队</code> 折叠 · 右侧栏子会话直跳</sub>
    </td>
  </tr>
</table>

---

## 🏗️ 零开销纯前端架构

本插件坚持 **零 Prompt 注入、零 LLM 工具注册、零 Token 消耗、零 KV Cache 影响**：`lib/index.js` 为纯空 ESM Host 入口，全部能力运行在 DSH 浏览器客户端侧，通过 `ctx.effect` 与 `ctx.inject` 实现严格对称的生命周期管理与动态晚到服务绑定。

<div align="center">
  <img src="./docs/assets/architecture.svg" alt="dsh-plugin-neon-glass-pet Pure-Client Cordis Architecture" width="100%" />
</div>

<details>
<summary>📂 源码与产物目录树（点击展开）</summary>

```text
dsh-plugin-neon-glass-pet/
├── cordis.patch.yml                      # dsh.bundle.patch 自动插入行（id: neon-glass-pet）
├── package.json                          # Host ESM + Browser classic IIFE + dsh.client 声明
├── LICENSE                               # MIT License
├── docs/assets/                          # 实机 UI 预览图与架构图
├── scripts/
│   ├── build.mjs                         # tsc 类型声明 + esbuild 打包 lib/index.js 与 lib/client.js
│   └── verify-bundle.mjs                 # 静态契约门禁（唯一 __ModuleLoader__.load、仅外置 react）
├── src/
│   ├── index.ts                          # Host 空入口（0 工具、0 Prompt）
│   ├── shared/                           # types.ts / constants.ts（色速、磁吸参数、台词池）
│   └── client/
│       ├── index.ts                      # 浏览器导出入口（由 build banner 唯一注册 loader）
│       ├── plugin.ts                     # apply(ctx)：运行时 + 4 个 list 型插槽注册
│       ├── runtime/                      # inject.ts / runtime.ts / session-bridge.ts / composer-anchor.ts / preferences.ts / portal.ts / store.ts
│       ├── theme/                        # glass-tokens.ts / glass-controller.ts / neon-controller.ts / ui-styles.ts
│       ├── pet/                          # pixel-sprites.ts / pet-drag-physics.ts / buddy-interactions.ts / subagent-squad.ts / PetStageOverlay.tsx
│       └── controls/                     # ReasoningSnapSlider.tsx / AgentTeamSwitch.tsx / SkinHeaderMenu.tsx / SessionSignalProbe.tsx / hooks.ts
├── demo/                                 # 独立可交互预览台（含离线 vendored React 19）
├── test/                                 # 5 个 Vitest 套件（68 个单元测试与组件集成测试）
└── lib/                                  # 预构建产物：index.js / index.d.ts / client.js
```

</details>

---

## 🚀 安装与使用

### 1. 构建插件产物

```bash
git clone https://github.com/Jovan-zof/dsh-plugin-neon-glass-pet.git
cd dsh-plugin-neon-glass-pet
npm install
npm run build
```

> 仓库已随附构建产物 `lib/`；修改源码后重新执行 `npm run build` 即可更新。

### 2. 注册进 DeepSeek Harness（DSH `0.4.0+`）

使用 DSH CLI 将插件添加到 `web` profile（支持本地目录或 `link:` 形式）：

```bash
# 本地路径安装（自动追加 cordis.patch.yml 到 dsh.profile.bundles）
dsh plugin --profile web add /绝对路径/dsh-plugin-neon-glass-pet

# 或显式 link: 形式
dsh plugin --profile web add link:/绝对路径/dsh-plugin-neon-glass-pet
```

安装后校验组合层并启动：

```bash
dsh --profile web --dump-config   # 应包含 # == dsh-plugin-neon-glass-pet 层
dsh --profile web
```

卸载插件：

```bash
dsh plugin --profile web remove dsh-plugin-neon-glass-pet
```

### 3. 本地独立沙盒预览（无需启动 DSH）

`demo/index.html` 直接加载真实构建产物 `lib/client.js` 与 Mock DSH 宿主，支持一键切换明暗主题、三档玻璃材质、Hero/活跃对话页、8 种任务状态、拖拽磁吸、Buddy Card、推理滑块、Team 模式与动态 Subagent 编队。

推荐通过本地静态 HTTP 服务器打开（避免部分浏览器 `file://` 对上级目录 `../lib/client.js` 的跨目录脚本限制）：

```bash
npx serve .
# 浏览器访问 http://localhost:3000/demo/index.html
```

---

## 🧪 测试与质量门禁

```bash
npm run check   # tsc --noEmit + 构建 lib/* + verify-bundle 契约校验
npm test        # Vitest (jsdom) 5 个测试文件 / 68 个用例
```

门禁覆盖：
- **打包契约与洁净卸载（`test/bundle-contract.test.ts`）**：`lib/client.js` 仅存在唯一一次 `window.__ModuleLoader__.load`（重复执行抛 `duplicate factory registration`）、零顶层 `import/export`、外部 `require` 仅限 `react`、不内联 React/ReactDOM、`ctx.dispose()` 后 `<style>` / DOM 属性 / 观察器 / 定时器全部清零。
- **玻璃材质与流动霓虹（`test/glass-and-neon.test.ts`）**：三档材质在 `body` 作用域覆盖 `--dsw-alias-*` & `--dsw-specific-*`、晚到 `theme` 服务动态绑定、`prefers-reduced-transparency` / `forced-colors` 自动降级、5 档流光色速与待机/运行/完成/报错脉冲。
- **拖拽磁吸与 Buddy 交互（`test/pet-drag-and-buddy.test.tsx`）**：5px 点击/拖拽阈值、速度摆角、28px 磁吸、12px 视口夹紧、Hero↔活跃页追踪与 150ms 离页宽限、3s 抚摸冷却、小鱼干经济、Buddy Card `×`/`Esc`/外部点击关闭。
- **推理滑块与团队开关（`test/controls-slider-team.test.tsx`）**：拖动 0 RPC → 松手单次提交、失败回滚与同档重试、多会话侧栏隔离（子会话走 `subagents.selectModelByUser` 不污染根会话）、Team 子会话只读锁、`modelSelection` 加载守卫与中途关闭二次确认。
- **子代理编队（`test/subagent-squad.test.tsx`）**：Team 队长皇冠与任务气泡、3000ms 庆祝退场且 `dismissedDoneIds` 防止后续同步复活、历史 `done` 抑制、>4 折叠 `+N 小队` 徽章与侧栏 `dsh-resource://subagentchat/...` 跳转。

---

## ⚙️ 自定义偏好

所有个人偏好持久化于 `localStorage['dsh-ngp:preferences:v1']`（包含 `material`、`petSpecies`、`neonEnabled`、`auroraEnabled`、`petEnabled`、`shiny`、`muteBubbles`、`affinity`、`treats`、`nickname`、`petPlacement`），并支持从顶栏「🐳 外观」菜单与 Buddy Card 实时调节。

## 📄 License

[MIT](./LICENSE) © 2026 Jovan-zof
