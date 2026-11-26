import * as THREE from 'three'
import type { Materials } from '../materials'
import { createRng, range } from '../random'
import { box, cylinder, place, simpleHouse, texturedPlane, tree } from '../primitives'

/** Parcelle de terrain en latérite, bornée aux quatre angles, avec voie d'accès. */
export function buildLand(m: Materials, opts: { variant?: 'residential' | 'serviced' } = {}) {
  const { variant = 'residential' } = opts
  const rng = createRng(variant === 'residential' ? 601 : 602)
  const g = new THREE.Group()
  const w = variant === 'residential' ? 24 : 32
  const d = variant === 'residential' ? 25 : 31
  g.add(texturedPlane(w, d, m.laterite, 5, 0, 0.01, 0))
  // Voie en latérite compactée
  g.add(texturedPlane(140, 9, m.laterite, 7, 0, 0.012, d / 2 + 6))
  // Bornes de délimitation (tête rouge) et cordeau
  const corners: [number, number][] = [[-w / 2, -d / 2], [w / 2, -d / 2], [w / 2, d / 2], [-w / 2, d / 2]]
  for (const [x, z] of corners) {
    g.add(box(0.25, 0.6, 0.25, m.bornes, x, 0, z))
    g.add(box(0.27, 0.12, 0.27, m.brandRed, x, 0.6, z))
  }
  for (let i = 0; i < 4; i++) {
    const [x1, z1] = corners[i]
    const [x2, z2] = corners[(i + 1) % 4]
    const len = Math.hypot(x2 - x1, z2 - z1)
    const line = box(len, 0.02, 0.02, m.slab, (x1 + x2) / 2, 0.5, (z1 + z2) / 2)
    line.rotation.y = -Math.atan2(z2 - z1, x2 - x1)
    line.castShadow = false
    g.add(line)
  }
  // Végétation de savane (karités, néré)
  for (let i = 0; i < (variant === 'residential' ? 3 : 2); i++) {
    place(g, tree(rng, m, range(rng, 1.2, 1.7), 'savanna'), range(rng, -w / 3, w / 3), 0, range(rng, -d / 3, d / 4))
  }
  for (let i = 0; i < 14; i++) {
    place(g, tree(rng, m, range(rng, 1.1, 1.6), 'savanna'), range(rng, -60, 60), 0, range(rng, -50, -d / 2 - 6))
  }
  if (variant === 'serviced') {
    // Terrain viabilisé : poteaux électriques le long de la voie
    for (let i = -3; i <= 3; i++) {
      const pole = cylinder(0.12, 8, m.concrete, i * 18, 0, d / 2 + 1.6, 8)
      g.add(pole, box(1.6, 0.1, 0.1, m.darkMetal, i * 18, 7.4, d / 2 + 1.6))
    }
    // Lots voisins bâtis
    place(g, simpleHouse(m, 10, 3.3, 9, m.renderWarm), -w / 2 - 12, 0, -2)
    place(g, simpleHouse(m, 11, 6.4, 9, m.render), w / 2 + 12, 0, -4)
  } else {
    place(g, simpleHouse(m, 9, 3.3, 8, m.renderSand), -w / 2 - 11, 0, 0)
  }
  return g
}
