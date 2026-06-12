import express from 'express';
import {
  CreateProductUseCase,
  GetProductUseCase,
  ListProductsUseCase,
  UpdateProductUseCase,
  DeleteProductUseCase,
  AdjustStockUseCase
} from '../application/usecases.js';
import { ProductController } from './ProductController.js';
import { SupabaseProductRepository } from '../infrastructure/SupabaseProductRepository.js';


export function setupRoutes(app) {
  const router = express.Router();
  
  // Injeção de Dependência (SOLID: Dependency Inversion)
  const repository = new SupabaseProductRepository();

  
  const createProductUseCase = new CreateProductUseCase(repository);
  const getProductUseCase = new GetProductUseCase(repository);
  const listProductsUseCase = new ListProductsUseCase(repository);
  const updateProductUseCase = new UpdateProductUseCase(repository);
  const deleteProductUseCase = new DeleteProductUseCase(repository);
  const adjustStockUseCase = new AdjustStockUseCase(repository);

  const controller = new ProductController(
    createProductUseCase,
    getProductUseCase,
    listProductsUseCase,
    updateProductUseCase,
    deleteProductUseCase,
    adjustStockUseCase
  );

  // Rotas de Produtos
  router.post('/products', (req, res) => controller.create(req, res));
  router.get('/products', (req, res) => controller.list(req, res));
  router.get('/products/:id', (req, res) => controller.getById(req, res));
  router.put('/products/:id', (req, res) => controller.update(req, res));
  router.delete('/products/:id', (req, res) => controller.delete(req, res));
  router.post('/products/:id/adjust-stock', (req, res) => controller.adjustStock(req, res));

  // Health check
  router.get('/health', (req, res) => {
    res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
  });

  app.use('/api', router);
}
