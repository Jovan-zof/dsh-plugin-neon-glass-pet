import { EFFORT_DISPLAY_NAMES } from '../../shared/constants'
import type { ModelCatalogModel, ModelReasoningEffortLevel } from '../../shared/types'

/** off / none / disabled / 0 / 关闭 等“关闭推理”档位识别（与 DSH/Prism 约定一致）。 */
const OFF_LEVEL_RE = /^(off|none|disabled|0|no|关闭|關閉|关|關|不推理|无|無|无推理|關閉推理)$/i

export function isOffLevel(id: string | null | undefined, name?: string | null): boolean {
  const a = String(id ?? '').trim()
  if (a && OFF_LEVEL_RE.test(a)) return true
  const b = String(name ?? '').trim()
  return !!b && OFF_LEVEL_RE.test(b)
}

/** 过滤掉 off 类档位（只保留真正的推理档位）。 */
export function filterDisplayEfforts(
  efforts: readonly ModelReasoningEffortLevel[],
): ModelReasoningEffortLevel[] {
  return efforts.filter(level => !isOffLevel(level.id, level.name))
}

/**
 * 滑块初始/生效定位：
 * - 当前生效档位在展示档位中 → 用它；
 * - 当前为 off 或缺失 → 取模型 defaultEffort（若在展示档位中）；
 * - 仍找不到 → 第一档。
 */
export function resolveInitialIndex(
  displayEfforts: readonly ModelReasoningEffortLevel[],
  effortId: string | null | undefined,
  defaultEffort: string | null | undefined,
): number {
  if (displayEfforts.length === 0) return 0
  const current = effortId ? displayEfforts.findIndex(item => item.id === effortId) : -1
  if (current >= 0) return current
  const fallback = defaultEffort ? displayEfforts.findIndex(item => item.id === defaultEffort) : -1
  if (fallback >= 0) return fallback
  return 0
}

/** 模型默认推理档位（过滤 off 后）：defaultEffort 可用则取之，否则取首个非 off 档；无档位返回 null。 */
export function defaultEffortForModel(model: ModelCatalogModel): string | null {
  const efforts = Array.isArray(model.reasoning?.efforts) ? model.reasoning.efforts : []
  const display = filterDisplayEfforts(efforts)
  if (display.length === 0) return null
  const preferred = display.find(item => item.id === model.reasoning?.defaultEffort)
  const chosen = preferred ?? display[0]!
  return chosen.id
}

/** 统一清晰的档位展示名（Low / High / Max 优先，其余回退模型返回的 name）。 */
export function effortDisplayName(id: string | null | undefined, fallbackName?: string | null): string {
  const key = String(id ?? '').trim().toLowerCase()
  if (key && EFFORT_DISPLAY_NAMES[key]) return EFFORT_DISPLAY_NAMES[key]!
  const fallback = String(fallbackName ?? '').trim()
  return fallback || String(id ?? '')
}

/** 档位索引 → 0..1 进度（单档恒为 0）。 */
export function effortProgress(index: number, count: number): number {
  if (!Number.isFinite(index) || !Number.isFinite(count) || count <= 1) return 0
  return Math.min(1, Math.max(0, index / (count - 1)))
}

/**
 * 带迟滞阈值的吸附：从 currentIndex 出发，指针越过相邻档位 1/3 行程才切换档位（可连续跨多档）。
 */
export function detentIndex(currentIndex: number, pct: number, count: number): number {
  const n = Math.floor(count)
  if (n <= 1) return 0
  const p = Math.min(1, Math.max(0, Number.isFinite(pct) ? pct : 0))
  const start = Math.floor(Number.isFinite(currentIndex) ? currentIndex : 0)
  let idx = Math.min(n - 1, Math.max(0, start))
  const step = 1 / (n - 1)
  if (p >= idx * step) {
    while (idx < n - 1 && p >= (idx + 1 / 3) * step - 1e-9) idx += 1
  } else {
    while (idx > 0 && p <= (idx - 1 / 3) * step + 1e-9) idx -= 1
  }
  return idx
}

export interface TrackGeometry {
  left: number
  width: number
}

/** 把指针 clientX 映射到滑轨有效行程比例（扣掉两端拖钮半径）。 */
export function pointerPctFromClientX(clientX: number, rect: TrackGeometry, knobRadius = 14): number {
  if (!Number.isFinite(clientX) || !rect || !Number.isFinite(rect.width) || rect.width <= 0) return 0
  const usable = rect.width - knobRadius * 2
  if (usable <= 0) {
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
  }
  return Math.min(1, Math.max(0, (clientX - rect.left - knobRadius) / usable))
}

export interface EffortStar {
  topPct: number
  leftPct: number
  sizePx: number
  durationSec: number
  delaySec: number
  opacity: number
  driftPx: number
}

/** 确定性伪随机（纯函数）：让星野粒子布局稳定且可测试。 */
function hashUnit(seed: number): number {
  let x = Math.imul(seed ^ 0x9e3779b9, 0x85ebca6b) >>> 0
  x = Math.imul(x ^ (x >>> 13), 0xc2b2ae35) >>> 0
  x ^= x >>> 16
  return (x >>> 0) / 0xffffffff
}

export const EFFORT_STAR_COUNT = 22

/** 生成星野粒子元数据（22 颗 3px 发光小点）。 */
export function buildEffortStars(count = EFFORT_STAR_COUNT): EffortStar[] {
  const stars: EffortStar[] = []
  for (let i = 0; i < count; i += 1) {
    stars.push({
      topPct: 18 + hashUnit(i * 7 + 1) * 64,
      leftPct: 8 + hashUnit(i * 11 + 3) * 84,
      sizePx: i % 5 === 0 ? 3 : 2.4,
      durationSec: 1.4 + hashUnit(i * 13 + 5) * 1.8,
      delaySec: hashUnit(i * 17 + 7) * 2.4,
      opacity: 0.55 + hashUnit(i * 19 + 9) * 0.45,
      driftPx: 60 + hashUnit(i * 23 + 11) * 60,
    })
  }
  return stars
}

/** 可见星点数量：随档位能量递增（8 → 22）。 */
export function activeStarCount(energy: number): number {
  const e = Math.min(1, Math.max(0, Number.isFinite(energy) ? energy : 0))
  return Math.round(8 + e * (EFFORT_STAR_COUNT - 8))
}
