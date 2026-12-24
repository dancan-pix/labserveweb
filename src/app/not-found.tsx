import { LinkButton } from '@/components/custom/link-button';
import { Eyebrow } from '@/components/shared/eyebrow';
import { Container, Section } from '@/components/shared/section';

export const metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <Section className='flex flex-1 items-center'>
      <Container className='flex max-w-xl flex-col items-start gap-5'>
        <Eyebrow>Error 404</Eyebrow>
        <h1 className='type-h1 text-fg'>That page does not exist</h1>
        <p className='type-body text-fg-muted max-w-prose'>
          The address may have changed, or the link that brought you here may be
          out of date.
        </p>
        <LinkButton href='/' size='lg'>
          Go to the homepage
        </LinkButton>
      </Container>
    </Section>
  );
}
