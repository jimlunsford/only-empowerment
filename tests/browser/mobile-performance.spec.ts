import { test, expect } from '@playwright/test';

// These exercise real requests from the built application, including native
// dynamic imports under the unchanged connect-src 'none' policy.
test('homepage defers teaching modules and uses small local font subsets', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await page.goto('/');
  await expect(page.locator('#app h1')).toHaveText('A place to learn how to live differently.');
  await page.evaluate(() => document.fonts.ready);
  expect(requests.filter((url) => /\/assets\/.*\.js$/.test(url)).length).toBeLessThanOrEqual(3);
  expect(requests.some((url) => /\/(Rebuild|Execution|PeriodLearning|Loop)-/.test(url))).toBe(
    false,
  );
  expect(requests.some((url) => /OEReadingSans-Regular\.latin\./.test(url))).toBe(true);
  expect(requests.some((url) => /OEReadingSerif-Regular\.latin\./.test(url))).toBe(true);
  expect(requests.some((url) => /\/fonts\/Source/.test(url))).toBe(false);
  const link = page.locator('#app main a[href="#/rebuild"]').first();
  await link.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#app .rebuild-guide')).toBeVisible();
  await expect(page.locator('#app h1').first()).toBeFocused();
  expect(requests.some((url) => /\/Rebuild-/.test(url))).toBe(true);
  expect(requests.some((url) => /\/Execution-/.test(url))).toBe(false);
});

test('a superseded slow route cannot replace the latest route or its heading focus', async ({
  page,
}) => {
  let release!: () => void;
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  let requested!: () => void;
  const arrived = new Promise<void>((resolve) => {
    requested = resolve;
  });
  await page.route('**/Rebuild-*.js', async (route) => {
    requested();
    await held;
    await route.continue();
  });
  await page.goto('/');
  await expect(page.locator('#app h1')).toBeVisible();
  await page.locator('#app main a[href="#/rebuild"]').first().click();
  await arrived;
  await page.locator('#app main a[href="#/execution"]').first().focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#app .execution-screen')).toBeVisible();
  release();
  await expect(page.locator('#app h1').first()).toBeFocused();
  await page.waitForLoadState('networkidle');
  await expect(page).toHaveURL(/#\/execution$/);
  await expect(page.locator('#app .rebuild-guide')).toHaveCount(0);
});

test('a failed initial route chunk preserves complete native teaching', async ({ page }) => {
  await page.route('**/Rebuild-*.js', (route) => route.abort());
  await page.goto('/#/rebuild');
  await expect(page.locator('#educational-fallback')).toBeVisible();
  await expect(
    page.locator('#educational-fallback main a[href="/read/rebuild.html"]').first(),
  ).toBeVisible();
  await expect(page.locator('#app')).toBeEmpty();
});

test('characters outside the Latin subset retain the original font coverage', async ({ page }) => {
  const fonts: string[] = [];
  page.on('request', (request) => {
    if (request.url().endsWith('.woff2')) fonts.push(request.url());
  });
  await page.goto('/#/period/standard');
  await page.locator('#period-standard').fill('Δοκιμή Жизнь');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('#period-standard')).toHaveValue('Δοκιμή Жизнь');
  await expect
    .poll(() => fonts.some((url) => url.endsWith('/SourceSans3-Regular.otf.woff2')))
    .toBe(true);
});

test('a failed navigation keeps a private draft available and offers recovery', async ({
  page,
}) => {
  await page.goto('/#/period/standard');
  await page
    .locator('#period-standard')
    .fill('SYNTHETIC private draft retained during module failure.');
  await page.route('**/Rebuild-*.js', (route) => route.abort());
  await page.locator('footer a[href="#/rebuild"]').click();
  await expect(page.getByRole('alert')).toContainText('Your work is still in this tab.');
  await expect(page.locator('#period-standard')).toHaveValue(
    'SYNTHETIC private draft retained during module failure.',
  );
  await expect(page.getByRole('link', { name: 'Open reading editions (new tab)' })).toHaveAttribute(
    'target',
    '_blank',
  );
  await page.unroute('**/Rebuild-*.js');
  const popupPromise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Try page in a new tab', exact: true }).click();
  const recovered = await popupPromise;
  await expect(recovered.locator('#app .rebuild-guide')).toBeVisible();
  await expect(page).toHaveURL(/#\/period\/standard$/);
  await expect(page.locator('#period-standard')).toHaveValue(
    'SYNTHETIC private draft retained during module failure.',
  );
  await recovered.close();
});

test('Back during a cold route load does not save the old viewport as the new route', async ({
  page,
}) => {
  let release!: () => void;
  const held = new Promise<void>((resolve) => {
    release = resolve;
  });
  let requested!: () => void;
  const arrived = new Promise<void>((resolve) => {
    requested = resolve;
  });
  await page.route('**/Rebuild-*.js', async (route) => {
    requested();
    await held;
    await route.continue();
  });
  await page.goto('/');
  await page.locator('#app .framework-options a[href="#/rebuild"]').click();
  await arrived;
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  release();
  await page.waitForLoadState('networkidle');
  await expect(page.locator('#app .framework-hub')).toBeVisible();
  await page.goForward();
  await expect(page.locator('#app .rebuild-guide')).toBeVisible();
  await expect(page.locator('#app h1')).toBeFocused();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});
