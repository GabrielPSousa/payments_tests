# Corporate Expenses API - Test Driven Project

![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white)

Um projeto prático desenvolvido com o objetivo de demonstrar habilidades em **Testes Automatizados** no ecossistema Node.js. 

O domínio escolhido para este projeto simula a **gestão e autorização de gastos de cartões corporativos**, aplicando regras de negócios reais (como limite, saldo e restrição de categorias de compra).

## 🎯 Objetivo

Demonstrar a aplicação de boas práticas de teste de software:
- **Testes de Unidade**: Foco em isolar as regras de negócios da aplicação (`TransactionService`).
- **Testes de Integração**: Validação de endpoints da API utilizando `Supertest`, simulando o ciclo completo da requisição até a resposta.
- **Cobertura de Código (Coverage)**: Garantir que 100% dos fluxos críticos foram testados.

## 🛠 Arquitetura de Testes

*   **Jest**: Utilizado como Test Runner e biblioteca de asserção principal.
*   **Supertest**: Utilizado para testar as rotas do Express sem a necessidade de expor portas de rede reais.

### Cenários Testados
**Regras de Negócio (Unidade)**
- ✅ Autorização bem sucedida de compras (saldo e categoria válidos).
- ❌ Recusa de compra em cartões inativos.
- ❌ Recusa de compra por saldo insuficiente (cálculo de Limite - Saldo Gasto).
- ❌ Recusa de compra por MCC/Categoria não permitida pelo cartão.

**Endpoints (Integração)**
- ✅ `POST /transactions` - Status 201 (Created) para sucessos.
- ❌ `POST /transactions` - Status 400 (Bad Request) para violação de regras de negócio.
- ❌ `POST /transactions` - Status 404 (Not Found) se o cartão fornecido não for localizado.

## 🚀 Como Rodar o Projeto e os Testes

1. Clone o repositório:
```bash
git clone https://github.com/GabrielPSousa/payments_tests.git
```

2. Instale as dependências:
```bash
npm install
```

3. Para rodar a suíte de testes:
```bash
npm test
```

4. Para rodar os testes e gerar o relatório de cobertura (Coverage Report):
```bash
npm run test:coverage
```

## 📊 Relatório de Coverage

O projeto atinge **100% de cobertura** de código, o que significa que todas as linhas de lógica de negócios e rotas foram tocadas durante a execução dos testes.

---
*Este projeto foi construído como forma de estudo e preparação para desafios técnicos na área de engenharia de software voltada a pagamentos corporativos.*
