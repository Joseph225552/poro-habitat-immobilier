'use client'

import { useEffect, useState } from 'react'
import { Phone, Search } from 'lucide-react'
import { mainNav } from '@/config/site'
import { business } from '@/config/business'
import { Logo } from './Logo'
import { NavLink } from '@/components/navigation/NavLink'
import { MobileMenu } from '@/components/navigation/MobileMenu'
import { ContactLink } from '@/components/contact/ContactLink'
import { buttonClass } from '@/components/ui/Button'
import Link from 'next/link'

/** En-tête « intelligent » : se masque en descendant, réapparaît en remontant. */
export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 8)
        setHidden(y > 320 && y > last + 4)
        if (y < last - 4 || y <= 320) setHidden(false)
        last = y
        ticking = false
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 transition-transform duration-500 ease-[var(--ease-premium)] ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
    >
      <div
        className={`border-b bg-white/92 backdrop-blur-xl transition-[box-shadow,border-color] duration-300 supports-[backdrop-filter]:bg-white/85 ${scrolled ? 'border-line shadow-[0_8px_30px_-20px_rgb(21_21_21/0.35)]' : 'border-transparent'}`}
      >
        <div className="container-site flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
          <div className="fade-in" style={{ animationDelay: '0.1s' }}>
            <Logo priority height={68} heightClass="h-[56px] sm:h-[60px] lg:h-[68px]" />
          </div>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-7 xl:gap-9">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <NavLink href={item.href} label={item.label} />
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ContactLink
              kind="phone"
              aria-label={`Appeler l’agence au ${business.phone.display}`}
              className="inline-flex size-12 items-center justify-center rounded-full border border-line text-ink transition-colors hover:border-ink/30 max-xl:hidden"
            >
              <Phone className="size-[1.1rem]" aria-hidden="true" />
            </ContactLink>
            <Link href="/biens" className={buttonClass('primary', 'md', 'max-sm:hidden')}>
              <Search className="size-4" aria-hidden="true" />
              <span>Trouver un bien</span>
            </Link>
            <MobileMenu />
          </div>
        </div>
      </div>
    </header>
  )
}
