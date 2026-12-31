import * as React from 'react'
import { createPortal } from 'react-dom'
import { act } from '@testing-library/react'
import { vi } from 'vitest'
import { apply, getPluginRuntime } from '../src/client/plugin'
import type { PluginRuntime } from '../src/client/runtime/runtime'
import type {
  ComposerRect,
  DshClientContext,
  SlotComponentProps,
  SlotEntryDefinition,
} from '../src/shared/types'

export interface RegisteredSlot {
  slotName: string
  options: SlotEntryDefinition & { name: string }
  Component: React.ComponentType<SlotComponentProps>
  disposed: boolean
  dispose: () => void
}

/** 模拟 DSH 客户端 Cordis Context：effect、事件、服务表与 list 型槽位注册。 */
export class MockCtx implements DshClientContext {
  [key: string]: unknown
  readonly services = new Map<string, unknown>()
  readonly slots: {
    registrations: RegisteredSlot[]
    register: (entry: { name: string } & SlotEntryDefinition, component: React.ComponentType<SlotComponentProps>) => () => void
    inject: (slotName: string, callback: () => unknown) => () => void
  }
  private cleanups: Array<() => void> = []
  private listeners = new Map<string, Set<(...args: unknown[]) => void>>()
  disposed = false

  constructor() {
    const registrations: RegisteredSlot[] = []
    const register = (
      entry: { name: string } & SlotEntryDefinition,
      Component: React.ComponentType<SlotComponentProps>,
    ): (() => void) => {
      const record: RegisteredSlot = {
        slotName: entry.name,
        options: entry,
        Component,
        disposed: false,
        dispose: () => {
          record.disposed = true
          const index = registrations.indexOf(record)
          if (index >= 0) registrations.splice(index, 1)
        },
      }
      registrations.push(record)
      return record.dispose
    }
    const inject = (slotName: string, callback: () => unknown): (() => void) => {
      void slotName
      const result = callback()
      const disposers: Array<() => void> = []
      if (typeof result === 'function') {
        disposers.push(result as () => void)
      } else if (result && typeof (result as Iterable<unknown>)[Symbol.iterator] === 'function') {
        for (const item of result as Iterable<unknown>) {
          if (typeof item === 'function') disposers.push(item as () => void)
        }
      }
      return () => {
        for (const dispose of disposers) {
          try {
            dispose()
          } catch {
            // ignore
          }
        }
      }
    }
    this.slots = { registrations, register, inject }
  }

  effect = (fn: () => (() => void) | void): (() => void) => {
    if (this.disposed) return () => {}
    const cleanup = fn()
    if (typeof cleanup === 'function') this.cleanups.push(cleanup)
    return () => {
      if (typeof cleanup === 'function') cleanup()
    }
  }

  on = (event: string, listener: (...args: unknown[]) => void): (() => void) => {
    let set = this.listeners.get(event)
    if (!set) {
      set = new Set()
      this.listeners.set(event, set)
    }
    set.add(listener)
    return () => {
      set?.delete(listener)
    }
  }

  emit(event: string, ...args: unknown[]): void {
    for (const listener of [...(this.listeners.get(event) ?? [])]) {
      listener(...args)
    }
  }

  get<T = unknown>(name: string): T | undefined {
    return this.services.get(name) as T | undefined
  }

  setService(name: string, value: unknown): void {
    this.services.set(name, value)
  }

  findSlot(slotName: string, id?: string): RegisteredSlot | undefined {
    return this.slots.registrations.find(
      record => record.slotName === slotName && (id === undefined || record.options.id === id),
    )
  }

  /** 仅执行已登记的 effect cleanup；槽位 disposer 的清理也由 effect 负责，便于验证零残留。 */
  dispose(): void {
    if (this.disposed) return
    this.disposed = true
    for (const cleanup of this.cleanups.splice(0).reverse()) {
      try {
        cleanup()
      } catch {
        // ignore
      }
    }
    this.listeners.clear()
  }
}

interface InjectEntry {
  names: string[]
  callback: (scope: DshClientContext) => (() => void) | void
  cleanups: Array<() => void>
  active: boolean
  disposed: boolean
}

/**
 * 带动态 `ctx.inject([service], scope => cleanup)` 语义的 MockCtx（镜像 Cordis Fiber）：
 * 服务先到先运行；后挂载时自动补跑；服务被移除时执行 cleanup 并等待重新绑定。
 */
export class DynamicMockCtx extends MockCtx {
  private injectEntries: InjectEntry[] = []

  setService(name: string, value: unknown): void {
    super.setService(name, value)
    this.syncInjections()
  }

  removeService(name: string): void {
    this.services.delete(name)
    this.syncInjections()
  }

  inject = (
    deps: string[] | Record<string, unknown>,
    callback: (scope: DshClientContext) => (() => void) | void,
  ): (() => void) => {
    const names = Array.isArray(deps) ? deps.map(String) : Object.keys(deps ?? {})
    const entry: InjectEntry = { names, callback, cleanups: [], active: false, disposed: false }
    this.injectEntries.push(entry)
    this.runEntry(entry)
    return () => {
      this.disposeEntry(entry)
      entry.disposed = true
      this.injectEntries = this.injectEntries.filter(item => item !== entry)
    }
  }

  dispose(): void {
    // 先执行插件自身 effect cleanup（runtime.dispose → bridge.dispose），再清理注入 scope，
    // 与真实 Cordis 卸载顺序一致（避免在插件已释放后再次通知订阅者）。
    super.dispose()
    for (const entry of this.injectEntries) this.disposeEntry(entry)
    this.injectEntries = []
  }

  private syncInjections(): void {
    for (const entry of [...this.injectEntries]) {
      if (entry.disposed) continue
      const ready = entry.names.every(name => this.services.has(name) && this.services.get(name) !== undefined)
      if (entry.active && !ready) this.disposeEntry(entry)
      else if (!entry.active && ready) this.runEntry(entry)
    }
  }

  private runEntry(entry: InjectEntry): void {
    if (entry.disposed || entry.active) return
    if (!entry.names.every(name => this.services.has(name) && this.services.get(name) !== undefined)) return
    entry.active = true
    const owner = this
    const scope: DshClientContext = {
      get<T = unknown>(name: string): T | undefined {
        return owner.get<T>(name)
      },
      effect(fn: () => (() => void) | void): () => void {
        const cleanup = fn()
        if (typeof cleanup === 'function') entry.cleanups.push(cleanup)
        return () => {
          if (typeof cleanup === 'function') cleanup()
        }
      },
      on(event: string, listener: (...args: unknown[]) => void): () => void {
        return owner.on(event, listener)
      },
      slots: this.slots,
    }
    // 模拟真实 Cordis：注入 scope 上的 `remote.<ns>` 关联属性仅在对应 `remote:<ns>` 服务存在时可解析；
    // 未 inject 的原始 remote 服务上的同名属性访问会抛错（由测试里的 throwing remote 提供）。
    const baseRemote = owner.services.get('remote')
    if (baseRemote && typeof baseRemote === 'object') {
      const injectedKeys = new Set(entry.names)
      Object.defineProperty(scope, 'remote', {
        configurable: true,
        enumerable: true,
        get() {
          return new Proxy(baseRemote as object, {
            get(target, prop, receiver) {
              if (typeof prop === 'string' && injectedKeys.has(`remote:${prop}`)) {
                return owner.services.get(`remote:${prop}`)
              }
              return Reflect.get(target, prop, receiver)
            },
          })
        },
      })
    }
    try {
      const result = entry.callback(scope)
      if (typeof result === 'function') entry.cleanups.push(result)
    } catch {
      // 回调异常不影响其余绑定
    }
  }

  private disposeEntry(entry: InjectEntry): void {
    if (!entry.active) return
    entry.active = false
    for (const cleanup of entry.cleanups.splice(0).reverse()) {
      try {
        cleanup()
      } catch {
        // ignore
      }
    }
  }
}

/** 稳定 Portal 组件（等价于 DSH useDocumentPortal 的 document.body Portal 行为）。 */
export const TestPortal: React.ComponentType<{ children?: React.ReactNode }> = ({ children }) =>
  createPortal(children ?? null, document.body)

export function standardProps(overrides: Partial<SlotComponentProps> = {}): SlotComponentProps {
  return {
    sessionId: 's1',
    useDocumentPortal: () => TestPortal,
    ...overrides,
  }
}

export interface Harness {
  ctx: MockCtx
  runtime: PluginRuntime
  setService: (name: string, value: unknown) => void
  removeService: (name: string) => void
  component: (slotName: string, id?: string) => React.ComponentType<SlotComponentProps>
}

export function createHarness(options: {
  services?: Record<string, unknown>
  beforeApply?: () => void
  applyNow?: boolean
  dynamicInject?: boolean
} = {}): Harness {
  const ctx: MockCtx = options.dynamicInject ? new DynamicMockCtx() : new MockCtx()
  for (const [name, value] of Object.entries(options.services ?? {})) {
    ctx.setService(name, value)
  }
  options.beforeApply?.()
  if (options.applyNow !== false) {
    apply(ctx)
  }
  const runtime = getPluginRuntime(ctx)
  return {
    ctx,
    runtime: runtime as PluginRuntime,
    setService(name: string, value: unknown) {
      ctx.setService(name, value)
    },
    removeService(name: string) {
      if (ctx instanceof DynamicMockCtx) ctx.removeService(name)
      else ctx.services.delete(name)
    },
    component(slotName: string, id?: string) {
      const record = ctx.findSlot(slotName, id)
      if (!record) throw new Error(`slot not registered: ${slotName}${id ? ` / ${id}` : ''}`)
      return record.Component
    },
  }
}

export function setViewport(width: number, height: number): void {
  Object.defineProperty(window, 'innerWidth', { configurable: true, writable: true, value: width })
  Object.defineProperty(window, 'innerHeight', { configurable: true, writable: true, value: height })
  window.dispatchEvent(new Event('resize'))
}

export interface ComposerCardMock {
  el: HTMLDivElement
  setRect: (rect: ComposerRect) => void
  remove: () => void
}

export function makeRect(left: number, top: number, width: number, height: number): ComposerRect {
  return { left, top, width, height, right: left + width, bottom: top + height }
}

export function createComposerCard(rect: ComposerRect, sessionId = 's1'): ComposerCardMock {
  const el = document.createElement('div')
  el.setAttribute('data-composer-card', '')
  el.setAttribute('data-composer-session', sessionId)
  let current = { ...rect }
  el.getBoundingClientRect = () =>
    ({
      ...current,
      x: current.left,
      y: current.top,
      toJSON: () => ({}),
    }) as DOMRect
  document.body.appendChild(el)
  return {
    el,
    setRect(next: ComposerRect) {
      current = { ...next }
    },
    remove() {
      el.remove()
    },
  }
}

export async function flush(): Promise<void> {
  await act(async () => {
    // 多轮微任务冲刷，确保多层 await 链（runtime → 命名空间服务 → 组件状态）在 act 内完成
    for (let i = 0; i < 8; i += 1) await Promise.resolve()
  })
}

export function advance(ms: number): void {
  act(() => {
    vi.advanceTimersByTime(ms)
  })
}

/** 读取 localStorage 中持久化的偏好。 */
export function storedPreferences(): Record<string, unknown> | null {
  const raw = window.localStorage.getItem('dsh-ngp:preferences:v1')
  return raw ? (JSON.parse(raw) as Record<string, unknown>) : null
}

/** 派发指针拖拽序列（基于 PointerEvent polyfill）。 */
export function pointerDown(el: Element, x: number, y: number, pointerId = 1): void {
  act(() => {
    el.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId, button: 0 }))
  })
}

export function pointerMove(el: Element, x: number, y: number, pointerId = 1): void {
  act(() => {
    el.dispatchEvent(new PointerEvent('pointermove', { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId, button: 0 }))
  })
}

export function pointerUp(el: Element, x: number, y: number, pointerId = 1): void {
  act(() => {
    el.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, cancelable: true, clientX: x, clientY: y, pointerId, button: 0 }))
  })
}

/** 构建可观察 store 替身（getSnapshot/subscribe/set）。 */
export function createObservable<T>(initial: T) {
  let value = initial
  const listeners = new Set<() => void>()
  return {
    getSnapshot: () => value,
    subscribe: (listener: () => void) => {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
    set(next: T | ((prev: T) => T)) {
      value = typeof next === 'function' ? (next as (prev: T) => T)(value) : next
      for (const listener of [...listeners]) listener()
    },
    listenerCount: () => listeners.size,
  }
}
