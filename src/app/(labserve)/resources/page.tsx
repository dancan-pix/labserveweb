import Link from 'next/link';

import { PageHero } from '@/components/shared/page-hero';
import { Container, Section } from '@/components/shared/section';
import { labserve } from '@/config/labserve';
import { pageMetadata } from '@/config/site';
import { articles, toCard } from '@/content/articles';
import { articleCategories } from '@/content/articles/types';
import { ArticleCard } from '@/features/labserve/article-card';
import { ArticleDirectory } from '@/features/labserve/article-directory';

const lead =
  'Troubleshooting, buying advice and lab management, written by the engineers who take the calls.';

export const metadata = pageMetadata({
  title: 'Laboratory resources',
  description: lead,
  path: labserve.resources,
});

const entries = articles.map(article => {
  const card = toCard(article);
  return {
    slug: card.slug,
    title: card.title,
    category: card.category,
    text: [card.title, card.summary, card.category, card.keywords]
      .join(' ')
      .toLowerCase(),
    card: <ArticleCard article={card} />,
  };
});

export default function Page() {
  return (
    <>
      <PageHero
        trail={[{ label: 'Resources', href: labserve.resources }]}
        title='Notes from the field'
        lead={lead}
      />
      <Section>
        <Container className='flex flex-col gap-14'>
          <ArticleDirectory entries={entries} categories={articleCategories} />
          <p className='type-body text-fg-secondary'>
            Want new articles by email?{' '}
            <Link
              href='/newsletter'
              className='text-fg-link underline underline-offset-4'
            >
              Join the newsletter
            </Link>
            .
          </p>
        </Container>
      </Section>
    </>
  );
}
