import Link from 'next/link';

import { LinkButton } from '@/components/custom/link-button';
import { DesktopNav } from '@/components/app-shell/desktop-nav';
import { MobileNav } from '@/components/app-shell/mobile-nav';
import { Container } from '@/components/shared/section';
import { labserve, labserveNav } from '@/config/labserve';
import { Activity } from 'lucide-react';

export function SiteHeader() {
  return (
    <header className='z-header border-border-divider bg-surface-canvas sticky top-0 border-b'>
      <Container className='h-header flex items-center justify-between gap-4'>
        <Link href='/' className='type-h3 flex items-center gap-2'>
          <Activity aria-hidden className='text-fg-accent size-7' /> LabServe
        </Link>
        <DesktopNav sections={labserveNav} />

        <div className='flex items-center gap-3'>
          <LinkButton href={labserve.portal} className='hidden sm:inline-flex'>
            Client portal
          </LinkButton>
          <div className='lg:hidden'>
            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  );
}
