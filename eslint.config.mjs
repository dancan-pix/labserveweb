import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import jsxA11y from 'eslint-plugin-jsx-a11y';

/**
 * Client website lint rules.
 *
 * `jsx-a11y` runs in STRICT mode, not the recommended set: this is a public
 * site whose audience includes institutional buyers with procurement
 * accessibility requirements (docs/ACCESSIBILITY.md).
 *
 * The design-token rules are NOT here — they are a separate pass in
 * `scripts/check-tokens.mjs`, which `pnpm lint` runs after ESLint.
 */
const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // eslint-config-next already registers the jsx-a11y plugin, so only the
    // strict RULE SET is spread in here — redefining the plugin is an error.
    rules: {
      ...jsxA11y.flatConfigs.strict.rules,
      // Scientific copy is written as content, not as code; long strings and
      // apostrophes are the norm, so the escape rule only creates noise.
      'react/no-unescaped-entities': 'off',
    },
  },
  {
    // The generated `Label` primitive renders a bare <label> and forwards
    // props. It cannot know about its control, and the rule has no way to see
    // the association that happens at the call site — so it fires on every
    // build for a component that is correct.
    //
    // Narrowed to this one file rather than relaxed globally: the rule is
    // exactly right in application code, where forgetting htmlFor is a real
    // and common bug. Field/FieldLabel wire the association, and the e2e
    // suite checks that every form control has an accessible name.
    files: ['src/components/ui/label.tsx'],
    rules: { 'jsx-a11y/label-has-associated-control': 'off' },
  },
  globalIgnores([
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
    'coverage/**',
    'playwright-report/**',
    'test-results/**',
    'public/**',
  ]),
]);

export default eslintConfig;
