import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { ContentBlocks } from '@/components/shared/content-blocks';
import { PageHero } from '@/components/shared/page-hero';
import { Container, Section } from '@/components/shared/section';
import { pageMetadata } from '@/config/site';
import { policies } from '@/content/policies';
import { formatDate } from '@/features/labserve/article-card';

// Fully static, so an unknown address answers 404 instead of a streamed 200.
export const ensureStatic = 'navigation';

export function generateStaticParams() {
  return policies.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

const find = (slug: string) => policies.find(item => item.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const policy = find(slug);
  if (!policy) return {};
  return pageMetadata({
    title: policy.title,
    description: policy.description,
    path: '/policies/' + slug,
  });
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const policy = find(slug);
  if (!policy) notFound();
  return (
    <>
      <PageHero
        trail={[{ label: policy.title, href: '/policies/' + slug }]}
        title={policy.title}
        lead={`${policy.description} Effective ${formatDate(policy.effective)}.`}
      />
      <Section>
        <Container>
          <ContentBlocks blocks={policy.blocks} />
        </Container>
      </Section>
    </>
  );
}
