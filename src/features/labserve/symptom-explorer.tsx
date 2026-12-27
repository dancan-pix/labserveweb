'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import { LinkButton } from '@/components/custom/link-button';
import { enquiryHref } from '@/config/enquiries';
import { goodRun, symptoms } from '@/config/symptoms';
import { sample, toPath } from '@/lib/chromatogram';
import { prefersReducedMotion, readDuration } from '@/lib/motion';
import { cn } from '@/lib/utils';

const W = 1000;
const H = 360;
const reference = toPath(sample(goodRun), W, H);
const traces = symptoms.map(symptom => sample(symptom.signal));

/**
 * "What does your chromatogram look like?"
 *
 * Choosing a fault redraws the run over the last good one, says what to write
 * down, and carries the choice into the contact form.
 */
export function SymptomExplorer() {
  const [active, setActive] = useState(0);
  const path = useRef<SVGPathElement>(null);
  const drawn = useRef(traces[0]);
  const symptom = symptoms[active];

  useEffect(() => {
    const from = drawn.current;
    const to = traces[active];
    if (from === to) return;
    const duration = prefersReducedMotion()
      ? 0
      : readDuration('--duration-morph');
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const t = duration ? Math.min(1, (now - start) / duration) : 1;
      const eased = 1 - (1 - t) ** 4;
      drawn.current =
        t === 1 ? to : from.map((value, i) => value + (to[i] - value) * eased);
      path.current?.setAttribute('d', toPath(drawn.current, W, H));
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return (
    <div className='grid gap-8 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-12'>
      <ul
        aria-label='What you are seeing'
        className='-mx-gutter px-gutter scroll-px-gutter flex snap-x gap-2 overflow-x-auto pb-2 lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:p-0'
      >
        {symptoms.map((item, i) => (
          <li key={item.id} className='shrink-0 snap-start'>
            <button
              type='button'
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              className={cn(
                'type-label min-h-control-md rounded-pill w-full cursor-pointer border px-5 text-left transition-colors lg:rounded-none lg:border-0 lg:border-l-2 lg:py-3.5',
                i === active
                  ? 'border-fg-on-dark-accent bg-accent text-accent-fg lg:text-fg-on-dark lg:bg-transparent'
                  : 'border-border-on-dark text-fg-on-dark-secondary hover:text-fg-on-dark'
              )}
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>

      <div className='flex min-w-0 flex-col gap-8'>
        <figure className='border-border-on-dark flex flex-col gap-4 rounded-2xl border p-4 sm:p-6'>
          <svg
            role='img'
            aria-label={symptom.description}
            viewBox={`0 -10 ${W} ${H + 14}`}
            preserveAspectRatio='none'
            className='h-52 w-full sm:h-72'
          >
            <path
              d={reference}
              className='text-fg-on-dark-muted'
              fill='none'
              stroke='currentColor'
              strokeWidth='1.5'
              strokeDasharray='2 5'
              vectorEffect='non-scaling-stroke'
            />
            <path
              ref={path}
              d={toPath(traces[0], W, H)}
              className='text-fg-on-dark-accent'
              fill='none'
              stroke='currentColor'
              strokeWidth='2.5'
              strokeLinejoin='round'
              vectorEffect='non-scaling-stroke'
            />
          </svg>
          <figcaption className='type-caption text-fg-on-dark-secondary flex flex-wrap gap-x-6 gap-y-2'>
            <span className='flex items-center gap-2'>
              <span aria-hidden className='bg-accent h-0.5 w-6' />
              Your run today
            </span>
            <span className='flex items-center gap-2'>
              <span
                aria-hidden
                className='border-fg-on-dark-muted w-6 border-t border-dashed'
              />
              Last good run
            </span>
          </figcaption>
        </figure>

        <div aria-live='polite' className='grid gap-8 md:grid-cols-2'>
          <div className='flex flex-col gap-3'>
            <h3 className='type-h4'>What to consider</h3>
            <p className='type-body text-fg-on-dark-secondary'>
              {symptom.explanation}
            </p>
            <Link
              href={'/resources/' + symptom.article.slug}
              className='type-label text-fg-on-dark-accent underline underline-offset-4'
            >
              {symptom.article.label}
            </Link>
          </div>
          <div className='flex flex-col items-start gap-3'>
            <h3 className='type-h4'>What to note before you call</h3>
            <ul className='type-body text-fg-on-dark-secondary marker:text-fg-on-dark-accent list-disc space-y-1 pl-5'>
              {symptom.record.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <LinkButton
              href={enquiryHref(symptom.id)}
              variant='accent'
              className='mt-2'
            >
              Send this to an engineer
            </LinkButton>
          </div>
        </div>
      </div>
    </div>
  );
}
