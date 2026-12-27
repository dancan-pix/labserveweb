import { SiteFooter } from '@/components/app-shell/site-footer';
import { SiteHeader } from '@/components/app-shell/site-header';
import { SkipLink } from '@/components/app-shell/skip-link';
import { LinkButton } from '@/components/custom/link-button';
import { Container } from '@/components/shared/section';
import { labserve } from '@/config/labserve';
import { sample, toPath } from '@/lib/chromatogram';

export const metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

/** A run with nothing in it. */
const flat = toPath(
  sample({ peaks: [], background: 0.4, noise: 0.05 }),
  1600,
  80
);

export default function NotFound() {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main
        id='main-content'
        className='bg-surface-brand flex flex-1 flex-col justify-between'
      >
        <Container className='flex flex-col items-start gap-6 py-20'>
          <h1 className='type-display max-w-3xl text-balance'>
            No peak at this address
          </h1>
          <p className='type-lead text-fg-secondary max-w-prose'>
            The page may have moved, or the link may be out of date.
          </p>
          <div className='flex flex-wrap gap-3'>
            <LinkButton href='/' size='lg'>
              Go to the home page
            </LinkButton>
            <LinkButton href={labserve.contact} size='lg' variant='outline'>
              Contact LabServe
            </LinkButton>
          </div>
        </Container>
        <svg
          aria-hidden
          focusable='false'
          viewBox='0 0 1600 80'
          preserveAspectRatio='none'
          className='h-20 w-full'
        >
          <path
            d={flat}
            fill='none'
            stroke='currentColor'
            strokeWidth='2.5'
            vectorEffect='non-scaling-stroke'
          />
        </svg>
      </main>
      <SiteFooter />
    </>
  );
}
