import { Reveal } from '@/components/animations/Reveal'
import { Picture } from '@/components/ui/Picture'
import { PlanVilla } from '@/components/illustrations/PlanVilla'
import { DevisSheet } from '@/components/illustrations/DevisSheet'

const steps = [
  { n: '01', title: 'Foncier', text: 'Identifier et sécuriser le terrain : situation, accès, bornage, documents.', visual: 'land' },
  { n: '02', title: 'Plans', text: 'Traduire le projet en plans : volumes, pièces, orientation, extérieurs.', visual: 'plan' },
  { n: '03', title: 'Devis', text: 'Estimer les travaux et préparer un dossier clair avant de s’engager.', visual: 'devis' },
  { n: '04', title: 'Chantier', text: 'Construire ou réhabiliter, avec un suivi de projet à chaque étape.', visual: 'site' },
  { n: '05', title: 'Valorisation', text: 'Habiter, louer, vendre ou confier la gestion du bien réalisé.', visual: 'villa' },
] as const

function Visual({ kind }: { kind: (typeof steps)[number]['visual'] }) {
  if (kind === 'plan') return <PlanVilla slice className="absolute inset-0 h-full w-full" />
  if (kind === 'devis')
    return (
      <div className="flex h-full w-full items-center justify-center bg-[#efece6] p-4">
        <DevisSheet className="h-full w-auto" />
      </div>
    )
  const map = {
    land: { src: '/images/properties/terrain-residentiel-aerial', alt: 'Rendu 3D illustratif : parcelle bornée' },
    site: { src: '/images/services/construction', alt: 'Rendu 3D illustratif : chantier de construction' },
    villa: { src: '/images/architecture/villa-hero', alt: 'Rendu 3D illustratif : villa achevée' },
  } as const
  return <Picture image={map[kind]} sizes="(min-width: 1024px) 20vw, 80vw" className="absolute inset-0" />
}

/** Section éditoriale : le parcours d'un projet, du terrain à la valorisation du bien. */
export function ProjectJourney({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const dark = tone === 'dark'
  return (
    <section aria-labelledby="parcours-title" className={`relative overflow-hidden py-20 sm:py-28 ${dark ? 'bg-ink text-white' : 'bg-white'}`}>
      {dark ? <div aria-hidden="true" className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-brand/25 blur-[140px]" /> : null}
      <div className="container-site relative">
        <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className={`kicker flex items-center gap-3 ${dark ? 'text-white/70' : 'text-brand'}`}>
              <span aria-hidden="true" className="h-px w-8 bg-brand" />
              De l’étude au chantier
            </p>
            <h2 id="parcours-title" className="mt-4 text-[2rem] leading-[1.08] font-semibold sm:text-5xl">
              Un même interlocuteur pour relier le terrain, le projet et le bien.
            </h2>
          </div>
          <p className={`text-base leading-relaxed lg:col-span-5 ${dark ? 'text-white/70' : 'text-muted'}`}>
            Les domaines recensés pour l’agence couvrent plusieurs étapes d’un projet immobilier. Leur articulation concrète,
            et la part assurée par d’autres intervenants, sont à préciser avec l’entreprise.
          </p>
        </Reveal>
        <ol className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:-mx-8 md:px-8 lg:mx-0 lg:grid lg:grid-cols-5 lg:overflow-visible lg:px-0">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.n} delay={i * 0.07} className="w-[72vw] max-w-xs shrink-0 snap-start lg:w-auto lg:max-w-none">
              <div className={`relative aspect-[4/5] overflow-hidden rounded-2xl ${dark ? 'bg-anthracite' : 'bg-line'}`}>
                <Visual kind={step.visual} />
                <span className="absolute top-3 left-3 rounded-full bg-ink/75 px-2.5 py-1 font-display text-xs font-bold text-white backdrop-blur">{step.n}</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
              <p className={`mt-2 text-sm leading-relaxed ${dark ? 'text-white/65' : 'text-muted'}`}>{step.text}</p>
            </Reveal>
          ))}
        </ol>
        <p className={`mt-8 text-xs ${dark ? 'text-white/50' : 'text-muted'}`}>Visuels : rendus 3D et plans illustratifs, sans lien avec des réalisations de l’entreprise.</p>
      </div>
    </section>
  )
}
