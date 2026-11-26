import { Bath, BedDouble, LandPlot, Ruler } from 'lucide-react'
import type { Property } from '@/types'
import { formatArea } from '@/lib/format'

/** Caractéristiques clés, affichées uniquement lorsqu'elles sont renseignées. */
export function PropertyFacts({ property, className = '' }: { property: Property; className?: string }) {
  const facts = [
    property.bedrooms !== null && { icon: BedDouble, label: `${property.bedrooms} ch.`, title: `${property.bedrooms} chambres` },
    property.bathrooms !== null && { icon: Bath, label: `${property.bathrooms} s. d’eau`, title: `${property.bathrooms} salles d’eau` },
    property.area !== null && { icon: Ruler, label: formatArea(property.area), title: `Surface ${formatArea(property.area)}` },
    property.area === null && property.landArea !== null && { icon: LandPlot, label: formatArea(property.landArea), title: `Terrain ${formatArea(property.landArea)}` },
  ].filter(Boolean) as { icon: typeof Bath; label: string; title: string }[]
  if (!facts.length) return null
  return (
    <ul className={`flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.8rem] text-anthracite ${className}`}>
      {facts.map(({ icon: Icon, label, title }) => (
        <li key={title} className="inline-flex items-center gap-1.5" title={title}>
          <Icon className="size-4 text-grey" aria-hidden="true" />
          <span>{label}</span>
          <span className="sr-only">({title})</span>
        </li>
      ))}
    </ul>
  )
}
