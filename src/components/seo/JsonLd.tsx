import { business } from '@/config/business'
import { site } from '@/config/site'

/**
 * Données structurées « RealEstateAgent ». Publiées uniquement lorsque les coordonnées
 * sont confirmées (business.contactVerified) ET l'indexation autorisée. Aucun avis ni note.
 */
export function BusinessJsonLd() {
  if (!business.contactVerified || !site.allowIndexing) return null
  const data = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: business.name,
    url: site.url,
    telephone: business.phone.e164,
    areaServed: business.city,
    address: { '@type': 'PostalAddress', addressLocality: business.city, addressRegion: business.region, addressCountry: 'CI' },
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
