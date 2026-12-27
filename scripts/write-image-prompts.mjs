#!/usr/bin/env node
/**
 * Writes docs/image-prompts.md from src/config/media.ts, so the list of wanted
 * images has one source.   pnpm media:prompts
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const root = resolve(import.meta.dirname, '..');
const { media, fullPrompt } = await import(root + '/src/config/media.ts');

const supplied = id =>
  ['webp', 'avif', 'jpg', 'jpeg', 'png'].some(ext =>
    existsSync(`${root}/public/media/generated/${id}.${ext}`)
  );
const wanted = Object.entries(media).filter(([, item]) => item.prompt);
const missing = wanted.filter(([id]) => !supplied(id)).length;
const lines = [
  '# Image prompts',
  '',
  `${wanted.length} images are made from prompts; ${missing} still missing. Generated from \`src/config/media.ts\` by \`pnpm media:prompts\`; edit that file, not this one.`,
  '',
  '1. Generate the image from its prompt.',
  '2. Save it in `public/media/generated/` with the file name shown. `.jpg` and `.png` also work.',
  '3. Refresh the page in development, or rebuild for production. No code changes.',
  '',
  'Check each image before using it: no logos or readable text, and nothing that implies a generated person works for LabServe.',
  '',
];
for (const [id, item] of wanted) {
  lines.push(
    `## ${item.title}`,
    '',
    `- **File:** \`public/media/generated/${id}.webp\`${supplied(id) ? ' (supplied)' : ''}`,
    `- **Dimensions:** ${item.width} x ${item.height} px`,
    `- **Alt text:** ${item.alt}`,
    '',
    '```text',
    fullPrompt(item),
    '```',
    ''
  );
}
mkdirSync(root + '/docs', { recursive: true });
writeFileSync(root + '/docs/image-prompts.md', lines.join('\n'));
console.log(`✓ ${wanted.length} prompts written to docs/image-prompts.md`);
