'use client'

import { useMemo, useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import { Search } from 'lucide-react'
import { properties } from '@/data/properties'
import {
  budgetSteps,
  emptyFilters,
  filterProperties,
  listDistricts,
  serializeFilters,
  type PropertyFilters,
} from '@/lib/property-filters'
import { formatBudget } from '@/lib/format'
import type { PropertyCategory, TransactionType } from '@/types'

const searchTypes: { value: PropertyCategory; label: string }[] = [
  { value: 'maison', label: 'Maison' },
  { value: 'appartement', label: 'Appartement' },
  { value: 'terrain', label: 'Terrain' },
  { value: 'magasin', label: 'Magasin' },
  { value: 'local-commercial', label: 'Local commercial' },
]

const districts = listDistricts(properties)

/**
 * Moteur de recherche de l'accueil. Fonctionne aussi sans JavaScript
 * (formulaire GET vers /biens) ; avec JavaScript, il affiche le nombre de résultats en direct.
 */
export function HeroSearch() {
  const router = useRouter()
  const [transaction, setTransaction] = useState<TransactionType>('vente')
  const [category, setCategory] = useState<PropertyCategory | ''>('')
  const [district, setDistrict] = useState('')
  const [min, setMin] = useState('')
  const [max, setMax] = useState('')

  const filters: PropertyFilters = useMemo(
    () => ({
      ...emptyFilters,
      transaction,
      category: category || null,
      district: district || null,
      minPrice: min ? Number(min) : null,
      maxPrice: max ? Number(max) : null,
    }),
    [transaction, category, district, min, max],
  )
  const count = useMemo(() => filterProperties(properties, filters).length, [filters])
  const steps = budgetSteps[transaction]

  const onTransaction = (value: TransactionType) => {
    setTransaction(value)
    setMin('')
    setMax('')
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    router.push(`/biens?${serializeFilters(filters)}#resultats`)
  }

  return (
    <form
      action="/biens"
      method="get"
      onSubmit={onSubmit}
      role="search"
      aria-label="Rechercher un bien"
      className="relative z-10 rounded-3xl bg-white p-4 shadow-[var(--shadow-lift)] sm:p-6 lg:p-7"
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:gap-4">
        <fieldset className="lg:w-56 lg:shrink-0">
          <legend className="label">Je recherche</legend>
          <div className="grid grid-cols-2 rounded-full bg-paper p-1">
            {(['vente', 'location'] as const).map((value) => (
              <label key={value} className="relative cursor-pointer">
                <input
                  type="radio"
                  name="transaction"
                  value={value}
                  checked={transaction === value}
                  onChange={() => onTransaction(value)}
                  className="peer sr-only"
                />
                <span className="flex min-h-11 items-center justify-center rounded-full text-sm font-semibold text-muted transition-colors peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-brand">
                  {value === 'vente' ? 'Acheter' : 'Louer'}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="grid flex-1 grid-cols-2 gap-3 md:grid-cols-4 lg:gap-4">
          <div className="col-span-2 md:col-span-1">
            <label htmlFor="search-type" className="label">Type de bien</label>
            <select id="search-type" name="type" className="field" value={category} onChange={(e) => setCategory(e.target.value as PropertyCategory | '')}>
              <option value="">Tous les types</option>
              {searchTypes.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>
          <div className="col-span-2 md:col-span-1">
            <label htmlFor="search-district" className="label">Localisation</label>
            <select id="search-district" name="lieu" className="field" value={district} onChange={(e) => setDistrict(e.target.value)}>
              <option value="">Tout Korhogo</option>
              {districts.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="search-min" className="label">Budget minimum</label>
            <select id="search-min" name="min" className="field" value={min} onChange={(e) => setMin(e.target.value)}>
              <option value="">Aucun</option>
              {steps.map((s) => (
                <option key={s} value={s}>{formatBudget(s)}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="search-max" className="label">Budget maximum</label>
            <select id="search-max" name="max" className="field" value={max} onChange={(e) => setMax(e.target.value)}>
              <option value="">Aucun</option>
              {steps.map((s) => (
                <option key={s} value={s}>{formatBudget(s)}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 text-sm font-bold tracking-[0.12em] text-white uppercase shadow-[0_10px_30px_-12px_rgb(168_23_32/0.7)] transition-colors hover:bg-brand-dark lg:min-h-[3.05rem]"
        >
          <Search className="size-4" aria-hidden="true" />
          Rechercher
        </button>
      </div>
      <p className="mt-4 text-xs text-muted" aria-live="polite">
        {count === 0
          ? 'Aucun bien de démonstration ne correspond encore à ces critères.'
          : `${count} bien${count > 1 ? 's' : ''} de démonstration correspond${count > 1 ? 'ent' : ''} à votre recherche.`}
      </p>
    </form>
  )
}
