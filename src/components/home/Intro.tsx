import { business } from '@/config/business'
import { Reveal } from '@/components/animations/Reveal'

/** Bloc éditorial d'introduction : présentation neutre des activités recensées. */
export function Intro() {
  return (
    <section aria-labelledby="intro-title" className="container-site py-20 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          <p className="kicker mb-6 flex items-center gap-3 text-brand">
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            L’agence
          </p>
          <h2 id="intro-title" className="text-[2rem] leading-[1.1] font-semibold sm:text-5xl lg:text-[3.6rem]">
            L’immobilier à Korhogo, abordé avec <span className="text-brand">méthode</span>, clarté et proximité.
          </h2>
        </Reveal>
        <Reveal delay={0.15} className="flex flex-col gap-8 lg:col-span-5 lg:pt-14">
          <p className="text-lg leading-relaxed text-muted">
            {business.name} intervient dans la région du {business.region} dans plusieurs domaines liés à l’immobilier, au
            foncier et aux projets de construction : location, vente, terrains, gestion, construction et génie civil, études,
            plans et devis.
          </p>
          <ul className="grid grid-cols-1 gap-x-6 gap-y-4 text-[0.95rem] text-anthracite sm:grid-cols-2">
            {business.activityGroups.map((group) => (
              <li key={group.id} className="flex items-start gap-3">
                <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rotate-45 bg-brand" />
                <span>
                  <span className="block font-semibold text-ink">{group.title}</span>
                  <span className="text-sm text-muted">{group.items.slice(0, 3).join(' · ')}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="text-xs text-muted">Domaines issus d’informations publiques, à confirmer par l’entreprise.</p>
        </Reveal>
      </div>
    </section>
  )
}
