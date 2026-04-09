import { Router } from 'express';
import { getProducts } from '../controllers/products.controller.js';
import Product from '../models/product.model.js';

const router = Router();

// GET productos
router.get('/', getProducts);

// 🔥 endpoint para generar productos de prueba
router.get('/mock', async (req, res) => {
  try {
    const products = [];

    for (let i = 1; i <= 10; i++) {
      products.push({
        title: `Producto ${i}`,
        description: `Descripción ${i}`,
        price: Math.floor(Math.random() * 1000),
        category: i % 2 === 0 ? "ropa" : "tecnologia",
        status: true,
        stock: 10
      });
    }

    const result = await Product.insertMany(products);

    res.json(result);
  } catch (error) {
    res.json({ status: 'error', error: error.message });
  }
});

export default router;