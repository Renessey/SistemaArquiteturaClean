import { useState, useEffect } from 'react';
import { useNotification } from './NotificationProvider';

export function ProductForm({ onSubmit, loading, initialData = null, onCancel = null }) {
  const { addNotification } = useNotification();
  const [formData, setFormData] = useState(
    initialData || {
      name: '',
      description: '',
      quantity: 0,
      price: 0,
    }
  );
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
      setErrors({});
    }
  }, [initialData]);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Nome deve ter pelo menos 3 caracteres';
    }

    if (formData.price <= 0) {
      newErrors.price = 'Preço deve ser maior que zero';
    }

    if (formData.quantity < 0) {
      newErrors.quantity = 'Quantidade não pode ser negativa';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'quantity' ? parseFloat(value) || 0 : value,
    }));
    // Limpar erro do campo ao editar
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      addNotification('Por favor, corrija os erros no formulário', 'warning');
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      if (!initialData) {
        setFormData({
          name: '',
          description: '',
          quantity: 0,
          price: 0,
        });
      }
    } catch (error) {
      addNotification(error.message, 'error');
      setErrors({ submit: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Campo Nome */}
        <div>
          <label htmlFor="name" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Nome do Produto <span className="text-danger-500">*</span>
          </label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Ex: Notebook Dell..."
            className={`input-field ${errors.name ? 'ring-2 ring-danger-500' : ''}`}
            disabled={isSubmitting || loading}
          />
          {errors.name && (
            <p className="text-danger-500 text-sm font-medium mt-1 flex items-center gap-1">
              <span>⚠</span> {errors.name}
            </p>
          )}
        </div>

        {/* Campo Descrição */}
        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
            Descrição
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Descrição detalhada do produto..."
            className="input-field resize-vertical"
            rows="3"
            disabled={isSubmitting || loading}
          />
        </div>

        {/* Quantidade e Preço */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="quantity" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Quantidade <span className="text-danger-500">*</span>
            </label>
            <input
              id="quantity"
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="0"
              step="1"
              className={`input-field ${errors.quantity ? 'ring-2 ring-danger-500' : ''}`}
              disabled={isSubmitting || loading}
            />
            {errors.quantity && (
              <p className="text-danger-500 text-sm font-medium mt-1">⚠ {errors.quantity}</p>
            )}
          </div>

          <div>
            <label htmlFor="price" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Preço (R$) <span className="text-danger-500">*</span>
            </label>
            <input
              id="price"
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              min="0.01"
              step="0.01"
              className={`input-field ${errors.price ? 'ring-2 ring-danger-500' : ''}`}
              disabled={isSubmitting || loading}
            />
            {errors.price && (
              <p className="text-danger-500 text-sm font-medium mt-1">⚠ {errors.price}</p>
            )}
          </div>
        </div>

        {/* Botões de Ação */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={isSubmitting || loading}
            className="btn-primary flex-1 flex items-center justify-center gap-2"
          >
            {isSubmitting || loading ? (
              <>
                <span className="animate-spin">⟳</span>
                {initialData ? 'Atualizando...' : 'Criando...'}
              </>
            ) : (
              <>
                <span>{initialData ? '✎' : '+'}</span>
                {initialData ? 'Atualizar' : 'Criar Produto'}
              </>
            )}
          </button>
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting || loading}
              className="btn-secondary flex-1"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
