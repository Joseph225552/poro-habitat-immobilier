import path from 'node:path'
import type { NextConfig } from 'next'

/**
 * Export statique : le site est un ensemble de fichiers HTML/CSS/JS déployable
 * tel quel sur Cloudflare Pages (ou tout hébergement statique), sans serveur.
 * Les en-têtes de sécurité sont définis dans `public/_headers` (format Cloudflare Pages).
 */
const nextConfig: NextConfig = {
  output: 'export',
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: true },
  // Le dépôt contient un autre projet à la racine : on fixe explicitement la racine de celui-ci.
  turbopack: { root: path.join(__dirname) },
  outputFileTracingRoot: path.join(__dirname),
}

export default nextConfig
