import * as React from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import {
  BUDDY_STAT_DEFINITIONS,
  DEFAULT_NICKNAMES,
  HEART_PARTICLE_COUNT,
  PET_HEIGHT,
  PET_WIDTH,
  PET_SPECIES_OPTIONS,
  SPECIES_LABELS,
  SPRITE_FRAME_INTERVAL_MS,
} from '../../shared/constants'
import type {
  PetSpecies,
  PetVisualState,
  SlotComponentProps,
  SubagentPetEntry,
} from '../../shared/types'
import type { PluginRuntime } from '../runtime/runtime'
import { useBodyPortal } from '../runtime/portal'
import { usePrefersReducedMotion, useStore } from '../controls/hooks'
import {
  buildStateBubble,
  computeBuddyStats,
  getAffinityInfo,
  getDisplayNickname,
  resolvePetVisualState,
} from './buddy-interactions'
import {
  clamp,
  computeDragTilt,
  exceedsDragThreshold,
  layoutSquad,
  resolveDropPlacement,
  resolvePetPosition,
} from './pet-drag-physics'
import {
  getFeedSprite,
  getSprite,
  spriteToRects,
  type PixelSprite,
} from './pixel-sprites'
import { ROLE_PROP_GLYPH } from './subagent-squad'

export interface PetStageOverlayProps extends SlotComponentProps {
  runtime: PluginRuntime
}

interface DragState {
  x: number
  y: number
  tilt: number
}

interface PointerTrack {
  pointerId: number
  startX: number
  startY: number
  startPetX: number
  startPetY: number
  dragging: boolean
  lastX: number
  lastTime: number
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
 * 负责主宠物渲染/拖拽磁吸/抚摸投喂/Buddy Card、子宠物编队与 +N 名单、霓虹灯条与气泡。
 */
export function PetStageOverlay(props: PetStageOverlayProps): React.ReactElement {
  const { runtime } = props
  const prefs = useStore(runtime.preferences)
  const bridge = useStore(runtime.bridge.store)
  const neon = useStore(runtime.neon.store)
  const interaction = useStore(runtime.interaction)
  const squad = useStore(runtime.squad.store)
  const composerRect = useStore(runtime.composer.store)
  const portal = useBodyPortal(props.useDocumentPortal)
  const reducedMotion = usePrefersReducedMotion()

  const [drag, setDrag] = useState<DragState | null>(null)
  const dragRef = useRef<DragState | null>(null)
  dragRef.current = drag
  const pointerRef = useRef<PointerTrack | null>(null)

  const [buddyOpen, setBuddyOpen] = useState(false)
  const pinnedRef = useRef(false)
  const buddyCardRef = useRef<HTMLDivElement | null>(null)
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [statsExpanded, setStatsExpanded] = useState(true)
  const [nicknameDraft, setNicknameDraft] = useState(prefs.nickname)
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

  // 卡片打开时同步昵称草稿
  useEffect(() => {
    if (buddyOpen) setNicknameDraft(prefs.nickname)
  }, [buddyOpen, prefs.nickname])

  // 卸载时清理悬停关闭计时器
  useEffect(
    () => () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current)
        closeTimerRef.current = null
      }
    },
    [],
  )

  const viewport = useMemo(
    () => runtime.getViewport(),
    // viewportTick 触发重算
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [runtime, viewportTick, composerRect],
  )
  const vw = viewport.width
  const vh = viewport.height
  const now = Date.now()

  const dragging = drag !== null
  const pattingActive = interaction.patKind !== null && interaction.patUntil > now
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

  const basePos = resolvePetPosition({ placement: prefs.petPlacement, composerRect, viewport })
  const petX = drag ? drag.x : basePos.x
  const petY = drag ? drag.y : basePos.y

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
  const stats = useMemo(() => computeBuddyStats(prefs.petSpecies, prefs.nickname), [prefs.petSpecies, prefs.nickname])
  const displayNickname = getDisplayNickname(prefs.petSpecies, prefs.nickname)
  const affinity = getAffinityInfo(prefs.affinity)
  const tierLabel = neon.tier === 'minimal' ? '极简' : (bridge.effort.label ?? neon.tier)
  const toolFamily = runtime.getToolFamily()

  // -------------------------------------------------------------------------
  // 气泡
  // -------------------------------------------------------------------------
  const activeBubble = interaction.bubble && interaction.bubble.until > now ? interaction.bubble : null
  let bubbleText = ''
  let bubbleState: PetVisualState = visualState
  if (!prefs.muteBubbles && prefs.petEnabled) {
    if (visualState === 'streaming') {
      bubbleText = ''
    } else if (dragging) {
      bubbleText = '要搬去哪儿～'
      bubbleState = 'dragging'
    } else if (activeBubble) {
      bubbleText = activeBubble.text
      bubbleState = activeBubble.state
    } else if (visualState === 'thinking' || visualState === 'tool') {
      bubbleText = buildStateBubble(visualState, interaction.patKind, {
        stats,
        tierLabel,
        toolFamily,
        random: () => 0.36,
      })
      bubbleState = visualState
    }
  }

  // -------------------------------------------------------------------------
  // 拖拽 / 点击手势
  // -------------------------------------------------------------------------
  const clearCloseTimer = (): void => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }
  const openBuddy = (pin = false): void => {
    if (pin) pinnedRef.current = true
    clearCloseTimer()
    setBuddyOpen(true)
  }
  const scheduleBuddyClose = (): void => {
    if (pinnedRef.current) return
    clearCloseTimer()
    closeTimerRef.current = setTimeout(() => {
      closeTimerRef.current = null
      if (!pinnedRef.current) setBuddyOpen(false)
    }, 220)
  }
  const closeBuddyNow = (): void => {
    pinnedRef.current = false
    clearCloseTimer()
    setBuddyOpen(false)
  }

  const onPetPointerDown = (event: React.PointerEvent<HTMLButtonElement>): void => {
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
      lastX: clientX,
      lastTime: Date.now(),
    }
  }

  const onPetPointerMove = (event: React.PointerEvent<HTMLButtonElement>): void => {
    const track = pointerRef.current
    if (!track) return
    const clientX = typeof event.clientX === 'number' ? event.clientX : 0
    const clientY = typeof event.clientY === 'number' ? event.clientY : 0
    const dx = clientX - track.startX
    const dy = clientY - track.startY
    const nowMs = Date.now()
    const dt = Math.max(1, nowMs - track.lastTime)
    const vxPerFrame = ((clientX - track.lastX) / dt) * 16
    track.lastX = clientX
    track.lastTime = nowMs
    if (!track.dragging && exceedsDragThreshold(dx, dy)) {
      track.dragging = true
      closeBuddyNow()
      runtime.clearBubble()
    }
    if (track.dragging) {
      const next: DragState = {
        x: track.startPetX + dx,
        y: track.startPetY + dy,
        tilt: computeDragTilt(vxPerFrame),
      }
      setDrag(next)
    }
  }

  const finishPointer = (event: React.PointerEvent<HTMLButtonElement>, cancelled: boolean): void => {
    const track = pointerRef.current
    pointerRef.current = null
    if (!track) return
    try {
      ;(event.currentTarget as HTMLElement & { releasePointerCapture?: (id: number) => void }).releasePointerCapture?.(track.pointerId)
    } catch {
      // ignore
    }
    if (!track.dragging) {
      if (!cancelled) runtime.pat()
      return
    }
    if (cancelled) {
      setDrag(null)
      return
    }
    const current = dragRef.current
    const finalX = current ? current.x : track.startPetX + ((typeof event.clientX === 'number' ? event.clientX : track.startX) - track.startX)
    const finalY = current ? current.y : track.startPetY + ((typeof event.clientY === 'number' ? event.clientY : track.startY) - track.startY)
    const drop = resolveDropPlacement({
      petX: finalX,
      petY: finalY,
      composerRect,
      viewport,
    })
    runtime.preferences.update({ petPlacement: drop.placement })
    setDrag(null)
    if (drop.docked) {
      runtime.pulseLanding()
    } else {
      runtime.showBubble('自由悬浮中～双击或点「归位」贴回对话框', 'idle', 2600)
    }
  }

  const onPetPointerUp = (event: React.PointerEvent<HTMLButtonElement>): void => finishPointer(event, false)
  const onPetPointerCancel = (event: React.PointerEvent<HTMLButtonElement>): void => finishPointer(event, true)

  const onPetKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>): void => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      runtime.pat()
    }
  }

  const onPetDoubleClick = (event: React.MouseEvent<HTMLButtonElement>): void => {
    if (event.altKey) {
      event.preventDefault()
      runtime.resetPlacement()
    }
  }

  const onPetContextMenu = (event: React.MouseEvent<HTMLButtonElement>): void => {
    event.preventDefault()
    if (dragging) return
    openBuddy(true)
  }

  // -------------------------------------------------------------------------
  // +N 名单 / 溢出列表外部点击关闭
  // -------------------------------------------------------------------------
  useEffect(() => {
    if (overflowOpen && squad.overflowCount === 0) setOverflowOpen(false)
  }, [overflowOpen, squad.overflowCount])

  useEffect(() => {
    if (!prefs.petEnabled) {
      setBuddyOpen(false)
      pinnedRef.current = false
      setOverflowOpen(false)
      pointerRef.current = null
      setDrag(null)
    }
  }, [prefs.petEnabled])

  // Buddy Card：Esc / 卡片外 pointerdown 关闭（右键固定的卡片同样适用）
  useEffect(() => {
    if (!buddyOpen) return
    const closeOutside = (event: Event): void => {
      const target = event.target as Node | null
      if (target && buddyCardRef.current?.contains(target)) return
      closeBuddyNow()
    }
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') closeBuddyNow()
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('mousedown', closeOutside)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('mousedown', closeOutside)
      document.removeEventListener('keydown', onKeyDown)
    }
    // closeBuddyNow 仅操作 refs 与 setState，引用最新闭包即可
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [buddyOpen])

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
  const teamCrown = squad.teamEnabled
  const mainSprite: PixelSprite =
    pattingActive && interaction.patKind === 'feed'
      ? getFeedSprite(prefs.petSpecies, frame, { shiny: prefs.shiny, crown: teamCrown, headset: teamCrown })
      : getSprite(prefs.petSpecies, visualState, frame, {
          shiny: prefs.shiny,
          crown: teamCrown,
          headset: teamCrown,
        })

  const bubbleStyle: React.CSSProperties = {
    left: `${clamp(petX + PET_WIDTH / 2 - 110, 8, Math.max(8, vw - 228))}px`,
    top: `${Math.max(8, petY - 44)}px`,
  }

  const particles = pattingActive
    ? Array.from({ length: interaction.patKind === 'feed' ? 2 : HEART_PARTICLE_COUNT }, (_, index) => ({
        key: `${interaction.patBurstId}-${index}`,
        kind: interaction.patKind === 'feed' ? ('fish' as const) : ('heart' as const),
        left: petX + PET_WIDTH / 2 + (index - (interaction.patKind === 'feed' ? 0.5 : 1)) * 16,
        top: petY + 4 + (index % 2) * 8,
        drift: (index % 2 === 0 ? -1 : 1) * (8 + index * 5),
      }))
    : []

  const squadLayout = layoutSquad({
    mainX: petX,
    mainY: petY,
    count: squad.visible.length,
    viewportWidth: vw,
    viewportHeight: vh,
  })

  const cardLeft = clamp(petX + PET_WIDTH + 10, 8, Math.max(8, vw - 280))
  const spaceBelow = vh - (petY + PET_HEIGHT)
  const cardAbove = spaceBelow < 360
  const cardTop = cardAbove
    ? Math.max(8, petY - 348)
    : Math.min(Math.max(8, vh - 368), petY + PET_HEIGHT + 8)

  const overflowLeft = clamp(squadLayout.badge.x - 110, 8, Math.max(8, vw - 232))
  const overflowTop = clamp(Math.max(8, squadLayout.badge.y - 40 - Math.max(1, squad.entries.length) * 40), 8, Math.max(8, vh - 280))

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

  const snapZone =
    dragging && composerRect && composerRect.width > 0 ? (
      <div
        className="ngp-snap-zone"
        data-testid="ngp-snap-zone"
        style={{
          left: `${composerRect.left - 6}px`,
          top: `${composerRect.top - 16}px`,
          width: `${composerRect.width + 12}px`,
          height: '44px',
        }}
      >
        松手吸附到输入框上沿
      </div>
    ) : null

  if (!prefs.petEnabled) {
    return (
      <div className="ngp-stage" data-testid="ngp-stage" data-pet-hidden="true">
        {neonFrame}
      </div>
    )
  }

  const onMiniClick = (entry: SubagentPetEntry): void => {
    if (entry.mode === 'external') return
    runtime.openSubagentChat(entry)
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
          style={{ ['--ngp-role-color' as string]: entry.roleColor }}
          disabled={entry.mode === 'external'}
          onClick={() => {
            setOverflowOpen(false)
            onMiniClick(entry)
          }}
        >
          <span className="ngp-role-dot" aria-hidden="true" />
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

  const buddyCard =
    buddyOpen && !dragging ? (
      <div
        ref={buddyCardRef}
        className="ngp-panel ngp-buddy-card"
        data-testid="ngp-buddy-card"
        data-placement={cardAbove ? 'above' : 'below'}
        role="dialog"
        aria-label="Buddy 属性卡"
        style={{ left: `${cardLeft}px`, top: `${cardTop}px` }}
        onPointerEnter={clearCloseTimer}
        onPointerLeave={scheduleBuddyClose}
        onMouseEnter={clearCloseTimer}
        onMouseLeave={scheduleBuddyClose}
        onContextMenu={(event) => event.preventDefault()}
      >
        <button
          type="button"
          className="ngp-buddy-close"
          data-testid="ngp-buddy-close"
          aria-label="关闭 Buddy 属性卡"
          title="关闭 (Esc)"
          onClick={closeBuddyNow}
        >
          ×
        </button>
        <div className="ngp-buddy-head">
          <div className="ngp-buddy-avatar">
            <SpriteView
              sprite={getSprite(prefs.petSpecies, 'idle', 0, { shiny: prefs.shiny, crown: teamCrown })}
            />
          </div>
          <div className="ngp-buddy-ident">
            <div className="ngp-buddy-name-row">
              <input
                className="ngp-nickname-input"
                data-testid="ngp-nickname-input"
                aria-label="宠物昵称"
                value={nicknameDraft}
                placeholder={DEFAULT_NICKNAMES[prefs.petSpecies]}
                maxLength={16}
                onChange={(event) => {
                  const raw = event.target.value
                  setNicknameDraft(raw)
                  runtime.preferences.update({ nickname: raw.slice(0, 16) })
                }}
              />
              <button
                type="button"
                className="ngp-chip"
                data-testid="ngp-card-shiny"
                aria-pressed={prefs.shiny}
                title="切换 Shiny 异色"
                onClick={() => runtime.preferences.update({ shiny: !prefs.shiny })}
              >
                ✨ Shiny
              </button>
            </div>
            <div className="ngp-buddy-meta">
              <span>{SPECIES_LABELS[prefs.petSpecies]}</span>
              <span>·</span>
              <span data-testid="ngp-card-affinity">好感 {prefs.affinity} · {affinity.title}</span>
              <span>·</span>
              <span data-testid="ngp-card-treats">小鱼干 {prefs.treats}</span>
            </div>
          </div>
        </div>

        <div className="ngp-buddy-affinity">
          <span>Lv.{affinity.level} {affinity.title}</span>
          <strong>{affinity.next === null ? 'MAX' : `下一级 ${affinity.next}`}</strong>
        </div>

        <button
          type="button"
          className="ngp-buddy-toggle-stats"
          data-testid="ngp-stats-toggle"
          aria-expanded={statsExpanded}
          onClick={() => setStatsExpanded(value => !value)}
        >
          <span>属性卡 (Buddy Card)</span>
          <span aria-hidden="true">{statsExpanded ? '▾' : '▸'}</span>
        </button>
        {statsExpanded ? (
          <div className="ngp-stats" data-testid="ngp-buddy-stats">
            {BUDDY_STAT_DEFINITIONS.map((def) => {
              const value = stats[def.key]
              return (
                <div className="ngp-stat-row" data-stat={def.key} key={def.key}>
                  <span className="ngp-stat-label">
                    {def.en}
                    <em>{def.zh}</em>
                  </span>
                  <span className="ngp-stat-value" data-testid={`ngp-stat-${def.key}`}>{value}</span>
                  <span className="ngp-stat-bar" aria-hidden="true">
                    <span style={{ width: `${value}%` }} />
                  </span>
                </div>
              )
            })}
          </div>
        ) : null}

        <div className="ngp-buddy-actions">
          <button
            type="button"
            className="ngp-btn"
            data-primary="true"
            data-testid="ngp-feed-button"
            title="投喂小鱼干：好感 +5"
            onClick={() => runtime.feed()}
          >
            🐟 投喂 ({prefs.treats})
          </button>
          <button
            type="button"
            className="ngp-btn"
            data-testid="ngp-species-cycle"
            title="切换宠物物种"
            onClick={() => {
              const order = PET_SPECIES_OPTIONS.map(option => option.value)
              const next = order[(order.indexOf(prefs.petSpecies) + 1) % order.length] as PetSpecies
              runtime.preferences.update({ petSpecies: next })
            }}
          >
            换宠
          </button>
          <button
            type="button"
            className="ngp-btn"
            data-testid="ngp-mute-button"
            aria-pressed={prefs.muteBubbles}
            onClick={() => runtime.preferences.update({ muteBubbles: !prefs.muteBubbles })}
          >
            {prefs.muteBubbles ? '🔇 已静音' : '🔊 静音'}
          </button>
          <button
            type="button"
            className="ngp-btn"
            data-testid="ngp-reset-button"
            onClick={() => {
              runtime.resetPlacement()
              closeBuddyNow()
            }}
          >
            ⌂ 归位
          </button>
          <button
            type="button"
            className="ngp-btn"
            data-testid="ngp-hide-button"
            onClick={() => {
              closeBuddyNow()
              runtime.preferences.update({ petEnabled: false })
            }}
          >
            🙈 隐藏
          </button>
        </div>
      </div>
    ) : null
  const buddyWrapped = buddyCard ? wrapWithPortal(buddyCard) : null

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
        {snapZone}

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
            data-ngp-state={bubbleState}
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
          data-ngp-species={prefs.petSpecies}
          data-shiny={prefs.shiny ? 'true' : 'false'}
          data-dragging={dragging ? 'true' : 'false'}
          data-mode={basePos.mode}
          data-fallback={basePos.usingFallback ? 'true' : 'false'}
          data-landing={landing ? 'true' : 'false'}
          data-team-crown={teamCrown ? 'true' : 'false'}
          aria-label={`像素宠物 ${displayNickname}（${visualState}）`}
          style={{
            left: `${petX}px`,
            top: `${petY}px`,
            transform: drag && drag.tilt !== 0 ? `rotate(${drag.tilt.toFixed(2)}deg)` : undefined,
          }}
          onPointerDown={onPetPointerDown}
          onPointerMove={onPetPointerMove}
          onPointerUp={onPetPointerUp}
          onPointerCancel={onPetPointerCancel}
          onDoubleClick={onPetDoubleClick}
          onContextMenu={onPetContextMenu}
          onPointerEnter={() => openBuddy(false)}
          onPointerLeave={scheduleBuddyClose}
          onMouseEnter={() => openBuddy(false)}
          onMouseLeave={scheduleBuddyClose}
          onKeyDown={onPetKeyDown}
        >
          <span className="ngp-pet-sprite" data-testid="ngp-pet-sprite">
            <SpriteView sprite={mainSprite} />
          </span>
        </button>

        {squad.visible.map((entry, index) => {
          const pos = squadLayout.positions[index]
          if (!pos) return null
          const miniSpriteState: PetVisualState =
            entry.phase === 'celebrating'
              ? 'done'
              : entry.phase === 'attention'
                ? 'error'
                : entry.status === 'running'
                  ? 'streaming'
                  : 'idle'
          const miniSprite = getSprite(entry.speciesVariant, miniSpriteState, frame, {
            shiny: prefs.shiny,
            roleBadge: entry.roleBadge,
            roleColor: entry.roleColor,
          })
          let miniBubble = ''
          if (!prefs.muteBubbles) {
            const base = `@${entry.name}`
            const task = squad.teamEnabled
              ? (entry.taskSubject ? ` · ${entry.taskSubject}` : ' · 待命')
              : ''
            const suffix = entry.phase === 'celebrating' ? ' ✦交卷' : entry.phase === 'attention' ? ' !' : ''
            miniBubble = `${base}${task}${suffix}`
          }
          const bubbleLeft = clamp(pos.x + pos.width / 2 - 60, 8, Math.max(8, vw - 136))
          return (
            <React.Fragment key={entry.id}>
              <button
                type="button"
                className="ngp-mini"
                data-testid="ngp-mini-pet"
                data-child-id={entry.id}
                data-phase={entry.phase}
                data-role={entry.roleBadge}
                data-mode={entry.mode}
                data-external={entry.mode === 'external' ? 'true' : 'false'}
                style={{
                  left: `${pos.x}px`,
                  top: `${pos.y}px`,
                  width: `${pos.width}px`,
                  height: `${pos.height}px`,
                  ['--ngp-role-color' as string]: entry.roleColor,
                }}
                aria-label={`子宠物 @${entry.name}${entry.phase === 'celebrating' ? '（交卷庆祝中）' : ''}`}
                title={entry.taskSubject ? `@${entry.name} · ${entry.taskSubject}` : `@${entry.name}`}
                onClick={() => onMiniClick(entry)}
              >
                <span className="ngp-mini-sprite">
                  <SpriteView sprite={miniSprite} />
                </span>
                <span className="ngp-mini-prop" aria-hidden="true">{ROLE_PROP_GLYPH[entry.roleBadge]}</span>
              </button>
              {miniBubble && entry.phase !== 'exiting' ? (
                <span
                  className="ngp-mini-bubble"
                  data-testid="ngp-mini-bubble"
                  data-child-id={entry.id}
                  style={{ left: `${bubbleLeft}px`, top: `${Math.max(8, pos.y - 22)}px` }}
                >
                  {miniBubble}
                </span>
              ) : null}
            </React.Fragment>
          )
        })}

        {squad.overflowCount > 0 && squadLayout.badge.visible ? (
          <button
            ref={overflowBadgeRef}
            type="button"
            className="ngp-squad-badge"
            data-testid="ngp-overflow-badge"
            style={{
              left: `${squadLayout.badge.x}px`,
              top: `${squadLayout.badge.y}px`,
            }}
            aria-expanded={overflowOpen}
            aria-label={`展开其余 ${squad.overflowCount} 个子代理`}
            onClick={() => setOverflowOpen(value => !value)}
          >
            {squad.overflowBadgeText}
          </button>
        ) : null}
      </div>
      {buddyWrapped}
      {overflowListWrapped}
    </>
  )
}
