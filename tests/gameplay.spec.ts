import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('snowboarding prototype', () => {
  test.describe.configure({ mode: 'serial' });
  test.beforeEach(async ({ browserName }) => {
    test.skip(browserName !== 'chromium', 'WebGL gameplay acceptance runs in Chromium; HTML routes are checked in all three engines.');
  });

  test('push, jump, brake, pause, reset, and restart', async ({ page }) => {
    test.setTimeout(60000);
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/');
    await page.getByRole('button', { name: 'Enter the mountain' }).click();
    await page.getByRole('button', { name: 'Start descent' }).click({ timeout: 30000 });
    const speed = () => page.getByLabel('Speed in kilometres per hour').innerText().then(Number);
    await page.keyboard.down('KeyW');
    await expect.poll(speed).toBeGreaterThan(8);
    await page.keyboard.up('KeyW');
    await page.keyboard.press('Space');
    await expect(page.getByLabel('Rider status')).toHaveText('Airborne');
    await expect(page.getByLabel('Rider status')).toHaveText('On snow', { timeout: 5000 });
    await page.keyboard.down('Shift');
    await expect.poll(speed).toBe(0);
    await page.keyboard.up('Shift');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('heading', { name: 'Descent paused.' })).toBeVisible();
    await page.getByRole('button', { name: 'Reset rider' }).click();
    await expect.poll(speed).toBe(0);
    await expect(page.getByLabel('Descent progress')).toHaveAttribute('value', '0');
    await page.getByRole('button', { name: 'Start descent' }).click();
    await page.keyboard.down('KeyW');
    await expect.poll(speed).toBeGreaterThan(8);
    await page.keyboard.up('KeyW');
    await page.getByRole('button', { name: 'Reset rider' }).click();
    await expect(page.getByRole('button', { name: 'Start descent' })).toBeVisible();
    await expect.poll(speed).toBe(0);
    await page.getByRole('button', { name: 'Start descent' }).click();
    await page.keyboard.down('KeyW');
    await expect.poll(speed).toBeGreaterThan(8);
    await page.evaluate(() => window.dispatchEvent(new Event('blur')));
    await page.keyboard.up('KeyW');
    await expect(page.getByRole('heading', { name: 'Descent paused.' })).toBeVisible();
    const pausedSpeed = await speed();
    await page.waitForTimeout(300);
    expect(await speed()).toBe(pausedSpeed);
    await page.getByRole('button', { name: 'Exit to portfolio' }).click();
    await expect(page.getByRole('button', { name: 'Enter the mountain' })).toBeFocused();
    await page.getByRole('button', { name: 'Enter the mountain' }).click();
    await expect(page.getByRole('button', { name: 'Start descent' })).toBeVisible();
    await page.getByRole('button', { name: 'Exit to portfolio' }).click();
    await expect(page.getByRole('button', { name: 'Enter the mountain' })).toBeFocused();
    expect(errors).toEqual([]);
  });

  test('HUD is accessible, fits a narrow screen, and debug stays out of production', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Enter the mountain' }).click();
    await expect(page.getByRole('button', { name: 'Start descent' })).toBeVisible({ timeout: 30000 });
    await expect(page.getByRole('button', { name: 'Debug', exact: true })).toHaveCount(0);
    await expect(page.getByText('Keyboard prototype')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze()).violations).toEqual([]);
  });

  test('context loss releases the physics session and offers an exit', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('/');
    await page.getByRole('button', { name: 'Enter the mountain' }).click();
    await expect(page.getByRole('button', { name: 'Start descent' })).toBeVisible({ timeout: 30000 });
    await page.locator('canvas').evaluate(canvas => canvas.dispatchEvent(new Event('webglcontextlost', { cancelable: true })));
    await expect(page.getByRole('heading', { name: 'The mountain couldn’t load.' })).toBeVisible();
    await page.getByRole('button', { name: 'Back to portfolio' }).click();
    await expect(page.getByRole('button', { name: 'Enter the mountain' })).toBeFocused();
    expect(errors).toEqual([]);
  });

  test('unsupported WebGL has a usable portfolio exit', async ({ page }) => {
    await page.addInitScript(() => {
      const original = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement, ...args: Parameters<typeof original>) {
        if (String(args[0]).startsWith('webgl')) return null;
        return original.apply(this, args);
      } as typeof original;
    });
    await page.goto('/');
    await page.getByRole('button', { name: 'Enter the mountain' }).click();
    await expect(page.getByRole('heading', { name: 'The mountain couldn’t load.' })).toBeVisible({ timeout: 30000 });
    await page.getByRole('button', { name: 'Back to portfolio' }).click();
    await expect(page.getByRole('button', { name: 'Enter the mountain' })).toBeFocused();
  });
});
