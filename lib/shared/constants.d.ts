import type { GlassMaterial, NeonTierVisual, PetSpecies, PetVisualState, PluginPreferences, ReasoningEffortTier } from './types';
export declare const PLUGIN_ID = "dsh-plugin-neon-glass-pet";
export declare const STORAGE_KEY = "dsh-ngp:preferences:v1";
export declare const STYLE_IDS: {
    readonly glass: "dsh-ngp-style-glass";
    readonly neon: "dsh-ngp-style-neon";
    readonly ui: "dsh-ngp-style-ui";
};
export declare const OVERLAY_HOST_ID = "dsh-ngp-overlay-host";
export declare const AURORA_BACKDROP_ID = "dsh-ngp-aurora-backdrop";
export declare const GRAIN_OVERLAY_ID = "dsh-ngp-grain-overlay";
/** 同屏最多展示的活跃子宠物数量（连同主宠物共 5 只）。 */
export declare const MAX_VISIBLE_MINIPETS = 4;
/** 子代理完成后交卷庆祝时长。 */
export declare const CELEBRATION_DURATION_MS = 3000;
/** 非完成离开（从目录消失）的淡出时长。 */
export declare const EXIT_FADE_DURATION_MS = 450;
/** 完成时霓虹闪绿的时长。 */
export declare const DONE_FLASH_DURATION_MS = 900;
/** 主宠物 done 状态持续时间。 */
export declare const DONE_STATE_DURATION_MS = 2500;
/** 主宠物 error 状态持续时间。 */
export declare const ERROR_STATE_DURATION_MS = 4000;
/** 宠物像素尺寸（CSS px）：主宠与子宠统一 36×36。 */
export declare const PET_WIDTH = 36;
export declare const PET_HEIGHT = 36;
export declare const MINI_PET_WIDTH = 36;
export declare const MINI_PET_HEIGHT = 36;
/** 子宠物与主宠物之间的间距（从主宠向左排开）。 */
export declare const SQUAD_GAP_PX = 4;
/** `+N 小队` 折叠徽章尺寸。 */
export declare const SQUAD_BADGE_WIDTH_PX = 58;
export declare const SQUAD_BADGE_HEIGHT_PX = 20;
/** 主宠停靠点：输入框上沿右端，距右边缘 12px；底边与输入框上沿重叠 2px。 */
export declare const DOCK_RIGHT_INSET_PX = 12;
export declare const DOCK_BOTTOM_OFFSET_PX = 2;
/** 停靠/编队时收进视口的安全边距。 */
export declare const DOCK_SAFE_MARGIN_PX = 4;
/** 指针位移阈值：< 5px 判为点击抚摸，>= 5px 进入拖拽。 */
export declare const DRAG_THRESHOLD_PX = 5;
/** 挣扎像素帧间隔。 */
export declare const STRUGGLE_FRAME_MS = 140;
/** 松手回归：上方落下（重力加速）与下方/同高飞上去的时长。 */
export declare const RETURN_FALL_DURATION_MS = 560;
export declare const RETURN_RISE_DURATION_MS = 680;
/** prefers-reduced-motion 下直接平滑归位的时长。 */
export declare const RETURN_REDUCED_DURATION_MS = 160;
/** 落座回弹微压动画时长。 */
export declare const LANDING_BOUNCE_MS = 180;
/** 抚摸/投喂互动参数。 */
export declare const PAT_AFFINITY_GAIN = 1;
export declare const PAT_COOLDOWN_MS = 3000;
export declare const PAT_ANIMATION_MS = 1800;
export declare const FEED_AFFINITY_GAIN = 5;
export declare const FEED_ANIMATION_MS = 2200;
/** 无小鱼干时的抖动提示时长。 */
export declare const FEED_REFUSE_MS = 520;
export declare const TREATS_INITIAL = 3;
export declare const TREATS_MAX = 20;
export declare const TREATS_TURN_REWARD = 1;
export declare const HEART_PARTICLE_COUNT = 3;
export declare const BUBBLE_DEFAULT_MS = 3200;
export declare const DEFAULT_PREFERENCES: PluginPreferences;
export declare const GLASS_MATERIAL_OPTIONS: ReadonlyArray<{
    value: GlassMaterial;
    label: string;
    shortLabel: string;
    description: string;
}>;
export declare const PET_SPECIES_OPTIONS: ReadonlyArray<{
    value: PetSpecies;
    label: string;
    emoji: string;
}>;
export declare const SPECIES_LABELS: Record<PetSpecies, string>;
/** 未知档位按相对位置映射时使用的 5 档顺序（不含 off）。 */
export declare const CANONICAL_EFFORT_ORDER: readonly ReasoningEffortTier[];
/** 滑块右侧展示用的统一清晰档位名。 */
export declare const EFFORT_DISPLAY_NAMES: Record<string, string>;
/** 档位色板与流光周期。配色约定：low 薄荷青 / high 紫洋红 / max 炽金虹彩。 */
export declare const NEON_TIER_VISUALS: Record<ReasoningEffortTier, NeonTierVisual>;
/** 待机状态下降亮比例与周期放缓倍数。 */
export declare const NEON_IDLE_OPACITY = 0.42;
export declare const NEON_IDLE_PERIOD_MULTIPLIER = 2.2;
/** 状态优先级（高 → 低），用于 resolvePetVisualState 与测试断言。 */
export declare const PET_VISUAL_PRIORITY: readonly PetVisualState[];
/** 主宠仅保留三种状态的文字气泡。 */
export declare const STATE_BUBBLE_TEXT: Partial<Record<PetVisualState, string>>;
export declare const SPRITE_FRAME_INTERVAL_MS: Partial<Record<PetVisualState, number>>;
