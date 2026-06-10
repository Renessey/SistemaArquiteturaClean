# 🏗️ Arquitetura do Sistema

## Visão Geral

O Sistema de Estoque foi desenvolvido seguindo os princípios de **Arquitetura Limpa** e aplicando rigorosamente os princípios **SOLID** em todas as camadas.

```
┌─────────────────────────────────────────────────────────────────┐
│                      CAMADA DE APRESENTAÇÃO                     │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │ Frontend (React)      │ Controllers (Express)            │   │
│  └──────────────────────────────────────────────────────────┘   │
└────────────────────────────┬────────────────────────────────────┘
                             ↑
                             │ HTTP
                             ↓
┌────────────────────────────────────────────────────────────────┐
│                   CAMADA DE APLICAÇÃO                          │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Use Cases (CreateProductUseCase, AdjustStockUseCase)     │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────┘
                             ↑
                             │ Abstração
                             ↓
┌────────────────────────────────────────────────────────────────┐
│                     CAMADA DE DOMÍNIO                          │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ Product (Entity) │ IProductRepository (Interface)        │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────┬────────────────────────────────────┘
                             ↑
                             │ Implementação
                             ↓
┌────────────────────────────────────────────────────────────────┐
│              CAMADA DE INFRAESTRUTURA                          │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │ SQLiteProductRepository │ DatabaseConnection (Singleton) │  │
│  └──────────────────────────────────────────────────────────┘  │
└────────────────────────────────────────────────────────────────┘
```

## Regra de Ouro

**Dependências fluem para dentro**, nunca para fora:

```
Presentation
    ↑
Application (Use Cases)
    ↑
Domain (Entities & Interfaces)
    ↑
Infrastructure (Implementações)
```

## Camada de Domínio

### Product (Entity)

Contém lógica de negócio pura, independente de frameworks.

```javascript
// domain/Product.js
export class Product {
  constructor(id, name, description, quantity, price) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.quantity = quantity;
    this.price = price;
  }

  isValid() {
    // Validações de negócio puro
  }

  decreaseStock(amount) {
    // Lógica de negócio: não pode vender mais do que tem
  }

  increaseStock(amount) {
    // Lógica de negócio: quantidade deve ser positiva
  }
}
```

**Por que separar?** A entidade não conhece HTTP, banco de dados ou qualquer framework.

### IProductRepository (Interface)

Contrato que qualquer repositório deve cumprir:

```javascript
// domain/IProductRepository.js
export class IProductRepository {
  async save(product) { }
  async findById(id) { }
  async findAll() { }
  async update(product) { }
  async delete(id) { }
}
```

**Por que?** Permite múltiplas implementações (SQLite, MongoDB, PostgreSQL).

## Camada de Aplicação

### Use Cases

Implementam a lógica de negócio específica da aplicação:

```javascript
// application/usecases.js

export class CreateProductUseCase {
  constructor(repository) {
    this.repository = repository; // Injeção de dependência
  }

  async execute(input) {
    // 1. Validação de entrada
    // 2. Construção do produto (Builder Pattern)
    // 3. Persistência via repositório
    // 4. Retorno do resultado
  }
}
```

**Responsabilidades:**
- Validar entrada de dados
- Chamar domínio (entidades)
- Coordenar com repositório
- Tratar erros de negócio

## Camada de Infraestrutura

### DatabaseConnection (Singleton)

```javascript
// infrastructure/DatabaseConnection.js
export class DatabaseConnection {
  static instance = null;

  static getInstance() {
    if (!DatabaseConnection.instance) {
      DatabaseConnection.instance = new DatabaseConnection();
    }
    return DatabaseConnection.instance;
  }

  constructor() {
    this.db = new sqlite3.Database(DB_PATH);
  }
}
```

**Vantagens:**
- Uma única conexão ativa
- Melhor controle de recursos
- Facilita graceful shutdown

### SQLiteProductRepository

Implementação específica do repositório:

```javascript
// infrastructure/SQLiteProductRepository.js
export class SQLiteProductRepository extends IProductRepository {
  async save(product) {
    // Implementação específica do SQLite
  }

  async findById(id) {
    // Query ao banco
  }
}
```

**Por que separar?** Pode ser trocado por PostgresRepository sem afetar o resto.

## Camada de Apresentação

### ProductController

```javascript
// presentation/ProductController.js
export class ProductController {
  constructor(
    createProductUseCase,
    getProductUseCase,
    listProductsUseCase,
    updateProductUseCase,
    deleteProductUseCase,
    adjustStockUseCase
  ) {
    // Injeção de todas as dependências
  }

  async create(req, res) {
    try {
      const product = await this.createProductUseCase.execute(req.body);
      res.status(201).json(product);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}
```

**Responsabilidades:**
- Extrair dados da requisição HTTP
- Chamar use case apropriado
- Formatar resposta HTTP
- Tratar erros HTTP

### Routes

Setup de injeção de dependência:

```javascript
// presentation/routes.js
export function setupRoutes(app) {
  // Instanciar repositório
  const repository = new SQLiteProductRepository();

  // Instanciar use cases com repositório
  const createProductUseCase = new CreateProductUseCase(repository);
  const listProductsUseCase = new ListProductsUseCase(repository);
  // ... outros use cases

  // Instanciar controller com use cases
  const controller = new ProductController(
    createProductUseCase,
    getProductUseCase,
    listProductsUseCase,
    updateProductUseCase,
    deleteProductUseCase,
    adjustStockUseCase
  );

  // Definir rotas
  router.post('/products', (req, res) => controller.create(req, res));
  router.get('/products', (req, res) => controller.list(req, res));
  // ... outras rotas
}
```

**Padrão:** Factory/DI Container manual

## Fluxo de Requisição

```
1. HTTP POST /api/products
   ↓
2. Express Router → ProductController.create()
   ↓
3. Controller valida req.body
   ↓
4. Controller → CreateProductUseCase.execute(dados)
   ↓
5. Use Case → Product.isValid()
   ↓
6. Use Case → ProductBuilder.builder()...build()
   ↓
7. Use Case → repository.save(product)
   ↓
8. Repository → DatabaseConnection.getInstance()
   ↓
9. DatabaseConnection executa INSERT na tabela
   ↓
10. Retorna para cima em cascata
   ↓
11. Controller retorna res.status(201).json(product)
```

## Testabilidade

Porque cada camada é isolada, testes são fáceis:

```javascript
// Mock do repositório para testes de use case
const mockRepository = {
  save: jest.fn().mockResolvedValue({ id: '1', name: 'Notebook' })
};

const useCase = new CreateProductUseCase(mockRepository);
const result = await useCase.execute({ name: 'Notebook', price: 2500 });

expect(mockRepository.save).toHaveBeenCalled();
expect(result.name).toBe('Notebook');
```

## Escalabilidade

### Adicionar Nova Feature: Categorias

```javascript
// Novo domínio
class Category {
  constructor(id, name, description) { }
  isValid() { }
}

// Nova interface
class ICategoryRepository {
  async save(category) { }
}

// Novo use case
class CreateCategoryUseCase {
  constructor(repository) { }
  async execute(input) { }
}

// Novo repositório
class SQLiteCategoryRepository extends ICategoryRepository { }

// Novo controller
class CategoryController {
  constructor(createCategoryUseCase) { }
}

// Adicionar rotas
```

**Zero impacto no código existente** ✅

## Design Decisions

### Por que camadas?

1. **Separação de Concerns**: Cada camada tem um propósito
2. **Testabilidade**: Camadas podem ser testadas isoladamente
3. **Manutenibilidade**: Mudanças isoladas em uma camada
4. **Escalabilidade**: Fácil adicionar novas features

### Por que Injeção de Dependência?

1. **Flexibilidade**: Fácil trocar implementações
2. **Testabilidade**: Mock de dependências
3. **Desacoplamento**: Não há hardcoding de classes

### Por que Repositório?

1. **Abstração de BD**: Múltiplos bancos suportados
2. **Testabilidade**: Mock fácil para testes
3. **Manutenibilidade**: Lógica de BD centralizada

---

Documentação atualizada em: 2024
