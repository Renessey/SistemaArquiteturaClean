// Domain Layer - Repository Interface (SOLID: Dependency Inversion)
export class IProductRepository {
  async save(product) {
    throw new Error('Method not implemented');
  }

  async findById(id) {
    throw new Error('Method not implemented');
  }

  async findAll() {
    throw new Error('Method not implemented');
  }

  async update(product) {
    throw new Error('Method not implemented');
  }

  async delete(id) {
    throw new Error('Method not implemented');
  }
}

// Design Pattern: Observer - para notificar mudanças em estoque
export class StockObserver {
  update(product) {
    throw new Error('Method not implemented');
  }
}
