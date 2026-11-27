import { Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { business } from '@/config/business'
import { ContactLink } from './ContactLink'

/**
 * Coordonnées publiques retrouvées. Chaque information non confirmée est signalée comme telle.
 */
export function BusinessDetails({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const dark = tone === 'dark'
  const muted = dark ? 'text-white/70' : 'text-muted'
  const term = `kicker flex items-center gap-3 ${muted}`
  const icon = 'size-5 shrink-0 text-brand'
  return (
    <dl className="flex flex-col gap-6 text-[0.95rem]">
      <div>
        <dt className={term}>
          <Phone className={icon} aria-hidden="true" />
          Téléphone publié
        </dt>
        <dd className="mt-1 pl-8">
          <ContactLink kind="phone" className="-my-3 inline-flex min-h-11 items-center font-semibold hover:underline">{business.phone.display}</ContactLink>
        </dd>
      </div>
      <div>
        <dt className={term}>
          <MapPin className={icon} aria-hidden="true" />
          Localisation
        </dt>
        <dd className="mt-1 pl-8 font-semibold">{business.locationLabel}</dd>
        <dd className={`mt-1 pl-8 text-sm ${muted}`}>
          Adresse cartographique référencée : <span className="font-medium">{business.plusCode}</span>
        </dd>
        <dd className="mt-2 pl-8">
          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors ${dark ? 'border-white/25 hover:bg-white/10' : 'border-line bg-white hover:border-ink/30'}`}
          >
            <Navigation className="size-4 text-brand" aria-hidden="true" />
            Ouvrir dans Google Maps
            <span className="sr-only">(nouvel onglet)</span>
          </a>
        </dd>
      </div>
      <div>
        <dt className={term}>
          <Clock className={icon} aria-hidden="true" />
          Horaires indicatifs
        </dt>
        <dd className="mt-1 pl-8 font-semibold">{business.openingHours.published}</dd>
        <dd className={`mt-1 pl-8 text-sm ${muted}`}>{business.openingHours.caveat}</dd>
      </div>
    </dl>
  )
}
