/** 插件自有 UI（宠物舞台、Buddy Card、滑块、团队开关、顶栏菜单）的注入样式。 */
export function buildUiCss(): string {
  return `
.ngp-stage {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 66;
  font-family: var(--dsw-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif);
}

/* ---------- 气泡 ---------- */
.ngp-bubble {
  position: fixed;
  pointer-events: none;
  z-index: 67;
  box-sizing: border-box;
  max-width: 236px;
  padding: 6px 10px;
  border-radius: 12px;
  font-size: 12px;
  line-height: 1.45;
  color: var(--dsw-alias-label-primary, #e2e8f0);
  background: var(--dsw-alias-bg-overlay, rgba(17, 23, 40, 0.92));
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.34));
  box-shadow: 0 10px 26px rgba(2, 6, 23, 0.32);
  backdrop-filter: blur(14px) saturate(150%);
  -webkit-backdrop-filter: blur(14px) saturate(150%);
  white-space: normal;
  word-break: break-word;
  animation: ngp-bubble-in 160ms ease-out;
}
.ngp-bubble[data-ngp-state="done"] {
  border-color: rgba(34, 197, 94, 0.6);
  box-shadow: 0 10px 26px rgba(34, 197, 94, 0.22);
}
.ngp-bubble[data-ngp-state="error"] {
  border-color: rgba(239, 68, 68, 0.65);
  box-shadow: 0 10px 26px rgba(239, 68, 68, 0.24);
}
@keyframes ngp-bubble-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: translateY(0); }
}

/* ---------- 主宠物 ---------- */
.ngp-pet {
  position: fixed;
  width: 72px;
  height: 72px;
  padding: 0;
  margin: 0;
  border: 0;
  border-radius: 16px;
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
  filter: drop-shadow(0 8px 14px rgba(2, 6, 23, 0.35));
  transition: transform 120ms ease, filter 160ms ease;
  z-index: 67;
}
.ngp-pet:focus-visible {
  box-shadow: 0 0 0 2px var(--dsh-neon-color-2, #6366f1);
}
.ngp-pet[data-dragging="true"] {
  cursor: grabbing;
  z-index: 69;
  filter: drop-shadow(0 16px 22px rgba(2, 6, 23, 0.45));
}
.ngp-pet[data-team-crown="true"] {
  filter: drop-shadow(0 8px 16px rgba(250, 204, 21, 0.4));
}
.ngp-pet-sprite {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  transform-origin: center bottom;
  transition: transform 180ms ease;
}
.ngp-pet-sprite svg {
  display: block;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
  shape-rendering: crispEdges;
}
.ngp-pet[data-landing="true"] .ngp-pet-sprite {
  animation: ngp-land 180ms cubic-bezier(0.2, 0.9, 0.3, 1.3);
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
.ngp-pet[data-ngp-state="dragging"] .ngp-pet-sprite {
  animation: ngp-flail 0.16s steps(2) infinite;
}
.ngp-pet[data-ngp-state="patting"] .ngp-pet-sprite {
  animation: ngp-hop 0.42s ease-in-out infinite;
}
@keyframes ngp-breathe {
  0%, 100% { transform: translateY(0) scale(1); }
  50% { transform: translateY(-2px) scale(1.02); }
}
@keyframes ngp-bob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}
@keyframes ngp-sway {
  0%, 100% { transform: rotate(-3deg); }
  50% { transform: rotate(3deg); }
}
@keyframes ngp-hop {
  0%, 100% { transform: translateY(0) scale(1); }
  45% { transform: translateY(-9px) scale(1.04, 0.96); }
}
@keyframes ngp-shake {
  0% { transform: translateX(-2px) rotate(-3deg); }
  50% { transform: translateX(2px) rotate(3deg); }
  100% { transform: translateX(-2px) rotate(-3deg); }
}
@keyframes ngp-flail {
  0% { transform: translateY(0) rotate(-4deg); }
  100% { transform: translateY(-2px) rotate(4deg); }
}
@keyframes ngp-land {
  0% { transform: scale(1.1, 0.86) translateY(3px); }
  60% { transform: scale(0.96, 1.06) translateY(-2px); }
  100% { transform: scale(1) translateY(0); }
}

/* 爱心 / 小鱼干粒子 */
.ngp-particle {
  position: fixed;
  pointer-events: none;
  z-index: 68;
  font-size: 14px;
  line-height: 1;
  animation: ngp-float-up 1.8s ease-out forwards;
  filter: drop-shadow(0 2px 4px rgba(236, 72, 153, 0.45));
}
.ngp-particle[data-kind="fish"] {
  font-size: 15px;
  animation-duration: 2.2s;
}
@keyframes ngp-float-up {
  0% { opacity: 0; transform: translate(0, 0) scale(0.7); }
  18% { opacity: 1; transform: translate(0, -10px) scale(1.05); }
  100% { opacity: 0; transform: translate(var(--ngp-drift, 0px), -46px) scale(0.85); }
}

/* 磁吸落座带 */
.ngp-snap-zone {
  position: fixed;
  pointer-events: none;
  z-index: 63;
  box-sizing: border-box;
  border: 2px dashed rgba(125, 211, 252, 0.9);
  border-radius: 20px;
  background: rgba(56, 189, 248, 0.1);
  box-shadow: inset 0 0 0 4px rgba(56, 189, 248, 0.08);
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding-bottom: 4px;
  font-size: 11px;
  font-weight: 600;
  color: #bae6fd;
  text-shadow: 0 1px 2px rgba(2, 6, 23, 0.8);
}

/* ---------- 子宠物编队 ---------- */
.ngp-mini {
  position: fixed;
  width: 44px;
  height: 44px;
  box-sizing: border-box;
  padding: 3px;
  margin: 0;
  border-radius: 50%;
  border: 2px solid var(--ngp-role-color, #38bdf8);
  background: var(--dsw-alias-bg-overlay, rgba(15, 23, 42, 0.88));
  pointer-events: auto;
  cursor: pointer;
  display: grid;
  place-items: center;
  z-index: 66;
  box-shadow: 0 0 0 2px rgba(2, 6, 23, 0.35), 0 0 12px color-mix(in srgb, var(--ngp-role-color, #38bdf8) 45%, transparent);
  transition: opacity 420ms ease, transform 220ms ease, box-shadow 200ms ease;
  outline: none;
}
.ngp-mini:focus-visible {
  box-shadow: 0 0 0 2px #fff, 0 0 0 4px var(--ngp-role-color, #38bdf8);
}
.ngp-mini[data-external="true"] {
  cursor: default;
}
.ngp-mini[data-phase="celebrating"] {
  animation: ngp-celebrate 0.5s ease-in-out infinite alternate;
}
.ngp-mini[data-phase="exiting"] {
  opacity: 0;
  transform: scale(0.86) translateY(6px);
}
@keyframes ngp-celebrate {
  from { transform: translateY(0) scale(1); }
  to { transform: translateY(-7px) scale(1.08); }
}
.ngp-mini-sprite {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
}
.ngp-mini-sprite svg {
  display: block;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
  shape-rendering: crispEdges;
}
.ngp-mini-prop {
  position: absolute;
  top: -9px;
  right: -8px;
  font-size: 11px;
  line-height: 1;
  padding: 1px 3px;
  border-radius: 6px;
  background: var(--ngp-role-color, #38bdf8);
  color: #0b1020;
  font-weight: 800;
  pointer-events: none;
}
.ngp-mini-bubble {
  position: fixed;
  pointer-events: none;
  z-index: 66;
  max-width: 140px;
  padding: 2px 6px;
  border-radius: 8px;
  font-size: 10px;
  line-height: 1.35;
  color: var(--dsw-alias-label-primary, #e2e8f0);
  background: var(--dsw-alias-bg-overlay, rgba(17, 23, 40, 0.92));
  border: 1px solid var(--ngp-role-color, rgba(148, 163, 184, 0.4));
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.ngp-squad-badge {
  position: fixed;
  pointer-events: auto;
  cursor: pointer;
  height: 26px;
  padding: 0 9px;
  margin: 0;
  border-radius: 999px;
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.4));
  background: var(--dsw-alias-bg-overlay, rgba(17, 23, 40, 0.92));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.02em;
  z-index: 67;
  box-shadow: 0 6px 16px rgba(2, 6, 23, 0.35);
  white-space: nowrap;
}
.ngp-squad-badge:hover {
  border-color: var(--dsh-neon-color-2, #6366f1);
}

/* ---------- 通用玻璃面板 ---------- */
.ngp-panel {
  background: var(--dsw-alias-bg-overlay, rgba(17, 23, 40, 0.94));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  backdrop-filter: blur(18px) saturate(160%);
  -webkit-backdrop-filter: blur(18px) saturate(160%);
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.32));
  box-shadow: 0 18px 48px rgba(2, 6, 23, 0.42);
  border-radius: 14px;
}

.ngp-overflow-list {
  position: fixed;
  z-index: 74;
  min-width: 210px;
  max-width: 280px;
  max-height: 260px;
  overflow: auto;
  padding: 8px;
  pointer-events: auto;
  font-size: 12px;
}
.ngp-overflow-title {
  font-size: 11px;
  font-weight: 700;
  opacity: 0.72;
  padding: 2px 6px 6px;
}
.ngp-overflow-item {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 6px 8px;
  border: 0;
  border-radius: 9px;
  background: transparent;
  color: inherit;
  text-align: left;
  font-size: 12px;
  cursor: pointer;
}
.ngp-overflow-item:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(148, 163, 184, 0.16));
}
.ngp-overflow-item[disabled] {
  opacity: 0.55;
  cursor: default;
}
.ngp-role-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex: none;
  background: var(--ngp-role-color, #38bdf8);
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

/* ---------- Buddy 属性卡 ---------- */
.ngp-buddy-card {
  position: fixed;
  z-index: 75;
  box-sizing: border-box;
  width: 272px;
  max-width: calc(100vw - 16px);
  padding: 12px;
  pointer-events: auto;
  font-size: 12px;
  line-height: 1.45;
}
.ngp-buddy-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  padding-right: 22px;
}
.ngp-buddy-close {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 22px;
  height: 22px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: inherit;
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
  opacity: 0.68;
  display: grid;
  place-items: center;
}
.ngp-buddy-close:hover,
.ngp-buddy-close:focus-visible {
  opacity: 1;
  background: var(--dsw-alias-interactive-bg-hover, rgba(148, 163, 184, 0.18));
}
.ngp-buddy-avatar {
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: var(--dsw-alias-bg-layer-2, rgba(148, 163, 184, 0.14));
  flex: none;
}
.ngp-buddy-avatar svg {
  width: 32px;
  height: 32px;
  image-rendering: pixelated;
}
.ngp-buddy-ident {
  min-width: 0;
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.ngp-buddy-name-row {
  display: flex;
  align-items: center;
  gap: 6px;
}
.ngp-nickname-input {
  width: 100%;
  min-width: 0;
  height: 24px;
  padding: 0 6px;
  border-radius: 7px;
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.35));
  background: var(--dsw-alias-bg-layer-1, rgba(148, 163, 184, 0.12));
  color: inherit;
  font-size: 12px;
  font-weight: 700;
  outline: none;
}
.ngp-nickname-input:focus {
  border-color: var(--dsh-neon-color-2, #6366f1);
}
.ngp-buddy-meta {
  font-size: 10px;
  opacity: 0.72;
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  align-items: center;
}
.ngp-chip {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 20px;
  padding: 0 7px;
  border-radius: 999px;
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.32));
  background: var(--dsw-alias-bg-layer-2, rgba(148, 163, 184, 0.14));
  color: inherit;
  font-size: 10px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.ngp-chip[aria-pressed="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
  background: color-mix(in srgb, var(--dsh-neon-color-2, #6366f1) 24%, transparent);
}
.ngp-chip[disabled] {
  opacity: 0.55;
  cursor: default;
}
.ngp-buddy-affinity {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  padding: 6px 8px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2, rgba(148, 163, 184, 0.12));
  margin-bottom: 8px;
  font-size: 11px;
}
.ngp-buddy-affinity strong {
  font-size: 12px;
}
.ngp-buddy-toggle-stats {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 5px 2px;
  margin: 0 0 4px;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: 11px;
  font-weight: 700;
  cursor: pointer;
}
.ngp-stats {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 8px;
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-2, rgba(148, 163, 184, 0.10));
  margin-bottom: 8px;
}
.ngp-stat-row {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 2px 8px;
  align-items: center;
  font-size: 10.5px;
}
.ngp-stat-label {
  display: flex;
  gap: 4px;
  align-items: baseline;
}
.ngp-stat-label em {
  font-style: normal;
  opacity: 0.6;
  font-size: 9.5px;
}
.ngp-stat-value {
  font-variant-numeric: tabular-nums;
  font-weight: 700;
}
.ngp-stat-bar {
  grid-column: 1 / -1;
  height: 6px;
  border-radius: 999px;
  background: rgba(148, 163, 184, 0.2);
  overflow: hidden;
}
.ngp-stat-bar > span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--dsh-neon-color-1, #38bdf8), var(--dsh-neon-color-2, #6366f1));
}
.ngp-stat-row[data-stat="snark"] .ngp-stat-bar > span {
  background: linear-gradient(90deg, #f59e0b, #ef4444);
}
.ngp-buddy-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.ngp-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  height: 26px;
  padding: 0 9px;
  border-radius: 8px;
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.32));
  background: var(--dsw-alias-bg-layer-2, rgba(148, 163, 184, 0.14));
  color: inherit;
  font-size: 11px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.ngp-btn:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(148, 163, 184, 0.22));
}
.ngp-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
.ngp-btn[data-primary="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
  background: color-mix(in srgb, var(--dsh-neon-color-2, #6366f1) 32%, transparent);
}

/* ---------- 模态确认框 ---------- */
.ngp-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: 85;
  background: rgba(2, 6, 23, 0.48);
  display: grid;
  place-items: center;
  pointer-events: auto;
  padding: 12px;
}
.ngp-modal {
  width: min(380px, 100%);
  box-sizing: border-box;
  padding: 16px;
  font-size: 12px;
  line-height: 1.55;
  pointer-events: auto;
}
.ngp-modal-title {
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 800;
}
.ngp-modal-desc {
  margin: 0 0 6px;
  opacity: 0.9;
}
.ngp-modal-warn {
  margin: 0 0 12px;
  padding: 8px 10px;
  border-radius: 9px;
  background: rgba(245, 158, 11, 0.14);
  border: 1px solid rgba(245, 158, 11, 0.36);
  font-size: 11px;
}
.ngp-modal-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
}

/* ---------- 推理滑块 ---------- */
.ngp-effort {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 8px;
  box-sizing: border-box;
  border-radius: 999px;
  border: 1px solid var(--dsw-alias-border-l2, rgba(148, 163, 184, 0.32));
  background: var(--dsw-specific-input-major, rgba(148, 163, 184, 0.12));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  font-size: 11px;
  font-weight: 600;
  user-select: none;
  flex: none;
}
.ngp-effort-label {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  white-space: nowrap;
}
.ngp-effort-label i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsh-neon-color-2, #6366f1);
  box-shadow: 0 0 8px var(--dsh-neon-color-2, #6366f1);
  display: inline-block;
}
.ngp-effort-track {
  position: relative;
  width: 92px;
  height: 18px;
  display: inline-flex;
  align-items: center;
}
.ngp-effort-track::before {
  content: '';
  position: absolute;
  left: 2px;
  right: 2px;
  top: 50%;
  height: 4px;
  margin-top: -2px;
  border-radius: 999px;
  background: linear-gradient(90deg, var(--dsh-neon-color-1, #38bdf8), var(--dsh-neon-color-2, #6366f1), var(--dsh-neon-color-3, #818cf8), var(--dsh-neon-color-4, #38bdf8));
  opacity: 0.5;
}
.ngp-effort input[type="range"] {
  position: relative;
  z-index: 1;
  width: 92px;
  height: 18px;
  margin: 0;
  padding: 0;
  background: transparent;
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
  outline: none;
}
.ngp-effort input[type="range"]::-webkit-slider-runnable-track {
  height: 4px;
  background: transparent;
}
.ngp-effort input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: 14px;
  height: 14px;
  margin-top: -5px;
  border-radius: 50%;
  background: var(--dsh-neon-color-2, #6366f1);
  border: 2px solid #fff;
  box-shadow: 0 0 10px var(--dsh-neon-color-2, #6366f1);
  cursor: grab;
}
.ngp-effort input[type="range"]::-moz-range-track {
  height: 4px;
  background: transparent;
}
.ngp-effort input[type="range"]::-moz-range-thumb {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: var(--dsh-neon-color-2, #6366f1);
  border: 2px solid #fff;
  box-shadow: 0 0 10px var(--dsh-neon-color-2, #6366f1);
  cursor: grab;
}
.ngp-effort input[type="range"]:focus-visible {
  outline: 2px solid var(--dsh-neon-color-2, #6366f1);
  outline-offset: 2px;
  border-radius: 999px;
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
.ngp-effort-tip {
  position: fixed;
  z-index: 78;
  pointer-events: none;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 11px;
  background: var(--dsw-alias-bg-overlay, rgba(17, 23, 40, 0.94));
  color: var(--dsw-alias-label-primary, #e2e8f0);
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.34));
  box-shadow: 0 8px 20px rgba(2, 6, 23, 0.35);
  white-space: nowrap;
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
  border-bottom: 1px solid var(--dsw-alias-border-l1, rgba(148, 163, 184, 0.16));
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
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.28));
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
  border: 1px solid var(--ngp-border-strong, rgba(148, 163, 184, 0.26));
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
}
.ngp-menu-action:hover {
  background: var(--dsw-alias-interactive-bg-hover, rgba(148, 163, 184, 0.16));
}
.ngp-menu-action[aria-pressed="true"] {
  border-color: var(--dsh-neon-color-2, #6366f1);
}

@media (prefers-reduced-motion: reduce) {
  .ngp-pet-sprite,
  .ngp-pet[data-ngp-state] .ngp-pet-sprite,
  .ngp-mini,
  .ngp-particle,
  .ngp-bubble {
    animation: none !important;
    transition: none !important;
  }
}
`.trim()
}
