// Frontend - API Service (Clean Code + SOLID)
// Design Pattern: Adapter - abstrai a API do backend

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

class ApiClient {
  constructor(baseUrl = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseUrl}${endpoint}`;
    const defaultOptions = {
      headers: {
        'Content-Type': 'application/json',
      },
    };

    const config = { ...defaultOptions, ...options };

    try {
      const response = await fetch(url, config);

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || `HTTP Error: ${response.status}`);
      }

      if (response.status === 204) {
        return null;
      }

      return await response.json();
    } catch (error) {
      console.error(`API Error: ${error.message}`);
      throw error;
    }
  }

  async get(endpoint) {
    return this.request(endpoint, { method: 'GET' });
  }

  async post(endpoint, data) {
    return this.request(endpoint, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async put(endpoint, data) {
    return this.request(endpoint, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async delete(endpoint) {
    return this.request(endpoint, { method: 'DELETE' });
  }
}

// Product Service
export class ProductService {
  constructor(apiClient = new ApiClient()) {
    this.apiClient = apiClient;
  }

  async getProducts() {
    return this.apiClient.get('/products');
  }

  async getProduct(id) {
    return this.apiClient.get(`/products/${id}`);
  }

  async createProduct(productData) {
    return this.apiClient.post('/products', productData);
  }

  async updateProduct(id, productData) {
    return this.apiClient.put(`/products/${id}`, productData);
  }

  async deleteProduct(id) {
    return this.apiClient.delete(`/products/${id}`);
  }

  async adjustStock(id, type, quantity) {
    return this.apiClient.post(`/products/${id}/adjust-stock`, {
      type,
      quantity: parseInt(quantity),
    });
  }

  async checkHealth() {
    return this.apiClient.get('/health');
  }
}

// Singleton Pattern
export const productService = new ProductService();
