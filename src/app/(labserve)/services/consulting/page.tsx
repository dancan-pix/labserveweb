import { LinkButton } from '@/components/custom/link-button';
import { CheckList } from '@/components/shared/check-list';
import { CtaBand } from '@/components/shared/cta-band';
import { DetailRows } from '@/components/shared/detail-rows';
import { PageHero } from '@/components/shared/page-hero';
import { Container, Section } from '@/components/shared/section';
import { ProcessSteps } from '@/components/shared/process-steps';
import { ServiceJsonLd } from '@/components/shared/service-json-ld';
import { SplitSection } from '@/components/shared/split-section';
import { enquiryHref } from '@/config/enquiries';
import { labserve } from '@/config/labserve';
import { pageMetadata } from '@/config/site';
import { RelatedArticles } from '@/features/labserve/related-articles';

const lead =
  'Vendor-neutral advice on starting, equipping and running a laboratory, and training for the people who work in it.';

export const metadata = pageMetadata({
  title: 'Laboratory startup consulting and training',
  description: lead,
  path: labserve.consulting,
});

export default function Page() {
  return (
    <>
      <PageHero
        trail={[
          { label: 'Services', href: labserve.services },
          { label: 'Consulting and training', href: labserve.consulting },
        ]}
        title='Plan the lab before you buy the instruments'
        lead={lead}
        image='consulting-planning'
      >
        <LinkButton href={labserve.booking} size='lg'>
          Book a free consultation
        </LinkButton>
      </PageHero>

      <Section>
        <Container className='flex flex-col gap-10'>
          <h2 className='type-h2 max-w-2xl text-balance'>
            Advice at each stage of a laboratory’s life
          </h2>
          <DetailRows
            items={[
              {
                title: 'Starting up',
                body: 'Facility design, equipment choices, purchasing and budgeting.',
              },
              {
                title: 'Launching methods',
                body: 'Selecting, setting up and validating the methods your clients or research need.',
              },
              {
                title: 'Working better',
                body: 'Lean process mapping, KPI dashboards, and corrective and preventive action (CAPA) that holds.',
              },
              {
                title: 'Choosing systems',
                body: 'Independent advice on instruments and laboratory information systems (LIMS).',
              },
              {
                title: 'Growing',
                body: 'Planning for expansion, and automating repetitive steps where it pays back.',
              },
              {
                title: 'Teaching laboratories',
                body: 'Layouts, instruments and training for academic programs.',
              },
              {
                title: 'Retiring equipment',
                body: 'Deciding when to replace a system, and arranging its removal.',
              },
            ]}
          />
        </Container>
      </Section>

      <Section ground='brand' id='startup' className='scroll-mt-20'>
        <Container className='flex flex-col gap-12'>
          <div className='flex flex-col gap-4 md:flex-row md:items-end md:justify-between'>
            <h2 className='type-h2 max-w-2xl text-balance'>
              A new lab, in the order things need to happen
            </h2>
            <LinkButton href={enquiryHref('startup')}>
              Tell us about your lab
            </LinkButton>
          </div>
          <ProcessSteps
            steps={[
              {
                title: 'Scope',
                body: 'Which tests, for whom, and to which standard. This sets everything after it.',
              },
              {
                title: 'Design',
                body: 'Benches, gas, power and airflow planned around the instruments.',
              },
              {
                title: 'Equip',
                body: 'New or refurbished systems chosen for the methods, not the brand.',
              },
              {
                title: 'Validate',
                body: 'Instruments qualified, methods set up and staff trained.',
              },
              {
                title: 'Prepare',
                body: 'Procedures and records ready for your accreditation assessment.',
              },
            ]}
          />
        </Container>
      </Section>

      <SplitSection
        id='training'
        title='Training on your own instruments'
        image='training-workshop'
        imageSide='left'
        ground='inset'
      >
        <p className='type-body text-fg-secondary max-w-prose'>
          Analysts who understand the instrument solve small problems before
          they become service calls. Courses run at your site, online or as a
          mix, and end with a certificate of completion.
        </p>
        <CheckList
          items={[
            'Instrument theory and troubleshooting',
            'Method development bootcamps',
            'Data integrity and documentation, including ALCOA+',
          ]}
        />
        <LinkButton href={enquiryHref('training')} variant='outline'>
          Ask about training
        </LinkButton>
      </SplitSection>

      <RelatedArticles service='consulting' />
      <CtaBand
        title='Planning something new?'
        body='Bring a floor plan, an equipment list or just an idea. The first hour is free.'
      />
      <ServiceJsonLd
        name='Laboratory consulting and training'
        description={lead}
        path={labserve.consulting}
      />
    </>
  );
}
