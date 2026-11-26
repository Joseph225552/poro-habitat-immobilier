import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Info, Phone } from 'lucide-react'
import { services } from '@/data/services'
import { activitiesNotice } from '@/config/business'
import { PageHero } from '@/components/layout/PageHero'
import { Picture } from '@/components/ui/Picture'
import { ButtonLink, buttonClass } from '@/components/ui/Button'
import { Reveal } from '@/components/animations/Reveal'
import { CtaBand } from '@/components/home/CtaBand'
import { ContactLink } from '@/components/contact/ContactLink'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { Illustration } from '@/components/illustrations/Illustration'
import { ProjectJourney } from '@/components/services/ProjectJourney'
import { contactFormUrl, messages } from '@/lib/contact'
import type { Service } from '@/types'

export const metadata: Metadata = {
  title: 'Nos services — immobilier, foncier, gestion, construction et études à Korhogo',
  description:
    'Cinq univers : immobilier (achat, vente, location), foncier (terrains, aménagement), gestion, construction (génie civil, réhabilitation) et études (plans, devis, conseil, évaluation) à Korhogo.',
  alternates: { canonical: '/services' },
}

function Overview() {
  return (
    <ul className="grid gap-4 md:grid-cols-6">
      {services.map((s, i) => (
        <Reveal as="li" key={s.slug} delay={i * 0.06} className={i < 2 ? 'md:col-span-3' : 'md:col-span-2'}>
          <Link href={`#${s.slug}`} className="group relative flex aspect-[16/11] flex-col justify-end overflow-hidden rounded-3xl bg-ink p-6 text-white sm:aspect-[16/10]">
            <Picture
              image={s.image}
              sizes="(min-width: 768px) 45vw, 92vw"
              className="absolute inset-0"
              imgClassName="h-full w-full object-cover opacity-80 transition-transform duration-[1.2s] ease-[var(--ease-premium)] group-hover:scale-105"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
            <span className="relative flex items-end justify-between gap-4">
              <span>
                <span className="font-display text-sm font-bold text-white/70">{s.number}</span>
                <span className="mt-1 block font-display text-2xl font-semibold sm:text-3xl">{s.title}</span>
                <span className="mt-1 block text-sm text-white/75">{s.kicker}</span>
              </span>
              <ArrowUpRight className="size-6 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  )
}

function Actions({ service }: { service: Service }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <ButtonLink href={contactFormUrl({ type: 'renseignement', service: service.slug })} icon={<ArrowRight className="size-4" aria-hidden="true" />}>
        Demander des informations
      </ButtonLink>
      <ContactLink kind="whatsapp" message={messages.service(service.title)} className={buttonClass('outline')}>
        <WhatsAppIcon className="size-4 text-whatsapp" />
        <span>WhatsApp</span>
      </ContactLink>
      <ContactLink kind="phone" className={buttonClass('outline')} aria-label="Appeler l’agence">
        <Phone className="size-4" aria-hidden="true" />
        <span>Appeler</span>
      </ContactLink>
    </div>
  )
}

function UniverseSection({ service, index }: { service: Service; index: number }) {
  const alt = index % 2 === 1
  return (
    <section id={service.slug} aria-labelledby={`${service.slug}-title`} className={`scroll-mt-24 py-20 sm:py-28 ${alt ? 'bg-white' : ''}`}>
      <div className="container-site">
        {/* En-tête éditorial */}
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="flex items-center gap-4">
              <span className="font-display text-6xl leading-none font-extrabold text-line sm:text-8xl" aria-hidden="true">{service.number}</span>
              <span className="kicker text-brand">{service.kicker}</span>
            </p>
            <h2 id={`${service.slug}-title`} className="mt-4 text-[2.2rem] leading-[1.05] font-bold tracking-[-0.03em] sm:text-6xl">
              {service.title}
            </h2>
            <p className="mt-4 max-w-2xl font-display text-xl leading-snug text-anthracite sm:text-2xl">{service.headline}</p>
          </div>
        </Reveal>

        {/* Visuel principal */}
        <Reveal className="relative mt-10 aspect-[4/3] overflow-hidden rounded-3xl bg-line sm:aspect-[21/9]">
          <Picture image={service.image} sizes="(min-width: 1280px) 85vw, 100vw" className="absolute inset-0" />
          <span className="demo-tag absolute bottom-4 left-4">{service.image.src.includes('/plans/') ? 'Plan illustratif' : 'Illustration conceptuelle 3D'}</span>
        </Reveal>

        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex flex-col gap-6 lg:col-span-5">
            <p className="text-lg leading-relaxed text-anthracite">{service.summary}</p>
            <p className="leading-relaxed text-muted">{service.description}</p>
            <Actions service={service} />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7">
            <h3 className="kicker text-muted">Activités recensées</h3>
            <ul className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
              {service.activities.map((activity, i) => (
                <li key={activity} className={`flex items-center gap-4 p-5 ${alt ? 'bg-paper' : 'bg-white'}`}>
                  <span className="font-display text-sm font-bold text-brand tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-medium">{activity}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-muted">Informations publiques à confirmer — prestations non contractuelles.</p>
          </Reveal>
        </div>

        {/* Visuels complémentaires et illustration */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {service.illustration ? (
            <Reveal className="overflow-hidden rounded-2xl border border-line bg-[#fbfaf7] sm:col-span-2 lg:col-span-2 lg:row-span-2">
              <Illustration name={service.illustration} className="h-auto w-full" />
            </Reveal>
          ) : null}
          {service.gallery
            .filter((g) => !(service.illustration && g.src.includes('/plans/plan-')))
            .map((image, i) => (
              <Reveal key={image.src} delay={i * 0.06} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-line">
                <Picture image={image} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" className="absolute inset-0" />
                <span className="demo-tag absolute bottom-3 left-3">{image.src.includes('/plans/') ? 'Illustration' : 'Illustration 3D'}</span>
              </Reveal>
            ))}
        </div>

        {service.extension ? (
          <Reveal className="mt-16 grid overflow-hidden rounded-3xl bg-ink text-white lg:grid-cols-2">
            <div className="relative aspect-[16/10] lg:aspect-auto">
              <Picture image={service.extension.image} sizes="(min-width: 1024px) 45vw, 92vw" className="absolute inset-0" />
              <span className="demo-tag absolute bottom-4 left-4">Illustration conceptuelle 3D</span>
            </div>
            <div className="flex flex-col gap-5 p-8 sm:p-12">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/25 px-3 py-1 text-xs font-semibold">
                <Info className="size-3.5 text-brand" aria-hidden="true" />
                {service.extension.caveat}
              </span>
              <h3 className="text-3xl font-semibold sm:text-4xl">{service.extension.title}</h3>
              <p className="leading-relaxed text-white/75">{service.extension.text}</p>
              <Link href={contactFormUrl({ type: 'projet', service: service.slug })} className={buttonClass('light', 'md', 'w-fit')}>
                <span>Se renseigner sur cette activité</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        ) : null}
      </div>
    </section>
  )
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Nos services"
        title="Immobilier, foncier, construction : une approche globale."
        intro="Poro Habitat Immobilier intervient dans plusieurs domaines liés à l’immobilier, au foncier et aux projets de construction, réunis ici en cinq univers."
        crumbs={[{ href: '/', label: 'Accueil' }, { label: 'Nos services' }]}
      >
        <p className="mt-6 flex max-w-2xl gap-3 rounded-2xl border border-brand/20 bg-white p-4 text-sm leading-relaxed text-anthracite">
          <Info className="mt-0.5 size-5 shrink-0 text-brand" aria-hidden="true" />
          {activitiesNotice}
        </p>
      </PageHero>
      <section aria-label="Les cinq univers" className="container-site py-14 sm:py-20">
        <Overview />
      </section>
      {services.slice(0, 3).map((s, i) => (
        <UniverseSection key={s.slug} service={s} index={i} />
      ))}
      <ProjectJourney />
      {services.slice(3).map((s, i) => (
        <UniverseSection key={s.slug} service={s} index={i + 3} />
      ))}
      <div className="pt-10">
        <CtaBand title="Un projet immobilier, foncier ou de construction ?" />
      </div>
    </>
  )
}
