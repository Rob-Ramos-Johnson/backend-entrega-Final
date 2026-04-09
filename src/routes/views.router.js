import { Router } from 'express';
import Product from '../models/product.model.js';
import { getCart } from '../controllers/carts.controller.js';

const router = Router();

// vista productos con paginación
router.get('/products', async (req, res) => {
  const result = await Product.paginate({}, { limit: 10, page: 1, lean: true });

  res.render('products', {
    products: result.docs,
    prevLink: result.hasPrevPage ? `/products?page=${result.prevPage}` : null,
    nextLink: result.hasNextPage ? `/products?page=${result.nextPage}` : null
  });
});

// detalle producto
router.get('/products/:pid', async (req, res) => {
  const product = await Product.findById(req.params.pid).lean();
  res.render('productDetail', { product });
});

// carrito
router.get('/carts/:cid', getCart);

export default router;