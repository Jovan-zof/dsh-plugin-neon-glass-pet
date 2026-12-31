import type { DshClientContext } from '../../shared/types'

function safeGet<T>(ctx: DshClientContext | undefined, name: string): T | undefined {
  try {
    return ctx?.get?.<T>(name)
  } catch {
    return undefined
  }
}

interface InjectFiberLike {
  dispose?: () => unknown
}

function rememberInjectHandle(fiber: unknown, current: InjectFiberLike | null): InjectFiberLike | null {
  if (fiber && typeof (fiber as InjectFiberLike).dispose === 'function') {
    return fiber as InjectFiberLike
  }
  if (typeof fiber === 'function') return { dispose: fiber as () => unknown }
  return current
}

function disposeHandle(handle: InjectFiberLike | null): void {
  if (!handle || typeof handle.dispose !== 'function') return
  try {
    const result = handle.dispose()
    if (result && typeof (result as Promise<unknown>).catch === 'function') {
      ;(result as Promise<unknown>).catch(() => {})
    }
  } catch {
    // ignore
  }
}

/** 包装一次性清理函数：无论由外层 disposer 还是 Cordis fiber 卸载触发，绑定清理只执行一次。 */
function onceCleanup(fn: () => void): () => void {
  let ran = false
  return () => {
    if (ran) return
    ran = true
    fn()
  }
}

/**
 * 动态绑定可选 DSH 服务。
 *
 * - 真实 DSH：`ctx.inject([serviceName], scope => { ...; return disposer })` 会等到该服务可用时执行回调，
 *   并在服务变化/卸载时先执行回调返回的 disposer 再按需重跑（`ctx.inject` 等价于
 *   `ctx.plugin({ inject, apply })`，返回值是被 Cordis 收集的 disposer）。
 * - 最小测试桩（没有 `ctx.inject`）：退化为同步 `ctx.get(serviceName)`，行为与旧实现一致。
 *
 * @returns 释放函数（幂等）：清理当前绑定并停止等待服务。
 */
export function bindOptionalService<T>(
  ctx: DshClientContext,
  serviceName: string,
  onBind: (service: T, scope: DshClientContext) => (() => void) | void,
  resolveFallback?: (ctx: DshClientContext) => T | undefined,
): () => void {
  let disposed = false
  let cleanup: (() => void) | null = null
  let injectHandle: InjectFiberLike | null = null

  const runCleanup = (): void => {
    const fn = cleanup
    cleanup = null
    if (!fn) return
    try {
      fn()
    } catch {
      // ignore
    }
  }

  const safeInvoke = (service: T | undefined, scope: DshClientContext): void => {
    if (disposed || service === undefined || service === null) return
    runCleanup()
    try {
      const result = onBind(service, scope)
      if (typeof result === 'function') cleanup = onceCleanup(result)
    } catch {
      cleanup = null
    }
  }

  if (typeof ctx.inject === 'function') {
    try {
      const fiber = ctx.inject([serviceName], (scope: DshClientContext) => {
        if (disposed) return undefined
        const resolved = safeGet<T>(scope, serviceName) ?? resolveFallback?.(scope)
        if (resolved === undefined || resolved === null) return undefined
        try {
          const result = onBind(resolved, scope ?? ctx)
          if (typeof result !== 'function') return undefined
          const once = onceCleanup(result)
          cleanup = once
          return once
        } catch {
          cleanup = null
          return undefined
        }
      })
      injectHandle = rememberInjectHandle(fiber, injectHandle)
    } catch {
      // 某些最小桩的 inject 可能抛错：退回同步读取
      const resolved = resolveFallback ? resolveFallback(ctx) : safeGet<T>(ctx, serviceName)
      safeInvoke(resolved, ctx)
    }
  } else {
    const resolved = resolveFallback ? resolveFallback(ctx) : safeGet<T>(ctx, serviceName)
    safeInvoke(resolved, ctx)
  }

  return () => {
    if (disposed) return
    disposed = true
    runCleanup()
    const handle = injectHandle
    injectHandle = null
    disposeHandle(handle)
  }
}

/**
 * 解析 `remote:<namespace>` 关联服务。
 *
 * 真实 DSH 中 `remote.agentTeams` 等属性是 Cordis 关联属性：访问会走 `locate(fiber, 'remote:agentTeams')`，
 * 要求当前插件 fiber 的 inject 声明了 `remote:agentTeams`，否则抛
 * `cannot get property "remote:agentTeams" without inject`。
 * 因此在 inject 回调的 scope 上优先直接 `scope.get('remote:<namespace>')`（不依赖代理追踪），
 * 再退到 `scope.remote.<namespace>` 与 `scope['remote:<namespace>']`，全部包在 try/catch 内。
 */
export function resolveRemoteNamespace<T extends object>(
  scope: DshClientContext,
  serviceName: string,
): T | undefined {
  const direct = safeGet<T>(scope, serviceName)
  if (direct !== undefined && direct !== null) return direct
  try {
    const viaKey = (scope as unknown as Record<string, unknown>)[serviceName]
    if (viaKey !== undefined && viaKey !== null) return viaKey as T
  } catch {
    // ignore
  }
  if (serviceName.startsWith('remote:')) {
    const key = serviceName.slice('remote:'.length)
    try {
      const remote = safeGet<Record<string, unknown>>(scope, 'remote')
      const ns = remote?.[key]
      if (ns !== undefined && ns !== null) return ns as T
    } catch {
      // ignore
    }
  }
  return undefined
}

/**
 * 动态绑定 `remote:<namespace>` 命名空间服务（如 `remote:agentTeams`、`remote:session`、`remote:subagents`）。
 *
 * - 真实 DSH：`ctx.inject(['remote', 'remote:<ns>'], scope => ...)`，等命名空间服务可用后回调；
 *   回调返回值作为 disposer，在服务卸载/释放时清理。
 * - 无 `ctx.inject` 的测试最小桩：同步尝试 `ctx.get('remote:<ns>')` 或 `ctx.remote.<ns>`。
 *
 * @returns 释放函数（幂等）。
 */
export function bindRemoteNamespace<T extends object>(
  ctx: DshClientContext,
  serviceName: string,
  onBind: (namespace: T) => (() => void) | void,
): () => void {
  let disposed = false
  let cleanup: (() => void) | null = null
  let injectHandle: InjectFiberLike | null = null

  const runCleanup = (): void => {
    const fn = cleanup
    cleanup = null
    if (!fn) return
    try {
      fn()
    } catch {
      // ignore
    }
  }

  /** 绑定一次；返回一次性清理函数（由 scope/fiber 或外层释放函数任一触发）。 */
  const run = (ns: T | undefined): (() => void) | undefined => {
    if (disposed || !ns) return undefined
    runCleanup()
    try {
      const result = onBind(ns)
      if (typeof result !== 'function') return undefined
      const once = onceCleanup(result)
      cleanup = once
      return once
    } catch {
      cleanup = null
      return undefined
    }
  }

  if (typeof ctx.inject === 'function') {
    try {
      const fiber = ctx.inject(['remote', serviceName], (scope: DshClientContext) => {
        if (disposed) return undefined
        const ns = resolveRemoteNamespace<T>(scope ?? ctx, serviceName)
        return run(ns)
      })
      injectHandle = rememberInjectHandle(fiber, injectHandle)
    } catch {
      // 最小桩 inject 抛错：退回同步读取
      run(resolveRemoteNamespace<T>(ctx, serviceName))
    }
  } else {
    run(resolveRemoteNamespace<T>(ctx, serviceName))
  }

  return () => {
    if (disposed) return
    disposed = true
    runCleanup()
    const handle = injectHandle
    injectHandle = null
    disposeHandle(handle)
  }
}
