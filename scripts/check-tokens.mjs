#!/usr/bin/env node
/**
 * Enforces the two design-system rules (docs/DESIGN_SYSTEM.md):
 *
 *   1. No component introduces an arbitrary colour, radius, shadow or
 *      typography value where a token exists for that purpose.
 *   2. Components consume semantic tokens only — never primitives.
 *
 * Run by `pnpm lint`, so it cannot be skipped.
 *
 *   node scripts/check-tokens.mjs
 *
 * Two directories are exempt:
 *   src/styles        the token definitions themselves
 *   src/app/globals.css  the utilities generated from them
 *
 * src/components/ui is NOT exempt, which is a deliberate difference from the
 * usual arrangement. Those files were re-pointed at this system by hand
 * (docs/DECISIONS.md ADR-012), so letting them keep raw values would leave the
 * largest surface in the repository unguarded. When the shadcn CLI
 * regenerates one, this script is what tells you which lines to re-point.
 *
 * Exit 1 on any violation.
 */
import { readFileSync } from 'node:fs';
import { readdir } from 'node:fs/promises';
import { relative, resolve, sep } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const SRC = resolve(root, 'src');

const EXEMPT_DIRS = [`src${sep}styles`];
const EXEMPT_FILES = [`src${sep}app${sep}globals.css`];

/** A class boundary: start, whitespace, or after a variant like `md:`. */
const B = '(^|[\\s:\'"`])';

const RULES = [
  {
    id: 'raw-type',
    re: new RegExp(
      `${B}(text-(xs|sm|base|lg|xl|[2-9]xl)|font-(thin|extralight|light|normal|medium|semibold|bold|extrabold|black)|tracking-(tighter|tight|normal|wide|wider|widest)|leading-(none|tight|snug|normal|relaxed|loose|[0-9]))\\b`
    ),
    message:
      'Raw type utility. Use a type role (type-display, type-h1…type-h4, type-lead, type-body, type-body-sm, type-label, type-caption, type-overline, type-mono, type-stat, type-prose) — docs/TYPOGRAPHY.md.',
  },
  {
    id: 'arbitrary-type',
    re: new RegExp(`${B}(text|leading|tracking)-\\[[0-9.]+(px|rem|em)\\]`),
    message: 'Arbitrary type value. Add a type role — docs/TYPOGRAPHY.md.',
  },
  {
    id: 'colour-literal',
    re: /#[0-9a-fA-F]{3,8}\b|\brgba?\(|\bhsla?\(|\boklch\(/,
    message:
      'Colour literal. Use a semantic token — docs/COLORS_AND_THEMES.md. The only file allowed one is src/styles/brand.ts, for canvases CSS cannot reach.',
  },
  {
    id: 'raw-white-black',
    re: new RegExp(
      `${B}(bg|text|border|ring|from|via|to|fill|stroke|divide|outline|decoration)-(white|black)\\b`
    ),
    message:
      'Raw white/black. Use text-fg-inverse, text-fg-on-dark, bg-surface-canvas or an on-fill token — docs/COLORS_AND_THEMES.md.',
  },
  {
    id: 'primitive-ramp',
    re: new RegExp(
      `${B}(bg|text|border|ring|from|via|to|fill|stroke|divide|outline|decoration)-(sky|graphite|mist|red|green|amber|cyan)-[0-9]{2,3}\\b`
    ),
    message:
      'Primitive colour ramp. Components use semantic tokens only (surface-*, fg-*, border-*, status, state) — docs/COLORS_AND_THEMES.md §4.',
  },
  {
    id: 'tailwind-palette',
    re: new RegExp(
      `${B}(bg|text|border|ring|from|via|to|fill|stroke)-(gray|slate|teal|zinc|neutral|stone|orange|yellow|lime|emerald|blue|indigo|violet|purple|fuchsia|pink|rose)-[0-9]{2,3}\\b`
    ),
    message:
      "Tailwind's default palette is switched off; this renders unstyled. Use a token.",
  },
  {
    id: 'arbitrary-radius',
    re: new RegExp(`${B}rounded(-[a-z]+)?-\\[`),
    message:
      'Arbitrary radius. Use the radius ladder (rounded-xs…rounded-3xl, rounded-full).',
  },
  {
    id: 'semantic-opacity',
    re: new RegExp(
      `${B}(bg|text|border|ring|outline|fill|stroke)-(surface|fg|primary|secondary|accent|success|warning|error|info|neutral|state|on-fill|focus|border|input|scrim|data)[a-z0-9-]*\\/[0-9]+`
    ),
    message:
      'Opacity modifier on a semantic colour. The result is unmeasurable by check:contrast. Use a dedicated token (surface-sticky, surface-hover, border-subtle, *-subtle) instead.',
  },
  {
    id: 'raw-z-index',
    re: new RegExp(`${B}z-\\[?[0-9]+\\]?\\b`),
    message:
      'Raw z-index. Use the ladder (z-raised, z-sticky, z-header, z-overlay, z-modal, z-popover, z-toast, z-tooltip).',
  },
];

function exempt(rel) {
  return EXEMPT_DIRS.some(d => rel.startsWith(d)) || EXEMPT_FILES.includes(rel);
}

async function* walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = resolve(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else if (/\.(tsx?|css)$/.test(entry.name)) yield full;
  }
}

const violations = [];

for await (const file of walk(SRC)) {
  const rel = relative(root, file);
  if (exempt(rel)) continue;

  const lines = readFileSync(file, 'utf8').split('\n');
  let inBlockComment = false;

  lines.forEach((line, i) => {
    // Comments discuss tokens constantly and are not shipped code.
    const trimmed = line.trim();
    if (inBlockComment) {
      if (trimmed.includes('*/')) inBlockComment = false;
      return;
    }
    if (trimmed.startsWith('/*')) {
      if (!trimmed.includes('*/')) inBlockComment = true;
      return;
    }
    if (trimmed.startsWith('//') || trimmed.startsWith('*')) return;

    for (const rule of RULES) {
      if (rule.re.test(line)) {
        violations.push({
          rel,
          line: i + 1,
          rule,
          text: trimmed.slice(0, 110),
        });
      }
    }
  });
}

if (violations.length === 0) {
  console.log('✓ no design-token violations.');
  process.exit(0);
}

const byRule = new Map();
for (const v of violations) {
  if (!byRule.has(v.rule.id))
    byRule.set(v.rule.id, { rule: v.rule, items: [] });
  byRule.get(v.rule.id).items.push(v);
}

for (const { rule, items } of byRule.values()) {
  console.error(`\n${rule.id} — ${rule.message}`);
  for (const v of items) console.error(`  ${v.rel}:${v.line}  ${v.text}`);
}

console.error(`\n✗ ${violations.length} design-token violation(s).`);
process.exit(1);
