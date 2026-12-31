import { afterEach, describe, expect, it, vi } from 'vitest'
import { NEON_IDLE_OPACITY, NEON_TIER_VISUALS } from '../src/shared/constants'
import { resolveEffectiveMaterial } from '../src/client/theme/glass-controller'
import { neonCssVariables, tierForEffort } from '../src/client/theme/neon-controller'
import type { ThemeSnapshot } from '../src/shared/types'
import { advance, createHarness, createObservable } from './helpers'

type Harness = ReturnType<typeof createHarness>
const openHarnesses: Harness[] = []

afterEach(() => {
  vi.useRealTimers()
  for (const harness of openHarnesses.splice(0)) {
    harness.ctx.dispose()
  }
})

function track<T extends Harness>(harness: T): T {
  openHarnesses.push(harness)
  return harness
}

describe('磨砂玻璃材质（glass）', () => {
  it('resolveEffectiveMaterial：减少透明 / 强制高对比自动降级为 solid', () => {
    expect(resolveEffectiveMaterial('matte')).toBe('matte')
    expect(resolveEffectiveMaterial('liquid')).toBe('liquid')
    expect(resolveEffectiveMaterial('solid')).toBe('solid')
    expect(resolveEffectiveMaterial('matte', { reducedTransparency: true })).toBe('solid')
    expect(resolveEffectiveMaterial('liquid', { reducedTransparency: true })).toBe('solid')
    expect(resolveEffectiveMaterial('liquid', { forcedColors: true })).toBe('solid')
  })

  it('同时覆盖 --dsw-alias-* 与 --dsw-specific-*，三档材质切换并跟随主题 colorScheme', () => {
    const theme = {
      scheme: 'dark' as 'dark' | 'light',
      getTheme(): ThemeSnapshot {
        return { active: { colorScheme: this.scheme } }
      },
    }
    const harness = track(createHarness({ services: { theme } }))
    const root = document.documentElement

    expect(root.getAttribute('data-ngp-material')).toBe('matte')
    expect(root.getAttribute('data-ngp-scheme')).toBe('dark')
    expect(root.getAttribute('data-ngp-aurora')).toBe('on')

    const glassCss = document.getElementById('dsh-ngp-style-glass')?.textContent ?? ''
    expect(glassCss).toContain('--dsw-alias-bg-base')
    expect(glassCss).toContain('--dsw-alias-bg-layer-1')
    expect(glassCss).toContain('--dsw-alias-border-l1')
    expect(glassCss).toContain('--dsw-specific-input-major')
    expect(glassCss).toContain('--dsw-specific-sidebar-fill')
    expect(glassCss).toContain('--dsw-specific-menu')
    expect(glassCss).toContain('--dsw-specific-bubble')
    expect(glassCss).toContain('prefers-reduced-transparency: reduce')
    expect(glassCss).toContain('forced-colors: active')
    expect(glassCss).toContain('feTurbulence')
    expect(glassCss).toContain('data-ngp-material="matte"')
    expect(glassCss).toContain('data-ngp-material="liquid"')
    expect(glassCss).toContain('data-ngp-material="solid"')

    // 三档切换
    harness.runtime.preferences.update({ material: 'liquid' })
    expect(root.getAttribute('data-ngp-material')).toBe('liquid')
    expect(harness.runtime.glass.store.getSnapshot().effectiveMaterial).toBe('liquid')
    harness.runtime.preferences.update({ material: 'solid' })
    expect(root.getAttribute('data-ngp-material')).toBe('solid')
    expect(root.getAttribute('data-ngp-aurora')).toBe('off')

    // 噪点/极光节点存在；solid 时通过属性隐藏极光
    expect(document.getElementById('dsh-ngp-grain-overlay')).not.toBeNull()
    expect(document.getElementById('dsh-ngp-aurora-backdrop')).not.toBeNull()

    // 主题变化：通过 ctx 的 theme/change 事件更新方案（不读 DOM 属性）
    theme.scheme = 'light'
    harness.ctx.emit('theme/change', { active: { colorScheme: 'light' } })
    expect(root.getAttribute('data-ngp-scheme')).toBe('light')
    expect(harness.runtime.glass.store.getSnapshot().scheme).toBe('light')
  })

  it('--dsw-* 变量同时作用到 body：压过宿主 body 默认值（不被 body 声明遮蔽）', () => {
    // 模拟真实 DSH design-platform.css：宿主把 --dsw-* 直接声明在 body 上
    const hostStyle = document.createElement('style')
    hostStyle.id = 'host-body-defaults'
    hostStyle.textContent = 'body { --dsw-alias-bg-base: rgb(1, 2, 3); --dsw-specific-input-major: rgb(4, 5, 6); }'
    document.head.appendChild(hostStyle)
    const theme = {
      scheme: 'dark' as 'dark' | 'light',
      getTheme(): ThemeSnapshot {
        return { active: { colorScheme: this.scheme } }
      },
    }
    const harness = track(createHarness({ services: { theme } }))
    const css = document.getElementById('dsh-ngp-style-glass')?.textContent ?? ''

    // 材质规则与无障碍降级规则都按 data-ngp-scheme + body 作用域输出
    expect(css).toContain(':root[data-ngp-material="matte"][data-ngp-scheme="light"] body')
    expect(css).toContain(':root[data-ngp-material="matte"][data-ngp-scheme="dark"] body')
    expect(css).toContain(':root[data-ngp-material="liquid"][data-ngp-scheme="light"] body')
    expect(css).toContain(':root[data-ngp-material][data-ngp-scheme="light"] body')
    expect(css).toContain(':root[data-ngp-material][data-ngp-scheme="dark"] body')
    const reducedIndex = css.indexOf('@media (prefers-reduced-transparency: reduce)')
    const forcedIndex = css.indexOf('@media (forced-colors: active)')
    expect(reducedIndex).toBeGreaterThan(-1)
    const reducedBlock = css.slice(reducedIndex, forcedIndex)
    // 降级覆盖同时包含暗色与浅色纯色值，不再写死浅色
    expect(reducedBlock).toContain('--dsw-alias-bg-base: #0b0f1c')
    expect(reducedBlock).toContain('--dsw-alias-bg-base: #ffffff')

    const bodyVar = (name: string): string =>
      window.getComputedStyle(document.body).getPropertyValue(name).trim()
    // 宿主 body 默认值被插件 body 规则覆盖（暗色 matte）
    expect(bodyVar('--dsw-alias-bg-base')).toBe('rgba(10, 14, 26, 0.76)')
    expect(bodyVar('--dsw-specific-input-major')).toBe('rgba(18, 24, 42, 0.72)')
    expect(bodyVar('--dsw-alias-bg-base')).not.toBe('rgb(1, 2, 3)')

    harness.runtime.preferences.update({ material: 'liquid' })
    expect(bodyVar('--dsw-alias-bg-base')).toBe('rgba(8, 12, 24, 0.44)')

    theme.scheme = 'light'
    harness.ctx.emit('theme/change', { active: { colorScheme: 'light' } })
    expect(bodyVar('--dsw-alias-bg-base')).toBe('rgba(240, 246, 255, 0.46)')

    hostStyle.remove()
    harness.ctx.dispose()
    openHarnesses.splice(openHarnesses.indexOf(harness), 1)
  })

  it('P1-1：theme 服务晚到通过 ctx.inject 动态绑定；theme/change 直接消费 snapshot 入参', () => {
    const harness = track(createHarness({ dynamicInject: true, services: {} }))
    const root = document.documentElement
    expect(root.getAttribute('data-ngp-scheme')).toBe('light')

    let current: 'light' | 'dark' = 'dark'
    harness.setService('theme', { getTheme: () => ({ active: { colorScheme: current } }) })
    expect(root.getAttribute('data-ngp-scheme')).toBe('dark')
    expect(harness.runtime.glass.store.getSnapshot().scheme).toBe('dark')

    // 事件 snapshot 优先：即便 getTheme 仍返回旧值也能切换到 light
    harness.ctx.emit('theme/change', { active: { colorScheme: 'light' } })
    expect(root.getAttribute('data-ngp-scheme')).toBe('light')
    expect(harness.runtime.glass.store.getSnapshot().scheme).toBe('light')

    // 服务移除后回退系统方案（matchMedia 默认 light）
    harness.removeService('theme')
    expect(root.getAttribute('data-ngp-scheme')).toBe('light')

    // 重新挂载后再次自动绑定
    current = 'dark'
    harness.setService('theme', { getTheme: () => ({ active: { colorScheme: current } }) })
    expect(root.getAttribute('data-ngp-scheme')).toBe('dark')
    harness.ctx.dispose()
  })

  it('prefers-reduced-transparency / forced-colors 自动降级为 solid，取消后恢复', () => {
    const controller = globalThis.__matchMediaController!
    const harness = track(createHarness({ services: {} }))
    const root = document.documentElement
    harness.runtime.preferences.update({ material: 'liquid' })
    expect(root.getAttribute('data-ngp-material')).toBe('liquid')

    controller.set('(prefers-reduced-transparency: reduce)', true)
    expect(root.getAttribute('data-ngp-material')).toBe('solid')
    expect(harness.runtime.glass.store.getSnapshot().effectiveMaterial).toBe('solid')

    controller.set('(prefers-reduced-transparency: reduce)', false)
    expect(root.getAttribute('data-ngp-material')).toBe('liquid')

    controller.set('(forced-colors: active)', true)
    expect(root.getAttribute('data-ngp-material')).toBe('solid')
    controller.set('(forced-colors: active)', false)
    expect(root.getAttribute('data-ngp-material')).toBe('liquid')
  })

  it('禁止读写 body[data-ds-dark-theme] 与 html[data-ds-theme-source]', () => {
    const forbidden = new Set(['data-ds-dark-theme', 'data-ds-theme-source'])
    const theme = { getTheme: () => ({ active: { colorScheme: 'dark' as const } }) }
    const bodySpies = [
      vi.spyOn(document.body, 'setAttribute'),
      vi.spyOn(document.body, 'getAttribute'),
      vi.spyOn(document.body, 'removeAttribute'),
      vi.spyOn(document.body, 'hasAttribute'),
    ]
    const rootSpies = [
      vi.spyOn(document.documentElement, 'setAttribute'),
      vi.spyOn(document.documentElement, 'getAttribute'),
      vi.spyOn(document.documentElement, 'removeAttribute'),
      vi.spyOn(document.documentElement, 'hasAttribute'),
    ]
    const harness = track(createHarness({ services: { theme } }))
    harness.runtime.preferences.update({ material: 'liquid' })
    harness.runtime.preferences.update({ material: 'matte' })
    harness.runtime.preferences.update({ auroraEnabled: false })
    harness.ctx.emit('theme/change', { active: { colorScheme: 'light' } })
    harness.ctx.dispose()
    openHarnesses.splice(openHarnesses.indexOf(harness), 1)

    for (const spy of [...bodySpies, ...rootSpies]) {
      for (const call of spy.mock.calls) {
        expect(forbidden.has(String(call[0]))).toBe(false)
      }
    }
    const css = document.getElementById('dsh-ngp-style-glass')?.textContent ?? ''
    expect(css).not.toContain('data-ds-dark-theme')
    expect(css).not.toContain('data-ds-theme-source')
  })
})

describe('流动霓虹灯条（neon）', () => {
  it('档位颜色/流速（7.5 / 4.8 / 3.0 / 1.6 / 0.85）与 2.2x 待机周期；low/high/max 映射正确，off 不再映射到 minimal', () => {
    const expected: Array<[keyof typeof NEON_TIER_VISUALS, number]> = [
      ['minimal', 7.5],
      ['low', 4.8],
      ['medium', 3.0],
      ['high', 1.6],
      ['max', 0.85],
    ]
    expect(NEON_IDLE_OPACITY).toBe(0.42)
    for (const [tier, speed] of expected) {
      const visual = NEON_TIER_VISUALS[tier]
      expect(visual.speedSec).toBe(speed)
      expect(visual.idleSpeedSec).toBeCloseTo(speed * 2.2, 4)
      const vars = neonCssVariables(tier)
      expect(vars['--dsh-neon-color-1']).toBe(visual.colors[0])
      expect(vars['--dsh-neon-color-2']).toBe(visual.colors[1])
      expect(vars['--dsh-neon-color-3']).toBe(visual.colors[2])
      expect(vars['--dsh-neon-color-4']).toBe(visual.colors[3])
      expect(vars['--dsh-neon-speed']).toBe(`${speed}s`)
      expect(vars['--dsh-neon-idle-speed']).toBe(`${visual.idleSpeedSec}s`)
    }
    // 色板区分明显：冰蓝 / 薄荷青 / 电光蓝紫 / 紫洋红 / 炽金
    expect(NEON_TIER_VISUALS.minimal.colors[0]).toBe('#7dd3fc')
    expect(NEON_TIER_VISUALS.low.colors[0]).toBe('#34d399')
    expect(NEON_TIER_VISUALS.medium.colors[0]).toBe('#3b82f6')
    expect(NEON_TIER_VISUALS.high.colors[0]).toBe('#a855f7')
    expect(NEON_TIER_VISUALS.max.colors[0]).toBe('#f59e0b')
    expect(tierForEffort('low')).toBe('low')
    expect(tierForEffort('high')).toBe('high')
    expect(tierForEffort('max')).toBe('max')
    expect(tierForEffort('off')).toBe('off')
    expect(tierForEffort('none')).toBe('off')
    expect(tierForEffort('disabled')).toBe('off')
    expect(tierForEffort('关闭')).toBe('off')
    expect(tierForEffort('off')).not.toBe('minimal')
    expect(tierForEffort('minimal')).toBe('minimal')
    expect(tierForEffort('xhigh')).toBe('max')
    expect(tierForEffort('unknown-id', ['low', 'medium', 'high'])).toBe('medium')
    expect(tierForEffort('custom-lite', ['custom-lite', 'custom-ultra'])).toBe('minimal')

    // 焦散扫光速度随主环联动（约 0.55×）
    expect(neonCssVariables('high')['--dsh-neon-sweep-speed']).toBe('0.88s')
    expect(neonCssVariables('high')['--dsh-neon-idle-sweep-speed']).toBe('1.936s')
    expect(NEON_TIER_VISUALS.off.tier).toBe('off')
  })

  it('Prism 光学风样式：@property 流动环 + conic-gradient + 焦散扫光伪元素 + 棱镜高光点 + bloom + done/error 动画', () => {
    track(createHarness({ services: {} }))
    const css = document.getElementById('dsh-ngp-style-neon')?.textContent ?? ''
    expect(css).toContain('@property --dsh-neon-angle')
    expect(css).toContain('conic-gradient')
    expect(css).toContain('from var(--dsh-neon-angle)')
    expect(css).toContain('dsh-ngp-neon-done-flash')
    expect(css).toContain('900ms')
    expect(css).toContain('dsh-ngp-neon-error-pulse')
    expect(css).toContain('opacity: 0.42')
    expect(css).toContain('prefers-reduced-motion: reduce')
    // Prism 光学风特征：2px 折光环 + 四角棱镜高光点 + 焦散扫光伪元素 + 双层 bloom
    expect(css).toContain('.ngp-neon-frame::before')
    expect(css).toContain('radial-gradient(circle at 14px 14px')
    expect(css).toContain('mix-blend-mode: screen')
    expect(css).toContain('--dsh-neon-sweep-speed')
    expect(css).toContain('drop-shadow(0 0 calc(16px * var(--dsh-neon-glow, 0.8))')
    expect(css).toMatch(/\.ngp-neon-frame::before\s*\{[^}]*rgba\(255, 255, 255, 0\.92\)/)
    // 配色只使用档位变量 + 白色高光，不写死紫罗兰固定色
    expect(css).not.toContain('#8b5cf6')
    expect(css).not.toContain('#c084fc')
  })

  it('空闲/运行/完成/报错阶段与档位变量实时切换，霓虹开关可关闭', () => {
    vi.useFakeTimers()
    const listState = createObservable({
      ids: ['s1'],
      byId: { s1: { id: 's1', running: false, retainedBy: { mainView: 1 } } },
      phase: 'ready',
      projectionsBySession: {},
    })
    const statuses = createObservable(new Map())
    const remoteHandlers = new Map<string, Set<(...args: unknown[]) => void>>()
    const remote = {
      $on: (event: string, listener: (...args: unknown[]) => void) => {
        let set = remoteHandlers.get(event)
        if (!set) {
          set = new Set()
          remoteHandlers.set(event, set)
        }
        set.add(listener)
        return () => set?.delete(listener)
      },
    }
    const harness = track(
      createHarness({
        services: {
          sessions: { list: listState },
          'uiSession:sessionStatus': statuses,
          remote,
        },
      }),
    )
    const root = document.documentElement
    expect(harness.runtime.bridge.getSnapshot().activeSessionId).toBe('s1')
    expect(root.getAttribute('data-ngp-neon-enabled')).toBe('on')
    expect(root.getAttribute('data-ngp-neon-state')).toBe('idle')
    expect(root.getAttribute('data-ngp-neon-tier')).toBe('minimal')
    expect(root.style.getPropertyValue('--dsh-neon-opacity')).toBe('0.42')
    expect(root.style.getPropertyValue('--dsh-neon-speed')).toBe('7.5s')
    expect(root.style.getPropertyValue('--dsh-neon-sweep-speed')).toBe('4.125s')

    // 拖拽预览档位：立即变色变速（无需 RPC）
    harness.runtime.setEffortPreview('high')
    expect(root.getAttribute('data-ngp-neon-tier')).toBe('high')
    expect(root.style.getPropertyValue('--dsh-neon-color-1')).toBe('#a855f7')
    expect(root.style.getPropertyValue('--dsh-neon-speed')).toBe('1.6s')
    expect(root.style.getPropertyValue('--dsh-neon-idle-speed')).toBe('3.52s')
    expect(root.style.getPropertyValue('--dsh-neon-sweep-speed')).toBe('0.88s')
    expect(root.style.getPropertyValue('--dsh-neon-idle-sweep-speed')).toBe('1.936s')
    harness.runtime.setEffortPreview('max')
    expect(root.getAttribute('data-ngp-neon-tier')).toBe('max')
    expect(root.style.getPropertyValue('--dsh-neon-speed')).toBe('0.85s')
    expect(root.style.getPropertyValue('--dsh-neon-color-1')).toBe('#f59e0b')

    // 运行态：全速高亮
    listState.set({
      ids: ['s1'],
      byId: { s1: { id: 's1', running: true, retainedBy: { mainView: 1 } } },
      phase: 'ready',
      projectionsBySession: {},
    })
    expect(root.getAttribute('data-ngp-neon-state')).toBe('running')
    expect(root.style.getPropertyValue('--dsh-neon-opacity')).toBe('1')

    // 完成：闪绿 900ms 后回到空闲待机
    listState.set({
      ids: ['s1'],
      byId: { s1: { id: 's1', running: false, retainedBy: { mainView: 1 } } },
      phase: 'ready',
      projectionsBySession: {},
    })
    expect(root.getAttribute('data-ngp-neon-state')).toBe('done')
    expect(harness.runtime.preferences.get().treats).toBe(4)
    advance(899)
    expect(root.getAttribute('data-ngp-neon-state')).toBe('done')
    advance(2)
    expect(root.getAttribute('data-ngp-neon-state')).toBe('idle')
    expect(root.style.getPropertyValue('--dsh-neon-opacity')).toBe('0.42')
    advance(2600) // 等待主宠物 done 状态（2500ms）结束

    // 报错：闪红脉冲，持续 4s 后恢复
    remoteHandlers.get('api-session/error')?.forEach(listener => listener('s1'))
    expect(root.getAttribute('data-ngp-neon-state')).toBe('error')
    advance(3999)
    expect(root.getAttribute('data-ngp-neon-state')).toBe('error')
    advance(2)
    expect(root.getAttribute('data-ngp-neon-state')).toBe('idle')

    // 霓虹开关关闭
    harness.runtime.preferences.update({ neonEnabled: false })
    expect(root.getAttribute('data-ngp-neon-enabled')).toBe('off')
    expect(root.style.getPropertyValue('--dsh-neon-opacity')).toBe('0')
  })
})
