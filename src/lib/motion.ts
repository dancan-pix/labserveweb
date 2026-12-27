export const readToken = (token: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(token).trim();

/**
 * Reads a duration token in milliseconds. The production build rewrites 700ms
 * as .7s, so the unit has to be read as well as the number.
 */
export function readDuration(token: string): number {
  const value = readToken(token);
  return parseFloat(value) * (value.endsWith('ms') ? 1 : 1000);
}

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
