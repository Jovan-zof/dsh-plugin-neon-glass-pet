import type {
  AgentTeamProjection,
  AgentTeamsNamespace,
  DshClientContext,
  ModelDirectoryHandle,
  ModelDirectoryState,
  ModelDirectoriesService,
  ModelProviderGroup,
  ModelSelectionProjection,
  ModelSelectionState,
  ReasoningEffortTier,
  RemoteService,
  SessionListState,
  SessionRemoteNamespace,
  SessionProjectionMap,
  SessionProjectionSnapshot,
  SessionStatusEntry,
  SessionStatusSnapshot,
  SessionSummary,
  SessionsService,
  SidebarRightService,
  SubagentCatalogItem,
  SubagentPetInput,
  SubagentsRemoteNamespace,
  TeamTaskView,
} from '../../shared/types'
import { tierForEffort } from '../theme/neon-controller'
import { bindOptionalService, bindRemoteNamespace } from './inject'
import { Store } from './store'

/** 推理滑块使用的模型档位视图。 */
export interface EffortView {
  supported: boolean
  provider: string | null
  model: string | null
  modelName: string | null
  effortId: string | null
  defaultEffort: string | null
  efforts: ReadonlyArray<{ id: string; name: string; description?: string }>
  tier: ReasoningEffortTier
  label: string
}

export interface TeamView {
  available: boolean
  enabled: boolean
  tasks: TeamTaskView[]
}

/** 会话作用域组件通过 DSH 标准 hooks 上报的实时信号（可缺省）。 */
export interface LiveSessionSignal {
  running?: boolean
  hasError?: boolean
  isSubagent?: boolean
  turnDraft?: string
  /** Chat 探测得到的信号：'' | 'streaming' | `tool:<name>` */
  chatSignal?: string
}

export interface SessionBridgeState {
  activeSessionId: string | null
  running: boolean
  error: boolean
  /** 每次 `api-session/error` 事件自增，供 Runtime 触发瞬时 error 状态。 */
  errorTick: number
  isSubagent: boolean
  effort: EffortView
  team: TeamView
  modelSelection: ModelSelectionProjection | null
  subagents: SubagentPetInput[]
  toolActive: boolean
  toolName: string
  streaming: boolean
  thinking: boolean
  turnDraft: string
}

export const EMPTY_EFFORT: EffortView = {
  supported: false,
  provider: null,
  model: null,
  modelName: null,
  effortId: null,
  defaultEffort: null,
  efforts: [],
  tier: 'minimal',
  label: 'Standard',
}

interface StatusServiceLike {
  getSnapshot?: () => SessionStatusSnapshot
  subscribe?: (listener: () => void) => (() => void) | void
}

function getService<T>(ctx: DshClientContext, name: string): T | undefined {
  try {
    return ctx.get?.<T>(name)
  } catch {
    return undefined
  }
}

/** 把命名空间对象的方法包成保留 `this` 的调用闭包（只暴露实际存在的方法）。 */
function bindNamespaceMethod(
  namespace: object,
  method: string,
): ((...args: unknown[]) => unknown) | null {
  let available = false
  try {
    available = typeof (namespace as Record<string, unknown>)[method] === 'function'
  } catch {
    available = false
  }
  if (!available) return null
  return (...args: unknown[]): unknown => {
    const target = namespace as Record<string, unknown>
    const fn = target[method]
    if (typeof fn !== 'function') {
      throw new Error(`remote namespace method unavailable: ${method}`)
    }
    return (fn as (...a: unknown[]) => unknown).apply(target, args)
  }
}

/** 安全判断一个可能抛错（未 inject）的属性访问结果是否为函数。 */
function safeIsFunction(access: () => unknown): boolean {
  try {
    return typeof access() === 'function'
  } catch {
    return false
  }
}

export function readStatusEntry(
  statuses: SessionStatusSnapshot | undefined,
  sessionId: string | null,
): SessionStatusEntry | undefined {
  if (!statuses || !sessionId) return undefined
  try {
    const maybeMap = statuses as unknown as { get?: (key: string) => SessionStatusEntry | undefined }
    if (typeof maybeMap.get === 'function') return maybeMap.get(sessionId)
    return (statuses as Record<string, SessionStatusEntry>)[sessionId]
  } catch {
    return undefined
  }
}

/** 把 subagentCatalog 投影（数组 / {items} / 字典）统一成数组。 */
export function extractSubagentCatalog(raw: unknown): SubagentCatalogItem[] {
  if (!raw) return []
  if (Array.isArray(raw)) return raw.filter((item): item is SubagentCatalogItem => !!item && typeof item === 'object' && typeof (item as SubagentCatalogItem).id === 'string')
  if (typeof raw === 'object') {
    const obj = raw as { items?: unknown; [key: string]: unknown }
    if (Array.isArray(obj.items)) return extractSubagentCatalog(obj.items)
    return Object.entries(obj)
      .filter(([, value]) => !!value && typeof value === 'object')
      .map(([key, value]) => ({ id: key, ...(value as Record<string, unknown>) })) as SubagentCatalogItem[]
  }
  return []
}

function normalizeSubagentStatus(raw: unknown): SubagentPetInput['status'] | undefined {
  if (raw === 'running' || raw === 'done' || raw === 'error' || raw === 'attention' || raw === 'idle') return raw
  if (raw === 'completed' || raw === 'complete') return 'done'
  if (raw === 'failed') return 'error'
  return undefined
}

function shortId(id: string): string {
  const clean = id.replace(/^child[-_:]/i, '')
  return clean.length > 10 ? `${clean.slice(0, 8)}…` : clean
}

function matchTaskForChild(
  tasks: TeamTaskView[],
  childId: string,
  childName: string | undefined,
): TeamTaskView | null {
  if (tasks.length === 0) return null
  const matches = tasks.filter((task) => {
    if (task.status === 'deleted') return false
    if (task.ownerId && task.ownerId === childId) return true
    return !!task.ownerName && !!childName && task.ownerName === childName
  })
  if (matches.length === 0) return null
  return matches.find(task => task.status !== 'completed') ?? matches[0] ?? null
}

export function pickSelection(projection: ModelSelectionProjection | null | undefined): ModelSelectionState | null {
  if (!projection) return null
  const candidate = projection.next ?? projection.lastUsed ?? null
  return candidate && typeof candidate === 'object' ? candidate : null
}

/** 合并多个来源的模型目录分组（优先取第一个非空）。 */
export function pickModelGroups(
  ...sources: Array<readonly ModelProviderGroup[] | undefined | null>
): readonly ModelProviderGroup[] {
  for (const source of sources) {
    if (Array.isArray(source) && source.length > 0) return source
  }
  return []
}

/**
 * 纯函数：由当前选择与模型目录分组解析推理档位视图。
 * 同时用于主会话（SessionBridge）与各会话独立实例（推理滑块）。
 */
export function resolveEffortView(options: {
  selection: ModelSelectionState | null | undefined
  groups: readonly ModelProviderGroup[]
}): EffortView {
  const selection = options.selection
  if (!selection) return { ...EMPTY_EFFORT }
  const provider = selection.provider ?? selection.providerId ?? null
  const modelId = selection.model ?? selection.modelId ?? null
  if (!provider || !modelId) return { ...EMPTY_EFFORT }
  const model = options.groups
    .find(group => group.id === provider)
    ?.models.find(item => item.id === modelId)
  const reasoning = model?.reasoning
  const efforts = Array.isArray(reasoning?.efforts)
    ? reasoning.efforts.map(level => ({ id: level.id, name: level.name || level.id, description: level.description }))
    : []
  const defaultEffort = reasoning?.defaultEffort ?? null
  const effortId = selection.reasoningEffort ?? selection.effort ?? defaultEffort ?? (efforts[0]?.id ?? null)
  const effortIds = efforts.map(item => item.id)
  const tier = tierForEffort(effortId, effortIds)
  const supported = efforts.length >= 2
  const label = efforts.find(item => item.id === effortId)?.name ?? effortId ?? 'Standard'
  return {
    supported,
    provider,
    model: modelId,
    modelName: model?.name ?? selection.modelName ?? modelId,
    effortId,
    defaultEffort,
    efforts,
    tier,
    label: supported ? label : 'Standard',
  }
}

function readProjections(
  list: SessionListState | null,
  sessionId: string | null,
): SessionProjectionMap | null {
  if (!list || !sessionId) return null
  const bySession = list.projectionsBySession as Record<string, SessionProjectionSnapshot | undefined> | undefined
  const snap = bySession?.[sessionId]
  return (snap?.values as SessionProjectionMap | undefined) ?? null
}

function findMainViewId(list: SessionListState | null): string | null {
  const byId = list?.byId ?? {}
  return Object.values(byId).find(row => ((row?.retainedBy?.mainView ?? 0) > 0))?.id ?? null
}

/**
 * DSH 客户端服务桥：把 sessions / modelDirectories / remote / sidebarRight / sessionStatus 等
 * 可选服务动态绑定并归一化为可订阅只读快照。
 *
 * - 通过 `ctx.inject([service])` 等待非 immediately 服务挂载（stage-one 启动竞态安全），
 *   无 `ctx.inject` 的最小测试桩退回同步 `ctx.get`；
 * - 主视图会话由 sidebarRight.mounted / retainedBy.mainView / 显式主视图上报决定，
 *   子代理或侧栏子会话不能覆盖 `activeSessionId`。
 */
export class SessionBridge {
  readonly store: Store<SessionBridgeState> = new Store<SessionBridgeState>({
    activeSessionId: null,
    running: false,
    error: false,
    errorTick: 0,
    isSubagent: false,
    effort: EMPTY_EFFORT,
    team: { available: false, enabled: false, tasks: [] },
    modelSelection: null,
    subagents: [],
    toolActive: false,
    toolName: '',
    streaming: false,
    thinking: false,
    turnDraft: '',
  })

  private sessions: SessionsService | undefined
  private modelDirectories: ModelDirectoriesService | undefined
  private remote: RemoteService | undefined
  private statuses: SessionStatusSnapshot | undefined
  private agentTeamsNamespace: AgentTeamsNamespace | undefined
  private sessionNamespace: SessionRemoteNamespace | undefined
  private subagentsNamespace: SubagentsRemoteNamespace | undefined

  private explicitActiveId: string | null = null
  private sidebarMountedId: string | undefined
  private remoteRunning = new Map<string, boolean>()
  private signals = new Map<string, LiveSessionSignal>()
  private errorTick = 0
  private lastErrorSessionId: string | null = null
  private directory: ModelDirectoryHandle | null = null
  private directorySessionId: string | null = null
  private unsubscribeDirectory: (() => void) | null = null
  private cleanups: Array<() => void> = []
  private started = false
  private disposed = false

  constructor(private readonly ctx: DshClientContext) {}

  start(): void {
    if (this.disposed || this.started) return
    this.started = true
    this.bindStatusService()
    this.bindSessionsService()
    this.bindModelDirectoriesService()
    this.bindRemoteService()
    this.bindRemoteNamespaces()
    this.bindSidebarRightService()
    this.recompute()
  }

  dispose(): void {
    if (this.disposed) return
    this.disposed = true
    this.unsubscribeDirectory?.()
    this.unsubscribeDirectory = null
    this.directory = null
    for (const cleanup of this.cleanups.splice(0)) {
      try {
        cleanup()
      } catch {
        // ignore
      }
    }
    this.signals.clear()
    this.remoteRunning.clear()
  }

  // ---------------------------------------------------------------------------
  // 可选服务动态绑定
  // ---------------------------------------------------------------------------

  private bindStatusService(): void {
    // Cordis 服务名优先；最小测试桩/旧组合回退 uiSession.sessionStatus
    const resolveStatus = (ctx: DshClientContext): StatusServiceLike | undefined =>
      getService<StatusServiceLike>(ctx, 'uiSession:sessionStatus') ??
      getService<{ sessionStatus?: StatusServiceLike }>(ctx, 'uiSession')?.sessionStatus

    const dispose = bindOptionalService<StatusServiceLike>(
      this.ctx,
      'uiSession:sessionStatus',
      (service) => {
        const read = (): void => {
          try {
            this.statuses = service.getSnapshot?.()
          } catch {
            // ignore
          }
          this.recompute()
        }
        read()
        let off: (() => void) | undefined
        if (typeof service.subscribe === 'function') {
          off = this.safeSubscribe(service.subscribe.bind(service), read) ?? undefined
        }
        return () => {
          try {
            off?.()
          } catch {
            // ignore
          }
          this.statuses = undefined
          this.recompute()
        }
      },
      resolveStatus,
    )
    this.cleanups.push(dispose)
  }

  private bindSessionsService(): void {
    const dispose = bindOptionalService<SessionsService>(this.ctx, 'sessions', (service) => {
      this.sessions = service
      const offs: Array<() => void> = []
      // sessions.list（DSH 0.4 ObservableSnapshot）或旧脚手架 subscribe()
      const listSource = service.list
      if (listSource && typeof listSource.getSnapshot === 'function' && typeof listSource.subscribe === 'function') {
        const off = this.safeSubscribe(listSource.subscribe.bind(listSource), () => this.recompute())
        if (off) offs.push(off)
      } else if (typeof service.subscribe === 'function') {
        const off = this.safeSubscribe(service.subscribe.bind(service), () => this.recompute())
        if (off) offs.push(off)
      }
      this.recompute()
      return () => {
        for (const off of offs) {
          try {
            off()
          } catch {
            // ignore
          }
        }
        this.sessions = undefined
        this.recompute()
      }
    })
    this.cleanups.push(dispose)
  }

  private bindModelDirectoriesService(): void {
    const dispose = bindOptionalService<ModelDirectoriesService>(this.ctx, 'modelDirectories', (service) => {
      this.modelDirectories = service
      let off: (() => void) | undefined
      try {
        const result = service.catalogState?.subscribe?.(() => this.recompute())
        if (typeof result === 'function') off = result
      } catch {
        off = undefined
      }
      this.recompute()
      return () => {
        try {
          off?.()
        } catch {
          // ignore
        }
        this.unsubscribeDirectory?.()
        this.unsubscribeDirectory = null
        this.directory = null
        this.directorySessionId = null
        this.modelDirectories = undefined
        this.recompute()
      }
    })
    this.cleanups.push(dispose)
  }

  private bindRemoteService(): void {
    const dispose = bindOptionalService<RemoteService>(this.ctx, 'remote', (service) => {
      this.remote = service
      const offs: Array<() => void> = []
      try {
        const offStatus = service.$on?.('api-session/status', (sessionId, running) => {
          if (typeof sessionId !== 'string') return
          this.remoteRunning.set(sessionId, running === true)
          this.recompute()
        })
        if (typeof offStatus === 'function') offs.push(offStatus)
      } catch {
        // ignore
      }
      try {
        const offError = service.$on?.('api-session/error', (sessionId) => {
          if (typeof sessionId === 'string') this.lastErrorSessionId = sessionId
          this.errorTick += 1
          this.recompute()
        })
        if (typeof offError === 'function') offs.push(offError)
      } catch {
        // ignore
      }
      this.recompute()
      return () => {
        for (const off of offs) {
          try {
            off()
          } catch {
            // ignore
          }
        }
        this.remote = undefined
        this.recompute()
      }
    })
    this.cleanups.push(dispose)
  }

  /**
   * 绑定 `remote:<namespace>` 命名空间服务。
   * 真实 DSH 访问 `remote.agentTeams` / `remote.session` / `remote.subagents` 需要当前 fiber 显式
   * inject 对应命名空间；这里通过 `ctx.inject(['remote', 'remote:<ns>'])` 在主插件 fiber 下动态绑定，
   * 回调里把命名空间对象包成保留 `this` 的调用闭包；服务卸载时清理回退。
   */
  private bindRemoteNamespaces(): void {
    this.cleanups.push(
      bindRemoteNamespace<AgentTeamsNamespace>(this.ctx, 'remote:agentTeams', (namespace) => {
        const setEnabled = bindNamespaceMethod(namespace, 'setEnabled')
        if (!setEnabled) {
          this.agentTeamsNamespace = undefined
          return undefined
        }
        this.agentTeamsNamespace = {
          setEnabled: (sessionId, enabled) => setEnabled(sessionId, enabled),
        }
        this.recompute()
        return () => {
          this.agentTeamsNamespace = undefined
          this.recompute()
        }
      }),
    )
    this.cleanups.push(
      bindRemoteNamespace<SessionRemoteNamespace>(this.ctx, 'remote:session', (namespace) => {
        const selectModel = bindNamespaceMethod(namespace, 'selectModel')
        if (!selectModel) {
          this.sessionNamespace = undefined
          return undefined
        }
        this.sessionNamespace = {
          selectModel: request => selectModel(request),
        }
        return () => {
          this.sessionNamespace = undefined
        }
      }),
    )
    this.cleanups.push(
      bindRemoteNamespace<SubagentsRemoteNamespace>(this.ctx, 'remote:subagents', (namespace) => {
        const selectModelByUser = bindNamespaceMethod(namespace, 'selectModelByUser')
        if (!selectModelByUser) {
          this.subagentsNamespace = undefined
          return undefined
        }
        this.subagentsNamespace = {
          selectModelByUser: request => selectModelByUser(request),
        }
        return () => {
          this.subagentsNamespace = undefined
        }
      }),
    )
  }

  private bindSidebarRightService(): void {
    const dispose = bindOptionalService<SidebarRightService>(this.ctx, 'sidebarRight', (service) => {
      const offs: Array<() => void> = []
      const mounted = service.mounted
      const readMounted = (): void => {
        try {
          const next = mounted?.getSnapshot?.()
          this.sidebarMountedId = typeof next === 'string' && next.length > 0 ? next : undefined
        } catch {
          this.sidebarMountedId = undefined
        }
      }
      // 启动时立即读取当前主视图会话，避免首帧在侧栏子会话挂载时被劫持
      if (mounted && typeof mounted.getSnapshot === 'function') {
        readMounted()
        if (this.explicitActiveId && this.sidebarMountedId && this.explicitActiveId !== this.sidebarMountedId) {
          this.explicitActiveId = null
        }
        if (typeof mounted.subscribe === 'function') {
          const off = this.safeSubscribe(mounted.subscribe.bind(mounted), () => {
            readMounted()
            if (this.explicitActiveId && this.sidebarMountedId && this.explicitActiveId !== this.sidebarMountedId) {
              this.explicitActiveId = null
            }
            this.recompute()
          })
          if (off) offs.push(off)
        }
      }
      this.recompute()
      return () => {
        for (const off of offs) {
          try {
            off()
          } catch {
            // ignore
          }
        }
        this.sidebarMountedId = undefined
        this.recompute()
      }
    })
    this.cleanups.push(dispose)
  }

  // ---------------------------------------------------------------------------
  // 只读查询
  // ---------------------------------------------------------------------------

  getErrorTick(): number {
    return this.errorTick
  }

  getErrorSessionId(): string | null {
    return this.lastErrorSessionId
  }

  getSnapshot(): SessionBridgeState {
    return this.store.getSnapshot()
  }

  getActiveSessionId(): string | null {
    return this.store.getSnapshot().activeSessionId
  }

  getDirectory(): ModelDirectoryHandle | null {
    return this.directory
  }

  getSessionsService(): SessionsService | undefined {
    return this.sessions
  }

  getRemoteService(): RemoteService | undefined {
    return this.remote
  }

  /** 已注入绑定的 `remote:agentTeams` 命名空间调用闭包（保留 `this`）。 */
  getAgentTeamsNamespace(): AgentTeamsNamespace | undefined {
    return this.agentTeamsNamespace
  }

  /** 已注入绑定的 `remote:session` 命名空间调用闭包。 */
  getSessionNamespace(): SessionRemoteNamespace | undefined {
    return this.sessionNamespace
  }

  /** 已注入绑定的 `remote:subagents` 命名空间调用闭包。 */
  getSubagentsNamespace(): SubagentsRemoteNamespace | undefined {
    return this.subagentsNamespace
  }

  getModelDirectoriesService(): ModelDirectoriesService | undefined {
    return this.modelDirectories
  }

  /** 共享模型目录分组（用于推理滑块在单会话目录缺 groups 时兜底）。 */
  getCatalogGroups(): readonly ModelProviderGroup[] {
    try {
      const catalog = this.modelDirectories?.catalogState?.getSnapshot?.()
      return Array.isArray(catalog?.value?.groups) ? catalog.value.groups : []
    } catch {
      return []
    }
  }

  /** 读取任一会话的投影值（不限于当前激活会话）。 */
  getSessionProjection<T = unknown>(sessionId: string | null | undefined, key: string): T | undefined {
    if (!sessionId) return undefined
    const projections = readProjections(this.readListState(), sessionId)
    return projections ? (projections[key] as T | undefined) : undefined
  }

  /** 判断某个会话是否属于子代理/侧栏子会话（不覆盖主视图 activeSessionId）。 */
  isSubagentSession(sessionId: string | null | undefined): boolean {
    if (!sessionId) return false
    const list = this.readListState()
    const row = list?.byId?.[sessionId]
    if (row && (row.origin === 'subagent' || row.parentId)) return true
    if (this.signals.get(sessionId)?.isSubagent === true) return true
    try {
      if (this.sessions?.subagentAddress?.(sessionId)) return true
    } catch {
      // ignore
    }
    return this.getActiveSessionId() === sessionId && this.store.getSnapshot().isSubagent
  }

  /**
   * 主视图组件上报当前会话；子代理会话或已知主视图不一致时忽略，
   * 避免侧栏子会话 composer 覆盖根会话状态。
   */
  setActiveSessionId(sessionId: string | null | undefined): void {
    const next = typeof sessionId === 'string' && sessionId.length > 0 ? sessionId : null
    if (next === null) {
      if (this.explicitActiveId === null) return
      this.explicitActiveId = null
      this.recompute()
      return
    }
    if (this.isSubagentSessionInternal(next)) return
    const list = this.readListState()
    const mainViewId = findMainViewId(list)
    if (this.sidebarMountedId && this.sidebarMountedId !== next) return
    if (mainViewId && mainViewId !== next) return
    if (this.explicitActiveId === next) return
    this.explicitActiveId = next
    this.recompute()
  }

  /** 会话作用域组件上报的 DSH hooks 实时信号。 */
  setSessionSignal(sessionId: string | null | undefined, patch: LiveSessionSignal): void {
    if (!sessionId) return
    const prev = this.signals.get(sessionId) ?? {}
    const next = { ...prev, ...patch }
    if (
      prev.running === next.running &&
      prev.hasError === next.hasError &&
      prev.isSubagent === next.isSubagent &&
      prev.turnDraft === next.turnDraft &&
      prev.chatSignal === next.chatSignal
    ) {
      return
    }
    this.signals.set(sessionId, next)
    if (this.getActiveSessionId() === sessionId) this.recompute()
    // 子会话信号只影响其自身标记，不影响主视图；无需广播重算
  }

  clearSessionSignal(sessionId: string | null | undefined): void {
    if (!sessionId) return
    if (!this.signals.delete(sessionId)) return
    if (this.getActiveSessionId() === sessionId) this.recompute()
  }

  // ---------------------------------------------------------------------------
  // 内部实现
  // ---------------------------------------------------------------------------

  private safeSubscribe(subscribe: (fn: () => void) => unknown, listener: () => void): (() => void) | null {
    try {
      const off = subscribe(listener)
      return typeof off === 'function' ? (off as () => void) : () => {}
    } catch {
      return null
    }
  }

  private readListState(): SessionListState | null {
    const sessions = this.sessions
    if (!sessions) return null
    try {
      if (sessions.list && typeof sessions.list.getSnapshot === 'function') {
        return sessions.list.getSnapshot() ?? null
      }
      if (typeof sessions.getState === 'function') return sessions.getState() ?? null
      if (sessions.state) return sessions.state
    } catch {
      return null
    }
    return null
  }

  private isSubagentSessionInternal(sessionId: string): boolean {
    const list = this.readListState()
    const row = list?.byId?.[sessionId]
    if (row && (row.origin === 'subagent' || row.parentId)) return true
    if (this.signals.get(sessionId)?.isSubagent === true) return true
    try {
      if (this.sessions?.subagentAddress?.(sessionId)) return true
    } catch {
      // ignore
    }
    return false
  }

  private bindDirectory(sessionId: string | null): void {
    // 会话未建立 scope/binding 时 directoryFor 会抛错：下次 recompute 继续重试，直到目录可用
    if (sessionId === this.directorySessionId && (this.directory !== null || !this.modelDirectories)) return
    if (sessionId !== this.directorySessionId) {
      this.unsubscribeDirectory?.()
      this.unsubscribeDirectory = null
      this.directory = null
      this.directorySessionId = sessionId
    }
    if (!sessionId || !this.modelDirectories) return
    try {
      const dir = this.modelDirectories.directoryFor?.(sessionId)
      if (!dir) return
      this.directory = dir
      const store = dir.store
      if (store && typeof store.subscribe === 'function') {
        this.unsubscribeDirectory = this.safeSubscribe(store.subscribe.bind(store), () => this.recompute())
      }
      try {
        const loaded = dir.load?.()
        if (loaded && typeof (loaded as Promise<unknown>).catch === 'function') {
          ;(loaded as Promise<unknown>).catch(() => {})
        }
      } catch {
        // ignore
      }
    } catch {
      this.directory = null
    }
  }

  private resolveActiveId(list: SessionListState | null): string | null {
    const byId = list?.byId ?? {}
    const mainViewId = findMainViewId(list)
    const legacy = list as (SessionListState & { activeId?: string | null; currentId?: string | null; selectedId?: string | null }) | null
    const legacyActive = legacy?.activeId ?? legacy?.currentId ?? legacy?.selectedId ?? null
    let legacyServiceActive: string | null = null
    try {
      legacyServiceActive =
        this.sessions?.getActiveSessionId?.() ?? this.sessions?.activeSessionId ?? null
    } catch {
      legacyServiceActive = null
    }
    // 主视图优先：侧栏 mounted / retainedBy.mainView 都指向主视图会话
    if (this.sidebarMountedId) return this.sidebarMountedId
    if (mainViewId) return mainViewId
    if (this.explicitActiveId && !this.isSubagentSessionInternal(this.explicitActiveId)) {
      return this.explicitActiveId
    }
    if (legacyActive) return legacyActive
    if (legacyServiceActive) return legacyServiceActive
    const roots = Object.values(byId).filter(row => row && row.origin !== 'subagent' && !row.parentId)
    if (roots.length === 1) return roots[0]?.id ?? null
    const ids = list?.ids
    if (Array.isArray(ids) && ids.length === 1) return ids[0] ?? null
    return null
  }

  private resolveEffort(
    projection: ModelSelectionProjection | null,
  ): EffortView {
    const dirState: ModelDirectoryState | undefined = this.directory?.store?.getSnapshot?.()
    const selection = dirState?.current ?? pickSelection(projection)
    const groups = pickModelGroups(
      dirState?.groups,
      this.getCatalogGroups(),
      this.directory?.catalogState?.groups,
    )
    return resolveEffortView({ selection, groups })
  }

  private resolveTeam(projection: ModelSelectionProjection | null, sessionId: string | null): { team: TeamView; projection: ModelSelectionProjection | null } {
    const proj = readProjections(this.readListState(), sessionId) ?? null
    const rawTeam = proj?.agentTeam as AgentTeamProjection | undefined
    const tasks = Array.isArray(rawTeam?.tasks) ? rawTeam.tasks.filter((task): task is TeamTaskView => !!task && typeof task === 'object') : []
    const enabled = rawTeam?.enabled === true || rawTeam?.mode?.enabled === true
    // 注意：真实 DSH 中在未 inject `remote:agentTeams` 的上下文访问 `remote.agentTeams` 会抛错，
    // 必须经 safeIsFunction 包裹，且优先采信已绑定的命名空间服务。
    const fallbackAvailable = safeIsFunction(() => this.remote?.agentTeams?.setEnabled)
    const available =
      rawTeam !== undefined || this.agentTeamsNamespace !== undefined || fallbackAvailable
    return {
      team: { available, enabled, tasks },
      projection: (proj?.modelSelection as ModelSelectionProjection | undefined) ?? projection,
    }
  }

  private resolveSubagents(
    list: SessionListState | null,
    sessionId: string | null,
    tasks: TeamTaskView[],
  ): SubagentPetInput[] {
    if (!list || !sessionId) return []
    const projections = readProjections(list, sessionId)
    const catalog = extractSubagentCatalog(projections?.subagentCatalog)
    const byId = list.byId ?? {}
    const result: SubagentPetInput[] = []
    for (const entry of catalog) {
      const childId = entry.id
      if (!childId) continue
      const summary: SessionSummary | undefined = byId[childId]
      const statusEntry = readStatusEntry(this.statuses, childId)
      const explicit = normalizeSubagentStatus(entry.status)
      const running =
        statusEntry?.running ??
        summary?.running ??
        (explicit !== undefined
          ? explicit === 'running'
          : (entry.isRunning ?? entry.active ?? false))
      const timing = summary?.projectionValues?.subagentTiming
      const completed =
        timing?.lastTurnCompleted === true || explicit === 'done' || typeof entry.completedAt === 'number'
      const failed = statusEntry?.completionFailed === true || explicit === 'error' || !!entry.error
      const attention = explicit === 'attention' || entry.needsAttention === true
      const status: SubagentPetInput['status'] = running
        ? 'running'
        : failed
          ? 'error'
          : attention
            ? 'attention'
            : completed
              ? 'done'
              : 'idle'
      const name = entry.name || entry.label || entry.title || shortId(childId)
      const task = matchTaskForChild(tasks, childId, entry.name)
      result.push({
        id: childId,
        parentId: sessionId,
        name,
        label: entry.label || entry.name || name,
        role: entry.role || entry.name || entry.label || entry.mode || 'worker',
        mode: entry.mode || 'unknown',
        status,
        taskSubject: task ? (task.subject ?? task.title ?? null) : null,
      })
    }
    return result
  }

  /** 重新计算快照并通知订阅者。外部 store 更新均汇聚到此。 */
  recompute(): void {
    if (this.disposed) return
    const list = this.readListState()
    const sessionId = this.resolveActiveId(list)
    this.bindDirectory(sessionId)

    const summary = sessionId ? list?.byId?.[sessionId] : undefined
    const statusEntry = readStatusEntry(this.statuses, sessionId)
    const signal = sessionId ? this.signals.get(sessionId) : undefined
    const projections = readProjections(list, sessionId)

    const running =
      signal?.running ??
      (sessionId ? this.remoteRunning.get(sessionId) : undefined) ??
      statusEntry?.running ??
      summary?.running ??
      summary?.isRunning ??
      false
    const error =
      signal?.hasError === true ||
      statusEntry?.completionFailed === true ||
      summary?.error != null
    const isSubagent =
      signal?.isSubagent === true ||
      (sessionId ? summary?.origin === 'subagent' : false)
    const rawSelection = (projections?.modelSelection as ModelSelectionProjection | undefined) ?? null
    const { team, projection: modelSelection } = this.resolveTeam(rawSelection, sessionId)
    const effort = this.resolveEffort(modelSelection)
    const subagents = this.resolveSubagents(list, sessionId, team.tasks)

    const turnOutline = projections?.turnOutline
    const turnDraft = signal?.turnDraft ?? (typeof turnOutline?.draft === 'string' ? turnOutline.draft : '')
    const chatSignal = signal?.chatSignal ?? ''
    let toolName = ''
    let toolActive = false
    if (chatSignal.startsWith('tool:')) {
      toolName = chatSignal.slice('tool:'.length)
      toolActive = running || toolName.length > 0
    }
    const streaming = running && !toolActive && (chatSignal === 'streaming' || turnDraft.length > 0)
    const thinking = running && !toolActive && !streaming

    const next: SessionBridgeState = {
      activeSessionId: sessionId,
      running,
      error,
      errorTick: this.errorTick,
      isSubagent,
      effort,
      team,
      modelSelection,
      subagents,
      toolActive,
      toolName,
      streaming,
      thinking,
      turnDraft,
    }
    this.store.set(next)
  }
}
