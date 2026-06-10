import { DatabaseConnection } from './src/infrastructure/DatabaseConnection.js';
import { SQLiteProductRepository } from './src/infrastructure/SQLiteProductRepository.js';
import { Product } from './src/domain/Product.js';
import { v4 as uuidv4 } from 'uuid';

// Script para popular banco de dados com dados de exemplo

async function seedDatabase() {
  console.log('🌱 Iniciando seed do banco de dados...');

  const repository = new SQLiteProductRepository();

  const products = [
    new Product(
      uuidv4(),
      'Notebook Dell',
      'Notebook 15 polegadas, Intel i7, 16GB RAM',
      5,
      3500.00
    ),
    new Product(
      uuidv4(),
      'Monitor LG 24"',
      'Monitor Full HD, 60Hz',
      12,
      800.00
    ),
    new Product(
      uuidv4(),
      'Teclado Mecânico',
      'Teclado RGB, switches Cherry MX',
      25,
      450.00
    ),
    new Product(
      uuidv4(),
      'Mouse Gamer Logitech',
      'Mouse com 8 botões programáveis',
      30,
      280.00
    ),
    new Product(
      uuidv4(),
      'Webcam HD',
      'Webcam Full HD, microfone integrado',
      8,
      220.00
    ),
    new Product(
      uuidv4(),
      'SSD 1TB NVMe',
      'SSD M.2 NVMe, 3500MB/s',
      15,
      550.00
    ),
    new Product(
      uuidv4(),
      'Headset Wireless',
      'Headset com cancelamento de ruído',
      10,
      350.00
    ),
    new Product(
      uuidv4(),
      'Mousepad XL',
      'Mousepad grande, base antiderrapante',
      40,
      95.00
    ),
  ];

  try {
    for (const product of products) {
      await repository.save(product);
      console.log(`✅ Produto criado: ${product.name}`);
    }
    console.log(`\n✅ Seed concluído! ${products.length} produtos inseridos.`);
    process.exit(0);
  } catch (error) {
    console.error('❌ Erro ao fazer seed:', error);
    process.exit(1);
  }
}

seedDatabase();
