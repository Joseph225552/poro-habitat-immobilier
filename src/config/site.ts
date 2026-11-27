/** Paramètres techniques du site (URL, indexation, navigation). */
export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://poro-habitat-immobilier.vercel.app').replace(/\/$/, ''),
  /** Démonstration : non indexée par défaut (voir .env.example). */
  allowIndexing: process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true',
  locale: 'fr_CI',
  defaultTitle: 'Poro Habitat Immobilier — Agence immobilière à Korhogo',
  titleTemplate: '%s · Poro Habitat Immobilier',
  description:
    "Location de maisons, terrains à vendre, magasins et locaux commerciaux, gestion, conseil et construction à Korhogo. Démonstration conceptuelle du futur site de Poro Habitat Immobilier.",
  ogImage: '/images/og/poro-habitat-og.jpg',
}

export const mainNav = [
  { href: '/', label: 'Accueil' },
  { href: '/biens', label: 'Nos biens' },
  { href: '/services', label: 'Nos services' },
  { href: '/realisations', label: 'Nos réalisations' },
  { href: '/a-propos', label: 'À propos' },
  { href: '/contact', label: 'Contact' },
] as const
