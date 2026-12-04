import { expect, test, type Page } from '@playwright/test';

function watch(page: Page) {
  const hits: string[] = [];
  page.route('**/*googletagmanager.com/**', (r) => { hits.push(r.request().url()); return r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }); });
  return hits;
}

test('nada de analytics antes do aceite nem depois da recusa', async ({ page }) => {
  const hits = watch(page);
  await page.goto('/');
  const banner = page.getByRole('region', { name: 'Cookies' });
  await expect(banner).toBeVisible();
  await banner.getByRole('button', { name: 'Recusar' }).click();
  await expect(banner).toBeHidden();
  await page.reload();
  await expect(banner).toBeHidden();
  expect(hits).toEqual([]);
});

test('aceitar carrega o analytics e o rodapé reabre a escolha', async ({ page }) => {
  const hits = watch(page);
  await page.goto('/');
  const banner = page.getByRole('region', { name: 'Cookies' });
  const [aceitar, recusar] = [banner.getByRole('button', { name: 'Aceitar' }), banner.getByRole('button', { name: 'Recusar' })];
  expect(await aceitar.getAttribute('class')).toBe(await recusar.getAttribute('class'));
  await aceitar.click();
  await expect.poll(() => hits.length).toBeGreaterThan(0);
  await page.getByRole('button', { name: 'Preferências de cookies' }).click();
  await expect(banner).toBeVisible();
});

test('armazenamento bloqueado: a página funciona', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() => Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('bloqueado', 'SecurityError'); } }));
  const hits = watch(page);
  await page.goto('/');
  const banner = page.getByRole('region', { name: 'Cookies' });
  await banner.getByRole('button', { name: 'Recusar' }).click();
  await expect(banner).toBeHidden();
  expect(errors).toEqual([]);
  expect(hits).toEqual([]);
});

test('celular: banner não fica sob a barra fixa', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  const b = (await page.getByRole('region', { name: 'Cookies' }).boundingBox())!;
  const bar = (await page.getByTestId('barra-fixa').boundingBox())!;
  expect(b.y + b.height).toBeLessThanOrEqual(bar.y + 1);
});

test('páginas legais existem', async ({ page }) => {
  for (const [path, title] of [['/politica-de-privacidade/', 'Política de privacidade'], ['/termos-de-uso/', 'Termos de uso']]) {
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText(title);
  }
});

test('computador: banner não cobre o botão do topo', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const b = (await page.getByRole('region', { name: 'Cookies' }).boundingBox())!;
  const cta = (await page.locator('[data-hero] .botao').boundingBox())!;
  expect(cta.y + cta.height).toBeLessThanOrEqual(b.y);
});
