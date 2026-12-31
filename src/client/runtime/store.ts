/** 极简可订阅快照 store（useSyncExternalStore 兼容）与统一计时器登记表。 */

export class Store<T> {
  private value: T
  private listeners = new Set<() => void>()

  constructor(initial: T) {
    this.value = initial
  }

  getSnapshot = (): T => this.value

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  set(next: T | ((prev: T) => T)): void {
    const value = typeof next === 'function' ? (next as (prev: T) => T)(this.value) : next
    if (Object.is(value, this.value)) return
    this.value = value
    for (const listener of [...this.listeners]) {
      try {
        listener()
      } catch {
        // 单个订阅者异常不影响其他订阅者
      }
    }
  }

  /** 直接通知订阅者（内部状态被可变对象原地更新时使用）。 */
  notify(): void {
    for (const listener of [...this.listeners]) {
      try {
        listener()
      } catch {
        // ignore
      }
    }
  }
}

/** 登记 Runtime 创建的全部定时器，dispose 时统一清理，保证零残留。 */
export class TimerRegistry {
  private timeouts = new Set<ReturnType<typeof setTimeout>>()
  private intervals = new Set<ReturnType<typeof setInterval>>()

  setTimeout(fn: () => void, ms: number): ReturnType<typeof setTimeout> {
    const handle = setTimeout(() => {
      this.timeouts.delete(handle)
      try {
        fn()
      } catch {
        // 回调异常不泄漏句柄
      }
    }, Math.max(0, ms))
    this.timeouts.add(handle)
    return handle
  }

  clearTimeout(handle: ReturnType<typeof setTimeout> | null | undefined): void {
    if (!handle) return
    this.timeouts.delete(handle)
    clearTimeout(handle)
  }

  setInterval(fn: () => void, ms: number): ReturnType<typeof setInterval> {
    const handle = setInterval(() => {
      try {
        fn()
      } catch {
        // ignore
      }
    }, Math.max(1, ms))
    this.intervals.add(handle)
    return handle
  }

  clearInterval(handle: ReturnType<typeof setInterval> | null | undefined): void {
    if (!handle) return
    this.intervals.delete(handle)
    clearInterval(handle)
  }

  get activeCount(): number {
    return this.timeouts.size + this.intervals.size
  }

  clearAll(): void {
    for (const handle of this.timeouts) clearTimeout(handle)
    for (const handle of this.intervals) clearInterval(handle)
    this.timeouts.clear()
    this.intervals.clear()
  }
}
