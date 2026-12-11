// JAVASCRIPT DA PAGINA DE CADASTRO E ACESSO

// Cadastro de um novo usuario.
var formularioCadastro = document.getElementById("formCadastro");

formularioCadastro.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var nome = document.getElementById("nomeCadastro").value.trim();
    var email = document.getElementById("emailCadastro").value.trim().toLowerCase();
    var mensagem = document.getElementById("mensagemCadastro");

    if (nome == "" || email == "") {
        mensagem.textContent = "Preencha o nome e o e-mail.";
        return;
    }

    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        mensagem.textContent = "Digite um e-mail valido.";
        return;
    }

    var usuarios = pegarUsuarios();

    for (var i = 0; i < usuarios.length; i++) {
        if (usuarios[i].email == email) {
            mensagem.textContent = "Este e-mail ja esta cadastrado.";
            return;
        }
    }

    var usuario = {
        nome: nome,
        email: email
    };

    usuarios.push(usuario);
    salvarUsuarios(usuarios);

    mensagem.textContent = "Cadastro realizado com sucesso!";
    formularioCadastro.reset();
});

// Acesso demonstrativo do usuario.
var formularioLogin = document.getElementById("formLogin");

formularioLogin.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var email = document.getElementById("emailLogin").value.trim().toLowerCase();
    var senha = document.getElementById("senhaLogin").value;
    var mensagem = document.getElementById("mensagemLogin");

    if (email == "" || senha == "") {
        mensagem.textContent = "Preencha o e-mail e a senha.";
        return;
    }

    var usuarios = pegarUsuarios();
    var usuarioEncontrado = null;

    for (var i = 0; i < usuarios.length; i++) {
        if (usuarios[i].email == email) {
            usuarioEncontrado = usuarios[i];
        }
    }

    if (usuarioEncontrado == null) {
        mensagem.textContent = "E-mail nao cadastrado.";
        return;
    }

    if (senha != senhaDemonstracao) {
        mensagem.textContent = "Senha incorreta.";
        return;
    }

    localStorage.setItem(chaveUsuarioLogado, JSON.stringify(usuarioEncontrado));
    mensagem.textContent = "Acesso realizado com sucesso!";
    mostrarUsuarioLogado();
    formularioLogin.reset();
});

// Mostra o nome do usuario conectado.
function mostrarUsuarioLogado() {
    var areaUsuario = document.getElementById("usuarioLogado");
    var botaoSair = document.getElementById("btnSair");
    var dados = localStorage.getItem(chaveUsuarioLogado);

    if (dados != null) {
        var usuario = JSON.parse(dados);
        areaUsuario.textContent = "Usuario conectado: " + usuario.nome;
        botaoSair.style.display = "inline-block";
    } else {
        areaUsuario.textContent = "Nenhum usuario conectado.";
        botaoSair.style.display = "none";
    }
}

// Encerra o acesso demonstrativo.
var botaoSair = document.getElementById("btnSair");

botaoSair.addEventListener("click", function () {
    localStorage.removeItem(chaveUsuarioLogado);
    document.getElementById("mensagemLogin").textContent = "Voce saiu da conta.";
    mostrarUsuarioLogado();
});

mostrarUsuarioLogado();
