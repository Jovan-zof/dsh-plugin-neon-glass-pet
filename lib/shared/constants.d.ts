import type { GlassMaterial, NeonTierVisual, PetPlacement, PetSpecies, PetVisualState, PluginPreferences, ReasoningEffortTier, SubagentRoleBadge } from './types';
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
/** 宠物像素尺寸（CSS px）。 */
export declare const PET_WIDTH = 72;
export declare const PET_HEIGHT = 72;
export declare const MINI_PET_WIDTH = 44;
export declare const MINI_PET_HEIGHT = 44;
/** 子宠物与主宠物的间距。 */
export declare const SQUAD_GAP_PX = 8;
/** 指针位移阈值：< 5px 判为点击抚摸，>= 5px 进入拖拽。 */
export declare const DRAG_THRESHOLD_PX = 5;
/** 松手时宠物底边与输入框上沿的最大吸附距离。 */
export declare const SNAP_DISTANCE_PX = 28;
/** 磁吸时水平中心允许超出输入框左右边缘的像素。 */
export declare const SNAP_HORIZONTAL_MARGIN_PX = 16;
/** docked 时宠物底边相对输入框上沿的 2px 重叠。 */
export declare const DOCK_BOTTOM_OFFSET_PX = 2;
/** floating 渲染时视口安全边距。 */
export declare const VIEWPORT_SAFE_MARGIN_PX = 12;
/** 落座回弹微压动画时长。 */
export declare const LANDING_BOUNCE_MS = 180;
/** 保存的 railRatio 合法范围。 */
export declare const RAIL_RATIO_MIN = 0.04;
export declare const RAIL_RATIO_MAX = 0.9;
/** 默认吸附位置（输入框宽度的 8% 处）。 */
export declare const DEFAULT_RAIL_RATIO = 0.08;
export declare const DEFAULT_PET_PLACEMENT: PetPlacement;
/** 主宠物位于视口右侧的比例阈值：超过后子宠物编队向左展开。 */
export declare const SQUAD_FLIP_RATIO = 0.6;
/** 抚摸/投喂互动参数。 */
export declare const PAT_AFFINITY_GAIN = 1;
export declare const PAT_COOLDOWN_MS = 3000;
export declare const PAT_ANIMATION_MS = 1800;
export declare const FEED_AFFINITY_GAIN = 5;
export declare const FEED_ANIMATION_MS = 2200;
export declare const TREATS_INITIAL = 3;
export declare const TREATS_MAX = 20;
export declare const TREATS_TURN_REWARD = 1;
export declare const HEART_PARTICLE_COUNT = 3;
export declare const IDLE_CHATTER_DELAY_MS = 30000;
export declare const BUBBLE_DEFAULT_MS = 3200;
/** 拖拽速度摆角系数与上限。 */
export declare const DRAG_TILT_FACTOR = 0.35;
export declare const DRAG_TILT_MAX_DEG = 18;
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
export declare const DEFAULT_NICKNAMES: Record<PetSpecies, string>;
export declare const SPECIES_LABELS: Record<PetSpecies, string>;
/** 推理滑块固定使用的 5 档（不含 off）。 */
export declare const CANONICAL_EFFORT_ORDER: readonly ReasoningEffortTier[];
/** 5 档推理等级对应的霓虹色板与流光周期。 */
export declare const NEON_TIER_VISUALS: Record<ReasoningEffortTier, NeonTierVisual>;
/** 待机状态下降亮比例与周期放缓倍数。 */
export declare const NEON_IDLE_OPACITY = 0.42;
export declare const NEON_IDLE_PERIOD_MULTIPLIER = 2.2;
export declare const SUBAGENT_ROLE_STYLE: Record<SubagentRoleBadge, {
    color: string;
    label: string;
}>;
/** 好感度 5 级头衔（按阈值升序）。 */
export declare const AFFINITY_TIERS: ReadonlyArray<{
    min: number;
    title: string;
}>;
export declare const BUDDY_STAT_DEFINITIONS: ReadonlyArray<{
    key: 'debugging' | 'patience' | 'chaos' | 'wisdom' | 'snark';
    en: string;
    zh: string;
}>;
/** Snark 达到该阈值后，报错吐槽切换为更毒舌的版本。 */
export declare const HIGH_SNARK_THRESHOLD = 75;
/** 状态优先级（高 → 低），用于 resolvePetVisualState 与测试断言。 */
export declare const PET_VISUAL_PRIORITY: readonly PetVisualState[];
/** 状态气泡策略的固定文案。 */
export declare const STATE_BUBBLE_TEXT: Partial<Record<PetVisualState, string>>;
/** 各类情境台词池。 */
export declare const DIALOGUE_POOLS: {
    readonly pat: readonly ["嘿嘿，摸头好舒服～", "再摸一下下嘛！", "本鲸今天也很努力哦！", "手感不错吧？", "好耶，摸鱼时间！"];
    readonly feed: readonly ["啊呜！小鱼干最棒了！", "咔嚓咔嚓，能量满格！", "谢谢你投喂，干劲十足！", "再来一条也没问题！"];
    readonly feedEmpty: "小鱼干吃光啦，多跑两轮任务就有咯～";
    readonly done: readonly ["收工交卷！", "搞定啦，击掌！", "圆满完成，耶！", "任务清零，去摸鱼咯～"];
    readonly errorSnarkLow: readonly ["哎呀，这次卡壳了…", "出了点小状况，我们再试试？", "刚才好像不太顺利，重新来一次吧。"];
    readonly errorSnarkHigh: readonly ["就这？报错的样子倒是挺有创意。", "又炸了，我怀疑编译器在针对我们。", "稳住了！才怪。来看看日志吧。", "这报错比我的毒舌还直接。"];
    readonly thinking: readonly ["深度推演中", "让我想想…", "正在脑子里跑模拟…", "推演一下下一步"];
    readonly toolShell: "执行命令中...";
    readonly toolRead: "检索代码中...";
    readonly toolEdit: "编辑代码中...";
    readonly toolOther: "调用工具中...";
    readonly streaming: "";
    readonly idleChatter: readonly ["今天的代码风平浪静～", "要不要摸摸我？", "小鱼干库存还够吗？", "我在输入框上沿待命哦～", "记得休息一下眼睛。"];
};
export declare const SPRITE_FRAME_INTERVAL_MS: Partial<Record<PetVisualState, number>>;
