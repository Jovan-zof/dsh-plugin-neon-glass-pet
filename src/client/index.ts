/**
 * 浏览器侧入口：DSH 以 classic <script> 执行 lib/client.js，
 * 因此这里只向 `window.__ModuleLoader__.load` 注册惰性 factory。
 * React 由宿主模块表通过 factory 的 `require('react')` 提供（详见各组件模块的 import），
 * 打包产物不会内联第二份 React。
 */
import { apply, inject } from './plugin'

interface ModuleLoaderLike {
  load: (definition: {
    id: string
    factory: (require: (id: string) => unknown) => unknown
  }) => void
}

declare global {
  interface Window {
    __ModuleLoader__?: ModuleLoaderLike
  }
}

export const PLUGIN_MODULE_ID = 'dsh-plugin-neon-glass-pet'

if (typeof window !== 'undefined' && window.__ModuleLoader__ && typeof window.__ModuleLoader__.load === 'function') {
  window.__ModuleLoader__.load({
    id: PLUGIN_MODULE_ID,
    factory() {
      return { inject, apply }
    },
  })
}

export { apply, inject }
