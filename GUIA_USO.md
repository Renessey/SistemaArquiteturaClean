# 📖 Guia de Uso

## 🚀 Começando

### Pré-requisitos

- Node.js 18+ instalado
- npm ou yarn
- (Opcional) Docker Desktop para containerização

### Instalação Rápida

```bash
# 1. Clonar ou extrair projeto
cd SistemaEstoqueP2Garrido

# 2. Instalar dependências
npm install
cd backend && npm install && cd ..

# 3. Criar pasta de dados
mkdir -p backend/data
```

## 🎮 Modo Desenvolvimento

### Terminal 1: Backend

```bash
npm run backend:dev
```

Esperado:
```
🚀 Servidor rodando em http://localhost:3000
📝 API disponível em http://localhost:3000/api
```

### Terminal 2: Frontend

```bash
npm run frontend:dev
```

Esperado:
```
  VITE v8.0.12  ready in 123 ms

  ➜  Local:   http://localhost:5173/
  ➜  press h to show help
```

### Acessar

- **Frontend**: http://localhost:5173
- **API**: http://localhost:3000/api
- **Health Check**: http://localhost:3000/api/health

---

## 🧪 Testes

### Rodar Testes

```bash
npm run backend:test
```

Resultado esperado:
```
PASS  tests/product.test.js
  Product Entity Tests
    ✓ should create a valid product
    ✓ should validate a product
    ✓ should invalidate product with empty name
    ✓ should increase stock
    ✓ should decrease stock
    ...

Test Suites: 1 passed, 1 total
Tests:       15 passed, 15 total
```

### Com Cobertura

```bash
npm run backend:test -- --coverage
```

Mostra:
```
File      | % Stmts | % Branch | % Funcs | % Lines
----------|---------|----------|---------|--------
All       | 80.5    | 75.3     | 85.2    | 82.1
```

### Watch Mode (Rerun automático)

```bash
npm run backend:test -- --watch
```

---

## 🐳 Docker

### Build

```bash
npm run docker:build
```

Cria imagens:
- `sistemaestoquep2garrido-backend`
- `sistemaestoquep2garrido-frontend`

### Executar

```bash
npm run docker:up
```

Resultado:
```
Creating estoque-backend ... done
Creating estoque-frontend ... done
```

### Acessar

- **Frontend**: http://localhost
- **API**: http://localhost/api

### Logs

```bash
npm run docker:logs
```

Para ver saída em tempo real:
```
estoque-backend | 🚀 Servidor rodando em http://localhost:3000
estoque-frontend | VITE v8.0.12 ready
```

### Parar

```bash
npm run docker:down
```

---

## 🧑‍💻 Desenvolvimento

### Criar um Novo Produto

**Via UI:**
1. Preencher formulário
2. Clicar "Criar"
3. Confirmação de sucesso

**Via API (curl):**

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Monitor LG",
    "description": "Monitor 24 polegadas",
    "quantity": 5,
    "price": 899.99
  }'
```

Resposta:
```json
{
  "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
  "name": "Monitor LG",
  "description": "Monitor 24 polegadas",
  "quantity": 5,
  "price": 899.99,
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

### Listar Produtos

**Via API:**

```bash
curl http://localhost:3000/api/products
```

Resposta:
```json
[
  {
    "id": "f47ac10b-58cc-4372-a567-0e02b2c3d479",
    "name": "Monitor LG",
    "quantity": 5,
    "price": 899.99
  }
]
```

### Ajustar Estoque

```bash
curl -X POST http://localhost:3000/api/products/f47ac10b-58cc-4372-a567-0e02b2c3d479/adjust-stock \
  -H "Content-Type: application/json" \
  -d '{
    "type": "decrease",
    "quantity": 2
  }'
```

Tipos: `"increase"` ou `"decrease"`

### Atualizar Produto

```bash
curl -X PUT http://localhost:3000/api/products/f47ac10b-58cc-4372-a567-0e02b2c3d479 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Monitor LG 24\" Atualizado",
    "price": 799.99
  }'
```

### Deletar Produto

```bash
curl -X DELETE http://localhost:3000/api/products/f47ac10b-58cc-4372-a567-0e02b2c3d479
```

---

## 📱 Estrutura de Pastas

### Backend

```
backend/
├── src/
│   ├── domain/                    # Entidades e interfaces
│   │   ├── Product.js             # Entity Product
│   │   └── IProductRepository.js  # Interface de repositório
│   ├── application/               # Casos de uso
│   │   └── usecases.js            # Todos os use cases
│   ├── infrastructure/            # Detalhes técnicos
│   │   ├── DatabaseConnection.js  # Conexão SQLite
│   │   └── SQLiteProductRepository.js  # Repositório
│   ├── presentation/              # HTTP layer
│   │   ├── ProductController.js   # Controllers
│   │   └── routes.js              # Definição de rotas
│   └── index.js                   # Entrada do app
├── tests/                         # Testes
│   └── product.test.js            # Testes unitários
├── features/                      # BDD
│   └── products.feature           # Cenários Gherkin
├── Dockerfile                     # Containerização
├── package.json
└── jest.config.js                 # Config de testes
```

### Frontend

```
src/
├── components/                    # Componentes React
│   ├── ProductForm.jsx            # Formulário
│   └── ProductList.jsx            # Lista de produtos
├── services/                      # Serviços
│   └── ProductService.js          # Client HTTP
├── hooks/                         # Custom Hooks
│   └── useProducts.js             # Hook de produtos
├── App.jsx                        # Componente principal
├── main.jsx                       # Entrada
└── App.css                        # Estilos
```

---

## 🔧 Configuração

### Variáveis de Ambiente

**Backend (.env ou .env.local):**

```env
NODE_ENV=development
PORT=3000
DATABASE_PATH=./data/estoque.db
```

**Frontend (.env.local):**

```env
VITE_API_URL=http://localhost:3000/api
```

### Mudar Porta do Backend

```env
PORT=4000
```

Reiniciar com `npm run backend:dev`

### Mudar URL da API no Frontend

```env
VITE_API_URL=https://api.meusite.com/api
```

Fazer build novo: `npm run frontend:build`

---

## 🐛 Troubleshooting

### Erro: "EADDRINUSE: address already in use :::3000"

Porta já está em uso:

```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### Erro: "Cannot find module 'express'"

Dependências não instaladas:

```bash
cd backend
npm install
cd ..
```

### Erro: "CORS policy: No 'Access-Control-Allow-Origin' header"

Frontend não consegue chamar backend:

1. Verificar se backend está rodando
2. Verificar `VITE_API_URL` correto
3. Verificar CORS no backend `src/presentation/routes.js`

```javascript
app.use(cors()); // Já está configurado
```

### Erro: "Cannot read properties of undefined"

Componente React tentando acessar dados não carregados:

```javascript
// ❌ Ruim - vai quebrar se products não carregou
{products.map(p => p.name)}

// ✅ Bom - verifica antes
{products && products.length > 0 && products.map(p => p.name)}
```

### Banco SQLite corrompido

```bash
# Deletar banco e recriar
rm backend/data/estoque.db

# Reiniciar backend
npm run backend:dev
```

---

## 📊 Dados de Exemplo

Para popular banco com dados:

```bash
cd backend
node seed.js
cd ..
```

Insere 8 produtos de exemplo (notebooks, monitores, periféricos).

---

## 🎯 Próximas Steps

1. **Adicionar autenticação**: JWT, OAuth
2. **Adicionar filtros avançados**: Por preço, quantidade
3. **Exportar dados**: CSV, PDF
4. **Gráficos**: Charts.js, Recharts
5. **Notificações**: Email de baixo estoque
6. **Backup automático**: PostgreSQL, MongoDB
7. **Rate limiting**: Proteção contra abuse
8. **Logging**: Winston, Sentry

---

## 📚 Referências

- [Node.js Docs](https://nodejs.org/docs/)
- [Express Guide](https://expressjs.com/pt-br/)
- [React Docs](https://react.dev)
- [SQLite Docs](https://www.sqlite.org)
- [Clean Architecture](https://blog.cleancoder.com)
- [SOLID Principles](https://en.wikipedia.org/wiki/SOLID)

---

Dúvidas? Consulte `DOCUMENTACAO.md` para detalhes técnicos.
