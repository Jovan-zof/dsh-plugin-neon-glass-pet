import {
  DOCK_BOTTOM_OFFSET_PX,
  DOCK_RIGHT_INSET_PX,
  DOCK_SAFE_MARGIN_PX,
  DRAG_THRESHOLD_PX,
  MINI_PET_HEIGHT,
  MINI_PET_WIDTH,
  PET_HEIGHT,
  PET_WIDTH,
  RETURN_FALL_DURATION_MS,
  RETURN_REDUCED_DURATION_MS,
  RETURN_RISE_DURATION_MS,
  SQUAD_BADGE_HEIGHT_PX,
  SQUAD_BADGE_WIDTH_PX,
  SQUAD_GAP_PX,
} from '../../shared/constants'
import type { ComposerRect, ViewportSize } from '../../shared/types'

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min
  if (max < min) return min
  return Math.min(max, Math.max(min, value))
}

export interface DockedPosition {
  x: number
  y: number
  left: number
  top: number
  width: number
  height: number
  right: number
  bottom: number
  mode: 'docked'
  /** 尚未找到输入框时使用的兜底停靠位置。 */
  usingFallback: boolean
}

export interface ResolveDockedPositionInput {
  composerRect: ComposerRect | null
  viewport: ViewportSize
  petWidth?: number
  petHeight?: number
}

/**
 * 固定停靠点：主宠停在输入框上沿右端（右对齐，距右边缘 12px；bottom = composerRect.top + 2px）。
 * 不再有自由悬浮/位置记忆；必要时收进视口安全边距，保证始终可见。
 */
export function resolveDockedPosition(input: ResolveDockedPositionInput): DockedPosition {
  const width = input.petWidth ?? PET_WIDTH
  const height = input.petHeight ?? PET_HEIGHT
  const vw = Math.max(0, input.viewport.width || 0)
  const vh = Math.max(0, input.viewport.height || 0)
  const margin = DOCK_SAFE_MARGIN_PX
  const maxX = Math.max(margin, vw - width - margin)
  const maxY = Math.max(margin, vh - height - margin)
  const composer = input.composerRect

  if (composer && composer.width > 0) {
    const x = clamp(composer.right - DOCK_RIGHT_INSET_PX - width, margin, maxX)
    const bottomEdge = composer.top + DOCK_BOTTOM_OFFSET_PX
    const y = clamp(bottomEdge - height, margin, maxY)
    return {
      x,
      y,
      left: x,
      top: y,
      width,
      height,
      right: x + width,
      bottom: y + height,
      mode: 'docked',
      usingFallback: false,
    }
  }

  const x = clamp(vw - width - 24, margin, maxX)
  const bottomEdge = clamp(vh - 96, height + margin, Math.max(height + margin, vh - margin))
  const y = bottomEdge - height
  return {
    x,
    y,
    left: x,
    top: y,
    width,
    height,
    right: x + width,
    bottom: y + height,
    mode: 'docked',
    usingFallback: true,
  }
}

/** 欧氏位移达到 5px 进入拖拽，否则视为点击。 */
export function exceedsDragThreshold(dx: number, dy: number, threshold = DRAG_THRESHOLD_PX): boolean {
  return Math.hypot(dx, dy) >= threshold
}

export type ReturnPhase = 'fall' | 'rise'

/**
 * 松手回归方向（比较宠物中心与自身停靠槽位中心）：
 * - 宠物在停靠位上方 → 'fall'（重力加速降落）；
 * - 宠物在停靠位下方或同高（Q5-A）→ 'rise'（扇鳍/扑腾飞上去）。
 * 不区分左右。
 */
export function resolveReturnPhase(releaseCenterY: number, slotCenterY: number): ReturnPhase {
  if (!Number.isFinite(releaseCenterY) || !Number.isFinite(slotCenterY)) return 'rise'
  return releaseCenterY < slotCenterY ? 'fall' : 'rise'
}

export function returnDurationFor(phase: ReturnPhase, reducedMotion: boolean): number {
  if (reducedMotion) return RETURN_REDUCED_DURATION_MS
  return phase === 'fall' ? RETURN_FALL_DURATION_MS : RETURN_RISE_DURATION_MS
}

function smoothstep(p: number): number {
  const x = clamp(p, 0, 1)
  return x * x * (3 - 2 * x)
}

function easeOutQuad(p: number): number {
  const x = clamp(p, 0, 1)
  return 1 - (1 - x) * (1 - x)
}

export interface ReturnPath {
  phase: ReturnPhase
  fromX: number
  fromY: number
  toX: number
  toY: number
  startedAt: number
  duration: number
}

/**
 * 求回归动画进度 p∈[0,1] 时的渲染坐标：
 * - fall：横向平滑归位，纵向以重力加速 ease-in（quadratic）下落到槽位；
 * - rise：沿上升曲线（先快后缓 + 拱形弧线）飞到槽位。
 */
export function evaluateReturnPath(
  path: Pick<ReturnPath, 'phase' | 'fromX' | 'fromY' | 'toX' | 'toY'>,
  progress: number,
): { x: number; y: number } {
  const p = clamp(progress, 0, 1)
  if (path.phase === 'fall') {
    const gravity = p * p
    return {
      x: path.fromX + (path.toX - path.fromX) * smoothstep(p),
      y: path.fromY + (path.toY - path.fromY) * gravity,
    }
  }
  const dx = Math.abs(path.toX - path.fromX)
  const dy = Math.abs(path.toY - path.fromY)
  const arc = Math.min(96, 18 + dy * 0.18 + dx * 0.06)
  const baseY = path.fromY + (path.toY - path.fromY) * easeOutQuad(p)
  const lift = Math.sin(Math.PI * p) * arc
  return {
    x: path.fromX + (path.toX - path.fromX) * smoothstep(p),
    y: baseY - lift,
  }
}

export interface SquadLayoutInput {
  mainX: number
  mainY: number
  mainWidth?: number
  mainHeight?: number
  count: number
  viewportWidth: number
  viewportHeight?: number
  miniWidth?: number
  miniHeight?: number
  gap?: number
  badgeWidth?: number
  badgeHeight?: number
}

export interface SquadSlot {
  x: number
  y: number
  width: number
  height: number
}

export interface DockedSquadLayout {
  /** 子宠物始终从主宠左侧依次排开（不再按位置左右翻转）。 */
  side: 'left'
  positions: SquadSlot[]
  badge: { x: number; y: number; width: number; height: number; visible: boolean }
}

/** 子宠物与 `+N 小队` 徽章的固定槽位：从主宠向左依次排开，各子宠槽位稳定。 */
export function layoutDockedSquad(input: SquadLayoutInput): DockedSquadLayout {
  const mainHeight = input.mainHeight ?? PET_HEIGHT
  const miniWidth = input.miniWidth ?? MINI_PET_WIDTH
  const miniHeight = input.miniHeight ?? MINI_PET_HEIGHT
  const gap = input.gap ?? SQUAD_GAP_PX
  const badgeWidth = input.badgeWidth ?? SQUAD_BADGE_WIDTH_PX
  const badgeHeight = input.badgeHeight ?? SQUAD_BADGE_HEIGHT_PX
  const count = Math.max(0, Math.floor(input.count))
  const vw = Math.max(0, input.viewportWidth || 0)
  const vh = typeof input.viewportHeight === 'number' && input.viewportHeight > 0 ? input.viewportHeight : null
  const margin = DOCK_SAFE_MARGIN_PX
  const clampY = (rawY: number, height: number): number => {
    const maxY = vh === null ? Math.max(margin, rawY) : Math.max(margin, vh - height - margin)
    return clamp(rawY, margin, maxY)
  }
  const y = clampY(input.mainY + mainHeight - miniHeight, miniHeight)
  const positions: SquadSlot[] = []
  for (let i = 0; i < count; i++) {
    const rawX = input.mainX - gap - miniWidth - i * (miniWidth + gap)
    positions.push({
      x: clamp(rawX, margin, Math.max(margin, vw - miniWidth - margin)),
      y,
      width: miniWidth,
      height: miniHeight,
    })
  }
  const rawBadgeX = input.mainX - gap - count * (miniWidth + gap) - badgeWidth
  const badge = {
    x: clamp(rawBadgeX, margin, Math.max(margin, vw - badgeWidth - margin)),
    y: clampY(input.mainY + mainHeight - badgeHeight, badgeHeight),
    width: badgeWidth,
    height: badgeHeight,
    visible: count > 0,
  }
  return { side: 'left', positions, badge }
}
