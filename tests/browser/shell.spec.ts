import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { periodCard } from './helpers/period-card';
const routes = [
  '/',
  '/privacy',
  '/period/book',
  '/period/standard',
  '/tools',
  '/saved',
  '/approach',
  '/tools/decision-room',
  '/tools/next-move',
  '/tools/build-a-standard',
  '/tools/reset',
  '/tools/rebuild-map',
  '/tools/do-it-now',
];
test('all shell routes are accessible and fit the viewport', async ({ page }, testInfo) => {
  for (const route of routes) {
    await page.goto(`/#${route}`);
    await expect(page.locator('h1')).toBeVisible();
    expect(
      (
        await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze()
      ).violations,
    ).toEqual([]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    if (['chromium', 'mobile-chromium'].includes(testInfo.project.name) && route === '/')
      await page.screenshot({
        path: testInfo.outputPath('home.png'),
        fullPage: true,
      });
  }
});
test('private marker stays out of requests and storage; internal navigation retains it and reload clears it', async ({
  page,
  context,
  baseURL,
}) => {
  const requests: { url: string; method: string; data: string | null }[] = [];
  page.on('request', (r) =>
    requests.push({ url: r.url(), method: r.method(), data: r.postData() }),
  );
  const marker = 'PRIVATE-SYNTHETIC-OE-9136';
  await periodCard(page, marker);
  expect(
    requests.every(
      (r) =>
        r.method === 'GET' &&
        new URL(r.url).origin === new URL(baseURL!).origin &&
        !JSON.stringify(r).includes(marker),
    ),
  ).toBe(true);
  expect(await page.evaluate(() => [localStorage.length, sessionStorage.length])).toEqual([0, 0]);
  expect(await context.cookies()).toEqual([]);
  expect(await page.evaluate(() => indexedDB.databases())).toEqual([]);
  await page
    .getByRole('contentinfo')
    .getByRole('link', { name: 'Privacy & source', exact: true })
    .click();
  await expect(page.locator('h1')).toContainText('Your answers are not ours to collect.');
  await page.goBack();
  await expect(page.locator('[data-field="standard"]')).toHaveText(marker);
  await page.reload();
  await expect(page.locator('#period-standard')).toHaveValue('');
});
test('keyboard skip, route focus and not-found recovery', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await page
    .getByRole('contentinfo')
    .getByRole('link', { name: 'Privacy & source', exact: true })
    .click();
  await expect(page.locator('h1')).toBeFocused();
  for (const route of ['/unknown', '/preview', '/tools/unknown']) {
    await page.goto('/#' + route);
    await expect(page.getByRole('heading', { name: 'That page is not here.' })).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  }
});
test('Privacy & source and metadata identify the same build', async ({
  page,
  request,
  browser,
}) => {
  await page.goto('/');
  const metadata = await (await request.get('/build.json')).json();
  expect(metadata.commit).toMatch(/^[0-9a-f]{40}$/);
  await page
    .getByRole('contentinfo')
    .getByRole('link', { name: 'Privacy & source', exact: true })
    .click();
  await expect(page.locator('.source-information')).toContainText('No warranty');
  if (!metadata.dirty)
    await expect(
      page.locator('.source-information').getByRole('link', { name: 'Corresponding source' }),
    ).toHaveAttribute('href', metadata.source);
  const contact = page.getByRole('link', { name: 'jim@phoenix233.com', exact: true });
  await expect(contact).toHaveAttribute('href', 'mailto:jim@phoenix233.com');
  const contactText = 'Questions about privacy or this site can be sent to jim@phoenix233.com.';
  await expect(contact.locator('..')).toHaveText(contactText);
  await expect(
    page
      .locator('.site-header, .site-footer')
      .getByRole('link', { name: 'jim@phoenix233.com', exact: true }),
  ).toHaveCount(0);
  const readingContext = await browser.newContext({ javaScriptEnabled: false });
  try {
    const reading = await readingContext.newPage();
    await reading.goto(new URL('/read/privacy.html', page.url()).href);
    const readingContact = reading.getByRole('link', { name: 'jim@phoenix233.com', exact: true });
    await expect(readingContact).toHaveAttribute('href', 'mailto:jim@phoenix233.com');
    await expect(readingContact.locator('..')).toHaveText(contactText);
    await expect(
      reading
        .locator('.site-header, .site-footer')
        .getByRole('link', { name: 'jim@phoenix233.com', exact: true }),
    ).toHaveCount(0);
  } finally {
    await readingContext.close();
  }
});

test('320px layout and long answers reflow without horizontal scrolling', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('h1')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await periodCard(page, 'x'.repeat(500));
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
