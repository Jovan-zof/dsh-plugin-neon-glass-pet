import { useEffect, useState, useSyncExternalStore } from 'react'
import type { SlotComponentProps } from '../../shared/types'
import type { Store } from '../runtime/store'

/** 订阅运行时 Store 或 ObservableLike（useSyncExternalStore 兼容）。 */
export function useStore<T>(store: Pick<Store<T>, 'subscribe' | 'getSnapshot'> | { getSnapshot(): T; subscribe(fn: () => void): () => void }): T {
  return useSyncExternalStore(
    listener => store.subscribe(listener),
    () => store.getSnapshot(),
    () => store.getSnapshot(),
  )
}

/** 检测 prefers-reduced-motion；缺失 matchMedia 时返回 false。 */
export function usePrefersReducedMotion(): boolean {
  const query = '(prefers-reduced-motion: reduce)'
  const [reduced, setReduced] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && typeof window.matchMedia === 'function'
        ? window.matchMedia(query).matches === true
        : false
    } catch {
      return false
    }
  })
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return
    let mql: MediaQueryList | null = null
    try {
      mql = window.matchMedia(query)
    } catch {
      return
    }
    if (!mql) return
    const onChange = (): void => {
      setReduced(mql?.matches === true)
    }
    onChange()
    try {
      if (typeof mql.addEventListener === 'function') {
        mql.addEventListener('change', onChange)
        return () => mql?.removeEventListener('change', onChange)
      }
      const legacy = mql as MediaQueryList & { addListener?: (fn: () => void) => void; removeListener?: (fn: () => void) => void }
      legacy.addListener?.(onChange)
      return () => legacy.removeListener?.(onChange)
    } catch {
      return
    }
  }, [])
  return reduced
}

/**
 * 防御性调用 DSH 槽位注入的 selector hook。
 * `useProjection` / `useSession` 等是否存在在同一槽位实例中保持稳定，因此可安全条件调用。
 */
export function useOptionalProjection<T = unknown, R = T>(
  hook: SlotComponentProps['useProjection'],
  key: string,
  selector?: (value: T | undefined) => R,
): R | T | undefined {
  if (typeof hook !== 'function') return undefined
  try {
    if (selector) return hook<T, R>(key, selector as (value: T | undefined) => R)
    return hook<T>(key)
  } catch {
    return undefined
  }
}

export function useOptionalSession<T>(
  hook: SlotComponentProps['useSession'],
  selector: (snapshot: any) => T,
  fallback: T,
): T {
  if (typeof hook !== 'function') return fallback
  try {
    const value = hook<T>(selector)
    return value === undefined ? fallback : value
  } catch {
    return fallback
  }
}

export function useOptionalSessions<T>(
  hook: SlotComponentProps['useSessions'],
  selector: (state: any) => T,
  fallback: T,
): T {
  if (typeof hook !== 'function') return fallback
  try {
    const value = hook<T>(selector)
    return value === undefined ? fallback : value
  } catch {
    return fallback
  }
}

/** 把元素的视口矩形读取为浮层定位基准（防裁剪时常用）。 */
export function rectOfElement(el: Element | null | undefined): { left: number; top: number; right: number; bottom: number; width: number; height: number } | null {
  if (!el || typeof el.getBoundingClientRect !== 'function') return null
  try {
    const r = el.getBoundingClientRect()
    return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height }
  } catch {
    return null
  }
}
