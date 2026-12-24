import type { ElementType, ReactNode } from 'react';

import { cn } from '@/lib/utils';

/**
 * A heading with the display gradient run through it.
 *
 * The gradient's light stop is `--teal-650`, measured at 5.10:1 on white, so
 * the heading clears AA even where the gradient is lightest
 * (docs/COLORS_AND_THEMES.md). A pale decorative blue would look closer to
 * the reference design and fail — this is the one place that trade is not
 * available.
 */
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
        onDark ? 'text-gradient-on-dark' : 'text-gradient',
        align === 'center' ? 'text-center' : 'text-left',
        'text-balance',
        className
      )}
    >
      {children}
    </Tag>
  );
}

/**
 * The short rule the reference design places above a section heading. Purely
 * decorative, so it is hidden from assistive technology.
 */
export function SectionRule({
  align = 'center',
  onDark = false,
  className,
}: {
  align?: 'center' | 'start';
  onDark?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        'block h-0.5 w-10 rounded-full',
        onDark ? 'bg-fg-on-dark-accent' : 'bg-accent-mark',
        align === 'center' && 'mx-auto',
        className
      )}
    />
  );
}
