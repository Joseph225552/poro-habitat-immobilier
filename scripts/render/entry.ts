/**
 * Point d'entrée du rendu hors ligne des visuels (exécuté dans Chromium headless).
 * Le script Node `render.mjs` appelle `window.renderShot(shot)` pour chaque image.
 */
import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'
import { createGradePass } from '../../src/lib/three/post/grade'
import { createMaterials } from '../../src/lib/three/materials'
import { setupStage, type TimeOfDay } from '../../src/lib/three/environment'
import { buildSceneById, type SceneId } from '../../src/lib/three/scenes'

export type Shot = {
  name: string
  scene: SceneId
  options?: Record<string, unknown>
  time?: TimeOfDay
  ground?: 'dryGrass' | 'laterite'
  position: [number, number, number]
  target: [number, number, number]
  fov?: number
  width: number
  height: number
  shadowRadius?: number
  sunAzimuthOffset?: number
  interior?: boolean
}

const canvas = document.createElement('canvas')
document.body.appendChild(canvas)
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true })
renderer.setPixelRatio(1)

type Prepared = {
  scene: THREE.Scene
  camera: THREE.PerspectiveCamera
  composer: EffectComposer
  dispose: () => void
}

let current: Prepared | null = null

function prepare(shot: Shot): Prepared {
  const scene = new THREE.Scene()
  const m = createMaterials()
  const time = shot.time ?? 'golden'
  const evening = time === 'dusk'
  renderer.setSize(shot.width, shot.height, false)
  const stage = setupStage(renderer, scene, m, {
    time,
    shadowRadius: shot.shadowRadius ?? 34,
    shadowMapSize: 4096,
    horizonTrees: shot.interior ? 25 : 60,
    ground: shot.ground,
    sunAzimuthOffset: shot.sunAzimuthOffset,
  })
  scene.add(buildSceneById(shot.scene, m, { evening, ...(shot.options ?? {}) }))

  const camera = new THREE.PerspectiveCamera(shot.fov ?? 38, shot.width / shot.height, 0.1, 6000)
  stage.sun.target.position.set(shot.target[0], 0, shot.target[2])

  const composer = new EffectComposer(renderer)
  composer.setSize(shot.width, shot.height)
  composer.addPass(new RenderPass(scene, camera))
  const ao = new GTAOPass(scene, camera, shot.width, shot.height)
  ao.updateGtaoMaterial({ radius: 0.6, distanceExponent: 1.2, thickness: 1, scale: 1, samples: 16 })
  ao.blendIntensity = 0.85
  composer.addPass(ao)
  if (evening) composer.addPass(new UnrealBloomPass(new THREE.Vector2(shot.width, shot.height), 0.22, 0.5, 0.9))
  composer.addPass(new OutputPass())
  composer.addPass(createGradePass(time === 'golden' || time === 'dusk' ? 0.035 : 0.015, 0.3))
  return {
    scene,
    camera,
    composer,
    dispose: () => {
      composer.dispose()
      stage.dispose()
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose()
      })
    },
  }
}

function frame(position: [number, number, number], target: [number, number, number]): string {
  if (!current) throw new Error('Aucun plan préparé')
  current.camera.position.set(...position)
  current.camera.lookAt(new THREE.Vector3(...target))
  current.composer.render()
  return canvas.toDataURL('image/png')
}

function renderShot(shot: Shot): string {
  current = prepare(shot)
  const url = frame(shot.position, shot.target)
  current.dispose()
  current = null
  return url
}

declare global {
  interface Window {
    renderShot: (shot: Shot) => string
    prepareShot: (shot: Shot) => void
    renderFrame: (position: [number, number, number], target: [number, number, number]) => string
    disposeShot: () => void
    renderReady: boolean
  }
}
window.renderShot = renderShot
window.prepareShot = (shot) => {
  current = prepare(shot)
}
window.renderFrame = frame
window.disposeShot = () => {
  current?.dispose()
  current = null
}
window.renderReady = true
