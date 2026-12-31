#!/usr/bin/env node
/**
 * 构建脚本：
 * 1) tsc -p tsconfig.build.json 生成 lib/index.d.ts（及共享类型声明）；
 * 2) esbuild 生成 Host ESM 入口 lib/index.js（零工具/零 prompt 注册的空壳）；
 * 3) esbuild 打包 Browser classic script lib/client.js：
 *    - bundle + format: iife + platform: browser + target: es2020；
 *    - external: ['react']，React 经 factory(require) 从宿主模块表获取，绝不内联第二份 React；
 *    - 外层包裹 window.__ModuleLoader__.load({ id, factory(require) { ... } })。
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, rmSync, statSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { build } from 'esbuild'

const here = dirname(fileURLToPath(import.meta.url))
const root = resolve(here, '..')
const libDir = resolve(root, 'lib')
const PLUGIN_ID = 'dsh-plugin-neon-glass-pet'

function log(message) {
  process.stdout.write(`[build] ${message}\n`)
}

function runTsc() {
  const tscBin = resolve(root, 'node_modules/typescript/bin/tsc')
  if (!existsSync(tscBin)) {
    throw new Error(`未找到 TypeScript 编译器：${tscBin}，请先在项目目录执行 npm install`)
  }
  execFileSync(process.execPath, [tscBin, '-p', 'tsconfig.build.json'], {
    cwd: root,
    stdio: 'inherit',
  })
}

async function main() {
  rmSync(libDir, { recursive: true, force: true })
  mkdirSync(libDir, { recursive: true })

  log('1/3 生成 Host 类型声明 (tsc -p tsconfig.build.json)')
  runTsc()

  log('2/3 构建 Host 入口 lib/index.js')
  await build({
    entryPoints: [resolve(root, 'src/index.ts')],
    outfile: resolve(root, 'lib/index.js'),
    bundle: true,
    format: 'esm',
    platform: 'neutral',
    target: 'es2020',
    minify: false,
    legalComments: 'none',
    logLevel: 'warning',
  })

  log('3/3 打包 Browser 客户端 lib/client.js（classic IIFE，React 外置）')
  await build({
    entryPoints: [resolve(root, 'src/client/index.ts')],
    outfile: resolve(root, 'lib/client.js'),
    bundle: true,
    format: 'iife',
    globalName: '__dshNeonGlassPet',
    platform: 'browser',
    target: 'es2020',
    external: ['react'],
    jsx: 'transform',
    jsxFactory: 'React.createElement',
    jsxFragment: 'React.Fragment',
    minify: true,
    legalComments: 'none',
    sourcemap: false,
    banner: {
      // 官方模板写法：React 经 factory 参数 require('react') 从宿主模块表取得，绝不内联
      js: `window.__ModuleLoader__.load({id:${JSON.stringify(PLUGIN_ID)},factory(require){"use strict";const React=require("react");`,
    },
    footer: {
      js: 'return __dshNeonGlassPet;}});',
    },
    logLevel: 'warning',
  })

  for (const file of ['lib/index.js', 'lib/index.d.ts', 'lib/client.js']) {
    const full = resolve(root, file)
    if (!existsSync(full)) throw new Error(`构建产物缺失：${file}`)
    log(`✓ ${file} (${(statSync(full).size / 1024).toFixed(1)} KB)`)
  }
}

main().catch((error) => {
  console.error('[build] 失败:', error)
  process.exit(1)
})
