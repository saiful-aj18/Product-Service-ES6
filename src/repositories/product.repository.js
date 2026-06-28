import Product from "../models/product.model.js";

const productRepository = {
    getAllProducts: async () => {
        return Product.find().sort({ createdAt: -1 });
    },
    createProduct: async (data) => {
        return Product.create(data);
    },
}

export default productRepository