import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { services } from '@/data/services'
import { PageHero } from '@/components/layout/PageHero'
import { Picture } from '@/components/ui/Picture'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/animations/Reveal'
import { CtaBand } from '@/components/home/CtaBand'
import { ContactLink } from '@/components/contact/ContactLink'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { contactFormUrl, messages } from '@/lib/contact'

export const metadata: Metadata = {
  title: 'Nos services — location, vente, terrains, gestion et construction à Korhogo',
  description:
    'Location immobilière, vente et acquisition, achat et vente de terrains, gestion, construction, réhabilitation, aménagement, conseil et évaluation immobilière à Korhogo.',
  alternates: { canonical: '/services' },
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Nos services"
        title="Un savoir-faire immobilier, de la recherche au projet."
        intro="Les activités présentées ci-dessous sont celles recensées publiquement pour Poro Habitat Immobilier. Leur périmètre exact est à préciser directement avec l’agence."
        crumbs={[{ href: '/', label: 'Accueil' }, { label: 'Nos services' }]}
      >
        <nav aria-label="Services" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`#${s.slug}`} className="inline-flex min-h-10 items-center rounded-full border border-line bg-white px-4 text-sm font-medium hover:border-ink/30">
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </PageHero>

      <div className="container-site flex flex-col gap-24 py-20 sm:gap-32 sm:py-28">
        {services.map((service, i) => {
          const reversed = i % 2 === 1
          return (
            <section key={service.slug} id={service.slug} aria-labelledby={`${service.slug}-title`} className="scroll-mt-28">
              <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
                <Reveal className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-line sm:aspect-[16/11]">
                    <Picture image={service.image} sizes="(min-width: 1024px) 55vw, 92vw" className="absolute inset-0" />
                    <span className="demo-tag absolute bottom-4 left-4">Illustration conceptuelle 3D</span>
                    <span aria-hidden="true" className="absolute top-4 right-5 font-display text-6xl font-extrabold text-white/80 drop-shadow">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                </Reveal>
                <Reveal delay={0.1} className={`flex flex-col gap-5 lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
                  <p className="kicker text-brand">{service.kicker}</p>
                  <h2 id={`${service.slug}-title`} className="text-3xl leading-tight font-semibold sm:text-4xl">{service.title}</h2>
                  <p className="text-lg leading-relaxed text-anthracite">{service.summary}</p>
                  <p className="leading-relaxed text-muted">{service.description}</p>
                  <ul className="mt-2 flex flex-col gap-3 border-t border-line pt-6">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-[0.95rem]">
                        <Check className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <ButtonLink href={contactFormUrl({ type: 'renseignement', service: service.slug })} icon={<ArrowRight className="size-4" aria-hidden="true" />}>
                      Demander des informations
                    </ButtonLink>
                    <ContactLink
                      kind="whatsapp"
                      message={messages.service(service.title)}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-white px-5 text-sm font-semibold hover:border-ink/30"
                    >
                      <WhatsAppIcon className="size-4 text-whatsapp" />
                      WhatsApp
                    </ContactLink>
                  </div>
                </Reveal>
              </div>
            </section>
          )
        })}
      </div>
      <CtaBand />
    </>
  )
}
