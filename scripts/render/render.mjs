/**
 * Génère les visuels illustratifs du site (rendus 3D originaux, libres de droits).
 * Usage : node scripts/render/render.mjs [filtre]   (filtre = sous-chaîne du nom de plan)
 * Sorties : public/images/<dossier>/<nom>-{480,828,1280,1920}.webp (+ variantes 2048 si utile)
 */
import { build } from 'esbuild'
import fs from 'node:fs/promises'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { chromium } from '../lib/playwright.mjs'
import { shots } from './shots.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const tmp = path.join(root, '.render-cache')
const filter = process.argv[2]
export const WIDTHS = [480, 828, 1280, 1920]

async function bundle() {
  const result = await build({
    entryPoints: [path.join(root, 'scripts/render/entry.ts')],
    bundle: true,
    format: 'iife',
    write: false,
    target: 'es2022',
    logLevel: 'error',
  })
  return result.outputFiles[0].text
}

export async function openRenderer() {
  const code = await bundle()
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] })
  const page = await browser.newPage()
  page.on('console', (msg) => { if (msg.type() === 'error' || msg.type() === 'warning') console.log('[page]', msg.text()) })
  page.on('pageerror', (err) => console.error('[page error]', err.message))
  await page.setContent('<!doctype html><html><body style="margin:0"></body></html>')
  await page.addScriptTag({ content: code })
  await page.waitForFunction(() => window.renderReady === true)
  return { browser, page }
}

export function exportWebp(png, outBase, widths = WIDTHS, quality = 80) {
  for (const w of widths) {
    execFileSync('convert', [png, '-filter', 'Lanczos', '-resize', `${w}x`, '-quality', String(quality), '-define', 'webp:method=6', `${outBase}-${w}.webp`])
  }
}

async function main() {
  await fs.mkdir(tmp, { recursive: true })
  const { browser, page } = await openRenderer()
  const list = shots.filter((s) => !filter || s.name.includes(filter))
  for (const shot of list) {
    const t0 = Date.now()
    // Suréchantillonnage x2 puis réduction Lanczos : anticrénelage de haute qualité.
    const scale = shot.supersample ?? 2
    const dataUrl = await page.evaluate((s) => window.renderShot(s), { ...shot, width: shot.width * scale, height: shot.height * scale })
    const png = path.join(tmp, `${path.basename(shot.name)}.png`)
    await fs.writeFile(png, Buffer.from(dataUrl.split(',')[1], 'base64'))
    const outBase = path.join(root, 'public/images', shot.name)
    await fs.mkdir(path.dirname(outBase), { recursive: true })
    const widths = WIDTHS.filter((w) => w <= shot.width)
    exportWebp(png, outBase, widths.length ? widths : [shot.width])
    console.log(`✓ ${shot.name} (${((Date.now() - t0) / 1000).toFixed(1)} s)`)
  }
  await browser.close()
}

if (process.argv[1] === fileURLToPath(import.meta.url)) await main()
