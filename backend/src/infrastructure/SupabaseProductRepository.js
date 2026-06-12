import { Product } from '../domain/Product.js';
import { IProductRepository } from '../domain/IProductRepository.js';
import { SupabaseConnection } from './SupabaseConnection.js';

// Infrastructure Layer - Repository Supabase
// SOLID: implementação da interface de repositório (inversão de dependência)
export class SupabaseProductRepository extends IProductRepository {
  constructor() {
    super();
    this.supabase = SupabaseConnection.getInstance().getClient();
  }

  async save(product) {
    // Mantém contrato da entidade
    const { error } = await this.supabase.from('products').insert({
      id: product.id,
      name: product.name,
      description: product.description,
      quantity: product.quantity,
      price: product.price,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    });

    if (error) {
      throw new Error(`Erro ao salvar produto: ${error.message}`);
    }

    return product;
  }

  async findById(id) {
    const { data, error } = await this.supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) {
      throw new Error(`Erro ao buscar produto: ${error.message}`);
    }

    if (!data) return null;

    return new Product(
      data.id,
      data.name,
      data.description,
      data.quantity,
      data.price,
      data.created_at ? new Date(data.created_at) : new Date()
    );
  }

  async findAll() {
    const { data, error } = await this.supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw new Error(`Erro ao listar produtos: ${error.message}`);
    }

    return (data || []).map(
      (row) =>
        new Product(
          row.id,
          row.name,
          row.description,
          row.quantity,
          row.price,
          row.created_at ? new Date(row.created_at) : new Date()
        )
    );
  }

  async update(product) {
    const { error } = await this.supabase
      .from('products')
      .update({
        name: product.name,
        description: product.description,
        quantity: product.quantity,
        price: product.price,
        updated_at: new Date().toISOString(),
      })
      .eq('id', product.id);

    if (error) {
      throw new Error(`Erro ao atualizar produto: ${error.message}`);
    }

    return product;
  }

  async delete(id) {
    const { error } = await this.supabase.from('products').delete().eq('id', id);

    if (error) {
      throw new Error(`Erro ao excluir produto: ${error.message}`);
    }

    return true;
  }
}

