const express = require('express');
const app = express();
const path = require('path');

app.set('view engine', 'ejs');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

// Rota Home
app.get('/', (req, res) => res.render('index'));

// Rotas Livros (Entidade Principal)
app.get('/livros', (req, res) => res.render('lista_livros'));
app.get('/livros/cadastro', (req, res) => res.render('cadastro_livros'));
app.get('/livros/detalhe/:id', (req, res) => res.render('detalhe_livros'));

// Rotas Autores (Entidade Relacionada)
app.get('/autores', (req, res) => res.render('lista_autores'));
app.get('/autores/cadastro', (req, res) => res.render('cadastro_autores'));
app.get('/autores/detalhe/:id', (req, res) => res.render('detalhes_autores'));

// Rota de Confirmação
app.post('/confirmacao', (req, res) => res.render('cadastrook'));

app.listen(3000, () => console.log("Servidor em http://localhost:3000"));