// JAVASCRIPT DA PAGINA INICIAL

// Cria o cartao de cada produto.
function criarCartaoProduto(produto) {
    var cartao = document.createElement("div");
    cartao.className = "cartao-produto";

    var imagem = document.createElement("img");
    imagem.src = produto.imagem;
    imagem.alt = "Imagem de " + produto.nome;
    configurarImagem(imagem);

    var nome = document.createElement("h3");
    nome.textContent = produto.nome;

    var categoria = document.createElement("p");
    categoria.textContent = produto.categoria;

    var preco = document.createElement("p");
    preco.className = "preco";
    preco.textContent = formatarPreco(produto.preco);

    var link = document.createElement("a");
    link.className = "botao";
    link.href = "detalhe.html?id=" + produto.id;
    link.textContent = "Ver produto";

    cartao.appendChild(imagem);
    cartao.appendChild(nome);
    cartao.appendChild(categoria);
    cartao.appendChild(preco);
    cartao.appendChild(link);

    return cartao;
}

// Mostra todos os produtos cadastrados na pagina inicial.
function mostrarProdutosInicio() {
    var lista = document.getElementById("listaInicio");
    var produtos = pegarProdutos();

    lista.innerHTML = "";

    if (produtos.length == 0) {
        lista.textContent = "Nenhum produto cadastrado no momento.";
        return;
    }

    for (var i = 0; i < produtos.length; i++) {
        var cartao = criarCartaoProduto(produtos[i]);
        lista.appendChild(cartao);
    }
}

mostrarProdutosInicio();
