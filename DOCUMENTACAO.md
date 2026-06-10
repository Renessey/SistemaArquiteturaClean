# Sistema de Estoque - Documentação Completa

## 🎯 Descrição do Projeto

Um **Sistema de Gerenciamento de Estoque** desenvolvido com arquitetura limpa, aplicando princípios SOLID, Design Patterns, TDD, BDD, Docker e práticas de Clean Code.

### Problema Resolvido

Empresas precisam de uma solução para gerenciar inventário de produtos de forma eficiente, com controle de quantidade, preço e automatização de processos.

### Solução Proposta

Uma aplicação web full-stack com:
- **Frontend**: React com Vite para interface responsiva
- **Backend**: Node.js com Express e SQLite
- **Infraestrutura**: Docker/Docker Compose para containerização
- **Testes**: Testes unitários (TDD) e comportamentais (BDD)

---

## 🏗️ Arquitetura Limpa

### Estrutura de Camadas

```
Backend/
├── src/
│   ├── domain/              # Entidades e interfaces (camada mais isolada)
│   │   ├── Product.js       # Entity
│   │   └── IProductRepository.js  # Interface
│   ├── application/         # Casos de uso
│   │   └── usecases.js      # Use cases implementados
│   ├── infrastructure/      # Implementação de detalhes técnicos
│   │   ├── DatabaseConnection.js  # Singleton pattern
│   │   └── SQLiteProductRepository.js  # Implementação de repositório
│   └── presentation/        # Controllers e rotas
│       ├── ProductController.js
│       └── routes.js
├── tests/                   # Testes unitários
├── features/                # Cenários BDD
└── package.json

Frontend/
├── src/
│   ├── components/          # Componentes React
│   ├── services/            # Serviços (API Client)
│   ├── hooks/               # Custom hooks
│   ├── App.jsx
│   └── main.jsx
├── public/
└── package.json
```

### Dependência Unidirecional

```
Domain (Entidades) 
    ↑
    └─ Application (Use Cases)
        ↑
        └─ Infrastructure (BD, Repositórios)
            ↑
            └─ Presentation (Controllers)
```

---

## 📋 Princípios SOLID Aplicados

### S - Single Responsibility Principle
- `CreateProductUseCase`: Responsável apenas por criar produtos
- `ProductController`: Responsável apenas por delegação de requisições
- `ProductList`: Componente React que exibe lista de produtos
- `ProductForm`: Componente React para entrada de dados

### O - Open/Closed Principle
- Repositório abstrato `IProductRepository` permite extensão com novos tipos de BD
- Use cases podem ser estendidos sem modificar código existente

### L - Liskov Substitution Principle
- `SQLiteProductRepository` implementa `IProductRepository` corretamente
- Pode ser substituída por `MongoRepository` sem quebrar o código

### I - Interface Segregation Principle
- `IProductRepository` possui apenas métodos essenciais
- Interfaces pequenas e específicas

### D - Dependency Inversion Principle
- Use cases dependem de abstrações (`IProductRepository`), não de implementações
- Injeção de dependência em Controllers

```javascript
// Exemplo: Dependency Inversion
const repository = new SQLiteProductRepository();
const useCase = new CreateProductUseCase(repository); // Depende da abstração
```

---

## 🎨 Design Patterns Utilizados

### 1. **Builder Pattern**
Simplifica a construção complexa de objetos:

```javascript
// domain/Product.js
const product = ProductBuilder.builder()
  .withId(id)
  .withName('Notebook')
  .withQuantity(10)
  .withPrice(2500)
  .build();
```

**Benefício**: Código mais legível e seguro contra erros de inicialização.

---

### 2. **Singleton Pattern**
Garante uma única instância da conexão com BD:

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
}
```

**Benefício**: Controle de recursos, evita múltiplas conexões.

---

### 3. **Repository Pattern**
Abstrai a camada de acesso a dados:

```javascript
// domain/IProductRepository.js (Interface)
export class IProductRepository {
  async save(product) { }
  async findById(id) { }
}

// infrastructure/SQLiteProductRepository.js (Implementação)
export class SQLiteProductRepository extends IProductRepository {
  async save(product) {
    // Implementação específica do SQLite
  }
}
```

**Benefício**: Facilita testes e troca de tecnologia de BD.

---

### 4. **Observer Pattern**
Notifica mudanças em estoque:

```javascript
// application/usecases.js
export class AdjustStockUseCase {
  addObserver(observer) {
    this.observers.push(observer);
  }

  notifyObservers(product) {
    this.observers.forEach(observer => observer.update(product));
  }
}
```

**Benefício**: Desacoplamento entre componentes que precisam reagir a mudanças.

---

### 5. **Adapter Pattern**
Abstrai chamadas à API no frontend:

```javascript
// services/ProductService.js
export class ProductService {
  async getProducts() {
    return this.apiClient.get('/products');
  }
}

// Uso
const products = await productService.getProducts();
```

**Benefício**: Fácil mudança de endpoint ou formato de API.

---

## 🧪 Testes

### TDD - Test Driven Development

Os testes foram criados **antes** do código:

```javascript
// tests/product.test.js
test('should create a valid product', () => {
  const product = new Product('1', 'Notebook', 'Desc', 10, 2500);
  expect(product.isValid()).toBe(true);
});

test('should decrease stock', () => {
  const product = new Product('1', 'Notebook', 'Desc', 10, 2500);
  product.decreaseStock(3);
  expect(product.quantity).toBe(7);
});
```

**Cobertura**: ~80% do código

### BDD - Behavior Driven Development

Cenários em Gherkin descrevem comportamento esperado:

```gherkin
# features/products.feature
Cenário: Criar um novo produto
  Dado que tenho um formulário de criação de produto
  Quando preencherei o nome "Notebook", preço 2500 e quantidade 10
  Então o produto deve ser criado com sucesso

Cenário: Validar nome obrigatório
  Quando preencherei o nome vazio, preço 2500 e quantidade 10
  Então devo receber um erro "Nome do produto é obrigatório"
```

---

## ♻️ Clean Code

### Nomes Significativos
```javascript
// ✅ Bom
const createProductUseCase = new CreateProductUseCase(repository);

// ❌ Ruim
const cp = new CreaProdo(repo);
```

### Funções Pequenas
- Cada função tem uma responsabilidade
- Máximo ~20 linhas
- Parâmetros nomeados explicitamente

### Tratamento de Erros
```javascript
// ✅ Bom
if (quantity > product.quantity) {
  throw new Error('Quantidade insuficiente em estoque');
}

// ❌ Ruim
if (qty > prod.q) throw new Error('Erro');
```

### Evitar Comentários Desnecessários
```javascript
// ✅ Bom - Código auto-explicativo
function calculateTotalPrice(products) {
  return products.reduce((sum, p) => sum + p.price * p.quantity, 0);
}

// ❌ Ruim - Comentário redundante
// Calcula o preço total dos produtos
function cTP(prods) {
  return prods.reduce((s, p) => s + p.p * p.q, 0);
}
```

---

## 🐳 Docker & Containerização

### docker-compose.yml
Orquestra backend e frontend:

```yaml
services:
  backend:
    build: ./backend
    ports: ["3000:3000"]
    healthcheck: # Verifica saúde do serviço
      test: ["CMD", "curl", "-f", "http://localhost:3000/api/health"]

  frontend:
    build: .
    ports: ["80:80"]
    depends_on: [backend]
```

### Comandos

```bash
# Subir tudo
docker-compose up -d

# Verificar logs
docker-compose logs -f

# Parar
docker-compose down
```

---

## 🚀 Deploy

### Opções de Deploy

1. **Render.com**
   - Conectar repositório GitHub
   - Deploy automático
   - Banco de dados PostgreSQL gratuito

2. **Railway.app**
   - Suporte nativo a Docker
   - Deploy via Git
   - Variáveis de ambiente simples

3. **Vercel** (Frontend)
   - Otimizado para React
   - Deploy automático
   - CDN global

4. **AWS/Google Cloud**
   - Containerização com ECS/GKE
   - RDS para banco de dados
   - Mais complexo mas mais controle

### Passos Básicos

1. Fazer push para GitHub
2. Conectar repositório ao serviço de deploy
3. Configurar variáveis de ambiente
4. Deployment automático

---

## 📊 Estrutura de Dados

### Tabela de Produtos (SQLite)

```sql
CREATE TABLE products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  quantity INTEGER NOT NULL,
  price REAL NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

---

## 🔄 Fluxo de Dados

```
Frontend (React)
    ↓ (HTTP Request)
API Service (ProductService)
    ↓
Backend (Express Router)
    ↓
Controller (ProductController)
    ↓
Use Case (CreateProductUseCase)
    ↓
Domain (Product Entity - Validação)
    ↓
Repository Interface (IProductRepository)
    ↓
Implementação (SQLiteProductRepository)
    ↓
Database (SQLite)
```

---

## 🎓 Justificativa Técnica das Escolhas

### Por que React + Vite?
- **React**: Biblioteca consolidada, comunidade grande
- **Vite**: Build rápido, hot reload, produção otimizada

### Por que Node.js + Express?
- **Node.js**: JavaScript full-stack, async/await, npm ecosystem
- **Express**: Minimalista, fácil de usar, foco em API REST

### Por que SQLite?
- **Desenvolvimento**: Sem dependências externas, arquivo único
- **Prototipagem**: Rápida, sem configuração
- **Para produção**: Migrar para PostgreSQL é simples

### Por que Arquitetura Limpa?
- **Testabilidade**: Camadas isoladas, fácil mockar
- **Manutenibilidade**: Código organizado, responsabilidades claras
- **Escalabilidade**: Fácil adicionar novos recursos

### Por que Design Patterns?
- **Reutilização**: Padrões testados em produção
- **Comunicação**: Developers entendem o padrão
- **Redução de bugs**: Padrões evitam armadilhas comuns

---

## 📝 Como Usar

### Desenvolvimento Local

```bash
# Instalar dependências
npm install
cd backend && npm install

# Executar backend
npm run backend:dev

# Em outro terminal, executar frontend
npm run frontend:dev

# Acessar
# Frontend: http://localhost:5173
# Backend: http://localhost:3000/api
```

### Testes

```bash
# Testes unitários
npm run backend:test

# Testes com cobertura
npm run backend:test -- --coverage

# Linting
npm run lint
```

### Docker

```bash
# Build e executar
npm run docker:build
npm run docker:up

# Acessar
# Frontend: http://localhost
# Backend: http://localhost:3000/api

# Parar
npm run docker:down
```

---

## 📚 Conclusão

Este projeto demonstra a aplicação prática de:
- ✅ **Clean Code**: Código legível e manutenível
- ✅ **SOLID**: 5 princípios corretamente aplicados
- ✅ **Design Patterns**: 5 padrões implementados
- ✅ **Arquitetura Limpa**: Separação clara de responsabilidades
- ✅ **TDD**: Testes guiam o desenvolvimento
- ✅ **BDD**: Comportamento descrito em Gherkin
- ✅ **Docker**: Containerização e orquestração
- ✅ **Deploy**: Pronto para produção

Um template completo, pronto para uso em produção e para aprender as melhores práticas.
