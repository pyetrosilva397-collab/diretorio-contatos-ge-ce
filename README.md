# Diretório de Contatos — Unidos pelo Propósito 2026/2027

Site estático desenvolvido para GitHub Pages.

## Arquivos
- `index.html`: estrutura do site.
- `style.css`: identidade visual e layout responsivo.
- `script.js`: contatos, filtros, pesquisa e links de contato.
- `assets/emblema.webp`: emblema oficial fornecido.

## Publicar no GitHub Pages
1. Crie um repositório no GitHub (por exemplo: `diretorio-contatos-ge-ce`).
2. Envie todos os arquivos e pastas deste pacote para a raiz do repositório.
3. Abra **Settings → Pages**.
4. Em **Build and deployment**, escolha **Deploy from a branch**.
5. Selecione a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
6. Aguarde a publicação e abra o endereço informado pelo GitHub Pages.

## Atualizar contatos
Edite a lista `contacts` no início do arquivo `script.js`. Cada registro possui:
- `category`: categoria do contato.
- `name`: nome completo.
- `phone`: telefone formatado para exibição.
- `ddd`: DDD.
- `number`: número sem DDD e sem pontuação.

A ordem das categorias é definida no array `categories`, também em `script.js`. Os MCRs já estão por último.

## Atenção antes de publicar
Os telefones foram transcritos do PDF recebido. Confira se todos estão corretos e se os números informados possuem WhatsApp. O diretório será público na internet quando publicado no GitHub Pages; publique apenas contatos autorizados pelos integrantes.
