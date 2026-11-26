import { test } from 'node:test'
import assert from 'node:assert/strict'
import { properties } from '../../src/data/properties.ts'
import {
  activeFilterCount,
  emptyFilters,
  filterProperties,
  listDistricts,
  parseFilters,
  serializeFilters,
} from '../../src/lib/property-filters.ts'

test('sans filtre, tous les biens sont retournés', () => {
  assert.equal(filterProperties(properties, emptyFilters).length, properties.length)
})

test('le catalogue contient entre 8 et 12 biens, tous illustratifs', () => {
  assert.ok(properties.length >= 8 && properties.length <= 12)
  for (const p of properties) {
    assert.equal(p.isIllustrative, true)
    assert.equal(p.status, 'demonstration')
    assert.ok(p.images.length >= 1)
  }
})

test('les slugs et identifiants sont uniques', () => {
  assert.equal(new Set(properties.map((p) => p.slug)).size, properties.length)
  assert.equal(new Set(properties.map((p) => p.id)).size, properties.length)
})

test('filtre par transaction et par type', () => {
  const result = filterProperties(properties, { ...emptyFilters, transaction: 'location', category: 'maison' })
  assert.ok(result.length > 0)
  assert.ok(result.every((p) => p.transactionType === 'location' && p.category === 'maison'))
})

test('filtre par budget (bornes incluses)', () => {
  const result = filterProperties(properties, { ...emptyFilters, minPrice: 9_000_000, maxPrice: 15_000_000 })
  assert.ok(result.length > 0)
  assert.ok(result.every((p) => p.illustrativePrice.amount >= 9_000_000 && p.illustrativePrice.amount <= 15_000_000))
})

test('filtre par chambres et surface', () => {
  const result = filterProperties(properties, { ...emptyFilters, minBedrooms: 4, minArea: 200 })
  assert.ok(result.every((p) => (p.bedrooms ?? 0) >= 4))
  assert.ok(result.length > 0)
})

test('critères impossibles : aucun résultat', () => {
  assert.equal(filterProperties(properties, { ...emptyFilters, category: 'terrain', minBedrooms: 2 }).length, 0)
})

test('tri par prix croissant et décroissant', () => {
  const asc = filterProperties(properties, { ...emptyFilters, sort: 'prix-asc' }).map((p) => p.illustrativePrice.amount)
  assert.deepEqual(asc, [...asc].sort((a, b) => a - b))
  const desc = filterProperties(properties, { ...emptyFilters, sort: 'prix-desc' }).map((p) => p.illustrativePrice.amount)
  assert.deepEqual(desc, [...desc].sort((a, b) => b - a))
})

test('aller-retour URL ↔ filtres, valeurs invalides ignorées', () => {
  const f = { ...emptyFilters, transaction: 'vente' as const, category: 'terrain' as const, district: 'Koko', minPrice: 1000, sort: 'prix-desc' as const }
  assert.deepEqual(parseFilters(new URLSearchParams(serializeFilters(f))), f)
  const bad = parseFilters(new URLSearchParams('transaction=troc&type=chateau&min=-5&tri=hasard'))
  assert.deepEqual(bad, emptyFilters)
  assert.equal(activeFilterCount(f), 4)
})

test('liste des quartiers unique et triée', () => {
  const d = listDistricts(properties)
  assert.equal(new Set(d).size, d.length)
  assert.deepEqual(d, [...d].sort((a, b) => a.localeCompare(b, 'fr')))
})
