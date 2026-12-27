'use client';

import { useEffect, useRef, useState } from 'react';

import { prefersReducedMotion, readDuration } from '@/lib/motion';

const easeOut = (t: number) => 1 - (1 - t) ** 4;

/**
 * Counts up from zero the first time it is scrolled to. Every number in the
 * value counts, so "70–95%" moves at both ends.
 *
 * The server renders the final figure, so it is right without JavaScript and
 * with reduced motion. A figure already on screen is left alone. Screen readers
 * are given the final figure only.
 */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  /** How far the count has got, 0 to 1. */
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;
    const duration = readDuration('--duration-count');
    let frame = 0;
    let waiting = false;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          waiting = true;
          setProgress(0);
          return;
        }
        observer.disconnect();
        if (!waiting) return;
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, Math.max(0, now - start) / duration);
          setProgress(easeOut(t));
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { rootMargin: '0px 0px -12% 0px' }
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <>
      <span className='sr-only'>{value}</span>
      <span ref={ref} aria-hidden data-count className='tabular-nums'>
        {value.replace(/\d+/g, digits =>
          String(Math.round(Number(digits) * progress))
        )}
      </span>
    </>
  );
}
