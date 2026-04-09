import Product from '../models/product.model.js';

export const getProducts = async (req, res) => {
  try {
    const { limit = 10, page = 1, sort, query } = req.query;

    let filter = {};

    if (query) {
      if (query.includes('category')) {
        filter.category = query.split(':')[1];
      }

      if (query.includes('status')) {
        filter.status = query.split(':')[1] === 'true';
      }
    }

    let sortOption = {};
    if (sort === 'asc') sortOption.price = 1;
    if (sort === 'desc') sortOption.price = -1;

    const result = await Product.paginate(filter, {
      page,
      limit,
      sort: sortOption,
      lean: true
    });

    res.json({
      status: 'success',
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage ? `/api/products?page=${result.prevPage}` : null,
      nextLink: result.hasNextPage ? `/api/products?page=${result.nextPage}` : null
    });

  } catch (error) {
    res.json({ status: 'error', error: error.message });
  }
};

// 👇 EXTRA para vista detalle
export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.pid).lean();
  res.render('productDetail', { product });
};