export type PropertyCategory = 'maison' | 'appartement' | 'terrain' | 'magasin' | 'local-commercial'
export type TransactionType = 'vente' | 'location'

export type ImageAsset = {
  /** Chemin sans suffixe de largeur ni extension, ex. « /images/properties/maison-front ». */
  src: string
  alt: string
  /** Largeurs disponibles (fichiers `<src>-<largeur>.webp`). */
  widths?: readonly number[]
  /** Rapport largeur / hauteur. */
  ratio?: number
}

export type Property = {
  id: string
  slug: string
  title: string
  category: PropertyCategory
  /** Libellé précis : villa contemporaine, maison familiale… */
  typeLabel: string
  transactionType: TransactionType
  /** Prix indicatif et fictif, en francs CFA. Période renseignée pour une location. */
  illustrativePrice: { amount: number; period: 'mois' | null }
  location: { district: string; city: string }
  summary: string
  description: { overview: string; details: string; additional: string }
  images: ImageAsset[]
  /** Équipements et points notables (données de démonstration). */
  features: string[]
  bedrooms: number | null
  bathrooms: number | null
  /** Surface habitable ou utile (m²). */
  area: number | null
  landArea: number | null
  parking: boolean | null
  garden: boolean | null
  terrace: boolean | null
  condition: string | null
  isIllustrative: true
  status: 'demonstration'
}

/** Univers de services (5 grands domaines d'activité). */
export type Service = {
  slug: string
  /** Numéro d'ordre affiché (01 à 05). */
  number: string
  title: string
  shortTitle: string
  kicker: string
  /** Accroche éditoriale. */
  headline: string
  summary: string
  description: string
  /** Activités recensées pour cet univers (à confirmer). */
  activities: string[]
  image: ImageAsset
  /** Visuels complémentaires de la section. */
  gallery: ImageAsset[]
  /** Illustration vectorielle affichée dans la section. */
  illustration?: 'plan-villa' | 'plan-lotissement' | 'dossier-etude'
  /** Activité rattachée présentée à part, sous réserve (ex. travaux publics). */
  extension?: { title: string; text: string; image: ImageAsset; caveat: string }
}

export type GalleryCategory =
  | 'architecture'
  | 'villas'
  | 'maisons'
  | 'foncier'
  | 'construction'
  | 'travaux-publics'
  | 'rehabilitation'
  | 'amenagement'
  | 'plans'

export type GalleryItem = {
  id: string
  title: string
  category: GalleryCategory
  caption: string
  image: ImageAsset
}
