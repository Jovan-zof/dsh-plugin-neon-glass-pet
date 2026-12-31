import type {
  GlassMaterial,
  NeonTierVisual,
  PetSpecies,
  PetVisualState,
  PluginPreferences,
  ReasoningEffortTier,
} from './types'

export const PLUGIN_ID = 'dsh-plugin-neon-glass-pet'
export const STORAGE_KEY = 'dsh-ngp:preferences:v1'

export const STYLE_IDS = {
  glass: 'dsh-ngp-style-glass',
  neon: 'dsh-ngp-style-neon',
  ui: 'dsh-ngp-style-ui',
} as const

export const OVERLAY_HOST_ID = 'dsh-ngp-overlay-host'
export const AURORA_BACKDROP_ID = 'dsh-ngp-aurora-backdrop'
export const GRAIN_OVERLAY_ID = 'dsh-ngp-grain-overlay'

/** 同屏最多展示的活跃子宠物数量（连同主宠物共 5 只）。 */
export const MAX_VISIBLE_MINIPETS = 4
/** 子代理完成后交卷庆祝时长。 */
export const CELEBRATION_DURATION_MS = 3000
/** 非完成离开（从目录消失）的淡出时长。 */
export const EXIT_FADE_DURATION_MS = 450
/** 完成时霓虹闪绿的时长。 */
export const DONE_FLASH_DURATION_MS = 900
/** 主宠物 done 状态持续时间。 */
export const DONE_STATE_DURATION_MS = 2500
/** 主宠物 error 状态持续时间。 */
export const ERROR_STATE_DURATION_MS = 4000

/** 宠物像素尺寸（CSS px）：主宠与子宠统一 36×36。 */
export const PET_WIDTH = 36
export const PET_HEIGHT = 36
export const MINI_PET_WIDTH = 36
export const MINI_PET_HEIGHT = 36
/** 子宠物与主宠物之间的间距（从主宠向左排开）。 */
export const SQUAD_GAP_PX = 4
/** `+N 小队` 折叠徽章尺寸。 */
export const SQUAD_BADGE_WIDTH_PX = 58
export const SQUAD_BADGE_HEIGHT_PX = 20
/** 主宠停靠点：输入框上沿右端，距右边缘 12px；底边与输入框上沿重叠 2px。 */
export const DOCK_RIGHT_INSET_PX = 12
export const DOCK_BOTTOM_OFFSET_PX = 2
/** 停靠/编队时收进视口的安全边距。 */
export const DOCK_SAFE_MARGIN_PX = 4

/** 指针位移阈值：< 5px 判为点击抚摸，>= 5px 进入拖拽。 */
export const DRAG_THRESHOLD_PX = 5
/** 挣扎像素帧间隔。 */
export const STRUGGLE_FRAME_MS = 140
/** 松手回归：上方落下（重力加速）与下方/同高飞上去的时长。 */
export const RETURN_FALL_DURATION_MS = 560
export const RETURN_RISE_DURATION_MS = 680
/** prefers-reduced-motion 下直接平滑归位的时长。 */
export const RETURN_REDUCED_DURATION_MS = 160
/** 落座回弹微压动画时长。 */
export const LANDING_BOUNCE_MS = 180

/** 抚摸/投喂互动参数。 */
export const PAT_AFFINITY_GAIN = 1
export const PAT_COOLDOWN_MS = 3000
export const PAT_ANIMATION_MS = 1800
export const FEED_AFFINITY_GAIN = 5
export const FEED_ANIMATION_MS = 2200
/** 无小鱼干时的抖动提示时长。 */
export const FEED_REFUSE_MS = 520
export const TREATS_INITIAL = 3
export const TREATS_MAX = 20
export const TREATS_TURN_REWARD = 1
export const HEART_PARTICLE_COUNT = 3
export const BUBBLE_DEFAULT_MS = 3200

export const DEFAULT_PREFERENCES: PluginPreferences = {
  material: 'matte',
  petSpecies: 'whale',
  neonEnabled: true,
  auroraEnabled: true,
  petEnabled: true,
  shiny: false,
  affinity: 0,
  treats: TREATS_INITIAL,
}

export const GLASS_MATERIAL_OPTIONS: ReadonlyArray<{
  value: GlassMaterial
  label: string
  shortLabel: string
  description: string
}> = [
  {
    value: 'matte',
    label: '磨砂玻璃',
    shortLabel: '磨砂',
    description: '高雾度柔光磨砂 + 细微噪点纹理（默认）',
  },
  {
    value: 'liquid',
    label: '通透玻璃',
    shortLabel: '通透',
    description: '轻盈高透折射高光，透出更多流光层次',
  },
  {
    value: 'solid',
    label: '纯色降级',
    shortLabel: '纯色',
    description: '关闭背景模糊，高对比度零透明降级模式',
  },
]

export const PET_SPECIES_OPTIONS: ReadonlyArray<{
  value: PetSpecies
  label: string
  emoji: string
}> = [
  { value: 'whale', label: '像素小鲸鱼', emoji: '🐳' },
  { value: 'cat', label: '像素小橘猫', emoji: '🐱' },
  { value: 'otter', label: '像素小水獭', emoji: '🦦' },
]

export const SPECIES_LABELS: Record<PetSpecies, string> = {
  whale: '小鲸鱼',
  cat: '小橘猫',
  otter: '小水獭',
}

/** 未知档位按相对位置映射时使用的 5 档顺序（不含 off）。 */
export const CANONICAL_EFFORT_ORDER: readonly ReasoningEffortTier[] = [
  'minimal',
  'low',
  'medium',
  'high',
  'max',
]

/** 滑块右侧展示用的统一清晰档位名。 */
export const EFFORT_DISPLAY_NAMES: Record<string, string> = {
  minimal: 'Minimal',
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  max: 'Max',
}

/** 档位色板与流光周期。配色约定：low 薄荷青 / high 紫洋红 / max 炽金虹彩。 */
export const NEON_TIER_VISUALS: Record<ReasoningEffortTier, NeonTierVisual> = {
  off: {
    tier: 'off',
    label: '关闭推理',
    shortLabel: '关',
    description: '冰川冰蓝微流光 · 关闭推理',
    colors: ['#7dd3fc', '#38bdf8', '#bae6fd', '#e0f2fe'],
    speedSec: 7.5,
    idleSpeedSec: 16.5,
    glowIntensity: 0.5,
  },
  minimal: {
    tier: 'minimal',
    label: '极简',
    shortLabel: '极简',
    description: '冰蓝微流光 · 快速直答',
    colors: ['#7dd3fc', '#38bdf8', '#bae6fd', '#e0f2fe'],
    speedSec: 7.5,
    idleSpeedSec: 16.5,
    glowIntensity: 0.5,
  },
  low: {
    tier: 'low',
    label: '轻量',
    shortLabel: '轻',
    description: '薄荷青流光 · 轻度推理',
    colors: ['#34d399', '#2dd4bf', '#22d3ee', '#6ee7b7'],
    speedSec: 4.8,
    idleSpeedSec: 10.56,
    glowIntensity: 0.65,
  },
  medium: {
    tier: 'medium',
    label: '均衡',
    shortLabel: '中',
    description: '电光蓝紫流光 · 均衡思考',
    colors: ['#3b82f6', '#6366f1', '#818cf8', '#38bdf8'],
    speedSec: 3.0,
    idleSpeedSec: 6.6,
    glowIntensity: 0.8,
  },
  high: {
    tier: 'high',
    label: '深度',
    shortLabel: '高',
    description: '霓虹紫洋红流光 · 深度推理',
    colors: ['#a855f7', '#ec4899', '#d946ef', '#8b5cf6'],
    speedSec: 1.6,
    idleSpeedSec: 3.52,
    glowIntensity: 0.92,
  },
  max: {
    tier: 'max',
    label: '极限',
    shortLabel: '极',
    description: '炽金虹彩脉冲 · 满载推理',
    colors: ['#f59e0b', '#f43f5e', '#d946ef', '#fde047'],
    speedSec: 0.85,
    idleSpeedSec: 1.87,
    glowIntensity: 1.0,
  },
}

/** 待机状态下降亮比例与周期放缓倍数。 */
export const NEON_IDLE_OPACITY = 0.42
export const NEON_IDLE_PERIOD_MULTIPLIER = 2.2

/** 状态优先级（高 → 低），用于 resolvePetVisualState 与测试断言。 */
export const PET_VISUAL_PRIORITY: readonly PetVisualState[] = [
  'dragging',
  'patting',
  'error',
  'done',
  'tool',
  'streaming',
  'thinking',
  'idle',
]

/** 主宠仅保留三种状态的文字气泡。 */
export const STATE_BUBBLE_TEXT: Partial<Record<PetVisualState, string>> = {
  thinking: '思考中…',
  tool: '执行命令中…',
  done: '收工！',
}

export const SPRITE_FRAME_INTERVAL_MS: Partial<Record<PetVisualState, number>> = {
  idle: 500,
  thinking: 420,
  tool: 180,
  streaming: 200,
  done: 160,
  error: 140,
  dragging: STRUGGLE_FRAME_MS,
  patting: 200,
}
