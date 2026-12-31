import { execFileSync } from 'node:child_process'
import { existsSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import * as React from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createComposerCard, createHarness, makeRect, MockCtx, setViewport } from './helpers'

const root = process.cwd()
const clientPath = resolve(root, 'lib/client.js')
const hostPath = resolve(root, 'lib/index.js')

describe('构建产物契约（bundle-contract）', () => {
  afterEach(() => {
    vi.useRealTimers()
    delete (window as unknown as { __ModuleLoader__?: unknown }).__ModuleLoader__
  })

  it('lib/client.js 为 classic IIFE：无顶层 import/export、仅 require("react")、不内联 React、含模块加载器调用', () => {
    expect(existsSync(clientPath)).toBe(true)
    const code = readFileSync(clientPath, 'utf8')
    expect(code.trimStart().startsWith('window.__ModuleLoader__.load(')).toBe(true)
    expect(code).toContain('window.__ModuleLoader__.load')
    expect(code).toContain('dsh-plugin-neon-glass-pet')
    expect(code).toMatch(/factory\s*\(\s*require\s*\)/)
    expect(code).toMatch(/require\(\s*["']react["']\s*\)/)

    // 无顶层 ESM 语法
    expect(code).not.toMatch(/^\s*(import|export)\s/m)
    expect(code).not.toMatch(/\bimport\.meta\b/)

    // 只允许外层唯一一次 __ModuleLoader__.load 注册（重复注册会触发真实 ClientModuleSystem 抛错）
    expect((code.match(/__ModuleLoader__\.load\s*\(/g) ?? [])).toHaveLength(1)

    // 外部 require 仅允许 react（无 Node 内置模块、无其他第三方包）
    const specs = new Set<string>()
    for (const match of code.matchAll(/\brequire\(\s*(["'])([^"']+)\1\s*\)/g)) {
      specs.add(match[2] as string)
    }
    expect([...specs]).toEqual(['react'])

    // 不内联 React / ReactDOM 生产包
    for (const marker of [
      'ReactCurrentDispatcher',
      '__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED',
      'Minified React error',
      'ReactDOM',
      'createRoot',
      'react-dom',
    ]) {
      expect(code).not.toContain(marker)
    }

    // 禁止读写 DSH 主题属性
    expect(code).not.toContain('data-ds-dark-theme')
    expect(code).not.toContain('data-ds-theme-source')
    expect(code).toContain('data-ngp-material')

    // remote 命名空间动态绑定（真实 DSH 访问 remote.<ns> 需要 inject remote:<ns>）
    expect(code).toContain('remote:agentTeams')
    expect(code).toContain('remote:session')
    expect(code).toContain('remote:subagents')
    // 第一轮遗留的悬浮/属性卡/静音逻辑已彻底移除
    expect(code).not.toContain('ngp-buddy-card')
    expect(code).not.toContain('petPlacement')
    expect(code).not.toContain('muteBubbles')
    expect(code).not.toContain('ngp-snap-zone')
  })

  it('lib/index.js 是空 Host ESM 入口：导出 name 与空 apply，无工具/prompt 注册', async () => {
    expect(existsSync(hostPath)).toBe(true)
    const code = readFileSync(hostPath, 'utf8')
    for (const token of ['registerTool', 'addTool', 'defineTool', 'toolRegistry', 'registerPrompt', 'systemPrompt', 'injectPrompt']) {
      expect(code).not.toContain(token)
    }
    const mod = await import('../lib/index.js')
    expect(mod.name).toBe('dsh-plugin-neon-glass-pet')
    expect(typeof mod.apply).toBe('function')
    expect(mod.apply()).toBeUndefined()
  })

  it('scripts/verify-bundle.mjs 自动校验通过', () => {
    const out = execFileSync(process.execPath, ['scripts/verify-bundle.mjs'], {
      cwd: root,
      encoding: 'utf8',
    })
    expect(out).toContain('全部契约校验通过')
  })

  it('通过 window.__ModuleLoader__.load 注册 factory，应用后副作用齐全，fiber dispose 后零残留', async () => {
    vi.useFakeTimers()
    setViewport(1200, 800)
    createComposerCard(makeRect(200, 520, 640, 120), 's1')

    // 禁止读写 DSH 主题属性：全程监听 body / documentElement 的属性访问
    const forbidden = new Set(['data-ds-dark-theme', 'data-ds-theme-source'])
    const touched: string[] = []
    const bodySet = vi.spyOn(document.body, 'setAttribute')
    const bodyGet = vi.spyOn(document.body, 'getAttribute')
    const bodyRemove = vi.spyOn(document.body, 'removeAttribute')
    const rootSet = vi.spyOn(document.documentElement, 'setAttribute')
    const rootGet = vi.spyOn(document.documentElement, 'getAttribute')
    const rootRemove = vi.spyOn(document.documentElement, 'removeAttribute')

    let captured: { id: string; factory: (req: (id: string) => unknown) => { apply: (ctx: unknown) => void; inject?: string[] } } | null = null
    // 镜像真实 DSH ClientModuleSystem：同一 id 重复注册直接抛 duplicate factory registration
    const registeredIds = new Set<string>()
    const loadCalls: string[] = []
    ;(window as unknown as { __ModuleLoader__: unknown }).__ModuleLoader__ = {
      load: vi.fn((definition: typeof captured) => {
        if (!definition || typeof definition.id !== 'string') throw new Error('client-modules: invalid factory registration')
        if (registeredIds.has(definition.id)) {
          throw new Error(`client-modules: duplicate factory registration for "${definition.id}" (bundle executed twice without invalidate?)`)
        }
        registeredIds.add(definition.id)
        loadCalls.push(definition.id)
        captured = definition
      }),
    }

    const code = readFileSync(clientPath, 'utf8')
    const execute = new Function(`${code}\n//# sourceURL=lib/client.js`)
    execute()

    expect(loadCalls).toEqual(['dsh-plugin-neon-glass-pet'])
    expect(captured).not.toBeNull()
    expect(captured!.id).toBe('dsh-plugin-neon-glass-pet')
    // 二次执行 bundle（如脚本被重复加载）会被加载器拒绝，且不会登记第二个 factory
    expect(() => execute()).toThrow(/duplicate factory registration/)
    expect(loadCalls).toHaveLength(1)
    const plugin = captured!.factory((spec: string) => {
      if (spec === 'react') return React
      throw new Error(`unexpected external require: ${spec}`)
    })
    expect(typeof plugin.apply).toBe('function')
    expect(plugin.inject).toEqual(['slots'])

    const ctx = new MockCtx()
    const baselineBodyChildren = document.body.children.length
    plugin.apply(ctx)

    // 应用后：三份样式、自有主题属性、噪点/极光层、4 个 list 型槽位注册、观察器均就绪
    expect(document.head.querySelectorAll('style[data-plugin="dsh-plugin-neon-glass-pet"]').length).toBe(3)
    expect(document.getElementById('dsh-ngp-style-glass')).not.toBeNull()
    expect(document.getElementById('dsh-ngp-style-neon')).not.toBeNull()
    expect(document.getElementById('dsh-ngp-style-ui')).not.toBeNull()
    expect(document.documentElement.getAttribute('data-ngp-material')).toBe('matte')
    expect(document.getElementById('dsh-ngp-aurora-backdrop')).not.toBeNull()
    expect(document.getElementById('dsh-ngp-grain-overlay')).not.toBeNull()
    expect(ctx.findSlot('shell.overlay', 'neon-glass-pet.overlay')).toBeTruthy()
    expect(ctx.findSlot('conversation.input.left', 'neon-glass-pet.effort-slider')?.options.order).toBe(200)
    expect(ctx.findSlot('conversation.input.left', 'neon-glass-pet.team-switch')?.options.order).toBe(210)
    expect(ctx.findSlot('conversation.session.header.utilities', 'neon-glass-pet.header')?.options.order).toBe(110)
    const observers = globalThis.__resizeObservers ?? []
    expect(observers.length).toBeGreaterThanOrEqual(1)
    // 空闲待命不再有常驻碎碎念计时器：apply 后无悬挂定时器
    expect(vi.getTimerCount()).toBe(0)

    // dispose（模拟 Cordis fiber 卸载）
    ctx.dispose()

    expect(ctx.slots.registrations.length).toBe(0)
    expect(document.head.querySelectorAll('style[data-plugin="dsh-plugin-neon-glass-pet"]').length).toBe(0)
    expect(document.getElementById('dsh-ngp-aurora-backdrop')).toBeNull()
    expect(document.getElementById('dsh-ngp-grain-overlay')).toBeNull()
    expect(document.documentElement.hasAttribute('data-ngp-material')).toBe(false)
    expect(document.documentElement.hasAttribute('data-ngp-scheme')).toBe(false)
    expect(document.documentElement.hasAttribute('data-ngp-aurora')).toBe(false)
    expect(document.documentElement.hasAttribute('data-ngp-neon-state')).toBe(false)
    expect(document.documentElement.hasAttribute('data-ngp-neon-enabled')).toBe(false)
    expect(document.documentElement.style.getPropertyValue('--dsh-neon-speed')).toBe('')
    expect(document.body.children.length).toBe(baselineBodyChildren)
    for (const observer of observers) expect(observer.disconnected).toBe(true)
    expect(vi.getTimerCount()).toBe(0)

    // 全程未触碰被禁止的 DSH 主题属性
    for (const spy of [bodySet, bodyGet, bodyRemove, rootSet, rootGet, rootRemove]) {
      for (const call of spy.mock.calls) {
        const name = String(call[0])
        if (forbidden.has(name)) touched.push(name)
      }
    }
    expect(touched).toEqual([])
  })

  it('缺少全部可选服务（仅 slots）时 apply 不崩溃、不阻塞', () => {
    vi.useFakeTimers()
    const { ctx, runtime } = createHarness({ services: {} })
    expect(runtime).toBeDefined()
    expect(runtime.bridge.getSnapshot().running).toBe(false)
    expect(runtime.bridge.getSnapshot().activeSessionId).toBeNull()
    expect(ctx.slots.registrations.length).toBe(4)
    ctx.dispose()
    expect(ctx.slots.registrations.length).toBe(0)
    expect(vi.getTimerCount()).toBe(0)
  })
})
