import { CalendarCheck, Phone } from 'lucide-react'
import { ContactLink } from '@/components/contact/ContactLink'
import { ButtonLink, buttonClass } from '@/components/ui/Button'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { messages } from '@/lib/contact'
import { Reveal } from '@/components/animations/Reveal'

/** Appel à l'action final : appeler, écrire sur WhatsApp ou demander une visite. */
export function CtaBand({ title = 'Parlons de votre projet immobilier.' }: { title?: string }) {
  return (
    <section aria-labelledby="cta-title" className="container-site pb-20 sm:pb-28">
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-brand px-6 py-14 text-white sm:px-12 sm:py-20">
        <div aria-hidden="true" className="absolute -right-24 -bottom-24 size-96 rounded-full border-[48px] border-white/10" />
        <div aria-hidden="true" className="absolute -top-16 right-40 size-40 rounded-full border-[18px] border-white/10" />
        <div className="relative flex max-w-3xl flex-col gap-6">
          <p className="kicker text-white/75">Contact</p>
          <h2 id="cta-title" className="text-3xl leading-tight font-semibold sm:text-5xl">{title}</h2>
          <p className="max-w-xl text-white/85">
            Location, achat, terrain, gestion ou construction : expliquez votre besoin, l’agence vous répond.
          </p>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <ContactLink kind="whatsapp" message={messages.general} className={buttonClass('light', 'lg')}>
              <WhatsAppIcon className="size-5 text-whatsapp" />
              <span>Écrire sur WhatsApp</span>
            </ContactLink>
            <ContactLink kind="phone" className={buttonClass('ghost-light', 'lg')}>
              <Phone className="size-4" aria-hidden="true" />
              <span>Appeler l’agence</span>
            </ContactLink>
            <ButtonLink href="/contact?demande=visite#formulaire" variant="ghost-light" size="lg" icon={<CalendarCheck className="size-4" aria-hidden="true" />}>
              Demander une visite
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
