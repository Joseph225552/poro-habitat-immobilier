import * as THREE from 'three'
import type { Materials } from '../materials'
import { createRng } from '../random'
import { box, boundaryWall, glazing, place, shrub, texturedPlane, tree } from '../primitives'

export type HouseOptions = {
  evening?: boolean
  /** « family » : maison familiale ; « renovated » : maison de plain-pied rénovée ; « works » : en réhabilitation. */
  variant?: 'family' | 'renovated' | 'works'
}

/** Toiture à quatre pans (pyramide tronquée) posée sur un rectangle w × d. */
function hipRoof(w: number, d: number, h: number, material: THREE.Material) {
  const geo = new THREE.CylinderGeometry(Math.SQRT1_2 * 0.35, Math.SQRT1_2, h, 4, 1)
  geo.rotateY(Math.PI / 4)
  geo.computeVertexNormals()
  const mesh = new THREE.Mesh(geo, material)
  mesh.scale.set(w, 1, d)
  mesh.position.y = h / 2
  mesh.castShadow = true
  mesh.receiveShadow = true
  const g = new THREE.Group()
  g.add(mesh)
  return g
}

/** Maison familiale de plain-pied avec véranda, cour pavée et mur de clôture. */
export function buildHouse(m: Materials, opts: HouseOptions = {}) {
  const { evening = false, variant = 'family' } = opts
  const rng = createRng(variant === 'family' ? 301 : variant === 'renovated' ? 302 : 303)
  const g = new THREE.Group()
  const wall = variant === 'family' ? m.renderWarm : variant === 'renovated' ? m.render : m.renderOld
  const roof = variant === 'renovated' ? m.roofSheet : m.roofTile

  g.add(texturedPlane(30, 26, variant === 'works' ? m.laterite : m.paving, variant === 'works' ? 6 : 2.4, 0, 0.01, 1))
  g.add(texturedPlane(30, 6, m.lawn, 4, 0, 0.02, 11))

  // Corps principal
  g.add(box(14, 0.4, 10, m.concrete, 0, 0, -2))
  g.add(box(13.6, 3.1, 9.6, wall, 0, 0.4, -2))
  if (variant === 'works') {
    // Moitié de façade repeinte : la réhabilitation est en cours
    g.add(box(6.8, 3.1, 0.05, m.render, 3.4, 0.4, 2.82))
  }
  // Véranda à colonnes
  g.add(box(9, 0.3, 3.2, m.concrete, 0.5, 0, 4.4))
  for (const x of [-3.6, -0.6, 2.4, 5]) g.add(box(0.3, 3, 0.3, m.slab, x, 0.3, 5.7))
  g.add(box(9.6, 0.3, 3.6, m.slab, 0.5, 3.3, 4.2))
  // Menuiseries
  for (const x of [-4.8, 4.8]) place(g, glazing(1.6, 1.5, m, { mullions: 1, lit: evening }), x, 1.4, 2.82)
  place(g, glazing(2.2, 2.4, m, { mullions: 1, lit: evening }), -1.8, 0.4, 2.82)
  g.add(box(1.1, 2.3, 0.1, variant === 'renovated' ? m.brandRed : m.woodDark, 1.4, 0.45, 2.85))
  for (const z of [-5, -1]) place(g, glazing(1.5, 1.4, m, { mullions: 1, lit: evening }), 6.82, 1.4, z, Math.PI / 2)
  // Toiture
  place(g, hipRoof(15.2, 11.2, 2.4, roof), 0, 3.5, -2)
  g.add(box(15, 0.25, 11, m.slab, 0, 3.4, -2))

  // Clôture, portail, végétation
  g.add(boundaryWall(m, [-15, -12], [15, -12], 2.2, m.renderWarm))
  g.add(boundaryWall(m, [-15, -12], [-15, 14], 2.2, m.renderWarm))
  g.add(boundaryWall(m, [15, -12], [15, 14], 2.2, m.renderWarm))
  g.add(boundaryWall(m, [-15, 14], [-3, 14], 2.2, m.renderWarm))
  g.add(boundaryWall(m, [3, 14], [15, 14], 2.2, m.renderWarm))
  g.add(box(6, 2, 0.08, m.anthracite, 0, 0, 14.2))
  place(g, tree(rng, m, 1.5), -10, 0, 8)
  place(g, tree(rng, m, 1.1), 11, 0, -8)
  for (let i = 0; i < 6; i++) place(g, shrub(rng, m, 0.6, i % 2 === 0), -12 + i * 1.6, 0, 12.8)
  for (let i = 0; i < 5; i++) place(g, shrub(rng, m, 0.6, i === 2), 5 + i * 1.8, 0, 12.8)

  if (variant === 'works') {
    // Échafaudage sur la moitié gauche de la façade
    const s = new THREE.Group()
    for (let i = 0; i < 5; i++) {
      s.add(box(0.06, 4.2, 0.06, m.scaffold, -6.6 + i * 1.6, 0, 3.4))
      s.add(box(0.06, 4.2, 0.06, m.scaffold, -6.6 + i * 1.6, 0, 4.2))
    }
    for (const y of [1.4, 2.8, 4]) {
      s.add(box(6.5, 0.05, 0.05, m.scaffold, -3.4, y, 3.4), box(6.5, 0.05, 0.05, m.scaffold, -3.4, y, 4.2))
      s.add(box(6.5, 0.05, 0.8, m.woodDark, -3.4, y - 0.06, 3.8))
    }
    g.add(s)
    for (let i = 0; i < 4; i++) g.add(box(0.4, 0.5, 0.4, i % 2 ? m.slab : m.concrete, -9 + i * 0.6, 0, 7))
    g.add(box(1.6, 0.6, 1.2, m.sand, 8.5, 0, 7.5))
  }
  return g
}
