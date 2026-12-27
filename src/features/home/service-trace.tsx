'use client';

import Link from 'next/link';
import { useEffect, useRef, type CSSProperties } from 'react';

import { labserve } from '@/config/labserve';
import { sample, toPath, type Peak } from '@/lib/chromatogram';
import { prefersReducedMotion, readDuration } from '@/lib/motion';

const HALF = 0.07;

const services: { label: string; href: string; peak: Peak }[] = [
  {
    label: 'Repair',
    href: labserve.instruments + '#repair',
    peak: { at: 0.08, height: 0.56, width: 0.009 },
  },
  {
    label: 'Maintenance',
    href: labserve.instruments + '#maintenance',
    peak: { at: 0.245, height: 0.36, width: 0.009 },
  },
  {
    label: 'Qualification',
    href: labserve.qualification,
    peak: { at: 0.41, height: 0.96, width: 0.01 },
  },
  {
    label: 'Compliance',
    href: labserve.compliance,
    peak: { at: 0.575, height: 0.46, width: 0.01 },
  },
  {
    label: 'Consulting',
    href: labserve.consulting,
    peak: { at: 0.75, height: 0.74, width: 0.011 },
  },
  {
    label: 'Backup power',
    href: labserve.power,
    peak: { at: 0.92, height: 0.34, width: 0.011 },
  },
];

/** Height of the line between peaks. A chosen peak is shaded down to it. */
const BASELINE = 0.02;

const values = sample({
  peaks: services.map(service => service.peak),
  noise: 0.003,
  background: BASELINE,
});
const line = toPath(values, 1600, 200);

/** Width of the wiped gap ahead of the pen, matching `trace-line`. */
const GAP = 14;

/** Height of the line at a position from 0 to 1. */
function heightAt(x: number) {
  const place = Math.min(1, Math.max(0, x)) * (values.length - 1);
  const i = Math.floor(place);
  const next = values[i + 1] ?? values[i];
  return values[i] + (next - values[i]) * (place - i);
}

/**
 * LabServe's services as a live chromatogram: each peak is a link.
 *
 * A pen draws the run, then keeps sweeping, redrawing the line as it goes. The
 * peaks and labels never move out from under the pointer. It stops when it is
 * off screen, and for anyone who prefers reduced motion.
 *
 * On a phone the labels would collide, so the trace is only a line there and
 * the services follow in the page below.
 */
export function ServiceTrace() {
  const plot = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  /** Milliseconds of running time, kept so that it resumes in place. */
  const elapsed = useRef(0);

  useEffect(() => {
    const element = plot.current;
    if (!element || prefersReducedMotion()) return;
    const first = readDuration('--duration-trace');
    const sweep = readDuration('--duration-chromatogram');
    let frame = 0;
    let last = 0;
    let before = Infinity;

    const step = (now: number) => {
      // A long gap means the tab was hidden: carry on, don't jump.
      elapsed.current += last ? Math.min(now - last, 50) : 0;
      last = now;
      const t = elapsed.current - first;
      const pen =
        t < 0
          ? (elapsed.current / first) * 100
          : ((t % sweep) / sweep) * (100 + GAP) - GAP;

      element.style.setProperty('--pen', pen.toFixed(3));
      element.style.setProperty(
        '--trace',
        (heightAt(pen / 100) * 100).toFixed(2)
      );
      element.style.setProperty('--shown', t < 0 ? '0' : '1');

      services.forEach(({ peak }, i) => {
        const at = peak.at * 100;
        if (t >= 0 && before < at && pen >= at)
          labels.current[i]?.animate(
            [
              { translate: '0 0' },
              { translate: '0 -0.5rem', offset: 0.3 },
              { translate: '0 0' },
            ],
            { duration: 700, easing: 'ease-out' }
          );
      });
      before = pen;
      frame = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(step);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className='relative h-24 w-full md:h-64'>
      <div
        ref={plot}
        className='trace-plot absolute inset-x-0 bottom-2 h-20 md:h-48'
      >
        <svg
          aria-hidden
          focusable='false'
          viewBox='0 0 1600 200'
          preserveAspectRatio='none'
          className='trace-line pointer-events-none absolute inset-0 h-full w-full'
        >
          <path
            d={line}
            className='text-fg'
            fill='none'
            stroke='currentColor'
            strokeWidth='2.5'
            strokeLinejoin='round'
            vectorEffect='non-scaling-stroke'
          />
        </svg>

        <nav aria-label='Services at a glance' className='hidden md:block'>
          <ul>
            {services.map(({ label, href, peak }, i) => (
              <li key={label}>
                <Link
                  href={href}
                  className='group absolute bottom-0 h-64'
                  style={{
                    left: `${(peak.at - HALF) * 100}%`,
                    width: `${HALF * 200}%`,
                  }}
                >
                  <span
                    className='trace-label absolute inset-x-0 flex justify-center'
                    style={
                      {
                        '--at': peak.at * 100,
                        bottom: `calc(${peak.height + 0.02} * 12rem + 0.5rem)`,
                      } as CSSProperties
                    }
                  >
                    <span
                      ref={node => {
                        labels.current[i] = node;
                      }}
                      className='type-label text-fg underline-offset-4 group-hover:underline'
                    >
                      {label}
                    </span>
                  </span>
                  {/* Fills from the baseline up when the peak is chosen. */}
                  <svg
                    aria-hidden
                    focusable='false'
                    viewBox='0 0 100 100'
                    preserveAspectRatio='none'
                    className='text-fg duration-slow ease-enter absolute inset-x-0 bottom-0 h-48 w-full transition-[clip-path] [clip-path:inset(100%_0_0_0)] group-hover:[clip-path:inset(0)] group-focus-visible:[clip-path:inset(0)]'
                  >
                    <path
                      d={
                        toPath(
                          sample({
                            peaks: [peak],
                            noise: 0,
                            background: BASELINE,
                          }),
                          100,
                          100,
                          peak.at - HALF,
                          peak.at + HALF
                        ) + `V${100 - BASELINE * 100}H0Z`
                      }
                      fill='currentColor'
                    />
                  </svg>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <span
          aria-hidden
          className='trace-pen bg-fg border-surface-brand pointer-events-none size-4 rounded-full border-2 motion-reduce:hidden'
        />
      </div>
    </div>
  );
}
