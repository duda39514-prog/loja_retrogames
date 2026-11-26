
const API_URL = "http://localhost:3000";

const btnCadastrar = document.getElementById('btnCadastrar');
const btnCancelar = document.getElementById('btnCancelar');
const modal = document.getElementById('modalCadastro');
const form = document.getElementById('formJogos');
const lista = document.getElementById('listaJogos');
const mensagemVazia = document.getElementById('MensagemVazia');

let idEditando = null;

// Abrir modal
btnCadastrar.addEventListener("click", () => {
    idEditando = null;
    form.reset();
    modal.showModal();
});

// Fechar modal
btnCancelar.addEventListener("click", () => {
    modal.close();
});

// Limpar formulário ao fechar modal
modal.addEventListener("close", () => {
    idEditando = null;
    form.reset();
});

// Carregar informações do BD (GET)
async function carregarJogos() {
    try {
        const resposta = await fetch(API_URL + '/listar');
        
        if (!resposta.ok) {
            throw new Error("Erro ao buscar jogos");
        }

        const jogos = await resposta.json();

        lista.innerHTML = "";

        if (jogos.length === 0) {
            mensagemVazia.hidden = false;
            lista.appendChild(mensagemVazia);
            return;
        }

        mensagemVazia.hidden = true;

        // Renderizar os jogos
        jogos.forEach(jogo => {
            criarCard(
                jogo.nome,
                jogo.autor,
                jogo.genero,
                jogo.imagem_url,
                jogo.preco,
                jogo.id
            );
        });

    } catch (erro) {
        console.error("Erro ao carregar jogos:", erro);
        alert("Não foi possível conectar ao servidor");
    }
}

// Cadastrar ou atualizar jogo
form.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    if (idEditando !== null) {
        await atualizarJogo(idEditando);
    } else {
        await cadastrarJogo();
    }
});

// Cadastrar jogo (POST)
async function cadastrarJogo() {
    const novoJogo = {
        nome: document.getElementById("nome").value.trim(),
        autor: document.getElementById("autor").value.trim(),
        genero: document.getElementById("genero").value.trim(),
        imagem_url: document.getElementById("imagem").value.trim(),
        preco: Number(document.getElementById("preco").value)
    };

    try {
        const resposta = await fetch(API_URL + '/cadastrar', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(novoJogo)
        });

        if (resposta.ok) {
            modal.close();
            carregarJogos();
        } else {
            alert("Erro ao cadastrar jogo. Verifique o banco de dados.");
        }

    } catch (erro) {
        console.error("Erro na requisição:", erro);
        alert("Erro de conexão com o servidor");
    }
}

// Atualizar jogo (PUT)
async function atualizarJogo(id) {
    const jogoAtualizado = {
        nome: document.getElementById("nome").value.trim(),
        autor: document.getElementById("autor").value.trim(),
        genero: document.getElementById("genero").value.trim(),
        imagem_url: document.getElementById("imagem").value.trim(),
        preco: Number(document.getElementById("preco").value)
    };

    try {
        const resposta = await fetch(API_URL + '/atualizar/' + id, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(jogoAtualizado)
        });

        if (resposta.ok) {
            modal.close();
            carregarJogos();
        } else {
            alert("Erro ao atualizar jogo. Verifique o banco de dados.");
        }

    } catch (erro) {
        console.error("Erro na requisição:", erro);
        alert("Erro de conexão com o servidor");
    }
}

// Deletar jogo (DELETE)
async function deletarJogo(id) {
    try {
        const resposta = await fetch(API_URL + "/deletar/" + id, {
            method: "DELETE"
        });

        if (resposta.ok) {
            carregarJogos();
        } else {
            alert("Erro ao excluir jogo.");
        }

    } catch (erro) {
        console.error("Erro na requisição:", erro);
        alert("Erro de conexão com o servidor");
    }
}

// Criar card de cada jogo
function criarCard(nome, autor, genero, imagem, preco, id) {

    const card = document.createElement("article");
    card.classList.add("card-disco");

    // Capa do jogo
    const capa = document.createElement("div");
    capa.classList.add("capa");

    const imagemCapa = document.createElement("img");
    imagemCapa.src = imagem;
    imagemCapa.alt = "Capa do jogo " + nome;

    capa.appendChild(imagemCapa);

    // Informações do jogo
    const info = document.createElement("div");
    info.classList.add("info-disco");

    const titulo = document.createElement("h3");
    titulo.textContent = nome;

    const nomeAutor = document.createElement("p");
    nomeAutor.textContent = "Autor: " + autor;

    const nomeGenero = document.createElement("p");
    nomeGenero.textContent = "Gênero: " + genero;

    const valor = document.createElement("strong");
    valor.classList.add("preco");

    valor.textContent = Number(preco).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

    // Ações do card
    const acoesCard = document.createElement("div");
    acoesCard.classList.add("acoes-card");

    // Botão editar
    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.classList.add("btn-editar");
    btnEditar.textContent = "Editar";

    btnEditar.addEventListener("click", () => {
        idEditando = id;

        document.getElementById("nome").value = nome;
        document.getElementById("autor").value = autor;
        document.getElementById("genero").value = genero;
        document.getElementById("imagem").value = imagem;
        document.getElementById("preco").value = preco;

        modal.showModal();
    });

    // Botão excluir
    const btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.classList.add("btn-excluir");
    btnExcluir.textContent = "Excluir";

    btnExcluir.addEventListener("click", () => {
        if (confirm("Tem certeza que deseja excluir este jogo?")) {
            deletarJogo(id);
        }
    });

    acoesCard.append(btnEditar, btnExcluir);

    info.append(titulo, nomeAutor, nomeGenero, valor, acoesCard);
    card.append(capa, info);

    lista.appendChild(card);
}

// Inicializar página
carregarJogos();
