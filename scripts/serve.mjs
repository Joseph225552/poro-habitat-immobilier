/**
 * Serveur statique minimal pour prévisualiser le dossier `out/` comme Cloudflare Pages
 * (URL sans extension : /biens → biens.html, page 404.html, compression gzip des fichiers texte
 * comme le fait Cloudflare). Aucune dépendance.
 * Usage : node scripts/serve.mjs [port]
 */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import zlib from 'node:zlib'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../out')
const port = Number(process.argv[2] || process.env.PORT || 3000)
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ico': 'image/x-icon',
  '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
}

function resolve(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]).replace(/\/+$/, '') || '/index'
  const candidates = [clean, `${clean}.html`, path.join(clean, 'index.html')]
  for (const c of candidates) {
    const file = path.join(root, c)
    if (!file.startsWith(root)) return null
    if (fs.existsSync(file) && fs.statSync(file).isFile()) return file
  }
  return null
}

export function createServer() {
  return http.createServer((req, res) => {
    const file = resolve(req.url || '/')
    const target = file ?? path.join(root, '404.html')
    const stat = fs.statSync(target)
    const type = types[path.extname(target)] || 'application/octet-stream'
    const range = req.headers.range
    if (range && file) {
      const [s, e] = range.replace('bytes=', '').split('-')
      const start = Number(s)
      const end = e ? Number(e) : stat.size - 1
      res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 })
      fs.createReadStream(target, { start, end }).pipe(res)
      return
    }
    const compressible = /text|javascript|json|xml|svg/.test(type)
    if (compressible && /gzip/.test(req.headers['accept-encoding'] || '')) {
      res.writeHead(file ? 200 : 404, { 'Content-Type': type, 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' })
      fs.createReadStream(target).pipe(zlib.createGzip({ level: 6 })).pipe(res)
      return
    }
    res.writeHead(file ? 200 : 404, { 'Content-Type': type, 'Content-Length': stat.size, 'Accept-Ranges': 'bytes' })
    fs.createReadStream(target).pipe(res)
  })
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  createServer().listen(port, () => console.log(`Démonstration servie sur http://localhost:${port}`))
}
