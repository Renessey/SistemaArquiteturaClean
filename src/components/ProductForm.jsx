import { useState, useEffect } from 'react';
import { useNotification } from './NotificationProvider';
import './ProductForm.css';

export function ProductForm({ onSubmit, loading, initialData = null, onCancel = null }) {
  const { addNotification } = useNotification();

  const [formData, setFormData] = useState(
    initialData || {
      name: '',
      description: '',
      // String vazia para não exibir 0 ao abrir.
      // Permite digitar valores reais com vírgula (ex.: 35,99).
      quantity: '',
      price: '',
    }
  );

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      // Mantém compatibilidade caso o backend já venha com números.
      setFormData({
        ...initialData,
        quantity: initialData.quantity ?? '',
        price: initialData.price ?? '',
      });
      setErrors({});
    }
  }, [initialData]);

  const parseNumeroBR = (valor) => {
    // Aceita "", números e textos com vírgula.
    if (valor === '' || valor === null || valor === undefined) return NaN;
    return Number(String(valor).trim().replace(',', '.'));
  };

  const validateForm = () => {
    const newErrors = {};

    const nome = String(formData.name ?? '').trim();
    if (!nome) {
      newErrors.name = 'Nome é obrigatório';
    } else if (nome.length < 3) {
      newErrors.name = 'Nome deve ter pelo menos 3 caracteres';
    }

    const quantityNumber = parseNumeroBR(formData.quantity);
    const priceNumber = parseNumeroBR(formData.price);

    if (!Number.isFinite(priceNumber) || priceNumber <= 0) {
      newErrors.price = 'Preço deve ser maior que zero';
    }

    if (!Number.isFinite(quantityNumber) || quantityNumber < 0) {
      newErrors.quantity = 'Quantidade deve ser um número igual ou maior que zero';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    const isNumericField = name === 'price' || name === 'quantity';
    if (isNumericField) {
      // Controlado como string para permitir edição livre ("", "35,99").
      setFormData((prev) => ({ ...prev, [name]: value }));
    } else if (name === 'description' || name === 'name') {
      setFormData((prev) => ({ ...prev, [name]: value }));
    } else if (name === 'someBoolean') {
      setFormData((prev) => ({ ...prev, [name]: value === 'true' }));
    }

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      addNotification('Por favor, corrija os erros no formulário', 'warning');
      return;
    }

    // Converter vírgula para ponto antes de enviar ao backend.
    const payload = {
      ...formData,
      quantity: parseNumeroBR(formData.quantity),
      price: parseNumeroBR(formData.price),
    };

    setIsSubmitting(true);
    try {
      await onSubmit(payload);
      if (!initialData) {
        setFormData({
          name: '',
          description: '',
          quantity: '',
          price: '',
        });
      }
    } catch (error) {
      addNotification(error.message, 'error');
      setErrors({ submit: error.message });
    } finally {
      setIsSubmitting(false);
    }
  };

  const isBusy = isSubmitting || loading;

  return (
    <div className="product-form">
      <form onSubmit={handleSubmit} className="product-form__form">
        <div className="product-form__field">
          <label htmlFor="name" className="product-form__label">
            Nome do Produto <span className="product-form__required">*</span>
          </label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Ex: Notebook Dell..."
            className="product-form__input"
            disabled={isBusy}
          />
          {errors.name && (
            <p className="product-form__error">
              <span>⚠</span> {errors.name}
            </p>
          )}
        </div>

        <div className="product-form__field">
          <label htmlFor="description" className="product-form__label">
            Descrição
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Descrição detalhada do produto..."
            className="product-form__textarea"
            rows="3"
            disabled={isBusy}
          />
        </div>

        <div className="product-form__grid">
          <div className="product-form__field">
            <label htmlFor="quantity" className="product-form__label">
              Quantidade <span className="product-form__required">*</span>
            </label>
            <input
              id="quantity"
              type="text"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              inputMode="decimal"
              placeholder="Ex: 10 ou 10,5"
              className="product-form__input"
              disabled={isBusy}
            />
            {errors.quantity && (
              <p className="product-form__error">
                <span>⚠</span> {errors.quantity}
              </p>
            )}
          </div>

          <div className="product-form__field">
            <label htmlFor="price" className="product-form__label">
              Preço (R$) <span className="product-form__required">*</span>
            </label>
            <input
              id="price"
              type="text"
              name="price"
              value={formData.price}
              onChange={handleChange}
              inputMode="decimal"
              placeholder="Ex: 99,90"
              className="product-form__input"
              disabled={isBusy}
            />
            {errors.price && (
              <p className="product-form__error">
                <span>⚠</span> {errors.price}
              </p>
            )}
          </div>
        </div>

        <div className="product-form__actions">
          <button type="submit" disabled={isBusy} className="product-form__submit">
            {isBusy ? (
              <>
                <span className="product-form__spinner" aria-hidden="true">
                  ⟳
                </span>
                {initialData ? 'Atualizando...' : 'Criando...'}
              </>
            ) : (
              <>
                <span aria-hidden="true">{initialData ? '✎' : '+'}</span>
                {initialData ? 'Atualizar' : 'Criar Produto'}
              </>
            )}
          </button>

          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              disabled={isBusy}
              className="product-form__cancel"
            >
              Cancelar
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

