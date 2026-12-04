import { expect, test, type Page } from '@playwright/test';

const opacities = (page: Page) => page.locator('[data-reveal]').evaluateAll((list) => list.map((el) => Number(getComputedStyle(el).opacity)));

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('todo o conteúdo fica visível', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('[data-count]').first()).toHaveText('30+');
    expect(await page.locator('[data-reveal]').count()).toBeGreaterThan(2);
    for (const el of await page.locator('[data-reveal]').all()) await expect(el).toHaveCSS('opacity', '1');
  });
});

test('reduzir movimento: nada é escondido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.waitForTimeout(800);
  expect((await opacities(page)).every((o) => o === 1)).toBe(true);
  await expect(page.locator('[data-count]').first()).toHaveText('30+');
});

test('com movimento, a seção entra ao rolar e o contador termina no valor', async ({ page }) => {
  await page.goto('/');
  const stats = page.locator('[data-reveal]').filter({ has: page.locator('[data-count]') });
  await expect.poll(() => stats.evaluate((el) => Number(getComputedStyle(el).opacity))).toBeLessThan(1);
  await stats.scrollIntoViewIfNeeded();
  await page.mouse.wheel(0, 300);
  await expect(stats).toHaveCSS('opacity', '1');
  await expect(page.locator('[data-count]').first()).toHaveText('30+');
});
