# 📦 Sistema de Estoque

Um sistema de **gerenciamento de inventário** desenvolvido com as melhores práticas de engenharia de software: **Arquitetura Limpa**, **SOLID**, **Design Patterns**, **TDD**, **BDD**, **Docker** e **Deploy em Servidor**.

## 🎯 Características

- ✅ **Arquitetura Limpa**: Separação clara de responsabilidades
- ✅ **Princípios SOLID**: Aplicados em todas as camadas
- ✅ **5+ Design Patterns**: Builder, Singleton, Repository, Observer, Adapter
- ✅ **TDD**: Testes unitários com cobertura ~80%
- ✅ **BDD**: Cenários em Gherkin descrevendo comportamento
- ✅ **Docker/Compose**: Containerização completa
- ✅ **Deploy Pronto**: Configurado para Render, Railway, AWS
- ✅ **API REST**: Endpoints bem estruturados
- ✅ **Frontend Responsivo**: React + Vite
- ✅ **SQLite**: Banco de dados integrado

## 🚀 Quick Start

### Pré-requisitos
- Node.js 18+
- Docker & Docker Compose (opcional)
- Git

### Instalação Local

```bash
# 1. Clonar repositório
git clone <seu-repositorio>
cd SistemaEstoqueP2Garrido

# 2. Instalar dependências
npm install
cd backend && npm install && cd ..

# 3. Backend em um terminal
npm run backend:dev

# 4. Frontend em outro terminal
npm run frontend:dev

# 5. Acessar
# Frontend: http://localhost:5173
# API: http://localhost:3000/api
```

### Com Docker

```bash
# Build
npm run docker:build

# Executar
npm run docker:up

# Acessar: http://localhost

# Logs
npm run docker:logs

# Parar
npm run docker:down
```

## 📂 Estrutura do Projeto

```
SistemaEstoqueP2Garrido/
├── frontend/                    # React + Vite
│   ├── src/
│   │   ├── components/         # Componentes React
│   │   ├── services/           # Serviços (API Client)
│   │   ├── hooks/              # Custom Hooks
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── backend/                     # Node.js + Express
│   ├── src/
│   │   ├── domain/             # Entidades & Interfaces
│   │   ├── application/        # Use Cases
│   │   ├── infrastructure/     # BD & Repositórios
│   │   ├── presentation/       # Controllers & Rotas
│   │   └── index.js
│   ├── tests/                  # Testes Unitários
│   ├── features/               # Cenários BDD
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml          # Orquestração Docker
├── Dockerfile.frontend         # Frontend para produção
├── nginx.conf                  # Configuração Nginx
├── DOCUMENTACAO.md             # Documentação detalhada
└── README.md                   # Este arquivo
```

## 🏗️ Arquitetura

### Camadas da Arquitetura Limpa

```
┌─────────────────────────────────┐
│  Presentation (Controllers)     │  ← HTTP Requests
├─────────────────────────────────┤
│  Application (Use Cases)        │  ← Lógica de Negócio
├─────────────────────────────────┤
│  Domain (Entities)              │  ← Regras de Negócio
├─────────────────────────────────┤
│  Infrastructure (BD/Repo)       │  ← Detalhes Técnicos
└─────────────────────────────────┘
```

## 🎨 Design Patterns Implementados

| Padrão | Localização | Propósito |
|--------|------------|----------|
| **Builder** | `domain/Product.js` | Construir entidades de forma segura |
| **Singleton** | `infrastructure/DatabaseConnection.js` | Instância única de conexão |
| **Repository** | `infrastructure/SQLiteProductRepository.js` | Abstração de acesso a dados |
| **Observer** | `application/usecases.js` | Notificar mudanças em estoque |
| **Adapter** | `services/ProductService.js` | Abstrair cliente HTTP |

## 🧪 Testes

### TDD - Testes Unitários

```bash
# Rodar testes
npm run backend:test

# Com cobertura
npm run backend:test -- --coverage

# Watch mode
npm run backend:test -- --watch
```

Exemplos de testes:
- ✅ Validação de entidades
- ✅ Operações de estoque
- ✅ Tratamento de erros
- ✅ Lógica de negócio

### BDD - Cenários

```bash
# Cenários em Gherkin em: backend/features/products.feature
```

Exemplos de cenários:
- ✅ Criar novo produto
- ✅ Validar campos obrigatórios
- ✅ Ajustar estoque
- ✅ Listar produtos
- ✅ Deletar produto

## 📡 API Endpoints

### Produtos

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| `POST` | `/api/products` | Criar produto |
| `GET` | `/api/products` | Listar produtos |
| `GET` | `/api/products/:id` | Obter produto |
| `PUT` | `/api/products/:id` | Atualizar produto |
| `DELETE` | `/api/products/:id` | Deletar produto |
| `POST` | `/api/products/:id/adjust-stock` | Ajustar estoque |
| `GET` | `/api/health` | Verificar saúde API |

### Exemplo: Criar Produto

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Notebook",
    "description": "Notebook 15 polegadas",
    "quantity": 10,
    "price": 2500.00
  }'
```

### Exemplo: Ajustar Estoque

```bash
curl -X POST http://localhost:3000/api/products/123/adjust-stock \
  -H "Content-Type: application/json" \
  -d '{
    "type": "increase",
    "quantity": 5
  }'
```

## 🎓 Princípios SOLID

### ✅ Single Responsibility
- Cada classe/função tem uma única responsabilidade
- `CreateProductUseCase` apenas cria
- `ProductList` apenas exibe

### ✅ Open/Closed
- Extensível sem modificação
- Novo tipo de BD? Implementar `IProductRepository`

### ✅ Liskov Substitution
- Implementações substituem abstrações
- `SQLiteProductRepository` substitui `IProductRepository`

### ✅ Interface Segregation
- Interfaces pequenas e específicas
- `IProductRepository` com apenas métodos essenciais

### ✅ Dependency Inversion
- Depender de abstrações, não de implementações
- Controllers injetam dependências

## 🚀 Deploy

### Render.com (Recomendado para Iniciantes)

```bash
# 1. Push para GitHub
git push origin main

# 2. Conectar em render.com
# 3. Configurar variáveis de ambiente
PORT=3000
NODE_ENV=production

# 4. Deploy automático
```

### Railway.app

```bash
# 1. Instalar CLI
npm install -g @railway/cli

# 2. Login
railway login

# 3. Deploy
railway up
```

### AWS ECS

```bash
# 1. Build e push image
docker build -t my-app .
docker push my-registry/my-app

# 2. Criar cluster ECS
# 3. Deploy via AWS Console ou CLI
```

## 🔧 Configuração de Ambiente

### Backend (.env)

```env
NODE_ENV=development
PORT=3000
DATABASE_PATH=./data/estoque.db
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000/api
```

## 📊 Banco de Dados

### Schema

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

## 📝 Scripts Disponíveis

```bash
# Frontend
npm run frontend:dev       # Desenvolvimento
npm run frontend:build     # Build para produção

# Backend
npm run backend:dev        # Desenvolvimento com reload
npm run backend:start      # Produção
npm run backend:test       # Testes
npm run backend:lint       # Linting

# Docker
npm run docker:build       # Build imagens
npm run docker:up          # Subir containers
npm run docker:down        # Parar containers
npm run docker:logs        # Ver logs

# Geral
npm run lint               # Lint tudo
npm run test               # Testes
```

## 🐛 Troubleshooting

### Porta 3000 em uso
```bash
# Mac/Linux
lsof -i :3000
kill -9 <PID>

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### API não conecta
- Verificar se backend está rodando: `npm run backend:dev`
- Verificar CORS em `backend/src/presentation/routes.js`
- Verificar `VITE_API_URL` no frontend

### Erro de permissão em Docker
```bash
# Windows
docker-compose up --build

# Mac/Linux com sudo se necessário
sudo docker-compose up --build
```

## 🤝 Contribuindo

1. Fork o projeto
2. Criar branch feature (`git checkout -b feature/MinhaFeature`)
3. Commit (`git commit -am 'Add MinhaFeature'`)
4. Push (`git push origin feature/MinhaFeature`)
5. Abrir Pull Request

## 📚 Documentação Completa

Veja [DOCUMENTACAO.md](DOCUMENTACAO.md) para:
- Explicação detalhada de Design Patterns
- Justificativa técnica de escolhas
- Exemplos de código
- Guias de manutenção

## 📄 Licença

MIT

## 👨‍💻 Autor

Desenvolvido como solução de prova de Arquitetura de Software.

## 🔗 Links Úteis

- [Documentação React](https://react.dev)
- [Documentação Express](https://expressjs.com)
- [Arquitetura Limpa - Robert Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)
- [Design Patterns](https://refactoring.guru/design-patterns)

---

**Desenvolvido com ❤️ usando React, Node.js e SQLite**

