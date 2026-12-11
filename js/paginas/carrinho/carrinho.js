// JAVASCRIPT DA PAGINA DO CARRINHO

// Mostra os produtos do carrinho e calcula os valores.
function mostrarCarrinho() {
    var lista = document.getElementById("listaCarrinho");
    var carrinho = pegarCarrinho();
    var totalUnidades = 0;
    var valorTotal = 0;

    lista.innerHTML = "";

    if (carrinho.length == 0) {
        lista.textContent = "Seu carrinho esta vazio.";
    }

    for (var i = 0; i < carrinho.length; i++) {
        var itemCarrinho = carrinho[i];
        var subtotal = itemCarrinho.preco * itemCarrinho.quantidade;

        totalUnidades = totalUnidades + itemCarrinho.quantidade;
        valorTotal = valorTotal + subtotal;

        var item = document.createElement("div");
        item.className = "item-lista";

        var imagem = document.createElement("img");
        imagem.src = itemCarrinho.imagem;
        imagem.alt = "Imagem de " + itemCarrinho.nome;
        configurarImagem(imagem);

        var informacoes = document.createElement("div");
        informacoes.className = "informacoes";

        var nome = document.createElement("h3");
        nome.textContent = itemCarrinho.nome;

        var preco = document.createElement("p");
        preco.textContent = formatarPreco(itemCarrinho.preco) + " por unidade";

        var quantidade = document.createElement("p");
        quantidade.textContent = "Quantidade: " + itemCarrinho.quantidade;

        var valorSubtotal = document.createElement("p");
        valorSubtotal.textContent = "Subtotal: " + formatarPreco(subtotal);

        var botaoRemover = document.createElement("button");
        botaoRemover.type = "button";
        botaoRemover.className = "botao-remover";
        botaoRemover.textContent = "Remover";
        adicionarEventoRemover(botaoRemover, itemCarrinho.produtoId);

        informacoes.appendChild(nome);
        informacoes.appendChild(preco);
        informacoes.appendChild(quantidade);
        informacoes.appendChild(valorSubtotal);
        informacoes.appendChild(botaoRemover);

        item.appendChild(imagem);
        item.appendChild(informacoes);
        lista.appendChild(item);
    }

    document.getElementById("totalUnidades").textContent = totalUnidades;
    document.getElementById("valorTotal").textContent = formatarPreco(valorTotal);
}

// Liga o botao ao ID correto do produto.
function adicionarEventoRemover(botao, idProduto) {
    botao.addEventListener("click", function () {
        removerDoCarrinho(idProduto);
    });
}

// Remove um produto especifico do carrinho.
function removerDoCarrinho(id) {
    var carrinho = pegarCarrinho();
    var novaLista = [];

    for (var i = 0; i < carrinho.length; i++) {
        if (carrinho[i].produtoId != id) {
            novaLista.push(carrinho[i]);
        }
    }

    salvarCarrinho(novaLista);
    mostrarCarrinho();
}

mostrarCarrinho();
