import { expect, test } from '@playwright/test';

test('cabeçalho tem a navegação da spec', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Principal' });
  for (const [name, href] of [['Serviços', '/servicos/'], ['Começar', '/comecar/'], ['Já opero', '/ja-opero/'], ['Quem somos', '/quem-somos/']]) {
    await expect(nav.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
  }
  await expect(page.locator('header').getByRole('link', { name: 'Fale com um especialista' })).toHaveAttribute('href', '/contato/');
});

test('rota inexistente mostra o 404 do site', async ({ page }) => {
  const res = await page.goto('/nao-existe/');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Página não encontrada');
  await expect(page.getByRole('link', { name: 'Voltar ao início' })).toHaveAttribute('href', '/');
});

test('celular: barra fixa, menu por teclado e sem rolagem lateral', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto('/');
  const bar = page.getByTestId('barra-fixa');
  await expect(bar.getByRole('link', { name: 'WhatsApp' })).toBeVisible();
  await expect(bar.getByRole('link', { name: 'Fale com um especialista' })).toBeVisible();
  await expect(page.getByTestId('whatsapp-flutuante')).toBeHidden();
  const menu = page.locator('header summary');
  await menu.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('header details').getByRole('link', { name: 'Quem somos' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(360);
});

test('computador: botão flutuante de WhatsApp', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('/');
  await expect(page.getByTestId('whatsapp-flutuante')).toHaveAttribute('href', /wa\.me\/5511991480203/);
  await expect(page.getByTestId('barra-fixa')).toBeHidden();
});

test('página inicial segue a spec', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('h1')).toHaveCount(1);
  await expect(page.locator('h1')).toHaveText('Importar e exportar com quem conhece o caminho');
  await expect(page.getByText('Consultoria e gestão em comércio exterior desde 1994', { exact: true })).toBeVisible();
  await expect(page.locator('a[data-path="comecar"]')).toHaveAttribute('href', '/comecar/');
  await expect(page.locator('a[data-path="comecar"]')).toContainText('Quero começar');
  await expect(page.locator('a[data-path="ja-opero"]')).toHaveAttribute('href', '/ja-opero/');
  for (const slug of ['importacao', 'exportacao', 'conformidade-regulatoria', 'logistica-aduaneira']) {
    await expect(page.locator(`main a[href="/servicos/${slug}/"]`)).toHaveCount(1);
  }
  await expect(page.getByTestId('etapa')).toHaveText(['Diagnóstico', 'Planejamento', 'Documentação', 'Embarque', 'Desembaraço', 'Entrega']);
  await expect(page.getByTestId('provas')).toHaveCount(0);
});

const internas = ['/servicos/', '/servicos/importacao/', '/servicos/exportacao/', '/servicos/conformidade-regulatoria/', '/servicos/logistica-aduaneira/', '/comecar/', '/ja-opero/', '/quem-somos/'];

test('páginas internas existem com título e descrição próprios', async ({ page }) => {
  const titles = new Set<string>();
  const descriptions = new Set<string>();
  for (const path of internas) {
    const res = await page.goto(path);
    expect(res?.status(), path).toBe(200);
    await expect(page.locator('h1')).toHaveCount(1);
    titles.add(await page.title());
    descriptions.add((await page.locator('meta[name="description"]').getAttribute('content'))!);
  }
  expect(titles.size).toBe(internas.length);
  expect(descriptions.size).toBe(internas.length);
});

test('cada serviço leva o próprio contexto ao contato', async ({ page }) => {
  await page.goto('/servicos/exportacao/');
  await expect(page.locator('main a[href="/contato/?servico=exportacao"]')).toHaveCount(1);
  const href = await page.locator('main a[data-whatsapp]').first().getAttribute('href');
  expect(new URL(href!).searchParams.get('text')).toBe('Olá! Quero saber mais sobre Gestão de Exportação.');
});

test('quem somos sem linha do tempo mostra o texto sobre 1994', async ({ page }) => {
  await page.goto('/quem-somos/');
  await expect(page.getByTestId('historia')).toContainText('1994');
  await expect(page.getByTestId('linha-do-tempo')).toHaveCount(0);
  expect(await page.locator('img').evaluateAll((list) => (list as HTMLImageElement[]).filter((i) => i.complete && i.naturalWidth === 0).length)).toBe(0);
});
