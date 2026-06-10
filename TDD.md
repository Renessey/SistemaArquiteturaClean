# 🧪 TDD - Test Driven Development

## Metodologia TDD

> "Escrever testes **antes** do código de produção"

### Red → Green → Refactor

```
1. RED   : Escrever teste que falha
2. GREEN : Escrever código mínimo para passar
3. REFACTOR : Melhorar sem quebrar testes
```

---

## Exemplo: Teste de Criação de Produto

### 1️⃣ RED - Escrever o Teste Primeiro

```javascript
// tests/product.test.js
describe('Product Creation', () => {
  test('should create a product with valid data', () => {
    const product = new Product(
      '1',
      'Notebook',
      'Notebook 15 polegadas',
      10,
      2500
    );

    // ✅ Esperamos que o produto seja válido
    expect(product.isValid()).toBe(true);
    expect(product.name).toBe('Notebook');
    expect(product.quantity).toBe(10);
    expect(product.price).toBe(2500);
  });
});
```

**Neste ponto, o teste FALHA** ❌ (RED)

### 2️⃣ GREEN - Escrever Código Mínimo

```javascript
// src/domain/Product.js
export class Product {
  constructor(id, name, description, quantity, price) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.quantity = quantity;
    this.price = price;
  }

  isValid() {
    return (
      this.name &&
      this.name.length > 0 &&
      this.quantity >= 0 &&
      this.price > 0
    );
  }
}
```

**Agora o teste PASSA** ✅ (GREEN)

### 3️⃣ REFACTOR - Melhorar o Código

```javascript
// Adicionar validações mais rigorosas
export class Product {
  constructor(id, name, description, quantity, price, createdAt = new Date()) {
    if (!id) throw new Error('ID é obrigatório');
    if (!name || name.trim().length === 0) {
      throw new Error('Nome é obrigatório');
    }

    this.id = id;
    this.name = name.trim();
    this.description = description;
    this.quantity = quantity;
    this.price = price;
    this.createdAt = createdAt;
  }

  isValid() {
    return (
      this.name &&
      this.name.length > 0 &&
      this.quantity >= 0 &&
      this.price > 0
    );
  }
}
```

**Testes continuam passando** ✅

---

## Exemplo: Ajuste de Estoque

### 1️⃣ RED - Teste de Aumento

```javascript
test('should increase stock correctly', () => {
  const product = new Product('1', 'Notebook', 'Desc', 10, 2500);

  product.increaseStock(5);

  expect(product.quantity).toBe(15);
});
```

**FALHA** ❌ - O método não existe

### 2️⃣ GREEN - Implementar Método

```javascript
export class Product {
  // ... constructor ...

  increaseStock(amount) {
    if (amount < 0) {
      throw new Error('Quantidade deve ser positiva');
    }
    this.quantity += amount;
  }
}
```

**PASSA** ✅

### 3️⃣ REFACTOR - Melhorar

```javascript
export class Product {
  // ... existente ...

  increaseStock(amount) {
    if (amount < 0) {
      throw new Error('Quantidade deve ser positiva');
    }
    if (!Number.isInteger(amount)) {
      throw new Error('Quantidade deve ser um número inteiro');
    }
    this.quantity += amount;
  }

  decreaseStock(amount) {
    if (amount > this.quantity) {
      throw new Error('Quantidade insuficiente em estoque');
    }
    if (amount < 0) {
      throw new Error('Quantidade deve ser positiva');
    }
    this.quantity -= amount;
  }
}
```

---

## Testes do Use Case

### 1️⃣ RED - Teste de Validação

```javascript
test('should validate required fields', () => {
  const mockRepository = {
    save: jest.fn()
  };

  const useCase = new CreateProductUseCase(mockRepository);

  // Nome vazio deve falhar
  expect(() =>
    useCase.execute({ name: '', price: 100, quantity: 10 })
  ).rejects.toThrow('Nome do produto é obrigatório');

  // Preço inválido deve falhar
  expect(() =>
    useCase.execute({ name: 'Notebook', price: -100, quantity: 10 })
  ).rejects.toThrow('Preço deve ser maior que zero');

  // Quantidade negativa deve falhar
  expect(() =>
    useCase.execute({ name: 'Notebook', price: 2500, quantity: -5 })
  ).rejects.toThrow('Quantidade não pode ser negativa');
});
```

**FALHA** ❌

### 2️⃣ GREEN - Implementar Validações

```javascript
export class CreateProductUseCase {
  constructor(repository) {
    this.repository = repository;
  }

  async execute(input) {
    // Validações
    if (!input.name || input.name.trim().length === 0) {
      throw new Error('Nome do produto é obrigatório');
    }
    if (input.price <= 0) {
      throw new Error('Preço deve ser maior que zero');
    }
    if (input.quantity < 0) {
      throw new Error('Quantidade não pode ser negativa');
    }

    const product = ProductBuilder.builder()
      .withId(uuidv4())
      .withName(input.name.trim())
      .withDescription(input.description || '')
      .withQuantity(input.quantity)
      .withPrice(parseFloat(input.price))
      .build();

    return this.repository.save(product);
  }
}
```

**PASSA** ✅

---

## Teste com Mock de Repository

```javascript
test('should save product through repository', async () => {
  // Arrange - Preparar dados e mocks
  const mockProduct = {
    id: '123',
    name: 'Notebook',
    quantity: 10,
    price: 2500
  };

  const mockRepository = {
    save: jest.fn().mockResolvedValue(mockProduct)
  };

  const useCase = new CreateProductUseCase(mockRepository);

  // Act - Executar ação
  const result = await useCase.execute({
    name: 'Notebook',
    description: 'Notebook 15 polegadas',
    quantity: 10,
    price: 2500
  });

  // Assert - Verificar resultado
  expect(mockRepository.save).toHaveBeenCalled();
  expect(result.name).toBe('Notebook');
  expect(result.quantity).toBe(10);
});
```

---

## Testes de Comportamento (BDD)

### Gherkin - Linguagem Natural

```gherkin
# features/products.feature
Cenário: Criar um novo produto com sucesso
  Dado que tenho um formulário de criação
  Quando preencherei o nome "Notebook", preço 2500 e quantidade 10
  Então o produto deve ser criado com sucesso
  E o produto deve ter um ID único

Cenário: Validar nome obrigatório
  Dado que tenho um formulário de criação
  Quando preencherei o nome vazio
  Então devo receber um erro "Nome do produto é obrigatório"

Cenário: Aumentar estoque com sucesso
  Dado que existe um produto "Notebook" com quantidade 10
  Quando aumentar o estoque em 5 unidades
  Então a quantidade deve ser 15
```

---

## Cobertura de Testes

### Executar com Cobertura

```bash
npm run backend:test -- --coverage
```

Resultado esperado:

```
File           | % Stmts | % Branch | % Funcs | % Lines
---------------|---------|----------|---------|--------
domain/        | 90.5    | 85.3     | 95.2    | 92.1
application/   | 88.2    | 80.1     | 90.5    | 89.3
infrastructure | 75.3    | 70.2     | 80.1    | 76.5
presentation/  | 82.5    | 75.3     | 85.2    | 83.1
---------------|---------|----------|---------|--------
Total          | 84.1    | 78.2     | 87.8    | 85.3
```

---

## Tipos de Testes

### 1. Testes Unitários
- Testam função/método isolado
- Sem dependências externas
- Rápidos

```javascript
test('should validate product', () => {
  const product = new Product('1', 'Notebook', 'Desc', 10, 2500);
  expect(product.isValid()).toBe(true);
});
```

### 2. Testes de Integração
- Testam múltiplos componentes juntos
- Com dependências reais
- Mais lentos

```javascript
test('should save and retrieve product', async () => {
  const repository = new SQLiteProductRepository();
  const product = new Product('1', 'Notebook', 'Desc', 10, 2500);

  await repository.save(product);
  const retrieved = await repository.findById('1');

  expect(retrieved.name).toBe('Notebook');
});
```

### 3. Testes E2E (End-to-End)
- Testam aplicação toda
- Via browser ou API
- Muito lentos

```bash
# Exemplo com Cypress
cy.visit('http://localhost:5173')
cy.get('input[name="name"]').type('Notebook')
cy.get('button').click()
cy.contains('Produto criado com sucesso')
```

---

## Boas Práticas

### ✅ Bom

```javascript
// Teste bem estruturado
test('should create product with valid data', async () => {
  // Arrange
  const input = { name: 'Notebook', price: 2500, quantity: 10 };
  const mockRepository = { save: jest.fn().mockResolvedValue({}) };
  const useCase = new CreateProductUseCase(mockRepository);

  // Act
  const result = await useCase.execute(input);

  // Assert
  expect(mockRepository.save).toHaveBeenCalled();
  expect(result).toBeDefined();
});
```

### ❌ Ruim

```javascript
// Teste vago e acoplado
test('test', () => {
  const x = new CreateProductUseCase(null);
  try {
    x.execute(null);
  } catch (e) {
    // OK
  }
});
```

---

## Princípios AAA

**Arrange** (Preparar) → **Act** (Agir) → **Assert** (Verificar)

```javascript
test('product should be invalid with negative price', () => {
  // ARRANGE - Preparar dados
  const product = new Product('1', 'Notebook', 'Desc', 10, -100);

  // ACT - Executar ação (já foi no constructor)

  // ASSERT - Verificar resultado
  expect(product.isValid()).toBe(false);
});
```

---

## Executar Testes

```bash
# Todos os testes
npm run backend:test

# Um arquivo específico
npm run backend:test -- product.test.js

# Modo watch (reexecuta ao salvar)
npm run backend:test -- --watch

# Com cobertura
npm run backend:test -- --coverage

# Apenas um teste
npm run backend:test -- -t "should create a valid product"
```

---

## Conclusão TDD

- ✅ **Qualidade**: Código testado desde o início
- ✅ **Segurança**: Refatorações com confiança
- ✅ **Documentação**: Testes documentam comportamento
- ✅ **Debug**: Erros pegos cedo
- ⏱️ **Tempo**: Pode parecer lento, mas economiza tempo overall

---

Teste primeiro, código depois! 🧪
