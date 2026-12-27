import Link from 'next/link';
import { Phone } from 'lucide-react';

import { BrandMark } from '@/components/app-shell/brand-mark';
import { DesktopNav } from '@/components/app-shell/desktop-nav';
import { MobileNav } from '@/components/app-shell/mobile-nav';
import { LinkButton } from '@/components/custom/link-button';
import { Container } from '@/components/shared/section';
import { labserve, labserveNav, telHref } from '@/config/labserve';
import { enquiryHref } from '@/config/enquiries';

export function SiteHeader() {
  return (
    <header className='site-header z-header border-border-divider bg-surface-canvas sticky top-0 border-b'>
      <Container className='h-header flex items-center justify-between gap-4'>
        <Link
          href='/'
          aria-label='LabServe Consulting Inc., home'
          className='type-h3 flex shrink-0 items-center gap-3'
        >
          <BrandMark />
          <span className='flex flex-col lg:hidden xl:flex'>
            <span>LabServe</span>{' '}
            <span className='type-caption text-fg-secondary'>
              Consulting Inc.
            </span>
          </span>
        </Link>
        <DesktopNav sections={labserveNav} />
        <div className='flex shrink-0 items-center gap-2'>
          <a
            href={labserve.portal}
            className='type-label text-fg-secondary hover:text-fg hidden px-2 underline-offset-4 hover:underline lg:block'
          >
            Client portal
          </a>
          <LinkButton
            href={enquiryHref('repair')}
            className='hidden sm:inline-flex'
          >
            Get help
          </LinkButton>
          <a
            href={telHref}
            aria-label={'Call LabServe on ' + labserve.phone}
            className='size-control-md border-border-strong text-fg rounded-pill flex items-center justify-center border lg:hidden'
          >
            <Phone aria-hidden className='size-5' />
          </a>
          <div className='lg:hidden'>
            <MobileNav />
          </div>
        </div>
      </Container>
      <span
        aria-hidden
        className='read-progress bg-fg-accent pointer-events-none absolute inset-x-0 -bottom-px h-0.5'
      />
    </header>
  );
}
