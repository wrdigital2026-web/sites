# Novo site da Almeco — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir o site institucional da Almeco descrito na especificação, pronto para aprovação em prévia.

**Architecture:** Site Astro estático, com uma única rota de servidor (`/api/contato`). Regras (WhatsApp, validação, consentimento, vídeo, publicação) ficam em funções puras em `src/lib`, testadas isoladamente; conteúdo fica em `src/data` e `src/config`, separado dos componentes.

**Tech Stack:** Node 24, Astro 7.4, @astrojs/vercel 12, @astrojs/sitemap 3.7, GSAP 3.15, Resend 6, @fontsource-variable/montserrat 5, Vitest 5, Playwright 1.65.

**Spec:** `docs/superpowers/specs/2026-12-04-almeco-site-design.md`

## Global Constraints

- Todo o trabalho fica em `SITES/ALMECO`. Os caminhos deste plano são relativos a ela.
- Git: o repositório é o de `SITES`, hoje em `main`, com alterações alheias pendentes. Trabalhar no branch `almeco-site`; usar `git add` só com caminhos de `ALMECO`; commits dependem da autorização do usuário na escolha da execução.
- Instalar ffmpeg ou navegadores do Playwright, criar contas, publicar, alterar domínio: **pedir autorização antes**.
- Conferir a documentação atual de Astro 7 e do adaptador Vercel antes de usar suas APIs.
- Cores: `#0B3A4D`, `#1F6F86`, `#59AAC3` (nunca como texto sobre branco), `#8FD0E3`, `#EAF4F7`, `#FFFFFF`; texto corrido `#33474F`. Contraste mínimo WCAG AA.
- Fonte Montserrat hospedada no projeto. Logo sempre sobre fundo claro.
- Idioma do site: pt-BR. Endereço canônico: `https://almeco.com.br`, com barra final.
- WhatsApp: `5511991480203`.
- Nenhum número, certificação, cliente ou depoimento sem confirmação. Dado ausente é `null` ou lista vazia, e o bloco fica oculto.
- Não reaproveitar textos, imagens, vídeos ou código dos sites de referência.
- Vídeos sem licença comercial não entram no Git nem no build de produção.
- Todo conteúdo legível sem animação e sem JavaScript; respeitar "reduzir movimento".
- Segredos e e-mail de destino só em variáveis de ambiente: `CONTACT_TO`, `CONTACT_FROM`, `RESEND_API_KEY`, `PUBLIC_GA_ID`.

## Review Focus

1. Telefone digitado de formas diferentes (`(11) 99148-0203`, `+55 11 99148-0203`, `11991480203`) deve ser aceito; texto sem dígitos suficientes, recusado. (Tarefa 7)
2. Nome ou empresa com quebra de linha ou HTML não pode alterar o assunto nem injetar conteúdo no e-mail. (Tarefa 8)
3. Clique duplo no envio deve gerar um único e-mail. (Tarefa 8)
4. Armazenamento do navegador bloqueado: o site funciona e o analytics fica desligado. (Tarefa 9)
5. Reprodução automática bloqueada ou vídeo com erro: a imagem permanece e o ciclo não deixa a tela vazia; pausado continua pausado. (Tarefa 5)

## Estrutura de arquivos

```
src/config/     site.ts, media.ts, legal.ts
src/data/       services.ts, proof.ts, pages.ts
src/lib/        whatsapp.ts, visible.ts, hero-cycle.ts, contact-schema.ts,
                rate-limit.ts, email.ts, consent.ts, analytics.ts, release.ts
src/layouts/    Base.astro, InnerPage.astro
src/components/ Header, Footer, WhatsAppButton, MobileBar, HeroVideo, PathCards,
                Stats, ServiceCards, ProcessSteps, Proof, People, ContactBlock,
                ContactForm, CookieBanner, Faq   (.astro)
src/scripts/    hero.ts, form.ts, consent-ui.ts, motion.ts
src/pages/      conforme o mapa da seção 4 da spec, mais api/contato.ts
src/styles/     tokens.css, base.css
tests/unit/     um arquivo por módulo de src/lib
tests/e2e/      site.spec.ts, form.spec.ts, consent.spec.ts, hero.spec.ts
public/         favicon, og.jpg, robots.txt, img/, media/ (ignorada no Git)
```

---

### Task 1: Base do projeto e identidade

**Files:** Create `package.json`, `astro.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `playwright.config.ts`, `src/styles/tokens.css`, `src/styles/base.css`, `src/config/site.ts`, `src/pages/index.astro`, `tests/unit/tokens.test.ts`; Modify `.gitignore`

**Interfaces — Produces:**
- `SITE: { url: 'https://almeco.com.br'; name: 'Almeco'; tagline: 'Gestão em Comércio Exterior'; whatsapp: '5511991480203'; email: string | null; social: { instagram: string; facebook: string; linkedin: string | null } }`
- Variáveis CSS: `--azul-profundo`, `--petroleo`, `--azul-logo`, `--azul-claro`, `--gelo`, `--branco`, `--texto`
- Scripts npm: `dev`, `build`, `test` (`vitest run`), `e2e` (`playwright test`)

- [ ] **Step 1:** Criar o branch `almeco-site`. Criar `package.json` com as versões do cabeçalho; `npm install`. `.gitignore`: `.superpowers/`, `node_modules/`, `dist/`, `.vercel/`, `.astro/`, `.env*`, `public/media/`, `*.mp4`, `test-results/`.
- [ ] **Step 2:** Teste `tokens.test.ts`: lê `tokens.css`, calcula contraste WCAG e exige ≥ 4.5 nos pares `--texto`/`--branco`, `--texto`/`--gelo`, `--petroleo`/`--branco`, `--branco`/`--azul-profundo`, `--azul-claro`/`--azul-profundo`, `--azul-profundo`/`--azul-claro`. `npm test` → FAIL.
- [ ] **Step 3:** Criar `tokens.css`, `base.css`, `site.ts` (Instagram `https://www.instagram.com/almeco.comex/`, Facebook `https://www.facebook.com/almeco.comex`, `linkedin: null`, `email: null`), configuração do Astro com saída estática, adaptador Vercel, sitemap e `trailingSlash: 'always'`. Playwright usa `npm run dev` como servidor.
- [ ] **Step 4:** Guardar a logo atual em `public/img/logo.png` (de `https://almeco.com.br/wp-content/themes/almeco-tapume/images/logo.png`; é um download, pedir autorização). Substituir por vetor quando o cliente enviar.
- [ ] **Step 5:** `npm test` → PASS; `npm run build` sem erros. Commit `feat(almeco): base do projeto e identidade`.

### Task 2: Conteúdo e links de WhatsApp

**Files:** Create `src/lib/whatsapp.ts`, `src/lib/visible.ts`, `src/data/services.ts`, `src/data/proof.ts`, `src/data/pages.ts`, `tests/unit/whatsapp.test.ts`, `tests/unit/content.test.ts`

**Interfaces — Produces:**
- `type WhatsAppContext = { kind: 'start' } | { kind: 'operating' } | { kind: 'service'; name: string } | { kind: 'general' }`
- `whatsappUrl(context: WhatsAppContext): string`
- `interface Service { slug: string; title: string; summary: string; audience: string[]; includes: string[]; steps: string[]; faq: { q: string; a: string }[] }`; `services: Service[]`
- `interface Stat { label: string; value: string | null }`; `interface Person { name: string; role: string | null; bio: string | null; photo: string | null }`
- `stats`, `segments: string[]`, `certifications: string[]`, `timeline: { year: string; text: string }[]`, `people: Person[]`, `processSteps: string[]`
- `visibleStats(list: Stat[]): (Stat & { value: string })[]`

- [ ] **Step 1:** Testes:

```ts
const msg = (u: string) => new URL(u).searchParams.get('text');
expect(whatsappUrl({ kind: 'start' }).startsWith('https://wa.me/5511991480203?')).toBe(true);
expect(msg(whatsappUrl({ kind: 'start' }))).toBe('Olá! Quero começar a importar ou exportar.');
expect(msg(whatsappUrl({ kind: 'operating' }))).toBe('Olá! Já opero no comércio exterior e gostaria de um diagnóstico.');
expect(msg(whatsappUrl({ kind: 'service', name: 'Gestão de Exportação' }))).toBe('Olá! Quero saber mais sobre Gestão de Exportação.');
expect(msg(whatsappUrl({ kind: 'general' }))).toBe('Olá! Vim pelo site da Almeco.');

expect(services.map(s => s.slug)).toEqual(['importacao','exportacao','conformidade-regulatoria','logistica-aduaneira']);
expect(visibleStats([{ label: 'países', value: null }, { label: 'anos', value: '30+' }, { label: 'x', value: '' }])).toEqual([{ label: 'anos', value: '30+' }]);
expect(processSteps).toEqual(['Diagnóstico','Planejamento','Documentação','Embarque','Desembaraço','Entrega']);
```

- [ ] **Step 2:** `npm test` → FAIL.
- [ ] **Step 3:** Implementar. Títulos dos serviços iguais aos da spec, seção 4. Textos redigidos a partir do site atual, sem prazos, preços, garantias ou números. Cada serviço: 3+ itens em `audience` e `includes`, 4 a 6 perguntas. `proof.ts`: só o item de anos tem valor (`'30+'`); demais `null` ou vazios. `people`: André Almeida de Menezes Côrtes e Fabiana Fernandes Lemes, com `role`, `bio`, `photo` nulos.
- [ ] **Step 4:** `npm test` → PASS. Commit `feat(almeco): conteudo e links de whatsapp`.

### Task 3: Estrutura comum e página 404

**Files:** Create `src/layouts/Base.astro`, `src/layouts/InnerPage.astro`, `src/components/{Header,Footer,WhatsAppButton,MobileBar,ContactBlock}.astro`, `src/pages/404.astro`, `tests/e2e/site.spec.ts`

**Interfaces — Consumes:** `SITE`, `whatsappUrl`, `services`. **Produces:**
- `Base` props: `{ title: string; description: string; context?: WhatsAppContext; noindex?: boolean }`
- `InnerPage` props: as de `Base` mais `{ heading: string; lead: string }`
- `ContactBlock` props: `{ context?: WhatsAppContext; label?: string; service?: string }` (link para `/contato/`, com `?servico=<slug>` quando houver)
- Links de WhatsApp têm `data-whatsapp`

- [ ] **Step 1:** E2E: cabeçalho com `Serviços`, `Começar`, `Já opero`, `Quem somos`, `Fale com um especialista` (→ `/contato/`); rota inexistente responde 404 com link para `/`; em 360 px a barra fixa mostra `WhatsApp` e `Fale com um especialista`, o menu abre por teclado e não há rolagem horizontal; em 1280 px há o botão flutuante. `npm run e2e` → FAIL (instalar o Chromium do Playwright com autorização).
- [ ] **Step 2:** Implementar. `Base` gera título, descrição, canônico, Open Graph (`/og.jpg`), favicon e dados estruturados `Organization`. LinkedIn só aparece se não for `null`. Rodapé inclui privacidade, termos e botão `Preferências de cookies` (`data-consent-open`). A barra fixa reserva espaço no fim da página.
- [ ] **Step 3:** `npm run e2e` → PASS. Commit `feat(almeco): estrutura comum e 404`.

### Task 4: Página inicial

**Files:** Create `src/components/{PathCards,Stats,ServiceCards,ProcessSteps,Proof,People}.astro`; Modify `src/pages/index.astro`, `tests/e2e/site.spec.ts`

**Interfaces — Consumes:** Tarefas 2 e 3. **Produces:** cartões de caminho com `data-path="comecar" | "ja-opero"`; seções animáveis com `data-reveal`; contadores com `data-count`.

- [ ] **Step 1:** E2E: um só `h1` com `Importar e exportar com quem conhece o caminho`; subtítulo `Consultoria e gestão em comércio exterior desde 1994`; cartões `Quero começar` → `/comecar/` e `Já opero` → `/ja-opero/`; quatro links de serviço; seis etapas na ordem; com dados vazios, não existe a seção de segmentos e certificações. FAIL.
- [ ] **Step 2:** Implementar as oito seções na ordem da spec, seção 5. O topo usa fundo azul profundo até a Tarefa 5. Etapas ligadas como elos, em SVG ou CSS.
- [ ] **Step 3:** PASS. Commit `feat(almeco): pagina inicial`.

### Task 5: Topo com vídeo

**Files:** Create `src/config/media.ts`, `src/lib/hero-cycle.ts`, `src/components/HeroVideo.astro`, `src/scripts/hero.ts`, `public/img/hero-poster.svg`, `tests/unit/hero-cycle.test.ts`, `tests/e2e/hero.spec.ts`

**Interfaces — Produces:**
- `interface Clip { id: 'porto' | 'navio'; desktop: string; mobile: string; licensed: boolean }`; `heroClips: Clip[]` (ambos `licensed: false`), caminhos `/media/<id>.mp4` e `/media/<id>-mobile.mp4`
- `HOLD_MS = 7000`, `FADE_MS = 1500`
- `selectClips(clips: Clip[], o: { production: boolean; mobile: boolean; reducedMotion: boolean }): Clip[]`
- `nextIndex(current: number, total: number, failed: Set<number>): number | null`

- [ ] **Step 1:** Testes:

```ts
const base = { production: false, mobile: false, reducedMotion: false };
expect(selectClips(heroClips, base).map(c => c.id)).toEqual(['porto', 'navio']);
expect(selectClips(heroClips, { ...base, mobile: true }).map(c => c.id)).toEqual(['porto']);
expect(selectClips(heroClips, { ...base, reducedMotion: true })).toEqual([]);
expect(selectClips(heroClips, { ...base, production: true })).toEqual([]);
expect(nextIndex(0, 2, new Set())).toBe(1);
expect(nextIndex(0, 2, new Set([1]))).toBe(0);
expect(nextIndex(0, 2, new Set([0, 1]))).toBeNull();
```

E2E: com `/media/**` abortado, a imagem de abertura e o `h1` seguem visíveis; com reprodução rejeitada, idem; o botão alterna `Pausar vídeo` / `Retomar vídeo` e, pausado, o clipe não troca após 10 s; com `reducedMotion: 'reduce'` nenhum vídeo é requisitado. FAIL.
- [ ] **Step 2:** Implementar. Produção = `VERCEL_ENV === 'production'`. Vídeos `muted playsinline`, sem `src` no HTML; o script atribui conforme a seleção. Cada clipe repete até o fim do tempo; fundido por `opacity` em CSS; camada azul comum. Em erro, o índice entra em `failed`; sem opção, fica a imagem. A imagem de abertura é arte própria (não é quadro dos vídeos sem licença).
- [ ] **Step 3:** PASS.
- [ ] **Step 4:** Preparar mídia: com autorização para instalar ffmpeg, gerar de cada origem um trecho sem áudio, H.264 com `faststart`: computador 1280×720 até 2,5 MB; celular 854×480 até 1,2 MB, em `public/media/`. O de Busan está na raiz do projeto; o do navio o usuário precisa fornecer (pedir; não baixar por conta própria). Sem ffmpeg ou arquivo, seguir com a imagem.
- [ ] **Step 5:** Commit `feat(almeco): topo com video`.

### Task 6: Páginas internas

**Files:** Create `src/pages/servicos/index.astro`, `src/pages/servicos/[slug].astro`, `src/pages/comecar.astro`, `src/pages/ja-opero.astro`, `src/pages/quem-somos.astro`, `src/components/Faq.astro`; Modify `src/data/pages.ts`, `tests/e2e/site.spec.ts`

**Interfaces — Consumes:** `InnerPage`, `ContactBlock`, `services`, `proof.ts`. **Produces:** rotas da spec, seção 4.

- [ ] **Step 1:** E2E: as oito rotas respondem 200, cada uma com um `h1`, título e descrição não repetidos; cada serviço tem WhatsApp com o próprio nome e contato com `?servico=<slug>`; `quem-somos` sem linha do tempo mostra o texto curto sobre 1994 e não mostra imagem quebrada. FAIL.
- [ ] **Step 2:** Implementar os blocos da spec, seção 7. `Faq` usa `details/summary`. Textos de "Quero começar" e "Já opero" vão para `pages.ts`, com as mesmas restrições de conteúdo da Tarefa 2.
- [ ] **Step 3:** PASS. Commit `feat(almeco): paginas internas`.

### Task 7: Regras do formulário

**Files:** Create `src/lib/contact-schema.ts`, `src/lib/rate-limit.ts`, `tests/unit/contact-schema.test.ts`, `tests/unit/rate-limit.test.ts`

**Interfaces — Produces:**
- `type FieldName = 'name'|'company'|'email'|'phone'|'profile'|'service'|'message'|'privacy'`
- `interface ContactData { name: string; company: string; email: string; phone: string; profile: 'comecar'|'ja-opero'; service: string; message: string }`
- `validateContact(input: Record<string, unknown>): { ok: true; data: ContactData } | { ok: false; errors: Partial<Record<FieldName, string>> }`
- `createRateLimiter(o: { max: number; windowMs: number }): (key: string, now: number) => boolean`

- [ ] **Step 1:** Testes:

```ts
const valid = { name: 'Ana', company: 'Ex', email: 'ana@example.com', phone: '(11) 99148-0203', profile: 'comecar', service: '', message: '', privacy: 'on' };
for (const phone of ['(11) 99148-0203', '+55 11 99148-0203', '11991480203', '+1 212 555 0100'])
  expect(validateContact({ ...valid, phone }).ok).toBe(true);
for (const phone of ['', 'abcdefghij', '12345'])
  expect(validateContact({ ...valid, phone })).toMatchObject({ ok: false, errors: { phone: expect.any(String) } });
const bad = validateContact({});
expect(bad.ok === false && Object.keys(bad.errors).sort()).toEqual(['company','email','name','phone','privacy','profile']);
expect(validateContact({ ...valid, name: ' A ' }).ok).toBe(false);
expect(validateContact({ ...valid, email: 'ana@' }).ok).toBe(false);
expect(validateContact({ ...valid, service: 'outro' }).ok).toBe(false);
expect(validateContact({ ...valid, message: 'x'.repeat(2001) }).ok).toBe(false);
expect(validateContact({ ...valid, name: 123 }).ok).toBe(false);

const allow = createRateLimiter({ max: 2, windowMs: 1000 });
expect([allow('a', 0), allow('a', 1), allow('a', 2), allow('b', 2), allow('a', 1500)]).toEqual([true, true, false, true, true]);
```

- [ ] **Step 2:** FAIL.
- [ ] **Step 3:** Implementar sem dependências. Valores aparados; telefone com 10 a 15 dígitos; serviço vazio, `nao-sei` ou um slug. Mensagens em português, uma por campo.
- [ ] **Step 4:** PASS. Commit `feat(almeco): regras do formulario`.

### Task 8: Envio, formulário e agradecimento

**Files:** Create `src/lib/email.ts`, `src/pages/api/contato.ts`, `src/components/ContactForm.astro`, `src/scripts/form.ts`, `src/pages/contato.astro`, `src/pages/obrigado.astro`, `.env.example`, `tests/unit/email.test.ts`, `tests/unit/api-contato.test.ts`, `tests/e2e/form.spec.ts`

**Interfaces — Consumes:** Tarefa 7. **Produces:**
- `buildEmail(data: ContactData): { subject: string; text: string; replyTo: string }`
- `handleContact(body: Record<string, unknown>, deps: { send(mail: ReturnType<typeof buildEmail>): Promise<void>; allow(): boolean }): Promise<{ status: 200|422|429|502; body: { ok: boolean; errors?: object } }>`, em `email.ts`, usada pela rota `POST /api/contato` (`prerender = false`)
- Campo oculto anti-spam: `website`
- O formulário emite `CustomEvent` `almeco:track` com `detail: { name: 'form_success' | 'form_error' }`

- [ ] **Step 1:** Testes: `buildEmail` com `name: 'Ana\r\nBcc: x@y.com'` produz assunto sem `\r` nem `\n`; o e-mail é só texto (sem propriedade `html`). `handleContact`: válido → 200 e `send` uma vez; inválido → 422 sem envio; `website` preenchido → 200 sem envio; `allow` falso → 429; `send` lança → 502.
- [ ] **Step 2:** E2E (API interceptada): erro junto do campo, com `aria-describedby` e foco no primeiro; clique duplo gera uma requisição e o botão fica `Enviando…` desativado; 200 → `/obrigado/`; 502 e rede caída preservam os valores e mostram link de WhatsApp; `?servico=exportacao` pré-seleciona; `/obrigado/` tem `noindex`. FAIL.
- [ ] **Step 3:** Implementar. A rota aceita JSON e `formData` (funciona sem JavaScript, redirecionando com 303), limita a 5 envios por IP em 10 min e responde 502 se faltar variável de ambiente. O limite em memória é por instância; a Tarefa 12 acrescenta o limite na hospedagem. Excluir `/obrigado/` do sitemap. Incluir o `ContactForm` também na seção de contato da página inicial, junto do WhatsApp (spec, seção 5, item 8), com o E2E correspondente.
- [ ] **Step 4:** `npm test` e `npm run e2e` → PASS. Commit `feat(almeco): formulario de contato`.

### Task 9: Cookies, analytics e páginas legais

**Files:** Create `src/lib/consent.ts`, `src/lib/analytics.ts`, `src/components/CookieBanner.astro`, `src/scripts/consent-ui.ts`, `src/config/legal.ts`, `src/pages/politica-de-privacidade.astro`, `src/pages/termos-de-uso.astro`, `tests/unit/consent.test.ts`, `tests/e2e/consent.spec.ts`

**Interfaces — Consumes:** `data-whatsapp`, `data-path`, `data-consent-open`, evento `almeco:track`. **Produces:**
- `type Consent = 'granted' | 'denied' | null`
- `readConsent(storage: () => Storage): Consent`; `writeConsent(storage: () => Storage, value: 'granted'|'denied'): void`; chave `almeco-consent`
- `type TrackName = 'whatsapp_click'|'form_success'|'form_error'|'path_choice'`; `track(name: TrackName, params?: Record<string,string>): void`
- `LEGAL: { razaoSocial: string|null; cnpj: string|null; endereco: string|null; contatoPrivacidade: string|null }`

- [ ] **Step 1:** Testes: com `storage` que lança, `readConsent` → `null` e `writeConsent` não lança; valor desconhecido → `null`. E2E: antes do aceite não há requisição a `googletagmanager.com`; recusar mantém assim; aceitar carrega; o rodapé reabre o banner; `Aceitar` e `Recusar` usam o mesmo estilo; com `localStorage` bloqueado a página funciona; o banner não fica sob a barra fixa em 360 px. FAIL.
- [ ] **Step 2:** Implementar. Sem `PUBLIC_GA_ID`, nada carrega. Eventos: `whatsapp_click` com `{ page }`, `path_choice` com `{ path }`; nenhum dado do formulário. Revogar impede novos envios e recarrega a página.
- [ ] **Step 3:** Redigir as duas páginas legais como minutas, descrevendo o que o site de fato coleta; campos `null` aparecem como `a informar`.
- [ ] **Step 4:** PASS. Commit `feat(almeco): cookies, analytics e paginas legais`.

### Task 10: Animações

**Files:** Create `src/scripts/motion.ts`; Modify `src/layouts/Base.astro`, `tests/e2e/site.spec.ts`

**Interfaces — Consumes:** `data-reveal`, `data-count`.

- [ ] **Step 1:** E2E: com JavaScript desligado e com `reducedMotion: 'reduce'`, todo `[data-reveal]` tem opacidade 1 e os contadores mostram o valor final. FAIL somente se a implementação esconder conteúdo; registrar como guarda.
- [ ] **Step 2:** Carregar as skills `motion-design`, `gsap-core` e `gsap-scrolltrigger`. Implementar entrada discreta, contagem preservando sufixos (`30+`) e etapas conectando na rolagem. O estado oculto inicial é aplicado só pelo script.
- [ ] **Step 3:** PASS. Commit `feat(almeco): animacoes`.

### Task 11: SEO e acabamento visual

**Files:** Create `public/robots.txt`, `public/og.jpg` (1200×630, arte própria), `public/favicon.svg`, `public/favicon.ico`, `public/apple-touch-icon.png`; Modify componentes e estilos conforme a revisão

- [ ] **Step 1:** E2E: `robots.txt` aponta o sitemap; o build gera sitemap com as páginas indexáveis e sem `/obrigado/`; toda `img` tem `alt`; toda página tem `og:image`. FAIL.
- [ ] **Step 2:** Implementar. PASS.
- [ ] **Step 3:** Carregar `impeccable`, `frontend-design` e `design-taste-frontend`; revisar capturas em 360, 768, 1280 e 1920 px e corrigir.
- [ ] **Step 4:** Lighthouse no celular sobre o build, nas páginas inicial, de serviço e de contato: 90 ou mais nas quatro categorias.
- [ ] **Step 5:** Commit `feat(almeco): seo e acabamento`.

### Task 12: Trava de publicação e roteiro

**Files:** Create `src/lib/release.ts`, `scripts/check-release.ts`, `tests/unit/release.test.ts`, `docs/PUBLICACAO.md`; Modify `package.json`, `PENDENCIAS.md`

**Interfaces — Consumes:** `LEGAL`, variáveis de ambiente. **Produces:** `releaseBlockers(env: Record<string,string|undefined>, legal: typeof LEGAL): string[]`; script `check:release` sai com código 1 se houver bloqueio.

- [ ] **Step 1:** Teste: ambiente vazio e `LEGAL` nulo listam `CONTACT_TO`, `CONTACT_FROM`, `RESEND_API_KEY`, `razaoSocial`, `cnpj`, `contatoPrivacidade`; tudo preenchido → `[]`. FAIL, implementar, PASS.
- [ ] **Step 2:** `docs/PUBLICACAO.md`: spec, seção 16, mais licença dos vídeos, plano comercial da Vercel, limite de envios na hospedagem, Search Console, redirecionamento dos endereços antigos e teste real de formulário e WhatsApp.
- [ ] **Step 3:** Rodar `npm test`, `npm run e2e`, `npm run build` e conferir os 18 itens do checklist de `SITES/CLAUDE.md`, registrando em `PENDENCIAS.md` o que depende do cliente.
- [ ] **Step 4:** Commit `feat(almeco): trava de publicacao`. Parar aqui: prévia, publicação e domínio exigem autorização.
