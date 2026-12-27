import { Container, Section } from '@/components/shared/section';
import { articles, toCard } from '@/content/articles';
import type { Article } from '@/content/articles/types';
import { ArticleCard } from '@/features/labserve/article-card';

/** Three articles on the same subject, nearest topic first. */
export function RelatedArticles({
  service,
  current,
}: {
  service: Article['service'];
  current?: Article;
}) {
  const related = articles
    .filter(article => article.slug !== current?.slug)
    .map(article => ({
      article,
      score:
        (article.service === service ? 2 : 0) +
        (article.category === current?.category ? 1 : 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
  if (!related.length) return null;
  return (
    <Section ground={current ? 'inset' : 'canvas'}>
      <Container className='flex flex-col gap-10'>
        <h2 className='type-h2'>Related reading</h2>
        <ul
          data-reveal='stagger'
          className='grid gap-x-8 gap-y-12 md:grid-cols-3'
        >
          {related.map(({ article }) => (
            <li key={article.slug}>
              <ArticleCard article={toCard(article)} />
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
