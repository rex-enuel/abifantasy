import type { Metadata, Viewport } from 'next';
import './globals.css';
import { FontProvider } from '@/components/layout/FontProvider';

export const metadata: Metadata = {
  title: {
    default: 'ABI-FANTASY | Bespoke Bridal Accessories & Millinery',
    template: '%s | ABI-FANTASY',
  },
  description:
    'Handcrafted bridal fascinators, boater hats, bridal fans, and custom millinery. Ethereal accessories for the modern bride. Made in Lagos, shipped worldwide.',
  keywords: [
    'bridal accessories',
    'fascinators',
    'boater hats',
    'bridal fans',
    'custom millinery',
    'bespoke headpieces',
    'wedding accessories',
    'bridal fashion',
    'lagos designer',
    'nigerian bridal wear',
  ],
  authors: [{ name: 'ABI-FANTASY' }],
  creator: 'ABI-FANTASY',
  publisher: 'ABI-FANTASY',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_NG',
    url: 'https://abifantasy.com',
    siteName: 'ABI-FANTASY',
    title: 'ABI-FANTASY | Bespoke Bridal Accessories & Millinery',
    description:
      'Handcrafted bridal fascinators, boater hats, bridal fans, and custom millinery. Ethereal accessories for the modern bride.',
    images: [
      {
        url: '/images/og-default.jpg',
        width: 1200,
        height: 630,
        alt: 'ABI-FANTASY Bridal Accessories',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ABI-FANTASY | Bespoke Bridal Accessories',
    description: 'Handcrafted bridal fascinators, boater hats, bridal fans, and custom millinery.',
    images: ['/images/og-default.jpg'],
    creator: '@abifantasybrand',
  },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#fdf8f0',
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
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-full flex flex-col">
        <FontProvider>{children}</FontProvider>
      </body>
    </html>
  );
}