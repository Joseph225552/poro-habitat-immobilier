import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'
import { HeroMedia } from './HeroMedia'

const delay = (s: number) => ({ animationDelay: `${s}s` })

/**
 * Hero cinématique : fond (mouvement lent de l'image) → titre → actions → indicateur de défilement.
 * Séquence en CSS pour que le contenu s'affiche immédiatement, même avant le chargement de JavaScript.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate flex h-[calc(100svh-6.5rem)] max-h-[64rem] min-h-[38rem] items-end overflow-hidden bg-ink text-white lg:h-[calc(100svh-7rem)]">
      <div className="absolute inset-0 -z-10">
        <HeroMedia />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-ink/10" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/55 via-ink/10 to-transparent" />
      </div>

      <div className="container-site relative pb-32 sm:pb-36 lg:pb-40">
        <div className="max-w-4xl">
          <p className="rise kicker mb-5 flex items-center gap-3 text-white/85" style={delay(0.2)}>
            <span aria-hidden="true" className="h-px w-10 bg-brand" />
            Poro Habitat Immobilier — Korhogo
          </p>
          <h1 id="hero-title" className="font-display text-[2.35rem] leading-[1.04] font-bold tracking-[-0.03em] sm:text-6xl lg:text-[5.2rem]">
            {['Trouvez le lieu', 'qui donne vie', 'à vos projets.'].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <span className="line-up block" style={delay(0.3 + i * 0.12)}>
                  {line}
                </span>
              </span>
            ))}
          </h1>
          <p className="rise mt-6 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg" style={delay(0.75)}>
            Découvrez une nouvelle manière de rechercher, louer, acquérir et valoriser vos biens immobiliers.
          </p>
          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={delay(0.9)}>
            <ButtonLink href="/biens" size="lg" icon={<ArrowRight className="size-4" aria-hidden="true" />}>
              Explorer les biens
            </ButtonLink>
            <ButtonLink href="/services" size="lg" variant="ghost-light">
              Découvrir nos services
            </ButtonLink>
          </div>
        </div>
      </div>

      <a
        href="#recherche"
        className="fade-in absolute bottom-24 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.65rem] font-semibold tracking-[0.25em] text-white/75 uppercase md:flex lg:bottom-28"
        style={delay(1.3)}
      >
        Défiler
        <span aria-hidden="true" className="relative h-12 w-px overflow-hidden bg-white/25">
          <span className="scroll-cue-line absolute inset-x-0 top-0 h-1/2 bg-white" />
        </span>
      </a>

      <p className="absolute top-4 right-4 z-10 max-w-[13rem] text-right text-[0.65rem] leading-snug text-white/75 sm:right-8 sm:max-w-none">
        Illustration 3D conceptuelle — ne représente pas un bien de l’agence
      </p>
    </section>
  )
}
