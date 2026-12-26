# -*- coding: utf-8 -*-
"""Gera os cartoes de compartilhamento (1200x630) de cada pagina e produto."""
from PIL import Image, ImageDraw, ImageFont
import json, os, subprocess, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG  = os.path.join(RAIZ, "imagens")
SAI  = os.path.join(IMG, "share")
FON  = "/usr/share/fonts/opentype/inter"
os.makedirs(SAI, exist_ok=True)

W, H   = 1200, 630
FUNDO  = (246, 245, 241)
VERDE  = (26, 77, 46)
TINTA  = (31, 41, 34)
SUAVE  = (116, 122, 112)

f_tit = lambda t: ImageFont.truetype(f"{FON}/Inter-SemiBold.otf", t)
f_txt = lambda t: ImageFont.truetype(f"{FON}/Inter-Regular.otf", t)
f_cap = lambda t: ImageFont.truetype(f"{FON}/Inter-SemiBold.otf", t)

def quebra(d, texto, fonte, largura):
    linhas, atual = [], ""
    for p in texto.split():
        teste = (atual + " " + p).strip()
        if d.textlength(teste, font=fonte) <= largura:
            atual = teste
        else:
            if atual: linhas.append(atual)
            atual = p
    if atual: linhas.append(atual)
    return linhas

def foto_painel(caminho, lw, lh, contem=False):
    im = Image.open(caminho).convert("RGB")
    if contem:
        base = Image.new("RGB", (lw, lh), (255, 255, 255))
        k = im.copy(); k.thumbnail((lw - 48, lh - 48), Image.LANCZOS)
        base.paste(k, ((lw - k.width) // 2, (lh - k.height) // 2))
        return base
    alvo = lw / lh; w, h = im.size
    if w / h > alvo:
        nw = int(h * alvo); im = im.crop(((w - nw) // 2, 0, (w - nw) // 2 + nw, h))
    else:
        nh = int(w / alvo); im = im.crop((0, (h - nh) // 2, w, (h - nh) // 2 + nh))
    return im.resize((lw, lh), Image.LANCZOS)

def cartao(saida, titulo, chapeu="", foto=None, contem=False, sub=""):
    im = Image.new("RGB", (W, H), FUNDO)
    LF = 0
    if foto and os.path.exists(os.path.join(RAIZ, foto)):
        LF = 470
        im.paste(foto_painel(os.path.join(RAIZ, foto), LF, H, contem), (W - LF, 0))
        ImageDraw.Draw(im).rectangle([W - LF - 5, 0, W - LF, H], fill=VERDE)
    d = ImageDraw.Draw(im)
    MARG = 72
    larg = W - LF - MARG * 2

    marca = Image.open(f"{IMG}/marca-horizontal.png").convert("RGBA")
    mh = 68
    marca = marca.resize((round(marca.width * mh / marca.height), mh), Image.LANCZOS)
    im.paste(marca, (MARG, 70), marca)

    y = 70 + mh + 56
    if chapeu:
        fc = f_cap(21)
        d.text((MARG, y), chapeu.upper(), font=fc, fill=VERDE)
        y += 40

    tam = 56 if len(titulo) < 34 else (46 if len(titulo) < 56 else 39)
    ft = f_tit(tam)
    linhas = quebra(d, titulo, ft, larg)
    while len(linhas) > 3 and tam > 30:
        tam -= 4; ft = f_tit(tam); linhas = quebra(d, titulo, ft, larg)
    for L in linhas:
        d.text((MARG, y), L, font=ft, fill=TINTA); y += int(tam * 1.26)

    if sub:
        y += 14
        fs = f_txt(24)
        for L in quebra(d, sub, fs, larg)[:3]:
            d.text((MARG, y), L, font=fs, fill=SUAVE); y += 34

    d.rectangle([0, H - 6, W - LF - 5 if LF else W, H], fill=VERDE)
    im.save(os.path.join(SAI, saida))
    return saida

# ---------- paginas ----------
PAGINAS = [
    ("patentes.png",    "Patentes depositadas no INPI",                             "Conteúdo",   "imagens/gel-mfc-arroz.jpg", False, "Disponíveis para licenciamento ou desenvolvimento conjunto"),
    ("publicacoes.png", "Artigos revisados por pares",                               "Conteúdo",   "imagens/publicacoes/cej-green-sustainable.jpg", True, "Publicados em periódicos internacionais"),
    ("midia.png",       "Na mídia",                                                  "Conteúdo",   "imagens/vagem-soja.jpg",  False, "Cobertura da imprensa e de agências de fomento"),
    ("blog.png",        "O que aprendemos no laboratório e com a indústria",         "Blog",       "imagens/casca-arroz.jpg", False, ""),
    ("sobre.png",      "Pesquisa e desenvolvimento a partir de biomassa residual", "Sobre",      "imagens/casca-arroz.jpg", False, ""),
    ("equipe.png",     "Equipe técnica",                                           "Equipe",     "imagens/matheus.jpeg",    False, "Engenharia, ciência de materiais e meio ambiente"),
    ("tecnologia.png", "Rotas de biorrefinaria para correntes residuais",           "Tecnologia", "imagens/gel-mfc-arroz.jpg", False, ""),
    ("portfolio.png",  "Materiais e rotas de processo já desenvolvidos",            "Produtos",   "imagens/embalagem-mfc-arroz-branqueada.jpg", True, ""),
    ("servicos.png",   "Desenvolvimento de inovação e consultoria técnica",         "Serviços",   "imagens/filme-arroz-branqueada.jpg", False, ""),
    ("ciencia.png",    "Patentes, publicações e aparições na mídia",                "Na mídia",   "imagens/celulose-arroz.jpg", False, ""),
    ("contato.png",    "Tem uma corrente residual sem destino de valor?",           "Contato",    "imagens/vagem-soja.jpg",  False, "Pelotas, Rio Grande do Sul"),
]
for s, t, c, f, cont, sub in PAGINAS:
    print("pagina", cartao(s, t, c, f, cont, sub))

# ---------- produtos ----------
dados = json.loads(subprocess.check_output(
    ["node", os.path.join(RAIZ, "ferramentas", "dados.js.json.js")]).decode("utf-8"))
for p in dados["PRODUTOS"]:
    contem = p.get("encaixe") == "inteiro"
    print("produto", cartao("p-" + p["slug"] + ".png", p["nome"], p.get("categoria", ""),
                            p.get("img") or None, contem, p.get("desc", "")))

# ---------- artigos do blog ----------
for a in dados.get("ARTIGOS", []):
    print("artigo", cartao("a-" + a["slug"] + ".png", a["titulo"], "Blog",
                           a.get("img") or None, False, a.get("resumo", "")))
