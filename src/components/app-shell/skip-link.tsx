/**
 * The first focusable element on every page. Visually hidden until focused.
 *
 * Required by WCAG 2.4.1 and genuinely used: the header carries five sections
 * plus a conversion route, which is a long way to tab past on every page.
 */
export function SkipLink() {
  return (
    <a
      href='#main-content'
      className='type-label focus-visible:z-tooltip focus-visible:bg-surface-elevated focus-visible:text-fg focus-visible:shadow-floating sr-only rounded-md focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:px-4 focus-visible:py-3'
    >
      Skip to main content
    </a>
  );
}
