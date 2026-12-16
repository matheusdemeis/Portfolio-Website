import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import metadata from '../src/content/seo.json' with { type: 'json' };

test('preserved routes serve crawlable metadata and hydrate without errors', async ({ page, request }) => {
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  for (const [path, meta] of Object.entries(metadata)) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(await response.text()).toContain(`<title>${meta.title}</title>`);
    expect(await response.text()).toContain('<h1');
    await page.goto(path);
    await expect(page).toHaveTitle(meta.title);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://www.matheusdemeis.com${path}`);
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', `https://www.matheusdemeis.com${meta.image}`);
  }
  expect(errors).toEqual([]);
  expect((await request.get('/robots.txt')).status()).toBe(200);
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const path of Object.keys(metadata)) expect(sitemap).toContain(`https://www.matheusdemeis.com${path}</loc>`);
});

test('foundation navigation, narrow screens, and accessibility', async ({ page }, info) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('OFF-PISTE');
  const tab = info.project.name === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
  await page.keyboard.press(tab);
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
  await expect(page.getByRole('link', { name: 'View Resume' })).toHaveAttribute('href', /drive.google.com/);
  await page.getByRole('link', { name: 'Tandem', exact: true }).click();
  await expect(page.locator('h1')).toBeFocused();
  await expect(page.locator('h1')).toHaveText('Tandem');
  await page.goBack();
  await expect(page.locator('h1')).toHaveText('OFF-PISTE');
});

test('redirects and exact-case 404 behavior match existing hosting routes', async ({ page, request }) => {
  const redirect = await request.get('/projects', { maxRedirects: 0 });
  expect(redirect.status()).toBe(308);
  expect(redirect.headers().location).toBe('/');
  for (const path of ['/unknown', '/projects/unknown', '/PROJECTS/tandem', '/projects/vibeplay']) {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.locator('h1')).toHaveText('This page could not be found.');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex,follow');
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  }
});

test('foundation remains available without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:4173/');
  await expect(page.getByRole('heading', { name: 'OFF-PISTE' })).toBeVisible();
  await page.getByRole('link', { name: 'Tandem', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Tandem', exact: true })).toBeVisible();
  await context.close();
});
