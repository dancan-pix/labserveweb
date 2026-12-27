/**
 * The visitor's answer about optional cookies, kept in a cookie of our own so
 * the browser forgets it after six months and we ask again. No answer counts as
 * no.
 */
export type Consent = 'accepted' | 'rejected';

const NAME = 'labserve-consent';
const SIX_MONTHS = 60 * 60 * 24 * 182;

const listeners = new Set<() => void>();
/** True while someone is changing an answer they already gave. */
let reopened = false;

export function readConsent(): Consent | null {
  const value = document.cookie
    .split('; ')
    .find(cookie => cookie.startsWith(NAME + '='))
    ?.slice(NAME.length + 1);
  return value === 'accepted' || value === 'rejected' ? value : null;
}

export const isAsking = () => reopened || readConsent() === null;

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const notify = () => listeners.forEach(listener => listener());

export function saveConsent(consent: Consent) {
  const secure = location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${NAME}=${consent}; Max-Age=${SIX_MONTHS}; Path=/; SameSite=Lax${secure}`;
  reopened = false;
  notify();
}

export function reopenConsent() {
  reopened = true;
  notify();
}

/** Removes what Google Analytics left, on this host and its parent domains. */
export function clearAnalyticsCookies() {
  const labels = location.hostname.split('.');
  const domains = labels.map((_, index) => labels.slice(index).join('.'));
  for (const cookie of document.cookie.split('; ')) {
    const name = cookie.split('=')[0];
    if (!/^_g(a|id|at)/.test(name)) continue;
    document.cookie = `${name}=; Max-Age=0; Path=/`;
    for (const domain of domains)
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${domain}`;
  }
}
