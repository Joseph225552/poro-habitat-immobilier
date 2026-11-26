/* eslint-disable @next/next/no-img-element -- export statique : les variantes WebP sont pré-générées
   (scripts/render) et servies via srcset ; next/image n'apporterait pas d'optimisation supplémentaire. */
import type { ImageAsset } from '@/types'

export const DEFAULT_WIDTHS = [480, 828, 1280, 1920] as const

type Props = {
  image: ImageAsset
  /** Attribut `sizes` : largeur affichée selon l'écran. */
  sizes: string
  priority?: boolean
  className?: string
  imgClassName?: string
}

export function srcFor(image: ImageAsset, width: number) {
  return `${image.src}-${width}.webp`
}

export function srcSetFor(image: ImageAsset) {
  const widths = image.widths ?? DEFAULT_WIDTHS
  return widths.map((w) => `${srcFor(image, w)} ${w}w`).join(', ')
}

/** Image responsive : srcset WebP, dimensions intrinsèques (aucun décalage de mise en page), lazy loading. */
export function Picture({ image, sizes, priority = false, className, imgClassName }: Props) {
  const widths = image.widths ?? DEFAULT_WIDTHS
  const largest = widths[widths.length - 1]
  const ratio = image.ratio ?? 16 / 9
  return (
    <div className={className}>
      <img
        src={srcFor(image, widths[Math.min(2, widths.length - 1)])}
        srcSet={srcSetFor(image)}
        sizes={sizes}
        alt={image.alt}
        width={largest}
        height={Math.round(largest / ratio)}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        className={imgClassName ?? 'h-full w-full object-cover'}
      />
    </div>
  )
}
