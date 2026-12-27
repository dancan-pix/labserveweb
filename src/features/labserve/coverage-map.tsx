'use client';

import { useState } from 'react';
import { regions, type RegionId } from '@/config/coverage';
import { cn } from '@/lib/utils';

/**
 * A tile map: each state keeps its neighbours and gives up its outline, so
 * Rhode Island is as easy to press as New York.
 */
const tiles: {
  state: string;
  name: string;
  region: RegionId;
  place: string;
}[] = [
  {
    state: 'ME',
    name: 'Maine',
    region: 'northern-new-england',
    place: 'col-start-5 row-start-1',
  },
  {
    state: 'NY',
    name: 'New York',
    region: 'new-york',
    place: 'col-start-1 col-span-3 row-start-2 row-span-2',
  },
  {
    state: 'VT',
    name: 'Vermont',
    region: 'northern-new-england',
    place: 'col-start-4 row-start-2',
  },
  {
    state: 'NH',
    name: 'New Hampshire',
    region: 'northern-new-england',
    place: 'col-start-5 row-start-2',
  },
  {
    state: 'MA',
    name: 'Massachusetts',
    region: 'southern-new-england',
    place: 'col-start-4 col-span-2 row-start-3',
  },
  {
    state: 'PA',
    name: 'Pennsylvania',
    region: 'mid-atlantic',
    place: 'col-start-1 col-span-2 row-start-4',
  },
  {
    state: 'NJ',
    name: 'New Jersey',
    region: 'mid-atlantic',
    place: 'col-start-3 row-start-4',
  },
  {
    state: 'CT',
    name: 'Connecticut',
    region: 'southern-new-england',
    place: 'col-start-4 row-start-4',
  },
  {
    state: 'RI',
    name: 'Rhode Island',
    region: 'southern-new-england',
    place: 'col-start-5 row-start-4',
  },
];

export function CoverageMap() {
  const [active, setActive] = useState<RegionId>('capital');
  const inNewYork = active === 'capital' || active === 'new-york';

  return (
    <div className='grid items-center gap-10 lg:grid-cols-2 lg:gap-16'>
      <div
        data-reveal='stagger-zoom'
        className='grid aspect-[5/4] grid-cols-5 grid-rows-4 gap-2'
      >
        {tiles.map(tile => {
          const on =
            tile.region === active || (tile.state === 'NY' && inNewYork);
          return (
            <div key={tile.state} className={cn('relative', tile.place)}>
              <button
                type='button'
                aria-label={`${tile.state}, ${tile.name}`}
                aria-pressed={on}
                onClick={() => setActive(tile.region)}
                className={cn(
                  'type-h4 flex h-full w-full cursor-pointer items-start rounded-lg p-3 transition-colors',
                  on
                    ? 'bg-surface-dark text-fg-on-dark'
                    : 'bg-surface-brand-soft text-fg hover:bg-surface-brand'
                )}
              >
                {tile.state}
              </button>
              {tile.state === 'NY' && (
                <button
                  type='button'
                  aria-pressed={active === 'capital'}
                  onClick={() => setActive('capital')}
                  className={cn(
                    'type-label rounded-pill h-control-md absolute right-3 bottom-3 flex cursor-pointer items-center gap-2 border px-4 transition-colors',
                    active === 'capital'
                      ? 'bg-accent text-accent-fg border-accent'
                      : 'bg-surface-canvas text-fg border-border-on-brand'
                  )}
                >
                  <span
                    aria-hidden
                    className='bg-fg size-2 shrink-0 rounded-full'
                  />
                  Albany
                </button>
              )}
            </div>
          );
        })}
      </div>
      <ul data-reveal='stagger' className='border-border-divider border-t'>
        {regions.map(region => {
          const on = region.id === active;
          return (
            <li key={region.id} className='border-border-divider border-b'>
              <h3>
                <button
                  type='button'
                  aria-expanded={on}
                  aria-controls={'region-' + region.id}
                  onClick={() => setActive(region.id)}
                  className={cn(
                    'type-h4 w-full cursor-pointer py-4 text-left transition-colors',
                    on ? 'text-fg' : 'text-fg-muted hover:text-fg'
                  )}
                >
                  {region.name}
                </button>
              </h3>
              <div
                id={'region-' + region.id}
                hidden={!on}
                className='flex flex-col gap-1 pb-5'
              >
                <p className='type-label text-fg-accent'>{region.role}</p>
                <p className='type-body text-fg-secondary max-w-prose'>
                  {region.body}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
