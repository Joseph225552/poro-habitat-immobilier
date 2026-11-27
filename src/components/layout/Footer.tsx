import Link from 'next/link'
import { Clock, MapPin, Phone } from 'lucide-react'
import { business, demoNotice } from '@/config/business'
import { mainNav } from '@/config/site'
import { services } from '@/data/services'
import { messages } from '@/lib/contact'
import { Logo } from './Logo'
import { ContactLink } from '@/components/contact/ContactLink'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-[-10%] h-80 w-[60%] rounded-full bg-brand/20 blur-[120px]" />
      <div className="container-site relative grid gap-12 py-16 md:grid-cols-12 md:py-20">
        <div className="flex flex-col gap-6 md:col-span-5 lg:col-span-4">
          <div className="inline-flex w-fit rounded-2xl bg-[#fbfbfb] p-4">
            <Logo height={84} />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/70">
            {business.name} intervient à {business.city}, dans la région du {business.region}, dans l’immobilier, le foncier,
            la gestion, la construction et les études de projets.
          </p>
          <div className="flex flex-wrap gap-3">
            <ContactLink
              kind="whatsapp"
              message={messages.general}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-medium transition-colors hover:bg-white/20"
            >
              <WhatsAppIcon className="size-4" />
              WhatsApp
            </ContactLink>
            <ContactLink
              kind="phone"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white/10 px-4 text-sm font-medium transition-colors hover:bg-white/20"
            >
              <Phone className="size-4" aria-hidden="true" />
              Appeler
            </ContactLink>
          </div>
        </div>

        <nav aria-label="Plan du site" className="md:col-span-3 lg:col-span-2">
          <h2 className="kicker mb-5 text-white/50">Navigation</h2>
          <ul className="flex flex-col gap-3 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-white/80 transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-4 lg:col-span-3">
          <h2 className="kicker mb-5 text-white/50">Nos univers</h2>
          <ul className="flex flex-col gap-3 text-sm">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services#${service.slug}`} className="text-white/80 transition-colors hover:text-white">
                  {service.title} <span className="text-white/60">— {service.kicker.toLowerCase()}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-12 lg:col-span-3">
          <h2 className="kicker mb-5 text-white/50">Contact</h2>
          <ul className="flex flex-col gap-4 text-sm text-white/80">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <ContactLink kind="phone" className="-my-3 inline-flex min-h-11 items-center text-left transition-colors hover:text-white">
                {business.phone.display}
              </ContactLink>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <span>
                {business.locationLabel}
                <br />
                <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-white/60 underline-offset-2 hover:text-white hover:underline">
                  {business.plusCode}
                </a>
              </span>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden="true" />
              <span>
                {business.openingHours.published}
                <span className="block text-xs text-white/50">Horaires à confirmer</span>
              </span>
            </li>
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-white/50">
            Coordonnées publiques recensées, à confirmer par l’entreprise avant toute publication officielle.
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-3 py-6 text-xs text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            {demoNotice} Maquette réalisée sans validation de l’entreprise, {year}.
          </p>
          <p className="max-w-xl md:text-right">
            Biens, prix et visuels présentés à titre d’exemple. Images : rendus 3D conceptuels créés pour la démonstration.
          </p>
        </div>
      </div>
    </footer>
  )
}
