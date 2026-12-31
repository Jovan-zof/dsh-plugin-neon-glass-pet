import * as React from 'react'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  GLASS_MATERIAL_OPTIONS,
  PET_SPECIES_OPTIONS,
} from '../../shared/constants'
import type { GlassMaterial, PetSpecies, SlotComponentProps } from '../../shared/types'
import { getAffinityTitle } from '../pet/buddy-interactions'
import { useBodyPortal } from '../runtime/portal'
import type { PluginRuntime } from '../runtime/runtime'
import {
  useOptionalSession,
  useOptionalSessions,
  useStore,
} from './hooks'

export interface SkinHeaderMenuProps extends SlotComponentProps {
  runtime: PluginRuntime
}

const MENU_WIDTH = 268
const MENU_ESTIMATED_HEIGHT = 430

/**
 * 顶栏快捷外观菜单（挂 `conversation.session.header.utilities`，id `neon-glass-pet.header`，order 110）。
 * 提供材质三档、霓虹开关、极光底景、物种切换、Shiny、气泡静音、归位与隐藏/召唤。
 */
export function SkinHeaderMenu(props: SkinHeaderMenuProps): React.ReactElement {
  const { runtime } = props
  const prefs = useStore(runtime.preferences)
  const portal = useBodyPortal(props.useDocumentPortal)
  const [open, setOpen] = useState(false)
  const [position, setPosition] = useState<{ left: number; top: number }>({ left: 12, top: 12 })
  const buttonRef = useRef<HTMLButtonElement | null>(null)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const sessionId = props.sessionId ?? ''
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

  useEffect(() => {
    // 仅主视图顶栏上报 activeSessionId；子会话不覆盖根会话
    if (props.sessionId && !addressedChild && !listedChild) {
      runtime.setActiveSessionId(props.sessionId)
    }
  }, [runtime, props.sessionId, addressedChild, listedChild])

  const placeMenu = useCallback(() => {
    try {
      const rect = buttonRef.current?.getBoundingClientRect()
      const vw = typeof window !== 'undefined' ? window.innerWidth : 1024
      const vh = typeof window !== 'undefined' ? window.innerHeight : 768
      if (!rect) {
        setPosition({ left: 12, top: 12 })
        return
      }
      const left = Math.max(8, Math.min(rect.right - MENU_WIDTH, vw - MENU_WIDTH - 8))
      const preferredTop = rect.bottom + 6
      const top = preferredTop + MENU_ESTIMATED_HEIGHT > vh
        ? Math.max(8, Math.min(rect.top - MENU_ESTIMATED_HEIGHT - 6, vh - 120))
        : preferredTop
      setPosition({ left, top })
    } catch {
      setPosition({ left: 12, top: 12 })
    }
  }, [])

  useEffect(() => {
    if (!open) return
    placeMenu()
    const closeOutside = (event: Event): void => {
      const target = event.target as Node | null
      if (target && buttonRef.current?.contains(target)) return
      if (target && menuRef.current?.contains(target)) return
      setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent): void => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('mousedown', closeOutside)
    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('resize', placeMenu)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('mousedown', closeOutside)
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('resize', placeMenu)
    }
  }, [open, placeMenu])

  const setMaterial = (material: GlassMaterial): void => {
    runtime.preferences.update({ material })
  }
  const setSpecies = (petSpecies: PetSpecies): void => {
    runtime.preferences.update({ petSpecies })
  }

  const menu = open ? (
    <div
      ref={menuRef}
      className="ngp-panel ngp-header-menu"
      data-testid="ngp-header-menu"
      role="menu"
      aria-label="霓虹玻璃宠物外观菜单"
      style={{ left: position.left, top: position.top }}
    >
      <div className="ngp-menu-section">
        <div className="ngp-menu-label">玻璃材质</div>
        <div className="ngp-seg">
          {GLASS_MATERIAL_OPTIONS.map(option => (
            <button
              key={option.value}
              type="button"
              className="ngp-seg-btn"
              data-testid={`ngp-material-${option.value}`}
              aria-pressed={prefs.material === option.value}
              title={option.description}
              onClick={() => setMaterial(option.value)}
            >
              {option.shortLabel}
            </button>
          ))}
        </div>
      </div>

      <div className="ngp-menu-section">
        <div className="ngp-menu-label">霓虹与氛围</div>
        <div className="ngp-seg">
          <button
            type="button"
            className="ngp-seg-btn"
            data-testid="ngp-toggle-neon"
            aria-pressed={prefs.neonEnabled}
            onClick={() => runtime.preferences.update({ neonEnabled: !prefs.neonEnabled })}
          >
            霓虹 {prefs.neonEnabled ? '开' : '关'}
          </button>
          <button
            type="button"
            className="ngp-seg-btn"
            data-testid="ngp-toggle-aurora"
            aria-pressed={prefs.auroraEnabled}
            onClick={() => runtime.preferences.update({ auroraEnabled: !prefs.auroraEnabled })}
          >
            极光 {prefs.auroraEnabled ? '开' : '关'}
          </button>
        </div>
      </div>

      <div className="ngp-menu-section">
        <div className="ngp-menu-label">宠物物种</div>
        <div className="ngp-seg">
          {PET_SPECIES_OPTIONS.map(option => (
            <button
              key={option.value}
              type="button"
              className="ngp-seg-btn"
              data-testid={`ngp-species-${option.value}`}
              aria-pressed={prefs.petSpecies === option.value}
              onClick={() => setSpecies(option.value)}
            >
              {option.label.replace('像素', '')}
            </button>
          ))}
        </div>
      </div>

      <div className="ngp-menu-section">
        <div className="ngp-menu-label">宠物外观</div>
        <div className="ngp-seg">
          <button
            type="button"
            className="ngp-seg-btn"
            data-testid="ngp-toggle-shiny"
            aria-pressed={prefs.shiny}
            onClick={() => runtime.preferences.update({ shiny: !prefs.shiny })}
          >
            {prefs.shiny ? '✨ Shiny 已开' : '✨ Shiny 异色'}
          </button>
          <button
            type="button"
            className="ngp-seg-btn"
            data-testid="ngp-toggle-mute"
            aria-pressed={prefs.muteBubbles}
            onClick={() => runtime.preferences.update({ muteBubbles: !prefs.muteBubbles })}
          >
            {prefs.muteBubbles ? '🔇 气泡已静音' : '🔊 气泡静音'}
          </button>
        </div>
        <div style={{ fontSize: 10.5, opacity: 0.72, padding: '4px 2px 0' }}>
          {getAffinityTitle(prefs.affinity)} · 好感 {prefs.affinity} · 小鱼干 {prefs.treats}
        </div>
      </div>

      <div className="ngp-menu-section">
        <button
          type="button"
          className="ngp-menu-action"
          data-testid="ngp-reset-placement"
          onClick={() => {
            runtime.resetPlacement()
            setOpen(false)
          }}
        >
          <span>归位到对话框</span>
          <span aria-hidden="true">⌂</span>
        </button>
        <button
          type="button"
          className="ngp-menu-action"
          data-testid="ngp-toggle-pet"
          aria-pressed={!prefs.petEnabled}
          onClick={() => runtime.preferences.update({ petEnabled: !prefs.petEnabled })}
        >
          <span>{prefs.petEnabled ? '隐藏宠物' : '召唤宠物'}</span>
          <span aria-hidden="true">{prefs.petEnabled ? '🙈' : '✨'}</span>
        </button>
      </div>
    </div>
  ) : null

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="ngp-header-btn"
        data-testid="ngp-header-menu-button"
        aria-haspopup="menu"
        aria-expanded={open}
        title="霓虹玻璃皮肤与像素宠物"
        onClick={() => setOpen(value => !value)}
      >
        <span aria-hidden="true">🐳</span>
        外观
      </button>
      {menu
        ? portal
          ? React.createElement(portal, null, menu)
          : menu
        : null}
    </>
  )
}
