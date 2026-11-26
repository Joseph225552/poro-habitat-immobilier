import type { Property, PropertyCategory, TransactionType } from '../types'

/**
 * Logique de recherche et de filtrage du catalogue (pure, testée unitairement).
 * Les critères sont sérialisés dans l'URL pour que les recherches soient partageables.
 */
export type SortKey = 'pertinence' | 'prix-asc' | 'prix-desc' | 'surface-desc'

export type PropertyFilters = {
  transaction: TransactionType | null
  category: PropertyCategory | null
  district: string | null
  minPrice: number | null
  maxPrice: number | null
  minBedrooms: number | null
  minArea: number | null
  sort: SortKey
}

export const emptyFilters: PropertyFilters = {
  transaction: null,
  category: null,
  district: null,
  minPrice: null,
  maxPrice: null,
  minBedrooms: null,
  minArea: null,
  sort: 'pertinence',
}

const CATEGORIES: PropertyCategory[] = ['maison', 'appartement', 'terrain', 'magasin', 'local-commercial']
const SORTS: SortKey[] = ['pertinence', 'prix-asc', 'prix-desc', 'surface-desc']

function toNumber(value: string | null): number | null {
  if (!value) return null
  const n = Number(value.replace(/\s/g, ''))
  return Number.isFinite(n) && n >= 0 ? n : null
}

/** Lit les filtres depuis les paramètres d'URL ; ignore toute valeur invalide. */
export function parseFilters(params: URLSearchParams): PropertyFilters {
  const transaction = params.get('transaction')
  const category = params.get('type')
  const sort = params.get('tri')
  return {
    transaction: transaction === 'vente' || transaction === 'location' ? transaction : null,
    category: CATEGORIES.includes(category as PropertyCategory) ? (category as PropertyCategory) : null,
    district: params.get('lieu') || null,
    minPrice: toNumber(params.get('min')),
    maxPrice: toNumber(params.get('max')),
    minBedrooms: toNumber(params.get('chambres')),
    minArea: toNumber(params.get('surface')),
    sort: SORTS.includes(sort as SortKey) ? (sort as SortKey) : 'pertinence',
  }
}

export function serializeFilters(filters: PropertyFilters): string {
  const params = new URLSearchParams()
  if (filters.transaction) params.set('transaction', filters.transaction)
  if (filters.category) params.set('type', filters.category)
  if (filters.district) params.set('lieu', filters.district)
  if (filters.minPrice !== null) params.set('min', String(filters.minPrice))
  if (filters.maxPrice !== null) params.set('max', String(filters.maxPrice))
  if (filters.minBedrooms !== null) params.set('chambres', String(filters.minBedrooms))
  if (filters.minArea !== null) params.set('surface', String(filters.minArea))
  if (filters.sort !== 'pertinence') params.set('tri', filters.sort)
  return params.toString()
}

/** Surface de référence : surface habitable/utile, sinon surface du terrain. */
export function referenceArea(property: Property): number | null {
  return property.area ?? property.landArea
}

export function matchesFilters(property: Property, f: PropertyFilters): boolean {
  const price = property.illustrativePrice.amount
  if (f.transaction && property.transactionType !== f.transaction) return false
  if (f.category && property.category !== f.category) return false
  if (f.district && property.location.district !== f.district) return false
  if (f.minPrice !== null && price < f.minPrice) return false
  if (f.maxPrice !== null && price > f.maxPrice) return false
  if (f.minBedrooms !== null && (property.bedrooms ?? 0) < f.minBedrooms) return false
  if (f.minArea !== null && (referenceArea(property) ?? 0) < f.minArea) return false
  return true
}

export function filterProperties(list: Property[], f: PropertyFilters): Property[] {
  const result = list.filter((item) => matchesFilters(item, f))
  switch (f.sort) {
    case 'prix-asc':
      return result.sort((a, b) => a.illustrativePrice.amount - b.illustrativePrice.amount)
    case 'prix-desc':
      return result.sort((a, b) => b.illustrativePrice.amount - a.illustrativePrice.amount)
    case 'surface-desc':
      return result.sort((a, b) => (referenceArea(b) ?? 0) - (referenceArea(a) ?? 0))
    default:
      return result
  }
}

/** Nombre de critères actifs (hors tri), pour le badge du bouton « Filtres ». */
export function activeFilterCount(f: PropertyFilters): number {
  return [f.transaction, f.category, f.district, f.minPrice, f.maxPrice, f.minBedrooms, f.minArea].filter(
    (v) => v !== null,
  ).length
}

export function listDistricts(list: Property[]): string[] {
  return [...new Set(list.map((item) => item.location.district))].sort((a, b) => a.localeCompare(b, 'fr'))
}

/** Paliers de budget proposés selon le type de transaction. */
export const budgetSteps: Record<TransactionType, number[]> = {
  vente: [5_000_000, 10_000_000, 25_000_000, 50_000_000, 100_000_000, 200_000_000],
  location: [50_000, 100_000, 200_000, 400_000, 800_000],
}
