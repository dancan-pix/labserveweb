import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

type EyebrowProps = ComponentProps<'p'> & {
  /**
   * Mark the section as standing on data Client has not supplied yet.
   *
   * When true the eyebrow renders a visible `[dummy]` marker, so placeholder
   * content is obvious on the page itself and can never be mistaken for
   * approved content in a review, a screenshot or a stakeholder demo. Remove
   * the flag in the same commit that lands the real data.
   */
  dummy?: boolean;
  /** On a navy band, where the muted foreground is a different token. */
  onDark?: boolean;
};

/**
 * The small line of text above a heading — the kicker that says which part of
 * the site you are in. It is the `type-overline` role's only home.
 *
 * It is also the site's placeholder marker. THE RULE: any section rendered
 * from invented, illustrative or not-yet-supplied data carries `dummy` on its
 * eyebrow (docs/CONTENT_GOVERNANCE.md). A section with no eyebrow gains one
 * rather than going unmarked.
 */
export function Eyebrow({
  className,
  children,
  dummy = false,
  onDark = false,
  ...props
}: EyebrowProps) {
  return (
    <p
      className={cn(
        'type-overline flex items-center gap-2',
        onDark ? 'text-fg-on-dark-accent' : 'text-fg-accent',
        className
      )}
      {...props}
    >
      {children}
      {dummy ? (
        <span
          // Lowercase and bracketed on purpose: it must read as a note from
          // the build, not as part of the copy.
          className={cn(
            'type-caption rounded-sm border px-1.5 py-0.5 normal-case',
            onDark
              ? 'border-border-on-dark text-fg-on-dark-muted'
              : 'border-border-strong text-fg-muted'
          )}
          title='Placeholder content — not supplied or approved by Client'
        >
          [dummy]
        </span>
      ) : null}
    </p>
  );
}
