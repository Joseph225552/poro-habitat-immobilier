import type { MetadataRoute } from 'next'
import { site } from '@/config/site'
import { properties } from '@/data/properties'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/biens', '/services', '/realisations', '/a-propos', '/contact']
  return [
    ...pages.map((path) => ({ url: `${site.url}${path}`, changeFrequency: 'monthly' as const, priority: path === '' ? 1 : 0.8 })),
    ...properties.map((p) => ({ url: `${site.url}/biens/${p.slug}`, changeFrequency: 'weekly' as const, priority: 0.6 })),
  ]
}
