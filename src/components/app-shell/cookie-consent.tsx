'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Cookie } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  isAsking,
  readConsent,
  reopenConsent,
  saveConsent,
  subscribe,
  type Consent,
} from '@/lib/consent';

/**
 * Asks once whether optional cookies are allowed. Both answers are one press
 * and look the same, and nothing optional loads until the answer is yes
 * (app-shell/analytics.tsx). It does not block the page.
 */
export function CookieConsent() {
  // The server cannot know the answer, so it renders nothing.
  const asking = useSyncExternalStore(subscribe, isAsking, () => false);
  return asking ? <ConsentBar /> : null;
}

function ConsentBar() {
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = bar.current;
    if (!element) return;
    const root = document.documentElement;
    // Opened from the footer: go to the question, and return after the answer.
    const opener = readConsent() ? document.activeElement : null;
    if (opener) element.focus({ preventScroll: true });
    // The page makes room, so the bar never covers its last lines.
    const resized = new ResizeObserver(() =>
      root.style.setProperty('--consent-height', element.offsetHeight + 'px')
    );
    resized.observe(element);
    return () => {
      resized.disconnect();
      root.style.removeProperty('--consent-height');
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);

  const answer = (label: string, consent: Consent) => (
    <Button
      type='button'
      variant='outline'
      className='flex-1 sm:flex-none'
      onClick={() => saveConsent(consent)}
    >
      {label}
    </Button>
  );

  return (
    <section
      ref={bar}
      tabIndex={-1}
      aria-labelledby='cookie-title'
      className='consent-bar px-gutter z-header pointer-events-none fixed inset-x-0 bottom-0 pb-4 outline-none md:pb-6 print:hidden'
    >
      <div className='bg-surface-card border-border-strong shadow-floating pointer-events-auto mx-auto flex max-w-5xl flex-col gap-5 rounded-xl border p-5 lg:flex-row lg:items-center lg:gap-10 lg:px-7'>
        <div className='flex gap-4'>
          <Cookie
            aria-hidden
            className='text-fg-accent mt-0.5 size-6 shrink-0'
          />
          <div className='flex flex-col gap-1'>
            <h2 id='cookie-title' className='type-h4'>
              Your privacy, your choice
            </h2>
            <p className='type-body-sm text-fg-secondary'>
              We would like to use Google Analytics cookies to see which pages
              help. They stay off unless you accept. More in our{' '}
              <Link
                href='/policies/privacy'
                className='text-fg-link underline underline-offset-4'
              >
                privacy policy
              </Link>
              .
            </p>
          </div>
        </div>
        <div className='flex shrink-0 gap-3 lg:ml-auto'>
          {answer('Reject', 'rejected')}
          {answer('Accept', 'accepted')}
        </div>
      </div>
    </section>
  );
}

/** In the footer, so an answer can be changed as easily as it was given. */
export function CookieSettings({ className }: { className?: string }) {
  return (
    <button type='button' className={className} onClick={reopenConsent}>
      Cookie settings
    </button>
  );
}
