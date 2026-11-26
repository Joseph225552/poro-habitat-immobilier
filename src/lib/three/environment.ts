import * as THREE from 'three'
import { Sky } from 'three/addons/objects/Sky.js'
import { textures } from './textures'
import { createRng, range } from './random'
import { tree } from './primitives'
import type { Materials } from './materials'

export type TimeOfDay = 'morning' | 'day' | 'golden' | 'dusk'

type Preset = {
  elevation: number
  azimuth: number
  sunColor: string
  sunIntensity: number
  hemiIntensity: number
  exposure: number
  turbidity: number
  rayleigh: number
  fog: string
  envIntensity: number
}

const PRESETS: Record<TimeOfDay, Preset> = {
  morning: { elevation: 24, azimuth: 55, sunColor: '#fff1dc', sunIntensity: 3.2, hemiIntensity: 0.7, exposure: 0.62, turbidity: 4, rayleigh: 1.4, fog: '#d9dfe0', envIntensity: 0.9 },
  day: { elevation: 50, azimuth: 330, sunColor: '#fffaf0', sunIntensity: 3.4, hemiIntensity: 0.8, exposure: 0.55, turbidity: 5, rayleigh: 1.2, fog: '#dfe3e2', envIntensity: 0.9 },
  golden: { elevation: 11, azimuth: 300, sunColor: '#ffb873', sunIntensity: 3.8, hemiIntensity: 0.5, exposure: 0.55, turbidity: 6, rayleigh: 2.2, fog: '#e9d6be', envIntensity: 0.85 },
  dusk: { elevation: 1.5, azimuth: 290, sunColor: '#ff9a5c', sunIntensity: 0.9, hemiIntensity: 0.35, exposure: 0.75, turbidity: 8, rayleigh: 3, fog: '#8d7f86', envIntensity: 0.6 },
}

export type StageOptions = {
  time?: TimeOfDay
  /** Rayon (m) de la zone couverte par les ombres portées. */
  shadowRadius?: number
  shadowMapSize?: number
  /** Nombre d'arbres d'horizon (0 pour les appareils modestes). */
  horizonTrees?: number
  ground?: 'dryGrass' | 'laterite'
  sunAzimuthOffset?: number
}

export type Stage = {
  sun: THREE.DirectionalLight
  dispose: () => void
}

/** Ciel physique, soleil, lumière d'ambiance, sol de savane et horizon arboré. */
export function setupStage(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  m: Materials,
  opts: StageOptions = {},
): Stage {
  const preset = PRESETS[opts.time ?? 'golden']
  const radius = opts.shadowRadius ?? 30

  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = preset.exposure
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFShadowMap

  const sky = new Sky()
  sky.scale.setScalar(4500)
  const u = sky.material.uniforms
  u.turbidity.value = preset.turbidity
  u.rayleigh.value = preset.rayleigh
  u.mieCoefficient.value = 0.004
  u.mieDirectionalG.value = 0.82
  const phi = THREE.MathUtils.degToRad(90 - preset.elevation)
  const theta = THREE.MathUtils.degToRad(preset.azimuth + (opts.sunAzimuthOffset ?? 0))
  const sunDir = new THREE.Vector3().setFromSphericalCoords(1, phi, theta)
  u.sunPosition.value.copy(sunDir)

  // Carte d'environnement générée depuis le ciel lui-même : reflets cohérents, aucun fichier HDR.
  const pmrem = new THREE.PMREMGenerator(renderer)
  const envScene = new THREE.Scene()
  envScene.add(sky.clone())
  const groundDisc = new THREE.Mesh(
    new THREE.CircleGeometry(2000, 16),
    new THREE.MeshBasicMaterial({ color: opts.ground === 'laterite' ? '#6d4a35' : '#5f5a40' }),
  )
  groundDisc.rotation.x = -Math.PI / 2
  groundDisc.position.y = -2
  envScene.add(groundDisc)
  const envTarget = pmrem.fromScene(envScene, 0.02)
  scene.environment = envTarget.texture
  scene.environmentIntensity = preset.envIntensity
  scene.add(sky)
  scene.fog = new THREE.Fog(preset.fog, 90, 520)

  const sun = new THREE.DirectionalLight(preset.sunColor, preset.sunIntensity)
  sun.position.copy(sunDir).multiplyScalar(120)
  sun.castShadow = true
  sun.shadow.mapSize.setScalar(opts.shadowMapSize ?? 2048)
  sun.shadow.camera.left = -radius
  sun.shadow.camera.right = radius
  sun.shadow.camera.top = radius
  sun.shadow.camera.bottom = -radius
  sun.shadow.camera.near = 1
  sun.shadow.camera.far = 300
  sun.shadow.bias = -0.0004
  sun.shadow.normalBias = 0.03
  sun.shadow.radius = 4
  scene.add(sun, sun.target)

  const hemi = new THREE.HemisphereLight('#cfe0ff', '#7a5a3e', preset.hemiIntensity)
  scene.add(hemi)

  const groundMat = (opts.ground === 'laterite' ? m.laterite : m.dryGrass).clone()
  groundMat.map = (opts.ground === 'laterite' ? textures.laterite(160) : textures.dryGrass(160))
  const ground = new THREE.Mesh(new THREE.CircleGeometry(900, 48), groundMat)
  ground.rotation.x = -Math.PI / 2
  ground.position.y = -0.02
  ground.receiveShadow = true
  scene.add(ground)

  const count = opts.horizonTrees ?? 40
  const rng = createRng(7)
  for (let i = 0; i < count; i++) {
    const angle = rng() * Math.PI * 2
    const dist = range(rng, 55, 170)
    const t = tree(rng, m, range(rng, 1.1, 2), 'savanna')
    t.position.set(Math.cos(angle) * dist, 0, Math.sin(angle) * dist)
    t.traverse((o) => (o.castShadow = false))
    scene.add(t)
  }

  return {
    sun,
    dispose: () => {
      envTarget.dispose()
      pmrem.dispose()
    },
  }
}

/** Allume les vitrages « éclairés » et l'éclairage extérieur pour les vues du soir. */
export function isEvening(time: TimeOfDay | undefined) {
  return time === 'dusk'
}
