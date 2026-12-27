'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

/** Appears a screen and a half down, and returns to the start of the page. */
export function BackToTop() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const onScroll = () => setShown(scrollY > innerHeight * 1.5);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!shown) return null;
  return (
    <button
      type='button'
      aria-label='Back to top'
      onClick={() => {
        window.scrollTo({ top: 0 });
        document.getElementById('main-content')?.focus({ preventScroll: true });
      }}
      className='back-to-top bg-accent text-accent-fg hover:bg-accent-hover border-border-strong shadow-floating z-header size-control-md fixed right-4 bottom-4 flex cursor-pointer items-center justify-center rounded-full border transition-colors md:right-6 md:bottom-6'
    >
      <ArrowUp aria-hidden className='size-5' />
    </button>
  );
}
