import type {
  AgentTeamProjection,
  DshClientContext,
  ModelDirectoryHandle,
  ModelDirectoryState,
  ModelDirectoriesService,
  ModelProviderGroup,
  ModelSelectionProjection,
  ModelSelectionState,
  RemoteService,
  SessionListState,
  SessionProjectionMap,
  SessionProjectionSnapshot,
  SessionStatusEntry,
  SessionStatusSnapshot,
  SessionSummary,
  SessionsService,
  SidebarRightService,
  SubagentCatalogItem,
  SubagentPetInput,
  TeamTaskView,
  ReasoningEffortTier,
} from '../../shared/types'
import { tierForEffort } from '../theme/neon-controller'
import { variantForId } from '../pet/subagent-squad'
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

const EMPTY_EFFORT: EffortView = {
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

function getService<T>(ctx: DshClientContext, name: string): T | undefined {
  try {
    return ctx.get?.<T>(name)
  } catch {
    return undefined
  }
}

function readStatusEntry(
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

function pickSelection(projection: ModelSelectionProjection | null): ModelSelectionState | null {
  if (!projection) return null
  const candidate = projection.next ?? projection.lastUsed ?? null
  return candidate && typeof candidate === 'object' ? candidate : null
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

/**
 * DSH 客户端服务桥：把 sessions / modelDirectories / remote / sidebarRight 等
 * 可选服务归一化为一个可订阅的只读快照，所有读取均为防御性（缺服务不崩）。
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
  private sidebarRight: SidebarRightService | undefined
  private statuses: SessionStatusSnapshot | undefined

  private explicitActiveId: string | null = null
  private sidebarMountedId: string | undefined
  private remoteRunning = new Map<string, boolean>()
  private signals = new Map<string, LiveSessionSignal>()
  private errorTick = 0
  private directory: ModelDirectoryHandle | null = null
  private directorySessionId: string | null = null
  private unsubscribeDirectory: (() => void) | null = null
  private cleanups: Array<() => void> = []
  private disposed = false

  constructor(private readonly ctx: DshClientContext) {}

  start(): void {
    if (this.disposed) return
    this.sessions = getService<SessionsService>(this.ctx, 'sessions')
    this.modelDirectories = getService<ModelDirectoriesService>(this.ctx, 'modelDirectories')
    this.remote = getService<RemoteService>(this.ctx, 'remote')
    this.sidebarRight = getService<SidebarRightService>(this.ctx, 'sidebarRight')

    const statusService =
      getService<{ getSnapshot?: () => SessionStatusSnapshot; subscribe?: (fn: () => void) => () => void }>(
        this.ctx,
        'uiSession:sessionStatus',
      ) ??
      getService<{ sessionStatus?: { getSnapshot?: () => SessionStatusSnapshot; subscribe?: (fn: () => void) => () => void } }>(
        this.ctx,
        'uiSession',
      )?.sessionStatus
    if (statusService && typeof statusService.getSnapshot === 'function') {
      const read = (): void => {
        try {
          this.statuses = statusService.getSnapshot?.()
        } catch {
          // ignore
        }
        this.recompute()
      }
      read()
      if (typeof statusService.subscribe === 'function') {
        this.cleanups.push(this.safeSubscribe(statusService.subscribe.bind(statusService), read) ?? (() => {}))
      }
    }

    // sessions.list（DSH 0.4）或旧脚手架 getState
    const listSource = this.sessions?.list
    if (listSource && typeof listSource.getSnapshot === 'function' && typeof listSource.subscribe === 'function') {
      this.cleanups.push(this.safeSubscribe(listSource.subscribe.bind(listSource), () => this.recompute()) ?? (() => {}))
    } else if (this.sessions && typeof this.sessions.subscribe === 'function') {
      this.cleanups.push(this.safeSubscribe(this.sessions.subscribe.bind(this.sessions), () => this.recompute()) ?? (() => {}))
    }

    const mounted = this.sidebarRight?.mounted
    if (mounted && typeof mounted.getSnapshot === 'function' && typeof mounted.subscribe === 'function') {
      this.cleanups.push(this.safeSubscribe(mounted.subscribe.bind(mounted), () => {
        try {
          this.sidebarMountedId = mounted.getSnapshot()
        } catch {
          this.sidebarMountedId = undefined
        }
        this.recompute()
      }) ?? (() => {}))
    }

    // remote 事件：运行状态与错误（DSH 真实事件名）
    const offStatus = this.remote?.$on?.('api-session/status', (sessionId, running) => {
      if (typeof sessionId !== 'string') return
      this.remoteRunning.set(sessionId, running === true)
      this.recompute()
    })
    if (typeof offStatus === 'function') this.cleanups.push(offStatus)
    const offError = this.remote?.$on?.('api-session/error', (sessionId) => {
      if (typeof sessionId === 'string') {
        this.lastErrorSessionId = sessionId
      }
      this.errorTick += 1
      this.recompute()
    })
    if (typeof offError === 'function') this.cleanups.push(offError)

    // 模型目录共享快照（可选）
    try {
      const catalogOff = this.modelDirectories?.catalogState?.subscribe?.(() => this.recompute())
      if (typeof catalogOff === 'function') this.cleanups.push(catalogOff)
    } catch {
      // ignore
    }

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

  private lastErrorSessionId: string | null = null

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

  setActiveSessionId(sessionId: string | null | undefined): void {
    const next = typeof sessionId === 'string' && sessionId.length > 0 ? sessionId : null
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
  }

  clearSessionSignal(sessionId: string | null | undefined): void {
    if (!sessionId) return
    if (!this.signals.delete(sessionId)) return
    if (this.getActiveSessionId() === sessionId) this.recompute()
  }

  /** 当前已绑定的 ModelDirectory（供推理滑块提交使用）。 */
  getDirectory(): ModelDirectoryHandle | null {
    return this.directory
  }

  getSessionsService(): SessionsService | undefined {
    return this.sessions
  }

  getRemoteService(): RemoteService | undefined {
    return this.remote
  }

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
      // 会话尚未建立 scope/binding 时 directoryFor 会抛错，下次变化再重试
      this.directory = null
    }
  }

  private resolveActiveId(list: SessionListState | null): string | null {
    const byId = list?.byId ?? {}
    const mainViewId = Object.values(byId).find(
      row => ((row?.retainedBy?.mainView ?? 0) > 0),
    )?.id ?? null
    const legacy = list as (SessionListState & { activeId?: string | null; currentId?: string | null; selectedId?: string | null }) | null
    const legacyActive = legacy?.activeId ?? legacy?.currentId ?? legacy?.selectedId ?? null
    let legacyServiceActive: string | null = null
    try {
      legacyServiceActive =
        this.sessions?.getActiveSessionId?.() ?? this.sessions?.activeSessionId ?? null
    } catch {
      legacyServiceActive = null
    }
    if (this.sidebarMountedId) return this.sidebarMountedId
    if (this.explicitActiveId) return this.explicitActiveId
    if (mainViewId) return mainViewId
    if (legacyActive) return legacyActive
    if (legacyServiceActive) return legacyServiceActive
    const roots = Object.values(byId).filter(row => row && row.origin !== 'subagent' && !row.parentId)
    if (roots.length === 1) return roots[0]?.id ?? null
    const ids = list?.ids
    if (Array.isArray(ids) && ids.length === 1) return ids[0] ?? null
    return null
  }

  private resolveEffort(
    _sessionId: string | null,
    projection: ModelSelectionProjection | null,
  ): EffortView {
    const dirState: ModelDirectoryState | undefined = this.directory?.store?.getSnapshot?.()
    const selection = dirState?.current ?? pickSelection(projection)
    let groups: readonly ModelProviderGroup[] = dirState?.groups ?? []
    if (groups.length === 0) {
      try {
        const catalog = this.modelDirectories?.catalogState?.getSnapshot?.()
        groups = catalog?.value?.groups ?? []
      } catch {
        groups = []
      }
      if (groups.length === 0) {
        groups = this.directory?.catalogState?.groups ?? []
      }
    }
    if (!selection) {
      return { ...EMPTY_EFFORT }
    }
    const provider = selection.provider ?? selection.providerId ?? null
    const modelId = selection.model ?? selection.modelId ?? null
    if (!provider || !modelId) return { ...EMPTY_EFFORT }
    const model = groups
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
      label: supported ? label : label === 'Standard' ? 'Standard' : label,
    }
  }

  private resolveTeam(projection: ModelSelectionProjection | null, sessionId: string | null): { team: TeamView; projection: ModelSelectionProjection | null } {
    const proj = readProjections(this.readListState(), sessionId) ?? null
    const rawTeam = proj?.agentTeam as AgentTeamProjection | undefined
    const tasks = Array.isArray(rawTeam?.tasks) ? rawTeam.tasks.filter((task): task is TeamTaskView => !!task && typeof task === 'object') : []
    const enabled = rawTeam?.enabled === true || rawTeam?.mode?.enabled === true
    const available = rawTeam !== undefined || typeof this.remote?.agentTeams?.setEnabled === 'function'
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
        speciesVariant: variantForId(childId),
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
    const effort = this.resolveEffort(sessionId, modelSelection)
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
