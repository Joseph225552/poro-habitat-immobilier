import * as THREE from 'three'
import type { Materials } from '../materials'
import { createRng } from '../random'
import { box, glazing, palm, place, shrub, texturedPlane, tree } from '../primitives'

/** Petit immeuble résidentiel R+3 avec balcons filants et garde-corps vitrés. */
export function buildApartments(m: Materials, opts: { evening?: boolean } = {}) {
  const { evening = false } = opts
  const rng = createRng(401)
  const g = new THREE.Group()
  g.add(texturedPlane(40, 30, m.paving, 2.4, 0, 0.01, 2))
  g.add(texturedPlane(40, 8, m.asphalt as THREE.MeshStandardMaterial, 8, 0, 0.012, 15))
  const floors = 4
  const fh = 3.1
  // Socle (hall et parkings)
  g.add(box(22, fh, 12, m.renderSand, 0, 0, -3))
  place(g, glazing(4, 2.6, m, { mullions: 2, lit: evening }), 0, 0.1, 3.02)
  for (let f = 1; f < floors; f++) {
    const y = f * fh
    g.add(box(22.6, 0.25, 14.6, m.slab, 0, y - 0.1, -2.3))
    g.add(box(22, fh - 0.1, 12, f % 2 ? m.render : m.render, 0, y + 0.15, -3))
    for (const x of [-7.5, -2.5, 2.5, 7.5]) {
      place(g, glazing(3.2, 2.4, m, { mullions: 1, lit: evening && (f + x) % 3 !== 0 }), x, y + 0.3, 3.02)
    }
    // Garde-corps vitrés
    const rail = box(22.4, 1.05, 0.04, m.glass, 0, y + 0.15, 4.95)
    rail.castShadow = false
    g.add(rail, box(22.4, 0.05, 0.08, m.anthracite, 0, y + 1.2, 4.95))
    // Jardinières
    for (const x of [-10, 10]) g.add(box(1.2, 0.5, 0.6, m.anthracite, x, y + 0.15, 4.4))
  }
  g.add(box(22.6, 0.4, 14.6, m.slab, 0, floors * fh - 0.1, -2.3))
  // Cage d'escalier en bardage bois
  g.add(box(3.4, floors * fh + 1.2, 3.4, m.wood, -12.6, 0, -4))
  for (let f = 0; f < floors; f++) place(g, glazing(0.6, 2.2, m, { lit: evening }), -12.6, f * fh + 0.4, -2.28)
  // Côtés
  for (let f = 1; f < floors; f++) place(g, glazing(1.4, 1.4, m, { lit: evening }), 11.02, f * fh + 1, -3, Math.PI / 2)
  // Abords
  for (let i = 0; i < 5; i++) place(g, palm(rng, m, 7 + (i % 2)), -14 + i * 7, 0, 8.5)
  place(g, tree(rng, m, 1.4), 16, 0, -6)
  for (let i = 0; i < 8; i++) place(g, shrub(rng, m, 0.6, i % 3 === 0), -10 + i * 2.8, 0, 6.2)
  return g
}
