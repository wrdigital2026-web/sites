import { expect, test } from '@playwright/test';

const paginas = ['/', '/servicos/', '/servicos/importacao/', '/comecar/', '/ja-opero/', '/quem-somos/', '/contato/', '/obrigado/', '/politica-de-privacidade/', '/termos-de-uso/'];

test('robots aponta o sitemap', async ({ request }) => {
  const res = await request.get('/robots.txt');
  expect(res.status()).toBe(200);
  expect(await res.text()).toContain('Sitemap: https://almeco.com.br/sitemap-index.xml');
});

test('ícones e imagem de compartilhamento existem', async ({ request }) => {
  for (const path of ['/favicon.svg', '/favicon.ico', '/apple-touch-icon.png', '/og.jpg']) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test('toda página tem og:image e toda imagem tem alt', async ({ page }) => {
  for (const path of paginas) {
    await page.goto(path);
    await expect(page.locator('meta[property="og:image"]'), path).toHaveAttribute('content', 'https://almeco.com.br/og.jpg');
    expect(await page.locator('img:not([alt])').count(), path).toBe(0);
  }
});
