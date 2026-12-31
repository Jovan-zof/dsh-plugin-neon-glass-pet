import { PET_VISUAL_PRIORITY } from '../../shared/constants'
import type { PetVisualState } from '../../shared/types'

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

/** 交互冷却与计分判定（纯函数）：距离上次计分满 3000ms 才再次 +1 好感。 */
export function shouldScorePat(lastScoredAt: number, now: number, cooldownMs: number): boolean {
  if (!Number.isFinite(lastScoredAt) || lastScoredAt <= 0) return true
  return now - lastScoredAt >= cooldownMs
}
