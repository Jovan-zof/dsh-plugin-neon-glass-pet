import {
  CANONICAL_EFFORT_ORDER,
  DONE_FLASH_DURATION_MS,
  ERROR_STATE_DURATION_MS,
  NEON_IDLE_OPACITY,
  NEON_TIER_VISUALS,
} from '../../shared/constants'
import type { ReasoningEffortTier } from '../../shared/types'
import { Store, TimerRegistry } from '../runtime/store'

export type NeonPhase = 'idle' | 'running' | 'done' | 'error'
export type NeonBasePhase = 'idle' | 'running'

export interface NeonState {
  enabled: boolean
  tier: ReasoningEffortTier
  basePhase: NeonBasePhase
  /** 实际展示的阶段（包含 done/error 瞬时脉冲）。 */
  phase: NeonPhase
}

const NEON_CSS_VARS = [
  '--dsh-neon-color-1',
  '--dsh-neon-color-2',
  '--dsh-neon-color-3',
  '--dsh-neon-color-4',
  '--dsh-neon-speed',
  '--dsh-neon-idle-speed',
  '--dsh-neon-sweep-speed',
  '--dsh-neon-idle-sweep-speed',
  '--dsh-neon-glow',
  '--dsh-neon-opacity',
] as const

/** off 类档位识别（不再映射到 minimal 显示）。 */
const OFF_TIER_RE = /^(off|none|disabled|0|no|关闭|關閉|关|關|不推理|无|無|无推理)$/i

function matchCanonicalTier(id: string): ReasoningEffortTier | null {
  const lower = id.trim().toLowerCase()
  if (!lower) return null
  if (OFF_TIER_RE.test(lower)) return 'off'
  if (lower === 'minimal' || lower === 'min') return 'minimal'
  if (lower === 'low' || lower === 'light') return 'low'
  if (lower === 'medium' || lower === 'med' || lower === 'normal' || lower === 'default') return 'medium'
  if (lower === 'high' || lower === 'deep') return 'high'
  if (lower === 'max' || lower === 'maximum' || lower === 'xhigh' || lower === 'extreme' || lower === 'ultra') return 'max'
  return null
}

/**
 * 把模型实际 effort id 归一化为 5 档霓虹视觉等级。
 * 先按常见命名精确/模糊匹配；未知命名则按该模型离散档位中的相对位置映射。
 */
export function tierForEffort(
  effortId: string | null | undefined,
  availableIds: readonly string[] = [],
): ReasoningEffortTier {
  if (typeof effortId === 'string' && effortId.trim()) {
    const direct = matchCanonicalTier(effortId)
    if (direct) return direct
  }
  if (availableIds.length > 0) {
    const index = typeof effortId === 'string' ? availableIds.indexOf(effortId) : -1
    if (index >= 0) {
      const byName = matchCanonicalTier(availableIds[index] ?? '')
      if (byName) return byName
      if (availableIds.length === 1) return 'medium'
      const position = Math.round((index / (availableIds.length - 1)) * (CANONICAL_EFFORT_ORDER.length - 1))
      return CANONICAL_EFFORT_ORDER[position] ?? 'medium'
    }
  }
  return 'medium'
}

/** 导出一档霓虹对应的 CSS 变量值（纯函数，便于测试与演示）。 */
export function neonCssVariables(tier: ReasoningEffortTier): Record<string, string> {
  const visual = NEON_TIER_VISUALS[tier] ?? NEON_TIER_VISUALS.medium
  return {
    '--dsh-neon-color-1': visual.colors[0],
    '--dsh-neon-color-2': visual.colors[1],
    '--dsh-neon-color-3': visual.colors[2],
    '--dsh-neon-color-4': visual.colors[3],
    '--dsh-neon-speed': `${visual.speedSec}s`,
    '--dsh-neon-idle-speed': `${visual.idleSpeedSec}s`,
    // 焦散扫光比主环更快（约 0.55×），运行时与待机态分别对应
    '--dsh-neon-sweep-speed': `${Number((visual.speedSec * 0.55).toFixed(3))}s`,
    '--dsh-neon-idle-sweep-speed': `${Number((visual.idleSpeedSec * 0.55).toFixed(3))}s`,
    '--dsh-neon-glow': String(visual.glowIntensity),
  }
}

/** 生成霓虹灯条样式（@property --dsh-neon-angle + conic-gradient 环绕输入框，Prism 光学风）。 */
export function buildNeonCss(): string {
  return `
@property --dsh-neon-angle {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}

@keyframes dsh-ngp-neon-spin {
  to { --dsh-neon-angle: 360deg; }
}

@keyframes dsh-ngp-neon-done-flash {
  0% { filter: drop-shadow(0 0 0 rgba(34, 197, 94, 0)); }
  35% { filter: drop-shadow(0 0 18px rgba(34, 197, 94, 0.95)); }
  100% { filter: drop-shadow(0 0 4px rgba(34, 197, 94, 0.35)); }
}

@keyframes dsh-ngp-neon-error-pulse {
  0%, 100% { opacity: 0.55; filter: drop-shadow(0 0 4px rgba(239, 68, 68, 0.55)); }
  50% { opacity: 1; filter: drop-shadow(0 0 18px rgba(239, 68, 68, 0.95)); }
}

/* Prism 光学风灯条：锐利 2px 折光环 + 四角棱镜高光点 + 双层色散 bloom + 白色焦散扫光。
   配色只使用当前档位的 --dsh-neon-color-* 与白色高光，不引入固定紫罗兰色。 */
.ngp-neon-frame {
  position: fixed;
  pointer-events: none;
  z-index: 64;
  box-sizing: border-box;
  border-radius: 22px;
  padding: 2px;
  background:
    radial-gradient(circle at 14px 14px, rgba(255, 255, 255, 0.96) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    radial-gradient(circle at calc(100% - 14px) 14px, rgba(255, 255, 255, 0.92) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    radial-gradient(circle at 14px calc(100% - 14px), rgba(255, 255, 255, 0.9) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    radial-gradient(circle at calc(100% - 14px) calc(100% - 14px), rgba(255, 255, 255, 0.96) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    conic-gradient(
      from var(--dsh-neon-angle),
      var(--dsh-neon-color-1, #3b82f6),
      var(--dsh-neon-color-2, #6366f1),
      var(--dsh-neon-color-3, #818cf8),
      var(--dsh-neon-color-4, #38bdf8),
      var(--dsh-neon-color-1, #3b82f6)
    );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  opacity: var(--dsh-neon-opacity, 0.42);
  animation: dsh-ngp-neon-spin var(--dsh-neon-idle-speed, 6.6s) linear infinite;
  filter:
    drop-shadow(0 0 calc(5px * var(--dsh-neon-glow, 0.8)) var(--dsh-neon-color-2, #6366f1))
    drop-shadow(0 0 calc(16px * var(--dsh-neon-glow, 0.8)) var(--dsh-neon-color-1, #3b82f6));
  transition: opacity 260ms ease;
  will-change: opacity;
}

/* 焦散扫光：白色高光沿环反向扫过（模拟棱镜折光色散） */
.ngp-neon-frame::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: inherit;
  background: conic-gradient(
    from var(--dsh-neon-angle),
    rgba(255, 255, 255, 0) 0deg,
    rgba(255, 255, 255, 0.92) 26deg,
    rgba(255, 255, 255, 0.18) 46deg,
    rgba(255, 255, 255, 0) 72deg,
    rgba(255, 255, 255, 0) 172deg,
    rgba(255, 255, 255, 0.72) 204deg,
    rgba(255, 255, 255, 0) 236deg,
    rgba(255, 255, 255, 0) 360deg
  );
  -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
  mask-composite: exclude;
  animation: dsh-ngp-neon-spin var(--dsh-neon-idle-sweep-speed, 3.6s) linear infinite reverse;
  mix-blend-mode: screen;
  opacity: 0.6;
  pointer-events: none;
}

html[data-ngp-neon-enabled="off"] .ngp-neon-frame {
  display: none;
}

html[data-ngp-neon-state="idle"] .ngp-neon-frame {
  animation-duration: var(--dsh-neon-idle-speed, 6.6s);
  opacity: 0.42;
}

html[data-ngp-neon-state="idle"] .ngp-neon-frame::before {
  animation-duration: var(--dsh-neon-idle-sweep-speed, 3.6s);
  opacity: 0.55;
}

html[data-ngp-neon-state="running"] .ngp-neon-frame {
  animation-duration: var(--dsh-neon-speed, 3s);
  opacity: 1;
}

html[data-ngp-neon-state="running"] .ngp-neon-frame::before {
  animation-duration: var(--dsh-neon-sweep-speed, 1.65s);
  opacity: 1;
}

html[data-ngp-neon-state="done"] .ngp-neon-frame {
  --dsh-neon-color-1: #22c55e;
  --dsh-neon-color-2: #4ade80;
  --dsh-neon-color-3: #86efac;
  --dsh-neon-color-4: #10b981;
  animation: dsh-ngp-neon-spin var(--dsh-neon-speed, 3s) linear infinite,
    dsh-ngp-neon-done-flash 900ms ease-out both;
  animation-duration: var(--dsh-neon-speed, 3s), 900ms;
  opacity: 1;
}

html[data-ngp-neon-state="done"] .ngp-neon-frame::before {
  animation-duration: var(--dsh-neon-sweep-speed, 1.65s);
  opacity: 1;
}

html[data-ngp-neon-state="error"] .ngp-neon-frame {
  background:
    radial-gradient(circle at 14px 14px, rgba(255, 255, 255, 0.92) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    radial-gradient(circle at calc(100% - 14px) 14px, rgba(255, 255, 255, 0.9) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    radial-gradient(circle at 14px calc(100% - 14px), rgba(255, 255, 255, 0.88) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    radial-gradient(circle at calc(100% - 14px) calc(100% - 14px), rgba(255, 255, 255, 0.92) 0 1.2px, rgba(255, 255, 255, 0) 3.4px),
    conic-gradient(
      from var(--dsh-neon-angle),
      #ef4444,
      #f97316,
      #ef4444,
      #b91c1c,
      #ef4444
    );
  animation: dsh-ngp-neon-spin var(--dsh-neon-speed, 3s) linear infinite,
    dsh-ngp-neon-error-pulse 700ms ease-in-out infinite;
  opacity: 1;
}

html[data-ngp-neon-state="error"] .ngp-neon-frame::before {
  animation-duration: var(--dsh-neon-sweep-speed, 1.65s);
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .ngp-neon-frame,
  .ngp-neon-frame::before {
    animation: none !important;
  }
}
`.trim()
}

/**
 * 流动霓虹控制器：把推理档位与运行/空闲/完成/报错阶段写入
 * `html[data-ngp-neon-*]` 与 `--dsh-neon-*` CSS 变量。
 */
export class NeonController {
  readonly store: Store<NeonState> = new Store<NeonState>({
    enabled: true,
    tier: 'medium',
    basePhase: 'idle',
    phase: 'idle',
  })

  private timers = new TimerRegistry()
  private pulse: 'done' | 'error' | null = null
  private pulseTimer: ReturnType<typeof setTimeout> | null = null
  private disposed = false
  private doc: Document | undefined

  constructor(doc: Document | undefined = typeof document !== 'undefined' ? document : undefined) {
    this.doc = doc
  }

  start(): void {
    this.apply()
  }

  setEnabled(enabled: boolean): void {
    if (this.store.getSnapshot().enabled === enabled) return
    this.store.set({ ...this.store.getSnapshot(), enabled })
    this.apply()
  }

  setTier(tier: ReasoningEffortTier): void {
    if (this.store.getSnapshot().tier === tier) return
    this.store.set({ ...this.store.getSnapshot(), tier })
    this.apply()
  }

  setBasePhase(basePhase: NeonBasePhase): void {
    if (this.store.getSnapshot().basePhase === basePhase) return
    // 进入运行态时取消错误/完成脉冲，由调用方按需重新触发
    if (basePhase === 'running' && this.pulse === 'error') {
      this.clearPulseInternal()
    }
    this.store.set({ ...this.store.getSnapshot(), basePhase, phase: this.pulse ?? basePhase })
    this.apply()
  }

  /** 完成闪绿 900ms。 */
  pulseDone(): void {
    this.setPulse('done', DONE_FLASH_DURATION_MS)
  }

  /** 报错闪红脉冲（维持至错误状态结束）。 */
  pulseError(durationMs = ERROR_STATE_DURATION_MS): void {
    this.setPulse('error', durationMs)
  }

  clearPulse(): void {
    this.clearPulseInternal()
    this.store.set({ ...this.store.getSnapshot(), phase: this.store.getSnapshot().basePhase })
    this.apply()
  }

  dispose(): void {
    if (this.disposed) return
    this.disposed = true
    this.timers.clearAll()
    this.pulseTimer = null
    this.pulse = null
    const root = this.doc?.documentElement
    if (root) {
      for (const name of ['data-ngp-neon-enabled', 'data-ngp-neon-tier', 'data-ngp-neon-state', 'data-ngp-neon-speed']) {
        root.removeAttribute(name)
      }
      for (const name of NEON_CSS_VARS) root.style.removeProperty(name)
    }
  }

  private setPulse(kind: 'done' | 'error', durationMs: number): void {
    if (this.disposed) return
    if (this.pulseTimer) {
      this.timers.clearTimeout(this.pulseTimer)
      this.pulseTimer = null
    }
    this.pulse = kind
    this.store.set({ ...this.store.getSnapshot(), phase: kind })
    this.apply()
    this.pulseTimer = this.timers.setTimeout(() => {
      this.pulseTimer = null
      if (this.disposed) return
      this.pulse = null
      this.store.set({ ...this.store.getSnapshot(), phase: this.store.getSnapshot().basePhase })
      this.apply()
    }, durationMs)
  }

  private clearPulseInternal(): void {
    if (this.pulseTimer) {
      this.timers.clearTimeout(this.pulseTimer)
      this.pulseTimer = null
    }
    this.pulse = null
  }

  private apply(): void {
    if (this.disposed) return
    const root = this.doc?.documentElement
    if (!root) return
    const state = this.store.getSnapshot()
    const visual = NEON_TIER_VISUALS[state.tier] ?? NEON_TIER_VISUALS.medium
    root.setAttribute('data-ngp-neon-enabled', state.enabled ? 'on' : 'off')
    root.setAttribute('data-ngp-neon-tier', state.tier)
    root.setAttribute('data-ngp-neon-state', state.phase)
    const vars = neonCssVariables(state.tier)
    for (const [name, value] of Object.entries(vars)) {
      root.style.setProperty(name, value)
    }
    const opacity = !state.enabled
      ? '0'
      : state.phase === 'idle'
        ? String(NEON_IDLE_OPACITY)
        : '1'
    root.style.setProperty('--dsh-neon-opacity', opacity)
    // 运行态使用 speedSec，空闲态使用 idleSpeedSec（= speedSec * 2.2）
    root.setAttribute('data-ngp-neon-speed', `${visual.speedSec}`)
  }
}
