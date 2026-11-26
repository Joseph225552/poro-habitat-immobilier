'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { AnimatePresence, m } from 'motion/react'
import { ContactLink } from '@/components/contact/ContactLink'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { messages } from '@/lib/contact'

/** Bouton WhatsApp flottant, discret. Masqué sur mobile dans les fiches (barre d'action dédiée). */
export function WhatsAppFloat() {
  const pathname = usePathname()
  const onPropertyPage = /^\/biens\/[^/]+/.test(pathname)
  // Apparaît après un léger défilement pour ne pas masquer les actions du premier écran.
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <AnimatePresence>
    {visible ? (
    <m.div
      initial={{ opacity: 0, scale: 0.8, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 12 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6 ${onPropertyPage ? 'hidden lg:block' : ''}`}
      style={{ marginBottom: 'env(safe-area-inset-bottom)' }}
    >
      <ContactLink
        kind="whatsapp"
        message={messages.general}
        aria-label="Contacter l’agence sur WhatsApp"
        className="group flex h-14 items-center gap-2 rounded-full bg-whatsapp pr-5 pl-4 text-white shadow-[0_12px_32px_-10px_rgb(21_21_21/0.55)] transition-[transform,background-color] duration-300 hover:-translate-y-0.5 hover:bg-[#188647]"
      >
        <WhatsAppIcon className="size-6" />
        <span className="text-sm font-semibold">WhatsApp</span>
      </ContactLink>
    </m.div>
    ) : null}
    </AnimatePresence>
  )
}
