import type { Metadata, Viewport } from 'next'
import { Inter, Manrope } from 'next/font/google'
import './globals.css'
import { site } from '@/config/site'
import { business } from '@/config/business'
import { MotionProvider } from '@/components/animations/MotionProvider'
import { DemoBar } from '@/components/layout/DemoBar'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppFloat } from '@/components/layout/WhatsAppFloat'
import { BusinessJsonLd } from '@/components/seo/JsonLd'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap', weight: ['500', '600', '700', '800'] })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.defaultTitle, template: site.titleTemplate },
  description: site.description,
  applicationName: business.name,
  keywords: [
    'immobilier Korhogo',
    'agence immobilière Korhogo',
    'location maison Korhogo',
    'terrain à vendre Korhogo',
    'local commercial Korhogo',
    'Poro Habitat Immobilier',
  ],
  openGraph: {
    type: 'website',
    locale: site.locale,
    siteName: business.name,
    title: site.defaultTitle,
    description: site.description,
    images: [{ url: site.ogImage, width: 1200, height: 630, alt: 'Villa contemporaine illustrative — Poro Habitat Immobilier' }],
  },
  twitter: { card: 'summary_large_image', title: site.defaultTitle, description: site.description, images: [site.ogImage] },
  robots: site.allowIndexing ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <BusinessJsonLd />
        <noscript>
          {/* Sans JavaScript, les éléments animés restent visibles. */}
          <style>{'[data-reveal]{opacity:1!important;transform:none!important}'}</style>
        </noscript>
        <a
          href="#contenu"
          className="sr-only z-[70] rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Aller au contenu
        </a>
        <MotionProvider>
          <DemoBar />
          <Header />
          <main id="contenu">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </MotionProvider>
      </body>
    </html>
  )
}
