import { Product, ProductBuilder } from '../domain/Product.js';
import { v4 as uuidv4 } from 'uuid';

// Application Layer - Use Cases (SOLID: Single Responsibility)

export class CreateProductUseCase {
  constructor(repository) {
    this.repository = repository;
  }

  async execute(input) {
    // Validação (Clean Code: Validação explícita)
    if (!input.name || input.name.trim().length === 0) {
      throw new Error('Nome do produto é obrigatório');
    }
    if (input.price <= 0) {
      throw new Error('Preço deve ser maior que zero');
    }
    if (input.quantity < 0) {
      throw new Error('Quantidade não pode ser negativa');
    }

    // Design Pattern: Builder
    const product = Product.builder()
      .withId(uuidv4())
      .withName(input.name.trim())
      .withDescription(input.description || '')
      .withQuantity(input.quantity)
      .withPrice(parseFloat(input.price))
      .build();

    // Validação de negócio
    if (!product.isValid()) {
      throw new Error('Dados do produto inválidos');
    }

    return this.repository.save(product);
  }
}

// Application Layer - Use Cases
export class GetProductUseCase {
  constructor(repository) {
    this.repository = repository;
  }

  async execute(id) {
    if (!id) {
      throw new Error('ID do produto é obrigatório');
    }
    const product = await this.repository.findById(id);
    if (!product) {
      throw new Error('Produto não encontrado');
    }
    return product;
  }
}

// Application Layer - Use Cases
export class ListProductsUseCase {
  constructor(repository) {
    this.repository = repository;
  }

  async execute() {
    return this.repository.findAll();
  }
}

// Application Layer - Use Cases
export class UpdateProductUseCase {
  constructor(repository) {
    this.repository = repository;
  }

  async execute(id, input) {
    const product = await this.repository.findById(id);
    if (!product) {
      throw new Error('Produto não encontrado');
    }

    // Atualizar apenas campos válidos
    if (input.name) product.name = input.name.trim();
    if (input.description !== undefined) product.description = input.description;
    if (input.quantity >= 0) product.quantity = input.quantity;
    if (input.price > 0) product.price = parseFloat(input.price);

    if (!product.isValid()) {
      throw new Error('Dados do produto inválidos');
    }

    return this.repository.update(product);
  }
}

// Application Layer - Use Cases
export class DeleteProductUseCase {
  constructor(repository) {
    this.repository = repository;
  }

  async execute(id) {
    const product = await this.repository.findById(id);
    if (!product) {
      throw new Error('Produto não encontrado');
    }
    return this.repository.delete(id);
  }
}

// Application Layer - Use Cases - Ajuste de Estoque
export class AdjustStockUseCase {
  constructor(repository) {
    this.repository = repository;
    this.observers = [];
  }

  addObserver(observer) {
    this.observers.push(observer);
  }

  notifyObservers(product) {
    this.observers.forEach(observer => observer.update(product));
  }

  async execute(id, type, quantity) {
    if (!['increase', 'decrease'].includes(type)) {
      throw new Error('Tipo de ajuste inválido');
    }

    const product = await this.repository.findById(id);
    if (!product) {
      throw new Error('Produto não encontrado');
    }

    try {
      if (type === 'increase') {
        product.increaseStock(quantity);
      } else {
        product.decreaseStock(quantity);
      }
    } catch (error) {
      throw new Error(`Erro ao ajustar estoque: ${error.message}`);
    }

    const updated = await this.repository.update(product);
    this.notifyObservers(updated);
    return updated;
  }
}
