import { LinkButton } from '@/components/custom/link-button';
import { CtaBand } from '@/components/shared/cta-band';
import { DetailRows } from '@/components/shared/detail-rows';
import { PageHero } from '@/components/shared/page-hero';
import { Container, Section } from '@/components/shared/section';
import { ServiceJsonLd } from '@/components/shared/service-json-ld';
import { SplitSection } from '@/components/shared/split-section';
import { CheckList } from '@/components/shared/check-list';
import { enquiryHref } from '@/config/enquiries';
import { labserve } from '@/config/labserve';
import { pageMetadata } from '@/config/site';
import { RelatedArticles } from '@/features/labserve/related-articles';
import { StatBand } from '@/features/labserve/stat-band';

const lead =
  'Pay monthly, yearly, by the project or by the hour. Each plan is quoted for your instruments.';

export const metadata = pageMetadata({
  title: 'Multi-vendor instrument service contracts',
  description: lead,
  path: labserve.plans,
});

const plans = [
  {
    name: 'Subscription',
    detail: 'Analytical Instrument Services (AIS)',
    pay: 'Flat monthly fee',
    best: 'Labs that can’t afford surprise repair bills',
    includes:
      'Preventive maintenance, repairs, remote monitoring, loaner units, unlimited phone support and priority scheduling',
  },
  {
    name: 'Annual contract',
    pay: 'Fixed yearly cost',
    best: 'Labs that budget once a year',
    includes: 'Coverage tailored to your instruments and schedule',
  },
  {
    name: 'Project',
    pay: 'Fixed price for a fixed scope',
    best: 'Installations, validations and audit preparation',
    includes: 'The work and records defined in your quotation',
  },
  {
    name: 'Block hours',
    pay: 'Hours bought in advance',
    best: 'Occasional support and advice',
    includes: 'Time to use as needs come up',
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        trail={[
          { label: 'Services', href: labserve.services },
          { label: 'Service plans', href: labserve.plans },
        ]}
        title='A service plan that fits how your lab spends'
        lead={lead}
        image='service-plans'
      >
        <LinkButton href={enquiryHref('plan')} size='lg'>
          Get a plan quote
        </LinkButton>
      </PageHero>

      <Section>
        <Container className='flex flex-col gap-10'>
          <h2 className='type-h2'>Four ways to work together</h2>
          <div>
            <table className='type-body w-full border-collapse text-left max-md:block'>
              <thead className='max-md:sr-only'>
                <tr className='type-label border-border-strong border-b'>
                  <th scope='col' className='py-4 pr-6'>
                    Plan
                  </th>
                  <th scope='col' className='py-4 pr-6'>
                    How you pay
                  </th>
                  <th scope='col' className='py-4 pr-6'>
                    Suits
                  </th>
                  <th scope='col' className='py-4'>
                    What’s included
                  </th>
                </tr>
              </thead>
              <tbody className='max-md:block'>
                {plans.map(plan => (
                  <tr
                    key={plan.name}
                    className='border-border-divider border-b align-top max-md:flex max-md:flex-col max-md:gap-2 max-md:py-6'
                  >
                    <th scope='row' className='md:w-1/5 md:py-6 md:pr-6'>
                      <span className='type-h3 block'>{plan.name}</span>
                      {plan.detail && (
                        <span className='type-caption text-fg-muted'>
                          {plan.detail}
                        </span>
                      )}
                    </th>
                    <td className='md:w-1/5 md:py-6 md:pr-6'>{plan.pay}</td>
                    <td className='text-fg-secondary md:w-1/4 md:py-6 md:pr-6'>
                      {plan.best}
                    </td>
                    <td className='text-fg-secondary md:py-6'>
                      {plan.includes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      <Section ground='inset'>
        <Container className='flex flex-col gap-10'>
          <h2 className='type-h2 max-w-2xl text-balance'>
            Priced against the manufacturer
          </h2>
          <StatBand ids={['price', 'multiYear', 'instruments']} />
        </Container>
      </Section>

      <SplitSection
        title='Is a contract worth it for this instrument?'
        image='agilent-gc'
      >
        <p className='type-body text-fg-secondary max-w-prose'>
          Not every system needs one. Before you sign with anyone, ask:
        </p>
        <CheckList
          items={[
            'How often has it failed, and what did each repair cost?',
            'What does a day without it cost the laboratory?',
            'Can your own staff handle routine maintenance?',
          ]}
        />
        <LinkButton
          href='/resources/laboratory-instrument-contract-consideration'
          variant='outline'
        >
          Read the contract guide
        </LinkButton>
      </SplitSection>

      <Section ground='inset'>
        <Container className='grid gap-12 lg:grid-cols-2 lg:gap-20'>
          <div className='flex flex-col gap-5'>
            <h2 className='type-h2 text-balance'>What a plan doesn’t cover</h2>
            <p className='type-body text-fg-secondary max-w-prose'>
              Exclusions decide what a contract is worth, so compare them before
              the price. Unless your quotation says otherwise, these are outside
              a LabServe plan:
            </p>
            <ul className='type-body text-fg-secondary marker:text-fg-muted flex list-disc flex-col gap-3 pl-5'>
              <li>Board-level repair, fabrication and custom engineering</li>
              <li>Software updates, compatibility work and revalidation</li>
              <li>Certified calibration</li>
              <li>
                Faults caused by the power supply, gas purity or room conditions
              </li>
            </ul>
          </div>
          <div id='purchasing' className='flex scroll-mt-20 flex-col gap-5'>
            <h2 className='type-h2'>For your purchasing team</h2>
            <DetailRows
              items={[
                {
                  title: 'Supplier',
                  body: 'LabServe Consulting Inc., Albany, New York',
                },
                { title: 'Insurance', body: 'Fully insured' },
                {
                  title: 'Payment',
                  body: 'Net 30, unless the invoice says otherwise',
                },
                { title: 'Warranty', body: '30 days on workmanship' },
                {
                  title: 'Terms',
                  body: 'Master terms of service, governed by New York law',
                  href: '/policies/legal',
                },
              ]}
            />
          </div>
        </Container>
      </Section>

      <RelatedArticles service='plans' />
      <CtaBand
        title='Get a price for your instruments'
        body='Send a list with make, model and age. LabServe will suggest a plan and quote it.'
        action={{ label: 'Get a plan quote', href: enquiryHref('plan') }}
      />
      <ServiceJsonLd
        name='Instrument service plans'
        description={lead}
        path={labserve.plans}
      />
    </>
  );
}
