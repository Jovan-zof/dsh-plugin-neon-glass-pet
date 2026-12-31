import type * as React from 'react';
/** 磨砂玻璃材质档位。 */
export type GlassMaterial = 'matte' | 'liquid' | 'solid';
/** 解析后的实际材质（受无障碍媒体查询影响可能降级为 solid）。 */
export type EffectiveGlassMaterial = GlassMaterial;
export type ColorScheme = 'light' | 'dark';
export type PetSpecies = 'whale' | 'cat' | 'otter';
export type PetMood = 'idle' | 'thinking' | 'tool' | 'streaming' | 'done' | 'error';
/** 8 种任务生命周期视觉状态，按优先级从高到低排列。 */
export type PetVisualState = 'dragging' | 'patting' | 'error' | 'done' | 'tool' | 'streaming' | 'thinking' | 'idle';
export type ReasoningEffortTier = 'off' | 'minimal' | 'low' | 'medium' | 'high' | 'max';
export type SubagentRoleBadge = 'scout' | 'builder' | 'reviewer' | 'researcher' | 'planner' | 'worker';
/** 宠物定位：吸附于输入框上沿（docked）或自由悬浮（floating）。 */
export type PetPlacement = {
    mode: 'docked';
    railRatio: number;
} | {
    mode: 'floating';
    viewportXRatio: number;
    viewportYRatio: number;
};
export interface Rect {
    left: number;
    top: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
}
export interface PluginPreferences {
    material: GlassMaterial;
    petSpecies: PetSpecies;
    neonEnabled: boolean;
    auroraEnabled: boolean;
    petEnabled: boolean;
    shiny: boolean;
    muteBubbles: boolean;
    affinity: number;
    treats: number;
    /** 自定义昵称；空字符串表示使用物种默认昵称。 */
    nickname: string;
    petPlacement: PetPlacement;
}
export interface NeonTierVisual {
    tier: ReasoningEffortTier;
    label: string;
    shortLabel: string;
    description: string;
    colors: [string, string, string, string];
    speedSec: number;
    idleSpeedSec: number;
    glowIntensity: number;
}
/** DSH modelSelection 投影中记录的选择（provider + model + reasoningEffort）。 */
export interface ModelSelectionState {
    provider?: string | null;
    model?: string | null;
    reasoningEffort?: string | null;
    providerId?: string | null;
    modelId?: string | null;
    modelName?: string | null;
    effort?: string | null;
}
/** DSH `modelSelection` 投影（dsh-agent types）。 */
export interface ModelSelectionProjection {
    readonly lastUsed: ModelSelectionState | null;
    readonly next: ModelSelectionState | null;
    [key: string]: unknown;
}
export interface ModelReasoningEffortLevel {
    readonly id: string;
    readonly name: string;
    readonly description?: string;
}
export interface ModelCatalogModel {
    readonly id: string;
    readonly name?: string;
    readonly description?: string;
    readonly reasoning?: {
        readonly efforts: readonly ModelReasoningEffortLevel[];
        readonly defaultEffort?: string;
    };
    readonly [key: string]: unknown;
}
export interface ModelProviderGroup {
    readonly id: string;
    readonly name?: string;
    readonly models: readonly ModelCatalogModel[];
    readonly [key: string]: unknown;
}
/** DSH ModelDirectory.store 快照。 */
export interface ModelDirectoryState {
    readonly current: ModelSelectionState | null;
    readonly retainedEffort?: string;
    readonly routable?: boolean | null;
    readonly groups: readonly ModelProviderGroup[];
    readonly failures?: readonly unknown[];
    readonly status?: 'idle' | 'loading' | 'ready' | 'selecting' | 'error' | string;
    readonly pending?: ModelSelectionState | null;
    readonly error?: string | null;
}
export type RemoteResultLike<T = unknown> = {
    readonly ok: true;
    readonly value?: T;
} | {
    readonly ok: false;
    readonly error?: {
        code?: string;
        message?: string;
    };
};
export interface ObservableLike<T> {
    getSnapshot(): T;
    subscribe(listener: () => void): () => void;
}
export interface ModelDirectoryHandle {
    /** DSH 0.4 ModelDirectory.store（useSyncExternalStore 兼容）。 */
    store?: ObservableLike<ModelDirectoryState>;
    /** 兼容旧脚手架：目录状态直接挂载在目录对象上。 */
    catalogState?: {
        groups?: readonly ModelProviderGroup[];
        models?: readonly ModelCatalogModel[];
        [key: string]: unknown;
    };
    load?: () => Promise<unknown> | unknown;
    select?: (selection: {
        provider: string;
        model: string;
        reasoningEffort?: string;
    }) => Promise<RemoteResultLike<void> | unknown> | RemoteResultLike<void> | unknown;
}
export interface ModelDirectoriesService {
    directoryFor?: (sessionId?: string | null) => ModelDirectoryHandle | null | undefined;
    /** 共享模型目录（ObservableSnapshot<{ value: { groups } | null }>）。 */
    catalogState?: ObservableLike<{
        value?: {
            groups?: readonly ModelProviderGroup[];
        } | null;
    }>;
    subscribe?: (listener: () => void) => (() => void) | void;
}
/** DSH agentTeam 投影（dsh-agent-team types）。 */
export interface TeamTaskView {
    id: string;
    revision?: number;
    subject?: string;
    title?: string;
    description?: string;
    status?: string;
    ownerId?: string | null;
    ownerName?: string | null;
    assignee?: string | null;
    [key: string]: unknown;
}
export interface TeamMemberView {
    id?: string;
    sessionId?: string;
    name?: string;
    label?: string;
    role?: string;
    status?: string;
}
export interface AgentTeamProjection {
    enabled?: boolean;
    tasks?: TeamTaskView[];
    failure?: string;
    mode?: {
        enabled?: boolean;
        locked?: boolean;
        inherited?: boolean;
    };
    members?: TeamMemberView[];
}
/** DSH subagentCatalog 条目（dsh-subagent projection-types）。 */
export interface SubagentCatalogItem {
    id: string;
    createdAt?: number;
    mode?: string;
    label?: string;
    name?: string;
    sessionId?: string;
    childSessionId?: string;
    parentId?: string;
    parentSessionId?: string;
    title?: string;
    role?: string;
    status?: string;
    state?: string;
    isRunning?: boolean;
    active?: boolean;
    error?: string | null;
    needsAttention?: boolean;
    updatedAt?: number;
    startedAt?: number;
    completedAt?: number;
}
export interface SubagentTimingEntry {
    sessionId?: string;
    id?: string;
    status?: string;
    settledMs?: number;
    active?: {
        since: number;
        through: number;
    };
    lastTurnCompleted?: boolean;
    lastTurnEndedAt?: number;
    startedAt?: number;
    finishedAt?: number;
    completedAt?: number;
}
export interface SessionSummary {
    id: string;
    parentId?: string | null;
    parentSessionId?: string | null;
    origin?: string | null;
    title?: string;
    displayTitle?: string;
    label?: string;
    name?: string;
    role?: string;
    mode?: string;
    status?: string;
    state?: string;
    running?: boolean;
    isRunning?: boolean;
    isStreaming?: boolean;
    activeTool?: string | null;
    pendingTools?: unknown[];
    error?: unknown | null;
    subagent?: unknown | null;
    retainedBy?: Record<string, number>;
    updatedAt?: number;
    projectionValues?: {
        subagentTiming?: SubagentTimingEntry;
        tokenUsage?: unknown;
        [key: string]: unknown;
    } | null;
    [key: string]: unknown;
}
/** DSH `SessionSnapshot` 的真实字段子集 + 宽松兼容字段。 */
export interface SessionSnapshot {
    id?: string;
    sessionId?: string;
    origin?: string | null;
    subagent?: {
        address?: {
            parentSessionId?: string;
            childSessionId?: string;
            mode?: string;
        };
    } | null;
    parentId?: string | null;
    running?: boolean;
    blank?: boolean;
    openState?: string;
    openError?: unknown;
    lastAgentError?: string | null;
    promptError?: unknown;
    status?: string;
    phase?: string;
    isRunning?: boolean;
    isStreaming?: boolean;
    isThinking?: boolean;
    activeTool?: string | null;
    error?: unknown | null;
    updatedAt?: number;
    values?: SessionProjectionMap;
    projections?: SessionProjectionMap;
}
export interface SessionProjectionMap {
    modelSelection?: ModelSelectionProjection;
    agentTeam?: AgentTeamProjection;
    subagentCatalog?: SubagentCatalogItem[] | Record<string, SubagentCatalogItem> | {
        items?: SubagentCatalogItem[];
    };
    subagentTiming?: SubagentTimingEntry | Record<string, SubagentTimingEntry>;
    turnOutline?: {
        turns?: unknown[];
        draft?: string;
    };
    status?: {
        phase?: string;
        state?: string;
        isRunning?: boolean;
        isStreaming?: boolean;
        thinking?: boolean;
        toolRunning?: boolean;
        activeTool?: string | null;
        error?: unknown | null;
    };
    turn?: {
        status?: string;
        phase?: string;
        streaming?: boolean;
        thinking?: boolean;
        activeTools?: unknown[];
        error?: unknown | null;
    };
    [key: string]: unknown;
}
export interface SessionProjectionSnapshot {
    state?: string;
    error?: unknown;
    values?: SessionProjectionMap;
    [key: string]: unknown;
}
export interface SessionListState {
    ids?: string[];
    byId?: Record<string, SessionSummary>;
    phase?: string;
    projectionsBySession?: Readonly<Record<string, SessionProjectionSnapshot>>;
    [key: string]: unknown;
}
/** 兼容旧脚手架：把列表状态与当前激活 id 扁平化的形态。 */
export interface SessionsStoreState extends SessionListState {
    activeId?: string | null;
    currentId?: string | null;
    selectedId?: string | null;
    list?: SessionSummary[];
    snapshotsBySession?: Record<string, SessionSnapshot>;
}
export interface SessionStatusEntry {
    running?: boolean;
    pendingInteraction?: unknown;
    completionUnread?: boolean;
    completionFailed?: boolean;
    [key: string]: unknown;
}
export type SessionStatusSnapshot = ReadonlyMap<string, SessionStatusEntry> | Readonly<Record<string, SessionStatusEntry>>;
export interface SessionsService {
    /** DSH 真实接口：ObservableSnapshot<SessionListState>。 */
    list?: ObservableLike<SessionListState>;
    binding?: (id: string) => {
        sessionId?: string;
        session?: unknown;
    } | undefined;
    subagentAddress?: (id: string) => {
        parentSessionId?: string;
        childSessionId?: string;
        mode?: string;
    } | undefined;
    refreshProjections?: (id: string) => Promise<void>;
    getState?: () => SessionsStoreState;
    state?: SessionsStoreState;
    activeSessionId?: string | null;
    getActiveSessionId?: () => string | null | undefined;
    getSnapshot?: (sessionId?: string | null) => SessionSnapshot | null | undefined;
    getProjection?: <T = unknown>(sessionId: string | null | undefined, key: string) => T | undefined;
    listRows?: () => SessionSummary[];
    subscribe?: (listener: () => void) => (() => void) | void;
    onChange?: (listener: () => void) => (() => void) | void;
}
export interface ThemeSnapshot {
    active?: {
        id?: string;
        name?: string;
        colorScheme?: ColorScheme;
        tokens?: Record<string, string>;
    };
    colorScheme?: ColorScheme;
    preference?: string;
    [key: string]: unknown;
}
export interface ThemeService {
    getTheme?: () => ThemeSnapshot | null | undefined;
    onChange?: (listener: (theme: ThemeSnapshot) => void) => (() => void) | void;
    subscribe?: (listener: (theme: ThemeSnapshot) => void) => (() => void) | void;
}
export interface SidebarRightService {
    /** DSH 真实接口：打开 dsh-resource:// 资源。 */
    openResource?: (uri: string, options?: {
        kind?: string;
        preferNewPane?: boolean;
        [key: string]: unknown;
    }) => void;
    /** 浏览器/脚手架兼容别名。 */
    open?: (uriOrOptions: string | {
        uri: string;
        title?: string;
        focus?: boolean;
    }) => void;
    show?: (uri: string) => void;
    mounted?: ObservableLike<string | undefined>;
}
export interface ConfigFormHandle {
    get?: (key: string) => unknown;
    set?: (key: string, value: unknown) => Promise<unknown> | unknown;
}
export interface ConfigFormsService {
    get?: (formId: string) => ConfigFormHandle | null | undefined;
}
export interface RemoteService {
    session?: {
        selectModel?: (request: {
            sessionId: string;
            provider: string;
            model: string;
            reasoningEffort?: string;
        }) => Promise<RemoteResultLike<unknown> | unknown> | unknown;
    };
    subagents?: {
        selectModelByUser?: (request: {
            childSessionId: string;
            provider: string;
            model: string;
            reasoningEffort?: string;
        }) => Promise<RemoteResultLike<unknown> | unknown> | unknown;
    };
    agentTeams?: {
        setEnabled?: (sessionId: string, enabled: boolean) => Promise<RemoteResultLike<void> | unknown> | unknown;
    };
    $on?: (event: string, listener: (...args: unknown[]) => void) => (() => void) | void;
}
/** DSH session 槽位注入的运行时 hooks（Subset，可缺省，组件内部容错）。 */
export interface SlotStandardHooks {
    useSession?: <T = unknown>(selector: (snapshot: SessionSnapshot) => T) => T;
    useSessions?: <T = unknown>(selector: (state: SessionListState) => T) => T;
    useProjection?: {
        <T = unknown>(key: string): T | undefined;
        <T = unknown, R = unknown>(key: string, selector: (value: T | undefined) => R): R;
    };
    useSessionStatus?: <T = unknown>(selector: (statuses: SessionStatusSnapshot) => T) => T;
    useChat?: <T = unknown>(selector: (chat: unknown) => T) => T;
    useDocumentPortal?: () => React.ComponentType<{
        children?: React.ReactNode;
    }>;
    useTheme?: <T = unknown>(selector: (theme: ThemeSnapshot) => T) => T;
}
export interface SlotComponentProps extends SlotStandardHooks {
    sessionId?: string | null;
    ctx?: DshClientContext;
    [key: string]: unknown;
}
export interface SlotEntryDefinition {
    id?: string;
    key?: string;
    order?: number;
    priority?: number;
    label?: string | (() => string);
    [key: string]: unknown;
}
export type SlotRegistrationResult = (() => void) | void;
export interface SlotsService {
    /** DSH 真实接口：等待槽位声明后注册贡献；返回幂等 disposer。 */
    inject?: (slotName: string, callback: () => SlotRegistrationResult | Iterable<SlotRegistrationResult>) => (() => void) | void;
    register?: (entry: {
        name: string;
    } & SlotEntryDefinition, component: React.ComponentType<SlotComponentProps>) => SlotRegistrationResult;
    add?: (slotName: string, entry: SlotEntryDefinition | React.ComponentType<SlotComponentProps>) => SlotRegistrationResult;
    contribute?: (slotName: string, entry: SlotEntryDefinition | React.ComponentType<SlotComponentProps>) => SlotRegistrationResult;
}
export interface DshClientContext {
    slots?: SlotsService;
    effect?: (fn: () => (() => void) | void) => (() => void) | void;
    on?: (event: string, listener: (...args: unknown[]) => void) => (() => void) | void;
    inject?: (deps: string[] | Record<string, unknown>, callback: (injectedCtx: DshClientContext) => (() => void) | void) => (() => void) | void;
    get?: <T = unknown>(serviceName: string) => T | undefined;
    [key: string]: unknown;
}
export interface BuddyStats {
    debugging: number;
    patience: number;
    chaos: number;
    wisdom: number;
    snark: number;
}
export interface ComposerRect {
    left: number;
    top: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
}
export interface ViewportSize {
    width: number;
    height: number;
}
export interface SubagentPetInput {
    id: string;
    parentId: string;
    name: string;
    label: string;
    role: string;
    mode: string;
    status: 'running' | 'done' | 'error' | 'attention' | 'idle';
    taskSubject: string | null;
    speciesVariant: PetSpecies;
}
export type SubagentPetPhase = 'active' | 'celebrating' | 'exiting' | 'attention';
export interface SubagentPetEntry extends SubagentPetInput {
    phase: SubagentPetPhase;
    roleBadge: SubagentRoleBadge;
    roleColor: string;
    enteredAt: number;
    phaseChangedAt: number;
    celebrating: boolean;
}
export interface ToolSignal {
    family: 'shell' | 'read' | 'edit' | 'other';
    name: string;
}
