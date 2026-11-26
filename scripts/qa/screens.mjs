/** Captures d'écran de contrôle visuel. Usage : node scripts/qa/screens.mjs <url-base> <dossier> [chemins…] */
import { chromium } from '../lib/playwright.mjs'
import fs from 'node:fs/promises'

const [base = 'http://localhost:4321', outDir = 'qa-shots', ...paths] = process.argv.slice(2)
const pages = paths.length ? paths : ['/']
const viewports = (process.env.VIEWPORTS || '390x844,1440x900').split(',').map((v) => v.split('x').map(Number))
await fs.mkdir(outDir, { recursive: true })
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
for (const [w, h] of viewports) {
  const page = await browser.newPage({ viewport: { width: w, height: h }, reducedMotion: process.env.MOTION ? 'no-preference' : 'reduce' })
  for (const p of pages) {
    await page.goto(base + p, { waitUntil: 'networkidle' })
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)) }
      window.scrollTo(0, 0)
    })
    await page.waitForTimeout(600)
    const name = `${outDir}/${w}${p.replace(/[/?=&#]/g, '_') || '_home'}.png`
    await page.screenshot({ path: name, fullPage: process.env.FULL !== '0' })
    console.log(name)
  }
  await page.close()
}
await browser.close()
