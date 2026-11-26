import type { MetadataRoute } from 'next'
import { site } from '@/config/site'

export const dynamic = 'force-static'

/** Démonstration non officielle : indexation bloquée tant que NEXT_PUBLIC_ALLOW_INDEXING ≠ true. */
export default function robots(): MetadataRoute.Robots {
  return site.allowIndexing
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: `${site.url}/sitemap.xml` }
    : { rules: { userAgent: '*', disallow: '/' } }
}
