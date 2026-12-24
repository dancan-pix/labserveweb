import { DisplayHeading } from '@/components/shared/display-heading';
import { LinkButton } from '@/components/custom/link-button';
import { Container } from '@/components/shared/section';
import { labserve } from '@/config/labserve';
import { Chromatogram } from '@/features/labserve/chromatogram';

export function HomeHero() {
  return (
    <section className='bg-wash-soft'>
      <Container className='grid items-center gap-8 py-8 lg:grid-cols-2 lg:gap-12 lg:py-10'>
        <div className='flex flex-col items-start gap-4'>
          <p className='type-overline text-fg-accent'>
            LabServe Consulting · Albany, New York
          </p>
          <DisplayHeading as='h1' size='h1' align='start'>
            {labserve.tagline}
          </DisplayHeading>
          <p className='type-lead text-fg-secondary'>{labserve.description}</p>
          <div className='flex flex-wrap gap-3'>
            <LinkButton href={labserve.booking} size='lg'>
              Book a free consultation
            </LinkButton>
            <LinkButton
              href={labserve.testingRequests}
              size='lg'
              variant='outline'
            >
              Request testing
            </LinkButton>
          </div>
          <a
            className='type-label text-fg-link hover:underline'
            href={labserve.contact}
          >
            Need a repair? Contact instrument support
          </a>
        </div>
        <Chromatogram />
      </Container>
    </section>
  );
}
