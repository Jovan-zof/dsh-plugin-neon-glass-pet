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
  it('5 档推理等级对应精确的颜色、流速（7.5 / 4.8 / 3.0 / 1.6 / 0.85）与 2.2x 待机周期', () => {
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
    expect(tierForEffort('high')).toBe('high')
    expect(tierForEffort('off')).toBe('minimal')
    expect(tierForEffort('xhigh')).toBe('max')
    expect(tierForEffort('unknown-id', ['low', 'medium', 'high'])).toBe('medium')
    expect(tierForEffort('custom-lite', ['custom-lite', 'custom-ultra'])).toBe('minimal')
  })

  it('样式包含 @property --dsh-neon-angle、conic-gradient 环绕灯条与 done/error 动画', () => {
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

    // 拖拽预览档位：立即变色变速（无需 RPC）
    harness.runtime.setEffortPreview('high')
    expect(root.getAttribute('data-ngp-neon-tier')).toBe('high')
    expect(root.style.getPropertyValue('--dsh-neon-color-1')).toBe('#a855f7')
    expect(root.style.getPropertyValue('--dsh-neon-speed')).toBe('1.6s')
    expect(root.style.getPropertyValue('--dsh-neon-idle-speed')).toBe('3.52s')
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
