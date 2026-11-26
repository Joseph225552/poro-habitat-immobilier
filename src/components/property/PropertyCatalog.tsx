'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { AnimatePresence, m } from 'motion/react'
import { SearchX, SlidersHorizontal, X } from 'lucide-react'
import type { Property, PropertyCategory } from '@/types'
import {
  activeFilterCount,
  filterProperties,
  listDistricts,
  parseFilters,
  serializeFilters,
  type PropertyFilters,
  type SortKey,
} from '@/lib/property-filters'
import { categoryLabels, formatFcfa } from '@/lib/format'
import { PropertyCard } from './PropertyCard'
import { buttonClass } from '@/components/ui/Button'

const categoryTabs: { value: PropertyCategory | null; label: string }[] = [
  { value: null, label: 'Tous les biens' },
  { value: 'maison', label: 'Maisons' },
  { value: 'appartement', label: 'Appartements' },
  { value: 'terrain', label: 'Terrains' },
  { value: 'magasin', label: 'Magasins' },
  { value: 'local-commercial', label: 'Locaux commerciaux' },
]

const sortOptions: { value: SortKey; label: string }[] = [
  { value: 'pertinence', label: 'Pertinence' },
  { value: 'prix-asc', label: 'Prix croissant' },
  { value: 'prix-desc', label: 'Prix décroissant' },
  { value: 'surface-desc', label: 'Surface décroissante' },
]

type Props = { items: Property[] }

/** Catalogue interactif : catégories, filtres avancés, tri. L'état est conservé dans l'URL. */
export function PropertyCatalog({ items }: Props) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const filters = useMemo(() => parseFilters(new URLSearchParams(searchParams.toString())), [searchParams])
  const results = useMemo(() => filterProperties(items, filters), [items, filters])
  const districts = useMemo(() => listDistricts(items), [items])
  const [drawer, setDrawer] = useState(false)
  const active = activeFilterCount(filters)

  const update = (patch: Partial<PropertyFilters>) => {
    const query = serializeFilters({ ...filters, ...patch })
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }
  const reset = () => router.replace(pathname, { scroll: false })

  useEffect(() => {
    if (!drawer) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setDrawer(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [drawer])

  const countFor = (category: PropertyCategory | null) =>
    filterProperties(items, { ...filters, category, sort: 'pertinence' }).length

  const chips = [
    filters.transaction && { key: 'transaction', label: filters.transaction === 'vente' ? 'Achat' : 'Location', clear: { transaction: null } },
    filters.district && { key: 'lieu', label: filters.district, clear: { district: null } },
    filters.minPrice !== null && { key: 'min', label: `≥ ${formatFcfa(filters.minPrice)}`, clear: { minPrice: null } },
    filters.maxPrice !== null && { key: 'max', label: `≤ ${formatFcfa(filters.maxPrice)}`, clear: { maxPrice: null } },
    filters.minBedrooms !== null && { key: 'ch', label: `${filters.minBedrooms}+ chambres`, clear: { minBedrooms: null } },
    filters.minArea !== null && { key: 'surf', label: `≥ ${filters.minArea} m²`, clear: { minArea: null } },
  ].filter(Boolean) as { key: string; label: string; clear: Partial<PropertyFilters> }[]

  const filterFields = (
    <div className="flex flex-col gap-5">
      <fieldset>
        <legend className="label">Transaction</legend>
        <div className="grid grid-cols-3 rounded-full bg-paper p-1">
          {([null, 'vente', 'location'] as const).map((value) => (
            <button
              key={value ?? 'all'}
              type="button"
              aria-pressed={filters.transaction === value}
              onClick={() => update({ transaction: value })}
              className="min-h-10 rounded-full text-sm font-semibold text-muted transition-colors aria-pressed:bg-ink aria-pressed:text-white"
            >
              {value === null ? 'Tout' : value === 'vente' ? 'Achat' : 'Location'}
            </button>
          ))}
        </div>
      </fieldset>
      <div>
        <label htmlFor="f-type" className="label">Type de propriété</label>
        <select id="f-type" className="field" value={filters.category ?? ''} onChange={(e) => update({ category: (e.target.value || null) as PropertyCategory | null })}>
          <option value="">Tous les types</option>
          {(Object.keys(categoryLabels) as PropertyCategory[]).map((c) => (
            <option key={c} value={c}>{categoryLabels[c].singular}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="f-lieu" className="label">Localisation</label>
        <select id="f-lieu" className="field" value={filters.district ?? ''} onChange={(e) => update({ district: e.target.value || null })}>
          <option value="">Tout Korhogo</option>
          {districts.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="f-min" className="label">Prix min. (FCFA)</label>
          <input
            id="f-min"
            className="field"
            inputMode="numeric"
            placeholder="0"
            value={filters.minPrice ?? ''}
            onChange={(e) => update({ minPrice: e.target.value.replace(/\D/g, '') ? Number(e.target.value.replace(/\D/g, '')) : null })}
          />
        </div>
        <div>
          <label htmlFor="f-max" className="label">Prix max. (FCFA)</label>
          <input
            id="f-max"
            className="field"
            inputMode="numeric"
            placeholder="Illimité"
            value={filters.maxPrice ?? ''}
            onChange={(e) => update({ maxPrice: e.target.value.replace(/\D/g, '') ? Number(e.target.value.replace(/\D/g, '')) : null })}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="f-ch" className="label">Chambres</label>
          <select id="f-ch" className="field" value={filters.minBedrooms ?? ''} onChange={(e) => update({ minBedrooms: e.target.value ? Number(e.target.value) : null })}>
            <option value="">Indifférent</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{n} et +</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-surface" className="label">Surface min.</label>
          <select id="f-surface" className="field" value={filters.minArea ?? ''} onChange={(e) => update({ minArea: e.target.value ? Number(e.target.value) : null })}>
            <option value="">Indifférent</option>
            {[50, 100, 200, 500, 1000].map((n) => (
              <option key={n} value={n}>{n} m² et +</option>
            ))}
          </select>
        </div>
      </div>
      <p className="text-xs leading-relaxed text-muted">
        La surface correspond à la surface habitable ou utile, ou à la superficie du terrain pour les parcelles.
      </p>
    </div>
  )

  return (
    <div id="resultats" className="scroll-mt-28">
      <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:-mx-8 md:px-8 xl:mx-0 xl:px-0" role="group" aria-label="Catégories">
        {categoryTabs.map((tab) => {
          const selected = filters.category === tab.value
          return (
            <button
              key={tab.label}
              type="button"
              aria-pressed={selected}
              onClick={() => update({ category: tab.value })}
              className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-medium transition-colors ${selected ? 'border-ink bg-ink text-white' : 'border-line bg-white text-anthracite hover:border-ink/30'}`}
            >
              {tab.label}
              <span className={`rounded-full px-1.5 text-[0.7rem] tabular-nums ${selected ? 'bg-white/15' : 'bg-paper text-muted'}`}>{countFor(tab.value)}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-12">
        <aside className="hidden lg:col-span-4 lg:block xl:col-span-3" aria-label="Filtres avancés">
          <div className="sticky top-28 rounded-2xl bg-white p-6 shadow-[var(--shadow-soft)]">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">Affiner</h2>
              {active ? (
                <button type="button" onClick={reset} className="text-sm font-medium text-brand hover:underline">Réinitialiser</button>
              ) : null}
            </div>
            {filterFields}
          </div>
        </aside>

        <div className="lg:col-span-8 xl:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted" aria-live="polite" role="status">
              <strong className="font-display text-lg text-ink">{results.length}</strong> bien{results.length > 1 ? 's' : ''} de démonstration
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setDrawer(true)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-medium lg:hidden"
              >
                <SlidersHorizontal className="size-4" aria-hidden="true" />
                Filtres
                {active ? <span className="rounded-full bg-brand px-1.5 text-[0.7rem] text-white">{active}</span> : null}
              </button>
              <label htmlFor="f-sort" className="sr-only">Trier par</label>
              <select
                id="f-sort"
                className="field !min-h-11 !w-auto !rounded-full !py-2 text-sm"
                value={filters.sort}
                onChange={(e) => update({ sort: e.target.value as SortKey })}
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {chips.length ? (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Filtres actifs">
              {chips.map((chip) => (
                <li key={chip.key}>
                  <button
                    type="button"
                    onClick={() => update(chip.clear)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-brand/8 px-3 text-xs font-semibold text-brand-dark hover:bg-brand/15"
                  >
                    {chip.label}
                    <X className="size-3.5" aria-hidden="true" />
                    <span className="sr-only">(retirer ce filtre)</span>
                  </button>
                </li>
              ))}
            </ul>
          ) : null}

          {results.length ? (
            <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((property, i) => (
                  <m.li
                    key={property.slug}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <PropertyCard property={property} headingLevel="h2" priority={i < 2} />
                  </m.li>
                ))}
              </AnimatePresence>
            </ul>
          ) : (
            <div className="mt-6 flex flex-col items-center gap-5 rounded-3xl border border-dashed border-ink/15 bg-white px-6 py-16 text-center">
              <span className="inline-flex size-14 items-center justify-center rounded-full bg-paper text-brand">
                <SearchX className="size-6" aria-hidden="true" />
              </span>
              <div className="max-w-md">
                <h2 className="text-2xl font-semibold">Aucun bien ne correspond à ces critères</h2>
                <p className="mt-2 text-muted">
                  Élargissez votre recherche ou confiez votre besoin à l’agence : elle pourra vous informer des opportunités correspondantes.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={reset} className={buttonClass('dark')}>Réinitialiser la recherche</button>
                <Link href="/contact?demande=renseignement#formulaire" className={buttonClass('outline')}>Confier ma recherche</Link>
              </div>
            </div>
          )}
        </div>
      </div>

      <AnimatePresence>
        {drawer ? (
          <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Filtres">
            <m.div className="absolute inset-0 bg-ink/50" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} />
            <m.div
              className="absolute inset-x-0 bottom-0 flex max-h-[88svh] flex-col rounded-t-3xl bg-white"
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between border-b border-line px-5 py-4">
                <h2 className="font-display text-lg font-semibold">Filtres</h2>
                <button type="button" onClick={() => setDrawer(false)} className="inline-flex size-11 items-center justify-center rounded-full border border-line" autoFocus>
                  <X className="size-5" aria-hidden="true" />
                  <span className="sr-only">Fermer les filtres</span>
                </button>
              </div>
              <div className="overflow-y-auto px-5 py-5">{filterFields}</div>
              <div className="grid grid-cols-2 gap-3 border-t border-line px-5 py-4" style={{ paddingBottom: 'max(1rem, env(safe-area-inset-bottom))' }}>
                <button type="button" onClick={reset} className={buttonClass('outline')}>Réinitialiser</button>
                <button type="button" onClick={() => setDrawer(false)} className={buttonClass('primary')}>
                  Voir {results.length} bien{results.length > 1 ? 's' : ''}
                </button>
              </div>
            </m.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

