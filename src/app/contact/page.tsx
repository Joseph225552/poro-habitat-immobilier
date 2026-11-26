import type { Metadata } from 'next'
import { Suspense } from 'react'
import { CalendarCheck, MapPin, MessageCircleQuestion, Phone } from 'lucide-react'
import { business } from '@/config/business'
import { PageHero } from '@/components/layout/PageHero'
import { ContactForm } from '@/components/contact/ContactForm'
import { ContactLink } from '@/components/contact/ContactLink'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { messages } from '@/lib/contact'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Contact — agence immobilière à Korhogo',
  description: 'Contactez Poro Habitat Immobilier à Korhogo : téléphone, WhatsApp, demande de renseignements ou de visite.',
  alternates: { canonical: '/contact' },
}

const card =
  'group flex h-full min-h-28 flex-col justify-between gap-6 rounded-2xl border border-line bg-white p-5 text-left transition-[box-shadow,border-color] hover:border-ink/20 hover:shadow-[var(--shadow-soft)]'

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        title="Parlons de votre projet."
        intro="Appelez l’agence, écrivez-lui sur WhatsApp ou décrivez votre demande via le formulaire."
        crumbs={[{ href: '/', label: 'Accueil' }, { label: 'Contact' }]}
      />
      <section className="container-site py-14 sm:py-20">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Moyens de contact">
          <li>
            <ContactLink kind="phone" className={card}>
              <Phone className="size-6 text-brand" aria-hidden="true" />
              <span>
                <span className="block font-display text-lg font-semibold">Appeler l’agence</span>
                <span className="text-sm text-muted">{business.phone.display}</span>
              </span>
            </ContactLink>
          </li>
          <li>
            <ContactLink kind="whatsapp" message={messages.general} className={card}>
              <WhatsAppIcon className="size-6 text-whatsapp" />
              <span>
                <span className="block font-display text-lg font-semibold">Contacter sur WhatsApp</span>
                <span className="text-sm text-muted">Message prérempli, envoyé par vous</span>
              </span>
            </ContactLink>
          </li>
          <li>
            <Link href="/contact?demande=renseignement#formulaire" className={card}>
              <MessageCircleQuestion className="size-6 text-brand" aria-hidden="true" />
              <span>
                <span className="block font-display text-lg font-semibold">Demander des renseignements</span>
                <span className="text-sm text-muted">Via le formulaire ci-dessous</span>
              </span>
            </Link>
          </li>
          <li>
            <Link href="/contact?demande=visite#formulaire" className={card}>
              <CalendarCheck className="size-6 text-brand" aria-hidden="true" />
              <span>
                <span className="block font-display text-lg font-semibold">Demander une visite</span>
                <span className="text-sm text-muted">Précisez le bien concerné</span>
              </span>
            </Link>
          </li>
        </ul>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <h2 className="text-3xl font-semibold">Coordonnées</h2>
            <dl className="flex flex-col gap-5 text-[0.95rem]">
              <div>
                <dt className="kicker text-muted">Téléphone</dt>
                <dd className="mt-1 font-semibold">{business.phone.display}</dd>
              </div>
              <div>
                <dt className="kicker text-muted">Localisation</dt>
                <dd className="mt-1 inline-flex items-center gap-2 font-semibold"><MapPin className="size-4 text-brand" aria-hidden="true" />{business.locationLabel}</dd>
              </div>
              <div>
                <dt className="kicker text-muted">Adresse, horaires, e-mail</dt>
                <dd className="mt-1 text-muted">Non communiqués à ce jour — à confirmer par l’entreprise.</dd>
              </div>
            </dl>
            <p className="rounded-2xl bg-white p-5 text-sm leading-relaxed text-muted">
              Coordonnées issues d’informations publiques recensées. Elles sont centralisées dans un fichier de configuration et
              doivent être confirmées avant toute publication officielle.
            </p>
          </div>
          <div id="formulaire" className="scroll-mt-28 lg:col-span-8">
            <h2 className="mb-6 text-3xl font-semibold">Votre demande</h2>
            <Suspense fallback={<div className="skeleton h-[36rem] rounded-3xl" aria-hidden="true" />}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  )
}
