# WR Digital

Site institucional da WR Digital — Next.js (App Router) + TypeScript + Tailwind CSS v4.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e preencha:

- `NEXT_PUBLIC_GA_MEASUREMENT_ID` — ID do Google Analytics 4 (ex: `G-XXXXXXXXXX`). Sem essa variável, nenhum script de analytics é carregado, mesmo que o visitante aceite os cookies.
- `RESEND_API_KEY` — chave da [Resend](https://resend.com) para o formulário de contato enviar e-mail de verdade. Sem essa variável, os envios do formulário só são registrados no log do servidor — útil em desenvolvimento, mas configure antes de publicar em produção.

## Conteúdo do site

Todo o conteúdo (serviços, portfólio, depoimentos, FAQ, dados de contato) está centralizado em [`src/lib/content.ts`](src/lib/content.ts) — edite ali para atualizar textos sem mexer nos componentes.

## Checklist de premissas (ver `../CLAUDE.md`)

- [x] Página 404 personalizada (`src/app/not-found.tsx`)
- [x] Meta title/description por página (via `generateMetadata` / `export const metadata`)
- [x] Imagem Open Graph (`src/app/opengraph-image.tsx`)
- [x] Favicon (`src/app/icon.tsx`, `src/app/apple-icon.tsx`)
- [x] `robots.txt` (`src/app/robots.ts`)
- [x] `sitemap.xml` (`src/app/sitemap.ts`)
- [x] Sem imagens fotográficas — identidade construída em tipografia/SVG, então não há peso de imagem para comprimir
- [x] Breakpoints mobile (Tailwind `sm`/`lg`)
- [x] CTA fixo no mobile (`src/components/whatsapp-button.tsx`)
- [x] Estados de carregamento (`src/app/loading.tsx`, botão de envio do formulário)
- [x] Estados de erro em formulário (`src/components/contact-form.tsx`, validação via zod)
- [x] Página de agradecimento (`/obrigado`)
- [x] Política de privacidade, termos de uso, política de cookies
- [x] Banner de cookies (`src/components/cookie-banner.tsx`)
- [x] Analytics (gated por consentimento de cookies)

## Deploy

Qualquer host compatível com Next.js serve este projeto (Vercel é o caminho mais simples: `vercel --prod`). Antes de publicar, configure as variáveis de ambiente acima e atualize `site.url` em `src/lib/content.ts` se o domínio final for diferente de `wrdigital.com.br`.
