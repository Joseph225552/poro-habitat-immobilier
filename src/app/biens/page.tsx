import type { Metadata } from 'next'
import { Suspense } from 'react'
import { properties } from '@/data/properties'
import { PageHero } from '@/components/layout/PageHero'
import { PropertyCatalog } from '@/components/property/PropertyCatalog'
import { PropertyGrid } from '@/components/property/PropertyGrid'
import { CtaBand } from '@/components/home/CtaBand'
import { demoPropertyNotice } from '@/config/business'

export const metadata: Metadata = {
  title: 'Nos biens — maisons, terrains et locaux à Korhogo',
  description:
    'Catalogue immobilier de démonstration : maisons, appartements, terrains, magasins et locaux commerciaux à Korhogo. Recherche par type, localisation et budget.',
  alternates: { canonical: '/biens' },
}

export default function PropertiesPage() {
  return (
    <>
      <PageHero
        kicker="Nos biens"
        title="Découvrez nos opportunités immobilières"
        intro="Explorez les propriétés et découvrez celle qui correspond à votre projet."
        crumbs={[{ href: '/', label: 'Accueil' }, { label: 'Nos biens' }]}
      >
        <p className="mt-6 inline-flex max-w-2xl rounded-2xl border border-brand/20 bg-white px-4 py-3 text-sm leading-relaxed text-anthracite">
          <span>
            <strong className="text-brand">{demoPropertyNotice}.</strong> Les biens, prix, surfaces et quartiers de ce
            catalogue sont fictifs et servent uniquement à illustrer le fonctionnement du site.
          </span>
        </p>
      </PageHero>
      <section aria-label="Catalogue" className="container-site py-12 sm:py-16">
        {/* Sans JavaScript, la liste complète reste consultable. */}
        <Suspense
          fallback={
            // Même ancre que le catalogue : un lien partagé « /biens?…#resultats » descend dès le premier affichage.
            <div id="resultats" className="scroll-mt-28">
              <PropertyGrid items={properties} />
            </div>
          }
        >
          <PropertyCatalog items={properties} />
        </Suspense>
      </section>
      <CtaBand title="Vous ne trouvez pas le bien idéal ?" />
    </>
  )
}
