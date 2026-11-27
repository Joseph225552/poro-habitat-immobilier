'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

type NetworkInformation = { saveData?: boolean; effectiveType?: string }

/** La vidéo n'est chargée que si l'appareil et la connexion s'y prêtent. */
function canPlayVideo() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  const connection = (navigator as Navigator & { connection?: NetworkInformation }).connection
  if (connection?.saveData) return false
  if (connection?.effectiveType && /(^|-)2g|3g/.test(connection.effectiveType)) return false
  return true
}

/**
 * Fond du hero : image (élément LCP, chargée en priorité) puis vidéo légère en fondu
 * lorsqu'elle est prête. En cas d'échec, l'image reste affichée.
 */
export function HeroMedia() {
  const video = useRef<HTMLVideoElement>(null)
  const [src, setSrc] = useState<string | null>(null)
  const [playing, setPlaying] = useState(false)
  const [paused, setPaused] = useState(false)
  const pausedByUser = useRef(false)

  useEffect(() => {
    if (!canPlayVideo()) return
    const portrait = window.matchMedia('(max-aspect-ratio: 4/5)').matches
    // Téléphone : variante 540×960 (~340 Ko) ; tablette en portrait : 720×1280 ; sinon paysage 1280×720.
    const file = !portrait ? 'villa-paysage' : window.innerWidth < 600 ? 'villa-portrait-540' : 'villa-portrait'
    const load = () => setSrc(`/videos/${file}.mp4`)
    // Écran tactile (téléphone, souvent sur données mobiles) : la vidéo n'est téléchargée qu'à la première
    // interaction, et seulement si l'accueil est encore visible (inutile si le visiteur est déjà descendu).
    // Ordinateur : légère attente pour laisser la priorité au rendu initial.
    if (window.matchMedia('(pointer: coarse)').matches) {
      const events = ['touchstart', 'scroll', 'pointerdown', 'keydown'] as const
      const onFirst = () => {
        events.forEach((e) => window.removeEventListener(e, onFirst))
        if (window.scrollY < window.innerHeight * 0.6) load()
      }
      events.forEach((e) => window.addEventListener(e, onFirst, { passive: true, once: true }))
      return () => events.forEach((e) => window.removeEventListener(e, onFirst))
    }
    const id = window.setTimeout(load, 600)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    const el = video.current
    if (!src || !el) return
    el.play().catch(() => setSrc(null))
    // Hors écran, la vidéo est mise en pause : économie de batterie et de processeur sur téléphone.
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) el.pause()
      else if (!pausedByUser.current) void el.play().catch(() => {})
    })
    io.observe(el)
    return () => io.disconnect()
  }, [src])

  const toggle = () => {
    const el = video.current
    if (!el) return
    if (el.paused) {
      void el.play()
      pausedByUser.current = false
      setPaused(false)
    } else {
      el.pause()
      pausedByUser.current = true
      setPaused(true)
    }
  }

  return (
    <>
      <picture>
        <source
          media="(max-aspect-ratio: 4/5)"
          srcSet="/images/architecture/villa-hero-portrait-480.webp 480w, /images/architecture/villa-hero-portrait-828.webp 828w"
          sizes="100vw"
        />
        <img
          src="/images/architecture/villa-hero-1280.webp"
          srcSet="/images/architecture/villa-hero-828.webp 828w, /images/architecture/villa-hero-1280.webp 1280w, /images/architecture/villa-hero-1920.webp 1920w"
          sizes="100vw"
          alt="Rendu 3D illustratif d’une villa contemporaine avec terrasse et piscine, au soleil couchant"
          width={1920}
          height={1080}
          fetchPriority="high"
          decoding="sync"
          className="ken-burns absolute inset-0 h-full w-full object-cover"
        />
      </picture>
      {src ? (
        <video
          ref={video}
          src={src}
          muted
          playsInline
          loop
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onError={() => setSrc(null)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1.6s] ease-[var(--ease-premium)] ${playing ? 'opacity-100' : 'opacity-0'}`}
        />
      ) : null}
      {src && playing ? (
        <button
          type="button"
          onClick={toggle}
          className="absolute right-4 bottom-24 z-20 inline-flex size-10 items-center justify-center rounded-full border border-white/30 bg-ink/30 text-white backdrop-blur-md transition-colors hover:bg-ink/50 sm:right-8 md:bottom-28"
          aria-label={paused ? 'Lire la vidéo d’arrière-plan' : 'Mettre en pause la vidéo d’arrière-plan'}
        >
          {paused ? <Play className="size-4" aria-hidden="true" /> : <Pause className="size-4" aria-hidden="true" />}
        </button>
      ) : null}
    </>
  )
}
