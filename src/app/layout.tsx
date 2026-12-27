import type { Metadata, Viewport } from 'next';
import { IBM_Plex_Mono, Inter_Tight } from 'next/font/google';

import { MotionDirector } from '@/components/app-shell/motion-director';
import { PageScrollbar } from '@/components/app-shell/page-scrollbar';
import { labserve } from '@/config/labserve';
import { indexable, siteUrl } from '@/config/site';
import { theme } from '@/config/theme';

import './globals.css';

/**
 * Typography.
 *
 * **Inter Tight** for interface and display. The LabServe logo is lettered in a
 * solid grotesque, and this is the closest companion that also stays readable
 * in long articles.
 *
 * **IBM Plex Mono** stays for scientific data that must never be misread:
 * strain designations, accession numbers, lot ids, titers. In a proportional
 * face `l`/`1` and `0`/`O` are genuinely confusable, and a misread titer is a
 * ruined experiment.
 */
const interTight = Inter_Tight({
  variable: '--font-inter-tight',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
});

const plexMono = IBM_Plex_Mono({
  variable: '--font-ibm-plex-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: { default: labserve.name, template: '%s | LabServe Consulting' },
  description: labserve.description,
  applicationName: labserve.name,
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  robots: { index: indexable, follow: indexable },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang='en'
      data-scroll-behavior='smooth'
      data-theme={theme.palette}
      className={`${interTight.variable} ${plexMono.variable} h-full antialiased`}
    >
      {/* `font-sans` is applied here rather than left to the base layer: a
          base-layer `body { font-family }` was silently not emitted, and the
          whole site fell back to the system stack while every heading looked
          correct. A utility resolves through @theme and cannot go missing. */}
      <body className='flex min-h-full flex-col font-sans'>
        {children}
        <MotionDirector />
        <PageScrollbar />
      </body>
    </html>
  );
}
