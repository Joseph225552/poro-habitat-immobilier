'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, m } from 'motion/react'
import { ArrowUpRight, Menu, Phone, Search, X } from 'lucide-react'
import { mainNav } from '@/config/site'
import { business, demoNotice } from '@/config/business'
import { isActive } from './NavLink'
import { ContactLink } from '@/components/contact/ContactLink'
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon'
import { buttonClass } from '@/components/ui/Button'
import { messages } from '@/lib/contact'

/** Panneau de navigation mobile : piège du focus, fermeture par Échap, défilement bloqué. */
export function MobileMenu() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const panel = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusables = () =>
      Array.from(panel.current?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? [])
    focusables()[0]?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key !== 'Tab') return
      const items = focusables()
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    const triggerEl = trigger.current
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
      triggerEl?.focus()
    }
  }, [open])

  return (
    <>
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="menu-mobile"
        className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-ink/30 lg:hidden"
      >
        <Menu className="size-5" aria-hidden="true" />
        <span className="sr-only">Ouvrir le menu</span>
      </button>

      <AnimatePresence>
        {open ? (
          <div className="fixed inset-0 z-[60] lg:hidden" id="menu-mobile" role="dialog" aria-modal="true" aria-label="Menu principal">
            <m.div
              className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />
            <m.div
              ref={panel}
              className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col overflow-y-auto bg-white"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex h-[4.5rem] items-center justify-between border-b border-line px-5">
                <p className="kicker text-muted">Menu</p>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex size-12 items-center justify-center rounded-full border border-line"
                >
                  <X className="size-5" aria-hidden="true" />
                  <span className="sr-only">Fermer le menu</span>
                </button>
              </div>
              <nav aria-label="Navigation mobile" className="px-5 py-6">
                <ul className="flex flex-col">
                  {mainNav.map((item, i) => {
                    const active = isActive(pathname, item.href)
                    return (
                      <m.li
                        key={item.href}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.12 + i * 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="border-b border-line"
                      >
                        <Link
                          href={item.href}
                          onClick={() => setOpen(false)}
                          aria-current={active ? 'page' : undefined}
                          className="flex min-h-16 items-center justify-between gap-4 py-3 font-display text-2xl font-semibold"
                        >
                          <span className={active ? 'text-brand' : 'text-ink'}>{item.label}</span>
                          <ArrowUpRight className={`size-5 ${active ? 'text-brand' : 'text-grey'}`} aria-hidden="true" />
                        </Link>
                      </m.li>
                    )
                  })}
                </ul>
              </nav>
              <div className="mt-auto flex flex-col gap-3 border-t border-line bg-paper px-5 py-6">
                <Link href="/biens" onClick={() => setOpen(false)} className={buttonClass('primary', 'lg', 'w-full')}>
                  <Search className="size-4" aria-hidden="true" />
                  <span>Trouver un bien</span>
                </Link>
                <div className="grid grid-cols-2 gap-3">
                  <ContactLink kind="whatsapp" message={messages.general} className={buttonClass('dark', 'md', 'w-full')}>
                    <WhatsAppIcon className="size-4" />
                    <span>WhatsApp</span>
                  </ContactLink>
                  <ContactLink kind="phone" className={buttonClass('outline', 'md', 'w-full')}>
                    <Phone className="size-4" aria-hidden="true" />
                    <span>Appeler</span>
                  </ContactLink>
                </div>
                <p className="pt-2 text-center text-xs text-muted">{business.locationLabel}</p>
                <p className="text-center text-[0.7rem] leading-snug text-muted">{demoNotice}</p>
              </div>
            </m.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
