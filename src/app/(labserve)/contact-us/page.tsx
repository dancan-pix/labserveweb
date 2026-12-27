import { LinkButton } from '@/components/custom/link-button';
import { PageHero } from '@/components/shared/page-hero';
import { Container, Section } from '@/components/shared/section';
import { labserve, telHref } from '@/config/labserve';
import { pageMetadata } from '@/config/site';
import { ContactForm } from '@/features/labserve/contact-form';

export const metadata = pageMetadata({
  title: 'Contact LabServe',
  description:
    'Get help with an instrument, ask about a service or plan a project. Call, email or send a message.',
  path: labserve.contact,
});

export default function Page() {
  return (
    <>
      <PageHero
        trail={[{ label: 'Contact', href: labserve.contact }]}
        title='Tell us what’s happening'
        lead='The instrument, the symptom and when it started are enough to begin. Remote troubleshooting is free.'
      />
      <Section>
        <Container className='grid gap-14 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:grid-rows-[auto_1fr] lg:gap-x-24 lg:gap-y-10'>
          <div className='bg-surface-brand flex flex-col gap-4 self-start rounded-2xl p-6 sm:p-8 lg:col-start-2 lg:row-start-1'>
            <h2 className='type-h3'>Instrument down? Call.</h2>
            <a
              href={telHref}
              className='type-h2 underline-offset-8 hover:underline'
            >
              {labserve.phone}
            </a>
            <p className='type-body text-fg-secondary'>
              Monday to Friday, 8 am to 6 pm Eastern
            </p>
            <a
              href={'mailto:' + labserve.email}
              className='type-body text-fg-link break-words underline underline-offset-4'
            >
              {labserve.email}
            </a>
          </div>
          <div className='flex flex-col gap-6 lg:col-start-1 lg:row-span-2 lg:row-start-1'>
            <h2 className='type-h2'>Send a message</h2>
            <ContactForm />
          </div>
          <div className='flex flex-col gap-8 lg:col-start-2'>
            <div className='flex flex-col items-start gap-3'>
              <h2 className='type-h3'>Prefer to talk it through?</h2>
              <p className='type-body text-fg-secondary'>
                Book an hour to discuss an instrument, a new laboratory or an
                audit. There’s no charge.
              </p>
              <LinkButton href={labserve.booking} variant='outline'>
                Book a free consultation
              </LinkButton>
            </div>
            <div className='flex flex-col items-start gap-3'>
              <h2 className='type-h3'>Sending samples?</h2>
              <p className='type-body text-fg-secondary'>
                Ask for collection and shipping instructions first. Please don’t
                ship until the request is accepted.
              </p>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
