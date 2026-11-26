'use client'

/* eslint-disable @next/next/no-img-element -- export statique, variantes WebP pré-générées. */
import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, m, type PanInfo } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { ImageAsset } from '@/types'
import { srcFor, srcSetFor } from '@/components/ui/Picture'

type Props = {
  images: ImageAsset[]
  index: number | null
  onChange: (index: number | null) => void
  label: string
  caption?: string
}

/**
 * Visionneuse plein écran : glisser (tactile), flèches du clavier, miniatures, Échap pour fermer.
 * Le focus est confiné dans la visionneuse puis restitué à l'élément d'origine.
 */
export function Lightbox({ images, index, onChange, label, caption }: Props) {
  const dialog = useRef<HTMLDivElement>(null)
  const [direction, setDirection] = useState(1)
  const open = index !== null
  const count = images.length

  const go = useCallback(
    (delta: number) => {
      if (index === null) return
      setDirection(delta)
      onChange((index + delta + count) % count)
    },
    [index, count, onChange],
  )

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChange(null)
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
      else if (e.key === 'Tab') {
        const items = Array.from(dialog.current?.querySelectorAll<HTMLElement>('button') ?? [])
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last?.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first?.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
      opener?.focus()
    }
  }, [open, go, onChange])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1)
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1)
  }

  return (
    <AnimatePresence>
      {open && index !== null ? (
        <m.div
          ref={dialog}
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className="fixed inset-0 z-[80] flex flex-col bg-ink/[0.97] text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
            <p className="text-sm text-white/80" aria-live="polite">
              <span className="font-semibold text-white">{index + 1}</span> / {count}
              {caption ? <span className="ml-3 hidden text-white/60 sm:inline">{caption}</span> : null}
            </p>
            <button
              type="button"
              data-autofocus=""
              onClick={() => onChange(null)}
              className="inline-flex size-12 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-white/20"
            >
              <X className="size-5" aria-hidden="true" />
              <span className="sr-only">Fermer la galerie</span>
            </button>
          </div>

          <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <m.img
                key={index}
                src={srcFor(images[index], 1280)}
                srcSet={srcSetFor(images[index])}
                sizes="100vw"
                alt={images[index].alt}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ x: d * 80, opacity: 0 }),
                  center: { x: 0, opacity: 1 },
                  exit: (d: number) => ({ x: d * -80, opacity: 0 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={onDragEnd}
                draggable={false}
                className="max-h-full max-w-full cursor-grab touch-pan-y object-contain px-2 select-none active:cursor-grabbing sm:px-20"
              />
            </AnimatePresence>
            {count > 1 ? (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  className="absolute left-2 inline-flex size-12 items-center justify-center rounded-full bg-white/10 backdrop-blur transition-colors hover:bg-white/25 sm:left-6"
                >
                  <ChevronLeft className="size-6" aria-hidden="true" />
                  <span className="sr-only">Image précédente</span>
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="absolute right-2 inline-flex size-12 items-center justify-center rounded-full bg-white/10 backdrop-blur transition-colors hover:bg-white/25 sm:right-6"
                >
                  <ChevronRight className="size-6" aria-hidden="true" />
                  <span className="sr-only">Image suivante</span>
                </button>
              </>
            ) : null}
          </div>

          <p className="px-4 pt-3 text-center text-xs text-white/70 sm:px-6">{images[index].alt}</p>
          <ul className="no-scrollbar flex justify-start gap-2 overflow-x-auto px-4 py-4 sm:justify-center sm:px-6" aria-label="Miniatures">
            {images.map((image, i) => (
              <li key={image.src + i} className="shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setDirection(i > index ? 1 : -1)
                    onChange(i)
                  }}
                  aria-current={i === index}
                  className={`block h-14 w-20 overflow-hidden rounded-lg ring-2 transition-[opacity,box-shadow] sm:h-16 sm:w-24 ${i === index ? 'opacity-100 ring-brand' : 'opacity-50 ring-transparent hover:opacity-80'}`}
                >
                  <img src={srcFor(image, 480)} alt="" className="h-full w-full object-cover" loading="lazy" />
                  <span className="sr-only">Afficher l’image {i + 1}</span>
                </button>
              </li>
            ))}
          </ul>
        </m.div>
      ) : null}
    </AnimatePresence>
  )
}
