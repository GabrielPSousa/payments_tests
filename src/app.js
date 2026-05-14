const express = require('express');
const TransactionService = require('./services/TransactionService');

const app = express();
app.use(express.json());

// Simulando um banco de dados em memória
const cardsDb = [
  {
    id: 1,
    isActive: true,
    limit: 1000,
    balance: 200,
    allowedCategories: ['food', 'travel']
  },
  {
    id: 2,
    isActive: false,
    limit: 500,
    balance: 0,
    allowedCategories: ['gas']
  }
];

const transactionService = new TransactionService();

app.post('/transactions', (req, res) => {
  const { cardId, amount, category } = req.body;

  const card = cardsDb.find(c => c.id === cardId);

  if (!card) {
    return res.status(404).json({ error: 'Cartão não encontrado.' });
  }

  try {
    const result = transactionService.authorize(card, { amount, category });
    return res.status(201).json(result);
  } catch (error) {
    return res.status(400).json({ error: error.message });
  }
});

module.exports = app;
