#!/bin/bash

# Script de inicialização do projeto

echo "🚀 Inicializando Sistema de Estoque..."

# Instalar dependências do frontend
echo "📦 Instalando dependências do frontend..."
npm install

# Instalar dependências do backend
echo "📦 Instalando dependências do backend..."
cd backend
npm install
cd ..

# Criar diretório de dados
mkdir -p backend/data

echo "✅ Inicialização concluída!"
echo ""
echo "🚀 Para começar:"
echo "   Terminal 1: npm run backend:dev"
echo "   Terminal 2: npm run frontend:dev"
echo ""
echo "📍 Acesse:"
echo "   Frontend: http://localhost:5173"
echo "   Backend:  http://localhost:3000/api"
