import { ArrowRight } from 'lucide-react'
import { properties } from '@/data/properties'
import { PropertyCard } from '@/components/property/PropertyCard'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/animations/Reveal'

const featured = ['villa-contemporaine-piscine', 'maison-familiale-veranda', 'terrain-viabilise-1000-m2', 'local-commercial-angle']

/** Sélection éditoriale : une carte vedette et trois cartes, défilement horizontal sur mobile. */
export function FeaturedProperties() {
  const items = featured.map((slug) => properties.find((p) => p.slug === slug)).filter((p) => p !== undefined)
  const [hero, ...rest] = items
  return (
    <section aria-labelledby="selection-title" className="bg-white py-20 sm:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            kicker="Sélection"
            title={<span id="selection-title">Des biens présentés avec soin.</span>}
            intro="Maisons, terrains, magasins et locaux : chaque fiche réunit visuels, caractéristiques et contact direct. Les biens ci-dessous sont des exemples de démonstration."
          />
          <ButtonLink href="/biens" variant="outline" className="shrink-0" icon={<ArrowRight className="size-4" aria-hidden="true" />}>
            Tout le catalogue
          </ButtonLink>
        </div>

        <div className="mt-12 hidden gap-6 lg:grid lg:grid-cols-3">
          {hero ? (
            <Reveal className="lg:col-span-3">
              <PropertyCard property={hero} variant="feature" sizes="(min-width: 1024px) 55vw, 92vw" />
            </Reveal>
          ) : null}
          {rest.map((property, i) => (
            <Reveal key={property.slug} delay={i * 0.1}>
              <PropertyCard property={property} />
            </Reveal>
          ))}
        </div>

        <ul className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:-mx-8 md:px-8 lg:hidden" aria-label="Biens sélectionnés">
          {items.map((property) => (
            <li key={property.slug} className="w-[82%] max-w-sm shrink-0 snap-start sm:w-[46%]">
              <PropertyCard property={property} sizes="(min-width: 640px) 46vw, 82vw" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
