/**
 * Crude per-instance rate limiting, shared by every public POST this site
 * takes: the inquiry form, and the store's register and sign-in.
 *
 * ── WHY "CRUDE" IS THE RIGHT WORD, AND ENOUGH ────────────────────────────
 *
 * The counts live in this server instance's memory, so a deployment with
 * several instances allows several times the limit, and a restart forgets.
 * For a brochure site's forms that is enough to stop a script hammering one
 * instance — and the admin API, which owns the accounts, has its own
 * database-backed throttle behind this one for sign-in. This is the cheap
 * outer layer, not the lock.
 *
 * It was the inquiry route's own code; it moved here so the store routes
 * reuse it rather than copy it. A copied limit is one that gets fixed in one
 * place.
 */
export function createRateLimiter({
  windowMs,
  max,
}: {
  windowMs: number;
  max: number;
}) {
  const recent = new Map<string, number[]>();

  return function rateLimited(key: string): boolean {
    const now = Date.now();
    const hits = (recent.get(key) ?? []).filter(time => now - time < windowMs);
    hits.push(now);
    recent.set(key, hits);
    return hits.length > max;
  };
}

/** The caller's address as the platform reports it, or `unknown`. */
export function clientIp(request: Request): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  );
}
