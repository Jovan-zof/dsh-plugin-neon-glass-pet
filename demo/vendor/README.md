# demo/vendor

为了让 `demo/index.html` 离线双击直开（`file://`，无需构建工具与网络），这里静态托管了
React 19.3.1 的生产构建文件，均来自本仓库 `node_modules`，并包了一层极小的同步模块注册
（`window.__ngpCjs`）以便在浏览器 classic script 中互相 `require`：

| 文件 | 来源 | 许可证 |
| :--- | :--- | :--- |
| `scheduler.js` | `node_modules/scheduler/cjs/scheduler.production.js` | MIT |
| `react.js` | `node_modules/react/cjs/react.production.js` | MIT |
| `react-dom.js` | `node_modules/react-dom/cjs/react-dom.production.js` | MIT |
| `react-dom-client.js` | `node_modules/react-dom/cjs/react-dom-client.production.js` | MIT |

这些文件**仅用于演示页的 Mock 宿主**为真实 `lib/client.js` 提供 factory 的 `require('react')`；
DSH 运行时由宿主模块表提供同一份 React，插件产物 `lib/client.js` 本身不内联任何 React 代码。
