# Especificação — Novo site da Almeco

Data: 04/12/2026. Design aprovado em conversa; este documento aguarda revisão.

Documentos relacionados: `PENDENCIAS.md` (o que buscar com o cliente) e `VIDEOS.md` (vídeos e licenças), na raiz do projeto.

## 1. Objetivo

Substituir a página atual de almeco.com.br por um site institucional que apresente a Almeco como **consultoria e gestão em comércio exterior**, ativa desde 1994, e gere contatos qualificados por WhatsApp e formulário.

### Públicos

1. Empresas que vão importar ou exportar pela primeira vez (prioridade assumida, a confirmar).
2. Empresas que já operam e querem reduzir custos, corrigir falhas ou terceirizar a gestão.

### O site cumpre o objetivo quando

- O visitante identifica o próprio perfil e encontra o caminho dele a partir da página inicial.
- Há acesso ao WhatsApp ou ao formulário em qualquer página.
- Cada serviço tem uma página própria, indexável.
- Cliques no WhatsApp e envios do formulário são medidos.

## 2. Referências

| Referência | O que aproveitar |
|---|---|
| Savixx | Vídeo no topo, contadores, serviços em cards, chamada final |
| DESH | Promessa centrada no cliente, grafismo derivado da logo |
| Prexx | Presença internacional e certificações, se houver dados |
| Timbro | Números concretos e áreas bem separadas |
| Sertrading | Arquitetura de serviços e segmentos |
| Razac | Unidades claras e foco nas pessoas |

Não reaproveitar textos, imagens, vídeos ou código desses sites.

## 3. Identidade visual

Logo atual mantida. Direção de cores aprovada: azul profundo.

| Cor | Código | Uso |
|---|---|---|
| Azul profundo | `#0B3A4D` | Faixas escuras, títulos, botões sobre fundo claro |
| Petróleo | `#1F6F86` | Links e destaques em texto sobre fundo claro |
| Azul da logo | `#59AAC3` | Grafismos, linhas, detalhes. Nunca como texto sobre branco |
| Azul claro | `#8FD0E3` | Botões e números sobre fundo escuro |
| Gelo | `#EAF4F7` | Fundos alternados |
| Branco | `#FFFFFF` | Fundo principal e cabeçalho |

- Tipografia: Montserrat, como no site atual, hospedada no próprio projeto.
- Texto corrido sobre fundo claro: `#33474F`.
- Grafismo: elos ligados, inspirados na logo, usados nas etapas do processo.
- Contraste mínimo WCAG AA em todo texto e botão.
- A logo fica sempre sobre fundo claro. Uma versão branca só entra se o cliente fornecer ou aprovar.

## 4. Mapa do site

| Endereço | Página |
|---|---|
| `/` | Início |
| `/servicos/` | Visão geral dos serviços |
| `/servicos/importacao/` | Gestão de Importação Direta e Indireta |
| `/servicos/exportacao/` | Gestão de Exportação |
| `/servicos/conformidade-regulatoria/` | Conformidade Institucional e Regulatória |
| `/servicos/logistica-aduaneira/` | Logística e Operações Aduaneiras |
| `/comecar/` | Quero começar |
| `/ja-opero/` | Já opero |
| `/quem-somos/` | Quem somos |
| `/contato/` | Contato |
| `/obrigado/` | Agradecimento pós-envio (fora do índice de busca) |
| `/politica-de-privacidade/` | Política de privacidade |
| `/termos-de-uso/` | Termos de uso |
| `404` | Página não encontrada, com o visual do site |

Cabeçalho: logo, Serviços, Começar, Já opero, Quem somos e o botão "Fale com um especialista" (leva a `/contato/`). No celular, menu recolhido.

Rodapé: serviços, páginas, contatos, redes sociais, privacidade, termos e preferências de cookies.

## 5. Página inicial

1. **Topo com vídeo:** título "Importar e exportar com quem conhece o caminho", subtítulo "Consultoria e gestão em comércio exterior desde 1994" e botão "Fale com um especialista".
2. **Onde sua empresa está hoje?** Cartões "Quero começar" e "Já opero".
3. **Experiência em números:** anos, processos, clientes e países.
4. **Serviços:** quatro cartões que levam às páginas.
5. **Como trabalhamos:** Diagnóstico, Planejamento, Documentação, Embarque, Desembaraço e Entrega (etapas a validar com o cliente).
6. **Segmentos e certificações.**
7. **Quem conduz:** André Côrtes e Fabiana Lemes.
8. **Contato:** chamada com formulário e WhatsApp.

## 6. Vídeo do topo

- Dois clipes: porto de Busan ao entardecer e navio cargueiro no mar.
- Cada um fica cerca de 7 s; a troca é um fundido de 1,5 s. O clipe de Busan, de 5 s, repete até completar o tempo.
- Reprodução automática, sem som, em linha. Texto e botão ficam fixos sob uma camada azul comum aos dois.
- Uma imagem de abertura aparece antes do vídeo.
- Botão de pausar e retomar.
- Com "reduzir movimento" ativo no aparelho: apenas a imagem.
- No celular: só o primeiro clipe, em versão menor.
- Se o vídeo falhar ou a reprodução for bloqueada: a imagem permanece e o conteúdo funciona.
- Meta de peso: até 2,5 MB por clipe no computador e 1,2 MB no celular, em 720p ou superior no computador.
- Os arquivos atuais são provisórios e **não podem ser publicados**: a versão gratuita é só para uso pessoal. Usar apenas as versões licenciadas via Envato, ou substitutos com licença comercial confirmada. Arquivos provisórios não entram no repositório.

## 7. Páginas internas

Todas têm cabeçalho, faixa de título em azul profundo (sem vídeo) e bloco de contato no final.

| Página | Blocos |
|---|---|
| Serviço (modelo para os quatro) | Para quem é, o que está incluído, como funciona, perguntas frequentes, contato com o serviço pré-selecionado |
| Visão geral de serviços | Os quatro serviços, com resumo e link |
| Quero começar | Passo a passo, erros comuns, o que preparar, perguntas frequentes |
| Já opero | Sinais de alerta, diagnóstico, gestão terceirizada, conformidade |
| Quem somos | Linha do tempo desde 1994, André e Fabiana, certificações |
| Contato | Formulário e canais diretos |

## 8. WhatsApp

Número comercial (WhatsApp Business): (11) 99148-0203. Link base: `https://wa.me/5511991480203`.

- Computador: botão flutuante no canto inferior direito em todas as páginas.
- Celular: barra fixa inferior com "WhatsApp" e "Fale com um especialista".
- Também em destaque na página de contato e nos blocos de contato.
- Não pode cobrir o banner de cookies, campos do formulário ou o rodapé.

| Página | Mensagem pré-preenchida |
|---|---|
| Quero começar | Olá! Quero começar a importar ou exportar. |
| Já opero | Olá! Já opero no comércio exterior e gostaria de um diagnóstico. |
| Cada serviço | Olá! Quero saber mais sobre [nome do serviço]. |
| Demais | Olá! Vim pelo site da Almeco. |

## 9. Formulário

| Campo | Obrigatório | Validação |
|---|---|---|
| Nome | Sim | Mínimo de 2 caracteres |
| Empresa | Sim | Mínimo de 2 caracteres |
| E-mail | Sim | Formato válido |
| Telefone | Sim | DDD e número; aceitar formato internacional |
| Perfil | Sim | "Quero começar" ou "Já opero" |
| Serviço | Não | Um dos quatro ou "Não sei" |
| Mensagem | Não | Até 2.000 caracteres |
| Ciência da política de privacidade | Sim | Marcada |

- Erros aparecem junto de cada campo, em texto claro, e são anunciados a leitores de tela.
- Durante o envio: botão desativado com indicação de carregamento.
- Sucesso: redireciona para `/obrigado/`.
- Falha: mantém o que foi digitado, explica o problema e oferece o WhatsApp.
- Validação repetida no servidor. Proteção contra spam com campo oculto e limite de envios.
- Os dados seguem por e-mail e não são gravados em banco de dados no lançamento.
- O endereço de destino fica em variável de ambiente, nunca no código.

## 10. Animação

- GSAP para entrada discreta das seções, contadores e etapas ligadas como elos.
- Fundido dos vídeos em CSS.
- Todo conteúdo é legível sem animação e sem JavaScript.
- Respeitar "reduzir movimento".
- Sem 3D no lançamento.

## 11. Arquitetura técnica

- **Astro**, com páginas estáticas.
- **Conteúdo** em arquivos do projeto (serviços, perguntas frequentes, números, segmentos, certificações, pessoas), separado dos componentes. Sem painel de edição no lançamento.
- **Componentes** independentes: cabeçalho, rodapé, topo com vídeo, cartões de caminho, números, serviços, etapas, formulário, WhatsApp, banner de cookies.
- **Dados de contato** (WhatsApp, e-mail, redes) em um único arquivo de configuração.
- **Formulário:** função no servidor, com envio por serviço de e-mail (proposta: Resend).
- **Hospedagem:** Vercel, em plano que permita uso comercial, com endereço de prévia para aprovação. Custo e titular da conta a confirmar antes de publicar.
- **Código** na pasta `SITES/ALMECO`.

## 12. Medição, cookies e privacidade

- Google Analytics 4 carregado somente após o aceite.
- Banner com aceitar, recusar e rever a escolha, com o mesmo destaque para aceitar e recusar.
- Eventos: clique no WhatsApp (com a página), envio do formulário com sucesso, falha de envio e escolha de caminho.
- Nenhum dado digitado no formulário é enviado ao analytics.
- Search Console configurado na publicação.
- Textos de privacidade e termos são minutas e precisam de revisão do cliente ou do jurídico.

## 13. SEO, desempenho e acessibilidade

- Título e descrição únicos por página, imagem de compartilhamento, favicon e ícones.
- `sitemap.xml`, `robots.txt`, endereço canônico `https://almeco.com.br` e dados estruturados da organização.
- Antes da troca, levantar os endereços antigos indexados e redirecionar.
- Texto alternativo em imagens e imagens comprimidas.
- Metas no celular: Lighthouse 90 ou mais em desempenho, acessibilidade, boas práticas e SEO.
- Navegação completa por teclado e foco visível.

## 14. Conteúdo que depende do cliente

Nenhum número, certificação, cliente ou depoimento é publicado sem confirmação.

| Se faltar | O site faz |
|---|---|
| Algum número | Oculta aquele número; "desde 1994" permanece |
| Segmentos ou certificações | Oculta o bloco correspondente |
| Currículos ou fotos | Mostra nome e função confirmada, sem foto |
| Linha do tempo | Mostra um texto curto sobre a atuação desde 1994 |
| E-mail de destino | Bloqueia a publicação |
| Dados legais para privacidade e termos | Bloqueia a publicação |
| Licença dos vídeos | Publica só com imagem ou vídeo licenciado |

Os textos são redigidos no projeto, a partir do site atual e do material do cliente, e validados por ele.

## 15. Testes antes de publicar

- Telas de 360, 768, 1280 e 1920 px; Chrome, Edge, Safari e Firefox.
- Envio real do formulário, estados de erro, carregamento e falha.
- Todos os links de WhatsApp, com a mensagem correta.
- Cookies: nada de analytics antes do aceite.
- Vídeo: pausa, reduzir movimento, celular e falha de carregamento.
- Checklist de 18 itens da pasta SITES.

## 16. Publicação

1. Cópia de segurança do site atual (aparenta ser WordPress).
2. Aprovação do cliente no endereço de prévia.
3. Anotar os registros de domínio existentes.
4. Alterar apenas os registros do site. **Não tocar nos registros de e-mail** (MX e relacionados); acrescentar somente o que o serviço de envio exigir.
5. Verificar site, e-mail da empresa, formulário e redirecionamentos.
6. Se algo falhar, voltar aos registros anteriores.

## 17. Fora do lançamento

Blog, inglês e espanhol, painel de edição, páginas por segmento, área do cliente, diagnóstico interativo e cenas 3D. A estrutura deve permitir acrescentar blog e idiomas depois.
