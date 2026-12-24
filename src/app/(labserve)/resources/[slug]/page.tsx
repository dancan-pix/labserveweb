import Image from 'next/image';
import { LinkButton } from '@/components/custom/link-button';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/shared/page-header';
import { Container, Section } from '@/components/shared/section';
import { labserveArticles } from '@/config/labserve-articles';
import { labserve } from '@/config/labserve';

export function generateStaticParams() {
  return labserveArticles.map(({ slug }) => ({ slug }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = labserveArticles.find(item => item.slug === slug);
  if (!article) notFound();
  return (
    <>
      <PageHeader
        eyebrow='LabServe resources'
        title={article.title}
        lead={article.body}
      />
      <Section>
        <Container className='flex max-w-3xl flex-col gap-6'>
          {article.image && (
            <Image
              src={article.image}
              alt=''
              width={960}
              height={540}
              className='max-h-96 w-full rounded-xl object-contain'
            />
          )}
          {article.sections.map(section => (
            <section className='flex flex-col gap-3' key={section.heading}>
              <h2 className='type-h2'>{section.heading}</h2>
              <p className='type-body text-fg-secondary'>{section.body}</p>
            </section>
          ))}
          {slug === 'a-vapor-volume-calculator-saves-time-and-capital' && (
            <a
              className='type-label text-fg-link hover:underline'
              href='https://www.restek.com/row/tools-and-calculators/tools/solvent-expansion-calculator/'
            >
              Open the Restek solvent expansion calculator
            </a>
          )}
          <LinkButton href={labserve.contact} className='self-start'>
            Ask about your instrument
          </LinkButton>
          <Link
            className='type-label text-fg-link hover:underline'
            href={labserve.resources}
          >
            All resources
          </Link>
        </Container>
      </Section>
    </>
  );
}
