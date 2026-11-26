'use client'

/* eslint-disable @next/next/no-img-element -- export statique, variantes WebP pré-générées. */
import { useCallback, useEffect, useRef, useState } from 'react'
import { Box, Hand, LoaderCircle, RotateCcw } from 'lucide-react'
import type { VillaViewer, ViewName } from '@/lib/three/viewer'

type Status = 'idle' | 'loading' | 'ready' | 'unsupported' | 'error'

const views: { id: ViewName; label: string }[] = [
  { id: 'facade', label: 'Façade' },
  { id: 'garden', label: 'Jardin' },
  { id: 'terrace', label: 'Terrasse' },
  { id: 'aerial', label: 'Vue aérienne' },
]

function supportsWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return !!canvas.getContext('webgl2')
  } catch {
    return false
  }
}

type DeviceHints = Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } }

/** Appareil modeste : résolution et ombres réduites. */
function isLowPower() {
  const nav = navigator as DeviceHints
  return (nav.hardwareConcurrency ?? 4) <= 4 || (nav.deviceMemory ?? 4) <= 4 || window.matchMedia('(pointer: coarse)').matches
}

/** Démarrage automatique seulement sur un appareil confortable, sans économie de données. */
function canAutoStart() {
  const nav = navigator as DeviceHints
  if (nav.connection?.saveData) return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  return !isLowPower()
}

/**
 * Expérience 3D : le moteur (Three.js) n'est téléchargé que lorsque la section devient utile.
 * Une image reste toujours affichée en dessous : jamais d'écran vide.
 */
export function VillaExperience() {
  const host = useRef<HTMLDivElement>(null)
  const section = useRef<HTMLDivElement>(null)
  const viewer = useRef<VillaViewer | null>(null)
  const [status, setStatus] = useState<Status>('idle')
  const [active, setActive] = useState<ViewName | null>(null)

  const start = useCallback(async () => {
    if (viewer.current || !host.current) return
    if (!supportsWebGL()) {
      setStatus('unsupported')
      return
    }
    setStatus('loading')
    try {
      const { createVillaViewer } = await import('@/lib/three/viewer')
      if (!host.current) return
      viewer.current = createVillaViewer(host.current, { lowPower: isLowPower(), onInteract: () => setActive(null) })
      setActive('garden')
      setStatus('ready')
    } catch (error) {
      console.error('Expérience 3D indisponible', error)
      setStatus('error')
    }
  }, [])

  useEffect(() => {
    const el = section.current
    if (!el || !canAutoStart()) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          io.disconnect()
          void start()
        }
      },
      { rootMargin: '200px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [start])

  useEffect(() => () => viewer.current?.dispose(), [])

  return (
    <div ref={section} className="flex flex-col gap-4">
      <div className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-anthracite sm:aspect-[16/10]">
        <img
          src="/images/architecture/villa-aerial-1280.webp"
          srcSet="/images/architecture/villa-aerial-828.webp 828w, /images/architecture/villa-aerial-1280.webp 1280w, /images/architecture/villa-aerial-1920.webp 1920w"
          sizes="(min-width: 1024px) 60vw, 100vw"
          alt="Vue aérienne de la villa illustrative utilisée pour l’expérience 3D"
          width={1920}
          height={1080}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${status === 'ready' ? 'opacity-0' : 'opacity-100'}`}
        />
        <div ref={host} className="absolute inset-0" />

        {status !== 'ready' ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-ink/45 p-6 text-center backdrop-blur-[2px]">
            {status === 'loading' ? (
              <>
                <LoaderCircle className="size-8 animate-spin text-white" aria-hidden="true" />
                <p className="text-sm font-medium text-white" role="status">Chargement du modèle 3D…</p>
              </>
            ) : status === 'unsupported' || status === 'error' ? (
              <p className="max-w-sm text-sm leading-relaxed text-white" role="status">
                {status === 'unsupported'
                  ? 'Votre appareil ne prend pas en charge l’affichage 3D. Voici une vue aérienne de la villa illustrative.'
                  : 'Le modèle 3D n’a pas pu être chargé. La vue aérienne reste disponible ci-dessus.'}
              </p>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => void start()}
                  className="inline-flex min-h-12 items-center gap-2.5 rounded-full bg-white px-6 text-sm font-semibold text-ink shadow-[var(--shadow-lift)] transition-transform hover:-translate-y-0.5"
                >
                  <Box className="size-4 text-brand" aria-hidden="true" />
                  Lancer l’expérience 3D
                </button>
                <p className="text-xs text-white/80">Modèle léger, chargé à la demande</p>
              </>
            )}
          </div>
        ) : (
          <p className="pointer-events-none absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-ink/55 px-3 py-1.5 text-[0.7rem] text-white backdrop-blur-md">
            <Hand className="size-3.5" aria-hidden="true" />
            Glissez pour tourner · pincez ou molette pour zoomer
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2" aria-label="Points de vue de la villa" role="group">
        {views.map((v) => (
          <button
            key={v.id}
            type="button"
            disabled={status !== 'ready'}
            aria-pressed={active === v.id}
            onClick={() => {
              viewer.current?.setView(v.id)
              setActive(v.id)
            }}
            className="min-h-11 rounded-full border border-white/20 px-4 text-sm font-medium text-white/85 transition-colors hover:border-white/50 disabled:cursor-not-allowed disabled:opacity-40 aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-white"
          >
            {v.label}
          </button>
        ))}
        <button
          type="button"
          disabled={status !== 'ready'}
          onClick={() => {
            viewer.current?.reset()
            setActive('garden')
          }}
          className="ml-auto inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-white/85 transition-colors hover:text-white disabled:opacity-40"
        >
          <RotateCcw className="size-4" aria-hidden="true" />
          Vue initiale
        </button>
      </div>
    </div>
  )
}
