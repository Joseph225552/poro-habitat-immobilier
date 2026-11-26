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

export type Service = {
  slug: string
  title: string
  shortTitle: string
  kicker: string
  summary: string
  description: string
  points: string[]
  image: ImageAsset
}

export type GalleryCategory = 'architecture' | 'villas' | 'maisons' | 'construction' | 'rehabilitation' | 'amenagement'

export type GalleryItem = {
  id: string
  title: string
  category: GalleryCategory
  caption: string
  image: ImageAsset
}
