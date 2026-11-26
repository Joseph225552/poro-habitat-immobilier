/**
 * Tests de bout en bout (Playwright, sans dépendance supplémentaire) sur l'export statique `out/`.
 * Prérequis : `npm run build`. Usage : npm run test:e2e
 * Vérifie : routes, débordement horizontal (7 résolutions), images, erreurs console,
 * menu mobile, recherche, filtres, galerie, formulaire, liens WhatsApp/appel, 3D, 404.
 */
import assert from 'node:assert/strict'
import { createServer } from '../../scripts/serve.mjs'
import { chromium } from '../../scripts/lib/playwright.mjs'

const PORT = 4400
const BASE = `http://localhost:${PORT}`
const ROUTES = ['/', '/biens', '/biens/villa-contemporaine-piscine', '/biens/terrain-residentiel-600-m2', '/services', '/realisations', '/a-propos', '/contact']
const VIEWPORTS = [[360, 800], [375, 812], [390, 844], [412, 915], [768, 1024], [1366, 768], [1440, 900]]

const server = createServer().listen(PORT)
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] })
const results = []
async function check(name, fn) {
  try {
    await fn()
    results.push({ name, ok: true })
    console.log(`  ✓ ${name}`)
  } catch (error) {
    results.push({ name, ok: false, error: error.message })
    console.log(`  ✗ ${name}\n    ${error.message.split('\n').slice(0, 8).join('\n    ')}`)
  }
}

async function newPage(viewport = [390, 844]) {
  const page = await browser.newPage({ viewport: { width: viewport[0], height: viewport[1] }, reducedMotion: 'reduce' })
  page.errors = []
  page.on('pageerror', (e) => page.errors.push(e.message))
  page.on('console', (m) => m.type() === 'error' && page.errors.push(m.text()))
  return page
}

async function scrollThrough(page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 400) {
      window.scrollTo(0, y)
      await new Promise((r) => setTimeout(r, 40))
    }
    window.scrollTo(0, 0)
  })
}

console.log('\nRoutes × résolutions (statut, débordement, images, console)')
for (const viewport of process.env.QUICK ? [] : VIEWPORTS) {
  const page = await newPage(viewport)
  for (const route of ROUTES) {
    await check(`${viewport.join('×')} ${route}`, async () => {
      const res = await page.goto(BASE + route, { waitUntil: 'networkidle' })
      assert.equal(res.status(), 200)
      await scrollThrough(page)
      await page.waitForTimeout(300)
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
      assert.ok(overflow <= 0, `débordement horizontal de ${overflow}px`)
      const broken = await page.evaluate(() =>
        Array.from(document.images).filter((i) => i.complete && i.naturalWidth === 0 && i.getAttribute('src')).map((i) => i.currentSrc || i.src),
      )
      assert.deepEqual(broken, [], `images cassées : ${broken.join(', ')}`)
      assert.equal(await page.locator('h1').count(), 1, 'un seul h1 attendu')
      assert.deepEqual(page.errors, [], `erreurs console : ${page.errors.join(' | ')}`)
    })
  }
  await page.close()
}

console.log('\nFonctionnalités')
await check('menu mobile : ouverture, navigation, Échap', async () => {
  const page = await newPage()
  await page.goto(BASE + '/')
  await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
  const dialog = page.getByRole('dialog', { name: 'Menu principal' })
  await dialog.waitFor()
  await page.keyboard.press('Escape')
  await dialog.waitFor({ state: 'detached' })
  await page.getByRole('button', { name: 'Ouvrir le menu' }).click()
  await page.getByRole('dialog').getByRole('link', { name: 'Nos services' }).click()
  await page.waitForURL('**/services')
  await page.close()
})

await check('recherche de l’accueil → catalogue filtré', async () => {
  const page = await newPage([1366, 768])
  await page.goto(BASE + '/')
  await page.locator('label', { hasText: 'Louer' }).click()
  await page.selectOption('#search-type', 'maison')
  await page.getByRole('button', { name: 'Rechercher' }).click()
  await page.waitForURL(/transaction=location.*type=maison/)
  await page.waitForSelector('#resultats article')
  const kinds = await page.locator('#resultats article').allInnerTexts()
  assert.ok(kinds.length >= 1 && kinds.every((t) => t.includes('À louer')))
  await page.close()
})

await check('catalogue : catégories, tri, état vide et réinitialisation', async () => {
  const page = await newPage([1440, 900])
  await page.goto(BASE + '/biens')
  await page.locator('#resultats article').first().waitFor()
  const total = await page.locator('#resultats article').count()
  await page.getByRole('button', { name: /^Terrains/ }).click()
  await page.waitForURL(/type=terrain/)
  await page.waitForFunction(() => document.querySelectorAll('#resultats article').length === 2, null, { timeout: 10000 })
  await page.selectOption('#f-ch', '3')
  await page.getByText('Aucun bien ne correspond à ces critères').waitFor()
  await page.getByRole('button', { name: 'Réinitialiser la recherche' }).click()
  await page.waitForFunction((n) => document.querySelectorAll('#resultats article').length === n, total, { timeout: 10000 })
  await page.selectOption('#f-sort', 'prix-asc')
  await page.waitForURL(/tri=prix-asc/)
  await page.close()
})

await check('fiche : galerie plein écran (suivant, miniature, Échap)', async () => {
  const page = await newPage([1440, 900])
  await page.goto(BASE + '/biens/villa-contemporaine-piscine')
  await page.getByRole('button', { name: 'Agrandir l’image principale' }).click()
  const box = page.getByRole('dialog', { name: /Galerie/ })
  await box.waitFor()
  await page.getByRole('button', { name: 'Image suivante' }).click()
  await box.getByText('2', { exact: true }).waitFor()
  await page.keyboard.press('ArrowRight')
  await box.getByText('3', { exact: true }).waitFor()
  await page.keyboard.press('Escape')
  await box.waitFor({ state: 'detached' })
  await page.close()
})

await check('fiche : WhatsApp prérempli, appel, demande de visite', async () => {
  const page = await newPage([1440, 900])
  await page.goto(BASE + '/biens/maison-familiale-veranda')
  const wa = await page.getByRole('link', { name: 'Écrire sur WhatsApp' }).first().getAttribute('href')
  assert.match(wa, /^https:\/\/wa\.me\/2250707709033\?text=/)
  assert.match(decodeURIComponent(wa), /Maison familiale avec véranda/)
  const tel = await page.getByRole('link', { name: 'Appeler l’agence' }).first().getAttribute('href')
  assert.equal(tel, 'tel:+2250707709033')
  await page.getByRole('link', { name: 'Demander une visite' }).first().click()
  await page.waitForURL(/contact\?demande=visite&bien=maison-familiale-veranda/)
  await page.waitForFunction(() => document.querySelector('#contact-type')?.value === 'visite', null, { timeout: 10000 })
  assert.equal(await page.inputValue('#contact-type'), 'visite')
  assert.equal(await page.inputValue('#contact-property'), 'maison-familiale-veranda')
  assert.match(await page.inputValue('#contact-message'), /visite/)
  await page.close()
})

await check('contact : validation puis confirmation (aucune requête réseau)', async () => {
  const page = await newPage()
  await page.goto(BASE + '/contact')
  const requests = []
  page.on('request', (r) => ['POST', 'PUT'].includes(r.method()) && requests.push(r.url()))
  await page.getByRole('button', { name: 'Envoyer la demande' }).click()
  await page.locator('form [role="alert"]').waitFor()
  assert.equal(await page.locator('[aria-invalid="true"]').count(), 4)
  await page.fill('#contact-name', 'Awa Koné')
  await page.fill('#contact-phone', '07 07 00 00 00')
  await page.selectOption('#contact-type', 'renseignement')
  await page.fill('#contact-message', 'Je cherche une maison à louer.')
  await page.getByRole('button', { name: 'Envoyer la demande' }).click()
  await page.getByText('Merci, Awa !').waitFor()
  assert.deepEqual(requests, [])
  const stored = await page.evaluate(() => localStorage.length + sessionStorage.length)
  assert.equal(stored, 0)
  await page.close()
})

await check('expérience 3D : chargement à la demande et changement de vue', async () => {
  const page = await newPage([1366, 768])
  await page.goto(BASE + '/')
  await page.locator('#experience-title').scrollIntoViewIfNeeded()
  const launch = page.getByRole('button', { name: 'Lancer l’expérience 3D' })
  if (await launch.isVisible()) await launch.click()
  await page.locator('section[aria-labelledby="experience-title"] canvas').waitFor({ timeout: 30000 })
  const views = page.getByRole('group', { name: 'Points de vue de la villa' })
  // Rendu WebGL logiciel (SwiftShader) très lent en test : on déclenche le bouton sans attendre la stabilité visuelle.
  await views.getByRole('button', { name: 'Vue aérienne' }).dispatchEvent('click')
  assert.equal(await views.getByRole('button', { name: 'Vue aérienne' }).getAttribute('aria-pressed'), 'true')
  assert.deepEqual(page.errors, [])
  await page.close()
})

await check('expérience 3D : repli image sans WebGL', async () => {
  const page = await newPage([390, 844])
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...rest) {
      return type.startsWith('webgl') ? null : original.call(this, type, ...rest)
    }
  })
  await page.goto(BASE + '/')
  await page.locator('#experience-title').scrollIntoViewIfNeeded()
  await page.getByRole('button', { name: 'Lancer l’expérience 3D' }).click()
  await page.getByText(/ne prend pas en charge l’affichage 3D/).waitFor()
  await page.close()
})

await check('réalisations : filtre par catégorie et visionneuse', async () => {
  const page = await newPage()
  await page.goto(BASE + '/realisations')
  await page.getByRole('button', { name: 'Construction', exact: true }).click()
  await page.waitForURL(/categorie=construction/)
  await page.waitForFunction(() => document.querySelectorAll('main ul.columns-1 > li').length === 2, null, { timeout: 10000 })
  await page.locator('main ul.columns-1 > li button').first().click()
  await page.getByRole('dialog').waitFor()
  await page.close()
})

await check('mentions de démonstration visibles', async () => {
  const page = await newPage()
  await page.goto(BASE + '/biens')
  assert.ok(await page.getByText('Démonstration conceptuelle — site non officiel de Poro Habitat Immobilier.').first().isVisible())
  assert.ok((await page.getByText('EXEMPLE DE DÉMONSTRATION — BIEN NON CONFIRMÉ').count()) >= 10)
  await page.close()
})

await check('services : 5 univers, demandes d’informations et travaux publics sous réserve', async () => {
  const page = await newPage([1440, 900])
  await page.goto(BASE + '/services')
  for (const id of ['immobilier', 'foncier', 'gestion', 'construction', 'etudes-projets']) {
    assert.equal(await page.locator(`section#${id}`).count(), 1, id)
  }
  assert.equal(await page.getByRole('link', { name: 'Demander des informations' }).count(), 5)
  await page.getByText('Périmètre exact à confirmer par l’entreprise.').waitFor()
  await page.locator('section#foncier').getByRole('link', { name: 'Demander des informations' }).click()
  await page.waitForURL(/service=foncier/)
  await page.waitForFunction(() => /Foncier/.test(document.querySelector('#contact-message')?.value ?? ''), null, { timeout: 10000 })
  await page.close()
})

await check('contact : adresse cartographique et horaires signalés comme à confirmer', async () => {
  const page = await newPage()
  await page.goto(BASE + '/contact')
  const maps = await page.getByRole('link', { name: /Ouvrir dans Google Maps/ }).getAttribute('href')
  assert.match(maps, /google\.com\/maps\/search\/\?api=1&query=C9PC%2B293/)
  await page.getByText('C9PC+293, Korhogo').first().waitFor()
  assert.ok(await page.getByText(/à confirmer — les informations concernant le lundi divergent/).isVisible())
  await page.close()
})

await check('page 404', async () => {
  const page = await newPage()
  const res = await page.goto(BASE + '/page-inexistante')
  assert.equal(res.status(), 404)
  await page.getByRole('heading', { name: 'Cette page est introuvable.' }).waitFor()
  await page.close()
})

await check('liens internes valides (aucun 404)', async () => {
  const page = await newPage([1440, 900])
  const seen = new Set()
  for (const route of ROUTES) {
    await page.goto(BASE + route)
    const hrefs = await page.$$eval('a[href^="/"]', (as) => as.map((a) => a.getAttribute('href')))
    hrefs.forEach((h) => seen.add(h.split('#')[0].split('?')[0] || '/'))
  }
  for (const href of seen) {
    const res = await page.request.get(BASE + href)
    assert.equal(res.status(), 200, `${href} → ${res.status()}`)
  }
  await page.close()
})

await browser.close()
server.close()
const failed = results.filter((r) => !r.ok)
console.log(`\n${results.length - failed.length}/${results.length} contrôles réussis`)
process.exit(failed.length ? 1 : 0)
