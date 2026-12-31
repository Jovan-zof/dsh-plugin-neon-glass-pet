import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import { NEON_TIER_VISUALS } from '../../shared/constants'
import type { SlotComponentProps } from '../../shared/types'
import { tierForEffort } from '../theme/neon-controller'
import { useBodyPortal } from '../runtime/portal'
import type { PluginRuntime } from '../runtime/runtime'
import { useStore } from './hooks'
import { SessionSignalProbe } from './SessionSignalProbe'

export interface ReasoningSnapSliderProps extends SlotComponentProps {
  runtime: PluginRuntime
}

const EFFORT_TOOLTIP = '切换推理等级 · 下一轮请求生效'

/**
 * 推理等级分段吸附滑块（挂 `conversation.input.left`，id `neon-glass-pet.effort-slider`，order 200）。
 *
 * - 从 `modelSelection` 投影 + `modelDirectories` 读取当前模型的离散推理档位；
 * - 拖动 onInput 仅更新本地预览与霓虹 CSS 变量（60fps 零 RPC）；
 * - 仅在 pointerup / 键盘确认 / 原生 change 时提交一次（directory.select，回退 remote.session.selectModel /
 *   remote.subagents.selectModelByUser），并对同一目标去重；
 * - 模型不支持推理调节时渲染只读 `Standard` 胶囊。
 */
export function ReasoningSnapSlider(props: ReasoningSnapSliderProps): React.ReactElement {
  const { runtime } = props
  const bridge = useStore(runtime.bridge.store)
  const portal = useBodyPortal(props.useDocumentPortal)
  const sessionId = props.sessionId ?? bridge.activeSessionId ?? ''
  const effort = bridge.effort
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

  // 会话切换时通知运行时当前会话
  useEffect(() => {
    if (props.sessionId) runtime.setActiveSessionId(props.sessionId)
  }, [runtime, props.sessionId])

  const commit = useCallback(
    (index: number) => {
      if (!supported || !effort.provider || !effort.model || !sessionId) return
      const clamped = Math.min(efforts.length - 1, Math.max(0, Math.floor(index)))
      const target = efforts[clamped]
      if (!target) return
      const targetTier = tierForEffort(target.id, effortIds)
      runtime.setEffortPreview(targetTier)
      // 与当前生效档位一致时不发 RPC；同一目标去重，避免 pointerup + change 重复提交
      if (lastSubmittedRef.current === target.id) return
      if (clamped === committedIndex) return
      lastSubmittedRef.current = target.id
      void runtime.commitEffort({
        sessionId,
        provider: effort.provider,
        model: effort.model,
        effortId: target.id,
        isSubagent: bridge.isSubagent,
      })
    },
    [supported, effort.provider, effort.model, effortIds, sessionId, runtime, committedIndex, bridge.isSubagent, efforts],
  )
  commitRef.current = commit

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
    runtime.setEffortPreview(tierForEffort(target.id, effortIds))
  }

  const handlePointerUp = (): void => {
    commit(currentIndexRef.current)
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
    commit(clamped)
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
    const readonlyText = effort.label && effort.label !== 'Standard' ? `Standard` : 'Standard'
    return (
      <>
        {probe}
        <span
          className="ngp-effort-standard"
          data-testid="ngp-effort-standard"
          data-readonly="true"
          title={effort.supported ? '当前模型不支持调节推理等级' : '当前模型未提供推理等级档位'}
        >
          <span aria-hidden="true">⚡</span>
          {readonlyText}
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
