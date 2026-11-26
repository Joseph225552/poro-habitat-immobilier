import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/animations/Reveal'

const steps = [
  { title: 'Écouter', text: 'Comprendre votre projet, vos contraintes et votre budget avant toute proposition.' },
  { title: 'Rechercher', text: 'Identifier les biens ou les terrains qui correspondent réellement à votre besoin.' },
  { title: 'Visiter', text: 'Organiser les visites et répondre à vos questions sur place.' },
  { title: 'Accompagner', text: 'Suivre les étapes jusqu’à la conclusion, en toute transparence.' },
]

/** Approche professionnelle : démarche présentée sans promesse chiffrée. */
export function Approach() {
  return (
    <section aria-labelledby="approche-title" className="bg-white py-20 sm:py-28">
      <div className="container-site">
        <SectionHeading
          kicker="Approche"
          title={<span id="approche-title">Une démarche simple et lisible.</span>}
          intro="Une façon de travailler pensée pour donner de la visibilité à chaque étape de votre projet."
        />
        <ol className="mt-14 grid gap-px overflow-hidden rounded-3xl bg-line sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.08} className="flex flex-col gap-4 bg-white p-7 sm:p-8">
              <span className="font-display text-5xl font-bold text-line" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-xl font-semibold">
                <span className="sr-only">Étape {i + 1} : </span>
                {step.title}
              </h3>
              <p className="text-[0.95rem] leading-relaxed text-muted">{step.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
