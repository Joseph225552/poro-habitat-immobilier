import { VillaExperience } from '@/components/three/VillaExperience'
import { Reveal } from '@/components/animations/Reveal'

const points = [
  { title: 'Explorer', text: 'Faites pivoter la villa et approchez-vous des volumes.' },
  { title: 'Changer de point de vue', text: 'Façade, jardin, terrasse ou vue aérienne en un geste.' },
  { title: 'Léger par conception', text: 'Le modèle n’est chargé qu’à la demande et s’adapte à l’appareil.' },
]

/** Section immersive : découverte d'une villa illustrative en 3D. */
export function Experience3D() {
  return (
    <section aria-labelledby="experience-title" className="relative overflow-hidden bg-ink py-20 text-white sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-brand/25 blur-[140px]" />
      <div className="container-site relative grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <Reveal className="flex flex-col gap-6 lg:col-span-4">
          <p className="kicker flex items-center gap-3 text-white/70">
            <span aria-hidden="true" className="h-px w-8 bg-brand" />
            Expérience 3D
          </p>
          <h2 id="experience-title" className="text-[2rem] leading-[1.1] font-semibold sm:text-5xl">
            L’immobilier en nouvelle dimension.
          </h2>
          <p className="text-base leading-relaxed text-white/75 sm:text-lg">
            Une villa contemporaine illustrative à découvrir sous tous les angles : un aperçu de la manière dont un bien
            pourrait être présenté demain.
          </p>
          <ul className="flex flex-col gap-5 border-t border-white/10 pt-6">
            {points.map((point) => (
              <li key={point.title}>
                <p className="font-display font-semibold">{point.title}</p>
                <p className="mt-1 text-sm text-white/65">{point.text}</p>
              </li>
            ))}
          </ul>
          <p className="text-xs text-white/55">Modèle 3D conceptuel : il ne représente pas un bien proposé par l’agence.</p>
        </Reveal>
        <Reveal delay={0.1} className="lg:col-span-8">
          <VillaExperience />
        </Reveal>
      </div>
    </section>
  )
}
