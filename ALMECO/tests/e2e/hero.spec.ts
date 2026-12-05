import { expect, test } from '@playwright/test';

test('sem os arquivos de vídeo a imagem e o título permanecem', async ({ page }) => {
  await page.route('**/media/**', (r) => r.abort());
  await page.goto('/');
  await expect(page.getByTestId('hero-poster')).toBeVisible();
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('[data-hero] video.ativo')).toHaveCount(0);
});

test('reprodução bloqueada mantém a imagem', async ({ page }) => {
  await page.addInitScript(() => { HTMLMediaElement.prototype.play = () => Promise.reject(new DOMException('bloqueado', 'NotAllowedError')); });
  await page.goto('/');
  await expect(page.getByTestId('hero-poster')).toBeVisible();
  await expect(page.locator('[data-hero] video.ativo')).toHaveCount(0);
});

test('pausar interrompe a troca de clipes', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.addInitScript(() => { HTMLMediaElement.prototype.play = function () { return Promise.resolve(); }; });
  await page.clock.install();
  await page.route('**/media/**', (r) => r.fulfill({ status: 200, contentType: 'video/mp4', body: '' }));
  await page.addInitScript(() => { window.addEventListener('error', (e) => { if (e.target instanceof HTMLVideoElement) e.stopImmediatePropagation(); }, true); });
  await page.goto('/');
  const button = page.getByRole('button', { name: 'Pausar vídeo' });
  await button.click();
  await expect(page.getByRole('button', { name: 'Retomar vídeo' })).toBeVisible();
  const before = await page.locator('[data-hero]').getAttribute('data-atual');
  await page.clock.runFor(10000);
  await expect(page.locator('[data-hero]')).toHaveAttribute('data-atual', before!);
  await page.getByRole('button', { name: 'Retomar vídeo' }).click();
  await page.clock.runFor(8000);
  await expect(page.locator('[data-hero]')).not.toHaveAttribute('data-atual', before!);
});

test('com reduzir movimento nenhum vídeo é pedido', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (r) => { if (r.url().includes('/media/')) requests.push(r.url()); });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByTestId('hero-poster')).toBeVisible();
  await page.waitForTimeout(800);
  expect(requests).toEqual([]);
});

test('pausar durante o carregamento não descarta o vídeo', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.addInitScript(() => {
    const pending = new WeakMap<HTMLMediaElement, (e: unknown) => void>();
    HTMLMediaElement.prototype.play = function () { return new Promise<void>((_, reject) => { pending.set(this, reject); }); };
    HTMLMediaElement.prototype.pause = function () { pending.get(this)?.(new DOMException('interrompido', 'AbortError')); pending.delete(this); };
    window.addEventListener('error', (e) => { if (e.target instanceof HTMLVideoElement) e.stopImmediatePropagation(); }, true);
  });
  await page.route('**/media/**', (r) => r.fulfill({ status: 200, contentType: 'video/mp4', body: '' }));
  await page.goto('/');
  await page.getByRole('button', { name: 'Pausar vídeo' }).click();
  await expect(page.getByRole('button', { name: 'Retomar vídeo' })).toBeVisible();
  await expect(page.locator('[data-hero]')).toHaveAttribute('data-atual', 'porto');
  await page.getByRole('button', { name: 'Retomar vídeo' }).click();
  await page.getByRole('button', { name: 'Pausar vídeo' }).click();
  await expect(page.getByRole('button', { name: 'Retomar vídeo' })).toBeVisible();
});
