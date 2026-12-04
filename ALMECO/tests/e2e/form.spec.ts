import { expect, test, type Page } from '@playwright/test';

async function fill(page: Page) {
  const form = page.locator('form[data-contact]');
  await form.getByLabel('Nome', { exact: true }).fill('Ana Teste');
  await form.getByLabel('Empresa', { exact: true }).fill('Exemplo');
  await form.getByLabel('E-mail').fill('ana@example.com');
  await form.getByLabel('Telefone').fill('(11) 90000-0000');
  await form.getByLabel('Quero começar').check();
  await form.getByLabel(/Li a política de privacidade/).check();
  return form;
}

test('erros aparecem junto do campo e o primeiro recebe foco', async ({ page }) => {
  await page.goto('/contato/');
  await page.getByRole('button', { name: 'Enviar' }).click();
  const name = page.getByLabel('Nome', { exact: true });
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  const id = (await name.getAttribute('aria-describedby'))!;
  await expect(page.locator(`#${id}`)).toHaveText('Informe o seu nome.');
});

test('clique duplo gera um envio e leva ao agradecimento', async ({ page }) => {
  let calls = 0;
  await page.route('**/api/contato**', async (r) => { calls++; await new Promise((ok) => setTimeout(ok, 700)); await r.fulfill({ status: 200, json: { ok: true } }); });
  await page.goto('/contato/');
  await fill(page);
  await page.getByRole('button', { name: 'Enviar' }).dblclick();
  await expect(page.getByRole('button', { name: 'Enviando…' })).toBeDisabled();
  await page.waitForURL('**/obrigado/');
  expect(calls).toBe(1);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
});

for (const [label, handler] of [
  ['erro 502', (r: import('@playwright/test').Route) => r.fulfill({ status: 502, json: { ok: false } })],
  ['rede caída', (r: import('@playwright/test').Route) => r.abort()],
] as const) {
  test(`${label}: mantém o digitado e oferece WhatsApp`, async ({ page }) => {
    await page.route('**/api/contato**', handler);
    await page.goto('/contato/');
    const form = await fill(page);
    await page.getByRole('button', { name: 'Enviar' }).click();
    await expect(form.getByRole('alert')).toContainText('Não foi possível enviar');
    await expect(form.getByRole('alert').getByRole('link', { name: /WhatsApp/ })).toBeVisible();
    await expect(form.getByLabel('Nome', { exact: true })).toHaveValue('Ana Teste');
    await expect(page.getByRole('button', { name: 'Enviar' })).toBeEnabled();
  });
}

test('serviço vem pré-selecionado pelo endereço', async ({ page }) => {
  await page.goto('/contato/?servico=exportacao');
  await expect(page.getByLabel('Serviço')).toHaveValue('exportacao');
});

test('a página inicial também tem o formulário e o WhatsApp', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main form[data-contact]')).toHaveCount(1);
  await expect(page.locator('#contato').getByRole('link', { name: 'Conversar no WhatsApp' })).toBeVisible();
});
