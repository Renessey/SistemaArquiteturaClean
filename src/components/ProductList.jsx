import { useMemo, useState } from 'react';
import { useNotification } from './NotificationProvider';
import './ProductList.css';


export function ProductList({
  products,
  loading,
  error,
  onEdit,
  onDelete,
  onAdjustStock,
}) {

  const { addNotification } = useNotification();
  const [adjustingId, setAdjustingId] = useState(null);
  const [adjustmentType, setAdjustmentType] = useState('increase');
  const [adjustmentQuantity, setAdjustmentQuantity] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');

  if (error) {
    return (
      <div className="productPanel" style={{ borderColor: 'rgba(239, 68, 68, 0.35)', background: 'rgba(239, 68, 68, 0.08)' }}>
        <p style={{ fontWeight: 950, color: '#991b1b' }}>Erro ao carregar produtos</p>
        <p style={{ marginTop: 6, fontSize: 13, color: 'rgba(153, 27, 27, 0.95)' }}>{error}</p>
      </div>
    );
  }


  if (loading) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '44px 0' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="spinner" />
          <p style={{ fontWeight: 800, color: 'rgba(2, 6, 23, 0.62)' }}>Carregando produtos...</p>
        </div>
      </div>
    );
  }


  if (!products || products.length === 0) {
    return (
      <div className="emptyState">
        <div className="emptyIcon">📦</div>
        <div className="emptyTitle">Nenhum produto cadastrado</div>
        <div className="emptyDesc">Crie seu primeiro produto usando o formulário acima</div>
      </div>
    );
  }


  const handleAdjustStock = async (productId) => {
    try {
      await onAdjustStock(productId, adjustmentType, adjustmentQuantity);
      addNotification('Estoque ajustado com sucesso!', 'success');
      setAdjustingId(null);
      setAdjustmentQuantity(1);
    } catch (error) {
      addNotification(`Erro ao ajustar estoque: ${error.message}`, 'error');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Tem certeza que deseja deletar este produto?')) {
      try {
        await onDelete(id);
        addNotification('Produto removido com sucesso!', 'success');
      } catch (error) {
        addNotification(`Erro ao remover produto: ${error.message}`, 'error');
      }
    }
  };

  // Cálculos
  // "Valor Total" deve ser a soma do valor (preço * quantidade) de todos os produtos cadastrados.
  const filteredProducts = (products || [])
    .filter((p) => p?.name?.toLowerCase().includes(searchTerm.trim().toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'name') return (a?.name || '').localeCompare(b?.name || '');
      if (sortBy === 'quantity') return (b?.quantity || 0) - (a?.quantity || 0);
      if (sortBy === 'price') return (b?.price || 0) - (a?.price || 0);
      return 0;
    });

  const totalValue = (products || []).reduce(
  (sum, p) => sum + (Number(p?.price) || 0),
  0
);

  

  const formatBRL = (value) => {
    try {
      return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    } catch {
      return `R$ ${Number(value).toFixed(2)}`;
    }
  };

  const lowStockCount = filteredProducts.filter((p) => (p.quantity || 0) < 5).length;

  return (
    <div className="productListRoot">
      {/* Estatísticas */}
      <div className="productListStats">
        <div className="productStat">
          <div className="productStat__label">Total de Produtos</div>
          <div className="productStat__value">{filteredProducts.length}</div>
        </div>
        <div className="productStat productStat--warning">
          <div className="productStat__label">Baixo Estoque</div>
          <div className="productStat__value">{lowStockCount}</div>
        </div>

        <div className="productStat">
          <div className="productStat__label">Valor Total</div>
          <div className="productStat__value">{formatBRL(totalValue)}</div>
        </div>
      </div>

      {/* Filtros */}
      <div className="productPanel">
        <div className="productFilters">
          <div className="productField">
            <label>🔍 Pesquisar</label>
            <input
              className="productInput"
              type="text"
              placeholder="Digite o nome do produto..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="productField">
            <label>📊 Ordenar por</label>
            <select
              className="productSelect"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="name">Nome (A-Z)</option>
              <option value="quantity">Quantidade (decrescente)</option>
              <option value="price">Preço (maior primeiro)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lista de Produtos */}
      <div className="productList">
        {filteredProducts.map((product) => {
          const isLow = (product.quantity || 0) < 5;

          return (
            <div key={product.id} className="productCard">
              <div className="productCardGrid">
                {/* Informações */}
                <div>
                  <div className="productName">{product.name}</div>
                  {product.description && <div className="productDesc">{product.description}</div>}
                  <div className="productMeta">ID: {product.id.slice(0, 8)}...</div>
                </div>

                {/* Quantidade */}
                <div>
                  <div className="productLabel">QUANTIDADE</div>
                  <div className="productRow">
                    <div className={`badge ${isLow ? 'badge--warning' : 'badge--success'}`}>{product.quantity}</div>
                    {isLow && <span className="lowHint">⚠ Baixo</span>}
                  </div>
                </div>

                {/* Preço */}
                <div>
                  <div className="productLabel">PREÇO</div>
                  <div className="priceValue">R$ {parseFloat(product.price).toFixed(2)}</div>
                </div>

                {/* Ações */}
                <div className="actions">
                  {adjustingId === product.id ? (
                    <div className="adjustForm">
                      <div className="productField">
                        <select
                          className="productSelect"
                          value={adjustmentType}
                          onChange={(e) => setAdjustmentType(e.target.value)}
                        >
                          <option value="increase">Adicionar (+)</option>
                          <option value="decrease">Remover (-)</option>
                        </select>
                      </div>

                      <div className="productField adjustQty">
                        <input
                          className="productInput"
                          type="number"
                          value={adjustmentQuantity}
                          onChange={(e) => setAdjustmentQuantity(parseFloat(e.target.value) || 0)}
                          min="1"
                        />
                      </div>

                      <button
                        className="btn btnSuccess"
                        onClick={() => handleAdjustStock(product.id)}
                        title="Confirmar"
                      >
                        ✓
                      </button>
                      <button
                        className="btn btnSecondary"
                        onClick={() => setAdjustingId(null)}
                        title="Cancelar"
                      >
                        ✕
                      </button>
                    </div>
                  ) : (
                    <div className="actionsInline">
                      <button
                        className="btn btnPrimary"
                        onClick={() => setAdjustingId(product.id)}
                        title="Ajustar estoque"
                      >
                      Estoque
                      </button>
                      <button
                        className="btn btnSecondary"
                        onClick={() => onEdit(product)}
                        title="Editar"
                      >
                      Editar
                      </button>
                      <button
                        className="btn btnDanger"
                        onClick={() => handleDelete(product.id)}
                        title="Deletar"
                      >
                      Deletar
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

