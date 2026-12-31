import * as React from 'react'
import { useEffect, useState } from 'react'
import type { SessionSnapshot, SlotComponentProps } from '../../shared/types'
import type { PluginRuntime } from '../runtime/runtime'

/**
 * 从 DSH Chat 快照中提取宠物 tool/streaming 信号（返回稳定字符串，避免 selector 反复产生新对象）。
 * ChatSnapshot 结构来自 dsh-client-ui-chat：order: string[], nodes.get(key) → node。
 */
export function summarizeChatSignal(chat: unknown): string {
  try {
    const snapshot = chat as {
      order?: unknown
      nodes?: { get?: (key: string) => unknown }
    } | null
    if (!snapshot || typeof snapshot !== 'object') return ''
    const order = Array.isArray(snapshot.order) ? snapshot.order : []
    const getNode = snapshot.nodes?.get
    if (typeof getNode !== 'function') return ''
    const start = Math.max(0, order.length - 16)
    for (let i = order.length - 1; i >= start; i--) {
      let node: { kind?: unknown; data?: { root?: { phase?: unknown; name?: unknown }; status?: unknown } } | undefined
      try {
        node = getNode.call(snapshot.nodes, String(order[i])) as typeof node
      } catch {
        continue
      }
      if (!node || typeof node !== 'object') continue
      if (node.kind === 'tool-call') {
        const root = node.data?.root
        if (root && (root.phase === 'preparing' || root.phase === 'start')) {
          return `tool:${typeof root.name === 'string' ? root.name : ''}`
        }
      }
      if (node.kind === 'assistant-step') {
        if (node.data?.status === 'running') return 'streaming'
        // 已结算的 assistant 节点之后不会再有流式文本
        return ''
      }
    }
  } catch {
    // Chat 快照形态差异时静默降级
  }
  return ''
}

interface ChatProbeProps {
  useChat: NonNullable<SlotComponentProps['useChat']>
  onSignal: (signal: string) => void
}

function ChatSignalProbe({ useChat, onSignal }: ChatProbeProps): null {
  // useChat 存在与否在同一槽位实例中稳定
  const signal = useChat<string>((chat) => summarizeChatSignal(chat))
  useEffect(() => {
    onSignal(signal || '')
  }, [signal, onSignal])
  return null
}

export interface SessionSignalProbeProps {
  runtime: PluginRuntime
  sessionId?: string | null
  useSession?: SlotComponentProps['useSession']
  useProjection?: SlotComponentProps['useProjection']
  useChat?: SlotComponentProps['useChat']
}

/**
 * 零渲染探针：把会话作用域组件拿到的 DSH 标准 hooks 实时信号
 * （running / error / subagent / turnOutline.draft / Chat tool-streaming）
 * 上报给 SessionBridge，供 root 级 shell.overlay 与运行时使用。
 */
export function SessionSignalProbe({
  runtime,
  sessionId,
  useSession,
  useProjection,
  useChat,
}: SessionSignalProbeProps): React.ReactElement | null {
  const [chatSignal, setChatSignal] = useState('')

  const running = useSession ? useSession<boolean>((s: SessionSnapshot) => s?.running === true) : undefined
  const hasError = useSession
    ? useSession<boolean>((s: SessionSnapshot) => Boolean(s?.lastAgentError || s?.promptError))
    : undefined
  const isSubagent = useSession
    ? useSession<boolean>((s: SessionSnapshot) => s?.subagent !== null && s?.subagent !== undefined)
    : undefined
  const turnDraft = useProjection
    ? useProjection<{ draft?: unknown }>('turnOutline', (value) => (typeof value?.draft === 'string' ? value.draft : ''))
    : undefined

  useEffect(() => {
    if (!sessionId) return
    runtime.bridge.setSessionSignal(sessionId, {
      ...(typeof running === 'boolean' ? { running } : {}),
      ...(typeof hasError === 'boolean' ? { hasError } : {}),
      ...(typeof isSubagent === 'boolean' ? { isSubagent } : {}),
      ...(typeof turnDraft === 'string' ? { turnDraft } : {}),
      chatSignal,
    })
  }, [runtime, sessionId, running, hasError, isSubagent, turnDraft, chatSignal])

  if (!useChat || !sessionId) return null
  return <ChatSignalProbe useChat={useChat} onSignal={setChatSignal} />
}
