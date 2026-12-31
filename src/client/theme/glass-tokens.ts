import { AURORA_BACKDROP_ID, GRAIN_OVERLAY_ID } from '../../shared/constants'
import type { GlassMaterial } from '../../shared/types'

/** 低透明度 SVG 分形噪点（feTurbulence）data URI。 */
export const GRAIN_NOISE_DATA_URI =
  "url(\"data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.62'/%3E%3C/svg%3E\")"

interface MaterialPalette {
  base: string
  layer1: string
  layer2: string
  layer3: string
  overlay: string
  card: string
  border1: string
  border2: string
  sidebar: string
  sidebarGlass: string
  menu: string
  input: string
  bubble: string
  selector: string
  tip: string
  blur: string
  saturate: string
  grainOpacity: string
  composerShadow: string
}

const MATTE_LIGHT: MaterialPalette = {
  base: 'rgba(244, 247, 252, 0.72)',
  layer1: 'rgba(255, 255, 255, 0.64)',
  layer2: 'rgba(248, 250, 253, 0.60)',
  layer3: 'rgba(241, 245, 251, 0.58)',
  overlay: 'rgba(255, 255, 255, 0.86)',
  card: 'rgba(255, 255, 255, 0.68)',
  border1: 'rgba(148, 163, 184, 0.20)',
  border2: 'rgba(100, 116, 139, 0.26)',
  sidebar: 'rgba(238, 243, 250, 0.74)',
  sidebarGlass: 'rgba(255, 255, 255, 0.58)',
  menu: 'rgba(255, 255, 255, 0.84)',
  input: 'rgba(255, 255, 255, 0.70)',
  bubble: 'rgba(59, 130, 246, 0.10)',
  selector: 'rgba(255, 255, 255, 0.74)',
  tip: 'rgba(30, 41, 59, 0.86)',
  blur: '22px',
  saturate: '150%',
  grainOpacity: '0.10',
  composerShadow: '0 18px 50px rgba(30, 64, 175, 0.16), 0 2px 10px rgba(15, 23, 42, 0.08)',
}

const MATTE_DARK: MaterialPalette = {
  base: 'rgba(10, 14, 26, 0.76)',
  layer1: 'rgba(20, 26, 42, 0.66)',
  layer2: 'rgba(27, 34, 54, 0.62)',
  layer3: 'rgba(34, 42, 64, 0.58)',
  overlay: 'rgba(18, 24, 40, 0.90)',
  card: 'rgba(22, 28, 46, 0.68)',
  border1: 'rgba(148, 163, 184, 0.14)',
  border2: 'rgba(148, 163, 184, 0.24)',
  sidebar: 'rgba(12, 17, 30, 0.78)',
  sidebarGlass: 'rgba(22, 29, 48, 0.64)',
  menu: 'rgba(19, 25, 43, 0.88)',
  input: 'rgba(18, 24, 42, 0.72)',
  bubble: 'rgba(96, 165, 250, 0.16)',
  selector: 'rgba(26, 33, 54, 0.76)',
  tip: 'rgba(226, 232, 240, 0.92)',
  blur: '24px',
  saturate: '160%',
  grainOpacity: '0.14',
  composerShadow: '0 22px 60px rgba(2, 6, 23, 0.55), 0 0 0 1px rgba(148, 163, 184, 0.08)',
}

const LIQUID_LIGHT: MaterialPalette = {
  ...MATTE_LIGHT,
  base: 'rgba(240, 246, 255, 0.46)',
  layer1: 'rgba(255, 255, 255, 0.40)',
  layer2: 'rgba(248, 251, 255, 0.36)',
  layer3: 'rgba(238, 245, 255, 0.34)',
  overlay: 'rgba(255, 255, 255, 0.72)',
  card: 'rgba(255, 255, 255, 0.42)',
  border1: 'rgba(148, 163, 184, 0.18)',
  border2: 'rgba(125, 211, 252, 0.45)',
  sidebar: 'rgba(236, 244, 255, 0.48)',
  sidebarGlass: 'rgba(255, 255, 255, 0.36)',
  menu: 'rgba(255, 255, 255, 0.72)',
  input: 'rgba(255, 255, 255, 0.46)',
  selector: 'rgba(255, 255, 255, 0.52)',
  blur: '30px',
  saturate: '190%',
  grainOpacity: '0.06',
  composerShadow: '0 22px 60px rgba(56, 189, 248, 0.20), inset 0 1px 0 rgba(255, 255, 255, 0.65)',
}

const LIQUID_DARK: MaterialPalette = {
  ...MATTE_DARK,
  base: 'rgba(8, 12, 24, 0.44)',
  layer1: 'rgba(18, 25, 44, 0.44)',
  layer2: 'rgba(26, 34, 58, 0.42)',
  layer3: 'rgba(34, 44, 70, 0.40)',
  overlay: 'rgba(16, 22, 40, 0.74)',
  card: 'rgba(20, 27, 48, 0.46)',
  border1: 'rgba(148, 163, 184, 0.16)',
  border2: 'rgba(129, 140, 248, 0.42)',
  sidebar: 'rgba(10, 15, 30, 0.50)',
  sidebarGlass: 'rgba(22, 30, 52, 0.42)',
  menu: 'rgba(18, 25, 44, 0.76)',
  input: 'rgba(17, 24, 44, 0.48)',
  selector: 'rgba(24, 32, 56, 0.54)',
  blur: '34px',
  saturate: '200%',
  grainOpacity: '0.08',
  composerShadow: '0 26px 70px rgba(2, 6, 23, 0.6), 0 0 34px rgba(99, 102, 241, 0.22)',
}

const SOLID_LIGHT: MaterialPalette = {
  ...MATTE_LIGHT,
  base: '#ffffff',
  layer1: '#ffffff',
  layer2: '#f8fafc',
  layer3: '#f1f5f9',
  overlay: '#ffffff',
  card: '#ffffff',
  border1: '#e2e8f0',
  border2: '#cbd5e1',
  sidebar: '#f1f5f9',
  sidebarGlass: '#f8fafc',
  menu: '#ffffff',
  input: '#ffffff',
  bubble: '#eff6ff',
  selector: '#ffffff',
  tip: '#1e293b',
  blur: '0px',
  saturate: '100%',
  grainOpacity: '0',
  composerShadow: '0 10px 30px rgba(15, 23, 42, 0.10)',
}

const SOLID_DARK: MaterialPalette = {
  ...MATTE_DARK,
  base: '#0b0f1c',
  layer1: '#121829',
  layer2: '#182036',
  layer3: '#1e2842',
  overlay: '#141b2f',
  card: '#121929',
  border1: '#252f4a',
  border2: '#33405f',
  sidebar: '#0e1424',
  sidebarGlass: '#131a2c',
  menu: '#141b2f',
  input: '#121929',
  bubble: '#1d2b4d',
  selector: '#161e34',
  tip: '#e2e8f0',
  blur: '0px',
  saturate: '100%',
  grainOpacity: '0',
  composerShadow: '0 14px 34px rgba(0, 0, 0, 0.5)',
}

function paletteVars(p: MaterialPalette): string {
  return `
  --ngp-composer-bg: ${p.card};
  --ngp-blur: ${p.blur};
  --ngp-saturate: ${p.saturate};
  --ngp-grain-opacity: ${p.grainOpacity};
  --ngp-composer-shadow: ${p.composerShadow};
  --ngp-border-strong: ${p.border2};
  --dsw-alias-bg-base: ${p.base};
  --dsw-alias-bg-layer-1: ${p.layer1};
  --dsw-alias-bg-layer-2: ${p.layer2};
  --dsw-alias-bg-layer-3: ${p.layer3};
  --dsw-alias-bg-overlay: ${p.overlay};
  --dsw-alias-card-fill: ${p.card};
  --dsw-alias-hovercard-bg: ${p.overlay};
  --dsw-alias-border-l1: ${p.border1};
  --dsw-alias-border-l2: ${p.border2};
  --dsw-alias-menu-group-header-fill: ${p.layer2};
  --dsw-specific-input-major: ${p.input};
  --dsw-specific-menu: ${p.menu};
  --dsw-specific-sidebar-fill: ${p.sidebar};
  --dsw-specific-sidebar-glass-fill: ${p.sidebarGlass};
  --dsw-specific-sidebar-tint: ${p.sidebarGlass};
  --dsw-specific-bubble: ${p.bubble};
  --dsw-specific-bubble-highlight: ${p.layer2};
  --dsw-specific-selector: ${p.selector};
  --dsw-specific-tip: ${p.tip};
  --dsw-specific-file-upload-track: ${p.layer2};`
}

/**
 * 材质/明暗规则选择器：
 * DSH 0.4.0-rc.2 把 `--dsw-alias-*` / `--dsw-specific-*` 直接声明在 body（以及暗色 body 属性、
 * macOS `html[data-platform='darwin'] body`）上，只写在 html 上会被 body 自身声明完全遮蔽。
 * `:root[data-ngp-material][data-ngp-scheme] body` 特异度 (0,3,1) 可压过宿主 body 与 macOS 变体，
 * 且完全不触碰/匹配 DSH 的 data-ds-* 属性。
 */
function materialSelectors(material: GlassMaterial, scheme: 'light' | 'dark'): string {
  const attr = `[data-ngp-material="${material}"][data-ngp-scheme="${scheme}"]`
  return `html${attr},\n:root${attr} body`
}

function solidOverrideSelectors(scheme: 'light' | 'dark'): string {
  const attr = `[data-ngp-material][data-ngp-scheme="${scheme}"]`
  return `html${attr},\n  :root${attr} body`
}

/** 生成玻璃材质样式（同时覆盖 --dsw-alias-* 与 --dsw-specific-* 双层变量）。 */
export function buildGlassCss(): string {
  return `
${materialSelectors('matte', 'light')} {${paletteVars(MATTE_LIGHT)}
}
${materialSelectors('matte', 'dark')} {${paletteVars(MATTE_DARK)}
}
${materialSelectors('liquid', 'light')} {${paletteVars(LIQUID_LIGHT)}
}
${materialSelectors('liquid', 'dark')} {${paletteVars(LIQUID_DARK)}
}
${materialSelectors('solid', 'light')} {${paletteVars(SOLID_LIGHT)}
}
${materialSelectors('solid', 'dark')} {${paletteVars(SOLID_DARK)}
}

/* 无障碍降级：减少透明 / 强制高对比时按明暗方案强制纯色外观，关闭模糊与噪点 */
@media (prefers-reduced-transparency: reduce) {
  ${solidOverrideSelectors('light')} {${paletteVars(SOLID_LIGHT)}
  }
  ${solidOverrideSelectors('dark')} {${paletteVars(SOLID_DARK)}
  }
  html[data-ngp-material] [data-composer-card] {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
  }
  html[data-ngp-material] #${GRAIN_OVERLAY_ID},
  html[data-ngp-material] #${AURORA_BACKDROP_ID} {
    display: none !important;
  }
}
@media (forced-colors: active) {
  ${solidOverrideSelectors('light')} {${paletteVars(SOLID_LIGHT)}
  }
  ${solidOverrideSelectors('dark')} {${paletteVars(SOLID_DARK)}
  }
  html[data-ngp-material] [data-composer-card] {
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    border-color: CanvasText !important;
  }
  html[data-ngp-material] #${GRAIN_OVERLAY_ID},
  html[data-ngp-material] #${AURORA_BACKDROP_ID} {
    display: none !important;
  }
}

/* 极光底景 */
#${AURORA_BACKDROP_ID} {
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  opacity: 0.85;
  background:
    radial-gradient(60% 50% at 12% 8%, rgba(56, 189, 248, 0.20), transparent 62%),
    radial-gradient(52% 48% at 88% 12%, rgba(168, 85, 247, 0.18), transparent 64%),
    radial-gradient(64% 58% at 50% 108%, rgba(45, 212, 191, 0.16), transparent 66%),
    linear-gradient(160deg, rgba(99, 102, 241, 0.06), rgba(236, 72, 153, 0.05));
  transition: opacity 320ms ease;
}
html[data-ngp-aurora="off"] #${AURORA_BACKDROP_ID},
html[data-ngp-material="solid"] #${AURORA_BACKDROP_ID} {
  opacity: 0;
  display: none;
}

/* 低透明度分形噪点颗粒 */
#${GRAIN_OVERLAY_ID} {
  position: fixed;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  opacity: var(--ngp-grain-opacity, 0.1);
  background-image: ${GRAIN_NOISE_DATA_URI};
  background-size: 180px 180px;
  mix-blend-mode: overlay;
  transition: opacity 320ms ease;
}
html[data-ngp-material="solid"] #${GRAIN_OVERLAY_ID} {
  display: none;
}

/* 输入框卡片玻璃材质（DSH 稳定属性 data-composer-card） */
html[data-ngp-material] [data-composer-card] {
  background: var(--ngp-composer-bg) !important;
  backdrop-filter: blur(var(--ngp-blur, 22px)) saturate(var(--ngp-saturate, 150%));
  -webkit-backdrop-filter: blur(var(--ngp-blur, 22px)) saturate(var(--ngp-saturate, 150%));
  box-shadow: var(--ngp-composer-shadow) !important;
  transition: background 260ms ease, box-shadow 260ms ease, border-color 260ms ease;
}
html[data-ngp-material="solid"] [data-composer-card] {
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
`.trim()
}
