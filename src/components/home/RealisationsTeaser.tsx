import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { gallery } from '@/data/gallery'
import { Picture } from '@/components/ui/Picture'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ButtonLink } from '@/components/ui/Button'

const picks = ['g01', 'g04', 'g07', 'g06', 'g08']

/** Bande défilante d'illustrations architecturales. */
export function RealisationsTeaser() {
  const items = picks.map((id) => gallery.find((g) => g.id === id)).filter((g) => g !== undefined)
  return (
    <section aria-labelledby="inspirations-title" className="py-20 sm:py-28">
      <div className="container-site flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <SectionHeading
          kicker="Architecture & projets"
          title={<span id="inspirations-title">Construire, réhabiliter, aménager.</span>}
          intro="Une galerie d’illustrations conceptuelles, en attendant le portfolio des réalisations de l’entreprise."
        />
        <ButtonLink href="/realisations" variant="outline" className="shrink-0" icon={<ArrowRight className="size-4" aria-hidden="true" />}>
          Voir la galerie
        </ButtonLink>
      </div>
      <ul className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:px-8 xl:px-[max(3rem,calc((100vw_-_88rem)/2_+_3rem))]" aria-label="Illustrations">
        {items.map((item, i) => (
          <li key={item.id} className={`shrink-0 snap-start ${i % 2 === 0 ? 'w-[78vw] sm:w-[28rem]' : 'w-[64vw] sm:w-[22rem]'}`}>
            <Link href={`/realisations?categorie=${item.category}`} className="group block">
              <div className={`relative overflow-hidden rounded-2xl bg-line ${i % 2 === 0 ? 'aspect-[4/3]' : 'aspect-[3/4]'}`}>
                <Picture
                  image={item.image}
                  sizes="(min-width: 640px) 28rem, 78vw"
                  className="absolute inset-0"
                  imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover:scale-105"
                />
                <span className="demo-tag absolute top-3 left-3">{item.caption}</span>
              </div>
              <p className="mt-3 font-display font-semibold">{item.title}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
