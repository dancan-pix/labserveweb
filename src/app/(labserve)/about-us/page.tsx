import { LinkButton } from '@/components/custom/link-button';
import { CheckList } from '@/components/shared/check-list';
import { CtaBand } from '@/components/shared/cta-band';
import { DetailRows } from '@/components/shared/detail-rows';
import { MediaFrame } from '@/components/shared/media-frame';
import { PageHero } from '@/components/shared/page-hero';
import { Container, Section } from '@/components/shared/section';
import { labserve } from '@/config/labserve';
import type { MediaId } from '@/config/media';
import { pageMetadata } from '@/config/site';
import { CoverageMap } from '@/features/labserve/coverage-map';
import { StatBand } from '@/features/labserve/stat-band';

const lead =
  'LabServe is an independent laboratory service company, founded in Albany, New York in 2016.';

export const metadata = pageMetadata({
  title: 'About LabServe',
  description: lead,
  path: labserve.about,
});

const leaders: { image: MediaId; name: string; role: string; bio: string }[] = [
  {
    image: 'edward-smathers',
    name: 'Edward Smathers',
    role: 'Founder',
    bio: 'Edward has more than 20 years of experience with GC, LC and MS systems, starting at Gentech Scientific and continuing at PerkinElmer and Agilent. Areas of focus: troubleshooting, maintenance and qualification, and getting methods ready to run.',
  },
  {
    image: 'bhrugesh-patel',
    name: 'Bhrugesh “Bruce” Patel',
    role: 'Vice President and Chief Operating Officer',
    bio: 'Bruce works with environmental, pharmaceutical, academic and cannabis laboratories on troubleshooting, method readiness and day-to-day performance.',
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        trail={[{ label: 'About', href: labserve.about }]}
        title='Started by an engineer, for labs that can’t wait'
        lead={lead}
        image='albany-hub'
      >
        <LinkButton href={labserve.booking} size='lg'>
          Book a free consultation
        </LinkButton>
      </PageHero>

      <Section>
        <Container className='grid gap-10 lg:grid-cols-2 lg:gap-20'>
          <h2 className='type-h2 text-balance'>
            Manufacturers have lead times. Laboratories have samples.
          </h2>
          <div className='type-lead text-fg-secondary flex max-w-prose flex-col gap-5'>
            <p>
              LabServe started as one engineer closing the gap between the two.
              It has grown into a team that covers instruments, compliance and
              the way a laboratory works.
            </p>
            <p>
              The mission is to help scientific laboratories reach peak
              accuracy, compliance and efficiency. The ambition is to be the
              Northeast’s most trusted laboratory service partner.
            </p>
          </div>
        </Container>
      </Section>

      <Section ground='brand' id='team' className='scroll-mt-20'>
        <Container className='flex flex-col gap-12'>
          <h2 className='type-h2'>Who you’ll work with</h2>
          <ul data-reveal='stagger' className='grid gap-12 lg:grid-cols-2'>
            {leaders.map(person => (
              <li
                key={person.name}
                className='grid gap-6 sm:grid-cols-[14rem_minmax(0,1fr)] sm:items-start'
              >
                <div className='frame overflow-hidden'>
                  <MediaFrame
                    id={person.image}
                    className='rounded-none'
                    sizes='(min-width: 40rem) 14rem, 100vw'
                  />
                </div>
                <div className='flex flex-col gap-2'>
                  <h3 className='type-h3'>{person.name}</h3>
                  <p className='type-label text-fg-secondary'>{person.role}</p>
                  <p className='type-body text-fg-secondary'>{person.bio}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className='type-body text-fg-secondary max-w-prose'>
            Behind them are five senior engineers, a compliance specialist and a
            network of partners across the United States.
          </p>
        </Container>
      </Section>

      <Section>
        <Container className='flex flex-col gap-10'>
          <h2 className='type-h2'>How we work</h2>
          <DetailRows
            items={[
              {
                title: 'Partnership',
                body: 'We work alongside your team and share what we learn.',
              },
              {
                title: 'Clarity',
                body: 'You’ll know what we found, what it costs and what can wait.',
              },
              {
                title: 'Precision',
                body: 'We work to defined criteria and record the results.',
              },
              {
                title: 'Community',
                body: 'We publish what we see in the field, so other labs can use it.',
              },
              {
                title: 'Integrity',
                body: 'If you don’t need the service, we’ll say so.',
              },
            ]}
          />
        </Container>
      </Section>

      <Section ground='inset'>
        <Container className='flex flex-col gap-12'>
          <StatBand
            ids={['experience', 'instruments', 'multiYear', 'response']}
          />
        </Container>
      </Section>

      <Section>
        <Container className='grid gap-12 lg:grid-cols-2 lg:gap-20'>
          <div className='flex flex-col gap-5'>
            <h2 className='type-h2'>A good fit</h2>
            <CheckList
              items={[
                'You want instruments maintained, not only repaired',
                'Your records have to stand up to an audit',
                'You’d like one team that knows your whole laboratory',
              ]}
            />
          </div>
          <div className='flex flex-col gap-5'>
            <h2 className='type-h2'>Probably not</h2>
            <ul className='type-body text-fg-secondary marker:text-fg-muted flex list-disc flex-col gap-3 pl-5'>
              <li>You need the lowest price for a one-time fix</li>
              <li>Documentation and compliance aren’t a priority</li>
              <li>
                The project is outside analytical instruments, such as general
                IT or construction
              </li>
            </ul>
          </div>
        </Container>
      </Section>

      <Section ground='inset' id='coverage' className='scroll-mt-20'>
        <Container className='flex flex-col gap-10'>
          <h2 className='type-h2'>Where we work</h2>
          <CoverageMap />
        </Container>
      </Section>

      <CtaBand
        title='See if we’re a fit'
        body='One hour with LabServe, no charge. Bring your hardest problem.'
      />
    </>
  );
}
