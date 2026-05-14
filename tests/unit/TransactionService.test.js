const TransactionService = require('../../src/services/TransactionService');

describe('TransactionService', () => {
  let transactionService;

  // Roda antes de cada teste, garantindo um estado limpo
  beforeEach(() => {
    transactionService = new TransactionService();
  });

  it('deve aprovar uma transação com saldo suficiente e categoria permitida', () => {
    // Arrange (Preparar)
    const card = {
      id: 1,
      isActive: true,
      limit: 1000,
      balance: 200, // Saldo já gasto
      allowedCategories: ['food', 'travel']
    };
    
    const transaction = {
      amount: 100,
      category: 'food'
    };

    // Act (Agir)
    const result = transactionService.authorize(card, transaction);

    // Assert (Verificar)
    expect(result.status).toBe('APPROVED');
    expect(result.amount).toBe(100);
    expect(card.balance).toBe(300); // 200 + 100
  });

  it('deve recusar a transação e lançar erro se o cartão estiver inativo', () => {
    const card = { isActive: false };
    const transaction = { amount: 100, category: 'food' };

    // Para testar erros (exceptions) no Jest, precisamos passar uma função
    expect(() => {
      transactionService.authorize(card, transaction);
    }).toThrow('Cartão inativo.');
  });

  it('deve recusar a transação por saldo insuficiente', () => {
    const card = {
      isActive: true,
      limit: 500,
      balance: 450, // Limite disponível = 50
      allowedCategories: ['food']
    };
    
    const transaction = {
      amount: 100, // Tentativa de gastar 100
      category: 'food'
    };

    expect(() => {
      transactionService.authorize(card, transaction);
    }).toThrow('Saldo insuficiente.');
  });

  it('deve recusar a transação por categoria não permitida', () => {
    const card = {
      isActive: true,
      limit: 1000,
      balance: 0,
      allowedCategories: ['gas'] // Só aceita combustível
    };
    
    const transaction = {
      amount: 100,
      category: 'food' // Tentou comprar comida
    };

    expect(() => {
      transactionService.authorize(card, transaction);
    }).toThrow('Categoria não permitida.');
  });
});
