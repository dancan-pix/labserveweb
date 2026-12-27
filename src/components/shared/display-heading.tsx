import type { ElementType, ReactNode } from 'react';

import { cn } from '@/lib/utils';

/** A heading in a display size. One solid colour, like the logo's lettering. */
export function DisplayHeading({
  as: Tag = 'h2',
  size = 'h2',
  align = 'center',
  onDark = false,
  className,
  children,
}: {
  as?: ElementType;
  size?: 'display' | 'h1' | 'h2';
  align?: 'center' | 'start';
  onDark?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      className={cn(
        size === 'display'
          ? 'type-display'
          : size === 'h1'
            ? 'type-h1'
            : 'type-h2',
        onDark ? 'text-fg-on-dark' : 'text-fg',
        align === 'center' ? 'text-center' : 'text-left',
        'text-balance',
        className
      )}
    >
      {children}
    </Tag>
  );
}
