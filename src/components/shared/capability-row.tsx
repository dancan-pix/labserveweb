import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';

export type Capability = {
  /** A short name — "Identity", "Quantity", "Activity". */
  title: string;
  /** The question it answers, or a one-line qualifier. */
  subtitle?: string;
  body: ReactNode;
};

/**
 * Named things in a row, each with one line of explanation.
 *
 * The pattern comes from the design direction (tetrascience.com,
 * pixesci.com), and it suits a catalogue that is mostly in development: it
 * presents capabilities rather than stock, which is what Client actually has
 * to offer today.
 */
export function CapabilityRow({
  items,
  numbered = false,
  onDark = false,
  className,
}: {
  items: Capability[];
  /** Number the items when their order is part of the meaning. */
  numbered?: boolean;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        'grid gap-8 sm:grid-cols-2',
        items.length % 3 === 0 && 'lg:grid-cols-3',
        className
      )}
    >
      {items.map((item, index) => (
        <li key={item.title} className='flex flex-col gap-2'>
          {numbered ? (
            <span
              aria-hidden
              className={cn(
                'type-mono',
                onDark ? 'text-fg-on-dark-accent' : 'text-fg-accent'
              )}
            >
              {String(index + 1).padStart(2, '0')}
            </span>
          ) : null}
          <h3 className={cn('type-h3', onDark ? 'text-fg-on-dark' : 'text-fg')}>
            {item.title}
          </h3>
          {item.subtitle ? (
            <p
              className={cn(
                'type-label',
                onDark ? 'text-fg-on-dark-accent' : 'text-fg-accent'
              )}
            >
              {item.subtitle}
            </p>
          ) : null}
          <div
            className={cn(
              'type-body-sm',
              onDark ? 'text-fg-on-dark-secondary' : 'text-fg-muted'
            )}
          >
            {item.body}
          </div>
        </li>
      ))}
    </ul>
  );
}
