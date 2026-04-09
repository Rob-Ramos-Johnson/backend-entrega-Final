import { Router } from 'express';
import {
  deleteProductFromCart,
  updateCart,
  updateProductQuantity,
  clearCart
} from '../controllers/carts.controller.js';

const router = Router();

router.delete('/:cid/products/:pid', deleteProductFromCart);
router.put('/:cid', updateCart);
router.put('/:cid/products/:pid', updateProductQuantity);
router.delete('/:cid', clearCart);

export default router;