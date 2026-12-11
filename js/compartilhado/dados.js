// FUNCOES QUE SAO USADAS EM MAIS DE UMA PAGINA

// Senha fixa para o acesso demonstrativo.
var senhaDemonstracao = "teste123";

// Nomes usados para guardar os dados no navegador.
var chaveUsuarios = "petshop_usuarios";
var chaveProdutos = "petshop_produtos";
var chaveCarrinho = "petshop_carrinho";
var chaveUsuarioLogado = "petshop_usuario_logado";

// Busca os usuarios salvos.
function pegarUsuarios() {
    var dados = localStorage.getItem(chaveUsuarios);

    if (dados == null) {
        return [];
    }

    return JSON.parse(dados);
}

// Busca os produtos salvos.
function pegarProdutos() {
    var dados = localStorage.getItem(chaveProdutos);

    if (dados == null) {
        return [];
    }

    return JSON.parse(dados);
}

// Busca os itens do carrinho.
function pegarCarrinho() {
    var dados = localStorage.getItem(chaveCarrinho);

    if (dados == null) {
        return [];
    }

    return JSON.parse(dados);
}

// Salva os usuarios.
function salvarUsuarios(usuarios) {
    localStorage.setItem(chaveUsuarios, JSON.stringify(usuarios));
}

// Salva os produtos.
function salvarProdutos(produtos) {
    localStorage.setItem(chaveProdutos, JSON.stringify(produtos));
}

// Salva o carrinho.
function salvarCarrinho(carrinho) {
    localStorage.setItem(chaveCarrinho, JSON.stringify(carrinho));
}

// Mostra o preco no formato usado no Brasil.
function formatarPreco(valor) {
    return "R$ " + Number(valor).toFixed(2).replace(".", ",");
}

// Mostra uma imagem padrao quando o caminho da imagem esta errado.
function configurarImagem(imagem) {
    imagem.onerror = function () {
        imagem.onerror = null;
        imagem.src = "imagens/sem-imagem.svg";
    };
}
