# -*- coding: utf-8 -*-
"""Gera uma pagina HTML por produto, com as tags de compartilhamento ja prontas."""
import json, os, subprocess, html, datetime

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://vertgenese.com.br"

dados = json.loads(subprocess.check_output(
    ["node", os.path.join(RAIZ, "ferramentas", "dados.js.json.js")]).decode("utf-8"))

with open(os.path.join(RAIZ, "index.html"), encoding="utf-8") as f:
    v = f.read().split("estilo.css?v=")[1].split('"')[0]

MODELO = """<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{titulo} - Vert Genèse</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="product">
<meta property="og:site_name" content="Vert Genèse">
<meta property="og:locale" content="pt_BR">
<meta property="og:title" content="{titulo}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{cartao}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#143320">
<link rel="icon" type="image/png" href="imagens/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@500;600&family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="estilo.css?v={v}">
</head>
<body>
<main>
<section><div class="wrap" id="conteudo"></div></section>
</main>
<script src="dados.js?v={v}"></script>
<script>
var ALVO = "{slug}";
function montaPagina(){{
  var x = PRODUTOS.filter(function(p){{ return slug(p.nome) === ALVO; }})[0];
  var el = document.getElementById("conteudo");
  if (!x){{
    el.innerHTML = '<h2>Produto não encontrado</h2><p class="sub">O material que você procura pode ter mudado de nome.</p>'+
      '<a class="maislink" href="portfolio.html">Voltar aos produtos</a>';
    return;
  }}
  var dcls = "dfoto" + (x.encaixe === "inteiro" ? " contem" : "");
  var foto = x.img ? '<div class="'+dcls+'"><img src="'+esc(x.img)+'" alt="'+esc(x.nome)+'"></div>'
                   : '<div class="'+dcls+'">'+ICONE_FIBRA+'</div>';
  var corpo = String(x.detalhe || x.desc || "").split("\\n\\n")
    .map(function(par){{ return '<p>'+esc(par)+'</p>'; }}).join("");
  var aplic = (x.aplicacoes && x.aplicacoes.length)
    ? '<h2>Aplicações</h2><ul class="aplic">'+x.aplicacoes.map(function(u){{ return '<li>'+esc(u)+'</li>'; }}).join("")+'</ul>' : "";
  el.innerHTML =
    '<a class="voltar" href="portfolio.html">&larr; Voltar aos produtos</a>'+
    '<div class="dcabec">'+foto+
      '<div><h1>'+esc(x.nome)+'</h1>'+
        '<div class="dmeta"><span>'+esc(x.categoria)+'</span>'+
        (x.estagio ? '<span class="estag">'+esc(x.estagio)+'</span>' : '')+'</div>'+
        '<div class="corpo">'+corpo+'</div>'+aplic+
        '<div class="dcta"><a class="btn" href="contato.html">Solicitar ficha técnica ou amostra</a></div>'+
      '</div></div>';
}}
</script>
<script src="site.js?v={v}"></script>
</body>
</html>
"""

gerados = []
for p in dados["PRODUTOS"]:
    s = p["slug"]
    url = BASE + "/" + s + ".html"
    arq = os.path.join(RAIZ, s + ".html")
    with open(arq, "w", encoding="utf-8") as f:
        f.write(MODELO.format(
            titulo=html.escape(p["nome"], quote=True),
            desc=html.escape(p.get("desc", ""), quote=True),
            url=url, slug=s, v=v,
            cartao=BASE + "/imagens/share/p-" + s + ".png"))
    gerados.append(s)
    print("ok", s + ".html")

# sitemap
hoje = datetime.date.today().isoformat()
fixas = ["", "sobre.html", "equipe.html", "tecnologia.html", "portfolio.html",
         "servicos.html", "ciencia.html", "contato.html"]
linhas = ['<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for u in fixas:
    pri = "1.0" if u == "" else "0.8"
    linhas.append(f"  <url><loc>{BASE}/{u}</loc><lastmod>{hoje}</lastmod><priority>{pri}</priority></url>")
for s in gerados:
    linhas.append(f"  <url><loc>{BASE}/{s}.html</loc><lastmod>{hoje}</lastmod><priority>0.7</priority></url>")
linhas.append("</urlset>")
with open(os.path.join(RAIZ, "sitemap.xml"), "w", encoding="utf-8") as f:
    f.write("\n".join(linhas) + "\n")
print("sitemap com", len(fixas) + len(gerados), "paginas")
