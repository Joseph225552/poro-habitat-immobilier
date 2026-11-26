import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js'
import { withRepeat, type Materials } from './materials'
import { range, type Rng } from './random'

/** Pavé posé au sol : (x, z) = centre, y = base. */
export function box(
  w: number,
  h: number,
  d: number,
  material: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material)
  mesh.position.set(x, y + h / 2, z)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

/** Pavé dont la texture est répétée selon ses dimensions (1 répétition tous les `scale` mètres). */
export function texturedBox(
  w: number,
  h: number,
  d: number,
  material: THREE.MeshStandardMaterial,
  scale: number,
  x = 0,
  y = 0,
  z = 0,
) {
  return box(w, h, d, withRepeat(material, Math.max(w, d) / scale, h / scale), x, y, z)
}

export function roundedBox(
  w: number,
  h: number,
  d: number,
  radius: number,
  material: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
) {
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, radius), material)
  mesh.position.set(x, y + h / 2, z)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

export function plane(w: number, d: number, material: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material)
  mesh.rotation.x = -Math.PI / 2
  mesh.position.set(x, y, z)
  mesh.receiveShadow = true
  return mesh
}

export function texturedPlane(
  w: number,
  d: number,
  material: THREE.MeshStandardMaterial,
  scale: number,
  x = 0,
  y = 0,
  z = 0,
) {
  return plane(w, d, withRepeat(material, w / scale, d / scale), x, y, z)
}

export function cylinder(radius: number, h: number, material: THREE.Material, x = 0, y = 0, z = 0, segments = 16) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, h, segments), material)
  mesh.position.set(x, y + h / 2, z)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

type WindowOptions = {
  mullions?: number
  transom?: boolean
  lit?: boolean
  frameDepth?: number
}

/**
 * Baie vitrée dans le plan XY, tournée vers +Z, centrée en x, base à y = 0.
 * Le cadre dépasse légèrement de la façade pour lire comme une menuiserie.
 */
export function glazing(w: number, h: number, m: Materials, opts: WindowOptions = {}) {
  const { mullions = 0, transom = false, lit = false, frameDepth = 0.12 } = opts
  const g = new THREE.Group()
  const f = 0.07
  const glass = box(w - f, h - f, 0.03, lit ? m.glassLit : m.glass, 0, f / 2, 0)
  glass.castShadow = false
  g.add(glass)
  g.add(box(w, f, frameDepth, m.anthracite, 0, 0, 0))
  g.add(box(w, f, frameDepth, m.anthracite, 0, h - f, 0))
  g.add(box(f, h, frameDepth, m.anthracite, -w / 2 + f / 2, 0, 0))
  g.add(box(f, h, frameDepth, m.anthracite, w / 2 - f / 2, 0, 0))
  for (let i = 1; i <= mullions; i++) {
    const x = -w / 2 + (w * i) / (mullions + 1)
    g.add(box(0.05, h, frameDepth * 0.8, m.anthracite, x, 0, 0))
  }
  if (transom) g.add(box(w, 0.05, frameDepth * 0.8, m.anthracite, 0, h * 0.78, 0))
  return g
}

/** Masse végétale lissée et légèrement irrégulière (normales continues). */
export function organicBlob(radius: number, rng: Rng, detail = 3) {
  const base = new THREE.IcosahedronGeometry(radius, detail)
  base.deleteAttribute('normal')
  base.deleteAttribute('uv')
  const geo = mergeVertices(base)
  const pos = geo.attributes.position
  const a = range(rng, 0, 10)
  for (let v = 0; v < pos.count; v++) {
    const x = pos.getX(v)
    const y = pos.getY(v)
    const z = pos.getZ(v)
    const n = Math.sin(x * 3.1 + a) * Math.sin(y * 2.7 + a * 0.7) * Math.sin(z * 3.3 + a * 1.3)
    const k = 1 + n * 0.18
    pos.setXYZ(v, x * k, y * k, z * k)
  }
  geo.computeVertexNormals()
  return geo
}

/** Arbre de savane (type karité / manguier) : tronc et houppier en masses organiques. */
export function tree(rng: Rng, m: Materials, scale = 1, kind: 'round' | 'savanna' = 'round') {
  const g = new THREE.Group()
  const trunkH = (kind === 'savanna' ? 2.6 : 2.2) * scale
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * scale, 0.22 * scale, trunkH, 8), m.trunk)
  trunk.position.y = trunkH / 2
  trunk.castShadow = true
  g.add(trunk)
  const blobs = kind === 'savanna' ? 7 : 9
  for (let i = 0; i < blobs; i++) {
    const r = range(rng, 0.9, 1.5) * scale
    const geo = organicBlob(r, rng, 3)
    const leaf = new THREE.Mesh(geo, m.foliage[Math.floor(rng() * m.foliage.length)])
    const spread = kind === 'savanna' ? 2.2 : 1.4
    leaf.position.set(
      range(rng, -spread, spread) * scale,
      trunkH + range(rng, 0.2, kind === 'savanna' ? 0.9 : 1.8) * scale,
      range(rng, -spread, spread) * scale,
    )
    leaf.scale.y = kind === 'savanna' ? 0.55 : 0.8
    leaf.castShadow = true
    leaf.receiveShadow = true
    g.add(leaf)
  }
  g.rotation.y = rng() * Math.PI * 2
  return g
}

/** Palmier : stipe légèrement courbe et palmes inclinées. */
export function palm(rng: Rng, m: Materials, height = 6) {
  const g = new THREE.Group()
  const segments = 8
  const lean = range(rng, -0.25, 0.25)
  let top = new THREE.Vector3()
  for (let i = 0; i < segments; i++) {
    const t = i / segments
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.18, height / segments + 0.05, 8), m.trunk)
    const x = lean * t * t * height * 0.4
    seg.position.set(x, (height / segments) * (i + 0.5), 0)
    seg.castShadow = true
    g.add(seg)
    top = new THREE.Vector3(x, height, 0)
  }
  const frondGeo = new THREE.PlaneGeometry(0.7, 3.2, 1, 6)
  const p = frondGeo.attributes.position
  for (let v = 0; v < p.count; v++) {
    const y = p.getY(v) + 1.6
    p.setZ(v, 0.13 * y * y)
    p.setX(v, p.getX(v) * (1 - y / 3.6))
  }
  frondGeo.translate(0, 1.6, 0)
  frondGeo.computeVertexNormals()
  const fronds = 11
  for (let i = 0; i < fronds; i++) {
    const frond = new THREE.Mesh(frondGeo, m.palm)
    frond.position.copy(top)
    frond.rotation.order = 'YXZ'
    frond.rotation.y = (i / fronds) * Math.PI * 2 + rng() * 0.3
    frond.rotation.x = range(rng, 0.9, 1.5)
    frond.castShadow = true
    g.add(frond)
  }
  return g
}

export function shrub(rng: Rng, m: Materials, size = 0.7, flowering = false) {
  const g = new THREE.Group()
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Mesh(
      organicBlob(size * range(rng, 0.6, 1), rng, 2),
      flowering && i === 0 ? m.shrubFlower : m.foliage[Math.floor(rng() * m.foliage.length)],
    )
    s.position.set(range(rng, -size, size) * 0.6, size * 0.6, range(rng, -size, size) * 0.6)
    s.scale.y = 0.8
    s.castShadow = true
    s.receiveShadow = true
    g.add(s)
  }
  return g
}

/** Mur de clôture enduit avec chaperon sombre, entre deux points du sol. */
export function boundaryWall(
  m: Materials,
  from: [number, number],
  to: [number, number],
  height = 2.2,
  material: THREE.Material = m.render,
) {
  const g = new THREE.Group()
  const dx = to[0] - from[0]
  const dz = to[1] - from[1]
  const len = Math.hypot(dx, dz)
  const wall = box(len, height, 0.2, material)
  const coping = box(len + 0.1, 0.08, 0.3, m.anthracite, 0, height, 0)
  g.add(wall, coping)
  g.position.set((from[0] + to[0]) / 2, 0, (from[1] + to[1]) / 2)
  g.rotation.y = -Math.atan2(dz, dx)
  return g
}

/** Ajoute un élément à un groupe à une position donnée (raccourci de composition). */
export function place<T extends THREE.Object3D>(parent: THREE.Object3D, child: T, x = 0, y = 0, z = 0, ry = 0): T {
  child.position.x += x
  child.position.y += y
  child.position.z += z
  if (ry) child.rotation.y += ry
  parent.add(child)
  return child
}

/** Maison voisine simplifiée (contexte urbain) avec fenêtres sur les quatre faces. */
export function simpleHouse(
  m: Materials,
  w: number,
  h: number,
  d: number,
  wall: THREE.Material,
  lit = false,
) {
  const g = new THREE.Group()
  g.add(box(w, h, d, wall))
  g.add(box(w + 0.6, 0.28, d + 0.6, m.slab, 0, h, 0))
  // Toiture-terrasse lisible : gravillons et acrotère
  g.add(box(w - 0.2, 0.06, d - 0.2, m.roofGravel, 0, h + 0.28, 0))
  g.add(box(w + 0.6, 0.45, 0.15, m.slab, 0, h + 0.28, d / 2 + 0.22), box(w + 0.6, 0.45, 0.15, m.slab, 0, h + 0.28, -d / 2 - 0.22))
  g.add(box(0.15, 0.45, d + 0.6, m.slab, w / 2 + 0.22, h + 0.28, 0), box(0.15, 0.45, d + 0.6, m.slab, -w / 2 - 0.22, h + 0.28, 0))
  place(g, glazing(1, 2.2, m, { lit }), w / 4, 0.05, d / 2 + 0.02)
  const levels = Math.max(1, Math.round(h / 3.2))
  for (let l = 0; l < levels; l++) {
    const y = l * 3.2 + 1
    const nx = Math.max(1, Math.floor(w / 3.2))
    for (let i = 0; i < nx; i++) {
      const x = -w / 2 + (w / nx) * (i + 0.5)
      if (!(l === 0 && Math.abs(x - w / 4) < 1.4)) place(g, glazing(1.8, 1.4, m, { mullions: 1, lit }), x, y, d / 2 + 0.02)
      place(g, glazing(1.8, 1.4, m, { mullions: 1, lit }), x, y, -d / 2 - 0.02, Math.PI)
    }
    const nz = Math.max(1, Math.floor(d / 3.6))
    for (let i = 0; i < nz; i++) {
      const z = -d / 2 + (d / nz) * (i + 0.5)
      place(g, glazing(1.2, 1.3, m, { lit }), w / 2 + 0.02, y, z, Math.PI / 2)
      place(g, glazing(1.2, 1.3, m, { lit }), -w / 2 - 0.02, y, z, -Math.PI / 2)
    }
  }
  return g
}

/** Lampadaire / borne lumineuse de jardin. */
export function bollard(m: Materials) {
  const g = new THREE.Group()
  g.add(box(0.12, 0.6, 0.12, m.darkMetal))
  g.add(box(0.1, 0.08, 0.1, m.lampWarm, 0, 0.5, 0))
  return g
}
