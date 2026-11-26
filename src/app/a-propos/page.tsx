import type { Metadata } from 'next'
import { ArrowRight, Compass, Eye, Handshake, MessagesSquare, ShieldCheck } from 'lucide-react'
import { activitiesNotice, business, demoNotice } from '@/config/business'
import { BusinessDetails } from '@/components/contact/BusinessDetails'
import { services } from '@/data/services'
import { PageHero } from '@/components/layout/PageHero'
import { Picture } from '@/components/ui/Picture'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/animations/Reveal'
import { CtaBand } from '@/components/home/CtaBand'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'À propos — Poro Habitat Immobilier, Korhogo',
  description:
    'Présentation de Poro Habitat Immobilier, agence immobilière à Korhogo : vision, mission, services et approche professionnelle.',
  alternates: { canonical: '/a-propos' },
}

const commitments = [
  { icon: Eye, title: 'Transparence', text: 'Des informations claires sur chaque bien et chaque étape.' },
  { icon: MessagesSquare, title: 'Écoute', text: 'Un échange direct, par téléphone, WhatsApp ou rendez-vous.' },
  { icon: ShieldCheck, title: 'Rigueur', text: 'L’attention portée aux vérifications avant toute décision.' },
  { icon: Handshake, title: 'Proximité', text: 'Une agence implantée à Korhogo, au plus près de ses clients.' },
]

/**
 * Textes volontairement neutres : aucune date de création, aucun historique, effectif,
 * chiffre, certification ou expérience n'est attribué à l'entreprise sans confirmation.
 */
export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="À propos"
        title={<>Une agence immobilière ancrée à {business.city}.</>}
        intro={`${business.name} exerce dans le domaine de l’immobilier à ${business.city}, dans la région du ${business.region}, en ${business.country}.`}
        crumbs={[{ href: '/', label: 'Accueil' }, { label: 'À propos' }]}
        image={{ src: '/images/services/quartier', alt: 'Rendu 3D illustratif : vue aérienne d’un quartier résidentiel' }}
        imageCaption="Illustration conceptuelle 3D"
      />

      <section aria-labelledby="presentation" className="container-site py-20 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="kicker text-brand">01 — Présentation générale</p>
            <h2 id="presentation" className="mt-4 text-3xl leading-tight font-semibold sm:text-4xl">
              Immobilier, foncier, construction et études de projets.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-5 text-lg leading-relaxed text-muted lg:col-span-7">
            <p>
              Les informations publiques recensées présentent {business.name} comme une entreprise du secteur immobilier
              implantée à {business.city}, dont les activités s’étendent au foncier, à la gestion, à la construction et au
              génie civil, ainsi qu’aux études de projets : plans, devis, conseil et évaluation.
            </p>
            <p>
              Une activité de travaux publics est également mentionnée ; son périmètre exact reste à confirmer. Selon les
              projets, certaines prestations peuvent être coordonnées avec d’autres intervenants.
            </p>
          </Reveal>
        </div>
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {business.activityGroups.map((group, i) => (
            <Reveal as="li" key={group.id} delay={i * 0.05} className="rounded-2xl border border-line bg-white p-6">
              <p className="font-display text-sm font-bold text-brand">{String.fromCharCode(65 + i)}</p>
              <h3 className="mt-2 text-lg font-semibold">{group.title}</h3>
              <ul className="mt-3 flex flex-col gap-1.5 text-sm text-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </ul>
        <p className="mt-4 text-xs text-muted">{activitiesNotice}</p>
      </section>

      <section aria-label="Vision et mission" className="bg-ink py-20 text-white sm:py-28">
        <div className="container-site grid gap-px overflow-hidden rounded-3xl bg-white/10 md:grid-cols-2">
          <Reveal className="flex flex-col gap-4 bg-ink p-8 sm:p-12">
            <p className="kicker text-white/60">02 — Vision</p>
            <h2 className="text-3xl font-semibold">Rendre l’immobilier plus lisible.</h2>
            <p className="leading-relaxed text-white/75">
              Permettre à chacun — particulier, famille, commerçant, propriétaire ou investisseur — de mener son projet à
              Korhogo, du terrain au bien achevé, avec des informations claires et un interlocuteur identifié.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-4 bg-ink p-8 sm:p-12">
            <p className="kicker text-white/60">03 — Mission</p>
            <h2 className="text-3xl font-semibold">Accompagner chaque étape.</h2>
            <p className="leading-relaxed text-white/75">
              Mettre en relation, présenter, conseiller et suivre : du premier échange jusqu’à l’aboutissement du projet,
              qu’il s’agisse de louer, d’acheter, de vendre, de gérer, d’aménager, d’étudier ou de construire.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="apropos-services" className="container-site py-20 sm:py-28">
        <Reveal>
          <p className="kicker text-brand">04 — Services</p>
          <h2 id="apropos-services" className="mt-4 text-3xl font-semibold sm:text-4xl">Les domaines d’intervention</h2>
        </Reveal>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <Reveal as="li" key={service.slug} delay={i * 0.05}>
              <Link href={`/services#${service.slug}`} className="group flex h-full items-center gap-5 rounded-2xl border border-line bg-white p-4 transition-shadow hover:shadow-[var(--shadow-soft)]">
                <Picture image={service.image} sizes="96px" className="relative size-20 shrink-0 overflow-hidden rounded-xl bg-line" />
                <span className="flex-1 font-display font-semibold">{service.title}</span>
                <ArrowRight className="size-4 text-grey transition-transform group-hover:translate-x-1 group-hover:text-brand" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </ul>
      </section>

      <section aria-labelledby="approche" className="bg-white py-20 sm:py-28">
        <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="kicker text-brand">05 — Approche professionnelle</p>
            <h2 id="approche" className="mt-4 text-3xl leading-tight font-semibold sm:text-4xl">Écouter, rechercher, présenter, suivre.</h2>
            <p className="mt-5 leading-relaxed text-muted">
              Chaque demande commence par la compréhension du besoin : usage, budget, quartier souhaité, calendrier. Les biens
              ou terrains correspondants sont ensuite présentés, visités, puis le projet est suivi jusqu’à son aboutissement.
            </p>
            <div className="mt-8 flex items-center gap-3 text-sm text-anthracite">
              <Compass className="size-5 text-brand" aria-hidden="true" />
              Démarche indicative, à confirmer avec l’agence.
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <p className="kicker text-brand">06 — Engagement envers les clients</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {commitments.map(({ icon: Icon, title, text }, i) => (
                <Reveal as="li" key={title} delay={i * 0.06} className="rounded-2xl bg-paper p-6">
                  <Icon className="size-6 text-brand" aria-hidden="true" />
                  <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="apropos-contact" className="container-site py-20 sm:py-28">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <p className="kicker text-brand">07 — Contact</p>
            <h2 id="apropos-contact" className="mt-4 text-3xl font-semibold sm:text-4xl">Rencontrer l’agence</h2>
            <div className="mt-6">
              <BusinessDetails />
            </div>
            <div className="mt-8">
              <ButtonLink href="/contact" icon={<ArrowRight className="size-4" aria-hidden="true" />}>Nous contacter</ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-line">
            <Picture image={{ src: '/images/properties/local-angle', alt: 'Rendu 3D illustratif : bâtiment d’angle à rez-de-chaussée vitré' }} sizes="(min-width: 1024px) 45vw, 92vw" className="absolute inset-0" />
            <span className="demo-tag absolute bottom-3 left-3">Illustration — ne représente pas les locaux de l’agence</span>
          </Reveal>
        </div>
      </section>

      <section id="demonstration" aria-labelledby="demo-title" className="container-site pb-20">
        <div className="rounded-3xl border border-line bg-white p-8 sm:p-10">
          <h2 id="demo-title" className="text-xl font-semibold">À propos de cette démonstration</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
            {demoNotice} Ce site n’a pas été validé par l’entreprise. Les biens, prix, surfaces, quartiers et visuels sont
            illustratifs ; les coordonnées et activités proviennent d’informations publiques et restent à confirmer. Aucun
            témoignage, chiffre, certification ou partenariat n’a été inventé.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  )
}
