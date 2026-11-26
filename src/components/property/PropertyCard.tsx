import Link from 'next/link'
import { ArrowUpRight, MapPin } from 'lucide-react'
import type { Property } from '@/types'
import { Picture } from '@/components/ui/Picture'
import { DemoTag } from '@/components/ui/DemoTag'
import { PropertyFacts } from './PropertyFacts'
import { formatPrice } from '@/lib/format'

type Props = {
  property: Property
  variant?: 'default' | 'feature'
  sizes?: string
  headingLevel?: 'h2' | 'h3'
  priority?: boolean
}

/** Carte immobilière. Toute la carte est cliquable via un lien étendu (accessible au clavier). */
export function PropertyCard({ property, variant = 'default', sizes, headingLevel: H = 'h3', priority }: Props) {
  const feature = variant === 'feature'
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[var(--shadow-soft)] transition-[box-shadow,transform] duration-500 ease-[var(--ease-premium)] hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] ${feature ? 'lg:flex-row-reverse lg:items-stretch' : ''}`}
    >
      <div className={`relative overflow-hidden bg-line ${feature ? 'aspect-[4/3] lg:aspect-auto lg:w-[62%]' : 'aspect-[4/3]'}`}>
        <Picture
          image={property.images[0]}
          sizes={sizes ?? '(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 92vw'}
          priority={priority}
          className="absolute inset-0"
          imgClassName="h-full w-full object-cover transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover:scale-[1.06]"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />
        <div className="absolute inset-x-3 top-3 flex flex-wrap items-start justify-between gap-2">
          <DemoTag />
          <span className="rounded-full bg-white px-3 py-1 text-[0.7rem] font-semibold text-ink">
            {property.transactionType === 'vente' ? 'À vendre' : 'À louer'}
          </span>
        </div>
      </div>

      <div className={`flex flex-1 flex-col gap-3 p-5 sm:p-6 ${feature ? 'lg:justify-between lg:p-9' : ''}`}>
        <div className="flex flex-col gap-2">
          <p className="kicker text-brand">{property.typeLabel}</p>
          <H className={`font-semibold leading-snug text-ink ${feature ? 'text-2xl lg:text-[2rem] lg:leading-tight' : 'text-lg'}`}>
            <Link href={`/biens/${property.slug}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
              {property.title}
            </Link>
          </H>
          <p className="inline-flex items-center gap-1.5 text-sm text-muted">
            <MapPin className="size-4 shrink-0" aria-hidden="true" />
            {property.location.district}, {property.location.city}
            <span className="text-muted">· illustratif</span>
          </p>
          {feature ? <p className="mt-2 hidden max-w-md text-[0.95rem] leading-relaxed text-muted lg:block">{property.summary}</p> : null}
        </div>
        <PropertyFacts property={property} />
        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-t border-line pt-4">
          <div>
            <p className="text-[0.7rem] font-medium tracking-wide text-muted uppercase">Prix indicatif fictif</p>
            <p className={`font-display font-bold text-ink ${feature ? 'text-2xl' : 'text-lg'}`}>{formatPrice(property)}</p>
          </div>
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-brand">
            Voir le bien
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </article>
  )
}
