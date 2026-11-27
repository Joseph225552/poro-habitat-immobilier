import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Check, ChevronRight, Info, MapPin } from 'lucide-react'
import { getProperty, getRelatedProperties, properties } from '@/data/properties'
import { PropertyGallery } from '@/components/property/PropertyGallery'
import { PropertyContact, PropertyMobileBar } from '@/components/property/PropertyContact'
import { PropertyCard } from '@/components/property/PropertyCard'
import { DemoTag } from '@/components/ui/DemoTag'
import { Reveal } from '@/components/animations/Reveal'
import { categoryLabels, formatArea, formatPrice } from '@/lib/format'
import type { Property } from '@/types'
import { srcFor } from '@/components/ui/Picture'

type Params = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return properties.map((property) => ({ slug: property.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const property = getProperty((await params).slug)
  if (!property) return {}
  const title = `${property.title} — ${property.location.district}, Korhogo (exemple)`
  const description = `${property.summary} Exemple de démonstration, bien non confirmé : prix et caractéristiques illustratifs.`
  return {
    title,
    description,
    alternates: { canonical: `/biens/${property.slug}` },
    openGraph: { title, description, images: [{ url: srcFor(property.images[0], 1280), width: 1280, height: 720 }] },
  }
}

function characteristics(property: Property) {
  const yesNo = (v: boolean | null) => (v === null ? null : v ? 'Oui' : 'Non')
  return [
    { label: 'Catégorie', value: categoryLabels[property.category].singular },
    { label: 'Type de bien', value: property.typeLabel },
    { label: 'Transaction', value: property.transactionType === 'vente' ? 'Vente' : 'Location' },
    { label: 'Chambres', value: property.bedrooms?.toString() ?? null },
    { label: 'Salles d’eau', value: property.bathrooms?.toString() ?? null },
    { label: property.category === 'maison' || property.category === 'appartement' ? 'Surface habitable' : 'Surface utile', value: property.area ? formatArea(property.area) : null },
    { label: 'Surface du terrain', value: property.landArea ? formatArea(property.landArea) : null },
    { label: 'Stationnement', value: yesNo(property.parking) },
    { label: 'Jardin', value: yesNo(property.garden) },
    { label: 'Terrasse', value: yesNo(property.terrace) },
    { label: 'État général', value: property.condition },
  ].filter((row): row is { label: string; value: string } => row.value !== null)
}

export default async function PropertyPage({ params }: Params) {
  const property = getProperty((await params).slug)
  if (!property) notFound()
  const related = getRelatedProperties(property)
  const rows = characteristics(property)

  return (
    <>
      <div className="container-site pt-6 pb-10 sm:pt-8">
        <nav aria-label="Fil d’Ariane">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
            <li><Link href="/" className="hover:text-ink">Accueil</Link></li>
            <li className="flex items-center gap-1.5"><ChevronRight className="size-3.5 text-grey" aria-hidden="true" /><Link href="/biens" className="-my-3 inline-flex min-h-11 items-center hover:text-ink">Nos biens</Link></li>
            <li className="flex items-center gap-1.5"><ChevronRight className="size-3.5 text-grey" aria-hidden="true" /><span aria-current="page" className="text-ink">{property.title}</span></li>
          </ol>
        </nav>

        <header className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <DemoTag className="!bg-brand" />
            <p className="kicker mt-5 text-brand">
              {property.typeLabel} · {property.transactionType === 'vente' ? 'À vendre' : 'À louer'}
            </p>
            <h1 className="mt-3 text-[2rem] leading-[1.08] font-bold tracking-[-0.03em] sm:text-5xl">{property.title}</h1>
            <p className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-muted">
              <MapPin className="size-4 text-brand" aria-hidden="true" />
              {property.location.district}, {property.location.city}
              <span className="text-sm">(localisation illustrative)</span>
            </p>
          </div>
          <div className="lg:text-right">
            <p className="text-[0.7rem] font-semibold tracking-wide text-muted uppercase">Prix indicatif fictif</p>
            <p className="font-display text-3xl font-bold sm:text-4xl">{formatPrice(property)}</p>
          </div>
        </header>

        <div className="mt-8">
          <PropertyGallery images={property.images} title={property.title} />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-14 lg:col-span-7 xl:col-span-8">
            <Reveal as="section">
              <h2 className="text-2xl font-semibold sm:text-3xl">Présentation générale</h2>
              <p className="mt-4 text-lg leading-relaxed text-anthracite">{property.description.overview}</p>
            </Reveal>
            <Reveal as="section">
              <h2 className="text-2xl font-semibold sm:text-3xl">Description du bien</h2>
              <p className="mt-4 leading-relaxed text-muted">{property.description.details}</p>
            </Reveal>
            <Reveal as="section">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-2xl font-semibold sm:text-3xl">Caractéristiques</h2>
                <p className="text-xs text-muted">Données de démonstration</p>
              </div>
              <dl className="mt-6 grid overflow-hidden rounded-2xl border border-line bg-white sm:grid-cols-2">
                {rows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between gap-4 border-b border-line px-5 py-4 sm:odd:border-r">
                    <dt className="text-sm text-muted">{row.label}</dt>
                    <dd className="text-right text-sm font-semibold">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <h3 className="mt-10 text-lg font-semibold">Équipements et points notables</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-anthracite">
                    <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                      <Check className="size-3.5" aria-hidden="true" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal as="section">
              <h2 className="text-2xl font-semibold sm:text-3xl">Informations complémentaires</h2>
              <p className="mt-4 leading-relaxed text-muted">{property.description.additional}</p>
              <div className="mt-6 flex gap-4 rounded-2xl border border-brand/20 bg-brand/5 p-5 text-sm leading-relaxed text-anthracite">
                <Info className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
                <p>
                  <strong>Exemple de démonstration — bien non confirmé.</strong> Ce bien n’est pas une annonce réelle. Les
                  visuels sont des rendus 3D conceptuels ; le prix, la surface, le quartier et les caractéristiques sont
                  illustratifs.
                </p>
              </div>
            </Reveal>
          </div>
          <aside className="lg:col-span-5 xl:col-span-4" aria-label="Contacter l’agence à propos de ce bien">
            <div className="lg:sticky lg:top-28">
              <PropertyContact property={property} />
            </div>
          </aside>
        </div>
      </div>

      <section aria-labelledby="similaires" className="border-t border-line bg-white py-16 pb-32 sm:py-20 lg:pb-20">
        <div className="container-site">
          <h2 id="similaires" className="text-2xl font-semibold sm:text-3xl">Autres biens à découvrir</h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug}><PropertyCard property={item} /></li>
            ))}
          </ul>
        </div>
      </section>
      <PropertyMobileBar property={property} />
    </>
  )
}
