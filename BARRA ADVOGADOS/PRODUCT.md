# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro, deploy em Vercel/Netlify. Escolhido por ser um site majoritariamente estático (perfil, áreas de atuação, textos institucionais) com uma seção de busca/filtro sobre um índice de publicações — caso de uso onde Astro entrega HTML puro por padrão e isola o JavaScript só onde é necessário (o filtro da área acadêmica).

## Users

- **Entidades fechadas e abertas de previdência complementar**, patrocinadoras e instituidores buscando assessoria especializada.
- **Gestores de recursos e seguradoras** com demandas em previdência privada.
- **Empresas com contencioso trabalhista complexo**, buscando departamento jurídico terceirizado de alto nível técnico.
- **Bancas estrangeiras** (especialmente na Europa) que precisam de opinião legal sobre direito brasileiro em matéria previdenciária, trabalhista ou de direito social internacional.

Chegada ao site: majoritariamente por indicação profissional/acadêmica (rede de contatos construída em 25 anos de atuação, docência e publicações), não por busca orgânica de urgência jurídica — o tom e a estrutura do site refletem isso (leitura corrida, página única, sem gatilhos de "problema urgente").

## Product Purpose

Site pessoal do advogado Juliano Barra: comunicar um posicionamento de nicho (poucos temas, tratados em profundidade) sustentado por produção acadêmica real (Sorbonne, Mackenzie, OCDE), não como decoração de currículo, mas como evidência de capacidade de sustentar teses jurídicas em matérias sem jurisprudência consolidada. Sucesso = transmitir autoridade técnica suficiente para que o público-alvo (entidades de previdência, empresas, bancas estrangeiras) o procure diretamente ou por indicação qualificada.

## Positioning

Escritório/atuação individual em São Paulo especializado em **previdência complementar, previdência privada e direito do trabalho**, com prática e produção acadêmica no Brasil e na Europa. O diferencial central: poucos temas tratados com profundidade acadêmica real, o que permite sustentar teses em matérias sem jurisprudência consolidada — uma capacidade que a maioria dos concorrentes generalistas não tem. Inclui uma terceira área que não existe na oferta usual do mercado brasileiro: **Direito Social Internacional e Comparado** (acordo Brasil-França, Carta Social Europeia, convenções da OIT, opinião sobre direito brasileiro para escritórios europeus).

Site irmão, mas deliberadamente distinto, do site do escritório **Barra Barros & Roxo (BBR)**: mesma paleta de cores e arquitetura de marca (para conviver sem conflito visual), mas com tipografia diferente (serifa Spectral no corpo do texto, ausente no BBR) para marcar o tom mais acadêmico e pessoal deste site frente ao site institucional da banca.

## Operating Context

- Site de página única com âncoras (`#topo`, `#sobre`, `#areas`, `#servicos`, `#academico`, `#contato`) — o volume de conteúdo atual não justifica navegação profunda, e a leitura corrida reforça a ideia de atuação individual (não de estrutura grande).
- A área acadêmica lista publicações (livros, capítulos, artigos, conferências) com filtro por tipo e busca; a estrutura de dados deve ser preparada para crescer e, no futuro, virar uma seção própria (`/academico`) com página individual por publicação.
- Existe conformidade a observar: conteúdo deve respeitar o Código de Ética da OAB (descreve atuação, não promete resultado, não compara com concorrentes) e o Provimento 205/2021 da OAB (identificação obrigatória — endereço e número de inscrição na OAB).
- Formulário de contato precisa de backend real (ex.: Formspree, Basin, ou back-end próprio) e caixa de consentimento LGPD — ainda não implementado, é responsabilidade de implementação futura.

## Capabilities and Constraints

- Nome da banca no site: **"Juliano Barra — Advogado"** (singular), conforme consta no Lattes.
- **E-mail de contato: pendência explícita.** Ainda não decidido entre um endereço no novo domínio (`julianobarra.com.br`) e o e-mail já em uso em `barrabarros.com.br`. Usar um placeholder textual visível como pendência até confirmação — não fabricar um e-mail definitivo.
- **Endereço e número de inscrição na OAB: pendência explícita.** Hoje apenas "São Paulo — SP" e "OAB/SP" genéricos; exigido pelo Provimento 205/2021 antes de publicar.
- **LinkedIn: pendência explícita.** Link ainda não fornecido.
- Terminologia do domínio: previdência complementar, previdência privada, entidades fechadas/abertas, patrocinadoras, instituidores, direito social internacional e comparado.

## Brand Commitments

- **Nome/marca:** Juliano Barra — Advogado. Monograma "jb" (traço único, espessura constante, terminações arredondadas) deliberadamente aparentado ao monograma "br" do Barra Barros & Roxo — mesma construção geométrica e espessura ótica, para os dois convivirem sem conflito visual.
- **Lockup:** monograma à esquerda, "JULIANO / BARRA" em duas linhas com entreletra aberta, "Advogado" abaixo em peso leve — mesma arquitetura do lockup do BBR.
- **Arquivos de logo:** recebidos como PDF (impressão de navegador dos SVGs originais) e reconvertidos para SVG vetorial real em `assets/logo/` — `logo-horizontal-{azul,verde,tapioca,branco}.svg`, `logo-monograma-{azul,verde,tapioca,branco}.svg`, `favicon.svg`. O texto do lockup já saiu convertido em curvas nessa reconversão (não é mais texto vivo em Jost), então a pendência de "converter em curvas antes de uso em terceiros" já está resolvida nesses arquivos.
- **Paleta de cores (idêntica à do Barra Barros & Roxo, compromisso vinculante):**
  | Cor | Hex | Uso |
  |---|---|---|
  | Azul petróleo | `#023E5B` | Marca, títulos, blocos de área |
  | Azul profundo | `#012A3D` | Estado hover dos blocos |
  | Verde salvia | `#6D8D67` | Botão principal, marcadores, links |
  | Tapioca | `#DCD7D0` | Fundos de seção e rodapé |
  | Tapioca clara | `#EFECE7` | Fundo do formulário |
  | Papel | `#FBFAF8` | Fundo geral |
  | Tinta | `#14222B` | Texto corrido |
- **Tipografia (compromisso vinculante):** Jost (300/400/500) para títulos, marca, navegação e rótulos — geométrica, no espírito da Futura, próxima da fonte do BBR. Spectral (300/400) para texto corrido — a serifa é a divergência deliberada em relação ao BBR, dá o tom acadêmico e diferencia este site pessoal do site da banca. Parágrafos limitados a ~68 caracteres por linha. Ambas via Google Fonts, sem custo de licença.
- **Referências de tom visual citadas pelo usuário:** Arc Pensions Law (boutique monotemática, serviços por tipo de cliente), Lexum (editorial, seções longas em página única), Eversheds e Littler (profundidade de conteúdo), Barra Barros & Roxo (paleta, blocos azuis, lockup).
- **Fotos:** recebidas e processadas em `assets/img/` (cor e versão preto e branco de cada uma; originais preservados em `assets/img/original/`). A foto originalmente prevista para a seção de perfil (`BarraBarros025`) não foi disponibilizada; na ausência dela, `BarraBarros051` (antes reservada como alternativa) foi promovida para `juliano-perfil.jpg`, e a foto extra `BarraBarros073` (não citada no briefing original) ficou como `juliano-alt.jpg`, reserva adicional. `BarraBarros053` segue como `juliano-capa.jpg`, conforme especificado.

## Evidence on Hand

- Trajetória profissional e acadêmica real: Doutor summa cum laude (Paris 1, 2016), orientadores nomeados, docência no Mackenzie e na École de Droit de la Sorbonne, consultoria na OCDE, of counsel na Valmy Avocats (Paris), passagem pela Machado Meyer, rankings de mercado.
- 72 publicações reais (livros, capítulos, artigos, conferências) — 14 selecionadas como amostra inicial (2 livros, 2 capítulos, 7 artigos, 3 conferências), sem menção a coautores, priorizando textos recentes.
- **Não fabricar:** depoimentos de clientes, casos específicos com resultados, ou qualquer alegação que viole o Código de Ética da OAB (promessa de resultado, comparação com concorrentes). Nenhum depoimento real foi fornecido — se a seção for útil no futuro, precisa vir de conteúdo real do cliente.
- **Recebidos e portados:** o protótipo funcional em HTML estático e o documento de briefing (`CONTEUDO-E-MARCA.md`) foram trazidos para o projeto e arquivados em `reference/` como fonte de verdade. Todo o texto verbatim (bio completa, listas de serviços das três áreas, as 14 publicações selecionadas) foi portado para o site em Astro sem alteração de conteúdo.

## Product Principles

1. **Profundidade em vez de amplitude.** Poucos temas, tratados com rigor acadêmico — a estrutura do site (página única, textos longos, seção acadêmica extensa) deve reforçar essa escolha, nunca escondê-la atrás de UI genérica de "escritório de advocacia".
2. **A produção acadêmica é prova, não currículo.** Publicações, docência e consultoria à OCDE existem no site para sustentar a autoridade técnica da tese de posicionamento, não como uma lista burocrática de credenciais.
3. **Irmão do BBR, nunca cópia.** Compartilha DNA de marca (paleta, arquitetura de monograma e lockup) com o Barra Barros & Roxo, mas cada escolha tipográfica e de tom deve manter distinção clara entre o site pessoal e o site institucional da banca.
4. **Conformidade ética não é obstáculo, é restrição de design.** Qualquer copy, CTA ou prova social deve caber dentro do Código de Ética da OAB e do Provimento 205/2021 — nunca prometer resultado, nunca comparar com concorrentes, sempre identificar corretamente o profissional.
5. **Preparado para crescer sem refatorar.** A estrutura de dados da área acadêmica já deve ser pensada para a migração futura de âncora (`#academico`) para página própria (`/academico`) com posts individuais, sem exigir reconstrução.

## Implementation Status

Site em Astro implementado em `src/` (componentes `Header`, `Footer`, `Logo`; página única `index.astro`; dados de publicações em `src/data/publications.js`; estilos em `src/styles/global.css`), com todos os assets reais (`public/assets/`). Build e servidor de desenvolvimento testados sem erros; navegação por âncoras, menu mobile e filtro/busca de publicações verificados visualmente no navegador.

Pendências de conteúdo ainda carregadas como estavam no protótipo original (não fabricadas, apenas preservadas): e-mail (`juliano@julianobarra.com.br`, não confirmado), link do LinkedIn (`#`), endereço/OAB genéricos, formulário de contato em modo demonstração, e páginas de Política de Privacidade/Cookies (links `#`, texto ainda não redigido).

## Accessibility & Inclusion

Nenhum requisito específico de acessibilidade foi levantado além do padrão esperado para um site institucional profissional (contraste de texto, navegação por teclado, semântica adequada) — a ser observado nos padrões gerais de qualidade, sem exigência adicional declarada pelo usuário.
