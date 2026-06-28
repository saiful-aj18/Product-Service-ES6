import ApiError from "../utils/ApiError.js";
import productRepository from "../repositories/product.repository.js";


const productService = {
    getAllProducts: async () => {
        return productRepository.getAllProducts();
    },
     createProduct: async (payload) => {
        return productRepository.createProduct(payload);
    },
}

export default productService