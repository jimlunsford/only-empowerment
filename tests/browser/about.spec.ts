import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const sections = [
  'Born From Experience',
  'A Philosophy Put Into Practice',
  'Guidance, Not Control',
  'Freely Available to Everyone',
  'The Purpose Behind It All',
  'About the Founder',
];

test('About renders the source sections and quotes with safe links and footer-only navigation', async ({
  page,
}) => {
  await page.goto('/#/about');
  const about = page.getByRole('article', { name: 'About Only Empowerment' });
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('About Only Empowerment');
  await expect(page).toHaveTitle('About Only Empowerment | Only Empowerment');
  await expect(about.getByRole('heading', { level: 2 })).toHaveText(sections);
  await expect(about.locator('.about-subtitle')).toHaveText(
    "Empowering people to build a life they don't want to escape.",
  );
  await expect(about).toContainText('On August 2, 2015, he made the decision to get sober.');
  await expect(about.locator('blockquote')).toHaveText([
    'When I found recovery I wanted to give back and to serve others. I did and it helped me heal.',
    "The way I coach people is show them all the options on the table, let them decide which path they take and then help them down the path however they need me to help. It's not my job to dictate the path or the journey. It's my job to help them navigate it.",
  ]);
  await expect(about).toContainText('Each can also be explored independently');
  await expect(about).toContainText('its application extends beyond recovery');
  await expect(about).toContainText(
    'There are no accounts to create, no subscriptions to purchase, no tracking',
  );
  await expect(about).toContainText('stays within their browsers.');
  await expect(about).toContainText('Complete text-only reading editions');
  await expect(about).toContainText('Purchasing them is entirely optional.');
  await expect(about).toContainText('not professional medical or mental health treatment.');
  await expect(about).toContainText('can be found at JimLunsford.com (new tab).');
  const founder = about.getByRole('region', { name: 'About the Founder', exact: true });
  const contact = founder.getByRole('link', { name: 'jim@phoenix233.com', exact: true });
  await expect(contact).toHaveAttribute('href', 'mailto:jim@phoenix233.com');
  await expect(contact.locator('..')).toHaveText(
    'Questions or feedback about Only Empowerment can be sent to jim@phoenix233.com.',
  );
  await expect(
    page
      .locator('.site-header, .site-footer')
      .getByRole('link', { name: 'jim@phoenix233.com', exact: true }),
  ).toHaveCount(0);
  await expect(about.locator('input, textarea, select, button, form')).toHaveCount(0);
  await expect(page.locator('.site-header a[href="#/about"]')).toHaveCount(0);
  const footerLink = page
    .getByRole('contentinfo')
    .getByRole('link', { name: 'About', exact: true });
  await expect(footerLink).toHaveAttribute('href', '#/about');
  await expect(footerLink).toHaveAttribute('aria-current', 'page');
  for (const link of await about.locator('a[href^="https:"]').all()) {
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    await expect(link).toContainText('(new tab)');
  }
  await expect(
    about.getByRole('link', { name: 'JimLunsford.com (new tab)' }).first(),
  ).toHaveAttribute('href', 'https://jimlunsford.com/');
  await expect(about.getByRole('link', { name: 'Phoenix 2:33 LLC (new tab)' })).toHaveAttribute(
    'href',
    'https://phoenix233.com/',
  );
  const destinations = ['period', 'rebuild', 'loop', 'execution'];
  await expect(about.locator('a[href^="#/"]')).toHaveCount(destinations.length);
  for (const destination of destinations) {
    const link = about.locator(`a[href="#/${destination}"]`);
    expect(await link.getAttribute('target')).toBeNull();
    await link.click();
    await expect(page).toHaveURL(new RegExp(`#/${destination}$`));
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByRole('heading', { level: 1 })).not.toHaveText('That page is not here.');
    await expect(page.getByRole('link', { name: 'jim@phoenix233.com', exact: true })).toHaveCount(
      0,
    );
    await page.goBack();
    await expect(about).toBeVisible();
  }
});

for (const forcedColors of ['none', 'active'] as const) {
  test(`About heading follows keyboard and pointer focus conventions (${forcedColors})`, async ({
    page,
  }) => {
    await page.emulateMedia({ forcedColors });
    await page.goto('/#/about');
    const heading = page.locator('h1');
    await expect(heading).toHaveCSS('outline-style', 'none');
    await page.getByRole('link', { name: 'Only Empowerment home' }).click();
    const link = page.getByRole('contentinfo').getByRole('link', { name: 'About', exact: true });
    await link.click();
    await expect(heading).toBeFocused();
    await expect(heading).toHaveCSS('outline-style', 'none');
    await page.goBack();
    await link.focus();
    await page.keyboard.press('Enter');
    await expect(heading).toHaveText('About Only Empowerment');
    await expect(heading).toBeFocused();
    await expect(heading).toHaveCSS('outline-style', 'solid');
    await expect(heading).toHaveCSS('outline-width', '3px');
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await page.goBack();
    await expect(link).toBeFocused();
    await page.goForward();
    await expect(heading).toBeFocused();
    await page.reload();
    await expect(heading).toHaveText('About Only Empowerment');
    await expect(heading).toHaveCSS('outline-style', 'none');
    await link.focus();
    await page.keyboard.press('Enter');
    await expect(heading).toBeFocused();
    await expect(heading).toHaveCSS('outline-style', 'solid');
    const box = (await heading.boundingBox())!;
    expect(box.y).toBeGreaterThanOrEqual(8);
    expect(box.y + box.height).toBeLessThanOrEqual(page.viewportSize()!.height);
  });
}

for (const width of [320, 390, 768, 1440]) {
  test(`About uses editorial columns and clean stacking at ${width}px`, async ({ page }, info) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/#/about');
    await page.evaluate(() => document.fonts.ready);
    const about = page.locator('.about-page');
    await expect(about).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await expect(about.locator('h1')).toHaveCSS('font-family', /Source Serif/);
    await expect(about.locator('p').first()).toHaveCSS('font-family', /Source Sans/);
    for (const row of await about.locator('.about-intro, .about-section').all()) {
      const left = (await row.locator(':scope > :first-child').boundingBox())!;
      const right = (await row.locator(':scope > :last-child').boundingBox())!;
      expect(left.x).toBeGreaterThanOrEqual(0);
      expect(right.x + right.width).toBeLessThanOrEqual(width);
      if (width <= 768) {
        expect(right.y).toBeGreaterThan(left.y + left.height);
        expect(right.x).toBeCloseTo(left.x, 0);
      } else {
        expect(right.x).toBeGreaterThan(left.x + left.width);
        expect(right.y).toBeCloseTo(left.y, 0);
      }
    }
    if (info.project.name === 'chromium') {
      await page.screenshot({ path: info.outputPath(`about-${width}.png`), fullPage: true });
    }
  });
}

test('About remains accessible with enlarged text, spacing, and printing', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 1000 });
  await page.goto('/#/about');
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze()
    ).violations,
  ).toEqual([]);
  await page.evaluate(() => {
    document.documentElement.style.fontSize = '200%';
    for (const element of document.querySelectorAll<HTMLElement>('.about-page *')) {
      element.style.setProperty('line-height', '1.5', 'important');
      element.style.setProperty('letter-spacing', '.12em', 'important');
      element.style.setProperty('word-spacing', '.16em', 'important');
      if (element.tagName === 'P') element.style.setProperty('margin-bottom', '2em', 'important');
    }
  });
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.reload();
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.about-page')).toBeVisible();
  for (const heading of sections) {
    await expect(page.getByRole('heading', { name: heading, exact: true })).toBeVisible();
  }
  await expect(page.locator('.about-page blockquote')).toHaveCount(2);
});

test('static footer opens About and an existing Standard Card survives the visit', async ({
  page,
}) => {
  await page.goto('/read/privacy.html');
  const aboutLink = page.getByRole('contentinfo').getByRole('link', { name: 'About', exact: true });
  await expect(aboutLink).toHaveAttribute('href', '/#/about');
  await expect(page.locator('.footer-app-note')).toContainText(
    'About and Optional Standard Card require JavaScript.',
  );
  await aboutLink.click();
  await expect(page.locator('h1')).toHaveText('About Only Empowerment');
  const cardLink = page
    .getByRole('contentinfo')
    .getByRole('link', { name: 'Optional Standard Card', exact: true });
  await cardLink.click();
  await page.locator('#period-standard').fill('SYNTHETIC ABOUT: Keep this draft in the open tab.');
  await page.getByRole('contentinfo').getByRole('link', { name: 'About', exact: true }).click();
  await cardLink.click();
  await expect(page.locator('#period-standard')).toHaveValue(
    'SYNTHETIC ABOUT: Keep this draft in the open tab.',
  );
});

test('About reading preserves every text block and link without JavaScript', async ({
  page,
  browser,
  baseURL,
}) => {
  await page.goto('/#/about');
  const blocks = 'h1, h2, p:not(.about-reading-link)';
  const normalize = (values: string[]) => values.map((value) => value.replace(/\s+/g, ' ').trim());
  const expected = normalize(await page.locator('.about-page').locator(blocks).allTextContents());
  const edition = page.getByRole('link', { name: 'Open the complete reading edition (new tab)' });
  await expect(edition).toHaveAttribute('href', '/read/about.html');
  await expect(edition).toHaveAttribute('target', '_blank');
  await expect(edition).toHaveAttribute('rel', 'noopener noreferrer');
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  try {
    const reader = await context.newPage();
    expect((await reader.goto('/read/about.html'))?.status()).toBe(200);
    const article = reader.getByRole('article', { name: 'About Only Empowerment' });
    expect(normalize(await article.locator(blocks).allTextContents())).toEqual(expected);
    await expect(article.locator('input, textarea, select, button, form, details')).toHaveCount(0);
    await expect(reader.locator('script:not([src="/read/navigation.js"])')).toHaveCount(0);
    await expect(reader.locator('head link[rel="icon"]')).toHaveAttribute('href', '/favicon.svg');
    await expect(reader.locator('head link[rel="stylesheet"]')).toHaveAttribute(
      'href',
      '/read/resilience.css',
    );
    const links = await article.locator('a').evaluateAll((nodes) =>
      nodes.map((node) => ({
        text: node.textContent?.replace(/\s+/g, ' ').trim(),
        href: node.getAttribute('href'),
      })),
    );
    const appLinks = await page
      .locator('.about-page a:not([href="/read/about.html"])')
      .evaluateAll((nodes) =>
        nodes.map((node) => ({
          text: node.textContent?.replace(/\s+/g, ' ').trim(),
          href: node.getAttribute('href'),
        })),
      );
    const routes: Record<string, string> = {
      '#/period': '/read/index.html',
      '#/rebuild': '/read/rebuild.html',
      '#/loop': '/read/loop.html',
      '#/execution': '/read/execution.html',
    };
    expect(links).toEqual(
      appLinks.map((link) => ({ ...link, href: routes[link.href!] ?? link.href })),
    );
    for (const link of await article.locator('a[href^="https:"]').all()) {
      await expect(link).toHaveAttribute('target', '_blank');
      await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
      await expect(link).toContainText('(new tab)');
    }
    for (const href of Object.values(routes)) {
      await article.locator(`a[href="${href}"]`).click();
      await expect(reader).toHaveURL(new RegExp(href + '$'));
      await expect(reader.locator('h1')).toBeVisible();
      await reader.goBack();
    }
    await expect(
      reader.getByRole('link', { name: 'Open About in the application (requires JavaScript)' }),
    ).toHaveAttribute('href', '/#/about');
    await reader.goto('/read/index.html');
    await expect(reader.locator('.site-header a[href="/read/about.html"]')).toHaveCount(0);
    await reader
      .locator('main')
      .getByRole('link', { name: 'About Only Empowerment', exact: true })
      .click();
    await expect(reader).toHaveURL(/\/read\/about.html$/);
    for (const width of [320, 390, 768, 1440]) {
      await reader.setViewportSize({ width, height: 1000 });
      expect(await reader.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
      await expect(article.locator('h1')).toHaveCSS('font-family', /Source Serif/);
      if (width === 320) {
        expect(
          await article.locator('h1').evaluate((heading) => {
            const text = heading.firstChild!;
            const start = text.textContent!.indexOf('Empowerment');
            const range = document.createRange();
            range.setStart(text, start);
            range.setEnd(text, start + 'Empowerment'.length);
            return range.getClientRects().length;
          }),
        ).toBe(1);
      }
      await expect(article.locator('p').first()).toHaveCSS('font-family', /Source Sans/);
    }
    const measure = await article.evaluate((node) => {
      const probe = document.createElement('span');
      probe.style.width = '1ch';
      probe.style.display = 'block';
      node.append(probe);
      const result = node.getBoundingClientRect().width / probe.getBoundingClientRect().width;
      probe.remove();
      return result;
    });
    expect(measure).toBeGreaterThanOrEqual(65);
    expect(measure).toBeLessThanOrEqual(75);
    await reader.emulateMedia({ media: 'print' });
    await expect(article).toBeVisible();
    for (const heading of sections)
      await expect(article.getByRole('heading', { name: heading, exact: true })).toBeVisible();
    expect(normalize(await article.locator(blocks).allTextContents())).toEqual(expected);
  } finally {
    await context.close();
  }
});

test('About reading meets accessibility checks', async ({ page }) => {
  await page.goto('/read/about.html');
  expect(
    (
      await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
        .analyze()
    ).violations,
  ).toEqual([]);
});
