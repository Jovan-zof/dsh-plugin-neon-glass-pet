import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { NEON_TIER_VISUALS } from '../../shared/constants'
import type { ModelDirectoryState, ModelSelectionProjection, SlotComponentProps } from '../../shared/types'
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
import { SessionSignalProbe } from './SessionSignalProbe'

export interface ReasoningSnapSliderProps extends SlotComponentProps {
  runtime: PluginRuntime
}

const EFFORT_TOOLTIP = '切换推理等级 · 下一轮请求生效'

/** 目录服务尚未绑定/会话尚未建立目录时的稳定空 observable（保持 hooks 顺序稳定）。 */
const EMPTY_DIRECTORY_OBSERVABLE: { getSnapshot: () => ModelDirectoryState | undefined; subscribe: (fn: () => void) => () => void } = {
  getSnapshot: () => undefined,
  subscribe: () => () => {},
}

/**
 * 推理等级分段吸附滑块（挂 `conversation.input.left`，id `neon-glass-pet.effort-slider`，order 200）。
 *
 * - 按自身 `props.sessionId` 独立读取该会话的 `modelDirectories.directoryFor(sessionId)` 与
 *   `modelSelection` 投影，不共享全局主视图的目录/偏好（侧栏子代理 composer 不会改到根会话模型）；
 * - 拖动 onInput 仅更新本地预览与（主视图的）霓虹 CSS 变量（60fps 零 RPC）；
 * - 仅在 pointerup / 键盘确认 / 原生 change 时提交一次（directory.select，回退 remote.session.selectModel /
 *   remote.subagents.selectModelByUser），并 await 结果：失败时回退预览并允许重试同一档位；
 * - 模型不支持推理调节时渲染只读 `Standard` 胶囊。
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
  const efforts = effort.efforts
  const effortIds = efforts.map(item => item.id)
  const signature = `${effort.provider ?? ''}/${effort.model ?? ''}/${effortIds.join(',')}`
  const supported = effort.supported && !!effort.provider && !!effort.model && efforts.length >= 2

  const [previewIndex, setPreviewIndex] = useState<number | null>(null)
  const [tip, setTip] = useState<{ left: number; top: number } | null>(null)

  const committedIndex = (() => {
    if (!supported) return 0
    const index = efforts.findIndex(item => item.id === effort.effortId)
    return index >= 0 ? index : 0
  })()

  const currentIndex =
    supported && previewIndex !== null && previewIndex >= 0 && previewIndex < efforts.length
      ? previewIndex
      : committedIndex
  const currentIndexRef = useRef(currentIndex)
  currentIndexRef.current = currentIndex
  const lastSubmittedRef = useRef<string | null>(null)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const commitRef = useRef<(index: number) => void>(() => {})

  // 模型/档位集合变化时重置本地预览与提交去重
  useEffect(() => {
    setPreviewIndex(null)
    lastSubmittedRef.current = null
  }, [signature])

  // 投影追平后清除本地预览；外部切换模型档位时复位提交去重
  useEffect(() => {
    if (previewIndex !== null && previewIndex === committedIndex) {
      setPreviewIndex(null)
    }
  }, [previewIndex, committedIndex])

  useEffect(() => {
    if (lastSubmittedRef.current !== null && lastSubmittedRef.current !== effort.effortId) {
      lastSubmittedRef.current = null
    }
  }, [effort.effortId])

  // 仅主视图组件上报 activeSessionId；子代理/侧栏子会话不覆盖根会话
  useEffect(() => {
    if (props.sessionId && !addressedChild && !listedChild) {
      runtime.setActiveSessionId(props.sessionId)
    }
  }, [runtime, props.sessionId, addressedChild, listedChild])

  const applyPreview = useCallback(
    (tier: ReturnType<typeof tierForEffort>): void => {
      if (isActiveSession) runtime.setEffortPreview(tier)
    },
    [isActiveSession, runtime],
  )

  const commit = useCallback(
    async (index: number): Promise<void> => {
      if (!supported || !effort.provider || !effort.model || !sessionId) return
      const clamped = Math.min(efforts.length - 1, Math.max(0, Math.floor(index)))
      const target = efforts[clamped]
      if (!target) return
      applyPreview(tierForEffort(target.id, effortIds))
      // 与当前生效档位一致时不发 RPC；同一目标去重，避免 pointerup + change 重复提交
      if (lastSubmittedRef.current === target.id) return
      if (clamped === committedIndex) return
      lastSubmittedRef.current = target.id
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
        if (lastSubmittedRef.current === target.id) lastSubmittedRef.current = null
        currentIndexRef.current = committedIndex
        setPreviewIndex(null)
      }
    },
    [
      supported,
      effort.provider,
      effort.model,
      effortIds,
      sessionId,
      runtime,
      committedIndex,
      applyPreview,
      isSubagentSession,
      directory,
      efforts,
    ],
  )
  commitRef.current = (index: number) => {
    void commit(index)
  }

  // 原生 change 事件（浏览器在松手时触发一次）→ 提交；与 pointerup 通过去重保证只发一次 RPC
  useEffect(() => {
    if (!supported) return
    const input = inputRef.current
    if (!input || typeof input.addEventListener !== 'function') return
    const onChange = (): void => {
      const raw = Number(input.value)
      commitRef.current(Number.isFinite(raw) ? raw : currentIndexRef.current)
    }
    input.addEventListener('change', onChange)
    return () => {
      input.removeEventListener('change', onChange)
    }
  }, [supported, signature])

  const handleInput = (event: React.FormEvent<HTMLInputElement>): void => {
    if (!supported) return
    const raw = Number(event.currentTarget.value)
    const index = Number.isFinite(raw) ? Math.min(efforts.length - 1, Math.max(0, Math.round(raw))) : 0
    const target = efforts[index]
    if (!target) return
    currentIndexRef.current = index
    setPreviewIndex(index)
    // 仅本地预览 + 霓虹即时变色，零网络请求
    applyPreview(tierForEffort(target.id, effortIds))
  }

  const handlePointerUp = (): void => {
    void commit(currentIndexRef.current)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>): void => {
    if (!supported) return
    let next: number | null = null
    if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') next = currentIndexRef.current - 1
    else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') next = currentIndexRef.current + 1
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = efforts.length - 1
    if (next === null) return
    event.preventDefault()
    const clamped = Math.min(efforts.length - 1, Math.max(0, next))
    currentIndexRef.current = clamped
    setPreviewIndex(clamped)
    void commit(clamped)
  }

  const showTip = (event: React.SyntheticEvent<HTMLElement>): void => {
    try {
      const rect = event.currentTarget.getBoundingClientRect()
      const width = 200
      const left = Math.max(8, Math.min(rect.left, (typeof window !== 'undefined' ? window.innerWidth : 1024) - width - 8))
      setTip({ left, top: rect.bottom + 8 })
    } catch {
      setTip({ left: 12, top: 12 })
    }
  }
  const hideTip = (): void => setTip(null)

  const probe = React.createElement(SessionSignalProbe, {
    runtime,
    sessionId: props.sessionId ?? sessionId,
    useSession: props.useSession,
    useProjection: props.useProjection,
    useChat: props.useChat,
  })

  if (!supported) {
    return (
      <>
        {probe}
        <span
          className="ngp-effort-standard"
          data-testid="ngp-effort-standard"
          data-readonly="true"
          title={effort.provider && effort.model ? '当前模型不支持调节推理等级' : '当前模型未提供推理等级档位'}
        >
          <span aria-hidden="true">⚡</span>
          Standard
        </span>
      </>
    )
  }

  const tier = tierForEffort(efforts[currentIndex]?.id, effortIds)
  const tierLabel = NEON_TIER_VISUALS[tier]?.shortLabel ?? '中'
  const effortLabel = efforts[currentIndex]?.name ?? effort.label ?? tierLabel
  const max = efforts.length - 1
  const progress = max > 0 ? Math.round((currentIndex / max) * 100) : 0

  return (
    <>
      {probe}
      <div
        className="ngp-effort"
        data-testid="ngp-effort-slider"
        data-tier={tier}
        data-effort={efforts[currentIndex]?.id ?? ''}
        data-session={sessionId}
        style={{ ['--ngp-effort-progress' as string]: `${progress}%` }}
      >
        <span className="ngp-effort-label">
          <i aria-hidden="true" />
          推理 · {effortLabel}
        </span>
        <div className="ngp-effort-track">
          <input
            ref={inputRef}
            type="range"
            min={0}
            max={max}
            step={1}
            value={currentIndex}
            aria-label="推理等级"
            aria-valuetext={`${effortLabel}（下一轮请求生效）`}
            title={EFFORT_TOOLTIP}
            data-testid="ngp-effort-range"
            onInput={handleInput}
            onPointerUp={handlePointerUp}
            onKeyDown={handleKeyDown}
            onPointerEnter={showTip}
            onPointerLeave={hideTip}
            onFocus={showTip}
            onBlur={hideTip}
            onChange={() => {
              // React 对 range 的 onChange 在输入阶段触发；提交统一由 onInput(预览) + pointerup/native change(提交) 负责
            }}
          />
        </div>
      </div>
      {portal && tip
        ? React.createElement(
            portal,
            null,
            <div
              className="ngp-effort-tip"
              data-testid="ngp-effort-tooltip"
              role="tooltip"
              style={{ left: tip.left, top: tip.top }}
            >
              {EFFORT_TOOLTIP}
            </div>,
          )
        : null}
    </>
  )
}
