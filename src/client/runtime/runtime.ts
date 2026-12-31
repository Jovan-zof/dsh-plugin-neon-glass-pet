import {
  DONE_STATE_DURATION_MS,
  ERROR_STATE_DURATION_MS,
  FEED_AFFINITY_GAIN,
  FEED_ANIMATION_MS,
  FEED_REFUSE_MS,
  LANDING_BOUNCE_MS,
  PAT_AFFINITY_GAIN,
  PAT_ANIMATION_MS,
  PAT_COOLDOWN_MS,
  PLUGIN_ID,
  STYLE_IDS,
  TREATS_TURN_REWARD,
} from '../../shared/constants'
import type {
  AgentTeamsNamespace,
  DshClientContext,
  ModelDirectoryHandle,
  PetVisualState,
  ReasoningEffortTier,
  RemoteResultLike,
  SubagentPetEntry,
} from '../../shared/types'
import { resolvePetVisualState, shouldScorePat } from '../pet/buddy-interactions'
import { buildSubagentChatUri, SubagentSquadManager } from '../pet/subagent-squad'
import { buildGlassCss } from '../theme/glass-tokens'
import { GlassController } from '../theme/glass-controller'
import { buildNeonCss, NeonController } from '../theme/neon-controller'
import { buildUiCss } from '../theme/ui-styles'
import { ComposerAnchorTracker } from './composer-anchor'
import { PreferencesStore } from './preferences'
import { SessionBridge, type SessionBridgeState } from './session-bridge'
import { Store, TimerRegistry } from './store'

export interface RuntimeInteractionState {
  patKind: 'pat' | 'feed' | null
  patUntil: number
  patBurstId: number
  lastPatScoredAt: number
  /** 无小鱼干时短暂抖动提示的截止时间。 */
  refuseUntil: number
  doneUntil: number
  errorUntil: number
  simulatedState: PetVisualState | null
  effortPreviewTier: ReasoningEffortTier | null
  landingUntil: number
}

const INITIAL_INTERACTION: RuntimeInteractionState = {
  patKind: null,
  patUntil: 0,
  patBurstId: 0,
  lastPatScoredAt: 0,
  refuseUntil: 0,
  doneUntil: 0,
  errorUntil: 0,
  simulatedState: null,
  effortPreviewTier: null,
  landingUntil: 0,
}

export interface PatResult {
  scored: boolean
  affinity: number
  burstId: number
}

export interface FeedResult {
  fed: boolean
  treats: number
  affinity: number
}

export interface CommitEffortInput {
  sessionId: string
  provider: string
  model: string
  effortId: string
  /** 目标会话是否为子代理（决定回退到 remote:subagents 命名空间）。 */
  isSubagent: boolean
  /** 调用方按 props.sessionId 解析出的会话级模型目录；缺省时按 sessionId 即时解析。 */
  directory?: ModelDirectoryHandle | null
}

export interface CommitModelInput {
  sessionId: string
  provider: string
  model: string
  /** 新模型的默认推理档位；无推理档位的模型不传。 */
  reasoningEffort?: string
  isSubagent: boolean
  directory?: ModelDirectoryHandle | null
}

export interface CommitEffortResult {
  ok: boolean
  error?: unknown
}

export interface TeamToggleResult {
  ok: boolean
  error?: unknown
}

interface CommitSelectionInput {
  sessionId: string
  provider: string
  model: string
  reasoningEffort?: string
  isSubagent: boolean
  directory?: ModelDirectoryHandle | null
  trackPreview: boolean
}

function isRemoteFailure(result: unknown): boolean {
  return !!result && typeof result === 'object' && (result as RemoteResultLike).ok === false
}

function errorOf(result: unknown): unknown {
  return (result as { error?: unknown } | null | undefined)?.error
}

function currentViewport(win: Window | undefined): { width: number; height: number } {
  const width = typeof win?.innerWidth === 'number' && win.innerWidth > 0 ? win.innerWidth : 1280
  const height = typeof win?.innerHeight === 'number' && win.innerHeight > 0 ? win.innerHeight : 800
  return { width, height }
}

/**
 * 插件运行时：把偏好、材质、霓虹、会话桥、子宠物编队、输入框追踪与互动状态
 * 收敛为一个可清理对象，全部副作用由 start()/dispose() 对称管理。
 */
export class PluginRuntime {
  readonly preferences: PreferencesStore
  readonly glass: GlassController
  readonly neon: NeonController
  readonly bridge: SessionBridge
  readonly squad: SubagentSquadManager
  readonly composer: ComposerAnchorTracker
  readonly interaction: Store<RuntimeInteractionState> = new Store<RuntimeInteractionState>({
    ...INITIAL_INTERACTION,
  })

  private timers = new TimerRegistry()
  private cleanups: Array<() => void> = []
  private disposed = false
  private started = false
  private prevBridge: SessionBridgeState | null = null
  private prevRunning = false
  private lastSubmittedEffortId: string | null = null
  private lastSubmittedSessionId: string | null = null
  private loadedDirectories = new Set<string>()
  private patTimer: ReturnType<typeof setTimeout> | null = null
  private doneTimer: ReturnType<typeof setTimeout> | null = null
  private errorTimer: ReturnType<typeof setTimeout> | null = null
  private landingTimer: ReturnType<typeof setTimeout> | null = null
  private refuseTimer: ReturnType<typeof setTimeout> | null = null
  private readonly doc: Document | undefined
  private readonly win: Window | undefined
  private styleEls: HTMLStyleElement[] = []

  constructor(readonly ctx: DshClientContext) {
    this.doc = typeof document !== 'undefined' ? document : undefined
    this.win = typeof window !== 'undefined' ? window : undefined
    this.preferences = new PreferencesStore(ctx)
    this.glass = new GlassController(ctx, this.preferences, this.doc, this.win)
    this.neon = new NeonController(this.doc)
    this.bridge = new SessionBridge(ctx)
    this.squad = new SubagentSquadManager({
      setTimer: (fn, ms) => this.timers.setTimeout(fn, ms),
      clearTimer: handle => this.timers.clearTimeout(handle),
    })
    this.composer = new ComposerAnchorTracker(() => this.bridge.getActiveSessionId(), this.win, this.doc)
  }

  start(): void {
    if (this.started || this.disposed) return
    this.started = true
    this.injectStyles()
    this.glass.start()
    this.neon.start()
    this.composer.start()

    this.cleanups.push(
      this.preferences.subscribe(() => {
        this.neon.setEnabled(this.preferences.get().neonEnabled)
      }),
    )
    this.neon.setEnabled(this.preferences.get().neonEnabled)

    // 会话桥 → 霓虹 / 主宠物状态 / 子宠物编队
    this.cleanups.push(this.bridge.store.subscribe(() => this.handleBridgeChange()))
    this.bridge.start()
    this.neon.setTier(this.effectiveTier())
    this.handleBridgeChange()
  }

  dispose(): void {
    if (this.disposed) return
    this.disposed = true
    for (const cleanup of this.cleanups.splice(0)) {
      try {
        cleanup()
      } catch {
        // ignore
      }
    }
    this.timers.clearAll()
    this.patTimer = null
    this.doneTimer = null
    this.errorTimer = null
    this.landingTimer = null
    this.refuseTimer = null
    this.loadedDirectories.clear()
    this.squad.dispose()
    this.composer.dispose()
    this.bridge.dispose()
    this.neon.dispose()
    this.glass.dispose()
    for (const el of this.styleEls) {
      try {
        el.remove()
      } catch {
        // ignore
      }
    }
    this.styleEls = []
  }

  // ---------------------------------------------------------------------------
  // 样式注入
  // ---------------------------------------------------------------------------

  private injectStyles(): void {
    const doc = this.doc
    if (!doc) return
    const head = doc.head ?? doc.documentElement
    if (!head) return
    const styles: Array<[string, string]> = [
      [STYLE_IDS.glass, buildGlassCss()],
      [STYLE_IDS.neon, buildNeonCss()],
      [STYLE_IDS.ui, buildUiCss()],
    ]
    for (const [id, css] of styles) {
      try {
        const existing = doc.getElementById(id)
        if (existing) existing.remove()
        const el = doc.createElement('style')
        el.id = id
        el.setAttribute('data-plugin', PLUGIN_ID)
        el.textContent = css
        head.appendChild(el)
        this.styleEls.push(el)
      } catch {
        // 样式注入失败不阻塞插件其余功能
      }
    }
  }

  // ---------------------------------------------------------------------------
  // 基础读取
  // ---------------------------------------------------------------------------

  getViewport(): { width: number; height: number } {
    return currentViewport(this.win)
  }

  getComposerRect() {
    return this.composer.getRect()
  }

  effectiveTier(): ReasoningEffortTier {
    const preview = this.interaction.getSnapshot().effortPreviewTier
    if (preview) return preview
    const effort = this.bridge.getSnapshot().effort
    if (!effort.supported) return 'minimal'
    return effort.tier
  }

  /** 当前视觉状态（不含拖拽——拖拽态由 PetStageOverlay 本地优先处理）。 */
  getVisualState(): PetVisualState {
    const now = Date.now()
    const interaction = this.interaction.getSnapshot()
    const bridge = this.bridge.getSnapshot()
    const patting = interaction.patKind !== null && interaction.patUntil > now
    return resolvePetVisualState({
      patting,
      simulated: interaction.simulatedState,
      error: interaction.errorUntil > now,
      done: interaction.doneUntil > now,
      tool: bridge.toolActive,
      streaming: bridge.streaming,
      thinking: bridge.thinking,
    })
  }

  // ---------------------------------------------------------------------------
  // 互动：抚摸 / 投喂
  // ---------------------------------------------------------------------------

  /** 左键点击抚摸：像素爱心 + 好感度（带 3s 计分冷却），不显示文字气泡。 */
  pat(): PatResult {
    if (this.disposed) {
      return { scored: false, affinity: this.preferences.get().affinity, burstId: 0 }
    }
    const now = Date.now()
    const interaction = this.interaction.getSnapshot()
    const scored = shouldScorePat(interaction.lastPatScoredAt, now, PAT_COOLDOWN_MS)
    if (scored) {
      this.preferences.incrementAffinity(PAT_AFFINITY_GAIN)
      this.interaction.set(prev => ({ ...prev, lastPatScoredAt: now }))
    }
    const burstId = interaction.patBurstId + 1
    this.startPatting('pat', burstId, now, PAT_ANIMATION_MS)
    return { scored, affinity: this.preferences.get().affinity, burstId }
  }

  /** 右键投喂：消耗 1 条小鱼干并播放约 2.2s 进食动画；库存为 0 时只抖动提示，不扣减。 */
  feed(): FeedResult {
    if (this.disposed) {
      return { fed: false, treats: this.preferences.get().treats, affinity: this.preferences.get().affinity }
    }
    const now = Date.now()
    const prefs = this.preferences.get()
    if (prefs.treats <= 0) {
      const until = now + FEED_REFUSE_MS
      this.interaction.set(prev => ({ ...prev, refuseUntil: until }))
      if (this.refuseTimer) this.timers.clearTimeout(this.refuseTimer)
      this.refuseTimer = this.timers.setTimeout(() => {
        this.refuseTimer = null
        if (this.disposed) return
        this.interaction.set(prev => (prev.refuseUntil === until ? { ...prev, refuseUntil: 0 } : prev))
      }, FEED_REFUSE_MS)
      return { fed: false, treats: 0, affinity: prefs.affinity }
    }
    this.preferences.update({
      treats: prefs.treats - 1,
      affinity: prefs.affinity + FEED_AFFINITY_GAIN,
    })
    const burstId = this.interaction.getSnapshot().patBurstId + 1
    this.startPatting('feed', burstId, now, FEED_ANIMATION_MS)
    return {
      fed: true,
      treats: this.preferences.get().treats,
      affinity: this.preferences.get().affinity,
    }
  }

  private startPatting(kind: 'pat' | 'feed', burstId: number, now: number, duration: number): void {
    if (this.patTimer) {
      this.timers.clearTimeout(this.patTimer)
      this.patTimer = null
    }
    this.interaction.set(prev => ({
      ...prev,
      patKind: kind,
      patUntil: now + duration,
      patBurstId: burstId,
    }))
    this.patTimer = this.timers.setTimeout(() => {
      this.patTimer = null
      if (this.disposed) return
      this.interaction.set(prev => (prev.patBurstId === burstId ? { ...prev, patKind: null, patUntil: 0 } : prev))
    }, duration)
  }

  /** 演示页/调试：强制模拟 8 状态之一（null 恢复跟随真实会话状态）。 */
  setSimulatedState(state: PetVisualState | null): void {
    if (this.disposed) return
    this.interaction.set(prev => ({ ...prev, simulatedState: state }))
  }

  setEffortPreview(tier: ReasoningEffortTier | null): void {
    const current = this.interaction.getSnapshot()
    if (current.effortPreviewTier === tier) return
    this.interaction.set(prev => ({ ...prev, effortPreviewTier: tier }))
    this.neon.setTier(this.effectiveTier())
  }

  // ---------------------------------------------------------------------------
  // 瞬时状态：完成 / 报错
  // ---------------------------------------------------------------------------

  triggerDone(): void {
    if (this.disposed) return
    const now = Date.now()
    this.preferences.awardTreat(TREATS_TURN_REWARD)
    if (this.doneTimer) this.timers.clearTimeout(this.doneTimer)
    if (this.errorTimer) {
      this.timers.clearTimeout(this.errorTimer)
      this.errorTimer = null
    }
    this.interaction.set(prev => ({
      ...prev,
      doneUntil: now + DONE_STATE_DURATION_MS,
      errorUntil: 0,
    }))
    this.neon.pulseDone()
    this.doneTimer = this.timers.setTimeout(() => {
      this.doneTimer = null
      if (this.disposed) return
      this.interaction.set(prev => ({ ...prev, doneUntil: 0 }))
    }, DONE_STATE_DURATION_MS)
  }

  triggerError(): void {
    if (this.disposed) return
    const now = Date.now()
    if (this.errorTimer) this.timers.clearTimeout(this.errorTimer)
    if (this.doneTimer) {
      this.timers.clearTimeout(this.doneTimer)
      this.doneTimer = null
    }
    this.interaction.set(prev => ({
      ...prev,
      errorUntil: now + ERROR_STATE_DURATION_MS,
      doneUntil: 0,
    }))
    this.neon.pulseError(ERROR_STATE_DURATION_MS)
    this.errorTimer = this.timers.setTimeout(() => {
      this.errorTimer = null
      if (this.disposed) return
      this.interaction.set(prev => ({ ...prev, errorUntil: 0 }))
    }, ERROR_STATE_DURATION_MS)
  }

  // ---------------------------------------------------------------------------
  // 会话桥变更处理
  // ---------------------------------------------------------------------------

  private handleBridgeChange(): void {
    if (this.disposed) return
    const next = this.bridge.getSnapshot()
    const prev = this.prevBridge
    const now = Date.now()

    // 霓虹档位与基础阶段
    if (!this.interaction.getSnapshot().effortPreviewTier) {
      this.neon.setTier(this.effectiveTier())
    }
    this.neon.setBasePhase(next.running ? 'running' : 'idle')

    if (!prev) {
      this.prevBridge = next
      this.prevRunning = next.running
      this.squad.sync(next.subagents, { teamEnabled: next.team.enabled, sessionId: next.activeSessionId })
      return
    }

    const sessionChanged = prev.activeSessionId !== next.activeSessionId
    if (sessionChanged) {
      // 切换会话：清理上一个会话的瞬时状态与预览
      this.clearTransientStates()
      this.prevRunning = next.running
      this.lastSubmittedEffortId = null
      this.lastSubmittedSessionId = null
      if (this.interaction.getSnapshot().effortPreviewTier) {
        this.interaction.set(current => ({ ...current, effortPreviewTier: null }))
        this.neon.setTier(this.effectiveTier())
      }
    } else {
      // 错误事件（api-session/error）→ 触发 4s error 状态
      if (next.errorTick !== prev.errorTick) {
        const errorSession = this.bridge.getErrorSessionId()
        if (errorSession === null || errorSession === next.activeSessionId) {
          this.triggerError()
        }
      }
      // 运行状态边沿
      if (next.running && !this.prevRunning) {
        // 新输入/新一轮开始：清除 done/error 瞬时态
        this.clearTransientStates()
        this.neon.setBasePhase('running')
      } else if (!next.running && this.prevRunning) {
        if (next.error || this.interaction.getSnapshot().errorUntil > now) {
          if (this.interaction.getSnapshot().errorUntil <= now) this.triggerError()
        } else {
          this.triggerDone()
        }
      }
      this.prevRunning = next.running
    }

    // 提交成功后主会话投影追平 → 清除本地预览（子会话提交不影响主视图预览状态）
    if (
      this.lastSubmittedEffortId &&
      this.lastSubmittedSessionId === next.activeSessionId &&
      next.effort.effortId === this.lastSubmittedEffortId
    ) {
      this.lastSubmittedEffortId = null
      this.lastSubmittedSessionId = null
      if (this.interaction.getSnapshot().effortPreviewTier) {
        this.interaction.set(current => ({ ...current, effortPreviewTier: null }))
      }
      this.neon.setTier(this.effectiveTier())
    }

    this.squad.sync(next.subagents, { teamEnabled: next.team.enabled, sessionId: next.activeSessionId })
    this.prevBridge = next
  }

  private clearTransientStates(): void {
    if (this.doneTimer) {
      this.timers.clearTimeout(this.doneTimer)
      this.doneTimer = null
    }
    if (this.errorTimer) {
      this.timers.clearTimeout(this.errorTimer)
      this.errorTimer = null
    }
    const current = this.interaction.getSnapshot()
    if (current.doneUntil !== 0 || current.errorUntil !== 0) {
      this.interaction.set(prev => ({ ...prev, doneUntil: 0, errorUntil: 0 }))
    }
    this.neon.clearPulse()
  }

  /** 清除 done / error 瞬时状态与霓虹脉冲（新输入或演示模拟复位时使用）。 */
  clearTransient(): void {
    if (this.disposed) return
    this.clearTransientStates()
  }

  // ---------------------------------------------------------------------------
  // 定位反馈
  // ---------------------------------------------------------------------------

  pulseLanding(): void {
    if (this.disposed) return
    const now = Date.now()
    if (this.landingTimer) this.timers.clearTimeout(this.landingTimer)
    this.interaction.set(prev => ({ ...prev, landingUntil: now + LANDING_BOUNCE_MS }))
    this.landingTimer = this.timers.setTimeout(() => {
      this.landingTimer = null
      if (this.disposed) return
      this.interaction.set(prev => ({ ...prev, landingUntil: 0 }))
    }, LANDING_BOUNCE_MS)
  }

  // ---------------------------------------------------------------------------
  // 推理等级 / 模型切换 / 团队开关
  // ---------------------------------------------------------------------------

  /**
   * 按 sessionId 独立解析该会话的 ModelDirectory（不再共享主视图的全局目录绑定）。
   * 目录缺失或会话尚未建立 scope 时返回 null，由调用方回退到 remote 命名空间接口。
   */
  resolveSessionDirectory(sessionId: string | null | undefined): ModelDirectoryHandle | null {
    if (!sessionId) return null
    const service = this.bridge.getModelDirectoriesService()
    if (!service) return null
    try {
      const directory = service.directoryFor?.(sessionId)
      if (!directory) return null
      if (!this.loadedDirectories.has(sessionId)) {
        this.loadedDirectories.add(sessionId)
        try {
          const loaded = directory.load?.()
          if (loaded && typeof (loaded as Promise<unknown>).catch === 'function') {
            ;(loaded as Promise<unknown>).catch(() => {
              this.loadedDirectories.delete(sessionId)
            })
          }
        } catch {
          this.loadedDirectories.delete(sessionId)
        }
      }
      return directory
    } catch {
      return null
    }
  }

  /**
   * 提交推理档位（按输入 sessionId 独立选择目录 / 命名空间通道）。
   * 三条路径统一归一化为 `{ ok: boolean }`；失败时清除预览并返回 `{ ok: false }`，
   * 由控件在自身旁边显示错误提示（不再用宠物气泡）。
   */
  async commitEffort(input: CommitEffortInput): Promise<CommitEffortResult> {
    return this.commitSelection({
      sessionId: input.sessionId,
      provider: input.provider,
      model: input.model,
      reasoningEffort: input.effortId,
      isSubagent: input.isSubagent,
      directory: input.directory,
      trackPreview: true,
    })
  }

  /** 提交模型切换（B 方案模型按钮）；走与档位提交相同的会话隔离通道。 */
  async commitModelSwitch(input: CommitModelInput): Promise<CommitEffortResult> {
    return this.commitSelection({
      sessionId: input.sessionId,
      provider: input.provider,
      model: input.model,
      reasoningEffort: input.reasoningEffort,
      isSubagent: input.isSubagent,
      directory: input.directory,
      trackPreview: false,
    })
  }

  private async commitSelection(input: CommitSelectionInput): Promise<CommitEffortResult> {
    if (this.disposed) return { ok: false, error: new Error('runtime disposed') }
    const { sessionId, provider, model, reasoningEffort, isSubagent } = input
    if (!sessionId) return { ok: false, error: new Error('missing sessionId') }
    // 仅主视图会话提交会驱动全局霓虹预览的追平/回退；子会话提交不干预根会话预览状态
    const isActiveSession = sessionId === this.bridge.getActiveSessionId()
    const trackPreview = input.trackPreview && reasoningEffort !== undefined
    if (trackPreview && isActiveSession) {
      this.lastSubmittedEffortId = reasoningEffort as string
      this.lastSubmittedSessionId = sessionId
      // 若宿主投影迟迟未追平，1.5s 后回退到投影档位，避免霓虹停留在预览态
      this.timers.setTimeout(() => {
        if (this.disposed) return
        if (this.lastSubmittedEffortId !== reasoningEffort || this.lastSubmittedSessionId !== sessionId) return
        this.lastSubmittedEffortId = null
        this.lastSubmittedSessionId = null
        if (this.interaction.getSnapshot().effortPreviewTier) {
          this.interaction.set(current => ({ ...current, effortPreviewTier: null }))
        }
        this.neon.setTier(this.effectiveTier())
      }, 1500)
    }

    const fail = (error?: unknown): CommitEffortResult => {
      if (isActiveSession) {
        if (
          trackPreview &&
          this.lastSubmittedEffortId === reasoningEffort &&
          this.lastSubmittedSessionId === sessionId
        ) {
          this.lastSubmittedEffortId = null
          this.lastSubmittedSessionId = null
        }
        if (trackPreview) this.setEffortPreview(null)
      }
      return { ok: false, error }
    }

    const baseRequest: { provider: string; model: string; reasoningEffort?: string } =
      reasoningEffort !== undefined
        ? { provider, model, reasoningEffort }
        : { provider, model }

    try {
      const directory = input.directory !== undefined
        ? input.directory
        : this.resolveSessionDirectory(sessionId)
      if (directory && typeof directory.select === 'function') {
        const result = await directory.select(baseRequest)
        if (isRemoteFailure(result)) return fail(errorOf(result))
        return { ok: true }
      }

      if (isSubagent) {
        const ns = this.bridge.getSubagentsNamespace()
        if (ns && typeof ns.selectModelByUser === 'function') {
          const result = await ns.selectModelByUser({ childSessionId: sessionId, ...baseRequest })
          if (isRemoteFailure(result)) return fail(errorOf(result))
          return { ok: true }
        }
        let subagents: { selectModelByUser?: (request: { childSessionId: string; provider: string; model: string; reasoningEffort?: string }) => unknown } | undefined
        try {
          subagents = this.bridge.getRemoteService()?.subagents
        } catch {
          subagents = undefined
        }
        if (!subagents || typeof subagents.selectModelByUser !== 'function') {
          return fail(new Error('subagent model selection unavailable'))
        }
        const result = await subagents.selectModelByUser({ childSessionId: sessionId, ...baseRequest })
        if (isRemoteFailure(result)) return fail(errorOf(result))
        return { ok: true }
      }

      const ns = this.bridge.getSessionNamespace()
      if (ns && typeof ns.selectModel === 'function') {
        const result = await ns.selectModel({ sessionId, ...baseRequest })
        if (isRemoteFailure(result)) return fail(errorOf(result))
        return { ok: true }
      }
      let session: { selectModel?: (request: { sessionId: string; provider: string; model: string; reasoningEffort?: string }) => unknown } | undefined
      try {
        session = this.bridge.getRemoteService()?.session
      } catch {
        session = undefined
      }
      if (!session || typeof session.selectModel !== 'function') {
        return fail(new Error('model selection unavailable'))
      }
      const result = await session.selectModel({ sessionId, ...baseRequest })
      if (isRemoteFailure(result)) return fail(errorOf(result))
      return { ok: true }
    } catch (error) {
      return fail(error)
    }
  }

  async setTeamEnabled(sessionId: string, enabled: boolean): Promise<TeamToggleResult> {
    if (this.disposed || !sessionId) return { ok: false, error: new Error('invalid session') }
    try {
      let handled = false
      const ns: AgentTeamsNamespace | undefined = this.bridge.getAgentTeamsNamespace()
      if (ns && typeof ns.setEnabled === 'function') {
        const result = await ns.setEnabled(sessionId, enabled)
        if (isRemoteFailure(result)) return { ok: false, error: errorOf(result) }
        handled = true
      } else {
        // 兼容无 ctx.inject 的测试最小桩：remote.agentTeams 可直接调用；真实宿主未注入时访问会抛错，
        // 这里捕获后视为命名空间不可用并返回 { ok: false }，不再静默成功。
        let remoteAgentTeams: AgentTeamsNamespace | undefined
        let accessError: unknown
        try {
          remoteAgentTeams = this.bridge.getRemoteService()?.agentTeams
        } catch (error) {
          // 真实宿主未 inject remote:agentTeams 时访问 remote.agentTeams 会抛
          // `cannot get property "remote:agentTeams" without inject`：保留原始错误供诊断/测试
          remoteAgentTeams = undefined
          accessError = error
        }
        if (remoteAgentTeams && typeof remoteAgentTeams.setEnabled === 'function') {
          const result = await remoteAgentTeams.setEnabled(sessionId, enabled)
          if (isRemoteFailure(result)) return { ok: false, error: errorOf(result) }
          handled = true
        }
        if (!handled) {
          return { ok: false, error: accessError ?? new Error('agent teams namespace unavailable') }
        }
      }
      if (!handled) return { ok: false, error: new Error('agent teams namespace unavailable') }
      try {
        const form = this.ctx.get?.<{ get?: (id: string) => { set?: (k: string, v: unknown) => unknown } | null | undefined }>('configForms')?.get?.('agent-team')
        const saved = form?.set?.('defaultEnabled', enabled)
        if (saved && typeof (saved as Promise<unknown>).catch === 'function') {
          ;(saved as Promise<unknown>).catch(() => {})
        }
      } catch {
        // 默认值同步失败不影响会话级切换
      }
      return { ok: true }
    } catch (error) {
      return { ok: false, error }
    }
  }

  // ---------------------------------------------------------------------------
  // 子代理跳转
  // ---------------------------------------------------------------------------

  openSubagentChat(entry: Pick<SubagentPetEntry, 'id' | 'parentId' | 'mode'>): boolean {
    if (!entry || entry.mode === 'external') return false
    const uri = buildSubagentChatUri(entry.id, entry.parentId, entry.mode)
    try {
      const sidebarRight = this.ctx.get?.<{
        openResource?: (uri: string, options?: Record<string, unknown>) => void
        open?: (uri: string) => void
        show?: (uri: string) => void
      }>('sidebarRight')
      if (sidebarRight && typeof sidebarRight.openResource === 'function') {
        sidebarRight.openResource(uri, { kind: 'subagentchat', preferNewPane: true })
        return true
      }
      if (sidebarRight && typeof sidebarRight.open === 'function') {
        sidebarRight.open(uri)
        return true
      }
      if (sidebarRight && typeof sidebarRight.show === 'function') {
        sidebarRight.show(uri)
        return true
      }
    } catch {
      // 侧栏服务缺失或抛错时静默降级
    }
    return false
  }

  setActiveSessionId(sessionId: string | null | undefined): void {
    this.bridge.setActiveSessionId(sessionId)
  }

  refreshComposer(): void {
    this.composer.refresh()
  }
}

/** 创建运行时实例（测试与插件入口共用）。 */
export function createPluginRuntime(ctx: DshClientContext): PluginRuntime {
  return new PluginRuntime(ctx)
}
