import type { Service } from '@/types'
import { PlanVilla } from './PlanVilla'
import { PlanLotissement } from './PlanLotissement'
import { DevisSheet } from './DevisSheet'

/** Affiche l'illustration vectorielle associée à un univers. */
export function Illustration({ name, className }: { name: NonNullable<Service['illustration']>; className?: string }) {
  if (name === 'plan-villa') return <PlanVilla className={className} />
  if (name === 'plan-lotissement') return <PlanLotissement className={className} />
  return <DevisSheet className={className} />
}
