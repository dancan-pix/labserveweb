import { Analytics } from '@/components/app-shell/analytics';
import { BackToTop } from '@/components/app-shell/back-to-top';
import { CookieConsent } from '@/components/app-shell/cookie-consent';
import { SiteHeader } from '@/components/app-shell/site-header';
import { SiteFooter } from '@/components/app-shell/site-footer';
import { SkipLink } from '@/components/app-shell/skip-link';
import { analyticsId } from '@/config/site';

export const metadata = {
  title: { absolute: 'LabServe Consulting' },
  applicationName: 'LabServe Consulting',
};

export default function LabServeLayout({ children }: LayoutProps<'/'>) {
  return (
    <>
      <SkipLink />
      <CookieConsent />
      <SiteHeader />
      <main
        id='main-content'
        tabIndex={-1}
        className='flex flex-1 flex-col overflow-x-clip outline-none'
      >
        {children}
      </main>
      <SiteFooter />
      <BackToTop />
      {analyticsId && <Analytics id={analyticsId} />}
    </>
  );
}
