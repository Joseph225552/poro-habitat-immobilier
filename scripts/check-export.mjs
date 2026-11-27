/**
 * Vérification automatique de l'export statique avant publication (lancée après `npm run build`).
 * Si un contrôle échoue, la commande s'arrête en erreur : Cloudflare Pages annule alors
 * le déploiement et la version déjà en ligne reste en place.
 * Usage : node scripts/check-export.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../out')
const MAX_FILE = 25 * 1024 * 1024 // limite Cloudflare Pages : 25 Mio par fichier
const MAX_FILES = 20000 // limite Cloudflare Pages (offre gratuite) : 20 000 fichiers
const problems = []

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name)
    return e.isDirectory() ? walk(full) : [full]
  })
}

if (!fs.existsSync(out)) {
  console.error('✗ Dossier out/ introuvable : lancez d’abord « npm run build ».')
  process.exit(1)
}

const files = walk(out)
for (const required of ['index.html', '404.html', '_headers', 'robots.txt', 'sitemap.xml']) {
  if (!fs.existsSync(path.join(out, required))) problems.push(`fichier manquant : ${required}`)
}
for (const page of ['biens', 'services', 'realisations', 'a-propos', 'contact']) {
  if (!fs.existsSync(path.join(out, `${page}.html`))) problems.push(`page manquante : /${page}`)
}
if (files.length > MAX_FILES) problems.push(`${files.length} fichiers (limite ${MAX_FILES})`)
for (const f of files) {
  const size = fs.statSync(f).size
  if (size > MAX_FILE) problems.push(`fichier trop lourd (${(size / 1048576).toFixed(1)} Mio) : ${path.relative(out, f)}`)
}

const home = fs.existsSync(path.join(out, 'index.html')) ? fs.readFileSync(path.join(out, 'index.html'), 'utf8') : ''
if (!/Démonstration conceptuelle/.test(home)) problems.push('mention « Démonstration conceptuelle » absente de l’accueil')

if (process.env.NEXT_PUBLIC_ALLOW_INDEXING !== 'true') {
  const headers = fs.existsSync(path.join(out, '_headers')) ? fs.readFileSync(path.join(out, '_headers'), 'utf8') : ''
  if (!/X-Robots-Tag:\s*noindex/i.test(headers)) problems.push('démonstration indexable : X-Robots-Tag absent de _headers')
  const robots = fs.existsSync(path.join(out, 'robots.txt')) ? fs.readFileSync(path.join(out, 'robots.txt'), 'utf8') : ''
  if (!/Disallow:\s*\/\s*$/m.test(robots)) problems.push('démonstration indexable : robots.txt n’interdit pas l’exploration')
}

if (problems.length) {
  console.error(`✗ Export non publiable :\n  - ${problems.join('\n  - ')}`)
  process.exit(1)
}
const total = files.reduce((s, f) => s + fs.statSync(f).size, 0)
console.log(`✓ Export prêt pour Cloudflare Pages : ${files.length} fichiers, ${(total / 1048576).toFixed(1)} Mio.`)
