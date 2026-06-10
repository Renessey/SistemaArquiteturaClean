import { useEffect, useState } from 'react';
import { ProductForm } from './components/ProductForm.jsx';
import { ProductList } from './components/ProductList.jsx';
import { useProducts } from './hooks/useProducts.js';
import { productService } from './services/ProductService.js';
import './App.css';

export default function App() {
  const { products, loading, error, fetchProducts, addProduct, removeProduct, updateProduct, adjustProductStock } = useProducts();
  const [editingProduct, setEditingProduct] = useState(null);
  const [formLoading, setFormLoading] = useState(false);
  const [apiStatus, setApiStatus] = useState('checking');

  // Verificar status da API e carregar produtos ao montar
  useEffect(() => {
    const initializeApp = async () => {
      try {
        await productService.checkHealth();
        setApiStatus('connected');
      } catch {
        setApiStatus('disconnected');
      }

      try {
        await fetchProducts();
      } catch (err) {
        console.error('Erro ao carregar produtos:', err);
      }
    };

    initializeApp();
  }, []);

  // Carregar produtos periodicamente
  useEffect(() => {
    const interval = setInterval(() => {
      fetchProducts().catch(console.error);
    }, 30000); // A cada 30 segundos

    return () => clearInterval(interval);
  }, [fetchProducts]);

  const handleCreateProduct = async (formData) => {
    setFormLoading(true);
    try {
      await addProduct(formData);
      alert('Produto criado com sucesso!');
    } catch (err) {
      alert(`Erro ao criar produto: ${err.message}`);
    } finally {
      setFormLoading(false);
    }
  };

  const handleUpdateProduct = async (formData) => {
    setFormLoading(true);
    try {
      await updateProduct(editingProduct.id, formData);
      alert('Produto atualizado com sucesso!');
      setEditingProduct(null);
    } catch (err) {
      alert(`Erro ao atualizar produto: ${err.message}`);
    } finally {
      setFormLoading(false);
    }
  };

  const handleDeleteProduct = async (id) => {
    try {
      await removeProduct(id);
      alert('Produto removido com sucesso!');
    } catch (err) {
      alert(`Erro ao remover produto: ${err.message}`);
    }
  };

  const handleAdjustStock = async (id, type, quantity) => {
    try {
      await adjustProductStock(id, type, quantity);
      alert('Estoque ajustado com sucesso!');
    } catch (err) {
      throw err;
    }
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingProduct(null);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="app-header-content">
          <h1 className="app-title">📦 Sistema de Estoque</h1>
          <div className="app-status-badge">
            <span
              className="app-status-dot"
              style={{
                backgroundColor:
                  apiStatus === 'connected'
                    ? '#28a745'
                    : apiStatus === 'checking'
                      ? '#ffc107'
                      : '#dc3545',
              }}
            />
            {apiStatus === 'connected'
              ? 'API Conectada'
              : apiStatus === 'checking'
                ? 'Verificando...'
                : 'API Desconectada'}
          </div>
        </div>
      </header>

      <main className="app-main">
        <section className="app-section">
          {editingProduct && (
            <div className="app-editing-header">
              <h2>✏️ Editando: {editingProduct.name}</h2>
              <button onClick={handleCancelEdit} className="app-cancel-edit-btn">
                Cancelar
              </button>
            </div>
          )}
          <ProductForm
            onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct}
            loading={formLoading}
            initialData={editingProduct}
          />
        </section>

        <section className="app-section">
          <ProductList
            products={products}
            loading={loading}
            error={error}
            onEdit={handleEditClick}
            onDelete={handleDeleteProduct}
            onAdjustStock={handleAdjustStock}
          />
        </section>
      </main>

      <footer className="app-footer">
        <p>Sistema de Estoque © 2024 - Desenvolvido com React + Node.js + SQLite</p>
      </footer>
    </div>

  );
}

