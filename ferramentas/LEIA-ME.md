# Ferramentas do site

Scripts que geram arquivos a partir do `dados.js`. Só precisam ser rodados
quando um produto é adicionado, removido, renomeado ou troca de foto.

```sh
python3 ferramentas/cartoes.py          # cartões de compartilhamento (imagens/share)
python3 ferramentas/gerar_produtos.py   # uma página por produto + sitemap.xml
./bump.sh                               # atualiza a versão dos arquivos nas páginas
```

O conteúdo visível das páginas de produto continua vindo do `dados.js` em
tempo real. Rodar os scripts só é necessário para que o nome, a descrição e a
imagem que aparecem ao compartilhar o link fiquem iguais aos do `dados.js`.

`ferramentas/dados.js.json.js` só converte o `dados.js` em JSON para os dois
scripts acima. Não precisa ser rodado sozinho.
