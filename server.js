
const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "db_retro_games"
});

db.connect((erro) => {
    if (erro) {
        console.error("Erro ao conectar o MySQL:", erro);
    } else {
        console.log("Conectado ao BD com sucesso!");
    }
});

// LISTAR JOGOS (GET)
const mostrarJogos = (req, res) => {
    const sql = "SELECT id, nome, autor, genero, imagem_url, preco FROM jogos";

    db.query(sql, (erro, resultados) => {
        if (erro) {
            return res.status(500).send("Erro ao consultar o BD");
        }

        res.send(resultados);
    });
};

// CADASTRAR JOGO (POST)
const novoJogos = (req, res) => {
    const { nome, autor, genero, imagem_url, preco } = req.body;

    if (nome && autor && genero && imagem_url && preco !== undefined && preco !== null) {
        const sql = "INSERT INTO jogos (nome, autor, genero, imagem_url, preco) VALUES (?, ?, ?, ?, ?)";

        const valores = [nome, autor, genero, imagem_url, preco];

        db.query(sql, valores, (erro, resultado) => {
            if (erro) {
                return res.status(500).send("Erro ao inserir jogo");
            }

            res.send("Jogo cadastrado com sucesso");
        });

    } else {
        res.status(400).send("Erro: Preencha todos os campos");
    }
};

// ATUALIZAR JOGO (PUT)
const atualizarJogo = (req, res) => {
    const { id } = req.params;
    const { nome, autor, genero, imagem_url, preco } = req.body;

    if (nome && autor && genero && imagem_url && preco !== undefined && preco !== null) {

        const sql = "UPDATE jogos SET nome = ?, autor = ?, genero = ?, imagem_url = ?, preco = ? WHERE id = ?";

        const valores = [nome, autor, genero, imagem_url, preco, id];

        db.query(sql, valores, (erro, resultado) => {
            if (erro) {
                return res.status(500).send("Erro ao atualizar jogo");
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).send("Jogo não encontrado");
            }

            res.send("Jogo atualizado com sucesso");
        });

    } else {
        res.status(400).send("Erro: Preencha todos os campos");
    }
};

// DELETAR JOGO (DELETE)
const deletarJogo = (req, res) => {
    const { id } = req.params;

    const sql = "DELETE FROM jogos WHERE id = ?";

    db.query(sql, [id], (erro, resultado) => {
        if (erro) {
            return res.status(500).send("Erro ao deletar jogo");
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).send("Jogo não encontrado");
        }

        res.send("Jogo deletado com sucesso");
    });
};

// CONFIGURAÇÕES DO SERVIDOR
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const porta = 3000;

// ROTAS
app.get("/listar", mostrarJogos);
app.post("/cadastrar", novoJogos);
app.put("/atualizar/:id", atualizarJogo);
app.delete("/deletar/:id", deletarJogo);

// INICIAR SERVIDOR
app.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`);
});
