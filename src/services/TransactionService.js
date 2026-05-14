class TransactionService {
  constructor() {}

  authorize(card, transaction) {
    if (!card.isActive) {
      throw new Error('Cartão inativo.');
    }

    const availableLimit = card.limit - card.balance;
    if (transaction.amount > availableLimit) {
      throw new Error('Saldo insuficiente.');
    }

    if (!card.allowedCategories.includes(transaction.category)) {
      throw new Error('Categoria não permitida.');
    }

    // Atualiza o saldo (gasto) do cartão (simulação)
    card.balance += transaction.amount;

    return {
      status: 'APPROVED',
      transactionId: Math.random().toString(36).substring(2, 10),
      amount: transaction.amount,
      newBalance: card.balance
    };
  }
}

module.exports = TransactionService;
