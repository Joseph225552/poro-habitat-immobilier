/**
 * Génère la vidéo d'accueil : lent travelling latéral autour de la villa illustrative,
 * en aller-retour (boucle sans saut). Sorties : public/videos/villa-{paysage,portrait}.mp4 (+ villa-portrait-540.mp4 pour téléphones)
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { openRenderer } from './render.mjs'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..')
const FPS = 24
const UNIQUE = 120 // 5 s aller + 5 s retour = boucle de 10 s

const variants = [
  { name: 'villa-paysage', width: 1280, height: 720, fov: 50, from: [15.5, 1.7, 17.3], to: [8.5, 2.0, 17.3], targetFrom: [-1, 3.2, 0], targetTo: [-2.5, 3.2, 0] },
  { name: 'villa-portrait', width: 720, height: 1280, fov: 64, from: [12.5, 1.6, 17.3], to: [7, 1.9, 17.3], targetFrom: [-0.5, 3.6, 0], targetTo: [-2, 3.6, 0] },
]

const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t)
const only = process.argv[2]

const { browser, page } = await openRenderer()
for (const v of variants.filter((x) => !only || x.name.includes(only))) {
  const dir = path.join(root, '.render-cache', v.name)
  await fs.rm(dir, { recursive: true, force: true })
  await fs.mkdir(dir, { recursive: true })
  const ss = 1.5
  await page.evaluate((shot) => window.prepareShot(shot), {
    name: v.name, scene: 'villa', time: 'golden', position: v.from, target: v.targetFrom, fov: v.fov,
    width: Math.round(v.width * ss), height: Math.round(v.height * ss),
  })
  for (let i = 0; i < UNIQUE; i++) {
    const t = 0.5 - 0.5 * Math.cos((Math.PI * i) / (UNIQUE - 1))
    const url = await page.evaluate(([p, q]) => window.renderFrame(p, q), [lerp(v.from, v.to, t), lerp(v.targetFrom, v.targetTo, t)])
    const buf = Buffer.from(url.split(',')[1], 'base64')
    await fs.writeFile(path.join(dir, `f${String(i).padStart(4, '0')}.png`), buf)
    await fs.writeFile(path.join(dir, `f${String(2 * UNIQUE - 1 - i).padStart(4, '0')}.png`), buf)
    if (i % 20 === 0) console.log(`${v.name} ${i}/${UNIQUE}`)
  }
  await page.evaluate(() => window.disposeShot())
  const outDir = path.join(root, 'public/videos')
  await fs.mkdir(outDir, { recursive: true })
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(dir, 'f%04d.png'),
    '-vf', `scale=${v.width}:${v.height}:flags=lanczos,format=yuv420p`, '-c:v', 'libx264', '-preset', 'slow', '-crf', '27',
    '-profile:v', 'high', '-movflags', '+faststart', '-an', path.join(outDir, `${v.name}.mp4`)])
  // Image d'attente (poster) issue de la première image
  execFileSync('convert', [path.join(dir, 'f0000.png'), '-resize', `${v.width}x`, '-quality', '78', path.join(outDir, `${v.name}-poster.webp`)])
  // Variante allégée pour téléphones (540×960, ~340 Ko) : la vidéo est un fond derrière un voile sombre.
  if (v.name === 'villa-portrait') {
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', path.join(outDir, `${v.name}.mp4`),
      '-vf', 'scale=540:960:flags=lanczos,format=yuv420p', '-c:v', 'libx264', '-preset', 'slow', '-crf', '30',
      '-profile:v', 'main', '-movflags', '+faststart', '-an', path.join(outDir, `${v.name}-540.mp4`)])
  }
  console.log(`✓ ${v.name}.mp4`)
}
await browser.close()
