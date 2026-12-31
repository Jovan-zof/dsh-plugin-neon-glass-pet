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
  pointerDown,
  pointerMove,
  pointerUp,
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
          defaultEffort: 'high',
          efforts: [
            { id: 'off', name: 'Off' },
            { id: 'low', name: 'Low' },
            { id: 'high', name: 'High' },
            { id: 'max', name: 'Max' },
          ],
        },
      },
      { id: 'chat', name: 'DeepSeek Chat' },
      {
        id: 'flash',
        name: 'DeepSeek Flash',
        reasoning: {
          defaultEffort: 'off',
          efforts: [
            { id: 'off', name: 'Off' },
            { id: 'low', name: 'Low' },
            { id: 'medium', name: 'Medium' },
          ],
        },
      },
      {
        id: 'solo',
        name: 'DeepSeek Solo',
        reasoning: { efforts: [{ id: 'off', name: 'Off' }] },
      },
    ],
  },
  {
    id: 'anthropic',
    name: 'Anthropic',
    models: [
      {
        id: 'claude',
        name: 'Claude Sonnet',
        reasoning: {
          defaultEffort: 'high',
          efforts: [
            { id: 'low', name: 'Low' },
            { id: 'high', name: 'High' },
            { id: 'max', name: 'Max' },
          ],
        },
      },
    ],
  },
]

type ModelKey = 'reasoner' | 'chat' | 'flash' | 'solo' | 'claude'

function selectionFor(model: ModelKey, effort?: string | null): ModelSelectionState {
  if (model === 'chat' || model === 'solo') return { provider: 'deepseek', model }
  if (model === 'claude') return { provider: 'anthropic', model, reasoningEffort: effort === undefined ? 'high' : effort }
  if (model === 'flash') return { provider: 'deepseek', model, reasoningEffort: effort === undefined ? 'low' : effort }
  return { provider: 'deepseek', model, reasoningEffort: effort === undefined ? 'high' : effort }
}

interface EnvOptions {
  model?: ModelKey
  effort?: string | null
  teamEnabled?: boolean
  lastUsed?: ModelSelectionState | null
  subagent?: boolean
  directoryHasSelect?: boolean
  omitConfigForms?: boolean
  openImpl?: 'openResource' | 'open'
  sidebarRight?: boolean
  /** DynamicMockCtx + 模拟真实 Cordis：remote.<ns> 未 inject 访问抛错；可按需预注册 remote:<ns> 命名空间服务。 */
  dynamic?: boolean
  namespaces?: Array<'agentTeams' | 'session' | 'subagents'>
}

function createNamespace(kind: 'agentTeams' | 'session' | 'subagents') {
  if (kind === 'agentTeams') {
    const calls: Array<[string, boolean]> = []
    const ns = {
      calls,
      setEnabled(this: unknown, sessionId: string, enabled: boolean): Promise<{ ok: true; value: undefined }> {
        if (this !== ns) throw new Error('remote:agentTeams this lost')
        calls.push([sessionId, enabled])
        return Promise.resolve({ ok: true, value: undefined })
      },
    }
    return ns
  }
  if (kind === 'session') {
    const calls: Array<Record<string, unknown>> = []
    const ns = {
      calls,
      selectModel(this: unknown, request: Record<string, unknown>): Promise<{ ok: true; value: unknown }> {
        if (this !== ns) throw new Error('remote:session this lost')
        calls.push(request)
        return Promise.resolve({ ok: true, value: request })
      },
    }
    return ns
  }
  const calls: Array<Record<string, unknown>> = []
  const ns = {
    calls,
    selectModelByUser(this: unknown, request: Record<string, unknown>): Promise<{ ok: true; value: unknown }> {
      if (this !== ns) throw new Error('remote:subagents this lost')
      calls.push(request)
      return Promise.resolve({ ok: true, value: request })
    },
  }
  return ns
}

type NamespaceMock = ReturnType<typeof createNamespace>

function createEnv(options: EnvOptions = {}) {
  const model = options.model ?? 'reasoner'
  const nextSelection: ModelSelectionState = selectionFor(model, options.effort)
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
  const remoteEvents: Array<{ event: string; listener: (...args: unknown[]) => void }> = []
  const remote: Record<string, unknown> = {
    session: { selectModel: sessionSelectModel },
    subagents: { selectModelByUser: subagentSelectModel },
    agentTeams: { setEnabled: agentTeamsSetEnabled },
    $on: (event: string, listener: (...args: unknown[]) => void) => {
      remoteEvents.push({ event, listener })
      return () => {}
    },
  }
  const namespaces: Partial<Record<'agentTeams' | 'session' | 'subagents', NamespaceMock>> = {}
  if (options.dynamic) {
    // 模拟真实 Cordis：直接访问 remote.<ns> 抛错（fiber 未 inject 对应 remote:<ns>）
    for (const key of ['agentTeams', 'session', 'subagents'] as const) {
      Object.defineProperty(remote, key, {
        configurable: true,
        enumerable: true,
        get() {
          throw new Error(`cannot get property "remote:${key}" without inject`)
        },
      })
    }
    for (const key of options.namespaces ?? []) {
      namespaces[key] = createNamespace(key)
    }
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
  if (options.dynamic) {
    for (const [key, ns] of Object.entries(namespaces)) services[`remote:${key}`] = ns
  }
  if (configForms) services.configForms = configForms
  if (options.sidebarRight) {
    services.sidebarRight = options.openImpl === 'open' ? { open } : { openResource }
  }

  const harness = createHarness({ services, dynamicInject: options.dynamic === true })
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
    remote,
    namespaces,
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

const TRACK_WIDTH = 106
function installTrackRect(track: Element, width = TRACK_WIDTH, left = 0): void {
  Object.defineProperty(track, 'getBoundingClientRect', {
    configurable: true,
    value: () => ({
      left,
      top: 0,
      width,
      height: 28,
      right: left + width,
      bottom: 28,
      x: left,
      y: 0,
      toJSON: () => ({}),
    }),
  })
}
/** 3 档滑块（low/high/max）第 index 档对应的 clientX（拖钮行程 14px..width-14px）。 */
function knobX(index: number, count = 3, width = TRACK_WIDTH): number {
  return 14 + (width - 28) * (count <= 1 ? 0 : index / (count - 1))
}
function renderSlider(env: ReturnType<typeof createEnv>) {
  const Slider = env.component('conversation.input.left', 'neon-glass-pet.effort-slider')
  const view = render(<Slider {...standardProps({ sessionId: 's1' })} />)
  const track = screen.getByTestId('ngp-effort-track')
  installTrackRect(track)
  return { view, track }
}

it('点击当前档位后原生切换仍驱动霓虹', () => {
  const env = createEnv()
  const { track } = renderSlider(env)
  fireEvent.pointerDown(track, { pointerId: 1, clientX: knobX(1) })
  fireEvent.pointerUp(track, { pointerId: 1, clientX: knobX(1) })
  expect(env.directorySelect).not.toHaveBeenCalled()
  expect(env.runtime.interaction.getSnapshot().effortPreviewTier).toBeNull()
  act(() => env.updateSelection({ ...env.directoryState.getSnapshot().current!, reasoningEffort: 'max' }))
  expect(env.runtime.effectiveTier()).toBe('max')
  env.ctx.dispose()
})

it('旧确认框不能关闭另一个会话的团队', () => {
  const env = createEnv()
  const Team = env.component('conversation.input.left', 'neon-glass-pet.team-switch')
  const props = teamProps({ enabled: true }, { lastUsed: {} }, {}, {})
  const view = render(<Team {...props} />)
  fireEvent.click(screen.getByTestId('ngp-team-switch'))
  expect(screen.getByRole('dialog')).toBeTruthy()
  view.rerender(<Team {...props} sessionId="s2" />)
  expect(screen.queryByRole('dialog')).toBeNull()
  expect(env.agentTeamsSetEnabled).not.toHaveBeenCalled()
  env.ctx.dispose()
})

it.each([false, 'rejected'])('默认设置失败 %s 不冒充会话切换失败', async failure => {
  const env = createEnv()
  if (failure === false) env.configSet.mockResolvedValueOnce(false)
  else env.configSet.mockRejectedValueOnce(new Error('save failed'))
  const Team = env.component('conversation.input.left', 'neon-glass-pet.team-switch')
  render(<Team {...teamProps({ enabled: false }, { lastUsed: null }, {}, {})} />)
  fireEvent.click(screen.getByTestId('ngp-team-switch'))
  await flush()
  expect(screen.getByRole('alert').textContent).toContain('当前会话已切换')
  expect(env.agentTeamsSetEnabled).toHaveBeenCalledTimes(1)
  env.ctx.dispose()
})

describe('Obsidian-Prism 推理滑块与模型切换', () => {
  it('过滤 off 档仅显示 low/high/max；拖动实时预览 0 RPC，松手提交一次并保留色板映射', async () => {
    const env = createEnv()
    const { track } = renderSlider(env)

    const slider = screen.getByTestId('ngp-effort-slider')
    expect(slider.textContent).toContain('推理')
    expect(screen.getByTestId('ngp-effort-value').textContent).toBe('High')
    expect(slider.dataset.tier).toBe('high')
    expect(slider.dataset.effort).toBe('high')
    expect(track.getAttribute('role')).toBe('slider')
    expect(track.getAttribute('tabindex')).toBe('0')
    expect(track.getAttribute('aria-valuemin')).toBe('0')
    expect(track.getAttribute('aria-valuemax')).toBe('2')
    expect(track.getAttribute('aria-valuenow')).toBe('1')
    expect(track.getAttribute('aria-valuetext')).toContain('High')
    expect(track.getAttribute('aria-valuetext')).toContain('下一轮请求生效')
    expect(track.getAttribute('title')).toContain('下一轮请求生效')

    // 刻度圆点：3 个（不含 off），已过档位（<=high）点亮
    const ticks = screen.getAllByTestId('ngp-effort-tick')
    expect(ticks).toHaveLength(3)
    expect(ticks.map(t => t.dataset.on)).toEqual(['true', 'true', 'false'])

    // 星野粒子 22 颗，数量随档位能量递增
    const stars = screen.getAllByTestId('ngp-effort-star')
    expect(stars).toHaveLength(22)
    const activeAtHigh = stars.filter(s => s.dataset.active === 'true').length
    expect(activeAtHigh).toBeGreaterThan(8)
    expect(activeAtHigh).toBeLessThan(22)
    expect(screen.getByTestId('ngp-effort-knob')).toBeTruthy()
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('high')

    // 迟滞吸附：从 high 稍微向右移动（x=60 → pct≈0.59 < 2/3）仍停 high，零 RPC
    pointerDown(track, knobX(1), 14)
    pointerMove(track, 60, 14)
    expect(slider.dataset.effort).toBe('high')
    expect(env.directorySelect).toHaveBeenCalledTimes(0)
    expect(env.sessionSelectModel).toHaveBeenCalledTimes(0)
    expect(env.subagentSelectModel).toHaveBeenCalledTimes(0)

    // 超过 1/3 行程（x=70）吸附到 max：霓虹实时变色变速，仍 0 RPC
    pointerMove(track, 70, 14)
    expect(slider.dataset.effort).toBe('max')
    expect(slider.dataset.tier).toBe('max')
    expect(screen.getByTestId('ngp-effort-value').textContent).toBe('Max')
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('max')
    expect(document.documentElement.style.getPropertyValue('--dsh-neon-color-1')).toBe('#f59e0b')
    expect(document.documentElement.style.getPropertyValue('--dsh-neon-speed')).toBe('0.85s')
    expect(stars.filter(s => s.dataset.active === 'true').length).toBe(22)
    expect(env.directorySelect).toHaveBeenCalledTimes(0)

    // 松手：恰好一次提交
    pointerUp(track, 70, 14)
    expect(env.directorySelect).toHaveBeenCalledTimes(1)
    expect(env.directorySelect).toHaveBeenCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'max',
    })
    await flush()
    expect(env.runtime.interaction.getSnapshot().effortPreviewTier).toBeNull()
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('max')

    // 再次 pointerup（无 pointerdown）不重复提交
    pointerUp(track, 70, 14)
    expect(env.directorySelect).toHaveBeenCalledTimes(1)

    // 键盘 ← 切回 high：立即预览并提交一次；松手提交语义不受影响
    fireEvent.keyDown(track, { key: 'ArrowLeft' })
    expect(env.directorySelect).toHaveBeenCalledTimes(2)
    expect(env.directorySelect).toHaveBeenLastCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'high',
    })
    await flush()
    expect(track.getAttribute('aria-valuenow')).toBe('1')

    // 键盘 Home / ArrowRight / End：low / high / max
    fireEvent.keyDown(track, { key: 'Home' })
    expect(env.directorySelect).toHaveBeenLastCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'low',
    })
    await flush()
    expect(screen.getByTestId('ngp-effort-slider').dataset.tier).toBe('low')
    expect(document.documentElement.style.getPropertyValue('--dsh-neon-color-1')).toBe('#34d399')
    expect(document.documentElement.style.getPropertyValue('--dsh-neon-speed')).toBe('4.8s')

    fireEvent.keyDown(track, { key: 'ArrowRight' })
    await flush()
    fireEvent.keyDown(track, { key: 'End' })
    await flush()
    expect(env.directorySelect).toHaveBeenCalledTimes(5)
    expect(env.directorySelect).toHaveBeenLastCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'max',
    })

    // 同档位重复键盘确认不重复提交
    fireEvent.keyDown(track, { key: 'End' })
    await flush()
    expect(env.directorySelect).toHaveBeenCalledTimes(5)
    env.ctx.dispose()
  })

  it('档位颜色映射：low→薄荷青、high→紫洋红、max→炽金虹彩（off 不再映射到 minimal）', () => {
    const env = createEnv({ model: 'reasoner', effort: 'high' })
    renderSlider(env)
    expect(document.documentElement.style.getPropertyValue('--dsh-neon-color-1')).toBe('#a855f7')
    act(() => env.runtime.setEffortPreview('low'))
    expect(document.documentElement.style.getPropertyValue('--dsh-neon-color-1')).toBe('#34d399')
    act(() => env.runtime.setEffortPreview('max'))
    expect(document.documentElement.style.getPropertyValue('--dsh-neon-color-1')).toBe('#f59e0b')
    env.ctx.dispose()
  })

  it('当前生效档位为 off 时定位到默认非 off 档；提交时提交实际选中的非 off 档', async () => {
    const env = createEnv({ model: 'reasoner', effort: 'off' })
    const { track } = renderSlider(env)
    const slider = screen.getByTestId('ngp-effort-slider')
    // defaultEffort = high → 定位 high（索引 1）
    expect(slider.dataset.effort).toBe('high')
    expect(screen.getByTestId('ngp-effort-value').textContent).toBe('High')
    // 拖到 max 提交 max（非 off）
    pointerDown(track, knobX(1), 14)
    pointerMove(track, 92, 14)
    pointerUp(track, 92, 14)
    await flush()
    expect(env.directorySelect).toHaveBeenCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'max',
    })
    env.ctx.dispose()
  })

  it('模型 defaultEffort 为 off 时取首个非 off 档；只有 off 档的模型渲染 Standard 只读胶囊', () => {
    const flash = createEnv({ model: 'flash', effort: null })
    const SliderF = flash.component('conversation.input.left', 'neon-glass-pet.effort-slider')
    const viewF = render(<SliderF {...standardProps({ sessionId: 's1' })} />)
    const track = screen.getByTestId('ngp-effort-track')
    expect(track.getAttribute('aria-valuemax')).toBe('1')
    expect(screen.getByTestId('ngp-effort-value').textContent).toBe('Low')
    expect(screen.getByTestId('ngp-effort-slider').dataset.effort).toBe('low')
    // 模型按钮仍可用
    expect((screen.getByTestId('ngp-model-button') as HTMLButtonElement).disabled).toBe(false)
    viewF.unmount()
    flash.ctx.dispose()

    // 仅 off 一个档位 → Standard 只读胶囊 + 模型按钮可用
    const solo = createEnv({ model: 'solo' })
    const SliderS = solo.component('conversation.input.left', 'neon-glass-pet.effort-slider')
    render(<SliderS {...standardProps({ sessionId: 's1' })} />)
    const pill = screen.getByTestId('ngp-effort-standard')
    expect(pill.textContent).toContain('Standard')
    expect(pill.dataset.readonly).toBe('true')
    expect(screen.queryByTestId('ngp-effort-track')).toBeNull()
    expect((screen.getByTestId('ngp-model-button') as HTMLButtonElement).disabled).toBe(false)
    solo.ctx.dispose()
  })

  it('模型不支持推理调节时渲染 Standard 胶囊，但模型按钮仍可切换到有档位的模型', async () => {
    const env = createEnv({ model: 'chat' })
    const Slider = env.component('conversation.input.left', 'neon-glass-pet.effort-slider')
    render(<Slider {...standardProps({ sessionId: 's1' })} />)
    expect(screen.getByTestId('ngp-effort-standard').textContent).toContain('Standard')
    expect(screen.queryByTestId('ngp-effort-track')).toBeNull()

    const btn = screen.getByTestId('ngp-model-button')
    expect(btn.textContent).toContain('DeepSeek Chat')
    fireEvent.click(btn)
    fireEvent.click(screen.getByTestId('ngp-model-item-deepseek-reasoner'))
    await flush()
    expect(env.directorySelect).toHaveBeenCalledTimes(1)
    expect(env.directorySelect).toHaveBeenLastCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'high',
    })
    // 投影追平后滑块恢复
    expect(screen.getByTestId('ngp-effort-track')).toBeTruthy()
    expect(screen.getByTestId('ngp-model-button').textContent).toContain('DeepSeek Reasoner')
    env.ctx.dispose()
  })

  it('模型菜单：portal 到 body、按 provider 分组列出全部模型、当前高亮打勾；切模型提交一次并取新模型默认档位', async () => {
    const env = createEnv()
    renderSlider(env)
    const btn = screen.getByTestId('ngp-model-button')
    expect(btn.getAttribute('aria-haspopup')).toBe('menu')
    expect(btn.getAttribute('aria-expanded')).toBe('false')
    expect(btn.textContent).toContain('DeepSeek Reasoner')

    fireEvent.click(btn)
    expect(btn.getAttribute('aria-expanded')).toBe('true')
    const menu = screen.getByTestId('ngp-model-menu')
    expect(menu.parentElement).toBe(document.body)
    // 2 个 provider 分组，共 5 个模型
    expect(within(menu).getAllByRole('menuitemradio')).toHaveLength(5)
    expect(menu.textContent).toContain('Anthropic')
    expect(menu.textContent).toContain('Claude Sonnet')
    const current = screen.getByTestId('ngp-model-item-deepseek-reasoner')
    expect(current.dataset.current).toBe('true')
    expect(current.textContent).toContain('✓')
    expect(screen.getByTestId('ngp-model-item-deepseek-chat').dataset.current).toBe('false')

    // 点击无推理档位模型：不传 reasoningEffort
    fireEvent.click(screen.getByTestId('ngp-model-item-deepseek-chat'))
    await flush()
    expect(screen.queryByTestId('ngp-model-menu')).toBeNull()
    expect(env.directorySelect).toHaveBeenCalledTimes(1)
    expect(env.directorySelect).toHaveBeenLastCalledWith({ provider: 'deepseek', model: 'chat' })
    expect(screen.getByTestId('ngp-effort-standard')).toBeTruthy()
    expect(screen.getByTestId('ngp-model-button').textContent).toContain('DeepSeek Chat')

    // 换到 anthropic/claude：defaultEffort=high
    fireEvent.click(screen.getByTestId('ngp-model-button'))
    fireEvent.click(screen.getByTestId('ngp-model-item-anthropic-claude'))
    await flush()
    expect(env.directorySelect).toHaveBeenLastCalledWith({
      provider: 'anthropic',
      model: 'claude',
      reasoningEffort: 'high',
    })
    expect(screen.getByTestId('ngp-effort-slider').dataset.effort).toBe('high')

    // 换到 flash（defaultEffort=off）：过滤 off 后取首个非 off 档 low
    fireEvent.click(screen.getByTestId('ngp-model-button'))
    fireEvent.click(screen.getByTestId('ngp-model-item-deepseek-flash'))
    await flush()
    expect(env.directorySelect).toHaveBeenLastCalledWith({
      provider: 'deepseek',
      model: 'flash',
      reasoningEffort: 'low',
    })
    expect(env.directorySelect).toHaveBeenCalledTimes(3)
    env.ctx.dispose()
  })

  it('模型菜单支持 Esc / 外部点击关闭与键盘上下+回车选择；点击当前模型不重复提交', async () => {
    const env = createEnv()
    renderSlider(env)
    const btn = screen.getByTestId('ngp-model-button')

    fireEvent.click(btn)
    expect(screen.getByTestId('ngp-model-menu')).toBeTruthy()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByTestId('ngp-model-menu')).toBeNull()

    fireEvent.click(btn)
    expect(screen.getByTestId('ngp-model-menu')).toBeTruthy()
    fireEvent.pointerDown(document.body)
    expect(screen.queryByTestId('ngp-model-menu')).toBeNull()

    // 键盘：当前 reasoner（索引 0）→ ArrowDown 到 chat（索引 1）→ Enter
    fireEvent.click(btn)
    fireEvent.keyDown(document, { key: 'ArrowDown' })
    expect(screen.getByTestId('ngp-model-item-deepseek-chat').dataset.active).toBe('true')
    fireEvent.keyDown(document, { key: 'Enter' })
    await flush()
    expect(env.directorySelect).toHaveBeenCalledTimes(1)
    expect(env.directorySelect).toHaveBeenLastCalledWith({ provider: 'deepseek', model: 'chat' })

    // 点击当前模型：不提交，仅关闭菜单
    fireEvent.click(screen.getByTestId('ngp-model-button'))
    fireEvent.click(screen.getByTestId('ngp-model-item-deepseek-chat'))
    await flush()
    expect(env.directorySelect).toHaveBeenCalledTimes(1)
    env.ctx.dispose()
  })

  it('模型切换失败：控件旁显示错误并允许重试，成功后自动清除', async () => {
    const env = createEnv()
    env.directorySelect.mockResolvedValueOnce({ ok: false, error: { code: 'err', message: 'boom' } })
    renderSlider(env)
    fireEvent.click(screen.getByTestId('ngp-model-button'))
    fireEvent.click(screen.getByTestId('ngp-model-item-anthropic-claude'))
    await flush()
    expect(env.directorySelect).toHaveBeenCalledTimes(1)
    const error = screen.getByTestId('ngp-effort-error')
    expect(error.textContent).toContain('切换模型失败')
    // 失败回滚：仍停留在原模型
    expect(screen.getByTestId('ngp-model-button').textContent).toContain('DeepSeek Reasoner')
    expect(screen.getByTestId('ngp-effort-slider').dataset.effort).toBe('high')

    // 重试同一模型成功，错误提示清除
    fireEvent.click(screen.getByTestId('ngp-model-button'))
    fireEvent.click(screen.getByTestId('ngp-model-item-anthropic-claude'))
    await flush()
    expect(env.directorySelect).toHaveBeenCalledTimes(2)
    expect(screen.queryByTestId('ngp-effort-error')).toBeNull()
    expect(screen.getByTestId('ngp-model-button').textContent).toContain('Claude Sonnet')
    env.ctx.dispose()
  })

  it('无 directory.select 时回退命名空间服务 remote:session / 子会话 remote:subagents（保留 this）', async () => {
    // 根会话（无 ctx.inject 的最小桩 + remote.session 回退）
    const env = createEnv({ directoryHasSelect: false })
    const { view, track } = renderSlider(env)
    pointerDown(track, knobX(1), 14)
    pointerMove(track, 70, 14)
    pointerUp(track, 70, 14)
    await flush()
    expect(env.sessionSelectModel).toHaveBeenCalledTimes(1)
    expect(env.sessionSelectModel).toHaveBeenCalledWith({
      sessionId: 's1',
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'max',
    })
    expect(env.subagentSelectModel).toHaveBeenCalledTimes(0)
    view.unmount()
    env.ctx.dispose()

    // 子会话：走 remote:subagents 命名空间服务（动态 inject，未 inject 访问 remote.subagents 会抛错）
    const childNsEnv = createEnv({
      directoryHasSelect: false,
      subagent: true,
      dynamic: true,
      namespaces: ['subagents', 'session'],
    })
    const ChildSlider = childNsEnv.component('conversation.input.left', 'neon-glass-pet.effort-slider')
    render(<ChildSlider {...standardProps({ sessionId: 's1' })} />)
    const childTrack = screen.getByTestId('ngp-effort-track')
    installTrackRect(childTrack)
    pointerDown(childTrack, knobX(1), 14)
    pointerMove(childTrack, 92, 14)
    pointerUp(childTrack, 92, 14)
    await flush()
    const childNs = childNsEnv.namespaces.subagents as Extract<NamespaceMock, { selectModelByUser: unknown }>
    expect(childNs.calls).toHaveLength(1)
    expect(childNs.calls[0]).toEqual({
      childSessionId: 's1',
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'max',
    })
    expect((childNsEnv.namespaces.session as { calls: unknown[] }).calls).toHaveLength(0)
    childNsEnv.ctx.dispose()
  })
})

describe('推理提交失败与重试（内联错误，不再用宠物气泡）', () => {
  it('directory.select 返回 ok:false：预览/霓虹回退并在控件旁显示错误，可重试同一档位', async () => {
    const env = createEnv()
    env.directorySelect.mockResolvedValueOnce({ ok: false, error: { code: 'err', message: 'boom' } })
    const { track } = renderSlider(env)
    pointerDown(track, knobX(1), 14)
    pointerMove(track, 70, 14)
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('max')
    pointerUp(track, 70, 14)
    await flush()

    expect(env.directorySelect).toHaveBeenCalledTimes(1)
    expect(env.directorySelect).toHaveBeenLastCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'max',
    })
    // 失败：滑块回退到生效档位 high，霓虹回退，控件旁显示错误
    expect(screen.getByTestId('ngp-effort-slider').dataset.effort).toBe('high')
    expect(track.getAttribute('aria-valuenow')).toBe('1')
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('high')
    expect(env.runtime.interaction.getSnapshot().effortPreviewTier).toBeNull()
    const error = screen.getByTestId('ngp-effort-error')
    expect(error.textContent).toContain('切换推理等级失败')
    expect(screen.queryByTestId('ngp-bubble')).toBeNull()
    expect('bubble' in env.runtime.interaction.getSnapshot()).toBe(false)

    // 允许重试同一档位 max
    pointerDown(track, knobX(1), 14)
    pointerMove(track, 70, 14)
    pointerUp(track, 70, 14)
    await flush()
    expect(env.directorySelect).toHaveBeenCalledTimes(2)
    expect(env.directorySelect).toHaveBeenLastCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'max',
    })
    expect(screen.queryByTestId('ngp-effort-error')).toBeNull()
    expect(screen.getByTestId('ngp-effort-slider').dataset.effort).toBe('max')
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('max')
    env.ctx.dispose()
  })

  it('remote:session 命名空间返回 ok:false：同样回退并可重试', async () => {
    const env = createEnv({ directoryHasSelect: false, dynamic: true, namespaces: ['session'] })
    const sessionNs = env.namespaces.session as Extract<NamespaceMock, { selectModel: unknown }>
    const original = sessionNs.selectModel
    let failOnce = true
    ;(sessionNs as unknown as Record<string, unknown>).selectModel = function (this: unknown, request: Record<string, unknown>) {
      if (this !== sessionNs) throw new Error('remote:session this lost')
      sessionNs.calls.push(request)
      if (failOnce) {
        failOnce = false
        return Promise.resolve({ ok: false, error: { code: 'err', message: 'boom' } })
      }
      return Promise.resolve({ ok: true, value: request })
    }
    void original
    const { track } = renderSlider(env)
    pointerDown(track, knobX(1), 14)
    pointerMove(track, 70, 14)
    pointerUp(track, 70, 14)
    await flush()
    expect(sessionNs.calls).toHaveLength(1)
    expect(screen.getByTestId('ngp-effort-error').textContent).toContain('切换推理等级失败')
    expect(screen.getByTestId('ngp-effort-slider').dataset.effort).toBe('high')
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('high')

    pointerDown(track, knobX(1), 14)
    pointerMove(track, 70, 14)
    pointerUp(track, 70, 14)
    await flush()
    expect(sessionNs.calls).toHaveLength(2)
    expect(sessionNs.calls[1]).toEqual({
      sessionId: 's1',
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'max',
    })
    expect(screen.queryByTestId('ngp-effort-error')).toBeNull()
    env.ctx.dispose()
  })
})

describe('智能体团队协作开关（AgentTeamSwitch）', () => {
  it('关闭 → 开启：一键直开（无 inject 测试桩回退 remote.agentTeams），调用 setEnabled(sessionId, true) 并同步默认值', async () => {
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
    expect(screen.queryByTestId('ngp-team-error')).toBeNull()
    env.ctx.dispose()
  })

  it('已发过请求的会话（lastUsed !== null）关闭时先弹 Portal 二次确认，取消不关闭，确认后 setEnabled(false) 恰好一次', async () => {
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
    // 确认框通过 Portal 挂载到 document.body；不再复用半透明 .ngp-panel
    expect(dialog.parentElement?.parentElement).toBe(document.body)
    expect(dialog.classList.contains('ngp-modal')).toBe(true)
    expect(dialog.classList.contains('ngp-panel')).toBe(false)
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

  it('真实 Cordis 语义：未绑定 remote:agentTeams 时访问 remote.agentTeams 抛错 → 返回 ok:false 并显示失败提示；晚到绑定后成功（保留命名空间 this）', async () => {
    const env = createEnv({ dynamic: true, teamEnabled: false })
    // 未注册 remote:agentTeams：remote.agentTeams 访问抛 cannot get property ... without inject
    const failed = await env.runtime.setTeamEnabled('s1', true)
    expect(failed.ok).toBe(false)
    expect(failed.error).toBeInstanceOf(Error)
    expect(String((failed.error as Error).message)).toContain('without inject')

    const Team = env.component('conversation.input.left', 'neon-glass-pet.team-switch')
    const firstView = render(
      <Team
        {...teamProps(
          { enabled: false, tasks: [] },
          { lastUsed: null, next: null },
          { subagent: null, running: false },
          { byId: { s1: { origin: 'root' } } },
        )}
      />,
    )
    fireEvent.click(screen.getByTestId('ngp-team-switch'))
    await flush()
    const errorEl = screen.getByTestId('ngp-team-error')
    expect(errorEl.textContent).toContain('切换智能体团队协作失败')
    expect(env.configSet).toHaveBeenCalledTimes(0)

    // 命名空间服务晚到 → ctx.inject(['remote','remote:agentTeams']) 自动绑定
    const ns = createNamespace('agentTeams') as Extract<NamespaceMock, { setEnabled: unknown }>
    act(() => {
      env.setService('remote:agentTeams', ns)
    })
    fireEvent.click(screen.getByTestId('ngp-team-switch'))
    await flush()
    expect(ns.calls).toEqual([['s1', true]])
    expect(env.configSet).toHaveBeenCalledWith('defaultEnabled', true)
    expect(screen.queryByTestId('ngp-team-error')).toBeNull()
    firstView.unmount()

    // 确认关闭流程：setEnabled(id, false) 恰好一次（同样经命名空间服务）
    const nsEnv = createEnv({ dynamic: true, teamEnabled: true, namespaces: ['agentTeams'], lastUsed: { provider: 'deepseek', model: 'reasoner' } })
    const ns2 = nsEnv.namespaces.agentTeams as Extract<NamespaceMock, { setEnabled: unknown }>
    const Team2 = nsEnv.component('conversation.input.left', 'neon-glass-pet.team-switch')
    render(
      <Team2
        {...teamProps(
          { enabled: true, tasks: [] },
          { lastUsed: { provider: 'deepseek', model: 'reasoner' }, next: null },
          { subagent: null, running: false },
          { byId: { s1: { origin: 'root' } } },
        )}
      />,
    )
    fireEvent.click(screen.getByTestId('ngp-team-switch'))
    fireEvent.click(screen.getByTestId('ngp-team-confirm-ok'))
    await flush()
    expect(ns2.calls).toEqual([['s1', false]])
    expect(nsEnv.configSet).toHaveBeenCalledWith('defaultEnabled', false)
    expect(screen.queryByTestId('ngp-team-error')).toBeNull()
    nsEnv.ctx.dispose()
    env.ctx.dispose()
  })

  it('命名空间服务不可用且返回 ok:false 时显示失败提示（不静默成功）', async () => {
    const env = createEnv({ dynamic: true, teamEnabled: false, namespaces: ['agentTeams'] })
    const ns = env.namespaces.agentTeams as Extract<NamespaceMock, { setEnabled: unknown }>
    ;(ns as unknown as Record<string, unknown>).setEnabled = function () {
      return Promise.resolve({ ok: false, error: { code: 'denied', message: 'denied' } })
    }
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
    fireEvent.click(screen.getByTestId('ngp-team-switch'))
    await flush()
    expect(screen.getByTestId('ngp-team-error').textContent).toContain('切换智能体团队协作失败')
    expect(env.configSet).toHaveBeenCalledTimes(0)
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

describe('确认关闭弹窗：不透明实色卡片 + 深色蒙层（matte/liquid/solid × light/dark 6 组合）', () => {
  it('CSS 规则显式给出不透明背景与高对比文字；6 种组合下计算样式均为不透明实色', () => {
    const env = createHarness({ services: {} })
    const css = document.getElementById('dsh-ngp-style-ui')?.textContent ?? ''
    expect(css).toContain('html[data-ngp-material][data-ngp-scheme="dark"] .ngp-modal')
    expect(css).toContain('html[data-ngp-material][data-ngp-scheme="light"] .ngp-modal')
    expect(css).toContain('backdrop-filter: none')

    const backdrop = document.createElement('div')
    backdrop.className = 'ngp-modal-backdrop'
    const modal = document.createElement('div')
    modal.className = 'ngp-modal'
    const warn = document.createElement('p')
    warn.className = 'ngp-modal-warn'
    modal.appendChild(warn)
    backdrop.appendChild(modal)
    document.body.appendChild(backdrop)
    const root = document.documentElement
    const parseRgb = (value: string): { r: number; g: number; b: number; a: number } | null => {
      const m = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)/i.exec(value)
      if (!m) return null
      return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: m[4] === undefined ? 1 : Number(m[4]) }
    }
    for (const material of ['matte', 'liquid', 'solid'] as const) {
      for (const scheme of ['light', 'dark'] as const) {
        root.setAttribute('data-ngp-material', material)
        root.setAttribute('data-ngp-scheme', scheme)
        const modalStyle = window.getComputedStyle(modal)
        const bg = parseRgb(modalStyle.backgroundColor)
        expect(bg, `${material}/${scheme} modal bg`).not.toBeNull()
        expect(bg!.a).toBe(1)
        const color = parseRgb(modalStyle.color)
        expect(color, `${material}/${scheme} modal color`).not.toBeNull()
        expect(color!.a).toBe(1)
        if (scheme === 'dark') {
          expect([bg!.r, bg!.g, bg!.b]).toEqual([15, 23, 42])
          expect([color!.r, color!.g, color!.b]).toEqual([241, 245, 249])
        } else {
          expect([bg!.r, bg!.g, bg!.b]).toEqual([255, 255, 255])
          expect([color!.r, color!.g, color!.b]).toEqual([15, 23, 42])
        }
        // 蒙层足够深
        const backdropStyle = window.getComputedStyle(backdrop)
        const back = parseRgb(backdropStyle.backgroundColor)
        expect(back, `${material}/${scheme} backdrop`).not.toBeNull()
        if (scheme === 'dark') {
          expect(back!.a).toBeGreaterThanOrEqual(0.6)
          expect([back!.r, back!.g, back!.b]).toEqual([2, 6, 23])
        } else {
          expect(back!.a).toBeGreaterThanOrEqual(0.45)
        }
        // 警告块文字高对比可读（暗色浅黄 / 亮色深棕）
        const warnStyle = window.getComputedStyle(warn)
        const warnColor = parseRgb(warnStyle.color)
        expect(warnColor, `${material}/${scheme} warn color`).not.toBeNull()
        if (scheme === 'dark') {
          expect(warnColor!.r).toBeGreaterThan(200)
        } else {
          expect(warnColor!.r).toBeLessThan(170)
        }
        expect(!modalStyle.backdropFilter || modalStyle.backdropFilter === 'none').toBe(true)
      }
    }
    backdrop.remove()
    root.removeAttribute('data-ngp-material')
    root.removeAttribute('data-ngp-scheme')
    env.ctx.dispose()
  })

  it('模型菜单与溢出名单等 portal 浮层使用高不透明度背景', () => {
    const env = createHarness({ services: {} })
    const css = document.getElementById('dsh-ngp-style-ui')?.textContent ?? ''
    expect(css).toMatch(/\.ngp-panel\s*\{[^}]*background:\s*#0f172a/)
    expect(css).toMatch(/html\[data-ngp-scheme="light"\]\s+\.ngp-panel\s*\{[^}]*background:\s*#ffffff/)
    expect(css).not.toMatch(/\.ngp-panel\s*\{[^}]*backdrop-filter/)
    // 滑块 reduced-motion 降级：暂停星点/扫光动画与过渡
    expect(css).toContain('@media (prefers-reduced-motion: reduce)')
    expect(css).toMatch(/@media \(prefers-reduced-motion: reduce\) \{[\s\S]*\.ngp-effort-star/)
    env.ctx.dispose()
  })
})

describe('顶栏外观快捷菜单（SkinHeaderMenu）', () => {
  it('材质、霓虹、极光、物种、Shiny 与隐藏/召唤生效；已移除归位与气泡静音', () => {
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

    fireEvent.click(screen.getByTestId('ngp-species-cat'))
    expect(env.runtime.preferences.get().petSpecies).toBe('cat')
    fireEvent.click(screen.getByTestId('ngp-species-otter'))
    expect(env.runtime.preferences.get().petSpecies).toBe('otter')

    // 已移除：归位 / 气泡静音
    expect(screen.queryByTestId('ngp-toggle-mute')).toBeNull()
    expect(screen.queryByTestId('ngp-reset-placement')).toBeNull()
    expect(menu.textContent).not.toContain('静音')
    expect(menu.textContent).not.toContain('归位')

    // 隐藏 / 召唤
    const togglePet = screen.getByTestId('ngp-toggle-pet')
    expect(togglePet.textContent).toContain('隐藏宠物')
    fireEvent.click(togglePet)
    expect(env.runtime.preferences.get().petEnabled).toBe(false)
    expect(screen.getByTestId('ngp-toggle-pet').textContent).toContain('召唤宠物')
    fireEvent.click(screen.getByTestId('ngp-toggle-pet'))
    expect(env.runtime.preferences.get().petEnabled).toBe(true)

    // 偏好已持久化到 localStorage，且不再包含 muteBubbles / petPlacement / nickname
    const raw = JSON.parse(window.localStorage.getItem('dsh-ngp:preferences:v1') ?? '{}') as Record<string, unknown>
    expect(raw.material).toBe('matte')
    expect(raw.petSpecies).toBe('otter')
    expect(raw.shiny).toBe(true)
    expect('muteBubbles' in raw).toBe(false)
    expect('petPlacement' in raw).toBe(false)
    expect('nickname' in raw).toBe(false)

    // Escape 关闭菜单
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(screen.queryByTestId('ngp-header-menu')).toBeNull()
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

  it('侧栏子会话挂载 slider/team 不覆盖根 activeSessionId；子会话提交走 subagents 且不影响根模型', async () => {
    const rootSelection: ModelSelectionState = { provider: 'deepseek', model: 'reasoner', reasoningEffort: 'high' }
    const childSelection: ModelSelectionState = { provider: 'deepseek', model: 'reasoner', reasoningEffort: 'max' }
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

    // 两个滑块各自读取本会话模型档位：根 high(1)，子会话 max(2)；均不含 off
    const rootTrack = within(rootSliderView.container).getByTestId('ngp-effort-track')
    const childTrack = within(childSliderView.container).getByTestId('ngp-effort-track')
    installTrackRect(rootTrack)
    installTrackRect(childTrack)
    expect(rootTrack.getAttribute('aria-valuenow')).toBe('1')
    expect(childTrack.getAttribute('aria-valuenow')).toBe('2')

    // 拖动子会话滑块：不影响主视图霓虹预览（仍为根会话 high）
    pointerDown(childTrack, knobX(2), 14)
    pointerMove(childTrack, knobX(1), 14) // 2 → 1（high）
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('high')
    pointerUp(childTrack, knobX(1), 14)
    await flush()
    expect(subagentSelectModel).toHaveBeenCalledTimes(1)
    expect(subagentSelectModel).toHaveBeenCalledWith({
      childSessionId: 'c1',
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'high',
    })
    expect(sessionSelectModel).toHaveBeenCalledTimes(0)
    expect(rootSelect).toHaveBeenCalledTimes(0)
    // 根会话模型/目录/滑块完全不受影响
    expect(rootDirState.getSnapshot().current?.reasoningEffort).toBe('high')
    expect(rootTrack.getAttribute('aria-valuenow')).toBe('1')
    expect(document.documentElement.getAttribute('data-ngp-neon-tier')).toBe('high')
    expect(childTrack.getAttribute('aria-valuenow')).toBe('1')

    // 根滑块提交仍走根会话自己的目录选择
    pointerDown(rootTrack, knobX(1), 14)
    pointerMove(rootTrack, 30, 14) // 1 → 0（low）
    pointerUp(rootTrack, 30, 14)
    await flush()
    expect(rootSelect).toHaveBeenCalledTimes(1)
    expect(rootSelect).toHaveBeenCalledWith({
      provider: 'deepseek',
      model: 'reasoner',
      reasoningEffort: 'low',
    })
    expect(subagentSelectModel).toHaveBeenCalledTimes(1)
    expect(rootTrack.getAttribute('aria-valuenow')).toBe('0')

    // 子会话模型按钮：按自身 props.sessionId('c1') 走 subagents 通道切换模型，不污染根会话
    const childModelBtn = within(childSliderView.container).getByTestId('ngp-model-button')
    fireEvent.click(childModelBtn)
    fireEvent.click(screen.getByTestId('ngp-model-item-anthropic-claude'))
    await flush()
    expect(subagentSelectModel).toHaveBeenCalledTimes(2)
    expect(subagentSelectModel).toHaveBeenLastCalledWith({
      childSessionId: 'c1',
      provider: 'anthropic',
      model: 'claude',
      reasoningEffort: 'high',
    })
    expect(rootSelect).toHaveBeenCalledTimes(1)
    expect(sessionSelectModel).toHaveBeenCalledTimes(0)
    // 根会话模型仍为 low（reasoner），子会话已切到 claude
    expect(rootDirState.getSnapshot().current?.model).toBe('reasoner')
    expect(rootDirState.getSnapshot().current?.reasoningEffort).toBe('low')
    expect(childDirState.getSnapshot().current?.model).toBe('claude')
    expect(within(childSliderView.container).getByTestId('ngp-model-button').textContent).toContain('Claude Sonnet')
    harness.ctx.dispose()
  })
})

describe('P1-1 动态服务绑定（ctx.inject）', () => {
  it('apply 时缺失的可选服务在之后挂载会自动绑定，移除后解绑回退；remote:<ns> 命名空间晚到自动绑定', () => {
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
          values: { modelSelection: { lastUsed: null, next: { provider: 'deepseek', model: 'reasoner', reasoningEffort: 'high' } } },
        },
      },
    })
    const statuses = createObservable(new Map())
    const directoryState = createObservable<ModelDirectoryState>({
      current: { provider: 'deepseek', model: 'reasoner', reasoningEffort: 'high' },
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
    expect(h.runtime.bridge.getSnapshot().effort.effortId).toBe('high')

    // 移除 modelDirectories → 解绑并回退
    h.removeService('modelDirectories')
    expect(h.runtime.bridge.getSnapshot().effort.supported).toBe(false)

    // 移除 sessions 后无主视图来源 → activeSessionId 变空
    h.removeService('sessions')
    expect(h.runtime.bridge.getActiveSessionId()).toBeNull()

    // sidebarRight 晚到：立即读取 mounted 快照作为主视图
    h.setService('sidebarRight', { mounted: createObservable<string | undefined>('s1'), openResource: vi.fn() })
    expect(h.runtime.bridge.getActiveSessionId()).toBe('s1')

    // remote 晚到：事件订阅生效（$on 仍走 remote 服务）
    const handlers = new Map<string, (...args: unknown[]) => void>()
    const ns = createNamespace('agentTeams')
    const remote: Record<string, unknown> = {
      $on: (event: string, listener: (...args: unknown[]) => void) => {
        handlers.set(event, listener)
        return () => {
          handlers.delete(event)
        }
      },
    }
    Object.defineProperty(remote, 'agentTeams', {
      configurable: true,
      get() {
        throw new Error('cannot get property "remote:agentTeams" without inject')
      },
    })
    h.setService('remote', remote)
    handlers.get('api-session/error')?.('s1')
    expect(h.runtime.bridge.getSnapshot().errorTick).toBe(1)

    // 命名空间服务尚未挂载：setTeamEnabled 返回 ok:false（不再静默成功）
    return (async () => {
      const before = await h.runtime.setTeamEnabled('s1', true)
      expect(before.ok).toBe(false)
      // remote:agentTeams 晚到 → 自动绑定并成功调用
      act(() => {
        h.setService('remote:agentTeams', ns)
      })
      const after = await h.runtime.setTeamEnabled('s1', true)
      expect(after.ok).toBe(true)
      expect(ns.calls).toEqual([['s1', true]])
      // 服务移除 → 解绑；再次调用失败
      act(() => {
        h.removeService('remote:agentTeams')
      })
      const removed = await h.runtime.setTeamEnabled('s1', false)
      expect(removed.ok).toBe(false)
      h.ctx.dispose()
    })()
  })
})
