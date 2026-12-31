/**
 * 浏览器侧入口模块。
 *
 * DSH 以 classic <script> 执行 lib/client.js 时，唯一一次
 * `window.__ModuleLoader__.load({ id, factory(require) { ... } })` 注册由
 * `scripts/build.mjs` 的外层 banner/footer 完成，并把本模块的导出作为 factory 返回值。
 * 这里不能再调用 `window.__ModuleLoader__.load`：真实 `ClientModuleSystem.materialize()`
 * 在 factory 执行期间仍持有该 id，重复注册会抛 `duplicate factory registration`。
 */
import { apply, inject } from './plugin'

export const PLUGIN_MODULE_ID = 'dsh-plugin-neon-glass-pet'

export { apply, inject }
