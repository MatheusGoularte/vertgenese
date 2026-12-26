/* ═══════════════════════════════════════════════════════════════════
   CONTEÚDO EDITÁVEL - MEXA SÓ AQUI DENTRO
   Para adicionar item novo: copie uma linha inteira { ... }, cole
   embaixo e troque o texto. Não apague as vírgulas nem as chaves.
   Campo "img" é opcional: pode ser link de imagem ou arquivo local
   (ex.: "imagens/materia1.jpg"). Deixe "" para card só de texto.
   ═══════════════════════════════════════════════════════════════════ */

const PUBLICACOES = [
  { titulo:"Alkaline residues from the Kraft process in agricultural chains: an integrative narrative review with conceptual flow and industrial implementation considerations",
    veiculo:"Chemical Engineering Journal: Green and Sustainable", ano:"2026",
    img:"imagens/publicacoes/cej-green-sustainable.jpg",
    link:"https://www.sciencedirect.com/science/article/pii/S3051003126001072" },

  { titulo:"Pyrolysis of rice husk for the production of bioactive compounds with potential in green chemistry and sustainable agriculture",
    veiculo:"Molecules, v. 30, p. 2754", ano:"2025",
    img:"imagens/publicacoes/molecules-casca-arroz.jpg",
    link:"https://www.mdpi.com/1420-3049/30/13/2754" },
];

const PATENTES = [
  { titulo:"Processo universal integrado de biorrefinaria de biomassas lignocelulósicas para obtenção sequencial de hemiceluloses/gomas, sílica, lignina e celulose em sistema de ciclo fechado e baixo efluente",
    numero:"BR 10 2026 018935-9", ano:"2026",
    nota:"Depósito em 29/07/2026" },

  { titulo:"Obtenção de grafeno e óxido de grafeno a partir de alcatrão",
    numero:"BR 10 2025 003813-7", ano:"2025",
    nota:"Depósito em 26/02/2025" },

  { titulo:"Enraizador e fortificante sustentável de líquido pirolenhoso para estímulo radicular eficiente e fortificação de planta",
    numero:"BR 10 2024 023791", ano:"2024",
    nota:"Depósito em 14/11/2024" },
];

const PRODUTOS = [
  // categoria: use um dos nomes de CATEGORIAS lá embaixo
  // estagio: "Bancada", "Demonstrador" ou "Piloto"
  // img: opcional - ex.: "imagens/mfc-arroz.jpg"
  // detalhe: texto da página interna do produto (pode ter vários parágrafos)
  // aplicacoes: lista de usos. Deixe [] se não quiser mostrar.
  { nome:"MFC de casca de arroz branqueada", categoria:"Celulose microfibrilada", estagio:"Bancada",
    desc:"Fibra de alta alvura para aplicações onde a cor do material final importa.", img:"imagens/embalagem-mfc-arroz-branqueada.jpg", encaixe:"inteiro",
    detalhe:"Celulose microfibrilada obtida de casca de arroz submetida a branqueamento antes da desfibrilação mecânica. A remoção da lignina residual eleva a alvura e reduz o escurecimento térmico durante a secagem, o que interessa quando o material entra em produto de cor clara ou translúcido.\n\nA suspensão é produzida em moinho de discos, com número de passes ajustável conforme o grau de fibrilação desejado.",
    aplicacoes:["Reforço em filmes e revestimentos claros","Aditivo em formulações de base aquosa","Filmes de cor clara"] },

  { nome:"MFC de casca de arroz não branqueada", categoria:"Celulose microfibrilada", estagio:"Bancada",
    desc:"Rota sem branqueamento, menor custo e menor carga química de processo.", img:"imagens/embalagem-mfc-arroz-nao-branqueada.jpg", encaixe:"inteiro",
    detalhe:"Versão obtida sem etapa de branqueamento. Mantém lignina e sílica da casca, o que reduz custo e consumo de insumos e pode ser vantajoso quando a cor do produto final não é restrição.\n\nA presença de lignina tende a favorecer comportamento hidrofóbico e resistência térmica em relação à fibra branqueada.",
    aplicacoes:["Filmes técnicos","Compósitos de base vegetal","Aplicações onde a cor não é restrição"] },

  { nome:"MFC de casca de soja", categoria:"Celulose microfibrilada", estagio:"Bancada",
    desc:"Aproveitamento de resíduo abundante do esmagamento de soja.", img:"imagens/embalagem-mfc-casca-soja.jpg", encaixe:"inteiro",
    detalhe:"A casca de soja é gerada em grande volume nas esmagadoras e hoje segue majoritariamente para ração. Por ter teor celulósico relevante e baixa dureza, é uma das biomassas mais favoráveis à desfibrilação mecânica direta.",
    aplicacoes:["Reforço em papel e cartão","Espessante e estabilizante","Matriz para filmes"] },

  { nome:"MFC de papelão reciclado", categoria:"Celulose microfibrilada", estagio:"Bancada",
    desc:"Repolpação de aparas de papelão ondulado como fonte de fibra.", img:"imagens/embalagem-mfc-papelao.jpg", encaixe:"inteiro",
    detalhe:"Uso de aparas de papelão ondulado como matéria-prima fibrosa. A fibra reciclada já passou por processos anteriores e apresenta menor comprimento, o que muda o comportamento na desfibrilação e no produto final.",
    aplicacoes:["Reforço em embalagem reciclada","Redução de fibra virgem em formulações"] },

  { nome:"MFC de vagem de soja branqueada", categoria:"Celulose microfibrilada", estagio:"Bancada",
    desc:"Suspensão de alta alvura obtida da vagem de soja branqueada.", img:"imagens/embalagem-mfc-vagem-soja-branqueada.jpg", encaixe:"inteiro",
    detalhe:"Celulose microfibrilada obtida da vagem de soja previamente branqueada. A remoção de lignina e extrativos eleva a alvura da suspensão e favorece a homogeneidade da fibrilação.\n\nA vagem é a estrutura que envolve o grão e é separada no beneficiamento, com grande volume disponível e baixo valor de destinação.",
    aplicacoes:["Filmes finos de base celulósica","Reforço em formulações claras","Revestimentos"] },

  { nome:"MFC de vagem de soja não branqueada", categoria:"Celulose microfibrilada", estagio:"Bancada",
    desc:"Rota direta, sem branqueamento, mantendo lignina e extrativos.", img:"imagens/embalagem-mfc-vagem-soja-nao-branqueada.jpg", encaixe:"inteiro",
    detalhe:"Celulose microfibrilada obtida da vagem de soja sem etapa de branqueamento. Mantém lignina e extrativos, o que reduz custo e consumo de insumos e tende a favorecer estabilidade frente à fotodegradação.\n\nA suspensão apresenta coloração castanha, característica da biomassa de origem, e é indicada quando a cor do produto final não é restrição. A vagem é separada no beneficiamento do grão e hoje tem destinação de baixo valor.",
    aplicacoes:["Compósitos de base vegetal","Filmes técnicos","Aplicações onde a cor não é restrição"] },

  { nome:"Filmes finos de celulose microfibrilada", categoria:"Filmes", estagio:"Bancada",
    desc:"Filmes autossustentados obtidos por filtração a vácuo das suspensões de MFC.", img:"imagens/filme-arroz-branqueada.jpg",
    detalhe:"Filmes finos formados a partir das suspensões de celulose microfibrilada por filtração a vácuo, em gramatura controlada. A composição química da biomassa de origem e a condição de branqueamento controlam a cor, a superfície e o desempenho do filme.\n\nProduzidos a partir de casca de arroz e de vagem de soja, nas condições branqueada e não branqueada, e avaliados quanto a reologia da suspensão, teor de sólidos, propriedades mecânicas, molhabilidade, absorção de água e comportamento frente à radiação ultravioleta.",
    aplicacoes:["Embalagem de base celulósica","Substituição de filmes de origem fóssil","Revestimentos e camadas de barreira"] },

  { nome:"Revestimento anticorrosivo para metais", categoria:"Revestimentos", estagio:"Bancada",
    desc:"Película de origem vegetal que protege superfícies metálicas contra corrosão.", img:"imagens/revestimento-anticorrosivo.jpg",
    detalhe:"Revestimento desenvolvido a partir de frações obtidas na pirólise de biomassa, aplicado sobre superfície metálica para retardar o processo corrosivo. A formulação é de base vegetal e aproveita uma corrente que costuma ser descartada na carbonização.\n\nO desempenho é acompanhado por ensaios eletroquímicos e de exposição, avaliando aderência, integridade e aspecto da película ao longo do tempo.",
    aplicacoes:["Proteção de peças e estruturas metálicas","Primer de base vegetal","Acabamento protetor em ambiente agressivo"] },

  { nome:"Tinta preta de alcatrão de madeira", categoria:"Revestimentos", estagio:"Bancada",
    desc:"Ebanização da madeira com tinta natural obtida do alcatrão da pirólise.", img:"imagens/tinta-alcatrao.jpg",
    detalhe:"Tinta de base vegetal com pigmentação própria, obtida do alcatrão gerado na pirólise da madeira. Dispensa pigmento sintético e dá destino a uma fração normalmente descartada no processo de carbonização.\n\nAplicada sobre a madeira, promove ebanização: a superfície ganha o tom preto profundo das madeiras nobres escuras, mantendo o desenho dos anéis de crescimento visível sob a película. Aplicada e avaliada em pinus e em eucalipto.",
    aplicacoes:["Ebanização de madeiras claras","Acabamento de peças e mobiliário","Proteção de superfície","Substituição de tintas de base fóssil"] },

  { nome:"Revestimento de MFC para frutas", categoria:"Revestimentos", estagio:"Bancada",
    desc:"Película aplicada na superfície da fruta para prolongar a vida pós-colheita.", img:"imagens/revestimento-frutas.jpg",
    detalhe:"Revestimento de base celulósica aplicado na superfície da fruta, formando barreira que reduz a perda de água e a troca gasosa, retardando a senescência e estendendo a vida pós-colheita.\n\nAplicável por imersão ou aspersão, com formulação ajustável por espécie de fruta.\n\nNa comparação, a fruta da esquerda ficou sem revestimento e apresentou apodrecimento visível em poucos dias. A da direita, com o revestimento aplicado, manteve a qualidade por mais tempo.",
    aplicacoes:["Prolongamento de vida útil pós-colheita","Redução de perdas no transporte e no varejo"] },

  { nome:"Celulose da casca de arroz", categoria:"Frações da biomassa", estagio:"Bancada",
    desc:"Fração celulósica isolada, insumo para fibra, filme e derivados.", img:"imagens/embalagem-celulose-arroz.jpg", encaixe:"inteiro",
    detalhe:"Fração celulósica isolada por rota de fracionamento da casca de arroz, servindo de insumo para as demais linhas da empresa e para derivados de celulose.",
    aplicacoes:["Insumo para produção de MFC","Base para derivados celulósicos"] },

  { nome:"Sílica da casca de arroz", categoria:"Frações da biomassa", estagio:"Bancada",
    desc:"Sílica obtida da fração mineral, com aplicação em cargas e adsorventes.", img:"imagens/embalagem-silica.jpg", encaixe:"inteiro",
    detalhe:"A casca de arroz é uma das biomassas com maior teor de sílica. A fração mineral pode ser recuperada com elevada área superficial, o que interessa a mercados de carga mineral, adsorventes e materiais cimentícios.",
    aplicacoes:["Carga mineral","Adsorventes","Adição em materiais cimentícios"] },

  { nome:"Açúcares de baixa massa molecular", categoria:"Frações da biomassa", estagio:"Bancada",
    desc:"Monossacarídeos e oligossacarídeos recuperados do fracionamento da biomassa.",
    img:"imagens/embalagem-acucares.jpg", encaixe:"inteiro",
    detalhe:"Fração de açúcares de baixa massa molecular, monossacarídeos e oligossacarídeos, recuperada no fracionamento da biomassa lignocelulósica. Sai do mesmo processo que gera a celulose, a lignina e a sílica, em rota de biorrefinaria, e por isso não concorre com o uso alimentar do grão.\n\nÉ a fração que interessa a quem precisa de substrato fermentável de origem renovável ou de açúcares funcionais para formulação.",
    aplicacoes:["Substrato para fermentação","Oligossacarídeos para formulação","Insumo de base renovável para química verde"] },

  { nome:"Lignina da casca de arroz", categoria:"Frações da biomassa", estagio:"Bancada",
    desc:"Lignina técnica isolada, matéria-prima para resinas, dispersantes e revestimentos.",
    img:"imagens/embalagem-lignina.jpg", encaixe:"inteiro",
    detalhe:"Lignina recuperada do licor de fracionamento. É a fração aromática da biomassa e a de maior valor potencial, com uso em resinas, dispersantes, antioxidantes e revestimentos.",
    aplicacoes:["Resinas e adesivos","Dispersantes","Revestimentos funcionais"] },
];

// Ordem dos filtros na página. Para criar categoria nova, acrescente aqui
// e use o mesmo nome no campo "categoria" do produto.
const CATEGORIAS = ["Celulose microfibrilada","Filmes","Revestimentos","Frações da biomassa"];

const MIDIA = [
  // Ainda sem matérias. Enquanto esta lista estiver vazia, remova a linha
  // { rot:"Mídia", url:"midia.html" }, da lista MENU em site.js.
];

const EQUIPE = [
  // foto: opcional - caminho do arquivo, com a extensão exata. Vazio = card com as iniciais.
  // formacao: opcional - some do card se ficar vazia.
  { nome:"Matheus Goularte", cargo:"Presidência · Pesquisa, Desenvolvimento e Inovação",
    formacao:"Engenheiro industrial madeireiro · Mestre em Ciência e Engenharia de Materiais · Tecnólogo em Análise e Desenvolvimento de Sistemas",
    resumo:"Responsável técnico pelos projetos de inovação de produto e de processo, da concepção do projeto à entrega ao cliente.",
    foto:"imagens/matheus.jpeg", linkedin:"" },

  { nome:"Ávila Ferreira", cargo:"Vice-presidência",
    formacao:"Engenheira industrial madeireira · Mestranda em Ciência e Engenharia de Materiais",
    resumo:"Responde pelo desenvolvimento dos materiais e pela definição das rotas técnicas adotadas em cada projeto.",
    foto:"imagens/avila.jpeg", linkedin:"" },

  { nome:"Wesley Pires", cargo:"Líder de Produção",
    formacao:"",
    resumo:"Conduz a produção dos materiais em bancada e o escalonamento dos processos.",
    foto:"imagens/wesley.jpeg", linkedin:"" },

  { nome:"Júlia Prates", cargo:"Líder de Sustentabilidade e Meio Ambiente",
    formacao:"Engenheira ambiental e sanitária · Mestranda em Ciência e Engenharia de Materiais",
    resumo:"Responsável pelas frentes ambientais e pela avaliação de impacto das rotas desenvolvidas.",
    foto:"imagens/julia.jpeg", linkedin:"" },

  { nome:"Antônio Motta", cargo:"Líder de Operação",
    formacao:"",
    resumo:"Responsável pela operação e pela rotina técnica dos projetos em andamento.",
    foto:"imagens/antonio.jpeg", linkedin:"" },
];

// Parceiros do ecossistema. Para acrescentar, copie uma linha e troque o texto.
// logo: caminho do arquivo em imagens/parceiros/
const PARCEIROS = [
  { nome:"UFPel", desc:"Universidade Federal de Pelotas", logo:"imagens/parceiros/ufpel.png" },
  { nome:"InovAgro · EMBRAPII", desc:"Unidade EMBRAPII de tecnologias para agricultura", logo:"imagens/parceiros/embrapii-inovagro.png", site:"https://wp.ufpel.edu.br/embrapii/" },
  { nome:"LABPMAT", desc:"Laboratório de Polímeros e Materiais Lignocelulósicos", logo:"imagens/parceiros/labpmat.png", site:"https://www.instagram.com/laboratoriopmat/" },
  { nome:"Ciência da Madeira", desc:"Grupo de pesquisa em ciência e tecnologia da madeira", logo:"imagens/parceiros/ciencia-madeira.png", site:"https://www.instagram.com/cienciadamadeira_ufpel/" },
  { nome:"GNanoAgro", desc:"Grupo de nanotecnologia agroflorestal da UFPR", logo:"imagens/parceiros/gnanoagro.png", site:"https://www.instagram.com/gnanoagro.ufpr/" },
  { nome:"MAI/DAI · CNPq", desc:"Mestrado e Doutorado Acadêmico para Inovação", logo:"imagens/parceiros/mai-dai.png" },
];

const ARTIGOS = [
  // Nenhum texto publicado ainda. Para publicar, acrescente um item assim:
  //
  // { titulo:"Título do texto",
  //   slug:"endereco-curto",              // vira endereco-curto.html
  //   data:"2026-12-26",                  // AAAA-MM-DD
  //   resumo:"Uma ou duas frases, aparecem na lista e ao compartilhar o link.",
  //   img:"imagens/alguma-foto.jpg",
  //   corpo:`Texto corrido.
  //
  // ## Subtítulo
  //
  // Outro parágrafo. "### " vira sub-subtítulo e "- " vira item de lista.` },
  //
  // Depois rode: python3 ferramentas/cartoes.py && python3 ferramentas/gerar_produtos.py && ./bump.sh
];

const CONTATO = {
  email:"vertgenese@gmail.com",
  whatsapp:"",                        // vazio = o link de WhatsApp não aparece
  cidade:"Pelotas, Rio Grande do Sul",
  cnpj:"53.927.908/0001-01",
  linkedin:"https://www.linkedin.com/company/vert-genese",
  instagram:"https://www.instagram.com/vertgenese/",
};

/* ═══════════ FIM DO CONTEÚDO EDITÁVEL ═══════════ */
