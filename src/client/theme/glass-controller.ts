import { AURORA_BACKDROP_ID, GRAIN_OVERLAY_ID } from '../../shared/constants'
import type {
  ColorScheme,
  DshClientContext,
  EffectiveGlassMaterial,
  GlassMaterial,
  PluginPreferences,
  ThemeService,
  ThemeSnapshot,
} from '../../shared/types'
import type { PreferencesStore } from '../runtime/preferences'
import { bindOptionalService } from '../runtime/inject'
import { Store } from '../runtime/store'

export interface GlassState {
  material: GlassMaterial
  effectiveMaterial: EffectiveGlassMaterial
  scheme: ColorScheme
  auroraEnabled: boolean
}

export interface AccessibilityFlags {
  reducedTransparency?: boolean
  forcedColors?: boolean
}

/** 无障碍降级：减少透明或强制高对比时自动解析为 solid。 */
export function resolveEffectiveMaterial(
  material: GlassMaterial,
  flags: AccessibilityFlags = {},
): EffectiveGlassMaterial {
  if (flags.reducedTransparency || flags.forcedColors) return 'solid'
  return material === 'liquid' || material === 'solid' ? material : 'matte'
}

interface MediaBinding {
  query: string
  mql: MediaQueryList
  onChange: () => void
  remove: () => void
}

function matchMediaSafe(win: Window | undefined, query: string): MediaQueryList | null {
  if (!win || typeof win.matchMedia !== 'function') return null
  try {
    return win.matchMedia(query) ?? null
  } catch {
    return null
  }
}

function bindMedia(win: Window | undefined, query: string, onChange: () => void): MediaBinding | null {
  const mql = matchMediaSafe(win, query)
  if (!mql) return null
  try {
    if (typeof mql.addEventListener === 'function') {
      mql.addEventListener('change', onChange)
      return { query, mql, onChange, remove: () => mql.removeEventListener('change', onChange) }
    }
    if (typeof (mql as MediaQueryList & { addListener?: (fn: () => void) => void }).addListener === 'function') {
      ;(mql as MediaQueryList & { addListener: (fn: () => void) => void }).addListener(onChange)
      return {
        query,
        mql,
        onChange,
        remove: () => {
          ;(mql as MediaQueryList & { removeListener: (fn: () => void) => void }).removeListener(onChange)
        },
      }
    }
  } catch {
    // ignore
  }
  return null
}

/**
 * 玻璃材质控制器：
 * - 读取 `ctx.get('theme').getTheme().active.colorScheme`（禁止读写 DSH 的 data-ds-* 属性）；
 * - 监听 `theme/change` 与无障碍媒体查询；
 * - 在 `document.documentElement` 写入自有属性 `data-ngp-material` / `data-ngp-scheme` / `data-ngp-aurora`；
 * - 管理极光底景与噪点颗粒节点，dispose 时全部清理。
 */
export class GlassController {
  readonly store: Store<GlassState> = new Store<GlassState>({
    material: 'matte',
    effectiveMaterial: 'matte',
    scheme: 'light',
    auroraEnabled: true,
  })

  private cleanups: Array<() => void> = []
  private mediaBindings: MediaBinding[] = []
  private grainEl: HTMLElement | null = null
  private auroraEl: HTMLElement | null = null
  private themeService: ThemeService | undefined
  private themeScheme: ColorScheme | null = null
  private systemScheme: ColorScheme = 'light'
  private reducedTransparency = false
  private forcedColors = false
  private disposed = false

  constructor(
    private readonly ctx: DshClientContext,
    private readonly prefs: PreferencesStore,
    private readonly doc: Document | undefined = typeof document !== 'undefined' ? document : undefined,
    private readonly win: Window | undefined = typeof window !== 'undefined' ? window : undefined,
  ) {}

  start(): void {
    if (this.disposed) return
    // 可选主题服务：immediately 阶段可能尚未挂载，动态绑定并在服务变化时重新读取
    this.cleanups.push(
      bindOptionalService<ThemeService>(this.ctx, 'theme', (service) => {
        this.themeService = service
        this.readTheme()
        this.refresh()
        let offService: (() => void) | undefined
        const onServiceChange = (): void => {
          this.readTheme()
          this.refresh()
        }
        try {
          const off = service.onChange?.(onServiceChange) ?? service.subscribe?.(onServiceChange) ?? undefined
          if (typeof off === 'function') offService = off
        } catch {
          offService = undefined
        }
        return () => {
          try {
            offService?.()
          } catch {
            // ignore
          }
          this.themeService = undefined
          this.readTheme()
          this.refresh()
        }
      }),
    )
    // DSH 通过 ctx 事件广播 theme/change（直接消费事件携带的 snapshot，不依赖再读 getTheme）
    const onTheme = (snapshot?: ThemeSnapshot): void => {
      if (snapshot && typeof snapshot === 'object') this.applyThemeSnapshot(snapshot)
      else this.readTheme()
      this.refresh()
    }
    try {
      const off = this.ctx.on?.('theme/change', onTheme as (...args: unknown[]) => void)
      if (typeof off === 'function') this.cleanups.push(off)
    } catch {
      // ignore
    }

    // 无障碍媒体查询
    const bind = (query: string, apply: (matches: boolean) => void): void => {
      const binding = bindMedia(this.win, query, () => {
        apply(binding?.mql.matches === true)
        this.refresh()
      })
      if (binding) {
        apply(binding.mql.matches === true)
        this.mediaBindings.push(binding)
        this.cleanups.push(() => {
          try {
            binding.remove()
          } catch {
            // ignore
          }
        })
      }
    }
    bind('(prefers-reduced-transparency: reduce)', (matches) => {
      this.reducedTransparency = matches
    })
    bind('(forced-colors: active)', (matches) => {
      this.forcedColors = matches
    })
    bind('(prefers-color-scheme: dark)', (matches) => {
      this.systemScheme = matches ? 'dark' : 'light'
    })

    const offPrefs = this.prefs.subscribe(() => this.refresh())
    this.cleanups.push(offPrefs)
    this.ensureLayerNodes()
    this.refresh()
  }

  dispose(): void {
    if (this.disposed) return
    this.disposed = true
    for (const off of this.cleanups.splice(0)) {
      try {
        off()
      } catch {
        // ignore
      }
    }
    this.mediaBindings = []
    for (const el of [this.grainEl, this.auroraEl]) {
      try {
        el?.remove()
      } catch {
        // ignore
      }
    }
    this.grainEl = null
    this.auroraEl = null
    const root = this.doc?.documentElement
    if (root) {
      root.removeAttribute('data-ngp-material')
      root.removeAttribute('data-ngp-scheme')
      root.removeAttribute('data-ngp-aurora')
    }
  }

  private readTheme(): void {
    try {
      const snapshot = this.themeService?.getTheme?.() ?? null
      const scheme = snapshot?.active?.colorScheme ?? snapshot?.colorScheme
      this.themeScheme = scheme === 'dark' || scheme === 'light' ? scheme : null
    } catch {
      this.themeScheme = null
    }
  }

  /** 直接消费 theme/change 事件携带的 snapshot（主题服务晚到或缺失时仍可正确跟随）。 */
  private applyThemeSnapshot(snapshot: ThemeSnapshot): void {
    const scheme = snapshot.active?.colorScheme ?? snapshot.colorScheme
    if (scheme === 'dark' || scheme === 'light') this.themeScheme = scheme
  }

  private resolveScheme(): ColorScheme {
    if (this.themeScheme) return this.themeScheme
    const mql = matchMediaSafe(this.win, '(prefers-color-scheme: dark)')
    if (mql) return mql.matches ? 'dark' : 'light'
    return this.systemScheme
  }

  private ensureLayerNodes(): void {
    const doc = this.doc
    const body = doc?.body
    if (!doc || !body) return
    if (!this.auroraEl) {
      const existing = doc.getElementById(AURORA_BACKDROP_ID)
      if (existing) {
        this.auroraEl = existing
      } else {
        const el = doc.createElement('div')
        el.id = AURORA_BACKDROP_ID
        el.setAttribute('aria-hidden', 'true')
        el.setAttribute('data-plugin', 'dsh-plugin-neon-glass-pet')
        body.appendChild(el)
        this.auroraEl = el
      }
    }
    if (!this.grainEl) {
      const existing = doc.getElementById(GRAIN_OVERLAY_ID)
      if (existing) {
        this.grainEl = existing
      } else {
        const el = doc.createElement('div')
        el.id = GRAIN_OVERLAY_ID
        el.setAttribute('aria-hidden', 'true')
        el.setAttribute('data-plugin', 'dsh-plugin-neon-glass-pet')
        body.appendChild(el)
        this.grainEl = el
      }
    }
  }

  /** 重新计算状态并写入 DOM 属性与节点可见性。 */
  refresh(): void {
    if (this.disposed) return
    const prefs: PluginPreferences = this.prefs.get()
    const material: GlassMaterial = prefs.material
    const effectiveMaterial = resolveEffectiveMaterial(material, {
      reducedTransparency: this.reducedTransparency,
      forcedColors: this.forcedColors,
    })
    const scheme = this.resolveScheme()
    const auroraEnabled = prefs.auroraEnabled
    const next: GlassState = { material, effectiveMaterial, scheme, auroraEnabled }
    this.store.set(next)

    this.ensureLayerNodes()
    const root = this.doc?.documentElement
    if (root) {
      root.setAttribute('data-ngp-material', effectiveMaterial)
      root.setAttribute('data-ngp-scheme', scheme)
      root.setAttribute('data-ngp-aurora', auroraEnabled && effectiveMaterial !== 'solid' ? 'on' : 'off')
    }
  }
}

/** 测试辅助：读取当前主题快照中的 colorScheme（不做任何 DOM 访问）。 */
export function colorSchemeOf(snapshot: ThemeSnapshot | null | undefined): ColorScheme {
  const scheme = snapshot?.active?.colorScheme ?? snapshot?.colorScheme
  return scheme === 'dark' ? 'dark' : 'light'
}
