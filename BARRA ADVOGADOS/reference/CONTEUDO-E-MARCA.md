# julianobarra.com.br — conteúdo, marca e notas de implementação

Documento de apoio ao site. O protótipo funcional está em `index.html`; os arquivos de logo, em `assets/`.

---

## 1. Posicionamento

**Uma frase:** escritório em São Paulo especializado em previdência complementar, previdência privada e direito do trabalho, com prática e produção acadêmica no Brasil e na Europa.

**O que diferencia:** poucos temas, tratados com profundidade. A produção acadêmica (Sorbonne, Mackenzie, OCDE) não é decoração de currículo — é o que permite sustentar teses em matérias sem jurisprudência consolidada. Essa é a promessa que o site inteiro entrega.

**Para quem:** entidades fechadas e abertas de previdência, patrocinadoras, instituidores, gestores de recursos, seguradoras, empresas com contencioso trabalhista complexo e bancas estrangeiras que precisam de opinião sobre direito brasileiro.

**Referências usadas:** Arc Pensions Law (boutique monotemática, serviços organizados por tipo de cliente), Lexum (editorial, seções longas em página única), Eversheds e Littler (profundidade de conteúdo em áreas e publicações), Barra Barros & Roxo (paleta, blocos azuis, lockup da marca).

---

## 2. Estrutura

Página única com âncoras — volume de conteúdo ainda não justifica navegação profunda, e a leitura corrida reforça a ideia de um profissional só, não de uma estrutura grande.

| Seção | Âncora | Função |
|---|---|---|
| Capa | `#topo` | Posicionamento em uma frase + quatro credenciais |
| Perfil | `#sobre` | Trajetória acadêmica e profissional + ficha resumida |
| Áreas de atuação | `#areas` | Três blocos azuis, no padrão BBR |
| Serviços | `#servicos` | Escopo detalhado das três áreas, em colunas |
| Área acadêmica | `#academico` | Linhas de pesquisa, docência e índice de 72 publicações com filtro e busca |
| Contato | `#contato` | Dados + formulário |

Quando o volume de artigos novos crescer, a área acadêmica vira página própria (`/academico`) com post individual por texto — a estrutura de dados no JavaScript já está pronta para isso.

---

## 3. Marca

### Monograma
Ligadura `jb` em traço único de espessura constante e terminações arredondadas: haste vertical do **b** encostando na tangente esquerda do bowl, e o **j** com pingo alojado dentro do bowl. É deliberadamente irmão do monograma `br` do Barra Barros & Roxo — mesma construção geométrica, mesma espessura ótica, mesmas terminações — para que os dois convivam sem conflito. É também o tipo de monograma de traço contínuo da referência que você enviou (Jacob Collier), sem copiar nenhum desenho existente.

### Lockup
Monograma à esquerda, `JULIANO / BARRA` em duas linhas com entreletra aberta, `Advogado` abaixo em peso leve — a mesma arquitetura do lockup do BBR. Se você registrar a banca como sociedade, troque para `Advogados`: os dois arquivos são gerados a partir do mesmo desenho.

### Arquivos entregues (`assets/`)
- `logo-horizontal-azul.svg` · `-verde` · `-tapioca` · `-branco`
- `logo-monograma-azul.svg` · `-verde` · `-tapioca` · `-branco`
- `favicon.svg`

O texto dos lockups está como texto vivo em Jost. **Antes de enviar para gráfica ou uso em terceiros, converta o texto em curvas** (no Illustrator: Tipo → Criar contornos).

### Paleta — idêntica à do Barra Barros & Roxo
| Cor | Hex | Uso |
|---|---|---|
| Azul petróleo | `#023E5B` | Marca, títulos, blocos de área |
| Azul profundo | `#012A3D` | Estado hover dos blocos |
| Verde salvia | `#6D8D67` | Botão principal, marcadores, links |
| Tapioca | `#DCD7D0` | Fundos de seção e rodapé |
| Tapioca clara | `#EFECE7` | Fundo do formulário |
| Papel | `#FBFAF8` | Fundo geral |
| Tinta | `#14222B` | Texto corrido |

### Tipografia
- **Jost** (300/400/500) — títulos, marca, navegação, rótulos. Geométrica no espírito da Futura, próxima da fonte do BBR.
- **Spectral** (300/400) — texto corrido. A serifa é a única divergência deliberada em relação ao BBR: é ela que dá o tom acadêmico e diferencia o site pessoal do site da banca. Textos longos ficam legíveis; parágrafos limitados a ~68 caracteres por linha.

Ambas no Google Fonts, sem custo de licença.

---

## 4. Textos

### Capa
> São Paulo e Paris
>
> **Previdência complementar e direito do trabalho, em profundidade.**
>
> Advocacia especializada para entidades de previdência, patrocinadoras, instituidores, gestores e empresas. Vinte e cinco anos de prática somados a docência e pesquisa na Sorbonne e no Mackenzie — o mesmo rigor da produção acadêmica aplicado à decisão do cliente.

Credenciais: Doutor summa cum laude (Paris 1, 2016) · Professor (Mackenzie e École de Droit de la Sorbonne) · Consultor (OCDE) · Of counsel (Valmy Avocats, Paris).

### Perfil
Texto completo em `index.html`, seção `#sobre`. Estrutura: (1) o que é direito social e por que o escritório é a extensão desse percurso; (2) doutorado e mestrado, com os orientadores nomeados; (3) docência na França e no Brasil; (4) trajetória na advocacia — Machado Meyer, OCDE, Valmy, rankings. Fecha com ficha de formação, docência, associações, atuação editorial e idiomas.

### Áreas de atuação
Chamada: *"A previdência complementar, o direito do trabalho e o direito social internacional respondem às mesmas perguntas por caminhos diferentes: quem custeia, quem decide e quem responde. Atuar nas três permite antecipar o efeito de uma decisão em todas elas."*

1. **Previdência Complementar e Privada** — entidades, patrocinadoras e instituidores
2. **Direito do Trabalho** — empresas e departamentos jurídicos
3. **Direito Social Internacional e Comparado** — clientes e bancas no exterior

A terceira área não existia no site do BBR. Ela foi criada porque é o que ninguém mais no mercado brasileiro oferece com essa base: acordo Brasil-França, Carta Social Europeia, convenções da OIT, opinião sobre direito brasileiro para escritórios europeus.

### Serviços
Listas completas nas três áreas em `#servicos`. As de previdência e trabalho partiram do texto do site do BBR, reduzidas ao que é atuação sua. Foram retiradas as áreas de seguro-resseguro e de proteção de dados como práticas autônomas, e também o bloco de serviços de investimento.

### Área acadêmica
14 registros selecionados como exemplos de cada tipo: 2 livros, 2 capítulos, 7 artigos e 3 conferências, sem menção a coautores, com prioridade para textos recentes. O filtro por tipo e a busca continuam funcionando, e a estrutura em JavaScript aceita novos registros a qualquer momento.

### Contato
E-mail sugerido no novo domínio, telefone e celular do currículo, referência ao Lattes e ao Valmy.

---

## 5. Pendências antes de publicar

1. **Fotos.** Aplicadas em preto e branco: `BarraBarros053` na capa, `BarraBarros025` no perfil. `BarraBarros051` ficou de reserva em `assets/img/juliano-alt.jpg`. Os arquivos originais coloridos não foram alterados.
2. **E-mail.** O site usa `juliano@julianobarra.com.br` — confirme se o e-mail vai para o novo domínio ou continua em `barrabarros.com.br`.
3. **Endereço e OAB.** Constam como "São Paulo — SP" e "OAB/SP" genéricos. O Provimento 205/2021 da OAB exige identificação; complete com endereço e número de inscrição.
4. **LinkedIn.** Link no rodapé e no contato está vazio.
5. **Formulário.** É demonstração. Na implementação, conectar a um serviço de envio (Formspree, Basin ou back-end próprio) e incluir caixa de consentimento LGPD.
6. **Política de Privacidade e Cookies.** Links previstos no rodapé, textos ainda a redigir.
7. **Nome da banca.** `Advogado` (como no Lattes) ou `Advogados`. Decidir antes de fechar a papelaria.
8. **Publicidade.** O conteúdo foi escrito dentro do Código de Ética da OAB: descreve atuação, não promete resultado e não compara com concorrentes. Vale uma leitura final sua com esse olhar.

---

## 6. Como colocar no ar

O `index.html` é autocontido — só depende do Google Fonts e da pasta `assets/`. Para publicar rápido, suba os dois na Vercel, Netlify ou Cloudflare Pages e aponte o `julianobarra.com.br` para lá. Para um site editável, o mesmo desenho pode ser reconstruído em WordPress ou Webflow, e este arquivo serve de briefing para quem fizer.
