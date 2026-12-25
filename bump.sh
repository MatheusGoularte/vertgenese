#!/bin/sh
# sobe a versão de CSS e scripts para o navegador buscar os arquivos novos
V=$(date +%Y%m%d%H%M)
sed -i -E "s/(estilo\.css|dados\.js|site\.js)\?v=[0-9]+/\1?v=$V/g" *.html
echo "versao $V"
