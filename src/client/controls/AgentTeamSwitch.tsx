import * as React from 'react'
import { useCallback, useEffect, useState } from 'react'
import type {
  AgentTeamProjection,
  ModelSelectionProjection,
  SlotComponentProps,
} from '../../shared/types'
import { useBodyPortal } from '../runtime/portal'
import type { PluginRuntime } from '../runtime/runtime'
import {
  useOptionalProjection,
  useOptionalSession,
  useOptionalSessions,
  useStore,
} from './hooks'
import { SessionSignalProbe } from './SessionSignalProbe'

export interface AgentTeamSwitchProps extends SlotComponentProps {
  runtime: PluginRuntime
}

/**
 * 智能体团队协作开关（挂 `conversation.input.left`，id `neon-glass-pet.team-switch`，order 210）。
 *
 * - 读取 `useProjection('agentTeam')`；开启/关闭调用 `ctx.remote.agentTeams.setEnabled(sessionId, enabled)`
 *   并同步 `configForms.get('agent-team').set('defaultEnabled', enabled)`；
 * - 子会话（`subagent !== null` 或 `origin === 'subagent'`）只读锁定「继承团队」；
 * - 已发过请求的会话（`modelSelection.lastUsed !== null`）关闭时先通过 document.body Portal 二次确认，
 *   开启则一键直开。
 */
export function AgentTeamSwitch(props: AgentTeamSwitchProps): React.ReactElement {
  const { runtime } = props
  const bridge = useStore(runtime.bridge.store)
  const portal = useBodyPortal(props.useDocumentPortal)
  const sessionId = props.sessionId ?? bridge.activeSessionId ?? ''

  const projectedTeam = useOptionalProjection<AgentTeamProjection>(props.useProjection, 'agentTeam')
  const projectedModel = useOptionalProjection<ModelSelectionProjection>(props.useProjection, 'modelSelection')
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

  const [confirmOpen, setConfirmOpen] = useState(false)
  const [pending, setPending] = useState(false)
  const [errorText, setErrorText] = useState<string | null>(null)

  useEffect(() => {
    if (props.sessionId) runtime.setActiveSessionId(props.sessionId)
  }, [runtime, props.sessionId])

  const teamProjection = projectedTeam && typeof projectedTeam === 'object' ? projectedTeam : undefined
  const enabled = teamProjection
    ? teamProjection.enabled === true || teamProjection.mode?.enabled === true
    : bridge.team.enabled
  const available = teamProjection !== undefined || bridge.team.available
  const locked = addressedChild || listedChild || bridge.isSubagent
  const modelProjection = projectedModel && typeof projectedModel === 'object' ? projectedModel : bridge.modelSelection
  const lastUsed = modelProjection ? modelProjection.lastUsed ?? null : null
  const hasLastUsed = lastUsed !== null && lastUsed !== undefined

  const applyEnabled = useCallback(
    async (next: boolean): Promise<void> => {
      if (!sessionId || locked) return
      setPending(true)
      setErrorText(null)
      try {
        const result = await runtime.setTeamEnabled(sessionId, next)
        if (!result.ok) setErrorText('切换智能体团队协作失败，请稍后重试')
      } catch {
        setErrorText('切换智能体团队协作失败，请稍后重试')
      } finally {
        setPending(false)
      }
    },
    [runtime, sessionId, locked],
  )

  const handleClick = (): void => {
    if (locked || pending || !available) return
    if (enabled) {
      if (hasLastUsed) {
        setConfirmOpen(true)
        return
      }
      void applyEnabled(false)
      return
    }
    void applyEnabled(true)
  }

  const confirmDialog = confirmOpen ? (
    <div
      className="ngp-modal-backdrop"
      data-testid="ngp-team-confirm-backdrop"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) setConfirmOpen(false)
      }}
    >
      <div
        className="ngp-modal ngp-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ngp-team-confirm-title"
        data-testid="ngp-team-confirm"
      >
        <h3 className="ngp-modal-title" id="ngp-team-confirm-title">确认关闭智能体团队协作？</h3>
        <p className="ngp-modal-desc">对话过程中关闭智能体团队协作，将停止共享任务工具和团队协调指令。</p>
        <p className="ngp-modal-warn">关闭后可能影响缓存复用、增加后续 token 用量与开销，并影响当前任务的协作效果。</p>
        {errorText ? <p role="alert" className="ngp-modal-desc">{errorText}</p> : null}
        <div className="ngp-modal-actions">
          <button
            type="button"
            className="ngp-btn"
            data-testid="ngp-team-confirm-cancel"
            disabled={pending}
            onClick={() => setConfirmOpen(false)}
          >
            取消
          </button>
          <button
            type="button"
            className="ngp-btn"
            data-primary="true"
            data-testid="ngp-team-confirm-ok"
            disabled={pending}
            onClick={() => {
              setConfirmOpen(false)
              void applyEnabled(false)
            }}
          >
            确认关闭
          </button>
        </div>
      </div>
    </div>
  ) : null

  const probe = React.createElement(SessionSignalProbe, {
    runtime,
    sessionId: props.sessionId ?? sessionId,
    useSession: props.useSession,
    useProjection: props.useProjection,
    useChat: props.useChat,
  })

  return (
    <>
      {probe}
      {locked ? (
        <span
          className="ngp-team-switch"
          data-testid="ngp-team-switch"
          data-locked="true"
          data-enabled={enabled ? 'true' : 'false'}
          role="button"
          aria-disabled="true"
          aria-label="智能体团队协作：继承团队（子会话只读）"
          title="子会话继承主会话的团队设置"
        >
          <span className="ngp-team-dot" aria-hidden="true" />
          继承团队
          <span className="ngp-team-lock" aria-hidden="true">🔒</span>
        </span>
      ) : (
        <button
          type="button"
          className="ngp-team-switch"
          data-testid="ngp-team-switch"
          data-locked="false"
          data-enabled={enabled ? 'true' : 'false'}
          aria-pressed={enabled}
          aria-busy={pending || undefined}
          disabled={pending || !available}
          title={
            !available
              ? '当前会话不支持智能体团队协作'
              : enabled
                ? '关闭智能体团队协作'
                : '开启智能体团队协作'
          }
          onClick={handleClick}
        >
          <span className="ngp-team-dot" aria-hidden="true" />
          {enabled ? '团队已开启' : '团队协作'}
        </button>
      )}
      {errorText && !confirmOpen ? (
        <span role="alert" style={{ fontSize: 10, opacity: 0.85 }}>{errorText}</span>
      ) : null}
      {confirmDialog
        ? portal
          ? React.createElement(portal, null, confirmDialog)
          : confirmDialog
        : null}
    </>
  )
}
