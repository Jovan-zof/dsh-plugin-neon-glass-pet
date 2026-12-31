export declare const name = "dsh-plugin-neon-glass-pet";
export interface DshHostContext {
    [key: string]: unknown;
}
/**
 * Host-side Cordis plugin entry.
 * Intentionally a lightweight no-op: this is a pure client skin plugin with
 * zero LLM tool registration, zero prompt injection, and zero token overhead.
 */
export declare function apply(_ctx?: DshHostContext): void;
declare const _default: {
    name: string;
    apply: typeof apply;
};
export default _default;
