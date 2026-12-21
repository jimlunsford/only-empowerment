import { openSiteMenu } from './helpers/site-menu';
import { founderCopyright, founderCredit } from '../../src/site-footer-content';
import { test, expect, type Page } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import AxeBuilder from '@axe-core/playwright';
import { seed } from './helpers/legacy-records';

const values = ['ownership', 'purpose', 'resilience', 'integrity', 'discipline', 'empowerment'];
const tools = [
  'decision-room',
  'next-move',
  'build-a-standard',
  'reset',
  'rebuild-map',
  'do-it-now',
];
const routes = [
  '/',
  '/loop',
  '/loop/practice',
  '/execution',
  '/period',
  '/period/teaching-order',
  '/period/values',
  ...values.map((v) => '/period/values/' + v),
  '/period/practice',
  '/period/practice/responses',
  '/period/practice/follow-through',
  '/period/practice/connected-code',
  '/period/purpose/evening',
  '/period/resilience/pressure',
  '/period/integrity/record',
  '/period/discipline/pattern',
  '/period/values/discipline/examine',
  ...[
    'promise',
    'first-action',
    'repeated-action',
    'miss',
    'return',
    'changed-capacity',
    'continuation',
  ].map((anchor) => '/period/discipline/pattern/' + anchor),
  '/period/empowerment/conversation',
  '/period/standard',
  '/period/book',
  '/tools',
  '/saved',
  '/approach',
  '/privacy',
  '/about',
  ...tools.map((t) => '/tools/' + t),
  '/missing',
];
const mainNav = (page: Page) => page.getByRole('navigation', { name: 'Main navigation' });
const footer = (page: Page) => page.getByRole('contentinfo');
const dataButton = (page: Page) =>
  page.getByRole('button', { name: 'Delete legacy tool data', exact: true });
const snapshot = (page: Page) =>
  page.evaluate(() => Object.fromEntries(Object.entries(localStorage)));
const privateDraft = 'SYNTHETIC WORK23: Keep my words.\nOne intended behavior, not proof.';
test('all public and retired hash routes retain educational navigation without legacy entry links', async ({
  page,
}) => {
  test.setTimeout(120000);
  for (const route of routes) {
    await page.goto('/#' + route);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    if (
      route !== '/missing' &&
      !['/tools', '/saved', '/approach'].includes(route) &&
      !route.startsWith('/tools/')
    )
      await expect(page.getByRole('heading', { level: 1 })).not.toHaveText(
        'That page is not here.',
      );
    const periodRoute = route === '/period' || route.startsWith('/period/');
    const periodLanding = ['/period', '/period/teaching-order'].includes(route);
    if (periodLanding) {
      await expect(mainNav(page)).toHaveCount(0);
      await openSiteMenu(page);
      await expect(
        page.getByRole('navigation', { name: 'Framework navigation' }).getByRole('link'),
      ).toHaveText([
        'Frameworks',
        'The PERIOD Code',
        'How to Rebuild Yourself',
        'The Discipline Loop',
        'Pure Execution Mode',
      ]);
    } else if (periodRoute) {
      {
        await openSiteMenu(page);
        await expect(mainNav(page).getByRole('link')).toHaveText([
          'Why PERIOD?',
          'Explore the values',
        ]);
      }
    } else {
      {
        await openSiteMenu(page);
        await expect(mainNav(page).getByRole('link')).toHaveText([
          'Frameworks',
          'The PERIOD Code',
          'How to Rebuild Yourself',
          'The Discipline Loop',
          'Pure Execution Mode',
        ]);
      }
    }
    {
      await openSiteMenu(page);
      expect(
        await mainNav(page)
          .getByRole('link')
          .evaluateAll((links) => links.map((l) => l.getAttribute('href'))),
      ).toEqual(
        periodLanding
          ? []
          : periodRoute
            ? ['#/period/why', '#/period/teaching-order']
            : ['#/', '#/period', '#/rebuild', '#/loop', '#/execution'],
      );
    }
    await expect(
      footer(page).getByRole('navigation', { name: 'About this site' }).getByRole('link'),
    ).toHaveText([
      'About',
      'The PERIOD Code',
      'How to Rebuild Yourself',
      'The Discipline Loop',
      'Pure Execution Mode',
      'All reading editions (new tab)',
      'Books (new tab)',
      'Privacy & source',
    ]);
    await expect(footer(page).getByRole('navigation', { name: 'Existing work' })).toHaveCount(0);
    await expect(
      page.locator('a[href^="#/tools"], a[href="#/saved"], a[href="#/approach"]'),
    ).toHaveCount(0);
    await expect(
      footer(page).getByRole('navigation', { name: 'Your practice' }).getByRole('link'),
    ).toHaveText(['Optional Standard Card']);
    await expect(
      footer(page).getByRole('link', { name: 'Optional Standard Card' }),
    ).toHaveAttribute('href', '#/period/standard');
    await expect(
      footer(page).locator('.footer-meta, .footer-software, .footer-education'),
    ).toHaveCount(0);
    await expect(footer(page)).toHaveCount(1);
    await expect(page.locator('#educational-fallback')).toHaveCount(0);
    await expect(footer(page).locator('.founder-copyright')).toHaveText(founderCopyright);
    await expect(footer(page).locator('.founder-copyright a').nth(0)).toHaveAttribute(
      'href',
      'https://jimlunsford.com/',
    );
    await expect(footer(page).locator('.founder-credit')).toHaveText(founderCredit);
    await expect(footer(page).locator('.founder-credit a')).toHaveAttribute(
      'href',
      'https://phoenix233.com/',
    );
    if (!periodRoute) {
      await openSiteMenu(page);
      await mainNav(page).getByRole('link', { name: 'The PERIOD Code' }).click();
    }
    if (!periodRoute || periodLanding) {
      await page.locator('.home-continue a').click();
      await expect(page.locator('h1')).toBeFocused();
    }
    {
      await openSiteMenu(page);
      await mainNav(page).getByRole('link', { name: 'Explore the values' }).click();
    }
    await expect(page.locator('[id="/period/teaching-order"]')).toBeFocused();
    await expect(
      page.getByRole('navigation', { name: 'PERIOD teaching order' }).getByRole('link'),
    ).toHaveCount(6);
    {
      await openSiteMenu(page);
      await expect(mainNav(page)).toHaveCount(0);
      await expect(
        page
          .getByRole('navigation', { name: 'Framework navigation' })
          .getByRole('link', { name: 'The PERIOD Code', exact: true }),
      ).toHaveAttribute('aria-current', 'location');
    }
  }
});

test('same-page first moment, teaching sections, repeat activation, Back and Forward retain location, focus and reading position', async ({
  page,
}) => {
  await page.goto('/#/period/values/ownership');
  const start = page.getByRole('link', { name: 'Start with an ordinary moment', exact: true });
  await openSiteMenu(page);
  await mainNav(page).getByRole('link', { name: 'Explore the values', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('[id="/period/teaching-order"]')).toBeFocused();
  await page.evaluate(() => scrollTo(0, 650));
  await expect.poll(() => page.evaluate(() => Math.abs(scrollY - 650))).toBeLessThan(1);
  // Firefox can represent this position fractionally. Restore the exact observed position.
  const readingPosition = await page.evaluate(() => scrollY);
  await footer(page)
    .getByRole('link', { name: 'Privacy & source', exact: true })
    .evaluate((e: HTMLElement) => e.click());
  await expect(page.locator('h1')).toBeFocused();
  await page.goBack();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(readingPosition);
  await page.goForward();
  await expect(page.locator('h1')).toHaveText('Your answers are not ours to collect.');
  await page.goBack();
  await openSiteMenu(page);
  await start.click();
  await expect(page.locator('[id="/period/first-moment"]')).toBeFocused();
  await page.evaluate(() => scrollTo(0, 0));
  await openSiteMenu(page);
  await start.click();
  await expect(page.locator('[id="/period/first-moment"]')).toBeFocused();
  await page.locator('.home-continue a').click();
  await expect(page.locator('h1')).toBeFocused();
  await openSiteMenu(page);
  await mainNav(page).getByRole('link', { name: 'Explore the values', exact: true }).press('Enter');
  await expect(page.locator('[id="/period/teaching-order"]')).toBeFocused();
  await footer(page).getByRole('link', { name: 'Optional Standard Card', exact: true }).click();
  {
    await openSiteMenu(page);
    await mainNav(page).getByRole('link', { name: 'Why PERIOD?', exact: true }).click();
  }
  await expect(page.locator('[id="/period/why"]')).toBeFocused();
  {
    await openSiteMenu(page);
    await expect(
      page
        .getByRole('navigation', { name: 'Framework navigation' })
        .getByRole('link', { name: 'The PERIOD Code', exact: true }),
    ).toHaveAttribute('aria-current', 'location');
  }
});

test('fictional legacy bytes survive navigation; confirmed deletion is scoped and keeps the Standard Card', async ({
  page,
}, info) => {
  await seed(page);
  const original = await snapshot(page);
  await footer(page).getByRole('link', { name: 'Optional Standard Card' }).click();
  await page.locator('#period-valueId').selectOption('integrity');
  await page.locator('#period-standard').fill(privateDraft);
  await page.locator('#period-nextApplication').fill('SYNTHETIC: Give the next update honestly.');
  await footer(page).getByRole('link', { name: 'Privacy & source', exact: true }).click();
  expect(await snapshot(page)).toEqual(original);
  await dataButton(page).click();
  await expect(page.getByRole('dialog')).toContainText('Standard Card draft will not be cleared');
  await page.keyboard.press('Escape');
  await expect(dataButton(page)).toBeFocused();
  expect(await snapshot(page)).toEqual(original);
  await dataButton(page).click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Confirm deletion of legacy data', exact: true })
    .click();
  await expect(page.locator('.local-delete [role="status"]')).toContainText('removal was verified');
  await expect(page.locator('.local-delete [role="status"]')).toContainText(
    'Standard Card draft was not cleared',
  );
  expect(await snapshot(page)).toEqual({ 'unrelated-work23': 'leave intact' });
  await footer(page).getByRole('link', { name: 'Optional Standard Card' }).click();
  await expect(page.locator('#period-standard')).toHaveValue(privateDraft);
  await expect(page.locator('#period-valueId')).toHaveValue('integrity');
  await page.getByRole('button', { name: 'Clear this draft', exact: true }).click();
  await page.getByRole('button', { name: 'Keep writing' }).click();
  await expect(page.locator('#period-standard')).toHaveValue(privateDraft);
  await page.getByRole('button', { name: 'Clear this draft', exact: true }).click();
  await page.getByRole('button', { name: 'Clear draft', exact: true }).click();
  await expect(page.locator('#period-standard')).toHaveValue('');
  expect(await snapshot(page)).toEqual({ 'unrelated-work23': 'leave intact' });
  await writeFile(
    info.outputPath('work28-fictional-records.json'),
    JSON.stringify(original, null, 2),
  );
});

test('denied storage deletion reports failure accurately and preserves the separate draft', async ({
  page,
}) => {
  await page.goto('/#/period/standard');
  await page.locator('#period-standard').fill(privateDraft);
  await page.evaluate(() =>
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new Error('synthetic denied storage');
      },
    }),
  );
  await footer(page).getByRole('link', { name: 'Privacy & source', exact: true }).click();
  await dataButton(page).click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Confirm deletion of legacy data', exact: true })
    .click();
  await expect(page.locator('.local-delete [role="status"]')).toContainText(
    'could not be verified',
  );
  await expect(page.locator('.local-delete [role="status"]')).toContainText(
    'Standard Card draft was not cleared',
  );
  await footer(page).getByRole('link', { name: 'Optional Standard Card' }).click();
  await expect(page.locator('#period-standard')).toHaveValue(privateDraft);
});

for (const width of [1440, 390, 320])
  test(`shared navigation and support pages reflow at ${width} CSS pixels`, async ({
    page,
  }, info) => {
    test.setTimeout(120000);
    await page.setViewportSize({ width, height: 900 });
    await seed(page);
    for (const [name, route] of [
      ['home', '/'],
      ['lesson', '/period/values/ownership'],
      ['unavailable', '/tools'],
      ['privacy', '/privacy'],
      ['book', '/period/book'],
    ]) {
      await page.goto('/#' + route);
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
      const mark = page.locator('.wordmark');
      const markBounds = await mark.boundingBox();
      expect(markBounds).not.toBeNull();
      expect(markBounds!.x).toBeGreaterThanOrEqual(0);
      expect(markBounds!.x + markBounds!.width).toBeLessThanOrEqual(width);
      const markLineHeight = await mark.evaluate((el) =>
        parseFloat(getComputedStyle(el).lineHeight),
      );
      expect(markBounds!.height).toBeLessThanOrEqual(markLineHeight + 1);
      await page.keyboard.press('Tab');
      for (const link of await mainNav(page).getByRole('link').all()) {
        await link.focus();
        await expect(link).toBeFocused();
        expect(await link.evaluate((el) => getComputedStyle(el).outlineStyle)).not.toBe('none');
      }
      expect(
        (
          await new AxeBuilder({ page })
            .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
            .analyze()
        ).violations,
      ).toEqual([]);
      if (info.project.name === 'chromium') {
        await page.evaluate(() => {
          (document.activeElement as HTMLElement)?.blur();
          scrollTo(0, 0);
        });
        await page.screenshot({
          path: info.outputPath(`work28-${name}-${width}.png`),
          fullPage: true,
        });
        await footer(page).screenshot({
          path: info.outputPath(`work28-${name}-footer-${width}.png`),
        });
      }
    }
  });

test('new shell supports keyboard sequence, text spacing, enlarged text and emulated contrast and reduced motion', async ({
  page,
}, info) => {
  test.setTimeout(90000);
  await page.setViewportSize({ width: 320, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce', forcedColors: 'active' });
  await page.goto('/#/tools');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Only Empowerment home' })).toBeFocused();
  for (const link of await mainNav(page).getByRole('link').all()) {
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
  }
  const footerLinks = await footer(page).getByRole('link').all();
  await footerLinks[0].focus();
  for (const link of footerLinks.slice(1)) {
    await page.keyboard.press('Tab');
    await expect(link).toBeFocused();
  }
  for (const route of ['/tools', '/saved', '/period/values/ownership', '/']) {
    await page.evaluate((r) => {
      location.hash = r;
    }, route);
    await expect(page.locator('h1')).toBeVisible();
    await page.evaluate(() => {
      document.documentElement.style.fontSize = '200%';
      for (const element of document.querySelectorAll<HTMLElement>('*')) {
        element.style.setProperty('letter-spacing', '.12em', 'important');
        element.style.setProperty('word-spacing', '.16em', 'important');
        element.style.setProperty('line-height', '1.5', 'important');
        if (element.tagName === 'P') element.style.setProperty('margin-bottom', '2em', 'important');
      }
    });
    const overflow = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>('body *'))
        .filter((el) => el.scrollWidth > el.clientWidth + 1)
        .slice(0, 15)
        .map((el) => ({
          tag: el.tagName,
          class: el.className,
          right: el.getBoundingClientRect().right,
          scroll: el.scrollWidth,
          client: el.clientWidth,
          text: el.textContent?.slice(0, 80),
        })),
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      JSON.stringify({ route, overflow }),
    ).toBe(true);
  }
  if (info.project.name === 'chromium')
    await page.screenshot({
      path: info.outputPath('work28-320-enlarged-spacing-forced-colors.png'),
      fullPage: true,
    });
});
