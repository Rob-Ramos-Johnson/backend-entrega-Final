import Cart from '../models/cart.model.js';

//  eliminar producto del carrito
export const deleteProductFromCart = async (req, res) => {
  const { cid, pid } = req.params;

  const cart = await Cart.findById(cid);

  cart.products = cart.products.filter(
    p => p.product.toString() !== pid
  );

  await cart.save();

  res.json({ status: "success", message: "Producto eliminado" });
};

//  actualizar carrito completo
export const updateCart = async (req, res) => {
  const { cid } = req.params;

  const updated = await Cart.findByIdAndUpdate(
    cid,
    { products: req.body.products },
    { new: true }
  );

  res.json({ status: "success", payload: updated });
};

//  actualizar SOLO cantidad
export const updateProductQuantity = async (req, res) => {
  const { cid, pid } = req.params;
  const { quantity } = req.body;

  const cart = await Cart.findById(cid);

  const product = cart.products.find(
    p => p.product.toString() === pid
  );

  if (product) product.quantity = quantity;

  await cart.save();

  res.json({ status: "success", message: "Cantidad actualizada" });
};

//  vaciar carrito
export const clearCart = async (req, res) => {
  const { cid } = req.params;

  await Cart.findByIdAndUpdate(cid, { products: [] });

  res.json({ status: "success", message: "Carrito vaciado" });
};