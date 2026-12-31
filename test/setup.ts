import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

/**
 * jsdom 26 缺少 PointerEvent / matchMedia / ResizeObserver，这里提供最小可用的测试替身。
 * 业务代码本身对这些 API 全部做了存在性防御，测试里补齐以便真实触发指针与无障碍事件。
 */

// Node 26 未提供 --localstorage-file 时 jsdom 环境拿不到 window.localStorage，补一个内存实现
if (typeof window !== 'undefined' && !window.localStorage) {
  const store = new Map<string, string>()
  const memoryStorage = {
    getItem: (key: string) => (store.has(key) ? (store.get(key) as string) : null),
    setItem: (key: string, value: string) => {
      store.set(String(key), String(value))
    },
    removeItem: (key: string) => {
      store.delete(String(key))
    },
    clear: () => {
      store.clear()
    },
    key: (index: number) => [...store.keys()][index] ?? null,
    get length() {
      return store.size
    },
  }
  Object.defineProperty(window, 'localStorage', { configurable: true, value: memoryStorage })
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: memoryStorage })
}

if (typeof window !== 'undefined' && typeof window.PointerEvent === 'undefined') {
  class PointerEventPolyfill extends MouseEvent {
    readonly pointerId: number
    readonly pointerType: string
    readonly isPrimary: boolean
    readonly width: number
    readonly height: number
    readonly pressure: number

    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init)
      this.pointerId = typeof init.pointerId === 'number' ? init.pointerId : 1
      this.pointerType = init.pointerType ?? 'mouse'
      this.isPrimary = init.isPrimary ?? true
      this.width = init.width ?? 1
      this.height = init.height ?? 1
      this.pressure = init.pressure ?? 0.5
    }
  }
  ;(window as unknown as { PointerEvent: unknown }).PointerEvent = PointerEventPolyfill
  ;(globalThis as unknown as { PointerEvent: unknown }).PointerEvent = PointerEventPolyfill
}

export interface MockMediaQueryList extends MediaQueryList {
  __setMatches: (matches: boolean) => void
}

interface MatchMediaController {
  matches: Map<string, boolean>
  lists: Map<string, Set<MockMediaQueryList>>
  set: (query: string, matches: boolean) => void
}

declare global {
  // eslint-disable-next-line no-var
  var __matchMediaController: MatchMediaController | undefined
  // eslint-disable-next-line no-var
  var __resizeObservers: MockResizeObserver[] | undefined
}

export class MockResizeObserver {
  static instances: MockResizeObserver[] = []
  targets = new Set<Element>()
  disconnected = false
  callback: ResizeObserverCallback

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback
    MockResizeObserver.instances.push(this)
    if (typeof globalThis !== 'undefined') {
      globalThis.__resizeObservers = MockResizeObserver.instances
    }
  }

  observe(target: Element): void {
    this.targets.add(target)
  }

  unobserve(target: Element): void {
    this.targets.delete(target)
  }

  disconnect(): void {
    this.disconnected = true
    this.targets.clear()
  }

  trigger(): void {
    this.callback([], this as unknown as ResizeObserver)
  }
}

export function installDefaultMatchMedia(): MatchMediaController {
  const matches = new Map<string, boolean>()
  const lists = new Map<string, Set<MockMediaQueryList>>()
  const controller: MatchMediaController = {
    matches,
    lists,
    set(query, value) {
      matches.set(query, value)
      for (const list of lists.get(query) ?? []) {
        list.__setMatches(value)
      }
    },
  }
  window.matchMedia = ((query: string) => {
    const listeners = new Set<(event: MediaQueryListEvent) => void>()
    const list: MockMediaQueryList = {
      media: query,
      get matches() {
        return matches.get(query) === true
      },
      onchange: null,
      addEventListener: ((type: string, listener: EventListenerOrEventListenerObject) => {
        if (type === 'change' && typeof listener === 'function') listeners.add(listener as (e: MediaQueryListEvent) => void)
      }) as MediaQueryList['addEventListener'],
      removeEventListener: ((type: string, listener: EventListenerOrEventListenerObject) => {
        if (type === 'change' && typeof listener === 'function') listeners.delete(listener as (e: MediaQueryListEvent) => void)
      }) as MediaQueryList['removeEventListener'],
      addListener: (listener: (e: MediaQueryListEvent) => void) => {
        listeners.add(listener)
      },
      removeListener: (listener: (e: MediaQueryListEvent) => void) => {
        listeners.delete(listener)
      },
      dispatchEvent: () => true,
      __setMatches(value: boolean) {
        matches.set(query, value)
        for (const listener of [...listeners]) {
          try {
            listener({ matches: value, media: query } as MediaQueryListEvent)
          } catch {
            // ignore
          }
        }
      },
    } as MockMediaQueryList
    let set = lists.get(query)
    if (!set) {
      set = new Set()
      lists.set(query, set)
    }
    set.add(list)
    return list
  }) as unknown as typeof window.matchMedia
  globalThis.__matchMediaController = controller
  return controller
}

installDefaultMatchMedia()
MockResizeObserver.instances = []
;(window as unknown as { ResizeObserver: typeof MockResizeObserver }).ResizeObserver = MockResizeObserver
;(globalThis as unknown as { ResizeObserver: typeof MockResizeObserver }).ResizeObserver = MockResizeObserver

afterEach(() => {
  cleanup()
  try {
    window.localStorage.clear()
  } catch {
    // ignore
  }
  document.body.innerHTML = ''
  document.head.querySelectorAll('style[data-plugin="dsh-plugin-neon-glass-pet"]').forEach(el => el.remove())
  document.documentElement.removeAttribute('data-ngp-material')
  document.documentElement.removeAttribute('data-ngp-scheme')
  document.documentElement.removeAttribute('data-ngp-aurora')
  document.documentElement.removeAttribute('data-ngp-neon-enabled')
  document.documentElement.removeAttribute('data-ngp-neon-tier')
  document.documentElement.removeAttribute('data-ngp-neon-state')
  document.documentElement.removeAttribute('data-ngp-neon-speed')
  const root = document.documentElement
  for (const prop of ['--dsh-neon-color-1', '--dsh-neon-color-2', '--dsh-neon-color-3', '--dsh-neon-color-4', '--dsh-neon-speed', '--dsh-neon-idle-speed', '--dsh-neon-sweep-speed', '--dsh-neon-idle-sweep-speed', '--dsh-neon-glow', '--dsh-neon-opacity']) {
    root.style.removeProperty(prop)
  }
  MockResizeObserver.instances = []
  globalThis.__resizeObservers = undefined
  installDefaultMatchMedia()
})
