import { Product } from '../domain/Product.js';
import { IProductRepository } from '../domain/IProductRepository.js';
import { DatabaseConnection } from './DatabaseConnection.js';

// Infrastructure Layer - Repository Implementation (SOLID: Dependency Inversion)
export class SQLiteProductRepository extends IProductRepository {
  constructor() {
    super();
    this.db = DatabaseConnection.getInstance();
  }

  async save(product) {
    const sql = `
      INSERT INTO products (id, name, description, quantity, price, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    
    const now = new Date().toISOString();
    await this.db.run(sql, [
      product.id,
      product.name,
      product.description,
      product.quantity,
      product.price,
      now,
      now
    ]);

    return product;
  }

  async findById(id) {
    const sql = 'SELECT * FROM products WHERE id = ?';
    const row = await this.db.get(sql, [id]);
    
    if (!row) return null;

    return new Product(
      row.id,
      row.name,
      row.description,
      row.quantity,
      row.price,
      new Date(row.created_at)
    );
  }

  async findAll() {
    const sql = 'SELECT * FROM products ORDER BY created_at DESC';
    const rows = await this.db.all(sql);

    return rows.map(row => 
      new Product(
        row.id,
        row.name,
        row.description,
        row.quantity,
        row.price,
        new Date(row.created_at)
      )
    );
  }

  async update(product) {
    const sql = `
      UPDATE products 
      SET name = ?, description = ?, quantity = ?, price = ?, updated_at = ?
      WHERE id = ?
    `;

    const now = new Date().toISOString();
    await this.db.run(sql, [
      product.name,
      product.description,
      product.quantity,
      product.price,
      now,
      product.id
    ]);

    return product;
  }

  async delete(id) {
    const sql = 'DELETE FROM products WHERE id = ?';
    await this.db.run(sql, [id]);
    return true;
  }
}
