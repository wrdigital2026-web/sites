# Padrões — Pasta SITES

Esta pasta reúne projetos de sites (um por subpasta). As regras abaixo valem para **todos** os projetos aqui dentro, atuais e futuros, salvo instrução explícita em contrário do usuário.

## Skills padrão

Ao trabalhar em frontend/design destes sites, usar por padrão:

- `/impeccable`
- `/frontend-design`
- `/design-taste-frontend`
- `/landing-page-design`
- `/caveman`

Essas 5 skills estão vendorizadas dentro desta pasta (`SITES/.claude/skills/`), não apenas herdadas do nível `Cowork/`. Isso garante que fiquem disponíveis sempre que esta pasta for aberta como diretório de trabalho, mesmo em sessões/ambientes onde o catálogo de skills do nível acima não estiver carregado. Se algum dia elas forem atualizadas na origem (`Cowork/.claude/skills/` ou `Cowork/.agents/skills/`), copie a versão nova para cá também.

## Skills condicionais

- **GSAP** (`gsap-core`, `gsap-frameworks`, `gsap-performance`, `gsap-plugins`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-utils`) — usar quando o site tiver animações (scroll, timelines, transições). Instalado via `greensock/gsap-skills`.
- **`motion-design`** — princípios de timing, easing e coreografia de movimento (independe de biblioteca). Usar junto com GSAP para decidir *como* animar, não só *com o quê*. Instalado via `lottiefiles/motion-design-skill`.

## Checklist de entrega (todo site)

Nenhum site é considerado "pronto para publicar" sem cobrir os itens abaixo. Ao planejar ou revisar um projeto, checar esta lista.

1. **Página 404 personalizada** — com o visual do site, não a página padrão do framework/host.
2. **Meta title** único e relevante em cada página.
3. **Meta description** única e relevante em cada página.
4. **Imagem Open Graph** (og:image) configurada — usada em compartilhamentos (WhatsApp, redes sociais).
5. **Favicon** configurado (incluindo variações para diferentes dispositivos, quando aplicável).
6. **robots.txt** presente e correto.
7. **sitemap.xml** presente e correto.
8. **Texto alternativo (alt)** em todas as imagens.
9. **Breakpoints responsivos** para dispositivos móveis — testar em telas pequenas.
10. **CTA fixo no mobile** (botão de ação sempre visível/acessível ao rolar a página).
11. **Estados de carregamento** (loading states) em ações assíncronas.
12. **Estados de erro em formulários** — validação e mensagens claras por campo.
13. **Página de agradecimento** (thank you page) após envio de formulário/conversão.
14. **Página de política de privacidade.**
15. **Página de termos de uso.**
16. **Banner de cookies.**
17. **Analytics** configurado (ex.: GA4, Meta Pixel, conforme o projeto).
18. **Imagens comprimidas/otimizadas** antes de ir para produção.

## Observação

Ao iniciar ou revisar qualquer site nesta pasta, tratar este checklist como parte da definição de "concluído", não como itens opcionais de polimento.
