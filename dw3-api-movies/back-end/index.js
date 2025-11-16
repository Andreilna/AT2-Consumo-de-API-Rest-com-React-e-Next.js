import mongoose from "./config/db-connection.js";
import express from "express";
const app = express();

import movieRoutes from "./routes/movieRoutes.js";
import Movie from "./models/Movies.js";

// Configurações do Express
app.use(express.urlencoded({ extended: false }));
app.use(express.json());

// Configuração de CORS para permitir requisições do front-end
app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  next();
});

app.use("/", movieRoutes);

// Iniciando conexão com o banco de dados MongoDB
//mongoose.connect("mongodb://127.0.0.1:27017/dw3-atv-filmes");

// Rodando a API na porta 4000
const port = 4000;
app.listen(port, (error) => {
  if (error) {
    console.log(error);
  }
  console.log(`API rodando em http://localhost:${port}.`);
});
