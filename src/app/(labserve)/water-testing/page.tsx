import { LinkButton } from '@/components/custom/link-button';
import { CtaBand } from '@/components/shared/cta-band';
import { PageHero } from '@/components/shared/page-hero';
import { ProcessSteps } from '@/components/shared/process-steps';
import { Container, Section } from '@/components/shared/section';
import { SplitSection } from '@/components/shared/split-section';
import { CheckList } from '@/components/shared/check-list';
import { labserve } from '@/config/labserve';
import { pageMetadata } from '@/config/site';

const lead =
  'Ask LabServe about 1,4-dioxane analysis using EPA Method 522, and agree the details before you collect a sample.';

export const metadata = pageMetadata({
  title: '1,4-dioxane drinking water testing',
  description: lead,
  path: labserve.testing,
});

export default function Page() {
  return (
    <>
      <PageHero
        trail={[{ label: 'Water testing', href: labserve.testing }]}
        title='1,4-dioxane in drinking water'
        lead={lead}
        image='water-sampling'
      >
        <LinkButton href={labserve.testingRequests} size='lg'>
          Request testing
        </LinkButton>
        <LinkButton href={labserve.contact} size='lg' variant='outline'>
          Ask a question first
        </LinkButton>
      </PageHero>
      <Section>
        <Container className='flex flex-col gap-12'>
          <h2 className='type-h2'>How a request works</h2>
          <ProcessSteps
            steps={[
              {
                title: 'Ask',
                body: 'Confirm that the test is available, and the turnaround and reporting you need.',
              },
              {
                title: 'Submit',
                body: 'Connected clients choose their laboratory in the portal, then enter the test, sample count and collection details.',
              },
              {
                title: 'Wait for acceptance',
                body: 'A new request is pending review. Don’t ship samples yet.',
              },
              {
                title: 'Collect and ship',
                body: 'Follow the instructions you receive with the acceptance.',
              },
            ]}
          />
        </Container>
      </Section>
      <SplitSection
        title='Check these before you sample'
        image='industry-environmental-water'
        ground='inset'
        imageSide='left'
      >
        <CheckList
          items={[
            'The accreditation scope that applies to your samples',
            'Collection, preservation and shipping instructions',
            'Holding time and turnaround',
            'The reporting format your regulator expects',
          ]}
        />
      </SplitSection>
      <CtaBand
        title='Already a client?'
        body='Submit a testing request in the portal and follow the laboratory’s decision there.'
        action={{ label: 'Request testing', href: labserve.testingRequests }}
      />
    </>
  );
}
