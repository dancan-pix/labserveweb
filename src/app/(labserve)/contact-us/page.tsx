import { ContactForm } from '@/features/labserve/contact-form';
import { Container, Section } from '@/components/shared/section';
import { PageHeader } from '@/components/shared/page-header';
import { LinkButton } from '@/components/custom/link-button';
import { labserve } from '@/config/labserve';

export const metadata = {
  title: { absolute: 'Contact LabServe | LabServe Consulting' },
  description:
    'Talk to the team in Albany, New York about a repair, new installation, training or a testing enquiry.',
};

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow={labserve.name}
        title='Contact LabServe'
        lead={metadata.description}
      >
        <LinkButton href={labserve.booking}>
          Book a free consultation
        </LinkButton>
      </PageHeader>
      <Section>
        <Container className='grid gap-10 lg:grid-cols-2'>
          <div className='flex flex-col items-start gap-4'>
            <h2 className='type-h2'>Instrument support</h2>
            <p className='type-body'>
              For repairs, include the instrument model, symptoms and a good
              time to call. For testing, ask for instructions before collecting
              or shipping samples.
            </p>
            <p className='type-body'>
              Monday–Friday, 8 am–6 pm Eastern. On-site support in the Northeast
              and remote consultations worldwide.
            </p>
            <a
              className='type-label text-fg-link hover:underline'
              href='tel:+18382008142'
            >
              {labserve.phone}
            </a>
            <a
              className='type-label text-fg-link hover:underline'
              href={'mailto:' + labserve.email}
            >
              {labserve.email}
            </a>
            <p className='type-body'>
              LabServe Consulting Inc. · Albany, New York
            </p>
          </div>
          <ContactForm />
        </Container>
      </Section>
    </>
  );
}
