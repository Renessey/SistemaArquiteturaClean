# 🎨 Design Patterns Implementados

Este documento descreve os 5+ Design Patterns aplicados no Sistema de Estoque.

---

## 1️⃣ Builder Pattern

### Propósito
Construir objetos complexos passo a passo de forma legível e segura.

### Problema Sem Pattern

```javascript
// ❌ Construtores com muitos parâmetros (Telescoping Constructor)
const product = new Product(
  uuidv4(),
  'Notebook',
  'Notebook 15 polegadas',
  10,
  2500.00,
  undefined,
  undefined,
  new Date(),
  'active'
);

// Qual é qual? Fácil errar
```

### Solução Com Builder

```javascript
// ✅ Leitura clara e segura
const product = ProductBuilder.builder()
  .withId(uuidv4())
  .withName('Notebook')
  .withDescription('Notebook 15 polegadas')
  .withQuantity(10)
  .withPrice(2500.00)
  .build();
```

### Implementação

```javascript
// domain/Product.js
export class ProductBuilder {
  constructor() {
    this.id = undefined;
    this.name = undefined;
    this.description = undefined;
    this.quantity = 0;
    this.price = 0;
  }

  withId(id) {
    this.id = id;
    return this; // Retorna this para chain
  }

  withName(name) {
    this.name = name;
    return this;
  }

  withDescription(description) {
    this.description = description;
    return this;
  }

  withQuantity(quantity) {
    this.quantity = quantity;
    return this;
  }

  withPrice(price) {
    this.price = price;
    return this;
  }

  build() {
    return new Product(
      this.id,
      this.name,
      this.description,
      this.quantity,
      this.price
    );
  }
}
```

### Uso

```javascript
// application/usecases.js
const product = ProductBuilder.builder()
  .withId(uuidv4())
  .withName(input.name.trim())
  .withDescription(input.description || '')
  .withQuantity(input.quantity)
  .withPrice(parseFloat(input.price))
  .build();
```

### Benefícios
- ✅ Código legível
- ✅ Ordem flexível de atributos
- ✅ Valor padrão fácil de manter
- ✅ Segurança de tipo (com TypeScript)

---

## 2️⃣ Singleton Pattern

### Propósito
Garantir que exista apenas uma instância de uma classe.

### Problema Sem Pattern

```javascript
// ❌ Múltiplas conexões criadas
const db1 = new DatabaseConnection();
const db2 = new DatabaseConnection();
const db3 = new DatabaseConnection();

// 3 conexões = desperdício de recursos
```

### Solução Com Singleton

```javascript
// ✅ Uma única conexão
const db1 = DatabaseConnection.getInstance();
const db2 = DatabaseConnection.getInstance();
const db3 = DatabaseConnection.getInstance();

// db1 === db2 === db3 ✅
```

### Implementação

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
    console.log('Nova conexão criada');
  }

  run(sql, params) {
    return new Promise((resolve, reject) => {
      this.db.run(sql, params, function(err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, changes: this.changes });
      });
    });
  }
}
```

### Uso

```javascript
// infrastructure/SQLiteProductRepository.js
export class SQLiteProductRepository {
  constructor() {
    this.db = DatabaseConnection.getInstance(); // Mesma instância!
  }
}
```

### Benefícios
- ✅ Controle global único
- ✅ Economia de recursos
- ✅ Ponto centralizado de acesso
- ✅ Estado compartilhado seguro

---

## 3️⃣ Repository Pattern

### Propósito
Abstrair a camada de acesso a dados, permitindo múltiplas implementações.

### Problema Sem Pattern

```javascript
// ❌ Lógica de BD espalhada
export class CreateProductUseCase {
  async execute(input) {
    // SQL direto aqui!
    const sql = 'INSERT INTO products VALUES (?, ?, ?)';
    await db.run(sql, [input.id, input.name, input.price]);
    
    // Se trocar de BD (PostgreSQL, MongoDB), refazer tudo
  }
}
```

### Solução Com Repository

```javascript
// ✅ Abstração centralizada
export class CreateProductUseCase {
  constructor(repository) {
    this.repository = repository; // Abstração!
  }

  async execute(input) {
    const product = new Product(...);
    // Não sabe se é SQLite, MongoDB, etc
    return this.repository.save(product);
  }
}
```

### Implementação

**Interface (Contrato):**

```javascript
// domain/IProductRepository.js
export class IProductRepository {
  async save(product) {
    throw new Error('Method not implemented');
  }

  async findById(id) {
    throw new Error('Method not implemented');
  }

  async findAll() {
    throw new Error('Method not implemented');
  }

  async update(product) {
    throw new Error('Method not implemented');
  }

  async delete(id) {
    throw new Error('Method not implemented');
  }
}
```

**Implementação SQLite:**

```javascript
// infrastructure/SQLiteProductRepository.js
export class SQLiteProductRepository extends IProductRepository {
  async save(product) {
    const sql = `INSERT INTO products (id, name, ...) VALUES (?, ?, ...)`;
    return await this.db.run(sql, [product.id, product.name, ...]);
  }

  async findById(id) {
    const sql = 'SELECT * FROM products WHERE id = ?';
    return await this.db.get(sql, [id]);
  }

  // ... outros métodos
}
```

**Implementação MongoDB (futura):**

```javascript
// infrastructure/MongoProductRepository.js
export class MongoProductRepository extends IProductRepository {
  async save(product) {
    return await Collection.insertOne(product);
  }

  async findById(id) {
    return await Collection.findOne({ _id: id });
  }

  // ... outros métodos
}
```

### Uso

```javascript
// presentation/routes.js - Factory Pattern
let repository;

if (process.env.DB_TYPE === 'sqlite') {
  repository = new SQLiteProductRepository();
} else if (process.env.DB_TYPE === 'mongo') {
  repository = new MongoProductRepository();
}

const useCase = new CreateProductUseCase(repository);
```

### Benefícios
- ✅ Troca fácil de BD
- ✅ Testável (mock fácil)
- ✅ Lógica de BD centralizada
- ✅ Reutilizável em múltiplos use cases

---

## 4️⃣ Observer Pattern

### Propósito
Notificar múltiplos objetos sobre mudanças em tempo real.

### Problema Sem Pattern

```javascript
// ❌ Acoplamento - Use case sabe sobre email, log, etc
export class AdjustStockUseCase {
  async execute(id, type, quantity) {
    const product = await this.repository.findById(id);
    
    // Diminuir estoque
    if (type === 'decrease') {
      product.decreaseStock(quantity);
    }

    // Notificar via email
    await emailService.sendLowStockAlert(product);

    // Registrar no log
    await logService.log(`Estoque ajustado: ${product.name}`);

    // Atualizar cache
    await cacheService.invalidate(product.id);

    return await this.repository.update(product);
  }
}

// Se adicionar novo observador = modificar use case ❌
```

### Solução Com Observer

```javascript
// ✅ Desacoplado - Use case não sabe dos observadores
export class AdjustStockUseCase {
  constructor(repository) {
    this.repository = repository;
    this.observers = [];
  }

  // Registrar observadores
  addObserver(observer) {
    this.observers.push(observer);
  }

  // Notificar todos
  notifyObservers(product) {
    this.observers.forEach(observer => observer.update(product));
  }

  async execute(id, type, quantity) {
    const product = await this.repository.findById(id);

    if (type === 'decrease') {
      product.decreaseStock(quantity);
    }

    const updated = await this.repository.update(product);
    
    // Notificar todos os observadores
    this.notifyObservers(updated);

    return updated;
  }
}
```

### Implementação

**Interface Observer:**

```javascript
// domain/IProductRepository.js
export class StockObserver {
  update(product) {
    throw new Error('Method not implemented');
  }
}
```

**Observadores Concretos:**

```javascript
// Observador de Email
class EmailObserver extends StockObserver {
  update(product) {
    if (product.quantity < 5) {
      console.log(`📧 Email: Estoque baixo para ${product.name}`);
      // emailService.send(...)
    }
  }
}

// Observador de Log
class LogObserver extends StockObserver {
  update(product) {
    console.log(`📝 Log: Produto ${product.name} ajustado para ${product.quantity}`);
    // logService.log(...)
  }
}

// Observador de Cache
class CacheObserver extends StockObserver {
  update(product) {
    console.log(`💾 Cache: Invalidando cache de ${product.id}`);
    // cacheService.invalidate(...)
  }
}
```

### Uso

```javascript
// presentation/routes.js
const adjustStockUseCase = new AdjustStockUseCase(repository);

// Registrar observadores
adjustStockUseCase.addObserver(new EmailObserver());
adjustStockUseCase.addObserver(new LogObserver());
adjustStockUseCase.addObserver(new CacheObserver());

// Quando estoque é ajustado, todos são notificados automaticamente
```

### Benefícios
- ✅ Desacoplamento entre componentes
- ✅ Fácil adicionar novos observadores
- ✅ Lógica de negócio isolada
- ✅ Reativo e em tempo real

---

## 5️⃣ Adapter Pattern

### Propósito
Adaptar interface de um objeto para outro interface esperado.

### Problema Sem Pattern

```javascript
// ❌ API chamada diretamente no componente
export function ProductForm() {
  const handleSubmit = async (data) => {
    const response = await fetch('http://localhost:3000/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });

    const result = await response.json();
    return result;
  };

  // Se URL mudar, refatorar componentes
  // Se formato de resposta mudar, refatorar componentes
}
```

### Solução Com Adapter

```javascript
// ✅ Abstraído via serviço
export function ProductForm() {
  const handleSubmit = async (data) => {
    // Componente não conhece detalhes da API
    const result = await productService.createProduct(data);
    return result;
  };
}
```

### Implementação

**API Client (Adapter):**

```javascript
// services/ProductService.js
class ApiClient {
  constructor(baseUrl = 'http://localhost:3000/api') {
    this.baseUrl = baseUrl;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const response = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    });

    if (!response.ok) {
      throw new Error('API Error');
    }

    return await response.json();
  }

  async get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data)
    });
  }

  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data)
    });
  }

  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

// Service que usa o Adapter
export class ProductService {
  constructor(apiClient = new ApiClient()) {
    this.apiClient = apiClient;
  }

  async getProducts() {
    return this.apiClient.get('/products');
  }

  async createProduct(data) {
    return this.apiClient.post('/products', data);
  }

  async updateProduct(id, data) {
    return this.apiClient.put(`/products/${id}`, data);
  }

  async deleteProduct(id) {
    return this.apiClient.delete(`/products/${id}`);
  }

  async adjustStock(id, type, quantity) {
    return this.apiClient.post(`/products/${id}/adjust-stock`, {
      type,
      quantity
    });
  }
}
```

### Uso em Componentes

```javascript
// Componentes não precisam conhecer HTTP
import { productService } from '@/services/ProductService';

export function ProductForm() {
  const handleSubmit = async (formData) => {
    try {
      const product = await productService.createProduct(formData);
      alert('Produto criado!');
    } catch (error) {
      alert(`Erro: ${error.message}`);
    }
  };

  return <form onSubmit={handleSubmit}>...</form>;
}
```

### Benefícios
- ✅ Componentes independentes de API
- ✅ Fácil mockar em testes
- ✅ Centralizado - mudança em um lugar
- ✅ Reutilizável em múltiplos componentes

---

## Padrões Adicionais

### Factory Pattern

Criar objetos sem expor a lógica de criação:

```javascript
// presentation/routes.js
function createProductController() {
  const repository = new SQLiteProductRepository();
  const createUseCase = new CreateProductUseCase(repository);
  const listUseCase = new ListProductsUseCase(repository);
  // ... outros use cases

  return new ProductController(
    createUseCase,
    listUseCase,
    // ...
  );
}

const controller = createProductController();
```

### Dependency Injection

Injetar dependências ao invés de criar:

```javascript
// ✅ Bom - Dependências injetadas
export class CreateProductUseCase {
  constructor(repository) {
    this.repository = repository; // Injetada
  }
}

// ❌ Ruim - Dependência hardcoded
export class CreateProductUseCase {
  constructor() {
    this.repository = new SQLiteProductRepository(); // Hardcoded
  }
}
```

---

## 📊 Resumo de Patterns

| Pattern | Arquivo | Propósito |
|---------|---------|----------|
| **Builder** | `domain/Product.js` | Construir objetos complexos |
| **Singleton** | `infrastructure/DatabaseConnection.js` | Instância única |
| **Repository** | `infrastructure/SQLiteProductRepository.js` | Abstração de BD |
| **Observer** | `application/usecases.js` | Notificar mudanças |
| **Adapter** | `services/ProductService.js` | Abstrair chamadas HTTP |
| **Factory** | `presentation/routes.js` | Criar controllers |
| **DI** | Toda a aplicação | Injetar dependências |

---

## 🎯 Por Que Design Patterns?

1. **Comunicação**: Desenvolvedores entendem patterns
2. **Reutilização**: Padrões testados em produção
3. **Manutenção**: Código organizado e previsível
4. **Escalabilidade**: Fácil adicionar features
5. **Qualidade**: Reduz bugs e problemas

---

Patterns bem aplicados = Código de qualidade! ✨
