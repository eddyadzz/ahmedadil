import './globals.css';
import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import {
  getNavigation,
  getSiteProfile,
  getSocialLinks,
} from '@/lib/repository';

export const metadata: Metadata = {
  title: 'Ahmed Adil — Business. Design. Technology.',
  description:
    'Ahmed Adil is a Maldives-based business solutions professional, creative designer and digital product builder — helping businesses get started, get seen, and get organized.',
  keywords: [
    'Ahmed Adil',
    'Maldives',
    'business services Maldives',
    'GST filing Maldives',
    'Xpat portal assistance',
    'custom futsal jersey design',
    'brand identity',
    'digital products',
  ],
  openGraph: {
    title: 'Ahmed Adil — Business. Design. Technology.',
    description:
      'Helping businesses get started, get seen, and get organized — Business Services, Creative Design, and Digital Solutions from the Maldives.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const site = getSiteProfile();
  const navigation = getNavigation();
  const socials = getSocialLinks();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-background text-foreground">
        <SiteHeader site={site} navigation={navigation} />
        <main id="main">{children}</main>
        <SiteFooter site={site} navigation={navigation} socials={socials} />
      </body>
    </html>
  );
}
