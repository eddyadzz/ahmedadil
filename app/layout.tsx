import './globals.css';
import type { Metadata } from 'next';
import { Inter, Fraunces } from 'next/font/google';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { RevealScript } from '@/components/reveal-script';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Ahmed Adil — Business. Design. Technology.',
  description:
    'Ahmed Adil is a Maldives-based business solutions professional, creative designer and digital product builder — helping businesses get started, get seen, and get organized.',
  keywords: [
    'Ahmed Adil',
    'Maldives',
    'business services',
    'GST filing',
    'brand identity',
    'web development',
  ],
  openGraph: {
    title: 'Ahmed Adil — Business. Design. Technology.',
    description:
      'Business services, creative design and digital solutions from the Maldives.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`}>
      <body className="font-sans">
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <RevealScript />
      </body>
    </html>
  );
}
