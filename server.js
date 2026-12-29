const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 COLOQUE A SUA STRING DE CONEXÃO DO MONGODB AQUI!
const MONGODB_URI = 'mongodb://ednildows_db_user:<db_password>@ac-cvrrbxg-shard-00-00.qn0mv4h.mongodb.net:27017,ac-cvrrbxg-shard-00-01.qn0mv4h.mongodb.net:27017,ac-cvrrbxg-shard-00-02.qn0mv4h.mongodb.net:27017/?ssl=true&replicaSet=atlas-yof9hq-shard-0&authSource=admin';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Conectado ao MongoDB!'))
  .catch((erro) => console.error('❌ Erro ao conectar:', erro));

// 📄 SCHEMA GENÉRICO
const ItemSchema = new mongoose.Schema({
  id: String,
  empresaId: String,
  unidadeId: String,
  setorId: String,
  responsavelId: String,
  colaboradorId: String,
  vitimaId: String,
  nome: String,
  razaoSocial: String,
  nomeFantasia: String,
  cnpj: String,
  endereco: String,
  telefone: String,
  email: String,
  descricao: String,
  observacao: String,
  perigo: String,
  probabilidade: String,
  severidade: String,
  nivelRisco: String,
  gravidade: String,
  acao: String,
  prazo: String,
  data: String,
  dataEntrega: String,
  validade: String,
  cargaHoraria: String,
  numero: String,
  situacao: String,
  status: String,
  funcao: String,
  cpf: String,
  role: String,
  tipo: String
});

// 📌 ROTAS DA API

// GET — Listar todos
app.get('/api/:resource', async (req, res) => {
  try {
    const Modelo = mongoose.model(req.params.resource, ItemSchema, req.params.resource);
    const dados = await Modelo.find();
    res.json(dados);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

// POST — Criar novo
app.post('/api/:resource', async (req, res) => {
  try {
    const Modelo = mongoose.model(req.params.resource, ItemSchema, req.params.resource);
    const novo = new Modelo({ id: Date.now().toString(), ...req.body });
    await novo.save();
    res.json(novo);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

// PATCH — Atualizar
app.patch('/api/:resource/:id', async (req, res) => {
  try {
    const Modelo = mongoose.model(req.params.resource, ItemSchema, req.params.resource);
    const atualizado = await Modelo.findOneAndUpdate(
      { id: req.params.id },
      req.body,
      { new: true }
    );
    res.json(atualizado);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

// DELETE — Excluir
app.delete('/api/:resource/:id', async (req, res) => {
  try {
    const Modelo = mongoose.model(req.params.resource, ItemSchema, req.params.resource);
    await Modelo.findOneAndDelete({ id: req.params.id });
    res.json({ ok: true });
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

const PORT = process.env.PORT || 3001;

app.listen(PORT, () => {
  console.log(`🚀 API rodando na porta ${PORT}`);
});
