#!/usr/bin/env node
/**
 * Measures every declared colour pair against its WCAG minimum, in normal and
 * high contrast, and fails if one falls short.
 *
 *   node scripts/check-contrast.mjs          # check; exit 1 on a shortfall
 *   node scripts/check-contrast.mjs --md     # the table for the docs
 *
 * It parses the REAL CSS — src/styles/tokens.css and src/styles/themes.css —
 * and resolves `var()` chains and `color-mix(in srgb, …)` the way a browser
 * would. Checking a hand-maintained list of hex values instead would pass
 * happily while the site shipped something else.
 *
 * Why this exists at all: LabServe's primary measures 1.2:1 on white, so it
 * cannot carry text there. A palette built from it has to earn its accessible
 * steps, and only a measurement can prove it did. Any new pair goes
 * in PAIRS below — docs/COLORS_AND_THEMES.md §8.
 *
 * No dependencies.
 */
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');

// ── parse the token files ──────────────────────────────────────────────────

/**
 * Collects custom properties per selector block.
 *
 * Only two scopes matter: the base declarations, and the high-contrast
 * override. `[data-contrast='high']` is read as the high-contrast layer; the
 * `prefers-contrast` media query carries the same declarations, so measuring
 * one measures both.
 */
function readTokens() {
  const css = ['src/styles/tokens.css', 'src/styles/themes.css']
    .map(f => readFileSync(resolve(root, f), 'utf8'))
    .join('\n');

  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, '');

  // Pull the `prefers-contrast` block out FIRST, with balanced braces. Left in
  // place it parses as an ordinary `:root` rule and silently overwrites the
  // base values — which made every measurement report the high-contrast
  // palette while claiming to be normal. The only sign was two rows that
  // should differ reading identically.
  const { body: preferred, rest } = extractAtRule(
    stripped,
    /@media\s*\(\s*prefers-contrast:\s*more\s*\)\s*\{/
  );

  const base = new Map();
  const high = new Map();

  const collect = (text, into, { onlyHighSelectors = false } = {}) => {
    const blockRe = /([^{}]+)\{([^{}]*)\}/g;
    let match;
    while ((match = blockRe.exec(text))) {
      const selector = match[1].trim();
      const isHighSelector = selector.includes("data-contrast='high'");
      const isScope =
        selector.includes(':root') || selector.includes('[data-theme=');
      if (!isScope) continue;
      if (onlyHighSelectors && !isHighSelector) continue;

      const declRe = /(--[\w-]+)\s*:\s*([^;]+);/g;
      let decl;
      while ((decl = declRe.exec(match[2]))) {
        (isHighSelector ? high : into).set(decl[1], decl[2].trim());
      }
    }
  };

  collect(rest, base);
  collect(preferred, high);

  return { base, high: new Map([...base, ...high]) };
}

/** Extracts the body of the first at-rule matching `open`, brace-balanced. */
function extractAtRule(css, open) {
  const match = css.match(open);
  if (!match) return { body: '', rest: css };
  const start = match.index + match[0].length;
  let depth = 1;
  let i = start;
  while (i < css.length && depth > 0) {
    if (css[i] === '{') depth++;
    else if (css[i] === '}') depth--;
    i++;
  }
  return {
    body: css.slice(start, i - 1),
    rest: css.slice(0, match.index) + css.slice(i),
  };
}

// ── resolve a value to a concrete sRGB colour ──────────────────────────────

const clamp255 = n => Math.max(0, Math.min(255, Math.round(n)));

function parseColor(value) {
  const v = value.trim();

  const hex = v.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hex) {
    const h = hex[1];
    const full =
      h.length === 3
        ? h
            .split('')
            .map(c => c + c)
            .join('')
        : h;
    return [0, 2, 4].map(i => parseInt(full.slice(i, i + 2), 16));
  }

  const rgb = v.match(/^rgba?\(([^)]+)\)$/i);
  if (rgb) {
    const parts = rgb[1]
      .split(/[\s,/]+/)
      .filter(Boolean)
      .map(Number);
    return parts.slice(0, 3).map(clamp255);
  }

  if (v === 'transparent') return null;
  return null;
}

/**
 * `color-mix(in srgb, A P%, B)` — the only form the token files use. Composited
 * over the ground when the second colour is `transparent`, because that is
 * what the browser paints.
 */
function resolve_(value, tokens, ground, depth = 0) {
  if (depth > 12) return null;
  const v = value.trim();

  const varMatch = v.match(/^var\((--[\w-]+)(?:\s*,\s*([^)]+))?\)$/);
  if (varMatch) {
    const next = tokens.get(varMatch[1]) ?? varMatch[2];
    return next ? resolve_(next, tokens, ground, depth + 1) : null;
  }

  const mix = v.match(/^color-mix\(in srgb,\s*(.+)\)$/i);
  if (mix) {
    const [aRaw, bRaw] = splitTop(mix[1]);
    const a = aRaw.match(/^(.*?)\s+([\d.]+)%$/);
    const aColorText = a ? a[1] : aRaw;
    const aPct = a ? Number(a[2]) / 100 : 0.5;
    const bText = (bRaw ?? '').trim();

    const aColor = resolve_(aColorText, tokens, ground, depth + 1);
    if (!aColor) return null;

    const bColor =
      bText === 'transparent' || bText === ''
        ? ground
        : resolve_(bText, tokens, ground, depth + 1);
    if (!bColor) return null;

    return aColor.map((c, i) => clamp255(c * aPct + bColor[i] * (1 - aPct)));
  }

  return parseColor(v);
}

/** Split `a, b` at the top level, ignoring commas inside parentheses. */
function splitTop(text) {
  const parts = [];
  let depth = 0;
  let current = '';
  for (const ch of text) {
    if (ch === '(') depth++;
    if (ch === ')') depth--;
    if (ch === ',' && depth === 0) {
      parts.push(current);
      current = '';
      continue;
    }
    current += ch;
  }
  parts.push(current);
  return parts.map(p => p.trim());
}

// ── contrast ───────────────────────────────────────────────────────────────

const channel = c => {
  const s = c / 255;
  return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
};

const luminance = ([r, g, b]) =>
  0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);

const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// ── the pairs ──────────────────────────────────────────────────────────────

/**
 * `min` is the WCAG minimum: 4.5 for body text, 3 for large text, UI
 * boundaries and focus indicators. `null` means advisory — measured and
 * reported, never failed. The two advisory rows are the decorative hairlines
 * on cards and inputs: every field here has a visible label above it, and a
 * container boundary is not information.
 */
const PAIRS = [
  ['Primary text / canvas', '--fg-primary', '--surface-canvas', 4.5],
  ['Primary text / card', '--fg-primary', '--surface-card', 4.5],
  ['Primary text / inset', '--fg-primary', '--surface-inset', 4.5],
  ['Primary text / hover', '--fg-primary', '--surface-hover', 4.5],
  ['Primary text / selected', '--fg-primary', '--surface-selected', 4.5],
  ['Secondary text / canvas', '--fg-secondary', '--surface-canvas', 4.5],
  ['Secondary text / inset', '--fg-secondary', '--surface-inset', 4.5],
  ['Muted text / canvas', '--fg-muted', '--surface-canvas', 4.5],
  ['Muted text / inset', '--fg-muted', '--surface-inset', 4.5],
  ['Muted text / hover', '--fg-muted', '--surface-hover', 4.5],
  ['Link / canvas', '--fg-link', '--surface-canvas', 4.5],
  ['Link hover / canvas', '--fg-link-hover', '--surface-canvas', 4.5],
  ['Accent text / canvas', '--fg-accent', '--surface-canvas', 4.5],
  ['Accent text / inset', '--fg-accent', '--surface-inset', 4.5],

  ['On-dark text / dark', '--fg-on-dark', '--surface-dark', 4.5],
  ['On-dark text / dark raised', '--fg-on-dark', '--surface-dark-raised', 4.5],
  ['On-dark secondary / dark', '--fg-on-dark-secondary', '--surface-dark', 4.5],
  ['On-dark muted / dark', '--fg-on-dark-muted', '--surface-dark', 4.5],
  [
    'On-dark muted / dark raised',
    '--fg-on-dark-muted',
    '--surface-dark-raised',
    4.5,
  ],
  ['On-dark accent / dark', '--fg-on-dark-accent', '--surface-dark', 4.5],
  [
    'On-dark accent / dark raised',
    '--fg-on-dark-accent',
    '--surface-dark-raised',
    4.5,
  ],

  [
    'Primary label / primary fill',
    '--action-primary-fg',
    '--action-primary',
    4.5,
  ],
  [
    'Primary hover label / fill',
    '--action-primary-fg',
    '--action-primary-hover',
    4.5,
  ],
  ['Primary fill / canvas', '--action-primary', '--surface-canvas', 3],
  [
    'Secondary label / secondary fill',
    '--action-secondary-fg',
    '--action-secondary',
    4.5,
  ],
  ['Accent label / accent fill', '--action-accent-fg', '--action-accent', 4.5],
  [
    'Accent hover label / fill',
    '--action-accent-fg',
    '--action-accent-hover',
    4.5,
  ],
  ['Accent mark / canvas', '--accent-mark', '--surface-canvas', 3],

  ['Focus ring / canvas', '--focus-ring', '--surface-canvas', 3],
  ['Focus ring / inset', '--focus-ring', '--surface-inset', 3],
  ['On-dark focus ring / dark', '--fg-on-dark', '--surface-dark', 3],

  ['Control border / card', '--border-control', '--surface-card', 3],
  ['Control border / canvas', '--border-control', '--surface-canvas', 3],
  ['Control border / hover', '--border-control', '--surface-hover', 3],
  ['Strong border / canvas', '--border-strong', '--surface-canvas', null],
  ['Default border / card', '--border-default', '--surface-card', null],
  ['Input border / card', '--border-input', '--surface-card', null],

  [
    'Success text / subtle',
    '--status-success-text',
    '--status-success-subtle',
    4.5,
  ],
  [
    'Warning text / subtle',
    '--status-warning-text',
    '--status-warning-subtle',
    4.5,
  ],
  ['Error text / subtle', '--status-error-text', '--status-error-subtle', 4.5],
  ['Info text / subtle', '--status-info-text', '--status-info-subtle', 4.5],
  [
    'Neutral text / subtle',
    '--status-neutral-text',
    '--status-neutral-subtle',
    4.5,
  ],
  ['On-fill / error fill', '--status-on-fill', '--status-error', 4.5],
  ['On-fill / success fill', '--status-on-fill', '--status-success', 4.5],
  ['On-fill / warning fill', '--status-on-fill', '--status-warning', 4.5],
  ['On-fill / info fill', '--status-on-fill', '--status-info', 4.5],

  [
    'Library text / subtle',
    '--state-library-text',
    '--state-library-subtle',
    4.5,
  ],
  [
    'Development text / subtle',
    '--state-development-text',
    '--state-development-subtle',
    4.5,
  ],
  [
    'Released text / subtle',
    '--state-released-text',
    '--state-released-subtle',
    4.5,
  ],
  ['On-fill / development fill', '--state-on-fill', '--state-development', 4.5],
  ['On-fill / released fill', '--state-on-fill', '--state-released', 4.5],

  ['Text on image / scrim over dark', '--fg-on-image', '--image-scrim', 4.5],

  ['Frame / canvas', '--border-frame', '--surface-canvas', 3],
  ['Frame / brand field', '--border-frame', '--surface-brand', 3],
  ['Text / brand field', '--fg-primary', '--surface-brand', 4.5],
  ['Secondary text / brand field', '--fg-secondary', '--surface-brand', 4.5],
  ['Link / brand field', '--fg-link', '--surface-brand', 4.5],
  ['Accent button / label', '--action-accent-fg', '--action-accent', 4.5],
  [
    'Accent button hover / label',
    '--action-accent-fg',
    '--action-accent-hover',
    4.5,
  ],
  ['Accent button / dark ground', '--action-accent', '--surface-dark', 3],

  ['Data 1 / canvas', '--data-1', '--surface-canvas', 3],
  ['Data 2 / canvas', '--data-2', '--surface-canvas', 3],
  ['Data 3 / canvas', '--data-3', '--surface-canvas', 3],
  ['Data 4 / canvas', '--data-4', '--surface-canvas', 3],
  ['Data 5 / canvas', '--data-5', '--surface-canvas', 3],
  ['Data 6 / canvas', '--data-6', '--surface-canvas', 3],
  ['Data 7 / canvas', '--data-7', '--surface-canvas', 3],
  ['Data 8 / canvas', '--data-8', '--surface-canvas', 3],
];

// ── run ────────────────────────────────────────────────────────────────────

const { base, high } = readTokens();
const WHITE = [255, 255, 255];

function measure(tokens) {
  return PAIRS.map(([label, fgName, bgName, min]) => {
    // A translucent surface is painted over the canvas, so that is its ground.
    const bg = resolve_(`var(${bgName})`, tokens, WHITE);
    const fg = resolve_(`var(${fgName})`, tokens, bg ?? WHITE);
    if (!fg || !bg) {
      return {
        label,
        min,
        value: null,
        error: `unresolved ${fgName}/${bgName}`,
      };
    }
    return { label, min, value: ratio(fg, bg) };
  });
}

const normal = measure(base);
const contrastHigh = measure(high);

if (process.argv.includes('--md')) {
  console.log('| Pair | Min | Normal | High contrast |');
  console.log('| ---- | --- | ------ | ------------- |');
  normal.forEach((row, i) => {
    const min = row.min === null ? '⚠️' : row.min;
    const n = row.value === null ? '—' : row.value.toFixed(2);
    const h =
      contrastHigh[i].value === null ? '—' : contrastHigh[i].value.toFixed(2);
    console.log(`| ${row.label} | ${min} | ${n} | ${h} |`);
  });
  process.exit(0);
}

const failures = [];
normal.forEach((row, i) => {
  const h = contrastHigh[i];
  if (row.error) failures.push(`${row.label}: ${row.error}`);
  if (row.min === null) return;
  if (row.value !== null && row.value < row.min) {
    failures.push(
      `${row.label}: ${row.value.toFixed(2)} < ${row.min} (normal contrast)`
    );
  }
  if (h.value !== null && h.value < row.min) {
    failures.push(
      `${h.label}: ${h.value.toFixed(2)} < ${row.min} (high contrast)`
    );
  }
});

if (failures.length === 0) {
  const required = PAIRS.filter(p => p[3] !== null).length;
  console.log(
    `✓ ${required} required colour pairs clear their WCAG minimum, in normal and high contrast (${PAIRS.length - required} advisory).`
  );
  process.exit(0);
}

console.error('\nContrast shortfalls:\n');
for (const f of failures) console.error(`  ✗ ${f}`);
console.error(
  `\n✗ ${failures.length} pair(s) below minimum. Fix the token, not the test — docs/COLORS_AND_THEMES.md §8.`
);
process.exit(1);
