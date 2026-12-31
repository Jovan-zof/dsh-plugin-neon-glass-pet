import {
  DEFAULT_PET_PLACEMENT,
  DEFAULT_RAIL_RATIO,
  DOCK_BOTTOM_OFFSET_PX,
  DRAG_THRESHOLD_PX,
  DRAG_TILT_FACTOR,
  DRAG_TILT_MAX_DEG,
  MINI_PET_HEIGHT,
  MINI_PET_WIDTH,
  PET_HEIGHT,
  PET_WIDTH,
  RAIL_RATIO_MAX,
  RAIL_RATIO_MIN,
  SNAP_DISTANCE_PX,
  SNAP_HORIZONTAL_MARGIN_PX,
  SQUAD_FLIP_RATIO,
  SQUAD_GAP_PX,
  VIEWPORT_SAFE_MARGIN_PX,
} from '../../shared/constants'
import type { ComposerRect, PetPlacement, ViewportSize } from '../../shared/types'

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min
  if (max < min) return min
  return Math.min(max, Math.max(min, value))
}

export interface ResolvedPetPosition {
  x: number
  y: number
  left: number
  top: number
  width: number
  height: number
  right: number
  bottom: number
  mode: 'docked' | 'floating'
  /** 尚未找到输入框时使用的兜底停靠位置。 */
  usingFallback: boolean
}

export interface ResolvePetPositionInput {
  placement: PetPlacement
  composerRect: ComposerRect | null
  viewport: ViewportSize
  petWidth?: number
  petHeight?: number
}

/**
 * 由持久化定位实时派生宠物渲染坐标：
 * - docked：x = composerRect.left + composerRect.width * railRatio，bottom = composerRect.top + 2px；
 * - floating：按视口比例还原，并夹紧到 12px 安全边距内；
 * - 尚无输入框矩形时退回左下角兜底位置，保证宠物不消失。
 */
export function resolvePetPosition(input: ResolvePetPositionInput): ResolvedPetPosition {
  const width = input.petWidth ?? PET_WIDTH
  const height = input.petHeight ?? PET_HEIGHT
  const vw = Math.max(0, input.viewport.width || 0)
  const vh = Math.max(0, input.viewport.height || 0)
  const margin = VIEWPORT_SAFE_MARGIN_PX
  const maxX = Math.max(margin, vw - width - margin)
  const maxY = Math.max(margin, vh - height - margin)
  const placement = input.placement ?? DEFAULT_PET_PLACEMENT

  if (placement.mode === 'docked') {
    const railRatio = clamp(
      Number.isFinite(placement.railRatio) ? placement.railRatio : DEFAULT_RAIL_RATIO,
      RAIL_RATIO_MIN,
      RAIL_RATIO_MAX,
    )
    const composer = input.composerRect
    if (composer && composer.width > 0) {
      const rawX = composer.left + composer.width * railRatio
      const x = clamp(rawX, margin, maxX)
      const bottom = composer.top + DOCK_BOTTOM_OFFSET_PX
      const y = bottom - height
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
    const x = clamp(24, margin, maxX)
    const bottom = Math.max(height + margin, vh - 96)
    const y = bottom - height
    return {
      x,
      y,
      left: x,
      top: y,
      width,
      height,
      right: x + width,
      bottom,
      mode: 'docked',
      usingFallback: true,
    }
  }

  const ratioX = Number.isFinite(placement.viewportXRatio) ? placement.viewportXRatio : 0.06
  const ratioY = Number.isFinite(placement.viewportYRatio) ? placement.viewportYRatio : 0.7
  const x = clamp(ratioX * vw, margin, maxX)
  const y = clamp(ratioY * vh, margin, maxY)
  return {
    x,
    y,
    left: x,
    top: y,
    width,
    height,
    right: x + width,
    bottom: y + height,
    mode: 'floating',
    usingFallback: false,
  }
}

/** 欧氏位移达到 5px 进入拖拽，否则视为点击抚摸。 */
export function exceedsDragThreshold(dx: number, dy: number, threshold = DRAG_THRESHOLD_PX): boolean {
  return Math.hypot(dx, dy) >= threshold
}

/** 拖拽惯性摆角：clamp(-vx * 0.35, -18, 18)deg。 */
export function computeDragTilt(vx: number): number {
  if (!Number.isFinite(vx) || vx === 0) return 0
  const tilt = clamp(-vx * DRAG_TILT_FACTOR, -DRAG_TILT_MAX_DEG, DRAG_TILT_MAX_DEG)
  return tilt === 0 ? 0 : tilt
}

export interface DropInput {
  petX: number
  petY: number
  petWidth?: number
  petHeight?: number
  composerRect: ComposerRect | null
  viewport: ViewportSize
  snapDistance?: number
  horizontalMargin?: number
}

export interface DropResult {
  placement: PetPlacement
  docked: boolean
}

/**
 * 松手落点判定：
 * 宠物底边距输入框上沿 <= 28px 且水平中心位于输入框左右各 16px 内 → 磁吸 docked；
 * 否则 floating（保存视口比例，渲染时再夹紧安全边距）。
 */
export function resolveDropPlacement(input: DropInput): DropResult {
  const width = input.petWidth ?? PET_WIDTH
  const height = input.petHeight ?? PET_HEIGHT
  const vw = Math.max(1, input.viewport.width || 1)
  const vh = Math.max(1, input.viewport.height || 1)
  const snapDistance = input.snapDistance ?? SNAP_DISTANCE_PX
  const margin = input.horizontalMargin ?? SNAP_HORIZONTAL_MARGIN_PX
  const composer = input.composerRect
  const centerX = input.petX + width / 2
  const petBottom = input.petY + height

  if (composer && composer.width > 0) {
    const verticalOk = Math.abs(petBottom - composer.top) <= snapDistance
    const horizontalOk = centerX >= composer.left - margin && centerX <= composer.right + margin
    if (verticalOk && horizontalOk) {
      const railRatio = clamp(
        (centerX - composer.left) / composer.width,
        RAIL_RATIO_MIN,
        RAIL_RATIO_MAX,
      )
      return { placement: { mode: 'docked', railRatio }, docked: true }
    }
  }

  return {
    placement: {
      mode: 'floating',
      viewportXRatio: clamp(input.petX / vw, 0, 1),
      viewportYRatio: clamp(input.petY / vh, 0, 1),
    },
    docked: false,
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

export interface SquadLayout {
  side: 'left' | 'right'
  positions: Array<{ x: number; y: number; width: number; height: number }>
  badge: { x: number; y: number; width: number; height: number; visible: boolean }
}

/**
 * 子宠物编队布局：主宠物位于视口右侧（x > 60% 宽）时向左展开，否则向右展开。
 * 所有坐标夹紧在视口安全区内。
 */
export function layoutSquad(input: SquadLayoutInput): SquadLayout {
  const mainWidth = input.mainWidth ?? PET_WIDTH
  const mainHeight = input.mainHeight ?? PET_HEIGHT
  const miniWidth = input.miniWidth ?? MINI_PET_WIDTH
  const miniHeight = input.miniHeight ?? MINI_PET_HEIGHT
  const gap = input.gap ?? SQUAD_GAP_PX
  const badgeWidth = input.badgeWidth ?? 72
  const badgeHeight = input.badgeHeight ?? 26
  const count = Math.max(0, Math.floor(input.count))
  const vw = Math.max(0, input.viewportWidth || 0)
  const vh = typeof input.viewportHeight === 'number' && input.viewportHeight > 0 ? input.viewportHeight : null
  const side: 'left' | 'right' = input.mainX > vw * SQUAD_FLIP_RATIO ? 'left' : 'right'
  const margin = VIEWPORT_SAFE_MARGIN_PX
  const clampY = (rawY: number, height: number): number => {
    const maxY = vh === null ? Math.max(margin, rawY) : Math.max(margin, vh - height - margin)
    return clamp(rawY, margin, maxY)
  }
  const y = clampY(input.mainY + mainHeight - miniHeight, miniHeight)
  const positions: Array<{ x: number; y: number; width: number; height: number }> = []
  for (let i = 0; i < count; i++) {
    const rawX = side === 'right'
      ? input.mainX + mainWidth + gap + i * (miniWidth + gap)
      : input.mainX - gap - miniWidth - i * (miniWidth + gap)
    positions.push({
      x: clamp(rawX, margin, Math.max(margin, vw - miniWidth - margin)),
      y,
      width: miniWidth,
      height: miniHeight,
    })
  }
  const rawBadgeX = side === 'right'
    ? input.mainX + mainWidth + gap + count * (miniWidth + gap)
    : input.mainX - gap - count * (miniWidth + gap) - badgeWidth
  const badge = {
    x: clamp(rawBadgeX, margin, Math.max(margin, vw - badgeWidth - margin)),
    y: clampY(input.mainY + mainHeight - badgeHeight, badgeHeight),
    width: badgeWidth,
    height: badgeHeight,
    visible: count > 0,
  }
  return { side, positions, badge }
}
