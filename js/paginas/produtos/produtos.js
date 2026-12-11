// JAVASCRIPT DA PAGINA DE CADASTRO E CONSULTA DE PRODUTOS

// Mostra os produtos cadastrados.
function mostrarProdutosGerenciar() {
    var lista = document.getElementById("listaGerenciar");
    var produtos = pegarProdutos();

    lista.innerHTML = "";

    if (produtos.length == 0) {
        lista.textContent = "Nenhum produto cadastrado.";
        return;
    }

    for (var i = 0; i < produtos.length; i++) {
        var produto = produtos[i];

        var item = document.createElement("div");
        item.className = "item-lista";

        var imagem = document.createElement("img");
        imagem.src = produto.imagem;
        imagem.alt = "Imagem de " + produto.nome;
        configurarImagem(imagem);

        var informacoes = document.createElement("div");
        informacoes.className = "informacoes";

        var nome = document.createElement("h3");
        nome.textContent = produto.nome;

        var categoria = document.createElement("p");
        categoria.textContent = produto.categoria;

        var preco = document.createElement("p");
        preco.textContent = formatarPreco(produto.preco);

        var botaoRemover = document.createElement("button");
        botaoRemover.type = "button";
        botaoRemover.className = "botao-remover";
        botaoRemover.textContent = "Remover";
        adicionarEventoRemover(botaoRemover, produto.id);

        informacoes.appendChild(nome);
        informacoes.appendChild(categoria);
        informacoes.appendChild(preco);
        item.appendChild(imagem);
        item.appendChild(informacoes);
        item.appendChild(botaoRemover);
        lista.appendChild(item);
    }
}

// Liga o botao ao ID do produto correto.
function adicionarEventoRemover(botao, idProduto) {
    botao.addEventListener("click", function () {
        removerProduto(idProduto);
    });
}

// Remove somente o produto escolhido.
function removerProduto(id) {
    var resposta = confirm("Tem certeza que deseja remover este produto?");

    if (resposta == false) {
        return;
    }

    var produtos = pegarProdutos();
    var novaLista = [];

    for (var i = 0; i < produtos.length; i++) {
        if (produtos[i].id != id) {
            novaLista.push(produtos[i]);
        }
    }

    salvarProdutos(novaLista);
    mostrarProdutosGerenciar();
}

// Atualiza a previsualizacao da imagem.
function atualizarPrevia() {
    var caminho = document.getElementById("imagemProduto").value;
    var previa = document.getElementById("previaImagem");

    previa.src = caminho;
    previa.alt = "Previa da imagem do produto";
    configurarImagem(previa);
}

var campoImagem = document.getElementById("imagemProduto");
campoImagem.addEventListener("input", atualizarPrevia);
atualizarPrevia();

// Cadastra um novo produto.
var formularioProduto = document.getElementById("formProduto");

formularioProduto.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var nome = document.getElementById("nomeProduto").value.trim();
    var categoria = document.getElementById("categoriaProduto").value.trim();
    var descricao = document.getElementById("descricaoProduto").value.trim();
    var preco = Number(document.getElementById("precoProduto").value);
    var imagem = document.getElementById("imagemProduto").value.trim();
    var mensagem = document.getElementById("mensagemProduto");

    if (nome == "" || categoria == "" || descricao == "" || imagem == "") {
        mensagem.textContent = "Preencha todos os campos.";
        return;
    }

    if (isNaN(preco) || preco <= 0) {
        mensagem.textContent = "Digite um preco maior que zero.";
        return;
    }

    var produto = {
        id: new Date().getTime(),
        nome: nome,
        categoria: categoria,
        descricao: descricao,
        preco: preco,
        imagem: imagem
    };

    var produtos = pegarProdutos();
    produtos.push(produto);
    salvarProdutos(produtos);

    mensagem.textContent = "Produto cadastrado com sucesso!";
    formularioProduto.reset();
    document.getElementById("imagemProduto").value = "imagens/racao.svg";
    atualizarPrevia();
    mostrarProdutosGerenciar();
});

mostrarProdutosGerenciar();
