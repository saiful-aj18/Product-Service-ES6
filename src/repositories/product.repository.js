import Product from "../models/product.model.js";

const productRepository = {
    getAllProducts: async () => {
        return Product.find().sort({ createdAt: -1 });
    },
    createProduct: async (data) => {
        return Product.create(data);
    },

    getProductById: async (id) => {
        return Product.findById(id);
    },

      updateProduct: async (id, data) => {
    return Product.findByIdAndUpdate(id, data, {
      new: true,
      runValidators: true,
    });
  },

    deleteProduct: async (id) => {
        return Product.findByIdAndDelete(id);
    }
};

export default productRepository