/* eslint-disable @next/next/no-img-element -- logo matriciel servi tel quel (export statique). */
import Link from 'next/link'
import { brandLogo } from '@/config/brand'

type Props = {
  className?: string
  height?: number
  /** Classes de hauteur responsive (ex. « h-[60px] lg:h-[68px] »), prioritaires sur `height`. */
  heightClass?: string
  priority?: boolean
  linked?: boolean
}

/** Logo officiel, affiché sans filtre ni déformation (hauteur fixée, largeur proportionnelle). */
export function Logo({ className = '', height = 56, heightClass, priority = false, linked = true }: Props) {
  const width = Math.round((brandLogo.width / brandLogo.height) * height)
  const img = (
    <img
      src={brandLogo.src}
      alt={brandLogo.alt}
      width={width}
      height={height}
      style={heightClass ? undefined : { height, width }}
      loading={priority ? 'eager' : 'lazy'}
      className={`block max-w-none select-none ${heightClass ? `${heightClass} w-auto` : ''}`}
    />
  )
  if (!linked) return <span className={className}>{img}</span>
  return (
    <Link href="/" className={`inline-flex shrink-0 rounded-md ${className}`} aria-label="Poro Habitat Immobilier — accueil">
      {img}
    </Link>
  )
}
