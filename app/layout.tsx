import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';
import { Navbar } from '@/components/layout/Navbar';
import { SITE_META, SITE_URL } from '@/data/site';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_META.title,
  description: SITE_META.description,
  authors: [{ name: 'Marwan Abdelwahab', url: SITE_URL }],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'en_GB',
    url: SITE_URL,
    siteName: 'Marwan Abdelwahab',
    title: SITE_META.title,
    description: SITE_META.description,
    images: [
      {
        url: '/formal.png',
        width: 1024,
        height: 1024,
        alt: 'Marwan Abdelwahab, Product Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: SITE_META.title,
    description: SITE_META.description,
    images: ['/formal.png'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className="bg-black">
      <body className={`${inter.className} antialiased`}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-black"
        >
          Skip to content
        </a>
        <Navbar />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
