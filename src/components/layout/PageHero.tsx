import type { ReactNode } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import type { ImageAsset } from '@/types'
import { Picture } from '@/components/ui/Picture'

type Crumb = { href?: string; label: string }

type Props = {
  kicker: string
  title: ReactNode
  intro?: ReactNode
  crumbs: Crumb[]
  image?: ImageAsset
  imageCaption?: string
  children?: ReactNode
}

/** En-tête des pages intérieures : fil d'Ariane, titre éditorial et visuel optionnel. */
export function PageHero({ kicker, title, intro, crumbs, image, imageCaption, children }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-paper">
      <div className="container-site pt-8 pb-14 sm:pt-10 sm:pb-20">
        <nav aria-label="Fil d’Ariane">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs text-muted">
            {crumbs.map((crumb, i) => (
              <li key={crumb.label} className="flex items-center gap-1.5">
                {i > 0 ? <ChevronRight className="size-3.5 text-grey" aria-hidden="true" /> : null}
                {crumb.href ? (
                  <Link href={crumb.href} className="-my-3 inline-flex min-h-11 items-center transition-colors hover:text-ink">{crumb.label}</Link>
                ) : (
                  <span aria-current="page" className="text-ink">{crumb.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className={`mt-10 grid gap-10 ${image ? 'lg:grid-cols-12 lg:items-end' : ''}`}>
          <div className={`rise ${image ? 'lg:col-span-6' : 'max-w-4xl'}`}>
            <p className="kicker flex items-center gap-3 text-brand">
              <span aria-hidden="true" className="h-px w-8 bg-current" />
              {kicker}
            </p>
            <h1 className="mt-5 text-[2.3rem] leading-[1.05] font-bold tracking-[-0.03em] sm:text-6xl">{title}</h1>
            {intro ? <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{intro}</p> : null}
            {children}
          </div>
          {image ? (
            <div className="rise lg:col-span-6" style={{ animationDelay: '0.12s' }}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-line">
                <Picture image={image} sizes="(min-width: 1024px) 45vw, 92vw" priority className="absolute inset-0" />
                {imageCaption ? <span className="demo-tag absolute bottom-3 left-3">{imageCaption}</span> : null}
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
