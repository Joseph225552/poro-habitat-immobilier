import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Info } from 'lucide-react'
import { gallery } from '@/data/gallery'
import { PageHero } from '@/components/layout/PageHero'
import { GalleryGrid } from '@/components/gallery/GalleryGrid'
import { CtaBand } from '@/components/home/CtaBand'
import { Picture } from '@/components/ui/Picture'

export const metadata: Metadata = {
  title: 'Nos réalisations — architecture, construction et aménagement',
  description:
    'Galerie d’illustrations conceptuelles : architecture, villas, maisons, construction, réhabilitation et aménagement. Espace destiné au futur portfolio de Poro Habitat Immobilier.',
  alternates: { canonical: '/realisations' },
}

export default function RealisationsPage() {
  return (
    <>
      <PageHero
        kicker="Nos réalisations"
        title="Architecture, construction, aménagement."
        intro="Cet espace accueillera le portfolio des réalisations de Poro Habitat Immobilier. En attendant, il présente des illustrations conceptuelles."
        crumbs={[{ href: '/', label: 'Accueil' }, { label: 'Nos réalisations' }]}
      >
        <div className="mt-6 flex max-w-2xl gap-3 rounded-2xl border border-brand/20 bg-white p-4 text-sm leading-relaxed text-anthracite">
          <Info className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
          <p>
            <strong>Illustrations conceptuelles.</strong> Les images de cette page sont des rendus 3D créés pour la
            démonstration. Elles ne représentent aucune réalisation de l’entreprise, ni le travail d’un autre architecte ou
            constructeur.
          </p>
        </div>
      </PageHero>
      <section aria-label="Galerie" className="container-site py-12 sm:py-16">
        <Suspense
          fallback={
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((item) => (
                <li key={item.id}>
                  <Picture image={item.image} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw" className="aspect-[4/3] overflow-hidden rounded-2xl bg-line" />
                  <p className="mt-3 font-display font-semibold">{item.title}</p>
                </li>
              ))}
            </ul>
          }
        >
          <GalleryGrid items={gallery} />
        </Suspense>
      </section>
      <CtaBand title="Un projet de construction ou de réhabilitation ?" />
    </>
  )
}
