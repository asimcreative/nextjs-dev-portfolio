import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import content from '@/content';
import { metadataBase, siteUrl } from '@/lib/site';
import { themeScript } from '@/components/ThemeToggle';
import './globals.css';

const sans = Geist({ subsets: ['latin'], variable: '--font-sans-family', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono-family', display: 'swap' });

const { site } = content;
const title = `${site.name} | ${site.role}`;

export const metadata: Metadata = {
  // File-based metadata (Open Graph image, icons) resolves against this.
  metadataBase: new URL(metadataBase),
  title: {
    default: title,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: `${siteUrl}/` },
  openGraph: {
    type: 'website',
    url: `${siteUrl}/`,
    siteName: site.name,
    title,
    description: site.description,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#030807' },
    { media: '(prefers-color-scheme: light)', color: '#f6faf9' },
  ],
  colorScheme: 'dark light',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans antialiased">{children}</body>
    </html>
  );
}
