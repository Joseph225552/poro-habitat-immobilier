import * as THREE from 'three'
import type { Materials } from '../materials'
import { createRng } from '../random'
import { box, palm, place, roundedBox, shrub, simpleHouse, texturedBox, texturedPlane, tree, organicBlob } from '../primitives'

export type InteriorOptions = {
  evening?: boolean
  variant?: 'living' | 'dining' | 'office'
}

function sofa(m: Materials, w: number, material: THREE.Material) {
  const g = new THREE.Group()
  g.add(roundedBox(w, 0.42, 0.95, 0.08, material, 0, 0.08, 0))
  g.add(roundedBox(w, 0.5, 0.22, 0.08, material, 0, 0.42, -0.37))
  for (const x of [-w / 2 + 0.11, w / 2 - 0.11]) g.add(roundedBox(0.22, 0.32, 0.95, 0.06, material, x, 0.42, 0))
  for (let i = 0; i < Math.round(w / 0.9); i++) {
    g.add(roundedBox(0.42, 0.4, 0.14, 0.06, i % 2 ? m.fabricAccent : m.fabricLight, -w / 2 + 0.6 + i * 0.85, 0.52, -0.2))
  }
  return g
}

function plant(m: Materials, seed: number, h = 1.4) {
  const rng = createRng(seed)
  const g = new THREE.Group()
  g.add(box(0.45, 0.5, 0.45, m.anthracite))
  for (let i = 0; i < 5; i++) {
    const leaf = new THREE.Mesh(organicBlob(0.3, rng, 2), m.foliage[i % 4])
    leaf.position.set((rng() - 0.5) * 0.4, 0.6 + (h - 0.6) * rng(), (rng() - 0.5) * 0.4)
    leaf.castShadow = true
    g.add(leaf)
  }
  return g
}

function pendant(m: Materials, lit: boolean) {
  const g = new THREE.Group()
  g.add(box(0.02, 1, 0.02, m.darkMetal, 0, -1, 0))
  const shade = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.3, 24, 1, true), m.darkMetal)
  shade.position.y = -1.15
  shade.material.side = THREE.DoubleSide
  g.add(shade)
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.08, 12, 12), lit ? m.lampWarm : m.slab)
  bulb.position.y = -1.27
  g.add(bulb)
  return g
}

/**
 * Pièce de vie illustrative ouverte sur un jardin. La caméra se place dans la pièce
 * et regarde vers la baie (+Z).
 */
export function buildInterior(m: Materials, opts: InteriorOptions = {}) {
  const { evening = false, variant = 'living' } = opts
  const rng = createRng(variant === 'living' ? 801 : variant === 'dining' ? 802 : 803)
  const g = new THREE.Group()
  const W = 10
  const D = 8
  const H = 3.2
  const floor = variant === 'office' ? m.concrete : m.porcelain
  g.add(texturedPlane(W, D, floor as THREE.MeshStandardMaterial, 1.2, 0, 0.02, 0))
  g.add(box(W + 0.4, 0.3, D + 0.4, m.ceiling, 0, H, 0))
  g.add(box(0.2, H, D, m.render, -W / 2, 0, 0))
  g.add(box(0.2, H, D, variant === 'dining' ? m.wood : m.render, W / 2, 0, 0))
  g.add(box(W, H, 0.2, m.render, 0, 0, -D / 2))
  // Baie toute hauteur vers le jardin (ouverte, menuiseries fines)
  g.add(box(W, 0.12, 0.14, m.anthracite, 0, 0, D / 2))
  g.add(box(W, 0.35, 0.2, m.render, 0, H - 0.35, D / 2))
  for (let i = 0; i <= 4; i++) g.add(box(0.06, H - 0.35, 0.12, m.anthracite, -W / 2 + (i * W) / 4, 0, D / 2))

  if (variant === 'living') {
    g.add(texturedPlane(4.2, 3, m.rug as THREE.MeshStandardMaterial, 4.2, -0.5, 0.03, 0.6))
    place(g, sofa(m, 3.2, m.fabricLight), -0.5, 0, 2.3, Math.PI)
    place(g, sofa(m, 1.1, m.fabricDark), 2.3, 0, 0.8, -Math.PI / 2)
    g.add(roundedBox(1.4, 0.08, 0.8, 0.03, m.wood, -0.5, 0.36, 0.9))
    for (const [x, z] of [[-1.1, 0.6], [0.1, 0.6], [-1.1, 1.2], [0.1, 1.2]]) g.add(box(0.05, 0.36, 0.05, m.darkMetal, x, 0, z))
    // Bibliothèque murale et œuvres abstraites
    g.add(box(0.4, 2.4, 3.2, m.woodDark, -W / 2 + 0.3, 0, -0.5))
    for (let i = 0; i < 4; i++) g.add(box(0.38, 0.04, 3.1, m.slab, -W / 2 + 0.32, 0.5 + i * 0.6, -0.5))
    for (let i = 0; i < 3; i++) g.add(box(0.03, 1.1, 0.8, m.artwork[i], W / 2 - 0.12, 1.3, -2 + i * 1))
    g.add(box(2.6, 1.4, 0.04, m.artwork[0], -0.5, 1.2, -D / 2 + 0.12))
    g.add(box(2.4, 1.2, 0.03, m.artwork[1], -0.5, 1.3, -D / 2 + 0.15))
    place(g, plant(m, 11, 1.6), 3.8, 0, -3)
    place(g, plant(m, 12, 1.2), -4, 0, 3)
    place(g, pendant(m, evening), -0.5, H, 0.9)
  } else if (variant === 'dining') {
    // Îlot de cuisine et table à manger
    g.add(box(3.2, 0.9, 1, m.slab, -2.4, 0, -2.2))
    g.add(box(3.3, 0.05, 1.1, m.anthracite, -2.4, 0.9, -2.2))
    g.add(box(W - 0.6, 0.9, 0.65, m.woodDark, 0, 0, -D / 2 + 0.45))
    g.add(box(W - 0.6, 0.8, 0.4, m.woodDark, 0, 1.6, -D / 2 + 0.32))
    g.add(roundedBox(2.4, 0.07, 1, 0.02, m.wood, 1.6, 0.74, 0.8))
    for (const x of [0.9, 2.3]) g.add(box(0.08, 0.74, 0.8, m.darkMetal, x, 0, 0.8))
    for (const x of [0.9, 1.6, 2.3]) for (const z of [0.1, 1.5]) g.add(roundedBox(0.45, 0.48, 0.45, 0.05, m.fabricDark, x, 0, z))
    for (const x of [-3.2, -2.4, -1.6]) place(g, pendant(m, evening), x, H, -2.2)
    place(g, pendant(m, evening), 1.6, H, 0.8)
    place(g, plant(m, 13, 1.5), -4.3, 0, 3)
  } else {
    // Plateau de bureaux / local commercial aménagé
    for (let r = 0; r < 2; r++)
      for (let c = 0; c < 3; c++) {
        const x = -3 + c * 3
        const z = -2 + r * 2.4
        g.add(box(1.8, 0.05, 0.9, m.slab, x, 0.74, z))
        g.add(box(0.05, 0.74, 0.8, m.darkMetal, x - 0.85, 0, z), box(0.05, 0.74, 0.8, m.darkMetal, x + 0.85, 0, z))
        g.add(roundedBox(0.5, 0.5, 0.5, 0.06, m.fabricDark, x, 0, z + 0.7))
      }
    g.add(box(3, 0.05, 0.05, m.brandRed, 0, 2.2, -D / 2 + 0.12))
    for (let i = 0; i < 3; i++) place(g, pendant(m, evening), -3 + i * 3, H, -0.8)
    place(g, plant(m, 14, 1.6), 4.2, 0, 3)
  }

  // Éclairage d'appoint intérieur (rendus hors ligne uniquement)
  const fill = new THREE.PointLight('#ffe9cc', evening ? 18 : 10, 0, 2)
  fill.position.set(0, 2.7, 0)
  const bounce = new THREE.PointLight('#fff4e6', 6, 0, 2)
  bounce.position.set(0, 1, -3)
  g.add(fill, bounce)

  // Jardin extérieur visible par la baie
  g.add(texturedPlane(W + 2, 2.4, m.deck as THREE.MeshStandardMaterial, 2, 0, 0.01, D / 2 + 1.2))
  g.add(texturedPlane(60, 30, m.lawn, 4, 0, 0.005, D / 2 + 17))
  place(g, tree(rng, m, 1.5), -5, 0, D / 2 + 9)
  place(g, palm(rng, m, 7), 4, 0, D / 2 + 7)
  place(g, tree(rng, m, 1.3), 9, 0, D / 2 + 14)
  for (let i = 0; i < 6; i++) place(g, shrub(rng, m, 0.7, i % 2 === 0), -7 + i * 2.8, 0, D / 2 + 4)
  g.add(texturedBox(60, 2.2, 0.2, m.render as THREE.MeshStandardMaterial, 4, 0, 0, D / 2 + 22))
  return g
}

/** Projet d'aménagement : cour-jardin paysagère avec allées, bassin et pergola. */
export function buildCourtyard(m: Materials, opts: { evening?: boolean } = {}) {
  const rng = createRng(901)
  const g = new THREE.Group()
  g.add(texturedPlane(30, 30, m.lawn, 4, 0, 0.005, 0))
  g.add(texturedPlane(3, 30, m.paving, 1.8, 0, 0.02, 0))
  g.add(texturedPlane(30, 3, m.paving, 1.8, 0, 0.021, 0))
  g.add(box(6, 0.35, 6, m.stone, 0, 0, 0))
  const water = box(5.2, 0.06, 5.2, m.water, 0, 0.32, 0)
  water.castShadow = false
  g.add(water)
  for (const [x, z] of [[-8, -8], [8, -8], [-8, 8], [8, 8]]) {
    g.add(box(4, 0.5, 4, m.stone, x, 0, z))
    for (let i = 0; i < 3; i++) place(g, shrub(rng, m, 0.7, i === 0), x + (i - 1) * 1.1, 0.5, z)
  }
  for (const [x, z] of [[-4, 5], [4, -5], [-12, 0], [12, 0]]) place(g, palm(rng, m, 6), x, 0, z)
  for (const [x, z] of [[-12, -12], [12, 12]]) place(g, tree(rng, m, 1.3), x, 0, z)
  for (let i = 0; i < 4; i++) g.add(roundedBox(1.8, 0.45, 0.5, 0.05, m.wood, -6 + i * 4, 0, -2.4))
  g.add(box(30, 2.4, 0.3, m.renderWarm, 0, 0, -15), box(0.3, 2.4, 30, m.renderWarm, -15, 0, 0), box(0.3, 2.4, 30, m.renderWarm, 15, 0, 0))
  g.add(box(14, 3.5, 6, m.render, 0, 0, -12))
  if (opts.evening) for (let i = 0; i < 6; i++) g.add(box(0.12, 0.6, 0.12, m.lampWarm, -10 + i * 4, 0, 1.8))
  return g
}

/** Vue de quartier : plusieurs maisons de styles variés sur une trame de voies. */
export function buildNeighborhood(m: Materials) {
  const rng = createRng(950)
  const g = new THREE.Group()
  for (let r = -2; r <= 2; r++) g.add(texturedPlane(220, 8, m.laterite, 8, 0, 0.012, r * 40 + 20))
  for (let r = -2; r < 2; r++) {
    for (let c = -3; c <= 3; c++) {
      const x = c * 30 + (rng() - 0.5) * 4
      const z = r * 40 + 40
      const w = 9 + rng() * 6
      const d = 8 + rng() * 5
      const h = rng() > 0.6 ? 6.4 : 3.3
      const wall = [m.render, m.renderWarm, m.renderSand, m.renderTerracotta][Math.floor(rng() * 4)]
      place(g, simpleHouse(m, w, h, d, wall), x, 0, z)
      g.add(box(w + 10, 2, 0.15, m.renderWarm, x, 0, z + 12), box(w + 10, 2, 0.15, m.renderWarm, x, 0, z - 12))
      if (rng() > 0.4) place(g, tree(rng, m, 1 + rng() * 0.6), x + w / 2 + 3, 0, z + 6)
    }
  }
  return g
}
