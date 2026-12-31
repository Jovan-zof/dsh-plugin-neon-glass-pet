import * as React from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  DRAG_THRESHOLD_PX,
  FEED_ANIMATION_MS,
  FEED_REFUSE_MS,
  HEART_PARTICLE_COUNT,
  LANDING_BOUNCE_MS,
  MINI_PET_HEIGHT,
  MINI_PET_WIDTH,
  PAT_ANIMATION_MS,
  PAT_COOLDOWN_MS,
  PET_HEIGHT,
  PET_WIDTH,
  RETURN_FALL_DURATION_MS,
  RETURN_REDUCED_DURATION_MS,
  RETURN_RISE_DURATION_MS,
  SQUAD_BADGE_HEIGHT_PX,
  STRUGGLE_FRAME_MS,
} from '../src/shared/constants'
import { resolvePetVisualState } from '../src/client/pet/buddy-interactions'
import {
  activeStarCount,
  buildEffortStars,
  defaultEffortForModel,
  detentIndex,
  effortDisplayName,
  effortProgress,
  filterDisplayEfforts,
  isOffLevel,
  pointerPctFromClientX,
  resolveInitialIndex,
} from '../src/client/controls/effort-model'
import {
  evaluateReturnPath,
  exceedsDragThreshold,
  layoutDockedSquad,
  resolveDockedPosition,
  resolveReturnPhase,
  returnDurationFor,
} from '../src/client/pet/pet-drag-physics'
import { sanitizePreferences, PreferencesStore } from '../src/client/runtime/preferences'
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
const DOCK_X = COMPOSER.right - 12 - PET_WIDTH // 752
const DOCK_Y = COMPOSER.top + 2 - PET_HEIGHT // 466
const SLOT_CENTER = { x: DOCK_X + PET_WIDTH / 2, y: DOCK_Y + PET_HEIGHT / 2 }

afterEach(() => {
  vi.useRealTimers()
})

describe('宠物物理与滑块纯函数', () => {
  it('固定停靠点：输入框上沿右端（right - 12 - 36，bottom = top + 2）；必要时收进视口安全边距', () => {
    expect(PET_WIDTH).toBe(36)
    expect(PET_HEIGHT).toBe(36)
    expect(MINI_PET_WIDTH).toBe(36)
    expect(MINI_PET_HEIGHT).toBe(36)

    const pos = resolveDockedPosition({ composerRect: COMPOSER, viewport: { width: 1000, height: 800 } })
    expect(pos.x).toBe(DOCK_X)
    expect(pos.y).toBe(DOCK_Y)
    expect(pos.bottom).toBe(COMPOSER.top + 2)
    expect(pos.mode).toBe('docked')
    expect(pos.usingFallback).toBe(false)

    // 输入框贴近视口右边缘：收进 4px 安全边距
    const narrow = resolveDockedPosition({
      composerRect: makeRect(0, 500, 600, 120),
      viewport: { width: 560, height: 800 },
    })
    expect(narrow.x).toBe(560 - PET_WIDTH - 4)

    // 无输入框：兜底位置可见
    const fallback = resolveDockedPosition({ composerRect: null, viewport: { width: 1000, height: 800 } })
    expect(fallback.usingFallback).toBe(true)
    expect(fallback.mode).toBe('docked')
    expect(fallback.x).toBe(1000 - PET_WIDTH - 24)
    expect(fallback.y).toBe(800 - 96 - PET_HEIGHT)
    expect(fallback.x).toBeGreaterThanOrEqual(0)
    expect(fallback.y).toBeGreaterThan(0)
  })

  it('位移阈值 5px 分流点击/拖动', () => {
    expect(DRAG_THRESHOLD_PX).toBe(5)
    expect(exceedsDragThreshold(4.99, 0)).toBe(false)
    expect(exceedsDragThreshold(3, 4)).toBe(true)
    expect(exceedsDragThreshold(0, -5)).toBe(true)
  })

  it('松手回归方向：上方 → fall（重力加速）；下方或同高 → rise（上升曲线）', () => {
    expect(resolveReturnPhase(SLOT_CENTER.y - 1, SLOT_CENTER.y)).toBe('fall')
    expect(resolveReturnPhase(SLOT_CENTER.y + 1, SLOT_CENTER.y)).toBe('rise')
    // Q5-A：同高按“在下边”处理 → 飞上去
    expect(resolveReturnPhase(SLOT_CENTER.y, SLOT_CENTER.y)).toBe('rise')
    // 不区分左右
    expect(resolveReturnPhase(100, SLOT_CENTER.y)).toBe('fall')
    expect(resolveReturnPhase(900, SLOT_CENTER.y)).toBe('rise')

    expect(returnDurationFor('fall', false)).toBe(RETURN_FALL_DURATION_MS)
    expect(returnDurationFor('rise', false)).toBe(RETURN_RISE_DURATION_MS)
    expect(RETURN_FALL_DURATION_MS).toBeGreaterThanOrEqual(500)
    expect(RETURN_FALL_DURATION_MS).toBeLessThanOrEqual(600)
    expect(RETURN_RISE_DURATION_MS).toBeGreaterThanOrEqual(550)
    expect(RETURN_RISE_DURATION_MS).toBeLessThanOrEqual(750)
    expect(returnDurationFor('fall', true)).toBe(RETURN_REDUCED_DURATION_MS)
    expect(returnDurationFor('rise', true)).toBe(RETURN_REDUCED_DURATION_MS)
    expect(RETURN_REDUCED_DURATION_MS).toBeGreaterThanOrEqual(120)
    expect(RETURN_REDUCED_DURATION_MS).toBeLessThanOrEqual(200)

    // fall：纵向重力加速（p=0.5 时 y 进度 0.25，比线性更靠近起点）
    const fall = { phase: 'fall' as const, fromX: 100, fromY: 100, toX: 752, toY: 466 }
    expect(evaluateReturnPath(fall, 0)).toEqual({ x: 100, y: 100 })
    expect(evaluateReturnPath(fall, 1)).toEqual({ x: 752, y: 466 })
    const fallMid = evaluateReturnPath(fall, 0.5)
    expect(fallMid.y).toBeCloseTo(100 + (466 - 100) * 0.25, 5)
    expect(fallMid.x).toBeCloseTo(100 + (752 - 100) * 0.5, 5)

    // rise：沿上升曲线飞行（中段有向上拱起的弧线，且终点精确落座）
    const rise = { phase: 'rise' as const, fromX: 100, fromY: 700, toX: 752, toY: 466 }
    expect(evaluateReturnPath(rise, 0)).toEqual({ x: 100, y: 700 })
    expect(evaluateReturnPath(rise, 1)).toEqual({ x: 752, y: 466 })
    const riseMid = evaluateReturnPath(rise, 0.5)
    expect(riseMid.y).toBeLessThan(700 + (466 - 700) * 0.5)
    expect(riseMid.x).toBeCloseTo(100 + (752 - 100) * 0.5, 5)
  })

  it('子宠物槽位始终从主宠向左依次排开，且槽位稳定', () => {
    const layout = layoutDockedSquad({ mainX: DOCK_X, mainY: DOCK_Y, count: 4, viewportWidth: 1000, viewportHeight: 800 })
    expect(layout.side).toBe('left')
    expect(layout.positions).toHaveLength(4)
    expect(layout.positions[0]!.x).toBe(DOCK_X - 4 - 36)
    for (let i = 1; i < 4; i += 1) {
      expect(layout.positions[i]!.x).toBeLessThan(layout.positions[i - 1]!.x)
      expect(layout.positions[i]!.y).toBe(layout.positions[0]!.y)
      expect(layout.positions[i]!.width).toBe(36)
      expect(layout.positions[i]!.height).toBe(36)
    }
    expect(layout.badge.visible).toBe(true)
    expect(layout.badge.width).toBe(58)
    expect(layout.badge.height).toBe(SQUAD_BADGE_HEIGHT_PX)
    expect(layout.badge.x).toBeLessThan(layout.positions[3]!.x)
    // 与“主宠在屏幕左侧”无关：不会向右翻转
    const leftSide = layoutDockedSquad({ mainX: 80, mainY: DOCK_Y, count: 2, viewportWidth: 1000, viewportHeight: 800 })
    expect(leftSide.side).toBe('left')
    expect(leftSide.positions[0]!.x).toBeLessThan(80)
  })

  it('off 档过滤、默认档位、档位展示名与吸附迟滞', () => {
    expect(isOffLevel('off')).toBe(true)
    expect(isOffLevel('none')).toBe(true)
    expect(isOffLevel('disabled')).toBe(true)
    expect(isOffLevel('0')).toBe(true)
    expect(isOffLevel('关闭')).toBe(true)
    expect(isOffLevel('low')).toBe(false)
    expect(isOffLevel('high')).toBe(false)

    const efforts = [
      { id: 'off', name: 'Off' },
      { id: 'low', name: 'Low' },
      { id: 'high', name: 'High' },
      { id: 'max', name: 'Max' },
    ]
    const display = filterDisplayEfforts(efforts)
    expect(display.map(item => item.id)).toEqual(['low', 'high', 'max'])
    // 当前生效为 off → 定位到默认档；默认也 off → 第一档
    expect(resolveInitialIndex(display, 'off', 'high')).toBe(1)
    expect(resolveInitialIndex(display, 'off', 'off')).toBe(0)
    expect(resolveInitialIndex(display, null, null)).toBe(0)
    expect(resolveInitialIndex(display, 'max', 'high')).toBe(2)

    expect(defaultEffortForModel({ id: 'm', reasoning: { defaultEffort: 'high', efforts } })).toBe('high')
    expect(defaultEffortForModel({ id: 'm', reasoning: { defaultEffort: 'off', efforts } })).toBe('low')
    expect(defaultEffortForModel({ id: 'm', reasoning: { efforts: [{ id: 'off', name: 'Off' }] } })).toBeNull()
    expect(defaultEffortForModel({ id: 'm' })).toBeNull()

    expect(effortDisplayName('low', '轻量')).toBe('Low')
    expect(effortDisplayName('high')).toBe('High')
    expect(effortDisplayName('max')).toBe('Max')
    expect(effortDisplayName('custom', '自定义')).toBe('自定义')

    expect(effortProgress(0, 3)).toBe(0)
    expect(effortProgress(1, 3)).toBe(0.5)
    expect(effortProgress(2, 3)).toBe(1)
    expect(effortProgress(0, 1)).toBe(0)

    // 迟滞吸附：从 1 出发，pct 未越过 2/3 不切档；越过才切到 2；向左同理越过 1/3
    expect(detentIndex(1, 0.6, 3)).toBe(1)
    expect(detentIndex(1, 0.7, 3)).toBe(2)
    expect(detentIndex(1, 0.4, 3)).toBe(1)
    expect(detentIndex(1, 0.3, 3)).toBe(0)
    expect(detentIndex(0, 0.9, 3)).toBe(2)
    expect(detentIndex(2, 0.0, 3)).toBe(0)
    expect(detentIndex(0, 0.5, 1)).toBe(0)

    // 指针坐标 → 行程比例（扣掉两端 14px 拖钮半径）
    expect(pointerPctFromClientX(14, { left: 0, width: 106 })).toBe(0)
    expect(pointerPctFromClientX(53, { left: 0, width: 106 })).toBeCloseTo(0.5, 5)
    expect(pointerPctFromClientX(92, { left: 0, width: 106 })).toBe(1)
    expect(pointerPctFromClientX(53, { left: 0, width: 0 })).toBe(0)

    // 星野：22 颗，可见数量随能量递增
    expect(buildEffortStars()).toHaveLength(22)
    expect(activeStarCount(0)).toBe(8)
    expect(activeStarCount(0.5)).toBeGreaterThan(activeStarCount(0))
    expect(activeStarCount(1)).toBe(22)
  })

  it('偏好清洗：旧 localStorage 多余字段（muteBubbles/nickname/floating petPlacement）被忽略', () => {
    const prefs = sanitizePreferences({
      material: 'liquid',
      petSpecies: 'cat',
      neonEnabled: false,
      shiny: true,
      affinity: 7,
      treats: 999,
      // 旧版本遗留字段
      muteBubbles: true,
      nickname: '阿蓝',
      petPlacement: { mode: 'floating', viewportXRatio: 0.5, viewportYRatio: 0.5 },
    } as never)
    expect(prefs).toEqual({
      material: 'liquid',
      petSpecies: 'cat',
      neonEnabled: false,
      auroraEnabled: true,
      petEnabled: true,
      shiny: true,
      affinity: 7,
      treats: 20,
    })
    expect('muteBubbles' in prefs).toBe(false)
    expect('nickname' in prefs).toBe(false)
    expect('petPlacement' in prefs).toBe(false)

    window.localStorage.setItem('dsh-ngp:preferences:v1-extra', JSON.stringify({
      material: 'matte',
      muteBubbles: true,
      nickname: '阿蓝',
      petPlacement: { mode: 'floating', viewportXRatio: 0.9, viewportYRatio: 0.1 },
    }))
    const store = new PreferencesStore(undefined, 'dsh-ngp:preferences:v1-extra')
    expect(store.get().material).toBe('matte')
    expect(store.get().treats).toBe(3)
    expect('petPlacement' in store.get()).toBe(false)
  })

  it('视觉状态优先级：dragging > patting > error > done > tool > streaming > thinking > idle', () => {
    expect(
      resolvePetVisualState({ dragging: true, patting: true, error: true, done: true, tool: true, streaming: true, thinking: true }),
    ).toBe('dragging')
    expect(resolvePetVisualState({ patting: true, error: true, done: true })).toBe('patting')
    expect(resolvePetVisualState({ error: true, done: true })).toBe('error')
    expect(resolvePetVisualState({ done: true, tool: true })).toBe('done')
    expect(resolvePetVisualState({ tool: true, streaming: true })).toBe('tool')
    expect(resolvePetVisualState({ streaming: true, thinking: true })).toBe('streaming')
    expect(resolvePetVisualState({ thinking: true })).toBe('thinking')
    expect(resolvePetVisualState({})).toBe('idle')
    expect(resolvePetVisualState({ dragging: true, simulated: 'done' })).toBe('dragging')
    expect(resolvePetVisualState({ simulated: 'done' })).toBe('done')
  })
})

interface OverlayOptions {
  rect?: ComposerRect | null
  running?: boolean
  childIds?: string[]
  teamEnabled?: boolean
  reducedMotion?: boolean
}

function setupOverlay(options: OverlayOptions = {}) {
  vi.useFakeTimers()
  setViewport(1000, 800)
  if (options.reducedMotion) {
    globalThis.__matchMediaController!.set('(prefers-reduced-motion: reduce)', true)
  }
  const card = options.rect === null ? null : createComposerCard(options.rect ?? COMPOSER, 's1')
  const childIds = options.childIds ?? []
  const catalog = childIds.map((id, index) => ({
    id,
    createdAt: 1000 + index,
    mode: 'continuable',
    name: `agent-${id}`,
    label: `Agent ${id}`,
  }))
  const byId: Record<string, Record<string, unknown>> = {
    s1: { id: 's1', running: options.running ?? false, origin: 'root', retainedBy: { mainView: 1 } },
  }
  for (const id of childIds) byId[id] = { id, running: true, origin: 'subagent', parentId: 's1' }
  const makeList = (running: boolean, teamEnabled: boolean): SessionListState => ({
    ids: ['s1', ...childIds],
    byId: {
      ...byId,
      s1: { ...(byId.s1 as Record<string, unknown>), running },
    } as unknown as SessionListState['byId'],
    phase: 'ready',
    projectionsBySession: {
      s1: {
        state: 'ready',
        values: {
          agentTeam: {
            enabled: teamEnabled,
            tasks: childIds.map((id, index) => ({
              id: `t-${id}`,
              subject: `任务 ${index + 1}`,
              status: 'in_progress',
              ownerId: id,
            })),
          },
          subagentCatalog: catalog,
        },
      },
    },
  })
  const listState = createObservable<SessionListState>(makeList(options.running ?? false, options.teamEnabled ?? false))
  const statuses = createObservable<SessionStatusSnapshot>(new Map())
  const openResource = vi.fn()
  let sidebarOpenResource = openResource
  const harness = createHarness({
    services: {
      sessions: { list: listState },
      'uiSession:sessionStatus': statuses,
      sidebarRight: { openResource: (...args: unknown[]) => sidebarOpenResource(...args) },
    },
  })
  const Overlay = harness.component('shell.overlay', 'neon-glass-pet.overlay')
  const utils = render(<Overlay {...standardProps()} />)
  const pet = () => screen.getByTestId('ngp-main-pet')
  const setRunning = (running: boolean): void => {
    act(() => {
      listState.set(makeList(running, listState.getSnapshot().projectionsBySession?.s1?.values?.agentTeam?.enabled === true))
    })
  }
  const setTeamEnabled = (teamEnabled: boolean): void => {
    act(() => {
      listState.set(makeList(listState.getSnapshot().byId?.s1?.running === true, teamEnabled))
    })
  }
  const updatePrefs = (patch: Record<string, unknown>): void => {
    act(() => {
      harness.runtime.preferences.update(patch)
    })
  }
  return {
    ...harness,
    card,
    listState,
    statuses,
    utils,
    pet,
    setRunning,
    setTeamEnabled,
    updatePrefs,
    openResource,
    setSidebarOpenResource: (fn: typeof openResource) => { sidebarOpenResource = fn },
  }
}

describe('宠物舞台（固定停靠 / 拖拽回归 / 抚摸投喂 / 三状态气泡 / 同款子宠）', () => {
  it('挂载即停靠在输入框上沿右端（36×36）；无输入框时兜底可见不消失；Hero↔活跃页自动跟随', async () => {
    const h = setupOverlay()
    const pet = h.pet()
    expect(pet.dataset.mode).toBe('docked')
    expect(pet.dataset.ngpState).toBe('idle')
    expect(pet.style.left).toBe(`${DOCK_X}px`)
    expect(pet.style.top).toBe(`${DOCK_Y}px`)
    expect(pet.style.transform).toBe('')
    expect(pet.getAttribute('title')).toContain('点击抚摸')
    expect(pet.getAttribute('title')).toContain('右键投喂')
    expect(pet.getAttribute('title')).toContain('拖动')
    expect(pet.getAttribute('aria-label')).toContain('点击抚摸 · 右键投喂 · 拖动')
    expect(window.getComputedStyle(pet).width).toBe('36px')
    expect(window.getComputedStyle(pet).height).toBe('36px')
    expect(screen.getByTestId('ngp-neon-frame').style.width).toBe('608px')
    h.utils.unmount()
    h.card!.remove()
    h.ctx.dispose()

    // 没有输入框卡片：宠物仍然可见（兜底位置），不消失
    vi.useRealTimers()
    const h2 = setupOverlay({ rect: null })
    const pet2 = h2.pet()
    expect(pet2.dataset.fallback).toBe('true')
    expect(pet2.style.left).toBe('940px')
    h2.utils.unmount()
    h2.ctx.dispose()

    // Hero↔活跃页输入框被替换后自动跟随新矩形
    vi.useRealTimers()
    const h3 = setupOverlay()
    h3.card!.remove()
    const nextCard = createComposerCard(makeRect(100, 480, 800, 140), 's1')
    await flush()
    await flush()
    // 100 + 800 - 12 - 36 = 852; top = 480 + 2 - 36 = 446
    expect(h3.pet().style.left).toBe('852px')
    expect(h3.pet().style.top).toBe('446px')
    nextCard.remove()
    h3.utils.unmount()
    h3.ctx.dispose()
  })

  it('输入框消失超过 150ms 后隐藏霓虹框并回退兜底位置；重新出现后恢复停靠', async () => {
    const h = setupOverlay()
    expect(screen.getByTestId('ngp-neon-frame')).toBeTruthy()
    expect(h.pet().dataset.fallback).toBe('false')

    h.card!.remove()
    await flush()
    await flush()
    advance(100)
    expect(screen.getByTestId('ngp-neon-frame')).toBeTruthy()
    expect(h.pet().dataset.fallback).toBe('false')

    advance(60)
    expect(screen.queryByTestId('ngp-neon-frame')).toBeNull()
    expect(h.pet().dataset.fallback).toBe('true')
    expect(h.pet().style.left).toBe('940px')

    const nextCard = createComposerCard(makeRect(120, 470, 700, 130), 's1')
    await flush()
    await flush()
    expect(screen.getByTestId('ngp-neon-frame')).toBeTruthy()
    expect(h.pet().dataset.fallback).toBe('false')
    // 820 - 12 - 36 = 772
    expect(h.pet().style.left).toBe('772px')
    nextCard.remove()
    h.utils.unmount()
    h.ctx.dispose()
  })

  it('子宠完全同款 36×36（同物种/同 Shiny）、无角色色环道具与气泡；有子宠即戴皇冠，无子宠不戴', () => {
    const h = setupOverlay({ childIds: ['child-1', 'child-2'], teamEnabled: false })
    const pet = h.pet()
    // 团队协作未开启，但有活跃子宠物 → 主宠戴皇冠
    expect(pet.dataset.teamCrown).toBe('true')
    expect(pet.querySelector('rect[fill="#facc15"]')).not.toBeNull()

    const minis = screen.getAllByTestId('ngp-mini-pet')
    expect(minis).toHaveLength(2)
    for (const mini of minis) {
      expect(mini.style.width).toBe('36px')
      expect(mini.style.height).toBe('36px')
      expect(mini.style.getPropertyValue('--ngp-role-color')).toBe('')
      expect(mini.querySelector('.ngp-mini-prop')).toBeNull()
      // 与主宠同款：同物种蓝鲸调色板
      expect(mini.querySelector('rect[fill="#4d6bfe"]')).not.toBeNull()
      expect(window.getComputedStyle(mini).width).toBe('36px')
    }
    expect(screen.queryAllByTestId('ngp-mini-bubble')).toHaveLength(0)
    expect(document.querySelectorAll('.ngp-mini-bubble, .ngp-mini-prop, .ngp-buddy-card')).toHaveLength(0)

    // 子宠槽位在主宠左侧、依次排开且稳定
    const petLeft = parseInt(pet.style.left, 10)
    const xs = minis.map(el => parseInt(el.style.left, 10))
    expect(xs[0]).toBe(petLeft - 4 - 36)
    expect(xs[1]).toBe(xs[0]! - 4 - 36)
    expect(parseInt(minis[0]!.style.top, 10)).toBe(parseInt(pet.style.top, 10))

    // Shiny 同步到主宠与子宠（同款）
    h.updatePrefs({ shiny: true })
    expect(h.pet().dataset.shiny).toBe('true')
    expect(h.pet().querySelector('rect[fill="#fde047"]')).not.toBeNull()
    for (const mini of screen.getAllByTestId('ngp-mini-pet')) {
      expect(mini.querySelector('rect[fill="#fde047"]')).not.toBeNull()
      expect(mini.querySelector('rect[fill="#4d6bfe"]')).toBeNull()
    }

    // 团队协作开启与否不改变子宠外观
    h.setTeamEnabled(true)
    expect(h.pet().dataset.teamCrown).toBe('true')
    expect(screen.getAllByTestId('ngp-mini-pet')).toHaveLength(2)
    h.utils.unmount()
    h.ctx.dispose()

    // 无子宠物：不戴皇冠
    vi.useRealTimers()
    const plain = setupOverlay()
    expect(plain.pet().dataset.teamCrown).toBe('false')
    expect(plain.pet().querySelector('rect[fill="#facc15"]')).toBeNull()
    plain.utils.unmount()
    plain.ctx.dispose()
  })

  it('6 个子代理渲染 4 只子宠 + "+N 小队" 徽章（从主宠向左）；名单浮层 Portal 并支持跳转与移出', () => {
    const ids = ['child-1', 'child-2', 'child-3', 'child-4', 'child-5', 'child-6']
    const h = setupOverlay({ childIds: ids })
    const minis = screen.getAllByTestId('ngp-mini-pet')
    expect(minis).toHaveLength(4)
    const badge = screen.getByTestId('ngp-overflow-badge')
    expect(badge.textContent).toBe('+2 小队')
    expect(window.getComputedStyle(badge).height).toBe('20px')
    const lastMiniX = parseInt(minis[3]!.style.left, 10)
    expect(parseInt(badge.style.left, 10)).toBeLessThan(lastMiniX)

    fireEvent.click(badge)
    const list = screen.getByTestId('ngp-overflow-list')
    expect(list.parentElement).toBe(document.body)
    expect(screen.getAllByTestId('ngp-overflow-item')).toHaveLength(6)
    fireEvent.click(screen.getByText(/@agent-child-5/))
    expect(h.openResource).toHaveBeenCalledTimes(1)
    expect(h.openResource).toHaveBeenCalledWith(
      'dsh-resource://subagentchat/session/child-5?parent=s1&mode=continuable',
      { kind: 'subagentchat', preferNewPane: true },
    )
    expect(screen.queryByTestId('ngp-overflow-list')).toBeNull()

    // 点击本地子宠物直接跳转；external 不跳转
    const first = screen.getAllByTestId('ngp-mini-pet')[0]!
    fireEvent.click(first)
    expect(h.openResource).toHaveBeenCalledTimes(2)
    h.utils.unmount()
    h.ctx.dispose()
  })

  it('点击抚摸（<5px）：爱心粒子、好感 +1、3s 冷却；不显示文字气泡', () => {
    const h = setupOverlay()
    const pet = h.pet()
    pointerDown(pet, 770, 484)
    pointerMove(pet, 772, 486) // 2.83px < 5，不进入拖动
    expect(pet.dataset.dragging).toBe('false')
    pointerUp(pet, 772, 486)

    expect(pet.dataset.ngpState).toBe('patting')
    expect(h.runtime.preferences.get().affinity).toBe(1)
    const particles = screen.getAllByTestId('ngp-particle')
    expect(particles).toHaveLength(HEART_PARTICLE_COUNT)
    expect(particles.every(el => el.dataset.kind === 'heart')).toBe(true)
    // 抚摸不再显示任何文字气泡
    expect(screen.queryByTestId('ngp-bubble')).toBeNull()
    expect(storedPreferences()?.affinity).toBe(1)

    // 冷却期内再次点击：有动画与粒子，但不重复加分
    advance(500)
    pointerDown(pet, 770, 484)
    pointerUp(pet, 770, 484)
    expect(h.runtime.preferences.get().affinity).toBe(1)
    expect(screen.getAllByTestId('ngp-particle')).toHaveLength(HEART_PARTICLE_COUNT)

    // 距首次计分满 3s 后再点 → 好感 +1
    advance(PAT_COOLDOWN_MS - 500 - 1)
    pointerDown(pet, 770, 484)
    pointerUp(pet, 770, 484)
    expect(h.runtime.preferences.get().affinity).toBe(1)
    advance(2)
    pointerDown(pet, 770, 484)
    pointerUp(pet, 770, 484)
    expect(h.runtime.preferences.get().affinity).toBe(2)

    // 键盘 Enter 也可抚摸
    fireEvent.keyDown(pet, { key: 'Enter' })
    expect(screen.getAllByTestId('ngp-particle').length).toBeGreaterThan(0)

    // 1.8s 抚摸动画结束后回到 idle
    advance(PAT_ANIMATION_MS)
    expect(pet.dataset.ngpState).toBe('idle')
    expect(screen.queryByTestId('ngp-bubble')).toBeNull()
    h.utils.unmount()
    h.ctx.dispose()
  })

  it('右键投喂：小鱼干 -1、好感 +5、2.2s 进食动画与小鱼干粒子；库存为 0 只抖动不消耗；无 Buddy Card', () => {
    const h = setupOverlay()
    const pet = h.pet()

    // 悬停不再出现 Buddy 属性卡
    fireEvent.pointerEnter(pet)
    fireEvent.mouseEnter(pet)
    expect(screen.queryByTestId('ngp-buddy-card')).toBeNull()
    expect(screen.queryByTestId('ngp-feed-button')).toBeNull()
    expect(screen.queryByTestId('ngp-mute-button')).toBeNull()

    fireEvent.contextMenu(pet)
    expect(screen.queryByTestId('ngp-buddy-card')).toBeNull()
    expect(h.runtime.preferences.get().treats).toBe(2)
    expect(h.runtime.preferences.get().affinity).toBe(5)
    expect(pet.dataset.ngpState).toBe('patting')
    const fish = screen.getAllByTestId('ngp-particle')
    expect(fish).toHaveLength(2)
    expect(fish.every(el => el.dataset.kind === 'fish')).toBe(true)
    expect(screen.queryByTestId('ngp-bubble')).toBeNull()
    advance(FEED_ANIMATION_MS - 1)
    expect(pet.dataset.ngpState).toBe('patting')
    advance(2)
    expect(pet.dataset.ngpState).toBe('idle')

    // 再投喂两次 → 库存 0
    fireEvent.contextMenu(pet)
    advance(FEED_ANIMATION_MS + 10)
    fireEvent.contextMenu(pet)
    expect(h.runtime.preferences.get().treats).toBe(0)
    expect(h.runtime.preferences.get().affinity).toBe(15)
    advance(FEED_ANIMATION_MS + 10)
    expect(pet.dataset.ngpState).toBe('idle')

    // 库存为 0：不出动画、不消耗、不显示气泡；仅抖动表情提示
    fireEvent.contextMenu(pet)
    expect(h.runtime.preferences.get().treats).toBe(0)
    expect(h.runtime.preferences.get().affinity).toBe(15)
    expect(pet.dataset.ngpState).toBe('idle')
    expect(pet.dataset.refuse).toBe('true')
    expect(pet.querySelector('rect[fill="#ef4444"]')).not.toBeNull()
    expect(screen.queryByTestId('ngp-particle')).toBeNull()
    expect(screen.queryByTestId('ngp-bubble')).toBeNull()
    advance(FEED_REFUSE_MS + 10)
    expect(pet.dataset.refuse).toBe('false')
    expect(pet.dataset.ngpState).toBe('idle')
    h.utils.unmount()
    h.ctx.dispose()
  })

  it('仅主宠保留三种状态气泡（思考中… / 执行命令中… / 收工！）；streaming / error / patting 无气泡', () => {
    const h = setupOverlay({ running: true })
    const pet = h.pet()
    expect(pet.dataset.ngpState).toBe('thinking')
    expect(screen.getByTestId('ngp-bubble').textContent).toBe('思考中…')
    expect(screen.getByTestId('ngp-bubble').dataset.ngpState).toBe('thinking')

    act(() => {
      h.runtime.bridge.setSessionSignal('s1', { chatSignal: 'tool:bash' })
    })
    expect(pet.dataset.ngpState).toBe('tool')
    expect(screen.getByTestId('ngp-bubble').textContent).toBe('执行命令中…')

    act(() => {
      h.runtime.bridge.setSessionSignal('s1', { chatSignal: 'streaming' })
    })
    expect(pet.dataset.ngpState).toBe('streaming')
    expect(screen.queryByTestId('ngp-bubble')).toBeNull()

    act(() => {
      h.runtime.bridge.setSessionSignal('s1', { chatSignal: '' })
    })
    expect(pet.dataset.ngpState).toBe('thinking')
    expect(screen.getByTestId('ngp-bubble').textContent).toBe('思考中…')

    // 运行结束 → done「收工！」+ 奖励小鱼干
    h.setRunning(false)
    expect(pet.dataset.ngpState).toBe('done')
    expect(screen.getByTestId('ngp-bubble').textContent).toBe('收工！')
    expect(screen.getByTestId('ngp-bubble').dataset.ngpState).toBe('done')
    expect(h.runtime.preferences.get().treats).toBe(4)

    // 报错：error 状态无文字气泡
    act(() => h.runtime.triggerError())
    expect(pet.dataset.ngpState).toBe('error')
    expect(screen.queryByTestId('ngp-bubble')).toBeNull()
    h.utils.unmount()
    h.ctx.dispose()
  })

  it('轮次完成奖励小鱼干 +1（上限 20）并进入 2.5s done 状态', () => {
    const h = setupOverlay()
    h.updatePrefs({ treats: 5 })
    h.setRunning(true)
    h.setRunning(false)
    expect(h.runtime.preferences.get().treats).toBe(6)
    expect(h.pet().dataset.ngpState).toBe('done')
    advance(2499)
    expect(h.pet().dataset.ngpState).toBe('done')
    advance(2)
    expect(h.pet().dataset.ngpState).toBe('idle')

    h.updatePrefs({ treats: 20 })
    h.setRunning(true)
    h.setRunning(false)
    expect(h.runtime.preferences.get().treats).toBe(20)
    h.utils.unmount()
    h.ctx.dispose()
  })

  it('拖拽：无距离限制/无虚影/无变形/挣扎帧，拖动中优先级最高；松手在停靠位上方 → 加速落下回位', () => {
    const h = setupOverlay()
    const pet = h.pet()
    const initialHtml = pet.querySelector('.ngp-pet-sprite')!.innerHTML

    pointerDown(pet, 770, 484)
    pointerMove(pet, 500, 150) // dx = -270, dy = -334 → (482, 132)
    expect(pet.dataset.dragging).toBe('true')
    expect(pet.dataset.ngpState).toBe('dragging')
    expect(pet.style.left).toBe('482px')
    expect(pet.style.top).toBe('132px')
    // 无锚点虚影/吸附带/牵引线；无倾斜变形
    expect(screen.queryByTestId('ngp-snap-zone')).toBeNull()
    expect(document.querySelectorAll('.ngp-snap-zone, .ngp-drag-ghost, .ngp-drag-line')).toHaveLength(0)
    expect(pet.style.transform).toBe('')

    // 挣扎帧：140ms 后像素帧变化
    advance(STRUGGLE_FRAME_MS)
    const nextHtml = pet.querySelector('.ngp-pet-sprite')!.innerHTML
    expect(nextHtml).not.toBe(initialHtml)

    // 无最大距离限制：可拖到屏幕外任意位置，不夹紧视口
    pointerMove(pet, -2000, -2000)
    expect(pet.style.left).toBe(`${DOCK_X - 2770}px`)
    expect(pet.style.top).toBe(`${DOCK_Y - 2484}px`)

    // 拖到停靠位上方：松手 → fall
    pointerMove(pet, 800, 300) // dx = 30, dy = -184 → (782, 282)
    expect(pet.style.left).toBe('782px')
    expect(pet.style.top).toBe('282px')
    pointerUp(pet, 800, 300)
    expect(pet.dataset.dragging).toBe('false')
    expect(pet.dataset.returning).toBe('fall')
    expect(pet.style.left).toBe('782px')
    // 下落中（尚未到达）
    advance(160)
    expect(pet.dataset.returning).toBe('fall')
    expect(parseFloat(pet.style.top)).toBeGreaterThan(282)
    expect(parseFloat(pet.style.top)).toBeLessThan(DOCK_Y)
    // 落到槽位 + 落地微弹
    advance(RETURN_FALL_DURATION_MS + 40)
    expect(pet.dataset.returning).toBe('false')
    expect(pet.style.left).toBe(`${DOCK_X}px`)
    expect(pet.style.top).toBe(`${DOCK_Y}px`)
    expect(pet.dataset.landing).toBe('true')
    advance(LANDING_BOUNCE_MS + 20)
    expect(pet.dataset.landing).toBe('false')

    // 不写入 floating/位置偏好
    expect('petPlacement' in h.runtime.preferences.get()).toBe(false)
    expect(storedPreferences() ?? {}).not.toHaveProperty('petPlacement')
    h.utils.unmount()
    h.ctx.dispose()
  })

  it('松手在停靠位下方或同高 → 沿上升曲线飞回槽位；回归期间忽略新的按下', () => {
    const h = setupOverlay()
    const pet = h.pet()

    // 下方 → rise
    pointerDown(pet, 770, 484)
    pointerMove(pet, 800, 700) // dx = 30, dy = 216 → (782, 682)
    expect(pet.style.top).toBe('682px')
    pointerUp(pet, 800, 700)
    expect(pet.dataset.returning).toBe('rise')
    // 回归期间新的按下被忽略（不进入拖动，也不触发抚摸）
    pointerDown(pet, 300, 300)
    pointerMove(pet, 100, 100)
    pointerUp(pet, 100, 100)
    expect(pet.dataset.dragging).toBe('false')
    expect(h.runtime.preferences.get().affinity).toBe(0)
    expect(pet.dataset.returning).toBe('rise')
    advance(RETURN_RISE_DURATION_MS + 40)
    expect(pet.dataset.returning).toBe('false')
    expect(pet.style.left).toBe(`${DOCK_X}px`)
    expect(pet.style.top).toBe(`${DOCK_Y}px`)
    advance(LANDING_BOUNCE_MS + 20)

    // 同高（水平拖动，不区分左右）→ rise
    pointerDown(pet, 770, 484)
    pointerMove(pet, 400, 484) // dx = -370, dy = 0 → (382, 466)
    expect(pet.style.left).toBe('382px')
    expect(pet.style.top).toBe(`${DOCK_Y}px`)
    pointerUp(pet, 400, 484)
    expect(pet.dataset.returning).toBe('rise')
    advance(RETURN_RISE_DURATION_MS + 40)
    expect(pet.style.left).toBe(`${DOCK_X}px`)
    expect(pet.style.top).toBe(`${DOCK_Y}px`)
    h.utils.unmount()
    h.ctx.dispose()
  })

  it('prefers-reduced-motion：挣扎帧静态，松手后缩短为约 160ms 归位', () => {
    const h = setupOverlay({ reducedMotion: true })
    const pet = h.pet()
    pointerDown(pet, 770, 484)
    pointerMove(pet, 800, 300)
    const htmlAtDrag = pet.querySelector('.ngp-pet-sprite')!.innerHTML
    advance(STRUGGLE_FRAME_MS * 3)
    expect(pet.querySelector('.ngp-pet-sprite')!.innerHTML).toBe(htmlAtDrag)

    pointerUp(pet, 800, 300)
    expect(pet.dataset.returning).toBe('fall')
    advance(RETURN_REDUCED_DURATION_MS + 40)
    expect(pet.dataset.returning).toBe('false')
    expect(pet.style.left).toBe(`${DOCK_X}px`)
    expect(pet.style.top).toBe(`${DOCK_Y}px`)
    h.utils.unmount()
    h.ctx.dispose()
  })

  it('子宠物同样可拖（无限制跟随、挣扎帧），松手回到自己的槽位且不误触跳转', () => {
    const h = setupOverlay({ childIds: ['child-1', 'child-2'] })
    const minis = screen.getAllByTestId('ngp-mini-pet')
    const first = minis[0]!
    const second = minis[1]!
    const slot1X = parseInt(first.style.left, 10)
    const slot2X = parseInt(second.style.left, 10)
    expect(slot1X).toBe(DOCK_X - 4 - 36)
    expect(slot2X).toBe(slot1X - 4 - 36)

    // 拖动第二只子宠到下方 → rise 回自己槽位
    pointerDown(second, slot2X + 18, DOCK_Y + 18)
    pointerMove(second, 400, 700) // dx = 400-(slot2X+18) = -290, dy = 216 → (382, 682)
    expect(second.dataset.dragging).toBe('true')
    expect(second.dataset.ngpState).toBe('dragging')
    expect(second.style.left).toBe('382px')
    expect(second.style.top).toBe('682px')
    pointerUp(second, 400, 700)
    expect(second.dataset.returning).toBe('rise')
    advance(RETURN_RISE_DURATION_MS + 40)
    expect(second.dataset.returning).toBe('false')
    expect(second.style.left).toBe(`${slot2X}px`)
    expect(second.style.top).toBe(`${DOCK_Y}px`)
    // 拖动后紧随的 click 被抑制一次
    fireEvent.click(second)
    expect(h.openResource).toHaveBeenCalledTimes(0)
    fireEvent.click(second)
    expect(h.openResource).toHaveBeenCalledTimes(1)

    // 拖动第一只子宠到上方 → fall 回自己槽位
    pointerDown(first, slot1X + 18, DOCK_Y + 18)
    pointerMove(first, 700, 200)
    expect(first.dataset.dragging).toBe('true')
    pointerUp(first, 700, 200)
    expect(first.dataset.returning).toBe('fall')
    advance(RETURN_FALL_DURATION_MS + 40)
    expect(first.dataset.returning).toBe('false')
    expect(first.style.left).toBe(`${slot1X}px`)
    expect(first.style.top).toBe(`${DOCK_Y}px`)
    h.utils.unmount()
    h.ctx.dispose()
  })

  it('隐藏宠物时只保留霓虹框，不残留拖拽或返回状态', () => {
    const h = setupOverlay()
    pointerDown(h.pet(), 770, 484)
    pointerMove(h.pet(), 800, 300)
    pointerUp(h.pet(), 800, 300)
    expect(h.pet().dataset.returning).toBe('fall')
    h.updatePrefs({ petEnabled: false })
    expect(screen.getByTestId('ngp-stage').dataset.petHidden).toBe('true')
    expect(screen.queryByTestId('ngp-main-pet')).toBeNull()
    expect(screen.getByTestId('ngp-neon-frame')).toBeTruthy()
    h.updatePrefs({ petEnabled: true })
    expect(screen.getByTestId('ngp-main-pet').dataset.returning).toBe('false')
    expect(screen.getByTestId('ngp-main-pet').style.left).toBe(`${DOCK_X}px`)
    h.utils.unmount()
    h.ctx.dispose()
  })
})
