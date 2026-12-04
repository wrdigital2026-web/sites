import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { rm } from 'node:fs/promises';
import { heroClips } from './src/config/media.ts';
import { unlicensedFiles } from './src/lib/release.ts';

// Vídeo sem licença comercial não vai para a produção, nem como arquivo solto.
const semLicenca = {
  name: 'almeco-sem-licenca',
  hooks: {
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
  integrations: [sitemap({ filter: (page) => !page.endsWith('/obrigado/') }), semLicenca],
  devToolbar: { enabled: false },
});
