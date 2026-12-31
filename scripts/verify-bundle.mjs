#!/usr/bin/env node
/**
 * 构建产物静态契约校验（防启动白屏）：
 * - package.json 的 dsh 声明与导出；
 * - cordis.patch.yml 插入声明；
 * - lib/index.js 为 Host ESM 空入口（导出 name 与 apply，无工具/prompt 注册）；
 * - lib/client.js 为 classic script：
 *   · 以 window.__ModuleLoader__.load({ id: 'dsh-plugin-neon-glass-pet', factory(require) { ... } }) 包裹；
 *   · 无顶层 import / export；
 *   · 外部 require 仅允许 react（宿主模块表注入），无 Node 内置模块；
 *   · 不内联 React / ReactDOM 生产代码；
 *   · 不含被禁止的 DSH 主题属性名。
 */
import { existsSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')
const PLUGIN_ID = 'dsh-plugin-neon-glass-pet'
const errors = []
const notes = []

function fail(message) {
  errors.push(message)
}

function read(rel) {
  const full = resolve(root, rel)
  if (!existsSync(full)) {
    fail(`缺少文件：${rel}`)
    return null
  }
  return readFileSync(full, 'utf8')
}

// ---------------------------------------------------------------------------
// 1. package.json / cordis.patch.yml
// ---------------------------------------------------------------------------
const pkgRaw = read('package.json')
if (pkgRaw) {
  let pkg
  try {
    pkg = JSON.parse(pkgRaw)
  } catch (error) {
    fail(`package.json 不是合法 JSON：${error.message}`)
  }
  if (pkg) {
    if (pkg.name !== PLUGIN_ID) fail(`package.json name 应为 ${PLUGIN_ID}，实际为 ${pkg.name}`)
    if (pkg.type !== 'module') fail('package.json type 必须为 module')
    if (pkg.main !== 'lib/index.js') fail('package.json main 必须为 lib/index.js')
    if (pkg.types !== './lib/index.d.ts') fail('package.json types 必须为 ./lib/index.d.ts')
    const exportsField = pkg.exports ?? {}
    for (const key of ['.', './client', './package.json']) {
      if (!(key in exportsField)) fail(`package.json exports 缺少 "${key}"`)
    }
    if (pkg.dsh?.bundle?.patch !== './cordis.patch.yml') fail('package.json dsh.bundle.patch 必须为 ./cordis.patch.yml')
    const client = pkg.dsh?.client ?? {}
    const inject = Array.isArray(client.inject) ? client.inject : []
    if (!inject.includes('@deepseek-ai/dsh-client-ui-conversation')) fail('dsh.client.inject 缺少 @deepseek-ai/dsh-client-ui-conversation')
    if (!inject.includes('@deepseek-ai/dsh-client-locale')) fail('dsh.client.inject 缺少 @deepseek-ai/dsh-client-locale')
    if (client.platform !== 'web') fail('dsh.client.platform 必须为 web')
    if (client.immediately !== true) fail('dsh.client.immediately 必须为 true')
  }
}

const patch = read('cordis.patch.yml')
if (patch) {
  if (!/- insert:/.test(patch)) fail('cordis.patch.yml 缺少 - insert: 声明')
  if (!patch.includes('id: neon-glass-pet')) fail('cordis.patch.yml 缺少 id: neon-glass-pet')
  if (!patch.includes(PLUGIN_ID)) fail(`cordis.patch.yml 缺少插件名 ${PLUGIN_ID}`)
}

// ---------------------------------------------------------------------------
// 2. lib/index.js（Host 空入口）
// ---------------------------------------------------------------------------
const host = read('lib/index.js')
if (host) {
  if (!host.includes(PLUGIN_ID)) fail('lib/index.js 未包含插件 name')
  if (!/\bexport\s*\{/.test(host) && !/\bexport\s+(const|let|var|function)\b/.test(host)) {
    fail('lib/index.js 必须是 ESM 并导出 name 与 apply')
  }
  if (!/\bapply\b/.test(host)) fail('lib/index.js 缺少 apply 导出')
  const forbiddenHost = [
    'registerTool', 'addTool', 'defineTool', 'toolRegistry', 'registerPrompt', 'addPrompt',
    'injectPrompt', 'systemPrompt', 'promptRegistry', 'tools.register', 'ctx.prompt',
  ]
  for (const token of forbiddenHost) {
    if (host.includes(token)) fail(`lib/index.js 出现禁止的 Host 注册调用：${token}`)
  }
  if (/\bimport\s+[\w{*"']/.test(host)) fail('lib/index.js 不应依赖其他模块（空 Host 入口）')
}

// ---------------------------------------------------------------------------
// 3. lib/client.js（Browser classic script）
// ---------------------------------------------------------------------------
const client = read('lib/client.js')
if (client) {
  const trimmed = client.trimStart()
  if (!trimmed.startsWith('window.__ModuleLoader__.load(')) {
    fail('lib/client.js 必须以 window.__ModuleLoader__.load( 开头（classic script 注册 factory）')
  }
  if (!client.includes('window.__ModuleLoader__.load')) fail('lib/client.js 缺少 window.__ModuleLoader__.load')
  // 真实 DSH ClientModuleSystem 在 factory 执行期间保留该 id，重复注册会抛错：必须恰好注册 1 次
  const loaderCalls = client.match(/__ModuleLoader__\.load\s*\(/g) ?? []
  if (loaderCalls.length !== 1) {
    fail(`lib/client.js 中 __ModuleLoader__.load 调用必须恰好 1 次，实际 ${loaderCalls.length} 次（避免 duplicate factory registration）`)
  }
  if (!client.includes(PLUGIN_ID)) fail(`lib/client.js 缺少插件 id ${PLUGIN_ID}`)
  if (!/factory\s*\(\s*require\s*\)/.test(client)) fail('lib/client.js factory 必须接收 require 参数')

  // 顶层 import / export（ESM 语法）
  if (/^\s*(import|export)\s/m.test(client)) {
    fail('lib/client.js 含顶层 import/export 语句（必须为 classic IIFE）')
  }
  if (/(^|[;}\n])\s*(import|export)\s+(default|const|let|var|function|class|\{|\*)/.test(client)) {
    fail('lib/client.js 含 ESM import/export 语法')
  }
  if (/\bimport\.meta\b/.test(client)) fail('lib/client.js 不应使用 import.meta')

  // 外部 require 白名单：仅 react（宿主模块表提供）
  const requireRe = /\brequire\(\s*(["'])([^"']+)\1\s*\)/g
  const externalSpecs = new Set()
  let match
  while ((match = requireRe.exec(client)) !== null) {
    externalSpecs.add(match[2])
  }
  if (externalSpecs.size === 0) fail('lib/client.js 未通过 require("react") 获取宿主 React')
  for (const spec of externalSpecs) {
    if (spec !== 'react') fail(`lib/client.js 存在不允许的外部 require：${spec}（仅允许 react）`)
    if (spec.startsWith('node:') || /^(fs|path|http|https|os|url|crypto|util|stream|child_process|worker_threads)$/.test(spec)) {
      fail(`lib/client.js 不得引用 Node 内置模块：${spec}`)
    }
  }
  notes.push(`external requires: ${[...externalSpecs].join(', ') || '(none)'}`)

  // 禁止内联 React / ReactDOM 生产包
  const inlineMarkers = [
    'ReactCurrentDispatcher',
    '__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED',
    'Minified React error',
    'ReactDOM',
    'createRoot',
    'hydrateRoot',
    'react-dom',
    'react.production.min',
  ]
  for (const marker of inlineMarkers) {
    if (client.includes(marker)) fail(`lib/client.js 疑似内联了 React/ReactDOM：命中 "${marker}"`)
  }
  // React 只允许出现在 require("react") 与 React.createElement / React.Fragment 调用中
  const reactRefs = client.match(/\bReact\.[A-Za-z_$][\w$]*/g) ?? []
  for (const ref of reactRefs) {
    if (!/^React\.(createElement|Fragment)$/.test(ref)) {
      notes.push(`React.* 引用：${ref}`)
    }
  }

  // DSH 禁止读写的主题属性
  if (client.includes('data-ds-dark-theme')) fail('lib/client.js 不得读写 data-ds-dark-theme')
  if (client.includes('data-ds-theme-source')) fail('lib/client.js 不得读写 data-ds-theme-source')

  // 自有主题属性必须存在（材质选择）
  if (!client.includes('data-ngp-material')) fail('lib/client.js 缺少 data-ngp-material 写入')
}

if (errors.length > 0) {
  console.error('[verify-bundle] 校验失败：')
  for (const error of errors) console.error(`  ✗ ${error}`)
  process.exit(1)
}

console.log('[verify-bundle] 全部契约校验通过 ✓')
for (const note of notes) console.log(`  · ${note}`)
