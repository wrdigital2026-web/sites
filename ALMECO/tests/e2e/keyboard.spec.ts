import { expect, test, type Page } from '@playwright/test';

async function coberto(page: Page) {
  return page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body || el.closest('.pular') || el.closest('header, [data-testid="barra-fixa"], [data-testid="whatsapp-flutuante"], [data-consent]')) return null;
    const r = el.getBoundingClientRect();
    const top = document.querySelector('header')!.getBoundingClientRect().bottom;
    const bar = document.querySelector<HTMLElement>('[data-testid="barra-fixa"]')!.getBoundingClientRect();
    const bottom = bar.height > 0 ? bar.top : innerHeight;
    return r.top < top - 1 || r.bottom > bottom + 1 ? `${el.tagName} ${el.textContent?.trim().slice(0, 40)} ${Math.round(r.top)}-${Math.round(r.bottom)}` : null;
  });
}

for (const [nome, width, height] of [['computador', 1280, 640], ['celular', 360, 640]] as const) {
  test(`${nome}: o foco do teclado não some sob o cabeçalho nem sob a barra`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript(() => localStorage.setItem('almeco-consent', 'denied'));
    await page.goto('/');
    const falhas: string[] = [];
    for (const key of ['Tab', 'Shift+Tab']) {
      for (let i = 0; i < 30; i++) {
        await page.keyboard.press(key);
        const falha = await coberto(page);
        if (falha) falhas.push(`${key}: ${falha}`);
      }
    }
    expect(falhas).toEqual([]);
  });
}
