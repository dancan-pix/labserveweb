import Link from 'next/link';

import { LinkButton } from '@/components/custom/link-button';
import { CheckList } from '@/components/shared/check-list';
import { CtaBand } from '@/components/shared/cta-band';
import { DetailRows } from '@/components/shared/detail-rows';
import { PageHero } from '@/components/shared/page-hero';
import { Container, Section } from '@/components/shared/section';
import { ServiceJsonLd } from '@/components/shared/service-json-ld';
import { SplitSection } from '@/components/shared/split-section';
import { enquiryHref } from '@/config/enquiries';
import { labserve } from '@/config/labserve';
import { pageMetadata } from '@/config/site';

const lead =
  'Practical help with ISO 17025, ELAP and GMP preparation, method validation and data integrity.';

export const metadata = pageMetadata({
  title: 'Laboratory compliance and method validation',
  description: lead,
  path: labserve.compliance,
});

export default function Page() {
  return (
    <>
      <PageHero
        trail={[
          { label: 'Services', href: labserve.services },
          { label: 'Compliance and validation', href: labserve.compliance },
        ]}
        title='Walk into the audit knowing what’s in the file'
        lead={lead}
        image='compliance-records'
      >
        <LinkButton href={enquiryHref('compliance')} size='lg'>
          Talk about your audit
        </LinkButton>
      </PageHero>

      <Section>
        <Container className='flex flex-col gap-10'>
          <h2 className='type-h2 max-w-2xl text-balance'>
            Where LabServe can help
          </h2>
          <DetailRows
            items={[
              {
                title: 'ISO 17025 and ELAP',
                body: 'Gap assessments, written procedures and coaching for the people who will meet the assessor.',
              },
              {
                title: 'GLP and GMP',
                body: 'Instrument qualification, validation protocols and service records for regulated laboratories.',
              },
              {
                title: 'Data integrity',
                body: 'Documentation practices based on ALCOA+ principles, and support for 21 CFR Part 11 requirements such as electronic signatures.',
              },
              {
                title: 'Traceable service records',
                body: 'Maintenance and qualification written up so you can show what was done, when and against which criteria.',
              },
            ]}
          />
        </Container>
      </Section>

      <SplitSection
        id='methods'
        title='Method launch and validation'
        image='method-validation'
        imageSide='left'
        ground='inset'
      >
        <p className='type-body text-fg-secondary max-w-prose'>
          Bring a new method into use with someone who knows both the chemistry
          and the instrument. LabServe supports EPA methods and custom LC-MS/MS
          work.
        </p>
        <CheckList
          items={[
            'EPA 533 and 537.1: PFAS in drinking water',
            'EPA 1633: PFAS in water, solids and tissue',
            'EPA 522: 1,4-dioxane in drinking water',
            'EPA 8260: volatile organic compounds',
          ]}
        />
      </SplitSection>

      <Section>
        <Container className='flex flex-col gap-5'>
          <h2 className='type-h3'>Who is responsible for what</h2>
          <p className='type-body text-fg-secondary max-w-prose'>
            LabServe prepares, trains and documents. Your laboratory remains
            responsible for method suitability, regulatory compliance and its
            accreditation, and the accrediting body makes the decision. The{' '}
            <Link
              href='/policies/legal'
              className='text-fg-link underline underline-offset-4'
            >
              terms of service
            </Link>{' '}
            set this out in full.
          </p>
        </Container>
      </Section>

      <SplitSection
        title='Five ISO 17025 traps, and how to avoid them'
        image='calibration-records-compliance'
        ground='inset'
      >
        <p className='type-body text-fg-secondary max-w-prose'>
          Scope creep, thin competence records, missed internal audits: the
          problems LabServe’s engineers see most often in first-time
          applications, with a fix for each.
        </p>
        <LinkButton
          href='/resources/iso-17025-5-hidden-pitfalls'
          variant='outline'
        >
          Read the article
        </LinkButton>
      </SplitSection>
      <CtaBand
        title='Have an audit date?'
        body='Tell us the standard and the date. A gap assessment shows what needs attention first.'
        action={{
          label: 'Talk about your audit',
          href: enquiryHref('compliance'),
        }}
      />
      <ServiceJsonLd
        name='Laboratory compliance and method validation support'
        description={lead}
        path={labserve.compliance}
      />
    </>
  );
}
