import {
  BUBBLE_DEFAULT_MS,
  DIALOGUE_POOLS,
  DONE_STATE_DURATION_MS,
  ERROR_STATE_DURATION_MS,
  FEED_AFFINITY_GAIN,
  FEED_ANIMATION_MS,
  IDLE_CHATTER_DELAY_MS,
  LANDING_BOUNCE_MS,
  PAT_AFFINITY_GAIN,
  PAT_ANIMATION_MS,
  PAT_COOLDOWN_MS,
  PLUGIN_ID,
  STYLE_IDS,
  TREATS_TURN_REWARD,
} from '../../shared/constants'
import type {
  BuddyStats,
  DshClientContext,
  ModelDirectoryHandle,
  PetVisualState,
  ReasoningEffortTier,
  RemoteResultLike,
  SubagentPetEntry,
} from '../../shared/types'
import {
  buildStateBubble,
  classifyToolName,
  computeBuddyStats,
  pickDialogue,
  resolvePetVisualState,
  shouldScorePat,
  type ToolFamily,
} from '../pet/buddy-interactions'
import { buildSubagentChatUri, SubagentSquadManager } from '../pet/subagent-squad'
import { buildGlassCss } from '../theme/glass-tokens'
import { GlassController } from '../theme/glass-controller'
import { buildNeonCss, NeonController } from '../theme/neon-controller'
import { buildUiCss } from '../theme/ui-styles'
import { ComposerAnchorTracker } from './composer-anchor'
import { PreferencesStore } from './preferences'
import { SessionBridge, type SessionBridgeState } from './session-bridge'
import { Store, TimerRegistry } from './store'

export interface RuntimeBubble {
  id: number
  text: string
  until: number
  state: PetVisualState
}

export interface RuntimeInteractionState {
  patKind: 'pat' | 'feed' | null
  patUntil: number
  patBurstId: number
  lastPatScoredAt: number
  doneUntil: number
  errorUntil: number
  bubble: RuntimeBubble | null
  simulatedState: PetVisualState | null
  effortPreviewTier: ReasoningEffortTier | null
  landingUntil: number
}

const INITIAL_INTERACTION: RuntimeInteractionState = {
  patKind: null,
  patUntil: 0,
  patBurstId: 0,
  lastPatScoredAt: 0,
  doneUntil: 0,
  errorUntil: 0,
  bubble: null,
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
  /** 目标会话是否为子代理（决定回退到 remote.subagents.selectModelByUser）。 */
  isSubagent: boolean
  /** 调用方按 props.sessionId 解析出的会话级模型目录；缺省时按 sessionId 即时解析。 */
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
  private bubbleSeq = 0
  private prevBridge: SessionBridgeState | null = null
  private prevRunning = false
  private lastSubmittedEffortId: string | null = null
  private lastSubmittedSessionId: string | null = null
  private loadedDirectories = new Set<string>()
  private idleTimer: ReturnType<typeof setTimeout> | null = null
  private bubbleTimer: ReturnType<typeof setTimeout> | null = null
  private patTimer: ReturnType<typeof setTimeout> | null = null
  private doneTimer: ReturnType<typeof setTimeout> | null = null
  private errorTimer: ReturnType<typeof setTimeout> | null = null
  private landingTimer: ReturnType<typeof setTimeout> | null = null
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

    // 偏好 → 霓虹开关 / 气泡静音
    this.cleanups.push(
      this.preferences.subscribe(() => {
        const prefs = this.preferences.get()
        this.neon.setEnabled(prefs.neonEnabled)
        if (prefs.muteBubbles) this.clearBubble()
        this.refreshIdleChatter()
      }),
    )
    this.neon.setEnabled(this.preferences.get().neonEnabled)

    // 会话桥 → 霓虹 / 主宠物状态 / 子宠物编队
    this.cleanups.push(this.bridge.store.subscribe(() => this.handleBridgeChange()))
    this.cleanups.push(this.squad.store.subscribe(() => this.refreshIdleChatter()))
    this.bridge.start()
    this.neon.setTier(this.effectiveTier())
    this.handleBridgeChange()
    this.refreshIdleChatter()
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
    this.idleTimer = null
    this.bubbleTimer = null
    this.patTimer = null
    this.doneTimer = null
    this.errorTimer = null
    this.landingTimer = null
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

  getStats(): BuddyStats {
    const prefs = this.preferences.get()
    return computeBuddyStats(prefs.petSpecies, prefs.nickname)
  }

  getToolFamily(): ToolFamily {
    return classifyToolName(this.bridge.getSnapshot().toolName)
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
  // 互动：抚摸 / 投喂 / 模拟 / 气泡
  // ---------------------------------------------------------------------------

  pat(): PatResult {
    if (this.disposed) {
      return { scored: false, affinity: this.preferences.get().affinity, burstId: 0 }
    }
    const now = Date.now()
    const interaction = this.interaction.getSnapshot()
    const scored = shouldScorePat(interaction.lastPatScoredAt, now, PAT_COOLDOWN_MS)
    if (scored) {
      this.preferences.incrementAffinity(PAT_AFFINITY_GAIN)
      this.interaction.set({
        ...this.interaction.getSnapshot(),
        lastPatScoredAt: now,
      })
    }
    const burstId = interaction.patBurstId + 1
    this.startPatting('pat', burstId, now, PAT_ANIMATION_MS)
    const text = pickDialogue(DIALOGUE_POOLS.pat)
    this.showBubble(text, 'patting', BUBBLE_DEFAULT_MS)
    this.refreshIdleChatter()
    return { scored, affinity: this.preferences.get().affinity, burstId }
  }

  feed(): FeedResult {
    if (this.disposed) {
      return { fed: false, treats: this.preferences.get().treats, affinity: this.preferences.get().affinity }
    }
    const now = Date.now()
    const prefs = this.preferences.get()
    if (prefs.treats <= 0) {
      this.showBubble(DIALOGUE_POOLS.feedEmpty, 'idle', BUBBLE_DEFAULT_MS)
      return { fed: false, treats: 0, affinity: prefs.affinity }
    }
    this.preferences.update({
      treats: prefs.treats - 1,
      affinity: prefs.affinity + FEED_AFFINITY_GAIN,
    })
    const burstId = this.interaction.getSnapshot().patBurstId + 1
    this.startPatting('feed', burstId, now, FEED_ANIMATION_MS)
    this.showBubble(pickDialogue(DIALOGUE_POOLS.feed), 'patting', FEED_ANIMATION_MS)
    this.refreshIdleChatter()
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
    this.interaction.set({
      ...this.interaction.getSnapshot(),
      patKind: kind,
      patUntil: now + duration,
      patBurstId: burstId,
    })
    this.patTimer = this.timers.setTimeout(() => {
      this.patTimer = null
      if (this.disposed) return
      const current = this.interaction.getSnapshot()
      if (current.patBurstId !== burstId) return
      this.interaction.set({ ...current, patKind: null, patUntil: 0 })
      this.refreshIdleChatter()
    }, duration)
  }

  showBubble(text: string, state: PetVisualState = 'idle', durationMs = BUBBLE_DEFAULT_MS): void {
    if (!text) return
    if (this.preferences.get().muteBubbles) return
    if (this.bubbleTimer) {
      this.timers.clearTimeout(this.bubbleTimer)
      this.bubbleTimer = null
    }
    const now = Date.now()
    const bubble: RuntimeBubble = { id: ++this.bubbleSeq, text, until: now + durationMs, state }
    this.interaction.set({ ...this.interaction.getSnapshot(), bubble })
    this.bubbleTimer = this.timers.setTimeout(() => {
      this.bubbleTimer = null
      if (this.disposed) return
      const current = this.interaction.getSnapshot()
      if (current.bubble?.id !== bubble.id) return
      this.interaction.set({ ...current, bubble: null })
      this.refreshIdleChatter()
    }, durationMs)
  }

  clearBubble(): void {
    if (this.bubbleTimer) {
      this.timers.clearTimeout(this.bubbleTimer)
      this.bubbleTimer = null
    }
    const current = this.interaction.getSnapshot()
    if (current.bubble) this.interaction.set({ ...current, bubble: null })
  }

  /** 演示页/调试：强制模拟 8 状态之一（null 恢复跟随真实会话状态）。 */
  setSimulatedState(state: PetVisualState | null): void {
    if (this.disposed) return
    const current = this.interaction.getSnapshot()
    this.interaction.set({ ...current, simulatedState: state })
    if (state === null) {
      this.clearBubble()
    } else {
      const prefs = this.preferences.get()
      const stats = computeBuddyStats(prefs.petSpecies, prefs.nickname)
      const text = buildStateBubble(state, null, {
        stats,
        tierLabel: this.neon.store.getSnapshot().tier === 'minimal' ? '极简' : this.bridge.getSnapshot().effort.label,
        toolFamily: 'shell',
      })
      if (text) this.showBubble(text, state, 60000)
      else this.clearBubble()
    }
    this.refreshIdleChatter()
  }

  setEffortPreview(tier: ReasoningEffortTier | null): void {
    const current = this.interaction.getSnapshot()
    if (current.effortPreviewTier === tier) return
    this.interaction.set({ ...current, effortPreviewTier: tier })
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
    this.interaction.set({
      ...this.interaction.getSnapshot(),
      doneUntil: now + DONE_STATE_DURATION_MS,
      errorUntil: 0,
    })
    this.neon.pulseDone()
    this.showBubble(pickDialogue(DIALOGUE_POOLS.done), 'done', DONE_STATE_DURATION_MS)
    this.doneTimer = this.timers.setTimeout(() => {
      this.doneTimer = null
      if (this.disposed) return
      this.interaction.set({ ...this.interaction.getSnapshot(), doneUntil: 0 })
      this.refreshIdleChatter()
    }, DONE_STATE_DURATION_MS)
    this.refreshIdleChatter()
  }

  triggerError(): void {
    if (this.disposed) return
    const now = Date.now()
    if (this.errorTimer) this.timers.clearTimeout(this.errorTimer)
    if (this.doneTimer) {
      this.timers.clearTimeout(this.doneTimer)
      this.doneTimer = null
    }
    this.interaction.set({
      ...this.interaction.getSnapshot(),
      errorUntil: now + ERROR_STATE_DURATION_MS,
      doneUntil: 0,
    })
    this.neon.pulseError(ERROR_STATE_DURATION_MS)
    const stats = this.getStats()
    this.showBubble(buildStateBubble('error', null, { stats }), 'error', ERROR_STATE_DURATION_MS)
    this.errorTimer = this.timers.setTimeout(() => {
      this.errorTimer = null
      if (this.disposed) return
      this.interaction.set({ ...this.interaction.getSnapshot(), errorUntil: 0 })
      this.refreshIdleChatter()
    }, ERROR_STATE_DURATION_MS)
    this.refreshIdleChatter()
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
      this.refreshIdleChatter()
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
        this.interaction.set({ ...this.interaction.getSnapshot(), effortPreviewTier: null })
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
        this.interaction.set({ ...this.interaction.getSnapshot(), effortPreviewTier: null })
      }
      this.neon.setTier(this.effectiveTier())
    }

    this.squad.sync(next.subagents, { teamEnabled: next.team.enabled, sessionId: next.activeSessionId })
    this.prevBridge = next
    this.refreshIdleChatter()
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
      this.interaction.set({ ...current, doneUntil: 0, errorUntil: 0 })
    }
    this.neon.clearPulse()
  }

  /** 清除 done / error 瞬时状态与霓虹脉冲（新输入或演示模拟复位时使用）。 */
  clearTransient(): void {
    if (this.disposed) return
    this.clearTransientStates()
    this.refreshIdleChatter()
  }

  // ---------------------------------------------------------------------------
  // 定位与归位
  // ---------------------------------------------------------------------------

  resetPlacement(): void {
    if (this.disposed) return
    this.preferences.resetPlacement()
    this.pulseLanding()
    this.showBubble('已归位到对话框上沿～', 'idle', BUBBLE_DEFAULT_MS)
  }

  pulseLanding(): void {
    if (this.disposed) return
    const now = Date.now()
    if (this.landingTimer) this.timers.clearTimeout(this.landingTimer)
    this.interaction.set({ ...this.interaction.getSnapshot(), landingUntil: now + LANDING_BOUNCE_MS })
    this.landingTimer = this.timers.setTimeout(() => {
      this.landingTimer = null
      if (this.disposed) return
      this.interaction.set({ ...this.interaction.getSnapshot(), landingUntil: 0 })
    }, LANDING_BOUNCE_MS)
  }

  // ---------------------------------------------------------------------------
  // 推理等级提交与团队开关
  // ---------------------------------------------------------------------------

  /**
   * 按 sessionId 独立解析该会话的 ModelDirectory（不再共享主视图的全局目录绑定）。
   * 目录缺失或会话尚未建立 scope 时返回 null，由调用方回退到 remote 接口。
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
   * 提交推理档位（按输入 sessionId 独立选择目录 / remote 通道）。
   * 三条路径统一归一化为 `{ ok: boolean }`；失败时清除预览、给出错误反馈并返回 `{ ok: false }`。
   */
  async commitEffort(input: CommitEffortInput): Promise<CommitEffortResult> {
    if (this.disposed) return { ok: false }
    const { sessionId, provider, model, effortId, isSubagent } = input
    if (!sessionId) return { ok: false }
    // 仅主视图会话提交会驱动全局霓虹预览的追平/回退；子会话提交不干预根会话预览状态
    const isActiveSession = sessionId === this.bridge.getActiveSessionId()
    if (isActiveSession) {
      this.lastSubmittedEffortId = effortId
      this.lastSubmittedSessionId = sessionId
      // 若宿主投影迟迟未追平，1.5s 后回退到投影档位，避免霓虹停留在预览态
      this.timers.setTimeout(() => {
        if (this.disposed) return
        if (this.lastSubmittedEffortId !== effortId || this.lastSubmittedSessionId !== sessionId) return
        this.lastSubmittedEffortId = null
        this.lastSubmittedSessionId = null
        if (this.interaction.getSnapshot().effortPreviewTier) {
          this.interaction.set({ ...this.interaction.getSnapshot(), effortPreviewTier: null })
        }
        this.neon.setTier(this.effectiveTier())
      }, 1500)
    }

    const fail = (error?: unknown): CommitEffortResult => {
      if (isActiveSession) {
        if (this.lastSubmittedEffortId === effortId && this.lastSubmittedSessionId === sessionId) {
          this.lastSubmittedEffortId = null
          this.lastSubmittedSessionId = null
        }
        this.setEffortPreview(null)
      }
      this.showBubble('切换推理等级失败，请稍后再试', 'error', BUBBLE_DEFAULT_MS)
      return { ok: false, error }
    }
    const isFailure = (result: unknown): boolean =>
      !!result && typeof result === 'object' && (result as RemoteResultLike).ok === false

    try {
      const directory = input.directory !== undefined
        ? input.directory
        : this.resolveSessionDirectory(sessionId)
      if (directory && typeof directory.select === 'function') {
        const result = await directory.select({ provider, model, reasoningEffort: effortId })
        if (isFailure(result)) return fail((result as { error?: unknown }).error)
        return { ok: true }
      }
      const remote = this.bridge.getRemoteService()
      if (isSubagent) {
        const fn = remote?.subagents?.selectModelByUser
        if (typeof fn !== 'function') return fail(new Error('subagent model selection unavailable'))
        const result = await fn({ childSessionId: sessionId, provider, model, reasoningEffort: effortId })
        if (isFailure(result)) return fail((result as { error?: unknown }).error)
        return { ok: true }
      }
      const fn = remote?.session?.selectModel
      if (typeof fn !== 'function') return fail(new Error('model selection unavailable'))
      const result = await fn({ sessionId, provider, model, reasoningEffort: effortId })
      if (isFailure(result)) return fail((result as { error?: unknown }).error)
      return { ok: true }
    } catch (error) {
      return fail(error)
    }
  }

  async setTeamEnabled(sessionId: string, enabled: boolean): Promise<TeamToggleResult> {
    if (this.disposed || !sessionId) return { ok: false }
    try {
      const remote = this.bridge.getRemoteService()
      const fn = remote?.agentTeams?.setEnabled
      if (typeof fn === 'function') {
        const result = await fn(sessionId, enabled)
        if (result && typeof result === 'object' && (result as RemoteResultLike).ok === false) {
          return { ok: false, error: (result as { error?: unknown }).error }
        }
      }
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

  // ---------------------------------------------------------------------------
  // 闲置碎碎念
  // ---------------------------------------------------------------------------

  private refreshIdleChatter(): void {
    if (this.disposed) return
    if (this.idleTimer) {
      this.timers.clearTimeout(this.idleTimer)
      this.idleTimer = null
    }
    const prefs = this.preferences.get()
    if (prefs.muteBubbles) return
    if (this.getVisualState() !== 'idle') return
    if (this.interaction.getSnapshot().bubble) return
    this.idleTimer = this.timers.setTimeout(() => {
      this.idleTimer = null
      if (this.disposed) return
      if (this.getVisualState() !== 'idle') return
      if (this.preferences.get().muteBubbles) return
      if (this.interaction.getSnapshot().bubble) return
      this.showBubble(pickDialogue(DIALOGUE_POOLS.idleChatter), 'idle', 4200)
      this.refreshIdleChatter()
    }, IDLE_CHATTER_DELAY_MS)
  }
}

/** 创建运行时实例（测试与插件入口共用）。 */
export function createPluginRuntime(ctx: DshClientContext): PluginRuntime {
  return new PluginRuntime(ctx)
}
