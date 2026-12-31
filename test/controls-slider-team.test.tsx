import * as React from 'react'
import { act, fireEvent, render, screen, within } from '@testing-library/react'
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

  const updateSelection = (selection: ModelSelectionState): void => {
    const next: ModelSelectionState = { ...selection }
    directoryState.set({ ...directoryState.getSnapshot(), current: next })
    listState.set(makeList(next))
  }
  const directorySelect = vi.fn(async (
    selection: { provider: string; model: string; reasoningEffort?: string },
  ): Promise<{ ok: boolean; value?: undefined; error?: unknown }> => {
    updateSelection(selection)
    return { ok: true, value: undefined }
  })

  const sessionSelectModel = vi.fn(async (
    req: Record<string, unknown>,
  ): Promise<{ ok: boolean; value?: unknown; error?: unknown }> => ({ ok: true, value: { selected: req } }))
  const subagentSelectModel = vi.fn(async (
    req: Record<string, unknown>,
  ): Promise<{ ok: boolean; value?: unknown; error?: unknown }> => ({ ok: true, value: { selected: req } }))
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
    updateSelection,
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

describe('推理提交失败与重试（P1-4）', () => {
  it('directory.select 返回 ok:false：预览/霓虹回退并显示错误气泡，可重试同一档位', async () => {
    const env = createEnv()
    env.directorySelect.mockResolvedValueOnce({ ok: false, error: { code: 'err', message: 'boom' } })
    const Slider = env.component('conversation.input.left', 'neon-glass-pet.effort-slider')
    render(<Slider {...standardProps({ sessionId: 's1' })} />)
    const input = screen.getByTestId('ngp-effort-range') as HTMLInputElement
    fireEvent.input(input, { target: { value: '3' } })
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('high')
    fireEvent.pointerUp(input)
    await flush()

    expect(env.directorySelect).toHaveBeenCalledTimes(1)
    expect(env.directorySelect).toHaveBeenLastCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'high',
    })
    // 失败：滑块回退到生效档位 medium，霓虹回退，给出错误反馈
    expect(input.value).toBe('2')
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('medium')
    expect(env.runtime.interaction.getSnapshot().effortPreviewTier).toBeNull()
    expect(env.runtime.interaction.getSnapshot().bubble?.text).toContain('切换推理等级失败')

    // 允许重试同一档位 high
    fireEvent.input(input, { target: { value: '3' } })
    fireEvent.pointerUp(input)
    await flush()
    expect(env.directorySelect).toHaveBeenCalledTimes(2)
    expect(env.directorySelect).toHaveBeenLastCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'high',
    })
    expect(input.value).toBe('3')
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('high')
    expect(env.sessionSelectModel).toHaveBeenCalledTimes(0)
    env.ctx.dispose()
  })

  it('remote.session.selectModel 返回 ok:false：同样回退并可重试', async () => {
    const env = createEnv({ directoryHasSelect: false })
    env.sessionSelectModel.mockResolvedValueOnce({ ok: false, error: { code: 'err', message: 'boom' } })
    const Slider = env.component('conversation.input.left', 'neon-glass-pet.effort-slider')
    render(<Slider {...standardProps({ sessionId: 's1' })} />)
    const input = screen.getByTestId('ngp-effort-range') as HTMLInputElement
    fireEvent.input(input, { target: { value: '3' } })
    fireEvent.pointerUp(input)
    await flush()
    expect(env.sessionSelectModel).toHaveBeenCalledTimes(1)
    expect(input.value).toBe('2')
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('medium')
    expect(env.runtime.interaction.getSnapshot().bubble?.text).toContain('切换推理等级失败')

    fireEvent.input(input, { target: { value: '3' } })
    fireEvent.pointerUp(input)
    await flush()
    expect(env.sessionSelectModel).toHaveBeenCalledTimes(2)
    expect(env.sessionSelectModel).toHaveBeenLastCalledWith({
      sessionId: 's1',
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'high',
    })
    env.ctx.dispose()
  })

  it('子会话 remote.subagents.selectModelByUser 返回 ok:false：同样回退并可重试', async () => {
    const env = createEnv({ directoryHasSelect: false, subagent: true })
    env.subagentSelectModel.mockResolvedValueOnce({ ok: false, error: { code: 'err' } })
    const Slider = env.component('conversation.input.left', 'neon-glass-pet.effort-slider')
    render(<Slider {...standardProps({ sessionId: 's1' })} />)
    const input = screen.getByTestId('ngp-effort-range') as HTMLInputElement
    fireEvent.input(input, { target: { value: '4' } })
    fireEvent.pointerUp(input)
    await flush()
    expect(env.subagentSelectModel).toHaveBeenCalledTimes(1)
    expect(input.value).toBe('2')
    expect(env.runtime.interaction.getSnapshot().bubble?.text).toContain('切换推理等级失败')

    fireEvent.input(input, { target: { value: '4' } })
    fireEvent.pointerUp(input)
    await flush()
    expect(env.subagentSelectModel).toHaveBeenCalledTimes(2)
    expect(env.subagentSelectModel).toHaveBeenLastCalledWith({
      childSessionId: 's1',
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'max',
    })
    env.ctx.dispose()
  })
})

describe('Team 开关 modelSelection 加载守卫与多会话隔离（P3 / P1-3）', () => {
  it('modelSelection 投影尚未加载（undefined）时禁用开关，不得无确认关闭', async () => {
    const env = createEnv({ teamEnabled: true })
    const Team = env.component('conversation.input.left', 'neon-glass-pet.team-switch')
    render(
      <Team
        {...teamProps(
          { enabled: true, tasks: [] },
          undefined,
          { subagent: null, running: false },
          { byId: { s1: { origin: 'root' } } },
        )}
      />,
    )
    const button = screen.getByTestId('ngp-team-switch') as HTMLButtonElement
    expect(button.dataset.modelKnown).toBe('false')
    expect(button.disabled).toBe(true)
    fireEvent.click(button)
    await flush()
    expect(env.agentTeamsSetEnabled).toHaveBeenCalledTimes(0)
    expect(screen.queryByTestId('ngp-team-confirm')).toBeNull()
    env.ctx.dispose()
  })

  it('bridge.isSubagent 仅对当前 activeSessionId 生效，不误锁其它会话的 Team 开关', () => {
    const listState = createObservable<SessionListState>({
      ids: ['c1', 's1'],
      byId: {
        c1: { id: 'c1', origin: 'subagent', parentId: 's1', running: false, retainedBy: { mainView: 1 } },
        s1: { id: 's1', origin: 'root', running: false },
      },
      phase: 'ready',
      projectionsBySession: {},
    })
    const env = createHarness({
      services: {
        sessions: { list: listState },
        remote: {
          agentTeams: { setEnabled: vi.fn(async () => ({ ok: true })) },
          $on: () => () => {},
        },
      },
    })
    expect(env.runtime.bridge.getActiveSessionId()).toBe('c1')
    expect(env.runtime.bridge.getSnapshot().isSubagent).toBe(true)
    const Team = env.component('conversation.input.left', 'neon-glass-pet.team-switch')
    const model = { lastUsed: null, next: null }
    const otherView = render(
      <Team
        {...standardProps({
          sessionId: 's1',
          useProjection: teamProps({ enabled: false, tasks: [] }, model, {}, {}).useProjection,
        })}
      />,
    )
    const other = within(otherView.container).getByTestId('ngp-team-switch')
    expect(other.dataset.locked).toBe('false')

    const activeView = render(
      <Team
        {...standardProps({
          sessionId: 'c1',
          useProjection: teamProps({ enabled: false, tasks: [] }, model, {}, {}).useProjection,
        })}
      />,
    )
    const active = within(activeView.container).getByTestId('ngp-team-switch')
    expect(active.dataset.locked).toBe('true')
    expect(active.textContent).toContain('继承团队')
    env.ctx.dispose()
  })

  it('侧栏子会话挂载 slider/team 不覆盖根 activeSessionId 与子宠物编队；根 Team 不被误锁；子会话提交走 subagents 且不影响根模型', async () => {
    const rootSelection: ModelSelectionState = { provider: 'deepseek', model: 'reasoner', reasoningEffort: 'medium' }
    const childSelection: ModelSelectionState = { provider: 'deepseek', model: 'reasoner', reasoningEffort: 'high' }
    const rootDirState = createObservable<ModelDirectoryState>({ current: rootSelection, groups: GROUPS, status: 'ready', failures: [] })
    const childDirState = createObservable<ModelDirectoryState>({ current: childSelection, groups: GROUPS, status: 'ready', failures: [] })

    const makeScenarioList = (rootNext: ModelSelectionState, childNext: ModelSelectionState): SessionListState => ({
      ids: ['s1', 'c1'],
      byId: {
        s1: { id: 's1', running: false, origin: 'root', retainedBy: { mainView: 1 } },
        c1: { id: 'c1', running: true, origin: 'subagent', parentId: 's1' },
      },
      phase: 'ready',
      projectionsBySession: {
        s1: {
          state: 'ready',
          values: {
            modelSelection: { lastUsed: null, next: rootNext },
            agentTeam: { enabled: true, tasks: [] },
            subagentCatalog: [{ id: 'c1', createdAt: 1, mode: 'continuable', name: 'scout-1', label: '探索' }],
          },
        },
        c1: {
          state: 'ready',
          values: {
            modelSelection: { lastUsed: null, next: childNext },
            agentTeam: { enabled: true, tasks: [] },
          },
        },
      },
    })
    const listState = createObservable<SessionListState>(makeScenarioList(rootSelection, childSelection))
    const rootSelect = vi.fn(async (selection: { provider: string; model: string; reasoningEffort?: string }) => {
      const next = { ...selection }
      rootDirState.set({ ...rootDirState.getSnapshot(), current: next })
      listState.set(makeScenarioList(next, childSelection))
      return { ok: true, value: undefined }
    })
    const sessionSelectModel = vi.fn(async (req: Record<string, unknown>) => ({ ok: true, value: req }))
    const subagentSelectModel = vi.fn(async (req: { childSessionId: string; provider: string; model: string; reasoningEffort?: string }) => {
      const next: ModelSelectionState = { provider: req.provider, model: req.model, reasoningEffort: req.reasoningEffort }
      childDirState.set({ ...childDirState.getSnapshot(), current: next })
      listState.set(makeScenarioList(rootDirState.getSnapshot().current ?? rootSelection, next))
      return { ok: true, value: req }
    })
    const sidebarMounted = createObservable<string | undefined>('s1')
    const harness = createHarness({
      services: {
        sessions: { list: listState },
        modelDirectories: {
          directoryFor: (sessionId: string) => {
            if (sessionId === 's1') {
              return { store: rootDirState, select: rootSelect, load: async () => rootDirState.getSnapshot() }
            }
            if (sessionId === 'c1') {
              // 子会话目录不提供 select → 提交回退 remote.subagents.selectModelByUser
              return { store: childDirState, load: async () => childDirState.getSnapshot() }
            }
            return null
          },
        },
        remote: {
          session: { selectModel: sessionSelectModel },
          subagents: { selectModelByUser: subagentSelectModel },
          agentTeams: { setEnabled: vi.fn(async () => ({ ok: true })) },
          $on: () => () => {},
        },
        sidebarRight: { mounted: sidebarMounted, openResource: vi.fn() },
        uiSession: { sessionStatus: createObservable(new Map()) },
      },
    })
    expect(harness.runtime.bridge.getActiveSessionId()).toBe('s1')
    expect(harness.runtime.bridge.getSnapshot().isSubagent).toBe(false)
    expect(harness.runtime.bridge.getSnapshot().subagents.map(item => item.id)).toEqual(['c1'])

    const Overlay = harness.component('shell.overlay', 'neon-glass-pet.overlay')
    const Slider = harness.component('conversation.input.left', 'neon-glass-pet.effort-slider')
    const Team = harness.component('conversation.input.left', 'neon-glass-pet.team-switch')
    render(<Overlay {...standardProps()} />)
    expect(screen.getAllByTestId('ngp-mini-pet')).toHaveLength(1)

    const listSnapshot = listState.getSnapshot()
    const projectionsFor = (sessionId: string): Record<string, unknown> => {
      const values = listSnapshot.projectionsBySession?.[sessionId]?.values ?? {}
      return { agentTeam: values.agentTeam, modelSelection: values.modelSelection }
    }
    const hookFor = (sessionId: string) => {
      const projections = projectionsFor(sessionId)
      return {
      useProjection: teamProps(
        projections.agentTeam as Record<string, unknown> | undefined,
        projections.modelSelection as Record<string, unknown> | undefined,
        {},
        {},
      ).useProjection,
      useSession: ((selector: (state: unknown) => unknown) => selector(
        sessionId === 'c1'
          ? { subagent: { address: { parentSessionId: 's1', childSessionId: 'c1', mode: 'continuable' } }, running: true }
          : { subagent: null, running: false },
      )) as SlotComponentProps['useSession'],
      useSessions: ((selector: (state: unknown) => unknown) => selector({ byId: listSnapshot.byId })) as SlotComponentProps['useSessions'],
      }
    }

    const rootSliderView = render(<Slider {...standardProps({ sessionId: 's1', ...hookFor('s1') })} />)
    const childSliderView = render(<Slider {...standardProps({ sessionId: 'c1', ...hookFor('c1') })} />)
    const rootTeamView = render(<Team {...standardProps({ sessionId: 's1', ...hookFor('s1') })} />)
    const childTeamView = render(<Team {...standardProps({ sessionId: 'c1', ...hookFor('c1') })} />)

    // 侧栏子会话挂载后：根 activeSessionId 与子宠物编队保持不变
    expect(harness.runtime.bridge.getActiveSessionId()).toBe('s1')
    expect(harness.runtime.bridge.getSnapshot().isSubagent).toBe(false)
    expect(harness.runtime.bridge.getSnapshot().subagents.map(item => item.id)).toEqual(['c1'])
    expect(screen.getAllByTestId('ngp-mini-pet')).toHaveLength(1)
    // 直接尝试用子会话 id 覆盖主视图也被拒绝
    act(() => {
      harness.runtime.setActiveSessionId('c1')
    })
    expect(harness.runtime.bridge.getActiveSessionId()).toBe('s1')

    // 根 Team 开关不被误锁；子会话 Team 开关只读「继承团队」
    const rootTeam = within(rootTeamView.container).getByTestId('ngp-team-switch')
    const childTeam = within(childTeamView.container).getByTestId('ngp-team-switch')
    expect(rootTeam.dataset.locked).toBe('false')
    expect(rootTeam.dataset.enabled).toBe('true')
    expect(childTeam.dataset.locked).toBe('true')
    expect(childTeam.textContent).toContain('继承团队')

    // 两个滑块各自读取本会话模型档位：根 medium(2)，子会话 high(3)
    const rootInput = within(rootSliderView.container).getByTestId('ngp-effort-range') as HTMLInputElement
    const childInput = within(childSliderView.container).getByTestId('ngp-effort-range') as HTMLInputElement
    expect(rootInput.value).toBe('2')
    expect(childInput.value).toBe('3')

    // 拖动子会话滑块：不影响主视图霓虹预览（仍为根会话 medium）
    fireEvent.input(childInput, { target: { value: '4' } })
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('medium')
    fireEvent.pointerUp(childInput)
    await flush()
    expect(subagentSelectModel).toHaveBeenCalledTimes(1)
    expect(subagentSelectModel).toHaveBeenCalledWith({
      childSessionId: 'c1',
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'max',
    })
    expect(sessionSelectModel).toHaveBeenCalledTimes(0)
    expect(rootSelect).toHaveBeenCalledTimes(0)
    // 根会话模型/目录/滑块完全不受影响
    expect(rootDirState.getSnapshot().current?.reasoningEffort).toBe('medium')
    expect(rootInput.value).toBe('2')
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('medium')
    expect(childInput.value).toBe('4')

    // 根滑块提交仍走根会话自己的目录选择
    fireEvent.input(rootInput, { target: { value: '3' } })
    fireEvent.pointerUp(rootInput)
    await flush()
    expect(rootSelect).toHaveBeenCalledTimes(1)
    expect(rootSelect).toHaveBeenCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'high',
    })
    expect(subagentSelectModel).toHaveBeenCalledTimes(1)
    expect(rootInput.value).toBe('3')
    harness.ctx.dispose()
  })
})

describe('P1-1 动态服务绑定（ctx.inject）', () => {
  it('apply 时缺失的可选服务在之后挂载会自动绑定，移除后解绑回退', () => {
    const h = createHarness({ dynamicInject: true, services: {} })
    expect(h.runtime.bridge.getActiveSessionId()).toBeNull()
    expect(h.runtime.bridge.getSnapshot().effort.supported).toBe(false)

    const listState = createObservable<SessionListState>({
      ids: ['s1'],
      byId: { s1: { id: 's1', running: false, retainedBy: { mainView: 1 } } },
      phase: 'ready',
      projectionsBySession: {
        s1: {
          state: 'ready',
          values: { modelSelection: { lastUsed: null, next: { provider: 'deepseek', model: 'reasoner', reasoningEffort: 'medium' } } },
        },
      },
    })
    const statuses = createObservable(new Map())
    const directoryState = createObservable<ModelDirectoryState>({
      current: { provider: 'deepseek', model: 'reasoner', reasoningEffort: 'medium' },
      groups: GROUPS,
      status: 'ready',
      failures: [],
    })

    // sessions 晚到 → 主视图会话立即可用
    h.setService('sessions', { list: listState })
    expect(h.runtime.bridge.getActiveSessionId()).toBe('s1')

    // sessionStatus 晚到 → running 订阅生效
    h.setService('uiSession:sessionStatus', statuses)
    statuses.set(new Map([['s1', { running: true }]]))
    expect(h.runtime.bridge.getSnapshot().running).toBe(true)

    // modelDirectories 晚到 → 自动绑定目录并解析推理档位
    h.setService('modelDirectories', {
      directoryFor: (sessionId: string) => (sessionId === 's1'
        ? { store: directoryState, load: async () => directoryState.getSnapshot() }
        : null),
    })
    expect(h.runtime.bridge.getSnapshot().effort.supported).toBe(true)
    expect(h.runtime.bridge.getSnapshot().effort.effortId).toBe('medium')

    // 移除 modelDirectories → 解绑并回退
    h.removeService('modelDirectories')
    expect(h.runtime.bridge.getSnapshot().effort.supported).toBe(false)

    // 移除 sessions 后无主视图来源 → activeSessionId 变空
    h.removeService('sessions')
    expect(h.runtime.bridge.getActiveSessionId()).toBeNull()

    // sidebarRight 晚到：立即读取 mounted 快照作为主视图
    h.setService('sidebarRight', { mounted: createObservable<string | undefined>('s1'), openResource: vi.fn() })
    expect(h.runtime.bridge.getActiveSessionId()).toBe('s1')

    // remote 晚到：事件订阅生效
    const handlers = new Map<string, (...args: unknown[]) => void>()
    h.setService('remote', {
      agentTeams: { setEnabled: vi.fn() },
      $on: (event: string, listener: (...args: unknown[]) => void) => {
        handlers.set(event, listener)
        return () => {
          handlers.delete(event)
        }
      },
    })
    handlers.get('api-session/error')?.('s1')
    expect(h.runtime.bridge.getSnapshot().errorTick).toBe(1)
    h.ctx.dispose()
  })
})
