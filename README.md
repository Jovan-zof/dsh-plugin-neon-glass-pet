<div align="center">

# 🐳 Neon Glass Pet for DeepSeek Harness

**磨砂霓虹玻璃材质 · Prism 光学风推理滑块与模型切换 · 推理联动流光灯条 · 固定停靠像素宠物与同款子宠物编队**

*Matte frosted glass material, prism-optics effort slider with model switcher, reasoning-reactive flowing neon aura, Agent Team switch, and fixed-dock 36px pixel pet & identical subagent squad for DeepSeek Harness (DSH).*

[![DSH Version](https://img.shields.io/badge/DSH-0.4.0%2B%20Cordis%20Client-6366f1?style=flat-square)](https://github.com/Jovan-zof/dsh-plugin-neon-glass-pet)
[![Zero Token Overhead](https://img.shields.io/badge/Token%20Overhead-0%20Prompt%20%7C%200%20Tools-10b981?style=flat-square)](#零开销纯前端架构)
[![React External](https://img.shields.io/badge/React-External%20via%20__ModuleLoader__-38bdf8?style=flat-square)](#零开销纯前端架构)
[![Tests](https://img.shields.io/badge/Vitest-72%20Passing-a855f7?style=flat-square)](#测试与质量门禁)
[![License: MIT](https://img.shields.io/badge/License-MIT-f59e0b?style=flat-square)](./LICENSE)

</div>

---

## ✨ 核心亮点（第二轮体验修复后的最终形态）

### 1. 三档磨砂玻璃材质（`Matte` / `Liquid` / `Solid`）
- **双层 Design Token 完整接管**：通过 `:root[data-ngp-material][data-ngp-scheme] body` 同时覆盖 DSH 宿主在 `body` 上声明的 `--dsw-alias-*` 与 `--dsw-specific-*` 双层变量（特异度 `(0,3,1)`，完整压过暗色与 macOS 变体），**绝不读写** `data-ds-dark-theme` / `data-ds-theme-source`。
- **质感与氛围细节**：内置低透明度 SVG 分形微噪点纹理（`feTurbulence`）与柔和极光氛围底景，自动跟随 DSH `theme.getTheme().active.colorScheme` 与 `theme/change` 明暗切换。
- **无障碍自动降级**：匹配 `prefers-reduced-transparency: reduce` 或 `forced-colors: active` 时自动解析为高对比纯色 `solid`，零透明度与零模糊开销。

### 2. 固定停靠的 36×36 像素宠物（主宠 + 同款子宠）
- **固定停靠点**：主宠永远停在**输入框上沿右端**（右对齐，距输入框右边缘 `12px`；`bottom = composerRect.top + 2px`，必要时收进视口安全边距）。已移除自由悬浮（floating）模式、位置记忆、28px 磁吸、视口夹紧、磁吸高亮框与归位按钮；旧 localStorage 里的 floating 定位一律回到默认停靠。
- **同款子宠物**：子宠物与主宠**完全同款**（同物种、同 Shiny 偏好、同 36×36px），不再有角色色环、小道具、角色配色或子宠气泡。子宠物与 `+N 小队` 徽章从主宠**向左依次排开**（不再按视口位置左右翻转），各子宠槽位稳定；同屏最多 4 只，超出折叠为 `+N 小队`（20px 高徽章），点击展开名单并跳转右侧栏 `dsh-resource://subagentchat/...`。
- **主宠皇冠规则**：**只要有子宠物在场，主宠就戴像素皇冠**（与「智能体团队协作」开关无关）；无子宠物时不戴。
- **仅保留三种状态气泡**：`thinking` →「思考中…」、`tool` →「执行命令中…」、`done` →「收工！」。抚摸/投喂台词、报错吐槽、idle 碎碎念、子代理气泡、Buddy 属性卡与气泡静音开关均已移除。
- **左键抚摸 · 右键投喂 · 拖动回位**：
  - 左键点击 / 键盘 Enter / Space（指针位移 `< 5px`）= 抚摸：像素爱心粒子 + 开心弹跳，内部好感计数 `+1`（3s 冷却，不再显示 UI）；
  - **右键点击宠物 = 投喂小鱼干**（属性卡删除后的唯一投喂入口）：消耗 1 条小鱼干并播放约 2.2s 进食动画与小鱼干粒子（初始 3 条、每轮完成 `+1`、上限 20）；库存为 0 时只抖动表情提示，不消耗、不出动画；
  - 空闲 30s 碎碎念、5 维性格属性卡、昵称编辑、顶栏/卡片内「归位」「气泡静音」按钮均已删除。

| 优先级 | 状态 | 触发条件 | 帧动画表现（`reduced-motion` 下保持首帧静态） | 文字气泡 |
| :---: | :--- | :--- | :--- | :--- |
| 1 | `dragging` | 指针拖拽位移 `≥ 5px`（主宠/子宠均可） | 挣扎像素帧（约 140ms/帧，双鳍/四肢乱扑腾）；无倾斜、无拉伸、无虚影 | 无 |
| 2 | `patting` | 点击抚摸（1.8s）/ 右键投喂（2.2s） | 弯眼弹跳 + 像素爱心 / 小鱼干粒子上浮 | 无 |
| 3 | `error` | `api-session/error` / 轮次报错（保持 4s） | 蚊香眼抖动 + 像素汗滴 | 无 |
| 4 | `done` | 轮次完成 `running: true → false`（保持 2.5s） | 跃起欢呼 + 星光闪烁（奖励小鱼干 `+1`） | `收工！` |
| 5 | `tool` | `useChat` 检测到 `tool-call` 节点运行中 | 高频敲迷你像素键盘（180ms/帧） | `执行命令中…` |
| 6 | `streaming` | `useChat` / `turnOutline.draft` 流式回复中 | 欢快摆尾 + 喷像素水花（200ms/帧） | 无 |
| 7 | `thinking` | 会话 `running` 推理思考阶段 | 托腮凝神 + 脉冲思考泡泡 | `思考中…` |
| 8 | `idle` | 空闲待命 | 柔和呼吸起伏 + 随机眨眼（500ms/帧） | 无 |

### 3. 拖拽行为重做：无限制拖动 + 按上下方向回归
- 指针位移 `< 5px` 判为点击（抚摸 / 子宠跳转）；`≥ 5px` 进入拖动：宠物直接跟随指针，**无最大距离限制、不夹紧视口、无锚点虚影/牵引线、无拉伸/压扁/倾斜变形**，只播放对应物种的挣扎像素帧；拖动中优先级最高（覆盖思考/运行等状态）。
- **松手回归**（比较宠物中心与自身停靠槽位中心，不区分左右）：
  - 宠物在槽位**上方** → **重力加速落下**（`ease-in` 二次加速 + 横向平滑归位，约 `560ms`），落地轻压扁微弹（`180ms`）；
  - 宠物在槽位**下方或同高** → **扇鳍/扑腾飞上去**（沿上升弧线曲线飞回，约 `680ms`）后落座；
  - 回归动画结束后回到固定停靠待命；回归期间忽略新的按下；`prefers-reduced-motion` 下降级为约 `160ms` 平滑归位。
- 子宠物同样可拖（拖动后回到**自己的槽位**）；拖动后的紧邻 click 会被抑制，不会误触右侧栏跳转。

### 4. Obsidian-Prism 风格推理滑块 + 模型切换按钮（B 方案）
- 挂载于 `conversation.input.left`（`order: 200`），按组件自身的 `props.sessionId` 独立读取 `ctx.modelDirectories.directoryFor(sessionId)` 与 `modelSelection` 投影；侧栏子会话不会改到根会话模型。
- **档位与 off 过滤**：凡 `off / none / disabled / 0 / 关闭` 等 off 类档位（且还有其它档位时）不显示在滑块里 —— DeepSeek 仅显示 `low / high / max`。当前生效档位是 `off` 时滑块定位到非 off 默认档/第一档，提交时提交实际选中的非 off 档；只有 off 一个档位或无推理档位的模型渲染只读 `⚡ Standard` 胶囊（模型按钮仍可用以切换模型）。
- **Prism 星野外观**（参考 obsidian-prism 的视觉思路独立实现）：
  - 深色胶囊轨道（`28px` 高、全圆角、内阴影 + 1px 高光描边）与按档位渐变的填充（保留既有档位色：**low 薄荷青 / high 紫洋红 / max 炽金虹彩**，medium/minimal 继续为其它模型保留）；
  - 能量扫光、**22 颗 3px 发光星点**（数量/亮度随档位能量递增，拖动时更亮）、档位刻度圆点（已过档位点亮）、白色圆形拖钮（`28px` 柔和阴影）、随档位增强的轨道外发光；
  - 右侧档位名（`Low / High / Max`）在档位变化时播放 `0.4s` 发光呼吸动画；总宽约 170–210px，不撑高输入栏；
  - 指针拖动使用 `setPointerCapture` + 迟滞吸附阈值（越过相邻档位 1/3 行程才切档）+ 阻尼过渡；键盘 `←/→/Home/End` 可切换并提交；`role="slider"` + `aria-valuemin/now/max/valuetext`；`prefers-reduced-motion` 下暂停星点/扫光/过渡，退化为静态。
- **提交语义**：拖动仅实时更新本地预览与霓虹（**0 RPC**）；松手提交恰好 1 次（优先 `directory.select`，回退根会话 `remote:session.selectModel` / 子会话 `remote:subagents.selectModelByUser`）；与当前生效档位相同不重复提交；失败时回滚预览与位置并在**控件旁**显示内联错误（不再用宠物气泡），允许同档重试。
- **模型切换按钮**：紧挨滑块的小胶囊按钮显示当前模型名，点击打开 portal 到 `document.body` 的模型菜单（按 provider 分组列出目录全部可用模型，当前模型高亮打勾；支持点击外部 / `Esc` 关闭、`↑/↓ + Enter` 选择、`aria-haspopup` / `aria-expanded`）。选择某模型 → 提交 1 次 `{ provider, model, reasoningEffort: 新模型默认档 }`（`defaultEffort` 为 off 或被过滤时取首个非 off 档；无档位则不传），走与档位提交相同的会话隔离通道；失败回滚并在控件旁显示「切换模型失败，请重试」；成功后 DSH 原生模型菜单与滑块自动同步。

### 5. 推理联动 Prism 光学风霓虹灯条
- 保留 `@property --dsh-neon-angle` + `conic-gradient` 的 GPU 流动实现、档位色速映射与双态逻辑：空闲降亮（`opacity: 0.42`）减速（`2.2×`）/ 运行全速 / 完成闪绿 `900ms` / 报错红脉冲。
- 外观升级为 Prism 光学感（零额外 DOM，仅伪元素）：2px 锐利折光环 + 四角棱镜高光点 + 外层双层柔光 bloom + 反向快速扫过的白色焦散高光扫光（`::before`，约 `0.55×` 主环周期）；配色只使用当前档位色 + 白色高光，不改用任何固定紫罗兰色；`prefers-reduced-motion` 下静帧。

| 推理档位 | 霓虹色板 | 运行流速 | 待机流速（2.2×） | 视觉氛围 |
| :--- | :--- | :---: | :---: | :--- |
| `off`（其它模型）/ `minimal` | `#7dd3fc → #38bdf8 → #bae6fd` | `7.50s` | `16.50s` | 冰蓝微流光 |
| `low`（低） | `#34d399 → #2dd4bf → #22d3ee` | `4.80s` | `10.56s` | 薄荷青流光 · 轻度推理 |
| `medium`（中） | `#3b82f6 → #6366f1 → #818cf8` | `3.00s` | `6.60s` | 电光蓝紫流光 · 均衡思考 |
| `high`（高） | `#a855f7 → #ec4899 → #d946ef` | `1.60s` | `3.52s` | 霓虹紫洋红 · 深度推理 |
| `max`（极限） | `#f59e0b → #f43f5e → #d946ef → #fde047` | `0.85s` | `1.87s` | 炽金虹彩脉冲 · 满载推理 |

> `off / none / disabled / 0 / 关闭` 等档位现在映射到独立的 `off` 档位视觉（不再显示为 `minimal`）；无推理档位的模型仍以冰蓝 `minimal` 作为默认氛围。

### 6. 智能体团队协作开关（真实 Cordis 命名空间绑定修复）
- 紧邻推理滑块挂载于 `conversation.input.left`（`order: 210`），双向绑定 `agentTeam` 投影；开启一键直开；关闭且 `modelSelection.lastUsed !== null` 时通过 `useDocumentPortal()` 弹出**不透明实色**二次确认框；子会话只读锁定「继承团队 🔒」；`modelSelection` 未就绪前禁用防误触；每次成功切换同步 `configForms.get('agent-team').set('defaultEnabled', enabled)`。
- **修复点击后提示「切换智能体团队协作失败，请稍后重试」**：真实 DSH 中 `remote.<namespace>`（如 `remote.agentTeams`）是 Cordis 关联属性，访问时走 `locate(fiber, 'remote:agentTeams')`，要求当前插件 fiber 的 inject 声明了 `remote:agentTeams`，否则抛 `cannot get property "remote:agentTeams" without inject`。
  - 新增 `bindRemoteNamespace(ctx, 'remote:<ns>', register)`（`src/client/runtime/inject.ts`）：内部 `ctx.inject(['remote', 'remote:<ns>'], scope => ...)` 动态等待命名空间服务，并在回调里把命名空间对象方法包成**保留 `this` 的调用闭包**（`setEnabled: (id, enabled) => ns.setEnabled(id, enabled)`），服务卸载时清理并回退；`remote.$on` 事件订阅仍走 `remote` 服务。
  - 绑定三处：`remote:agentTeams`（`setEnabled(agentId, enabled)`）、`remote:session`（`selectModel({ sessionId, provider, model, reasoningEffort })`）、`remote:subagents`（`selectModelByUser({ childSessionId, provider, model, reasoningEffort })`）。
  - 兼容无 `ctx.inject` 的测试最小桩：依次尝试已绑定命名空间闭包 → `remote?.<ns>?.<method>`（mock 可用）→ 都不可用返回 `{ ok: false, error }`（不再在 `remote.agentTeams` 缺失时静默返回 `{ ok: true }`）；`commitEffort` / `commitModelSwitch` / `setTeamEnabled` 的通道统一归一化。
  - 顺带修复：`resolveTeam()` 中探测 `remote.agentTeams` 时做了异常保护（真实宿主未注入时不再抛错）。

### 7. 确认关闭弹窗与浮层可读性
- `.ngp-modal` 不再复用半透明 `.ngp-panel` / `--dsw-alias-bg-overlay`：改为**不透明实色卡片**（暗色 `#0f172a` + `#f1f5f9` 文字 + `#334155` 边框；亮色 `#ffffff` + `#0f172a` 文字 + `#cbd5e1` 边框），`backdrop-filter: none`，在 `matte / liquid / solid × 明 / 暗` 共 6 种组合下均由 `html[data-ngp-material][data-ngp-scheme]` 显式规则保证不透明可读；警告块与按钮也按明暗显式高对比配色。
- `.ngp-modal-backdrop` 加深：暗色 `rgba(2, 6, 23, 0.62)`、亮色 `rgba(15, 23, 42, 0.48)`，保证弹窗清楚、背景不干扰。
- 模型菜单、溢出名单、顶栏菜单等 portal 浮层（`.ngp-panel`）同样改为高不透明度实色背景（暗色 `#0f172a` / 亮色 `#ffffff`），不再依赖过透的 `--dsw-alias-bg-overlay`。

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
├── docs/assets/                          # 架构图（第一轮实际 UI 截图仅作历史参考，第二轮 UI 请见 demo）
├── scripts/
│   ├── build.mjs                         # tsc 类型声明 + esbuild 打包 lib/index.js 与 lib/client.js
│   └── verify-bundle.mjs                 # 静态契约门禁（唯一 __ModuleLoader__.load、仅外置 react）
├── src/
│   ├── index.ts                          # Host 空入口（0 工具、0 Prompt）
│   ├── shared/                           # types.ts / constants.ts（尺寸、档位色速、回归时长、三状态气泡）
│   └── client/
│       ├── index.ts                      # 浏览器导出入口（由 build banner 唯一注册 loader）
│       ├── plugin.ts                     # apply(ctx)：运行时 + 4 个 list 型插槽注册
│       ├── runtime/                      # inject.ts / runtime.ts / session-bridge.ts / composer-anchor.ts / preferences.ts / portal.ts / store.ts
│       ├── theme/                        # glass-tokens.ts / glass-controller.ts / neon-controller.ts / ui-styles.ts
│       ├── pet/                          # pixel-sprites.ts / pet-drag-physics.ts / buddy-interactions.ts / subagent-squad.ts / PetStageOverlay.tsx
│       └── controls/                     # ReasoningSnapSlider.tsx / effort-model.ts / AgentTeamSwitch.tsx / SkinHeaderMenu.tsx / SessionSignalProbe.tsx / hooks.ts
├── demo/                                 # 独立可交互预览台（含离线 vendored React 19 + 带命名空间语义的 Mock DSH 宿主）
├── test/                                 # 5 个 Vitest 套件（72 个单元测试与组件集成测试）
└── lib/                                  # 预构建产物：index.js / index.d.ts / client.js
```

</details>

---

## 🚀 安装与使用

### 1. 构建插件产物

```bash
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

### 3. 操作说明（真实 DSH 与 demo 通用）

| 操作 | 效果 |
| :--- | :--- |
| **左键点击宠物**（位移 `< 5px`） | 抚摸：像素爱心粒子 + 开心弹跳；内部好感 `+1`（3s 冷却）；键盘 `Enter` / `Space` 同样触发 |
| **右键点击宠物** | 投喂小鱼干：消耗 1 条 + 约 2.2s 进食动画；每轮完成 `+1`（上限 20）；库存为 0 时抖动提示，不消耗 |
| **按住宠物拖动**（位移 `≥ 5px`） | 无距离限制跟随指针，播放挣扎帧（无虚影/无变形）；松手后按上方→重力落下、下方或同高→扇鳍飞上去，回到固定停靠点 |
| **拖动子宠物** | 与主宠同样可拖，松手回到**自己的槽位**；普通点击仍跳转右侧栏子代理会话 |
| **拖动输入框左侧推理滑块** | 实时吸附 `low / high / max` 并更新霓虹（0 RPC）；松手 / 键盘确认提交一次 |
| **点击模型按钮（滑块右侧）** | 打开模型菜单（按 provider 分组）切换模型；切换后档位取新模型默认档；无档位模型显示 `⚡ Standard` |
| **点击「团队协作」胶囊** | 开启一键直开；`lastUsed` 非空时关闭会弹出不透明确认框；子会话只读「继承团队 🔒」 |
| **顶栏「🐳 外观」菜单** | 材质三档（磨砂/通透/纯色）、霓虹开关、极光开关、物种切换（鲸/猫/水獭）、Shiny 异色、隐藏/召唤（已移除归位与气泡静音） |

### 4. 本地独立沙盒预览（无需启动 DSH）

`demo/index.html` 直接加载真实构建产物 `lib/client.js` 与 Mock DSH 宿主：

- 新 Prism 滑块（`low / high / max`、星野粒子、模型切换按钮与菜单、「模拟下一次提交失败」→ 内联错误/回滚/重试）；
- 新 Prism 霓虹灯条；新宠物 36px、同款子宠、有子宠即戴皇冠、三种状态气泡；
- 拖拽回归演示按钮：**「在上边松手（重力落下）」「在下边松手（扇鳍飞上去）」**；右键投喂按钮；
- 团队开关 mock 带 **`remote:agentTeams` / `remote:session` / `remote:subagents` 命名空间语义**：未 inject 访问 `remote.agentTeams` 会抛 `cannot get property "remote:agentTeams" without inject`，只有经 `ctx.inject(['remote','remote:agentTeams'])` 绑定的 scope 才能解析（避免 mock 掩盖真实 bug）；点「发送」后再关闭团队可验证不透明确认弹窗；
- 已移除：floating 悬浮、归位、Buddy 属性卡、气泡静音、子宠角色色环/道具/气泡。

推荐通过本地静态 HTTP 服务器打开（避免部分浏览器 `file://` 对上级目录 `../lib/client.js` 的跨目录脚本限制）：

```bash
npx serve .
# 浏览器访问 http://localhost:3000/demo/index.html
```

---

## 🧪 测试与质量门禁

```bash
npm run check   # tsc --noEmit + 构建 lib/* + verify-bundle 契约校验
npm test        # Vitest (jsdom) 5 个测试文件 / 72 个用例
```

门禁覆盖：
- **打包契约与洁净卸载（`test/bundle-contract.test.ts`）**：`lib/client.js` 仅存在唯一一次 `window.__ModuleLoader__.load`（重复执行抛 `duplicate factory registration`）、零顶层 `import/export`、外部 `require` 仅限 `react`、不内联 React/ReactDOM、包含 `remote:agentTeams/session/subagents` 绑定且不含遗留悬浮/属性卡/静音逻辑；`ctx.dispose()` 后 `<style>` / DOM 属性 / 观察器 / 定时器全部清零。
- **玻璃材质与 Prism 霓虹（`test/glass-and-neon.test.ts`）**：三档材质在 `body` 作用域覆盖 `--dsw-alias-*` & `--dsw-specific-*`、晚到 `theme` 服务动态绑定、无障碍降级、档位色速与 `low/high/max` 映射（`off` 不再映射到 `minimal`）、Prism 双向扫光/棱镜高光点/bloom/焦散扫光样式与 done/error 脉冲。
- **宠物舞台与拖拽回归（`test/pet-stage.test.tsx`）**：36×36 固定停靠（输入框上沿右端）、无输入框兜底与 Hero↔活跃页跟随、无距离限制拖动 / 无虚影 / 无变形 / 挣扎帧、松手按上方落下 / 下方或同高飞升（fake timers 断言阶段与最终停靠位置）、回归期间忽略按下、`prefers-reduced-motion` 缩短归位、子宠同款与拖拽回位、有子宠即戴皇冠、仅三种状态气泡、左键抚摸 / 右键投喂 / 空库存抖动、旧 localStorage 兼容、不写入 floating 偏好。
- **推理滑块、模型菜单与团队开关（`test/controls-slider-team.test.tsx`）**：off 档过滤与默认档定位、迟滞吸附、拖动 0 RPC → 松手单次提交、键盘 `←/→/Home/End`、模型菜单 portal/分组/高亮/键盘/外部点击、切模型默认档与失败回滚重试、内联错误（非宠物气泡）、失败回滚与同档重试、多会话侧栏隔离；**真实 Cordis 语义回归**：未绑定 `remote:agentTeams` 时访问 `remote.agentTeams` 抛 `without inject` → 返回 `{ ok:false }` 并显示失败提示，命名空间晚到自动绑定后成功且保留方法 `this`，确认关闭调用 `setEnabled(id, false)` 一次；弹窗在 6 种材质/明暗组合下的计算样式均为不透明实色、蒙层足够深。
- **子代理编队（`test/subagent-squad.test.tsx`）**：同款子宠、有子宠即戴皇冠 / 全部离场摘冠、3000ms 庆祝退场且 `dismissedDoneIds` 防复活、历史 `done` 抑制、>4 折叠 `+N 小队` 与 `dsh-resource://subagentchat/...` 跳转。

---

## ⚙️ 自定义偏好

所有个人偏好持久化于 `localStorage['dsh-ngp:preferences:v1']`，当前字段：`material`、`petSpecies`、`neonEnabled`、`auroraEnabled`、`petEnabled`、`shiny`、`affinity`（内部好感计数，不再显示 UI）、`treats`（小鱼干）。旧版本遗留字段（`muteBubbles`、`nickname`、`petPlacement` 包括 floating 定位）会被自然忽略，不会崩溃，也不会恢复悬浮模式。

## 📌 第二轮相对第一轮的偏差与说明

- 宠物尺寸由 72px（主）/ 44px（子宠）统一改为 **36×36px**（按 owner 确认的 A 方案）；像素矩阵仍为 12×12（每格 3px，`image-rendering: pixelated`）。
- 子宠物不再有物种差异/角色色环/道具/任务气泡/角色配色；仅保留「可点击跳转 + 可拖动回位 + 可折叠名单」。
- 好感度保留内部计数（抚摸/投喂仍会累加）但不再显示于任何 UI；`nickname` 字段随属性卡一并移除。
- 顶栏菜单保留「极光开关」（owner 未要求移除；不属于被删的归位/气泡静音）。
- `off` 档位在霓虹侧新增独立 `off` 视觉（与 `minimal` 同为冰蓝系，但 `tierForEffort('off')` 不再返回 `minimal`）。
- 第一轮 `docs/assets/` 中的 UI 截图展示的是旧版属性卡/悬浮/72px 宠物，已被本轮新 UI 取代，仅作历史归档；最新效果请通过 `demo/index.html` 查看。

## 📄 License

[MIT](./LICENSE) © 2026 Jovan-zof
