const request = require('supertest');
const app = require('../../src/app');

describe('API Transactions (Integração)', () => {
  it('deve retornar 201 e aprovar uma transação válida', async () => {
    const response = await request(app)
      .post('/transactions')
      .send({
        cardId: 1,
        amount: 100,
        category: 'food'
      });

    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('status', 'APPROVED');
    expect(response.body).toHaveProperty('transactionId');
  });

  it('deve retornar 400 se o saldo for insuficiente', async () => {
    const response = await request(app)
      .post('/transactions')
      .send({
        cardId: 1,
        amount: 2000, // Passa muito do limite
        category: 'food'
      });

    expect(response.status).toBe(400);
    expect(response.body).toHaveProperty('error', 'Saldo insuficiente.');
  });

  it('deve retornar 404 se o cartão não existir', async () => {
    const response = await request(app)
      .post('/transactions')
      .send({
        cardId: 999,
        amount: 50,
        category: 'food'
      });

    expect(response.status).toBe(404);
    expect(response.body).toHaveProperty('error', 'Cartão não encontrado.');
  });
});
