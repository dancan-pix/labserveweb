import { LinkButton } from '@/components/custom/link-button';
import { CheckList } from '@/components/shared/check-list';
import { CtaBand } from '@/components/shared/cta-band';
import { DetailRows } from '@/components/shared/detail-rows';
import { FaqList } from '@/components/shared/faq-list';
import { PageHero } from '@/components/shared/page-hero';
import { ProcessSteps } from '@/components/shared/process-steps';
import { Container, Section } from '@/components/shared/section';
import { ServiceJsonLd } from '@/components/shared/service-json-ld';
import { SplitSection } from '@/components/shared/split-section';
import { enquiryHref } from '@/config/enquiries';
import { qualificationFaqs } from '@/config/faqs';
import { labserve } from '@/config/labserve';
import { pageMetadata } from '@/config/site';

const lead =
  'Independent operational qualification for chromatography, mass spectrometry and spectroscopy systems, whoever made or maintains them.';

export const metadata = pageMetadata({
  title: 'Third-party HPLC and GC operational qualification',
  description: lead,
  path: labserve.qualification,
});

export default function Page() {
  return (
    <>
      <PageHero
        trail={[
          { label: 'Services', href: labserve.services },
          { label: 'Qualification', href: labserve.qualification },
        ]}
        title='Prove the instrument performs, then prove it on paper'
        lead={lead}
        image='agilent-gc-ms'
      >
        <LinkButton href={enquiryHref('qualification')} size='lg'>
          Request an OQ quote
        </LinkButton>
      </PageHero>

      <Section>
        <Container className='grid gap-12 lg:grid-cols-2 lg:gap-20'>
          <div className='flex flex-col gap-5'>
            <h2 className='type-h2 text-balance'>What gets tested</h2>
            <p className='type-body text-fg-secondary max-w-prose'>
              Operational qualification shows that a system works within defined
              limits across the range you use. It supports laboratories working
              to cGMP, GLP and ISO 17025.
            </p>
            <CheckList
              items={[
                'Flow accuracy',
                'Temperature control',
                'Detector performance',
                'Precision',
                'Linearity',
              ]}
            />
          </div>
          <DetailRows
            items={[
              {
                title: 'Gas chromatography',
                body: 'GC, GC/MS, headspace GC and GC/MS/MS',
              },
              {
                title: 'Liquid chromatography',
                body: 'HPLC, UHPLC/UPLC, LC/MS and LC/MS/MS',
              },
              {
                title: 'Spectroscopy and more',
                body: 'UV-Vis, TOC and ICP. Ask about other systems.',
              },
            ]}
          />
        </Container>
      </Section>

      <Section ground='inset'>
        <Container className='flex flex-col gap-12'>
          <h2 className='type-h2'>From review to report</h2>
          <ProcessSteps
            steps={[
              {
                title: 'Review',
                body: 'We look at how you use the system and what your quality system asks for.',
              },
              {
                title: 'Verify',
                body: 'The engineer checks the instrument’s condition and configuration.',
              },
              {
                title: 'Evaluate',
                body: 'Standardized tests measure performance against set criteria.',
              },
              {
                title: 'Document',
                body: 'Results are recorded as pass or fail and reviewed before the engineer leaves.',
              },
              {
                title: 'Support',
                body: 'If something fails, we help find the cause and requalify.',
              },
            ]}
          />
        </Container>
      </Section>

      <SplitSection
        title='A report an auditor can follow'
        image='calibration-records'
      >
        <p className='type-body text-fg-secondary max-w-prose'>
          LabServe’s V:KIT protocols keep testing standardized, repeatable and
          traceable, so this year’s results can be compared with last year’s.
          Each report includes:
        </p>
        <CheckList
          items={[
            'Instrument identification',
            'Test procedures and acceptance criteria',
            'Measurements, with a pass or fail result for each',
            'Observations and recommendations',
          ]}
        />
      </SplitSection>

      <Section ground='inset'>
        <Container className='grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-20'>
          <h2 className='type-h2 text-balance'>Questions about OQ</h2>
          <FaqList items={qualificationFaqs} />
        </Container>
      </Section>

      <CtaBand
        title='Is a qualification coming due?'
        body='Send the instrument list and the date. OQ can be done on the same visit as preventive maintenance.'
        action={{
          label: 'Request an OQ quote',
          href: enquiryHref('qualification'),
        }}
      />
      <ServiceJsonLd
        name='Operational qualification'
        description={lead}
        path={labserve.qualification}
      />
    </>
  );
}
