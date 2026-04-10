import { Router } from 'express';
import Product from '../models/product.model.js';
import Cart from '../models/cart.model.js';

const router = Router();

// 📦 Productos con paginación
router.get('/products', async (req, res) => {
  const { page = 1, limit = 10 } = req.query;

  const result = await Product.paginate(
    {},
    { page, limit, lean: true }
  );

  res.render('products', {
    products: result.docs,
    prevLink: result.hasPrevPage
      ? `/products?page=${result.prevPage}&limit=${limit}`
      : null,
    nextLink: result.hasNextPage
      ? `/products?page=${result.nextPage}&limit=${limit}`
      : null
  });
});

// 🔍 Detalle producto
router.get('/products/:pid', async (req, res) => {
  const product = await Product.findById(req.params.pid).lean();

  if (!product) return res.send("Producto no encontrado");

  res.render('productDetail', { product });
});

// 🛒 Vista carrito (populate)
router.get('/carts/:cid', async (req, res) => {
  const cart = await Cart.findById(req.params.cid)
    .populate('products.product')
    .lean();

  res.render('cart', { cart });
});

export default router;