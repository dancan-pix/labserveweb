'use client';

import { useEffect, useRef, type ReactNode } from 'react';

import { cn } from '@/lib/utils';

type Direction = 'up' | 'left' | 'right';

const offsets: Record<Direction, string> = {
  up: 'translate3d(0, var(--motion-reveal-distance), 0)',
  left: 'translate3d(calc(var(--motion-reveal-distance) * -2), 0, 0)',
  right: 'translate3d(calc(var(--motion-reveal-distance) * 2), 0, 0)',
};

/**
 * Reveals its children as they scroll into view — the reference design's
 * sections arriving from the left and the right.
 *
 * Three decisions keep this from becoming the usual accessibility problem:
 *
 * 1. **The hidden state is applied by script, not by CSS.** If JavaScript
 *    never runs, nothing is ever hidden. A CSS-first implementation leaves a
 *    blank page for anyone whose JS failed, which is the most common way this
 *    pattern breaks a site.
 * 2. **Reduced motion is honoured by not animating at all** — the element is
 *    revealed immediately rather than animated quickly. The global
 *    `prefers-reduced-motion` rule would collapse the duration anyway, but
 *    skipping the observer entirely is cheaper and more certain.
 * 3. **It reveals once and disconnects.** Content that re-hides when scrolled
 *    past is content a reader cannot go back to.
 *
 * Nothing here carries information. It is presentation over content that is
 * already in the DOM and already readable.
 */
export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode;
  direction?: Direction;
  /** Stagger, in milliseconds. Four items is the sensible maximum. */
  delay?: number;
  className?: string;
  as?: 'div' | 'section' | 'li';
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const reduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reduced || typeof IntersectionObserver === 'undefined') return;

    element.style.opacity = '0';
    // A sideways reveal on a narrow screen pushes the element past the
    // viewport and gives the document a horizontal scrollbar — which is a
    // 320px-reflow failure, not a stylistic quibble. Below the `sm`
    // breakpoint everything rises instead.
    const narrow = window.innerWidth < 640;
    element.style.transform = offsets[narrow ? 'up' : direction];

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          window.setTimeout(() => {
            element.style.opacity = '1';
            element.style.transform = 'translate3d(0, 0, 0)';
          }, delay);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.05 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [direction, delay]);

  return (
    <Tag ref={ref as never} className={cn('reveal', className)}>
      {children}
    </Tag>
  );
}
