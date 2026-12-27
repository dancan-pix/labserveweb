import { LinkButton } from '@/components/custom/link-button';
import { DisplayHeading } from '@/components/shared/display-heading';
import { MediaFrame } from '@/components/shared/media-frame';
import { Container } from '@/components/shared/section';
import { labserve } from '@/config/labserve';
import { enquiryHref } from '@/config/enquiries';
import { ServiceTrace } from '@/features/home/service-trace';

export function HomeHero() {
  return (
    <section className='bg-surface-brand overflow-hidden'>
      <Container className='grid items-center gap-10 pt-10 pb-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14 lg:pt-16'>
        <div className='rise-children flex flex-col items-start gap-6'>
          <DisplayHeading as='h1' size='display' align='start'>
            When an instrument stops, your lab shouldn’t.
          </DisplayHeading>
          <p className='type-lead text-fg-secondary max-w-prose'>
            LabServe repairs, maintains and qualifies GC, LC and mass
            spectrometry systems across New York and the Northeast. Tell us what
            happened and start with free remote troubleshooting.
          </p>
          <div className='flex flex-wrap gap-3'>
            <LinkButton href={enquiryHref('repair')} size='lg'>
              Get help with an instrument
            </LinkButton>
            <LinkButton href={labserve.booking} size='lg' variant='outline'>
              Book a free consultation
            </LinkButton>
          </div>
        </div>
        <div className='frame settle overflow-hidden'>
          <MediaFrame
            id='home-hero'
            preload
            ratio='5 / 4'
            sizes='(min-width: 64rem) 40rem, 100vw'
            className='rounded-none'
            imageClassName='object-[72%_center]'
          />
        </div>
      </Container>
      <ServiceTrace />
    </section>
  );
}
