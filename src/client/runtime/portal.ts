import * as React from 'react'
import type { SlotStandardHooks } from '../../shared/types'

/**
 * 浮层 Portal 工具。
 *
 * DSH 的槽位渲染器通过标准 prop `useDocumentPortal()` 提供一个稳定的 Portal 组件，
 * 它会把 children 挂到 `document.body` 下的 `[data-document-portal]` 层，
 * 从而规避 docked composer（`will-change: transform` 包含块）对 fixed 浮层的裁剪。
 * 本模块不依赖 `react-dom` 打包，只消费宿主注入的 Portal 组件。
 */

export type DocumentPortalComponent = React.ComponentType<{
  children?: React.ReactNode
  onKeyDown?: (event: KeyboardEvent) => void
  onKeyDownCapture?: (event: KeyboardEvent) => void
}>

/**
 * 读取宿主的 document portal 组件；缺失或抛错时返回 null（调用方退化为内联渲染）。
 * 调用顺序必须保持稳定（同一组件实例中 `useDocumentPortal` 的有无不会变化）。
 */
export function useBodyPortal(
  useDocumentPortal: SlotStandardHooks['useDocumentPortal'] | undefined,
): DocumentPortalComponent | null {
  if (typeof useDocumentPortal !== 'function') return null
  try {
    const Portal = useDocumentPortal()
    return typeof Portal === 'function' ? Portal : null
  } catch {
    return null
  }
}

export interface BodyPortalProps {
  portal: DocumentPortalComponent | null
  children?: React.ReactNode
}

/** 有宿主 Portal 时挂载到 document.body，否则内联渲染（保证功能可用）。 */
export function BodyPortal({ portal, children }: BodyPortalProps): React.ReactNode {
  if (portal) {
    return React.createElement(portal, null, children)
  }
  return children ?? null
}

/**
 * 兼容旧脚手架导出：使用已解析的 Portal 组件包裹 children。
 * @param children - 浮层内容
 * @param portal - `useBodyPortal` 解析出的 Portal 组件（可为 null）
 */
export function renderBodyPortal(
  children: React.ReactNode,
  portal?: DocumentPortalComponent | null,
): React.ReactNode {
  if (typeof portal === 'function') {
    return React.createElement(portal, null, children)
  }
  return children
}
