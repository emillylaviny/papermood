const produtos = [
  {
    id: 1,
    nome: "Caderno A5",
    preco: 24.90,
    categoria: "cadernos",
    emoji: "📓",
    procurado: 1,                       // quanto menor, mais procurado
    descricao: "Caderno para anotações, estudos e planejamento. Capa ilustrada e folhas pautadas.",
    caracteristicas: ["Tamanho: A5", "Quantidade: 80 folhas", "Encadernação: espiral", "Cores: rosa, lilás e azul"],
    cores: ["#F4B6CE", "#CDB8EE", "#B8D4F4"]
  },
  {
    id: 2,
    nome: "Kit marca-texto",
    preco: 18.00,
    categoria: "canetas",
    emoji: "🖍️",
    procurado: 2,
    descricao: "Kit de marca-textos em tons pastel para destacar suas anotações.",
    caracteristicas: ["Quantidade: 6 unidades", "Ponta: chanfrada", "Cores: tons pastel"],
    cores: ["#F4B6CE", "#CDB8EE", "#FFF0A8"]
  },
  {
    id: 3,
    nome: "Planner semanal",
    preco: 32.90,
    categoria: "planners",
    emoji: "🗓️",
    procurado: 3,
    descricao: "Planner para organizar a semana com espaço para metas, tarefas e lembretes.",
    caracteristicas: ["Tamanho: A5", "Quantidade: 52 folhas", "Encadernação: wire-o", "Cores: rosa e lilás"],
    cores: ["#F4B6CE", "#CDB8EE"]
  },
  {
    id: 4,
    nome: "Adesivos decorativos",
    preco: 12.00,
    categoria: "adesivos",
    emoji: "⭐",
    procurado: 4,
    descricao: "Cartela de adesivos para decorar cadernos, planners e agendas.",
    caracteristicas: ["Quantidade: 40 adesivos", "Material: vinil", "Modelos variados"],
    cores: ["#F4B6CE", "#CDB8EE"]
  },
  {
    id: 5,
    nome: "Caneta gel (kit)",
    preco: 15.90,
    categoria: "canetas",
    emoji: "🖊️",
    procurado: 5,
    descricao: "Kit de canetas gel com escrita macia e secagem rápida.",
    caracteristicas: ["Quantidade: 8 unidades", "Ponta: 0,5 mm", "Cores: variadas"],
    cores: ["#F4B6CE", "#CDB8EE", "#B8D4F4"]
  },
  {
    id: 6,
    nome: "Bloco de notas",
    preco: 11.90,
    categoria: "cadernos",
    emoji: "📝",
    procurado: 6,
    descricao: "Bloco de notas pequeno, ótimo para lembretes e listas rápidas.",
    caracteristicas: ["Tamanho: 10 x 15 cm", "Quantidade: 50 folhas", "Cores: rosa e lilás"],
    cores: ["#F4B6CE", "#CDB8EE"]
  }
];

/* Cor de fundo de cada categoria (só para a "imagem" ilustrativa) */
const coresCategoria = {
  cadernos: "#F4B6CE",
  canetas: "#CDB8EE",
  planners: "#FBD9E6",
  adesivos: "#E3D6F6"
};


/* Transforma 24.9 em "R$ 24,90" */
function formatarPreco(valor) {
  return "R$ " + valor.toFixed(2).replace(".", ",");
}

function pegarParametro(nome) {
  return new URLSearchParams(window.location.search).get(nome);
}

/* Monta o HTML de um cartão de produto.
   O botão "Ver detalhes" leva para produto.html?id=NUMERO */
function criarCartaoProduto(produto) {
  return `
    <div class="cartao-produto">
      <div class="imagem" style="background:${coresCategoria[produto.categoria]}">${produto.emoji}</div>
      <h3>${produto.nome}</h3>
      <p class="preco">${formatarPreco(produto.preco)}</p>
      <a class="botao-contorno" href="produto.html?id=${produto.id}">Ver detalhes</a>
    </div>
  `;
}

function lerCarrinho() {
  return Number(localStorage.getItem("carrinho")) || 0;
}

function atualizarCarrinho() {
  const botao = document.getElementById("contador-carrinho");
  botao.textContent = "Carrinho (" + lerCarrinho() + ")";
}

function adicionarAoCarrinho(quantidade) {
  localStorage.setItem("carrinho", lerCarrinho() + quantidade);
  atualizarCarrinho();
}

atualizarCarrinho(); // roda ao abrir qualquer página


document.getElementById("form-busca").addEventListener("submit", function (evento) {
  evento.preventDefault(); // impede a página de recarregar sozinha
  const texto = document.getElementById("campo-busca").value.trim();
  window.location.href = "catalogo.html?busca=" + encodeURIComponent(texto);
});


/* -----------------------------------------------------
   5. PÁGINA INICIAL: mostra os "mais procurados"
   ----------------------------------------------------- */
const areaMaisProcurados = document.getElementById("mais-procurados");

if (areaMaisProcurados) {
  // Ordena pelo campo "procurado" e pega os 4 primeiros
  const maisProcurados = [...produtos]
    .sort((a, b) => a.procurado - b.procurado)
    .slice(0, 4);

  areaMaisProcurados.innerHTML = maisProcurados.map(criarCartaoProduto).join("");
}


/* -----------------------------------------------------
   6. PÁGINA DO CATÁLOGO: filtros, ordenação e busca
   ----------------------------------------------------- */
const areaProdutos = document.getElementById("lista-produtos");

if (areaProdutos) {
  const caixasCategoria = document.querySelectorAll('input[name="categoria"]');
  const caixasPreco = document.querySelectorAll('input[name="preco"]');
  const seletorOrdem = document.getElementById("ordenar");
  const botaoLimpar = document.getElementById("limpar-filtros");
  const textoBusca = (pegarParametro("busca") || "").toLowerCase();

  // Se veio ?categoria=... na URL, já deixa essa caixa marcada
  const categoriaDaUrl = pegarParametro("categoria");
  caixasCategoria.forEach(function (caixa) {
    if (caixa.value === categoriaDaUrl) caixa.checked = true;
  });

  if (pegarParametro("ordem")) seletorOrdem.value = pegarParametro("ordem");

  // Se veio uma busca, mostra o texto no campo
  document.getElementById("campo-busca").value = pegarParametro("busca") || "";

  /* Verifica se um preço está dentro de uma faixa marcada */
  function precoNaFaixa(preco, faixa) {
    if (faixa === "ate20") return preco <= 20;
    if (faixa === "20a40") return preco > 20 && preco <= 40;
    if (faixa === "acima40") return preco > 40;
  }

  /* Filtra, ordena e desenha a lista. Roda sempre que algo muda. */
  function mostrarProdutos() {
    // Pega o valor das caixas marcadas
    const categorias = [...caixasCategoria].filter(c => c.checked).map(c => c.value);
    const faixas = [...caixasPreco].filter(c => c.checked).map(c => c.value);

    // Filtra: só fica o produto que passa em TODAS as regras
    let lista = produtos.filter(function (p) {
      const passaCategoria = categorias.length === 0 || categorias.includes(p.categoria);
      const passaPreco = faixas.length === 0 || faixas.some(f => precoNaFaixa(p.preco, f));
      const passaBusca = p.nome.toLowerCase().includes(textoBusca);
      return passaCategoria && passaPreco && passaBusca;
    });

    // Ordena conforme a opção escolhida
    const ordem = seletorOrdem.value;
    if (ordem === "procurados") lista.sort((a, b) => a.procurado - b.procurado);
    if (ordem === "menor") lista.sort((a, b) => a.preco - b.preco);
    if (ordem === "maior") lista.sort((a, b) => b.preco - a.preco);

    // Desenha na tela (ou avisa que não achou nada)
    if (lista.length === 0) {
      areaProdutos.innerHTML = '<p class="vazio">Nenhum produto encontrado. Tente limpar os filtros.</p>';
    } else {
      areaProdutos.innerHTML = lista.map(criarCartaoProduto).join("");
    }
  }

  // Sempre que o usuário mexer em um filtro ou na ordenação, atualiza
  caixasCategoria.forEach(c => c.addEventListener("change", mostrarProdutos));
  caixasPreco.forEach(c => c.addEventListener("change", mostrarProdutos));
  seletorOrdem.addEventListener("change", mostrarProdutos);

  // Botão "Limpar filtros": desmarca tudo e volta à ordem padrão
  botaoLimpar.addEventListener("click", function () {
    caixasCategoria.forEach(c => c.checked = false);
    caixasPreco.forEach(c => c.checked = false);
    seletorOrdem.value = "procurados";
    mostrarProdutos();
  });

  mostrarProdutos(); // primeira exibição ao abrir a página
}


/* -----------------------------------------------------
   7. PÁGINA DE DETALHE: mostra o produto escolhido
   ----------------------------------------------------- */
const areaProduto = document.getElementById("produto");

if (areaProduto) {
  // Descobre qual produto abrir pelo ?id= da URL (padrão: 1)
  const id = Number(pegarParametro("id")) || 1;
  const produto = produtos.find(p => p.id === id) || produtos[0];

  // Preenche os textos da página com os dados do produto
  document.title = produto.nome + " | Paper Mood";
  document.getElementById("trilha-produto").innerHTML =
    '<a href="index.html">Início</a> &gt; <a href="catalogo.html">Papelaria</a> &gt; ' +
    '<a href="catalogo.html?categoria=' + produto.categoria + '">' + produto.categoria + '</a> &gt; ' + produto.nome;

  document.getElementById("produto-nome").textContent = produto.nome;
  document.getElementById("produto-preco").textContent = formatarPreco(produto.preco);
  document.getElementById("produto-descricao").textContent = produto.descricao;

  // Lista de características: cria um <li> para cada item
  document.getElementById("produto-caracteristicas").innerHTML =
    produto.caracteristicas.map(item => "<li>" + item + "</li>").join("");

  // Imagem grande e miniaturas (aqui são só emojis)
  const fundo = coresCategoria[produto.categoria];
  document.getElementById("imagem-grande").style.background = fundo;
  document.getElementById("imagem-grande").textContent = produto.emoji;
  document.querySelectorAll(".miniaturas .imagem").forEach(function (mini) {
    mini.style.background = fundo;
    mini.textContent = produto.emoji;
  });

  // Bolinhas de cor: a primeira já vem selecionada
  const areaCores = document.getElementById("cores");
  areaCores.innerHTML = produto.cores.map(function (cor, indice) {
    const classe = indice === 0 ? "bolinha selecionada" : "bolinha";
    return '<div class="' + classe + '" style="background:' + cor + '"></div>';
  }).join("");

  // Clicar em uma bolinha move a seleção para ela
  areaCores.querySelectorAll(".bolinha").forEach(function (bolinha) {
    bolinha.addEventListener("click", function () {
      areaCores.querySelectorAll(".bolinha").forEach(b => b.classList.remove("selecionada"));
      bolinha.classList.add("selecionada");
    });
  });

  // Contador de quantidade (mínimo 1)
  let quantidade = 1;
  const textoQuantidade = document.getElementById("quantidade");

  document.getElementById("mais").addEventListener("click", function () {
    quantidade++;
    textoQuantidade.textContent = quantidade;
  });

  document.getElementById("menos").addEventListener("click", function () {
    if (quantidade > 1) quantidade--;
    textoQuantidade.textContent = quantidade;
  });

  // Botão "Adicionar ao carrinho"
  document.getElementById("adicionar").addEventListener("click", function () {
    adicionarAoCarrinho(quantidade);
    const mensagem = document.getElementById("mensagem");
    mensagem.textContent = quantidade + " item(ns) de " + produto.nome + " adicionado(s) ao carrinho!";
    mensagem.hidden = false;
  });
}