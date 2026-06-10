# 📚 SOLID Principles - Aplicação Prática

## Princípios SOLID Explicados

Este documento mostra como cada princípio SOLID foi aplicado no Sistema de Estoque com exemplos reais de código.

---

## 1️⃣ Single Responsibility Principle (SRP)

> Uma classe deve ter uma única razão para mudar.

### ❌ Violação de SRP

```javascript
// ❌ RUIM - A classe faz demais
class ProductManager {
  validateProduct(product) { }
  saveToDatabase(product) { }
  sendEmail(product) { }
  generateReport(product) { }
  updateUI() { }
}

// Por que é ruim? Se mudar validação, email ou UI, todos são afetados
```

### ✅ Aplicação de SRP no Projeto

**Use Case separado para cada responsabilidade:**

```javascript
// ✅ Cada classe tem UMA responsabilidade

// application/usecases.js
export class CreateProductUseCase {
  constructor(repository) {
    this.repository = repository;
  }
  // Responsabilidade ÚNICA: Criar produto
  async execute(input) {
    const product = ProductBuilder.builder()
      .withId(uuidv4())
      .withName(input.name)
      .build();
    return this.repository.save(product);
  }
}

export class AdjustStockUseCase {
  constructor(repository) {
    this.repository = repository;
  }
  // Responsabilidade ÚNICA: Ajustar estoque
  async execute(id, type, quantity) {
    const product = await this.repository.findById(id);
    if (type === 'increase') {
      product.increaseStock(quantity);
    } else {
      product.decreaseStock(quantity);
    }
    return this.repository.update(product);
  }
}
```

**Componentes também seguem SRP:**

```javascript
// ✅ ProductForm - ÚNICA responsabilidade: Formulário
export function ProductForm({ onSubmit, loading }) {
  const [formData, setFormData] = useState({});
  // ... renderizar form
  return <form>...</form>;
}

// ✅ ProductList - ÚNICA responsabilidade: Listar
export function ProductList({ products, onEdit, onDelete }) {
  // ... renderizar lista
  return <div>...</div>;
}

// ✅ ProductService - ÚNICA responsabilidade: Comunicar com API
export class ProductService {
  async getProducts() { }
  async createProduct(data) { }
  async updateProduct(id, data) { }
}
```

**Benefícios:**
- 🎯 Cada classe é pequena e focada
- 🧪 Fácil de testar
- 🔧 Fácil de manter
- 📝 Código auto-explicativo

---

## 2️⃣ Open/Closed Principle (OCP)

> Classes devem estar abertas para extensão, mas fechadas para modificação.

### ❌ Violação de OCP

```javascript
// ❌ RUIM - Precisa modificar para suportar novo BD
class Repository {
  save(product) {
    if (this.type === 'sqlite') {
      // SQL do SQLite
    } else if (this.type === 'mongo') {
      // Código do MongoDB
    } else if (this.type === 'postgres') {
      // Código do PostgreSQL
    }
    // Cada novo BD = modificação
  }
}
```

### ✅ Aplicação de OCP no Projeto

**Interface abstrata:**

```javascript
// domain/IProductRepository.js - Fechada para modificação
export class IProductRepository {
  async save(product) {
    throw new Error('Method not implemented');
  }
  async findById(id) {
    throw new Error('Method not implemented');
  }
  // ... outros métodos
}
```

**Implementações - Abertas para extensão:**

```javascript
// ✅ Implementação SQLite
export class SQLiteProductRepository extends IProductRepository {
  async save(product) {
    const sql = `INSERT INTO products VALUES (?, ?, ?, ?, ?)`;
    await this.db.run(sql, [product.id, product.name, ...]);
  }
}

// ✅ Fácil adicionar MongoDB SEM MODIFICAR NADA
export class MongoProductRepository extends IProductRepository {
  async save(product) {
    return await Collection.insertOne(product);
  }
}

// ✅ Fácil adicionar PostgreSQL SEM MODIFICAR NADA
export class PostgresProductRepository extends IProductRepository {
  async save(product) {
    return await client.query('INSERT INTO products ...', [product]);
  }
}
```

**Uso - Não precisa mudar:**

```javascript
// presentation/routes.js - Não precisa de modificação
const repository = new SQLiteProductRepository();
const useCase = new CreateProductUseCase(repository);

// Trocar de BD? Apenas mude a linha acima
// const repository = new MongoProductRepository();
// const repository = new PostgresProductRepository();
```

**Benefícios:**
- 🔌 Plugável - adicionar novas implementações
- 🔒 Código existente não precisa mudar
- 🎯 Reduz riscos de regressão
- 🚀 Suporta múltiplas BD simultaneamente

---

## 3️⃣ Liskov Substitution Principle (LSP)

> Subclasses devem ser substituíveis pelas classes base sem quebrar a lógica.

### ❌ Violação de LSP

```javascript
// ❌ RUIM - Implementação não segue o contrato
class Animal {
  makeSound() {
    return 'Som genérico';
  }
}

class Duck extends Animal {
  makeSound() {
    throw new Error('Patos não fazem som!'); // Quebra contrato!
  }
}

// Usando
function playSound(animal) {
  console.log(animal.makeSound()); // Pode quebrar com Duck
}
```

### ✅ Aplicação de LSP no Projeto

**Interface bem definida:**

```javascript
// domain/IProductRepository.js
export class IProductRepository {
  async save(product) {
    throw new Error('Method not implemented');
  }
  async findById(id) {
    throw new Error('Method not implemented');
  }
}
```

**Implementação respeitando o contrato:**

```javascript
// infrastructure/SQLiteProductRepository.js - Respeita contrato
export class SQLiteProductRepository extends IProductRepository {
  async save(product) {
    // ✅ Sempre retorna Product persistido
    const sql = `INSERT INTO products ...`;
    await this.db.run(sql, [...]);
    return product; // Contrato respeitado
  }

  async findById(id) {
    // ✅ Sempre retorna Product ou null
    const row = await this.db.get(`SELECT * FROM products WHERE id = ?`, [id]);
    if (!row) return null;
    return new Product(...);
  }
}
```

**Uso seguro - Pode substituir qualquer repositório:**

```javascript
// application/usecases.js
export class CreateProductUseCase {
  constructor(repository) {
    this.repository = repository; // Pode ser qualquer IProductRepository
  }

  async execute(input) {
    const product = new Product(...);
    // ✅ Seguro chamar save() - sempre funciona
    return this.repository.save(product);
  }
}

// ✅ Funciona com qualquer implementação
const sqliteRepo = new SQLiteProductRepository();
const useCase1 = new CreateProductUseCase(sqliteRepo); // ✅ Funciona

const mongoRepo = new MongoProductRepository();
const useCase2 = new CreateProductUseCase(mongoRepo); // ✅ Também funciona
```

**Benefícios:**
- 🔄 Fácil trocar implementações
- 🧪 Fácil mockar para testes
- 🤝 Contrato bem definido e respeitado
- 💪 Código robusto e confiável

---

## 4️⃣ Interface Segregation Principle (ISP)

> Clientes não devem ser forçados a depender de interfaces que não usam.

### ❌ Violação de ISP

```javascript
// ❌ RUIM - Interface gigante
interface Repository {
  save(entity);
  findById(id);
  findAll();
  update(entity);
  delete(id);
  search(criteria);
  export(format);
  import(data);
  backup();
  restore();
  // ... 20 outros métodos
}

// Cliente só quer salvar e buscar, mas precisa implementar tudo!
class SimpleRepository implements Repository {
  backup() { throw new Error('Não suportado'); }
  restore() { throw new Error('Não suportado'); }
  // ... muito código desnecessário
}
```

### ✅ Aplicação de ISP no Projeto

**Interfaces pequenas e específicas:**

```javascript
// domain/IProductRepository.js - Interface mínima e focada
export class IProductRepository {
  async save(product) { }
  async findById(id) { }
  async findAll() { }
  async update(product) { }
  async delete(id) { }
  // Apenas o essencial!
}

// domain/IProductRepository.js - Para StockObserver
export class StockObserver {
  update(product) { }
}
```

**Cada implementação implementa apenas o necessário:**

```javascript
export class SQLiteProductRepository extends IProductRepository {
  async save(product) { /* implementação */ }
  async findById(id) { /* implementação */ }
  async findAll() { /* implementação */ }
  async update(product) { /* implementação */ }
  async delete(id) { /* implementação */ }
  // Nada além do essencial!
}
```

**Use cases definem suas dependências explicitamente:**

```javascript
// Use case que só precisa ler
export class ListProductsUseCase {
  constructor(repository) {
    this.repository = repository;
  }
  async execute() {
    return this.repository.findAll(); // Usa apenas findAll()
  }
}

// Use case que precisa criar
export class CreateProductUseCase {
  constructor(repository) {
    this.repository = repository;
  }
  async execute(input) {
    // Usa apenas save()
    return this.repository.save(product);
  }
}
```

**Benefícios:**
- 🎯 Interfaces focadas no necessário
- 🔒 Menos código desnecessário
- 📦 Fácil de entender o contrato
- 🧪 Simples mockar no teste

---

## 5️⃣ Dependency Inversion Principle (DIP)

> Depender de abstrações, não de implementações concretas.

### ❌ Violação de DIP

```javascript
// ❌ RUIM - Depender direto de implementação
export class CreateProductUseCase {
  constructor() {
    // Acoplado direto ao SQLite!
    this.repository = new SQLiteProductRepository();
  }

  async execute(input) {
    const product = new Product(...);
    // Se SQLiteProductRepository quebrar, tudo quebra
    return this.repository.save(product);
  }
}

// ❌ Problema: Não pode usar MongoDB, não pode testar facilmente
```

### ✅ Aplicação de DIP no Projeto

**Injetar abstração, não implementação:**

```javascript
// ✅ BOM - Recebe abstração via injeção
export class CreateProductUseCase {
  constructor(repository) {
    // repository é uma abstração (interface)
    // Não sabe se é SQLite, MongoDB, etc
    this.repository = repository;
  }

  async execute(input) {
    const product = new Product(...);
    // Chama método da abstração
    return this.repository.save(product);
  }
}
```

**Setup de injeção de dependência:**

```javascript
// presentation/routes.js - Factory Pattern
export function setupRoutes(app) {
  // 1. Injetar repositório concreto
  const repository = new SQLiteProductRepository();

  // 2. Injetar repositório no use case
  const createProductUseCase = new CreateProductUseCase(repository);

  // 3. Injetar use cases no controller
  const controller = new ProductController(
    createProductUseCase,
    getProductUseCase,
    // ...
  );

  // Use cases não conhecem implementação!
}
```

**Testes - Mockar facilmente:**

```javascript
// tests/product.test.js - Mock do repositório
test('should create a valid product', async () => {
  // Mock - implementação fake da interface
  const mockRepository = {
    save: jest.fn().mockResolvedValue({ id: '1', name: 'Notebook' })
  };

  // Injetar mock
  const useCase = new CreateProductUseCase(mockRepository);

  // Testar sem BD real!
  const result = await useCase.execute({
    name: 'Notebook',
    price: 2500,
    quantity: 10
  });

  expect(mockRepository.save).toHaveBeenCalled();
  expect(result.name).toBe('Notebook');
});
```

**Troca fácil de implementação:**

```javascript
// Desenvolvimento
const repository = new SQLiteProductRepository();

// Testes
const repository = mockRepository;

// Produção com MongoDB
const repository = new MongoProductRepository();

// Tudo sem mudar o código de UseCase!
```

**Benefícios:**
- 🔌 Fácil trocar implementações
- 🧪 Fácil testar com mocks
- 🔒 Reduz acoplamento
- 📈 Código mais flexível e escalável

---

## 🎓 Resumo SOLID

| Princípio | Foco | Exemplo no Projeto |
|-----------|------|-------------------|
| **S** | Uma responsabilidade | `CreateProductUseCase`, `ProductForm` |
| **O** | Extensível sem modificação | Múltiplos `Repository` implementando interface |
| **L** | Substituível sem quebrar | Qualquer `IProductRepository` funciona |
| **I** | Interfaces pequenas | `IProductRepository` com 5 métodos |
| **D** | Depender de abstrações | Injeção de `repository` em use cases |

---

## 🧪 Como Verificar SOLID

### Test de SRP
- [ ] Cada classe tem uma única razão para mudar?
- [ ] Classe é pequena (< 200 linhas)?
- [ ] Nomes são descritivos?

### Test de OCP
- [ ] Posso adicionar features sem modificar código existente?
- [ ] Existem abstrações?
- [ ] Há múltiplas implementações?

### Test de LSP
- [ ] Subclasses respeitam contrato da superclasse?
- [ ] Posso substituir uma implementação por outra?
- [ ] Não há exceções inesperadas?

### Test de ISP
- [ ] Interfaces são pequenas?
- [ ] Implementações não têm métodos não usados?
- [ ] Fácil entender o contrato?

### Test de DIP
- [ ] Classes dependem de abstrações?
- [ ] Há injeção de dependência?
- [ ] Fácil mockar para testes?

---

## 📚 Referências

- [SOLID - Wikipedia](https://en.wikipedia.org/wiki/SOLID)
- [Uncle Bob - Clean Code](https://blog.cleancoder.com)
- [Design Patterns](https://refactoring.guru/design-patterns)

---

Todos os 5 princípios SOLID foram aplicados neste projeto! ✅
