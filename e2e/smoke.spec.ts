import { expect, test, type Page } from '@playwright/test';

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

/** Reads down the article list until every batch has joined it. */
async function showAll(page: Page) {
  const more = page.getByRole('button', { name: 'Show more articles' });
  await expect(async () => {
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'instant' })
    );
    await expect(more).toHaveCount(0, { timeout: 200 });
  }).toPass();
}

test('articles load six at a time', async ({ page }) => {
  await page.goto('/resources');
  const cards = page.locator('main ul article');
  await expect(cards).toHaveCount(6);
  await page.waitForTimeout(500);
  await expect(cards).toHaveCount(6);
  await page
    .getByRole('button', { name: 'Show more articles' })
    .scrollIntoViewIfNeeded();
  await expect(cards).toHaveCount(12);
  await showAll(page);
  await expect(cards).toHaveCount(articles.length);
});

test('every internal link and anchor resolves', async ({ page, request }) => {
  test.setTimeout(90_000);
  const links = new Set<string>();
  const linked = new Set<string>();
  for (const route of routes) {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    if (route === '/resources') await showAll(page);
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

const waiting = () =>
  document
    .getAnimations()
    .filter(
      animation =>
        animation.playState === 'paused' &&
        (animation.effect as KeyframeEffect).target?.getClientRects().length
    ).length;

test('sections arrive and figures count as they are reached', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
  expect(await page.evaluate(waiting)).toBeGreaterThan(0);
  const figure = page.locator('[data-count]').first();
  await expect(figure).toHaveText('0%');
  await figure.scrollIntoViewIfNeeded();
  await expect(figure).toHaveText('95%');

  // Read to the end: nothing may be left hidden.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += innerHeight / 2) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise(done => setTimeout(done, 60));
    }
  });
  await expect.poll(() => page.evaluate(waiting)).toBe(0);

  await page.getByRole('button', { name: 'Back to top' }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test('reduced motion shows the finished page', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('html')).not.toHaveAttribute('data-motion', 'on');
  expect(await page.evaluate(waiting)).toBe(0);
  await expect(page.locator('[data-count]').first()).toHaveText('95%');
  await context.close();
});

test('questions open one at a time', async ({ page }) => {
  await page.goto('/faq');
  const questions = page.locator('details');
  await questions.nth(0).locator('summary').click();
  await questions.nth(2).locator('summary').click();
  await expect(page.locator('details[open]')).toHaveCount(1);
  await expect(questions.nth(2)).toHaveAttribute('open');
});

test('the scrollbar follows the page and can be dragged', async ({ page }) => {
  await page.goto('/services');
  const bar = page.locator('.page-scrollbar');
  await expect(bar).toBeVisible();
  // It floats: the page keeps the full width of the window.
  expect(
    await page.evaluate(() => innerWidth - document.documentElement.clientWidth)
  ).toBe(0);
  const box = (await bar.locator('span').boundingBox())!;
  const x = box.x + box.width / 2;
  // The header must not cover it at the top of the page.
  expect(
    await page.evaluate(
      ([left, top]) =>
        !!document.elementFromPoint(left, top)?.closest('.page-scrollbar'),
      [x, box.y + 10]
    )
  ).toBe(true);
  await page.mouse.move(x, box.y + 10);
  await page.mouse.down();
  await page.mouse.move(x, 2000, { steps: 5 });
  await page.mouse.up();
  await expect
    .poll(() =>
      page.evaluate(
        () => document.body.scrollHeight - innerHeight - Math.round(scrollY)
      )
    )
    .toBeLessThan(2);
});

test.describe('cookie question', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('is asked once, and the answer can be changed', async ({
    page,
    context,
  }) => {
    const answer = async () =>
      (await context.cookies()).find(({ name }) => name === 'labserve-consent')
        ?.value;
    const question = page.getByRole('region', {
      name: 'Your privacy, your choice',
    });
    await page.goto('/');
    await expect(question).toBeVisible();
    expect(await answer()).toBeUndefined();

    await question.getByRole('button', { name: 'Reject' }).click();
    await expect(question).toHaveCount(0);
    expect(await answer()).toBe('rejected');
    await page.goto('/services');
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'on');
    await expect(question).toHaveCount(0);

    const settings = page.getByRole('button', { name: 'Cookie settings' });
    await settings.click();
    await expect(question).toBeFocused();
    await question.getByRole('button', { name: 'Accept' }).click();
    await expect(settings).toBeFocused();
    expect(await answer()).toBe('accepted');
  });

  test('contacts Google only after a yes', async ({ page }) => {
    const calls: string[] = [];
    await page.route(/googletagmanager|google-analytics/, route => {
      calls.push(route.request().url());
      return route.fulfill({ contentType: 'text/javascript', body: '' });
    });
    await page.goto('/');
    const accept = page.getByRole('button', { name: 'Accept' });
    await expect(accept).toBeVisible();
    await page.waitForTimeout(500);
    expect(calls).toEqual([]);
    await accept.click();
    // Without a measurement ID there is no analytics to load.
    if (process.env.NEXT_PUBLIC_GA_ID)
      await expect.poll(() => calls.length).toBe(1);
  });
});
