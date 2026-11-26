'use client'

import { useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { AnimatePresence, m } from 'motion/react'
import { Expand } from 'lucide-react'
import type { GalleryCategory, GalleryItem } from '@/types'
import { galleryCategories } from '@/data/gallery'
import { Picture } from '@/components/ui/Picture'
import { Lightbox } from './Lightbox'

/** Galerie filtrable par catégorie, avec visionneuse plein écran. */
export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const raw = searchParams.get('categorie')
  const category = galleryCategories.some((c) => c.id === raw) ? (raw as GalleryCategory) : null
  const visible = useMemo(() => (category ? items.filter((i) => i.category === category) : items), [items, category])
  const [index, setIndex] = useState<number | null>(null)

  const select = (value: GalleryCategory | null) => {
    router.replace(value ? `/realisations?categorie=${value}` : '/realisations', { scroll: false })
  }

  return (
    <>
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0" role="group" aria-label="Catégories">
        {[{ id: null, label: 'Tout' } as const, ...galleryCategories].map((c) => (
          <button
            key={c.label}
            type="button"
            aria-pressed={category === c.id}
            onClick={() => select(c.id)}
            className="inline-flex min-h-11 shrink-0 items-center rounded-full border border-line bg-white px-4 text-sm font-medium transition-colors hover:border-ink/30 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            {c.label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{visible.length} illustrations affichées</p>
      <ul className="mt-8 columns-1 gap-5 sm:columns-2 lg:columns-3">
        <AnimatePresence initial={false}>
          {visible.map((item, i) => (
            <m.li
              key={item.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-5 break-inside-avoid"
            >
              <button type="button" onClick={() => setIndex(i)} className="group block w-full text-left">
                <span className={`relative block overflow-hidden rounded-2xl bg-line ${i % 3 === 1 ? 'aspect-[3/4]' : i % 3 === 2 ? 'aspect-square' : 'aspect-[4/3]'}`}>
                  <Picture
                    image={item.image}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"
                    className="absolute inset-0"
                    imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover:scale-105"
                  />
                  <span className="demo-tag absolute top-3 left-3">{item.caption}</span>
                  <span className="absolute right-3 bottom-3 inline-flex size-10 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                    <Expand className="size-4" aria-hidden="true" />
                  </span>
                </span>
                <span className="mt-3 flex items-baseline justify-between gap-3">
                  <span className="font-display font-semibold">{item.title}</span>
                  <span className="text-xs text-muted">{galleryCategories.find((c) => c.id === item.category)?.label}</span>
                </span>
              </button>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
      <Lightbox
        images={visible.map((v) => v.image)}
        index={index}
        onChange={setIndex}
        label="Galerie d’illustrations"
        caption="Illustrations conceptuelles — aucune réalisation réelle"
      />
    </>
  )
}
