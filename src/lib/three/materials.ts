import * as THREE from 'three'
import { textures } from './textures'

/** Palette de matériaux partagée par toutes les scènes (style « rendu architectural »). */
export function createMaterials() {
  const std = (params: THREE.MeshStandardMaterialParameters) => new THREE.MeshStandardMaterial(params)
  return {
    render: std({ color: '#f3efe8', roughness: 0.92, map: textures.plaster(2) }),
    renderWarm: std({ color: '#e9dcc8', roughness: 0.9, map: textures.plaster(2) }),
    renderSand: std({ color: '#d9c3a2', roughness: 0.9, map: textures.plaster(2) }),
    renderTerracotta: std({ color: '#c98b6a', roughness: 0.9, map: textures.plaster(2) }),
    renderOld: std({ color: '#c9b79c', roughness: 0.95, map: textures.plaster(2) }),
    concrete: std({ color: '#b9b4ab', roughness: 0.85 }),
    slab: std({ color: '#f7f5f1', roughness: 0.8 }),
    anthracite: std({ color: '#2b2b2b', roughness: 0.45, metalness: 0.6 }),
    darkMetal: std({ color: '#1d1d1d', roughness: 0.4, metalness: 0.7 }),
    brandRed: std({ color: '#6e0f14', roughness: 0.6, metalness: 0.05 }),
    wood: std({ color: '#ffffff', roughness: 0.7, map: textures.wood(1) }),
    woodDark: std({ color: '#8a6a52', roughness: 0.7, map: textures.wood(1) }),
    deck: std({ color: '#ffffff', roughness: 0.78, map: textures.deck(1) }),
    stone: std({ color: '#ffffff', roughness: 0.95, map: textures.stone(1) }),
    paving: std({ color: '#ffffff', roughness: 0.85, map: textures.paving(1) }),
    porcelain: std({ color: '#ffffff', roughness: 0.35, map: textures.porcelain(1) }),
    blocks: std({ color: '#ffffff', roughness: 0.95, map: textures.blocks(1) }),
    shutter: std({ color: '#ffffff', roughness: 0.5, metalness: 0.5, map: textures.shutter(1) }),
    roofSheet: std({ color: '#3a3532', roughness: 0.55, metalness: 0.4 }),
    roofTile: std({ color: '#8c4a35', roughness: 0.8 }),
    glass: new THREE.MeshPhysicalMaterial({
      color: '#1c2429',
      roughness: 0.03,
      metalness: 0.2,
      reflectivity: 0.6,
      envMapIntensity: 0.9,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
    }),
    glassLit: std({ color: '#2a241e', emissive: '#ffc77d', emissiveIntensity: 0.55, roughness: 0.2 }),
    interiorDark: std({ color: '#2a2622', roughness: 1 }),
    water: new THREE.MeshPhysicalMaterial({
      color: '#2f9fb3',
      roughness: 0.03,
      metalness: 0.05,
      transmission: 0,
      clearcoat: 1,
      envMapIntensity: 1.4,
    }),
    poolTile: std({ color: '#7cc7d1', roughness: 0.4 }),
    lawn: std({ color: '#d4d8bf', roughness: 1, map: textures.lawn(1) }),
    dryGrass: std({ color: '#ffffff', roughness: 1, map: textures.dryGrass(1) }),
    laterite: std({ color: '#ffffff', roughness: 1, map: textures.laterite(1) }),
    asphalt: std({ color: '#4a4744', roughness: 0.95 }),
    trunk: std({ color: '#5b4636', roughness: 1 }),
    foliage: [
      std({ color: '#3f5f2a', roughness: 0.95 }),
      std({ color: '#4c6e30', roughness: 0.95 }),
      std({ color: '#35522a', roughness: 0.95 }),
      std({ color: '#5a7a34', roughness: 0.95 }),
    ],
    palm: std({ color: '#4d7a2c', roughness: 0.9, side: THREE.DoubleSide }),
    shrubFlower: std({ color: '#b4325a', roughness: 0.9 }),
    lampWarm: std({ color: '#fff3d6', emissive: '#ffd59a', emissiveIntensity: 1.2 }),
    fabricLight: std({ color: '#d9d2c5', roughness: 1 }),
    fabricDark: std({ color: '#4b4744', roughness: 1 }),
    fabricAccent: std({ color: '#8e2a2c', roughness: 1 }),
    rug: std({ color: '#ffffff', roughness: 1, map: textures.rug(1) }),
    sign: std({ color: '#f8f7f4', roughness: 0.6 }),
    ceiling: std({ color: '#f4f1ec', emissive: '#4a453e', emissiveIntensity: 0.35, roughness: 1 }),
    roofGravel: std({ color: '#9a958d', roughness: 1 }),
    rebar: std({ color: '#6b4a3a', roughness: 0.6, metalness: 0.6 }),
    scaffold: std({ color: '#b8bcc0', roughness: 0.4, metalness: 0.8 }),
    sand: std({ color: '#d7b98a', roughness: 1 }),
    bornes: std({ color: '#e8e4dc', roughness: 0.8 }),
    artwork: [
      std({ color: '#a81720', roughness: 0.8 }),
      std({ color: '#d8c4a4', roughness: 0.8 }),
      std({ color: '#292929', roughness: 0.8 }),
    ],
  }
}

export type Materials = ReturnType<typeof createMaterials>

/** Ajuste la répétition des textures en fonction de la taille réelle de la surface. */
export function withRepeat(material: THREE.MeshStandardMaterial, u: number, v: number) {
  const clone = material.clone()
  if (material.map) {
    clone.map = material.map.clone()
    clone.map.repeat.set(u, v)
    clone.map.needsUpdate = true
  }
  return clone
}
