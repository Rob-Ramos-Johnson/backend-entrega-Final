import Cart from '../models/cart.model.js';

// obtener carrito con populate
export const getCart = async (req, res) => {
  const cart = await Cart.findById(req.params.cid)
    .populate('products.product')
    .lean();

  res.render('cart', { cart });
};

// eliminar producto
export const deleteProductFromCart = async (req, res) => {
  const { cid, pid } = req.params;

  const cart = await Cart.findById(cid);

  cart.products = cart.products.filter(p => p.product.toString() !== pid);

  await cart.save();
  res.json({ status: 'success' });
};

// actualizar carrito completo
export const updateCart = async (req, res) => {
  const cart = await Cart.findById(req.params.cid);

  cart.products = req.body.products;

  await cart.save();
  res.json({ status: 'success' });
};

// actualizar cantidad
export const updateProductQuantity = async (req, res) => {
  const { cid, pid } = req.params;

  const cart = await Cart.findById(cid);

  const product = cart.products.find(p => p.product.toString() === pid);

  if (product) {
    product.quantity = req.body.quantity;
  }

  await cart.save();
  res.json({ status: 'success' });
};

// vaciar carrito
export const clearCart = async (req, res) => {
  const cart = await Cart.findById(req.params.cid);

  cart.products = [];

  await cart.save();
  res.json({ status: 'success' });
};