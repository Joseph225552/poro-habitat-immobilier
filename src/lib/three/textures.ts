import * as THREE from 'three'
import { createRng, range, type Rng } from './random'

/**
 * Textures procédurales dessinées sur canvas : aucune image externe n'est nécessaire,
 * ce qui garantit des visuels libres de droits et un poids réseau nul.
 */
type Painter = (ctx: CanvasRenderingContext2D, size: number, rng: Rng) => void

const cache = new Map<string, THREE.CanvasTexture>()

function makeTexture(key: string, size: number, seed: number, paint: Painter, repeat = 1, color = true) {
  const id = `${key}:${repeat}`
  const cached = cache.get(id)
  if (cached) return cached
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D indisponible')
  paint(ctx, size, createRng(seed))
  const texture = new THREE.CanvasTexture(canvas)
  texture.wrapS = THREE.RepeatWrapping
  texture.wrapT = THREE.RepeatWrapping
  texture.repeat.set(repeat, repeat)
  texture.anisotropy = 8
  if (color) texture.colorSpace = THREE.SRGBColorSpace
  cache.set(id, texture)
  return texture
}

function speckle(ctx: CanvasRenderingContext2D, size: number, rng: Rng, colors: string[], count: number, maxR: number) {
  for (let i = 0; i < count; i++) {
    ctx.fillStyle = colors[Math.floor(rng() * colors.length)]
    ctx.globalAlpha = range(rng, 0.15, 0.55)
    const r = range(rng, 0.4, maxR)
    ctx.beginPath()
    ctx.arc(rng() * size, rng() * size, r, 0, Math.PI * 2)
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

export const textures = {
  lawn: (repeat = 1) =>
    makeTexture('lawn', 512, 11, (ctx, s, rng) => {
      ctx.fillStyle = '#5d7a35'
      ctx.fillRect(0, 0, s, s)
      speckle(ctx, s, rng, ['#4b6a2a', '#6f8c3f', '#7d9a48', '#3f5a24'], 9000, 2.2)
    }, repeat),
  dryGrass: (repeat = 1) =>
    makeTexture('dry', 512, 12, (ctx, s, rng) => {
      ctx.fillStyle = '#9c8552'
      ctx.fillRect(0, 0, s, s)
      speckle(ctx, s, rng, ['#8f7f4c', '#b9a46a', '#7c7a45', '#c2ae78', '#9a6a45'], 9000, 2.6)
    }, repeat),
  laterite: (repeat = 1) =>
    makeTexture('laterite', 512, 13, (ctx, s, rng) => {
      ctx.fillStyle = '#a65a35'
      ctx.fillRect(0, 0, s, s)
      speckle(ctx, s, rng, ['#9a5233', '#c47a4f', '#8a4a2f', '#d08c5f', '#a85c3a'], 12000, 2.4)
      speckle(ctx, s, rng, ['#7d3f26', '#c98a62'], 140, 22)
    }, repeat),
  wood: (repeat = 1) =>
    makeTexture('wood', 512, 14, (ctx, s, rng) => {
      const planks = 8
      const w = s / planks
      for (let i = 0; i < planks; i++) {
        const base = range(rng, 0.85, 1.08)
        ctx.fillStyle = `rgb(${Math.round(150 * base)},${Math.round(98 * base)},${Math.round(60 * base)})`
        ctx.fillRect(i * w, 0, w, s)
        for (let g = 0; g < 26; g++) {
          ctx.strokeStyle = rng() > 0.5 ? 'rgba(90,55,30,0.25)' : 'rgba(200,150,100,0.18)'
          ctx.lineWidth = range(rng, 0.5, 1.6)
          const x = i * w + rng() * w
          ctx.beginPath()
          ctx.moveTo(x, 0)
          ctx.bezierCurveTo(x + range(rng, -4, 4), s * 0.3, x + range(rng, -4, 4), s * 0.7, x, s)
          ctx.stroke()
        }
        ctx.fillStyle = 'rgba(40,25,15,0.55)'
        ctx.fillRect(i * w, 0, 1.5, s)
      }
    }, repeat),
  stone: (repeat = 1) =>
    makeTexture('stone', 512, 15, (ctx, s, rng) => {
      ctx.fillStyle = '#6d6259'
      ctx.fillRect(0, 0, s, s)
      let y = 0
      while (y < s) {
        const h = range(rng, 26, 48)
        let x = -range(rng, 0, 40)
        while (x < s) {
          const w = range(rng, 40, 110)
          const tone = range(rng, 0.82, 1.12)
          ctx.fillStyle = `rgb(${Math.round(168 * tone)},${Math.round(150 * tone)},${Math.round(128 * tone)})`
          ctx.fillRect(x + 2, y + 2, w - 4, h - 4)
          x += w
        }
        y += h
      }
      speckle(ctx, s, rng, ['#5a5048', '#cdbba0'], 3000, 1.5)
    }, repeat),
  paving: (repeat = 1) =>
    makeTexture('paving', 512, 16, (ctx, s, rng) => {
      ctx.fillStyle = '#9c968c'
      ctx.fillRect(0, 0, s, s)
      const n = 4
      const t = s / n
      for (let i = 0; i < n; i++)
        for (let j = 0; j < n; j++) {
          const tone = range(rng, 0.94, 1.04)
          ctx.fillStyle = `rgb(${Math.round(222 * tone)},${Math.round(214 * tone)},${Math.round(200 * tone)})`
          ctx.fillRect(i * t + 2, j * t + 2, t - 4, t - 4)
        }
      speckle(ctx, s, rng, ['#b8ae9e', '#efe8dc'], 2500, 1.2)
    }, repeat),
  deck: (repeat = 1) =>
    makeTexture('deck', 512, 17, (ctx, s, rng) => {
      const boards = 10
      const h = s / boards
      for (let i = 0; i < boards; i++) {
        const tone = range(rng, 0.88, 1.06)
        ctx.fillStyle = `rgb(${Math.round(132 * tone)},${Math.round(92 * tone)},${Math.round(62 * tone)})`
        ctx.fillRect(0, i * h, s, h - 3)
        for (let g = 0; g < 14; g++) {
          ctx.strokeStyle = 'rgba(70,45,28,0.22)'
          ctx.beginPath()
          const y = i * h + rng() * h
          ctx.moveTo(0, y)
          ctx.lineTo(s, y + range(rng, -2, 2))
          ctx.stroke()
        }
      }
    }, repeat),
  porcelain: (repeat = 1) =>
    makeTexture('porcelain', 512, 18, (ctx, s, rng) => {
      ctx.fillStyle = '#cfc8bd'
      ctx.fillRect(0, 0, s, s)
      const t = s / 2
      for (let i = 0; i < 2; i++)
        for (let j = 0; j < 2; j++) {
          const tone = range(rng, 0.97, 1.02)
          ctx.fillStyle = `rgb(${Math.round(236 * tone)},${Math.round(231 * tone)},${Math.round(223 * tone)})`
          ctx.fillRect(i * t + 1, j * t + 1, t - 2, t - 2)
        }
      speckle(ctx, s, rng, ['#d9d2c6', '#f4f0ea'], 1500, 3)
    }, repeat),
  shutter: (repeat = 1) =>
    makeTexture('shutter', 256, 19, (ctx, s) => {
      for (let y = 0; y < s; y += 8) {
        ctx.fillStyle = '#9aa0a3'
        ctx.fillRect(0, y, s, 6)
        ctx.fillStyle = '#6b7073'
        ctx.fillRect(0, y + 6, s, 2)
      }
    }, repeat),
  blocks: (repeat = 1) =>
    makeTexture('blocks', 512, 20, (ctx, s, rng) => {
      ctx.fillStyle = '#8f8a82'
      ctx.fillRect(0, 0, s, s)
      const bh = 32
      const bw = 64
      for (let r = 0; r * bh < s; r++)
        for (let c = -1; c * bw < s; c++) {
          const tone = range(rng, 0.9, 1.06)
          ctx.fillStyle = `rgb(${Math.round(176 * tone)},${Math.round(172 * tone)},${Math.round(164 * tone)})`
          ctx.fillRect(c * bw + (r % 2) * 32 + 2, r * bh + 2, bw - 4, bh - 4)
        }
      speckle(ctx, s, rng, ['#77726a', '#c9c4ba'], 4000, 1.4)
    }, repeat),
  plaster: (repeat = 1) =>
    makeTexture('plaster', 256, 21, (ctx, s, rng) => {
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(0, 0, s, s)
      speckle(ctx, s, rng, ['#ece8e1', '#f6f3ee', '#e2ddd5'], 3000, 2)
    }, repeat),
  rug: (repeat = 1) =>
    makeTexture('rug', 512, 22, (ctx, s, rng) => {
      ctx.fillStyle = '#d8cfc0'
      ctx.fillRect(0, 0, s, s)
      ctx.strokeStyle = '#b9ad98'
      ctx.lineWidth = 10
      ctx.strokeRect(30, 30, s - 60, s - 60)
      ctx.strokeStyle = '#a81720'
      ctx.lineWidth = 3
      ctx.strokeRect(52, 52, s - 104, s - 104)
      speckle(ctx, s, rng, ['#cbbfac', '#e6ddcf'], 6000, 1.2)
    }, repeat),
}
