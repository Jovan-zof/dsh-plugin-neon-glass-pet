import type {
  GlassMaterial,
  NeonTierVisual,
  PetPlacement,
  PetSpecies,
  PetVisualState,
  PluginPreferences,
  ReasoningEffortTier,
  SubagentRoleBadge,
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

/** 宠物像素尺寸（CSS px）。 */
export const PET_WIDTH = 72
export const PET_HEIGHT = 72
export const MINI_PET_WIDTH = 44
export const MINI_PET_HEIGHT = 44
/** 子宠物与主宠物的间距。 */
export const SQUAD_GAP_PX = 8

/** 指针位移阈值：< 5px 判为点击抚摸，>= 5px 进入拖拽。 */
export const DRAG_THRESHOLD_PX = 5
/** 松手时宠物底边与输入框上沿的最大吸附距离。 */
export const SNAP_DISTANCE_PX = 28
/** 磁吸时水平中心允许超出输入框左右边缘的像素。 */
export const SNAP_HORIZONTAL_MARGIN_PX = 16
/** docked 时宠物底边相对输入框上沿的 2px 重叠。 */
export const DOCK_BOTTOM_OFFSET_PX = 2
/** floating 渲染时视口安全边距。 */
export const VIEWPORT_SAFE_MARGIN_PX = 12
/** 落座回弹微压动画时长。 */
export const LANDING_BOUNCE_MS = 180

/** 保存的 railRatio 合法范围。 */
export const RAIL_RATIO_MIN = 0.04
export const RAIL_RATIO_MAX = 0.9
/** 默认吸附位置（输入框宽度的 8% 处）。 */
export const DEFAULT_RAIL_RATIO = 0.08
export const DEFAULT_PET_PLACEMENT: PetPlacement = { mode: 'docked', railRatio: DEFAULT_RAIL_RATIO }

/** 主宠物位于视口右侧的比例阈值：超过后子宠物编队向左展开。 */
export const SQUAD_FLIP_RATIO = 0.6

/** 抚摸/投喂互动参数。 */
export const PAT_AFFINITY_GAIN = 1
export const PAT_COOLDOWN_MS = 3000
export const PAT_ANIMATION_MS = 1800
export const FEED_AFFINITY_GAIN = 5
export const FEED_ANIMATION_MS = 2200
export const TREATS_INITIAL = 3
export const TREATS_MAX = 20
export const TREATS_TURN_REWARD = 1
export const HEART_PARTICLE_COUNT = 3
export const IDLE_CHATTER_DELAY_MS = 30000
export const BUBBLE_DEFAULT_MS = 3200

/** 拖拽速度摆角系数与上限。 */
export const DRAG_TILT_FACTOR = 0.35
export const DRAG_TILT_MAX_DEG = 18

export const DEFAULT_PREFERENCES: PluginPreferences = {
  material: 'matte',
  petSpecies: 'whale',
  neonEnabled: true,
  auroraEnabled: true,
  petEnabled: true,
  shiny: false,
  muteBubbles: false,
  affinity: 0,
  treats: TREATS_INITIAL,
  nickname: '',
  petPlacement: DEFAULT_PET_PLACEMENT,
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

export const DEFAULT_NICKNAMES: Record<PetSpecies, string> = {
  whale: '小鲸',
  cat: '橘座',
  otter: '团团',
}

export const SPECIES_LABELS: Record<PetSpecies, string> = {
  whale: '小鲸鱼',
  cat: '小橘猫',
  otter: '小水獭',
}

/** 推理滑块固定使用的 5 档（不含 off）。 */
export const CANONICAL_EFFORT_ORDER: readonly ReasoningEffortTier[] = [
  'minimal',
  'low',
  'medium',
  'high',
  'max',
]

/** 5 档推理等级对应的霓虹色板与流光周期。 */
export const NEON_TIER_VISUALS: Record<ReasoningEffortTier, NeonTierVisual> = {
  off: {
    tier: 'off',
    label: '极速关闭',
    shortLabel: '关',
    description: '冰川冰蓝微流光 · 最低思考开销',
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

export const SUBAGENT_ROLE_STYLE: Record<
  SubagentRoleBadge,
  { color: string; label: string }
> = {
  scout: { color: '#38bdf8', label: '侦察' },
  builder: { color: '#f59e0b', label: '构建' },
  reviewer: { color: '#a855f7', label: '审查' },
  researcher: { color: '#10b981', label: '调研' },
  planner: { color: '#ec4899', label: '规划' },
  worker: { color: '#4d6bfe', label: '协作' },
}

/** 好感度 5 级头衔（按阈值升序）。 */
export const AFFINITY_TIERS: ReadonlyArray<{ min: number; title: string }> = [
  { min: 0, title: '初识幼鲸' },
  { min: 15, title: '编码旅伴' },
  { min: 50, title: '深海拍档' },
  { min: 120, title: '灵魂战友' },
  { min: 300, title: '赛博羁绊' },
]

export const BUDDY_STAT_DEFINITIONS: ReadonlyArray<{
  key: 'debugging' | 'patience' | 'chaos' | 'wisdom' | 'snark'
  en: string
  zh: string
}> = [
  { key: 'debugging', en: 'Debugging', zh: '排障嗅觉' },
  { key: 'patience', en: 'Patience', zh: '编译耐心' },
  { key: 'chaos', en: 'Chaos', zh: '整活指数' },
  { key: 'wisdom', en: 'Wisdom', zh: '架构直觉' },
  { key: 'snark', en: 'Snark', zh: '毒舌程度' },
]

/** Snark 达到该阈值后，报错吐槽切换为更毒舌的版本。 */
export const HIGH_SNARK_THRESHOLD = 75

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

/** 状态气泡策略的固定文案。 */
export const STATE_BUBBLE_TEXT: Partial<Record<PetVisualState, string>> = {
  dragging: '要搬去哪儿～',
  tool: '执行命令中...',
}

/** 各类情境台词池。 */
export const DIALOGUE_POOLS = {
  pat: [
    '嘿嘿，摸头好舒服～',
    '再摸一下下嘛！',
    '本鲸今天也很努力哦！',
    '手感不错吧？',
    '好耶，摸鱼时间！',
  ],
  feed: [
    '啊呜！小鱼干最棒了！',
    '咔嚓咔嚓，能量满格！',
    '谢谢你投喂，干劲十足！',
    '再来一条也没问题！',
  ],
  feedEmpty: '小鱼干吃光啦，多跑两轮任务就有咯～',
  done: ['收工交卷！', '搞定啦，击掌！', '圆满完成，耶！', '任务清零，去摸鱼咯～'],
  errorSnarkLow: ['哎呀，这次卡壳了…', '出了点小状况，我们再试试？', '刚才好像不太顺利，重新来一次吧。'],
  errorSnarkHigh: [
    '就这？报错的样子倒是挺有创意。',
    '又炸了，我怀疑编译器在针对我们。',
    '稳住了！才怪。来看看日志吧。',
    '这报错比我的毒舌还直接。',
  ],
  thinking: ['深度推演中', '让我想想…', '正在脑子里跑模拟…', '推演一下下一步'],
  toolShell: '执行命令中...',
  toolRead: '检索代码中...',
  toolEdit: '编辑代码中...',
  toolOther: '调用工具中...',
  streaming: '',
  idleChatter: [
    '今天的代码风平浪静～',
    '要不要摸摸我？',
    '小鱼干库存还够吗？',
    '我在输入框上沿待命哦～',
    '记得休息一下眼睛。',
  ],
} as const

export const SPRITE_FRAME_INTERVAL_MS: Partial<Record<PetVisualState, number>> = {
  idle: 500,
  thinking: 420,
  tool: 180,
  streaming: 200,
  done: 160,
  error: 140,
  dragging: 160,
  patting: 200,
}
