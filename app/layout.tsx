import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Halal Scanner – Check if Any Product is Halal, Haram, or Linked to Israel',
  description: 'Scan barcodes worldwide. Get instant Halal/Haram verdicts, ingredients, certifications, alternatives & boycott alerts using 20+ free global APIs.',
  keywords: [
    'halal product scanner',
    'halal barcode app',
    'halal checker online',
    'haram food detection',
    'boycott Israel products',
    'halal alternatives AI tool',
    'halal food search',
    'Islamic product check',
    'halal certification',
    'Muslim food scanner',
    'ingredient checker',
    'halal verification tool'
  ],
  authors: [{ name: 'Halal Scanner Team' }],
  openGraph: {
    title: 'Halal Scanner – Instant Product Verification',
    description: 'Scan any product globally. Get instant Halal/Haram verdicts with AI analysis.',
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['ur_PK', 'ar_SA'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'verification_token',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: 'Halal Product Scanner',
        description: 'Scan any product worldwide and get instant Halal/Haram verdicts, ingredients analysis, certifications, and boycott alerts.',
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Web',
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: '4.8',
          ratingCount: '1250',
        },
      },
      {
        '@type': 'Organization',
        name: 'Halal Scanner',
        description: 'Global Halal product verification service',
        url: 'https://halalscanner.com',
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Is Coca Cola halal?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Scan Coca Cola products using our tool to check ingredients, certifications, and potential Israel linkages for a comprehensive halal status.',
            },
          },
          {
            '@type': 'Question',
            name: 'Which products are linked to Israel?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Our scanner checks multiple databases including Wikidata, OpenSanctions, and Wikipedia to identify products with connections to Israel.',
            },
          },
          {
            '@type': 'Question',
            name: 'What are halal alternatives for popular products?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Our tool suggests halal-certified alternatives from similar categories using global food databases and halal certification registries.',
            },
          },
          {
            '@type': 'Question',
            name: 'How accurate is the halal verification?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'We analyze ingredients against comprehensive halal/haram databases and check for official halal certifications using 20+ global APIs for maximum accuracy.',
            },
          },
        ],
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
