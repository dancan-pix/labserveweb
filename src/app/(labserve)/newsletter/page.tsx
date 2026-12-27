import { PageHero } from '@/components/shared/page-hero';
import { Container, Section } from '@/components/shared/section';
import { pageMetadata } from '@/config/site';
import { NewsletterForm } from '@/features/labserve/newsletter-form';

const lead =
  'Practical notes on instrument maintenance, troubleshooting and running a laboratory.';

export const metadata = pageMetadata({
  title: 'Newsletter',
  description: lead,
  path: '/newsletter',
});

export default function Page() {
  return (
    <>
      <PageHero
        trail={[{ label: 'Newsletter', href: '/newsletter' }]}
        title='The LabServe newsletter'
        lead={lead}
      />
      <Section>
        <Container>
          <div className='max-w-xl'>
            <NewsletterForm />
          </div>
        </Container>
      </Section>
    </>
  );
}
