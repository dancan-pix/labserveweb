import { LinkButton } from '@/components/custom/link-button';
import { CtaBand } from '@/components/shared/cta-band';
import { DetailRows } from '@/components/shared/detail-rows';
import { PageHero } from '@/components/shared/page-hero';
import { Container, Section } from '@/components/shared/section';
import { ServiceJsonLd } from '@/components/shared/service-json-ld';
import { SplitSection } from '@/components/shared/split-section';
import { CheckList } from '@/components/shared/check-list';
import { regions } from '@/config/coverage';
import { enquiryHref } from '@/config/enquiries';
import { labserve } from '@/config/labserve';
import { pageMetadata } from '@/config/site';
import { CoverageMap } from '@/features/labserve/coverage-map';

const lead =
  'GC, LC and mass spectrometry service across New York, New England, New Jersey and Pennsylvania, from a base in Albany.';

export const metadata = pageMetadata({
  title: 'Instrument service in New York and New England',
  description: lead,
  path: labserve.area,
});

export default function Page() {
  return (
    <>
      <PageHero
        trail={[{ label: 'Service area', href: labserve.area }]}
        title='An engineer who can get to your lab'
        lead={lead}
        image='albany-hub'
      >
        <LinkButton href={enquiryHref('repair')} size='lg'>
          Get help with an instrument
        </LinkButton>
      </PageHero>

      <Section>
        <Container className='flex flex-col gap-10'>
          <h2 className='type-h2'>Find your state</h2>
          <CoverageMap />
        </Container>
      </Section>

      <Section ground='inset'>
        <Container className='flex flex-col gap-10'>
          <h2 className='type-h2 max-w-2xl text-balance'>
            How each region is served
          </h2>
          <DetailRows
            items={regions.map(region => ({
              title: region.name,
              body: `${region.role}. ${region.body}`,
            }))}
          />
        </Container>
      </Section>

      <SplitSection
        title='Outside the Northeast?'
        image='phone-support'
        imageSide='left'
      >
        <p className='type-body text-fg-secondary max-w-prose'>
          Much of the work doesn’t need a visit. LabServe works remotely with
          laboratories anywhere on:
        </p>
        <CheckList
          items={[
            'Troubleshooting by phone or video',
            'Lab planning, workflow and compliance advice',
            'Online training',
          ]}
        />
      </SplitSection>

      <CtaBand
        title='Tell us where you are'
        body='Include your town, the instrument model and what’s wrong. We’ll tell you how we can cover it.'
        action={{ label: 'Contact LabServe', href: labserve.contact }}
      />
      <ServiceJsonLd
        name='On-site analytical instrument service'
        description={lead}
        path={labserve.area}
      />
    </>
  );
}
