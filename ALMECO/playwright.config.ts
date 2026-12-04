import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests/e2e',
  workers: 2,
  timeout: 45000,
  use: { baseURL: 'http://localhost:4329', locale: 'pt-BR' },
  webServer: { command: 'npm run dev -- --port 4329', url: 'http://localhost:4329', reuseExistingServer: true, timeout: 120000, env: { PUBLIC_GA_ID: 'G-TESTE000' } },
});
