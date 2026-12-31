import {
  DEFAULT_PET_PLACEMENT,
  DEFAULT_PREFERENCES,
  RAIL_RATIO_MAX,
  RAIL_RATIO_MIN,
  STORAGE_KEY,
  TREATS_INITIAL,
  TREATS_MAX,
} from '../../shared/constants'
import type {
  DshClientContext,
  GlassMaterial,
  PetPlacement,
  PetSpecies,
  PluginPreferences,
} from '../../shared/types'

type PrefListener = (prefs: PluginPreferences) => void

const VALID_MATERIALS = new Set<GlassMaterial>(['matte', 'liquid', 'solid'])
const VALID_SPECIES = new Set<PetSpecies>(['whale', 'cat', 'otter'])

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

/** 规范化宠物定位，越界比例一律夹紧到合法区间。 */
export function sanitizePlacement(raw: unknown): PetPlacement {
  if (!raw || typeof raw !== 'object') return { ...DEFAULT_PET_PLACEMENT }
  const candidate = raw as Partial<PetPlacement> & Record<string, unknown>
  if (candidate.mode === 'floating') {
    const x = isFiniteNumber(candidate.viewportXRatio) ? clamp(candidate.viewportXRatio, 0, 1) : 0.06
    const y = isFiniteNumber(candidate.viewportYRatio) ? clamp(candidate.viewportYRatio, 0, 1) : 0.7
    return { mode: 'floating', viewportXRatio: x, viewportYRatio: y }
  }
  if (candidate.mode === 'docked') {
    const ratio = isFiniteNumber(candidate.railRatio)
      ? clamp(candidate.railRatio, RAIL_RATIO_MIN, RAIL_RATIO_MAX)
      : DEFAULT_PET_PLACEMENT.mode === 'docked'
        ? DEFAULT_PET_PLACEMENT.railRatio
        : 0.08
    return { mode: 'docked', railRatio: ratio }
  }
  return { ...DEFAULT_PET_PLACEMENT }
}

/** 校验并补全任意来源（localStorage / configForms / 测试夹具）的偏好。 */
export function sanitizePreferences(
  raw: Partial<PluginPreferences> | null | undefined,
): PluginPreferences {
  if (!raw || typeof raw !== 'object') {
    return { ...DEFAULT_PREFERENCES, petPlacement: { ...DEFAULT_PET_PLACEMENT } }
  }
  return {
    material: VALID_MATERIALS.has(raw.material as GlassMaterial)
      ? (raw.material as GlassMaterial)
      : DEFAULT_PREFERENCES.material,
    petSpecies: VALID_SPECIES.has(raw.petSpecies as PetSpecies)
      ? (raw.petSpecies as PetSpecies)
      : DEFAULT_PREFERENCES.petSpecies,
    neonEnabled:
      typeof raw.neonEnabled === 'boolean' ? raw.neonEnabled : DEFAULT_PREFERENCES.neonEnabled,
    auroraEnabled:
      typeof raw.auroraEnabled === 'boolean'
        ? raw.auroraEnabled
        : DEFAULT_PREFERENCES.auroraEnabled,
    petEnabled:
      typeof raw.petEnabled === 'boolean' ? raw.petEnabled : DEFAULT_PREFERENCES.petEnabled,
    shiny: typeof raw.shiny === 'boolean' ? raw.shiny : DEFAULT_PREFERENCES.shiny,
    muteBubbles:
      typeof raw.muteBubbles === 'boolean' ? raw.muteBubbles : DEFAULT_PREFERENCES.muteBubbles,
    affinity: isFiniteNumber(raw.affinity) && raw.affinity >= 0
      ? Math.floor(raw.affinity)
      : DEFAULT_PREFERENCES.affinity,
    treats: isFiniteNumber(raw.treats)
      ? clamp(Math.floor(raw.treats), 0, TREATS_MAX)
      : TREATS_INITIAL,
    nickname: typeof raw.nickname === 'string' ? raw.nickname.slice(0, 16) : '',
    petPlacement: sanitizePlacement(raw.petPlacement),
  }
}

function samePlacement(a: PetPlacement, b: PetPlacement): boolean {
  if (a.mode !== b.mode) return false
  if (a.mode === 'docked' && b.mode === 'docked') return a.railRatio === b.railRatio
  if (a.mode === 'floating' && b.mode === 'floating') {
    return a.viewportXRatio === b.viewportXRatio && a.viewportYRatio === b.viewportYRatio
  }
  return false
}

function samePreferences(a: PluginPreferences, b: PluginPreferences): boolean {
  return (
    a.material === b.material &&
    a.petSpecies === b.petSpecies &&
    a.neonEnabled === b.neonEnabled &&
    a.auroraEnabled === b.auroraEnabled &&
    a.petEnabled === b.petEnabled &&
    a.shiny === b.shiny &&
    a.muteBubbles === b.muteBubbles &&
    a.affinity === b.affinity &&
    a.treats === b.treats &&
    a.nickname === b.nickname &&
    samePlacement(a.petPlacement, b.petPlacement)
  )
}

export class PreferencesStore {
  private state: PluginPreferences
  private listeners = new Set<PrefListener>()
  private storageKey: string
  private ctx?: DshClientContext

  constructor(ctx?: DshClientContext, storageKey = STORAGE_KEY) {
    this.ctx = ctx
    this.storageKey = storageKey
    this.state = this.loadInitial()
  }

  private loadInitial(): PluginPreferences {
    let parsed: Partial<PluginPreferences> | null = null
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const raw = window.localStorage.getItem(this.storageKey)
        if (raw) {
          parsed = JSON.parse(raw) as Partial<PluginPreferences>
        }
      }
    } catch {
      parsed = null
    }

    try {
      const form = this.ctx?.get?.<{
        get?: (id: string) => { get?: (k: string) => unknown; getSnapshot?: () => { value?: Record<string, unknown> } } | null | undefined
      }>('configForms')?.get?.('neon-glass-pet')
      if (form) {
        const mat = form.get?.('material') ?? form.getSnapshot?.()?.value?.material
        const species = form.get?.('petSpecies') ?? form.getSnapshot?.()?.value?.petSpecies
        parsed = {
          ...(parsed ?? {}),
          ...(typeof mat === 'string' ? { material: mat as GlassMaterial } : {}),
          ...(typeof species === 'string' ? { petSpecies: species as PetSpecies } : {}),
        }
      }
    } catch {
      // configForms 为可选集成，缺失时静默降级
    }

    return sanitizePreferences(parsed)
  }

  get(): PluginPreferences {
    return this.state
  }

  getSnapshot = (): PluginPreferences => this.state

  update(patch: Partial<PluginPreferences>): PluginPreferences {
    const next = sanitizePreferences({ ...this.state, ...patch })
    if (samePreferences(next, this.state)) {
      return this.state
    }

    this.state = next
    this.persist(next)
    for (const fn of [...this.listeners]) {
      try {
        fn(this.state)
      } catch {
        // 隔离订阅者异常
      }
    }
    return this.state
  }

  incrementAffinity(by = 1): number {
    if (!Number.isFinite(by) || by <= 0) return this.state.affinity
    const next = this.update({ affinity: this.state.affinity + Math.floor(by) })
    return next.affinity
  }

  /** 投喂扣减 1 条小鱼干，返回是否成功扣减。 */
  consumeTreat(): boolean {
    if (this.state.treats <= 0) return false
    this.update({ treats: this.state.treats - 1 })
    return true
  }

  /** 轮次完成奖励小鱼干，封顶 TREATS_MAX。 */
  awardTreat(amount = 1): number {
    if (!Number.isFinite(amount) || amount <= 0) return this.state.treats
    const next = this.update({ treats: Math.min(TREATS_MAX, this.state.treats + Math.floor(amount)) })
    return next.treats
  }

  resetPlacement(): PluginPreferences {
    return this.update({ petPlacement: { ...DEFAULT_PET_PLACEMENT } })
  }

  subscribe = (listener: PrefListener): () => void => {
    this.listeners.add(listener)
    return () => {
      this.listeners.delete(listener)
    }
  }

  private persist(prefs: PluginPreferences): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(this.storageKey, JSON.stringify(prefs))
      }
    } catch {
      // 隐私模式/配额异常忽略
    }

    try {
      const form = this.ctx?.get?.<{
        get?: (id: string) => { set?: (k: string, v: unknown) => unknown } | null | undefined
      }>('configForms')?.get?.('neon-glass-pet')
      form?.set?.('material', prefs.material)
      form?.set?.('petSpecies', prefs.petSpecies)
    } catch {
      // configForms 同步失败不影响本地偏好
    }
  }
}
