import Link from 'next/link'
import { CalendarCheck, Phone } from 'lucide-react'
import type { Property } from '@/types'
import { ContactLink } from '@/components/contact/ContactLink'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { buttonClass } from '@/components/ui/Button'
import { contactFormUrl, messages } from '@/lib/contact'
import { formatPrice } from '@/lib/format'

/** Bloc de contact d'une fiche (colonne latérale sur ordinateur). */
export function PropertyContact({ property }: { property: Property }) {
  return (
    <div className="rounded-3xl bg-white p-6 shadow-[var(--shadow-lift)] sm:p-7">
      <p className="text-[0.7rem] font-semibold tracking-wide text-muted uppercase">Prix indicatif fictif</p>
      <p className="mt-1 font-display text-3xl font-bold">{formatPrice(property)}</p>
      <p className="mt-1 text-sm text-muted">{property.transactionType === 'vente' ? 'Vente' : 'Location'} · exemple de démonstration</p>
      <div className="mt-6 flex flex-col gap-3">
        <ContactLink kind="whatsapp" message={messages.property(property)} className={buttonClass('primary', 'lg', 'w-full')}>
          <WhatsAppIcon className="size-5" />
          <span>Écrire sur WhatsApp</span>
        </ContactLink>
        <ContactLink kind="phone" className={buttonClass('dark', 'lg', 'w-full')}>
          <Phone className="size-4" aria-hidden="true" />
          <span>Appeler l’agence</span>
        </ContactLink>
        <Link href={contactFormUrl({ type: 'visite', bien: property.slug })} className={buttonClass('outline', 'lg', 'w-full')}>
          <CalendarCheck className="size-4" aria-hidden="true" />
          <span>Demander une visite</span>
        </Link>
      </div>
      <p className="mt-5 text-xs leading-relaxed text-muted">
        Le message WhatsApp est prérempli avec la référence du bien ; il n’est jamais envoyé sans votre action.
      </p>
    </div>
  )
}

/** Barre d'action fixe en bas d'écran sur mobile. */
export function PropertyMobileBar({ property }: { property: Property }) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-3 pt-3 backdrop-blur-lg lg:hidden"
      style={{ paddingBottom: 'max(0.75rem, env(safe-area-inset-bottom))' }}
    >
      <div className="mx-auto grid max-w-lg grid-cols-[1fr_auto_auto] gap-2">
        <ContactLink kind="whatsapp" message={messages.property(property)} className={buttonClass('primary', 'md', 'w-full !px-3')}>
          <WhatsAppIcon className="size-4" />
          <span>WhatsApp</span>
        </ContactLink>
        <ContactLink kind="phone" aria-label="Appeler l’agence" className={buttonClass('dark', 'md', '!px-4')}>
          <Phone className="size-4" aria-hidden="true" />
        </ContactLink>
        <Link href={contactFormUrl({ type: 'visite', bien: property.slug })} className={buttonClass('outline', 'md', '!px-4')}>
          <CalendarCheck className="size-4" aria-hidden="true" />
          <span>Visite</span>
        </Link>
      </div>
    </div>
  )
}
