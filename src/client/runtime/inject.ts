import type { DshClientContext } from '../../shared/types'

function safeGet<T>(ctx: DshClientContext | undefined, name: string): T | undefined {
  try {
    return ctx?.get?.<T>(name)
  } catch {
    return undefined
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
  let injectHandle: { dispose?: () => unknown } | null = null

  const safeInvoke = (service: T | undefined, scope: DshClientContext): void => {
    if (disposed || service === undefined || service === null) return
    try {
      cleanup?.()
    } catch {
      // ignore
    }
    cleanup = null
    try {
      const result = onBind(service, scope)
      if (typeof result === 'function') cleanup = result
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
        const result = onBind(resolved, scope ?? ctx)
        return typeof result === 'function' ? result : undefined
      })
      if (fiber && typeof (fiber as { dispose?: unknown }).dispose === 'function') {
        injectHandle = fiber as { dispose?: () => unknown }
      } else if (typeof fiber === 'function') {
        injectHandle = { dispose: fiber as () => unknown }
      }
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
    try {
      cleanup?.()
    } catch {
      // ignore
    }
    cleanup = null
    const handle = injectHandle
    injectHandle = null
    if (handle && typeof handle.dispose === 'function') {
      try {
        const result = handle.dispose()
        if (result && typeof (result as Promise<unknown>).catch === 'function') {
          ;(result as Promise<unknown>).catch(() => {})
        }
      } catch {
        // ignore
      }
    }
  }
}
