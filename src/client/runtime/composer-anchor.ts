import type { ComposerRect } from '../../shared/types'
import { Store } from './store'

/** DSH 内置输入框卡片的稳定 DOM 标记（见 ui-conversation InputBar.tsx）。 */
export const COMPOSER_CARD_SELECTOR = '[data-composer-card]'
export const COMPOSER_SESSION_ATTR = 'data-composer-session'

function readRect(el: HTMLElement): ComposerRect {
  const raw = el.getBoundingClientRect()
  const left = Math.round(raw.left)
  const top = Math.round(raw.top)
  const width = Math.round(raw.width)
  const height = Math.round(raw.height)
  const right = Math.round(raw.right || left + width)
  const bottom = Math.round(raw.bottom || top + height)
  return { left, top, right, bottom, width, height }
}

function sameRect(a: ComposerRect | null, b: ComposerRect | null): boolean {
  if (a === b) return true
  if (!a || !b) return false
  return (
    Math.abs(a.left - b.left) < 0.5 &&
    Math.abs(a.top - b.top) < 0.5 &&
    Math.abs(a.right - b.right) < 0.5 &&
    Math.abs(a.bottom - b.bottom) < 0.5 &&
    Math.abs(a.width - b.width) < 0.5 &&
    Math.abs(a.height - b.height) < 0.5
  )
}

/**
 * 常驻输入框矩形追踪器。
 *
 * - 通过 DSH 稳定属性 `[data-composer-card]` 定位输入框卡片，兼容空白 Hero 新会话页与活跃对话页；
 * - ResizeObserver 追踪输入框增高/缩放，MutationObserver 追踪 Hero↔对话切换导致的节点替换；
 * - 找不到节点时保留上一次测量值，避免挂载瞬间宠物"消失"或跳位；
 * - 全部 observer / 监听器在 dispose 时移除。
 */
export class ComposerAnchorTracker {
  readonly store: Store<ComposerRect | null> = new Store<ComposerRect | null>(null)

  private element: HTMLElement | null = null
  private resizeObserver: ResizeObserver | null = null
  private mutationObserver: MutationObserver | null = null
  private disposed = false
  private scheduled = false
  private cleanups: Array<() => void> = []

  constructor(
    private readonly getPreferredSessionId: () => string | null = () => null,
    private readonly win: Window | undefined = typeof window !== 'undefined' ? window : undefined,
    private readonly doc: Document | undefined = typeof document !== 'undefined' ? document : undefined,
  ) {}

  start(): void {
    if (this.disposed) return
    this.refresh()
    const win = this.win
    const doc = this.doc

    if (win && typeof win.addEventListener === 'function') {
      const onViewportChange = (): void => {
        this.scheduleMeasure()
      }
      win.addEventListener('resize', onViewportChange, { passive: true })
      win.addEventListener('scroll', onViewportChange, { passive: true, capture: true })
      this.cleanups.push(() => {
        win.removeEventListener('resize', onViewportChange)
        win.removeEventListener('scroll', onViewportChange, true)
      })
    }

    if (doc && typeof MutationObserver === 'function') {
      const target = doc.body ?? doc.documentElement
      if (target) {
        try {
          this.mutationObserver = new MutationObserver(() => {
            this.scheduleMeasure()
          })
          this.mutationObserver.observe(target, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: [COMPOSER_SESSION_ATTR, 'data-composer-card', 'class'],
          })
          this.cleanups.push(() => {
            this.mutationObserver?.disconnect()
            this.mutationObserver = null
          })
        } catch {
          this.mutationObserver = null
        }
      }
    }
  }

  subscribe = (listener: () => void): (() => void) => this.store.subscribe(listener)

  getRect(): ComposerRect | null {
    return this.store.getSnapshot()
  }

  /** 立即重新定位并测量输入框（同步）。 */
  refresh(): ComposerRect | null {
    if (this.disposed) return this.store.getSnapshot()
    const el = this.findComposerElement()
    if (el !== this.element) {
      this.detachResizeObserver()
      this.element = el
      this.attachResizeObserver(el)
      if (el && typeof el.addEventListener === 'function') {
        // 监听元素自身属性变化（极少数依赖实现不冒泡到 body 的场景）
      }
    }
    if (!el) {
      // 保留上一次测量值，防止 Hero↔对话切换时闪烁/消失
      return this.store.getSnapshot()
    }
    const next = readRect(el)
    if (!sameRect(this.store.getSnapshot(), next)) {
      this.store.set(next)
    }
    return next
  }

  dispose(): void {
    if (this.disposed) return
    this.disposed = true
    this.detachResizeObserver()
    for (const cleanup of this.cleanups.splice(0)) {
      try {
        cleanup()
      } catch {
        // ignore
      }
    }
    this.mutationObserver = null
    this.element = null
  }

  private scheduleMeasure(): void {
    if (this.disposed || this.scheduled) return
    this.scheduled = true
    queueMicrotask(() => {
      this.scheduled = false
      if (this.disposed) return
      this.refresh()
    })
  }

  private attachResizeObserver(el: HTMLElement | null): void {
    if (!el || typeof ResizeObserver !== 'function') return
    try {
      const observer = new ResizeObserver(() => {
        if (this.disposed || this.element !== el) return
        this.refresh()
      })
      observer.observe(el)
      this.resizeObserver = observer
    } catch {
      this.resizeObserver = null
    }
  }

  private detachResizeObserver(): void {
    if (!this.resizeObserver) return
    try {
      this.resizeObserver.disconnect()
    } catch {
      // ignore
    }
    this.resizeObserver = null
  }

  private findComposerElement(): HTMLElement | null {
    const doc = this.doc
    if (!doc || typeof doc.querySelectorAll !== 'function') return null
    let candidates: HTMLElement[] = []
    try {
      candidates = Array.from(doc.querySelectorAll<HTMLElement>(COMPOSER_CARD_SELECTOR))
    } catch {
      return null
    }
    if (candidates.length === 0) return null
    const sessionId = this.getPreferredSessionId()
    if (sessionId) {
      const matched = candidates.find(el => el.getAttribute(COMPOSER_SESSION_ATTR) === sessionId)
      if (matched) return matched
    }
    const sized = candidates.filter((el) => {
      const rect = el.getBoundingClientRect()
      return rect.width > 0 && rect.height > 0
    })
    return sized[sized.length - 1] ?? candidates[candidates.length - 1] ?? null
  }
}
