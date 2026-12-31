import * as React from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  HEART_PARTICLE_COUNT,
  PET_HEIGHT,
  PET_WIDTH,
  SPECIES_LABELS,
  SPRITE_FRAME_INTERVAL_MS,
  STATE_BUBBLE_TEXT,
} from '../../shared/constants'
import type {
  PetVisualState,
  SlotComponentProps,
  SubagentPetEntry,
} from '../../shared/types'
import type { PluginRuntime } from '../runtime/runtime'
import { useBodyPortal } from '../runtime/portal'
import { usePrefersReducedMotion, useStore } from '../controls/hooks'
import { resolvePetVisualState } from './buddy-interactions'
import {
  clamp,
  evaluateReturnPath,
  exceedsDragThreshold,
  layoutDockedSquad,
  resolveDockedPosition,
  resolveReturnPhase,
  returnDurationFor,
  type SquadSlot,
} from './pet-drag-physics'
import {
  getFeedSprite,
  getSprite,
  spriteToRects,
  type PixelSprite,
} from './pixel-sprites'

export interface PetStageOverlayProps extends SlotComponentProps {
  runtime: PluginRuntime
}

interface DragState {
  x: number
  y: number
}

interface ReturnAnim {
  targetId: 'main' | string
  phase: 'fall' | 'rise'
  fromX: number
  fromY: number
  toX: number
  toY: number
  startedAt: number
  duration: number
}

interface PointerTrack {
  pointerId: number
  startX: number
  startY: number
  startPetX: number
  startPetY: number
  dragging: boolean
}

interface MiniPointerTrack extends PointerTrack {
  childId: string
}

const RETURN_TICK_MS = 16

function miniTargetId(entry: SubagentPetEntry): string {
  return `mini:${entry.id}`
}

function SpriteView({ sprite }: { sprite: PixelSprite }): React.ReactElement {
  const rects = useMemo(() => spriteToRects(sprite), [sprite])
  return (
    <svg
      viewBox={`0 0 ${sprite.width} ${sprite.height}`}
      width="100%"
      height="100%"
      aria-hidden="true"
      shapeRendering="crispEdges"
      preserveAspectRatio="xMidYMid meet"
      focusable="false"
    >
      {rects.map((rect, index) => (
        <rect
          key={index}
          x={rect.x}
          y={rect.y}
          width={rect.width}
          height={rect.height}
          fill={rect.color}
        />
      ))}
    </svg>
  )
}

/**
 * 宠物主舞台（挂 `shell.overlay` + document.body Portal）。
 *
 * - 主宠物固定停靠在输入框上沿右端；子宠物与 `+N 小队` 徽章从主宠向左依次排开；
 * - 拖动无距离限制、无虚影、无变形，只播放挣扎帧；松手后按上下方向落下 / 飞回各自槽位；
 * - 左键点击（<5px）= 抚摸爱心；右键 = 投喂小鱼干；无 Buddy 属性卡、无悬浮模式；
 * - 仅主宠显示三种状态气泡（思考中… / 执行命令中… / 收工！）；子宠物与主宠完全同款（36px）。
 */
export function PetStageOverlay(props: PetStageOverlayProps): React.ReactElement {
  const { runtime } = props
  const prefs = useStore(runtime.preferences)
  const bridge = useStore(runtime.bridge.store)
  const interaction = useStore(runtime.interaction)
  const squad = useStore(runtime.squad.store)
  const composerRect = useStore(runtime.composer.store)
  const portal = useBodyPortal(props.useDocumentPortal)
  const reducedMotion = usePrefersReducedMotion()

  const [drag, setDrag] = useState<DragState | null>(null)
  const dragRef = useRef<DragState | null>(null)
  dragRef.current = drag
  const pointerRef = useRef<PointerTrack | null>(null)

  const [miniDrag, setMiniDrag] = useState<(DragState & { id: string }) | null>(null)
  const miniDragRef = useRef<(DragState & { id: string }) | null>(null)
  miniDragRef.current = miniDrag
  const miniPointerRef = useRef<MiniPointerTrack | null>(null)
  const suppressMiniClickRef = useRef<string | null>(null)

  const [returnAnims, setReturnAnims] = useState<ReturnAnim[]>([])
  const returnAnimsRef = useRef<ReturnAnim[]>(returnAnims)
  returnAnimsRef.current = returnAnims
  const [, setReturnClock] = useState(0)

  const [overflowOpen, setOverflowOpen] = useState(false)
  const overflowListRef = useRef<HTMLDivElement | null>(null)
  const overflowBadgeRef = useRef<HTMLButtonElement | null>(null)
  const [viewportTick, setViewportTick] = useState(0)
  const [frameTick, setFrameTick] = useState(0)

  // 视口尺寸变化（composer 追踪已监听 resize，这里额外保证独立重渲染）
  useEffect(() => {
    if (typeof window === 'undefined') return
    const onResize = (): void => setViewportTick(tick => tick + 1)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // 回归动画：16ms 推进，到达时长后落座并触发 landing 微弹
  useEffect(() => {
    if (returnAnims.length === 0 || typeof window === 'undefined') return
    const id = setInterval(() => {
      const now = Date.now()
      const current = returnAnimsRef.current
      if (current.length === 0) return
      const finished = current.filter(anim => now - anim.startedAt >= anim.duration)
      if (finished.length > 0) {
        setReturnAnims(current.filter(anim => now - anim.startedAt < anim.duration))
        if (finished.some(anim => anim.targetId === 'main')) runtime.pulseLanding()
      } else {
        setReturnClock(tick => (tick % 1_000_000) + 1)
      }
    }, RETURN_TICK_MS)
    return () => clearInterval(id)
  }, [returnAnims.length, runtime])

  const viewport = useMemo(
    () => runtime.getViewport(),
    // viewportTick 触发重算
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [runtime, viewportTick, composerRect],
  )
  const vw = viewport.width
  const vh = viewport.height
  const now = Date.now()

  const basePos = resolveDockedPosition({ composerRect, viewport })
  const mainReturn = returnAnims.find(anim => anim.targetId === 'main') ?? null

  let petX = basePos.x
  let petY = basePos.y
  if (drag) {
    petX = drag.x
    petY = drag.y
  } else if (mainReturn) {
    const progress = mainReturn.duration > 0 ? (now - mainReturn.startedAt) / mainReturn.duration : 1
    const pos = evaluateReturnPath(mainReturn, progress)
    petX = pos.x
    petY = pos.y
  }

  const dragging = drag !== null
  const mainReturning = mainReturn !== null
  const pattingActive = interaction.patKind !== null && interaction.patUntil > now
  const refusing = interaction.refuseUntil > now && !dragging
  const visualState: PetVisualState = dragging
    ? 'dragging'
    : resolvePetVisualState({
        patting: pattingActive,
        simulated: interaction.simulatedState,
        error: interaction.errorUntil > now,
        done: interaction.doneUntil > now,
        tool: bridge.toolActive,
        streaming: bridge.streaming,
        thinking: bridge.thinking,
      })

  // 像素帧动画定时器（reduced motion 保持静态首帧）
  const frameInterval = SPRITE_FRAME_INTERVAL_MS[visualState] ?? 400
  useEffect(() => {
    if (reducedMotion) return
    if (!prefs.petEnabled) return
    const id = setInterval(() => {
      setFrameTick(tick => (tick + 1) % 2)
    }, frameInterval)
    return () => clearInterval(id)
  }, [visualState, frameInterval, reducedMotion, prefs.petEnabled])

  const frame: 0 | 1 = reducedMotion ? 0 : ((frameTick % 2) as 0 | 1)

  // 仅主宠的三种状态气泡（思考中… / 执行命令中… / 收工！），拖动与回归期间不显示
  const bubbleText = !dragging && !mainReturning ? (STATE_BUBBLE_TEXT[visualState] ?? '') : ''

  // -------------------------------------------------------------------------
  // 拖拽 / 点击 / 投喂手势
  // -------------------------------------------------------------------------
  const startReturn = (
    targetId: 'main' | string,
    fromX: number,
    fromY: number,
    toX: number,
    toY: number,
    height: number = PET_HEIGHT,
  ): void => {
    const phase = resolveReturnPhase(fromY + height / 2, toY + height / 2)
    const duration = returnDurationFor(phase, reducedMotion)
    const anim: ReturnAnim = {
      targetId,
      phase,
      fromX,
      fromY,
      toX,
      toY,
      startedAt: Date.now(),
      duration,
    }
    setReturnAnims(prev => [...prev.filter(item => item.targetId !== targetId), anim])
  }

  const onPetPointerDown = (event: React.PointerEvent<HTMLButtonElement>): void => {
    if (mainReturning) return
    if (typeof event.button === 'number' && event.button !== 0) return
    if (typeof event.preventDefault === 'function') event.preventDefault()
    try {
      ;(event.currentTarget as HTMLElement & { setPointerCapture?: (id: number) => void }).setPointerCapture?.(event.pointerId ?? 1)
    } catch {
      // jsdom / 老浏览器无 pointer capture
    }
    const clientX = typeof event.clientX === 'number' ? event.clientX : 0
    const clientY = typeof event.clientY === 'number' ? event.clientY : 0
    pointerRef.current = {
      pointerId: event.pointerId ?? 1,
      startX: clientX,
      startY: clientY,
      startPetX: petX,
      startPetY: petY,
      dragging: false,
    }
  }

  const onPetPointerMove = (event: React.PointerEvent<HTMLButtonElement>): void => {
    const track = pointerRef.current
    if (!track) return
    const clientX = typeof event.clientX === 'number' ? event.clientX : 0
    const clientY = typeof event.clientY === 'number' ? event.clientY : 0
    const dx = clientX - track.startX
    const dy = clientY - track.startY
    if (!track.dragging && exceedsDragThreshold(dx, dy)) {
      track.dragging = true
    }
    if (track.dragging) {
      // 无最大距离限制、不夹紧视口、无倾斜变形
      setDrag({ x: track.startPetX + dx, y: track.startPetY + dy })
    }
  }

  const finishPetPointer = (event: React.PointerEvent<HTMLButtonElement>, cancelled: boolean): void => {
    const track = pointerRef.current
    if (!track) return
    pointerRef.current = null
    try {
      ;(event.currentTarget as HTMLElement & { releasePointerCapture?: (id: number) => void }).releasePointerCapture?.(track.pointerId)
    } catch {
      // ignore
    }
    if (!track.dragging) {
      if (!cancelled) runtime.pat()
      return
    }
    const current = dragRef.current
    const clientX = typeof event.clientX === 'number' ? event.clientX : track.startX
    const clientY = typeof event.clientY === 'number' ? event.clientY : track.startY
    const finalX = current ? current.x : track.startPetX + (clientX - track.startX)
    const finalY = current ? current.y : track.startPetY + (clientY - track.startY)
    setDrag(null)
    startReturn('main', finalX, finalY, basePos.x, basePos.y, PET_HEIGHT)
  }

  const onPetPointerUp = (event: React.PointerEvent<HTMLButtonElement>): void => finishPetPointer(event, false)
  const onPetPointerCancel = (event: React.PointerEvent<HTMLButtonElement>): void => finishPetPointer(event, true)

  const onPetKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (!mainReturning) runtime.pat()
    }
  }

  const onPetContextMenu = (event: React.MouseEvent<HTMLButtonElement>): void => {
    event.preventDefault()
    if (dragging || mainReturning) return
    runtime.feed()
  }

  // 子宠物拖拽 / 点击
  const onMiniPointerDown = (entry: SubagentPetEntry, slot: SquadSlot, event: React.PointerEvent<HTMLButtonElement>): void => {
    if (typeof event.button === 'number' && event.button !== 0) return
    const targetId = miniTargetId(entry)
    if (returnAnimsRef.current.some(anim => anim.targetId === targetId)) return
    try {
      ;(event.currentTarget as HTMLElement & { setPointerCapture?: (id: number) => void }).setPointerCapture?.(event.pointerId ?? 1)
    } catch {
      // ignore
    }
    suppressMiniClickRef.current = null
    const clientX = typeof event.clientX === 'number' ? event.clientX : 0
    const clientY = typeof event.clientY === 'number' ? event.clientY : 0
    miniPointerRef.current = {
      pointerId: event.pointerId ?? 1,
      childId: entry.id,
      startX: clientX,
      startY: clientY,
      startPetX: slot.x,
      startPetY: slot.y,
      dragging: false,
    }
  }

  const onMiniPointerMove = (entry: SubagentPetEntry, event: React.PointerEvent<HTMLButtonElement>): void => {
    const track = miniPointerRef.current
    if (!track || track.childId !== entry.id) return
    if (typeof event.pointerId === 'number' && event.pointerId !== track.pointerId) return
    const clientX = typeof event.clientX === 'number' ? event.clientX : 0
    const clientY = typeof event.clientY === 'number' ? event.clientY : 0
    const dx = clientX - track.startX
    const dy = clientY - track.startY
    if (!track.dragging && exceedsDragThreshold(dx, dy)) {
      track.dragging = true
      suppressMiniClickRef.current = entry.id
    }
    if (track.dragging) {
      setMiniDrag({ id: entry.id, x: track.startPetX + dx, y: track.startPetY + dy })
    }
  }

  const finishMiniPointer = (
    entry: SubagentPetEntry,
    slot: SquadSlot,
    event: React.PointerEvent<HTMLButtonElement>,
    cancelled: boolean,
  ): void => {
    const track = miniPointerRef.current
    if (!track || track.childId !== entry.id) return
    miniPointerRef.current = null
    try {
      ;(event.currentTarget as HTMLElement & { releasePointerCapture?: (id: number) => void }).releasePointerCapture?.(track.pointerId)
    } catch {
      // ignore
    }
    if (!track.dragging) {
      if (cancelled) suppressMiniClickRef.current = null
      // 未拖拽时交给 click 事件处理跳转
      return
    }
    const current = miniDragRef.current && miniDragRef.current.id === entry.id ? miniDragRef.current : null
    const clientX = typeof event.clientX === 'number' ? event.clientX : track.startX
    const clientY = typeof event.clientY === 'number' ? event.clientY : track.startY
    const finalX = current ? current.x : track.startPetX + (clientX - track.startX)
    const finalY = current ? current.y : track.startPetY + (clientY - track.startY)
    setMiniDrag(prev => (prev && prev.id === entry.id ? null : prev))
    if (!cancelled) suppressMiniClickRef.current = entry.id
    startReturn(miniTargetId(entry), finalX, finalY, slot.x, slot.y, slot.height)
  }

  // -------------------------------------------------------------------------
  // +N 名单 / 溢出列表外部点击关闭
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (overflowOpen && squad.overflowCount === 0) setOverflowOpen(false)
  }, [overflowOpen, squad.overflowCount])

  useEffect(() => {
    if (!prefs.petEnabled) {
      setOverflowOpen(false)
      pointerRef.current = null
      miniPointerRef.current = null
      setDrag(null)
      setMiniDrag(null)
      setReturnAnims([])
    }
  }, [prefs.petEnabled])

  useEffect(() => {
    if (!overflowOpen) return
    const closeOutside = (event: Event): void => {
      const target = event.target as Node | null
      if (target && overflowBadgeRef.current?.contains(target)) return
      if (target && overflowListRef.current?.contains(target)) return
      setOverflowOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setOverflowOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('mousedown', closeOutside)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('mousedown', closeOutside)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [overflowOpen])

  // -------------------------------------------------------------------------
  // 派生渲染数据
  // -------------------------------------------------------------------------
  const species = prefs.petSpecies
  // 只要有活跃子宠物在场就戴皇冠（与团队协作开关无关；无子宠物不戴）
  const crown = squad.total > 0
  const spriteVisual: PetVisualState = refusing && visualState === 'idle' ? 'error' : visualState
  const mainSprite: PixelSprite =
    pattingActive && interaction.patKind === 'feed'
      ? getFeedSprite(species, frame, { shiny: prefs.shiny, crown })
      : getSprite(species, spriteVisual, frame, { shiny: prefs.shiny, crown })

  const bubbleStyle: React.CSSProperties = {
    left: `${clamp(petX + PET_WIDTH / 2 - 80, 4, Math.max(4, vw - 168))}px`,
    top: `${Math.max(4, petY - 26)}px`,
  }

  const particles = pattingActive
    ? Array.from({ length: interaction.patKind === 'feed' ? 2 : HEART_PARTICLE_COUNT }, (_, index) => ({
        key: `${interaction.patBurstId}-${index}`,
        kind: interaction.patKind === 'feed' ? ('fish' as const) : ('heart' as const),
        left: petX + PET_WIDTH / 2 + (index - (interaction.patKind === 'feed' ? 0.5 : 1)) * 10,
        top: petY + 2 + (index % 2) * 5,
        drift: (index % 2 === 0 ? -1 : 1) * (6 + index * 4),
      }))
    : []

  // 子宠物/徽章槽位基于主宠的固定停靠槽位（主宠被拖走时队伍留在原位）
  const squadLayout = layoutDockedSquad({
    mainX: basePos.x,
    mainY: basePos.y,
    count: squad.visible.length,
    viewportWidth: vw,
    viewportHeight: vh,
  })
  const badgeSlot = squadLayout.badge

  const overflowLeft = clamp(badgeSlot.x - 110, 8, Math.max(8, vw - 232))
  const overflowTop = clamp(
    Math.max(8, badgeSlot.y - 8 - Math.max(1, squad.entries.length) * 36),
    8,
    Math.max(8, vh - 260),
  )

  const wrapWithPortal = (node: React.ReactNode): React.ReactNode =>
    portal ? React.createElement(portal, null, node) : node

  const neonFrame =
    prefs.neonEnabled && composerRect && composerRect.width > 0 ? (
      <div
        className="ngp-neon-frame"
        data-testid="ngp-neon-frame"
        aria-hidden="true"
        style={{
          left: `${composerRect.left - 4}px`,
          top: `${composerRect.top - 4}px`,
          width: `${composerRect.width + 8}px`,
          height: `${composerRect.height + 8}px`,
        }}
      />
    ) : null

  if (!prefs.petEnabled) {
    return (
      <div className="ngp-stage" data-testid="ngp-stage" data-pet-hidden="true">
        {neonFrame}
      </div>
    )
  }

  const openSubagent = (entry: SubagentPetEntry): void => {
    if (entry.mode === 'external') return
    runtime.openSubagentChat(entry)
  }

  const onMiniClick = (entry: SubagentPetEntry): void => {
    if (suppressMiniClickRef.current === entry.id) {
      suppressMiniClickRef.current = null
      return
    }
    openSubagent(entry)
  }

  const overflowList = overflowOpen ? (
    <div
      ref={overflowListRef}
      className="ngp-panel ngp-overflow-list"
      data-testid="ngp-overflow-list"
      role="menu"
      aria-label="子代理小队成员"
      style={{ left: `${overflowLeft}px`, top: `${overflowTop}px` }}
    >
      <div className="ngp-overflow-title">小队成员（{squad.total}）</div>
      {squad.entries.map((entry) => (
        <button
          key={entry.id}
          type="button"
          className="ngp-overflow-item"
          data-testid="ngp-overflow-item"
          data-child-id={entry.id}
          data-phase={entry.phase}
          disabled={entry.mode === 'external'}
          onClick={() => {
            setOverflowOpen(false)
            openSubagent(entry)
          }}
        >
          <span className="ngp-overflow-item-text">
            <span className="ngp-overflow-item-name">
              @{entry.name}
              {entry.taskSubject ? ` · ${entry.taskSubject}` : ''}
            </span>
            <span className="ngp-overflow-item-task">
              {entry.mode === 'external' ? '外部任务' : entry.phase === 'celebrating' ? '交卷庆祝中' : entry.phase === 'attention' ? '需要关注' : '协作中'}
            </span>
          </span>
        </button>
      ))}
    </div>
  ) : null
  const overflowListWrapped = overflowList ? wrapWithPortal(overflowList) : null

  const landing = interaction.landingUntil > now

  return (
    <>
      <div
        className="ngp-stage"
        data-testid="ngp-stage"
        data-ngp-state={visualState}
        data-side={squadLayout.side}
      >
        {neonFrame}

        {particles.map(particle => (
          <span
            key={particle.key}
            className="ngp-particle"
            data-testid="ngp-particle"
            data-kind={particle.kind}
            aria-hidden="true"
            style={{
              left: `${particle.left}px`,
              top: `${particle.top}px`,
              ['--ngp-drift' as string]: `${particle.drift}px`,
            }}
          >
            {particle.kind === 'fish' ? '🐟' : '💗'}
          </span>
        ))}

        {bubbleText ? (
          <div
            className="ngp-bubble"
            data-testid="ngp-bubble"
            data-ngp-state={visualState}
            role="status"
            style={bubbleStyle}
          >
            {bubbleText}
          </div>
        ) : null}

        <button
          type="button"
          className="ngp-pet"
          data-testid="ngp-main-pet"
          data-ngp-state={visualState}
          data-ngp-species={species}
          data-shiny={prefs.shiny ? 'true' : 'false'}
          data-dragging={dragging ? 'true' : 'false'}
          data-mode="docked"
          data-fallback={basePos.usingFallback ? 'true' : 'false'}
          data-landing={landing ? 'true' : 'false'}
          data-team-crown={crown ? 'true' : 'false'}
          data-refuse={refusing ? 'true' : 'false'}
          data-returning={mainReturn ? mainReturn.phase : 'false'}
          aria-label={`像素宠物 ${SPECIES_LABELS[species]}（${visualState}），点击抚摸 · 右键投喂 · 拖动`}
          title={`${SPECIES_LABELS[species]} · 点击抚摸 · 右键投喂 · 拖动`}
          style={{
            left: `${petX}px`,
            top: `${petY}px`,
          }}
          onPointerDown={onPetPointerDown}
          onPointerMove={onPetPointerMove}
          onPointerUp={onPetPointerUp}
          onPointerCancel={onPetPointerCancel}
          onContextMenu={onPetContextMenu}
          onKeyDown={onPetKeyDown}
        >
          <span className="ngp-pet-sprite" data-testid="ngp-pet-sprite">
            <SpriteView sprite={mainSprite} />
          </span>
        </button>

        {squad.visible.map((entry, index) => {
          const slot = squadLayout.positions[index]
          if (!slot) return null
          const targetId = miniTargetId(entry)
          const miniReturn = returnAnims.find(anim => anim.targetId === targetId) ?? null
          const miniDragging = miniDrag?.id === entry.id
          let miniX = slot.x
          let miniY = slot.y
          if (miniDragging && miniDrag) {
            miniX = miniDrag.x
            miniY = miniDrag.y
          } else if (miniReturn) {
            const progress = miniReturn.duration > 0 ? (now - miniReturn.startedAt) / miniReturn.duration : 1
            const pos = evaluateReturnPath(miniReturn, progress)
            miniX = pos.x
            miniY = pos.y
          }
          const miniVisual: PetVisualState = miniDragging
            ? 'dragging'
            : entry.phase === 'celebrating'
              ? 'done'
              : entry.phase === 'attention'
                ? 'error'
                : entry.status === 'running'
                  ? 'streaming'
                  : 'idle'
          // 子宠物与主宠完全同款：同物种、同 Shiny、同 36px、无角色色环/道具/气泡
          const miniSprite = getSprite(species, miniVisual, frame, { shiny: prefs.shiny })
          return (
            <button
              key={entry.id}
              type="button"
              className="ngp-mini"
              data-testid="ngp-mini-pet"
              data-child-id={entry.id}
              data-phase={entry.phase}
              data-mode={entry.mode}
              data-external={entry.mode === 'external' ? 'true' : 'false'}
              data-ngp-state={miniVisual}
              data-dragging={miniDragging ? 'true' : 'false'}
              data-returning={miniReturn ? miniReturn.phase : 'false'}
              style={{
                left: `${miniX}px`,
                top: `${miniY}px`,
                width: `${slot.width}px`,
                height: `${slot.height}px`,
              }}
              aria-label={`子宠物 @${entry.name}${entry.phase === 'celebrating' ? '（交卷庆祝中）' : ''}`}
              title={entry.taskSubject ? `@${entry.name} · ${entry.taskSubject}` : `@${entry.name}`}
              onPointerDown={(event) => onMiniPointerDown(entry, slot, event)}
              onPointerMove={(event) => onMiniPointerMove(entry, event)}
              onPointerUp={(event) => finishMiniPointer(entry, slot, event, false)}
              onPointerCancel={(event) => finishMiniPointer(entry, slot, event, true)}
              onContextMenu={(event) => event.preventDefault()}
              onClick={() => onMiniClick(entry)}
            >
              <span className="ngp-mini-sprite">
                <SpriteView sprite={miniSprite} />
              </span>
            </button>
          )
        })}

        {squad.overflowCount > 0 && badgeSlot.visible ? (
          <button
            ref={overflowBadgeRef}
            type="button"
            className="ngp-squad-badge"
            data-testid="ngp-overflow-badge"
            style={{
              left: `${badgeSlot.x}px`,
              top: `${badgeSlot.y}px`,
            }}
            aria-expanded={overflowOpen}
            aria-label={`展开其余 ${squad.overflowCount} 个子代理`}
            onClick={() => setOverflowOpen(value => !value)}
          >
            {squad.overflowBadgeText}
          </button>
        ) : null}
      </div>
      {overflowListWrapped}
    </>
  )
}
