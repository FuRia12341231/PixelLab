# PixelLab

Site editorial estático em HTML, CSS e JavaScript puro. Não há dependências de build, banco de dados ou anúncios reais.

## Executar localmente

1. Abra um terminal na pasta `PixelLab`.
2. Com Python instalado, execute:

   ```powershell
   py -m http.server 8000
   ```

3. Acesse `http://localhost:8000` no navegador.
4. Para encerrar o servidor, volte ao terminal e pressione `Ctrl+C`.

Também é possível abrir `index.html` diretamente, mas um servidor local é recomendado para testar navegação, URLs e recursos da mesma forma que em uma hospedagem estática.

## Estrutura

- `index.html`: página inicial, navegação, pesquisa, categorias e artigos em destaque.
- `styles.css`: tema escuro, identidade visual e layouts responsivos.
- `app.js`: renderização dos artigos, busca, filtros e menu mobile.
- `artigos/`: páginas individuais com metadados SEO e conteúdo editorial.

As páginas reservam espaços identificados para futura publicidade, sem carregar anúncios. Ao publicar o site, atualize as URLs canônicas em `index.html` e nos artigos para o domínio definitivo.
