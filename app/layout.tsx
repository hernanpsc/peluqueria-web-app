import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Cormorant_Garamond } from 'next/font/google'
import { SITE } from '@/lib/config'
import './globals.css'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})
const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | Peluquería Unisex Premium en ${SITE.city}`,
    template: `%s | ${SITE.name}`,
  },
  description:
    'Peluquería unisex premium en Argentina. Cortes, coloración, balayage, alisados y barbería. Reservá tu turno online y viví una experiencia de salón de alta gama.',
  keywords: [
    'peluquería',
    'salón de belleza',
    'coloración',
    'balayage',
    'mechas',
    'alisado',
    'barbería',
    'corte de pelo',
    SITE.city,
    'Argentina',
  ],
  generator: 'v0.app',
  openGraph: {
    type: 'website',
    locale: 'es_AR',
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} | Peluquería Unisex Premium`,
    description:
      'Cortes, coloración, balayage, alisados y barbería. Reservá tu turno online.',
    images: [
      {
        url: '/gallery/hero-salon.png',
        width: 1200,
        height: 630,
        alt: `Interior del salón ${SITE.name}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE.name} | Peluquería Unisex Premium`,
    description:
      'Cortes, coloración, balayage, alisados y barbería. Reservá tu turno online.',
    images: ['/gallery/hero-salon.png'],
  },
  icons: {
    icon: [
      { url: '/icon-light-32x32.png', media: '(prefers-color-scheme: light)' },
      { url: '/icon-dark-32x32.png', media: '(prefers-color-scheme: dark)' },
      { url: '/icon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1a1714',
  width: 'device-width',
  initialScale: 1,
}

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HairSalon',
  name: SITE.name,
  image: `${SITE.url}/gallery/hero-salon.png`,
  '@id': SITE.url,
  url: SITE.url,
  telephone: SITE.phone,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.city,
    addressRegion: SITE.address.region,
    postalCode: SITE.address.postalCode,
    addressCountry: 'AR',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: SITE.geo.lat,
    longitude: SITE.geo.lng,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '20:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '18:00',
    },
  ],
  sameAs: [SITE.social.instagram, SITE.social.facebook],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="es-AR"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessSchema),
          }}
        />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
