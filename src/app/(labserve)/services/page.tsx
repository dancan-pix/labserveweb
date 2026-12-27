import Link from 'next/link';

import { LinkButton } from '@/components/custom/link-button';
import { CtaBand } from '@/components/shared/cta-band';
import { DetailRows } from '@/components/shared/detail-rows';
import { MediaFrame } from '@/components/shared/media-frame';
import { PageHero } from '@/components/shared/page-hero';
import { ProcessSteps } from '@/components/shared/process-steps';
import { Container, Section } from '@/components/shared/section';
import { enquiryHref } from '@/config/enquiries';
import { labserve } from '@/config/labserve';
import { serviceSteps } from '@/config/process';
import { services } from '@/config/services';
import { pageMetadata } from '@/config/site';
import { StatBand } from '@/features/labserve/stat-band';

const lead =
  'Instrument repair and maintenance, qualification, audit preparation, consulting and backup power, from one independent team.';

export const metadata = pageMetadata({
  title: 'Laboratory services',
  description: lead,
  path: labserve.services,
});

export default function Page() {
  return (
    <>
      <PageHero
        trail={[{ label: 'Services', href: labserve.services }]}
        title='Keep the instruments running and the records ready'
        lead={lead}
        image='agilent-gc'
      >
        <LinkButton href={enquiryHref('repair')} size='lg'>
          Get help with an instrument
        </LinkButton>
        <LinkButton href={labserve.booking} size='lg' variant='outline'>
          Book a consultation
        </LinkButton>
      </PageHero>

      <Section>
        <Container>
          <ul
            data-reveal='stagger'
            className='grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3'
          >
            {services.map((service, i) => (
              <li
                key={service.href}
                className={
                  i === 0
                    ? 'card-lift group relative grid gap-6 sm:col-span-2 lg:col-span-3 lg:grid-cols-2 lg:items-center lg:gap-14'
                    : 'card-lift group relative flex flex-col gap-4'
                }
              >
                <MediaFrame
                  id={service.image}
                  compact
                  decorative
                  contain={service.href === labserve.power}
                  ratio={i === 0 ? '16 / 9' : '4 / 3'}
                />
                <div className='flex flex-col gap-2'>
                  <h2 className={i === 0 ? 'type-h2' : 'type-h3'}>
                    <Link
                      href={service.href}
                      className='underline-offset-4 group-hover:underline after:absolute after:inset-0'
                    >
                      {service.title}
                    </Link>
                  </h2>
                  <p
                    className={
                      i === 0
                        ? 'type-lead text-fg-secondary'
                        : 'type-body text-fg-secondary'
                    }
                  >
                    {service.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section ground='inset'>
        <Container className='flex flex-col gap-12'>
          <h2 className='type-h2 max-w-2xl text-balance'>
            What happens when you call
          </h2>
          <ProcessSteps steps={serviceSteps} />
        </Container>
      </Section>

      <Section>
        <Container className='flex flex-col gap-12'>
          <h2 className='type-h2 max-w-2xl text-balance'>
            What to expect from every engagement
          </h2>
          <DetailRows
            items={[
              {
                title: 'Free troubleshooting',
                body: 'Remote troubleshooting is complimentary. Call or write before you book a visit.',
              },
              {
                title: 'Paperwork you can file',
                body: 'Every service ends with a written record prepared with your next audit in mind.',
              },
              {
                title: 'OEM-quality parts',
                body: 'Repairs use OEM-quality parts, and workmanship is warranted for 30 days.',
              },
              {
                title: 'Insured engineers',
                body: 'LabServe is fully insured to work in your facility.',
              },
            ]}
          />
          <StatBand ids={['price', 'multiYear', 'response']} />
        </Container>
      </Section>

      <CtaBand
        title='Not sure which service fits?'
        body='Describe the problem in your own words. LabServe will suggest a next step.'
        action={{ label: 'Contact LabServe', href: labserve.contact }}
      />
    </>
  );
}
