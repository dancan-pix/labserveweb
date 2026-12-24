'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { labserveArticles } from '@/config/labserve-articles';
import { ArticleCard } from './article-card';

export function ArticleDirectory() {
  const [query, setQuery] = useState('');
  const words = query.trim().toLowerCase().split(/\s+/);
  const matches = labserveArticles.filter(item => {
    const text = [
      item.title,
      item.body,
      ...item.sections.map(section => section.heading + ' ' + section.body),
    ]
      .join(' ')
      .toLowerCase();
    return words.every(word => text.includes(word));
  });
  return (
    <div className='flex flex-col gap-6'>
      <label
        htmlFor='article-search'
        className='type-label flex max-w-xl flex-col gap-2'
      >
        Search articles
        <Input
          id='article-search'
          type='search'
          value={query}
          onChange={event => setQuery(event.target.value)}
          placeholder='Try GC, maintenance or power'
        />
      </label>
      <p role='status' className='type-body-sm text-fg-secondary'>
        {matches.length
          ? matches.length + (matches.length === 1 ? ' article' : ' articles')
          : 'No articles found. Try another instrument or topic.'}
      </p>
      <ul className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
        {matches.map(article => (
          <li key={article.slug}>
            <ArticleCard article={article} />
          </li>
        ))}
      </ul>
    </div>
  );
}
