# 🚀 PRIMEIRA EXECUÇÃO - GUIA RÁPIDO

## ⚡ 3 Passos para Começar (10 minutos)

### Passo 1: Instalar Dependências (5 min)

**Windows (PowerShell):**
```powershell
# Opção A: Usar script de inicialização (recomendado)
.\init.ps1

# Opção B: Comandos manuais
npm install
cd backend
npm install
cd ..
```

**Mac/Linux (Bash):**
```bash
# Opção A: Usar script de inicialização
bash init.sh

# Opção B: Comandos manuais
npm install
cd backend
npm install
cd ..
```

✅ **Resultado esperado**: Sem erros, pastas `node_modules` criadas

---

### Passo 2: Iniciar Backend (Terminal 1)

```bash
cd backend
npm run dev
```

**Resultado esperado**:
```
✅ Server running on http://localhost:3000
✅ Database initialized
✅ API ready at /api
```

---

### Passo 3: Iniciar Frontend (Terminal 2)

```bash
npm run dev
```

**Resultado esperado**:
```
✅ Vite Server running on http://localhost:5173
✅ Ready for development
```

---

## 🌐 Acessar a Aplicação

| Componente | URL | O que faz |
|-----------|-----|----------|
| **Frontend** | http://localhost:5173 | Interface da aplicação |
| **API** | http://localhost:3000/api | Servidor backend |
| **Health Check** | http://localhost:3000/api/health | Verificar status |

---

## 🧪 Testar Endpoints da API

### Opção 1: Postman (GUI - recomendado)

1. Baixe [Postman](https://www.postman.com/downloads/)
2. Importe os endpoints abaixo

### Opção 2: cURL (Terminal)

```bash
# 1️⃣ Listar produtos
curl http://localhost:3000/api/products

# 2️⃣ Criar produto
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Notebook",
    "description": "Notebook 15 polegadas",
    "price": 3500,
    "quantity": 10
  }'

# 3️⃣ Obter produto específico
curl http://localhost:3000/api/products/{ID}

# 4️⃣ Atualizar produto
curl -X PUT http://localhost:3000/api/products/{ID} \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Notebook Atualizado",
    "price": 3200,
    "quantity": 8
  }'

# 5️⃣ Ajustar estoque
curl -X POST http://localhost:3000/api/products/{ID}/adjust-stock \
  -H "Content-Type: application/json" \
  -d '{"quantity": 5}'

# 6️⃣ Deletar produto
curl -X DELETE http://localhost:3000/api/products/{ID}

# 7️⃣ Health check
curl http://localhost:3000/api/health
```

### Opção 3: Interface Web

1. Abra http://localhost:5173
2. Use os formulários para CRUD
3. Veja dados sendo sincronizados em tempo real

---

## 🧪 Rodar Testes

### Testes Unitários

```bash
# Executar testes uma vez
npm run backend:test

# Executar com cobertura
npm run backend:test -- --coverage

# Modo watch (reexecuta ao salvar)
npm run backend:test -- --watch
```

**Resultado esperado**: ✅ Todos os testes passando

---

## 🐳 Docker (Opcional)

Se tiver Docker instalado, pode testar em container:

```bash
# Build das imagens
npm run docker:build

# Iniciar serviços
npm run docker:up

# Acessar
# Frontend: http://localhost
# Backend: http://localhost/api

# Parar serviços
npm run docker:down
```

---

## ✅ Checklist de Primeira Execução

- [ ] Node.js instalado (verificar: `node -v`)
- [ ] npm instalado (verificar: `npm -v`)
- [ ] Dependências instaladas (sem erros)
- [ ] Backend rodando em `http://localhost:3000`
- [ ] Frontend rodando em `http://localhost:5173`
- [ ] Conseguiu criar produto via UI ou API
- [ ] Conseguiu listar produtos
- [ ] Conseguiu editar produto
- [ ] Conseguiu deletar produto

---

## 🆘 Problemas Comuns

### ❌ Erro: "Port already in use"

**Solução**:
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :3000
kill -9 <PID>
```

### ❌ Erro: "Module not found"

**Solução**:
```bash
cd backend
rm -rf node_modules
npm install
```

### ❌ Erro: "CORS error"

**Solução**:
- Verificar se backend está rodando
- Verificar URL da API em `vite.config.js`
- Verificar CORS no `backend/src/index.js`

### ❌ Banco de dados corrompido

**Solução**:
```bash
rm backend/data/estoque.db
npm run backend:dev
```

### ❌ Frontend em branco ou erro 404

**Solução**:
- Verificar se backend está rodando
- Verificar console do navegador (F12)
- Limpar cache: Ctrl+Shift+Delete

---

## 🎯 Próximas Etapas

### Curto Prazo (Hoje)

1. ✅ Executar aplicação com sucesso
2. ✅ Testar CRUD via UI
3. ✅ Testar APIs com cURL/Postman
4. ✅ Rodar testes

### Médio Prazo (Esta Semana)

1. 📖 Ler documentação (COMECE_AQUI.md → DOCUMENTACAO.md)
2. 🔍 Explorar código (começar por `backend/src/domain/Product.js`)
3. 🧪 Rodar testes com cobertura
4. 🐳 Testar Docker

### Longo Prazo (Este Mês)

1. 🚀 Deploy em servidor (Render/Railway)
2. 🔒 Adicionar autenticação
3. 📊 Adicionar relatórios
4. 📧 Adicionar notificações

---

## 📚 Documentação por Uso

**Se você quer...**

| Objetivo | Arquivo | Tempo |
|----------|---------|-------|
| Começar rapidamente | COMECE_AQUI.md | 5 min |
| Entender o projeto | README.md | 5 min |
| Usar a aplicação | GUIA_USO.md | 10 min |
| Explorar código | DOCUMENTACAO.md | 20 min |
| Entender arquitetura | ARCHITECTURE.md | 15 min |
| Aprender SOLID | SOLID.md | 20 min |
| Ver padrões | DESIGN_PATTERNS.md | 20 min |
| Rodar testes | TDD.md | 15 min |
| Fazer deploy | DEPLOY.md | 15 min |
| Verificar requisitos | CHECKLIST.md | 5 min |

---

## 💡 Dicas Importantes

### 1️⃣ Salve seus arquivos!
A aplicação tem recarregamento automático (hot reload)

### 2️⃣ Use dois terminais
Um para backend, outro para frontend

### 3️⃣ Não feche os terminais
Eles mantêm os serviços rodando

### 4️⃣ Abra DevTools (F12)
Veja erros no Console

### 5️⃣ Limpe cache se tiver problemas
Ctrl+Shift+Delete no navegador

---

## 🎓 Aprendizado

Este projeto tem muito código para explorar. Sugestão de ordem:

1. **Product.js** - Entenda a entidade principal
2. **IProductRepository.js** - Veja a interface
3. **usecases.js** - Veja lógica de negócio
4. **ProductService.js** - Veja padrão Adapter
5. **ProductController.js** - Veja handlers HTTP
6. **routes.js** - Veja injeção de dependência

---

## 🎉 Você Conseguiu!

Se chegou até aqui e tudo está funcionando:

✅ Aplicação rodando
✅ APIs respondendo
✅ Frontend funcional
✅ Banco de dados funcionando
✅ Pronto para desenvolvimento!

---

**Próximo passo**: Abra COMECE_AQUI.md ou comece a explorar o código!

---

*Boa sorte! 🚀*
