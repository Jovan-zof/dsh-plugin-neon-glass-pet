import {
  AFFINITY_TIERS,
  BUDDY_STAT_DEFINITIONS,
  DEFAULT_NICKNAMES,
  DIALOGUE_POOLS,
  HIGH_SNARK_THRESHOLD,
  PET_VISUAL_PRIORITY,
} from '../../shared/constants'
import type { BuddyStats, PetSpecies, PetVisualState } from '../../shared/types'

/** FNV-1a 32 位字符串哈希（确定性、无依赖）。 */
export function hashString(input: string): number {
  let hash = 0x811c9dc5
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i)
    hash = Math.imul(hash, 0x01000193) >>> 0
  }
  return hash >>> 0
}

/** 合并多个整数盐值的确定性混合哈希。 */
function mixHash(seed: number, salt: string): number {
  return hashString(`${seed.toString(36)}:${salt}`)
}

export function clampNickname(raw: string): string {
  return raw.replace(/\s+/g, ' ').trim().slice(0, 16)
}

export function getDisplayNickname(species: PetSpecies, nickname: string | null | undefined): string {
  const trimmed = typeof nickname === 'string' ? clampNickname(nickname) : ''
  return trimmed || DEFAULT_NICKNAMES[species] || DEFAULT_NICKNAMES.whale
}

/**
 * 5 维 Buddy 属性：基于物种 + 用户昵称的确定性哈希，分值落在 40~99。
 * 同一输入永远得到同一组属性；修改昵称或物种会得到新属性。
 */
export function computeBuddyStats(species: PetSpecies, nickname: string | null | undefined): BuddyStats {
  const display = getDisplayNickname(species, nickname)
  const seed = hashString(`${species}:${display}`)
  const stats = {} as BuddyStats
  BUDDY_STAT_DEFINITIONS.forEach((def, index) => {
    const mixed = mixHash(seed, def.key)
    const value = 40 + ((mixed + index * 29) % 60)
    stats[def.key] = value
  })
  return stats
}

export interface AffinityInfo {
  title: string
  level: number
  current: number
  next: number | null
  progress: number
}

export function getAffinityInfo(affinity: number): AffinityInfo {
  const value = Number.isFinite(affinity) && affinity > 0 ? Math.floor(affinity) : 0
  let index = 0
  for (let i = 0; i < AFFINITY_TIERS.length; i++) {
    if (value >= AFFINITY_TIERS[i]!.min) index = i
  }
  const tier = AFFINITY_TIERS[index]!
  const nextTier = AFFINITY_TIERS[index + 1] ?? null
  const next = nextTier ? nextTier.min : null
  const span = nextTier ? Math.max(1, nextTier.min - tier.min) : 1
  const progress = nextTier ? Math.min(1, Math.max(0, (value - tier.min) / span)) : 1
  return { title: tier.title, level: index + 1, current: value, next, progress }
}

export function getAffinityTitle(affinity: number): string {
  return getAffinityInfo(affinity).title
}

export function pickDialogue(pool: readonly string[], random: () => number = Math.random): string {
  if (pool.length === 0) return ''
  const index = Math.min(pool.length - 1, Math.max(0, Math.floor(random() * pool.length)))
  return pool[index] ?? pool[0]!
}

/** 报错吐槽：高 Snark 切换为更毒舌的版本。 */
export function pickErrorDialogue(stats: BuddyStats, random: () => number = Math.random): string {
  return pickDialogue(stats.snark >= HIGH_SNARK_THRESHOLD ? DIALOGUE_POOLS.errorSnarkHigh : DIALOGUE_POOLS.errorSnarkLow, random)
}

export type ToolFamily = 'shell' | 'read' | 'edit' | 'other'

/** 识别 shell / read / edit 工具族（用于 tool 状态动画与气泡文案）。 */
export function classifyToolName(name: string | null | undefined): ToolFamily {
  const lower = (name ?? '').toLowerCase()
  if (!lower) return 'other'
  if (/(^|[_\-.]:)(bash|shell|pwsh|powershell|terminal|cmd|exec|command|sh|zsh|run)([_\-. ]|$)/.test(lower) || /bash|shell|pwsh|powershell|terminal|exec/.test(lower)) {
    return 'shell'
  }
  if (/read|cat|grep|glob|search|list|ls|find|view|inspect|query/.test(lower)) return 'read'
  if (/edit|write|patch|replace|create|delete|remove|move|rename|apply|modify|insert/.test(lower)) return 'edit'
  return 'other'
}

export function toolBubbleText(family: ToolFamily | string | null | undefined): string {
  switch (family) {
    case 'shell':
      return DIALOGUE_POOLS.toolShell
    case 'read':
      return DIALOGUE_POOLS.toolRead
    case 'edit':
      return DIALOGUE_POOLS.toolEdit
    default:
      return DIALOGUE_POOLS.toolOther
  }
}

export function thinkingBubbleText(tierLabel?: string | null): string {
  return tierLabel ? `深度推演中 (${tierLabel})...` : '深度推演中...'
}

export interface VisualStateFlags {
  dragging?: boolean
  patting?: boolean
  error?: boolean
  done?: boolean
  tool?: boolean
  streaming?: boolean
  thinking?: boolean
  /** 演示页/调试用状态模拟（不覆盖 dragging / patting 即时交互）。 */
  simulated?: PetVisualState | null
}

/**
 * 8 状态优先级解析（高 → 低）：
 * dragging > patting > error > done > tool > streaming > thinking > idle。
 */
export function resolvePetVisualState(flags: VisualStateFlags): PetVisualState {
  if (flags.dragging) return 'dragging'
  if (flags.patting) return 'patting'
  if (flags.simulated && flags.simulated !== 'dragging' && flags.simulated !== 'patting' && PET_VISUAL_PRIORITY.includes(flags.simulated)) {
    return flags.simulated
  }
  if (flags.error) return 'error'
  if (flags.done) return 'done'
  if (flags.tool) return 'tool'
  if (flags.streaming) return 'streaming'
  if (flags.thinking) return 'thinking'
  return 'idle'
}

export interface BubbleContext {
  stats: BuddyStats
  tierLabel?: string | null
  toolFamily?: ToolFamily
  random?: () => number
}

/** 按当前视觉状态生成气泡台词；streaming 收起长文字气泡避免遮挡阅读，idle 默认静默。 */
export function buildStateBubble(
  state: PetVisualState,
  patKind: 'pat' | 'feed' | null,
  ctx: BubbleContext,
): string {
  const random = ctx.random ?? Math.random
  switch (state) {
    case 'dragging':
      return '要搬去哪儿～'
    case 'patting':
      return patKind === 'feed' ? pickDialogue(DIALOGUE_POOLS.feed, random) : pickDialogue(DIALOGUE_POOLS.pat, random)
    case 'error':
      return pickErrorDialogue(ctx.stats, random)
    case 'done':
      return pickDialogue(DIALOGUE_POOLS.done, random)
    case 'tool':
      return toolBubbleText(ctx.toolFamily)
    case 'streaming':
      return ''
    case 'thinking':
      return thinkingBubbleText(ctx.tierLabel)
    case 'idle':
    default:
      return ''
  }
}

/** 交互冷却与计分判定（纯函数）：距离上次计分满 3000ms 才再次 +1 好感。 */
export function shouldScorePat(lastScoredAt: number, now: number, cooldownMs: number): boolean {
  if (!Number.isFinite(lastScoredAt) || lastScoredAt <= 0) return true
  return now - lastScoredAt >= cooldownMs
}
