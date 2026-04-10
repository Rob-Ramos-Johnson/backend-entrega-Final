import Product from '../models/product.model.js';

export const getProducts = async (req, res) => {
  try {
    const {
      limit = 10,
      page = 1,
      sort,
      query
    } = req.query;

    let filter = {};

    // 🔍 QUERY: category o availability
    if (query) {
      filter = {
        $or: [
          { category: query },
          { status: query === 'true' }
        ]
      };
    }

    // 📊 SORT por precio
    let sortOption = {};
    if (sort === 'asc') sortOption.price = 1;
    if (sort === 'desc') sortOption.price = -1;

    const result = await Product.paginate(filter, {
      limit: Number(limit),
      page: Number(page),
      sort: sortOption,
      lean: true
    });

    res.json({
      status: "success",
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage
        ? `/api/products?page=${result.prevPage}&limit=${limit}&sort=${sort || ''}&query=${query || ''}`
        : null,
      nextLink: result.hasNextPage
        ? `/api/products?page=${result.nextPage}&limit=${limit}&sort=${sort || ''}&query=${query || ''}`
        : null
    });

  } catch (error) {
    res.json({ status: "error", error: error.message });
  }
};