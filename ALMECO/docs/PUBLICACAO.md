# Roteiro de publicação do site da Almeco

Nada aqui deve ser executado sem autorização. Prévia, publicação e domínio são decisões separadas.

## 1. O que precisa estar pronto

Rode `npm run check:release` com as variáveis de produção. O comando termina com erro enquanto faltar item obrigatório. O build de produção na Vercel também falha, com a mesma lista.

- [ ] Razão social, CNPJ e contato de privacidade em `src/config/legal.ts` (endereço, se for publicado)
- [ ] Textos de privacidade e termos revisados por quem responde juridicamente pelo cliente
- [ ] Variáveis de ambiente na hospedagem:
  - `CONTACT_TO`: e-mail que recebe o formulário
  - `CONTACT_FROM`: remetente em domínio verificado no serviço de envio
  - `RESEND_API_KEY`: chave do serviço de envio
  - `PUBLIC_GA_ID`: identificador do Google Analytics (sem ele o site funciona, mas não mede)
- [ ] Plano comercial da Vercel (o plano gratuito não permite uso comercial)
- [ ] Revisão dos alertas de `npm audit` (hoje há 4 de gravidade alta em dependências indiretas, sem correção sem quebra)
- [ ] Repetir o Lighthouse no celular na prévia: 90 ou mais nas quatro categorias (inicial, uma página de serviço e contato). No build local de 04/12/2026 todas ficaram em 99 ou 100

## 2. Vídeos do topo

Hoje os dois estão marcados como sem licença. Em produção o site mostra a imagem fixa e o build remove os arquivos.

1. Comprar a licença comercial pelo Envato e guardar o comprovante (ver `VIDEOS.md`).
2. Baixar em 1080p e gerar as duas versões de cada um: `porto.mp4`, `porto-mobile.mp4`, `navio.mp4`, `navio-mobile.mp4`, em `public/media/`. O arquivo do navio ainda não existe no projeto.
3. Marcar `licensed: true` em `src/config/media.ts`.
4. Decidir como os arquivos chegam à hospedagem. `public/media/` e `*.mp4` estão no `.gitignore`, então uma publicação pelo Git **não leva os vídeos**. Opções: liberar os arquivos licenciados no Git (repositório privado, se a licença permitir) ou hospedá-los em armazenamento de arquivos e ajustar os endereços.

## 3. Antes de trocar o site

1. Fazer cópia de segurança completa do site atual (aparenta ser WordPress): arquivos e banco de dados.
2. Listar os endereços do site atual (sitemap, Search Console ou rastreamento) e definir o redirecionamento permanente de cada um para a página nova equivalente. Configurar na hospedagem.
3. Publicar uma prévia e obter a aprovação do cliente.
4. Configurar na hospedagem um limite de envios para `/api/contato/`. O limite do código (5 por IP a cada 10 minutos) vale só por instância.
5. Anotar todos os registros atuais do domínio.

## 4. Troca do domínio

- Alterar apenas os registros do site.
- **Não tocar nos registros de e-mail** (MX e relacionados). Acrescentar somente o que o serviço de envio exigir para verificar o remetente. Se ele pedir um registro MX, criar apenas no subdomínio indicado, nunca no domínio principal.
- Definir o endereço principal como `https://almeco.com.br` (o mesmo de `astro.config.mjs`) e redirecionar o `www` para ele.

## 5. Conferência depois da troca

- [ ] Site abre com cadeado, com e sem `www`
- [ ] E-mail da empresa continua enviando e recebendo
- [ ] Envio real do formulário chega em `CONTACT_TO` e a resposta vai para quem preencheu
- [ ] Botões de WhatsApp abrem conversa com (11) 99148-0203, com a mensagem certa, no celular e no computador
- [ ] Redirecionamentos dos endereços antigos funcionam
- [ ] Analytics só registra depois do aceite no aviso de cookies
- [ ] Imagem de compartilhamento aparece ao enviar o link no WhatsApp
- [ ] Search Console: verificar o domínio e enviar `https://almeco.com.br/sitemap-index.xml`

## 6. Se algo falhar

Voltar os registros do domínio aos valores anotados no passo 3.5. O site antigo precisa continuar no ar até a conferência terminar.
