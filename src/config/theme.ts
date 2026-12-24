/**
 * Theme identity — ids, labels and semantics only. NEVER values.
 *
 * Colour, type, spacing and motion values live in src/styles/tokens.css and
 * src/styles/themes.css (docs/DESIGN_SYSTEM.md). If you are tempted to put a
 * hex code in this file, you are in the wrong file.
 *
 * The site has ONE palette. There is no dark mode and no theme switcher: the
 * audience is laboratory and diagnostic professionals reading in lit
 * environments, and a second palette doubles the contrast surface to prove
 * for no benefit (docs/DECISIONS.md).
 */
export const theme = {
  /** Written to `data-theme` on <html>. One palette, named for clarity. */
  palette: 'client-light',
  /**
   * Contrast is a *preference*, not a palette: `data-contrast="high"` raises
   * every boundary. Honoured from `prefers-contrast: more` as well.
   */
  contrast: {
    normal: 'normal',
    high: 'high',
  },
} as const;

export type ContrastPreference =
  (typeof theme.contrast)[keyof typeof theme.contrast];
