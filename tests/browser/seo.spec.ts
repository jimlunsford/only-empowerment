import { test, expect } from '@playwright/test';

const paths = [
  '/',
  '/read/index.html',
  '/read/about.html',
  '/read/privacy.html',
  '/read/rebuild.html',
  '/read/loop.html',
  '/read/loop-practice.html',
  '/read/execution.html',
  '/read/ownership.html',
  '/read/purpose.html',
  '/read/resilience.html',
  '/read/integrity.html',
  '/read/discipline.html',
  '/read/empowerment.html',
  '/read/standard.html',
];

test('sitemap is valid XML and lists exactly the crawlable 200-status pages', async ({
  page,
  request,
}) => {
  const staging = (await (await request.get('/build.json')).json()).presentation === 'staging';
  const response = await request.get('/sitemap.xml');
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('xml');
  await page.goto('/');
  const parsed = await page.evaluate(
    (xml) => {
      const document = new DOMParser().parseFromString(xml, 'application/xml');
      return {
        errors: document.querySelectorAll('parsererror').length,
        namespace: document.documentElement.namespaceURI,
        locations: [...document.querySelectorAll('urlset > url > loc')].map(
          (node) => node.textContent!,
        ),
      };
    },
    await response.text(),
  );
  expect(parsed.errors).toBe(0);
  expect(parsed.namespace).toBe('http://www.sitemaps.org/schemas/sitemap/0.9');
  expect(parsed.locations.sort()).toEqual(
    staging ? [] : paths.map((path) => `https://onlyempowerment.com${path}`).sort(),
  );
  for (const location of parsed.locations) {
    const result = await request.get(new URL(location).pathname, { maxRedirects: 0 });
    expect(result.status(), location).toBe(200);
    expect(await result.text()).not.toMatch(/name="robots" content="[^"]*noindex/);
  }
});

test('homepage and every reader expose unique metadata and production canonicals without JavaScript', async ({
  browser,
  baseURL,
  request,
}) => {
  const staging = (await (await request.get('/build.json')).json()).presentation === 'staging';
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const page = await context.newPage();
    const titles = new Set<string>();
    const descriptions = new Set<string | null>();
    for (const path of paths) {
      expect((await page.goto(path))?.status(), path).toBe(200);
      const title = await page.title();
      expect(title).toContain('Only Empowerment');
      titles.add(title);
      const description = page.locator('head meta[name="description"]');
      await expect(description).toHaveCount(1);
      await expect(description).toHaveAttribute('content', /\S.{40,}/);
      descriptions.add(await description.getAttribute('content'));
      const canonical = page.locator('head link[rel="canonical"]');
      await expect(canonical).toHaveCount(1);
      await expect(canonical).toHaveAttribute('href', `https://onlyempowerment.com${path}`);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        'content',
        staging ? 'noindex, nofollow' : 'index, follow',
      );
    }
    expect(titles.size).toBe(paths.length);
    expect(descriptions.size).toBe(paths.length);
  } finally {
    await context.close();
  }
});
