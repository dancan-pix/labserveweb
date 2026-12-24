import { PageHeader } from '@/components/shared/page-header';
import { Container, Section } from '@/components/shared/section';
import { ContactForm } from '@/features/labserve/contact-form';
import { labserve } from '@/config/labserve';

export const metadata = {
  title: { absolute: 'Book a consultation | LabServe Consulting' },
};

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow={labserve.name}
        title='Book a free consultation'
        lead='Choose a one-hour appointment to discuss your instruments, a new laboratory or an upcoming project.'
      />
      <Section>
        <Container className='max-w-2xl'>
          <ContactForm booking />
        </Container>
      </Section>
    </>
  );
}
