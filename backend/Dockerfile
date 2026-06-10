# Backend Dockerfile
FROM node:18-alpine

WORKDIR /app

# Copiar package.json e instalar dependências
COPY backend/package.json ./

RUN npm install --omit=dev

# Copiar código
COPY backend/src ./src

# Criar diretório de dados
RUN mkdir -p data

# Expor porta
EXPOSE 3000

# Iniciar aplicação
CMD ["node", "src/index.js"]

# Criar diretório de dados
RUN mkdir -p data

# Expor porta
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/api/health', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Iniciar aplicação
CMD ["node", "src/index.js"]
