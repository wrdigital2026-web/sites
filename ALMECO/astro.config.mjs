import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { rm } from 'node:fs/promises';
import { heroClips } from './src/config/media.ts';
import { LEGAL } from './src/config/legal.ts';
import { assertReleasable, unlicensedFiles } from './src/lib/release.ts';

// Produção não sai sem os dados obrigatórios, nem com vídeo sem licença comercial.
const travaProducao = {
  name: 'almeco-trava-producao',
  hooks: {
    'astro:build:start': () => assertReleasable(process.env, LEGAL),
    'astro:build:done': async () => {
      if (process.env.VERCEL_ENV !== 'production') return;
      for (const file of unlicensedFiles(heroClips)) {
        for (const dir of ['dist/client', 'dist', '.vercel/output/static']) {
          await rm(new URL(dir + file, import.meta.url), { force: true });
        }
      }
    },
  },
};

export default defineConfig({
  site: 'https://almeco.com.br',
  output: 'static',
  trailingSlash: 'always',
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !page.endsWith('/obrigado/') }), travaProducao],
  devToolbar: { enabled: false },
});
