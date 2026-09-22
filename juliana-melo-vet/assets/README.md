# Assets pendentes

Quando a Dra. Juliana enviar as fotos profissionais e o logo, substitua os placeholders assim:

1. **Foto do hero** (`index.html`, seção `#inicio`) — atualmente usa uma foto de banco (Unsplash, mãos segurando uma ave exótica) como imagem provisória de melhor apresentação, **não é uma foto da Dra. Juliana**. Quando a foto profissional dela chegar, salve o arquivo aqui em `assets/` e troque apenas o `src` do `<img>` dentro de `.portrait-frame--photo` (mesmo elemento, sem mudar CSS) — e ajuste o `alt` para descrevê-la corretamente.
2. **Foto "Quem é a Dra. Juliana"** (`index.html`, seção `#juliana-melo`) — ainda é um placeholder estilizado (moldura bordô + monograma "JM"), reservado especificamente para o retrato pessoal dela. Troque o bloco `.portrait-frame.portrait-frame--sm` por um `<img>` do mesmo jeito descrito no item 1 assim que a foto chegar.
3. **Logo** — se for usado no lugar do wordmark de texto no header/footer (`.brand`), salve o arquivo aqui (ex: `logo.svg` ou `logo.png`) e troque o texto por `<img src="assets/logo.svg" alt="Juliana Melo — Médica-Veterinária">`.

As fotos de espécies (aves, roedores, lagomorfos, répteis), a foto da sala de estar e a foto do hero já usam fotografia real verificada do Unsplash — funcionam como placeholders de banco de imagem até haver fotos autorais/próprias.
