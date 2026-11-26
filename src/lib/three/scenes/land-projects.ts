import * as THREE from 'three'
import type { Materials } from '../materials'
import { createRng, range } from '../random'
import { box, cylinder, place, simpleHouse, texturedPlane, tree } from '../primitives'

/** Borne de délimitation à tête rouge. */
function borne(m: Materials) {
  const g = new THREE.Group()
  g.add(box(0.25, 0.6, 0.25, m.bornes), box(0.27, 0.12, 0.27, m.brandRed, 0, 0.6, 0))
  return g
}

/**
 * Projet d'aménagement foncier illustratif : lotissement tramé de voies en latérite,
 * lots bornés, quelques lots bâtis, réseau électrique le long de la voie principale.
 */
export function buildSubdivision(m: Materials) {
  const rng = createRng(1101)
  const g = new THREE.Group()
  const cols = 5
  const rows = 3
  const lw = 18
  const ld = 24
  const road = 10
  const width = cols * lw + (cols + 1) * road
  const depth = rows * ld + (rows + 1) * road
  // Voies compactées (teinte plus claire) et lots
  g.add(texturedPlane(width, depth, m.laterite, 8, 0, 0.01, 0))
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const x = -width / 2 + road + lw / 2 + c * (lw + road)
      const z = -depth / 2 + road + ld / 2 + r * (ld + road)
      const lot = texturedPlane(lw, ld, m.dryGrass, 6, x, 0.02, z)
      g.add(lot)
      for (const [dx, dz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) place(g, borne(m), x + (dx * lw) / 2, 0, z + (dz * ld) / 2)
      const built = (c * 7 + r * 3) % 5 === 0
      if (built) {
        const wall = [m.render, m.renderWarm, m.renderSand][(c + r) % 3]
        place(g, simpleHouse(m, 10, rng() > 0.5 ? 6.4 : 3.3, 9, wall), x, 0, z - 3)
      } else if (rng() > 0.5) {
        place(g, tree(rng, m, range(rng, 1, 1.4), 'savanna'), x + range(rng, -5, 5), 0, z + range(rng, -6, 6))
      }
    }
  }
  // Voie principale bitumée et poteaux électriques
  g.add(texturedPlane(width + 60, road, m.asphalt as THREE.MeshStandardMaterial, 8, 0, 0.015, depth / 2 + road / 2 + 2))
  for (let i = -5; i <= 5; i++) {
    g.add(cylinder(0.12, 8, m.concrete, i * 16, 0, depth / 2 + 1, 8))
    g.add(box(1.6, 0.1, 0.1, m.darkMetal, i * 16, 7.4, depth / 2 + 1))
  }
  // Panneau d'entrée (sans inscription)
  g.add(box(0.15, 3, 0.15, m.darkMetal, -width / 2 + 2, 0, depth / 2 + 1.4), box(0.15, 3, 0.15, m.darkMetal, -width / 2 + 6, 0, depth / 2 + 1.4))
  g.add(box(4.6, 1.8, 0.12, m.sign, -width / 2 + 4, 2.2, depth / 2 + 1.4), box(4.6, 0.3, 0.13, m.brandRed, -width / 2 + 4, 2.2, depth / 2 + 1.4))
  for (let i = 0; i < 24; i++) {
    const a = rng() * Math.PI * 2
    const d = range(rng, Math.max(width, depth) / 2 + 10, 140)
    place(g, tree(rng, m, range(rng, 1.1, 1.7), 'savanna'), Math.cos(a) * d, 0, Math.sin(a) * d)
  }
  return g
}

/** Chantier de voirie illustratif : couche de forme compactée, caniveaux, buses, compacteur, balisage. */
export function buildRoadworks(m: Materials) {
  const rng = createRng(1201)
  const g = new THREE.Group()
  const L = 120
  g.add(texturedPlane(L, 9, m.concrete as THREE.MeshStandardMaterial, 6, 0, 0.03, 0))
  g.add(texturedPlane(L, 16, m.laterite, 6, 0, 0.02, 0))
  // Partie déjà revêtue
  g.add(texturedPlane(40, 8.6, m.asphalt as THREE.MeshStandardMaterial, 8, -40, 0.05, 0))
  for (let i = 0; i < 8; i++) g.add(box(2.5, 0.01, 0.15, m.slab, -58 + i * 5, 0.055, 0))
  // Caniveaux en U de part et d'autre
  for (const z of [-5.2, 5.2]) {
    g.add(box(L, 0.5, 0.15, m.concrete, 0, -0.1, z - 0.4), box(L, 0.5, 0.15, m.concrete, 0, -0.1, z + 0.4))
  }
  // Buses en béton stockées
  for (let i = 0; i < 4; i++) {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 2, 24, 1, true), m.concrete)
    pipe.material.side = THREE.DoubleSide
    pipe.rotation.z = Math.PI / 2
    pipe.position.set(-14 + (i % 2) * 2.2, 0.6 + Math.floor(i / 2) * 1.1, 8.5)
    pipe.castShadow = pipe.receiveShadow = true
    g.add(pipe)
  }
  // Compacteur à cylindre (stylisé)
  const roller = new THREE.Group()
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 2.1, 24), m.darkMetal)
  drum.rotation.x = Math.PI / 2
  drum.position.set(1.6, 0.8, 0)
  drum.castShadow = true
  roller.add(drum)
  roller.add(box(2.2, 1.1, 2, m.brandRed, -0.6, 0.6, 0), box(1.2, 1.2, 1.4, m.anthracite, -0.9, 1.7, 0))
  for (const z of [-0.9, 0.9]) {
    const w = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.4, 20), m.darkMetal)
    w.rotation.x = Math.PI / 2
    w.position.set(-1, 0.6, z)
    roller.add(w)
  }
  place(g, roller, 6, 0, -1.5, 0.05)
  // Balisage : cônes et barrières
  const cone = new THREE.MeshStandardMaterial({ color: '#e0622b', roughness: 0.6 })
  for (let i = 0; i < 10; i++) {
    const c = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.7, 16), cone)
    c.position.set(-18 + i * 3, 0.35, 4.3)
    c.castShadow = true
    g.add(c, box(0.5, 0.05, 0.5, m.anthracite, -18 + i * 3, 0, 4.3))
  }
  for (let i = 0; i < 3; i++) g.add(box(2, 0.9, 0.08, i % 2 ? m.slab : m.brandRed, 22 + i * 2.2, 0, -4.2))
  // Matériaux et instrument de topographie
  const pile = new THREE.Mesh(new THREE.ConeGeometry(2.4, 1.6, 24), m.concrete)
  pile.position.set(24, 0.8, 9)
  pile.castShadow = pile.receiveShadow = true
  g.add(pile)
  for (let i = 0; i < 3; i++) {
    const leg = box(0.04, 1.5, 0.04, m.darkMetal, 0, 0, 0)
    leg.position.set(-6 + Math.cos((i * Math.PI * 2) / 3) * 0.3, 0.75, -6.5 + Math.sin((i * Math.PI * 2) / 3) * 0.3)
    leg.rotation.z = 0.2 * Math.cos((i * Math.PI * 2) / 3)
    g.add(leg)
  }
  g.add(box(0.3, 0.25, 0.2, m.brandRed, -6, 1.5, -6.5))
  for (let i = 0; i < 16; i++) place(g, tree(rng, m, range(rng, 1.1, 1.6), 'savanna'), range(rng, -60, 60), 0, (rng() > 0.5 ? 1 : -1) * range(rng, 14, 40))
  return g
}
