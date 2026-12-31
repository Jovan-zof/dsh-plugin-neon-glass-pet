import * as React from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type {
  ModelDirectoryState,
  ModelSelectionState,
  SessionListState,
  SlotComponentProps,
} from '../src/shared/types'
import {
  createHarness,
  createObservable,
  flush,
  standardProps,
} from './helpers'

afterEach(() => {
  vi.useRealTimers()
})

const GROUPS = [
  {
    id: 'deepseek',
    name: 'DeepSeek',
    models: [
      {
        id: 'reasoner',
        name: 'DeepSeek Reasoner',
        reasoning: {
          defaultEffort: 'medium',
          efforts: [
            { id: 'minimal', name: '极简' },
            { id: 'low', name: '轻量' },
            { id: 'medium', name: '均衡' },
            { id: 'high', name: '深度' },
            { id: 'max', name: '极限' },
          ],
        },
      },
      { id: 'chat', name: 'DeepSeek Chat' },
    ],
  },
]

interface EnvOptions {
  model?: 'reasoner' | 'chat'
  teamEnabled?: boolean
  lastUsed?: ModelSelectionState | null
  subagent?: boolean
  directoryHasSelect?: boolean
  omitConfigForms?: boolean
  openImpl?: 'openResource' | 'open'
  sidebarRight?: boolean
}

function createEnv(options: EnvOptions = {}) {
  const model = options.model ?? 'reasoner'
  const nextSelection: ModelSelectionState = model === 'reasoner'
    ? { provider: 'deepseek', model: 'reasoner', reasoningEffort: 'medium' }
    : { provider: 'deepseek', model: 'chat' }
  const lastUsed = options.lastUsed ?? null
  const directoryState = createObservable<ModelDirectoryState>({
    current: nextSelection,
    groups: GROUPS,
    status: 'ready',
    failures: [],
    pending: null,
    error: null,
  })
  const makeList = (selectionModel = nextSelection): SessionListState => ({
    ids: ['s1'],
    byId: {
      s1: {
        id: 's1',
        running: false,
        origin: options.subagent ? 'subagent' : 'root',
        retainedBy: { mainView: 1 },
      },
    },
    phase: 'ready',
    projectionsBySession: {
      s1: {
        state: 'ready',
        values: {
          modelSelection: { lastUsed, next: selectionModel },
          agentTeam: { enabled: options.teamEnabled ?? false, tasks: [] },
        },
      },
    },
  })
  const listState = createObservable<SessionListState>(makeList())

  const directorySelect = vi.fn(async (selection: { provider: string; model: string; reasoningEffort?: string }) => {
    const next: ModelSelectionState = { ...selection }
    directoryState.set({ ...directoryState.getSnapshot(), current: next })
    listState.set(makeList(next))
    return { ok: true, value: undefined }
  })

  const sessionSelectModel = vi.fn(async (req: Record<string, unknown>) => ({ ok: true, value: { selected: req } }))
  const subagentSelectModel = vi.fn(async (req: Record<string, unknown>) => ({ ok: true, value: { selected: req } }))
  const agentTeamsSetEnabled = vi.fn(async (sessionId: string, enabled: boolean) => {
    void sessionId
    void enabled
    return { ok: true, value: undefined }
  })
  const configSet = vi.fn(async (field: string, value: unknown) => {
    void field
    void value
    return true
  })
  const remote = {
    session: { selectModel: sessionSelectModel },
    subagents: { selectModelByUser: subagentSelectModel },
    agentTeams: { setEnabled: agentTeamsSetEnabled },
    $on: () => () => {},
  }
  const modelDirectories = {
    directoryFor: vi.fn((sessionId: string) => (sessionId === 's1'
      ? {
          store: directoryState,
          ...(options.directoryHasSelect === false ? {} : { select: directorySelect }),
          load: vi.fn(async () => directoryState.getSnapshot()),
        }
      : null)),
  }
  const configForms = options.omitConfigForms
    ? undefined
    : { get: vi.fn((id: string) => (id === 'agent-team' ? { set: configSet } : undefined)) }

  const openResource = vi.fn()
  const open = vi.fn()
  const services: Record<string, unknown> = {
    sessions: { list: listState },
    modelDirectories,
    remote,
    uiSession: { sessionStatus: createObservable(new Map()) },
  }
  if (configForms) services.configForms = configForms
  if (options.sidebarRight) {
    services.sidebarRight = options.openImpl === 'open' ? { open } : { openResource }
  }

  const harness = createHarness({ services })
  return {
    ...harness,
    listState,
    directoryState,
    directorySelect,
    sessionSelectModel,
    subagentSelectModel,
    agentTeamsSetEnabled,
    configSet,
    configForms,
    openResource,
    open,
  }
}

function teamProps(
  team: Record<string, unknown> | undefined,
  model: Record<string, unknown> | undefined,
  session: Record<string, unknown>,
  sessionsState: Record<string, unknown>,
): SlotComponentProps {
  const map: Record<string, unknown> = { agentTeam: team, modelSelection: model }
  return standardProps({
    sessionId: 's1',
    useProjection: ((key: string, selector?: (value: unknown) => unknown) => {
      const value = map[key]
      return selector ? selector(value) : value
    }) as unknown as SlotComponentProps['useProjection'],
    useSession: ((selector: (snapshot: unknown) => unknown) => selector(session)) as unknown as SlotComponentProps['useSession'],
    useSessions: ((selector: (state: unknown) => unknown) => selector(sessionsState)) as unknown as SlotComponentProps['useSessions'],
  })
}

describe('推理等级左右滑动条（ReasoningSnapSlider）', () => {
  it('拖动 onInput 多次只更新霓虹预览（0 RPC），pointerup 恰好提交 1 次 directory.select', async () => {
    const env = createEnv()
    const Slider = env.component('conversation.input.left', 'neon-glass-pet.effort-slider')
    render(<Slider {...standardProps({ sessionId: 's1' })} />)

    const input = screen.getByTestId('ngp-effort-range') as HTMLInputElement
    expect(input.value).toBe('2') // medium
    expect(input.getAttribute('title')).toContain('下一轮请求生效')
    expect(screen.getByTestId('ngp-effort-slider').textContent).toContain('均衡')
    expect(env.runtime.neon.store.getSnapshot().tier).toBe('medium')

    // 连续 input：霓虹实时更新，零 RPC
    fireEvent.input(input, { target: { value: '3' } })
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('high')
    expect(document.documentElement.style.getPropertyValue('--dsh-neon-color-1')).toBe('#a855f7')
    fireEvent.input(input, { target: { value: '4' } })
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('max')
    expect(document.documentElement.style.getPropertyValue('--dsh-neon-speed')).toBe('0.85s')
    fireEvent.input(input, { target: { value: '1' } })
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('low')
    expect(document.documentElement.style.getPropertyValue('--dsh-neon-speed')).toBe('4.8s')
    expect(env.directorySelect).toHaveBeenCalledTimes(0)
    expect(env.sessionSelectModel).toHaveBeenCalledTimes(0)
    expect(env.subagentSelectModel).toHaveBeenCalledTimes(0)

    // 松手：恰好一次提交
    fireEvent.pointerUp(input)
    expect(env.directorySelect).toHaveBeenCalledTimes(1)
    expect(env.directorySelect).toHaveBeenCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'low',
    })
    expect(env.sessionSelectModel).toHaveBeenCalledTimes(0)
    await flush()
    // 投影追平后本地预览清除，霓虹保持新档位
    expect(env.runtime.interaction.getSnapshot().effortPreviewTier).toBeNull()
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('low')

    // 随后的原生 change 事件不重复提交
    act(() => {
      input.dispatchEvent(new Event('change', { bubbles: true }))
    })
    expect(env.directorySelect).toHaveBeenCalledTimes(1)

    // 第二轮拖动 + 松手
    fireEvent.input(input, { target: { value: '3' } })
    fireEvent.pointerUp(input)
    expect(env.directorySelect).toHaveBeenCalledTimes(2)
    expect(env.directorySelect).toHaveBeenLastCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'high',
    })
    await flush()

    // 键盘 ArrowRight / ArrowLeft：每次确认提交一次
    fireEvent.keyDown(input, { key: 'ArrowRight' })
    expect(env.directorySelect).toHaveBeenCalledTimes(3)
    expect(env.directorySelect).toHaveBeenLastCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'max',
    })
    await flush()
    fireEvent.keyDown(input, { key: 'ArrowLeft' })
    expect(env.directorySelect).toHaveBeenCalledTimes(4)
    expect(env.directorySelect).toHaveBeenLastCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'high',
    })

    // tooltip 提示下一轮请求生效（focus 时 Portal 到 body）
    fireEvent.focus(input)
    const tip = screen.getByTestId('ngp-effort-tooltip')
    expect(tip.textContent).toContain('下一轮请求生效')
    fireEvent.blur(input)
    expect(screen.queryByTestId('ngp-effort-tooltip')).toBeNull()
    env.ctx.dispose()
  })

  it('模型不支持推理调节时只读渲染 Standard 胶囊', () => {
    const env = createEnv({ model: 'chat' })
    const Slider = env.component('conversation.input.left', 'neon-glass-pet.effort-slider')
    render(<Slider {...standardProps({ sessionId: 's1' })} />)
    const pill = screen.getByTestId('ngp-effort-standard')
    expect(pill.textContent).toContain('Standard')
    expect(pill.dataset.readonly).toBe('true')
    expect(screen.queryByTestId('ngp-effort-range')).toBeNull()
    expect(env.directorySelect).toHaveBeenCalledTimes(0)
    env.ctx.dispose()
  })

  it('无 directory.select 时回退 remote.session.selectModel；子会话回退 remote.subagents.selectModelByUser', async () => {
    const env = createEnv({ directoryHasSelect: false })
    const Slider = env.component('conversation.input.left', 'neon-glass-pet.effort-slider')
    const first = render(<Slider {...standardProps({ sessionId: 's1' })} />)
    const input = screen.getByTestId('ngp-effort-range') as HTMLInputElement
    fireEvent.input(input, { target: { value: '3' } })
    fireEvent.pointerUp(input)
    expect(env.sessionSelectModel).toHaveBeenCalledTimes(1)
    expect(env.sessionSelectModel).toHaveBeenCalledWith({
      sessionId: 's1',
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'high',
    })
    expect(env.subagentSelectModel).toHaveBeenCalledTimes(0)
    act(() => {
      input.dispatchEvent(new Event('change', { bubbles: true }))
    })
    expect(env.sessionSelectModel).toHaveBeenCalledTimes(1)
    first.unmount()
    env.ctx.dispose()

    // 子会话：使用 selectModelByUser({ childSessionId, ... })
    const childEnv = createEnv({ directoryHasSelect: false, subagent: true })
    const ChildSlider = childEnv.component('conversation.input.left', 'neon-glass-pet.effort-slider')
    render(<ChildSlider {...standardProps({ sessionId: 's1' })} />)
    const childInput = screen.getByTestId('ngp-effort-range') as HTMLInputElement
    fireEvent.input(childInput, { target: { value: '4' } })
    fireEvent.pointerUp(childInput)
    expect(childEnv.subagentSelectModel).toHaveBeenCalledTimes(1)
    expect(childEnv.subagentSelectModel).toHaveBeenCalledWith({
      childSessionId: 's1',
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'max',
    })
    expect(childEnv.sessionSelectModel).toHaveBeenCalledTimes(0)
    childEnv.ctx.dispose()
  })
})

describe('智能体团队协作开关（AgentTeamSwitch）', () => {
  it('关闭 → 开启：一键直开，调用 setEnabled(sessionId, true) 并同步默认值', async () => {
    const env = createEnv({ teamEnabled: false })
    const Team = env.component('conversation.input.left', 'neon-glass-pet.team-switch')
    render(
      <Team
        {...teamProps(
          { enabled: false, tasks: [] },
          { lastUsed: null, next: null },
          { subagent: null, running: false },
          { byId: { s1: { origin: 'root' } } },
        )}
      />,
    )
    const button = screen.getByTestId('ngp-team-switch')
    expect(button.dataset.enabled).toBe('false')
    expect(button.dataset.locked).toBe('false')
    fireEvent.click(button)
    await flush()
    expect(env.agentTeamsSetEnabled).toHaveBeenCalledTimes(1)
    expect(env.agentTeamsSetEnabled).toHaveBeenCalledWith('s1', true)
    expect(env.configSet).toHaveBeenCalledWith('defaultEnabled', true)
    expect(screen.queryByTestId('ngp-team-confirm')).toBeNull()
    env.ctx.dispose()
  })

  it('已发过请求的会话（lastUsed !== null）关闭时先弹 Portal 二次确认，取消不关闭，确认后才 setEnabled(false)', async () => {
    const env = createEnv({ teamEnabled: true, lastUsed: { provider: 'deepseek', model: 'reasoner' } })
    const Team = env.component('conversation.input.left', 'neon-glass-pet.team-switch')
    const model = { lastUsed: { provider: 'deepseek', model: 'reasoner' }, next: null }
    render(
      <Team
        {...teamProps(
          { enabled: true, tasks: [] },
          model,
          { subagent: null, running: false },
          { byId: { s1: { origin: 'root' } } },
        )}
      />,
    )
    const button = screen.getByTestId('ngp-team-switch')
    expect(button.dataset.enabled).toBe('true')
    fireEvent.click(button)
    expect(env.agentTeamsSetEnabled).toHaveBeenCalledTimes(0)
    const dialog = screen.getByTestId('ngp-team-confirm')
    // 确认框通过 Portal 挂载到 document.body
    expect(dialog.parentElement?.parentElement).toBe(document.body)
    expect(dialog.textContent).toContain('确认关闭智能体团队协作')
    expect(dialog.textContent).toContain('缓存复用')

    // 取消：关闭确认框，不调用 setEnabled
    fireEvent.click(screen.getByTestId('ngp-team-confirm-cancel'))
    expect(screen.queryByTestId('ngp-team-confirm')).toBeNull()
    expect(env.agentTeamsSetEnabled).toHaveBeenCalledTimes(0)

    // 再次点击并确认
    fireEvent.click(screen.getByTestId('ngp-team-switch'))
    expect(screen.getByTestId('ngp-team-confirm')).toBeTruthy()
    expect(env.agentTeamsSetEnabled).toHaveBeenCalledTimes(0)
    fireEvent.click(screen.getByTestId('ngp-team-confirm-ok'))
    await flush()
    expect(screen.queryByTestId('ngp-team-confirm')).toBeNull()
    expect(env.agentTeamsSetEnabled).toHaveBeenCalledTimes(1)
    expect(env.agentTeamsSetEnabled).toHaveBeenCalledWith('s1', false)
    expect(env.configSet).toHaveBeenCalledWith('defaultEnabled', false)
    env.ctx.dispose()
  })

  it('lastUsed 为 null 时关闭无需确认，一键关闭；缺少 configForms 不崩溃', async () => {
    const env = createEnv({ teamEnabled: true, lastUsed: null, omitConfigForms: true })
    const Team = env.component('conversation.input.left', 'neon-glass-pet.team-switch')
    render(
      <Team
        {...teamProps(
          { enabled: true, tasks: [] },
          { lastUsed: null, next: null },
          { subagent: null, running: false },
          { byId: { s1: { origin: 'root' } } },
        )}
      />,
    )
    fireEvent.click(screen.getByTestId('ngp-team-switch'))
    await flush()
    expect(screen.queryByTestId('ngp-team-confirm')).toBeNull()
    expect(env.agentTeamsSetEnabled).toHaveBeenCalledTimes(1)
    expect(env.agentTeamsSetEnabled).toHaveBeenCalledWith('s1', false)
    env.ctx.dispose()
  })

  it('子会话（subagent !== null 或 origin === "subagent"）只读锁定「继承团队」，不调用 setEnabled', async () => {
    const env = createEnv()
    const Team = env.component('conversation.input.left', 'neon-glass-pet.team-switch')

    // 场景 1：useSession 快照 subagent !== null
    const first = render(
      <Team
        {...teamProps(
          { enabled: false, tasks: [] },
          { lastUsed: null, next: null },
          { subagent: { address: { mode: 'continuable' } }, running: false },
          { byId: { s1: { origin: 'root' } } },
        )}
      />,
    )
    let locked = screen.getByTestId('ngp-team-switch')
    expect(locked.dataset.locked).toBe('true')
    expect(locked.textContent).toContain('继承团队')
    expect(locked.getAttribute('aria-disabled')).toBe('true')
    fireEvent.click(locked)
    await flush()
    expect(env.agentTeamsSetEnabled).toHaveBeenCalledTimes(0)
    first.unmount()

    // 场景 2：useSessions 列表行 origin === 'subagent'（快照 subagent 为 null）
    render(
      <Team
        {...teamProps(
          { enabled: true, tasks: [] },
          { lastUsed: { provider: 'deepseek', model: 'reasoner' }, next: null },
          { subagent: null, running: false },
          { byId: { s1: { origin: 'subagent' } } },
        )}
      />,
    )
    locked = screen.getByTestId('ngp-team-switch')
    expect(locked.dataset.locked).toBe('true')
    expect(locked.textContent).toContain('继承团队')
    fireEvent.click(locked)
    await flush()
    expect(env.agentTeamsSetEnabled).toHaveBeenCalledTimes(0)
    expect(screen.queryByTestId('ngp-team-confirm')).toBeNull()
    env.ctx.dispose()
  })
})

describe('顶栏外观快捷菜单（SkinHeaderMenu）', () => {
  it('材质、霓虹、极光、物种、Shiny、静音、归位与隐藏/召唤全部生效', () => {
    const env = createHarness({ services: {} })
    const Header = env.component('conversation.session.header.utilities', 'neon-glass-pet.header')
    render(<Header {...standardProps({ sessionId: 's1' })} />)
    const button = screen.getByTestId('ngp-header-menu-button')
    fireEvent.click(button)
    const menu = screen.getByTestId('ngp-header-menu')
    expect(menu.parentElement).toBe(document.body)

    fireEvent.click(screen.getByTestId('ngp-material-liquid'))
    expect(env.runtime.preferences.get().material).toBe('liquid')
    expect(document.documentElement.getAttribute('data-ngp-material')).toBe('liquid')
    fireEvent.click(screen.getByTestId('ngp-material-solid'))
    expect(document.documentElement.getAttribute('data-ngp-material')).toBe('solid')
    fireEvent.click(screen.getByTestId('ngp-material-matte'))
    expect(document.documentElement.getAttribute('data-ngp-material')).toBe('matte')

    fireEvent.click(screen.getByTestId('ngp-toggle-neon'))
    expect(env.runtime.preferences.get().neonEnabled).toBe(false)
    expect(document.documentElement.getAttribute('data-ngp-neon-enabled')).toBe('off')
    fireEvent.click(screen.getByTestId('ngp-toggle-neon'))
    expect(document.documentElement.getAttribute('data-ngp-neon-enabled')).toBe('on')

    fireEvent.click(screen.getByTestId('ngp-toggle-aurora'))
    expect(env.runtime.preferences.get().auroraEnabled).toBe(false)
    expect(document.documentElement.getAttribute('data-ngp-aurora')).toBe('off')

    fireEvent.click(screen.getByTestId('ngp-toggle-shiny'))
    expect(env.runtime.preferences.get().shiny).toBe(true)
    fireEvent.click(screen.getByTestId('ngp-toggle-mute'))
    expect(env.runtime.preferences.get().muteBubbles).toBe(true)

    fireEvent.click(screen.getByTestId('ngp-species-cat'))
    expect(env.runtime.preferences.get().petSpecies).toBe('cat')
    fireEvent.click(screen.getByTestId('ngp-species-otter'))
    expect(env.runtime.preferences.get().petSpecies).toBe('otter')

    // 归位：先放到 floating，再从菜单归位
    act(() => {
      env.runtime.preferences.update({ petPlacement: { mode: 'floating', viewportXRatio: 0.5, viewportYRatio: 0.5 } })
    })
    fireEvent.click(screen.getByTestId('ngp-reset-placement'))
    expect(env.runtime.preferences.get().petPlacement).toEqual({ mode: 'docked', railRatio: 0.08 })
    expect(screen.queryByTestId('ngp-header-menu')).toBeNull()

    // 隐藏 / 召唤
    fireEvent.click(screen.getByTestId('ngp-header-menu-button'))
    const togglePet = screen.getByTestId('ngp-toggle-pet')
    expect(togglePet.textContent).toContain('隐藏宠物')
    fireEvent.click(togglePet)
    expect(env.runtime.preferences.get().petEnabled).toBe(false)
    expect(screen.getByTestId('ngp-toggle-pet').textContent).toContain('召唤宠物')
    fireEvent.click(screen.getByTestId('ngp-toggle-pet'))
    expect(env.runtime.preferences.get().petEnabled).toBe(true)

    // 偏好已持久化到 localStorage
    const raw = JSON.parse(window.localStorage.getItem('dsh-ngp:preferences:v1') ?? '{}')
    expect(raw.material).toBe('matte')
    expect(raw.petSpecies).toBe('otter')
    expect(raw.shiny).toBe(true)
    expect(raw.muteBubbles).toBe(true)

    // Escape 关闭菜单
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByTestId('ngp-header-menu')).toBeNull()
    env.ctx.dispose()
  })
})
