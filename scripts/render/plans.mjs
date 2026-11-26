/**
 * Rastérise les illustrations vectorielles (plans) en WebP 16:9 pour les galeries.
 * Sorties : public/images/plans/<nom>-{480,828,1280,1920}.webp
 */
import { build } from 'esbuild'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from '../lib/playwright.mjs'
import { exportWebp } from './render.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const tmp = path.join(root, '.render-cache')
await fs.mkdir(tmp, { recursive: true })
// Bundle placé dans le projet pour que les paquets externes (react) soient résolus depuis node_modules.
const out = path.join(root, 'scripts/render/.plans-entry.build.mjs')
await build({ entryPoints: [path.join(root, 'scripts/render/plans-entry.tsx')], bundle: true, platform: 'node', format: 'esm', jsx: 'automatic', packages: 'external', outfile: out, logLevel: 'error' })
const { plans } = await import(pathToFileURL(out).href)

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 })
await fs.mkdir(path.join(root, 'public/images/plans'), { recursive: true })
for (const [name, svg] of Object.entries(plans)) {
  await page.setContent(`<!doctype html><html><body style="margin:0;width:1920px;height:1080px;display:flex;align-items:center;justify-content:center;background:#efece6">
    <div style="width:${name === 'dossier-etude' ? 640 : 1640}px;max-height:1000px;filter:drop-shadow(0 24px 40px rgba(21,21,21,.18))">${svg.replace('<svg', '<svg style="width:100%;height:auto;display:block;max-height:1000px"')}</div></body></html>`)
  const png = path.join(tmp, `${name}.png`)
  await page.screenshot({ path: png })
  exportWebp(png, path.join(root, 'public/images/plans', name), undefined, 86)
  console.log(`✓ plans/${name}`)
}
await browser.close()
