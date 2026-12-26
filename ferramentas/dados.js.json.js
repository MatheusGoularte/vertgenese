const fs=require("fs");
const src=fs.readFileSync(__dirname+"/../dados.js","utf8");
const d=new Function(src+"\n;return {PRODUTOS,EQUIPE,MIDIA,PUBLICACOES,PATENTES,CONTATO,PARCEIROS,CATEGORIAS,ARTIGOS};")();
function slug(t){return String(t).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase()
  .replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"");}
d.PRODUTOS=d.PRODUTOS.map(p=>({...p, slug:slug(p.nome)}));
d.ARTIGOS=(d.ARTIGOS||[]).map(a=>({...a, slug:a.slug||slug(a.titulo)}));
process.stdout.write(JSON.stringify(d,null,1));
