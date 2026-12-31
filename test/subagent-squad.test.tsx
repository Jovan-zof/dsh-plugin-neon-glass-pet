import * as React from 'react'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CELEBRATION_DURATION_MS, EXIT_FADE_DURATION_MS, MAX_VISIBLE_MINIPETS } from '../src/shared/constants'
import {
  buildSubagentChatUri,
  SubagentSquadManager,
  variantForId,
} from '../src/client/pet/subagent-squad'
import type {
  SessionListState,
  SubagentPetInput,
} from '../src/shared/types'
import {
  advance,
  createComposerCard,
  createHarness,
  createObservable,
  makeRect,
  setViewport,
  standardProps,
} from './helpers'

const COMPOSER = makeRect(200, 500, 600, 120)

afterEach(() => {
  vi.useRealTimers()
})

function makeInput(id: string, overrides: Partial<SubagentPetInput> = {}): SubagentPetInput {
  return {
    id,
    parentId: 's1',
    name: `agent-${id}`,
    label: `Agent ${id}`,
    role: 'worker',
    mode: 'continuable',
    status: 'running',
    taskSubject: null,
    speciesVariant: variantForId(id),
    ...overrides,
  }
}

describe('Subagent 编队状态机（SubagentSquadManager）', () => {
  it('任意子代理出现即生成子宠物；Team 模式下保留任务标题', () => {
    vi.useFakeTimers()
    const manager = new SubagentSquadManager()
    const snap1 = manager.sync([makeInput('a'), makeInput('b')], { teamEnabled: false })
    expect(snap1.entries).toHaveLength(2)
    expect(snap1.visible).toHaveLength(2)
    expect(snap1.overflowCount).toBe(0)
    expect(snap1.teamEnabled).toBe(false)
    expect(snap1.entries[0]!.phase).toBe('active')
    expect(snap1.entries[0]!.roleBadge).toBeTruthy()
    expect(snap1.entries[0]!.roleColor).toMatch(/^#/)

    const snap2 = manager.sync(
      [
        makeInput('a', { taskSubject: '搭建骨架' }),
        makeInput('b', { status: 'error' }),
      ],
      { teamEnabled: true },
    )
    expect(snap2.teamEnabled).toBe(true)
    expect(snap2.entries.find(e => e.id === 'a')!.taskSubject).toBe('搭建骨架')
    expect(snap2.entries.find(e => e.id === 'b')!.phase).toBe('attention')
    manager.dispose()
  })

  it('done 后庆祝 3000ms：2900ms 仍在庆祝态，3000ms 自动移除；重复 sync 不重置计时', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'))
    const manager = new SubagentSquadManager()
    manager.sync([makeInput('a', { status: 'running' }), makeInput('b')])
    // 进入 done → celebrating
    manager.sync([makeInput('a', { status: 'done' }), makeInput('b')])
    expect(manager.getSnapshot().entries.find(e => e.id === 'a')!.phase).toBe('celebrating')
    expect(manager.getSnapshot().visible.find(e => e.id === 'a')!.celebrating).toBe(true)

    vi.advanceTimersByTime(1000)
    // 重复 sync 同一个 done 状态不得重置庆祝计时
    const mid = manager.sync([makeInput('a', { status: 'done' }), makeInput('b')])
    expect(mid.entries.find(e => e.id === 'a')!.phase).toBe('celebrating')

    vi.advanceTimersByTime(1900) // 总 2900ms
    const at2900 = manager.getSnapshot()
    const stillA = at2900.entries.find(e => e.id === 'a')
    expect(stillA).toBeDefined()
    expect(stillA!.phase).toBe('celebrating')
    expect(at2900.entries).toHaveLength(2)

    vi.advanceTimersByTime(CELEBRATION_DURATION_MS - 2900) // 总 3000ms
    const at3000 = manager.getSnapshot()
    expect(at3000.entries.find(e => e.id === 'a')).toBeUndefined()
    expect(at3000.entries).toHaveLength(1)
    expect(manager.getSnapshot().visible.map(e => e.id)).toEqual(['b'])
    manager.dispose()
  })

  it('P1-2：庆祝移除后重复 sync 不再复活；初始历史 done 不生成；同 id 变 running 可重新出现', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'))
    const manager = new SubagentSquadManager()

    // 初始加载时已是 done 的历史子代理不生成子宠物
    const historical = manager.sync([makeInput('a', { status: 'done' }), makeInput('b', { status: 'done' })])
    expect(historical.entries).toHaveLength(0)
    expect(manager.sync([makeInput('a', { status: 'done' }), makeInput('b', { status: 'done' })]).entries).toHaveLength(0)

    // 同一子代理重新变为 running → 允许重新出现
    const revived = manager.sync([makeInput('a', { status: 'running' })])
    expect(revived.entries.map(entry => entry.id)).toEqual(['a'])
    expect(revived.entries[0]!.phase).toBe('active')

    // 完成后进入庆祝，3000ms 移除
    manager.sync([makeInput('a', { status: 'done' })])
    expect(manager.getSnapshot().entries[0]!.phase).toBe('celebrating')
    vi.advanceTimersByTime(3000)
    expect(manager.getSnapshot().entries).toHaveLength(0)

    // 真实 DSH 的 subagentCatalog 会长期保留已完成子代理：后续反复 sync 不得再“诈尸”入场
    expect(manager.sync([makeInput('a', { status: 'done' })]).entries).toHaveLength(0)
    expect(manager.sync([makeInput('a', { status: 'done' })]).entries).toHaveLength(0)
    expect(manager.getSnapshot().entries).toHaveLength(0)

    // 同 id 再次变为 running → 重新出现
    const again = manager.sync([makeInput('a', { status: 'running' })])
    expect(again.entries.map(entry => entry.id)).toEqual(['a'])
    expect(again.entries[0]!.phase).toBe('active')
    manager.dispose()
  })

  it('P1-2：切换会话时清空已退场记忆与旧编队', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'))
    const manager = new SubagentSquadManager()
    manager.sync([makeInput('a')], { sessionId: 's1' })
    manager.sync([makeInput('a', { status: 'done' })], { sessionId: 's1' })
    vi.advanceTimersByTime(3000)
    expect(manager.getSnapshot().entries).toHaveLength(0)

    // 切到新会话：旧编队清空、dismissed 清空；即使同 id 在新会话里 running 也能正常入场
    manager.sync([makeInput('b')], { sessionId: 's2' })
    expect(manager.getSnapshot().entries.map(entry => entry.id)).toEqual(['b'])
    const switched = manager.sync([makeInput('a')], { sessionId: 's1' })
    expect(switched.entries.map(entry => entry.id)).toEqual(['a'])
    manager.dispose()
  })

  it('仅切换 Team 开关（输入列表不变）也会发布新快照', () => {
    vi.useFakeTimers()
    const manager = new SubagentSquadManager()
    const inputs = [makeInput('a')]
    expect(manager.sync(inputs, { teamEnabled: false }).teamEnabled).toBe(false)
    const toggled = manager.sync(inputs, { teamEnabled: true })
    expect(toggled.teamEnabled).toBe(true)
    expect(toggled.entries).toHaveLength(1)
    manager.dispose()
  })

  it('并发 6 个子代理：展示前 4 只 + "+2 小队" 折叠徽章', () => {
    vi.useFakeTimers()
    const manager = new SubagentSquadManager()
    const snapshot = manager.sync(['1', '2', '3', '4', '5', '6'].map(id => makeInput(`c${id}`)))
    expect(MAX_VISIBLE_MINIPETS).toBe(4)
    expect(snapshot.entries).toHaveLength(6)
    expect(snapshot.visible).toHaveLength(4)
    expect(snapshot.hidden).toHaveLength(2)
    expect(snapshot.overflowCount).toBe(2)
    expect(snapshot.overflowBadgeText).toBe('+2 小队')
    manager.dispose()
  })

  it('活跃子代理从目录消失后经 450ms 淡出再移除；dispose 清理定时器', () => {
    vi.useFakeTimers()
    const manager = new SubagentSquadManager()
    manager.sync([makeInput('a'), makeInput('b')])
    const exiting = manager.sync([makeInput('b')])
    const gone = exiting.entries.find(e => e.id === 'a')
    expect(gone).toBeDefined()
    expect(gone!.phase).toBe('exiting')
    vi.advanceTimersByTime(EXIT_FADE_DURATION_MS - 1)
    expect(manager.getSnapshot().entries.find(e => e.id === 'a')).toBeDefined()
    vi.advanceTimersByTime(1)
    expect(manager.getSnapshot().entries.find(e => e.id === 'a')).toBeUndefined()

    // 庆祝态挂起时 dispose 清理所有定时器
    manager.sync([makeInput('b', { status: 'done' })])
    expect(vi.getTimerCount()).toBeGreaterThan(0)
    manager.dispose()
    expect(vi.getTimerCount()).toBe(0)
  })
})

interface SquadUiOptions {
  teamEnabled?: boolean
  parentId?: string
  childIds?: string[]
  completedIds?: string[]
  extraCatalog?: Array<{ id: string; mode: string; name?: string; label?: string }>
  openImpl?: 'openResource' | 'open'
}

function setupSquadUi(options: SquadUiOptions = {}) {
  vi.useFakeTimers()
  setViewport(1000, 800)
  const parentId = options.parentId ?? 's1'
  const childIds = options.childIds ?? ['child-1', 'child-2', 'child-3', 'child-4', 'child-5', 'child-6']
  const teamEnabled = options.teamEnabled !== false
  createComposerCard(COMPOSER, parentId)

  const catalog: Array<{ id: string; mode: string; name?: string; label?: string; createdAt: number }> = [
    ...childIds.map(id => ({ id, mode: 'continuable', name: `agent-${id}`, label: `Agent ${id}`, createdAt: 1000 })),
    ...(options.extraCatalog ?? []).map(entry => ({ ...entry, createdAt: 1000 })),
  ]
  const byId: Record<string, Record<string, unknown>> = {
    [parentId]: { id: parentId, running: false, origin: 'root', retainedBy: { mainView: 1 } },
  }
  const completedIds = new Set(options.completedIds ?? [])
  for (const id of childIds) {
    byId[id] = completedIds.has(id)
      ? { id, running: false, origin: 'subagent', projectionValues: { subagentTiming: { lastTurnCompleted: true } } }
      : { id, running: true, origin: 'subagent' }
  }
  const tasks = teamEnabled
    ? [
        { id: 't1', subject: '搭建骨架', status: 'in_progress', ownerId: 'child-1' },
        { id: 't2', subject: '编写测试', status: 'pending', ownerName: 'agent-child-2' },
      ]
    : []
  const listState = createObservable<SessionListState>({
    ids: [parentId, ...childIds],
    byId: byId as SessionListState['byId'],
    phase: 'ready',
    projectionsBySession: {
      [parentId]: {
        state: 'ready',
        values: {
          agentTeam: { enabled: teamEnabled, tasks },
          subagentCatalog: catalog,
        },
      },
    },
  })
  const openResource = vi.fn()
  const open = vi.fn()
  const sidebarRight = options.openImpl === 'open' ? { open } : { openResource }
  const harness = createHarness({
    services: {
      sessions: { list: listState },
      sidebarRight,
    },
  })
  const Overlay = harness.component('shell.overlay', 'neon-glass-pet.overlay')
  render(<Overlay {...standardProps()} />)
  const completeChild = (childId: string): void => {
    act(() => {
      const snap = listState.getSnapshot()
      listState.set({
        ...snap,
        byId: {
          ...snap.byId,
          [childId]: {
            ...(snap.byId?.[childId] ?? { id: childId }),
            running: false,
            projectionValues: { subagentTiming: { lastTurnCompleted: true } },
          },
        },
      })
    })
  }
  return { ...harness, listState, openResource, open, completeChild, parentId }
}

describe('Subagent 子宠物编队 UI（队长皇冠 / 任务气泡 / 3s 淡出 / +N 名单 / 侧栏跳转）', () => {
  it('普通模式与 Team 模式：Team 开启时主宠物戴队长皇冠，子宠物气泡显示 @name 与任务标题', () => {
    const team = setupSquadUi({ teamEnabled: true })
    const pet = screen.getByTestId('ngp-main-pet')
    expect(pet.dataset.teamCrown).toBe('true')
    expect(pet.querySelector('rect[fill="#facc15"]')).not.toBeNull()
    const minis = screen.getAllByTestId('ngp-mini-pet')
    expect(minis).toHaveLength(4)
    const bubble1 = screen.getAllByTestId('ngp-mini-bubble').find(el => el.dataset.childId === 'child-1')
    expect(bubble1?.textContent).toContain('@agent-child-1')
    expect(bubble1?.textContent).toContain('搭建骨架')
    const bubble2 = screen.getAllByTestId('ngp-mini-bubble').find(el => el.dataset.childId === 'child-2')
    expect(bubble2?.textContent).toContain('@agent-child-2')
    expect(bubble2?.textContent).toContain('编写测试')
    // 分工色环通过 --ngp-role-color 生效
    expect(minis[0]!.style.getPropertyValue('--ngp-role-color')).toMatch(/^#/)
    team.ctx.dispose()
  })

  it('Team 关闭：主宠物无队长皇冠，子宠物气泡只显示 @name', () => {
    const plain = setupSquadUi({ teamEnabled: false })
    expect(screen.getByTestId('ngp-main-pet').dataset.teamCrown).toBe('false')
    expect(screen.getByTestId('ngp-main-pet').querySelector('rect[fill="#facc15"]')).toBeNull()
    const bubble1 = screen.getAllByTestId('ngp-mini-bubble').find(el => el.dataset.childId === 'child-1')
    expect(bubble1?.textContent).toContain('@agent-child-1')
    expect(bubble1?.textContent).not.toContain('搭建骨架')
    plain.ctx.dispose()
  })

  it('6 个子代理时渲染 4 只子宠物 + "+2 小队"；点击徽章展开完整名单并可跳转', () => {
    const h = setupSquadUi()
    expect(screen.getAllByTestId('ngp-mini-pet')).toHaveLength(4)
    const badge = screen.getByTestId('ngp-overflow-badge')
    expect(badge.textContent).toBe('+2 小队')
    fireEvent.click(badge)
    const list = screen.getByTestId('ngp-overflow-list')
    // 浮层 Portal 到 document.body
    expect(list.parentElement).toBe(document.body)
    expect(within(list).getAllByTestId('ngp-overflow-item')).toHaveLength(6)
    fireEvent.click(within(list).getByText(/@agent-child-5/))
    expect(h.openResource).toHaveBeenCalledTimes(1)
    expect(h.openResource).toHaveBeenCalledWith(
      'dsh-resource://subagentchat/session/child-5?parent=s1&mode=continuable',
      { kind: 'subagentchat', preferNewPane: true },
    )
    expect(screen.queryByTestId('ngp-overflow-list')).toBeNull()
    h.ctx.dispose()
  })

  it('点击本地子宠物调用 sidebarRight.openResource 打开编码后的 subagentchat URI；external 不跳转', () => {
    const h = setupSquadUi({
      parentId: 'parent/1',
      childIds: ['child/1 a'],
      extraCatalog: [{ id: 'ext-1', mode: 'external', name: '外部任务' }],
    })
    const minis = screen.getAllByTestId('ngp-mini-pet')
    expect(minis).toHaveLength(2)
    const external = minis.find(el => el.dataset.childId === 'ext-1')!
    expect(external.dataset.external).toBe('true')
    fireEvent.click(external)
    expect(h.openResource).not.toHaveBeenCalled()

    const local = minis.find(el => el.dataset.childId === 'child/1 a')!
    fireEvent.click(local)
    expect(h.openResource).toHaveBeenCalledTimes(1)
    expect(h.openResource).toHaveBeenCalledWith(
      'dsh-resource://subagentchat/session/child%2F1%20a?parent=parent%2F1&mode=continuable',
      { kind: 'subagentchat', preferNewPane: true },
    )
    expect(buildSubagentChatUri('child/1 a', 'parent/1', 'continuable')).toBe(
      'dsh-resource://subagentchat/session/child%2F1%20a?parent=parent%2F1&mode=continuable',
    )
    h.ctx.dispose()
  })

  it('sidebarRight 无 openResource 时回退 open(uri)', () => {
    const h = setupSquadUi({ childIds: ['child-1'], openImpl: 'open' })
    fireEvent.click(screen.getAllByTestId('ngp-mini-pet')[0]!)
    expect(h.open).toHaveBeenCalledTimes(1)
    expect(h.open).toHaveBeenCalledWith('dsh-resource://subagentchat/session/child-1?parent=s1&mode=continuable')
    expect(h.openResource).not.toHaveBeenCalled()
    h.ctx.dispose()
  })

  it('子代理完成后：庆祝态 2900ms 仍在，3000ms 淡出移除并更新 +N 计数', () => {
    const h = setupSquadUi({ childIds: ['child-1', 'child-2', 'child-3', 'child-4', 'child-5', 'child-6'] })
    expect(screen.getAllByTestId('ngp-mini-pet')).toHaveLength(4)
    // 溢出项中的 child-5 完成后：先庆祝再移除 → +2 → +1
    h.completeChild('child-5')
    expect(screen.getByTestId('ngp-overflow-badge').textContent).toBe('+2 小队')
    // 可见的 child-1 完成后进入庆祝态
    h.completeChild('child-1')
    const celebrating = () =>
      screen.queryAllByTestId('ngp-mini-pet').find(el => el.dataset.childId === 'child-1')
    expect(celebrating()?.dataset.phase).toBe('celebrating')

    advance(2900)
    const at2900 = celebrating()
    expect(at2900).toBeDefined()
    expect(at2900!.dataset.phase).toBe('celebrating')

    advance(100) // 3000ms
    expect(celebrating()).toBeUndefined()
    // child-5 与 child-1 都已移除：剩 4 只，不再溢出
    expect(screen.getAllByTestId('ngp-mini-pet')).toHaveLength(4)
    expect(screen.queryByTestId('ngp-overflow-badge')).toBeNull()

    // P1-2：subagentCatalog 仍保留已完成 child-1 / child-5；后续任何 store 同步都不得复活它们
    h.completeChild('child-1')
    h.completeChild('child-5')
    expect(screen.queryAllByTestId('ngp-mini-pet').find(el => el.dataset.childId === 'child-1')).toBeUndefined()
    expect(screen.queryAllByTestId('ngp-overflow-badge')).toHaveLength(0)
    expect(screen.getAllByTestId('ngp-mini-pet')).toHaveLength(4)
    h.ctx.dispose()
  })

  it('P1-2：初始加载时已是 done 的历史子代理不生成入场子宠物', () => {
    const h = setupSquadUi({
      teamEnabled: true,
      childIds: ['hist-1', 'child-2'],
      completedIds: ['hist-1'],
    })
    const minis = screen.getAllByTestId('ngp-mini-pet')
    expect(minis).toHaveLength(1)
    expect(minis[0]!.dataset.childId).toBe('child-2')
    expect(minis[0]!.dataset.phase).toBe('active')
    expect(screen.queryAllByTestId('ngp-mini-pet').find(el => el.dataset.childId === 'hist-1')).toBeUndefined()
    // 再次同步（历史 done 仍留在 catalog）也不会凭空出现
    h.completeChild('hist-1')
    expect(screen.getAllByTestId('ngp-mini-pet')).toHaveLength(1)
    expect(screen.queryAllByTestId('ngp-mini-pet').find(el => el.dataset.childId === 'hist-1')).toBeUndefined()
    h.ctx.dispose()
  })

  it('主宠物位于视口右侧时子宠物编队向左展开', () => {
    const h = setupSquadUi({ teamEnabled: false })
    act(() => {
      h.runtime.preferences.update({ petPlacement: { mode: 'floating', viewportXRatio: 0.85, viewportYRatio: 0.3 } })
    })
    expect(screen.getByTestId('ngp-stage').dataset.side).toBe('left')
    const petLeft = parseInt(screen.getByTestId('ngp-main-pet').style.left, 10)
    for (const mini of screen.getAllByTestId('ngp-mini-pet')) {
      expect(parseInt(mini.style.left, 10)).toBeLessThan(petLeft)
    }
    h.ctx.dispose()
  })
})
