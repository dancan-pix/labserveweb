import { expect, test } from '@playwright/test';

import { legacyRedirects } from '../src/config/redirects';
import { articles } from '../src/content/articles';

const pages = [
  '/',
  '/services',
  '/services/instruments',
  '/services/qualification',
  '/services/compliance',
  '/services/consulting',
  '/services/plans',
  '/services/power-quality',
  '/water-testing',
  '/industries',
  '/service-area',
  '/about-us',
  '/resources',
  '/faq',
  '/contact-us',
  '/book',
  '/newsletter',
  '/policies/legal',
  '/policies/privacy',
  '/policies/terms',
];
const routes = [
  ...pages,
  ...articles.map(article => '/resources/' + article.slug),
];
const widths = [375, 390, 768, 1024, 1280, 1440, 1920];

for (const route of routes) {
  test(`${route} is complete at every width`, async ({ page }) => {
    const problems: string[] = [];
    page.on('console', message => {
      if (message.type() === 'error') problems.push(message.text());
    });
    page.on('pageerror', error => problems.push(error.message));

    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page).toHaveTitle(/LabServe/);
    expect(await page.locator('body').innerText()).not.toMatch(/lab\s?sci\b/i);
    expect(
      await page.locator('meta[name=description]').getAttribute('content')
    ).toBeTruthy();

    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth
      );
      expect(overflow, `sideways scroll at ${width}px`).toBeLessThanOrEqual(0);
    }

    // Bring every lazy image in, then check that each one decoded.
    for (const image of await page.locator('main img').all()) {
      if (!(await image.isVisible())) continue;
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() =>
          image.evaluate((node: HTMLImageElement) => node.naturalWidth)
        )
        .toBeGreaterThan(0);
    }
    expect(problems).toEqual([]);
  });
}

test('titles and descriptions are unique', async ({ request }) => {
  const seen = new Map<string, string>();
  for (const route of routes) {
    const html = await (await request.get(route)).text();
    for (const pattern of [
      /<title>([^<]+)/,
      /<meta name="description" content="([^"]+)/,
    ]) {
      const value = pattern.exec(html)?.[1] ?? '';
      expect(value, route).not.toBe('');
      expect(seen.get(value), `${route} repeats "${value}"`).toBeUndefined();
      seen.set(value, route);
    }
  }
});

test('every internal link and anchor resolves', async ({ page, request }) => {
  test.setTimeout(90_000);
  const links = new Set<string>();
  const linked = new Set<string>();
  for (const route of routes) {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    for (const href of await page
      .locator('a[href^="/"], a[href^="#"]')
      .evaluateAll(nodes => nodes.map(node => node.getAttribute('href')!))) {
      const url = new URL(href, 'http://site' + route);
      links.add(url.pathname + url.hash);
      linked.add(url.pathname);
    }
  }
  const html = new Map<string, string>();
  for (const link of links) {
    const [path, hash] = link.split('#');
    if (!html.has(path)) {
      const response = await request.get(path);
      expect(response.status(), path).toBe(200);
      html.set(path, await response.text());
    }
    if (hash) expect(html.get(path), link).toContain(`id="${hash}"`);
  }
  expect(routes.filter(route => !linked.has(route))).toEqual([]);
});

test('old addresses lead to a live page', async ({ request }) => {
  for (const { source, destination } of legacyRedirects) {
    const path = source.replace(':path*', 'maintenance-3');
    const first = await request.get(path, { maxRedirects: 0 });
    expect(first.status(), path).toBe(308);
    expect(first.headers().location, path).toBe(destination);
    expect((await request.get(destination)).status(), destination).toBe(200);
  }
});

test('an unknown address is a 404', async ({ request }) => {
  for (const path of [
    '/no-such-page',
    '/resources/no-such-article',
    '/policies/no-such-policy',
  ])
    expect((await request.get(path)).status(), path).toBe(404);
});

test('a symptom carries through to the contact form', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Retention times' }).click();
  await expect(
    page.getByRole('button', { name: 'Retention times' })
  ).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('link', { name: 'Send this to an engineer' }).click();
  await expect(page).toHaveURL(/about=shifting-retention/);
  await expect(page.getByLabel('How can we help?')).toHaveValue(
    /^Retention times are shifting/
  );
});

test('the page reads without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('/faq');
  await page.getByText('How do we start?').click();
  await expect(page.getByText('Have the instrument make')).toBeVisible();
  await page.goto('/');
  await expect(page.getByText('Founded by a service engineer')).toBeVisible();
  await context.close();
});

test('articles can be searched and filtered', async ({ page }) => {
  await page.goto('/resources');
  await page.getByLabel('Search articles').fill('degasser');
  await expect(page.getByRole('status')).toHaveText('1 article');
  await page.getByLabel('Search articles').fill('');
  await page.getByRole('button', { name: 'Compliance' }).click();
  await expect(page.getByRole('status')).toHaveText('1 article');
});
