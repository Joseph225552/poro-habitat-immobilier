import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { createMaterials } from './materials'
import { setupStage } from './environment'
import { buildVilla, villaViews } from './scenes/villa'

export type ViewName = keyof typeof villaViews
export type VillaViewer = {
  setView: (view: ViewName) => void
  reset: () => void
  dispose: () => void
}

type Options = {
  lowPower: boolean
  onInteract?: () => void
}

const INITIAL: ViewName = 'garden'
const ease = (t: number) => 1 - Math.pow(1 - t, 3)

/**
 * Visualiseur interactif de la villa illustrative (Three.js).
 * Rendu à la demande : la boucle s'arrête quand la section n'est pas visible.
 */
export function createVillaViewer(container: HTMLElement, { lowPower, onInteract }: Options): VillaViewer {
  const renderer = new THREE.WebGLRenderer({ antialias: !lowPower, powerPreference: lowPower ? 'low-power' : 'high-performance' })
  let pixelRatio = Math.min(window.devicePixelRatio, lowPower ? 1 : 1.5)
  renderer.setPixelRatio(pixelRatio)
  renderer.domElement.className = 'block h-full w-full touch-none outline-none'
  renderer.domElement.setAttribute('aria-hidden', 'true')
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const m = createMaterials()
  const stage = setupStage(renderer, scene, m, {
    time: 'golden',
    shadowRadius: 32,
    shadowMapSize: lowPower ? 1024 : 2048,
    horizonTrees: lowPower ? 8 : 24,
  })
  stage.sun.target.position.set(-1, 0, 0)
  scene.add(buildVilla(m, { context: true }))

  const camera = new THREE.PerspectiveCamera(42, 1, 0.5, 5000)
  const controls = new OrbitControls(camera, renderer.domElement)
  controls.enableDamping = true
  controls.dampingFactor = 0.08
  controls.enablePan = false
  controls.minDistance = 14
  controls.maxDistance = 70
  controls.maxPolarAngle = THREE.MathUtils.degToRad(84)
  // Rotation automatique seulement sur appareil confortable (économie de batterie sinon).
  controls.autoRotate = !lowPower
  controls.autoRotateSpeed = 0.35

  // Présentation progressive : départ en vue lointaine, puis approche vers la vue initiale.
  camera.position.set(60, 40, 70)
  controls.target.set(-1, 2, 0)

  // État de la boucle de rendu (déclaré avant tout appel à wake()).
  let visible = true
  let frame = 0
  let idleFrames = 0
  let slowFrames = 0
  let last = performance.now()

  let tween: { from: THREE.Vector3; to: THREE.Vector3; tFrom: THREE.Vector3; tTo: THREE.Vector3; start: number; duration: number } | null = null
  const goTo = (view: ViewName, duration = 1400) => {
    const v = villaViews[view]
    tween = {
      from: camera.position.clone(),
      to: new THREE.Vector3(...v.position),
      tFrom: controls.target.clone(),
      tTo: new THREE.Vector3(...v.target),
      start: performance.now(),
      duration,
    }
    wake()
  }

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = container
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    wake()
  }
  const resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(container)
  resize()

  function loop(now: number) {
    frame = 0
    const dt = now - last
    last = now
    // Garde-fou : sur un appareil lent, réduire la résolution puis les ombres.
    if (dt > 45) slowFrames++
    if (slowFrames > 40) {
      slowFrames = 0
      if (pixelRatio > 1) {
        pixelRatio = 1
        renderer.setPixelRatio(1)
        resize()
      } else if (renderer.shadowMap.enabled) {
        renderer.shadowMap.enabled = false
        scene.traverse((o) => {
          if (o instanceof THREE.Mesh) (o.material as THREE.Material).needsUpdate = true
        })
      }
    }
    if (tween) {
      const t = Math.min(1, (now - tween.start) / tween.duration)
      const k = ease(t)
      camera.position.lerpVectors(tween.from, tween.to, k)
      controls.target.lerpVectors(tween.tFrom, tween.tTo, k)
      if (t >= 1) tween = null
    }
    const moved = controls.update()
    renderer.render(scene, camera)
    idleFrames = moved || tween || controls.autoRotate ? 0 : idleFrames + 1
    if (visible && idleFrames < 30) frame = requestAnimationFrame(loop)
  }
  function wake() {
    idleFrames = 0
    if (!frame && visible) {
      last = performance.now()
      frame = requestAnimationFrame(loop)
    }
  }

  const stopAuto = () => {
    if (controls.autoRotate) {
      controls.autoRotate = false
      onInteract?.()
    }
    tween = null
  }
  controls.addEventListener('start', stopAuto)
  controls.addEventListener('change', wake)

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) wake()
  })
  io.observe(container)
  const onVisibility = () => {
    visible = document.visibilityState === 'visible'
    if (visible) wake()
  }
  document.addEventListener('visibilitychange', onVisibility)

  goTo(INITIAL, 2600)

  return {
    setView: (view) => {
      controls.autoRotate = false
      goTo(view)
    },
    reset: () => {
      controls.autoRotate = !lowPower
      goTo(INITIAL)
    },
    dispose: () => {
      cancelAnimationFrame(frame)
      io.disconnect()
      resizeObserver.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      controls.dispose()
      stage.dispose()
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) o.geometry.dispose()
      })
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}
