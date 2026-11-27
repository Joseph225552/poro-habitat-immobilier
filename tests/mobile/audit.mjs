/**
 * Audit mobile (Android) de l'export statique `out/` : poids des pages, nombre de requêtes,
 * zones tactiles, tailles de texte, chargement sur connexion lente (3G simulée + processeur ralenti ×4).
 * Prérequis : `npm run build`. Usage : npm run test:mobile   (JSON=1 pour une sortie JSON)
 */
import { createServer } from '../../scripts/serve.mjs'
import { chromium } from '../../scripts/lib/playwright.mjs'

const PORT = 4401
const BASE = `http://localhost:${PORT}`
const ROUTES = ['/', '/biens', '/biens/villa-contemporaine-piscine', '/services', '/realisations', '/a-propos', '/contact']
// Android d'entrée de gamme (360 px, DPR 2), Android courant (390 px, DPR 2.75), tablette (768 px, DPR 2).
const DEVICES = [
  { name: 'Android 360', width: 360, height: 780, dpr: 2, budgetKB: 1600 },
  { name: 'Android 390', width: 390, height: 844, dpr: 2.75, budgetKB: 1600 },
  // Tablette : le plus souvent en Wi-Fi, images et vidéo plus grandes.
  { name: 'Tablette 768', width: 768, height: 1024, dpr: 2, budgetKB: 2000 },
]
const UA = 'Mozilla/5.0 (Linux; Android 13; SM-A145F) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36'
// Budgets : page complète après défilement (par appareil, ci-dessus) et premier affichage en 3G.
const BUDGET_SLOW_LCP_MS = 6000
const MIN_TARGET = 40 // px, zone tactile minimale tolérée (recommandation 48 px)
const MIN_FONT = 11 // px (les surtitres en capitales espacées de 11,5 px restent tolérés)

const server = createServer().listen(PORT)
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const report = { devices: [], slow: [], problems: [] }

async function open(device, { slow = false } = {}) {
  const context = await browser.newContext({
    viewport: { width: device.width, height: device.height },
    deviceScaleFactor: device.dpr, isMobile: device.width < 700, hasTouch: true, userAgent: UA,
  })
  const page = await context.newPage()
  const cdp = await context.newCDPSession(page)
  await cdp.send('Network.enable')
  await cdp.send('Network.setCacheDisabled', { cacheDisabled: true })
  if (slow) {
    // « Slow 3G » de Chrome DevTools : 400 kbit/s, 400 ms de latence.
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 400, downloadThroughput: 50_000, uploadThroughput: 50_000 })
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
  }
  let bytes = 0
  const byType = {}
  let requests = 0
  cdp.on('Network.loadingFinished', (e) => { bytes += e.encodedDataLength })
  cdp.on('Network.responseReceived', (e) => {
    requests++
    const t = e.type
    byType[t] = (byType[t] ?? 0) + 1
  })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  return { context, page, stats: () => ({ kb: Math.round(bytes / 1024), requests, byType }), errors }
}

async function lcp(page) {
  return page.evaluate(() => new Promise((resolve) => {
    let value = 0
    new PerformanceObserver((list) => { for (const e of list.getEntries()) value = e.startTime }).observe({ type: 'largest-contentful-paint', buffered: true })
    setTimeout(() => resolve(Math.round(value)), 300)
  }))
}

for (const device of DEVICES) {
  for (const route of ROUTES) {
    const { context, page, stats, errors } = await open(device)
    await page.goto(BASE + route, { waitUntil: 'load' })
    const initial = stats().kb
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 300) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)) }
    })
    await page.waitForTimeout(800)
    const audit = await page.evaluate(({ MIN_TARGET, MIN_FONT }) => {
      const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' }
      const label = (el) => (el.getAttribute('aria-label') || el.textContent || el.getAttribute('href') || '').trim().replace(/\s+/g, ' ').slice(0, 50)
      const smallTargets = []
      for (const el of document.querySelectorAll('a[href], button, input, select, textarea, [role="button"]')) {
        if (!visible(el)) continue
        const r = el.getBoundingClientRect()
        // Éléments masqués visuellement (lien d’évitement .sr-only, champ anti-robot) : ignorés.
        const cs = getComputedStyle(el)
        if (cs.clip.startsWith('rect(0') || cs.clipPath.startsWith('inset(50%') || r.width <= 2 || r.height <= 2) continue
        // Lien au fil du texte (dans un paragraphe) : exempté, comme le prévoit le WCAG 2.5.8.
        const inline = el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.closest('p, li')
        if (inline) continue
        if (Math.min(r.width, r.height) < MIN_TARGET) smallTargets.push(`${el.tagName.toLowerCase()} « ${label(el)} » ${Math.round(r.width)}×${Math.round(r.height)}`)
      }
      const smallText = new Set()
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
      while (walker.nextNode()) {
        const node = walker.currentNode
        if (!node.textContent.trim()) continue
        const el = node.parentElement
        if (!el || !visible(el) || el.closest('[aria-hidden="true"], svg')) continue
        const size = parseFloat(getComputedStyle(el).fontSize)
        if (size < MIN_FONT) smallText.add(`${size}px « ${node.textContent.trim().slice(0, 40)} »`)
      }
      return {
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        smallTargets: [...new Set(smallTargets)],
        smallText: [...smallText],
        demoLabel: document.body.innerText.includes('Démonstration conceptuelle'),
        oversized: Array.from(document.images).filter((i) => i.currentSrc && !i.currentSrc.includes('/brand/') && i.naturalWidth > i.clientWidth * devicePixelRatio * 1.6 && i.clientWidth > 0)
          .map((i) => `${i.currentSrc.split('/').pop()} (${i.naturalWidth}px pour ${Math.round(i.clientWidth * devicePixelRatio)}px)`),
      }
    }, { MIN_TARGET, MIN_FONT })
    const total = stats()
    const row = { device: device.name, route, initialKB: initial, totalKB: total.kb, requests: total.requests, ...audit, errors }
    report.devices.push(row)
    if (total.kb > device.budgetKB) report.problems.push(`${device.name} ${route} : ${total.kb} Ko > budget ${device.budgetKB} Ko`)
    if (audit.overflow > 0) report.problems.push(`${device.name} ${route} : débordement horizontal ${audit.overflow}px`)
    if (!audit.demoLabel) report.problems.push(`${device.name} ${route} : mention de démonstration absente`)
    if (errors.length) report.problems.push(`${device.name} ${route} : erreurs ${errors.join(' | ')}`)
    for (const t of audit.smallTargets) report.problems.push(`${device.name} ${route} : zone tactile petite ${t}`)
    for (const t of audit.smallText) report.problems.push(`${device.name} ${route} : texte petit ${t}`)
    await context.close()
  }
}

// Connexion lente : premier affichage utile sur Android 360.
for (const route of ['/', '/biens', '/biens/villa-contemporaine-piscine', '/contact']) {
  const { context, page, stats } = await open(DEVICES[0], { slow: true })
  const t0 = Date.now()
  await page.goto(BASE + route, { waitUntil: 'domcontentloaded', timeout: 120_000 })
  const dcl = Date.now() - t0
  await page.waitForLoadState('load', { timeout: 120_000 })
  const load = Date.now() - t0
  const lcpMs = await lcp(page)
  const row = { route, domContentLoadedMs: dcl, loadMs: load, lcpMs, kb: stats().kb }
  report.slow.push(row)
  if (lcpMs > BUDGET_SLOW_LCP_MS) report.problems.push(`3G lente ${route} : LCP ${lcpMs} ms > ${BUDGET_SLOW_LCP_MS} ms`)
  await context.close()
}

await browser.close()
server.close()

if (process.env.JSON) console.log(JSON.stringify(report, null, 2))
else {
  console.log('\nPoids par page (Ko transférés : premier affichage → après défilement complet, requêtes)')
  for (const r of report.devices) console.log(`  ${r.device.padEnd(13)} ${r.route.padEnd(36)} ${String(r.initialKB).padStart(5)} → ${String(r.totalKB).padStart(5)} Ko  ${r.requests} req.`)
  console.log('\nConnexion 3G lente + processeur ×4 (Android 360)')
  for (const r of report.slow) console.log(`  ${r.route.padEnd(36)} LCP ${r.lcpMs} ms · DOMContentLoaded ${r.domContentLoadedMs} ms · chargement ${r.loadMs} ms · ${r.kb} Ko`)
  const oversized = [...new Set(report.devices.flatMap((r) => r.oversized.map((o) => `${r.device} ${r.route} ${o}`)))]
  if (oversized.length) { console.log('\nImages plus grandes que nécessaire (info)'); oversized.forEach((o) => console.log('  · ' + o)) }
  console.log(report.problems.length ? `\n${report.problems.length} problème(s) :` : '\nAucun problème détecté.')
  report.problems.forEach((p) => console.log('  ✗ ' + p))
}
process.exit(report.problems.length ? 1 : 0)
