import { business } from '../config/business'
import type { Property } from '../types'

/** Messages préremplis : jamais envoyés automatiquement, le visiteur garde la main. */
export const messages = {
  general: 'Bonjour, je souhaite obtenir des informations sur votre service immobilier.',
  property: (property: Pick<Property, 'title' | 'id'>) =>
    `Bonjour, je souhaite obtenir davantage d'informations sur ce bien présenté dans votre catalogue : « ${property.title} » (réf. ${property.id}).`,
  visit: (property: Pick<Property, 'title' | 'id'>) =>
    `Bonjour, je souhaiterais organiser une visite du bien « ${property.title} » (réf. ${property.id}) présenté dans votre catalogue.`,
  service: (title: string) => `Bonjour, je souhaite obtenir des informations sur votre service « ${title} ».`,
}

export function whatsappUrl(message: string = messages.general): string {
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`
}

export function telUrl(): string {
  return `tel:${business.phone.e164}`
}

/** Lien vers le formulaire de contact prérempli (type de demande, bien, service). */
export function contactFormUrl(params: { type?: 'renseignement' | 'visite' | 'estimation' | 'gestion' | 'projet' | 'autre'; bien?: string; service?: string }) {
  const search = new URLSearchParams()
  if (params.type) search.set('demande', params.type)
  if (params.bien) search.set('bien', params.bien)
  if (params.service) search.set('service', params.service)
  const query = search.toString()
  return `/contact${query ? `?${query}` : ''}#formulaire`
}
