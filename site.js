/* Navegação, rodapé e listas. Para mudar o menu, edite MENU logo abaixo. */

const MENU = [
  { rot:"Sobre",    url:"sobre.html",     sub:[ {rot:"A empresa", url:"sobre.html"}, {rot:"Equipe", url:"equipe.html"}, {rot:"Tecnologia", url:"tecnologia.html"} ] },
  { rot:"Produtos", url:"portfolio.html", sub:"categorias" },
  { rot:"Serviços", url:"servicos.html" },
  { rot:"Conteúdo", url:"conteudo.html",  sub:[ {rot:"Patentes", url:"patentes.html"}, {rot:"Publicações", url:"publicacoes.html"}, {rot:"Blog", url:"blog.html"} ] },
  { rot:"Contato",  url:"contato.html" },
];

function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }

function slug(t){ return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"")
  .toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""); }

var ICONE_FIBRA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M3 9 q6 3 11 -1 q4 -3 7 2"/><path d="M3 13 q7 -2 12 2 q4 3 6 -2"/><path d="M4 17 q6 -1 11 2"/></svg>';

function ajustaFavicon(){
  /* remove os ícones que o navegador já tenha resolvido e recoloca com versão nova.
     Se trocar o arquivo do ícone algum dia, aumente o número em VERSAO_ICONE. */
  var VERSAO_ICONE = "7";
  Array.prototype.forEach.call(
    document.querySelectorAll("link[rel*='icon']"), function(l){ l.parentNode.removeChild(l); });

  [["icon","image/x-icon","favicon.ico"],
   ["shortcut icon","image/x-icon","favicon.ico"],
   ["icon","image/png","imagens/favicon.png"],
   ["apple-touch-icon","","apple-touch-icon.png"]].forEach(function(cfg){
    var l = document.createElement("link");
    l.rel = cfg[0];
    if (cfg[1]) l.type = cfg[1];
    l.href = cfg[2] + "?v=" + VERSAO_ICONE;
    document.head.appendChild(l);
  });
}

function montaCabecalho(){
  var atual = (location.pathname.split("/").pop() || "index.html");
  if (["patentes.html","publicacoes.html","midia.html","blog.html","ciencia.html"].indexOf(atual) >= 0) atual = "conteudo.html";
  if (typeof ARTIGOS !== "undefined" && ARTIGOS.some(function(a){ return (a.slug || slug(a.titulo)) + ".html" === atual; })) atual = "conteudo.html";
  if (["equipe.html","tecnologia.html"].indexOf(atual) >= 0) atual = "sobre.html";
  var itens = MENU.map(function(m){
    var sub = "";
    if (m.sub === "categorias"){
      sub = '<div class="drop">' + CATEGORIAS.map(function(c){
        return '<a href="portfolio.html?cat='+encodeURIComponent(c)+'">'+esc(c)+'</a>'; }).join("") + '</div>';
    } else if (m.sub){
      sub = '<div class="drop">' + m.sub.map(function(x){
        return '<a href="'+x.url+'">'+esc(x.rot)+'</a>'; }).join("") + '</div>';
    }
    var ativo = (m.url === atual || (m.sub && m.sub !== "categorias" && m.sub.some(function(x){ return x.url === atual; }))) ? " ativo" : "";
    return '<div class="item"><a class="'+ativo.trim()+'" href="'+m.url+'">'+esc(m.rot)+'</a>'+sub+'</div>';
  }).join("");

  document.body.insertAdjacentHTML("afterbegin",
    '<div class="nav"><div class="wrap">'+
      '<a class="brand" href="index.html">'+
        '<img class="marca-cheia" src="imagens/marca-horizontal.png" alt="Vert Genèse · Biorrefinaria Pelotense">'+
        '<img class="marca-sim" src="imagens/marca.png" alt="Vert Genèse">'+
        '<span class="txt"><span class="nome">VERT GENÈSE</span><span class="tag">Biorrefinaria Pelotense</span></span>'+
      '</a>'+
      '<button class="hamb" id="btn-menu" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu-principal">'+
        '<span></span><span></span><span></span></button>'+
      '<nav class="menu" id="menu-principal">'+itens+'</nav>'+
    '</div></div>');

  var barra = document.querySelector(".nav");
  var bt = document.getElementById("btn-menu");
  if (bt && barra){
    bt.addEventListener("click", function(){
      var ab = barra.classList.toggle("menu-aberto");
      bt.setAttribute("aria-expanded", ab ? "true" : "false");
      bt.setAttribute("aria-label", ab ? "Fechar menu" : "Abrir menu");
    });
    document.addEventListener("click", function(ev){
      if (barra.classList.contains("menu-aberto") && !barra.contains(ev.target)){
        barra.classList.remove("menu-aberto");
        bt.setAttribute("aria-expanded","false");
        bt.setAttribute("aria-label","Abrir menu");
      }
    });
  }

  if (window.matchMedia("(max-width:760px)").matches){
    Array.prototype.forEach.call(document.querySelectorAll("#menu-principal .item"), function(it){
      if (!it.querySelector(".drop")) return;
      it.querySelector("a").addEventListener("click", function(ev){
        if (!it.classList.contains("aberto")){ ev.preventDefault(); it.classList.add("aberto"); }
      });
    });
  }
}

function montaRodape(){
  var links = MENU.filter(function(m){ return m.rot !== "Home"; })
    .map(function(m){ return '<a href="'+m.url+'">'+esc(m.rot)+'</a>'; }).join("");
  var contato = '<a href="mailto:'+esc(CONTATO.email)+'">'+esc(CONTATO.email)+'</a>' +
    (CONTATO.whatsapp ? '<a href="https://wa.me/'+esc(CONTATO.whatsapp)+'" target="_blank" rel="noopener">WhatsApp</a>' : '') +
    (CONTATO.linkedin ? '<a href="'+esc(CONTATO.linkedin)+'" target="_blank" rel="noopener">LinkedIn</a>' : '') +
    (CONTATO.instagram ? '<a href="'+esc(CONTATO.instagram)+'" target="_blank" rel="noopener">Instagram</a>' : '') +
    (CONTATO.youtube ? '<a href="'+esc(CONTATO.youtube)+'" target="_blank" rel="noopener">YouTube</a>' : '') +
    '<p>'+esc(CONTATO.cidade)+'</p>';
  document.body.insertAdjacentHTML("beforeend",
    '<div class="rodape"><div class="wrap"><div class="cols">'+
      '<div><img src="imagens/marca-horizontal.png" alt=""><p>Materiais e processos a partir de biomassa residual da agroindústria.</p></div>'+
      '<div><h4>Navegação</h4>'+links+'</div>'+
      '<div><h4>Contato</h4>'+contato+'</div>'+
    '</div><div class="fim">Vert Genèse &middot; CNPJ '+esc(CONTATO.cnpj)+'</div></div></div>');
}

/* ---- listas reaproveitadas pelas páginas ---- */
function cardProduto(x){
  var cls = "foto" + (x.encaixe === "inteiro" ? " contem" : "");
  var foto = x.img ? '<div class="'+cls+'"><img src="'+esc(x.img)+'" alt="'+esc(x.nome)+'"></div>'
                   : '<div class="'+cls+'">'+ICONE_FIBRA+'</div>';
  return '<a class="prod-link" href="'+encodeURIComponent(slug(x.nome))+'.html">'+
    '<div class="prod">'+foto+'<div class="txt"><h3>'+esc(x.nome)+'</h3><p>'+esc(x.desc)+'</p>'+
    (x.estagio ? '<span class="selo">'+esc(x.estagio)+'</span>' : '')+'</div></div></a>';
}

function montaParceiros(){
  if (typeof PARCEIROS === "undefined") return;

  function comLink(p, dentro, classe){
    if (!p.site) return '<span class="'+classe+'">'+dentro+'</span>';
    return '<a class="'+classe+'" href="'+esc(p.site)+'" target="_blank" rel="noopener">'+dentro+'</a>';
  }

  var faixa = document.getElementById("faixa-parceiros");
  if (faixa){
    faixa.innerHTML = PARCEIROS.map(function(p){
      var img = '<img src="'+esc(p.logo)+'" alt="'+esc(p.nome)+'" title="'+esc(p.nome)+'" loading="lazy">';
      return comLink(p, img, "logo-parceiro");
    }).join("");
  }

  var el = document.getElementById("lista-parceiros");
  if (!el) return;
  el.innerHTML = PARCEIROS.map(function(p){
    var corpo = '<img src="'+esc(p.logo)+'" alt="'+esc(p.nome)+'" loading="lazy">'+
      '<figcaption><strong>'+esc(p.nome)+'</strong><span>'+esc(p.desc)+'</span></figcaption>';
    return '<figure class="parceiro">'+comLink(p, corpo, "parceiro-area")+'</figure>';
  }).join("");
}

/* ---------- blocos reaproveitados pelas páginas de conteúdo ---------- */

function dataBR(iso){
  var m = ["janeiro","fevereiro","março","abril","maio","junho",
           "julho","agosto","setembro","outubro","novembro","dezembro"];
  var p = String(iso).split("-");
  if (p.length !== 3) return iso;
  return Number(p[2]) + " de " + m[Number(p[1]) - 1] + " de " + p[0];
}

function slugArtigo(a){ return a.slug || slug(a.titulo); }

function montaPatentes(id){
  var el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = PATENTES.map(function(p){
    return '<li><span class="tag">'+esc(p.ano)+'</span><span class="t">'+esc(p.titulo)+'</span>'+
      '<span class="m">'+esc(p.numero)+(p.nota ? ' &middot; '+esc(p.nota) : '')+'</span></li>';
  }).join("");
}

function montaPublicacoes(id, limite){
  var el = document.getElementById(id);
  if (!el) return;
  var lista = limite ? PUBLICACOES.slice(0, limite) : PUBLICACOES;
  el.innerHTML = lista.map(function(a){
    var capa = a.img ? '<div class="capa"><img src="'+esc(a.img)+'" alt="" loading="lazy"></div>' : '';
    var corpo = '<div class="pt"><span class="tag">'+esc(a.ano)+'</span>'+
      '<span class="t">'+esc(a.titulo)+'</span>'+
      '<span class="m">'+esc(a.veiculo)+'</span></div>';
    return a.link
      ? '<a class="pub" href="'+esc(a.link)+'" target="_blank" rel="noopener">'+capa+corpo+'</a>'
      : '<div class="pub">'+capa+corpo+'</div>';
  }).join("");
}

function montaArtigos(id, idVazio, limite){
  var el = document.getElementById(id);
  if (!el) return;
  if (typeof ARTIGOS === "undefined" || !ARTIGOS.length){
    var v = document.getElementById(idVazio);
    if (v) v.hidden = false;
    return;
  }
  var lista = ARTIGOS.slice().sort(function(a,b){ return a.data < b.data ? 1 : -1; });
  if (limite) lista = lista.slice(0, limite);
  el.innerHTML = lista.map(function(a){
    var capa = a.img ? '<div class="acapa"><img src="'+esc(a.img)+'" alt="" loading="lazy"></div>' : '';
    return '<a class="artigo" href="'+encodeURIComponent(slugArtigo(a))+'.html">'+capa+
      '<div class="at"><span class="tag">'+esc(dataBR(a.data))+'</span>'+
      '<span class="t">'+esc(a.titulo)+'</span>'+
      '<span class="m">'+esc(a.resumo)+'</span>'+
      '<span class="ler">Ler o texto</span></div></a>';
  }).join("");
}

function corpoArtigo(texto){
  var blocos = String(texto || "").split("\n\n");
  var saida = "", lista = [];
  function fechaLista(){
    if (lista.length){ saida += '<ul class="aplic">'+lista.join("")+'</ul>'; lista = []; }
  }
  blocos.forEach(function(b){
    b = b.trim();
    if (!b) return;
    if (b.indexOf("### ") === 0){ fechaLista(); saida += '<h3>'+esc(b.slice(4))+'</h3>'; return; }
    if (b.indexOf("## ") === 0){ fechaLista(); saida += '<h2>'+esc(b.slice(3))+'</h2>'; return; }
    if (b.indexOf("- ") === 0){
      b.split("\n").forEach(function(li){ lista.push('<li>'+esc(li.replace(/^- /, ""))+'</li>'); });
      return;
    }
    fechaLista();
    saida += '<p>'+esc(b)+'</p>';
  });
  fechaLista();
  return saida;
}

/* ---------- vídeo do YouTube sem carregar nada antes do clique ---------- */
function montaVideo(){
  var cx = document.getElementById("video-institucional");
  if (!cx) return;
  var bt = cx.querySelector(".play");
  if (!bt) return;
  bt.addEventListener("click", function(){
    var id = cx.getAttribute("data-video");
    var titulo = cx.getAttribute("data-titulo") || "Vídeo";
    var f = document.createElement("iframe");
    f.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) +
            "?autoplay=1&rel=0&modestbranding=1&playsinline=1";
    f.title = titulo;
    f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    f.referrerPolicy = "strict-origin-when-cross-origin";
    f.setAttribute("allowfullscreen", "");
    cx.innerHTML = "";
    cx.appendChild(f);
    cx.classList.add("tocando");
  });
}

document.addEventListener("DOMContentLoaded", function(){
  ajustaFavicon();
  montaCabecalho();
  if (typeof montaPagina === "function") montaPagina();
  montaParceiros();
  montaVideo();
  montaRodape();
});
