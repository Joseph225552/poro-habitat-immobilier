'use client'

import { useRef, useState } from 'react'
import { Expand, Images } from 'lucide-react'
import type { ImageAsset } from '@/types'
import { Picture } from '@/components/ui/Picture'
import { Lightbox } from '@/components/gallery/Lightbox'

/** Mosaïque (ordinateur) ou carrousel tactile (mobile), ouvrant la visionneuse plein écran. */
export function PropertyGallery({ images, title }: { images: ImageAsset[]; title: string }) {
  const [index, setIndex] = useState<number | null>(null)
  const [slide, setSlide] = useState(0)
  const track = useRef<HTMLUListElement>(null)
  const secondary = images.slice(1, 5)

  const onScroll = () => {
    const el = track.current
    if (!el) return
    setSlide(Math.round(el.scrollLeft / el.clientWidth))
  }

  return (
    <>
      {/* Mobile : carrousel à défilement tactile */}
      <div className="relative md:hidden">
        <ul ref={track} onScroll={onScroll} className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-2xl" aria-label={`Photos — ${title}`}>
          {images.map((image, i) => (
            <li key={image.src + i} className="w-full shrink-0 snap-center">
              <button type="button" onClick={() => setIndex(i)} className="relative block aspect-[4/3] w-full overflow-hidden bg-line">
                <Picture image={image} sizes="100vw" priority={i === 0} className="absolute inset-0" />
                <span className="sr-only">Agrandir l’image {i + 1} sur {images.length}</span>
              </button>
            </li>
          ))}
        </ul>
        <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-white tabular-nums">
          {slide + 1} / {images.length}
        </span>
      </div>

      {/* Ordinateur : mosaïque */}
      <div className="hidden gap-3 md:grid md:grid-cols-4 md:grid-rows-2" style={{ height: 'min(68vh, 40rem)' }}>
        <button
          type="button"
          onClick={() => setIndex(0)}
          className={`group relative overflow-hidden rounded-2xl bg-line ${secondary.length ? 'col-span-2 row-span-2' : 'col-span-4 row-span-2'}`}
        >
          <Picture
            image={images[0]}
            sizes="(min-width: 1280px) 50vw, 60vw"
            priority
            className="absolute inset-0"
            imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover:scale-[1.03]"
          />
          <span className="sr-only">Agrandir l’image principale</span>
        </button>
        {secondary.map((image, i) => (
          <button
            key={image.src + i}
            type="button"
            onClick={() => setIndex(i + 1)}
            className={`group relative overflow-hidden rounded-2xl bg-line ${secondary.length === 1 ? 'col-span-2 row-span-2' : secondary.length === 2 ? 'col-span-2' : secondary.length === 3 && i === 0 ? 'col-span-2' : ''}`}
          >
            <Picture
              image={image}
              sizes="25vw"
              className="absolute inset-0"
              imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover:scale-[1.05]"
            />
            <span className="sr-only">Agrandir l’image {i + 2}</span>
            {i === secondary.length - 1 ? (
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink shadow-[var(--shadow-soft)]">
                <Images className="size-4" aria-hidden="true" />
                Voir les {images.length} visuels
              </span>
            ) : null}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setIndex(0)}
        className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-ink md:hidden"
      >
        <Expand className="size-4" aria-hidden="true" />
        Afficher en plein écran
      </button>

      <Lightbox images={images} index={index} onChange={setIndex} label={`Galerie — ${title}`} caption="Rendus 3D illustratifs" />
    </>
  )
}
