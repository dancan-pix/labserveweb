'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export type DirectoryEntry = {
  slug: string;
  title: string;
  category: string;
  /** Lower-case text to search. */
  text: string;
  card: ReactNode;
};

/** How many articles to start with, and to add each time. */
const BATCH = 6;

/**
 * Search and filter. The cards arrive already rendered by the server.
 *
 * Six show at first and six more join as the reader nears the end. The button
 * does the same for anyone not scrolling, and the rest are plain links without
 * JavaScript, so no article is out of reach. Search always covers all of them.
 */
export function ArticleDirectory({
  entries,
  categories,
}: {
  entries: DirectoryEntry[];
  categories: readonly string[];
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [shown, setShown] = useState(BATCH);
  const list = useRef<HTMLUListElement>(null);
  const end = useRef<HTMLDivElement>(null);
  const words = query.trim().toLowerCase().split(/\s+/);
  const matches = entries.filter(
    entry =>
      (!category || entry.category === category) &&
      words.every(word => entry.text.includes(word))
  );
  const visible = matches.slice(0, shown);
  const more = matches.length > visible.length;

  useEffect(() => {
    const element = end.current;
    if (!more || !element) return;
    // Made again after each batch, so it goes on while the end is in view.
    const observer = new IntersectionObserver(
      entries => {
        // A busy browser can report 'not yet' and 'now' in the same call.
        if (entries.some(entry => entry.isIntersecting))
          setShown(count => count + BATCH);
      },
      // Far above counts too: the End key jumps straight past it.
      { rootMargin: '100000px 0px 0px' }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [more, shown]);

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
            onChange={event => {
              setQuery(event.target.value);
              setShown(BATCH);
            }}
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
              onClick={() => {
                setCategory(name);
                setShown(BATCH);
              }}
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
          {more ? `Showing ${visible.length} of ` : ''}
          {matches.length
            ? matches.length + (matches.length === 1 ? ' article' : ' articles')
            : 'No articles match. Try another word, or clear the filters.'}
        </p>
      </div>
      <h2 className='sr-only'>Articles</h2>
      {matches.length ? (
        <ul
          ref={list}
          data-reveal='stagger'
          className='grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3'
        >
          {visible.map(entry => (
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
      {more && (
        <div ref={end} className='flex justify-center'>
          <Button
            type='button'
            variant='outline'
            onClick={() => {
              setShown(shown + BATCH);
              // Carry the keyboard on to the first of the new articles.
              requestAnimationFrame(() =>
                list.current?.children[shown]?.querySelector('a')?.focus()
              );
            }}
          >
            Show more articles
          </Button>
          <noscript>
            <ul>
              {matches.slice(shown).map(entry => (
                <li key={entry.slug}>
                  <a href={'/resources/' + entry.slug}>{entry.title}</a>
                </li>
              ))}
            </ul>
          </noscript>
        </div>
      )}
    </div>
  );
}
