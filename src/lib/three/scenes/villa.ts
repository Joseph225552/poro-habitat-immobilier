import * as THREE from 'three'
import type { Materials } from '../materials'
import { createRng } from '../random'
import {
  bollard,
  box,
  boundaryWall,
  glazing,
  palm,
  place,
  roundedBox,
  simpleHouse,
  shrub,
  texturedBox,
  texturedPlane,
  tree,
} from '../primitives'

export type VillaOptions = {
  evening?: boolean
  /** « pool » : villa contemporaine avec piscine ; « garden » : variante duplex avec jardin. */
  variant?: 'pool' | 'garden'
  /** Contexte (clôture, voisinage). Désactivé pour le visualiseur interactif léger. */
  context?: boolean
}

/** Villa contemporaine illustrative (aucun lien avec un bien réel). Façade principale vers +Z. */
export function buildVilla(m: Materials, opts: VillaOptions = {}) {
  const { evening = false, variant = 'pool', context = true } = opts
  const rng = createRng(variant === 'pool' ? 101 : 202)
  const g = new THREE.Group()
  const upperMat = variant === 'pool' ? m.render : m.renderSand
  const wingMat = variant === 'pool' ? m.stone : m.wood

  // Terrain de la parcelle
  g.add(texturedPlane(40, 32, m.lawn, 4, 0, 0.005, 2))

  // Rez-de-chaussée : séjour largement vitré
  g.add(box(12, 3.4, 9, m.render, 2, 0, -1.5))
  place(g, glazing(11.2, 3, m, { mullions: 4, lit: evening }), 2, 0.12, 3.02)
  // Aile en pierre (ou bardage bois) avec porte d'entrée pivotante rouge
  g.add(texturedBox(8, 3.2, 7, wingMat as THREE.MeshStandardMaterial, 2.4, -8, 0, -2.5))
  g.add(box(1.4, 2.8, 0.1, m.brandRed, -9.2, 0.1, 1.05))
  g.add(box(0.05, 0.9, 0.06, m.anthracite, -8.7, 1.1, 1.12))
  place(g, glazing(0.8, 2.6, m, { lit: evening }), -5.4, 0.3, 1.02)

  // Dalle intermédiaire et étage en porte-à-faux
  g.add(box(16.4, 0.3, 12.8, m.slab, -5, 3.3, -0.9))
  g.add(box(16, 3.1, 12.4, upperMat, -5, 3.6, -0.9))
  place(g, glazing(11.5, 1.7, m, { mullions: 5, lit: evening }), -5.5, 4.3, 5.32)
  // Brise-soleil en lames de bois verticales
  for (let i = 0; i < 26; i++) {
    g.add(box(0.07, 3.1, 0.18, m.wood, -12.6 + i * 0.22, 3.6, 5.55))
  }
  place(g, glazing(1.6, 2.6, m, { transom: true, lit: evening }), 3.02, 3.85, 1.5, Math.PI / 2)
  place(g, glazing(3.5, 1.6, m, { mullions: 1, lit: evening }), -4, 4.4, -7.12, Math.PI)
  // Toitures-terrasses à débord fin
  g.add(box(16.9, 0.35, 13.3, m.slab, -5, 6.7, -0.9))
  g.add(box(6.6, 0.3, 9.9, m.slab, 5.5, 3.4, -1.4))
  g.add(box(16.3, 0.06, 12.7, m.roofGravel, -5, 7.05, -0.9))

  // Terrasse bois, pergola et mobilier
  g.add(texturedBox(14, 0.16, 5.4, m.deck as THREE.MeshStandardMaterial, 2.5, 2.5, 0, 5.7))
  const pergola = new THREE.Group()
  for (const [x, z] of [[4.2, 3.3], [9.2, 3.3], [4.2, 8.2], [9.2, 8.2]]) pergola.add(box(0.14, 2.9, 0.14, m.darkMetal, x, 0.16, z))
  pergola.add(box(5.2, 0.16, 0.16, m.darkMetal, 6.7, 3, 3.3), box(5.2, 0.16, 0.16, m.darkMetal, 6.7, 3, 8.2))
  for (let i = 0; i < 14; i++) pergola.add(box(0.08, 0.12, 5, m.wood, 4.3 + i * 0.37, 3.12, 5.75))
  g.add(pergola)
  g.add(roundedBox(2.2, 0.06, 1, 0.02, m.wood, 6.7, 0.88, 5.8))
  for (const x of [6, 7.4]) for (const z of [5.1, 6.5]) g.add(roundedBox(0.5, 0.45, 0.5, 0.06, m.fabricDark, x, 0.16, z))
  g.add(box(0.1, 0.72, 0.1, m.darkMetal, 6.7, 0.16, 5.8))
  g.add(roundedBox(2.6, 0.7, 1, 0.12, m.fabricLight, -1, 0.16, 4.6))

  if (variant === 'pool') {
    // Piscine et plage en pierre claire
    g.add(texturedPlane(15, 7.5, m.paving, 2, 3.5, 0.03, 11.6))
    g.add(box(12.6, 0.12, 4.8, m.slab, 3.5, 0, 11.6))
    const water = box(12, 0.06, 4.2, m.water, 3.5, 0.08, 11.6)
    water.castShadow = false
    g.add(water)
    for (const x of [-0.5, 1.2]) {
      g.add(roundedBox(0.75, 0.3, 1.9, 0.08, m.slab, x, 0.03, 15.1))
      g.add(roundedBox(0.7, 0.12, 1.8, 0.05, m.fabricLight, x, 0.33, 15.1))
    }
    place(g, palm(rng, m, 6.5), 12.5, 0, 9)
    place(g, palm(rng, m, 7.5), 13.4, 0, 12.6)
    place(g, palm(rng, m, 5.5), -6.2, 0, 13.5)
  } else {
    // Jardin paysager et allée
    g.add(texturedPlane(3, 12, m.paving, 2, -2.2, 0.03, 11))
    for (let i = 0; i < 6; i++) place(g, shrub(rng, m, 0.8, i % 2 === 0), 2 + (i % 3) * 3, 0, 11 + Math.floor(i / 3) * 3.5)
    place(g, tree(rng, m, 1.2), 14, 0, 15)
  }

  // Allée d'entrée et végétation
  g.add(texturedPlane(3.2, 14, m.paving, 2, -9.5, 0.03, 9))
  for (let i = 0; i < 5; i++) {
    const b = bollard(m)
    place(g, b, -11.4, 0, 3.5 + i * 2.6)
  }
  place(g, tree(rng, m, 1.4), -16, 0, 11)
  place(g, tree(rng, m, 1.25), 15.5, 0, -6)
  place(g, tree(rng, m, 1.1), -15.5, 0, -9)
  for (let i = 0; i < 8; i++) place(g, shrub(rng, m, 0.7, i % 3 === 0), -18.6 + (i % 2) * 0.8, 0, -10 + i * 3.4)
  for (let i = 0; i < 6; i++) place(g, shrub(rng, m, 0.65), 18.6, 0, -10 + i * 4.6)
  for (const x of [-6.4, 0.2]) {
    g.add(box(1, 0.6, 1, m.anthracite, x, 0, 3.8))
    place(g, shrub(rng, m, 0.45), x, 0.55, 3.8)
  }

  if (context) {
    g.add(boundaryWall(m, [-20, -14], [20, -14]))
    g.add(boundaryWall(m, [-20, -14], [-20, 18]))
    g.add(boundaryWall(m, [20, -14], [20, 18]))
    g.add(boundaryWall(m, [-20, 18], [-11.5, 18]))
    g.add(boundaryWall(m, [-7.5, 18], [20, 18]))
    g.add(box(4, 2, 0.08, m.anthracite, -9.5, 0, 18.3))
    // Voisinage discret
    place(g, simpleHouse(m, 12, 6.4, 10, m.renderWarm, evening), -10, 0, -26)
    place(g, simpleHouse(m, 10, 3.3, 9, m.renderSand, evening), 12, 0, -25)
  }
  return g
}

export const villaViews = {
  facade: { position: [6, 1.7, 26] as const, target: [-1, 3.2, 0] as const, label: 'Façade' },
  garden: { position: [20, 2.2, 17] as const, target: [-1, 2.6, 0] as const, label: 'Jardin' },
  terrace: { position: [12.5, 1.6, 10.5] as const, target: [0, 2.6, 2] as const, label: 'Terrasse' },
  aerial: { position: [30, 26, 34] as const, target: [-1, 1, 0] as const, label: 'Vue aérienne' },
}
