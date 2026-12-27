import { LinkButton } from '@/components/custom/link-button';
import { CheckList } from '@/components/shared/check-list';
import { CtaBand } from '@/components/shared/cta-band';
import { DetailRows } from '@/components/shared/detail-rows';
import { PageHero } from '@/components/shared/page-hero';
import { ProcessSteps } from '@/components/shared/process-steps';
import { Container, Section } from '@/components/shared/section';
import { ServiceJsonLd } from '@/components/shared/service-json-ld';
import { SplitSection } from '@/components/shared/split-section';
import { enquiryHref } from '@/config/enquiries';
import { labserve } from '@/config/labserve';
import { serviceSteps } from '@/config/process';
import { pageMetadata } from '@/config/site';
import { RelatedArticles } from '@/features/labserve/related-articles';
import { SymptomExplorer } from '@/features/labserve/symptom-explorer';

const lead =
  'On-site repair, preventive maintenance and installation for chromatography and mass spectrometry systems, current or discontinued.';

export const metadata = pageMetadata({
  title: 'GC, HPLC and mass spectrometer repair',
  description: lead,
  path: labserve.instruments,
});

export default function Page() {
  return (
    <>
      <PageHero
        trail={[
          { label: 'Services', href: labserve.services },
          { label: 'Instrument service', href: labserve.instruments },
        ]}
        title='Get your GC, LC or mass spec running again'
        lead={lead}
        image='instrument-service'
      >
        <LinkButton href={enquiryHref('repair')} size='lg'>
          Request a repair
        </LinkButton>
        <LinkButton
          href={enquiryHref('maintenance')}
          size='lg'
          variant='outline'
        >
          Plan maintenance
        </LinkButton>
      </PageHero>

      <SplitSection id='repair' title='Repair' image='gc-inlet-service'>
        <p className='type-body text-fg-secondary max-w-prose'>
          Repairs start with free remote troubleshooting. If the instrument
          needs a visit, an engineer comes to your laboratory, finds the cause
          and fixes it with OEM-quality parts.
        </p>
        <CheckList
          items={[
            'Diagnosis and part replacement on site',
            'Tuning and optimization before the engineer leaves',
            'Advice on repairing, refurbishing or retiring an older system',
          ]}
        />
      </SplitSection>

      <Section ground='dark'>
        <Container className='flex flex-col gap-10'>
          <h2 className='type-h2 max-w-2xl text-balance'>
            Start with what you’re seeing
          </h2>
          <SymptomExplorer />
        </Container>
      </Section>

      <SplitSection
        id='maintenance'
        title='Preventive maintenance'
        image='service-plans-maintenance'
        imageSide='left'
      >
        <p className='type-body text-fg-secondary max-w-prose'>
          Maintenance on your schedule is easier to live with than a breakdown
          on the instrument’s. The engineer cleans, adjusts and checks the
          system, and replaces worn parts before they fail.
        </p>
        <CheckList
          items={[
            'Follows the manufacturer’s maintenance procedure',
            'Can be combined with operational qualification, so the system is down once',
            'Recorded for your quality system',
          ]}
        />
        <LinkButton href={labserve.plans} variant='outline'>
          See service plans
        </LinkButton>
      </SplitSection>

      <Section ground='inset'>
        <Container className='flex flex-col gap-10'>
          <h2 className='type-h2 max-w-2xl text-balance'>
            Systems LabServe works on
          </h2>
          <DetailRows
            items={[
              {
                title: 'Gas chromatography',
                body: 'GC and GC-MS, with autosamplers and headspace samplers',
              },
              {
                title: 'Liquid chromatography',
                body: 'LC, HPLC, UHPLC and LC-MS/MS',
              },
              { title: 'Elemental analysis', body: 'ICP-OES' },
              {
                title: 'Manufacturers',
                body: 'Agilent, PerkinElmer, Waters, Shimadzu, Thermo Fisher and Teledyne Tekmar. Manufacturer names identify the equipment serviced and don’t imply a partnership.',
              },
              {
                title: 'Older instruments',
                body: 'Service for legacy systems, including those the manufacturer no longer supports.',
              },
            ]}
          />
        </Container>
      </Section>

      <Section>
        <Container className='flex flex-col gap-10'>
          <h2 className='type-h2 max-w-2xl text-balance'>
            Can an independent handle it?
          </h2>
          <DetailRows
            items={[
              {
                title: 'Who does the work',
                body: 'LabServe was founded by an engineer with more than 20 years on GC, LC and MS systems, including time at PerkinElmer and Agilent.',
              },
              {
                title: 'What goes in',
                body: 'OEM-quality parts, fitted to the manufacturer’s procedure. Workmanship is warranted for 30 days.',
              },
              {
                title: 'What we don’t do',
                body: 'Board-level repair, fabrication and custom engineering. If a fault needs the manufacturer, we’ll tell you.',
              },
              {
                title: 'Where we come to you',
                body: 'On site in New York, New England, New Jersey and Pennsylvania.',
                href: labserve.area,
              },
            ]}
          />
        </Container>
      </Section>

      <SplitSection
        id='installation'
        title='Installation, moves and retirement'
        image='gas-panel'
      >
        <p className='type-body text-fg-secondary max-w-prose'>
          LabServe installs new systems, checks the gas and power supply they
          depend on, and documents installation and qualification. When a system
          reaches the end of its life, ask about removal and recycling.
        </p>
        <LinkButton href={labserve.qualification} variant='outline'>
          About qualification
        </LinkButton>
      </SplitSection>

      <Section ground='inset'>
        <Container className='flex flex-col gap-12'>
          <h2 className='type-h2'>How a visit runs</h2>
          <ProcessSteps steps={serviceSteps} />
        </Container>
      </Section>

      <RelatedArticles service='instruments' />
      <CtaBand
        title='Instrument down right now?'
        body='Call with the model and the last thing that changed. Troubleshooting by phone is free.'
        action={{ label: 'Request a repair', href: enquiryHref('repair') }}
      />
      <ServiceJsonLd
        name='Analytical instrument service'
        description={lead}
        path={labserve.instruments}
      />
    </>
  );
}
