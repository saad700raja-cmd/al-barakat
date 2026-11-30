import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display, Amiri } from 'next/font/google';
import './globals.css';
import { LanguageProvider } from '@/context/LanguageContext';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.albarakat1.com'),
  title: {
    default: 'Al Barakat - Restaurant à Settat | Goût d\'Excellence',
    template: '%s | Al Barakat',
  },
  description: 'Découvrez Al Barakat, votre restaurant de référence à Settat pour une expérience culinaire authentique et mémorable. Note 5.0/5 sur Google.',
  keywords: ['restaurant Settat', 'Al Barakat', 'restaurant Maroc', 'cuisine marocaine', 'réservation restaurant Settat'],
  authors: [{ name: 'Al Barakat' }],
  creator: 'Al Barakat',
  publisher: 'Al Barakat',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'fr_MA',
    url: 'https://www.albarakat1.com',
    siteName: 'Al Barakat',
    title: 'Al Barakat - Restaurant à Settat',
    description: 'Découvrez Al Barakat, votre restaurant de référence à Settat pour une expérience culinaire authentique.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Al Barakat Restaurant',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Al Barakat - Restaurant à Settat',
    description: 'Découvrez Al Barakat, votre restaurant de référence à Settat.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
};

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" dir="ltr" className={`${inter.variable} ${playfair.variable} ${amiri.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://wa.me" />
        <link rel="dns-prefetch" href="https://maps.google.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Restaurant',
              name: 'Al Barakat',
              description: 'Restaurant à Settat offrant une expérience culinaire authentique',
              url: 'https://www.albarakat1.com',
              telephone: '+212787571314',
              address: {
                '@type': 'PostalAddress',
                streetAddress: 'Settat 26000',
                addressLocality: 'Settat',
                addressRegion: 'Settat',
                postalCode: '26000',
                addressCountry: 'MA',
              },
              geo: {
                '@type': 'GeoCoordinates',
                latitude: 33.0,
                longitude: -7.62,
              },
              openingHoursSpecification: [
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                  opens: '10:00',
                  closes: '22:00',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: 'Saturday',
                  opens: '10:00',
                  closes: '23:00',
                },
                {
                  '@type': 'OpeningHoursSpecification',
                  dayOfWeek: 'Sunday',
                  opens: '10:00',
                  closes: '22:00',
                },
              ],
              priceRange: 'MAD 50-200',
              servesCuisine: 'Marocaine',
              paymentAccepted: 'Cash, Credit Card',
              currenciesAccepted: 'MAD',
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '5.0',
                reviewCount: '4',
              },
            }),
          }}
        />
      </head>
      <body className="min-h-screen bg-brand-background-primary text-brand-text-primary antialiased">
        <LanguageProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 z-50 px-4 py-2 bg-brand-accent-primary text-brand-background-primary rounded-lg font-medium"
          >
            Passer au contenu principal
          </a>
          <Navbar />
          <main id="main-content" className="relative">
            {children}
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}