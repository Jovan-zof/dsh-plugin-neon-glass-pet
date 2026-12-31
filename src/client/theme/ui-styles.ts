/** 插件自有 UI（宠物舞台、滑块、模型菜单、团队开关、模态框、顶栏菜单）的注入样式。 */
export function buildUiCss(): string {
  return `
.ngp-stage {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 66;
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif);
}

/* ---------- 状态气泡（仅主宠三种状态；显式高对比实色，不依赖玻璃变量） ---------- */
.ngp-bubble {
  position: fixed;
  pointer-events: none;
  z-index: 67;
  box-sizing: border-box;
  max-width: 156px;
  padding: 3px 8px;
  border-radius: 9px;
  font-size: 10.5px;
  line-height: 1.4;
  font-weight: 600;
  letter-spacing: 0.01em;
  color: #e5e7eb;
  background: #0f172a;
  border: 1px solid #334155;
  box-shadow: 0 6px 16px rgba(2, 6, 23, 0.38);
  white-space: nowrap;
  animation: ngp-bubble-in 160ms ease-out;
}
html[data-ngp-scheme="light"] .ngp-bubble {
  color: #0f172a;
  background: #ffffff;
  border-color: #cbd5e1;
}
.ngp-bubble[data-ngp-state="done"] {
  border-color: rgba(34, 197, 94, 0.72);
  box-shadow: 0 6px 16px rgba(34, 197, 94, 0.24);
}
@keyframes ngp-bubble-in {
  from { opacity: 0; transform: translateY(3px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ---------- 主宠物（36×36px） ---------- */
.ngp-pet {
  position: fixed;
  width: 36px;
  height: 36px;
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: inherit;
  cursor: grab;
  pointer-events: auto;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  display: grid;
  place-items: center;
  outline: none;
  filter: drop-shadow(0 4px 6px rgba(2, 6, 23, 0.35));
  transition: filter 160ms ease;
  z-index: 67;
}
.ngp-pet:focus-visible {
  box-shadow: 0 0 0 2px var(--dsh-neon-color-2, #6366f1);
}
.ngp-pet[data-dragging="true"] {
  cursor: grabbing;
  z-index: 69;
  filter: drop-shadow(0 10px 14px rgba(2, 6, 23, 0.45));
}
.ngp-pet[data-team-crown="true"] {
  filter: drop-shadow(0 4px 10px rgba(250, 204, 21, 0.42));
}
.ngp-pet-sprite {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  transform-origin: center bottom;
}
.ngp-pet-sprite svg,
.ngp-mini-sprite svg {
  display: block;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
  shape-rendering: crispEdges;
}
.ngp-pet[data-landing="true"] .ngp-pet-sprite {
  animation: ngp-land 180ms cubic-bezier(0.2, 0.9, 0.3, 1.3);
}
.ngp-pet[data-refuse="true"] .ngp-pet-sprite {
  animation: ngp-shake 0.14s linear 3;
}
.ngp-pet[data-ngp-state="idle"] .ngp-pet-sprite {
  animation: ngp-breathe 2.6s ease-in-out infinite;
}
.ngp-pet[data-ngp-state="thinking"] .ngp-pet-sprite {
  animation: ngp-bob 1.4s ease-in-out infinite;
}
.ngp-pet[data-ngp-state="tool"] .ngp-pet-sprite {
  animation: ngp-bob 0.7s ease-in-out infinite;
}
.ngp-pet[data-ngp-state="streaming"] .ngp-pet-sprite {
  animation: ngp-sway 0.8s ease-in-out infinite;
}
.ngp-pet[data-ngp-state="done"] .ngp-pet-sprite {
  animation: ngp-hop 0.5s ease-in-out infinite;
}
.ngp-pet[data-ngp-state="error"] .ngp-pet-sprite {
  animation: ngp-shake 0.16s linear infinite;
}
.ngp-pet[data-ngp-state="patting"] .ngp-pet-sprite {
  animation: ngp-hop 0.42s ease-in-out infinite;
}
/* 拖动挣扎：只由像素帧驱动，不做拉伸/压扁/倾斜变形 */
.ngp-pet[data-ngp-state="dragging"] .ngp-pet-sprite,
.ngp-mini[data-ngp-state="dragging"] .ngp-mini-sprite {
  animation: none;
}
@keyframes ngp-breathe {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-1.5px) scale(1.02); }
}
@keyframes ngp-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-3px); }
}
@keyframes ngp-sway {
  0%, 100% { transform: rotate(-3deg); }
  50% { transform: rotate(3deg); }
}
@keyframes ngp-hop {
  0%, 100% { transform: translateY(0) scale(1); }
  45% { transform: translateY(-6px) scale(1.04, 0.96); }
}
@keyframes ngp-shake {
  0% { transform: translateX(-2px) rotate(-3deg); }
  50% { transform: translateX(2px) rotate(3deg); }
  100% { transform: translateX(-2px) rotate(-3deg); }
}
@keyframes ngp-land {
  0% { transform: scale(1.1, 0.86) translateY(2px); }
  60% { transform: scale(0.96, 1.06) translateY(-1px); }
  100% { transform: scale(1) translateY(0); }
}

/* 爱心 / 小鱼干粒子 */
.ngp-particle {
  position: fixed;
  pointer-events: none;
  z-index: 68;
  font-size: 11px;
  line-height: 1;
  animation: ngp-float-up 1.8s ease-out forwards;
  filter: drop-shadow(0 2px 3px rgba(236, 72, 153, 0.42));
}
.ngp-particle[data-kind="fish"] {
  font-size: 12px;
  animation-duration: 2.2s;
}
@keyframes ngp-float-up {
  0% { opacity: 0; transform: translate(0, 0) scale(0.7); }
  18% { opacity: 1; transform: translate(0, -8px) scale(1.05); }
  100% { opacity: 0; transform: translate(var(--ngp-drift, 0px), -34px) scale(0.85); }
}

/* ---------- 子宠物（与主宠同款 36×36，无角色色环/道具/气泡） ---------- */
.ngp-mini {
  position: fixed;
  width: 36px;
  height: 36px;
  box-sizing: border-box;
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: 10px;
  background: transparent;
  pointer-events: auto;
  cursor: grab;
  display: grid;
  place-items: center;
  z-index: 66;
  outline: none;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  filter: drop-shadow(0 4px 6px rgba(2, 6, 23, 0.35));
  transition: opacity 420ms ease, filter 160ms ease;
}
.ngp-mini:focus-visible {
  box-shadow: 0 0 0 2px var(--dsh-neon-color-2, #6366f1);
}
.ngp-mini[data-external="true"] {
  cursor: pointer;
}
.ngp-mini[data-dragging="true"] {
  cursor: grabbing;
  z-index: 69;
  filter: drop-shadow(0 10px 14px rgba(2, 6, 23, 0.45));
}
.ngp-mini[data-phase="celebrating"] {
  animation: ngp-celebrate 0.5s ease-in-out infinite alternate;
}
.ngp-mini[data-phase="exiting"] {
  opacity: 0;
  transform: scale(0.86) translateY(6px);
}
.ngp-mini[data-ngp-state="error"] .ngp-mini-sprite {
  animation: ngp-shake 0.16s linear infinite;
}
.ngp-mini[data-ngp-state="streaming"] .ngp-mini-sprite {
  animation: ngp-sway 0.9s ease-in-out infinite;
}
@keyframes ngp-celebrate {
  from { transform: translateY(0) scale(1); }
  to { transform: translateY(-5px) scale(1.08); }
}
.ngp-mini-sprite {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}

.ngp-squad-badge {
  position: fixed;
  pointer-events: auto;
  cursor: pointer;
  height: 20px;
  padding: 0 7px;
  margin: 0;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.4));
  background: #0f172a;
  color: #e5e7eb;
  font-size: 10.5px;
  font-weight: 700;
  letter-spacing: 0.02em;
  z-index: 67;
  box-shadow: 0 4px 12px rgba(2, 6, 23, 0.35);
  white-space: nowrap;
}
html[data-ngp-scheme="light"] .ngp-squad-badge {
  background: #ffffff;
  color: #0f172a;
  border-color: #cbd5e1;
}
.ngp-squad-badge:hover {
  border-color: var(--dsh-neon-color-2, #6366f1);
}

/* ---------- 通用浮层面板（portal 浮层高不透明度实色，保证可读） ---------- */
.ngp-panel {
  background: #0f172a;
  color: #f1f5f9;
  border: 1px solid #334155;
  box-shadow: 0 18px 48px rgba(2, 6, 23, 0.5);
  border-radius: 14px;
}
html[data-ngp-scheme="light"] .ngp-panel {
  background: #ffffff;
  color: #0f172a;
  border-color: #cbd5e1;
  box-shadow: 0 18px 48px rgba(15, 23, 42, 0.18);
}

.ngp-overflow-list {
  position: fixed;
  z-index: 74;
  min-width: 196px;
  max-width: 268px;
  max-height: 244px;
  overflow: auto;
  padding: 7px;
  pointer-events: auto;
  font-size: 11.5px;
}
.ngp-overflow-title {
  font-size: 10.5px;
  font-weight: 700;
  opacity: 0.72;
  padding: 2px 6px 5px;
}
.ngp-overflow-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 5px 7px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  text-align: left;
  font-size: 11.5px;
  cursor: pointer;
}
.ngp-overflow-item:hover {
  background: rgba(148, 163, 184, 0.18);
}
.ngp-overflow-item[disabled] {
  opacity: 0.55;
  cursor: default;
}
.ngp-overflow-item-text {
  display: flex;
  flex-direction: column;
  min-width: 0;
  gap: 1px;
}
.ngp-overflow-item-name {
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ngp-overflow-item-task {
  font-size: 10px;
  opacity: 0.7;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* ---------- 按钮 ---------- */
.ngp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 28px;
  padding: 0 11px;
  border-radius: 8px;
  border: 1px solid #475569;
  background: #1e293b;
  color: #e2e8f0;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.ngp-btn:hover {
  background: #273449;
}
.ngp-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.ngp-btn[data-primary="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
  background: color-mix(in srgb, var(--dsh-neon-color-2, #6366f1) 42%, #1e293b);
  color: #ffffff;
}
html[data-ngp-scheme="light"] .ngp-btn {
  border-color: #cbd5e1;
  background: #f1f5f9;
  color: #0f172a;
}
html[data-ngp-scheme="light"] .ngp-btn:hover {
  background: #e2e8f0;
}
html[data-ngp-scheme="light"] .ngp-btn[data-primary="true"] {
  background: var(--dsh-neon-color-2, #6366f1);
  color: #ffffff;
}

/* ---------- 模态确认框（不透明实色卡片 + 深色蒙层；matte/liquid/solid × light/dark 全组合可读） ---------- */
.ngp-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 85;
  background: rgba(2, 6, 23, 0.62);
  display: grid;
  place-items: center;
  pointer-events: auto;
  padding: 12px;
}
html[data-ngp-scheme="light"] .ngp-modal-backdrop {
  background: rgba(15, 23, 42, 0.48);
}
.ngp-modal {
  width: min(380px, 100%);
  box-sizing: border-box;
  padding: 16px;
  font-size: 12px;
  line-height: 1.55;
  pointer-events: auto;
  border-radius: 14px;
  background: #0f172a;
  color: #f1f5f9;
  border: 1px solid #334155;
  box-shadow: 0 18px 48px rgba(2, 6, 23, 0.55);
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}
html[data-ngp-material][data-ngp-scheme="dark"] .ngp-modal {
  background: #0f172a;
  color: #f1f5f9;
  border-color: #334155;
}
html[data-ngp-material][data-ngp-scheme="light"] .ngp-modal {
  background: #ffffff;
  color: #0f172a;
  border-color: #cbd5e1;
}
.ngp-modal-title {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 800;
  color: inherit;
}
.ngp-modal-desc {
  margin: 0 0 6px;
  color: #cbd5e1;
}
html[data-ngp-scheme="light"] .ngp-modal-desc {
  color: #334155;
}
.ngp-modal-warn {
  margin: 0 0 12px;
  padding: 8px 10px;
  border-radius: 9px;
  font-size: 11px;
  color: #fde68a;
  background: rgba(245, 158, 11, 0.18);
  border: 1px solid rgba(245, 158, 11, 0.58);
}
html[data-ngp-scheme="light"] .ngp-modal-warn {
  color: #92400e;
  background: #fffbeb;
  border-color: #f59e0b;
}
.ngp-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  margin-top: 12px;
}
.ngp-modal [role="alert"] {
  color: #fca5a5;
  font-weight: 600;
}
html[data-ngp-scheme="light"] .ngp-modal [role="alert"] {
  color: #b91c1c;
}

/* ---------- Obsidian-Prism 风格推理滑块 ---------- */
.ngp-effort {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 2px;
  box-sizing: border-box;
  color: var(--dsw-alias-label-primary, #e2e8f0);
  font-size: 11px;
  font-weight: 600;
  user-select: none;
  -webkit-user-select: none;
  flex: none;
}
.ngp-effort-title {
  font-size: 10.5px;
  opacity: 0.72;
  white-space: nowrap;
  letter-spacing: 0.02em;
}
.ngp-effort-track {
  position: relative;
  width: 106px;
  height: 28px;
  flex: none;
  border-radius: 999px;
  cursor: pointer;
  touch-action: none;
  outline: none;
}
.ngp-effort-track:focus-visible {
  box-shadow: 0 0 0 2px var(--dsh-neon-color-2, #6366f1);
}
.ngp-effort-rail {
  position: absolute;
  inset: 0;
  border-radius: 999px;
  overflow: hidden;
  background: linear-gradient(180deg, #1c2030 0%, #12141f 56%, #0c0e17 100%);
  box-shadow:
    inset 0 2px 3px rgba(0, 0, 0, 0.55),
    inset 0 -1px 0 rgba(255, 255, 255, 0.05),
    inset 0 0 0 1px rgba(255, 255, 255, 0.10),
    0 0 calc(3px + 12px * var(--ngp-effort-energy, 0.3)) color-mix(in srgb, var(--ngp-tier-2, #6366f1) 52%, transparent);
  transition: box-shadow 220ms ease;
}
.ngp-effort[data-dragging="true"] .ngp-effort-rail {
  box-shadow:
    inset 0 2px 3px rgba(0, 0, 0, 0.55),
    inset 0 0 0 1px rgba(255, 255, 255, 0.18),
    0 0 calc(7px + 16px * var(--ngp-effort-energy, 0.3)) color-mix(in srgb, var(--ngp-tier-2, #6366f1) 68%, transparent);
}
.ngp-effort-fill {
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  width: calc(14px + (100% - 28px) * var(--ngp-effort-progress, 0));
  border-radius: 14px 0 0 14px;
  overflow: hidden;
  pointer-events: none;
  background: linear-gradient(
    90deg,
    color-mix(in srgb, var(--ngp-tier-1, #34d399) 44%, transparent) 0%,
    var(--ngp-tier-1, #34d399) 20%,
    var(--ngp-tier-2, #2dd4bf) 56%,
    var(--ngp-tier-3, #22d3ee) 84%,
    var(--ngp-tier-4, #6ee7b7) 100%
  );
  transition: width 200ms cubic-bezier(0.22, 1, 0.36, 1);
}
.ngp-effort[data-dragging="true"] .ngp-effort-fill {
  transition: width 70ms linear;
}
.ngp-effort-energy {
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: linear-gradient(100deg, transparent 12%, rgba(255, 255, 255, 0.36) 46%, rgba(255, 255, 255, 0.06) 62%, transparent 88%);
  animation: ngp-effort-sweep 2.4s linear infinite;
}
@keyframes ngp-effort-sweep {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}
.ngp-effort-stars {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: var(--ngp-effort-energy, 0.3);
  transition: opacity 200ms ease;
}
.ngp-effort[data-dragging="true"] .ngp-effort-stars {
  opacity: 1;
}
.ngp-effort-star {
  position: absolute;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 0 5px rgba(255, 255, 255, 0.95), 0 0 9px var(--ngp-tier-3, #38bdf8);
  animation: ngp-effort-star-drift var(--ngp-star-dur, 2s) linear var(--ngp-star-delay, 0s) infinite;
  pointer-events: none;
}
.ngp-effort-star[data-active="false"] {
  display: none;
}
@keyframes ngp-effort-star-drift {
  0% { transform: translate3d(0, 0, 0) scale(0.7); opacity: 0; }
  12% { opacity: 1; }
  50% { transform: translate3d(calc(var(--ngp-star-drift, 80px) * -0.5), 0, 0) scale(1); }
  88% { opacity: 1; }
  100% { transform: translate3d(calc(var(--ngp-star-drift, 80px) * -1), 0, 0) scale(0.7); opacity: 0; }
}
.ngp-effort-ticks {
  position: absolute;
  inset: 0;
  pointer-events: none;
}
.ngp-effort-tick {
  position: absolute;
  top: 50%;
  width: 3px;
  height: 3px;
  margin: -1.5px 0 0 -1.5px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.26);
  transition: background-color 140ms ease, box-shadow 140ms ease;
}
.ngp-effort-tick[data-on="true"] {
  background: rgba(255, 255, 255, 0.94);
  box-shadow: 0 0 5px rgba(255, 255, 255, 0.72);
}
.ngp-effort-knob {
  position: absolute;
  top: 50%;
  left: calc(14px + (100% - 28px) * var(--ngp-effort-progress, 0));
  width: 28px;
  height: 28px;
  margin: -14px 0 0 -14px;
  border-radius: 50%;
  background: radial-gradient(circle at 36% 30%, #ffffff 0%, #f8fafc 55%, #e2e8f0 100%);
  box-shadow:
    0 2px 6px rgba(0, 0, 0, 0.42),
    0 0 0 1px rgba(255, 255, 255, 0.6),
    0 0 calc(5px + 7px * var(--ngp-effort-energy, 0)) color-mix(in srgb, var(--ngp-tier-3, #22d3ee) 55%, transparent);
  pointer-events: none;
  transition: left 200ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 200ms ease;
  will-change: left;
}
.ngp-effort-track[data-dragging="true"] .ngp-effort-knob {
  transition: left 70ms linear, box-shadow 140ms ease;
}
.ngp-effort-value {
  position: relative;
  min-width: 40px;
  text-align: left;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.01em;
  white-space: nowrap;
  color: var(--ngp-tier-4, #e2e8f0);
  text-shadow: 0 0 calc(4px + 5px * var(--ngp-effort-energy, 0.4)) color-mix(in srgb, var(--ngp-tier-2, #6366f1) 85%, transparent);
  animation: ngp-effort-bloom 400ms cubic-bezier(0.16, 1, 0.3, 1);
}
html[data-ngp-scheme="light"] .ngp-effort-value {
  color: color-mix(in srgb, var(--ngp-tier-2, #6366f1) 70%, #0f172a);
}
@keyframes ngp-effort-bloom {
  0% { opacity: 0.55; transform: scale(0.92); filter: brightness(1); }
  30% { opacity: 1; transform: scale(1.14); filter: brightness(1.6); text-shadow: 0 0 14px #ffffff, 0 0 22px var(--ngp-tier-2, #6366f1); }
  100% { opacity: 1; transform: scale(1); filter: brightness(1); }
}
.ngp-effort-standard {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 10px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(148, 163, 184, 0.24));
  background: var(--dsw-specific-input-major, rgba(148, 163, 184, 0.10));
  color: var(--dsw-alias-label-secondary, #94a3b8);
  font-size: 11px;
  font-weight: 600;
  opacity: 0.9;
  flex: none;
  cursor: default;
}

/* ---------- 模型切换按钮与 portal 菜单 ---------- */
.ngp-model-btn {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  max-width: 148px;
  padding: 0 9px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(148, 163, 184, 0.32));
  background: var(--dsw-specific-input-major, rgba(148, 163, 184, 0.12));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  user-select: none;
  flex: none;
  transition: border-color 160ms ease, background 160ms ease;
}
.ngp-model-btn:hover:not(:disabled) {
  border-color: var(--dsh-neon-color-2, #6366f1);
}
.ngp-model-btn:disabled {
  opacity: 0.55;
  cursor: default;
}
.ngp-model-btn[aria-expanded="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
}
.ngp-model-btn-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
}
.ngp-model-btn-caret {
  font-size: 9px;
  opacity: 0.7;
  flex: none;
}
.ngp-model-menu {
  position: fixed;
  z-index: 78;
  box-sizing: border-box;
  overflow: auto;
  padding: 6px;
  pointer-events: auto;
  font-size: 12px;
}
.ngp-model-group + .ngp-model-group {
  margin-top: 4px;
  padding-top: 4px;
  border-top: 1px solid rgba(148, 163, 184, 0.22);
}
.ngp-model-group-title {
  font-size: 10px;
  font-weight: 700;
  opacity: 0.65;
  padding: 3px 8px 4px;
  letter-spacing: 0.03em;
}
.ngp-model-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  padding: 6px 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  text-align: left;
  font-size: 12px;
  cursor: pointer;
}
.ngp-model-item:hover,
.ngp-model-item[data-active="true"] {
  background: rgba(148, 163, 184, 0.18);
}
html[data-ngp-scheme="dark"] .ngp-model-item:hover,
html[data-ngp-scheme="dark"] .ngp-model-item[data-active="true"] {
  background: rgba(148, 163, 184, 0.2);
}
.ngp-model-item[data-current="true"] {
  color: var(--dsh-neon-color-2, #6366f1);
  font-weight: 700;
}
.ngp-model-item-name {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.ngp-model-item-check {
  flex: none;
  font-size: 11px;
}
.ngp-model-empty {
  padding: 10px 8px;
  opacity: 0.7;
  font-size: 11.5px;
}

/* 控件旁的内联错误提示（不再使用宠物气泡） */
.ngp-inline-error {
  display: inline-flex;
  align-items: center;
  max-width: 190px;
  height: 24px;
  padding: 0 8px;
  box-sizing: border-box;
  border-radius: 999px;
  font-size: 10.5px;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: #fecaca;
  background: rgba(127, 29, 29, 0.9);
  border: 1px solid rgba(248, 113, 113, 0.72);
}
html[data-ngp-scheme="light"] .ngp-inline-error {
  color: #991b1b;
  background: #fef2f2;
  border-color: #f87171;
}

/* ---------- 团队开关 ---------- */
.ngp-team-switch {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(148, 163, 184, 0.32));
  background: var(--dsw-specific-input-major, rgba(148, 163, 184, 0.12));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  font-size: 11px;
  font-weight: 650;
  cursor: pointer;
  user-select: none;
  flex: none;
  width: auto;
  transition: border-color 180ms ease, background 180ms ease, box-shadow 180ms ease;
}
.ngp-team-switch[data-enabled="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
  background: color-mix(in srgb, var(--dsh-neon-color-2, #6366f1) 20%, transparent);
  box-shadow: 0 0 12px color-mix(in srgb, var(--dsh-neon-color-2, #6366f1) 35%, transparent);
}
.ngp-team-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: rgba(148, 163, 184, 0.8);
  transition: background 180ms ease, box-shadow 180ms ease;
}
.ngp-team-switch[data-enabled="true"] .ngp-team-dot {
  background: #34d399;
  box-shadow: 0 0 8px #34d399;
}
.ngp-team-switch[data-locked="true"] {
  cursor: not-allowed;
  opacity: 0.78;
}
.ngp-team-switch[data-locked="true"] .ngp-team-dot {
  background: #f59e0b;
  box-shadow: none;
}
.ngp-team-lock {
  font-size: 10px;
  opacity: 0.8;
}

/* ---------- 顶栏菜单 ---------- */
.ngp-header-btn {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 9px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l1, rgba(148, 163, 184, 0.24));
  background: var(--dsw-specific-input-major, rgba(148, 163, 184, 0.10));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  user-select: none;
  white-space: nowrap;
}
.ngp-header-btn:hover {
  border-color: var(--dsh-neon-color-2, #6366f1);
}
.ngp-header-menu {
  position: fixed;
  z-index: 76;
  width: 268px;
  max-width: calc(100vw - 16px);
  max-height: min(520px, calc(100vh - 24px));
  overflow: auto;
  padding: 10px;
  pointer-events: auto;
  font-size: 12px;
}
.ngp-menu-section {
  padding: 6px 4px;
  border-bottom: 1px solid rgba(148, 163, 184, 0.2);
}
.ngp-menu-section:last-child {
  border-bottom: 0;
  padding-bottom: 2px;
}
.ngp-menu-label {
  font-size: 10.5px;
  font-weight: 700;
  opacity: 0.68;
  margin-bottom: 5px;
  letter-spacing: 0.02em;
}
.ngp-seg {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
}
.ngp-seg-btn {
  flex: 1;
  min-width: 56px;
  height: 26px;
  padding: 0 6px;
  border-radius: 8px;
  border: 1px solid rgba(148, 163, 184, 0.34);
  background: transparent;
  color: inherit;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.ngp-seg-btn[aria-pressed="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
  background: color-mix(in srgb, var(--dsh-neon-color-2, #6366f1) 24%, transparent);
}
.ngp-menu-action {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 28px;
  padding: 0 8px;
  margin-top: 4px;
  border: 1px solid rgba(148, 163, 184, 0.3);
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}
.ngp-menu-action:hover {
  background: rgba(148, 163, 184, 0.18);
}
.ngp-menu-action[aria-pressed="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
}

@media (prefers-reduced-motion: reduce) {
  .ngp-pet-sprite,
  .ngp-pet[data-ngp-state] .ngp-pet-sprite,
  .ngp-mini,
  .ngp-mini[data-ngp-state] .ngp-mini-sprite,
  .ngp-particle,
  .ngp-bubble,
  .ngp-effort-energy,
  .ngp-effort-star,
  .ngp-effort-value {
    animation: none !important;
  }
  .ngp-effort-star {
    display: none !important;
  }
  .ngp-effort-knob,
  .ngp-effort-fill,
  .ngp-effort-track[data-dragging="true"] .ngp-effort-knob,
  .ngp-effort[data-dragging="true"] .ngp-effort-fill,
  .ngp-mini {
    transition: none !important;
  }
}
`.trim()
}
