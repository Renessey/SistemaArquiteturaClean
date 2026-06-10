#!/usr/bin/env pwsh
# Script de Inicialização do Sistema de Estoque
# Uso: ./init.ps1

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║   🎉 Sistema de Estoque - Script de Inicialização     ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# 1. Verificar Node.js
Write-Host "📋 Verificando pré-requisitos..." -ForegroundColor Yellow
$nodeVersion = node -v
$npmVersion = npm -v

if ($nodeVersion) {
    Write-Host "✅ Node.js $nodeVersion encontrado" -ForegroundColor Green
} else {
    Write-Host "❌ Node.js não encontrado. Instale em nodejs.org" -ForegroundColor Red
    exit 1
}

if ($npmVersion) {
    Write-Host "✅ npm $npmVersion encontrado" -ForegroundColor Green
} else {
    Write-Host "❌ npm não encontrado" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "📦 Instalando dependências..." -ForegroundColor Yellow

# 2. Instalar dependências root
Write-Host "`n→ Instalando dependências da raiz..." -ForegroundColor Cyan
npm install --legacy-peer-deps

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erro ao instalar dependências da raiz" -ForegroundColor Red
    exit 1
}

# 3. Instalar dependências backend
Write-Host "`n→ Instalando dependências do backend..." -ForegroundColor Cyan
cd backend
npm install --legacy-peer-deps

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erro ao instalar dependências do backend" -ForegroundColor Red
    cd ..
    exit 1
}

cd ..

# 4. Instalar dependências frontend
Write-Host "`n→ Instalando dependências do frontend..." -ForegroundColor Cyan
npm install --legacy-peer-deps

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Erro ao instalar dependências do frontend" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "✅ Todas as dependências instaladas com sucesso!" -ForegroundColor Green

Write-Host ""
Write-Host "╔════════════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║   🚀 PRÓXIMAS ETAPAS                                   ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""

Write-Host "1️⃣  Abra dois terminais:" -ForegroundColor Yellow
Write-Host ""

Write-Host "   Terminal 1 (Backend):" -ForegroundColor Cyan
Write-Host "   cd backend" -ForegroundColor Gray
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""

Write-Host "   Terminal 2 (Frontend):" -ForegroundColor Cyan
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""

Write-Host "2️⃣  Acesse no navegador:" -ForegroundColor Yellow
Write-Host "   🌐 Frontend: http://localhost:5173" -ForegroundColor Cyan
Write-Host "   📡 Backend:  http://localhost:3000/api" -ForegroundColor Cyan
Write-Host ""

Write-Host "3️⃣  Rodar testes (opcional):" -ForegroundColor Yellow
Write-Host "   npm run backend:test" -ForegroundColor Gray
Write-Host ""

Write-Host "4️⃣  Docker (opcional):" -ForegroundColor Yellow
Write-Host "   npm run docker:build" -ForegroundColor Gray
Write-Host "   npm run docker:up" -ForegroundColor Gray
Write-Host ""

Write-Host "📚 Documentação:" -ForegroundColor Yellow
Write-Host "   • COMECE_AQUI.md - Leia primeiro!" -ForegroundColor Cyan
Write-Host "   • README.md - Visão geral" -ForegroundColor Cyan
Write-Host "   • GUIA_USO.md - Como usar" -ForegroundColor Cyan
Write-Host ""

Write-Host "🎯 Status:" -ForegroundColor Green
Write-Host "   ✅ Projeto pronto para desenvolvimento" -ForegroundColor Green
Write-Host "   ✅ Todas as dependências instaladas" -ForegroundColor Green
Write-Host "   ✅ Pronto para usar" -ForegroundColor Green
Write-Host ""

Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "💡 Dica: Leia COMECE_AQUI.md para mais detalhes" -ForegroundColor Yellow
Write-Host "═══════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host ""
