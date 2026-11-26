import * as THREE from 'three'
import type { Materials } from '../materials'
import { createRng } from '../random'
import { box, cylinder, place, texturedBox, texturedPlane, tree } from '../primitives'

/** Chantier de construction R+1 : ossature béton, maçonnerie en cours, échafaudages. */
export function buildConstruction(m: Materials) {
  const rng = createRng(701)
  const g = new THREE.Group()
  g.add(texturedPlane(40, 34, m.laterite, 5, 0, 0.01, 0))
  const cols: [number, number][] = []
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) cols.push([-7.5 + i * 5, -5 + j * 5])
  g.add(box(16.5, 0.4, 11.5, m.concrete, 0, 0, 0))
  for (const [x, z] of cols) {
    g.add(box(0.3, 3.2, 0.3, m.concrete, x, 0.4, z))
    g.add(box(0.3, 3, 0.3, m.concrete, x, 3.85, z))
    // Attentes d'armatures
    for (const dx of [-0.08, 0.08]) g.add(cylinder(0.012, 0.9, m.rebar, x + dx, 6.85, z, 4))
  }
  g.add(box(16.2, 0.25, 11.2, m.concrete, 0, 3.6, 0))
  // Maçonnerie de parpaings partiellement montée
  g.add(texturedBox(15, 2.2, 0.2, m.blocks as THREE.MeshStandardMaterial, 1.6, 0, 0.4, -5))
  g.add(texturedBox(0.2, 3.2, 10, m.blocks as THREE.MeshStandardMaterial, 1.6, -7.5, 0.4, 0))
  g.add(texturedBox(9, 1.4, 0.2, m.blocks as THREE.MeshStandardMaterial, 1.6, -3, 3.85, -5))
  // Échafaudage côté droit
  for (let i = 0; i < 4; i++)
    for (const z of [-5.5, 5.5]) g.add(box(0.06, 7, 0.06, m.scaffold, 8.4 + (i % 2) * 0.9, 0, z - 0.2 + Math.floor(i / 2) * 0.4))
  for (const y of [1.8, 3.6, 5.4]) g.add(box(0.9, 0.06, 11.4, m.woodDark, 8.85, y, 0))
  // Matériaux de chantier
  for (let i = 0; i < 3; i++) g.add(texturedBox(1.2, 0.8, 1, m.blocks as THREE.MeshStandardMaterial, 1.2, -12 + i * 1.5, 0, 9))
  const sand = new THREE.Mesh(new THREE.ConeGeometry(2.2, 1.6, 24), m.sand)
  sand.position.set(10, 0.8, 10)
  sand.castShadow = sand.receiveShadow = true
  g.add(sand)
  const gravel = sand.clone()
  gravel.material = m.concrete
  gravel.position.set(14, 0.7, 7)
  gravel.scale.setScalar(0.8)
  g.add(gravel)
  // Bétonnière stylisée
  const mixer = new THREE.Group()
  mixer.add(box(1.4, 0.6, 0.8, m.brandRed, 0, 0.3, 0))
  const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.6, 1.2, 16), m.brandRed)
  drum.rotation.z = 0.9
  drum.position.set(0.1, 1.4, 0)
  drum.castShadow = true
  mixer.add(drum)
  place(g, mixer, 5, 0, 10)
  // Palissade de chantier
  for (let i = 0; i < 12; i++) g.add(box(3, 2, 0.05, i % 2 ? m.slab : m.anthracite, -18 + i * 3, 0, -16))
  place(g, tree(rng, m, 1.5, 'savanna'), -15, 0, -10)
  place(g, tree(rng, m, 1.3, 'savanna'), 16, 0, -12)
  return g
}
