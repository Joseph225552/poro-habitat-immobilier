import { ArrowRight } from 'lucide-react'
import { ButtonLink } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <section className="container-site flex min-h-[60vh] flex-col items-start justify-center gap-6 py-24">
      <p className="kicker text-brand">Erreur 404</p>
      <h1 className="text-4xl font-bold sm:text-6xl">Cette page est introuvable.</h1>
      <p className="max-w-xl text-lg text-muted">Le lien est peut-être erroné ou la page a été déplacée.</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/" icon={<ArrowRight className="size-4" aria-hidden="true" />}>Retour à l’accueil</ButtonLink>
        <ButtonLink href="/biens" variant="outline">Voir les biens</ButtonLink>
      </div>
    </section>
  )
}
