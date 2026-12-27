import { CheckList } from '@/components/shared/check-list';
import { PageHero } from '@/components/shared/page-hero';
import { Container, Section } from '@/components/shared/section';
import { labserve, telHref } from '@/config/labserve';
import { pageMetadata } from '@/config/site';
import { ContactForm } from '@/features/labserve/contact-form';

const lead =
  'One hour with LabServe to talk through an instrument, a new laboratory or a project.';

export const metadata = pageMetadata({
  title: 'Book a free consultation',
  description: lead,
  path: labserve.booking,
});

export default function Page() {
  return (
    <>
      <PageHero
        trail={[{ label: 'Book a consultation', href: labserve.booking }]}
        title='Book a free consultation'
        lead={lead}
      />
      <Section>
        <Container className='grid gap-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-24'>
          <div className='flex flex-col gap-6'>
            <h2 className='type-h2'>Choose a time</h2>
            <ContactForm booking />
          </div>
          <div className='bg-surface-brand-soft flex flex-col gap-5 self-start rounded-2xl p-6 sm:p-8'>
            <h2 className='type-h3'>Useful to have with you</h2>
            <CheckList
              items={[
                'Instrument makes, models and ages',
                'A recent chromatogram or error message',
                'Audit or project dates',
                'What you’ve already tried',
              ]}
            />
            <p className='type-body text-fg-secondary'>
              Can’t wait for an appointment? Call{' '}
              <a
                href={telHref}
                className='text-fg-link whitespace-nowrap underline underline-offset-4'
              >
                {labserve.phone}
              </a>
              .
            </p>
          </div>
        </Container>
      </Section>
    </>
  );
}
