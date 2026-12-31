import type { PetSpecies, PetVisualState, SubagentRoleBadge } from '../../shared/types'

/** 像素矩阵边长（12×12 像素格）。 */
export const SPRITE_SIZE = 12

export interface PixelSprite {
  width: number
  height: number
  rows: string[]
  palette: Record<string, string>
}

export interface SpriteOptions {
  shiny?: boolean
  /** 队长皇冠（Agent Team 开启时主宠物佩戴）。 */
  crown?: boolean
  /** 指挥耳机（Agent Team 开启时主宠物佩戴）。 */
  headset?: boolean
  /** 子宠物分工小道具徽标。 */
  roleBadge?: SubagentRoleBadge
  /** 子宠物分工色（用于 L 调色板）。 */
  roleColor?: string
}

const BASE_PALETTES: Record<PetSpecies, Record<string, string>> = {
  whale: {
    B: '#4d6bfe',
    D: '#3444c7',
    W: '#eef2ff',
    E: '#0f172a',
    P: '#fb7185',
    C: '#7dd3fc',
    S: '#ffffff',
    Y: '#facc15',
    R: '#ef4444',
    G: '#4ade80',
    K: '#1e293b',
    O: '#fb923c',
    L: '#38bdf8',
  },
  cat: {
    B: '#fb923c',
    D: '#c2410c',
    W: '#fff7ed',
    E: '#1f2937',
    P: '#fb7185',
    C: '#7dd3fc',
    S: '#ffffff',
    Y: '#facc15',
    R: '#ef4444',
    G: '#4ade80',
    K: '#1e293b',
    O: '#f97316',
    L: '#38bdf8',
  },
  otter: {
    B: '#a16207',
    D: '#713f12',
    W: '#fef3c7',
    E: '#1f2937',
    P: '#fb7185',
    C: '#7dd3fc',
    S: '#ffffff',
    Y: '#facc15',
    R: '#ef4444',
    G: '#4ade80',
    K: '#1e293b',
    O: '#f59e0b',
    L: '#38bdf8',
  },
}

const SHINY_PALETTES: Record<PetSpecies, Partial<Record<string, string>>> = {
  whale: { B: '#fde047', D: '#d97706', W: '#fffbeb', C: '#67e8f9', E: '#78350f', P: '#fb7185' },
  cat: { B: '#c4b5fd', D: '#7c3aed', W: '#f5f3ff', C: '#a5f3fc', E: '#312e81', P: '#f472b6' },
  otter: { B: '#5eead4', D: '#0f766e', W: '#ecfeff', C: '#bae6fd', E: '#134e4a', P: '#fb7185' },
}

const BASE_FRAMES: Record<PetSpecies, [string[], string[]]> = {
  whale: [
    [
      '............',
      '....C..C....',
      '...C.CC.C...',
      '....C..C....',
      '...BBBBBB...',
      '..BWWBBBBB..',
      '.BBWEBBBBBB.',
      '.BBBBBBBBBB.',
      '.BBBBBBBBBB.',
      '..BBBBBBBB..',
      '...DDDDDD...',
      '............',
    ],
    [
      '............',
      '.....C..C...',
      '....C.CC.C..',
      '.....C..C...',
      '...BBBBBB...',
      '..BWWBBBBB..',
      '.BBWEBBBBBB.',
      '.BBBBBBBBBB.',
      '.BBBBBBBBBB.',
      '..BBBBBBBB..',
      '...DDDDDD...',
      '............',
    ],
  ],
  cat: [
    [
      '............',
      '.BB......BB.',
      '.BBB....BBB.',
      '.BBBBBBBBBB.',
      '.BWBWBBWBWB.',
      '.BBEBBBBEBB.',
      '.BBBBPPBBBB.',
      '..BBBBBBBB..',
      '..BWWWWWWB..',
      '..BWWWWWWB..',
      '..DD....DD..',
      '.....DD.....',
    ],
    [
      '............',
      '.BB......BB.',
      '.BBB....BBB.',
      '.BBBBBBBBBB.',
      '.BWBWBBWBWB.',
      '.BBEBBBBEBB.',
      '.BBBBPPBBBB.',
      '..BBBBBBBB..',
      '..BWWWWWWB.D',
      '..BWWWWWWDBD',
      '..DD....DD.D',
      '.....DD.....',
    ],
  ],
  otter: [
    [
      '............',
      '..BB....BB..',
      '.BBBB..BBBB.',
      '.BBBBBBBBBB.',
      '.BWBBBBBBWB.',
      '.BBEBBBBEBB.',
      '.BBBBPPBBBB.',
      '..BBBBBBBB..',
      '.BWWWWWWWWB.',
      '.BWWWWWWWWB.',
      '..DDDDDDDD..',
      '...DD..DD...',
    ],
    [
      '............',
      '..BB....BB..',
      '.BBBB..BBBB.',
      '.BBBBBBBBBB.',
      '.BWBBBBBBWB.',
      '.BBEBBBBEBB.',
      '.BBBBPPBBBB.',
      '..BBBBBBBB..',
      '.BWWWWWWWWB.',
      '.BWWWWWWWWB.',
      '..DDDDDDDD..',
      '...DD..DD...',
    ],
  ],
}

type Grid = string[][]

function toGrid(rows: readonly string[]): Grid {
  const grid: Grid = []
  for (let y = 0; y < SPRITE_SIZE; y++) {
    const row = (rows[y] ?? '').padEnd(SPRITE_SIZE, '.').slice(0, SPRITE_SIZE)
    grid.push(row.split(''))
  }
  return grid
}

function fromGrid(grid: Grid): string[] {
  return grid.map(row => row.join(''))
}

function overlay(grid: Grid, pattern: readonly string[], dx: number, dy: number): void {
  for (let y = 0; y < pattern.length; y++) {
    const row = pattern[y] ?? ''
    for (let x = 0; x < row.length; x++) {
      const ch = row[x] ?? '.'
      if (ch === '.') continue
      const tx = dx + x
      const ty = dy + y
      if (tx < 0 || ty < 0 || tx >= SPRITE_SIZE || ty >= SPRITE_SIZE) continue
      grid[ty]![tx] = ch
    }
  }
}

function replaceChar(grid: Grid, from: string, to: string): void {
  for (const row of grid) {
    for (let x = 0; x < row.length; x++) {
      if (row[x] === from) row[x] = to
    }
  }
}

const CROWN_PATTERN = ['.Y.Y.', 'YYYYY', 'YYYYY']
const HEADSET_PATTERN = ['..CCCCCCCC..', '.C........C.']
const KEYBOARD_A = ['KKKKKKKK', 'KSKSKSKS']
const KEYBOARD_B = ['KKKKKKKK', 'SKSKSKSK']
const FISH_PATTERN = ['..YY', 'YYYY', '..YY']
const STAR_PATTERN = ['G.G', '.Y.', 'G.G']
const SWEAT_PATTERN = ['.C', 'C.', '.C']

const ROLE_PATTERNS: Record<SubagentRoleBadge, readonly string[]> = {
  scout: ['LLL', 'L.L', 'LLL'],
  builder: ['..L', '.L.', 'L.L'],
  reviewer: ['L.L', 'LLL', '.L.'],
  researcher: ['.L.', 'LLL', '.L.'],
  planner: ['L.L', 'LLL', 'L.L'],
  worker: ['LLL', 'L.L', '...'],
}

/** 物种 + Shiny 的像素调色板。 */
export function getSpritePalette(
  species: PetSpecies,
  opts: Pick<SpriteOptions, 'shiny' | 'roleColor'> = {},
): Record<string, string> {
  const base = { ...(BASE_PALETTES[species] ?? BASE_PALETTES.whale) }
  if (opts.shiny) Object.assign(base, SHINY_PALETTES[species] ?? SHINY_PALETTES.whale)
  if (opts.roleColor) base.L = opts.roleColor
  return base
}

/**
 * 获取某物种在指定状态下的像素帧（frame 0/1）。
 * 所有状态共用基础体态，用像素叠加层区分（思考泡泡、键盘、水花、星星、汗滴、扑腾鳍、小鱼干等）。
 */
export function getSprite(
  species: PetSpecies,
  state: PetVisualState,
  frame: 0 | 1 = 0,
  opts: SpriteOptions = {},
): PixelSprite {
  const frames = BASE_FRAMES[species] ?? BASE_FRAMES.whale
  const grid = toGrid(frames[frame === 1 ? 1 : 0])

  switch (state) {
    case 'idle':
      if (frame === 1) replaceChar(grid, 'E', 'D')
      break
    case 'thinking': {
      const dots = frame === 0 ? ['.C', 'CC'] : ['C.', 'CC']
      overlay(grid, dots, 8, 0)
      overlay(grid, frame === 0 ? ['.C.', 'C..'] : ['C..', '.C.'], 9, 2)
      break
    }
    case 'tool':
      overlay(grid, frame === 0 ? KEYBOARD_A : KEYBOARD_B, 2, 10)
      overlay(grid, ['SS', 'SS'], 9, 2)
      break
    case 'streaming':
      overlay(grid, frame === 0 ? ['..CC..', '.C..C.'] : ['.C..C.', '..CC..'], 3, 0)
      break
    case 'done':
      replaceChar(grid, 'E', 'P')
      overlay(grid, STAR_PATTERN, 0, 0)
      overlay(grid, STAR_PATTERN, 9, 1)
      overlay(grid, frame === 0 ? ['Y'] : ['G'], 7, 1)
      break
    case 'error':
      replaceChar(grid, 'E', 'R')
      overlay(grid, frame === 0 ? SWEAT_PATTERN : ['.C', 'C.', '..'], 10, 1)
      overlay(grid, ['R', 'R'].slice(frame === 0 ? 0 : 1), 4, 0)
      break
    case 'dragging':
      if (frame === 0) {
        overlay(grid, ['BB', 'BB'], 0, 3)
        overlay(grid, ['BB', 'BB'], 10, 3)
      } else {
        overlay(grid, ['BB', 'BB'], 0, 4)
        overlay(grid, ['BB', 'BB'], 10, 4)
      }
      break
    case 'patting':
      replaceChar(grid, 'E', 'P')
      overlay(grid, STAR_PATTERN, 0, 1)
      overlay(grid, ['G'], 10, 0)
      break
    default:
      break
  }

  if (opts.crown) overlay(grid, CROWN_PATTERN, 4, 0)
  if (opts.headset) overlay(grid, HEADSET_PATTERN, 0, 2)
  if (opts.roleBadge) overlay(grid, ROLE_PATTERNS[opts.roleBadge], 9, 0)

  return {
    width: SPRITE_SIZE,
    height: SPRITE_SIZE,
    rows: fromGrid(grid),
    palette: getSpritePalette(species, opts),
  }
}

/** 投喂帧：开心弯眼 + 小鱼干。 */
export function getFeedSprite(species: PetSpecies, frame: 0 | 1 = 0, opts: SpriteOptions = {}): PixelSprite {
  const sprite = getSprite(species, 'patting', frame, opts)
  const grid = toGrid(sprite.rows)
  overlay(grid, FISH_PATTERN, 8, 7)
  return { ...sprite, rows: fromGrid(grid) }
}

export interface SpriteRect {
  x: number
  y: number
  width: number
  height: number
  color: string
}

/** 把像素矩阵转成 SVG rect 列表（合并同行同色连续像素，减少节点数）。 */
export function spriteToRects(sprite: PixelSprite): SpriteRect[] {
  const rects: SpriteRect[] = []
  for (let y = 0; y < sprite.height; y++) {
    const row = sprite.rows[y] ?? ''
    let x = 0
    while (x < sprite.width) {
      const ch = row[x] ?? '.'
      if (ch === '.' || !sprite.palette[ch]) {
        x += 1
        continue
      }
      let run = 1
      while (x + run < sprite.width && row[x + run] === ch) run += 1
      rects.push({ x, y, width: run, height: 1, color: sprite.palette[ch]! })
      x += run
    }
  }
  return rects
}
