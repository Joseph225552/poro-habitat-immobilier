'use client'

import { useRef } from 'react'
import { m, useScroll, useTransform } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Picture } from '@/components/ui/Picture'
import { ButtonLink } from '@/components/ui/Button'
import { Reveal } from '@/components/animations/Reveal'

/** Section photographique pleine largeur avec parallaxe discrète. */
export function LandFocus() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])
  return (
    <section ref={ref} aria-labelledby="terrains-title" className="relative isolate overflow-hidden py-24 sm:py-36">
      <m.div className="absolute inset-[-10%_0] -z-10" style={{ y }}>
        <Picture
          image={{ src: '/images/properties/terrain-residentiel-aerial', alt: 'Rendu 3D illustratif : parcelle bornée en latérite, vue du ciel' }}
          sizes="100vw"
          className="absolute inset-0"
        />
      </m.div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/80 via-ink/45 to-ink/5" />
      <div className="container-site">
        <Reveal className="max-w-xl rounded-3xl bg-white/95 p-7 shadow-[var(--shadow-lift)] backdrop-blur sm:p-10">
          <p className="kicker text-brand">Terrains à Korhogo</p>
          <h2 id="terrains-title" className="mt-4 text-3xl leading-tight font-semibold sm:text-4xl">
            Chaque projet commence par une parcelle bien choisie.
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            Achat ou vente de terrain : situation, accès, bornage et documents méritent d’être examinés avant toute décision.
            L’agence peut vous accompagner dans ces étapes.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/biens?type=terrain#resultats" icon={<ArrowRight className="size-4" aria-hidden="true" />}>
              Voir les terrains
            </ButtonLink>
            <ButtonLink href="/services#terrains" variant="outline">
              Le service terrains
            </ButtonLink>
          </div>
        </Reveal>
      </div>
      <p className="absolute right-4 bottom-4 text-[0.65rem] text-white/75 sm:right-8">Illustration conceptuelle 3D</p>
    </section>
  )
}
