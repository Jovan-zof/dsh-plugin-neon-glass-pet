import * as React from 'react'
import type { DshClientContext, SlotComponentProps, SlotEntryDefinition } from '../shared/types'
import { AgentTeamSwitch, type AgentTeamSwitchProps } from './controls/AgentTeamSwitch'
import { ReasoningSnapSlider, type ReasoningSnapSliderProps } from './controls/ReasoningSnapSlider'
import { SkinHeaderMenu, type SkinHeaderMenuProps } from './controls/SkinHeaderMenu'
import { PetStageOverlay, type PetStageOverlayProps } from './pet/PetStageOverlay'
import { createPluginRuntime, type PluginRuntime } from './runtime/runtime'

/** Cordis 客户端插件声明的必需服务（其余服务均通过 ctx.get 防御性读取）。 */
export const inject: string[] = ['slots']

const runtimeByCtx = new WeakMap<object, PluginRuntime>()

/** 获取 apply(ctx) 创建的运行时（测试/调试用）。 */
export function getPluginRuntime(ctx: object): PluginRuntime | undefined {
  return runtimeByCtx.get(ctx)
}

type ControlComponent = React.ComponentType<
  | ReasoningSnapSliderProps
  | AgentTeamSwitchProps
  | SkinHeaderMenuProps
  | PetStageOverlayProps
>

/** 把运行时以闭包方式绑定进槽位组件，组件仍从 DSH 接收标准 session props。 */
function bindComponent(runtime: PluginRuntime, Component: ControlComponent): React.ComponentType<SlotComponentProps> {
  const Bound = (props: SlotComponentProps): React.ReactElement =>
    React.createElement(Component as React.ComponentType<SlotComponentProps & { runtime: PluginRuntime }>, {
      ...props,
      key: props.sessionId,
      runtime,
    })
  Bound.displayName = `NgpBound(${Component.displayName ?? Component.name ?? 'Component'})`
  return Bound
}

/**
 * 用 list 型槽位贡献方式注册组件：
 * `ctx.slots.inject(slotName, () => ctx.slots.register({ name, id, order }, Component))`
 * 并把等待/注册 disposer 托管到调用方 ctx.effect，保证 fiber dispose 后零残留。
 */
function registerSlot(
  ctx: DshClientContext,
  slotName: string,
  options: SlotEntryDefinition,
  Component: React.ComponentType<SlotComponentProps>,
): void {
  const slots = ctx.slots
  if (!slots) return
  const entry = { name: slotName, ...options }
  const bind = (): (() => void) | void => {
    if (typeof slots.inject === 'function') {
      const disposer = slots.inject(slotName, () => {
        if (typeof slots.register === 'function') {
          return slots.register(entry, Component)
        }
        return undefined
      })
      return typeof disposer === 'function' ? disposer : undefined
    }
    if (typeof slots.register === 'function') {
      const disposer = slots.register(entry, Component)
      return typeof disposer === 'function' ? disposer : undefined
    }
    return undefined
  }
  if (typeof ctx.effect === 'function') {
    ctx.effect(() => {
      const dispose = bind()
      return () => {
        try {
          dispose?.()
        } catch {
          // ignore
        }
      }
    })
  } else {
    bind()
  }
}

/**
 * 客户端插件主体：创建运行时并托管全部副作用，随后以 list 型插槽注册：
 * - `shell.overlay`：PetStageOverlay（霓虹灯条、主宠物、子宠物编队、浮层）
 * - `conversation.input.left`：推理滑块（order 200）与团队开关（order 210）
 * - `conversation.session.header.utilities`：外观快捷菜单（order 110）
 */
export function apply(ctx: DshClientContext): void {
  if (!ctx || typeof ctx !== 'object') return
  const runtime = createPluginRuntime(ctx)
  runtimeByCtx.set(ctx, runtime)

  const startRuntime = (): (() => void) => {
    try {
      runtime.start()
    } catch (error) {
      runtime.dispose()
      throw error
    }
    return () => {
      runtime.dispose()
      if (runtimeByCtx.get(ctx) === runtime) runtimeByCtx.delete(ctx)
    }
  }
  if (typeof ctx.effect === 'function') {
    ctx.effect(startRuntime)
  } else {
    startRuntime()
  }

  registerSlot(
    ctx,
    'shell.overlay',
    { id: 'neon-glass-pet.overlay', order: 66 },
    bindComponent(runtime, PetStageOverlay),
  )
  registerSlot(
    ctx,
    'conversation.input.left',
    { id: 'neon-glass-pet.effort-slider', order: 200 },
    bindComponent(runtime, ReasoningSnapSlider),
  )
  registerSlot(
    ctx,
    'conversation.input.left',
    { id: 'neon-glass-pet.team-switch', order: 210 },
    bindComponent(runtime, AgentTeamSwitch),
  )
  registerSlot(
    ctx,
    'conversation.session.header.utilities',
    { id: 'neon-glass-pet.header', order: 110 },
    bindComponent(runtime, SkinHeaderMenu),
  )

  // 可选演示钩子：仅供 demo 页注入的 mock 宿主使用；真实 DSH 没有该服务
  try {
    const demo = ctx.get?.<{ attach?: (runtime: PluginRuntime) => void }>('ngpDemo')
    demo?.attach?.(runtime)
  } catch {
    // ignore
  }
}
