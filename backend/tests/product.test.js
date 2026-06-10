// Tests - TDD (Test Driven Development)
import { Product, ProductBuilder } from '../src/domain/Product.js';

describe('Product Entity Tests', () => {
  describe('Product Creation', () => {
    test('should create a valid product', () => {
      const product = new Product('1', 'Notebook', 'Notebook 15 polegadas', 10, 2500);
      expect(product.id).toBe('1');
      expect(product.name).toBe('Notebook');
      expect(product.quantity).toBe(10);
      expect(product.price).toBe(2500);
    });

    test('should validate a product', () => {
      const validProduct = new Product('1', 'Notebook', 'Desc', 10, 2500);
      expect(validProduct.isValid()).toBe(true);
    });

    test('should invalidate product with empty name', () => {
      const invalidProduct = new Product('1', '', 'Desc', 10, 2500);
      expect(invalidProduct.isValid()).toBe(false);
    });

    test('should invalidate product with negative quantity', () => {
      const invalidProduct = new Product('1', 'Notebook', 'Desc', -5, 2500);
      expect(invalidProduct.isValid()).toBe(false);
    });

    test('should invalidate product with invalid price', () => {
      const invalidProduct = new Product('1', 'Notebook', 'Desc', 10, 0);
      expect(invalidProduct.isValid()).toBe(false);
    });
  });

  describe('Stock Management', () => {
    test('should increase stock', () => {
      const product = new Product('1', 'Notebook', 'Desc', 10, 2500);
      product.increaseStock(5);
      expect(product.quantity).toBe(15);
    });

    test('should decrease stock', () => {
      const product = new Product('1', 'Notebook', 'Desc', 10, 2500);
      product.decreaseStock(3);
      expect(product.quantity).toBe(7);
    });

    test('should throw error when decreasing with insufficient stock', () => {
      const product = new Product('1', 'Notebook', 'Desc', 10, 2500);
      expect(() => product.decreaseStock(15)).toThrow('Quantidade insuficiente em estoque');
    });

    test('should throw error when increasing with negative quantity', () => {
      const product = new Product('1', 'Notebook', 'Desc', 10, 2500);
      expect(() => product.increaseStock(-5)).toThrow('Quantidade deve ser positiva');
    });
  });
});

describe('ProductBuilder Pattern Tests', () => {
  test('should build product using builder', () => {
    const product = ProductBuilder.builder()
      .withId('123')
      .withName('Notebook')
      .withDescription('Notebook 15"')
      .withQuantity(10)
      .withPrice(2500)
      .build();

    expect(product.id).toBe('123');
    expect(product.name).toBe('Notebook');
    expect(product.quantity).toBe(10);
    expect(product.price).toBe(2500);
  });

  test('should validate built product', () => {
    const product = ProductBuilder.builder()
      .withId('123')
      .withName('Notebook')
      .withDescription('Notebook 15"')
      .withQuantity(10)
      .withPrice(2500)
      .build();

    expect(product.isValid()).toBe(true);
  });
});

describe('Use Cases Tests', () => {
  test('should validate create product input', () => {
    // Mock repository
    const mockRepository = {
      save: jest.fn().mockResolvedValue({ id: '1' })
    };

    const { CreateProductUseCase } = require('../src/application/usecases.js');
    const useCase = new CreateProductUseCase(mockRepository);

    expect(() => useCase.execute({ name: '', price: 100, quantity: 10 }))
      .rejects.toThrow('Nome do produto é obrigatório');
  });

  test('should validate product price', () => {
    const mockRepository = {
      save: jest.fn().mockResolvedValue({ id: '1' })
    };

    const { CreateProductUseCase } = require('../src/application/usecases.js');
    const useCase = new CreateProductUseCase(mockRepository);

    expect(() => useCase.execute({ name: 'Notebook', price: -100, quantity: 10 }))
      .rejects.toThrow('Preço deve ser maior que zero');
  });

  test('should validate product quantity', () => {
    const mockRepository = {
      save: jest.fn().mockResolvedValue({ id: '1' })
    };

    const { CreateProductUseCase } = require('../src/application/usecases.js');
    const useCase = new CreateProductUseCase(mockRepository);

    expect(() => useCase.execute({ name: 'Notebook', price: 2500, quantity: -5 }))
      .rejects.toThrow('Quantidade não pode ser negativa');
  });
});
