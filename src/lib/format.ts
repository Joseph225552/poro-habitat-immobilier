import type { Property, PropertyCategory, TransactionType } from '../types'

const nf = new Intl.NumberFormat('fr-FR')

/** Formate un montant en francs CFA avec espaces fines insécables. */
export function formatFcfa(amount: number): string {
  return `${nf.format(amount).replace(/ | /g, ' ')} FCFA`
}

export function formatPrice(property: Pick<Property, 'illustrativePrice'>): string {
  const { amount, period } = property.illustrativePrice
  return period ? `${formatFcfa(amount)} / ${period}` : formatFcfa(amount)
}

/** Format court pour les listes déroulantes de budget (ex. « 25 M », « 150 000 »). */
export function formatBudget(amount: number): string {
  if (amount >= 1_000_000) return `${nf.format(amount / 1_000_000)} M FCFA`
  return formatFcfa(amount)
}

export function formatArea(m2: number): string {
  return `${nf.format(m2)} m²`
}

export const categoryLabels: Record<PropertyCategory, { singular: string; plural: string }> = {
  maison: { singular: 'Maison', plural: 'Maisons' },
  appartement: { singular: 'Appartement', plural: 'Appartements' },
  terrain: { singular: 'Terrain', plural: 'Terrains' },
  magasin: { singular: 'Magasin', plural: 'Magasins' },
  'local-commercial': { singular: 'Local commercial', plural: 'Locaux commerciaux' },
}

export const transactionLabels: Record<TransactionType, { noun: string; verb: string }> = {
  vente: { noun: 'Vente', verb: 'Acheter' },
  location: { noun: 'Location', verb: 'Louer' },
}
