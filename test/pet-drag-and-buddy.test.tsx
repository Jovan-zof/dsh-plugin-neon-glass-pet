import * as React from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  DIALOGUE_POOLS,
  PET_HEIGHT,
  PET_WIDTH,
} from '../src/shared/constants'
import {
  computeBuddyStats,
  getAffinityTitle,
  getDisplayNickname,
  classifyToolName,
  pickErrorDialogue,
  resolvePetVisualState,
} from '../src/client/pet/buddy-interactions'
import {
  computeDragTilt,
  exceedsDragThreshold,
  layoutSquad,
  resolveDropPlacement,
  resolvePetPosition,
} from '../src/client/pet/pet-drag-physics'
import { sanitizePlacement, sanitizePreferences } from '../src/client/runtime/preferences'
import type { ComposerRect, SessionListState, SessionStatusSnapshot } from '../src/shared/types'
import {
  advance,
  createComposerCard,
  createHarness,
  createObservable,
  flush,
  makeRect,
  pointerDown,
  pointerMove,
  pointerUp,
  setViewport,
  standardProps,
  storedPreferences,
} from './helpers'

const COMPOSER = makeRect(200, 500, 600, 120)

afterEach(() => {
  vi.useRealTimers()
})

describe('拖拽磁吸物理（纯函数）', () => {
  it('docked 坐标由输入框矩形实时派生：x = left + width * railRatio，bottom = top + 2', () => {
    const pos = resolvePetPosition({
      placement: { mode: 'docked', railRatio: 0.08 },
      composerRect: COMPOSER,
      viewport: { width: 1000, height: 800 },
    })
    expect(pos.x).toBe(200 + 600 * 0.08)
    expect(pos.bottom).toBe(COMPOSER.top + 2)
    expect(pos.y).toBe(COMPOSER.top + 2 - PET_HEIGHT)
    expect(pos.width).toBe(PET_WIDTH)
    expect(pos.height).toBe(PET_HEIGHT)
    expect(pos.mode).toBe('docked')
  })

  it('docked 的 railRatio 夹紧在 [0.04, 0.90]；无输入框时退回可见兜底位置', () => {
    const left = resolvePetPosition({
      placement: { mode: 'docked', railRatio: 0.001 },
      composerRect: COMPOSER,
      viewport: { width: 1000, height: 800 },
    })
    expect(left.x).toBeCloseTo(200 + 600 * 0.04, 5)
    const right = resolvePetPosition({
      placement: { mode: 'docked', railRatio: 5 },
      composerRect: COMPOSER,
      viewport: { width: 1000, height: 800 },
    })
    expect(right.x).toBeCloseTo(200 + 600 * 0.9, 5)
    const fallback = resolvePetPosition({
      placement: { mode: 'docked', railRatio: 0.08 },
      composerRect: null,
      viewport: { width: 1000, height: 800 },
    })
    expect(fallback.usingFallback).toBe(true)
    expect(fallback.x).toBeGreaterThanOrEqual(12)
    expect(fallback.y).toBeGreaterThan(0)
  })

  it('floating 按视口比例还原并夹紧到 12px 安全边距', () => {
    const normal = resolvePetPosition({
      placement: { mode: 'floating', viewportXRatio: 0.5, viewportYRatio: 0.5 },
      composerRect: COMPOSER,
      viewport: { width: 1000, height: 800 },
    })
    expect(normal.x).toBe(500)
    expect(normal.y).toBe(400)
    const offRightBottom = resolvePetPosition({
      placement: { mode: 'floating', viewportXRatio: 2, viewportYRatio: 2 },
      composerRect: null,
      viewport: { width: 1000, height: 800 },
    })
    expect(offRightBottom.x).toBe(1000 - PET_WIDTH - 12)
    expect(offRightBottom.y).toBe(800 - PET_HEIGHT - 12)
    const offLeftTop = resolvePetPosition({
      placement: { mode: 'floating', viewportXRatio: -1, viewportYRatio: -1 },
      composerRect: null,
      viewport: { width: 1000, height: 800 },
    })
    expect(offLeftTop.x).toBe(12)
    expect(offLeftTop.y).toBe(12)
  })

  it('位移阈值 5px 分流点击/拖拽，速度摆角 clamp(-vx*0.35, -18, 18)', () => {
    expect(exceedsDragThreshold(4.99, 0)).toBe(false)
    expect(exceedsDragThreshold(3, 4)).toBe(true) // hypot === 5
    expect(exceedsDragThreshold(0, -5)).toBe(true)
    expect(computeDragTilt(0)).toBe(0)
    expect(computeDragTilt(100)).toBe(-18)
    expect(computeDragTilt(-100)).toBe(18)
    expect(computeDragTilt(10)).toBeCloseTo(-3.5, 5)
    expect(computeDragTilt(20)).toBeCloseTo(-7, 5)
  })

  it('松手判定：<=28px 且水平中心在左右 16px 内磁吸 docked，否则 floating', () => {
    // 底边距输入框上沿 28px（恰好边界），中心在输入框内
    const docked = resolveDropPlacement({
      petX: 500,
      petY: COMPOSER.top - 28 - PET_HEIGHT,
      composerRect: COMPOSER,
      viewport: { width: 1000, height: 800 },
    })
    expect(docked.docked).toBe(true)
    expect(docked.placement.mode).toBe('docked')
    if (docked.placement.mode === 'docked') {
      expect(docked.placement.railRatio).toBeCloseTo((500 + PET_WIDTH / 2 - COMPOSER.left) / COMPOSER.width, 6)
    }

    // 超出 28px → floating
    const tooFar = resolveDropPlacement({
      petX: 500,
      petY: COMPOSER.top - 28.01 - PET_HEIGHT,
      composerRect: COMPOSER,
      viewport: { width: 1000, height: 800 },
    })
    expect(tooFar.docked).toBe(false)
    expect(tooFar.placement.mode).toBe('floating')

    // 水平中心恰好超出右边界 16px → floating；16px 内 → docked
    const centerAtRightEdge = COMPOSER.right + 16
    const inMargin = resolveDropPlacement({
      petX: centerAtRightEdge - PET_WIDTH / 2,
      petY: COMPOSER.top - PET_HEIGHT,
      composerRect: COMPOSER,
      viewport: { width: 1000, height: 800 },
    })
    expect(inMargin.docked).toBe(true)
    const outMargin = resolveDropPlacement({
      petX: COMPOSER.right + 16.5 - PET_WIDTH / 2,
      petY: COMPOSER.top - PET_HEIGHT,
      composerRect: COMPOSER,
      viewport: { width: 1000, height: 800 },
    })
    expect(outMargin.docked).toBe(false)

    // 贴左边界外 16px：railRatio 被夹紧到 0.04
    const farLeft = resolveDropPlacement({
      petX: COMPOSER.left - 16 - PET_WIDTH / 2,
      petY: COMPOSER.top - PET_HEIGHT,
      composerRect: COMPOSER,
      viewport: { width: 1000, height: 800 },
    })
    expect(farLeft.docked).toBe(true)
    if (farLeft.placement.mode === 'docked') {
      expect(farLeft.placement.railRatio).toBeGreaterThanOrEqual(0.04)
      expect(farLeft.placement.railRatio).toBeCloseTo(0.04, 5)
    }
  })

  it('子宠物编队：主宠物位于视口右侧（>60%）时向左展开', () => {
    const right = layoutSquad({ mainX: 100, mainY: 430, count: 2, viewportWidth: 1000, viewportHeight: 800 })
    expect(right.side).toBe('right')
    expect(right.positions[0]!.x).toBeGreaterThan(100 + PET_WIDTH)
    expect(right.positions[1]!.x).toBeGreaterThan(right.positions[0]!.x)
    const left = layoutSquad({ mainX: 800, mainY: 430, count: 2, viewportWidth: 1000, viewportHeight: 800 })
    expect(left.side).toBe('left')
    expect(left.positions[0]!.x).toBeLessThan(800)
    expect(left.positions[1]!.x).toBeLessThan(left.positions[0]!.x)
    expect(left.badge.x).toBeLessThan(left.positions[1]!.x)
  })

  it('偏好清洗：定位比例/小鱼干/材质越界回落到合法值', () => {
    expect(sanitizePlacement({ mode: 'docked', railRatio: 9 }).mode).toBe('docked')
    expect(sanitizePlacement({ mode: 'docked', railRatio: 9 })).toEqual({ mode: 'docked', railRatio: 0.9 })
    expect(sanitizePlacement({ mode: 'docked', railRatio: -1 })).toEqual({ mode: 'docked', railRatio: 0.04 })
    expect(sanitizePlacement({ mode: 'floating', viewportXRatio: 5, viewportYRatio: -2 })).toEqual({
      mode: 'floating',
      viewportXRatio: 1,
      viewportYRatio: 0,
    })
    const prefs = sanitizePreferences({ material: 'chrome' as never, treats: 999, affinity: -5 })
    expect(prefs.material).toBe('matte')
    expect(prefs.treats).toBe(20)
    expect(prefs.affinity).toBe(0)
  })
})

describe('Buddy 互动纯逻辑', () => {
  it('5 维属性卡确定性哈希落在 40~99，随昵称/物种变化；好感 5 级头衔', () => {
    const a = computeBuddyStats('whale', '')
    const b = computeBuddyStats('whale', '')
    expect(a).toEqual(b)
    for (const value of Object.values(a)) {
      expect(value).toBeGreaterThanOrEqual(40)
      expect(value).toBeLessThanOrEqual(99)
      expect(Number.isInteger(value)).toBe(true)
    }
    const changed = computeBuddyStats('whale', '阿蓝')
    expect(changed).not.toEqual(a)
    expect(computeBuddyStats('cat', '')).not.toEqual(a)
    expect(getDisplayNickname('whale', '')).toBe('小鲸')
    expect(getDisplayNickname('cat', '  ')).toBe('橘座')
    expect(getAffinityTitle(0)).toBe('初识幼鲸')
    expect(getAffinityTitle(14)).toBe('初识幼鲸')
    expect(getAffinityTitle(15)).toBe('编码旅伴')
    expect(getAffinityTitle(50)).toBe('深海拍档')
    expect(getAffinityTitle(120)).toBe('灵魂战友')
    expect(getAffinityTitle(300)).toBe('赛博羁绊')
  })

  it('高 Snark 触发更毒舌的报错台词；工具族识别 shell/read/edit', () => {
    const lowSnark = { debugging: 50, patience: 50, chaos: 50, wisdom: 50, snark: 50 }
    const highSnark = { debugging: 50, patience: 50, chaos: 50, wisdom: 50, snark: 90 }
    expect(DIALOGUE_POOLS.errorSnarkLow).toContain(pickErrorDialogue(lowSnark, () => 0))
    expect(DIALOGUE_POOLS.errorSnarkHigh).toContain(pickErrorDialogue(highSnark, () => 0))
    expect(classifyToolName('bash')).toBe('shell')
    expect(classifyToolName('pwsh')).toBe('shell')
    expect(classifyToolName('read_file')).toBe('read')
    expect(classifyToolName('grep_search')).toBe('read')
    expect(classifyToolName('str_replace_editor')).toBe('edit')
    expect(classifyToolName('edit_file')).toBe('edit')
    expect(classifyToolName('web_fetch')).toBe('other')
  })

  it('8 状态优先级：dragging > patting > error > done > tool > streaming > thinking > idle', () => {
    expect(
      resolvePetVisualState({ dragging: true, patting: true, error: true, done: true, tool: true, streaming: true, thinking: true }),
    ).toBe('dragging')
    expect(resolvePetVisualState({ patting: true, error: true, done: true, tool: true, streaming: true, thinking: true })).toBe('patting')
    expect(resolvePetVisualState({ error: true, done: true, tool: true, streaming: true, thinking: true })).toBe('error')
    expect(resolvePetVisualState({ done: true, tool: true, streaming: true, thinking: true })).toBe('done')
    expect(resolvePetVisualState({ tool: true, streaming: true, thinking: true })).toBe('tool')
    expect(resolvePetVisualState({ streaming: true, thinking: true })).toBe('streaming')
    expect(resolvePetVisualState({ thinking: true })).toBe('thinking')
    expect(resolvePetVisualState({})).toBe('idle')
    // 演示态模拟不覆盖 dragging / patting
    expect(resolvePetVisualState({ dragging: true, simulated: 'done' })).toBe('dragging')
    expect(resolvePetVisualState({ simulated: 'done' })).toBe('done')
  })
})

interface OverlaySetupOptions {
  rect?: ComposerRect | null
  running?: boolean
}

function setupOverlay(options: OverlaySetupOptions = {}) {
  vi.useFakeTimers()
  setViewport(1000, 800)
  const card = options.rect === null ? null : createComposerCard(options.rect ?? COMPOSER, 's1')
  const listState = createObservable<SessionListState>({
    ids: ['s1'],
    byId: { s1: { id: 's1', running: options.running ?? false, retainedBy: { mainView: 1 } } },
    phase: 'ready',
    projectionsBySession: {},
  })
  const statuses = createObservable<SessionStatusSnapshot>(new Map())
  let sidebarOpenResource = vi.fn()
  const harness = createHarness({
    services: {
      sessions: { list: listState },
      'uiSession:sessionStatus': statuses,
      sidebarRight: { openResource: sidebarOpenResource },
    },
  })
  const Overlay = harness.component('shell.overlay', 'neon-glass-pet.overlay')
  const utils = render(<Overlay {...standardProps()} />)
  const pet = () => screen.getByTestId('ngp-main-pet')
  const setRunning = (running: boolean): void => {
    act(() => {
      listState.set({
        ids: ['s1'],
        byId: { s1: { id: 's1', running, retainedBy: { mainView: 1 } } },
        phase: 'ready',
        projectionsBySession: {},
      })
    })
  }
  const updatePrefs = (patch: Record<string, unknown>): void => {
    act(() => {
      harness.runtime.preferences.update(patch)
    })
  }
  return { ...harness, card, listState, statuses, utils, pet, setRunning, updatePrefs, sidebarOpenResource }
}

describe('宠物舞台组件（拖拽 / 磁吸 / 抚摸 / 投喂 / Buddy Card / 静音）', () => {
  it('挂载即按输入框矩形吸附显示，未找到输入框时兜底可见不消失', () => {
    const h = setupOverlay()
    const pet = h.pet()
    expect(pet.dataset.mode).toBe('docked')
    expect(pet.dataset.ngpState).toBe('idle')
    expect(pet.style.left).toBe('248px')
    expect(pet.style.top).toBe('430px')
    expect(screen.getByTestId('ngp-neon-frame').style.width).toBe('608px')
    h.utils.unmount()
    h.card!.remove()
    h.ctx.dispose()

    // 没有输入框卡片：宠物仍然可见（兜底位置），不消失
    vi.useFakeTimers()
    setViewport(1000, 800)
    const h2 = createHarness({ services: {} })
    const Overlay2 = h2.component('shell.overlay', 'neon-glass-pet.overlay')
    const utils2 = render(<Overlay2 {...standardProps()} />)
    const pet2 = screen.getByTestId('ngp-main-pet')
    expect(pet2.dataset.fallback).toBe('true')
    expect(pet2.style.left).toBe('24px')
    utils2.unmount()
    h2.ctx.dispose()
  })

  it('Hero↔活跃页输入框被替换后自动跟随新矩形', async () => {
    const h = setupOverlay()
    expect(h.pet().style.left).toBe('248px')
    h.card!.remove()
    const nextCard = createComposerCard(makeRect(100, 480, 800, 140), 's1')
    await flush()
    // 100 + 800 * 0.08 = 164
    expect(h.pet().style.left).toBe('164px')
    expect(h.pet().style.top).toBe(`${480 + 2 - PET_HEIGHT}px`)
    nextCard.remove()
    h.ctx.dispose()
  })

  it('输入框消失超过 150ms 后隐藏霓虹框并回退兜底位置；重新出现后恢复吸附', async () => {
    const h = setupOverlay()
    expect(screen.getByTestId('ngp-neon-frame')).toBeTruthy()
    expect(h.pet().dataset.fallback).toBe('false')

    h.card!.remove()
    await flush()
    await flush()
    // 宽限期内保留旧矩形（Hero↔活跃切换不闪烁）
    advance(100)
    expect(screen.getByTestId('ngp-neon-frame')).toBeTruthy()
    expect(h.pet().dataset.fallback).toBe('false')

    // 超过 150ms 仍无输入框（如设置页）→ 锚点置空，霓虹框隐藏，宠物回退兜底位置
    advance(60)
    expect(screen.queryByTestId('ngp-neon-frame')).toBeNull()
    expect(h.pet().dataset.fallback).toBe('true')
    expect(h.pet().style.left).toBe('24px')

    // 输入框重新出现 → 自动恢复吸附与霓虹框
    const nextCard = createComposerCard(makeRect(120, 470, 700, 130), 's1')
    await flush()
    await flush()
    expect(screen.getByTestId('ngp-neon-frame')).toBeTruthy()
    expect(h.pet().dataset.fallback).toBe('false')
    expect(h.pet().style.left).toBe(`${120 + 700 * 0.08}px`)
    nextCard.remove()
    h.ctx.dispose()
  })

  it('右键固定的 Buddy Card 可通过 Esc / 卡片外 pointerdown / × 关闭，卡片内交互不关闭', () => {
    const h = setupOverlay()
    const pet = h.pet()

    fireEvent.contextMenu(pet)
    expect(screen.getByTestId('ngp-buddy-card')).toBeTruthy()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByTestId('ngp-buddy-card')).toBeNull()

    fireEvent.contextMenu(pet)
    expect(screen.getByTestId('ngp-buddy-card')).toBeTruthy()
    fireEvent.pointerDown(document.body)
    expect(screen.queryByTestId('ngp-buddy-card')).toBeNull()

    fireEvent.contextMenu(pet)
    expect(screen.getByTestId('ngp-buddy-card')).toBeTruthy()
    fireEvent.click(screen.getByTestId('ngp-buddy-close'))
    expect(screen.queryByTestId('ngp-buddy-card')).toBeNull()

    // 卡片内部（属性卡区域）交互不会触发外部点击关闭
    fireEvent.contextMenu(pet)
    const card = screen.getByTestId('ngp-buddy-card')
    fireEvent.pointerDown(screen.getByTestId('ngp-buddy-stats'))
    fireEvent.click(screen.getByTestId('ngp-stats-toggle'))
    expect(screen.queryByTestId('ngp-buddy-card')).toBeTruthy()
    expect(card.isConnected).toBe(true)
    h.ctx.dispose()
  })

  it('悬停 / 右键弹出 Buddy Card（document.body Portal）：昵称、物种、Shiny、好感、小鱼干与 5 维属性', () => {
    const h = setupOverlay()
    const pet = h.pet()
    fireEvent.pointerEnter(pet)
    const card = screen.getByTestId('ngp-buddy-card')
    // Portal 到 document.body，不在 stage 内部
    expect(card.closest('[data-testid="ngp-stage"]')).toBeNull()
    expect(card.parentElement).toBe(document.body)
    expect(card.textContent).toContain('Debugging')
    expect(card.textContent).toContain('Patience')
    expect(card.textContent).toContain('Chaos')
    expect(card.textContent).toContain('Wisdom')
    expect(card.textContent).toContain('Snark')
    expect(card.textContent).toContain('小鲸鱼')
    expect(card.textContent).toContain('好感 0')
    expect(card.textContent).toContain('小鱼干 3')

    const stats = computeBuddyStats('whale', '')
    for (const key of ['debugging', 'patience', 'chaos', 'wisdom', 'snark'] as const) {
      const value = Number(screen.getByTestId(`ngp-stat-${key}`).textContent)
      expect(value).toBe(stats[key])
      expect(value).toBeGreaterThanOrEqual(40)
      expect(value).toBeLessThanOrEqual(99)
    }
    // 折叠/展开属性卡
    fireEvent.click(screen.getByTestId('ngp-stats-toggle'))
    expect(screen.queryByTestId('ngp-buddy-stats')).toBeNull()
    fireEvent.click(screen.getByTestId('ngp-stats-toggle'))
    expect(screen.getByTestId('ngp-buddy-stats')).toBeTruthy()
    h.ctx.dispose()
  })

  it('点击抚摸（<5px）：爱心粒子 1.8s、好感 +1、3s 计分冷却、随机台词气泡', () => {
    const h = setupOverlay()
    const pet = h.pet()
    pointerDown(pet, 300, 460)
    pointerMove(pet, 302, 462) // 位移 2.83px < 5，不进入拖拽
    expect(pet.dataset.dragging).toBe('false')
    pointerUp(pet, 302, 462)

    expect(pet.dataset.ngpState).toBe('patting')
    expect(h.runtime.preferences.get().affinity).toBe(1)
    expect(screen.getAllByTestId('ngp-particle').every(el => el.dataset.kind === 'heart')).toBe(true)
    expect(screen.getAllByTestId('ngp-particle').length).toBe(3)
    const bubble = screen.getByTestId('ngp-bubble')
    expect((DIALOGUE_POOLS.pat as readonly string[])).toContain(bubble.textContent ?? '')
    expect(storedPreferences()?.affinity).toBe(1)

    // 冷却期内再次点击：有动画与气泡，但不重复加分
    advance(500)
    pointerDown(pet, 300, 460)
    pointerUp(pet, 300, 460)
    expect(h.runtime.preferences.get().affinity).toBe(1)
    expect(screen.getAllByTestId('ngp-particle').length).toBe(3)

    // 距首次计分满 3s 后再点 → 好感 +1
    advance(2499) // 累计 2999ms
    pointerDown(pet, 300, 460)
    pointerUp(pet, 300, 460)
    expect(h.runtime.preferences.get().affinity).toBe(1)
    advance(2) // 累计 3001ms
    pointerDown(pet, 300, 460)
    pointerUp(pet, 300, 460)
    expect(h.runtime.preferences.get().affinity).toBe(2)
    // 1.8s 抚摸动画结束后回到 idle
    advance(1800)
    expect(pet.dataset.ngpState).toBe('idle')
    h.ctx.dispose()
  })

  it('拖拽 >=5px 进入扑腾态（速度摆角 ±18° 内），松手在 28px 磁吸带内落座 docked 并更新 railRatio', () => {
    const h = setupOverlay()
    const pet = h.pet()
    pointerDown(pet, 300, 460)
    pointerMove(pet, 320, 460) // 位移 20px
    expect(pet.dataset.dragging).toBe('true')
    expect(pet.dataset.ngpState).toBe('dragging')
    expect(screen.getByTestId('ngp-snap-zone')).toBeTruthy()
    const transform = pet.style.transform
    const angleMatch = /rotate\((-?\d+(?:\.\d+)?)deg\)/.exec(transform)
    expect(angleMatch).not.toBeNull()
    const angle = Number(angleMatch![1])
    expect(angle).toBeGreaterThanOrEqual(-18)
    expect(angle).toBeLessThanOrEqual(18)
    expect(angle).toBeLessThan(0) // 向右拖 → 负角度

    // 拖到输入框上沿附近：petX = 248 + (552-300) = 500，petY = 430 + (450-460) = 420，bottom = 492（距 500 为 8px）
    pointerMove(pet, 552, 450)
    pointerUp(pet, 552, 450)
    const placement = h.runtime.preferences.get().petPlacement
    expect(placement.mode).toBe('docked')
    if (placement.mode === 'docked') {
      // 中心 536 → (536 - 200) / 600 = 0.56
      expect(placement.railRatio).toBeCloseTo(0.56, 3)
    }
    expect(h.runtime.preferences.get().petEnabled).toBe(true)
    expect(h.pet().dataset.mode).toBe('docked')
    // 新位置派生：200 + 600 * 0.56 = 536
    expect(h.pet().style.left).toBe('536px')
    expect(h.pet().style.top).toBe('430px')
    expect(screen.queryByTestId('ngp-snap-zone')).toBeNull()
    expect(h.pet().dataset.landing).toBe('true')
    advance(200)
    expect(h.pet().dataset.landing).toBe('false')
    h.ctx.dispose()
  })

  it('拖到远处松手为 floating 并保存视口比例；越界坐标渲染时夹紧在 12px 安全边距内', () => {
    const h = setupOverlay()
    const pet = h.pet()
    pointerDown(pet, 300, 460)
    pointerMove(pet, 100, 110) // petX = 248 - 200 = 48, petY = 430 - 350 = 80
    pointerUp(pet, 100, 110)
    const placement = h.runtime.preferences.get().petPlacement
    expect(placement.mode).toBe('floating')
    if (placement.mode === 'floating') {
      expect(placement.viewportXRatio).toBeCloseTo(48 / 1000, 5)
      expect(placement.viewportYRatio).toBeCloseTo(80 / 800, 5)
    }
    expect(h.pet().dataset.mode).toBe('floating')
    expect(h.pet().style.left).toBe('48px')
    expect(h.pet().style.top).toBe('80px')

    // 极端比例（经偏好清洗/渲染夹紧）→ 12px 边距
    h.updatePrefs({ petPlacement: { mode: 'floating', viewportXRatio: 5, viewportYRatio: -2 } })
    expect(h.pet().style.left).toBe(`${1000 - PET_WIDTH - 12}px`)
    expect(h.pet().style.top).toBe('12px')
    h.ctx.dispose()
  })

  it('一键归位（卡片按钮 / Alt+双击）恢复 docked railRatio=0.08', () => {
    const h = setupOverlay()
    h.updatePrefs({ petPlacement: { mode: 'floating', viewportXRatio: 0.5, viewportYRatio: 0.5 } })
    expect(h.pet().style.left).toBe('500px')
    // 卡片按钮归位
    fireEvent.contextMenu(h.pet())
    fireEvent.click(screen.getByTestId('ngp-reset-button'))
    expect(h.runtime.preferences.get().petPlacement).toEqual({ mode: 'docked', railRatio: 0.08 })
    expect(h.pet().style.left).toBe('248px')
    expect(h.pet().style.top).toBe('430px')
    expect(screen.queryByTestId('ngp-buddy-card')).toBeNull()

    // Alt + 双击归位
    h.updatePrefs({ petPlacement: { mode: 'floating', viewportXRatio: 0.3, viewportYRatio: 0.3 } })
    fireEvent.doubleClick(h.pet(), { altKey: true })
    expect(h.runtime.preferences.get().petPlacement).toEqual({ mode: 'docked', railRatio: 0.08 })
    expect(h.pet().style.left).toBe('248px')
    h.ctx.dispose()
  })

  it('投喂：小鱼干 -1、好感 +5、2.2s 进食动画；库存为 0 时提示固定台词', () => {
    const h = setupOverlay()
    fireEvent.contextMenu(h.pet())
    const feed = screen.getByTestId('ngp-feed-button')
    expect(feed.textContent).toContain('3')

    fireEvent.click(feed)
    expect(h.runtime.preferences.get().treats).toBe(2)
    expect(h.runtime.preferences.get().affinity).toBe(5)
    expect(h.pet().dataset.ngpState).toBe('patting')
    const fish = screen.getAllByTestId('ngp-particle')
    expect(fish.length).toBe(2)
    expect(fish.every(el => el.dataset.kind === 'fish')).toBe(true)
    expect((DIALOGUE_POOLS.feed as readonly string[])).toContain(screen.getByTestId('ngp-bubble').textContent ?? '')
    advance(2199)
    expect(h.pet().dataset.ngpState).toBe('patting')
    advance(2)
    expect(h.pet().dataset.ngpState).toBe('idle')

    fireEvent.click(screen.getByTestId('ngp-feed-button'))
    fireEvent.click(screen.getByTestId('ngp-feed-button'))
    expect(h.runtime.preferences.get().treats).toBe(0)
    expect(h.runtime.preferences.get().affinity).toBe(15)

    // 库存为 0：提示吃光台词，不再扣减
    fireEvent.click(screen.getByTestId('ngp-feed-button'))
    expect(h.runtime.preferences.get().treats).toBe(0)
    expect(h.runtime.preferences.get().affinity).toBe(15)
    expect(screen.getByTestId('ngp-bubble').textContent).toBe(DIALOGUE_POOLS.feedEmpty)
    h.ctx.dispose()
  })

  it('轮次完成奖励小鱼干 +1（上限 20），并进入 2.5s done 状态', () => {
    const h = setupOverlay()
    h.updatePrefs({ treats: 5 })
    h.setRunning(true)
    expect(h.runtime.bridge.getSnapshot().running).toBe(true)
    h.setRunning(false)
    expect(h.runtime.preferences.get().treats).toBe(6)
    expect(h.pet().dataset.ngpState).toBe('done')
    expect(screen.getByTestId('ngp-bubble').dataset.ngpState).toBe('done')
    advance(2499)
    expect(h.pet().dataset.ngpState).toBe('done')
    advance(2)
    expect(h.pet().dataset.ngpState).toBe('idle')

    // 上限 20
    h.updatePrefs({ treats: 20 })
    h.setRunning(true)
    h.setRunning(false)
    expect(h.runtime.preferences.get().treats).toBe(20)
    h.ctx.dispose()
  })

  it('气泡静音开关隐藏状态气泡（抚摸动画与好感仍生效），关闭静音后恢复', () => {
    const h = setupOverlay()
    fireEvent.contextMenu(h.pet())
    fireEvent.click(screen.getByTestId('ngp-mute-button'))
    expect(h.runtime.preferences.get().muteBubbles).toBe(true)
    pointerDown(h.pet(), 300, 460)
    pointerUp(h.pet(), 300, 460)
    expect(h.runtime.preferences.get().affinity).toBe(1)
    expect(h.pet().dataset.ngpState).toBe('patting')
    expect(screen.getAllByTestId('ngp-particle').length).toBe(3)
    expect(screen.queryByTestId('ngp-bubble')).toBeNull()

    // 静音期间运行态/思考态也不显示气泡
    h.setRunning(true)
    expect(screen.queryByTestId('ngp-bubble')).toBeNull()
    advance(3200)
    expect(screen.queryByTestId('ngp-bubble')).toBeNull()

    // 点击宠物属于卡片外 pointerdown：卡片已自动关闭，重新右键打开后关闭静音
    expect(screen.queryByTestId('ngp-buddy-card')).toBeNull()
    fireEvent.contextMenu(h.pet())
    fireEvent.click(screen.getByTestId('ngp-mute-button'))
    expect(h.runtime.preferences.get().muteBubbles).toBe(false)
    pointerDown(h.pet(), 300, 460)
    pointerUp(h.pet(), 300, 460)
    expect(screen.getByTestId('ngp-bubble').textContent).not.toBe('')
    h.ctx.dispose()
  })

  it('可编辑昵称、换宠、Shiny 异色、隐藏/召唤均持久化并即时生效', () => {
    const h = setupOverlay()
    fireEvent.contextMenu(h.pet())
    const input = screen.getByTestId('ngp-nickname-input') as HTMLInputElement
    expect(input.placeholder).toBe('小鲸')
    fireEvent.change(input, { target: { value: '阿蓝' } })
    expect(h.runtime.preferences.get().nickname).toBe('阿蓝')
    expect(storedPreferences()?.nickname).toBe('阿蓝')
    const afterRename = computeBuddyStats('whale', '阿蓝')
    expect(Number(screen.getByTestId('ngp-stat-snark').textContent)).toBe(afterRename.snark)

    // Shiny 异色：调色板切到金色
    fireEvent.click(screen.getByTestId('ngp-card-shiny'))
    expect(h.runtime.preferences.get().shiny).toBe(true)
    expect(h.pet().dataset.shiny).toBe('true')
    expect(h.pet().querySelector('rect[fill="#fde047"]')).not.toBeNull()
    expect(h.pet().querySelector('rect[fill="#4d6bfe"]')).toBeNull()

    // 换宠：鲸鱼 → 小猫
    fireEvent.click(screen.getByTestId('ngp-species-cycle'))
    expect(h.runtime.preferences.get().petSpecies).toBe('cat')
    expect(h.pet().dataset.ngpSpecies).toBe('cat')
    expect((screen.getByTestId('ngp-nickname-input') as HTMLInputElement).placeholder).toBe('橘座')

    // 隐藏 / 召唤
    fireEvent.click(screen.getByTestId('ngp-hide-button'))
    expect(h.runtime.preferences.get().petEnabled).toBe(false)
    expect(screen.queryByTestId('ngp-main-pet')).toBeNull()
    expect(screen.getByTestId('ngp-stage').dataset.petHidden).toBe('true')
    expect(screen.queryByTestId('ngp-buddy-card')).toBeNull()
    h.updatePrefs({ petEnabled: true })
    expect(screen.getByTestId('ngp-main-pet')).toBeTruthy()
    h.ctx.dispose()
  })

  it('思考/工具/流式状态映射：tool 气泡识别 shell 工具，streaming 收起长气泡', () => {
    vi.useFakeTimers()
    setViewport(1000, 800)
    createComposerCard(COMPOSER, 's1')
    const listState = createObservable<SessionListState>({
      ids: ['s1'],
      byId: { s1: { id: 's1', running: true, retainedBy: { mainView: 1 } } },
      phase: 'ready',
      projectionsBySession: {},
    })
    const harness = createHarness({ services: { sessions: { list: listState } } })
    const Overlay = harness.component('shell.overlay', 'neon-glass-pet.overlay')
    render(<Overlay {...standardProps()} />)
    const pet = screen.getByTestId('ngp-main-pet')
    // 没有 Chat 信号 → thinking
    expect(pet.dataset.ngpState).toBe('thinking')
    expect(screen.getByTestId('ngp-bubble').textContent).toContain('深度推演中')

    act(() => {
      harness.runtime.bridge.setSessionSignal('s1', { running: true, chatSignal: 'tool:bash' })
    })
    expect(pet.dataset.ngpState).toBe('tool')
    expect(screen.getByTestId('ngp-bubble').textContent).toBe('执行命令中...')

    act(() => {
      harness.runtime.bridge.setSessionSignal('s1', { running: true, chatSignal: 'streaming' })
    })
    expect(pet.dataset.ngpState).toBe('streaming')
    expect(screen.queryByTestId('ngp-bubble')).toBeNull()

    act(() => {
      harness.runtime.bridge.setSessionSignal('s1', { running: true, chatSignal: '' })
    })
    expect(pet.dataset.ngpState).toBe('thinking')
    harness.ctx.dispose()
  })
})
