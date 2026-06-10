// Domain Layer - Product Entity
export class Product {
  constructor(id, name, description, quantity, price, createdAt = new Date()) {
    this.id = id;
    this.name = name;
    this.description = description;
    this.quantity = quantity;
    this.price = price;
    this.createdAt = createdAt;
  }

  // Validações no domínio (Value Object)
  isValid() {
    return (
      this.name && 
      this.name.length > 0 && 
      this.quantity >= 0 && 
      this.price > 0
    );
  }

  // Método de negócio
  decreaseStock(amount) {
    if (amount > this.quantity) {
      throw new Error('Quantidade insuficiente em estoque');
    }
    this.quantity -= amount;
  }

  increaseStock(amount) {
    if (amount < 0) {
      throw new Error('Quantidade deve ser positiva');
    }
    this.quantity += amount;
  }

  // Pattern: Builder
  static builder() {
    return new ProductBuilder();
  }
}

// Design Pattern: Builder
export class ProductBuilder {
  constructor() {
    this.product = null;
  }

  withId(id) {
    this.id = id;
    return this;
  }

  withName(name) {
    this.name = name;
    return this;
  }

  withDescription(description) {
    this.description = description;
    return this;
  }

  withQuantity(quantity) {
    this.quantity = quantity;
    return this;
  }

  withPrice(price) {
    this.price = price;
    return this;
  }

  build() {
    return new Product(
      this.id,
      this.name,
      this.description,
      this.quantity,
      this.price
    );
  }
}
