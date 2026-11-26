import * as THREE from 'three'
import type { Materials } from '../materials'
import { createRng } from '../random'
import { box, glazing, place, texturedBox, texturedPlane, tree } from '../primitives'

/** Rangée de magasins R+1 avec auvent, rideaux métalliques et une boutique vitrée. */
export function buildShops(m: Materials, opts: { evening?: boolean } = {}) {
  const { evening = false } = opts
  const rng = createRng(501)
  const g = new THREE.Group()
  g.add(texturedPlane(50, 14, m.asphalt as THREE.MeshStandardMaterial, 8, 0, 0.01, 12))
  g.add(texturedPlane(50, 6, m.paving, 2, 0, 0.03, 3))
  g.add(box(50, 0.18, 6, m.concrete, 0, 0, 3))
  const units = 5
  const uw = 6
  g.add(box(units * uw + 1, 7, 9, m.renderSand, 0, 0, -4.5))
  g.add(box(units * uw + 2, 0.4, 10, m.slab, 0, 7, -4.5))
  // Auvent continu
  g.add(box(units * uw + 1, 0.25, 2.4, m.anthracite, 0, 3.6, 1.2))
  for (let i = 0; i < units; i++) {
    const x = -((units - 1) * uw) / 2 + i * uw
    g.add(box(uw - 0.3, 0.9, 0.1, m.sign, x, 4.1, 0.05))
    if (i === 1) {
      place(g, glazing(uw - 0.8, 3.3, m, { mullions: 2, lit: true }), x, 0.18, 0.02)
    } else {
      const shutter = texturedBox(uw - 0.8, 3.3, 0.08, m.shutter as THREE.MeshStandardMaterial, 1.2, x, 0.18, 0.03)
      g.add(shutter)
    }
    g.add(box(0.4, 3.5, 0.3, m.renderSand, x + uw / 2, 0.18, 0.1))
    // Étage
    for (const dx of [-1.4, 1.4]) place(g, glazing(1.6, 1.6, m, { mullions: 1, lit: evening && i % 2 === 0 }), x + dx, 4.8, 0.02)
  }
  place(g, tree(rng, m, 1.3), -19, 0, 7)
  place(g, tree(rng, m, 1.2), 19, 0, 7)
  return g
}

/** Local commercial d'angle avec rez-de-chaussée vitré et étage de bureaux. */
export function buildCornerOffice(m: Materials, opts: { evening?: boolean } = {}) {
  const { evening = false } = opts
  const rng = createRng(502)
  const g = new THREE.Group()
  g.add(texturedPlane(60, 60, m.asphalt as THREE.MeshStandardMaterial, 8, 0, 0.01, 0))
  g.add(texturedPlane(20, 20, m.paving, 2, -2, 0.03, -2))
  g.add(box(20, 0.18, 20, m.concrete, -2, 0, -2))
  // Rez-de-chaussée vitré sur deux façades
  g.add(box(14, 3.6, 14, m.interiorDark, -3, 0.18, -3))
  place(g, glazing(13.6, 3.4, m, { mullions: 5, lit: true }), -3, 0.2, 4.02)
  place(g, glazing(13.6, 3.4, m, { mullions: 5, lit: true }), 4.02, 0.2, -3, Math.PI / 2)
  // Étages de bureaux
  g.add(box(15, 0.35, 15, m.slab, -3, 3.8, -3))
  g.add(box(14.6, 6, 14.6, m.render, -3, 4.15, -3))
  for (let f = 0; f < 2; f++) {
    place(g, glazing(12, 1.8, m, { mullions: 5, lit: evening }), -3, 4.9 + f * 3, 4.32)
    place(g, glazing(12, 1.8, m, { mullions: 5, lit: evening }), 4.32, 4.9 + f * 3, -3, Math.PI / 2)
    g.add(box(15.2, 0.12, 0.6, m.anthracite, -3, 4.6 + f * 3, 4.6))
  }
  g.add(box(15.2, 0.4, 15.2, m.slab, -3, 10.15, -3))
  g.add(box(0.5, 6.5, 0.5, m.brandRed, 4.3, 3.8, 4.3))
  for (const [x, z] of [[-14, 9], [-12, -14], [9, -14]]) place(g, tree(rng, m, 1.2), x, 0, z)
  return g
}
