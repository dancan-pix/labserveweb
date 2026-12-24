import { PageHeader } from '@/components/shared/page-header';
import { Container, Section } from '@/components/shared/section';
import { ArticleDirectory } from '@/features/labserve/article-directory';

export const metadata = {
  title: { absolute: 'Laboratory resources | LabServe Consulting' },
  description:
    'Read LabServe’s guides to troubleshooting, equipment decisions and laboratory operations.',
};

export default function Page() {
  return (
    <>
      <PageHeader
        eyebrow='LabServe Consulting'
        title='Laboratory resources'
        lead={metadata.description}
      />
      <Section>
        <Container>
          <ArticleDirectory />
        </Container>
      </Section>
    </>
  );
}
