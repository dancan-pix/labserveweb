'use client';

import { useEffect, useSyncExternalStore } from 'react';
import Script from 'next/script';

import { clearAnalyticsCookies, readConsent, subscribe } from '@/lib/consent';

/**
 * Google Analytics, only after the visitor accepts it and only where
 * NEXT_PUBLIC_GA_ID is set. Until then nothing is requested from Google.
 */
export function Analytics({ id }: { id: string }) {
  const consent = useSyncExternalStore(subscribe, readConsent, () => null);
  const allowed = consent === 'accepted';

  useEffect(() => {
    // Google's own off switch, for a script that has already loaded.
    Object.assign(window, { ['ga-disable-' + id]: !allowed });
    if (!allowed) clearAnalyticsCookies();
  }, [allowed, id]);

  if (!allowed) return null;
  return (
    <>
      <Script id='google-analytics'>
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', ${JSON.stringify(id)});`}
      </Script>
      <Script
        src={
          'https://www.googletagmanager.com/gtag/js?id=' +
          encodeURIComponent(id)
        }
      />
    </>
  );
}
