'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, m } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { services } from '@/data/services'
import { Picture } from '@/components/ui/Picture'
import { SectionHeading } from '@/components/ui/SectionHeading'

/** Liste éditoriale des services ; l'image associée change au survol ou au focus. */
export function ServicesShowcase() {
  const [active, setActive] = useState(0)
  const current = services[active]
  return (
    <section aria-labelledby="services-title" className="container-site py-20 sm:py-28">
      <SectionHeading
        kicker="Nos services"
        title={<span id="services-title">Cinq univers, de l’immobilier au chantier.</span>}
        intro="Immobilier, foncier, gestion, construction, études et projets : une entreprise qui ne se limite pas à un catalogue de maisons."
      />
      <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <ol className="flex flex-col lg:col-span-6">
          {services.map((service, i) => (
            <li key={service.slug} className="border-t border-line last:border-b">
              <Link
                href={`/services#${service.slug}`}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex items-center gap-5 py-6 sm:gap-8"
              >
                <span className={`font-display text-sm font-semibold tabular-nums transition-colors ${active === i ? 'text-brand' : 'text-muted'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex flex-1 flex-col gap-1">
                  <span className={`font-display text-xl font-semibold transition-colors sm:text-2xl ${active === i ? 'text-ink' : 'text-anthracite/80'}`}>
                    {service.title}
                  </span>
                  <span className="text-sm leading-relaxed text-muted">{service.summary}</span>
                </span>
                <ArrowUpRight
                  className={`size-5 shrink-0 transition-all duration-300 ${active === i ? 'translate-x-0 text-brand opacity-100' : '-translate-x-2 text-grey opacity-60'}`}
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ol>
        <div className="relative hidden lg:col-span-6 lg:block">
          <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-3xl bg-line">
            <AnimatePresence mode="popLayout" initial={false}>
              <m.div
                key={current.slug}
                className="absolute inset-0"
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <Picture image={current.image} sizes="45vw" className="absolute inset-0" />
              </m.div>
            </AnimatePresence>
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <p className="kicker text-white/70">{current.kicker}</p>
              <p className="mt-2 font-display text-2xl font-semibold">{current.shortTitle}</p>
              <p className="mt-3 text-[0.7rem] text-white/60">{current.image.src.includes('/plans/') ? 'Plan illustratif' : 'Illustration conceptuelle 3D'}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
