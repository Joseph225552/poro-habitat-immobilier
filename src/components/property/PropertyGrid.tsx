import type { Property } from '@/types'
import { PropertyCard } from './PropertyCard'

/** Grille statique (rendu serveur) : sert aussi de repli sans JavaScript. */
export function PropertyGrid({ items }: { items: Property[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {items.map((property, i) => (
        <li key={property.slug}>
          <PropertyCard property={property} priority={i < 2} />
        </li>
      ))}
    </ul>
  )
}
