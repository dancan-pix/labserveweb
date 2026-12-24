import { SiteHeader } from '@/components/app-shell/site-header';
import { SiteFooter } from '@/components/app-shell/site-footer';
import { SkipLink } from '@/components/app-shell/skip-link';

export const metadata = {
  title: { absolute: 'LabServe Consulting' },
  robots: { index: false, follow: false },
  applicationName: 'LabServe Consulting',
};

export default function LabServeLayout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id='main-content' className='flex flex-1 flex-col'>
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
