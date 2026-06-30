require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((erro) => {
  if (erro) {
    console.error("Erro ao conectar ao banco:", erro);
    return;
  }

  console.log("Banco conectado com sucesso!");
});

db.connect((erro) => {
  if (erro) {
    console.error("Erro ao conectar ao banco:", erro);
    return;
  }

  console.log("Banco conectado com sucesso!");

  db.query("SELECT DATABASE() AS banco, @@hostname AS host", (err, result) => {
    if (err) {
      console.log(err);
      return;
    }

    console.log(result);
  });
});

// =======================
// CADASTRO
// =======================

app.post("/cadastro", (req, res) => {
  console.log("Recebi um cadastro:", req.body);
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({
      erro: "Preencha todos os campos.",
    });
  }

  const verifica = "SELECT * FROM usuarios WHERE email = ?";

  db.query(verifica, [email], (erro, resultado) => {
    if (erro) {
      return res.status(500).json({
        erro: "Erro no servidor.",
      });
    }

    if (resultado.length > 0) {
      return res.status(400).json({
        erro: "Este e-mail já está cadastrado.",
      });
    }

    const sql =
      "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)";

    db.query(sql, [nome, email, senha], (erro) => {
      if (erro) {
        console.log(erro);

        return res.status(500).json({
          erro: "Erro ao cadastrar usuário.",
        });
      }

      res.status(201).json({
        mensagem: "Cadastro realizado com sucesso!",
      });
    });
  });
});

// =======================
// LOGIN
// =======================

app.post("/login", (req, res) => {
  const { email, senha } = req.body;

  if (!email || !senha) {
    return res.status(400).json({
      erro: "Preencha todos os campos.",
    });
  }

  const sql =
    "SELECT * FROM usuarios WHERE email = ? AND senha = ?";

  db.query(sql, [email, senha], (erro, resultado) => {
    if (erro) {
      return res.status(500).json({
        erro: "Erro no servidor.",
      });
    }

    if (resultado.length === 0) {
      return res.status(401).json({
        erro: "E-mail ou senha inválidos.",
      });
    }

    res.status(200).json({
      mensagem: "Login realizado com sucesso!",
      usuario: {
        id: resultado[0].id,
        nome: resultado[0].nome,
        email: resultado[0].email,
      },
    });
  });
});

// =======================
// SERVIDOR
// =======================

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});