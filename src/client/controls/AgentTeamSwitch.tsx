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

export interface AgentTeamSwitchProps extends SlotComponentProps {
  runtime: PluginRuntime
}

/**
 * 智能体团队协作开关（挂 `conversation.input.left`，id `neon-glass-pet.team-switch`，order 210）。
 *
 * - 读取 `useProjection('agentTeam')`；开启/关闭经动态注入的 `remote:agentTeams` 命名空间调用
 *   `setEnabled(sessionId, enabled)` 并同步 `configForms.get('agent-team').set('defaultEnabled', enabled)`；
 * - 真实 DSH 中访问 `remote.agentTeams` 需要 fiber 显式 inject `remote:agentTeams`（见 SessionBridge）；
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

  const isActiveSession = !props.sessionId || props.sessionId === bridge.activeSessionId
  const hasProjectionHook = typeof props.useProjection === 'function'

  useEffect(() => {
    // 仅主视图组件上报 activeSessionId；子代理/侧栏子会话不覆盖根会话
    if (props.sessionId && !addressedChild && !listedChild) {
      runtime.setActiveSessionId(props.sessionId)
    }
  }, [runtime, props.sessionId, addressedChild, listedChild])

  const teamProjection = projectedTeam && typeof projectedTeam === 'object' ? projectedTeam : undefined
  const bridgeTeam = isActiveSession ? bridge.team : undefined
  const enabled = teamProjection
    ? teamProjection.enabled === true || teamProjection.mode?.enabled === true
    : bridgeTeam?.enabled === true
  const available = teamProjection !== undefined || bridgeTeam?.available === true
  // 仅在当前会话即主视图会话时才参考全局 bridge.isSubagent，避免侧栏子会话误锁根 Team 开关
  const locked = addressedChild || listedChild || (isActiveSession && bridge.isSubagent)
  const bridgeModelProjection = isActiveSession ? bridge.modelSelection : null
  // 对齐 DSH TeamModeToggle：modelSelection 投影尚未加载时禁用开关，避免无确认直接关闭
  const modelSelectionKnown = hasProjectionHook
    ? projectedModel !== undefined && projectedModel !== null
    : bridgeModelProjection !== null && bridgeModelProjection !== undefined
  const modelProjection =
    (projectedModel && typeof projectedModel === 'object' ? projectedModel : null) ?? bridgeModelProjection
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
        else if (result.defaultSaveFailed) setErrorText('当前会话已切换，但未能保存团队默认设置')
      } catch {
        setErrorText('切换智能体团队协作失败，请稍后重试')
      } finally {
        setPending(false)
      }
    },
    [runtime, sessionId, locked],
  )

  const handleClick = (): void => {
    if (locked || pending || !available || !modelSelectionKnown) return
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

  useEffect(() => {
    if (!enabled || locked || !modelSelectionKnown) setConfirmOpen(false)
  }, [enabled, locked, modelSelectionKnown])

  const confirmDialog = confirmOpen && enabled && !locked && modelSelectionKnown ? (
    <div
      className="ngp-modal-backdrop"
      data-testid="ngp-team-confirm-backdrop"
      onPointerDown={(event) => {
        if (event.target === event.currentTarget) setConfirmOpen(false)
      }}
    >
      <div
        className="ngp-modal"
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

  return (
    <>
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
          data-model-known={modelSelectionKnown ? 'true' : 'false'}
          disabled={pending || !available || !modelSelectionKnown}
          title={
            !available
              ? '当前会话不支持智能体团队协作'
              : !modelSelectionKnown
                ? '模型选择信息加载中…'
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
        <span className="ngp-inline-error" role="alert" data-testid="ngp-team-error">
          {errorText}
        </span>
      ) : null}
      {confirmDialog
        ? portal
          ? React.createElement(portal, null, confirmDialog)
          : confirmDialog
        : null}
    </>
  )
}
