'use client';

import { useState, type ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export type DirectoryEntry = {
  slug: string;
  category: string;
  /** Lower-case text to search. */
  text: string;
  card: ReactNode;
};

/** Search and filter. The cards arrive already rendered by the server. */
export function ArticleDirectory({
  entries,
  categories,
}: {
  entries: DirectoryEntry[];
  categories: readonly string[];
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const words = query.trim().toLowerCase().split(/\s+/);
  const matches = entries.filter(
    entry =>
      (!category || entry.category === category) &&
      words.every(word => entry.text.includes(word))
  );
  return (
    <div className='flex flex-col gap-10'>
      <div className='flex flex-col gap-5'>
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
            placeholder='Try baseline, contract or helium'
          />
        </label>
        <div
          role='group'
          aria-label='Filter by topic'
          className='flex flex-wrap gap-2'
        >
          {['', ...categories].map(name => (
            <button
              key={name}
              type='button'
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className={cn(
                'type-label h-control-md rounded-pill cursor-pointer border px-5 transition-colors',
                category === name
                  ? 'bg-primary text-primary-fg border-primary'
                  : 'border-border-strong text-fg hover:bg-surface-hover'
              )}
            >
              {name || 'All topics'}
            </button>
          ))}
        </div>
        <p role='status' className='type-body-sm text-fg-secondary'>
          {matches.length
            ? matches.length + (matches.length === 1 ? ' article' : ' articles')
            : 'No articles match. Try another word, or clear the filters.'}
        </p>
      </div>
      <h2 className='sr-only'>Articles</h2>
      {matches.length ? (
        <ul className='grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3'>
          {matches.map(entry => (
            <li key={entry.slug}>{entry.card}</li>
          ))}
        </ul>
      ) : (
        <Button
          type='button'
          variant='outline'
          className='self-start'
          onClick={() => {
            setQuery('');
            setCategory('');
          }}
        >
          Clear filters
        </Button>
      )}
    </div>
  );
}
