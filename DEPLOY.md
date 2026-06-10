# 🚀 Guia de Deploy

## Opção 1: Render.com (Recomendado - Mais Fácil)

### Passo 1: Preparar o Repositório GitHub

```bash
# 1. Criar repositório GitHub
git init
git add .
git commit -m "Initial commit: Sistema de Estoque"
git branch -M main
git remote add origin https://github.com/seu-usuario/sistema-estoque.git
git push -u origin main
```

### Passo 2: Deploy via Render

1. Acesse https://render.com
2. Clique em "New" → "Web Service"
3. Conecte seu repositório GitHub
4. Configure:
   - **Name**: `estoque-api` (ou similar)
   - **Root Directory**: `backend`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node src/index.js`
   - **Environment**: 
     ```
     NODE_ENV=production
     PORT=10000
     ```

### Passo 3: Deploy Frontend

1. Novo "Web Service"
2. Selecione o repositório
3. Configure:
   - **Name**: `estoque-front`
   - **Root Directory**: (vazio)
   - **Runtime**: Node
   - **Build Command**: `npm run frontend:build`
   - **Start Command**: `npm run frontend:preview`
   - **Environment**:
     ```
     VITE_API_URL=https://estoque-api.onrender.com/api
     ```

### Resultado

- Frontend: https://estoque-front.onrender.com
- Backend: https://estoque-api.onrender.com/api

---

## Opção 2: Railway.app

### Passo 1: Instalar CLI

```bash
npm install -g @railway/cli
```

### Passo 2: Login

```bash
railway login
```

### Passo 3: Deploy Backend

```bash
cd backend
railway init
railway add
railway up
```

### Passo 4: Deploy Frontend

```bash
cd ..
railway init
railway add
railway up
```

---

## Opção 3: Vercel (Apenas Frontend)

### Passo 1: Deploy Frontend

```bash
npm install -g vercel
vercel
```

Seguir as instruções na tela.

### Passo 2: Configurar Variável de Ambiente

Painel Vercel → Settings → Environment Variables

```
VITE_API_URL = https://sua-api.render.com/api
```

---

## Opção 4: AWS (Mais Complexo)

### Passo 1: ECR - Armazenar Imagens

```bash
# Login no ECR
aws ecr get-login-password --region us-east-1 | \
docker login --username AWS --password-stdin ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com

# Build
docker build -t estoque-backend ./backend
docker build -t estoque-frontend .

# Tag
docker tag estoque-backend:latest \
  ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/estoque-backend:latest

docker tag estoque-frontend:latest \
  ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/estoque-frontend:latest

# Push
docker push ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/estoque-backend:latest
docker push ACCOUNT_ID.dkr.ecr.us-east-1.amazonaws.com/estoque-frontend:latest
```

### Passo 2: ECS - Executar Containers

1. Criar cluster ECS
2. Criar task definitions
3. Criar services
4. Configurar load balancer

---

## Opção 5: Google Cloud Run

### Passo 1: Autenticar

```bash
gcloud auth login
gcloud config set project PROJECT_ID
```

### Passo 2: Deploy Backend

```bash
cd backend
gcloud run deploy estoque-backend \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars NODE_ENV=production
```

### Passo 3: Deploy Frontend

```bash
cd ..
gcloud run deploy estoque-frontend \
  --source . \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --set-env-vars VITE_API_URL=$(gcloud run services describe estoque-backend --region us-central1 --format 'value(status.url)')/api
```

---

## 🔐 Variáveis de Ambiente em Produção

### Backend

```env
NODE_ENV=production
PORT=3000
DATABASE_PATH=./data/estoque.db
```

### Frontend

```env
VITE_API_URL=https://sua-api.com/api
```

---

## ✅ Checklist de Deploy

- [ ] Repositório GitHub criado
- [ ] `.gitignore` configurado
- [ ] `package.json` atualizado
- [ ] Variáveis de ambiente definidas
- [ ] Docker testado localmente
- [ ] Testes passando
- [ ] Build de produção testado
- [ ] Domínio configurado (opcional)
- [ ] SSL/HTTPS habilitado
- [ ] Backups do banco configurados
- [ ] Monitoramento ativo
- [ ] Logs centralizados

---

## 📊 Monitoramento

### Render.com

1. Painel → Environment
2. Aba "Metrics"
3. Visualizar CPU, memória, requisições

### Railway

1. Dashboard → Deployments
2. Visualizar logs em tempo real
3. Alertas configuráveis

### Google Cloud

```bash
gcloud monitoring time-series list \
  --filter 'metric.type="run.googleapis.com/request_count"'
```

---

## 🐛 Troubleshooting Deploy

### API retorna 500

```bash
# Verificar logs
# Render: https://dashboard.render.com/logs
# Railway: railway logs

# Verificar variáveis de ambiente
# Verificar permissões de arquivo
# Verificar conexão com banco
```

### Frontend não carrega

```bash
# Verificar VITE_API_URL
# Verificar CORS no backend
# Verificar certificado SSL
```

### Banco de dados perdido

```bash
# Backup regular
# Usar RDS/Cloud SQL para produção
# Não usar SQLite em produção (apenas desenvolvimento)
```

---

## 🎯 Próximos Passos

1. **Domínio Customizado**: Configurar DNS
2. **SSL/HTTPS**: Certificado Let's Encrypt
3. **CDN**: CloudFlare para cache
4. **CI/CD**: GitHub Actions para deploy automático
5. **Testes**: Testes de carga antes de produção

---

Boa sorte com seu deploy! 🚀
