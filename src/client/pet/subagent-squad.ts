import {
  CELEBRATION_DURATION_MS,
  EXIT_FADE_DURATION_MS,
  MAX_VISIBLE_MINIPETS,
  SUBAGENT_ROLE_STYLE,
} from '../../shared/constants'
import type {
  PetSpecies,
  SubagentPetEntry,
  SubagentPetInput,
  SubagentRoleBadge,
} from '../../shared/types'
import { hashString } from './buddy-interactions'
import { Store } from '../runtime/store'

const SPECIES_CYCLE: readonly PetSpecies[] = ['whale', 'cat', 'otter']

/** 为子代理确定性地分配一只迷你子宠物物种。 */
export function variantForId(id: string): PetSpecies {
  const index = hashString(id || 'subagent') % SPECIES_CYCLE.length
  return SPECIES_CYCLE[index] ?? 'whale'
}

const ROLE_KEYWORDS: ReadonlyArray<{ badge: SubagentRoleBadge; pattern: RegExp }> = [
  { badge: 'scout', pattern: /scout|explore|search|侦察|探索|搜索/i },
  { badge: 'builder', pattern: /build|code|dev|implement|构建|开发|实现/i },
  { badge: 'reviewer', pattern: /review|test|audit|审查|评审|测试/i },
  { badge: 'researcher', pattern: /research|analy|investigat|调研|分析|研究/i },
  { badge: 'planner', pattern: /plan|architect|design|规划|计划|设计/i },
  { badge: 'worker', pattern: /worker|team|协作|执行/i },
]

/** 根据子代理角色/名称确定分工徽标（确定性）。 */
export function roleBadgeFor(role: string | null | undefined, name: string | null | undefined, id: string): SubagentRoleBadge {
  const haystack = `${role ?? ''} ${name ?? ''}`
  for (const { badge, pattern } of ROLE_KEYWORDS) {
    if (pattern.test(haystack)) return badge
  }
  const order: SubagentRoleBadge[] = ['scout', 'builder', 'reviewer', 'researcher', 'planner', 'worker']
  return order[hashString(id || 'worker') % order.length] ?? 'worker'
}

export function roleColorFor(badge: SubagentRoleBadge): string {
  return SUBAGENT_ROLE_STYLE[badge]?.color ?? '#38bdf8'
}

export const ROLE_PROP_GLYPH: Record<SubagentRoleBadge, string> = {
  scout: '🔍',
  builder: '🔧',
  reviewer: '🧐',
  researcher: '🔬',
  planner: '🗒️',
  worker: '⚙️',
}

/** 构建本地子代理会话的侧栏资源地址（与 DSH subagentchat 协议一致）。 */
export function buildSubagentChatUri(childId: string, parentId: string, mode: string): string {
  return `dsh-resource://subagentchat/session/${encodeURIComponent(childId)}?parent=${encodeURIComponent(parentId)}&mode=${encodeURIComponent(mode)}`
}

export interface SquadSnapshot {
  entries: SubagentPetEntry[]
  visible: SubagentPetEntry[]
  hidden: SubagentPetEntry[]
  overflowCount: number
  total: number
  teamEnabled: boolean
  /** 溢出的子代理数量（> 0 时显示 `+N 小队` 徽章）。 */
  overflowBadgeText: string
}

export interface SquadManagerOptions {
  now?: () => number
  celebrateMs?: number
  exitMs?: number
  maxVisible?: number
  setTimer?: (fn: () => void, ms: number) => ReturnType<typeof setTimeout>
  clearTimer?: (handle: ReturnType<typeof setTimeout>) => void
}

const EMPTY_SNAPSHOT: SquadSnapshot = {
  entries: [],
  visible: [],
  hidden: [],
  overflowCount: 0,
  total: 0,
  teamEnabled: false,
  overflowBadgeText: '',
}

/**
 * Subagent 子宠物编队状态机：
 * - 任意子代理出现即生成迷你子宠物（active / attention）；
 * - 状态变为 done 后进入 celebrating 维持 3000ms 再移除（不因重复 sync 重置计时）；
 * - 从目录消失的活跃子代理经 exiting 淡出 450ms 后移除；
 * - 同屏最多 4 只可见，超出折叠为 `+N 小队`。
 */
export class SubagentSquadManager {
  readonly store: Store<SquadSnapshot> = new Store<SquadSnapshot>(EMPTY_SNAPSHOT)

  private entries: SubagentPetEntry[] = []
  private teamEnabled = false
  /** 已庆祝退场或初始即为历史 done 的子代理 id：除非重新变为 running，否则不再入场。 */
  private dismissedDoneIds = new Set<string>()
  private lastSessionId: string | null = null
  private timer: ReturnType<typeof setTimeout> | null = null
  private disposed = false
  private readonly now: () => number
  private readonly celebrateMs: number
  private readonly exitMs: number
  private readonly maxVisible: number
  private readonly setTimer: (fn: () => void, ms: number) => ReturnType<typeof setTimeout>
  private readonly clearTimer: (handle: ReturnType<typeof setTimeout>) => void

  constructor(options: SquadManagerOptions = {}) {
    this.now = options.now ?? (() => Date.now())
    this.celebrateMs = options.celebrateMs ?? CELEBRATION_DURATION_MS
    this.exitMs = options.exitMs ?? EXIT_FADE_DURATION_MS
    this.maxVisible = options.maxVisible ?? MAX_VISIBLE_MINIPETS
    this.setTimer = options.setTimer ?? ((fn, ms) => setTimeout(fn, ms))
    this.clearTimer = options.clearTimer ?? (handle => clearTimeout(handle))
  }

  getSnapshot(): SquadSnapshot {
    return this.store.getSnapshot()
  }

  subscribe = (listener: () => void): (() => void) => this.store.subscribe(listener)

  sync(inputs: readonly SubagentPetInput[], options: { teamEnabled?: boolean; sessionId?: string | null } = {}): SquadSnapshot {
    if (this.disposed) return this.getSnapshot()
    const now = this.now()
    let changed = false
    if (typeof options.teamEnabled === 'boolean' && this.teamEnabled !== options.teamEnabled) {
      this.teamEnabled = options.teamEnabled
      changed = true
    }
    // 切换根会话：清空旧会话编队与“已退场”记忆，避免跨会话串台
    if (options.sessionId !== undefined && options.sessionId !== this.lastSessionId) {
      if (this.lastSessionId !== null) {
        if (this.entries.length > 0) {
          this.entries = []
          changed = true
        }
        this.dismissedDoneIds.clear()
        if (this.timer !== null) {
          try {
            this.clearTimer(this.timer)
          } catch {
            // ignore
          }
          this.timer = null
        }
      }
      this.lastSessionId = options.sessionId ?? null
    }

    const existingById = new Map(this.entries.map(entry => [entry.id, entry] as const))
    const seen = new Set<string>()

    for (const input of inputs) {
      if (!input || typeof input.id !== 'string') continue
      seen.add(input.id)
      const badge = roleBadgeFor(input.role, input.name, input.id)
      const roleColor = roleColorFor(badge)
      // 已退场/历史 done 的子代理：仅当重新 running 时才允许再次入场
      if (this.dismissedDoneIds.has(input.id)) {
        if (input.status !== 'running') continue
        this.dismissedDoneIds.delete(input.id)
      }
      const existing = existingById.get(input.id)
      if (!existing) {
        if (input.status === 'done') {
          // 初始加载时已是 done 的历史子代理不播放入场/庆祝动画
          this.dismissedDoneIds.add(input.id)
          continue
        }
        const attention = input.status === 'error' || input.status === 'attention'
        const created: SubagentPetEntry = {
          ...input,
          speciesVariant: input.speciesVariant || variantForId(input.id),
          phase: attention ? 'attention' : 'active',
          roleBadge: badge,
          roleColor,
          enteredAt: now,
          phaseChangedAt: now,
          celebrating: false,
        }
        this.entries.push(created)
        changed = true
        continue
      }
      // 更新展示字段
      const nextPhase = existing.phase
      let phase = nextPhase
      let phaseChangedAt = existing.phaseChangedAt
      let celebrating = existing.celebrating

      if (input.status === 'done') {
        if (existing.phase !== 'celebrating' && existing.phase !== 'exiting') {
          phase = 'celebrating'
          phaseChangedAt = now
          celebrating = true
        }
      } else if (input.status === 'error' || input.status === 'attention') {
        if (existing.phase !== 'celebrating' && existing.phase !== 'exiting' && existing.phase !== 'attention') {
          phase = 'attention'
          phaseChangedAt = now
        }
        celebrating = false
      } else {
        // running / idle：离开庆祝/警示态回到活跃
        if (existing.phase === 'celebrating' || existing.phase === 'attention' || existing.phase === 'exiting') {
          phase = 'active'
          phaseChangedAt = now
          celebrating = false
        }
      }

      if (
        existing.name !== input.name ||
        existing.label !== input.label ||
        existing.role !== input.role ||
        existing.mode !== input.mode ||
        existing.status !== input.status ||
        existing.taskSubject !== input.taskSubject ||
        existing.parentId !== input.parentId ||
        existing.phase !== phase ||
        existing.phaseChangedAt !== phaseChangedAt ||
        existing.celebrating !== celebrating ||
        existing.roleBadge !== badge ||
        existing.roleColor !== roleColor
      ) {
        existing.name = input.name
        existing.label = input.label
        existing.role = input.role
        existing.mode = input.mode
        existing.status = input.status
        existing.taskSubject = input.taskSubject
        existing.parentId = input.parentId
        existing.phase = phase
        existing.phaseChangedAt = phaseChangedAt
        existing.celebrating = celebrating
        existing.roleBadge = badge
        existing.roleColor = roleColor
        changed = true
      }
    }

    // 目录中消失的子代理进入 exiting 淡出
    for (const entry of this.entries) {
      if (seen.has(entry.id)) continue
      if (entry.phase !== 'exiting') {
        entry.phase = 'exiting'
        entry.phaseChangedAt = now
        entry.celebrating = false
        changed = true
      }
    }

    if (this.pruneExpired(now)) changed = true
    this.schedule(now)
    if (changed) this.publish()
    return this.getSnapshot()
  }

  /** 推进到期检查（定时器或测试手动调用）。 */
  tick(nowArg?: number): SquadSnapshot {
    if (this.disposed) return this.getSnapshot()
    const now = nowArg ?? this.now()
    const removed = this.pruneExpired(now)
    this.schedule(now)
    if (removed) this.publish()
    return this.getSnapshot()
  }

  dispose(): void {
    if (this.disposed) return
    this.disposed = true
    if (this.timer !== null) {
      try {
        this.clearTimer(this.timer)
      } catch {
        // ignore
      }
      this.timer = null
    }
    this.entries = []
    this.dismissedDoneIds.clear()
    this.lastSessionId = null
  }

  private pruneExpired(now: number): boolean {
    const kept: SubagentPetEntry[] = []
    let removed = false
    for (const entry of this.entries) {
      const expired = entry.phase === 'celebrating'
        ? now - entry.phaseChangedAt >= this.celebrateMs
        : entry.phase === 'exiting'
          ? now - entry.phaseChangedAt >= this.exitMs
          : false
      if (!expired) {
        kept.push(entry)
        continue
      }
      removed = true
      // 庆祝完成的子代理记住其 id，避免下一次 sync 将其当作新子代理“诈尸复活”
      if (entry.phase === 'celebrating' || entry.status === 'done') {
        this.dismissedDoneIds.add(entry.id)
      }
    }
    if (removed) this.entries = kept
    return removed
  }

  private computeNextDeadline(): number | null {
    let next: number | null = null
    for (const entry of this.entries) {
      let deadline: number | null = null
      if (entry.phase === 'celebrating') deadline = entry.phaseChangedAt + this.celebrateMs
      else if (entry.phase === 'exiting') deadline = entry.phaseChangedAt + this.exitMs
      if (deadline !== null && (next === null || deadline < next)) next = deadline
    }
    return next
  }

  private schedule(now: number): void {
    if (this.timer !== null) {
      this.clearTimer(this.timer)
      this.timer = null
    }
    if (this.disposed) return
    const deadline = this.computeNextDeadline()
    if (deadline === null) return
    const delay = Math.max(0, deadline - now)
    this.timer = this.setTimer(() => {
      this.timer = null
      if (this.disposed) return
      const current = this.now()
      const removed = this.pruneExpired(current)
      this.schedule(current)
      if (removed) this.publish()
    }, delay)
  }

  private publish(): void {
    const entries = this.entries.slice()
    const visible = entries.slice(0, this.maxVisible)
    const hidden = entries.slice(this.maxVisible)
    const overflowCount = hidden.length
    this.store.set({
      entries,
      visible,
      hidden,
      overflowCount,
      total: entries.length,
      teamEnabled: this.teamEnabled,
      overflowBadgeText: overflowCount > 0 ? `+${overflowCount} 小队` : '',
    })
  }
}
