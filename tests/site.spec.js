import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { server } from '../scripts/serve.js';

test.beforeAll(() => new Promise((resolve) => server.listen(4191, '127.0.0.1', resolve)));
test.afterAll(() => new Promise((resolve) => server.close(resolve)));

test('public HTML and deep links work without JavaScript', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, viewport: { width: 375, height: 810 } });
  const response = await page.goto('http://127.0.0.1:4191/self-hosting/docker');
  expect(response.status()).toBe(200);
  await expect(page.locator('h1')).toHaveText('Docker Compose');
  await page.locator('#side').getByRole('link', { name: 'Quickstart', exact: true }).click();
  await expect(page.locator('h1')).toHaveText('Quickstart');
  expect((await page.goto('http://127.0.0.1:4191/missing/guide')).status()).toBe(404);
  await expect(page.locator('h1')).toHaveText('Page not found');
  await page.close();
});

test('responsive navigation, local search, theme and old links', async ({ page }) => {
  const requests = [],
    errors = [];
  page.on('request', (r) => requests.push(r.url()));
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  expect(requests.some((u) => u.endsWith('search.js'))).toBeFalsy();
  await page.keyboard.press('Control+k');
  await page.locator('input').fill('missing repo');
  await expect(page.locator('.result').first()).toContainText('Connect GitHub');
  await page.keyboard.press('Enter');
  await expect(page.locator('h1')).toHaveText('Connect GitHub');
  await page.locator('#theme').click();
  const selected = await page.locator('#theme').getAttribute('aria-pressed');
  await page.goto('/#ask/steps');
  await expect(page.locator('h1')).toHaveText('Ask');
  await expect(page.locator('#theme')).toHaveAttribute('aria-pressed', selected);
  await page.setViewportSize({ width: 375, height: 790 });
  await page.locator('#menu').click();
  await page.keyboard.press('Escape');
  await expect(page.locator('#menu')).toBeFocused();
  await page.locator('#menu').click();
  await page.locator('#side a[href="/api"]').click();
  await expect(page.locator('h1')).toHaveText('API reference');
  await page.locator('.copy').first().click();
  await expect(page.locator('.copy').first()).toHaveText(/Selected|Copied/);
  expect(
    requests.every((u) => u.startsWith('http://127.0.0.1:4191/') && !u.includes('/api/session')),
  ).toBeTruthy();
  expect(errors).toEqual([]);
});

test('navigation targets, viewport fit and accessible controls', async ({ page }) => {
  await page.goto('/');
  const paths = await page.locator('.navlink').evaluateAll((nodes) => nodes.map((n) => n.pathname));
  expect(paths.length).toBe(18);
  for (const path of paths) {
    expect((await page.goto(path)).status()).toBe(200);
    await page.evaluate(() => document.fonts.ready);
    for (const image of await page.locator('.screenshot').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect
        .poll(() => image.evaluate((img) => img.naturalHeight))
        .toBe(Number(await image.getAttribute('height')));
    }
    for (const width of [320, 490, 850, 851, 1120, 1121, 1440, 1920]) {
      await page.setViewportSize({ width, height: 850 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        path + ' at ' + width,
      ).toBeLessThanOrEqual(width);
    }
  }
  for (const width of [1440, 375]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto(width === 375 ? '/api' : '/');
    for (const mode of ['light', 'dark']) {
      if ((await page.locator('html').getAttribute('class')).includes('dark') !== (mode === 'dark'))
        await page.locator('#theme').click();
      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();
      expect(violations.map((v) => [v.id, v.nodes.map((n) => n.target)])).toEqual([]);
    }
  }
});

test('wide guides fill the space between the sidebars and show product links', async ({ page }) => {
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('/self-hosting/docker');
  const footer = page.getByRole('contentinfo');
  await expect(footer.getByRole('heading')).toHaveText(['Explore', 'Support']);
  await expect(footer).toContainText('Product of ChakraHub Co.');
  await expect(footer.getByRole('link', { name: 'ChakraHub Co.', exact: true })).toHaveAttribute('href', 'https://chakralabs.studio/');
  await expect(footer.getByText('SARVAS home')).toHaveAttribute('href', 'https://www.sarvas.tech/');
  expect((await page.locator('#side').boundingBox()).x).toBeLessThan(50);
  expect((await page.locator('article').boundingBox()).width).toBeGreaterThan(1100);
  const right = await page.locator('#right').boundingBox();
  expect(right.x + right.width).toBeGreaterThan(1870);
});
