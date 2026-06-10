// Presentation Layer - Controllers (SOLID: Single Responsibility)

export class ProductController {
  constructor(
    createProductUseCase,
    getProductUseCase,
    listProductsUseCase,
    updateProductUseCase,
    deleteProductUseCase,
    adjustStockUseCase
  ) {
    this.createProductUseCase = createProductUseCase;
    this.getProductUseCase = getProductUseCase;
    this.listProductsUseCase = listProductsUseCase;
    this.updateProductUseCase = updateProductUseCase;
    this.deleteProductUseCase = deleteProductUseCase;
    this.adjustStockUseCase = adjustStockUseCase;
  }

  async create(req, res) {
    try {
      const product = await this.createProductUseCase.execute(req.body);
      res.status(201).json(product);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const product = await this.getProductUseCase.execute(req.params.id);
      res.status(200).json(product);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async list(req, res) {
    try {
      const products = await this.listProductsUseCase.execute();
      res.status(200).json(products);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const product = await this.updateProductUseCase.execute(req.params.id, req.body);
      res.status(200).json(product);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      await this.deleteProductUseCase.execute(req.params.id);
      res.status(204).send();
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async adjustStock(req, res) {
    try {
      const { type, quantity } = req.body;
      const product = await this.adjustStockUseCase.execute(
        req.params.id,
        type,
        quantity
      );
      res.status(200).json(product);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}
