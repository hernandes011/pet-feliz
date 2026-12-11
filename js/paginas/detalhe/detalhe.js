// JAVASCRIPT DA PAGINA DE DETALHE DO PRODUTO

// Procura o produto escolhido e mostra seus dados.
function mostrarDetalhe() {
    var area = document.getElementById("detalheProduto");
    var idProduto = window.location.search.replace("?id=", "");
    var produtos = pegarProdutos();
    var produtoEncontrado = null;

    for (var i = 0; i < produtos.length; i++) {
        if (produtos[i].id == idProduto) {
            produtoEncontrado = produtos[i];
        }
    }

    area.innerHTML = "";

    if (produtoEncontrado == null) {
        area.textContent = "Produto nao encontrado. Volte para a pagina inicial.";
        return;
    }

    var imagem = document.createElement("img");
    imagem.src = produtoEncontrado.imagem;
    imagem.alt = "Imagem de " + produtoEncontrado.nome;
    configurarImagem(imagem);

    var informacoes = document.createElement("div");
    informacoes.className = "informacoes";

    var categoria = document.createElement("p");
    categoria.className = "etiqueta";
    categoria.textContent = produtoEncontrado.categoria;

    var nome = document.createElement("h1");
    nome.textContent = produtoEncontrado.nome;

    var descricao = document.createElement("p");
    descricao.textContent = produtoEncontrado.descricao;

    var preco = document.createElement("p");
    preco.className = "preco";
    preco.textContent = formatarPreco(produtoEncontrado.preco);

    var labelQuantidade = document.createElement("label");
    labelQuantidade.textContent = "Quantidade";
    labelQuantidade.setAttribute("for", "quantidadeProduto");

    var quantidade = document.createElement("input");
    quantidade.type = "number";
    quantidade.id = "quantidadeProduto";
    quantidade.min = "1";
    quantidade.step = "1";
    quantidade.value = "1";

    var botaoComprar = document.createElement("button");
    botaoComprar.type = "button";
    botaoComprar.textContent = "Comprar";
    botaoComprar.addEventListener("click", function () {
        comprarProduto(produtoEncontrado, quantidade.value);
    });

    informacoes.appendChild(categoria);
    informacoes.appendChild(nome);
    informacoes.appendChild(descricao);
    informacoes.appendChild(preco);
    informacoes.appendChild(labelQuantidade);
    informacoes.appendChild(quantidade);
    informacoes.appendChild(document.createElement("br"));
    informacoes.appendChild(botaoComprar);

    area.appendChild(imagem);
    area.appendChild(informacoes);
}

// Adiciona o produto ao carrinho.
function comprarProduto(produto, quantidadeInformada) {
    var quantidade = Number(quantidadeInformada);
    var mensagem = document.getElementById("mensagemCompra");
    var linkCarrinho = document.getElementById("linkCarrinho");

    if (isNaN(quantidade) || quantidade <= 0 || quantidade % 1 != 0) {
        mensagem.textContent = "Digite uma quantidade inteira maior que zero.";
        linkCarrinho.style.display = "none";
        return;
    }

    var carrinho = pegarCarrinho();
    var encontrou = false;

    for (var i = 0; i < carrinho.length; i++) {
        if (carrinho[i].produtoId == produto.id) {
            carrinho[i].quantidade = carrinho[i].quantidade + quantidade;
            encontrou = true;
        }
    }

    if (encontrou == false) {
        var item = {
            produtoId: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            quantidade: quantidade,
            imagem: produto.imagem
        };

        carrinho.push(item);
    }

    salvarCarrinho(carrinho);
    mensagem.textContent = "Produto adicionado ao carrinho com sucesso!";
    linkCarrinho.style.display = "inline";
}

mostrarDetalhe();
