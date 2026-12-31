import * as React from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { NEON_TIER_VISUALS } from '../../shared/constants'
import type {
  ModelCatalogModel,
  ModelDirectoryState,
  ModelSelectionProjection,
  SlotComponentProps,
} from '../../shared/types'
import {
  pickModelGroups,
  pickSelection,
  resolveEffortView,
} from '../runtime/session-bridge'
import { tierForEffort } from '../theme/neon-controller'
import { useBodyPortal } from '../runtime/portal'
import type { PluginRuntime } from '../runtime/runtime'
import {
  useOptionalProjection,
  useOptionalSession,
  useOptionalSessions,
  useStore,
} from './hooks'
import {
  activeStarCount,
  buildEffortStars,
  defaultEffortForModel,
  detentIndex,
  effortDisplayName,
  effortProgress,
  filterDisplayEfforts,
  pointerPctFromClientX,
  resolveInitialIndex,
} from './effort-model'
import { SessionSignalProbe } from './SessionSignalProbe'

export interface ReasoningSnapSliderProps extends SlotComponentProps {
  runtime: PluginRuntime
}

const EFFORT_TOOLTIP = '切换推理等级 · 下一轮请求生效'
const MODEL_MENU_WIDTH = 240
const MODEL_MENU_MAX_HEIGHT = 320
const ERROR_AUTO_CLEAR_MS = 6000

/** 目录服务尚未绑定/会话尚未建立目录时的稳定空 observable（保持 hooks 顺序稳定）。 */
const EMPTY_DIRECTORY_OBSERVABLE: { getSnapshot: () => ModelDirectoryState | undefined; subscribe: (fn: () => void) => () => void } = {
  getSnapshot: () => undefined,
  subscribe: () => () => {},
}

/** 确定性星野粒子（模块级常量，避免每次渲染重建）。 */
const EFFORT_STARS = buildEffortStars()

interface ModelMenuItem {
  provider: string
  providerName: string
  model: ModelCatalogModel
}

interface GroupModels {
  id: string
  name: string
  models: readonly ModelCatalogModel[]
}

/**
 * Obsidian-Prism 风格推理档位滑块 + 模型切换按钮（挂 `conversation.input.left`，order 200）。
 *
 * - 只展示非 off 档位（DeepSeek → low / high / max），配色沿用档位色（低薄荷青 / 高紫洋红 / 极限炽金）；
 * - 按自身 `props.sessionId` 独立读取该会话的 `modelDirectories.directoryFor(sessionId)` 与
 *   `modelSelection` 投影，不共享全局主视图的目录/偏好（侧栏子代理 composer 不会改到根会话模型）；
 * - 指针拖动仅实时更新本地预览与霓虹 CSS 变量（60fps 零 RPC），松手提交恰好一次；
 * - 失败时回滚预览、在控件旁显示错误并允许同档/同模型重试；
 * - 模型按钮打开 portal 模型菜单，列出目录全部模型，切换时提交一次并取新模型默认档位；
 * - 当前模型无推理档位（或仅 off）时渲染只读 `Standard` 胶囊，但模型按钮仍可切换。
 */
export function ReasoningSnapSlider(props: ReasoningSnapSliderProps): React.ReactElement {
  const { runtime } = props
  const bridge = useStore(runtime.bridge.store)
  const portal = useBodyPortal(props.useDocumentPortal)
  const sessionId = props.sessionId ?? bridge.activeSessionId ?? ''
  const isActiveSession = !props.sessionId || props.sessionId === bridge.activeSessionId

  // 该会话是否为子代理/侧栏子会话：优先消费本槽位注入的 hooks，再回退会话桥
  const addressedChild = useOptionalSession<boolean>(
    props.useSession,
    (snapshot) => snapshot?.subagent !== null && snapshot?.subagent !== undefined,
    false,
  )
  const listedChild = useOptionalSessions<boolean>(
    props.useSessions,
    (state) => state?.byId?.[sessionId]?.origin === 'subagent',
    false,
  )
  const isSubagentSession = addressedChild || listedChild || runtime.bridge.isSubagentSession(sessionId)

  // 按 sessionId 独立解析模型目录与投影
  const hookProjection = useOptionalProjection<ModelSelectionProjection>(props.useProjection, 'modelSelection')
  const directory = runtime.resolveSessionDirectory(sessionId)
  const directoryState = useStore(directory?.store ?? EMPTY_DIRECTORY_OBSERVABLE)
  const groups = pickModelGroups(
    directoryState?.groups,
    runtime.bridge.getCatalogGroups(),
    directory?.catalogState?.groups,
  )
  const projection =
    (hookProjection && typeof hookProjection === 'object' ? hookProjection : null) ??
    runtime.bridge.getSessionProjection<ModelSelectionProjection>(sessionId, 'modelSelection') ??
    (isActiveSession ? bridge.modelSelection : null)
  const selection = directoryState?.current ?? pickSelection(projection)
  const effort = resolveEffortView({ selection, groups })

  // 过滤 off 档：DeepSeek 仅展示 low/high/max；只剩 off / 无档位 → Standard 只读胶囊
  const displayEfforts = useMemo(() => filterDisplayEfforts(effort.efforts), [effort.efforts])
  const displayIds = displayEfforts.map(item => item.id)
  const supported = displayEfforts.length > 0 && !!effort.provider && !!effort.model
  const committedId = supported
    ? (displayEfforts.find(item => item.id === effort.effortId)?.id ?? null)
    : null
  const committedIndex = resolveInitialIndex(displayEfforts, effort.effortId, effort.defaultEffort)
  const signature = `${effort.provider ?? ''}/${effort.model ?? ''}/${displayIds.join(',')}/default:${effort.defaultEffort ?? ''}`

  const [previewIndex, setPreviewIndex] = useState<number | null>(null)
  const [draggingTrack, setDraggingTrack] = useState(false)
  const [errorText, setErrorText] = useState<string | null>(null)
  const [modelMenuOpen, setModelMenuOpen] = useState(false)
  const [menuPos, setMenuPos] = useState<{ left: number; top: number }>({ left: 12, top: 12 })
  const [menuActive, setMenuActive] = useState(0)
  const [modelSwitching, setModelSwitching] = useState(false)

  const currentIndex =
    supported && previewIndex !== null && previewIndex >= 0 && previewIndex < displayEfforts.length
      ? previewIndex
      : committedIndex
  const currentIndexRef = useRef(currentIndex)
  currentIndexRef.current = currentIndex
  const lastSubmittedRef = useRef<string | null>(null)
  const pointerRef = useRef<{ pointerId: number } | null>(null)
  const trackRef = useRef<HTMLDivElement | null>(null)
  const modelBtnRef = useRef<HTMLButtonElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const menuActiveRef = useRef(menuActive)
  menuActiveRef.current = menuActive
  const errorTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const modelGroups = useMemo<GroupModels[]>(
    () =>
      groups
        .map(group => ({
          id: group.id,
          name: group.name ?? group.id,
          models: Array.isArray(group.models) ? group.models : [],
        }))
        .filter(group => group.models.length > 0),
    [groups],
  )
  const flatModels = useMemo<ModelMenuItem[]>(
    () =>
      modelGroups.flatMap(group =>
        group.models.map(model => ({ provider: group.id, providerName: group.name, model })),
      ),
    [modelGroups],
  )

  // 模型/档位集合变化时重置本地预览、提交去重与错误提示
  useEffect(() => {
    setPreviewIndex(null)
    pointerRef.current = null
    setDraggingTrack(false)
    if (isActiveSession) runtime.setEffortPreview(null)
    lastSubmittedRef.current = null
    setErrorText(null)
    setModelMenuOpen(false)
  }, [signature, sessionId, runtime, isActiveSession])

  // 投影追平后清除本地预览；外部切换模型档位时复位提交去重
  useEffect(() => {
    if (previewIndex !== null && previewIndex === committedIndex) {
      setPreviewIndex(null)
    }
  }, [previewIndex, committedIndex])

  useEffect(() => {
    if (lastSubmittedRef.current !== null && lastSubmittedRef.current !== committedId) {
      lastSubmittedRef.current = null
    }
  }, [committedId])

  // 仅主视图组件上报 activeSessionId；子代理/侧栏子会话不覆盖根会话
  useEffect(() => {
    if (props.sessionId && !addressedChild && !listedChild) {
      runtime.setActiveSessionId(props.sessionId)
    }
  }, [runtime, props.sessionId, addressedChild, listedChild])

  // 错误提示自动清除
  useEffect(() => {
    if (!errorText) return
    if (errorTimerRef.current) clearTimeout(errorTimerRef.current)
    errorTimerRef.current = setTimeout(() => {
      errorTimerRef.current = null
      setErrorText(null)
    }, ERROR_AUTO_CLEAR_MS)
    return () => {
      if (errorTimerRef.current) {
        clearTimeout(errorTimerRef.current)
        errorTimerRef.current = null
      }
    }
  }, [errorText])

  const applyPreview = useCallback(
    (tier: ReturnType<typeof tierForEffort> | null): void => {
      if (isActiveSession) runtime.setEffortPreview(tier)
    },
    [isActiveSession, runtime],
  )

  const applyIndexPreview = useCallback(
    (index: number): void => {
      const target = displayEfforts[index]
      if (!target) return
      currentIndexRef.current = index
      setPreviewIndex(index)
      // 仅本地预览 + 霓虹即时变色，零网络请求
      applyPreview(tierForEffort(target.id, displayIds))
    },
    [applyPreview, displayEfforts, displayIds],
  )

  const commit = useCallback(
    async (index: number): Promise<void> => {
      if (!supported || !effort.provider || !effort.model || !sessionId) return
      const clamped = Math.min(displayEfforts.length - 1, Math.max(0, Math.floor(index)))
      const target = displayEfforts[clamped]
      if (!target) return
      // 与当前生效档位一致时不发 RPC；同一目标去重，避免重复提交
      if (target.id === committedId) {
        applyPreview(null)
        setPreviewIndex(null)
        return
      }
      if (lastSubmittedRef.current === target.id) return
      applyPreview(tierForEffort(target.id, displayIds))
      lastSubmittedRef.current = target.id
      setErrorText(null)
      const result = await runtime.commitEffort({
        sessionId,
        provider: effort.provider,
        model: effort.model,
        effortId: target.id,
        isSubagent: isSubagentSession,
        directory,
      })
      if (!result || result.ok === false) {
        // 失败：清空去重与本地预览，回到生效档位，允许再次提交同一档位
        if (lastSubmittedRef.current !== target.id) return
        lastSubmittedRef.current = null
        currentIndexRef.current = committedIndex
        setPreviewIndex(null)
        setErrorText('切换推理等级失败，请重试')
      }
    },
    [
      supported,
      effort.provider,
      effort.model,
      displayIds,
      displayEfforts,
      sessionId,
      runtime,
      committedId,
      committedIndex,
      applyPreview,
      isSubagentSession,
      directory,
    ],
  )

  // -------------------------------------------------------------------------
  // 指针拖动（setPointerCapture + 迟滞吸附 + 阻尼过渡）
  // -------------------------------------------------------------------------
  const readPointerPct = (clientX: number): number => {
    const el = trackRef.current
    let rect = { left: 0, width: 0 }
    if (el && typeof el.getBoundingClientRect === 'function') {
      try {
        const r = el.getBoundingClientRect()
        rect = { left: r.left, width: r.width }
      } catch {
        rect = { left: 0, width: 0 }
      }
    }
    return pointerPctFromClientX(clientX, rect)
  }

  const onTrackPointerDown = (event: React.PointerEvent<HTMLDivElement>): void => {
    if (!supported) return
    if (typeof event.button === 'number' && event.button !== 0) return
    if (typeof event.preventDefault === 'function') event.preventDefault()
    try {
      ;(event.currentTarget as HTMLElement & { setPointerCapture?: (id: number) => void }).setPointerCapture?.(event.pointerId ?? 1)
    } catch {
      // jsdom / 老浏览器无 pointer capture
    }
    try {
      ;(event.currentTarget as HTMLElement).focus?.()
    } catch {
      // ignore
    }
    pointerRef.current = { pointerId: event.pointerId ?? 1 }
    setDraggingTrack(true)
    const clientX = typeof event.clientX === 'number' ? event.clientX : 0
    const next = detentIndex(currentIndexRef.current, readPointerPct(clientX), displayEfforts.length)
    if (next !== currentIndexRef.current) applyIndexPreview(next)
  }

  const onTrackPointerMove = (event: React.PointerEvent<HTMLDivElement>): void => {
    const pointer = pointerRef.current
    if (!pointer) return
    if (typeof event.pointerId === 'number' && event.pointerId !== pointer.pointerId) return
    const clientX = typeof event.clientX === 'number' ? event.clientX : 0
    const next = detentIndex(currentIndexRef.current, readPointerPct(clientX), displayEfforts.length)
    if (next !== currentIndexRef.current) applyIndexPreview(next)
  }

  const finishTrackPointer = (event: React.PointerEvent<HTMLDivElement>, cancelled: boolean): void => {
    const pointer = pointerRef.current
    if (!pointer) return
    if (typeof event.pointerId === 'number' && event.pointerId !== pointer.pointerId) return
    pointerRef.current = null
    try {
      ;(event.currentTarget as HTMLElement & { releasePointerCapture?: (id: number) => void }).releasePointerCapture?.(pointer.pointerId)
    } catch {
      // ignore
    }
    setDraggingTrack(false)
    if (cancelled) {
      currentIndexRef.current = committedIndex
      setPreviewIndex(null)
      if (isActiveSession) runtime.setEffortPreview(null)
      return
    }
    void commit(currentIndexRef.current)
  }

  const onTrackPointerUp = (event: React.PointerEvent<HTMLDivElement>): void => finishTrackPointer(event, false)
  const onTrackPointerCancel = (event: React.PointerEvent<HTMLDivElement>): void => finishTrackPointer(event, true)

  const onTrackKeyDown = (event: React.KeyboardEvent<HTMLDivElement>): void => {
    if (!supported) return
    let next: number | null = null
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = currentIndexRef.current - 1
    else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = currentIndexRef.current + 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = displayEfforts.length - 1
    if (next === null) return
    if (typeof event.preventDefault === 'function') event.preventDefault()
    const clamped = Math.min(displayEfforts.length - 1, Math.max(0, next))
    applyIndexPreview(clamped)
    void commit(clamped)
  }

  // -------------------------------------------------------------------------
  // 模型切换菜单（portal 到 document.body）
  // -------------------------------------------------------------------------
  const currentModel = modelGroups
    .find(group => group.id === effort.provider)
    ?.models.find(model => model.id === effort.model)
  const modelLabel = currentModel?.name ?? effort.modelName ?? (effort.model ? String(effort.model) : '选择模型')
  const currentFlatIndex = flatModels.findIndex(item => item.provider === effort.provider && item.model.id === effort.model)

  const openModelMenu = (): void => {
    if (modelMenuOpen) {
      setModelMenuOpen(false)
      return
    }
    const vw = typeof window !== 'undefined' && window.innerWidth > 0 ? window.innerWidth : 1024
    const vh = typeof window !== 'undefined' && window.innerHeight > 0 ? window.innerHeight : 768
    let left = 12
    let top = 12
    try {
      const rect = modelBtnRef.current?.getBoundingClientRect?.()
      if (rect) {
        left = Math.max(8, Math.min(rect.left, vw - MODEL_MENU_WIDTH - 8))
        const estHeight = Math.min(
          MODEL_MENU_MAX_HEIGHT,
          Math.max(72, flatModels.length * 32 + modelGroups.length * 24 + 16),
        )
        const preferredTop = rect.bottom + 6
        top = preferredTop + estHeight > vh - 8 ? Math.max(8, rect.top - estHeight - 6) : preferredTop
      }
    } catch {
      left = 12
      top = 12
    }
    setMenuPos({ left, top })
    setMenuActive(currentFlatIndex >= 0 ? currentFlatIndex : 0)
    setModelMenuOpen(true)
  }

  const chooseModel = useCallback(
    async (item: ModelMenuItem): Promise<void> => {
      setModelMenuOpen(false)
      if (!sessionId || modelSwitching) return
      if (item.provider === effort.provider && item.model.id === effort.model) return
      const nextEffort = defaultEffortForModel(item.model)
      setErrorText(null)
      setModelSwitching(true)
      setPreviewIndex(null)
      lastSubmittedRef.current = null
      try {
        const result = await runtime.commitModelSwitch({
          sessionId,
          provider: item.provider,
          model: item.model.id,
          reasoningEffort: nextEffort ?? undefined,
          isSubagent: isSubagentSession,
          directory,
        })
        if (!result || result.ok === false) {
          setErrorText('切换模型失败，请重试')
        }
      } catch {
        setErrorText('切换模型失败，请重试')
      } finally {
        setModelSwitching(false)
      }
    },
    [sessionId, modelSwitching, effort.provider, effort.model, runtime, isSubagentSession, directory],
  )

  useEffect(() => {
    if (!modelMenuOpen) return
    const closeOutside = (event: Event): void => {
      const target = event.target as Node | null
      if (target && menuRef.current?.contains(target)) return
      if (target && modelBtnRef.current?.contains(target)) return
      setModelMenuOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') {
        setModelMenuOpen(false)
        return
      }
      if (flatModels.length === 0) return
      if (event.key === 'ArrowDown') {
        event.preventDefault()
        setMenuActive(index => (index + 1) % flatModels.length)
      } else if (event.key === 'ArrowUp') {
        event.preventDefault()
        setMenuActive(index => (index - 1 + flatModels.length) % flatModels.length)
      } else if (event.key === 'Enter') {
        const item = flatModels[menuActiveRef.current]
        if (item) {
          event.preventDefault()
          void chooseModel(item)
        }
      }
    }
    const onResize = (): void => setModelMenuOpen(false)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('mousedown', closeOutside)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', onResize)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('mousedown', closeOutside)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', onResize)
    }
  }, [modelMenuOpen, flatModels, chooseModel])

  const probe = React.createElement(SessionSignalProbe, {
    runtime,
    sessionId: props.sessionId ?? sessionId,
    useSession: props.useSession,
    useProjection: props.useProjection,
    useChat: props.useChat,
  })

  const tier = supported
    ? tierForEffort(displayEfforts[currentIndex]?.id, displayIds)
    : ('minimal' as ReturnType<typeof tierForEffort>)
  const colors = NEON_TIER_VISUALS[tier]?.colors ?? NEON_TIER_VISUALS.medium.colors
  const progress = effortProgress(currentIndex, displayEfforts.length)
  const energy = progress
  const starCount = activeStarCount(energy)
  const effortName = supported
    ? effortDisplayName(displayEfforts[currentIndex]?.id, displayEfforts[currentIndex]?.name)
    : 'Standard'
  const rootStyle: React.CSSProperties & Record<string, string | number> = {
    ['--ngp-tier-1' as string]: colors[0],
    ['--ngp-tier-2' as string]: colors[1],
    ['--ngp-tier-3' as string]: colors[2],
    ['--ngp-tier-4' as string]: colors[3],
    ['--ngp-effort-progress' as string]: progress,
    ['--ngp-effort-energy' as string]: (0.35 + 0.65 * energy).toFixed(2),
  }

  const modelButton = (
    <button
      ref={modelBtnRef}
      type="button"
      className="ngp-model-btn"
      data-testid="ngp-model-button"
      data-model={effort.model ?? ''}
      data-provider={effort.provider ?? ''}
      aria-haspopup="menu"
      aria-expanded={modelMenuOpen}
      aria-busy={modelSwitching || undefined}
      disabled={modelSwitching || flatModels.length === 0}
      title={effort.provider && effort.model ? `当前模型：${modelLabel}（点击切换模型）` : '选择模型'}
      onClick={openModelMenu}
    >
      <span className="ngp-model-btn-name">{modelLabel}</span>
      <span className="ngp-model-btn-caret" aria-hidden="true">▾</span>
    </button>
  )

  const modelMenu = modelMenuOpen ? (
    <div
      ref={menuRef}
      className="ngp-panel ngp-model-menu"
      data-testid="ngp-model-menu"
      role="menu"
      aria-label="切换模型"
      style={{ left: `${menuPos.left}px`, top: `${menuPos.top}px`, width: `${MODEL_MENU_WIDTH}px`, maxHeight: `${MODEL_MENU_MAX_HEIGHT}px` }}
    >
      {modelGroups.length === 0 ? (
        <div className="ngp-model-empty">暂无可用模型</div>
      ) : (
        modelGroups.map(group => (
          <div key={group.id} className="ngp-model-group" role="group" aria-label={group.name}>
            <div className="ngp-model-group-title">{group.name}</div>
            {group.models.map((model) => {
              const flatIndex = flatModels.findIndex(item => item.provider === group.id && item.model.id === model.id)
              const isCurrent = effort.provider === group.id && effort.model === model.id
              return (
                <button
                  key={model.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isCurrent}
                  className="ngp-model-item"
                  data-testid={`ngp-model-item-${group.id}-${model.id}`}
                  data-current={isCurrent ? 'true' : 'false'}
                  data-active={flatIndex === menuActive ? 'true' : 'false'}
                  onPointerEnter={() => setMenuActive(flatIndex)}
                  onClick={() => { void chooseModel({ provider: group.id, providerName: group.name, model }) }}
                >
                  <span className="ngp-model-item-name">{model.name ?? model.id}</span>
                  {isCurrent ? <span className="ngp-model-item-check" aria-hidden="true">✓</span> : null}
                </button>
              )
            })}
          </div>
        ))
      )}
    </div>
  ) : null
  const modelMenuWrapped = modelMenu ? (portal ? React.createElement(portal, null, modelMenu) : modelMenu) : null

  return (
    <>
      {probe}
      {supported ? (
        <div
          className="ngp-effort"
          data-testid="ngp-effort-slider"
          data-tier={tier}
          data-effort={displayEfforts[currentIndex]?.id ?? ''}
          data-session={sessionId}
          data-dragging={draggingTrack ? 'true' : 'false'}
          style={rootStyle}
        >
          <span className="ngp-effort-title">推理</span>
          <div
            ref={trackRef}
            className="ngp-effort-track"
            data-testid="ngp-effort-track"
            data-dragging={draggingTrack ? 'true' : 'false'}
            role="slider"
            tabIndex={0}
            aria-label="推理等级"
            aria-valuemin={0}
            aria-valuemax={displayEfforts.length - 1}
            aria-valuenow={currentIndex}
            aria-valuetext={`${effortName}（下一轮请求生效）`}
            title={EFFORT_TOOLTIP}
            onPointerDown={onTrackPointerDown}
            onPointerMove={onTrackPointerMove}
            onPointerUp={onTrackPointerUp}
            onPointerCancel={onTrackPointerCancel}
            onKeyDown={onTrackKeyDown}
          >
            <span className="ngp-effort-rail" aria-hidden="true">
              <span className="ngp-effort-fill">
                <span className="ngp-effort-energy" />
                <span className="ngp-effort-stars">
                  {EFFORT_STARS.map((star, index) => (
                    <span
                      key={index}
                      className="ngp-effort-star"
                      data-testid="ngp-effort-star"
                      data-active={index < starCount ? 'true' : 'false'}
                      style={{
                        top: `${star.topPct}%`,
                        left: `${star.leftPct}%`,
                        width: `${star.sizePx}px`,
                        height: `${star.sizePx}px`,
                        opacity: star.opacity,
                        ['--ngp-star-dur' as string]: `${star.durationSec}s`,
                        ['--ngp-star-delay' as string]: `${star.delaySec}s`,
                        ['--ngp-star-drift' as string]: `${star.driftPx}px`,
                      }}
                    />
                  ))}
                </span>
              </span>
              <span className="ngp-effort-ticks">
                {displayEfforts.map((item, index) => (
                  <span
                    key={item.id}
                    className="ngp-effort-tick"
                    data-testid="ngp-effort-tick"
                    data-on={index <= currentIndex ? 'true' : 'false'}
                    style={{ left: `calc(14px + (100% - 28px) * ${effortProgress(index, displayEfforts.length)})` }}
                  />
                ))}
              </span>
              <span className="ngp-effort-knob" data-testid="ngp-effort-knob" />
            </span>
          </div>
          <span
            key={`${currentIndex}:${displayEfforts[currentIndex]?.id ?? ''}`}
            className="ngp-effort-value"
            data-testid="ngp-effort-value"
            title={EFFORT_TOOLTIP}
          >
            {effortName}
          </span>
        </div>
      ) : (
        <span
          className="ngp-effort-standard"
          data-testid="ngp-effort-standard"
          data-readonly="true"
          title={effort.provider && effort.model ? '当前模型不支持调节推理等级' : '当前模型未提供推理等级档位'}
        >
          <span aria-hidden="true">⚡</span>
          Standard
        </span>
      )}
      {modelButton}
      {errorText ? (
        <span className="ngp-inline-error" role="alert" data-testid="ngp-effort-error">
          {errorText}
        </span>
      ) : null}
      {modelMenuWrapped}
    </>
  )
}
