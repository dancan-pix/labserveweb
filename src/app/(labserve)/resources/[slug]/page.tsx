import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { LinkButton } from '@/components/custom/link-button';
import { Breadcrumbs } from '@/components/shared/breadcrumbs';
import { ContentBlocks } from '@/components/shared/content-blocks';
import { JsonLd } from '@/components/shared/json-ld';
import { MediaFrame } from '@/components/shared/media-frame';
import { Container } from '@/components/shared/section';
import { enquiryHref } from '@/config/enquiries';
import { labserve } from '@/config/labserve';
import { absolute, pageMetadata } from '@/config/site';
import { articles, getArticle } from '@/content/articles';
import type { Article } from '@/content/articles/types';
import { formatDate } from '@/features/labserve/article-card';
import { RelatedArticles } from '@/features/labserve/related-articles';

// Fully static, so an unknown address answers 404 instead of a streamed 200.
export const ensureStatic = 'navigation';

export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.summary,
    path: '/resources/' + slug,
    article: { published: article.published },
  });
}

const next: Record<
  Article['service'],
  { text: string; action: string; href: string }
> = {
  instruments: {
    text: 'Seeing this on your own instrument? Remote troubleshooting is free.',
    action: 'Get help with an instrument',
    href: enquiryHref('repair'),
  },
  consulting: {
    text: 'Working through this in your own lab? Talk it over with LabServe.',
    action: 'Book a free consultation',
    href: labserve.booking,
  },
  compliance: {
    text: 'Preparing for an assessment? Tell us the standard and the date.',
    action: 'Talk about your audit',
    href: enquiryHref('compliance'),
  },
  plans: {
    text: 'Weighing up a service contract? Compare the ways LabServe works.',
    action: 'See service plans',
    href: labserve.plans,
  },
  power: {
    text: 'Unsure whether your power is protected? See the options.',
    action: 'Explore backup power',
    href: labserve.power,
  },
};

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const step = next[article.service];

  return (
    <>
      <article>
        <header className='bg-wash-soft border-border-subtle border-b'>
          <Container className='flex flex-col items-start gap-5 py-10 md:py-14'>
            <Breadcrumbs
              trail={[
                { label: 'Resources', href: labserve.resources },
                { label: article.title, href: '/resources/' + slug },
              ]}
            />
            <h1 className='type-h1 max-w-4xl text-balance'>{article.title}</h1>
            {article.deck && (
              <p className='type-lead text-fg-secondary max-w-prose'>
                {article.deck}
              </p>
            )}
            <p className='type-body-sm text-fg-muted flex flex-wrap gap-x-5'>
              <span>{article.category}</span>
              <time dateTime={article.published}>
                {formatDate(article.published)}
              </time>
            </p>
          </Container>
        </header>
        <Container className='grid gap-12 py-12 lg:grid-cols-[minmax(0,44rem)_20rem] lg:justify-between lg:gap-20 lg:py-16'>
          <div className='flex min-w-0 flex-col gap-10'>
            {article.cover && (
              <MediaFrame
                id={article.cover}
                preload
                sizes='(min-width: 48rem) 44rem, 100vw'
              />
            )}
            <ContentBlocks blocks={article.blocks} />
          </div>
          <aside className='bg-surface-brand flex flex-col items-start gap-5 self-start rounded-2xl p-6 lg:sticky lg:top-28'>
            <p className='type-h3 text-balance'>{step.text}</p>
            <LinkButton href={step.href}>{step.action}</LinkButton>
          </aside>
        </Container>
      </article>
      <RelatedArticles service={article.service} current={article} />
      <JsonLd
        data={{
          '@type': 'Article',
          headline: article.title,
          description: article.summary,
          datePublished: article.published,
          mainEntityOfPage: absolute('/resources/' + slug),
          author: { '@type': 'Organization', name: labserve.name },
          publisher: { '@type': 'Organization', name: labserve.name },
        }}
      />
    </>
  );
}
